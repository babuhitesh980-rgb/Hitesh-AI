
const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json({ limit: "10kb" }));

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a message"
      });
    }

    const response = await ai.responses.create({
      model: "gpt-5.4-mini",
      instructions: "You are Hitesh AI, a friendly and helpful AI assistant.",
      input: message.trim()
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      error: "AI is temporarily unavailable"
    });
  }
});

app.get("/", (req, res) => {
  res.send("Hitesh AI Backend is running!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log("Hitesh AI is running!");
});
