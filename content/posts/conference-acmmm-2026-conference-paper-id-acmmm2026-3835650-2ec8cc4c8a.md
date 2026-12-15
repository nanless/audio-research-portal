---
title: "EmoZone-Talker: Regional Semantic Control of Audio-Driven 3DGS Talking Heads via Facial Action Units"
date: 2026-12-14
draft: false
description: "以软性分区偏置分配语音与动作单元的空间职责，以通道独立滤波抑制帧级抖动，在保持渲染与同步前提下提升区域可控与时间稳定。"
tags: ["注意力机制", "CNN", "语音", "语音驱动人像视频生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "可编辑表情如何与语音共用同一张脸"
paper_digest_original_title: "EmoZone-Talker: Regional Semantic Control of Audio-Driven 3DGS Talking Heads via Facial Action Units"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835650"
paper_digest_workbench_source_sha256: "5fb727500fea0b7897cf0dcbcf44f56368e4e41f977cbf153b4ffeb5e0b32674"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835650"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2606.15848v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以软性分区偏置分配语音与动作单元的空间职责，以通道独立滤波抑制帧级抖动，在保持渲染与同步前提下提升区域可控与时间稳定。"
paper_digest_reader_sections: [{"heading":"语音与表情在重叠面部区域为何互相牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"音频、动作单元与三平面特征如何共同驱动高斯变形","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分区偏置与通道独立滤波如何分担空间与时间职责","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"联合目标、辅助监督与参数边界如何组织","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"自重建保真与表情控制对比在何种前提下成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"匹配输入消融如何分离区域偏置与时序滤波增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"固定分区、检测器代理与口腔建模带来哪些复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tingting Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shaojun Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Huaye Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Diqiong Jiang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chenglizhao Chen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"e51410368c7a068d0a2b368c4a392d594fc07dc75c8a29fb27d38dde78c7d183","url":"/audio-research-portal/client/papers/2026-12-14/conference-2ec8cc4c8af11e9f1c81422f/citation.bib"},"citation.json":{"sha256":"a471e9fbc11d139dc9871a43c72631295379e480f4010b246d0ede0df817caa7","url":"/audio-research-portal/client/papers/2026-12-14/conference-2ec8cc4c8af11e9f1c81422f/citation.json"},"citation.ris":{"sha256":"7a1fadf526c79e9df00bb046a2ce3c2f691679365482a7c448d6ad585d5d52c5","url":"/audio-research-portal/client/papers/2026-12-14/conference-2ec8cc4c8af11e9f1c81422f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b4c1219625d2d5a692b5851c34019e1f25b9adf8caf535f402fb710408975a8a","url":"/audio-research-portal/client/papers/2026-12-14/conference-2ec8cc4c8af11e9f1c81422f/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835650"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835650"
paper_digest_conference_doi: "10.1145/3767308.3835650"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835650"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2606.15848v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "74b5d1f071b7b62f0ea711f83b56ad41cbb70ab7a5efd7899f318ce873e2cbfb"
paper_digest_api_reader_plan_sha256: "928959435898f6fba0dd0e6e29823363a41503dce541d202ad4e3d47333d3a89"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2598bc641c2fe85d66fcb9bca8d197555c46a50c990c063eb70a4b731a7ad971"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7af12c44c623118988011b50ebbdc6a9ba1cd0ce71efe6b30ef2e40ca8e425ae"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "398d8e837a5ec2813b7d59f57d572c7c1c0ee096f19722db1e8fc2ac839dfb12"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4e06704e25812a75aaafaaac91f16559d503ccba36ec789b83e1c0249f5f92c5"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "8c854d0729c4fc3829d996571926067526393a3d05fb2112a58f44c05fdfef76"
paper_digest_publication_view_derivation_sha256: "349f898491aa6471705c5173787e6f0f573fc271555532ac084391f9c6f6f7a4"
paper_digest_publication_view_article_sha256: "f183be4fc3259421b618585c1b3b368b39a71ecbe6e046e06ae9715e14f8757d"
---

# 📄 可编辑表情如何与语音共用同一张脸

> 英文题目：*EmoZone-Talker: Regional Semantic Control of Audio-Driven 3DGS Talking Heads via Facial Action Units*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835650`
> DOI：`10.1145/3767308.3835650`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835650) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.15848v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 5.8/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Tingting Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Shaojun Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Huaye Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Diqiong Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Chenglizhao Chen：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 音频驱动人像视频生成指以语音音频与人物身份为条件生成口型、表情与头部动态协调的人像视频，本文研究每身份独立建模的 3D 高斯泼溅说话头，3D 高斯泼溅是用显式高斯集合与可微光栅化实现实时辐射场渲染的三维表示。面部动作单元是源自面部动作编码系统的局部语义面部动作，本文将其作为可编辑强度控制，输入为 5 维连续向量，覆盖 AU1 内侧眉上扬、AU2 外侧眉上扬、AU4 皱眉、AU6 脸颊上扬与 AU9 皱鼻，每维取值在 0 到 5 之间，视频为 256×256 分辨率、25 FPS，音频为 16 kHz。现有整体情感标签或隐式多模态融合未给重叠区域分配区域责任，语音驱动的唇颌运动会压制上中面部请求或扰动发音，同时检测工具输出的帧级轨迹带有高频抖动，直接注入形变网络会放大为可见时间抖动。

**核心思路与方法架构：** 与把动作单元仅作辅助训练信号的最接近基线相比，本文增量是把可编辑连续轨迹作为直接条件，并增加软区域先验与通道独立时域滤波，保留 3D 高斯形变主干。正则高斯中心经多分辨率三平面场得到空间特征并作为注意力查询，音频编码器、通道独立时域动作单元编码器与相机编码器组成条件键值，跨模态注意力内加入随区域变化的可学习偏置后融合特征解码为每高斯的位置、旋转、尺度、不透明度与球谐系数偏移，再经可微光栅化渲染。协同区划分在正则帧用地标固定为口部音频主导区、上半脸表情主导区与过渡协同区，训练与推理边界不变，偏置不屏蔽任一模态，联合动作单元检测与人脸对齐分支仅在训练提供语义监督而推理无额外成本，中心对齐窗口按原文定义包含未来帧，原文未说明流式因果约束。

**关键实验与核心代价：** 在中性子集自重建同一划分下，上半脸动作单元误差（AUE-U，目标与检测强度平均绝对误差，越低越好 ↓）从 TalkingGaussian 的 0.206 变为 Ours 的 0.156，低于对照，而同表感知距离（LPIPS，越低越好 ↓）中 Ours 为 0.030，高于 TalkingGaussian 的 0.026，未保持最优。在 MEAD 自重建同一划分下，AUE-U 从 TalkingGaussian 的 0.163 变为 Ours 的 0.145，低于对照，同时唇同步误差距离（LSE-D，越低越好 ↓）从 7.54 变为 6.93，低于对照。在匹配相同动作单元输入的架构消融中，区域偏置使 AUE-U 从配置 B 的 0.324 变为配置 C 的 0.152，低于对照，峰值信噪比（PSNR，越高越好 ↑）从 31.795 变为 33.947，高于对照，而时域编码器使时间抖动（AU-Jerk，检测轨迹二阶差分幅度均值，越低越好 ↓）从 0.126 变为 0.095，低于对照。代价上推理速度为 110.5 FPS，低于 GaussianTalker 的 116.5 FPS，高于 TalkingGaussian 的 105 FPS 与 ER-NeRF 的 34.7 FPS，但原文未披露硬件型号，人工评价为 20 人五点量表均值而无置信区间，Ours 在唇同步均值 3.67 仅略高于 StyleTalk 与 DreamTalk 的 3.65。

**适用边界与深读导览：** 结论成立依赖固定软先验分区、每身份独立训练与检测器代理评估，上半脸与口角耦合、强 AU6 影响嘴角及无牙齿舌体显式建模限制了大张口口腔细节与跨数据集泛化，RAVDESS 仅作定性迁移而不支撑定量跨域主张。值得深读的线索是软区域偏置如何在不屏蔽任一模态下分配音频与动作单元责任，以及通道独立滤波在保留强度趋势的同时抑制高频抖动的权衡。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/HMQH/Emozone-Talker> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音与表情在重叠面部区域为何互相牵制

三维高斯泼溅已经能合成高保真且可实时渲染的说话头，但语音驱动的口部运动与外部给定的表情控制会在面颊、鼻唇沟与嘴角等重叠区域互相牵制。音频主要驱动唇、下颌及周围发音区，动作单元也会影响面颊与嘴角，若无显式区域职责分配，隐式融合可能压制表情要求或扰动发音。本文的可编辑控制为 5 维连续强度向量，包含 AU1 眉内侧上扬、AU2 眉外侧上扬、AU4 皱眉、AU6 脸颊上扬与 AU9 皱鼻，每维取值在 0 到 5 之间，覆盖上中面部并有意保留颊口耦合作为压力情形。

为看清可编辑强度与时间连贯的预期效果，可先看细粒度控制示意。左侧为 4 行 4 列人像网格，行分别标注 AU1 眉内侧上扬、AU4 皱眉、AU6 脸颊上扬与 AU9 皱鼻，横轴为强度由 0 到 1 渐变。右上为音频波形与 AU4、AU6 滑杆共同生成微笑序列，右下为由惊讶到生气过渡的 5 帧序列与 AU1、AU2、AU4、AU9 条形变化，导读至此已交代子图布局与观察对象。

[![原论文 Figure 1：Fine-grained AU control with temporal coherence.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/de8b8295b875/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/de8b8295b875/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页）。

*论文图 1：细粒度动作单元强度编辑、冲突提示协同与情绪过渡平滑的控制示意（原论文 Figure 1）。*

该示意直讲了区域语义与时间稳定的双重诉求。左侧同一身份在单一动作单元增强时眉、颊、鼻出现渐进变化而嘴形仍保持说话状态。右上在相互冲突的皱眉与笑颊提示下仍能协同合成完整表情。右下条形由 AU1、AU2 主导转为 AU4、AU9 主导，人像由睁眼惊讶转为皱眉愤怒，帧间过渡平滑，为后文空间分工与时序滤波提供了直观目标。

既有路线多用全局情绪标签、风格嵌入、文本提示、参考信号或连续效价唤醒做整体调节，只能改变笼统氛围而难以定位单个动作的位置与强度。TalkingGaussian 把动作单元仅作辅助训练信号而不开放为可编辑控制，EmoTalkingGaussian 做整体连续情绪调节，EmoDiffTalk 虽引入动作单元仍依赖隐式融合而未显式分配模态偏好。因此在重叠区域会出现要求被压制或口型被扰动，第二类失效来自帧级轨迹的高频抖动直接注入变形网络而放大为可见抖动。

### 音频、动作单元与三平面特征如何共同驱动高斯变形

EmoZone-Talker 把音频、动作单元、相机与正则三平面特征映射为逐帧高斯偏移并经可微光栅化成像。正则主体记为 \(G_{can}\) 集合，每个高斯携带位置 \(\mu_{i}\)、尺度 \(s_{i}\)、旋转 \(r_{i}\)、不透明度 \(\alpha_{i}\) 与球谐系数。三平面场对中心采样得到空间特征作为查询，时间音频编码器、通道独立编码器与相机编码器输出拼接为键值，融合后解码为增量，包含位置、旋转、尺度、不透明度与球谐增量。

为理清 3 路特征在何处汇合与监督回路在何处闭合，可看总体架构。顶部为协同分区模块，含语义面部分区、优先偏置表、注意力热图与区域感知正则，中部为音频编码器与动作单元编码器汇入带偏置的交叉注意力与变形解码，底部为中心对齐窗口与一维卷积的时序编码，以及渲染帧经人脸对齐与共享主干到预测头的下路监督，导读至此已点明 3 条支路的汇合点。

[![原论文 Figure 2：Overview of EmoZone-Talker.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a74c19b37eba/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a74c19b37eba/figure-2.png)

*论文图 2：音频、动作单元与三平面特征经分区偏置与时序滤波共同驱动高斯变形的总体流程（原论文 Figure 2）。*

该流程的核心是轨迹直接参与变形而非仅作辅助标签。真值视频分出音频与真值动作单元分别编码，与三平面查询在带区域偏置的注意力处融合，其中偏置为区域相关可学习项。输出经变形得到偏移高斯与渲染帧，与真值帧比对重建与同步，同时注意力分布送入区域正则，渲染帧送入一致性损失，形成渲染保真、口唇同步与表情语义的三重闭环，解释至此已说明结果去向与梯度回路。

以教学例子看清 1 秒信号的张量去向。设输入为 1 秒 16 kHz 音频与 25 FPS 视频对应 25 帧，每帧外部控制为 5 维向量且每维取值在 0 到 5 之间。通道独立编码先对每一维做局部时序滤波再拼接投影为共享嵌入，与音频、相机特征拼接为条件令牌，三平面特征为查询逐高斯解码为该帧偏移。原文未披露特征维度、编码器隐维度与窗口半宽的具体取值，此处不补猜，仅保留分支、帧率与拼接汇合点的结构关系。

### 分区偏置与通道独立滤波如何分担空间与时间职责

两个模块在多模态融合前完成分工，一个负责空间职责分配，一个负责时间去抖。分区偏置把软性面部分区先验写入交叉注意力，使音频更偏向口部发音区而动作单元更偏向上脸区，同时保留可学习的过渡带。通道独立编码对每路动作单元轨迹先做局部时域滤波，再进入共享表示与变形预测，避免高频测量起伏直接扰动高斯变形。本节分别说明偏置形式与滤波顺序，并澄清其与检索和解纠缠说法的边界。

#### 协同分区与优先偏置

分区依据正则帧关键点标定，将口部划为音频主导区 \(Z_{A}\)，上脸划为表情主导区 \(Z_{E}\)，其余过渡区域划为协同区 \(Z_{S}\)，边界在训练与推理中保持固定。该划分只是软性结构先验，并非严格解剖分割。偏置以可学习矩阵 \(B\) 加入注意力计算中 \(Q\) 、 \(K\) 与 \(V\) 的交互，使上脸更响应动作单元令牌而口部更响应音频令牌，协同区则保持灵活，从而在保留跨区耦合的同时减轻重叠区的相互压制。

为稳定区域级分配，方法统计每区对不同模态的平均响应，例如上脸对音频的均值由该区全部高斯对音频令牌注意权重的平均得到。基于此类统计施加带间隔的合页式约束，上区损失要求动作单元注意超过音频注意，嘴区损失要求方向相反，两项之和构成区域正则。该项只强化模态偏好而不屏蔽任一模态，间隔 \(m\) 的具体数值原文未披露。设计有意保留耦合作为压力情形，例如 AU6 脸颊上扬会牵动嘴角，而 AU1 与 AU2 共用额肌，模型仍允许偏好之外的必要协同。

#### 通道独立时序编码

帧级信号可看作含噪观测 \(a_{t}\) 等于潜在表情动态 \(s_{t}\) 叠加高频测量噪声。对当前帧构建中心对齐窗口，同时利用过去与未来多帧信息，每条动作单元通道用专用一维卷积处理自身轨迹并保留中心响应，再将各通道响应拼接，经共享编码器投影为共享嵌入 \(E_{AU}\)。先分通道滤波再跨通道协调的顺序，使每路先保留自身局部动态，输出才进入变形网络，避免通道间过早混叠。

该编码器的作用域是多模态融合前的动作单元去抖，并非音频与动作单元之间的时域解纠缠，也不从检索库召回候选，而是以拼接与注意力实现融合。音频编码、动作单元编码与相机编码共同构成条件令牌，与三平面空间特征形成的查询交互，融合特征再解码为逐帧高斯偏移并经可微光栅化渲染。因此动作单元轨迹直接参与变形条件，而非仅作辅助标签，时间方向的平滑发生在融合之前。

### 联合目标、辅助监督与参数边界如何组织

总体目标为重建、同步、动作单元一致与区域正则四项加权，原文在全部实验中固定同步权重为 0.1、动作单元权重为 0.05 与区域权重为 0.01。其中重建项约束光度与感知一致，同步项用语音同步网络约束口唇对齐，一致项用渲染帧估计与目标标签之间的一范数约束表情语义，正则项约束区域注意力分配。四项分别守护渲染质量、同步、区域可控与时间稳定，不可只看其中一项判优，也不可把多因素同变的混合增益归于单一模块。

一致性分支仅在训练时出现，不增加推理开销。每帧目标标签来自预训练检测器，渲染帧估计来自预训练联合检测与对齐网络，可视为表情感知的语义监督。为降低评估与优化的耦合，训练监督用 JAANet 进行，而定量评测用 OpenFace 进行，二者均为检测器代理，其误差会传入区域误差与抖动指标，因此须与渲染、同步、定性与用户研究联合解读，不可单凭检测器一致程度断言表情正确。

实现基于 PyTorch 与 Adam 优化器，训练分粗阶段与唇部、深度精修阶段，学习率由 \(1 \times 10^{-4}\) 指数衰减至 \(1 \times 10^{-5}\)，高斯致密化在 1000 步至 7000 步之间每 100 步执行一次。原文未逐层披露冻结与更新边界，仅明确联合分支训练时使用而推理时移除，外部文本到动作单元前端、关键帧插值与滑杆均作为外部可编辑输入而非模型从音频推断，牙齿与舌体的显式口腔几何未建模，大张口时的口腔细节可能受限。

执行顺序上，通道独立编码先对动作单元窗口做平滑并输出共享嵌入，再与音频和相机条件拼接进入带区域偏置的交叉注意力，融合后的逐高斯特征解码为位置、旋转、尺度、不透明度与球谐系数的偏移，叠加到正则高斯集合后光栅化成像。训练目标同时优化上述四项，而推理方向是从给定音频与外部动作单元轨迹前向生成画面，不含反向扩散采样，也不用检索候选，这种训练多目标与推理单向前向的区分是理解稳定性和可控性来源的关键。

### 自重建保真与表情控制对比在何种前提下成立

评测分三个互补问题展开。自重建检验增加动作单元通路后是否保持渲染保真、几何、身份与口唇同步，中性子集含 Obama、May、Lieu 与 Macron，MEAD 含 60 名说话人、8 类情绪与 3 档强度，视频为 10 比 1 划分、256×256 分辨率、25 FPS 与 16 kHz 音频。MEAD 控制对比检验完整系统在各自原生控制下的实用能力，匹配输入消融再分离架构增益。RAVDESS 仅作定性迁移，不计入定量结论。

下表为 MEAD 表情条件生成的定量对比，列为 E-Score ↑、中性 ↑、非中性 ↑ 与 CSIM ↑，行为 StyleTalk、EAT、DreamTalk、DICE-Talk 与本文方法，共 6 行 5 列。基线接收类别级情绪控制，本文接收连续动作单元轨迹，比较的是完整控制接口的实用能力而非单一模块，表前说明至此已交代划分与接口差异。

| Method | E-Score ↑ | Neutral ↑ | Non-neutral ↑ | CSIM ↑ |
| --- | --- | --- | --- | --- |
| StyleTalk | 0.383 | 0.392 | 0.378 | 0.632 |
| EAT | 0.552 | 0.368 | 0.613 | 0.616 |
| DreamTalk | 0.526 | 0.585 | 0.501 | 0.606 |
| DICE-Talk | 0.311 | 0.329 | 0.305 | 0.651 |
| Ours | 0.653 | 0.601 | 0.685 | 0.841 |

该表显示本文在四个数字列均高于所展示的同列可比行。E-Score 为 0.653，对比最强的所列基线值 0.552，CSIM 为 0.841，对比最强的所列值 0.651，中性 0.601 对比 0.585，非中性 0.685 对比 0.613，且优势不限于单一子集。但因控制接口不同，该表不能直接归因于分区偏置或时序编码，架构效应须看匹配输入消融。原文未报告方差与置信区间，不应作显著性断言。

自重建方面原文报告中性集上区误差由次优的 0.206 降至 0.156，MEAD 由 0.163 降至 0.145，地标距离在两集合最低而感知距离并非始终最优。MEAD 的唇同步距离为 6.93 且同步置信为 5.228，表明新增通路未移除可用的唇同步。运行时为 110.5 FPS，对比 116.5 FPS、105 FPS 与 34.7 FPS，代价是为可控性保留了额外编码与正则开销。

下表为 20 名参与者含 10 名男性与 10 名女性的用户研究均值，量表为 1 分最差到 5 分最好的 5 点量表，维度为整体质量、情绪准确、唇同步、身份保持与表情自然度，共 6 行 6 列。参与者以随机顺序观看本文与 4 个情绪基线方法视频，属于人工目测而非神经代理分数，表前说明至此已交代人数与量表方向。

| Method | Quality | Emotion | Lip Sync | Identity | Naturalness |
| --- | --- | --- | --- | --- | --- |
| StyleTalk | 3.38 | 2.68 | 3.65 | 2.34 | 2.98 |
| EAT | 3.62 | 3.24 | 3.62 | 3.53 | 3.19 |
| DreamTalk | 3.45 | 3.19 | 3.65 | 3.65 | 3.47 |
| DICE-Talk | 3.12 | 2.82 | 3.45 | 2.47 | 3.21 |
| Ours | 4.33 | 3.89 | 3.67 | 4.67 | 4.28 |

该表显示本文在五个维度均高于所展示的同行，数值为 4.33、3.89、3.67、4.67 与 4.28，最大差距在身份保持与表情自然度，唇同步差距最小，本文 3.67 对比 StyleTalk 与 DreamTalk 的 3.65。原文仅报告均值而无逐人响应与置信区间，不应解读为显著性检验。该人工结果与 AffectNet 分类器代理、检测器代理方向一致，但后两者仍是代理一致性而非表情正确性本身。

### 匹配输入消融如何分离区域偏置与时序滤波增益

为避免把更强控制接口的增益直接记到具体模块上，消融均在匹配输入下比较，变体接收相同的动作单元轨迹。表格与压力曲线分别检验连续强度是否必要、分区偏置是否改善区域精度、时序编码是否降低抖动，三者互补而非互相替代。区域误差为目标与检测强度在上下面部分组的平均绝对误差，抖动为检测轨迹二阶时间差幅度的均值，只衡量帧间稳定而不单独衡量表情正确性。

下表为相同架构下表征的匹配对比，行为二值激活与连续强度，列为上区误差 ↓、抖动 ↓ 与同步 ↑，共 3 行 4 列，用于隔离 0 到 5 强度接口本身的贡献，表前说明至此已点明比较方向与越低越好或越高越好的含义。

| Representation | AUE-U ↓ | AU-Jerk ↓ | Sync ↑ |
| --- | --- | --- | --- |
| Binary activation | 0.281 | 0.101 | 5.654 |
| Continuous intensity | 0.143 | 0.095 | 5.712 |

该表显示连续强度在三列均优于二值激活。上区误差由 0.281 降至 0.143，抖动由 0.101 降至 0.095，同步由 5.654 升至 5.712，支持保留连续强度而非阈值化为二值开关。结合原文描述，仅加原始条件而不加分区与滤波会使渲染、同步与区域误差同时变差，说明朴素融入会引入跨模态干扰。

比较原文匹配变体可分离空间与时间效应。加入分区偏置后上区误差由 0.324 降至 0.152，相对降幅约为 53%，峰值信噪比由 31.795 升至 33.947。加入时序编码后抖动由 0.126 降至 0.095 而上区误差由 0.152 变为 0.143，注入噪声下的抖动削减为有编码时 61% 对比无编码时 19%。两者合用取得最低的上区、下区误差与抖动，以及受控消融中的最好渲染与同步，表明分别针对空间与时间失效。

为定位分区偏置的区域响应，可看 5 列 AU1、AU2、AU4、AU6 与 AU9 的消融对照。上两行为本文方法的全脸与蓝色框放大的眉眼或鼻颊细节，下两行为去掉分区偏置的对应全脸与放大，蓝色框标出应出现变化的对应区域，导读至此已说明行列布局与框线含义。

[![原论文 Figure 5：SZ-PAB ablation across AU1, AU2, AU4, AU6, and AU9.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a74c19b37eba/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a74c19b37eba/figure-6.png)

*论文图 6：五个动作单元在有无分区偏置时的区域响应与蓝色框放大对照（原论文 Figure 5）。*

该对照直讲了软性先验的作用。有偏置时 AU1 的眉内侧上扬、AU4 的皱眉、AU6 的笑颊与 AU9 的皱鼻在放大框内更易观察，去掉偏置后对应区域变化明显减弱。但这不意味着解剖独立，AU1 与 AU2 共用额肌，AU6 会牵动嘴角，当前固定分区只是近似先验，跨区耦合仍靠可学习的注意力保留。

为判断时序滤波是否保留大趋势而只压高频，可看压力测试的 4 个子图。左上为 AU01_r，右上为 AU04_r，左下为 AU06_r，右下为 AU09_r，横轴均为帧序号 0 到 600，纵轴均为动作单元强度 0 到 1.0。每子图含浅色输入、深蓝无时序编码与品红有时序编码 3 条曲线，虚线框为局部放大，右下角标注压力测试条件，导读至此已列出子图与图例对应。

[![原论文 Figure 6：Temporal Stability Analysis under Stress Testing.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a74c19b37eba/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a74c19b37eba/figure-5.png)

*论文图 5：四组动作单元在注入噪声压力下有无时序编码的强度轨迹与放大对比（原论文 Figure 6）。*

该组曲线直讲了滤波前后的稳定性差异。品红曲线跟随输入的大起伏而抑制毛刺，深蓝曲线抖动更密，放大框内品红更平滑而深蓝仍有尖峰。结合数值，时序编码主要降低帧间二阶差幅度的均值即抖动，而非单独提高表情正确性，须与区域精度与定性帧对照联合解读，不能只看平滑就判优。

### 固定分区、检测器代理与口腔建模带来哪些复现边界

#### 固定分区与检测器边界

固定分区是首要假设边界。协同区划分基于正则帧关键点，在训练与推理中边界不变，属于软性先验而非严格解剖。强 AU6 会影响嘴角，AU1 与 AU2 共用额肌，动作既非解剖独立也不被完全限制在一区，当前划分不能自适应受试者几何，可学习注意力可部分补偿耦合但不能改变边界，未来需研究自适应分区。

区域误差与抖动均为检测器代理，会继承 OpenFace 与 JAANet 的误差，情绪分数依赖 AffectNet 分类器，同样是神经代理而非人工真值。RAVDESS 例子仅说明定性迁移，未建立跨库定量稳健性。用户研究仅报告均值而无置信区间，唇同步均值接近更需谨慎，不应跨量纲相减或自算未报告差值。渲染器未显式建模牙齿与舌体，大张口时的口腔细节可能受限。

#### 复现条件与资源说明

复现须保持划分与评估耦合的区分。训练监督用 JAANet 而评测用 OpenFace，视频为 256×256、25 FPS 与 16 kHz 音频的中性与 MEAD 划分，并按 10 比 1 划分训练与测试，训练分粗阶段与唇部深度细化阶段推进，基于 PyTorch 与 Adam 优化。损失权重固定为 0.1、0.05 与 0.01，学习率由 \(1 \times 10^{-4}\) 指数衰减至 \(1 \times 10^{-5}\)，致密化在 1k 至 7k 步之间每 100 步执行一次。推理时动作单元可来自参考视频、稀疏关键帧或滑杆插值、外部文本到动作单元前端，而非从音频推断，温度等缺值原文未披露，不应按惯例补充。

作者资源方面，代码库当前可用并已公开，文档为部分覆盖且标明支持安装与推理，原文称代码已公开。权重是否提供下载、系统是否可直接运行等三件事须分开表述，所给材料未见附录。建议对照基线查看唇形与表情变化，不编造听感或网址，逐身份训练的开销与显存原文未披露，部署前须实测 110.5 FPS 对应的硬件条件。

训练目标与推理方向须分开理解。训练以重建保真、唇同步、动作单元一致与区域正则联合优化，推理则接受外部可编辑轨迹直接调节高斯形变，辅助估计分支仅在训练出现而不增加推理开销。可编辑控制为 5 维连续强度向量，覆盖 AU1、AU2、AU4、AU6 与 AU9，每项取值在 0 至 5 之间，AU6 保留面颊与嘴角耦合作为软先验的受力情形。协同区偏置与通道独立时域滤波分工不同，前者调节跨模态注意力归属，后者先做单通道局部平滑再进入共享编码，两者联合才同时改善区域响应与抖动。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 音频，25 FPS 视频，256×256 分辨率，AU 为 5 维 0 到 5 连续强度，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：中性子集含 Obama、May、Lieu 与 Macron，MEAD 含 60 名说话人 8 类情绪 3 档强度，10 比 1 划分，RAVDESS 仅定性迁移
- **算力与训练耗时**：PyTorch 实现与 Adam 优化，粗阶段加唇部与深度精修，高斯致密化在 1k 至 7k 步之间每 100 步执行一次，设备型号与耗时原文未披露
- **核心超参数与配置**：学习率由 1×10-4 指数衰减至 1×10-5，损失权重 0.1、0.05 与 0.01，AU 为 5 维连续强度，间隔取值原文未披露
- **推理速度与部署开销**：110.5 FPS，对比 116.5 FPS、105 FPS 与 34.7 FPS，联合分支仅训练使用不增加推理开销，延迟与显存原文未披露
- **开源产物与协议状态**：代码库当前可用并已公开，文档为部分覆盖并说明支持安装与推理，权重下载与直接运行条件原文未明确说明
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：匹配相同 AU 输入下区域偏置使 AUE-U 从 0.324 降至 0.152 且 PSNR 从 31.795 升至 33.947，隔离出明确空间增益。

- 核心优势：中性与 MEAD 自重建中 AUE-U、LMD 与 PSNR 同步优于 TalkingGaussian 且 MEAD 的 LSE-D 以 6.93 低于对照，保持可用唇同步。

- 核心优势：时域编码器使 AU-Jerk 从 0.126 降至 0.095 且注入噪声下抖动抑制 61% 对比无模块 19%，同时保留强度大趋势。

- 主要短板：感知距离与同步未同步最优，中性 LPIPS 以 0.030 高于 TalkingGaussian 的 0.026 且中性 Sync 以 5.849 低于 5.919，严禁宣称全面最优。

- 主要短板：中心对齐窗口按定义含未来帧隐含离线前视，且推理 110.5 FPS 未披露硬件型号，无法核验实时部署条件。

- 主要短板：用户研究 20 人五点量表仅报均值无置信区间且唇同步 3.67 仅略高于 3.65，MEAD 对照为类别情感与连续轨迹不同接口而不隔离架构增益。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
