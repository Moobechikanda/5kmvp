import eleventyPluginSyntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight';
import markdownIt from 'markdown-it';
import { readFileSync } from 'fs';
const authorsData = JSON.parse(readFileSync('./src/_data/authors.json', 'utf-8'));

export default function(eleventyConfig) {
  // Add plugins
  eleventyConfig.addPlugin(eleventyPluginSyntaxHighlight);

  // Passthrough copy for static assets
  eleventyConfig.addPassthroughCopy('src/assets');
  eleventyConfig.addPassthroughCopy({ 'src/robots.txt': 'robots.txt' });
  eleventyConfig.addPassthroughCopy({ 'public': '.' });

  // Custom Markdown parsing
  let markdownItOptions = { html: true, breaks: true, linkify: true };
  eleventyConfig.setLibrary('md', markdownIt(markdownItOptions));

  // Collections (aggregate posts from the unified content tree)
  const getPostDate = (item) => item?.data?.date || item?.data?.pubDate;
  const normalizeType = (value) => {
    const normalized = String(value || '').toLowerCase().trim();
    const typeMap = {
      guide: 'guides',
      guides: 'guides',
      review: 'reviews',
      reviews: 'reviews',
      comparison: 'comparisons',
      comparisons: 'comparisons',
      tool: 'tools',
      tools: 'tools',
      news: 'tools'
    };

    return typeMap[normalized] || 'tools';
  };
  const normalizeCategory = (value) => String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  const isHtmlOutput = (item) => Boolean(item?.outputPath && item.outputPath.endsWith('.html'));
  const isDraft = (item) => Boolean(item?.data?.draft);
  const isNoIndex = (item) => Boolean(item?.data?.noindex);
  const isPost = (item) => String(item?.inputPath || '').includes('src/content/posts/');
  const isCategoryPage = (item) => typeof item?.url === 'string' && item.url.startsWith('/categories/');

  const excludedExactUrls = new Set([
    '/feed.xml',
    '/robots.txt',
    '/sitemap.xml',
    '/sitemap-pages.xml',
    '/sitemap-posts.xml',
    '/sitemap-categories.xml',
    '/affiliate-disclaimer/',
    '/cookie-policy/',
    '/privacy-policy/',
    '/terms-of-use/',
    '/search/',
    '/authors/'
  ]);

  const excludedPrefixes = ['/tags/', '/page/'];

  const isExcludedUrl = (url) => {
    if (!url) return true;
    if (excludedExactUrls.has(url)) return true;
    return excludedPrefixes.some((prefix) => url.startsWith(prefix));
  };

  const isIndexableSitemapItem = (item) => {
    if (isDraft(item) || isNoIndex(item)) return false;
    if (!item?.url || isExcludedUrl(item.url)) return false;
    if (!isHtmlOutput(item)) return false;
    if (item.url.includes('/content/posts/')) return false;
    return true;
  };

  eleventyConfig.addCollection('articles', function(collectionApi) {
    return collectionApi.getFilteredByGlob('src/content/posts/*.md')
      .filter(item => !item.data.draft)
      .sort((a, b) => new Date(getPostDate(b)) - new Date(getPostDate(a)));
  });

  eleventyConfig.addCollection('featuredArticles', function(collectionApi) {
    return collectionApi.getFilteredByGlob('src/content/posts/*.md')
      .filter(item => item.data.featured && !item.data.draft)
      .sort((a, b) => new Date(getPostDate(b)) - new Date(getPostDate(a)));
  });

  eleventyConfig.addCollection('guides', function(collectionApi) {
    return collectionApi.getFilteredByGlob('src/content/posts/*.md')
      .filter(item => !item.data.draft && normalizeType(item.data.type) === 'guides');
  });

  eleventyConfig.addCollection('reviews', function(collectionApi) {
    return collectionApi.getFilteredByGlob('src/content/posts/*.md')
      .filter(item => !item.data.draft && normalizeType(item.data.type) === 'reviews');
  });

  eleventyConfig.addCollection('comparisons', function(collectionApi) {
    return collectionApi.getFilteredByGlob('src/content/posts/*.md')
      .filter(item => !item.data.draft && normalizeType(item.data.type) === 'comparisons');
  });

  eleventyConfig.addCollection('tools', function(collectionApi) {
    return collectionApi.getFilteredByGlob('src/content/posts/*.md')
      .filter(item => !item.data.draft && normalizeType(item.data.type) === 'tools')
      .sort((a, b) => new Date(getPostDate(b)) - new Date(getPostDate(a)));
  });

  eleventyConfig.addCollection('allTags', function(collectionApi) {
    const articles = collectionApi.getFilteredByGlob('src/content/posts/*.md')
      .filter(item => !item.data.draft);
    const tags = new Set();
    articles.forEach(article => {
      if (article.data.tags) {
        article.data.tags.forEach(tag => tags.add(tag));
      }
    });
    return Array.from(tags).sort();
  });

  eleventyConfig.addCollection('sitemapPosts', function(collectionApi) {
    const seen = new Set();

    return collectionApi
      .getAll()
      .filter((item) => isIndexableSitemapItem(item) && isPost(item))
      .filter((item) => {
        if (seen.has(item.url)) return false;
        seen.add(item.url);
        return true;
      });
  });

  eleventyConfig.addCollection('sitemapCategories', function(collectionApi) {
    const seen = new Set();

    return collectionApi
      .getAll()
      .filter((item) => isIndexableSitemapItem(item) && isCategoryPage(item))
      .filter((item) => {
        if (seen.has(item.url)) return false;
        seen.add(item.url);
        return true;
      });
  });

  eleventyConfig.addCollection('sitemapPages', function(collectionApi) {
    const seen = new Set();

    return collectionApi
      .getAll()
      .filter((item) => isIndexableSitemapItem(item))
      .filter((item) => !isPost(item) && !isCategoryPage(item))
      .filter((item) => {
        if (seen.has(item.url)) return false;
        seen.add(item.url);
        return true;
      });
  });

  eleventyConfig.addCollection('authors', function(collectionApi) {
    return authorsData.map(author => ({
      data: author,
      url: `/authors/${author.slug}/`
    }));
  });

  // Filters
  eleventyConfig.addFilter('limit', function(array, limit) {
    if (!Array.isArray(array)) return [];
    return array.slice(0, limit);
  });

  eleventyConfig.addFilter('slice', function(array, start, end) {
    if (!Array.isArray(array)) return [];
    return array.slice(start, end);
  });

  eleventyConfig.addFilter('filterByCategory', function(array, category) {
    if (!Array.isArray(array)) return [];
    return array.filter(item => normalizeCategory(item.data.category) === normalizeCategory(category));
  });

  eleventyConfig.addFilter('filterByTag', function(array, tag) {
    if (!Array.isArray(array)) return [];
    return array.filter(item => item.data.tags && item.data.tags.includes(tag));
  });

  eleventyConfig.addFilter('adjacentPosts', function(collection, currentUrl) {
    if (!Array.isArray(collection) || !currentUrl) {
      return { previous: null, next: null };
    }

    const currentIndex = collection.findIndex(item => item.url === currentUrl);
    if (currentIndex === -1) {
      return { previous: null, next: null };
    }

    const newer = currentIndex > 0 ? collection[currentIndex - 1] : null;
    const older = currentIndex < collection.length - 1 ? collection[currentIndex + 1] : null;

    return {
      previous: older,
      next: newer
    };
  });

  eleventyConfig.addFilter('relatedByCategory', function(collection, currentUrl, category, limit = 3) {
    if (!Array.isArray(collection) || !category) return [];

    const normalizedCategory = normalizeCategory(category);
    return collection
      .filter(item => item.url !== currentUrl)
      .filter(item => normalizeCategory(item?.data?.category) === normalizedCategory)
      .slice(0, limit);
  });

  eleventyConfig.addFilter('getAllTags', function(articles) {
    const tags = new Set();
    articles.forEach(article => {
      if (article.data.tags) {
        article.data.tags.forEach(tag => tags.add(tag));
      }
    });
    return Array.from(tags).sort();
  });

  eleventyConfig.addFilter('findAuthor', function(authors, slug) {
    if (!Array.isArray(authors)) return null;
    return authors.find(a => a.slug === slug);
  });

  eleventyConfig.addFilter('findCategory', function(categories, slug) {
    if (!Array.isArray(categories)) return null;
    return categories.find(c => c.slug === slug);
  });

  eleventyConfig.addFilter('readingTime', function(content) {
    if (!content) return 0;
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  });

  eleventyConfig.addFilter('excerpt', function(content, length = 160) {
    if (!content) return '';
    const stripped = content.replace(/[#*`_>\-]/g, '').trim();
    if (stripped.length <= length) return stripped;
    return stripped.slice(0, length).trim() + '...';
  });

  eleventyConfig.addFilter('slugify', function(str) {
    if (!str) return '';
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  });

  eleventyConfig.addFilter('capitalize', function(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  });

  eleventyConfig.addFilter('dateFormat', function(date, format = 'long') {
    if (typeof date === 'string') {
      date = new Date(date);
    }
    if (!(date instanceof Date) || isNaN(date)) {
      return '';
    }
    if (format === 'long') {
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
    if (format === 'iso') {
      return date.toISOString().split('T')[0];
    }
    return date.toLocaleDateString('en-US');
  });

  eleventyConfig.addFilter("related", function(collection, current, limit = 3) {
    if (!collection) return [];

    return collection
      .filter(item =>
        item.url !== current.url &&
        item.data.type === current.data.type
      )
      .slice(0, limit);
  });

  // Shortcodes
  eleventyConfig.addShortcode('year', function() {
    return new Date().getFullYear();
  });

  return {
    dir: {
      input: 'src',
      output: '_site',
      includes: '_includes',
      layouts: '_layouts',
      data: '_data'
    },
    templateFormats: ['md', 'njk', 'html', '11ty.js'],
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
    dataTemplateEngine: 'json'
  };
}
