---
title: "Audio-Lyrics Alignment Dataset for Italian Arias"
date: 2026-11-28
draft: false
description: "针对意大利歌剧咏叹调缺少词级对齐资源的问题，论文构建 24 首近 2 小时人工标注数据集并评测五种现有模型，发现多语言音乐模型 LA-JPD 平均误差最低而语音模型 MMS-FA-SV 在 300 ms 容差命中率最高达 56.02%，但整体较流行音乐基准下降约 44% 且少样本微调仅带来局部改善。"
tags: ["基准测试", "数据集构建", "音乐", "强制对齐"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "意大利咏叹调歌词对齐数据集与跨风格泛化检验"
paper_digest_original_title: "Audio-Lyrics Alignment Dataset for Italian Arias"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.454"
paper_digest_workbench_source_sha256: "dfbdac580315ca8a7ad63991a1f353ce37e6644395d969c8d33aa270b231cdd1"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.454/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.454.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "强制对齐"
paper_digest_score: 5.8
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对意大利歌剧咏叹调缺少词级对齐资源的问题，论文构建 24 首近 2 小时人工标注数据集并评测五种现有模型，发现多语言音乐模型 LA-JPD 平均误差最低而语音模型 MMS-FA-SV 在 300 ms 容差命中率最高达 56.02%，但整体较流行音乐基准下降约 44% 且少样本微调仅带来局部改善。"
paper_digest_reader_sections: [{"heading":"意大利咏叹调让现有歌词对齐方法失灵的语言与风格瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从整首录音到词起始时间戳的完整处理链条","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"24 首咏叹调的选曲构成与词级标注规范","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音素级监督构造与少样本微调执行过程","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多语言与语音模型在咏叹调上的误差与命中率对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"少样本微调带来局部改善但未解决跨风格泛化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"数据集边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Saarland University, Germany"],"name":"Pushkar Jajoria"},{"affiliations":["University of Groningen, The Netherlands"],"name":"Arianna Graciotti"},{"affiliations":["University of Bologna, Italy"],"name":"Giovanna Casali"},{"affiliations":["Saarland University, Germany"],"name":"Jesujoba Alabi"},{"affiliations":["Ca’ Foscari University of Venice, Italy"],"name":"Rodolfo Delmonte"},{"affiliations":["University of Bologna, Italy"],"name":"Angelo Pompilio"},{"affiliations":["Ca’ Foscari University of Venice, Italy"],"name":"Rocco Tripodi"},{"affiliations":["University of Galway, Ireland"],"name":"James McDermott"},{"affiliations":["Saarland University, Germany"],"name":"Dietrich Klakow"}]
paper_digest_abstract_sha256: "9113a50331c23800c3224924f3d87fca7cde0b27a2de7402c00fbcf85b06761b"
paper_digest_sidecars: {"citation.bib":{"sha256":"2010c6efe2d09ef5f00d60a9c4de678eb0111bf8556eb4f7e8581d4602bec58e","url":"/audio-research-portal/client/papers/2026-11-28/conference-3d279d075bb5cbe61b0de6f3/citation.bib"},"citation.json":{"sha256":"5d093c25471d53fb3c12b572d209bb37616d23b5a87ccf97262574e543c12f23","url":"/audio-research-portal/client/papers/2026-11-28/conference-3d279d075bb5cbe61b0de6f3/citation.json"},"citation.ris":{"sha256":"460c94de5fa8f597ca24f56e10087c04dd4de42101f5ee33ab5bd24e9535268f","url":"/audio-research-portal/client/papers/2026-11-28/conference-3d279d075bb5cbe61b0de6f3/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"33a282ffd4ba1a785f3cc66c877fbeabe77bfc3495b39f10d7407c7eb87bcb35","url":"/audio-research-portal/client/papers/2026-11-28/conference-3d279d075bb5cbe61b0de6f3/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.454"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.454"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.454"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.454/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.454.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9df48ea37f966bd4bf6d6f122f6cda2eb640bd4b710d66638a27aa62754511f0"
paper_digest_api_reader_plan_sha256: "3a4e9b62f8d30b6dfa98143ad37cef117ba5073e5370db9b1a1bbd80060de694"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "36aed69dd2eb76dbefcf5e93c88dfda78070f8965ed9ff97785e9fe8059cf8ab"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8b93c9c3f951b8e72f09b38d7ec99b2ea7924a3a6e1ce20fdf31c0fd23146bd7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d80a022adb22d735186187460c85f04e8ac8b197e0cf9928334adaf750fa71b1"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9a5f3a368e8ee5c2288ac7f324b116f17db87d12b3fa1a354f91b15f8618e2bc"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.forced-alignment","label":"强制对齐"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 意大利咏叹调歌词对齐数据集与跨风格泛化检验

> 英文题目：*Audio-Lyrics Alignment Dataset for Italian Arias*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.454`
> DOI：`10.18653/v1/2026.lrec-1.454`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.454/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.454.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.8/10** | 创新 6.4/10 | 技术严谨 5.9/10 | 实验充分 7.1/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：数据集与基准

## 👥 作者与机构

- Pushkar Jajoria：Saarland University, Germany
- Arianna Graciotti：University of Groningen, The Netherlands
- Giovanna Casali：University of Bologna, Italy
- Jesujoba Alabi：Saarland University, Germany
- Rodolfo Delmonte：Ca’ Foscari University of Venice, Italy
- Angelo Pompilio：University of Bologna, Italy
- Rocco Tripodi：Ca’ Foscari University of Venice, Italy
- James McDermott：University of Galway, Ireland
- Dietrich Klakow：Saarland University, Germany

## 📌 核心摘要

**问题与瓶颈：** 音频歌词对齐要求把意大利语咏叹调演唱音频映射到词级起止时间，输入为完整录音与完整歌词文本，输出为每个词的起始与结束时刻。歌剧演唱依靠训练有素的 cultivated 发声技术塑造艺术效果，常以牺牲文本可懂度为代价，加之长乐句拖腔与乐队伴奏干扰，使词边界模糊难辨。现有主流路线依赖英语流行音乐的大规模标注或音素词典，在意大利语歌剧这一低资源风格上缺乏词级监督，跨语言与跨风格迁移能否成立未经验证。历史文本还带来古语词与尾音省略等转写困难，通用字素到音素转换难以直接处理。

**核心思路与方法架构：** 与最接近的英语流行音乐对齐基线相比，本文增量不在提出新对齐网络，而在首次构建意大利咏叹调词级数据集并以统一协议横评语音与音乐两类现成对齐模型。数据集覆盖 18 世纪早期至 20 世纪早期的 opera seria、opera buffa 与 melodramma 共 24 首，总时长为 1 小时 53 分钟，平均为 284 秒，最小为 125 秒，最大为 570 秒，词标注经 Praat TextGrid 手工完成并由音乐学家校对，音素转写采用意大利语 ARPAbet 方案含 30 个基本音素与 20 个长辅音，并为古语词、尾音省略与特殊缩写增设专门词典与规则模块。评测沿用整首离线评测，未主张流式或严格因果，语音模型另以 Spleeter 分离人声作对照，少样本阶段仅更新 PLLA 的对齐分支而忽略其分离分支。

**关键实验与核心代价：** 在 24 首咏叹调全集上，多语言音乐模型 LA-JPD 的均方根误差为 9.44±3.1 s，低于语音模型 MMS-FA 的 11.47±3.2 s，而在容差为 0.3 s 的正确起始点比例上 MMS-FA 分离人声版以 56.02±6.0% 高于 LA-JPD 的 52.98±5.6%，呈现误差均值与容差命中率不一致的分化。非多语言音乐模型明显落后，ALT 的正确起始点比例仅为 20.69±3.5%，作者引用 Jamendo 上 94% 到咏叹调上约 53% 的跌落，正文与结论描述为 44% 下降，摘要则写为 45%，存在字面口径差异，粗大误差从 6% 增至 47% 描述为约 8 倍增长。人声分离对 WhisperX 有增益，其正确起始点比例从 23.34±4.4% 变为 28.60±5.7%，而对 MMS-FA 仅从 55.43±5.9% 变为 56.02±6.0%，作者判断为边际且无统计显著性。本文未做人工主观听测，仅报告均方根误差、平均绝对误差、中位绝对误差与正确起始点比例，未使用 UTMOS、DNSMOS 或 NISQA 等神经代理指标。少样本微调 PLLA 在 5 折 17 首训练 7 首测试上均方根误差从 23.77±3.0 s 变为 21.32±3.3 s，正确起始点比例从 26.38±1.5% 变为 27.37±2.1%，方向一致但幅度微小且作者明确为方差范围内不具结论性。主要代价为标注成本，平均 1 分钟音乐需 1 小时 20 分钟人工，总计 19 个工作日按 8 小时计。

**适用边界与深读导览：** 结论成立前提为意大利语 18 世纪至 20 世纪早期歌剧咏叹调 YouTube 录音经 16 kHz 重采样的离线词级对齐，未覆盖训练规模学习、其他语言、流行或民族风格与实时部署，24 首规模亦不支持大模型从零训练。论文未设音频试听页，对齐好坏只能依据客观起止误差判断。ALT 结果基于 23 首而其余基于 24 首，直接跨模型比较需留意该划分差异。图 1 顶部两行小写英文为正文残句误裁入图内，波形与下部文本表之间无箭头像素，仅靠垂直对齐表示对应，需重新裁剪。欲深究古语与省略转写规则、alpha 张量构造与增强细节可查方法概述和架构与细节详述，欲核对跨模型误差分布与少样本分折叠表现可查实验结果中两张表格及图 2 与图 3 说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/pushkarjajoria/lyrics-aligner> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 意大利咏叹调让现有歌词对齐方法失灵的语言与风格瓶颈

音频歌词对齐要把歌词文本中的每一个词映射到演唱录音时间轴上的精确起止位置，输入是整首录音与完整歌词文本，输出是每个词的起始时间戳。这一能力可支撑字幕生成与基于歌词的检索等应用。在英语流行音乐上，借助大规模标注与音素词典，已有方法取得明显进展。意大利歌剧咏叹调兼具语言与风格低资源特点，现有资源与模型在其中的表现需要系统验证。论文把这一缺口作为核心问题，提出首个面向意大利咏叹调的词级对齐数据集，并用统一评测检验多种现有模型的跨语言跨风格泛化能力。

咏叹调是意大利歌剧传统中最具代表性的独唱段落，功能在于以富有感染力的乐句表达人物情感，并充分展示演唱者的技术能力。与流行演唱相比，歌剧演唱依赖经过长期训练的发声技术，追求特定的艺术效果，文本可懂度常因此受到影响。加之数据集覆盖 18 世纪至 20 世纪早期的历史意大利语，存在大量现代书写中少见的古语词，以及诗歌体中常见的词尾省略等现象，使得字形到音素的转换更具挑战。这种声学与语言的双重特殊性，让在流行音乐上训练的模型迁移时需要额外适配。

已有公开数据集多集中于英语流行音乐。MUSDB18 提供 45 首英语流行歌曲的词级标注，另有仅含 8 首与 20 首歌曲的小规模人工标注集合。DALI 包含 5,358 首歌曲，采用师生模型生成的弱标注，常用于训练而以小规模人工集做评测。Jamendo 歌词数据集起初包含 20 首英语歌曲的词级时间标注，近期经人工校正扩展至约 100 首，覆盖更多语种与风格。面向非英语与古典、传统风格的多语言多风格资源依然稀缺，这正是论文构建意大利咏叹调数据集的直接动机。

歌词对齐常被建模为强制对齐任务，以动态时间规整等动态规划算法求解，也有先对齐段落或乐句再细化到词或音节的分层思路。在音频歌词数据规模有限时，有研究尝试把语音模型直接用于歌唱，效果有待提升。近年主流做法是在歌唱数据上训练模型直接预测时间戳，或在无直接监督下学习声学模型并兼顾分离与对齐。论文据此选择两类共 5 种模型展开基准评测，一类是在英语音乐上训练的音乐对齐模型，另一类是基于大规模多语言语音预训练的语音强制对齐模型，以检验它们在新语言新风格上的真实表现。

### 从整首录音到词起始时间戳的完整处理链条

论文的完整链条始于录音与歌词的收集整理，终于词起始误差的量化评测。音频从网络以 YouTube 为主的来源获取，保证完整且人声清晰，再统一重采样至 16 kHz。歌词以文本文件保存，词级起止时间以表格文件保存，并经 SPARSAR 系统转换为意大利语 ARPAbet 音素序列。评测时把预测的词起始时间与人工标注的真实起始比较，计算均方根误差、平均绝对误差、中位绝对误差与 300 ms 容差命中率。为保证公平，音乐模型与语音模型均在混音与经 Spleeter 分离后的人声两种条件下对比，语音模型的转写环节被旁路而直接输入完整歌词。

为一次看清任务的输入输出对应关系，可先观察原图中的波形与标注表示例。上半部分为一段连续录音的波形，下半部分为与之时间对齐的词与音素表格，包含 patria 、 vittoria 与 onor 等词。阅读时请注意上部波形能量起伏与下部表格区间如何左右对齐，尤其关注中部能量凹陷处对应的空白区间，以及深色竖线划分的词边界位置。顶部两行文字与图形的取舍关系，将在图后解释中专门说明。

[![原论文 Figure 1：Aligning the text in the aria to the audio waveform to the precise timings.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/ce938c5b1e85/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/ce938c5b1e85/figure-1.png)

*论文图 1：咏叹调波形与词及音素标注时间对应示例，中部可见静音凹陷与竖线划分（原论文 Figure 1）。*

原图上半部分为密集的灰色波形，左右延伸，中部出现一段明显收窄的低能量凹陷，对应词间静音或换气。下半部分为两行标注表，第一行为 Text ，第二行为 Phonemes ，以深色竖线分隔出与波形左右对齐的区间，从左至右依次为 patria 、 vittoria 、空白静音段与 onor ，其音素分别标注为 P AA T R IY AA 、 V IH T T AO R Y AA 与 OW N OW R 。顶部以小写 the voice 开头的两行英文属于论文正文残句，上部边缘可见切断痕迹，解读时以波形与标注表为准。波形面板与下部表格靠垂直对齐与深色竖线表示对应关系，可理解为位置对位置的映射示意。

若取 1 秒 16 kHz 单通道样本为例，它包含 16,000 个采样点。按论文披露的流程，它先经重采样与单通道转换，再经分词与 SPARSAR 转换为音素序列，人工标注给出词级起止，均匀插值得到每个音素的起止，继而按短时傅里叶变换分帧判断每帧活跃音素，形成指示每帧状态的 alpha 张量作为监督，模型预测对应的 alpha 矩阵并计算对齐损失，最终解码出词起始时间。帧长、步长、特征维度等细节沿用原文已给流程描述，音频分支与文本分支在帧级对齐损失处汇合，LA-JPD 分支还需先经人声分离与 IPA 转换。

### 24 首咏叹调的选曲构成与词级标注规范

#### 选曲来源与标注耗时

数据集共包含 24 首咏叹调，总时长 1 小时 53 分钟，平均时长 284 秒，最短 125 秒，最长 570 秒。选曲由 2 位音乐学家共同完成，兼顾体裁、声部音域音色与演唱传统，并考虑现实上演中的代表性。具体构成为亨德尔 6 首早期 18 世纪正歌剧，莫扎特 4 首晚期 18 世纪喜歌剧，罗西尼 3 首 19 世纪早期喜歌剧，贝利尼 2 首 19 世纪早期 melodramma ，威尔第 8 首 19 世纪中期 melodramma ，普契尼 1 首 20 世纪早期 melodramma 。音频从网络下载，以 YouTube 为主，要求音质较高、完整且人声清晰，并统一重采样至 16 kHz ，随附下载脚本。标注采用 Praat 的 TextGrid 格式，每首由一名标注者独立完成，再经音乐学家逐首校验，平均为 1 分钟音乐花费 1 小时 20 分钟，按 8 小时工作日折算共 19 个工作日。下表示例展示了其中一首的词级标注形态。

| Word | Start | End |
| --- | --- | --- |
|  | Time (s) | Time (s) |
| suoni | 2.24 | 3.17 |
| la | 3.27 | 3.37 |
| tromba | 3.47 | 4.04 |
| e | 4.14 | 4.24 |
| intrepido | 4.34 | 5.94 |
| io | 6.13 | 6.64 |
| pugnerò | 6.74 | 7.53 |
| da | 7.63 | 8.01 |

该示例取自贝利尼歌剧 I Puritani 中的 Suoni La Tromba 片段，共列出 8 个词的起始与结束时间，单位为秒。例如 suoni 为 2.24 秒至 3.17 秒，la 为 3.27 秒至 3.37 秒，tromba 为 3.47 秒至 4.04 秒，其后各词依次延续至 8.01 秒。词与词之间保留数百毫秒间隙，对应演唱中的换气与乐句划分。评测时主要使用每个词的起始时刻与预测值比较，结束时刻则用于推导词间静音标记的起点。这种逐词双时间戳的保存方式，既保留了时长与顺序信息，也为后续均匀插值到音素级标签提供了直接依据。

#### 音素转写与古语特殊处理

音素转写采用 ARPAbet 符号体系的意大利语版本。该版本包含 30 个基本音素与 20 个双辅音，以离散 ASCII 大写字符表示，便于比较。书面词到 ARPAbet 的转换由意大利语版 SPARSAR 系统完成，内部先生成语音表示，再同时映射到 IPA 与 ARPAbet 。历史语言变化带来额外挑战，18 世纪至 20 世纪早期的词汇与句法与现代意大利语已有差异，咏叹调作为歌唱诗歌又频繁使用词尾省略，音节划分与重音位置也会改变同一字形的音素结果。为此论文构建了专门模块处理古语词、省略词、缩合词与特殊个例，下表为转写示例。

| Word | ARPAbet |
| --- | --- |
| suoni | S W OW N IY |
| la | L AA |
| tromba | T R AO M B AA |

表中 suoni 对应 S W OW N IY ，la 对应 L AA ，tromba 对应 T R AO M B AA ，每个符号代表一个离散音素，空格分隔不同音素。这种表示将连续语音离散化，使跨样本比较更为直接。论文利用该序列，把词级时长按音素个数均匀插值，得到每个音素的起始与结束，再依据词结束时间推导词间静音标记的起点，最终为音频的每个短时傅里叶变换帧标注活跃音素，形成监督用的 alpha 张量。模型在微调时预测对应的 alpha 矩阵，两者之间的对齐损失驱动参数更新。这一设计把文本分支与音频帧分支在帧级汇合，是后续微调能够利用少量样本的关键。

专门模块覆盖 4 类情形。一是古语词，单建词库收录 conturba 、 sparafucile 、 desire 、 core 等在现代书写中罕见的词。二是省略词，尝试补足尾元音后查词库，如 cor 、 error 、 quell 、 pensier 、 amor 等。三是省略 v 、 gl 、 i 的缩合词，逐条编码处理，如 godea 、 vedea 、 dee 等。四是 vo 、 deggio 、 degg’io 、 pei 等特殊情形，其中 deggio 与 degg’io 的区别最具代表性，前者重音在首音节，含义接近 devo ，后者因撇号阻断虚元音，需结合后词 io 理解为 devo io ，双腭浊塞擦音与虚元音的配合方式不同，因而写入专门规则加以区分。

### 音素级监督构造与少样本微调执行过程

为使 PLLA 模型能够利用新数据，原始音频与文本需先转换为音素级监督标签。全部音频降采样至 16 kHz 并转为单通道，歌词先切分为词再经 SPARSAR 转为音素序列。对齐模型工作在音素时间戳粒度，词级起止通过均匀插值分配给词内各音素，保持时长与顺序一致，并利用词结束时间推导插入在词间的静音标记的起点。随后对音频做短时傅里叶变换分帧，依据插值后的音素起止判断每帧活跃音素，生成指示每帧状态的 alpha 张量作为真实标签，模型则预测对应的 alpha 矩阵，对齐损失在两者之间计算。本次微调只关注对齐部件，人声分离部件暂置一旁。

训练集同时以 4 种增强扩充多样性。音高偏移从 -8 、 -6 、 -4 、 -2 、 2 、 4 、 6 、 8 共 8 档半音中随机抽取，加性噪声采用高斯噪声且噪声因子为 0.01 ，混响使用来自 openSLR 房冲激响应与噪声库的随机样本卷积实现，频谱掩蔽则随机遮挡一部分频带以模拟频带缺失。增强代码改编自 Abdullah 等人的方言辨识工作。增强保持词与音素的顺序，只改变声学实现，有助于模型接触更多声学变体，各增强的施加概率与强度对比留待后续系统消融澄清。

少样本划分把 24 首按 70:30 分为 17 首训练与 7 首测试，共做 5 折随机划分。该划分仅用于微调阶段，基准评测仍使用全部 24 首。模型训练 15 个轮次，学习率设为 1e-5 ，训练中发现逐步优化起伏较大，改为累积 4 步梯度再反向传播。优化器、批大小、冻结与更新边界等逐层细节以及硬件型号与耗时沿用原文已给范围，复现时可直接沿用上述公开超参，微调前后在测试集上的均值与标准误差对比，将在消融小节呈现。

推理时音乐对齐模型或要求输入分离后人声，或在内部完成分离，LA-JPD 与 PLLA 属于后者。语音模型则同时评测混音与经 Spleeter 分离后人声两种输入，后者以 SV 标记。为保证公平，WhisperX 的转写环节被旁路，直接把完整歌词作为单个片段输入强制对齐器。ALT 输出中有时会把歌词词与 BREATH 标记互换，评测时把该标记计入标注以对齐词起始个数，仅有一首莫扎特咏叹调因词数差异而被排除。LA-JPD 需输入 IPA 音素与分离人声，论文用 phonecodes 工具把 ARPAbet 转为 IPA 。各模型的采样步数、前瞻窗口、缓存策略与延迟、RTF 及显存占用等部署代价需另行实测比较。

### 多语言与语音模型在咏叹调上的误差与命中率对比

#### 评测口径与主表对比

评测统一比较预测词起始与真实词起始的偏差，指标包括均方根误差、平均绝对误差、中位绝对误差与容差为 0.3 s 的正确起始比例 PCO0.3 ，方向分别为越低越好、越低越好、越低越好与越高越好。其中均方根误差对大偏差惩罚更重，平均与中位绝对误差更稳健，PCO0.3 则给出 300 ms 内命中的可解释比例，正式定义为命中词数除以总词数再乘以 100 。结果以全部 24 首上的均值加减标准误差报告。为保证可比，语音模型同时报告混音与分离后人声，音乐模型中 ALT 因一首词数差异被排除，LA-JPD 的输入经人声分离与音素转换处理。下表为完整的跨模型对比。

| Model Name | Multilingual | RMSE (↓) [s] | MAE (↓) [s] | MedAE (↓) [s] | PCO0.3 (↑) [%] |
| --- | --- | --- | --- | --- | --- |
| Music alignment models |  |  |  |  |  |
| PLLA (Schulze-Forster et al., 2021) | X | 25.24 ± 7.7 | 20.94 ± 6.7 | 18.36 ± 6.5 | 30.45 ± 5.8 |
| LA-JPD (Huang et al., 2022) | ✓ | 9.44 ± 3.1 | 6.14 ± 2.3 | 3.46 ± 1.4 | 52.98 ± 5.6 |
| ALT (Gupta et al., 2019) | X | 18.49 ± 4.3 | 13.51 ± 3.7 | 9.58 ± 3.3 | 20.69 ± 3.5 |
| Speech Models |  |  |  |  |  |
| MMS-FA (Ashraf, 2024) | ✓ | 11.47 ± 3.2 | 7.45 ± 2.8 | 3.99 ± 2.1 | 55.43 ± 5.9 |
| MMS-FA-SV (Ashraf, 2024) | ✓ | 11.26 ± 3.3 | 7.30 ± 2.8 | 3.98 ± 2.1 | 56.02 ± 6.0 |
| WhisperX (Bain et al., 2023) | ✓ | 39.43 ± 12.7 | 34.61 ± 12.1 | 33.37 ± 12.7 | 23.34 ± 4.4 |
| WhisperX-SV (Bain et al., 2023) | ✓ | 41.35 ± 13.5 | 36.02 ± 12.6 | 34.64 ± 12.9 | 28.60 ± 5.7 |

从完整原表逐格核对可得，LA-JPD 在均方根误差、平均绝对误差与中位绝对误差三列最低，数值分别为 9.44±3.1 秒、6.14±2.3 秒与 3.46±1.4 秒。MMS-FA-SV 在 PCO0.3 列最高，数值为 56.02 ± 6.0%，其混音版本为 55.43 ± 5.9%，两者差距很小。PLLA 与 ALT 这两个仅英语音乐模型表现较弱，PCO0.3 分别为 30.45 ± 5.8% 与 20.69 ± 3.5%，均方根误差分别达 25.24±7.7 秒与 18.49±4.3 秒。WhisperX 在混音与分离条件下 PCO0.3 分别为 23.34 ± 4.4% 与 28.60 ± 5.7%，人声分离带来可见提升，但均方根误差仍高达 39.43±12.7 秒与 41.35±13.5 秒。较低的平均误差与更高的命中率之间存在错位，LA-JPD 与 MMS-FA 的对比即为例证。

#### 逐首分布与跨数据集落差

为观察平均值背后的逐首差异，可阅读逐首均方根误差的箱线分布原图。横轴为 7 种模型配置，从左至右依次为 PLLA 、 LA-JPD 、 ALT 、 MMS-FA 、 MMS-FA-SV 、 WhisperX 与 WhisperX-SV ，纵轴为起始点均方根误差并采用对数刻度。每个箱体显示中位、四分位与须线，叠加的散点代表 24 首中每一首的误差。阅读时请先比较各箱体中位线高低，再看箱体高度与须线长度，最后注意远离箱体的高误差散点，尤其关注纵轴 100 以上区域的分布差异。

[![原论文 Figure 2：RMSE values across models for the 24 arias.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/ce938c5b1e85/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/ce938c5b1e85/figure-2.png)

*论文图 2：七种配置在 24 首咏叹调上的逐首均方根误差箱线分布，纵轴为对数刻度（原论文 Figure 2）。*

原图像素显示，LA-JPD 的橙色箱体中位最低，箱体与须线整体偏下，但仍有少数散点上探至约 60 。PLLA 与 ALT 的箱体中位在 10 附近，箱体较宽，PLLA 顶部有一散点超过 100 。MMS-FA 与 MMS-FA-SV 的粉绿箱体中位在 7 附近，下须延伸至 1 以下，显示部分咏叹调误差很小。WhisperX 与 WhisperX-SV 的黄棕箱体中位在 11 附近，但顶部各有 4 至 5 个散点超过 100 ，最高超过 200 ，与正文所述部分咏叹调差异超过 100 相符，也解释了其标准误差达 12.7 与 13.5 的高方差。各配置的散点区间高度重叠，优劣随咏叹调而异，LA-JPD 在个别咏叹调上也高于其他模型的中位。

与 Jamendo 上的既往基准相比，落差十分明显。原文报告 ALT 的 PCO0.3 从 94% 跌至 20.69%，整体从 94% 跌至 53%，相对降幅约 44%，摘要则以约 45% 概括，原文如此报告。换算为粗误差即偏差超过 0.3 s 的比例，则从 6% 升至 47%，约为 8 倍。所有模型均低于 Jamendo 水平，说明在高资源流行音乐上训练的表示迁移程度部分有效。多语言训练显现价值，LA-JPD 与 MMS-FA 系列优于仅英语音乐模型。评测聚焦客观起始误差，听感评估与神经代理分数推断留待后续，且标准误差普遍较大，WhisperX 的起伏与 ALT 的靠后位置都是明确的对比信息，部署选型需结合人声分离代价一并权衡。

### 少样本微调带来局部改善但未解决跨风格泛化

#### 少样本设置与主表变化

少样本实验只微调 PLLA 的对齐部件，人声分离部件暂置一旁，检验少量域内样本能否改善新语言新风格的泛化。24 首按 70:30 划为 17 首训练与 7 首测试，重复 5 折随机划分，结果在测试集上平均，以均值加减标准误差报告。此处基线 PLLA 的数值为 5 折测试平均，与主表在全部 24 首上的平均口径不同，因此数值侧重各自口径下的比较，基线为 23.77±3.0 秒、19.95±2.7 秒、17.23±2.3 秒与 26.38 ± 1.5%，微调后为 21.32±3.3 秒、17.44±2.9 秒、14.91±2.3 秒与 27.37 ± 2.1%。下表完整呈现这一对比。

| Model Name | RMSE (↓) [s] | MAE (↓) [s] | MedAE (↓) [s] | PCO0.3 (↑) [%] |
| --- | --- | --- | --- | --- |
| Baseline PLLA (Schulze-Forster et al., 2021) | 23.77 ± 3.0 | 19.95 ± 2.7 | 17.23 ± 2.3 | 26.38 ± 1.5 |
| Finetuned PLLA | 21.32 ± 3.3 | 17.44 ± 2.9 | 14.91 ± 2.3 | 27.37 ± 2.1 |

从数值看，微调后三项误差均有所下降，PCO0.3 从 26.38 ± 1.5% 变为 27.37 ± 2.1%，方向一致但幅度很小，且均落在标准误差的重叠范围内，原文也明确表示模型对新语言与风格的适应仍需更多证据。增强种类、学习率与训练轮次的敏感性，以及适配器等参数高效方法的对照有待补充，归因分析留待后续系统消融。整体结论是有限接触带来部分适应，系统性的语言与音乐风格差异仍需更多数据与方法改进，个别咏叹调甚至出现下降，需结合个例散点进一步理解。

#### 最好与最差个例的散点形态

为理解平均改善背后的局部分布，可阅读两首测试咏叹调的预测与真实起始散点原图。左图为普契尼 Turandot 中 Nessun dorma 的最好改善个例，右图为威尔第 Rigoletto 中 Caro Nome 的最差下降个例，均为 5 折中的测试样本。横轴为真实起始秒数，纵轴为预测起始秒数，灰点为基线，蓝点为微调，红色虚线为理想对角线 \(y = x\) 。阅读时请先看蓝灰点到红线的距离，再比较左右两图在首尾段的贴合程度，尤其注意左图中段与右图起始段的差异。

[![原论文 Figure 3：Comparison of predicted word onset times for the finetuned and baseline models on two arias.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/ce938c5b1e85/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/ce938c5b1e85/figure-3.png)

*论文图 3：微调前后在最好与最差两首咏叹调上的预测起始散点与理想对角线对比（原论文 Figure 3）。*

原图像素显示，左图中灰点在 40 至 80 秒区间系统性偏高出红线数十秒，蓝点则紧贴红线，尤其 60 至 120 秒中段几乎落在对角线上，仅在首尾两端仍有上漂，尾部 140 至 160 秒蓝点仍高于红线约 20 秒。右图中灰蓝两色点大多沿红线分布，250 至 350 秒中段贴合紧密，差异主要在起始 50 秒以内，蓝点反而略高于灰点，尾部 400 秒以上两者均略高于红线。两图均为事后挑选的最优与最差个例，代表局部形态，说明微调在部分咏叹调中段带来明显局部增益，但在另一首起始段出现漂移，整体仍受首尾漂移与长时依赖影响。

综合来看，误差与命中率的一致变化表明学习方向正确，符合少样本适应的渐进特征，改善幅度则取决于声学与语言与微调数据的相似程度。论文据此判断，有限暴露能帮助模型适应部分模式，系统差异的完全弥合仍需更多工作。未来工作提出以适配器或 LoRA 等参数高效方式继续探索，并扩大数据集的规模与多样性。工程上在只有少量标注时，可优先保证人声质量与多语言预训练基础，再以逐首误差分布决定是否继续投入标注。

### 数据集边界、复现前提与工程选型建议

数据集的边界首先在于规模与覆盖。24 首近 2 小时的体量适合评测与少样本探索，大规模从零训练深层模型则需进一步扩充。风格集中为意大利咏叹调，时期从 18 世纪早期延续至 20 世纪早期，作曲家与体裁虽有代表性，法语、德语歌剧或其他声乐传统的覆盖有待后续扩展。录音来自网络，设备、混响与乐队配器差异较大，单标注者加音乐学家校验的流程保证了质量，历史词汇与省略现象的转写依赖专门规则，换一批录音或版本可能引入新的偏差。

复现需区分代码、权重与系统三件事。论文正文给出代码仓库链接并称提供微调与实验代码及音频下载脚本，数据集称将发布，本次第三方检查显示该链接可达，归属与长期公开状态以作者后续发布为准。权重依赖第三方预训练模型，包括音乐与语音两类，需按原文说明另行获取。系统层面需自行准备 16 kHz 单通道转换、Praat 标注读取、ARPAbet 到 IPA 转换与 Spleeter 分离等环节，微调超参可沿用 15 个轮次、学习率 1e-5 与累积 4 步的设置，优化器、批大小、随机种子与硬件环境等细节沿用原文已给范围，逐比特还原需补充种子与环境细节。

选型应紧扣评测口径。本工作报告词起始客观误差，人工听测与神经代理分数推断留待后续，字幕观感需结合听测判断。若追求平均误差最小，多语言音乐模型 LA-JPD 更优。若追求 300 ms 容差内命中率，语音模型 MMS-FA 及其分离版本更优，其中分离对 MMS-FA 提升很小，对 WhisperX 提升明显，但 WhisperX 方差大且均值靠后。仅英语音乐模型在此场景表现较弱，部署前需额外适配。少样本微调平均增益很小且部分咏叹调下降，有标注预算时可先扩大曲目多样性，再考虑参数高效微调。

未来工作指向 2 个方向。一是扩大数据集的规模与多样性，纳入更多体裁与语种，使模型能够真正用于训练，评测与训练兼顾。二是以更稳健的适应方法应对古语与歌唱发声的特殊性，例如适配器或 LoRA 等参数高效微调，并补充增强与超参的系统消融。对于刚进入语音音乐方向的研究生，这一案例的启示在于先用统一评测暴露泛化缺口，再以最好与最差个例定位失效模式，最后才讨论是否值得投入训练资源，而大模型的直接迁移效果需经实测验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部录音重采样至 16 kHz 单通道，平均时长 284 秒，最短 125 秒，最长 570 秒，总时长 1 小时 53 分钟，词级标注精确到秒级起止，音素级标签经均匀插值与短时傅里叶变换分帧生成，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：24 首意大利咏叹调，亨德尔 6 首，莫扎特 4 首，罗西尼 3 首，贝利尼 2 首，威尔第 8 首，普契尼 1 首，覆盖 18 世纪早期至 20 世纪早期，音频来自网络以 YouTube 为主，总时长 1 小时 53 分钟，人工逐词标注并经音乐学家校验，每一分钟音乐平均耗费 1 小时 20 分钟，共 19 个工作日，评测用全部 24 首，少样本微调用 17 首训练与 7 首测试的 5 折随机划分
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量、训练步数与耗时，仅给出训练 15 个轮次与梯度累积设置
- **核心超参数与配置**：微调 PLLA 对齐部件 15 个轮次，学习率 1e-5，累积 4 步梯度再反向传播，音频降采样至 16 kHz 单通道，均匀插值生成音素时间戳并插入静音标记，增强含随机半音偏移，高斯噪声因子 0.01，开放语音库房冲激响应混响与频谱掩蔽，优化器与批大小原文未披露
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐、显存或参数量，仅说明音乐模型需分离后人声或内部处理，语音模型对比混音与经 Spleeter 分离后人声两种输入
- **开源产物与协议状态**：论文正文给出代码仓库链接并称提供微调与实验代码及音频下载脚本，数据集称将发布，本次第三方检查显示该链接可达，仅证明该链接被提及且可达，不证明作者资源归属与长期公开状态，权重依赖第三方预训练模型，需按原文说明另行获取
- **附录与补充材料要点**：原文未设独立附录，未来工作提出扩大数据集规模与多样性并尝试适配器或 LoRA 参数高效微调，参考文献列出语音与音乐对齐相关工作，未给出补充消融或许可限制细节

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.8/10** | 创新 6.4/10 | 技术严谨 5.9/10 | 实验充分 7.1/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10
- 排名：后50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.454`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.454/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.454.pdf)
- DOI：`10.18653/v1/2026.lrec-1.454`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：两位音乐学家选曲覆盖18至20世纪三体裁24首近2小时，逐词Praat手工标注经专家校对并配套30加20音素转写规则。

- 核心优势：以RMSE、MAE、MedAE与0.3秒容差PCO统一协议横评五类语音与音乐模型并设Spleeter分离对照，均报告均值加标准误且保留失败示例。

- 主要短板：摘要45%与正文结论44%口径冲突，图1顶部误裁正文残句且像素无箭头与箭头描述不符，存在图文矛盾。

- 主要短板：ALT因一首词数不匹配仅基于23首与其余24首直接比较，且少样本改善在方差范围内未给出显著性检验数值。

- 主要短板：数据集当前仅承诺经GitHub仓库发布尚未实际开放，无微调权重与演示页，核心产物复用支撑不足。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
