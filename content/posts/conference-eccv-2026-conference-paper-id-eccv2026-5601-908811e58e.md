---
title: "Music-to-Dance Generation via Atomic Movements"
date: 2026-11-29
draft: false
description: "针对端到端音乐舞蹈生成缺乏段落级结构连贯性与可编辑性的问题，本文提出先由离散扩散规划器面向完整音乐输出原子动作符号乐谱再由连续扩散补全器重建动作并合成过渡的两阶段框架，在 AIST++ 上以 25.26 的运动误差、0.2470 的节拍分数与 26.6 的结构分数领先所有对比方法，代价是依赖离线构建的原子动作词表、外部视觉语言模型与两步推理流程。"
tags: ["聚类与类别匹配", "扩散模型", "音乐", "音乐驱动演奏动作生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以原子动作为词表重写音乐到舞蹈的生成与编辑流程"
paper_digest_original_title: "Music-to-Dance Generation via Atomic Movements"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5601"
paper_digest_workbench_source_sha256: "7a2ca7d1877edef5984c0ac8d6dfdf01a4512e5021cdb7a264d446d01aa9315b"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/5601"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11622.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对端到端音乐舞蹈生成缺乏段落级结构连贯性与可编辑性的问题，本文提出先由离散扩散规划器面向完整音乐输出原子动作符号乐谱再由连续扩散补全器重建动作并合成过渡的两阶段框架，在 AIST++ 上以 25.26 的运动误差、0.2470 的节拍分数与 26.6 的结构分数领先所有对比方法，代价是依赖离线构建的原子动作词表、外部视觉语言模型与两步推理流程。"
paper_digest_reader_sections: [{"heading":"真实编舞的结构重复性与逐帧映射的结构缺失","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先规划符号乐谱再补全连续运动的两阶段总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从切分到聚类再到语义细分的原子动作词表构建","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"离散符号规划与连续过渡生成的扩散建模与训练约束","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"在 AIST++ 上的评测口径与结构连贯性收益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"粒度、后处理与检索策略如何影响保真度与多样性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可控编辑的前提、未验证条件与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Wangxuan Institute of Computer Technology, Peking University"],"name":"Xinhao Cai"},{"affiliations":["School of Electronics Engineering and Computer Science, Peking University"],"name":"Yixuan Sun"},{"affiliations":["Wangxuan Institute of Computer Technology, Peking University"],"name":"Minghang Zheng"},{"affiliations":["National Institute of Health Data Science, Peking University","State Key Laboratory of General Artificial Intelligence, Peking University"],"name":"Qingchao Chen"},{"affiliations":["State Key Laboratory of General Artificial Intelligence, Peking University","Beijing Institute for General Artificial Intelligence"],"name":"Xin Jin"},{"affiliations":["State Key Laboratory of General Artificial Intelligence, Peking University","Beijing Institute for General Artificial Intelligence","School of Intelligence Science and Technology, Peking University"],"name":"Song-Chun Zhu"},{"affiliations":["Wangxuan Institute of Computer Technology, Peking University","State Key Laboratory of General Artificial Intelligence, Peking University"],"name":"Yang Liu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"487b3048c4424cbcf7d498760faad1098f556645ec8288f844faec2dd1f58877","url":"/audio-research-portal/client/papers/2026-11-29/conference-908811e58ea1b664d0250711/citation.bib"},"citation.json":{"sha256":"1c128a2ab4405b694746613c71c171e181c2543a92319b8345184a08ed903710","url":"/audio-research-portal/client/papers/2026-11-29/conference-908811e58ea1b664d0250711/citation.json"},"citation.ris":{"sha256":"09ecb357eea83d37c350142c43efe418034085e4fdace3e0dd6d4a9e8b34258e","url":"/audio-research-portal/client/papers/2026-11-29/conference-908811e58ea1b664d0250711/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"272cc914e364726c06ba97eb99b8a178d685f6d9b1479356d825f8db7cb3466d","url":"/audio-research-portal/client/papers/2026-11-29/conference-908811e58ea1b664d0250711/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5601"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/5601"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11622.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c57387fa3992f90dcc64cba6ab2c10d0e439d32f1bb6b7f70314aeb8526e17bf"
paper_digest_api_reader_plan_sha256: "3adbe10b174d1317b950a33a439ac86cbee75ab9abbacafd35a1b085832f6517"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c7aa8e59150a20fe1002dc44fce30e817e1dac588e939607f157553f7cb7da8e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "159b43bb6d3224893167cd8f815a680aa24b29e1a0cfe2254dd11e54b2c9e379"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f53b71e6f79edd7597989f48e061fa595be16bbe369fad59a1350be38f434988"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.clustering","label":"聚类与类别匹配"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 以原子动作为词表重写音乐到舞蹈的生成与编辑流程

> 英文题目：*Music-to-Dance Generation via Atomic Movements*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5601`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5601) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11622.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 7.0/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 5.3/10 | 工程/实践 5.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xinhao Cai：Wangxuan Institute of Computer Technology, Peking University
- Yixuan Sun：School of Electronics Engineering and Computer Science, Peking University
- Minghang Zheng：Wangxuan Institute of Computer Technology, Peking University
- Qingchao Chen：National Institute of Health Data Science, Peking University；State Key Laboratory of General Artificial Intelligence, Peking University
- Xin Jin：State Key Laboratory of General Artificial Intelligence, Peking University；Beijing Institute for General Artificial Intelligence
- Song-Chun Zhu：State Key Laboratory of General Artificial Intelligence, Peking University；Beijing Institute for General Artificial Intelligence；School of Intelligence Science and Technology, Peking University
- Yang Liu：Wangxuan Institute of Computer Technology, Peking University；State Key Laboratory of General Artificial Intelligence, Peking University

## 📌 核心摘要

**问题与瓶颈：** 音乐驱动舞蹈生成以音乐序列为输入，以与之对齐的三维人体动作为输出，论文设定音乐长度为 L 时舞蹈长度为 F 且满足 F 等于 L 与固定帧率的乘积。真实编舞先规划可复用动作单元及其时序，再由舞者细化衔接与表现，音乐与动作均呈现跨小节的重复与变奏结构。现有端到端路线把任务当作稠密帧到帧的序列翻译，VQ 类词表只对应极短片段而近似静态姿态，扩散类方法受限于短时窗感受野而只能学习局部节拍对齐。这种建模丢掉了动作的过程性、重复性与可组合性，因而长段落易出现结构松散与过度平滑，且缺乏可解释的符号层供编辑。

**核心思路与方法架构：** 与最接近的端到端扩散基线相比，实质增量是引入可解释原子动作词表并把生成解耦为全曲符号规划加局部连续补全，保留扩散合成能力而新增结构层。沿单条音乐样本看，预训练音乐编码器先把整首音乐编码为条件特征，离散去噪扩散规划器据此为每一帧预测 0 至 K 的标号，其中 0 表示过渡，其余表示 100 类原子动作之一，经滑动窗口多数投票与最短时长合并消除碎片后形成符号舞谱。随后系统按预测时长以时长最近原则从原子库检索代表性片段并重缩放到目标长度，以掩码噪声覆盖原子段而过渡帧保持未初始化，再由条件去噪扩散补全器在音乐与草稿约束下重塑原子动作并合成过渡，同时以边界前后姿态差惩罚保证平滑。该设计让第一阶段捕捉乐句级结构，第二阶段兼顾多样性与连贯性，规划器与补全器均采用 512 维隐向量、8 层 Transformer、8 个注意力头与 1024 维前馈的结构并分别训练，TMR 与音乐编码器为预训练引入，原文未说明是否冻结，Gemini 标注仅作离线分析而不参与梯度更新。

**关键实验与核心代价：** 在 AIST++ 数据集上的定量比较中，本文方法对最强可比基线实现超越，运动保真度越低越好，FIDk 从 Bailando 的 28.16 降至 25.26，FIDg 从 9.62 降至 9.03。节拍对齐得分 BAS 越高越好，从 Lodge 的 0.2423 升至 0.2470，结构一致性 R 从 18.2 升至 26.6，运动多样性 Divk 为 8.01 而真值为 8.19，Divg 为 6.69 而真值为 7.45，呈现接近真值的多样性。论文未提供人工主观 MOS 或 ABX 听测与舞蹈观感评分，仅以 FID、Div、BAS、R 与 MultiModality 等客观与代理指标论证自然度与对齐，代理指标与人工感知的对应关系未经验证。主导收益来自语义重聚类与规划后处理，100 类下 LLM 重聚类把 FIDk 从 30.11 降至 25.26、R 从 23.3 升至 26.6，后处理把 FIDk 从 25.26 降至 24.02、R 从 26.6 升至 27.5，而允许重塑的弹性补全虽把 MultiModality 从固定拼接的 1.43 提升至 2.25，却使 FIDk 从 24.13 回升至 25.26，构成保真度与多样性的直接代价。

**适用边界与深读导览：** 结论成立前提是 AIST++ 的 5.2 小时、10 种舞风与 30 名受试者分布，未验证跨数据集、跨舞风泛化、长时稳定编舞与实时部署能力，且原子切分与聚类质量决定规划上限。论文未提供在线演示或试听页，深读可对照下方方法概述查 D3PM 规划与 DDPM 补全的公式含义与掩码机制，对照实验结果查主表与四组消融的取舍。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/oceanflowlab/AtomicDance> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 真实编舞的结构重复性与逐帧映射的结构缺失

音乐到舞蹈生成的输入是长度为 \(L\) 的音乐条件 \(M_{1:L}\)，目标是生成长度为 \(F\) 的舞蹈序列 \(X_{1:F}\)，两者满足 \(F = L \times R_{F}\)，其中 \(R_{F}\) 为固定帧率。理想输出兼具运动自然性与音乐表达性，可用于虚拟演出、交互艺术与智能编舞。已有主流路线将其视为稠密帧映射，直接学习音乐到关节轨迹的对应，关注节拍对齐或局部节奏一致，典型代表包括跨模态 Transformer 自回归、量化自编码加自回归以及短窗扩散生成。

编舞与音乐理论强调作品围绕离散、可复用、有意义的单元组织，编舞师先规划基本单元序列与时序，舞者再打磨过渡与表现变化。现有神经方法多为端到端序列到序列翻译，量化码本每个离散码仅对应极短片段，解码结果接近静态姿态而缺少过程信息，扩散方法又常在短时间窗内训练，感受野受限而难以捕捉长程结构。结果是短片段看起来平滑，但跨段落缺乏连贯设计，难以形成可复述的结构布局。

本文假设复杂舞蹈可表示为原子动作的序列，原子动作被定义为可重复、带变化、可自由组合的基本运动过程。判定标准包括具有清晰过程而非单帧静态姿态，能够在节奏、力度、幅度与方向上重复并演化，可通过语言自然描述以支持检索与标注。踢腿包含重心转移、伸腿与回收的完整事件即为典型例子，单帧伸腿或极短抖动则不构成完整事件，重复与变化并存使词表既丰富多样又统一。

为了建立直觉，下面一幅示意图对比了真实作品的结构性与现有方法的简化处理。阅读时可先关注左侧乐谱下方的重复标记与右侧人体序列上方的红色框线，理解音乐重复乐句与相似或对称原子动作如何对应，再看下方无结构标注的连续序列为何显得平滑却缺乏可指称的单元划分，这正是后续两阶段设计的动机所在。

[![原论文 Figure 1：(A) There exists explicit repeated patterns in music and choreography.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2cd2264c1c8a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2cd2264c1c8a/figure-1.png)

*论文图 1：真实音乐与编舞的结构重复和现有端到端方法的结构缺失对比（原论文 Figure 1）。*

该图上半部分用红色框标出两组相似动作，箭头强调其对称与重复关系，下方文字点明真实音乐与编舞具有高度结构化构成。下半部分展示现有端到端方法生成的连续人体序列，没有显式分段与复用标记，文字直指其忽视内部组织。像素中乐谱重复段与动作重复段的对应关系清晰，而下半序列动作变化细碎，缺少可命名的完整过程，这与正文批评短时对应、缺乏段落连贯的判断方向一致。

### 先规划符号乐谱再补全连续运动的两阶段总体设计

与最近的扩散与量化路线相比，本文保留音乐条件驱动连续运动的思想，但将单步稠密映射拆为符号规划与运动补全两个阶段。第一阶段面向完整音乐输出逐帧符号标签，确定原子动作类型、位置与持续时长，第二阶段面向局部音乐周期重建原子动作并合成过渡。原文仅给出符号关系与隐空间 512 维等网络规格，未披露音频采样率、帧长步长与码率等信号参数，通道与特征维度也未完整交代，复现时需以代码为准。

教学例子：取 1 秒音乐片段作为贯穿样本，其音乐条件长度记为 \(L\)，对应舞蹈帧数记为 \(F\)，两者满足 \(F = L \times R_{F}\)。完整音乐输入经预训练音乐编码器得到音乐特征，记为音乐条件向量，规划器以该向量为条件输出长度为 \(F\) 的符号序列，每一帧标注为过渡或某一类原子动作，从而确定类型、位置与持续时长，符号层离散可读便于后续编辑。

随后系统按符号序列从原子动作库中检索代表性片段，选择时长最接近预测长度的样本并缩放到目标时长，填入对应帧区间得到粗草稿，其中原子段已有动作、过渡段仍为空。补全生成器对原子段施加掩蔽噪声以保留语义并引入变化，对过渡段视为纯噪声以全新合成，在局部音乐条件约束下去噪重建，最终输出包含平滑过渡与带变化重建动作的完整序列，用户可直接改类型、调时长或重组段落。

下一幅总体框架图分上下两栏展示上述两阶段，阅读时可沿从左向右的箭头追踪数据流，先看上方规划器如何将真实符号计划加噪再在音乐条件下还原为结构连贯的计划，再看下方补全器如何将动作与过渡分别加噪后重建为预测序列，注意音乐编码器在两阶段的不同输入范围与冻结标识。

[![原论文 Figure 2：The framework of our method. We propose a two-stage pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2cd2264c1c8a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2cd2264c1c8a/figure-2.png)

*论文图 2：两阶段生成框架：完整音乐规划符号计划再补全平滑过渡（原论文 Figure 2）。*

像素中上方左框为真实原子动作计划，绿色框为原子段、虚线框为过渡段，经加噪后送入中央黄色规划器，音乐编码器自下而上提供完整音乐条件，右框输出带长度标注的原子动作计划，并标注结构连贯与节奏对齐目标。下方左框为原子动作计划，经检索后分为动作与过渡两路，分别施加掩蔽噪声与纯噪声后送入黄色补全器，右框输出带平滑过渡与重建变化的预测序列。图中火焰与雪花符号区分训练更新与冻结复用，但原文未给出完整的参数冻结边界。

### 从切分到聚类再到语义细分的原子动作词表构建

为满足清晰过程、重复多变与语义可解释 3 条标准，词表构建分为切分、聚类与组内再聚类三步。切分沿用时序事件提议思想，对 I3D 视觉特征计算帧间余弦相似矩阵并拼接归一化帧序号，聚类后在标签跳变处放置切点，再将短于最小长度的片段与较短邻段合并，从而得到自包含的运动事件，避免单帧姿态或过短抖动破坏过程完整性。

每个片段经预训练 TMR 运动编码器映射至运动文本联合空间，再做 K 均值聚类以发现跨作品重复的原型。TMR 在 HumanML3D 上经文本运动对比学习训练，描述偏向高层动作而非舞蹈细节，因而能将高层相似片段归拢并保留类内差异。研究仅保留近簇中心的高置信片段，舍弃边缘模糊点，最终在 AIST++ 上得到 100 类原型，平均每类含 268.57 个片段，保证学习稳健的类别表示。

为提升可解释性，每类原型先按舞蹈流派预拆分，再由标注模型对每段生成细粒度自然语言描述，涵盖标志性姿态与运动动态，并借助 PoseScript 对运动节拍关键帧的描述作为辅助线索。推理模型在组内迭代挑选互相似描述子集并提炼为简洁语义标签，直至未分组片段低于阈值，平均每组得到 7.3 个子原型、每个含 31.8 个样本，兼顾细粒度与数据密度，右侧示例展示双臂伸展等可命名类别。

下一幅发现流程图分三行对应上述三步，阅读时可从左向右跟随箭头，先看切分器如何将舞蹈视频变为离散片段并经描述器得到文本，再看聚类如何将全部片段汇为可重复原型，最后看语义聚类如何将单个原型细分为更可解释的子类，右侧两组人体示例可对照标签理解变化与复用。

[![原论文 Figure 3：The framework of our atomic movement discovery.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2cd2264c1c8a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2cd2264c1c8a/figure-3.png)

*论文图 3：原子动作发现三步：切分、聚类与组内语义再聚类流程（原论文 Figure 3）。*

像素中第一行展示切分器输入舞蹈视频，经视觉特征区分与事件完整性约束得到带时长标注的片段，再经视觉语言描述器输出跨腿前弯、手臂外展等文本。第二行展示全部视频片段经运动特征聚类汇入黄色椭圆原型，标注跨视频可重复模式与原子间变化。第三行展示单个原型经语义聚类拆为弯曲伴随交叉腿与弯腰再起等子类，并明确标出舍弃离群点。右侧上下两组示例分别对应双臂伸展与侧举单手，同一原型内姿态相似但幅度朝向存在变化。

### 离散符号规划与连续过渡生成的扩散建模与训练约束

规划阶段将每帧标签建模为离散扩散过程，类别总数为 K 类原子动作加 1 类过渡标记。前向过程按转移矩阵以保留概率维持原标记或以互补概率替换为均匀随机类别，多步之后趋于均匀分布。反向过程由基于 Transformer 的离散去噪扩散模型参数化，以音乐特征与扩散步数为条件预测类别分布，训练最小化变分目标，推理从均匀随机序列出发逐步采样直至零步，得到规划符号序列。

由于连续原子段内任一错标帧都会割裂规划结果，推理后加入轻量后处理。先做滑动窗口多数投票以消除孤立帧错误，再用最小时长合并启发式检测异常短段并将其重分配给语义最相容的邻段。该两步提炼在保留真实边界的同时纠正过切分，使原子级计划更稳定连贯，并为后续补全提供更可靠的边界，避免碎裂标签引入抖动。

补全阶段先按预测标签检索库中时长最接近的样本并缩放到目标长度，形成原子段已填、过渡段留空的粗草稿。前向扰动将干净运动映射为含噪版本，反向由去噪网络预测干净信号，条件包括局部音乐、粗草稿与控制原子段噪声比例的掩蔽权重。原子段施加适度掩蔽噪声以保留语义并引入变化，过渡段视为纯噪声以全新合成，从而兼顾多样性与音乐对齐，符合重复带变化的编舞理论。

训练目标包括标准去噪均方误差与跨越原子边界的过渡平滑损失，后者惩罚边界前后姿态帧的不连续，两者以权重系数加权求和。规划器与补全器均采用隐空间 512 维、8 层 Transformer、8 个注意力头、前馈 1,024 维与丢弃率 0.1 的配置，以 AdamW、学习率 2 × 10^-4、权重衰减 0.01 与梯度裁剪 1.0 训练。原文称音乐编码器为预训练模型，图中以冻结符号标示，但未披露其结构细节与两阶段梯度是否截断的完整边界。

执行时规划器一次性处理完整音乐以捕捉乐句结构，补全器则面向周期性音乐输入逐段生成，不属于逐帧自回归或流式分块设计。原文未披露扩散采样步数、缓存机制、前瞻窗口以及延迟、实时率与显存开销，因而无法从工程角度评估其长序列生成的实时可行性，这部分留待复现时实测，长序列效率仍是未验证项。

### 在 AIST++ 上的评测口径与结构连贯性收益

实验在 AIST++ 数据集上展开，包含 1,408 条音乐配对三维舞蹈序列，总计 5.2 小时，覆盖 10 种舞风、30 位表演者与多视角标注。评测沿用运动保真度、几何保真度、多样性、节拍对齐与作者新提结构一致性等自动指标，未见人工评分。公平性上对比包含量化与扩散两类路线，但原文未说明训练时长、参数量与因果流式与离线条件的严格对齐，指标方向为保真度越低越好，多样性以接近真值为佳，对齐与结构越高越好。

保真度上真值为 17.1 与 10.6，本方法取得 25.26 与 9.03，为所有对比中最低，优于 Bailando 的 28.16 与 9.62、EDGE 的 42.16 与 22.12 以及 Lodge 的 37.09 与 18.79。DanceNet 与 DanceRevolution 的运动误差高达 69.18 与 73.42，几何误差也在 25.00 以上，说明原子动作建模使生成分布更接近真实常见模式，几何结构保持亦有改善，但与真值仍有距离。

多样性上真值为 8.19 与 7.45，本方法为 8.01 与 6.69，接近真值且优于多数对比，Bailando 为 7.83 与 6.34，EDGE 与 Lodge 明显偏低。节拍分数上本方法以 0.2470 居首，高于 Lodge 的 0.2423 与 EDGE 的 0.2334，结构分数 R 以 26.6 大幅领先次优的 18.2，而真值 R 为 42.1，表明仍有差距。全部指标均为自动统计，未报告人工评分、听众数与置信区间，也未展示方差，感知自然性的结论缺乏主观证据支撑。

下一幅定性对比图左右并置了对比方法与本方法的人体序列，阅读时可先看左侧 Lodge 序列动作幅度是否单调，再看右侧本方法绿色与橙色框标注的重复单元如何带变化重现，注意下方文字对过度平滑与结构重复的点评，这与上述保真度与结构分数的差异相互印证，但需注意样本量有限。

[![原论文 Figure 5：Qualitative results and comparisons with Lodge \[13\].](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2cd2264c1c8a/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2cd2264c1c8a/figure-5.png)

*论文图 5：本方法重复带变化的原子动作与对比方法过度平滑的定性对比（原论文 Figure 5）。*

像素中左上 Lodge 序列 8 帧均为双臂侧展加胯部微摆，文字称其过度平滑而无明显结构美感。左下本方法序列出现可指称的重复段，绿色框标出持续多帧的完整过程。右侧黄裤序列进一步以绿色框标出手掌展示与挥动、以橙色框标出点地转体，重复单元在持续时长与运动幅度上存在变化，且每个单元呈现为完整过程而非孤立姿态。这种重复带变化的视觉现象与 R 分数领先的定量结果方向一致，但定性图仅展示少量样本，不能证明长序列全局一致。

### 粒度、后处理与检索策略如何影响保真度与多样性

原子发现消融比较基类数为 75、100 与 125 且无再聚类的设置，以及 100 类上有无语言模型提炼的差异。75 类时运动误差为 33.24，100 类时为 32.68，125 类时回升至 34.57，几何误差与结构分数呈现类似先优后劣，说明过少会过度合并异质模式，过多会过度碎裂相似运动。引入语言模型语义提炼后误差降至 25.26，节拍升至 0.2470，结构升至 26.6，证明语言先验有助于合并语义相近但动态多样的片段。

规划消融比较无后处理、带后处理与直接使用真实标签三档。无后处理时运动误差为 25.26，带后处理后降至 24.02，结构从 26.6 升至 27.5，节拍从 0.2470 微升至 0.2472，说明多数投票与最小时长合并纠正了碎裂边界。使用真实标签时误差进一步降至 21.59，结构升至 29.8，但节拍为 0.2455 反而略低于带后处理的 0.2472，表明更准的规划整体有益但并非每列单调最优，也暗示框架兼容人工改写符号计划。

补全消融首先比较固定拼接与灵活重建，固定版运动误差为 24.13、几何误差为 8.44，略优于灵活版的 25.26 与 9.03，但在多样性上仅为 6.99 与 4.61，远低于灵活版的 8.01 与 6.69，节拍 0.2356 亦低于 0.2470，同曲多采样差异仅 1.43 而灵活版达 2.25，说明直接复制限制表达与同步。其次比较单候选、随机挑选与时长最近 3 种检索，单候选多样性最低，随机挑选多样性达 8.07 与 6.73 且多采样差异达 2.62，但误差升至 27.94 且结构降至 24.5，时长最近在保真度、结构与节奏间取得最均衡表现。

4 组消融均只报告单点均值，未给出标准差、置信区间与重复种子方差，也未报告人工评价。单候选结构达 28.9 高于时长最近的 26.6，随机挑选多采样差异最高，这些例外说明不存在全列最优策略。未验证的范围包括跨舞风泛化、长音乐全局一致性随长度衰减，以及不同掩蔽噪声比例的敏感性，原文未提供相应曲线，归因时应保留余地。

### 可控编辑的前提、未验证条件与复现核对

该方法成立依赖 3 个前提，也对应两阶段分工。规划阶段以完整音乐为条件，预测原子动作类别、出现位置与持续时长，形成符号式舞蹈总谱，补全阶段按时长最接近原则从已聚类库中检索代表性片段并缩放到目标长度，再以掩蔽噪声重塑原子片段并由连续扩散模型合成过渡，过渡损失约束边界前后姿态连续。若换到风格迥异或多人交互数据，原有原型粒度与语义标签可能不再适用，若只能流式获得音乐，则一次性利用整体结构的前提即不成立，若库内变体不足，大幅缩放仍会损失自然性，过渡损失权重与掩蔽噪声比例原文未给出具体取值。

两阶段设计带来可解释性与可编辑性收益，用户可直接改类别、调时长或重组段落而无需重新训练，第一阶段如同编舞者确定结构，第二阶段如同舞者实现过渡与变化。但代价是离线词表构建依赖视觉相似、运动编码与语言描述等外部能力，且两步推理带来额外开销。原文未披露采样步数、延迟、实时率与显存占用，也未系统评估长序列效率与失败案例，工程选型时更宜将其视为离线创作工具，长序列成本需实测。

复现方面，原文给出代码链接，仓库说明文档覆盖安装、推理与微调，作者代码资源当前可用，能否直接运行需以仓库实际文件为准。实验所用 AIST++ 数据集含 1,408 段配乐舞蹈，共 5.2 小时，覆盖 10 种舞种与 30 名表演者，两模块均采用 512 维隐变量、8 层变换器、8 个注意力头、前馈维度 1024 与丢弃率 0.1，优化器与学习率等已交代，但信号预处理、切分阈值与组内再聚类阈值等细节缺失，附录要点原文未披露，完整复现需对照仓库脚本。

若目标是结构清晰、可反复修改的编舞草稿，该框架的符号层便于定位问题段落并定向替换重复片段及其变体，若目标是短片段跟拍或低延迟交互，端到端扩散或量化自回归可能更直接。建议先用官方脚本复现主结果的保真度与结构分数，再小规模试改符号计划观察补全稳定性，最后再评估是否引入自建词表，避免一开始就重训全流程，示例效果应以官方仓库页面为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率帧长步长与码率，仅给出音乐长度 L 与舞蹈帧数 F 满足 \(F = L \times RF\) 的符号关系，规划阶段使用完整音乐输入，补全阶段使用周期性音乐输入，延迟与实时率未披露
- **训练与评测数据**：训练与评测使用 AIST++ 数据集，包含 1,408 条音乐配对三维舞蹈序列，总计 5.2 小时，覆盖 10 种舞风与 30 位表演者并带多视角相机标注，原子动作词表构建同样基于该数据集的切分聚类与语言模型再聚类，规划与补全均以该数据学习动作表示与音乐对应
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，仅说明规划器为音乐条件离散扩散 Transformer，补全器为基于 EDGE 去噪器的连续扩散模型，两者隐空间 512 维等配置，外部切分与描述依赖预训练视觉与语言模型，具体算力开销未披露
- **核心超参数与配置**：两模块隐空间 512 维，8 层 Transformer，8 个注意力头，前馈 1,024 维，丢弃率 0.1，优化器 AdamW，学习率 2 × 10^-4，权重衰减 0.01，梯度裁剪 1.0，过渡损失权重与掩蔽噪声比例原文未披露，规划另含滑动窗口投票与最小时长合并后处理
- **推理速度与部署开销**：原文未披露参数量延迟实时率吞吐与显存占用，推理为先整曲符号规划再局部补全的两步离线流程，含滑动窗口投票与最小时长合并后处理，先检索并缩放原子动作再生成过渡，采样步数未披露
- **开源产物与协议状态**：作者在正文给出代码链接，仓库说明文档覆盖安装推理与微调，资源检查显示链接当前可用，权重下载与开箱运行状态需以仓库实际文件为准，原文未单独说明数据与演示页细节
- **附录与补充材料要点**：原文未披露附录关键证明补充消融许可限制或失效案例，正文补充可视化提及见补充材料，失败案例与跨场景泛化未见系统讨论，结构相干与可控编辑结论以正文实验为准

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 7.0/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 5.3/10 | 工程/实践 5.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5601`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5601) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/11622.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在AIST++主表上对最强可比基线实现FIDk从28.16降至25.26且BAS与R最高并最接近真值多样性。

- 核心优势：构建100类可解释原子动作词表并以全曲离散扩散规划加掩码连续补全实现结构与多样性兼顾。

- 主要短板：摘要声称感知自然度提升却仅凭FID等客观代理指标论证，未安排人工MOS或ABX且对应关系未经验证。

- 主要短板：结论仅在AIST++单一5.2小时分布上验证，未做跨数据集跨舞风泛化且R仍远低于真值42.1。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
