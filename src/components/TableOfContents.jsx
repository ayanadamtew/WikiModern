import { motion } from 'framer-motion';
import { ListTree, ChevronRight } from 'lucide-react';

export const TableOfContents = ({ sections, onSectionClick }) => {
  return (
    <motion.div 
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="floating-card p-6 sticky top-24"
    >
      <div className="flex items-center space-x-2 mb-4">
        <ListTree className="w-5 h-5 text-accent-400" />
        <h3 className="text-lg font-semibold text-primary-100">Contents</h3>
      </div>
      
      <nav className="space-y-2">
        {sections.map((section, index) => (
          <motion.button
            key={section.id}
            onClick={() => onSectionClick(section.id)}
            className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-300 flex items-center space-x-2 ${
              section.level === 1 
                ? 'text-primary-100 hover:bg-primary-700/50 font-medium' 
                : section.level === 2
                ? 'text-primary-200 hover:bg-primary-700/30 ml-4 text-sm'
                : 'text-primary-300 hover:bg-primary-700/20 ml-8 text-xs'
            }`}
            whileHover={{ x: 4 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <ChevronRight className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{section.title}</span>
          </motion.button>
        ))}
      </nav>
    </motion.div>
  );
};