import Sentiment from 'sentiment';
import { SentimentResult } from '../types/analysis';

const sentiment = new Sentiment();

export function analyzeSentiment(text: string): SentimentResult {
  const result = sentiment.analyze(text);

  let label: 'positive' | 'negative' | 'neutral';
  if (result.score > 0) {
    label = 'positive';
  } else if (result.score < 0) {
    label = 'negative';
  } else {
    label = 'neutral';
  }

  return {
    score: result.score,
    comparative: result.comparative,
    label,
    positive: result.positive,
    negative: result.negative,
  };
}
