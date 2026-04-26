import asyncHandler from "../util/asyncHandler.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const getAIAdvice = asyncHandler(async (req, res, next) => {
    const { message, context } = req.body;

    if (!message) {
        return res.status(400).json({ success: false, message: "Message is required" });
    }

    if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({
            success: false,
            message: "AI Service not configured. Please add GEMINI_API_KEY to your .env file."
        });
    }

    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

        const systemPrompt = `
            You are "Pocket-Sensei", a smart financial advisor for a personal expense tracker app.
            The user is asking a question about their finances.
            
            Current User Data:
            - Transactions: ${JSON.stringify(context?.transactions || [])}
            - Budgets: ${JSON.stringify(context?.budgets || [])}
            - Current Balance: ${context?.balance || 0}
            
            Guidelines:
            1. Be professional, encouraging, and clear.
            2. Use the provided data to give specific advice (e.g., "You spent $500 on Food this month...").
            3. If the user asks general questions, guide them towards better financial habits.
            4. Keep responses concise (max 3-4 paragraphs).
            5. Always mention you are an AI and not a certified human financial advisor.
        `;

        const fullPrompt = `${systemPrompt}\n\nUser Question: ${message}`;
        const result = await model.generateContent(fullPrompt);
        const response = await result.response;
        const text = response.text();

        res.status(200).json({
            success: true,
            data: text
        });
    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ success: false, message: "Failed to get AI advice" });
    }
});
