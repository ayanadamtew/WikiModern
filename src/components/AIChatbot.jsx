import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, User, Send, X, Minimize2, AlertCircle } from 'lucide-react';
import { useAIService } from '../hooks/useAIService';

export const AIChatbot = ({ articleContent, onClose, isOpen }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your AI research assistant powered by Google Gemini. Ask me anything about this article, and I\'ll help you understand it better.',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState('');
  const messagesEndRef = useRef(null);
  
  const { aiLoading, aiError, streaming, chatWithArticle, chatWithArticleStream, clearError } = useAIService();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessage]);

  useEffect(() => {
    if (aiError) {
      const errorMessage = {
        id: messages.length + 1,
        type: 'bot',
        content: `I apologize, but I encountered an error: ${aiError}. Please check your API configuration and try again.`,
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
      clearError();
    }
  }, [aiError, clearError]);

  const handleSend = async () => {
    if (!input.trim() || aiLoading || streaming) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // For streaming (uncomment if you want to use streaming)
    // await handleStreamingResponse(input);
    
    // For regular response
    await handleRegularResponse(input);
  };

  const handleRegularResponse = async (userInput) => {
    try {
      const response = await chatWithArticle(userInput, articleContent, messages);
      
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: response.response,
        timestamp: new Date(),
        sources: response.sources
      };
      
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
    }
  };

  // Optional: Streaming response for better UX
  const handleStreamingResponse = async (userInput) => {
    try {
      setStreamingMessage('');
      
      await chatWithArticleStream(
        userInput, 
        articleContent, 
        messages,
        (chunk) => {
          setStreamingMessage(prev => prev + chunk);
        }
      );

      // When streaming completes, add the full message
      const botMessage = {
        id: messages.length + 2,
        type: 'bot',
        content: streamingMessage,
        timestamp: new Date(),
        sources: [] // You might need to extract sources differently with streaming
      };
      
      setMessages(prev => [...prev, botMessage]);
      setStreamingMessage('');
    } catch (error) {
      console.error('Streaming chat error:', error);
      setStreamingMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-4 right-4 w-96 z-50"
    >
      <motion.div
        className={`floating-card overflow-hidden ${
          isMinimized ? 'h-16' : 'h-[500px]'
        } transition-all duration-300`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${
              aiLoading || streaming ? 'bg-orange-400 animate-pulse' : 'bg-green-400'
            }`} />
            <Bot className="w-5 h-5 text-orange-400" />
            <span className="font-semibold text-white">Gemini Assistant</span>
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:bg-gray-700/50 rounded transition-colors"
            >
              <Minimize2 className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-700/50 rounded transition-colors"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {!isMinimized && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col h-full"
            >
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl p-3 ${
                        message.type === 'user'
                          ? 'bg-orange-500 text-white'
                          : message.isError
                          ? 'bg-red-500/20 border border-red-500/30 text-red-200'
                          : 'bg-gray-700/50 text-gray-100'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        {message.type === 'bot' && (
                          message.isError ? <AlertCircle className="w-3 h-3" /> : <Bot className="w-3 h-3" />
                        )}
                        {message.type === 'user' && <User className="w-3 h-3" />}
                        <span className="text-xs opacity-70">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      
                      {message.sources && message.sources.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-gray-600/50">
                          <p className="text-xs text-gray-400 mb-1">Sources:</p>
                          <ul className="text-xs text-gray-500 space-y-1">
                            {message.sources.map((source, index) => (
                              <li key={index}>• {source}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
                
                {/* Streaming message */}
                {streamingMessage && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="max-w-[80%] rounded-2xl p-3 bg-gray-700/50">
                      <div className="flex items-center space-x-2 mb-1">
                        <Bot className="w-3 h-3 text-orange-400" />
                        <span className="text-xs opacity-70">Now</span>
                      </div>
                      <p className="text-sm whitespace-pre-wrap">
                        {streamingMessage}
                        <span className="inline-block w-2 h-4 bg-orange-400 ml-1 animate-pulse"></span>
                      </p>
                    </div>
                  </motion.div>
                )}
                
                {/* Loading indicator */}
                {(aiLoading && !streamingMessage) && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="max-w-[80%] rounded-2xl p-3 bg-gray-700/50">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-gray-700/50">
                <div className="flex space-x-2">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about this article..."
                    disabled={aiLoading || streaming}
                    rows={1}
                    className="flex-1 glass-effect border border-gray-600 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500 resize-none disabled:opacity-50"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!input.trim() || aiLoading || streaming}
                    className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-600 text-white p-2 rounded-xl transition-colors disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">
                  Powered by Google Gemini
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};