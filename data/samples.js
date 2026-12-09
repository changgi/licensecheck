/*! 표본 — 모두 가상 기관(한빛공원관리공단)의 가상 기록포털 의존성 대장. 실제 패키지·기관이 아니다. */

export const SAMPLE_BAD_KO = `패키지,버전,라이선스,용도,저작권자,출처
hb-ui-kit,^3.2.1,MIT,런타임,한빛소프트,npm
park-grid,2.0.4,Apache-2.0,런타임,파크데이터랩,npm
chart-lite,1.4.7,,런타임,,npm
records-pdf,4.1.0,AGPL-3.0,런타임,리코드소프트,npm
signer-core,0.9.3,GPL-3.0,런타임,서명기술연구회,git+https://git.example.org/signer-core.git
zip-core,3.0.1,GPL-2.0-only,런타임,,npm
mailer-lite,latest,,,우편함소프트,npm
date-lite,,,,,npm
hb-auth-core,1.0.0,Custom,런타임,한빛소프트,npm
gantt-lite,2.3.0,,런타임,일정랩,npm
icons-free,1.1.0,CC0-1.0,런타임,,npm
hb-ui-kit,2.9.0,MIT,런타임,한빛소프트,npm
sqlite-cli,5.0.0,SSPL-1.0,런타임,,npm
test-runner,8.2.0,GPL-3.0,개발,테스트하우스,npm
pdf-binder,3.3.0,,런타임,,npm
map-tile,*,SEE LICENSE IN LICENSE,런타임,,npm
`;

export const SAMPLE_CLEAN_KO = `패키지,버전,라이선스,용도,저작권자,출처
hb-ui-kit,3.2.1,MIT,런타임,한빛소프트,npm
park-grid,2.0.4,Apache-2.0,런타임,파크데이터랩,npm
chart-lite,1.4.7,MIT,런타임,김도윤,npm
records-pdf,4.1.0,MIT,런타임,리코드소프트,npm
signer-core,0.9.3,BSD-3-Clause,런타임,서명기술연구회,npm
zip-core,3.0.1,MIT,런타임,오픈집,npm
mailer-lite,2.6.0,ISC,런타임,우편함소프트,npm
date-lite,2.1.0,MIT,런타임,이하늘,npm
hb-auth-core,1.0.0,Apache-2.0,런타임,한빛소프트,npm
gantt-lite,2.3.0,MIT,런타임,일정랩,npm
icons-free,1.1.0,CC0-1.0,런타임,아이콘마을,npm
color-kit,1.8.2,MIT,개발,박세라,npm
test-runner,8.2.0,MIT,개발,테스트하우스,npm
lint-set,6.0.1,MIT,개발,린트연합,npm
`;

export const SAMPLE_BAD_EN = `package,version,license,scope,copyright,registry
hb-ui-kit,^3.2.1,MIT,runtime,Hanbit Soft,npm
park-grid,2.0.4,Apache-2.0,runtime,Park Data Lab,npm
chart-lite,1.4.7,,runtime,,npm
records-pdf,4.1.0,AGPL-3.0,runtime,Recode Soft,npm
signer-core,0.9.3,GPL-3.0,runtime,Signature Research Group,git+https://git.example.org/signer-core.git
zip-core,3.0.1,GPL-2.0-only,runtime,,npm
mailer-lite,latest,,,Mailbox Soft,npm
date-lite,,,,,npm
hb-auth-core,1.0.0,Custom,runtime,Hanbit Soft,npm
gantt-lite,2.3.0,,runtime,Schedule Lab,npm
icons-free,1.1.0,CC0-1.0,runtime,,npm
hb-ui-kit,2.9.0,MIT,runtime,Hanbit Soft,npm
sqlite-cli,5.0.0,SSPL-1.0,runtime,,npm
test-runner,8.2.0,GPL-3.0,dev,Test House,npm
pdf-binder,3.3.0,,runtime,,npm
map-tile,*,SEE LICENSE IN LICENSE,runtime,,npm
`;

export const SAMPLE_CLEAN_EN = `package,version,license,scope,copyright,registry
hb-ui-kit,3.2.1,MIT,runtime,Hanbit Soft,npm
park-grid,2.0.4,Apache-2.0,runtime,Park Data Lab,npm
chart-lite,1.4.7,MIT,runtime,Doyun Kim,npm
records-pdf,4.1.0,MIT,runtime,Recode Soft,npm
signer-core,0.9.3,BSD-3-Clause,runtime,Signature Research Group,npm
zip-core,3.0.1,MIT,runtime,Open Zip,npm
mailer-lite,2.6.0,ISC,runtime,Mailbox Soft,npm
date-lite,2.1.0,MIT,runtime,Haneul Lee,npm
hb-auth-core,1.0.0,Apache-2.0,runtime,Hanbit Soft,npm
gantt-lite,2.3.0,MIT,runtime,Schedule Lab,npm
icons-free,1.1.0,CC0-1.0,runtime,Icon Village,npm
color-kit,1.8.2,MIT,dev,Sera Park,npm
test-runner,8.2.0,MIT,dev,Test House,npm
lint-set,6.0.1,MIT,dev,Lint Union,npm
`;

export function sample(kind, lang = "ko") {
  const en = lang === "en";
  if (kind === "clean") return en ? SAMPLE_CLEAN_EN : SAMPLE_CLEAN_KO;
  return en ? SAMPLE_BAD_EN : SAMPLE_BAD_KO;
}
