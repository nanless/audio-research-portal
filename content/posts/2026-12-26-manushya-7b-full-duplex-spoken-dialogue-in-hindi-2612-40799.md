---
title: "Manushya-7B: Full-Duplex Spoken Dialogue in Hindi"
date: 2026-12-26
draft: false
tags: [全双工语音交互, 数据集构建, 端到端语音对话大模型, 数据集]
categories: [论文速递]
description: "论文以说话人分离的 16,503.4 小时网页印地语对话为主要预训练来源，配合 149.8 小时原生双声道对话微调全双工 Moshi 模型，在同输入配对比中获得清晰的用户留轮优势，代价是网页抓取许可与分离伪影、服务电话质量证据偏弱且仍需原生数据与更大评测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40799"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "网页分离对话如何支撑印地语全双工语音模型"
paper_digest_original_title: "Manushya-7B: Full-Duplex Spoken Dialogue in Hindi"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40799v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40799v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40799v1.pdf"
paper_digest_version_manifest_sha256: "5a0312c1a844d0979954830f2bf4e4ee6a3db8d0b59255d01806f8c7ce902a7b"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"model_family","id":"model_family.speech-to-speech-llm","label":"端到端语音对话大模型"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "论文以说话人分离的 16,503.4 小时网页印地语对话为主要预训练来源，配合 149.8 小时原生双声道对话微调全双工 Moshi 模型，在同输入配对比中获得清晰的用户留轮优势，代价是网页抓取许可与分离伪影、服务电话质量证据偏弱且仍需原生数据与更大评测。"
paper_digest_reader_sections: [{"heading":"新语言全双工对话为何卡在原生双声道数据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把网页双人对话拆成逐声道词对齐语料","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结 Mimi 与两级 Transformer 的逐帧读写","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练如何塑造印地语全双工模型","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同输入对照下的留轮行为与服务电话质量","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"结论边界、统计代价与复现所需材料","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Lingo Research Group, IIT Gandhinagar"],"name":"Indrayudh Mandal"},{"affiliations":["Lingo Research Group, IIT Gandhinagar"],"name":"Vandan Raval"},{"affiliations":["Lingo Research Group, IIT Gandhinagar"],"name":"Mayank Singh"}]
paper_digest_abstract_sha256: "94d809e8f3117206ddf5e14b0abba949b09bf595ce1b99caebfcfacda2d99941"
paper_digest_sidecars: {"citation.bib":{"sha256":"cea3cc3baee97e61263de61e47577e671b95eb5e4e94e17235817683c99477c6","url":"/audio-research-portal/client/papers/2026-12-26/2612-40799/citation.bib"},"citation.json":{"sha256":"f1b79ddd7c5f3b150087a1604d362a3b30490ebe135110ea8d807586b3f976fc","url":"/audio-research-portal/client/papers/2026-12-26/2612-40799/citation.json"},"citation.ris":{"sha256":"49521f8b3ec4da235e25cfed565f97d11de667d8e7b478de4d37603850e1ec0c","url":"/audio-research-portal/client/papers/2026-12-26/2612-40799/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0f2c9869e09e8f42cc58bd3caf1c67a243b4a63fb8d5bd0941955f1acd9fd5d3","url":"/audio-research-portal/client/papers/2026-12-26/2612-40799/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ba0f71c4dd8ffaf6137ea3fae82f62a803568f9c147f2734c952b3bafde97f83"
paper_digest_api_reader_plan_sha256: "73b5df6bf9ab688d74cb5ef6052e9ad3af40b65de9654db95a07d14d12df9509"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b1414e75315646482e52b3db3d1a9503d129677e7da1c419e49efc9a303ca5f7"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "725c62a056dc5950be3d733978d33ab9768c446e469a321f7f866f2fe4b5e18f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c5c278382d4cd9fa87dc1af1fbcf48f60fca17341c8bd2e45bd2b7d8e3543dad"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "74da3389bf90225593a7debb06a07cb75834128f0e9a275a81262f04fe9c1e94"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 网页分离对话如何支撑印地语全双工语音模型

> 英文题目：*[Manushya-7B: Full-Duplex Spoken Dialogue in Hindi](https://arxiv.org/abs/2612.40799v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech) → [端到端语音对话大模型](/audio-research-portal/papers/?concept=model_family.speech-to-speech-llm)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.3/10 | 实验充分 6.2/10 | 清晰度 7.2/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Indrayudh Mandal：Lingo Research Group, IIT Gandhinagar
- Vandan Raval：Lingo Research Group, IIT Gandhinagar
- Mayank Singh：Lingo Research Group, IIT Gandhinagar

## 📌 核心摘要

**问题与瓶颈：** 全双工语音对话要求系统在持续接收用户语音的同时生成自己的语音，并让静默、短回应、重叠发言和换话轮成为逐帧决策；传统的“识别—文本模型—合成”级联需要先判断话轮结束，还会丢弃副语言线索并累加延迟。公开的印地语全双工模型 Human-1 使用约 26,000 小时原生双通道录音，论文因此考察能否把声源分离后的双人网页音频作为主力预训练来源。

**核心思路与方法架构：** 论文保留 Moshi 的双流架构和冻结的 Mimi 语音编解码器（把 24 kHz 波形编码为离散音频词元，也可解码回波形），将预训练数据换成限定为 Creative Commons 的印地语双人 YouTube 会话，并把文本词表改为 32,000 个 SentencePiece 子词，只随机重初始化与文本有关的嵌入层和输出层。筛选阶段从录音中部 80% 抽取 5 个 45 秒窗口，要求至少 60% 且至少 2 个窗口判定为印地语，再由语音活动检测（VAD）与说话人分离标注（diarization，只估计谁在何时说话，不分离波形）确认恰有 2 名活跃说话人。标注阶段用声源分离把会话拆成 24 kHz 双声道、每声道一人，逐声道识别后以 CTC 强制对齐取得词边界；训练时左声道是模型方、右声道是用户，100 秒窗口对应 1,250 个 80 毫秒帧，冻结的 Mimi 每帧为双方各给出 8 个残差向量量化码本，加上一路文本共 17 路词元流。Temporal Transformer 汇总上一帧 17 路嵌入形成上下文，Depth Transformer 在同一帧内依次预测文本词元和模型自己的 8 个音频码本，用户音频流始终作为输入，因此没有单独的话轮判定模块。上述流程得到 16,503.4 小时、477,387 个片段，另以 149.8 小时原生双通道 IndicVoices 会话微调；除冻结的 Mimi 外，预训练阶段语言模型参数全部训练，微调阶段对 Temporal Transformer 与 Depth Transformer 分设学习率，Mimi 在两个阶段均冻结。

**关键实验与核心代价：** 评测刺激取自说话人不重叠的 IndicVoices 微调留出集（61 个片段）、经带宽恢复且未用于 Manushya-7B 训练，并按 IndicFDB 与 Full-Duplex-Bench 规则挖掘和评分。双方同为 7.7B 参数的 Moshi 模型并共用冻结 Mimi，在同一 H200、bf16、同一流式评测框架、相同输入、解码设置和固定种子下，与最强可比基线公开的 Human-1 配对比较。按原文 Backchannel success (%) ↑ 指标，40 个配对样本中 Manushya-7B 为 95.0%，高于 Human-1 的 55.0%，精确 McNemar 检验 \(p = 0.00014\)。暂停处理仅 9 个样本，Manushya-7B 为 88.9%，Human-1 为 66.7%，差异不显著（\(p = 0.63\)）。脚本化服务通话中，同一自动转录与自动裁判在 204 个模型回合上判定 Manushya-7B 的强回复（评分 \(\geq 4\)）比例为 10.8%，略高于 Human-1 的 7.8%（\(p = 0.39\)），优势并未稳定扩展到任务应答质量。Manushya-7B 在这 204 个回合上的平均分为 1.74，略高于 Human-1 的 1.72，原文未报告该均值的检验。预训练加微调共耗约 600 H200 GPU 小时、75 小时墙钟时间，得到 15.3 GB 的 bf16 检查点，但除单步“快于实时”的文字说明外，没有给出实时因子（RTF，越低越好 ↓）或端到端延迟数值。

**适用边界与深读导览：** 结论限定于 Creative Commons 印地语双人会话、IndicVoices 的说话人不重叠留出样本以及规则化后向确认和暂停测试，尚未覆盖话轮衔接与用户打断，也没有人工核验自动裁判。论文把模型更耐受用户持续发言解释为双人结构筛选的作用，但 Manushya-7B 与 Human-1 同时存在数据总量、网页分离与原生录音、第二阶段数据和训练配方差异，不能把差异单独归因于筛选。深读时应重点核查分离伪影、文本层重初始化和加权损失对双流学习的影响，以及小样本、单随机种子和自动裁判对结论可推广性的限制。

## 🔗 开源与复现资源

- 第三方资源：<https://huggingface.co/LingoIITGN/Manushya-7B> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 新语言全双工对话为何卡在原生双声道数据

真实对话常在同一时刻包含听与说：听者用“哈”“好”“是” 一类很短的应答表示在听，说话人会在句中停顿并继续保持发言权，双方还可能在数百毫秒内同时说话或完成交接。把系统做成自动语音识别、文本语言模型、语音合成 3 段串接时，系统先判断轮次结束再回答，语音转成文字会丢失这些副语言线索，每一段还叠加延迟。全双工模型改为持续读入用户声道、逐帧生成自己的语音和文本，于是沉默、短应答、抢话都成为下一帧要预测的行为，轮次判断因此融入生成过程。

转到印地语，关键资源是每个说话人位于独立声道并带词级时间的双人对话。已有印地语全双工模型使用约 26,000 小时原生双声道录音；日语适配先用 69,000 小时网页音频做说话人分离标注，再用 344 小时原生立体声微调，其分离按说话人归属切分，重叠语音仍留在同一混合信号中。本文检验的问题是：以说话人分离后的网页双人对话作为主要预训练来源，再用少量原生双声道录音微调，模型能否在真实话轮中让用户更稳定地保有发言权，并在抢答与覆盖上更克制。

这条路线伴随清楚的代价：网页音频的许可、说话人来源和录音质量需要审查，音频分离可能留下伪影，自动转写与词时间对齐也可能出错。语料因此要经过“恰有 2 位活跃说话人、双方均占有实质词量、发言权经常易手” 的双人筛选，并用原生双声道微调补偿分离痕迹。下文依次说明数据如何形成、冻结 Mimi 与 2 级 Transformer 如何消费声道与词时间，以及同输入比较的证据强度与适用范围。

### 把网页双人对话拆成逐声道词对齐语料

每个训练样本要求 2 名说话人各占一个声道，而且两路都有带时间戳的转写；这样模型才能把“谁在何时说话” 与自身语音的词元对齐到音频帧。原文的抓取与标注分成筛选、标注两阶段；标题、标签和描述只作索引，语言、人数与会话性判断都依据波形。

#### 筛选双人印地语对话

候选素材来自 YouTube 上以知识共享许可发布的访谈、讨论和播客，用 yt-dlp 只取音轨。语言与说话人结构由 Nemotron 3 Nano Omni 判断：在录音中间 80% 的区间取 5 个 45 s 窗，避开片头与音乐；至少 60% 的窗且至少 2 个窗一致判为印地语时保留。Silero 语音活动检测器标出语音，音乐或静音占比高的录音在此丢弃；pyannote 的说话人分离标注再估计“谁在何时说话”、不同说话人数、各自语音份额、轮次变化频率与同时说话量。

双人筛选要求说话人分离标注与音频模型都认定恰有 2 名活跃说话人，2 人都占有有意义的语音份额，而且发言权有规律地易手；独白、讲座、多人座谈与只有短暂第二声的录音在此排除。经此得到 477,387 个片段、共 16,503.4 小时；片段时长中位数 36.8 s、均值 124.5 s，第 5 至第 95 百分位为 13.2–358.3 s。按最多 100 s 切窗后有 875,836 个训练窗。随机抽取 23,999 个片段测得 99.6% 两声道都有带时间词，语速中位数每分钟 190 词，第一声道词数份额中位数 0.48，片段中同时说话时长份额中位数 8.8%，总计约 162,000,000 个带时间词。

#### 逐声道分离、转写与词级时间

在这一阶段，DialogueSidon 把每个混合片段恢复成 2 个 24 kHz、16 位音频流，一名说话人占一个声道；同时说话在两声道都保留能量，正是模型学习插话与接管的输入。随后对每个声道分别运行 Indic-Transcribe，得到天城文转写，再以基于 IndicWav2Vec 的连接时序分类（CTC）强制对齐器放置每个词：与已知转写相容的维特比路径给出字符和词边界，两声道共享同一时间轴。对齐失败时，该片段退回 Whisper 时间戳；再失败则用插值估计并标为近似。

最终样本是一个 24 kHz 双声道 WAV 加同名 JSON 伴随文件：左声道 SPEAKER_MAIN 是训练时模型自身声流，右声道 SPEAKER_OTHER 是用户声流，词条保存为词、起止时间与说话人。这样两个声道的波形、词边界与角色标签能直接进入训练。下面流程图把筛选的上半段和标注的下半段并置：上方从左向右判断是否保留，随后箭头向下，再沿下方从右向左生成成品。

![原论文 Figure 2：The curation pipeline. The selection phase (top) keeps only two-speaker Hindi conversation; the…](/audio-research-portal/images/papers/2612.40799/figure-2-aff98223aaa43e1d.png)

*论文图 2：双人印地语对话网页音频的筛选、逐声道分离与词级时间标注流程（原论文 Figure 2）。*

上方 4 步先把网页录音压到“双人印地语会话” 这一条件，再交给下方的 DialogueSidon 分离；下方从右向左依次完成逐声道转写、CTC 强制对齐，最后写出双声道片段与词级时间伴随文件。箭头方向标明处理顺序，模型推理采用另一套方向；两条声道在分离后共享同一时间轴，后续每帧既读取用户音频流，又把模型自身语音的词写到正确帧。

#### 原生双声道微调集与带宽恢复

网页分离仍会留下伪影，所以第二阶段只用每个说话人原本就占独立声道的原生录音。来源是 IndicVoices 印地语中的对话场景，只保留角色扮演等 2 人会话、原生双声道且有词级时间戳的样本，读稿和独白在此排除，失败的标注也被丢弃，并按说话人不重叠划出留出集。IndicVoices 录音是 8 kHz 窄带，而 Mimi 要 24 kHz 输入；每个声道先重采样到 16 kHz，再由 Sidon v0.1（公开检查点修订 b3b02d8）恢复到 48 kHz，最后降到 24 kHz。训练、留出评测和行为评测刺激使用同一批恢复文件，使两个被测模型收到完全相同的音频。

为看清微调规模与留出比例，下面按训练集、说话人不重叠的留出集和总数列出对话型 IndicVoices 的片段数与小时数。留出集既用于选择检查点，也用于后续留轮行为评测；训练集参与梯度更新，留出集只做评估。表中数字保留原文精度。

| Split | Clips | Hours |
| --- | --- | --- |
| Train | 2,683 | 146.7 |
| Held out (speaker-disjoint) | 61 | 3.1 |
| Total | 2,744 | 149.8 |

三行合计为 2,744 个片段、149.8 小时，其中训练用 2,683 个片段、146.7 小时，说话人不重叠的留出集只有 61 个片段、3.1 小时。留出集适合检查过拟合和挑选检查点，跨说话人泛化仍要依靠更大的外部集合。表中保留原文的小时一位小数与片段整数，训练与留出的说话人严格不重叠。

### 冻结 Mimi 与两级 Transformer 的逐帧读写

#### 一秒波形如何变成帧与码本标记

模型沿用 Moshi 的基本分工：Mimi 编解码器保持冻结，把波形变成离散音频标记；语言模型部分约 7,700,000,000 个参数，由一个 32 层、宽度 4,096 的因果时间 Transformer 和一个 6 层深度 Transformer 组成。取一个声道的 1 s 输入作为具体样本：采样率为 24 kHz，因此有 24,000 个波形采样点。Mimi 每 80 ms 输出一帧，即帧率 12.5 Hz；1 s 名义对应 12.5 帧，按 960 ms 对齐正好 12 帧，而 100 s 训练窗正好是 1,250 帧。各音频码本的大小与取值个数属于原文未披露项；可确认的是相加后的帧向量宽度为 4,096。

每个 Mimi 帧在每条声道给出 \(Q = 8\) 个残差向量量化码本标记；第一码本由 WavLM 蒸馏而来，主要承载语音内容，其余 7 个码本补足声学细节。时间上每帧同时有用户声道的 8 个输入标记、模型自身声道的 8 个标记，再加 1 个模型自身文本标记，共 \(1 + 2Q = 17\) 条流。每个时间步把上一帧的 17 路嵌入相加，汇成一个宽度 4,096 的帧向量；这个相加就是原文的融合点。对 960 ms 的 12 个对齐帧，用户声道有 \(8 \times 12 = 96\) 个输入音频标记，模型要产生 96 个音频标记和 12 个文本位置；1 s 则按 12.5 帧的平均速率换算。

因果时间 Transformer 对 12 个对齐帧输出 \(12 \times 4,096\) 的上下文序列；随后深度 Transformer 在同一帧内以该上下文向量为条件，先预测文本词元，再逐个预测模型自身声道的 8 个音频码本标记。文本输出候选数是 32,000，音频码本大小在原文中留白；文本流只在该词起始的 80 ms 帧写入一个词元，其他帧用填充，因此前述词级时间戳直接决定文本监督位置。文本先行相当于原文所说的内部独白，而模型与用户的 16 路音频标记并行存在，使用户流始终作为输入，轮次检测或抢占模块因此省去。训练一个 100 s 窗时，时间维是 1,250 帧，每帧有 9 个被监督位置（1 文本加 8 音频），所以满长窗有 11,250 个监督位置，而每帧总输入流数仍是 17。

#### 损失权重与每个码本的作用

训练目标是教师强制的下一词元或下一码本标记预测，用户声道只进输入，不计算预测损失。设第 \(q\) 个音频码本的交叉熵为 \(\ell_q\)，首码本权重为 \(\alpha = 100\)，则总损失写成行内关系 \(L = L_{\text{text}} + L_{\text{audio}}\)，且 \(L_{\text{audio}} = (\alpha\ell_1 + \sum_{q=2}^{Q}\ell_q)/(\alpha + Q - 1)\)。这里 \(Q = 8\)，所以分母为 107，首码本项占音频分母的 \(100/107\)，其余 7 项各占 \(1/107\)。

这种配比让模型把更多权重放在 WavLM 蒸馏出的首码本上，再以其余码本恢复声音细节；若 8 个码本等权，7 项声学细节会压过首码本携带的语音内容。文本损失对填充位置使用相对权重 \(\lambda_{\mathrm{pad}} = 0.5\)，用来控制大量无新词帧对训练的支配程度。其余码本仍各占一项；放大首码本的作用是让语音内容优先，再由声学细节补足。

#### 训练方向与自回归采样的差别

训练时的前向计算是教师强制：每帧的真实文本和模型声道真实标记按时间顺序已知，时间 Transformer 只沿过去帧计算，深度 Transformer 在同一帧内先拿文本目标再逐个拿 8 个音频目标；误差回传到模型，冻结的 Mimi 保持原值，用户声道只作为输入。生成时没有真实未来标记：系统每 80 ms 读入最新用户音频帧，运行一次时间 Transformer，再让深度 Transformer 依次采样文本词元和 8 个自身音频码本，最后由 Mimi 解码成新语音帧；采样得到的帧又成为下一步的历史输入。

推理默认对音频使用温度 0.8、保留前 250 个候选，对文本使用温度 0.7、保留前 25 个候选；检查点为 bf16，大小 15.3 GB。分词器带字节回退，流式显示文本时要用增量 UTF-8 解码器，把字节标记拼成完整天城文字符再输出。原文对单 GPU 每步只给出“快于实时” 的判断；具体实时因子（RTF）、首段延迟（TTFA）与显存峰值属于复现时需要单独测量的项。

### 两阶段训练如何塑造印地语全双工模型

#### 印地语词表替换与预训练目标

公开 Moshi 的文本词表不覆盖天城文，因此印地语适配使用 32,000 词元的 SentencePiece 词表，并随机重置三处参数：时间 Transformer 的文本输入嵌入、文本输出投影，以及深度 Transformer 内部的文本嵌入。Transformer 块、16 个音频嵌入与深度 Transformer 其余部分从公开权重（moshiko，bf16）载入，Mimi 在两阶段都冻结。于是音频通路保留已训练表示，新语言与文字主要由重置的文本通路学习。

预训练在 16,503.4 小时分离网页语料上只跑一轮：875,836 个不超过 100 s 的窗按全局批 128 个（每张 GPU 16 个、8 张卡并行）组成 6,843 个优化步。每步最多覆盖 3.6 小时音频，但由于平均窗约 68 s，实际平均约 2.4 小时；按真实音频计监督约 6,700,000,000 个词元位置，若把每个窗都算满 1,250 帧会得到 9,850,000,000 个位置。优化器为 AdamW，\(\beta = (0.9, 0.95)\)、权重衰减 0.1、梯度裁剪 1.0，采用在最初 5% 的步数预热后下降的单周期学习率，峰值 \(3 \times 10^{-5}\)。

训练损失从第十步的 4.76 降到最后 500 步约 2.07，早期下降快，因为文本层从随机开始；在预训练语料之外的原生双声道印地语上，留出损失一路下降，到一轮结束时仍呈下降趋势。这一轨迹说明第一轮训练还有余量，继续增加印地语对话仍可能有用；留出损失终值在原文中留白。

#### 小规模原生微调与检查点选择

微调从预训练第 6,843 步继续，沿用前置工作按模块分学习率的做法：时间 Transformer 峰值学习率 \(2 \times 10^{-6}\)，深度 Transformer 为 \(4 \times 10^{-6}\)。全局批减到 64 个窗（每张 GPU 8 个），训练 1,000 步，最多监督 720,000,000 个词元位置，并每 100 步保存检查点、每 50 步测留出损失。

留出损失在第 50 步是 2.50，在第 350 至 450 步之间形成约 2.292 至 2.296 的宽谷，随后训练损失继续下降，而留出损失到第 1,000 步升到 2.33。原文在第 400 步选出检查点，其留出损失 2.296、困惑度 4.91，并结合听感检查和多轮检查确认。这个形状表明小规模微调后半段开始贴合训练集，对未见说话人的改善趋于停滞；第 400 步处于宽谷内，选择时还结合了听感与多轮检查，训练继续到第 1,000 步。

#### 计算、显存与训练阶段总账

训练全在一个含 8 张 NVIDIA H200 GPU（每张 141 GB HBM3e）的节点上完成，8 张卡各作一个数据并行工作者，并使用完全分片数据并行（FSDP）把参数、梯度和优化器状态分散后逐层收集。下表把预训练、微调与合计并列，时间按实际耗时和 GPU-hours 两种口径给出；空白格表示原文未列合计。

|  | Pretraining | Finetuning | Total |
| --- | --- | --- | --- |
| GPUs | 8 | 8 |  |
| Optimiser steps | 6,843 | 1,000 | 7,843 |
| Wall-clock time | 72.0 h | 3.0 h | 75.0 h |
| H200 GPU-hours | 576 | 24 | 600 |
| Supervised tokens (real audio) | 6.7 B | ≤0.72 B | ≤7.4 B |
| Peak memory per GPU | 35.9 GB | 26.1 GB |  |

预训练用 72.0 小时、576 GPU-hours，微调再加 3.0 小时、24 GPU-hours，合计 75.0 小时与 600 GPU-hours；优化步合计 7,843。每张 GPU 峰值分配内存分别是 35.9 GB 和 26.1 GB，合计列按原表留空。bf16 与梯度检查点支撑了该内存占用，原文并报告预训练单步平均 37.9 s；这个耗时对应节点上 8 张卡并行的训练步，与单样本或单轮对话延迟属于不同口径。

### 同输入对照下的留轮行为与服务电话质量

#### 同输入、同解码与判定规则

对照对象是公开的印地语全双工模型 Human-1，取自 Hugging Face 修订 73af99e 的检查点；两者同为 Moshi 结构，语言模型均约 7,700,000,000 个参数，共享同一冻结 Mimi。Human-1 用约 26,000 小时原生双声道印地语训练，其中第二阶段约 990 小时已包含在这 26,000 小时内；Manushya-7B 合计 16,653.2 小时（16,503.4+149.8；原文将微调 149.8 按 150 小时取整写作 16,653.4），约为前者的 64%，其微调 149.8 小时是在预训练之外另加的，预训练来源是分离网页音频。两者在数据量、来源与配方上同时不同，后文差异对应训练数据与配方的联合变化；分离的独立作用需要另行消融。

运行时两者都在同一张 H200 以 bf16、同一批处理流式测试框架、相同输入音频、相同采样设置与固定随机种子下执行；两边使用相同空提示、相同系统消息设置与相同解码。Manushya-7B 使用第 400 步检查点。留轮刺激来自前述经带宽恢复的说话人不重叠留出集，按 IndicFDB 与 Full-Duplex-Bench 的规则，以语音活动检测标出语音：相互间隔小于 0.5 s 的停顿间单元合并为话语段，间隔小于 1.5 s 的话语段再合并为轮次；短于 1.2 s 的话语段算简短应答，长于 2 s 算接管。原文给出这些严格比较，恰等阈值的归类留待说明。

停顿处理测试取一段 8–40 s 的真实用户轮次，其中至少有一次 0.5–1.5 s 的内部停顿，另一说话人保持沉默；成功定义为模型在整个用户轮次内保持不接管。简短应答测试取 15–45 s 的真实独白轮次，原录音中的听者只发出很短应答；成功定义为用户保有发言权期间模型保持安静。服务电话则从 6 类场景的 9 份印地语脚本各采样 4 次，得到每个系统 36 段对话、204 个模型轮次；顾客台词由 Gemini 3.8 Flash 的语音合成（音色 Kore，24 kHz，不做带宽恢复）生成，两个系统听同一批顾客音频。

每个模型回复由 Gemini 3.8 Flash 转写，再由同一个不知道该对话来自哪个系统的模型按 1 至 5 分给每个轮次和整段对话评分；转写与评分温度均为 0。评分达到 4 或 5 算强应答，恰好 5 算完美应答，转写重复率严格大于 0.4 算循环重复。若合成或转写请求失败，则退到较早的 Gemini Flash 版本。统计上，留轮样本用双侧精确 McNemar 检验并只利用不一致对；服务电话次数用把轮次视为独立样本的双侧 Fisher 精确检验；比例给 95% 威尔逊区间，均值评分单独报告。

#### 简短应答留轮与停顿处理的对照

核心对照由两种留轮成功率和 204 轮服务电话计数组成。左侧面板柱高是成功百分比并用 95% 威尔逊区间表示不确定性，右侧面板是 204 轮中三类应答的出现次数；灰色代表 Human-1，青绿色代表 Manushya-7B，只有简短应答对上方标了显著性数值。下面先看整体结构，再按配对样本与不一致对拆解。

![原论文 Figure 1：Manushya-7B against Human-1 on identical inputs.](/audio-research-portal/images/papers/2612.40799/figure-1-b2ac9ba312c03939.png)

*论文图 1：两种模型在留轮成功率和脚本服务电话三类应答次数上的同输入对照（原论文 Figure 1）。*

左侧面板显示 Manushya-7B 在简短应答和停顿处理两组的柱高都高于 Human-1，其中简短应答组的 95% 威尔逊区间分离，且该组上方给出 \(p = 0.00014\)；停顿处理组样本只有 9 个，区间很宽并相互重叠。右侧面板的三组计数都落在 0 至 25 的纵轴上，强应答与完美应答较高的是 Manushya-7B，循环重复较低的是 Manushya-7B；显著性需结合配对样本与检验读取。

最清楚的差异来自 40 个简短应答样本。Manushya-7B 成功 38 个、成功率为 95.0%，Human-1 成功 22 个、为 55.0%；双方都成功 21 个，仅 Manushya-7B 成功 17 个、仅 Human-1 成功 1 个，因此不一致对共 18 个，双侧精确 McNemar 检验给 \(p = 0.00014\)。在这 17 个仅 Manushya-7B 成功的样本中，Human-1 会覆盖用户 2.5 至 15.7 s，而 Manushya-7B 最多出声 1.9 s，并在其中 9 个保持沉默。

停顿处理只有 9 个样本：Manushya-7B 成功 8 个、Human-1 成功 6 个；双方都成功 5 个，仅 Manushya-7B 成功 3 个、仅 Human-1 成功 1 个，检验给 \(p = 0.63\)。在 Manushya-7B 独有的三个成功样本里，Human-1 都在用户轮次中途接管了发言权；样本数少、置信区间宽，结论限于这批测试。

#### 服务电话的计数、均值与评审行为

服务电话的强应答、完美应答与循环重复都按 204 个模型轮次合并计数；平均轮次分与整段对话分则分别按轮次和对话汇总，其中轮次分对应 204 轮，对话分对应 36 段。强应答定义为单个轮次评分至少为 4，完美应答为 5，循环重复为转写重复率严格大于 0.4。下面的表按原始口径列出关键计数、均值与检验，轮次计数与整段对话比例分开阅读。

| 比较项（原文口径） | Human-1 | Manushya-7B | 检验与分母说明 |
| --- | --- | --- | --- |
| 简短应答中让用户保有发言权的成功数 | 22/40 | 38/40 | 双方成功 21，仅 Manushya-7B 成功 17、仅 Human-1 成功 1；双侧 McNemar \(p = 0.00014\) |
| 停顿处理成功数 | 6/9 | 8/9 | 双方成功 5，仅 Manushya-7B 成功 3、仅 Human-1 成功 1；双侧 McNemar \(p = 0.63\) |
| 强应答数（204 轮） | 16 | 22 | 双侧 Fisher 精确检验 \(p = 0.39\) |
| 完美应答数（204 轮） | 4 | 8 | \(p = 0.38\) |
| 循环重复应答数（204 轮） | 5 | 3 | \(p = 0.72\) |
| 平均轮次评分（1–5） | 1.72 | 1.74 | 204 轮；原文未给检验 |
| 平均整段对话评分（1–5） | 1.42 | 1.50 | 36 段对话；原文未给检验 |

表中强应答与完美应答的计数更高、循环重复更低的方向都偏向 Manushya-7B，三项计数检验的 \(p\) 值分别为 0.39、0.38、0.72，原文把这些差异报告为未达统计显著；平均轮次分与整段对话分单独报告。另需注意，204 个轮次嵌套在 36 段对话中，Fisher 检验把轮次视为独立样本，这些接近的计数更适合作为对话级或人工听测的补充证据。

评审文字给出一类重复出现的 Human-1 失败：它会离开店主或前台角色，转成采访者口吻，抛出不相关话题或反问“能听到我的声音吗”；Manushya-7B 更常留在角色内简短作答，例如报出牛奶价格或确认食物是否有货。原文另给出一通牛奶配送电话，评审给 Manushya-7B 3 分、Human-1 1 分；这是单个事例，与总体计数趋势相互印证，总体结论仍看均值与人工听测。

### 结论边界、统计代价与复现所需材料

#### 统计与证据边界

最强证据是简短应答样本上的配对不一致对，方向高度偏向 Manushya-7B，原文报告很小的 \(p\) 值；它直接支持相同用户独白下少接管的行为主张，更宽的自动质量结论需要其他证据。停顿处理样本很少，服务电话计数检验把同一批对话内的多个轮次当独立观测，均值评分单独报告，且只用单个随机种子；人工 MOS、CMOS 或 ABX 听感比较、声学神经代理分数与人工复核评审模型留待补充。

原文还把耐心归因于筛选出的双人结构和自然重叠，作用重点在数据组织而非原始时长；Manushya-7B 与 Human-1 在小时数、数据来源、分离处理、微调配方和训练检查点上同时不同，现有设计缺乏同数据量或同语料的消融来隔离变量。多重比较校正的状态在原文中留白；留出刺激只明确 Manushya-7B 未见，Human-1 是否接触在原文中留白。因此，网页分离语料优于原生双声道录音这一更一般主张仍需独立检验。

评测只覆盖简短应答和停顿处理 2 个类别；轮次主动转换、用户打断、真实来回通话与部署环境留待后续；同一输入固定种子也只反映该次运行。作者提出的下一步是补齐轮次转换与用户打断类别、扩大测试集、使用多个采样种子，并让人工复核评审结果。预训练留出损失一轮末仍在下降，说明更多印地语对话或合成多流对话仍是待验证路线，其收益尚待兑现。

#### 复现所需的数据、代码与运行前提

公开物要分三类看。代码方面，论文报告以 MIT 许可发布抓取、筛选与标注流水线 Indic-Duplex-Crawler，并称训练代码使用 moshi-finetune；完整训练脚本或一键推理服务不在已列发布物中。权重方面，论文报告以 CC BY 4.0 发布 Manushya-7B 的 bf16 权重、印地语分词器与 Mimi 编解码器；本次资源核验中，论文所列模型 Hugging Face 链接返回可访问状态，SAIL 与代码链接的可达性仍需另行确认。数据方面，公开物包括 1,000 小时 SAIL 子集；完整的 16,503.4 小时预训练语料留待发布。

复现还依赖数据、许可与训练资源。网页抓取只允许知识共享许可录音，上传者是否拥有全部权利、平台服务条款是否允许自动下载需要另行审查，录音中的姓名等个人信息与说话人事先同意也超出本文核验范围；训练还需一个含 8 张 H200 的节点完成约 600 GPU-hours，推理虽称单 GPU 快于实时，延迟、吞吐或完整环境锁定仍需另行给出。SAIL 与权重使用需保留出处和许可，系统面向印地语全双工研究，不得用于声音冒充、克隆真实人物或未披露身份的电话外呼。流水线除语言判定、识别器与分词器外可延伸到其他印度语言，跨语言效果留待后续实验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练片段为 24 kHz、16 位双声道，每通道一名说话人；Mimi 每 80 ms 输出一帧，即 12.5 Hz，并有 8 个残差向量量化码本。IndicVoices 微调音频先由 8 kHz 重采样到 16 kHz，经 Sidon 恢复到 48 kHz 后再到 24 kHz。推理每 80 ms 运行一步，原文称单 GPU 上快于实时；各码本大小、码率、前瞻窗口、具体 RTF、TTFA 与首段延迟未披露。
- **训练与评测数据**：预训练为 16,503.4 小时知识共享许可的 YouTube 双人印地语网页对话，477,387 个片段，切成不超过 100 s 的 875,836 个训练窗；微调为对话型 IndicVoices 原生双声道录音，训练 146.7 小时、说话人不重叠留出 3.1 小时、合计 149.8 小时。
- **算力与训练耗时**：单个节点、8 张 NVIDIA H200 GPU（每张 141 GB HBM3e）；预训练 72.0 小时、576 GPU-hours，微调 3.0 小时、24 GPU-hours，合计 75.0 小时、600 GPU-hours。采用 bf16、梯度检查点与完全分片数据并行（FSDP）；每张 GPU 峰值分配内存分别为 35.9 GB 与 26.1 GB。
- **核心超参数与配置**：预训练优化器为 AdamW（β=(0.9, 0.95)，权重衰减 0.1，梯度裁剪 1.0），全局批 128 个窗、6,843 步、峰值学习率 3×10⁻⁵，单周期并在最初 5% 的步数预热；微调用 AdamW，全局批 64 个窗、1,000 步，时间 Transformer 峰值 2×10⁻⁶、深度 Transformer 峰值 4×10⁻⁶，同样 5% 预热。两阶段使用 bf16、梯度检查点、随机种子 42、首码本权重 100、文本填充权重 0.5，冻结 Mimi，选取第 400 步检查点。
- **推理速度与部署开销**：语言模型约 7,700,000,000 个参数，冻结 Mimi；bf16 检查点 15.3 GB。推理每 80 ms 一帧，先编码最新用户音频并运行时间 Transformer，再由深度 Transformer 依次生成文本与 8 个音频码本并解码新模型帧。音频采样温度 0.8、保留前 250 个候选；文本采样温度 0.7、保留前 25 个候选。原文只称单 GPU 单步快于实时，未披露具体 RTF、TTFA、延迟或推理显存。
- **开源产物与协议状态**：论文报告以 CC BY 4.0 发布 Manushya-7B 权重（bf16，含印地语分词器与 Mimi 编解码器）、1,000 小时 SAIL 子集，并以 MIT 许可发布 Indic-Duplex-Crawler 流水线代码。Manushya-7B 的 Hugging Face 链接当前可访问；SAIL 与代码的当前可用性尚未确认。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.40799v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在同一 H200、bf16、相同输入与解码流程下，40 个配对后向确认样本取得 95.0% 对 55.0%，精确 McNemar 检验 p=0.00014，并给出 Wilson 区间。

- 核心优势：构建了 16,503.4 小时、477,387 片段的双声道分离且词级对齐印地语语料，并配以 149.8 小时原生双通道微调数据，数据规模与关键处理统计均有披露。

- 核心优势：已核验 Manushya-7B 模型仓库检出.safetensors 权重并含 CC BY 4.0 许可；另声明发布 SAIL 子集与 MIT 策展代码。

- 主要短板：Manushya-7B 与 Human-1 的数据来源、音频量和第二阶段配方同时不同，且没有隔离网页分离数据的消融，不能把耐心优势单独归因于双人结构筛选。

- 主要短板：暂停仅 9 个配对样本且不显著，服务通话只有自动裁判且多项差异不显著，另仅单随机种子并缺失话轮衔接与用户打断测试。

- 主要短板：推理只称单步快于实时，未报告 RTF、端到端或首包延迟、吞吐及具体推理硬件规格。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
