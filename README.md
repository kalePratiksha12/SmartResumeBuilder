Smart Resume Builder - Internship Ready (MERN + Tailwind)

Features:
- Register / Login (JWT)
- Create & Save resumes per user
- 2 resume templates
- AI suggestions endpoint (requires OpenAI API key)
- Resume preview + Download PDF (uses react-to-print)

Quick start:
1. Start backend:
   cd backend
   cp .env.example .env
   npm install
   npm run dev

2. Start frontend:
   cd frontend
   npm install
   npm run dev

Make sure to set VITE_API_URL in frontend .env if backend is on different host.
