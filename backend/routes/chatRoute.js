
import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1'
});

router.post('/', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        error: 'Message is required'
      });
    }

    const completion = await groq.chat.completions.create({
      model: 'openai/gpt-oss-120b',
      messages: [
        {
          role: 'system',
          content: `Sən laptop və kompüterlər üzrə ixtisaslaşmış
          köməkçi AI asistentsən. İstifadəçilərə laptop seçimi,
          prosessorlar, RAM, SSD, videokartlar və texniki
          xüsusiyyətlər haqqında sadə və ətraflı məlumat ver.
          İstifadəçinin dilində cavab yaz.`
        },
        {
          role: 'user',
          content: message
        }
      ]
    });

    const reply = completion.choices[0].message.content;

    res.json({ reply });

  } catch (error) {
    console.error('GROQ CHAT API ERROR:', error);

    res.status(500).json({
      error: 'Something went wrong.',
      detail: error.message
    });
  }
});

export default router;
