// AI Service Configuration
const AI_CONFIG = {
  provider: 'gemini', // 'openai', 'anthropic', 'gemini', 'custom'
  
  // API endpoints
  endpoints: {
    openai: 'https://api.openai.com/v1/chat/completions',
    anthropic: 'https://api.anthropic.com/v1/messages',
    gemini: 'https://generativelanguage.googleapis.com/v1beta/models/',
    custom: 'http://localhost:3001/api/chat'
  },
  
  // Default models
  models: {
    openai: 'gpt-4',
    anthropic: 'claude-3-sonnet-20240229',
    gemini: 'gemini-2.0-flash' // Updated to your model
  }
};

export class AIService {
  static async generateSummary(content, length = 'medium') {
    const provider = AI_CONFIG.provider;
    const contentText = this.extractTextContent(content);
    
    const prompt = this.getSummaryPrompt(contentText, length);
    
    try {
      switch (provider) {
        case 'openai':
          return await this.openAIChat(prompt);
        case 'anthropic':
          return await this.anthropicChat(prompt);
        case 'gemini':
          return await this.geminiChat(prompt);
        case 'custom':
          return await this.customAIChat(prompt);
        default:
          throw new Error(`Unsupported AI provider: ${provider}`);
      }
    } catch (error) {
      console.error('AI Summary generation error:', error);
      throw new Error(`Failed to generate summary: ${error.message}`);
    }
  }

  static async chatWithArticle(question, articleContent, chatHistory = []) {
    const provider = AI_CONFIG.provider;
    const contentText = this.extractTextContent(articleContent);
    
    const prompt = this.getChatPrompt(question, contentText, chatHistory);
    
    try {
      let response;
      switch (provider) {
        case 'openai':
          response = await this.openAIChat(prompt);
          break;
        case 'anthropic':
          response = await this.anthropicChat(prompt);
          break;
        case 'gemini':
          response = await this.geminiChat(prompt);
          break;
        case 'custom':
          response = await this.customAIChat(prompt);
          break;
        default:
          throw new Error(`Unsupported AI provider: ${provider}`);
      }
      
      return {
        response: response,
        sources: this.extractSources(question, contentText)
      };
    } catch (error) {
      console.error('AI Chat error:', error);
      throw new Error(`Failed to get AI response: ${error.message}`);
    }
  }

  // Gemini 2.0 Flash Implementation
  static async geminiChat(prompt) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('Gemini API key not found. Please set VITE_GEMINI_API_KEY in your .env file.');
    }

    const model = import.meta.env.VITE_GEMINI_MODEL || AI_CONFIG.models.gemini;
    const endpoint = `${AI_CONFIG.endpoints.gemini}${model}:generateContent?key=${apiKey}`;

    console.log('Sending request to Gemini API...');
    
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1000,
          topP: 0.8,
          topK: 40
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    console.log('Gemini API response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error response:', errorText);
      
      let errorMessage = `Gemini API error: ${response.status} ${response.statusText}`;
      try {
        const errorData = JSON.parse(errorText);
        errorMessage = `Gemini API error: ${errorData.error?.message || errorMessage}`;
      } catch (e) {
        // If JSON parsing fails, use the text response
        errorMessage = `Gemini API error: ${errorText}`;
      }
      
      throw new Error(errorMessage);
    }

    const data = await response.json();
    console.log('Gemini API success response:', data);
    
    // Extract the response text from Gemini's response structure
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content.parts[0].text;
    } else {
      console.error('Invalid Gemini response structure:', data);
      throw new Error('Invalid response format from Gemini API');
    }
  }

  // Enhanced Prompt Engineering for Gemini 2.0 Flash
  static getSummaryPrompt(content, length) {
    const lengthInstructions = {
      short: 'Provide a very brief summary (2-3 sentences) focusing only on the most essential information.',
      medium: 'Provide a concise summary (1-2 paragraphs) covering the main points and key details.',
      long: 'Provide a comprehensive summary with multiple paragraphs that covers all significant aspects, context, and implications.'
    };

    return `You are an expert Wikipedia content summarizer. Please analyze the following Wikipedia article content and create a ${length} summary.

${lengthInstructions[length]}

Please structure your summary to be clear, informative, and well-organized. Focus on accuracy and maintain the key facts from the original content.

Article Content:
${content.substring(0, 8000)}

Please provide your ${length} summary below:`;
  }

  static getChatPrompt(question, articleContent, chatHistory) {
    const history = chatHistory.slice(-5).map(msg => 
      `${msg.type === 'user' ? 'User' : 'Assistant'}: ${msg.content}`
    ).join('\n');

    return `You are a knowledgeable AI research assistant specializing in Wikipedia articles. Your task is to help users understand article content by answering their questions accurately and comprehensively.

CONTEXT:
You are discussing the following Wikipedia article:
${articleContent.substring(0, 6000)}

${history ? `CONVERSATION HISTORY:
${history}

` : ''}
CURRENT QUESTION: ${question}

INSTRUCTIONS:
1. Base your answer primarily on the provided article content
2. If the article doesn't contain enough information, acknowledge this and provide what context you can
3. Be thorough but concise in your explanations
4. Use clear, accessible language
5. Structure your response logically

Please provide your helpful response:`;
  }

  // Utility Methods
  static extractTextContent(content) {
    if (typeof content === 'string') {
      return content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    } else if (Array.isArray(content)) {
      return content.map(section => 
        `${section.title}\n${section.content.replace(/<[^>]*>/g, ' ')}`
      ).join('\n\n');
    }
    return String(content);
  }

  static extractSources(question, content) {
    // Simple keyword-based source extraction
    const keywords = question.toLowerCase().split(' ').filter(word => word.length > 3);
    const sentences = content.split('. ');
    
    const relevantSentences = sentences
      .filter(sentence => 
        keywords.some(keyword => 
          sentence.toLowerCase().includes(keyword)
        )
      )
      .slice(0, 3);
    
    return relevantSentences.length > 0 
      ? relevantSentences.map(sentence => sentence.substring(0, 150) + '...')
      : ['Introduction section', 'Key concepts', 'Main article content'];
  }

  // Keep other provider implementations for reference
  static async openAIChat(prompt) {
    // ... existing openai implementation
  }

  static async anthropicChat(prompt) {
    // ... existing anthropic implementation
  }

  static async customAIChat(prompt) {
    // ... existing custom implementation
  }
}