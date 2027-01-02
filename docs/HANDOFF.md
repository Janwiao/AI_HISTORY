# AI_HISTORY 專案交接｜2026-10-01 · DOT / dots

這是既有網站的延續維護，不是重新製作一張圖片或另開新網站。新對話請先讀此文件，再讀取 GitHub 上最新 `main`；當文件與目前程式不一致，以最新實際檔案為準，並說明差異。

## 目前入口（2026-12-08 AI Note 改版）

- `index.html` 是 AI Note 首頁；`timeline.html` 是原互動時間軸。根路徑舊查詢參數與模型／品牌雜湊由 `assets/legacy-route.js` 原樣導向時間軸；新首頁搜尋使用 `?search=`。
- 首頁搜尋直接讀同站的歷史底稿、`data/updates.json` 與四個目錄頁，不另維護複本。模型更新時，保留原日期；若需更新快取版本，時間軸依賴與模型更新版本標記現在在 `timeline.html` 及 `assets/explorer.js`。
- 首頁與各分頁共用太陽／月亮切換按鈕，初次依系統，手動選擇存於瀏覽器；正式網域與原 GitHub Pages 設定不變。
- 以下仍保留 2026-10-01 交接歷史，涉及入口的舊描述以此節為準。

## 1. 專案與修改界線

- 唯一授權修改的 repository：`Janwiao/AI_HISTORY`。
- Repository：https://github.com/Janwiao/AI_HISTORY
- 預覽入口：https://janwiao.github.io/AI_HISTORY/
- Agent 頁：https://janwiao.github.io/AI_HISTORY/agents.html
- DOT 直達：https://janwiao.github.io/AI_HISTORY/agents.html#openai-dots
- 分支：`main`；沿用既有 GitHub Pages 發布，不改 Cloudflare、DNS、其他 repository 或主站設定。
- 不要因較早對話曾說 GitHub「只能讀取」就停止操作。先檢查當前已連接的 GitHub 工具、授權及實際回傳；可寫入時依使用者當次要求提交。遇到拒絕、衝突或缺權限須如實回報。

## 2. 使用者真正要的網站

追蹤大家常討論的 AI 模型及版本發布，呈現跨廠商的橫向時間軸。不要只留下少數整數大版本，也不要把一張海報當完整資料庫。

既有視覺方向是可縮放 SVG／網頁；要求放大文字仍清楚、桌面滑鼠拖曳、手機單指拖動／雙指縮放、品牌跳轉、點節點看來源，以及適合電腦和手機的版面。保留品牌辨識，但目前不少圖示只是簡化符號，不可冒稱官方 Logo。搜尋、篩選、更完整品牌圖等方向曾討論過，不代表全部已完成。

這是非 RO 的獨立專案。不要導入 RO 工具站或購物站的架構與需求。

## 3. 模型與 Agent 必須分頁

- `index.html`：模型史。GPT、Claude、Gemini、Grok、DeepSeek、Kimi、Qwen 等模型與實際模型分支放這裡。
- `agents.html`：Agent／工具產品史。Hermes Agent、OpenClaw（龍蝦）、Codex 產品、Claude Code、dots 放這裡。
- Jev 沿用本站既有的 `Decision Layer` 獨立標記；不要默默改分類。它的描述與首發資料仍須另行核實。
- Codex 產品與帶 Codex 名稱的模型要區分。產品功能更新不直接算成底層模型升代。
- 語音、翻譯、Embedding、影像等模型支線也要標出類別；不要把它們畫成通用旗艦的直接下一代。

## 4. 本次 DOT 已補什麼

此處 DOT 指近期的 **OpenAI dots**。官方產品名稱是 `dots`，單一代理稱 `dot`；頁面保留 `DOT` 作辨識別名。

查核日期為 2026-10-01；官方公告正文日期為 **2026-09-29**。分類是全天候 Agent 產品，而非新 GPT 模型。官方說明其使用 GPT-6 Astra 與雲端電腦執行工作。[DOT-1]

`agents.html` 新增第一張產品卡：`id="openai-dots"`、`data-k="agent"`、`data-product="openai-dots"`。卡片包含公告／分批推出日期、同日 specialist dots 企業預覽、權限摘要、查核日期與三個官方來源。沒有捏造 dots 1.0 之類的版本號，也沒有把企業預覽另計成新模型。

原有五張產品卡保留，現在是六張。主頁恢復 `Agents & Tools` 相對連結，並以 `ResizeObserver` 配合視窗 resize 更新工具列高度，避免手機換行後蓋住畫布。

本次只改 `agents.html`、`index.html`、`README.md`，新增本文件。**沒有修改** `data/updates.json`、`assets/timeline.js`、歷史快照、Excel、網域或 Pages 設定。

官方依據：

- [DOT-1] 英文原始公告：https://openai.com/index/introducing-dots/
- [DOT-2] 繁體中文公告：https://openai.com/zh-Hant/index/introducing-dots/
- [DOT-3] 產品頁：https://chatgpt.com/features/dots/

後續查核以頁面內文明確日期為準，不使用搜尋引擎的「幾天前」或抓取日替代。方案、地區、試行和全面可用應分開描述。

