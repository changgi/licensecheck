# Licensecheck — 이 저장소는 의무를 지켰는가

의존성 대장을 붙여넣으면 **패키지마다 라이선스 의무를 지켰는지** 여덟 신호로 견주어
확인이 필요한 패키지와 고지문 초안을 남기는 정적 페이지입니다. 서버가 없고, 붙여넣은 대장은 브라우저를 떠나지 않습니다.

- 라이브: <https://changgi.github.io/licensecheck/> · 영문 <https://changgi.github.io/licensecheck/?lang=en>
- MIT License · 외부 CDN 0 · 전송 0 · **법률 자문이 아닙니다**

## 무엇을 넣나

머리글 한 줄과 패키지마다 한 줄이면 됩니다. 쉼표와 탭을 모두 받습니다.

```
패키지,버전,라이선스,용도,저작권자,출처
hb-ui-kit,3.2.1,MIT,런타임,한빛소프트,npm
records-pdf,4.1.0,AGPL-3.0,런타임,리코드소프트,npm
```

- `라이선스`는 SPDX 식별자(MIT, Apache-2.0, GPL-3.0-only)가 가장 정확하고, `Apache 2.0`·`GPLv3` 같은 흔한 표기도 알아봅니다.
- `용도`가 `개발`이면 배포 의무에서 빼고 셉니다. 비어 있으면 런타임 후보로 보고 지적합니다.
- `출처`가 없으면 레지스트리 배포본으로 봅니다.
- 표본은 모두 **가상 기관(한빛공원관리공단)의 가상 패키지**입니다.

## 배포 형태

| 형태 | 무엇을 넘기나 | 카피레프트를 어떻게 세나 |
|---|---|---|
| 설치형 배포 | 설치본·소스 | GPL·AGPL 1.0, LGPL·MPL 0.5, SSPL·BUSL 1.0 |
| 온라인 서비스 | 코드는 안 넘김 | AGPL 1.0, SSPL 0.5, GPL 0 |
| 사내 전용 | 밖에 안 내보냄 | AGPL 0.5, SSPL 0.5, GPL 0 |

## 여덟 신호 (100점)

| 신호 | 배점 | 무엇을 보나 |
|---|---|---|
| 식별자 인식 | 15 | 표기가 SPDX 식별자로 읽히는가 (모르는 표기는 확인 필요) |
| 라이선스 누락 | 15 | 비어 있거나 `none`·`UNLICENSED`인가 |
| 카피레프트 노출 | 20 | 배포 형태에 따라 GPL·AGPL·LGPL·SSPL이 문제되는가 |
| 알려진 충돌 | 10 | 런타임 안에 GPL-2.0 + Apache-2.0, GPL-2.0 + GPL-3.0, GPL-2.0 + EPL-2.0이 함께 있는가 |
| 용도 구분 | 10 | 런타임·개발이 적혀 있는가 |
| 버전·출처 고정 | 10 | `^`·`latest`·`*`가 아닌가, 저장소·링크가 아닌 레지스트리인가 |
| 저작권자·고지 | 10 | 고지문에 넣을 저작권자 표기가 있는가 |
| 중복·버전 분열 | 10 | 같은 패키지가 두 번 들어갔는가 |

지적은 심각도로 무겁게 셉니다(높음 1.5 · 보통 1 · 낮음 0.5). 카피레프트는 위 표의 의무 무게를 그대로 씁니다.

## 표본

- **손볼 곳이 많은 대장** — 16건(런타임 13·개발 3) · **72.5 C** (지적 11가지, 설치형 배포 기준)
- **의무를 갖춘 대장** — 14건 · **100.0 A+** (지적 0)
- 배포 형태를 **온라인 서비스**로 바꾸면 같은 손볼 대장이 **76.4 B**가 됩니다 — 코드를 넘기지 않으면 GPL 의무가 문제되지 않기 때문입니다.

## 이 도구가 보지 못하는 것

라이선스 원문의 **예외·특허 조항**, 코드를 정적·동적으로 링크한 방식, 실제 배포 경로, 원저작자와의 별도 허락은 대장으로 알 수 없습니다.
판정이 “확인”이면 확인이 필요한 것이고, “정상”이어도 의무가 없다는 뜻은 아닙니다. **배포 전에 법무·계약 담당과 라이선스 원문을 함께 보세요.**

## 개발

```bash
python3 scripts/build_dict.py                                   # KO→EN 사전
python3 scripts/build_i18n.py data/i18n-ko-en.json i18n.js scripts/i18n.template.js
python3 scripts/check_dict.py                                   # 사전 누락 0
python3 scripts/make_og.py                                      # 아이콘·og.png
NODE_OPTIONS="--require ./scripts/local-dns.cjs" npx vitest run --pool=forks
python3 scripts/e2e_check.py --shots snapshots                  # 화면 실조작
python3 scripts/live_check.py                                   # 라이브 실조작
bash scripts/audit_local.sh 8182 reports/d17                    # design-17 감사
python3 harness/check.py --with-e2e --with-audit                # 출시 전 점검
```

KO/EN 전환은 `<head>` 인라인 `<script id="lang-boot">` 가 첫 페인트 전에 확정합니다(깜빡임 0):
`?lang` → `localStorage` → 시간대(`Asia/Seoul`)·브라우저 언어 순.
