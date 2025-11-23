/**
 * UTILS & EXTRACTORS
 */

// Robust Author Extractor
export const extractAuthors = (publication_info) => {
  if (!publication_info) return [{ name: "Unknown Author", link: null }];

  if (publication_info.authors && Array.isArray(publication_info.authors)) {
    return publication_info.authors.map(a => ({
      name: a.name,
      link: a.link || (a.author_id ? `https://scholar.google.com/citations?user=${a.author_id}` : null)
    }));
  }

  if (publication_info.summary) {
    const parts = publication_info.summary.split('-');
    const authorsPart = parts[0] || "";
    return authorsPart.split(',').slice(0, 4).map(name => ({
      name: name.trim(),
      link: null 
    })).filter(a => a.name);
  }

  return [{ name: "Unknown Author", link: null }];
};

// Robust Year Extractor
export const extractYear = (publication_info) => {
  if (!publication_info || !publication_info.summary) return "N/A";
  const match = publication_info.summary.match(/\b(19|20)\d{2}\b/);
  return match ? parseInt(match[0]) : "N/A";
};