## 5. 實際檔案架構與資料流

```text
index.html                              模型史入口、工具列、更新面板與詳情視窗
agents.html                             Agent 產品卡與分類篩選；資料目前直接寫在 HTML
assets/timeline.js                      讀底稿與增量資料，合併後重新渲染 SVG
archive/2026-10-01-base.html             更新前網站快照；不是全量重新查證的 10/01 資料
data/updates.json                      2026-10-01 的模型增量資料
data/AI模型完整族譜_2023-2026_v2.xlsx     舊版資料表，不等同最新網站完整資料
README.md                               入口、更新說明與交接連結
docs/HANDOFF.md                         本交接文件
```

模型主頁載入 `assets/timeline.js?v=20261001`；該程式讀 `data/updates.json?v=20261001`，再依 `baselinePath` 讀 `archive/2026-10-01-base.html`。程式從底稿 SVG 的 `text.vendor`、`text.model`、`text.date`、`text.tag` 和連結解析歷史紀錄。

增量 JSON 目前是 `schemaVersion: 1`，主要欄位為 `checkedAt`、`baselinePath`、`note`、`additions`。每筆包含 `vendor`、`model`、`date`、`category`、`tags`、`note`、`sources`。以 `vendor|model` 當合併鍵；同鍵會覆蓋，不是新增一筆。

品牌清單目前從底稿 SVG 推導，不是從全部增量資料自動補齊。因此新增「全新品牌」時，只寫 JSON 未必會顯示。Agent 頁的資料和篩選邏輯則獨立內嵌在 HTML，尚未有 `data/agents.json`。

## 6. 不可忽略的既有待查項

這些是接手時的待辦，不是本次已完成的修正，也不要因前面助理曾說「都確認了」就當作已驗證。

1. **歷史資料需逐筆稽核。** 原始底稿宣稱 208 個節點、19 品牌，現有增量檔有 19 筆。這些數字不是全市場完整清單；本次只查 dots，沒有重查所有歷史日期或規格。
2. **日期精度與節點數需實測。** 現行程式用 `Date.parse(s+'T00:00:00Z')` 解析日期，並直接篩掉解析失敗的紀錄。底稿有 `YYYY-MM` 月精度資料；本機 Node 的月份範例可以解析，不能武斷宣稱所有月份都會變成 `NaN`。但尚未完整測試各瀏覽器與全部節點。應明確處理日期精度、回報解析錯誤、核對去重及實際渲染數；以月初定位時仍顯示月份，不能偽裝成精確到日。不要只用 208+19 當作已完成的顯示驗證。
3. **部分增量來源需補正。** 現有 Qwen3.8-Omni-Flash 來源指向名稱為 LiveTranslate 的路徑，Qwen-Image-2.1 來源指向 qwen-robot 路徑；這是待核對警訊，不表示僅憑網址就能判定模型不存在。應找到真正支援該筆日期與內容的原廠公告。
4. **GLM-5.3-Flash 日期曾在舊對話出現不一致。** 目前 JSON 記為 2026-10-01，但不能把這當本次重新核實的結果。要區分原廠首發、文章更新、供應商上架與 API 可用日。
5. **手勢與字型全面回歸尚待做。** 本次未修改模型頁的拖曳／縮放 JS，也沒有宣稱所有實機瀏覽器手勢均通過。保留舊功能，改版時再檢查拖曳誤開連結、雙指轉單指跳動、來源視窗與窄螢幕排版。
6. **Agent 舊卡也非全部精確時間軸。** Hermes、OpenClaw 等有概述性的年份／Current 標記；Jev 卡缺直接來源。不可把它們當成逐版完整、持續即時查核的紀錄。
7. **全新品牌及 NEW 語義。** 除了品牌推導問題，`NEW` 現為增量檔中的記錄標記，不必然代表最近才首發；補漏、更正和真正近期發布最好拆開顯示。

## 7. 本次測試與限制

對從連接器取得且以 Git blob SHA 比對一致的原始 `agents.html`、`index.html` 做局部修改，保留既有產品卡。

本機 Chromium／Playwright 以 `set_content` 渲染修改後 HTML，測試 320、360、390、768、1440px：六張卡、全部／Agent／Coding／Decision 四種篩選、DOT 捲動定位、窄螢幕無頁面水平溢出、主頁與 Agent 頁相對連結、工具列實際高度與畫布上緣一致；未出現 JS page error。

限制：這不是實機 iPhone Safari／Android 測試；主頁工具列測試用 stub 代替未修改的模型渲染 JS，因此不是全站資料與手勢 E2E。遠端 GitHub Pages 是否部署成功，必須另查對應 commit 的 Actions 狀態，不能由本機畫面推定。

## 8. 提交與後續維護方式

本次修改前 `main` 為 `08b20640f7a1f49d2061c59d5ad1566dde729ed1`，base tree 為 `4fb8beacc8e3acddf002c52ae912f1a471b9cb79`。本文件與 DOT 變更一起提交；新對話應讀最新 `main`，不要用以上舊 SHA 覆蓋新進度。

