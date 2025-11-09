export class ContentParser {
  static parseWikipediaHTML(html) {
    // Create a temporary DOM parser
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // Remove edit sections and other Wikipedia-specific elements
    const elementsToRemove = doc.querySelectorAll(
      '.mw-editsection, .reference, .navbox, .infobox, .mw-jump-link, .metadata, .hatnote, .vertical-navbox, .ambox, .sistersitebox'
    );
    elementsToRemove.forEach(el => el.remove());
    
    // Extract main content - try multiple selectors
    let content = doc.querySelector('#mw-content-text .mw-parser-output') || 
                  doc.querySelector('#mw-content-text') || 
                  doc.querySelector('.mw-body-content') ||
                  doc.querySelector('body');
    
    if (!content) {
      // If no specific content found, use the body but clean it up
      content = doc.body;
      const unwanted = content.querySelectorAll('script, style, nav, header, footer, .mw-nav');
      unwanted.forEach(el => el.remove());
    }
    
    // Convert to structured data
    return this.structureContent(content);
  }

  static structureContent(contentElement) {
    const sections = [];
    let currentSection = { 
      title: 'Introduction', 
      content: '', 
      level: 1,
      id: 'introduction'
    };
    
    // Get all direct children
    const children = Array.from(contentElement.children);
    
    for (const element of children) {
      const tagName = element.tagName.toLowerCase();
      
      // Check if it's a heading (h1-h6)
      if (tagName.match(/^h[1-6]$/)) {
        const headingText = element.textContent.trim();
        
        // Only create new section if heading has meaningful content
        if (headingText && headingText.length > 0) {
          // Save previous section if it has content
          if (currentSection.content.trim()) {
            sections.push({ ...currentSection });
          }
          
          // Determine heading level
          const level = parseInt(tagName[1]);
          const id = this.generateId(headingText);
          
          // Start new section
          currentSection = {
            title: headingText,
            content: element.outerHTML, // Include the heading in content
            level: level,
            id: id
          };
          continue;
        }
      }
      
      // Add content to current section
      if (element.outerHTML && element.outerHTML.trim()) {
        currentSection.content += element.outerHTML;
      }
    }
    
    // Add the last section if it has content
    if (currentSection.content.trim()) {
      sections.push(currentSection);
    }
    
    // If no sections were created (no headings found), create one with all content
    if (sections.length === 0 && contentElement.innerHTML.trim()) {
      sections.push({
        title: 'Article Content',
        content: contentElement.innerHTML,
        level: 1,
        id: 'content'
      });
    }
    
    return sections;
  }

  static generateId(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .replace(/-+/g, '-') // Replace multiple hyphens with single
      .replace(/^-|-$/g, '') // Remove leading/trailing hyphens
      .substring(0, 50); // Limit length
  }

  static extractTableOfContents(sections) {
    if (!sections || sections.length === 0) {
      return [{ title: 'Introduction', level: 1, id: 'introduction' }];
    }
    
    return sections.map(section => ({
      title: section.title,
      level: section.level || 1,
      id: section.id || this.generateId(section.title)
    }));
  }

  // Alternative method for better heading detection
  static extractHeadingsFromHTML(html) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // Get all headings (h1-h6) with proper Wikipedia classes
    const headings = doc.querySelectorAll('h1, h2, h3, h4, h5, h6, .mw-headline');
    
    const sections = [];
    
    headings.forEach((heading, index) => {
      let title = '';
      let level = 2; // Default level
      
      // Extract title text
      if (heading.classList.contains('mw-headline')) {
        title = heading.textContent.trim();
        // Try to determine level from parent
        const parent = heading.parentElement;
        if (parent && parent.tagName.match(/^h[1-6]$/)) {
          level = parseInt(parent.tagName[1]);
        }
      } else {
        title = heading.textContent.trim();
        level = parseInt(heading.tagName[1]);
      }
      
      // Only add if we have a meaningful title
      if (title && title.length > 0 && !title.match(/^edit|contents|menu$/i)) {
        const id = this.generateId(title);
        
        sections.push({
          title: title,
          level: Math.min(level, 6), // Cap at h6
          id: id || `section-${index}`
        });
      }
    });
    
    // Always ensure at least one section
    if (sections.length === 0) {
      sections.push({
        title: 'Introduction',
        level: 1,
        id: 'introduction'
      });
    }
    
    return sections;
  }
}

export default ContentParser;