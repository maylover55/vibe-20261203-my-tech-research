import { Clock, History, Sparkles, Trash2, X } from 'lucide-react';
import { formatHistoryDate } from '../services/historyService';

export default function HistoryPanel({
  items,
  activeId,
  onSelect,
  onDelete,
  onClear,
}) {
  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl shadow-lg p-6 transition-colors">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold text-gray-800 dark:text-slate-100">
              저장된 분석 히스토리
            </h2>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 dark:bg-primary/20 text-primary">
              {items.length}건
            </span>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-medium text-gray-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400
                       flex items-center gap-1 px-2.5 py-1.5 rounded-lg
                       hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              전체 삭제
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-slate-400 py-2">
            아직 저장된 분석 히스토리가 없습니다. 기술을 분석하면 브라우저 로컬에 자동 저장됩니다.
          </p>
        ) : (
          <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {items.map((item) => {
              const isActive = item.id === activeId;
              const formattedDate = formatHistoryDate(item.createdAt);

              return (
                <li
                  key={item.id}
                  className={`flex items-center justify-between gap-2 rounded-xl border transition-all ${
                    isActive
                      ? 'border-primary bg-primary/5 dark:bg-primary/15 shadow-sm'
                      : 'border-gray-200 dark:border-slate-800 hover:border-primary/40 hover:bg-gray-50 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(item)}
                    className="flex-1 min-w-0 text-left px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-semibold text-gray-800 dark:text-slate-100 truncate">
                        {item.techName}
                      </span>
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-full shrink-0 inline-flex items-center gap-1 ${
                          item.isSample
                            ? 'bg-purple-100 dark:bg-purple-950/70 text-secondary dark:text-purple-300'
                            : 'bg-blue-100 dark:bg-blue-950/70 text-primary dark:text-blue-300'
                        }`}
                      >
                        {item.isSample && <Sparkles className="w-3 h-3" />}
                        {item.isSample ? '샘플' : 'AI 분석'}
                      </span>
                    </div>

                    {formattedDate && (
                      <span className="text-xs text-gray-500 dark:text-slate-400 flex items-center gap-1 shrink-0">
                        <Clock className="w-3 h-3" />
                        {formattedDate}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    aria-label={`${item.techName} 히스토리 삭제`}
                    className="mr-2 p-1.5 rounded-lg text-gray-400 dark:text-slate-500
                             hover:text-red-600 dark:hover:text-red-400
                             hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
