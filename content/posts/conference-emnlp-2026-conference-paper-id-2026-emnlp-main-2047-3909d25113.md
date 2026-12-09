---
title: "SPRI: SVD-Partitioned Residual Initialization for Data-Constrained MoE Upcycling in Speech-to-Text Translation"
date: 2026-11-30
draft: false
description: "针对有限监督下混合专家升级难以兼顾保持与分化的问题，SPRI 以分组谱残差初始化路由专家并配合两阶段训练，在 CoVoST2 的 15 个英语到多语方向上以 78.42 COMET 与 22.24 BLEU 超过稠密微调与最强升级基线，代价是总量增至 1.3B 与每词元激活量上升。"
tags: ["模型融合", "混合专家模型", "语音", "语音翻译"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "谱残差初始化在数据受限语音翻译中实现混合专家升级"
paper_digest_original_title: "SPRI: SVD-Partitioned Residual Initialization for Data-Constrained MoE Upcycling in Speech-to-Text Translation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2047"
paper_digest_workbench_source_sha256: "e4326b1cf645f20fe95e7c58a1078d5b1c9d988b71227db964a0c8f1edd9022b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2047/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2047.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音翻译"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对有限监督下混合专家升级难以兼顾保持与分化的问题，SPRI 以分组谱残差初始化路由专家并配合两阶段训练，在 CoVoST2 的 15 个英语到多语方向上以 78.42 COMET 与 22.24 BLEU 超过稠密微调与最强升级基线，代价是总量增至 1.3B 与每词元激活量上升。"
paper_digest_reader_sections: [{"heading":"有限监督下复用稠密权重与制造专家差异的两难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SPRI 以谱残差分隔保持与分化的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分组谱残差构造与两阶段优化的执行细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"十五方向主结果与参数对齐比较的公平性核查","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"残差设计与冻结比例及架构选择的敏感性检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界与复现核对及选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Weiqiao Shan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ruixiang Mao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yuang Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yuhao Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yingfeng Luo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tong Zheng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chen Xu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yucheng Qiao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chunxiang Jin"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yi Yuan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jingdong Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tong Xiao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"JingBo Zhu"}]
paper_digest_abstract_sha256: "12af6dba5ffd056e4c5366ee90708470a8cd27ccce8e4c14f2289f74fe540f19"
paper_digest_sidecars: {"citation.bib":{"sha256":"3f5b0252390150e74032fbfab247dac005615fbd7767d64bdc83928b8596173f","url":"/audio-research-portal/client/papers/2026-11-30/conference-3909d2511345716cc0c27c9c/citation.bib"},"citation.json":{"sha256":"184d6a57480f3edf85bdf7ca05153cd9f448d1f274d640eaf4505495b3931e03","url":"/audio-research-portal/client/papers/2026-11-30/conference-3909d2511345716cc0c27c9c/citation.json"},"citation.ris":{"sha256":"31d27df41725b64f042ff02b9b346e11dd159d3f6bf9ad05ed5edde83a2b58e0","url":"/audio-research-portal/client/papers/2026-11-30/conference-3909d2511345716cc0c27c9c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fe93df026091cb3be5f96a9d3f853f07806af896547016bdac6f3652804b4a32","url":"/audio-research-portal/client/papers/2026-11-30/conference-3909d2511345716cc0c27c9c/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2047"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2047"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2047"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2047/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2047.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8671655b7f4a1bd6dc36ca43e09d0911ebdfa5dcf655023ee00a8667d10ee48b"
paper_digest_api_reader_plan_sha256: "2dab62dab41b29442573fd9e2d7b4f1060083fe429ec74fa49842ef9bb0a6f77"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c4692768b8812330a3b75a73c2a98f05dba457fd6b9f6b1e6d9d430460eebcb0"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8c507903901ae94d9878638b6044e55f7472a7ef5f257b0311d6bc8890d0dcbf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8114bfc2498e9cf0f29baebda0f7f85050d0e45fc81ff8576a6ad67e2b512469"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "36443c4ebd66dc8c98e7065b4716cbbaaa1a809518fffb40c981bfb5b9986b36"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 谱残差初始化在数据受限语音翻译中实现混合专家升级

> 英文题目：*SPRI: SVD-Partitioned Residual Initialization for Data-Constrained MoE Upcycling in Speech-to-Text Translation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2047`
> DOI：`10.18653/v1/2026.emnlp-main.2047`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2047/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2047.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 8.4/10 | 工程/实践 5.8/10

排名：前25% | 文档类型：方法研究

## 👥 作者与机构

- Weiqiao Shan：机构信息未能从会议 PDF 纯文本可靠映射
- Ruixiang Mao：机构信息未能从会议 PDF 纯文本可靠映射
- Yuang Li：机构信息未能从会议 PDF 纯文本可靠映射
- Yuhao Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Yingfeng Luo：机构信息未能从会议 PDF 纯文本可靠映射
- Tong Zheng：机构信息未能从会议 PDF 纯文本可靠映射
- Chen Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Yucheng Qiao：机构信息未能从会议 PDF 纯文本可靠映射
- Chunxiang Jin：机构信息未能从会议 PDF 纯文本可靠映射
- Yi Yuan：机构信息未能从会议 PDF 纯文本可靠映射
- Jingdong Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Tong Xiao：机构信息未能从会议 PDF 纯文本可靠映射
- JingBo Zhu：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 多语语音到文本翻译以 16 kHz 英语语音为输入，直接生成 15 个目标语言的文本翻译，有限监督数据使混合专家上循环难以兼顾预训练保持与专家分化。将稠密模型直接复制为多个路由专家的做法保留了预训练行为，但专家间几乎同质，难以形成跨语言分工。在中间维度加随机噪声或部分重初始化虽能引入差异，其非结构扰动又会显著偏离原始稠密输出，在有限监督下优化不稳定，平均质量甚至低于全量微调的稠密模型。关键矛盾是如何在不依赖大规模持续预训练的前提下，从预训练权重自身结构中获得有界且可用的专家多样性。

**核心思路与方法架构：** 与最接近的复制加扰动基线相比，本文的实质增量是以完整复制的共享专家作为稠密锚点，仅对路由专家的下投影矩阵分配经范数控制的奇异值分解谱残差，并配合短暂冻结的两阶段更新。沿一条输入样本追踪，16 kHz 波形经 18 层声学编码器与轻量适配器映射到文本嵌入空间，再进入 28 层语言解码器，解码器隐藏维度为 1024，中间维度为 3072，论文每 4 层将前馈网络替换为含 8 个路由专家与 1 个共享专家的混合专家层，每词元激活 Top-2 路由专家。共享专家完整复制稠密门控、上投影与下投影，路由专家复制门控与上投影以保留非线性特征变换，下投影初始化为分组谱残差加小扰动，组数由路由 Top-k 决定为 G=E/k=4，残差来自有序奇异值索引的连续分块，并以 ρ=10−3 控制相对范数。训练先冻结路由门控与上投影，仅更新下投影残差与路由器，冻结比例 τ=0.1，之后再联合优化全部路由参数，损失为任务交叉熵加负载均衡与路由器对数几率正则，初始化的混合专家层可视为稠密前馈输出加小幅路由修正。

**关键实验与核心代价：** 主基准为 CoVoST2 英语到 15 个方向的语音翻译，指标为平均 BLEU，越高越好。在该设置下 SPRI 平均达到 22.24 BLEU，高于全量微调稠密模型的 19.66 BLEU，也高于丢弃扰动上循环的 18.85 BLEU，表 1 中多样性达 88.02% 而输出偏离仅为 0.12。冻结比例消融显示默认 τ=0.1 达到 22.24 BLEU，高于直接联合训练 τ=0 时的 21.61 BLEU，τ=0.05 时为 22.42 BLEU，表明短暂冻结稳健有效。主导代价是总参数从 782.43M 增至 1,310.97M，每词元激活 914.60M 参数，解码器前馈加路由计算为每词元 0.793 GFLOPs，高于稠密的 0.528 GFLOPs，训练为 1 轮、全局批量 1024，在 8 张 80GB H800 GPU 上完成。

**适用边界与深读导览：** 结论成立前提是英语源语音到多目标的有限监督适配、Qwen3-ASR-0.6B 规模与每 4 层混合专家加 Top-2 稀疏激活设置，逐层加密与增大 Top-k 的观察不宜直接视为通用扩展规律。未覆盖文本适配、其他语种方向、大规模持续训练与部署时延场景，也未验证更大稠密检查点的趋势。需核对公式与分组构造可查下文方法概述与架构，需核对完整分语言数值、冻结比例、残差位置与架构敏感性可查实验结果与附录 A.3 至 A.8。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/shanweiqiao/SPRI> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 有限监督下复用稠密权重与制造专家差异的两难

混合专家通过每词元仅激活稀疏子集来扩大容量，但从零训练代价极高。升级复用稠密权重是一条省力路径，只是既有做法多依赖数千亿词元的持续预训练。在语音到文本翻译中，监督数据远少于持续预训练语料，本文训练集共 6,933.9 小时语音，覆盖 15 个英语到多语方向，天然需要按语言分工的路由，但数据预算仅允许 1 个轮次的监督适配。核心问题是在不破坏预训练知识的前提下，从前馈权重内部构造出足够多样的路由专家。

已有路线各有短板。直接复制将同一前馈模块分发给全部路由专家，专家高度同质。噪声扰动与部分重初始化用随机掩码或高斯噪声打破对称，却属于非结构扰动，在缺少大规模持续预训练时容易偏离原分布。分支训练混合需先在不同领域分别训练多个稠密模型，聚类感知升级还需采集校准激活并引入自蒸馏目标，均超出单模型直接升级的范畴。数据受限时，如何兼顾保持与分化成为关键瓶颈。

为量化保持与分化的矛盾，原文在 1,000 个验证样本上以教师强制方式测量输出分布偏离，并在初始化的路由下投影权重上计算平均成对余弦距离作为多样性。下表完整摘选自原文 Table 1，包含方向标记与全部 5 种方法的 KL 、多样性与平均 BLEU ，可直接对照保持越好与分化越强的组合效果。

| Method | KL | Diversity | BLEU |
| --- | --- | --- | --- |
|  | ↓ | ↑ | ↑ |
| Dense FT | 0 | - | 19.66 |
| Naive Upcycling | 1.64 | 0.01% | 17.19 |
| Noise Upcycling | 1.64 | 2% | 18.36 |
| Drop Upcycling | 4.93 | 99.99% | 18.85 |
| SPRI (ours) | 0.12 | 88.02% | 22.24 |

表中 KL 越小表示越接近稠密模型，多样性越高表示专家间余弦距离越大。直接复制的多样性仅为 0.01% ，噪声为 2% ，丢弃重初始化高达 99.99% ，但三者 KL 分别为 1.64 、 1.64 与 4.93 ，平均 BLEU 为 17.19 、 18.36 与 18.85 ，均低于稠密微调的 19.66 。SPRI 的 KL 仅为 0.12 ，多样性达 88.02% ，平均 BLEU 达 22.24 ，说明仅有多样性不够，保持原行为同样重要。分支混合与聚类感知因需额外训练或校准，未纳入此次可比统计。

据此可明确输入输出定义。输入为重采样到 16 kHz 的英语语音，目标序列由源语言转录加换行加目标译文构成，评测时截取最后一段计算 sacreBLEU 与 COMET 。多语翻译天然提供路由异质性，适合检验专家分工，但高资源语言本身已学得较好，升级收益可能较小。问题模块的结论是，数据受限升级必须同时实现低偏离与受控多样。

### SPRI 以谱残差分隔保持与分化的总体设计

SPRI 的实质增量是稠密锚定残差设计。共享专家完整复制稠密前馈模块，承担知识保持功能。路由专家的门控与上投影同样复制稠密权重以保留非线性变换，仅在下投影引入源于奇异值分解的谱残差。每个残差来自互不相交的奇异分量区间，并经组内范数重归一控制在较小量级，再加微小扰动打破组内对称。这与复制全部参数或扰动全部参数的做法形成区别。

信号与结构规格同样明确。基座为 Qwen3-ASR-0.6B ，声学编码器含 18 层，语言解码器含 28 层，隐维度为 1,024 ，中间维度为 3,072 ，词汇量为 151,936 。每 4 个解码器层插入 1 个混合专家层，每层含 8 个路由专家与 1 个共享专家，训练与推理均激活前 2 个路由专家。总参数由 782.43M 增至 1,310.97M ，每词元激活 914.60M ，约为稠密模型的 1.17 倍，解码器前馈与路由计算为每词元 0.793G ，高于稠密的 0.528G 。

下面的总体示意对比了复制、扰动与谱残差 3 条路径的专家形态。建议从左侧蓝色前馈方框出发，沿 3 条横向箭头看到右侧混合专家层的三行专家方块，注意颜色是否一致与中部虚线圆内的谱方向标注，右侧竖条为随机初始化的路由模块，整体可一次看清保持与分化的分工。

[![原论文 Figure 1：Overview of SVD-Partitioned Residual Initialization (SPRI).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3936f034347/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3936f034347/figure-1.png)

*论文图 1：三类升级思路对照：复制同质、扰动发散与谱残差受控分化的差异（原论文 Figure 1）。*

图中左侧蓝色方框表示预训练前馈网络，中部虚线圆内三支彩色箭头分别标记为 E1 、 E2 至 En ，表示来自不同谱子空间的残差方向。右侧混合专家层自上而下对应扰动、SPRI 与复制三行，底部一行 3 个方块均为同一蓝色，顶部与中部各方块颜色各异，右侧竖条为随机初始化的路由模块。该布局直观表达了 SPRI 既扎根于预训练谱结构，又在专家间形成受控差异的设计意图。

### 分组谱残差构造与两阶段优化的执行细节

具体构造上，设稠密下投影经奇异值分解为左奇异矩阵、对角奇异值与右奇异矩阵的乘积，奇异值按降序排列。路由前 2 选自 8 个专家，故专家组数 \(G = E / k\) 为 4 ，每组分配一段连续奇异下标区间。组残差由对应区间的左右奇异向量与奇异值重构，再乘以组系数以使范数与稠密矩阵范数之比受控于系数 \(\rho\) ，默认取 0.001 ，稳定常数取 1e-12 ，同组专家再加微小扰动。门控与上投影在第一阶段冻结，仅更新下投影与路由器。

以 1 秒 16 kHz 语音为例，输入共 16,000 个采样点，经声学编码器与轻量适配器对齐到文本嵌入空间，再进入解码器按词元处理。原文未披露编码器下采样后的精确帧率与适配器输出维度，无法算出确切帧数。已知每解码词元隐向量维度为 1,024 ，经门控与上投影扩展到 3,072 ，激活后再经下投影回到 1,024 。共享专家输出常驻，路由模块选出前 2 个专家加权求和，形成稠密前馈加小残差的初始形态。

下面的流程图分上下两栏展示了完整链路。上栏从左侧稠密三矩阵出发，经复制与谱残差初始化进入两阶段训练，下栏展开奇异值分组、重构、重归一与加噪的细节。建议先看上栏时间轴上冻结与解冻的分界，再看下栏从左到右的矩阵变换，重点区分雪花冻结与火焰可训练的标记含义。

[![原论文 Figure 2：Pipeline of SVD-Partitioned Residual Upcycling.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3936f034347/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3936f034347/figure-2.png)

*论文图 2：共享专家复制与分组谱残差重构及两阶段冻结解冻的完整流程（原论文 Figure 2）。*

上栏左侧 3 个方框分别对应上投影、门控与下投影，箭头指向共享专家与路由专家。路由专家 1 的上投影与门控标有雪花符号表示冻结，下投影与路由器标有火焰符号表示可训练，虚线分界 \(\tau\) 将第一阶段与第二阶段隔开。下栏左侧为左奇异矩阵、对角奇异值与右奇异矩阵，中部按下标区间切分为 I1 至 IG ，右侧经组系数缩放与加噪得到各专家下投影。该图把保持与分化的分工落实到可执行的矩阵操作。

训练目标为任务交叉熵加两项路由正则，负载均衡系数为 0.01 ，对数几率正则系数为 0.001 。前 10% 步骤冻结路由专家的门控与上投影，之后联合优化全部路由参数与路由器。推理时仍为每词元激活前 2 个路由专家加共享专家，无需额外采样步数或前瞻缓存，计算开销与训练时的稀疏激活一致。

### 十五方向主结果与参数对齐比较的公平性核查

#### 评测公平性与主表解读

评测基于 CoVoST2 的 15 个英语到多语方向，训练还混入 Europarl-ST 的 482.0 小时议会语音，其中 CoVoST2 贡献 6,451.9 小时，平均每方向 430.13 小时。所有混合专家方法共享同一稀疏结构与共享专家复制方式，仅路由专家初始化不同，训练均为 1 个轮次，全局批量为 1,024 ，优化器为 AdamW ，峰值学习率为 2e-05 ，线性调度，预热比例为 0.02 ，精度为 bf16 ，音频重采样到 16 kHz ，最大序列长度为 768 。指标为 sacreBLEU 与 COMET ，后者使用 wmt22-comet-da 模型，均为自动指标，未安排人工听测，方差仅在缩减数据实验中用两种随机种子核查。

下表为原文 Table 2 的完整编译，保留 15 个目标语言各自的 COMET 与 sacreBLEU 及平均值，行覆盖稠密微调、低秩适配与 5 种常规升级及单阶段与两阶段 SPRI ，列按语言方向展开，便于核查平均最优与分方向一致性。

| Model | Param | Tr COMET | BLEU | Ta COMET BLEU | Ja COMET | BLEU | Sl COMET | BLEU | Lv COMET | BLEU | Fa COMET | BLEU | Et COMET | BLEU | De COMET BLEU |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Dense FT | 0.7B | 77.28 | 12.46 | 75.43 8.79 | 86.01 | 30.36 | 68.82 | 14.69 | 66.12 | 10.27 | 68.94 | 11.17 | 65.38 | 10.67 | 80.75 28.52 |
| LoRA | 0.4B | 74.89 | 11.02 | 79.20 10.95 | 84.73 | 28.93 | 68.86 | 14.83 | 69.31 | 11.77 | 71.05 | 12.53 | 67.09 | 10.68 | 78.25 24.92 |
| Naive Upcycling | 1.3B | 73.94 | 10.36 | 75.18 8.33 | 84.41 | 28.35 | 65.51 | 12.43 | 64.18 | 8.85 | 68.01 | 10.55 | 62.47 | 8.56 | 77.99 24.60 |
| Drop Upcycling | 1.3B | 75.94 | 11.56 | 74.60 8.46 | 85.34 | 29.14 | 67.63 | 14.26 | 65.28 | 9.81 | 67.35 | 10.41 | 64.29 | 10.17 | 79.45 27.23 |
| Noise Upcycling | 1.3B | 75.37 | 10.98 | 73.87 8.11 | 85.12 | 28.77 | 66.91 | 13.63 | 64.51 | 9.53 | 66.76 | 10.18 | 63.38 | 9.92 | 78.89 26.58 |
| BTX | 1.3B | 74.58 | 10.88 | 72.93 7.75 | 84.80 | 28.35 | 66.09 | 13.60 | 64.33 | 9.64 | 66.56 | 10.09 | 63.08 | 10.28 | 78.47 26.39 |
| Cluster-Aware | 1.3B | 76.88 | 12.43 | 76.03 9.16 | 85.86 | 30.26 | 69.11 | 14.89 | 66.91 | 10.70 | 68.99 | 11.28 | 65.79 | 11.15 | 80.25 28.01 |
| SPRI | 1.3B | 78.51 | 13.58 | 78.93 11.02 | 86.24 | 30.69 | 72.58 | 17.66 | 71.05 | 12.98 | 72.26 | 13.24 | 70.71 | 13.62 | 80.98 29.04 |
| SPRI (two-stage) | 1.3B | 78.85 | 13.83 | 79.80 11.52 | 86.28 | 30.80 | 74.25 | 19.13 | 73.45 | 14.20 | 73.08 | 13.75 | 71.90 | 14.14 | 81.03 29.16 |
| Model | Param | Zh |  | Mn | Sv |  | Cy |  | Ca |  | Ar |  | Id |  | Avg |
|  |  | COMET | BLEU | COMET BLEU | COMET | BLEU | COMET | BLEU | COMET | BLEU | COMET | BLEU | COMET | BLEU | COMET BLEU |
| Dense FT | 0.7B | 84.40 | 42.42 | 67.62 4.37 | 76.58 | 26.71 | 67.82 | 16.40 | 75.36 | 26.26 | 80.07 | 18.41 | 85.92 | 33.42 | 75.10 19.66 |
| LoRA | 0.4B | 82.82 | 38.76 | 74.24 7.11 | 73.38 | 23.05 | 70.73 | 18.42 | 74.42 | 25.49 | 79.06 | 17.32 | 82.73 | 27.97 | 75.38 18.92 |
| Naive Upcycling | 1.3B | 82.44 | 37.81 | 68.01 4.48 | 72.58 | 22.46 | 64.93 | 13.48 | 72.50 | 22.80 | 78.89 | 17.07 | 82.53 | 27.74 | 72.91 17.19 |
| Drop Upcycling | 1.3B | 83.84 | 40.88 | 67.54 4.52 | 74.32 | 25.14 | 67.47 | 16.20 | 74.51 | 25.61 | 78.82 | 17.25 | 84.87 | 32.08 | 74.08 18.85 |
| Noise Upcycling | 1.3B | 83.58 | 40.40 | 66.64 4.22 | 73.52 | 24.59 | 66.82 | 15.71 | 73.84 | 24.73 | 78.50 | 16.64 | 84.55 | 31.37 | 73.48 18.36 |
| BTX | 1.3B | 83.17 | 39.69 | 66.70 4.31 | 73.22 | 24.46 | 66.78 | 15.63 | 73.55 | 24.70 | 77.88 | 16.53 | 84.13 | 31.38 | 73.09 18.24 |
| Cluster-Aware | 1.3B | 84.08 | 41.92 | 69.03 5.03 | 75.74 | 26.40 | 68.75 | 17.54 | 75.54 | 26.96 | 79.73 | 18.09 | 85.48 | 33.17 | 75.21 19.80 |
| SPRI | 1.3B | 84.56 | 42.85 | 73.77 7.11 | 77.72 | 28.15 | 73.36 | 22.22 | 77.10 | 29.30 | 80.41 | 18.80 | 86.12 | 33.89 | 77.62 21.61 |
| SPRI (two-stage) | 1.3B | 84.57 | 43.04 | 75.57 7.94 | 77.98 | 28.52 | 75.05 | 24.06 | 77.81 | 30.42 | 80.46 | 19.03 | 86.26 | 34.14 | 78.42 22.24 |

两阶段 SPRI 平均达 78.42 COMET 与 22.24 BLEU ，较稠密微调的 75.10 与 19.66 分别高 3.32 与 2.58 ，较低秩适配的 75.38 与 18.92 也有明显优势。相比最强的聚类感知升级的 75.21 与 19.80 ，分别高 3.21 与 2.44 。单阶段 SPRI 为 77.62 与 21.61 ，同样高于全部常规基线。直接复制、噪声、丢弃与分支混合的平均 BLEU 为 17.19 、 18.36 、 18.85 与 18.24 ，均低于稠密微调，说明单纯扩参而无结构化分化难以在有限数据下获益。提升在 15 个方向上均高于稠密微调与聚类感知，但在中文、德语与日语等高资源方向增幅相对较小。

#### 总量相当时的对照

为排除总量差异的解释，原文还在约 3B 总量下比较稠密模型与 SPRI 升级模型。下表精简自原文 Table 4，仅保留平均 COMET 与平均 BLEU 三行对照，足以判断稀疏扩展在相当体量下的效率含义。

| Model | Avg. COMET | Avg. BLEU |
| --- | --- | --- |
| Qwen2.5-Omni-3B | 68.07 | 13.86 |
| Qwen2.5-Omni-3B FT | 76.59 | 19.95 |
| SPRI-3B | 80.57 | 24.43 |

SPRI-3B 平均达 80.57 COMET 与 24.43 BLEU ，明显高于 Qwen2.5-Omni-3B 的 68.07 与 13.86 ，也高于其微调版的 76.59 与 19.95 ，平均高 3.98 与 4.48 。由于升级仅激活每词元前 2 个专家，实际计算低于总量相当的稠密模型，体现了稀疏扩展的效率。但需注意基座预训练不同，比较的是设定内的适配效果，而非严格同基座的规模法则。COMET 为神经代理指标，与 BLEU 趋势一致，未见背离，但均不能替代人工听测。

### 残差设计与冻结比例及架构选择的敏感性检验

#### 路由残差来源与共享专家的归因

为确认收益来源，原文固定共享专家、复制的门控与上投影及两阶段策略，仅改变路由下投影的初始化方式。下表精简自原文 Table 3，保留复制、噪声、丢弃与谱划分 4 种数值行及有无共享专家的两行对照，略去无数值的分组标题行，平均指标足以判断归因方向。

| Variant | Avg. COMET | Avg. BLEU |
| --- | --- | --- |
| Copy | 75.16 | 19.64 |
| Noise | 75.11 | 19.59 |
| Drop | 74.23 | 18.94 |
| SVD-Partitioned | 78.42 | 22.24 |
| w/ shared expert | 78.42 | 22.24 |
| w/o shared expert | 78.28 | 22.03 |

复制、噪声与丢弃的平均 COMET 为 75.16 、 75.11 与 74.23 ，平均 BLEU 为 19.64 、 19.59 与 18.94 ，而谱划分达 78.42 与 22.24 ，高出约 2.6 BLEU 。有共享专家与无共享专家的结果为 78.42 与 22.24 对照 78.28 与 22.03 ，仅差 0.14 与 0.21 。无共享专家时改为 9 个路由专家选前 3 个，保持激活专家数不变。残差系数在 0.0001 至 0.01 间结果相近，交错划分的 78.55 与 22.39 略高于连续划分，说明方法对该系数稳健，分组方式差异很小。

#### 冻结比例与其他敏感性

下面的双纵轴曲线刻画了冻结比例对平均效果的影响。横轴为冻结比例 0 、 0.05 、 0.10 、 0.20 与 0.50 ，左侧纵轴为 BLEU ，右侧纵轴为 COMET ，蓝色带圆点折线为 BLEU ，红色带方块折线为 COMET ，建议先观察从 0 到 0.05 的陡峭爬升，再比较峰值之后随冻结延长而平缓下滑的斜率差异。

[![原论文 Figure 3：Sensitivity to the freezing ratio τ in two-stage training. Full results provided in Appendix A.6.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3936f034347/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d3936f034347/figure-3.png)

*论文图 3：冻结比例从零增至一半时平均 COMET 与 BLEU 的变化趋势（原论文 Figure 3）。*

图中 0 处为 21.61 BLEU 与 77.62 COMET ， 0.05 处升至 22.42 与 78.60 ，为两条曲线的峰值。默认 0.10 处为 22.24 与 78.42 ，略低于峰值但差距很小。 0.20 处为 22.04 与 78.19 ， 0.50 处为 21.90 与 77.99 。短暂冻结明显优于直接联合训练，而过长冻结会延迟专家适配。结果表明方法对较小的非零冻结比例较为稳健，默认取 0.10 是兼顾稳定与充分适配的选择。

位置与容量同样敏感。残差置于上投影为 77.67 与 21.73 ，下投影为 78.42 与 22.24 ，门控为 78.74 与 22.51 ，门控最优但默认保留下投影以利解释。逐层升级达 80.57 与 24.43 ， 64 专家与全激活分别为 78.61 与 22.59 及 78.80 与 22.53 ，默认 8 专家选前 2 个兼顾效率。25% 数据下为 75.29 与 19.69 ，高于稠密的 72.76 与 17.94 ，10% 数据下为 72.85 与 17.99 ，高于稠密的 71.26 与 16.89 ，丢弃扰动则大幅落后。

### 适用边界与复现核对及选型建议

#### 适用边界与数据条件

适用范围仍有限。实验集中于 CoVoST2 的英语到 15 个方向翻译，为避免音频编码器能力干扰而聚焦英语源语音，训练混入 Europarl-ST 的 8 个欧洲议会方向，未覆盖纯文本任务、其他语种对或领域。训练总量为 6,933.9 小时，其中 CoVoST2 占 6451.9 小时且 15 个方向各约 430.13 小时，Europarl-ST 另提供 482.0 小时并覆盖德语 62.78 小时与葡萄牙语 61.44 小时等 8 个方向。多语翻译本为专家分工提供自然异质性，而监督语音翻译数据远小于常规持续预训练语料，因而适合检验数据受限升级。高资源语种如中文、德语与日语增益较小，推测致密已具较强表示而微调信号相对有限，常规升级在这些方向退化亦支持扰动有害的判断，推广到更广的语音语言与纯文本适配仍待验证。

模型与训练规模同样受限。主要结论基于 Qwen3-ASR-0.6B 的有限预算适配，该模型含 18 层音频编码器与 28 层语言解码器，编码器隐层为 896 维而注意力为 14 个头，解码器隐层为 1024 维而前馈中间为 3072 维，注意力为 16 个查询头与 8 个键值头，词汇量为 151936 项，并以轻量适配器对齐声学特征与文本嵌入空间。混合专家改造默认每四层转换一层，每层设 8 个路由专家与 1 个常开共享专家并激活前两个，所有对比方法共享同一共享专家配置以隔离路由初始化差异。总参数约 1.3B 而致密为 0.7B，逐层加密至每层转换时总量达 2.9B，稀疏至每 8 层一转则回落至 1.0B。路由前一个至前 8 个表现相对稳定，16 个专家激活前 4 个与 32 个专家激活前 8 个反而不及默认，说明容量并非越多越好而分布位置更关键，现有发现应视为经验指引而非通用规模规律。

#### 结构分工与训练执行

结构上共享专家与路由专家分工明确。共享专家完整复制致密前馈的门控、上投影与下投影以守住原有行为，路由专家的门控与上投影同样复制致密以保留非线性变换，仅下投影引入奇异值分解残差。致密下投影经奇异值分解后按奇异值从大到小切分为 \(G = E / k\) 个连续谱块，每组路由专家共享一块并附加微小扰动以区分同组，组号满足 \(g(i) = \lceil i / k \rceil\)。组内奇异值越大则残差范数越大，再以 \(\rho = 10^{-3}\) 按范数重归一并加 \(\delta = 10^{-12}\) 防零，使初始混合专家以共享专家为主而路由只做弱修正。多样仅以路由下投影向量化后平均成对余弦距离度量而不含门控与上投影，同组专家仅差微小扰动以破对称。默认连续划分保留谱序可解释性，交错划分将有序奇异分量轮流分配至各组而数值略高，差异微小说明方法不依赖特定切分但切分构成额外设计维度。

训练执行分两阶段推进以稳住适配。前 10% 步骤冻结路由专家的门控与上投影，只更新下投影残差与路由，随后才联合优化全部路由参数与路由，默认冻结比例为 0.10 而 0.05 略优、直接联合则明显回落。目标为任务交叉熵加两项路由正则，负载均衡系数为 0.01 而路由对数几率稳定系数为 0.001，以鼓励均衡利用并稳定路由分布。数据装载时在数据集层面打乱以避免同语方向聚集，使早期批量即含多语样本而利于路由学习，并滤除长于 15 秒或分词后提示超 512 项的语音。音频统一重采样至 16 kHz，序列上限为 768，全局批量为 1024，优化用 AdamW 而峰值学习率为 2 × 10−5，线性衰减并以 0.02 比例热身，以 bf16 精度训练 1 个轮次。短暂冻结已足以让路由先对齐谱残差，避免大扰动直接冲散预训练结构。

#### 对比证据与预算外推

保持与多样的权衡有量化依据。保持以输出分布差异度量而多样以路由下投影余弦距离度量，差异以 1000 条验证子集在教师强制下相对原始致密逐词元计算而得且仅计入训练损失所含目标位置，单轮框架下复制、噪声与丢弃初始化仅得 19.64、19.59 与 18.94 分，而谱残差达 22.24 分且差异降至 0.12，远低于丢弃的 4.93。去掉常开共享专家后平均综合指标仅从 78.42 降至 78.28 而翻译分从 22.24 降至 22.03，说明增益主要来自谱残差而非共享通路。残差置于上投影最弱为 77.67 与 21.73 分，置于下投影与门控则分别达 78.42 与 22.24 分、78.74 与 22.51 分，残差系数在 0.0001 至 0.01 间均稳定，交错划分略高而默认连续划分更具谱可解释性。

更严预算与相近总量对比进一步界定边界。缩减预算对每语方向内均匀子采样以保留多语构成并固定子集，谱方法在 25% 数据平均达 75.29 与 19.69 分而完全微调致密为 72.76 与 17.94 分，25% 预算下 42 与 204 两种种子结果相近而趋势稳定，在 10% 数据仍以 72.85 与 17.99 分领先，扰动法则大幅回落至 66.22 与 13.54 分、61.35 与 9.08 分。同总量稠密对比中谱升级 3B 达 80.57 与 24.43 分而微调稠密为 76.59 与 19.95 分，未微调仅 68.07 与 13.86 分，每两层转换亦达 78.42 与 23.37 分。逐层加密与扩大专家数虽提分却显著增加计算，8 个专家激活前两个仍是质量与效率的实用平衡，任何改动均应在自身语种分布上验证稳定性。

#### 复现条件与工程取舍

复现核对上，作者代码当前可用，说明文档完整，覆盖安装、推理与微调。训练与评测数据来自公开的 CoVoST2 社区版本与 Europarl-ST，随机种子默认取 42，硬件为 8 张 80 GB 的 H800，训练 1 个轮次。目标序列由源语转写加换行加目标译文构成，评测时抽取最后一段换行后内容计算 sacreBLEU 与基于 Unbabel 的 wmt22-comet-da 综合指标。权重是否提供下载原文未披露，系统能否直接运行需以仓库实际脚本为准。工具链基于 Hugging Face 变换器库并沿用致密默认配置，写作润色借助大语言模型但研究设计与分析均由作者完成。评测仅用自动指标，未安排人工听测，也未报告置信区间，缩减数据外的主结果为单次运行。

工程选型上，若监督预算有限且目标多语需要专家分工，可优先考虑此类权重扎根的残差升级，而非直接复制或非结构扰动。默认每四层插入、8 个专家激活前两个、前 10% 步骤冻结门控与上投影是稳健起点，总参数约 1.3B 而激活约 914.60M，前馈计算约 0.793G 而致密为 0.528G，激活比约为 1.17 倍，激活参数计入非路由参数、共享专家与每词元所选前两个路由专家而不含未激活专家，前馈与路由计算按每次乘加计两次浮点运算。若追求可解释的残差视角可保留下投影，若追求分数可尝试门控位置与较小的冻结比例，但需在自身数据上复核方差与失效方向。缩减预算实验对每语方向均匀子采样以保留多语构成并固定子集，25% 预算下两次种子结果相近而趋势稳定，实际部署前建议在自身失效语种上复核而非仅看平均分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入重采样到 16 kHz ，最大序列长度为 768 ，编码器下采样后帧率与适配器输出维度原文未披露，每词元解码器前馈与路由计算为 0.793G ，对照稠密为 0.528G
- **训练与评测数据**：CoVoST2 与 Europarl-ST 英语源语音翻译，过滤后共 6,933.9 小时，其中 CoVoST2 占 6,451.9 小时，15 个方向平均每方向 430.13 小时，Europarl-ST 占 482.0 小时，评测为 CoVoST2 的 15 个英语到多语方向
- **算力与训练耗时**：8 张 80 GB 的 NVIDIA H800 ，训练 1 个轮次，全局批量为 1,024 ，精度为 bf16 ，默认随机种子为 42
- **核心超参数与配置**：AdamW ，峰值学习率为 2e-05 ，线性调度，预热比例为 0.02 ，负载均衡系数为 0.01 ，对数几率正则系数为 0.001 ，残差系数为 0.001 ，稳定常数为 1e-12 ，冻结比例默认 0.10 ，8 个路由专家选前 2 个加 1 个共享专家
- **推理速度与部署开销**：总量为 1,310.97M ，每词元激活 914.60M ，约为稠密 1.17 倍，推理与训练同为前 2 路由加共享常驻，无额外采样步数
- **开源产物与协议状态**：作者代码当前可用，说明文档完整，覆盖安装推理与微调，训练数据来自公开语料，权重下载与一键运行状态以仓库实际为准
- **附录与补充材料要点**：附录给出多样性与 KL 计算细节，缩减数据与残差位置及划分策略和冻结比例与残差系数及架构敏感性的分语言结果，参数与计算量核算及聚类感知复现细节，明确局限为范围模型与联合搜索不足

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.5/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 8.4/10 | 工程/实践 5.8/10
- 排名：前25% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2047`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2047/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2047.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2047`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：两阶段SPRI在15方向平均达78.42 COMET与22.24 BLEU，超越稠密微调2.58 BLEU与最强基线2.44 BLEU。

- 核心优势：同架构下谱残差较Copy/Noise/Drop提升约3.26 COMET与2.60 BLEU，隔离了结构化谱构造的因果增益。

- 核心优势：以完整复制共享专家为稠密锚点，仅对路由下投影分配经范数控制的分组谱残差并配合短暂冻结两阶段更新。

- 主要短板：评估仅限CoVoST2英语到15方向与Qwen3-ASR-0.6B有限预算，未覆盖其他任务领域与更大稠密检查点趋势。

- 主要短板：默认Down位置78.42 COMET略低于Gate位置78.74 COMET，默认选择出于解释性而非经验最优仍有设计空间。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
