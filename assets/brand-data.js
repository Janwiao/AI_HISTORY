/* Name-based lanes for the brand view. These are display groups, not verified
   ancestry, upgrade paths, or capability claims. Unknown records are retained. */
(function (root) {
  'use strict';
  const OTHER = { id: 'other', label: '其他／未分類' };
  const rule = (id, label, pattern) => ({ id, label, pattern });
  const catalogs = new Map([
    ['Arcee AI', [rule('arcee-neo', 'Neo 基礎模型', /^Neo-(?:Flash|Lite)-Base$/i)]],
    ['River AI', [rule('river-base', 'River 基礎模型', /^River-\d+-Base$/i)]],
    ['Agnes AI', [rule('agnes', 'Agnes 多模態', /^Agnes \d+(?:\.\d+)*(?: Flash| Pro)$/i)]],
    ['China Telecom', [rule('xing', 'Xing 星辰', /^Xing\d+(?:\.\d+)*(?:-Flash)?$/i)]],
    ['OpenBMB', [rule('minicpm-o', 'MiniCPM-o 全模態', /^MiniCPM-o \d+(?:\.\d+)*$/i)]],
    ['Zyphra', [rule('zonos3', 'ZONOS3 語音', /^ZONOS3-(?:Mini|Small)$/i)]],
    ['Picsart', [rule('firegoat', 'Firegoat 影片', /^Firegoat \d+(?:\.\d+)*(?: Turbo)?$/i)]],
    ['Suno', [rule('suno-music', 'Suno 音樂生成', /^Suno v\d+(?:\.\d+)*(?:-wild|-mini)?$/i)]],
    ['Stability AI', [rule('stable-audio', 'Stable Audio', /^Stable Audio 3\.0 (?:Small-Music|Small SFX|Medium|Large)$/i)]],
    ['Kling AI', [
      rule('kling-video-omni', '可靈影片 Omni', /^Kling Video \d+(?:\.\d+)* Omni$/i),
      rule('kling-video-flash', '可靈影片 Flash', /^Kling \d+(?:\.\d+)* Flash$/i),
      rule('kling-video', '可靈影片', /^Kling (?:Video )?\d+(?:\.\d+)*(?: Preview)?$/i),
      rule('kling-image', '可靈圖片', /^Kling Image \d+(?:\.\d+)*$/i)
    ]],
    ['PixVerse', [rule('pixverse-video', 'PixVerse 影片', /^PixVerse V\d+(?:\.\d+)*$/i)]],
    ['Cloudflare', [rule('clef-decision', 'Clef 決策模型', /^Clef(?: \d+|-flash)?$/i)]],
    ['MemTensor', [rule('memt', 'MemT 原生記憶', /^MemT-\d+(?:\.\d+)*-(?:Nano|Flash|Pro)$/i)]],
    ['Sber', [rule('gigachat', 'GigaChat', /^GigaChat\d+-\d+B-A\d+B$/i)]],
    ['Mind Lab', [rule('macaron', 'Macaron', /^Macaron-V\d+(?:\.\d+)*$/i)]],
    ['Baseten', [rule('baseten-decision', 'Base Labs 決策模型', /^(?:bison|groundhog)-\d+$/i)]],
    ['Black Forest Labs', [rule('flux-image', 'FLUX 影像', /^FLUX 3\.1 Image$/i), rule('flux-video', 'FLUX 影片', /^FLUX 3\.1 Video$/i)]],
    ['AssemblyAI', [rule('assemblyai-tts', 'AssemblyAI 語音合成', /^AssemblyAI-TTS-\d+(?:\.\d+)*$/i), rule('assemblyai-stt', 'AssemblyAI 語音轉寫', /^AssemblyAI-STT-\d+(?:\.\d+)*(?:-Realtime(?:-Agent)?)?$/i)]],
    ['Tether', [rule('visionpsy', 'QVAC 視覺語言', /^VisionPsy2-(?:490|850)M$/i), rule('transcribepsy', 'QVAC 語音轉寫', /^TranscribePsy2-(?:0\.6B|250M-EU-sub)$/i)]],
    ['Reson8', [rule('rumble', 'Rumble 語音轉寫', /^Rumble-\d+(?:-Flash)?$/i)]],
    ['Shanghai AI Lab', [rule('sage-science', 'Sage 科學研究支線', /^Sage-S\d+(?:\.\d+)*-Flash$/i)]],
    ['OVHcloud', [rule('olala', 'Olala', /^Olala-v\d+\.\d+-(?:mini-\d+A\d+B|translate|summarize)$/i)]],
    ['Huawei', [rule('openpangu', 'openPangu', /^openPangu-\d+(?:\.\d+)*(?:-Pro|-Flash)?$/i)]],
    ['Ai2', [
      rule('olmicro', 'Olmicro 基礎模型', /^Olmicro \d+(?:\.\d+)?[MB] Base$/i),
      rule('molmo', 'Molmo 視覺語言', /^Molmo 3 (?:4|8)B$/i),
      rule('molmoweb', 'MolmoWeb 視覺瀏覽', /^MolmoWeb 2 (?:4|9|27)B$/i),
      rule('dr-tulu', 'DR Tulu 深度研究', /^DR Tulu 2 4B$/i),
    ]],
    ['IBM', [rule('granite-switch', 'Granite Switch 模組化模型', /^Granite Switch \d+(?:\.\d+)* \d+B(?: Preview)?$/i), rule('granite-docling', 'Granite Docling 文件解析', /^Granite Docling V\d+ \d+[MB]$/i), rule('granite-vision', 'Granite Vision 文件視覺', /^Granite Vision \d+(?:\.\d+)* \d+B$/i), rule('granite-embedding-vision', 'Granite Embedding Vision', /^Granite Embedding \d+M Vision R\d+$/i), rule('granite-llmon', 'Granite LLMON 實驗支線', /^Granite-4\.1-\d+B-LLMON-preview$/i)]],
    ['InclusionAI', [rule('llada-live', 'LLaDA 語音互動', /^LLaDA\d+(?:\.\d+)*-Live$/i), rule('llada', 'LLaDA 擴散語言模型', /^LLaDA\d+(?:\.\d+)*-Air-Preview$/i), rule('dt-ocr', 'DT-OCR 文件解析', /^DT-OCR-/i), rule('duo', 'Duo 視聽互動', /^Duo-\d+\.\d+$/i), rule('lingsante', 'LingSante 醫療健康', /^LingSante-/i), rule('ant-ling', 'Ling 多模態', /^Ling-/i), rule('ming-image-design', 'Ming 視覺設計', /^Ming-Image-\d+(?:\.\d+)*-Design(?:-Layer)?$/i), rule('ming-tts', 'Ming 語音合成', /^Ming-.*-tts-/i)]],
    ['Sarvam AI', [rule('sarvam', 'Sarvam', /^Sarvam-/i)]],
    ['Salesforce', [rule('sov-omni', 'SOV 語音理解', /^SOV-Omni-\d+-Mini$/i), rule('sov-transcribe', 'SOV 語音轉寫', /^SOV-Transcribe-\d+$/i)]],
    ['ElevenLabs', [rule('eleven-tts', 'Eleven 語音合成', /^Eleven v\d+(?: Turbo)?$/i), rule('eleven-sfx', 'ElevenLabs 音效生成', /^ElevenLabs SFX v\d+$/i), rule('scribe', 'Scribe 語音轉寫', /^Scribe v\d+(?:\.\d+)*(?: Live)?$/i)]],
    ['RadixArk', [rule('daisyrose', 'DaisyRose 後訓練支線', /^DaisyRose-\d+B$/i)]],
    ['Nous Research', [rule('arete', 'Arete 後訓練支線', /^Arete-\d+B$/i)]],
    ['humans&', [rule('ampersand', 'Ampersand 協作模型', /^Ampersand v\d+(?:\.\d+)*$/i)]],
    ['Ricursive Intelligence', [rule('ripple', 'Ripple', /^Ripple-\d+B Preview$/i)]],
    ['Kakao', [rule('kanana-decide', 'Kanana 決策支線', /^Kanana-\d+-v-decide$/i), rule('kanana-omni', 'Kanana 全模態', /^Kanana-\d+-o-\d+(?:\.\d+)?B$/i)]],
    ['Midjourney', [rule('niji', 'Niji 動漫影像', /^Niji \d+(?:\.\d+)*$/i)]],
    ['Ideogram', [rule('ideogram-image', 'Ideogram 影像', /^Ideogram \d+(?:\.\d+)*$/i)]],
    ['SenseTime', [rule('sensenova-u', 'SenseNova U 影像', /^SenseNova-U\d+(?:\.\d+)*-\d+B-MoT$/i), rule('sensenova-loop', 'SenseNova Loop', /^SenseNova-Loop-\d+B(?:-Preview)?$/i), rule('sensenova', 'SenseNova', /^SenseNova \d+(?:\.\d+)*(?: Flash)?$/i)]],
    ['Thinking Machines Lab', [rule('inkling', 'Inkling', /^Inkling(?: \d+)?(?:[- ](?:Small|Mini(?: Base)?))?$/i)]],
    ['Tencent', [rule('hy-world', 'Hy World 世界模型', /^Hy World \d+(?:\.\d+)*$/i), rule('hy-3d', 'Hy3D 三維資產', /^Hy3D (?:PolyGen (?:Flash )?)?\d+(?:\.\d+)*(?: flash)?$/i), rule('hy-image', 'Hy Image 影像', /^Hy Image \d+(?:\.\d+)*$/i), rule('hy-mt', '混元翻譯 Hy-MT', /^Hy-MT\d+(?:\.\d+)*-(?:1\.8B|7B|30B-A3B)$/i), rule('wepocket', 'WePocket 端側多模態', /^WePocketModel\d+\.\d+-[24]B$/i), rule('wemm-ecom', 'WeMM 電商理解', /^WeMM-Ecom-(?:0\.8B|2B|4B|9B|35B-A3B)$/i), rule('wemm-video', 'WeMM 影片理解', /^WeMM-Video-(?:2B|4B|9B|35B-A3B)$/i), rule('wevis-forensics', 'WeVis 影片鑑識', /^WeVisForensics$/i), rule('tencent-hy', 'Hy', /^Hy\d+(?:\.\d+)*(?: Preview| Flash)?$/i)]],
    ['Meituan', [rule('longcat-avatar', 'LongCat 數位人影片', /^LongCat-Video-Avatar \d+(?:\.\d+)*$/i), rule('longcat', 'LongCat', /^LongCat-\d+(?:\.\d+)*(?:-Preview)?$/i)]],
    ['OpenAI', [
      rule('gpt-ada', 'GPT Ada 邀請預覽', /^GPT-Ada$/i),
      rule('gpt-cyber', 'GPT Cyber 資安支線', /^GPT-\d+(?:\.\d+)* Cyber$/i),
      rule('gpt-rosalind', 'GPT Rosalind 研究支線', /^GPT-\d+(?:\.\d+)* Rosalind Research$/i),
      rule('gpt', 'GPT', /^GPT-\d+(?:\.\d+)*(?:o)?(?: (?:Turbo|mini|nano|Instant))?$/i),
      rule('o1', 'o1', /^o1(?:[- ](?:mini|preview|pro))?$/i),
      rule('o3', 'o3', /^o3(?:[- ](?:mini|preview|pro))?$/i),
      rule('o4', 'o4', /^o4(?:[- ](?:mini|preview|pro))?$/i),
      rule('codex', 'Codex 模型', /^(?:GPT-\d+(?:\.\d+)*-Codex(?:-[a-z\d]+)*|codex-mini(?:-latest)?)$/i),
      rule('gpt-sol', 'GPT Sol', /^GPT-\d+(?:\.\d+)* Sol(?: Preview)?$/i),
      rule('gpt-luna', 'GPT Luna', /^GPT-\d+(?:\.\d+)* Luna(?: Preview| \(October 29\))?$/i),
      rule('gpt-terra', 'GPT Terra', /^GPT-\d+(?:\.\d+)* Terra(?: Preview)?$/i),
      rule('gpt-astra', 'GPT Astra', /^GPT-\d+(?:\.\d+)* Astra(?: Preview)?$/i),
      rule('gpt-live', 'GPT-Live', /^GPT-Live-\d+(?:\.\d+)*(?:[- ][a-z\d]+)*$/i),
      rule('openai-image', '影像模型', /^(?:GPT-Image-\d+(?:\.\d+)*(?:[- ][a-z\d]+)*|DALL[·-]E[- ]\d+)$/i),
      rule('openai-voice', '語音模型', /^(?:whisper-\d+|tts-\d+(?:-hd)?|GPT-(?:Realtime|Audio)(?:[- ][a-z\d.]+)*|GPT-\d+(?:\.\d+)*o-(?:audio|realtime|transcribe|tts)(?:[- ][a-z\d]+)*)$/i),
      rule('openai-embedding', 'Embedding 模型', /^text-embedding-[a-z\d-]+$/i)
    ]],
    ['Anthropic', [
      rule('claude-opus', 'Claude Opus', /^Claude (?:\d+(?:\.\d+)* )?Opus(?: \d+(?:\.\d+)*)?(?: \(New\))?$/i),
      rule('claude-sonnet', 'Claude Sonnet', /^Claude (?:\d+(?:\.\d+)* )?Sonnet(?: \d+(?:\.\d+)*)?(?: \(New\))?$/i),
      rule('claude-haiku', 'Claude Haiku', /^Claude (?:\d+(?:\.\d+)* )?Haiku(?: \d+(?:\.\d+)*)?(?: \(New\))?$/i),
      rule('claude-fable', 'Claude Fable', /^Claude Fable \d+(?:\.\d+)*$/i),
      rule('claude-mythos', 'Claude Mythos', /^Claude Mythos \d+(?:\.\d+)*$/i)
    ]],
    ['Google', [
      rule('nano-banana', 'Nano Banana 影像', /^Nano Banana \d+(?:\.\d+)*(?: Pro)?$/i),
      rule('gemini-transcribe', 'Gemini 語音轉寫', /^Gemini Transcribe(?: Live)? \d+(?:\.\d+)*$/i),
      rule('gemini-decision', 'Gemini Decision 決策支線', /^Gemini Decision \d+(?:\.\d+)*$/i),
      rule('gemini-omni', 'Gemini Omni 影片支線', /^Gemini Omni(?: \d+(?:\.\d+)*)? Flash$/i),
      rule('genie', 'Genie 世界模型', /^Genie \d+(?:\.\d+)*$/i),
      rule('lyria', 'Lyria 音樂生成', /^Lyria \d+(?:\.\d+)*$/i),
      rule('gemini-tts', 'Gemini TTS', /^Gemini \d+(?:\.\d+)* Flash(?:-Lite)? TTS$/i),
      rule('gemini-live', 'Gemini Live', /^Gemini (?:\d+(?:\.\d+)* Live(?: with Live Avatar| Translate)?|Live(?: Duplex)? \d+(?:\.\d+)*)$/i),
      rule('gemini', 'Gemini', /^Gemini (?:\d+(?:\.\d+)*(?: [a-z\d-]+)*|Omni Flash|Helium)$/i),
      rule('embedding-gemma', 'EmbeddingGemma', /^EmbeddingGemma (?:\d+(?:\.\d+)*|for Biomedicine)$/i),
      rule('translate-gemma', 'TranslateGemma', /^TranslateGemma \d+B$/i),
      rule('medgemma', 'MedGemma', /^MedGemma \d+(?:\.\d+)*(?: [a-z\d-]+)*$/i),
      rule('gemma', 'Gemma', /^Gemma \d+(?:\.\d+)*n?(?: [a-z\d-]+)*$/i),
      rule('google-image', 'Imagen', /^Imagen \d+(?:\.\d+)*(?: [a-z\d-]+)*$/i)
    ]],
    ['xAI', [rule('grok-voice', 'Grok Voice', /^Grok Voice \d+(?:\.\d+)*$/i), rule('grok', 'Grok', /^Grok(?:[- ]\d+(?:\.\d+)*V?(?: [a-z\d ()-]+)*| Beta)$/i)]],
    ['DeepSeek', [
      rule('deepseek-coder', 'DeepSeek Coder', /^DeepSeek-Coder-V\d+(?:\.\d+)*(?:[- ][a-z\d]+)*$/i),
      rule('deepseek-r', 'DeepSeek R', /^DeepSeek-R\d+(?:\.\d+)*(?:[- ][a-z\d]+(?:\.[a-z\d]+)*)*$/i),
      rule('deepseek-v', 'DeepSeek V', /^DeepSeek-V\d+(?:\.\d+)*(?:[- ][a-z\d]+)*$/i)
    ]],
    ['Moonshot AI', [rule('kimi', 'Kimi', /^Kimi(?:[- ]K\d+(?:\.\d+)*(?: [a-z\d]+)*|-thinking-preview)$/i)]],
    ['Alibaba', [
      rule('happyoyster', 'HappyOyster 世界模型', /^HappyOyster /i),
      rule('happyshrimp', 'HappyShrimp 音樂生成', /^HappyShrimp \d+(?:\.\d+)*$/i),
      rule('happywan', 'HappyWan 影片', /^HappyWan(?: Prime)?$/i),
      rule('alibaba-decision', 'Alibaba 決策模型', /^decision-model(?:-preview)?$/i),
      rule('qwen-image', 'Qwen Image', /^Qwen-Image(?:[- ][a-z\d.]+)*$/i),
      rule('qwen-translation', 'Qwen 翻譯', /^Qwen\d+(?:\.\d+)*-LiveTranslate(?:[- ][a-z\d]+)*$/i),
      rule('qwen-audio', 'Qwen Audio 語音', /^Qwen-Audio-\d+(?:\.\d+)*-(?:ASR(?:-Streaming)?|TTS|Live)$/i),
      rule('qwen-voice', 'Qwen 語音', /^Qwen\d+(?:\.\d+)*-(?:TTS|ASR)(?:[- ][a-z\d.]+)*$/i),
      rule('qwen-rerank', 'Qwen Reranker', /^Qwen\d+(?:\.\d+)*-Reranker(?:[- ][a-z\d.]+)*$/i),
      rule('qwen-embedding', 'Qwen Embedding', /^Qwen\d+(?:\.\d+)*-Embedding(?:[- ][a-z\d.]+)*$/i),
      rule('qwen-coder', 'Qwen Coder', /^Qwen\d+(?:\.\d+)*-Coder(?:[- ][a-z\d.]+)*$/i),
      rule('qwen-omni', 'Qwen Omni', /^Qwen\d+(?:\.\d+)*-Omni(?:[- ][a-z\d]+)*$/i),
      rule('qwen-vl', 'Qwen VL', /^Qwen\d+(?:\.\d+)*-VL(?:[- ][a-z\d]+)*$/i),
      rule('qwq', 'QwQ', /^QwQ-\d+B(?:-Preview)?$/i),
      rule('qwen', 'Qwen', /^Qwen\d+(?:\.\d+)*(?:[- ][a-z\d.]+)*$/i)
    ]],
    ['Z.ai / Zhipu', [rule('glm-legal', 'GLM Legal', /^GLM-Legal$/i), rule('glm', 'GLM', /^GLM-\d+(?:\.\d+)*V?(?:[- ][a-z\d]+)*$/i)]],
    ['MiniMax', [rule('minimax-h', 'MiniMax H', /^MiniMax H\d+(?:\.\d+)*[- ]Image$/i), rule('minimax-m', 'MiniMax M', /^MiniMax M\d+(?:\.\d+)*$/i)]],
    ['Meta', [rule('muse-realtime-voice', 'Muse 即時語音', /^Muse Realtime Voice$/i), rule('muse-glimmer', 'Muse Glimmer 地端模型', /^Muse Glimmer (?:1\.5 )?30B$/i), rule('muse-image', 'Muse Image', /^Muse Image \d+(?:\.\d+)*$/i), rule('muse-video', 'Muse Video', /^Muse Video \d+(?:\.\d+)*$/i), rule('muse-ember', 'Muse Ember', /^Muse Ember(?: \d+(?:\.\d+)*)?$/i), rule('llama', 'Llama', /^Llama \d+(?:\.\d+)*(?: [a-z\d]+)*$/i)]],
    ['Mistral AI', [
      rule('mistral-5', 'Mistral 5', /^Mistral 5 (?:Nano|Flash)$/i),
      rule('clipstral', 'Clipstral 多模態向量檢索', /^Mistral Multimodal Embed \(Clipstral\)$/i),
      rule('devstral', 'Devstral 程式', /^Devstral(?: (?:Small|Medium))? \d+(?:\.\d+)*$/i),
      rule('pixtral', 'Pixtral 視覺', /^Pixtral (?:\d+B|Large)$/i),
      rule('voxtral', 'Voxtral 語音', /^Voxtral(?: [a-z\d.]+)+$/i),
      rule('codestral-embed', 'Codestral Embed 程式碼向量', /^Codestral Embed$/i),
      rule('codestral', 'Codestral 程式', /^Codestral (?:Mamba )?\d+B$/i),
      rule('ministral', 'Ministral', /^Ministral \d+(?:\.\d+)* \d+B$/i),
      rule('mistral', 'Mistral', /^Mistral (?:\d+B|Large|Medium|Small)(?: \d+(?:\.\d+)*)?(?: \(October 29\))?$/i),
      rule('mixtral', 'Mixtral', /^Mixtral \d+x\d+B$/i),
      rule('magistral', 'Magistral', /^Magistral(?: [a-z\d.]+)*$/i)
    ]],
    ['Cohere', [
      rule('cohere-transcribe', 'Cohere 語音轉寫', /^Cohere Transcribe \d+(?:\.\d+)*(?: Nano)?$/i),
      rule('cohere-rerank', 'Rerank', /^Rerank \d+(?:\.\d+)*(?: (?:Pro|Fast))?$/i),
      rule('cohere-translation', '翻譯模型', /^(?:Command A Translate|North Small Translate \d+(?:\.\d+)*)$/i),
      rule('cohere-embedding', 'Embed', /^Embed \d+(?:\.\d+)*(?: (?:Pro|Fast))?$/i),
      rule('command', 'Command', /^Command (?:R\+?|A\+?)(?: (?:Vision|Reasoning))?$/i),
      rule('north-code', 'North Code', /^North Mini Code$/i)
    ]],
    ['AI21 Labs', [rule('jamba', 'Jamba', /^Jamba(?:\d+)?(?:[- ][a-z\d.]+)*$/i)]],
    ['Perplexity', [rule('pplx-decider', 'Decider 決策模型', /^Decider(?: Flash)? v\d+(?:\.\d+)*$/i), rule('sonar', 'Sonar', /^Sonar(?: (?:Pro|API|Deep|Research|Reasoning))*$/i)]],
    ['Actively AI', [rule('act', 'ACT 銷售專用', /^ACT-\d+(?:\.\d+)*$/i)]],
    ['Striding AI', [rule('lento', 'Lento 具身操作', /^Lento \d+(?:\.\d+)*$/i)]],
    ['Light Origins', [rule('lightmanip', 'LightManip 具身操作', /^LightManip-\d+(?:\.\d+)*$/i)]],
    ['Prime Intellect', [rule('intellect', 'INTELLECT', /^INTELLECT-\d+(?:\.\d+)*$/i)]],
    ['NVIDIA', [rule('nemotron-labs-cascade', 'Nemotron Labs Cascade', /^Nemotron-Labs Cascade-/i), rule('nemotron-labs-dory', 'Nemotron Labs Dory', /^Nemotron-Labs Dory/i), rule('nemotron-decision', 'Nemotron Decision', /^Nemotron \d+(?:\.\d+)* Decision \d+B$/i), rule('nemotron-bolt', 'Nemotron Bolt', /^Nemotron-3\.5-Bolt-E2B$/i), rule('nemotron-parse', 'Nemotron 文件解析', /^Nemotron-3\.5-Parse$/i), rule('nemotron-embed', 'Nemotron Embed', /^Nemotron-3\.5-Embed-/i), rule('nemotron-rerank', 'Nemotron Rerank', /^Nemotron-3\.5-Rerank-/i), rule('nemotron-labs-image', 'Nemotron Labs 影像', /^Nemotron-Labs-Image-/i), rule('nemotron', 'Nemotron', /^(?:Llama Nemotron Reasoning Family|Llama-\d+(?:\.\d+)*-Nemotron-[a-z\d-]+|Nemotron \d+(?:\.\d+)*(?: [a-z\d]+)*)$/i)]],
    ['StepFun', [rule('step', 'Step', /^Step \d+(?:\.\d+)*(?: Preview)?$/i)]],
    ['Upstage', [rule('solar-mini', 'Solar Mini', /^Solar Mini \d+(?:\.\d+)*(?: Preview)?$/i)]],
    ['Amazon', [rule('nova', 'Amazon Nova', /^Amazon Nova (?:Micro \/ Lite \/ Pro|Premier)$/i), rule('ergo', 'Amazon Ergo', /^Amazon Ergo[- ]/i)]],
    ['Microsoft', [rule('mai-transcribe', 'MAI 語音轉寫', /^MAI Transcribe \d+(?:\.\d+)*$/i), rule('aion', 'Aion 端側模型', /^Aion-\d+(?:\.\d+)*-Instruct-\d+(?:\.\d+)*B$/i), rule('phi', 'Phi', /^Phi-\d+(?:\.\d+)*(?:-reasoning(?:-vision| \/ reasoning-plus)?|-mini-(?:instruct|reasoning)|-multimodal-instruct)?$/i),
      rule('mai-code', 'MAI Code', /^MAI Code \d+(?:\.\d+)*(?: Flash)?$/i),
      rule('mai-image', 'MAI Image 影像支線', /^MAI Image \d+(?:\.\d+)*(?: Flash)?$/i),
      rule('microsoft-decision', 'Microsoft Decision', /^Microsoft-Decision-\d+(?:\.\d+)*$/i)
    ]],
    ['Sand.ai', [rule('magi', 'MAGI 影片', /^MAGI-\d+(?:\.\d+)*(?: Preview)?$/i)]],
    ['PrismML', [rule('ternary-bonsai', 'Ternary Bonsai 本機模型', /^Ternary Bonsai \d+(?:\.\d+)* \d+B$/i)]],
    ['Liquid AI', [rule('liquid-decision', 'Liquid d 決策模型', /^d\d+(?:\.\d+)*(?:-ultra)?$/i)]],
    ['Baidu', [rule('ernie-flash', 'ERNIE Flash', /^ERNIE \d+(?:\.\d+)* Flash (?:Base|Preview)$/i), rule('ernie', 'ERNIE', /^ERNIE (?:\d+(?:\.\d+)*(?: Open-source Family)?|X\d+)$/i)]],
    ['Meshy', [rule('meshy-t3', 'Meshy T3 四邊面', /^Meshy T3 Preview$/i), rule('meshy-geometry', 'Meshy 網格', /^Meshy \d+(?:\.\d+)*$/i)]],
    ['Tripo', [rule('tripo-p', 'Tripo P 網格', /^Tripo P\d+(?:\.\d+)*$/i), rule('tripo-h', 'Tripo H 高模', /^Tripo H\d+(?:\.\d+)*(?: Preview)?$/i)]],
    ['Hyper3D', [rule('rodin', 'Rodin 3D', /^Rodin Gen-\d+(?:\.\d+)*$/i)]],
    ['ShengShu', [rule('vidu-avatar', 'Vidu 互動角色', /^Vidu S\d+ Avatar (?:Pro|Mini)$/i), rule('vidu-editing', 'Vidu 影片編輯', /^Vidu S\d+ Editing (?:Pro|Mini)$/i)]],
    ['ByteDance', [rule('seedance', 'Seedance 影片', /^Seedance \d+(?:\.\d+)*(?: Flash)?$/i), rule('seed3d', 'Seed3D 資產', /^Seed3D \d+(?:\.\d+)*$/i), rule('seed-world', 'Seed-World 世界模型', /^Seed-World \d+(?:\.\d+)*(?: Preview)?$/i), rule('seed-turbo', 'Seed turbo', /^Seed \d+(?:\.\d+)* turbo$/i), rule('seedream', 'Seedream 影像支線', /^Seedream \d+(?:\.\d+)*(?: Pro)?$/i), rule('seed', 'Seed／豆包', /^(?:Seed\d+(?:\.\d+)*(?:-VL)?|豆包通用模型 (?:Pro|Lite))$/i)]]
  ]);
  // Only explicit specialized categories may split an otherwise recognized name.
  // General, reasoning, coding, and multimodal tags never imply a family.
  const specialties = [
    rule('translation', '翻譯（依原始類別）', /翻譯|translation|translate/i),
    rule('embedding', 'Embedding（依原始類別）', /embedding|向量嵌入/i),
    rule('image', '影像（依原始類別）', /影像生成|影像編輯|圖像生成|圖像編輯|image generation|image editing/i),
    rule('voice', '語音（依原始類別）', /語音|音訊|text.to.speech|speech|audio/i)
  ];
  const specializedIds = new Set([
    'zonos3', 'firegoat', 'qwen-audio', 'minicpm-o',
    'granite-embedding-vision', 'muse-realtime-voice', 'clipstral', 'voxtral', 'codestral-embed', 'mai-image', 'microsoft-decision', 'liquid-decision', 'scribe', 'gemini-transcribe', 'transcribepsy', 'gemini-decision', 'embedding-gemma', 'kanana-decide', 'gpt-cyber', 'gemini-omni', 'genie', 'grok-voice', 'glm-legal', 'cohere-rerank', 'gpt-live', 'openai-image', 'openai-voice', 'openai-embedding', 'gemini-tts',
    'gemini-live', 'lyria', 'nemotron-decision', 'google-image', 'qwen-image', 'qwen-translation', 'qwen-voice',
    'qwen-embedding', 'qwen-rerank', 'translate-gemma', 'cohere-translation', 'cohere-embedding'
  ]);
  function resolve(row) {
    const rules = catalogs.get(row && row.vendor);
    if (!rules) return OTHER;
    const name = String(row.model || '').trim();
    const match = rules.find(item => item.pattern.test(name));
    if (!match) return OTHER;
    if (specializedIds.has(match.id)) return match;
    const specialty = specialties.find(item => item.pattern.test(String(row.category || '')));
    return specialty ? { id: `${match.id}-${specialty.id}`, label: specialty.label } : match;
  }
  function family(row) {
    const { id, label } = resolve(row);
    return { id, label };
  }
  function group(rows, vendor) {
    const lanes = new Map();
    // Copy before sorting; the caller's row objects and array remain untouched.
    const selected = rows.map((row, index) => ({ row, index }))
      .filter(item => vendor == null || item.row.vendor === vendor)
      .sort((a, b) => {
        const at = Number.isFinite(a.row.time) ? a.row.time : Infinity;
        const bt = Number.isFinite(b.row.time) ? b.row.time : Infinity;
        return (at === bt ? 0 : at - bt) || String(a.row.model || '').localeCompare(String(b.row.model || '')) || a.index - b.index;
      });
    for (const { row } of selected) {
      const descriptor = family(row);
      if (!lanes.has(descriptor.id)) lanes.set(descriptor.id, { ...descriptor, rows: [] });
      lanes.get(descriptor.id).rows.push(row);
    }
    const order = (catalogs.get(vendor) || []).flatMap(item => [item.id, ...specialties.map(specialty => `${item.id}-${specialty.id}`)]);
    const rank = id => id === OTHER.id ? Infinity : order.includes(id) ? order.indexOf(id) : order.length;
    return [...lanes.values()].sort((a, b) => {
      const ar = rank(a.id), br = rank(b.id);
      return ar === br ? 0 : ar - br;
    });
  }
  const api = { family, group };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.BrandEvolutionData = api;
})(typeof window !== 'undefined' ? window : globalThis);




