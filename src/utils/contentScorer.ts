import textstat from 'text-readability';
import { SentimentResult, ToxicityResult, KeywordResult } from '../types/analysis';
import { ContentScore } from '../types/analysis';

export function calculateContentScore(
  text: string,
  sentiment: SentimentResult,
  toxicity: ToxicityResult,
  keywords: KeywordResult
): ContentScore {
  const sentimentScore = calculateSentimentScore(sentiment);
  const toxicityScore = calculateToxicityScore(toxicity);
  const keywordRichnessScore = calculateKeywordRichnessScore(text, keywords);
  const readabilityScore = calculateReadabilityScore(text);

  const overall = Math.round(
    sentimentScore * 0.25 +
    toxicityScore * 0.3 +
    keywordRichnessScore * 0.25 +
    readabilityScore * 0.2
  );

  const explanation = generateExplanation(
    overall,
    sentimentScore,
    toxicityScore,
    keywordRichnessScore,
    readabilityScore
  );

  return {
    overall: Math.max(0, Math.min(100, overall)),
    breakdown: {
      sentiment: sentimentScore,
      toxicity: toxicityScore,
      keywordRichness: keywordRichnessScore,
      readability: readabilityScore,
    },
    explanation,
  };
}

function calculateSentimentScore(sentiment: SentimentResult): number {
  if (sentiment.label === 'positive') {
    return Math.min(100, 70 + Math.abs(sentiment.score) * 3);
  } else if (sentiment.label === 'negative') {
    return Math.max(30, 50 - Math.abs(sentiment.score) * 3);
  }
  return 60;
}

function calculateToxicityScore(toxicity: ToxicityResult): number {
  const levelScores = {
    none: 100,
    low: 70,
    moderate: 40,
    high: 10,
  };
  return levelScores[toxicity.toxicityLevel];
}

function calculateKeywordRichnessScore(text: string, keywords: KeywordResult): number {
  const words = text.split(/\s+/).length;
  const uniqueKeywords = keywords.keywords.length;

  if (words === 0) return 0;

  const keywordDensity = uniqueKeywords / (words / 100);

  if (keywordDensity < 2) return 40;
  if (keywordDensity < 5) return 70;
  if (keywordDensity < 10) return 90;
  return 95;
}

function calculateReadabilityScore(text: string): number {
  try {
    const fleschScore = textstat.fleschReadingEase(text);

    if (fleschScore >= 80) return 100;
    if (fleschScore >= 60) return 85;
    if (fleschScore >= 50) return 70;
    if (fleschScore >= 30) return 55;
    return 40;
  } catch (error) {
    return 60;
  }
}

function generateExplanation(
  overall: number,
  sentiment: number,
  toxicity: number,
  keywordRichness: number,
  readability: number
): string {
  const parts: string[] = [];

  if (overall >= 80) {
    parts.push('Excellent content quality.');
  } else if (overall >= 60) {
    parts.push('Good content quality.');
  } else if (overall >= 40) {
    parts.push('Moderate content quality.');
  } else {
    parts.push('Content needs improvement.');
  }

  if (sentiment < 50) {
    parts.push('Sentiment is quite negative.');
  } else if (sentiment > 80) {
    parts.push('Very positive sentiment.');
  }

  if (toxicity < 70) {
    parts.push('Contains inappropriate language.');
  } else if (toxicity === 100) {
    parts.push('Clean and appropriate language.');
  }

  if (keywordRichness < 50) {
    parts.push('Could use more relevant keywords.');
  } else if (keywordRichness > 85) {
    parts.push('Rich in relevant keywords.');
  }

  if (readability < 50) {
    parts.push('Consider simplifying the text for better readability.');
  } else if (readability > 85) {
    parts.push('Easy to read and understand.');
  }

  return parts.join(' ');
}
