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

## Added with the live switch

Korean went live without native review. This is what a native reviewer should check first in the new long-form guides (`guides.ts`, `guides-techniques.ts`), most important first.

1. **Translationese and style**: the guides were written from the English source. The polite 해요체 is kept, but lists mix "~할 때" noun-style endings with full "~예요" sentences, and some sentences may read as slightly long or English-shaped. Read the `why` and `compare` paragraphs of the technique guides first.
2. **Terms chosen without an established local source**: 후보 2개 칸 (bivalue cell; the glossary entry mentions 바이밸류 셀 once), 연결된 칸 (피어) (peers), 베이스 라인 / 커버 라인 (base / cover line, transliterated), 피시 패턴 (fish), 잠긴 후보 (locked candidates), 숫자 확정 (placement), 후보 제거 (elimination), 찍기 (guessing), 사람식 풀이기 (human-style solver), 하우스 (house), 피벗 / 핀서 (pivot / pincer), 젤리피시, 네이키드 쿼드. Replace any that Korean sudoku communities say differently.
3. **Glossary entry names**: whether "연결된 칸 (피어)" with a bracketed alias reads well as a heading, and whether the transliterations (피벗, 핀서, 하우스) are preferred over native words.
4. **Letters X, Y, Z**: the XY-윙 guide keeps X, Y and Z as variable names for digits. Check whether Hangul spellings would read better.
5. **Particle avoidance**: technique names, cells, digits and lists are inserted verbatim, so frames use fixed nouns or invariant particles ("{technique} 기법", "숫자 {digit}만", "{cell}에는", "비교: {technique} · {other}"). The compare heading in particular is not how a Korean editor would normally write it.
6. **Keyword choices** (see `KEYWORDS.md`): "쉬운 스도쿠 / 어려운 스도쿠" in level titles versus "스도쿠 보통 / 스도쿠 전문가" (site level names kept as they are); whether 스도쿠 규칙 or 스도쿠 하는 법 should be the primary term of the rules page; whether 스도쿠 전략 or 스도쿠 공략 suits the hub better.
7. **Misspelling FAQ** (`guides.home.faqExtra`): "수도쿠" and "스도크" were used as typical typos. Check they are really common and whether another variant (for example 쑤도쿠) is better.
8. **XYZ-wing FAQ**: the meaning that hints and ratings use the XY-wing only is kept. Check it reads as exactly that.
9. **Clue wording**: the glossary uses 처음 숫자 as the main term and mentions 단서 once as an alias.
10. **Kids and printable paragraphs**: check the tone towards parents and teachers.
11. **Keyword edits to existing copy**: the home title, description, h1 and lead, the four level leads and titles, the daily, printable, kids, learn and print-pack leads were reworded around search terms (values only in `pages.ts` and `features.ts`). Check the home h1 "스도쿠 온라인 무료로 즐기기" and the new "쉬운 / 어려운 스도쿠" titles.
