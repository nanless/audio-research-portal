---
title: "Multi-Modal Controlled Coherent Motion Generation"
date: 2026-12-08
draft: false
description: "针对文本与语音并发时缺少对齐数据导致动作失调的问题，MOCO 以按上下身解耦的逐步去噪在每一步分头生成语音上身与文本下身再拼合调和，在 1,000 片段自建基准的文本动作四项上优于加权求和等基线，代价是固定部位划分在手臂语义冲突与坐立脚滑等细节上仍有失真。"
tags: ["基准测试", "扩散模型", "多模态学习", "语音驱动手势生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音与文本如何同时驱动连贯全身动作"
paper_digest_original_title: "Multi-Modal Controlled Coherent Motion Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4899"
paper_digest_workbench_source_sha256: "fa4de538f8167ba01d25d75a0e584f4df75efec35ec35a13cda96e82767e2699"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4899"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7905.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动手势生成"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对文本与语音并发时缺少对齐数据导致动作失调的问题，MOCO 以按上下身解耦的逐步去噪在每一步分头生成语音上身与文本下身再拼合调和，在 1,000 片段自建基准的文本动作四项上优于加权求和等基线，代价是固定部位划分在手臂语义冲突与坐立脚滑等细节上仍有失真。"
paper_digest_reader_sections: [{"heading":"边走边说的主持人为何让现有模型顾此失彼","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MOCO 用四个去噪器在每一步分头预测再拼合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"按上下身划分的解耦去噪如何越迭代越协调","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"轨迹速度分支与大语言模型时间线如何处理复杂指令","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"千片段基准上的双任务评测显示了哪些优势与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"部位掩码、权重共享与每步拼合各自带来什么变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"固定划分、受控评测与复现前提如何影响选型","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["South China University of Technology","Joy Future Academy"],"name":"Yifei Liu"},{"affiliations":["Joy Future Academy"],"name":"Qiong Cao"},{"affiliations":["Peking University"],"name":"Hongwei Yi"},{"affiliations":["South China University of Technology"],"name":"Huaiguang Jiang"},{"affiliations":["South China University of Technology"],"name":"Changxing Ding"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"8185092d5ab7ffb5f075e11afe9f2193f9957eae76a2202cf8c632a6c7c74cf6","url":"/audio-research-portal/client/papers/2026-12-08/conference-8de9739552c024c7bbedcc92/citation.bib"},"citation.json":{"sha256":"e543a6198f1eb10ddbc0d124bc610e89a3bf570c14c7c4cebdd882c1e286ae15","url":"/audio-research-portal/client/papers/2026-12-08/conference-8de9739552c024c7bbedcc92/citation.json"},"citation.ris":{"sha256":"f0c9184e492a5fa30d69a740fc04f7f1b4c4607cf56a4b15ca8d455973160a53","url":"/audio-research-portal/client/papers/2026-12-08/conference-8de9739552c024c7bbedcc92/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"aad85e21a706a34c5577500c6b8cbcc719f6359c9e49eb1fa2c97acd2ca7cdf3","url":"/audio-research-portal/client/papers/2026-12-08/conference-8de9739552c024c7bbedcc92/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4899"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4899"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7905.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "58e5b7cf7ceab15f458758ad22405133d2fec5e81a6e722eae12e84378dd033d"
paper_digest_api_reader_plan_sha256: "f99ca34a3542e92a6d929959262f034a8627b1e76ac6e517c49075849352dc31"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d2221e0e525095c05a581f2f33f0d8ef3a450c30e547586870a1d2d409929466"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6ba257e84ebed7806d46f140a56f2ab02a0cdd984fbb8e24b04dc36c35d1d795"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6a82923d274a9ac1eb283dc5907a060ae9465c282aa9c7864be861f415201a64"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "a7632ead578abf645ddbb7cd37f9e99b96287c5bc481339c319687b98577d29e"
paper_digest_publication_view_derivation_sha256: "c39e60742974b9b894c9c0a6c53033768ea6e02a7acf84db0da1f7aab1c743dd"
paper_digest_publication_view_article_sha256: "072bc9338232d39d481b797e980fcad45923f42b57392510def7964d2425d090"
---

# 📄 语音与文本如何同时驱动连贯全身动作

> 英文题目：*Multi-Modal Controlled Coherent Motion Generation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4899`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4899) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7905.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 7.2/10 | 技术严谨 6.5/10 | 实验充分 6.9/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yifei Liu：South China University of Technology；Joy Future Academy
- Qiong Cao：Joy Future Academy
- Hongwei Yi：Peking University
- Huaiguang Jiang：South China University of Technology
- Changxing Ding：South China University of Technology

## 📌 核心摘要

**问题与瓶颈：** 本文面向同一时段内多条件并发驱动的 3D 虚拟人全身动作生成，输入为语音音频、文本描述与 XY 平面轨迹，输出为每帧包含身体姿态与面部手部细节的运动序列。现有方法受对齐多模态数据稀缺限制，只能每次处理一种模态再顺序拼接或加权求和，语音到手势数据中站立姿态占优使语音分支修正力压制文本分支，伪文本以语音转写稿代替动作描述则在推理时难以泛化到行走与坐立等下肢动作。上述失衡导致上身手势与下身位移不匹配、轨迹漂移与动作跳变，难以实现边走边说等自然协同。

**核心思路与方法架构：** 与加权求和基线直接混合不同模态预测不同，MOCO 保留运动扩散模型 MDM 范式并将每步去噪按身体部位解耦，上身由语音驱动、下身由文本驱动并在下一步前重新加噪融合以迭代协调。沿一条样本观察，N 帧运动表示为 N × 491 维张量，其中身体姿态占 205 维、面部与手部细节占 286 维，文本经 CLIP 模型编码为 512 维向量、音频经 Wav2Vec2 模型编码为 N × 768 维特征、轨迹编码为 N × 2 维 XY 位置。四个基于 Transformer 的去噪器分别负责文本到动作、语音到手势、轨迹到速度与语音到细节，文本分支以自注意力融入语义、序列条件分支以交叉注意力建模对齐，前两者在 HumanML3D 数据集的 AMASS 子集上训练、后两者在 BEAT2 数据集子集上训练。轨迹分支先单独完成速度向量去噪并以可微分正运动学与 LBFGS 优化器贴合给定轨迹，再将其速度分量代入身体动作预测以约束全局位移，面部手部在无音频区间以空条件保持连续，整体为离线全序列生成并以 DiffCollage 方法平滑区间边界，从而让各模态在整体运动上下文中逐步对齐。

**关键实验与核心代价：** 在自建的 1000 个多模态测试片段（40 条下肢文本、694 个音频、8 位说话人）上，MOCO 在文本到动作的 FID+ 上以 0.862 低于加权求和的 1.335 与 SynTalker 的 0.985，在 R1 上以 24.6 高于 SynTalker 的 9.8 与加权求和的 6.8，在 M2T 上以 0.649 高于 SynTalker 的 0.601，在 M2M 上以 0.639 高于 SynTalker 的 0.603，显示文本对齐优势明确。语音到手势侧呈现分化，MOCO 的 FID-A 为 3.83 高于加权求和的 2.20，BC 为 2.72 低于加权求和的 4.08，L1div 为 8.62 低于 SynTalker 的 9.12，说明节拍同步与多样性未全面占优。关键消融显示每步融合不可或缺，仅在 t = 0 时合并的变体 TSR 从 0.90 升至 1.17 并出现时序断裂，身体掩码改用腿与脊柱时 FID+ 从 0.862 升至 1.234 且 R1 从 24.6 降至 7.9。用户偏好研究中 MOCO 在文本跟随上以 99.0% 优于伪文本基线的 1.0%，在节拍同步上以 74.5% 优于伪文本的 13.0%，训练与推理耗时与显存等代价原文未披露。

**适用边界与深读导览：** 结论成立依赖上身归语音、下身归文本的固定空间划分与受控组合一致性评测，当文本要求挥手等上肢动作或轨迹与语音节奏冲突时该划分不再成立，图 4 (d) 已显示起坐时脚部滑动等伪影。图 1 需对照阅读，图中共有 5 个英文文本标签分别对应行走、侧步后坐、保持坐姿、起身与前行，标为 Zoom In 的两处时间局部放大均位于左侧，右侧小图为给定轨迹的俯视图，左侧上下各有一条独立的浅蓝色音频波形，颜色用于区分文字标签且未提供以深浅编码时间或以波形标注节拍的图例。欲深究联合条件分解、速度引导优化与大语言模型时间线掩码组合可查阅下文方法概述与实验结果对应公式与消融表，补充视频可对照基线观察协调性差异。

## 🔗 开源与复现资源

- 论文所列链接：<https://feifeifeiliu.github.io/MOCO> → <https://feifeifeiliu.github.io/MOCO/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 边走边说的主持人为何让现有模型顾此失彼

想象一位虚拟主持人按剧本轨迹在台上走动，一边用语音手势强调讲话重点，一边按文本指令完成行走、转身、坐下与起身。MOCO 面对的正是这种并发控制：同一时段同时输入文本描述、语音音频与平面轨迹，要求输出连贯的全身三维动作。输入侧包括文本嵌入、逐帧音频特征与逐帧平面位置，输出侧为连续 N 帧的动作序列，每帧含身体姿态与面部手部细节，整体需同时满足语义跟随、节拍同步与轨迹贴合。

为先建立任务直觉，建议先看示例图。中间纵向排列多个英文动作标签，左侧上下各有一个标为 Zoom In 的圆角框，右侧另有一个标为 Given Trajectory 的小框，左侧还配有浅蓝色波形。请沿中间向两侧对照标签、放大部分与轨迹的关系，下一段将逐项核对图面中的数量与位置，避免误读布局。

[![原论文 Figure 1：Examples of Multi-Modal Controlled Motion Generation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6e22f0308aab/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/6e22f0308aab/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：多条件并发控制示例：文本标签、语音波形与给定轨迹共同驱动全身动作（原论文 Figure 1）。*

对照图面，中间共出现 5 个英文文本标签，分别为 a man is walking、step aside, then sit down、keep sitting on a chair、stand up from a chair 与 walk forward，以不同底色区分。两个标为 Zoom In 的时间局部放大均位于左侧上下，分别对应坐下与向前走的片段，右侧小框并非局部放大，而是给定轨迹的俯视图，内有一条浅青色弯曲路径。左侧上下各有一条独立的浅蓝色输入音频波形，共两条。图内未提供以深浅编码时间或以波形标注节拍的图例，人物排列仅为动作过程的展示。

已有方法难以兼顾并发条件。加权求和把文本模型与音频模型的预测直接混合，但语音手势数据多为站立姿态，语音分支的修正作用更强，容易压制文本要求的行走或坐下。伪文本路线用语音转录拼成训练用句子，推理时换成行走类描述会出现分布落差。统一多任务模型多为一次处理一种模态，遇到并发组合仍只能顺序拼接。空间组合与时间组合虽能拼装多段文本动作，但均为同质文本条件，未解决语音、文本与轨迹异质并发时的协调问题。

### MOCO 用四个去噪器在每一步分头预测再拼合

#### 去噪器分工与训练来源

MOCO 以人体动作扩散模型为基础，沿用在原始动作空间去噪以保留可编辑性，并配合无分类器引导调节条件强度。框架内设 4 个基于变换器的去噪器，分别负责文本到动作、语音到手势、轨迹到速度、语音到细节表情与手部。其中文本与轨迹分支在 HumanML3D 的 AMASS 部分上训练，语音相关的两个分支在 BEAT2 上训练，从而无需对齐的多模态数据即可各自学会单模态生成。推理时各分支在每一步分头预测，再按部位拼合调和。

理解循环的关键是看总览图的箭头走向。建议从左至右依次看输入条件、带噪数据、模型、预测与新带噪数据五列，注意中间虚线框标出的解耦去噪与拼合位置，以及底部黄色损失引导框与蓝色虚线箭头的指向。下一段将对照图面说明各模块与颜色的对应，避免走错分支。

[![原论文 Figure 2：Overview of MOCO. At each denoising step t , the input conditions and noisy data are fed into…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0157fa896103/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0157fa896103/figure-2.png)

*论文图 2：MOCO 单步去噪总览：四个去噪器分头预测后拼合再加噪进入下一步（原论文 Figure 2）。*

图面中左侧绿色为输入条件，自上而下分别是带蓝色波形的音频特征、写有 a man is walking 的文本嵌入与带浅青色曲线的轨迹。中间白色为带噪数据，分别为细节动作 \(d_t\)、身体动作 \(b_t\) 与速度 \(v_t\)，蓝色为 4 个去噪器。预测列自上而下为面部与手部小图、两组全身序列拼合为一组，以及速度 \(\hat{v}_0\)。右侧白色为下一步的 \(d_{t-1}\)、\(b_{t-1}\) 与 \(v_{t-1}\)，最外层黑色虚线表示迭代至 \(t\) 等于 0。蓝色虚线强调速度先行完成与最终整体融合，黄色框标出对轨迹的损失引导。

#### 单步循环与信号规格

信号规格上，每帧动作为 491 维，其中身体姿态占 205 维，面部表情与手部占 286 维，文本嵌入为 512 维，音频特征为每帧 768 维，轨迹为每帧平面 2 维。文本分支把嵌入作记号做自注意力，序列条件分支则用交叉注意力关联输入序列与动作。速度向量含骨盆在横纵向的线速度与绕竖轴的角速度，经可微正运动学转为轨迹后接受二阶优化引导，并在每轮把速度分量写回身体预测，使其余关节适应轨迹。原文未披露帧率、扩散步数与延迟等部署数字。

### 按上下身划分的解耦去噪如何越迭代越协调

#### 与最近基线的改动与一秒样本的数据流

与加权求和基线相比，MOCO 保留了在原始动作空间直接操作的扩散基础，替换的是融合方式：不再把 2 个模型的整身预测加权平均，而是在每一步按身体部位分别生成再拼合。语音分支负责头部与手臂，文本分支负责脊柱与腿部，二值向量 \(I\) 在 205 维身体参数中为下身取 1、上身取 0，以逐元相乘实现部位选择。这种空间划分来自附录统计：语音自然驱动上身手势，文本主要影响下身位移，固定规则使解释性与可控性更强。

举例说明，取一个 N 帧的样本，身体带噪输入 \(b_t\) 为 \(N \times 205\)，细节带噪输入 \(d_t\) 为 \(N \times 286\)，两者相加对应每帧 491 维。文本条件为 512 维嵌入，音频条件为 \(N \times 768\) 的逐帧特征，轨迹为 \(N \times 2\)。文本流与音频流以同一 \(b_t\) 为起点分别预测干净动作，再按 \(I\) 取下身与上身拼出 \(b_{t-1}\)，细节流则独立预测。拼合后的整体动作经加噪成为下一步输入，使每一流都能在整体上下文中修正。原文未披露采样率与帧率，故此处以 N 帧表述，不假设每秒帧数。

#### 拼合后再加噪的直觉与边界

从统计直觉看，联合条件可近似为下身给定文本与上身给定音频的两项乘积，各流仍以整体 \(b_t\) 为条件，因而能在保持各自对齐的同时感知另一部位的状态。若掩码退化为全 1 或全 0，方法即退为纯文本或纯语音生成。若文本要求挥手而规则仍把上身判给音频，就会出现冲突，此时固定划分优先保证语音手势，文本对手臂的指令难以生效。逐步拼合后再加噪的意义在于把协调压力分散到每一步，而非留到最后一次硬拼接，从而减少错位与抖动。

训练侧 4 个去噪器分别在单模态数据上按去噪目标学习，文本与速度分支见过 HumanML3D 的多样位移，语音分支见过 BEAT2 的站立手势，彼此不共享权重以保留模态特性。推理侧为从 \(T\) 到 0 的迭代去噪，速度分支先完成再指导身体分支，细节分支在去噪结束后与身体动作合成为整体。原文未披露优化器学习率、批大小、层数维度、温度权重与采样步数，也未给出延迟与显存，复现时只能以冻结单模态模型加每步拼合的流程理解，不可脑补超参。

### 轨迹速度分支与大语言模型时间线如何处理复杂指令

#### 速度先行与损失引导

同步条件指文本与音频覆盖同一时间区间，如一边走一边说，异步条件则指不同条件占据不同时间区间，如先跪下再向前跑并穿插两段语音。直接把长文本整体送入模型难以处理复杂语义，拆成基本单元又会引入更多异步区间与过渡需求。MOCO 因此区分两种情形：同步时按上下身解耦去噪，涉及时序切分与轨迹时则引入速度分支与大语言模型生成的时间线，统一用掩码在每一步拼装。

轨迹控制不直接预测位置，而预测速度向量 \(v\)，包含骨盆横向线速度、纵向线速度与绕竖轴角速度。给定轨迹后，轨迹到速度去噪器先预测 \(\hat{v}_0\)，再经可微正运动学转为轨迹并计算与给定轨迹的差距，用二阶 LBFGS 优化器对 \(\hat{v}_0\) 寻优，使全局位移贴合目标。优化后的速度分量在身体生成的每轮迭代中替换对应位置，迫使剩余关节适应位移，从而实现跟随轨迹的语音手势，这是纯语音数据难以直接学到的能力。

#### 时间线规划与异步拼装

举例说明，面对跪下再向前走加两段音频这类输入，大语言模型按提示词把复杂文本拆为基本单元，补上起身等过渡，并给出每段的起止帧与负责部位，形成动作时间线。示例如跪下、从地面站起、向前跑分占脊柱与腿部，两段音频分占头部与手臂，各有起止时间。用户可手动改写该时间线。生成时按时间线为每个条件生成二值掩码，在每一步对相应帧区间调用文本或语音去噪器并逐元相乘求和，面部手部则在无音频区间以空条件保持连续，边界处用并行生成大内容的方法平滑过渡。

执行顺序上，速度分支的去噪先于身体分支完成，以保证每一步身体拼合时已有贴合轨迹的速度可用。细节分支与身体分支并行推进，最终将面部手部细节与拼合后的身体动作整合为整体输出。原文未披露大语言模型的具体型号与提示词全文、掩码生成的帧精度与过渡窗长度，也未给出分块流式或前瞻缓存设计，因此应理解为离线全序列迭代生成，不宜假设其实时性。

### 千片段基准上的双任务评测显示了哪些优势与代价

#### 基准构成与主结果

评测基于自建的 1,000 个测试片段，由 40 条聚焦下身位移的基础文本与来自 8 位说话人的 694 个音频片段组合而成，每个片段含两段文本与两段语音，并从 AMASS 与 BEAT2 中挑选对应动作作真值参考。该基准旨在考察组合一致性而非开放语义覆盖。文本侧用 FID+ 衡量分布真实性，R1 衡量文本检索命中，M2T 与 M2M 以余弦衡量对齐，方向分别为越低越好与越高越好。语音侧用 FID-A 衡量真实性，BC 衡量与语音节奏的同步，L1div 以平均 L1 距离衡量多样性。为公平起见，基线无法处理异步，因此均把文本区间与音频区间对齐为同步条件。

原文表 2 报告，在文本动作四项上 MOCO 优于所列 3 种基线：FID+ 为 0.862，对 0.985、1.335 与 1.593，R1 为 24.6，对 9.8、6.8 与 2.2，M2T 为 0.649，对 0.601、0.546 与 0.511，M2M 为 0.639，对 0.603、0.537 与 0.503。加权求和与伪文本在语音侧尚可但文本侧明显偏低，说明其难以兼顾。注重部位分离的 SynTalker 较前两者有所提升，但在 R1 与 FID-A 上仍不及 MOCO，原文将其归因于解耦不彻底与受语音数据重复模式影响的联合隐空间。另有仅文本的 STMC 经适配后文本分数接近，但自然度与同步性仍以 MOCO 为优。

#### 定性示例与主观评价

为直观理解协调效果，先看定性示例图。图中分 4 组，每组上栏为双段文本标签与双段浅蓝色波形，下栏为对应动作序列，颜色由浅至深表示时间先后。请先对照上栏两段文本的切换点，再看下栏位移与坐立变化的衔接，特别留意最右组左端的红框，下一段将逐组说明动作与失真。

[![原论文 Figure 4：Qualitative results. We visualize four samples generated by MOCO.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0157fa896103/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0157fa896103/figure-3.png)

*论文图 3：四组生成样本可视化：上栏文本与波形下栏动作序列深色靠后红框标出脚滑（原论文 Figure 4）。*

图面中组 a 为向前慢跑接逆时针绕圈走，组 b 为缓慢后退接右转，组 c 为后退坐下接快速后退，组 d 为转身坐椅接跑。每组人物排列均显示下身按文本位移而上身保持自然手势，组 c 的坐姿语音段尤为明显。组 d 左端红框标出局限：起身或坐下时脚应保持静止，但框内脚部出现滑动，导致不真实。该图同时说明固定划分在坐立转换的脚部接触约束上仍有不足，需后续以物理约束改进。

主观评价方面，原文表 4 报告与伪文本和加权求和相比，MOCO 在文本跟随上获得 99.0% 与 100.0% 的偏好占比，在节拍同步上获得 74.5% 与 83.0%，明显高于基线。与仅最后一步拼合的变体相比，身体协调偏好为 71.0%，时间流畅偏好为 44.8%，亦高于对照。另有 51 人参与的与 STMC 的成对偏好显示 MOCO 在音频同步与自然度上显著更优 ， p < 0.05。需注意听测规模与区间在正文节选未完整披露，解读时应以偏好占比为准，不换算为百分点差值。

### 部位掩码、权重共享与每步拼合各自带来什么变化

消融围绕三处设计展开：身体掩码决定上下身归属，权重共享决定模态是否共用参数，每步拼合决定协调发生在全程还是仅最后一步。掩码以 205 维二值向量实现，下身对应位置取 1，上身取 0，每步按规则拼合文本分支与音频分支的预测，再加噪进入下一步，使各分支在整体状态下修正。权重共享指文本到动作与语音到手势是否共用同一去噪器参数，每步拼合则强调迭代中互见整体状态。另引入过渡平滑率衡量边界连贯，定义为过渡窗内平均帧间速度与非过渡区平均速度之比，越低表示过渡越平滑。该比值与文本语音指标共同判断改动是提升对齐还是仅迎合某一数据偏好。

掩码方面，原方案以上身头部手臂归音频、下身脊柱腿部归文本取得平衡，FID+ 为 0.862，R1 为 24.6，动作到文本相似度亦保持高位。变体一把脊柱划给音频后 FID+ 升至 0.921，R1 降至 22.4，语音侧未见明显增益，说明脊柱更宜随下身文本运动。变体二把腿与脊柱划给音频后 FID+ 升至 1.234，R1 降至 7.9，节拍一致性亦下降，虽语音真实感指标降至 2.19 看似变好，但原文指出这源于语音数据多为原地站立的偏好，整体仍退化。两组对比支持语音管上身、文本管下身的划分，也说明基准文本包含行走坐立转身等多样下身动作，难以由站立手势数据驱动。

权重共享方面，变体三在保持掩码与逐步拼合不变时共用参数，R1 降至 22.1，语音真实感指标由 3.83 升至 4.24，文本到动作相似度亦回落，说明共用会抹掉模态特性。文本分支依托语义令牌的自注意力，音频分支依托序列交叉注意力，训练数据亦分别来自文本动作集合与语音手势集合，共用难以兼顾两种分布。每步拼合方面，变体四仅在最后一步拼合，过渡平滑率升至 1.17，远高于完整模型的 0.90，出现时间断裂与身体不协调，主观上身体协调与流畅性亦更低。变体三过渡平滑率虽略低，但文本跟随与语音真实感均受损，表明单看平滑不能代替对齐。原文未消融学习率、引导强度与优化步数等超参，因此归因仅限上述三处，不宜外推至其他模块。

### 固定划分、受控评测与复现前提如何影响选型

#### 固定分工的取舍与时间线调节

固定划分在冲突语义下会失效，例如文本要求挥手时，上身仍被判给音频，模型无法跟随文本的手臂指令。该划分源于语音主导上身、文本主导下身的观察，附录以统计支撑，但在重叠动作上必然取舍。原文允许用户经运动时间线改写部位归属以缓解，但非自适应分配，仍需人工指定。定性示例中坐立时的脚滑亦暴露缺少脚部接触约束，脚应静止却滑动，说明空间规则未覆盖物理真实性，未来需残差混合或上下文感知融合。执行上，每步去噪先让文本分支与语音分支各自从当前整体噪声预测干净身体动作，再按上下身掩码拼合，拼合后加噪作为下一步输入，使各分支在整体语境中逐步协调。面部与手部细节由独立语音细节分支补充，在无语音区间以空条件维持时间连续。

#### 受控基准与轨迹执行的依赖

基准本身为受控组合一致性而设，用 40 条下身模板与 8 位说话人的 694 段语音组合成 1,000 片段，每片段含两段文本与两段语音，便于重复比较跨模态冲突，但不覆盖开放语义。原文明确不声称对任意文本音频对的泛化，选型时不应把受控条件下的优势直接外推到开放场景。轨迹控制先以骨盆平面线速度与绕垂直轴角速度预测速度，再以可微正向运动学函数对齐给定轨迹，并将速度分量代回身体姿态生成，使其余关节适应轨迹走向，依赖给定轨迹质量，未展开噪声轨迹或长时漂移的定量分析。

#### 公开状态与工程选型

复现前提上，原文称代码将在项目网页发布，现有第三方记录显示该链接当前可达，但仅证明论文提及该地址，不证明作者已公开权重、数据与可运行系统。训练硬件、耗时、优化器超参与推理延迟、吞吐与显存等原文未披露，附录虽提及统计推导、提示词设计、可配置时间线、加权失衡分析、复杂度与基准细节，但具体数值未完整给出。建议以冻结单模态模型加每步拼合的流程复现，并对照补充视频观察差异，不虚构听感或网址。

工程上，若需同时满足行走坐立与语音手势，且能接受固定上下身分工，该框架比加权平均更合适，尤其在文本跟随要求高时。用户研究中文本跟随与节拍同步的偏好亦指向同一点，说明解耦去噪兼顾了两端。若文本涉及大量上身语义或脚部接触要求严格，需额外配置时间线或后处理接触约束，并预留人工试看。若仅需纯语音站立手势，单模态模型已够，不必引入多分支迭代的额外开销，选型应以时间线可配性与试看成本为依据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与帧率步长码率，动作表示为每帧 491 维含身体 205 维与细节 286 维，文本嵌入 512 维音频特征每帧 768 维轨迹每帧 2 维，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：HumanML3D 的 14,616 个动作与 44,970 条描述共 5,371 个词与 28.59 小时中仅用 AMASS 部分以对齐 SMPL-X 参数，BEAT2 共 60 小时 25 位说话人中选用编号小于 10 的子集共 10.15 小时训练，自建多模态基准含 1,000 个片段由 40 条下身文本与 694 个音频片段组合而成每片段含两段文本与两段语音
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量训练步数与耗时，附录提及各部件计算复杂度但本次证据未给出具体数值，推理硬件亦未说明
- **核心超参数与配置**：变换器去噪器配合无分类器引导强度，方差计划与 LBFGS 二阶优化做轨迹引导，文本用 CLIP 编码音频用 Wav2Vec2 编码，学习率批大小层数维度码本温度与损失权重等原文未披露
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐与显存，推理为从高噪声到零的迭代去噪且速度分支先完成再指导身体分支，细节分支最后融合为整体，采样步数与分块缓存等原文未披露
- **开源产物与协议状态**：原文称代码将在项目网页发布，本次收到的第三方记录显示该链接当前可达但仅证明论文提及该链接不证明作者已开源，权重下载数据许可与可直接运行系统等原文未明确说明
- **附录与补充材料要点**：附录含空间划分统计去噪推导提示词设计可配置时间线加权失衡分析计算复杂度用户研究与 STMC 对比及基准细节，另有补充视频展示与基线对比及脚滑等失效案例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.1/10** | 创新 7.2/10 | 技术严谨 6.5/10 | 实验充分 6.9/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4899`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4899) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7905.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：每步按身体部位解耦去噪并重新加噪融合，无需对齐多模态数据即可实现语音文本并发控制。

- 核心优势：文本到动作四列全面领先可比基线，FID+以0.862与R1以24.6大幅超越SynTalker的0.985与9.8。

- 核心优势：四组直接消融验证空间划分与每步融合因果必要性，仅t=0合并时TSR从0.90升至1.17并伴随时序断裂。

- 主要短板：语音侧FID-A以3.83与BC以2.72均未领先加权求和，轨迹控制仅定性展示无误差量化，用户研究无MOS与置信区间。

- 主要短板：表3中Variant2的BC以2.75略高于完整模型的2.72，与正文称显著降低节拍一致性的表述存在张力。

- 主要短板：引导强度s取值与编码器冻结状态未说明，学习率批量优化器硬件时长缺失，附录B推导与附录F复杂度未提供。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
