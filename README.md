# AI_HISTORY

**AI Note｜AI 模型與工具索引**。首頁可跨模型、工具、Skills、SaaS 與評測搜尋；[模型時間軸](./timeline.html) 保留舊有探索功能。
GitHub Pages：https://janwiao.github.io/AI_HISTORY/

> [模型評測](./benchmarks.html)：收錄原始榜單、評測方法與解讀限制。不轉載即時排名，也不計入模型數。

## DOT / Agent 產品更新：2026-10-01

[Agents & Tools](./agents.html#openai-dots) 已補入 OpenAI **dots（DOT）**，官方公告日為 **2026-09-29**。此產品屬 Agent 系統，不是新的 GPT 模型版本，因此不加入模型總數。主頁也恢復 Agents & Tools 入口。

官方來源：[Introducing dots](https://openai.com/index/introducing-dots/)／[繁體中文](https://openai.com/zh-Hant/index/introducing-dots/)。

接手請讀 [docs/HANDOFF.md](./docs/HANDOFF.md)：包含範圍、實際架構、分類規則、本次測試與既有資料的待稽核項。本次只查核 dots，沒有重新驗證以下全部模型紀錄。

## 模型更新紀錄：2026-10-01

既有增量資料收錄下列節點；日期、名稱與來源仍應依交接文件的待辦持續核對：

- OpenAI：GPT-6 Sol、GPT-6 Luna、GPT-6.1 Sol、GPT-Live-1
- Anthropic：Claude Opus 5.5、Claude Sonnet 5.5
- Google：Gemini 3.8 TTS、Gemini 3.8 Live with Live Avatar、Gemini 4 Argon
- xAI：Grok 4.7
- DeepSeek：DeepSeek-V4.1-Flash
- Alibaba/Qwen：Qwen3.8-Omni-Flash、Qwen3.8-LiveTranslate、Qwen-Image-2.1
- Z.ai：GLM-5.3-Flash
- Cohere：North Small Translate 1.0、Embed 5 Pro / Fast

網站將 2026-10-01 更新前版本封存在 `archive/2026-10-01-base.html`，主頁以該快照為歷史底稿，再套用 `data/updates.json` 的最新節點。

> 不把產品功能更新誤算成新模型；語音、翻譯、Embedding、影像模型會標示為支線。舊 Excel 不等同網站最新完整資料。

## 操作

- 桌面：滑鼠拖曳、Ctrl/Cmd + 滾輪縮放
- 手機：單指拖曳、雙指縮放
- 品牌跳轉
- 點節點查看來源
- 從主頁切換 Agents & Tools；該頁提供獨立的產品分類篩選

## 操作體驗更新：2026-10-01

- 電腦以 100% 閱讀大小開啟，定位第一個品牌的近期節點；「總覽」可看全部歷史，「最新」定位目前條件下的最新節點
- 手機預設閱讀列表，可隨時切回橫向時間軸；搜尋、品牌、年份、能力可交叉篩選
- 篩選與檢視方式保留於網址，支援返回／前進；詳情可複製單一模型連結
- 詳情與更新改用可關閉的對話框；更新預設關閉，手機也有「更新」入口
- 時間軸支援滑鼠／單指拖曳、雙指縮放、Ctrl/Cmd + 滾輪；空白鍵／Enter 開啟節點，時間軸聚焦時方向鍵移動、`+` / `-` 縮放、`0` 回到 100%，`/` 聚焦搜尋
- 日期明確區分月份與日，4 筆月份資料保留原精度；208 筆底稿 + 19 筆增量，實際合併為 227 個節點、19 品牌，沒有刪除舊紀錄
- Qwen3.8-Omni-Flash 與 Qwen-Image-2.1 已改用對應官方公告，Image 補研究授權與商用限制

### 開發／測試

純靜態網站，不需要打包，從 repository 根目錄提供 HTTP 服務即可。執行 `node --test tests/data.test.cjs` 可跑無依賴資料測試。DOM 狀態測試使用 jsdom：將 jsdom 安裝於測試環境，再執行 `NODE_PATH=/path/to/node_modules node --test tests/*.test.cjs`。測試涵蓋資料保留、日期、搜尋／篩選、手機預設、詳情與返回、重複開關、手勢中斷及載入錯誤；DOM 測試不等同實機瀏覽器版面／觸控驗證。

## 額外探索工具：品牌演進與總覽放大鏡

- 點時間軸或閱讀列表的既有品牌名稱，可開啟獨立品牌演進圖：X 是發布日期，Y 是依模型名稱分類的系列。點節點查看說明與來源，支援捲動、縮放和返回／前進；關閉後保留主頁篩選與閱讀位置。
- 連線只代表同系列的發布時間順序，並非官方繼承關係或能力排名；同日節點保留同一時間位置並錯開標籤，月份資料保留原精度。
- 按「總覽」後，可使用可切換的滑鼠懸停放大鏡。拖曳、雙指手勢或開啟對話框時暫停顯示，主時間軸位置與比例不變。
- 原有主頁排版、模型／Agent 分頁與 227 筆資料不變；新模組不修改資料來源。這批新增功能尚未單獨核實所有歷史紀錄。


## 2026-10-26 資料增補（DOT）

- 本批新增 7 個模型／修訂節點，208 筆底稿 + 26 筆增量 = 234 個節點、19 品牌。
- Agent 頁新增 Claude Duet 研究預覽卡，不計入模型數。
- North Small Translate 公告日期依官方 changelog 修正為 2026-09-09；GLM-5.3-Flash 依原官方來源修正為 2026-08-27。
- Rerank 獨立分類，不與 Embedding 混稱；原有頁面布局維持。
- `checkedAt` 是本批查核日，不表示 234 筆全部重查，也不保證市場無遺漏。
- 詳見 [本批查核與驗收](docs/UPDATE_2026-10-26.zh-TW.md)。前面 227 筆敘述為 10/1 歷史版本紀錄。


## 2026-10-28 資料增補

- 新增 Google Genie 4（2026-10-27 公告），清楚標示可信測試者研究預覽與後續存取尚待推出。
- 世界模型獨立能力篩選及 Genie 品牌分支，不視為 Gemini 通用旗艦升代。
- 208 筆底稿 + 27 筆增量 = 235 個唯一模型節點、19 品牌；Agent 頁 7 張卡不變。
- 本輪局部查核不代表全部歷史資料已重驗。全套回歸 39/39 通過。
- 詳見 [本批查核與驗收](docs/UPDATE_2026-10-28.zh-TW.md)。

## 2026-10-29 自主資料增補

新增 Gemini 4 Carbon（10/28 公告、限制存取）及 GPT-Live-1.1／Quip（10/15 語音支線補漏）。目前 238 個模型節點、19 品牌；7 張 Agent 卡不變。查核日不表示所有歷史均已重驗。詳見 [本批查核](docs/UPDATE_2026-10-29.zh-TW.md)。

## 2026-10-30 自主資料增補

新增 GPT-6 Luna（October 29）ChatGPT 修訂節點；日期依系統卡正文，不依含 10/28 的網址。既有 dots 卡補 10/28 美國 Pro 簡訊 beta 事件，不算新模型。共 239 個模型節點、19 品牌、7 張 Agent 卡。詳見 [本批查核](docs/UPDATE_2026-10-30.zh-TW.md)。

## 2026-10-31 狀態增補

補入 10/29 官方 GLM-5.3-flashX-Legal 在 AutoClaw 可用公告。原 GLM-Legal 的 10/13 beta 日期保留；不推論兩名稱等同、不另計模型或宣稱 API 全面上線。總數仍為 239 模型、19 品牌、7 Agent 卡。詳見 [本批查核](docs/UPDATE_2026-10-31.zh-TW.md)。


## 2026-11-03 自主資料增補

新增 GPT-6 Rosalind Research（10/30 有限推出），明示與 Astra 相同權重的研究專用部署支線，不當作新基礎權重或通用升代；Argon 補 10/13 指定產品全球開放狀態，保留 9/30 首發日期。共 240 個模型／版本節點、19 品牌、7 Agent 卡；不代表 240 組不同權重。詳見 [本批查核](docs/UPDATE_2026-11-03.zh-TW.md)。


## 2026-11-04 自主資料增補

新增美團 LongCat-2.5，採 11/2 正式發布／API 可用日，另註技術文章的 11/1 日期與 9/25 Preview 區別。新增 Meituan 品牌與 LongCat 名稱分支，目前 241 個模型／版本節點、20 品牌、7 Agent 卡。詳見 [本批查核](docs/UPDATE_2026-11-04.zh-TW.md)。

## 2026-11-05 自主資料增補

新增 11/4 發布的 GPT-Image-2.6 Sunburst／Flare 兩款影像模型；不將 GIF 功能當成影片模型，也不推論兩者權重是否不同。Cohere Embed 5／Rerank 5 四筆既有節點補 11/4 OpenRouter 上架資訊，保留首發日、不新增重複節點。目前 243 個模型／版本節點、20 品牌、7 Agent 卡。詳見 [本批查核](docs/UPDATE_2026-11-05.zh-TW.md)。

## 2026-11-06 自主資料增補

新增 GPT-6 Cyber（11/5、核准客戶初期存取）、Gemini Omni 1.2 Flash（11/5、影片支線）與 Tencent Hy4（11/4、正式版）。資安及影片能力獨立分類，Hy4 不把預告釋出的權重當作已開放。Agents & Tools 另記 Mistral Studio 與 Meta Muse 的 11/5 功能事件，不計入模型數。目前 246 個模型／版本節點、21 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-06.zh-TW.md)。

## 2026-11-07 自主資料增補

新增 Kanana-2-v-decide（11/6）與 Inkling 2 Small（11/5），並補收 Kimi K3.1 Pro（10/24）及 SenseNova 6.8 Flash（正文 11/2）。託管存取、權重預告與已觀察到的權重模型卡分開記錄；決策／分類模型不混入通用生成模型或 Agent 產品。目前 250 個模型／版本節點、24 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-07.zh-TW.md)。

