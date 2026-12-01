# 繁體中文（台灣）審稿清單 / Review checklist — zh-Hant

Please look at these first, most important first. Everything was written by an AI model, not a native Taiwanese reader.

1. **Technique names** (`game.ts` techniques, `techniques.ts`, GLOSSARY.md). Chosen: 唯一候選數 (naked single, also 裸單), 隱性唯一數
   (hidden single, also 隱單), 裸數對, 指向數對, 區塊行列摒除, 隱數對, 裸三鏈數, X翼, XY翼, 劍魚. Are these the terms Taiwanese players
   expect? Alternatives considered: 區塊摒除 for pointing pair, 三數對 for triple, keeping X-Wing / XY-Wing / Swordfish in English.
   English names appear once in each guide's intro and in the X-wing, XY-wing and swordfish page titles for search.
2. **Game name 數獨** in titles, descriptions and copy, and the search phrases 線上數獨, 免費數獨, 數獨玩法, 數獨列印, 數獨解題, 每日數獨.
   Please confirm they are what people type in Taiwan, and whether 解題器／自動解題 reads naturally for the solver.
3. **Grid terms**: 橫列 (row), 直行 (column), 宮 (box). Box is the least familiar; the how-to page first says "3×3 的宮".
   Region frames in `features.hint.region` read "第3橫列", "第1、3和5直行" (the list comes from Intl) and "第5宮".
4. **Cell short form** `R{row}C{col}` (`features.hint.cellShort`, `pages.solver.labels.cellsList`). Common in sudoku circles but not
   Chinese; confirm it is acceptable in explanations like "R1C2、R1C5和R1C7".
5. **Register**: friendly 你, no 您. Button labels kept short (復原, 重做, 清除, 筆記, 提示, 暫停, 繼續, 新題目).
6. **Slugs** (Hanyu Pinyin, no tones): jiandan, zhongdeng, kunnan, zhuanjia, meiri, wanfa, celue, jieti, dayin, guanyu, yinsi, xuexi,
   lianxi, wan, ertong, widget, qianru; techniques weiyi-houxuanshu, yinxing-weiyishu, luo-shudui, zhixiang-shudui,
   qukuai-hanglie-bingchu, yin-shudui, luo-sanlianshu, x-yi, xy-yi, jianyu. "wan" for the play page is very short; "widget" stays English.
7. **Length and metadata**: titles stay within 42 characters and descriptions within 40-125; check they look natural in search results.
   The archive title is "{date} 每日數獨 | Sudoku Toki" (no difficulty) because the title may only use {date}.
8. **Plurals**: Chinese has no plural forms, so counts are written as plain "{count} 個／題／步／天". Check the measure words
   (個 for candidates and cells, 題 for puzzles, 步 for steps, 天 for days).
9. **Facts that differ from English**: the About page lists Traditional Chinese among the languages (English text lists four languages);
   please check this still matches the final language list when the site goes live. Daily weekday difficulty text keeps 週一／週二 and 週六.
10. **Date format** and weekday names come from Intl in code, not written here. The privacy page date is written as 2026 年 12 月 1 日.
11. **Terms**: 提示 (hint) vs 提示數字 (given digits) share a word; 筆記 (notes) and "鉛筆標記" (pencil marks) are explained once in the how-to FAQ.

## Added with the live switch

The language went live without a native review of the long-form guides (`guides.ts`, `guides-techniques.ts`), written by an AI model.
Please check these first, most important first:

1. **Technique names inside long sentences.** 唯一候選數, 隱性唯一數, 裸數對, 指向數對, 區塊行列摒除, 隱數對, 裸三鏈數, X翼, XY翼, 劍魚
   are used unchanged from `techniques.ts`. Do Taiwanese players actually say 裸數對 / 隱數對 / 裸三鏈數 / 區塊行列摒除, or do they prefer
   裸對／隱對／三數組／區塊摒除, or the English names? If any name changes, search every guide file, since the names are repeated in prose.
2. **Terms I had to choose myself** (no established term was in the glossary): 範圍 for "unit" (橫列、直行或宮), 相關格 for "peers",
   雙候選數格 (bivalue cell), 鎖定候選數 (locked candidates), 魚形／水母 (fish / jellyfish), 覆蓋線 (cover line; 基準線 already existed),
   裸四鏈數 (naked quad, mentioned once), 回溯法 (backtracking), 真人式解題器 (human-style solver), 區域 (house), 分支法 (bifurcation).
3. **「唯一數」as the collective word for "singles".** The guides say 唯一數 for naked and hidden singles together; older copy in `pages.ts`
   still says 單一數 in a few places (簡單／中等 level text). Please pick one word and make them match.
4. **Wing and fish explanations.** The XY翼 (樞紐格／鉗格, "看得到") and X翼／劍魚 (基準線／覆蓋線, 矩形對角線) text is the most technical.
   Check that 看得到 reads as "shares a row, column or box with" and that the base/cover line wording is clear to a reader who has never seen it.
5. **Keyword choices** (see `KEYWORDS.md`): home 免費線上數獨／數獨線上玩, rules 數獨規則, strategy hub 數獨技巧, solver 數獨解題器, printing 數獨列印,
   kids 兒童數獨, learn 學數獨, glossary 數獨詞彙表, levels 數獨難度. Are these what people in Taiwan type? Is 解法 or 技巧 more common for the hub?
6. **Misspelling FAQ** (`guides.home.faqExtra`): it names the simplified 「数独」 and the typo 「數讀」 once, on purpose, for search. Check that this
   is natural, and whether another common typo or variant should replace 「數讀」.
7. **Register of the long guides.** Friendly 你, plain explanations, 「」 for quoted labels. Some sentences about the logic ("推理鏈", "每一個分支都成立什麼")
   may read stiff; the FAQ answers repeat definitions on purpose so each works on its own as an answer.
8. **Measure words and frames.** `labels.lessonLink` is 「開始{technique}課程」, `practiceLink` 「練習{technique}」, `compareHeading` 「{technique}和{other}有什麼不同」,
   `eliminated` 「{cell}（排除 {digits}）」. Technique names and cells are inserted raw; check they read well for all ten names and for lists.
9. **Cell references** use `R4C7` as in the game (`features.hint.cellShort`); the glossary explains it as 第 4 橫列、第 7 直行.
10. **Titles and descriptions.** All guide titles are at most 42 characters and descriptions 40-125. The old `techniques.ts` page titles are kept but are
    no longer shown on live pages (the guide titles replace them). The printable pack title is now 「{difficulty}數獨列印｜{count} 題」.
11. **Contact link text** 「聯絡我們」 on the About page points to the Contact page; 「提交議題」 on the Contact page stands for "open an issue" on the project page; check it is understood (GitHub users may say "開 issue").
