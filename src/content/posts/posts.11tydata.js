function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function normalizeSlug(value, fallback) {
  const raw = String(value || '').trim();

  if (!raw) {
    return slugify(fallback);
  }

  if (raw.includes('/') || raw.toLowerCase().includes('index.html')) {
    return slugify(fallback);
  }

  const segments = raw
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean)
    .filter((segment) => segment.toLowerCase() !== 'index.html');

  const candidate = segments.length > 0 ? segments[segments.length - 1] : raw;
  const normalized = slugify(candidate);

  return normalized || slugify(fallback);
}

function normalizeTags(value) {
  if (!value) {
    return [];
  }

  const items = Array.isArray(value)
    ? value
    : String(value)
        .split(/\r?\n|,/)
        .map((item) => item.trim())
        .filter(Boolean);

  return items
    .map((item) => slugify(item))
    .filter(Boolean);
}

function hasSafePermalink(value) {
  if (!value) {
    return false;
  }

  const permalink = String(value).trim();

  return permalink.startsWith('/')
    && !permalink.includes('/posts/')
    && !permalink.includes('index.html/index.html')
    && !/\s/.test(permalink);
}

function normalizeType(value) {
  const normalized = slugify(value);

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
}

function getLayout(type) {
  const layoutMap = {
    guides: 'guide.njk',
    reviews: 'review.njk',
    comparisons: 'comparison.njk',
    tools: 'page.njk'
  };

  return layoutMap[normalizeType(type)] || 'page.njk';
}

function getBasePath(type) {
  const typeMap = {
    guides: 'guides',
    reviews: 'reviews',
    comparisons: 'comparisons',
    tools: 'tools'
  };

  return typeMap[normalizeType(type)] || 'tools';
}

export default {
  eleventyComputed: {
    type: (data) => normalizeType(data.type),
    slug: (data) => normalizeSlug(data.slug || data.page?.fileSlug, data.page?.fileSlug || data.title || 'post'),
    pubDate: (data) => data.pubDate || data.date,
    category: (data) => {
      if (!data.category) {
        return data.category;
      }

      return slugify(data.category);
    },
    tags: (data) => normalizeTags(data.tags),
    layout: (data) => data.layout || getLayout(data.type),
    permalink: (data) => {
      if (hasSafePermalink(data.permalink)) {
        return data.permalink;
      }

      const slug = normalizeSlug(data.slug || data.page?.fileSlug, data.page?.fileSlug || data.title || 'post');
      return `/${getBasePath(data.type)}/${slug}/index.html`;
    },
    image: (data) => {
      if (!data.image) {
        return data.image;
      }

      if (typeof data.image === 'string') {
        return {
          url: data.image,
          alt: data.title || 'Article image'
        };
      }

      return {
        ...data.image,
        alt: data.image.alt || data.title || 'Article image'
      };
    }
  }
};