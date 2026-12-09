---
title: "RealDyadic: Synthesizing Realistic Dyadic 3D Dialogue with Neural Appearance Priors"
date: 2026-11-29
draft: false
description: "针对双人对话中三维跟踪伪标签噪声导致唇形失真与听说切换断裂的问题，RealDyadic 以双音频交互扩散模型生成三维运动并经高斯泼溅渲染引入二维光度监督，在受控评测中将唇距误差从 9.68 降至 6.23 且在多数分布真实感指标上最优，代价是依赖检测指示与相机位姿且非人脸区域仍有伪影。"
tags: ["数据集", "扩散模型", "语音", "音频驱动三维对象生成", "语音驱动人像视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双人对话三维头像：用二维图像监督修正三维伪标签噪声"
paper_digest_original_title: "RealDyadic: Synthesizing Realistic Dyadic 3D Dialogue with Neural Appearance Priors"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5048"
paper_digest_workbench_source_sha256: "adaa4c7a8f58dae2d7ef86424b659d54399f3f6ac0e678b3c0efbae92ac4557d"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/5048"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8597.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频驱动三维对象生成"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对双人对话中三维跟踪伪标签噪声导致唇形失真与听说切换断裂的问题，RealDyadic 以双音频交互扩散模型生成三维运动并经高斯泼溅渲染引入二维光度监督，在受控评测中将唇距误差从 9.68 降至 6.23 且在多数分布真实感指标上最优，代价是依赖检测指示与相机位姿且非人脸区域仍有伪影。"
paper_digest_reader_sections: [{"heading":"双人对话需要同时处理说话同步与倾听反馈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段解耦先生成三维动作再用二维渲染修正","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双音频交互保留主体线索并生成时序连贯运动","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"预训练加交替训练让图像梯度回传三维参数","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"网格精度与分布真实感在受控评测下取得优势","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界复现前提与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Electronic and Computer Engineering, Peking University, Shenzhen,China","International Digital Economy Academy (IDEA)"],"name":"Lei Zhu"},{"affiliations":["International Digital Economy Academy (IDEA)"],"name":"Lijian Lin"},{"affiliations":["International Digital Economy Academy (IDEA)"],"name":"Ye Zhu"},{"affiliations":["School of Electronic and Computer Engineering, Peking University, Shenzhen,China"],"name":"Xuehan Hou"},{"affiliations":["School of Electronic and Computer Engineering, Peking University, Shenzhen,China","International Digital Economy Academy (IDEA)"],"name":"Jiahao Wu"},{"affiliations":["International Digital Economy Academy (IDEA)"],"name":"Yu Li"},{"affiliations":["International Digital Economy Academy (IDEA)"],"name":"Yunfei Liu"},{"affiliations":["School of Intelligence Science and Engineering, Harbin Institute of Technology","Pengcheng Laboratory, Shenzhen, China","School of Electronic and Computer Engineering, Peking University, Shenzhen,China","AI for Science (AI4S)-Preferred Program, Peking University Shenzhen Graduate School, China"],"name":"Jie Chen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f217a944d94e3603d6872341bfc211f6cefd4aee17dc1877d976762fc88fc62b","url":"/audio-research-portal/client/papers/2026-11-29/conference-51ad672cc96a27dc8f397302/citation.bib"},"citation.json":{"sha256":"4ac2be3288802ce47d7302c283d2ae348b2c60f05819249266059907045833ae","url":"/audio-research-portal/client/papers/2026-11-29/conference-51ad672cc96a27dc8f397302/citation.json"},"citation.ris":{"sha256":"31f8cacb60dd5d94f012df845aab338ad1ef424766040cbd2836ee5143ecf8a7","url":"/audio-research-portal/client/papers/2026-11-29/conference-51ad672cc96a27dc8f397302/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"25256cd53c0b3d7bd631cdb1af612d0cf8eeb161b5d72066c0ab3870f70d7bf6","url":"/audio-research-portal/client/papers/2026-11-29/conference-51ad672cc96a27dc8f397302/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5048"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/5048"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8597.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8c19faf55fd6a7b61e99203697f8ec036d1c503c344887eeabf59bc55c1144b7"
paper_digest_api_reader_plan_sha256: "fa28852e33fcb8ea499f5b939985769c4749fd5d54ef061f92d367018f675f10"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "326b0ebac5559a2bee103a4bd33d8a7a230253a623969e63969f04e341f9b917"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "095eb1bd84e218db48270c52cfd614ddf671b8cb89b592fdef117d6ff2980a1f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e10749551594c8a8e297695c183bd8eb37d173379b43f142153df8061abc5be3"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "355ca9832e252bd743d44cc3a578d2e5b2102fd33e8d5c973939a79f6514139a"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-driven-3d-generation","label":"音频驱动三维对象生成"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "ad81af66265bac7691f7e825aeac0ef75719c7ca6ae1d032015940a15340d48e"
paper_digest_publication_view_derivation_sha256: "b0888328bf6bc805a8ad3633187836b8144cd9a792328401a851ccdb23665eec"
paper_digest_publication_view_article_sha256: "1de255eacdc3a1a534a48a572a482e7e5be6d240f457ce2767a1898e9e6f52f3"
---

# 📄 双人对话三维头像：用二维图像监督修正三维伪标签噪声

> 英文题目：*RealDyadic: Synthesizing Realistic Dyadic 3D Dialogue with Neural Appearance Priors*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5048`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5048) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8597.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动三维对象生成](/audio-research-portal/papers/?concept=task.audio-driven-3d-generation)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Lei Zhu：School of Electronic and Computer Engineering, Peking University, Shenzhen,China；International Digital Economy Academy (IDEA)
- Lijian Lin：International Digital Economy Academy (IDEA)
- Ye Zhu：International Digital Economy Academy (IDEA)
- Xuehan Hou：School of Electronic and Computer Engineering, Peking University, Shenzhen,China
- Jiahao Wu：School of Electronic and Computer Engineering, Peking University, Shenzhen,China；International Digital Economy Academy (IDEA)
- Yu Li：International Digital Economy Academy (IDEA)
- Yunfei Liu：International Digital Economy Academy (IDEA)
- Jie Chen：School of Intelligence Science and Engineering, Harbin Institute of Technology；Pengcheng Laboratory, Shenzhen, China；School of Electronic and Computer Engineering, Peking University, Shenzhen,China；AI for Science (AI4S)-Preferred Program, Peking University Shenzhen Graduate School, China

## 📌 核心摘要

**问题与瓶颈：** 现有音频驱动 3D 头像多为单人说话或聆听单模式，难以在说话与聆听之间平滑切换。最接近的双人基线 DualTalk 直接以 Spectre 等跟踪算法的 3D 伪标签为真值监督，而动态对话中唇部开合快、遮挡多，伪标签存在过度平滑或夸张张开，导致闭唇不准并形成性能上限。原始 2D 视频帧保留像素级对齐的交互形态，可作为外观先验补偿几何误差，但此前 3D 对话工作未利用该信号。

**核心思路与方法架构：** 与仅用 3D 伪标签监督的 DualTalk 相比，本文增量是保留扩散式 3D 运动生成，新增经 3D 高斯泼溅 (3D Gaussian Splatting, 3DGS) 渲染的 2D 光度监督并以交替训练回传梯度。单条样本取等长智能体音频 Aself 与对话者音频 Aother，连同形状参数 β 与是否说话的二值指示 Iself 一起输入，HuBERT 编码得到 Hself 与 Hother，经 Transformer 融合再与 Hself 残差相加并拼接 Iself 得到 Hfuse。Hfuse 按 w 帧分块送入去噪 Transformer (Diffusion Transformer, DiT)，结合前文运动、当前噪声序列、扩散步 n 与 β 直接预测干净运动 X̂，含表情 ψ、颌姿态 θj 与头旋转 θh，每帧 56 维，再经 FLAME 生成顶点。随后以参考图像 Ir 经 DINOv2 提取外观、目标相机位姿 R 投影，经元高斯渲染得粗特征与粗 RGB，再由 StyleUNet 精炼为最终图像，2D 损失经渲染器回传以纠正 3D 运动。

**关键实验与核心代价：** 在 Real-Dialog 测试集 200 个片段身份训练未见条件下，3D 网格的唇部顶点误差 (lip vertex error, LVE, 越低越好) 由 DualTalk 的 2.083 降至本文方法的 1.741，平均顶点误差 (mean vertex error, MVE, 越低越好) 由 1.382 降至 1.225，语音唇强度相关系数 (Speech and Lip Intensity Correlation Coefficient, SLCC, 越高越好) 由 0.707 升至 0.791，平均时间错位 (Mean Temporal Misalignment, MTM, 越低越好) 由 4.321 降至 4.015。2D 质量上，分布真实感指标 (Fréchet Inception Distance, FID, 越低越好) 由 SadTalker 的 24.35 降至 21.31，身份余弦相似度 (identity cosine similarity, CSIM, 越高越好) 由 0.723 升至 0.832，唇同步误差置信度 (lip sync error confidence, LSE-C, 越高越好) 由 5.136 升至 5.382，唇同步误差距离 (lip sync error distance, LSE-D, 越低越好) 由 7.427 降至 7.296。人工平均意见分 (Mean Opinion Score, MOS, 15 名参与者，1-5 分越高越好) 与上述代理指标方向一致，如说话者唇同步准确度 (S-Lip Sync Accuracy) 由 DualTalk 的 4.0 升至本文方法的 4.1。消融显示双音频融合使 MVE 由 1.542 降至 1.401，引入第二阶段后峰值信噪比 (Peak Signal-to-Noise Ratio, PSNR, 越高越好) 由 18.97 升至 23.25，但需额外渲染与交替训练开销，原文未披露推理时延或实时因子。

**适用边界与深读导览：** 结论成立依赖双人同框视频、TalkNet 离线说话指示、FLAME 拓扑与参考图像外观，未覆盖多人对话、极端头部姿态与实时部署，作者亦承认非面部区域存在轻微伪影。身份泛化仅在同分布采集的未见身份上验证，演示页原文未提及。消融表基线的 LVE 为 0.269、本文方法为 0.174，而主表 Real-Dialog 测试集上 DualTalk 的 LVE 为 2.083、本文方法为 1.741，原文如此报告，存在字面量级出入，原文未解释。欲深究扩散去噪与交替训练目标可查下方方法概述和架构，欲核对主对比与消融数值可查实验结果表格。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Pixel-Talk/RealDyadic> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 双人对话需要同时处理说话同步与倾听反馈

当前三维头部生成多集中于单人说话情形，说话模型擅长让唇形跟随语音，却难以给出自然的倾听反馈，倾听模型能生成点头与微笑等回应，却无法开口说话，真实人机交互要求同一框架在说话与倾听之间平滑切换，虚拟现实、影视制作与教育等场景都依赖这种双向能力，单功能模型在双人轮流发言时状态断裂更加明显，长对话中同一身份需多次往返于开口与回应之间，缺少统一建模会让表情与头动出现跳变，无法满足连续对话需求。说话人与倾听者的表情与头动相互影响，重叠语音与轮流发言要求模型同时理解双路语义，才能在开口与回应之间保持连贯。

已有双人方法尝试用估计网格作为真值监督，但跟踪噪声会形成性能上限，口部开合在对话中变化极快，估计结果常出现过度平滑或夸张抖动，模型若只拟合这些伪标签就会继承误差，下图对比真实唇动距离与两种重建方法的曲线，直观展示两类失真，横轴为时间，纵轴为相对距离，3 条曲线走向差异为后文引入二维监督提供动机，可重点对照峰值高度与平坦段阅读，理解伪标签为何难以支撑精确闭口。

[![原论文 Figure 2：Existing 3D face reconstruction methods produce either over-smoothed or noisy mouth movements…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1d3eaab9e87/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1d3eaab9e87/figure-2.png)

*论文图 2：伪标签唇动曲线对比：真实关键点距离与两种跟踪方法的平滑与噪声偏差（原论文 Figure 2）。*

图中左侧坐标系横轴为时间，纵轴为相对距离，原文纵轴拼写为 Relativa，红色实线为基于口部关键点距离的真实唇动，橙色虚线为 Teaser 输出，整体偏低且起伏平缓，蓝色点线为 Spectre 投影网格结果，峰值尖锐且抖动剧烈，绿色虚框标出两处典型偏差，右侧两组人像与灰色网格并排显示关键点，大张口时刻 Spectre 张开幅度远超真值，小口形时刻仍偏大，对齐误差清晰可见，两种失真分别对应平滑不足与噪声放大两类问题。

原始二维视频帧包含像素级对齐的交互模式，能够直接补偿几何跟踪的偏差，RealDyadic 据此提出两阶段框架，先用扩散网络从双人音频生成三维运动，再经高斯泼溅渲染成高保真图像，使图像梯度回传修正三维动力学，并配套构建超过 50 小时的大规模对话数据，打破单纯依赖伪标签的上限，该思路将几何精度问题转化为可微渲染下的图像对齐问题，第一阶段侧重运动与语音的同步分布，第二阶段侧重外观与像素的保真约束，两者交替优化为听说切换提供更可靠的监督信号。该设计既保留三维参数对身份与口型的显式控制，也借助图像级误差纠正跟踪偏差，使生成网格在视觉上更贴近真值帧。

### 两阶段解耦先生成三维动作再用二维渲染修正

方法输入为等长的主体音频与对话伙伴音频，加上主体形状参数与二值说话人指示向量，指示向量离线由说话人检测得到，第一阶段扩散模型输出表情、颌姿态与头部旋转 3 组参数序列，经可变形人脸模型得到每帧包含 5,023 个顶点的三维几何，再结合参考图与预设相机位姿由渲染器合成最终视频，形成音频到网格再到图像的闭环，身份与视角由形状与相机分别控制，形状参数在全窗共享以保持同一人外观稳定，相机矩阵负责将三维顶点投影至图像平面。主体指示向量区分当前由谁发声，使同一模型能兼顾开口说话与倾听回应的不同运动分布。

下图展示从双路音频到网格再到图像的完整流程，左侧为输入与第一阶段模块，中间为三维损失与二维损失的约束位置，右侧为预训练与交替训练的切换逻辑，沿箭头可看清数据从音频到图像再返回修正的闭环，虚线表示梯度回传路径，适合建立整体心智模型，建议先看左右分区再看中间损失，重点体会两类损失分别约束几何与外观的分工。

[![原论文 Figure 3：The overall pipeline of RealDyadic.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3dc6c990d0b1/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3dc6c990d0b1/figure-3.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 3（出版显示裁切）。

*论文图 3：两阶段总览：双路音频生成网格与高斯渲染提供图像监督的交替训练流程（原论文 Figure 3）。*

像素层面左侧可见两条音频波形与一张参考人像共同进入双音频融合模块，输出表情、颌与头部位姿后经人脸模型得到预测网格，与伪网格计算三维损失，预测网格连同目标相机位姿进入高斯渲染器，渲染图与真值帧计算二维损失，两条虚线将两种损失梯度送回第一阶段，右侧训练流程先同时预训练两个阶段，再交替冻结与更新以防渲染器代偿运动误差，箭头闭环完整呈现优化方向，预训练保证各自分离建模能力，交替阶段实现图像对运动的反哺。

为支撑该流程，作者构建 Real-Dialog 数据集，包含超过 5,000 个对话片段，总时长 50 小时，覆盖 500 位以上说话人，片段时长 30 秒至 2 分钟以包含听说切换，每段保证 2 人同时出镜，便于捕捉双方表情与唇动变化，划分为训练 4,300 个片段、验证 400 个片段与测试 200 个片段，测试身份在训练中未见，保证泛化评测的有效性，场景覆盖情感交流与日常对话等多种类型，采集强调真实互动而非摆拍朗读。较长片段保留多次轮换与重叠发声，为双音频融合与状态判断提供充足的上下文依据。

### 双音频交互保留主体线索并生成时序连贯运动

与最近双人基线相比，本文保留可解耦的三维参数表示，改动集中在两处，一是新增双音频交互模块，用注意力融合双人语义并以残差保留主体同步线索，二是新增元高斯渲染器分支，将预测网格投影为图像并施加光度与感知约束，采样率、帧率与码率等信号规格原文未披露，维度细节仅部分给出，前者解决重叠语音下的状态判断与互动关联，后者解决伪标签几何不准的问题，目标是兼顾可控性与像素对齐精度。双路分支分别捕捉主体与伙伴的语音语义，渲染分支则将几何误差转化为图像误差，形成互补约束。

#### 双路特征融合与指示向量

双音频交互模块先将两路音频分别送入预训练语音编码器得到主体特征与伙伴特征，再拼接送入编码器捕捉长程依赖与交互模式，为避免伙伴音频削弱主体同步，融合表示与主体特征相加形成残差，最终拼接二值指示向量后经线性层得到融合音频特征，用于后续运动生成，指示向量帮助区分当前说话人与倾听者，使模型在重叠语音下仍能保持状态判断，残差设计让主体语音始终占据主导，伙伴语音只提供互动语境。指示向量经离线检测获得，模型对其潜在噪声保持稳健，使状态划分不完全依赖单一线索。

下图左侧为双音频交互细节，右侧为融合运动生成解码器，图中可见特征拼接、注意力与残差相加的汇合点，以及形状与时间步作为额外条件的注入位置，颜色区分主体与伙伴分支，历史运动与加噪序列分别进入投影层，适合对照第一阶段张量走向阅读，建议沿蓝色箭头追踪融合特征去向，重点观察注意力之后与主体特征汇合的位置。

[![原论文 Figure 4：Dual-audio interactive module (DIM) and fused audio motion generation module (FMM).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/198e33f03ff2/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/198e33f03ff2/figure-4.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 4（出版显示裁切）。

*论文图 4：双音频交互与融合运动生成：残差保留主体特征并拼接指示向量（原论文 Figure 4）。*

像素中左侧两条波形进入同一语音编码器，分别得到绿色主体序列与棕色伙伴序列，经拼接后作为查询、键与值进入多头自注意力，再与主体特征相加并拼接指示向量，蓝色箭头将融合特征送入右侧解码器，解码器同时接收历史真实运动、加噪运动序列、形状参数与扩散时间步，输出当前窗口的干净运动序列，残差位置是保留同步的关键，加号与拼接符号标示清晰，时间步与形状为生成提供节奏与身份约束。

#### 网格到图像的渲染与一秒信号流

图像合成先将窗口运动经人脸模型转为顶点序列并随机采样 n 帧，参考图经视觉编码器提取外观特征，目标相机矩阵为 4 行 4 列，包含旋转平移与尺度，高斯表示为位置、旋转、尺度、不透明度与外观向量的集合，分为稀疏模板高斯与稠密网格高斯，替换位置后泼溅为粗特征图，前 3 通道为粗彩图，再经精修网络恢复牙齿等细节，渲染全程可微以支持梯度回传，模板部分承载整体几何与纹理，网格部分补充精细起伏。

以 1 秒样本为例，假设其对应窗口 w 帧，双路音频经编码得到帧级特征并融合成每帧条件，扩散解码器以过去 wp 帧音频与历史运动为上下文，对当前 w 帧加噪序列去噪得到每帧 56 维参数，经人脸模型扩展为每帧 5,023 乘 3 的顶点矩阵，再采样 n 帧渲染为图像，帧率与特征通道等具体数值原文未披露，汇合点在网格顶点处完成音频到图像的衔接，形状参数全窗共享以保持身份稳定，滑窗推进保证长时连续性。

### 预训练加交替训练让图像梯度回传三维参数

第一阶段损失包含五项，参数损失约束去噪运动与真值的二范数距离，颌损失单独加强对唇动关键的颌参数约束，三维损失将参数转为零头姿网格顶点后计算几何误差，速度损失提升时序一致性，平滑损失抑制幅度突变，五项以不同权重相加，权重具体数值原文未披露，需查阅补充材料才能复现确切配比，颌部单独加权体现对口型精度的重视，零头姿处理剥离头部旋转干扰，让表情与唇动误差更纯粹。

第二阶段对第一阶段输出的窗口序列随机采样 n 帧，经人脸模型与渲染器得到预测图像，损失包含光度损失与视觉感知损失，分别保证像素级重建与特征级相似，使渲染结果贴近真值帧，该阶段单独训练时可避免从零开始对第一阶段的冲击，也有利于稳定外观建模，粗图精修两步共同提升牙齿与纹理细节，感知约束弥补逐像素平均带来的模糊倾向。

完整训练分两轮，第一轮分别用三维损失训练运动生成分支，用二维损失训练渲染分支，第二轮交替进行，先以三维损失加二维损失联合优化第一阶段，此时二维梯度经可微渲染回传修正三维动力学，再以二维损失优化第二阶段以利收敛，交替可减轻渲染器代偿运动误差的风险，这是打破伪标签上限的核心机制，冻结与更新节奏在流程图右侧有明确标示，先修运动再修外观的顺序避免两者相互掩盖问题。预训练使运动分支学会与伪标签对齐的初始分布，交替阶段再引入图像约束逐步修正唇部细节。

推理时采用分块滑窗，当前窗口以前 wp 帧融合音频与历史真实运动为条件，结合全窗共享的形状参数与扩散时间步逐窗生成，历史运动提供时序连续性，形状参数保持身份一致，扩散采样步数、前瞻缓存、延迟与吞吐等部署指标原文未披露，无法评估实时性，工程落地前需自行实测延迟与显存，窗口重叠策略也需结合补充材料确认，逐窗推进时需妥善处理边界拼接以防抖动。历史运动作为条件输入维持前后窗口的连贯，避免长对话中出现跳变。

### 网格精度与分布真实感在受控评测下取得优势

评测覆盖 Real-Dialog 测试集与 DualTalk 转换集，前者包含 200 个片段且身份在训练中未见，后者为已有三维对话转换数据，单人基线评测时将对方音频静音以适配双人输入，三维侧用唇顶点误差、平均顶点误差、口型开合同步度、时间错位与语音唇强相关等指标，二维侧用分布真实感、身份相似度、表情与位姿距离及口型同步分数，交互侧按说话与倾听分段计算分布距离与多样性，方向越低越好与越高越好需分别看待，公平性建立在相同划分与静音处理之上，测试身份隔离保证对未见人的泛化检验。

#### 分布距离与多样性对比

下表完整呈现原文第 5 张表的全部行列，比较两种现有方法与本方法在说话与倾听分段的分布距离与多样性，分布距离越低表示真实感越好，多样性越高表示表情与动作越丰富，表中保留全部基线与本方法结果，便于逐列核对优劣与例外，避免笼统断言全部最优，阅读时请先确认每列箭头方向再比较大小。

| Method | S-FD (exp)↓(jaw)↓(pose)↓(exp)↓(jaw)↓(pose)↓(pose)↑(exp)↑(jaw)↑ | S-FD | S-FD | L-FD | L-FD | L-FD | SID | SID | SID |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DiffPoseTalk | 23.86 | 2.89 | 3.61 | 18.39 | 3.56 | 4.79 | 1.47 | 1.96 | 1.73 |
| DualTalk | 21.91 | 3.06 | 3.83 | 12.94 | 2.12 | 3.23 | 1.48 | 2.17 | 1.98 |
| Ours | 22.37 | 2.75 | 3.54 | 11.93 | 1.99 | 2.78 | 1.53 | 2.23 | 2.26 |

表中说话人表情分布距离一列 DualTalk 为 21.91，低于本方法的 22.37，为唯一未胜出项，其余八列本方法均为最优，颌与头部位姿分布距离分别降至 2.75 与 3.54，倾听段三项降至 11.93、1.99 与 2.78，多样性三项升至 1.53、2.23 与 2.26，原文未报告方差与置信区间，人工听测规模有限，因此最优结论仅在该展示均值范围内成立，需结合例外理解分布真实感与多样性的权衡，单一列落后不改变整体占优的格局。

为核验数据规模与唇部对齐的绝对提升，下表整理原文以连续句子报告的数据集总量、划分数量与基于人工关键点的唇距误差，所有数值与单位均与原文逐字对应，表中同时给出中文说明，便于对照数据前提与修正幅度，避免跨表混淆指标方向与量纲，阅读时请将规模与误差分开看待。

| 核验内容 | 原文报告的规模或误差 |
| Real-Dialog 总量与覆盖 | more than 5,000 dialogue clips ranging from 30 seconds to 2 minutes, with a total duration of 50 hours and covering 500 speakers（超过 5,000 个片段，单段 30 秒至 2 分钟，共 50 小时，覆盖 500 位说话人） |
| 训练验证测试划分 | containing 4,300 clips, 400 clips, and 200 clips, respectively（训练 4,300 个片段，验证 400 个片段，测试 200 个片段） |
| 唇距平均绝对误差 | Spectre-Reconstruction yields an MAELip of 9.68, while our method achieves a significantly lower error of 6.23（Spectre 重建为 9.68，本方法为 6.23） |

总量超过 5,000 个片段与 50 小时覆盖保证听说切换样本充足，训练 4,300 个片段、验证 400 个片段与测试 200 个片段的划分使测试身份未见，唇距平均绝对误差从 Spectre 重建的 9.68 降至本方法的 6.23，表明二维监督有效缓解夸张张口，但该核验仅针对唇距单一指标，未覆盖表情与姿态，原文完整第 1 张表与第 2 张表的二维质量与网格误差趋势需另行核对，不宜外推至全部感知质量。

#### 像素对齐的定性证据

为直观展示二维监督对三维跟踪噪声的修正效果，下图并排给出 4 组同一说话人的二维真值、跟踪网格与生成网格，重点观察张口幅度与闭口时刻的对齐情况，图中每组三列布局一致，可与上述唇距误差下降相互印证，适合对照真值唇形阅读，建议先看首列真值再比较中间与右侧开口大小，关注微张与闭口两类易错时刻。

[![原论文 Figure 8：Comparison of Spectre tracked mesh and our generated mesh.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/75b3cd81ce97/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/75b3cd81ce97/figure-7.png)

> **图片来源：** 原论文 PDF 第 14 页，本文讨论 Figure 8（完整原页）。

*论文图 7：跟踪网格与生成网格对比：夸张张口得到修正并贴近二维真值（原论文 Figure 8）。*

像素中每组首列为二维真值人像，中间列跟踪网格张口均明显偏大，即使真值仅微张或闭口，跟踪结果仍呈大椭圆开口，右侧本方法网格开口幅度收窄，更贴近真值唇形，右下闭口示例中本方法基本闭合而跟踪结果仍留缝隙，该对比支持二维梯度修正三维的假设，但仅展示单一身份的 4 个时刻，未验证跨身份稳定性与统计显著性，需结合定量均值谨慎解读，定性与定量一致时结论更稳固。

### 假设边界复现前提与工程选型建议

方法依赖离线说话人指示向量与相机位姿，指示由检测模型得到，原文称对噪声鲁棒但未量化误差影响，相机经关键点对齐优化，仍需参考图提供外观，预训练阶段依赖跟踪伪标签，三维损失上限仍存在，结论承认非人脸区域存在轻微伪影，强遮挡与极端侧脸等情形未评测，跨语种能力也未验证，实际部署需补足这些边界测试，指示误差与相机偏差会向后传递，需在使用前评估其容忍范围。

部署层面采样率、帧率、码率、前瞻延迟、实时率与显存均未披露，无法判断流式可行性，定量表未报告方差与置信区间，用户研究仅邀请 15 位参与者按 1 分至 5 分打分，跨数据集泛化仅在两个对话集上验证，表情丰富度与多样性指标方向需结合主观感受理解，不宜直接等同于视觉质量，缺少延迟数据使实时选型依据不足，小样本主观评分易受个体偏好影响。分布距离与多样性需分段解读，说话段侧重口型同步，倾听段侧重回应的自然程度。

复现方面论文给出代码地址，但资源核查显示当前不可用并返回 404，权重、数据与演示是否公开均未确认，超参与训练耗时未披露，补充材料提及损失细节与渲染器构建但正文未展开，复现需严格保持 4,300、400 与 200 的划分及测试身份隔离，否则结果不可比，相机优化与关键点标注方式也需一致，否则对齐误差难以复现，公开状态以实际可达为准。

工程选型上若需双人听说切换与精确闭口，可采用两阶段交替训练并保留渲染分支，算力受限时可仅运行第一阶段运动生成，但唇形精度会回落，引入第二阶段会增加训练与推理开销，需权衡质量增益与成本，试听页未提供，选型前应以自有双人数据小规模验证闭口与微笑等细微交互，再决定是否投入全流程，避免盲目追求分布指标最优，优先保证目标场景的口型准确与身份稳定。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率步长码率与前瞻延迟，运动参数为每帧 56 维，面部几何为每帧 5,023 个顶点乘 3 维坐标，渲染分支随机采样 n 帧，窗口长度 w 与采样帧数 n 均未给出具体数值
- **训练与评测数据**：Real-Dialog 数据集超过 5,000 个对话片段，单段 30 秒至 2 分钟，总时长 50 小时，覆盖 500 位以上说话人，划分为训练 4,300 个片段验证 400 个片段测试 200 个片段，测试身份在训练中未见，另在 DualTalk 对话转换集上评测网格精度
- **算力与训练耗时**：原文未披露 GPU 型号与数量训练步数耗时与显存占用，仅说明第一阶段与第二阶段分别预训练后再交替训练
- **核心超参数与配置**：原文未披露优化器学习率批大小与扩散步数具体数值，仅给出损失权重符号 lambda 下标 jaw vert vel smooth pho per，以及窗口长度 w 前瞻窗 wp 与采样帧数 n 的符号定义，形状参数 beta 全窗共享
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐显存与参数量，推理采用分块窗口结合历史运动与形状参数逐窗去噪生成，未给出采样步数与缓存开销
- **开源产物与协议状态**：论文正文给出代码地址，但资源核查显示当前不可用并返回 404，权重数据与演示是否公开均未确认，补充材料提及细节但未提供可运行说明
- **附录与补充材料要点**：原文多次说明细节见补充材料，包括速度与平滑损失定义渲染器高斯构建指示标签噪声鲁棒性与更多消融可视化，本文依据正文未展开，附录许可与失效案例未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5048`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5048) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8597.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在Real-Dialog上LVE由2.083降至1.741且MVE等五项3D指标同步领先DualTalk等强基线。

- 核心优势：在2D六项指标上FID由24.35降至21.31且CSIM升至0.832实现真实感与唇同步同步领先。

- 核心优势：提出双音频融合加残差与说话指示并以3DGS渲染的2D光度损失交替回传纠正伪标签噪声。

- 主要短板：消融表LVE为0.174量级与主表1.741相差约10倍且多表存在排版错位无法逐格还原。

- 主要短板：主观MOS仅15名参与者且未报告置信区间与盲测协议，FD与SID表错位无法核对。

- 主要短板：扩散总步数、窗口长度、权重系数与硬件时长等关键训练配置缺失较多。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
