import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";

async function testGemini() {
    let output = "Testing Gemini 2.0 Flash...\n";
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const result = await model.generateContent("Hello, say 'I am alive' if you work.");
        const response = await result.response;
        output += `SUCCESS! Response: ${response.text()}\n`;
    } catch (error) {
        output += `FAILED: ${error.message}\n`;
    }
    fs.writeFileSync("ai-test-results.txt", output);
}

testGemini();
