import nlp from 'compromise';
import natural from 'natural';
import { KeywordResult } from '../types/analysis';

export function extractKeywords(text: string): KeywordResult {
  const doc = nlp(text);

  const nouns = doc.nouns().out('array');
  const adjectives = doc.adjectives().out('array');

  const terms = [...nouns, ...adjectives]
    .map(term => term.toLowerCase())
    .filter(term => term.length > 3);

  const tfidf = new natural.TfIdf();
  tfidf.addDocument(text.toLowerCase());

  const topKeywords: Array<{ word: string; score: number }> = [];

  tfidf.listTerms(0).forEach((item) => {
    if (item.term.length > 3) {
      topKeywords.push({ word: item.term, score: item.tfidf });
    }
  });

  const uniqueKeywords = [...new Set([...terms, ...topKeywords.map(k => k.word)])];

  return {
    keywords: uniqueKeywords.slice(0, 20),
    topKeywords: topKeywords.slice(0, 10),
  };
}
