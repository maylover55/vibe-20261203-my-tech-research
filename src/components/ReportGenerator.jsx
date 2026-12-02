import { Download, FileText } from 'lucide-react';

export default function ReportGenerator({ data, techName, onDownload }) {
  if (!data) return null;

  return (
    <div className="w-full max-w-6xl mx-auto mt-8">
      <div className="bg-white dark:bg-slate-900 dark:border dark:border-slate-800 rounded-2xl shadow-lg p-8 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary shrink-0" />
            <div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-slate-100">
                리서치 보고서
              </h3>
              <p className="text-sm text-gray-600 dark:text-slate-400">
                Markdown 형식으로 다운로드 가능
              </p>
            </div>
          </div>

          <button
            onClick={() => onDownload(data, techName)}
            className="bg-gradient-to-r from-primary to-secondary
                     text-white font-semibold px-6 py-3 rounded-lg
                     hover:shadow-lg transform hover:-translate-y-0.5
                     transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            보고서 다운로드
          </button>
        </div>
      </div>
    </div>
  );
}
