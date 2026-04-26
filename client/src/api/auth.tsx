import { apiClient } from "@/lib/apiClient";

export async function registerApi(data){
    try {
        const response = await apiClient.post("/register",data);
        return response?.data;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Something want wrong during register");
    }
}

export async function loginApi(data){
    try {
        const response = await apiClient.post("/login",data);
        return response.data.data;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Something want wrong during login" );
    }
}

export async function logoutApi(){
    try {
        const response = await apiClient.get("/logout");
        return response.data.data;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Something want wrong");
    }
}

export async function isMeApi(){
    try {
        const response = await apiClient.get("/isMe");
        return response.data.data;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Something want wrong");
    }
}

export async function updateAdminApi(data){
    try {
        const response = await apiClient.put("/profile",data);
        return response?.data?.data?.profile;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Something want wrong");
    }
} 

export async function deleteAdminApi(){
    try {
        const response = await apiClient.delete("/profile");
        return response?.data?.data?.message;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Something want wrong");
    }
}

export async function forgotPasswordApi(data){
    try {
        const response = await apiClient.post("/forgot-password", data);
        return response?.data;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Failed to send OTP");
    }
}

export async function resetPasswordApi(data){
    try {
        const response = await apiClient.post("/reset-password", data);
        return response?.data;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Failed to reset password");
    }
}

export async function resendOtpApi(data){
    try {
        const response = await apiClient.post("/resend-otp", data);
        return response?.data;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Failed to resend OTP");
    }
}

export async function changePasswordApi(data){
    try {
        const response = await apiClient.post("/change-password", data);
        return response?.data;
    } catch (error) {
        throw new Error(error?.response?.data?.message || "Failed to change password");
    }
}