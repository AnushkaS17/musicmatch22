// Vercel serverless function for recommendations
const axios = require('axios');

// Quiz types and constants (inline for Vercel compatibility)
const QUIZ_QUESTIONS = [
  {
    id: "stress-relief",
    question: "When you're feeling stressed, what's your go-to activity to unwind?",
    options: [
      { value: "creative", text: "Get creative - paint, draw, or craft something", emoji: "🎨" },
      { value: "nature", text: "Take a walk in nature or go for a run", emoji: "🌿" },
      { value: "social", text: "Call a friend or spend time with loved ones", emoji: "👥" },
      { value: "chill", text: "Binge-watch shows or read a good book", emoji: "🛋️" }
    ]
  },
  {
    id: "weekend-plans",
    question: "Your ideal weekend would involve:",
    options: [
      { value: "adventure", text: "Exploring new places and trying new experiences", emoji: "🗺️" },
      { value: "peaceful", text: "Relaxing at home with your favorite hobbies", emoji: "🏠" },
      { value: "social", text: "Hosting friends or attending social gatherings", emoji: "🎉" },
      { value: "productive", text: "Working on personal projects or learning something new", emoji: "📚" }
    ]
  },
  {
    id: "music-setting",
    question: "Where do you most enjoy listening to music?",
    options: [
      { value: "headphones", text: "With headphones, fully immersed in the sound", emoji: "🎧" },
      { value: "car", text: "In the car while driving or traveling", emoji: "🚗" },
      { value: "social", text: "At concerts or with friends", emoji: "🎤" },
      { value: "background", text: "As background music while doing other activities", emoji: "🎵" }
    ]
  },
  {
    id: "emotional-state",
    question: "Which emotion do you want your music to enhance most?",
    options: [
      { value: "energized", text: "Feeling energized and motivated", emoji: "⚡" },
      { value: "peaceful", text: "Finding peace and relaxation", emoji: "🕊️" },
      { value: "nostalgic", text: "Embracing nostalgia and memories", emoji: "✨" },
      { value: "confident", text: "Building confidence and power", emoji: "💪" }
    ]
  },
  {
    id: "time-of-day",
    question: "When do you feel most alive and creative?",
    options: [
      { value: "morning", text: "Early morning when the world is quiet", emoji: "🌅" },
      { value: "afternoon", text: "Sunny afternoons with good energy", emoji: "☀️" },
      { value: "evening", text: "Golden hour and peaceful evenings", emoji: "🌇" },
      { value: "night", text: "Late nights when creativity flows", emoji: "🌙" }
    ]
  },
  {
    id: "life-philosophy",
    question: "Which life philosophy resonates with you most?",
    options: [
      { value: "spontaneous", text: "Live in the moment and embrace spontaneity", emoji: "🎪" },
      { value: "balanced", text: "Seek harmony and balance in all things", emoji: "⚖️" },
      { value: "ambitious", text: "Chase dreams and push boundaries", emoji: "🚀" },
      { value: "mindful", text: "Practice mindfulness and deep reflection", emoji: "🧘" }
    ]
  }
];

function formatPromptFromAnswers(answers) {
  const personalityProfile = answers.map(answer => {
    const question = QUIZ_QUESTIONS.find(q => q.id === answer.questionId);
    const option = question?.options.find(o => o.value === answer.selectedValue);
    return `${question?.question} - ${option?.text}`;
  }).join('\n');

  return `Based on the following personality quiz answers, analyze the user's musical preferences and recommend 4-5 songs with actual YouTube links that perfectly match their mood and personality:

${personalityProfile}

Please provide:
1. A brief personality description (2-3 sentences) explaining their musical taste
2. 4-5 specific song recommendations with:
   - Song title and artist
   - Actual working YouTube URL (format: https://www.youtube.com/watch?v=VIDEO_ID)
   - Genre
   - Duration (estimate)
   - Brief description of why this song matches their personality (1-2 sentences)
   - Rating out of 5 stars (as a decimal, e.g., 4.8)

Format your response as JSON with this structure:
{
  "personalityDescription": "string",
  "recommendations": [
    {
      "title": "string",
      "artist": "string", 
      "youtubeUrl": "https://www.youtube.com/watch?v=VIDEO_ID",
      "genre": "string",
      "duration": "string",
      "description": "string",
      "rating": number
    }
  ]
}

Make sure all YouTube URLs are real and working. Choose popular, well-known songs that actually exist on YouTube.`;
}

function generateAlbumImageUrl(genre) {
  const genreImageMap = {
    'electronic': 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
    'pop': 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
    'rock': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
    'indie': 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
    'folk': 'https://images.unsplash.com/photo-1452723312111-3a7d0db0e024?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400',
    'jazz': 'https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400'
  };

  const lowerGenre = genre.toLowerCase();
  for (const [key, url] of Object.entries(genreImageMap)) {
    if (lowerGenre.includes(key)) {
      return url;
    }
  }
  
  return 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400';
}

module.exports = async (req, res) => {
  // Handle CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
  
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    
    if (!apiKey) {
      return res.status(500).json({ 
        message: 'OpenRouter API key is not configured. Please check your environment variables.' 
      });
    }

    const { answers } = req.body;
    
    if (!answers || answers.length === 0) {
      return res.status(400).json({ 
        message: 'At least one quiz answer is required.' 
      });
    }

    const prompt = formatPromptFromAnswers(answers);
    
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      },
      {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://tunematch.vercel.app",
          "X-Title": "TuneMatch - AI Music Recommender"
        }
      }
    );

    const content = response.data.choices[0].message.content;
    const parsedResponse = JSON.parse(content);
    
    const result = {
      personalityDescription: parsedResponse.personalityDescription,
      recommendations: parsedResponse.recommendations.map((rec) => ({
        ...rec,
        albumImageUrl: generateAlbumImageUrl(rec.genre)
      }))
    };
    
    res.json(result);
  } catch (error) {
    console.error('OpenRouter API error:', error);
    res.status(500).json({ 
      message: 'Failed to generate music recommendations. Please check your API key and try again.' 
    });
  }
};