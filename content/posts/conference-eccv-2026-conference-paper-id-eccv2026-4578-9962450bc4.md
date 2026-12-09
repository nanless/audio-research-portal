---
title: "Audio-Visual Camera Pose Estimation with Passive Scene Sounds and In-the-Wild Video"
date: 2026-11-29
draft: false
description: "针对野外视频纯视觉位姿在弱光照与遮挡下失效的问题，论文提出融合波达方向谱与双耳提升嵌入的音频视觉模型，在 Ego-Exo4D 上相对视觉方法获得总计约 42% 的提升，代价是依赖帧间声学几何稳定且平移绝对精度仍然很低。"
tags: ["多模态学习", "信号处理", "音视频", "音视频理解"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "被动环境声如何辅助野外视频的相对相机位姿估计"
paper_digest_original_title: "Audio-Visual Camera Pose Estimation with Passive Scene Sounds and In-the-Wild Video"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4578"
paper_digest_workbench_source_sha256: "561b77f7bae0c1881cc81ce522989f6ace92d79011d50df8824e1ef1bb4ee3e2"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4578"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6534.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频理解"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对野外视频纯视觉位姿在弱光照与遮挡下失效的问题，论文提出融合波达方向谱与双耳提升嵌入的音频视觉模型，在 Ego-Exo4D 上相对视觉方法获得总计约 42% 的提升，代价是依赖帧间声学几何稳定且平移绝对精度仍然很低。"
paper_digest_reader_sections: [{"heading":"黑暗音乐会中的相机运动为何难以仅靠视觉追踪","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"被动环境声与双帧图像如何共同约束相对位姿","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"方向谱与双耳提升特征如何构成空间音频编码器","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双向位姿预测与新视角声学合成如何组织训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"真实视频精度增益与视觉损坏鲁棒性的主结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"运动声学解耦与场景声学特性如何影响增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"平移估计瓶颈与几何一致性假设的适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ikechukwu D Adebi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Sagnik Majumder"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kristen Grauman"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"b2a244c76164acd230e6e142ecc6fa606090bad4857bf93803798e43797b270f","url":"/audio-research-portal/client/papers/2026-11-29/conference-9962450bc4885b33ec637905/citation.bib"},"citation.json":{"sha256":"32183dc8a9fb27a5ae4b878816de2dbf84d430a4cd738d7dc0f834b5734fa289","url":"/audio-research-portal/client/papers/2026-11-29/conference-9962450bc4885b33ec637905/citation.json"},"citation.ris":{"sha256":"f4b690459876ecc8d2c7a7a402ca9cb5db24c55096f390550b8a66b7c572d464","url":"/audio-research-portal/client/papers/2026-11-29/conference-9962450bc4885b33ec637905/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"81f07ea16ba1820b00b211dd4f40e806563651add8984fbd03085b5eccbcae97","url":"/audio-research-portal/client/papers/2026-11-29/conference-9962450bc4885b33ec637905/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4578"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4578"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6534.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "fd9296e3f3823ff32fdcc66db59ec56d08f89ed352672af4502a78fb452ced6a"
paper_digest_api_reader_plan_sha256: "03e01e35fd59d7ece56e68e342deae01736fdc38bd9a4425b87147f987ea57b9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "201772396b7950a75e63f9c42369e73c3a1ea87d13033718b8c398c3b2916f04"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d0d7ab23532e13dc56e2ad3b99507715f8e210158f1b89078e16dd9f2ea8032b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "25b704906e6243f6fc81781daa3bc6a157a999239ef1cda95ee6dffaccc8300b"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "550d429d2d89271a9477a1c752496785af300cb8ab886266d4956e5e93c34afe"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "f47277a08f323fe8f56f93e7f3732ba7eb0946f91b8b18c1c88c0f1b5baab7fa"
paper_digest_publication_view_derivation_sha256: "39efb2a656a68fa186c5affacf460df3b91bd4411c6f2215a28c37c3b8dbdfad"
paper_digest_publication_view_article_sha256: "d2414db1eaf1e8e201407be641272fb3b41caa839bc94c0006d204f04948deb2"
---

# 📄 被动环境声如何辅助野外视频的相对相机位姿估计

> 英文题目：*Audio-Visual Camera Pose Estimation with Passive Scene Sounds and In-the-Wild Video*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4578`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4578) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6534.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 4.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Ikechukwu D Adebi：机构信息未能从会议 PDF 纯文本可靠映射
- Sagnik Majumder：机构信息未能从会议 PDF 纯文本可靠映射
- Kristen Grauman：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 本文研究野外视频中两帧间 6 自由度相对相机位姿估计，输入为源帧与目标帧共 2 张 RGB 图像及各自中心对齐的 1000 ms 多通道音频片段，输出为 3×4 位姿变化矩阵中的旋转与平移。演唱会等暗光、运动模糊、遮挡与弱纹理场景下，纯视觉对应匹配易失效，而麦克风随相机刚性运动时声源方位与双耳差异会随位姿可预测地变化。既有视觉路线如 SuperGlue、LoFTR、DUSt3R 与 Reloc3r 仅用图像，既有音频路线局限于主动发射声波的仿真回声定位或声源定位与建图，未利用真实视频中已存在的被动环境声。难点在于野外被动声源位置未知、多声源混叠且随时间突变，如何提取与位姿几何一致而非语义相关的空间线索并在视觉失效时仍互补。

**核心思路与方法架构：** 与最接近的视觉基线 Reloc3r 相比，实质增量是新增空间音频编码器并做视觉特征后期的拼接融合，保留原双分支编解码与跨注意力对应机制与双向位姿预测头。沿单条样本看，取 Ego-Exo4D 中 Aria 眼镜采集的 7 通道音频片段，经短时傅里叶变换得到 C×F×W 频谱张量，一路经 MUSIC++ 解析计算 360 维方向到达 (direction-of-arrival, DOA) 能量分布以显式指示声源方向，另一路经单声道到双耳声合成任务预训练的编码器抽取隐式双耳空间嵌入。两路拼接为空间音频特征后再与对应分支视觉特征拼接送入原位姿头，同时预测源到目标与目标到源两个方向位姿，损失为两方向旋转与平移误差之和。HM3D-SS 变体将通道数降为 2 以适配仿真双麦克风，论文未说明其音频窗口与帧对齐是否与 Ego-Exo4D 相同，亦未说明采样率、频点数与主干冻结范围。该设计直击根因，DOA 谱提供与旋转敏感的方向约束，双耳嵌入保留重叠声与混响的整体布局，后期融合使强视觉仍主导而弱视觉时音频可补充。

**关键实验与核心代价：** 在 Ego-Exo4D 划分上，总 AUC@5 / AUC@10 / AUC@20 从视觉基线 Reloc3r 的 0.57 / 2.33 / 7.33 提高到本文方法的 0.81 / 2.99 / 8.82，旋转 AUC@5 从 37.35 提高到 38.54，平移 AUC@5 从 0.73 提高到 1.03，原文报告总相对增益为 42.1% / 28.3% / 20.3% 且 p ≤ 0.05。表 1 标题写 validation split 而正文写 test split，存在字面表述出入，此处按表题计。在视觉扰动测试中，总 AUC@5 / AUC@10 / AUC@20 从 0.21 / 1.00 / 3.66 提高到 0.35 / 1.44 / 4.80，旋转与平移均高于拼接与跨注意力融合的音频视觉变体。在 HM3D-SS 测试划分上，旋转平均绝对误差从 Reloc3r 的 0.09° 降低到 0.06°，低于 SLfM 的 0.77°，视觉扰动下从 3.83° 降低到 2.46°。关键消融显示，去掉 DOA 谱或双耳嵌入均使总精度回落，而单声道嵌入变体更差，证明双耳化推断的必要性，高斯噪声音频下总 AUC@5 / AUC@10 / AUC@20 为 0.78 / 2.88 / 8.62，仍高于纯视觉基线。负对照进一步表明几何一致性是关键，同步音频为 0.81，1 至 5 秒偏移为 0.68，同场景打乱为 0.66，跨场景替换降至 0.50 且低于纯视觉的 0.57。代价是平移与总 AUC 绝对值仍低于 10，平移估计在视觉退化或声学复杂时依然困难，且单主导声源在帧间骤起骤停时易失效。

**适用边界与深读导览：** 结论成立前提是双耳或多麦克风与相机刚性共置且帧间环境声基本稳定，不覆盖近静音、漫射声场、后期配音破坏几何一致性以及跨数据集与跨设备泛化等场景，论文亦明确将平移难题、音频门控与跨设备泛化列为未来工作。论文未提及听感演示页或音频试听地址，不涉及主观听测，均以位姿精度为据。欲深究双耳合成训练与融合公式可查第 4 节与图 2，定量对比与场景细分可查表 1 至表 4 与图 3 及第 7 节补充分析，但第 7 节补充未包含在本次输入中。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 黑暗音乐会中的相机运动为何难以仅靠视觉追踪

对于刚接触空间感知的读者，可以先想象佩戴相机的行人在昏暗拥挤的音乐会场地中穿行寻找朋友。此时图像常受弱光照、运动模糊与人群遮挡影响，帧间对应点稀少且纹理缺失，纯视觉方法难以稳定估计运动。与此同时，舞台音乐随接近而变响、转头时声像偏移、交谈声随距离起伏，人群噪声提供持续的方向线索。论文把这类无摆拍、无仿真、直接记录日常活动与自然视听变化的素材称为自然采集视频，强调遮挡、光照变化与声源混叠并存是常态。

#### 自然采集界定与同步采集假设

任务被定义为双帧相对位姿估计，给定源帧与目标帧两张 RGB 图像 \(Is\) 与 \(It\)，以及各自中心对齐的 1000 ms 多通道音频片段 \(As\) 与 \(At\)，模型需输出 3 行 4 列矩阵表示的 6 自由度相对位姿估计。视觉流包含 \(N\) 帧，音频流与其时间同步，每段音频含 \(C\) 个通道，窗口越短则窗内声源位置变化越小。采集只要求 2 个或更多麦克风与相机刚性固定并同步运动，常见头戴与运动相机均满足该形态。相对位姿按双向建模，同时估计从源到目标与从目标到源的变换，既是两视图几何的常用形式，也是多视角与时序系统在线推理时的基础构件。

在执行层面，每段音频以对应图像帧为中心截取固定长度窗口，2 流保持时间同步，窗口内声源与麦克风相对位移较小，因而通道间强度与相位差异主要反映帧时刻的空间布局而非窗内运动。论文要求麦克风与相机刚性连接并随相机一同平移旋转，头戴式采集设备与运动相机均符合该假设。源帧与目标帧按 1 s 间隔均匀采样，既保证帧间存在可观测位移，又维持视觉重叠与声音连续性，训练与测试取自完全不重叠的视频子集，避免同一段落泄漏。双向估计同时给出 2 个方向的相对变换，便于在线场景下仅用当前与过去观测完成推理。

#### 视觉局限与被动声互补分工

已有主流路线几乎只用视觉，从基于关键点匹配的 SuperGlue 与 LoFTR，到端到端变换器结构的 DUSt3R 与 Reloc3r，再到处理低重叠的 FAR，均依赖图像对应或交叉注意力建立空间关联。训练数据覆盖仿真环境、三维扫描重建、静态实拍照片与真实视频，但在弱光照、纹理缺失、大遮挡或快速运动下对应失效，平移尤其脆弱。主动发射声波再听回波的思路另需发声控制，与日常录像不兼容，也只在仿真中验证。

论文的核心假设是麦克风相对声源的位置与朝向变化会系统改变声音的空间属性，因此帧间音频的通道间差异蕴含运动信息。即使声源不可见，只要可听就能提供约束，例如画外的人声或收音机声。被动声的优势在于非侵入且免费，历史视频也可利用，关键前提是 2 帧间隔内场景声音不发生突变。该工作强调直接在真实视频上训练与验证，而非依赖静态扫描场景加仿真音频，从而更贴近日常运动幅度与混响条件。音频几何线索对光照与模糊不敏感，因而在视觉失效时仍能提供互补约束，这也是后续引入方向谱与双耳嵌入的动机。

被动声与主动回波的区分在于是否向环境发射探测信号，前者仅利用场景中已有的前景与背景声音，不增加采集负担，也不依赖受控声学条件。方向谱刻画声音能量随方位角的变化，相机转动或平移会使能量分布整体偏移，只要 2 帧间隔内声源未突变，谱间差异即对应运动。即使多个声源重叠或存在环境底噪，混叠仍被视为位姿信号而非干扰，这与声源分离任务的取舍不同。视觉退化时平移估计最先恶化，而双耳线索保留左右通道差异，因而能为平移提供额外约束。

### 被动环境声与双帧图像如何共同约束相对位姿

方法整体由空间音频编码器与音频视觉相对位姿预测器两部分组成。编码器先对每段多通道音频做 STFT 短时傅里叶变换得到 C 通道、F 个频率窗与 W 个时间窗的频谱张量，再并行计算显式的波达方向谱与隐式的双耳音频嵌入，两者拼接为空间音频特征。预测器沿用 Reloc3r 的双分支视觉主干，分别处理源图像与目标图像。

为了建立直觉，先看概念示意如何把被动声从干扰变为几何约束。下图用足球场上的两个机位说明同一环境声在不同位置与朝向下的听感差异，红色表示源视角及其相机与麦克风，青色表示目标视角，白色双向箭头表示待估计的相对位姿。

[![原论文 Figure 1：Main idea: we propose to estimate relative camera pose from in-the-wild videos using both vision…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/40b641ce6164/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/40b641ce6164/figure-1.png)

*论文图 1：足球场双机位概念示意，红色源视角与青色目标视角共享远近声源的方向约束（原论文 Figure 1）。*

像素显示中央为俯视球场三维示意，左右各有一个鱼眼视角小窗，左侧源视图看到球门与树线，右侧目标视图更接近地面足球与进攻球员。两个半透明半球表示麦克风阵列的空间感受范围，紫色喇叭对应远端观众群，黄色喇叭对应近端带球者，声源相对相机的方位随相机平移与旋转发生可预测偏移。正是这种方位谱的整体平移与形变，使音频能够在图像模糊或遮挡时仍提供独立的运动约束。

端到端数据流以 1 秒为节拍展开。取 Ego-Exo4D 中 Aria 眼镜采集的 7 通道音频为例，每帧中心截取 1000 ms 片段做变换，得到源与目标各一套频谱。两套频谱分别经过解析型波达方向估计与已训练的单声道到双耳提升网络，输出 360 维方向谱与双耳嵌入并拼接。拼接后的源音频特征与目标音频特征被送入位姿预测器的对应分支头，与视觉对应特征汇合后同时输出 2 个方向的矩阵。

### 方向谱与双耳提升特征如何构成空间音频编码器

波达方向谱采用经频率归一化的 MUSIC++ 算法，对多通道频谱解析计算 0 到 1 取值范围的 360 维向量，每维对应方位圆上 1 度宽扇区的平均音频强度。直觉上该向量是环绕麦克风的声能量角分布，峰值指向主要声源，整体分布随相机旋转发生循环移位，随平移发生峰形与相对强度变化。即使存在重叠声源与环境噪声，分布的联合变化仍与运动绑定。

双耳嵌入则通过新视角声学合成任务学习得到。训练时给定源视角的双耳音频与目标视角的单声道音频，要求模型预测目标视角双耳左右通道差分频谱，损失为预测差分与真实差分之间的 L1 距离。由于不必重建绝对频谱值，训练更快，但为准确预测通道间差异，编码器必须隐式捕获几何、材质与多声源布局。

下图展示了从频谱到联合嵌入再到 Reloc3r 预测头的完整汇合路径，左侧为双耳化模型与波达方向估计，右侧为蓝色底的视觉主干。建议沿从左到右、从上到下的箭头阅读，先看源音频与目标音频如何分别进入两条分支，再看联合嵌入如何注入头部。

[![原论文 Figure 2：We extend the Reloc3r \[16\] architecture with our Spatial Audio Encoder (SAE).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/5d6a9fa6d4a0/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/5d6a9fa6d4a0/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 2（出版显示裁切）。

*论文图 2：空间音频编码器与 Reloc3r 融合流程，方向谱与双耳嵌入在预测头汇合（原论文 Figure 2）。*

像素中央有两个极坐标方向图，上方红色曲线与下方青色曲线分别对应源与目标的方向谱，峰形与朝向明显不同，直观呈现运动引起的谱偏移。左侧粉色沙漏形网络标注了双耳化与单声道输入，箭头指向提取双耳嵌入，中间绿色梯形标注波达方向，箭头指向提取方向谱。右侧编码器、解码器与头部依次纵向排列，音频联合嵌入从左侧横向注入头部，体现后期融合设计，即保留视觉主干线索，仅让有信息量的音频增强预测。

### 双向位姿预测与新视角声学合成如何组织训练

位姿预测器直接复用 Reloc3r 的双分支共享权重结构，每个分支用编码器与解码器提取图像特征，并经交叉注意力在 2 分支解码器之间建立细粒度视觉对应。原文的改动是把每个分支头原本的视觉输入 \(fV\) 与对应时刻的空间音频特征 \(fA\) 拼接为 \(fAV\)，再送入线性层堆叠的位姿头，同时学习旋转与平移。其中 \(fA\) 本身由解析方向谱 \(fD\) 与学习双耳嵌入 \(fB\) 拼接而成，这种后期拼接允许视觉与音频在高层做非线性混合，表达力强，又能保留视觉主干的原有线索，使无效音频难以覆盖强视觉特征。

训练分为两个阶段。第一阶段训练双耳特征提取器，目标是最小化目标视角左右通道差分频谱预测的 \(L1\) 损失，编码器因此获得空间敏感性。具体做法是以源视角双耳音频加目标视角单声道音频为输入，预测目标视角双耳音频的左右差异，新视角声学合成任务迫使模型从 2 通道差异中提炼几何信息。方向谱采用频率归一化的多重信号分类方法，在方位圆上输出 360 维分布，每维对应 1 度扇区的平均强度，其整体偏移随相机转动而系统移动。第二阶段训练音频视觉位姿预测器，损失为源到目标与目标到源 2 个方向位姿损失之和，每个方向损失又包含旋转误差与平移误差两项。原文未披露优化器、学习率、批大小与训练步数的完整组合。

数据组织上，Ego-Exo4D 取全部 132 小时的第一人称序列，音频由头戴设备的 7 个麦克风同步采集并附带精确位姿标注，均匀采样间隔 1 秒的帧对，保证有足够运动又保持时序连续，训练与测试来自完全不相交的视频子集。仿真对照采用 HM3D-SS 数据集，即写实室内场景结合声学仿真，麦克风数为 2，划分沿用已有场景配置。损坏测试则对每帧随机施加高斯模糊、高斯噪声与颜色抖动，涵盖亮度、对比度、饱和度与色调调整，强度随机，以模拟常见退化与极端视觉失效。

推理时模型为离线双帧模式，一次前向同时输出 2 个方向位姿，无自回归采样或流式缓存描述，原文未披露延迟、前瞻窗口、实时系数 (RTF) 与显存开销。音频窗口固定为 1000 ms，帧对间隔在主实验为 1 秒，补充实验涉及不同时间间隔的泛化。单声道消融把双耳化模型退化为预测单通道，再提取单声道嵌入，仍保留方向谱，用于检验双耳线索的必要性。

### 真实视频精度增益与视觉损坏鲁棒性的主结果

评测在 Ego-Exo4D 验证划分上采用 AUC@5 、AUC@10 与 AUC@20 ，分别统计旋转误差、平移误差与两者最大值在 5 度、10 度与 20 度阈值下的精度曲线面积，阈值越大容忍越大。公平性上，所有音频视觉变体共享同一视觉主干与数据划分，纯音频对照把输入换为频谱，损坏测试对视觉方法与本文方法施加相同扰动，阈值与误差方向在比较中保持一致。

下表为 Ego-Exo4D 上的主结果矩阵上半部分，展示纯视觉与纯音频对照在旋转、平移与总计上的得分。该矩阵共 8 行 10 列，首行为表头，其余行为视觉方法、音频方法与均值启发式的对照，用于说明纯音频几何线索的起点与视觉主干的强弱格局。

| Methods | AUC@5 AUC@10 AUC@20 | Rotation Only |  | Translation Only AUC@5 | Translation Only AUC@10 AUC@20 |  | AUC@5 | Total AUC@10 AUC@20 |  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Vision Only |  |  |  |  |  |  |  |  |  |
| Reloc3r [16] | 37.35 | 53.62 | 68.98 | 0.73 | 2.63 | 7.77 | 0.57 | 2.33 | 7.33 |
| Audio Only |  |  |  |  |  |  |  |  |  |
| Chance | 19.02 | 33.33 | 50.03 | 0.06 | 0.26 | 1.11 | 0.02 | 0.12 | 0.76 |
| NA-CP Model | 18.83 | 33.27 | 50.05 | 0.07 | 0.29 | 1.16 | 0.02 | 0.12 | 0.72 |
| DOA CP Model | 19.07 | 33.37 | 50.07 | 0.09 | 0.37 | 1.38 | 0.03 | 0.14 | 0.78 |
| Audio + Vision |  |  |  |  |  |  |  |  |  |

该矩阵显示纯视觉方法在旋转上达到 37.35 到 68.98 ，而纯音频方法在旋转上仅 19.02 到 50.07 ，在平移与总计上均低于 1.40 ，说明单靠音频无法替代视觉。原文进一步报告完整模型在总计上相对视觉方法提升约 42% 与 28% 与 20% ，旋转与平移均有改进，且在损坏视觉下总计提升进一步扩大。含噪声音频本身在总计上仍高于纯视觉，体现后期融合限制了单一损坏模态的影响。

下表为视觉损坏鲁棒性矩阵，展示不同高斯噪声强度下的总计 AUC@20 ，左侧为噪声强度，右侧两列分别为视觉方法与本文方法的得分，用于在同一扰动等级下直观比较声音补偿的实际效果。

| σ Noise |  | Vision Only Ours |
| --- | --- | --- |
| 0.00 | 7.33 | 8.82 |
| 0.05 | 6.29 | 7.62 |
| 0.10 | 4.82 | 5.92 |
| 0.20 | 4.28 | 5.55 |
| 0.30 | 4.08 | 5.52 |

该矩阵显示随噪声强度增大，两列得分均呈下降趋势，但在所列 5 个强度下本文方法始终高于视觉方法，例如在 0.00 处为 8.82 对 7.33 ，在 0.30 处为 5.52 对 4.08 。原文报告所有损坏形式下均具统计显著性，模糊与颜色抖动也有相同趋势，说明结构化方向谱与双耳嵌入在视觉退化时提供了可替代的几何约束。

为了把数字与现象对应，先看定性示例如何揭示成功与失效的声音条件。下图上方为成功案例，下方为失败案例，每组并排显示双帧图像、2 帧方向谱与三维位姿小窗，黑色实线与虚线表示源与目标真值，红色与绿色分别表示视觉方法与本文预测。

[![原论文 Figure 3：Qualitative examples of our audio-visual method outperforming a vision-only state-of-the-art…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/40b641ce6164/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/40b641ce6164/figure-3.png)

*论文图 3：成功与失败定性对比，每组含双帧图像、方向谱与真值预测位姿小窗（原论文 Figure 3）。*

画面显示成功案例中足球场景的方向谱在 2 帧间保持单主峰但方位微移，位姿小窗中绿色预测紧贴黑色真值而红色偏离较远，说明持续球击与脚步声提供了稳定的方向约束。失败案例集中在声源启停突变，例如右下音乐家在第二帧才开始演奏，方向谱从窄峰突变为宽峰，绿色预测反而偏离真值。这印证了方法依赖帧间声学几何一致性的假设，也与同步音频得分 0.81 而跨场景替换后 0.50 低于视觉方法自身 0.57 的对照相互呼应。

### 运动声学解耦与场景声学特性如何影响增益

为了分离相机运动与声音变化的贡献，原文按平移是否超过 1 m、旋转是否超过 20 度以及声音是否存在帧间启停来筛选子集，并经人工核验保证运动主导与声音主导的干净分离。下表为受控运动与声学变化下的总计 AUC 矩阵，左侧条件行标明大平移小旋转、小运动大声音变化与大运动小声音变化 3 种条件。

| Method | AUC@5 AUC@10 |  | AUC@20 |
| --- | --- | --- | --- |
| Large Translation >1m, Small Rotation <10◦ |  |  |  |
| Vision-Only | 2.56 | 7.58 | 16.65 |
| Ours | 3.57 | 9.51 | 20.08 |
| Small Camera Motion, Large Sound Change |  |  |  |
| Vision-Only | 0.71 | 2.95 | 9.15 |
| Ours | 1.05 | 3.74 | 10.89 |
| Large Camera Motion, Small Sound Change |  |  |  |
| Vision-Only | 0.30 | 1.36 | 4.99 |
| Ours | 0.40 | 1.57 | 5.89 |

数据显示在大平移大于 1 m 且小旋转小于 10 度的高平移低旋转条件下，本文方法在 AUC@20 从 16.65 提升到 20.08 ，表明方向性线索对位移约束最有效。在小运动大声音变化下从 9.15 提升到 10.89 ，在大运动小声音变化下从 4.99 提升到 5.89 ，均优于视觉对照。场景分析进一步显示足球与音乐等多声源并发场景中音频有帮助的帧比例达 84.63% 与 81.40% ，而烹饪场景降至 64.13% 。

几何真实性检验进一步把音频替换为时移 1 秒到 5 秒、同场景打乱与跨场景替换，总计 AUC@5 从同步的 0.81 依次降到 0.68 、0.66 与 0.50 ，其中跨场景甚至低于视觉对照的 0.57 ，证明增益依赖几何一致而非语义先验。单声道消融保留方向谱但退化双耳分支，性能下降但仍优于纯视觉，说明双耳通道间差异提供了增量信息。

消融还比较了直接拼接频谱的朴素融合与交叉注意力融合，均不及方向谱加双耳嵌入的组合。方向谱主要改善旋转，平移改善更多依赖双耳嵌入，两者互补。即使在全向声场下方向谱趋平，双耳嵌入仍能带来提升，但在近静默与漫射条件下方向线索微弱，模型难以维持优势。

### 平移估计瓶颈与几何一致性假设的适用边界

首要局限是平移估计的绝对精度仍然很低，即使最佳模型在总计 AUC@5 仅 0.81 左右，意味着大多数帧对在 5 度阈值下仍失败，视觉损坏或声学复杂时更差。旋转因方向谱直接约束而改善明显，平移则需更精细的强度与混响建模。几何一致性是关键前提，模型对单主导声源启停、近静默与漫射声场敏感，原文明确把突然出现或消失的声音列为典型失效，例如后排乐手只在第二帧才开始演奏的情形。

几何信号的真实性得到反证实验支撑。同步音频的总计 AUC@5 为 0.81，时间偏移 1 秒至 5 秒后降至 0.68，同场景打乱为 0.66，跨场景替换为 0.50，反而低于纯视觉的 0.57，说明语义相关或数据集先验不足以维持增益，必须保持音频观测与视觉场景的几何对应。另一侧，高斯噪声污染音频后总计 AUC@5、AUC@10 与 AUC@20 为 0.78、2.88 与 8.62，仍高于纯视觉的 0.57、2.33 与 7.33，原因是后期融合限制了单一损坏模态的影响，杂乱但保留通道间差异的声能仍可提供空间线索。

泛化边界同样未被充分验证。训练与测试虽来自不相交视频，但均在同一采集设备与同一数据集分布内，跨数据集与跨设备实验原文未披露，7 通道与 2 通道变体分别训练，未证明同一模型可迁移。时间间隔主实验固定为 1 秒，不同间隔的泛化仅在补充材料中提及，正文未展开。显式门控音频影响的机制也被列为未来工作，意在按平稳性等属性调节音频权重。

复现核对需区分三件事。第一，代码是否开源，原文未给出仓库链接，本次资源核验也未发现可用作者资源，不能视为已公开。第二，权重与数据是否可下载，Ego-Exo4D 与 HM3D-SS 为公开数据集但需按官方流程申请，模型权重原文未披露。第三，系统是否可直接运行，原文缺少优化器、学习率、批大小、训练步数与硬件耗时，信号细节也未完整披露。

工程选型上，若应用已有多通道麦克风且视觉易损坏，例如头戴设备在弱光或快速运动中定位，可考虑引入被动声作为低成本补充，优先保证多声源并发与几何一致的录制条件。若只有单麦克风，原文单声道消融显示仍有增益但幅度下降，需权衡。若场景多为后期配音或频繁剪辑，音频几何不可信，此时应降低音频权重或关闭融合。试听与可视化时可对照方向谱峰形与位姿误差。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Ego-Exo4D 为 7 通道，HM3D-SS 为 2 通道，每帧中心截取 1000 ms，STFT 后计算 360 维方向谱并拼接双耳嵌入，原文未披露采样率与窗长步长
- **训练与评测数据**：Ego-Exo4D 132 小时第一人称序列，均匀采样一秒间隔帧对，训练测试视频子集不相交，HM3D-SS 写实室内仿真沿用 SLfM 划分，损坏测试随机施加模糊噪声与颜色抖动
- **算力与训练耗时**：原文未披露 GPU 型号数量训练步数与耗时，本次核验未发现可用作者资源
- **核心超参数与配置**：双耳分支用左右通道差分频谱 L1 损失，位姿分支用双向旋转加平移损失，原文未披露优化器学习率与批大小
- **推理速度与部署开销**：原文未披露 RTF 延迟与显存，推理为离线双帧双向预测，无自回归与流式缓存说明
- **开源产物与协议状态**：原文未披露代码权重下载链接，本次核验未发现可用作者资源，不能视为已公开，数据集需按官方流程获取
- **附录与补充材料要点**：补充材料含相机位姿与音频分布统计，不同时间间隔泛化，场景音频特性标注细节与更多定性示例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 4.3/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4578`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4578) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6534.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在Ego-Exo4D上总AUC@5从0.57提升至0.81且p≤0.05，去掉DOA或双耳嵌入均回落，验证两路特征互补。

- 核心优势：负对照同步音频0.81至跨场景替换0.50递减且低于纯视觉，证明利用几何一致性而非语义相关。

- 核心优势：首次在真实野外视频上利用被动环境声辅助相对位姿估计，区别于主动发射声波的仿真回声路线。

- 主要短板：表1标题写validation split而正文写test split，存在划分口径字面出入影响可核对性。

- 主要短板：平移与总AUC绝对值仍低于10且跨数据集跨设备泛化尚未探索，单主导声源骤变时易失效。

- 主要短板：未说明采样率窗长与频点数时间窗取值及主干冻结范围，HM3D-SS音频窗口对齐亦未说明。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
