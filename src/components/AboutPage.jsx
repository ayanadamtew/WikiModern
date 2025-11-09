import { motion } from 'framer-motion';
import { 
  Heart, 
  Github, 
  ExternalLink, 
  Users, 
  BookOpen,
  Code,
  Globe,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export const AboutPage = () => {
  const team = [
    {
      name: "Wikipedia Community",
      role: "Content Contributors",
      description: "Thousands of volunteers worldwide who create and maintain Wikipedia's vast knowledge base.",
      icon: Users
    },
    {
      name: "Open Source",
      role: "Technology Stack",
      description: "Built with amazing open-source technologies that power the modern web.",
      icon: Code
    },
    {
      name: "Google Gemini",
      role: "AI Partner",
      description: "Advanced AI capabilities powered by Google's cutting-edge language models.",
      icon: Sparkles
    }
  ];

  const stats = [
    { number: "6M+", label: "Articles" },
    { number: "300+", label: "Languages" },
    { number: "Instant", label: "Search" },
    { number: "AI Powered", label: "Features" }
  ];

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
            <BookOpen className="w-8 h-8 text-orange-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-white font-serif">
              About WikiModern
            </h1>
            <BookOpen className="w-8 h-8 text-orange-400" />
          </motion.div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A modern, open-source interface for Wikipedia that combines beautiful design with powerful AI features to make knowledge more accessible and engaging.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="floating-card p-8 mb-16 text-center max-w-4xl mx-auto"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="inline-flex items-center space-x-2 mb-4"
          >
            <Heart className="w-6 h-6 text-red-400" />
            <h2 className="text-2xl font-bold text-white font-serif">Our Mission</h2>
          </motion.div>
          
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            We believe that knowledge should be beautiful, accessible, and interactive. WikiModern reimagines the Wikipedia experience with modern design principles, AI-powered features, and a focus on user experience while respecting the incredible work of the Wikipedia community.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <div className="text-2xl font-bold text-orange-400 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team & Credits */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12 font-serif">
            Built with Love & Collaboration
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ y: -5 }}
                className="floating-card p-6 text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <member.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-orange-400 transition-colors">
                  {member.name}
                </h3>
                
                <div className="text-orange-400 text-sm font-medium mb-3">
                  {member.role}
                </div>
                
                <p className="text-gray-300 text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Open Source & Links */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <div className="floating-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6 font-serif">
              Open Source & Contributing
            </h3>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              WikiModern is an open-source project. We welcome contributions, suggestions, and feedback from the community to make this project even better.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://github.com/your-username/wikipedia-modern"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-xl transition-colors duration-300"
              >
                <Github className="w-5 h-5" />
                <span>View on GitHub</span>
                <ExternalLink className="w-4 h-4" />
              </motion.a>
              
              <motion.a
                href="https://wikipedia.org"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl transition-colors duration-300"
              >
                <Globe className="w-5 h-5" />
                <span>Visit Wikipedia</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 text-sm">
            Made with ❤️ for the love of knowledge and open source
          </p>
          <p className="text-gray-500 text-xs mt-2">
            This project is not affiliated with Wikipedia or the Wikimedia Foundation.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};