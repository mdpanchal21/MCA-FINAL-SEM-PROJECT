import axios from "axios";

const API_URL = "http://localhost:8000/api/v1";

export const getAIAdviceApi = async (message: string, context: any) => {
    try {
        const response = await axios.post(`${API_URL}/ai/advice`,
            { message, context },
            { withCredentials: true }
        );
        return response.data.data;
    } catch (error: any) {
        throw new Error(error.response?.data?.message || "AI failed to respond");
    }
};
