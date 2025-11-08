import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

// Replace with your OpenAI API key
const client = new OpenAI({
  apiKey: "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"
});

app.post("/build", async (req, res) => {
  try {
    const { command } = req.body;

    // Ask OpenAI to turn your words into Roblox Lua code
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a Roblox Studio assistant that writes Lua code to build objects in the game. Only reply with Lua code."
        },
        {
          role: "user",
          content: command
        }
      ]
    });

    const luaCode = response.choices[0].message.content;
    res.json({ code: luaCode });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI error" });
  }
});

app.listen(3000, () => console.log("✅ AI builder running on port 3000"));