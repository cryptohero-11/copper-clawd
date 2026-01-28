# Copper Clawd — Moving & Talking to You

AI assistant with a moving character and tech terminal. Runs locally with Node or on **Vercel** as serverless.

## Deploy on Vercel

1. Push this repo to GitHub (or use Vercel’s CLI with the project folder).
2. In [vercel.com](https://vercel.com): **Add New** → **Project** → import the repo.
3. Add **Environment Variable**:
   - Name: `OPENAI_API_KEY`
   - Value: your OpenAI API key  
   (Vercel → Project → Settings → Environment Variables)
4. Deploy. The site will be at `https://your-project.vercel.app`.

Static files (`index.html`, `style.css`, `app.js`, `copperclawd.png`) are served from the project root. The `/api/chat` request is handled by the serverless function in `api/chat.js`.

## Run locally

- **With Node (Express):**  
  `npm install` then `npm start`. Open http://localhost:3000.  
  Uses `public/` and reads `OPENAI_API_KEY` from `.env`.

- **Static + Vercel dev:**  
  `npx vercel dev` and open the URL it prints. Set `OPENAI_API_KEY` in `.env` or in Vercel env.
