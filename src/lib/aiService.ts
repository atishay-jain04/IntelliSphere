import { GoogleGenerativeAI } from '@google/generative-ai';
import { LearningPath, LearningPathModule, Question } from '@/types';

// Initialize Gemini AI with error handling
let genAI: GoogleGenerativeAI | null = null;
let model: ReturnType<GoogleGenerativeAI['getGenerativeModel']> | null = null;

try {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (apiKey) {
    genAI = new GoogleGenerativeAI(apiKey);
    model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }
} catch (error) {
  console.error('Error initializing Gemini AI:', error);
}

export const aiService = {
  /**
   * Generate a complete learning path with modules for a given topic
   */
  async generateLearningPath(topic: string): Promise<LearningPath> {
    // Sanitize and validate input
    const sanitizedTopic = topic.trim().slice(0, 200); // Limit length
    if (!sanitizedTopic || sanitizedTopic.length < 3) {
      throw new Error('Topic must be at least 3 characters long');
    }

    // Check API key
    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      throw new Error('Gemini API key is not configured. Please set NEXT_PUBLIC_GEMINI_API_KEY environment variable.');
    }

    const prompt = `Create a comprehensive learning path for the topic: "${sanitizedTopic}"

Generate a JSON response with the following structure:
{
  "topic": "Formatted topic name",
  "description": "A brief description of what will be learned (1-2 sentences)",
  "modules": [
    {
      "title": "Module title",
      "description": "Brief module description",
      "duration": "Estimated time (e.g., '45 mins')"
    }
  ]
}

Requirements:
- Create 4-6 modules that progressively build knowledge from beginner to advanced
- Each module should have a clear, specific title
- Descriptions should be concise (1 sentence)
- Duration should be realistic (30-90 mins per module)
- Only return valid JSON, no additional text`;

    try {
      if (!model) {
        throw new Error('Gemini API key is not configured. Please set NEXT_PUBLIC_GEMINI_API_KEY environment variable.');
      }

      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      
      // Extract JSON from response (in case there's markdown formatting)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No valid JSON found in AI response');
      }
      
      const data = JSON.parse(jsonMatch[0]);
      
      // Validate and sanitize AI response
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid response format from AI');
      }

      const modules = Array.isArray(data.modules) ? data.modules : [];
      if (modules.length === 0) {
        throw new Error('No modules generated. Please try again.');
      }

      // Create full learning path structure
      const learningPath: LearningPath = {
        id: `path-${Date.now()}`,
        topic: String(data.topic || sanitizedTopic).slice(0, 100),
        description: String(data.description || '').slice(0, 500),
        createdAt: new Date().toISOString(),
        progress: 0,
        modules: modules.slice(0, 10).map((moduleData: { title: string; description: string; duration: string }, index: number) => ({
          id: `module-${Date.now()}-${index}`,
          title: String(moduleData.title || `Module ${index + 1}`).slice(0, 100),
          description: String(moduleData.description || '').slice(0, 200),
          duration: String(moduleData.duration || '30 mins'),
          completed: false,
          summary: '',
          questions: []
        }))
      };

      return learningPath;
    } catch (error) {
      console.error('Error generating learning path:', error);
      throw new Error('Failed to generate learning path. Please try again.');
    }
  },

  /**
   * Generate a detailed summary for a specific module
   */
  async generateModuleSummary(moduleTopic: string, moduleDescription: string): Promise<string> {
    // Sanitize inputs
    const sanitizedTopic = String(moduleTopic || '').trim().slice(0, 100);
    const sanitizedDescription = String(moduleDescription || '').trim().slice(0, 200);
    
    if (!sanitizedTopic) {
      throw new Error('Module topic is required');
    }

    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      throw new Error('Gemini API key is not configured.');
    }

    const prompt = `Generate a comprehensive learning summary for this module:

Topic: ${sanitizedTopic}
Description: ${sanitizedDescription}

Create a detailed summary that includes:
- Key concepts and definitions
- Important points to understand
- Practical examples or use cases
- Best practices or tips

Format the summary with clear sections using bullet points and line breaks.
Keep it educational and easy to understand.
Length: 200-300 words.`;

    try {
      if (!model) {
        throw new Error('Gemini API key is not configured.');
      }

      const result = await model.generateContent(prompt);
      const response = result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating summary:', error);
      throw new Error('Failed to generate module summary.');
    }
  },

  /**
   * Generate practice questions for a specific module
   */
  async generateQuestions(moduleTopic: string, count: number = 3): Promise<Question[]> {
    // Validate and sanitize inputs
    const sanitizedTopic = String(moduleTopic || '').trim().slice(0, 100);
    if (!sanitizedTopic) {
      throw new Error('Module topic is required');
    }
    
    const questionCount = Math.min(Math.max(1, Math.floor(count)), 10); // Limit between 1-10

    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      throw new Error('Gemini API key is not configured.');
    }

    const prompt = `Generate ${questionCount} multiple-choice practice questions for the topic: "${sanitizedTopic}"

Return a JSON array with this exact structure:
[
  {
    "question": "The question text",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Why this answer is correct"
  }
]

Requirements:
- Each question should test understanding of key concepts
- Provide 4 options per question
- correctAnswer is the index (0-3) of the correct option
- Explanation should be clear and educational
- Questions should range from basic to intermediate difficulty
- Only return valid JSON array, no additional text`;

    try {
      if (!model) {
        throw new Error('Gemini API key is not configured.');
      }

      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      
      // Extract JSON array from response
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('No valid JSON array found in AI response');
      }
      
      const questionsData = JSON.parse(jsonMatch[0]);
      
      if (!Array.isArray(questionsData)) {
        throw new Error('Invalid questions format');
      }
      
      // Transform to Question type with validation
      const questions: Question[] = questionsData
        .slice(0, questionCount)
        .map((questionData: { question: string; options: string[]; correctAnswer: number; explanation: string }, index: number) => {
          const options = Array.isArray(questionData.options) 
            ? questionData.options.slice(0, 4).map(opt => String(opt).slice(0, 200))
            : [];
          
          if (options.length < 2) {
            throw new Error(`Question ${index + 1} must have at least 2 options`);
          }

          const correctAnswer = typeof questionData.correctAnswer === 'number' 
            ? Math.max(0, Math.min(options.length - 1, questionData.correctAnswer))
            : 0;

          return {
            id: `q-${Date.now()}-${index}`,
            question: String(questionData.question || '').slice(0, 500),
            options,
            correctAnswer,
            explanation: String(questionData.explanation || '').slice(0, 500)
          };
        });

      return questions;
    } catch (error) {
      console.error('Error generating questions:', error);
      throw new Error('Failed to generate practice questions.');
    }
  },

  /**
   * Enrich a module with AI-generated summary and questions
   */
  async enrichModule(module: LearningPathModule): Promise<LearningPathModule> {
    try {
      // Generate summary and questions in parallel
      const [summary, questions] = await Promise.all([
        this.generateModuleSummary(module.title, module.description),
        this.generateQuestions(module.title, 3)
      ]);

      return {
        ...module,
        summary,
        questions
      };
    } catch (error) {
      console.error('Error enriching module:', error);
      throw error;
    }
  },

  /**
   * Generate learning path from uploaded file content
   */
  async generateLearningPathFromContent(content: string, fileName: string): Promise<LearningPath> {
    // Sanitize inputs
    const sanitizedContent = String(content || '').trim();
    const sanitizedFileName = String(fileName || 'Untitled').slice(0, 100);
    
    if (!sanitizedContent || sanitizedContent.length < 50) {
      throw new Error('Content is too short. Please provide more content.');
    }

    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      throw new Error('Gemini API key is not configured.');
    }

    const prompt = `Analyze this educational content and create a structured learning path:

Content: ${content.substring(0, 5000)} ${content.length > 5000 ? '...(truncated)' : ''}

Generate a JSON response with:
{
  "topic": "Main topic derived from content",
  "description": "What students will learn",
  "modules": [
    {
      "title": "Module title",
      "description": "What this module covers",
      "duration": "Estimated time"
    }
  ]
}

Requirements:
- Extract the main topic from the content
- Create 4-6 modules based on the content structure
- Each module should cover a distinct section or concept
- Order modules from foundational to advanced
- Only return valid JSON, no additional text`;

    try {
      if (!model) {
        throw new Error('Gemini API key is not configured.');
      }

      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No valid JSON found in AI response');
      }
      
      const data = JSON.parse(jsonMatch[0]);
      
      // Validate AI response
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid response format from AI');
      }

      const modules = Array.isArray(data.modules) ? data.modules : [];
      if (modules.length === 0) {
        throw new Error('No modules generated from content. Please try again.');
      }

      const learningPath: LearningPath = {
        id: `path-${Date.now()}`,
        topic: String(data.topic || sanitizedFileName).slice(0, 100),
        description: String(data.description || '').slice(0, 500),
        createdAt: new Date().toISOString(),
        progress: 0,
        modules: modules.slice(0, 10).map((moduleData: { title: string; description: string; duration: string }, index: number) => ({
          id: `module-${Date.now()}-${index}`,
          title: String(moduleData.title || `Module ${index + 1}`).slice(0, 100),
          description: String(moduleData.description || '').slice(0, 200),
          duration: String(moduleData.duration || '30 mins'),
          completed: false,
          summary: '',
          questions: []
        }))
      };

      return learningPath;
    } catch (error) {
      console.error('Error generating learning path from content:', error);
      throw new Error('Failed to analyze content and generate learning path.');
    }
  },

  /**
   * Get adaptive learning suggestions based on user progress
   */
  async getAdaptiveSuggestions(
    completedModules: string[],
    incorrectAnswers: number,
    currentTopic: string
  ): Promise<string> {
    const prompt = `Provide personalized learning recommendations:

Topic: ${currentTopic}
Completed Modules: ${completedModules.length}
Incorrect Answers: ${incorrectAnswers}

Generate a brief, encouraging message (2-3 sentences) that:
- Acknowledges their progress
- Suggests next steps or areas to focus on
- Provides motivational advice

Keep it positive and actionable.`;

    try {
      if (!model) {
        return 'Keep up the great work! Continue with the next module to build on your knowledge.';
      }

      const result = await model.generateContent(prompt);
      const response = result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating suggestions:', error);
      return 'Keep up the great work! Continue with the next module to build on your knowledge.';
    }
  },

  /**
   * Generate questions with specific difficulty level
   */
  async generateQuestionsWithDifficulty(
    moduleTopic: string,
    count: number = 3,
    difficulty: 'easy' | 'medium' | 'hard'
  ): Promise<Question[]> {
    const difficultyDescriptions = {
      easy: 'basic understanding and recall of fundamental concepts',
      medium: 'application of concepts and moderate problem-solving',
      hard: 'complex analysis, synthesis, and advanced problem-solving'
    };

    const prompt = `Generate ${count} multiple-choice ${difficulty}-level practice questions for: "${moduleTopic}"

Difficulty: ${difficulty.toUpperCase()} - Focus on ${difficultyDescriptions[difficulty]}

Return a JSON array with this exact structure:
[
  {
    "question": "The question text",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Why this answer is correct"
  }
]

Requirements:
- Questions should match the ${difficulty} difficulty level
- ${difficulty === 'easy' ? 'Focus on definitions and basic concepts' : ''}
- ${difficulty === 'medium' ? 'Include scenario-based questions' : ''}
- ${difficulty === 'hard' ? 'Include complex scenarios and multi-step reasoning' : ''}
- Provide 4 options per question
- correctAnswer is the index (0-3) of the correct option
- Explanation should be clear and educational
- Only return valid JSON array, no additional text`;

    try {
      if (!model) {
        throw new Error('Gemini API key is not configured.');
      }

      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        throw new Error('No valid JSON array found in AI response');
      }
      
      const questionsData = JSON.parse(jsonMatch[0]);
      
      const questions: Question[] = questionsData.map((questionData: { question: string; options: string[]; correctAnswer: number; explanation: string }, index: number) => ({
        id: `q-${difficulty}-${Date.now()}-${index}`,
        question: questionData.question,
        options: questionData.options,
        correctAnswer: questionData.correctAnswer,
        explanation: questionData.explanation
      }));

      return questions;
    } catch (error) {
      console.error('Error generating difficulty-adjusted questions:', error);
      throw new Error('Failed to generate practice questions.');
    }
  },

  /**
   * Enrich module with difficulty-adjusted content
   */
  async enrichModuleWithDifficulty(
    module: LearningPathModule,
    difficulty: 'easy' | 'medium' | 'hard'
  ): Promise<LearningPathModule> {
    try {
      const [summary, questions] = await Promise.all([
        this.generateModuleSummary(module.title, module.description),
        this.generateQuestionsWithDifficulty(module.title, 3, difficulty)
      ]);

      return {
        ...module,
        summary,
        questions
      };
    } catch (error) {
      console.error('Error enriching module with difficulty:', error);
      throw error;
    }
  }
};
