---
title: "JAM-Flow: Joint Audio-Motion Synthesis with Flow Matching"
date: 2026-11-29
draft: false
description: "针对说话人头与语音长期分开建模导致的同步缺失，JAM-Flow 以一半联合注意力加旋转位置对齐与非对称遮罩连接 F5-TTS 与 LivePortrait 口部子空间并以修复式流匹配联合训练，在配音说话人相似度取得 0.410 最高值的同时以词错误率与同步客观分让位于专用模型。"
tags: ["流匹配", "多模态学习", "语音配音", "语音驱动人像视频生成", "文本到语音"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音与唇动如何在同一流匹配模型中联合生成与相互调节"
paper_digest_original_title: "JAM-Flow: Joint Audio-Motion Synthesis with Flow Matching"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5470"
paper_digest_workbench_source_sha256: "25558f99243b9c521cc142aded60ee62c3e99e069ddf095db24b24894d9aff47"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/5470"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10841.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对说话人头与语音长期分开建模导致的同步缺失，JAM-Flow 以一半联合注意力加旋转位置对齐与非对称遮罩连接 F5-TTS 与 LivePortrait 口部子空间并以修复式流匹配联合训练，在配音说话人相似度取得 0.410 最高值的同时以词错误率与同步客观分让位于专用模型。"
paper_digest_reader_sections: [{"heading":"口型与语音为何长期分开建模及联合任务的输入输出定义","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"灵活输入到完整输出的双流总体与解码器分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"口部低维子空间与双分支非对称注意力融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"修复式流匹配目标与两阶段冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"配音与人头及语音三任务的数量对比与公平性前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"联合层数与遮罩及音频分支微调的取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"数据噪声与部署边界及复现核对与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Yonsei University, Seoul, Republic of Korea","TheFamiliarLab, Toronto, Canada"],"name":"Mingi Kwon"},{"affiliations":["Seoul National University, Seoul, Republic of Korea"],"name":"Joonghyuk Shin"},{"affiliations":["Yonsei University, Seoul, Republic of Korea","TheFamiliarLab, Toronto, Canada"],"name":"Jaeseok Jeong"},{"affiliations":["Seoul National University, Seoul, Republic of Korea"],"name":"Jaesik Park"},{"affiliations":["Yonsei University, Seoul, Republic of Korea"],"name":"Youngjung Uh"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"d9fe795e935bb6170f404d0de93d68297203b3e482057730bc95fb790f49c0ff","url":"/audio-research-portal/client/papers/2026-11-29/conference-527af0e11e7ea6b547f240c2/citation.bib"},"citation.json":{"sha256":"2597f5c62838fe414be56fecd7b67ae4d3bf7d9608f6b89a7fc0ea8136944e96","url":"/audio-research-portal/client/papers/2026-11-29/conference-527af0e11e7ea6b547f240c2/citation.json"},"citation.ris":{"sha256":"41a559a35ddd64cbd7bbe0fb6c88e51e3340913033439e95cd13ce1a8c926201","url":"/audio-research-portal/client/papers/2026-11-29/conference-527af0e11e7ea6b547f240c2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f76ded11e40c41b8440e93d566f89a055cdb0258e3d18712e1aadfa4793f73a4","url":"/audio-research-portal/client/papers/2026-11-29/conference-527af0e11e7ea6b547f240c2/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-5470"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/5470"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10841.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "da0ee5459c1a2f46f0a84594fbb363944cff9fb7ff9a67637467520c704848c7"
paper_digest_api_reader_plan_sha256: "5d9025fc76d49b4702389b9b0f89b5b733dd5065b81b00f5d7dcf1fc6663fc0c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ae58fe1d565fdf563bc868bb577452c52b46e4f2296929bb45164abd460abd26"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "42e4f91e06f48e0b496aa2180eb7ca41b5ceee2320eb2475f2822323d6a1862b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "40d19c83e2d2c0f558b034e9e349323c79da5125cc6e00b4cf8f3b894a643482"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "306cd4a5f33a6ab192ba2e708c2189b3c5eea55d8f37e45ca020b76e911df410"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.dubbing","label":"语音配音"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "b8b76fe5920fc704d4577b8c09991e574ebabba79e3827255929dd7b61cd647b"
paper_digest_publication_view_derivation_sha256: "183963f4ce3f0cad95df5f43a14a02c428996df6445b08fc55c32acad22d8b9c"
paper_digest_publication_view_article_sha256: "f8858f15bed503b15ada63f0b4ba49caf4e78e52d115d907e0b25f10096198cb"
---

# 📄 语音与唇动如何在同一流匹配模型中联合生成与相互调节

> 英文题目：*JAM-Flow: Joint Audio-Motion Synthesis with Flow Matching*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5470`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5470) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10841.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音配音](/audio-research-portal/papers/?concept=task.dubbing)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Mingi Kwon：Yonsei University, Seoul, Republic of Korea；TheFamiliarLab, Toronto, Canada
- Joonghyuk Shin：Seoul National University, Seoul, Republic of Korea
- Jaeseok Jeong：Yonsei University, Seoul, Republic of Korea；TheFamiliarLab, Toronto, Canada
- Jaesik Park：Seoul National University, Seoul, Republic of Korea
- Youngjung Uh：Yonsei University, Seoul, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 谈话头生成通常以音频为单向条件驱动静态肖像，而文本到语音合成则对面部动态不可见，两者在自然对话中本应耦合的口唇开合、面颊运动与语音被割裂建模。现有大规模音视频扩散变换器多沿单向音频到视觉建模，难以在同一模型内处理文本、参考音频与参考运动在全缺失、部分缺失或完整条件下的双向互条件。另一瓶颈是效率，扩散类谈话头方法常需数分钟生成数十秒视频，难以满足接近实时的交互需求。上述割裂使自动配音难以同时兼顾语义正确、音色一致与唇音同步。

**核心思路与方法架构：** 与最接近的单模态基线相比，实质增量是将预训练 F5-TTS 音频分支与基于 LivePortrait 隐式关键点的运动分支经一半层数的联合注意力耦合，并在绘制式流匹配目标下联合微调，保留各模态专用表示的同时学习跨模态依赖。沿单条样本看，文本与可选参考音频、参考运动进入联合多模态扩散变换器，其中 Motion-DiT 仅生成 4 个口部关键点的表情形变，维度为 Tframe × 4 × 3，Audio-DiT 生成梅尔谱序列，在 25 fps 下 1 秒对应 25 帧运动形变，两流经联合注意力交换中间特征后再分别由 LivePortrait 解码器与 Vocos 解码器重建像素视频与波形。时间对齐通过缩放旋转位置编码实现，使相同时刻的不同长度序列共享可比角度位置，非对称局部掩码让运动侧聚焦邻帧而音频侧保持全局自注意力。训练分两阶段，先单模态预训练再联合训练，第二阶段不再使用 wav2vec2 特征，Audio-DiT 允许微调以实现双向共适应，推理支持离线条件下的灵活缺失输入生成。

**关键实验与核心代价：** 在 HDTF 数据集谈话头评测中，视频到视频变体取得图像保真度（FID，越低越好 ↓）11.633，低于 Hallo3 的 20.359，视频保真度（FVD，越低越好 ↓）25.07，低于 Hallo3 的 160.838，唇同步置信度（LSE-C，越高越好 ↑）8.086，高于 SadTalker 的 7.885，唇同步距离（LSE-D，越低越好 ↓）7.181，低于 SadTalker 的 7.545，图像到视频变体 FID 为 17.571，仍低于 Hallo3。在 LibriSpeech-PC test-clean 文本到语音评测中，本方法词错误率（WER，越低越好 ↓）为 4.91%，高于 F5-TTS 的 2.42%，说话人相似度（SIM-o，越高越好 ↑）为 0.64，低于 F5-TTS 的 0.66，作者归因于 CelebV-Dub 的 Whisper 伪转录噪声与 Spleeter 分离伪影。在 CelebV-Dub 自动配音中，本方法说话人相似度（spkSIM，越高越好 ↑）为 0.410，高于 VoiceCraft-Dub 的 0.333，WER 为 6.39%，低于 VoiceCraft-Dub 的 7.01%，但 LSE-C 为 3.43，低于 VoiceCraft-Dub 的 6.05，作者提示 SyncNet 指标对合成音频不稳定。人工偏好方面，在 CelebV-Dub 上本方法以 62.6% 被偏好，高于 VoiceCraft-Dub 的 37.4%，HDTF 主观排序中两个变体列前两位，未报告 MOS 分值与置信区间，也未使用 UTMOS 或 DNSMOS 等神经代理指标。主导收益来自运动局部掩码与旋转位置编码对齐，无掩码时同步明显退化，全层联合虽数值略优但训练不稳定且计算更重，代价是联合训练后纯语音 WER 略高于专用系统。推理代价上，单张 RTX A6000 生成 20 秒视频需 45 秒，低于 Hallo 的 23 分钟，H100 上经工程优化可达 20 秒视频需 19 秒，接近实时，联合参数量约 500M，低于 Hallo 系列的 1B 至 3B。

**适用边界与深读导览：** 结论成立依赖于以 17 个非口部关键点为线索的视频到视频设置与 CelebV-Dub 配对数据，LivePortrait 建模集中于面部区域，难以覆盖全身或复杂场景，纯语音 WER 结论不适用于干净人工转录语料。未覆盖无参考音色下的长时稳定性、真实实时部署的端到端时延分解与强噪声配音失效模式，SyncNet 指标波动场景需以补充视频主观对照为准。欲深究流匹配目标、非对称掩码与两阶段训练细节，可查阅下方方法概述和架构与实验结果章节的公式与表格对照。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 口型与语音为何长期分开建模及联合任务的输入输出定义

在日常交流中，嘴部、面颊与下颌运动与语音声学紧密交织，口型不仅是视觉附带现象，更参与语言表达与情感传递。长期以来，会说话的人头生成与文本转语音被当作两个独立任务，前者由静态肖像加驱动信号合成视频，后者由文本加短参考音频合成语音。本文把联合任务定义为同时接受文本、参考音频与参考运动等部分输入，并同步输出完整语音与完整面部运动序列，要求两者在时间上严格对齐，同时满足接近实时的延迟约束。

已有主流路线呈现单向依赖，构成具体瓶颈。视频驱动方法依赖驱动视频的运动线索，早期使用面部界标或三维模型，近期以 LivePortrait 为代表的隐式关键点与扩散控制提升了效率，但仍需外部驱动。音频驱动方法把音频当作单向条件，从 Wav2Lip 强调唇同步精度，到扩散模型增强表现力，再到基于大规模文本到视频扩散变换器的单向音频到视觉流，均未让语音感知面部动态。语音侧从注意力序列到序列到非自回归显式时长，再到零样本编解码与流匹配，虽实现高保真克隆，却对唇部动态保持盲区。

联合建模的物理与统计瓶颈集中在三处。第一，两种模态序列长度与时间分辨率不同，音频梅尔频谱图帧率高而面部关键点序列相对稀疏，若位置编码尺度不兼容，跨模态查询与键值将在错误尺度交互，导致无法收敛。第二，单模态预训练先验都很强，直接全量融合易破坏各自表示，且全层共享注意力计算沉重并伴随训练不稳定。第三，训练数据本身含噪，CelebV-Dub 采用自动识别生成的伪转录而非人工核对文本，并经声源分离得到含伪影的音轨，标签噪声直接抬高可达误差下界。

JAM-Flow 把上述矛盾转化为可训练的联合修复问题。它保留音频分支的 F5-TTS 先验与运动分支的 LivePortrait 像素解码能力，仅在约一半变换器层建立联合注意力，并以旋转位置编码对齐与非对称局部遮罩注入时间归纳偏置。训练时随机遮罩音频、运动或两者，迫使模型利用剩余跨模态上下文重建缺失区。推理时通过控制哪些输入保持未遮罩，同一模型可执行纯语音、纯运动或完整视听合成，并借助紧凑口部子空间逼近实时吞吐。

### 灵活输入到完整输出的双流总体与解码器分工

与最近的单模态基线相比，实质增量在于保留而非推倒重来。音频侧保留 F5-TTS 的非自回归流匹配主干与文本调节路径，运动侧保留 LivePortrait 的外观编码器、形变模块与解码器，仅新增运动扩散变换器与音频扩散变换器之间的选择性联合层。信号规格上，运动只建模 21 个表情形变中的 4 个口部关键点分量，每点 3 维，其余 17 维作为身份与姿态线索固定或作为条件，音频则建模梅尔频谱图并分别经 Vocos 解码器与 LivePortrait 解码器还原波形与像素，原文未披露采样率、梅尔维度与视频帧率的具体数值。

为建立总体印象，请先沿箭头阅读总览图的 3 个区域。左侧为灵活输入区，展示参考运动、参考音频与文本在有无之间的多种组合，右侧为完整输出区，展示人物视频帧与对应频谱条带，中间为运动与音频联合多模态扩散变换器。观察双分支何时汇合、底部遮罩标记如何区分已知与待生成部分，有助于理解后文的修复式训练与多任务推理，下段将结合真实像素展开。

[![原论文 Figure 1：Overview of our JAM-Flow framework for flexible and joint generation of facial motion and speech.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/155b19488b3d/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/155b19488b3d/figure-1.png)

*论文图 1：灵活输入组合经双分支联合变换器生成完整视听输出的总体流程（原论文 Figure 1）。*

像素细节与上述导引一致。左侧每个横条代表一种任务配置，红色叉号表示该模态缺失，绿色对号表示提供，多行覆盖仅文本、仅参考音频、仅参考运动以及文本加参考音频或参考运动等组合。中间蓝色为运动扩散变换器，浅橙为音频扩散变换器，横条间的短渐变桥表示部分层的联合注意力，底部灰色为加噪待预测标记，黑白块为遮罩状态，彩色块为已知频谱，文本条示例为英文句子。右侧 3 组人物各配 5 帧表情变化与下方连续频谱，表明不同输入组合均能输出同步的完整视听结果。

这种设计把多任务统一为遮罩模式切换。仅给文本时联合生成随机说话人语音与匹配唇动，给定文本加短参考音频时克隆音色并生成对应唇动，给定视频固定时则让音频的开合时序适配观测唇动，仅给运动时仍能生成时间对齐的合理语音。两路预测流在最终层各自输出速度场后丢弃中间噪声，经解码器得到像素与波形，避免为每个任务维护独立流程，为近实时采样留下结构基础。

### 口部低维子空间与双分支非对称注意力融合

LivePortrait 把结构与外观解耦，外观编码器提取全局外观特征，运动编码器推断 21 个三维隐式关键点，参数包括规范关键点、姿态矩阵、表情形变、尺度与平移，最终关键点满足线性组合关系。形变张量中约 4 个特定维度主导口部开合，冻结其余维度仅改变唇形而不影响身份与姿态。运动扩散变换器因此只生成口部子集，每一帧为 4 点乘 3 维的低维序列，再与固定的其余 17 点特征拼接渲染，大幅降低采样负担并保留细节。

理解低维假设需对照第二张原图的左右两部分。左侧为编码、形变与解码流程，展示源图像与目标图像如何经外观与运动编码器得到源与目标关键点，再经形变模块与解码器重建。右侧为两行三列的人脸面板与最右纵向颜色条，中间列叠加全部关键点，右列仅保留口部点，颜色由青绿到紫表示由近到远的深度，观察口部点的集中程度即可判断为何仅建模子集。

[![原论文 Figure 2：LivePortrait framework and mouth-related expression keypoint analysis.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8ac1bfa5ba0d/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8ac1bfa5ba0d/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 2（出版显示裁切）。

*论文图 2：外观与运动解耦编码及口部关键点子集的空间聚集性分析（原论文 Figure 2）。*

像素层面，左侧浅蓝为外观编码器，浅橙为运动编码器，白色方框内散点为源与目标关键点，粉色为形变模块，灰色梯形为解码器，底部虚线框标注可选的生成关键点输入。右侧同一女孩与男孩在中间列面部布满青绿色散点，覆盖眼周与嘴周，右列则仅在唇部保留少量亮点，其余点被移除。最右颜色条自上而下由青绿渐变为深紫，标注近端与远端，证实深度维度可分，而口部子集的空间聚集性支撑了只预测该子集的效率选择。

贯穿全文的 1 秒样本有助于看清张量流。设 1 秒对应运动帧数为时间帧数、音频梅尔帧数为另一时间长度，两者长度不同但时间对齐。运动流输入为加噪口部序列、已遮罩表情与剩余表情及来自音频流的音频特征，音频流输入为加噪梅尔、已遮罩音频、文本条件及来自运动流的运动特征。为兼容长度，旋转位置编码以两者最大长度为参考缩放角度，使同一时刻的音频与运动标记共享可比角位置。注意力上运动侧采用局部自注意力窗口并仅看对应音频窗，音频侧保留全局自注意力但跨模态仅看同一时刻运动点，其余方向被屏蔽，窗口具体宽度与梅尔维度原文未披露。

### 修复式流匹配目标与两阶段冻结边界

流匹配把生成看作常微分方程驱动的连续输运，学习速度场使噪声分布沿直线路径流向数据分布。条件流匹配取配对噪声与数据样本的线性插值作为中间点，中间点满足 \(x_t = (1-t)x_0 + t x_1\)，目标速度为 \(x_1 - x_0\)，损失为预测速度与该差值的均方误差。修复式扩展在于训练时随机遮罩音频段与运动段，模型以未遮罩上下文、参考音频特征与文本嵌入为条件重建缺失区。推理时缺失区即待生成区，已知区即条件，这种一致性使同一目标天然支持部分输入下的多任务泛化。

第三张原图同时呈现训练与推理，需先区分上下与左右方向。上方为联合分支的调制与分支结构，标注训练箭头向左、推理箭头向右，下方左侧为运动扩散变换器的三行标记，右侧为音频扩散变换器的三行标记，右下虚线框为推理时的可选参考。请重点观察灰色加噪块、黑白遮罩块与彩色已知块的对应关系，以及文本条在音频分支中的位置，这直接对应修复式损失的条件组成。

[![原论文 Figure 3：The training and inference pipeline of the JAM-Flow framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e3bf22316a7e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e3bf22316a7e/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 3（出版显示裁切）。

*论文图 3：修复式流匹配训练与部分输入推理的双分支标记与调制结构（原论文 Figure 3）。*

像素上，运动侧三行自上而下为加噪口部、已遮罩表情与剩余表情点云，音频侧三行为加噪梅尔、已遮罩音频与文本条件，示例文本为英文问候。灰色块表示待去噪的噪声状态，白色与黑色块表示保留与遮罩，彩色纹理块表示已知频谱。中间调制块分别向运动与音频分支注入条件，联合分支以二分之一层数实现跨模态信息交换。右下虚线框展示推理时参考运动点云与参考音频加文本的切分，说明部分输入如何拼成完整条件。

训练分两阶段。第一阶段音频分支直接采用预训练 F5-TTS 权重，运动分支从零训练并拼接语音自监督特征以学习唇动先验。第二阶段以联合注意力连接两路，梯度跨模态流动实现相互精炼，此时不再使用语音自监督特征，文本经音频分支注入，运动分支同时消费剩余表情与中间音频特征。消融表明微调音频分支更利于同步，冻结则偏向保真。推理经由常微分方程数值积分采样，具体步数与求解器原文未披露，解码分别经 LivePortrait 与 Vocos 声码器完成，未采用显式蒸馏加速。

### 配音与人头及语音三任务的数量对比与公平性前提

评测覆盖 3 类任务与多组公平性前提。训练采用经筛选的 CelebV-Dub，源自人脸视频与文本视频集合，评测另用 HDTF 人头集、LibriSpeech-PC 测试集干净子集与 CelebV-Dub 测试划分。指标方向为 LSE-C（唇同步置信度）越高越好、LSE-D（唇同步距离）越低越好、WER（词错误率）越低越好、spkSIM（说话人相似度）与 SIM-o（客观说话人相似度）越高越好、FID 与 FVD 越低越好，其中 FID 比较生成样本与参考样本在特征空间的分布差异，FVD 将该思想推广到视频时序质量。参数量上联合模型约 500M，对比基线覆盖约 200M 至 3B，推理硬件以单张 RTX A6000 生成 20 秒视频为主，个别基线在 H100 上测得，人头任务区分视频到视频线索与图像到视频两种形变方式，消融中唇同步改用真实音频以提升稳定性。

#### 评测任务与执行方式

同一模型在推理时通过保留或遮蔽不同输入来切换任务，分别对应只生成语音、只生成动作与音画同步生成。人头评测区分两种形变执行方式，视频到视频按序列逐帧形变源视频，图像到视频始终形变首帧源图像，两者共用 17 个非嘴部表情关键点作为线索。语音评测只生成音频后再与专用语音模型对比，配音评测则给定视频生成语义正确且时间对齐的语音。两阶段训练先分别准备单模态分支，语音分支沿用预训练语音模型，动作分支从头训练，再在成对音画数据上联合训练，消融中唇同步改用真实音频计算以避开合成语音带来的不稳定。

下表为自动配音主结果，行覆盖真实值、零样本语音、层级韵律配音、风格化配音、编解码语言模型配音与本文联合模型，列为唇同步置信度、唇同步距离、词错误率与说话人相似度。该表能同时检验语义正确性、音色保持与时间对齐，适合观察联合训练在音色与可懂度上的收益，以及在同步分数上的代价，阅读时请注意同步指标对编解码变化与合成语音的不稳定性。

| Method | LSE-C ↑ | LSE-D ↓ | WER ↓ | spkSIM ↑ |
| --- | --- | --- | --- | --- |
| Ground Truth | 6.73 | 7.44 | 4.15% | - |
| Zero-Shot TTS | 2.78 | 11.68 | 3.83% | 0.316 |
| HPMDubbing | 6.36 | 7.80 | 24.06% | 0.146 |
| StyleDubber | 3.78 | 10.40 | 9.48% | 0.264 |
| VoiceCraft-Dub | 6.05 | 8.33 | 7.01% | 0.333 |
| Ours | 3.43 | 10.56 | 6.39% | 0.410 |

从展示的原表逐格核对，联合模型在说话人相似度列取得 0.410，为该列可比行中的最高值，优于编解码语言模型配音的 0.333 与零样本语音的 0.316，表明音色保持占优。词错误率 6.39% 优于多数配音基线但不及零样本语音的 3.83% 与真实值的 4.15%，唇同步两列则明显弱于真实值与部分专用配音，置信度 3.43 与距离 10.56 均未占优。原文明确提醒同步指标对合成语音不稳定，不宜过度解读，补充材料以人工偏好补充，联合模型以 62.6% 对 37.4% 优于编解码配音，其余基线未获票，客观分数与人工听感的背离在此得到佐证。

#### 另两任务与总体权衡

同一小节内集中交代另两任务的数量关系。人头生成在 HDTF 上，视频到视频变体取得 FID 11.633、FVD 25.07、LSE-C 8.086 与 LSE-D 7.181，图像到视频变体为 17.571、192.30、7.324 与 7.777，对比基线在图像质量与同步上各有高低，但联合模型以 45 秒生成 20 秒视频显著快于约 2 分 30 秒至 30 分钟的基线。语音合成在干净测试集上取得 WER 4.91% 与 SIM-o 0.64，弱于 F5-TTS 的 2.42% 与 0.66 以及 MegaTTS 3 的 2.31% 与 0.70，差距主要来自伪转录噪声下界而非容量不足。

综合看，最强收益是单一模型覆盖多任务并保持音色与可懂度，代价是纯语音词错误率与配音同步客观分让位于专用模型。训练所用音频经声源分离得到并带有伪转录误差，可转录下界约 4.5% 与实测约 4.9% 接近，主观层面补充材料报告人头任务中两种变体分列前 2 位，但主文未给出听众数与置信区间，客观表也未报告方差，失效案例集中在编解码变化下的同步抖动与长序列细节保持。原文其余人头与语音对比表的基线细节本次未制表展示，此处仅归纳趋势，极值判断以展示的配音原表为准，避免跨表混用指标。

### 联合层数与遮罩及音频分支微调的取舍

消融沿 3 个轴展开，唇同步在消融中改用生成运动加真实音频计算以规避合成语音的不稳定，词错误率与说话人相似度仍用双生成计算。联合层数对比全量 22 层共享与一半 11 层融合，前者在数值上略占优，但训练不稳定且计算沉重得多，后者在定性上接近且成本显著更低。最终选择一半融合反映了性能与效率的权衡，而非单纯追求分数最高，该结论与主文强调的稳定大规模实验需求一致。

时间遮罩的影响最为关键。去掉运动局部窗口与跨模态局部约束后，唇同步质量急剧下降，主观上常出现时间漂移或不同步，表明遮罩不仅是加分项而是稳定学习的近乎必需结构。旋转位置编码对齐同样不可或缺，未对齐时联合训练完全不收敛，因此未在表中单列一行。两者的共同作用是让同一时刻的音频与运动标记处于可比角度，并让每种模态按自身生成特性注意上下文，跨模态交互保持紧对齐。

音频分支是否微调决定联合分布能否形成。冻结音频分支时词错误率略有改善，接近纯语音先验，但在同步上减弱，运动分支被迫单独适配。放开微调后两路经共享层共同适应，同步与连贯性提升，词错误率小幅回升至 7.28% 附近，说话人相似度维持在 0.64 左右。消融未报告方差与置信区间，未探索采样步数与窗口宽度的灵敏度，也未量化长序列闪烁等失效比例，这些缺失使定量归因仍需结合定性视频判断。

### 数据噪声与部署边界及复现核对与选型建议

当前结论成立的前提集中在数据与表示两侧。CelebV-Dub 的转录为自动识别伪标签，错误直接进入监督并抬高词错误率下界，音轨经声源分离带有伪影，限制可达保真度。运动建模依赖 LivePortrait 的面部区域形变，对复杂场景与身体的表达能力有限，紧凑口部子空间虽带来效率，也舍弃了细微表情维度。情感对齐如微笑对应更明亮音色为涌现现象，未经显式情绪监督，不宜视为可控属性。

未验证的部署条件包括真实实时交互延迟、前瞻窗口与缓存策略、不同采样率与编解码下的同步稳定性，以及长视频的时间一致性。复现核对上需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行，原文仅提及项目网站，附录称细节见补充材料，本次核验未发现来源绑定的可用资源，因此不宣称任何一项已公开。训练硬件、优化器、学习率与批大小等超参原文未披露，采样步数与求解器同样缺失，复现需以原文描述为准。

教学例子方面，补充网页提供标准对比与独占用例视频，包括仅文本联合生成、文本加参考音频克隆、固定视频配音以及仅运动重建语音，建议对照基线观察唇音频对齐与音色一致，而非仅看单一分数。工程选型上，若目标为可交互虚拟形象或统一配音，优先采用一半联合、局部遮罩与音频微调的完整配置，并以视频到视频线索提升质量。若目标为纯语音最高可懂度，专用语音模型仍更合适，联合模型的优势在于以小幅词错误代价换取多任务灵活性与近实时吞吐。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：运动为 21 个关键点中 4 个口部点每点 3 维时间序列加其余 17 点线索，音频为梅尔频谱图经 Vocos 解码，采样率与梅尔维度及帧率步长码率和前瞻延迟原文未披露，推理以 45 秒生成 20 秒视频逼近实时，具体 RTF 未披露
- **训练与评测数据**：训练采用经筛选的 CelebV-Dub，源自 CelebV-HQ 与 CelebV-Text，评测使用 CelebV-Dub 测试划分与 HDTF 人头集及 LibriSpeech-PC 测试集干净子集，时长规模与语种分布原文未披露，转录为自动识别伪标签且音轨经声源分离
- **算力与训练耗时**：推理在单张 RTX A6000 上测得 20 秒视频生成耗时，个别基线在 H100 上测得，训练硬件型号数量步数与耗时原文未披露
- **核心超参数与配置**：音频分支初始化自 F5-TTS，运动分支从零训练后联合微调，联合注意力为二分之一层数，旋转位置编码以最大长度为参考对齐并采用非对称局部遮罩，优化器学习率批大小与窗口宽度原文未披露
- **推理速度与部署开销**：单张 RTX A6000 上 45 秒生成 20 秒 25 fps 视频逼近实时，联合参数约 500M，未采用蒸馏加速，显存与 RTF 原文未披露
- **开源产物与协议状态**：原文未披露代码权重数据公开信息
- **附录与补充材料要点**：补充材料含对比与独占用例视频及人工偏好结果，人头两种变体分列前两位，配音以 62.6% 对 37.4% 优于编解码配音，架构与训练细节原文称见补充材料

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 6.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-5470`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/5470) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/10841.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：HDTF上V2V以FID11.633与FVD25.07大幅低于Hallo3的20.359与160.838且LSE-C8.086居首，基线对比扎实。

- 核心优势：半层联合注意力耦合预训练音频分支与运动分支，缩放RoPE对齐异长序列与非对称掩码设计完整可核对。

- 核心优势：单张RTX A6000生成20秒视频仅需45秒，联合参数约500M远低于1B至3B基线，效率增益经实测验证。

- 主要短板：CelebV-Dub人工偏好62.6%未报告听众数样本量置信区间与盲测协议，且消融LSE改用真实音频致条件不一致。

- 主要短板：正文称冻结Audio-DiT略改善WER与表4微调行7.28%优于冻结行7.93%的字面结果矛盾，且消融与主表FID口径差异未解释。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
