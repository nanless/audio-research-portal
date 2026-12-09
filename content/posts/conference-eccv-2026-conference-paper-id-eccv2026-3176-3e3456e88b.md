---
title: "Odoriko: A Shape-Aware Multimodal Diffusion Framework for Human Motion"
date: 2026-12-07
draft: false
description: "针对统一多模态运动生成把所有受试者视为形态等价导致的身份与动作不一致问题， Odoriko 以同一扩散主干融合文本音乐视频与性别体型标记并分阶段注入，在 HumanML3D 上以 44M 参数取得 Top-3 R-Precision 为 0.805 与 FID 为 0.103 ， FID 低于 GENMO 的 0.216 但 Top-3 R-Precision 仍低于 MoMask 的 0.807 且 FID 仍高于 MoMask 的 0.045 ，代价是依赖 SMPL 标注与多步采样且未验证实时部署。"
tags: ["扩散模型", "Transformer", "音乐驱动演奏动作生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "体型决定动作： Odoriko 统一文本音乐视频生成的形状感知框架"
paper_digest_original_title: "Odoriko: A Shape-Aware Multimodal Diffusion Framework for Human Motion"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3176"
paper_digest_workbench_source_sha256: "3111c662bef05e9c3ef5735c3fffc727d71ebd4a677bb1ed007113efb1ffb6d6"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3176"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/216.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对统一多模态运动生成把所有受试者视为形态等价导致的身份与动作不一致问题， Odoriko 以同一扩散主干融合文本音乐视频与性别体型标记并分阶段注入，在 HumanML3D 上以 44M 参数取得 Top-3 R-Precision 为 0.805 与 FID 为 0.103 ， FID 低于 GENMO 的 0.216 但 Top-3 R-Precision 仍低于 MoMask 的 0.807 且 FID 仍高于 MoMask 的 0.045 ，代价是依赖 SMPL 标注与多步采样且未验证实时部署。"
paper_digest_reader_sections: [{"heading":"同一指令与同一音乐为何在不同体型身上应产生不同动作","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Odoriko 如何把多模态输入与体型标记送入同一去噪主干","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"形状感知变换器分阶段注入与多模态融合的实现细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据域直接预测与形状辅助监督的训练推理设置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三类基准质量多样性与形状一致性新协议的实测表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉体型与关键输入后估计与生成退化了多少","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sony Group Corporation"],"name":"Dongseok Shim"},{"affiliations":["Sony AI"],"name":"Julian Tanke"},{"affiliations":["Sony AI"],"name":"Kengo Uchida"},{"affiliations":["Sony Group Corporation"],"name":"christian simon"},{"affiliations":["Sony AI"],"name":"Koichi Saito"},{"affiliations":["Sony AI"],"name":"Takashi Shibuya"},{"affiliations":["Sony Group Corporation"],"name":"Shusuke Takahashi"},{"affiliations":["Sony Group Corporation","Sony AI"],"name":"Yuki Mitsufuji"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"1754e723fa488600a9abe9c8f765246d26f44263574ca54fcb0b09a8f0e2962c","url":"/audio-research-portal/client/papers/2026-12-07/conference-3e3456e88be747baa7fc8674/citation.bib"},"citation.json":{"sha256":"c0dbe4866398b6fb8fdff7a9f0018c84b4d131e853e47489cb117a6248424828","url":"/audio-research-portal/client/papers/2026-12-07/conference-3e3456e88be747baa7fc8674/citation.json"},"citation.ris":{"sha256":"e23ad58110becc8429a8e6c1737223bf15cf096fc1b7dedfa92b417babcb8a16","url":"/audio-research-portal/client/papers/2026-12-07/conference-3e3456e88be747baa7fc8674/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f7f7f89c9334203842ccbacd634f93ccf022ef4b57888274e9b775e166b6916b","url":"/audio-research-portal/client/papers/2026-12-07/conference-3e3456e88be747baa7fc8674/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3176"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3176"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/216.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "95ca9a24f7380f63f2ecdae210e535f792d454b65bd68042ca1ce45cd4dc2de0"
paper_digest_api_reader_plan_sha256: "e14651119f4db72db445b0a8669aff36d9ef8060ddb0ae94d3c14f8e60b3ca77"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1934b77539c107e20c5fad5c740f863291e09c3198727f8d5d82052840e36e13"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f16dc015daa0dcb199b0b651b6462e9e7446e3501d1e51fcea9253dfe4f36253"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "553b25a3ac05d05c3f409e1265811c65408dc723d967343066dd29c38d38ca61"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8570458d15cda40bbf3fd75f8a52eb84a5bc354c610bbd1cc59b13d7c1cb09ae"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 体型决定动作： Odoriko 统一文本音乐视频生成的形状感知框架

> 英文题目：*Odoriko: A Shape-Aware Multimodal Diffusion Framework for Human Motion*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3176`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3176) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/216.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 4.9/10 | 工程/实践 4.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Dongseok Shim：Sony Group Corporation
- Julian Tanke：Sony AI
- Kengo Uchida：Sony AI
- christian simon：Sony Group Corporation
- Koichi Saito：Sony AI
- Takashi Shibuya：Sony AI
- Shusuke Takahashi：Sony Group Corporation
- Yuki Mitsufuji：Sony Group Corporation；Sony AI

## 📌 核心摘要

**问题与瓶颈：** 人体动作生成需根据文本指令、音乐音频与视频观测合成关节运动时序，输出为包含根节点高度、平面速度与关节转角的姿态序列。以往单模态专家模型需为每种条件维护独立架构与训练管线，近期统一模型虽在单一骨干中兼容多条件，却将全部受试者视为形态等价。性别模板、肢体比例与质量分布等生物形态差异会系统改变步态与动力学，平均化处理使语义内容与形状相关运动学相互纠缠，难以实现与执行者一致的可控合成，且形状影响随语义表达与节奏动力而变化，统一建模仍缺乏探索。

**核心思路与方法架构：** 与最接近的统一基线相比，Odoriko 保留数据域扩散与冻结模态编码器思路，增量在于以形状感知运动变换器分阶段注入形态先验。文本经 T5-Base 编码器提取词级上下文并经 CLIP 编码器提取句级全局表示，音乐波形经 Jukebox 编码器与 EDGE 变换器编码并重采样对齐，视频经冻结 TRAM 编码器压缩，二维关键点经 DWPose 提取 18 关节点并经轻量 MLP 适配器投影。上述时序特征与加噪动作序列融合后送入混合变换器，前半建立跨模态语义对齐并注入性别模板 token，后半移除文本 token 以降低注意力开销并注入 β 变换 token 以调制精细运动学。形状条件模式直接给定性别与 SMPL 形状系数，形状估计模式以可学习 token 联合重建动作并预测性别与 β，缺失标注时以占位符实现形状不可知训练。推理采用 UniPC 高阶求解器迭代去噪，并在估计模式对全轨迹逐时刻预测取平均以稳定形状估计。

**关键实验与核心代价：** 在 HumanML3D 文本到动作基准上，Odoriko 以 44M 参数取得 Top-3 R-Precision 为 0.805，高于多模态基线 GENMO 的 0.632，且 FID 为 0.103，低于 GENMO 的 0.216。但 Top-3 R-Precision 仍低于同表专用方法 MoMask 的 0.807，且 FID 仍高于 MoMask 的 0.045，其中 R-Precision 越高越好而 FID 越低越好，两项均略逊于 MoMask。在 FineDance 音乐到舞蹈基准上，FIDk 为 37.73，低于 LODGE++ 的 40.77。FIDg 为 25.36，低于同表次优 Bailando 的 28.17。BAS 为 0.2496，高于 LODGE++ 的 0.2423。在 EMDB 相机空间估计上，PA-MPJPE 为 41.1，低于 GENMO 的 42.5。MPJPE 为 70.2，低于 GENMO 的 73.0。但加速度误差为 7.5，高于 GVHMR 的 3.6。形状消融显示以典型体形替代真实形态后生成与估计指标同步退化，采样在 25 步左右饱和且同预算下 UniPC 略优于 DDIM。本文未开展人工主观听测，均为客观运动指标与形状属性预测器评价。

**适用边界与深读导览：** 结论在具备 SMPL 性别与 β 标注或以占位符退化运行时成立，FineDance 缺乏形态真值故仅验证形状不可知生成，多人场景依赖二维关键点提供空间指引，加速度指标与实时部署成本尚未占优。项目页提供相同条件不同体形的可视化示例，可对照跳跃高度与窄板行走平衡差异。欲深究旋转不变表示、两阶段注入与损失权重及消融细节，可查阅下方方法概述与实验结果对应表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://dsshim0125.github.io/odoriko.github.io/> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一指令与同一音乐为何在不同体型身上应产生不同动作

人体动作合成与重建支撑动画、虚拟现实、机器人、游戏与具身智能等方向，近年生成建模已能从文本、音乐、视频与稀疏关键点产生逼真序列，降低内容创作门槛并丰富人机交互。多数模型仍是单模态专家，分别擅长文本到动作、音乐到舞蹈或视频姿态重建，各自需要独立结构与训练流程，难以在同一模型内实现跨任务统一控制。这种分散设计阻碍跨任务复用，同一套主干无法同时接受语义描述、节奏信号与视觉观察，也难以在不同任务间共享运动先验。

#### 跨模态统一与形态等价的局限

已有统一尝试如 GENMO 、 MotionCraft 、 MCM 与 MotionLab 将估计与生成纳入同一扩散或流框架，支持文本、音乐与视频等多种信号，但均把所有受试者视为形态等价，忽略肢体比例、质量分布与性别结构对运动学与动力学的系统性影响。另一些形状感知工作如 HUMOS 、 ShapeMove 与 AttrMoGen 引入体型参数或物理约束，却多局限于单一模态与手工静态表示，难以刻画音乐节奏动力与文本语义表达中不同的体型作用方式，也难以自然推广到异质条件。

以 Odoriko 为例，输入包含异质条件与体型描述，条件侧为文本提示、音乐波形、视频帧或 18 关节点二维检测，体型侧为生物学性别与 SMPL 形状系数，输出为随时间变化的关节旋转与根节点运动，估计模式下还需同时输出性别与形状系数。动作采用去耦全局变换的正则坐标，根高度、平面线速度、垂直角速度与连续 6D 关节旋转共同构成学习空间，相机相关任务还引入辅助根方向参数，而在文本与音乐生成场景中则省略该参数以保持坐标无关。为使主干聚焦运动分布，模型对除二维关节点外的各模态沿用冻结预训练编码，文本以 T5-Base 提取词级上下文并以 CLIP 句级表示提供整体语义，音乐经 Jukebox 编码再由 EDGE 变换器刻画节奏与高层语义，视频沿用冻结 TRAM 编码压缩视觉特征，二维关节点经轻量适配器映射后进入运动嵌入空间，除文本外的特征均重采样至运动时长以保持时序同步。

#### 分阶段注入与两种运行方式

核心矛盾在于体型对动作的影响依赖上下文，同一句话或同一段节奏在不同身体上应呈现跳跃高度、平衡策略与风格细节的差异，若把体型方差平均掉，就会出现浮空、穿地或不符合生物力学的姿态。 Odoriko 要解决的正是在单一模型内显式建模谁在动，既能在给定性别与形状系数时生成形态一致的动作，又能在缺失标注时从运动本身反推形态。为此模型以性别区分模板与混合基底，以形状系数描述模板内连续变形，并通过分阶段注入实现语义扎根与细节精修的解耦。

具体分工上，前半多模态运动模块将 T5 文本标记与运动标记沿时间拼接做联合自注意，音乐、视频与关节点特征经适配器相加至对应时刻以保留同步，短序列补零并以掩码忽略填充与缺失模态，全局池化特征与去噪步嵌入相加后作为全局标记置于序列前端以锚定长程一致。后半精修模块在语义对齐后移除文本标记以降低注意开销，仅保留全局标记与体型标记对运动做细化，其中性别标记 \((\mathbf{g})\) 先在早期提供模板级先验，形状系数标记 \((\boldsymbol{\beta})\) 再在后期调节细粒度运动学。给定标注时由性别与形状系数构造体型标记引导去噪，缺失标注时以可学习占位替代而不改结构，估计模式则以可学习估计标记解码性别与形状系数并在多步去噪轨迹上平均以获得稳定结果。

### Odoriko 如何把多模态输入与体型标记送入同一去噪主干

理解 Odoriko 先要看清总体数据走向，文本、音乐与视频如何与含噪动作汇合，体型标记在何处介入，全局特征又如何锚定长时一致性，下图给出最直观的总览，后文再拆解各分支的编码与融合细节。该总览同时区分生成与估计两种运行方式，左侧给定体型做条件合成，右侧从观测中估计体型，为后续两阶段变换器与损失设计奠定背景。

[![原论文 Figure 1：We present Odoriko, a shape-aware multimodal human motion framework that unifies motion…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f311438f5c7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f311438f5c7/figure-1.png)

*论文图 1：多模态输入与双向形状处理总览：文本音乐视频汇入同一主干并输出条件与估计两种形态（原论文 Figure 1）。*

图顶部为虚线框出的多模态输入区，从左到右依次为文本框，内写 A person walks forward and does a cartwheel . ，音乐框，内含吉他图标、波形与音符，视频框，内含 5 格楼梯行走胶片。中部浅绿圆角条为 Odoriko 主体，左侧蓝色框为形状条件，内含蓝色男性网格，右侧粉色框为形状估计，内含粉色女性网格，箭头分别表示条件输入、估计输出与向下生成。底部为一排由蓝到粉渐变的连续人体网格，展示行走与侧翻等动作，颜色对应不同体型来源，直观体现谁在动决定了动作形态。

与最近的统一基线 GENMO 相比， Odoriko 保留了统一处理文本、音乐、视频与二维关键点的扩散主干，替换的是体型处理方式，新增性别与 β 的分阶段注入与联合估计分支，而非把体型方差隐式吸收进动作先验。信号侧采用冻结预训练编码器解耦表征学习，文本用 T5-Base 提取词级上下文，音乐用 Jukebox 编码器加 EDGE 变换器捕捉节奏语义，视频用 TRAM 编码器压缩视觉嵌入，二维关键点用 DWPose 提取 18 关节点后经轻量适配器投影，原文未披露采样率、帧率、码率与特征维度具体数值。

以文本 A person walks forward and does a cartwheel . 加男性体型为例，文本经 T5-Base 得到沿时间展开的词标记序列，与加噪动作标记沿时间轴拼接后做全自注意力，音乐、视频与二维关键点特征经重采样对齐到动作帧率后经适配器逐帧相加，保持时序同步。全局侧将各模态帧特征时序平均池化后投影，或直接取 CLIP 句子向量，与去噪时间步嵌入相加后作为全局标记前置，性别标记参与前半跨模态对应， β 标记参与后半运动精修，最终输出去噪动作，原文未披露各阶段张量形状与通道数。

### 形状感知变换器分阶段注入与多模态融合的实现细节

形状与多模态信号的结合位置是 Odoriko 的关键设计，性别决定 SMPL 模板与混合基， β 描述模板内连续变形，两者作用于不同抽象层级，若在同一层一次性注入易混淆语义对应与精细动力，下图展示了前后两半变换器如何分工处理这一层级关系。这种分工既保留跨模态对应的稳定性，又为精细运动调节留出独立容量，是后续注入位置选择的核心依据。

[![原论文 Figure 3：Odoriko Overview. Temporally aligned multimodal inputs are fused with noisy motion tokens, while…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f311438f5c7/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f311438f5c7/figure-3.png)

*论文图 3：形状感知运动变换器架构：两阶段变换器与冻结编码器全局时间嵌入及形状分支的连接（原论文 Figure 3）。*

图中央为纵向堆叠的黄色多模态运动变换器块与蓝色运动中心精修变换器块，顶部为 T5 与含噪动作 \(x_t\) 的投影分支，右侧为冻结特征提取器、任务适配器、时序平均池化、全局特征投影与时间嵌入 \(t\) 的链路，左侧虚线框为形状感知建模，内含男女符号选择开关、性别分类器输出 \(\hat{g}\) 估计与 β 回归器输出 \(\hat{\beta}\) 估计，底部输出去噪动作 \(\hat{x}_0\) ，右下图例区分形状条件模式与形状估计模式两种图标。

SMPL 的层级依赖直接对应注入位置，前半多模态块引入由可学习嵌入查表得到的性别标记，在跨模态语义对应阶段提供稳定的模板级身份先验，后半精修块引入由原始 β 经多层感知器与线性层投影得到的 β 标记，在细化运动学阶段调节生物力学细节。条件模式下给定性别 \(g\) 与 \(\beta\) 构造主体标记注入指定阶段，估计模式下以可学习估计标记替代，输出经轻量分类器与回归器得到 \(\hat{g}\) 与 \(\hat{\beta}\) ，缺标注如 FineDance 则用可学习占位标记以形状无关方式运行，无需改结构。

词级文本标记与动作标记沿时间拼接做全自注意力，音乐、视频与二维关键点特征经适配器投影后逐帧相加，短序列零填充并用掩蔽自注意力忽略填充位，无文本的视频任务则掩掉文本标记。序列级全局向量经池化投影后与去噪时间步嵌入相加并前置为全局标记，贯穿全去噪轨迹锚定语义，前半保留文本标记建立对应，后半移除文本标记降低注意力复杂度，仅用全局标记与形状标记精修动作。

### 数据域直接预测与形状辅助监督的训练推理设置

#### 条件编码与两段主干分工

Odoriko 采用数据域扩散，直接预测干净动作 \(\hat{x}_0\) ，对加噪样本 \(x_t\) 在时间步 \(t\) 上优化均方重建目标，显式保留关节间相关与时序连贯，避免在隐空间破坏几何依赖。人体运动位于强约束流形之上，直接在姿态空间估计干净样本更易维持解剖一致与动力合理性，也使训练目标直接监督信号重建，样本保真度更高。估计模式下增加性别交叉熵与形状系数均方辅助监督，总目标为重建项加 \(\lambda_{\beta}\) 与 \(\lambda_{g}\) 加权，条件模式下两权重为 0 ，估计模式下均为 0.1 ，以平衡运动重建与形态监督。

所有模态除二维关键点外均用冻结预训练提取器，扩散主干聚焦形状条件运动分布学习，可训练部分为多模态运动变换器、运动中心精修变换器、轻量适配器、形状投影、性别分类器与形状回归器。文本编码用 T5-Base 提取词级上下文表示，用 CLIP 获取句级整体语义，音乐波形经 Jukebox 编码器与 EDGE 变换器捕捉节奏结构与高层语义并重采样对齐目标序列，视频经冻结 TRAM 编码器压缩为线性视觉嵌入，二维关键点采用 18 关节点检测并经适配器投影，时序不对齐者经重采样或插值对齐。

#### 形状分阶段注入与推理采样

主干中 T5 词标记与动作标记沿时间轴拼接并做全自注意力，音乐、视频与二维关键点经适配器投影后叠加到对应时刻动作标记以保持时间同步，同时对补零短序列做掩码自注意力，视频任务中文本标记同样被屏蔽。序列级全局特征经时间池化与线性投影得到，文本则直接采用 CLIP 句表示，该向量叠加到去噪时间步嵌入并作为全局标记前置，以锚定长程语义连贯。前半网络联合注意文本、全局与性别标记完成跨模态语义扎根，后半精修网络移除文本标记以降低注意力开销，并注入形状系数标记以调节细粒度生物力学特征，这种分工对应性别定模板、系数调细节的层级关系。

条件推理时将用户指定的性别与形状系数编码为形状标记注入主干引导逆向去噪，估计推理时以可学习估计标记替代显式标记并解码为性别与形状系数，每步同时重建动作并预测形态，最终对全轨迹 \(T\) 步预测做平均以稳定估计，缺失标注时以占位标记做形状无关运行。采样采用高阶预测校正求解器 UniPC ，性能随步数提升并在 25 步附近饱和，同预算下优于 DDIM 。原文未披露优化器、学习率、批量大小、层数、隐藏维度、音频采样率、动作帧率与延迟吞吐，复现需自行补足。

### 三类基准质量多样性与形状一致性新协议的实测表现

评测覆盖文本到动作、音乐到舞蹈与视频到动作 3 类任务，文本用 HumanML3D 的 R-Precision 、 FID 、 MMDist 与 Diversity ， R-Precision 与 Diversity 越高越好， FID 与 MMDist 越低越好，音乐用 FineDance 的 FIDk 、 FIDg 、多样性与 BAS ， FID 越低越好， BAS 与多样性越高越好，视频用 EMDB 与 3DPW 的 PA-MPJPE 、 MPJPE 、 PVE 与加速度误差，均为越低越好。公平性上需注意 Odoriko 在 HumanML3D 评测空间存在表示转换失配，原文称会拉低分数，而 MCM 直接在原生表示上运行，参数量与条件信号也不对等。

#### 文本与音乐基准

HumanML3D 上 Odoriko 以 44M 参数取得 Top-1 为 0.512 ± .002 、 Top-2 为 0.709 ± .003 、 Top-3 为 0.805 ± .002 、 FID 为 0.103 ± .004 、 MMDist 为 2.930±.010 与 Diversity 为 9.672 ± .070 ， FID 为 0.103 ，低于 GENMO 的 0.216 ，体现多模态统一下的质量优势，但 Top-3 R-Precision 仍低于 MoMask 的 0.807 ，且 FID 仍高于 MoMask 的 0.045 ，说明在该表同列可比行中未实现双项最优。 FineDance 上 Odoriko 以形状无关占位运行，取得 FIDk 为 37.73 、 FIDg 为 25.36 、 Divk 为 7.33 、 Divg 为 6.49 与 BAS 为 0.2496 ，在多模态对照中舞蹈质量较好，并超过部分专用音乐舞蹈方法，表明形状感知结构未损害节奏对应。

#### 视频估计与形状一致性

EMDB 上 Odoriko 取得 PA-MPJPE 为 41.1 、 MPJPE 为 70.2 、 PVE 为 82.9 与加速度误差为 7.5 ， 3DPW 上取得 PA-MPJPE 为 41.1 、 MPJPE 为 69.9 、 PVE 为 82.0 与加速度误差为 8.3 ， EMDB 的 PA-MPJPE 低于 GENMO 的 42.5 ，但加速度误差高于 GENMO 的 3.8 与 TRAM 的 4.9 ，属于明确未胜出项。形状反射协议用冻结变换器预测器从根相对轨迹反推性别与 β ， Odoriko 取得性别准确度 92.0 、 β 分箱准确度 71.8 ，两项越高越好， β PVE 为 4.42 与 β 平均绝对误差为 0.279 ，两项越低越好，四项均优于非形状感知对照与 ShapeMove 对照行， AIST++ 上生成舞蹈在三项生物力学指标上保留女性大于男性的倾向，性别分类接近真实数据，3 类基准均未报告人工主观评价。

自动指标难以直观呈现体型如何改变同一指令的动作形态，下图用 3 组同一条件不同体型的并排可视化补足定量结果，左侧为文本跳跃，中间为窄板行走，右侧为动态街舞，可对照跳跃高度、平衡姿态与风格差异理解形状一致性的含义。该对照有助于把前述性别准确率与生物力学倾向落到具体运动现象，避免仅停留在数字层面。

[![原论文 Figure 2：Odoriko visualizations showing shape-dependent motion variations under identical text or music…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f311438f5c7/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0f311438f5c7/figure-2.png)

*论文图 2：同一文本或音乐下不同体型的动作差异：跳跃高度窄板平衡与街舞风格的并排对照（原论文 Figure 2）。*

图中左侧 A person jumps high . 下蓝色高大体型跳跃更高且残影更开，粉色较小体型跳跃较低，中间窄板行走下蓝色与粉色轨迹在灰色平板上的前后分布与下蹲幅度不同，右侧 Dynamic Hip-hop 下蓝色与粉色在灰色条带上的步态与手臂展开幅度各异，3 组均在相同文本或音乐下因体型输入变化产生系统性运动差异。需注意该可视化未附带人工评价分数，所有质量判断仍依赖前述自动指标， Diversity 与 BAS 等未在图中体现，加速度误差等未胜出项也未可视化。

### 去掉体型与关键输入后估计与生成退化了多少

为验证模型真正利用形态而非生成形状无关的合理动作，原文在 EMDB 估计任务上对比真值形状、中性性别、零 β 与估计形状 4 种设置，下表精简呈现该消融的全部四行与四列，指标均为越低越好，可直接观察替换体型带来的退化幅度。该表同时检验估计质量接近真值的程度，为形状感知必要性提供直接证据。

| Method | PA-MPJPE ↓ | EMDB (24) MPJPE ↓ | PVE ↓ | Accel ↓ |
| --- | --- | --- | --- | --- |
| GT shape | 41.1 | 70.0 | 82.8 | 7.5 |
| neutral gender | 42.2 | 76.3 | 89.3 | 7.6 |
| zero-β | 41.4 | 72.7 | 86.0 | 7.6 |
| Estimated | 41.1 | 70.2 | 82.9 | 7.5 |

表中真值形状行取得 PA-MPJPE 为 41.1 、 MPJPE 为 70.0 、 PVE 为 82.8 与加速度误差为 7.5 ，估计形状行取得 41.1 、 70.2 、 82.9 与 7.5 ，两者在四列上基本持平，仅 MPJPE 与 PVE 有 0.2 与 0.1 的微小差距，表明估计形态已接近真值。中性性别行退化至 42.2 、 76.3 、 89.3 与 7.6 ，零 β 行退化至 41.4 、 72.7 、 86.0 与 7.6 ，替换任一体型分量均导致一致退化，其中中性性别的 MPJPE 与 PVE 退化最明显，证实性别模板与连续变形的互补作用。

生成侧原文完整 Table 6（本精简表未列出）报告将真值性别与 β 替换为男性规范体与零向量后， HumanML3D 的 R-Precision 与 FID 均退化，说明去除形态会同时损害真实感与文本对应。采样消融显示去噪步数从 1 到 25 持续提升， 25 步附近饱和， 50 步不再稳定增益，同预算下 UniPC 优于 DDIM ，与估计侧结论共同支撑形状感知与高效采样的必要性。

方差方面主表多给出 ±.002 至 ±.010 量级的重复波动，部分行标注为 N/A ，未给出置信区间与显著性检验，也未报告人工评价规模与失效案例。去除二维关键点在 EMDB 退化较小，在 3DPW 退化较大，原文归因于多人场景的目标区分作用，缺失的消融包括前后两阶段注入位置互换、冻结编码器替换为微调与不同 β 维度表示，这些均限制了归因的完整性。

### 结论成立的前提代价与复现核对清单

#### 表示简化与评测边界

形状一致性结论依赖 SMPL 二元性别加 10 维形状系数的简化表示，性别区分模板与混合基底，形状系数描述基底内连续变形，前期以性别提供模板先验，后期以系数调节细节运动学。 HumanAct12 缺标注时按数据集惯例以男性规范体与零向量填充， FineDance 无标注时以占位标记做形状无关运行，生物力学仅通过 HEA 、 HSA 与 MCD 等代理指标间接反映，未建模肌肉骨骼动力与地面接触物理，窄板平衡等差异仍属运动学层面的近似。

部署层面原文未报告实时系数、首帧延迟、吞吐与显存占用，多步扩散在 25 步附近饱和意味着推理成本显著高于单步前馈估计器。消融显示以规范体替换真实性别与形状系数会降低文本动作真实度与语义匹配，以中性模板与零向量替换估计形态会抬高姿态误差，去除相机中心根方向参数而依赖真值相机轨迹会显著退化，多人、遮挡与野外光照下的稳定性未经系统验证，直接移植需补足延迟与鲁棒性测试。

#### 数据复现与选用建议

复现需区分三件事，数据集方面 HumanML3D 、 FineDance 、 AIST++ 、 EMDB 、 3DPW 与 Human3.6M 均为公开基准，但形状标注完整性不一，其中文本训练直接采用保留真实性别与形状标注的动作捕捉子集并排除无标注子集，视频训练排除保留评测序列。代码方面论文给出项目页链接，但本次未能确认可达，不确认代码与权重是否已公开，系统方面原文未说明是否可直接运行。评测需沿用官方 HumanML3D 转换流程将生成表示转回 SMPL 再评测，否则表示失配会引入额外偏差，附录方面原文未披露补充证明与许可限制。

若任务需要同一模型处理文本、音乐与视频且要求动作体现不同体型， Odoriko 的统一主干与分阶段注入值得优先尝试，条件模式用于文本到动作与音乐到舞蹈生成，估计模式用于视频到动作重建。若仅追求单模态极限质量或低延迟在线估计，专用前馈估计器或单任务生成器可能更合适。如能打开论文项目页，可对照同一文本或音乐下不同体型的跳跃高度与舞蹈风格差异，观察缺失形态变化的方法是否符合预期，再决定是否引入形状条件分支。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、动作帧率、码率与前瞻延迟，仅说明音乐特征重采样对齐动作序列，变换器维度与序列长度等信号规格未给出具体数值
- **训练与评测数据**：文本用 HumanML3D 的 AMASS 子集并保留性别与形状标注， HumanAct12 因缺标注被排除，音乐主用 FineDance 并辅以 AIST++ 提供性别监督，视频用 EMDB 、 3DPW 与 Human3.6M 并排除 EMDB 序列 1 做评测，二维关键点用 DWPose 提取
- **算力与训练耗时**：原文未披露 GPU 型号与数量、训练步数与耗时，仅说明采用冻结预训练编码器与可训练扩散主干，无硬件配置可供复现核对
- **核心超参数与配置**：条件模式下辅助权重为 0 ，估计模式下性别与形状权重均为 0.1 ，采样用 UniPC 求解器并在 25 步附近饱和，优化器、学习率、批量大小、层数与维度等原文未披露
- **推理速度与部署开销**：主体参数量为 44M ，对照 GENMO 为 504M 与 MoMask 为 45M ，采样需多步去噪，实时系数、延迟、吞吐与显存占用原文未披露
- **开源产物与协议状态**：论文摘要给出项目页链接，但本次未能确认可达，不确认代码、权重与数据是否已公开，原文未说明运行说明与许可状态
- **附录与补充材料要点**：原文未披露附录证明、补充消融细节与许可限制，关键转换流程与形状反射协议均在正文描述，未提供失效案例汇总

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.8/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 4.9/10 | 工程/实践 4.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3176`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3176) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/216.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以形状感知运动变换器分阶段注入性别模板与连续β token实现形态与语义解耦且设计完整。

- 核心优势：在HumanML3D、FineDance与EMDB多公开基准上超越统一基线GENMO并附直接形状消融支撑。

- 核心优势：提出性别与β反射四项指标及生物力学验证，生成动作保留女性大于男性的真实运动学方向。

- 主要短板：EMDB加速度误差7.5显著差于GVHMR的3.6，且3DPW上PA-MPJPE为41.1差于GENMO的34.6存在平滑与泛化代价。

- 主要短板：未披露优化器学习率批量大小训练步数与硬件时长等关键训练配置，复现步骤存在缺口。

- 主要短板：全序列离线去噪且未声明流式因果约束，未提供RTF延迟与硬件实测，部署价值仅停留于口头。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
