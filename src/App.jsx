import { useEffect, useState } from 'react';
import InputForm from './components/InputForm';
import HistoryPanel from './components/HistoryPanel';
import AnalysisResults from './components/AnalysisResults';
import ReportGenerator from './components/ReportGenerator';
import ThemeToggle from './components/ThemeToggle';
import {
  analyzeRnD,
  getSampleAnalysis,
  hasConfiguredApiKey,
} from './services/gptService';
import {
  clearHistory,
  deleteHistoryItem,
  loadHistory,
  saveHistoryItem,
} from './services/historyService';
import { applyTheme, loadTheme } from './services/themeService';
import {
  generateMarkdownReport,
  downloadMarkdown,
} from './services/reportService';
import { AlertCircle, KeyRound, Zap } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [techName, setTechName] = useState('');
  const [isSample, setIsSample] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(() => loadHistory());
  const [activeHistoryId, setActiveHistoryId] = useState(null);
  const [theme, setTheme] = useState(() => loadTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const apiKeyReady = hasConfiguredApiKey();

  const handleAnalyze = async (name) => {
    setIsLoading(true);
    setError(null);
    setIsSample(false);
    setTechName(name);

    try {
      const result = await analyzeRnD(name);
      setAnalysisData(result);
      const { items, savedItem } = saveHistoryItem({
        techName: name,
        data: result,
        isSample: false,
      });
      setHistory(items);
      setActiveHistoryId(savedItem.id);
    } catch (err) {
      setError(
        err?.message || '분석 중 오류가 발생했습니다. API 키를 확인해주세요.'
      );
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreviewSample = (name) => {
    setError(null);
    setTechName(name);
    setIsSample(true);
    const sampleResult = getSampleAnalysis(name);
    setAnalysisData(sampleResult);
    const { items, savedItem } = saveHistoryItem({
      techName: name,
      data: sampleResult,
      isSample: true,
    });
    setHistory(items);
    setActiveHistoryId(savedItem.id);
  };

  const handleSelectHistory = (item) => {
    setError(null);
    setTechName(item.techName);
    setAnalysisData(item.data);
    setIsSample(Boolean(item.isSample));
    setActiveHistoryId(item.id);
  };

  const handleDeleteHistory = (id) => {
    const updated = deleteHistoryItem(id);
    setHistory(updated);
    if (activeHistoryId === id) {
      setActiveHistoryId(null);
    }
  };

  const handleClearHistory = () => {
    setHistory(clearHistory());
    setActiveHistoryId(null);
  };

  const handleDownload = (data, name) => {
    const markdown = generateMarkdownReport(data, name);
    downloadMarkdown(markdown, name);
  };

  return (
    <div className="min-h-screen py-8 sm:py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 상단 테마 선택 바 */}
        <div className="flex justify-end mb-6">
          <ThemeToggle theme={theme} onChange={setTheme} />
        </div>

        {/* 헤더 */}
        <header className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Zap className="w-12 h-12 text-primary" />
            <h1
              className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-secondary
                         bg-clip-text text-transparent"
            >
              R&amp;D TechInsight
            </h1>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-slate-300">
            AI 기반 R&amp;D 기술 분석 리서치 플랫폼
          </p>
        </header>

        {/* API 키 안내 배너 */}
        {!apiKeyReady && (
          <div className="max-w-2xl mx-auto mb-6 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-xl p-4 flex items-start gap-3">
            <KeyRound className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-900 dark:text-amber-200">
              <p className="font-semibold mb-1">OpenAI API 키 설정 안내</p>
              <p className="text-amber-800 dark:text-amber-300">
                실시간 AI 기술 분석을 사용하려면 프로젝트 루트에{' '}
                <code className="bg-amber-100 dark:bg-amber-900/70 px-1.5 py-0.5 rounded text-xs font-mono">
                  .env
                </code>{' '}
                파일을 만들고{' '}
                <code className="bg-amber-100 dark:bg-amber-900/70 px-1.5 py-0.5 rounded text-xs font-mono">
                  VITE_OPENAI_API_KEY
                </code>
                를 설정하세요. 키가 없어도 아래 샘플 미리보기로 기능을 체험할 수 있습니다.
              </p>
            </div>
          </div>
        )}

        {/* 입력 폼 */}
        <InputForm
          onAnalyze={handleAnalyze}
          onPreviewSample={handlePreviewSample}
          isLoading={isLoading}
        />

        {/* 저장된 분석 히스토리 */}
        <HistoryPanel
          items={history}
          activeId={activeHistoryId}
          onSelect={handleSelectHistory}
          onDelete={handleDeleteHistory}
          onClear={handleClearHistory}
        />

        {/* 에러 메시지 */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 bg-red-50 dark:bg-red-950/50 border-l-4 border-red-500 p-4 rounded-r-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <p className="text-red-700 dark:text-red-300 text-sm leading-relaxed">
              {error}
            </p>
          </div>
        )}

        {/* 분석 결과 */}
        <AnalysisResults
          data={analysisData}
          techName={techName}
          isSample={isSample}
        />

        {/* 리포트 생성 */}
        <ReportGenerator
          data={analysisData}
          techName={techName}
          onDownload={handleDownload}
        />
      </div>
    </div>
  );
}