一般流程：先讀 repository tree／最新 commit／目標檔，再查官方公告或 release notes；確認名稱、日期口徑與分類後，只做必要修改。保存原資料、避免重複和默默刪除節點，檢查相對路徑與手機操作。建立 tree／commit 後，還必須成功更新分支 ref，最後重新讀取檔案並查部署。

不得 force push，不得以舊整包覆蓋別人的更新。發生分支前進時先重新讀取並整合。最終回覆區分「本機已做好」「已提交 main」「Pages 已部署」「實際功能測試」；每一步只報確定結果。

本次沒有新增自動更新排程。往後新對話不能假裝一直在背景維護此網站。

## 9. 新對話啟動指令

請接手 `Janwiao/AI_HISTORY`，不要重建網站。先用目前可用的 GitHub 連接器讀取最新 `main`、此 `docs/HANDOFF.md`、`index.html`、`agents.html`、`assets/timeline.js` 和 `data/updates.json`，確認實際結構與本文件差異。保留模型／Agent 分頁和所有既有互動功能。後續依我新的指示修改；不要未經要求就批次清除尚待稽核的舊資料。先回報已讀取的版本及未解問題即可，不必再次詢問專案背景。

## 10. 操作體驗改版｜2026-10-01

本次沿用同一 repository、模型／Agent 分頁、全部歷史資料與 GitHub Pages 發布設定。沒有改 DNS、主站或其他專案。

- `index.html` 改為清楚的導覽、搜尋／篩選、時間軸／閱讀列表切換及原生 dialog；新增 `assets/app.css` 管理深色介面與淺色 SVG 畫布，手機預設列表、電腦預設 100% 的近期閱讀位置。更新面板不自動開啟。
- `assets/data.js` 為共用純資料函式：UTC 日期嚴格解析、月份精度、增量合併、能力分類、關鍵字與條件交集。`assets/explorer.js` 保留底稿解析並提供列表、SVG、網址狀態、來源詳情、鍵盤與 Pointer Events。
- 實際底稿 208 筆 + 增量 19 筆 = 227 唯一節點、19 品牌；四筆 `YYYY-MM` 保留月份精度，不偽裝成精確到日。日期無效時顯示錯誤，不再靜默刪去。增量若出現新品牌也會自動加入。
- 「NEW」改成「本次收錄」，避免把補漏／更正當成剛發布；其餘歷史來源仍未逐筆重查。
- Qwen3.8-Omni-Flash：官方 https://qwen.ai/blog?id=qwen3.8-omni-flash ，內文 2026-09-18。Qwen-Image-2.1：官方 https://qwen.ai/blog?id=qwen-image-2.1 ，內文 2026-09-20；補 https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE 研究授權，商用需另行授權。模型名稱、日期、OW 分類不變。
- `?q=&brand=&year=&type=&view=` 保存篩選及檢視，`#model=` 保存單節點連結。既有 Agent 直達連結保持不變。
- 雙指縮放結束改單指時重新建立拖曳起點；pointercancel、lostpointercapture、blur、切換視圖均清空手勢。拖曳不會誤開詳情；來源僅允許 HTTP(S)，另開分頁含 noopener/noreferrer。

測試：`node --check`、純資料測試及 jsdom DOM 狀態測試。涵蓋完整合併數、手機預設與更新入口、交叉篩選／能力搜尋、空結果重置、重複詳情／Escape／定位、模型直達與 popstate、拖曳／雙指轉單指／取消捕捉／失焦、HTTP 失敗。jsdom 為模擬 DOM，不是真正排版引擎，不能以此宣稱手機 Safari 或實際雙指已驗證。環境的 Chromium 程序因 socket 限制無法啟動，localhost 預覽亦受 cloud browser 限制；正式發布後應於實際網站另做視覺與互動回歸。部署狀態需按對應提交查證。

發布相容：新版入口使用 `assets/explorer.js`；舊 `assets/timeline.js` 保留改版前 runtime，避免 CDN 尚有舊 HTML 時引用新版 DOM API 而停在載入畫面。後續修改新版請以 explorer.js 為準。

## 11. 額外探索工具｜品牌演進與總覽放大鏡

沿用第 10 節已部署版型，僅將既有品牌文字改為可操作入口，加上獨立原生 dialog，不重排主頁。

- `assets/brand-data.js`：依品牌與模型名稱做保守的系列分類，未知名稱保留「其他／未分類」，不推論官方繼承。
- `assets/brand-evolution.js`／`.css`：共用主程式已載入的全部合併 rows；X 日期、Y 名稱系列，同日共用日期位置但錯開標籤。點節點顯示說明、精度及 HTTP(S) 原始來源。`#brand=` 可直達品牌；Close／Escape／Back／Forward 不清除主頁篩選、比例或捲動位置。
- `assets/overview-magnifier.js`／`.css`：在原主圖「總覽」模式提供可關閉的唯讀懸停放大鏡；使用獨立 Shadow DOM 的 SVG 快取，不增加可點擊模型數或影響主圖資料、焦點。拖曳、觸控、失焦、取消捕捉、視圖變更和 modal 開啟時隱藏。
- `index.html` 只新增模組載入與關閉狀態的 dialog。`assets/explorer.js` 只加品牌入口、對新模組的 init／open 與總覽生命週期 hooks；舊 `assets/timeline.js`、底稿、Excel、Agent 頁、資料內容皆未改。

