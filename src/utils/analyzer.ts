import { AnalysisResult } from '../types/analysis';
import { analyzeSentiment } from './sentimentAnalyzer';
import { detectToxicity } from './toxicityDetector';
import { extractKeywords } from './keywordExtractor';
import { extractEntities } from './entityExtractor';
import { generateSummary } from './summarizer';
import { generateHashtags } from './hashtagGenerator';
import { calculateContentScore } from './contentScorer';

export async function analyzeContent(text: string): Promise<AnalysisResult> {
  if (!text || text.trim().length === 0) {
    throw new Error('No text to analyze');
  }

  const sentiment = analyzeSentiment(text);
  const toxicity = detectToxicity(text);
  const keywords = extractKeywords(text);
  const entities = extractEntities(text);
  const summary = generateSummary(text);
  const hashtags = generateHashtags(text, keywords.keywords);
  const score = calculateContentScore(text, sentiment, toxicity, keywords);

  return {
    sentiment,
    toxicity,
    keywords,
    entities,
    summary,
    hashtags,
    score,
  };
}
