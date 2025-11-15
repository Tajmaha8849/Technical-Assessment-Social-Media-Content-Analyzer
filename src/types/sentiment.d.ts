declare module 'sentiment' {
  interface SentimentAnalysis {
    score: number;
    comparative: number;
    positive: string[];
    negative: string[];
  }

  class Sentiment {
    analyze(text: string): SentimentAnalysis;
  }

  export default Sentiment;
}
