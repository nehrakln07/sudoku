# Korean (ko) review checklist

Most important first. Written by a non-native pass; a native speaker should check these before the language goes live.

1. **Technique names** (`GLOSSARY.md`): all ten use transliterated English-based terms (네이키드 싱글, 히든 싱글, 네이키드 페어, 포인팅 페어,
   박스/라인 감소, 히든 페어, 네이키드 트리플, X-윙, XY-윙, 스워드피시). Check whether 단일 후보 / 유일 후보 would be preferred for the first
   technique, whether 클레이밍 is the better name for box-line reduction, and whether 박스/라인 감소 (with the slash) reads well as a button label.
2. **Game name and search phrases**: 스도쿠 is used everywhere. Titles and descriptions are built around 스도쿠 온라인, 무료, 하는 법, 퍼즐,
   쉬움 / 보통 / 어려움 / 전문가, 인쇄, 풀이, 오늘의 스도쿠. Check the difficulty word 보통 (alternatives: 중간) and 전문가 (alternative: 매우 어려움).
3. **Particles around substituted pieces**: technique, cell, region, digit and difficulty names are substituted verbatim, so frames avoid
   은/는, 이/가, 을/를, 으로/로. They use 에, 의, 만, 뿐, colons and "{digit} 숫자가" / "{digit} 후보를" style nouns. Read the generated hint
   explanations (`features.explain.*`) with real values: some sentences are long and slightly stiff because of this rule.
4. **Register**: polite 해요체 throughout; buttons use noun forms. Check that "찍다" (guess) feels right in a puzzle context and that the
   tone of the kids page is friendly enough.
5. **Region and cell names**: "{n}행", "{n}열", "{n}번 박스", cells as "{row}행 {col}열". Lists come from `Intl.ListFormat` ("1, 4 및 7행");
   check that "및" reads acceptably or whether the frame should change.
6. **Short UI words**: 풀이기 (solver), 오늘의 스도쿠 (daily), 플레이 (home nav), 원하는 퍼즐 (play any puzzle), 업적 (milestones),
   인쇄 모음 (print packs), 숫자 강조 (focus a digit), 색약 친화 색상 (colour-blind-safe).
7. **Slugs** use revised romanization (swiun, botong, eoryeoun, jeonmunga, oneul, bangbeop, jeollyak, pulgi, inswae, sogae, gaeinjeongbo, baeugi,
   yeonseup, hagi, eorini, sabip for embed). `widget`, `x-wing` and `xy-wing` stay as in English.
8. **Daily and archive wording**: "오늘의 스도쿠" is used for the daily puzzle and its archive ("지난 퍼즐 모음"); archive tips and technique
   sentences are full sentences that end with a period because they are inserted into frames.
9. **About page** says the site is "available in several languages" instead of listing them, so it stays true as languages are added.
10. **Body lengths** were tuned to the Korean 420-900 character range for the home, level, daily and archive pages; a rewrite should keep
    to that range (`npx tsx scripts/check-content.ts ko`).
