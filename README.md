# R&D TechInsight - 기술 분석 리서치 웹앱

OpenAI GPT API를 활용해 관심 기술의 8개 R&D 핵심 영역을 심층 분석하고, 결과를 카드 UI로 시각화한 뒤 Markdown 리포트로 다운로드할 수 있는 React + Vite 웹 애플리케이션입니다.

## 주요 기능

- **기술명 입력 및 추천 키워드**: 관심 기술명을 입력하거나 추천 키워드(`고체배터리`, `AI 반도체`, `양자컴퓨팅` 등)를 클릭해 빠르게 분석을 시작합니다.
- **8개 영역 심층 리서치**:
  1. 글로벌 시장 규모
  2. 주요 경쟁사 분석
  3. 가격대 및 제품 스펙 비교
  4. 한국산업분류(KSIC) 코드
  5. 특허국제분류(IPC) 코드
  6. R&D 트렌드
  7. 공급망 리스크
  8. 적용 분야별 성장성
- **샘플 미리보기 모드**: OpenAI API 키가 아직 없어도 UI와 리포트 다운로드를 바로 체험할 수 있습니다.
- **로컬 분석 히스토리 저장**: 분석 결과를 브라우저 `localStorage`에 자동 저장(최대 20건)하여 새로고침 후에도 이전 분석을 다시 불러오거나 개별/전체 삭제할 수 있습니다.
- **라이트 / 다크 테마 전환**: 우측 상단 테마 선택기에서 라이트 모드와 다크 모드를 선택할 수 있으며, 선택한 테마가 브라우저에 저장됩니다.
- **Markdown 리포트 생성 및 다운로드**: 분석 결과를 구조화된 `.md` 보고서 파일로 즉시 저장합니다.

## 기술 스택

- **Frontend**: React 19 + Vite
- **AI API**: OpenAI (`openai` SDK, 기본 `gpt-4.1` / `VITE_OPENAI_MODEL`로 변경 가능)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example` 파일을 복사해 `.env` 파일을 만들고 OpenAI API 키를 입력하세요.

```bash
cp .env.example .env
```

```env
VITE_OPENAI_API_KEY=sk-...your-actual-key...
```

> **참고**: `.env` 파일은 `.gitignore`에 등록되어 있어 Git에 커밋되지 않습니다. 실제 프로덕션 배포 시에는 API 키 보호를 위해 백엔드 프록시 서버를 사용하는 것을 권장합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

### 4. 프로덕션 빌드 및 미리보기

```bash
npm run build
npm run preview
```

## 프로젝트 구조

```text
vibe-20261203-my-tech-research/
├── src/
│   ├── components/
│   │   ├── InputForm.jsx          # 기술명 입력 폼
│   │   ├── HistoryPanel.jsx       # 로컬 저장 분석 히스토리 패널
│   │   ├── ThemeToggle.jsx        # 라이트/다크 테마 선택 버튼
│   │   ├── AnalysisResults.jsx    # 분석 결과 표시
│   │   ├── InsightCard.jsx        # 개별 인사이트 카드
│   │   └── ReportGenerator.jsx    # 리포트 다운로드
│   ├── services/
│   │   ├── gptService.js          # GPT API 통신 및 샘플 데이터
│   │   ├── historyService.js      # localStorage 기반 분석 히스토리 관리
│   │   ├── themeService.js        # 라이트/다크 테마 저장 및 적용
│   │   └── reportService.js       # 마크다운 리포트 생성 및 다운로드
│   ├── utils/
│   │   └── formatters.js          # 응답 정규화 및 파일명/날짜 포맷팅
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── package.json
├── tailwind.config.js
└── README.md
```
