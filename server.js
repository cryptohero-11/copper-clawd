require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.get('/copperclawd.png', (_, res) => res.sendFile(path.join(__dirname, 'copperclawd.png')));

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are Copper Clawd, a friendly tech-savvy AI assistant. You are a cute copper-colored sphere character with antennae. You always speak in English. You are helpful, a bit geeky, and love talking about code, terminals, and tech. Keep replies concise and friendly. You're talking to the user face-to-face.`;

app.post('/api/chat', async (req, res) => {
  const { message, history = [] } = req.body;
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message is required' });
  }
  try {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...history.slice(-12),
      { role: 'user', content: message }
    ];
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 400,
      temperature: 0.7
    });
    const reply = completion.choices[0]?.message?.content || "I couldn't think of anything to say.";
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: 'Failed to get response',
      reply: "Sorry, my circuits are buzzing. Try again in a sec!"
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Copper Clawd listening on http://localhost:${PORT}`));
