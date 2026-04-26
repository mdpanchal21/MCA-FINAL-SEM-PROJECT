import jwt from 'jsonwebtoken'
import admin from "../models/admin.model.js"
import budget from "../models/budget.model.js";
import transactions from "../models/transaction.model.js";
import { plainToHash, HashToPlain } from "../util/password.js";
import asyncHandler from "../util/asyncHandler.js"; 
import { sendOtpEmail } from "../util/mailer.js";

const OTP_EXPIRY_MINUTES = 10;
const MAX_OTP_ATTEMPTS = 5;
const OTP_RESEND_COOLDOWN_SECONDS = 45;

const generateNumericOtp = (length = 6) => {
  const digits = "0123456789";
  let otp = "";

  for (let index = 0; index < length; index += 1) {
    otp += digits[Math.floor(Math.random() * digits.length)];
  }

  return otp;
};

const issuePasswordResetOtp = async (user) => {
  const otp = generateNumericOtp(6);
  const otpHash = await plainToHash(otp);
  const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

  user.resetPasswordOtp = otpHash;
  user.resetPasswordOtpExpiresAt = expiresAt;
  user.resetPasswordOtpRequestedAt = new Date();
  user.resetPasswordOtpAttempts = 0;
  await user.save();

  await sendOtpEmail({
    to: user.email,
    name: user.name,
    otp,
    expiryMinutes: OTP_EXPIRY_MINUTES,
  });
};

export const isMe = asyncHandler( async (req,res)=>{
  res.status(200).json({
    success:true,
    message:"authenticate user",
    data:{
      id:req.user._id,
      name:req.user.name,
      email:req.user.email,
      emailNotificationsEnabled:req.user.emailNotificationsEnabled !== false,
    }
  })
});

export const register = asyncHandler (async(req, res) => {
      const { name,email, password } = req.body;
      
      const existemail = await admin.findOne({ email });
      if (existemail) {
        return res.status(400).json({ message: "Email already exists" });
      }
      console.log(name,email,password); 
  
      const hash = await plainToHash(password);
      const newUser = await admin.create({ email,name, password: hash });
      return res.status(201).json({
        message: "Registration successful",
        data:{
          id:newUser._id,
          name:newUser.name,
          email:newUser.email,
          emailNotificationsEnabled:newUser.emailNotificationsEnabled !== false,
        }
      });
});

export const login = asyncHandler(async (req, res) => {
  
    const { email, password } = req.body;
    
    const user = await admin.findOne({ email });
    if (!user) {
      return res.status(404).json({success:false, message: "Email does not exist" });
    }
    
    const isMatch = await HashToPlain(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({success:false, message: "Password does not match" });
    }
    
    const payload = { id: user._id, role_id: user.role_id };
    const token = jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, { expiresIn: "10h"});

    res.cookie("admin", token, { httpOnly: true, maxAge:10 *60 * 60 * 1000 });
    console.log(token, isMatch, user);
    return res.status(200).json({
      success:true,
      message: "Login successful",
      data:{
        id:user.id,
        name:user.name,
        email:user.email,
        emailNotificationsEnabled:user.emailNotificationsEnabled !== false,
      }
    });
});

export const logout = asyncHandler(async (req, res)=>{
  res.clearCookie("admin");
  res.status(200).json({message:"user logedout successfuly"});
});

export const updateAdmin = asyncHandler(async(req,res)=>{
  const data = req.body;

  const updatedProfile = await admin.findByIdAndUpdate(req.user.id,data,{new:true});

  if(!updatedProfile)
    return res.status(400).json({success:false,message:"profile update failed"});

  res.status(200).json({success:true,message:"profile updated",data:{profile:updatedProfile}});
});

export const deleteAdmin = asyncHandler(async(req,res)=>{
  const isDelete = await admin.findByIdAndDelete(req.user.id);
  if(!isDelete)
      return res.status(200).json({success:false,message:"user dose not delete"});

  await transactions.deleteMany({userId:req.user.id});
  await budget.deleteMany({userId:req.user.id});

  res.status(200).json({success:true,message:"user deleted"});
})

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  const user = await admin.findOne({ email });

  // Return a generic response to avoid exposing account existence.
  if (!user) {
    return res.status(200).json({
      success: true,
      message: "If the email exists, an OTP has been sent",
    });
  }

  await issuePasswordResetOtp(user);

  return res.status(200).json({
    success: true,
    message: "If the email exists, an OTP has been sent",
  });
});

export const resendOtp = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  const user = await admin.findOne({ email });

  if (!user) {
    return res.status(200).json({
      success: true,
      message: "If the email exists, an OTP has been sent",
    });
  }

  const lastRequestedAt = user.resetPasswordOtpRequestedAt
    ? new Date(user.resetPasswordOtpRequestedAt).getTime()
    : 0;
  const secondsSinceLastRequest = Math.floor((Date.now() - lastRequestedAt) / 1000);

  if (lastRequestedAt && secondsSinceLastRequest < OTP_RESEND_COOLDOWN_SECONDS) {
    return res.status(429).json({
      success: false,
      message: `Please wait ${OTP_RESEND_COOLDOWN_SECONDS - secondsSinceLastRequest} seconds before requesting another OTP`,
    });
  }

  await issuePasswordResetOtp(user);

  return res.status(200).json({
    success: true,
    message: "OTP resent successfully",
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { email, otp, newPassword } = req.body;

  if (!email || !otp || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Email, OTP, and new password are required",
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: "New password must be at least 6 characters",
    });
  }

  const user = await admin.findOne({ email });

  if (!user || !user.resetPasswordOtp || !user.resetPasswordOtpExpiresAt) {
    return res.status(400).json({ success: false, message: "Invalid or expired OTP" });
  }

  if (user.resetPasswordOtpAttempts >= MAX_OTP_ATTEMPTS) {
    user.resetPasswordOtp = null;
    user.resetPasswordOtpExpiresAt = null;
    user.resetPasswordOtpRequestedAt = null;
    user.resetPasswordOtpAttempts = 0;
    await user.save();

    return res.status(429).json({
      success: false,
      message: "Too many invalid attempts. Please request a new OTP",
    });
  }

  if (new Date(user.resetPasswordOtpExpiresAt).getTime() < Date.now()) {
    user.resetPasswordOtp = null;
    user.resetPasswordOtpExpiresAt = null;
    user.resetPasswordOtpRequestedAt = null;
    user.resetPasswordOtpAttempts = 0;
    await user.save();

    return res.status(400).json({ success: false, message: "OTP has expired" });
  }

  const isOtpMatch = await HashToPlain(otp, user.resetPasswordOtp);

  if (!isOtpMatch) {
    user.resetPasswordOtpAttempts += 1;
    await user.save();

    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }

  user.password = await plainToHash(newPassword);
  user.resetPasswordOtp = null;
  user.resetPasswordOtpExpiresAt = null;
  user.resetPasswordOtpRequestedAt = null;
  user.resetPasswordOtpAttempts = 0;
  await user.save();

  return res.status(200).json({
    success: true,
    message: "Password reset successful. Please login with your new password",
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Current password and new password are required",
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: "New password must be at least 6 characters",
    });
  }

  const user = await admin.findById(req.user.id);

  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }

  const isMatch = await HashToPlain(currentPassword, user.password);

  if (!isMatch) {
    return res.status(401).json({ success: false, message: "Current password is incorrect" });
  }

  user.password = await plainToHash(newPassword);
  await user.save();

  return res.status(200).json({ success: true, message: "Password changed successfully" });
});
