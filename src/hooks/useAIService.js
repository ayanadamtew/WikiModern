import { useState } from 'react';
import { AIService } from '../services/aiService';

export const useAIService = () => {
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [streaming, setStreaming] = useState(false);

  const generateSummary = async (content, length = 'medium') => {
    setAiLoading(true);
    setAiError(null);
    try {
      const summary = await AIService.generateSummary(content, length);
      return summary;
    } catch (error) {
      setAiError(error.message);
      throw error;
    } finally {
      setAiLoading(false);
    }
  };

  const chatWithArticle = async (question, articleContent, chatHistory = []) => {
    setAiLoading(true);
    setAiError(null);
    try {
      const response = await AIService.chatWithArticle(question, articleContent, chatHistory);
      return response;
    } catch (error) {
      setAiError(error.message);
      throw error;
    } finally {
      setAiLoading(false);
    }
  };

  // Optional: Streaming version for better UX
  const chatWithArticleStream = async (question, articleContent, chatHistory = [], onChunk) => {
    setStreaming(true);
    setAiError(null);
    try {
      const prompt = AIService.getChatPrompt(question, articleContent, chatHistory);
      const fullResponse = await AIService.geminiStreamChat(prompt, onChunk);
      
      return {
        response: fullResponse,
        sources: AIService.extractSources(question, AIService.extractTextContent(articleContent))
      };
    } catch (error) {
      setAiError(error.message);
      throw error;
    } finally {
      setStreaming(false);
    }
  };

  const clearError = () => {
    setAiError(null);
  };

  return {
    aiLoading,
    aiError,
    streaming,
    generateSummary,
    chatWithArticle,
    chatWithArticleStream,
    clearError,
  };
};