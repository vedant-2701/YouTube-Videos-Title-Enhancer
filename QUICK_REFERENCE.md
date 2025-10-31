# 🚀 Quick Reference Card

## Server Commands

### Start Backend
```powershell
cd backend
npm run dev
```
**Runs on**: http://localhost:3000

### Start Frontend
```powershell
cd frontend
npm run dev
```
**Runs on**: http://localhost:3001

### Quick Start Both
```powershell
.\start.ps1
```

## Environment Variables

### Backend (.env)
```
YOUTUBE_API_KEY=your_key
OPENAI_API_KEY=your_key
GEMINI_API_KEY=your_key
RESEND_API_KEY=your_key
RESEND_FROM_EMAIL=your_email
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## API Endpoints

### POST /submit
Submit a channel for analysis
```json
{
  "channel": "MrBeast",
  "email": "test@example.com"
}
```

## Common Commands

### Install Dependencies
```powershell
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### Build for Production
```powershell
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run build
```

### Run Production
```powershell
# Backend
cd backend && npm start

# Frontend
cd frontend && npm start
```

## File Locations

### Key Frontend Files
- Main Page: `frontend/src/app/page.tsx`
- Styles: `frontend/src/app/globals.css`
- Layout: `frontend/src/app/layout.tsx`
- API Utils: `frontend/src/lib/api.ts`

### Key Backend Files
- Config: `backend/motia.config.ts`
- Submit: `backend/steps/01-submit.step.ts`
- CORS: `backend/middlewares/cors.middleware.ts`
- Types: `backend/types/index.ts`

## Troubleshooting

### Port Already in Use
```powershell
# Find process on port 3000
netstat -ano | findstr :3000
# Kill process (replace PID)
taskkill /PID [PID] /F
```

### Clear Next.js Cache
```powershell
cd frontend
Remove-Item -Recurse -Force .next
```

### Reset Backend State
```powershell
cd backend
Remove-Item -Recurse -Force .motia
```

## Documentation Files

- 📖 **README.md** - Main setup guide
- 📝 **PROJECT_SUMMARY.md** - Complete overview

## URLs

- Frontend: http://localhost:3001
- Backend API: http://localhost:3000
- Backend Workbench: http://localhost:3000

## Key Features

✨ Animated gradient backgrounds
✨ Real-time form validation
✨ Loading states & transitions
✨ Success/error feedback
✨ Dark mode support
✨ Fully responsive design
✨ AI-powered title generation
✨ Email notifications

## Tech Stack

**Frontend**: Next.js 16, React 19, Tailwind CSS 4, TypeScript
**Backend**: Motia, TypeScript, YouTube API, OpenAI/Gemini, Resend

---

Keep this card handy! 💜
