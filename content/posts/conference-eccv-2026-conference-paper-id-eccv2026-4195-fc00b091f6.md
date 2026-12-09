---
title: "VoCa: Unified Autoregressive Modeling for Talking Audio-Video Generation"
date: 2026-11-29
draft: false
description: "VoCa 以冻结语言模型为共享自回归状态并发驱动语音与视频解码器，在音频驱动基准上取得身份与视觉保真优势并改善口唇同步，代价是三阶段训练与蒸馏开销及仅限单说话人验证。"
tags: ["自回归模型", "扩散模型", "音视频生成", "语音驱动人像视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "VoCa：用共享自回归状态同时生成语音与会说话的人像视频"
paper_digest_original_title: "VoCa: Unified Autoregressive Modeling for Talking Audio-Video Generation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4195"
paper_digest_workbench_source_sha256: "4381d00f46b3cfbea0f5831c1d6a08c9bc59a0d40481457b2a69b3060f2cc463"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4195"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4895.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "VoCa 以冻结语言模型为共享自回归状态并发驱动语音与视频解码器，在音频驱动基准上取得身份与视觉保真优势并改善口唇同步，代价是三阶段训练与蒸馏开销及仅限单说话人验证。"
paper_digest_reader_sections: [{"heading":"从文本到会说话人像：级联流程为何出现误差累积与失同步","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"VoCa 统一自回归全景：共享状态如何同时驱动语音与视频","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语音精炼器与因果扩散变换器：声学线索如何变为唇动与手势","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练与滚动窗口蒸馏：双向扩散如何变为因果流式生成","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"音频驱动基准与主观评价：视觉保真与口唇同步的收益与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"共享表示与精炼器消融：语义与声学缺一时的退化位置","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现核对：单说话人、动态背景与开源状态的适用范围","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhuofan Zong"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jiale Yuan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yufei Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Dongzhi Jiang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Hao Shao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zimu Lu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ke Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yunqiao Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Mingjie Zhan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Hongsheng LI"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"53336850f2bd2bb0304f7dd0b4ec1ea0745d64ed4c244b9156c82667910335ba","url":"/audio-research-portal/client/papers/2026-11-29/conference-fc00b091f60a5d8584f14a83/citation.bib"},"citation.json":{"sha256":"4e2cedca0571ea826b20d18abf6c302b9446114f9e1ce1e37f1e59a4b274b7e4","url":"/audio-research-portal/client/papers/2026-11-29/conference-fc00b091f60a5d8584f14a83/citation.json"},"citation.ris":{"sha256":"fcfd24634edaa872493de7ae989ae176a116af4356be25941cf2475896fba7af","url":"/audio-research-portal/client/papers/2026-11-29/conference-fc00b091f60a5d8584f14a83/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"71db8690250af84a137e04a0621413a171fd394ee6ae99bb63c7301d9afbbe4d","url":"/audio-research-portal/client/papers/2026-11-29/conference-fc00b091f60a5d8584f14a83/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4195"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4195"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4895.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9e9af7b9bbb03573ba7db0c0609cecba9ce5b0e81cb5794ef72194d268cdd19c"
paper_digest_api_reader_plan_sha256: "b314c4baec2542f0036c62319e783859b4a478b7389007323bf3c99c88ff433a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "316f246333ac369ce63f6d510ca5b644fdea719b5a84201d49964a9fefe1f141"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5d5b5fcfa3bd6baed7e30df2719f6bfd1a9bee189e29374f93eb167cca2f670d"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "93bb6975598c165c06a7adda1b272c0422f7e0032d1ce7b892fe06e67a0f0b5d"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "自回归模型"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 VoCa：用共享自回归状态同时生成语音与会说话的人像视频

> 英文题目：*VoCa: Unified Autoregressive Modeling for Talking Audio-Video Generation*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4195`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4195) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4895.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.1/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zhuofan Zong：机构信息未能从会议 PDF 纯文本可靠映射
- Jiale Yuan：机构信息未能从会议 PDF 纯文本可靠映射
- Yufei Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Dongzhi Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Hao Shao：机构信息未能从会议 PDF 纯文本可靠映射
- Zimu Lu：机构信息未能从会议 PDF 纯文本可靠映射
- Ke Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Yunqiao Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Mingjie Zhan：机构信息未能从会议 PDF 纯文本可靠映射
- Hongsheng LI：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 说话人音视频生成需要从文本转录与 1 张参考图像同步产生语音波形与说话人视频，输出须在口型、表情、手势与身份保持上严格对齐。主流级联路线先用文本到语音模型合成音频，再以音频驱动人像，合成误差会向后累积并引入额外时延，且视觉运动只以声学为条件，难以利用文本语义与韵律上下文。近期端到端双主干方案为音频与视频各训练一条扩散分支，训练开销大，又因缺少内置语言模型而需外挂语言模型满足交互需求。现有工作多缺乏按步推进的自回归协同能力，难以在流式场景下保持双流时间锁定。

**核心思路与方法架构：** 与最接近的双主干端到端基线相比，VoCa 的实质增量是用 1 个 3B 参数语言模型统一产生共享表征，并以语音解码器与视频解码器并行解码取代从零训练独立音频分支。输入 1 段文本与 1 张参考图像后，基于 Higgs-Audio-v2 初始化的语言模型逐词元自回归输出离散音频词元与对应隐藏状态，两者构成共享表征并进入长度固定的统一主动窗口，旧表征滑入历史窗口。语音分支以基于 DAC 的改进 RVQGAN 将词元还原为时域波形，可整句一次解码或仅解码主动窗口以保持并行同步。视频分支先经语音精炼器将语言模型表征线性插值到视频帧网格，再经一维卷积残差堆叠增强节奏与重音线索，并与隐藏状态拼接后经两层步长为 2 的时域卷积压缩及多层感知机映射为扩散条件向量，逐帧索引对齐。基于 Wan2.1-1.3B 与 Wan2.2-5B 的 3D 变换器在变分自编码器隐空间中运行，因果自注意力只访问当前帧与缓存的全局与局部上下文，音频交叉注意力限定单帧只看同一时刻的精炼输出，身份交叉注意力分别注入 DINOv2 整体外观与 InsightFace 面部几何特征并相加。三阶段训练中对齐预训练冻结语言模型与语音解码器，联合微调更新语言模型与视频解码器并冻结语音解码器，蒸馏阶段仅更新视频解码器。主动去噪窗口时长与语言模型主动窗口严格对齐，统一采用 5 个区块、每区块 3 个隐帧的滚动设置，参考图像编码为初始干净块并缓存为全局锚点，从而在每一步从同一自回归状态并发产生音频与视频。

**关键实验与核心代价：** 在 HDTF 数据集的音频驱动评测中，VoCa 的 Sync-C 得分为 8.054，高于 V-Express 的 7.744，FID 为 33.020，低于 Hallo 的 35.830，FVD 为 36.930，低于 Hallo 的 37.060，IDC 为 0.982，略高于 Hallo 的 0.981。在 CelebV-HQ 数据集上，VoCa 的 FID 为 44.480，低于 Hallo3 的 44.750，Sync-C 为 4.769，高于 HunyuanAvatar 的 4.494，FVD 为 91.170，低于 Hallo3 的 91.410。在 RAVDESS 数据集上，VoCa 的 FID 为 13.160，低于 EchoMimicV3 的 15.090，Sync-C 为 5.636，高于 HunyuanAvatar 的 5.214，但 FVD 为 48.710，高于 EchoMimicV3 的 44.360，未能保持全面领先。人工主观方面，40 名参与者在 0 到 5 分量表上给 VoCa 打出 4.46 分，高于 EchoMimicV3 的 4.02 分、Hallo3 的 3.64 分与 FantasyTalking 的 3.45 分，论文未报告 UTMOS、DNSMOS、NISQA 等神经代理指标，也未给出音频质量客观分数。主导收益的消融显示，同时使用音频词元与隐藏状态的 Sync-C 为 6.082，高于仅词元的 5.799 与仅隐藏状态的 3.773，移除辅助蒸馏损失后 Sync-C 从 6.082 降至 4.782。文本驱动音视频生成的 Verse-Bench 结果仅称见补充材料，正文未给出可核对数字。代价方面，训练使用 64 张 NVIDIA H800 GPU，全局批量为 64，论文未披露推理时延、RTF 或吞吐实测，少步蒸馏的加速效果仅以方法描述给出。

**适用边界与深读导览：** 结论成立前提是单说话人近景或半身口播场景，训练已剔除多说话人片段，动态背景与多风格角色仅以定性图示展示，未做量化。固定提示词 the person is talking 与训练描述性标题不匹配也被作者承认为性能不利条件，长时漂移与实时交互时延均未在正文验证。欲深究流匹配目标、辅助蒸馏与分布匹配蒸馏公式及窗口划分细节，可查阅下方方法概述和架构与细节详述对应章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从文本到会说话人像：级联流程为何出现误差累积与失同步

会说话人像生成的输入是文本转录与一张参考图像，输出是时间锁定的两路信号，一路是连续语音波形，一路是与之同步的人脸与上身视频。传统做法是音频驱动，即给定真实语音与身份图像，用扩散模型合成跟随声学的唇动与表情。当只有文本而无音频时，系统退化为级联，先用语音合成产生音频，再把合成音频送入音频编码器驱动视频。

#### 音频驱动与级联为何失配

级联的瓶颈来自两阶段独立优化与条件信息丢失。第一阶段的韵律与发音误差会直接传入第二阶段并被放大，同时两遍推理带来额外延迟。更关键的是视频分支只看到声学特征，看不到文本语义与情感上下文，因此难以产生与语义匹配的头部运动与手势，容易出现唇动抖动与动作漂移。原文用固定简单提示评测时也承认训练测试描述失配会降低性能。

近期端到端双主干设计试图一次生成音频与视频，例如 Ovi 对音频与视频各用一套扩散变换器并在每层双向交叉注意力融合，OmniTalker 强调实时文本驱动。这类设计需要从零训练专用音频分支，数据与算力开销大，且模型内部没有内置语言模型。面向交互应用时仍需外挂语言模型理解对话，实际上把刚去掉的级联又接了回来。

#### 以语言模型为核心的同步生成

VoCa 的切入点是把语言模型直接作为生成核心。语言模型自回归地把文本映射为共享表示，其中离散音频口令携带节律与咬字细节，隐状态携带语义与情感上下文。语音解码器与视频解码器同时消费同一活跃窗口，因此每一时刻的唇形、表情与波形来自同一状态，从结构上减少中间转写与重编码环节，为流式生成保留因果性。

为让同一共享表示同时驱动声音与动作，视频分支增设语音精炼器，先把语言模型表示插值到视频帧网格，再经一维卷积残差堆叠增强节律与重音线索，并与隐状态拼接压缩为逐帧条件。推理时语言模型输出与视频潜变量划分为历史窗口与活跃窗口，去噪窗口时长与活跃窗口严格对齐，活跃窗内帧只关注自身、时序上下文与本窗共享表示，从而把双向扩散变换器改造为因果结构并保持音画锁定。

身份与口型约束进一步分工。音频注意力让每一帧空间口令只关注对应时刻精炼输出，既防止未来信息泄漏，又降低全序列交叉注意力的开销。身份侧用视觉编码器捕捉整体外观与面部几何，经解耦交叉注意力相加注入各变换器块，使服装风格与面部结构在动态背景下保持稳定。参考图像与起始数帧作为全局时序上下文，最近生成窗口提供局部时序上下文，去噪时兼顾两者以保持连贯。

### VoCa 统一自回归全景：共享状态如何同时驱动语音与视频

与最近基线相比，VoCa 的实质增量是保留并复用公开语音语言模型，而不从零训练音频主干。语言模型与语音解码器初始化自 Higgs-Audio-v2，语言模型底座为 3B 参数规模并带有轻量双前馈结构，语音解码器基于 DAC 的改进残差向量量化实现。视频侧采用 Wan 系列的变分自编码器隐空间与 3D 变换器，提供 1.3B 与 5B 两种规模，训练分辨率最高达 832 × 480 像素，片段时长在 2 秒至 7 秒之间均匀采样。

为看清 3 种范式的结构差异，先观察原图三栏布局的像素内容。左侧级联栏顶部为说话人口令气泡，经语音合成模型得到波形图标，再向下进入音频编码器与视频扩散分支。中间双主干栏同一口令同时进入上下两个扩散分支，分支之间画有双向融合箭头。右侧 VoCa 栏同一口令先进入语言模型，再分叉为音频解码器与视频解码器并标注自回归，黄色小方块表示滚动的共享表示。

[![原论文 Figure 1：We compare VoCa with other talking audio-video generation paradigms, including cascaded and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/b8657724aef5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/b8657724aef5/figure-1.png)

*论文图 1：三种范式对比：级联流程、双主干融合与 VoCa 共享自回归并发解码（原论文 Figure 1）。*

该图后半的教学含义是中间环节数量决定了同步难度。级联栏多出一次合成与一次重编码，误差与延迟在此累积。双主干栏虽为端到端，但音频分支从零训练且仍需外部语言模型才能交互。VoCa 栏把语言能力内建为共享状态，语音与视频在每一步并发产生，因此视觉运动同时对齐说了什么与如何说，这也是后文语音精炼器与窗口机制要保障的核心性质。

以贯穿全文的示例“Relax, I am cool.” 跟踪 1 秒信号流更直观。原文未披露采样率、帧率与码率具体数值，维度缺失处如实说明。第一步文本口令进入语言模型，第二步逐个产生离散音频口令与其对应隐状态，第三步新表示进入固定长度的统一活跃窗口，最旧表示移入历史窗口。第四步活跃窗口同时送入语音解码器与视频解码器，第五步分别得到波形采样与去噪后视频帧，两者在窗口时长上严格对齐。

### 语音精炼器与因果扩散变换器：声学线索如何变为唇动与手势

语音精炼器的任务是弥合语义鸿沟。语言模型的离散音频口令面向波形重建优化，声学细节丰富而语义偏弱，直接驱动视频会导致对齐不准。精炼器先用线性插值把语言模型表示对齐到视频帧网格，再经一维卷积残差堆叠增强节律与重音等线索。增强后的口令特征与音频隐状态拼接，后者提供话语级语义与音色上下文，再经两层步长为 2 的时间卷积压缩并由多层感知机映射到扩散条件空间，第 i 个条件向量只用于去噪第 i 个视频隐变量。

为跟踪从语言模型到双解码器的数据分叉，先阅读总体结构图的像素层次。顶部为示例文本与 5 个浅蓝文本方块，下方浅绿长条为语言模型。模型下方为两行红黄方块，左侧绿框为历史窗口，右侧红框为活跃窗口，上行红色为音频隐状态，下行黄色为音频口令。两条黑色箭头分别指向米色视频解码器与浅蓝语音解码器，底部为连续视频帧与波形图标，右侧图例区分 8 类颜色与红色注意力箭头。

[![原论文 Figure 2：Architecture of VoCa.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/b8657724aef5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/b8657724aef5/figure-2.png)

*论文图 2：VoCa 总体结构：文本经语言模型进入历史与活跃窗口再并发解码（原论文 Figure 2）。*

该图左侧虚线框解释了视频侧的因果执行细节。自上而下为语音精炼器、变换器与自回归推理，框内下方小方块用深浅绿色表示全局与局部时间上下文，用灰蓝渐变表示含噪程度不同的输入帧，用浅蓝表示已去噪干净帧，红色弧线表示当前帧只注意自身与两类上下文。这种画法对应正文的键值缓存与滑动去噪窗口，即参考图像与初始帧作为全局锚点，最近生成窗口作为局部锚点，活跃去噪窗口内相邻帧被赋予渐增噪声水平。

扩散变换器在 Wan 结构上增加因果与交叉注意力。每块先对当前帧与缓存过去帧做因果自注意力，再对文本提示与参考图像做交叉注意力，最后经前馈网络输出。音频注意力被严格限制为逐帧局部，某帧空间口令只看同一时间索引的精炼输出，既阻止未来信息泄漏，也降低全序列注意力的计算与显存开销。身份注意力则解耦注入，DINOv2 捕捉服装与整体外观，InsightFace 捕捉面部几何，两路交叉注意力输出相加后保留身份。

### 三阶段训练与滚动窗口蒸馏：双向扩散如何变为因果流式生成

第一阶段为对齐预训练，冻结语言模型与语音解码器，只优化视频解码器。主损失为流匹配，给定干净视频隐变量 \(x_0\) 与高斯噪声 \(x_1\)，在时刻 \(t\) 构造插值 \(x_t\) 并预测速度向量，条件包括语言模型共享表示与参考图像特征。辅助损失把 HuBERT 各层表示经平均池化后的目标特征蒸馏到精炼器中间口令，以补充重建导向口令缺失的音素与语言监督，两项权重 λ1 取 1，单个与全部条件同时随机丢弃概率均为 0.05。

第二阶段为联合微调，同时优化语言模型与视频解码器，冻结语音解码器。目标一是视觉流匹配损失，目标二是音频交叉熵损失，即给定文本与历史口令预测当前离散音频口令，训练时对口令预测采用延迟模式以提升音频质量。视频侧采用教师强制与因果掩码，把整段帧序列切为多个不重叠块，每块含连续若干帧，当前块只能注意自身与历史块，严格防止未来泄漏，两项权重 λ2 取 0.25。

第三阶段为分布匹配蒸馏，把多步视频解码器蒸馏为少步因果生成器，使视频块发射速率与语言模型音频流匹配。此时冻结语言模型与语音解码器，只更新视频解码器。隐序列被切为每组 K 个隐帧的块 B，参考图像经变分自编码器编码为初始干净块 B0 并缓存，首个生成块变干净后与 B0 共同构成全局上下文。滚动时活跃窗口内最多 M 个相邻块被赋予由早到晚渐增的噪声，新块从纯噪声进入，最早块定稿后写入干净缓存，非采样相位的窗口与缓存更新均停止梯度。

推理执行路径与训练因果结构一致。参考图像与若干初始帧为全局时间上下文，最近生成的窗口为局部时间上下文，活跃去噪窗口时长严格等于语言模型的统一活跃窗口。原文统一活跃窗口为 5 组，每组含 3 个隐帧。语音解码器有两种模式，整句单遍解码质量更好，仅解活跃窗口则与视频保持严格并行同步。原文未披露延迟、首次音频时间与实时率实测，因此流式优势目前为结构设计结论而非部署实测结论。

### 音频驱动基准与主观评价：视觉保真与口唇同步的收益与代价

评测协议需先交代公平性前提。音频驱动任务在 HDTF、CelebV-HQ 与 RAVDESS 上各随机抽 300 段视频，视觉保真用 FID（帧级分布差距，越低越好）与 FVD（序列时间连贯，越低越好），身份保持用 IDC（身份一致性，越高越好），音视对齐用 Sync-C（基于 SyncNet 的口唇同步分，越高越好）。为快速公平比较，所有方法统一用简单提示与真实音频输入，但该提示比训练描述更简略，原文明确指出这种失配可能拉低自身性能。

为直观比较唇形与身份保持，先观察人脸对比图的像素排布。中间竖列为两张参考图像，上方为深色背景男性，下方为浅蓝背景女性，灰色箭头分别指向右侧与左侧帧序列。左侧为女性 7 行 5 列，行标签自上而下为 Hallo3、EchoMimicV3、FantasyTalking、OmniAvatar、HunyuanAvatar、本文方法与真实视频。右侧为男性 7 行 5 列，行列结构与左侧对应。

[![原论文 Figure 3：Comparison of talking-face generation results.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/b8657724aef5/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/b8657724aef5/figure-3.png)

*论文图 3：会说话人脸对比：多方法在同一参考身份下的连续帧口型与身份保持（原论文 Figure 3）。*

结合像素可见，本文方法行在两组身份下口型开合节奏与真实视频行更接近，背景建筑与旗帜边缘保持稳定，面部几何漂移较小。对比行中可见差异，例如 OmniAvatar 在女性组出现背景明显变暗，HunyuanAvatar 首帧张口幅度偏大，EchoMimicV3 与 FantasyTalking 在部分帧的唇形闭合位置与真实帧存在偏移。该图为定性示例，不能证明所有样本与全部指标全面领先，需与主表与主观评价共同阅读。

原文的定量结论成立前提较明确。在 IDC、FID 与 FVD 上 VoCa 报告为最优，且 5B 视频底座版本超越使用更大 14B 底座的 FantasyTalking，说明自回归端到端设计可匹配专用模型。文本驱动音视频的 Verse-Bench 结果只在补充材料展开，正文未给数字。40 人参与的 0 分至 5 分主观评价中 VoCa 平均 4.46 分，高于 EchoMimicV3 的 4.02 分、Hallo3 的 3.64 分与 FantasyTalking 的 3.45 分，但原文未报告方差与置信区间，也未报告语音质量客观分，因此自然度优势为小样本主观结论。

### 共享表示与精炼器消融：语义与声学缺一时的退化位置

共享表示消融比较了 3 种变体，即只用离散音频口令、只用隐状态与两者并用。只用口令保留了细粒度节律与咬字，但缺乏话语级语义，非语言行为表现力不足。只用隐状态保留了丰富语义上下文，但丢失细节声学线索，导致口唇对齐严重下降。两者并用取得总体最优，说明唇动同步更依赖离散声学细节，而表情、手势与头部运动更依赖隐状态语义，两路信息在精炼器拼接后互补。

辅助蒸馏损失消融围绕权重 λ1 展开。去掉该损失时唇音对齐下降，说明仅靠视觉流匹配不足以把重建导向的音频口令拉向音素可辨的语义空间。权重取 1 时视觉质量与唇动精度总体最优，权重增至 2 时视觉保真略有受损。原文据此认为默认权重有效且无需精细调参，但该结论仅在所用 HuBERT 层平均与均方误差设定下成立，未验证其他语音自监督特征或对比损失是否带来更大增益。

精炼器深度消融比较 0 层、2 层、4 层、6 层与 8 层一维卷积残差堆叠。层数减少时音频表示逐步变弱，对齐精度与视觉连贯性同步下降，6 层达到总体最优，8 层指标基本持平略有波动。这一趋势说明深层时序卷积有助于捕捉重音与协同发音等长程线索，但超过一定深度后收益趋平。原文未消融时间压缩步长、注意力约束范围与身份双编码器，归因完整性仍有缺口。

综合 3 组消融可以定位代价来源。同步收益主要来自双表示拼接与 HuBERT 蒸馏，而非单纯增大视频底座。6 层精炼器与联合微调带来额外参数与训练复杂度，第三阶段蒸馏虽减少推理步数，但训练本身需要维护真实分数模型与伪造分数模型交替更新。若缺失任一对齐部件，模型会退化为有声无形准或有形无神态，这是复现与选型时应优先检查的环节。

### 假设边界与复现核对：单说话人、动态背景与开源状态的适用范围

VoCa 的有效假设边界首先是单说话人。训练明确剔除多人片段，评测也围绕单人参考图像展开，未验证多人对话、遮挡、极端侧脸与长时问答下的身份与同步稳定性。定性部分展示了森林火光、雷雨、海滩、雨伞、半身吉他与播客话筒等动态背景与上身手势，但这些为示例帧序列，未给出对应指标与失败率，不能等同于复杂场景的定量鲁棒性保证。

#### 训练配置决定的复现门槛

训练语料混合 Hallo3、CCv2、CelebV-Text、MEAD 与 SpeakerVid 五部分，视频描述由 Qwen2.5-VL-7B 生成，语音转录由 Whisper-Large-v3 得到，多人片段已剔除。视频解码器基于 Wan2.1-1.3B 与 Wan2.2-5B 两档基座实现，训练采用多尺度采样，帧分辨率最高至 832 × 480 像素，片段时长在 2 秒至 7 秒之间均匀抽取，统一活跃窗口为 5 个分块，每块含 3 个潜帧。损失权重分别取 1 与 0.25，单项与全部条件信号各以 0.05 概率随机丢弃以提升鲁棒性。上述采样与窗口设置决定了显存与数据准备方式，复现时需同等核对划分与许可。

未验证的部署条件集中在音频与延迟两侧。原文未披露采样率、码率、信噪鲁棒性，也未报告语音自然度、说话人相似度与可懂度等音频指标，因此会说话人像中的说话部分缺乏独立评价。流式设计虽在结构上对齐了活跃窗口与去噪窗口，但实时率、首次延迟与长序列漂移均无实测，64 卡训练配置与多尺度采样也意味着复现门槛较高，工程选型时应把延迟实测作为前置条件。

#### 资源表述与选型对照

复现核对需区分三件事。第一是代码是否开源，第二是权重是否提供下载，第三是系统是否可直接运行。原文仅称接受后发布代码与模型，本次未发现经可用性验证的作者资源，不应表述为已公开或当前可用。训练依赖的 Hallo3、CCv2、CelebV-Text、MEAD 与 SpeakerVid 需自行核对许可与划分，Qwen 生成描述与 Whisper 生成转录的误差也会进入训练条件。

三阶段训练分工也有助于判断适配成本。第一阶段冻结语言模型与语音解码器，只训练视频解码器以弥合音频中心表示与视觉动作之间的语义落差，并以自监督语音表示蒸馏增强语义。第二阶段联合微调语言模型与视频解码器，兼顾离散音频口令预测与视觉流匹配。第三阶段冻结语言模型与语音解码器，只蒸馏视频解码器为少步因果生成器。若要在已有语音合成与人像驱动流程上选型，建议按问题匹配度决策。当输入只有文本且需要同步手势与表情时，统一自回归路线减少了中间音频文件与重编码环节。当已有高质量真实音频且只做唇动驱动时，专用音频驱动模型可能更轻量。试听与试看应重点对照口型闭合时刻、背景闪烁与手部变形，若发现长时漂移或多人混淆，则已超出本文验证范围。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率、码率与跳帧步长，仅披露视频分辨率最高 832 × 480 像素、片段时长 2 秒至 7 秒、统一活跃窗口为 5 组、每组含 3 个隐帧。
- **训练与评测数据**：训练语料合并 Hallo3、Casual Conversations v2、CelebV-Text、MEAD 与 SpeakerVid，剔除多人说话片段，视频描述由 Qwen2.5-VL-7B 生成，转录由 Whisper-Large-v3 生成，评测用 HDTF、CelebV-HQ、RAVDESS 各 300 段视频。
- **算力与训练耗时**：在 64 张 NVIDIA H800 GPU 上训练，全局批量为 64，采用多尺度采样，原文未披露训练步数、总耗时与单卡显存占用。
- **核心超参数与配置**：视频底座为 Wan2.1-1.3B 与 Wan2.2-5B，语言模型为 3B 参数 Llama 3.2 扩展的 Higgs-Audio-v2，损失权重 λ1 为 1、λ2 为 0.25，条件随机丢弃概率均为 0.05。
- **推理速度与部署开销**：原文未披露 RTF、TTFA、吞吐与显存实测，仅说明第三阶段蒸馏减少每组去噪次数以匹配语言模型音频流速率，语音解码器支持整句单遍与窗口流式两种模式。
- **开源产物与协议状态**：原文称接受后发布代码与模型，本次未发现经可用性验证的作者资源链接，尚不能视为已公开，补充材料中的 Verse-Bench 细节未在正文展开。
- **附录与补充材料要点**：原文未设独立附录证明，正文称文本驱动音视频结果详见补充材料，消融覆盖共享表示、辅助蒸馏权重与精炼器深度，未报告方差、置信区间与失效案例汇总。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 6.2/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.1/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4195`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4195) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4895.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以3B语言模型共享表征并行驱动语音与视频解码，统一主动窗口严格对齐实现因果同步。

- 核心优势：在HDTF上Sync-C达8.054超越次强基线且FID/FVD/IDC全面领先，并在CelebV-HQ保持领先优势。

- 核心优势：直接消融显示双路共享表征与辅助蒸馏不可或缺，移除后Sync-C从6.082大幅降至4.782。

- 主要短板：缺少UTMOS/DNSMOS等音频客观评分且Verse-Bench正文无可核对数字，主观听测缺置信区间与盲测协议。

- 主要短板：宣称流式并行同步与蒸馏加速却未披露推理时延RTF或吞吐实测，仅为方法描述。

- 主要短板：RAVDESS上FVD差于基线且8层精炼器部分指标更优，与6层整体最优及全面领先表述存在口径差异。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
