---
title: "Revisiting Two-Stage Audio Chord Recognition in the Deep-Learning Era: Leveraging Multi-Pitch Estimation and Symbolic Pretraining"
date: 2026-12-14
draft: false
description: "把音频和弦识别拆为多音高估计与符号预训练的和弦识别，用转录数据解决乐器多样性、用符号和弦数据解决和声多样性，在古典上超过端到端并可微调迁移到流行，代价是联合微调计算量大而收益小。"
tags: ["迁移学习", "和弦识别", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "两阶段音频和弦识别：先估计多音高再做和声建模"
paper_digest_original_title: "Revisiting Two-Stage Audio Chord Recognition in the Deep-Learning Era: Leveraging Multi-Pitch Estimation and Symbolic Pretraining"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-266"
paper_digest_workbench_source_sha256: "f9353440abba98c6b6014d2da7d29af9287bee2b4581263682177f493a2ce258"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_266.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1ROT53YqkYdCGWM8uKe_rMFWe0RadHj--&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "和弦识别"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "把音频和弦识别拆为多音高估计与符号预训练的和弦识别，用转录数据解决乐器多样性、用符号和弦数据解决和声多样性，在古典上超过端到端并可微调迁移到流行，代价是联合微调计算量大而收益小。"
paper_digest_reader_sections: [{"heading":"音频和弦识别为何缺少可直接训练的大量标注","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"端到端、符号与两阶段三条路线如何分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多音高估计与和弦识别如何拼接并处理分布错位","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三类数据与三段训练配置如何组织","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"古典与流行上的定量对比说明了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、代价与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany"],"name":"Yiwei Ding"},{"affiliations":["Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany"],"name":"Yannik Venohr"},{"affiliations":["International Audio Laboratories Erlangen, Germany"],"name":"Sebastian Strahl"},{"affiliations":["International Audio Laboratories Erlangen, Germany"],"name":"Meinard Müller"},{"affiliations":["Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany"],"name":"Christof Weiß"}]
paper_digest_abstract_sha256: "4321102eb7a2f1cf34592bc28f16e959f267f63eed34a2e693753849c699c3df"
paper_digest_sidecars: {"citation.bib":{"sha256":"9cd4039c4c16d7378077f242f4c5566f17cfea68c92c9719f3f3c21b50f5eb92","url":"/audio-research-portal/client/papers/2026-12-14/conference-cb9d64949dcb5abd82fb6b17/citation.bib"},"citation.json":{"sha256":"7286621d4837a4bb07fc82575c673071284a3d93cc960fd9caf546f59849ab6a","url":"/audio-research-portal/client/papers/2026-12-14/conference-cb9d64949dcb5abd82fb6b17/citation.json"},"citation.ris":{"sha256":"49b5f14b518d236bddff13049fdf352e6645ef35b6451de8c99eddb17fc918b6","url":"/audio-research-portal/client/papers/2026-12-14/conference-cb9d64949dcb5abd82fb6b17/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d42d97e81b4ce9fbee09229f40a138609d62d7c9c508d4b6dce35cdf72d5819f","url":"/audio-research-portal/client/papers/2026-12-14/conference-cb9d64949dcb5abd82fb6b17/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-266"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_266.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1ROT53YqkYdCGWM8uKe_rMFWe0RadHj--&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "33948e6dce43681e9191fabf0c47ff1d5d293c46d3b0c007fcf466f1ff2b8170"
paper_digest_api_reader_plan_sha256: "5904bafafab7551a225a8674b9565d0ee5d7c3f162b8ab23354d62691451c07e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fcf2db123618bf8d21458641a7dce25de0e5c39126dbf10021f3b9ab708704b2"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "71a92921a9ad225a31d0e97ad8980dd7d190cea48a2a2effa36505eec2c3accb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e8c26c65c6dde06f47657967e09cf595914354e25a2f26fcdb6377bbc38a8fdf"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "477c15bbac93933185ef8f99678e31566df2c1d5e5d1a3f41102ff90d6acdf91"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"task","id":"task.chord-recognition","label":"和弦识别"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "迁移学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 两阶段音频和弦识别：先估计多音高再做和声建模

> 英文题目：*Revisiting Two-Stage Audio Chord Recognition in the Deep-Learning Era: Leveraging Multi-Pitch Estimation and Symbolic Pretraining*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-266`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_266.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1ROT53YqkYdCGWM8uKe_rMFWe0RadHj--&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [和弦识别](/audio-research-portal/papers/?concept=task.chord-recognition)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yiwei Ding：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany
- Yannik Venohr：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany
- Sebastian Strahl：International Audio Laboratories Erlangen, Germany
- Meinard Müller：International Audio Laboratories Erlangen, Germany
- Christof Weiß：Center for Artiﬁcial Intelligence and Data Science, University of Würzburg, Germany

## 📌 核心摘要

**问题与瓶颈：** 音频自动和弦识别（A-ACR，指从音频预测随时间变化的和弦符号，区别于从符号乐谱预测和弦的 S-ACR）长期受限于音频端和弦标注稀缺，标注费时且需要乐理知识。早期工作多用两段式，先提取色度等音高表示再做和声推断，深度学习时代主流转向从谐波常数 Q 变换等时频输入直接映射到和弦符号的端到端模型。该路线把乐器与录音声学差异和和声建模耦合在一个网络中学习，在多乐器与多版本古典录音条件下负担较重，也难以复用已有的大规模转录数据与符号和弦标注。

**核心思路与方法架构：** 本文把 A-ACR 显式拆成多音高估计（MPE，指逐帧估计每个音高出现概率）加和弦识别两段，并分别在标准任务上独立预训练，保留可组合与可单独分析的模块化结构。沿一条音频样本看，谐波 CQT（HCQT）先送入基于卷积神经网络（CNN，指用卷积提取局部时频模式的网络）的 ClassicPitch 输出逐帧音高概率，再下采样到 10 Hz 后送入和弦识别模块输出和弦符号及其根音、低音与组成音级结构。ClassicPitch 含 6 层 ConvNeXt 工作在每半音 3 bins 分辨率加 10 层 ConvNeXt 工作在每半音 1 bin 分辨率，和弦端主要用 2 层卷积加 4 层双向 GRU 的循环卷积网络（CRNN），另用 4 层 Conformer 验证架构无关性。组合后先冻结 MPE 只微调和弦模块以弥合软预测与二进制乐谱输入及物理时间与小节时间的分布差异，可选再联合微调 MPE，但原文报告后者成本高。

**关键实验与核心代价：** 在古典音乐三个音频评测集 SWD、BPSD、BSQD 上，同一 BSQD 划分与四和弦（tetrads）加权和弦符号召回率（WCSR，越高越好 ↑）下，端到端 Chord-S 为 61.04 且 Joint-S 为 62.02，而两段式 MPE 加从零训练和弦模块 MPE + Chord-S 为 64.22，高于两个基线。在同一 BPSD 划分与 tetrads WCSR 下，MPE + Chord-S 为 73.66，而经符号预训练再微调的 MPE + Chord-F 为 74.92，高于前者，说明符号预训练有益。在流行音乐 Isophonics 与 Billboard 聚合评测上，同一音级平均精度（PC/AP，越高越好 ↑，阈值无关）下，直接在流行音乐训练的 Chord-S 为 92.32 且 Joint-S 为 92.01，而古典符号预训练后在流行音乐微调的 MPE + Chord-F（P）为 92.90，高于两个基线。主导代价是联合微调不再能预存 MPE 输出，ClassicPitch 浮点运算量约为 CRNN 的 44 倍，训练减速约 6 倍，且联合微调后中间表示不再保证可解释。

**适用边界与深读导览：** 结论成立前提是西方古典音乐的多音高与符号和弦资源可用，以及评测采用帧级 WCSR 与音级平均精度并屏蔽无和弦帧，未覆盖无乐谱民族音乐、强打击乐流行混音与实时部署约束。BSQD 与符号预训练 DCML 语料标注者与标准更接近，预训练知识迁移更好，也提示单一标注标准的过拟合风险。下文值得重点核查的是多音高前端质量如何决定免微调拼接能否成立，以及谐波建模瓶颈与音频处理残差各自占比。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/DCMLab/dcml_corpora> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音频和弦识别为何缺少可直接训练的大量标注

#### 任务来源与早期做法

自动和弦识别要回答每一时刻响的是什么和弦。本文区分两种任务。音频和弦识别以录音为输入，直接听出和弦符号。符号和弦识别以乐谱导出的音高表示为输入，判断和声功能。前者难在乐器、录音与混响多变，后者难在和声本身复杂，转位、七和弦与经过音都会改变判断。两种任务共享和声知识，但输入形态与时间基准不同，为后续复用符号数据留下接口。

早期音频方法大多分两步走。第一步从音频提取色度特征等音高表示，第二步用隐马尔可夫模型等和声模型推出和弦。深度学习兴起后，主流改为端到端做法。网络从谐波常数 Q 变换等时频输入直接预测和弦，不再显式保留中间音高层。这种做法把音频处理与和声建模压进同一个网络，训练时需要大量带和弦标注的音频，而此类标注恰恰最为稀缺。

#### 可复用资源与模块分工

瓶颈在于音频和弦标注本身稀缺。给录音逐段标和弦既费时又需要专业听力与乐理，大规模数据难以积累。相比之下，两类邻近资源更丰富。一类是多音高估计的转录数据，钢琴与吉他有自动生成的标注，多乐器也有经由音频与乐谱对齐半自动得到的数据，多集中在古典音乐。另一类是符号乐谱上的和弦标注，古典音乐因和声理论成熟而更易从谱面推断，覆盖共性实践时期多种体裁与音乐形式。

本文因此重提两阶段，但用深度学习重做两个部件。多音高模块负责把音频变为每一帧每个音高的存在概率，解决乐器与声学多样性。和弦模块负责把音高表示变为和弦符号，解决和声多样性。两部分可分别用转录数据与符号数据预训练，再拼接微调。这样既保留模块化带来的可诊断性，也让音频处理与和声建模各自利用更适合的大规模数据。

在实现上，多音高模块以谐波常数 Q 变换为输入，输出帧级音高概率。所用 ClassicPitch 由卷积网络构成，先用六层 ConvNeXt 在每半音 3 个频点分辨率下处理，再用十层 ConvNeXt 在每半音 1 个频点分辨率下细化。消融对照采用轻量卷积结构的 BasicPitch，使用原作者提供的检查点，且其训练数据与音频和弦数据无重叠。主要和弦模块为 CRNN 模型，由两层卷积与四层双向门控循环单元构成，先预测根音、低音与组成音级，再拼接后经线性层汇总为和弦符号。为验证结论不限于单一结构，论文还引入四层 Conformer 模型做对照，同样预测结构化表示，只是改用规则解码器得到符号。两类结构在训练与评估时都屏蔽无和弦帧。

数据规模支撑这种分工。多音高预训练用了 17 个转录数据集，共 152 小时音频，每批 128 个样本，每个样本含 100 帧谐波常数 Q 变换，约 2.3 秒，共训练 60000 步，学习率为 \(10^{-4}\) 并配合预热与余弦退火。符号预训练用了 12 个古典语料，共 46264 小节与 392 个乐章，采用五折划分，其中三折训练、一折验证与一折测试，每批 64 个样本，每个样本含 160 帧音高表示，对应 8 个小节，共训练 50 轮。

符号预训练中 CRNN 模型的学习率为 \(5\times 10^{-4}\)，Conformer 模型的学习率为 \(10^{-4}\)，均配合预热与余弦退火。音频微调用了 126 个乐章的多版本录音，共 114 小时音频，每批 64 个样本，每个样本含 100 帧多音高输出，对应 10 秒，共训练 30 轮，各结构学习率相对预训练降低为十分之一。为控制容量对照，端到端 Joint-S 把多音高与和弦模块直接拼接后从零训练，而 Chord-S 仅训练和弦模块且改用常数 Q 变换为输入，因为用谐波常数 Q 变换反而出现过拟合。

拼接时把多音高输出降采样至 10 Hz，并保留软预测值以传递置信度，二值化的影响留待消融检验。符号预训练见的是二值乐谱与小节时间，而多音高给出的是含误差的软值与秒级时间，且随速度变化而伸缩。这一差异需要靠固定多音高、微调和弦模块来弥合。提前算好降采样输出可以节省计算，若同时放开两部分做联合微调，则需以 10 Hz 输入重算多音高并省去降采样，计算代价明显上升。评估沿用加权和弦符号召回率的大小三和弦与四音规则与音级平均精度，前者借助 mir_eval 实现，后者比较软预测的音级活跃度且与阈值无关。

### 端到端、符号与两阶段三条路线如何分工

理解本文先要看清 3 条路线的输入与输出。端到端以音频时频为起点，和弦为终点。符号路线以乐谱音高为起点，和弦为终点。两阶段以音频为起点，先得到音高表示，再得到和弦。中间表示是全文枢纽，它既是多音高估计的目标，也是和弦识别的输入，其质量决定拼接是否顺畅。

下面这张原图把 3 条路线画在同一坐标下，上方给出具体例子有助于入门读者建立直觉，请先对照音频、乐谱与标注三列的位置关系阅读，再看下方橙色箭头的起点与终点差异。

[![原论文 Figure 1：Pipelines for automatic chord recognition (ACR): (a) end-to-end audio ACR mapping input such as…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/c4492d7f5b65/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/c4492d7f5b65/figure-1.png)

*论文图 1：三条和弦识别路线：端到端直达和弦、符号输入预测和弦、两阶段经由音高表示过渡（原论文 Figure 1）。*

图中上排左侧为音频波形，中间为小提琴声部谱例，右侧为带起止时间的文本标注，例如 2.52 至 3.74 秒为 C 大三和弦。中排把它们抽象为谐波常数 Q 变换的红蓝能量图、蓝色横线的音高钢琴卷帘与分段着色的和弦条带。下排 3 条橙色路径中，端到端从左直达右，符号路线从中到右，两阶段从左到中再到右，圆点颜色区分起点与中间产物。

这种画法点出端到端的代价。它省掉中间监督，看似简洁，却要求同一网络同时学会抗混响、分离声部与理解和声，数据不足时容易过拟合。符号路线相反，输入是干净的二值音高，不用处理音频，但它期待的输入是按小节组织的乐谱时间，与音频的物理秒时间并不一致。两阶段的价值在于把两种时间与两种噪声分开处理，前端学秒级声学，后端学和声逻辑，中间用概率型音高表示衔接。

### 多音高估计与和弦识别如何拼接并处理分布错位

多音高模块以谐波常数 Q 变换为输入，输出逐帧音高概率。本文主要使用 ClassicPitch，它先用 6 层卷积网络在每半音 3 个频点的分辨率上处理，再用 10 层卷积网络在每半音 1 个频点的分辨率上细化。对照的 BasicPitch 是更轻量的卷积结构，多音高精度较低。输出中每个元素可理解为某一帧某一音高存在的置信度，取值在 0 到 1 之间，属于软预测。

和弦模块在符号阶段以乐谱导出的二值音高为输入，输出和弦符号。本文主要使用循环网络，它含 2 层卷积与 4 层双向门控循环单元，先预测根音、低音与组成音级三组结构化表示，再经线性层得到和弦符号。对照的 Conformer 为 4 层结构，同样预测结构化表示但用规则解码器得到符号。训练与评测都掩蔽标为无和弦的帧，因为这类帧无法编码为根音与音级。

下图是全文最重要的执行框图，左侧两个预训练互不干扰，右侧拼接后只调后端，请重点看虚线复用关系与左右两侧预测和目标的配对方式。

[![原论文 Figure 2：Overall diagram of the two-stage approach for deep-learning-based A-ACR.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/c4492d7f5b65/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/c4492d7f5b65/figure-2.png)

*论文图 2：两阶段总体训练框图：左上多音高预训练、左下符号和弦预训练、右侧拼接后音频微调（原论文 Figure 2）。*

左上绿框展示多音高预训练。谐波常数 Q 变换进入多音高模型得到红色预测，右侧蓝色为来自对齐乐谱的目标，双向箭头表示逐帧比对学习。左下紫框展示符号和弦预训练。乐谱音高进入和弦模型得到预测和弦，右侧为目标和弦，双向箭头同样表示监督。两条绿色与紫色虚线把预训练好的模块送往右侧橙框，右侧自上而下为变换、多音高模块、音高预测、和弦模块与和弦符号。

拼接时有两个关键处理。第一是时间分辨率对齐。多音高常用更高帧率，和弦识别目标为 10 Hz，因此把多音高输出降采样到 10 Hz 后再送入和弦模块。按原文例子理解，1 秒音频在和弦端对应 10 帧，每帧 100 ms。若仍用多音高预训练的约每秒 43 帧，则 1 秒约有 43 帧需要压缩到 10 帧。第二是分布错位。符号预训练见过的是干净二值谱面，而真实多音高输出是带误差的软值，且乐谱时间按小节恒速推进，音频时间按秒随速度变化。本文默认冻结多音高、只微调和弦模块，预先算好降采样输出以省计算。可选的联合微调把两者一起调，但需以 10 Hz 输入重跑多音高，且中间表示不再保证仍像音高。

### 三类数据与三段训练配置如何组织

三类数据各有分工，初学者容易混淆其作用。多音高预训练吃转录数据，目标是听准音高，不关心和弦。符号预训练吃古典符号语料，目标是理解和声，不接触录音。音频微调吃带和弦标注的录音，目标是弥合软预测与干净谱面的差距。古典微调与流行微调使用不同录音集，用于检验风格迁移。原文为避免泄漏，符号预训练排除了与音频微调重叠的贝多芬四重奏与奏鸣曲。

下表完整抄录原文的数据集清单，阅读时请按左侧三组分组理解。第一组为多音高预训练的 17 个转录集，第二组为符号预训练的古典语料，第三组为音频微调与跨风格的古典与流行集，组内并列的数据集属于同一训练用途。

|  | RWC Classical [42] | ChoraleBricks [43] |
| --- | --- | --- |
|  | TRIOS [44] | CSD [45] |
|  | MAESTRO [12] | Bach10 [46] |
|  | YouChorale [47] | URMP [48] |
| MPE Pretraining | GAPS [15] | DagstuhlChoirSet [49] |
|  | MusicNet [50] | GuitarSet [14] |
|  | WRD [17] | BSED [51] |
|  | Mutopia [52] | RUBATO [t.b.p.] |
|  | Phenicx [17] |  |
|  | Corelli Trio Sonatas [25] |  |
| Chopin – Mazurkas |  |  |
|  | Debussy – Suite Bergamasque [28] |  |
| Dvoˇrák – Silhouettes |  |  |
| Grieg – Lyric Pieces |  |  |
| S-ACR Pretraining |  |  |
| Liszt – Années de Pèlerinage |  |  |
| Medtner – Tales |  |  |
|  | Mozart – Piano Sonatas [27] |  |
| Schumann – Kinderszenen |  |  |
| Tchaikovsky – The Seasons |  |  |
|  | SWD [16] |  |
|  | BPSD [18] |  |
| A-ACR Fine-tuning | BSQD [t.b.p.] |  |
|  | Isophonics [53] |  |
|  | Billboard [54] |  |

该表说明数据规模差异是设计前提。多音高侧共 152 小时音频，符号侧共 392 个乐章与 46 264 小节，古典音频微调侧共 126 个乐章的多版本录音与 114 小时音频。训练配置也按阶段区分。多音高每批 128 个样本、每样本 100 帧约 2.3 秒、共 60 000 步。符号每批 64 个样本、每样本 160 帧对应 8 小节、共 50 轮。音频微调每批 64 个样本、每样本 100 帧对应 10 秒、共 30 轮且学习率降为预训练的十分之一。

评测口径需要提前讲清，否则会误读提升。加权和弦符号召回率是在帧级别按时长加权合并的召回率，不是跨曲目的宏平均，大三小三规则与七和弦等四音规则分别计分。组成音级平均精度是对软预测的音级活动分数计算的阈值无关指标，数值越高表示音级排序越准。为与 Conformer 公平对比，循环网络的和弦符号也从结构化表示解码得到。配置符号中，从零训练记为 S，预训练记为 P，微调记为 F，古典训练记为 C，流行训练记为 P，需结合上下文区分大小写含义。

### 古典与流行上的定量对比说明了什么

#### 评测公平性与主要趋势

评测在 5 折交叉验证下进行，古典用三套录音集，流行用两套录音集的合并分数。端到端基线包含只训和弦模块的 Chord-S 与拼接后从零训练的 Joint-S，后者用于排除单纯增加参数量的解释。两阶段包含直接拼接预训练模块的 MPE + Chord-P、冻结多音高只调和弦的 MPE + Chord-F，以及两者全调的 Joint-F。所有对比都在同一划分与同一掩蔽规则下进行。

正文报道的古典逐库趋势是，两阶段已能稳定超过端到端。仅把预训练多音高输出作为输入而不做符号预训练时，在同一 BSQD 划分下四音和弦规则加权和弦符号召回分数从 Chord-S 的 61.04 分与 Joint-S 的 62.02 分提升到 MPE + Chord-S 的 64.22 分，原文为裸数字未标单位符号，数值越高表示越好。直接拼接的 MPE + Chord-P 在未见过测试集时仍可得到与从零训练接近的组成音级平均精度，例如 BPSD 上为 95.43。微调后的 MPE + Chord-F 进一步拉开差距，在 BPSD 四音规则上达到 74.92，而联合全调的 Joint-F 几乎不再提升，却带来约 44 倍浮点运算与约 6 倍训练减速。

#### 多音高消融与软预测的作用

下表为跨三套古典集的合并分数，保留了端到端基线与两阶段主策略，便于一次看清预训练、微调与弱前端的各自影响，表后一段逐步解释关键对照。

| Config. | majmin | tetrads | PC/AP |
| --- | --- | --- | --- |
| Chord-S | 77.12 | 64.25 | 91.56 |
| MPE + Chord-P | 74.42 | 64.15 | 91.89 |
| MPE + Chord-F | 80.85 | 69.91 | 92.92 |
| - use BasicPitch | 77.35 | 65.17 | 91.68 |

在所展示的 4 个数据行中比较，MPE + Chord-F 在三列上均为最高。它在 majmin 上为 80.85，高于弱前端的 77.35、端到端的 77.12 与直接拼接的 74.42。在 tetrads 上为 69.91，高于 65.17、64.25 与 64.15。在 PC/AP 上为 92.92，高于 91.89、91.68 与 91.56。按原文算一步，直接拼接时把 ClassicPitch 换为 BasicPitch 会使 tetrads 从 64.15 跌到 34.98，差值为 29.17，说明未微调时后端对前端分布极敏感。微调后差距缩小为 69.91 与 65.17 的 4.74，弱前端仍接近端到端，表明微调补偿了前端不足。

同一消融还说明软值有用。二值化多音高输出在两个基础配置下三列均略降，例如微调配置下 tetrads 从 69.91 降到 69.59。用乐谱音高这一理论上限输入时，微调配置下 tetrads 为 71.07。按原文算一步，71.07 − 69.91 ＝ 1.16，仅占错误中很小一部分，原文据此判断当前主要瓶颈在和声建模而非音频前端。这一判断依赖上限实验不可直接部署，因为真实推理时没有乐谱。

#### 跨风格迁移到流行的代价与收益

下表为流行上的合并分数，括号中 C 表示在古典上训练或微调，P 表示在流行上训练或微调，阅读时需先固定括号再跨行比较，否则会把风格差异误读为方法差异。

| Config. |  | majmin | tetrads | PC/AP |
| --- | --- | --- | --- | --- |
| Chord-S (C) |  | 65.04 | 45.78 | 87.36 |
| Joint-S (C) |  | 64.77 | 46.11 | 87.33 |
| Chord-S (P) |  | 77.79 | 58.62 | 92.32 |
| Joint-S (P) |  | 78.49 | 59.10 | 92.01 |
| MPE + Chord-P | (C) | 69.11 | 50.80 | 89.02 |
| MPE + Chord-F | (C) | 70.00 | 50.62 | 89.25 |
| MPE + Chord-F | (P) | 79.11 | 60.59 | 92.90 |

该表逐格核对后可得，在流行测试上，MPE + Chord-F 的流行微调版本在三列上均为最高。它在 majmin 上为 79.11，高于 Joint-S 流行版的 78.49 与 Chord-S 流行版的 77.79。在 tetrads 上为 60.59，高于 59.10 与 58.62。在 PC/AP 上为 92.90，高于 92.32 与 92.01。未见过流行的古典版本明显偏低，例如 MPE + Chord-F 古典版 tetrads 仅 50.62，说明乐器、和弦词表与和声习惯的域偏移同时存在。仅在古典上微调几乎无助于流行，直接拼接的 50.80 与古典微调的 50.62 接近，只有用流行数据微调后端才能跨过域差距。

### 假设边界、代价与复现前提

#### 适用前提与分布差异

本文结论依赖三个前提。第一，转录数据与符号数据主要来自古典音乐，多音高与和弦模块都没有在预训练中见过流行音乐，因此跨风格仍需流行标注做后端微调，不是未经适配直接应用。第二，符号预训练的标注风格单一，与 BSQD 标注一致时四音规则迁移更好，这既是优势也是对单一标注标准的过拟合风险。第三，上限实验用乐谱音高代替多音高输出，只能诊断瓶颈，不能作为可运行策略。

分布差异是需要微调的直接原因。符号预训练看到的是完美二值输入与小节时间，多音高给出的是含误差的软值与秒级时间，且随速度变化而伸缩。固定多音高并微调和弦模块，正是为了适配这种输入变化，同时保留已学到的和声知识。跨体裁时，只在古典数据上微调几乎不能改善流行表现，只有用流行数据微调和弦模块，才能弥合乐器、和弦词表与和声惯例的差异，并把符号预训练的知识带到流行音乐。

多音高前端的质量决定拼接方式的稳健性。较轻量的 BasicPitch 输出偏软，直接拼接时与符号预训练的二值输入差距过大，容易导致性能明显下滑。在三数据集汇总上，MPE + Chord-P 的四音规则为 64.15，换用 BasicPitch 后降至 34.98。较强的 ClassicPitch 输出接近二值，更贴近符号输入，因而免微调拼接也能工作。微调和弦模块后，两者差距缩小，但强前端仍保持领先。

二值化会丢掉置信度信息，保留软预测更为稳妥。汇总结果中，MPE + Chord-P 二值化后四音规则从 64.15 降至 63.59，MPE + Chord-F 二值化后从 69.91 降至 69.59，均为小幅下滑。用乐谱音高代替预测只能小幅提升，MPE + Chord-F 从 69.91 升至 71.07，差值为 1.16，不足错误部分的 5%，说明当前瓶颈更多在和声建模，而非音频处理。

#### 工程取舍与复现说明

工程选型上，本文推荐冻结多音高、只微调和弦模块。联合微调在古典数据上几乎不带来进一步提升，却因高时间分辨率而大幅增加计算。ClassicPitch 的浮点运算量为 CRNN 模型的 44 倍，训练减速为 6 倍，且中间表示不再保证有明确音乐含义。若前端换为更弱的轻量模型，直接拼接会明显下降，微调后虽可恢复到接近端到端对照，但仍低于强前端，因此前端质量在免微调场景下更为关键。

跨体裁实验也表明，经流行数据微调的两阶段模型强于直接在流行数据上训练的端到端对照，体现了符号预训练知识的可迁移性。在 2 流行数据集汇总上，MPE + Chord-F（P）的音级平均精度为 92.90，高于 Chord-S（P）的 92.32 与 Joint-S（P）的 92.01，而 MPE + Chord-F（C）仅为 89.25。在古典上微调几乎不能改善流行表现，只有用流行数据微调和弦模块，才能弥合乐器与和声惯例的差异。

复现时需区分三件事。数据方面，论文提到的 DCML 语料有公开链接可供查阅，但这只说明该语料被提及，不等于作者代码已经公开。代码方面，论文正文给出了仓库链接，所给材料未验证其当前可达性，不应写为已经可用。运行方面，原文披露了批大小、步数、轮数、学习率与 10 Hz 目标分辨率，但未披露采样率、频点数与硬件型号，缺失项不应按惯例补充。所给材料未见附录。未验证的范围包括打击乐突出的流行多音高、其他体裁的通用模型以及除微调外的迁移方法，这些都留待后续工作检验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为谐波常数 Q 变换，和弦识别目标时间分辨率为 10 Hz，多音高预训练每样本 100 帧约 2.3 秒，音频微调每样本 100 帧对应 10 秒，符号预训练每样本 160 帧对应 8 小节，原文未披露采样率与频点数。
- **训练与评测数据**：多音高预训练用 17 个转录集共 152 小时音频，符号预训练用除贝多芬四重奏与奏鸣曲外的 12 个古典语料共 46,264 小节与 392 个乐章，音频微调用 3 个古典集共 126 个乐章与 114 小时音频，跨风格用流行集，均为 5 折交叉验证。
- **算力与训练耗时**：原文未披露 GPU 型号与数量，仅说明联合微调因多音高高时间分辨率而成本高，预先计算降采样输出可省计算，联合训练减速约 6 倍。
- **核心超参数与配置**：多音高批大小为 128，步数为 60,000，学习率为 \(10^{-4}\) 带预热与余弦退火，符号预训练批大小为 64，轮数为 50，循环网络学习率为 \(5\times 10^{-4}\)，Conformer 学习率为 \(1\times 10^{-4}\)，音频微调轮数为 30 且各结构学习率降为十分之一。
- **推理速度与部署开销**：ClassicPitch 浮点运算量约为 CRNN 循环网络的 44 倍，联合微调后中间表示不再保证可解释，原文未披露实时率与显存，推理时默认冻结多音高并直接使用其软预测。
- **开源产物与协议状态**：正文给出两阶段代码仓库链接，原文未说明可直接运行，DCML 语料为论文提及的第三方链接，不代表作者代码已开源。
- **附录与补充材料要点**：所给材料未见附录，训练划分、解码细节与掩蔽无和弦帧的说明均在正文第 2 节与第 3 节中。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一 BSQD 划分 tetrads 下 MPE+Chord-S 以 64.22 超过 Chord-S61.04 与 Joint-S62.02，含容量对照的扎实提升。

- 核心优势：同一 BPSD 划分 tetrads 下 MPE+Chord-F74.92 超过 MPE+Chord-S73.66，流行聚合 PC/AP92.90 超过流行直训 92.32，证实符号预训练与跨流派迁移。

- 核心优势：以 17 个转录数据集 152 小时预训练 MPE 与 12 个 DCML 语料 46264 小节预训练和弦模块，配合前端替换与二值化直接消融支撑瓶颈分析。

- 主要短板：免微调 MPE+Chord-P 聚合 tetrads64.15 未超基线 64.25，换 BasicPitch 跌至 34.98，古典微调流行 tetrads50.62 亦未超免微调 50.80，并非全指标最优。

- 主要短板：联合微调改用 10 Hz HCQT 并省去下采样致管线不一致，多条件同变不宜单归因，且结果未报告统计显著性检验与方差。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
