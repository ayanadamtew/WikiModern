import { motion } from 'framer-motion';
import { 
  Search, 
  Bot, 
  FileText, 
  Zap, 
  Palette, 
  Smartphone,
  Shield,
  Globe,
  BookOpen,
  Sparkles
} from 'lucide-react';

export const FeaturesPage = () => {
  const features = [
    {
      icon: Search,
      title: "Advanced Search",
      description: "Lightning-fast search with real-time results and intelligent suggestions powered by Wikipedia's extensive database.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Bot,
      title: "AI-Powered Assistant",
      description: "Get instant answers and explanations about any article using Google Gemini AI. Ask questions and get detailed responses.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: FileText,
      title: "Smart Summarization",
      description: "Generate concise AI summaries of any Wikipedia article in short, medium, or detailed formats with a single click.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Palette,
      title: "Modern Dark Design",
      description: "Elegant black and orange theme with smooth animations, glass morphism effects, and reduced eye strain for extended reading.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance with instant loading, smooth transitions, and efficient content delivery for the best user experience.",
      color: "from-yellow-500 to-amber-500"
    },
    {
      icon: Smartphone,
      title: "Fully Responsive",
      description: "Perfect experience on all devices - from desktop to mobile, with adaptive layouts and touch-friendly interfaces.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: BookOpen,
      title: "Rich Content",
      description: "Full Wikipedia articles with proper formatting, images, tables, and citations presented in a clean, readable format.",
      color: "from-teal-500 to-cyan-500"
    },
    {
      icon: Globe,
      title: "Table of Contents",
      description: "Interactive table of contents with smooth scrolling navigation through long articles and quick section access.",
      color: "from-blue-500 to-indigo-500"
    },
    {
      icon: Shield,
      title: "Privacy Focused",
      description: "Your searches and reading history stay private. No tracking, no ads, just pure knowledge exploration.",
      color: "from-gray-500 to-gray-700"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center space-x-3 mb-6"
          >
            <Sparkles className="w-8 h-8 text-orange-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">
              Features
            </h1>
            <Sparkles className="w-8 h-8 text-orange-400" />
          </motion.div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover the powerful features that make WikiModern the ultimate Wikipedia experience
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="floating-card p-6 group cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-orange-400 transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-8 font-serif">
            Built with Modern Technology
          </h2>
          
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {[
              { name: "React", color: "text-cyan-400" },
              { name: "Tailwind CSS", color: "text-teal-400" },
              { name: "Framer Motion", color: "text-pink-400" },
              { name: "Wikipedia API", color: "text-white" },
              { name: "Gemini AI", color: "text-blue-400" },
              { name: "Vite", color: "text-yellow-400" }
            ].map((tech) => (
              <motion.span
                key={tech.name}
                whileHover={{ scale: 1.1 }}
                className={`px-4 py-2 glass-effect rounded-full text-sm font-medium ${tech.color} border border-gray-600`}
              >
                {tech.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};