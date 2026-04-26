import express from 'express';
import { authentication} from "../util/authentication.js";
import {
     register,
     login,
     logout,
     isMe,
     updateAdmin,
     deleteAdmin,
     forgotPassword,
     resendOtp,
     resetPassword,
     changePassword,
} from "../controllers/admin.controller.js";

const route = express.Router();

route.post('/register',register)
route.post('/login', login)
route.post('/forgot-password', forgotPassword)
route.post('/resend-otp', resendOtp)
route.post('/reset-password', resetPassword)
route.get("/logout",logout);

route.get("/isMe",authentication,isMe);
route.post('/change-password', authentication, changePassword);

route.route("/profile")
     .put(authentication,updateAdmin)
     .delete(authentication,deleteAdmin);

export default route;