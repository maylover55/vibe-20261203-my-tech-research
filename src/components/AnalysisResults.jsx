import InsightCard from './InsightCard';
import { Sparkles } from 'lucide-react';

export default function AnalysisResults({ data, techName, isSample = false }) {
  if (!data) return null;

  const insights = [
    { category: 'market', title: '🌍 글로벌 시장 규모', content: data.market },
    { category: 'competition', title: '🏢 주요 경쟁사 분석', content: data.competition },
    { category: 'pricing', title: '💰 가격대 및 제품 스펙', content: data.pricing },
    { category: 'ksic', title: '📊 한국산업분류(KSIC)', content: data.ksic },
    { category: 'ipc', title: '⚖️ 특허국제분류(IPC)', content: data.ipc },
    { category: 'trend', title: '📈 R&D 트렌드', content: data.trend },
    { category: 'supply', title: '⚠️ 공급망 리스크', content: data.supply },
    { category: 'growth', title: '🚀 적용 분야별 성장성', content: data.growth },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div
        className="bg-gradient-to-r from-primary to-secondary
                   rounded-2xl shadow-xl p-8 mb-8 text-white"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-8 h-8" />
            <h2 className="text-3xl font-bold">분석 결과</h2>
          </div>
          {isSample && (
            <span className="text-xs font-semibold bg-white/20 px-3 py-1 rounded-full">
              샘플 미리보기 모드
            </span>
          )}
        </div>
        <p className="text-xl opacity-90">
          <span className="font-semibold">{techName}</span> 기술에 대한 종합 리서치 인사이트
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((insight) => (
          <InsightCard key={insight.category} {...insight} />
        ))}
      </div>
    </div>
  );
}
