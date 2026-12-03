---
title: "Decoupled Adaptation, Joint Alteration: Instruction-Guided Audio-Video Editing Made Simple"
date: 2026-12-02
draft: false
tags: [音频编辑, 音视频生成, LoRA, 音视频]
categories: [论文速递]
description: "针对指令驱动的音视频联合编辑中成对数据稀缺与基座视觉强听觉弱的问题，DAJA 以冻结主干加源与目标音频适配器与两阶段规划实现协同，在 180 个任务上将音频保真从 0.067 提升至 0.465 并保持视觉不降，代价是新增事件仍最难且部分音质与对齐指标未居首且缺乏延迟实测。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.41728"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "解耦适配与联合改写：指令驱动的音视频联合编辑"
paper_digest_original_title: "Decoupled Adaptation, Joint Alteration: Instruction-Guided Audio-Video Editing Made Simple"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.41728v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.41728v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.41728v1.pdf"
paper_digest_primary_task: "音频编辑"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对指令驱动的音视频联合编辑中成对数据稀缺与基座视觉强听觉弱的问题，DAJA 以冻结主干加源与目标音频适配器与两阶段规划实现协同，在 180 个任务上将音频保真从 0.067 提升至 0.465 并保持视觉不降，代价是新增事件仍最难且部分音质与对齐指标未居首且缺乏延迟实测。"
paper_digest_reader_sections: [{"heading":"发声主体改动需视听协同而基座呈现视觉强听觉弱的不平衡","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DAJA 以冻结主干加音频适配与两阶段规划实现解耦联合编辑","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"仅更新音频令牌的源与目标适配器在共享注意力中保留跨模态交互","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混合采样训练目标与两阶段规划推理的完整执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"180 个任务上保真与一致性领先但新增事件与部分音质仍有短板","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据配比、适配位置、视频监督与规划方式决定联合编辑成败","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University"],"name":"Yujia Hu"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Songhua Liu"}]
paper_digest_abstract_sha256: "f68c9849eb572484584dcf44b2be98d82e77011dd8f0efb831f7f168475e3d59"
paper_digest_sidecars: {"citation.bib":{"sha256":"0bd90ff43f22ae4e19819cde40c8f1c988ee9375b23b9bba9fb9b6721cfe8107","url":"/audio-research-portal/client/papers/2026-12-02/2611-41728/citation.bib"},"citation.json":{"sha256":"31f628a7347b12921c6d138501d6b2962e6c09f5a0830a81945d5d79214fb761","url":"/audio-research-portal/client/papers/2026-12-02/2611-41728/citation.json"},"citation.ris":{"sha256":"7650b31526ea944eb44080de65effd8310c9666b83f71f0e942d7a7dfb09aa83","url":"/audio-research-portal/client/papers/2026-12-02/2611-41728/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"891e21bb8124f6b07bff6ed7acc208cc4aee3720ea686130190ebdc77f4cf9cc","url":"/audio-research-portal/client/papers/2026-12-02/2611-41728/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "430ffc1e32d5f6ef5eab678b1a7ca1fc02214c1970eecfbb1def5e561454aa50"
paper_digest_api_reader_plan_sha256: "7a94fbc5514db608b08b27f81b474b2816ca177e159313560a2322c6794838cd"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1a77b9ce95d28abffd3bf4482fe1f3cabc8a61559edd6e1d7b2a40ad67177a53"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "590e956bb28a64cab9ee40d2b65be0ab18c4b21d56a160709e31c9ce1460ef21"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "470abeeac79858d4ea72931bc13a7c78e37f286b2d6fe8a1653995cbcbb32208"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2f9777eec508330c9ce62f88a5c8f7f435a2f886dc073c7188196144399c8163"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 解耦适配与联合改写：指令驱动的音视频联合编辑

> 英文题目：*[Decoupled Adaptation, Joint Alteration: Instruction-Guided Audio-Video Editing Made Simple](https://arxiv.org/abs/2611.41728v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 6.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 7.3/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yujia Hu：Shanghai Jiao Tong University
- Songhua Liu：Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 指令引导的音视频联合编辑以源视频、源声轨与一条自然语言指令为输入，输出同步改写后的视频与音频，要求只改动指令涉及的发声主体及其声音并保留无关内容。预训练文本到音视频模型已编码丰富的跨模态先验，却出现视觉易改而声音难改的不平衡，去除或替换发声体后原声仍残留。根本困难在于高质量成对音视频编辑数据稀缺且多聚焦人物语音，动物与物体声音覆盖不足，而直接微调共享主干会扰动已具备的视觉通路，欠规范的提示词也难以表达实体、动作与声音的依赖。

**核心思路与方法架构：** DAJA 的直觉是冻结视觉通路只适配音频，并把语义推理与提示词撰写解耦。训练时 576×320、24 FPS、每片段 124 帧的视频潜变量与重采样至 32 kHz 的音频潜变量连同文本一起输入 50 块共享 Transformer，源音频与目标音频令牌分别激活各自低秩适配参与查询、键、值与输出投影，文本与视频令牌仍走冻结投影。训练以目标音频流匹配为唯一监督，按 8∶2 混合约 7K 个纯音频对与约 600 个音视频对更新同一套音频适配参数，推理仍走原联合去噪流程。规划侧先由思维模型输出五字段结构化计划，再由写作模型转写为六段式 H3 提示词，明确视听改动与保留约束。

**关键实验与核心代价：** 在 180 个保留测试任务构成的自建集上，DAJA 对最强可比基线 MiniMax-H3 在编辑保真度上综合 AV-FES（越高越好 ↑）为 0.653，高于 0.429，其中音频 A-FES（越高越好 ↑）为 0.465，高于 0.067，视频 V-FES（越高越好 ↑）为 0.840，高于 0.790。基于 CLAP（对比语言音频预训练，越高越好 ↑）的文本音频对齐 TA-A 为 25.65，与 25.65 持平，音视频对齐 AV-A（越高越好 ↑）为 25.41，高于 23.12，感知同步性 PEAVS（越高越好 ↑）为 3.88，高于 3.80。两阶段规划加适配模型的 0.653 高于官方接口提示词加适配模型的 0.505，成像质量 IQ（越高越好 ↑）为 0.540，略低于 0.545。代价侧训练 10 轮并保留 50 步联合去噪推理，原文未披露延迟、吞吐与显存实测。

**适用边界与深读导览：** 结论依赖冻结的 MiniMax-H3 主干、4 秒至 15 秒短片段与有限成对监督，目标视频部分经 Seedance 2.5 合成并经质量检查，评测为自建集而非公开基准，跨主干、长时程与实时部署泛化未经验证。欲深究共享注意力保留机制可查第 3.2 节式（3）至式（5），两阶段提示词规则与示例见附录，数据配比与规划策略消融见正文消融章节，分类操作细分见表 7。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/YujiaHu1109/DAJA> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 发声主体改动需视听协同而基座呈现视觉强听觉弱的不平衡

指令驱动的音视频联合编辑以一段已有视频与其同步音轨为起点，以一条自然语言指令为编辑意图，目标是同时改写画面与声音。理想输出需要完成三件事：按指令增删替换发声主体及其关联声音，完整保留与编辑无关的视觉元素与声音层，并维持音画在时间与语义上的一致。例如替换发声物体时，物体外观与叫声要一起更换，而背景与其他声音不能被顺带抹掉。

这类任务的难点首先来自监督数据的稀缺。高质量成对音视频编辑数据获取成本很高，既有集合规模有限，且多集中于人物外貌与语音，对动物、物件、车辆与自然声等常见发声体的覆盖不足。这导致模型容易偏向处理人声，而对非人声的增删替换能力较弱。其次，视听两路需要协同，单独改好画面或单独改好声音都不等于联合改好，任何一路的残留都会破坏整体可信度。

为看清协同失败的具体形态，可以对照原图中鸭子删除的示例进行理解。该示例左右并置输入与输出，上方给出 2 帧画面，下方给出两条声波，并用不同颜色标记区分视觉与听觉的成败，适合作为贯穿全文的问题起点。

[![原论文 Figure 3：Imbalanced visual and audio editability in MiniMax-H3.](https://arxiv.org/html/2611.41728v1/observation.png)](https://arxiv.org/html/2611.41728v1/observation.png)

*论文图 3：鸭子删除示例中画面已去除而声波未变的视听不平衡现象（原论文 Figure 3）。*

像素显示，输入为 2 帧站在岩石上的鸭子，输出为同一岩石空镜，画面上的鸭子已被干净去除，标注为视觉编辑成功。下方两条声波分别为输入与输出，均为条形波形且均在中段出现 3 个明显峰值，形态几乎未变，标注为听觉编辑失败。指令明确要求同时去除鸭子与其声音，但基座保留了原有叫声。原文指出这类现象具有普遍性，偶发的成功多与人声相关，与现有数据集以人物为中心的现象相互印证。

预训练文本到音视频模型已经编码了丰富的视听关联。以 MiniMax-H3 为例，其共享变换器允许不同噪声水平下的音视频令牌交互，这为数据高效的适配提供了起点。既然纯音频编辑对更容易大规模获取，能否只用音频监督补齐声音编辑能力，同时借用原有的视觉能力与跨模态先验实现协同，正是后文解耦设计要回答的问题。

### DAJA 以冻结主干加音频适配与两阶段规划实现解耦联合编辑

#### 冻结主干上的实质改动与信号规格

与最近的指令训练基线相比，DAJA 的改动集中在三处。第一，保留 MiniMax-H3 Ref2VA 的全部预训练参数并冻结，仅在 50 个 Omni 变换器块的查询、键、值与输出投影中，为源音频与目标音频分别引入一套 LoRA 适配器，秩为 64 ，缩放为 64 ，丢弃为 0 ，文本与视频令牌仍走冻结投影。第二，训练只监督目标音频流，纯音频与音视频样本以 8 : 2 混合采样，共同更新同一组音频参数。第三，推理前用两阶段规划把场景推理与提示词写作分开，而非直接沿用官方流程的上下文改写。

以 1 秒样本贯穿一次前向有助于看清数据走向。第一步，1 秒视频按 24 FPS 展开为 24 帧，经视频变分自编码器压缩为视频隐变量令牌，1 秒音频按 32 kHz 采样为 32,000 个采样点，经音频变分自编码器压缩为源音频令牌与加噪目标音频令牌。第二步，文本经 H3 编码器转为文本令牌与视觉语义令牌，与源视频、源音频、带噪目标视频与带噪目标音频打包为同一序列。第三步，打包序列穿过 50 个共享块，音频令牌在每个块激活各自的 LoRA 分支，文本与视频只用冻结分支，再经共享自注意力交互。第四步，模型同时预测视频流与音频流，但梯度只从音频流损失回传。原文未披露各阶段具体的张量维度与帧率变化倍数，此处仅保留模态与分支的汇合关系。

原图总览把上述三部分放在一张图中，左侧为适配结构，右上为混合监督，右下为解耦规划，箭头标明了训练对与提示词的流向。通读时可先沿左侧主路看令牌打包与块堆叠，再看右上数据构成，最后看右下规划链路，适合对照后文公式理解。

[![原论文 Figure 2：Overview of DAJA. (a) Audio-specific adaptation introduces separate source and target audio…](https://arxiv.org/html/2611.41728v1/method2.png)](https://arxiv.org/html/2611.41728v1/method2.png)

*论文图 2：冻结主干加源与目标音频分支与混合监督及两阶段规划的总览（原论文 Figure 2）。*

像素显示，顶部从左至右依次为 H3 提示词、源视频、源音频、生成视频与编辑音频，分别经 H3 编码器、视频变分自编码器与音频变分自编码器变为 5 组令牌。中间放大的共享块显示冻结的查询、键、值与输出投影旁挂有源音频与目标音频两组 LoRA ，下方标注保留跨模态交互。左下角给出视频与音频各自的噪声系数曲线，右上给出纯音频对增加引擎声与音视频对增加乌鸦叫声的示例，右下给出从源视听加指令经思考模型到写作模型再到 H3 提示词的纵向链路。

#### 流匹配加噪的计算目标与符号

生成侧的起点是流匹配加噪。前向需要把干净目标隐变量与高斯噪声按时间系数混合，得到不同噪声水平的输入，视频与音频使用各自的噪声表。记目标视频与音频隐变量为干净起点，噪声为标准高斯分布，时间系数控制混合比例，模型输入还包括源视频、源音频、文本条件与各自的时间步。

\[\mathbf{z}_{m}^{t}=t_{m}\mathbf{z}_{m}^{0}+(1-t_{m})\bm{\epsilon}_{m},\hskip 20.00003pt\bm{\epsilon}_{m}\sim\mathcal{N}(0,I),\]

该式的物理直觉是沿直线在数据与噪声之间插值，时间系数越大越靠近干净样本，越小越靠近纯噪声，模型随后学习从带噪点指向干净点的速度场。极端取值上，系数为 1 时输入即为干净隐变量，系数为 0 时输入即为纯噪声，分别对应去噪末端与起点。预测的速度场与真实方向的差距将驱动下游的音频流损失，视频流在训练时不产生梯度，但在推理时仍参与联合去噪以维持画面质量。

### 仅更新音频令牌的源与目标适配器在共享注意力中保留跨模态交互

#### 适配路由与共享注意力的计算

适配的关键是缩小参数更新的作用域。主干参数保持冻结，源音频适配器学习如何把原声轨作为编辑参考，目标音频适配器学习如何生成改写后的声音。每个打包令牌按角色路由，在每个块中仅源与目标音频令牌激活各自在查询、键、值与输出投影上的 LoRA ，文本、视觉与填充令牌只用冻结投影，输出投影的门控跟随查询令牌的角色。这种路由把直接改动限制在音频通路，同时让适配后的音频表征仍进入同一自注意力计算。

交互通过共享注意力实现。记音频与视频令牌索引集合为查询范围，全部令牌为键范围，权重为查询到键的注意力分布，数值为加权后的值向量之和。该计算的目标是让每一路在生成时都能看到另一路的上下文，而不改变视觉分支的参数。

\[\operatorname{Attn}_{i}=\sum_{j\in\mathcal{I}_{\mathrm{all}}}\alpha_{ij}\mathbf{V}_{j},\hskip 20.00003pti\in\mathcal{I}_{a}\cup\mathcal{I}_{v},\]

直觉上，注意力权重决定了跨模态上下文的混合比例，音频令牌可以依据画面内容决定何时出现犬吠或引擎声，视频令牌也能感知适配后的音频上下文以调整口型或动作。若权重退化为均匀分布，跨模态信息将被平均抹平，若过度集中于同模态，则协同将消失。原文的注意力热图显示，适配前后目标视频对源音频与目标音频的注意力质量几乎不变，目标音频对源视频与目标视频的注意力也保持稳定，说明该交互通道被完整保留，并支撑后续的联合生成。

#### 目标音频流损失的监督范围

学习信号只放在目标音频流上。记预测音频流与真实方向的平方误差为损失，期望取自采样的时间步与噪声，平均范围限定在原始非填充时长对应的隐变量元素上，源参考与填充部分不计入。该设计与保留视觉通路的目标一致。

\[\mathcal{L}_{\mathrm{audio}}=\mathbb{E}\left[\left\|\hat{\mathbf{u}}_{a}-(\mathbf{z}_{a}^{0}-\bm{\epsilon}_{a})\right\|_{2}^{2}\right],\]

该损失的统计直觉是让模型在各种噪声水平下都学会指向正确的声音变化，误差越小说明对增加、删除与替换的声学变换掌握越好。极端情况下，若预测与真实方向完全一致则损失为零，若预测恒为零则退化为信号能量本身。梯度只更新两组音频 LoRA ，主干冻结保证视觉通路不被音频目标牵引。对于成对音视频样本，视频令牌仅通过注意力提供视觉条件，不产生视频流损失，这与后文消融中加入视频损失反而下降的现象一致。

### 混合采样训练目标与两阶段规划推理的完整执行路径

#### 混合分布下的优化目标与数据构成

训练分布是两种数据源的混合。纯音频编辑对提供大规模多样的声音变换监督，少量成对音视频编辑对提供带视觉条件下的同一种监督，两者共同更新同一组音频参数。训练集约含 7,000 对纯音频与约 600 对音视频，覆盖增加、删除与替换，纯音频部分来自 MMEdit-TestSet 与 ESC-50 合成，音视频部分来自 VGGSound 与 JAVEdit 的生成与质检，以及 JAVEdit 与 InsAVE-80K 的现成样本。采样比为 8 : 2 ，视频为 576 × 320 ，音频为 32 kHz ，优化器为 AdamW ，学习率为 5×10-5 ，余弦衰减训练 10 个轮次，可训练参数共 321,126,400 个，每种音频角色各 160,563,200 个。

优化目标是在混合分布上最小化音频损失，主干参数始终冻结。记混合采样同时抽取两种样本，损失仍为目标音频流误差，待优化变量仅为两组音频适配器，视频不提供直接监督。

\[\min_{\phi}\;\mathbb{E}_{x\sim p_{\mathrm{mix}}}\left[\mathcal{L}_{\mathrm{audio}}(x;\theta_{0},\phi)\right],\]

该目标的直觉是把多样但无画面的音频监督与少量有画面的监督对齐到同一组参数，使适配器既见过足够多的声音事件，又见过视觉条件下的执行方式。极端上，若只用音视频小集合，音频变换的多样性不足，若只用纯音频，视觉条件下的协同会缺失。梯度不触及文本与视频投影，视觉能力因此得以保留，推理时仍用原始联合去噪同时生成视频与音频。

#### 解耦规划与联合去噪的执行

推理前的规划把多模态理解与提示词写作解耦。思考模型为 Qwen3-Omni-30B-A3B-Thinking ，以 2 FPS 读帧并直接读取视频内音频，输出视频内容、音频内容、视频改动、音频改动与不确定性 5 个字段，最终答案控制在约 150 个英文单词内。写作模型为 Qwen3-8B ，在文本侧把结构化分析转为 6 段式 H3 提示词，包括主体定义、概要、保留分析、细节描述、整体声景与非叙事音乐，遵循官方指南与示例。记思考映射与写作映射的串联为两阶段规划，输入为源视频、源音频与指令，输出为生成器可用的提示词。

\[\mathbf{p}=P_{\mathrm{think}}(v_{s},a_{s},c),\hskip 10.00002ptc_{\mathrm{H3}}=P_{\mathrm{write}}(\mathbf{p},\mathcal{G},\mathcal{E}).\]

该映射的直觉是让擅长视听感知的推理模型负责场景依赖判断，让擅长格式化的写作模型负责生成器兼容表达，避免单模型同时处理感知与格式时的顾此失彼。例如马匹移除时需连带调整人物姿态为地面行走，鸭子增加时需同步规划叫声与出现时机。若思考模型误判源内容或写作模型虚构镜头切分，提示词会出现幻觉，因此原文要求写作侧不得独立臆测源对话与镜头运动，不确定处以条件式保留表述处理。执行时以 50 步 MiniMaxH3Scheduler 去噪、种子 42 、无分类器无关引导运行，原文未披露延迟与吞吐。

### 180 个任务上保真与一致性领先但新增事件与部分音质仍有短板

#### 评测协议与公平性前提

评测在自建的 180 个任务上进行，增加、删除与替换各 60 个，源片段约 4 秒至 15 秒，主体为 1280 × 720 。对比基线包括 AvED 、AVI-Edit 、InstructAV2AV 、UniAVC 与 MiniMax-H3 ，其中 MiniMax-H3 用官方接口生成提示词，DAJA 用两阶段规划。文本到视听对齐统一用原始指令计算，视频对齐基于 VideoCLIP-XL 采样 8 帧，音频对齐基于 CLAP ，跨模态基于 ImageBind 与 PEAVS ，质量侧用 VBench 的成像质量与运动平滑，以及 Audiobox 的 PQ 与 PAM 。忠实编辑分数以 Qwen3-Omni 为评测者对视听分别打分，再取指令增益与一致性的调和平均，所有指标先按样本计算再平均。

下表为 6 种方法在全部测试集上的定量对比，列覆盖保真、同步与生成质量，箭头向上表示越高越好。为便于比较，精简表保留编辑保真三列、音画对齐与同步两列以及音质两列，适合先看保真三列再看一致性。

| Method | Editing fidelity and preservation AV-FES ↑ | Editing fidelity and preservation V-FES ↑ | Editing fidelity and preservation A-FES ↑ | Alignment and synchrony AV-A ↑ | Alignment and synchrony PEAVS ↑ | Generation quality PQ ↑ | Generation quality PAM ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AvED [29] | 0.328 | 0.410 | 0.245 | 21.08 | 3.27 | 5.913 | 0.506 |
| UniAVC [37] | 0.293 | 0.469 | 0.118 | 22.66 | 3.33 | 6.290 | 0.586 |
| MiniMax-H3 [33] | 0.429 | 0.790 | 0.067 | 23.12 | 3.80 | 6.162 | 0.653 |
| DAJA (Ours) | 0.653 | 0.840 | 0.465 | 25.41 | 3.88 | 6.283 | 0.660 |

精简表显示，DAJA 的 AV-FES 为 0.653 ，V-FES 为 0.840 ，A-FES 为 0.465 ，相对主干的 0.429 、0.790 与 0.067 提升明显，尤其是音频保真从接近失效提升到可用，说明音频适配补齐了短板而未损害画面。音画对齐 AV-A 为 25.41 ，同步 PEAVS 为 3.88 ，均为展示列中最高。但代价同样清晰，PQ 为 6.283 ，略低于 UniAVC 的 6.290 ，TA-A 为 25.65 ，低于 AvED 的 26.20 ，IQ 为 0.540 ，略低于主干的 0.545 ，因此不能宣称全列最优。神经代理与调和分数的结论还需结合人工听测与方差来理解。

为对照数字与实际观感，可以查看三列定性对比，分别为增加公鸡、去除海鸥与替换剃须刀为风扇。每列顶部给出指令，每行对应一种方法，画面下配有声波，适合观察目标出现与背景保留的完整度。

![原论文 Figure 5：Qualitative comparison results with existing state-of-the-art methods on joint audio-video…](/audio-research-portal/images/papers/2611.41728/figure-5-d7bbc072d0117cdf.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 5）

*论文图 5：增加、删除与替换三类任务上六种方法画面与声波的定性对比（原论文 Figure 5）。*

像素显示，增加列中 AvED 与 MiniMax-H3 及 DAJA 均出现了公鸡，但 DAJA 的声波在中后段隆起更集中，背景灌木保持连续。去除列中 UniAVC 、MiniMax-H3 与 DAJA 均去除了海鸥并保留栏杆与海面，而 AVI-Edit 出现明显重影与色彩溢出。替换列中 MiniMax-H3 与 DAJA 均生成白色风扇并保留木地板与电源线，AvED 仍为蓝色剃须刀状物体。总体上 DAJA 在 3 类操作中同时完成了视觉替换与声音增删，且无关背景变化较小，与保真分数的领先方向一致，但波形本身无法证明音色与同步精度，需结合对齐指标与试听判断。

#### 操作类型拆分与人工听测

下表按增加、删除与替换分别列出 60 个样本的拆分结果，行保留任务类型与方法，列保留保真、同步与音质代表项。精简表仅展示主干与完整方案及部分基线，便于定位哪类操作最难。

| Task | Method | Editing fidelity and preservation AV-FES ↑ | Editing fidelity and preservation V-FES ↑ | Editing fidelity and preservation A-FES ↑ | Alignment and synchrony PEAVS ↑ | Generation quality PQ ↑ | Generation quality PAM ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Addition | MiniMax-H3 [33] | 0.403 | 0.731 | 0.075 | 3.43 | 6.385 | 0.640 |
| Addition | DAJA (Ours) | 0.489 | 0.746 | 0.231 | 3.82 | 6.131 | 0.686 |
| Removal | MiniMax-H3 [33] | 0.443 | 0.815 | 0.071 | 4.03 | 5.989 | 0.576 |
| Removal | DAJA (Ours) | 0.734 | 0.903 | 0.565 | 3.93 | 6.091 | 0.539 |
| Replacement | MiniMax-H3 [33] | 0.441 | 0.825 | 0.056 | 3.93 | 6.113 | 0.741 |
| Replacement | DAJA (Ours) | 0.735 | 0.870 | 0.600 | 3.89 | 6.628 | 0.754 |

拆分显示，DAJA 在 3 类上的 AV-FES 与 A-FES 均为展示行中最高，但绝对值差异明显，增加的 A-FES 仅 0.231 ，远低于删除的 0.565 与替换的 0.600 ，说明引入全新发声体仍最难。删除的 PEAVS 为 3.93 ，低于主干的 4.03 ，替换的 TA-A 为 33.06 ，低于 AvED 的 34.52 ，再次表明并非每列最优。人工听测采用 20 名参与者与 15 个样本，每维度 300 票，DAJA 获视觉 50.7% 与听觉 69.3% ，听觉领先更大，双向自助重采样 100,000 次的 95% 区间分别为 36.3% 至 65.0% 与 59.0% 至 79.3% ，区间较宽提示样本规模有限，结论依赖该自建测试集与神经代理的配套。

### 数据配比、适配位置、视频监督与规划方式决定联合编辑成败

#### 混合比例与视频监督的取舍

下表集中展示数据配比、适配范围与视频损失 3 组消融，行保留代表性配置，列保留保真、同步与音质。为控制篇幅，精简表省略了部分中间变体，省略行的细节见原文完整 Table 2 (本精简表未列出)，适合一次看清三处取舍。

| Setting | AV-FES ↑ | V-FES ↑ | A-FES ↑ | AV-A ↑ | PEAVS ↑ | PQ ↑ | PAM ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AV-only | 0.602 | 0.780 | 0.423 | 25.26 | 3.91 | 6.194 | 0.655 |
| Audio-only | 0.622 | 0.776 | 0.468 | 23.88 | 3.49 | 6.288 | 0.658 |
| Audio:AV =9:1 | 0.646 | 0.828 | 0.463 | 25.38 | 3.86 | 6.283 | 0.662 |
| Audio:AV =8:2 (Ours) | 0.653 | 0.840 | 0.465 | 25.41 | 3.88 | 6.283 | 0.660 |
| All tokens, Q/K/V/O | 0.536 | 0.657 | 0.414 | 24.87 | 3.55 | 6.204 | 0.641 |
| Src+Tgt audio, Q/K/V/O (Ours) | 0.653 | 0.840 | 0.465 | 25.41 | 3.88 | 6.283 | 0.660 |
| λv=0.1 | 0.595 | 0.726 | 0.463 | 24.03 | 3.57 | 6.279 | 0.658 |
| 𝝀𝒗=𝟎 (Ours) | 0.653 | 0.840 | 0.465 | 25.41 | 3.88 | 6.283 | 0.660 |

数据侧，纯音视频小集合训练的 AV-FES 为 0.602 ，纯音频为 0.622 ，9 : 1 为 0.646 ，8 : 2 为 0.653 ，随音频多样性与视觉条件互补而提升，但纯音频的 AV-A 为 23.88 ，明显低于混合的 25.41 ，定性上出现狗吠而嘴部不动，说明无画面条件会损害一致性。适配位置上，全令牌更新的 AV-FES 仅 0.536 ，V-FES 跌至 0.657 ，定性出现多余人手与体型失真，而仅动音频的 0.653 保持最高，表明视觉通路不宜直接扰动。视频损失上，加入权重 0.1 后 AV-FES 从 0.653 跌至 0.595 ，PEAVS 从 3.88 跌至 3.57 ，画面出现仅剩狗腿的破碎，支持只监督音频流的选择。

#### 规划与适配的分离贡献与定性形态

下表进一步分离规划与适配的各自贡献，行对比官方接口与两阶段规划在原始与适配主干上的组合，列同样保留保真与同步。该对比直接回答规划增益与适配增益各占多少。

| Setting | AV-FES ↑ | V-FES ↑ | A-FES ↑ | AV-A ↑ | PEAVS ↑ | PQ ↑ | PAM ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| API + H3-Base | 0.429 | 0.790 | 0.067 | 23.12 | 3.80 | 6.162 | 0.653 |
| API + H3-adapted | 0.505 | 0.817 | 0.192 | 23.89 | 3.81 | 6.189 | 0.653 |
| Two-stage + H3-Base | 0.434 | 0.796 | 0.071 | 23.22 | 3.83 | 6.167 | 0.655 |
| Two-stage + H3-adapted (DAJA) | 0.653 | 0.840 | 0.465 | 25.41 | 3.88 | 6.283 | 0.660 |

在原始主干上换用两阶段规划，AV-FES 从 0.429 微升至 0.434 ，A-FES 从 0.067 微升至 0.071 ，说明仅靠更好的提示词无法让基座执行声音删除。在同一两阶段规划下，适配后 AV-FES 从 0.434 跃升至 0.653 ，A-FES 从 0.071 跃升至 0.465 ，V-FES 从 0.796 升至 0.840 ，表明执行能力来自音频适配。适配后沿用官方提示词仅得 0.505 ，换用两阶段后达 0.653 ，两者互补。单阶段思考与单阶段写作的数值见原文完整 Table 2 (本精简表未列出)，其中写作单阶段因看不到源视听而大幅落后。

为直观理解适配失败的形态，可对照增加吠犬的多米诺示例进行观察。该示例标题明确，五行分别为输入与 4 种变体，每行配有 4 帧画面与一条声波，适合比较狗的形态完整度与吠声时机的对应关系。

[![原论文 Figure 6：Qualitative ablation results of audio-visual adaptation.](https://arxiv.org/html/2611.41728v1/ablation1.png)](https://arxiv.org/html/2611.41728v1/ablation1.png)

*论文图 6：多米诺场景中增加吠犬的四种适配变体与完整方案的消融对比（原论文 Figure 6）。*

像素显示，输入为五枚多米诺与微弱碰撞声。纯音频训练行出现大狗头但声波峰值偏右且与张嘴动作错位。全令牌更新行出现小狗与多余人手，声波在左侧即隆起。视频损失 0.1 行仅见狗腿，画面破碎而声波密集。DAJA 行狗头位于多米诺后方，声波仅在右侧出现三次清晰吠声，与倒牌节奏对应较好，无关桌面与牌面保持稳定，与表格中一致性与保真领先的方向相符。

### 假设边界、复现核对与工程选型建议

当前结论成立的前提较为集中。训练仅用约 600 对音视频加约 7,000 对纯音频，评测为自建 180 个任务，缺乏公开大规模基准，跨场景泛化尚未验证。忠实分数依赖 Qwen3-Omni 评测者的 1 至 5 分打分，同步与质量多为神经代理，如 PAM 、PQ 与 PEAVS ，与人工听测并不等价。人工部分仅 20 人与 15 例，置信区间跨度超过 20 个百分点。推理只报告 50 步与种子 42 ，未披露延迟、吞吐与显存，流式与长视频能力也未评测。

复现核对上，作者资源当前可用，代码仓库已公开并配完整说明，覆盖安装、推理与微调。主干为 MiniMax-H3 Ref2VA 并冻结，适配器为两组音频 LoRA ，训练 10 个轮次，采样比 8 : 2 ，推理 50 步无分类器无关引导。数据部分依赖合成与现成集合的混合，目标视频由 Seedance 2.5 生成并质检，指令由 GPT-6 Astra 拟定，权重与数据的获取方式以仓库实际文件为准，系统尚需按说明准备主干权重才能直接运行。

选型上，若成对数据稀缺，可优先复用冻结视觉能力并以纯音频为主混合少量音视频，采样比可从 8 : 2 起步，保持只监督目标音频流，避免引入视频损失与全令牌更新。场景依赖复杂时建议启用两阶段规划，先由多模态模型厘清实体与声音的增删保留，再由文本模型按 6 段式组织提示词。新增发声体应预留更低的音频保真预期，并以试听与同步检查补足波形与分数的不足。

附录给出从思考分析到写作提示词再到生成视听的完整链路示例，包括增加马蹄声与鸭叫、去除人物语音与闹钟铃声、替换牛羊叫声等，适合对照现象与基线理解行为边界，但原文未提供可交互试听页，阅读时不宜脑补具体音色，仍以自建评测与人工投票的相对排序为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练视频为 576 × 320 分辨率、24 FPS、每段 124 帧，音频重采样至 32 kHz；评测源片段约 4 秒至 15 秒、主体为 1280 × 720；推理采用 50 步去噪，原文未披露延迟与 RTF
- **训练与评测数据**：训练约含 7,000 对纯音频编辑对与约 600 对音视频编辑对，覆盖增加、删除与替换；纯音频来自 MMEdit-TestSet 与 ESC-50 合成，音视频来自 VGGSound、JAVEdit、InsAVE-80K 与 Seedance 2.5 生成并质检；评测为自建 180 个任务，每类 60 个
- **算力与训练耗时**：原文未披露 GPU 型号与数量、训练耗时与显存占用；仅说明训练 10 个轮次，推理以种子 42 运行
- **核心超参数与配置**：主干 MiniMax-H3 Ref2VA 冻结，50 个块的 Q / K / V / O 引入源与目标音频 LoRA，秩 64、缩放 64、丢弃 0；优化器为 AdamW，学习率为 5×10-5，余弦衰减；音频与音视频采样比为 8 : 2
- **推理速度与部署开销**：推理采用 50 步 MiniMaxH3Scheduler 去噪且无分类器无关引导；原文未披露 RTF、TTFA、吞吐与显存占用
- **开源产物与协议状态**：作者资源当前可用，代码仓库已公开并配完整说明，覆盖安装、推理与微调；主干权重与数据的获取方式以仓库实际文件为准
- **附录与补充材料要点**：附录给出实现细节、数据构建流程、忠实编辑分数定义、对齐与质量指标实现、按编辑类型的拆分、规划器与主干的交叉对比及多轮定性示例与完整规划提示

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.41728v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结MiniMax-H3主干并仅对源与目标音频令牌施加50块Q/K/V/O低秩适配，以目标音频流为唯一监督保留共享注意力。

- 核心优势：在180任务自建集上AV-FES达0.653大幅超越MiniMax-H3的0.429，音频A-FES从0.067提升至0.465且视频V-FES未受损。

- 主要短板：评测完全依赖自建180例4至15秒短片段且部分目标经Seedance合成指令经GPT构造，无公开基准与跨主干验证。

- 主要短板：仅以PAM等神经代理指标与偏好投票支撑听感结论，未采用MOS/CMOS规范主观听测且IQ与TA-A并未领先。

- 主要短板：以离线方式生成完整片段并保留50步联合去噪，未披露任何延迟吞吐显存与硬件实测，不具备部署证据。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