## 2026-11-08 歷史補漏

補收 Mistral Large 4 的 10/6 公開預覽與 10/29 改良權重版本，以及 10/6 EmbeddingGemma 2。區分預覽與權重發布，保留 Mistral 商用授權限制；EmbeddingGemma 獨立列為嵌入模型支線。共 253 個模型／版本節點、24 品牌、9 張 Agent／工具卡。本批是歷史補漏，不是 11/8 新發布。詳見 [本批查核](docs/UPDATE_2026-11-08.zh-TW.md)。

## 2026-11-09 資料補漏與產品事件

補收 Arete-27B（11/6）、Ampersand v0.1（10/20）與 Ripple-65B Preview（11/4），日期採第一方公告，不採新聞彙整收錄日。新增 Nous Research、humans&、Ricursive Intelligence 三品牌，目前 256 個模型／版本節點、27 品牌。Hermes Security plugin（11/8）與 Meta 專用模型推出（11/6）補入既有 Agent 卡，仍為 9 張卡，不額外計入模型數。詳見 [本批查核](docs/UPDATE_2026-11-09.zh-TW.md)。

## 2026-11-10 自主資料增補

新增 11/9 發布的 Claude Fable 5.2／Mythos 5.2；官方明示相同底層模型，分列一般提供與驗證計畫限定的命名版本，不宣稱兩組不同權重。共 258 個模型／版本節點、27 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-10.zh-TW.md)。

