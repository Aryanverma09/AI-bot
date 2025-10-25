import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

// ✅ Initialize Gemini with API key (not Google Cloud credentials)
const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function main(prompt) {
  try {
    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    console.log("✅ Gemini Response:", result.response.text());

    return { text: result.response.text() };
  } catch (error) {
    console.error("❌ Gemini API Error:", error);
    throw error;
  }
}
