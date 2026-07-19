import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";
import { buildPrompt } from "./services/imageService";

dotenv.config();

const app = express();

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

// Serve the UI
app.use(express.static(path.join(__dirname, "../public")));

const PORT = process.env.PORT || 3000;

app.get("/test-openai", async (req, res) => {
    try {

        const response = await client.responses.create({
            model: "gpt-4.1-mini",
            input: "Respond with exactly: OpenAI connection successful!"
        });

        res.json({
            success: true,
            response: response.output_text
        });

    } catch (err: any) {

        res.status(500).json({
            success: false,
            error: err.message
        });

    }
});

app.post("/preview-prompt", async (req, res) => {

    try {

        const { concept } = req.body;

        if (!concept) {
            return res.status(400).json({
                success: false,
                error: "Please enter a concept."
            });
        }

        const prompt = await buildPrompt(concept);

        res.json({
            success: true,
            prompt
        });

    } catch (err: any) {

        res.status(500).json({
            success: false,
            error: err.message
        });

    }

});

app.listen(PORT, () => {
    console.log(`🌴 Tipsy Tide Studio running at http://localhost:${PORT}`);
});