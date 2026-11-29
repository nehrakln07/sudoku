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
   The archive title is "{date} 每日數獨 | Sudoku Haven" (no difficulty) because the title may only use {date}.
8. **Plurals**: Chinese has no plural forms, so counts are written as plain "{count} 個／題／步／天". Check the measure words
   (個 for candidates and cells, 題 for puzzles, 步 for steps, 天 for days).
9. **Facts that differ from English**: the About page lists Traditional Chinese among the languages (English text lists four languages);
   please check this still matches the final language list when the site goes live. Daily weekday difficulty text keeps 週一／週二 and 週六.
10. **Date format** and weekday names come from Intl in code, not written here. The privacy page date is written as 2026 年 11 月 29 日.
11. **Terms**: 提示 (hint) vs 提示數字 (given digits) share a word; 筆記 (notes) and "鉛筆標記" (pencil marks) are explained once in the how-to FAQ.
