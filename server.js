import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(here, "public")));

app.get("/api/health", (_req, res) => res.json({ ok: true, name: "Nexus", capabilities: ["chat", "research-planning", "writing-coding-assistance"] }));

app.post("/api/chat", async (req, res) => {
  try {
    const message = String(req.body?.message ?? "").trim();
    if (!message) return res.status(400).json({ error: "Please enter a message." });
    if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "AI is not configured yet. Add OPENAI_API_KEY to your .env file and restart Nexus." });
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions: "You are Nexus, a capable general-purpose assistant. Help with writing, editing, summarizing, coding, research, questions, planning, organization, and data/file workflows. Be clear about limitations. Never claim to have controlled the user's computer, accessed files, cameras, or external accounts unless a connected, permissioned tool actually did so. For actions affecting the user's device, files, accounts, money, security settings, or external services, explain the proposed action and require explicit confirmation before execution. Do not assist with covert surveillance, credential theft, malware, or unauthorized access.",
        input: message
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data?.error?.message || "The AI provider returned an error." });
    const answer = (data.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n").trim();
    res.json({ answer: answer || "I couldn't produce a text response. Please try again." });
  } catch (error) {
    res.status(500).json({ error: "Nexus couldn't reach the AI service. Check the server logs and try again." });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Nexus running at http://localhost:${port}`));
