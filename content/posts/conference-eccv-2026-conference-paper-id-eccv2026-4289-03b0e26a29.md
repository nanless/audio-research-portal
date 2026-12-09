---
title: "FedMental: Topology-Aware Federated Prototype Learning for Polymorphic Multimodal Psychiatry"
date: 2026-11-29
draft: false
description: "针对同一精神科诊断内部存在多峰表现导致粗粒度平均产生语义漂移的问题，FedMental 以服务器端无参数聚类保留类视图多模式原型并以双目标在客户端对齐， 在 Psycare 上达到 46.32% 的总体准确率，较联邦平均高 8.83 个百分点，代价是上传样本级特征子集与额外对齐超参数。"
tags: ["聚类与类别匹配", "对比学习", "联邦学习", "多模态学习", "病理语音评估"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多态症状下联邦原型为何需要保留拓扑结构"
paper_digest_original_title: "FedMental: Topology-Aware Federated Prototype Learning for Polymorphic Multimodal Psychiatry"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4289"
paper_digest_workbench_source_sha256: "8a9dcd9f49db3577f9d265aa1bc63ffa2824aff6c56a42fb873264b529ebc5ec"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4289"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5276.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "病理语音评估"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对同一精神科诊断内部存在多峰表现导致粗粒度平均产生语义漂移的问题，FedMental 以服务器端无参数聚类保留类视图多模式原型并以双目标在客户端对齐， 在 Psycare 上达到 46.32% 的总体准确率，较联邦平均高 8.83 个百分点，代价是上传样本级特征子集与额外对齐超参数。"
paper_digest_reader_sections: [{"heading":"同一诊断内部多峰表现为何让联邦平均失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"保留样本级特征再聚类的联邦闭环如何组织","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"服务器端拓扑感知原型精炼如何发现潜在模式","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"客户端双目标如何兼顾本视图稳定与跨视图泛化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三套基准上的准确率增益在何种统计口径下成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"双目标消融与特征可视化能否支撑拓扑归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复用多模式原型思路需要守住哪些边界","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["School of Computer Science, Wuhan University, Wuhan, China"],"name":"Haoyu Li"},{"affiliations":["School of Computer Science, Wuhan University, Wuhan, China"],"name":"He Li"},{"affiliations":["Nanyang Technological University, Singapore"],"name":"Wenke Huang"},{"affiliations":["School of Computer Science, Wuhan University, Wuhan, China"],"name":"Yujing Rao"},{"affiliations":["Renmin Hospital of Wuhan University, Wuhan, China"],"name":"Xiaofen Zong"},{"affiliations":["School of Computer Science, Wuhan University, Wuhan, China","Taikang Center for Life and Medical Sciences, Wuhan University, Wuhan, China"],"name":"Mang Ye"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"7870a27c7e9cce8f262b6c17789b9967311a2e3e82a7f77b2e919691ecd1f9c4","url":"/audio-research-portal/client/papers/2026-11-29/conference-03b0e26a298c41f8ba3cf741/citation.bib"},"citation.json":{"sha256":"d8340918fff15954efd6ae0d2af20bdf40af16c4b1e97fe356704d7dc5292e9d","url":"/audio-research-portal/client/papers/2026-11-29/conference-03b0e26a298c41f8ba3cf741/citation.json"},"citation.ris":{"sha256":"a82d8104a2c3d5dec82cfeb5aa27076be787ae876df088425d7221ddb2101d5d","url":"/audio-research-portal/client/papers/2026-11-29/conference-03b0e26a298c41f8ba3cf741/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d1cbb6033332aae91f9a3629fbb9180e49f0bd7c94d153d5d806d8b75c6f4805","url":"/audio-research-portal/client/papers/2026-11-29/conference-03b0e26a298c41f8ba3cf741/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4289"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4289"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5276.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c226867c317181cdaac61f74f5e137250ec3642862c2b508c8fdc5be65582e97"
paper_digest_api_reader_plan_sha256: "13dd223ffc8e1515de475b034d1647fa461be649f4a9d0d9c15e1dc79ec01f95"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e91a5f689cb974284d5a13bb73397e1e45722beda3249543afcb090f1953d7d1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5f6745dd08dd1e18288fdbd69312cf9586f4c834e7cfaee91f35e7b2ba4ccca2"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "343038551d0ecff1228e878265318ade210fc60204bf70291c84b8cc98f8fcf3"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.clustering","label":"聚类与类别匹配"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.federated","label":"联邦学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.pathological-speech","label":"病理语音评估"}]
paper_digest_primary_method: "联邦学习"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 多态症状下联邦原型为何需要保留拓扑结构

> 英文题目：*FedMental: Topology-Aware Federated Prototype Learning for Polymorphic Multimodal Psychiatry*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4289`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4289) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5276.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[病理语音评估](/audio-research-portal/papers/?concept=task.pathological-speech)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[联邦学习](/audio-research-portal/papers/?concept=method.federated)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.2/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Haoyu Li：School of Computer Science, Wuhan University, Wuhan, China
- He Li：School of Computer Science, Wuhan University, Wuhan, China
- Wenke Huang：Nanyang Technological University, Singapore
- Yujing Rao：School of Computer Science, Wuhan University, Wuhan, China
- Xiaofen Zong：Renmin Hospital of Wuhan University, Wuhan, China
- Mang Ye：School of Computer Science, Wuhan University, Wuhan, China；Taikang Center for Life and Medical Sciences, Wuhan University, Wuhan, China

## 📌 核心摘要

**问题与瓶颈：** 精神科诊断正从主观量表观察转向基于音频、视觉和文本信号的多模态客观评估，而联邦学习 (Federated Learning, FL) 被视为多中心协作且不集中敏感患者数据的自然框架。本文将视图定义为传感模态与医院采集协议的组合，输入为各中心问诊片段的多视图序列，输出为健康对照与双相 I 型、双相 II 型、重度抑郁和精神分裂症等类别标签。现有原型联邦方法隐含单峰高斯假设，把同一类别内不同表现亚型的特征取平均，形成语义混杂的嵌合原型，例如把激越与迟滞等冲突信号中和，从而导致梯度冲突与表征坍缩。这一失效在精神科多中心数据中尤为严重，因为同一诊断内部存在多峰流形结构，而粗粒度平均在客户端均值阶段就已抹去中心内部的拓扑多样性。

**核心思路与方法架构：** 与最接近的 FPL 先在客户端取均值再聚类不同，FedMental 保留按类别与视图分组的亚采样样本级嵌入再到服务端做无参数聚类，同时保留客户端本地模型更新与服务端加权平均的基本联邦流程。沿一条三视图问诊样本追踪，共享的多分支特征提取器将音频、视觉和文本分别映射为视图表示 \(z^{(v)} \in \mathbb{R}^{d}\)，分类器给出类别概率，交叉熵损失维持任务监督。在每轮本地训练后，客户端以保留率 \(\gamma\) 随机亚采样高层嵌入并与模型参数一同上传，服务端按类别与视图汇成全局池，再用无参数 FINCH 按余弦相似度自适应划分簇并取簇内均值形成多模态原型库。客户端以视图内模式对齐 (Intra-View Mode Alignment, IVMA) 按温度 \(\tau_{agg}\) 计算软分配权重并构造混合原型锚定本地特征，同时以跨视图语义对比 (Cross-View Semantic Contrast, CVSC) 按温度 \(\tau_{cross}\) 用 InfoNCE 目标拉近同类跨视图原型并排斥异类原型，总目标为交叉熵与两项对齐损失的加权和。整个过程为离线多轮联邦优化，本地参数持续更新而全局原型库每轮重建，通信代价由嵌入保留率与模型参数量共同决定。

**关键实验与核心代价：** 在真实多中心 Psycare 基准上，FedMental 总体准确率为 46.32%，高于 FedAvg 的 37.49%，论文报告的绝对增量为 8.83 个百分点，且在健康对照、双相 II 型、重度抑郁和精神分裂症四个类别上均高于表中其余基线，仅在双相 I 型上低于 FPL 与 FedPLVM。在补充视觉基准上，Digits 平均准确率为 83.61%，高于 FedAvg 的 79.20%，论文报告增量为 4.41 个百分点，Office-Caltech 平均准确率为 66.32%，高于 FedAvg 的 54.90%，论文报告增量为 11.42 个百分点，同时高于原型基线 FedPLVM 的 59.33%。消融显示仅引入 IVMA 或仅引入 CVSC 均能高于基础配置，而两者结合在 Office-Caltech 上达到 66.32%，在 Psycare 上达到 46.32%，为三组评测中的最高值。代价方面，上传样本级嵌入增加了常规参数聚合之外的通信开销，亚采样用于控制该开销但具体保留率未在主文披露，超参数敏感性分析给出 \(\lambda_{1}\) 在 10.0 至 12.0 附近最优等区间结论，t-SNE 仅作定性诊断而定量拓扑指标与隐私泄露诊断均推迟至补充材料，主文未提供人工听测或延迟吞吐实测，本任务为分类准确率评测而不涉及语音质量主客观对比。

**适用边界与深读导览：** 上述结论成立前提为已评测的异构划分，即 Psycare 的 7 个客户端非重叠视图组合、Digits 的 20 个客户端按 4 个域分配以及 Office-Caltech 的 10 个客户端按 4 个域分配，未覆盖未见医院或未见视图的泛化、形式化隐私保证与端侧部署约束。论文明确将亚采样视为通信控制而非形式化隐私保证，且未主张临床诊断效力，补充视觉实验仅用于支撑拓扑保持聚合的一致性而非证明精神科特异性。欲深究 FINCH 聚类与双目标损失的公式含义可查阅方法概述和架构，欲核对分域细分与消融数值可查阅实验结果，欲复现训练配置与缺失项可查阅细节详述与局限与问题。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一诊断内部多峰表现为何让联邦平均失效

精神科诊断长期依赖标准化量表与医生主观观察，容易受到回忆偏倚与评分者差异的影响。近年研究希望用访谈中的语音语义、声学韵律与面部表情等客观信号作为互补生物标志物，但在心理健康数据上集中建模受到严格隐私法规限制。联邦学习因此成为多中心协作的自然选择，原始问诊记录保留在本地，只交换模型或中间表示。

本文把视图定义为感觉通道与采集协议的组合，既包括音频、视频与文本模态，也包括不同医院的采集域。难点在于精神障碍具有多态性，同一诊断下可能出现差异很大的症状簇，例如重度抑郁既可表现为激越焦虑，也可表现为迟滞忧郁。在高维特征空间中，这对应一个类别自然分裂为多个不连通的潜在语义模式，形成类内多峰拓扑，而非紧凑单峰分布。

为看清这种多峰假设与单质心假设的冲突，请沿左右两幅特征空间示意图对比阅读。左侧把蓝色、粉色与橙色三团特征点用箭头汇聚到中心单个星形，下方配红色叉号与语义漂移字样。右侧在原来三团位置各保留蓝、红、黄星形，下方配绿色对号与语义对齐字样，周围表情符号暗示不同临床表现。

[![原论文 Figure 1：Topology-Awareness vs. Coarse Aggregation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/489efbf111cc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/489efbf111cc/figure-1.png)

*论文图 1：粗粒度平均与拓扑感知保留的对比：单星形嵌合体与多星形模式的语义差异（原论文 Figure 1）。*

该对比的含义是粗粒度平均在数学上把临床冲突信号中和了，例如把激越与迟滞平均成谁都不像的嵌合原型，迫使本地模型收到矛盾梯度并模糊决策边界。拓扑感知做法则为每个类别保留一组模式原型，使对齐可以发生在具体表现层面。原文强调这种漂移在多中心精神科中尤其有害，因为细粒度行为差异正是鉴别诊断的关键依据。

### 保留样本级特征再聚类的联邦闭环如何组织

与最近的原型联邦基线相比，本文的实质增量不在分类器本身，而在原型构造时机。传统做法先在客户端内对同类特征求均值，再把客户端均值上传到服务器聚类或平均，这会在到达服务器之前抹掉同一中心内部的多样性。FedMental 改为在本地训练末轮保留子采样的样本级嵌入，按类别与视图分组上传，服务器再对全局特征池做无参数聚类，从而同时保留中心之间与中心内部的多峰结构。

一条完整的通信轮可以按顺序理解。客户端用视图专用编码器从本地问诊或图像样本抽取表示，经分类器计算任务损失，同时接受两个对齐损失约束。本地多轮更新结束后，客户端上传模型参数与按类别视图组织的特征子集。服务器把来自各客户端的同对特征合并成池，发现潜在模式后计算簇质心建库，再把原型库下发给客户端，并按数据量加权平均模型参数得到新一轮全局模型。

阅读总体框架图时建议先看左侧客户端堆叠，再顺中间上传箭头看右侧服务器。左侧上方是样本经特征提取器到分类器的主路径，下方左右分别是视图内模式对齐与跨视图语义对比两个模块。右侧从全局特征池经蓝色聚类箭头变为星形原型库，底部图例区分颜色类别、形状视图与星形原型。

[![原论文 Figure 2：The overall framework of FedMental. Left (Client): Each client extracts view-specific features and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/489efbf111cc/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/489efbf111cc/figure-2.png)

*论文图 2：客户端三目标优化与服务器聚类建库构成的联邦闭环流程（原论文 Figure 2）。*

像素细节支持上述数据流解读。左侧对齐模块用虚线表示样本与多个星形的软关联，对比模块用拉与推箭头表示同类异视图靠近、异类远离。右侧横轴为类别，纵轴为视图，圆点表示汇聚的样本特征，星形表示聚类后的模式原型，圆形放大图显示簇内点围绕质心。原文未披露特征维度与每轮本地更新步数，也未给出音频采样率与帧率，因此无法还原 1 秒样本的具体张量形状，只能确认分组键是类别与视图二元组。

### 服务器端拓扑感知原型精炼如何发现潜在模式

本地特征收集发生在最后一轮本地训练之后。客户端对每个样本抽取各视图嵌入，再按真实标签与所属视图分组，只随机保留比例为伽马的子集以控制通信量。原文明确把子采样视为通信控制手段，而非形式化隐私保证，并说明特征级泄漏诊断放在补充材料。这种设计保留了簇结构所需的样本分布信息，避免过早用客户端均值压缩掉峰与峰之间的空隙，也为后续发现中心内部多峰留下可能。

服务器收到各客户端子集后，按类别与视图二元组拼成全局池。由于服务器看不到原始数据，无法预先指定聚类数，本文采用基于余弦相似的无参数层次聚类方法，根据一阶近邻关系自适应划分出数量为该对特有的簇。随后对每个簇内特征求算术平均，得到该类别视图下的潜在模式原型集合，存入全局原型库。簇内平均此时只发生在已发现的模式内部，因而能平滑离群点而不混合不同症状亚型。

从直觉上看，若类内特征服从混合分布，全局单均值可能落在模式之间的空白区域，不代表任何真实亚型。延迟质心形成顺序是关键，先做拓扑发现再做簇内平均，平均操作就不会跨越模式边界。原文还指出轮间簇数与原型漂移的稳定性分析在补充材料，主文只强调该机制无需对亚型数量做刚性先验假设。以重度抑郁为例，激越与迟滞本是临床冲突表现，粗均值会将其对冲为无意义的嵌合体，而多模式保留则维持流形结构。

该模块的工程含义是原型数量随数据自适应变化，而非每类固定一个向量。类别视图对的池越大，发现的模式可能越多，通信与存储代价也随之上升。视图在这里兼指听觉、视觉、文本等传感输入与不同医院采集协议，客户端与服务器共享视图专用编码器与分类器。客户端上传子采样特征集合的同时上传模型参数，服务器完成聚类建库后还做模型加权平均，从而形成精炼与对齐交替的闭环。原文未给出保留比例与典型簇数的具体分布，复现时需要自行记录每轮每对的簇数变化，才能判断原型库是否稳定收敛。

### 客户端双目标如何兼顾本视图稳定与跨视图泛化

本文把视图理解为传感模态与医院采集协议的组合，同一诊断在不同视图下可呈现多峰分布。若直接跨视图平均，激越与迟滞等冲突信号会被中和成模糊质心。视图内对齐只在同类同视图原型内做软分配，守住本视图流形。跨视图对比则以同类异视图原型为正集、异类全视图原型为负集，逼迫模型越过风格边界提炼类别本质。两者分别承担稳定与泛化，不可互相替代。

#### 视图内锚定与跨视图对比的分工

视图内模式对齐负责稳定本地训练。同一类别视图下可能有多个模式原型，若随机指定一个作为锚点会扭曲局部流形。本文对每个本地特征计算它与同类同视图全部模式原型的余弦相似度，再经温度系数调制的归一化指数得到软分配权重。加权混合后的原型作为该样本的动态锚点，最小化两者余弦距离可以把特征固定在其固有模式附近。温度越小分配越尖锐，越大则越接近平均，从而在稳定与包容之间调节。

跨视图语义对比负责桥接视图鸿沟。对当前特征，正样本集定义为同类别但来自不同视图的全部模式原型，负样本集定义为不同类别在所有视图上的原型。基于归一化指数的对比目标鼓励特征与正原型相似，同时排斥负原型，从而提炼跨风格与跨中心的类别本质并扩大类间间隔。该目标的温度系数控制排斥强度，过小容易梯度不稳，过大则对比信号过于平滑，需要在两者之间取舍。

#### 总目标与闭环执行的衔接

本地总目标是任务交叉熵、视图内对齐与跨视图对比的加权和，两个权重分别控制稳定项与泛化项的相对强度。梯度同时流向共享的视图专用编码器与分类器，原文未说明冻结任何模块，可理解为客户端全量更新。服务器端不做梯度优化，只做聚类建库与模型加权平均，形成精炼与对齐交替的闭环。每一轮通信先下发全局模型与原型库，再回收本地更新与子采样特征，顺序不可颠倒。

在进入对齐之前，客户端在最后本地轮次抽取各视图嵌入，并按类别视图分组做比例为 \( \gamma \) 的随机子采样后上传。服务端按类别视图对汇成全局池，以无参数聚类发现多峰结构并取簇内均值作为模式原型。这种先发现拓扑再在簇内平均的顺序，避免了跨模式平均造成的语义稀释，也让簇内平均顺带抑制离群点。全局模型仍按样本量加权平均，建库与对齐逐轮交替形成闭环。

超参数敏感性分析为上述分工提供了依据。在 3 套基准上，第一项权重 \( \lambda_{1} \) 增大时分类准确率持续提升，并在 \( \lambda_{1} \) 取 10.0 到 12.0 时达到峰值，说明较强的拓扑锚定有助于抵抗中心偏移。第二项权重 \( \lambda_{2} \) 呈先升后降趋势，在取 2.0 到 5.0 的中等值时能提取视图不变语义而不抹平视图特有流形。两个温度系数同样敏感，视图内温度在取 0.01 到 0.1 时平衡尖锐分配与粗平均，跨视图温度在取 0.4 到 0.6 时避免表征坍缩与梯度不稳。具体最优区间依据 3 套基准得出，换到新的中心与视图组合时仍需重新校准。

### 三套基准上的准确率增益在何种统计口径下成立

公平性前提需要先交代清楚。视觉基准使用 ResNet-10 并沿用已有划分，Digits 共 20 个客户端，Office-Caltech 共 10 个客户端且按域分配数量不等。Psycare 设计多分支特征提取器以对齐三视图，模拟 7 个客户端，包含 3 个单视图、3 个双视图与 1 个三视图组合。所有实验通信轮为 100，批大小为 64，动量为 0.9，权重衰减为 10 的负 5 次方，视觉学习率为 0.01，Psycare 学习率为 0.001。报告口径为最后 5 个通信轮的平均准确率在 3 次独立运行上的均值，Psycare 额外采用 5 折交叉验证。

主结果显示总体准确率全面领先。Psycare 总体准确率为 46.32%，比联邦平均高 8.83 个百分点。Digits 总体为 83.61%，高 4.41 个百分点。Office-Caltech 总体为 66.32%，高 11.42 个百分点，且比原型基线高约 7 个百分点。分域看，Digits 4 个域分别达到 97.00%、94.72%、92.32% 与 50.41%。Psycare 按类别看，健康对照与抑郁等类别提升明显，但双相 1 型为 28.19%，低于部分基线的 30% 以上水平，说明并非每个细分类别都最优。

阅读准确率曲线时请注意三幅子图的纵轴范围不同。横轴均为 0 到 100 通信轮，纵轴为准确率百分比，红色曲线代表本文方法。左侧精神科子图红色曲线在 40 轮后明显拉开差距并稳定在 46.32% 附近，其余曲线缠绕在 35% 到 38% 之间。中间与右侧视觉子图红色曲线同样居顶，但早期差距较小，后期才逐步稳定。

[![原论文 Figure 3：Testing accuracy curves across communication rounds.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/489efbf111cc/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/489efbf111cc/figure-3.png)

*论文图 3：三套基准上测试准确率随通信轮变化的曲线，红色曲线为本文方法（原论文 Figure 3）。*

像素核对支持收敛更快且更稳定的判断，但也限定了结论边界。精神科基准上红色曲线抖动仍然可见，只是均值高出约 8 到 10 个百分点。视觉基准上多条基线在后期互相交织，红色曲线的领先幅度小于精神科。原文未报告标准差与置信区间，也未提供人工听测或临床可用性评价，因此增益只在所给平均准确率口径下成立，不能直接等同于临床部署效果。

### 双目标消融与特征可视化能否支撑拓扑归因

消融设计以无两个模块的极简基线为起点，分别单独加入视图内对齐或跨视图对比，再组合两者。Digits 基线总体为 79.20%，Office-Caltech 基线为 54.90%，Psycare 基线为 37.49%。单独加入任一模块均带来 1 到 4 个百分点的提升，双模块组合在 3 套基准上达到最高，Office-Caltech 达到 66.32%，Psycare 达到 46.32%，显示两者具有协同而非简单叠加关系。

超参数分析进一步刻画权衡。视图内权重在 10.0 到 12.0 附近达到峰值，说明较强的拓扑锚定有助于稳定本地更新。跨视图权重呈倒 U 形，中等区间在 2.0 到 5.0 表现较好，过大可能过度平滑视图特有流形。分配温度在 0.01 到 0.1 之间平衡软分配与粗平均，对比温度在 0.4 到 0.6 之间避免坍缩与梯度不稳。这些区间来自 3 条曲线的峰值位置，不宜视为普适常数。

理解可视化之前需要明确其定性属性。下面四幅散点分别展示本文方法与对比方法在干净手写域与噪声街景域的嵌入分布，颜色代表数字类别。建议先对比同一域下左右两幅的中心混杂程度，再对比同一方法下两个域的紧致性变化，不要只看外圈轮廓是否好看。

[![原论文 Figure 4：t-SNE visualization of the learned feature topologies.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/489efbf111cc/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/489efbf111cc/figure-4.png)

*论文图 4：本文方法与对比方法在两个手写数字域上的特征分布可视化（原论文 Figure 4）。*

像素层面左侧两幅的点团更紧致且呈放射状，中心区域混入异色点的现象较少。右侧对比方法在干净域已出现类间交叠，在噪声域中心几乎连成一片，决策边界明显模糊。即使在噪声更大的街景域，本文方法仍保持各类各有主体团块。原文也承认该图只是定性诊断，类内紧致性、类间分离度与跨视图对齐的定量指标放在补充材料，主文不能仅凭可视化证明拓扑被完全保留。

### 复用多模式原型思路需要守住哪些边界

该方法的隐含假设是每个类别视图对的特征池足够大且可聚类，余弦相似能反映症状或风格差异，视图标签已知且分组正确。若某中心样本极少或某类别高度稀疏，聚类可能产生不稳定小簇，原型库反而引入噪声。无参数聚类免去了预设簇数，但对相似度度量与离群点依然敏感，不能保证发现的簇与临床亚型一一对应，仍需结合临床先验加以判读。

#### 执行过程与比较口径

执行过程有明确配置。视觉基准采用 10 层残差网络提取特征并沿用已有划分，数字基准共 20 个客户端，办公物品基准共 10 个客户端。精神科采用多分支对齐音频视觉文本三视图，并模拟 7 个客户端，包含 3 个单视图、 3 个双视图与 1 个三视图。通信轮数为 100 轮且批量大小为 64 个样本，优化器动量为 0.9 且权重衰减为 \( 10^{-5} \) 。视觉学习率为 0.01 而精神科学习率为 0.001 ，报告取最后 5 轮均值并跨 3 次独立运行，精神科另做 5 折交叉验证。

比较口径需要分清。对比覆盖标准正则对比与原型 3 类共 10 种方法，视觉基准的平均准确率指跨域平均，精神科表格的平均准确率指每类平均准确率。精神科整体准确率为 46.32% 且较联邦平均方法提升 8.83 个百分点，数字基准为 83.61% 且提升 4.41 个百分点，办公物品基准为 66.32% 且提升 11.42 个百分点。特征可视化只是定性诊断，类内紧凑性、类间分离性与跨视图对齐的定量指标，以及通信代价、隐私泄漏、聚类稳定性与客户端扩展性分析，均在补充材料中展开，主文未给出推理延迟与显存占用。

#### 隐含假设与复现边界

未验证的部署条件较多。隐私方面只做了子采样与高层嵌入上传，没有形式化保证，补充材料才有泄漏诊断。效率方面主文未披露通信量、运行时间、显存与推理延迟，视觉与精神科数据的模态缺失、设备异构与长期漂移也未评估。精神科总体准确率为 46.32%，仍低于一半，双相亚型与精神分裂症等类别数值偏低，距离可直接临床筛查还有明显差距。

复现需要区分三件事。模型实现细节主文较完整，但代码与权重本次没有可验证的公开记录，不能写成已开源。数据方面精神科基准引用了公开仓储版本，但本次未确认可达状态与许可限制，视觉基准划分沿用已有协议但随机种子与折划分细节不足。复现时应固定三次独立运行的种子，记录最后 5 轮均值与五折划分，并保存每轮簇数与原型漂移以核对稳定性。主文给出通信轮数为 100，批量大小为 64，采用随机梯度下降且动量为 0.9，视觉学习率与精神科学习率分别为 0.01 与 0.001。

工程选型上，若类别内部确实存在多峰且中心内也混杂多种表现，保留多模式原型比单质心更值得尝试。若数据只是标签偏斜或域偏移，而类内结构接近单峰，传统正则或聚类联邦方法可能更轻量。对多模态研究者而言，可把同一诊断的多韵律与多说话风格类比为多峰来源，但在引入临床数据前须优先满足伦理审查与数据合规，不能把准确率提升直接解读为诊断能力。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露 Psycare 音频采样率、帧长步长、码率与前后文延迟，视觉基准亦未给出音频信号规格。
- **训练与评测数据**：Psycare 真实多中心多视图精神科问答片段，含音频视觉文本三视图对齐序列，设 7 个客户端；Digits 含 4 个域 10 类共 20 个客户端；Office-Caltech 含 4 个域共 10 个客户端。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，仅说明武汉大学超算中心支持数值计算，通信轮设为 100。
- **核心超参数与配置**：批大小为 64，随机梯度下降动量为 0.9，权重衰减为 10 的负 5 次方，视觉任务学习率为 0.01，Psycare 学习率为 0.001，视觉骨干为 ResNet-10。
- **推理速度与部署开销**：原文未披露延迟、实时率、吞吐与显存，主文仅报告准确率，通信与运行开销推迟到补充材料。
- **开源产物与协议状态**：本次未发现经可用性验证的作者代码权重数据资源，不可视为已公开，数据集引用指向 Harvard Dataverse 的 Psycare 第三版但本次未确认可达状态。
- **附录与补充材料要点**：原文说明隐私泄漏诊断、通信运行代价、聚类轮间稳定性、客户端可扩展性与拓扑定量指标均在补充材料，正文未给出完整数值。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.2/10 | 技术严谨 6.7/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4289`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4289) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5276.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：与FPL先在客户端取均值再聚类不同，保留按类别视图分组的亚采样样本级嵌入再做服务端无参数FINCH聚类，完整保留中心内部拓扑多样性。

- 核心优势：在Psycare总体46.32%及Digits83.61%、Office-Caltech66.32%上同时超越FedAvg与FedPLVM等强原型基线，并含IVMA与CVSC四行直接消融验证协同必要性。

- 主要短板：主文未报告置信区间与显著性检验，t-SNE仅作定性诊断而定量拓扑指标与隐私泄露诊断均推迟至补充材料。

- 主要短板：主文未披露嵌入保留率γ与损失权重温度的确切取值及本地轮数T、特征维度d与预处理硬件时长等关键复现配置。

- 主要短板：样本级嵌入上传带来额外通信开销但主文未量化，且全过程为离线联邦优化而无延迟吞吐RTF与端侧部署实测。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
