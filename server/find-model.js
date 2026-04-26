import "dotenv/config";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";

async function findWorkingModel() {
    let output = "Searching for a working model with quota...\n";
    const modelsToTry = [
        "gemini-1.5-flash",
        "gemini-1.5-pro",
        "gemini-2.0-flash",
        "gemini-2.0-flash-lite",
        "gemini-pro",
        "gemini-flash-latest"
    ];

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    for (const modelName of modelsToTry) {
        try {
            output += `Testing ${modelName}: `;
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("test");
            const response = await result.response;
            output += `WORKING! Response: ${response.text().substring(0, 10)}\n`;
            break;
        } catch (err) {
            output += `FAILED (${err.message.substring(0, 50)}...)\n`;
        }
    }
    fs.writeFileSync("ai-find-model.txt", output);
}

findWorkingModel();
