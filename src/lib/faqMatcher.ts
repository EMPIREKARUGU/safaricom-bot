import { FAQ } from "./faqData";

/**
 * Calculate similarity ratio between two strings using a simple algorithm
 * Similar to Python's difflib.SequenceMatcher
 */
function calculateSimilarity(str1: string, str2: string): number {
  const s1 = str1.toLowerCase();
  const s2 = str2.toLowerCase();
  
  // Quick checks
  if (s1 === s2) return 1.0;
  if (s1.length === 0 || s2.length === 0) return 0.0;
  
  // Check if one string contains the other
  if (s1.includes(s2) || s2.includes(s1)) {
    const longer = Math.max(s1.length, s2.length);
    const shorter = Math.min(s1.length, s2.length);
    return shorter / longer * 0.9; // Slightly reduce for partial matches
  }
  
  // Word-based matching
  const words1 = s1.split(/\s+/);
  const words2 = s2.split(/\s+/);
  
  let matchCount = 0;
  for (const word1 of words1) {
    for (const word2 of words2) {
      if (word1 === word2 || word1.includes(word2) || word2.includes(word1)) {
        matchCount++;
        break;
      }
    }
  }
  
  const avgWords = (words1.length + words2.length) / 2;
  return matchCount / avgWords;
}

/**
 * Find the best matching FAQ for a given query
 * @param query User's question
 * @param faqs Array of FAQ objects
 * @param threshold Minimum similarity threshold (default: 0.6)
 * @returns Best matching FAQ or null if no match found
 */
export function findBestMatch(
  query: string,
  faqs: FAQ[],
  threshold: number = 0.6
): { faq: FAQ; score: number } | null {
  let bestMatch: FAQ | null = null;
  let highestScore = 0;

  for (const faq of faqs) {
    const score = calculateSimilarity(query, faq.question);
    
    if (score > highestScore && score >= threshold) {
      highestScore = score;
      bestMatch = faq;
    }
  }

  return bestMatch ? { faq: bestMatch, score: highestScore } : null;
}
