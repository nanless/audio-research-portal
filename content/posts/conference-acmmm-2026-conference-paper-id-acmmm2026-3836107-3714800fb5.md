---
title: "PhyAVBench: A Challenging Audio Physics-Sensitivity Benchmark for Physically Grounded Text-to-Audio-Video Generation"
date: 2026-12-15
draft: false
description: "针对同步分数看不出物理因果的问题，PhyAVBench 以 337 组单变量配对提示与对比物理响应分数评测 17 个模型，发现 Sora 2 仅 0.4512 且与人类感知高度一致，代价是闭源只抽 100 组与罕见事件覆盖不足。"
tags: ["基准测试", "数据集", "基准设计", "音视频生成", "视频到声音生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听声辨物是否懂物理：配对变化考验生成模型"
paper_digest_original_title: "PhyAVBench: A Challenging Audio Physics-Sensitivity Benchmark for Physically Grounded Text-to-Audio-Video Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836107"
paper_digest_workbench_source_sha256: "0c3cfa029a6b4fc5c8618e501454f8d38d6480ca49fb57b10b76b54ad27c0cda"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836107"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2512.23994v5.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对同步分数看不出物理因果的问题，PhyAVBench 以 337 组单变量配对提示与对比物理响应分数评测 17 个模型，发现 Sora 2 仅 0.4512 且与人类感知高度一致，代价是闭源只抽 100 组与罕见事件覆盖不足。"
paper_digest_reader_sections: [{"heading":"同步正确不等于物理正确：配对提示要测什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五阶段构建与三任务评测：数据与协议如何保证对照","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对比物理响应分数如何同时看方向与幅度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"语义尚可而物理失准：质量、同步与灵敏度的主结果","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"维度雷达、难度分层与编码器稳健性：短板在哪里","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、代价与复现前提：哪些还没测到","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tianxin Xie"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wentao Lei"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kai Jiang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Guanjie Huang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Pengfei Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chunhui Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Fengji Ma"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Haoyu He"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Han Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jiangshan He"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jinting Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Linghan Fang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Lufei Gao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Orkesh Ablet"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Peihua Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ruolin Hu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shengyu Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Weilin Lin"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xiaoyang Feng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xinyue Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yan Rong"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yanyun Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zihang Shao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zelin Zhao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chenxing Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shan Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wenfu Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Meng Yu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Dong Yu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Li Liu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"1bdea1a92bc694e56067633a76b1b5774a10c5ddaf661d872255832a7f2cf8ae","url":"/audio-research-portal/client/papers/2026-12-15/conference-3714800fb58799ef479e4fa1/citation.bib"},"citation.json":{"sha256":"05f51b67cb4a5091df82085fc6e4a5900f9728e10013fb7ed7085fc99f6214c3","url":"/audio-research-portal/client/papers/2026-12-15/conference-3714800fb58799ef479e4fa1/citation.json"},"citation.ris":{"sha256":"6c49a2e5909e564c3f016608c0fb783f94fdd97ec69571ae2339c89301655b9e","url":"/audio-research-portal/client/papers/2026-12-15/conference-3714800fb58799ef479e4fa1/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0244550aa77e904563e569d6dea93980b1635cdf9c3d09e801524b6818e9b839","url":"/audio-research-portal/client/papers/2026-12-15/conference-3714800fb58799ef479e4fa1/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836107"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836107"
paper_digest_conference_doi: "10.1145/3767308.3836107"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836107"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2512.23994v5.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a8001739bcd47a884060b1169f0adf88158cd3a151f8320c20765d4ccbb7ea4d"
paper_digest_api_reader_plan_sha256: "6720175309a8c41909e933e0cecccfb57d818f3bf2d621f62abb2e83f5355a6b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "aec6ac68cec4c0468734c5e16556b0365267fa99bc1adf6ed9626341f46eedff"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3f1c4896bc4b266ae4868d75e505f25ad792223b96bf3d15d30c7154e1a3f934"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d409c95b032b23b067fc6c872be2f9752722df3e3a3fc0e7bbd0cfa172818997"
paper_digest_api_reader_author_count: 30
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8c80452b8fbc4e1a01bdeb3c49f4780af74d659ca6bebb493d53731eb3e44200"
paper_digest_api_reader_resource_count: 2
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 听声辨物是否懂物理：配对变化考验生成模型

> 英文题目：*PhyAVBench: A Challenging Audio Physics-Sensitivity Benchmark for Physically Grounded Text-to-Audio-Video Generation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836107`
> DOI：`10.1145/3767308.3836107`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836107) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2512.23994v5.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.9/10** | 创新 7.8/10 | 技术严谨 7.4/10 | 实验充分 7.2/10 | 清晰度 5.8/10 | 影响力 7.0/10 | 开源 10.0/10 | 可复现 7.0/10 | 工程/实践 6.8/10

固定评分档：7.5–8.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Tianxin Xie：机构信息未能从会议 PDF 纯文本可靠映射
- Wentao Lei：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Guanjie Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Pengfei Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chunhui Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Fengji Ma：机构信息未能从会议 PDF 纯文本可靠映射
- Haoyu He：机构信息未能从会议 PDF 纯文本可靠映射
- Han Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Jiangshan He：机构信息未能从会议 PDF 纯文本可靠映射
- Jinting Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Linghan Fang：机构信息未能从会议 PDF 纯文本可靠映射
- Lufei Gao：机构信息未能从会议 PDF 纯文本可靠映射
- Orkesh Ablet：机构信息未能从会议 PDF 纯文本可靠映射
- Peihua Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Ruolin Hu：机构信息未能从会议 PDF 纯文本可靠映射
- Shengyu Li：机构信息未能从会议 PDF 纯文本可靠映射
- Weilin Lin：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaoyang Feng：机构信息未能从会议 PDF 纯文本可靠映射
- Xinyue Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Yan Rong：机构信息未能从会议 PDF 纯文本可靠映射
- Yanyun Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Zihang Shao：机构信息未能从会议 PDF 纯文本可靠映射
- Zelin Zhao：机构信息未能从会议 PDF 纯文本可靠映射
- Chenxing Li：机构信息未能从会议 PDF 纯文本可靠映射
- Shan Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Wenfu Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Meng Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Dong Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Li Liu：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 文本到音频视频生成以文字提示为输入，同时输出画面与声音，目标应用包括影视制作与世界建模。现有路线已能联合合成视听内容，但在物理层面常给出不可信声音，例如无法区分空瓶与注水瓶吹气共振的差异。已有基准多聚焦音频视频时间同步与语义一致，仅覆盖少量声学现象，且复用现成数据集导致变量不可控与潜在数据泄露。缺乏细粒度声学因果标注与针对物理条件变化的专用评测，使得难以判断模型是真正理解发声物理还是依赖类别先验。

**核心思路与方法架构：** 与最接近的统一评测基线相比，增量在于将配对提示的单一受控物理变量作为探针，保留视觉与语义大致相同，只改变驱动声音的物理条件，并用音频物理敏感性测试与对比物理响应分数度量方向与幅度是否跟随真值。以空瓶与 4/5 满水瓶的吹气为例，两条提示除水量外描述一致，各生成视频后抽取音频，经预训练 CLAP 音频编码器映射为嵌入，计算真值多样本均值方向与生成方向的余弦一致性及沿真值方向的投影缩放，再经中心为 1 的高斯核计分并平均得到 0 到 1 的分数。该编码器在评测中冻结，仅做推理，不训练生成模型，评测本身为离线全量真值参照。

**关键实验与核心代价：** 原文明确报告，在 LAION-CLAP 嵌入下，商业文本到音频视频模型中表现最好的 Sora 2 的 CPRS 仅为 0.4512，开源对照 JavisDiT++ 为 0.2844，但二者分属闭源抽样 100 对与开源全量 337 组的不同的划分，不宜直接等同排名。在同一开源文本到音频视频划分内，JavisDiT 为 0.2938，略高于 JavisDiT++ 的 0.2844，呈现退化而非改进。在视频到音频任务内，MMAudio 以 0.4003 居首。在 T2AV 模型级人评相关性中，CPRS 的 Pearson 系数为 0.71，高于同一分析下 AVH 的 0.60，与 Javis 的 0.72 基本持平，但低于取负后 FAD 的 0.92 与 AV-IB 的 0.86。人工评测采用 1 到 5 分的 TC-MOS、AV-Sync-MOS 与 PVR-MOS，原文未提供可核对的推理时延或吞吐代价。

**适用边界与深读导览：** 结论成立依赖于新录制真值覆盖的日常可复现场景与嵌入空间能反映物理变化这一前提，原文明确未覆盖极端或危险声学事件。闭源模型抽样评估与嵌入选择均会影响数值外推，宜对照试听现象理解方向正确但幅度不足等失败模式。值得深究的是单变量隔离在语言与视觉层面是否真正成立，以及方向项与幅度项等权平均是否掩盖了特定流体与传播场景的系统性失效。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/imxtx/PhyAVBench> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

- 数据相关资源：<https://github.com/imxtx/PhyAVBench> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同步正确不等于物理正确：配对提示要测什么

文本到音频视频生成已成为影视创作与世界建模的重要工具，统一模型同时合成画面与声音，让普通用户也能获得可听可见的片段。然而，现有系统常在声音的物理合理性上失手，出现音色不随材质变化、力度变化不带来响度变化、空间混响与画面不符等问题。以往基准多关注音频与视频的时间同步或语义一致，只能判断有没有声、齐不齐，难以判断声音变化是否遵循声学规律。

原文归纳了四类瓶颈。第一，声学覆盖窄，只看同步与语义，缺少对材质相关音色、共振、力度驱动的幅度变化、声音传播与环境效应的系统考察。第二，重复使用旧数据集，例如音频集 AudioSet，原本并非为研究音频物理关系而采集，存在变量不可控、录制条件不一致与训练数据泄露风险，更缺少为隔离单一物理因素而设计的对照变化。第三，缺少细粒度声学推理标注，只有事件类别或标题，没有记录材料类型、作用力、空间布局或时间因果，难以诊断模型是真懂物理还是只记住了类别关联。第四，缺少专用评测协议，全局感知分数与人工判断无法量化面对可控物理变化时的响应方向与幅度。

为此，本文提出音频物理灵敏度测试。其核心是成对提示词，每组两个提示词只差一个驱动声音变化的物理变量，其余视觉条件保持相同。典型例子是敲击木头与敲击金属，或在相同画面下吹空瓶与吹装水瓶，预期的音色与共振方向变化在物理上是明确的。模型若只靠语义先验，会为敲击都配上通用的撞击声，而真正敏感的模型应复现空瓶与水瓶之间音高上升、衰减时间缩短等有方向的声学迁移。评测比较生成音频的迁移与真实视频迁移是否同向同幅，从而把物理理解与同步质量、保真度分开考察。

为支撑这一范式，作者新建了 PhyAV-Sound-11K 数据集，包含 25.5 小时、11,605 个可听视频，由 184 名参与者录制，组织为 337 个经人工打磨的提示词组，每组平均对应 17 个真实样本，覆盖 6 个音频物理维度与 41 个细粒度测试点，从碰撞等常见现象到亥姆霍兹共振等复杂效应。每个视频配有逐步音频物理推理，每个提示词对标注了声学差异背后的物理因素与成因。在此基础上，作者评测了 17 个前沿模型，覆盖文本到音频视频、图像到音频视频与视频到音频三类任务，并组织了 74 名参与者的人类研究，形成了同步之外的新短板证据。

### 五阶段构建与三任务评测：数据与协议如何保证对照

先看清新旧评测的差别再谈构建细节，下面这张左右对照示意图把旧同步分数与新灵敏度测试的输入输出画了出来。左侧用条带表示视频与音频特征，右侧用空瓶与装水瓶的配对提示引出两个嵌入方向，读懂箭头含义后再看五阶段构建会更顺畅。重点关注红色变量、蓝色与绿色箭头以及右侧分数的构成。

[![原论文 Figure 1：The proposed audio-physics sensitivity test.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/75c48ba1bce0/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/75c48ba1bce0/figure-1.png)

*论文图 1：旧同步评测与新物理灵敏度测试对照，空瓶与装水瓶配对引出方向与幅度比较（原论文 Figure 1）。*

左半部分 a) 把视频特征条带与音频特征条带用双向箭头连成同步分数，标注为声学原理不明确。右半部分 b) 用配对提示词驱动，红色标出空瓶与装水瓶的唯一变量，蓝色箭头表示生成音频嵌入方向，绿色箭头表示真实音频嵌入方向，双向大箭头比较两者，右侧注明同时看特征方向与特征幅度，共同得到对比物理响应分数。这种画法把要测的因果从有没有对齐，转为变化方向与幅度是否跟随真实物理。

构建分为五个阶段。第一，音频物理知识调研，系统梳理发声与传播的原理、可观察场景，大模型发散候选、人工剔除不可行与重复项。第二，构建层级分类，涵盖声源力学、流体与空气动力学、声音传播环境、观察者物理、时间与因果、复杂耦合六大维度，再细化为可控测试点。第三，设计物理约束提示词组，大模型生成初稿后经多模型交叉校验与人工改写，确保每对只差一个物理因素，不泄露显式声学结果。第四，真实世界采集，每个提示词新录多个独立样本，保持目标变量受控而表演者与设备多样，减少噪声与录制伪影影响。第五，迭代质检，大模型先筛模糊与变量污染样本，人工再验物理一致性、文本音频视频对齐与现实合理性，不合格即删改重录。

评测覆盖三类任务。文本到音频视频与图像到音频视频都联合生成音频与画面，视频到音频则以去掉声音的真实视频为输入，只生成声音。不考虑无声视频或音频到视频任务。开源模型跑全部 337 个提示词组，闭源模型因预算只抽 100 个配对。图像到音频视频以真实视频首帧为图像输入，视频到音频以静音后的真实视频为输入。计算对比物理响应分数、FVD 与 KVD 时，使用全部真实视频集合作为参照，保证跨模型比较的参照一致。

### 对比物理响应分数如何同时看方向与幅度

评测不看绝对音质好坏，只看从条件甲到条件乙的声音迁移是否与真实迁移一致。记 \(Phi\) 为预训练 CLAP 音频编码器，把一段音频映射为特征嵌入向量。对一对提示词 \(P_{a}\) 与 \(P_{b}\)，先对各自的 \(N\) 个真实音频样本求嵌入均值，得到 \(e_{a,gt}\) 与 \(e_{b,gt}\)，均为向量类型，\(N\) 为样本个数。再定义真实物理方向 \(v_{gt}\) 为两者之差，生成方向 \(v_{gen}\) 为一对生成音频嵌入之差。这一步把多样本的平均趋势压缩为单个方向向量，后续比较都在共享嵌入空间中进行。

以吹瓶为例细算一步。设空瓶为条件甲，装水瓶为条件乙，真实均值之差指向音高上升、衰减缩短的方向。先算方向一致性 \(c\)，它是生成方向与真实方向余弦相似度归一化到 \([0,1]\) 的标量，\(c\) 越接近 1 越同向。再算幅度一致性，先求投影比例 \(p\)，即生成方向在真实方向上的投影长度除以真实方向模长的平方，\(p\) 为标量，\(p\) 等于 1 时表示幅度完全吻合。然后经高斯核 \(f(p)\) 映射回 \([0,1]\)，中心在 1 处取最高分，偏大或偏小都被平滑惩罚，缩放系数 \(k\) 取 5，保证分值过渡平滑。最后取两者平均得到对比物理响应分数，结果仍在 \([0,1]\) 区间内，分数越高表示既同向又同幅。

需要区分三组易混概念。第一，训练时间方向与反向采样，本文无模型训练阶段，CLAP 编码器冻结不更新，无梯度流，所谓方向只是评测时从甲指向乙的向量差，不是扩散模型的反向去噪采样，原文未披露各生成模型的采样步数与解码细节。第二，检索与融合，分数不是从库中检索最近音频，而是比较两段生成音频在嵌入空间中的相对位移，不做跨模态融合。第三，宏平均与按样本合并，先在组内对 \(N\) 个真实样本取均值得到稳定方向，再对每个提示词组算一个分数，最后跨组取均值得到平均分数，而不是把所有样本混在一起只算一次。

以 1 秒吹瓶音频为例走完全程。输入是两个仅差水量的文本提示，模型输出两段各含画面与声音的视频。取出两段音频，送入同一 CLAP 编码器得到两个嵌入向量，相减得到生成方向。另一路对该组全部真实视频音频求均值后相减，得到真实方向。两方向先比夹角再比投影长度，合成分数回写到该提示词组。原文未披露采样率、帧长步长、码率、通道数与嵌入维度等信号规格，张量形状与帧率变化无法逐维列出，此处只保留分支汇合关系与未披露说明。

### 语义尚可而物理失准：质量、同步与灵敏度的主结果

评测公平性先说清。闭源只抽 100 个配对，开源跑全部 337 组，抽样量不同直接影响方差，跨源比较需留有余量。图像到音频视频与视频到音频带有更强条件先验，FVD 与 KVD 自然更好，不能与纯文本生成直接比视觉。视频到音频的文本视频相似度实际测的是所给参考视频，而非模型生成的画面。指标方向记牢，FVD、KVD、FAD 与 DeSync 越低越好，其余越高越好，计算相关时需先取负号再比大小。

#### 生成质量、语义与同步的三组基线

生成质量上，开源文本模型中 JavisDiT++ 的 FVD 最低，Sora 2 在 KVD 上领跑商用组，音频质量则由 Wan 2.6 与 Kling v2.6 的 FAD 最优。带图像条件的任务显著拉低 FVD 与 KVD，Ovi 的视觉表现最好，MOVA 的音频 FAD 最好。视频到音频整体音频质量最好，MMAudio 的 FAD 最低，其后是 ThinkSound 与 HunyuanVideo-Foley。总体看，视觉保真与音频保真难以兼得，双模态平衡仍是难点。

语义对齐上，商用组 Wan 2.6 的 TV-IB 为 0.3434 与 CLIP 为 0.2792，Kling v2.6 的 CLAP 达 0.4252，Seedance 1.5 Pro 的 TA-IB 为 0.2258。开源组 JavisDiT++ 在四项全面领先，图像组 MOVA 在四项领先，视频组 MMAudio 在 CLAP 与 TA-IB 上最高。需注意视频到音频的 TV-IB 与 CLIP 测的是所给参考视频，而非模型生成的画面，不能据此称音频模型会画画。

同步上，Seedance 1.5 Pro 的 AV-IB 与 Javis 分数在商用组居首，Veo 3.1 的 DeSync 为 0.0160 最低，Kling v2.6 的 AVH 最高。开源组 JavisDiT++ 的 AV-IB、AVH 与 Javis 分数最高而 LTX 的 DeSync 为 0.2531 最低。图像组 MOVA 同步最好但 DeSync 仍偏高，视频组 HunyuanVideo-Foley 的 AV-IB、AVH 最高且 DeSync 为 0.3072 最低，MMAudio 的 DeSync 为 0.3165 次低。条件先验有助于同步，但时间错位仍普遍存在。

为检验分数是否换个编码器就变脸，附录用 3 种嵌入重排了名次，下面这张精简表只保留完整展示的表行，列数与原表一致，可直接读出相关强度。3 种编码器都与人类物理变化感知做皮尔逊相关，数值越高表示越接近人类判断，为后续稳健性讨论提供锚点。

| Metric | LAION-CLAP | ImageBind | CAV-MAE-Sync |
| --- | --- | --- | --- |
| P.C. | 0.9230 | 0.9457 | 0.8927 |

表中 LAION-CLAP 为 0.9230，ImageBind 为 0.9457，CAV-MAE-Sync 为 0.8927，三者都与人类物理变化感知呈强正相关，且排序均为 ImageBind 最高、LAION-CLAP 次之、CAV-MAE-Sync 最低。结合正文，强模型如 MOVA、Sora 2 与 MMAudio 在 3 种编码器下都居各自任务前列，弱模型相对位置也稳定，说明分数捕捉的是视听物理一致性的内在属性，而非某一家特征提取器的偏好。

只看数字难以感受物理失准的具体形态，下面这张定性对比把频谱图、声学趋势箭头与分数放在同一版面。上排为亥姆霍兹共振场景，下排为声音遮挡场景，四列分别为真实、HunyuanVideo-Foley、JavisDiT 与 LTX，读图时先看箭头颜色与叉号再看分数。注意黄色为音高，绿色与橙色为衰减与响度。

[![原论文 Figure 3：Qualitative comparison of generated audio-visual results on PhyAVBench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/75c48ba1bce0/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/75c48ba1bce0/figure-2.png)

*论文图 2：亥姆霍兹共振与声音遮挡两场景的频谱对比，高分跟住趋势低分出现反向（原论文 Figure 3）。*

上排真实要求音高上升、衰减时间缩短，HunyuanVideo-Foley 两项全对得 0.799，JavisDiT 衰减持平打叉得 0.262，LTX 衰减反向上升打叉得 0.253。下排真实要求衰减变长、响度降低，HunyuanVideo-Foley 两项全对得 0.642，JavisDiT 与 LTX 的衰减都反向缩短打叉，分别得 0.270 与 0.267。高分样本跟住了衰减收缩等方向趋势，低分样本则静态或矛盾，说明当前模型多按类别配音，未能随水量与遮挡等变量连续调整声学参数。

#### 物理灵敏度挑战与人类相关性

物理灵敏度才是本文主菜，下面这张手工表把正文中逐字报告的关键分数收拢，数值与精度与原文一致。任务分组与模型名紧邻分数，便于逐项比较谁在何任务上领先，谁的差距最大。三行分别对应商用文本组最高、开源文本组代表与视频组最高，覆盖了跨任务的最强证据，可与上文质量与同步基线对照看代价。

| 任务 | 模型 | 对比物理响应分数 |
| --- | --- | --- |
| T2AV | Sora 2 | 0.4512 |
| T2AV | JavisDiT++ | 0.2844 |
| V2A | MMAudio | 0.4003 |

Sora 2 的 0.4512 已是商用文本组最高，开源 JavisDiT++ 仅 0.2844，视频组 MMAudio 以 0.4003 居首，三者都远低于 1。即使语义与同步尚可，模型仍难复现水量、材质等细微变量驱动的有向迁移。定性上高分样本能跟住衰减时间收缩，低分样本则出现静态或反向变化，暴露出按类别配音而非按物理规律发声的问题。未胜出项也很清晰，JavisDiT 系列在流体与传播维度全面落后，ThinkSound 与 FoleyCrafter 在视频组垫底。

人类判断是否也这么看，下面这张三列热力表给出了 1 至 5 分的人工打分。三列分别为文本一致性、音视频同步与物理变化感知，行按模型与真实排列，颜色越深分数越高，读数时注意均值后的正负标准差。重点比较 Wan 2.6、Sora 2 与开源模型的行，以及最后一行真实的差距。

[![原论文 Figure 5：Human evaluation results.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/75c48ba1bce0/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/75c48ba1bce0/figure-4.png)

*论文图 4：三列人工打分热力表，文本一致同步与物理感知均以真实最高（原论文 Figure 5）。*

Wan 2.6 在三列分别为 3.525 ± 1.628、4.057 ± 1.202 与 3.418 ± 1.952，为模型中最高，Sora 2 以 3.232 ± 1.532、3.838 ± 1.194 与 3.200 ± 1.749 紧随，Kling v2.6 第三。开源 Ovi、LTX、JavisDiT 与 JavisDiT++ 三列多在 1.411 至 2.434 之间，与商用差距明显。真实行高达 4.816 ± 0.227、4.871 ± 0.151 与 4.833 ± 0.206，现实差距在物理变化感知列最突出。标准差普遍超过 1，说明个体差异大，但排序与对比物理响应分数一致，神经代理与人工听测未背离。

正文指出，对比物理响应分数与人类物理变化感知的模型级相关高于 AVH 与 Javis 等同步指标，取负后的 FAD 相关虽高但反映的是音质而非物理方向，仍需以物理分数为准。这一致性让自动分数可作为人类感知的可靠代理，但不能替代对极值与失效案例的逐例听辨。

### 维度雷达、难度分层与编码器稳健性：短板在哪里

误差分析靠雷达图看能力形状，难度分层看何处最难，编码器消融看分数是否稳定。三者共同回答短板是偶发还是系统性，以及未测到的方差有多大，下面先读雷达再看难度数值。

下面这张三联雷达图分别对应文本、图像与视频三类任务，每张的六轴为声源力学、流体与空气动力学、声音传播环境、观察者物理、时间与因果、复杂耦合。图例括号内为该模型平均分数，读图时按子图、曲线颜色与轴名逐项对照，不跨图比大小。

[![原论文 Figure 4：The audio-physics grounding performance of SOTA T2AV, I2AV, and V2A models measured by CPRS.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/75c48ba1bce0/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/75c48ba1bce0/figure-3.png)

*论文图 3：三任务六维度雷达图，文本图像视频分组显示流体与传播短板（原论文 Figure 4）。*

左侧文本子图中，Sora 2 曲线为 0.45 最外扩，尤其在时间与因果轴上突出，Wan 2.6 为 0.41 与 Seedance 1.5 Pro 为 0.40 在观察者物理与耦合轴上紧随，开源 JavisDiT 为 0.29 与 JavisDiT++ 为 0.28 最靠内，在流体与传播轴上塌陷明显。中部图像子图中，MOVA 为 0.36 在流体与空气动力学轴上最外扩，LTX 为 0.33 与 Ovi 为 0.32 相对均衡，UniVerse-1 为 0.27 最靠内，尤其时间推理最弱。右侧视频子图中，MMAudio 为 0.40 与 HunyuanVideo-Foley 为 0.39 在时间与因果、观察者物理轴上领先，ThinkSound 为 0.32 与 FoleyCrafter 为 0.30 靠内。三组共同短板是流体动力学、声音传播与复杂相互作用。

#### 难度分层与编码器稳健性

难度分层用全部 4,404 个 LAION-CLAP 分数算均值，分数越低越难。大维度上，m03 声音传播环境为 0.3259 最难，m04 观察者物理为 0.3528 相对最易，区间仅 0.3259 至 0.3528。子类别上，c12 遮挡与隔绝为 0.2972 与 c10 为 0.2976 最难，c09 混响为 0.4072 最易。测试点上，t05 形状为 0.2854 与 t26 衍射为 0.2891 最难，t47 冻裂为 0.4752 最易。高层维度稳定而细粒度点离散，说明平均数掩盖了长尾难度。

编码器消融显示排序大体稳定，MOVA、Sora 2 与 MMAudio 在 3 种嵌入下都居各自任务前列，LTX 与 Ovi 偶有位次浮动但仍在同一档，低分模型相对位置不变。标准差多在 0.1 至 0.2 量级，跨组差异大于编码器差异。缺失对照是未做文本编码器或随机基线的消融，多因素同变时只报联合差异，不把同一增量重复归因。方差与听测规模上，人类 74 人、20 组提示、10 个模型、600 个问题、419 个有效回答，标准差常超 1，提示个体差异大，需结合失效案例逐例复听而非只看均值。

### 边界、代价与复现前提：哪些还没测到

本文明确未覆盖极端或危险声学事件，未来需扩展物理条件并引入显式物理定律与公式约束。现有 6 维度 41 点已从碰撞到亥姆霍兹共振，但时长呈长尾，大维度 m01 声源力学占 63.284k 秒，m02 流体与空气动力学为 16.009k 秒，m04 观察者物理仅 1.148k 秒，稀有事件如 t24 仅 0.088k 秒，数据量小导致估计噪声大，不能把平均分直接当作总体能力。难度侧平均对比物理响应分数集中在 0.3259 至 0.3528 之间，其中 m03 声音传播环境为 0.3259 相对更难，m04 观察者物理为 0.3528 相对较高，而 t05 形状为 0.2854 与 t47 冻结破碎为 0.4752，说明粗粒度稳定而细粒度分化明显。

公平性代价有三。其一，闭源因预算只抽 100 个配对，开源跑全部 337 组，抽样不同带来可比性折扣。其二，图像与视频条件任务自带更强先验，视觉与同步分数天然占优，不能跨任务直比。其三，人工评价只抽 20 组配对覆盖 10 个文本到音视频模型，由 74 人作答保留 419 份有效回答，共 600 个评价问题，不能外推全部 337 组，推理代价原文亦未披露延迟与显存，工程选型时不能据此估算部署成本。

复现需对齐四件事。数据用新录 11,605 个视频，平均每提示词 17 个样本，参照集须用全部真实视频。分数用同一 CLAP 检查点，缩放系数 \(k\) 为 5，投影比例 \(p\) 等于 1 时为完全吻合，区间为 \([0, 1]\)。任务按首帧作图输入、静音视频作声输入复刻。代码与数据集作者资源当前可用，说明文档完整覆盖安装、推理与微调，原文未披露硬件，复现时须自备环境并按仓库说明核对运行方式。

总体看，模型能配出语义合理的声音，却跟不上水量、材质、遮挡等单变量驱动的方向与幅度变化。后续应把物理一致性纳入训练目标与设计，而非只优化同步与保真。读者若要深入，可先复现空瓶与装水瓶的配对，对照音高与衰减差异听辨变化，再扩展到流体与传播等更难维度，形成自己的失效清单。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率步长、码率、前瞻延迟与 RTF，信号维度未披露
- **训练与评测数据**：PhyAV-Sound-11K 数据集，25.5 小时，11,605 个可听视频，184 名参与者，337 个配对提示词组，每组平均 17 个真实样本，覆盖 6 个音频物理维度与 41 个细粒度测试点，评测 17 个模型与 74 名参与者的人类研究
- **算力与训练耗时**：无模型训练阶段，纯冻结推理与评测，原文未披露生成与编码推理硬件型号数量与耗时
- **核心超参数与配置**：对比物理响应分数缩放系数 k 为 5，投影比例 p 等于 1 时为幅度完全吻合，分数区间为 [0,1]，音频编码器为预训练 CLAP 模型，闭源抽 100 个配对，开源跑全部 337 组
- **推理速度与部署开销**：原文未披露延迟、吞吐、显存或参数量，闭源因预算只抽样评测
- **开源产物与协议状态**：代码与数据集作者资源当前可用，地址为 <https://github.com/imxtx/PhyAVBench>，说明文档完整覆盖安装、推理与微调，权重下载与开箱运行状态原文未单独说明
- **附录与补充材料要点**：所给材料见附录，含时长分布长尾特征、难度分层平均分数、三编码器消融排序一致性与人类问卷示例

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：新录制 25.5 小时 11605 个视频由 184 名参与者采集，337 组配对提示平均 17 个真值样本，覆盖 6 维度 41 测试点并避免数据泄露。

- 核心优势：提出 APST 与 CPRS 联合方向余弦与幅度高斯核 k=5 计分，三种嵌入下分层稳定且与人评 PVR-MOS 呈 0.9230 至 0.9457 强正相关。

- 核心优势：跨 T2AV/I2AV/V2A 系统评估 17 个 SOTA 揭示物理敏感性缺口，Sora 2 仅 0.4512，MMAudio 以 0.4003 居 V2A 之首，并保留 JavisDiT++退化负结果。

- 主要短板：T2AV 模型级相关性 CPRS 为 0.71 低于取负后 FAD 的 0.92 与 AV-IB 的 0.86，仅高于 AVH 的 0.60，主文高于其他指标概括需限定范围。

- 主要短板：闭源抽样 100 对与开源全量 337 组划分不同且是否共用同一抽样未说明，Sora 2 的 0.4512 与开源数值不宜直接等同排名。

- 主要短板：CPRS 经通用音频嵌入方向度量物理变化，未直接验证共振频率衰减时间等物理量，且原文未提供推理时延或吞吐实测，长尾样本悬殊。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
