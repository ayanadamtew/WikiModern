import { useState, useEffect } from 'react';
import { WikipediaApi } from '../services/wikipediaApi';
import { ContentParser } from '../utils/contentParser';

export const useWikipedia = () => {
    const [searchResults, setSearchResults] = useState([]);
    const [currentArticle, setCurrentArticle] = useState(null);
    const [articleContent, setArticleContent] = useState(null);
    const [tableOfContents, setTableOfContents] = useState([]);
    const [featuredArticles, setFeaturedArticles] = useState([]);
    const [randomArticles, setRandomArticles] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const searchArticles = async (query) => {
        if (!query.trim()) return;

        setLoading(true);
        setError(null);
        try {
            const results = await WikipediaApi.searchArticles(query);
            setSearchResults(results);
        } catch (err) {
            setError(err.message);
            setSearchResults([]);
        } finally {
            setLoading(false);
        }
    };

    const getArticle = async (title) => {
        setLoading(true);
        setError(null);
        try {
            const [summary, content] = await Promise.all([
                WikipediaApi.getArticleSummary(title),
                WikipediaApi.getArticleContent(title)
            ]);

            let parsedContent;
            let toc;

            // Try multiple parsing strategies
            try {
                parsedContent = ContentParser.parseWikipediaHTML(content);
                toc = ContentParser.extractTableOfContents(parsedContent);
            } catch (parseError) {
                console.warn('Primary parsing failed, trying alternative:', parseError);
                // Fallback: extract headings directly
                toc = ContentParser.extractHeadingsFromHTML(content);
                parsedContent = [{
                    title: 'Article Content',
                    content: content,
                    level: 1,
                    id: 'content'
                }];
            }

            // Ensure we have at least one TOC item
            if (!toc || toc.length === 0) {
                toc = [{ title: 'Introduction', level: 1, id: 'introduction' }];
            }

            setCurrentArticle(summary);
            setArticleContent(parsedContent);
            setTableOfContents(toc);
        } catch (err) {
            setError(err.message);
            setCurrentArticle(null);
            setArticleContent(null);
            setTableOfContents([{ title: 'Introduction', level: 1, id: 'introduction' }]);
        } finally {
            setLoading(false);
        }
    };

    const loadFeaturedArticles = async () => {
        try {
            const featured = await WikipediaApi.getFeaturedArticles();
            setFeaturedArticles(featured);
        } catch (err) {
            console.error('Failed to load featured articles:', err);
        }
    };

    const loadRandomArticles = async () => {
        try {
            const random = await WikipediaApi.getRandomArticles(5);
            setRandomArticles(random);
        } catch (err) {
            console.error('Failed to load random articles:', err);
        }
    };

    const clearSearch = () => {
        setSearchResults([]);
        setError(null);
    };

    useEffect(() => {
        loadFeaturedArticles();
        loadRandomArticles();
    }, []);

    return {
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
    };
};