import { useEffect } from 'react';
import { siteConfig } from '../../data/siteConfig';

function setMetaTag(selector, attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export default function SEO({
  title,
  description,
  path = '/',
  keywords,
  noindex = false,
  schema = null,
}) {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} | Digital Marketing & Growth Agency`;
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const canonicalUrl = `${siteConfig.domain}${normalizedPath}`;
  const ogImage = `${siteConfig.domain}/images/hero-studio.jpg`;
  const serializedSchema = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    document.title = fullTitle;
    setCanonical(canonicalUrl);

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, follow' : 'index, follow'
    );
    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords);
    }

    // Open Graph
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMetaTag(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description
    );
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);

    // Twitter
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    setMetaTag(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description
    );
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    // Per-page JSON-LD structured data
    const scriptId = 'page-structured-data';
    let scriptEl = document.getElementById(scriptId);
    if (serializedSchema) {
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = scriptId;
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = serializedSchema;
    } else if (scriptEl) {
      scriptEl.remove();
    }

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, [fullTitle, canonicalUrl, description, keywords, noindex, ogImage, serializedSchema]);

  return null;
}
