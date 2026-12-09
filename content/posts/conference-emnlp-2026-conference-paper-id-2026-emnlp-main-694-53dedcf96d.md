---
title: "TEMPO: Temporally-grounded Multi-task Post-training for Large Audio-Language Models"
date: 2026-11-30
draft: false
description: "针对片段级大模型给不出何时发生的问题，TEMPO 以原子时间词元加时钟感知投影与高斯软标签做两阶段监督微调并用可验证奖励做多任务强化，在约 10,000 组评测上把多说话人识别词错率从 69.7% 降至 43.5% ，代价是定位仍有小幅落后且音乐强化略降。"
tags: ["SFT", "可验证奖励强化学习", "说话人分离标注", "多说话人语音识别", "音频时间定位"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "TEMPO 以统一解码器学习语音与音乐的时间戳"
paper_digest_original_title: "TEMPO: Temporally-grounded Multi-task Post-training for Large Audio-Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.694"
paper_digest_workbench_source_sha256: "5cf976c8b4aa722e9959d9c6b4eb94d964234a6ba64283f40be487ba18de08eb"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.694/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.694.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频时间定位"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对片段级大模型给不出何时发生的问题，TEMPO 以原子时间词元加时钟感知投影与高斯软标签做两阶段监督微调并用可验证奖励做多任务强化，在约 10,000 组评测上把多说话人识别词错率从 69.7% 降至 43.5% ，代价是定位仍有小幅落后且音乐强化略降。"
paper_digest_reader_sections: [{"heading":"片段级模型为何给不出可用的何时发生","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以冻结编码器为底座的三阶段统一流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"原子词元与高斯软目标重建时间的顺序结构","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"合成到真实的课程与面向评测的奖励设计","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"监督微调带来大幅增益而强化提供小幅精修","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融验证课程与损失分工及真实钢琴迁移","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Maryland, College Park, USA"],"name":"Apoorva Kulkarni"},{"affiliations":["University of Maryland, College Park, USA"],"name":"Kaousheik Jayakumar"},{"affiliations":["University of Maryland, College Park, USA"],"name":"Sreyan Ghosh"},{"affiliations":["CNH Industrial India"],"name":"Utathya Aich"},{"affiliations":["University of Maryland, College Park, USA"],"name":"Ramani Duraiswami"},{"affiliations":["University of Maryland, College Park, USA"],"name":"Dinesh Manocha"}]
paper_digest_abstract_sha256: "b4f17b05285935613dc617725d185f8966f3c957429b4595f7463cdd531803a3"
paper_digest_sidecars: {"citation.bib":{"sha256":"a5e8c936902cf45f137237e2b812ed268330bef0c32e2a7dbb992a3d2faa6bf6","url":"/audio-research-portal/client/papers/2026-11-30/conference-53dedcf96da21c9b20d083aa/citation.bib"},"citation.json":{"sha256":"bf653a16eea4b5ec5e3b804249c25b5da09191aa5056d11a9c084ecfde979d02","url":"/audio-research-portal/client/papers/2026-11-30/conference-53dedcf96da21c9b20d083aa/citation.json"},"citation.ris":{"sha256":"5dd4fb1aab4fd82958d5e06568e2acc097090b45d19736a6b1af18a4787c5201","url":"/audio-research-portal/client/papers/2026-11-30/conference-53dedcf96da21c9b20d083aa/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"99cb299df79e7ed143218e680e949ec5adbb6fb7765fc869e0a0a978cdd31046","url":"/audio-research-portal/client/papers/2026-11-30/conference-53dedcf96da21c9b20d083aa/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.694"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.694"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.694"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.694/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.694.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7432729302baed64234c72d397366b52097beb3e8edab6abea55a1008aae0d0b"
paper_digest_api_reader_plan_sha256: "c66fc68df626cfb29429bfd31bc8643e8ad00cbecea73fa3f8a90651b91a7caa"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7f306febd7ac0e4141cb7ac42f13ed8806b0f9f488c81e7e486c30b75c54363e"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b5d00a5112950c42c4b59ef896f4b7bd16e5f182952e6dfbc806aefaaf00ff1a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dfd6de1d9f262a9d5f33c785cff274b40f3f2e954f23e20f63e2cca89018282a"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f379004abd97391323fd11d4713d4be818ea4fb0fa03ffe6f1a4c84fe0cbe35d"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"task","id":"task.multi-talker-asr","label":"多说话人语音识别"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"}]
paper_digest_primary_method: "SFT"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 TEMPO 以统一解码器学习语音与音乐的时间戳

> 英文题目：*TEMPO: Temporally-grounded Multi-task Post-training for Large Audio-Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.694`
> DOI：`10.18653/v1/2026.emnlp-main.694`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.694/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.694.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)；[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Apoorva Kulkarni：University of Maryland, College Park, USA
- Kaousheik Jayakumar：University of Maryland, College Park, USA
- Sreyan Ghosh：University of Maryland, College Park, USA
- Utathya Aich：CNH Industrial India
- Ramani Duraiswami：University of Maryland, College Park, USA
- Dinesh Manocha：University of Maryland, College Park, USA

## 📌 核心摘要

**问题与瓶颈：** 时间戳任务要求把连续音频切为起止区间并配文字标签，输入涵盖最长 60 秒会议语音、15 秒至 30 秒环境声与 30 秒音乐段，输出为带原子时间戳的转写、说话人、事件描述或和弦、乐器与速度标记。现有大音频语言模型多作片段级描述，把整段录音映射为单条字幕，丢弃细粒度边界，在多说话人转写与密集字幕上无法给出可用起止。根本错位有三：文本分词器把数字时间切碎为子词而分散监督；音频编码器特征按帧序号索引而缺失挂钟时间对应；词级交叉熵对所有错误时间戳等罚，与时间交并比评估方向错位。TAC 与 TimeAudio 尝试统一时间戳解码，但仅覆盖部分任务且无公开权重可直接对比。

**核心思路与方法架构：** TEMPO 保留冻结 Whisper-large 编码器与 Qwen2-7B 解码器骨架，增量集中在输出与对齐层：以 0.1 秒分辨率约 601 个原子时间戳词元替代数字子词串，以注入正弦挂钟编码的时间感知投影器替代帧序号位置，以高斯软标签距离感知损失替代纯独热交叉熵，并以合成到真实两阶段课程与 GRPO 可验证时间奖励作后训练。冻结编码器输出步长 0.04 秒帧序列，每帧叠加挂钟正弦编码后经两层 MLP 对齐到语言空间，提示中任务标签决定输出图式，语言模型在 LoRA 适配下自回归生成文字与时间戳，离线分块贪心解码而不作流式约束。高斯目标在真值处居中并以 0.3 秒向邻近词表分质量，总目标为标准交叉熵加 0.5 倍时间损失，使近 miss 获得部分信用并恢复时序序结构。

**关键实验与核心代价：** 在由 AMI、TACOS 与 Slakh2100 等重组的评测上，多说话人识别的字错率 (WER, Word Error Rate, 越低越好 ↓) 从 Qwen3-Omni 的 69.7% 变为 TEMPO 多任务强化学习后的 43.5%，说话人分离的对称平均交并比 (mIoU, mean Intersection-over-Union, 越高越好 ↑) 从 44.4% 变为 71.1%。密集字幕事件 F1 (eF1@IoU0.5, 越高越好 ↑) 从 57.9% 变为 59.3%，音频时间定位 F1 (F1@IoU0.5, 越高越好 ↑) 从 47.4% 变为 46.5%，仍高于 TimeAudio 的 40.1%；音乐和弦 F1 从低于 1% 变为 SFT 的 6.2% 而多任务强化学习后回落至 5.5%，乐器名 F1 为 96.0%，速度准确率为 46.9%。消融显示完整配方是主导收益：在 2,000 例受控子集上距离感知损失将 eF1 从 35.3% 变为 49.9%，时间感知投影器单独使用时分离错误率 (DER, Diarization Error Rate, 越低越好 ↓) 从 98.4% 变为 104.2%，仅与损失联用时才从 86.2% 变为 79.3%；GRPO 将 WER 从 44.7% 变为 43.5%，单任务强化学习反而变为 46.7%，论文未提供延迟与吞吐实测。

**适用边界与深读导览：** 结论成立前提是 0.1 秒固定网格、至多 60 秒离线分块、冻结 Whisper-large 表征与 AMI、AudioSet Strong、TACOS、Slakh2100 分布，网格至多引入 0.05 秒量化误差，远小于 0.77 秒至 1.19 秒边界平均绝对误差 (MAE, Mean Absolute Error, 越低越好 ↓)。未覆盖交叠语音并发分割、100 毫秒以下音素对齐、广义真实混音迁移及多种子显著性与实时验证，音乐训练依赖合成 MIDI 音频，虽在 MAESTRO 真实钢琴上显示迁移但自然泛化待验。深究词元初始化、高斯损失与可验证奖励构造可查阅下文方法概述与附录指标定义、消融与格式失效分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://kaousheik-26.github.io/tempo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 片段级模型为何给不出可用的何时发生

#### 时间缺失与应用制约

大型音频语言模型习惯把整段录音映射为一句描述或一个答案，这种片段级处理保留了是什么却丢弃了何时发生。模型即使识别出说话人、乐器或环境事件，也难以给出区间的起点与终点。会议转写需要区分谁在何时说话，音乐分析需要对齐和弦与速度变化，缺少时间戳会让下游任务无法落地。已有研究显示模型在事件排序、持续时长与起止估计上系统性偏弱，片段级概括把不同时刻的事件压缩为全局总结，难以支撑密集转写与精确定位。补足区间预测因此成为关键能力，评估必须同时考察文本正确性与时间准确性。时间网格的建立需要词元离散化与连续钟表信息的配合，单靠文本监督难以自发形成。

本文聚焦语音、声音与音乐的 5 种任务，它们共享先切分后标注的结构。多说话人语音识别要求给出带时间的转写，说话人日志只输出说话人与起止区间，音频定位根据查询返回对应区间，密集音频描述同时给出事件文字与边界，音乐描述还要输出和弦、乐器进入退出与速度。输入都是音频加提示词，输出都是区间加文字，只是标签体系不同。评估需要同时考察文本与时间两个维度，常用词错率（WER）衡量转写错误，对称平均交并比（mIoU）同时惩罚漏报与误报，边界平均绝对误差以秒为单位衡量起止偏差，三者共同决定时间戳质量。

#### 既有路线不足与统一设计

已有路线难以统一覆盖这些需求。专用系统各自为战，无法共享语义理解能力。最接近的统一模型仅支持部分任务，有的只用合成数据训练密集描述并把转写交给外部识别器，不支持说话人归属的多说话人识别与日志，有的仅做监督训练而任务覆盖有限，还有的只能生成自然语言提及和弦而非结构化标签。零样本大模型在时间定位上失败明显，有的词错率超过 100 % ，有的定位分数不足 5 % ，说明仅靠提示词无法补足时间能力，显式时间监督不可缺少，统一解码器与多任务数据成为必然选择。

TEMPO 把五项任务统一为单个解码器加任务标记的生成问题，标记区分语音识别、日志、描述、定位与音乐，输出格式统一为时间词元加文字。训练语料包含 51,512 条合成样本与 68,456 条真实样本，评测基准包含约 10,000 组问答，覆盖语音、声音与音乐。核心矛盾在于如何让没有时间监督的模型学会精确到 0.1 s 的边界，这需要从词元、特征与损失三处同时改动，原子时间词元建立离散网格，时间感知投影注入钟表信息，距离感知损失恢复序结构。合成到真实课程先校准均匀时间感，再转入真实标注，强化精修直接对齐评测目标而非替代监督增益。

### 以冻结编码器为底座的三阶段统一流程

TEMPO 以 Audio Flamingo 3 为起点，组合冻结的 Whisper-large 音频编码器与 Qwen2-7B 语言模型，两者经由两层多层感知机投影器连接。编码器在全程保持冻结，只更新投影器、时间词元嵌入与语言模型上的低秩适配器。五项任务靠提示词中的专用标记区分，解码器据此切换输出格式，避免为每个任务维护独立模型，单次推理只走一条任务分支。

训练分为合成监督、真实监督与强化精修 3 个阶段。第一阶段用 51,512 条合成数据建立时间校准，第二阶段用 32,726 条真实标注学习自然边界，第三阶段用可验证奖励做 1,000 步多任务强化。以 1 秒音频为例，按 0.04 s 步长可得约 25 帧特征，每帧经时间编码增强后送入投影器，再与文本词元拼接进入语言模型。原文未披露采样率与频谱维度，帧率以 0.04 s 为准。

下面的架构示意从左向右给出三阶段演进，左下对比标准切分与原子时间词元的差异，右下展示时间感知投影的数据流向。阅读时可先看顶部灰色标注的数据规模与阶段名称，再沿箭头追踪音频特征如何汇入语言模型，重点观察虚线框内的汇合位置与符号形态，为理解后文组件打下基础。

[![原论文 Figure 1：Overview of TEMPO, built on Audio Flamingo 3.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7aca8c8a8590/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7aca8c8a8590/figure-1.png)

*论文图 1：三阶段课程与原子词元、时间感知投影的结构示意（原论文 Figure 1）。*

顶部链条显示合成数据、真实数据与多任务奖励依次驱动同一底座演进，规模分别约为 51K 、 33K 与 35K 。左下说明 12.3 等数字若按常规切分会被拆成多个子词，而原子词元用单个符号表示，词表约 601 项。右下说明冻结编码器输出与经学习矩阵变换后的正弦时钟编码相加，再经两层映射得到送入语言模型的向量，编码维度为 64 ，周期覆盖 0.08 s 至 60 s 。

### 原子词元与高斯软目标重建时间的顺序结构

原子时间词元把 0.0 至 60.0 按 0.1 s 步长切分为约 601 个专用符号，每个时间戳对应一次分类决策。新词元的初始向量取其数字切分形式的均值，避免从零开始学习。推理时模型只需输出一个符号即可表示时刻，不再受子词碎片影响，单个归一化分布覆盖全部候选时刻，量化误差至多为 0.05 s ，为精确边界提供离散基础。

时间感知投影器补足帧特征缺失的时钟信息。设第 t 帧特征为输入，正弦编码表示其绝对时刻，时刻按帧序号乘以 0.04 s 得到。编码经可学习矩阵变换后与帧特征相加，再经线性、非线性与线性映射为语言模型输入。编码维度为 64 ，频率按对数间隔覆盖 0.08 s 至 60 s ，使同一投影器兼顾亚秒事件与长时音乐结构，替换原来按帧序号编码的位置信息。

下图上下对比独热目标与距离感知高斯目标，以 12.3 为中心展示邻近时刻的信用分配方式。阅读时可对比上下两排柱体高度，关注下排如何随距离衰减而非一刀切惩罚，左侧远处为大惩罚而右侧近处为小惩罚，理解宽度为 0.3 s 的高斯如何保留时刻顺序。

[![原论文 Figure 2：Standard cross-entropy (top) uses a one-hot target, penalizing all errors equally.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7aca8c8a8590/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7aca8c8a8590/figure-2.png)

*论文图 2：独热目标与高斯软目标的惩罚对比示意（原论文 Figure 2）。*

上排独热目标只在真值处给 1 ，其余全部为 0 ，预测偏 0.1 s 与偏 10.0 s 受到同等惩罚。下排以真值为中心放置高斯软标签，宽度为 0.3 s ，邻近时刻分得部分概率，远处概率迅速衰减。训练目标为常规交叉熵加 0.5 倍的时间辅助损失，概率取自时间词表上的归一化分布。这种设计让梯度指向邻近时刻，学到时刻之间的顺序关系。

### 合成到真实的课程与面向评测的奖励设计

#### 合成校准与真实接续

第一阶段合成数据用于校准时间感。语音部分从公开朗读语料随机取 1 至 4 个说话人拼接到 60 s 画布，得到 8,783 条识别与 8,783 条日志样本，槽位比例均衡并以小间隔与峰值归一化避免偏向，起止时刻均匀散布以防模型记住常见位置。声音部分从环境声音集随机放置 1 至 6 个事件，分别生成 11,962 条定位与 11,984 条密集描述样本，另加 10,000 条音乐样本保证全任务覆盖。定位与描述采用不同类别池以解耦分布，定位中至少半数包含同类重复事件以学习多区间输出，少数整段定位促使模型区分全局与局部，时间戳取值均衡为均匀分布，先学会均匀的时间网格。

第二阶段转入真实标注。会议语音来自 3 套会话语料并切分为至多 60 s 的块，分别形成 16,045 条识别与 16,053 条日志样本，保留重叠与自然对话结构。音频定位用强标签集的起止标注并经大模型改写为自然查询，形成 13,500 条训练样本，把类别标签转为多样问法。密集描述直接采用时间对齐描述集的 9,858 条样本，音乐来自合成多轨数据的和弦、速度与乐器元数据，形成 13,000 条样本。真实总量为 68,456 条，本阶段使用其中 32,726 条。两阶段各训练 2 轮，学习率分别为 0.0001 与 0.00005 ，低秩适配器秩为 128 ，投影器与词元嵌入直接更新，音频编码器始终冻结，语言模型注意力与前馈矩阵随适配器调整。

#### 奖励对齐与冻结边界

强化阶段从两阶段监督检查点出发，用分组相对策略优化直接对齐评测指标。奖励均在 0 至 1 之间，并以格式检查为门控，解析失败则为 0 ，保证格式与内容同时达标。语音识别平均 1 减词错率、对称平均交并比与边界分数，日志平均 1 减日志错误率（DER）、对称平均交并比与说话人标签分数，密集描述平均事件分数、对称平均交并比与文本质量指标（METEOR），定位加入计数比正则，音乐以和弦为主并加权乐器、速度与统计量。边界容差对语音取 1.0 s 、对环境声取 2.0 s ，以适应不同事件的标注噪声，重叠输出以非重叠时间占比做柔性折扣，计数正则权重较小以免掩盖查准与查全的作用。

参数冻结边界清晰，音频编码器始终冻结，语言模型只经低秩适配器调整，梯度不回传到声学前端。强化使用秩为 256 的适配器，训练 1,000 步，每提示采样 8 条，温度为 1.2 ，最大长度为 768 个词元，散度系数为 0.01 。推理采用确定性贪心解码，在相同切分上与对照系统对比，保证比较条件一致。原文未披露流式分块与显存占用，部署吞吐需要另行实测，复现应以两阶段轮数与采样配置为准，不外推未给出的延迟结论。两阶段学习率与预热步数的差异体现了校准与适配的不同目标，强化阶段学习率更低以保护已学到的时间网格。

### 监督微调带来大幅增益而强化提供小幅精修

评测沿用公开划分，密集描述用 TACOS 官方测试 2,000 组，定位将其改写为 5,151 组查询区间对，会议语音在 AMI 会议测试上切分为至多 60 s 的块得到每任务 1,181 组，音乐在 Slakh2100 测试 225 首中切分为 30 s 得到 1,000 组。指标方向为词错率、日志错误率与边界误差越低越好，对称交并比、各类 F1 与准确率越高越好。对称交并比取召回侧与精确侧最优交并比的调和平均，可惩罚过度预测。全部生成结果采用贪心解码，对照系统使用容错解析以排除格式因素。

下表汇总完整监督与多任务强化在五项任务上的原文报告值，并列出同期对照系统的得分。表格同时给出词错率、边界误差与交并比，便于一次看清语音大增益、声音稳步提升与音乐从失效到可用的全貌。阅读时可先看识别与日志两行，再看定位与音乐两行的相对排序，表后一段再提炼趋势与代价。

| 任务 | 完整监督 | 多任务强化 | 同期对照 |
| --- | --- | --- | --- |
| 多说话人语音识别 | WER 44.7% ， MAE 0.77 s ， mIoU 63.8% | WER 43.5% ， MAE 0.76 s ， mIoU 65.8% | WER 69.7% ， MAE 1.12 s ， mIoU 31.6% |
| 说话人日志 | DER 25.4% ， sF1 54.9% ， mIoU 70.5% | sF1 56.3% ， mIoU 71.1% | DER 44.2% ， sF1 31.5% |
| 密集音频描述 | eF1 58.5% ， mIoU 68.3% ， METEOR 22.3% ， 19.0% | eF1 59.3% ， mIoU 68.5% | eF1 43.6% ， mIoU 64.6% |
| 音频定位 | F1 46.2% ， MAE 1.19 s ， mIoU 48.5% | F1 46.5% ， mIoU 49.4% | F1 47.4% ， MAE 1.10 s ， F1 40.1% ， mIoU 46.3% |
| 音乐描述 | 根音 19.6% ， 质量 32.7% ， 和弦 F1 6.2% ， 和弦 mIoU 76.2% ， 乐器 F1 96.3% ， 速度 47.3% | 相对监督略降 | 和弦 F1 低于 1% ， 根音低于 2% |

总体看监督微调贡献了主要增益，多说话人识别词错率从 69.7% 降至 43.5% ，日志说话人标签分数从 31.5% 升至 56.3% ，密集描述与定位稳定超越同期统一模型，音乐从接近失效恢复到可用水平。多任务强化在语音与声音任务上再带来小幅提升，幅度明显小于监督阶段。密集描述的文本质量与对照接近，说明增益主要来自定位而非措辞，强化更像边界精修。

代价与局限同样清晰，音频定位的监督分数为 46.2% ，略低于同期对照的 47.4% ，说明定位仍有噪声边界难题。音乐强化后多数指标略降，提示合成音乐训练的迁移存在上限。全部指标均为客观计算，没有人工听测与置信区间，也未做多种子重复，结论的稳健性依赖大间隔与一致排序支撑，单点最优需要谨慎看待。

### 消融验证课程与损失分工及真实钢琴迁移

课程与组件消融显示合成预热不可或缺但单独不足，仅合成训练时识别词错率高达 94.0% ，日志错误率高达 74.3% ，定位分数仅为 34.3% 。加入真实数据后各项大幅改善，而两阶段串联又优于仅用真实阶段，识别边界误差从 0.85 s 降至 0.77 s ，日志交并比从 70.0% 升至 70.5% 。完整监督配方优于朴素监督，密集事件分数提升约 6.1 个点，定位分数提升约 9.1 个点，强化则在多项任务上小幅跟进，音乐是例外。

为检验合成音乐是否迁移到真实录音，原文在 MAESTRO 真实钢琴上做跨域评测，随机取 1,000 条样本并沿用相同处理流程。下表为原文完整 Table 3 的全部行列，保留根音、质量、乐器与速度四列，便于核对迁移是否在各维度同时成立。阅读时可先看根音与质量两列的相对排序，再看乐器与速度列的绝对水平。

| Model | Root↑ | Qual↑ | Inst F1↑ | Tempo↑ |
| --- | --- | --- | --- | --- |
| AF3 | 0.0 | 0.0 | 98.7 | 19.5 |
| Gemini 2.5 Flash | 9.1 | 22.4 | 96.3 | 17.9 |
| TEMPO | 23.9 | 27.3 | 99.8 | 24.8 |

表中多任务强化后的模型在根音 23.9% 、质量 27.3% 、乐器 99.8% 与速度 24.8% 上均高于冻结对照与前沿闭源模型，说明合成训练学到的和弦与速度线索可在真实钢琴上部分复用。但评测仅限钢琴且样本为 1,000 条，未覆盖自然混音与制作效果，乐器分数本身对照已高达 98.7% ，提升空间有限。原文未报告方差与显著性，跨域结论需要更广曲风验证，不能外推到全部真实音乐。

下面四面板用对数梅尔谱对照真值与预测，左列为成功案例，右列为失败案例。阅读时可先看谱图能量分布，再对比蓝色真值条与浅红预测条的长度与合并情况，重点观察相邻片段是否被合并为一整段。每面板右下角标注了词错率、交并比与文本质量分数，便于将视觉合并与数值下降对应起来。

[![原论文 Figure 3：Qualitative diagnostic examples for ASR and dense audio captioning.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7aca8c8a8590/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7aca8c8a8590/figure-3.png)

*论文图 3：语音识别与密集描述的成功与合并失败案例对照（原论文 Figure 3）。*

成功侧能精确恢复内容与边界，识别案例词错率为 0.0% 且交并比为 0.99 ，起止误差在 0.05 s 以内，密集描述也能逐个定位重复事件。失败侧呈现粒度坍缩，相邻 3 段或 7 段被合并为一段，识别词错率升至 125.0% 且交并比跌至 0.21 ，密集描述交并比仅为 0.04 但文本分数高达 0.99 。这说明残余误差多为边界合并而非语义错误，严重时间失效样本仍能保持正确描述，时间粒度是主要瓶颈。

### 适用边界、复现前提与选型建议

#### 精度与泛化边界

时间分辨率是首要边界，0.1 s 网格对音素对齐与打击乐起音过粗，最大量化误差为 0.05 s。但在五项任务上观测到的边界误差约为 0.77 s 至 1.19 s，评测还带有 0.25 s 容错，量化并非主导误差。需要亚 100 毫秒精度时应采用自适应或更高分辨率表示，当前结论不外推到精细对齐场景，网格加细也未必带来同等收益。残余误差多来自相邻区间合并与边界偏移，即使语义描述正确，时间交叠仍可能很低，优先解决粒度保持更为有效。三项配方分工明确，标记解决切分打散，投影补足流逝信息，损失恢复序结构，分别对应格式、信息与目标断点，缺一则校准难以迁移到真实数据。

编码器与数据构成第二边界，冻结的 Whisper-large 决定了谱与时间表示的上限，更换前端可能改变结论，结果以该编码器为条件。监督全程冻结音频编码器，只训练投影与标记嵌入并以低秩适配微调语言模型，合成阶段先建立校准再用真实数据接续微调，避免一步混训冲淡时间先验。模型未处理音乐、语音与背景声重叠的多域并发，需要联合分割多路并行流，当前设计只针对单流区间标注。音乐训练仅用合成多轨数据，虽在真实钢琴录音上验证了迁移，根音与质量准确率仍有限，自然录音的混音与制作差异仍可能带来落差，广泛部署前需要补充真实曲风测试。单次训练未做多种子重复，稳健性依赖大间隔与受控消融的一致排序支撑，不夸大单点数值差异。

#### 成本与选型建议

复现需要留意成本与开放状态，语言模型约 7B 参数、音频编码器约 0.6B 参数，多次重复成本高，原文未做多种子训练。实验使用 NVIDIA A6000 GPU，监督在单节点 8 卡完成，覆盖合成与真实两阶段各 2 轮，强化跨 2 节点完成 1,000 步采样优化，评测约 10,513 组问答在单卡完成。监督与强化均采用低秩适配，强化从监督终点起步并以可验证时间奖励直接对齐评测目标，采样与多候选只为精修边界而非重学格式。原文给出项目页地址，本次证据未确认代码与权重的可下载状态，附录提供指标定义、消融、提示词与许可说明，可作为复现核对清单，不把第三方页面可达等同于作者开源，来源不足不补造可运行断言。

选型上若目标是补足时间戳能力，应优先采用三项监督配方加合成到真实课程，强化仅作为边界精修且在音乐上需谨慎，音乐指标在精修后略有回落。部署时按 30 s 至 60 s 切分并用贪心解码，配合容错解析处理格式变体，解析失败按最差计分以免高估零样本能力。有试听页时可对照听辨合并与边界偏移现象，不把主观感受替代客观指标，优先看对称平均交并比（mIoU）与边界误差的变化，兼顾文本质量与定位精度的权衡，全面比较未胜出项的代价。实际选型应结合任务密度与边界容差要求，高密度重复事件更依赖损失与投影的配合以保持粒度，稀疏事件则更看重查询改写的覆盖度，音乐合成到真实场景的迁移仍需按曲风补测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与频谱维度，帧步长为 0.04 s ，时间词元分辨率为 0.1 s ，覆盖 0.0 至 60.0 ，正弦编码维度为 64 ，周期范围为 0.08 s 至 60 s ，会议切块至多 60 s ，音乐切块为 30 s ，延迟与 RTF 未披露
- **训练与评测数据**：训练含 51,512 条合成样本与 68,456 条真实样本，真实含会议语音识别 16,045 条与日志 16,053 条等，评测共约 10,513 组问答，含密集描述 2,000 组与定位 5,151 组等
- **算力与训练耗时**：全部实验使用 NVIDIA A6000 ，监督微调使用单节点 8 卡，强化训练使用 2 节点共 8 卡，评测使用单卡
- **核心超参数与配置**：语言模型使用低秩适配器，监督阶段秩为 128 ，强化阶段秩为 256 ，学习率分别为 0.0001 与 0.00005 与 0.00001 ，高斯宽度为 0.3 s ，时间损失权重为 0.5 ，强化每提示采样 8 条，温度为 1.2 ，散度系数为 0.01
- **推理速度与部署开销**：原文未披露 RTF 与显存开销，推理采用确定性贪心解码，最大补全长度为 768 个词元
- **开源产物与协议状态**：原文给出项目页地址，本次证据未确认代码与权重的可下载状态，附录说明数据许可与对照来源
- **附录与补充材料要点**：附录给出词错率与日志错误率与对称交并比等指标定义，含分组消融与格式容错解析与提示词后缀，以及数据与模型许可说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.694`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.694/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.694.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.694`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在AMI、TACOS等公开重组评测上多说话人WER从69.7%降至43.5%、对称mIoU从44.4%提升至71.1%并超越TimeAudio约6-15个百分点。

- 核心优势：提出约601个原子时间戳词元、挂钟正弦投影器与高斯距离感知损失的完整配方并给出明确公式与超参。

- 核心优势：在2000例受控子集上完成逐组件消融并如实报告投影器单独使DER从98.4%退化至104.2%与联用回升的正负证据及格式失效对照。

- 主要短板：音频定位F1为46.5%仍低于Qwen3-Omni的47.4%，音乐强化学习使和弦F1从6.2%回落至5.5%且单任务RL使WER恶化至46.7%。

- 主要短板：音乐仅在合成MIDI上训练且归因于预训练缺音乐数据属推测，未作音乐编码器对照与多种子显著性检验。

- 主要短板：论文明确未提供延迟与吞吐实测且采用离线分块贪心解码而不作流式约束，工程部署价值仅停留于口头主张。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
