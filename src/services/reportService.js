import { formatTimestamp, sanitizeFilename } from '../utils/formatters.js';

export function generateMarkdownReport(data, techName) {
  const timestamp = formatTimestamp();

  const markdown = `# ${techName} - R&D 기술 분석 리포트

> 생성일시: ${timestamp}

---

## 📊 Executive Summary

본 리포트는 **${techName}** 기술에 대한 종합적인 R&D 분석 결과를 담고 있습니다.
글로벌 시장 동향, 경쟁 구도, 기술 분류, R&D 트렌드, 공급망 현황을 다각도로 분석하였습니다.

---

## 🌍 1. 글로벌 시장 규모

${data.market}

---

## 🏢 2. 주요 경쟁사 분석

${data.competition}

---

## 💰 3. 가격대 및 제품 스펙 비교

${data.pricing}

---

## 📊 4. 한국산업분류(KSIC) 코드

${data.ksic}

---

## ⚖️ 5. 특허 국제분류(IPC) 코드

${data.ipc}

---

## 📈 6. R&D 트렌드

${data.trend}

---

## ⚠️ 7. 공급망 리스크

${data.supply}

---

## 🚀 8. 적용 분야별 성장성

${data.growth}

---

## 📌 결론 및 제언

${techName} 기술은 다양한 산업 분야에서 높은 성장 잠재력을 보이고 있습니다.
본 리포트의 인사이트를 바탕으로 전략적 의사결정을 수립하시기 바랍니다.

---

*본 리포트는 AI 기반 분석 도구로 생성되었습니다.*
*실제 비즈니스 의사결정 시 추가적인 전문가 검토를 권장합니다.*
`;

  return markdown;
}

export function downloadMarkdown(markdown, filename) {
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeName = sanitizeFilename(filename);
  link.href = url;
  link.download = `${safeName}_리포트_${Date.now()}.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
