import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ArticleCard } from './components/ArticleCard';
import { ArticleView } from './components/ArticleView';
import { FeaturesPage } from './components/FeaturesPage';
import { AboutPage } from './components/AboutPage';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useWikipedia } from './hooks/useWikipedia';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [viewingArticle, setViewingArticle] = useState(null);

  const {
    searchResults,
    currentArticle,
    articleContent,
    tableOfContents,
    featuredArticles,
    randomArticles,
    loading,
    error,
    searchArticles,
    getArticle,
    clearSearch,
  } = useWikipedia();

  const handleArticleClick = async (title) => {
    await getArticle(title);
    setViewingArticle(title);
    setCurrentView('article');
  };

  const handleCloseArticle = () => {
    setViewingArticle(null);
    setCurrentView('home');
  };

  const handleSectionClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    if (view === 'home') {
      setViewingArticle(null);
      clearSearch();
    }
  };

  const hasSearchResults = searchResults.length > 0;
  const showFeatured = !hasSearchResults && !loading && !error && currentView === 'home';

  const renderCurrentView = () => {
    switch (currentView) {
      case 'features':
        return <FeaturesPage />;
      case 'about':
        return <AboutPage />;
      case 'article':
        return (
          <ArticleView
            article={currentArticle}
            articleContent={articleContent}
            tableOfContents={tableOfContents}
            onClose={handleCloseArticle}
            onSectionClick={handleSectionClick}
          />
        );
      case 'home':
      default:
        return renderHomeView();
    }
  };

  const renderHomeView = () => (
    <motion.main
      key="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-8"
    >
      {/* Hero Section */}
      <section className="text-center mb-16">
        <motion.h2
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-6xl font-bold text-white mb-6 font-serif"
        >
          Knowledge{' '}
          <span className="gradient-text">Reimagined</span>
        </motion.h2>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-300 max-w-2xl mx-auto mb-8"
        >
          Experience Wikipedia with modern design, AI-powered insights, and seamless reading
        </motion.p>

        <SearchBar
          onSearch={searchArticles}
          loading={loading}
          onClear={clearSearch}
        />
      </section>

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mb-8"
        >
          <ErrorMessage
            message={error}
            onRetry={() => searchResults.length > 0 && searchArticles(searchResults[0]?.title)}
          />
        </motion.div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      )}

      {/* Search Results */}
      {hasSearchResults && (
        <motion.section
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Search Results ({searchResults.length})
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {searchResults.map((article, index) => (
              <motion.div
                key={article.pageid}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <ArticleCard
                  article={article}
                  onClick={handleArticleClick}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Featured Content */}
      {showFeatured && (
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {/* Featured Article */}
          {featuredArticles.length > 0 && (
            <section className="mb-12">
              <h3 className="text-2xl font-semibold text-white mb-6">
                Featured Article
              </h3>
              <div className="grid gap-6">
                {featuredArticles.map((article) => (
                  <ArticleCard
                    key={article.title}
                    article={article}
                    type="summary"
                    onClick={handleArticleClick}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Random Articles */}
          {randomArticles.length > 0 && (
            <section>
              <h3 className="text-2xl font-semibold text-white mb-6">
                Discover More
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {randomArticles.map((article, index) => (
                  <motion.div
                    key={article.title}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <ArticleCard
                      article={article}
                      type="summary"
                      onClick={handleArticleClick}
                    />
                  </motion.div>
                ))}
              </div>
            </section>
          )}
        </motion.div>
      )}
    </motion.main>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header currentView={currentView} onViewChange={handleViewChange} />

      <AnimatePresence mode="wait">
        {renderCurrentView()}
      </AnimatePresence>

      {/* Footer */}
      {currentView !== 'article' && (
        <footer className="bg-gray-800/50 border-t border-gray-700/30 mt-16">
          <div className="container mx-auto px-4 py-8 text-center text-gray-400">
            <p>Powered by Wikipedia API • Built with React & Tailwind CSS • Enhanced with Google Gemini AI</p>
            <p className="text-sm mt-2">
              This project is not affiliated with Wikipedia or the Wikimedia Foundation.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

export default App;