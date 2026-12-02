const INSIGHT_KEYS = [
  'market',
  'competition',
  'pricing',
  'ksic',
  'ipc',
  'trend',
  'supply',
  'growth',
];

/**
 * GPT 응답 항목(문자열, 배열, 객체 등)을 화면과 리포트에 표시하기 좋은 문자열로 변환합니다.
 */
export function formatInsightContent(value) {
  if (value === null || value === undefined) {
    return '분석 정보를 불러오지 못했습니다.';
  }

  if (typeof value === 'string') {
    return value.trim() || '분석 정보가 비어 있습니다.';
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => `- ${formatInsightContent(item)}`)
      .join('\n');
  }

  if (typeof value === 'object') {
    return Object.entries(value)
      .map(([key, val]) => `${key}: ${formatInsightContent(val)}`)
      .join('\n');
  }

  return String(value);
}

/**
 * 8개 R&D 분석 영역 키가 모두 문자열로 채워지도록 정규화합니다.
 */
export function normalizeAnalysisData(rawData) {
  const source = rawData && typeof rawData === 'object' ? rawData : {};

  return INSIGHT_KEYS.reduce((acc, key) => {
    acc[key] = formatInsightContent(source[key]);
    return acc;
  }, {});
}

/**
 * 한국어 로케일 기준 타임스탬프 문자열을 반환합니다.
 */
export function formatTimestamp(date = new Date()) {
  return date.toLocaleString('ko-KR');
}

/**
 * 파일명에 사용할 수 없는 특수문자를 안전한 문자로 치환합니다.
 */
export function sanitizeFilename(name) {
  const cleaned = String(name || 'tech_research')
    .trim()
    .replace(/[\\/:*?"<>|]/g, '_')
    .replace(/\s+/g, '_');

  return cleaned || 'tech_research';
}
