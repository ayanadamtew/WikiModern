import { motion } from 'framer-motion';
import { BookOpen, Sparkles, Info, Zap } from 'lucide-react';

export const Header = ({ currentView, onViewChange }) => {
  const navigation = [
    { name: 'Home', id: 'home', icon: BookOpen },
    { name: 'Features', id: 'features', icon: Zap },
    { name: 'About', id: 'about', icon: Info }
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-effect border-b border-gray-700/30 sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            onClick={() => onViewChange('home')}
          >
            <div className="relative">
              <BookOpen className="w-8 h-8 text-orange-400" />
              <motion.div
                className="absolute -top-1 -right-1"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-4 h-4 text-orange-300" />
              </motion.div>
            </div>
            <div>
              <h1 className="text-2xl font-bold gradient-text">WikiModern</h1>
              <p className="text-gray-400 text-sm">Knowledge, reimagined</p>
            </div>
          </motion.div>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                  currentView === item.id
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-300 hover:text-orange-400 hover:bg-gray-700/50'
                }`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </motion.button>
            ))}
          </nav>

          {/* Mobile menu button (simplified) */}
          <div className="md:hidden">
            <select
              value={currentView}
              onChange={(e) => onViewChange(e.target.value)}
              className="glass-effect border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-orange-500"
            >
              {navigation.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </motion.header>
  );
};