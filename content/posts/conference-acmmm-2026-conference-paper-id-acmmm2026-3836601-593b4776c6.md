---
title: "HyPASE: Hyperbolic Geometry for Parameter-Efficient Speech Emotion Fine-Tuning Framework for Large Audio-Language Models"
date: 2026-12-15
draft: false
description: "HyPASE 以庞加莱球半径刻画粒度层级，用层自适应权重调制与三分支前缀融合在冻结 Qwen2-Audio 上做情绪适配，论文报告全部可训练参数约 6.78M 约占 8.4B 骨干的 0.12%，按 6.78M 除以 8,400M 复算约 0.0807% 与报告值不符且原文未解释，此处保留报告值并注明复算差异。"
tags: ["参数高效微调", "音频大模型", "语音情感识别"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双曲半径如何为大音频语言模型的情绪微调提供粒度标尺"
paper_digest_original_title: "HyPASE: Hyperbolic Geometry for Parameter-Efficient Speech Emotion Fine-Tuning Framework for Large Audio-Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836601"
paper_digest_workbench_source_sha256: "c493c1be6937d635490486548928a5b78bba0339bf9e385a0234090b145ed82c"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836601"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.04351v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "HyPASE 以庞加莱球半径刻画粒度层级，用层自适应权重调制与三分支前缀融合在冻结 Qwen2-Audio 上做情绪适配，论文报告全部可训练参数约 6.78M 约占 8.4B 骨干的 0.12%，按 6.78M 除以 8,400M 复算约 0.0807% 与报告值不符且原文未解释，此处保留报告值并注明复算差异。"
paper_digest_reader_sections: [{"heading":"从韵律到语义的多粒度线索为何难以被均匀微调捕捉","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结骨干下的双部件适配总览与端到端数据流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双曲几何适配器按层调节权重半径的权重空间调制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多容量聚合与双曲监督如何把帧级表示压缩为音频前缀","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"消融隔离、跨数据集零样本与超参数悬崖的定量剖析","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"几何先验的适用边界、公平性缺口与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tongji University, Shanghai, China","The Chinese University of Hong Kong, Shenzhen（Shenzhen, China）"],"name":"Tian Jin"},{"affiliations":["Tongji University, Shanghai, China","Peking University, Beijing, China"],"name":"Ruikang Zhang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen（Shenzhen, China）"],"name":"Zefeng Zhao"},{"affiliations":["Tongji University, Shanghai, China"],"name":"Ding Luo"},{"affiliations":["Tongji University, Shanghai, China"],"name":"Jin Zeng"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"e991b659ff84a7edfed981de8568c932d10e979353098fc05979c0e307c78406","url":"/audio-research-portal/client/papers/2026-12-15/conference-593b4776c61760b6788a372b/citation.bib"},"citation.json":{"sha256":"58b0fce4553bc95e3fdd63e3812b23e5397bde867cd477f108d792cdb7fe5a0d","url":"/audio-research-portal/client/papers/2026-12-15/conference-593b4776c61760b6788a372b/citation.json"},"citation.ris":{"sha256":"567b13001e2022927a124a4b822652a7e89e2e1af7909ba0a8348b500bf219e4","url":"/audio-research-portal/client/papers/2026-12-15/conference-593b4776c61760b6788a372b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"76b7da0ee6882b9028c3a6ec0f8cb992ac10694df8a7fbdcb8896e07d558a896","url":"/audio-research-portal/client/papers/2026-12-15/conference-593b4776c61760b6788a372b/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836601"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836601"
paper_digest_conference_doi: "10.1145/3767308.3836601"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836601"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.04351v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d662a762adc93cb6de2f2d5599321a8dffcc62ae0685544fe357473c3f0fa638"
paper_digest_api_reader_plan_sha256: "4d4e08ef8ddbbff2d4f64323ffb369e0e1cfbd51ccaee9ccc84ec40ba9ac23a6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ffa63fa0b0ceae4c89971487418273ecfa9e7a3b07b4e1a318c84a3203c11636"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f4452848caf8f24868af1121fa1258984d0ce09e87414a378e1e0c0978367a96"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6f3a5dd6009b3c8e146135507d6125790e0d27e0fa6ee68061068c35f5498f5e"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "26b003c5a9092c2acd4635776c65dbf5839bbff7a29e68b8ad7738838a182cf0"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "参数高效微调"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 双曲半径如何为大音频语言模型的情绪微调提供粒度标尺

> 英文题目：*HyPASE: Hyperbolic Geometry for Parameter-Efficient Speech Emotion Fine-Tuning Framework for Large Audio-Language Models*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836601`
> DOI：`10.1145/3767308.3836601`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836601) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.04351v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Tian Jin：Tongji University, Shanghai, China；The Chinese University of Hong Kong, Shenzhen（Shenzhen, China）
- Ruikang Zhang：Tongji University, Shanghai, China；Peking University, Beijing, China
- Zefeng Zhao：The Chinese University of Hong Kong, Shenzhen（Shenzhen, China）
- Ding Luo：Tongji University, Shanghai, China
- Jin Zeng：Tongji University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 语音情感识别以语音声学信号为输入、以离散情感类别为输出，线索横跨全局韵律轮廓、局部频谱变化与高层语义语境，呈多粒度层级结构。现有大音频语言模型（Large Audio-Language Model，LALM）的参数高效微调（Parameter-Efficient Fine-Tuning，PEFT）多在平坦欧氏空间做仿射适配，对各层施加与表征深度无关的调整，并在帧池化时丢弃粒度层级的径向区分。论文以 Qwen2-Audio 编码器表征的 Gromov δ 双曲性分析为依据，报告各采样层 δ 均低于同维随机高斯向量，最低比值在层 15 达 0.014，最高比值在层 27 亦仅 0.273，构成层级约束缺失与多粒度坍缩的成因解释。

**核心思路与方法架构：** HyPASE 保留冻结音频编码器与冻结语言模型的总体链路，仅将适配参数化改为庞加莱球（Poincaré ball）中的双曲半径调制与双曲融合。单条样本流动为音频输入经注入双曲几何适配器（Hyperbolic Geometric Adapter，HGA）的编码器得到帧状态，固定模板的情感分类指令提示经冻结嵌入得到词元嵌入。已知编码器为 32 层、隐维 1280 的 Qwen2-Audio-7B-Instruct，属离线话语级聚合，论文未披露采样率与帧率。HGA 仅调制每层查询与值投影行向量，先经指数映射进入曲率 c 为 0.01 的球内做对角 Möbius 缩放，再经对数映射返回欧氏权重，键投影冻结，每层另带瓶颈维 12 的残差分支。情感感知多容量跨模态聚合器（Emotion-aware Multi-capacity Cross-modal Aggregator，EMCA）对帧与提示全局池化后做 Hadamard 门控，经 1/8、1/16 与 1/32 三分支映射到球内，以爱因斯坦中点（Einstein midpoint）融合后扩展为 4 个前缀送入冻结语言模型。训练联合优化标签交叉熵、基于测地距离的原型损失与半径排序损失，推理直接生成标签而无检索步骤。

**关键实验与核心代价：** 在 MELD 7 类标准划分上，HyPASE 的加权准确率（Weighted Accuracy，WA，越高越好 ↑）为 68.97%，高于 LoRA 的 65.43%。同一划分下宏平均 F1（macro-averaged F1，越高越好 ↑）为 53.32%，高于 LoRA 的 47.84%，原文报告该 F1 增量为 +5.48 个百分点。在 IEMOCAP 4 类留一会话验证上，非加权准确率（Unweighted Accuracy，UA，越高越好 ↑）为 82.13%，高于 LoRA 的 78.90%，原文报告增量为 +3.23 个百分点。同一验证下 WA 为 79.08%，低于 LoRA 的 80.60%，原文报告差值为 -1.52 个百分点，构成少数类增益伴随多数类让步的主要代价，作者将其归因于双曲空间对少数类的几何优先，属作者推测。消融中完整结构 WA 为 68.97%，高于无几何监督 L0 的 63.90%，原文报告增量为 +5.07 个百分点。架构相同的欧氏对照 G3 为 65.34%，低于完整的 68.97%，原文报告差距为 -3.63 个百分点。MELD 训练模型在 SAVEE 零样本 WA 为 66.67%，高于零样本基线的 30.83%，原文报告增量为 +35.8 个百分点。全部可训练参数原文报告为约 6.78M 且约占 8.4B 骨干的约 0.12%（原文如此报告，存在字面算术出入，原文未解释），其中约 5.35M 来自 EMCA 与约 1.06M 来自 HGA，计入约 0.37M 投影器后为约 6.78M，原文未披露时延或吞吐实测。本任务为分类识别，不涉及语音生成，故无人工主观平均意见分比较。

**适用边界与深读导览：** 结论成立前提为英语为主的 MELD 与 IEMOCAP 评测、单一 Qwen2-Audio-7B-Instruct 骨干、离线话语级分类与冻结语言模型假设，未覆盖其他骨干、多语种、流式实时与部署公平性审计，作者亦明确将跨骨干验证与公平性审计列为未来工作。图示边界上，原 Figure 1 最右仅示愤怒、厌恶、恐惧、中性、悲伤与惊讶 6 种表情输出，不等同于 MELD 的 7 类，Figure 2 仅为简化的前向箭头与冻结标注，未绘出梯度更新或训练与推理的时间方向，图 3 纵轴像素为平均双曲半径且跨层并非严格单调。值得深读的是双曲半径排序监督是否真正建立粒度层级与情感可分性的对应，还是仅靠原型拉力维持，以及少数类增益与多数类让步的权衡在新语料上是否稳定。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/LilSicko/HyPase> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从韵律到语义的多粒度线索为何难以被均匀微调捕捉

#### 任务跨度与评测口径

大型音频语言模型把冻结声学编码器与大规模语言模型耦合，在语音指令跟随、音频描述与跨模态推理上展现较强零样本能力， Qwen2-Audio 与 SALMONN 是典型代表。把这种通用感知迁移到语音情绪识别时，输入是连续语音，输出是离散情绪标签，中间横跨基频轮廓、能量包络、频谱细节与语义上下文等多个粒度，浅层编码器更偏向声学模板，深层更偏向情绪判别抽象。

评测口径直接决定结论含义，加权准确率 WA 按样本合并计算总体正确率，非加权准确率 UA 对每一类等权平均，宏平均 F1 对类别分布不敏感。三者在类别不均衡的 MELD 7 类与相对均衡的 IEMOCAP 4 类上走向不同， UA 更能反映少数类是否被压缩， WA 更易被多数类主导，同一增量在不同口径下不能混读，换指标或换比较对象时须另起比较。

主实验采用 IEMOCAP 4 类与 MELD 7 类，前者采用留一说话人交叉验证，后者采用标准训练验证测试划分。跨数据集实验把 MELD 训练所得权重直接转至 RAVDESS、 SAVEE 与 IEMOCAP，测试时仅更换提示模板中的目标类别表，不做目标域微调。骨干为 Qwen2-Audio-7B-Instruct，音频编码器与语言解码器冻结，仅训练双曲几何适配器、残差适配器、跨模态聚合器与原生多模态投影器。

#### 几何缺口与双曲先验

现有参数高效微调把 LoRA 与 Adapter 等欧几里得仿射变换均匀施加到各层，没有任何关于表征深度的显式参照。逐层适配幅度不受编码器层级约束，帧级池化又丢弃可区分粒度的径向信息，多粒度结构在进入情绪判别前就被压平，这正是论文指出的两处几何缺口，也是与全参数微调持续存在差距的结构原因。

双曲空间为此提供几何先验，庞加莱球中原点测地距离即双曲半径，半径小对应粗粒度共享模式，半径大对应细粒度判别语义。论文对 Qwen2-Audio 编码器做格罗莫夫 \(\delta\) 双曲性检验，各层 \(\delta\) 均显著低于同维随机高斯向量，第 15 层比值低至 0.014，约 70 倍更接近树状双曲结构，即使比值最高的第 27 层也仅为 0.273，说明双曲结构遍布编码器。

框架设 2 级分工，双曲几何适配器在权重空间做逐层半径调制，只注入查询与值投影并冻结键投影，以保持原有注意力锚点。情绪感知多容量跨模态聚合器在话语级做语义读出，经任务门控、3 分支压缩与双曲融合生成紧凑音频前缀，再经投影送入冻结语言模型。训练目标为标签交叉熵加双曲原型损失与半径排序损失，推理方向为前缀加文本的前向生成，路由按输入动态选择分支，融合按几何放大近边界分支，两者分工不同。

### 冻结骨干下的双部件适配总览与端到端数据流

HyPASE 只训练双曲几何适配器 HGA、情绪感知多容量跨模态聚合器 EMCA 与原生多模态投影器，音频编码器与语言解码器全程冻结。每层查询与值投影被双曲调制权重替换，键投影保持冻结以保留原有注意力锚点，另加轻量瓶颈残差分支提供欧几里得非线性补偿。论文报告全部可训练参数约 6.78M，约占 8.4B 骨干的 0.12%，按 6.78M 除以 8,400M 复算约 0.0807%，与报告值不符且原文未解释，此处保留报告值。

为看清冻结编码器、双曲调制与前缀聚合如何衔接，请先浏览总体框架图，重点追踪从原始语音到冻结语言模型的左右贯通箭头，以及中间紫色与橙色两大块的分工与汇合点。

[![原论文 Figure 1：Overall framework of HyPASE.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/24e3552ce912/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/24e3552ce912/figure-1.png)

*论文图 1：冻结音频编码器、层自适应双曲权重调制与三分支音频前缀聚合衔接冻结语言模型的完整流程（原论文 Figure 1）。*

该图自左向右依次为原始语音输入、 32 层冻结音频编码器、层自适应 HGA 调制、 EMCA 聚合器、 4 个音频前缀伪令牌、冻结大语言模型解码器与情绪预测。 HGA 对查询与值权重行做指数映射与对角缩放，键保持冻结， EMCA 对音频概要与文本概要做哈达玛乘积门控后经高中低 3 分支压缩与爱因斯坦中点融合，最右仅画出愤怒、厌恶、恐惧、中性、悲伤与惊讶 6 种表情，不等同于 MELD 的 7 类标签体系。

端到端张量流可用符号贯通，原文未披露采样率与帧率，故 1 秒样本的帧数记为 \(T\) 而不换算具体帧数。冻结编码器输出 \(A \in R^{T \times d_a}\)，其中 \(d_a\) 为 1,280，冻结嵌入层把固定情绪分类提示映射为 \(T_{text} \in R^{N \times d_t}\)，其中 \(d_t\) 为 3,584， \(N\) 为提示长度，该提示不是语音转写，只起任务门控作用。全局平均池化得到 \(\bar{a}\) 与 \(\bar{t}\)，门控得 \(\tilde{a}\)，3 分支输出经融合得 \(u\)，前缀生成器扩展为 \(K=4\) 个令牌，再经投影得 \(H_{audio} \in R^{K \times d_t}\)，与文本嵌入拼接后由冻结模型生成 \(\hat{y}\)。

### 双曲几何适配器按层调节权重半径的权重空间调制

庞加莱球曲率为 \(-c\) 且 \(c\gt 0\)，主实验取 \(c=0.01\)，球内点到原点的测地距离定义双曲半径。指数映射把切空间向量抬升到球内，对数映射为其逆映射，莫比乌斯标量乘法与对角矩阵乘法都经由这两个映射定义。 HGA 对每层冻结权重矩阵的每一行独立作用，行向量先映射为球内嵌入，再沿径向缩放，最后映射回欧几里得权重，整个前向输入输出仍是标准欧几里得张量。

图中上方的音频路径如何与下方的文本路径汇合？请先沿冻结音频编码器内的 HGA 跟到 EMCA，再看文本嵌入通向 EMCA 与音频前缀的两路连线，最后看它们如何接入冻结语言模型。

[![原论文 Figure 2：Method details of HyPASE.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/24e3552ce912/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/24e3552ce912/figure-2.png)

*论文图 2：音频和文本经 EMCA 汇合，音频前缀接入冻结语言模型并输出情绪（原论文 Figure 2）。*

该图是简化的前向箭头示意，左侧音频输入经冻结音频编码器内嵌的 HGA 到达 EMCA，底部文本嵌入同时送入 EMCA 与前缀序列，右侧经音频前缀令牌进入冻结大语言模型并输出情绪。图中仅用箭头表示前向数据流向与冻结标注，未绘出梯度更新路径，也未区分训练时间方向与反向采样过程，更未画出检索结构， EMCA 做的是压缩与融合而非检索。

为统一后续符号，先精简列出本文使用的双曲操作定义，本精简表保留操作名与公式两列，共 6 行，含表头。

| Operation | Formula |
| --- | --- |
| Poincaré ball | D𝑑 𝑐= {x ∈R𝑑: 𝑐∥x∥2 < 1} |
| Hyperbolic radius | Radx = √𝑐artanh(√𝑐∥x∥) 2 |
| Möbius scalar | 𝑠⊗𝑐x = exp𝐷,𝑐 (𝑠· log𝐷,𝑐 (x)) |
| Geodesic distance | 𝑑𝑐(x, y) = √𝑐artanh 2 √𝑐∥x ⊖𝑐y∥ |
| Einstein midpoint | EinMid({p𝑖}; 𝜶) = K−1 Í 𝑖𝛼𝑖𝛾𝐾 𝑖k𝑖 , K−1: Klein→ |

该表给出庞加莱球集合约束、双曲半径、莫比乌斯标量乘法、测地距离与爱因斯坦中点等定义， HGA 的标量约束可按定理等价为莫比乌斯标量乘法，使欧几里得标量 \(s^{(\ell)}\) 能用 AdamW 优化。单标量对全行均匀缩放过于刚性，故推广为对角矩阵 \(W_s^{(\ell)}=diag(s^{(\ell)})\)，其中 \(s^{(\ell)} \in R^{d_a}\) 每维为正并经软正函数保证，命题表明有效缩放因子由对角向量与该行原始权重分布共同决定。按原文算一步，取 \(d_a=1,280\) 与瓶颈 \(r=12\)，每层查询与值共引入 \(2d_a(1+r)=2 \times 1,280 \times 13=33,280\) 个参数， 32 层合计约 1.06M，加上约 5.35M 的 EMCA 得约 6.41M 未含投影器，计入约 0.37M 投影器后约 6.78M，不要把 5.35M 直接加 0.37M 理解为 6.78M。

### 多容量聚合与双曲监督如何把帧级表示压缩为音频前缀

#### 门控与多容量压缩

情绪感知多容量跨模态聚合器不做语音转写，指令提示经全局平均池化为 \(\bar{t}\)，音频帧经池化为 \(\bar{a}\)，两者经可学习投影与哈达玛乘积得任务门控概要 \(\tilde{a} = \bar{a} \odot (W_{text} \bar{t} + b_{text})\)。其中 \(W_{text}\) 为 \(d_a \times d_t\) 矩阵， \(b_{text}\) 为偏置，该设计只用一个投影矩阵加一个偏置，约为交叉注意力三分之一参数，作用是激活与目标情绪相关通道并抑制通道噪声与说话人及录制条件等无关细节。

默认配置下文本维 \(d_t = 3584\)，音频维 \(d_a = 1280\)，该投影约 4.588M 参数，占聚合器约 5.35M 中的多数，原因是必须桥接语言文本维与音频编码维，无法与冻结骨干共享权重。3 个多层感知机分支以 1/8、 1/16、 1/32 瓶颈比并行压缩同一概要 \(\tilde{a}\)，对应中间维 160、 80 与 40，聚合隐维 \(d_h = 256\)，再映射到球内并以爱因斯坦中点融合。

分支权重 \(\alpha\) 由可学习路由矩阵对 \(\tilde{a}\) 做柔性最大值归一化动态计算，融合时靠近边界的点经洛伦兹因子获得更大隐式权重，该因子随点接近边界而增大，因而几何本身会优先放大细粒度情绪语义，这是欧几里得加权平均所没有的径向放大。时序建模主要在音频编码器内完成，自注意力在全部编码层捕获帧级依赖，聚合器不再重复建模细粒度时序，而是把所得帧表征聚合成紧凑话语级概要。

#### 融合前缀与训练约束

融合在庞加莱球内完成，3 条分支输出经指数映射进入球内，再经克莱因模型加权求和并映射回庞加莱球，得到融合点。洛伦兹因子由克莱因像范数决定，越近边界权重越大，因而无需固定重要性权重即可实现动态选择。该机制保留分支间径向区分，欧几里得平均则只按学习标量加权，缺乏几何放大，高容量分支占据更大半径，低容量分支占据更小半径。

融合点经对数映射回切空间得 \(u\)，再经投影与前缀生成器扩展为 \(K = 4\) 个音频前缀令牌，公式为可学习查询矩阵加全 1 向量与 \(u\) 的外积形式。所得前缀经多模态投影器映射至语言模型输入维，与指令文本嵌入拼接后送入冻结语言模型生成情绪标签，曲率默认 \(c = 0.01\)，隐维 \(d_h = 256\)。

训练目标为 \(L = L_{CE} + \lambda_{hyp} L_{hyp} + \lambda_{radius} L_{radius}\)，其中 \(L_{hyp}\) 把融合点与可学习类原型做测地距离上的交叉熵，温度 \(\tau = 0.07\)， \(L_{radius}\) 以间隔 \(m = 0.5\) 约束高中低 3 分支半径单调有序，当 \(\bar{r}_i - \bar{r}_{i+1} \ge m\) 时该项为 0，否则按差值惩罚。推理时 MELD 训练的权重保持不动，仅把提示模板中的类别表换成目标数据集类别，不做目标域微调，这属于零样本前向复用，不存在扩散式反向采样。

### 消融隔离、跨数据集零样本与超参数悬崖的定量剖析

评测公平性先行，主实验覆盖 MELD 7 类标准划分与 IEMOCAP 4 类留一会话验证，指标方向均为越高越好。欧几里得基线与 HyPASE 共享同一 Qwen2-Audio 骨干与相同训练配置， LoRA 与 Adapter 各约 10.49M 可训练参数，全参数微调引用仅作量级参照而不参与最优判定。人工听测 MOS 与神经代理分数均未报告，结论只基于 WA、 UA 与宏平均 F1，方差与置信区间原文未披露。

#### 消融隔离几何来源

下表为 MELD 上的消融精简表，保留配置、 WA、 UA、 F1 四列，共 9 行含表头，重点对比双曲与欧几里得在相同结构与相同损失下的差异。

| Configuration | WA | UA | F1 |
| --- | --- | --- | --- |
| M1: Hyperbolic HGA only | 66.16 | 49.77 | 53.36 |
| G2: Euclidean HGA only | 64.07 | 50.96 | 51.35 |
| L0: LCE only | 63.90 | 45.95 | 49.47 |
| L1: + Lhyp | 64.17 | 46.50 | 49.70 |
| L2: + Lradius | 65.61 | 48.87 | 50.85 |
| HyPASE (full) | 68.97 | 50.59 | 53.32 |
| G1: Euclidean EMCA only (no HGA) | 64.89 | 46.62 | 50.08 |
| G3: Euclidean HGA + Euclidean EMCA | 65.34 | 47.32 | 50.22 |

该表后须强调三点，同一划分下每个数值紧跟对应模型名。无 EMCA 且仅用标签交叉熵时，双曲 HGA 的 M1 为 66.16% WA，高于欧几里得 HGA 的 G2 的 64.07% WA，相差 2.09 个百分点， UA 则为 49.77% 对 50.96%，方向相反，说明参数空间本身带来归纳偏置但未全面占优。加入 EMCA 却无几何监督的 L0 跌至 63.90% WA，低于 M1，表明无序 3 分支会干扰输出，单加半径排序的 L2 回升至 65.61% WA，完整 HyPASE 达 68.97% WA，较 L0 高 5.07 个百分点。结构相同的欧几里得对照 G3 为 65.34% WA，比完整版低 3.63 个百分点，且本精简表内 UA 最高为 G2 的 50.96%，而非完整版的 50.59%，故不得称完整版在各列均为最高。

#### 跨数据集零样本泛化

下表为 MELD 训练后零样本转至外域的 WA 精简表，保留模型类型、方法与 3 个目标 WA 共五列， 6 行含表头与上层分组行，未列出全参数参照的数值行以外的其余非大语言模型细节。

| Model Type | Method | RAVDESS WA | SAVEE WA | IEMOCAP WA |
| --- | --- | --- | --- | --- |
| Non-LALM Methods |  |  |  |  |
| Non-LALM | HuBERT large | 25.02 | 31.54 | 44.60 |
| Non-LALM | Whisper large V3 | 40.68 | 42.18 | 46.14 |
| LALM | Qwen2-Audio (Zero-shot) | 50.42 | 30.83 | 51.52 |
| LALM+PEFT | HyPASE (ours) | 56.33 | 66.67 | 76.14 |

该表显示 HyPASE 在本精简表展示的三列上均高于所列基线， RAVDESS 为 56.33% WA，高于零样本 Qwen2-Audio 的 50.42% WA，相差 5.91 个百分点， SAVEE 为 66.67% WA，高于零样本的 30.83% WA，相差 35.84 个百分点，也高于 Whisper large V3 的 42.18% WA，相差 24.49 个百分点， IEMOCAP 为 76.14% WA，高于零样本的 51.52% WA，相差 24.62 个百分点。零样本基线在 RAVDESS 的 50.42% 与 SAVEE 的 30.83% 之间波动剧烈， HyPASE 相对稳定，论文据此认为双曲表征更易跨录制环境迁移，但未评测重音与人口统计学公平性。

#### 超参数悬崖与层自适应半径验证

下表为仅启用 EMCA 分支时的单因素敏感性精简表，保留参数、取值、 WA、 UA 与备注五列， 7 行含表头，聚焦曲率与半径约束的悬崖效应。

| Param | Value | WA | UA | Note |
| --- | --- | --- | --- | --- |
|  | 0.003 | 46.17 | 45.25 | flat; near-Euclidean |
| Curvature 𝑐(def. 0.01) | 0.03 | 58.16 | 46.12 | workable |
|  | 0.1 | 30.38 | 41.04 | collapse; too curved |
|  | 0.0 | 49.69 | 45.99 | no branch ordering |
| 𝜆radius (def. 0.01) | 0.005 | 60.08 | 42.44 | recovers most gain |
|  | 0.02 | 30.04 | 41.55 | collapse; too rigid |

该表表明曲率 \(c=0.003\) 时 WA 为 46.17%，接近欧几里得平坦区， \(c=0.03\) 时为 58.16% 仍可用， \(c=0.1\) 时骤降至 30.38% 并备注过弯坍缩。半径权重取 0.0 时为 49.69% WA，取 0.005 时恢复至 60.08% WA，取 0.02 时又坍缩至 30.04% WA，说明排序约束过弱则分支无序，过强则分支坍缩，温度与原型损失过大同样导致对数几率扁平，实践应先固定 \(\tau=0.07\) 与 \(\lambda_{radius}\) 为 0.005 或 0.01。

为验证层自适应是否学到粒度梯度，需要先辨明图注与图内指标的命名差异后再读数。论文英文图注写作 HGA 对角缩放参数 \(s(\ell)\) 在 MELD 各层的分布，图内标题却写作分层双曲半径，纵轴实际标为平均双曲半径 \(r_c(\mathbf{w})\)。两者命名并不一致，本段读数以图中纵轴的平均双曲半径为准，不把纵轴数值误读为缩放参数本身的取值。请重点对比查询分支与值分支在各层的峰位异同，以及两条曲线相对灰色均值线的位置起伏。

[![原论文 Figure 3：Distribution of HGA diagonal scaling parameters s(l) across layers on MELD.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/24e3552ce912/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/24e3552ce912/figure-3.png)

*论文图 3：音频编码器各层查询与值分支平均双曲半径随层索引的变化曲线（原论文 Figure 3）。*

该图横轴为音频编码器层索引，纵轴为平均双曲半径 \(r_c(w)\)，蓝色实线圆点为查询分支，橙色虚线方块为值分支，灰色虚线为平均半径 35.776。两条曲线整体在均值附近波动而非严格单调，第 0 层同处约 35.756 低位，第 23 层查询分支出现约 35.786 的局部峰，第 30 层查询分支冲高至约 35.799 为全图极大，深层总体高于浅层但中间多处交叉，符合浅层收缩粗粒度、深层扩张细粒度的几何预期，也暴露逐层波动不可忽略。

### 几何先验的适用边界、公平性缺口与复现前提

HyPASE 的结论目前只在同一套骨干与同一组英语会话语料上成立，主实验覆盖 MELD 的 7 类划分与 IEMOCAP 的 4 类留一说话人验证，跨语料部分把 MELD 训练得到的权重直接用于 RAVDESS、SAVEE 与 IEMOCAP。测试时仅更换提示中的目标类别表而不做目标域微调，指标统一为 WA，提示为列出目标类别的固定模板而非语音转写文本。这种安排能检验录音环境、说话人规模与情感类别体系变化下的稳定性，但不能外推到所给材料未报告的语种、信道与噪声条件。

#### 适用边界与几何证据的适用范围

几何动机来自 Qwen2-Audio 编码器表示的格罗莫夫检验，所有采样层的指数均明显低于同维随机高斯向量，第十五层的比值低至 0.014，第二十七层的比值最高也仅为 0.273，说明树状结构贯穿整个编码器。层自适应缩放参数呈现浅层收缩、深层扩张的梯度，浅层多取较小取值而深层多取较大取值，与从粗粒度声学模板到细粒度情感语义的抽象过程一致，但该曲线仅在 MELD 上观测得到。

换用其他音频编码器时不能默认同一曲率与同一缩放梯度仍然最优，原文的单因素扫描显示曲率过大、温度过高或半径排序约束过强都会使性能陡降到约 30% 的 WA 附近，而在完整模型中多数权重组合保持平稳。这说明双曲正则减轻了敏感性但并未消除悬崖，实践中仍须先固定温度与半径权重再细调其余权重，不能直接沿用原有取值。

消融结果也限定了该方法的成立条件，仅用标签交叉熵训练的完整聚合结构反而不如只用双曲适配器，WA 从 66.16% 降至 63.90%，单独加入原型距离约束仅小幅回升，加入半径排序约束后才明显改善，两者合用达到 68.97%。这说明多容量分支若无几何监督只会产生冗余表示，只有排序先验与语义锚定同时存在时聚合才有效，任一约束缺失都会削弱收益。

#### 少数类优先带来的权衡与公平缺口

类别层面的权衡是理解该方法的关键，在 MELD 上 HyPASE 超过同配置的欧氏微调方法，F1 的领先幅度最大，而在 IEMOCAP 上总体准确率略低于 LoRA 约 1.52 个百分点，平均类准确率则高出约 3.23 个百分点。这种此消彼长源于双曲空间在较大半径处分配更多体积，缓解了欧氏微调对少数类的压缩，把容量从多数类重新分配给少数类，而非单纯的整体提升。

逐类 F1 更能说明重分配的方向，与 Qwen2-Audio 零样本直接推理相比，HyPASE 在中性与喜悦上的改善最为显著，中性从 6.60% 升至 82.50%，喜悦从 22.10% 升至 65.18%，6 个类别均有改善，唯一的例外是惊讶从 77.20% 回落至 57.90%。原文指出这属于纠偏而非失效，零样本阶段对惊讶的过度预测透支了中性与喜悦，适配后惊讶仍保持 61.31% 的召回，主要混淆指向中性 15.70% 与喜悦 12.50%，分布更为均衡。

跨语料零样本转移显示了稳定性边界，在 SAVEE 上 HyPASE 的 WA 为 66.67%，Qwen2-Audio 零样本直接推理仅为 30.83%，在 RAVDESS 上为 56.33% 相比 50.42%，在 IEMOCAP 上为 76.14% 相比 51.52%，均明显更稳，但与全参数微调参考仍有差距。目标集与源集在录音环境、说话人规模与类别体系上均有偏移，提示中的类别表虽已更换，声学分布偏移并未消除，因此只能视为受限预算下的稳健选择。

#### 复现与部署前须实测的事项

公平性仍是明确缺口，论文在局限中承认仅调节约 0.12% 参数符合绿色低耗取向，但未做口音、性别与年龄等人口统计学审计。双曲重分配在理论上缓解少数情感类别的压缩，但在更大半径处放大细节的同时，也可能放大预训练编码器原有的偏见，所给材料没有提供按人群划分的对照实验，因此不能把少数类收益直接解读为公平性改善，部署前须补做分群评估。

部署前还有两项须实测的代价，推理侧的指数映射与反双曲正切带来额外开销，原文未披露延迟、吞吐与显存占用，流式场景不能按参数量直接推断速度。论文正文给出了代码仓库链接，尚无法确认代码、预训练权重与训练日志是否已公开可用，如需复现请以仓库页面实际展示为准，验证集选择与半径有序性监控也应在自己的数据上重新确认。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长与码率，帧数以符号 T 表示，文本长度以 N 表示，音频前缀数 K 为 4，编码器隐藏维 1,280，文本维 3,584，融合维 256，曲率 0.01，间隔 0.5，温度主实验 0.07，敏感性分支默认 0.1
- **训练与评测数据**：主实验为 IEMOCAP 4 类留一会话交叉验证与 MELD 7 类标准训练验证测试划分，跨数据集泛化在 MELD 训练后零样本转至 RAVDESS 与 SAVEE 及 IEMOCAP，测试时指令模板列出目标数据集类别
- **算力与训练耗时**：骨干为 Qwen2-Audio-7B-Instruct，全部模块以 BFloat16 精度在 4 张 NVIDIA RTX 4090 24G 上训练 30 个周期，以验证集 WA 选最优并在连续 5 个周期无提升时停止
- **核心超参数与配置**：优化器为 AdamW，学习率为 1.125×10−3，批大小为 32，瓶颈维为 12，辅助权重为 0.1 与 0.01，曲率为 0.01，前缀数为 4，温度主值为 0.07，敏感性网格另取 0.1 为参照
- **推理速度与部署开销**：训练仅更新双曲适配器、残差分支、聚合器与原生多模态投影器，论文报告总量约 6.78M，复算占比约 0.0807% 与报告的约 0.12% 不一致且原文未解释，推理为冻结解码器前向生成情绪标签
- **开源产物与协议状态**：正文给出 https 链接并称代码、预训练权重与训练日志可公开获取，本轮收到的第三方记录显示该链接当前可达，第三方可达不等于作者资源已公开，是否可直接运行需以仓库说明为准
- **附录与补充材料要点**：所给材料可见附录 A 给出切空间半径恒等式与定理证明，附录 B 列出双曲操作参考，附录 C 给出约 5.35M 聚合器与约 1.06M 适配器合计约 6.41M，未含投影器，计入约 0.37M 投影器后约 6.78M，附录 D 与 E 给出敏感性网格与逐层双曲性曲线

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：MELD 上 WA68.97% 超越 LoRA65.43% 且 F1 达 53.32% 高于 47.84%，同骨干同配置提升可核对。

- 核心优势：MELD 训练零样本到 SAVEE 的 WA66.67% 远高于零样本基线 30.83%，跨语料迁移相对稳定可核对。

- 核心优势：定理 3.1 半径缩放等价性与命题 3.2 行向分解经附录证明，且 Gromovδ 层 15 比值低至 0.014 支撑几何动机。

- 主要短板：IEMOCAP 上 WA79.08% 低于 LoRA80.60% 达 1.52 个百分点且 F1 同样让步，呈少数类增益伴随多数类让步。

- 主要短板：原文报告约 6.78M 约占 8.4B 的约 0.12% 与复算约 0.0807% 存在字面算术出入且原文未解释。

- 主要短板：原文未给出时延或吞吐实测，无逐样本推理额外开销主张仅来自设计说明而无实测支撑。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
