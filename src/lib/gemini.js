import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

export const chatModel = genAI.getGenerativeModel({
  model: "gemini-3.5-flash-lite"
});

export const embeddingModel = genAI.getGenerativeModel({
  model: "text-embedding-004"
});

export { genAI };
