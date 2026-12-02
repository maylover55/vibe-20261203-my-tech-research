import OpenAI from 'openai';
import { normalizeAnalysisData } from '../utils/formatters.js';

const PLACEHOLDER_KEY = 'your_openai_api_key_here';
const DEFAULT_MODEL = 'gpt-4.1';

/**
 * .env에 유효한 OpenAI API 키가 설정되어 있는지 확인합니다.
 */
export function hasConfiguredApiKey() {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY?.trim();
  return Boolean(apiKey && apiKey !== PLACEHOLDER_KEY);
}

/**
 * OpenAI GPT API를 호출해 8개 영역의 R&D 기술 분석 결과를 반환합니다.
 */
export async function analyzeRnD(techName) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY?.trim();

  if (!apiKey || apiKey === PLACEHOLDER_KEY) {
    throw new Error(
      'OpenAI API 키가 설정되지 않았습니다. 프로젝트 루트의 .env 파일에 VITE_OPENAI_API_KEY를 입력한 뒤 개발 서버를 재시작해주세요.'
    );
  }

  // 프로덕션 환경에서는 API 키 노출 방지를 위해 백엔드 프록시 서버 사용을 권장합니다.
  const openai = new OpenAI({
    apiKey,
    dangerouslyAllowBrowser: true,
  });

  const prompt = `
당신은 R&D 기술 분석 전문가입니다. "${techName}" 기술에 대해 다음 항목을 상세히 분석해주세요.

각 항목은 3-5문장으로 구체적인 수치와 함께 작성해주세요:

1. 글로벌 시장 규모: 현재 시장 규모와 향후 5년 전망 (단위: USD)
2. 주요 경쟁사 분석: 상위 3-5개 기업명과 각 기업의 특징
3. 가격대 및 제품 스펙 비교: 대표 제품의 가격 범위와 주요 스펙
4. 한국산업분류(KSIC) 코드: 해당 기술의 KSIC 코드 (예: C26xxx) 및 분류명
5. 특허 국제분류(IPC) 코드: 관련된 주요 IPC 코드 2-3개 (예: H01M)
6. R&D 트렌드: 최근 2-3년간 핵심 연구 방향과 기술 돌파구
7. 공급망 리스크: 주요 원자재, 지정학적 리스크, 대안
8. 적용 분야별 성장성: 주요 응용 분야 3-5개와 각 분야의 성장률

JSON 형식으로 응답해주세요:
{
  "market": "...",
  "competition": "...",
  "pricing": "...",
  "ksic": "...",
  "ipc": "...",
  "trend": "...",
  "supply": "...",
  "growth": "..."
}
`;

  const model = import.meta.env.VITE_OPENAI_MODEL?.trim() || DEFAULT_MODEL;

  try {
    const response = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: 'system',
          content:
            '당신은 R&D 기술 분석 전문가입니다. 정확한 데이터와 구체적인 수치를 반드시 JSON 형식으로 제공합니다.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 2500,
    });

    const content = response.choices[0]?.message?.content || '';
    const jsonMatch = content.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error('AI 응답에서 JSON 형식을 파싱하지 못했습니다.');
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return normalizeAnalysisData(parsed);
  } catch (error) {
    console.error('GPT API 오류:', error);
    throw error;
  }
}

/**
 * API 키 없이 UI와 리포트 다운로드 기능을 체험할 수 있는 샘플 분석 데이터를 생성합니다.
 */
export function getSampleAnalysis(techName) {
  const target = techName?.trim() || '고체배터리';

  return normalizeAnalysisData({
    market: `[샘플 데이터] 글로벌 ${target} 관련 시장은 초기 상용화 및 산업 도입 확대에 힘입어 약 120억 USD 규모에서 향후 5년간 연평균(CAGR) 25~32% 수준으로 고성장할 것으로 전망됩니다. 북미·유럽·아시아 주요국 정부의 R&D 보조금과 탄소중립·디지털 전환 정책이 수요를 견인하고 있습니다. 특히 2030년 전후 양산 공정 안정화가 본격화되면 400억 USD 이상 규모로 확대될 잠재력을 지닙니다.`,
    competition: `[샘플 데이터] 글로벌 선도 기업으로는 한국·일본·미국·중국의 대표 기술 기업 3~5개사가 시장을 주도하고 있습니다. 국내 주요 대기업 및 중견 소재·부품 기업은 고신뢰성 양산 공정과 핵심 원천 특허 확보에 주력하고 있으며, 글로벌 빅테크 및 스타트업은 차세대 아키텍처와 소프트웨어·공정 최적화로 차별화를 꾀하고 있습니다.`,
    pricing: `[샘플 데이터] ${target} 분야의 파일럿 및 초기 상용 제품 단가는 기존 범용 기술 대비 1.5~2.5배 높은 수준이나, 수율 개선과 규모의 경제가 확보되면서 단계적 단가 하락이 예상됩니다. 대표 제품군은 고효율·고신뢰성·저전력 스펙을 중심으로 산업용 B2B 프리미엄 라인업부터 우선 적용되고 있습니다.`,
    ksic: `[샘플 데이터] 주요 연관 한국산업분류(KSIC) 코드는 C26(전자부품, 컴퓨터, 영상, 음향 및 통신장비 제조업) 또는 C28(전기장비 제조업), M70(연구개발업) 영역에 해당합니다. 세부 품목 및 공정 특성에 따라 C261xx(반도체/전자부품) 또는 C28202(축전지 제조업) 등으로 세분화할 수 있습니다.`,
    ipc: `[샘플 데이터] 핵심 특허 국제분류(IPC) 코드는 기술 세부 영역에 따라 H01M(전기화학적 에너지 변환/전지), H01L(반도체 장치), G06N(특정 계산 모델 기반 컴퓨터 시스템) 등이 주요 출원 군을 형성합니다. 최근에는 공정·장비(B01J/B82Y) 및 제어 소프트웨어 융합 특허 비중이 빠르게 증가하고 있습니다.`,
    trend: `[샘플 데이터] 최근 2~3년간 ${target} R&D는 핵심 소재의 내구성·효율 한계 돌파, AI 기반 시뮬레이션 설계 자동화, 친환경·저에너지 제조 공정 전환에 집중되고 있습니다. 산학연 컨소시엄을 중심으로 파일럿 라인 검증 및 표준화 작업이 가속화되는 추세입니다.`,
    supply: `[샘플 데이터] 핵심 희소 원재료와 고정밀 제조 장비의 특정 국가 편중도가 높아 지정학적 규제 및 수출 통제 리스크가 존재합니다. 이에 따라 공급망 다변화, 대체 소재 개발, 국내외 재활용(리사이클링) 밸류체인 구축이 핵심 대응 전략으로 부각되고 있습니다.`,
    growth: `[샘플 데이터] 주요 적용 분야는 ① 모빌리티·전동화(연평균 28% 성장), ② 산업 자동화·로보틱스(24%), ③ 데이터센터·에너지 인프라(30%), ④ 국방·항공우주 및 헬스케어(18%) 등으로 다변화되고 있습니다. 초기에는 고부가가치 특수 산업 중심으로 도입된 뒤 대량 소비 시장으로 확산될 전망입니다.`,
  });
}
