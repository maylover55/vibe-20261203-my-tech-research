import { useState } from 'react';
import { Search, Loader2, Sparkles } from 'lucide-react';

const SAMPLE_KEYWORDS = ['고체배터리', 'AI 반도체', '양자컴퓨팅', '소형모듈원전(SMR)'];

export default function InputForm({ onAnalyze, onPreviewSample, isLoading }) {
  const [techName, setTechName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (techName.trim()) {
      onAnalyze(techName.trim());
    }
  };

  const handleSampleClick = () => {
    const target = techName.trim() || '고체배터리';
    if (!techName.trim()) {
      setTechName(target);
    }
    onPreviewSample?.(target);
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl shadow-lg p-8 transition-colors">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-slate-100 mb-4 flex items-center gap-2">
          <Search className="w-6 h-6 text-primary" />
          기술 분석 시작하기
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="tech-name-input"
              className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-2"
            >
              분석할 기술명 입력
            </label>
            <input
              id="tech-name-input"
              type="text"
              value={techName}
              onChange={(e) => setTechName(e.target.value)}
              placeholder="예: 고체배터리, AI 반도체, 양자컴퓨팅"
              className="w-full px-4 py-3 border-2 border-gray-200 dark:border-slate-700 rounded-lg
                       bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100
                       placeholder:text-gray-400 dark:placeholder:text-slate-500
                       focus:border-primary focus:ring-2 focus:ring-primary/20
                       transition-all outline-none"
              disabled={isLoading}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-500 dark:text-slate-400">추천 기술:</span>
            {SAMPLE_KEYWORDS.map((keyword) => (
              <button
                key={keyword}
                type="button"
                disabled={isLoading}
                onClick={() => setTechName(keyword)}
                className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-slate-800
                         text-gray-700 dark:text-slate-300
                         hover:bg-primary/10 dark:hover:bg-primary/20 hover:text-primary
                         transition-colors disabled:opacity-50"
              >
                {keyword}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={isLoading || !techName.trim()}
            className="w-full bg-gradient-to-r from-primary to-secondary
                     text-white font-semibold py-3 rounded-lg
                     hover:shadow-lg transform hover:-translate-y-0.5
                     disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                     transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                분석 중...
              </>
            ) : (
              '종합 분석 시작'
            )}
          </button>

          {onPreviewSample && (
            <button
              type="button"
              disabled={isLoading}
              onClick={handleSampleClick}
              className="w-full border border-gray-200 dark:border-slate-700
                       bg-gray-50 dark:bg-slate-800/70 hover:bg-gray-100 dark:hover:bg-slate-800
                       text-gray-700 dark:text-slate-200 text-sm font-medium py-2.5 rounded-lg
                       transition-colors flex items-center justify-center gap-1.5
                       disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-secondary" />
              API 키 없이 샘플 결과 미리보기
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
