export interface SentimentResult {
  score: number;
  comparative: number;
  label: 'positive' | 'negative' | 'neutral';
  positive: string[];
  negative: string[];
}

export interface ToxicityResult {
  isToxic: boolean;
  toxicWords: string[];
  toxicityLevel: 'none' | 'low' | 'moderate' | 'high';
}

export interface KeywordResult {
  keywords: string[];
  topKeywords: Array<{ word: string; score: number }>;
}

export interface EntityResult {
  people: string[];
  organizations: string[];
  places: string[];
}

export interface SummaryResult {
  summary: string;
  sentences: string[];
}

export interface HashtagResult {
  hashtags: string[];
}

export interface ContentScore {
  overall: number;
  breakdown: {
    sentiment: number;
    toxicity: number;
    keywordRichness: number;
    readability: number;
  };
  explanation: string;
}

export interface AnalysisResult {
  sentiment: SentimentResult;
  toxicity: ToxicityResult;
  keywords: KeywordResult;
  entities: EntityResult;
  summary: SummaryResult;
  hashtags: HashtagResult;
  score: ContentScore;
}
