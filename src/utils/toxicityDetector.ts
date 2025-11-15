import { Filter } from 'bad-words';
import { ToxicityResult } from '../types/analysis';

const filter = new Filter();

export function detectToxicity(text: string): ToxicityResult {
  const words = text.toLowerCase().split(/\s+/);
  const toxicWords: string[] = [];

  words.forEach((word) => {
    const cleanWord = word.replace(/[^a-z]/g, '');
    if (filter.isProfane(cleanWord)) {
      toxicWords.push(word);
    }
  });

  const isToxic = toxicWords.length > 0;
  const toxicWordCount = toxicWords.length;
  const wordCount = words.length;
  const toxicityRatio = wordCount > 0 ? toxicWordCount / wordCount : 0;

  let toxicityLevel: 'none' | 'low' | 'moderate' | 'high';
  if (toxicityRatio === 0) {
    toxicityLevel = 'none';
  } else if (toxicityRatio < 0.05) {
    toxicityLevel = 'low';
  } else if (toxicityRatio < 0.1) {
    toxicityLevel = 'moderate';
  } else {
    toxicityLevel = 'high';
  }

  return {
    isToxic,
    toxicWords: [...new Set(toxicWords)],
    toxicityLevel,
  };
}
