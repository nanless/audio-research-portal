---
title: "InteractiveAvatar: Real-Time Streaming Video Generation for Consistent and Intent-Aware Avatars"
date: 2026-11-29
draft: false
description: "针对流式数字人长时漂移与缺少意图理解的问题，InteractiveAvatar 以长短视觉记忆加推理反应模块结合四阶段蒸馏实现无限实时生成，在 500 个视频上取得对象一致与语义对齐最优并达到约 26.68 FPS，代价是图像质量与分布保真未最佳且依赖固定容量记忆与首帧先验。"
tags: ["自回归模型", "扩散模型", "实时处理", "语音驱动人像视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "实时流式生成兼顾长时一致与意图动作的数字人框架"
paper_digest_original_title: "InteractiveAvatar: Real-Time Streaming Video Generation for Consistent and Intent-Aware Avatars"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3402"
paper_digest_workbench_source_sha256: "508f854f357a98f3792a61ccc062b2d95f86114d1eb98b62dc7513e15729dca6"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3402"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1287.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对流式数字人长时漂移与缺少意图理解的问题，InteractiveAvatar 以长短视觉记忆加推理反应模块结合四阶段蒸馏实现无限实时生成，在 500 个视频上取得对象一致与语义对齐最优并达到约 26.68 FPS，代价是图像质量与分布保真未最佳且依赖固定容量记忆与首帧先验。"
paper_digest_reader_sections: [{"heading":"流式数字人为何难以兼顾长时稳定与意图理解","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"参考图像加语音到无限视频的完整流程与三路协同","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"长短视觉记忆如何用紧凑标记对抗时间漂移","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"状态循环、缓存切换与四阶段蒸馏如何实现意图响应","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果在哪些一致性指标上成立又让渡了什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉记忆、推理与蒸馏后一致性与速度如何变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"记忆容量、首帧先验与复现门槛决定的适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Quanyue Song"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yishan He"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Guo Zhi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"yanfei zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shihao Cheng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhixiang He"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chi Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Caigui Jiang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xuelong Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"8ea75d867053f6375775fb5d134ee80d2540fcc9042a8121dd7fb1b61b887d69","url":"/audio-research-portal/client/papers/2026-11-29/conference-c8f3f41e92ff42f48135ddb9/citation.bib"},"citation.json":{"sha256":"dfc20a0d043d9a84794b7458cd4ed8136cf879d533e793def3bd126dbe1bf4d5","url":"/audio-research-portal/client/papers/2026-11-29/conference-c8f3f41e92ff42f48135ddb9/citation.json"},"citation.ris":{"sha256":"d8f5b8c8bee21584f7568ab2841a9d0677a57500ac1483d2aaa95435c3033913","url":"/audio-research-portal/client/papers/2026-11-29/conference-c8f3f41e92ff42f48135ddb9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6ad4759a3fd10e26dfaef59e0aa3c307a565a9a36f075ca19e10b327146afce4","url":"/audio-research-portal/client/papers/2026-11-29/conference-c8f3f41e92ff42f48135ddb9/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3402"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3402"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1287.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "bf2f54a4fbdb088ce697541f65c093deb3ae10b52eea09d371a286372e17bff1"
paper_digest_api_reader_plan_sha256: "7adf6211ffad826e073645f3ee3f84550c8100078d0e3ed096ee1690367cb0af"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8fe17c5ed49a577ea18ea7555ecf8458db3ae1a308754a4c987e9c0b5cec5771"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "beb0f9def14fbef0267714178e383c6a111751f37b4ebd4cb7f5c5d7e3f5af69"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7ac8b1d9c23a8e26fb4d1d07ce80f218fca7d991b6f471fb48c84306b162036e"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 实时流式生成兼顾长时一致与意图动作的数字人框架

> 英文题目：*InteractiveAvatar: Real-Time Streaming Video Generation for Consistent and Intent-Aware Avatars*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3402`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3402) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1287.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 6.2/10 | 清晰度 6.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Quanyue Song：机构信息未能从会议 PDF 纯文本可靠映射
- Yishan He：机构信息未能从会议 PDF 纯文本可靠映射
- Guo Zhi：机构信息未能从会议 PDF 纯文本可靠映射
- yanfei zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Shihao Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Zhixiang He：机构信息未能从会议 PDF 纯文本可靠映射
- Chi Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Caigui Jiang：机构信息未能从会议 PDF 纯文本可靠映射
- Xuelong Li：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 论文处理音频驱动的人像视频生成，输入为一张参考人像图与用户语音，输出为与语音口型同步且身份与场景连续的视频流。现有实时流式方法多采用因果注意力，仅能看到邻近已生成块与参考图，当生成内容逐渐偏离初始参考时块间误差累积，形成长时间漂移与身份物体变形。另一条主流路线用大语言模型生成回复语音再驱动嘴部，并依赖音频与动作的粗粒度关联产生手势，缺少对用户意图的显式建模，难以生成看手表报时或怀抱介绍猫等细粒度意图对齐动作。

**核心思路与方法架构：** 与最接近的流式自回归扩散基线相比，实质增量是保留 Wan 2.2 5B 扩散主干与少步蒸馏的同时，增加可压缩的长短视觉记忆与由大语言模型驱动的推理反应控制。沿一条样本追踪，参考图经因果三维变分自编码器编码为隐变量，用户语音经语音识别转写为文本后送入大语言模型，模型同时输出动作提示与回复音频对应的稳定态提示，在回复音频播放期间扩散模型以动作提示加音频为条件合成嘴部与身体过渡，音频结束后切换为空音频加稳定态提示并保持静置。短时记忆以先进先出队列保存最近约 5 s 的压缩 token 以保证局部连贯，长时记忆保存固定容量 N 个全局代表 token，二者拼接为统一历史条件注入扩散变换器，推理时用语义多样性准则动态挑选关键帧，训练与推理均在流式块生成与键值缓存复用约束下运行。

**关键实验与核心代价：** 在自建的 500 个视频交互测试集上，于 H100 GPU 对比 7 个开源基线，本文方法对象级时间一致性 OBJ 为 85.2，高于 OmniAvatar 的 82.8、WanS2V 的 82.6 与 LiveAvatar 的 76.9，文本视频对齐 TV 为 25.93，高于 LiveAvatar 的 25.78，身份保持 ID 为 4.51，低于 LiveAvatar 的 4.53，唇音同步 SynC 为 4.86，低于 OmniAvatar 的 4.94 与 LiveAvatar 的 4.91，同步距离 SynD 为 7.91，优于 LiveAvatar 的 8.17 但次于 OmniAvatar 的 7.87，帧率 FPS 为 26.68，高于 LiveAvatar 的 21.94。帧级真实度 FID 为 80.2 与时空一致性 FVD 为 701.4，均非最优，最优为 HYAvatar 的 76.5 与 632.6，IQA 为 3.87 与 ASE 为 3.89 同样非最优。论文未提供人工主观 MOS 听测，仅用 Q-align 与美学分、FID 与 FVD、Gemini 判定的 OBJ、DINOv3 判定的 ID 与 VideoCLIP-XL v2 判定的 TV 等客观与模型代理指标评估。主导代价来自记忆与蒸馏，去除整个长短记忆后 OBJ 从 85.2 变为 78.4 而 FPS 从 26.68 变为 30.04，去除蒸馏后 FPS 从 26.68 变为 1.27 且无法完成长视频生成，端到端首帧时延约 2.6 s，其中扩散变换器约 450 ms、变分自编码器解码约 50 ms、大语言模型音频回复约 1600 ms、其余开销约 450 ms。

**适用边界与深读导览：** 结论成立前提是外观与动作偏离参考图幅度有限且记忆容量足以覆盖关键场景，作者承认长视频或大幅运动下早期隐变量被丢弃会导致退化与物体消失，首帧不存在的物体被指令提及时可能突兀出现。未覆盖场景包括大幅离身运动、复杂多物体交互与低延迟口语打断，部署仍受 H100 GPU 与大语言模型时延主导。欲深究压缩重建目标与动态选帧冗余度公式可查下方方法概述和架构，欲核对主对比与消融数值可查实验结果两表。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 流式数字人为何难以兼顾长时稳定与意图理解

实时流式数字人需要把一张参考图像和持续进入的用户语音变成无限延长的人像视频，输出既要口型与语音对齐，又要身体动作自然，还要在场景变化中保持身份与衣着稳定。已有音频驱动路线多用扩散变换器逐块自回归生成，条件只有参考图像、相邻已生成块与音频，感受野较窄。当对话持续数十秒以上，生成内容逐渐偏离初始参考，相邻块之间容易出现漂移，这是长时一致的物理瓶颈。

第二类瓶颈来自交互理解。多数方法把大语言模型生成的应答语音直接作为动画条件，依靠训练数据中学到的粗粒度音频与动作关联合成手势，缺少对用户意图的显式建模。例如用户说请看一下手表并告诉时间，理想行为是低头看表并报时，而纯音频驱动难以生成看表这类细粒度意图对齐动作，只能保持说话表情，导致行为真实感不足。

为同时解决这两个矛盾，本文提出 InteractiveAvatar 框架，把长短视觉记忆机制与推理反应模块嵌入实时流式扩散生成。长短视觉记忆分别保留近期稠密帧与全局代表性状态，推理反应模块负责把语音转写文本解析为动作提示与应答音频，并在倾听与执行状态之间循环。作者报告该组合在长时生成中保持对象一致，同时支持复杂多轮指令的实时响应。

从研究生视角看，这篇工作的核心问题可以概括为如何在少步蒸馏的因果生成约束下，既记住足够久的外观，又听懂下一步该做什么。后续小节将沿参考图像加语音到视频的完整路径，拆解记忆压缩与选择、状态循环与缓存切换、四阶段训练，以及定量结论成立的评测前提与代价，帮助读者复述方法与实验边界。

记忆分工上，短记忆在固定窗口内保存近期稠密压缩标记，保障相邻块过渡平滑，长记忆以固定容量保存全局代表性标记，稳定整体外观。压缩模块由卷积层与注意力组成，时间压缩比保持为 1，避免跨隐变量合并，便于流式逐个更新。新帧压缩后推入短记忆并弹出最旧标记，弹出帧经语义编码计算冗余分数，若替换后冗余更低则保留，否则遗忘，从而自适应覆盖不同场景。

交互执行上，输入语音先转写为文字，再与上一稳定态提示一同送入大语言模型，得到动作提示、应答音频与新的稳定态提示。应答播放期间以动作提示加音频共同驱动口型与肢体，播放结束则清空音频并切换为稳定态提示静置等待。当动作提示切换时，相邻已生成块的提示条件键值会被重新编码计算，仅刷新受影响块以降低延迟。四阶段训练先建立语音驱动基座，再训练压缩模块，再做因果初始化，最后蒸馏为少步自回归生成器。

### 参考图像加语音到无限视频的完整流程与三路协同

系统输入为一张人物参考图像与连续用户语音，输出为无限时长的人像视频流。语音先经语音识别转写为文本，再与上一轮稳定提示一起送入大语言模型，得到动作提示、应答音频与新的稳定提示。视频侧以 Wan 2.2 5B 为骨干，在 576p 分辨率下以每块 3 个隐变量的方式流式合成，文本经 T5 编码注入交叉注意力，音频经语音编码器注入另一路交叉注意力，参考块与记忆共同提供外观约束。

要一次看清三部分如何协同，建议沿总览图的箭头顺序阅读。左上为推理反应分支，从用户语音到动作状态与稳定状态的切换，中上为扩散变换器与解码器主路，右中为记忆压缩与选择回路，右下为蒸馏训练回路。先把握主路的前向方向，再看记忆回路如何把已生成视频送回条件端，有助于理解后续细节。

[![原论文 Figure 2：Overview of InteractiveAvatar, which consists of (a) The Reasoning-Reaction Module (RRM) performs…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/99d2e373846e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/99d2e373846e/figure-2.png)

*论文图 2：三分支协同总览：推理反应、流式推理记忆回路与蒸馏训练回路的连接关系（原论文 Figure 2）。*

总览图左部显示用户语音经语音识别进入大语言模型，模型输出音频与提示，并通过状态循环在动作状态与稳定状态之间切换，下方示例为坐到沙发上玩手机并报时的动作提示与稳定提示。中上部显示扩散变换器包含自注意力、文本交叉注意力、音频交叉注意力与前馈网络，后接视频解码器输出视频并写入缓存。右中部显示记忆压缩模型由三维卷积、激活与注意力堆叠组成，输出参考块、相邻块、短记忆与长记忆，再由动态关键帧选择更新。右下部显示条件、键值缓存与记忆缓存进入预训练扩散变换器，以真实与伪分支差值形成蒸馏损失回传梯度。

端到端执行时，参考图像只在首块经视频编码器编码一次，相邻已生成块与长短记忆经拼接后与下块噪声一起进入扩散变换器，输出经解码器成像。为实现实时，推理侧采用键值缓存避免重复计算，并把扩散变换器与解码器部署在不同设备上并行加速。原文给出延迟分解为扩散变换器约 450 ms、解码约 50 ms、语言模型音频应答约 1,600 ms、其他开销约 450 ms，首帧时间约 2.6 s，体现了语言模型是主要瓶颈。

### 长短视觉记忆如何用紧凑标记对抗时间漂移

只保留参考图像与最近数块的因果注意力难以覆盖数十秒前的外观，全部历史存下来又会使显存与计算随时间线性增长。长短视觉记忆把记忆分为两路，短记忆保存近期压缩标记以保证局部连贯，长记忆保存全局代表性标记以稳定身份与物体外观。两者拼接为统一历史表示，同时送入扩散变换器，使模型兼顾局部连续与长程依赖，这是与仅用相邻块的最近基线的实质增量。

理解该机制建议对照训练与推理两张子图阅读。左侧训练子图强调随机采样如何构造长短记忆源，右侧推理子图强调每生成一块后记忆如何压缩、插入与淘汰。抓住短记忆先进先出、长记忆按语义多样性保留这两条更新规则，就能把握防止时间漂移的关键。

[![原论文 Figure 3：LSVM Mechanism.(a) During training, long-term memory frames are randomly sampled, while…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/99d2e373846e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/99d2e373846e/figure-3.png)

*论文图 3：长短记忆训练与推理对比：随机采样构造记忆与按冗余分数动态更新记忆（原论文 Figure 3）。*

左子图标注早于 5 s 的历史作随机采样、近 5 s 作全部保留，分别经视频编码器与记忆压缩模型形成长记忆与短记忆，另一路原始帧经噪声调度加噪后与扩散变换器输出比较形成损失。右子图顶部显示长记忆、短记忆与相邻块拼接噪声后经扩散变换器生成隐变量，再进入动态关键帧选择。中部显示新隐变量插入相邻块并压缩进短记忆，短记忆溢出帧经视频编码与语义编码得到平均特征，计算替换前后的冗余分数，若新冗余更低则替换更新，否则遗忘。

实现上压缩模型由卷积层加注意力组成，时间压缩比设为 1，避免跨隐变量合并，便于流式逐块分离更新。短记忆为长度固定的先进先出队列，初始化为首帧重复填充，新隐变量压缩后推入并弹出最老标记。弹出帧的真实图像经 SigLIP2 提取语义向量并平均，长记忆按平均余弦相似度计算全局冗余，仅当候选帧能降低冗余时才按时间顺序插入，否则丢弃。训练时长短记忆源取 5 s，容量参数原文未披露具体数值。

### 状态循环、缓存切换与四阶段蒸馏如何实现意图响应

推理反应模块把多模态输入与视频合成桥接起来。给定用户文本与上一轮稳定提示，大语言模型同时输出动作状态与稳定状态，动作状态包含动作提示与应答音频，稳定提示描述动作完成后的静态外观。生成时若应答音频非空，模型以动作提示加音频为条件驱动口型与身体过渡，音频结束后条件切换为空音频加稳定提示，保持人物静止而不漂移，直到下一条指令到达形成推理、反应与稳定的循环。

状态切换带来缓存一致问题。自回归生成中相邻块的键值缓存基于旧提示计算，当动作提示更新时直接复用会与新指令冲突。缓存切换在提示变化时用新文本条件重新编码并重算受影响相邻块的提示相关键值张量，仅刷新受影响块，后续注意力即使用更新后的缓存。这一设计避免全序列重算，以较小的重编码代价加速动作执行与场景过渡，降低感知延迟。

为把双向骨干变为实时流式模型，作者采用四阶段流程。第一阶段在约 3,000,000 个片段的大规模视听数据上训练图像音频到视频模型，建立语音驱动能力，数据含说话头数据集、影视数据与私有长对话数据。第二阶段在视频重建任务上预训练压缩模块，第三阶段用块因果注意力逼近双向教师的常微分方程轨迹并联合优化记忆模块，第四阶段用自强制分布匹配蒸馏为少步自回归生成器。训练在 64 张 H100 上进行，第一阶段 50,000 步，第二阶段 30,000 步，第三与第四阶段各 20,000 步，学生分支学习率 1e-5，伪分数分支学习率 2e-6，并用全分片数据并行降低显存。

推理侧为分块自回归，噪声块逐块去噪成像并更新缓存与记忆，无需等待全序列完成。稳定状态下音频条件置空，仅用稳定提示约束外观，减少不必要的运动漂移。原文未披露采样步数、音频采样率与每秒帧数等信号规格，也未给出压缩标记维度与长短记忆容量的具体数值，因此 1 秒样本的精确张量形状无法完整复原，只能从每块 3 个隐变量与 5 s 短窗推断其分块粒度，复现时需以开源配置为准。

### 主结果在哪些一致性指标上成立又让渡了什么

评测在 500 个视频组成的测试集上构造从简单短交互到复杂长交互的场景，并在指定时刻切换动作，非实时模型分批推理并以前一批末尾帧作为下一批参考以拼接长视频。视频质量用图像质量与美学分数、FID 与 FVD 衡量，口型同步用同步置信与距离衡量，对象一致用大模型打分、身份保持用视觉特征衡量，语义对齐用视频文本模型衡量，方向为质量、同步置信、对象、身份、语义与帧率越高越好，分布距离与同步距离越低越好。对比如 StableAvatar、OmniAvatar 等 7 个开源基线，在 H100 上比较速度。

在阅读定性对比前，建议先明确观察维度。左右两组分别为持手机说话的男子与持书说话的女子，行方向为不同方法，列方向为 5 s、20 s、40 s 与 60 s 4 个时刻，红色框标出需要重点比较的手部与物体区域。先看动作是否出现，再看物体形状与颜色是否随时间稳定，有助于判断一致性差异。

[![原论文 Figure 4：Qualitative comparisons with state-of-the-art methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/99d2e373846e/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/99d2e373846e/figure-4.png)

*论文图 4：两种动作指令下四种方法在 5 s 至 60 s 的一致性对比（原论文 Figure 4）。*

像素显示首行方法在两组场景中均未出现手机或书本，手势也与指令不符，第二行方法在左侧出现手机但背景出现退化，右侧未出现书本。第三行方法能触发手机与书本，但手机形状在各时刻变化明显，书本位置从手部滑落到腿部附近。最末行本方法在左侧各时刻均稳定手持手机，在右侧各时刻均稳定手持书本，人物身份与背景保持连贯，物体外观变化最小，与作者关于动作遵循与对象一致的描述相符。

作者报告定量上本方法未在图像质量、美学、FID 与 FVD 上取得最佳，但保持了可接受的视觉保真，在对象一致与文本视频对齐上取得最高，身份保持具有竞争力，口型同步准确，且以约 26.68 FPS 的速度快于全部基线，轻量 5B 规模降低了硬件需求。需要强调的前提是结论依赖客观与神经代理指标，缺少人工听测的平均意见分与置信区间，也未报告多次运行的方差与失效案例分布，因此最高仅在本次测试集与所列指标下成立，跨场景泛化仍需谨慎看待。

### 去掉记忆、推理与蒸馏后一致性与速度如何变化

消融围绕记忆、推理与蒸馏 3 路展开。记忆侧比较去掉长记忆、把动态选择换为随机采样、去掉整个长短记忆 3 种设置，场景固定为佩戴手表的交互。推理侧比较固定动作提示去掉状态循环、去掉缓存切换、去掉整个推理反应模块 3 种设置，观察动作执行与延迟。速度侧比较去掉分布匹配蒸馏的设置，验证实时性的来源。指标聚焦对象一致、身份保持、语义对齐与帧率，避免被图像质量的波动掩盖归因。

观察消融图时建议左右分开阅读。左侧四行为手表特写，分别对应去掉长记忆、去掉动态选择、去掉长短记忆与完整模型，重点看表盘形状与表带颜色是否稳定。右侧四行为持书女子全身像，分别对应去掉状态循环、去掉缓存切换、去掉推理反应与完整模型，重点看书本是否按指令出现与翻动。先看完整模型再回看缺失项，差异更为直观。

[![原论文 Figure 5：Qualitative ablation of InteractiveAvatar.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/99d2e373846e/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/99d2e373846e/figure-5.png)

*论文图 5：手表细节与持书动作的消融对比：记忆缺失导致漂移而推理缺失导致动作缺失（原论文 Figure 5）。*

左侧像素显示去掉长记忆后表盘在各帧间在圆白盘与黑方盘之间跳变，去掉动态选择后白色表带出现扭曲，去掉整个记忆后手表在黑白款之间大幅变化且背景虚化加重，完整模型各帧均为白色表带圆形表盘且手部交互连贯。右侧像素显示去掉状态循环后女子始终手持书本缺少动作变化，去掉缓存切换后书本出现较慢且翻书滞后，去掉推理反应后女子始终双手交叠未持书，完整模型从双手交叠自然过渡到持书翻阅，动作与指令对应最为完整。

定量上去掉长记忆后对象一致降至 82.6，去掉动态选择为 83.1，去掉整个记忆大幅降至 78.4，但帧率升至 30.04，说明记忆带来计算代价。去掉状态循环后语义对齐降至 25.42，去掉整个推理反应后进一步降至 24.89，完整模型为 25.93，去掉缓存切换主要增加响应延迟。去掉蒸馏后帧率仅为 1.27，且作者说明无法完成长视频生成，只能以前一片段末帧作为下一片段首帧拼接并逐渐退化，证明少步蒸馏是实时的必要条件。消融缺少对方差与显著性的检验，数值差异的统计稳健性原文未讨论。

### 记忆容量、首帧先验与复现门槛决定的适用边界

作者明确指出的首要边界是记忆容量与选择策略的限制。长记忆容量固定且短记忆按先进先出淘汰，当视频很长或运动幅度很大、显著偏离参考帧时，早期隐变量会被丢弃，部分生成物体可能逐渐消失。手表、手机与书本等细小物体的形状在长时间后仍可能出现漂移，说明压缩标记无法无损保留全部高频外观细节，这是用紧凑标记换取无限时长的直接代价。

第二类边界与首帧先验有关。若指令提到的物体在首帧中不存在，物体可能突然出现而缺少平滑过渡，作者认为这部分由基模型能力决定，提示词设计可在一定程度上缓解但难以根治。例如凭空变出手表或猫爬上肩膀的场景，需要模型同时完成物体生成与动作协调，超出纯记忆机制的能力范围。未来工作提出用更大规模数据与算力端到端训练，以获得更自然的交互，但具体数据配比与算力规划原文未披露。

复现层面需要区分三件事。资源状态显示本次未发现可验证的公开代码、权重、数据下载或演示页，因此不能认为系统可直接运行，附录亦未提供补充证明或许可说明。训练侧需 64 张 H100 与约 3,000,000 个片段的三部分数据，其中私有对话数据无法获取，完整复现门槛较高。推理侧需多设备分别部署扩散变换器与解码器，并实现键值缓存与记忆缓存的协同更新，首帧时间约 2.6 s 中语言模型占约 1,600 ms，实际部署需重点优化该环节。

工程选型上，若任务要求数十秒以上的连续直播且指令涉及拿取、佩戴与走位等意图动作，长短记忆加推理反应的路线在一致性与可控性上有优势，代价是记忆压缩与语义编码的额外开销以及首帧依赖。若仅需短时口播且无复杂动作，更轻的纯音频驱动基线可能在图像质量与分布保真上更优。建议在自有长交互测试集上同时考察对象一致、身份保持、语义对齐与帧率，并在 60 s 附近检查小物体是否消失，再决定是否接受本文的权衡。

训练与推理配置进一步决定复现门槛。原文以 576p 分辨率生成，每块产生 3 个隐变量，在 64 张 H100 上完成多阶段训练，学生分支与伪分数分支采用不同学习率，并以混合分片策略降低显存占用。推理侧以键值缓存避免重复计算，并将扩散变换器与解码器置于不同设备流水线并行，其中扩散变换器约 450 ms，解码约 50 ms，其余开销约 450 ms，首帧约 2.6 s 中语音应答占约 1,600 ms。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与每秒帧数，视频侧在 576p 分辨率下每块生成 3 个隐变量，短记忆源取 5 s，长短记忆容量与压缩维度未披露具体数值
- **训练与评测数据**：约 3,000,000 个过滤后片段，含说话头数据与影视数据及私有长对话数据，评测用 500 个视频构造长短交互场景
- **算力与训练耗时**：训练用 64 张 H100，推理把扩散变换器与解码器部署在不同设备并行加速并使用键值缓存
- **核心超参数与配置**：第一阶段 50,000 步，第二阶段 30,000 步，第三与第四阶段各 20,000 步，学生分支学习率 1e-5，伪分数分支学习率 2e-6，全分片数据并行混合分片
- **推理速度与部署开销**：扩散变换器约 450 ms，解码约 50 ms，语言模型音频应答约 1,600 ms，其他约 450 ms，首帧约 2.6 s，完整模型约 26.68 FPS
- **开源产物与协议状态**：原文未披露代码与权重及数据下载与演示页状态，本次未发现可验证公开资源，无法直接运行
- **附录与补充材料要点**：原文未披露附录补充证明与许可说明，失效案例仅在正文描述为长视频退化与物体突现

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 6.2/10 | 清晰度 6.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3402`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3402) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1287.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在500视频交互集上OBJ达85.2与TV达25.93及FPS达26.68均居同表最高，速度优势可核对。

- 核心优势：直接消融覆盖长时记忆、动态选帧、状态循环、缓存切换与蒸馏，去除整体记忆后OBJ从85.2降至78.4因果明确。

- 核心优势：给出H100端到端首帧约2.6秒的DiT约450毫秒与LLM约1600毫秒等分项耗时及键值缓存流水线细节。

- 主要短板：未安排人工主观MOS或CMOS听测，交互自然度仅由Q-align与Gemini判定的OBJ等客观与模型代理指标间接反映。

- 主要短板：大语言模型具体版本与参数冻结边界及ASR型号未说明，公式8排版截断致完整求和与损失权重未披露。

- 主要短板：自建500视频对话集与三百万片段中自有部分未公开，长视频大幅运动下早期隐变量丢弃致退化限制公平核查。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
