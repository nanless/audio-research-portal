---
title: "DofiAvatar: Towards Cost-Efficient and Deployable Real-Time Avatar Generation"
date: 2026-12-31
draft: false
tags: [音频驱动视频生成, 扩散模型, 偏好优化, 知识蒸馏, 实时处理]
categories: [论文速递]
description: "针对扩散数字人质量高但实时生成昂贵的问题，DofiAvatar 以冻结多模态编码器、可训练视频扩散变压器、分阶段质量训练与流式蒸馏，在单块 Ascend 910B4 上以 0.85 的实时因子（RTF）生成 832×480、24 FPS 视频，并把估计成本压到每生成视频分钟 0.005 美元；这一证据同时受专用硬件、内部语料和未报告置信区间的限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.47762"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "DofiAvatar：用多模态条件与流式蒸馏降低实时数字人成本"
paper_digest_original_title: "DofiAvatar: Towards Cost-Efficient and Deployable Real-Time Avatar Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.47762v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.47762v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.47762v1.pdf"
paper_digest_version_manifest_sha256: "8e2c5a60d4aad0f027de11c1927c2037a76fe37d5d8b4b466865e3aa71b170a8"
paper_digest_primary_task: "音频驱动视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-driven-video","label":"音频驱动视频生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对扩散数字人质量高但实时生成昂贵的问题，DofiAvatar 以冻结多模态编码器、可训练视频扩散变压器、分阶段质量训练与流式蒸馏，在单块 Ascend 910B4 上以 0.85 的实时因子（RTF）生成 832×480、24 FPS 视频，并把估计成本压到每生成视频分钟 0.005 美元；这一证据同时受专用硬件、内部语料和未报告置信区间的限制。"
paper_digest_reader_sections: [{"heading":"实时数字人要在生成质量与每次去噪计算之间取舍","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双模型共用多模态 DiT，按条件注入而非检索拼接","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"块间因果、滚动窗口与未来位置锚定如何配合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从 8,000 小时语料经持续训练、偏好优化到流式蒸馏","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"自动指标、人工盲测与单位视频成本分别说明什么","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融能确认局部收益，但未隔离全部数据与训练变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署边界、复现门槛与未测范围","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xulu Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuanhang Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Taiheng Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shujie Luo"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Huaxin Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yizhen Shao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Min Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Longtao Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junze Yu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Han Zhang"}]
paper_digest_abstract_sha256: "ed8e13191d36132be45a349095ec88ceedc11753b24b7917332a13e672f3515b"
paper_digest_sidecars: {"citation.bib":{"sha256":"97d6ad641a82a6cfd1b1f5e03e3b15de954d6d171ca7219178deca7661c1f98d","url":"/audio-research-portal/client/papers/2026-12-31/2612-47762/citation.bib"},"citation.json":{"sha256":"22b3dc3927d0115e698f9236add43326dce85d77c9b3e8a07a734c780835a298","url":"/audio-research-portal/client/papers/2026-12-31/2612-47762/citation.json"},"citation.ris":{"sha256":"a8c19815ebc8e86902a0db89069debc77a4c50b6e95bc4f29671753283bbc178","url":"/audio-research-portal/client/papers/2026-12-31/2612-47762/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ac5832a757e281de2ce612c5f94722e7a630515da7e7cf9aaf68808fafc97977","url":"/audio-research-portal/client/papers/2026-12-31/2612-47762/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "473a2adbb0eebe9be3b879db66ffc46c8d8952366426938cdc1ef066d78a684e"
paper_digest_api_reader_plan_sha256: "131a21606b86ebb0e72ad4babed10ce8357714120a89ac76b8af766ae9c2bc55"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b6fbabeb4b906cb64562bf8fa18d0f4c74171b4684ca7345dc101f6a89d5ac38"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e13edcaceb8558f2059aa78f67cc38b2960f4a714748a16625a7f298128fe125"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cbe39bff77907e5a1d529c828988f7a7a7e8ec496a71e74b93d0ce9000cf7a54"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "70dc87b0814f7f3f4cdf8dbf4c2d2d6eac226d6c95be0c29f3754dcfc389b5bc"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 DofiAvatar：用多模态条件与流式蒸馏降低实时数字人成本

> 英文题目：*[DofiAvatar: Towards Cost-Efficient and Deployable Real-Time Avatar Generation](https://arxiv.org/abs/2612.47762v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.1/10 | 技术严谨 6.9/10 | 实验充分 7.1/10 | 清晰度 5.7/10 | 影响力 3.8/10 | 开源 3.0/10 | 可复现 5.5/10 | 工程/实践 8.0/10


## 👥 作者与机构

- Xulu Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Yuanhang Li：机构信息未能从 arXiv PDF 文本可靠映射
- Taiheng Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Shujie Luo：机构信息未能从 arXiv PDF 文本可靠映射
- Huaxin Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Yizhen Shao：机构信息未能从 arXiv PDF 文本可靠映射
- Min Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Longtao Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Junze Yu：机构信息未能从 arXiv PDF 文本可靠映射
- Han Zhang：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 论文研究在参考图像与语音，或参考图像、文本动作指令和语音组合条件下生成人物、虚拟角色及动物视频的任务。输出需要保持身份、口型同步、表情和躯体动作的连续性。现有扩散式头像生成器依靠较大主干与多步去噪获得细节，实时部署又往往需要多块加速器；直接缩小模型或减少采样步数，可能削弱视觉细节、运动质量和文本指令遵循。流式生成还必须处理训练时使用真实历史、推理时使用自生成历史的偏差，相邻块之间的衔接，以及参考图锚点不断把角色拉回起始姿态的问题。

**核心思路与方法架构：** 相对其采用的 Wan 2.2 语音到视频（S2V）路线，DofiAvatar 保留潜空间视频扩散 Transformer（DiT），并以语音、文本、参考图像和历史帧共同作为条件，核心增量在训练与部署流程。训练先通过持续训练、监督微调、手部加权偏好优化改善质量，再为规模与用途不同的模型分别蒸馏：14B 离线模型采用少步分布匹配蒸馏，5B 模型先以 Diffusion Forcing 建立块内双向、跨块因果并带键值缓存的流式适配，再通过 Rolling Forcing 在滚动窗口中利用自生成历史进行少步蒸馏。参考图与历史帧经变分自编码器（VAE）编码为 token，语音由冻结的 Wav2Vec2 编码、对齐和压缩后，在选定层以逐帧交叉注意力注入；T5 文本条件通过交叉注意力控制动作。为支持跨块动作，指令感知未来位置锚定（IFPA）把参考潜变量的旋转位置编码从每个块末端移至动作区间末端，即 \(t_{\mathrm{ref}}=t_{\mathrm{on}}+NL\)，其中 \(t_{\mathrm{on}}\) 为指令启用时刻，\(N\) 为持续块数，\(L\) 为每块的潜变量时间长度。已完成块经保留时间状态的轻量 TinyVAE 增量解码，历史表示由键值缓存复用，输出路径异步执行。

**关键实验与代价：** 在 EMTD 与 HDTF 的公开 S2V 比较中，实时组 DofiAvatar-5B 的 Overall 分别为 5.452 和 4.714，强于同组 FlowAct-r1 的 5.025 和 4.603；离线 DofiAvatar-14B 分别为 5.688 和 4.843。部署上，DofiAvatar-5B 在单块 Ascend 910B4 上以 832×480、24 FPS 生成，实时因子（RTF，生成耗时与视频时长之比，低于 1 表示快于实时）为 0.85，估算成本为 0.005 美元/生成视频分钟；原文所述其他被评实时配置为 0.03–0.17 美元，并报告 6–34 倍的成本优势。在文本与参考图到视频任务上，DofiAvatar-14B 的 Overall 为 0.7267，低于 OmniHuman 1.5 的 0.7400，但动作匹配 0.62 高于 0.60、动作顺序 0.72 高于 0.71，动作自然度 0.84 则低于 0.91。消融中，偏好优化使 5B 手部质量从 0.853 升至 0.914、14B 从 0.912 升至 0.941；IFPA 使流式 5B 的 TI2V Overall 从 0.5500 升至 0.6800。

**适用边界与深读导览：** 这些结果依托约 8,000 小时训练语料、公开与内部 S2V 集合、由视觉语言模型自动打分的 TI2V 集合，以及 Ascend 910B4 上的效率测量。成本数字是按原文所述官方服务价格或加速器租价得到的估算，租价本身未披露；文中明确排除模型初始化、网络传输和客户端播放的是服务端 RTF 统计口径，不能直接等同于成本估算的全部边界。人工盲评将样本分为 DofiAvatar 更好、相当或基线更好，但未给出置信区间、标注者间一致性或完整抽样规则；不同方法的输出分辨率、硬件和闭源 API 条件也不完全一致。作者将更长时序一致性、复杂指令遵循和高分辨率流式资源列为后续工作，代码与权重目前仅承诺未来发布。进一步阅读应重点核查 Overall 的加权规则、同条件比较、IFPA 与滚动窗口超参数，以及各项 RTF 优化的不可叠加性和适用范围。

## 🔗 开源与复现资源

- 演示资源：<https://dofiavatar.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 实时数字人要在生成质量与每次去噪计算之间取舍

#### 任务对象与输出边界

这里的声驱数字人（S2V）生成以驱动语音、参考人物图像和可选动作文本为条件，输出与语音时间对齐、保持人物身份并带表情与手势的视频帧；综合评价关注口型同步、动作和画质，合成语音质量属于另一评价对象。图文生成视频（TI2V）以文本和图像为条件，去掉语音条件；首尾帧生成视频（FLT2V）同时约束开头与结尾外观。输入音频先经冻结的 Wav2Vec2 提取声学特征。

#### 质量、时延与流式误差

难点在于质量与计算量同时受约束。较大主干和多步去噪能保留手指、表情和复杂动作，同时让每次生成反复执行视频扩散变压器；直接缩小主干或减少采样步数，常会损失细节、动作自然度和文本指令遵循。实时交互还要求按到达的音频持续输出，与等待整段语音结束后再一次性生成不同。模型既要控制短窗口内的计算成本，又要保持跨块外观一致。

仅把双向模型改成逐块生成仍会遇到两个问题。训练阶段若总以前一帧真实视频作为历史，推理阶段则依赖模型自生成的、带误差的历史，误差会随后续块继续放大；每个生成块重新靠近参考姿态，也会让跨块动作被迫中断。长序列上还叠加身份漂移、手指结构崩坏和背景闪烁，这些问题分别落在时序因果性、历史表示与外观锚点 3 个位置。

#### 路线与条件融合

DofiAvatar 在 Wan 2.2 的声驱架构上设置两条规模不同的路线：视频扩散变压器（DiT）与条件编码器共同接收音频、文本、参考图像和历史帧，先以数据筛选、分阶段微调和手部偏好优化提高未蒸馏时的质量，再用离线分布匹配蒸馏或流式滚动蒸馏减少去噪步数。音频、文本和参考图通过标记拼接与注意力注入融合；这与从外部数据库检索后拼接属于两种实现，误差来源也应分开考察。

### 双模型共用多模态 DiT，按条件注入而非检索拼接

#### 共用主干与条件编码

两种模型都沿用 Wan 2.2 的多模态声驱 DiT 设计。文本由 T5 编码后经交叉注意力进入主干；音频由冻结的 Wav2Vec2 提取声学特征并做时间对齐和压缩，再由选定层的逐帧交叉注意力注入；参考图像与历史帧经变分自编码器（VAE）编码成视觉标记，与待生成视频标记放在同一序列里，用旋转位置编码（RoPE）区分时间位置。训练时更新扩散主干和条件模块，T5、Wav2Vec2 与 VAE 保持冻结。

DofiAvatar-14B 由 Wan 2.1 文生视频 14B 主干初始化，DofiAvatar-5B 由 Wan 2.2 图文视频 5B 主干初始化，分别面向离线四步生成与实时流式生成。它们共享同一多模态接口，参数规模、初始化和蒸馏路径各有差异；5B 的流式效率同时来自这套专门训练配置与 5B 体量。

#### 1 秒输入的端到端路径

取一次 1 秒实时请求：输入为 1 秒驱动音频、一句动作文本、一张参考图，目标是在 832×480 分辨率下按 24 FPS 输出共 24 帧。音频采样率未披露，波形长度按 1 秒时长描述；Wav2Vec2 特征经对齐、压缩后得到与输出帧时间对应的音频标记，文本变为 T5 标记，参考图变为 VAE 视觉标记，24 帧目标则先编码为视频潜变量并按块切分。音频标记数、潜变量网格和通道维度均未披露。

这些分支在主干汇合：历史视觉标记按时间顺序排在当前待生成窗口之前，参考视觉标记追加在同一视觉序列中，目标视频潜变量携带噪声；自注意力同时访问外观、历史和待生成标记，音频标记在选定层做逐帧交叉注意力，文本标记另走文本交叉注意力。若干步反向去噪得到干净目标潜变量后，由保留时间状态的轻量 VAE 解码器增量还原为 RGB 帧，经设备到主机传输后在 CPU 转码为 H.264 输出；1 秒对应 24 帧，计时实验中的输出组为 8 帧一组。

同一接口覆盖声驱、图文与首尾帧 3 种条件方式。首尾帧条件把首帧和尾帧各自单独编码成单帧标记，放到对应时间边界，省去为两端拼出一段填充视频再编码的步骤；离线 14B 按段双向去噪，下一段沿用上一段末尾的干净视频潜变量作历史，解码时带入历史上下文并输出新帧；流式 5B 则一边接收音频与更新文本，一边在滚动窗口内生成并吐出完成的块，历史表示由有界键值缓存保存。

### 块间因果、滚动窗口与未来位置锚定如何配合

#### 训练加噪与推理反向去噪的时间方向

扩散训练对干净视频潜变量加噪，噪声水平可以在不同块独立采样，模型学习在给定含噪上下文下估计去噪方向；真正生成相反，从高噪声潜变量逐步反向采样到干净帧。为使流式推理可行，扩散强制把注意力限制为块间因果、块内双向，并在历史块上维护键值缓存；双向教师能观察未来帧，用于逐块生成前先完成因果化与少步蒸馏。

滚动强制在真实历史后预测下一块，并在一个滚动窗口内同时细化相邻块；窗口内不同块带不同噪声水平，彼此可双向注意，已生成块同时充当后续块的自生成历史。训练暴露于自身误差，推理时完成的块可立即送去解码，新含噪块再加入窗口。协同细化有利于跨块连续；原文未给窗口块数、每块潜变量长度或缓存淘汰规则的具体数值，只在位置锚定公式中以符号 \(L\) 表示每块长度。

#### 参考位置与流式动作延续

参考图负责维持身份和外观，它在时间轴上的位置会改变注意力的牵引方式。训练时，参考图取训练片段末帧，其标记位置设为 \(t_{\mathrm{ref}} = t_{\mathrm{clipend}}\)，与该片段末端时间位置一致；普通流式推理把参考图放在当前窗口末端之后 \(t_{\mathrm{ref}} = t_{\mathrm{winend}} + \Delta\)，\(\Delta\) 是固定偏移，数值未披露。放在输出窗口之外可限制造型漂移，同时给动作留出偏离参考姿态的空间，避免每跨一个窗口边界就被拉回原位。

当动作指令跨多个块时，仅把锚点放到当前窗口之后仍会随窗口推进反复前移。指令感知未来位置锚定（IFPA）令参考潜变量在指令激活时取得 \(t_{\mathrm{ref}} = t_{\mathrm{on}} + N L\)：\(t_{\mathrm{on}}\) 是指令激活的时间位置，\(N\) 是指令持续的块数，\(L\) 是每块在潜变量时间轴上的长度，三者合成一个标量 RoPE 位置并赋给参考图标记。指令有效期间该位置保持不变，使动作得以跨块展开；参考图仍提供外观约束。重叠指令或提前终止的更新方式原文未说明。

#### 序列并行与异步输出

执行层面，序列并行把视频标记分到 4 块加速器，自注意力前用全交换把标记按注意力头重排，历史键值也按头分片；前馈层与文本交叉注意力可直接在各设备本地序列段完成，音频条件更新也尽量本地计算并随后续全交换带走。参考图潜变量、文本交叉注意力的键值以及 RoPE 表示按条件变化情况复用，完成的潜变量块由增量解码器解码后异步转入 CPU 转码，从而与后续去噪迭代重叠。

### 从 8,000 小时语料经持续训练、偏好优化到流式蒸馏

#### 六类语料与清洗规则

内部整理语料约 8,000 小时，覆盖真人、虚拟角色、动物、歌唱、交互动作与无语音场景；不同来源采用不同清洗和目标标注方式，六类数据先按来源处理，再按视觉质量、人物外观、音画同步和运动质量分层，并对高质量样本重采样。

以人为中心的说话视频被切成片段，经过视觉质量、人物外观、音画同步和运动质量筛选，再配文本提示与关键点，用于同时监督口型和身体动作。歌唱片段主要来自音乐视频，要求脸部清楚、口型可见且音画对齐；训练前把人声与伴奏分离，并沿演唱乐句边界切分，以减少跨句边界的对应误差。虚拟角色集合包含动画、合成内容和用 Unity 等三维引擎生成的资产，按来源去除几何缺陷、重复动作与同步错误。

动物数据主要是先生成参考图再用图像到视频模型产生的片段，论文点名 MiniMax H3 与 Seedance，并剔除人形手等明显结构异常；交互动作数据偏向固定机位、动作清晰的人体视频，由视觉语言模型筛查交互、动作丰富度、人数和干扰，再用具体动作描述替换泛化文本。静默数据把原音轨换成静音，为停顿和倾听状态提供监督；这部分片段保留无语音输入，同时允许人物继续活动。

语料构成与代表性画面汇总在下方，圆环中心给出片段总数，外圈 6 段对应六类数据，周围配图展示各类典型主体和场景。片段数量、视频时长与后续损失权重属于不同的统计口径；原文在这里给数量占比，各类总时长、在线采样权重或按阶段重采样的具体倍率均未披露。

![原论文 Figure 3：Data composition and representative samples of the 6 data categories in DofiAvatar.](/audio-research-portal/images/papers/2612.47762/figure-3-ef29420568ba7e46.png)

*论文图 3：六类训练视频片段占比与代表性画面：对白为主体，同时覆盖虚拟角色、交互动作、歌唱、动物和静默（原论文 Figure 3）。*

六类占比分别为对白 51.48%、虚拟角色 20.19%、交互动作 18.10%、歌唱 6.10%、动物 2.39% 与静默 1.74%，相加为 100.00%；对白与虚拟角色构成主体，歌唱和动物占比较小。这些比例描述片段数量构成，与有效语音时长或模型损失权重不同；中心标注的片段总数为 2,790,000。

#### 分阶段训练、偏好优化与蒸馏

数据先按多个质量分数阈值分组，再人工复核高质量候选，形成低、中、高三档。持续训练（CT）使用全部语料，视频采样 16 FPS，VAE 编码和分块后序列长度为 10,000 个标记；监督微调（SFT）只用中高档样本，把长度提高到 30,000；随后高分辨率细化以 24 FPS 和 50,000 长度继续训练。CT 与 SFT 联合优化声驱和图文任务，任务采样比为 0.8 对 0.2，并用手和脸部空间掩码加大这些区域的损失权重。

监督微调后仍可能出现局部不合理动作，尤其是手部结构，因此直接偏好优化（DPO）额外筛选手部清楚可见的高质量片段，并排除频繁进出画面或严重运动模糊的复杂样例。每一条件下原始真实片段作为正例，同条件生成的片段作为负例；偏好损失加重手部区域，并加入一个按当前 DPO 梯度尺度调节的辅助 SFT 损失，以兼顾偏好学习与分布保持。为省显存，参考模型的前向和 SFT、DPO 共享计算装在同一个训练任务中，原文还采用顺序反向传播。

14B 与 5B 从 DPO 模型走出不同蒸馏路线。14B 使用离线分布匹配蒸馏（DMD），冻结教师提供目标分数估计，另设辅助分数模型估计学生输出的分数，两者之差作为生成器更新方向，把多步教师减到四步离线采样。5B 先做扩散强制适配因果块与独立噪声水平，再做滚动强制少步流式蒸馏，跳过了单独的常微分方程回归阶段；5B 的少步生成还使用辅助对抗损失提高视觉细节，其训练历史来自模型自身生成。

训练大多在 Ascend 910B2 上进行，结合完全分片数据并行、Ulysses 序列并行、BF16 混合精度、梯度检查点与激活卸载；针对 Ascend 还优化集合通信、融合旋转位置编码和归一化算子，论文报告同硬件上 SFT 吞吐约为原实现的 1.86 倍。优化改变执行效率，训练目标保持不变；指数滑动平均（EMA）权重用于评测。全程冻结预训练文本、音频和 VAE 编码器，更新扩散主干与条件模块，具体数据过滤阈值及部分算子实现未披露。

### 自动指标、人工盲测与单位视频成本分别说明什么

声驱任务在公开的 HDTF 与 EMTD，以及 5 个内部集合上评测；内部集合覆盖约 5–20 秒短视频、约 4 分钟长视频、歌唱、虚拟人和虚拟动物。图文任务则用 InterBench、VBench 的动作提示和补充场景组成统一评测，再用 Seedream 3.0 生成配套参考图。离线模型在 720p、实时模型在 480p 下比较，开源基线用其公开代码生成，闭源基线经官方接口生成，因此结果同时受模型、输出分辨率和运行配置影响。

声驱自动指标包括 FID、FVD（越低越好）、SSIM、PSNR、CSIM（越高越好）等，还列 E-FID、IQA、ASE、口型 Sync-C 与 Sync-D、手部 HKC 与 HKV；手部指标中 HKC 反映检测置信度，HKV 反映关键点随时间的变化，具体方向以各表箭头为准。声驱总分是若干指标的加权组合，权重未披露，总分差因而来自多个分量的共同作用。图文任务用多模态模型 Doubao-Seed-1.6 对动作匹配、动作顺序和动作自然度分别作二元判断，这类自动评分与人工观看的一致率各有口径。

#### 声驱基准与内部集合的胜负边界

在 EMTD 上，DofiAvatar-14B 的总分 5.688 是被比较离线组最高值，DofiAvatar-5B 的 5.452 是实时组最高值；HDTF 上二者分别达到 4.843 与 4.714，同样在各自组别总分最高。这个结论指向总分，逐项看，EMTD 的 PSNR、CSIM、Sync-D 与 HKC 等列中，DofiAvatar-14B 有高有低；HDTF 的 FID、FVD 与 CSIM 也各有领先者。加权聚合让局部指标退化与总分领先可以并存。

在 5 个内部声驱集合上，DofiAvatar-14B 在歌唱、虚拟人和虚拟动物等集合较高；对白短视频为 4.195，略低于 HeyGen 的 4.196，对白长视频为 4.444，低于 HeyGen 的 4.615。因此“几乎覆盖所有内部集合” 应理解为多数集合领先，逐项看 HeyGen 在对白短视频与对白长视频略高。实时组中，DofiAvatar-5B 在对白短视频、对白长视频、歌唱和虚拟人上领先所列实时基线；虚拟动物上为 2.708，较高的是 LiveTalk 的 2.811 和 Live Avatar 的 2.828。

#### 图文动作评分的组内比较与算术

只看图文动作评分时，需要把离线三模型与实时四模型分开，因为它们在输出分辨率、去噪步数和部署约束上分属不同档位。下面先保留离线组 OmniHuman 1.5、LongCat-Video-Avatar-1.5 与 DofiAvatar-14B 在同一组列上的原始数值，列名中的箭头表示越高越好，分组列不参与本表选择。

| Model | Overall↑ | Action Matching↑ | Action Order↑ | Action Naturalness↑ |
| --- | --- | --- | --- | --- |
| OmniHuman 1.5 [20] | 0.7400 | 0.60 | 0.71 | 0.91 |
| LongCat-Video-Avatar-1.5 [30] | 0.5433 | 0.35 | 0.46 | 0.82 |
| DofiAvatar-14B (Ours) | 0.7267 | 0.62 | 0.72 | 0.84 |

离线组里，DofiAvatar-14B 总分 0.7267 低于 OmniHuman 1.5 的 0.7400，但在动作匹配 0.62 对 0.60、动作顺序 0.72 对 0.71 上略高，动作自然度 0.84 则低于 0.91；它高于 LongCat 的 0.5433。由此可见，论文说四步模型“接近” 全采样强基线，依据是总分差距 0.0133，动作自然度仍有 0.07 的差距，动作匹配与顺序则略占优。

实时组保留同样四项列，比较 LiveTalk、Live Avatar、SoulX 与 DofiAvatar-5B；这四行来自同一原表，与离线组模型数据格相互独立。原文未给这些二元判断的置信区间，也缺少同一模型在多个样本上的置信水平说明，因此下面只按已报点值比较，微小差值按点估计看待。

| Model | Overall↑ | Action Matching↑ | Action Order↑ | Action Naturalness↑ |
| --- | --- | --- | --- | --- |
| LiveTalk [6] | 0.2667 | 0.09 | 0.16 | 0.55 |
| Live Avatar [15] | 0.3933 | 0.16 | 0.27 | 0.75 |
| SoulX [37] | 0.4067 | 0.23 | 0.34 | 0.65 |
| DofiAvatar-5B (Ours) | 0.6800 | 0.53 | 0.68 | 0.83 |

实时组中，DofiAvatar-5B 的总分 0.6800 高于最强的所列实时基线 SoulX 的 0.4067，动作匹配 0.53 对 0.23、动作顺序 0.68 对 0.34、动作自然度 0.83 对 0.75 也都更高。按三项直接算一步，\(0.53 + 0.68 + 0.83 = 2.04\)，除以 3 得 0.6800，表中总分与三项等权均值一致；这是三项维度率的等权平均，所展示数值支持这一核对，原文未另行声明聚合公式。

#### 质量—成本对照、人工盲测与服务端效率

自动指标之外，左散点把 EMTD 质量与每分钟视频估计成本放在一起，右雷达把 7 个声驱集合与 1 个图文集合的得分形状并列；两张子图刻度不同，适合先判断质量—成本的大致位置，再比较各模型在哪些评测轴上靠外。纵轴下界和横轴档位都需结合刻度读，按面积判断差距会失真。

![原论文 Figure 1：Generation quality and deployment cost of DofiAvatar and representative avatar methods.](/audio-research-portal/images/papers/2612.47762/figure-1-1e027432c8d6a084.png)

*论文图 1：声驱总分与每分钟成本散点对照，以及 7 个声驱和 1 个图文评测轴上的雷达轮廓（原论文 Figure 1）。*

左图中，DofiAvatar-5B 星形靠近最左的 0.005 美元成本档且纵轴位于 5.5 附近，DofiAvatar-14B 星形在约 0.5 美元档、纵轴接近 5.7，二者相对其他点更靠左上；读图时还要注意纵轴从 3.3 起，横轴成本档位按非线性间距排列。HeyGen、KlingAvatar 等位于更高成本区。右图雷达的径向数值刻度未标出，适合比较轮廓：DofiAvatar-14B 的蓝色实线在多个声驱轴更靠外，DofiAvatar-5B 的洋红实线总体位于所列实时方法轮廓外侧；各轴精确分数需回看原始表格。

人工评价采用隐藏模型身份、随机左右顺序的成对盲测，蓝色表示 DofiAvatar 更好、灰色表示相当、红色表示基线更好；离线四组共 310 次比较，实时对 FlowAct-r1 有 46 次比较，每次由 5 名标注者独立评。下面的堆叠柱按每个基线和每个维度给出更好、相当、更差的百分比，读图时要先看分母与维度，再比较高低。

![原论文 Figure 7：Human evaluation through blinded pairwise comparisons.](/audio-research-portal/images/papers/2612.47762/figure-4-7c43ee51eebb9a98.png)

*论文图 4：盲测成对比较中 DofiAvatar 更好、相当与基线更好的比例，覆盖综合项和 12 个维度（原论文 Figure 7）。*

从各组最左综合项的蓝色与红色柱看，蓝色占比通常高于红色，同时各组保留一定红色比例，显示胜负随维度变化；论文报告离线相对四个基线的总优势边际为 23.8–28.7 个百分点，实时相对 FlowAct-r1 为 32.8 个百分点。这里“百分点” 指两组比例之差，属于绝对差；原文对汇总方式与不确定性说明有限，按比较或按标注者合并的细节、置信区间和标注者一致性均未报告。

实时因子（RTF）定义为生成视频耗时的实际时钟时间与视频时长之比，RTF < 1 表示生成快于播放；除非另有说明，原文报告的服务端优化百分比均指完整生成请求的 RTF 降幅，排除模型初始化、网络传输和客户端播放，且各优化相对各自基线，不能相加。DofiAvatar-14B 在 8 块 910B4 上以 8.80 的 RTF 生成 1280×720、24 FPS 视频，估计成本每生成视频分钟 0.35 美元，较 LongCat 的 0.50 美元低 30%；DofiAvatar-5B 在单块 Ascend 910B4 上以 0.85 生成 832×480、24 FPS 视频，成本每生成视频分钟 0.005 美元，1280×704 时需 4 块、RTF 0.98、成本每生成视频分钟 0.02 美元。

DofiAvatar-5B 是所测单加速器配置中唯一满足 RTF < 1 的实时方法，论文所列对照实时配置成本为 0.03–0.17 美元，即其成本是 DofiAvatar-5B 的 6–34 倍。这个比较涵盖不同硬件、分辨率与帧率，部分基线硬件栏标为未披露，因此“更便宜” 是估计部署成本结论，受控能效需在相同设备与质量档下另测。

流式执行把 DiT 分到 4 块加速器；相对于单设备，服务端 RTF 降低 55.37%，本地前馈与本地文本交叉注意力分别再降 23.98% 与 12.81%，音频注入改为本地计算并复用后续全交换后降 40.60%，参考图潜变量与 RoPE 复用分别降 14.51% 与 16.36%，增量 TinyVAE 解码降 57.60%。这些都是各自独立对照的降幅，原文明确不可相加。

在 4 块 Ascend 910B2C、BF16、分辨率 704×1280 的 5B 评测中，42 个稳态输出组在 0 号进程上的平均模块耗时为：音频编码 22.23 ms、DiT 预测 271.26 ms、键值刷新 136.90 ms、TinyVAE 解码 29.97 ms、设备到主机传输 3.45 ms、RGB 转换与 H.264 编码合计 80.28 ms。解码与传输可和后续迭代异步重叠，因此这些分项相加不构成端到端总耗时；DiT 预测和键值刷新仍是最大的两项。

### 消融能确认局部收益，但未隔离全部数据与训练变化

#### 手部偏好与滚动窗口的独立收益

手部偏好优化的消融同时覆盖 5B 与 14B。评测采用 VBench-2 中基于视觉变换器的手部变形评估器，5B 的手部质量从 SFT 的 0.853 升到 DPO 的 0.914，声驱总分从 3.945 升到 3.964，图文总分从 0.704 升到 0.710；14B 相应从 0.912 升到 0.941、声驱从 4.196 升到 4.355、图文从 0.710 升到 0.758。手部指标是自动代理，DPO 还额外筛选手部清楚片段，故增益包含偏好目标与数据筛选两部分。

滚动强制与 Self Forcing（自强制）在 5B 上比较，时间闪烁从 0.900 升到 0.912，运动平滑度从 0.990 升到 0.992，声驱总分从 4.110 升到 4.134，图文总分从 0.647 升到 0.680。前两项差异只有 0.012 与 0.002，原文未给方差或置信区间，现阶段按点值差异理解；为检查块边界连续，论文还在 1 秒内的 23 个帧差位置取平均，结果用于下面的曲线比较。

![原论文 Figure 9：Frame-to-frame differences on the TI2V evaluation set, averaged across chunks at aligned frame…](/audio-research-portal/images/papers/2612.47762/figure-6-c2d580406c251b5f.png)

*论文图 6：1 秒内相邻帧差随对齐帧位置的变化：Self Forcing 的块边界峰值高于 Rolling Forcing（原论文 Figure 9）。*

横轴按 1 秒内 24 FPS 的对齐帧位置给出 1 到 23，纵轴是相邻帧差的绝对值均值，横轴位置 16 的虚线标出块边界。Self Forcing 红色曲线在位置 16 处出现整条曲线最突出的峰，明显高于其块内峰值；Rolling Forcing 蓝色曲线在该处仍有抬升，但与自身在位置 8、12 等块的峰值相近，边界尖峰得到明显压低。曲线周围有半透明带，其统计含义原文未说明。

#### 指令位置锚定与缺失对照

指令位置锚定（IFPA）的消融用同一 5B 模型比较停用与启用该机制：停用时总分 0.5500、动作匹配 0.37、动作顺序 0.55、动作自然度 0.73；启用后分别为 0.6800、0.53、0.68、0.83。幅度最大的是动作匹配，提高 0.16，说明跨块保持位置锚点主要补到动作能否做出，画面清晰度只是其中一部分；该消融由多模态自动评测，独立人工盲测与多次采样方差均未报告。

这些消融分别隔离了偏好目标、滚动窗口和位置锚定的部分作用；各组对照条件在数据筛选、教师学生交互与评测范围上各有差异。自动指标重复实验的方差、置信区间或显著性检验均未报告，长于评测集的连续流误差累积也缺少量化，因此正负差异宜作为点估计和机制证据。

### 部署边界、复现门槛与未测范围

#### 数据与硬件复现门槛

复现的第一道门槛在数据与音频前端。训练语料是内部约 8,000 小时视频，质量分数阈值、人工复核规则、关键点标注器、歌唱人声分离工具、虚拟角色资产来源和动作指令改写模型都缺少完整参数；Wav2Vec2 的具体版本、音频采样率、时间对齐和压缩比例也未披露。六类比例和阶段序列已知，声音特征的时间分辨率与声画对齐误差仍无法独立复算，各类对最终指标的实际贡献也需另行分析。

第二道门槛是硬件与软件栈。训练、DMD、序列并行和异步解码都针对 Ascend 910B2/B4 与相关通信库实现，并用到本地算子、融合位置编码、增量解码状态和完全分片训练；换到其他加速器需要重新实现并重新核对吞吐，相对 RTF 降幅依赖当前软硬件栈。论文表示计划发布模型权重和代码；本轮能确认的是演示页当前可访问，模型权重和代码的公开状态仍待确认，系统可直接运行也需以后续发布为准。

#### 统计、时延与部署边界

第三是时延边界。RTF 只回答一段视频相对于播放时长的服务端生成速度，模型初始化、网络传输、客户端播放另行计算；原文也缺少首帧响应时间、音频前瞻窗口、端到端排队尾延迟或长时运行的内存曲线。模块计时只覆盖一个分辨率、4 块加速器和 42 个稳态输出组，异步重叠后分项宜分列读取，因此 RTF < 1 仅说明服务端生成速度，交互用户看到的低延迟首帧和所有分辨率下的余量仍需实测。

第四是统计与评测外推。声驱总分权重未给，图文总分可由三项等权均值核对，但单项来自多模态模型的二元判断；人工盲测离线共 310 次比较、实时 46 次且只对 FlowAct-r1 一个最强基线，每次 5 名标注者，置信区间、标注者一致性、按人还是按次合并的细节均待补充。论文也未评估生成语音本身的质量，因为音频是输入条件；复杂多人、噪声伴奏、长乐句、交错指令和极端手部遮挡仍缺乏系统结果。

综合起来，若目标是可等待的离线生成，DofiAvatar-14B 的价值在四步采样下的质量与每视频分钟估计成本；若目标是单卡持续流式生成，DofiAvatar-5B 的关键证据是 480p 档的单卡 RTF < 1、低估计成本以及自动与有限人工评分，网络和客户端条件下的交互级首帧时延仍需另行测量。实际复现前应先确认权重与代码的公开状态、目标硬件能否运行对应核，并用同一参考图、驱动音频与动作提示对照基线检查口型、手部和动作完成；公开演示页可用于小规模外部复核，缺失的数据和统计报告仍需补齐。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频采样率、Wav2Vec2 具体版本、音频标记压缩后长度均原文未披露；视频持续训练与监督微调使用 16 FPS，后续高分辨率细化与流式推理为 24 FPS；计时按每 8 帧一组，码率、前瞻延迟和首帧响应时间未披露。
- **训练与评测数据**：内部整理约 8,000 小时视频、图中标注 2,790,000 个片段；六类占比为对白 51.48%、虚拟角色 20.19%、交互动作 18.10%、歌唱 6.10%、动物 2.39%、静默 1.74%。监督微调与偏好候选主要来自中高质量子集，评测另用 HDTF、EMTD、5 个内部集与合成图文动作集。
- **算力与训练耗时**：训练主要在 Ascend 910B2 上完成，表列各阶段使用 32–768 块加速器、持续 1–7 天；推理评估含 14B 在 8 块 Ascend 910B4 上生成 1280×720、24 FPS 视频，5B 在 1 块或 4 块 Ascend 910B4 上分别生成 832×480 与 1280×704、24 FPS 视频；模块计时用 4 块 Ascend 910B2C。未见 GPU 训练记录。
- **核心超参数与配置**：AdamW，权重衰减以 0.01 为主，部分表列为 0.005；余弦学习率并预热 10%，分阶段学习率以小数计为 0.000001–0.000025；批大小 32–256，序列长度 10,000–100,000 个标记，训练帧率 16 或 24 FPS。原文未给采样温度、随机种子和部分条件压缩参数。
- **推理速度与部署开销**：实时因子（RTF）低于 1 表示快于播放，原文阈值为 RTF &lt; 1；DofiAvatar-5B 在 1 块 Ascend 910B4 上生成 832×480、24 FPS 视频的 RTF 为 0.85，估计成本每生成视频分钟 0.005 美元；1280×704 用 4 块、RTF 0.98、每生成视频分钟 0.02 美元；14B 在 8 块 910B4 上生成 1280×720、24 FPS 视频时 RTF 8.80、每生成视频分钟 0.35 美元。RTF 不含初始化、网络和客户端播放。
- **开源产物与协议状态**：论文表示计划发布模型权重和代码；目前尚无法确认模型权重和代码已公开可用，也尚无法确认配套数据与说明文档是否齐备。项目/演示页当前可访问，但不能据此确认系统可直接运行。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.47762v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：DofiAvatar-5B 在单块 Ascend 910B4 上以 832×480、24 FPS 实测 RTF 0.85，并报告 1280×704 四卡 RTF 0.98，具备明确的真实部署测量。

- 核心优势：在 EMTD 与 HDTF 的实时和离线分组内 Overall 均列第一，同时公开 FID、FVD、同步性等分项数值供核查，但并非所有单项最佳。

- 核心优势：对手部偏好优化、Rolling Forcing 与 IFPA 给出受控对比，分别报告手部质量、S2V/TI2V 分数及动作匹配顺序的直接增益。

- 主要短板：14B 在 TI2V Overall 为 0.7267，低于 OmniHuman 1.5 的 0.7400，动作自然度 0.84 也低于 0.91；Talking-Long、Virtual-Animal 及 HDTF 的 FID/FVD 等分项亦存在未胜出项。

- 主要短板：Overall 加权方式未公开，人工盲评未给置信区间、显著性或标注者间一致性，TI2V 仅由视觉语言模型二值评分且未与人工判断核验，部分基线分辨率、硬件和 API 条件又不一致。

- 主要短板：代码与权重目前仅承诺未来发布，内部评测集合和训练语料不可获得，外部无法完整复现或独立复核内部数据结论。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
