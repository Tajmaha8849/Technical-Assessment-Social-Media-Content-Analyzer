import nlp from 'compromise';
import { HashtagResult } from '../types/analysis';

export function generateHashtags(text: string, keywords: string[]): HashtagResult {
  const doc = nlp(text);

  const nouns = doc.nouns().out('array') as string[];
  const topics = doc.topics().out('array') as string[];

  const allTerms = [...nouns, ...topics, ...keywords]
    .map((term) => term.trim())
    .filter((term) => term.length > 3)
    .map((term) => term.toLowerCase());

  const uniqueTerms = [...new Set(allTerms)];

  const hashtags = uniqueTerms
    .slice(0, 15)
    .map((term) => {
      const words = term.split(/\s+/);
      const formatted = words
        .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
        .join('');
      return `#${formatted}`;
    });

  return {
    hashtags,
  };
}
