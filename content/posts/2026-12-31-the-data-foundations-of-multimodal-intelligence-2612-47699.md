---
title: "The Data Foundations of Multimodal Intelligence: Part 2 Constructing Speech, Audio-Visual, and Embodied Data for Pretraining and Mid-training"
date: 2026-12-31
draft: false
tags: [音频理解, 文献综述方法, 语言技术资源覆盖与适用性, 预训练, 语音]
categories: [论文速递]
description: "这篇综述不提出统一模型，而是从样本保留什么、模型预测什么、目标如何核验三条线索，说明录音、标注、切分与复用如何决定预训练和中训练数据的价值。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.47699"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多模态数据地基：语音、音频与具身样本如何形成可训练监督"
paper_digest_original_title: "The Data Foundations of Multimodal Intelligence: Part 2 Constructing Speech, Audio-Visual, and Embodied Data for Pretraining and Mid-training"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.47699v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.47699v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.47699v1.pdf"
paper_digest_version_manifest_sha256: "75ebf84eaf42b1e765ac88a336328def3b898da7b34c5e7806201129c0ae3dd4"
paper_digest_primary_task: "音频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"method","id":"method.literature-review","label":"文献综述方法"},{"facet":"research_focus","id":"research_focus.language-resource-coverage","label":"语言技术资源覆盖与适用性"},{"facet":"setting","id":"setting.pretraining","label":"预训练"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "文献综述方法"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "综述"
paper_digest_one_sentence: "这篇综述不提出统一模型，而是从样本保留什么、模型预测什么、目标如何核验三条线索，说明录音、标注、切分与复用如何决定预训练和中训练数据的价值。"
paper_digest_reader_sections: [{"heading":"录音小时数很大，为什么可用监督仍需逐项核验","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五道数据交接：从任务定义到可复现切分","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语音识别与语音合成中，文本、说话人与声学条件必须一起绑定","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频混合、声音描述与具身动作的目标要在环境中核验","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"报告数字能说明构造收益，却不能把不同语料排成一张榜","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"阈值、来源与切分如何造成选择偏差","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"一套可复现的音频数据工程要保留哪些边界","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Tencent"],"name":"Di Yin"},{"affiliations":["Tencent"],"name":"Junru Lu"},{"affiliations":["Tencent"],"name":"Xinyi Dai"},{"affiliations":["Tencent"],"name":"Lingfeng Qiao"},{"affiliations":["Tencent"],"name":"Yunjia Xi"},{"affiliations":["Tencent"],"name":"Qinglong Zhang"},{"affiliations":["Tencent"],"name":"Yun Liu"},{"affiliations":["Tencent"],"name":"Haoyu Cao"},{"affiliations":["Independent Researcher"],"name":"Zhijun Chen"}]
paper_digest_abstract_sha256: "34d3eadf8a6d9e86906071783ce908195c6a586a5f60ece41d313711a814a969"
paper_digest_sidecars: {"citation.bib":{"sha256":"c2296ce43d23f6169245e0bd14f2bc84614dea46955dff1a87ee737c7daaee3a","url":"/audio-research-portal/client/papers/2026-12-31/2612-47699/citation.bib"},"citation.json":{"sha256":"ab6b88562082f038367c1cfbcf365b56350fb676b171a7ca90ab3b8bcf3b832a","url":"/audio-research-portal/client/papers/2026-12-31/2612-47699/citation.json"},"citation.ris":{"sha256":"c690738b962e6a9a4e04f891e992b5ad64258db72ad55c75956da70a2f13f311","url":"/audio-research-portal/client/papers/2026-12-31/2612-47699/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ae018a76a1d6debb4ade3f5c8165e4b77f3670f73352e0475478ce3b01c0475e","url":"/audio-research-portal/client/papers/2026-12-31/2612-47699/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "cdc65f4e3f7c449c1dc78d80a0309dbdb69170b8dd80409a050be60eaa3436af"
paper_digest_api_reader_plan_sha256: "d317fbaaebe3f4be5d3766e615c80b84f2f9583b81b42f43ccf6acf80f3a2160"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "73a0fd897fcbed1c3b3895ae3fb2be335c3d7c1909178cdda904d4137859d23b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7aacaa88426b5c63b1caad46f067b325ffa77b37c0e58b95574adbaf7ea4c137"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "033d16edc1653418913d474659fe0917e736e61748dc92cefbc609b18ccbeadd"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多模态数据地基：语音、音频与具身样本如何形成可训练监督

> 英文题目：*[The Data Foundations of Multimodal Intelligence: Part 2 Constructing Speech, Audio-Visual, and Embodied Data for Pretraining and Mid-training](https://arxiv.org/abs/2612.47699v1)*

> ℹ️ 本文基于论文全文节选生成，超出分析上下文上限的内容未纳入。

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[文献综述方法](/audio-research-portal/papers/?concept=method.literature-review)
- **研究条件**：[预训练](/audio-research-portal/papers/?concept=setting.pretraining)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[语言技术资源覆盖与适用性](/audio-research-portal/papers/?concept=research_focus.language-resource-coverage)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.7/10 | 技术严谨 5.5/10 | 实验充分 6.0/10 | 清晰度 7.1/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Di Yin：Tencent
- Junru Lu：Tencent
- Xinyi Dai：Tencent
- Lingfeng Qiao：Tencent
- Yunjia Xi：Tencent
- Qinglong Zhang：Tencent
- Yun Liu：Tencent
- Haoyu Cao：Tencent
- Zhijun Chen：Independent Researcher

## 📌 核心摘要

**问题与瓶颈：** 多模态大模型在预训练和中训练阶段需要语音、音视频和具身数据，而这些数据的监督依据与测试单位不同，不能把音频小时数、视频片段数和机器人动作记录直接相加。转写能记录说了什么，却不保证标明说话人；字幕可能识别声音而不定位声源；仿真器能用保存状态核对空间答案，却不能证明实体机器人可以执行动作。共享工具、存储格式或模拟器资产不等于共享录音和轨迹，给旧数据补标签也不能消除其与测试录音的来源重叠。

**核心思路与方法架构：** 综述沿语音、音视频和具身三类数据，按“保留何种信号、要求模型预测什么、目标如何核验”比较资源，区分直接数据复用、方法借用、版本更新、格式转换和仅共享资产库，并把拒绝率、对齐覆盖、划分方式和人工重标注纳入证据链。它不训练自有模型，而是以冻结的资料审查跨资源关系，重点追踪录音和轨迹是否流向训练与测试，以及许可和隐私约束能否随派生数据保留。关系图只表示有文档支持的数据或方法依赖，不把共享格式误读为共享语料。

**关键实验与核心代价：** 原文没有统一主基准或模型间训练对照，因此不能把资源构建统计当作模型收益。可核对的任务指标中，GigaSpeech 在验证集上报告 XS、S、M、L 四档配置的词错率（Word Error Rate, WER ↓）均为 0%，XL 的 WER 至多为 4%；按 WER ↓，XL 的报告上限高于前四档的 0%，只能说明其误差上限更大，不能据此断言实际 WER 一定更高。WAXAL-ASR 在双人标注复核中报告标注者间字符错率（Character Error Rate, CER ↓）为 4.8%，用于衡量两份人工转写的一致性，而不是模型相对基线的胜负。资源处理本身也有成本：原文报告自动清洗可在 4 张 T4 GPU 上约 3 天完成、约 3,000 美元，而人工标注估计为 500 万美元；该对比是构建成本，不是 WER 或 CER 的效果收益，且长录音、翻译字幕、场景描述及极端噪声仍会造成对齐失败或样本过滤。

**适用边界与深读导览：** 上述结果只在原文各自的评测集和报告口径下成立：WAXAL-ASR 的 CER 是人工转写一致性，GigaSpeech 的 WER 是配置对照而非可推广的模型上限，二者不能互换或据此给语料排序。自动对齐不能替代人工转写，共享模拟器或存储格式也不能证明轨迹可迁移到实体机器人；综述未在统一划分和预算下验证各构建决策的下游因果收益，也未覆盖真实部署中的声学漂移、传感器失配和许可再分发风险。深读时应重点核查同一录音或轨迹是否跨版本进入训练与测试、划分依据是说话人还是文本、许可与隐私约束能否随数据再分发保留，以及音频、视频帧和机器人动作记录为何不能换算为同一种训练暴露。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 录音小时数很大，为什么可用监督仍需逐项核验

语音或音频数据集的规模常以小时数计，而一条样本还保留采样率、声道、转写、说话人起止、事件边界等字段。转写记录说了哪些词，说话人身份由独立标注确认；说话人分离标注给出每位说话人的开始和结束时间，并保留重叠说话、停顿与非语音事件。音频描述可认出“狗叫” 或“关门声”，声源位置由空间标注另行提供；机器人动作的指向则由坐标系和关节状态界定。综述按“样本保留什么、模型预测什么、目标如何核验” 比较这三类数据。

规模与可监督部分需要分列。GigaSpeech 的候选原始音频为 33,000–40,000 小时，其中 10,000 小时有标签；WAXAL-ASR 发布的无文本录音多于带文本录音。无文本录音服务于自监督学习，语音识别监督则需要对应文本。People’s Speech 经过对齐门槛筛选，再分洁净与含杂子集，因此“已下载小时数”“已对齐小时数”“可用于监督的小时数” 应分别统计。

核验方式依预测目标而定。字幕记录话语内容，画面中谁在说话由唇音同步和说话人标注确认；画面里出现的人脸与声音来源之间也要另做对应。模拟器可用保存状态核对空间答案，实体执行则需要真实机器人实机执行与物理执行条件记录。语音、音视频和具身数据的共同框架由此落到输入、预测以及相应的文本、时间、身份、空间位置、坐标或物理执行证据。

287 条资源项用于描述覆盖范围，计数单位是“资源—类别” 条目。原文说明 15 张总览表按条目计数，同一资源每出现在一个类别就计一次；LibriVox、LibriSpeech、Common Voice、WenetSpeech、VoxCeleb 等会跨任务重复出现。唯一语料数、独立小时数和训练暴露量需要另行去重统计。综述本身侧重数据构造，各百分比分别来自对应构造流程；这些数字用于理解构造机制，模型排行榜则需同模型同基准的结果。

### 五道数据交接：从任务定义到可复现切分

综述的主体是数据构造流程，由五个交接点串起：定义任务、标签结构和评价对象；获取录音或已有媒体；归一音频与文本；分段、对齐并构造监督；随后质检、切分和发布。任务决定保留项：语音识别保留文本与词或字符时间，语音合成还关注可用带宽、噪声底与韵律边界，声源分离保留混合前各声源，音效识别保留事件起止或空间位置，口语理解保留意图、槽位以及轮次和打断等交互标签。语言、口音、场景、规模和许可证共同限定来源选择。

来源分主动录制和复用媒体两条路径。主动录制招募说话人并控制房间、混响与设备；近场朗读和远场会议对应不同声学条件，需按目标场景分别采集。复用媒体则从访谈、播客、会议、视频或有声书提取素材，电子书、人工字幕、转写或光学字符识别可提供文本候选。公共领域状态与知识共享许可条款分别决定可保留范围和再分发条件。许多语音识别语料统一为 16 kHz 单声道，并以 16-bit PCM 存储未压缩音频，常见格式有 WAV、NIST SPHERE 与 Opus；YODAS V2、V3 则有意保留原始多声道和更长上下文，形成另一类规格。

#### 分段对齐、监督构造与发布

第三到第五个交接点决定样本能否进入监督。长录音先按静音、标点或词边界切成模型输入片段，再用强制对齐、动态时间规整或识别结果定位文本与时间戳。识别输出用于对齐时，相应字段标为定位用途；作为金标准的参考答案另由人工转写或经核验文本承担。文本侧要明确数字、缩写、大小写、标点与口语形式的处理规则。监督构造后，质量控制用 WER、CER、强制对齐与人工复核筛选，并记录说话人、设备、场景、估计质量、来源和许可证。切分单元可设为说话人、句子、房间、视频或会话；新名称与新标签仍需追溯到原始录音，才能确认训练与测试的隔离边界。

#### 以 1 秒 16 kHz 单声道片段做算术示例

原文把“16 kHz 单声道、16-bit PCM” 列为许多语音识别发布的常见归一方式。取其中 1 秒片段，采样率 16,000 Hz 给出 16,000 个采样点；每点 16 位，得到 \(16000\times16=256000\) 位有效负载；按每字节 8 位换算，即 \(256000/8=32000\) 字节。若文件采用 Opus 等编码，文件字节数随编码变化；时长、采样率与原始位深仍确定上述采样点和未压缩负载。该片段随后进入文本核对、分段对齐、过滤与切分，转写、起止时间、说话人或质量分数分别写入各自字段。

上述换算覆盖采样、文本与元数据这一数据侧。声学编码器内部的隐藏维度、帧移、码本索引或词元序列属于模型结构规格，应查对应模型文献。损失函数、梯度流、冻结参数边界、预训练与中训练目标，以及自回归解码和反向采样路径同样归于模型训练侧。原文提到的识别模型、质量评分器与说话人分离模型主要充当构造工具，其输出进入筛选阈值或元数据字段，字段用途决定其监督角色。模型排序检索与分数融合使用各自的数据划分、组内分母和合并分母；综述的讨论范围集中在从来源到发布的数据流程。

### 语音识别与语音合成中，文本、说话人与声学条件必须一起绑定

#### 转写、说话人与远场会议

语音识别样本最少包含波形与文本，真实场景还常配说话人活动和声学条件。AISHELL-4 用约 120 小时、211 场会议和 60 位说话人构造远场多方会议数据：桌面中心的 8 通道环形麦克风阵列记录远场混合，参与者另戴近讲领夹麦克风作参考。标注者逐通道记录重叠说话与非语音事件，并按每位说话人的开始和结束时间给出说话人分离结果。转写说明话语内容，说话人分离说明谁在何时说话，两类标签相互补充。

切分单元需要匹配所检验的问题。AISHELL-4 让训练集与测试集在房间和说话人两个维度分别隔离，便于分别检查前端分离、说话人区分与后端识别。Common Voice 用客户端标识隔离贡献者，同时独立检查句子重叠；客户端隔离对应账号来源，句子隔离对应文本来源。People’s Speech 的互联网音频缺少说话人标识并存在重复上传，原文因此建议使用外部基准评测。

#### 合成质量的带宽、噪声与文本条件

语音合成数据除文本准确外，还需要录音的可用带宽、噪声底、混响与发音清晰度支撑声码器或声学模型；名义采样率与这些条件分开记录。句界和标点还承载停顿与语调。LibriTTS 取回 LibriVox 原始录音并以 24 kHz 发布，保留相邻上下文句；LibriTTS-R 保持原有说话人、文本和切分，对约 585 小时音频做修复，以维持与 LibriTTS 的可比性。HiFiTTS-2 重新取得高采样率原作，按带宽标签分成 22.05 kHz 与 44.1 kHz 子集；CER 达到或超过 100% 的片段删除，其余 WER、CER 写入元数据，下游可继续设定阈值。规模、带宽与误差分布由此分别记录。

融合式网络音频还用自动流程控制成本。Emilia 先做源分离与说话人分离，去掉背景音乐和重叠说话，再按停顿切开或合并为 3 秒至 30 秒片段，用 WhisperX 识别和对齐，随后按语言置信度、DNSMOS、转写存在性、语速和乱码等条件过滤。原文报告初始材料约 29.4% 留存，过滤前后平均 DNSMOS 由 2.50 升到 3.26。该分数是质量估计器输出，同时受筛选阈值和源分布变化影响；这些数字刻画筛选后的数据分布，转写正确性与合成听感由相应核验另行判断。

#### 构造工具的输出去向

模型生成的文本或分数按字段用途分流。WorldSpeech 把识别结果用于与人工转写做滑窗对齐，人工转写担任参考答案；首轮对齐后再微调识别器并重跑对齐，提升对齐产量。Emilia 的 DNSMOS 用于过滤，WAXAL-ASR 的语义分数用来补充 WER 与 CER。上述输出分别进入筛选阈值或元数据字段，其错误传播方式随用途变化。合成语音可以扩充识别训练，真实录音测试保留为独立条件，用来检验电话、远场、口音和重叠说话等场景。

### 音频混合、声音描述与具身动作的目标要在环境中核验

#### 混合与增强的已知目标

分离、增强和生成任务通常在输入混合之前先确定目标信号。综述的数据构造流程先定义任务与标签模式，再选择主动录制或复用音频，随后清洗、分段、对齐，通过模拟混合或人工标注构造监督，最后验证与切分。歌声合成需要音频、音素与乐谱三者对齐，音乐事件标签可细化到节拍级以上的乐器、音高或调性。LibriMix 以约 470 小时、1,252 位说话人的 LibriSpeech 子集替换闭源小语料，按 ITU-R BS.1770-4 的响度单位 LUFS 取样；人声取 [-33, -25] LUFS，噪声取 [-38, -30] LUFS。混合峰值超过 0.9 时，混合与所有声源按比例衰减，峰值恰为 0.9 时保持原幅。它提供纯净混合、含噪混合与单说话人轨道，分别服务于分离、增强等目标。

混合设计还能编码真实对话结构。LibriheavyMix 从约 50,000 小时 Libriheavy 构造多轮混合，保留标点、大小写和上下文文本；每段原话语使用一次，每位说话人在一个混合中至多贡献 15 秒，恰好 15 秒予以保留。长句先按对齐边界切开。它从 AliMeeting 提取停顿、重叠时长与重叠概率，按概率判断说话人切换是否伴随打断，再用房间脉冲响应加入混响。最大版本分为小、中、大三档，约 240、2,000 与 18,000 小时；监督同时覆盖声源数、多轮说话人和房间条件。

#### 声音描述、事件时间与空间位置

声音类别、发生时间与空间位置分别对应不同标签。描述可以写“有人在敲键盘”，声源位于画面内还是画外由位置标注回答；事件检测标签给出开始与结束时间；声源定位还需要方向和距离。TUT Sound Events 用逐帧起止标注记录重叠事件，并按录制地点隔离交叉验证，其标签以事件时间为主，空间坐标另由定位数据提供。STARSS23 同时给出同步 360° 视频、以厘米计的声源距离和麦克风阵列空间标注；遮挡造成的标记丢失由 360° 视频、房间尺寸和设备安装记录推断，并由质检人员听取空间音频核对。空间监督因此配有可见证据和人工复核。

音视频说话任务把“出现人脸” 与“正在发声” 分开验证。VoxCeleb 一类流程先做镜头切分、人脸检测与跟踪，再用双流同步网络比较唇动与音频，据此筛掉画外音、配音与访谈者插话；镜头切换、遮挡和侧脸仍会影响这一验证，需要样本级检查。可见对象与声源之间由单独标注建立对应。场景声音描述聚焦镜头可见内容时，画外声源由音频侧标签补充；房间混响容易引入错误归因，因此事件描述也要与录制场景和声源位置一并核对。

#### 具身动作的坐标与实机条件

具身数据把核验推进到坐标和物理条件。机械臂动作依赖机器人坐标系、相机内外参和关节状态；遥操作、仿真和第一人称人类示教保留的状态各不相同。仿真器可将空间问答结果与内部保存状态比对，实机执行则另需真实机器人轨迹，以及力、接触和支撑等物理记录。格式转换器或共享仿真平台使数据进入同一加载接口，两批轨迹的来源关系由原始记录追踪。把动作重定向到另一型号机器人时，可检查关节限位、自碰撞、平衡与支撑点；这些检查与实体机器人上的实机执行分列，分别提供运动学可行性与硬件可行性证据。

### 报告数字能说明构造收益，却不能把不同语料排成一张榜

#### 过滤、标注一致性与独立参照

综述集中整理语料构造，结果数字来自各自流程。跨语料比较需要同一模型与同一评测集；单个语料的清洗率、对齐率或代理分数适合描述该语料的质量分布。各流程的抽样方式与分母随任务变化，报告时应连同评价条件和保留单元一起读取。

GigaSpeech 为 33,000–40,000 小时候选原始音频中的 10,000 小时提供标签；片段长度超过 20 秒或初步 WER 达到 75% 及以上时丢弃，初步 WER 恰为 75% 也满足丢弃条件。逐段校验拒绝验证 WER 超过 4% 的片段，验证 WER 恰为 4% 可通过。嵌套子集 XS 至 L 的报告验证 WER 为 0%，XL 为不超过 4%；专业转写员另重写 12 小时开发集和 40 小时测试集，形成独立参考。People’s Speech 保留对齐 CER 不超过 50% 的结果，CER 恰为 50% 仍保留，并按对齐质量分洁净与含杂子集；专业人员检查 100 个片段以估计真实质量。它的互联网音频缺少说话人标识与上传去重依据，原文建议采用外部基准。

过滤阈值在覆盖与误差之间移动。HiFiTTS-2 采用宽松硬过滤，只删除 CER 达到或超过 100% 的片段，其余识别误差写入元数据供下游再筛；原文举例说 Koel-TTS 会继续删除 CER 超过 3% 的样本。WAXAL-ASR 在约 2,340 小时带文本录音中，对超过 30% 的材料做双人标注，标注者间 CER 为 4.8%，质量控制丢弃约 5.1% 的原始片段；其大语言模型语义分数与母语者判断的相关系数为 0.71。这个 0.71 表示语义分数与母语判断的统计相关；语义模型、母语者判断与说话人独立切分各自承担不同核验。

WorldSpeech 在人工转写与识别器输出之间做滑窗对齐，门槛为 CER 小于 0.3，CER 恰为 0.3 时排除；识别输出用于定位，人工转写作为真值参考。首轮对齐后微调识别器并重跑，报告可用数据相对增加 19.5%–201.1%。语料范围的 GlotLID 审计按小时计，人工转写判定语言与标签一致的比例为 98.5%，识别转写为 98.2%。二次对齐用于提升对齐产量，语言标签审计另行保留。

#### 修复、代理指标与真实听感

FLEURS-R 修复约 1,300 小时语音并从 16 kHz 升采样到 24 kHz，保持原有划分与平行句映射；修复器使用预训练多语种 USM 的第十三层特征，同时保持 USM 权重固定。原文报告用 CER 比较修复前后的转写，均值约 9.7%，32% 的语言出现明显下降；SQuId 估计的 MOS 总体上升约 0.2。这里 CER 衡量修复前后转写差异，SQuId 给出预测听感分数，人耳理解程度由独立听测回答。修复会产生吞词、错词或伪影，因此发布可过滤的拒绝清单，相关语言与片段仍可供筛选使用。

修复与生成还涉及来源追踪。FLEURS 衍生版本沿上游句子编号检查，使原录音、修复版本和合成变体分别落在同一侧的划分边界内；训练与测试的隔离由句子编号核对。合成语音补足覆盖，真实录音承担独立条件测试。Voices-in-the-Wild-2M 的伴随基准共 5,000 个片段，其中 1,500 个为真实录音，用来在模拟退化条件之外检验真实环境。规模、修复收益与测试条件由此可以逐项对应。

### 阈值、来源与切分如何造成选择偏差

#### 阈值与误差分布的取舍

把构造选择视为受控消融时，需要在同一来源上改变一个阈值并固定其余环节。现有材料分别报告各语料的阈值与留存分布，适合做机制比较。GigaSpeech 的长度与错误率门槛提升标签可靠性，同时改变重口音、远场噪声、罕见词和复杂领域的占比；People’s Speech 保留中等对齐误差并另设质量档次，覆盖更广，同时保留对齐误差；HiFiTTS-2 将误差写入元数据，由下游设定阈值。覆盖、精度与筛选责任在这几种方案间分配，各自的代价需结合目标场景判断。

代理分数上升对应筛选后的样本分布变化。DNSMOS 等估计分数提高，可能来自背景音乐、多人声或低质设备片段的减少；Emilia 的留存率与分数变化正是这一筛选过程的结果。自然度与声学模型收益需要独立听测或同基准实验确认。识别错词率之外，WAXAL-ASR 保留双人标注差异与母语者判断，WorldSpeech 开展语言标签审计，二者分别覆盖标注一致性、语言识别与说话人错误。“更干净” 因此要注明目标、被筛掉的场景以及真实测试集的位置。

#### 复用与切分决定泄漏边界

新名称与新标签都需回到原始录音去重。LoquaciousSet 直接复用 LibriSpeech、Common Voice、People’s Speech、YODAS 等音频与转写；Voices-in-the-Wild-2M 的纯净声源来自 LibriSpeech、Common Voice、WenetSpeech 与 AISHELL-1；WorldSpeech 部分使用 LibriVox 有声书并沿用 EuroSpeech 的滑窗对齐方法。训练集与测试集若共享上游录音或句子，即使任务名和标签不同，也会形成泄漏风险；共享对齐工具则属于方法关系，音频来源由上游记录单独追踪。

切分单元对应不同记忆路径：留出说话人检验新声音，留出句子检验新内容，按房间留出检验新声学环境。YODAS V3 按视频编号与 V1、V2 去重，报告视频编号 100% 不重叠；这一统计覆盖同编号视频，转载音频仍需另行检查。AVSpeech 发布视频编号、起止时间和人脸中心信息，原始视频的后续上传状态可由平台记录另行核对。格式兼容性方面，把旧轨迹转换成统一接口后可一起加载；样本来源仍由各自的原始记录确认。

综述列出的负结果指向具体证据缺口：模拟降级可能让识别器学得合成伪影，修复可能吞词，自动转写可生成尚待核验的标签，仿真状态正确的动作仍要经过实机执行。相应的工程动作包括保留拒绝清单、真实子集、自动输出用途标记和独立评测。缺少这些记录时，规模增长会放大捷径学习的风险；保留这些记录后，每一份规模的来源与可用范围才能核对。

### 一套可复现的音频数据工程要保留哪些边界

#### 样本卡与评测口径

语音、音乐或音频研究者可以从一张样本卡开始：输入记录单声道或多声道、采样率、编码与片段时长；标签列明转写、说话人起止、事件起止、声源位置、风格、质量分数或动作指令；自动生成字段注明用于对齐、筛选、元数据还是监督；切分注明留出说话人、句子、场景或视频。近场朗读、远场会议、真实录音、合成语音与互联网挖掘各有声学条件，格式相同也需分别看待。字段写清后，清洗率、错误率与模型表现才有可比较的对象。

评测把人工判断与神经代理分列。MOS 或听测对应听感，DNSMOS、SQuId 给出预测质量分数，语义相关分数对应文本与声音的语义关系，标注者间 CER 衡量标注一致性，模型 WER 衡量识别误差。合成增强与修复版本沿上游句子或录音编号追踪，确保同一来源的各版本一致落入训练侧或测试侧；模拟退化数据配真实条件子集，分离与识别报告留出单元。不同语料的构造指标需要在各自母集内解释，合并汇总时另记总体分母；跨语料排列需要统一模型与统一评测集。

#### 资源公开状态与工程成本

从论文内容可以确认语料构造流程、脚本用途、元数据、外部平台编号与筛选清单的描述，但论文提及的代码、模型权重与数据集是否已经公开可用，当前尚无法确认。许可证、外部依赖、原站状态与访问权限仍需另行查证；即便相关材料能够取得，代码能否直接运行、模型权重是否提供以及数据能否顺利使用也是彼此独立的问题，不能互相替代。

总成本按采集、标注、清洗、听测、隐私处理与标定分项计算。原文例子中，People’s Speech 的数据清洗约在 4 张 T4 GPU 上耗时 3 天，一张 T4 的识别速度约 250 倍实时；原文给出的计算成本估计为 US\$3,000，并与约 US\$5,000,000 的人工标注估计对照。Emilia 的处理链报告在 8 张 RTX 4090 GPU 上每分钟处理约 2.5 小时原始音频。这些数字绑定各自项目与实现；人工听测、双重标注、隐私处理和实体机器人标定往往发生在 GPU 账单之外，并决定数据发布与使用条件。

最后，可核验性落在具体证据上：会议数据记录谁在何时说话，音视频区分人脸与声源，声音事件区分事件类别、时间与位置，具身数据区分仿真状态与实体执行。来源、许可证、标签用途、阈值等号归属、留出对象与外部独立测试都写清后，预训练与中训练数据的规模才具备可复现含义。综述提供的是核对上述环节的清单；实际项目可按该清单选择采集与评测条件，并用对应条件下的结果作判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文不提出统一声学编码器，故无统一帧长、帧移、码本、前瞻或通道数。语音识别语料常见归一为 16 kHz 单声道、16-bit PCM，亦有 WAV、NIST SPHERE、Opus；WenetSpeech 以 16 kHz、Opus 32 kbps 存储；YODAS V1 切短句并降到 16 kHz，V2 保留视频级 24 kHz 长音频，V3 保留原始 48 kHz 多声道 WebM/Opus；Emilia 片段为 3–30 s。原文未披露统一 RTF、TTFA、延迟或通道数。
- **训练与评测数据**：综述用 15 张总览表列出 287 条资源项，按资源出现的类别重复计数，涵盖语音识别、语音合成、音频描述、语音翻译、音频处理与生成、说话人属性、口语理解与对话、音视频及具身数据。原文没有用单一语料训练一个统一模型；各语料的语种、规模、留出单元以及训练、验证与测试划分不同，未转写、修复与合成音频的用途须分开。
- **算力与训练耗时**：综述不提出统一模型训练，未披露统一 GPU 数量、训练步数或总耗时。原文举例：People’s Speech 的数据清洗约在 4 张 T4 GPU 上运行 3 天；Emilia 处理链在 8 张 RTX 4090 GPU 上每分钟处理约 2.5 小时原始音频。这些只属于具体数据构造流程。
- **核心超参数与配置**：综述无统一模型超参，原文未披露优化器、学习率、批大小、层数、码本与温度。数据阈值须随对象读取：例如仅保留对齐 CER≤50%（恰为 50% 保留）、仅拒绝验证 WER &gt;4%（恰为 4% 不因该条拒绝）、仅删除 CER≥100%（恰为 100% 删除）；这些不是统一训练超参。
- **推理速度与部署开销**：没有统一模型推理路径、RTF、TTFA、延迟或显存数据。数据构造吞吐可举 People’s Speech 单张 T4 约 250 倍实时，原文估算计算成本约 US\$3,000（约 3,000 美元）；Emilia 处理链每分钟约处理 2.5 小时原始音频。二者是数据处理吞吐，不是最终模型的服务时延。
- **开源产物与协议状态**：论文未提供统一模型权重、服务接口或可直接运行的演示；就当前可确认的信息而言，相关作者代码、模型权重或数据资源尚无法确认公开可用或可访问，因此不能声称相关资源当前可以下载或直接运行。原文提及部分项目的构建脚本、元数据、外部平台编号、下载标识或拒绝清单，但这些文字描述不代表相关资源目前公开可用或可访问。代码是否公开、权重是否提供、数据能否直接跑通仍是三项独立判断。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：综述 | [arXiv 原文](https://arxiv.org/abs/2612.47699v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：建立按保留信号、预测目标与核验方式组织的跨语音、音视频和具身数据比较框架及来源关系图，超越简单目录汇总。

- 核心优势：并列重新对齐、过滤、隐私扣留、语言审计和人工标注代价等构建前后数字，并明确这些行不构成统一模型排名。

- 核心优势：主动揭示转写不等于说话人身份、共享格式不等于轨迹迁移、仿真状态不等于实体执行等证据边界。

- 主要短板：缺少系统综述的检索、筛选与复核协议，287 条记录按类别重复计数，覆盖完整性无法独立审计。

- 主要短板：缺少同一模型、同一划分预算和同一种子下的比较，构建数字变化不能单独作下游因果归因。

- 主要短板：未公开第一方提取脚本、结构化证据表或版本快照，资源清单与跨资源统计难以独立重放。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
