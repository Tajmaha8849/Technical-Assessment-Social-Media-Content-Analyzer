import {
  Heart,
  AlertTriangle,
  Tag,
  Users,
  FileText,
  Hash,
  Award,
  TrendingUp,
  TrendingDown,
  Minus,
} from 'lucide-react';
import { AnalysisResult } from '../types/analysis';

interface AnalysisDashboardProps {
  analysis: AnalysisResult;
}

export default function AnalysisDashboard({ analysis }: AnalysisDashboardProps) {
  const getSentimentIcon = () => {
    switch (analysis.sentiment.label) {
      case 'positive':
        return <TrendingUp className="w-6 h-6 text-green-400" />;
      case 'negative':
        return <TrendingDown className="w-6 h-6 text-red-400" />;
      default:
        return <Minus className="w-6 h-6 text-yellow-400" />;
    }
  };

  const getSentimentColor = () => {
    switch (analysis.sentiment.label) {
      case 'positive':
        return 'text-green-400';
      case 'negative':
        return 'text-red-400';
      default:
        return 'text-yellow-400';
    }
  };

  const getToxicityColor = () => {
    switch (analysis.toxicity.toxicityLevel) {
      case 'none':
        return 'text-green-400';
      case 'low':
        return 'text-yellow-400';
      case 'moderate':
        return 'text-orange-400';
      default:
        return 'text-red-400';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-blue-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-blue-500 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Heart className="w-5 h-5" />
              Sentiment
            </h3>
            {getSentimentIcon()}
          </div>
          <div className={`text-3xl font-bold mb-2 ${getSentimentColor()}`}>
            {analysis.sentiment.label.toUpperCase()}
          </div>
          <div className="text-sm text-gray-400">
            Score: {analysis.sentiment.score} | Comparative: {analysis.sentiment.comparative.toFixed(3)}
          </div>
          {analysis.sentiment.positive.length > 0 && (
            <div className="mt-3 text-sm text-green-400">
              Positive: {analysis.sentiment.positive.slice(0, 3).join(', ')}
            </div>
          )}
          {analysis.sentiment.negative.length > 0 && (
            <div className="mt-2 text-sm text-red-400">
              Negative: {analysis.sentiment.negative.slice(0, 3).join(', ')}
            </div>
          )}
        </div>

        <div className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-red-500 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Toxicity
            </h3>
          </div>
          <div className={`text-3xl font-bold mb-2 ${getToxicityColor()}`}>
            {analysis.toxicity.toxicityLevel.toUpperCase()}
          </div>
          <div className="text-sm text-gray-400 mb-3">
            {analysis.toxicity.isToxic ? 'Contains inappropriate content' : 'Clean content'}
          </div>
          {analysis.toxicity.toxicWords.length > 0 && (
            <div className="mt-3 bg-red-900/20 rounded-lg p-3">
              <div className="text-sm text-red-400">
                {analysis.toxicity.toxicWords.length} toxic word(s) detected
              </div>
            </div>
          )}
        </div>

        <div className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700 hover:border-purple-500 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <Award className="w-5 h-5" />
              Content Score
            </h3>
          </div>
          <div className={`text-5xl font-bold mb-2 ${getScoreColor(analysis.score.overall)}`}>
            {analysis.score.overall}
          </div>
          <div className="text-sm text-gray-400 mb-4">
            {analysis.score.explanation}
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">Sentiment:</span>
              <span className="text-gray-300">{analysis.score.breakdown.sentiment}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Toxicity:</span>
              <span className="text-gray-300">{analysis.score.breakdown.toxicity}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Keywords:</span>
              <span className="text-gray-300">{analysis.score.breakdown.keywordRichness}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Readability:</span>
              <span className="text-gray-300">{analysis.score.breakdown.readability}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
            <Tag className="w-5 h-5" />
            Top Keywords
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.keywords.topKeywords.map((kw, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-blue-900/30 text-blue-300 rounded-lg text-sm
                         border border-blue-700/50"
              >
                {kw.word}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
            <Hash className="w-5 h-5" />
            Generated Hashtags
          </h3>
          <div className="flex flex-wrap gap-2">
            {analysis.hashtags.hashtags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-purple-900/30 text-purple-300 rounded-lg text-sm
                         border border-purple-700/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <Users className="w-5 h-5" />
          Named Entities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analysis.entities.people.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2">People</h4>
              <div className="space-y-1">
                {analysis.entities.people.map((person, idx) => (
                  <div key={idx} className="text-sm text-gray-300">• {person}</div>
                ))}
              </div>
            </div>
          )}
          {analysis.entities.organizations.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2">Organizations</h4>
              <div className="space-y-1">
                {analysis.entities.organizations.map((org, idx) => (
                  <div key={idx} className="text-sm text-gray-300">• {org}</div>
                ))}
              </div>
            </div>
          )}
          {analysis.entities.places.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2">Places</h4>
              <div className="space-y-1">
                {analysis.entities.places.map((place, idx) => (
                  <div key={idx} className="text-sm text-gray-300">• {place}</div>
                ))}
              </div>
            </div>
          )}
          {analysis.entities.people.length === 0 &&
           analysis.entities.organizations.length === 0 &&
           analysis.entities.places.length === 0 && (
            <div className="text-gray-400 text-sm col-span-3">No named entities detected</div>
          )}
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl p-6 shadow-xl border border-gray-700">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5" />
          AI Summary
        </h3>
        <p className="text-gray-300 leading-relaxed">
          {analysis.summary.summary || 'No summary available'}
        </p>
      </div>
    </div>
  );
}
