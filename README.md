# Google AI Business Advisor

An AI-powered business intelligence quiz funnel built with Next.js 14, Groq AI, Tailwind CSS, and Framer Motion.

The application dynamically adapts questions based on previous user responses and generates intelligent Google ecosystem recommendations using AI.

---

# Live Demo

https://ninex-yourname.vercel.app

---

# Features

- AI Powered Quiz Funnel
- Dynamic AI Generated Questions
- Adaptive Question Flow
- Google Ecosystem Recommendations
- AI Business Analysis
- Production Ready UI
- Framer Motion Animations
- Responsive Design
- Groq LLM Integration
- Modern Glassmorphism Design

---

# Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Groq API
- Lucide React Icons
- Vercel

---

# AI Flow

## Hybrid Question System

The quiz uses a hybrid approach:

### Static Adaptive Questions
The first few questions are controlled and branched manually for better business logic.

### AI Generated Questions
After the initial flow, Groq AI dynamically generates the remaining questions based on previous user answers.

### AI Analysis
At the end of the quiz, AI analyzes the complete session and recommends the most relevant Google services.

---

# Folder Structure

```bash
app
│
├── api
│   ├── analyze
│   │   └── route.ts
│   │
│   └── generate-question
│       └── route.ts
│
├── quiz
│   └── page.tsx
│
├── results
│   └── page.tsx
│
├── layout.tsx
├── page.tsx
└── globals.css

components
│
├── Hero.tsx
├── Navbar.tsx
├── QuizCard.tsx
├── ProgressBar.tsx
├── RecommendationCard.tsx
└── LoadingScreen.tsx

lib
│
├── groq.ts
├── prompt.ts
├── aiQuestionPrompt.ts
└── staticQuestions.ts
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/google-ai-business-advisor.git
```

---

## Navigate To Project

```bash
cd google-ai-business-advisor
```

---

## Install Dependencies

```bash
npm install
```

---

# Required Packages

```bash
npm install framer-motion lucide-react groq-sdk
```

---

# Environment Variables

Create a `.env.local` file in the root directory.

```env
GROQ_API_KEY=your_groq_api_key
```

---

# Run Development Server

```bash
npm run dev
```

---

# Build Production

```bash
npm run build
```

---

# Deploy On Vercel

```bash
vercel
```

---

# Screenshots

## Landing Page
Add screenshot here

---

## Quiz Page
Add screenshot here

---

## Results Page
Add screenshot here

---

# AI Models Used

- llama-3.3-70b-versatile

Powered using Groq API.

---

# Core Concepts Implemented

- Prompt Engineering
- Adaptive AI Workflows
- AI Driven Recommendations
- Dynamic Question Generation
- JSON Parsing & Validation
- Server Side AI Processing
- Responsive UI Systems
- Modern SaaS Design

---

# Future Improvements

- Authentication
- Database Integration
- User Session History
- PDF Export Reports
- Advanced AI Scoring
- Multi Company Support
- Admin Dashboard

---

# Author

Om Paliwal

---

# License

This project is for assignment and educational purposes.