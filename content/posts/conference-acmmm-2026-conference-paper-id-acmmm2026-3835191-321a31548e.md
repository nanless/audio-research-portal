---
title: "PRIMED: Adaptive Modality Suppression for Referring Audio-Visual Segmentation via Biased Competition"
date: 2026-12-14
draft: false
description: "指代表达常使多个候选在不同模态上部分满足，PRIMED 以语言引导的模态先验偏置高层竞争并以共享全局视觉上下文稳定分层融合，在可见与不可见划分上取得报告中的混合优势，代价是细边界与细粒度语义推理仍弱且空集抑制并非全优。"
tags: ["注意力机制", "对比学习", "多模态学习", "音视频发声对象分割"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "模态竞争视角下的指代音视频分割与自适应抑制"
paper_digest_original_title: "PRIMED: Adaptive Modality Suppression for Referring Audio-Visual Segmentation via Biased Competition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835191"
paper_digest_workbench_source_sha256: "d47400f39091b7f76c719f1e60e8147eac6efa26f34822b4e4c1bb46822bc5bd"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835191"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2605.07154v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频发声对象分割"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "指代表达常使多个候选在不同模态上部分满足，PRIMED 以语言引导的模态先验偏置高层竞争并以共享全局视觉上下文稳定分层融合，在可见与不可见划分上取得报告中的混合优势，代价是细边界与细粒度语义推理仍弱且空集抑制并非全优。"
paper_digest_reader_sections: [{"heading":"指代表达为何让多候选在听觉与视觉间形成竞争","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"PRIMED 如何用先验调制与嵌入蒸馏组织完整流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语义流、模态先验与全局视觉 token 如何生成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"竞争融合、提示注入与空间语义对齐如何偏置选择","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"划分、指标方向与主表基线如何保证公平可比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"先验、提示、token 数与损失各自隔离了什么因素","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"冻结边界、失败模式与复现前提的适用范围","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Information Science and Engineering, East China University of Science and Technology, Shanghai, China"],"name":"Yuchen He"},{"affiliations":["School of Information Science and Engineering, East China University of Science and Technology, Shanghai, China"],"name":"Jing Zhang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"8c0fd2687a2ec1459977b04d34f8790028ba240181021e269d267497705d2de6","url":"/audio-research-portal/client/papers/2026-12-14/conference-321a31548e93c61f9a00c88a/citation.bib"},"citation.json":{"sha256":"40521a915e61c50db5245f95ce0aced7256d6c2997c4af3db289e1d045d63723","url":"/audio-research-portal/client/papers/2026-12-14/conference-321a31548e93c61f9a00c88a/citation.json"},"citation.ris":{"sha256":"31ba526176c93f63f4cf48d5eea4ecf3e31601dda4fea799b1a153b2048bdb75","url":"/audio-research-portal/client/papers/2026-12-14/conference-321a31548e93c61f9a00c88a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2f3518cd1c569572f1debdfe9f56f5563efdbed6888a7143728dcfea9911ce1f","url":"/audio-research-portal/client/papers/2026-12-14/conference-321a31548e93c61f9a00c88a/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835191"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835191"
paper_digest_conference_doi: "10.1145/3767308.3835191"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835191"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2605.07154v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "091c1303b0cb661c3b284bb1305196dc646557009898f023bae08358cbca8f38"
paper_digest_api_reader_plan_sha256: "9ff46b6e27c5e83539ecde7d25278ff0d9c330f02aeaf2e8168a72b7a25eef25"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "39d3f1e0ee24a32b6ac4a501cc13422127068a67b43c8e27212bc25dc1f9cf4c"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "18234eda520e6a7788c16de4584a15c31ee8e2e5960eea461cd42a1d710ad78e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cd833fcb3831ddb301825c70971010f7a42b21409a05c5d487a9cf42c258ca58"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b2ddfbbd4d596971fcf5d7b64ea21cc38b644387801c72a52abef1b548b7c461"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 模态竞争视角下的指代音视频分割与自适应抑制

> 英文题目：*PRIMED: Adaptive Modality Suppression for Referring Audio-Visual Segmentation via Biased Competition*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835191`
> DOI：`10.1145/3767308.3835191`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835191) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2605.07154v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yuchen He：School of Information Science and Engineering, East China University of Science and Technology, Shanghai, China
- Jing Zhang：School of Information Science and Engineering, East China University of Science and Technology, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 指代表达音视频分割 (Referring Audio-Visual Segmentation, Ref-AVS) 要求依据文本指代表达、音频与视频帧共同定位并分割目标对象，输入为 10 秒视频、对应时长音频波形与自然语言表达，输出为逐帧像素掩膜。现有融合式、提示式与推理式方法多把三模态线索视为同质输入做融合、提示或推理，未显式建模各模态在目标选择中的不同作用与可变相关性。当多个候选区域在不同模态上部分满足表达时，无关或误导模态会干扰竞争，导致模糊或错误分割。偏置竞争理论认为多刺激竞争有限表征容量，自下而上显著性与自上而下任务信号共同偏置竞争，增强相关区域并抑制干扰物，这与 Ref-AVS 的多候选竞争结构直接对应。

**核心思路与方法架构：** PRIMED (PRior-Informed Modulation and Embedding Distillation) 与 SAM2 提示基线相比，实质增量是以语言引导的模态先验在最高层调制竞争，并以蒸馏全局视觉 token 在各级提供共享偏置，同时保留底层多尺度视觉证据。1 帧 3 × 1024 × 1024 图像经冻结 Hiera 主干得到四级特征，44.1 kHz 音频经 64 通道对数梅尔谱与 HTS-AT 得到音频嵌入，表达经 DistilRoBERTa 得到文本嵌入。模态先验解码器 (Modality Prior Decoder, MPD) 以全局文本 token 经两层 MLP 输出音频主导、视觉主导与联合三类对数几率并经 Softmax 得到先验概率，训练以 Qwen3-omni 软标签加核验的 KL 散度监督。文本与音频投影到共享空间经 Transformer 融合为统一语义流，音频支路以缓存记忆在偏离历史时放大，蒸馏器以可学习 token 经交叉注意力压缩顶层特征并经 Gram-Schmidt 正交化去冗余后共享给各级跨模态偏置竞争融合 (Cross-modal Biased Competition Fusion, CBCF) 模块。仅在最高层 CBCF 将视觉文本相似度与视觉音频相似度以先验加权为统一分数并转为对数几率偏置加到注意力对数几率上，融合特征分别经卷积池化与线性池化广播为稠密与稀疏提示注入冻结 SAM2 解码器，训练时全帧提示监督而推理时仅首帧提示加记忆传播。

**关键实验与核心代价：** 在 Ref-AVS 基准测试集可见划分上，以交并比 J (Jaccard Index, 越高越好 ↑) 为指标，PRIMED 为 66.0，AURORA 为 63.2，前者高于后者。在同一基准未见划分上，以 J 为指标，PRIMED 为 71.8，SAM2-LOVE 为 66.5，前者高于后者。在同一未见划分上，以 F-score (F, 越高越好 ↑) 为指标，PRIMED 为 74.3，SAM2-LOVE 为 72.3，前者高于后者。在空划分上，以 S (预测前景与背景像素数之比的平方根，越低越好 ↓) 为指标，PRIMED 为 0.015，VoCa 为 0.005，前者高于后者即更差。去掉模态先验后可见划分 J 从 66.0 变为 64.4、F 从 71.5 变为 69.7，同时去掉蒸馏则进一步变为 63.9 与 69.0，未见与空指标同步变差。将蒸馏 token 数从 4 变为 8 时未见 J 从 71.8 变为 72.1 但可见 J 从 66.0 变为 65.2，且未见 F 74.3 仍低于 Omni-R1 的 77.0，本任务未报告人工主观听测，细边界与空抑制仍有代价。

**适用边界与深读导览：** 结论成立前提是文本表达可提供模态倾向先验且顶层视觉语义与先验对齐，低光照下人体姿态难分辨与珍珠耳环类细粒度属性场景仍会失效，空视频静音时需缓存记忆提供稳定上下文。深读时可沿同一视频样本追踪语义流生成、先验加权偏置与全局 token 共享三条链路如何共同抑制笛子等显著干扰物并保持钢琴等弱显著目标的跨帧一致性。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 指代表达为何让多候选在听觉与视觉间形成竞争

指代音视频分割的输入是 3 路异构信号，即连续视频帧与对应音频波形再加一条自然语言指代表达，输出是逐帧的二值目标掩膜。测试还包含空集划分，当指代目标在画面中不存在时模型应输出空掩膜，而不是勉强给出一个最像的区域。数据集共 4,000 个视频片段与 20,000 条表达，每个片段长 10 秒，这种长时多目标设定天然会产生多个部分满足表达的候选。

下面这张概念图值得先看清，左侧同时给出弹吉他的女孩画面与歌声加吉他混合波形，左下并列三句指向吉他的表达，中间用大脑图案表示有限表征的竞争，上下两条虚线分别标出视觉上下文与听觉参照的偏置，最终汇入中间判断框并输出右侧掩膜序列。

[![原论文 Figure 1：In cognitive neuroscience, multiple candidate regions compete for limited representation, namely…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4ad81cba2994/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4ad81cba2994/figure-1.png)

*论文图 1：偏置竞争示意：视觉上下文与指代表达共同偏置多候选竞争并输出目标掩膜（原论文 Figure 1）。*

该图的教学点在于把自下而上与自上而下分开，自下而上是分层视觉特征给出的显著性与位置证据，自上而下是指代表达给出的任务目标与模态相关性判断。多个候选会争夺有限表征，相关区域被增强而干扰被抑制，例如更响的歌声可能把注意力拉向人声，而真正目标可能是手中安静的吉他。若把 3 路信号当作同质线索直接相加，模型就难以在这种冲突中做出取舍。

已有工作可按使用方式分为三类，融合类如 EEMC 与 VoCa 强调统一多模态表示与时空建模，提示类如 TSAM 与 SAM2-LOVE 把多模态线索压缩为提示去引导 SAM 与 SAM2 解码器，推理类如 Crab 与 AURORA 与 TGS-Agent 引入显式协作或结构化推理。它们的共同短板是未显式建模各模态在目标选择中的不同分工，当两个乐器同时发声或位置描述与声音显著性冲突时，无关模态仍会干扰最终分割。

### PRIMED 如何用先验调制与嵌入蒸馏组织完整流水线

PRIMED 建立在冻结的 SAM2 的 Hiera-Large 变体之上，文本用冻结的 DistilRoBERTa 编码，音频用冻结的 CLAP 加 HTS-AT 编码，可训练部分集中在模态先验解码器与时序语义融合与 token 蒸馏器与 3 级竞争融合模块。语义流先把文本与音频对齐为统一线索，再与多尺度视觉逐级交互，最高 1 级额外接受模态先验的调制，融合后的稠密视觉与稀疏语义分别作为提示送入冻结的掩膜解码器。

总体结构图把这种分工画得很完整，上方是四阶段 Hiera 主干加末端 token 蒸馏器，中部是三个横向传递的竞争融合模块与向下的融合输出，下方左侧是文本与音频编码加融合与缓存记忆，右侧是训练期才启用的前景拉近与背景推远分支，火焰与雪花图标区分可训练与冻结。

[![原论文 Figure 2：Overview of PRIMED. Multimodal features extracted from encoders, together with distilled visual…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4ad81cba2994/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4ad81cba2994/figure-2.png)

*论文图 2：总体流程：编码器特征经语义流与蒸馏 token 汇入三级竞争融合后提示掩膜解码器（原论文 Figure 2）。*

按 1 秒信号走一遍张量去向更直观，取 10 秒视频中的第 1 秒，输入为 1 帧 3 × 1024 × 1024 图像与 1 秒音频波形加长度为 L 的表达。图像经 Hiera 得到四个阶段特征 \(F^{(n)}_{V}\)，音频经 64 通道对数梅尔谱与 HTS-AT 得到 1 × 1024 向量，文本得到 L × 768 矩阵并取出首 token 作全局表示。两者投影到共享空间后拼成语义流，再广播为 T ×（T ＋ L）× d 结构供后续每帧查询，蒸馏器则把最高阶段特征压缩为 K = 4 个 512 维全局 token 并广播到各级融合。

训练与推理的提示方向是相反的，训练时对所有帧给出提示以施加帧级监督，推理时仅提示第一帧，后续帧依靠 SAM2 自带的记忆传播向后分割。本文没有先检索候选再重排的分支，所有跨模态交互都是融合与提示注入，不是检索。空间对齐损失只在训练时计算，推理链路中不出现前景原型与难背景选择。

### 语义流、模态先验与全局视觉 token 如何生成

模态先验解码器要回答表达更依赖哪一路，它取文本首 token \(t_{g}\) 作全局语义，经两层线性加中间 ReLU 得到三个对数几率 \(z_{M}\)，再经 Softmax 得到 \([p_{A}, p_{V}, p_{AV}]\)，分别表示音频主导与视觉主导与音视联合的概率标量，满足三者之和为 1。由于数据集没有模态相关性标注，原文用 Qwen3-omni 生成软标签 \([\tilde{p}_{A}, \tilde{p}_{V}, \tilde{p}_{AV}]\)，再做一轮一致性审计，若审计与初标不一致则交由人工复核，训练用 KL 散度让预测分布靠近软标签。

时序语义融合先把音频与文本投影到共享隐空间，拼接后过一个 Transformer 块做多头自注意力与前馈与层归一化，再拆回精炼的音频与文本表示。音频分支另设缓存记忆，第 i 秒的记忆是此前所有秒音频特征的均值，第一秒记忆为 0，增强式为 \((\beta+1)S_{A} - \beta C_{A}\) 且原文固定 \(\beta = 1\)。当本秒偏离历史均值时增强项放大突变，使语义流对新出现的声音事件更敏感，最后把增强音频与 token 级文本拼接并沿时间广播。

Token 蒸馏器解决局部响应缺少全局偏置的问题，它把最高阶段视觉展平投影为 \(M_{4} \times d_{0}\) 序列，用 K 个可学习 token 作查询做多头交叉注意力，此处不加层归一化以免破坏 token 间的正交结构，再经多层感知机残差精炼得到 \(V_{dis}\)。训练时对这些 token 施加格拉姆施密特正交化，鼓励它们编码互补的全局上下文，而不是重复同一显著区域。

这三者的去向是明确的，模态先验 \(P_{M}\) 只送往最高 1 级融合做注意力偏置，统一语义流 \(F_{se}\) 逐级送入各级融合做双向交互，蒸馏 token 同时送入各级融合的第二轮注意力提供跨层一致的全局视觉偏置。冻结边界是文本与音频编码器与 Hiera 主干与掩膜解码器保持冻结，更新的梯度只流向先验解码器与融合器与蒸馏器与提示投影及对齐分支。

### 竞争融合、提示注入与空间语义对齐如何偏置选择

每个竞争融合模块处理第 n 级的视觉 \(V^{(n)}\) 与语义 \(S^{(n)}\)，先投影到共享空间，再做两轮双向多头交叉注意力。第一轮是视觉查语义与语义查视觉的互查，第二轮两侧进一步以蒸馏 token 为键值做查询，从而把顶层全局上下文注入到底层细节竞争中。更新后的视觉记为 \(V^{(n)}_{fused}\)，语义记为 \(S^{(n)}_{fused}\)，前 3 级中视觉融合还经下采样调制下一阶段视觉，语义融合直接传给下一级。

下图把第 1 级与第 2 级的内部连线展开，左侧视觉展平与下方语义条带分别进入上下两个交叉注意力块，中部加号表示残差汇合，顶部虚线引入蒸馏 token 与模态先验，右侧分别引出下一级的视觉与语义以及本级的融合输出，第 3 级与此类似但去掉向更高层的通路并加入先验偏置。

[![原论文 Figure 5：Illustration of the CBCF module at stage 1 and 2.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4ad81cba2994/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4ad81cba2994/figure-5.png)

*论文图 5：竞争融合模块两轮双向交叉注意力结构与蒸馏 token 注入及下采样门控路径（原论文 Figure 5）。*

最高 1 级的先验注入是关键，它把原始文本全局 token 与音频全局均值及第 4 阶段视觉投影到共享空间，算出视觉文本相似度与视觉音频相似度，再按 \(p_{V}\) 与 \(p_{A}\) 与 \(p_{AV}\) 加权为统一分数，经对数几率变换为偏置 \(b_{M}\) 并加到注意力对数几率的 \(QK^{\top} / \sqrt{d}\) 上再做 Softmax。原文只在最高级注入，理由是先验是全局语义，与高层语义更匹配而不宜直接干扰底层纹理。若先验判定为视觉主导，音频相似度的权重被压低，长笛这类声音显著但位置不符的干扰就难以抢占注意力。

提示注入与损失共同决定梯度去向，三组融合视觉经轻卷积加平均池化变为稠密提示嵌入，三组融合语义经线性加 token 均值池化加广播变为稀疏提示嵌入，分别与解码器原有稠密与稀疏嵌入相加，高层融合送入解码器靠前块，低层融合送入靠后接近掩膜输出的块。空间对齐分支取第二个保留的 FPN 特征并下采样到 64 × 64，按真值分为前景集与背景集，前景取均值原型，背景按与语义锚点的余弦相似度取最难的 10 个，以温度 \(\tau\) 做对比损失，温度具体数值原文未披露。总损失为分割损失加三项加权，分割损失为二元交叉熵加 Dice，权重比为 5 ∶ 1 ∶ 1。

### 划分、指标方向与主表基线如何保证公平可比

评测协议先要讲清，数据集按视频划分为训练 2,908 个与验证 276 个与测试 818 个，测试再按类别是否见过分为可见 292 例与不可见 269 例另加 13 个未见类，以及目标不存在的空集 257 例。主要指标为交并比 J 与轮廓 F 及其平均 J ＆ F，数值越大越好，空集指标 S 为预测前景与背景像素比值的平方根，数值越小越好且空掩膜最理想。混合 Mix 指可见与不可见两个划分指标的算术平均，不是按样本数加权合并，也不是逐像素合并，跨表比较时不能把一个表的 J 拿去给另一个表判最优。

下表精简展示原文 Table I 中的弱基线部分，列保留模型与任务类型与可见 J 与 F 与 J ＆ F，以及不可见与混合与空集 S，其中星号表示由双模态改造而来的 3 模态设定，箭头 ↑ 表示越大越好而 ↓ 表示越小越好。原文完整 Table I 还包含 EEMC 等专用方法与 PRIMED 行，本精简表未列出，因此此处不据本表判定同组最优，仅用于说明早期基线的量级。

| Model | Task | J | Seen (S) ↑ F | J &F | J | Unseen (U) ↑ F | J &F | J | Mix (S+U) ↑ F | J &F | Null ↓ S |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AVSBench [19] | AVS∗ | 23.2 | 51.1 | 37.2 | 32.4 | 54.7 | 43.5 | 27.8 | 52.9 | 40.3 | 0.208 |
| AVSegFormer [22] | AVS∗ | 33.5 | 47.0 | 40.2 | 36.1 | 50.1 | 43.1 | 34.8 | 48.6 | 41.7 | 0.171 |
| GAVS [29] | AVS∗ | 28.9 | 49.8 | 39.4 | 29.8 | 49.7 | 39.8 | 29.4 | 49.8 | 39.6 | 0.190 |
| ReferFormer [38] | Ref-VOS∗ | 31.3 | 50.1 | 40.7 | 30.4 | 48.8 | 39.6 | 30.9 | 49.5 | 40.2 | 0.176 |
| R2VOS [5] | Ref-VOS∗ | 25.0 | 41.0 | 33.0 | 27.9 | 49.8 | 38.9 | 26.5 | 45.4 | 35.9 | 0.183 |

表中可见 AVSBench 的可见 J 为 23.2 而混合 J ＆ F 为 40.3，AVSegFormer 的可见 J 为 33.5 而混合 J ＆ F 为 41.7，GAVS 的可见 J 为 28.9 而混合 J ＆ F 为 39.6，ReferFormer 的可见 J 为 31.3 而混合 J ＆ F 为 40.2，R2VOS 的可见 J 为 25.0 而混合 J ＆ F 为 35.9，空集 S 在 0.171 到 0.208 之间。这说明只做发声体分割或只做文本视频分割的模型在 3 模态指代下整体偏弱，空集抑制也明显不如后文 PRIMED 的 0.015 量级，但这只是量级参照而非最终排名依据。

带读者按原文算一步以理解 Mix，取后文完整模型行的可见 J 66.0 与不可见 J 71.8，按 Mix 定义做算术平均得（66.0 ＋ 71.8）/ 2 = 68.9。百分点与相对百分比要区分，原文说相对 AURORA 可见 J 提升 2.8 个百分点，指的是 J 绝对差值而非相对变化率，不可跨量纲把 J 差值与 F 差值相减。原文正文还报告相对 SAM2-LOVE 在不可见上 J 与 F 分别提升 5.3 与 2.0 个百分点，相对 TSAM 分别提升 17.2 与 7.9 个百分点，这些是正文证据而非本精简表可验证的极值，引用时须标明来自正文陈述。

### 先验、提示、token 数与损失各自隔离了什么因素

先看偏置竞争是否必要，下表比较完整版本与去掉模态先验的版本，以及同时去掉先验与蒸馏的版本。已见划分包含与训练集相同的物体类别，未见划分包含训练时未出现的 13 类新物体，空集划分中指代目标不存在而要求输出空掩膜。模态先验在最高层特征处调节竞争，蒸馏词元向各级融合提供共享的全局视觉偏置。此处 J 与 F 越大越好，S 越小越好，S 为预测前景像素与背景像素比值的平方根。

| Method | J | Seen F | J | Unseen F | Null S |
| --- | --- | --- | --- | --- | --- |
| Full | 66.0 | 71.5 | 71.8 | 74.3 | 0.015 |
| w/o prior | 64.4 | 69.7 | 71.1 | 74.2 | 0.015 |
| w/o prior + distillation | 63.9 | 69.0 | 70.3 | 73.3 | 0.017 |

表中完整版本在已见划分 J 为 66.0 与 F 为 71.5，在未见划分 J 为 71.8 与 F 为 74.3，空集 S 为 0.015。去掉先验后已见 J 降至 64.4 与 F 降至 69.7，未见 J 降至 71.1 而 F 微降至 74.2，空集 S 仍为 0.015。再去掉蒸馏后已见 J 降至 63.9 与 F 降至 69.0，未见 J 降至 70.3 与 F 降至 73.3，空集 S 升至 0.017。这说明先验主要稳定已见划分的目标选择，蒸馏的全局上下文对两个划分都有增益，空集相差 0.002 也表明全局偏置有助于抑制无目标时的误响应。

为理解数值差异的来源，再看注意力可视化的版式与对照条件。左侧上行为原始帧而下行为真值掩膜，中间为无偏置竞争的注意力与掩膜，右侧为有偏置竞争的注意力与掩膜。顶部指代要求为第一个发声物体，真值指向左侧钢琴的大块区域。该对照保持视频帧与指代语句不变，只改变是否使用偏置竞争。

[![原论文 Figure 6：Attention visualization for the biased competition ablation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4ad81cba2994/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/4ad81cba2994/figure-6.png)

*论文图 6：有无偏置竞争的注意力与掩膜对比：长笛干扰下钢琴目标的恢复情况（原论文 Figure 6）。*

有偏置竞争时模型能抑制声音更显著的干扰物。中间列无偏置竞争时上行高响应落在右侧长笛处，下行掩膜仅剩一条细亮带，说明注意力被长笛吸走。右侧有偏置竞争时上行高响应回到左侧钢琴，下行掩膜恢复出大块钢琴形状，与左下真值更接近。钢琴本身与前方人物深色裙摆部分融合而视觉欠显著，更易被忽视。这种抑制并不意味着所有干扰都被消除，后文暗光下相邻发声体混淆与珍珠耳环细粒度属性失败仍说明局限。

#### 稀疏提示、稠密提示的分工

下表比较同时保留两种提示嵌入与只保留其一的版本。稠密视觉提示由轻量卷积加平均池化得到并送入特征金字塔颈部，稀疏语义提示由线性映射加词元平均与广播得到并注入掩膜解码器。两者在解码器不同层级分阶段注入，高层融合结果进入靠前解码块，低层结果靠近最终掩膜预测。

| Sparse Embedding | Dense Embedding | Seen J | Seen F | Unseen J | Unseen F | Null S |
| --- | --- | --- | --- | --- | --- | --- |
| ✓ | ✓ | 66.0 | 71.5 | 71.8 | 74.3 | 0.015 |
|  | ✓ | 65.1 | 70.7 | 70.8 | 73.7 | 0.019 |
| ✓ |  | 62.7 | 69.5 | 70.3 | 73.5 | 0.022 |

该对照保持其余模块不变，同时使用两种提示时已见 J 为 66.0 与 F 为 71.5，未见 J 为 71.8 与 F 为 74.3，空集 S 为 0.015。只保留稠密提示时已见 J 为 65.1 与 F 为 70.7，未见 J 为 70.8 与 F 为 73.7，空集 S 为 0.019。只保留稀疏提示时已见 J 降至 62.7 与 F 降至 69.5，未见 J 为 70.3 与 F 为 73.5，空集 S 为 0.022。稠密提示对稳定掩膜形状更直接，稀疏提示提供高层语义互补，两者共同使用效果最好。这里已见 J 相差 3.3 个百分点是两种提示取舍不同时一起产生的差别，不能重复算到先验或蒸馏头上。此处 J 与 F 越大越好而 S 越小越好，因此 0.022 差于 0.015。

#### 蒸馏词元、损失设计的权衡

下表考察蒸馏词元数量的影响。词元压缩器把最高层视觉特征压缩为紧凑的全局词元，再共享给各级偏置竞争融合模块作全局偏置。词元先与顶层特征做交叉注意力提取线索，再经多层感知机细化。完整版本使用 4 个维度为 512 的词元，这里对比减至 2 个与增至 8 个的变化。缓存记忆的影响不在该表内，后文用正文报告的数值另行说明。

| Number of distilled tokens | Seen J | Seen F | Unseen J | Unseen F | Null S |
| --- | --- | --- | --- | --- | --- |
| 8 | 65.2 | 70.6 | 72.1 | 75.0 | 0.014 |
| 4 | 66.0 | 71.5 | 71.8 | 74.3 | 0.015 |
| 2 | 64.3 | 70.0 | 70.7 | 74.1 | 0.015 |

使用 4 个词元时已见 J 为 66.0 与 F 为 71.5，未见 J 为 71.8 与 F 为 74.3，为整体较均衡的选择。减至 2 个时已见 J 降至 64.3 与 F 降至 70.0，未见 J 为 70.7 与 F 为 74.1，说明过少词元会形成全局上下文瓶颈。增至 8 个时未见 J 升至 72.1 与 F 升至 75.0，但已见 J 回落至 65.2 与 F 回落至 70.6，空集 S 为 0.014。更多词元能增强未见划分的泛化，但也会引入冗余而损害域内判别，因此不能把合并平均趋势当作逐组都最优的结论。

下表考察损失项的贡献。空间感知语义对齐损失把每帧语义流平均为锚点，使其靠近前景原型而远离最相似的 10 个背景词元。正交正则鼓励不同蒸馏词元编码互补的全局偏置而非冗余响应。这里对比完整版本与去掉对齐损失的版本，以及再去掉正交正则的版本。

| Method | Seen J | F | Unseen J | F | Null S |
| --- | --- | --- | --- | --- | --- |
| Full | 66.0 | 71.5 | 71.8 | 74.3 | 0.015 |
| w/o LSASA | 65.2 | 70.5 | 70.7 | 73.8 | 0.016 |
| w/o LSASA + Lorth | 64.8 | 70.0 | 70.4 | 73.7 | 0.016 |

去掉对齐损失后已见 J 降至 65.2 与 F 降至 70.5，未见 J 降至 70.7 与 F 降至 73.8。再去掉正交正则后已见 J 降至 64.8 与 F 降至 70.0，未见 J 为 70.4 与 F 为 73.7，说明对齐增强前景背景可分性而正交让词元互补。缓存记忆按正文报告，保留缓存记忆时已见 J 为 66.0 与空集 S 为 0.015，去掉后已见 J 为 65.9 而空集 S 升至 0.023，相差 0.008，未见 J 由 71.8 降至 70.6。空集多为静音而帧间音频几乎不变，历史均值提供的稳定语义有助于抑制误响应。所给材料未见附录。

### 冻结边界、失败模式与复现前提的适用范围

适用边界首先来自冻结假设，Hiera 视觉主干与文本编码器与音频编码器与 SAM2 掩膜解码器在训练中保持冻结，可学习部分集中在先验解码器与跨模态融合模块与视觉标记蒸馏与提示投影与对齐分支。若解冻主干或更换视觉骨干，原文报告的增益与空集抑制表现不再直接适用。输入侧同样有明确假设，视频为 10 秒时长并按每秒 1 帧采样，音频为对应的 10 秒波形，若改变帧率或音频切分，缓存记忆中的历史均值与广播维度都需要重新适配，否则时序增强逻辑无法直接沿用。

数据集划分进一步限定了结论的适用范围，基准共含 4000 个视频片段与 20000 条指代表达，其中训练集为 2908 个视频，验证集为 276 个视频，测试集为 818 个视频，未见类划分引入 13 个训练中未出现的类别，空集划分要求目标不存在时输出空掩膜。训练时对所有帧给出提示以保证帧级监督，推理时只提示第一帧，后续帧依赖记忆传播，若首帧存在遮挡或目标缺席，误差可能沿时间累积，空集首帧的处理尤其需要谨慎。

失败情形与原文自述的短板相互印证，第一例处于昏暗环境，人体姿态难以分辨，视觉线索不可靠，模型把附近两个发声体一并分割，未能把正确目标与相邻候选分开，说明低照度下的区分能力仍然有限。第二例处于人群拥挤场景，多个候选均为人物，判别依据是珍珠耳环这类细小属性，模型更依赖显著视觉证据，未能稳定选中正确目标，说明对细粒度指代表达的推理仍然偏弱，这与原文承认的轮廓精修不足与复杂语义推理偏弱是一致的。

原文同时承认在 F 分数上仍有差距，并把未来工作指向更强的边界感知解码与更深层次的大模型推理结合，以兼顾轮廓精度与复杂场景的语义理解，而不是在当前冻结框架内继续堆叠提示。从复现角度看，论文正文未给出可验证的代码与权重获取方式，读者应以原文披露为准，不宜默认已有公开实现或可直接运行。推理耗时与显存占用等工程指标在正文中亦未披露，无法据此估计部署代价。所给材料未见附录，超出正文的细节只能记为原文未披露，复现时须回到原文核对冻结范围与采样设置。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：每视频 10 秒按 1 秒 1 帧采样共 T = 10，输入帧尺寸 1024 × 1024，音频采样率 44.1 kHz，64 通道对数梅尔谱，跳步 320，窗长 1024，频率范围 50–8000 Hz，音频嵌入维度 1024，文本嵌入维度 768，蒸馏 token 数 4 且维度 512，对齐特征下采样至 64 × 64，难背景取 top-k 10，延迟与 RTF 原文未披露。
- **训练与评测数据**：Ref-AVS 基准共 4,000 个视频片段总时长 10 秒与 20,000 条指代表达，训练 2,908 个视频，验证 276 个视频，测试 818 个视频，测试再分可见 292 例与不可见 269 例另加 13 个训练未见类与空集 257 例，空集要求输出空掩膜。
- **算力与训练耗时**：单张 RTX 5880 Ada GPU 训练 15 个轮次，批大小 1，优化器为 AdamW，未披露多卡与总时长，推理硬件配置原文未披露。
- **核心超参数与配置**：基础学习率 5 × 10-5，前 5% 迭代线性预热起始系数 0.1 后余弦退火，损失权重 λSASA ∶ λKL ∶ λorth = 5 ∶ 1 ∶ 1，缓存记忆系数 β = 1，蒸馏 token 数 4，对齐温度 τ 具体数值原文未披露。
- **推理速度与部署开销**：训练时对所有帧给出提示做帧级监督，推理时仅提示第一帧后续依靠 SAM2 记忆传播，参数量与显存与 RTF 与首帧延迟原文未披露。
- **开源产物与协议状态**：本次收到的证据清单未绑定可验证的作者代码与权重与数据链接，不能声称代码或模型或演示已公开，复现需按正文自行实现。
- **附录与补充材料要点**：所给材料未见附录，仅能依据正文与收到的表行与图像像素说明冻结范围与超参，缺失维度与阈值不补。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：可见 J 66.0 超越 AURORA 63.2 与 SAM2-LOVE 43.5，未见 J 71.8 超越 SAM2-LOVE 66.5 与 AURORA 69.7，混合 J 与可见 J&F 最优。

- 核心优势：去掉模态先验可见 J 从 66.0 降至 64.4、F 从 71.5 降至 69.7，去掉缓存记忆空 S 从 0.015 恶化至 0.023，组件贡献方向一致可核对。

- 主要短板：未见 F 74.3 落后于 Omni-R1 的 77.0、未见 J&F 落后于 74.2，空 S 0.015 差于 VoCa 的 0.005 与 EEMC 的 0.007，SOTA 不含精修与空抑制。

- 主要短板：蒸馏与正交正则仅报告与先验及 SASA 联合去掉差异而无法单独归因，且 MPD 依赖 Qwen3-omni 软标签准确率未报告，可靠性未经独立验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