## 2026-11-11 自主資料增補

新增 Seedream 5.5 與 Muse Ember 1.0（均採 11/9 官方公告日），並補既有 Gemini 4 Carbon 的 11/10 API GA 與 Ultra 分批推出狀態，保留 10/28 首發日、不重複計數。共 260 個模型／版本節點、27 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-11.zh-TW.md)。

## 2026-11-12 自主資料增補

新增 11/11 的 Qwen4-Max-Preview 與 Gemini Decision 1，以及 11/10 的 Scribe v3／v3 Live。保留 Qwen 限期 Token Plan 預覽，決策分類與語音轉寫各有獨立名稱支線。新增 ElevenLabs 品牌，共 264 個模型／版本節點、28 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-12.zh-TW.md)。

## 2026-11-13 自主資料增補

新增 Gemini 4 Hydrogen（11/12 官方發布與 API GA），保留產品分批推出、免費用戶自動選模及 Antigravity 方案範圍；Orchestrator 不另計模型。共 265 個模型／版本節點、28 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-13.zh-TW.md)。

## 2026-11-14 自主資料增補

補收 SOV-Transcribe-1（11/12 官方發布／開放權重），明示非串流語音轉寫、Apache 2.0 與語言範圍，新增 Salesforce 品牌及獨立語音分支。共 266 個模型／版本節點、29 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-14.zh-TW.md)。

## 2026-11-15 自主資料增補

