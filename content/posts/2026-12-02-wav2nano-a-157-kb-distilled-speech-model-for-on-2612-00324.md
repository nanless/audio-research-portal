---
title: "Wav2Nano: A 157 KB Distilled Speech Model for On-Device Vocal Affect Estimation"
date: 2026-12-02
draft: false
tags: [语音情感识别, 知识蒸馏, 端侧运行, 语音]
categories: [论文速递]
description: "针对手机端持续语音情感估计中每段音频重复计算带来的内存与延迟压力，论文把 24 层 WavLM 教师蒸馏为 31,459 个参数的卷积学生 Wav2Nano，在相同 1,148 条 14 人 CREMA-D 子集上把开心相对愤怒的效价 AUC 从 0.40 提升至 0.707，同时以 0.840 GFLOPs 与单线程 19.52 ms 中位延迟完成 10 秒打分，代价是效价仍明显弱于唤醒度且结论仅限于表演语音的排序区分。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.00324"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "极小语音模型如何在手机上估计语气情感"
paper_digest_original_title: "Wav2Nano: A 157 KB Distilled Speech Model for On-Device Vocal Affect Estimation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.00324v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.00324v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.00324v1.pdf"
paper_digest_primary_task: "语音情感识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"setting","id":"setting.on-device","label":"端侧运行"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对手机端持续语音情感估计中每段音频重复计算带来的内存与延迟压力，论文把 24 层 WavLM 教师蒸馏为 31,459 个参数的卷积学生 Wav2Nano，在相同 1,148 条 14 人 CREMA-D 子集上把开心相对愤怒的效价 AUC 从 0.40 提升至 0.707，同时以 0.840 GFLOPs 与单线程 19.52 ms 中位延迟完成 10 秒打分，代价是效价仍明显弱于唤醒度且结论仅限于表演语音的排序区分。"
paper_digest_reader_sections: [{"heading":"手机持续监听为何需要极小情感模型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"注意力教师与卷积学生的两条打分路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"深度可分离卷积与可学习池化如何压缩计算","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"固定结构下修订目标与权重的两阶段蒸馏","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"运算延迟下降与三维度区分的保留情况","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"表演语音与 Mac 计时的结论边界与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Independent Researcher"],"name":"Sabber Ahamed"}]
paper_digest_abstract_sha256: "979afb1c6c52f715d919cafdfc396ca61f45526bb2cdd5d82ed64a797e0bada9"
paper_digest_sidecars: {"citation.bib":{"sha256":"e80c704b84a546aa3a91b5dc78900edae546a98fa6a90f91ecaf7fd951a68a18","url":"/audio-research-portal/client/papers/2026-12-02/2612-00324/citation.bib"},"citation.json":{"sha256":"5779858e0450a6d7e7add5e9b763ae3e623173588300a7e220ed1af599754d88","url":"/audio-research-portal/client/papers/2026-12-02/2612-00324/citation.json"},"citation.ris":{"sha256":"5203929f9cc0713371a129194e6a895d1c25d64e820a81f85954ca1b0746ffb6","url":"/audio-research-portal/client/papers/2026-12-02/2612-00324/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"be6e8412e971996598129b9b809e1987fafe732d9d46387cbda59485dca5767b","url":"/audio-research-portal/client/papers/2026-12-02/2612-00324/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4bacaad99b8cb23f74b54fb1598c8290c1c3268f0dd963af89024d4ca4f42f4d"
paper_digest_api_reader_plan_sha256: "cca40275a280378421888c2d39aa868fcf88748b8115f4f092febdabc9d54098"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f99250c56a110df7088f82a8db82ef772f9877196ec55399e2d6e71c6df4181b"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6c161407642176ca0c5c3888fcb8c67035f9b9545a3f176f0c4bf7bb7712ae6e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4c9a4602cf38479f9079e4ad92a372a0d236c137d1e0ea896afb1afa59666813"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2beaec36c3b3e363777fcc7ac81ff3d9d3e6a199bfc3a31fdd4a1ad5d7432265"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 极小语音模型如何在手机上估计语气情感

> 英文题目：*[Wav2Nano: A 157 KB Distilled Speech Model for On-Device Vocal Affect Estimation](https://arxiv.org/abs/2612.00324v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[端侧运行](/audio-research-portal/papers/?concept=setting.on-device)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.2/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 6.0/10 | 清晰度 7.1/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.7/10


## 👥 作者与机构

- Sabber Ahamed：Independent Researcher

## 📌 核心摘要

**问题与瓶颈：** 本文处理 16 kHz 采样语音到三维人声情感分数的映射，以 10 秒窗为统一计数口径，输出为每段一个唤醒度、一个支配度和一个效价分数，分别刻画声音听感上的能量、果断程度与褒贬倾向。教师模型 Odyssey WavLM 用 24 层 Transformer 关联全段语音帧，对 10 秒输入需要 360.624 GFLOPs 和 318,607,043 个参数，无法在手机录音同时反复执行。作者复刻的 Wav2Small 本地基线为 67,577 个参数和 1.564 GFLOPs，原文献报道约 72,000 个参数，仍需进一步压缩。更关键的是第一版学生在 CREMA-D 评估子集上唤醒度与支配度 Pearson 相关系数高达 0.995，效价把愤怒排在愉悦之前，愉悦相对愤怒的 AUC（曲线下面积）仅为 0.40，说明单纯拟合教师三分数未能保留效价与支配度的区分能力。

**核心思路与方法架构：** 与最接近的 Wav2Small 卷积学生相比，Wav2Nano 保留卷积加学习池化路线但进一步收窄规模并修正训练目标，架构保持 31,459 个参数不变。沿一条 10 秒 16 kHz 波形看，模型先把波形转为对数梅尔帧，再经 2 个标准卷积捕捉局部时频模式，随后 4 个深度可分离块逐段滤波并用 1×1 卷积混合通道，同时降低帧率，再由学习到的池化权重强调重要帧并输出均值与离散度共 64 个池化值，经投影头得到三个分数。首阶段用 WavLM 教师的三分数作目标并混合 CREMA-D、LibriSpeech、FSD50K 与 FMA 数据训练，推理时仅学生运行。在第 130,000 步保持架构不变恢复训练，改用 emotion2vec+ large 的 9 类情绪概率按人工赋分加权合成三维目标，例如愤怒支配度赋 0.75 而恐惧赋 0.20，并提高情绪语音采样比例与支配度、效价误差权重，直至第 230,000 步得到出厂检查点。

**关键实验与核心代价：** 在同一 10 秒 16 kHz 输入的前向算术计数中，Wav2Nano 为 0.840 GFLOPs，低于 WavLM 的 360.624 GFLOPs，约为教师计数工作量的 1/429，也低于 Wav2Small 的 1.564 GFLOPs，运算量减少 46.3%。同一 M3 Mac 单 CPU 线程实测显示，10 秒窗 Wav2Nano 中位延迟为 19.52 ms，低于 Wav2Small 的 35.15 ms，减少 44.5%，5 秒窗中位与 95 分位为 8.53 ms 和 9.68 ms，低于对照的 18.21 ms 和 19.89 ms。情感区分上，同一 1,148 条 14 人 CREMA-D 子集上愉悦相对愤怒的效价 AUC 从 0.40 变为 0.707，唤醒度与支配度相关从 0.995 变为 0.646，推理成本不变，出厂模型在 RAVDESS 与德语 EmoDB 上效价 AUC 分别为 0.792 和 0.678。主导代价集中在首个卷积层，其以 2×4999×26×16×16×9 计得 598.9 MFLOPs，占总量 71.3%，而 8 位导出削弱唤醒度与效价区分故保留 FP32，本文用 AUC 排名度量区分度，未做人工主观听测。

**适用边界与深读导览：** 上述区分结论仅在表演语音的三组对照与排名指标下成立，未验证自然交谈语音与听者一致性，14 人子集是否曾参与训练因文件清单不全而存疑，且延迟在 M3 Mac 单线程合成波形上测得，尚未在具名 iPhone 与 Android 真机复测。效价与支配度的改善来自目标与权重调整而非架构变化，8 位量化与大循环变体的负结果提示压缩边界。欲深究早期卷积算量推导与三数据集对照口径，可查阅下方方法概述和架构、实验结果与细节详述对应说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 手机持续监听为何需要极小情感模型

在手机上分析语音时，每新增一段音频都要重新计算一次，模型既要能装进内存，又要在麦克风持续收音的同时给出预测。关键词检测研究说明了结构选择的重要性，张等人在微控制器内存与算力预算下比较多种语音模型，发现采用深度可分离卷积的网络达到 95.4% 的关键词准确率。这提示局部滤波结构可能在受限设备上保留有用区分，而每段重复的开销决定了选型必须同时看内存占用与单次等待，而非只看一次性训练成本。

本文关注的输出是声音情感的 3 个连续维度，分别是声音听起来有多亢奋的唤醒度，有多强势的主导度，以及表达有多积极或消极的效价。输入是 16 kHz 采样的一段波形，输出是每个片段 3 个分数，分别回答多亢奋，多强势与多积极消极，没有分类标签的硬判决。教师模型是包含 24 层 Transformer 的 WavLM 编码器，它通过注意力关联片段内相距较远的帧，参数规模达到 3 亿量级，无法直接在手机上持续运行。

已有先例是 Wav2Small，它用大语音模型教会一个约 72,000 个参数的卷积学生估计声音情感，本地复现基线的参数为 67,577 个。作者的第一个学生几乎没有学到区分，唤醒度与主导度同步起伏，在 CREMA-D 评测子集上的 Pearson 相关系数为 0.995，效价甚至倾向于把愤怒排在开心之前。这一失败把问题具体化为更小的学生能保留哪些区分，以及修订监督能否在不增加推理开销的前提下修复主导度与效价。

作者把教师替换为全卷积学生 Wav2Nano，保持结构固定而修改训练目标与损失权重，比较相同 10 秒波形下的运算量，在同一 CPU 上计时两个紧凑模型，并逐维度检查学到了什么。后续结论能否成立，取决于评测语音是否为表演语音，同一组说话人是否参与过训练，以及延迟测量是否与手机实际运行条件一致。

从复述角度可以抓住输入输出与评价方式，输入为固定时长波形，输出为 3 个连续分数，评价用排序指标而非分类准确率。这种设定决定了后续所有数字都是排序能力与运算耗时的比较，而非对真实对话情感的直接验证，阅读时应先接受这一口径，再看压缩保留了什么。

### 注意力教师与卷积学生的两条打分路径

教师与学生从同一波形出发，走两条不同路径得到相同的 3 个分数。教师先提取学习特征，再用 24 层 Transformer 建立远距离帧间联系，最后对帧级表示取均值与离散度并映射到唤醒度，主导度与效价。学生则先把波形转为对数梅尔帧，再用局部卷积检测时间与频率上的局部模式，逐步降低帧率，最后学习每一帧的贡献并汇合为固定向量输出 3 个分数。两路输入相同而中间归纳偏置完全不同，这是理解蒸馏难度的起点。

下面的架构示意值得在阅读方法前先建立整体位置感，左侧是共用的 16 kHz 语音波形，上路蓝色为教师的注意力路径，下路橙色为学生的卷积路径，中间分别是远距离关联与局部滤波加通道混合，右侧都收敛到唤醒度，主导度与效价 3 个分数，训练时教师只提供目标，手机上只运行学生。沿箭头先看主路径再看分支汇合，有助于定位后续张量流的收缩点。

![原论文 Figure 1：Two paths from speech to vocal affect.](/audio-research-portal/images/papers/2612.00324/figure-1-904b001771329007.png)

*论文图 1：教师与学生两条路径对比，上路注意力关联远帧，下路局部卷积加权汇合，训练时教师提供目标，手机上只运行学生（原论文 Figure 1）。*

图中上路蓝色为 WavLM 教师，下路橙色为 Wav2Nano 学生，左侧共用一段波形并以灰色箭头分叉。中部教师以一排圆点表示帧，顶部多条弧线跨接远近圆点表示注意力关联，学生则以浅深橙色热图表示对数梅尔帧，以堆叠方块与小方核表示深度滤波与逐点混合。右侧两路都先收敛到一个大圆点再分出 3 条细线，对应相同的唤醒度，主导度与效价，图注明确训练时教师只提供目标，手机上只运行学生。

学生的汇合点是 64 个汇合值，经池化投影与输出头得到 3 个分数。教师在第一阶段训练中提供 3 个目标，推理阶段只运行学生。原文未披露对数梅尔的具体帧长与步长，逐层张量形状与通道数也只披露了首个大卷积的细节，其余层的维度如实缺失，复现时不能自行补齐，只能以已披露的首层与汇合点为锚点把握主干。

若以 1 秒波形类推，采样点与帧数按比例收缩，但原文只给出 10 秒下的 4,999 帧与运算分解，未给出帧率与各层形状的缩放公式，因此不能自行按线性外推逐层运算。教学时应以 10 秒为唯一可核算的锚点，其余时长只谈趋势不算具体数值，避免把未披露的维度当作已知条件。

### 深度可分离卷积与可学习池化如何压缩计算

与教师相比，实质改动是用全卷积编码器替换 Transformer 编码器，保留三输出回归设定。学生前端保留两个标准卷积，深层使用 4 个深度可分离块，每个块先在通道内独立滤波，再用 1×1 卷积混合通道，块之间降低帧率以压缩时间长度。这种设计把远距离建模交给可学习的帧加权与池化，而非注意力中的两两比较，归纳偏置从全局比较转向局部检测加自适应汇合。

从输入到输出的张量流可以按 10 秒 16 kHz 波形理解，共 160,000 个采样点，先转为对数梅尔帧序列，原文披露首个大卷积处理 4,999 帧与 26 个频带，输入与输出通道均为 16，核为 3×3。经过后续块与降采样后，帧序列被加权汇合为 64 个汇合值，再经池化投影与输出头得到唤醒度，主导度与效价各一个分数。中间各层的完整形状与帧率变化原文未逐层披露，只能以首层与汇合点为锚点理解主干收缩趋势，拆分与汇合点分别在前端分频与末端加权处。

封装层面，31,459 个参数的学生以单文件全精度 ONNX 形式发布，约 157 KB，已包含声学预处理。作者尝试过 8 位导出，发现会削弱唤醒度与效价的区分，因此正式发布保留全精度。在 Moto G Play 上的定性麦克风检查中，紧凑模型保留了预期的效价排序，而一个更大的循环变体出现了反转，这一观察支持了紧凑模型更适合部署的判断，但该检查未报告样本量与统计量，只能视为定性参考而非定量证据。

推理执行路径是离线整段打分而非流式自回归，计时起点为波形就绪，包含预处理，单线程运行，禁用内存池以减少干扰。原文未披露分块流式的前瞻窗口，缓存策略，采样步数与显存占用，因此不能推断长时连续监听下的累计延迟与内存增长，只能依据整段计时的中位与分位值理解单次开销，部署时需另测连续调用的稳定性。

### 固定结构下修订目标与权重的两阶段蒸馏

训练数据配方混合了语音，日常声音与音乐，语音来自 CREMA-D 与 LibriSpeech，日常声音来自 FSD50K，音乐来自 FMA，本地起始集合包含 10,145 个语音片段，共 10.64 小时。训练时把两段音频摘录混合后同时送入教师与学生，教师的 3 个分数作为学生的目标。这种混合输入迫使学生在叠加干扰下仍能复现教师的整体打分，也让非语音成分进入监督视野。

第一阶段结束后暴露了两个缺陷，唤醒度与主导度的 Pearson 相关系数高达 0.995，效价难以区分开心与愤怒。作者保持结构不变，在第 130,000 步恢复训练并修订目标与权重，改用 emotion2vec+ large 估计 9 类情感概率，再为每类在 3 个维度上赋值并按概率加权平均得到目标。例如愤怒的主导度赋值为 0.75，恐惧赋值为 0.20，使两个同样亢奋的情感在主导度目标上分开，同时提高情感语音采样比例并加大主导度与效价误差的权重，最终在第 230,000 步得到发布检查点。

训练硬件为单块 NVIDIA RTX 4090，峰值全精度算力为 82.6 TFLOP/s。从第 10,000 步到第 130,000 步的时间戳跨度为 15 小时 32 分钟。以 5 秒样本为例，计数的学生前向加反向需要 1.401 GFLOPs，教师预测需要 180.006 GFLOPs，在批量为 128 且教师在线运行时一次更新约需 23.22 TFLOPs 的模型运算。若使用预存目标，单次学生更新降至约 0.179 TFLOPs，另需一次性生成目标的开销，计数只含模型运算而不含数据搬运与框架开销。

需要明确的是冻结边界与目标来源发生了变化，第一阶段目标来自 WavLM，第二阶段目标来自 emotion2vec+ large 的加权映射，人工设定的维度赋值直接决定了主导度与效价的监督方向。原文未披露优化器，学习率，批量之外的完整超参，也未说明混合比例与损失权重的具体数值，因此该两阶段流程可以复述方向，但无法按原文逐值复现，权重调整的归因只能停留在方向层面。

若从成本角度理解两阶段的权衡，在线教师参与每次更新的开销最大，预存目标把单步模型运算降至约 0.179 TFLOPs，但需一次性全量生成目标。这种一次生成多次复用的策略适合教师远大于学生的蒸馏，只是原文未给出生成全部目标的总耗时与存储开销，无法核算端到端训练总成本，复现预算时应把目标生成单独列支。

### 运算延迟下降与三维度区分的保留情况

评测分为运算与延迟，以及 3 个维度的区分两部分，公平性前提是相同 10 秒 16 kHz 输入，运算只计卷积与矩阵乘法且每个乘加计为两次操作，耗时还包含归一化，非线性与访存。延迟在同一合成波形与同一运行配置下测量，区分任务在表演语音上以排序准确率 AUC 报告，0.5 为随机，平局计一半，缺少听众主观打分与自发语音验证，阅读时应把排序能力与听感一致性分开。

#### 运算量与延迟在相同输入下如何比较

下表在相同 10 秒 16 kHz 输入下比较参数量，前向运算与单线程暖机延迟，教师只给参数量与运算量，两个紧凑模型给出中位与 95 分位延迟。运算覆盖卷积与矩阵乘法，延迟在 15 英寸 M3 MacBook Air 上以单 CPU 线程测量，系统为 macOS 27.0，运行库为 ONNX Runtime 1.27.0，禁用 CPU 内存池，预热 20 次后计时 200 次，计时起点为波形就绪，包含声学预处理，保证了同一输入与同一计时口径下的可比性。

| Model | Parameters | GFLOPs | Median (ms) | p95 (ms) |
| --- | --- | --- | --- | --- |
| WavLM (teacher) | 318,607,043 | 360.624 | — | — |
| Wav2Small (local baseline) | 67,577 | 1.564 | 35.15 | 38.86 |
| Wav2Nano (distilled) | 31,459 | 0.840 | 19.52 | 21.51 |

表中 Wav2Nano 以 31,459 个参数与 0.840 GFLOPs 完成一次打分，约为教师 360.624 GFLOPs 的 1/429，比本地基线 1.564 GFLOPs 少 46.3% 的运算。其中 0.051 用于波形转频率特征，0.723 用于卷积编码器，0.067 用于池化投影与输出头，分项为独立舍入。首个卷积独占 71.3% 的运算，按两次操作计为 598,900,000 次，延迟从 35.15 ms 降至 19.52 ms，降幅为 44.5%，95 分位从 38.86 ms 降至 21.51 ms，5 秒窗口中位从 18.21 ms 降至 8.53 ms，95 分位从 19.89 ms 降至 9.68 ms。手机端每 2.5 秒检查一次说话人，每 10 秒分析一次已接受语音，这些间隔只说明何时有音频可打，表中延迟仍为 Mac 上打分耗时。

#### 3 个维度保留了多少区分

下表为发布模型的 3 个对比任务，唤醒度比较愤怒，恐惧与开心相对悲伤，中性与厌恶，主导度比较愤怒与恐惧，效价比较开心与愤怒。AUC 表示随机抽取时前组排在后组之前的概率，平局计一半，0.5 为随机，另给出唤醒度与主导度的相关系数，相关越低说明 2 维纠缠越轻。3 个任务共用同一发布检查点，跨 CREMA-D，RAVDESS 与德语 EmoDB 3 套语料报告，便于观察跨数据集的稳定性。

| Production model | CREMA-D | RAVDESS | EmoDB (German) |
| --- | --- | --- | --- |
| Arousal AUC | 0.826 | 0.722 | 0.847 |
| Dominance AUC | 0.927 | 0.797 | 0.804 |
| Valence AUC | 0.707 | 0.792 | 0.678 |
| Arousal–dominance correlation | 0.646 | 0.223 | 0.481 |

发布模型在 CREMA-D，RAVDESS 与德语 EmoDB 上的唤醒度 AUC 为 0.826，0.722 与 0.847，主导度为 0.927，0.797 与 0.804，效价为 0.707，0.792 与 0.678，唤醒度与主导度相关系数为 0.646，0.223 与 0.481。在相同 1,148 条 14 人 CREMA-D 子集上，再蒸馏把开心相对愤怒的效价 AUC 从 0.40 提升至 0.707，相关系数从 0.995 降至 0.646。早期在第 50,000 步的存档对比中唤醒度差距为 0.019 而效价差距为 0.198，但该对比与发布模型的选片不同，不能证明与教师持平，文件清单也未排除 14 人提前参训，结论只限于表演语音的排序区分，未验证自发语音的听众一致性，也未报告方差与置信区间。

### 表演语音与 Mac 计时的结论边界与选型建议

结论首先受语音类型的限制，所有区分任务都用表演语音的固定对比定义，唤醒度比较高低能量组，主导度比较愤怒与恐惧，效价比较开心与愤怒，AUC 只度量排序先后，不等同于听众对自发语音的感受一致性。原文明确指出与自发语音听众的一致性仍是开放问题，因此不能把排序分数直接解读为通用情感识别准确率，缺少人工听测是本文与听感验证之间的明确缺口。

部署条件的验证也不完整，延迟在 15 英寸 M3 MacBook Air 上以单 CPU 线程与合成波形测得，手机端每 2.5 秒检查说话人，每 10 秒分析已接受语音，只说明何时有音频可打。作者的下一步是按相同 10 秒输入在具名 iPhone 与 Android 真机上测量中位与 95 分位延迟，在此之前不能把 Mac 耗时直接当作手机耗时，连续监听下的发热与调度影响也未测量。

复现前提存在三处缺口，一是本次核查未发现可验证的作者代码与权重下载，训练超参与混合比例等细节原文未披露，二是发布模型与早期教师对比的选片不同，不能据此主张与教师持平，三是 14 人 1,148 条子集是否提前参与训练仍存疑，文件清单留有空白。8 位导出削弱区分的记录与 Moto G Play 定性检查都缺少统计量，只能作为选型参考，无法支撑定量结论。

工程选型上，若目标是在通话中持续打分且内存与等待时间受限，Wav2Nano 的全精度单文件与较低运算更合适，进一步降本应先看首个大卷积，它独占主要运算。若应用对效价敏感，则需注意效价始终弱于唤醒度，跨语料德语 EmoDB 上的表现也低于同语料内的主导度，部署前应在目标人群的自发语音上补充听众一致性验证，而非仅依赖表演语音的排序指标，这也是成本与能力之间最现实的权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 采样波形，主评测为 10 秒窗口，对数梅尔前端为 26 个频带，首个大卷积处理 4,999 帧，推理延迟在单 CPU 线程上测量，手机端每 10 秒打分一次，原文未披露帧长步长与前瞻延迟
- **训练与评测数据**：语音来自 CREMA-D 与 LibriSpeech，日常声音来自 FSD50K，音乐来自 FMA，本地起始集合含 10,145 个片段共 10.64 小时，评测用 14 人 1,148 条 CREMA-D 子集及 RAVDESS 与德语 EmoDB，原文未披露完整划分与混合比例
- **算力与训练耗时**：训练使用单块 NVIDIA RTX 4090，峰值为 82.6 TFLOP/s，第 10,000 步至第 130,000 步耗时 15 小时 32 分钟，推理计时在 15 英寸 M3 MacBook Air 上以单 CPU 线程完成
- **核心超参数与配置**：第 130,000 步恢复训练至第 230,000 步发布，批量为 128，5 秒样本学生前后向为 1.401 GFLOPs，教师预测为 180.006 GFLOPs，情感采样与损失权重加大但具体数值原文未披露，优化器与学习率原文未披露
- **推理速度与部署开销**：10 秒输入前向为 0.840 GFLOPs，中位延迟为 19.52 ms，95 分位为 21.51 ms，5 秒输入中位为 8.53 ms，参数为 31,459 个，全精度文件约 157 KB，8 位导出会削弱区分
- **开源产物与协议状态**：本次核查未发现可验证的作者代码与权重下载，原文未给出可确认的公开链接，复现需按文中配方与目标重建，不能直接运行作者系统
- **附录与补充材料要点**：原文无独立附录，关键补充已在正文说明，包括不同评测选择无法证明教师持平，14 人语音是否参与前期训练仍存疑，以及自发语音听众一致性尚未验证

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.00324v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一10秒输入下0.840 GFLOPs约为教师1/429，较本地基线减少46.3%且M3单线程中位延迟降低44.5%。

- 核心优势：同一1148条14人子集效价AUC从0.40提升至0.707且唤醒度支配度相关从0.995降至0.646，推理成本不变。

- 核心优势：两阶段蒸馏与首卷积598.9 MFLOPs占71.3%的可核对成本拆分完整，给出明确压缩起点。

- 主要短板：14人声音是否参与训练因文件清单不全存疑，存在潜在泄漏且统计不确定性未报告。

- 主要短板：延迟仅在M3 Mac合成波形单线程测得，未在具名iPhone与Android真机复测。

- 主要短板：损失权重与情绪采样比例未量化且8位量化退化仅定性描述，收益归因偏弱。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
