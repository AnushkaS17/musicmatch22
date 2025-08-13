# TuneMatch - AI Music Recommender

A personality-based AI music recommendation web application that provides personalized YouTube music suggestions based on user personality traits.

## Features

- **Interactive Personality Quiz**: 6 engaging questions about your personality, mood, and preferences
- **AI-Powered Recommendations**: Uses OpenRouter API with GPT-4o-mini to generate personalized music recommendations
- **YouTube Integration**: Direct links to recommended songs on YouTube
- **Mobile-Friendly Design**: Responsive design with smooth animations and modern UI
- **Real-time Results**: Get instant recommendations based on your quiz answers

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development and building
- Tailwind CSS for styling
- shadcn/ui components for consistent UI
- Wouter for client-side routing
- TanStack Query for API state management

### Backend
- Node.js with Express.js
- TypeScript with ES modules
- OpenRouter API integration
- Zod for request validation
- Serverless functions for Vercel deployment

## Deployment

### Vercel Deployment

This application is configured for seamless deployment on Vercel:

1. **Connect Repository**: Link your GitHub repository to Vercel
2. **Environment Variables**: Add `OPENROUTER_API_KEY` in Vercel dashboard
3. **Deploy**: Vercel will automatically build and deploy

#### Required Environment Variables
- `OPENROUTER_API_KEY`: Your OpenRouter API key for AI music recommendations

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5000`

## Project Structure

```
├── api/                    # Vercel serverless functions
│   ├── recommendations.js  # AI recommendation endpoint
│   └── questions.js       # Quiz questions endpoint
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── pages/        # Route pages
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities
│   └── dist/             # Built frontend (generated)
├── server/               # Express backend (for local dev)
├── shared/               # Shared types and utilities
└── vercel.json          # Vercel deployment configuration
```

## API Endpoints

- `GET /api/questions` - Fetch quiz questions
- `POST /api/recommendations` - Generate music recommendations based on quiz answers

## Development

### Prerequisites
- Node.js 18+ 
- OpenRouter API key

### Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Add your OpenRouter API key to environment variables
4. Start development server: `npm run dev`

### Adding New Quiz Questions
Edit `shared/constants/questions.ts` to add new personality questions.

### Customizing Recommendations
Modify the prompt template in `shared/utils/formatPrompt.ts` to adjust AI recommendation logic.

## License

MIT License - See LICENSE file for details