import type { Express } from "express";
import { createServer, type Server } from "http";
import { OpenRouterService } from "./services/openrouter";
import { quizAnswersSchema } from "@shared/types/quiz";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // POST /api/recommendations - Get music recommendations based on quiz answers
  app.post('/api/recommendations', async (req, res) => {
    try {
      const apiKey = process.env.OPENROUTER_API_KEY;
      
      if (!apiKey) {
        return res.status(500).json({ 
          message: 'OpenRouter API key is not configured. Please check your environment variables.' 
        });
      }

      // Validate request body
      const validatedData = quizAnswersSchema.parse(req.body);
      
      if (validatedData.answers.length === 0) {
        return res.status(400).json({ 
          message: 'At least one quiz answer is required.' 
        });
      }

      const openRouterService = new OpenRouterService(apiKey);
      const recommendations = await openRouterService.getMusicRecommendations(validatedData.answers);
      
      res.json(recommendations);
    } catch (error) {
      console.error('Recommendations error:', error);
      
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          message: 'Invalid request format. Please check your quiz answers.' 
        });
      }
      
      res.status(500).json({ 
        message: error instanceof Error ? error.message : 'Failed to generate recommendations.' 
      });
    }
  });

  // GET /api/questions - Get quiz questions
  app.get('/api/questions', (req, res) => {
    // Import questions dynamically to avoid circular dependencies
    const { QUIZ_QUESTIONS } = require('@shared/constants/questions');
    res.json(QUIZ_QUESTIONS);
  });

  const httpServer = createServer(app);
  return httpServer;
}