補收 IBM Granite 4.1 LLMON 3B／8B 實驗預覽（11/12）及 Duo v1 的 1.0／1.2 視聽互動研究預覽（11/13）。區分權重已釋出、線上／離線管線及 v2 預告，不把提示格式或量化檔另計模型。共 270 個模型／版本節點、31 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-15.zh-TW.md)。

## 2026-11-16 自主資料增補

補收 openPangu-2.1-Pro（11/15 華為雲指定區域 MaaS）及 Perplexity Decider v1.3／Flash v1.3（11/12）。區分託管 API 與權重存取，不另計 Decisions API。共 273 個模型／版本節點、32 品牌、9 張 Agent／工具卡。 詳見 [本批查核](docs/UPDATE_2026-11-16.zh-TW.md)。

## 2026-11-17 自主資料增補

新增 Qwen4-Max（11/16 正式 API），補收 ERNIE 5.5 Flash Base／Preview（11/5、11/11）及 MiniMax H3-Image（11/11 公告）。區分預訓練權重、後訓練 API 預覽、權重釋出與授權。共 277 個模型／版本節點、32 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-17.zh-TW.md)。

## 2026-11-18 自主資料增補

新增 11/17 的 GPT-6.2 Astra／Sol、MAI Code 2／Flash、MAI Image 2.7 Flash、Microsoft-Decision-1.1，以及 11/16 的 Liquid d1.2／d1.2-ultra。另補 MAI Image 2.7 首次可用的 10/27 編輯預覽，並同筆記錄 11/17 擴至 Foundry 公開預覽。共 286 個模型／版本節點、33 品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-18.zh-TW.md)。

## 2026-11-19 自主資料增補

新增 Gemini 4 Neon（11/18 付費 API GA）、Hy4 flash（11/16 託管首發，另記後續開放權重）與 DaisyRose-27B（11/18 開放權重）；Genie 4 保留 10/27 研究預覽首發日，補 11/18 起向符合資格的 Google AI Ultra 訂戶分批開放。共 289 個模型／版本節點、34 品牌、9 張 Agent／工具卡。 詳見 [本批查核](docs/UPDATE_2026-11-19.zh-TW.md)。

## 2026-11-20 自主資料增補

補收 11/16 公告的 Sage-S2.1-Flash，以及 11/18 列入 OVHcloud 官方 API 目錄的 Olala mini、Translate 和 Summarize。共 293 個模型／版本節點、36 個品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-20.zh-TW.md)。

## 2026-11-21 自主資料增補

補收 Aion-1.0-Instruct-2.3B、Ideogram 4.6（11/19）與 SenseNova-Loop-9B（11/17）；另補既有 GPT-Live-1.1／Genie 4 的 11/19 API 開放與 Hy4 權重狀態，不另計節點。共 296 個模型／版本節點、37 個品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-21.zh-TW.md)。

## 2026-11-22 自主資料增補

補收 Inkling 2 Mini、Tencent WeMM-Video 四款全模態理解模型及 WeVisForensics、Meituan LongCat-Video-Avatar 1.6；另補 Inkling 2 Small 的 11/12 權重發布。共 303 個模型／版本節點、37 個品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-22.zh-TW.md)。

## 2026-11-23 自主資料增補

補收 Mind Lab Macaron-V1.1、Baseten bison-1／groundhog-1 與 Reson8 Rumble-2／Rumble-2-Flash。模型首發、權重發布及區域 API 上架分開記錄，不把上架或開放權重另計為新模型。共 308 個模型／版本節點、40 個品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-23.zh-TW.md)。

## 2026-11-24 自主資料增補

收錄 GLM-5.4、LingSante 兩款、Tencent WePocketModel 兩款與 WeMM-Ecom 五款，並補入 Ling-3.2-flash、Ming 語音合成與 Sarvam-105B-1711。既有 GPT-6.2 Sol 補記 11/23 Chat 分頁推出，不另計版本。共 321 個模型／版本節點、41 個品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-24.zh-TW.md)。

## 2026-11-25 自主資料增補

新增騰訊 Hy-MT3 三款翻譯模型與商湯 SenseNova-U1.6 影像模型；既有 ERNIE 5.5 Flash Preview 補記 Apache 2.0 權重已開放，不另計節點。共 325 個模型／版本節點、41 個品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-25.zh-TW.md)。

## 2026-11-26 自主資料增補

