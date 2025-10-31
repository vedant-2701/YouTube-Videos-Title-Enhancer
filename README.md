# YouTube Title Doctor 🎬✨

An AI-powered YouTube title optimization tool that analyzes your channel's videos and provides improved title suggestions via email.

## Features

- 🤖 **AI-Powered**: Uses OpenAI/Gemini to analyze and suggest better video titles
- 📧 **Email Delivery**: Receives optimized titles directly in your inbox
- ⚡ **Fast Processing**: Asynchronous workflow processing with Motia
- 🎨 **Beautiful UI**: Modern, animated, and responsive frontend
- 🌙 **Dark Mode**: Automatic dark mode support

## Project Structure

```
├── backend/          # Motia-powered backend API
│   ├── steps/       # Workflow steps
│   ├── middlewares/ # Custom middlewares (CORS)
│   └── helper/      # Utility functions
└── frontend/        # Next.js frontend application
    └── src/
        ├── app/     # Next.js app directory
        └── lib/     # Utility functions
```

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- YouTube Data API Key
- OpenAI or Gemini API Key
- Resend API Key (for sending emails)

## Backend Setup

1. **Navigate to the backend directory:**
   ```powershell
   cd backend
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Configure environment variables:**
   
   Create a `.env` file in the `backend` directory with the following:
   ```env
   YOUTUBE_API_KEY=your_youtube_api_key
   OPENAI_API_KEY=your_openai_api_key
   GEMINI_API_KEY=your_gemini_api_key
   RESEND_API_KEY=your_resend_api_key
   RESEND_FROM_EMAIL=your_verified_email@domain.com
   ```

4. **Run the backend:**
   ```powershell
   npm run dev
   ```

   The backend will start on `http://localhost:3000`

## Frontend Setup

1. **Navigate to the frontend directory:**
   ```powershell
   cd frontend
   ```

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Configure environment variables:**
   
   Create a `.env.local` file in the `frontend` directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Run the frontend:**
   ```powershell
   npm run dev
   ```

   The frontend will start on `http://localhost:3001`

## Quick Start

**Option 1: Manual Start**
1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`

**Option 2: Quick Start Script**
```powershell
.\start.ps1
```

## Usage

1. Start both the backend and frontend servers
2. Open your browser and navigate to `http://localhost:3001`
3. Enter your YouTube channel name (e.g., "MrBeast")
4. Provide your email address
5. Click "Optimize My Titles"
6. Wait for the email with improved title suggestions!


## Workflow Steps

The backend processes requests through the following steps:

1. **Submit** (`01-submit.step.ts`) - Validates and queues the request
2. **Resolve Channel** (`02-resolve-channel.step.ts`) - Fetches YouTube channel ID
3. **Fetch Videos** (`03-fetch-videos.step.ts`) - Gets recent videos from the channel
4. **AI Title Generation** (`04-ai-title.step.ts`) - Generates improved titles using AI
5. **Send Email** (`05-send-email.step.ts`) - Sends the results via email
6. **Error Handler** (`06-error-handler.step.ts`) - Handles any errors in the workflow

## API Endpoints

### POST `/submit`
Submit a YouTube channel for title optimization.

**Request Body:**
```json
{
  "channel": "channel_name",
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Channel submission received...",
  "jobId": "job_1234567890_abc123"
}
```

## Technologies Used

### Backend
- **Motia** - Workflow orchestration framework
- **TypeScript** - Type-safe development
- **YouTube Data API v3** - Fetching channel and video data
- **OpenAI/Gemini** - AI-powered title generation
- **Resend** - Email delivery service

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **TypeScript** - Type-safe development

## Development Tips

- The backend uses **Motia's event-driven architecture** for workflow management
- CORS is handled via a custom middleware applied to API routes
- The frontend uses **client-side components** for interactive features
- Animations are powered by custom CSS keyframes and Tailwind utilities

## Troubleshooting

### Backend not starting
- Ensure all environment variables are set in `.env`
- Check that port 3000 is not already in use
- Run `npm install` to ensure all dependencies are installed

### Frontend not connecting to backend
- Verify the backend is running on port 3000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Look for CORS errors in the browser console

### Email not received
- Verify your Resend API key is valid
- Check that `RESEND_FROM_EMAIL` is a verified domain/email
- Look at backend logs for email sending errors

---

Built with ❤️ using Motia & Next.js
