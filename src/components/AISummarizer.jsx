import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Sparkles, Copy, Check, AlertCircle } from 'lucide-react';
import { useAIService } from '../hooks/useAIService';

export const AISummarizer = ({ articleContent }) => {
  const [summary, setSummary] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [length, setLength] = useState('medium');
  
  const { aiError, clearError } = useAIService();
  const { generateSummary } = useAIService();

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    clearError();
    try {
      const aiSummary = await generateSummary(articleContent, length);
      setSummary(aiSummary);
    } catch (error) {
      console.error('Summary generation error:', error);
      // Error is handled by the hook
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(summary.replace(/<[^>]*>/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="floating-card p-6 mb-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-orange-400" />
          <h3 className="text-lg font-semibold text-white">AI Summary</h3>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={length}
            onChange={(e) => setLength(e.target.value)}
            disabled={isGenerating}
            className="glass-effect border border-gray-600 rounded-lg px-2 py-1 text-sm focus:outline-none focus:border-orange-500 disabled:opacity-50"
          >
            <option value="short">Short</option>
            <option value="medium">Medium</option>
            <option value="long">Detailed</option>
          </select>
          {summary && (
            <button
              onClick={copyToClipboard}
              className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-gray-400" />}
            </button>
          )}
        </div>
      </div>

      {aiError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/20 border border-red-500/30 rounded-lg p-3 mb-4 flex items-start space-x-2"
        >
          <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-red-200 text-sm">{aiError}</p>
            <button
              onClick={clearError}
              className="text-red-300 hover:text-red-200 text-xs mt-1"
            >
              Dismiss
            </button>
          </div>
        </motion.div>
      )}

      {!summary ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-8"
        >
          <Sparkles className="w-12 h-12 text-orange-400 mx-auto mb-4" />
          <p className="text-gray-300 mb-4">
            Generate an AI-powered summary of this article
          </p>
          <motion.button
            onClick={handleGenerateSummary}
            disabled={isGenerating}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 flex items-center space-x-2 mx-auto disabled:opacity-50"
          >
            {isGenerating ? (
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Summary</span>
              </>
            )}
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="wiki-content"
        >
          <div dangerouslySetInnerHTML={{ __html: summary }} />
        </motion.div>
      )}
    </motion.div>
  );
};