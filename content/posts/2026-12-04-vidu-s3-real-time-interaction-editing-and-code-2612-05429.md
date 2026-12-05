---
title: "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming"
date: 2026-12-04
draft: false
tags: [语音驱动人像视频生成, 扩散模型, 混合专家模型, 流式处理]
categories: [论文速递]
description: "针对离线一次性生成无法实时响应语音指令与玩法变化的问题，Vidu S3 以共享混合专家骨干的分块因果扩散实现 1080p 实时化身编辑与游戏渲染，在 7 项化身任务与公开编辑基准上取得最高总体分，代价是渐进式换衣与长时连续性仍偏低且游戏玩法逻辑本身未被直接评测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.05429"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "实时互动视频如何同时接住对话化身流式编辑与可玩游戏"
paper_digest_original_title: "Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.05429v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.05429v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.05429v1.pdf"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 5.8
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对离线一次性生成无法实时响应语音指令与玩法变化的问题，Vidu S3 以共享混合专家骨干的分块因果扩散实现 1080p 实时化身编辑与游戏渲染，在 7 项化身任务与公开编辑基准上取得最高总体分，代价是渐进式换衣与长时连续性仍偏低且游戏玩法逻辑本身未被直接评测。"
paper_digest_reader_sections: [{"heading":"离线一次性生成为何接不住面对面互动与可玩游戏","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三套系统如何共用同一分块因果骨干实现实时 1080p","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"化身如何用自回放学会看自己过去的生成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"编辑与游戏如何复用同一骨干实现帧对齐渲染","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"化身七项任务为何总体领先但渐进过渡仍偏弱","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"编辑在保持源运动上为何拉开差距","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"在什么前提下选型与复现才成立","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jintao Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kai Jiang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jintao Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Deyuan Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yaole Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xu Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jungang Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zinan Guo"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qi Jia"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kunyan Dai"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiaohang Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yangshuai Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haopeng Jin"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jingjiang Zhou"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zikun Dai"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhanqiang Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Huimei Wu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shuyue Xiong"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Baijun Song"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xuanyi Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Siyu Tao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haoxu Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ran Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Dechuang Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuji Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mang Ning"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chengyang Ye"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Lei Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Min Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hongzhou Zhu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hengkai Tan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zeyuan Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chendong Xiang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kaiwen Zheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhijie Deng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fan Bao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jianfei Chen"},{"affiliations":["Tsinghua University, Shengshu Technology Open-source Model:"],"name":"Jun Zhu"}]
paper_digest_abstract_sha256: "63c23e0823de878b8c6ed9c15b5a9a80de493c1890aa662eeb43c24c3c692af9"
paper_digest_sidecars: {"citation.bib":{"sha256":"f7aec71b54ab5cbc5205fc5a285dce1a0a6a03a4863c137876a220a7982088fe","url":"/audio-research-portal/client/papers/2026-12-04/2612-05429/citation.bib"},"citation.json":{"sha256":"5468c4c90453f7fdf5a7c07985eed40f9642523abee8e3da34cf6cfd5cc13e26","url":"/audio-research-portal/client/papers/2026-12-04/2612-05429/citation.json"},"citation.ris":{"sha256":"9735f061d3fa4eb50775f1a117741515294f046e863631bfbaaa69b9b1504a1e","url":"/audio-research-portal/client/papers/2026-12-04/2612-05429/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e661d32362547dfa897a0319e55cd16c5932f0fc8cf7be796f1c7b3f1452256e","url":"/audio-research-portal/client/papers/2026-12-04/2612-05429/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e54fd9c54915dbd0948e2497fcc19f93db92d8013d62d11065fc52a232c30e54"
paper_digest_api_reader_plan_sha256: "ed2398a653d1956d8157a3ebefc25122e9deb729701023f8f3c1d56f0cc39d3d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e1406c68e7edf134f5346c72a82118c4032d346a2498edc5e03f39a57337e879"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "1fd20646760c4586d1cc03ab11a42cce3e7cae3202031c98e5dc6d1239cf1f92"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "186eeeff02cb2dc16a948361826139ce4e2002cc44d2ca48f2311307b9527143"
paper_digest_api_reader_author_count: 38
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "98392d3bebbcfe818aa0ad61396090d80ba5a7b91400c66f2d05ba84beb67863"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 实时互动视频如何同时接住对话化身流式编辑与可玩游戏

> 英文题目：*[Vidu S3: Real-Time Interaction, Editing, and Code-Driven Gaming](https://arxiv.org/abs/2612.05429v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.8/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 6.0/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Jintao Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Kai Jiang：机构信息未能在本次解析中与作者逐人可靠绑定
- Jintao Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Deyuan Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yaole Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Xu Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Jungang Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Zinan Guo：机构信息未能在本次解析中与作者逐人可靠绑定
- Qi Jia：机构信息未能在本次解析中与作者逐人可靠绑定
- Kunyan Dai：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiaohang Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yangshuai Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Haopeng Jin：机构信息未能在本次解析中与作者逐人可靠绑定
- Jingjiang Zhou：机构信息未能在本次解析中与作者逐人可靠绑定
- Zikun Dai：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhanqiang Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Huimei Wu：机构信息未能在本次解析中与作者逐人可靠绑定
- Shuyue Xiong：机构信息未能在本次解析中与作者逐人可靠绑定
- Baijun Song：机构信息未能在本次解析中与作者逐人可靠绑定
- Xuanyi Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Siyu Tao：机构信息未能在本次解析中与作者逐人可靠绑定
- Haoxu Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Ran Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Dechuang Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuji Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Mang Ning：机构信息未能在本次解析中与作者逐人可靠绑定
- Chengyang Ye：机构信息未能在本次解析中与作者逐人可靠绑定
- Lei Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Min Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Hongzhou Zhu：机构信息未能在本次解析中与作者逐人可靠绑定
- Hengkai Tan：机构信息未能在本次解析中与作者逐人可靠绑定
- Zeyuan Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Chendong Xiang：机构信息未能在本次解析中与作者逐人可靠绑定
- Kaiwen Zheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhijie Deng：机构信息未能在本次解析中与作者逐人可靠绑定
- Fan Bao：机构信息未能在本次解析中与作者逐人可靠绑定
- Jianfei Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Jun Zhu：Tsinghua University, Shengshu Technology Open-source Model:

## 📌 核心摘要

**问题与瓶颈：** Vidu S3 面向实时交互视频，人物分支以语音、文本指令与视觉参考生成人物视频，编辑分支以指令改写输入视频流，游戏分支以低保真 RGB 玩法帧与风格图渲染可玩世界，三者均输出 1080p 视频并支持左右眼同步视图。现有离线扩散范式对整段视频同步多步去噪，结束后才输出完整干净视频，用户无法在流中插入动作、更换服装背景或改变玩法。上述等待式流程难以满足面对面交流、直播与游戏所需的即时响应，因而需要流式建模维持连贯与同步。

**核心思路与方法架构：** 核心直觉是以块因果流式扩散主干维持时序连贯，再用对齐约束与单步超分保真细节与同步。以人物流为例，语音经语义特征与潜变量按约 0.5 s 切块，首帧干净潜变量与可选参考图及文本编码同噪声块一起送入块因果联合注意的扩散 Transformer 预测速度，并缓存注意力汇点与滑窗历史逐块自回归生成。精化器将上采样潜变量与高斯噪声按固定噪声水平混合，经单次双向速度预测恢复高分辨率潜变量，并用上一块末帧重编码的 RGB 参考与块对齐语音保持口型同步，再经保持时序状态的 VAE 解码输出。编辑分支去掉音频条件并使目标帧仅注意同一时刻源帧，游戏分支以引擎低保真 RGB 帧替代源视频并以独立风格图控制纹理光照，推理侧以分层混合注意力、线性层量化、整网 CUDA 图与多 GPU 并行在消费级 GPU 上支撑超过 130B 参数的混合专家模型。

**关键实验与核心代价：** 在 S3-Bench-Editing 全量 229 例上，Vidu S3-Editing 的 Overall 为 3.53，高于最强可比基线 XMAX X2.1 的 3.13。在 Sparkle 指令引导背景替换上，Vidu S3-Editing 的 Overall 为 3.1488，高于 JoyAI-Video-Edit 的 3.1469，其中 OVQ 为 3.033 高于 2.897，FI 为 3.325 高于 3.214，BVQ 为 3.134 高于 3.031，而 IC 为 3.330 低于 3.516。在 HOIVG 上，Vidu S3-Avatar 的 TA 为 7.678，高于 TaoMate-R1 的 7.601，Sync-C 为 8.866 高于 6.680，Sync-D 为 7.351 低于 8.065，其中 Sync-D 越低越好。在 142 个单人配对片段的 MoChaBench 上，Vidu S3-Avatar 的 Sync-C 为 6.6674 高于 MoCha 参考视频的 6.4090，Sync-D 为 7.9544 低于 8.1481；在 GroundedInter 上，Vidu S3-Avatar 的 CLAP 为 0.3006，高于同组排名的 LongCat-Video-Avatar 1.6 的 0.2968，Full-step 为 56.93% 高于 22.06%。推理侧声称在消费级 GPU 上实时输出 1080p 视频，但原文未披露 RTF、时延或显存实测口径。

**适用边界与深读导览：** 上述结论成立于渲染片段质量与偏好比较，不覆盖运行时代码更新正确性、可执行状态跨场景持久性与交互规则验证，超出 60 s 至 180 s 长编辑、5 s 渲染与 10 s 世界模型固定协议及多参考多标签组合则未验证。需深究流匹配目标与块因果缓存、自重放训练与超分参考构造及各基准评分协议，可查阅长文第 2 章至第 4 章方法与第 6 章评测章节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/shengshu-ai/Vidu-S3> — 链接不可用（HTTP 404）

- 论文所列链接：<https://huggingface.co/GensPI/Vidu-S3> — 链接不可用（HTTP 401）

- 论文所列链接：<https://vidu.com/vidu-stream> → <https://www.vidu.cn/vidu-stream> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离线一次性生成为何接不住面对面互动与可玩游戏

以往高质量视频模型多采用离线一次性范式，用户输入提示后需等待数分钟乃至数十分钟才能拿到完整视频，期间无法主动干预。原文以简单需求模型说明动机，设每位用户对实时互动视觉内容的需求为 \(\alpha\)，取值在 \([0,1]\) 区间，例如 \(\alpha = 0.5\)，则总需求随用户数 \(N\) 以 \(\alpha \times N\) 扩展。若离线生成需求为 \(\beta\)，可被重复播放与分享，生成需求近似为 \(\beta \times N / m\)，其中 \(m\) 为平均播放次数。当 \(\alpha \approx \beta\) 且 \(m > 100\) 时，实时互动需求远大于离线生成需求。

这种等待源于离线扩散范式，模型对全片同步多步去噪，最后才输出干净视频。该范式适合离线创作，却难以支撑面对面交谈、直播、游戏等需即时响应的体验。用户希望边说边演、边播边改、边玩边生成世界，系统须在视频流持续输出的同时接受新语音、文本与视觉参考，并保持人物、动作与场景连贯。

#### 3 套系统的分工与衔接

为此原文提出 Vidu S3 家族，包含 3 套系统。Vidu S3-Avatar 以语音、文本指令与视觉参考驱动人物，支持中途拿物、换衣与换背景。Vidu S3-Editing 以文本指令与可选视觉参考对输入流逐帧编辑，覆盖换衣、风格迁移、背景替换、主体替换、局部编辑与视觉特效。Vidu S3-Game 先由编码智能体生成可玩代码与低保真 RGB 玩法画面，再由流式渲染器按风格图增添纹理与光照。

与 Vidu S2 相比，S3 保留自回归历史训练思路，统一改用更大混合专家骨干，3 套系统均输出 1080p 实时视频，并将双目立体流程扩展至游戏渲染。化身侧以约 0.5 s 小块连续生成，对话模型负责人物回复语音，视觉语言模型负责动作规划与近期画面检查，状态机负责协调语音、动作与参考变更并把人物与场景细节带入每段提示。

#### 因果流式的共同约束

编辑侧将每个输出帧与同一时刻源帧关联，以帧对齐注意力保持源运动与时间，再以单步超分细化并保留源音频。游戏侧由编码智能体维护世界状态与玩法代码，引擎渲染显示布局、运动与基本物色的低保真画面，视频模型只负责外观增强并以独立风格图决定纹理与光照。核心矛盾在于因果流式只能看到过去块，难以兼顾长时间身份保持、指令遵循与非目标内容保护，而源运动保持、参考保真与视觉质量之间存在明显张力，这正是后文评测需要检验的前提。

### 三套系统如何共用同一分块因果骨干实现实时 1080p

S3 基座是可同时生成视频与音频的双向扩散模型，支持多参考图条件。其扩散变换器主干对视频、音频与文本分别做令牌投影，再做联合注意力。视频流首个块用稠密前馈网络，后续块用稀疏混合专家前馈网络，音频与文本流全程用稠密前馈网络。流式推理时每小块约生成 0.5 s 视频，多个连续小块对应同一段文本描述。以 1 秒语音驱动为例，可按外部语音经双编码器对齐至两块隐变量，首帧与参考图提供全流共享外观，每块含噪隐变量经分块因果注意力预测速度，低分辨率隐变量经一步超分至高分辨率的顺序理解，原文未披露具体令牌数与通道维度。

为看清 3 路信号如何分流投影再汇入同一联合注意力，请沿下图从左向右阅读。左侧视频分支同时纳入参考图与含噪帧，语音分支并行使用两类编码器，文本分支经文本编码器投影，右侧则展示扩散步数与缓存历史如何进入分块因果注意力与 3 路前馈网络，注意首块稠密与后续稀疏的差异。

![原论文 Figure 4：Streaming architecture of Vidu S3-Avatar.](/audio-research-portal/images/papers/2612.05429/figure-4-1cb9ad3b7acc8818.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 4）

*论文图 4：三路令牌投影汇入分块因果联合注意力的化身主干结构（原论文 Figure 4）。*

图中左侧令牌投影区分视频、语音与文本三列，视频列同时接入参考隐图像与含噪隐帧，语音列将外部语音分别送入 DAC 与 Wav2Vec2 再汇入音频投影，文本列经 T5 Gemma 投影。三列令牌与扩散步数、缓存历史共同进入中间联合注意力模块，右侧 DiT 结构按多层堆叠，视频前馈网络首块稠密、后续稀疏混合专家，音频与文本前馈网络保持稠密。该结构使外观参考、语义语音与指令文本在同一注意力中交互，同时只允许关注过去块以支持流式。

流式化身在扩散步数 \(t_{i}\) 对第 \(i\) 个组块预测速度，条件包括干净首帧隐变量 \(\mathbf{r}_{\mathrm{first}}\)、可选参考 \(\mathbf{r}_{\mathrm{ref}}\)、块对齐语音 \(\mathbf{a}_{i}\)、段文本 \(\mathbf{c}_{i}\) 与过去缓存 \(\mathbf{h}_{\lt i}\)。其中 \(i = 1,\dots,M\) 遍历全片组块，\(\mathbf{x}_{t_{i}}^{i}\) 为含噪隐变量，噪声为标准高斯分布，目标速度为噪声减去干净隐变量。

\[\hat{\mathbf{v}}^{i}=f_{\theta}^{\mathrm{ar}}\!\left(\mathbf{x}_{t_{i}}^{i},t_{i},\mathbf{r}_{\mathrm{first}},\mathbf{r}_{\mathrm{ref}},\mathbf{a}_{i},\mathbf{c}_{i},\mathbf{h}_{\lt i}\right),\]

该式本质是整流流匹配的速度回归，模型学习从含噪点指向干净点的方向，物理直觉是沿直线轨迹一步步去噪。首帧与参考提供外观锚点，语音提供口型与表情节拍，文本提供动作语义，缓存提供时间连贯。当扩散步数接近 0 时输入接近干净，预测接近残余噪声方向，当接近 1 时输入接近纯噪声，模型更依赖条件重建结构。预测速度经换算可恢复干净隐变量估计，直接送入解码器生成当前块 RGB，并作为历史影响后续块，误差会沿时间累积，因此需要后文自回放训练抑制漂移。

### 化身如何用自回放学会看自己过去的生成

化身数据先做镜头切分与质量筛选，去除水印遮挡与画外持续语音，再用目标语音分离保留原时间线并分离背景音。为训练中途响应，原文用视频到视频模型合成 4 类过渡，花束由手带入视野、手袋带出视野，换衣与换景在切点拼接并保留源音频。每段成品配 2 级描述，全片描述人物、地点与事件顺序，段描述记录动作进展与切换时间戳，参考图仅与新外观开始的段关联。

为理解模型如何克服自回归训练与推理不一致，请按左中右三栏阅读下图。左栏为无梯度展开与加噪窗口采样，中栏为单次可微分块因果重放与注意力掩码，右栏为分布匹配蒸馏与感知损失如何联合监督，注意梯度不进入过去缓存。

[![原论文 Figure 5：Self-Replay Forcing (SRF) training pipeline.](https://arxiv.org/html/2612.05429v1/srf-training.svg)](https://arxiv.org/html/2612.05429v1/srf-training.svg)

*论文图 5：无梯度展开采样窗口后单次重放的自回放监督流程（原论文 Figure 5）。*

图中第一栏先做无梯度自回归展开，截取连续窗口 \([a,b]\) 加噪，并将 \(a\) 之前键值缓存截断固定。第二栏用分块因果变换器对窗口单次重放，每块只能关注过去缓存与窗口内当前及更早块，掩码右上为屏蔽区。第三栏将重放速度换算的干净隐变量与之前截断隐变量拼接成完整序列，用冻结真实分数与在线辅助分数之差做分布匹配蒸馏，并对解码帧算感知损失，梯度只在窗口内由后向前传播。

重放窗口的监督目标结合分布匹配蒸馏与感知损失，\(D\) 为视频解码器，\(\lambda_{\mathrm{perc}} > 0\) 平衡两项。干净隐变量估计由含噪隐变量减去步数与预测速度乘积得到，感知损失在解码 RGB 上比较纹理与语义，分布项拉近生成分布与真实分布。

\[\mathcal{L}_{\mathrm{SRF}}(\theta)=\mathcal{L}_{\mathrm{DMD}}\!\left(\hat{\mathbf{x}}_{0}^{a:b}\right)+\lambda_{\mathrm{perc}}\,\mathcal{L}_{\mathrm{perc}}\!\left(D\bigl(\hat{\mathbf{x}}_{0}^{a:b}\bigr)\right),\]

该损失的统计直觉是既要整体分布逼真又要单帧观感自然，感知项约束唇形与身份细节，分布项约束运动合理性。若窗口取首段则无过去缓存，若取尾段则长程依赖最强，若平衡系数过大易过拟合纹理而忽略动态。监督信号只更新窗口内参数并向前传导，不污染已固定历史。推理时低分辨率隐变量经学习上采样器与固定噪声混合，一步精炼至高分辨率并用上一块末帧重编码作干净参考，配合分层混合注意力、4 位权重 8 位激活量化、算子融合与多卡并行实现消费级显卡 1080p 实时。

### 编辑与游戏如何复用同一骨干实现帧对齐渲染

编辑复用化身骨干但去掉音频条件，输入为源视频流、编辑指令与可选视觉参考。数据沿用源与编辑配对并新增局部编辑与视觉特效，源与目标在时间上逐帧对齐。主体替换用掩膜与换人模型保持运动与机位，背景替换匹配视角，手持物先改静帧再沿虚拟相机轨迹生成对，风格迁移用不同主体同风格参考避免内容复制。每对配单向与双向描述，分别对应直播请求与离线全片监督。

为看清玩法逻辑与外观渲染如何解耦，请从左向右阅读下图。左框为编码智能体与游戏引擎根据描述、操控与持久状态生成低保真 RGB 代理，右框为块因果扩散变换器结合风格图、含噪目标与过去上下文生成精修画面，注意一步超分位于末端。

[![原论文 Figure 13：Overview of Vidu S3-Game. The coding agent creates and updates the game logic.](https://arxiv.org/html/2612.05429v1/s-game-architecture.png)](https://arxiv.org/html/2612.05429v1/s-game-architecture.png)

*论文图 13：编码智能体生成玩法代理再由扩散变换器按风格精修的游戏流程（原论文 Figure 13）。*

图中左侧编码智能体由初始描述建场景，运行中根据玩家动作与对话续写剧情、扮演角色并增量打补丁更新可执行代码，引擎渲染简单三维模型的低保真 RGB 帧，保留布局、运动与衣物基色。右侧渲染器与编辑器同构，源于低保真玩法或源视频的 3 路令牌经多模态旋转位置编码区分，目标帧只关注同时间源帧。记 \(\mathbf{s}^{i}\) 为当前源或玩法块，\(\mathbf{r}\) 与 \(\mathbf{r}_{\mathrm{style}}\) 为共享参考，\(\mathbf{h}_{\lt i}\) 为过去缓存。

\[\hat{\mathbf{v}}^{i}=f_{\theta}^{\mathrm{edit,ar}}\!\left(\mathbf{x}_{t_{i}}^{i},t_{i},\mathbf{s}^{i},\mathbf{r},\mathbf{c}_{i},\mathbf{h}_{\lt i}\right),\]

上式为编辑器因果速度预测，帧对齐注意力保证源运动节拍被保留，文本与参考只控制改动区域。当源块为空或参考缺失时退化为纯文本引导，含噪程度高时更依赖源结构。预测速度恢复的干净目标隐变量经解码即当前编辑块，并进入缓存约束后续块。游戏渲染器形式相同，只是将源替换为玩法代理、参考替换为风格图。

\[\hat{\mathbf{v}}^{i}=f_{\theta}^{\mathrm{game,ar}}\!\left(\mathbf{x}_{t_{i}}^{i},t_{i},\mathbf{s}^{i},\mathbf{r}_{\mathrm{style}},\mathbf{h}_{\lt i}\right),\]

游戏式将玩法块与风格图共同作为条件，几何、运动与衣色来自玩法帧，纹理与光照来自风格图，避免用深度或语义分割丢失新入场角色衣色。当风格图与玩法场景差异过大时模型需更强泛化，极端下可能出现纹理漂移。渲染器先双向训练再因果化并用自回放微调，推理逐块生成并经一步超分，编辑器用整网计算图降低固定开销。空间视频在单目时先估计深度转视差合成双目，游戏时直接渲染左右眼玩法帧并拼接一次通过。

### 化身七项任务为何总体领先但渐进过渡仍偏弱

S3-Bench 共 500 个案例，其中化身 147 个分 7 组各 21 个，编辑 229 个，游戏 124 个含 89 个 5 s 渲染与 35 个 10 s 世界模型。化身组覆盖语音驱动、中途物件更替、瞬时与中途换衣、瞬时换背景、镜头运动与步入新景，时长为 60 s 与 120 s 两档。编辑 26.2% 为 60 s 至 180 s 长视频，57.1% 化身与 57.2% 编辑提供至少 2 张可选参考。为读懂任务层级、时长分布与参考图数量，请先看下图三面板构成与归一化方式。

[![原论文 Figure 16：Overview and input statistics of S3-Bench.](https://arxiv.org/html/2612.05429v1/s3-bench-hierarchy.png)](https://arxiv.org/html/2612.05429v1/s3-bench-hierarchy.png)

*论文图 16：500 个案例任务层级时长与参考图数量的基准统计（原论文 Figure 16）。*

图中 (a) 为环形任务层级，内圈三块对应化身、编辑与游戏，外圈细分为语音驱动、瞬时换衣等标签并标注案例数。(b) 为时长条形，化身 105 个 60 s 至 120 s 未满与 42 个 120 s 至 180 s，编辑 169 个 5 s 至 15 s、30 个 60 s 至 120 s 未满与 30 个 120 s 至 180 s，渲染 89 个固定 5 s 与世界模型 35 个固定 10 s，条形在各自赛道内归一化。(c) 为可选参考图数量分布，化身不计初始人物图，0 张至 4 张以上各柱标注案例数。自动评测用模型打分，化身语音驱动用 gemini-3.8-flash，其余六项用 gemini-4-argon，0 分至 1 分映射为 1 分至 5 分后等权平均。

#### 精简总体对比

下表精简展示语音驱动组三家对比，保留视觉质量、指令遵循与总体分，原文完整 Table 1（本精简表未列出）另含身份一致、稳定性与连续性等列与 7 组 33 行。该组检验长时口型同步与分段指令保持，语音驱动每组 21 个案例，总体分为 1 分至 5 分，指令遵循为 0 分至 1 分，数值越高越好，加粗与下划线标记组内前 2 名，以反映长时保持能力。

| Model | VQ | Follow. | Pres. | Overall |
| --- | --- | --- | --- | --- |
| Vidu S2-Avatar | 4.528 | 0.748 | 0.907 | 4.478 |
| TaoMate-R1 | 4.496 | 0.426 | 0.978 | 4.255 |
| Vidu S3-Avatar | 4.784 | 0.773 | 0.946 | 4.601 |

语音驱动中 Vidu S3-Avatar 总体 4.601 超过 Vidu S2-Avatar 0.123，视觉质量 4.784 与连续性 0.985 领先，指令遵循 0.773 远高于外部基线 0.196 至 0.426 区间。这种差距源于分段控制提示与状态机对人物与场景细节的延续，外部基线在跨段保持上衰减更快。六项交互任务中 S3 总体 3.215 至 3.888，均超 S2 的 2.713 至 3.216 与 TaoMate-R1 的 2.317 至 3.177，参考保真与连续性优势明显。

下表转向公开基准，精简展示文本对齐、口型同步置信与完整步骤完成率，原文完整 Table 2（本精简表未列出）另含视觉质量、运动质量与美学等多列。公开基准采用原有量表与给定语音条件，精简列聚焦语义对齐与步骤完成，完整对比需查阅原文，数值越高越好，同步距离越低越好。该精简有助于快速把握语义与交互完成度。

| Model | HOIVG TA | HOIVG IQA | HOIVG Sync-C | GroundedInter Full-step (%) |
| --- | --- | --- | --- | --- |
| TaoMate-R1 | 7.601 | 0.7442 | 6.680 | 50.00 |
| Vidu S3-Avatar | 7.678 | 0.7200 | 8.866 | 56.93 |

从精简四列看，S3 在文本对齐 7.678 与同步置信 8.866 上领先对照，同步距离 7.351 低于对照的 8.065，完整步骤完成率 56.93% 明显高于同条件对照组。代价是运动质量 4.377 略低于 TaoMate-R1 的 4.391，图像质量 0.7200 亦低于对照的 0.7442，说明语义与步骤优势伴随细微运动与成像损失。这种权衡表明当前模型优先保证语义对齐与动作完成，细微运动自然度仍有提升空间，TaoMate-R1 自生成语音档不参与排名，仅作参照。

#### 公开基准与能力短板

除上表精简列外，MoCha 142 个可评案例同步置信 6.6674 超参考 6.4090，同步距离 7.9544 低于参考 8.1481，THEval 总体 0.8573 中头部运动为最低单项。能力边界上瞬时换衣 3.888 与瞬时换背景 3.751 最高，行走入新景 3.382 与中途换衣 3.215 最低，稳定性与连续性在渐进过渡中下降。瞬时切换依赖单帧参考替换，渐进过渡需在多段内维持人物与服饰一致，难度更高，指向指令遵循与连续性仍是短板。

### 编辑在保持源运动上为何拉开差距

编辑评测用 gemini-4-argon 在源与输出交集上打分，维度为完成度、参考贴合、源保留、时间稳定与视觉质量，权重为 30 比 15 比 20 比 10 比 10，229 个全量与短视频子集分别计分。下表精简保留完成度、源保留、视觉质量与总体，原文完整 Table 3（本精简表未列出）另含参考贴合与时间稳定列，短视频子集排除超过 60 s 案例。

| Model | E | P | Q | Overall |
| --- | --- | --- | --- | --- |
| XMAX X2.1 | 3.17 | 3.06 | 3.02 | 3.13 |
| Vidu S3-Editing | 3.31 | 3.80 | 3.71 | 3.53 |
| XMAX X2.1 | 3.21 | 3.57 | 2.99 | 3.11 |
| Vidu S3-Editing | 3.27 | 3.94 | 3.74 | 3.50 |

全量上 S3 总体 3.53 超 XMAX X2.1 的 3.13，源保留 3.80 超 3.06，视觉质量 3.71 超 3.02，短视频子集总体 3.50 超 3.11 与 Decart Lucy 2.6 的 3.07。DOVER++ 感知分 0.5950 超 0.5134、0.4377 与 0.3998。下表转向公开基准，精简展示主体、背景与两套总体分，原文完整 Table 4（本精简表未列出）另含 9 维动作同步、物体完整等列。

| Model | RefVIE-Bench Subj. | RefVIE-Bench Backg. | RefVIE-Bench Overall | TryAny-Bench Overall |
| --- | --- | --- | --- | --- |
| JoyAI-Video-Edit | 3.438 | 2.467 | 3.1139 | 6.5566 |
| SANA-Streaming 2B | — | — | — | 4.9662 |
| Vidu S3-Editing | 3.800 | 3.425 | 3.6750 | 6.7921 |

RefVIE 上 S3 总体 3.6750 超 JoyAI-Video-Edit 的 3.1139，背景替换优势大于主体替换。TryAny 总体 6.7921 超 6.5566，8 个维度第一，仅视觉保真略低。Sparkle 458 个案例总体 3.1488 略超 3.1469。复杂度分层中全量 60 个单编辑、50 个同步组合、101 个两阶段与 18 个三阶段上 S3 得 3.48、3.37、3.63 与 3.65，均超 XMAX 的 3.04、3.13、3.16 与 3.33，同步组合低于两阶段与三阶段。

人工偏好中编辑总体对 Decart Lucy 2.6 为 73.3%，对 XMAX X2.1 为 95.2%，对另两家近 100.0%，仅时间一致对前者接近持平。游戏 89 个 5 s 渲染总体平局调整率对 SolarRenderer 为 0.5674，对另两家为 0.6685 与 0.7247，运动质量持平或领先。35 个 10 s 世界模型总体平局调整率 0.8714 至 0.9429，运动质量直接胜率 91.4% 至 97.1%，三项出现 0.5000 无净偏好。原文明确游戏只评渲染观感，未测代码更新与规则正确性。

### 在什么前提下选型与复现才成立

上述结论成立依赖特定评测口径，化身与编辑自动评分多用 gemini 系列模型打分，非人工听测的 MOS 或 CMOS，游戏为人评直接偏好并经平局均分调整。S3 在 RefVIE 与 TryAny 按每指标最优运行选分、总体取最优完整运行，其余基准按原生总体或主任务指标选单次完整运行，不同基线输入处理不一，如多参考图拼接为单图或仅给文本，公平性需结合原文评测配置理解。

从执行分工看，化身侧由对话模型生成人物回应语音，视觉语言模型结合当前状态与首帧外观规划动作与镜头，状态机把计划落为各段视觉提示并跟踪姿态、手持物与场景，流式主干按约 0.5 s 分块生成并以单步超分细化。编辑侧以源视频提供内容与运动，文本与视觉参考指定改法，帧对齐注意保持时序，再经单步超分输出并保留源音频。游戏侧由编码智能体生成并增量修补可执行代码，引擎渲染低保真 RGB 帧示意布局与运动，流式渲染器另依风格图增添纹理与光照。

#### 未验证的长时与性能边界

未验证范围包括超过 120 s 至 180 s 的长时漂移、真实消费级显卡延迟、吞吐与显存数字原文未披露具体数值，仅称 130B 以上混合专家模型可实时输出 1080p。游戏未验证运行时代码增量正确性、状态持久与玩法可玩性，世界模型 35 个案例与渲染 89 个案例均为分数筛选子集，非全量随机抽样。渐进换衣与行走入景连续性与遵循度最低，同步组合编辑低于顺序多阶段，提示长时保持仍是瓶颈。

推理侧为降低延迟采用分层混合注意、线性层量化、算子融合与多卡并行，编辑与游戏复用化身侧量化与融合思路，游戏渲染器与编辑器共用扩散主干与流式实现。空间视频方面，化身单目生成后估计深度并扭曲合成双目，编辑支持单目先编辑后转换与双目拼接单次编辑，游戏由引擎直接输出左右眼低保真帧再联合渲染，以支撑头显观看。

自建 S3-Bench 共 500 个案例，其中化身 147 个案例分 7 项任务各 21 个案例，编辑 229 个案例覆盖换衣、风格、背景、主体、局部与特效，游戏 124 个案例含渲染 89 个案例与世界模型 35 个案例。化身语音驱动用 gemini 系列打分与同步置信辅助诊断，编辑按编辑达成、参考贴合、源保留、时间稳定与视觉质量 5 维加权，游戏按视频质量、运动质量、首帧一致与时间一致分别记录偏好、平局与落后并均分平局，子集筛选与权重差异决定了结论外推边界。

#### 复现与选型对照

复现需区分三件事，代码方面论文给出 GitHub 链接，权重方面给出 Hugging Face 链接并称 2026 年 12 月 7 日起提供，系统方面给出体验页链接。本次核查代码与权重链接当前不可用，仅体验页当前可访问。由于前两者为第三方收录且不可用，不能视为作者资源已公开，复现前应以体验页对照现象与基线差异，不臆测未公开权重性能，附录、训练数据规模与超参原文未披露。

试看可从体验页入口观察中途拿物、瞬时换衣换景与低保真玩法转精修 3 类现象，重点对照参考保真与非目标保留是否同时成立。若需实时互动化身，优先验证语音驱动口型与长时身份，若需流式编辑，优先验证源运动保持与多阶段组合，若需游戏，明确渲染风格与玩法逻辑解耦，仅将视频模型作外观增强，不依赖其保证规则正确。选型时应以自有场景重测短视频子集与全量差异，避免将筛选子集偏好直接推广为全量最优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音经双编码器与块隐变量对齐并保留源音频，采样率帧率码率与延迟原文未披露，组块约 0.5 s
- **训练与评测数据**：化身用直播对谈舞蹈动画影视短剧与约演数据经筛选进入持续训练与微调，编辑用源与编辑配对新增局部与特效，游戏用实拍重建三维代理与合成世界转风格并配异景风格图，原文未披露具体时长与数量
- **算力与训练耗时**：推理面向消费级显卡多卡并行，训练硬件型号数量与步数耗时原文未披露，仅说明超 130B 参数混合专家可实时输出 1080p
- **核心超参数与配置**：组块约 0.5 s，固定精修噪声水平在 0 与 1 之间，感知权重为正，优化器学习率批量层数码本温度等原文未披露
- **推理速度与部署开销**：三套系统均称消费级显卡实时 1080p，编辑单块帧数更少并用整网计算图降开销，延迟吞吐显存与步数原文未披露具体数值
- **开源产物与协议状态**：论文给出代码权重与体验页链接，代码与权重链接当前不可用，仅体验页当前可访问，数据许可与说明覆盖原文未披露
- **附录与补充材料要点**：原文未披露附录证明补充消融许可限制或失效案例细节，相关边界散见正文评测与结论

<details>
<summary>📎 论文与评分元数据</summary>

排名：后50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.05429v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：块因果流式扩散主干结合自重放训练与单步超分形成完整可验证的三分支系统设计。

- 核心优势：在229例编辑全量与人物七任务及多个公开基准上对比强基线取得可核对领先。

- 主要短板：声称消费级GPU实时输出1080p视频却未披露RTF时延显存实测口径与硬件规格。

- 主要短板：RefVIE与TryAny按指标取最优轮次且游戏子集经分数筛选，与基线非完全同条件可比。

- 主要短板：自动评分依赖gemini系列且未报告置信区间与真人MOS听测，主客观一致性未经校准。

---

[← 返回 2026-12-04 音频研究日报](/audio-research-portal/posts/2026-12-04/)
