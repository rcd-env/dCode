import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import OpenAI from "openai";

const app = express();
const apikey = process.env.PERPLEXITY_API_KEY;

const client = new OpenAI({
  apiKey: apikey,
  baseURL: "https://api.perplexity.ai",
});

app.use(helmet());
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL,
      "http://localhost:5173",
      "https://2k7zhdwj-5173.inc1.devtunnels.ms",
    ],
    credentials: true,
  })
);
app.use(
  rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 100,
    message: "Please try again later.",
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (req, res) => {
  res.json({
    status: "Lesssss dCodeeee",
  });
});

app.post("/api/v1/code/explain-code", async (req, res, next) => {
  try {
    let { language, code } = req.body;
    if (!language || !code) {
      return res.json({
        message: "Invalid language or code",
      });
    }

    const response = await client.chat.completions.create({
      model: "sonar",
      messages: [
        {
          role: "user",
          content: `Please explain this ${
            language || ""
          } code in simple terms:\n\n\`\`\`${language || ""}\n${code}\n\`\`\``,
        },
      ],
      temperature: 0.3,
      max_tokens: 800,
    });

    const explaination = response?.choices[0]?.message?.content;

    if (!explaination) {
      return res.status(500).json({
        error: "Failed to explain the code",
      });
    }

    res.json({
      explaination,
    });
  } catch (err) {
    next(err);
  }
});

app.use("*path", (req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  let { status = 500, message = "Internal Server Error" } = err;
  console.log(err);

  res.status(status).json({
    error: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

export default app;
