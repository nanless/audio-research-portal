---
title: "MoMCE: Mixture of Modality and Cue Experts for Multimodal Deception Detection"
date: 2026-12-09
draft: false
description: "针对视听说谎检测中模态冲突与个体线索异质性，MoMCE 以提示感知的线索专家混合与模态专家混合分别建模层内多样性与层间权重，并在三个数据集上取得七成指标最优，代价是依赖粗阈值与极端熵目标且未验证部署成本。"
tags: ["混合专家模型", "提示学习", "音视频", "音视频理解"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "模态冲突与线索差异下说谎检测如何按样本加权与分工"
paper_digest_original_title: "MoMCE: Mixture of Modality and Cue Experts for Multimodal Deception Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3964"
paper_digest_workbench_source_sha256: "da2fbdb49e8c56b60b7ed0925f7f4afff15c1570e485bff84f1b3a9fc4634ccd"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3964"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3859.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频理解"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视听说谎检测中模态冲突与个体线索异质性，MoMCE 以提示感知的线索专家混合与模态专家混合分别建模层内多样性与层间权重，并在三个数据集上取得七成指标最优，代价是依赖粗阈值与极端熵目标且未验证部署成本。"
paper_digest_reader_sections: [{"heading":"说谎时声画为何各说各话：模态冲突与线索异质性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MoMCE 双层混合专家总览：先分线索再按需加权","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"提示感知的线索专家与模态专家如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"域内与跨域评测：协议公平性与七成指标领先的前提","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态与线索专家各自带来多大提升：双重消融与权重稀疏性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"多样性与一致性约束是否防止专家坍缩：损失消融与分工证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现前提：何时选用双层混合专家","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Wuhan University"],"name":"Dongliang Zhu"},{"affiliations":["Wuhan University"],"name":"Ruimin Hu"},{"affiliations":["Great Bay University","Dongguan Key Laboratory for Intelligence and Information Technology"],"name":"Zitong Yu"},{"affiliations":["Nanyang Technological University"],"name":"Xiaobao Guo"},{"affiliations":["Wuhan University"],"name":"Mei Wang"},{"affiliations":["Great Bay University"],"name":"Shuo Ye"},{"affiliations":["Guangdong Laboratory of Artificial Intelligence and Digital Economy (SZ)"],"name":"Fei Ma"},{"affiliations":["Sun Yat-sen University"],"name":"Xiaochun Cao"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"d4f90f8692b93f555c71f919502d93578bb7d02ea5d4964d13729884a83bba35","url":"/audio-research-portal/client/papers/2026-12-09/conference-6395921ed61b8bfb35531a1c/citation.bib"},"citation.json":{"sha256":"9cb1c2ddcd0167a31c53c999fc0efe3cb8e1b54b3e97bcc6ee75d9f358a6f437","url":"/audio-research-portal/client/papers/2026-12-09/conference-6395921ed61b8bfb35531a1c/citation.json"},"citation.ris":{"sha256":"b859607e511e840ff13aeed59d3fb97e1f5c2efa44183be5c56d399dc70b3b51","url":"/audio-research-portal/client/papers/2026-12-09/conference-6395921ed61b8bfb35531a1c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0d46695223b0f91dccf0153388280928283dd970e370888325692baec96f9c6b","url":"/audio-research-portal/client/papers/2026-12-09/conference-6395921ed61b8bfb35531a1c/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3964"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3964"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3859.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6f68e95ff44016f8f28ab4c0bcfb3d3619097f5d9dfa3cec2af92573677a77e6"
paper_digest_api_reader_plan_sha256: "666e759443a49f08f5ce13acd6f9b3c76fd9bb7eded645d391e250e8b45694cd"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "177d259fff2175135549f57733d1c955bf0b20c07a58dcfc9c9290f8a752b936"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5c67ba4df54370d1fc5503ad2465d1aefaef62ad697f687285fd8d5fa3457cb3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a1ca42826d92f4b5edebe1868e36a30ecba043dece3e4a5eed0b25b75c03660b"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8166467d02ceb667f101bd9594785559e9a58d68c3e4afa5d08da6fc9cec6260"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.prompt-learning","label":"提示学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "ff95880a45386b34b7a667e96fb2e949305c9fa61aa2c30e920e3ffcf98a1ae3"
paper_digest_publication_view_derivation_sha256: "49b50639ccb0213b90afc8da8b6b3969617ca95fbae84e2ba8e27c6cc07c96da"
paper_digest_publication_view_article_sha256: "913471d015de66cdd07d8ff1c4e3ad3df91a0e96942867ae791a195c8b8cdc3c"
---

# 📄 模态冲突与线索差异下说谎检测如何按样本加权与分工

> 英文题目：*MoMCE: Mixture of Modality and Cue Experts for Multimodal Deception Detection*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3964`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3964) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3859.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.9/10 | 技术严谨 6.5/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Dongliang Zhu：Wuhan University
- Ruimin Hu：Wuhan University
- Zitong Yu：Great Bay University；Dongguan Key Laboratory for Intelligence and Information Technology
- Xiaobao Guo：Nanyang Technological University
- Mei Wang：Wuhan University
- Shuo Ye：Great Bay University
- Fei Ma：Guangdong Laboratory of Artificial Intelligence and Digital Economy (SZ)
- Xiaochun Cao：Sun Yat-sen University

## 📌 核心摘要

**问题与瓶颈：** 音视频欺骗检测以视频段的人脸视觉流与语音声学流为输入，输出是否说谎的二分类判定。心理学证据表明说谎者难以在多模态上保持一致，例如表情受控但声音紧张，或声音平稳但表情泄露，导致各模态贡献随样本变化。同一模态内线索也高度个体化，视觉上有人眼动明显、有人依赖细微表情，音频上有人语速停顿变化、有人依赖音调情绪变化。现有自适应融合多对所有样本采用相同策略，无法处理冲突样本的错误路由，而依赖单一特征空间的编码器难以覆盖多样化个体线索，泛化受限。

**核心思路与方法架构：** 与对所有样本采用固定融合的最接近基线相比，实质增量是把模态与线索均视为专家并用可学习提示做样本级路由，保留共享主干以控制成本。单条视频段 U 先经 AlphaPose 截取人脸并均匀采样 64 帧，缩放到 160 × 160 像素后由 2D-CNN 编为 256 维特征，音频流由 1D-CNN 编为 512 维特征，两路再线性投影到 768 维统一空间并用跨模态注意力构建第三路交互表示。对视觉与音频分支，每层在冻结的 ViT 或 W2V2 共享 Transformer 块前拼接门控提示与专家提示，门控提示经自注意力感知上下文后投影为路由分 \(s\) 并经 Softmax 得权重 \(\alpha\)，加权融合 8 个线索专家的输出得到模态表示 \(Y_{v}\)、\(Y_{a}\) 与交互表示 \(Y_{i}\)。模态级再抽取模态门控提示计算分数 \(u\) 与权重 \(\beta\)，加权得融合表示 \(Y_{c}\) 并经前馈网络输出预测，全过程为离线整段推理，未声称流式或严格因果。

**关键实验与核心代价：** 在 DOLOS 数据集上，准确率 ACC 从 DLF-BRAM 的 78.86% 变为 MoMCE 的 79.10%，F1 分数从 82.27% 变为 82.38%，AUC 从 77.72% 变为 78.09%，三项均高于所列最强基线。在 Bag-of-Lies 数据集上，ACC 从 60.05% 变为 61.09%，高于该基线，但 F1 为 52.91%，低于 FacialCueNet 的 63.26%，AUC 为 60.93%，略低于 DLF-BRAM 的 61.07%。在 MU3D 数据集上，ACC 从 57.64% 变为 58.58%，F1 从 60.07% 变为 60.35%，AUC 从 57.19% 变为 58.69%，三项均高于所列可比基线，合计 9 个指标中 7 项最好。跨域三组平均 ACC 从 PECL 音频分支的 54.58% 变为 MoMCE 的 57.75%，12 个指标中 8 项最好，但已较域内 79.10% 大幅回落。主导收益来自两路混合专家协同，完整模型在 DOLOS 上为 79.10%，而仅保留 MoME 的变体为 61.73% 与仅保留 MoCE 的变体为 65.62%，去除线索多样性损失后 Bag-of-Lies 的 F1 从 52.91% 变为 33.81%，明显回落。原文未提供可核对的参数量、显存占用、RTF 或推理时延，仅称效率分析见未提供的附录。

**适用边界与深读导览：** 结论成立前提是遵循原文的域内划分与人脸加音频双模态输入，未覆盖肢体动作丰富场景、强域偏移下的稳定性以及实时部署约束，跨域平均 ACC 已回落至 57.75% 即为例证。论文摘要声称代码可通过链接获取，但输入全文未给出可核验仓库地址，主张的稀疏路由与专家分工需结合可视化谨慎解读。欲深究提示路由与熵约束公式推导可查阅下方方法概述和架构，欲核对域内域外与消融细节可查阅下方实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 说谎时声画为何各说各话：模态冲突与线索异质性

欺骗检测要判断一段视频中的人物是否故意误导，输入是同步的人脸画面与语音信号，输出是真话或说谎的二分类结果。心理学研究指出，说谎者会刻意伪装，很难让所有通道同时保持一致。有人表情受控但声音发紧，有人声音平稳但表情泄漏，这种个体差异导致不同样本中各模态的可靠程度完全不同，统一看待必然失灵，固定权重融合在冲突样本上尤其脆弱。

已有主流路线多用特征拼接、决策融合或自适应融合，把多路表示按固定方式合并，对所有样本使用同一套权重。当某一模态被伪装带偏时，不可靠证据会污染最终判断。另一类工作引入更多手作特征或更强编码器，但仍依赖单一特征空间，无法适应眼动、表情、语速与语调等异质线索，跨个体泛化能力受限，换一个场景就容易失效。

为了直观理解上述冲突，下面的示意把 3 路证据的矛盾画在同一张图上。左侧并列给出视觉、音频与交互 3 路输入的表情符号与示例图标，右侧把 3 类特征画成三团点云，中间用碰撞标记表示不一致，横轴直接标为模态冲突。这种画法把抽象的证据不一致变成空间分离，便于理解固定融合为何失效，可以对照左右两部分细看。

[![原论文 Figure 1：Example of modality conflict in multimodal deception detection.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7051259d0695/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7051259d0695/figure-1.png)

*论文图 1：三路证据矛盾示意：视觉显露说谎而音频与交互仍似真话导致冲突（原论文 Figure 1）。*

图中左侧视觉框配皱眉表情并附 2 帧人脸特写，音频框与交互框配微笑表情，分别附波形与相机加声波图标。右侧二维平面中蓝色、绿色与黄色三角点团彼此分离，团间画有双向箭头与红色星形碰撞，底部配哭脸符号。含义是同一说谎样本中视觉已显露线索，而另两路仍像真话，简单平均会稀释正确证据，直接拉低预测置信度与准确率，这正是后文按样本加权的动机。

### MoMCE 双层混合专家总览：先分线索再按需加权

与最近的自适应融合做法相比，MoMCE 保留视听双流输入但新增交互模态，把固定融合换成两层混合专家。视觉经人脸检测后每段均匀采样 64 帧，归一化并缩放到 160 × 160 像素，经二维卷积得到 256 维特征。音频经一维卷积得到 512 维向量，两路再经线性层统一投影到 768 维，形成长度为 L 的序列。默认每模态设 8 个线索专家，门控提示长度为 1 ，专家提示长度为 4 ，主干共享且冻结。

端到端数据流可以按序号追踪。第一步输入视觉序列与音频序列，形状均为 L × D ，其中 L 为序列长度，D 为嵌入维度。第二步各自进入线索专家混合模块，交互分支额外做跨模态注意力，输出模态级特征与交互表示。第三步模态路由网络根据门控提示算出 3 个权重，加权求和得到统一表示。第四步前馈网络把统一表示映射为真话与说谎的对数几率，再与真实标签计算交叉熵，可以学习的是提示与路由权重。

下面的总体框架图把上述两阶段画在同一张画布上，可以沿箭头从左向右细看。最左侧是视觉、交互与音频输入，中部是线索专家混合与路由网络，接着是三团模态特征，右侧是模态专家混合、冲突判定与多模态嵌入，最终指向真话与说谎。图例区分了特征标记、专家提示、门控提示与冻结模块，结构与前文序号完全对应，适合初学者建立整体印象。

[![原论文 Figure 2：Framework of MoMCE. The proposed framework consists of a promptaware MoCE for modeling diverse…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/28013bcbad62/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/28013bcbad62/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 2（出版显示裁切）。

*论文图 2：MoMCE 总体框架：线索专家先分模态内线索再由模态专家加权融合（原论文 Figure 2）。*

图中左侧 3 路输入分别用胶片、相机加声波与波形图标表示，中部每个线索专家框内含变换器模块与冻结符号，下方用不同颜色椭圆与解耦约束公式表示专家分开。线索路由网络旁画有柱状权重，中间三团按公式从上到下对应视觉、交互与音频特征，即蓝色团为 \(Y_v\) ，绿色团为 \(Y_i=f_i(X_v,X_a)\) ，黄色团为 \(Y_a=f_a(X_a)\) 。需特别说明，原论文印刷配图自身存在一处图例着色出入（原图原样保留以保证溯源真实性）：右侧虚线图例将绿色标为 Audio Feature、黄色标为 Interaction features，而中间两团下方公式将绿色标为交互特征 (Y_i=f_i(X_v,X_a))、黄色标为音频特征 (Y_a=f_a(X_a))；本文严格以左侧输入箭头、公式下标与论文方法正文为准，不强行改动原图。右侧盒内画有一致性加权损失、冲突判定与不一致样本稀疏柱状对比一致样本均衡柱状，底部多模态嵌入汇聚三色三角后输出对数几率，箭头走向与先分线索再加权完全一致。

### 提示感知的线索专家与模态专家如何分工

#### 线索提示的分工与路由执行

线索专家混合为每个模态维护 8 个专家，各专家共享同一个冻结的预训练主干，差异仅来自可以学习的专家提示。视觉分支主干采用视觉变换器 ViT，音频分支主干采用语音自监督模型 W2V2，提示引导主干偏向不同特征子空间，从而分别捕捉眼动、表情、停顿与语调等异质线索。同一主干参数共享保证了表示能力下限，提示差异则拉开专家分工，使单一编码器难以兼顾的多样模式得以分散建模。

输入序列之前拼接门控提示与专家提示，门控提示长度为 1，专家提示长度为 4，三者一同进入冻结的变换器模块参与自注意力计算。门控提示负责汇聚上下文并感知各专家响应，专家提示负责牵引表示偏置，两类提示与原始标记充分交互，避免量纲差异主导权重。视觉与音频两路标记先经二维卷积神经网络与一维卷积神经网络编码，再线性投影到 768 维统一空间，为后续提示路由提供可比输入。

门控提示在通过自注意力后汇聚当前样本的上下文信息，能够感知各专家对当前特征的响应强度。模型对汇聚后的门控标记做线性映射得到路由分数，再经归一化得到分布，以加权融合各专家的输出表示，得到该模态的统一特征。视觉与音频分支各自独立执行上述计算，分别得到视觉特征与音频特征，避免单编码器被最显著线索主导。这种加权不是固定平均，而是随样本变化的实例自适应选择，从而形成稳定的分工格局。

#### 交互专家的对齐与模态加权的约束过程

交互分支不直接编码单模态，而是让视听互查。每个交互专家内部为音频与视觉分别准备门控提示与专家提示，再以多头交叉注意力使一方以另一方为键值重构表示，实现显式对齐。随后取出两侧的门控标记与特征标记，经可以训练矩阵与非线性激活拼接融合，同样按线索路由加权得到最终交互表示。该设计把跨模态对齐做成独立专家，而不是事后简单拼接，因此能保留互补关系，适合处理时序与语义错位。

模态专家混合阶段复用模态门控提示，对视觉、音频与交互 3 路特征计算分数并归一化为分布，加权得到统一多模态表示，再经前馈网络输出预测。线索多样性损失计算同一样本下任意两个专家表示的余弦相似度并取平均，样本数为 \(B\) 时分母含 \(B\) 与专家数 \(M\) 的组合项，相似度越高惩罚越大。一致性加权损失先计算 3 个模态均值表示两两余弦相似度，再换算为冲突分数，并与阈值 0.5 比较划分真话、低冲突与高冲突样本。

训练目标是分类交叉熵加两项辅助损失，两项权重均为 0.1。为避免早期不稳定模态特征干扰路由，一致性加权损失在前 30 个轮次不启用。数据层面每段人脸片段均匀采样 64 帧并归一化为 160 × 160 像素，经二维卷积神经网络得到 256 维特征，音频经一维卷积神经网络得到 512 维向量，两者再线性投影到 768 维统一空间。优化采用 Adam，学习率为 \(1 \times 10^{-5}\)，共训练 100 个轮次，在 2 张 H100 上完成。推理时按同一加权路径确定性前向一次，原文未披露延迟、实时率与显存开销。

一致性目标用两种极端原型引导分布形态，真话与低冲突样本对应目标熵 1.0，鼓励 3 路相对均衡，高冲突样本对应目标熵 0.0，鼓励权重向更可靠模态集中。冲突分数由 3 路均值表示两两相似度换算得到，阈值 0.5 只做粗略划分，并非针对数据集精调。这种先均衡后集中的约束与提示路由配合，使可信模态在冲突样本上获得更高权重，权重稀疏形态与目标熵约束方向一致，缓解了不可靠模态对最终判定的拖拽。

### 域内与跨域评测：协议公平性与七成指标领先的前提

评测覆盖 DOLOS 、Bag-of-Lies 与 MU3D 3 个数据集，场景从综艺戏剧到实验室自发说谎与真实模拟。DOLOS 沿官方 3 个划分求平均，Bag-of-Lies 取含全部视频的 B 组并按被试划分做三折交叉验证，MU3D 含 320 段视频与 80 名被试，按 4 个人口组做四折以缓解身份与性别影响。同一数据集内所有方法走同一协议，指标为准确率、F1 与曲线下面积，数值越大越好，全程无人工听测参与，公平性建立在相同划分与相同指标方向上。

下表整理原文中关于准确率提升的连续表述，只保留准确率对照组与提升幅度，单位均在同一格内给出。该对照直接检验完整模型相对关系感知做法的增量，数值由原文逐字引用，可以结合做法构成理解其公平性与适用边界。原文完整 Table 1 中还包含 F1 与曲线下面积等多列，本精简整理仅聚焦准确率两组数字，避免引入无逐字证据的表头单位。

| 数据集 | 原文报告的准确率对照写法 | 原文报告的提升幅度 |
| --- | --- | --- |
| DOLOS | 78.86%→79.10% | 0.24% |
| BOL | 60.05%→61.09% | 1.04% |

精简整理显示，在 DOLOS 上对照组写法为 78.86%→79.10% ，提升幅度为 0.24% 。在 BOL 上对照组写法为 60.05%→61.09% ，提升幅度为 1.04% 。原文完整 Table 1（本精简表未列出）还报告 F1 与曲线下面积，作者称 3 个数据集九项指标中有七项最优。未胜出项包括面部手作特征带来的 F1 优势与融合肢体线索带来的曲线下面积优势，说明手作特征召回强但泛化弱，肢体信息在特定库中仍有补充作用。

跨域设置更为严苛，DOLOS 为戏剧场景，另两个库多为实验室场景，线索暴露程度不同。原文报告十二项数值中有八项最优，平均准确率从 54.58% 的音频单模态做法提升到 57.75% 。绝对值仍在 60% 上下徘徊，说明域偏移下说谎线索极易失效，当前最优仍远非可用水平，且原文未给出方差与置信区间，稳定性有待复核，工程落地前需要自有数据验证。

### 模态与线索专家各自带来多大提升：双重消融与权重稀疏性

下表为原文 Table 3 的精简摘录，保留 3 个数据集的准确率、F1 与曲线下面积，对比只用模态专家、只用线索专家与两者兼备，单位均为百分比。该对比直接检验两层专家是否互补，单用任一分支都只能看到部分增益，完整模型才能同时解决层间加权与层内多样性，可以结合数值细看提升幅度，判断哪一层贡献更大。

| MoME | MoCE | ACC | DOLOS F1 | AUC | ACC | BOL F1 | AUC | ACC | MU3D F1 | AUC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ✓ |  | 61.73 | 69.85 | 58.97 | 59.87 | 41.94 | 58.30 | 57.50 | 58.35 | 57.50 |
|  | ✓ | 65.62 | 71.65 | 63.86 | 60.40 | 44.14 | 59.44 | 57.63 | 54.64 | 53.64 |
| ✓ | ✓ | 79.10 | 82.38 | 78.09 | 61.09 | 52.91 | 60.93 | 58.58 | 60.35 | 58.69 |

精简表显示，DOLOS 上单用模态专家准确率为 61.73% ，单用线索专家为 65.62% ，两者兼备跃升至 79.10% ，F1 从 69.85% 与 71.65% 提升至 82.38% ，曲线下面积从 58.97% 与 63.86% 提升至 78.09% 。Bag-of-Lies 与 MU3D 上完整模型同样领先，增幅虽小但方向一致，表明两层专家分别解决层间加权与层内多样性，叠加后形成互补效应，缺一层都会明显回落。

为了验证模态专家是否在冲突样本上选中正确通道，下图展示 DOLOS 上 10 个冲突样本的 3 路权重分布。上排用正 1 与负 1 标注有益与冲突模态，下排给出视觉、音频与交互的具体权重，颜色越深权重越大，黑框标出每列的最大权重，横轴为样本序号，纵轴为模态类型，适合逐列对照有益标注与最大权重是否一致。

[![原论文 Figure 6：Visualization of conflicting samples and modality weights on DOLOS.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7051259d0695/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7051259d0695/figure-6.png)

*论文图 6：10 个冲突样本的有益标注与三路权重热图：深色为大权重（原论文 Figure 6）。*

图中第一个样本音频权重为 0.78 ，第四个样本视觉权重为 0.66 ，第七个样本交互权重为 0.79 ，第十个样本交互权重为 0.80 。除第五列外其余各列最大权重均落在上排标为正 1 的有益模态上，每列三数之和均为 1.00 。第五列上排音频标注为负 1 ，下排该列最大值仍为音频的 0.76 ，构成唯一例外。权重分布呈现明显稀疏性，大权重集中于单通道而非平均分配，与一致性加权损失的设计方向一致。

### 多样性与一致性约束是否防止专家坍缩：损失消融与分工证据

下表为原文 Table 4 的精简摘录，对比去掉线索多样性约束、去掉一致性加权约束与完整模型，单位均为百分比。表中缩写分别对应前文的多样性损失与一致性加权损失，该对比检验无约束时专家是否坍缩到显著线索，可以重点观察 F1 的变化，因为召回崩塌最能暴露多样性缺失，也能看出两项约束的分工差异。

| Methods | ACC | DOLOS F1 | AUC | ACC | BOL F1 | AUC | ACC | MU3D F1 | AUC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| w/o CEDL | 75.65 | 79.62 | 74.44 | 60.09 | 33.81 | 57.02 | 57.81 | 43.01 | 57.35 |
| w/o CEWL | 76.52 | 79.55 | 76.00 | 60.56 | 46.87 | 57.95 | 58.44 | 49.26 | 58.44 |
| Full | 79.10 | 82.38 | 78.09 | 61.09 | 52.91 | 60.95 | 58.58 | 60.35 | 58.69 |

精简表显示，DOLOS 上去掉多样性约束准确率为 75.65% ，去掉一致性约束为 76.52% ，完整模型为 79.10% ，F1 与曲线下面积同样以完整模型最高。Bag-of-Lies 上去掉多样性约束后 F1 仅为 33.81% ，MU3D 上仅为 43.01% ，说明无约束时专家易坍缩到显著线索。同一完整模型在两张消融表中 Bag-of-Lies 曲线下面积分别记为 60.93% 与 60.95% ，原文如此报告，存在字面出入，原文未解释。

为了检验线索专家是否形成分工，下图统计 DOLOS 测试集 382 个样本中每个专家被选为首选的次数。3 组柱状分别对应视觉、音频与交互分支，横轴为 0 至 7 号专家，纵轴为首选计数，柱上标出具体数字，颜色深浅随计数增加而加深，可以直接读出主次专家的分化程度，判断路由是否坍缩到单一专家。

[![原论文 Figure 7：Top-1 selection frequency of each expert across the 382 test samples in the DOLOS dataset for the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7051259d0695/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7051259d0695/figure-7.png)

*论文图 7：382 个样本中三分支各 8 个专家的首选次数分布：主次专家并存（原论文 Figure 7）。*

图中视觉 7 号专家被选中 121 次，音频 5 号专家被选中 163 次，交互 3 号专家被选中 156 次，均为各自组内最高，但其余专家仍有数十次选中，最少的交互 1 号也有 9 次。这种偏而不空的分布说明路由学到稳定分工，主专家处理常见模式，次专家覆盖长尾线索，而非完全坍缩到单一专家。结合原文对 7 号偏眼嘴、3 号偏鼻梁的描述，可以推断不同专家确在关注不同面部区域，分工具有可解释性。

### 假设边界与复现前提：何时选用双层混合专家

#### 冲突度量与多样性约束的假设边界

模型依赖若干较强的假设。冲突分数用 3 路均值表示的余弦相似度计算，对语义相反但幅度较小的冲突可能不敏感，平均操作会抹平细微矛盾。阈值 0.5 仅作为粗略划分而非精细调参，目标熵 1.0 与 0.0 是两种极端原型而非严格最优，高冲突时硬压到零会在多路都弱时放大噪声。多样性损失只约束两两余弦相似度，未约束专家利用率均衡，主专家仍可能占据多数样本，长尾线索覆盖依然有限。

数据处理同样带有固定选择。每段人脸片段均匀采样 64 帧并缩放到 160 × 160 像素，固定采样可能错过短暂微表情或关键停顿，冻结主干虽保留预训练知识却限制了对欺骗细节的适配。模型只使用面部与语音两路输入，未利用肢体动作，在肢体信息丰富的场景中增益可能打折。冲突判定依赖均值表示，丢失了时序起伏与强度变化，低幅度但持续的矛盾容易被平均抹平，时序建模仍有缺口。

提示路由本身也存在不稳定风险。门控分数来自可以学习的映射，若早期模态特征不可靠，路由可能偏向噪声模态，这正是前 30 个轮次停用一致性加权损失的原因。即使引入目标熵约束，低冲突时鼓励均衡可能稀释已有的强线索，高冲突时鼓励集中则依赖冲突分数准确，若阈值附近样本被误分，权重分布会被推向错误方向。专家提示长度分别取 1 与 4，专家数取 8，这些取值在敏感性分析中表现稳定，但并未证明在新场景下仍为最优。

#### 评测、开销与复现条件的未验证事项

部署边界尚未验证。原文未披露延迟、实时率、吞吐与参数量，也未说明分块流式与缓存策略，64 帧采样与冻结主干的实际计算量未知。训练共进行 100 个轮次并在 2 张 H100 上完成，但推理显存与单段耗时均无记录，无法判断是否满足实时检测。交互专家引入交叉注意力，理论上会增加计算负担，缺少开销对比时难以权衡精度与代价，选型时需要自测耗时。

评测只有准确率、F1 与曲线下面积，无方差、置信区间与失效分析，跨域绝对值偏低说明泛化仍脆弱。人口组划分缓解了身份影响，MU3D 按 4 个群体划分 320 段视频并涉及 80 名参与者，但未报告分群体性能，公平性结论并不完整。DOLOS 采用 3 组官方划分取平均，Bag-of-Lies 采用基于参与者的三折验证，MU3D 采用按群体四折验证，协议差异使跨表直接对比需要谨慎，不宜简单排序。戏剧场景与实验室场景的线索暴露程度不同，跨域评估更能暴露域偏移影响。

复现时需要区分三件事。数据与划分可以用公开数据集按原文协议重建，超参数可以按专家数 8 与提示长度 1 与 4 复用，两项辅助权重均为 0.1，阈值取 0.5。原文仅给出代码链接占位，未提供可以验证的公开地址，权重与演示亦未确认可用。工程选型上，若场景中肢体动作丰富或只有单模态可用，双层增益可能打折，建议先统计自有数据冲突比例，再决定是否引入交互专家与两项约束，避免盲目照搬。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视觉每段均匀采样 64 帧并缩放到 160 × 160 像素，经二维卷积得 256 维，音频经一维卷积得 512 维，再统一投影到 768 维，采样率与帧步长与码率与前瞻延迟原文未披露。
- **训练与评测数据**：DOLOS 沿官方三个划分求平均，Bag-of-Lies 取含全部视频的 B 组按被试划分做三折交叉验证，MU3D 含 320 段视频与 80 名被试按四个人口组做四折，指标为准确率与 F1 与曲线下面积。
- **算力与训练耗时**：训练与推理均在 2 张 H100 上完成，共训练 100 个轮次，原文未披露具体显存占用与训练耗时与推理所用批量大小。
- **核心超参数与配置**：优化器为 Adam ，学习率为 0.00001 ，每模态线索专家数为 8 ，门控提示长度为 1 ，专家提示长度为 4 ，两项辅助权重均为 0.1 ，阈值为 0.5 ，一致性损失前 30 个轮次不启用。
- **推理速度与部署开销**：原文未披露延迟与实时率与吞吐与参数量，推理为确定性单次前向加权融合，无采样步数与分块窗口说明。
- **开源产物与协议状态**：原文称代码见链接但未给出可以验证地址，未发现可用代码与权重与数据下载，视为未公开，附录仅补充流程与可视化说明。
- **附录与补充材料要点**：附录含总体流程细节与数据集描述与示例可视化与计算效率分析与音频交互专家定性分析，以及资助与许可说明，未给出完整失效案例清单。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.9/10 | 技术严谨 6.5/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3964`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3964) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/3859.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在DOLOS、BOL、MU3D三公开集域内9指标中7项最好且跨域12指标中8项最好，并保留BOL的F1负结果诚实披露。

- 核心优势：双层提示路由以可学习门控提示生成样本级模态与线索权重，并配一致性熵约束与多样性损失公式完整自洽。

- 主要短板：原文表1中MoMCE的BOL的AUC为60.93%而消融表为60.95%存在字面算术出入且CEDL与Ldiv命名不一致。

- 主要短板：跨域平均ACC从域内79.10%大幅回落至57.75%且BOL的F1仅52.91%远低于FCN的63.26%暴露泛化与召回短板。

- 主要短板：摘要声称代码可通过链接获取但输入全文未给出可核验仓库地址且权重脚本检查点均未提及。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
