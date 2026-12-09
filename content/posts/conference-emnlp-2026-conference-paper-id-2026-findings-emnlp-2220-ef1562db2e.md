---
title: "Modality Disentangled Learning for Incomplete Multimodal Emotion Recognition: A Primitive Memory Distillation Perspective"
date: 2026-12-04
draft: false
description: "针对缺失模态下共享语义可推断而特有细节难恢复的混杂问题，PriMD 以解耦、离散原语记忆与动态检索蒸馏实现约束补偿，在四分类 IEMOCAP 平均 77.43% 加权准确率上超出 HARDY-MER 1.87 个百分点，代价是推理延迟增加 8.1% 且依赖全模态教师。"
tags: ["知识蒸馏", "检索增强", "向量量化", "多模态情感极性分析"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "原语记忆如何约束补偿缺失模态的特有信息"
paper_digest_original_title: "Modality Disentangled Learning for Incomplete Multimodal Emotion Recognition: A Primitive Memory Distillation Perspective"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2220"
paper_digest_workbench_source_sha256: "8fea1da27e8cce74ab9cc4440c3aaac100d50385ac0d5eee033373947e848959"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2220/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2220.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对缺失模态下共享语义可推断而特有细节难恢复的混杂问题，PriMD 以解耦、离散原语记忆与动态检索蒸馏实现约束补偿，在四分类 IEMOCAP 平均 77.43% 加权准确率上超出 HARDY-MER 1.87 个百分点，代价是推理延迟增加 8.1% 且依赖全模态教师。"
paper_digest_reader_sections: [{"heading":"缺失模态下共享可推断与特有难恢复的矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"教师解耦建库与学生检索补偿的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享特有解耦与离散原语记忆的构建逻辑","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"动态检索补偿与两阶段蒸馏优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多数据集缺失组合下的平均精度与稳定性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"解耦有效性与补偿方式的归因分析","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"全模态依赖、时变缺失缺口与复现选型","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Jiangsu University"],"name":"Jiaqi Zhang"},{"affiliations":["Jiangsu University"],"name":"Zheng Pang"},{"affiliations":["Jiangsu University"],"name":"Mengting Li"},{"affiliations":["Griffith University"],"name":"Yiqi Wang"},{"affiliations":["National University of Singapore"],"name":"Guangyuan Dong"},{"affiliations":["University of New South Wales"],"name":"Chao Xue"},{"affiliations":["Fujian University of Technology"],"name":"Yusen Wu"},{"affiliations":["Xi’an Jiaotong-Liverpool University"],"name":"Zihao Li"},{"affiliations":["German Research Center for Artificial Intelligence"],"name":"Huy Phan"},{"affiliations":["Tsinghua University"],"name":"Sicheng Zhao"},{"affiliations":["Technical University of Munich","Imperial College London"],"name":"Björn Schuller"},{"affiliations":["Technical University of Munich","Queen Mary University of London"],"name":"Jiachen Luo"}]
paper_digest_abstract_sha256: "a724722949b21b027c3be20a88a5a822f7408b33212cbea7e2874b0a70478d63"
paper_digest_sidecars: {"citation.bib":{"sha256":"670798690cf8e1b3f361ea4f7118a211836ec466065f7f2f5306fd8e6242270c","url":"/audio-research-portal/client/papers/2026-12-04/conference-ef1562db2ea13c6398ff63be/citation.bib"},"citation.json":{"sha256":"16fc3a727b2417299f7c612b209323ed7f645f4f0520d9b83fe3a5220f3d2ee8","url":"/audio-research-portal/client/papers/2026-12-04/conference-ef1562db2ea13c6398ff63be/citation.json"},"citation.ris":{"sha256":"45aac4623a8b135be0e880c694987d2e6935670e32206141b6a099788dbc13c9","url":"/audio-research-portal/client/papers/2026-12-04/conference-ef1562db2ea13c6398ff63be/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d734dbfec928fe63cffe55a11b01988ec66432517d2d338a42e5431e7531ea7b","url":"/audio-research-portal/client/papers/2026-12-04/conference-ef1562db2ea13c6398ff63be/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2220"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2220"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2220"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2220/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2220.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4025385871204fb7509bc8f6f09256b9084c9c5b6146ac213176b481873e59fc"
paper_digest_api_reader_plan_sha256: "c30df944c0df73fb74b2e1570105deba99728f8690a2b17fe689a00bbf1bd26e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "72a963348a88e70d21d78921dca13dd355e2e0af8b146e60b7b5390a5ab841c7"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fd23882e1dcaa9762975e628a472cc05bbc00284d675182b17bf04f2870efca2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2625ea91b900b5675f129b0ca671cfbc6c34eab466dfb002b51a581657028f18"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "80b2269b63270105f47f6bbdbb46c15d40bf597046193ecc990a6beb0f336427"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"method","id":"method.vector-quantization","label":"向量量化"},{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "03886c9e00332f7fa12f445d29a53980645d0c2f03b8b9b2aa8a41d6b56d44fe"
paper_digest_publication_view_derivation_sha256: "1f785245918c1f2254098b97d00a2032b64ffb1152de95c232adf4c6fb721d7a"
paper_digest_publication_view_article_sha256: "ac5981b36202de906956f35a019e2791fa9ff7b322cafd1f8230d72dc2b07522"
---

# 📄 原语记忆如何约束补偿缺失模态的特有信息

> 英文题目：*Modality Disentangled Learning for Incomplete Multimodal Emotion Recognition: A Primitive Memory Distillation Perspective*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2220`
> DOI：`10.18653/v1/2026.findings-emnlp.2220`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2220/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2220.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jiaqi Zhang：Jiangsu University
- Zheng Pang：Jiangsu University
- Mengting Li：Jiangsu University
- Yiqi Wang：Griffith University
- Guangyuan Dong：National University of Singapore
- Chao Xue：University of New South Wales
- Yusen Wu：Fujian University of Technology
- Zihao Li：Xi’an Jiaotong-Liverpool University
- Huy Phan：German Research Center for Artificial Intelligence
- Sicheng Zhao：Tsinghua University
- Björn Schuller：Technical University of Munich；Imperial College London
- Jiachen Luo：Technical University of Munich；Queen Mary University of London

## 📌 核心摘要

**问题与瓶颈：** 多模态情绪识别需融合文本 、 声学和视觉信号以判断情绪状态，现实中常因隐私约束 、 传感器故障或输入质量下降出现模态缺失，导致预测不稳定。现有补全 、 表征对齐与蒸馏方法多将缺失模态视为整体进行生成 、 对齐或迁移，把可从其他模态可靠推断的跨模态共享语义与难以推断的模态特有细节混在一起处理，引入不可靠特征并放大表征偏移。

**核心思路与方法架构：** 与整体式缺失模态生成或直接对齐的最接近基线相比，PriMD 的实质增量是将模态内信息按可恢复性拆分，对共享语义做估计，对特有信息做离散约束补偿，而非整体回归连续特征。沿一条样本追踪，全模态教师先由完整输入 Xm 经编码器得到 Hm ，再经两路投影得到共享语义 Sm 与特有表示 Pm ，以模态间 L2 对齐与再生核希尔伯特空间中的希尔伯特 - 施密特独立性准则解耦，拼接后经分类器输出教师对数几率 ZT 。DPMC 将 Pm 量化至最近的可学习语义基元，构成模态特有记忆库 Vm ，教师训练后冻结记忆库与教师参数。缺失时学生融合可用模态共享语义 SO 作为查询，以注意力计算与记忆库的相关度，用多层感知机预测并以 Gumbel 分布采样检索数量，加权聚合前 r 个基元得到补偿表示，与可用模态表示拼接后输出学生对数几率 ZS ，再以软标签蒸馏对齐教师。两阶段分别优化教师与学生，学生侧以非线性检索代价抑制无节制取多。

**关键实验与核心代价：** 在 IEMOCAP 四分类平均值上，PriMD 的 WA 为 77.43% ，高于次优 HARDY-MER 的 75.56% ，UA 为 77.28% ，高于次优的 75.42% ；六分类平均值上 WA 为 58.13% ，高于次优的 56.71% ，UA 为 54.62% ，高于次优的 52.65% ；CMU-MOSEI 平均值上 ACC 为 79.81% ，高于次优的 79.56% ，F1 为 79.57% ，高于次优的 78.88% 。上述均为跨 6 种缺失组合的平均值，而非所有单列最优，单列中如 MOSEI 某缺失组合 PriMD 的 ACC 为 74.61% ，低于 HARDY-MER 的 74.82% 。模内缺失曲线显示多数缺失率下 PriMD 保持较高 F1 与较低 MAE ，但原文未给出曲线具体数值。消融中去掉动态检索增强蒸馏后平均 WA 回落至 72.31% ，UA 回落至 72.10% ，为最大退化。效率上 PriMD 参数为 2.34M ，低于 HARDY-MER 的 11.52M ，训练耗时为 44.205 s ，低于对照的 90.981 s ，峰值显存为 327.4 MiB ，低于对照的 1839.4 MiB ，推理时延为 29.013 ms ，高于对照的 26.829 ms 。

**适用边界与深读导览：** 结论依赖全模态教师与足量全模态训练样本学习基元覆盖，在样本稀缺 、 有偏或采集成本高时特有信息覆盖可能不足；实验采用样本级固定缺失掩码模拟模态间与模内缺失，尚未建模随时间变化的在线缺失与质量渐变。原文给出代码仓库与项目主页链接但本次检查返回 404 处于不可用状态未能确认公开可用性，如恢复可用可对照检索权重与消融现象复核。需深究解耦损失 、 量化承诺约束 、 动态检索与代价设计可查阅下文方法概述和架构及实验结果中消融与可视化分析。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/JiaqiZhang-Sengoku/PriMD> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 缺失模态下共享可推断与特有难恢复的矛盾

多模态情绪识别需要联合文本、声学与视觉 3 种信号来判断情绪状态，输入集合记为 Ω = {t, a, v} 。实际中隐私约束、传感器故障与低质量输入常导致部分模态缺失，仅有子集 O 可用，缺失子集记为 M ，二者不交并为全集。为表示缺失组合，模型使用模态掩码 c = [ct, ca, cv] ，取 1 表示可用而取 0 表示缺失。

IEMOCAP 四分类含 5,531 条话语而六分类含 7,433 条话语，CMU-MOSI 含 2,199 个片段而 CMU-MOSEI 含 22,856 个片段，缺失下的稳定预测是核心难题。下面示意图对比不完整输入、整体式补偿的混杂表征与解耦约束补偿的清晰路径，可重点观察三排表情个数与符号混合程度。

[![原论文 Figure 1：(a) Real-world inputs may suffer from partial modality missingness, leading to uncertain…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/63cf85fcc79b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/63cf85fcc79b/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：缺失输入的不确定性、整体式补偿的混杂与解耦约束补偿的稳健预测对照（原论文 Figure 1）。*

上排显示文本与声学可用而视频缺失时，识别器面对高兴、中性、悲伤与愤怒 4 种表情难以抉择。中排将文本与声学做整体对齐、蒸馏与补全，星形特有细节与圆形共享语义混杂在同一椭圆中，预测仍在悲伤与愤怒间摇摆。下排先分离共享语义与特有信息再用冻结的原语记忆库约束补偿缺失细节，预测收敛为单一愤怒并打勾确认。

已有 3 类路线各有物理与统计瓶颈。补全类直接回归连续特征当缺失细节无法从可用模态推断时会引入不可靠生成。表征类用一致性约束拉齐不同缺失组合容易压制模态特有信息。蒸馏类用全模态教师指导缺失学生却不区分可推断的共享语义与不确定的特有细节，整体迁移带来表征模糊与预测不稳。

### 教师解耦建库与学生检索补偿的总体流程

PriMD 采用教师与学生两阶段框架，包含共享与特有语义解耦、离散原语记忆构建与动态检索增强蒸馏 3 个模块。以上排完整输入为例，文本例句 No, you don't. I'm a pretty tough guy. 、声学波形与视频帧分别经编码器得到 \(H^{t}\) 、 \(H^{a}\) 与 \(H^{v}\) ，再分裂为共享表征与特有表征。下排以视频缺失为例可用模态的共享语义融合为查询，检索冻结记忆库并蒸馏对齐教师输出。

为看清教师与学生两条路径如何衔接下面框架图展示上排教师编码、解耦与量化建库的完整链路以及下排学生缺失视频时的融合、排序与加权聚合过程可沿箭头追踪从原始输入到教师对数几率与学生对数几率的知识蒸馏方向。

[![原论文 Figure 2：Overall framework of PriMD.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ed531c624b5c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ed531c624b5c/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页 Figure 2（出版显示裁切）。

*论文图 2：教师解耦量化建库与学生检索补偿蒸馏的双路径框架（原论文 Figure 2）。*

上排 3 个编码器输出条形向量经解耦得到紫色圆点表示的共享语义与蓝绿粉色圆点表示的特有语义，最近邻量化将特有表征映射到星形原语，构成文本、声学与视频 3 个记忆库并冻结，教师分类器输出教师对数几率。下排视频缺失时可用共享语义融合成查询并对视频库做交叉注意力，得到相关性排序 0.91 、0.83 、0.65 、0.40 至 0.08 ，选取候选原语加权聚合成恢复的特有特征。

相对最近既有方法的实质增量在于不把缺失模态看作整体生成问题而是保留编码器结构，新增 2 分支解耦、按模态独立的离散记忆库与按样本动态决定检索数的补偿机制。信号规格方面原文未披露采样率、帧长与步长等底层参数仅说明沿用前人公开预提取特征并保持划分与指标一致，内部维度取 d 为 128 而检索空间 dr 为 64 。

### 共享特有解耦与离散原语记忆的构建逻辑

共享与特有语义解耦先对文本、声学与视觉每个模态用各自编码器提取深层特征 \(H^{m}\)，批量为 32 而统一维度为 128。两条独立投影分支分别得到共享表征 \(S^{m}\) 与特有表征 \(P^{m}\)，形状均为批量行数乘以 128 列，前者承载跨模态一致的情感语义而后者保留与表达形式绑定的细节。编码器针对异质输入分别建模，再经投影进入同一维度以便跨模态比较与拼接。对齐项最小化不同模态共享表征之间的欧氏距离，使可相互印证的部分趋于一致。独立性约束把两类表征映射到再生核希尔伯特空间，并以希尔伯特施密特独立性准则惩罚统计依赖，中心矩阵与径向基核格拉姆矩阵共同参与计算，从而抑制冗余关联并为后续补偿奠定稳定基础。

解耦的动机在于同一模态内部两类信息的可恢复性不同，共享语义跨模态相对稳定而特有细节与表达形式绑定更难推断。若将两者混合建模，后续生成或对齐易把不确定细节的误差带入稳定的共享部分，导致缺失组合变化时表征漂移。中心矩阵通过单位矩阵减去均值分量实现去中心化，径向基核将原始向量映射为可度量非线性依赖的格拉姆矩阵，迹运算汇总两类格拉姆矩阵的关联强度。教师网络在完整模态下将各模态共享与特有特征拼接后送入分类器得到输出 \(Z^{T}\)，为学生阶段提供软目标与检索空间的来源。两阶段策略中教师与记忆库训练完成后即被冻结，避免缺失条件下的不稳定匹配污染已学到的先验。对齐与独立性两项约束分别促进共享一致性与表征分离，缺一则平均准确率均会下降，联合使用时在四分类与多模态情感语料上均取得更高分数。

两阶段优化明确划分教师与学生的职责，教师在完整模态下学习解耦与记忆库，学生则在缺失掩码下练习检索补偿与对齐。教师网络记为 \(F^{T}\) 而学生网络记为 \(F^{S}\)，两者各有分类器 \(\Phi^{T}_{Cls}\) 与 \(\Phi^{S}_{Cls}\)，分别输出完整条件与缺失条件下的对数几率。教师阶段完成后网络与记忆库一并冻结，作为知识来源与检索空间不再更新。学生阶段仅优化自身参数，使补偿后的表征向教师软目标靠拢。这种冻结与分阶段设计避免缺失输入干扰已学先验，也让检索始终落在稳定流形之内。

#### 离散原语记忆的构建与量化约束

离散原语记忆构建为每个模态维护可学习的记忆库 \(V^{m}\)，容量为 64 而维度为 128，3 套记忆库分别对应声学、文本与视觉。对特有表征中每个样本向量在库内搜索欧氏距离最近的原语作为量化结果，全体量化向量构成 \(Z^{m}\)，从而把连续高方差空间压缩为有限个可复用的语义单元。向量量化损失包含两项，一项约束记忆库逼近截断梯度的特有表征，另一项以系数为 0.20 约束连续表征不偏离所选原语，防止训练中两者相互漂移。截断梯度使两项各司其职，前者只更新原语位置而后者只约束编码输出，避免量化目标来回拉扯。教师阶段结束后各模态记忆库被冻结，仅作为学生阶段的先验检索空间，不再随缺失输入更新，保证补偿始终落在已学流形之内。

以同时包含文本、声学与视频的话语为例，经编码后统一为批量为 32 行 128 列的深层向量。解耦分支将其一分为二，共享部分跨模态对齐而特有部分进入各自记忆库并量化为 64 个原语之一，实现按模态独立的离散化。当视频缺失时现存文本与声学的共享语义融合成查询，在视频库的 64 个原语上计算相关权重，避免在连续高方差空间直接回归。按模态独立建库保留了各自表达差异，共享单库易混淆差异而随机库会引入无效原语，两者对比均显示干扰补偿并降低平均准确率。有限原语的约束直觉在于把不确定的特有补偿限制在已见分布内，因而比直接拟合连续特征更稳定，也为动态检索提供了可靠的候选集合。

#### 动态检索补偿与蒸馏对齐的执行

在缺失条件下学生网络先把现存模态集合的共享语义融合成查询 \(S^{O}\)，再与缺失模态记忆库中的原语映射到同一检索空间并计算相关分数，检索空间维度为 64。对每个样本按分数降序排列原语，高分原语视为与当前情感状态更相关的候选，低分原语则可能携带弱相关或冗余细节。固定数量检索难以兼顾样本难度与缺失组合差异，数量过少则证据不足而数量过多则引入噪声。动态策略根据现存共享语义自适应决定检索数量，使简单样本少取而复杂样本多取，从而在不同缺失比例下保持稳定。这种按样本调整的思路与论文对缺失异质性的判断一致，也是区别于整体生成与整体对齐的关键所在。

检索数量的确定由多层感知机根据查询预测候选数的对数几率，再经耿贝尔扰动与平滑系数为 0.50 的归一化得到数量分布 \(\pi^{m}\)，最大候选数为 16。对每个候选数取前若干个原语按注意力权重加权平均得到 \(\varphi^{m}\)，分母加入极小常数以避免除零，再按数量分布加权求和得到缺失模态的补偿表征 \(\hat{P}^{m}\)。该加权兼顾原语相关性与数量不确定性，使补偿既聚焦高分原语又保留对数量选择的柔性。温度系数控制分布平滑程度，取值过小则选择趋于确定而过大则区分度下降，论文在当前配置下取得平衡。补偿完成后学生网络拥有与完整输入结构对应的特征集合，为后续分类与蒸馏提供完整依据。

学生网络把现存模态的共享语义、现存模态的特有表征与缺失模态的补偿表征拼接后送入分类器得到输出 \(Z^{S}\)，拼接顺序保持模态对应关系。为避免模型恒取最大检索数，引入随检索数非线性增长的代价惩罚 \(L_{Cost}\)，检索越多则惩罚越大，促使模型在性能与原语用量之间权衡。冻结的完整模态教师输出作为软标签，以蒸馏温度为 4.0 的分布距离 \(L_{KD}\) 引导学生，使缺失条件下的预测向完整条件靠拢。教师目标另含权重分别为 0.10、0.01 与 0.10 的对齐、独立性与量化损失，学生目标则为任务损失、蒸馏损失与代价惩罚之和，两阶段依次优化而互不干扰。

完整模型在四分类任务的平均加权准确率与非加权准确率分别为 77.43% 与 77.28%，高于去除解耦、去除记忆与去除检索的变体，其中去除检索的下降最为明显。离散检索还伴随更紧凑的类内分布，其归一化类内离散度为 0.64，而连续补偿为 1.00，跨组合预测差异由 0.091 降至 0.066，师生差异由 0.121 降至 0.081。容量匹配的整体建库变体仅取得 75.02% 与 74.81%，进一步说明解耦本身带来独立增益。

超参数分析表明容量过小会限制特有原语的多样性，而容量过大则引入冗余并降低检索可靠性，约束系数过小则约束不足而过大则过度限制表征空间。最大检索数过小会限制特有证据，过大则会稀释重构表征，动态选择在固定数量取得最优的 4 个的基础上进一步提升，体现了按样本调整的增益。仅保留对齐项或仅保留独立性约束时平均加权准确率分别为 75.39% 与 75.96%，均低于两项联合使用的完整模型，表明一致性与去冗余缺一不可。

### 动态检索补偿与两阶段蒸馏优化

动态检索增强蒸馏先融合可用模态共享语义得到 \(S_{O}\) ，再以其为查询计算与缺失模态记忆库的相关性得分，经投影矩阵映射到 dr 为 64 的检索空间并按原语维度归一化。对每个样本按得分降序排列原语并记录排序与注意力权重。检索数由多层感知器预测对数几率并经耿贝尔扰动生成可微分布，候选数 r 取 1 至 Kmax 而 Kmax 为 16 ，平滑系数 γ 为 0.5 。

为验证动态检索相对固定数量检索的增益下面精简表对比固定 K 与动态 Kmax 为 16 在四分类 IEMOCAP 上的平均成绩可观察固定数量先升后降而动态自适应最优的趋势，该表已包含全部数值行仅省略空分隔行。

| Method | WA (%) | UA (%) |
| --- | --- | --- |
| K = 1 | 75.84 | 75.62 |
| K = 2 | 76.31 | 76.08 |
| K = 4 | 76.86 | 76.65 |
| K = 8 | 76.58 | 76.41 |
| K = 16 | 76.12 | 75.94 |
| Kmax = 16 | 77.43 | 77.28 |

表中固定检索在 K 为 4 时达到 76.86% 加权准确率与 76.65% 非加权准确率，K 过小信息不足而 K 过大引入弱相关原语，动态检索以 77.43% 与 77.28% 超出最优固定值 0.57 与 0.63 个百分点。无代价约束时平均检索 10.6 个原语，线性代价降至 5.9 个而指数代价进一步降至 5.2 个且精度最高。

训练采用两阶段优化，教师目标含任务损失与三项加权约束而学生目标含任务损失、蒸馏损失与检索代价，教师与记忆库冻结后仅更新学生。推理时学生仅需可用模态编码器、冻结记忆库与检索聚合，无需重训教师，缺失视频时用文本与声学共享语义查询视频库按相关性排序取候选并加权恢复再与可用特有特征拼接分类。

### 多数据集缺失组合下的平均精度与稳定性

评测协议与公平性核查集中在开头。模态间缺失采用 6 种固定组合，覆盖单模态缺失与双模态缺失。IEMOCAP 采用加权准确率与非加权准确率，CMU-MOSEI 二分类采用准确率与 F1 值并排除得分为 0 的样本。IEMOCAP 执行留一会话五折交叉验证每会话含 2 位不重叠说话人，MOSI 与 MOSEI 各重复 5 次取平均，所有方法沿用相同预提取特征与划分。

为观察缺失率连续上升时的稳定性下面曲线对比 PriMD 与 P-RMF、MISA 等 7 种方法在 MOSI 与 MOSEI 上 F1 值与平均绝对误差随缺失率的变化横轴为 0.0 至 0.9 步长 0.1 纵轴 F1 越高越好而误差越低越好可注意红色折线的位置。

[![原论文 Figure 3：Performance curves of different methods under varying missing rates on the CMU-MOSI and CMUMOSEI…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1903162022d1/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/1903162022d1/figure-3.png)

> **图片来源：** 原论文 PDF 第 8 页 Figure 3（出版显示裁切）。

*论文图 3：缺失率上升时各方法在 MOSI 与 MOSEI 上 F1 与误差的变化曲线（原论文 Figure 3）。*

子图 a 与 b 显示 F1 值随缺失率上升整体下降，PriMD 红色折线在多数缺失率下保持最高，P-RMF 紫色虚线次之，TFR-Net 灰色虚线在 MOSI 高缺失段跌至最低而 TETFN 绿色在 MOSEI 高缺失段跌至最低。子图 c 与 d 显示平均绝对误差随缺失率上升，PriMD 在低缺失段明显最低而高缺失段仍保持最低或次低，TFR-Net 在 MOSI 误差最高而 TETFN 在 MOSEI 误差远高于其余方法。

为汇总解耦相对整体式记忆的增益下面精简表对比容量匹配的整体式记忆与 PriMD 在识别率、跨组合散度与师生散度上的差异数值越低表示跨组合预测越一致且学生越接近教师表中保留均值与标准差。

| (a) Shared-specific decomposition | WA (%) UA (%) | Cross-combination JS ↓ | Teacher–student KL ↓ |
| --- | --- | --- | --- |
| Holistic-PriMD | 75.02 ± 0.58 74.81 ± 0.61 | 0.091 ± 0.004 | 0.121 ± 0.006 |
| PriMD (Ours) | 77.43 ± 0.43 77.28 ± 0.47 | 0.066 ± 0.003 | 0.081 ± 0.004 |

整体式记忆平均为 75.02% 加权准确率与 74.81% 非加权准确率，跨组合散度为 0.091 而师生散度为 0.121 ，PriMD 以 77.43% 与 77.28% 、0.066 与 0.081 更优。四分类平均 77.43% 与 77.28% 超出 HARDY-MER 1.87 与 1.86 个百分点，六分类平均 58.13% 与 54.62% ，MOSEI 平均 79.81% 与 79.57% 均居平均最优但个别单模态组合存在小幅落后。

### 解耦有效性与补偿方式的归因分析

为检验解耦是否真正拉开共享与特有表征下面热力图展示四分类 IEMOCAP 上平均余弦相似度横纵轴均为声学、文本与视觉的共享与特有符号右侧色条为余弦相似度由 0.2 至 1.0 可先对比左上深红高值块与右上深蓝低值块。

[![原论文 Figure 6：Visualization of shared-specific representation relations on Four-Class IEMOCAP.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d560ad340cb4/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d560ad340cb4/figure-6.png)

> **图片来源：** 原论文 PDF 第 17 页 Figure 6（出版显示裁切）。

*论文图 6：共享与特有表征间平均余弦相似度的分离与保留对照（原论文 Figure 6）。*

左上 3×3 块显示共享表征间相似度为 0.82 、0.79 与 0.81 ，颜色偏橙红，表明跨模态共享语义对齐良好。右上与左下块显示共享与特有间相似度仅 0.26 至 0.31 ，深蓝色，表明两类信息有效分离。右下块显示特有表征间相似度为 0.43 、0.46 与 0.41 ，浅蓝色，保留中等关联而不完全重叠，说明模态特有差异得以保持。

为分离解耦内部两项约束的贡献下面完整小表对比仅用对齐损失、仅用独立性约束与两者结合在四分类与 MOSEI 上的成绩表中保留加权准确率、非加权准确率、准确率与 F1 值四列。

| LAlign | SSSD LIndep | IEMOCAP Four Class WA(%) | UA(%) | CMU MOSEI ACC(%) | F1(%) |
| --- | --- | --- | --- | --- | --- |
| ✓ |  | 75.39 | 75.87 | 77.82 | 78.06 |
|  | ✓ | 75.96 | 76.24 | 77.58 | 77.64 |
| ✓ | ✓ | 77.43 | 77.28 | 79.81 | 79.57 |

仅用对齐损失时四分类为 75.39% 与 75.87% ，MOSEI 为 77.82% 与 78.06% ，仅用独立性约束时为 75.96% 与 76.24% 、77.58% 与 77.64% ，两者结合升至 77.43% 与 77.28% 、79.81% 与 79.57% 。去除解耦降至 74.36% 与 74.05% ，去除记忆构建降至 75.95% 与 75.76% ，去除动态检索降至 72.31% 与 72.10% 损失最大。

最大检索数 Kmax 在 16 时峰值最高而取 32 时回落，记忆容量与承诺系数在三维曲面中部最稳过大过小均降低可靠性。余弦、互信息与 InfoNCE 对齐在当前自然配对下略低于二阶距离但不意味着跨数据集普遍最优，离散检索在同等解耦下类内离散度降至 0.64 更为紧凑。

### 全模态依赖、时变缺失缺口与复现选型

假设边界首先在于依赖全模态教师与记忆库，当全模态训练样本稀缺、偏置或采集成本高时原语难以覆盖目标域特有分布。实验多用样本级固定缺失掩码模拟模态间与模态内缺失，真实部署中可用集合随时间变化如音视频传感器短暂失效或交互中质量渐降可表示为时变掩码但当前模型未显式建模不同时刻缺失状态的依赖。

为说明精度增益的计算代价下面完整表对比 PriMD 与 HARDY-MER 在参数量、训练时长、峰值显存与单次推理延迟上的实测值训练时长单位为秒显存单位为 MiB 延迟单位为毫秒可结合参数量下降与延迟微增权衡选型。

| Method | Params. | Train (s) | Memory (MiB) | Infer. (ms) |
| --- | --- | --- | --- | --- |
| HARDY-MER | 11.52M | 90.981 | 1839.4 | 26.829 |
| PriMD (Ours) | 2.34M | 44.205 | 327.4 | 29.013 |

PriMD 参数量为 2.34M ，相对 11.52M 下降 79.7% ，训练耗时 44.205 s 相对 90.981 s 下降 51.4% ，峰值显存 327.4 MiB 相对 1839.4 MiB 下降 82.2% ，单次推理 29.013 ms 相对 26.829 ms 增加 8.1% 。指数代价下平均检索 5.2 个原语在精度与用量间取得当前最优平衡，延迟敏感场景需权衡这部分排序与聚合开销。

复现方面原文给出代码仓库与项目主页链接但本次检查返回 404 处于不可用状态未能确认公开可用性如恢复可用可对照检索权重与类别级激活模式。训练采用 PyTorch 2.7.0 与 CUDA 12.8 ，在 NVIDIA RTX 5090 32 GB 上运行，优化器为 AdamW ，批量为 32 ，学习率为 1 × 10-4 ，权重衰减为 1 × 10-5 ，上限为 100 轮。附录详述数据集划分、超参、噪声与消融可视化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长等信号规格仅说明沿用前人公开预提取特征并保持划分与指标一致
- **训练与评测数据**：IEMOCAP 四分类 5,531 条与六分类 7,433 条话语留一会话五折验证每会话 2 位不重叠说话人 CMU-MOSI 2,199 个片段划分为 1,284 条训练 229 条验证与 686 条测试 CMU-MOSEI 22,856 个片段划分为 16,326 条训练 1,871 条验证与 4,659 条测试
- **算力与训练耗时**：PyTorch 2.7.0 与 CUDA 12.8 在 NVIDIA RTX 5090 32 GB 上训练上限 100 轮
- **核心超参数与配置**：AdamW 批量 32 学习率 1 × 10-4 权重衰减 1 × 10-5 维度 d 128 检索维度 dr 64 丢弃率 0.3 记忆容量 C 64 承诺系数 β 0.20 最大检索 Kmax 16 平滑系数 γ 0.5 蒸馏温度 4.0 对齐权重 0.1 独立权重 0.01 量化权重 0.1
- **推理速度与部署开销**：参数量 2.34M 训练 44.205 s 峰值显存 327.4 MiB 单次推理 29.013 ms 相对 HARDY-MER 分别下降 79.7 百分点对应比例 51.4 百分点对应比例 82.2 百分点对应比例与增加 8.1 百分点对应比例指数代价下平均检索 5.2 个原语
- **开源产物与协议状态**：原文给出代码仓库与项目主页链接但本次检查返回 404 处于不可用状态未能确认公开可用性附录与正文提供超参与划分说明
- **附录与补充材料要点**：附录 A 给出数据集规模与指标定义附录 B 给出基线清单与超参附录 C 给出噪声鲁棒性对比附录 D 给出记忆库与检索代价消融附录 E 给出相似度热力图与检索模式可视化正文末列出时变缺失与跨域泛化等局限

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2220`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2220/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2220.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2220`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在IEMOCAP四分类WA77.43%与六分类及MOSEI平均值上均领先最强基线HARDY-MER并保持跨组合平均稳健。

- 核心优势：按可恢复性拆分共享语义与特有表示并以离散基元记忆约束补偿，解耦与动态检索机制完整自洽。

- 核心优势：参数量2.34M、训练耗时与峰值显存较HARDY-MER大幅下降并给出推理时延实测数据支撑。

- 主要短板：MOSEI个别缺失组合ACC74.61%低于对照74.82%，平均最优非逐条件全胜且模内缺失曲线未给具体数值。

- 主要短板：融合算子Fuse与分类器具体层数结构未披露，特征预处理与调度策略缺失影响精确复现。

- 主要短板：原文给出代码与项目主页链接但本次检查返回404不可用，未能确认公开可用性。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
