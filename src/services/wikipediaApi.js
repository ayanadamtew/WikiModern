const WIKIPEDIA_API_URL = 'https://en.wikipedia.org/api/rest_v1';

export class WikipediaApi {
    static async searchArticles(query, limit = 10) {
        try {
            const response = await fetch(
                `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&utf8=&format=json&origin=*&srlimit=${limit}`
            );
            const data = await response.json();
            return data.query.search;
        } catch (error) {
            console.error('Search error:', error);
            throw new Error('Failed to search articles');
        }
    }

    static async getArticleContent(title) {
        try {
            // Get full article HTML
            const response = await fetch(
                `${WIKIPEDIA_API_URL}/page/html/${encodeURIComponent(title)}`
            );

            if (!response.ok) {
                // If HTML endpoint fails, try the mobile endpoint
                const mobileResponse = await fetch(
                    `https://en.wikipedia.org/api/rest_v1/page/mobile-sections/${encodeURIComponent(title)}`
                );

                if (mobileResponse.ok) {
                    const mobileData = await mobileResponse.json();
                    return this.processMobileSections(mobileData);
                }

                throw new Error('Article not found');
            }

            const html = await response.text();
            return html;
        } catch (error) {
            console.error('Article fetch error:', error);
            // Fallback to summary if full content fails
            return this.getArticleSummary(title).then(summary => {
                return this.createFallbackContent(summary);
            });
        }
    }

    static processMobileSections(mobileData) {
        let html = '';

        if (mobileData.lead && mobileData.lead.sections) {
            mobileData.lead.sections.forEach(section => {
                html += `<h2>${section.line || 'Introduction'}</h2>`;
                html += section.text || '';
            });
        }

        if (mobileData.remaining && mobileData.remaining.sections) {
            mobileData.remaining.sections.forEach(section => {
                const level = section.toclevel ? Math.min(section.toclevel + 1, 6) : 2;
                html += `<h${level}>${section.line || 'Section'}</h${level}>`;
                html += section.text || '';
            });
        }

        return html;
    }

    static createFallbackContent(summary) {
        return `
    <div class="wiki-content">
      <h1>${summary.title}</h1>
      ${summary.thumbnail ? `<img src="${summary.thumbnail.source}" alt="${summary.title}" class="float-right ml-4 mb-4 max-w-xs" />` : ''}
      <div class="lead">
        <p>${summary.extract}</p>
      </div>
      <h2>About this article</h2>
      <p>This is a summary view. Full article content could not be loaded at this time.</p>
      <p>You can <a href="${summary.content_urls?.desktop?.page}" target="_blank">view the full article on Wikipedia</a> for complete content.</p>
    </div>
  `;
    }

    static async getArticleSummary(title) {
        try {
            const response = await fetch(
                `${WIKIPEDIA_API_URL}/page/summary/${encodeURIComponent(title)}`
            );
            if (!response.ok) throw new Error('Article not found');
            return await response.json();
        } catch (error) {
            console.error('Summary fetch error:', error);
            throw new Error('Failed to fetch article summary');
        }
    }

    static async getFeaturedArticles() {
        try {
            const response = await fetch(
                `${WIKIPEDIA_API_URL}/feed/featured/${new Date().toISOString().split('T')[0]}`
            );
            const data = await response.json();
            return data.tfa ? [data.tfa] : [];
        } catch (error) {
            console.error('Featured articles error:', error);
            return [];
        }
    }

    static async getRandomArticles(limit = 5) {
        try {
            const response = await fetch(
                `https://en.wikipedia.org/api/rest_v1/page/random/summary?limit=${limit}`
            );
            const data = await response.json();
            return Array.isArray(data) ? data : [data];
        } catch (error) {
            console.error('Random articles error:', error);
            return [];
        }
    }
}