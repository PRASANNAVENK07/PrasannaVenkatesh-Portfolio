import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client to prevent startup crashes when the API key is not yet set.
let aiClient: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API endpoint to generate custom AI Study Plans using Gemini
app.post("/api/generate-plan", async (req, res) => {
  try {
    const { subject, durationDays, learningStyle, dailyHours } = req.body;

    if (!subject || !durationDays || !learningStyle || !dailyHours) {
      res.status(400).json({ error: "Missing required parameters: subject, durationDays, learningStyle, dailyHours" });
      return;
    }

    const ai = getGemini();
    
    const prompt = `Create a highly tailored, day-by-day study plan for the subject "${subject}" over ${durationDays} days.
The student has a "${learningStyle}" learning style and can dedicate ${dailyHours} hours per day.

Deliver the result in strict JSON format matching this schema:
{
  "subject": string (the exact subject),
  "durationDays": number,
  "learningStyle": string,
  "dailyHours": number,
  "schedule": Array of objects, where each object represents one day:
    {
      "day": number (starting from 1 up to ${durationDays}),
      "focus": string (high-level focus theme for this day),
      "topics": Array of strings (specific sub-topics to cover),
      "resources": Array of strings (curated recommended types of resources, e.g. "Read documentation on...", "Watch tutorial on...", "Build practice project..."),
      "estimatedHours": number (allocated study hours for this day)
    },
  "expertTips": Array of strings (3 helpful study tips specifically tailored to this subject and learning style)
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            durationDays: { type: Type.INTEGER },
            learningStyle: { type: Type.STRING },
            dailyHours: { type: Type.NUMBER },
            schedule: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER },
                  focus: { type: Type.STRING },
                  topics: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  resources: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  estimatedHours: { type: Type.NUMBER }
                },
                required: ["day", "focus", "topics", "resources", "estimatedHours"]
              }
            },
            expertTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["subject", "durationDays", "learningStyle", "dailyHours", "schedule", "expertTips"]
        },
        systemInstruction: "You are an expert academic advisor and artificial intelligence tutor. Create highly descriptive, practical, and action-oriented learning plans.",
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Received an empty response from Gemini.");
    }

    const parsedPlan = JSON.parse(text.trim());
    res.json(parsedPlan);
  } catch (error: any) {
    console.error("Error generating study plan:", error);
    res.status(500).json({ error: error.message || "Failed to generate study plan." });
  }
});

// Configure Vite middleware or static serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

setupServer();
