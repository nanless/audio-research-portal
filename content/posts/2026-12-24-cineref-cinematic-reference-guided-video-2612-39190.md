---
title: "CineRef: Cinematic Reference-Guided Video Generation"
date: 2026-12-24
draft: false
tags: [音视频生成, 流匹配, LoRA, 基准测试, 音视频]
categories: [论文速递]
description: "CineRef 以可测量的人脸身份作代理，在联合流匹配生成中显式建立并跨镜头维持参考对应，换来更高的面部身份保真、说话人绑定和非人外观迁移，但运动幅度、部分自然度指标及复杂多参考构图仍有代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.39190"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "CineRef：用人脸身份监督建立可迁移的音视频参考跟随"
paper_digest_original_title: "CineRef: Cinematic Reference-Guided Video Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.39190v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.39190v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.39190v1.pdf"
paper_digest_version_manifest_sha256: "2e1e5bde9d950178c64920bb8280a9da674faf2271db7a682fd54c146a0d8d2d"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "CineRef 以可测量的人脸身份作代理，在联合流匹配生成中显式建立并跨镜头维持参考对应，换来更高的面部身份保真、说话人绑定和非人外观迁移，但运动幅度、部分自然度指标及复杂多参考构图仍有代价。"
paper_digest_reader_sections: [{"heading":"镜头运动与切换为何让参考跟随变脆","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"联合流匹配如何承接视觉与音频参考","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双锚点、轨迹一致性与视听槽位如何约束生成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"仅用人像对训练时监督信号怎样构造","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"OpenS2V、CineSet 与非人参考的定量结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模块消融显示身份、内容、轨迹与视听绑定各自的作用","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"泛化边界、失败构图与复现代价","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tencent"],"name":"Qihang Zhou"},{"affiliations":["Tencent"],"name":"Chuming Lin"},{"affiliations":["Tencent"],"name":"Bin-Bin Gao"},{"affiliations":["Tencent"],"name":"Feifan Xu"},{"affiliations":["Tencent"],"name":"Xu Chen"},{"affiliations":["Tencent"],"name":"Junwei Zhu"},{"affiliations":["Tencent"],"name":"Chengjie Wang"}]
paper_digest_abstract_sha256: "053e2a3955ddf01d838fcebdf55cbd104b66ea10054743194211b9665a37f9d9"
paper_digest_sidecars: {"citation.bib":{"sha256":"19bb1918c7886be839e55e5edf98d2f07e65f80ea89440053c8737aa54533348","url":"/audio-research-portal/client/papers/2026-12-24/2612-39190/citation.bib"},"citation.json":{"sha256":"d545916a2c118ce30d463780c7b3bcd04dd34b41e605fd96ce4e0ccb87c17b05","url":"/audio-research-portal/client/papers/2026-12-24/2612-39190/citation.json"},"citation.ris":{"sha256":"0647da896224125fa5a40df3d3b1a25d88536eb07d0e6c8820d8ca2bb524f6a9","url":"/audio-research-portal/client/papers/2026-12-24/2612-39190/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3149c9fec1803797d616235f59b90656e4f7a1d2ca67e9fd8ccd80cd635f47cf","url":"/audio-research-portal/client/papers/2026-12-24/2612-39190/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "3d9696d786bfd07a8078f342339b837d80a2b1ea3ed165b805c45cf20baaa003"
paper_digest_api_reader_plan_sha256: "640b3d3447afb02b535d867d78ef94a55f3ddbb1d030072355f4826453debba6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "72a4e9356879c38fc2feb49a0d9d4ea74381cfc4ec6f752b23ea10fd3b9f71f4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "37a6d409c4027d8dc11ab9b00fb97156e4de3bd37c1fba0a639d77060d8b2043"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0d444e8e226a65010dd6754982fe2b337668ffa7aacd0e02c0d98bbc4e0033a6"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 CineRef：用人脸身份监督建立可迁移的音视频参考跟随

> 英文题目：*[CineRef: Cinematic Reference-Guided Video Generation](https://arxiv.org/abs/2612.39190v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.0/10 | 技术严谨 6.8/10 | 实验充分 6.7/10 | 清晰度 6.6/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Qihang Zhou：Tencent
- Chuming Lin：Tencent
- Bin-Bin Gao：Tencent
- Feifan Xu：Tencent
- Xu Chen：Tencent
- Junwei Zhu：Tencent
- Chengjie Wang：Tencent

## 📌 核心摘要

**问题与瓶颈：** 参考引导音视频生成需要在文本、参考图像和参考音频条件下联合合成画面与声音，并在较大镜头运动、视角变化和频繁镜头切换中保持参考对象及视听对应。现有开源方法多把参考作为隐表示拼接或注意力条件，参考到生成的对应关系主要靠隐式学习；在复杂电影化运动下会出现身份漂移和人物—声音关联失配。直接以人脸识别相似度监督生成帧还会带来尺度偏差：损失在检测、对齐并裁剪后的人脸上计算，不约束脸部在原始画面中的面积，模型可能靠放大脸部提高匹配而损害自然构图。

**核心思路与方法架构：** CineRef 基于公开的 LTX-2.3 联合音视频主干，采用数据端与高斯噪声端插值的联合流匹配：训练目标是回归从数据端指向噪声端的速度场，生成时从噪声端迭代去噪，并用 LoRA（低秩适配）同时适配视频和音频分支。双锚参考对齐由 ArcFace 身份锚和内容锚组成：身份锚最大化生成脸与参考脸的嵌入余弦相似度，内容锚从真实视频帧的人脸区域构造掩码，只在自然人脸空间范围内增加视频流匹配监督。参考轨迹一致性在生成观测中为同一身份选轨迹锚，只比较相对人脸面积变化大于 20% 的候选，最多每身份取 3 个候选、维护 3 个有效身份，以减轻跨镜头漂移。音视觉参考绑定为每个音频参考槽位加入可学习的身份标记，把缺失音频补零但保留标记，并将音频标记的时间旋转位置编码坐标与对应视觉参考对齐。身份、内容、轨迹项只在训练中计算；推理时把 LoRA 权重迁移到蒸馏后的 LTX-2.3，以强度 1.0 和 8 步去噪生成视频与音频。

**关键实验与核心代价：** 在 OpenS2V 上，CineRef 的 FaceSim-Cur（人脸身份相似度）为 74.13%，高于 RefAlign-14B 的 55.23%；TotalScore（综合分）为 61.40%，高于 RefAlign-14B 的 60.42%；Aesthetics（视觉美学）为 48.34%，为表内最高。但 CineRef 并非所有指标领先，其 MotionAmplitude（运动幅度）为 14.77%、MotionSmoothness（运动平滑度）为 90.83%、NaturalScore（自然度）为 68.32%，低于表内若干方法。CineSet 多镜头设置中，单主体与双主体子集的 FaceSim-Cur 分别为 0.7978 和 0.7225，高于 MiniMax-H3 的 0.7362 和 0.7096；对应 SpkSim（说话人嵌入余弦相似度）为 0.5134 和 0.4106，低于 MiniMax-H3 的 0.6988 和 0.6006。四个 CineSet 设置中 CineRef 的 FaceSim-Cur、FaceSim-Arc 最高、LSE-D（唇音对齐距离，越低越好）最低，但 GmeScore 与 Aesthetics 并非全部领先。只用人类参考训练后，非人参考测试的 ObjSim（DINOv2 对象外观相似度）达到 0.7454，高于 DreamID-Omni 的 0.7091 和 LTX-Ingredients 的 0.6133。消融中，仅身份锚已把 CineSet-multi 单镜头 FaceSim-Cur 从 0.1684 提至 0.6447，完整配置为 0.7301；音视觉参考绑定把对应 SpkSim 从 0.3417 提至 0.4466。这些结果均为自动指标，所给原文未报告人工听测或主观观感评分。

**适用边界与深读导览：** 主要结论成立于 10 秒单镜头或 3 段 5 秒硬切、1344 × 768、24 FPS（每秒 24 帧）的 CineSet 以及 OpenS2V 评测协议；训练只使用人类中心的参考—视频片段，非人对象结果属于跨类别外推。作者明确报告，多参考构图时模型可能过度强调非人对象，生成只含物体特写、部分或完全排除人物的失败画面。音频侧评价限于说话人相似度与唇音同步，未给语音自然度或听感质量；CineSet 仅 100 个样本，所给原文未报告置信区间、显著性检验、人工听测、推理时延、吞吐或显存，也未提供代码、权重或 CineSet 下载入口。深读时应重点核对人脸身份监督为何能外推到非人参考、自动嵌入与几何指标能否代表自然度，以及多参考构图失衡对实际应用的约束。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 镜头运动与切换为何让参考跟随变脆

给定视觉参考潜变量集合与音频参考潜变量集合及文本条件，电影级参考引导音视频生成联合合成连续视频和声音。模型在时间步 \(t\) 把视频潜变量 \(z_t=(1-t)z_0+t z_1\) 与音频潜变量 \(a_t=(1-t)a_0+t a_1\) 放入同一框架；其中 \(z_1\) 与 \(a_1\) 是高斯噪声端点，\(t\in[0,1]\)。模型联合预测视频速度场和音频速度场，基础流匹配目标取两路预测误差平方和。任务难点在于大幅推拉、横移、视角与人物尺度变化以及频繁硬切之后，同一张脸、同一件衣服、同一物件和同一说话人音色继续落在正确内容上；对应关系失稳会表现为身份漂移、镜头间换人或画面人物与参考语音错位。

#### 现有方法与监督切口

现有做法通常把参考潜变量与待去噪潜变量拼接，或由注意力层吸收参考信息，参考到生成内容的对应关系偏隐式，长镜头和切换时容易只保住局部外观。为任意物体定义可靠身份度量仍有难度；本文利用人脸特征易区分且有成熟识别模型这一条件，把人脸身份作为可测量的训练代理来学习更一般的参考对应关系。训练数据全部来自以人物为中心的参考—视频对，推理时的参考集合覆盖人脸之外的动物、衣物和场景，因此需要检验学到的对应关系能否迁移到非人类视觉参考。

#### 必须同时解决的对应关系

直接用预训练人脸识别模型拉近参考脸与生成脸，会诱导模型放大生成脸以降低身份距离，带来人脸尺度偏置并影响自然尺度、表情和整体构图。训练因此需要同时约束“生成谁” 与“以什么尺度、什么内容出现”，再把约束从单帧扩展到尺度变化明显的帧对。数据构造和生成各承担不同动作：前者在长视频中检索时间相隔较远且身份、服装一致的参考图，属于离线筛选；后者把多张图像与音频放入模型条件，属于在线融合。检索先按人脸跟踪结果聚类同一角色，再用 DINOv2 特征粗分外观簇、用多模态模型细核服装与造型，最后选时间相隔较远且身份、外观都匹配的代表帧。这样既保留角色特征，也减少参考与目标帧过近带来的复制捷径。

音频侧同样需要解决槽位绑定。模型看到若干参考音色后，还要判断每条音色对应哪一位视觉人物，并在多主体与切镜过程中保持绑定；全局音频条件会让人物身份与说话人音色发生互换。参考语音主要提供音色线索，台词内容随镜头和脚本变化。身份、自然内容、时间一致性与跨模态对应因此需要联合建模。

### 联合流匹配如何承接视觉与音频参考

CineRef 沿用联合音视频流匹配主干，输入视觉参考潜变量、音频参考潜变量、文本条件以及处于时间步 \(t\) 的视频与音频状态，输出预测的视频速度场和音频速度场。相对把参考当被动条件的做法，它保留原主干与联合去噪方式，增量包括显式参考对应监督、生成视频内部的轨迹一致性，以及视觉槽位与音频槽位的绑定；视频和音频分支通过 LoRA 适配。音视频编码器、音频码率与潜变量通道数等底层参数在原文中留空。

总览示意把上方双路编码、联合主干、解码和四项训练目标放在同一链路，下方展开双锚点对齐与参考轨迹一致性。阅读时可先追踪训练时参考、目标状态和时间步怎样汇合，再观察各监督项作用于预测速度场还是生成帧的身份表示，从而区分推理接口与训练约束。

![原论文 Figure 2：Overview of CineRef. CineRef learns generalizable reference-to-generation correspondence using…](/audio-research-portal/images/papers/2612.39190/figure-2-0615233f13a0435c.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：CineRef 总览：视觉与音频参考经槽位汇入联合流匹配主干，并在下方接受双锚点与轨迹一致性约束（原论文 Figure 2）。*

上半部分显示目标视频与目标音频分别编码，再与参考视觉潜变量、参考音频潜变量汇合，由联合视觉与音频扩散 Transformer（DiT）主干预测速度，最后经各自解码器重建。下半部分属于训练期的两支监督：它从生成视频与真值视频提取人脸区域和身份嵌入，并改变梯度落点；推理时仍沿用上半部分的输入输出接口。

取目标片段中的 1 秒作教学切片：在 24 帧/秒下共 24 帧，经视频编码器得到潜变量；同段音频也编码为音频潜变量。音频采样率、帧率、编码器下采样、通道数、码本设置及具体潜变量张量形状未在原文给出，计算尺度以原文符号为限。训练时按 \(z_t=(1-t)z_0+t z_1\) 与 \(a_t=(1-t)a_0+t a_1\) 混合真值端与高斯噪声端，目标速度分别为 \(z_1-z_0\) 与 \(a_1-a_0\)，所以 \(t\) 从 0 走向 1 对应加噪方向；生成时从噪声端反向走向数据端。预测速度送入流匹配损失并驱动潜变量更新，去噪后的音视频潜变量交给解码器。推理使用 8 步去噪、768p 输出与 LoRA 强度 1.0；采样温度、时延与 RTF 等运行参数在原文中留空。

### 双锚点、轨迹一致性与视听槽位如何约束生成

#### 身份与内容双锚点

第一类是双锚点参考对齐中的身份锚点。训练从生成视频均匀抽四个目标帧，用 RetinaFace 检测并对齐人脸，再把 256 × 256 人脸裁剪送入 ArcFace 编码器得到嵌入，与参考人脸嵌入计算余弦相似度；损失为各帧 1 减余弦相似度的平均。该损失回答“生成谁”，作用范围集中在对齐裁剪后的人脸身份嵌入。为减少不可靠检测，训练用置信度阈值 0.5 过滤 RetinaFace 结果，并排除参考脸与目标脸 ArcFace 余弦相似度低于 0.5 的参考—目标对。

身份监督在每个视频片段随机抽取四个目标潜变量帧；每个目标潜变量连同其前两个潜变量帧解码成 17 帧片段，只取其中最后解码帧进行人脸检测与识别。参考图在训练中随机缩放，参考音频裁剪或补 0 到 5 秒。

内容锚点从真值帧检测出的人脸区域构造逐帧掩码 \(M_s\)，下采样到视频变分自编码器的潜变量网格，并合并成视频级掩码 \(M\)，再在掩码内追加流匹配速度误差 \(\|M\odot(\hat{v}_t^z-u_t^z)\|_2^2\)，其中 \(u_t^z=z_1-z_0\)。监督因此限定在真值人脸应占的时空范围，抑制靠放大脸降低身份距离的做法，并补足身份相似度对空间范围约束较弱的问题。

#### 轨迹一致性

第二类是参考轨迹一致性。它在生成视频中检测并跟踪同一身份，随机选一个生成帧作为轨迹锚点，输入参考图继续用于前述双锚点对齐。随后计算其他帧相对锚点的人脸面积变化 \(\Delta A_{i,s}=|A_{i,s}-A_{i,a}|/A_{i,a}\)，其中 \(A_{i,s}\) 是该帧检测到的人脸面积。候选条件为 \(\Delta A_{i,s}>\tau_A\)，其中 \(\tau_A=20\%\)，等于阈值时留在候选集之外。每条轨迹最多取三个候选，少于三个时全部保留，有效身份最多三个。随后用 ArcFace 嵌入拉近锚点与候选的余弦相似度。损失先对同一身份的候选求平均，再对至少有一个候选的有效身份求平均；没有候选的身份留在分母之外。该步比较同一生成视频内差异较大的观察，直接针对镜头切换和尺度变化下的内部漂移，作用范围集中在身份嵌入。

#### 视听绑定与总目标

第三类是视听参考绑定。模型把若干音频参考整理成与视觉参考等数目的 \(N\) 个槽位，每个音频参考前加一个可学习的身份标记，组成 \([m_i,a_i^{ref}]\)；缺少音频的槽位用零填充但保留标记。每个标记的旋转位置编码坐标与其对应视觉参考的时间坐标对齐，然后与噪声状态一起送入主干。标记通过嵌入参与联合计算并随对应槽位共同更新，使某条音色在联合计算中持续跟随指定的视觉槽位。

总目标在视频与音频流匹配损失之外加入身份、内容和轨迹三项，形式为 \(L=L_{fm}+\lambda_{id}L_{id}+\lambda_{content}L_{content}+\lambda_{traj}L_{traj}\)，权重分别为 0.5、0.3、0.3。身份与轨迹损失作用于生成帧经人脸裁剪和识别网络得到的嵌入，内容损失作用于潜变量速度场，它们与基础流匹配梯度一同训练。这些掩码、跟踪和身份集合只在训练期构造；推理时把视觉参考、音频参考、文本条件与带噪状态送入模型并去噪。原文明确微调视频和音频分支的 LoRA，秩与缩放系数均为 384，并在推理时把训练好的 LoRA 权重迁移到蒸馏后的模型、强度设为 1.0；其他网络参数的更新或冻结状态在原文中留空。

### 仅用人像对训练时监督信号怎样构造

训练数据全部来自以人像为中心的参考—视频对；总片段数、总时长和语种在原文中留空。数据构造先决定参考图：对面部做身份跟踪和轨迹级嵌入聚类，按清晰度、身体与面部完整度、光照挑代表帧，再用 DINOv2 粗聚外观类别、Qwen-VL 细核服装和造型，从时间上远离目标片段且身份与外观一致的轨迹取图。这一检索过程减少参考与目标几乎同帧造成的复制粘贴捷径。

整套离线数据流同时生成参考图、干净场景图、分层镜头脚本和单说话人参考语音；这些组件分别处理四类素材，4 路输出由字幕时间边界和实体标记建立跨阶段依赖，最后一起汇入结构化音视频数据集。按编号追踪时，可以留意哪些步骤负责筛选素材，哪些步骤决定训练时的对应标签。

![原论文 Figure 8：Overview of the training data construction pipeline: reference image construction, scene image…](/audio-research-portal/images/papers/2612.39190/figure-7-99875d4936a7ed11.png)

*论文图 7：训练数据构建流程：参考图、场景图、结构化镜头标注和参考音频四路并行，并经跨阶段依赖汇合（原论文 Figure 8）。*

场景图从每个视频片段均匀抽 16 帧，由 Qwen-VL 按前景占比和场景复杂度选帧，再用 SAM3 分割人像并用 Qwen-Image-ControlNet 修补背景。参考音频先用 Mel-Band-Roformer 分离人声，再以 Qwen3-ASR 时间戳对齐结构化脚本，确定每段语音属于哪一实体；同一角色片段聚合后，过滤时长不足或身份不清的片段，并用 IndexTTS2 以原声为音色提示合成不同文本，增加语言与音素覆盖。

结构化脚本由视频片段、语音识别转写和参考图送入多模态大语言模型生成，分为跨镜头共享的全局画像和逐镜头列表，记录镜头边界、相机、光照、动作、对白，以及带实体编号和语音状态的边界标记。它区分画内对白、画外音与内心独白，并标注同步拟音；其中说话人归属说明哪个实体在哪个时间边界内发声，直接作为口型、说话人身份和跨镜头一致性监督的依据。

训练采用 AdamW，学习率 \(1\times10^{-4}\)，在 360p、480p、540p、720p、960p 多分辨率、24 帧/秒的视频上微调；每条参考音频裁剪或补至 5 秒，参考图随机缩放。RetinaFace 置信度阈值取 0.5，对齐人脸为 256 × 256，低于 0.5 的 ArcFace 参考—目标配对被排除。训练所得 LoRA 以强度 1.0 迁移到蒸馏主干，以 768p、8 步去噪推理。原文明确更新的是视频与音频分支的 LoRA 适配参数；其他参数更新范围、训练批次大小、随机种子和推理硬件在原文中留空。

### OpenS2V、CineSet 与非人参考的定量结果

#### 评测口径与公平性前提

评测先分数据与口径。OpenS2V 上，在参考引导视频生成协议下比较总分、美学、运动平滑度、运动幅度、FaceSim-Cur、语义一致、主体一致与自然度，均以越高越好计；CineSet 同时考察说话人、面部、口型同步、文本一致和美学。CineSet 的单主体/多主体子集对应 60 个与 40 个样本，单镜头/多镜头指同一批样本的两种剪辑版本，两个维度需要分开使用。所有评测视频为 1,344 × 768、24 帧/秒。

CineSet 的 SpkSim 是生成与参考语音说话人嵌入的余弦相似度，偏重音色；Sync-C 越高、LSE-D 越低表示口型与音频越同步；FaceSim-Cur 与 FaceSim-Arc 采用两个独立人脸模型；ObjSim 用 DINOv2 前景块双向匹配；美学取抽样帧均值。这些都是自动或神经代理指标。附录说明 MiniMax-H3 与 DreamID-Omni 使用 50 步去噪及无分类器引导，其他基线的完整设置留空；CineRef 使用 8 步，因此结果解释需要限定在各自披露的推理设置下。

#### 主要对照与非胜出项

OpenS2V 上，CineRef 的 FaceSim-Cur 为 74.13%，同列第 2 名为 RefAlign-14B 的 55.23%；TotalScore 为 61.40%、美学为 48.34%，均为展示行最高。与同属 LTX 主干的 LTX-Ingredients 相比，FaceSim-Cur 从 19.76% 升到 74.13%，TotalScore 从 43.33% 升到 61.40%。CineRef 其余几项为运动平滑度 90.83%、运动幅度 14.77%、GmeScore 65.04%、NexusScore 44.53% 与自然度 68.32%，同列最高分别由 Kaleido 的 98.11%、Kling1.6 的 41.60%、Phantom-14B 的 70.65%、RefAlign-14B 的 48.52% 与 Kaleido 的 82.18% 取得。原文还提醒运动幅度依赖光流，难以区分主体运动与相机位移。

在 CineSet 4 种“镜头设置 × 主体数” 组合中，CineRef 的 FaceSim-Cur 与 FaceSim-Arc 均为同组最高，LSE-D 均为同组最低；多镜头设置下单主体和多主体的 FaceSim-Cur 分别为 0.7978 与 0.7225。SpkSim 高于 LTX-Ingredients 和 DreamID-Omni，四组中同组最高仍由 MiniMax-H3 取得。Sync-C 的领先范围较小，例如单镜头多主体组为 3.0417，同组高于该值的有 MiniMax-H3 的 3.2430 与 LTX-Ingredients 的 3.3450。

非人参考组中，ObjSim 为 0.7454，高于 DreamID-Omni 的 0.7091 和 LTX-Ingredients 的 0.6133；原文报告相对提高为 5.1% 与 21.5%。同一行的 SpkSim 0.5259 与 Sync-C 5.0578 也高于这两个基线。该组样本数、置信区间和人工偏好判断在原文中留空，因此这组结果支持外观对应可迁移，适用结论限于已列出的对象、指标与实验设置。

### 模块消融显示身份、内容、轨迹与视听绑定各自的作用

模块消融在 CineSet 的多主体子集上，同时报告单镜头和多镜头版本的面部身份与说话人相似度。无附加模块时，两版本 FaceSim-Cur 为 0.1684 与 0.1708、SpkSim 为 0.2547 与 0.2286；只加身份锚点后分别升到 0.6447 与 0.5718，是面部指标最大的单步增益。加入内容锚点后为 0.6876 与 0.6143；再加入轨迹一致性，尤其多镜头设置从 0.6143 提高到 0.6897。完整模型达到 0.7301 与 0.7225。

定性消融把只用身份锚点、保留双锚点并去掉轨迹一致性和完整方法横向排开，用相同参考图观察脸部大小、视角变化、镜头切换以及人物与场景、服装混合参考时的构图。这样把数值增益对应到具体失败模式，检查范围超过平均分。

![原论文 Figure 5：Qualitative ablation of CineRef.](/audio-research-portal/images/papers/2612.39190/figure-5-79b7289d187f4223.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 5）

*论文图 5：定性消融对比：只用身份锚点、加入内容锚点但缺少轨迹一致性，以及完整方法（原论文 Figure 5）。*

只留身份锚点时，多个样例的人脸被显著放大，切镜后身份和脸形也会漂移；加入内容锚点后，脸部尺度更自然，但镜头间仍可能换脸或丢失参考特征。完整方法在多数展示样例中保持较自然的脸部占比，并能在沙漠、服装和水下装备等混合参考下同时保留人物与物件；这是定性观察。

视听槽位绑定对 SpkSim 的增益最大，把单镜头从 0.3417 提到 0.4466，把多镜头从 0.3126 提到 0.4106。权重扫描报告：身份权重从 0.1 增至 0.7 时 FaceSim-Cur 持续上升，0.5 后收益有限且 SpkSim 开始下降；内容权重上升会逐步压低 FaceSim-Cur，而 SpkSim 相对稳定；轨迹权重从 0.1 到 0.3 同时改善两者，继续增加只余边际收益并略降。作者据此选 0.5、0.3、0.3。

这些消融的方差、置信区间与显著性检验在原文中留空，复验范围限于该子集与当前训练配方；结果说明联合贡献，表中多个模块逐步加入，最终增益来自组合，单一模块的解释范围有限。平均指标与权重曲线对具体失败类型是否已经消失的判断力有限；OpenS2V 或非人组复验、权重曲线采样点的重复次数在原文中也留空。

### 泛化边界、失败构图与复现代价

#### 多参考构图失效

在复杂混合参考下，方法仍会厚此薄彼。原文失败案例显示，当一张人像与一件外套或一把雨伞同时作为参考时，模型有时把非人物件推到近景，生成衣料、躯干、伞面或伞骨的连续特写，导致人物面部被裁出画面或遮挡。它说明从人脸监督学到的参考对应虽能迁移到物体外观，却不保证多个异质参考的构图平衡。

失败案例按人物配外套、人物配衬衫和人物配雨伞三组参考展开；每组左侧是带音色提示的人像与非人外观图，右侧是连续生成画面，可直接检查人物是否仍进入构图、非人对象占多大比例。这比只看平均相似度更能看出多参考竞争的结果。

![原论文 Figure 7：Failure cases of CineRef. The model occasionally overemphasizes non-human references, resulting in…](/audio-research-portal/images/papers/2612.39190/figure-6-5dbaff273c10bd09.png)

*论文图 6：失败案例：人物与服装或雨伞同时作为参考时，非人对象被放大到近景并遮挡或挤出人物（原论文 Figure 7）。*

这三组画面中，有的帧只剩外套前襟、袖子或纽扣，有的只拍衬衫布料，雨伞组还出现整幅伞面或仅从伞沿下露出眼睛的情况。人物并非完全消失在所有帧，但多处被挤出主体区域，验证了原文所说的非人参考被过度强调，也澄清这不等同于物体外观指标全面失败。

#### 评测与部署边界

指标层面，SpkSim 只比较说话人嵌入，无法评价内容自然度、音质、音乐性或长时语音稳定性；Sync-C 与 LSE-D 是口型—音频同步代理，也不等于人工听感。CineSet 评测尚未报告人工平均意见分、成对偏好、听众数或置信区间，且非人组样本量未列明；因此自动分数对听感优劣的外推范围有限。原文也未说明汇总值是先对各样本求值的宏平均，还是把全部样本或片段的数值合并计算，跨子集或跨指标相减需谨慎。

工程复现还需注意若干空白。音频采样率、位深、码率、音频潜变量帧率、前瞻窗口、首帧时延（TTFA）、服务时延、RTF、显存占用和 GPU 型号数量均未披露；采样温度、随机种子、推理引导系数等也没有给出，不能按常见配方代替。训练数据总量、语言覆盖、训练步数和时长同样缺失。CineSet 的规模较小，OpenS2V 与非人子集的方差信息不足，因此结果适合作为机制与趋势证据，部署稳健性仍需额外验证。

公开状态要分三件事看：论文提到外部 LTX-2.3 主干与 OpenS2V、IDBench-Omni 等数据来源，但没有给出可用于复现的 CineRef 代码地址、训练权重或 CineSet 直接下载入口；因此不能把它说成已开源或拿到即可运行。复现还依赖 RetinaFace、ArcFace、Qwen-VL、SAM3、Qwen-Image-ControlNet、Mel-Band-Roformer、Qwen3-ASR 与 IndexTTS2 等工具及未完整列出的版本配置。即使补齐环境，小规模多主体评测、缺乏人工听测与未知推理成本仍限制结论边界。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练视频为 24 FPS；CineSet 生成视频为 1,344 × 768、24 FPS，推理输出另记 768p；每条参考音频裁剪或补至 5 秒。原文未披露音频采样率、位深、码率、音频潜变量帧率、前瞻窗口、端到端延迟或 RTF。
- **训练与评测数据**：训练集由纯人像中心的参考—视频对组成，明确不含非人参考—视频对；总片段数、总时长、语种与训练/验证划分原文未披露。评测使用 OpenS2V 与 CineSet；CineSet 含单主体 60 个、多主体 40 个样本，共 100 个样本、140 张参考图和 140 条参考音频，每样本有 10 秒单镜头与 3 段 5 秒硬切多镜头版本。
- **算力与训练耗时**：原文未披露训练或推理所用 GPU/TPU 型号、数量、训练步数与耗时，也未给单条推理时延、吞吐和显存；仅能确认推理采用 8 步去噪、768p 输出与 LoRA 强度 1.0。
- **核心超参数与配置**：主干为 LTX-2.3，视频与音频分支用 LoRA 微调，秩和缩放系数均为 384；AdamW 学习率 0.0001；在 360p、480p、540p、720p、960p 多分辨率、24 FPS 视频上训练；每片段随机取 4 个目标帧，RetinaFace 置信度阈值 0.5，人脸裁剪 256 × 256，余弦相似度低于 0.5 的配对排除；轨迹候选为相对人脸面积变化超过 20%，每轨迹至多 3 个、有效身份至多 3 个；身份、内容、轨迹损失权重分别为 0.5、0.3、0.3。批量大小、采样温度等原文未披露。
- **推理速度与部署开销**：推理把训练所得 LoRA 以强度 1.0 迁移到蒸馏 LTX-2.3 主干，生成 768p 视频，使用 8 步去噪；原文引用名为 LTX-2.3 22B 的主干，但没有给 CineRef 总参数量、LoRA 可训练参数量、显存、RTF、TTFA、单条时延或吞吐。
- **开源产物与协议状态**：论文未提供 CineRef 代码、训练权重或 CineSet 的可用发布地址，不能据此认定已开源或可直接运行；文中提到 LTX-2.3 主干及 OpenS2V、IDBench-Omni 等外部数据来源，但这些不等于作者交付了复现所需的 CineSet、代码或权重。
- **附录与补充材料要点**：附录补充失败案例、基线与指标定义、ObjSim 的双向 DINOv2 前景块匹配、参考图/场景图/结构化脚本/参考音频的数据构造，以及 CineSet 统计：单镜头 10 秒、多镜头 3 段 5 秒；多镜头共 300 个镜头，298 个含镜头运动，运动类型可重叠；单镜头使用 30 组镜头运动轨迹且无完全静止样本。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.39190v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 OpenS2V 上 FaceSim-Cur 达到 74.13%，明显高于 RefAlign-14B 的 55.23%，TotalScore 和 Aesthetics 也取得表内最高。

- 核心优势：模块消融覆盖身份、内容、轨迹与音视觉绑定，显示身份锚和轨迹项对身份保持、音视觉绑定对 SpkSim 具有直接增益。

- 核心优势：提出内容锚及仅选相对人脸面积变化超过 20% 候选的轨迹一致性，对尺度偏差与跨镜头漂移给出明确机制。

- 主要短板：CineRef 并非全指标领先：CineSet 的 SpkSim 低于 MiniMax-H3，OpenS2V 的运动幅度、平滑度、GmeScore、NexusScore 和 NaturalScore 也未占优，且 CineSet 比较存在 8 步与 50 步的推理预算差异。

- 主要短板：CineSet 仅 100 个样本且双主体仅 40 个，未报告置信区间、显著性检验及真人主观听测或观感评测，自动嵌入指标不足以支撑自然度主张。

- 主要短板：训练数据规模、批次、步数、硬件、随机种子及 LoRA 注入层未披露，限制完整复现。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
