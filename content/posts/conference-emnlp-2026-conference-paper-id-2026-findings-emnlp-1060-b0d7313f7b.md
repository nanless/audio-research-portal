---
title: "HiGraph: Explicit Discrepancy Reasoning with Hierarchical Graph Propagation for Joint Pronunciation Assessment"
date: 2026-11-30
draft: false
description: "HiGraph 通过显式计算典型与实现差异并经音素到单词再到话语图传播，在相同流程下将复现 HMamba 的单词重读从 0.327 提升至 0.371、话语完整度从 0.248 提升至 0.339，并以前两名 93.8% 的定位命中率支持反馈定位，代价是参数量增至 5.26M 与推理延迟增至 7.84 ms 且增益集中在特定维度。"
tags: ["图神经网络", "语音", "发音评估"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "显式差异推理如何让发音评分可追溯"
paper_digest_original_title: "HiGraph: Explicit Discrepancy Reasoning with Hierarchical Graph Propagation for Joint Pronunciation Assessment"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1060"
paper_digest_workbench_source_sha256: "fad93d1e741b6817738279b30790d47d79d0d103eafed03dc5089d4740a5691c"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1060/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1060.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "发音评估"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "HiGraph 通过显式计算典型与实现差异并经音素到单词再到话语图传播，在相同流程下将复现 HMamba 的单词重读从 0.327 提升至 0.371、话语完整度从 0.248 提升至 0.339，并以前两名 93.8% 的定位命中率支持反馈定位，代价是参数量增至 5.26M 与推理延迟增至 7.84 ms 且增益集中在特定维度。"
paper_digest_reader_sections: [{"heading":"隐式融合为何难以定位失分：发音评估的三级追溯难题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双流层次图总览：控制流精炼分数，差异流传递失配","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"差异拼接与门控注入：失配如何被量化并进入高层","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"增益集中在重读与完整度：相同流程下的主结果对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"定位排序与结构必要性：消融与跨骨干检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、复现条件与选型建议：何时可用 HiGraph","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Artificial Intelligence, Korea University, Republic of Korea"],"name":"Hyunku Kang"},{"affiliations":["Department of Artificial Intelligence, Korea University, Republic of Korea"],"name":"Eunseo Choi"},{"affiliations":["Department of Artificial Intelligence, Korea University, Republic of Korea"],"name":"Ireh Kim"},{"affiliations":["Department of Artificial Intelligence, Korea University, Republic of Korea"],"name":"Chanwoo Kim"}]
paper_digest_abstract_sha256: "60918b9a94541c44bfb1ba73d5f21bbfa4b1ed4bc593985c75d1cf918e928ee9"
paper_digest_sidecars: {"citation.bib":{"sha256":"31d2684f0592d2dfa0b34e366572190a80edba528a2093469c52544794b884cd","url":"/audio-research-portal/client/papers/2026-11-30/conference-b0d7313f7ba2b80b58270515/citation.bib"},"citation.json":{"sha256":"f8d7e9707bf681f58eb5c51031755b879a5023430ec1b6b0a6eb095c582fdb64","url":"/audio-research-portal/client/papers/2026-11-30/conference-b0d7313f7ba2b80b58270515/citation.json"},"citation.ris":{"sha256":"2706c3ae88702b76d5e4769458e8ec7e8d640989fe2b8d79335b14853494b5d5","url":"/audio-research-portal/client/papers/2026-11-30/conference-b0d7313f7ba2b80b58270515/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"adf56761e7a5853e0588f6d6b3dfbf23fbb42ea8b51add20a85b895d65628d0c","url":"/audio-research-portal/client/papers/2026-11-30/conference-b0d7313f7ba2b80b58270515/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1060"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1060"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1060"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1060/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1060.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b3fe540c4ad123f0d9a5f5c77e371696d46aea62d279f1fd7973676585e94ab0"
paper_digest_api_reader_plan_sha256: "471cbc6297583f0de5cdf81fc8d2eeb46f243d7ce92fbb94747dacc9a042c2f0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f459bc1f292643e0645eed64bd370b1ae50f57339ac906eed97da05e58605f48"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "65f4a41f2a2b3f3db33a78874e7b01e1ddf9d9c2e00486b6b48eb9939426c621"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "18abec565cfaf562c0d0edb4626b1363013358ecc87ae7dadceaf7d67ed34bf6"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "92b90df0138e5316dd542199f44ffcc752f8fa51a9cbfe9fd6a5e1f787159ab9"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.gnn","label":"图神经网络"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.pronunciation-assessment","label":"发音评估"}]
paper_digest_primary_method: "图神经网络"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 显式差异推理如何让发音评分可追溯

> 英文题目：*HiGraph: Explicit Discrepancy Reasoning with Hierarchical Graph Propagation for Joint Pronunciation Assessment*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1060`
> DOI：`10.18653/v1/2026.findings-emnlp.1060`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1060/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1060.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes) → [发音评估](/audio-research-portal/papers/?concept=task.pronunciation-assessment)
- **研究方法**：[图神经网络](/audio-research-portal/papers/?concept=method.gnn)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Hyunku Kang：Department of Artificial Intelligence, Korea University, Republic of Korea
- Eunseo Choi：Department of Artificial Intelligence, Korea University, Republic of Korea
- Ireh Kim：Department of Artificial Intelligence, Korea University, Republic of Korea
- Chanwoo Kim：Department of Artificial Intelligence, Korea University, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 自动发音评估需同时预测音素、词与话语多级别分数，并能指出分数损失来自何处，这是计算机辅助发音训练可操作反馈的前提。现有联合模型虽同时使用典型发音与实际发音表示，但两者失配常被编码进共享隐层，没有保留为独立计分路径。当学习者出现替换或删除时，模型缺少局部失配的显式记录，难以追溯哪一处音素错误影响了哪一词与整句分数，结构指导不足。

**核心思路与方法架构：** 与最接近的 HMamba 基线相比，HiGraph 保留主干输入与预测头不变，增量在于增加双流图推理层，一路精炼计分表示，另一路显式计算差异并分层传播。单条话语的处理为音素输入拼接优度发音声学特征、低层原始声学特征、wav2vec2-large-xlsr-53、HuBERT-large-ll60k 与 WavLM-large 自监督学习特征及持续时长与能量，连同典型音素编号与词边界标记，经投影初始化，再经双向 Mamba 得到音素隐状态，词节点由词内平均池化初始化，话语节点由词节点平均池化初始化。差异流先在实际节点与典型节点构成的二部图上互精炼，再拼接两者及其逐元差与逐元积形成直接失配信号，经投影得到音素差异，经词内平均与词间图精炼得到词差异，再经平均与词到话语图精炼得到话语差异。学习门控在词级与话语级决定差异注入计分流的比例，分数注意力池化形成序列话语表示。原文未披露采样率与冻结策略，推断为联合训练。

**关键实验与核心代价：** 在 SpeechOcean762 上，词重读 PCC 从 0.327 变为 0.371，高于同流程复现的 HMamba 基线，话语完整度 PCC 从 0.248 变为 0.339，同样高于该基线。同一基准上音素 PCC 从 0.735 变为 0.741，词总分 PCC 从 0.718 变为 0.720，话语总分 PCC 从 0.825 变为 0.830，误读检测 F1 从 63.05 变为 63.56，诊断错误率从 53.24 变为 52.54 而降低。按迹分数排序时，排序首词包含真实误读的比例为 0.815，前两位中至少一位包含真实误读的比例为 0.938。遮蔽最高迹分数词引起的话语分数平均变化为 0.067，大于随机选择的 0.054 与最低迹分数的 0.046。主导收益依赖完整路径，任一部件缺失均回落。主要代价是可训练参数从 2.49M 变为 5.26M，每轮训练时间从 4.268 s 变为 9.889 s，单句推理时延从 3.21 ms 变为 7.84 ms。本任务不涉及听感 MOS，均为客观分数相关性与检错指标。

**适用边界与深读导览：** 结论成立前提是典型发音标签来自强制对齐，高度非母语语音的对齐误差会污染差异流，增益集中于局部失配提供有效证据的重读与完整度，对长时韵律依赖的流利度与韵律帮助较小。验证以 SO762 为主，外部仅为部分检查，迹分数是计分路径的结构证据而非声学成因解释。代码已公开，无音频试听页。欲深究双流更新与门控公式可查方法概述和架构，欲核对主结果、消融与定位细节可查实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/slp-lab-research/higraph> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 隐式融合为何难以定位失分：发音评估的三级追溯难题

自动发音评估需要为学习者的每一次朗读给出音素、单词和话语 3 个层级的质量分数，计算机辅助发音训练依靠这些分数告诉学习者哪里需要改进。在 SpeechOcean762（SO762） 这一公开基准中，同一批朗读同时带有音素级分数、单词级准确度、重读与总分，以及话语级准确度、完整度、流利度、韵律与总分，还附带实现音素标注，可同时支撑评分准确性检验与误读检测诊断对照。这种多层标注使研究者可以在同一数据条件下检验分数是否准确，以及定位结果是否与真实误读一致。

近年来层次化建模证明利用语言结构有助于评分。从 GOPT 与 3M 的多视角多粒度建模，到 HiPAMA 的多方面注意力，再到 HierGAT 的图注意力传递，研究者逐步建立音素到单词再到话语的联系。这些方法主要打磨分数表示本身，使高层分数能利用低层证据，但在表示内部同时混合声学内容与典型期望，没有把典型与实现的差异保留为独立的计分路径。因此结构信息进入了分数，却没有形成可追踪的失配通道。

另一条线索是联合建模，将声学特征与典型音素信息放在同一网络中融合。 HMamba 与 MuFFIN 都属于这一路线，在 SO762 上取得较强结果。 HMamba 以层次化双向状态空间结构为骨干，输入拼接发音优度、多种自监督表示、时长与能量特征，并加入典型音素编号与词边界标记。这种融合能利用失配相关信息参与分数计算，却把失配编码在共享隐层之中，难以指出哪一个音素偏离影响了哪一个单词分数或整句分数。

当学习者出现替换或删除时，上述隐式融合的短板更为明显。模型需要在同一组隐向量中同时记住发音内容与典型期望，失配信息容易与内容信息混杂，也没有显式记录局部失配以多大权重进入父单词与整句表示。即使单词重读分或话语完整度分下降，系统也难以说明是哪一处局部错误导致了下降，学习者得到的只是一个低分而非可操作的定位。这正是发音反馈最需要解决的归因问题，也是比较显式与隐式差异的起点。

HiGraph 把上述缺失定义为核心问题：显式计算每个音素位置的实现与典型差异，并让该差异沿音素到单词再到话语的图结构传播，用可学习的门控控制其对主评分表示的影响。这样低层失配证据与高层分数之间形成一条结构化差异路径，既参与计分，又支持事后按词排序与掩蔽检验。原文把改进声明严格限定在相同输入、相同预测头与相同训练流程下与复现的 HMamba 相比，不扩展到所有已发表结果，显著性检验也只针对这一对直接比较。

### 双流层次图总览：控制流精炼分数，差异流传递失配

下图左侧展示 HiGraph 整体数据走向，右侧展开 4 个关键部件的内部结构，阅读时可先沿左侧自下而上追踪从音频与文本到 3 级分数的主路径，再对照右侧理解每个方块内部的残差与门控计算。左侧下方同时输入学习者音频与文本提示，中间并列蓝色控制流与粉色差异流，上方经注意力池化与门控融合汇合到话语分数。右侧上方为残差异构图块，中部为双向 Mamba 块与评分回归分类模块，下方为双向 Mamba 层与门控融合块细节。

[![原论文 Figure 1：Overview of HiGraph. A hierarchical backbone first produces phone-aligned representations.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4bcf3979eaac/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4bcf3979eaac/figure-1.png)

*论文图 1：双流架构总览：左侧主路径自下而上，右侧展开图块与门控细节（原论文 Figure 1）。*

该图说明两条流的分工。控制流在音素、单词与话语节点上用图卷积精炼评分表示，边包括同词内音素全连接、音素到父词、同话语内词全连接与词到话语节点。差异流先在音素级用双部图同时精炼实现侧与典型侧，再拼接为差异输入并向词与话语传播。单词层与话语层的门控融合块将差异表示按学习得到的权重注入控制流，之后才进入单词头与话语头。这种设计保留了主干输入与预测头不变，只增加图推理层。

与最近的 HMamba 基线相比，HiGraph 保留了全部输入配置与预测头，包括 GOP 声学特征、来自 wav2vec2-large-xlsr-53、HuBERT-large-ll60k 与 WavLM-large 的自监督表示，以及低层声学、时长与能量特征，还有典型音素标识与词边界标记。改动集中在三处：新增可学习的典型嵌入表与双部精炼，新增音素到单词再到话语的差异传播，以及新增单词层与话语层的门控注入。参数量从复现基线的 2.49M 增至 5.26M，训练轮数与选优规则保持一致。

以提示句 They had to let go. 为例，该句在可视化中对应 12 个音素位置与 5 个单词。音频侧经特征提取与 3 段双向 Mamba 块得到音素对齐隐状态并初始化音素节点，文本侧典型音素序列经嵌入查表得到典型节点。第四段 Mamba 块输出经词内均值池化初始化单词节点，再经词内池化得到话语控制节点。原文未披露采样率、帧长、帧移与隐藏维度具体数值，因此此处仅描述节点与池化关系，不补充张量维度数值。

### 差异拼接与门控注入：失配如何被量化并进入高层

差异流的第一步是让实现侧与典型侧在同一图上相互感知。对每个音素位置，模型持有当前音素隐状态与对应典型类别的典型嵌入，典型嵌入来自可学习嵌入表。两类节点构成双部图并添加双向边，用共享的异构图卷积算子做一轮相互精炼，得到精炼后的实现向量与典型向量。这种相互精炼使后续差值与乘积建立在已对齐的语义空间上，而非原始输入的直接相减。

精炼后，模型将 4 个向量拼接为差异输入，包括精炼实现向量、精炼典型向量、两者逐元素差与逐元素积。差项对偏离方向与幅度敏感，替换或缺失会产生较大差值。积项对维度级一致性敏感，仍匹配的特征维度会保留较强响应。拼接向量经两层投影、GELU 非线性与 LayerNorm 回到原维度，形成音素级差异表示。该表示经词内均值池化得到词级差异节点，再经词间图精炼与词到话语池化得到话语级差异节点。

门控决定差异以多大比例进入主路径。单词层门将控制流单词表示与词级差异表示拼接后经 Sigmoid 得到 0 到 1 之间的权重，再按元素加权后加回与该词对应的音素级序列表示。话语层门对合并后的序列池化表示与话语级差异表示做同样操作。分数注意力池化先依据音素级分数与对齐到同一位置的单词准确度、重读与总分预测计算注意力权重，再加权求和得到序列话语表示，最后与图话语节点相加并注入话语差异。

控制流在音素到词到话语图上精炼评分表示，边连接同一词内全部音素对、音素到父词、同一话语内全部词对以及词到话语节点，每块先聚合邻居消息再做门控残差更新。主干音素表示拼接发音优度、自监督、时长与能量特征并叠加典型音素、位置与词边界嵌入，经 3 段音素级块初始化音素节点，词节点由词内均值池化初始化，话语控制节点由词节点均值池化初始化，原有序列池化路径予以保留。

训练目标为 3 级评分的 MSE（均方误差）之和加上辅助音素识别的交叉熵，分别对应音素损失、单词损失、话语损失与辅助损失并沿用 HMamba 的损失权重。默认以验证集音素级 MSE（均方误差）选择最优检查点，训练 25 轮，采用 Adam 与三阶段学习率调度，峰值学习率为 2 × 10-3，初值比例为 10-2，终值为 10-4，三阶段比例为 0.4、0.4 与 0.2，训练与测试批大小分别为 50 与 250。所有实验在单个 NVIDIA RTX 5090 GPU 上运行，推理为整句前向，未描述分块流式或自回归采样。

### 增益集中在重读与完整度：相同流程下的主结果对比

#### 评测协议与主评分对比

评测在 SO762 标准训练与测试划分上进行，报告音素级 MSE（均方误差）与 PCC（皮尔逊相关系数），以及单词与话语级的 PCC（皮尔逊相关系数），方向为 MSE 越低越好、PCC 越高越好。公平性来自复现基线 HMamba（rep.），它与 HiGraph 使用相同输入特征、相同预测头与相同训练流程，结果取 5 轮均值与标准差，显著性仅在 HiGraph 与 HMamba（rep.）之间用近似随机化检验，阈值为 p < 0.001。原文明确区分已发表的 HMamba 报告值与本次复现值，所有直接改进声明只针对复现基线。

| Model | Phoneme-level MSE ↓ | PCC ↑ | Acc ↑ | Word-level aspects Stress ↑ | Total ↑ | Acc ↑ | Comp ↑ | Utterance-level aspects Flu ↑ | Prosody ↑ | Total ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GOPT | 0.085 | 0.612 | 0.533 | 0.291 | 0.549 | 0.714 | 0.155 | 0.753 | 0.760 | 0.742 |
| (Gong et al., 2022) | (0.001) | (0.003) | (0.004) | (0.030) | (0.002) | (0.004) | (0.039) | (0.008) | (0.006) | (0.005) |
| HiPAMA | 0.084 | 0.616 | 0.575 | 0.320 | 0.591 | 0.730 | 0.276 | 0.749 | 0.751 | 0.754 |
| (Do et al., 2023a) | (0.001) | (0.004) | (0.004) | (0.021) | (0.004) | (0.002) | (0.177) | (0.001) | (0.002) | (0.002) |
| 3M | 0.078 | 0.656 | 0.598 | 0.289 | 0.617 | 0.760 | 0.325 | 0.828 | 0.827 | 0.796 |
| (Chao et al., 2022) | (0.001) | (0.005) | (0.005) | (0.033) | (0.005) | (0.004) | (0.141) | (0.006) | (0.008) | (0.004) |
| HierGAT | 0.073 | 0.683 | 0.648 | 0.327 | 0.663 | 0.798 | 0.531 | 0.840 | 0.833 | 0.821 |
| (Yan and Chen, 2024) | (0.001) | (0.004) | (0.003) | (0.011) | (0.002) | (0.002) | (0.047) | (0.002) | (0.002) | (0.002) |
| 3MH | 0.071 | 0.693 | 0.682 | 0.361 | 0.694 | 0.782 | 0.374 | 0.843 | 0.836 | 0.811 |
| (Chao et al., 2023) | (0.001) | (0.004) | (0.005) | (0.098) | (0.007) | (0.003) | (0.115) | (0.003) | (0.004) | (0.004) |
| Joint-CAPT |  |  |  |  |  |  |  |  |  |  |
|  | – | – | – | – | – | 0.719 | – | 0.775 | 0.773 | 0.743 |
| (Ryu et al., 2023) |  |  |  |  |  |  |  |  |  |  |
| JAM | 0.076 | 0.664 | 0.622 | 0.241 | 0.638 | 0.773 | 0.205 | 0.831 | 0.829 | 0.805 |
| (He et al., 2024) | (0.002) | (0.001) | (0.012) | (0.034) | (0.005) | (0.007) | (0.080) | (0.004) | (0.004) | (0.004) |
| MuFFIN | 0.063 | 0.742 | 0.705 | 0.315 | 0.714 | 0.807 | 0.768 | 0.841 | 0.832 | 0.830 |
| (Yan et al., 2025) | (0.002) | (0.006) | (0.004) | (0.033) | (0.004) | (0.003) | (0.049) | (0.004) | (0.004) | (0.002) |
| HMamba |  |  |  |  |  |  |  |  |  |  |
|  | 0.062 | 0.739 | 0.708 | 0.366 | 0.718 | 0.807 | 0.278 | 0.848 | 0.843 | 0.829 |
| (Chao and Chen, 2025) |  |  |  |  |  |  |  |  |  |  |
| HMamba (rep.) | 0.062 | 0.735 | 0.709 | 0.327 | 0.718 | 0.805 | 0.248 | 0.843 | 0.837 | 0.825 |
| (Chao and Chen, 2025) | (0.001) | (0.004) | (0.005) | (0.051) | (0.006) | (0.004) | (0.054) | (0.006) | (0.006) | (0.005) |
|  | 0.062 | 0.741 | 0.711 | 0.371 | 0.720 | 0.808 | 0.339 | 0.852 | 0.843 | 0.830 |
| HiGraph |  |  |  |  |  |  |  |  |  |  |
|  | (0.005) | (0.002) | (0.005) | (0.055) | (0.005) | (0.004) | (0.072) | (0.007) | (0.007) | (0.005) |

主表显示 HiGraph 相对复现基线的提升集中在两个与局部失配密切相关的维度。单词重读 PCC（皮尔逊相关系数）从 0.327 升至 0.371，话语完整度 PCC（皮尔逊相关系数）从 0.248 升至 0.339，话语流利度从 0.843 升至 0.852 也有小幅改善。音素级 MSE（均方误差）同为 0.062，PCC（皮尔逊相关系数）从 0.735 升至 0.741，单词准确度从 0.709 升至 0.711，变化较小。同时需要看到 HiGraph 并非全面最优，例如话语完整度仍低于 MuFFIN 的 0.768、HierGAT 的 0.531 与 3MH 的 0.374，因此结论应限定为在相同流程下改善了重读与完整度。

#### 诊断保持与可追溯证据

误读检测与诊断在同一测试集上检验模型是否在提升评分的同时保持音素级诊断能力。指标包括检测召回率、精确率与 F1，以及误接受率、误拒绝率、诊断错误率与音素错误率，其中 F1 越高越好，诊断错误率与音素错误率越低越好。下表完整呈现各模型的检测与诊断两组指标，HiGraph 与复现基线的对比是判断差异路径是否损害诊断的关键。

| Model | RE ↑ | Detection PR ↑ | F1 ↑ | FAR ↓ | Diagnosis FRR ↓ | DER ↓ | PER ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Joint-CAPT |  |  |  |  |  |  |  |
|  | 91.60 | 26.90 | 41.50 | – | – | – | 9.93 |
| (Ryu et al., 2023) |  |  |  |  |  |  |  |
| JAM |  |  |  |  |  |  |  |
|  | 34.76 | 61.60 | 45.01 | 64.32 | 0.58 | 45.23 | 2.81 |
| (He et al., 2024) |  |  |  |  |  |  |  |
| MuFFIN |  |  |  |  |  |  |  |
|  | 64.33 | 66.89 | 65.99 | 35.67 | 0.97 | 60.97 | 2.36 |
| (Yan et al., 2025) |  |  |  |  |  |  |  |
| HMamba (rep.) |  |  |  |  |  |  |  |
|  | 62.28 | 63.83 | 63.05 | 37.72 | 1.01 | 53.24 | 2.83 |
| (Chao and Chen, 2025) |  |  |  |  |  |  |  |
| HiGraph | 62.81 | 64.33 | 63.56 | 37.19 | 0.97 | 52.54 | 2.81 |

HiGraph 的检测 F1 从 63.05% 升至 63.56%，诊断错误率从 53.24% 降至 52.54%，音素错误率从 2.83% 降至 2.81%，误接受率从 37.72% 降至 37.19%，误拒绝率从 1.01% 降至 0.97%，呈现小幅全面改善。但幅度有限，且诊断错误率仍高于 JAM 的 45.23%，说明差异路径没有损害诊断，但也未带来诊断上的大幅跃升。原文将此解读为保持诊断能力，而非以诊断最优为主要贡献。

为检验跟踪分数是否随真实错误负担单调变化，下图按每个单词内含有的音素错误数分组展示门控加权贡献的分布，阅读时可先看横轴 3 组样本量差异，再对比纵轴中位横线与均值标注的移动方向。该图样本极不均衡，零错误组达 15,200 个单词，而 1 个错误与 2 个及以上错误组分别仅为 453 与 314 个单词，因此分布宽度与离散点的可比性需要结合样本量理解。

[![原论文 Figure 2：Trace score Cj = gw j ·lj by phone error count per word on SO762.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4bcf3979eaac/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4bcf3979eaac/figure-2.png)

*论文图 2：按词内音素错误数分组的跟踪分数分布，中位随错误数上升（原论文 Figure 2）。*

像素显示 3 组中位横线从 0.00 升至 3.45 再升至 4.51，均值从 0.18 升至 2.94 再升至 4.01，颜色由浅蓝经浅橙变为深红。零错误组的分布紧贴底部，仅有少量高离散点上探至 5.0 以上。有错两组的分布主体明显上移，但底部仍有接近 0 的样本，说明跟踪分数与错误数正相关但并非一一对应，存在漏报与个体差异。该模式支持差异路径捕捉到了词级错误负担，但不能理解为阈值分类器。

下面以提示句 They had to let go. 的单句可视化展示从话语分数到单词门控再到音素对齐的完整链条，共分 5 个层级自上而下排列。阅读时可先看第一层预测与人工分数的接近程度，再沿第二层蓝色单词总分柱与黑色音素折线找到低分区，接着对照第三层红色深浅表示的门控强度与第四层橙色惩罚代理，最后核对第五层典型、预测与实现三行音素符号。

[![原论文 Figure 3：Trace visualization for one utterance.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4bcf3979eaac/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4bcf3979eaac/figure-3.png)

*论文图 3：单句 They had to let go. 五层追踪：分数门控与音素对齐一致（原论文 Figure 3）。*

像素中第一层话语准确度预测 3.18 对人工 3.00，总分预测 3.57 对人工 3.00，完整度预测 9.66 对人工 10.00，较为接近。第二层中首词与中间两词的单词总分接近 10.00，而第二词与第五词的总分分别低至 4.94 与 3.28，音素折线在第 5 位跌至 0。第三层门控在第二词达 0.74、第五词达 0.77，高于其他词的 0.56 与 0.57。第四层惩罚代理在无错词为 0.0，在有错词达 3.8 至 5.5。第五层显示第 5 位典型 d 被实现为 v，末 2 位置典型 g 与 ow 对应删除，与高门控位置一致。

### 定位排序与结构必要性：消融与跨骨干检验

#### 反馈定位排序比较

反馈定位把每个单词按分数排序，只取前一名与前 2 名检验是否命中真实误读，指标为 AUROC、AUPRC、Top-1 与 Top-2，全部在含有至少一个标注误读的话语上计算。比较对象包括 HMamba 的事后归因与模型输出，以及 HiGraph 的门控均值、分数缺口与其乘积构成的跟踪分数。下表完整列出随机基线与 8 种排序分数，便于逐列核对最优归属。

| Ranking score | AUROC | AUPRC | Top-1 | Top-2 |
| --- | --- | --- | --- | --- |
| Random | 0.500 | 0.048 | 0.268 | 0.466 |
| HMamba score deficit | 0.949 | 0.652 | 0.806 | 0.930 |
| HMamba score-attention | 0.585 | 0.060 | 0.424 | 0.623 |
| HMamba integrated gradients | 0.752 | 0.199 | 0.743 | 0.856 |
| HMamba occlusion | 0.730 | 0.160 | 0.420 | 0.616 |
| HiGraph gate activation ¯g | 0.954 | 0.648 | 0.802 | 0.931 |
| HiGraph score deficit ℓ | 0.958 | 0.652 | 0.807 | 0.931 |
| HiGraph trace C = ¯g ℓ · | 0.960 | 0.661 | 0.815 | 0.938 |

在该表所列 9 行中，HiGraph 跟踪分数在四列均为最高，AUROC 为 0.960，AUPRC 为 0.661，Top-1 为 0.815，Top-2 为 0.938，对应摘要中前一名命中 81.5% 与前 2 名命中 93.8% 的表述。同时可以看到 HMamba 仅用单词分数缺口已达 0.949、0.652、0.806 与 0.930，说明隐式模型同样编码了可观的定位信息。HiGraph 门控均值与分数缺口单项也较强，两者斯皮尔曼相关为 0.586，呈中等相关，乘积进一步小幅提升，支持两者互补而非重复。

#### 结构必要性与容量对照

为判断增益是否来自完整差异路径而非单一图推理或参数量增加，原文设置了构造性与去除性变体，以及加宽 HMamba 的容量对照。容量对照将隐维度加大至参数量 5.28M，与 HiGraph 的 5.26M 相当，输入与训练流程不变。下表报告音素级 PCC（皮尔逊相关系数）、单词重读与总分、话语完整度与总分，可直接比较容量与结构的作用。

| Model | Params | Phn | W-Str | W-Tot | U-Comp | U-Tot |
| --- | --- | --- | --- | --- | --- | --- |
| HMamba (rep.) | 2.49M | 0.735 | 0.327 | 0.718 | 0.248 | 0.825 |
| HMamba-wide | 5.28M | 0.729 | 0.337 | 0.708 | 0.248 | 0.824 |
| HiGraph | 5.26M | 0.741 | 0.371 | 0.720 | 0.339 | 0.830 |

三行对比显示加宽并未复现主要增益。HMamba（rep.）单词重读为 0.327，话语完整度为 0.248，加宽后分别为 0.337 与 0.248，基本持平。HiGraph 则达到 0.371 与 0.339，话语总分也从 0.825 升至 0.830。音素级 PCC（皮尔逊相关系数）同样以 HiGraph 的 0.741 为最高，加宽反而从 0.735 降至 0.729。结果支持增益来自显式差异建模、分层传播与门控融合的组合，而非单纯增加容量。原文还报告仅加控制图、仅加局部差异或去除任一部件均会回落，完整组合才保持最优。

下图从错误类型维度补充检验跟踪能力，左图为平均词门控，右图为门控加权贡献，均按正确、替换、删除与混合 4 组展示。每组上方标注均值与中位值，下方标注样本量，阅读时可先对比正确组与 3 组错误组的箱体高度，再观察混合错误组是否最高，同时注意正确组样本量达 15,198 个而错误组仅数百个。

[![原论文 Figure 4：Supplementary error type analysis.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4bcf3979eaac/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4bcf3979eaac/figure-4.png)

*论文图 4：按错误类型分组的门控与跟踪分数，错误组显著高于正确组（原论文 Figure 4）。*

像素显示左图正确组均值 0.582、中位值 0.574，箱体紧贴 0.57 附近，而替换组均值 0.714、中位值 0.740，删除组均值 0.718、中位值 0.739，混合组均值 0.736、中位值 0.751，3 组错误组明显上移且箱体较窄。右图正确组均值 0.180、中位值 0.018，替换组均值 3.204、中位值 3.653，删除组均值 3.101、中位值 3.434，混合组均值 3.927、中位值 4.388，混合错误最高。两图共同说明门控与跟踪分数在不同错误类型下均能区分正确与错误，但正确组仍有少量高离散点，提示存在误报可能。

### 边界、复现条件与选型建议：何时可用 HiGraph

差异表示依赖强制对齐得到的典型音素标签，当口音很重或对齐出错时，噪声会直接进入差异流并影响评分。设计本身聚焦音素级典型与实现失配，对替换与删除敏感，但对不表现为单个音素失配的韵律与超音段问题覆盖不足。两侧精修后的差值项捕捉偏离方向，乘积项捕捉仍重合的维度，若对齐错位，这两项都会把误差放大。实验也显示流利度与韵律增益较小，话语流利度与韵律仅略高于复现的 HMamba，说明长时节奏与说话风格需要其他建模补充。

验证以 SO762 为主，因其同时提供 3 级人工分数、参考文本与实现音素标注，是目前唯一满足评分与定位联合检验的公开基准。附录用 L2-ARCTIC 只测排序，不测评分：在人工标注的 3,599 个话语中发现 32 个对齐不一致予以剔除，在剩余话语中取 3,552 个含错话语检验排序。用 MultiPA 只测话语级 PCC（皮尔逊相关系数）：在 50 个话语中剔除 6 个词典未覆盖后剩余 44 个话语，需经 Whisper-large-v3 生成转写并做尺度映射，把 0 至 2 的原始输出乘以 2.5 并截断到 1 至 5，均属于部分外部检验，不能证明跨数据集评分泛化。

#### 开销与复现要点

计算代价方面，训练每轮从 4.268 s 增至 9.889 s，单句推理延迟从 3.21 ms 增至 7.84 ms，峰值显存分别为 648.8 MB 与 599.9 MB，基本相当。参数量从 2.49M 增至 5.26M，训练采用 25 轮 Adam 与三阶段学习率，峰值学习率为 2 × 10−3，训练与测试批量分别为 50 与 250，在单张 RTX 5090 上运行。论文给出代码链接，复现时应固定 5 轮均值报告与验证集音素级 MSE（均方误差）选优规则，损失权重沿用 HMamba 的配置。

为分离图推理的作用，论文保持骨干输入、预测头与训练流程不变，只在 HMamba 之上附加图层，并用加宽的 HMamba-wide 作容量对照，后者参数量为 5.28M，与 HiGraph 的 5.26M 相当，但在单词重读与话语完整度上仍明显偏低。另将同一模块接到复现的 GOPT 上，保持原输入与训练流程不变， 5 轮均值在多项指标上均有提升。图深度默认每段一层，加深至两层或 3 层反而使话语完整度大幅下降，说明浅层局部传递已足够。

#### 选型含义

选型上，若目标是提升单词重读与话语完整度并为学习者提供按词定位的反馈依据， HiGraph 的显式路径具有结构优势，跟踪分数可直接来自计分过程而无需事后归因。若任务以韵律、流利度为主，或运行环境对延迟极为敏感，则需权衡约 2 倍的训练与推理开销。跟踪分数应理解为与标注误读一致的结构性证据，而非对发音生理成因的因果解释，也非已验证的课堂部署效果。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧移与码率，输入为 GOP、低层声学、时长能量与三种自监督表示，推理延迟为 3.21 ms 与 7.84 ms 每句
- **训练与评测数据**：主评估为 SO762 标准训练与测试划分，非母语英语，附录用 L2-ARCTIC 手工标注子集 3,599 个话语与 MultiPA 50 个话语中 44 个
- **算力与训练耗时**：单个 NVIDIA RTX 5090 GPU，训练 25 轮，训练每轮 4.268 s 与 9.889 s，峰值显存 648.8 MB 与 599.9 MB
- **核心超参数与配置**：Adam 三阶段调度，峰值学习率 2 × 10-3，初值比例 10-2，终值 10-4，阶段比 0.4 0.4 0.2，批大小 50 与 250，验证集音素级 MSE 选优，参数量 2.49M 与 5.26M
- **推理速度与部署开销**：单句推理延迟 HMamba 为 3.21 ms，HiGraph 为 7.84 ms 每句，训练时间约 2.3 倍，峰值显存基本相当
- **开源产物与协议状态**：论文正文给出代码链接，第三方检查显示可达，但来源标注为第三方，未确认为作者自有资源，权重与数据公开状态原文未进一步说明
- **附录与补充材料要点**：附录含错误类型补充、图深度敏感性、容量对照、差异输入设计、L2-ARCTIC 定位、GOPT 骨干检验、MultiPA 有限评估与计算开销，指出对齐噪声与韵律覆盖局限

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1060`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1060/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1060.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1060`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：等参宽基线5.28M仍未复现完整度增益，词重读PCC从0.327升至0.371、话语完整度从0.248升至0.339且近似随机化检验p<0.001。

- 核心优势：建设性与移除性直接消融显示任一部件缺失均使完整度大幅回落，显式差积设计完整度0.339明显优于仅拼接0.189。

- 核心优势：词级迹分数定位AUROC为0.960、Top-1为0.815、Top-2为0.938，优于词分缺口与注意力等四种HMamba事后基线。

- 主要短板：差异流依赖强制对齐典型音素标签，高度非母语对齐误差会污染差异流，且增益集中于重读与完整度而音素MSE保持0.062未变。

- 主要短板：外部验证仅为GOPT嫁接、3552句L2-ARCTIC定位与44句依赖Whisper转写的MultiPA小样本检查，作者明确不主张完整跨库泛化。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
