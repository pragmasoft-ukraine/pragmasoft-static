const MAX_LENGTH = 160;

/** Plain-text meta description taken from a post's Markdown body, for posts that do not provide one. */
export const summarize = (body = ''): string | undefined => {
  const text = body
    .split('\n')
    // The leading "*Technologies:* …" line and images say little about the project.
    .filter((line) => !/^\s*(\*+[^*]+:\*+|!\[|#)/.test(line))
    .join(' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(^|\s)(\*|-|\d+[.)])\s+/g, '$1')
    .replace(/[*_`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!text) return undefined;
  if (text.length <= MAX_LENGTH) return text;
  return `${text.slice(0, text.lastIndexOf(' ', MAX_LENGTH)).replace(/[\s.,;:–—-]+$/, '')}…`;
};
