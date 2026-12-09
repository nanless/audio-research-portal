---
title: "Decoding Strategies for Diffusion-Based ASR: A Systematic Evaluation of Confidence-Based Thresholding"
date: 2026-11-30
draft: false
description: "本文在同一扩散语音识别基线上系统比较固定数量、静态阈值与动态阈值三种提交策略，发现阈值策略凭借早期大量提交实现更优的词错率与实时率权衡，其中静态阈值在相近准确率下实时率最低，但结论仅限英语朗读训练与有限主干，跨域与极端阈值下优势减弱。"
tags: ["扩散模型", "语音", "语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "置信阈值如何加速扩散语音识别的并行解码"
paper_digest_original_title: "Decoding Strategies for Diffusion-Based ASR: A Systematic Evaluation of Confidence-Based Thresholding"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1829"
paper_digest_workbench_source_sha256: "d8cad25a539f823bf0228f0fac4c4dd256d960f8e37dfa6e2cbc048507730857"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1829/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1829.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文在同一扩散语音识别基线上系统比较固定数量、静态阈值与动态阈值三种提交策略，发现阈值策略凭借早期大量提交实现更优的词错率与实时率权衡，其中静态阈值在相近准确率下实时率最低，但结论仅限英语朗读训练与有限主干，跨域与极端阈值下优势减弱。"
paper_digest_reader_sections: [{"heading":"自回归逐符号生成为何成为语音识别的速度瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结编码器加微调解码器构成的扩散语音识别基线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三类提交准则与负对数似然逐轮诊断的计算方式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"阈值策略在多块大小下取得更优的准确率与速度平衡","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"早期大量提交与高置信集中共同解释速度差异","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"领域偏移与测量口径限定结论的适用边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KAIST, Daejeon, Republic of Korea"],"name":"Jeong Hun Yeo"},{"affiliations":["Google DeepMind, Tokyo, Japan"],"name":"Minsu Kim"},{"affiliations":["KAIST, Daejeon, Republic of Korea"],"name":"Hyeongseop Rha"},{"affiliations":["KAIST, Daejeon, Republic of Korea"],"name":"Yong Man Ro"}]
paper_digest_abstract_sha256: "257fe1bb69854ac4c48fb66406c26eb496a52098bdd4e09281d2ad1db082ae63"
paper_digest_sidecars: {"citation.bib":{"sha256":"328ab9dfa10267a78455913f9f4bfe4367ad7c753687740053b9521e8fff0f0d","url":"/audio-research-portal/client/papers/2026-11-30/conference-d68a13d9b73026b2fc3cd2d2/citation.bib"},"citation.json":{"sha256":"ef067316d7df7d719f7cc09c2b508a38ea949e67e43c64ed1294d80b1f8ce380","url":"/audio-research-portal/client/papers/2026-11-30/conference-d68a13d9b73026b2fc3cd2d2/citation.json"},"citation.ris":{"sha256":"db47116330df69d2420c4c377d919d235307ad589979498eceb05395c2271df0","url":"/audio-research-portal/client/papers/2026-11-30/conference-d68a13d9b73026b2fc3cd2d2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6a6bc3ceeb1368d671e1b41da6dbd4b3a2209dad8ad363f1324dd602db472ad0","url":"/audio-research-portal/client/papers/2026-11-30/conference-d68a13d9b73026b2fc3cd2d2/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1829"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1829"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1829"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1829/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1829.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6a806d74b36aa3664a5680422dfd73ab5e9629ccd988752ce9b9e9b5e965ba98"
paper_digest_api_reader_plan_sha256: "2f9d3a30818f3dae3f9e97eb49a08b4fdbf525dcec6a84c7deaa6a1bdd94dab3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bf0a696ccf8e47092351f3aa2fb741d4ad48df0b749bfd3ec0907f64740f659e"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "42b3009724c157f49dc9ceb09213275cd9423e60c4060139a90b34aac723dc78"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "555ce983035b8684ddf5c058f2e38b45a82f09a4359cae2d9c76d08858eb006f"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3baafefe525953191c097efd0cd92a3a9d25e0e6f6007045f3b33598f504e0ad"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 置信阈值如何加速扩散语音识别的并行解码

> 英文题目：*Decoding Strategies for Diffusion-Based ASR: A Systematic Evaluation of Confidence-Based Thresholding*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1829`
> DOI：`10.18653/v1/2026.emnlp-main.1829`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1829/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1829.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.1/10 | 技术严谨 7.3/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jeong Hun Yeo：KAIST, Daejeon, Republic of Korea
- Minsu Kim：Google DeepMind, Tokyo, Japan
- Hyeongseop Rha：KAIST, Daejeon, Republic of Korea
- Yong Man Ro：KAIST, Daejeon, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 自动语音识别将连续语音映射为文字转写，基于大语言模型的方案精度高，但自回归逐词生成需要反复前向通过大解码器，推理开销大。扩散语言模型提供并行替代路线，在固定掩码画布上迭代预测多个掩码位置并按置信度提交已解掩词元，兼顾语言预训练知识与双向上下文。现有扩散语音识别系统各用一种提交启发式，Whisper-LLaDA 用固定数量而 dLLM-ASR 用静态阈值，未在同一系统下比较，差异来源不明。插入与删除错误破坏跨轮对齐，使逐轮词错率无法直接测量，需要可靠性代理与吞吐量分析定位差距形成阶段。

**核心思路与方法架构：** 本文实质增量是在同一语音编码器与扩散解码器组合上系统比较三种提交规则，其余结构保持一致，以分离策略效应。单条样本沿掩码画布流动，冻结的 Whisper-medium.en 编码器提取语音表示，经卷积下采样与线性映射的轻量时域适配器送入 LLaDA-8B-Instruct 解码器，解码器经 LoRA 微调而编码器冻结。画布长度为 128，按块大小 B 顺序处理块内并行解掩，提交词元后不再更改，遇到序列结束符则剩余位置填结束符并跳过后续块。三种规则按每轮置信度决定提交集合，固定数量取最确信的 k 个，静态阈值提交全部超过 C 的词元并在无达标时保底提交最确信一个，动态阈值按排序置信度选取满足条件式的最大 k。分析沿解码轮次追踪累积负对数似然并以同模型自回归轨迹为参照，同时统计每轮新解掩数与提交时置信分布，解释早期提交与后期精修分工。

**关键实验与核心代价：** 在 LibriSpeech test-clean 上以词错率（WER，越低越好 ↓）与实时因子（RTF，越低越好 ↓）衡量权衡，块大小 4 与静态阈值 C = 0.95 取得 2.81% WER，接近自回归 LLaMA-3.1-8B 基线的 2.78% WER，同时原文报告 1.6 倍 RTF 加速，全并行块大小 128 下静态阈值取得 4.13% WER 并报告相对同一基线的 3.5 倍加速。自回归参照与块大小无关，AR LLaDA-8B 为 2.94% WER 与 0.276 RTF，AR LLaMA-3.1-8B 为 2.78% WER 与 0.160 RTF。跨域块大小 16 比较中，test-other 上静态阈值 6.34% WER 与 0.072 RTF、动态阈值 6.34% WER 与 0.079 RTF，均低于固定数量 k = 2 的 6.88% WER 与 0.134 RTF，TED-LIUM 3 与 AMI-IHM 保持相同排序。匹配 RTF 下静态阈值轨迹最贴近自回归参照并取得 3.07% WER，低于固定数量的 4.47% 与动态阈值的 3.52%。代价侧块大小 32 可比 WER 下静态阈值平均 6.1 轮完成，动态阈值 7.1 轮，固定数量 k = 1 需 32.0 轮，对应 RTF 分别为 0.045、0.054 与 0.298，阈值策略以后期少量低置信精修换取早期大量提交。

**适用边界与深读导览：** 结论成立于英语朗读语音训练的 LibriSpeech 960h 系统与所测块大小、阈值网格内，域偏移下置信集中度下降，AMI-IHM 在高阈值段降幅最大，在 0.99 处低于 GSM8K。未覆盖口音、低资源、多语与自发语音训练条件，域外结果反映未适配的迁移表现，评测均为客观词错率、耗时与前向次数，未涉及主观听测，显著性仅限两组静态与固定数量比较。欲深究训练目标与阈值公式含义可查方法概述，完整扫描数值、Whisper 同机对照与统计检验可查实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 自回归逐符号生成为何成为语音识别的速度瓶颈

基于大语言模型的语音识别在准确率上已达到很高水平，技术路线涵盖自监督预训练、大规模弱监督训练以及引入语言模型知识的解码器建模。然而，推理阶段若采用自回归解码，系统必须从左到右逐个生成文本符号，每一步都要让庞大的解码器执行一次完整前向计算。这种串行依赖使延迟随输出长度线性累积，即使编码器能够并行处理声学特征，整体吞吐仍受解码器调用次数制约，成为落地应用的主要矛盾。

在语言模型普及之前，非自回归语音识别已尝试打破串行束缚，代表性工作包括基于插补与动态规划的 Imputer 、结合掩码预测与连接时序分类的 Mask-CTC ，以及通过迭代重对齐精化假设的 Align-Refine 。这些方法共同特点是并行预测多个位置并多轮精化。近期扩散语言模型将这一并行精化思想重新带回语音识别，模型利用大规模语言预训练获得的语言知识，对掩码位置进行双向并行解码，并依据置信度决定每一轮固定哪些符号。

扩散解码的关键在于提交准则，即每一轮依据置信度分数选择哪些掩码位置解除掩码并在后续轮次中保持不变。已有文献提出固定数量、静态阈值与动态阈值 3 类启发式准则，现有语音识别系统往往只孤立采用其中一种，例如 Whisper-LLaDA 采用固定数量解码，而 dLLM-ASR 采用静态阈值解码。既有工作既未系统比较三者在相同语音识别基线上的准确率与速度，也未解释行为差异的来源，这正是本文要解决的核心问题。

为此，本文将输入定义为语音声学特征与固定长度文本画布，输出定义为解码后的词序列，评价沿用词错率 (WER) 与实时率 (RTF) 两个客观指标，其中实时率定义为总推理耗时除以输入音频时长。由于插入与删除错误会破坏轮次间的符号对齐，无法直接按轮次计算词错率，作者转而用累计负对数似然作为预测可靠性的代理，并用每轮新解除掩码的符号数衡量吞吐，再对比语音与文本任务的置信分布，以揭示早期提交行为的成因。

### 冻结编码器加微调解码器构成的扩散语音识别基线

与最近的 Whisper-LLaDA 基线相比，本文系统保留了相同的实质构成，即以 Whisper-medium.en 作为语音编码器，以 LLaDA-8B-Instruct 作为解码器，并用轻量时序适配器将语音表征投影到解码器嵌入空间。改动主要在评测维度而非模型结构，作者不提出新网络，而是在同一基线上系统比较 3 种提交策略，并引入逐轮不确定性与吞吐诊断。训练时编码器保持冻结，解码器采用 LoRA 微调，适配器参与联合训练，从而将语言知识与声学条件结合。

信号与训练规格方面，系统在 LibriSpeech 960 小时数据上训练 100,000 步，约对应 4.5 个轮次，使用 8 张 NVIDIA RTX A6000 ，耗时约 25.8 小时，随机种子为 10,086 ，优化器为 AdamW ，学习率为 0.0001 ，批量按每卡不超过 12 条语句组织并累积 2 步。解码画布固定为 128 个符号位置，按块大小划分并顺序处理块内扩散去掩码，完全并行对应块大小为 128 。一旦提交结束符，其余位置全部置为结束符并跳过后续块。原文未披露采样率与编码器帧率细节，本文不做推测。

以 1 秒输入为例，端到端数据流可概括为四步。第一步，1 秒语音经冻结编码器抽取声学表征，再经卷积核长为 4 步长为 4 的时序卷积与线性层映射至 4,096 维。第二步，映射后的声学条件与 128 个掩码符号拼接，送入扩散解码器并行预测。第三步，解码器对每个掩码位置输出词表分布并取最大概率作为置信度，提交策略据此选择部分位置解除掩码。第四步，已提交符号在后续轮次中保持不变，未提交位置继续参与下一轮预测，直至填满有效文本并触发结束符截断。原文未披露各中间张量的精确帧数，本文仅保留已披露的画布长度与维度。

训练目标遵循扩散形式，以掩码比例在 0 到 1 之间均匀采样构造带掩码序列，损失为被掩码位置的交叉熵平均，梯度仅更新 LoRA 参数与适配器。推理与计时采用双前缀后缀键值缓存，批量大小为 1 ，在单张空闲 NVIDIA RTX A6000 上测量包含编码器的总耗时，再除以音频总时长得到实时率，同时统计平均每条语句的解码器前向次数作为硬件无关代价。自回归对照包含同一下游扩散模型的从左到右解码，以及相同编码器搭配 LLaMA-3.1-8B 解码器的微调系统。

### 三类提交准则与负对数似然逐轮诊断的计算方式

并行解码的置信度定义在每一轮的掩码位置上。记当前轮上下文与声学条件已知，对仍为掩码的位置，模型给出词表上的条件分布，预测取概率最大的符号，置信度定义为该最大概率值。直觉上，概率越接近 1 ，模型对该位置的判断越集中，不确定性越低，越适合提前固定，反之则应推迟到上下文更完整时再决定。该定义为后续 3 类准则提供了统一比较基础。

固定数量策略每轮在当前掩码位置中取置信度最高的 k 个解除掩码。静态阈值策略解除所有置信度超过阈值的位置，阈值在 0 到 1 之间取值，若无一超过则为保证推进而解除最可信的一个。动态阈值策略先将当前掩码位置的置信度降序排列，再取满足预设不等式的最大数量，预设因子大于 0 ，若无满足则同样解除最可信的一个。越小的数量、越高的阈值或越小的因子意味着越严格的提交标准，通常词错率更低但实时率更高。

由于无法直接按轮次计算词错率，作者用负对数似然作为不确定性代理。对每一轮新预测的符号，定义单点不确定性为其预测概率的负对数，累积不确定性为截至当前轮所有已提交符号在各自提交轮次的不确定性之和，并对解码进度归一化，进度定义为已提交数除以画布长度。作为可靠性参照，同一下游模型还以自回归方式从左到右逐个生成，用其累积负对数似然刻画完整上下文下的理想轨迹，偏离该轨迹越大意味着并行解码因上下文不完整而引入的额外不确定性越多。

吞吐诊断直接统计每轮新解除掩码的符号数，并计算平均停止轮次，用以定位速度差异集中在早期还是后期。置信分布诊断则采用每次只提交最高置信度符号的顺序解码，记录提交时刻的置信度并绘制互补累积分布，即置信度大于等于阈值的符号比例随阈值变化的曲线。块大小覆盖 4 、8 、16 、32 、64 与 128 ，固定数量覆盖 1 到 128 ，静态阈值取 0.8 、0.9 与 0.95 ，动态因子取 1.0 、0.2 与 0.05 ，从而在相同基线上公平比较 3 类策略。

### 阈值策略在多块大小下取得更优的准确率与速度平衡

评测覆盖 LibriSpeech test-clean 测试集 2,620 条约 5.4 小时、test-other 测试集 2,939 条约 5.3 小时、TED-LIUM 3 测试集 1,154 条约 2.6 小时，以及 AMI 会议测试集 12,643 段约 8.7 小时，训练仅使用 LibriSpeech 960 小时。指标为词错率与实时率，前者越低表示转写越准，后者为包含编码器的总耗时除以音频时长，越低表示越快。计时均在单张空闲 NVIDIA RTX A6000 上以批量大小为 1 完成，并启用双前缀后缀键值缓存。自回归参照分别为同一下游模型的从左到右解码，以及相同编码器搭配 LLaMA-3.1-8B 解码器的微调系统，前者在 test-clean 上为 2.94% 与 0.276 ，后者为 2.78% 与 0.160 。

下表先看解码器主干泛化，块大小为 32 ，静态阈值取 0.95 ，动态因子取 0.2 ，固定数量取 4 ，上半对应 test-clean ，下半对应 test-other ，各含 LLaDA-8B 与 Dream-7B 两种主干。每个单元格同时报告词错率与实时率，括号内为实时率，表头已标明单位，数据格保留原文写法。该对比保留了固定数量这一可运行对照，便于判断阈值策略的增益是否依赖特定主干。

| Test set Backbone | Static (C=0.95) | Dynamic (f=0.2) | Fixed-k (k=4) |
| --- | --- | --- | --- |
| LLaDA-8B | 3.11 (.045) | 3.12 (.054) | 3.91 (.080) |
| test-clean |  |  |  |
| Dream-7B | 3.62 (.050) | 3.59 (.055) | 4.36 (.076) |
| LLaDA-8B | 6.45 (.066) | 6.43 (.075) | 7.60 (.087) |
| test-other |  |  |  |
| Dream-7B | 6.81 (.070) | 6.80 (.075) | 7.79 (.081) |

从数值看，test-clean 上 LLaDA 主干静态为 3.11 与 0.045 ，动态为 3.12 与 0.054 ，固定数量为 3.91 与 0.080 ，Dream 主干趋势相同，test-other 上阈值同样领先固定数量约 1 个百分点以上。在词错率接近时静态实时率比动态低 6.7% 到 16.7% ，且平均前向次数也更少，说明优势并非偶然。接下来看跨数据集泛化，块大小为 16 ，静态取 0.95 ，动态取 0.2 ，固定数量取 2 ，覆盖域内朗读、域外备稿演讲与域外自发会议 3 种条件。

| 测试集 | 静态阈值 0.95 WER (%) (RTF) | 动态阈值 0.2 WER (%) (RTF) | 固定数量 2 WER (%) (RTF) |
| --- | --- | --- | --- |
| test-other | 6.34 (.072) | 6.34 (.079) | 6.88 (.134) |
| TED-LIUM 3 | 10.96 (.059) | 10.97 (.066) | 11.21 (.131) |
| AMI-IHM | 25.78 (.167) | 25.79 (.172) | 26.04 (.226) |

该精简表显示阈值策略在 3 个测试集上同时取得更低词错率与更低实时率，静态比动态在词错率相近时实时率低约 3% 到 11% ，但绝对词错率随领域偏移明显上升，从 6.34% 升至 10.96% 再到 25.78% 。为看清完整权衡，下面六面板图展示 test-clean 上块大小 4 、8 、16 、32 、64 与 128 的词错率随实时率变化，横轴为实时率，纵轴为词错率，越靠近原点越好，图中按从左到右加严的顺序连接各策略点，蓝色圆点为固定数量，黄色方块为静态阈值，绿色三角为动态阈值。

[![原论文 Figure 1：WER–RTF trade-off across decoding strategies and block sizes in DLM-based ASR.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/42e28b888cbb/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/42e28b888cbb/figure-1.png)

*论文图 1：六种块大小下三策略与自回归参照的词错率随实时率变化，越近原点权衡越优（原论文 Figure 1）。*

图中蓝色固定数量曲线从左上高词错率陡降至右下低词错率，跨度远大于阈值点簇，阈值点多集中在左下低词错率低实时率区域。在块大小 8 与 16 面板中黄色静态点常略位于绿色动态点左侧，表明相同准确率下更快。块增大时整体向更快但固定数量高词错率方向扩展，而静态在块 4 取 0.95 时达 2.81% 与 0.100 ，接近自回归对照的 2.78% 与 0.160 ，实现约 1.6 倍加速，全并行时达 4.13% 与 0.046 ，实现约 3.5 倍加速。块 64 以内加严标准均降低词错率但升高实时率，符合预期权衡。

### 早期大量提交与高置信集中共同解释速度差异

为解释最终效率与准确率差距的来源，作者将分析推进到轮次内部，归一化进度取前 32 个文本位置且仅统计至少 32 个符号的语句，进度为 1 表示 32 个位置全部解除掩码。逐轮词错率因对齐断裂无法直接测量，故用累计不确定性轨迹、每轮吞吐与提交时刻置信分布 3 组证据相互印证。以下 3 组曲线分别对应不确定性随进度的累积、相同准确率下的每轮新解掩码数，以及跨语音与文本任务的置信互补累积分布。

先看累计不确定性随解码进度的轨迹，图中分 4 个面板，横轴为解码进度 0 到 1 ，纵轴为累计不确定性，橙色星形为自回归参照，其终点词错率为 2.94% 。面板 a 为固定数量不同数量，面板 b 为静态不同阈值，面板 c 为动态不同因子，面板 d 为块 8 下相同实时率的三策略对比，其中固定取 4 词错率为 4.47% ，静态取 0.9 词错率为 3.07% ，动态取 1.0 词错率为 3.52% 。终点与参照的纵向差距越大，对应词错率往往越高，曲线尾段多变陡，暗示后期提交了更多低置信符号。

[![原论文 Figure 2：Cumulative uncertainty trajectories over decoding progress.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/42e28b888cbb/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/42e28b888cbb/figure-2.png)

*论文图 2：四面板累计不确定性随解码进度变化，橙色星形为自回归参照轨迹（原论文 Figure 2）。*

像素显示面板 a 中数量为 16 的曲线终点超过 5 ，远高于参照约 1.5 ，对应词错率 7.35% ，而数量为 2 的曲线终点约 2 ，对应 3.44% 。面板 d 中静态轨迹最贴近橙色参照并取得最低词错率，固定数量全程偏高。语句级 Spearman 相关在 test-clean 为 0.627 ，样本量为 2,620 ，在 test-other 为 0.672 ，样本量为 2,939 ，支持累积不确定性与词错率正相关，但作者明确不以跨配置相关作为主要证据，尤其在近单次全并行时多符号基于大面积掩码提交。下面看吞吐，横轴为解码轮次，纵轴为每轮新解除掩码数，虚线标出平均停止轮次。

[![原论文 Figure 3：Per-round token throughput under comparableWER settings.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/42e28b888cbb/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/42e28b888cbb/figure-3.png)

*论文图 3：相近词错率下每轮新解除掩码数与平均停止轮次，静态首轮提交最多（原论文 Figure 3）。*

该吞吐图在相近词错率 3.05% 到 3.12% 下比较三策略，静态取 0.95 实时率为 0.045 ，动态取 0.2 为 0.054 ，固定取 1 为 0.298 。黄色静态首轮提交约 12 到 13 个符号，绿色动态首轮约 8 到 9 个，随后快速衰减至 1 左右，蓝色固定恒为 1 。平均停止轮次分别为 6.1 加减 3.6 、7.1 加减 3.5 与 32.0 加减 0.0 ，与实时率排序一致，差异集中在早期重启动模式。下面看置信互补累积分布，横轴为置信阈值 0.5 到 1.0 ，纵轴为置信度大于等于阈值的已提交符号比例，含 4 条语音曲线与 4 条文本曲线。

[![原论文 Figure 4：Complementary cumulative distribution function (CCDF) of token confidence scores.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/42e28b888cbb/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/42e28b888cbb/figure-4.png)

*论文图 4：语音与文本任务提交时刻置信度的互补累积分布，语音曲线更集中于高置信（原论文 Figure 4）。*

图中上方 3 条语音曲线在 0.85 到 0.95 区间始终位于所有文本曲线之上，阈值 0.90 处 test-clean 有 94.8% 符号超过阈值，test-other 为 89.2% ，而数学推理为 72.0% ，摘要为 44.1% ，机器翻译更低。TED-LIUM 3 紧贴 LibriSpeech ，AMI-IHM 下降最大但在 0.85 到 0.95 仍高于文本任务，到 0.99 极端处则跌至 40.4% ，低于数学推理的 50.7% ，说明极高置信集中对声学条件更敏感。动态准则随一次选择数量增大而要求置信度趋近于 1 ，因而越选越多时越受限，固定数量则受每轮预算硬约束，这与观察到的早期提交差异一致。

### 领域偏移与测量口径限定结论的适用边界

本文结论成立于明确边界内，所有系统仅在 LibriSpeech 960 小时上训练，TED-LIUM 3 与 AMI-IHM 均未做领域内适配，因此其结果反映的是朗读训练模型的跨域表现，而非备稿演讲或自发会议上重新训练后的性能。评估覆盖英语朗读与会议英语，未验证口音语音、低资源语言、多语种识别或直接在自发语音上训练的模型。仅比较 LLaDA-8B 与 Dream-7B 两种主干，置信集中在领域偏移下减弱，AMI-IHM 已明显低于 LibriSpeech 测试集，极端阈值处甚至低于文本任务，提示规律能否推广到更广泛声学与语言条件仍是开放问题。

测量与统计口径同样限定解读，延迟均在单张空闲显卡、批量大小为 1 、启用双缓存条件下测得，未验证流式分块、并发多路或端侧部署。评测完全基于词错率与实时率及平均前向次数，未涉及人工听测的平均意见分或比较平均意见分，神经代理指标亦未使用，这对语音识别是恰当口径，但不应外推为听感质量。统计验证仅限两组配对比较，即块 16 下静态对固定数量 2 降低 0.54 个百分点，区间为 0.44 到 0.64 ，以及对数量 4 在近似等计算下降低 1.47 个百分点，区间为 1.25 到 1.65 ，均经 10,000 次自助重采样，p 小于 0.0001 ，作者明确将显著性主张限制于此。

复现核对上，原文披露了完整训练配置，包括卷积适配器、LoRA 秩为 16 、缩放为 32 、丢弃率为 0.05 、余弦衰减与 500 步预热及单一种子 10,086 的单次运行，硬件为 8 张显卡训练约 25.8 小时，Dream 变体仅替换解码器其余不变。原文未披露代码、权重与演示的公开状态，不作已公开断言。与 Whisper 对照显示块 16 静态接近中杯贪心而实时率更低，大杯词错率更低但实时率更高，故本文意在情境化绝对性能而非宣称最优准确率。工程选型上，若目标是在接近自回归准确率下降低实时率，静态阈值 0.95 搭配小块是稳妥起点，增大块可换速度但损失准确率，未来可着力降低后期精化成本。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧移与码率，解码画布为 128 个符号，块大小取 4 、8 、16 、32 、64 与 128 ，计时批量为 1 并含编码器耗时
- **训练与评测数据**：训练仅用 LibriSpeech 960 小时，评测用 test-clean 2,620 条 5.4 小时、test-other 2,939 条 5.3 小时、TED-LIUM 3 测试 1,154 条 2.6 小时、AMI-IHM 测试 12,643 段 8.7 小时，文本任务用 GSM8K 与 CNN 与 WMT19 各 500 例作置信对比
- **算力与训练耗时**：训练用 8 张 NVIDIA RTX A6000 约 25.8 小时，延迟测量用单张空闲 NVIDIA RTX A6000 ，批量大小为 1 ，启用双前缀后缀键值缓存
- **核心超参数与配置**：优化器为 AdamW ，学习率为 0.0001 ，余弦衰减预热 500 步共 100,000 步，LoRA 秩为 16 缩放为 32 丢弃率为 0.05 ，适配器卷积核长为 4 步长为 4 后接线性至 4,096 维
- **推理速度与部署开销**：实时率定义为总耗时除以音频时长，静态在 test-clean 块 4 取 0.95 时为 0.100 ，块 16 时为 0.052 ，全并行时为 0.046 ，平均前向次数静态最少，动态多 0.4 到 1.2 次
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开状态，不作已公开断言，复现需依据附录训练与推理配置自行搭建
- **附录与补充材料要点**：附录给出训练配置全表、各块大小的词错率与实时率全量扫描、test-other 的平均前向次数权衡、与 Whisper 中杯与大杯的对照、跨任务置信统计与自助统计验证细节

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 6.1/10 | 技术严谨 7.3/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 6.6/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1829`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1829/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1829.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1829`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：阈值策略在多数据集与双解码器主干下WER与RTF均优于固定数量，静态阈值在相近精度下RTF低3%到16.7%。

- 核心优势：同一语音编码器与扩散解码器组合下控制变量比较三种提交规则，并给出置信度与累积不确定性完整公式。

- 核心优势：配对自助检验与话语级Spearman相关佐证阈值优势，并明确将显著性限定在两组比较内。

- 主要短板：除非另述均为单次运行，重复变异性未报告，训练随机性对权衡曲线影响无法评估。

- 主要短板：统计显著性仅限两组静态与固定数量比较，不支持推广到全部块大小与阈值网格。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
