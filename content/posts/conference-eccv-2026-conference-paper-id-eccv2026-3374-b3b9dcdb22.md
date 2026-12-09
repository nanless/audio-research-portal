---
title: "VersatileMotion: A Unified Framework for Motion Synthesis and Comprehension"
date: 2026-11-29
draft: false
description: "针对动作建模按任务拆分为专用系统的碎片化问题，模型 VersatileMotion 以因果时空分词器 VerMoVQ 加共享词表自回归统一九种生成与理解任务，在七项基准上超越专用基线，代价是依赖世界坐标统一表示与大规模多模态语料且缺乏延迟与人工评测验证。"
tags: ["数据集", "自回归模型", "向量量化", "音乐驱动演奏动作生成", "语音驱动手势生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一动作合成与理解：共享词表自回归如何装下九种任务"
paper_digest_original_title: "VersatileMotion: A Unified Framework for Motion Synthesis and Comprehension"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3374"
paper_digest_workbench_source_sha256: "5d36bc1d1b8286958617f66d36f07308902b772c545aea49c32a02438fa76ff0"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3374"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1172.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对动作建模按任务拆分为专用系统的碎片化问题，模型 VersatileMotion 以因果时空分词器 VerMoVQ 加共享词表自回归统一九种生成与理解任务，在七项基准上超越专用基线，代价是依赖世界坐标统一表示与大规模多模态语料且缺乏延迟与人工评测验证。"
paper_digest_reader_sections: [{"heading":"九种动作任务为何难以装进同一个模型：分词器与数据双重瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一全景：共享词表与指令条件回复的消息结构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"因果时空分词器 VerMoVQ：世界坐标与身体因子化的实现路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段通用训练与双通道采样：让稀有音频任务获得充分曝光","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"重建上限与九任务主证据：七项超越专用模型的成立前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"联合训练的增益来源：多任务混合为何优于单任务专家","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与工程选型：统一模型的代价与复现核对前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Zeyu Ling"},{"affiliations":["ByteDance, Hangzhou, China"],"name":"Bo Han"},{"affiliations":["Zhejiang University, Hangzhou, China"],"name":"Shiyang Li"},{"affiliations":["University of Chinese Academy of Sciences, Hangzhou, China"],"name":"Jikang Cheng"},{"affiliations":["University of Chinese Academy of Sciences, Hangzhou, China"],"name":"Hongdeng Shen"},{"affiliations":["Zhejiang University, Hangzhou, China","Zhejiang Lab, Hangzhou, China"],"name":"Changqing Zou"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"30a8fade6eb08c858041f10c4e6962a51d342c0561e58168a93f46f0baa70bc3","url":"/audio-research-portal/client/papers/2026-11-29/conference-b3b9dcdb2245155c0a7d206a/citation.bib"},"citation.json":{"sha256":"1a63c7525da93a309e1176de1fc78088628ddb50e048b66dbf1b8a6f185b78a7","url":"/audio-research-portal/client/papers/2026-11-29/conference-b3b9dcdb2245155c0a7d206a/citation.json"},"citation.ris":{"sha256":"e5965ece4c371a43e2e5505143c80a0785746b45adfdab2dab495d6a00098214","url":"/audio-research-portal/client/papers/2026-11-29/conference-b3b9dcdb2245155c0a7d206a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f2e36706293597972edbde6a702a130912c89458a436eef144b662a9ff7d83db","url":"/audio-research-portal/client/papers/2026-11-29/conference-b3b9dcdb2245155c0a7d206a/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3374"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3374"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1172.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7663a60a553f07ef9c88885366adde047bde63de412d7e1ac77626feb52b2734"
paper_digest_api_reader_plan_sha256: "a0e956411cfb93f84950c020b9eebc8a4710250df30c61df335ec37389ee7a40"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c6fd4aa5b1cf55b071b09bf250c767974e174c71aa4cb57905b67e729a6785cf"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "aff5806fda174a8a5df793d0ef8f5a3ed2e5e77220bbf9a95c187e6c37689521"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b70fa93935e9fb2c4c15a4d805b5f3a5436cb5162ab02efc985d468f58e9414c"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0caa97162b7d759c3f7fdcd4f1e33123cfce376e435295c75b44fe43d59a5468"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.vector-quantization","label":"向量量化"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"},{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"}]
paper_digest_primary_method: "自回归模型"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "800bde605208e0f5f3767bd77c1a4c4ba22eb6cad0797af073de306a862f6427"
paper_digest_publication_view_derivation_sha256: "f0b7cd33ba0446e6e147ea4c5e16044528fd44f13574ade79af86ccc7417ca14"
paper_digest_publication_view_article_sha256: "8df14cc7f9f591747647af4e73707d898af6f4f786fd8e47d91f1b6a2fe8ee76"
---

# 📄 统一动作合成与理解：共享词表自回归如何装下九种任务

> 英文题目：*VersatileMotion: A Unified Framework for Motion Synthesis and Comprehension*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3374`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3374) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1172.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)；[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 6.5/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zeyu Ling：Zhejiang University, Hangzhou, China
- Bo Han：ByteDance, Hangzhou, China
- Shiyang Li：Zhejiang University, Hangzhou, China
- Jikang Cheng：University of Chinese Academy of Sciences, Hangzhou, China
- Hongdeng Shen：University of Chinese Academy of Sciences, Hangzhou, China
- Changqing Zou：Zhejiang University, Hangzhou, China；Zhejiang Lab, Hangzhou, China

## 📌 核心摘要

**问题与瓶颈：** 人体动作建模需同时处理文本到动作、音乐到舞蹈、语音到手势、动作到文本描述、动作预测、动作补间与多人交互，输入涉及文字、音频与历史动作，输出为三维人体运动序列。扩散类方法在姿态或隐空间去噪，每类条件常需专用编码与对齐结构，且只能由噪声映射到数据，无法自然完成由动作到语言的理解。离散自回归路线把动作量化为词元后做下一词元预测，理论上可共享词表与目标，但现有分词器多为根相对、非因果、帧级单向量编码，丢失世界坐标根轨迹，与前向解码不一致，且音频配对与多人带文本标注数据稀缺。

**核心思路与方法架构：** 与最接近的文本动作自回归基线相比，实质增量是保留世界坐标的因果二维体分词、约 380K 个片段的统一 SMPL 语料 MotionHub 与单解码器共享词表建模，保留下一词元预测而不增加任务专用结构。沿一条 30 fps 样本追踪，SMPL 状态经时域因果卷积与人体维度自注意力编码为低维体词元，一个词元打包根位置与速度，其余词元各存一个关节 6D 旋转，再经有限标量量化得到离散序列并展平为运动词元，与子词文本词元和音频 VQ 词元共享多模态词表。不同任务被编排为指令、条件与回复三段式，多人按智能体拼接并共享码本，训练分通用预训练与通用监督微调两阶段，分别采用数据比例与任务均匀双通道采样以兼顾广度与稀缺音频任务。

**关键实验与核心代价：** 在 HumanML3D 单人文本到动作上使用自训练 TMR 特征评测，VersatileMotion 的 FID 为 0.062，低于 MotionStreamer 的 0.065，R-Precision Top-3 为 0.692，低于 MotionStreamer 的 0.715，呈现保真度占优而检索精度互有高低的格局。在 MotionHub 上其 FID 为 0.098，低于 Go-To-Zero 的 0.101。在双人文本到动作上其 R-Precision 为 0.473，低于 InterMask 的 0.508，FID 为 0.51，高于 InterMask 的 0.43。在动作到文本上 HumanML3D 的 R-Precision 为 0.686，高于 TM2T 的 0.536。在单帧加文本补间上 FID 为 0.166，低于 MotionGPT3 的 0.276。在 AIST++ 音乐到舞蹈上 FID 为 0.152，动力学 FID 为 24.85，加入文本后 FID 变为 0.138。正文未报告人体动作主观自然度评价，舞蹈到音乐仅报告节拍对齐与 FAD 类客观指标而无人工听测。代价方面，二维体分词在生成上优于一维残差向量量化，64K 码本利用率降为 59.2%，更大语言骨干仅小幅降低 FID。

**适用边界与深读导览：** 结论成立依赖统一为 30 fps 的 SMPL 表示、自训练 TMR 特征与 MotionHub 划分，双人对比存在评测坐标不一致，跨模态组合如文本加音频到舞蹈缺乏独立基准约束，流式与任意长度声称无延迟实测支撑。未说明演示页与权重分发。深究因果分词与双通道采样可查下方方法概述和架构及实验结果中重建与消融对照。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 九种动作任务为何难以装进同一个模型：分词器与数据双重瓶颈

人体动作建模需同时覆盖文本生成动作、音乐生成舞蹈、语音生成手势、动作生成描述、时序预测补全以及多人协调等多类场景。理想统一系统应在单个模型内处理全部任务，省去逐任务工程并实现跨任务知识迁移，从合并数据中学习更丰富的动作先验。现实中多数方法仍为单方向或单模态对设计，难以直接复用。

基于扩散的方法在姿态或隐空间运行，在单个生成任务上保真度较高，但每类条件常需专用结构，例如文本交叉注意力、音乐节奏对应与韵律编码器等。扩散过程仅实现噪声到数据的映射，无法原生完成动作到文本的理解任务。多人场景更需专用交互结构，导致难以通过简单扩展实现统一。

离散自回归路线先经向量量化变分自编码器将动作分词，再用解码器变换器预测下一词元。全部模态映射到共享离散词表后，任务差异转化为同类词元的不同排列，训练目标统一为下一词元预测。调换序列顺序即可支持生成与理解，新增模态只需扩展词表，新增任务只需定义新的排列方式。这种组合特性与大语言模型处理多任务的思路相通。

早期实例 TM2T 与 MotionGPT 等验证了基本流程，却仍局限于单人文本与动作对。瓶颈来自两方面。分词器多采用根相对、非因果与帧级编码，归一化丢弃世界坐标全局轨迹，单帧压缩为高维向量纠缠身体结构，双向卷积与前向解码不一致。数据方面多为文本与动作对，音乐舞蹈与语音手势缺少文本标注，多人片段稀缺，制约了统一模型的广度。

为解除上述限制，论文引入因果时空分词器 VerMoVQ ，以低维身体词元分解帧内关节并保留世界坐标根轨迹，因果时间卷积保证前向一致，多人序列经由共享码本按智能体拼接处理。同时整理约 380,000 段统一 SMPL 表示的 MotionHub 语料，补齐音乐舞蹈与语音手势的文本标注。在此基础上单个解码器模型覆盖九项生成与理解任务，在七项上超越专用对照方法，并支持文本加音频到舞蹈的组合生成。

### 统一全景：共享词表与指令条件回复的消息结构

为一次看清文本音频动作如何进入同一模型，可先浏览全景示意。左侧虚线框集中展示条件与指令，覆盖元数据、单双人文本、语音音乐波形与乐谱，以及多类动作序列。中间纵向词表按颜色分区，右侧为自回归主体与多任务回复。沿从左到右箭头观察分词汇合与序列组织，有助于理解后文模块分工。

[![原论文 Figure 2：Overview of VersatileMotion.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/47c6f0f63c1e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/47c6f0f63c1e/figure-1.png)

*论文图 1：多模态统一架构：文本音频动作共享词表，单模型按指令条件回复排列处理多任务（原论文 Figure 2）。*

图中显示左侧条件经 3 路分词器汇入中央词表，蓝色为文本分词器输出，紫色为音频 VQ-VAE 输出并以开始与结束标记界定，橙色为 VerMoVQ 输出并以动作开始与结束标记界定。中央灰色块为自回归 Transformer，下方并列 3 个阶段框，上方标注下一词元预测与循环箭头。右侧回复框按任务分组展示文本到动作、多人文本到动作、语音手势与音乐舞蹈、舞蹈到音乐、预测补全以及动作到文本，多人动作经智能体分隔符拼接。

与最近离散基线相比，保留了解码器预测下一词元与共享词表的基本思路，替换了三处核心设计。表示上放弃根相对坐标，改用保留世界坐标根轨迹的 SMPL 参数，可直接部署且支持按人拼接。分词上放弃单帧高维向量与双向卷积，改用低维身体词元分解与严格因果时序卷积，配合身体维度自注意力。数据上以约 380,000 个片段的 MotionHub 统一语料替代单一文本对，覆盖 9 种任务并补充音频文本标注。

每个任务编码为指令、条件与回复三段式词元流。指令为自然语言，条件为模态子集与可选元数据并以各自起止标记包裹，回复为目标词元并以起止标记界定。训练时随机纳入可选条件字段以支持组合任务，推理时给定前两段自回归生成回复。多智能体动作每人以动作起止标记包裹并以分隔符连接，因保留根轨迹而隐含空间关系，无需为不同人数更改结构。组合推理可实现音乐加文本到舞蹈等跨模态行为。

### 因果时空分词器 VerMoVQ：世界坐标与身体因子化的实现路径

统一建模与多人交互要求保留绝对世界坐标。多数已有流程采用坐标中心表示，将骨盆归一化到原点并把关节相对表达，虽便于单人学习，却丢失全局轨迹，推理阶段需额外逆解算与重定向才能落地，也无法表达交互者之间的相对位置。本文采用 SMPL 风格状态，每帧由世界坐标系下根位置、根速度与全部关节连续 6D 旋转组成，保留平移信息，可直接输出可用参数，并使多人按人拼接落在同一编码空间，为共享码本提供基础。

具体实现上，每帧被分解为 K 个 6 维身体词元，其中一个打包根位置与速度，其余分别承载关节旋转，由此构成 \(T \times K \times 6\) 时空张量。编码器先经严格因果时序卷积沿时间下采样至长度 L ，得到通道为 d 的隐表示，量化器对每个时刻每个身体位置独立选码，解码器再由离散码重建运动参数。时间与身体 2 维随后被展平为一维词元流，供单个解码器做下一词元预测，实现变长编码与自回归生成的直接衔接。下采样保持 \(L \le T\) ，长短不一的片段均可编码而不改变结构。

因果与空间两类结构分工不同又相互配合。严格因果把感受野限制在小于等于当前帧，编码与解码均不依赖未来帧，从而与前向逐词元生成保持一致，天然支持预测、流式处理与任意长度拼接，避免非因果编码偷看未来带来的系统性错位。时间卷积沿时间捕捉动力学，但在空间上独立处理各词元，同一时刻 K 个词元之间的物理耦合由身体维度自注意力补充，刻画全局运动与关节旋转的相互作用。量化采用有限标量量化，对每维按固定等级离散，无需码本与承诺损失，低维分解也降低了单个码本的量化压力。

训练目标同时约束参数与骨骼结构。参数损失对平移、速度与旋转采用一阶绝对误差，关节损失经正向运动学在去根中心三维关节位置上计算，两者加权相加，兼顾数值精度与关节链合理性。二维分解虽非重建误差最小，却是生成质量更优的选择，一维残差量化变体在重建上更低，但下游生成明显落后，主文因此选用二维有限标量量化方案。码本增大可进一步降低关节误差，双人复用同一码本仍保持相近精度，验证了世界坐标保留与按人拼接的有效性，无需为交互单独设计结构。

### 两阶段通用训练与双通道采样：让稀有音频任务获得充分曝光

#### 两阶段流程与序列组织

训练分为通用预训练与通用微调两阶段，每条样本均按指令、条件与回复 3 段组织，条件内可含文本、音频与动作并以各自起止标记界定，回复为待生成的目标词元。预训练从约 38 万片段的 MotionHub 语料中抽取多样子任务，对完整 3 段序列优化下一词元似然，使同一解码器同时见到多种排列，学到跨模态统一先验。微调在基准条件指令到回复对上仅对回复段计算监督，促使模型服从任务约束并保留跨模态能力。架构示意中出现第三个专用微调框，但正文仅描述两阶段通用流程，未说明该框是否执行与参数范围，此处如实保留出入。

语料高度不均衡，单人文本到动作占主导，音乐条件样本不足合格数据的 1%。若按数据比例抽样，稀有任务几乎从未被采样，模型难以学到关注音频条件的映射，音频引导能力无从建立。为此设置数据比例通道与任务均匀通道，前者按数据量比例抽样以稳定共享先验，后者先均匀选择任务再抽样以保证每类任务期望曝光相同。预训练采用前者建立广度，微调采用后者提升欠曝光音频任务并排练已学技能以防遗忘，分工对应先广后补的执行顺序。

#### 均衡策略与主干取舍

伪双人预训练将单人片段合成为伪双人数据，显著改善双人文本到动作与动作到文本质量。该做法在不增加真实多人采集的前提下，为模型提供按智能体拼接与世界坐标下空间相对关系的训练信号，使共享码本下的拼接方式得到充分优化。消融显示引入该策略后双人检索精度与描述质量同步提升，说明单人数据经合理组合仍能支撑多人交互的初步学习，但无法替代真实交互中的接触与避让细节，仍需真实双人数据检验泛化边界。

主干默认采用 LLaMA 3.2 1B 预训练初始化，明显优于随机初始化，在与 Qwen3 0.6B 与 Qwen3 1.7B 对比中以较低成本取得较好的检索精度与理解质量，更大模型仅在保真度上略有优势但成本更高。原文未明确披露文本分词器与音频分词器在各阶段是否冻结及梯度范围，推理为给定前缀自回归生成回复，延迟与吞吐等开销原文未披露。选型时应将主干差异理解为初始化与容量权衡，而非任务限定的结构差异，复现时以原文附录为准并记录实际配置。

### 重建上限与九任务主证据：七项超越专用模型的成立前提

全部训练评测取自 MotionHub 子集并统一为 SMPL 表示，帧率为 30 fps。评测覆盖分词器重建与 9 类下游任务，特征多采用自训练 TMR 提取。方向上重建误差与距离越低越好，检索精度越高越好。为理解离散系统的质量上限，先看单双人重建对比，下表汇总主文报告的关节误差与所用分词方案。

| 评估设定 | 方法 | MPJPE |
| --- | --- | --- |
| 单人 | VerMoVQ 二维 FSQ 16k | 18.13 mm |
| 单人 | Go-To-Zero | 27.19 mm |
| 单人 | MotionStreamer 连续输出 | 36.42 mm |
| 双人按人复用 | VerMoVQ 同一分词器 | 18.52 mm |

分词器上限决定下游可恢复的信息。二维因子化以低维身体词元降低量化压力，单人误差明显低于此前基于高维帧向量的方案，连续输出方案差距更大。同一分词器按人复用于双人仍保持相近量级，说明世界坐标保留使共享码本拼接可行。时序预测与补全更考验前向一致性，下表汇总最难单帧条件与无文本掩码条件下的保真度对比。

| 条件划分 | VersatileMotion FID | 最强基线 FID |
| --- | --- | --- |
| 单帧加文本补间 | 0.166 | 0.276 MotionGPT3 |
| 无文本 40% / 20% 掩码 | 0.147 | 0.240 MotionGPT3 |

预测与补全在 3 种条件机制下统一评测，单帧加文本最难，无文本大比例掩码考验任意遮罩处理能力。本模型在检索精度与保真度上取得较好的整体表现，且无需为不同遮罩重训结构。为直观理解语义对齐差异，可先看单人文本到动作定性图。图中上下两行各对应一句描述，左右三列分别为两种基线与本模型，注意红框标出的异常部位与粉色根轨迹走向。

[![原论文 Figure 3：Qualitative comparison on single-person text-to-motion.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f77559543cdc/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f77559543cdc/figure-2.png)

> **图片来源：** 原论文 PDF 第 13 页，本文讨论 Figure 3（完整原页；图注未完整抽取，以原页为准）。

*论文图 2：单人文本到动作定性对比：本模型语义完整，基线在根轨迹与时间连贯性出现偏差（原论文 Figure 3）。*

图中显示上行要求单膝抬起且双手置于脸前以保持平衡，下行要求上步用左手掷物后退回原位。左侧基线在腿部抬升与脚步落点出现红框异常，中间基线存在时间跳变与躯干压缩，右侧本模型两行均保持连贯全身动作与平滑根轨迹。双人交互更依赖空间协调，可继续看双人定性图。图中上下两行分别为拥抱与面对面手部游戏，左右对比本模型与专用交互基线，重点观察人物重叠与朝向关系。

[![原论文 Figure 4：Qualitative comparison on multi-person text-to-motion between VersatileMotion and InterGen \[40\].](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/47c6f0f63c1e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/47c6f0f63c1e/figure-3.png)

*论文图 3：双人文本到动作定性对比：本模型经按人拼接实现合理拥抱与手部游戏互动（原论文 Figure 4）。*

图中显示上行拥抱文本下左侧基线出现多人重叠与错位红框，右侧本模型双人逐步靠近完成拥抱。下行手部游戏文本下左侧基线出现背向与穿插，右侧本模型保持面对面站位与手部动作对应。定量上双人文本到动作略次于 InterMask，单人在 MotionHub 检索精度上次于 HY-Motion，理解任务中基线在表层流畅分数上仍具竞争力。原文未报告方差、置信区间与人工听测规模，音乐舞蹈与语音手势的完整数字见附录，此处不扩展断言。

### 联合训练的增益来源：多任务混合为何优于单任务专家

为分离多任务混合的贡献，主文以 1B 规模对比全部任务混合与单任务专家，覆盖文本到动作、动作到文本、音乐加文本到舞蹈以及文本加语音到手势 4 组。单任务专家为各任务独立训练的对照，混合为统一训练的本模型。下表完整呈现原表报告的保真度、检索精度、距离与节拍对齐等指标，方向以箭头为准。

| Setting | FID↓ | T2M R-T3↑ | MMD↓ | R-T3↑ | M2T MMD↓ | M+T→D FIDk ↓ | BAS↑ | T+S→G FID↓ | BA→ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Single-task specialist | 0.075 | 0.680 | 1.041 | 0.666 | 1.073 | 32.5 | 0.215 | 0.399 | 0.183 |
| All tasks mixed (Ours) | 0.062 | 0.692 | 1.039 | 0.686 | 1.044 | 23.52 | 0.238 | 0.346 | 0.219 |

混合训练在 4 组上均有改善，文本到动作保真度与检索精度同步提升，理解方向距离下降。音乐加文本到舞蹈的动力学保真度改善幅度最为显著，节拍对齐提升，文本加语音到手势的保真度与对齐同样改善。趋势表明大规模文本动作对提供的语义对齐与丰富动作先验迁移到了数据稀缺的音频任务，而非以牺牲主任务为代价换取音频能力。

生成与理解联合训练同时改善 2 个方向，表明双向信号互补。主干对比中预训练初始化明显优于随机初始化，LLaMA 3.2 1B 在检索精度与理解质量上综合表现较好，更大模型仅在保真度上略有优势但成本更高。伪双人预训练显著提升双人任务，缺少该策略时双人检索与距离指标明显退化。分词器二维优于 1 维、正向运动学损失与身体注意力带来关节精度增益的细节见附录对应表格，主文未给出完整数字，此处不作定量断言。

消融未覆盖因果与非因果分词的直接生成对比，也未报告多次随机种子的方差与显著性。联合训练虽提升稀有任务，但对数据配比与采样策略敏感，任务均匀通道需精心排练以防遗忘主技能。双人评测中基线采用首帧相对坐标加真值根回注，而本模型直接在世界坐标评测，公平性前提存在差异，解读领先幅度时应保留该条件。

### 假设边界与工程选型：统一模型的代价与复现核对前提

#### 适用前提与未覆盖验证

方法假设全部模态可映射到共享离散词表且任务可由排列定义，依赖世界坐标下人体参数输入与可靠分词。该表示保留根节点位置速度与关节转动，按智能体拼接后仍在同一码本下编码，为双人相对位置提供显式载体。若输入为根相对坐标或噪声骨骼，需先转换到统一表示，否则空间关系隐含前提不成立。因果分词保证前向一致，但下采样带来时间分辨率损失，极短疾速动作与手指精细手势可能受限，原文对手部与表情的专项评测有限。

原文未披露推理延迟、实时率、显存与吞吐，未验证流式长序列的累积误差与 3 人以上多人数量扩展的稳定性。音乐加文本到舞蹈等组合行为展示了灵活性，但未在独立基准上量化其可控性与失败率，长序列拼接中的风格漂移与误差累积亦未量化。缺乏人工主观评测与置信区间，神经特征指标与真实观感之间的背离风险未被讨论，选型时应补做小规模人工核验，避免仅凭特征分数判断可用性。

#### 复现核对与选型参考

原文声称代码与数据可在指定仓库获取，但本次仅依据原文与附图，未确认链接可达，不作已公开断言。权重是否提供下载、环境是否可直接运行、评测特征提取器与划分是否完整，需以附录与仓库自述为准。复现时应核对 30 帧每秒统一预处理、文本音频动作起止标记与智能体分隔符实现，以及两阶段采样比例与伪双人合成逻辑，还需确认九项任务划分与特征提取器版本是否与附录一致，缺失细节需自行补齐并记录。

若目标为覆盖文本、音频、单双人与理解生成的多任务场景，统一自回归加共享词表的组合结构可减少逐任务架构维护，适合数据多样但单类稀缺的团队，任务均匀采样与伪双人合成的思路也值得借鉴，但需评估合成偏差。若仅需单人文本到动作且追求极致保真，可对比专用扩散方案在目标数据上的检索与保真权衡。原文未提供试听或试看演示页，阅读时可以对照附图定性现象与对照方法异常位置理解差异，不宜据此推断听感或部署效果，部署前需实测延迟与资源占用。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：动作统一为 SMPL 表示，帧率为 30 fps；音频经 VQ-VAE 离散化，采样率与码率及前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：训练与评测取自 MotionHub 约 380,000 个片段并统一为 SMPL 表示，覆盖单双人九种任务，含音乐舞蹈与语音手势及伪双人合成，划分与预处理细节见附录
- **算力与训练耗时**：原文未披露 GPU / TPU 型号数量与训练步数耗时
- **核心超参数与配置**：优化器学习率与批大小原文未披露；分词器采用 FSQ 码本 16k 量级，身体词元 6 维，主干默认 LLaMA 3.2 1B，正向运动学权重原文未给具体值
- **推理速度与部署开销**：自回归生成回复段，RTF 与延迟及显存占用原文未披露
- **开源产物与协议状态**：原文声称代码与数据可在指定仓库获取，本次未验证可达，不作已公开断言，权重与运行环境以原文与附录为准
- **附录与补充材料要点**：附录给出数据构成预处理与评测特征提取说明，补充音乐舞蹈语音手势结果与分词器消融，含伪双人与主干对比细节

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 6.5/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3374`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3374) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1172.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：因果时空二维体分词保留世界坐标根轨迹并严格因果卷积，与前向自回归解码一致且支持多人拼接。

- 核心优势：单模型在HumanML3D与MotionHub上FID均为可比方法最低，且联合生成理解双向均改善并有随机初始化因果对照。

- 核心优势：覆盖文本动作互转、预测补间、长序列与音乐舞蹈等多任务，并在多项公开基准上对比强专用基线。

- 主要短板：双人评测中多数基线丢弃绝对根位置需回注真值根轨迹而本文直接世界坐标评测，比较条件不完全公平。

- 主要短板：声称支持流式与任意长度生成却无RTF、前瞻延迟与硬件实测支撑，仅为口头工程声明。

- 主要短板：舞蹈到音乐仅报告节拍对齐与FAD类客观指标而无人工听测，语音到手势正文未给出可核对具体数值。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