驗證：新增 family 與放大鏡測試，並擴充 DOM 測試；整合時 30 項全通過，另做 JavaScript 語法與 whitespace 檢查。涵蓋資料完整性、同日標籤、品牌節點/來源、深連結、焦點返回、Back/Forward、原篩選/位置保存、放大鏡座標與手勢隔離。Chromium 程序仍因環境 socket 權限無法啟動，因此 DOM 測試不等同真實瀏覽器版面或手機觸控驗證。這段記錄本機實作與測試，不代表本批已提交或部署；發布前須取得授權並查對應 commit/Pages 狀態。


## 2026-10-26 DOT 增補交接

本次需求為分支審查，**不依前文舊流程直接改 main 或部署**。以 [本批驗收文件](UPDATE_2026-10-26.zh-TW.md) 為準：新增七個模型、一個 Agent 產品、兩筆日期修正。現在合併為 234 個節點；此前 227 筆描述保留為歷史紀錄，不代表現況。封存底稿與 Excel 未改。


## 2026-10-28 自主維護交接

使用者於 10/27 另行授權定期查核並自主更新、發布既有網站；前述無排程／分支審查限制保留作歷史紀錄，不代表目前授權。只在有可信來源的新內容或修正時提交，保留既有設計與資料，不改 DNS 或安全設定。

本輪新增 Genie 4 研究預覽（官方公告 10/27），總數 235；加入世界模型能力與獨立 Genie 名稱分支，7 張 Agent 卡保持不變。詳見 [本批查核與驗收](UPDATE_2026-10-28.zh-TW.md)。全套資料與 DOM 回歸 39/39 通過，不代表已做實機觸控驗收。發布仍須按實際 commit 核對。

## 2026-10-29 自主維護交接

依既有自主維護授權新增 Gemini 4 Carbon 及 GPT-Live-1.1／Quip，共 238 個節點、19 品牌。保留限定推出與語音支線區分，不改 Agent 卡、版型或安全／網域設定。詳見 [本批查核](UPDATE_2026-10-29.zh-TW.md)。

## 2026-10-30 自主維護交接

新增 GPT-6 Luna（October 29）ChatGPT 修訂，保留原 9/22 Luna；不冒稱 GPT-6.1 Luna 或 Codex／Work 同步更新。dots 卡補美國 Pro 簡訊 beta，七卡不變。模型總數 239。詳見 [本批查核](UPDATE_2026-10-30.zh-TW.md)。

## 2026-10-31 自主維護交接

GLM-Legal 補後續 10/29 AutoClaw 可用公告（公告名稱為 GLM-5.3-flashX-Legal），保留名稱差異與 API 可用範圍不確定性。239 模型、19 品牌、7 Agent 卡不變。詳見 [本批查核](UPDATE_2026-10-31.zh-TW.md)。


## 2026-11-03 自主維護交接

GPT-6 Rosalind Research 以研究專用部署版本收錄（10/30），官方系統卡明示與 GPT-6 Astra 相同權重、沒有新增訓練；不宣稱新基礎權重。新增科學研究能力及 Rosalind 獨立名稱分支。Argon 保留 9/30 公告日，補 10/13 指定產品全球可用範圍。共 240 個模型／版本節點、19 品牌、7 Agent 卡。詳見 [本批查核](UPDATE_2026-11-03.zh-TW.md)。


## 2026-11-04 自主維護交接

增補 LongCat-2.5 正式版（11/2 官方發布／API 可用）；說明技術文章 11/1 與 9/25 Preview 的不同日期口徑。新增 Meituan 品牌與 LongCat 名稱分支，驗證新品牌在列表、時間軸、篩選與品牌圖顯示。241 個模型／版本節點、20 品牌、7 Agent 卡。詳見 [本批查核](UPDATE_2026-11-04.zh-TW.md)。

## 2026-11-05 自主維護交接

新增 GPT-Image-2.6 Sunburst／Flare（11/4 公告及 API 提供），沿用影像分類與 OpenAI 影像名稱分支；不視為通用 GPT 或 Agent 產品升代，不推論權重差異。Cohere 四筆 Embed／Rerank 5 補 OpenRouter 上架狀態，原首發日期不變。共 243 個模型／版本節點、20 品牌、7 Agent 卡；保留版面、封存底稿與 Excel。詳見 [本批查核](UPDATE_2026-11-05.zh-TW.md)。

## 2026-11-06 自主維護交接

新增 GPT-6 Cyber、Gemini Omni 1.2 Flash、Tencent Hy4，保留受限存取、API 一般可用與產品分批推出的不同範圍。資安／影片支線有獨立能力篩選與名稱分組，新增 Tencent 品牌；品牌連線仍只表發布順序。Mistral Studio、Meta Muse 在 Agent 頁新增功能事件卡，未冒稱產品首發。共 246 個模型／版本節點、21 品牌、9 張 Agent／工具卡；既有 243 筆資料與七張卡完整保留。詳見 [本批查核](UPDATE_2026-11-06.zh-TW.md)。

