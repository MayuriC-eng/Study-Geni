// controller/ai.controller.js
import { GoogleGenAI } from "@google/genai";
import File from '../model/file.model.js';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const ai = new GoogleGenAI({ 
    apiKey: process.env.GEMINI_API_KEY || process.env.AI_KEY 
}); 
const model = "gemini-2.5-flash"; 

async function getFileContent(fileUrl) {
    try {
        const response = await axios.get(fileUrl); 

        return response.data; 
    } catch (error) {
        console.error("Error fetching file content from Cloudinary:", error.message);
        throw new Error("Could not fetch file content for AI processing.");
    }
}

export const getSummary = async (req, res) => {
    try {
        const file = await File.findById(req.params.id);
        if (!file) return res.status(404).json({ message: 'File not found.' });

        const fileContent = await getFileContent(file.fileUrl);

        const prompt = `Generate a concise, well-formatted summary of the following study material, focusing on key concepts. Use Markdown for headings and bullet points. Title: ${file.title}\n\nCONTENT:\n${fileContent}`;
        
        const result = await ai.models.generateContent({ model, contents: prompt });

        res.json({ 
            title: `AI Summary for ${file.title}`, 
            summary: result.text.trim()
        });

    } catch (error) {
        console.error('SERVER ERROR in getSummary:', error); 
        res.status(500).json({ message: 'Failed to generate AI summary. Check AI key and file content access.' });
    }
};

export const getQuiz = async (req, res) => {
    try {
        const file = await File.findById(req.params.id);
        if (!file) return res.status(404).json({ message: 'File not found.' });

        const fileContent = await getFileContent(file.fileUrl);

        const prompt = `Based on the study material titled "${file.title}", generate a quiz consisting of exactly 5 multiple-choice questions. Return the result strictly as a single JSON array object, with no preamble or explanation.`;
        
        const result = await ai.models.generateContent({ 
            model, 
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: "array",
                    items: {
                        type: "object",
                        properties: {
                            question: { type: "string" },
                            options: { type: "array", items: { type: "string" } },
                            answer: { type: "string" } // The correct option text
                        },
                        required: ["question", "options", "answer"]
                    }
                }
            }
        });

        res.json({ 
            title: `AI Quiz for ${file.title}`, 
            quiz: JSON.parse(result.text.trim())
        });

    } catch (error) {
        console.error('SERVER ERROR in getQuiz:', error);
        res.status(500).json({ message: 'Failed to generate AI quiz. Check AI key and file content access.' });
    }
};