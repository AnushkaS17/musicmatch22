// Vercel serverless function for quiz questions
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

  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  res.json(QUIZ_QUESTIONS);
};