## 2026-11-07 自主維護交接

新增 Kanana-2-v-decide、Inkling 2 Small，補收 Kimi K3.1 Pro 與 SenseNova 6.8 Flash，依官方日期分別為 11/6、11/5、10/24、11/2。Inkling 權重仍為後續計畫，Kimi 不把預告截止日當權重發布證據；SenseNova 不把內部研發示範當全面可用。新增決策／分類能力及 Kakao、Thinking Machines Lab、SenseTime 三品牌。250 個唯一節點、24 品牌、9 張 Agent／工具卡；原 246 筆資料與版面保留。詳見 [本批查核](UPDATE_2026-11-07.zh-TW.md)。

## 2026-11-08 自主維護交接

補收 Mistral Large 4 預覽與日期修訂、EmbeddingGemma 2，增至 253 個模型／版本節點，品牌及 Agent 卡數不變。括號 October 29 為本站修訂標籤，不是官方新型號；EmbeddingGemma 採獨立名稱分支。原 250 筆資料、封存底稿與版面保留。詳見 [本批查核](UPDATE_2026-11-08.zh-TW.md)，不可將補漏當成當日新發布或全量稽核完成。

## 2026-11-09 自主維護交接

補收 Arete-27B、Ampersand v0.1 與 Ripple-65B Preview，日期分別為第一方公告的 11/6、10/20、11/4，不能採彙整網站較晚的收錄日。模型的 SFT 衍生關係、API 供應與開放權重各自標示；新增三品牌及名稱分支，不改舊節點。Hermes Security plugin 的 11/8 公告與 Meta 未另命名的專用模型 11/6 推出，作為既有 Agent 卡上的產品事件。共 256 個模型／版本節點、27 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-09.zh-TW.md)。

## 2026-11-10 自主資料增補

新增 11/9 發布的 Claude Fable 5.2／Mythos 5.2；官方明示相同底層模型，分列一般提供與驗證計畫限定的命名版本，不宣稱兩組不同權重。共 258 個模型／版本節點、27 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-10.zh-TW.md)。

## 2026-11-11 自主資料增補

新增 Seedream 5.5 與 Muse Ember 1.0（均採 11/9 官方公告日），並補既有 Gemini 4 Carbon 的 11/10 API GA 與 Ultra 分批推出狀態，保留 10/28 首發日、不重複計數。共 260 個模型／版本節點、27 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-11.zh-TW.md)。

## 2026-11-12 自主資料增補

新增 11/11 的 Qwen4-Max-Preview 與 Gemini Decision 1，以及 11/10 的 Scribe v3／v3 Live。保留 Qwen 限期 Token Plan 預覽，決策分類與語音轉寫各有獨立名稱支線。新增 ElevenLabs 品牌，共 264 個模型／版本節點、28 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-12.zh-TW.md)。

## 2026-11-13 自主資料增補

新增 Gemini 4 Hydrogen（11/12 官方發布與 API GA），保留產品分批推出、免費用戶自動選模及 Antigravity 方案範圍；Orchestrator 不另計模型。共 265 個模型／版本節點、28 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-13.zh-TW.md)。

## 2026-11-14 自主資料增補

補收 SOV-Transcribe-1（11/12 官方發布／開放權重），明示非串流語音轉寫、Apache 2.0 與語言範圍，新增 Salesforce 品牌及獨立語音分支。共 266 個模型／版本節點、29 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-14.zh-TW.md)。

## 2026-11-15 自主資料增補

補收 IBM Granite 4.1 LLMON 3B／8B 實驗預覽（11/12）及 Duo v1 的 1.0／1.2 視聽互動研究預覽（11/13）。區分權重已釋出、線上／離線管線及 v2 預告，不把提示格式或量化檔另計模型。共 270 個模型／版本節點、31 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-15.zh-TW.md)。

## 2026-11-16 自主資料增補

補收 openPangu-2.1-Pro（11/15 華為雲指定區域 MaaS）及 Perplexity Decider v1.3／Flash v1.3（11/12）。區分託管 API 與權重存取，不另計 Decisions API。共 273 個模型／版本節點、32 品牌、9 張 Agent／工具卡。 詳見 [本批查核](UPDATE_2026-11-16.zh-TW.md)。

## 2026-11-17 自主資料增補

新增 Qwen4-Max（11/16 正式 API），補收 ERNIE 5.5 Flash Base／Preview（11/5、11/11）及 MiniMax H3-Image（11/11 公告）。區分預訓練權重、後訓練 API 預覽、權重釋出與授權。共 277 個模型／版本節點、32 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-17.zh-TW.md)。

## 2026-11-18 自主資料增補

新增 11/17 的 GPT-6.2 Astra／Sol、MAI Code 2／Flash、MAI Image 2.7 Flash、Microsoft-Decision-1.1，以及 11/16 的 Liquid d1.2／d1.2-ultra。另補 MAI Image 2.7 首次可用的 10/27 編輯預覽，並同筆記錄 11/17 擴至 Foundry 公開預覽。共 286 個模型／版本節點、33 品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-18.zh-TW.md)。

