---
title: "A Benchmark Dataset and Comparative Evaluation of Phonemized and Romanized Urdu for Text-to-Speech"
date: 2026-11-29
draft: false
description: "论文用 89 小时三路转写数据集对照音素化与罗马化输入，证明 VITS 与 Glow-TTS 下音素化在 MOS 与客观指标上一致占优，代价是依赖音素工具与单说话人男性训练条件。"
tags: ["数据集", "数据集构建", "低资源", "语音", "文本到语音"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音素化还是罗马化：乌尔都语语音合成的数据集与输入表示对照"
paper_digest_original_title: "A Benchmark Dataset and Comparative Evaluation of Phonemized and Romanized Urdu for Text-to-Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.859"
paper_digest_workbench_source_sha256: "ef2547864d04d13c104f4596782a102ce285668feb303ac29374f1d17282144c"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.859/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.859.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文用 89 小时三路转写数据集对照音素化与罗马化输入，证明 VITS 与 Glow-TTS 下音素化在 MOS 与客观指标上一致占优，代价是依赖音素工具与单说话人男性训练条件。"
paper_digest_reader_sections: [{"heading":"乌尔都语合成难在发音：省略元音的正字法与不规范罗马化","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"URDUTTS 与双模型对照：三路转写与从头训练的公平比较","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"切分同步与三路转写：静音检测加 100 毫秒衔接的构建流程","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"人耳与机器指标一致指向音素化：自然度与失真同时改善","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"短功能词与卷舌对立是误差集中区：词长与替换模式分析","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界代价与复现前提：男性单说话人训练下的选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Stuttgart, Germany"],"name":"M Kaab Bin Shahid"},{"affiliations":["Aligarh Muslim University, India"],"name":"Muhammed Izharuddin"}]
paper_digest_abstract_sha256: "b97b146533207ebb868a9f3e34cb3436334e5014f5d88be32c0a29ad59eab2fe"
paper_digest_sidecars: {"citation.bib":{"sha256":"44ace468b47fd9eb9f95207726ba6d8414466f8e615fcfeb83f1fceca6b77051","url":"/audio-research-portal/client/papers/2026-11-29/conference-eba32e06d4cf4348010f2027/citation.bib"},"citation.json":{"sha256":"3315cb6a6a5bfd663289a80d74625a7d4fad29a489d950356a843c604fc9e7ce","url":"/audio-research-portal/client/papers/2026-11-29/conference-eba32e06d4cf4348010f2027/citation.json"},"citation.ris":{"sha256":"761e4ccd7b999d90180e7d0a6dd280af278fc761c8e1eefbc6fa0d0a886065f3","url":"/audio-research-portal/client/papers/2026-11-29/conference-eba32e06d4cf4348010f2027/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"551fbbf3cd0bf27b01a340817e0b21efd33ee682fc3e06cc90748a255eb6f647","url":"/audio-research-portal/client/papers/2026-11-29/conference-eba32e06d4cf4348010f2027/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.859"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.859"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.859"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.859/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.859.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "dafece7b307d7aa9fc45129713a430da9af27543a738b339fc7f79df470783ce"
paper_digest_api_reader_plan_sha256: "bc90b08138abcd9caf945e314933253d7ef3c9db9b05283fb4628356703c8fdc"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "daaef7fc50720062777a8eb7a1f553ede043a80cf6cd3e3489f2cb6fd33236c0"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0bfb387f9b9be504a335fea7a0b1edbaf618d96ca0a57cdfd052eacc8ce18710"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dcfdca5f2e277505b52a16d97e8cf28f3143a71b33bb437ed650b3ca9bb7e773"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "40da3a8e27f7f36e0f7533c5eefb409635012c1ae8cf8cd4e27487ba721816fc"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 音素化还是罗马化：乌尔都语语音合成的数据集与输入表示对照

> 英文题目：*A Benchmark Dataset and Comparative Evaluation of Phonemized and Romanized Urdu for Text-to-Speech*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.859`
> DOI：`10.18653/v1/2026.lrec-1.859`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.859/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.859.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.6/10 | 技术严谨 5.2/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.3/10 | 开源 10.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- M Kaab Bin Shahid：University of Stuttgart, Germany
- Muhammed Izharuddin：Aligarh Muslim University, India

## 📌 核心摘要

**问题与瓶颈：** 乌尔都语文本到语音需要把书写文本映射为 22.05 kHz、16 位的高质量波形，还原鼻化元音、送气与不送气对立、卷舌音与咽化音等完整音位区别。主流做法直接以无统一规范的罗马化乌尔都语为输入，该写法缺少卷舌与咽音对应，使关键发音对比在输入端即丢失。原生波斯阿拉伯文字常省略短元音，同一字形可对应不同读音与词义，使字形到音素映射高度依赖语境。既有公开语料多为众包录音或数小时小规模数据，质量参差且少有三式对齐转写，难以支撑对发音建模的系统比较。

**核心思路与方法架构：** 本文的直觉是固定同一批语音而只切换文本表示，以受控对照证明音素化输入替代罗马化输入的效果，其余声学建模沿用现有非自回归框架。长录音经标准化、基于静音的切分与 100 ms 交界同步后形成 2 秒至 15 秒短片段，再由 faster-whisper 生成乌尔都语原文、确定性规则生成罗马化文本、espeak-ng 生成音素序列，三者逐句对齐存档。训练侧在 CoquiTTS 框架内从零训练 VITS 与 Glow-TTS 两套模型，不复用外语预训练权重，以单说话人子集为训练源，使文本表示成为唯一受控变量，直击罗马化信息丢失的根因。数据集共 88.59 小时、55,450 个片段，文中约称 89 小时，含 4 名男性说话人，全部以 22.05 kHz、16 位存储并附元数据与划分指南。

**关键实验与核心代价：** 在单说话人训练、每系统 500 个样本客观评测与每系统 50 个样本由 40 名母语者打分的主观评测下，音素化在两套模型上均高于罗马化对应项。平均意见分 MOS（Mean Opinion Score，越高越好 ↑）上，VITS 音素化为 4.38 ± 0.24，高于 VITS 罗马化的 3.86 ± 0.36，自然参考为 4.79 ± 0.12；Glow-TTS 音素化为 3.34 ± 0.28，高于 Glow-TTS 罗马化的 2.64 ± 0.31。词错率 WER（Word Error Rate，越低越好 ↓）上，Glow-TTS 音素化为 12.5%，低于同设置下 Glow-TTS 罗马化的 25.0%；字错率 CER（Character Error Rate，越低越好 ↓）上对应为 5.8% 与 11.8%，VITS 组亦呈同向降低。听感证据仅来自人工 MOS，未使用神经代理指标；代价侧音素化训练更长，在 NVIDIA V6000 GPU 48 GB、批量 64、3,000 epochs 条件下 VITS 需约 6 天对比罗马化约 5 天，Glow-TTS 需约 8 天对比约 7 天。

**适用边界与深读导览：** 上述结论成立前提是男性单说话人朗读体录音、自动转写加规则音素化的三式对齐质量，以及 faster-whisper 转写可懂度代理评测，未覆盖女性音色、多说话人联合训练、噪声与自发对话及跨域泛化等部署场景。原生乌尔都文虽作为三式之一提供，但未参与合成基准对照，论文亦未提供可试听音频演示页，仅给出代码与数据仓库地址。深究切分同步启发式、转写管线配置与词级语言学误差聚类可查阅下方方法概述和实验结果对应章节。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/KAABSHAHID/URDUTTS> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 数据相关资源：<https://github.com/KAABSHAHID/URDUTTS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 乌尔都语合成难在发音：省略元音的正字法与不规范罗马化

乌尔都语在全球拥有 250 百万量级的使用者，原文摘要按 250 百万估算，引言按 246 百万估算并注明引自百科统计，口径均为全球范围。尽管使用者众多，该语言在计算语言学与语音技术中仍缺少高质量公开资源，语音合成进展明显滞后于英语、汉语及部分南亚语言。此前研究多在小规模数据上做微调，录音质量有限且很少公开，直接限制了可复现的横向比较。

正字法构成第一个结构性困难。乌尔都语使用波斯阿拉伯书写，多取连写形态并省略短元音，同一字形常对应多种读法与词义。原文指出同一写法可分别读作羽毛、但是或充满之意，正确读法依赖上下文。这使字形到音素转换天然困难，若合成模型直接读原生字形而缺少发音知识，容易在元音长短与重音位置上出错。语音层面同样复杂，原文列出鼻辅音与鼻化元音、清浊与送气对立的塞音、塞擦音、擦音、流音、滑音、卷舌音以及口元音与鼻化元音，还从阿拉伯语与波斯语继承咽音与强调音，共同构成发音骨架。

第二个困难是罗马化输入的信息损失。罗马化在非正式数字通信中常用但缺乏规范，同一单词常有多种拉丁拼写。原文以梦为例给出 3 种拼写变体，以主人为例给出 3 种拼写变体。更关键的是许多对立没有拉丁对应，送气与不送气、元音长短、卷舌、鼻化与咽音对比常被合并或丢弃，鼻化与卷舌标记也容易丢失。由此生成的合成语音难以保留发音韵律，听感上丢失了乌尔都语自然音系中的关键对比。

第三重限制来自数据与评测。早期语料多为数小时量级的单元拼接或隐马尔可夫系统数据，近年神经方法尝试 Tacotron 系列与多说话人迁移，但数据多未公开且质量参差。已有评测或只做小规模可懂度测试，或借用其他语言训练的模型做迁移，很少同时采用客观与主观对照。正因如此，原文强调将 MCD（梅尔倒谱失真）、SNR（信噪比）、WER（词错误率）、CER（字错误率）与 MOS（平均意见分）结合，前者刻画频谱保真与噪声及可懂度，后者由母语者评判发音准确与自然度，两者互补才能支撑发音建模的结论。

### URDUTTS 与双模型对照：三路转写与从头训练的公平比较

URDUTTS 是本文的核心增量，约 89 小时录音室质量语音，采样率 22.05 kHz，16 位 PCM，包含 55,450 个片段与 4 位男性说话人，兼顾单说话人与多说话人配置。每个话语配 3 种对齐转写，即原生乌尔都文、罗马化文与音素化文。原文称这是当时最大的高质量 3 路转写乌尔都语合成数据集，目标同时支撑合成、识别与语音学研究。

以 1 秒样本理解端到端张量流有助于建立直觉。1 秒在 22.05 kHz 下对应 22,050 个采样点，原文将长录音先切为 2 秒至 15 秒的短句，再做 3 路文本对齐与模型训练。原文未披露分帧帧长与步长、梅尔通道数、编码器维度与隐变量形状，因此无法给出逐模块的帧率变化与张量形状，本文不补设数值，仅保留流程顺序与取舍逻辑。

对照设计刻意保持公平。初选覆盖自回归与非自回归多类模型，预实验发现非自回归的 VITS 与 Glow-TTS 质量更高且收敛与推理更高效，因而选定二者为正式基线。每个模型各训两次，一次用罗马化，一次用音素化，均使用 CoquiTTS 从头训练，批量为 64，共 3,000 轮，训练均用单说话人子集。硬件为 NVIDIA V6000 48 GB 显存。

训练代价在原文中有明确记录。VITS 罗马化约 5 天，音素化约 6 天，Glow-TTS 罗马化约 7 天，音素化约 8 天。评测组合主客观并重，客观每系统 500 个样本，分析频谱、噪声与可懂度，主观每系统 50 个样本加自然参考，共 250 个样本，由 40 位母语者在安静受控环境下按发音准确与自然度打分，并报告 95% 置信区间。

### 切分同步与三路转写：静音检测加 100 毫秒衔接的构建流程

音频来源先做质量筛选再做标准化。原始长录音取自 LibriVox、互联网档案馆等公开朗读，要求说话人一致、发音清晰、无可闻背景噪声且录制条件稳定，统一转为 22.05 kHz 16 位 PCM。这种做法回避了众包录音的高方差问题，代价是说话人多样性受限，全部为男性朗读风格。标准化在切分之前完成，保证后续静音判断与时长统计在同一采样与量化条件下进行，也为 3 路转写对齐提供一致的时间基准。

切分采用基于静音的启发式并用 pydub 实现。若停顿大于 400 ms 且幅度低于 -15 dB 则视为静音边界，不接受短于 2 秒的片段，初筛丢弃长于 15 秒的片段，最终仅保留 2 秒至 15 秒。经验阈值避免了人工逐句剪辑，但对呼吸与停顿风格敏感，过长或过短的韵律单元可能被截断或丢弃。原文说明该设置为经验选择，后续还结合听感与质量检查对切分结果做评估，而非一次定死。

为缓解硬切分切断词汇的边界损伤，作者加入轻量同步。若相邻两段来自同一连续录制，则将第 \(i\) 段尾部 100 ms 裁下并拼到第 \(i+1\) 段首部，使词首词尾更完整，边界更平滑。该操作保留原始连续时序，不做重采样或变速，仅是交叠衔接。相邻片段因此存在 100 ms 重复，训练与评测划分需注意避免因首尾重叠造成泄漏，原文强调仅在同源连续录音条件下触发该拼接。

转写分三步生成可比输入。先用 faster-whisper 生成带时间对齐的乌尔都文，原文承认该识别器有局限，但称是当时社区可用的较好开源选择。再用确定性映射按固定约定转写罗马化文，用 espeak-ng 生成音素序列，三者逐句对齐以支撑罗马化与音素化的对照。全部切分、同步、归一化、转写与元数据脚本将随数据发布，配置覆盖静音判断、识别转写与音素化设置，便于迁移到其他语言或复现 3 路文本的生成过程。

### 人耳与机器指标一致指向音素化：自然度与失真同时改善

评测公平性先于数值结论。客观每系统 500 个样本，主观每系统 50 个样本，40 位母语者参与，参考自然语音同时参评。客观含 3 种 MCD（梅尔倒谱失真），其中 Plain 为逐帧频谱差，对时间错位敏感，DTW 用动态时间规整吸收时长差异，DTW-SL 再加斜率限制防止过度弹性对齐，另有基于语音活动检测的 SNR 与经识别转写的 WER、CER。

主观打分口径需要先统一。下表为原文 Table 3 的评分标准，融合发音与自然度，5 分为完全自然无误读，1 分为完全不自然不可懂。理解该口径后，才能比较不同系统的 MOS（平均意见分）差距究竟来自可懂还是自然。

| Score | Description |
| --- | --- |
| 5 | Fully natural, no mispronunciations |
| 4 | Mostly natural, minor errors, understand- |
| able |  |
| 3 | Somewhat unnatural, noticeable errors but |
| intelligible |  |
| 2 | Unnatural, frequent errors, difficult to follow |
| 1 | Completely unnatural, unintelligible |

该量表强调鼻化元音、送气爆破与卷舌音的准确性，这正是乌尔都语的身份性音系。听音者在受控无噪声环境下打分，MOS 同时报告 95% 置信区间。原文承认 MOS 自身有局限，但在合成任务中仍是公认的人耳标准，因此与客观指标联合判读。

下表为原文 Table 5 的主观结果，是本轮最关键的定量证据。参考自然语音为 4.79 ± 0.12，合成中 VITS 音素化 4.38 ± 0.24 最高，其次为 VITS 罗马化 3.86 ± 0.36，再次为 Glow-TTS 音素化 3.34 ± 0.28，Glow-TTS 罗马化 2.64 ± 0.31 最低。同一展示表内按 MOS 从高到低排序成立，音素化在两个架构内均高于同架构罗马化。

| System | MOS |
| --- | --- |
| Reference | 4.79 ± 0.12 |
| VITS-Phonemized | 4.38 ± 0.24 |
| VITS-Rmanized | 3.86 ± 0.36 |
| GlowTTS-Phonemized | 3.34 ± 0.28 |
| GlowTTS-Rmanized | 2.64 ± 0.31 |

摘要称音素化带来 9.6% 与 26.5% 的 MOS 提升，原文如此报告，存在字面算术出入，原文未解释。按本精简表数值直接计算，Glow 组相对提升约为 26.5%，与摘要一致，VITS 组相对提升约为 13.5%，与 9.6% 不吻合。判读时应以绝对分与置信区间为准，VITS 两组区间部分重叠但均值差距明显，Glow 两组差距更大。

客观侧原文完整 Table 4（本精简表未列出）报告的趋势是音素化 MCD 更低、SNR 更高、WER 与 CER 更低，本文不复述未展示行的具体数值，仅强调方向一致。下图为原图像素的均值柱状对比，纵轴为平均 MCD，单位为分贝，越低表示频谱越接近参考，横轴 3 组为 PLAIN、DTW 与 DTW-SL，上为 VITS，下为 Glow-TTS。

[![原论文 Figure 2：MCD statistics for (a) VITS Phonemized vs. Romanized, (b) GlowTTS Phonemized vs. Romanized.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/93dd266b6dc6/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/93dd266b6dc6/figure-1.png)

*论文图 1：平均 MCD 柱状对比：音素化与罗马化在三种对齐方式下的均值与离散范围（原论文 Figure 2）。*

像素核对显示两子图规律相同。蓝色音素化柱在 3 组中均略低于红色罗马化柱，PLAIN 绝对值最高约 17 分贝至 18 分贝，DTW 最低约 6 分贝至 8 分贝，DTW-SL 居中。误差线代表样本离散，PLAIN 线最长，说明逐帧比较受时长错位影响大，经规整后差距收窄但排序不变，与音素化发音更准的解释吻合。

### 短功能词与卷舌对立是误差集中区：词长与替换模式分析

汇总指标之外，论文做了词级语言学分析以定位失效。方法是对合成语音再经识别转写，统计每个参考词在多次话语中被正确复现的比例，只保留出现不少于 5 次的词以保证可靠性，并统计高频替换对与按字长的平均准确率。该分析不改变模型，仅揭示输入表示与架构的归因边界。

为避免转码失真，以下两表略去乌尔都语词形列，仅保留模型归属与识别准确率。原文完整 Table 6（本精简表未列出）含最难 5 词与最易 5 词的词形与准确率，本精简表未列出词形列。下表先看 VITS 两组的准确率分布，最难词准确率多在 0.0% 至 40.0% 之间，最易词多为 100%，同一展示行内最易高于最难成立。

| Hardest Words Model | Acc. | Easiest Words Model | Acc. |
| --- | --- | --- | --- |
|  | 14.3% |  | 100% |
|  | 20.0% |  | 100% |
|  | 20.0% |  | 100% |
|  | 40.0% |  | 100% |
|  | 40.0% |  | 100% |
|  | 0.0% |  | 100% |
|  | 16.7% |  | 100% |
|  | 20.0% |  | 100% |
|  | 20.0% |  | 100% |
|  | 20.0% |  | 100% |

像素外的文字结论指出，难词多为低频复杂形态词，易词多为高频简单音节词。VITS 音素化与罗马化在易词上均可达满分，差异集中在难词端。罗马化两组在短功能词的首元音区分上系统性困难，音素化两组则在词尾特定音的合成上持续偏弱，说明输入表示改变了误差分布而非消除全部误差。

下表为 Glow-TTS 两组的对应准确率，结构与上表相同，同样略去词形。原文完整 Table 6（本精简表未列出）中该块最难词含 28.6%、42.9% 与 57.1% 等非零低分，最易词仍多为 100%。两表数据格无重叠，分别覆盖 VITS 块与 Glow-TTS 块，可对照架构差异。

| Hardest Words Model | Acc. | Easiest Words Model | Acc. |
| --- | --- | --- | --- |
|  | 0.0% |  | 100% |
|  | 28.6% |  | 100% |
|  | 40.0% |  | 100% |
|  | 42.9% |  | 100% |
|  | 57.1% |  | 100% |
|  | 0.0% |  | 100% |
|  | 16.7% |  | 100% |
|  | 20.0% |  | 100% |
|  | 20.0% |  | 100% |

替换模式进一步支持上述判断。罗马化模型高频出现短词首字母脱落或插入，以及仅靠卷舌区分的最小对立混淆，音素化模型则较好保持卷舌区分。Glow-TTS 音素化另有连词不稳定个例，出现次数达 17 次，提示该架构在高频虚词的时长建模上仍有波动。词长分析呈非单调状，3 字词最低，5 字词常最佳，2 至 3 字多为易混的功能词，而非越长越难。

下图从分布形状验证 MCD 结论的稳健性。左列小提琴显示分布，右列为 50 个样本的逐样本折线，纵轴均为分贝。上两排为 VITS 音素化与罗马化，下两排为 Glow-TTS 音素化与罗马化。

[![原论文 Figure 1：MCD statistics for VITS (a) Phonemized, (b) Romanized and GlowTTS (c) Phonemized, (d) Romanized.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/93dd266b6dc6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/93dd266b6dc6/figure-2.png)

*论文图 2：四系统 MCD 分布与逐样本曲线：小提琴形状与 50 个样本的波动对照（原论文 Figure 1）。*

像素核对显示四面板规律一致。左列蓝色 PLAIN 小提琴位置最高且尾部更长，紫色 DTW 与橙色 DTW-SL 更低更集中。右列蓝色 PLAIN 折线始终在上大幅起伏，另两条在下贴近，个别样本出现尖峰但不改变整体排序。该图说明 PLAIN 的大波动主要来自时间错位，经规整后系统差异更可比。

### 边界代价与复现前提：男性单说话人训练下的选型建议

假设边界首先来自说话人与训练子集。数据虽为多说话人，但 4 位均为男性，正式基准仅用单说话人 1 子集从头训练，未验证女性、儿童、口音与不同录制条件下的泛化。架构上只完整基准了 VITS 与 Glow-TTS，两者均在共用语音合成工具包中以批量大小 64 训练 3,000 轮，其他自回归与非自回归模型仅在预实验中提及，未给出同等轮数与超参的完整对照。

评测口径亦有代价。WER 与 CER 依赖同一 faster-whisper 识别流程转写后再比对，若识别器自身对卷舌或鼻化不敏感，可能低估或高估真实可懂度。客观侧每系统取 500 条，主观侧每系统取 50 条共 250 条，由 40 位母语者在安静环境下评定并给出 95% 置信区间。原文未披露听音者年龄地域与设备校准，VITS 两组区间存在部分重叠，单凭均值不宜夸大显著性，MCD 经规整后差距收窄也说明部分改善来自时长对齐。

复现前提较为清晰，需区分三件事。代码与数据集当前可用，已公开，说明覆盖安装、推理与微调，切分、同步、转写与元数据脚本随附，数据含 22.05 kHz 音频与 3 路转写及推荐划分。音频先按长于 400 ms 且低于 -15 dB 判静音切为 2 秒至 15 秒片段，相邻片段沿原连续录音错开 100 ms 衔接。权重是否可直接下载原文未披露，复现者应按仓库说明从头训练，并预留单卡上 VITS 罗马化约 5 天、音素化约 6 天与 Glow-TTS 罗马化约 7 天、音素化约 8 天的时间。

工程选型上，若目标语言具有丰富的送气、卷舌、鼻化或咽化对立，且存在多种罗马拼写，优先选择音素化输入而非直接用罗马化。若只能拿到罗马化文本，应先做规范化与发音词典约束，重点加固短功能词边界与卷舌最小对立。数据建设上，以约 89 小时、55,450 条、平均 5.50 秒的男性朗读为起点，词长分析显示短功能词更易混淆而长词并非单调更难，上线前仍需补充女性与不同环境样本并用人工听测复核。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：22.05 kHz，16 位 PCM，片段 2 秒至 15 秒，平均约 5.50 秒，原文未披露帧长步长与梅尔维度，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：URDUTTS 约 89 小时，55,450 个片段，4 位男性说话人，三路转写对照，单说话人子集用于训练，评测用 500 个客观样本与 250 个主观样本
- **算力与训练耗时**：NVIDIA V6000 48 GB 显存，批量 64，3,000 轮，VITS 约 5 天与 6 天，Glow-TTS 约 7 天与 8 天
- **核心超参数与配置**：CoquiTTS 从头训练，非自回归为主，批量 64，3,000 轮，罗马化与音素化各训一次，优化器与学习率原文未披露
- **推理速度与部署开销**：训练耗时已披露，推理延迟吞吐显存与参数量原文未披露
- **开源产物与协议状态**：作者资源当前可用，已公开，代码与数据集链接可达，说明覆盖安装推理与微调，含切分转写与训练脚本
- **附录与补充材料要点**：原文未披露附录证明与许可细节，失效案例见语言学分析中的难词与替换模式

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 6.6/10 | 技术严谨 5.2/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 5.3/10 | 开源 10.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.859`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.859/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.859.pdf)
- DOI：`10.18653/v1/2026.lrec-1.859`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：88.59小时55450片段四名男性说话人22.05kHz三式对齐，VAD-SNR达48.52dB且自然语音MOS达4.79±0.12。

- 核心优势：同语音同模型下VITS音素化MOS4.38±0.24高于罗马化3.86±0.36，Glow组WER12.5%低于25.0%且三项MCD同向更优。

- 核心优势：40名母语者每系统50样本共250个受控无噪评测报告95%置信区间，并叠加词级混淆与词长分组语言学分析。

- 主要短板：表6乌尔都词形列乱码无法核对且表6与表8均存在两行数值完全重复，SNR跨组量级悬殊而无口径说明。

- 主要短板：仅男性单说话人朗读体训练评测，未验证女性多说话人噪声自发泛化，原生文本未参比且无显著性检验。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
