import { formatTimestamp, normalizeAnalysisData } from '../utils/formatters.js';

const HISTORY_STORAGE_KEY = 'rnd_tech_insight_history_v1';
const MAX_HISTORY_ITEMS = 20;

function isStorageAvailable() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function isValidHistoryItem(item) {
  return (
    item &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    typeof item.techName === 'string' &&
    item.data &&
    typeof item.data === 'object'
  );
}

function persistHistory(items) {
  if (!isStorageAvailable()) return;

  try {
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('히스토리 로컬 저장 실패:', error);
  }
}

/**
 * localStorage에서 저장된 분석 히스토리 목록을 불러옵니다.
 */
export function loadHistory() {
  if (!isStorageAvailable()) return [];

  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isValidHistoryItem);
  } catch (error) {
    console.error('히스토리 불러오기 실패:', error);
    return [];
  }
}

/**
 * 새 분석 결과를 로컬 히스토리 최상단에 저장하고 최신 목록과 생성된 항목을 반환합니다.
 */
export function saveHistoryItem({ techName, data, isSample = false }) {
  const newItem = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    techName: String(techName || '').trim() || '기술 분석',
    data: normalizeAnalysisData(data),
    isSample: Boolean(isSample),
    createdAt: new Date().toISOString(),
  };

  const current = loadHistory();
  const updated = [newItem, ...current].slice(0, MAX_HISTORY_ITEMS);
  persistHistory(updated);

  return { items: updated, savedItem: newItem };
}

/**
 * 지정한 id의 히스토리 항목을 삭제하고 최신 목록을 반환합니다.
 */
export function deleteHistoryItem(id) {
  const updated = loadHistory().filter((item) => item.id !== id);
  persistHistory(updated);
  return updated;
}

/**
 * 저장된 모든 히스토리를 삭제합니다.
 */
export function clearHistory() {
  if (isStorageAvailable()) {
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch (error) {
      console.error('히스토리 초기화 실패:', error);
    }
  }
  return [];
}

/**
 * 저장된 ISO 일시 문자열을 한국어 로케일 형식으로 포맷합니다.
 */
export function formatHistoryDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return formatTimestamp(date);
}