## 2026-11-19 自主維護交接

新增 Gemini 4 Neon（11/18 付費 API GA）、Hy4 flash（11/16 託管首發，另記後續開放權重）與 DaisyRose-27B（11/18 開放權重）；Genie 4 保留 10/27 研究預覽首發日，補 11/18 起向符合資格的 Google AI Ultra 訂戶分批開放。共 289 個模型／版本節點、34 品牌、9 張 Agent／工具卡。 本批僅核實列出的增補與存取狀態；詳見 [本批查核](UPDATE_2026-11-19.zh-TW.md)。

## 2026-11-20 自主維護交接

補收 11/16 公告的 Sage-S2.1-Flash，以及 11/18 列入 OVHcloud 官方 API 目錄的 Olala mini、Translate 和 Summarize。共 293 個模型／版本節點、36 個品牌、9 張 Agent／工具卡。沿用既有版型與分類，詳見 [本批查核](UPDATE_2026-11-20.zh-TW.md)。

## 2026-11-24 自主維護交接

增補十三個模型／版本節點，並補記 GPT-6.2 Sol 於 Chat 分頁分批推出對話調校版。推送範圍不包含 Work 或 Codex。醫療模型、端側模型及各自量化檔分開記錄，未改站點操作與 Agent 頁。共 321 個節點、41 個品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-24.zh-TW.md)。

## 2026-11-26 自主資料增補

收錄 MAGI-2 旗艦、8 月研究預覽與 Ternary Bonsai 2.5 27B，區分託管與權重開放。共 328 個模型／版本節點、43 個品牌、9 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-26.zh-TW.md)。

## 2026-11-29 自主維護交接

補四個模型節點，保留各自的權重授權與可驗證日期口徑。Hermes Agent、OpenClaw 沿用既有卡片與篩選，新增首發／首次提交及版本事件，不計入模型數。主頁共 335 節點、45 品牌；Agent／工具卡維持 11。詳見 [本批查核](UPDATE_2026-11-29.zh-TW.md)。

## 2026-11-30 自主資料增補

補收 MemT-1.0 Nano、Flash、Pro 三款原生記憶模型，記錄首發日期與各自授權。共 338 個模型／版本節點、46 個品牌、11 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-11-30.zh-TW.md)。

## 2026-12-01 自主資料增補

補收 NVIDIA Nemotron 3.5 的 Parse、Embed 1B／8B、Rerank 1B／8B，區分權重發布與系列公告。共 343 個模型／版本節點、46 品牌、11 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-12-01.zh-TW.md)。

## 2026-12-02 自主資料增補

補收 IBM Granite 文件系列四款、Mistral Clipstral、Ai2 Olmicro 五款 Base。共 353 個模型／版本節點、47 個品牌、11 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-12-02.zh-TW.md)。

## 2026-12-03 增量交接

新增 Amazon Ergo-1.0，Agents & Tools 新增 Kiro Crew 並補記 dots 全球開放。模型與產品分開，查核日期只涵蓋本批。詳見 [增量查核](UPDATE_2026-12-03.zh-TW.md)。


## 2026-12-04 自主資料增補

新增 Gemini 4 Live／Live Translate、StepFun Step 5 正式版與 Upstage Solar Mini 4.5；補 Argon 12/15 預定轉送及 Antigravity 語音里程碑。共 358 個模型／版本節點、49 品牌、12 張 Agent／工具卡。詳見 [本批查核](UPDATE_2026-12-04.zh-TW.md)。

## 2026-12-04：四區收錄範圍

- `index.html` 只記具名模型與版本。豆包／Seed 主線按 ByteDance 歸類；同一模型的中英文商品別名不重複計數。既有 Seed1.5-VL、Seed1.6 留在歷史底稿。
- `agents.html` 記助理與開發工具：GitHub Copilot、Microsoft Copilot、豆包 App 各一張。產品卡不進模型統計。
- `skills.html` 記規格、平台支援、公開技能與目錄，先列官方資料。跨平台相容性、授權和腳本權限不可由格式推定。
- `saas.html` 按產業／工作流程記有代表性的雲端軟體，分清獨立 AI 工具、SaaS 內建 AI、及產業相關非 AI 服務。沒有採用率資料不標「最多人用」，不推斷台灣供應或價格。Microsoft 365 Copilot 位於此處，與消費者版區分。
- 兩個新目錄使用靜態卡片和共用 `assets/catalog.css`、`assets/catalog.js`，不用 JS 仍可讀內容。增加資料時，卡片保留穩定 ID、分類、用途、官方來源與查核日期；四頁互相連結。

## 2026-12-06 自主資料增補

收錄 Qwen4-35B-A3B 與 SOV-Omni-1-Mini 的開放權重；既有 GitHub Copilot 卡補 Fusion，產業 SaaS 加入 pCloud MCP。模型共 373 個節點、49 品牌，Agent／工具卡維持 15 張，產業 SaaS 共 12 筆。詳見[本批查核](UPDATE_2026-12-06.zh-TW.md)。

