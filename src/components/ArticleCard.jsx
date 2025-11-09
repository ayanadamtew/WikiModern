import { Calendar, User, ArrowRight } from 'lucide-react';

export const ArticleCard = ({ article, onClick, type = 'search' }) => {
  const handleClick = () => {
    onClick(article.title);
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString();
  };

  // Function to safely render HTML content from snippet
  const renderSnippet = (snippet) => {
    if (!snippet) return '';
    
    // Create a safe HTML string by only allowing basic tags
    const cleanHtml = snippet
      .replace(/<span class="searchmatch">/g, '<span class="text-orange-400 font-semibold">')
      .replace(/<\/span>/g, '</span>');
    
    return { __html: cleanHtml };
  };

  // Function to get clean text for summary cards
  const getCleanText = (text) => {
    if (!text) return '';
    return text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  };

  return (
    <div className="floating-card overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group">
      {type === 'summary' && article.thumbnail && (
        <img
          src={article.thumbnail.source}
          alt={article.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      )}
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-3 line-clamp-2 group-hover:text-orange-400 transition-colors duration-200">
          {article.title}
        </h3>
        
        <div className="flex items-center text-sm text-gray-400 mb-3 space-x-4">
          {article.timestamp && (
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(article.timestamp)}</span>
            </div>
          )}
          {article.user && (
            <div className="flex items-center space-x-1">
              <User className="w-4 h-4" />
              <span>{article.user}</span>
            </div>
          )}
          {article.wordcount && (
            <div className="text-xs text-gray-500">
              {article.wordcount} words
            </div>
          )}
        </div>

        <div className="text-gray-300 mb-4 line-clamp-3 min-h-[4.5rem]">
          {type === 'summary' ? (
            <p className="leading-relaxed">
              {getCleanText(article.extract)}
            </p>
          ) : (
            <div 
              className="leading-relaxed prose prose-sm prose-invert max-w-none"
              dangerouslySetInnerHTML={renderSnippet(article.snippet)}
            />
          )}
        </div>

        <button
          onClick={handleClick}
          className="flex items-center space-x-2 text-orange-500 hover:text-orange-400 font-medium transition-all duration-200 group-hover:translate-x-1"
        >
          <span>Read full article</span>
          <ArrowRight className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
        </button>
      </div>
    </div>
  );
};