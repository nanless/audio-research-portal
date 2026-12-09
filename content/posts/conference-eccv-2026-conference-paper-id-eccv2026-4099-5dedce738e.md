---
title: "Making Avatars Interact: Towards Text-Driven Human-Object Interaction for Controllable Talking Avatars"
date: 2026-12-07
draft: false
description: "针对说话人偶难以在原场景中按文本与指定物体稳定交互的问题，InteractAvatar 以感知规划与视频合成双流并行协同规划骨骼与框轨迹并合成视频，在 GroundInter 上取得约 180% 与 111% 的交互质量提升，主要代价是仅限单人场景并依赖三阶段训练与联合生成。"
tags: ["扩散模型", "流匹配", "音视频", "语音驱动人像视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "文本驱动的说话人偶如何在原场景中稳定交互"
paper_digest_original_title: "Making Avatars Interact: Towards Text-Driven Human-Object Interaction for Controllable Talking Avatars"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4099"
paper_digest_workbench_source_sha256: "92c8cfdc4d502970407cadf75b49f5743523f1dba9b57404869d95ab8b893577"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4099"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4488.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对说话人偶难以在原场景中按文本与指定物体稳定交互的问题，InteractAvatar 以感知规划与视频合成双流并行协同规划骨骼与框轨迹并合成视频，在 GroundInter 上取得约 180% 与 111% 的交互质量提升，主要代价是仅限单人场景并依赖三阶段训练与联合生成。"
paper_digest_reader_sections: [{"heading":"说话人偶按文本在原场景中交互为何困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双流解耦如何实现规划与合成的并行协同","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"感知交互模块如何生成场景感知的运动规划","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频注入与三阶段课程如何避免强弱条件冲突","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"接地交互基准显示的可控性收益与保真代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"感知训练与逐层残差注入各自带来多大增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单人假设边界与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua University","Tencent Hunyuan"],"name":"youliang zhang"},{"affiliations":["Tencent Hunyuan"],"name":"zhengguang zhou"},{"affiliations":["Tencent Hunyuan"],"name":"Zhentao Yu"},{"affiliations":["Tencent Hunyuan"],"name":"Ziyao Huang"},{"affiliations":["Shanghai Jiao Tong University","Tencent Hunyuan"],"name":"Teng Hu"},{"affiliations":["University of Science and Technology of China","Tencent Hunyuan"],"name":"Sen Liang"},{"affiliations":["Nanjing University","Tencent Hunyuan"],"name":"Guozhen Zhang"},{"affiliations":["Renmin University of China","Tencent Hunyuan"],"name":"Ziqiao Peng"},{"affiliations":["Tencent Hunyuan"],"name":"Shunkai Li"},{"affiliations":["Tencent Hunyuan"],"name":"Yi Chen"},{"affiliations":["Tencent Hunyuan"],"name":"Zixiang Zhou"},{"affiliations":["Tencent Hunyuan"],"name":"Yuan Zhou"},{"affiliations":["Tencent Hunyuan"],"name":"Qinglin Lu"},{"affiliations":["Tsinghua University"],"name":"Xiu Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"a6ba3d4ce6e0860c9b3fd04ce62984e275dddd35e69cb7bc41950166d79115f8","url":"/audio-research-portal/client/papers/2026-12-07/conference-5dedce738e4f683c6a3e0d22/citation.bib"},"citation.json":{"sha256":"5e33544d2a33e678644787fe4ed3118da7e8a7d4866512e9ae4561a2457b33ac","url":"/audio-research-portal/client/papers/2026-12-07/conference-5dedce738e4f683c6a3e0d22/citation.json"},"citation.ris":{"sha256":"7d6dff337d77575c0e2e52a76249b8d8ede301d3277f92a8b1aa7c70dc48b8c0","url":"/audio-research-portal/client/papers/2026-12-07/conference-5dedce738e4f683c6a3e0d22/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3022e89d2579df9c0930c88a46b3c5fe05bbfca1d6cc3477fee7cdf050016a5e","url":"/audio-research-portal/client/papers/2026-12-07/conference-5dedce738e4f683c6a3e0d22/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4099"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4099"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4488.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f9010fc35f010d40bf06262f88e954709afee92125563f490a9f2f98cbccb71e"
paper_digest_api_reader_plan_sha256: "12469b1ed89f51c87cec6c6778a452107e7f13b5ecee0f0679b7419c5538c979"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9befd53d79e83910196411bf488048b651a9f1d2f6c61162b11fde9c43434357"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a86eebf7d39a002206bfd8235a96918c4cdbb339d733c5397d657d00e1d6997c"
paper_digest_api_reader_author_count: 14
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9350dd979cb33b2e7fc73dfcf842d2fe0cb16b30251abe8392cc2c4be696c305"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "45f870259e1e26cf3db5d8cad3876f4addf1cf22765d1f88e3e78a0d61ede230"
paper_digest_publication_view_derivation_sha256: "056b9bb722716227d4855cbacbd8634cf353f1b7aba23ace55f28e17cb6d4c9e"
paper_digest_publication_view_article_sha256: "a4723e295c8f48eb010420ffbca56b1710fe2b15ecc4d3b212e33d7285c0c17a"
---

# 📄 文本驱动的说话人偶如何在原场景中稳定交互

> 英文题目：*Making Avatars Interact: Towards Text-Driven Human-Object Interaction for Controllable Talking Avatars*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4099`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4099) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4488.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- youliang zhang：Tsinghua University；Tencent Hunyuan
- zhengguang zhou：Tencent Hunyuan
- Zhentao Yu：Tencent Hunyuan
- Ziyao Huang：Tencent Hunyuan
- Teng Hu：Shanghai Jiao Tong University；Tencent Hunyuan
- Sen Liang：University of Science and Technology of China；Tencent Hunyuan
- Guozhen Zhang：Nanjing University；Tencent Hunyuan
- Ziqiao Peng：Renmin University of China；Tencent Hunyuan
- Shunkai Li：Tencent Hunyuan
- Yi Chen：Tencent Hunyuan
- Zixiang Zhou：Tencent Hunyuan
- Yuan Zhou：Tencent Hunyuan
- Qinglin Lu：Tencent Hunyuan
- Xiu Li：Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 本文研究面向说话数字人的接地人-物交互视频生成，输入为 1 张参考图像、1 段结构化交互文本与 1 段语音音频，输出为保持初始场景完整并完成指定物体交互且口唇同步的全身说话人视频。现有音频驱动路线直接学习声学特征到像素的映射，缺乏对物体形态与环境布局的显式建模，只能生成以面部为主的低动态动作，难以执行拿起、放置与接触式交互。姿态驱动路线依赖预先给定的骨骼序列，获取成本高且常与参考图像场景错位，也未建模物体形变，主体一致性路线则借用参考主体外观生成全新场景，不保留原场景世界。由此形成两重困难，场景-动作接地要求从图像中定位文本所指物体并规划时空合理的交互，稀疏文本控制则引发可控性与视觉质量难以兼得的权衡。

**核心思路与方法架构：** 与最接近的单流音频或姿态驱动基线相比，本文增量在于将感知规划与视频合成解耦为同构双流并行共生，保留 Diffusion Transformer 主干而新增层间运动到视频对齐器实现结构引导。感知交互模块将参考图像以前置环境帧方式放在虚拟时刻 -1，并用重映射旋转位置编码避免干扰运动序列时序，文本编码器输出与 ACTION 或 HOI 任务嵌入拼接后经交叉注意力控制生成纯动作或人-物交互运动，运动被定义为骨骼关键点与物体框轨迹渲染成的 RGB 序列。音频交互感知生成模块用 Wav2Vec 提取当前帧前后语境窗内的语音特征并经交叉注意力注入，训练早期以人脸掩膜将音频影响约束在面部以稳定口唇同步学习。运动到视频对齐器取感知流每层输出残差，经双线性插值上采样到视频特征尺寸并经零初始化线性层逐层加到生成流对应块输入，使视频在生成全程跟随演进中的结构运动而不出现骨骼线重影。三阶段课程先独立预训练感知流的检测、续写与无先验混合生成能力，再让生成流先学较弱的音频条件后学较强运动结构约束，最后联合微调以支持文本、音频与运动的任意组合输入。

**关键实验与核心代价：** 在包含 400 张图像与 600 个测试用例的 GroundInter 基准上，50 个真实场景子集的对比显示 Ours 的 VLM-QA 为 28.49，高于 Wan-S2V 的 24.97，HQ 为 0.910，高于 Wan-S2V 的 0.851，OQ 为 0.135，高于 Wan-S2V 的 0.115，Syncconf 为 5.51，高于 Wan-S2V 的 5.36。原文另称音频驱动变体 TA2V 在交互指标上相对 Wan-S2V 取得约 180% 的 HQ 提升与约 111% 的 OQ 提升，同时 DINO 主体与参考一致性保持可比，口唇同步在人-物交互场景下亦优于全部音频驱动基线。消融显示环境感知训练中加入检测数据与检测加续写数据后 VLM-QA 从 26.36 升至 28.89，HQ 从 0.826 升至 0.925，联合生成显著优于冻结感知流的级联管线与无感知流的文本图像音频直接生成，且先音频后音频加运动的训练显著优于一开始就联合训练。代价方面感知流将运动短边约束为 256 像素以降低开销但仍增加参数量，联合微调与推理时延的完整对照置于补充材料，原文未披露 RTF 或端侧实测吞吐，人工评测仅为 20 名参与者在 50 组样本上的二选一偏好而无 MOS 均值与置信区间，神经代理指标与人工听测的一致性未做量化。

**适用边界与深读导览：** 结论成立前提为单人场景与参考图像中目标物体可见可定位，作者明确承认尚未处理多人参与的人-物交互，也未覆盖强遮挡、快速大位移或长时复杂多步交互的失效分析。评测以 jimeng4.0 生成图为主，仅 50 例真实场景验证泛化，图 1 以左 5 组日常物体交互加右 2 组动作与说话共 7 组实例展示形态，正文未提供可试听的音频演示页。需深究流匹配目标与残差注入公式可查阅下文方法概述和架构对式 1 至式 7 的逐式解读，需核对交互质量与对齐权衡可查阅下文实验结果对真实场景表与运动表示消融表的对照。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 说话人偶按文本在原场景中交互为何困难

说话人偶生成已从头肩特写推进到半身与全身，早期工作聚焦口唇同步与表情，但实用数字人需要在原场景中走动、拿取与展示物体。现有音频驱动方法能让人物随语音张嘴，姿态驱动方法能复刻给定骨骼，主语一致方法能借用外观生成新视频，三者都未要求在给定参考图的原世界中按文本完成与指定物体的稳定接触。当场景出现多个候选物体，模型既要理解空间布局，又要保持首帧场景完整，难度明显上升。

本文把目标定义为接地式人机交互，包含 4 个可检验特征。第一，环境感知，模型需解析参考图中的物体位置与可交互关系。第二，首帧一致，生成视频须延续参考图的场景而非另起新场景。第三，文本引导，用户只给高层指令，无须提供逐帧骨骼或轨迹。第四，场景锚定交互，文本提到的物体必须在原图中定位，并在生成中产生合理接触，而不仅是画面中出现物体。

3 条主流路线各有具体瓶颈。音频驱动路线从声学特征直映射到像素，缺少对物体与环境的显式建模，只能生成低动态的简单动作。姿态驱动路线把规划负担交给用户，骨骼序列获取成本高，且常与参考图错位。主语一致路线擅长保持人物外观并按文本生成新场景，但不保留参考图定义的世界，难以实现从非交互到交互的平滑过渡。上述局限共同指向两个核心困难，一是场景动作锚定，二是控制与质量两难，稀疏文本控制下保真与听指令难以兼得。

为一次看清输入与输出的对应关系，建议先浏览下面 7 组示例的版式，再回读定义中的 4 个特征。左侧大框与右侧两框的红色 Ref 标记了每组的起始参考图，顶部彩色文本为指令，底部标注区分了交互与说话任务。阅读时注意动作词、物体词与位置词的颜色区分，以及手部与物体接触帧的变化，这有助于理解后文的锚定要求。

[![原论文 Figure 1：Input text, audio, and reference image, our method can generate human videos that can talk, act,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3f03aca6d807/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3f03aca6d807/figure-1.png)

*论文图 1：七组生成示例总览：左侧五组场景锚定交互与右侧动作和说话展示（原论文 Figure 1）。*

像素中可辨认 7 组，每组均以红色 Ref 起始。左侧大框包含 5 组，眼镜组要求双手触镜再取至胸前，手提包组要求弯腰将包放至地面，苹果组要求拿起桌上苹果展示，杯子组要求拿杯饮水，篮球组要求双手举球过头。右侧上框为纯动作，先握拳再比剪刀手，右侧下框为说话展示，将苹果降至胸前并配底部台词是否想咬一口。这种排布把场景锚定与控制质量两难具象化，后续方法需同时解释如何定位物体与如何稳定合成接触。

### 双流解耦如何实现规划与合成的并行协同

与最近的音频驱动全身动画相比，InteractAvatar 的实质增量是把感知规划与视频合成解耦为两个同构分支。感知交互模块负责看懂参考图并规划骨骼与框轨迹，音频交互感知生成模块负责渲染高保真视频并实现口唇同步，两者经运动到视频对齐器逐层协同，而非先生成显式骨骼视频再驱动的串行流程。这种对称解耦保留了文本、音频与运动的灵活组合能力，单个模型可切换多种推理模式。

以 1 秒输入为例，参考图 \(I_{ref}\) 与文本经 T5 得到文本特征，语音经 Wav2Vec 得到音频特征，视频与运动经同一 VAE 编码为隐变量。运动被定义为渲染后的人体骨骼关键点序列与物体框轨迹的彩色图像序列，短边约束为 256 像素以保留结构并降低开销，视频短边为 704 像素。感知分支输出的逐层运动残差经上采样与零初始化线性层注入生成分支，实现结构与外观的并行共生，而非信息瓶颈式的显式传递。

为理解双流如何分工与汇合，建议按从左到右的顺序阅读下面框架图。先看左侧特征提取如何区分视频与运动编码，再看中间上下两路的块结构与注入符号，最后看右侧两阶段预训练与联合微调的任务划分，重点关注对齐器箭头的层级对应关系。阅读时忽略顶部版式文字，将注意力放在框图内部的模块名与箭头方向上。

[![原论文 Figure 2：Overview of our dual-stream InteractAvatar framework and multimodal conditioned training strategy.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/19f68567f13b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/19f68567f13b/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 2（完整原页；图注未完整抽取，以原页为准）。

*论文图 2：双流框架总览：特征提取，音频交互生成与感知交互并行经对齐器汇合及训练策略（原论文 Figure 2）。*

图中左侧为特征提取，参考图、视频、参考运动与运动经 VAE 得到隐变量，音频经 Wav2Vec 得到音频特征，文本经 T5 得到文本特征。中间下路为感知交互模块，上路为音频交互感知生成模块，每层经运动到视频对齐器以上加符号汇合，右侧上面为第一阶段两路独立预训练与第二阶段联合微调示意，下面为感知预训练的检测、生成与延续 3 种模式。顶部出现的标题抑制行与页码为论文版式附带，并非架构内容，底部图注在像素中仅保留上半行，完整含义以原文所述双流框架与多模态条件训练策略为准。

2 分支在统一的流匹配范式下训练，模型预测向量场以去噪隐变量。感知分支侧重高层结构，生成分支侧重纹理与同步，层级残差使视频每一步都与演进中的结构保持锁步。这种设计既避免强结构条件过早压制弱音频信号，也避免单分支同时承担场景理解与高清渲染的负担，为后文三阶段课程奠定基础。

### 感知交互模块如何生成场景感知的运动规划

感知交互模块把交互运动定义为一种彩色图像序列，而非二维坐标数组。序列包含人体骨骼关键点随时间的变化与物体框轨迹，帧数为 N，短边取 256 像素。这种选择刻意复用视频基础模型的语义先验，使模型能直接看到场景与形状变化，而坐标表示与像素存在模态鸿沟，且对初始物体位置敏感，常需人工初始化。

为区分纯动作与人机交互两类任务，模型将任务类型嵌入与文本嵌入拼接，形成统一条件向量送入交叉注意力。参考图在时间上拼接到运动首帧之前，作为环境帧提供全局引导。为避免位置编码冲突，参考图像块的三维位置由原先的行列索引重映射为虚拟时间步负一，保留空间行列偏移，使其条件化全序列而不破坏运动帧的时间连续性。

环境感知训练在两种模式间动态切换。条件延续模式给定参考图、首帧运动与文本，要求生成后续运动。感知即生成模式遮蔽首帧运动，仅凭参考图与文本预测全序列，并随机截断目标长度为 1，将任务退化为纯场景文本定位，迫使模型在无运动先验时仍能找到目标物体。该检测式任务与生成任务共用同一套流匹配目标，损失仅约束首帧，避免异构损失与超参带来的不稳定，实现解析结构与生成时序的参数共享。

彩色运动表示的实际好处是上下文感知与数据效率。坐标基线无法感知首帧环境，泛化弱，且需级联生成再渲染，难以捕捉物体形变。联合生成允许更丰富的信息流动，感知分支的特征残差直接参与渲染，而非仅输出显式骨骼。这种设计使文本到运动的对齐更准，也为音频分支保留了学习空间，相关对比在消融中进一步量化。

### 音频注入与三阶段课程如何避免强弱条件冲突

音频注入采用预训练语音编码器提取上下文窗口特征。对第 i 个视频帧，模型取中心样本前后各半窗宽度的原始音频，经编码与聚合得到该帧音频特征，再经交叉注意力注入生成分支。为加速早期音频能力学习，训练初期引入空间人脸掩码 \(M_{face}\)，对音频注入输出按元素加权，将影响集中于面部区域，后期训练与推理不再使用该掩码，以避免过度约束表情与动态。

运动到视频对齐器利用 2 分支同构带来的特征对齐，采用逐层残差注入。对第 l 层感知特征取输出差作为残差，首层直接取输出，经双线性插值上采样至视频特征空间，再经零初始化线性层投影后加到生成分支输入。零初始化保证训练初期运动引导从零开始渐进增强，减少损失波动，并防止骨骼线条的重影泄漏到生成视频中。仅注入末层特征的全局方式效果接近级联，证明自适应逐层引导的必要性。

为兼顾生成与驱动，模型以 4:1 的数据比例共训联合生成与外部驱动。外部驱动时给定干净骨骼或轨迹信号送入感知分支，并将扩散时间步置零，使其退化为特征编码器，提取的层级残差同样注入生成分支。由此单个模型支持多种推理组合，纯音频驱动、音频加运动驱动、自生成运动驱动以及文本音频加自生成运动驱动，无须为每种输入单独训练。

三阶段课程先独立预训练感知分支，再预训练生成分支的音频能力，最后联合微调。感知分支训练 30,000 步，生成分支训练 5,000 步，联合微调 4,000 步，学习率由 1e-5 降至 2e-6。感知预训练混合检测、延续与混合生成任务，生成预训练先学音频后加运动，因音频是经交叉注意力的弱局部异构信号，运动是经残差注入的强全局同构约束，后者先出现会压制前者。联合微调原文报告 30% 样本保留音频条件，15% 采用真实运动驱动，60% 为联合生成，三项合计为 105%，原文如此报告，存在字面算术出入，原文未解释，可能含重叠采样口径，复现时应以代码逻辑为准。

### 接地交互基准显示的可控性收益与保真代价

#### 基准构成与公平性前提

GroundInter 基准包含 400 张合成图像，覆盖 100 种常见物体，每图含 1-3 个物体，每图配 1-3 段动作描述与对白音频，共 600 个测试用例，另提供物体分割掩码、检测结果与姿态关键点。交互质量以五项指标衡量，视觉问答在物体、人物与交互 3 类共 30 个问题上打 0 或 1 分，语义一致性比较原文提示与生成视频描述的相似度，手部质量为动态分与清晰度的乘积，物体质量为动态分与检测一致性的乘积，像素级交互检验检测框与关键点的接触。另辅以人物外观一致性、参考图一致性、同步置信度、文本视频对齐、时间一致性与动态程度，训练数据为 3 个开源数据集，评测时本方法各变体共用单个模型切换推理模式。

#### 跨方法趋势与代价

主对比显示音频驱动方法在参考一致性上占优，但手部与物体质量及动态程度偏低，因其聚焦面部而回避交互，本方法纯音频驱动变体在交互指标上领先强基线约 180% 与 111%，同时保持可比的人物与场景一致性，并在交互场景的口唇同步上反超全部音频驱动方法。姿态驱动方法即使输入本方法感知分支生成的高质量运动，仍因不建模物体形态而在物体质量上落后明显，且缺乏说话能力。主语一致方法生成全新场景而非延续原场景，参考一致性偏低，交互多为刻板动作，难以完成从非交互到交互的平滑过渡。

为直观比较可控性与保真度的权衡，建议逐列阅读下面 4 组指令的定性对比。第一列为拿起桌上苹果展示，第二列为单手拿茶杯，第三列为将刀从苹果上取下放桌，第四列为举相机拍照，每列顶部为参考图与彩色指令，每行对应一种方法，重点观察手物接触与物体完整性。

[![原论文 Figure 3：Qualitative comparison with SOTA methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc56fea14732/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc56fea14732/figure-3.png)

> **图片来源：** 原论文 PDF 第 12 页 Figure 3（出版显示裁切）。

*论文图 3：四组指令下多种方法与本方法的定性对比，绿色框标出本方法关键交互帧（原论文 Figure 3）。*

像素中从上到下依次为参考与指令行，以及姿态驱动、视频编辑、音频驱动、主语一致、两种音频人偶与本方法共八行，每组 3 帧展示动作过程。本方法位于最后一行，4 组均以绿色框标出关键帧，苹果组弯腰拾取并举起展示，茶杯组持杯至嘴边，刀具组手持刀具分离苹果，相机组将相机举至眼前。相比之下，视频编辑方法伪影重，音频驱动方法多静止于面部，主语一致方法背景已换新场景，姿态驱动方法虽有动作但物体易变形，差异与主表趋势一致。

另设 50 个真实场景用例验证泛化，趋势与合成基准一致。用户研究招募 20 名参与者，每种方法各 50 个生成样本，两两对比选择更优者，覆盖交互质量、文本对齐、视频质量、外观保持与音频同步 5 个维度，原文将结果汇总于用户研究报告图中。需注意原文未报告方差与置信区间，人工偏好选择与同步置信度不能等同于神经代理分数，缺失的失效案例分析与多值单元格细节应回查原文补充材料。

### 感知训练与逐层残差注入各自带来多大增益

#### 感知训练的增益来源

环境感知消融比较参考图前置与后置、是否修正位置编码、是否加入检测数据与检测加延续数据。前置优于后置，因参考图与运动帧结构相似，但需修正位置编码以免参考图过度影响生成帧。检测数据对建立环境感知至关重要，检测加延续数据则在感知与生成间起桥梁作用，两者叠加时视觉问答、手部与物体质量及像素交互均提升，完整组合取得最优。

感知模块注入方式消融显示，无感知模块的文本图像音频驱动变体文本对齐与交互质量较差，加剧控制与质量两难。冻结感知模块的级联流程形成信息瓶颈，显式运动条件难以刻画物体形状变化，手部真实感下降。联合生成明显优于级联，仅注入末层特征的全局方式与级联接近，逐层相加已改善，而逐层残差加零初始化线性层的本方法最优，动态程度与一致性兼得。

为理解感知规划的实际作用，建议对比阅读下面两组消融可视化。左侧为举球过头顶，右侧为拿起手机查看，每组从上到下分别为级联姿态驱动、无感知模块与本方法，每行 4 帧，注意手臂幅度、球体形状与手机使用方式的语义差异。

[![原论文 Figure 4：Visualization of the PIM effect.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f3e16f493a0a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/f3e16f493a0a/figure-4.png)

> **图片来源：** 原论文 PDF 第 13 页 Figure 4（出版显示裁切）。

*论文图 4：感知模块消融可视化：级联驱动，无感知模块与本方法在篮球和手机任务上的差异（原论文 Figure 4）。*

像素左侧四列中，级联行将球举过头顶但形态欠稳，无感知模块行多停留于胸前抱球，本方法行双手将球稳定举过头顶。右侧四列中，级联行伸手动作大但目标不明，无感知模块行将手机贴耳如接听电话，本方法行双手持机低头查看，与拿起手机查看的指令一致。两组共同说明，冻结级联易致物体变形，无感知模块易误解语义，而联合生成的逐层引导兼顾文本对齐与手物合理性，参数增加主要集中于低分辨率运动分支，计算开销有限。

#### 架构与训练顺序的选择

单分支拼接视频与运动的尝试效果不佳，按序列拼接存在颜色一致性问题，按通道拼接伪影更多，且缺乏显式场景感知，音频同步与动态均弱于双流。二维坐标表示因与像素模态鸿沟大，需人工初始化且泛化弱，级联渲染亦不及联合生成。多模态顺序上，先音频后联合的方式明显优于从头联合或先运动后联合，因弱音频信号需专用预训练阶段，否则被强运动信号遮蔽，训练中加入无音频的文本图像到视频数据可作正则，防止过拟合简单音频模式。

### 单人假设边界与复现核对清单

当前工作的明确局限是仅处理单人场景，未设计多人参与的人机交互，多物体遮挡与协作动作超出验证范围。主基准图像由生成模型合成，虽覆盖 100 种物体与 1-3 个物体的组合，真实场景仅补充 50 个用例，长时交互、快速运动与精细手指接触的稳定性仍需更多测试。超出该分布的泛化结论应谨慎对待。

复现核对需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。按本次核验，作者资源无可用绑定，不得声称代码、模型或数据已公开。已披露可复现要素包括 2 分支均以 wan2.2-5B 初始化，感知分支训练 30,000 步，生成分支训练 5,000 步，联合微调 4,000 步，学习率由 1e-5 降至 2e-6，运动短边 256 像素，视频短边 704 像素，运动下采样率 2.75，联合与驱动数据比为 4:1。优化器、硬件型号与数量、随机种子与完整数据配比原文未披露，训练数据处理与基准构建细节指向补充材料。

工程选型上，若只需说话与简单动作，纯音频驱动已能保持一致性，若需稳定交互，应启用自生成运动的联合模式，若有精确骨骼或轨迹，则切换外部驱动模式。训练顺序建议先稳住音频同步再引入运动约束，推理时优先联合生成而非冻结级联，以保留物体形态与手部质量。试看应以原文示例与补充视频为准，重点核对手物接触帧与口型同步，不以单帧美观代替过程合理性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、帧率与步长、码率与通道数；已披露运动短边 256 像素，视频短边 704 像素，运动与视频共用同一 VAE 且运动下采样率 2.75，训练片段为 3-10 秒骨骼与轨迹及 3-6 秒视频，推理延迟、实时率与显存原文未披露
- **训练与评测数据**：论文提及训练使用 SpeakerVid-5M、OpenHumanVid 与 HOIGen-1M，经 Gemini-2.5 Pro 生成动作描述、DWPose 提取骨骼、检测器提取物体框；评测用 GroundInter 基准含 400 张合成图像、100 种常见物体、每图 1-3 个物体与 1-3 段描述及 CosyVoice 合成对白音频，共 600 个测试用例，另有 50 个真实场景用例及分割掩码与关键点标注
- **算力与训练耗时**：原文未披露 GPU 型号与数量及训练耗时与吞吐；已披露感知分支训练 30,000 步，生成分支训练 5,000 步，联合微调 4,000 步，两分支均以 wan2.2-5B 初始化
- **核心超参数与配置**：预训练学习率 1e-5，联合微调学习率 2e-6；联合生成与外部驱动数据比 4:1，联合阶段原文报告 30% 音频条件、15% 真实运动驱动与 60% 联合生成；文本编码为 T5，音频编码为 Wav2Vec，对齐器采用双线性上采样与零初始化线性层，人脸掩码仅用于早期音频预训练
- **推理速度与部署开销**：原文未披露实时率、首帧延迟、吞吐与显存占用；已披露 256 像素短边运动分支计算开销低，单个模型支持纯音频、自生成运动及外部驱动等多种推理组合，推理时间对比指向补充材料
- **开源产物与协议状态**：原文未披露作者代码、权重、数据或演示链接的可达状态，不得声称已公开；论文提及的数据集与基准名称仅为论文陈述，评测基准构建与补充结果指向补充材料
- **附录与补充材料要点**：原文指向补充材料覆盖训练数据处理流程、评测基准构建协议、其余基线定性结果、推理时间对比与补充消融；附录无额外证明，许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 5.5/10 | 影响力 6.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4099`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4099) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4488.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同构双流并行共生经层间残差上采样与零初始化线性层逐层注入，实现运动规划与视频合成协同演进。

- 核心优势：在真实场景50例与完整PIM消融链上VLM-QA交互与Syncconf同步指标全面领先Wan-S2V等强基线。

- 主要短板：仅报告Syncconf与20人50样本二选一偏好，无MOS均值置信区间与盲测协议，主客观一致性未量化。

- 主要短板：联合微调30%音频加15%运动加60%联合生成合计超100%且未解释互斥重叠，存在字面算术出入。

- 主要短板：原文未披露RTF或端侧实测吞吐，推理时延对照置于补充材料，工程部署证据缺失。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
