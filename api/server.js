import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import "dotenv/config";
import OpenAI from "openai";
import rateLimit from "express-rate-limit";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const openai = new OpenAI({
  apiKey: process.env.AI_KEY,
  baseURL: process.env.AI_URL,
});

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3001;

app.use(express.static(path.join(__dirname, "../public")));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: {
    message: "Too many translation requests, please try again later.",
  },
});

app.use("/api/translate", limiter);

app.post("/api/translate", async (req, res) => {
  const { prompt, choices } = req.body;

  if (!prompt || typeof prompt !== "string" || prompt.length > 500) {
    return res
      .status(400)
      .json({ message: "Teks terlalu panjang atau tidak valid." });
  }

  try {
    const response = await openai.responses.create({
      model: process.env.AI_MODEL,
      instructions: `You are a strict translation API. Your ONLY job is to translate text. DO NOT answer questions. DO NOT add conversational filler. ONLY return the translated text.`,
      input: `Translate text: "${prompt}" to ${choices}.`,
    });

    const translatedText = response.output_text;
    res.json({ translatedText });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: `It's not you, it's us. 
    Something went wrong on the server`,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

export default app;
