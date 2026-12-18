---
title: "RSC-Toolkit: Toward Unified and Reproducible Evaluation of Respiratory Sound Classification"
date: 2026-12-17
draft: false
tags: [音频分类, 模型评估, 基准测试, 基准设计, 开源工具]
categories: [论文速递]
description: "RSC-Toolkit 以统一工作流复现并基准评测 35 组呼吸音分类配置，显示直接可比结果的复现差中位数为 0.85 个百分点，同时揭示跨库排序变化、测试集选检查点的乐观偏差与较大的分布外运行方差。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.26571"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "呼吸音分类的统一复现与跨库评测"
paper_digest_original_title: "RSC-Toolkit: Toward Unified and Reproducible Evaluation of Respiratory Sound Classification"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.26571v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.26571v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.26571v1.pdf"
paper_digest_version_manifest_sha256: "e493b3c5fe320cb205666dee65a8fb6680bfeb5663bb0bd03d679461d9097a40"
paper_digest_primary_task: "音频分类"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.open-source-tool","label":"开源工具"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "RSC-Toolkit 以统一工作流复现并基准评测 35 组呼吸音分类配置，显示直接可比结果的复现差中位数为 0.85 个百分点，同时揭示跨库排序变化、测试集选检查点的乐观偏差与较大的分布外运行方差。"
paper_digest_reader_sections: [{"heading":"呼吸音分类进展为何受实验协议与跨库差异牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"RSC-Toolkit 用统一流程保留方法差异并对齐评测条件","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一个呼吸周期或事件如何走到类别预测与评分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练运行、检查点选择与跨库直接推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"ICBHI 复现、SPRSound 同库与跨库迁移的观察","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"这些复现结论能走多远，部署前还缺什么","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Wonkwang University, South Korea"],"name":"Doyoung Kwon"},{"affiliations":["RSC LAB, MODULABS, South Korea"],"name":"Miika Toikkanen"},{"affiliations":["Hanbat National University, South Korea"],"name":"Jaesin Ahn"},{"affiliations":["RSC LAB, MODULABS, South Korea"],"name":"Taewon Park"},{"affiliations":["Seoul National University Bundang Hospital, South Korea"],"name":"Kyunghoon Kim"},{"affiliations":["Wonkwang University, South Korea"],"name":"June-Woo Kim"}]
paper_digest_abstract_sha256: "77e65dd6ce57d7ea19f60ce05e344ce2d4e9f12bfeefa27d3480bca9d0617480"
paper_digest_sidecars: {"citation.bib":{"sha256":"6b00e04853736cba45e60a8685551e19faf089079c2279b9444d1ff9a9251dea","url":"/audio-research-portal/client/papers/2026-12-17/2612-26571/citation.bib"},"citation.json":{"sha256":"990f2075fc325d014e1373a4a07e873955da2697d7fb36297c06040a908a024f","url":"/audio-research-portal/client/papers/2026-12-17/2612-26571/citation.json"},"citation.ris":{"sha256":"6b40dd3bdb44ddbfd4a36fec4f3b4568064386c392653b0ee32b70fefe6d40b5","url":"/audio-research-portal/client/papers/2026-12-17/2612-26571/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"18ab9ebbc59ab865719fe04d6e2443fa052869d22b648770d2ab6e125bf01add","url":"/audio-research-portal/client/papers/2026-12-17/2612-26571/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "425dcddef49c833f97ad0aa88053eb7cca39703bbc7a53d4836f348f8ece139b"
paper_digest_api_reader_plan_sha256: "3f84c0581c96eddef42bda670bbc248707363f88ed97ea1d17bde8c10fc2eaa8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0df7a1565ba9c00563ccb449f35958436583593436debb92232e206b9e85b51a"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7184dede444f53bab5ba2930474e0abc0e39bbdb0332621a82dda6e3578ace92"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ea35ca19bed41eacdfafddbad954321586811f488cf766725a40ce4e23b26333"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2514cb4c1e4fbc52629a4844c9c0b2da7efc6bef23b41b055bc449cc42b80ab7"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 呼吸音分类的统一复现与跨库评测

> 英文题目：*[RSC-Toolkit: Toward Unified and Reproducible Evaluation of Respiratory Sound Classification](https://arxiv.org/abs/2612.26571v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.4/10** | 创新 6.8/10 | 技术严谨 6.4/10 | 实验充分 6.8/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Doyoung Kwon：Wonkwang University, South Korea
- Miika Toikkanen：RSC LAB, MODULABS, South Korea
- Jaesin Ahn：Hanbat National University, South Korea
- Taewon Park：RSC LAB, MODULABS, South Korea
- Kyunghoon Kim：Seoul National University Bundang Hospital, South Korea
- June-Woo Kim：Wonkwang University, South Korea

## 📌 核心摘要

**问题与瓶颈：** 呼吸音分类（respiratory sound classification, RSC）用电子听诊器录到的呼吸周期或事件识别正常、爆裂音（crackle）、喘鸣音（wheeze）或二者兼有，可为临床呼吸评估提供线索。即使同样使用 ICBHI 2017 或儿童呼吸音数据集 SPRSound，现有研究仍可能在数据划分、二分类与多分类计分、测试患者是否已见、模型检查点（checkpoint）选择和预处理披露上不同，使同库结果难以直接比较，也难判断单库提升能否迁移。

**核心思路与方法架构：** RSC-Toolkit 把 35 种“方法–骨干网络”配置纳入共同工作流，统一数据划分、标签映射、指标和结果记录，同时保留各方法自己的预处理与训练设置。每个配置从已切分的呼吸周期或事件出发，经该方法指定的预处理和骨干网络得到类别预测，再按测试标签计算特异度（specificity, Sp）、敏感度（sensitivity, Se）及二者算术平均 Score（Sc）。配置覆盖微调、数据增强、对比或辅助学习、音频基础模型、参数高效适配和结构变体。数据设置包括 ICBHI 官方 60/40 划分的 4,142 个训练呼吸周期与 2,756 个测试周期，以及 SPRSound 的 6,656 个训练事件和 1,429 个患者间测试事件；每个已评设置用种子 1–5 各运行一次，每次运行使用一张 NVIDIA RTX A6000 GPU。SPRSound 库内按 7 类评测 29 种配置；ICBHI→SPRSound 不再训练，合并细、粗爆裂音，并将同时含喘鸣和爆裂音的事件映射为二者兼有，按 4 类计分纳入全部 35 种配置。

**关键实验与核心代价：** 在 ICBHI 官方 60/40 四类计分、五次运行下，30 个具备相同数据划分、计分规则、标签空间和评测样本的已发表配置，其 ΔSc（工具包 Sc 减发表 Sc）的中位绝对值为 0.85 个百分点；例如 AST 微调的 Score（Sc）从发表的 59.55 变为工具包的 59.80（+0.25 个百分点，工具包更高），BEATs 微调的 Sc 从 63.49 变为 63.59（+0.10 个百分点，更高），而 M-SCL 的 Sc 从 58.04 变为 55.47（-2.57 个百分点，更低），LungAdapter 的 Sc 从 62.40 变为 59.23（-3.17 个百分点，更低）。在同一 ICBHI 官方 60/40 四类计分、五次运行的工具包结果中，原文指标 Score（Sc）显示 PAFA 为 64.68，高于同表直接可比的次高配置 PC-MCL 配 BEATs 的 64.11。在 SPRSound 患者间测试集七类计分、五次运行下，Lung-SRAD 的 Score（Sc）为 90.18%，高于同表直接可比的次高配置 BTS（CLAP 骨干）的 89.63%。同一 SPRSound 七类库内，PC-MCL 配 AST 的 Score（Sc）为 86.00%，低于 AST 微调的 87.19%；PC-MCL 配 BEATs 的 Sc 为 85.96%，低于 BEATs 微调的 88.23%；QLung 配 AST 的 Sc 为 88.30%，高于 AST 微调的 87.19%。在 ICBHI→SPRSound 的四类分布外（out-of-distribution, OOD）评测中，BTS-CARD（CLAP+TinyBERT 架构）的 Score（Sc）为 62.70%，高于同表直接可比的次高配置 M2D 的 62.05%；冻结 OPERA-CT 的 Sp 为 95.12%，Se 为 3.03%。这些库内数字采用每次运行中测试集 Sc 最高的检查点，可能高估未见数据表现；原文未报告排序差异的显著性检验。

**适用边界与深读导览：** 结论限于所评两个数据库、给定标签映射、配置实现和检查点规则，不能直接外推到其他患者、听诊设备、标注实践、临床使用或实时部署；跨库时患者群体、设备、标注和类数同时变化，不能把排序变化归于单一因素。深读应重点核查测试集选检查点的影响、SPRSound 库内七类评测排除的 4 种 SG-SCL 与 2 种 RespireNet 配置（它们仍在 ICBHI→SPRSound OOD 中以不再训练方式评测，不能视为未评测），以及 Sp 与 Se 的取舍如何被单一 Sc 掩盖。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 呼吸音分类进展为何受实验协议与跨库差异牵制

呼吸音分类（RSC）要从电子听诊器采集的录音中识别正常与异常模式，爆裂音和喘鸣音等线索可辅助临床呼吸评估。ICBHI 2017 与儿科 SPRSound 两个公开数据库推动了预训练卷积模型、Transformer、状态空间模型、数据增强以及利用患者或录音环境信息的方法发展，也使不同训练目标的模型开始落在同一数据库上比较。

同一数据库上的数字要放在协议背景中解释。训练与测试划分可能不同；异常样本被判成任一异常类时，二值判定评分计为正确，多类评分则要求命中具体异常类；评测对象分为已见或未见患者；检查点依据验证集或测试集选择；预处理与训练过程披露不全时需重建。

这些条件会沿着不同环节改变同一预测的计分路径。数据划分决定训练与测试覆盖哪些患者和录音；二值与多类评分决定同一个异常预测是否计为正确；训练患者与测试患者的关系决定来源重叠程度；检查点规则决定哪一次参数状态进入最终报告。分别记录这些环节后，数据库之间的数值差便可解释为方法变化或实验协议差异。

单一数据库的成绩还需结合跨录音条件的证据。ICBHI 与 SPRSound 在患者人群、采集设备和标注实践上各有差异，同一方法的相对表现可能随数据库改变。跨库评测把训练好的模型直接用于另一数据库，补充的一块证据来自迁移表现；其前提是说清类别对应关系，从而明确哪些异常样本计为正确、哪些事件进入评分。

录音设备、患者年龄与疾病构成、标注者对呼吸音事件的判断，都会改变输入分布和目标分布。某个训练目标若依赖源库的采集条件或样本构成，换到另一数据库后优势可能变化；跨库排序变化提示同时查看患者来源、设备来源和标签覆盖，阅读时需超出单一平均分的范围。

因此，这里要回答的问题是数据划分、标签空间、评分规则和检查点选择如何共同决定结果，以及一个数据库上的强项如何延续到另一数据库。以下按论文正文与可核验表行解释实验观察；信号规格、温度或训练超参凡在原文披露范围之外者，按空缺处理。

### RSC-Toolkit 用统一流程保留方法差异并对齐评测条件

RSC-Toolkit 的目标在于把已有方法的实现、预处理与训练设置纳入共享工作流，同时明确数据划分、标签映射和评分规则；模型结构仍保留各自样貌。论文保留各方法的专门设置，单独记录数据集适配，并通过通用接口让研究者把已纳入的方法应用到自己的数据库。

在实现来源上，原文说明作者实现可用时优先采用，缺失时依据论文描述重建，并把针对具体数据集所做的改动单独记录。一组配置由此对应某个训练目标及其输入预处理、标签映射和运行入口；新增数据库经共同接口接入时同样保留这些条件。进入同一工作流之后，各模型的音频前端、训练目标与计算开销仍各有规定。

工具包覆盖 35 组“方法—骨干网络” 配置，涵盖多种骨干网络。配置横跨微调、数据增强、对比学习与辅助学习、音频基础模型、参数高效适配和结构变体；同一种骨干可以分别搭配常规微调、Patch-Mix CL、SG-SCL 等训练办法，因此论文把“配置” 当作比较单位。

配置选择聚焦在 ICBHI 上评测过、发表于信号处理与生物医学工程会议或期刊的近作，并补入相应微调对照，用以比较不同骨干上的改进。纳入工具包之后，各方法的开发数据与训练预算仍按专门设置记录；论文在显式记录数据适配条件的同时保留其原始条件。

评测分三类。ICBHI→ICBHI 用 35 组配置复现已发表结果；SPRSound→SPRSound 只用 29 组七类配置，排除 4 组 SG-SCL 与 2 组 RespireNet，原因是这些方法要利用来自多台听诊设备的录音，而 SPRSound 只含单一设备录音。ICBHI→SPRSound 沿用源库参数完成前向判别，省去在目标库上的参数更新，并把上述 6 组被排除配置纳入分布外（OOD）评测，以观察迁移时的方法排序变化。

这套组织方式保留方法间的实现差别，并把容易造成误读的实验条件显式化：哪些配置参加哪个数据集、何时更新参数、跨库时如何合并标签，都可沿同一流程追溯。这套统一落在实验与评分接口；各模型的输入信号规格、训练目标与计算开销依照各自方法。

### 一个呼吸周期或事件如何走到类别预测与评分

ICBHI 采用官方 60/40 划分，含 4,142 个训练呼吸周期和 2,756 个测试呼吸周期，标签为正常、爆裂音、喘鸣音及两者兼有。SPRSound 含 6,656 个训练事件和 1,429 个患者间测试事件，并使用七类标签，包括细爆裂音、粗爆裂音、喉鸣音与干啰音等。前者按呼吸周期计数，后者按事件计数，两个数据库的样本计数和类别比例宜按各自统计口径分别阅读。

取 ICBHI 测试集里的一个呼吸周期作为贯穿样本：先送入该配置规定的预处理前端，再经对应骨干网络得到四类判别结果。若真实标签是爆裂音而预测也是爆裂音，则该周期对异常样本的精确类别识别计为正确；若预测成喘鸣音，则该周期计入错误。原文披露的信息止于输入单位、预测对象和评分去向；采样率、周期时长、帧长、帧移、特征维度及各阶段张量形状留待原始配置说明。

做 ICBHI→SPRSound 迁移时，先把 SPRSound 的细爆裂音和粗爆裂音合并为爆裂音，并把同时含喘鸣音与爆裂音的事件对应到“两者兼有”。喉鸣音与干啰音对应不到 ICBHI 类别，并且在 SPRSound 患者间测试集中缺位，原文据此保留全部 1,429 个事件用于分布外评测。随后直接使用在 ICBHI 上选出的模型预测这些事件；这一过程沿用 ICBHI 参数，只做前向预测，类别映射属于评测准备。

评分时，特异性（Sp）是正常样本被判为正常的比例，灵敏度（Se）是异常样本被分到确切异常类的比例，算术平均分（Sc）是两者算术平均。原文报告 5 次独立运行的均值与标准差。原文对 Se 的报告口径止于“异常样本被分到确切异常类的比例”，这里保持原口径，并与宏平均灵敏度相区分；Sp 与 Se 各自对应样本子集，与按样本总量合并的指标分开理解。这些是分类判别指标，区别于人工听测或神经质量代理评分。

从统计含义看，Sp 只考察正常样本，Se 只考察异常样本，Sc 把两者作算术平均。两个分量会因平均而互相掩盖：特异性高而异常类识别弱，或异常识别强而正常样本误判多，都可能得到中等数值。因此，判断结果对具体用途的支撑程度时，需同时查看平均值、两个分量与运行标准差；误判代价、筛查阈值或临床决策规则处于原文披露范围之外，表内 Sc 需结合具体用途解释。

一条 SPRSound 事件若标签为细爆裂音，进入跨库评测时会先改写为爆裂音，再由 ICBHI 模型给出四类输出之一并与改写标签比较；若原始事件含喘鸣音和爆裂音两类，则目标类为“两者兼有”。这种映射使任务可计算，也改变了异常类构成；因此跨库 Sc 宜与同映射、同四类评分的任务对照阅读。

### 训练运行、检查点选择与跨库直接推理

每个评测设置独立运行 5 次，随机种子为 1–5，每次使用单块 NVIDIA RTX A6000 GPU（图形处理单元）。各方法保留自己的预处理、损失与训练设置；原文明确区分冻结 OPERA-CT 与微调 OPERA-CT，也列出低秩适配（LoRA）等参数高效配置。冻结层、更新层、优化器、学习率、批大小、温度与损失权重等细项位于本次材料披露范围之外时，按空缺处理。

同库评测在每次运行中以测试集 Sc 最高的检查点作为入选模型，并报告该次运行的测试结果；多个检查点同为最高时的取舍动作，原文留白。用测试集选择检查点再回看同一测试集，会让同库数字偏乐观，论文在讨论部分也明确承认这种可能。跨库评测则直接把在 ICBHI 上选出的检查点用于 SPRSound，目标数据库标签在此仅用于最终评分。

每一次报告都要经过训练更新、运行内检查点比较和最终评测三个环节。同库设置用同一测试集选出最高 Sc 的检查点，再用该测试集报告，因此表值包含这一选择规则的作用；跨库设置则把源库选出的参数状态固定，目标库用于前向判别与计分。独立验证集上的选择记录留待其他材料，读者可依据现有表理解这一特定协议，并将选择带来的增益与方法本身的得分分开看待。

复现分析把工具包 Sc 减去已发表 Sc 记为 ΔSc，单位为百分点。只有数据划分、评分规则、标签空间和评测样本均相同时，两组结果才被视为直接可比；即便满足这些条件，检查点选择与报告流程仍可能不同，所以 ΔSc 是描述性复现差，需与实现错误分开理解。原文列为报告缺失或可比性受限的条目按其注记保留，对应差值留空。

推理路径是离线读取已切分的呼吸周期或事件，完成一次前向判别并累计指标。因果流式方式、前瞻窗口、缓存、推理延迟、TTFA（首音延迟）、RTF（实时因子）、吞吐、显存或训练总时长均在原文披露范围之外，相关数值按空缺处理。这里的成绩说明在给定数据库与切分单位上的分类表现，实时采集或临床使用能力需另行验证。

训练与测试的方向也需分清：模型参数只在各自训练划分上更新，检查点选出后用于同库测试；跨库时源库检查点被固定，再向目标库做前向判别。工具包保留各方法的对比、辅助或适配目标；统一损失公式或梯度冻结边界须依据各原方法说明，方法名称提供的信息有限，具体更新方式需结合原始配置；跨库目标标签的角色限于最终评分，反向训练信号只在训练阶段出现。

### ICBHI 复现、SPRSound 同库与跨库迁移的观察

#### ICBHI 复现差异与三行可核验记录

本小节把结果放回数据库、划分和评分条件中阅读。ICBHI 复现对比中，30 组具有可比已发表结果的配置里，ΔSc 绝对值的中位数为 0.85 个百分点；该统计量概括复现差的大小，各方法的具体表现仍需逐项查看，不同划分或二值评分的条目按原注单列。

下表按 11 列结构列出原文第一张表中可逐字核验的 RespireNet、Aug. 分组标签和 Domain Transfer 三行，属于原表选行展示；空白格保留分组标签行的样式。Sp、Se、Sc 的数值按原表显示为百分数数值，ΔSc 以百分点计，± 后为 5 次运行的标准差，便于直接核对两组复现值与原报告值。

| 方法 | 架构 | 预训练 | 会议 | 原报告 Sp | 原报告 Se | 原报告 Sc | 复现 Sp | 复现 Se | 复现 Sc | ΔSc |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| RespireNet (CBA+BRC) [22] | ResNet34 | IN | EMBC’21 | 71.80 | 39.60 | 55.70 | 72.39 ± 2.07 | 40.36 ± 2.62 | 56.37 ± 1.55 | +0.67 |
| Aug. |  |  |  |  |  |  |  |  |  |  |
| Domain Transfer [26] | ResNeSt-IBN | IN | ICASSP’22 | 70.40 | 40.20 | 55.30 | 72.26 ± 4.59 | 40.73 ± 4.96 | 56.50 ± 0.60 | +1.20 |

这三行里，RespireNet（CBA+BRC）的复现 Sc 为 56.37 ± 1.55，较原报告值 55.70 高 0.67 个百分点；Domain Transfer 的复现 Sc 为 56.50 ± 0.60，较原报告值 55.30 高 1.20 个百分点。两者的 Sp、Se 和 Sc 复现值都略高于各自原报告值，Aug. 行只是分组标签，空白格用于版面分组。± 表示五次运行标准差，与置信区间相区分；关于全表最高或最低的判断须回到完整配置表。

其余可直接比较的配置显示复现差各不相同。原文举出 AST 与 BEATs 微调的 ΔSc 分别为 +0.25、+0.10 个百分点，同时指出 M-SCL 与 LungAdapter 有较大的负差，分别为 -2.57、-3.17 个百分点。工具包结果中，PAFA 的 Sc 最高，为 64.68；其后 PC-MCL（BEATs）为 64.11，二者都高于 BEATs 微调的 63.59。

超过微调的增益因方法而异。Patch-Mix CL 的 Sc 为 60.68，高于 AST 微调的 59.80；M-SCL 为 55.47，低于 CNN6 微调的 57.78。MVST 与 ADD-RSC 的已发表结果采用不同划分，AMS-D 使用二值评分，原文保留这些已发表 Sc 并加注，对应 ΔSc 留空。由此可读出复现差依配置而异，中位数提供总体概括，各配置误差仍需单列。

#### SPRSound 七类评测与 ICBHI→SPRSound 分布外结果

SPRSound 患者间测试集的同库设置使用七类评分，跨库设置使用四类评分并沿用源库参数，两类任务宜分别阅读。下表只汇集原文正文明确点名的结果点估计；每一行的任务、方法和数值对象均按原文保留，数值单位随格写出，运行方差另见相应完整表。

| 设置 | 方法 | 指标 | 数值 |
| --- | --- | --- | --- |
| SPRSound→SPRSound（七类） | Lung-SRAD | Sc | 90.18% |
| SPRSound→SPRSound（七类） | BTS | Sc | 89.63% |
| ICBHI→SPRSound（四类，不再训练） | BTS-CARD | Sc | 62.70% |
| ICBHI→SPRSound（四类，不再训练） | M2D | Sc | 62.05% |
| ICBHI→SPRSound（四类，不再训练） | BTS | Sc | 61.93% |
| ICBHI→SPRSound（四类，不再训练） | PAFA | Sc | 44.04% |

在 SPRSound 七类同库结果中，Lung-SRAD 的 Sc 为 90.18%，高于 BTS 的 89.63%；跨库四类结果中，BTS-CARD 的 62.70% 高于 M2D 的 62.05% 和 BTS 的 61.93%，而在 ICBHI 同库领先的 PAFA 只有 44.04%。两类任务的标签数与评分定义各异，90.18% 与 62.70% 应结合各自任务阅读；这些正文点估计也需与五次运行方差分开，完整离散度见原文第二张表。

原文还指出相对次序会变化：PC-MCL 在 SPRSound 七类上以 AST 得 86.00%、以 BEATs 得 85.96%，分别低于对应微调的 87.19% 与 88.23%；QLung 则把 AST 的 87.19% 提到 88.30%。跨库时，冻结 OPERA-CT 的特异性高达 95.12%，灵敏度却只有 3.03%，显示其高特异性伴随对正常类的偏重，异常类识别能力需同时查看 Se。

这些对照共同支持论文的核心观察：ICBHI 上的更强表现与更强的跨数据库迁移之间一致性有限，方法排序也随数据库和评分空间改变。这里的“最高” 和排序只针对原文点名的对应设置与指标；纳入分布外评测的 6 组 SPRSound 同库排除配置按原文保留。

#### 运行方差与统计显著性边界

原文报告 5 次运行的均值与标准差，并指出分布外结果的标准差整体大于同库结果，因此跨库排序需要考虑运行分布。论文给出的是均值与标准差，置信区间与显著性检验留待补充；所以可描述观测到的均值次序，统计显著性需另行判断。表中的 ± 是运行间标准差，与测试样本比例的标准误相区分。

### 这些复现结论能走多远，部署前还缺什么

#### 结论成立的边界

最重要的边界是同库结果用测试集最高 Sc 选择检查点，因此可能高估对未见数据的表现。这不等于实现错误，也不能把全部复现差都归因于代码。跨库结果用 ICBHI 选出的检查点且目标库不更新，确实避免了在 SPRSound 上调参，但仍受患者人群、采集设备和标注差异影响；SPRSound 同库训练又排除了依赖多设备的 6 组配置，29 组结果不能代表全部 35 组。

标签合并提高可比性，也改变了任务：细、粗爆裂音合并为爆裂音，同时含喘鸣音和爆裂音的事件归到“两者兼有”；无对应类的喉鸣音和干啰音又未出现在 SPRSound 患者间测试集。因此迁移分数只覆盖该测试集剩余标签关系的四类评分，不能外推到七类全类别筛查，也不是临床诊断或医生复核的替代品。

计算与统计条件同样限制外推。每种设置只有 5 次运行，原文未披露训练总时长、完整超参表、置信区间或显著性检验，分布外运行标准差又较大。于是均值次序和复现差中位数只能作证据描述，不能据此断言小差异可靠，也不能比较各方法的训练成本或实时成本相同。

跨库排序变化还说明不能只按单一数据库榜单选方法。原文显示同库领先的方法迁移后明显失分，冻结模型又可能以极低灵敏度换取高特异性；若应用更在意异常检出，只看 Sc 会掩盖两类错误的不平衡，应同时查看 Sp、Se、运行离散度和目标数据的标签覆盖。

#### 代码、权重与直接运行状态

复现材料方面，论文称源代码、实验配置与用法示例在 <https://github.com/RSC-Toolkit/RSC-Toolkit> 发布，但本次未确认该地址当前可访问，也未确认作者资源已经公开。论文没有说明预训练权重是否随工具包提供、数据能否再分发、README 覆盖是否完整，也没有给出已构建环境或系统可直接运行的证明；代码、权重和直接运行状态因此是三件需要分别核验的事。

#### 自建数据与部署前的核对项

把工具包用于自己的数据时，应先把患者级划分、标签空间、评分规则和检查点选择方式固定下来；若仍用测试集选检查点，报告必须标明可能的乐观偏差。随后核对采样率、周期或事件切分、预处理与模型输入要求是否已在配置中披露，并注意本论文正文没有给出这些信号规格、温度、分类阈值或实时延迟，不能按常见做法补齐。最后要报告运行方差、标签映射与排除项，跨库比较才可复核。

报告指标时还应分别写清 Sp 与 Se 的分母来自哪一部分样本，以及 Sc 是在七类标签空间还是映射后的四类标签空间计算。跨库结果要同时列出类别合并规则、没有对应类别的处理方式和未进入迁移评分的类别；这样，读者才能判断一个数值对应哪种任务，避免把不同分母、不同类别数的分数直接放在同一尺度上比较。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧移、码率、前瞻延迟与 RTF（实时因子）；评测单位为 ICBHI 的呼吸周期与 SPRSound 的事件，未给固定 1 秒窗口或各阶段张量维度。
- **训练与评测数据**：ICBHI 官方 60/40 划分为 4,142 个训练周期与 2,756 个测试周期，共四类；SPRSound 为 6,656 个训练事件与 1,429 个患者间测试事件，共七类。跨库评测先映射为 ICBHI 四类且不再训练。
- **算力与训练耗时**：每次运行使用单块 NVIDIA RTX A6000 GPU（图形处理单元），每个评测设置共 5 次独立运行。训练步数、总时长、功耗与多卡配置原文未披露。
- **核心超参数与配置**：随机种子为 1–5；同库评测按每次运行中测试集 Sc 最高的检查点选择，若并列原文未给动作。各方法保留自身预处理与训练设置；优化器、学习率、批大小、层数、温度、损失权重与分类阈值等原文未披露。
- **推理速度与部署开销**：原文未报告 RTF（实时因子）、延迟、TTFA（首音延迟）、吞吐、显存占用或流式运行方式；评测在已切分的呼吸周期或事件上离线完成。部分配置参数量见原文表，但原文未据此给出推理成本。
- **开源产物与协议状态**：论文称源代码、实验配置与用法示例在 <https://github.com/RSC-Toolkit/RSC-Toolkit> 发布，但本次未确认该地址当前可访问，也未确认作者资源已经公开。原文未说明预训练权重、数据再分发、README 覆盖或可直接运行环境。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.26571v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：在官方 ICBHI 划分下对 30 个可直接比较的已发表配置报告中位绝对 ΔSc 为 0.85 个百分点，并同时保留正负复现差距。

- 核心优势：将 35 种方法—骨干配置统一到官方划分、四/七类标签映射、Sp/Se/Sc 计分和五种子运行流程，明确区分类数与评测样本。

- 核心优势：公开评测显示 SPRSound 七类 Lung-SRAD 的 90.18% 高于 BTS 的 89.63%，跨库四类 BTS-CARD 的 62.70% 高于 M2D 的 62.05%，仅作协议内数值比较。

- 主要短板：库内结果以每次运行的测试集最高 Sc 选择检查点，未用独立验证集隔离选点与最终测试，可能系统性高估未见数据表现。

- 主要短板：未报告逐类指标、患者或设备亚组、置信区间及排序显著性检验，且 SPRSound 库内排除 6 种配置、测试集缺少 stridor 与 rhonchi 样本。

- 主要短板：采样率、窗长、归一化、优化器、学习率、批量、训练轮数、损失权重和可训练参数量等关键复现配置未在正文充分披露。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
