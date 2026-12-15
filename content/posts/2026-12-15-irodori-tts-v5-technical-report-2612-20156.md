---
title: "Irodori-TTS v5 Technical Report"
date: 2026-12-15
draft: false
tags: [文本到语音, 语音克隆, 流匹配, 一致性模型与少步蒸馏]
categories: [论文速递]
description: "以连续隐变量整流流扩散变换器统一克隆、设计、风格、标签与续写，在 13,536 个句子上达到 95.09% 朗读准确率，四步蒸馏以小幅相似度代价换取采样加速。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20156"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单模型兼顾朗读准确与嗓音风格控制的日语音合成"
paper_digest_original_title: "Irodori-TTS v5 Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20156v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20156v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20156v1.pdf"
paper_digest_version_manifest_sha256: "ce2aa69305867942805798c0379d938ff02d74ae85869e77285239357f4e6acb"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "以连续隐变量整流流扩散变换器统一克隆、设计、风格、标签与续写，在 13,536 个句子上达到 95.09% 朗读准确率，四步蒸馏以小幅相似度代价换取采样加速。"
paper_digest_reader_sections: [{"heading":"汉字多音与开放模型表达控制不足的矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五条件整流流变换器与采样执行路径总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频隐变量规格、联合注意力与时长预测器分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练、标注过滤与平均流蒸馏边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"汉字朗读准确率、参考时长增益与四步蒸馏代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"自动指标边界、未验证控制与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Independent Researcher"],"name":"Chihiro Arata"}]
paper_digest_abstract_sha256: "884bff18b860730f931b0177a0d1585e2479c89f53cbed1f3170340ea3af14f0"
paper_digest_sidecars: {"citation.bib":{"sha256":"560ead0a42f8a54005a07cf6865b9f5a6112a897087c6e63fa9cc7bf2e69cd37","url":"/audio-research-portal/client/papers/2026-12-15/2612-20156/citation.bib"},"citation.json":{"sha256":"b2f925d414b50d1ba8ebdf42d6cfd83e4f6e51342a2a5710f9ea07039b95afb5","url":"/audio-research-portal/client/papers/2026-12-15/2612-20156/citation.json"},"citation.ris":{"sha256":"a2c3d2ad43ef9c6801f59efbe5b34c0160ecffdf943eb882989b35126dc46fc9","url":"/audio-research-portal/client/papers/2026-12-15/2612-20156/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9da21597df35839bfada0c3f77503f22ed0e3e5352d27274c8c4c4a41ced77df","url":"/audio-research-portal/client/papers/2026-12-15/2612-20156/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "157e2901c8088a486f4a20353670343f81a21f737201f443caa2e395188ebb7e"
paper_digest_api_reader_plan_sha256: "eaf0d23ee4939cb67283eb017113a8c627a05f1ce7ed95ce58eecd15abe29525"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d4e82f5762b121a8cdf0b4a7aeae920af2bf8e6c390380f582b2a184bdd1766b"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "47059b99ccf7ce543e387dabfbc64d8563e81868f40844e3f30a2223b1722ebd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "09d614381d65603250f98003b260c5722294b75514cebaeef37c4d2cdd3fae17"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "96c0c50480a887d3172c97e0bc48113c4d84044c512a5a4d8508f95b29de48d5"
paper_digest_api_reader_resource_count: 9
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 单模型兼顾朗读准确与嗓音风格控制的日语音合成

> 英文题目：*[Irodori-TTS v5 Technical Report](https://arxiv.org/abs/2612.20156v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 7.2/10 | 工程/实践 6.8/10


## 👥 作者与机构

- Chihiro Arata：Independent Researcher

## 📌 核心摘要

**问题与瓶颈：** 日语语音合成需由原始文本直接生成语音波形，模型在无音素器的条件下须自行解决汉字多音字的上下文读音，误读是特征性错误。现有开源路线多为离散音频词元上的自回归语言模型，多语兼顾下日语读音与富有表现力的控制偏弱，而固定长补零生成既浪费计算又限制任意时长与长参考克隆，大规模表现力标注亦缺失。

**核心思路与方法架构：** 本文直觉是在连续隐变量上做流匹配扩散以保留细粒度声学，并以文本、说话人、音色描述、风格描述与续写前缀五条件解耦控制。48 kHz 波形经语义音频 VAE（变分自编码器）以 25 帧 / 秒编码为每帧 32 维隐变量序列，文本与字幕经各自编码器得到条件序列，目标帧作为查询在每一扩散块中对目标帧加全部条件做联合注意力并预测流速度场，另由时长预测器估计输出长度。发布模型 Irodori-TTS v5 Small 含 1.19 B 参数，音频 VAE 先训练后冻结，整流阶段更新除时长预测器外全部参数，时长阶段仅训练预测器，MeanFlow 蒸馏仅训练扩散 Transformer 50,000 步、全局批量 1,024 并共享条件编码器与时长预测器，推理默认以欧拉法从噪声积分至数据，单次最长 60 秒，参考音频最长 120 秒，续写通过前缀隐变量在同一时间轴上接续。

**关键实验与核心代价：** 在 13,536 句的 Joyo Kanji Yomi Benchmark: Parakeet Edition 上，无参考时本文 95.09% 阅读准确率高于次优 Fish Audio Drama 3 的 92.88%，有参考时 95.00% 高于同条件次优的 94.03%，且两条件下目标假名 CER（字符错误率，越低越好 ↓）、整句假名 CER 与文本 CER 均为同表同列最低。在 JVS 100 人克隆中，CAM++ 余弦相似度从单片段 0.694 ± 0.001 升至约 30 秒 0.771 ± 0.001 再升至 120 秒 0.787 ± 0.001，Top-1 识别率从 93.96% 升至 99.92%，Whisper 转写 CER 维持在 2.7% 至 2.9%。少步代价方面，教师端单次生成需 40 步多分支分类器无关引导，蒸馏后 4 步无引导生成即可接近性能，无参考阅读准确率从 95.09% 微降至 94.72%，明显高于同为 4 步的整流模型的 92.16%，代价是蒸馏未用音色描述且蒸馏模型不支持声音设计。

**适用边界与深读导览：** 结论成立于日语朗读与 JVS 音色相似度自动指标下，未覆盖声音设计、风格字幕与文本内标签的主观自然度与一致性，作者亦承认其效果不总是稳定，且英文训练部分未评测。表 3 整句与文本 CER 为 JKYB-Parakeet 口径，表 5 同名指标为 JSUT BASIC5000 5,000 句口径，两端集合不同不可直接比较。深读时可沿同一可比划分核对阅读准确率分母与说话人质心对照是否同目标，并对照每条件独立引导区间与蒸馏时教师引导是否一致，以判断长参考增益与少步保持的来源。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Aratako/Irodori-TTS> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/Aratako/Irodori-TTS-v5-Small> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：mit

- 论文所列链接：<https://huggingface.co/Aratako/Irodori-TTS-v5-Small-MF> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Aratako/Semantic-DACVAE-Japanese-32dim> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/jordandare/echo-tts> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/jordand/echo-tts-base> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/nvidia/Nemotron-3-Diarization> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/Parakeet-Inc/joyo-kanji-yomi-benchmark-parakeet> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Aratako/Irodori-TTS-v4.1-Small> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 汉字多音与开放模型表达控制不足的矛盾

#### 读音任务与评测口径

日语汉字读音随上下文变化，模型直接读原始文本且无音素前端，需自行消解多音，误读是特征性错误。评测采用 Joyo Kanji Yomi Benchmark Parakeet Edition，共 4,512 对常用汉字与其读音，每对配 3 个句子，合计 13,536 个句子。生成语音经 kana-whisper 转写为假名，以目标汉字读对的句子占比计朗读准确率，分母为全部句子数。误读会同时推高目标假名 CER（字符错误率）与整句假名 CER，整句转写另以 Whisper large-v3-turbo 对输入文本计文本 CER，四者方向分别为越高越好与越低越好。

近期开放模型多为离散音频词元上的自回归语言模型，或多语模型中日语仅为多语之一，面向日语的嗓音与表现力控制弱于英语与中文。Fish Audio Drama 3 与 S2 Pro、Sarashina2.2-TTS、OmniVoice、T5Gemma-TTS 与 Qwen3-TTS 均支持日语，但以自然语言描述嗓音或讲述方式的能力仍不成熟。部分模型需参考音频才可运行，部分无参考模式并非官方支持，跨模型比较须注意运行条件是否对等。Irodori-TTS v5 以 Echo-TTS 的连续隐变量扩散变换器为起点，试图以单一模型兼顾准确朗读与可控表达。

#### 控制范围与证据边界

单模型输入仅文本为必需，其余均为可选。文本决定说什么，可内嵌标签。说话人由参考音频或 Voice 题注二选一确定，一次发声只用其中一种。参考音频可由多段拼接至多 120 s，无需转写。前置音频实现续写，也借此拼接超过单次 60 s 上限的长文本。时长预测器在采样开始前定帧数，避免对填充做无用计算。Style 题注决定整句如何说，标签在书写位置局部改变语气与非言语声，三者作用范围从整句到局部依次收窄。

报告的证据全部来自自动指标，未做人工听测自然度或说话人相似度评价。嗓音设计、Style 题注与标签仅有文字描述而无定量评测，实际效果并不总是稳定。模型训练含英语语音，但评测仅覆盖日语，跨语表现不得外推。训练数据约 123,000 小时语音的题注与标签均由微调音频语言模型撰写，过滤依赖其问题报告，标注噪声会传导至生成控制，错误题注可能误导风格学习。

公开与复现方面，报告称代码含训练代码与配置，权重含 1.19 B 参数量的 Small 模型、蒸馏模型与音频变分自编码器，许可为 MIT。附录列出参数明细、超参与比较模型推理设置，可据 8 张 GPU、批量与步数、Muon 与 AdamW 分工复现流程。缺失细节不按惯例补充，未给数值不得自行设定，读者需自行核实获取方式。

### 五条件整流流变换器与采样执行路径总览

#### 布局总览与图示衔接

为看清条件如何进入去噪过程，先看整体布局。左侧 5 路输入各自编码，中间扩散块以联合注意力同时处理目标帧与全部条件，右侧由时长预测器定长后经欧拉步迭代至数据再解码。以下一段为官方架构示意，颜色区分预训练语言模型、条件编码器、扩散变换器与音频变分自编码器，箭头表示编码、预测、迭代与解码的先后关系。虚线与实线分别表示时长预测分支与主生成路径。

![原论文 Figure 1：Architecture of Irodori-TTS v5.](/audio-research-portal/images/papers/2612.20156/figure-1-500a2be69f487b6e.png)

*论文图 1：五条件语音合成架构，时长预测器先定帧数，联合注意力融合多条件，欧拉迭代后由音频解码器输出波形（原论文 Figure 1）。*

示意中蓝色为预训练语言模型，绿色为条件编码器，橙色为扩散变换器，灰色为独立音频变分自编码器。文本经文本骨干与投影，Voice 题注与 Style 题注经共用题注骨干但各自投影而保持独立。参考音频与前置音频先经音频变分自编码器编码器，再分别进入说话人参考编码器与前缀编码器。所有编码序列在每一扩散块的联合注意力中与目标帧拼接为键与值，查询仅来自目标帧。虚线表示文本与说话人及题注条件送入时长预测器，右侧回环标注流时间从 1 到 0 重复迭代。

#### 贯穿示例与方向区分

【教学例子】取 1 秒 48 kHz 输入贯穿全文，音频变分自编码器以每秒 25 帧输出隐变量，则 1 秒对应 25 帧，每帧 32 维，形状为 25 乘 32。记干净隐变量序列为 \(x_0\)，高斯噪声为 \(\epsilon\)，流时间为 \(t\) 且取值在 0 到 1 之间。训练时沿直线构造含噪序列，网络预测速度并与目标比较，误差先按帧平均再按发声平均。采样时从预测长度的高斯噪声出发积分至 \(t = 0\) 处隐变量，再经音频变分自编码器解码器得到波形，全程无需离散词元。

须区分训练时间方向与反向采样。训练沿从数据到噪声的方向构造路径，\(t\) 服从对数几率正态分布，平方误差先按每条发声的帧平均再按批量平均，使每条发声权重相同而与长短无关。采样则反向积分预测速度，从 \(t = 1\) 处噪声到 \(t = 0\) 处数据，默认 40 步欧拉积分，单次覆盖至多 60 s。还须区分检索与融合，参考音频是从同说话人其他片段拼接至 1 s 到 120 s 的选取过程，融合是拼接后在注意力中以独立键值投影参与计算，缺失条件以掩码去掉对应键实现。

续写与时长亦须区分，目标帧与前置音频共用同一时间轴，使续写恰从前置音频结束处开始，其余条件不带位置。时长预测器在编码文本之上逐词元预测并求和，说话人与题注条件调节每词元时长，用户可缩放或覆盖预测长度，超长文本则以续写拼接实现。

### 音频隐变量规格、联合注意力与时长预测器分工

#### 隐变量规格与编码器投影

下表为模型超参精简子表，仅保留音频隐变量、扩散变换器主体与生成上限三组，列数与原表一致。原文完整 Table 8（本精简表未列出）还含文本与题注骨干、投影、参考与前缀编码器及时长预测器细节，此处不据精简子表判断最优。选择这三组是为了贯穿 1 秒示例的帧率与维度，并对照单次生成的帧数上限与参考时长上限。其余骨干层数、投影宽度与编码器配置仍以原文为准，复现时须查阅完整超参，不可按惯例补齐。

| Component | Hyperparameter | Value |
| --- | --- | --- |
| Audio VAE latent | Dimensions per frame | 32 |
|  | Frames per second | 25 |
| Diffusion transformer | Layers | 12 |
|  | Width | 1,280 |
| Limits | Frames per generation | 1,500 (60 s) |
|  | Reference audio | 120 s |
|  | Text tokens | 1,024 |

表中音频隐变量每帧 32 维，每秒 25 帧，扩散变换器为 12 层、宽度 1,280、注意力头 20 个。单次生成上限为 1,500 帧对应 60 s，参考音频上限为 120 s，文本上限为 1,024 词元。32 维相对原 128 维使生成目标更小，并经第 23 层冻结 WavLM-Large 特征插值至隐变量帧率后以余弦相似度损失对齐。文本与题注骨干为预训练 ModernBERT-Ja 加小投影，Voice 与 Style 各自投影以便独立丢弃与独立制导，参考与前缀编码器则将 4 帧拼块后加摘要词元。

音频变分自编码器先在约 20,000 小时音频上微调，其中约 19,000 小时为日语语音，约 1,000 小时为其他语言语音，另含极少量音乐与环境声。编码器、瓶颈与解码器均参与训练，目标含多尺度梅尔谱重建损失、对抗损失与特征匹配损失及变分自编码器 KL 项。32 维模型分两阶段得到，先以原 128 维微调，再替换瓶颈为 32 维并继续训练 300,000 步，隐变量经余弦相似度损失与冻结特征对齐。

#### 联合注意力与按条件制导区间

下表为默认制导设置精简呈现，保留 6 行与 3 列，与原表行列一致，阈值比较符与单位原样保留。表中 \(s_k\) 为条件 \(k\) 的制导强度，\(t\) 为流时间，满足大于等于阈值时施加该项制导，等于阈值时仍施加。各条件拥有独立区间，仅在采样轨迹后段起效，文本与说话人区间更早，题注与标签区间更晚。标签因内嵌于文本而需拆分支制导，具体拆分见表后解释。复现时须严格保留大于等于符号与数值，不可改为大于或四舍五入。

| Guided condition | Scale sk | Guided for |
| --- | --- | --- |
| Text | 3 | t ≥0.5 |
| Speaker | 5 | t ≥0.5 |
| Voice caption | 3 | t ≥0.7 |
| Style caption | 5 | t ≥0.7 |
| Tags | 5 | t ≥0.7 |

表中文本强度为 3 且在 \(t ≥0.5\) 时施加，说话人为 5 且在 \(t ≥0.5\) 时施加。Voice 题注为 3 且在 \(t ≥0.7\) 时施加，Style 题注为 5 且在 \(t ≥0.7\) 时施加，标签为 5 且在 \(t ≥0.7\) 时施加。标签因写在文本内部而需特殊处理，去掉文本会连带去掉标签，故将文本项拆为词项与标签项。词项比较去标签文本与去文本分支，标签项比较完整条件与去标签文本分支。时长预测器在编码文本之上每词元预测自身时长并求和，自由标签如长停顿归并为单单元，包围式标签如慢速则缩放所包文本时长，用户还可缩放或覆盖预测长度。

缺失条件以掩码去掉对应键实现，任意子集均可缺席，每条件制导拥有独立无条件分支。文本项拆为词项与标签项后，词项比较去标签文本与去文本分支，标签项比较完整条件与去标签文本分支。标签强度与文本相同时即为普通文本项，更大标签强度使标签作用更强而不改变贴词程度，拆分代价为多一条去标签文本分支。

### 三阶段训练、标注过滤与平均流蒸馏边界

#### 数据来源与标注过滤

训练数据为内部收集，处理过滤后约 96,000 小时日语与约 27,000 小时英语，单片段至多 60 s。处理含切分、FireRedVAD 音频事件检测去掉音乐或歌声与语音重叠段，部分数据以 Mel-Band RoFormer 去背景声。说话人分离标注指判断谁在何时说话，给出说话人标签，使片段的参考音频可取自同说话人其他片段。过滤依赖标注器以文字报告的错配、噪声音乐与多人说话等问题，问题片段会被剔除以保证克隆训练的说话人一致性。高质量子集在衰减阶段占比提升。

题注与标签由微调 Qwen3-Omni 的音频标注器撰写，输入片段与其转写，输出 Voice 题注、Style 题注与插入标签的转写，并以文字报告错配、噪声音乐或多人说话等问题用于过滤。题注再经文本语言模型改写为日英多变体，形式含完整句子与关键词列表，每次读取随机选一种。训练时条件独立随机丢弃，为每条件制导提供无条件分支，标签整体丢弃则提供去标签分支。说话人来源在 Voice 题注与参考音频之间二选一，两者从不同时出现。

切分后片段以音频事件检测剔除音乐或歌声与语音重叠段，部分数据以去背景声模型处理，再以说话人分离标注归属，使克隆训练的参考音频取自同说话人其他片段。标注器以文字报告转写错配、背景噪声音乐与多人说话等问题，问题片段被剔除。衰减阶段转入约 50,000 小时日语加约 1,000 小时英语高质量子集，后两阶段亦用该子集，整流流主体在此前已见过全部收集。

#### 冻结边界与蒸馏代价

三阶段划分如下表所示，仅保留阶段名称一行，列数与原表一致。原文完整 Table 10（本精简表未列出）还含批量、步数、学习率与丢弃概率等细节，此处不据精简子表判断最优。第一阶段训练整流流主体，第二阶段只训时长预测器，第三阶段蒸馏为平均流，参数冻结边界与批量设置见表后解释。复现时须以附录三阶段超参为准，不可按惯例补充缺失温度等细节，优化器分工与裁剪阈值亦须原样保留。

| Phase 1 | Phase 2 | Phase 3 |
| --- | --- | --- |
| Rectified flow | Duration Predictor | MeanFlow |

表中第一阶段为整流流，第二阶段为时长预测器，第三阶段为平均流蒸馏。第一阶段除预测器外全部训练，含两路预训练骨干，以前代 Irodori-TTS v4.1 Small 初始化，新部件从既有部件复制。目标为直线路径上的速度，\(t\) 服从对数几率正态分布。文本与说话人来源各以 0.1 概率丢弃，Style 题注以 0.1 概率丢弃，含包围式标签时为 0.3。参考音频拼至 1 s 到 120 s 随机长度，约十分之一情形学续写且损失仅覆盖目标窗，整批权重按发声平均。

第二阶段仅训练时长预测器，流模型冻结，目标为整片段帧数 \(L\) 的对数加一损失，损失为 Huber 损失，条件随机丢弃以适配任意子集。该阶段无需噪声与扩散块前向，约 200,000 步完成，原文另给 208,953 步的配置值。冻结意味着梯度只更新预测器的小网络，扩散块与编码器参数保持不变，因而训练成本远低于第一阶段。预测器在编码文本之上逐词元预测时长并求和，自由与包围式标签按含义分别处理。

学习率采用预热稳定衰减，最后 200,000 步在约 50,000 小时日语加约 1,000 小时英语高质量子集上衰减。第三阶段仅训练扩散变换器，条件编码器与时长预测器与教师共享，故同输入预测同长度。教师以默认制导积分 40 步得到区间平均速度，学生回归该目标，一半情形取 \(r = t\) 锚定瞬时速度。蒸馏不用 Voice 题注，故蒸馏模型不支持嗓音设计，其余控制不变，单步评估即可代替多小步。

三阶段均用 8 张 GPU、半精度自动混合、权重衰减 0.01 与梯度裁剪于 1.0，预热稳定衰减调度以余弦衰减至峰值 1%。第一阶段全局批量为 1,280 个片段，共 1,000,000 步，预训练骨干外权重矩阵用 Muon，骨干与其余参数用 AdamW。第二阶段全局批量为 640 个片段，第三阶段全局批量为 1,024 个片段，教师步数与锚定比例等细节以附录为准。

### 汉字朗读准确率、参考时长增益与四步蒸馏代价

#### 评测协议与公平性前提

朗读准确率在 13,536 个句子上统计，分母为全部句子数，分子为目标汉字读对的句子数，方向为越高越好。目标假名 CER、整句假名 CER 与文本 CER 方向均为越低越好。每次条件生成 5 次，种子为 0 到 4，报告 5 次运行的均值与样本标准差，Fish Audio Drama 3 例外为 5 次无种子运行。比较模型均用官方实现与默认采样设置，同套评测代码与同款自动语音识别模型打分。无参考与有参考各为一组，有参考组共用 JVS 的同一条 8.6 s 参考发声。须区分宏平均与按样本合并，此处均值为跨运行平均，而非跨句子平均，句子层面为占比合并。全部结果为自动指标，无人工听测。

下表为朗读准确率对照，数值与原表一致且不逐格追加百分号，原表标题已注明以百分比计。表前说明量纲为百分比，分母为 13,536 个句子，含无参考组两行。为避免凑列添加无来源列，仅保留模型名与四个指标共五列，列数遵循真实原表。手工表数值均可在引文行中找到对应，百分号仅出现在原句陈述中。表头箭头表示越高越好或越低越好，误差项为跨运行样本标准差。

| 模型 | 朗读准确率 ↑ | 目标假名 CER ↓ | 整句假名 CER ↓ | 文本 CER ↓ |
| Irodori-TTS v5 Small | 95.09 ± 0.10 | 4.49 ± 0.09 | 0.75 ± 0.01 | 3.96 ± 0.01 |
| Fish Audio Drama 3 | 92.88 ± 0.10 | 9.00 ± 3.45 | 1.49 ± 0.38 | 5.94 ± 0.12 |

表后解释关键对照，Irodori-TTS v5 Small 在无参考音频时朗读准确率为 95.09%，在有参考音频时原文报告为 95.00%。Fish Audio Drama 3 在无参考音频时为 92.88%，在有参考音频时为 94.03%。原文报告 Irodori-TTS v5 在两组均为最高且其余误差率均为最低，第二位为 Fish Audio Drama 3。其他模型在给定带转写参考音频后读得更准，Fish Audio S2 Pro 提升至多 5 个百分点，而本模型有无参考基本不变。未胜出项明确，特殊读音与小尺寸模型等组仍弱，附录按音读、训读与特殊读音拆分亦呈现同序。

#### 参考时长与少步生成的权衡

说话人相似度在 JVS 的 100 位说话人上评测，每位 5 条目标文本，参考设为单片段、约 30 s、约 60 s 与 120 s，后者包含前者。嵌入来自 CAM++ 与 ERes2Net，余弦相似度对 10 条保留自然发声质心计算，Top-1 准确率为 100 选 1 的辨认率。Irodori-TTS v5 以 40 步计时，单片段时 CAM++ 余弦为 0.69 量级且辨认率超 90%，约 30 s 时余弦升至 0.77 量级且辨认率超 98%，120 s 时余弦达 0.79 量级且辨认率超 99.5%。

大部分增益来自前 30 s，内容准确率在 2.7% 到 2.9% 之间随参考长度变化很小。整流流 4 步在有参考时崩溃，相似度跌至 0.34 以下且随参考变长继续下降，字符错误率超 60%。平均流 4 步在约 30 s 时相似度为 0.756 量级，辨认率超 98%，字符错误率在 3.0% 到 3.1% 之间，接近 40 步但仍略低。单步平均流评估免去制导分支，4 步即可接近 40 步效果，40 步在各项仍略优。

### 自动指标边界、未验证控制与复现前提

评价边界清晰，全部结论依赖自动语音识别与说话人嵌入，kana-whisper 与 Whisper large-v3-turbo 的转写误差会混入朗读与内容误差，CAM++ 与 ERes2Net 的余弦高不等于人耳感知的相似与自然。未设人工平均意见分与对比平均意见分等听测，无听众数与置信区间可核查，方差仅来自 5 次运行的样本标准差。嗓音设计、Style 题注与自由及包围式标签未做定量评测，组合控制的稳定性未知，特殊读音仍明显弱于常见读音。英语训练数据未评测，跨语泛化不得外推。

工程选型上，40 步带多分支制导质量最高但成本最大，4 步平均流以一次评估代替多小步且免去制导分支，适合低延迟场景。单次上限 60 s 需靠前置音频续写拼接长文本，参考上限 120 s 需准备同说话人多片段拼接，文本与题注分别上限 1,024 与每路 256 词元，超限需截断或分段。时长可缩放或由用户覆盖，但改写节奏可能影响自然度。蒸馏不支持嗓音设计，选用时须确认是否需要无参考设计嗓音。

复现前提须区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文称代码含训练代码与配置，权重含 1.19 B 参数量的 Small 模型、蒸馏模型与语义音频变分自编码器，许可为 MIT，本次未能确认其公开可用，读者需自行核实获取方式。附录给出参数明细、超参与比较模型推理设置，可据 8 张 GPU、批量与步数、Muon 与 AdamW 分工、权重衰减 0.01 与梯度裁剪于 1.0 复现训练流程。缺失的温度等细节勿按惯例补充，应以原文默认采样与附录配置为准。

蒸馏教师以文本 3、标签 5、说话人 5 与风格 5 的默认制导积分 40 步得到区间平均速度，学生回归该目标，一半情形取区间长度为零锚定瞬时速度。条件编码器与时长预测器与教师共享，故同输入预测同长度，蒸馏不用 Voice 题注而不支持嗓音设计，其余控制不变，单步评估即可代替多小步。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：48 kHz 波形，每秒 25 帧连续隐变量，每帧 32 维，单次生成上限 1,500 帧对应 60 s，参考音频上限 120 s，文本上限 1,024 词元，每路题注上限 256 词元
- **训练与评测数据**：约 123,000 小时语音，内含约 96,000 小时日语与约 27,000 小时英语，单片段至多 60 s，音频变分自编码器微调约 20,000 小时，评测用 13,536 个句子与 JVS 100 位说话人
- **算力与训练耗时**：三个阶段均用 8 张 GPU，bfloat16 自动混合精度，整流流阶段全局批量 1,280 个片段训练 1,000,000 步，时长预测器批量 640，蒸馏批量 1,024
- **核心超参数与配置**：扩散变换器 12 层宽 1,280，注意力头 20 个，文本与题注骨干各 25 层宽 768，投影宽 512，默认制导文本 3 且 t ≥0.5，说话人 5 且 t ≥0.5，题注与标签在 t ≥0.7 起效
- **推理速度与部署开销**：整流流默认 40 步欧拉积分，蒸馏模型 4 次网络评估且无制导分支，蒸馏不支持嗓音设计，其余控制不变，40 步模型在各指标上仍略优
- **开源产物与协议状态**：原文称代码含训练代码与配置，权重含 Small 模型与蒸馏模型及音频变分自编码器，许可为 MIT，本次未能确认其公开可用，读者需自行核实获取方式
- **附录与补充材料要点**：所给材料可见附录，含 1,186.9 M 参数量明细、模型超参、默认制导区间、三阶段训练超参与比较模型推理设置，未见可运行演示的听感结论

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.20156v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：无参考阅读准确率 95.09%±0.10% 与有参考 95.00%±0.06% 均居同表开源模型首位，且目标假名 CER 与整句文本 CER 同列最低。

- 核心优势：JVS100 人克隆 CAM++余弦从单片段 0.694±0.001 升至约 30 秒 0.771±0.001 再升至 120 秒 0.787±0.001，Top-1 达 99.92% 且 ERes2Net 趋势一致。

- 核心优势：4 步 MeanFlow 无参考 94.72% 接近 40 步 95.09% 并远超同成本 4 步整流 92.16%，但 40 步在各项仍略优未被少步反超。

- 主要短板：全部结果为自动指标而未做自然度或相似度人工评测，声音设计风格字幕与标签仅描述未定量评测且效果不总稳定，英文部分未评测。

- 主要短板：语义对齐引述 Semantic-VAE 易学结论而本文未做直接消融，32 维紧凑隐变量收益仅由整体可懂度与读音指标间接支撑。

- 主要短板：训练集为内部数据声明评测集不在训练中但无法外部核查去重与泄漏，Fish Audio Drama 3 五次无种子运行方差可比性弱于固定种子。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
