---
title: "OmniScript: Towards Audio-Visual Script Generation for Long-Form Cinematic Video"
date: 2026-11-30
draft: false
description: "针对长影视视频难以生成带时间戳、分场分事件的细粒度剧本问题，OmniScript 以音频视觉深度叠加注入加先推理后解码与四阶段训练实现音视频一体转写，在 5 分钟基准以 8B 参数取得 37.7% 的事件 Overall 与 69.3% 的时间定位并在 30 分钟保持韧性，代价是 2 分钟约 4,000 词元的自回归开销与对自建基准及大语言模型评测的依赖。"
tags: ["基准测试", "数据集", "多模态学习", "可验证奖励强化学习", "音视频理解"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长片视频如何转写为带时间戳的分场剧本"
paper_digest_original_title: "OmniScript: Towards Audio-Visual Script Generation for Long-Form Cinematic Video"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6045"
paper_digest_workbench_source_sha256: "b7ece1f83c7be152971e38db7a7f0baa1feb311b6774a33dffa36e54333c7031"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/oral/6045"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频理解"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "针对长影视视频难以生成带时间戳、分场分事件的细粒度剧本问题，OmniScript 以音频视觉深度叠加注入加先推理后解码与四阶段训练实现音视频一体转写，在 5 分钟基准以 8B 参数取得 37.7% 的事件 Overall 与 69.3% 的时间定位并在 30 分钟保持韧性，代价是 2 分钟约 4,000 词元的自回归开销与对自建基准及大语言模型评测的依赖。"
paper_digest_reader_sections: [{"heading":"长片转分场剧本为何难住现有短片模型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从连续长视频到分层剧本的总体任务框架","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"记忆增强的渐进式标注流程如何保持人物一致","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频视觉深度叠加注入与先推理后写剧本的四阶段训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"8B 参数模型在 5 分钟剧本转写中以小胜大的证据与前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"思维链、分段奖励、字幕遮挡与音频注入各自贡献多少","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的边界与复现选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["ARC Lab, Tencent, China"],"name":"JUNFU PU"},{"affiliations":["ARC Lab, Tencent, China"],"name":"Yuxin Chen"},{"affiliations":["ARC Lab, Tencent, China"],"name":"Teng Wang"},{"affiliations":["ARC Lab, Tencent, China"],"name":"Ying Shan"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"512daa9d5b2e8bdbcdacd2ab1102f9a287a5e9eb3ce1bc166719ff6f583683b0","url":"/audio-research-portal/client/papers/2026-11-30/conference-09aa22b0be9e0535c22c8317/citation.bib"},"citation.json":{"sha256":"1a4351b74edbfca83e5e3b18a6868e8f55bcbea2409d86ce11361f2ddd90e8d7","url":"/audio-research-portal/client/papers/2026-11-30/conference-09aa22b0be9e0535c22c8317/citation.json"},"citation.ris":{"sha256":"8965e6aa4fb8fcedecdf91be3d72bde2f21df1eecd905d3c796d6385e7bd1a15","url":"/audio-research-portal/client/papers/2026-11-30/conference-09aa22b0be9e0535c22c8317/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3d7752df82ffdba016631de2df64399509648736bffb6a69d91556600ae7ae4d","url":"/audio-research-portal/client/papers/2026-11-30/conference-09aa22b0be9e0535c22c8317/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6045"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/oral/6045"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6f4d4b718ab53f1011b8817c1e1f5acce8dc04be3990ed5af7a640ea23151ff7"
paper_digest_api_reader_plan_sha256: "9c7ee5cdf796c97a89d360a5627ac5894990e797b08cac5e2b423319ab3a37ad"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b01c2de7674ed48f28874e0ae511a132ea4059f76ea3c87188e145e034c81d00"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "36f299cc9c119b541dfa8d47833dd5a6c45c2473f52e4a00e136364c18edb7bd"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0291f81dc661ddd7be40771983055dcfff6a0693168bdf48f5f7b3a7d39e5bb0"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "af171b70e5054b2c0fc4ab31f8b2b45f7c17d6a1519d1a9ecdc52ab1d97197dc"
paper_digest_publication_view_derivation_sha256: "73835afac29dfa8c3a60bc9c6d1d7717d8c04040a603796f4890d5fded05c08c"
paper_digest_publication_view_article_sha256: "bb47bf6e8c575aa26275f6c0ec469928d1bff4504ccb48d60cee262f6c44a09e"
---

# 📄 长片视频如何转写为带时间戳的分场剧本

> 英文题目：*OmniScript: Towards Audio-Visual Script Generation for Long-Form Cinematic Video*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6045`
> Track：Oral



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/oral/6045) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：模型报告

## 👥 作者与机构

- JUNFU PU：ARC Lab, Tencent, China
- Yuxin Chen：ARC Lab, Tencent, China
- Teng Wang：ARC Lab, Tencent, China
- Ying Shan：ARC Lab, Tencent, China

## 📌 核心摘要

**问题与瓶颈：** 本文研究长片影视视频到剧本任务，输入为数分钟至数十分钟未剪辑影视视频，含画面、语音、音效与背景音乐，输出为 JSON 式三级结构，覆盖视频级标题描述与人物表、场景级地点与日夜等粗时间属性、事件级时间戳与人物身份及对话、动作、表情与音频线索字段。现有短视频描述与问答难以处理多场景切换、人物重识别与长程叙事连贯，宏观情节分析缺乏细粒度时间锚点，结构化标注又难以形成可读连贯叙事。训练侧密集多模态标注极度耗时导致数据稀缺，评测侧开放词表长结构生成存在层次依赖与语义保真度量难题，推理侧自回归长度爆炸，原文称 2 分钟片段约需 4,000 个词元，随时长增长成本急剧上升。

**核心思路与方法架构：** 与 TimeChat-Captioner 等将动作意图与对话纠缠于粗段落的做法相比，本文增量在于严格时间对齐的音频支路、多层注入的听视觉融合与显式叙事推理脚手架，保留 Qwen3-VL 的视觉语言推理先验。单条样本沿视频帧与原始音频并行进入视觉编码器与 Whisper large-v3 音频编码器，在同一时间戳配对为表征对，每对经投影后通过 AV-DeepStack 模块在多个大语言模型层以残差多模态适配反复交互，而非仅在输入端拼接。解码器先生成情节推进概要与人物关系状态的思维链，再由粗到细先定场景上下文后按序输出带时间戳的事件字段，从而约束隐式说话轮次、画外音与人物关系歧义。训练分模态对齐、多模态预训练、思维链监督微调与 GRPO 强化学习四段推进，模态对齐仅更新音频投影并冻结 Whisper 编码器、视觉编码器与大语言模型，整体按离线整段推理设计，未声称流式或严格因果约束。

**关键实验与核心代价：** 在自建基准 200 个 5 分钟片段事件级评测中，本文 8B 模型总体 F1 为 37.7，tIoU@0.1 为 69.3，高于 Qwen3VL-235B-A22B 的 33.0 和 62.0，对话 72.2 高于 Gemini-3-pro 的 68.8 和 Seed-2.0-pro 的 68.1，但总体低于 Gemini-3-pro 的 38.9、Seed-2.0-pro 的 40.9、Gemini-2.5-pro 的 42.9 与 Gemini-2.5-flash 的 43.6，定位低于 Gemini-2.5-flash 的 74.3 与 Gemini-2.5-pro 的 73.4，呈现参数高效但未全面领先。场景级总体 F1 为 52.4，低于 Qwen3VL-235B-A22B 的 53.4 与多数专有模型的 55.1 至 57.2，仅与 Gemini-2.5-flash 的 52.3 相当，tIoU@0.1 为 74.6，高于 Qwen3VL-235B-A22B 的 72.8，但低于 Seed-2.0-pro 的 75.5 与 Gemini-3-pro 的 75.3。消融显示引入思维链后总体从 35.3 变为 37.0，对话从 68.2 变为 71.0，再经分段奖励达到 37.7，优于全局奖励的 37.0。代价是音频线索仅 11.6，环境与情绪等细粒度字段普遍偏低，评测依赖大语言模型语义相似度而无人工主观对照，原文未披露推理时延与吞吐实测。

**适用边界与深读导览：** 结论成立前提是中英双语影视与竖屏短剧叙事，评测覆盖 10 部作品共 19.9 小时，分解为 1.4K 个场景与 16.8K 个事件，平均每分钟 14.1 个事件，再切分为 200 个 5 分钟至 25 个 30 分钟片段，未覆盖数小时长片、非影视领域与多语种泛化，细粒度音频线索与边界敏感定位仍不可靠，不宜直接视为部署级日志工具。代码已给出 GitHub 链接，但模型权重、训练数据与基准获取方式及许可均未说明，深究配对对齐与分层注入公式、思维链构造与分段奖励匹配逻辑可查阅下方方法概述和架构与实验结果章节的对应表格与消融说明。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/TencentARC/OmniScript> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长片转分场剧本为何难住现有短片模型

影视长片理解要求模型同时处理人物关系、情节推进与对白细节，并输出可供自动场记、内容检索与辅助创作的结构化记录。现有多模态大语言模型多集中于数秒到一两分钟的短片段描述与问答，在数分钟到数十分钟的完整剧集或电影上容易丢失长程因果、人物一致性与细粒度时间边界。本文提出的视频转剧本任务把目标从粗略段落摘要推向分场、分事件、带时间戳的剧本转写，难度明显高于短片描述。

输入为未经剪辑的长片视频，时长记为 T ，包含复杂转场、重复出现人物以及视觉、语音、音效与背景音乐交织的多模态线索。输出为结构化预测，分为 3 级：元数据级记录标题、简介、总时长与人物表；场景级记录场景编号、地点、室内外类型、白天黑夜与情绪氛围；事件级在每个场景内按时间排序，记录时间戳、人物身份以及对白、动作、表情、音频线索中至少一个字段。学习目标同时优化时间定位准确性、人物一致的语义解析与多模态叙事忠实度。

实现上述目标存在三重障碍。第一是训练数据稀缺，逐场景、逐事件标注长片的人物交互与多模态细节费时费力，难以规模化。第二是评测困难，传统 BLEU 与 ROUGE 只看文本重叠，传统时间定位只看交并比，都无法处理开放词汇、多字段、层级依赖的长剧本。第三是生成代价高昂，原文初步分析指出描述 2 分钟片段约需 4,000 词元，片长增长将导致词元数、推理时间与开销急剧膨胀，成为实用化的瓶颈。

已有路线各有具体短板。宏观情节分析缺乏细粒度时间定位，结构化标注难以形成可读连贯叙事，传统密集描述只给稀疏事件摘要而忽略声音与表情，音频视觉描述虽融合多模态但缺少显式时间定位。同期 TimeChat-Captioner 虽引入带时间戳的场景级描述，仍把人物动作意图与对白纠缠在粗粒度摘要中。本文的视频转剧本强调场景到事件再到字段的严格解耦，把单个动作、表情、对白与音频线索作为原子元素分别记录，从而为长程叙事理解提供更严格的基准。

### 从连续长视频到分层剧本的总体任务框架

总体流程把长片看作音视频同步的时间流，先做带时间依据的场景与事件切分，再生成结构化剧本。输入侧保留完整的视觉帧序列与音频信号，输出侧遵循 JSON 式 3 级模式：顶层为视频级元数据，中层为场景序列，每个场景含地点与粗时间属性，下层为场景内的有序事件，每个事件带时间戳、人物身份与内容字段。这种设计使时间定位、人物解析与叙事描述在同一输出中对齐，便于分字段评测。

为理解上述分层输出如何从连续音视频中生长出来，可先浏览任务总览图。该图自上而下排列音频波形、胶片式视频缩略图、彩色时间轴、场景卡与事件卡，箭头表示从场景到事件的展开，省略号表示长片延续。阅读时建议沿时间轴核对场景切分，再对照场景卡的地点与氛围字段，最后落到事件卡的多字段写法。

[![原论文 Figure 1：Overview of our Video-to-Script (V2S) framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8722c8bc2935/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8722c8bc2935/figure-1.png)

*论文图 1：视频转剧本总览：从连续音视频经时间轴切分到场景卡与事件卡的分层生成（原论文 Figure 1）。*

图中顶部为贯穿全片的音频波形条与胶片带，时间轴标出 00:00 、 00:48 、 01:45 、 02:22 、 03:24 、 04:08 与 04:57 ，彩色横段区分 Scene-1 、 Scene-2 、 Scene-3 直至 Scene-k 。中部场景行给出 4 张代表画面与一张文字卡，示例 Scene-1 地点为 Dai Xi 的家，室内，欧式豪华别墅带旋转楼梯与全息投影设备，清晨，轻松生活略带叛逆。底部事件行用浅蓝卡展示 Event-1 在 00:04 的擦楼梯扶手、略显无奈寻求确认的表情、对白 Satisfied now 与拨弦为主的轻快管弦乐，以及 Event-n 在 00:08 的全息 AI 投影二次元少女形象、合成电子音与画外音标注，虚线箭头标明场景向事件的展开关系。

该框架的价值在于把纠缠的多模态线索拆分为可核查的原子字段。对白与旁白区分语音类型，动作与表情分别记录，音频线索单独描述背景音乐与音效，潜台词记录情绪基调。这种解耦既避免把人物意图藏在段落中，也为后文基于文本内容引导的事件对齐、多维字段评分与时间边界命中率评测提供直接对应，使内容准确性与时间准确性可以分别度量。

### 记忆增强的渐进式标注流程如何保持人物一致

长片标注若把每个片段独立处理再拼接文本，极易丢失跨片段的情节连贯与人物身份。影视人物重识别不能只靠人脸，还需依赖说话音色、步态、服装等多模态线索，且服装会变化、代称会在对白中揭示。为此原文提出以人物档案管理者为中心的渐进式标注流程，用跨片段记忆在推理时注入历史档案，并在推理后更新档案，从而在分段处理的同时维持全局一致。

标注流程图展示了记忆模块如何介入分段处理。建议从左侧视频流读起，关注历史档案注入与档案更新两条橙色箭头，再看中间情节推理与人物匹配如何产生情节描述，最后看右侧基于 Gemini 的标注器如何把情节与原始音视频转为 JSON 剧本。图中人物关系网与档案卡细节较多，可放慢对照别名、外貌、声音与关系字段。

[![原论文 Figure 2：Overview of the memory-augmented progressive annotation pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8722c8bc2935/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/8722c8bc2935/figure-2.png)

*论文图 2：记忆增强的渐进式标注流程：人物档案管理衔接情节推理与剧本标注（原论文 Figure 2）。*

图中左侧以纵向时间线区分上一片段与当前片段，图标标明每段输入包含视频帧与音频。中间大框为人物档案管理者，上方档案记忆区画出 6 个人物节点的关系网，并附 Zhang Wei 的档案卡，列出别名 Xiao Zhang 与 Brother Zhang 、 30M 年龄性别、短发眼镜外貌、中音男声、与 char_002 的人物关系及首次出现于片段 1 。下方以角色为中心的情节推理以胶片加放大镜示意，右侧分出人物匹配的检测人物与档案人物连线，以及情节描述的 Scene 1 、 Scene 2 、 Climax 与 Resolution 时间线。橙色字标出历史档案注入指向推理输入，档案更新指回记忆区。框外右侧为基于 Gemini 的剧本标注器，上方标 frames 与 Audio ，输出示例为包含 title 、 characters 、 script 、 scene_id 、 location 、 time 、 events 、 timestamp 、 character 、 dialogue 与 expression 的 JSON 片段。

该流程分 3 个渐进阶段推进。先用 PySceneDetect 按场景边界把原始视频切为通常小于 5 分钟的语义连贯片段，从 10,000 余部原始影视中得到约 45,000 个片段，在人物档案条件下以 Gemini-2.5-Pro 做以角色为中心的情节推理，并采用延迟命名策略把临时编号在出现确切命名对白后升级为正式名且合并重复记录。再把全局一致的情节描述与原始音视频一同送入大语言模型，生成细粒度分场剧本。最后以 DeepSeek 从生成剧本反向蒸馏中间思考过程，显式写出情节摘要与人物关系映射，构成视频到思考再到剧本的思维链数据，为后续推理式训练提供监督。

### 音频视觉深度叠加注入与先推理后写剧本的四阶段训练

与最近视觉语言基线相比，实质增量在于新增音频通路并强制音视频时间戳对齐。模型以 Qwen3-VL-8B 为语言视觉骨干，以 Whisper large-v3 为音频编码器，对每个时间单元构造配对表示，使视觉嵌入与音频嵌入共享同一时间戳，从而保留对白、旁白、环境声与背景音乐的跨模态同步。在融合方式上，模型沿用深度叠加思路，把音视频词元联合注入多个大语言模型层，通过残差多模态适配器在深层反复交互，而非仅在输入层拼接。解码侧采用先推理后写剧本的思维链，先生成情节推进摘要与人物关系状态，再自上而下写场景上下文与有序事件。原文未披露采样率、帧长步长、码率、通道数、特征维度与各层张量形状，因此无法给出逐层形状变化，只能描述分支汇合逻辑。

#### 音视频多层注入与解码支架

架构图自下而上展示了指令、视频与音频如何变为词元并进入大语言模型。阅读时先看底部胶片与波形，再看 3 路编码器与时间戳分组，最后看右侧深度叠加框与顶部先思维后输出的顺序。注意紫色音频词元、绿色视频词元与橙色文本词元的颜色区分，以及虚线表示的多层注入路径。

[![原论文 Figure 3：Overview of the proposed architecture.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/a667dd06a92e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/a667dd06a92e/figure-3.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 3（完整原页；图注未完整抽取，以原页为准）。

*论文图 3：音视频深度叠加架构：三路编码后多层注入并先推理后生成剧本（原论文 Figure 3）。*

图中底部为视频胶片带与音频波形，分别接入绿色视觉编码器与紫色音频编码器，左侧指令经橙色文本分词器进入蓝色大语言模型长条。中部分组按时间戳标记从 t1 至 tn 排列，每组上方为紫色音频词元与绿色视频词元并列，箭头指入大语言模型。右侧虚线框标出 AV-DeepStack ，内含 LLM Block1 至 LLM BlockN ，示意音视频特征在多层被反复条件化。顶部输出区从左到右为思维标记、情节摘要、人物关系、思维结束标记与结构化剧本，示例包含 Mansion Living Room 位置、环境描述与 00:05 事件的人物动作表情对白。页面顶部带入页眉 8 J. Pu et al. ，底部图注仅剩上半截被边缘截断，但主架构框、箭头与文字完整可解码，不影响语义理解。

#### 四阶段渐进训练与参数冻结边界

训练分四阶段推进。第一阶段为模态对齐，使用约 1,000,000 条中英双语影视样本与带时间戳的自动语音识别监督，只训练新增音频投影器，冻结 Whisper 编码器、视觉编码器与大语言模型，并随机遮挡视频帧以迫使模型利用音频互补。第二阶段为大规模多模态预训练，使用约 2,400,000 条中英双语长片数据，以多任务目标统一跨模态语义、事件级时间定位与人物动作对白理解，任务含带与不带时间戳的识别、摘要、密集描述与时间定位，此时全量微调核心部件并保留随机帧遮挡作为正则。

第三阶段为监督微调，使用约 45,000 条领域数据，其中 21,000 条为横屏电影电视剧片段， 24,000 条为竖屏短剧，以情节条件生成效果最佳的思维链格式全量微调大语言模型，先写情节演进与人物关系再解码结构化字段，并随机遮挡字幕以减少对显式文本的依赖。第四阶段为基于可验证奖励的强化学习，在少量人工标注剧本上以 GRPO 优化分段奖励，用事件级一对一匹配的多维字段评分同时惩罚细粒度召回与精确率误差。推理侧为自回归逐字段生成长序列，原文以 2 分钟片段约需 4,000 词元说明爆炸式代价，延迟、首次响应时间、实时系数与显存占用原文未披露。

### 8B 参数模型在 5 分钟剧本转写中以小胜大的证据与前提

评测协议与公平性前提需要先交代。基准由 10 部作品共 19.9 小时构成，覆盖动漫、动作、悬疑与剧情等类型，分解为 1,400 个场景与 16,800 余个结构化事件，平均每分钟 14.1 个事件，并切分为 200 个 5 分钟、 100 个 10 分钟、 50 个 15 分钟、 40 个 20 分钟、 30 个 25 分钟与 25 个 30 分钟片段。事件级与场景级分别报告各字段 F1 及其均值 Overall ，时间定位用 tIoU 在 0.1 至 0.9 阈值下的命中率，主结论多用最宽松的 tIoU 在 0.1 处。语义字段用大语言模型打分，词法字段用归一化编辑距离，类别字段用精确匹配加人物二分图映射。是否支持音频输入、参数量与激活参数量、因果流式与离线条件在对比中直接影响公平性，且全套评测无人工听测，仅依赖模型与规则打分。

#### 5 分钟事件与场景级表现

5 分钟统一协议下，ours 的 8B 模型在事件级取得 37.7% 的 Overall 与 69.3% 的 tIoU ，场景级取得 52.4% 的 Overall 与 74.6% 的 tIoU 。事件级相比 Qwen3VL-235B-A22B 的 33.0% 与 62.0% 分别高 4.7 个百分点与 7.3 个百分点，对白字段以 72.2% 超过 Gemini-3-pro 的 68.8% 与 Seed-2.0-pro 的 68.1% ，时间定位也超过二者的 64.4% 与 67.1% 。场景级相比 235B 模型的 53.4% 与 72.8% ，Overall 略低但时间定位高 1.8 个百分点，相比 Gemini-3-pro 的 57.0% 与 75.3% 仍有差距。思考模式常弱于非思考对应版本， Qwen3-Omni 系列事件级仅 5.1% 与 12.8% 量级，明显弱于同尺寸纯视觉模型。未胜出项同样明确，音频线索字段 ours 为 11.6% ，低于 Gemini-3-pro 的 13.3% ，场景环境与情绪字段各模型普遍偏低。

长视频对比图以两排柱状展示事件级 Overall 的 F1 与召回随片长变化。建议先看图例区分 6 个模型，再按 5 分钟到 30 分钟逐组比较柱高，注意 25 分钟与 30 分钟部分模型柱形缺失，以及蓝色柱在长时段依然偏高的特殊走势。

[![原论文 Figure 4：Comparison of Overall F1 and recall score on different duration videos.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ab8c68ecbef5/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ab8c68ecbef5/figure-4.png)

> **图片来源：** 原论文 PDF 第 13 页 Figure 4（出版显示裁切）。

*论文图 4：不同片长下的事件级 Overall 与召回对比：随片长增长全面下降但衰减速度不同（原论文 Figure 4）。*

上排为 F1 ，下排为召回，横轴均为 5 分钟、 10 分钟、 15 分钟、 20 分钟、 25 分钟与 30 分钟，纵轴为百分比。图例从左到右为 gemini-2.5-flash 深蓝实心、 seed-2-0-pro 橙色斜线、 ours 红色斜线、 gemini-3-pro 青色交叉、 qwen3-vl-235b-a22b-instruct 绿色圆点与 qwen3-vl-8b-instruct 黄色方格。像素显示所有模型随片长增长而下降， gemini-2.5-flash 在 5 分钟到 20 分钟保持最高召回与 F1 ，但 20 分钟后骤降并出现重复循环与格式退化。ours 衰减较为平缓，在 30 分钟子集反超 seed-2-0-pro ，体现长程叙事保持能力，但 25 分钟与 30 分钟部分基线无柱形，说明长时评测存在模型输出失效或未参评情况，不可理解为全面高于。

上述以小胜大的结论成立需要 3 个前提。一是限定在自建高密度剧本基准与统一提示协议下，外部通用视频理解基准未经验证。二是参数效率不等于绝对最优，短时 Overall 仍落后 Gemini-2.5 系列，场景级 Overall 也未超过更大开源模型与闭源旗舰。三是时间定位结论多基于最宽松阈值，更严格阈值下的边界敏感性未在主表展开，且全套结果未报告方差与置信区间，单次运行的稳定性无法判断。

### 思维链、分段奖励、字幕遮挡与音频注入各自贡献多少

思维链的增益首先来自监督微调对比。不带思维链的微调基线事件级 Overall 为 35.3% ，时间定位为 66.6% ，对白为 68.2% 。加入情节与人物关系的中间推理后， Overall 升至 37.0% ，时间定位升至 68.9% ，对白升至 71.0% 。原文把原因归于先建立全局情节支架再解码局部事件，减少长上下文歧义，使人物身份与情节演进在生成前已经显式化。

强化学习阶段进一步把 Overall 推至 37.7% ，时间定位推至 69.3% ，用于缓解自回归解码的暴露偏差。关键在于分段奖励优于全局奖励：分段奖励与全局奖励的 Overall 同为 37.0% 量级时，分段的时间定位为 69.3% 而全局为 68.7% ，且对白与动作等字段更均衡。分段奖励沿时间线做事件级一对一匹配，对短时事件的漏检与误报分别惩罚，而全局语义相似容易被主导特征淹没细小错误。

字幕遮挡诊断揭示了对白分数的来源差异。遮挡画面字幕后， Qwen3VL-235B-A22B 的对白从 58.6% 跌至 7.7% ，下降 50.9 个百分点， Overall 从 33.0% 跌至 18.6% ，时间定位从 62.0% 跌至 45.1% ，说明严重依赖可视字幕抄写。 Gemini-3-pro 的对白从 68.8% 降至 60.9% ， Overall 从 38.9% 降至 36.6% ，时间定位从 64.4% 降至 60.3% ，下降温和。ours 的对白从 72.2% 降至 63.8% ， Overall 从 37.7% 降至 34.4% ，时间定位从 69.3% 降至 67.0% ，同样表现出对真实声音线索的依赖而非纯文本捷径。

音频注入预训练的必要性由纯视觉基线验证。只用视觉帧训练的 Qwen3-VL-8B-SFT 对白仅 52.0% ，动作 30.3% ，表情 28.5% ， Overall 为 31.1% 。完整模型对白达 68.2% ，高出 16.2 个百分点， Overall 为 35.3% 量级，音频线索也从 10.5% 升至 11.1% 。缺失的消融在于未单独剥离预训练而保留音频输入，也未报告多次运行方差与失效案例分布，因此无法区分增益来自音频模态本身还是大规模预训练数据，严格归因仍不完整。

### 结论成立的边界与复现选型建议

假设边界首先来自数据与评测。人工精标基准仅 10 部作品共 19.9 小时，类型虽覆盖动漫、动作、悬疑与剧情，但远不能代表全部影视风格与语言，长于 30 分钟与小时级视频未经测试。评测依赖大语言模型语义相似、动态规划加权区间调度与人物二分图映射，没有人工 MOS 或成对比较听测，时间定位主结论集中于最宽松阈值，严格阈值与场景级时间边界敏感性未充分展开，方差与置信区间也未报告。

未验证的部署条件集中于效率与流式。长剧本自回归生成按 2 分钟约 4,000 词元外推，数十分钟视频的词元量、延迟、吞吐与显存将成为硬约束，但原文未披露分块流式、前瞻窗口、缓存策略、采样步数、实时系数与显存占用。随机帧遮挡与随机字幕遮挡虽作为正则引入，其在缺帧、带噪字幕或无字幕影院条件下的定量鲁棒性未单独度量，实际上线仍需补测。

复现需要区分三件事。代码层面作者资源当前可用，文档部分覆盖安装与推理，地址已在原文给出。权重下载、训练数据许可与完整超参原文未明确，补充材料仅指向评测细节，系统是否可直接运行需自行验证。初始化依赖 Qwen3-VL-8B 与 Whisper large-v3 的具体版本，跨版本行为可能漂移，复现时应锁定版本并固定是否支持音频输入、思考模式开关与提示格式，否则与主表数字不可比。

工程选型上，若任务以对白识别与事件时间定位为核心，音频视觉一体的小参数模型在本文基准上更具效率，长视频中分段奖励加思维链的路线有助于维持结构化格式。若任务以场景地点、环境与情绪氛围为核心，则大小模型差距收窄且绝对分数仍低，需要后处理或人工核对。原文未提供可对照的演示试听页，不应虚构听感，选型对比应固定片长、 Omni 标记与参数规模，并以遮挡字幕后的分数检验是否真正用到声音线索。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长、码率、前瞻延迟与实时系数，仅说明音频编码器为 Whisper large-v3 且与视频严格时间戳对齐，推理代价以 2 分钟约 4,000 词元示意长序列开销。
- **训练与评测数据**：对齐用约 1,000,000 条中英双语影视样本带时间戳识别监督，预训练用约 2,400,000 条中英双语长片数据，微调用约 45,000 条领域数据含 21,000 条横屏电影电视剧片段与 24,000 条竖屏短剧，评测基准为 10 部作品共 19.9 小时含 1,400 个场景与 16,800 余个事件。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量、训练步数与耗时，仅说明从 Qwen3-VL-8B 与 Whisper large-v3 初始化并经历多阶段训练。
- **核心超参数与配置**：原文未披露优化器、学习率、批大小、层数维度、码本、温度或损失权重，仅披露冻结与更新边界、随机帧遮挡、随机字幕遮挡与 GRPO 分段奖励等训练策略。
- **推理速度与部署开销**：模型参数量为 8B ，原文以 2 分钟片段约需 4,000 词元说明自回归长序列代价，延迟、首次响应时间、实时系数、吞吐与显存占用原文未披露。
- **开源产物与协议状态**：作者代码库当前可用，地址为 <https://github.com/TencentARC/OmniScript> ，说明文档部分覆盖安装与推理，权重下载、数据许可与系统可直接运行状态原文未明确。
- **附录与补充材料要点**：原文指向补充材料说明评测指标细节，附录关键证明、补充消融、许可限制或系统失效案例原文未系统披露。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：模型报告
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6045`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/oral/6045) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/9919.pdf)
- Track：Oral

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：8B模型事件总体37.7与定位69.3大幅超越235B开源模型的33.0和62.0，对话72.2超越部分专有模型，参数效率证据扎实。

- 核心优势：时间戳级配对表征与AV-DeepStack多层残差注入及先情节概要后事件字段的粗到细思维链解码设计完整可核对。

- 核心优势：思维链总体35.3升至37.0、分段奖励37.7优于全局37.0及音频注入对话提升16.2的直接消融链条完整。

- 主要短板：音频线索仅11.6远低于Gemini-2.5-flash的22.8，环境41.9与情绪49.5偏低，细粒度听视觉融合仍未解决。

- 主要短板：训练与思考数据经Gemini与DeepSeek蒸馏且评测语义字段同样依赖大语言模型打分，缺乏人工对照与统计检验。

- 主要短板：第6.1节误写三段实际四段且表3的11.12与表5的11.1精度口径不一致，存在表文瑕疵。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
