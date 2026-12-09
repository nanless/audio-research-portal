---
title: "FlowerDance: MeanFlow for Efficient and Refined 3D Dance Generation"
date: 2026-12-07
draft: false
description: "FlowerDance 针对音乐到舞蹈生成在严格效率预算下难以兼顾质量与速度的问题，以 MeanFlow 少步采样加物理一致性约束协同轻量双向 Mamba 非自回归架构，在 FineDance 上取得 FIDk 29.73 与 BAS 0.232 并以 63M 参数达到 10,240 帧下 4,145 FPS 的效率，代价是单步生成仍会崩溃且部分几何指标未居首位。"
tags: ["一致性模型与少步蒸馏", "状态空间模型", "实时处理", "音乐驱动演奏动作生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "FlowerDance 以区间平均速度与双向状态空间实现高效精致的音乐到舞蹈生成"
paper_digest_original_title: "FlowerDance: MeanFlow for Efficient and Refined 3D Dance Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4239"
paper_digest_workbench_source_sha256: "486d16306d602dc4554d7650116da8dcbe642a691f2fb20bb85711a0a56abddf"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4239"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5049.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "FlowerDance 针对音乐到舞蹈生成在严格效率预算下难以兼顾质量与速度的问题，以 MeanFlow 少步采样加物理一致性约束协同轻量双向 Mamba 非自回归架构，在 FineDance 上取得 FIDk 29.73 与 BAS 0.232 并以 63M 参数达到 10,240 帧下 4,145 FPS 的效率，代价是单步生成仍会崩溃且部分几何指标未居首位。"
paper_digest_reader_sections: [{"heading":"音乐到舞蹈生成在严格效率预算下面临何种质量与速度矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"FlowerDance 以轨迹层与单步层协同压缩长序列生成开销","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"区间平均速度、物理约束与双向融合如何分工稳定大步长更新","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"FineDance 与 AIST++ 上的质量效率结论在何种评测条件下成立","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"采样步数、主干网络与物理约束各自带来何种增益与代价","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Renmin University of China, Beijing, China"],"name":"Kaixing Yang"},{"affiliations":["Malou Tech Inc, Plano, Texas, USA"],"name":"Xulong Tang"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Ziqiao Peng"},{"affiliations":["Wuhan University, Wuhan, China"],"name":"Xiangyue Zhang"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Chubin Chen"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"xukun zhou"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Puwei Wang"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Hongyan Liu"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Jun He"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"c745811f8e95d189d920991d922dbd6d03142b6b49be9607cae1800daead5ca3","url":"/audio-research-portal/client/papers/2026-12-07/conference-5cfaf97d13b1cc45ba82c6ad/citation.bib"},"citation.json":{"sha256":"116bef235cbafd7cc70cba8cfa0402b26effc36f667dc8374a13a43d13dfabb3","url":"/audio-research-portal/client/papers/2026-12-07/conference-5cfaf97d13b1cc45ba82c6ad/citation.json"},"citation.ris":{"sha256":"eb8f1f61813c435842db83527ba068b14776e44d9db72b87e5b12e69cfedafc3","url":"/audio-research-portal/client/papers/2026-12-07/conference-5cfaf97d13b1cc45ba82c6ad/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"03260f355868159dc7fead9e83d28a8ecbb106cbdb2a5d1da0837ce21e4f9126","url":"/audio-research-portal/client/papers/2026-12-07/conference-5cfaf97d13b1cc45ba82c6ad/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4239"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4239"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5049.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3b5c6c187133a9ce4b918f9caf54936ed610796b8ce73bf32017aa21b25095b7"
paper_digest_api_reader_plan_sha256: "c3275c5247d9407fa8caf9ca4a5ca1572d0ff43e635c6e41b670e723e90c72b3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2aa886e4b43b3eb15fd5824bc2aa13f210b142594d502bee79b43932a7733ab8"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1402510d00d777cd58ffc86291e0398da0a60956801cb10ef4f021bacb962b09"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "92baad115b62952956520c4cca8efed1145de1c30062e9b871f37ae5692358c0"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d6ea631a3210f541ab8f4ff66d8165f3c46f3076fe993d7d2988140f32e672d6"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"}]
paper_digest_primary_method: "一致性模型与少步蒸馏"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "7f540ab385b9ed2f3f72577f563954f3cf90878901ea284fc216627457151598"
paper_digest_publication_view_derivation_sha256: "d9dd2038811da0d3e3eee456a17991633a0b8e8d4cdb75ea913470a261b419a1"
paper_digest_publication_view_article_sha256: "b04cc2da45b18c1b8dde8cd8bcfb401439bdb501515c6567743ce974d9fcac55"
---

# 📄 FlowerDance 以区间平均速度与双向状态空间实现高效精致的音乐到舞蹈生成

> 英文题目：*FlowerDance: MeanFlow for Efficient and Refined 3D Dance Generation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4239`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4239) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5049.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 6.9/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Kaixing Yang：Renmin University of China, Beijing, China
- Xulong Tang：Malou Tech Inc, Plano, Texas, USA
- Ziqiao Peng：Renmin University of China, Beijing, China
- Xiangyue Zhang：Wuhan University, Wuhan, China
- Chubin Chen：Tsinghua University, Beijing, China
- xukun zhou：Renmin University of China, Beijing, China
- Puwei Wang：Renmin University of China, Beijing, China
- Hongyan Liu：Tsinghua University, Beijing, China
- Jun He：Renmin University of China, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 音乐到舞蹈生成以音乐特征序列与舞种标签为输入，输出 SMPL 人体运动序列，其中音乐为每帧 35 维 Librosa 特征，舞蹈为每帧 147 维姿态参数，包含 3 维根位移与 144 维旋转表示。现有路线存在效率与质量冲突，GAN 易坍缩为单调重复动作，自回归模型受严格串行解码拖累延迟，扩散模型因弯曲去噪轨迹需数十步迭代才能恢复细节。论文指出端到端效率由采样步数与单步成本共同决定，仅压缩步数而单步昂贵或仅轻量化主干而仍需多步迭代都无法获得实际墙钟加速，同时大间隔更新易沿运动链累积误差，引发抖动、根漂移与脚滑。

**核心思路与方法架构：** 与最接近的扩散加 Transformer 基线相比，FlowerDance 保留音乐条件长序列生成目标，将瞬时速度预测改为区间平均速度预测，并以运动层物理约束与轻量双向序列主干替换重型注意力单步结构。沿单条样本追踪，FineDance 按 30 FPS 的 1 秒片段对应 30 帧音乐张量即 30 × 35 维与舞种独热向量，连同起止时间正弦嵌入与当前流状态进入速度估计器，经多层双向 Mamba 建模时序、FiLM 注入时间信息与无参数通道加法融合条件信息后输出区间平均速度，再以欧拉离散在 20 步内从噪声积分至 30 × 147 维舞蹈序列，全序列以非自回归一次前向完成。该设计以平均流对齐训练与推理的大间隔更新以直击轨迹失配根因，以正向运动学重建、速度与关节位置损失将预测拉回人体运动流形，同时以双向线性复杂度替代二次注意力以降低单步延迟与显存。

**关键实验与核心代价：** 在 FineDance 按 30 FPS 测试音乐上生成 1024 帧即 34.13 s 序列时，FlowerDance 的动力学分布距离 FIDk 为 29.73，低于同表 MEGA 与 Lodge 的 50.00，动力学多样性 DIVk 为 8.42，高于 EDGE 的 8.13，几何多样性 DIVg 为 7.18，高于 EDGE 的 6.45，节拍对齐分数 BAS 为 0.232，高于 Lodge 与 MEGA 的 0.226，而几何距离 FIDg 为 19.59，高于 MEGA 的 13.02，脚滑率 FSR 为 0.147，高于 Lodge 的 0.028。在 AIST++ 按 60 FPS 测试音乐上生成 1200 帧即 20.00 s 序列时，FlowerDance 的 FIDk 为 20.50，低于 Bailando 的 28.16，DIVg 为 6.52，高于 Bailando 的 6.34，而 FIDg 为 15.75，高于 Bailando 的 9.62，DIVk 为 6.95，低于 Bailando 的 7.83，BAS 为 0.227，低于 Lodge 的 0.242。在单张 NVIDIA RTX 3090 GPU 上，FlowerDance 参数量为 63M，略高于 EDGE 的 50M，1024 帧下推理速度为 2008 FPS，高于 FineNet 的 656 FPS，10240 帧下为 4145 FPS，高于 FineNet 的 1137 FPS。由 40 位有舞蹈背景的参与者对 40 段野外音乐生成的序列按 5 分制打分，FlowerDance 在舞蹈质量、同步性与创造性上为 4.18、4.41 与 4.33，均高于 MEGA 的 4.12、4.23 与 4.27，该评测为人工主观打分，原文未提供 UTMOS、DNSMOS 或 NISQA 等神经代理指标。消融显示去掉物理一致性约束后训练不收敛且指标为 NaN，平均流以 10 步可接近 20 步质量，而整流流与扩散需 50 步才接近该水平，5 步偶发可见抖动而单步崩溃，构成少步收益与稳定性的核心代价。

**适用边界与深读导览：** 上述结论成立前提为 FineDance 按 30 FPS 评测 1024 帧长序列与 AIST++ 按 60 FPS 评测 1200 帧长序列，在单张 NVIDIA RTX 3090 GPU 与 Intel Xeon Gold 5218 CPU 上以欧拉离散 20 步采样，未覆盖 3 分钟至 4 分钟野外长舞所需的超训练时长外推、单步生成与文本条件控制等场景。项目页声称提供代码与补充视频，可对照软掩膜与硬掩膜在拼接边界处的平滑差异及抖动现象理解编辑效果，深究区间平均速度恒等式推导、物理约束权重配比与主干和融合消融可查阅下方方法与实验章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音乐到舞蹈生成在严格效率预算下面临何种质量与速度矛盾

音乐到舞蹈生成的输入是一段音乐序列与一个舞种标签，输出是与之时间同步的人体动作序列。原文把音乐特征定义为 35 维向量，包含 20 维梅尔倒谱系数、12 维色度、峰值、节拍与包络各 1 维，舞种标签为独热向量，舞蹈特征为 147 维向量，其中 3 维为根节点平移，144 维为关节旋转表示。评测时要求一次生成很长的连续舞蹈，FineDance 上为 1,024 帧约 34.13 s，AIST++ 上为 1,200 帧约 20.00 s，前者对应 30 FPS，后者对应 60 FPS，需要同时保证物理合理性、艺术表现力与音乐同步。

已有路线可分为 3 类，各自存在具体的效率或质量瓶颈。生成对抗网络路线以生成器合成动作、判别器给出对抗反馈为代表，结构简单但容易陷入模式崩溃，缺乏显式运动约束，常产生单调重复的动作。自回归路线先从动作库整理编舞单元，再对音乐条件下的单元分布逐步建模，由于单元来自真实动作而具有生物力学合理性，但依赖局部历史影响全局音乐动作对齐，逐步解码带来很高延迟。扩散路线对动作加噪再训练去噪网络，在音乐条件下迭代恢复序列，能够产生多样且时间连贯的舞蹈，但去噪轨迹弯曲，需要很多采样步数，推理开销很大。

原文的关键观察是端到端效率由两个因素共同决定，一是采样步数，二是每一步的计算开销。只优化其中之一在实践中并不充分，少步采样若每一步都很昂贵，则挂钟时间收益有限，轻量主干若仍需很多迭代采样，整体依然缓慢。已有工作恰好在这两处欠缺，一是缺乏支持高保真少步采样的生成策略，二是缺乏为高效精致长时程合成优化的单步架构，最终影响响应速度与视觉保真度的用户体验。

为此 FlowerDance 提出轨迹层与单步层协同设计。在轨迹层采用 MeanFlow 少步形式并引入物理一致性约束，以稳定大积分区间更新并保持三维动作的物理合理性。在单步层采用轻量非自回归双向 Mamba 主干与通道级跨模态融合，以降低每一步延迟与显存占用，同时维持音乐舞蹈对齐。这一协同使长时程生成既能减少步数，又能让每一步更便宜，并进一步支持无需额外训练的动作编辑。

### FlowerDance 以轨迹层与单步层协同压缩长序列生成开销

FlowerDance 的实质增量在于同时改动生成策略与模型架构。与最近的扩散与自回归基线相比，生成策略上保留流匹配将噪声输运到数据的思想，但把预测瞬时速度改为预测区间平均速度，并增加从预测速度恢复动作再施加运动学正则的物理约束。架构上放弃逐步解码与注意力主干，改用双向状态空间主干一次生成全序列，并以无参数逐元素加法代替常规跨注意力实现音乐与动作融合。

端到端数据流可以跟随 1 秒样本理解。若取 FineDance 的 30 FPS 条件，1 秒对应 30 帧音乐特征与 30 帧舞蹈特征，音乐侧每帧为 35 维向量，舞蹈侧每帧为 147 维向量。音乐分支先经多层双向 Mamba 建模时间关系，舞种独热向量经离散嵌入后通过门控机制与音乐特征融合。时间起点与终点经正弦嵌入后相加，当前流路径状态与上述条件共同送入多层速度生成块，每块依次经过双向 Mamba、特征线性调制与通道级融合，最终输出同形状的区间平均速度，用于常微分方程求解器从噪声向数据推进。

下图将上述循环与模块对应起来，有助于对照文字定位各分支的汇合点，导读时可先区分左侧循环、中间条件编码与右侧序列建模三部分，再看箭头指示的数据走向与模块堆叠方式。

[![原论文 Figure 2：Illustration of model architecture of FlowerDance at different levels.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ef76fb3a51b6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ef76fb3a51b6/figure-2.png)

> **图片来源：** 原论文 PDF 第 6 页 Figure 2（出版显示裁切）。

*论文图 2：三级架构示意：左侧求解器循环、中部速度估计器与右侧双向状态空间模块的连接关系（原论文 Figure 2）。*

原图像素显示 3 个子图并列。子图一为模型总览，上方为速度估计器，接收时间起点、终点、舞种与音乐输入并输出速度，下方为常微分方程求解器，标注从 1 到 0 的求解方向，左右两侧分别为噪声与动作输入，中间箭头构成循环。子图二为速度估计器细节，上方时间分支将均匀采样结果经连续嵌入后相加，下方音乐分支经双向 Mamba 与舞种离散嵌入经门控融合，右侧堆叠的双向 Mamba、特征线性调制、融合与调制模块最终输出速度。子图三为双向 Mamba 细节，序列经分叉进入线性、卷积与选择性状态空间两条方向相反的通路，再经加法与乘法门融合，底部输出向下传递。

### 区间平均速度、物理约束与双向融合如何分工稳定大步长更新

#### 区间平均速度对齐训练与推理

流匹配假设从标准高斯噪声到目标动作存在一条直线流路径，训练速度估计器拟合瞬时速度，推理时从先验样本出发积分学习到的速度场直至数据分布。当潜在轨迹弯曲且积分区间很大时，仅建模瞬时速度无法准确刻画曲线，导致生成质量下降。MeanFlow 改为预测区间平均速度，即在区间上对瞬时速度求平均，训练目标因此与推理时的常微分方程更新方式对齐，支持用欧拉离散以很少的步数完成映射。当起点与终点重合时该目标退化为流匹配损失。

#### 物理约束把速度预测拉回人体运动流形

直接将 MeanFlow 用于三维舞蹈并不平凡。三维人体动作以身体参数序列表示，帧间时间连续显式存在，但帧内关节依赖仅由运动学链隐式编码，图像视频音频中相邻像素、相邻帧或连续波形的局部连续性在此并不直接可得。大步长下速度场的小误差会随时间累积并沿运动学链传播，引起抖动、根节点漂移、脚步滑动与不合理关节角度。香草 MeanFlow 只约束平均速度场，不在运动学空间正则恢复的动作，原文报告仅用该目标在身体参数上训练不稳定甚至无法收敛。

为此物理一致性约束先从预测的区间平均速度显式恢复动作样本。每次训练迭代额外采样一个时刻，预测该时刻到零时刻的平均速度，再按采样公式恢复对应动作。随后在预测动作与真实动作之间施加三项损失，分别为重建损失、经由正向运动学函数得到的关节位置损失，以及关节位置时间导数对应的速度损失。正向运动学函数把关节角度转换为关节位置，速度损失关注位置随时间的变化。总体损失为四项加权求和，权重在训练开始时按量级平衡。该约束不增加推理开销，只在训练时稳定优化。

#### 双向建模、通道融合与时间衰减编辑

主干选择 Mamba 源于三点，音乐舞蹈需要很强的局部连续性，而注意力本身位置不变仅靠位置编码捕捉顺序，对局部依赖理解有限，状态空间的序列归纳偏置更适合细粒度局部依赖。复杂度上状态空间为线性时间，注意力为平方时间。生成方式上非自回归一次生成全序列，避免逐步解码延迟，也减轻自回归的暴露偏置与分段补全在边界处的伪影。标准状态空间仅单向建模，原文引入双向设计，正反向分支输出相加再经乘法跳跃连接精炼，以增强梯度流动与特征保留，改善动作连贯性与音乐动作对齐。

通道级跨模态融合采用逐元素加法而非跨注意力，理由是音乐舞蹈本来逐帧对齐，时间依赖已由双向 Mamba 建模，三维舞蹈数据规模较小，无参数加法在非自回归下泛化更好，同时减少参数与推理时间。推理侧的动作编辑沿用补全思想，给定关节或时间约束与二值掩码，约束区域跟随约束流。少步下固定硬掩码易在边界产生动力学失配，原文引入随时间衰减的软掩码，使已知区域影响随时间逐渐放松，让约束与非约束区域更平滑耦合，无需额外训练即可补全中间帧或修改特定关节轨迹。

### FineDance 与 AIST++ 上的质量效率结论在何种评测条件下成立

#### 评测协议与公平性前提

质量评测使用两套公开数据。FineDance 为 7.7 小时 30 FPS 光学动捕 16 种舞种，在测试集音乐上生成 1,024 帧约 34.13 s 序列。AIST++ 为 5.2 小时 60 FPS 街舞 10 种舞种，在测试集音乐上生成 1,200 帧约 20.00 s 序列。指标方向为运动学与几何空间下的弗雷歇距离越低越好，脚步滑动率越低越好，多样性越高越好，节拍对齐分数越高越好。效率评测从参数量与每秒帧数两方面衡量，分别报告中等长度 1,024 帧与超长 10,240 帧下的速度，硬件统一为单个 NVIDIA RTX 3090 GPU 与 Intel Xeon Gold 5218 CPU。主观评测选取 40 段野外音乐各 34.13 s，由 40 名有舞蹈实践背景的参与者双盲打分，采用 5 级量表评估舞蹈同步、舞蹈质量与舞蹈创意。

下表为 FineDance 上的主结果，覆盖从早期到近期的代表性方法，指标包含距离、多样性、滑动率与对齐分数，便于观察质量与多样性的整体权衡。

|  | FIDk↓ | FIDg↓ | FSR↓ | DIVk↑ | DIVg↑ | BAS↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Ground Truth | – | – | 0.216 | 9.94 | 7.54 | 0.201 |
| FACT [27] [ICCV’21] | 113.38 | 97.05 | 0.284 | 3.36 | 6.37 | 0.183 |
| MNET [20] [CVPR’22] | 104.71 | 90.31 | 0.394 | 3.12 | 6.14 | 0.186 |
| Bailando [37] [CVPR’22] | 82.81 | 28.17 | 0.188 | 7.74 | 6.25 | 0.202 |
| EDGE [41] [CVPR’23] | 94.34 | 50.38 | 0.200 | 8.13 | 6.45 | 0.212 |
| FineNet [26] [ICCV’23] | 65.15 | 23.81 | 0.192 | 5.84 | 5.19 | 0.219 |
| Lodge [25] [CVPR’24] | 50.00 | 35.52 | 0.028 | 5.67 | 4.96 | 0.226 |
| MEGA [47] [NeurIPS’25] | 50.00 | 13.02 | 0.243 | 6.23 | 6.27 | 0.226 |
| FlowerDance (Ours) | 29.73 | 19.59 | 0.147 | 8.42 | 7.18 | 0.232 |

在展示的 FineDance 子集中，FlowerDance 在运动学距离、多样性两项与节拍对齐上取得展示行中的最优值，几何距离与滑动率则并非最优。几何距离最优为 MEGA 的 13.02，滑动率最优为 Lodge 的 0.028，原文完整表格未列出更多中间指标时，不宜将此处最优推广为全部指标最优。人工听测缺失而以节拍分数与神经评价为主时，该结论依赖节拍分数的有效性，原文消融中曾指出不稳定抖动可能偶然对上节拍而虚高，因此需结合视觉与用户评价一并判断。

下表为 AIST++ 上的主结果，行数少于 FineDance 表，指标不含滑动率，重点考察跨数据集的泛化能力与多样性保持。

|  | FIDk↓ | FIDg↓ | Divk↑ | Divg↑ | BAS↑ |
| --- | --- | --- | --- | --- | --- |
| Ground Truth | - | - | 8.19 | 7.45 | 0.237 |
| DanceNet [60] [TOMM’22] | 69.18 | 25.49 | 2.86 | 2.85 | 0.143 |
| FACT [27] [ICCV’21] | 35.35 | 22.11 | 5.94 | 6.18 | 0.221 |
| Bailando [37] [CVPR’22] | 28.16 | 9.62 | 7.83 | 6.34 | 0.233 |
| EDGE [41] [CVPR’23] | 42.16 | 22.12 | 3.96 | 4.61 | 0.233 |
| Lodge [25] [CVPR’24] | 37.09 | 18.79 | 5.58 | 4.85 | 0.242 |
| FlowerDance (Ours) | 20.50 | 15.75 | 6.95 | 6.52 | 0.227 |

在展示的 AIST++ 子集中，FlowerDance 在运动学距离与几何多样性上居于展示行首位，但在几何距离、运动学多样性与节拍对齐上均未居首位。几何距离首位为 Bailando 的 9.62，运动学多样性首位为 Bailando 的 7.83，节拍对齐首位为 Lodge 的 0.242。两张表均未报告方差与置信区间，无法判断多次运行的稳定性。效率方面原文报告 FlowerDance 参数量为 63M，中等长度下为 2,008 FPS，超长下为 4,145 FPS，参数量略大于 EDGE 的 50M，但速度明显高于 Bailando、FineNet、Lodge 与 MEGA，且序列越长优势越明显。用户评价中 FlowerDance 在三项主观分数上分别为 4.18、4.41 与 4.33，高于 FineNet、Lodge 与 MEGA 的对应分数。

下图为效率散点，有助于直观定位速度与参数量成本的权衡位置，阅读时先确认横轴向右为更快且越高越好，纵轴向上数值越大但越低越好，再看各方法圆点与星形的分布。

[![原论文 Figure 1：FlowerDance not only generates refined motion with physical plausibility and artistic…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4facfc6f0f4a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4facfc6f0f4a/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：推理速度与参数量散点：横轴向右速度越高越好，纵轴向上参数越低越好，右下方为理想区域（原论文 Figure 1）。*

原图像素中横轴朝右增大，为推理速度，标注为 Inference Speed ↑ (FPS@10^4)，刻度为 50、100、200、400、800、1,600、3,200 与 6,400，↑ 表示速度越高越好。纵轴朝上增大，为 Memory ↓ (Param/M)，刻度为 25 至 225，↓ 表示参数量越低越好，该轴以 1000000 参数量表征成本，未报告实测显存字节。Lodge 圆点位于顶部最高处，Bailando 与 MEGA 位于中上部，FACT 位于左侧速度最低处，EDGE 位于底部参数较小处，红色星形标 Flower，靠右且较靠下，表达速度高、参数量较低，在展示尺度下呈现速度优势与成本控制，不凭图读取精确参数值或运行显存。

另一组定性像素展示同一东方民间舞音乐片段下的连续姿态，阅读时可先按行区分方法，再注意虚线框标记的异常区域与整体动作幅度。

[![原论文 Figure 3：Qualitative Analysis on a typical Eastern Folk music clip.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/18c86f18c625/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/18c86f18c625/figure-3.png)

> **图片来源：** 原论文 PDF 第 12 页 Figure 3（出版显示裁切）。

*论文图 3：东方民间舞片段四行定性对比：各行动作自然度差异与虚线框标注的伪影位置（原论文 Figure 3）。*

原图像素共四行，每行约 12 个连续姿态。第一行为 FlowerDance，姿态手臂上举与转体幅度较大且过渡自然，未见虚线框标记。第二行为 MEGA，蓝色虚线框圈定脚部接触区域，文字描述为僵硬与脚部接触不佳。第三行为 Lodge，红色虚线框圈定躯干弯曲与腿部姿态，文字描述为违反物理合理性。第四行为 FineNet，绿色虚线框圈定重复片段与人物整体漂移，文字描述为重复与全局漂移。该图为单片段示例，不能证明所有舞种与音乐下均有相同排序，需结合主表多样性与滑动率数值理解。

### 采样步数、主干网络与物理约束各自带来何种增益与代价

#### 生成策略与步数的权衡

原文在相同架构下比较 MeanFlow、矫正流与扩散在不同常微分方程采样步数下的表现，并略去节拍分数以避免抖动偶然对拍带来的虚高。MeanFlow 在 20 步时取得主要最优，在 10 步时接近最优，在 5 步时仍可生成合理结果但偶见明显抖动，在单步时性能崩溃。视觉上 20 步完全稳定，10 步偶见轻微抖动，5 步偶见明显抖动。矫正流与扩散需要 50 步才能达到 MeanFlow 以 10 步达到的质量。原文解释是 MeanFlow 预测区间平均速度，对齐训练与推理的大区间更新，消除了矫正流的训练推理失配，而扩散依赖多小步逐步纠错，少步下每步跨越很大时间区间，若无显式大步速度建模则退化为长程插值，丢失精细动作细节。

具体数值上，MeanFlow 在 5 步时运动学距离为 29.05，几何距离为 55.96，滑动率为 1.206，速度为 3,531 FPS，在 10 步时三者分别优化为 26.17、25.00 与 0.201，速度为 2,725 FPS，在 20 步时为 29.73、19.59 与 0.147，速度为 2,008 FPS。矫正流在 20 步时为 49.59、39.65 与 0.247，速度为 2,275 FPS，在 50 步时为 33.47、38.81 与 0.251，速度为 1,066 FPS。扩散在 20 步时为 66.46、48.25 与 0.274，速度为 1,462 FPS，在 50 步时为 32.06、28.44 与 0.207，速度为 890 FPS。步数减少带来速度提升，但 5 步滑动率明显恶化，说明效率增益以物理稳定性为代价。

#### 主干、融合与损失的归因

主干对比中，双向 Mamba 明显优于单向 Mamba 与两类注意力变体。单向 Mamba 速度为 2,387 FPS，高于完整模型的 2,008 FPS，但指标与审美表现欠佳。注意力非自回归变体在长序列上无法泛化，指标变为非数，输出退化为原地重复抖动，原因是自注意力位置外推依赖尺度。注意力迭代补全变体指标略低于双向 Mamba，但延迟高达仅 218 FPS，视觉上偶发跳变，为补全类方法的边界固有局限。通道加法相对跨注意力在指标上有一定改善，动作更贴合节拍，同时减少计算与推理时间，跨注意力对应速度为 1,463 FPS。物理一致性约束方面，去除后训练无法收敛，指标变为非数，动作出现严重抖动与全局漂移。去除平均流损失则退化为特定矫正流形式，在 20 步与 50 步下均大幅退化。上述消融均未报告方差，且缺失对权重选择的系统扫描。

下图对比软掩码与硬掩码在给定起始与结束片段时补全中间动作的效果，导读时可先按衣着颜色区分已知与生成区域，再看边界处是否存在位置突变。

[![原论文 Figure 4：Given start (yellow) and end (red) motions, FlowerDance generates smooth in-between motions with…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/5eedc6471d0d/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/5eedc6471d0d/figure-4.png)

> **图片来源：** 原论文 PDF 第 14 页，本文讨论 Figure 4（完整原页）。

*论文图 4：起始与结束动作之间的过渡补全：中间绿色序列平滑衔接，两侧箭头提示硬掩码跳变（原论文 Figure 4）。*

原图像素中左侧黄色为起始动作，右侧红色为结束动作，中间绿色为软掩码生成的过渡动作，后排蓝色为硬掩码结果。图中两处标注跳变的箭头分别指向前后边界，虚线框圈定硬掩码在衔接处的位置突变。绿色序列身体朝向与手臂展开逐渐变化，阴影连续，蓝色序列在边界处出现明显位移。原文描述软掩码生成平滑高质量中间动作，硬掩码虽能在补全段内生成合理动作，但在固定与补全区域交界处常出现 abrupt 不连续，严重影响流畅性。该图仅展示一组过渡，不能证明所有关节约束与时间长度下均无跳变。

### 假设边界、复现前提与工程选型建议

FlowerDance 的结论成立依赖若干未被充分验证的前提。数据集限定为 FineDance 的 16 种舞种与 AIST++ 的 10 种街舞，均为棚内或街舞采集，野外音乐与更长 3 至 4 分钟序列的外推能力仅以 34.13 s 与 20.00 s 生成与 10,240 帧速度测试间接支撑，未在分钟级连续舞蹈上报告距离与多样性。指标上缺少人工听测的听众数与置信区间之外的重复方差，主观评价虽有 40 名舞蹈实践者双盲打分，但未公开评分者一致性与失效案例分布。单步生成崩溃表明少步极限仍未突破，5 步滑动率恶化也说明大步长物理稳定性尚未完全解决。

复现时需区分三件事。数据方面，两套公开数据的名称、时长、帧率与舞种数量已披露，但训练划分细节、音乐特征归一化与随机种子原文未完整给出。代码方面，原文给出演示页面链接作为入口，但本次未完成可达性验证，不应视为已公开可运行，权重下载与运行脚本状态同样未确认。系统方面，效率数字绑定单个 NVIDIA RTX 3090 GPU 与特定 CPU，直接移植到其他加速器或流式部署时，每秒帧数与显存占用会发生变化，前瞻窗口与缓存策略原文亦未披露，不宜直接外推为实时交互延迟。

工程选型上，若目标是长时程离线编舞且显存受限，双向状态空间加通道加法的非自回归路线更具吸引力，20 步为质量与速度的平衡点，10 步可在可接受的轻微抖动下进一步提速。若目标是人机共创中的交互式精修，时间衰减软掩码提供无需额外训练的过渡能力，但应避开单步与过短步数，并在边界处人工检查脚步滑动与根节点漂移。若对几何精度要求极高，MEGA 类方法在 FineDance 几何距离上的优势与 Lodge 在滑动率上的优势提示可做针对性后处理，而非默认 FlowerDance 在每一列均为最优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音乐特征为 35 维 Librosa 特征，舞蹈为 147 维身体参数，FineDance 按 30 FPS 生成 1,024 帧约 34.13 s，AIST++ 按 60 FPS 生成 1,200 帧约 20.00 s，推理以 20 步为主并测试 5 步与 10 步
- **训练与评测数据**：FineDance 为 7.7 小时 30 FPS 光学动捕 16 种舞种，AIST++ 为 5.2 小时 60 FPS 街舞 10 种舞种，均在测试集音乐上生成长序列评测
- **算力与训练耗时**：效率评测在单个 NVIDIA RTX 3090 GPU 与 Intel Xeon Gold 5218 CPU 上进行，训练硬件与步数原文未披露
- **核心超参数与配置**：总体损失为 MeanFlow 目标加三项物理约束加权求和，起始阶段按量级平衡权重，时间与区间在 0 至 1 均匀采样，原文未披露优化器与学习率
- **推理速度与部署开销**：FlowerDance 参数量为 63M，中等长度下 2,008 FPS，超长 10,240 帧下 4,145 FPS，其余基线参数与速度见正文效率对比
- **开源产物与协议状态**：原文给出演示页面链接作为代码入口，但本次未完成可达性验证，不断言代码权重数据已公开可运行
- **附录与补充材料要点**：原文提及附录讨论仅用 MeanFlow 损失在 SMPL 动作上不稳定不收敛的细节，原文未披露完整附录内容

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.5/10 | 技术严谨 6.9/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4239`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4239) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5049.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以区间平均速度对齐大间隔更新并给出恒等式推导，辅以FK重建位置速度三项约束拉回人体流形。

- 核心优势：在FineDance与AIST++双公开集对比GAN自回归扩散及MEGA和Lodge强基线，FIDk与多样性节拍多项领先。

- 核心优势：以直接消融验证BiMamba融合PCC与平均流必要性并保留NaN失败行，单卡测得1024帧2008FPS三倍加速。

- 主要短板：训练超参损失权重数值主干层数与训练成本均未说明，限制复现与代价判断。

- 主要短板：用户研究仅40段野外音乐与40位评委且无置信区间，步数消融因抖动省略BAS且FIDg与FSR仍次优。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
