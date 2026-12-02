import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const read = relativePath => fs.readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");

test("검색 오버레이는 닫힌 뒤 작은 검색 버튼으로 다시 열 수 있다", () => {
  const html = read("index.html");
  const css = read("styles.css");
  const app = read("app.js");

  assert.match(html, /id="searchWrap" aria-hidden="false"/);
  assert.match(html, /id="searchLauncher"[\s\S]*?aria-controls="searchForm"[\s\S]*?hidden/);
  assert.match(css, /\.search-wrap\[hidden\] \{ display: none; \}/);
  assert.match(css, /\.search-launcher \{[\s\S]*?min-width: 48px; min-height: 48px;/);
  assert.match(app, /function setSearchOverlayOpen\(open,[\s\S]*?searchWrapElement\.hidden = !shouldOpen;[\s\S]*?searchLauncherElement\.hidden = shouldOpen;/);
  assert.match(app, /searchLauncherElement\.addEventListener\("click"[\s\S]*?closeDetail\(\);[\s\S]*?mainSheetCollapse\(false\);[\s\S]*?setSearchOverlayOpen\(true, \{focus: true\}\)/);
});

test("필지 상세과 관심 토지 목록은 검색 오버레이와 동시에 열리지 않는다", () => {
  const app = read("app.js");

  assert.match(app, /function openDetail\(record\) \{[\s\S]*?setSearchOverlayOpen\(false\);[\s\S]*?mainSheetCollapse\(true\);/);
  assert.match(app, /\$\("#favoritesButton"\)\.addEventListener\("click"[\s\S]*?closeDetail\(\);[\s\S]*?setSearchOverlayOpen\(false\);[\s\S]*?mainSheetCollapse\(false\);/);
  assert.match(app, /\$\("#brandButton"\)\.addEventListener\("click"[\s\S]*?mainSheetCollapse\(false\);[\s\S]*?setSearchOverlayOpen\(true\);/);
});

test("검색을 닫으면 검색 결과와 모바일 키보드 상태도 함께 정리한다", () => {
  const app = read("app.js");

  assert.match(app, /if \(!shouldOpen\) \{[\s\S]*?searchSuggestions[\s\S]*?classList\.remove\("show"\);[\s\S]*?searchInputElement\.blur\(\);[\s\S]*?setSearchKeyboardSheetHidden\(false\);/);
});
