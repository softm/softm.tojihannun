## 한눈·해요 공통 개발 기준 (작업 전 필수 참조)

- 모든 신규 개발·수정·검토 작업을 시작하기 전에 [중앙 AGENTS.md](https://github.com/softm/hannun-development-standards/blob/main/AGENTS.md), [COMMON-LIBRARIES.md](https://github.com/softm/hannun-development-standards/blob/main/COMMON-LIBRARIES.md), [library-inventory.json](https://github.com/softm/hannun-development-standards/blob/main/library-inventory.json), [WEB-MAP.md](https://github.com/softm/hannun-development-standards/blob/main/WEB-MAP.md) 및 해당 분야의 세부 지침을 우선 확인한다.
- 대상 서비스 최신 main과 현재 적용된 공통 라이브러리의 실제 버전/commit, 공개 API, 호환성 및 중복 구현을 먼저 확인한다. 재사용 기능은 독립 공통 모듈을 우선 사용하며 전체 앱 템플릿이나 공통 소스를 복제하지 않는다.
- 중앙 기준을 접근할 수 없으면 해당 사실을 기록하고 기존 pin과 서비스 동작을 유지한다. 사용자 최신 지시 및 서비스별 승인된 예외를 우선하며 고유 기능·데이터·테마·운영 설정은 보존한다.
- 공통 라이브러리 변경은 호환성, 고정 버전, 검증 및 롤백을 기록한다. main 병합·운영 배포·릴리스·앱 게시·광고/인증 변경은 별도 요청 범위에서만 수행한다.

# 토지한눈 개발 기준

- 중앙 데이터 현황 기준: https://github.com/softm/softm.github.io/blob/main/projects/development/standards/data/DATA-STATUS-STANDARD.md
- 수집기는 `scripts/rtms/collector.py`. 정적 서비스 데이터와 현황은 수집 성공 자료에서 생성한다.
- 공식 웹사이트의 대량 자동 다운로드 제한을 우회하지 않는다. 확보된 공식 Excel/CSV는 inbox로 반입하고, 자동 수집은 이용 허가된 공공데이터 API만 사용한다. 출처를 서로 바꿔 표시하지 않는다.
- 지도에서 필지를 열 때 전체 기간을 외부 API로 순회하지 않는다.
- 미수집/실패/지번 일부공개를 0건으로 확정하지 않는다. 필지 식별 근거가 없으면 위치를 추정하지 않는다.
- 검사: `npm test`, `python3 -m unittest discover -s scripts/rtms -p 'test_*.py'`, `npm run build`.
- 수집 성공·정적파일 검증·운영 배포 성공을 별도로 보고한다. 본수집 전체 완료와 이번 실행 성공은 다르다.
