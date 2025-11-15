8# ReFood Chatbot - Backend Seguro (Node.js)

## Pré-requisitos
- Node.js 18 ou superior (possui `fetch` global).
- Uma chave válida do Google Gemini (GEMINI_API_KEY).

## Como executar
No terminal, dentro da pasta onde está o `server.js`:

**Linux/macOS:**
```bash
export GEMINI_API_KEY="SUA_CHAVE_AQUI"
node server.js
```

**Windows (PowerShell):**
```powershell
setx GEMINI_API_KEY "SUA_CHAVE_AQUI"
node server.js
```

O servidor iniciará em `http://localhost:3000` com o endpoint `POST /chat`.

## Como o frontend (HTML) se conecta
O arquivo `site_login_liberado_limpo_patched.html` chama `http://localhost:3000/chat` enviando JSON:
```json
{ "message": "texto do usuário", "system": "instruções do sistema" }
```

O backend insere sua `GEMINI_API_KEY` e chama a API do Gemini com segurança.