收錄 MAGI-2 旗艦、8 月研究預覽與 Ternary Bonsai 2.5 27B，區分託管與權重開放。共 328 個模型／版本節點、43 個品牌、9 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-26.zh-TW.md)。

## 2026-11-27 自主資料增補

收錄阿里雲 decision-model，修正 Qwen4-Max-Preview 的退場時間及舊 ID 轉送。Agents & Tools 新增 Google Jules 歷程，並補記 Antigravity CLI 的個人版遷移。共 329 個模型／版本節點、43 個品牌、11 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-27.zh-TW.md)。

## 2026-11-28 自主資料增補

補收 Niji 8（11/24，網頁與 Discord）與 Ming-Image-0.2-Design（11/26 原廠公告，MIT 權重）。另行預告的 0.2 Design-Layer 不計入。共 331 個模型／版本節點、44 個品牌、11 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-28.zh-TW.md)。

## 2026-11-29 自主資料增補

新增 GigaChat 4 708B／37B、Nemotron-Labs-Image-30B-A3B 與 Ling-3.2-air；Hermes Agent、OpenClaw 的版本里程碑另列於 Agents & Tools。共 335 個模型／版本節點、45 品牌、11 張工具卡。[本批查核](docs/UPDATE_2026-11-29.zh-TW.md)。

## 2026-11-30 自主資料增補

補收 MemT-1.0 Nano、Flash、Pro 三款原生記憶模型，記錄首發日期與各自授權。共 338 個模型／版本節點、46 個品牌、11 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-11-30.zh-TW.md)。

## 2026-12-01 自主資料增補

補收 NVIDIA Nemotron 3.5 的 Parse、Embed 1B／8B、Rerank 1B／8B，區分權重發布與系列公告。共 343 個模型／版本節點、46 品牌、11 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-12-01.zh-TW.md)。

## 2026-12-02 自主資料增補

補收 IBM Granite 文件系列四款、Mistral Clipstral、Ai2 Olmicro 五款 Base。共 353 個模型／版本節點、47 個品牌、11 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-12-02.zh-TW.md)。

## 2026-12-03 自主資料增補

補收 12/1 發布的 Amazon Ergo-1.0，區分 Bedrock 提供與 Amazon 自有授權的可下載權重。Agents & Tools 新增 Kiro Crew 工具卡，既有 dots 卡補 12/2 全球開放。共 354 個模型／版本節點、47 個品牌、12 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-12-03.zh-TW.md)。


## 2026-12-04 自主資料增補

新增 Gemini 4 Live／Live Translate、StepFun Step 5 正式版與 Upstage Solar Mini 4.5；補 Argon 12/15 預定轉送及 Antigravity 語音里程碑。共 358 個模型／版本節點、49 品牌、12 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-12-04.zh-TW.md)。

## 2026-12-04 產品與目錄補錄

新增 GitHub Copilot、Microsoft Copilot、豆包 App，以及 6 筆豆包／Seed 歷史模型。網站分成 [模型史](./index.html)、[Agents & Tools](./agents.html)、[Skills](./skills.html)、[產業 SaaS](./saas.html)。新目錄首批提供 10 筆規格／平台／技能來源與個別技能，以及 8 類 11 筆產業工作工具；不當作市占排名或全市場清單。

## 2026-12-05 自主資料增補

新增 MiniMax M4 及 Ai2 的 Molmo 3、MolmoWeb 2、DR Tulu 2；區分託管存取、已開放權重與未發布權重。共 371 個模型／版本節點、49 個品牌、15 張 Agent／工具卡。詳見 [本批查核](docs/UPDATE_2026-12-05.zh-TW.md)。

## 2026-12-06 自主資料增補

收錄 Qwen4-35B-A3B 與 SOV-Omni-1-Mini 的開放權重；既有 GitHub Copilot 卡補 Fusion，產業 SaaS 加入 pCloud MCP。模型共 373 個節點、49 品牌，Agent／工具卡維持 15 張，產業 SaaS 共 12 筆。詳見[本批查核](docs/UPDATE_2026-12-06.zh-TW.md)。

## 2026-12-07 模型說明與工具入口修正

補正 Qwen 參數口徑、Salesforce 語音輸入限制及 Microsoft Copilot 入口；補註 Unity CLI MCP 並修正 SaaS 靜態計數。模型與卡片數不變。詳見[本批查核](docs/UPDATE_2026-12-07.zh-TW.md)。

## 2026-12-08 自主資料增補

