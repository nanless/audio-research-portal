---
title: "Transformer-Enhanced Quantum-Inspired Small-World Deep Echo State Network for Speech Emotion Recognition"
date: 2026-12-26
draft: false
tags: [语音情感识别, RNN, Transformer, 语音, 鲁棒性]
categories: [论文速递]
description: "该文用四层 Transformer 为固定的小世界量子启发库提供上下文嵌入，并以岭回归读出情感类别；跨验证中部分数据集的差异达到显著性，但部分报告口径、说话人依赖、跨语料协议和计算代价限制了结论外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40426"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音情感识别中 Transformer 前端与量子启发小世界回声状态网络的结合"
paper_digest_original_title: "Transformer-Enhanced Quantum-Inspired Small-World Deep Echo State Network for Speech Emotion Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40426v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40426v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40426v1.pdf"
paper_digest_version_manifest_sha256: "38a56f9c571f5cb024533e4eaf761ea81c18f4dfbe546c52e468098576dcf39f"
paper_digest_primary_task: "语音情感识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"}]
paper_digest_primary_method: "RNN"
paper_digest_score: 5.8
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "该文用四层 Transformer 为固定的小世界量子启发库提供上下文嵌入，并以岭回归读出情感类别；跨验证中部分数据集的差异达到显著性，但部分报告口径、说话人依赖、跨语料协议和计算代价限制了结论外推。"
paper_digest_reader_sections: [{"heading":"小样本情感语音的短时线索、说话人差异与类别不平衡","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"上下文编码、固定库记忆与线性读出的分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 16 kHz 波形到 40 维 MFCC、256 维上下文与 300 维库状态","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"固定库上的岭读出闭式求解与 Transformer 交替更新","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"交叉验证均值、显著性边界与逐类错误方向","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"平方误差读出对照与计算成本的可核范围","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"加性噪声退化与六类共享标签的跨语料迁移","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"外推边界、单句部署与复现前提","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Electrical Engineering and Computer Science, National University of Sciences and Technology, Islamabad, Pakistan"],"name":"Hafiz Arslan Ramzan"},{"affiliations":["Department of Computer Science, Emerson University, Multan, Pakistan"],"name":"Sadia Ramzan"},{"affiliations":["Department of Software Engineering, University of Engineering and Technology, Taxila, Pakistan"],"name":"Tehmina Kalsum"},{"affiliations":["Department of Tourism and Hotel Business, Tashkent State University of Economics, Tashkent"],"name":"Dekhkonov Burkhon"}]
paper_digest_abstract_sha256: "ea14585b593eddff7c77ea7531cbc6ae719fe4daa3dbc2f8925e15ecc0fbe001"
paper_digest_sidecars: {"citation.bib":{"sha256":"2d76df41ef398491d2a28a77599a3849bbb346a95f54e39e9acaed2f4db1fc52","url":"/audio-research-portal/client/papers/2026-12-26/2612-40426/citation.bib"},"citation.json":{"sha256":"d600f5ba5795b4a979f8094cd0c54de0e9ee3dba2fe36dcf7d1d9800c329432f","url":"/audio-research-portal/client/papers/2026-12-26/2612-40426/citation.json"},"citation.ris":{"sha256":"bd18c771a21302d653cedd234150c344be2443c3f72a6d72f54794dab9389b4a","url":"/audio-research-portal/client/papers/2026-12-26/2612-40426/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ac9e8020c205a21d42f3c1910a546c1a4440d9b3d4a2d6982c4a6ad73cc2a4e9","url":"/audio-research-portal/client/papers/2026-12-26/2612-40426/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "8cbb690d627f154adcd946ba3e6a5bac1fc184a4225e22aae1455d770969bb11"
paper_digest_api_reader_plan_sha256: "34ab47a90470ecf0ea7271ef50232484386ed053ceed7c19d8ccb31177f3c81d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fd2ddfada08c6da9b796344784409def5b416ddb06df42850aa44cbebf357db1"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "654e4c02174a84d6ec3a48b949485a184f0c47eeefcbd860e325ed2d832e8bb9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2ad60db0fa3962a42a99e91a85fa307e2c0ac8ed6e9c6cb3594e95f81d5eaff0"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a7cbfadc893ad24c1363c85eb0e762a256c3349a72d216517a84b573b0bab3df"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 语音情感识别中 Transformer 前端与量子启发小世界回声状态网络的结合

> 英文题目：*[Transformer-Enhanced Quantum-Inspired Small-World Deep Echo State Network for Speech Emotion Recognition](https://arxiv.org/abs/2612.40426v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[RNN](/audio-research-portal/papers/?concept=method.rnn)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.8/10** | 创新 6.2/10 | 技术严谨 5.4/10 | 实验充分 6.0/10 | 清晰度 5.4/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Hafiz Arslan Ramzan：School of Electrical Engineering and Computer Science, National University of Sciences and Technology, Islamabad, Pakistan
- Sadia Ramzan：Department of Computer Science, Emerson University, Multan, Pakistan
- Tehmina Kalsum：Department of Software Engineering, University of Engineering and Technology, Taxila, Pakistan
- Dekhkonov Burkhon：Department of Tourism and Hotel Business, Tashkent State University of Economics, Tashkent

## 📌 核心摘要

**问题与瓶颈：** 语音情感识别需要把可变时长语音映射为离散情绪类别，但情绪线索短弱，且受说话人、语言和录音条件影响。传统回声状态网络直接使用手工谱特征，缺少学习得到的跨帧上下文；端到端 Transformer 虽能建模长程依赖，却带来更高的训练与部署成本。论文在四个受控表演语料上考察“Transformer 上下文编码器加固定储备池”的折中方案。

**核心思路与方法架构：** 所提 TE-QSW-Deep-ESN 将语音转为 40 维梅尔频率倒谱系数（Mel-Frequency Cepstral Coefficients, MFCC）帧序列，经 4 层 Transformer 编码为上下文表示，再逐帧送入 3 层、每层 100 个复振幅类量子比特神经元的 Newman-Watts-Strogatz 小世界深度回声状态网络；各层状态拼接为 300 维供闭式岭回归线性读出使用。模型中的“量子启发”是经典硬件上的复振幅、旋转和受控耦合数值模拟，不使用量子硬件，也不声称量子优势。储备池保持固定，Transformer 前端参与任务适配，读出采用独热目标的平方误差闭式岭回归；贝叶斯优化在验证集上选择谱半径、邻居数、捷径概率和旋转参数。训练数据还使用音高移动、时间拉伸、加噪和合成少数类过采样技术（SMOTE）；本页不报告 SMOTE 的具体插入位置或据此作单项增益结论。

**关键实验与核心代价：** 在按话语分层的说话人相关单划分上，所提方法在 RAVDESS、Emo-DB、SAVEE 和 TESS 的加权准确率分别为 82.8%、99.6%、79.7% 和 99.17%，已发表 Qubit SW Deep-ESN 对应为 79.83%、98.0%、75.45% 和 99.11%，加权准确率增益为 2.97、1.6、4.25 和 0.06 个百分点。说话人无关 Protocol A 的交叉验证均值更低，例如 RAVDESS 为 82.1 ± 1.2%、SAVEE 为 77.8 ± 1.7%；TESS 的相应 \(p\) 值为 0.052。计算成本方面，原文表 8 报告在 RTX 4090、批大小 1、平均 2.0 s 话语的评测设置下推理延迟为 42 ms、浮点运算量 2.4 GFLOPs、峰值内存 620 MB、训练时间为 28 min，高于无 Transformer 储层的对应报告 18 ms、0.5 GFLOPs、内存 310 MB 和训练时间 9 min；本页不引用 RTF 或据此判断实时性。消融表与正文的部件贡献说明不能逐项核对，本页不报告其单项贡献或排序。

**适用边界与深读导览：** 结论只覆盖小型、受控、表演式语料，SAVEE 和 TESS 分别只有 4 名和 2 名说话人，未验证自发语音、大规模多语种数据或低功耗端侧部署；跨语料和噪声结果虽高于文中两个参照，仍明显低于同语料精度。逐说话人均值—方差归一化需要同一说话人的多条话语，在说话人无关 Protocol A 下如何取得测试说话人统计且保持“统计只在训练划分计算”并未解释清楚。论文未给出代码、权重或演示链接。深读时应分别核对单次划分、交叉验证、噪声与跨语料实验各自适用的协议；本页不报告无法由一致表文核对的组件贡献或实时性结论。

## 🔗 开源与复现资源

- 第三方资源：<https://doi.org/10.5683/SP2/E8H2MF> → <https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP2/E8H2MF> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 小样本情感语音的短时线索、说话人差异与类别不平衡

#### 输入、输出与统计口径

语音情感识别（SER）把一段带时间结构的语音映射到离散情感标签。本文使用 RAVDESS、Emo-DB、SAVEE 和 TESS 4 条表演型语料，原始采样率分别为 48 kHz、16 kHz、44.1 kHz 和 24 kHz，进入统一流程前重采样到 16 kHz。RAVDESS 的 1,440 条原始录音在表内对应 5,728 条增强训练样本；其余 3 条语料分别有 535、480 和 2,800 条语句。输出是情感类别，并用 WA、UA 和宏平均 F1 汇总。

WA（加权准确率）先判断每条测试语句是否预测正确，再把全部测试语句合并，分母是测试集总语句数，因此受类别频率影响。UA（未加权准确率）先对每个真实类别分别计算召回率，再对各类召回做宏平均，每类召回的分母是该类真实语句数。F1 也先在类别层面定义再作宏平均。二者回答不同问题，类别不平衡时宜同时观察总体正确率与类别均衡表现。SMOTE（合成少数类过采样）在原文中用于平衡训练分区的类别，测试指标按原始测试语句计算；SMOTE 的作用位置未给出一致可核对的说明，因此这里只保留其训练分区类平衡用途。

#### 瓶颈与建模路线

瓶颈来自几个相互叠加的因素。固定 MFCC（梅尔频率倒谱系数）主要描述逐帧频谱包络，对断续出现、跨越较长时间的上下文线索掌握有限。Transformer 自注意力能够建模长程依赖，同时带来可训练参数和数据需求；回声状态网络（ESN）的循环权重固定、读出易求解，但传统流程依赖手工频谱特征。说话人音色、录音条件与小样本又放大了标签噪声和过拟合风险：TESS 只有 2 名女说话人，SAVEE 只有 4 名男说话人，按说话人留出时训练侧只剩极少说话人。按说话人的均值—方差归一化能减弱说话人偏移，同时依赖同一说话人的多条语句，单句部署因此受限。

本文把四层 Transformer 作为上下文前端，把多层量子启发小世界库作为固定动态存储器，再以线性岭回归读出情感类别。这里的“量子启发” 指在经典硬件上模拟复数振幅、旋转与受控耦合，全部计算由经典硬件完成，论文结论限于这一模拟。训练时梯度沿计算图回传并更新参数，区别于由标签生成语音。证据来自 4 条受控表演型小语料，阅读收益时需连同评价协议、说话人独立性和计算代价一起看。

### 上下文编码、固定库记忆与线性读出的分工

按方法正文的设计，前段把 40 维 MFCC 序列送入 Transformer，以逐帧自注意力汇总局部与长程关系；中段把每帧上下文嵌入送入三层、每层 100 个量子启发神经元的库；末端用三层库状态作线性读出并产生情感分数。这样的分工让注意力学习上下文表征，让固定库提供多尺度记忆，让闭式线性层完成分类。

查看整体模块时，框图按可见图面提供模块定位，完整前向分类链路以方法正文为准。下图据此定位模块。

![原论文 Figure 1：Overall architecture of the proposed TE-QSW-Deep-ESN.](/audio-research-portal/images/papers/2612.40426/figure-1-b65f8853042f2007.png)

*论文图 1：整体框图可见数据、MFCC 提取、Transformer、上下文嵌入、小世界量子启发库、超参数优化与评估模块（原论文 Figure 1）。*

图中可见数据模块向下连接 MFCC 特征提取，后者向上连接 Transformer 编码器；编码器输出接入最终上下文嵌入框。该框向下连接 QSW-Deep-ESN，向右连接超参数优化，超参数优化再向下连接输出与评估框。QSW-Deep-ESN 的可见输入来自最终上下文嵌入，储层到线性读出或情感输出的箭头未绘出；输出与评估框的可见输入仅来自超参数优化。图面适合定位模块、调参关系和输出评估位置，正文声明的线性读出以及库状态到读出连接由方法公式补足，完整分类路径仍据正文理解。

相对于原文所称最强既有库结果 Qubit SW Deep-ESN，实质增量是一个约 2,100,000 参数的 Transformer 前端，以及把它与三层 Newman–Watts–Strogatz（NWS）小世界库串联的训练方案。库仍每层 100 个神经元，循环权重初始化为小复数后保持固定，读出仍用岭回归。代价是模型因此超出库加线性层的规模，训练前端的参数、算力和内存都明显增加。原文给出每帧 256 维上下文嵌入进入第一层库、后两层依次接收前一层状态，三层各 100 个状态；逐帧状态汇总为每条语句进入读出的一个向量，其具体算子原文留待补充。

### 从 16 kHz 波形到 40 维 MFCC、256 维上下文与 300 维库状态

#### 预处理与作用位置边界

按原文设置，录音先统一重采样到 16 kHz，并把每条波形归一化为零均值、单位方差；随后用 25 ms 帧长、10 ms 帧移提取 40 维 MFCC，再按说话人做均值—方差归一化。音高移动、时间拉伸和加性白噪声三项增强只在训练分区使用。原文对 SMOTE 的作用位置未给出一致可核对的说明，因此这里只保留其训练分区类平衡用途，作用层与单项增益均按原文留空处理。

下面的示意图按可见图面展示从重采样到训练侧增强的排列，阅读时与可核对的作用层分开。

![原论文 Figure 2：Preprocessing and feature-extraction pipeline: resampling to 16 kHz, waveform normalization,…](/audio-research-portal/images/papers/2612.40426/figure-2-141cd2be2a4065fe.png)

*论文图 2：预处理示意图的可见内容涵盖重采样、波形归一化、MFCC 提取、按说话人归一化、SMOTE 与训练侧数据增强（原论文 Figure 2）。*

图面自上而下依次画出重采样、波形归一化、40 维 MFCC 提取、按说话人均值—方差归一化和 SMOTE，随后在数据增强部分列出音高移动、时间拉伸与加性噪声。SMOTE 画在训练集增强附近；这只是可见图序，实际作用层按原文可核对的说明处理，图序仅作示意。

#### 1 秒语音的形状变化

作为教学核算，取一段 1.000 s 的已重采样语音：25 ms 窗对应 400 个采样点，10 ms 帧移对应 160 个采样点，约产生 100 帧。原文把每条序列补齐或裁剪到 200 帧，这段语音进入 Transformer 前因此补成 200 × 40 的形状，其中 40 是 MFCC 维数。线性投影把每一帧从 40 维升到 256 维，位置编码保留时间顺序；四层编码器每层有 8 个注意力头、每头 32 维，前馈网络为 256→512→256，丢弃率为 0.1。实际张量在编码器前后都是 200 帧，输出为 200 × 256 的逐帧上下文嵌入；自注意力随帧数平方增长。

#### 库状态与输出接口

逐帧 256 维嵌入进入第一层库，第一层有 100 个量子启发神经元并以 0.30 的泄漏率更新；第二、第三层分别接收前一层输出，泄漏率是 0.40 和 0.50。层内按 NWS 局部环加随机捷径连接，循环矩阵按谱半径缩放，全部库权重保持固定；每个神经元的实数激活取复振幅模平方。三层各产生 100 个状态，按原文拼接口径，每帧可形成 300 维特征。原文同时把读出输入写成每条语句 300 维，逐帧状态到单条语句向量的时间聚合算子则留作原文空白；这个接口会影响独立复现。

### 固定库上的岭读出闭式求解与 Transformer 交替更新

#### 读出目标与交替更新

库权重初始化后固定，读出把 300 维库特征映射到独热编码的情感标签。训练目标由两部分组成：独热标签与线性预测之间的平方误差，以及读出权重范数的正则惩罚；正则系数控制拟合与平滑的权衡。由于库特征固定，给定 Transformer 表征后，线性读出可用闭式岭回归求解，相当于带正则化的最小二乘分类。

训练采用交替方案：每轮先固定 Transformer，用当前库特征重算闭式岭读出；再固定读出，用 Adam 更新 Transformer，使平方误差经可微的库递推回传到上下文嵌入。库本身始终固定，更新的是 Transformer 参数和每轮重算的线性读出。优化配置为批大小 32、初始学习率 0.001、训练 50 轮；验证集用于模型选择与超参数优化，测试分区保留到最终评估。

#### 超参数搜索与数据隔离

每个数据集独立用贝叶斯优化选择库的谱半径、邻域大小、捷径概率和旋转参数。代理模型为采用 Matérn-5/2 核的高斯过程，采集函数为期望改进；共做 20 次评估，其中 5 个随机初始点和 15 次期望改进迭代，随机种子为 42。四个调参量在所有库层共享同一组选中值，具体数值列在复现规格中。原文对岭回归正则系数、默认超参数和 SMOTE 邻居数的取值留空。

评价协议分为两种。协议 A 按说话人分折，使每个说话人只出现在训练或测试一侧；RAVDESS、Emo-DB、SAVEE 和 TESS 分别使用 6、5、4、2 折。协议 B 在语句层做分层五折，同一说话人可同时出现在两侧。每个训练分区内部再留约 10% 作验证并尽量按说话人分组；逐说话人归一化、类平衡合成和增强只在训练侧计算，验证与测试样本保持原样。

### 交叉验证均值、显著性边界与逐类错误方向

摘要中的 82.8%、99.6%、79.7% 和 99.17% 是单次 80% / 20% 划分下的 WA，该划分采用协议 B 的说话人依赖口径，同一说话人的录音可能同时落在训练与测试。与文献结果的比较还受各引用论文协议差异影响，应按报告结果阅读。训练曲线和混淆矩阵取自单次实验，用于观察一次运行与逐类错误。

#### 交叉验证与显著性

下表给出两种协议下的折与 5 个随机种子均值、标准差以及相对 Qubit SW Deep-ESN 的配对 Wilcoxon 符号秩检验 \(p\) 值。所有 WA、UA 和 F1 以 % 计，\(p\) 值经 Holm 校正；表中同时展示所提模型的指标与显著性结果。

| Dataset | Protocol | WA | UA | F1 | p vs. Qubit SW Deep-ESN |
| --- | --- | --- | --- | --- | --- |
| RAVDESS | A | 82.1 ± 1.2 | 80.9 ± 1.4 | 80.7 ± 1.3 | 0.018 |
| RAVDESS | B | 83.0 ± 0.8 | 81.8 ± 1.0 | 81.6 ± 0.9 | 0.011 |
| Emo-DB | A | 99.1 ± 0.4 | 98.8 ± 0.5 | 98.7 ± 0.5 | 0.041 |
| Emo-DB | B | 99.5 ± 0.2 | 99.2 ± 0.3 | 99.1 ± 0.3 | 0.028 |
| SAVEE | A | 77.8 ± 1.7 | 76.6 ± 1.8 | 76.5 ± 1.7 | 0.006 |
| SAVEE | B | 80.1 ± 1.1 | 79.0 ± 1.3 | 78.8 ± 1.2 | 0.004 |
| TESS | A | 98.9 ± 0.3 | 98.7 ± 0.4 | 98.6 ± 0.4 | 0.052 |
| TESS | B | 99.2 ± 0.2 | 99.0 ± 0.2 | 98.9 ± 0.2 | 0.047 |

协议 A 的 WA 和 UA 在 4 条语料上都低于协议 B。展示的 \(p\) 值中，TESS 协议 A 为 0.052，高于 0.05 门槛；其余均低于该门槛，TESS 协议 B 的 0.047 达到显著。这里显著性的比较对象是同折同种子重训的 Qubit SW Deep-ESN；文献结果公布的是汇总值，逐折配对检验限于可重训基线。

下面的曲线来自 RAVDESS 的一次代表性运行，左图给出准确率、右图给出损失，用于观察固定 50 轮训练中的收敛形态。

![原论文 Figure 6：Training and validation accuracy (left) and loss (right) per epoch of the TE-QSW-Deep-ESN on…](/audio-research-portal/images/papers/2612.40426/figure-6-7b9867911c33422d.png)

*论文图 6：RAVDESS 代表性单次运行的训练与验证准确率及损失曲线，约 25 轮后趋于平稳（原论文 Figure 6）。*

左图准确率纵轴以 % 表示，蓝线为训练集、橙线为验证集；两条曲线在前段快速上升，约 25 轮后围绕 82%—83% 波动。右图损失随轮次下降，约 25 轮后接近 0，验证与训练曲线大体贴合。图面给出 RAVDESS 一次代表性运行的单条曲线，跨折、跨种子的统计方差见前表。

混淆矩阵把错误展开到真实类别与预测类别的对应关系；4 张子图都按真实类别行归一化，对角线是逐类召回，颜色越深表示该行落入该列的比例越高。

![原论文 Figure 7：Row-normalized confusion matrices (%) of the TE-QSW-Deep-ESN on RAVDESS, Emo-DB, SAVEE and TESS.](/audio-research-portal/images/papers/2612.40426/figure-7-e441e2679ce78fae.png)

*论文图 7：四组语料的行归一化混淆矩阵，各行表示真实情感类别的预测分布，对角线为逐类召回（原论文 Figure 7）。*

RAVDESS 中，平静→中性为 0.0%，中性→平静为 7.0%，两类分离只在部分方向实现；厌恶类召回为 85.6%，同时有多类错误流入厌恶，例如愤怒→厌恶 7.6%、恐惧→厌恶 7.0%。Emo-DB 的中性、恐惧和厌倦对角值为 100%，愤怒为 98.4%；SAVEE 的厌恶为 81.1%，快乐→恐惧为 9.5%、悲伤→厌恶为 8.6%；TESS 各对角值最低为 98.4%。原文说明 RAVDESS 与 SAVEE 的对角线均值与汇总 UA 存在差异，因此矩阵用于逐类可视化，汇总指标取表内 UA。

### 平方误差读出对照与计算成本的可核范围

#### 读出目标比较

下表比较同一批库特征上的平方误差岭读出与用 Adam 训练的 Softmax 交叉熵读出；每格按 WA / UA 顺序报告，单位为 %。这项对照用于判断闭式平方误差目标相对标准多分类目标的影响。

| Readout | RAVDESS | Emo-DB | SAVEE | TESS |
| --- | --- | --- | --- | --- |
| Ridge regression, squared error (proposed) | 81.3 / 80.1 | 98.9 / 98.6 | 78.2 / 77.1 | 99.0 / 98.9 |
| Softmax, cross-entropy (Adam) | 80.2 / 79.1 | 98.4 / 98.0 | 77.1 / 76.0 | 98.8 / 98.6 |

展示的四个数据集、WA 与 UA 两个指标上，岭回归点估计都高于 Softmax 交叉熵读出。表题标注均值加减标准差，表内列出两个点估计，具体标准差与显著性检验留待原文补充。因此可确认的是展示点估计方向一致，统计显著性另需相应检验。

#### 计算成本的可核部分

下表保留三套配置在批大小 1、平均语音长度 2.0 s 时的可核算力、峰值内存、训练时间和单条推理延迟。硬件为 Intel Core i9 级 CPU、NVIDIA RTX 4090 GPU（24 GB 显存）和 64 GB 系统内存；RTF 与所报延迟和平均时长之间无法核对，这里不报告该列，也不据此判断实时性。

| Model | Trainable parameters | FLOPs | Peak memory (MB) | Training time | Inference latency (ms) |
| --- | --- | --- | --- | --- | --- |
| TE-QSW-Deep- ESN | ≈2.1 M + 300·M (readout) | 2.4 G | 620 | 28 min | 42 |
| Qubit SW Deep- ESN (no Transformer) | 300·M (readout only) | 0.5 G | 310 | 9 min | 18 |
| Transformer only | ≈2.1 M + head | 2.0 G | 540 | 21 min | 31 |

完整模型的 Transformer 加读出参数、算力和峰值内存高于无 Transformer 的库版本，单条推理延迟的展示值为 42 ms；无 Transformer 版本对应 0.5 G FLOPs、310 MB 和 18 ms，仅 Transformer 对应 2.0 G FLOPs、540 MB 和 31 ms。这些数值只在该工作站、批大小 1 和平均 2.0 s 语句条件下成立，外推到低功耗设备或在线流式部署时需要另行测量。

### 加性噪声退化与六类共享标签的跨语料迁移

#### 加性噪声鲁棒性

下面的噪声实验在 RAVDESS 协议 A 上给测试语音加入不同信噪比的加性高斯白噪声，训练使用原文的增强流程；表中报告 WA，单位为 %。信噪比越低代表测试时噪声越强，0 dB 是展示的最严条件。

| Model | Clean | 20 dB | 10 dB | 5 dB | 0 dB |
| --- | --- | --- | --- | --- | --- |
| TE-QSW-Deep-ESN | 90.3 | 86.7 | 82.1 | 74.9 | 61.8 |
| Qubit SW Deep-ESN | 88.6 | 84.1 | 78.2 | 69.8 | 56.2 |
| Transformer only | 87.9 | 83.0 | 76.9 | 68.5 | 54.7 |

从干净条件到 20 dB、10 dB、5 dB 和 0 dB，三套配置的 WA 都随信噪比降低而下降。在展示的每个噪声列中，完整模型的点估计高于无 Transformer 的库版本，后者又高于仅 Transformer。该表给出指定 RAVDESS 协议 A 噪声实验的点估计，折间标准差与显著性项留待原文补充；这些数值与交叉验证表分开阅读。

#### 六类共享标签迁移

跨语料实验只保留 4 条语料共有的 6 种情绪：中性、快乐、悲伤、愤怒、恐惧和厌恶；Emo-DB 的喜悦映射到快乐，平静、惊讶和厌倦被排除。下表按训练语料→测试语料列出 6 个方向，每格按 WA / UA 顺序报告，单位为 %。

| Train → Test | TE-QSW-Deep-ESN | Qubit SW Deep-ESN | Transformer only |
| --- | --- | --- | --- |
| RAVDESS → Emo-DB | 64.2 / 61.5 | 60.8 / 58.2 | 58.9 / 56.4 |
| RAVDESS → SAVEE | 68.5 / 65.9 | 65.1 / 62.4 | 62.7 / 60.1 |
| RAVDESS → TESS | 71.3 / 68.7 | 67.4 / 64.8 | 65.8 / 63.2 |
| Emo-DB → RAVDESS | 60.1 / 57.4 | 55.8 / 53.1 | 54.2 / 51.7 |
| SAVEE → RAVDESS | 66.8 / 63.9 | 62.4 / 59.7 | 60.7 / 57.9 |
| TESS → RAVDESS | 69.4 / 66.6 | 65.0 / 62.3 | 63.1 / 60.4 |

在展示的六组迁移中，完整模型的 WA 与 UA 点估计都高于同列的无 Transformer 库版本，后者又高于仅 Transformer；其中 RAVDESS→TESS 的完整模型数值为 71.3 / 68.7，Emo-DB→RAVDESS 为 60.1 / 57.4。跨语料数值低于同语料内部结果，原文将其与语言和录音条件差异联系起来；展示表只按语料方向列点估计，语言与录音条件的各自作用仍待分开，标准差与显著性也待补充。结论适用于这 6 种共享情绪与所列方向。

### 外推边界、单句部署与复现前提

#### 证据范围与部署边界

结论首先受数据集约束。4 条语料都是受控条件下的表演型情感语音，RAVDESS 含 24 名演员，Emo-DB 含 10 名说话人，SAVEE 只有 4 名说话人，TESS 只有 2 名说话人且使用固定载体句；Emo-DB 与 TESS 接近 99% 的结果更说明基准饱和，外推到自发语音或复杂环境时需要独立证据。协议 A 按说话人留出，与协议 B 的语句层划分难度不同；单次 80% / 20% 划分、跨折均值与显著性检验各有自己的口径。与文献的比较因协议差异，只按已报告结果阅读。

数据规模与划分需要分开理解。RAVDESS 原文有 1,440 条原始录音，本文使用的 5,728 条指增强后的训练集数量；Emo-DB 为 535 条，SAVEE 为 480 条，TESS 为 2,800 条。协议 A 下，RAVDESS 用 6 折、每折 4 名演员，Emo-DB 用 5 折、每折 2 名说话人，SAVEE 用 4 折留一说话人，TESS 用 2 折留一说话人；协议 B 则是按语句分层的 5 折交叉验证。单次 80% / 20% 结果与协议 B 同属语句层划分，与协议 A 代表不同泛化条件。

交叉验证表 5 显示，四个数据集在协议 A 下的 WA、UA 与 F1 均低于协议 B；TESS 的协议 A 结果为 98.9% ± 0.3% WA，对应 \(p\) 值为 0.052，高于 0.05 显著性门槛。不同协议的数值差需要连同划分方式阅读，各数据集的降幅也不能直接当作模型能力排序。说话人极少时，一折或一名说话人的变化就可能明显改变均值与方差，表述时保留均值 ± 标准差和 Holm 校正后的 \(p\) 值口径；解读限于同一数据集、同一指标与同一协议内的比较。

评价空白包括自发语音、多语种、远场噪声、多人交谈或规模更大的情感语料，也缺少与近期自监督大模型在统一协议下的比较；跨语料只覆盖 6 种共享情感和 6 个方向，且未报告方差。这里评价的是情感标签分类精度，语音生成或听感质量不在该任务的指标范围内。原论文的消融表与正文对部件贡献的说明无法逐项核对，因此这里不引用其数值，也不报告单项贡献或排名；量子启发结构只在经典硬件上模拟，没有量子优势证据。

#### 执行流程与可核成本

方法正文给出的分工是：每条语音统一重采样至 16 kHz，提取 40 维梅尔频率倒谱系数（MFCC）序列，帧长 25 ms、帧移 10 ms，并按说话人做均值—方差归一化，序列补齐或裁剪至 200 帧。四层 Transformer 编码器把每帧投影到 256 维，使用 8 个注意力头、512 维前馈网络和 0.1 的随机失活率，并采用位置编码注入时序，使用残差连接和层归一化稳定训练；每帧上下文嵌入再送入三层量子启发储层，每层 100 个类量子比特神经元，层内按 Newman–Watts–Strogatz（NWS）小世界拓扑连接。各层状态拼接成 300 维特征，由岭回归线性读出映射到情感类别；储层权重初始化后固定，Transformer 与读出承担可训练部分。上述连接与读出顺序来自方法正文及公式，总体示意图未画出储层到线性读出或情绪输出的箭头，完整分类路径以正文公式为准。

训练执行按原文描述交替进行：Transformer 前端使用 Adam 优化器、批大小 32、初始学习率 0.001、训练 50 轮；每轮在 Transformer 固定时用闭式岭回归重算读出，再固定读出并让梯度经可微储层递推回传以更新 Transformer，而储层权重始终保持固定。因此，完整模型的训练成本需要计入 Transformer 前端与逐轮读出求解。原文还把平方误差岭回归与经 Adam 训练的交叉熵读出在相同储层特征和折上比较，表 7 显示岭回归读出的 WA 与 UA 在四个数据集上均高于交叉熵读出；这支持平方误差用于该闭式读出的可行性，比较范围限于读出目标与所列实验设置。

计算代价的可核报告值如下：在批大小 1、平均语音长度 2.0 s、所列 GPU 配置下，完整模型推理延迟 42 ms，浮点运算量 2.4 G FLOPs，峰值内存 620 MB，训练时间 28 min；无 Transformer 的 Qubit SW Deep-ESN 分别为 18 ms、0.5 G FLOPs、310 MB 和 9 min；仅 Transformer 为 31 ms、2.0 G FLOPs、540 MB 和 21 min。上述结果来自 Intel Core i9 级 CPU 与 NVIDIA RTX 4090 GPU（24 GB 显存、64 GB 系统内存）的配置，低功耗或嵌入式设备的外推需要另行测量。RTF 与所报延迟和平均时长之间无法核对，这里不报告 RTF，也不据此判断实时性或速度；这里只比较延迟、运算量、内存与训练时间。

类别平衡与增强只在训练分区使用：原文列出音高偏移 ±2 半音、0.9 至 1.1 的时间伸缩和 15 至 30 dB 的加性高斯噪声。合成少数类过采样技术（SMOTE）用于缓解类别不平衡，原文对其作用位置未给出一致可核对的说明，因此这里只把 SMOTE 记为训练分区类别平衡策略，作用层级与单项增益留作空白。预处理图示的可见顺序只作示意，实际数据流以正文说明和公式为准。

#### 复现与公开状态

原文未列出作者侧代码仓库、模型权重或演示说明，公开可用性尚待确认。材料中明确列出的外部链接指向 TESS 数据集，该第三方数据集链接当前可访问；它属于数据集资源，并非作者模型代码或权重。因此，复现仍需依据论文说明自行实现，尚缺可直接运行完整系统的公开工件。

即使自行实现，原文仍缺若干关键细节：岭回归正则系数、未做贝叶斯优化时所称默认超参数、SMOTE 邻居数、把逐帧储层状态汇总为单条语句向量的聚合算子，以及单条未见语音部署时替代按说话人均值—方差归一化的方案。这些缺口会直接影响独立复现的数值一致性。另需说明，按说话人归一化依赖同一说话人的多条语句，所有序列固定补齐或裁剪到 200 帧；自注意力是否因果、如何分块流式、缓存多大或采用何种分块前瞻窗口，原文亦未说明。Transformer 前端包含约 2,100,000 个参数，推理数值只在所列桌面 GPU 上报告。因此，现有材料支持对论文实验设置与报告结果的理解，端到端部署方案仍需另行验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：统一重采样至 16 kHz；提取 40 维 MFCC，帧长 25 ms、帧移 10 ms；每条序列补齐或裁剪至 200 帧。原文未披露码率、前瞻窗口、分块流式方式、因果性、帧边界填充值和低功耗设备配置；本页不报告实时因子（RTF），也不据此作实时性结论。
- **训练与评测数据**：使用 RAVDESS、Emo-DB、SAVEE 和 TESS 四条表演型语料。RAVDESS 有 1,440 条原始录音，表内 5,728 是增强训练样本口径；其余分别为 535、480 和 2,800 条语句。协议 A 按说话人分折，协议 B 按语句层五折且说话人可同时进入训练与测试。
- **算力与训练耗时**：原文报告训练环境为 Intel Core i9 级 CPU、NVIDIA RTX 4090 GPU（24 GB 显存）、64 GB 系统内存；软件为 Python 3.11、PyTorch 2.2、scikit-learn 1.4 和 NumPy 1.26。GPU 数量与并行配置未披露。
- **核心超参数与配置**：Transformer 为四层、模型宽度 256、8 个注意力头、前馈宽度 512、丢弃率 0.1；库为三层、每层 100 个量子启发神经元，泄漏率依次为 0.30、0.40、0.50，复数权重实虚部取自 −0.10 到 0.10 的均匀分布。Adam 学习率 0.001、批大小 32、训练 50 轮。贝叶斯优化采用 Matérn-5/2 核，共 20 次评估，随机种子 42。各数据集选中的谱半径、邻域大小、捷径概率、旋转参数依次为 RAVDESS 0.92、6、0.18、0.65；Emo-DB 0.94、5、0.15、0.70；SAVEE 0.90、6、0.20、0.60；TESS 0.95、4、0.12、0.72。岭回归正则系数、默认超参数和 SMOTE 邻居数未披露。
- **推理速度与部署开销**：批量大小为 1、平均语音长度 2.0 s 时，完整模型推理延迟 42 ms，浮点运算量 2.4 G FLOPs，峰值内存 620 MB；无 Transformer 的 Qubit SW Deep-ESN 为 18 ms、0.5 G FLOPs、310 MB；仅 Transformer 为 31 ms、2.0 G FLOPs、540 MB。上述数值仅在所列 GPU 配置下成立，原文未报告低功耗设备结果；本页不报告 RTF 或据此作实时性结论。
- **开源产物与协议状态**：所给材料没有提供作者侧代码仓库、模型权重、演示或说明文档；唯一明确列出的外部链接是 TESS 数据集的第三方 DOI，当前可访问，但它不是作者模型代码或权重。
- **附录与补充材料要点**：所给材料未见附录。正文未披露岭回归正则系数、贝叶斯优化的默认超参数、SMOTE 邻居数、序列到单向量聚合算子、音频通道数以及单句部署时按说话人归一化的替代方案。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.40426v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：对 Transformer、三层类量子小世界储备池、闭式岭回归及超参搜索给出较完整的结构和数值规格，并明确量子启发仅在经典硬件模拟。

- 核心优势：在四个受控表演语料的 Protocol B 报告里，所提方法 WA/UA 高于所列两类储备池参照，增益主要集中在 RAVDESS 与 SAVEE；TESS 的 macro-F1 仅持平，且需注意协议并非统一重训。

- 核心优势：除单划分外还给出五随机种子交叉验证、噪声、跨语料及 GPU 时延、内存与 FLOPs 观测，使证据不限于单一最佳点，尽管多项统计仍需补证。

- 主要短板：原文消融表与正文的部件贡献说明无法逐项核对，本页不报告其消融数值或贡献排序。

- 主要短板：原文成本表中的 RTF 无法由所报延迟与时长核对，本页不报告 RTF 或据此作实时性结论。

- 主要短板：/SMOTE 的插入位置缺少一致可核对的原文说明；Protocol A 测试说话人逐说话人 MVN 的统计来源亦未解释，流程存在信息缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
