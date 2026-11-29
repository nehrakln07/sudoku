# 繁體中文（台灣）詞彙表 / Glossary — zh-Hant

Game name: 數獨

Written for Taiwan: Traditional characters, Taiwan vocabulary, full-width punctuation 「」，。！？：、 and ASCII digits 1-9.
The site name "Sudoku Haven" stays in Latin letters. Search phrases the copy is written around: 線上數獨, 免費數獨, 數獨玩法, 數獨遊戲,
簡單／中等／困難／專家數獨, 數獨列印, 數獨解題, 每日數獨.

## Core terms

| English | 繁體中文 | Notes |
| --- | --- | --- |
| Sudoku (the game) | 數獨 | Taiwan name; never 数独 (simplified) |
| row | 橫列 | Taiwan term; "第3橫列" |
| column | 直行 | Taiwan term; "第5直行" |
| box (3×3) | 宮 | "第1宮"; first explained as "3×3 的宮" |
| cell | 格 | |
| given (clue) | 題目數字／提示數字 | "題目給定" on cells |
| candidate | 候選數 | |
| notes (pencil marks) | 筆記 | button label; "鉛筆標記" explained once on the how-to page |
| hint | 提示 | |
| undo | 復原 | |
| redo | 重做 | |
| erase | 清除 | |
| pause / resume | 暫停／繼續 | |
| daily puzzle | 每日數獨 | nav label "每日" |
| streak | 連續天數 | "連續挑戰" in long text |
| solver | 解題器 | nav "自動解題" |
| printable | 列印 | |
| difficulty levels | 簡單／中等／困難／專家 | |
| strategy / technique | 解題技巧 | |
| unit (row, column or box) | 橫列、直行或宮 | no single word; spelled out |
| peers / "sees" | 同一橫列、直行或宮 | |

## The ten techniques

| Key | 繁體中文 | Also known as / note |
| --- | --- | --- |
| naked single | 唯一候選數 | also called 裸單; explained in the guide |
| hidden single | 隱性唯一數 | also called 隱單 |
| naked pair | 裸數對 | |
| pointing pair | 指向數對 | also 區塊摒除; includes the pointing triple |
| box-line reduction | 區塊行列摒除 | also called claiming |
| hidden pair | 隱數對 | |
| naked triple | 裸三鏈數 | |
| X-wing | X翼 | English "X-Wing" shown once in the guide and in the page title for search |
| XY-wing | XY翼 | English "XY-Wing" shown once in the guide and title |
| swordfish | 劍魚 | English "Swordfish" shown once in the guide and title |
| (hint fallback) advanced logic | 進階邏輯 | |

Technique names are substituted into sentences as `{technique}`; the frames put them after a colon or in plain text
that stays grammatical for every name.

## Slugs (Hanyu Pinyin, no tones)

easy jiandan, medium zhongdeng, hard kunnan, expert zhuanjia, daily meiri, how-to-play wanfa, strategy celue, solver jieti,
printable dayin, about guanyu, privacy yinsi, learn xuexi, practice lianxi, play wan, kids ertong, widget widget, embed qianru.
Techniques: weiyi-houxuanshu, yinxing-weiyishu, luo-shudui, zhixiang-shudui, qukuai-hanglie-bingchu, yin-shudui, luo-sanlianshu,
x-yi, xy-yi, jianyu.

## Style

- Friendly 你 (not 您) as on Taiwanese game and puzzle sites; short sentences; 「」 for quoted button names.
- Cell reference short form: R{row}C{col} (common in the sudoku community, language neutral).
- No space between Chinese text and ASCII digits or Latin words except where reading would suffer.

## Added for the long-form guides (`guides.ts`, `guides-techniques.ts`)

| English | 繁體中文 | Note |
| --- | --- | --- |
| unit | 範圍 | same word `techniques.ts` already uses; "house" is explained as 區域 in the glossary page |
| peers | 相關格 | "the 20 cells that share a row, column or box" |
| singles (both kinds) | 唯一數 | collective word, as in `techniques.ts`; the two names stay 唯一候選數 / 隱性唯一數 |
| locked candidates | 鎖定候選數 | also called 交集技巧 |
| fish / jellyfish | 魚形／水母 | |
| bivalue cell | 雙候選數格 | |
| pivot / pincer | 樞紐格／鉗格 | as in `techniques.ts` |
| base line / cover line | 基準線／覆蓋線 | 基準線 is used in `techniques.ts`; 覆蓋線 is new |
| naked quad | 裸四鏈數 | mentioned once in the hidden-pair guide |
| clue count | 提示數字數量 | |
| backtracking | 回溯法 | |
| human-style solver | 真人式解題器 | |
| unique solution | 唯一解 | |
