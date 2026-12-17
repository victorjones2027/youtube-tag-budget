/**
 * youtube-tag-budget
 * Exact quote-aware 500-character calculator for YouTube Studio video tags.
 * Multi-word tags (containing a space) incur +2 characters for YouTube Studio's internal quoting,
 * plus 1 character per comma separator between tags.
 *
 * Interactive browser tool: https://youtube-tag-generator.com/youtube-tag-counter/
 */

export const YOUTUBE_CHAR_LIMIT = 500;

export function sanitizeTag(raw) {
  return String(raw || '')
    .replace(/#/g, '')
    .replace(/,/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tagCost(tag, hasPrevious = false) {
  const clean = String(tag || '').trim();
  if (!clean) return 0;
  return clean.length + (clean.includes(' ') ? 2 : 0) + (hasPrevious ? 1 : 0);
}

export function tagTotal(tags) {
  let total = 0;
  let count = 0;
  for (const raw of tags || []) {
    const clean = String(raw || '').trim();
    if (!clean) continue;
    total += tagCost(clean, count > 0);
    count += 1;
  }
  return total;
}

export function packTagsToBudget(tags, limit = YOUTUBE_CHAR_LIMIT) {
  const packed = [];
  const overflow = [];
  const seen = new Set();
  let total = 0;

  for (const raw of tags || []) {
    const clean = sanitizeTag(raw);
    if (!clean) continue;
    const key = clean.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const add = tagCost(clean, packed.length > 0);
    if (total + add <= limit) {
      packed.push(clean);
      total += add;
    } else {
      overflow.push(clean);
    }
  }

  return { packed, overflow, totalChars: total, remainingChars: Math.max(0, limit - total) };
}