補收 Google 醫療支線 MedGemma 2 兩款，以及先前已發布的 Qwen3.5 小型系列四款、Gemma 4 12B。共 380 個模型／版本節點、49 品牌，工具和目錄不變。詳見[本批查核](docs/UPDATE_2026-12-08.zh-TW.md)。

## 2026-12-08 第二批：開放權重模型家族補錄

依原廠發布日補 61 個歷史節點：Alibaba 22、Google 16、Meta 9、DeepSeek 7、Mistral AI 4、Microsoft 3。共 441 個模型／版本及系列里程碑、49 品牌；原有系列紀錄保留，不是 441 套不同權重。詳見[本批查核](docs/UPDATE_2026-12-08-bulk.zh-TW.md)。

## 2026-12-08 專用模型補錄

補收 Qwen 的 Coder／VL 與 Mistral 的 Devstral、Codestral、Pixtral、Voxtral，共新增 37 筆；共 478 個時間軸節點、49 品牌。詳見[本批發布來源與例外](docs/UPDATE_2026-12-08-specialists.zh-TW.md)。

## 2026-12-08 目錄介面

Agents & Tools、Skills、產業 SaaS、模型評測共用 `assets/catalog.css` 與 `assets/catalog.js`。條目標籤可點選，與關鍵字及分類取交集；選取條件保留於網址。模型時間軸不使用這套目錄篩選，維持原本操作及分享連結。

### GitHub 熱門專案

`python3 scripts/update-github-trends.py` 每個台灣日期最多產生一筆 GitHub Search 星數快照，保留最近 35 天的基線。查詢不完整或失敗不覆蓋既有榜單。更新只需提交 `data/github-trends.json` 給 GitHub Pages；前端不需要 GitHub Token 或資料庫。近七天榜只比較台灣日期相隔七天且兩次都收錄的專案。

## 2026-12-09 自主資料增補

補收 Nano Banana 3、Muse Ember 1.1、Cohere Transcribe 2／Nano、HappyWan／Prime。共 484 個時間軸節點、49 品牌。不將產品整合或美國端點另計為模型。詳見[原廠發布與存取範圍](docs/UPDATE_2026-12-09.zh-TW.md)。

## 2026-12-11 語音轉寫與工具增補

補收 Google 與 Tether 共四款轉寫模型；Muse 台灣上線補入既有工具卡，不計入模型數。目前 490 個模型／版本節點、50 品牌。詳見[本批查核](docs/UPDATE_2026-12-11.zh-TW.md)。

## 2026-12-11 GPT-6.3 Astra

