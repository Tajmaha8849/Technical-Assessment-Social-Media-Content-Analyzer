import natural from 'natural';
import { SummaryResult } from '../types/analysis';

const tokenizer = new natural.SentenceTokenizer(['en']);

export function generateSummary(text: string, numSentences: number = 3): SummaryResult {
  const sentences = tokenizer.tokenize(text);

  if (!sentences || sentences.length === 0) {
    return {
      summary: '',
      sentences: [],
    };
  }

  if (sentences.length <= numSentences) {
    return {
      summary: sentences.join(' '),
      sentences: sentences,
    };
  }

  const words = text.toLowerCase().split(/\s+/);
  const wordFreq: { [key: string]: number } = {};

  words.forEach((word) => {
    const cleanWord = word.replace(/[^a-z0-9]/g, '');
    if (cleanWord.length > 3) {
      wordFreq[cleanWord] = (wordFreq[cleanWord] || 0) + 1;
    }
  });

  const sentenceScores = sentences.map((sentence, index) => {
    const sentenceWords = sentence.toLowerCase().split(/\s+/);
    let score = 0;

    sentenceWords.forEach((word) => {
      const cleanWord = word.replace(/[^a-z0-9]/g, '');
      score += wordFreq[cleanWord] || 0;
    });

    const positionScore = 1 - index / sentences.length;
    score += positionScore * 10;

    return { sentence, score, index };
  });

  sentenceScores.sort((a, b) => b.score - a.score);

  const topSentences = sentenceScores
    .slice(0, numSentences)
    .sort((a, b) => a.index - b.index)
    .map((item) => item.sentence);

  return {
    summary: topSentences.join(' '),
    sentences: topSentences,
  };
}