## 2026-12-07 模型說明與工具入口修正

補正 Qwen 參數口徑、Salesforce 語音輸入限制及 Microsoft Copilot 入口；補註 Unity CLI MCP 並修正 SaaS 靜態計數。模型與卡片數不變。詳見[本批查核](UPDATE_2026-12-07.zh-TW.md)。

## 2026-12-11 語音轉寫與工具增補

補收 Google 與 Tether 共四款轉寫模型；Muse 台灣上線補入既有工具卡，不計入模型數。目前 490 個模型／版本節點、50 品牌。詳見[本批查核](UPDATE_2026-12-11.zh-TW.md)。

## 2026-12-11 GPT-6.3 Astra

補收 OpenAI GPT-6.3 Astra；影片、音訊及 Persistent mode 不另列模型。共 491 個模型／版本節點、50 品牌。[OpenAI 發布公告](https://openai.com/index/introducing-gpt-6-3-astra/)。

## 2026-12-13 原廠模型補錄

補收 Inkling 2 Mini Base、AssemblyAI-TTS-1.1、FLUX 3.1 Image／Video。官方時間軸共 495 個模型／版本節點、52 品牌；社群模型仍獨立。各節點日期為原廠發布日，不是本次收錄日。

## 2026-12-14 多模態與語音模型補錄

補收 Kakao Kanana-2-o-1.3b、AssemblyAI-TTS-1 與 STT-3.7 三款轉寫模型。共 500 個官方時間軸節點、52 品牌，社群模型不列入。使用原廠發布日期，TTS-1 另註 changelog 的 GA 日期。

## 2026-12-15 DeepSeek 修訂與 ChatGPT 產品整合

補收原廠 12/14 發布的 DeepSeek-V4.1-Flash-1214，沿用既有 API 名稱並提供 MIT 權重。Chat 與 Work 的整合另記於工具目錄，不計入模型。模型時間軸共 501 筆、52 品牌；本輪不代表全史重驗。

## 2026-12-18 騰訊 3D 與影像模型補錄

補收 Hy3D 3.6（11/30）、Hy3D 3.6 flash（12/15）與 Hy Image 3.5 正式版（官方部落格 12/16，另有 12/17 社群公告）。新增 3D 資產生成能力篩選；官方模型時間軸共 511 筆、54 品牌，不包含產品功能與社群模型。僅查核本批。

## 2026-12-19 即時語音與低模補錄

依 OpenAI 12/18 公告收錄 GPT-Live-1.2 與 Quip；依騰訊 TokenHub 上架日補收 Hy3D PolyGen 3.0（11/27）及 Flash（12/02），Image／Mesh 依標準版及速度版各合一筆。時間軸共 515 筆、54 品牌。產品功能頁另更新 ChatGPT Voice、Gemini Live，維持 22 張卡，不另計入模型；僅查核本批。


## 2026-12-20：模型與產品目錄

- 新增 5 筆：Muse Image 2、Muse Video 2、Mistral 5 Nano、Mistral 5 Flash、Gemini Helium；合計 520 筆、54 品牌。採原廠發布日，不代表全史重驗。
- 更新既有 Skydive 功能卡的 Windows 支援與節慶試用，另將 Perplexity for Engineering 收入 Agents & Tools，不計入模型。

## 2026-12-20 可靈影像補錄

- Kling AI 新增七筆，合計 527 筆、55 品牌。影片與圖片用既有能力篩選分開，品牌演進再區分影片、Omni、Flash、圖片；可用「可靈」或「Kling」搜尋。
- 4.0 採 10/15 正式上線日，並註先行體驗；Flash 採 9/28 限定先行。4.5 Preview 採 12/14 原廠首發；後續擴大開放不是正式版。草稿模式、解析度及文字／圖片入口不重複計數。
- 後續維護同樣查核各家影片及圖片模型；產品模式或接入事件不能替代原廠模型發佈記錄。這批不是全部影片模型的歷史盤點。

## 2026-12-23：Kimi Flash、語音及產品功能

新增 Kimi K3.2 Flash（原廠研究索引 12/22，Code 更新紀錄另標 12/21）及 Eleven v4／Turbo 歷史補錄（9/28 官方 API 日誌）。時間軸共 557 筆、61 品牌；API 與權重預告不視為已開放。產品功能頁修正 Claude Computer Use 的桌面與 CLI 範圍，另增 3D Builds beta，合計 23 張功能卡；產品不列入模型，共用版型維持。本次只查核上述條目。

## 2026-12-24：地端模型與 AI 協作功能補錄

新增三張產品功能卡：Claude Projects 跨專案訊息（12/22 beta）、Kimi Code Tower（8/27 實驗功能）、OpenAI Developers／API 額度（10/28 福利公告）。保留各功能存取與權限限制，非跨品牌帳號互通或 Codex 額度重置。功能頁由 23 增至 26 筆（8 個品牌標籤）；另新增 Muse Glimmer 兩版、NVIDIA Nemotron Labs Cascade-3／Dory2.0 及 Prime Intellect INTELLECT-4，均有原廠權重資料；依原廠發布日收錄。模型時間軸共 562 筆、62 品牌。詳見 [本批查核](UPDATE_2026-12-24.zh-TW.md)。


## 2026-12-25：醫療嵌入、即時語音與模組化模型補錄

補收 12/17 原廠發布的 EmbeddingGemma for Biomedicine、Muse Realtime Voice（開發者 API）及 Granite Switch 4.2 8B Preview。區分受使用條款限制的開放權重、託管語音 API 與權重預覽。時間軸共 565 筆、62 品牌，產品功能維持 26 筆；本次僅查核新增條目。詳見 [本批查核](UPDATE_2026-12-25.zh-TW.md)。


## 2026-12-26：混元新版本、銷售專用模型與 Muse 協作

新增 12/24 騰訊 Hy4.1 flash（開放權重，INT4 不另計）及原廠研究文章 12/22 的 ACT-1（12/24 新聞稿，獨立推論普遍可用仍待後續）。Meta Muse 既有 Agent 卡補 12/21 Muse Network 及共享 Spaces 事件。時間軸共 567 筆、63 品牌；產品功能維持 26 筆，Agent 卡維持 17 筆。本次僅查核這些增補。詳見 [本批查核](UPDATE_2026-12-26.zh-TW.md)。


## 2026-12-27：百靈與具身智慧模型補錄

新增 Ling-3.3-flash（12/26 原廠上線、MIT 權重）及 LightManip-0（12/24 具身操作 API 早期測試）。既有 Ling-3.2-flash 補已確認的 MIT FP8 權重，保留 11/5 首發日。共 569 筆、64 品牌；產品功能 26 筆、Agent 卡 17 筆不變。本次只查核上述資料。詳見 [本批查核](UPDATE_2026-12-27.zh-TW.md)。

## 2026-12-28：音樂、端側視覺及三維世界模型補錄

新增 HappyShrimp 2.0（12/25 阿里雲北京 API）、QVAC VisionPsy2-850M／490M（12/3 原廠公告及開放權重）與 Hy World 3（12/21 技術報告研究里程碑）。既有 Kimi K3.2 Flash 補記 12/25 OpenRouter 上架，不重複計數。共 573 筆、64 品牌；產品功能 26 筆、Agent 卡 17 筆不變。本次只查核上述資料。詳見 [本批查核](UPDATE_2026-12-28.zh-TW.md)。

## 2026-12-29：文件解析、互動世界、具身操作及權重狀態

新增 DT-OCR-1.0（12/21 首發、12/28 開放權重）、HappyOyster 1.5 Adventure（12/22 原廠 API）、Lento 1.0（12/23 原廠開放權重公告）；既有 GLM-5.4、MAGI-2、Duo-1.2 補記權重與授權條件，VisionPsy2-490M 補記多語言限制。共 576 筆、65 品牌；產品功能 26 筆、Agent 卡 17 筆不變。本次只查核上述資料。詳見 [本批查核](UPDATE_2026-12-29.zh-TW.md)。

## 2026-12-30：影片、語音模型與 iOS 預覽

新增 Picsart Firegoat 1.0／Turbo（12/23）與 Zyphra ZONOS3-Mini（11/9）／Small（12/22）；既有 Kimi K3.2 Flash、Ideogram 4.6 更新 API 狀態，不重複計數。Codex Cloud iOS 預覽是產品功能，不代表原生 App 安裝。共 580 筆、67 品牌；功能卡 27 筆、Agent 卡 17 筆。來源日期及測試詳見 [本批查核](UPDATE_2026-12-30.zh-TW.md)。

## 2026-12-31：透明影像、語音及全雙工模型增補

新增七個具名模型／API 版本，保留 MiniCPM-o 5.5 託管與 Apache 2.0 權重日期區別。MAGI-2.5 不沿用 MAGI-2 權重授權；Qwen-Audio-4 的端點不推論不同底層權重。共 587 筆、68 品牌；功能卡 27、Agent 卡 17 不變。詳見 [本批查核](UPDATE_2026-12-31.zh-TW.md)。

## 2027-01-01：開放權重與工具歷程補錄

新增 6 筆具名權重模型（River、Agnes 兩款、Xing、LLaDA 兩款），補既有 Seed-World、Qwen-Image-3.5 說明及 Antigravity Knowledge Work 歷程。River 與 Agnes Pro 授權不可一概當作 MIT／Apache；主幹、額外記憶表與啟用參數分開。共 593 筆、71 品牌、27 功能卡、17 Agent 卡。詳見 [本批查核](UPDATE_2027-01-01.zh-TW.md)，並非所有歷史資料重驗。

## 2027-01-02：Neo 基礎模型與資安支線補錄

新增 Arcee Neo-Flash-Base／Neo-Lite-Base（1/1）及 GPT-6.2 Cyber（12/21）。Neo 為 OpenMDW-1.1 基礎權重，非後訓練聊天版本；Cyber 限核准客戶。共 596 個模型／版本節點、72 品牌，功能卡 27、Agent 卡 17 不變。非全量歷史重驗，詳見 [本批查核](UPDATE_2027-01-02.zh-TW.md)。
