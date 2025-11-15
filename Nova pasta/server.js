/**
 * ReFood Chat Backend (Node.js + Express)
 * Protege a GEMINI_API_KEY e expõe POST /chat
 * Requisitos: Node 18+
 *
 * Execução:
 *   GEMINI_API_KEY="SUA_CHAVE_AQUI" node server.js
 * ou
 *   set GEMINI_API_KEY=SUA_CHAVE_AQUI && node server.js (Windows)
 */
'use strict';

const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(cors({ origin: true }));

const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyAx-YWR5Gahw65Skx35Ftiv2e1S7aKn6Y8';

// Altere o modelo se desejar (mantive o mesmo do seu HTML)
const GEMINI_MODEL = 'gemini-2.5-flash-preview-05-20';

app.post('/chat', async (req, res) => {
  const { message, system } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'missing_message', detail: 'Campo "message" é obrigatório.' });
  }
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
    const body = {
      contents: [{ parts: [{ text: message }]}],
    };
    if (system && typeof system === 'string' && system.trim().length > 0) {
      body.systemInstruction = { parts: [{ text: system }] };
    }

    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!upstream.ok) {
      const text = await upstream.text().catch(() => '');
      return res.status(upstream.status).json({ error: 'upstream_error', status: upstream.status, detail: text });
    }

    const data = await upstream.json().catch(() => ({}));
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Não consegui processar sua mensagem.';
    return res.json({ reply });
  } catch (err) {
    console.error('Erro no backend /chat:', err);
    return res.status(500).json({ error: 'server_error', detail: String(err && err.message || err) });
  }
});

app.listen(PORT, () => {
  console.log(`Chat backend rodando em http://localhost:${PORT}`);
});