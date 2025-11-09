import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wifi, WifiOff, CheckCircle, XCircle, Settings } from 'lucide-react';

const ApiStatus = () => {
  const [apiStatus, setApiStatus] = useState('checking');
  const [isOpen, setIsOpen] = useState(false);

  const checkApiStatus = async () => {
    setApiStatus('checking');
    
    try {
      // Simple check to see if we can make a basic request
      const testPrompt = "Say 'API is working' if you receive this message.";
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!apiKey) {
        setApiStatus('no-key');
        return;
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: testPrompt }]
            }],
            generationConfig: {
              maxOutputTokens: 10
            }
          })
        }
      );

      if (response.ok) {
        setApiStatus('connected');
      } else {
        setApiStatus('error');
      }
    } catch (error) {
      setApiStatus('error');
    }
  };

  useEffect(() => {
    checkApiStatus();
  }, []);

  const getStatusInfo = () => {
    switch (apiStatus) {
      case 'connected':
        return { color: 'text-green-400', icon: CheckCircle, message: 'Gemini API Connected' };
      case 'error':
        return { color: 'text-red-400', icon: XCircle, message: 'API Connection Failed' };
      case 'no-key':
        return { color: 'text-yellow-400', icon: WifiOff, message: 'API Key Missing' };
      case 'checking':
        return { color: 'text-blue-400', icon: Wifi, message: 'Checking API...' };
      default:
        return { color: 'text-gray-400', icon: Wifi, message: 'Unknown Status' };
    }
  };

  const statusInfo = getStatusInfo();
  const StatusIcon = statusInfo.icon;

  return (
    <div className="fixed top-4 left-4 z-50">
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="flex items-center space-x-2"
      >
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="glass-effect border border-gray-600 rounded-lg p-2 hover:border-orange-500 transition-colors"
        >
          <StatusIcon className={`w-5 h-5 ${statusInfo.color}`} />
        </button>
        
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-effect border border-gray-600 rounded-lg p-4 min-w-64"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white font-semibold">API Status</h3>
              <button
                onClick={checkApiStatus}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-300 text-sm">Provider:</span>
                <span className="text-white text-sm">Gemini 2.0 Flash</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-300 text-sm">Status:</span>
                <span className={`text-sm ${statusInfo.color}`}>
                  {statusInfo.message}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-300 text-sm">Key Configured:</span>
                <span className={`text-sm ${
                  import.meta.env.VITE_GEMINI_API_KEY ? 'text-green-400' : 'text-red-400'
                }`}>
                  {import.meta.env.VITE_GEMINI_API_KEY ? 'Yes' : 'No'}
                </span>
              </div>
            </div>
            
            {apiStatus === 'error' && (
              <div className="mt-3 p-2 bg-red-500/20 border border-red-500/30 rounded text-xs text-red-200">
                Check your API key and network connection
              </div>
            )}
            
            {apiStatus === 'no-key' && (
              <div className="mt-3 p-2 bg-yellow-500/20 border border-yellow-500/30 rounded text-xs text-yellow-200">
                Add VITE_GEMINI_API_KEY to your .env file
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export { ApiStatus };