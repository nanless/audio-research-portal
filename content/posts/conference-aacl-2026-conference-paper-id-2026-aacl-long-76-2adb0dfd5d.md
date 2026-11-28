---
title: "State-Anchored Complete-View Distillation for Robust Conversational Multimodal Emotion Recognition"
date: 2026-11-28
draft: false
description: "针对缺失与不可靠非言语观察，CoRe-KD 以冻结完整视图教师提供预测与融合及模态专属状态参考，用状态锚定保持证据并用目标保持冲突视图降低供体偏置，在 IEMOCAP 与 MELD 固定与随机缺失下取得一致增益而推理仅保留单个学生。"
tags: ["知识蒸馏", "多模态学习", "语音", "语音情感识别"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "完整视图状态锚定与冲突暴露如何支撑鲁棒对话多模态情感识别"
paper_digest_original_title: "State-Anchored Complete-View Distillation for Robust Conversational Multimodal Emotion Recognition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.76"
paper_digest_workbench_source_sha256: "bdc4e02a70fb4005cb4534cb7bc4f38e7654f283200419b5c359184fc0179d7a"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.aacl-long.76/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.aacl-long.76.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对缺失与不可靠非言语观察，CoRe-KD 以冻结完整视图教师提供预测与融合及模态专属状态参考，用状态锚定保持证据并用目标保持冲突视图降低供体偏置，在 IEMOCAP 与 MELD 固定与随机缺失下取得一致增益而推理仅保留单个学生。"
paper_digest_reader_sections: [{"heading":"对话情感识别在缺失与错位观察下面临的双重困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"完整视图作参考的双路蒸馏总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"位置尺度状态对齐与目标保持冲突暴露如何协同","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"固定与随机缺失协议下的主结果与机制证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"状态尺度项与供体构造及开销的受控检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现核对及工程选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Shcool of Software Technology, Zhejiang University"],"name":"Zhaoyan Pan"},{"affiliations":["Shcool of Software Technology, Zhejiang University"],"name":"Xiangdong Li"},{"affiliations":["Shcool of Software Technology, Zhejiang University"],"name":"Wenke Wu"},{"affiliations":["Shcool of Computer Science and Technology, Zhejiang University"],"name":"Mengting Ma"},{"affiliations":["Shcool of Software Technology, Zhejiang University"],"name":"Ye Lou"},{"affiliations":["Shcool of Software Technology, Zhejiang University"],"name":"Ji Zhou"},{"affiliations":["Shcool of Software Technology, Zhejiang University"],"name":"Jiatong Pan"},{"affiliations":["Shcool of Software Technology, Zhejiang University","Shcool of Computer Science and Technology, Zhejiang University"],"name":"Wei Zhang"}]
paper_digest_abstract_sha256: "042e23da170d7d74aa049b77ae54d7e622d79adcb13914eda3d64ee7f8dad52c"
paper_digest_sidecars: {"citation.bib":{"sha256":"1458fdaad35139fec4c35e639ef509b95d59fa81e75c5f950dbe38b0cac23864","url":"/audio-research-portal/client/papers/2026-11-28/conference-2adb0dfd5d4e4777eec3331a/citation.bib"},"citation.json":{"sha256":"f7527a69dc89c60b0bc3abc97b0789af79d23459389820f122841dab03d5813b","url":"/audio-research-portal/client/papers/2026-11-28/conference-2adb0dfd5d4e4777eec3331a/citation.json"},"citation.ris":{"sha256":"1f903c7162c6023d163ffa79a34b2971b6af826865a6f2ad0567226d607d2a5c","url":"/audio-research-portal/client/papers/2026-11-28/conference-2adb0dfd5d4e4777eec3331a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7745efadb385aa6ffedafa18579a9b7ae2ac1243a3ee6dc0d8a72c32193dcaca","url":"/audio-research-portal/client/papers/2026-11-28/conference-2adb0dfd5d4e4777eec3331a/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.76"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.aacl-long.76"
paper_digest_conference_doi: "10.18653/v1/2026.aacl-long.76"
paper_digest_conference_record_url: "https://aclanthology.org/2026.aacl-long.76/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.aacl-long.76.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8313ca9224b2b9711c9f394c41ced42a3cf62121b4381b353688d93aac83aad1"
paper_digest_api_reader_plan_sha256: "ed443228e006201133a51a8449b4217617e3745da0b2b5d2d40618e1b5d4ab42"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "732c28cdaa2332bc1064e69af98f67e848245e83bfe3c8673dfa3795a81f4f59"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c8d39e7cdd6c4f2993068b02c72f7f15f5cbd852031758794ad4231c4192c90d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4a41b3954cf3c0a2570de8073fa24652f6361f6e9c6277fc264d369789ee01d6"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6ff66b526964858eb9f885298395804a21ee26157b2db1133d8d3a75acb0d8df"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 完整视图状态锚定与冲突暴露如何支撑鲁棒对话多模态情感识别

> 英文题目：*State-Anchored Complete-View Distillation for Robust Conversational Multimodal Emotion Recognition*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.76`
> DOI：`10.18653/v1/2026.aacl-long.76`
> Track：AACL 2026 Long




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.76/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.76.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 8.2/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zhaoyan Pan：Shcool of Software Technology, Zhejiang University
- Xiangdong Li：Shcool of Software Technology, Zhejiang University
- Wenke Wu：Shcool of Software Technology, Zhejiang University
- Mengting Ma：Shcool of Computer Science and Technology, Zhejiang University
- Ye Lou：Shcool of Software Technology, Zhejiang University
- Ji Zhou：Shcool of Software Technology, Zhejiang University
- Jiatong Pan：Shcool of Software Technology, Zhejiang University
- Wei Zhang：Shcool of Software Technology, Zhejiang University；Shcool of Computer Science and Technology, Zhejiang University

## 📌 核心摘要

**问题与瓶颈：** 对话多模态情绪识别以目标话语为对象，输入为对话上下文中的语言、声学与视觉三路观测，输出为话语级情绪标签。当任一模态缺失或部分可得时，模型须在固定缺失与随机缺失条件下保持可靠预测。现有缺失模态重建路线试图补全不可得输入，但在对话语境中同一文本可对应多种合理音视频实现，条件均值式补全易平均掉情绪相关非言语证据。仅蒸馏教师输出的路线又使融合层与模态专属层面的完整视图证据缺乏显式约束。同时，可得非言语线索可能因说话人歧义、延迟反应或时间错位而与目标语义不一致，直接依赖全部观测并不可靠。

**核心思路与方法架构：** 与重建缺失原始输入或只匹配教师对数几率的最接近基线相比，增量在于把完整视图当作三级结构化参考并以状态锚定与冲突正则联合训练。单条样本追踪如下：教师在干净三模态输入上经模态内与模态间 Transformer 编码得到目标位置表示，经门控融合与高斯启发状态头输出预测分布、融合状态与模态专属状态并在学生训练时冻结。学生在缺失条件下只编码可用模态，经独立参数状态头得到位置向量与对角精度，经专家乘积融合得到融合状态并经分类器输出预测。对不可得模态，轻量状态解码器从融合位置与可用性指示直接预测教师侧模态状态，避免寻找唯一原始补全。实现上对话按整段填充处理，IEMOCAP 与 MELD 隐层为 1024 维、CMU-MOSEI 隐层为 256 维、状态均为 256 维，教师冻结而学生、解码器与分类器更新，推理仅保留学生编码器、状态头、融合与分类器而丢弃教师、解码器与供体构造。

**关键实验与核心代价：** 任务为分类，以准确率与加权 F1 为指标并以 F1 为主，不涉及语音质量主观分与神经代理指标。在 IEMOCAP-6 固定缺失完整视图条件下，CoRe-KD 加权 F1 为 74.74%，高于表内最强基线 Corr-KD 的 72.64%。随机缺失率 0.7 时，CoRe-KD 准确率与 F1 为 68.45% 与 68.30%，高于 ComP 的 57.98% 与 56.42%。MELD-7 固定缺失完整视图下，CoRe-KD 准确率与 F1 为 68.85% 与 67.41%，高于 LNLN 的 66.69% 与 65.86%。平均 F1 上，IEMOCAP-6 固定与随机分别领先次强 3.57 与 6.22 个百分点，MELD-7 分别领先 1.90 与 2.08 个百分点。机制诊断显示融合状态漂移平均降低 92.6%，对应平均提升 27.2 个百分点，目标保持冲突下供体标签拒绝率从 69.3% 变为 96.5%。代价上学生训练时间从 0.14 h 变为 0.40 h，增幅为 183.3%，推理延迟从 28.8 ms 变为 30.3 ms，增幅为 5.2%，部署参数增加 8.3 M，占比为 9.4%。

**适用边界与深读导览：** 结论成立依赖以完整三模态训练并冻结教师，训练缺完整观测即不成立。非言语冲突暴露仅覆盖批内异标签供体替换音频、视觉或两者，论文明确承认未穷举真实异步、噪声与缺损。高斯启发状态仅作匹配表示而非校准后验，尺度项作用须结合消融理解。CMU-MOSEI 仅作话语级泛化检查，随机 0.6 到 0.7 未保持最优而接近最强基线。欲复核融合推导、状态距离与冲突边际解释可查正文第 3 节与附录 D，欲核对消融、教师泛化与冲突诊断可查表 3、表 4 与附录 E、K，附录 B 给出 5 个随机种子均值与标准差及掩膜控制。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 对话情感识别在缺失与错位观察下面临的双重困难

对话多模态情感识别需要从对话上下文与语言、声学、视觉观察中推断目标话语的情感标签。形式上记对话为话语序列，目标为第 i 个话语的标签，条件 c 规定哪些模态可用，仅可用集合中的特征参与预测，完整视图包含全部 3 个模态，否则为不完整视图。评测以 IEMOCAP 的 4 类与 6 类协议及 MELD 的 7 类协议为主，CMU-MOSEI 仅作话语级补充检验。

固定缺失协议保留 7 种可用子集并作用于全部测试样本，随机缺失协议按 0.1 至 0.7 的缺失率逐样本采样并至少保留一个模态。已有路线大致分为重建缺失表示、蒸馏完整视图知识、估计可靠性与路由观察 3 类，前者补全输入，后者传递输出或关系，第三类加权可信模态。这些思路在缺失可唯一恢复且观察均与目标一致时有效，在对话中则遇到两个更具体的统计与物理瓶颈。

为理解后文设计，先看示意图左侧 4 轮对话与右侧两个面板的对应关系，注意同一文本在不同非言语实现下的预测分歧，以及异步观察箭头指示的偏移方向。

[![原论文 Figure 1：Panel (a) shows two issues: missing nonverbal cues lead to non-unique recovery, as the same…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/d47dc94f92a1/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/d47dc94f92a1/figure-1.png)

*论文图 1：对话示例与两类困难示意：同句多重非言语补全与异步错位线索（原论文 Figure 1）。*

左上与右上共同说明非唯一恢复，同一文本 Thanks, I can do it. 的真值为喜，但微笑表情与兴奋语调对应喜，失落表情与平淡语调对应悲，语言上下文不能唯一确定缺失的声学视觉实现。若只重建原始输入或只蒸馏输出分布，融合层与模态专属层的完整视图证据仍可能欠定。右下说明目标不一致证据，异步观察使可用非言语线索与目标语义矛盾，预测由喜偏移至悲，直接信任全部观察并不可靠。

由此中心问题不是如何猜出唯一缺失内容，而是如何在缺失时保持融合与模态专属层面与情感相关的完整视图证据，又如何在不可靠时不被目标不一致的非言语证据带偏。这直接引出用完整视图作结构化参考，并在训练中主动暴露于受控冲突视图的总体思路。

### 完整视图作参考的双路蒸馏总体流程

与最近重建输入或主要传递教师输出的基线相比，实质增量在于把完整视图当作三层任务参考，而非待补全的原始信号。冻结教师同时提供预测分布、融合状态位置与尺度、模态专属状态 3 类监督，学生不再被要求生成唯一的原始音频视觉补全。保留的是教师预测通路中的状态接口，替换的是逐样本重建目标，新增的是目标保持的非言语冲突正则。

信号规格全部基于话语级预提取特征，提取器冻结，仅训练对话编码器与投影及状态头与融合及分类器。隐藏维度在 IEMOCAP 与 MELD 为 1,024，在 CMU-MOSEI 为 256，高斯状态维度为 256，模态内与模态间 Transformer 各 1 层 8 头。对话按整段填充处理，最大位置长度为 512，最大序列长度在 3 套数据上分别为 110 与 33 与 87，位置与说话人嵌入按数据集配置。

沿图中自上而下与自左而右的箭头阅读，先看教师完整观察经 3 路 Transformer 与状态头汇合，再看学生不完整观察与中部对齐模块的连接，最后注意底部图例区分训练与推理数据流。

[![原论文 Figure 2：Overall framework of CoRe-KD.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/d47dc94f92a1/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/d47dc94f92a1/figure-2.png)

*论文图 2：完整视图教师与缺失视图学生双路框架及对齐与冲突训练路径（原论文 Figure 2）。*

上路教师接收完整语言声学视觉输入，经各自 Transformer 与高斯状态头得到模态状态，再经专家乘积融合得到融合状态并经分类器得到对数几率与预测。下路学生接收经缺失采样器处理的条件视图，结构与教师相同但参数独立，得到条件融合状态与预测。中部右侧对齐预测与融合状态及缺失模态状态，中部左侧经同批供体交换构造冲突视图，仅学生编码器与状态头与融合及分类器在推理保留。

取一个目标话语为贯穿样本，其语言声学视觉先映射到共享隐藏空间并叠加位置与说话人嵌入，再经模态内自注意力编码上下文，经模态间注意力吸收跨模态信息并选出目标位置表示，经门控加权得到增强表示。高斯头输出 2d 向量并拆为均值与对数方差，方差裁剪至负 6 至 2 后计算尺度与精度，可用模态按精度加权融合，单位先验精度 1 在模态很少时稳定融合。缺失模态由轻量解码器从融合位置尺度与可用指示出发预测教师侧对应状态，无需恢复原始特征。

### 位置尺度状态对齐与目标保持冲突暴露如何协同

#### 状态表示与融合分工

教师与学生共享位置尺度状态接口但参数互不共享。学生对每个可用模态编码目标话语表示并映射为对角高斯状态与精度，教师在干净完整视图上同样输出对数几率、预测分布、融合状态与各模态状态。状态头输出均值向量与对数方差向量并按区间裁剪后换算尺度与精度，学生侧与教师侧及解码器侧均用同一参数化但参数各自独立。预测匹配用带温度 \( \tau = 2 \) 的散度，状态匹配用均值与尺度平方差按维度平均的平方 2-沃瑟斯坦形式，同时约束位置与结构。

可用集合按专家乘积规则融合，精度越高对融合位置影响越大。融合目标可看作精度加权估计，各项残差按精度开方加权再加单位先验，梯度为零即得融合位置与方差。先验项对应零均值单位精度，在可用模态很少时仍能稳定融合。融合状态记为完整高斯状态，教师融合来自全部 3 个模态，学生融合仅来自当前条件下的可用子集，不可用模态不进入求和。

#### 3 路锚定执行过程

完整视图状态锚定同时约束三处输出。预测锚定为监督交叉熵加完整视图预测蒸馏，使不完整视图决策仍受完整视图引导，蒸馏权重 \( \lambda_{kd} = 1.0 \)。融合状态锚定拉近学生融合状态与教师融合状态，权重 \( \lambda_{state} = 0.5 \)。缺失模态状态锚定对每个不可用模态用轻量解码器预测教师侧对应状态并在缺失集合上平均，权重 \( \lambda_{mstate} = 0.5 \)，缺失集合为空时该项取零。三项条件从训练观察条件中采样，期望覆盖固定与随机两类不完整视图。

缺失模态解码器输入由学生融合位置与模态可用指示拼接而成，输出同样拆为均值与对数方差并经相同裁剪与换算得到高斯状态。该设计避免重建原始波形或原始特征，只要求在任务通路的状态空间中复现教师侧证据。当条件分布呈多峰时，条件均值重建可能平均多个合理补全而稀释标签相关证据，状态锚定则直接对齐融合与模态 2 级任务证据。固定子集视图与随机比率视图共同训练学生，不设干净视图学生分支。

#### 冲突视图与训练推理划分

非言语冲突暴露保持目标语言与目标监督不变，仅替换声学或视觉或两者。供体为同批中标签不同的样本，若批内无异标签样本则跳过该目标，替换子集 \( B = \{\{a\}, \{v\}, \{a, v\}\} \) 从三者中均匀采样。冲突视图损失仍用目标标签的交叉熵，原文实现不加冲突视图蒸馏与显式边际损失，采样概率为 0.2。由于供体标签是非目标类，交叉熵求和中包含供体项，最小化该损失隐含增大目标对数几率与供体对数几率之差，形成目标压过供体的边际正则。

训练时教师先在干净数据上收敛后冻结，学生同时见到固定子集视图与随机比率视图及冲突视图，随机缺失率从 0.1 到 0.7 采样并保证至少保留一个模态。优化用 Adam，学习率取 1e-5，权重衰减取 1e-5，批量取 16，对话基准训练 150 轮，5 种子均值报告，硬件为 4 张 24 GB 显存。推理丢弃教师与缺失状态解码器及供体构造，仅保留学生编码器与状态头与融合及分类器，因此为单学生推理模型。

### 固定与随机缺失协议下的主结果与机制证据

评测以准确率与加权 F1 报告，主指标为加权 F1，MELD 的恐惧与厌恶样本很少故更看重 F1。固定协议含声学单模态与视觉单模态及语言单模态等 7 种条件，随机协议缺失率从 0.1 至 0.7 并保证至少一模态可用，同一种子下所有方法用相同掩码。基线覆盖重建类的 IMDer 与 LNLN、蒸馏与专家类的 Corr-KD 与 MoMKE、适配提示类的 MCULoRA 与 ComP，可替换特征时与本文方法一致，蒸馏类尽可能共享同一完整视图教师。

#### 特征维度与公平性前提

下表列出 3 套特征的原始维度与组织层级，用于核对后续张量宽度与公平性前提。

| Dataset | Language | Acoustic | Visual | Feature Level |
| --- | --- | --- | --- | --- |
| IEMOCAP | 1024 | 1582 | 342 | Utterance |
| MELD | 768 | 768 | 768 | Utterance |
| CMU-MOSEI | 1024 | 512 | 1024 | Utterance |

3 套特征均为话语级且提取器冻结，IEMOCAP 为语言 1,024 与声学 1,582 与视觉 342，MELD 3 模态均为 768，CMU-MOSEI 为语言 1,024 与声学 512 与视觉 1,024。IEMOCAP 文本来自微调 RoBERTa-Large 末层表示，声学来自 openSMILE，视觉来自 DenseNet 面部帧，MELD 与 MOSEI 亦用各自固定编码器。学生仅训练对话编码器与投影及状态头与融合及分类器，缺失实验通过可用性掩码实现而不改变底层特征管线。

#### 平均增益与补充检验

主结果在 IEMOCAP-6 全部固定与随机条件下取得最优，在 MELD-7 全部固定条件与全部随机比率下取得最优。平均 F1 相对最强基线在固定缺失下提升 3.57 与 1.90 个点，在随机缺失下提升 6.22 与 2.08 个点，缺失越重优势越大。完整视图条件同样最优，说明鲁棒训练未牺牲全模态性能。CMU-MOSEI 在固定条件与 0.1 至 0.5 比率最优，0.6 与 0.7 接近最强基线，平均 F1 在固定下提升 2.16 个点，随机下总体相当。

#### 机制分析：状态漂移与偏置拒绝

阅读左图时注意纵轴漂移越低越好且横轴为随机缺失率，阅读右图时注意纵轴拒绝率越高越好且横轴为 3 类冲突视图，对比 5 条曲线与 5 组柱形的相对位置。

[![原论文 Figure 3：Mechanism analysis on IEMOCAP-6.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/d47dc94f92a1/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/d47dc94f92a1/figure-3.png)

*论文图 3：随机缺失下状态漂移与冲突视图下供体偏置拒绝率机制分析（原论文 Figure 3）。*

左图显示完整方法在各缺失率下漂移约 0.2 且基本平坦，去除状态锚定后约 0.6，去除冲突暴露后约 1.0，仅预测蒸馏与去除状态项则在 4 至 6 区间，平均低 92.6%。右图显示完整方法在声学与视觉及两者联合冲突下拒绝率分别为 96 与 98 与 95，平均由 69.3% 升至 96.5%，平均增加 27.2 个百分点。这些诊断基于同一教师状态接口定义，须与外部 F1 及受控比较一并解读，不单独作为证明。

下表从任务 F1 角度检验目标保持冲突视图下的保持能力，与状态空间拒绝率形成互补。

| Method | A-conflict | V-conflict | AV-conflict | Avg |
| --- | --- | --- | --- | --- |
| KD only | 61.76 | 73.32 | 60.26 | 65.11 |
| CoRe-KD | 63.69 | 72.87 | 62.71 | 66.42 |

在所展示的两行对比中，完整方法在声学冲突由 61.76 升至 63.69，在视听联合冲突由 60.26 升至 62.71，平均由 65.11 升至 66.42，但在视觉单冲突由 73.32 略降至 72.87。该未胜出项说明增益主要来自声学与联合冲突，对纯视觉冲突的保持能力仍有限，须与状态空间指标互相印证而非只看平均值。

### 状态尺度项与供体构造及开销的受控检验

消融在 IEMOCAP-6 上进行，完整模型在各变体中最强。去除完整锚定或预测监督下降最大，去除融合状态与缺失模态状态及冲突暴露在多数条件也有下降，说明 3 类监督分工互补。附录进一步在相同骨干与特征及缺失视图下对比仅预测蒸馏、隐状态回归、原始特征重建、确定性位置匹配，表明增益并非一般辅助匹配可解释。

#### 尺度项作用

下表隔离高斯状态中尺度项的作用，对比仅匹配位置均值与同时匹配位置与尺度的差异。

| Variant | Fixed Avg F1 | RMFM Avg F1 | High-Missing Avg F1 |
| --- | --- | --- | --- |
| Match µ only | 60.22 ± 0.43 | 69.65 ± 0.40 | 67.54 ± 0.25 |
| Match µ, σ | 62.85 ± 1.41 | 71.04 ± 0.76 | 69.26 ± 1.32 |

同时匹配位置与尺度在固定平均由 60.22 升至 62.85，在随机平均由 69.65 升至 71.04，在高缺失平均由 67.54 升至 69.26，分别提升 2.63 与 1.39 与 1.72 个点。两行三列均为后者较高，标准差与对照相当，说明尺度提供超出点向量回归的结构信息，而非正则堆叠的偶然波动。

#### 供体敏感性与开销

下表检验供体选择策略变化时任务 F1 与拒绝率的稳定性，注意最后一列为状态靠近目标锚的比例。

| Donor Type | A-conflict | V-conflict | AV-conflict | Rej. Rate |
| --- | --- | --- | --- | --- |
| Random different-label donor | 63.69 | 72.87 | 62.71 | 95.36 |
| Same-speaker donor | 64.17 | 72.95 | 62.56 | 94.38 |
| Same-dialogue donor | 63.46 | 73.34 | 62.87 | 82.61 |
| Semantically close donor | 63.60 | 72.87 | 62.38 | 85.85 |

3 类冲突 F1 随供体构造变化不大，声学冲突在 63.46 至 64.17 之间，视觉冲突在 72.87 至 73.34 之间，联合冲突在 62.38 至 62.87 之间。拒绝率则对同对话 82.61 与语义相近 85.85 更难，低于随机异标签 95.36 与同说话人 94.38，但对应 F1 仍接近随机设置。没有一种供体在三列 F1 同时最高，说明鲁棒性并非某一任意构造的假象，也未穷举真实异步全部形态。

下表对比训练与推理开销，用于判断额外蒸馏与冲突训练的部署代价。

| Item | Teacher | CoRe-KD | Change |
| --- | --- | --- | --- |
| Training time | 0.14 h | 0.40 h | +183.3% |
| Inference latency | 28.8 ms | 30.3 ms | +5.2% |
| Added parameters | – | 8.3M | +9.4% |

学生训练时间由 0.14 h 增至 0.40 h，增幅为 183.3%，推理延迟由 28.8 ms 增至 30.3 ms，增幅为 5.2%，部署参数增加 8.3M，占比为 9.4%。附录说明教师含 84.8M 参数且训练一次，部署模型为 88.0M，教师计算不进入推理，主要代价集中在训练阶段。

#### 表示可视化

对比左右两幅散点中 6 种颜色点团的聚集与混杂程度，注意叉形标记的类别中心位置与悲伤与兴奋等区域的分离差异。

[![原论文 Figure 4：t-SNE visualization on IEMOCAP-6 under RMFM with missing rate 0.5.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/d47dc94f92a1/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/d47dc94f92a1/figure-4.png)

*论文图 4：随机缺失率为 0.5 时融合表示的类别分布对比（原论文 Figure 4）。*

在随机缺失率为 0.5 的 IEMOCAP-6 融合表示中，右侧完整方法比左侧相关性蒸馏类别结构更清晰，部分情绪区域混杂较轻。该图仅作定性补充，须与随缺失率单调下降的定量 F1 一并理解，不单独证明表示可分性。

### 假设边界与复现核对及工程选型建议

#### 适用前提与表示局限

方法依赖完整多模态观察训练冻结教师，推理虽仅用学生，但缺少完整数据的场景无法复现教师参考。教师先在干净语言、声学与视觉观察上训练收敛后冻结，学生则在固定缺失、随机缺失与冲突辅助视图上优化，不设额外干净视图学生分支。训练时教师始终接收干净完整视图并给出预测与融合及模态 3 级参考，学生编码器处理条件特定视图。缺失比从 0.1 到 0.7 采样并保证至少一模态可用。若原始采集长期缺失某一模态，则无法构造可信完整监督，锚定目标随之缺失。

高斯状态只作实用匹配表示的位置尺度接口，不作校准概率后验，相关几何与边际解释为轻量设计直觉而非形式保证。位置项约束均值接近程度，尺度项约束离散结构接近程度，两者平均后形成状态距离。对数方差按区间裁剪后换算尺度与精度，精度加权决定融合位置，单位先验在少模态时维持稳定。融合中 1 项对应零均值单位精度先验，缺失模态直接从求和中略去，高精度模态对融合位置影响更大。实现中状态维度为 256，对话数据集隐层为 1024，话语级补充检查隐层为 256，模态内与模态间变换器各用 1 层与 8 个注意力头。该接口有助于连接完整视图参考与不完整视图预测，但不保证分类精度必然提升。

#### 未验证范围与性能边界

冲突暴露仅用目标保持的受控替换，替换集合限于声学与视觉及其联合，未覆盖真实对话中全部错位、延迟、弱对应与噪声腐蚀。构造时保持目标语言与目标监督不变，仅将被选非言语特征换为供体特征，供体标签只用于挑选与边际解读，同批无异标签时跳过该样本，冲突视图按 0.2 概率采样参与训练。供体取自同批异标签样本，同说话人与同对话及语义相近供体仅作敏感性检查，拒绝率在难例下下降而任务分数保持相近。原文明确该构造为训练期压力正则，而非对全部真实异步与失配的穷举模拟。

未验证范围包括更多缺失与噪声及自然冲突组合，MELD 低频类别绝对性能仍偏低，视觉单冲突任务 F1 未胜出，CMU-MOSEI 高缺失率仅接近最强基线。t-SNE 随缺失加重仍趋混杂，完整方法只是退化更慢。附录指出恐惧与厌恶高度欠表示，对话交互更多样且标签不均衡，补充检查不作穷举式真实失配断言。完整视图条件用于检验稳健训练是否保持全模态性能，而非仅改善不完整视图。情感标签本身具主观性与文化及说话人依赖，基准增益不可直接解读为真实内部状态识别可靠，低质量传感下部署更需谨慎。

#### 复现核对与工程取舍

复现核对以 5 个随机种子均值与相同掩码为前提，超参数与轮数及教师冻结规则见附录，特征提取器固定且缺失仅作用于掩码。语言、声学与视觉特征预先抽取并保持不变，对话按原顺序组织为模态序列，固定七子集与随机 0.1 到 0.7 比率共用同一掩码。优化用学习率为 1e-5 与权重衰减为 1e-5 及批量为 16，对话基准训练 150 轮，补充检查训练 100 轮，蒸馏温度为 2，权重分别取 1.0、0.5、0.5 与 1.0，硬件为 4 张显卡。最大位置长度为 512，最大观测序列长度在三数据集上分别为 110、33 与 87。代码与权重及数据下载均未披露，不可写为作者资源当前可用，第三方链接仅证明原文提及。附录含教师结构与状态头实现、缺失协议细节、种子稳定性、教师骨干泛化、计算开销与伦理说明，可按清单逐项核对。

工程上若对话系统常遇模态缺失或非言语不可靠，且能获得完整数据训练教师，则该单学生推理方案值得考虑，训练成本增加明显但推理延迟与参数增量较小。推理时丢弃教师、不可用状态解码器与供体构造，仅保留学生编码器、状态头、融合与分类器。完整教师含 84.8M 参数，学生训练耗时从 0.14 h 增至 0.40 h，增幅为 183.3%，部署模型含 88.0M 参数，其中状态头与融合新增 8.3M 参数，占比为 9.4%，批量推理延迟从 28.8 ms 增至 30.3 ms，增幅为 5.2%。若只有话语级数据或无法保证完整教师，或应用涉及招聘与监控及教育等高风险决策，则不应直接部署，须经领域验证与人工监督及偏置评估。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长等波形信号规格，仅给出话语级预提取特征维度与序列长度，推理延迟以每批毫秒计
- **训练与评测数据**：IEMOCAP 按 4 类与 6 类对话协议与 MELD 按 7 类多方对话为主要评测，CMU-MOSEI 作话语级补充检验，最终模型在官方训练划分上训练
- **算力与训练耗时**：全部实验在 4 张 NVIDIA RTX A5000 24 GB GPU 上运行，主结果为 5 个随机种子均值，随机缺失掩码按种子统一生成
- **核心超参数与配置**：Adam 学习率 1e-5 权重衰减 1e-5 批大小 16，IEMOCAP 与 MELD 训练 150 轮 MOSEI 训练 100 轮，温度 2，权重 1.0 与 0.5 与 0.5 与 1.0，冲突采样概率 0.2
- **推理速度与部署开销**：训练时间由 0.14 h 增至 0.40 h，推理延迟由 28.8 ms 增至 30.3 ms，部署参数增加 8.3M，教师与解码器及供体构造仅用于训练
- **开源产物与协议状态**：原文未披露代码与权重及数据下载链接，本次未发现可验证的作者资源，不可写为已公开或可直接运行
- **附录与补充材料要点**：附录给出教师结构与状态头及融合推导，位置与尺度匹配几何与冲突边际解释，受控消融与供体敏感性及开销与可视化补充，未验证真实异步全覆盖

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.2/10 | 实验充分 8.2/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.76`
- 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.76/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.76.pdf)
- DOI：`10.18653/v1/2026.aacl-long.76`
- Track：AACL 2026 Long

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：IEMOCAP-6完整视图F1达74.74%且随机0.7达68.30%，在所列5列均为表内最高且高缺失衰减显著慢于次强基线。

- 核心优势：具备预测、融合状态与不可得模态状态的直接消融及MulT与MISA教师泛化对照，同种子共享掩膜与5种子均值标准差控制公平。

- 核心优势：推理仅保留单学生链路并实测延迟28.8ms至30.3ms增幅仅5.2%，新增8.3M参数占比9.4%的轻量部署设计可核对。

- 主要短板：NCE仅依赖批内异标签供体替换音频、视觉或两者，未覆盖真实异步、噪声与缺损等更广泛失配，限制冲突鲁棒结论外推。

- 主要短板：CMU-MOSEI仅作话语级泛化检查且随机0.6到0.7未保持最优仅接近最强基线，构成明确的泛化负结果边界。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
