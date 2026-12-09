---
title: "JoVA: Unified Multimodal Learning for Joint Video-Audio Generation and Editing"
date: 2026-11-29
draft: false
description: "针对视频音频生成与编辑任务分散且细粒度音画对齐困难的问题，JoVA 以双分支联合自注意力统一四类任务，在 JoVABench-Gen 上以 LSE-C 6.70 领先并在 Verse-Bench 域外保持优势，代价是依赖约 3,000,000 对合成数据与两阶段训练且暂缺人工听测支撑。"
tags: ["基准测试", "注意力机制", "多模态学习", "音视频生成", "语音编辑"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一视频音频生成与编辑的联合建模"
paper_digest_original_title: "JoVA: Unified Multimodal Learning for Joint Video-Audio Generation and Editing"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4518"
paper_digest_workbench_source_sha256: "29dc8956c95e04ce77547697c791dcd53f32adc610ca2af2ca0bd7a75314a4ae"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4518"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6308.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视频音频生成与编辑任务分散且细粒度音画对齐困难的问题，JoVA 以双分支联合自注意力统一四类任务，在 JoVABench-Gen 上以 LSE-C 6.70 领先并在 Verse-Bench 域外保持优势，代价是依赖约 3,000,000 对合成数据与两阶段训练且暂缺人工听测支撑。"
paper_digest_reader_sections: [{"heading":"分散任务与细粒度对齐困难构成统一生成的核心矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支联合自注意力如何取代专用融合模块","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"通道拼接与口部区域监督怎样兼顾效率与对齐","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"约 3,000,000 对数据的两条构建流程与两阶段训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"联合生成与编辑在三项基准上的总体表现与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"口部损失权重与融合方式的归因检验","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与可复现性核对及选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xiaohu Huang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Haoyang He"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Hao Zhou"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Qiangpeng Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Min Zheng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kai Han"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"7b0816f368df74a3b3c792f5ab6ac18ccfbf2e2f06fffc93303555040065dc02","url":"/audio-research-portal/client/papers/2026-11-29/conference-503cdc9739ee151c80eb4634/citation.bib"},"citation.json":{"sha256":"f8906fa5e66e327937a9e0bc324c4c14eb6bae9cab5aab5dafdbd7c6ba51b1fb","url":"/audio-research-portal/client/papers/2026-11-29/conference-503cdc9739ee151c80eb4634/citation.json"},"citation.ris":{"sha256":"8dec5072e46b0cc8297f9208c906f627a298cdafb1a50cc96f3606b2989090f1","url":"/audio-research-portal/client/papers/2026-11-29/conference-503cdc9739ee151c80eb4634/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7d4ec8564e269ba8ff79b4d0f7fabbf498d056a01ed5b12be6565328fd3301f1","url":"/audio-research-portal/client/papers/2026-11-29/conference-503cdc9739ee151c80eb4634/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4518"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4518"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6308.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a389a1949fb750e294cbacfa2a1c2466b43e05587de5e5339c581e4a1653d697"
paper_digest_api_reader_plan_sha256: "422af66f838e586a7528d989b8f7ee02862f3c1f7e54004a413b71269b33667a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "eeb851cab513c40db15d81e79af5c283af3c8597ab60572b6b6d596713b1dc5f"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b1b9320f4b47cc2a64e03f4f762b9b145cf1e775439f7fe8cb1b7796077cbe0f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "61ec62c2e0e6fee92a0056391ffe487b93bfd3fb3ad72605b8658497ee6a999d"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "66e70a8175408f435f999880e5dd932b2a58e980779be7a2891b074e78d6e558"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.speech-editing","label":"语音编辑"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "d85888baf333984d4ab19f5e3056f9d55ee8ce3d853cf9204b00adf22928809f"
paper_digest_publication_view_derivation_sha256: "bc6041ca4dbc1d7cafe4ab25b211f8de305657647c95c3b03dade0aee3b39d5b"
paper_digest_publication_view_article_sha256: "9e8fa211d1fb18535876e98142e78de408945b96cb1de799128659a8ef88ce22"
---

# 📄 统一视频音频生成与编辑的联合建模

> 英文题目：*JoVA: Unified Multimodal Learning for Joint Video-Audio Generation and Editing*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4518`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4518) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6308.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[语音编辑](/audio-research-portal/papers/?concept=task.speech-editing)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 1.5/10 | 可复现 5.9/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xiaohu Huang：机构信息未能从会议 PDF 纯文本可靠映射
- Haoyang He：机构信息未能从会议 PDF 纯文本可靠映射
- Hao Zhou：机构信息未能从会议 PDF 纯文本可靠映射
- Qiangpeng Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Min Zheng：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Han：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 该工作处理文本提示与编辑指令到同步视频与音频的映射，输入包含文本、参考图像或参考视频帧以及参考音频，输出为时间对齐的视频帧序列与音频波形。现有主流路线将视频生成、联合视频音频生成、视频编辑与唇形同步拆分为独立模型，或在双分支结构中以外加交叉注意力完成模态融合。这类新增对齐层往往只在远小于视频主干的跨模态语料上训练，容易扰动预训练视觉先验并增加系统复杂度。若直接拼接参考视频词元，序列长度会急剧膨胀，而口部区域仅占画面约 2.3%，缺乏针对性监督时难以学到精细唇音对齐。

**核心思路与方法架构：** 与最接近的双分支交叉注意力基线相比，JoVA 保留预训练视频主干并复制其参数初始化音频分支，取消新增跨模态对齐模块，改为将视频、音频与文本词元拼接后送入同一联合自注意力直接交互。对一条含说话人的样本，文本指令经 T5-XXL 与 Qwen2.5-32B 编码，目标视频经 Wan2.1 VAE 压缩，目标音频经 MMAudio VAE 压缩为频谱潜变量，参考视觉经 Video VAE 编码后与加噪目标潜变量及二值掩码沿通道拼接并经投影层融合，参考音频潜变量因长度不足视频词元长度的 1% 而直接按词元拼接，时间维度以同步旋转位置编码对齐。训练以视频与音频流匹配损失约束整体速度场，并以口部掩码约束的流匹配损失加强唇区，权重在含人声数据取 5.0 而在自然场景取 0，推理对视频与音频均使用 10.0 的无分类器引导权重，论文未说明流式或实时约束，按描述为离线整段生成。

**关键实验与核心代价：** 在自建的 JoVABench-Gen 上，JoVA 的唇同步置信度 LSE-C 为 6.70，高于 Ovi 的 6.41 与音频驱动的 Wan-S2V 的 6.43，运动幅度 MS 为 0.97，高于 Ovi 的 0.94，美学分数 AS 为 0.48，高于 Ovi 的 0.41 与 UniAVGen 的 0.44，生产质量 PQ 为 6.49，高于 UniAVGen 的 6.30，内容欣赏 CE 为 5.40，高于 UniAVGen 的 5.32，但分布距离 FD 为 0.67，高于 LTX-2 的 0.64，因 FD 越低越好故并未领先，身份一致性 ID 为 0.78，低于 UniVerse-1 的 0.82。在 Verse-Bench 的 600 个图文提示上，JoVA 的词错率（WER，越低越好 ↓）为 0.11，低于 Ovi 的 0.12，去同步误差 DeSync 为 0.16，低于 Ovi 的 0.49，LSE-C 为 6.65，高于 Ovi 的 6.61。在 JoVABench-Edit 上 JoVA 的 LSE-C 为 5.88，高于 Ditto 加 Wav2Lip 的 5.85，LSE-D 为 1.66，低于 OmniVideo 加 Wav2Lip 的 1.75。口部损失消融显示 LSE-C 从权重 0.0 时的 1.39 变为权重 2.0 时的 6.53，在权重 5.0 时为 6.70，在权重 8.0 时回落为 6.65，而 WER 与 PQ 保持稳定。融合方式对比中联合自注意力 LSE-C 为 6.70，高于序列式交叉注意力的 6.51 与无线性层的并行交叉注意力的 6.57，带线性适配的并行交叉注意力仅为 1.59。评测均为客观指标与神经代理美学分数，未见人工主观 MOS 听测，训练与推理时延与显存代价原文未披露。

**适用边界与深读导览：** 结论在人类说话场景与高质量视频音频文本配对条件下成立，依赖口部关键点检测与唇同步过滤，自然场景仅以环境声纯度过滤作保证。作者承认快速手部运动仍会出现手指伪影，富文本背景的文字在指令编辑中难以保持，通用场景的联合音视频编辑因缺乏配对数据而未覆盖，框架本身可随数据扩展。项目页提供生成视频结果，可对照波形与识别转写观察同步现象。需深究联合注意力公式、通道条件与口部损失实现及消融细节，可查阅下方长文对应章节。

## 🔗 开源与复现资源

- 演示资源：<https://visual-ai.github.io/jova> → <https://visual-ai.github.io/jova/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 分散任务与细粒度对齐困难构成统一生成的核心矛盾

近年来内容创作从图像合成走向视频生成，已分化出高保真视频合成、联合视频音频合成、指令视频编辑与口型同步等多条路线。视频生成依托扩散 transformer 取得进展，音频驱动人物动画与无声视频配音分别沿单向发展，联合生成则尝试同步合成。各类方法多采用级联模型或专用融合模块，结构日益复杂，难以在同一模型内兼顾生成与编辑。

JoVA 要处理 4 类输入输出组合。文本到视频音频生成以文字提示同时产生画面与声音，参考图加文本生成需保持人物身份一致性。视频加文本到视频编辑只改画面，视频音频加文本到联合编辑则同步改写画面与声音。所有任务共享文字指令通道，视觉参考与音频参考分别作为条件，目标始终是时间对齐的视频音频对。

为建立直观印象，可先看能力总览示意。上排展示两类生成，下排展示两类编辑，每格均配有文字指令、连续帧与彩色波形。左侧文本生成无视觉参考，右侧参考图生成需保持粉发人物外观。上排风暴场景强调节奏性环境音，下排主播场景强调语音与背景替换，波形颜色从紫到黄表示时间推进，红字为编辑指令。

[![原论文 Figure 1：Overview of the JoVA framework’s capabilities.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7facd63a780f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7facd63a780f/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：单模型覆盖两类生成与两类编辑任务的四格能力示意（原论文 Figure 1）。*

像素显示上排米黄底色分为左右两栏，左栏 3 帧风暴云与闪电配蓝绿黄波形，提示词提及超胞与树状闪电。右栏小参考图加 3 帧同一人物，台词涉及意识上传与认知带宽。下排浅绿底色左栏跑步者分三行展示原片、吉卜力风格与深蓝西装改写，右栏主播分上下两组展示天气预报与带货场景切换，人物服装与背景同步变化，波形与台词一一对应，体现单模型覆盖四任务的设计目标。

已有路线的物理与统计瓶颈在于对齐粒度与数据规模失配。口部区域仅占画面约 2.3%，音频序列长度通常不足视频序列长度 1%，细粒度唇音同步难以靠全局注意力自然涌现。新增交叉注意力模块参数量虽小，却需在远小于十亿级视频骨干的小规模多模态语料上训练，易扰动预训练视觉先验。级联流程则把视频编辑与口型同步拆开，误差逐级累积，难以保证音画时间一致。

统一建模的难点还在于条件形式差异大。生成任务以纯文本驱动，编辑任务需同时理解原视频音频与改写指令，参考图与参考视频的长度与维度并不相同。若为每种组合单独设计分支，参数与数据需求会成倍增长。JoVA 希望用同一套双分支结构兼容 4 种组合，因此必须解决参考注入的效率问题与小区域同步的监督问题，这正是后续结构与损失设计的出发点。

### 双分支联合自注意力如何取代专用融合模块

#### 与基线的结构差异

与最近的双分支基线相比，JoVA 的实质增量是取消专用融合模块。UniVerse-1、Ovi、LTX-2 与 UniAVGen 多采用双分支分别处理再经显式交叉注意力融合，新增对齐层在小规模语料上训练。JoVA 复用预训练 transformer 参数，将视频、音频与文本标识直接拼接做原生联合自注意力，使 3 模态在同一空间双向交互，保留 transformer 核心哲学并提升任务扩展性。基座为 Waver 12B 模型，视频编码用 Wan2.1 VAE，音频编码用 MMAudio VAE，文本编码用 T5-XXL 与 Qwen2.5-32B。

结构分为视觉分支、音频分支与共享文本编码器。音频扩散模型由视频骨干参数复制初始化，特征经 MMAudio VAE 把频谱图压缩为紧凑隐变量。每个 transformer 块内视频、音频与指令文本标识进入共享联合自注意力，位置编码采用来自 MMAudio 的时间对齐 RoPE，使 2 模态沿时间维度同步。前期为多流阶段保留模态独立参数，后期为单流阶段共享参数，每块含自注意力与前馈网络。

#### 总体数据流与 1 秒示例

为看清端到端数据流，可沿总体结构图的箭头追踪。上方为目标与参考的音频频谱图、文字指令与参考视频图像，中部为编码器与拼接策略，下方为双分支联合自注意力与双阶段堆叠，右侧为关键点检测与口部损失支路。注意音频侧为标识拼接，视觉侧为通道拼接，中间渐变长条为跨分支共享的注意力。

[![原论文 Figure 2：Overall architecture of the proposed JoVA framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/58bd5a9729f6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/58bd5a9729f6/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 2（出版显示裁切）。

*论文图 2：双分支经联合自注意力交互并以通道拼接与口部损失支持编辑的总体结构（原论文 Figure 2）。*

像素显示左侧紫红频谱图经粉色 Audio VAE 后，目标与参考在 Token Concat 处以圆形符号汇合进入音频分支。中部绿色文本编码器输出四格标识，同时送入两侧。上方参考视频与目标视频经浅蓝 Video VAE，中间黑白二值掩码标示提供参考的帧，经 Channel Concat 与投影层进入视频分支。中部绿蓝渐变长条为联合自注意力，上下堆叠 2 级，QKV 与前馈网络分列两侧。右侧橙色关键点检测定位红色口框，经下采样生成掩码，以加粗箭头回指视频损失，标注仅在人物语音时增强口部。

以 1 秒含人物语音片段为例，目标音频隐变量加噪后与参考音频隐变量拼接，目标视频隐变量加噪后与参考视觉隐变量及二值掩码沿通道拼接再经投影融合，文字指令标识同时送入两侧。拼接后的 3 类标识在联合自注意力中全连接交互，输出分别经前馈网络预测噪声并计算视频与音频流匹配损失，口部掩码仅对该 1 秒内的人声帧加权。原文未披露采样率、帧率、隐变量通道数与标识维度，帧率变化与压缩倍数无法定量还原。

两阶段堆叠的意义在于先保留模态特性再统一交互。多流阶段让视频与音频各自保留独立投影，单流阶段再共享参数做深度融合，梯度可经联合注意力同时回传双分支。时间对齐 RoPE 把 2 模态位置编码拉到同一时间轴，避免因压缩倍数不同导致的错位。这种复用预训练参数的做法避免了新增对齐模块在小数据上的不稳定训练，也为后续编辑任务的通道拼接留出统一接口。

### 通道拼接与口部区域监督怎样兼顾效率与对齐

条件注入按序列特点区分设计。音频隐变量序列极短，通常不足视频标识长度 1%，直接采用标识拼接引入参考音频，计算开销可忽略。视觉侧若直接追加参考帧会导致序列长度剧增，因此采用通道拼接策略。参考视觉经 Video VAE 编码后，与加噪目标隐变量及对应掩码沿通道维度拼接，掩码为 1 表示提供参考，为 0 则对应通道填默认填充，再经投影层融合信息。该设计避免标识爆炸，并原生统一图像到视频生成与视频编辑，无需改动结构。

口部监督针对人物内容的小区域难题。训练时先对原始帧做面部关键点检测定位口部边界框，再按空间比例映射到 VAE 隐空间，并经滑窗时间下采样匹配隐变量维度，得到精确口部掩码。最终目标为视频流匹配损失、音频流匹配损失与口部掩码内流匹配损失之和，权重系数控制口部项强度。该项仅在含人物语音数据上激活，自然场景与环境音生成时权重为 0，保证非人物内容完全不受影响。

训练目标采用流匹配框架，学习从高斯噪声到数据插值路径的速度场。视频与音频分支分别预测对应隐变量的流速度，文本与参考条件作为条件输入，梯度经联合自注意力回传至双分支。时间对齐 RoPE 将 2 模态位置编码沿时间维度同步，使视频帧与音频帧的相对位置一致，避免因压缩倍数不同导致的错位。该机制不引入新增对齐参数，依赖复用的预训练位置结构实现同步。

该组合的直觉在于分工明确。联合自注意力负责粗粒度语义与节奏对齐，通道拼接以低成本引入空间参考，口部损失以显式加权弥补小区域梯度被平均淹没的问题。口部仅占画面约 2.3%，若无局部监督，全局损失易被背景主导，唇形细节难以收敛。音频侧因序列短而可直接拼接，视觉侧因序列长而必须压缩，两侧不对称设计正是对长度差异的直接回应。

### 约 3,000,000 对数据的两条构建流程与两阶段训练

#### 数据构成与来源

训练语料约 3,000,000 对高质量视频音频文本样本，分为三部分。文本视频音频自然场景无语音约 650,000 对，占 21.6%，源自 InternVID、AudioCaps 与 VGGSound，经严格清洗对齐学习自然环境音。文本视频音频人物说话约 1,000,000 对，占 33.2%，由团队采集标注，聚焦唇形、表情与语音的强同步。视频音频编辑数据约 1,360,000 对，占 45.2%，由人物说话场景经自动化流程合成，提供丰富的源目标编辑对与指令。

编辑类别中约 1,130,000 对样本不含重建任务，覆盖背景替换、全局改写、局部替换与风格转换。评测侧 JoVABench-Gen 与 JoVABench-Edit 各含 200 例，均与训练无重叠。Verse-Bench 另含 600 对图文提示，覆盖人物语音、动物叫声、乐器与自然环境音，用于域外泛化检验。数据配比显示编辑数据占比接近一半，说明统一模型需大量合成编辑对才能学会指令跟随，而自然场景与人物说话则分别支撑环境音与唇音同步。

#### 构建流程与训练安排

为理解数据如何规模化，可看两条构建流程。左路为生成数据质检与标注，右路为编辑数据合成。注意左路先阈值过滤再按是否含语音分流，右路先改首帧再经结构引导生成视频，最后合成语音并对齐。图中出现了 GPT-4o、FLUX.1-Kontext-dev、Wan2.2-Fun-A14B-Control、Qwen3 与 Higgs-Audio 等基础模型。

[![原论文 Figure 3：Overview of our training data construction pipelines.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d358a4c50547/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d358a4c50547/figure-3.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 3（完整原页；图注未完整抽取，以原页为准）。

*论文图 3：生成数据质检标注与编辑数据合成的两条自动化构建流程（原论文 Figure 3）。*

像素显示左路从视频片段库圆柱体出发，经浅蓝质量评估框内音频与视频评估模型及菱形阈值，分出含语音与不含语音两支，分别经唇同步过滤与语音过滤，进入右侧标注框。标注框内含 Tarsier 视频描述、Flamingo 音频描述与 Whisper 语音识别三重标注。右路从输入视频提取首帧，经 GPT-4o 生成图像与视频编辑提示，FLUX.1-Kontext-dev 产出编辑后首帧，黑色 Canny 图与编辑提示共同送入橙色 Wan2.2-Fun-A14B-Control 生成视觉部分，下方 Qwen3 生成台词经 Higgs-Audio 合成音频，最后经唇同步得到编辑后视频。

训练分两阶段。第一阶段单独训练音频分支，在文本到音频与文本到语音混合数据上以批大小 256 与固定学习率 1 × 10^-4 训练 80,000 步。第二阶段以批大小 32 与学习率 3 × 10^-5 联合训练视频音频生成与编辑 100,000 步，学习多模态交互。推理时视频与音频均用分类器自由引导权重 10.0。原文未披露优化器类型与是否冻结视频分支，显存、设备型号与训练耗时亦未披露。

### 联合生成与编辑在三项基准上的总体表现与代价

#### 协议公平性与域外基线快照

评测覆盖三项基准。JoVABench-Gen 与 JoVABench-Edit 各 200 例且与训练无重叠，Verse-Bench 含 600 对图文作域外检验。对齐用 SyncNet 计算 LSE-C 越高越好与 LSE-D 越低越好，仅在人物语音样本计算，一般场景用 DeSync 越低越好。语音准确性用 Whisper-large-v3 转录算 WER 越低越好，音频分布用 PANNs 与 PaSST 特征算 FD 与 KL 越低越好，语义用 LAION-CLAP 的 CS 与 CE 越高越好，视频用 IS、MS、AS、ID 与 FC 等。这种分工对应口部是否可见，人物语音检验唇形同步精度，一般场景检验时间错位程度，转录误差与分布距离分别检验可懂度与分布贴近度。下表为 Verse-Bench 音频驱动子集的精简快照，音频输入均来自真实音频，任务相对简单。

| Method | Audio-Video LSE-C↑ | MS↑ | Video AS↑ | ID↑ |
| --- | --- | --- | --- | --- |
| FantasyTalking [62] | 2.68 | 0.07 | 0.42 | 0.87 |
| Wan-S2V [19] | 6.49 | 0.17 | 0.46 | 0.89 |

在该精简子集中，Wan-S2V 的 LSE-C 为 6.49，高于 FantasyTalking 的 2.68，MS 为 0.17 高于 0.07，AS 为 0.46 高于 0.42，ID 为 0.89 高于 0.87，反映音频驱动以真实声音为条件，在口型与身份保持上占优，但其只解条件生成而非联合合成。按原文对完整结果的描述，JoVA 在同一基准的 WER 为 0.11 最低，DeSync 为 0.16、FD 为 0.82、KL 为 1.39、CS 为 0.29、CE 为 4.47、MS 为 0.75 与 AS 为 0.49 均为最好，LSE-C 为 6.65 保持可比，身份一致性为 0.86，略低于音频驱动 Wan-S2V 的 0.89，恰好反映联合合成同时生成声音与画面而后者以真实声音为条件，任务难度并不对等。

JoVABench-Gen 上正文报告 JoVA 的 LSE-C 为 6.70，FD 为 0.67，CE 为 5.40，PQ 为 6.49，MS 为 0.97，AS 为 0.48，WER、KL、CU 与 PC 仅称保持可比而未居首。联合编辑上 JoVA 的 LSE-C 为 5.88，LSE-D 为 1.66，IS 为 3.21，AS 为 0.47，均称最好，但基线均为使用真实音频的级联流程，解的是更简单的条件任务。级联把视频编辑与口型同步拆成两步，误差容易逐级累积，而联合合成一次生成音画，避免了两步之间的错位，这也是正文强调单模型优势的依据。

#### 联合合成优势与定性对照

为对照听感与画面以外的定量分数，可看人物说话的定性对比。左侧为手持背包的讲解，右侧为灰衣男子的投资讨论，每行 4 帧配波形与转录，红色下划线标发音错误，红色方括号标突然冻结。注意比较三行在词语完整性、波形连续性与口型变化上的差异，眼睛已做遮挡处理。两组均遮挡眼部以聚焦口部动作，波形连续与否直接对应漏词与冻结，完整转录则对应同步稳定。

[![原论文 Figure 6：Qualitative comparison of speech generation and lip-sync quality.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/a1c429df87d4/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/a1c429df87d4/figure-5.png)

> **图片来源：** 原论文 PDF 第 14 页，本文讨论 Figure 6（完整原页）。

*论文图 5：三模型在人物说话场景的画面连续性与转录准确性定性对比（原论文 Figure 6）。*

像素显示首行 Universe 波形中断，左侧转录缺词，右侧将 manager 误作 ma，词语不完整。第二行 Ovi 左侧将 to be 误作 we，右侧中部出现 Sudden Freeze 标注对应 2 帧画面错位，人物动作跳变。末行 JoVA 2 例波形连续，转录完整无红线，唇形逐帧变化自然。需要说明的是，全篇未报告人工听测的 MOS 与听众数及方差区间，音频美学与视觉质量均依赖神经代理，主观感受仍需结合演示页试听对照基线判断，不可仅凭分数推断听感。

### 口部损失权重与融合方式的归因检验

口部损失权重的消融显示明确阈值效应。权重为 0.0 时 LSE-C 仅 1.39，升至 2.0 时跃至 6.53，取 5.0 时达 6.70 为最优，继续增至 8.0 时回落至 6.65。同期 WER、KL、PQ 与 AS 保持稳定，说明局部监督在不损伤语音与音画质量的前提下补足细粒度同步。权重为 0 时仅靠联合注意力无法学到唇音对齐，证实小区域需显式加权，而过大权重对整体生成略有压制。

融合方式在相同容量、相同数据与相同训练安排下对比，在该四变体对比范围内联合自注意力取得 LSE-C 6.70，WER 0.19，PQ 6.49，AS 0.48，ID 0.78，其中 AS 为并列最好。序列式交叉注意力取得 6.51 与 0.24，无线性适配的并行交叉注意力取得 6.57 与 0.28，而带线性适配的并行交叉注意力跌至 1.59 与 0.29。新增投影被认为扰动跨模态对齐，复用预训练参数的联合处理在同步与身份保持上更稳。

缺失的归因包括时间对齐 RoPE、通道与标识拼接选择、数据配比与引导权重的消融，均未报告。带线性适配的并行方案大幅落后可视为负结果，提示额外线性层易破坏对齐。所有消融均未给出方差与显著性，200 例规模下的 0.05 级差异需谨慎解读，失效模式除冻结与漏词外未系统量化。

从代价看，口部损失几乎不增加推理开销，仅在训练时需关键点检测与掩码映射，而融合方式的差异主要体现在训练稳定性。联合自注意力无需新增参数，交叉注意力变体则需维护额外的键值投影与融合线性层，在小规模多模态数据上更易过拟合。原文未报告各变体的训练步数与收敛曲线，因此无法判断低分变体是否因欠训练导致，但同一训练安排下的巨大落差仍指向结构本身的对齐效率差异。

### 假设边界与可复现性核对及选型建议

当前结论成立需满足三项前提。音频视频编辑聚焦人物说话场景，一般场景的成对编辑数据难以获取，属数据限制而非结构限制，框架可扩展但未经验证。极快手部运动仍可能出现手指伪影，指令编辑在文字密集背景下不总能保留原文。训练依赖合成流程中多个基础模型的输出质量，误差可能向下游传递。

复现核对需区分三件事。代码与权重是否公开及许可原文未披露，训练划分是否可下载原文未披露，仅演示页本次可达可用。补充材料给出生成视频结果与口部映射实现细节，包括按空间比例映射与滑窗时间下采样。评测依赖 SyncNet、Whisper-large-v3、RAFT 光流、MANIQA、Musiq、DINOV3、CLIP、ImageBind、PANNs、PaSST 与 LAION-CLAP 等工具，均未报告人工听测、听众数与置信区间，神经代理与真实感知的背离未被检验。

试听时可打开演示页对照现象与基线，重点听人物语音的完整性与口型同步，观察背景替换是否保持主体外观，风格转换是否保持时间连续，局部替换是否牵连无关属性。选型上，若需单模型同时处理生成与编辑且要求音画同步，统一建模更简洁。若已有真实音频且只需改画面，级联视频编辑加口型同步仍可运行，但需接受两步误差与更重的组合维护。

总体上，JoVA 以原生联合表示消除碎片化设计与冗余对齐模块，以通道拼接控制序列开销，以局部损失补足小区域监督，并以约 3,000,000 对多域语料支撑多任务。未来需扩大高动态、文字密集背景与一般场景音画编辑的覆盖，并补齐人工评价与方差报告，才能将当前在 200 例与 600 对规模上的领先转化为可部署的内容创作能力。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率与帧率步长及码率通道维度原文未披露，仅披露音频序列长度通常不足视频序列长度 1%，口部区域约占画面 2.3%，时间对齐用时间对齐 RoPE
- **训练与评测数据**：训练约 3,000,000 对视频音频文本样本，含约 650,000 对自然场景无语音占 21.6%，约 1,000,000 对人物说话占 33.2%，约 1,360,000 对联合编辑占 45.2%，评测用 JoVABench-Gen 与 JoVABench-Edit 各 200 例与训练无重叠，另用 Verse-Bench 600 对图文做域外评测
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，披露第一阶段 80,000 步批大小 256，第二阶段 100,000 步批大小 32
- **核心超参数与配置**：基座为 Waver 12B 模型，视频编码用 Wan2.1 VAE，音频编码用 MMAudio VAE，文本编码用 T5-XXL 与 Qwen2.5-32B，第一阶段学习率 1 × 10^-4，第二阶段学习率 3 × 10^-5，口部损失权重 5.0，推理分类器自由引导权重 10.0，优化器类型原文未披露
- **推理速度与部署开销**：推理对视频与音频均用分类器自由引导权重 10.0，延迟 TTFA 与 RTF 及吞吐显存占用原文未披露
- **开源产物与协议状态**：原文给出项目演示页且本次可达可用，代码与权重是否公开及许可原文未披露，数据集划分是否可下载原文未披露
- **附录与补充材料要点**：补充材料给出生成视频结果与口部区域映射实现细节，含面部关键点检测框按空间比例映射与滑窗时间下采样，附录许可限制与失效案例原文未集中说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 1.5/10 | 可复现 5.9/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4518`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4518) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6308.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：联合自注意力在相同容量数据下LSE-C达6.70，全面领先三种交叉注意力对照且WER、PQ、ID均不差于对照。

- 核心优势：口部权重从0.0到2.0时LSE-C从1.39跃升至6.53，在5.0达6.70而WER与PQ保持稳定，因果证据扎实。

- 核心优势：Verse-Bench600外域集上DeSync为0.16远低于Ovi的0.49，FD、KL、CS、CE、MS全面领先且WER保持优势。

- 主要短板：全部结论依赖客观指标与神经代理美学分数，未见人工MOS听测人数、样本量与置信区间，主客观一致性无法判断。

- 主要短板：原文称FD最佳0.67但同表LTX-2为0.64更优，并存在列错位与图注数值错位，最优表述需谨慎解读。

- 主要短板：论文未说明流式实时约束且未披露训练推理时延与显存代价，按描述为离线整段生成，无实测部署证据。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
