import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Bot, FileText, ArrowLeft, ExternalLink } from 'lucide-react';
import { TableOfContents } from './TableOfContents';
import { AIChatbot } from './AIChatbot';
import { AISummarizer } from './AISummarizer';

export const ArticleView = ({
    article,
    articleContent,
    tableOfContents,
    onClose,
    onSectionClick
}) => {
    const [showChatbot, setShowChatbot] = useState(false);

    if (!article || !articleContent) return null;

    const handleSectionClick = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="min-h-screen bg-gray-900"
        >
            {/* Header */}
            <div className="glass-effect border-b border-gray-700/30 sticky top-0 z-40">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <motion.button
                                onClick={onClose}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                <span>Back to Search</span>
                            </motion.button>

                            <div className="h-6 w-px bg-gray-600"></div>

                            <motion.button
                                onClick={() => setShowChatbot(true)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl transition-colors"
                            >
                                <Bot className="w-4 h-4" />
                                <span>AI Assistant</span>
                            </motion.button>
                        </div>

                        <a
                            href={article.content_urls?.desktop?.page}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-2 glass-effect border border-gray-600 hover:border-orange-500 px-4 py-2 rounded-xl transition-colors"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span>View on Wikipedia</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Article Header */}
            <div className="border-b border-gray-700/30">
                <div className="container mx-auto px-4 py-8">
                    <motion.h1
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="text-4xl font-bold text-white mb-4 font-serif"
                    >
                        {article.title}
                    </motion.h1>

                    <div className="flex items-center space-x-6 text-sm text-gray-400">
                        {article.timestamp && (
                            <div className="flex items-center space-x-2">
                                <Calendar className="w-4 h-4" />
                                <span>Last updated: {new Date(article.timestamp).toLocaleDateString()}</span>
                            </div>
                        )}
                        {article.user && (
                            <div className="flex items-center space-x-2">
                                <User className="w-4 h-4" />
                                <span>By {article.user}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    

                    {/* Table of Contents */}
                    <div className="lg:col-span-1">
                        {tableOfContents && tableOfContents.length > 0 ? (
                            <TableOfContents
                                sections={tableOfContents}
                                onSectionClick={handleSectionClick}
                            />
                        ) : (
                            <motion.div
                                initial={{ x: -50, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                className="floating-card p-6 sticky top-24"
                            >
                                <div className="flex items-center space-x-2 mb-4">
                                    <ListTree className="w-5 h-5 text-orange-400" />
                                    <h3 className="text-lg font-semibold text-white">Contents</h3>
                                </div>
                                <p className="text-gray-400 text-sm">
                                    Loading table of contents...
                                </p>
                            </motion.div>
                        )}
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <AISummarizer articleContent={articleContent} />

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="floating-card p-8"
                        >
                            <div className="wiki-content">
                                {articleContent.map((section, index) => (
                                    <motion.section
                                        key={section.id || index}
                                        id={section.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="mb-8 scroll-mt-24"
                                    >
                                        {section.title && section.title !== 'Introduction' && (
                                            <h2 className="text-2xl font-bold text-white mb-4 font-serif border-b border-gray-700/50 pb-2">
                                                {section.title}
                                            </h2>
                                        )}
                                        <div dangerouslySetInnerHTML={{ __html: section.content }} />
                                    </motion.section>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* AI Chatbot */}
            <AIChatbot
                articleContent={articleContent}
                isOpen={showChatbot}
                onClose={() => setShowChatbot(false)}
            />
        </motion.div>
    );
};