補收 OpenAI GPT-6.3 Astra；影片、音訊及 Persistent mode 不另列模型。共 491 個模型／版本節點、50 品牌。[OpenAI 發布公告](https://openai.com/index/introducing-gpt-6-3-astra/)。

## 2026-12-13 原廠模型補錄

補收 Inkling 2 Mini Base、AssemblyAI-TTS-1.1、FLUX 3.1 Image／Video。官方時間軸共 495 個模型／版本節點、52 品牌；社群模型仍獨立。各節點日期為原廠發布日，不是本次收錄日。

## 2026-12-14 多模態與語音模型補錄

補收 Kakao Kanana-2-o-1.3b、AssemblyAI-TTS-1 與 STT-3.7 三款轉寫模型。共 500 個官方時間軸節點、52 品牌，社群模型不列入。使用原廠發布日期，TTS-1 另註 changelog 的 GA 日期。

## 2026-12-15 DeepSeek 修訂與 ChatGPT 產品整合

補收原廠 12/14 發布的 DeepSeek-V4.1-Flash-1214，沿用既有 API 名稱並提供 MIT 權重。Chat 與 Work 的整合另記於工具目錄，不計入模型。模型時間軸共 501 筆、52 品牌；本輪不代表全史重驗。

## 2026-12-16 影片與決策模型增補

補收 12/15 正式發布的 PixVerse V7，以及 12/11 在 Workers AI 推出的 Cloudflare Clef 2。前者是影片模型，後者是多模態決策模型，並提供 Apache-2.0 權重。時間軸共 503 筆、54 品牌；本次僅查核這兩筆。

## 2026-12-17 即時語音、音樂與決策模型

增補 Gemini Live 1／Live Duplex 1（12/16），以及 Gemini Decision 2、Lyria 4、Nemotron 3.5 Decision 8B（12/15）。既有 Gemini 4 Argon 補記 12/15 退場，不新增版本。共 508 筆、54 品牌；本批局部查核。

## 2026-12-18 騰訊 3D 與影像模型補錄

補收 Hy3D 3.6（11/30）、Hy3D 3.6 flash（12/15）與 Hy Image 3.5 正式版（官方部落格 12/16，另有 12/17 社群公告）。新增 3D 資產生成能力篩選；官方模型時間軸共 511 筆、54 品牌，不包含產品功能與社群模型。僅查核本批。

## 2026-12-19 即時語音與低模補錄

依 OpenAI 12/18 公告收錄 GPT-Live-1.2 與 Quip；依騰訊 TokenHub 上架日補收 Hy3D PolyGen 3.0（11/27）及 Flash（12/02），Image／Mesh 依標準版及速度版各合一筆。時間軸共 515 筆、54 品牌。產品功能頁另更新 ChatGPT Voice、Gemini Live，維持 22 張卡，不另計入模型；僅查核本批。


## 2026-12-20：模型與產品目錄

- 新增 5 筆：Muse Image 2、Muse Video 2、Mistral 5 Nano、Mistral 5 Flash、Gemini Helium；合計 520 筆、54 品牌。採原廠發布日，不代表全史重驗。
- 更新既有 Skydive 功能卡的 Windows 支援與節慶試用，另將 Perplexity for Engineering 收入 Agents & Tools，不計入模型。

## 2026-12-21：影片、3D 與世界模型補錄

補收 14 筆（ByteDance、ShengShu、Meshy、Tripo、Hyper3D），時間軸共 541 筆、59 品牌。Tripo 首發僅能確認到月，保留月份精度；同一模型的功能和開放管道不重複列入。

## 2026-12-22：Claude 5.6、GPT-Ada 與音樂／音效

新增 13 個節點，計 554 筆、61 個品牌。Claude Opus／Sonnet 5.6 與 GPT-Ada 採原廠 12/21 發布日，Ada 限受邀企業。補收 Suno v6／v6.1 系列、Stable Audio 3.0 系列、ElevenLabs SFX v3；音效與語音分開。既有歷史與產品卡不變，本次僅查核新增條目。

## 2026-12-23：Kimi Flash、語音及產品功能

新增 Kimi K3.2 Flash（原廠研究索引 12/22，Code 更新紀錄另標 12/21）及 Eleven v4／Turbo 歷史補錄（9/28 官方 API 日誌）。時間軸共 557 筆、61 品牌；API 與權重預告不視為已開放。產品功能頁修正 Claude Computer Use 的桌面與 CLI 範圍，另增 3D Builds beta，合計 23 張功能卡；產品不列入模型，共用版型維持。本次只查核上述條目。

## 2026-12-24：地端模型與 AI 協作功能補錄

新增三張產品功能卡：Claude Projects 跨專案訊息（12/22 beta）、Kimi Code Tower（8/27 實驗功能）、OpenAI Developers／API 額度（10/28 福利公告）。保留各功能存取與權限限制，非跨品牌帳號互通或 Codex 額度重置。功能頁由 23 增至 26 筆（8 個品牌標籤）；另新增 Muse Glimmer 兩版、NVIDIA Nemotron Labs Cascade-3／Dory2.0 及 Prime Intellect INTELLECT-4，均有原廠權重資料；依原廠發布日收錄。模型時間軸共 562 筆、62 品牌。詳見 [本批查核](docs/UPDATE_2026-12-24.zh-TW.md)。


## 2026-12-25：醫療嵌入、即時語音與模組化模型補錄

補收 12/17 原廠發布的 EmbeddingGemma for Biomedicine、Muse Realtime Voice（開發者 API）及 Granite Switch 4.2 8B Preview。區分受使用條款限制的開放權重、託管語音 API 與權重預覽。時間軸共 565 筆、62 品牌，產品功能維持 26 筆；本次僅查核新增條目。詳見 [本批查核](docs/UPDATE_2026-12-25.zh-TW.md)。


## 2026-12-26：混元新版本、銷售專用模型與 Muse 協作

新增 12/24 騰訊 Hy4.1 flash（開放權重，INT4 不另計）及原廠研究文章 12/22 的 ACT-1（12/24 新聞稿，獨立推論普遍可用仍待後續）。Meta Muse 既有 Agent 卡補 12/21 Muse Network 及共享 Spaces 事件。時間軸共 567 筆、63 品牌；產品功能維持 26 筆，Agent 卡維持 17 筆。本次僅查核這些增補。詳見 [本批查核](docs/UPDATE_2026-12-26.zh-TW.md)。


## 2026-12-27：百靈與具身智慧模型補錄

新增 Ling-3.3-flash（12/26 原廠上線、MIT 權重）及 LightManip-0（12/24 具身操作 API 早期測試）。既有 Ling-3.2-flash 補已確認的 MIT FP8 權重，保留 11/5 首發日。共 569 筆、64 品牌；產品功能 26 筆、Agent 卡 17 筆不變。本次只查核上述資料。詳見 [本批查核](docs/UPDATE_2026-12-27.zh-TW.md)。

## 2026-12-28：音樂、端側視覺及三維世界模型補錄

新增 HappyShrimp 2.0（12/25 阿里雲北京 API）、QVAC VisionPsy2-850M／490M（12/3 原廠公告及開放權重）與 Hy World 3（12/21 技術報告研究里程碑）。既有 Kimi K3.2 Flash 補記 12/25 OpenRouter 上架，不重複計數。共 573 筆、64 品牌；產品功能 26 筆、Agent 卡 17 筆不變。本次只查核上述資料。詳見 [本批查核](docs/UPDATE_2026-12-28.zh-TW.md)。

## 2026-12-29：文件解析、互動世界、具身操作及權重狀態

新增 DT-OCR-1.0（12/21 首發、12/28 開放權重）、HappyOyster 1.5 Adventure（12/22 原廠 API）、Lento 1.0（12/23 原廠開放權重公告）；既有 GLM-5.4、MAGI-2、Duo-1.2 補記權重與授權條件，VisionPsy2-490M 補記多語言限制。共 576 筆、65 品牌；產品功能 26 筆、Agent 卡 17 筆不變。本次只查核上述資料。詳見 [本批查核](docs/UPDATE_2026-12-29.zh-TW.md)。

## 2026-12-30：影片、語音模型與 iOS 預覽

補收 Picsart Firegoat 1.0／Turbo（12/23）與 Zyphra ZONOS3-Mini（11/9）／Small（12/22）；Kimi K3.2 Flash 補 12/29 原廠 API 可用資訊，Ideogram 4.6 補 Layerize 端點。Codex Cloud iPhone／iPad 預覽另列產品功能。共 580 個模型／版本節點、67 品牌、27 張功能卡、17 張 Agent 卡。查核範圍限本批，詳見 [本批查核](docs/UPDATE_2026-12-30.zh-TW.md)。

## 2026-12-31：透明影像、語音及全雙工模型增補

新增 Qwen-Image-3.5 與 Qwen-Audio-4 四款 API（12/30）、MAGI-2.5（12/28）及 MiniCPM-o 5.5（12/23 API、12/29 權重）。共 587 個模型／版本節點、68 品牌；功能卡 27、Agent 卡 17 不變。僅核實本批，詳見 [查核與驗收](docs/UPDATE_2026-12-31.zh-TW.md)。

## 2027-01-01：開放權重與工具歷程補錄

新增 River-1-Base（12/31）、Agnes 3.1 Flash／Pro（12/31）、Xing4.1-Flash（12/30）、LLaDA3.0-Air-Preview（12/30）與 LLaDA3.0-Live（12/28）。既有 Seed-World 補 12/29 受邀企業預覽，Qwen-Image-3.5 補 API 參數互斥；另記 Antigravity 11/9 Knowledge Work 版面。不改原始發布日或重複計數。共 593 個模型／版本節點、71 品牌，功能卡 27、Agent 卡 17 不變。僅查核本批，詳見 [本批查核](docs/UPDATE_2027-01-01.zh-TW.md)。

## 2027-01-02：Neo 基礎模型與資安支線補錄

新增 Arcee Neo-Flash-Base／Neo-Lite-Base（1/1）及 GPT-6.2 Cyber（12/21）。Neo 為 OpenMDW-1.1 基礎權重，非後訓練聊天版本；Cyber 限核准客戶。共 596 個模型／版本節點、72 品牌，功能卡 27、Agent 卡 17 不變。非全量歷史重驗，詳見 [本批查核](docs/UPDATE_2027-01-02.zh-TW.md)。
