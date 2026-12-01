# 분산 레포 설치 검증

확인 시각: 2026-12-01T14:26:25.009177+00:00
원본 체크포인트: `f328c729eece4fe45f1b403a1af1fcd62fa5de46`

| 레포 | 담당 | 검증 거래 | 구간 | 게시 산출물(bytes) | 첫 실행 | Pages 확인 |
|---|---|---:|---:|---:|---|---|
| realestate-data-001 | 001 · 서울 A 1 | 2788491 | 19369 | 194975446 | success | 성공 |
| realestate-data-002 | 002 · 서울 B 1 | 2179037 | 16602 | 168902080 | success | 성공 |
| realestate-data-003 | 003 · 경기 A 1 | 4408092 | 35971 | 426211687 | success | 성공 |
| realestate-data-004 | 004 · 경기 B 1 | 4581835 | 41505 | 445375200 | success | 성공 |
| realestate-data-005 | 005 · 인천·강원 1 | 2363918 | 38738 | 338917565 | success | 성공 |
| realestate-data-006 | 006 · 충청 1 | 3558131 | 55340 | 677103219 | success | 성공 |
| realestate-data-007 | 007 · 호남 1 | 3074329 | 58107 | 646798082 | success | 성공 |
| realestate-data-008 | 008 · 부산·울산·제주 1 | 2572709 | 33204 | 303071333 | success | 성공 |
| realestate-data-009 | 009 · 대구·경북 1 | 2565484 | 52573 | 602746974 | success | 성공 |
| realestate-data-010 | 010 · 경남 1 | 2289875 | 33204 | 457854978 | failure | 성공 |
| realestate-data-011 | 011 · 서울 A 2 | 2819338 | 16602 | 201566829 | success | 성공 |
| realestate-data-012 | 012 · 서울 B 2 | 3304423 | 16602 | 227032402 | success | 성공 |
| realestate-data-013 | 013 · 경기 A 2 | 3156169 | 24903 | 320454234 | success | 성공 |
| realestate-data-014 | 014 · 경기 B 2 | 3090744 | 27670 | 415359007 | success | 성공 |
| realestate-data-015 | 015 · 인천·강원 2 | 2825269 | 41505 | 345846874 | success | 성공 |
| realestate-data-016 | 016 · 충청 2 | 3207796 | 44272 | 579143740 | success | 성공 |
| realestate-data-017 | 017 · 호남 2 | 2896403 | 58107 | 636724258 | success | 성공 |
| realestate-data-018 | 018 · 부산·울산·제주 2 | 2355860 | 30437 | 311879696 | success | 성공 |
| realestate-data-019 | 019 · 대구·경북 2 | 2472327 | 35971 | 466463905 | success | 성공 |
| realestate-data-020 | 020 · 경남 2 | 1411541 | 27670 | 321090526 | success | 성공 |

검증된 저장소: 20/20
최신 레지스트리 반영: 20/20
전국 원본과 대조된 구간: 708352
거래 합계: 57921771
게시 산출물 합계: 8087518035 bytes

검증 내용: 20개 레포 수집 소유권·지역 배정·handover 체크포인트·registry revision·레포별 1GB 한도를 검증.
기존 데이터 삭제: 실행하지 않음. 조회 전환은 storage-registry.json의 serving 값으로 관리하며 Pages 읽기 실패 시 중앙 정적자료로 폴백한다.
현재 단계는 20개 shard가 API 본수집을 소유하며 체크포인트에서 지속 수집한다. Pages shard-status와 published/index.json을 별도로 검증한다.
