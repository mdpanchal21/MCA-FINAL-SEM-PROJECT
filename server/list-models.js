import "dotenv/config";
import fs from "fs";

async function listModels() {
    let output = "Listing Available Models...\n";
    const key = process.env.GEMINI_API_KEY;

    if (!key) {
        output += "No API key found.\n";
        fs.writeFileSync("ai-list-models.txt", output);
        return;
    }

    try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.error) {
            output += `API Error: ${JSON.stringify(data.error, null, 2)}\n`;
        } else {
            output += `Found ${data.models ? data.models.length : 0} models.\n`;
            if (data.models) {
                data.models.forEach(m => {
                    output += `- ${m.name} (${m.supportedGenerationMethods.join(", ")})\n`;
                });
            }
        }
    } catch (error) {
        output += `Fetch error: ${error.message}\n`;
    }

    fs.writeFileSync("ai-list-models.txt", output);
}

listModels();
