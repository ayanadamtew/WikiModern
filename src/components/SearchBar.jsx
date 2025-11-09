import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sparkles } from 'lucide-react';

export const SearchBar = ({ onSearch, loading, onClear }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    onClear();
  };

  return (
    <motion.form 
      onSubmit={handleSubmit}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="w-full max-w-4xl mx-auto"
    >
      <motion.div 
        className="relative"
        whileFocus={{ scale: 1.02 }}
      >
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-6 w-6 text-primary-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Discover knowledge... Try 'Marcus Aurelius' or 'Quantum Physics'"
          className="block w-full pl-12 pr-12 py-5 glass-effect border-2 border-primary-700/50 rounded-2xl focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 text-lg placeholder-primary-400 transition-all duration-300"
        />
        <AnimatePresence>
          {query && (
            <motion.button
              type="button"
              onClick={handleClear}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-y-0 right-12 pr-3 flex items-center"
            >
              <X className="h-5 w-5 text-primary-400 hover:text-primary-300 transition-colors" />
            </motion.button>
          )}
        </AnimatePresence>
        <motion.button
          type="submit"
          disabled={loading || !query.trim()}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute inset-y-0 right-0 m-1 px-6 bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 disabled:from-primary-600 disabled:to-primary-700 text-white font-semibold rounded-xl transition-all duration-300 flex items-center space-x-2"
        >
          {loading ? (
            <div className="loading-dots">
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Search</span>
            </>
          )}
        </motion.button>
      </motion.div>
    </motion.form>
  );
};