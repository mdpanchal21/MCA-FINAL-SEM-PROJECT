import { Schema, model } from "mongoose";


const Common = {
    type: String,
    required: true,
    unique: true,
    trim: true
}

const adminschema = new Schema({
    name:{
        type:String,
        required:true
    },
    email: Common,
    password: {
        ...Common,
        unique: false
    },
    token: {
        type: String
    },
    resetPasswordOtp: {
        type: String,
        default: null
    },
    resetPasswordOtpExpiresAt: {
        type: Date,
        default: null
    },
    resetPasswordOtpRequestedAt: {
        type: Date,
        default: null
    },
    resetPasswordOtpAttempts: {
        type: Number,
        default: 0
    },
    emailNotificationsEnabled: {
        type: Boolean,
        default: true
    },
    role_id: {
        type: Number,
        required: true,
        default: 0,
        enum: [0, 1]
    }

}, {
    timestamps: true
})

const admin = model('Admin', adminschema)
export default admin;