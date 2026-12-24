---
title: "Reinforcement Learning for Music Generation with Pairwise Reward Modeling"
date: 2026-12-23
draft: false
tags: [音乐生成, 强化学习, 偏好优化, 多模态学习, 数据集]
categories: [论文速递]
description: "DuetJudge 以同一文本描述下的两两比较学习“对齐优先、质量其次” 的 A、B、平局判定，再把三分类概率聚合成组内相对奖励，借无分类器引导感知的序列策略优化改善多尺度音乐生成；收益限于 10 秒器乐与已测生成器，两两评审本身也不等于绝对质量或防奖励失真保证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.32933"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "同题成对判定如何把文本对齐与音质送入音乐生成强化学习"
paper_digest_original_title: "Reinforcement Learning for Music Generation with Pairwise Reward Modeling"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.32933v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.32933v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.32933v1.pdf"
paper_digest_version_manifest_sha256: "4db6e12d59b1fcab45e81d3d71b5ab8f5af0d52c9a9ccd48ccef0f6c52cdacf0"
paper_digest_primary_task: "音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "DuetJudge 以同一文本描述下的两两比较学习“对齐优先、质量其次” 的 A、B、平局判定，再把三分类概率聚合成组内相对奖励，借无分类器引导感知的序列策略优化改善多尺度音乐生成；收益限于 10 秒器乐与已测生成器，两两评审本身也不等于绝对质量或防奖励失真保证。"
paper_digest_reader_sections: [{"heading":"从独立打分到同题两两比较：音乐生成奖励缺了什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同题双音频如何联合编码并输出 A、B 或平局","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三类比较监督与两阶段判定训练","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"从两两概率到组内奖励，再到无分类器引导感知的更新","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"独立判定、自动代理与人工听测给出的证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融把比较方式、数据组成与奖励构造逐步拆开","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与结论能走多远","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Texas at Austin"],"name":"Zhisheng Zheng"},{"affiliations":["NVIDIA"],"name":"Zhifeng Kong"},{"affiliations":["NVIDIA"],"name":"Sang-gil Lee"},{"affiliations":["NVIDIA"],"name":"Mingbo Ma"},{"affiliations":["NVIDIA"],"name":"Jaehyeon Kim"},{"affiliations":["NVIDIA"],"name":"Arushi Goel"},{"affiliations":["University of Texas at Austin"],"name":"David Harwath"},{"affiliations":["NVIDIA"],"name":"Mohammad Shoeybi"},{"affiliations":["NVIDIA"],"name":"Bryan Catanzaro"},{"affiliations":["NVIDIA"],"name":"Wei Ping"}]
paper_digest_abstract_sha256: "e8aa0f43ca2f484b49d6e24c65902054df11c60cbeae609cd950f059cfa0619e"
paper_digest_sidecars: {"citation.bib":{"sha256":"6a9ecf5195ba4f1764618665b59ae0699bd7ca8ee33803a7f22d07f9684742c9","url":"/audio-research-portal/client/papers/2026-12-23/2612-32933/citation.bib"},"citation.json":{"sha256":"0b737a342f149e2f2f350f135aa5178b98409be88fa607471c00dcb91cf0e115","url":"/audio-research-portal/client/papers/2026-12-23/2612-32933/citation.json"},"citation.ris":{"sha256":"5d051eb7c90b9691555393c2e7597a5909633490b896b572e24f0020b958bd45","url":"/audio-research-portal/client/papers/2026-12-23/2612-32933/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"542ec79d7c85d4c1bd4f84fac1b4145535f887f01acdd598990280164686ad5b","url":"/audio-research-portal/client/papers/2026-12-23/2612-32933/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "319d905d0132529b36b9a197824e1eea63638cc7ecaa1a92263a8a221be909a6"
paper_digest_api_reader_plan_sha256: "1d6a1617928af5906ee5bc7445a018589bf62cb905fd95d4a2aee9176eca66f3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "adc1bb33cc547c834cc9e96e8f7ded6c0c30a8902f57b3de8050869aba3ee65b"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ce94456af65008cee0e250a403ac73a2d8e3ecd7196adbb054a4b154b25080ef"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6e9a283e074d98494b03e5113b17b5eb851eed340482db1b6461f13971ea50d8"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3319e7601bc28ce004c20b1f125b06b2a93a5671be21e2726a02b05811d33a8e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 同题成对判定如何把文本对齐与音质送入音乐生成强化学习

> 英文题目：*[Reinforcement Learning for Music Generation with Pairwise Reward Modeling](https://arxiv.org/abs/2612.32933v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.2/10 | 实验充分 6.9/10 | 清晰度 7.0/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 8.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Zhisheng Zheng：University of Texas at Austin
- Zhifeng Kong：NVIDIA
- Sang-gil Lee：NVIDIA
- Mingbo Ma：NVIDIA
- Jaehyeon Kim：NVIDIA
- Arushi Goel：NVIDIA
- David Harwath：University of Texas at Austin
- Mohammad Shoeybi：NVIDIA
- Bryan Catanzaro：NVIDIA
- Wei Ping：NVIDIA

## 📌 核心摘要

**问题与瓶颈：** 文本到音乐生成需要奖励同时判断音乐是否符合输入描述、听感是否足够好。现有点点评测器为每个候选独立给分，必须用统一绝对标尺覆盖不同音频来源和生成器；即使训练时使用成对标签，推理时也不观察另一候选，难以落实“描述对齐优先、质量用于区分接近候选”的比较。把多个维度压成单一分数还可能让音质伪影或某一属性掩盖描述不匹配。

**核心思路与方法架构：** DuetJudge 以 Audex-2B 为底座，不增加标量评分头，而是把同一描述和两个 10 秒器乐片段放入共享上下文，直接输出 `A`、`B` 或平局 `Tie`。每个片段重采样至 16 kHz、补零到 30 秒，由冻结的 AF-Whisper 编码器形成 750 个 1,280 维特征，再经两层 MLP 投影到 2,048 维语言空间；语言模型、词元嵌入与投影层微调，编码器保持冻结。监督由专家标注的整体偏好、六类细粒度对齐比较及同源受控退化比较组成，共 287,718 对；训练保留 `Tie`、交换 A/B 顺序并混入理解任务。强化学习阶段冻结裁判，对同一描述的多个候选按两种展示顺序汇总决策概率，形成组内相对奖励；自回归生成器采用与无分类器引导（CFG）一致的采样和似然评估，并以组序列策略优化（GSPO）更新，分布外扩散生成器则使用基于前向加噪的 DiffusionNFT。

**关键实验与核心代价：** 在仅保留人工一致标签的裁判测试中以准确率（↑）比较，DuetJudge 总体为 71.0%，高于同训练设置下的点式 Bradley–Terry 标量基线 DuetJudge-BTRM 的 63.0%，并在 `Tie` 与非 `Tie` 子集上均领先；这构成直接成对奖励相对标量基线的关键消融。对齐—质量冲突构造中以构造标签为参考，DuetJudge 为 66.3%，高于 DuetJudge-BTRM 的 60.0%；同源质量退化对中以原始片段为参考，DuetJudge 为 86.3%，高于 77.5%，但低于 Audiobox-PQ 的 95.0%。在 Song Describer Dataset 的非声乐测试集上，以冻结 DuetJudge 为奖励优化 Audex-2B Base 后，人工总体质量（OVL，1–5 分，↑）由 2.697 升至 3.147，描述相关性（REL，1–5 分，↑）由 2.606 升至 2.927，且五项自动指标均高于 Base；Audex-30B-A3B 也同步改善。具体代价上，裁判的两阶段训练在 16 个 8-GPU 节点（共 128 块 GPU）上进行，第二阶段全局批大小 128、每卡微批大小 1、最大打包序列长度 131,072，并从第一阶段第 13,469 步检查点初始化、以第 400 步检查点冻结为下游奖励；策略优化分别需 16 块策略 GPU 与 16 块裁判 GPU（Audex-2B）、48 块策略 GPU 与 16 块裁判 GPU（Audex-30B-A3B），以及 6 块策略 GPU 与 2 块裁判 GPU（扩散模型）。

**适用边界与深读导览：** 结论只覆盖 10 秒器乐、对齐优先准则、已测生成器和描述分布，不能直接外推至人声、长音频或相反优先级；奖励是采样对手间的相对排序，并非绝对质量。单项指标并非全部第一：质量退化测试中 Audiobox-PQ 更高，奖励优化后的描述相关性也由 MuQ-MuLan 取得更高值，因此收益是联合权衡。阅读时应重点核对裁判准确率的分母与人工一致性筛选、不同展示顺序的平均方式、码流非法候选的处理，以及奖励在自回归和扩散两种更新中的梯度方向。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 从独立打分到同题两两比较：音乐生成奖励缺了什么

文本到音乐生成的成功标准，是音频在给定文本描述下同时满足请求并保持可听的制作质量。用户要求“缓慢、悲伤的大提琴独奏” 时，节奏欢快、制作精良的流行乐偏离请求；乐器与情绪贴合却带明显噪声或编码失真的样本，也同样偏离理想答案。同一文本下的两个候选因而常在文本对齐和感知质量上互有胜负，单看其中一面会给出错误偏好。

既有逐点评测器分别覆盖不同侧面：MuQ-MuLan 衡量音乐与文本的相似度，Audiobox Aesthetics 预测纯音频的听感与制作质量，CMI-RM 分成音乐性和文本对齐两项，TuneJury 给出一个总体偏好分数。虽然 CMI-RM 与 TuneJury 训练时使用过成对偏好标签，推理时仍逐个候选打分，缺少观察另一候选后再判断当前差异是否要紧的步骤。独立标量还依赖跨数据集、跨生成器的绝对标尺；直接当作强化学习奖励时，策略可能利用指标漏洞并偏离用户描述。

DuetJudge 因而把问题改写为同一描述条件下的联合比较：输入一段文本和两条 10 秒器乐候选，直接输出 A 胜、B 胜或平局（Tie）。其偏好标准明示为“文本对齐优先、感知质量其次”：一方在文本对齐上具有实质优势时由对齐决定胜负；二者对齐程度可比时再以感知质量区分；两方面都可比或听觉证据不足时输出平局。平局选项让评审在差异不足时弃权，减少强迫二选一带来的噪声。

全文证据链是：先用三类比较数据训练一个冻结的成对评审，再把它的三分类概率聚合成同一文本下各候选的相对奖励，最后用该奖励优化自回归与扩散两类生成器。其贡献在于把偏好标准写入判定监督并反过来优化生成策略；全部结论限于原文考察的 10 秒器乐片段、文本分布和已测生成器。

### 同题双音频如何联合编码并输出 A、B 或平局

DuetJudge 建立在 Audex-2B 的多模态结构上，沿用语言模型原有输出词表；两个候选的音频特征与文本描述、比较指令一起进入共享上下文，最后由语言模型生成判定结果，标量分数回归头未新增。

#### 从一秒切片到两路音频张量

设想从一条 10 秒候选中先取开头 1 秒来跟踪采样：16 kHz 单声道对应 16,000 个采样点；在 25 Hz 的特征率下，这 1 秒占 25 个时间步，每个时间步有 1,280 维。真实判定送入整段 10 秒并补 0 到 30 秒编码窗，因此每个候选最终得到 750×1,280 的连续特征矩阵，其中前 250 个时间步对应原来的 10 秒，后 500 个时间步来自零填充。两个候选分别经过同一个冻结的 AF-Whisper 音频编码器，得到两份同形状特征。

每一份 750×1,280 特征随后经过两层感知机适配器，逐时间步投影成语言模型的 2,048 维嵌入。候选 A 与候选 B 的投影特征分别插入提示中的两个声音占位位置，与文本描述和比较指令组成一个共享序列；文本侧词元数、词表大小和总序列位置数原文未披露。序列通过 28 层、隐藏维度 2,048、前馈维度 9,216 的解码器，并使用 16 个查询头、8 个键值头的分组查询注意力；最终仍由原来的语言模型输出头给出词表分布，而非给每条音频输出独立实数。

#### 判定输出与训练方向

训练时，从 Audex-2B 出发，先强化音乐理解，再做比较判定专训。判定专训中，完整语言模型及其词元嵌入、音频投影适配器都会更新，AF-Whisper 保持冻结；模型仍保留原输出头，标量奖励头未引入。目标输出是一个只含决策字段的 JSON 对象，字段值为 A、B 或 Tie。自回归交叉熵只作用于助手最后的决策响应，包括格式和回合结束符号；系统提示、用户文本与音频输入位置全部被掩码，因此模型学的是“给定条件后选哪一个”，训练目标集中于选择结果。

奖励计算时，模型先贪心地生成决策响应，在前 128 个生成步内定位决策键后的首个标签位置，在该位置对词表做 softmax，取概率最高的 50 个词元，再按解码字符串的开头分别归入 A、B、T 三桶并重新归一化。得到的是决策位置的三分类概率估计；完整标签序列似然不作为目标。平局桶使用以 T 开头词元的质量，三桶一起归一化。

#### 显式优先级落在哪里

“对齐优先、质量其次” 同时写在比较提示、监督数据和输出选项中。提示要求模型先看风格、器乐、情绪、节奏与整体音乐行为是否贴合描述，再把清晰度、失真、噪声和音乐连贯性当作对齐接近时的决胜因素；不确定或二者相当就输出平局。输入中始终保留同一个文本描述，模型因此看到的是同一请求下的两个候选，比较对象具有共同条件。

### 三类比较监督与两阶段判定训练

#### 数据总表与 3 路职责

每个监督样本由同一文本描述、两条 10 秒候选和标签 A、B 或平局构成。原文将数据分成整体偏好、细粒度对齐和感知质量三类，下表汇总总体规模；样本数按候选顺序反转增强前计数，音频时间与音频词元数分别汇总。

| Data family | Label source | # Samples | Audio hours | Audio tokens |
| --- | --- | --- | --- | --- |
| Holistic Preference | Expert labels | 163,327 | 908 | 82 M |
| Fine-grained Alignment | Controlled comparisons | 65,152 | 362 | 33 M |
| Perceptual Quality | Same-source degradation ordering | 59,239 | 329 | 30 M |
| Total |  | 287,718 | 1,599 | 145 M |

三类合计 287,718 个比较、1,599 小时音频和 145 M 音频词元；其中整体偏好 163,327 个、908 小时，细粒度对齐 65,152 个、362 小时，感知质量 59,239 个、329 小时。样本量、音频时长与词元数采用不同口径，比例需分别核算。

整体偏好数据覆盖真实与真实、真实与生成、生成与生成三类比较，包括跨生成器和同生成器不同随机种子。构造时先用 MuQ-MuLan 看文本对齐、用 Audiobox-PQ 看感知质量来筛选候选；两项指标只用于候选预筛，标签由音乐专家在同题条件下按“对齐优先、质量其次” 判定，并随机化候选位置。反转呈现时交换 A、B 标签，平局标签保持。

细粒度对齐包含速度、乐器、调性、和弦进行、风格与情绪六类，共 65,152 个。每段描述聚焦一个属性，参考标注决定谁匹配；非平局对中仅一方匹配该属性，平局对中两方都匹配且 Audiobox-PQ 分数接近。候选在其他音乐属性上可以不同，这路数据要求评审把被点名的属性放在首位，减少音色或制作质量带来的干扰。

感知质量数据共 59,239 个，全部来自同一源片段的不同版本：原版对退化版，或同一退化家族中的轻退化对重退化，优先较轻者，标签中无平局。源片段需有至少 6.0 的 Audiobox-PQ 分数，随后共享 16 kHz 单声道、16-bit PCM、峰值上限 0.999 的预处理，再加入噪声、低通、有损编码、削波或丢包等退化。退化严重度只在同一家族内比较；这一路在对齐内容受控时训练评审分辨制作质量。

#### 两阶段训练与混合权重

第一阶段在音乐、音频和文本指令数据上加强理解；第二阶段从第一阶段的第 13,469 步检查点出发，对完整语言模型和音频适配器做比较专训。优化器为 Adam，峰值学习率 0.00002，权重衰减 0.05，全局批大小 128，第二阶段先预热 50 步再保持常数学习率；原文取第二阶段第 400 步检查点作为后续冻结评审。

第二阶段按比较行为分配采样权重。整体偏好作为基础，同文本的合成—合成比较获得额外强调，以贴近强化学习时同题候选的分布；细粒度对齐保留较高权重以守住文本条件；感知质量权重降到 0.2，避免容易识别的制作瑕疵压过语义差异。平局监督重点放在同题合成比较和细粒度对齐中更可能出现真实歧义的位置，加权后非平局与平局之比为 10∶1，并在两个候选顺序上等权采样。训练中还穿插单段音频与音乐理解、乐理问答及一般文本指令，尽量保留比较判断所依赖的听觉与文本能力。

### 从两两概率到组内奖励，再到无分类器引导感知的更新

#### 概率怎样聚合成组内奖励

对每段文本描述，生成器先采样若干候选，再把所有候选对按两种呈现顺序各交给冻结评审一次。设候选 i 与 j 在同一文本下比较：把 i 放在 A、j 放在 B 时判 i 胜的概率，与把顺序反过来时判位于 B 的 i 胜的概率取平均，得到 i 胜过 j 的概率 \(p_{ij}\)。候选 i 的奖励 \(r_i\) 是它相对每个保留对手的胜负概率差 \(p_{ij}-p_{ji}\) 的平均值。平局概率留在 A、B、平局 3 路归一化中，不重新分配给两边；因此概率差在 −1 到 1 之间，既保留弱偏好，也避免把不确定样本伪装成强胜负。完整比较所有对手时，各候选奖励之和为零，体现同题组内的相对量。

代码本序列在判分前会检查完整帧与码本编号；有效候选对无效候选直接赋予 +1 与 −1 的固定差，双方无效则给 0，这类比较绕过评审，仍计入奖励和对手计数。训练时的候选顺序交换与奖励时的顺序平均分属数据端和奖励端：前者同时给出正反两个呈现并交换 A、B 标签，平局标签保持；后者在奖励端把同一身份候选在两个顺序中的胜出概率合并。二者作用不同，消融也分开处理。

#### 引导策略的梯度怎样走

Audex 使用无分类器引导（CFG）生成码本词元。对同一已生成前缀，条件分支给出带描述的音频对数几率，空提示分支给出长度匹配但不含描述的音频对数几率，引导分布由二者按引导尺度线性混合后再除以温度并做 softmax。默认引导尺度为 3、温度为 1；尺度等于 1 时恢复纯条件策略，尺度大于 1 时放大条件与空提示之差。原文用同一引导分布生成采样，并计算当前、旧和参考策略的似然，使采样与似然评价采用一致分布。

序列更新采用分组序列策略优化（GSPO）：先在每段描述的候选组内把奖励按均值与标准差标准化，再用序列长度归一化的概率比和裁剪目标更新；标准差下限为 0.1，防止小组内极小的正常波动被过度放大。对 Audex-2B，奖励标准差严格大于 0.05 的组才保留，其余组丢弃并继续采样，最多重采 10 批；Audex-30B-A3B 不做此过滤。GSPO 反向传播时，引导分布中的空提示分支停止梯度，奖励梯度走条件分支，条件与空提示共享模型参数。

因此设置两项正则：一项把当前引导策略拉向冻结的微调初始化，另一项约束空提示分支并让梯度穿过该分支。总损失由 GSPO、引导正则和空提示正则相加，默认系数分别为 0.005 和 0.1。两项均为带输入与输出上限的采样惩罚，采样来自旧引导策略；受上限、裁剪以及 Audex-2B 组筛选影响，应视为受启发的 KL 型正则。每收一批只做一次优化器更新，随后同步参数并重新生成。

#### 同一奖励怎样迁移到扩散生成器

域外实验冻结同一个 DuetJudge，也冻结初始扩散模型作为参考，只训练扩散生成器的完整主干。每段描述仍生成一组候选，用同一三分类概率构造组内奖励；奖励标准差至少为 0.05 的组保留，标准化优势裁剪到 [-5, 5]，再线性映射成 0 到 1 的偏好权重。训练针对已生成的干净潜变量重新加入前向噪声，在若干时间点比较条件与空提示的引导速度预测，用重建误差和参考速度正则更新，无需反传扩散采样轨迹；零优势样本在更新前不会产生偏好方向上的净梯度。采样阶段使用 40 步 DPM++ 与引导尺度 3.5。

### 独立判定、自动代理与人工听测给出的证据

#### 独立判定：总体偏好、平局与冲突

独立评审测试比较 DuetJudge 与六个逐点基线，包括 Audiobox Aesthetics 的内容享受与制作质量、CMI-RM 的音乐性与对齐、MuQ-MuLan 和 TuneJury，另加在同批非平局数据上用 Bradley–Terry 目标训练的 DuetJudge-BTRM。逐点基线各自得到标量分；两分差的绝对值小于单独调过的阈值 δ 时判平局，否则判高分者胜。DuetJudge 先在两个候选顺序上对齐身份并平均 A、B、平局概率；若 A 与 B 概率之差的绝对值小于 0.05，或平局概率严格大于 0.25，就判平局，否则判 A、B 中概率较高者。这些阈值服务于独立评审评测；强化学习奖励直接使用概率。

总体偏好测试取 Audex-2B 在 Song Describer Dataset 若干文本下用不同随机种子生成的两条音频，由 50 名参与者依“先比文本对齐、接近时再比质量” 的流程标注；每对至少 2 人评，只保留最终标签一致的样本。下面的左半表是总体、人工标为平局子集和人工标为非平局子集的精确标签准确率，列义是精确标签准确率；右半散点则用构造时已知的参考标签考察同源质量退化与对齐—质量冲突，两类证据口径不同。

![原论文 Figure 3：Music-judge evaluation. All scores are percentages (↑).](/audio-research-portal/images/papers/2612.32933/figure-1-7d19a4209d4ed679.png)

*论文图 1：不同音乐评估器的总体与子集准确率，以及质量退化与对齐冲突准确率散点（原论文 Figure 3）。*

在人工偏好左半表中，DuetJudge 的总体准确率为 71.0%，高于 DuetJudge-BTRM 的 63.0% 和现有逐点评测器中最高的 MuQ-MuLan 54.0%；人工平局子集上 DuetJudge 为 60.0%，DuetJudge-BTRM 为 50.0%；非平局子集上二者分别为 73.8% 与 66.3%。三项均领先；平局子集本身是人工标出的少数困难样本，该列数值表示该子集的精确标签准确率。

右半散点的横轴是同源质量退化准确率，纵轴是对齐—质量冲突准确率。DuetJudge 位于 86.3% 与 66.3%，其中冲突轴为所有评估器最高；DuetJudge-BTRM 为 77.5% 与 60.0%，TuneJury 为 47.5% 与 52.5%。纯音频的 Audiobox-PQ 在质量轴达到 95.0% 最高，却在冲突轴只有 12.5%；Audiobox-CE 的冲突轴为 18.8%，CMI-RM 两项的冲突轴分别为 28.7% 与 26.3%。DuetJudge 的质量轴排第二，显示质量识别仍有较强表现；其冲突表现更高，对应着对齐目标进入比较规则。

#### 下游优化：自动指标与人工评分

下游主实验在 Audex-2B 与 Audex-30B-A3B 上，用 Song Describer Dataset 的非人声子集按既有测试设置评测。自动侧报告 Audiobox-CE、Audiobox-PQ、CMI-RM 音乐性与对齐、MuQ 五个代理分数；人工侧另招募 50 人，对每个系统的 150 个样本分别评整体质量与描述相关性，每项 1–5 分，每个样本每项收 10 个独立评分。原文先对每个样本的 10 个评分求平均，再对各系统的样本级均值求平均；人工均值与神经代理分开解读。

| Training reward | CE | Audiobox Aesthetics ↑(1–10) PQ | CMI-RM ↑(1–5) Musicality | Alignment | MuQ ↑ | OVL | Human Evaluation ↑(1–5) REL |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Reference Audio | 7.368 | 7.862 | 1.883 | 1.698 | 0.301 | 3.765 | 3.606 |
|  |  |  |  | Base model: Audex-2B (Kong et al., 2026) |  |  |  |
| Base (no RL) | 6.852 | 7.257 | 0.651 | 1.006 | 0.209 | 2.697 | 2.606 |
| Audiobox-CE | 8.137† | 8.022 | 0.718 | 1.025 | 0.142↓ | 2.412↓ | 2.206↓ |
| Audiobox-PQ | 7.944 | 8.478† | 0.831 | 1.041 | 0.151↓ | 2.912 | 2.697 |
| CMI-RM Musicality | 8.009 | 8.342 | 1.961† | 1.643 | 0.168↓ | 2.636↓ | 2.312↓ |
| CMI-RM Alignment | 7.697 | 7.782 | 1.900 | 2.067† | 0.076↓ | 2.606↓ | 2.656 |
| MuQ-MuLan | 7.367 | 7.737 | 0.793 | 1.082 | 0.264† | 2.697 | 3.030 |
| TuneJury | 7.994 | 8.205 | 1.283 | 1.200 | 0.145↓ | 2.971 | 2.758 |
| DuetJudge (ours) | 7.717 | 8.123 | 1.303 | 1.435 | 0.296 | 3.147 | 2.927 |
|  |  |  |  | Base model: Audex-30B-A3B (Kong et al., 2026) |  |  |  |
| Base (no RL) | 7.210 | 7.631 | 1.029 | 1.351 | 0.299 | 2.818 | 3.112 |
| DuetJudge (ours) | 7.743 | 8.163 | 1.634 | 1.686 | 0.350 | 3.545 | 3.375 |

与不优化的 Audex-2B 相比，DuetJudge 把 CE 从 6.852 提到 7.717、PQ 从 7.257 提到 8.123、音乐性从 0.651 提到 1.303、对齐从 1.006 提到 1.435、MuQ 从 0.209 提到 0.296，同时把人工整体质量从 2.697 提到 3.147、描述相关性从 2.606 提到 2.927。它是表中在 Audex-2B 上同时高于基线的五个自动指标和两项人工评分的奖励；这里的最高整体质量与 MuQ 仅指受测奖励策略之间，Reference Audio 是数据集参考录音。

其他奖励各有单项优势与代价。Audiobox-CE 奖励把 CE 推到 8.137，却使人工整体质量降到 2.412、描述相关性降到 2.206；Audiobox-PQ 把 PQ 推到 8.478，但 MuQ 只有 0.151；CMI-RM Musicality 的音乐性达到 1.961，却仍低于基线的两项人工分；CMI-RM Alignment 的对齐达到 2.067，却只得到 0.076 的 MuQ。MuQ-MuLan 的描述相关性 3.030 高于 DuetJudge 的 2.927，但整体质量仅与基线持平；TuneJury 的人工分为 2.971 与 2.758，却把 MuQ 降到 0.145。由此可见，单项代理冲高与平衡的人工听感之间存在差异。

在 Audex-30B-A3B 上，冻结的 DuetJudge 把 CE 从 7.210 提到 7.743、PQ 从 7.631 提到 8.163、音乐性从 1.029 提到 1.634、对齐从 1.351 提到 1.686、MuQ 从 0.299 提到 0.350，并把人工整体质量从 2.818 提到 3.545、描述相关性从 3.112 提到 3.375。优化后的 30B 模型在每一列都高于优化后的 2B 模型；30B 只比较了基线与 DuetJudge，其与其他奖励的排序尚未覆盖。

#### 未参与训练的扩散生成器、文本能力与开销

同一个冻结评审还优化了一个训练数据中未包含其输出的扩散生成器。其基线 CE 为 7.075、PQ 为 7.549、音乐性为 1.126、对齐为 1.358、MuQ 为 0.279、人工整体质量为 2.879、描述相关性为 3.100；使用 DuetJudge 后七项分别为 7.143、7.724、1.268、1.419、0.311、3.399、3.316，全部上升。Audiobox-PQ 的整体质量 3.519 更高，但描述相关性 2.842 低于基线；MuQ-MuLan 的描述相关性 3.474 最高，却在 CE、音乐性和对齐三项自动指标上低于基线。DuetJudge 的整体质量与描述相关性在受测奖励中均为第二，且明显高于 CMI-RM Alignment 与 TuneJury，显示出跨生成器的奖励迁移，各单项中仍各有领先者。

纯音乐强化学习后，原文还检查了文本能力。Audex-30B-A3B 的推理、知识和多数对齐分数与基线相差不超过 2.0 分，且 τ2-Bench 从 57.2 提到 63.1；Audex-2B 的 AIME 2025 无工具分从 68.9 提到 73.5，GPQA-Diamond 从 47.2 提到 51.6，ArenaHard v2 从 11.9 提到 20.4，τ2-Bench 从 41.7 提到 49.0。不过 Audex-2B 的 IFBench 从 42.6 降到 37.2，LiveCodeBench v6 无工具分从 64.5 降到 63.3，而带工具分从 72.7 升到 73.8，说明“保持文本能力” 在各项上表现不同。

计算上，G=16 时每个候选组名义上有 240 次有序成对判定，原文报告两两判定至多占 Audex-2B 总墙钟训练时间的 26.2%；扩展到 30B 后，策略生成更昂贵而评审工作量不变，该比例还会下降。原文披露的是相对训练开销，具体单次判定时延、实时率、吞吐与显存峰值尚未提供，流式部署延迟仍待测量。

### 消融把比较方式、数据组成与奖励构造逐步拆开

#### 直接比较、逐点评判基线与平局监督

下表在 Audex-2B 上比较 DPO 与 GSPO，并让两种非平局的 GSPO 设置和 Bradley–Terry 基线使用同一批非平局判断对；最后一行给直接成对评审再加入平局监督。该表把“如何优化生成器” 与“奖励是逐点还是成对” 分开。

| Optimization | Reward model | Judgment data | Audiobox Aesthetics ↑(1–10) CE | PQ | Musicality | CMI-RM ↑(1–5) Alignment | MuQ ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Base (no RL) | – | – | 6.852 | 7.257 | 0.651 | 1.006 | 0.209 |
| DPO | – |  | 7.292 | 7.701 | 0.987 | 1.325 | 0.288 |
| GSPO | DuetJudge-BTRM | Non-Tie | 7.698 | 8.035 | 0.998 | 1.229 | 0.269 |
| GSPO | DuetJudge |  | 7.771 | 8.119 | 1.133 | 1.315 | 0.278 |
| GSPO | DuetJudge | Non-Tie + Tie | 7.717 | 8.123 | 1.303 | 1.435 | 0.296 |

在相同非平局数据上，GSPO 配合逐点 DuetJudge-BTRM 与配合直接成对 DuetJudge 相比，五项自动指标依次从 7.698、8.035、0.998、1.229、0.269 提高到 7.771、8.119、1.133、1.315、0.278，显示训练数据相同时，直接联合查看两个候选更有效。给 DuetJudge 加入平局样本后，CE 从 7.771 小降到 7.717，其余四项升到 8.123、1.303、1.435、0.296；平局监督带来整体收益，各项表现有升有降。DPO 相对不优化基线五项都上升，其 CE 7.292 与 PQ 7.701 低于两种 GSPO 设置，而对齐 1.325 高于不加平局的直接评审 1.315、低于加平局的 1.435，呈现混合优劣。

#### 数据、交换增强、顺序平均与对手集合

接下来的消融围绕完整配方逐项改动数据组成、评审训练、奖励构造和比较对象；表中分隔行为分组标签，比较均以第一行完整配方为参照。

| Configuration | Audiobox Aesthetics ↑(1–10) CE | PQ | Musicality | CMI-RM ↑(1–5) Alignment | MuQ ↑ |
| --- | --- | --- | --- | --- | --- |
| Full recipe (default) | 7.717 | 8.123 | 1.303 | 1.435 | 0.296 |
| Judgment-data composition |  |  |  |  |  |
| Holistic Preference only | 7.553 | 7.930 | 0.941 | 1.329 | 0.269 |
| w/o Fine-grained Alignment | 7.778 | 8.099 | 1.259 | 1.332 | 0.268 |
| w/o Perceptual Quality | 7.516 | 7.953 | 1.074 | 1.392 | 0.280 |
| Judge-training changes |  |  |  |  |  |
| w/o tie-labeled pairs | 7.771 | 8.119 | 1.133 | 1.315 | 0.278 |
| w/o swap augmentation | 7.670 | 8.019 | 1.054 | 1.252 | 0.289 |
| Reward-construction changes |  |  |  |  |  |
| w/o order averaging | 7.747 | 8.020 | 1.248 | 1.406 | 0.295 |
| Hard-decision rewards | 7.588 | 7.939 | 1.165 | 1.368 | 0.283 |
| Joint changes |  |  |  |  |  |
| w/o swap augmentation and order averaging | 7.682 | 8.006 | 0.944 | 1.177 | 0.264 |
| w/o swap augmentation; hard-decision rewards | 7.818 | 8.107 | 1.059 | 1.235 | 0.262 |
| Comparison-set changes |  |  |  |  |  |
| Real-audio references only | 7.504 | 7.753 | 1.107 | 1.345 | 0.293 |
| Intra-group + real-audio references | 7.721 | 8.051 | 1.173 | 1.380 | 0.283 |

数据组成方面，只用整体偏好会把音乐性从 1.303 降到 0.941、对齐从 1.435 降到 1.329；去掉细粒度对齐后 CE 7.778 反而高于完整配方的 7.717，其余四项都更低；去掉感知质量则五项都低于完整配方。可见细粒度对齐的贡献因指标而异，同时支撑对齐分数；质量数据主要维持质量与其他能力的平衡。

评审与奖励训练方面，去掉平局、交换增强或顺序平均时，CE 分别可达到 7.771、7.670、7.747，但各项组合仍以完整配方整体更稳。概率差与硬决策的比较依赖交换增强：有交换增强时，硬决策把 CE、PQ、音乐性、对齐、MuQ 降到 7.588、7.939、1.165、1.368、0.283；没有交换增强时，概率差相对硬决策提高对齐与 MuQ，同时降低 Audiobox-CE、PQ 和音乐性，概率差的优势受评审训练配置影响。

对手集合上，只用真实参考音频的 CE 7.504、PQ 7.753、音乐性 1.107、对齐 1.345、MuQ 0.293 均低于默认的同组比较；在组内比较之外再加真实参考，CE 从 7.717 微升到 7.721，其余四项降到 8.051、1.173、1.380、0.283。这里的真实参考只是配了文本的录音片段，偏好方向未被保证；当前策略同一文本下的自身输出已提供主要奖励信息。

#### 组大小与两类正则的敏感曲线

最后一个问题是候选组大小和两项正则的敏感曲线。下面三个子图都报告 Audex-2B：红色虚线对应左纵轴 MuQ，蓝色实线对应右纵轴 Audiobox-PQ，两轴量纲不同，线条高低需结合各自坐标；默认值为组大小 16、引导正则系数 0.005、空提示正则系数 0.1。

![原论文 Figure 4：Sensitivity of Audex-2B RL to rollout group size and the regularization coefficients in Equation…](/audio-research-portal/images/papers/2612.32933/figure-2-111e3373c5c0928d.png)

*论文图 2：Audex-2B 强化学习对候选组大小、引导正则和空提示正则的敏感曲线，双纵轴为 MuQ 与 Audiobox-PQ（原论文 Figure 4）。*

子图（a）中，组大小从 4 增至 16 时，MuQ 从 0.264 单调升到 0.296；Audiobox-PQ 先从 7.966 降到组大小 8 时的 7.912，再升到 12 的 8.033 与 16 的 8.123，走势有起伏。组大小 16 在被测两点上都最好；改变 G 同时改变候选池和比较次数，孤立效应仍需控制实验。子图（b）中，MuQ 的最高值 0.296 在引导正则系数 0.005；Audiobox-PQ 的最高值 8.135 在系数 0.0001，略高于系数 0 时的 8.134，而在 0.005 为 8.123、到 0.01 降到 7.974，因此默认值在两条曲线上各有取舍：MuQ 最高，Audiobox-PQ 略低于最高点。

子图（c）中，空提示正则系数从 0 增到 0.1 时，MuQ 从 0.265 升到最高 0.296，同时 Audiobox-PQ 从最高 8.157 降到 8.123；继续增到 0.3 和 1 时，MuQ 降到 0.286、0.273，Audiobox-PQ 降到 8.031、7.988。两项正则的默认值体现了文本对齐与质量代理之间的权衡：适度约束引导策略与空提示分支能提高 MuQ，代价是生产质量代理略降，系数过大则两项都回落。

### 适用边界、复现前提与结论能走多远

#### 结论成立的对象与口径

所有判定数据与实验都针对 10 秒器乐片段，“对齐优先、质量其次” 是为一个具体任务写出的标准，适用范围小于对 unrestricted 音乐偏好的完整刻画。原文覆盖人声歌曲、长时结构、连续会话式生成或其他采样设置之外的情况；收集到的偏好标准向这些场景的迁移仍需验证。DuetJudge 奖励的是同一文本组内候选之间的相对位置，平局表示该组内差异不足，跨组奖励需另行比较，绝对人工质量分另属不同口径。

支持范围覆盖有限：消融主要针对 Audex-2B，30B 模型只比较了不优化基线与 DuetJudge，域外迁移只验证一个未见扩散生成器。直接成对判定仍可能面对生成策略钻奖励模型空子的问题，响度、编码特征和代理偏差都可能被优化；原文也强调需要通过自动与人工两侧共同监测。人工整体偏好、整体质量和描述相关性给出的是均值，原文未附置信区间或显著性检验，小差值应谨慎解读。

#### 复现需要跨过的条件

复现判定模型需要先获得 Audex-2B 基础模型与 AF-Whisper 音频编码器，再构造三类比较数据：专家标注的整体偏好、属性受控的细粒度对齐、以及同源退化质量对。之后按两阶段训练并在第二阶段第 400 步冻结；普通配对数据、候选顺序、平局比例与能力保持混合都属于同一配方的一部分。复现强化学习还需要 Audex-2B、Audex-30B-A3B 或相应扩散生成器的初始权重、独立冻结的评审、组内重采样与全部引导正则，缺失任一项都会改变结论所依赖的训练条件。

资源状态方面，原文只提到项目页面，现有材料尚未确认代码、权重或数据已经公开，论文描述与可直接下载运行的系统之间仍有距离。算力也非小规模：判定模型训练使用 16 个 8 卡节点、共 128 GPU，两个 Audex 强化学习配置分别需要 16 个策略 GPU 加 16 个评审 GPU、以及 48 个策略 GPU 加 16 个评审 GPU，域外扩散迁移还要一个 8 卡节点；具体 GPU 型号、单次判定延迟与显存峰值原文均未披露。

#### 代价与仍需验证的环节

成对比较的结构性代价是比较次数随组大小按 G(G−1) 增长：G=16 时每个文本组的名义有序判定为 240 次，G=8 时为 56 次。原文报告 G=16 的评审最多占 Audex-2B 训练墙钟时间的 26.2%，并随策略模型扩大到 30B 而下降；这支持其相对可承受，改变 G 又同时改变候选池、比较数和奖励估计方差，当前实验尚需单独增加比较数的净收益证据。

后续需要在人声与长时音乐、更多文本分布、更多生成器与更长强化学习过程中检查奖励是否失真；还需补上绝对质量判断、实时部署的时延与显存、以及人工评分的方差或显著性。原文提出未来可把“对齐比较” 和“质量比较” 拆成两个完全解耦的评审再按同一优先级组合；在这篇文章的证据中，DuetJudge 仍是一个联合输出 A、B、平局的单一模型，其收益来自显式监督标准、3 路数据与奖励构造的配合，比较形式本身只是其中一环。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：候选统一为 10 秒器乐片段；判定模型将音频重采样为 16 kHz 单声道，补零到 30 秒编码窗，AF-Whisper 以 25 Hz 输出 750×1,280 连续特征；质量构造共享预处理到 16 kHz、16-bit PCM、峰值上限 0.999。XCodec1 生成采用 4 个交错码本、50 帧/秒，最多 2,000 个码本词元，对应 10 秒。原文未报告端到端时延、首包延迟或 RTF。
- **训练与评测数据**：判定模型先做音乐与音频理解监督，再用 287,718 个 10 秒比较样本微调，含整体偏好 163,327、细粒度对齐 65,152、感知质量 59,239，共 1,599 小时、145 M 音频词元；强化学习评测用 Song Describer Dataset 非人声子集，并覆盖 Audex-2B、Audex-30B-A3B 与一个未见扩散生成器。
- **算力与训练耗时**：判定模型训练使用 16 个八卡节点、共 128 GPU，具体型号原文未披露；强化学习阶段 Audex-2B 用 16 个策略 GPU 加 16 个评审 GPU（4 节点），Audex-30B-A3B 用 48 个策略 GPU 加 16 个评审 GPU（8 节点），域外扩散模型用 1 个八卡节点，其中 6 个训练进程与 2 个 BF16 评审副本。
- **核心超参数与配置**：判定模型用 28 层、隐藏 2,048、前馈 9,216、16 个查询头和 8 个键值头；两阶段均为 Adam，峰值学习率 0.00002、权重衰减 0.05、全局批 128、最大打包长度 131,072，第二阶段预热 50 步后常数，取第 400 步冻结。Audex-2B 策略优化用 AdamW、学习率 0.000003、引导尺度 3、温度 1、每组 16 个候选且奖励标准差须严格大于 0.05；Audex-30B-A3B 每组 8 个且不过滤；GSPO 裁剪宽度为 0.0003 与 0.0004，奖励标准差下限 0.1，引导与空提示正则系数 0.005 与 0.1。扩散迁移用引导尺度 3.5、学习率 0.000005、每组 16 个、标准差至少 0.05、优势裁剪到 [-5, 5]、重构目标权重 5、参考正则 0.01，每候选抽 8 组噪声与时间。
- **推理速度与部署开销**：名义上，G 个候选需做 G(G−1) 次有序成对判定，G=16 时为 240 次，G=8 时为 56 次；原文报告 G=16 时两两判定至多占 Audex-2B 总墙钟训练时间 26.2%，扩展到 30B 后占比更低，策略生成是主要瓶颈。Audex 生成上限 2,000 个码本词元即 10 秒；域外扩散采样用 40 步 DPM++。原文未披露单次时延、RTF、吞吐或显存占用。
- **开源产物与协议状态**：原文只提及项目页面，现有材料没有可核验的作者资源记录，代码、权重与数据的公开状态均无法确认，不能据此认定已经开源或可以直接下载运行。
- **附录与补充材料要点**：所给材料含附录 A 至 F：列出数据构造与负例筛选、DuetJudge 训练和判定提示、奖励与 GSPO 梯度路径、扩散迁移目标、音乐自动评估器及人工界面；人工研究招募 50 人，整体质量与描述相关性各评 150 个样本，每个样本每项收 10 个评分，先样本内平均再按系统求均值。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.32933v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：独立裁判总体一致率 71.0% 高于同设置标量对照 63.0% 和点式最佳 54.0%，并在人工 Tie 与非 Tie 子集均领先。

- 核心优势：公开 Song Describer 非声乐设置上，冻结裁判使 Audex-2B 五项自动指标与两项人工评分均高于 Base，30B-A3B 也同步改善。

- 核心优势：奖励以两种展示顺序平均后的胜出概率边际定义，明确完整全对时总和为零及非法码流绕过裁判的例外处理。

- 主要短板：人工评测只保留一致标注对且未列保留对数、参与者、置信区间与显著性检验，构造冲突与退化集只覆盖特定条件。

- 主要短板：同源质量退化准确率 86.3% 低于 Audiobox-PQ 的 95.0%，下游人工 REL 2.927 也低于 MuQ-MuLan 的 3.030，不能宣称全指标最优。

- 主要短板：可见材料仅有项目页名称 DuetJudge-demo-site，没有可验证的第一方代码、权重、数据或演示链接及许可证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
