---
title: "ControlFoley: Unified and Controllable Video-to-Audio Generation with Cross-Modal Conflict Handling"
date: 2026-12-15
draft: false
description: "针对文本控制弱与参考音频音色时序纠缠，ControlFoley 以联合视觉编码、音色聚焦解耦与统一表征对齐实现三种可控生成，并在新基准与多任务评测中验证同步与可控收益及其代价。"
tags: ["基准测试", "扩散模型", "多模态学习", "视频到声音生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "跨模态冲突下如何实现可控视频生成音频"
paper_digest_original_title: "ControlFoley: Unified and Controllable Video-to-Audio Generation with Cross-Modal Conflict Handling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835337"
paper_digest_workbench_source_sha256: "1a28016ea64a987b9af2b18a88c8cc23a6d6e2be9f0612463d9f701fe8cf944c"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835337"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.15086v3.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "视频到声音生成"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对文本控制弱与参考音频音色时序纠缠，ControlFoley 以联合视觉编码、音色聚焦解耦与统一表征对齐实现三种可控生成，并在新基准与多任务评测中验证同步与可控收益及其代价。"
paper_digest_reader_sections: [{"heading":"视觉主导与音色时序纠缠为何制约可控生成","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一多模态框架如何组织三路输入与两类条件","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"联合视觉编码与音色聚焦如何解耦冲突与时序干扰","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"随机丢弃与统一表征对齐如何实现模态鲁棒训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三类任务与工业系统对比揭示何种可控性收益与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"联合编码与双路音色及表征对齐各自隔离何种因素","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"简单标注与音色感知难度带来哪些复现边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jianxuan Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xinyue Guo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhi Cheng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kai Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Lipan Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jinjie Hu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Qiang Ji"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yihua Cao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Mengmei Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Meng Meng"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"04406b31a403d0001da54c1ef56a34e5c149a585e61520e99803526944e80305","url":"/audio-research-portal/client/papers/2026-12-15/conference-e7c35eaf75f862ce1524b98c/citation.bib"},"citation.json":{"sha256":"ecb62030cdcfe431b5e2d7f6cf8354e84c80ab2607cd50ab793863f32b656ee0","url":"/audio-research-portal/client/papers/2026-12-15/conference-e7c35eaf75f862ce1524b98c/citation.json"},"citation.ris":{"sha256":"5fb80059b3dae54e4dce21e55b09d9d65c78568c3bbd7521e22df79305acfa91","url":"/audio-research-portal/client/papers/2026-12-15/conference-e7c35eaf75f862ce1524b98c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d1a800f6ef2e64e821813c67ed59642b4d077b7b13a750466d0065285e110762","url":"/audio-research-portal/client/papers/2026-12-15/conference-e7c35eaf75f862ce1524b98c/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835337"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835337"
paper_digest_conference_doi: "10.1145/3767308.3835337"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835337"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.15086v3.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "28ba07f82a1bebf596ae8830615966bb84207b1878deb2318620f744a9e6ecc2"
paper_digest_api_reader_plan_sha256: "15f636b005bc5bbfc7dc192b69f0d21bd9928418fc8e19f060af4060cf0da52b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "06e3dfb5cb1a8ff3abcccf8049930625e48ab70de7b2278b7843603cadca513a"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0a2feb4e077a49bb882c80a6b5ce7d80abbba858146243d14a2f93c7105be289"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5652fd0fb4816e6ccdd7755e08134adb56c44772fa3bf18762747fb8858c7270"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2c68a608595b23f17a35a623707b7e74792403b6c35a3359c4f9e4311113ea36"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 跨模态冲突下如何实现可控视频生成音频

> 英文题目：*ControlFoley: Unified and Controllable Video-to-Audio Generation with Cross-Modal Conflict Handling*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835337`
> DOI：`10.1145/3767308.3835337`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835337) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.15086v3.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 8.0/10 | 可复现 6.0/10 | 工程/实践 7.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Jianxuan Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Xinyue Guo：机构信息未能从会议 PDF 纯文本可靠映射
- Zhi Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Lipan Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Jinjie Hu：机构信息未能从会议 PDF 纯文本可靠映射
- Qiang Ji：机构信息未能从会议 PDF 纯文本可靠映射
- Yihua Cao：机构信息未能从会议 PDF 纯文本可靠映射
- Mengmei Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Meng Meng：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 视频到声音生成以无声视频、可选文本与可选参考音频为输入，输出与画面时间同步的声音。文本引导视频到音频要求图文一致时互补，文本控制视频到音频要求图文冲突时文本主导，音频控制视频到音频要求参考音频定音色而视频定时间。现有瓶颈有二，一是视觉主导，冲突下文本在融合中被显著视觉线索覆盖，二是参考音频同时携带期望音色与冗余原生时间结构，干扰视频决定的时间结构，加之缺乏量化文本可控性的基准。

**核心思路与方法架构：** 与通用融合基线 AudioX 的多模态自适应融合不同，ControlFoley 保留多模态扩散变换器骨干，增量集中在条件编码与训练目标。视频同时送入保留视觉语言对齐的 CLIP 视觉编码器与捕捉音画时序对应的空时音频视觉编码器 CAV-MAE-ST，两路互补构成联合视觉表示。文本经文本编码器得到语义表示，参考音频经预训练 CLAP 编码器进入多模态块但抑制时间建模，另取 2 秒至 4 秒片段经音色编码器得到全局音色条件。音频隐变量与上述条件在 18 个多模态 DiT 块与 36 个单模态 DiT 块中联合注意力交互，解码生成 44.1 kHz 音频，训练用统一表征对齐约束中间层向聚合条件靠拢，推理用 25 步采样与 4.5 倍无分类器引导。

**关键实验与核心代价：** 在 VGGSound-Test 上，ControlFoley 的图像绑定分数（ImageBind Score，IB ↑）0.32 高于工业基线 Kling-Foley 的 0.30，语言音频对比分数（Contrastive Language-Audio Pretraining Score，CLAP ↑）0.36 高于 0.31，时间偏移（DeSync ↓）0.42 低于 0.47，Inception 分数（Inception Score，IS ↑）22.08 高于 15.05，KL 散度（Kullback-Leibler divergence，KL ↓）1.43 低于 1.84。在 Kling-Audio-Eval 上，ControlFoley 的 KL 2.07 高于 Kling-Foley 的 1.42，更差。在 MovieGen-Audio-Bench 上，ControlFoley 的 KL 2.38 高于 Kling-Foley 的 2.21，更差。在 AC-VAS 同类子集上，ControlFoley 的 DeSync 0.31 低于 AudioX 的 1.29。人工平均意见分（Mean Opinion Score，MOS ↑）上 TV2A 质量分 3.99 高于 Hunyuan 的 3.71，主客观方向一致。代价是去除表征对齐后 IS 22.47 高于完整模型的 22.08，但语义 IB 0.30 低于 0.32。

**适用边界与深读导览：** 结论成立前提是 VGGSound 分布内与较简单的名词加动词式标注，复杂创意表达与长尾音色尚未覆盖，AC-V2A 音色相似主观分最高仅 2.96，绝对值仍低，代码库附演示可对照频谱与试听。值得深查的是联合编码在无冲突时略降视觉一致性换取冲突鲁棒性是否稳定，去时间化分支对时序能力的剥离是否彻底，以及对齐放在第 8 个单模态块的取舍依据。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/xiaomi-research/controlfoley> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://github.com/xiaomi-research/controlfoley> — 链接可访问（HTTP 200）；许可证：Apache-2.0

- 数据相关资源：<https://github.com/xiaomi-research/controlfoley> — 链接可访问（HTTP 200）；许可证：Apache-2.0

- 演示资源：<https://github.com/xiaomi-research/controlfoley> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视觉主导与音色时序纠缠为何制约可控生成

视频生成音频的输入是无声视频序列，输出是与画面在时间上对齐的波形。论文区分 3 种可控形态，文本视频生成音频要求文本与视频语义一致并共同约束生成，文本控制视频生成音频要求文本在与视频冲突时仍主导语义，音频控制视频生成音频要求参考音频提供音色风格而视频决定时序结构。三者共享同步需求，但在控制信号的主次关系上完全不同，这决定了评测必须分别考察语义对齐、时间同步与音色保持。

文本控制的难点在于视觉主导现象。当文本描述与画面内容一致时，文本只起补充细节作用，模型依赖视觉也能得到合理分数。当两者冲突时，例如画面是弹钢琴而文本要求打字机键盘声，理想模型应降低与视频的相似度并提高与文本的相似度。原文用 ImageBind 分数衡量生成音频与视频的相似度，用 CLAP 分数衡量生成音频与文本的相似度，冲突增大时前者应下降而后者应保持较高。若前者下降缓慢或后者明显下滑，则说明文本未能有效覆盖视觉线索。

音频控制的难点在于参考音频同时携带期望的音色与多余的原生时序。若直接将参考音频的时序动力学带入生成，就会在多事件场景中引入干扰，例如把参考敲击的节奏强加到当前视频的动作节拍上。早期类比生成依赖起音对齐，在复杂动作或模糊时间线索下不稳定。低帧率视觉特征会进一步恶化同步，而通用融合模块把文本、视频与参考音频同等混合，缺乏显式解耦，因而难以实现精确且不受干扰的风格控制。

评测空白加剧了上述问题。已有训练与评测多假设视频文本语义对齐，模型即使忽略文本也能靠视觉获得不错结果，无法量化文本可控性。为此论文构建 VGGSound-TVC 基准，包含 25,005 个视频文本对，由 5,001 个视频各配 5 种文本变体构成，冲突等级为 L0 无冲突、L1 主体替换、L1 动作替换、L2 中度语义错位、L3 强冲突。5 名标注者在 100 个源视频上给出 2,500 次评分，意图冲突等级与人工判断一致率为 94.6%，两两一致率为 90.2%，自然度为 4.94/5，为分级比较提供了前提。

### 统一多模态框架如何组织三路输入与两类条件

为建立 3 路输入如何汇入同一生成流程的位置感，先看总体框图左侧三行条件组合与右侧输出目标的对应关系，再看右侧雷达图覆盖的语义对齐、同步与质量维度，这有助于理解后文为何同时需要全局语义条件与帧对齐同步条件。

[![原论文 Figure 1：Left: Overview of the ControlFoley framework with three multimodal conditioning modes for…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/05a1b2d06851/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/05a1b2d06851/figure-1.png)

*论文图 1：统一可控框架三种条件模式与雷达图对比示意，左侧为输入组合与输出目标，右侧为多维度性能包络（原论文 Figure 1）。*

左侧自上而下为文本视频生成音频、文本控制视频生成音频与音频控制视频生成音频，示例分别为滑板文本加滑板视频、演奏二胡文本加吉他视频、鼓点参考音频加网球视频，中间经由统一框架输出波形，右侧分别标注与视频文本语义一致、与文本语义一致、与参考音频音色一致。右侧雷达图图例含 AudioX、MMAudio、HunyuanVideo-Foley、ThinkSound、CondFoleyGen 与 ControlFoley，其中橙色代表本方法的包络在多数轴上最靠外，说明其在多任务维度上整体占优而非单点取胜。

主干基于多模态扩散变换器，前段为 \(N_{1}\) 个多模态变换器块，后段为 \(N_{2}\) 个单模态变换器块，原文取值为 18 个多模态块与 36 个单模态块。视频经联合视觉编码器与同步特征提取器分别得到语义与同步线索，文本经文本编码器得到语义线索，参考音频经音频编码器与音色提取器得到风格线索。全局条件 \(z_{cond}\) 承载视觉语义、文本语义与音色，帧对齐条件 \(z_{frame}\) 承载同步，分别以自适应层归一化与门控方式注入网络，最终经变分自编码器解码器与声码器输出 44.1 kHz 波形。

训练时间方向与反向采样方向需要区分。训练时真值音频经变分自编码器编码得到隐变量，再加噪得到预测流与目标流，以均方误差约束两者接近，同时以表征对齐损失约束中间隐状态。推理时没有真值音频，流程从噪声出发，经 25 步迭代去噪得到隐变量，再解码为波形。随机丢弃与可学习空标记保证任意模态缺失时仍可运行，这不是检索已有片段，而是融合多路特征后逐步生成全新波形。

### 联合视觉编码与音色聚焦如何解耦冲突与时序干扰

为看清冻结与可训练的边界，先看架构图中顶部 4 路输入经由编码器、投影与多模态块的纵向数据流，再注意雪花代表冻结参数而火焰代表可训练投影与变换器块，这决定了梯度只更新融合与生成部分而不改动已预训练的语义编码器。

[![原论文 Figure 2：Overview of the ControlFoley model architecture.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/05a1b2d06851/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/05a1b2d06851/figure-2.png)

*论文图 2：多模态变换器总体架构，展示冻结编码器、可训练投影、全局条件与帧对齐条件的汇入路径（原论文 Figure 2）。*

顶部自左向右为视频、文本、参考音频与真值音频，视频同时进入音色提取器、同步提取器与联合视觉编码器中的 CAV-MAE-ST 与 CLIP 分支，真值音频仅在训练时经变分自编码器编码并与噪声混合。中间粉色、黄蓝色与灰色立方体分别代表视觉、文本、参考音频与音频隐变量的序列特征，下方多模态变换器块数量为 \(N_{1}\)，单模态块数量为 \(N_{2}\)，底部左侧多模态表征与隐状态之间以表征对齐损失连接，底部右侧以均方误差连接目标流与预测流。

以 1 秒输入为例走完张量变换有助于理解术语作用。视频按 4 fps 采样得到 4 帧，每帧裁剪为 224×224×3，经空域分块得到 14×14×768 的视觉标记序列。音频先转为 128 个梅尔频带的滤波器组特征，帧移为 10 ms，每帧视频对应中心时刻约 2 秒即 208 个时间帧的频谱段，再切分为 13×8×768 的音频标记。两路标记各随机掩码 75% 后分别经单模态编码器，再经联合编码器与解码器做重建与对比学习。联合视觉输出为 \(z^{joint}_{v} = Proj(z^{CLIP}_{v}) + Proj(z^{CAV}_{v})\)，其中 \(z^{CLIP}_{v}\) 为视觉语言对齐特征，类型为全局语义向量，\(z^{CAV}_{v}\) 为视听对齐特征，类型为时空敏感向量，两者经各自投影后相加，结果去向为多模态块的视觉分支与全局条件。

音色聚焦包含两条互补通路。标记级通路将参考音频经预训练 CLAP 编码后投影到共享空间，但去掉位置编码并把卷积多层感知机简化为普通多层感知机、把时序卷积换为线性投影，使网络难以分辨序列先后，从而抑制时序建模。全局通路从参考音频随机截取 2–4 秒片段，经音色编码器得到 \(c_{timbre} = Proj(E_{timbre}(a_{r}))\)，其中 \(a_{r}\) 为参考波形，类型为时域信号，\(E_{timbre}\) 为冻结的风格编码器，投影结果与视觉文本条件相加形成全局条件。这种设计保留判别性音色而丢弃冗余时序，避免把参考节奏强加给当前视频动作。

### 随机丢弃与统一表征对齐如何实现模态鲁棒训练

模态鲁棒训练首先解决任意模态缺失时的稳定性。训练时视觉、文本与参考音频以 10% 概率被随机掩码，缺失模态的特征以可学习空标记代替。这迫使模型不依赖单一模态，属于融合层面的正则化而非按样本检索替代。表征对齐进一步把生成侧中间音频表示 \(h_{audio}\) 经可学习多层感知机投影后，与由可用全局视觉、文本与音色聚合而成的 \(z_{cond}\) 做余弦方向对齐，缺失模态自然不参与聚合，避免了为每种组合单独设计对齐分支。

CAV-MAE-ST 的训练数据为 VGGSound 全量训练划分，包含 180K 个 10 秒视频片段共 309 类，每片段视听语义一致。单模态与多模态编解码器均采用视觉变换器结构，对比损失权重为 0.01，重建损失权重为 1，学习率为 1e-4，批大小为 160，在总算力为 176 TFLOPS 的设备上训练至收敛约需 150 轮。该阶段只学习视听对应，不涉及文本控制与音色解耦，为后段生成提供时间敏感且与文本弱耦合的视觉分支。

ControlFoley 主训练的音频视觉文本与音频文本按 1:1 构成，前者为上述 VGGSound 训练集重复至 5 倍规模，后者含 AudioCaps、WavCaps 与 Clotho 共 900K 片段。参考音频在训练时以真值目标音频充当，完整音频经 CLAP 得到无时间维度的条件特征，另随机截取 2–4 秒片段经风格编码器得到全局音色。主干训练 300,000 次迭代，同样在 176 TFLOPS 设备上进行，表征对齐取第 8 个单模态块的隐状态，意在浅层保留细节的同时注入高级语义。

VGGSound-TVC 的构造强调时序结构不变。L0 为简化后的主体加动作标准标签，L1 主体替换保持动作而换发声主体并更新动词搭配，L1 动作替换保持主体而换动作但保持连续、节奏或瞬态属性，L2 换为不同语义类但保持声学节奏兼容，L3 在保持类别分布下随机替换。所有改写由多模态大模型生成并经规则过滤与归一化，要求形如名词加动词进行时或动名词短语，且节奏、时长与事件密度与视频一致，使冲突强度递增时仍可公平比较文本可控性。

### 三类任务与工业系统对比揭示何种可控性收益与代价

#### 评测协议与公平性前提

评测覆盖分布内外场景。文本视频生成音频采用 VGGSound-Test 作为同分布集，Kling-Audio-Eval 以细粒度标注与丰富类别提供异分布检验，MovieGen-Audio-Bench 以多场景影视内容检验泛化。音频控制评测先用 Greatest Hits 的 977 个视频中选出 194 个无声输入视频各配 3 条异视频条件音轨，构成 582 对片段，每段时长为 2 秒，覆盖 17 种材质与 2 种动作类型，再按动作是否相同划分材质冲突与材质加动作冲突。客观指标方向为 ImageBind 分数 ↑、CLAP 分数 ↑、DeSync ↓、感知分数 ↑、分布散度 ↓，主观平均意见分 ↑。所有基线直接采用官方发布的最优预训练权重并在相同硬件下推理，ThinkSound 不含思维链指令版本，HunyuanVideo-Foley 取超大版本，AudioX 取融合变换器版本。

为理解多事件评测的类别结构，先看声学族划分与配对数量，再看同类、近类与远类三子集如何共享目标视频以支持跨子集直接比较。

| Subset | Pairing Strategy | #Target Classes | #Targets per Class | #References per Target | Total Pairs |
| --- | --- | --- | --- | --- | --- |
| Reference belongs to the same class |  |  |  |  |  |
| same-class |  | 8 | 10 | 3 | 8 × 10 × 3 = 240 |
| as target (no overlap) |  |  |  |  |  |
| References sampled from near-neighbor |  |  |  |  |  |
| cross-near | classes within the same acoustic family | 8 | 10 | 3 | 8 × 10 × 3 = 240 |
| (different class) |  |  |  |  |  |
| References sampled from far classes |  |  |  |  |  |
| cross-far |  | 8 | 10 | 3 | 8 × 10 × 3 = 240 |
| of different acoustic families |  |  |  |  |  |

该表按子集列出配对策略、目标类别数、每类目标数、每目标参考数与总对数。同类子集参考与目标同类但无重叠，近类子集参考来自同声学族内不同类，远类子集参考来自不同声学族。三子集均为 8 个目标类别，每类 10 个目标，每个目标配 3 条参考，以 8 × 10 × 3 = 240 得到每子集 240 对，共 720 对。 vocal 与动物组含婴儿、咳嗽、喷嚏与狗叫，冲击组含鼓与锤击，爆炸组含焰火与枪声，三子集共享同一组 80 个目标视频，因此跨子集差异可归因于参考距离而非目标难度。

#### 与工业系统的客观定量对比

下表对比工业系统 Kling-Foley 与本方法在三个文本视频生成音频基准上的代表性指标，其中 CLAP 基于 MS-CLAP 模型，感知分数基于 PANNs，分布散度基于 PaSST 特征，加粗代表两者中较优者。

| Dataset | Method | Semantic alignment IB ↑ | Semantic alignment CLAP ↑ | Temporal sync Desync ↓ | Audio quality IS ↑ | Distribution matching KL ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| VGGSound | Kling-Foley | 0.30 | 0.31 | 0.47 | 15.05 | 1.84 |
| Test | ControlFoley (ours) | 0.32 | 0.36 | 0.42 | 22.08 | 1.43 |
| Kling | Kling-Foley | 0.22 | 0.37 | 0.61 | 6.86 | 1.42 |
| Audio-Eval | ControlFoley (ours) | 0.28 | 0.38 | 0.52 | 9.09 | 2.07 |
| MovieGen | Kling-Foley | 0.23 | 0.45 | 0.77 | 7.64 | 2.21 |
| Audio-Bench | ControlFoley (ours) | 0.27 | 0.46 | 0.69 | 8.50 | 2.38 |

逐组比较可见本方法在语义对齐、同步与质量上全面占优。VGGSound-Test 上 Kling-Foley 的 ImageBind 分数为 0.30、CLAP 分数为 0.31、DeSync 为 0.47、感知分数为 15.05、分布散度为 1.84，对应本方法为 0.32、0.36、0.42、22.08、1.43。Kling-Audio-Eval 上对应为 0.22、0.37、0.61、6.86、1.42 对比 0.28、0.38、0.52、9.09、2.07。MovieGen-Audio-Bench 上为 0.23、0.45、0.77、7.64、2.21 对比 0.27、0.46、0.69、8.50、2.38。例外出现在分布散度上，Kling-Audio-Eval 与 MovieGen-Audio-Bench 的该项仍是 Kling-Foley 更低，分别为 1.42 对比 2.07 与 2.21 对比 2.38，说明大规模数据驱动在分布拟合上有优势，但关键的可控对齐与同步仍由显式控制建模胜出。

为直观理解同步与高频细节差异，先看邦戈鼓与网球两列频谱中击打与脚步声的位置标注，再对照各行同步与高频细节的对错标记，这比单看平均分更能暴露漏检与错误音频。

[![原论文 Figure 5：Spectrogram comparison on the TV2A task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/05a1b2d06851/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/05a1b2d06851/figure-5.png)

*论文图 5：文本视频生成音频频谱对比，左侧邦戈鼓密集高频，右侧网球击球与脚步声多事件（原论文 Figure 5）。*

左侧演奏邦戈鼓的真值频谱呈现密集高频条纹，右侧网球真值标注了击球与脚步声的离散竖纹。本方法两列均标为同步与高频细节正确，击球与脚步声位置与真值对齐且高频能量保留完整。Hunyuan-Foley 在左侧判为两项错误，在右侧击球对齐但中间判为错误音频。AudioX 与 ThinkSound 在右侧出现漏检，MMAudio 在右侧判为错误音频。左侧 ThinkSound 与 MMAudio 虽同步正确但高频细节错误，说明时间位置正确不等于频谱细节充分，这是平均指标容易掩盖的失效模式。

为理解冲突递增时的模态权衡，先看横轴 L0、L1 动作、L1 主体与 L2 上的两条曲线斜率与相对位置，再看文本对齐是否始终保持领先而视觉一致性是否主动下降。

[![原论文 Figure 9：Comparison with Kling-Foley under increasing levels of video-text conflict (TC-V2A).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/05a1b2d06851/figure-8.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/05a1b2d06851/figure-8.png)

*论文图 8：与工业系统在文本视觉冲突递增下的视觉一致性与文本对齐变化趋势对比（原论文 Figure 9）。*

子图 (a) 为 ImageBind 分数，橙色菱形代表 ControlFoley，紫色圆点代表 Kling-Foley。橙色曲线在 L0 处起点最高，随冲突增大下降最陡，在 L2 处降至最低，紫色曲线起点较低且全程平坦。子图 (b) 为 CLAP 分数，橙色曲线在 L0、L1 动作、L1 主体与 L2 各条件下均高于紫色曲线，两者都随冲突增大而下滑，但在 L2 处紫色下滑更剧烈。这一组合表明本方法在无冲突时保持双高，在冲突时主动放弃视觉一致性以换取文本对齐，而工业系统更倾向于保持视觉稳定。

#### 人工听测与神经代理的一致性

下表为文本视频生成音频的人工听测，20 名专业参与者按 1 分至 5 分评价语义对齐、时间同步与质量，每格为均值 ± 标准差，样本为三数据集各 10 个共 30 个并随机打乱模型标识。

| Method | MOS-S-AV ↑ | MOS-T ↑ | MOS-Q ↑ |
| --- | --- | --- | --- |
| AudioX | 3.74 ± 1.02 | 3.34 ± 1.21 | 3.46 ± 1.14 |
| Hunyuan | 3.93 ± 1.17 | 4.10 ± 0.97 | 3.71 ± 1.00 |
| MMAudio | 3.89 ± 1.10 | 3.90 ± 1.04 | 3.54 ± 1.00 |
| ThinkSound | 3.45 ± 1.04 | 3.68 ± 1.04 | 3.45 ± 0.89 |
| ControlFoley | 4.28 ± 0.87 | 4.32 ± 0.82 | 3.99 ± 0.83 |

逐行比较可见本方法三项均为最高。AudioX 为 3.74 ± 1.02、3.34 ± 1.21、3.46 ± 1.14，Hunyuan 为 3.93 ± 1.17、4.10 ± 0.97、3.71 ± 1.00，MMAudio 为 3.89 ± 1.10、3.90 ± 1.04、3.54 ± 1.00，ThinkSound 为 3.45 ± 1.04、3.68 ± 1.04、3.45 ± 0.89，本方法为 4.28 ± 0.87、4.32 ± 0.82、3.99 ± 0.83。最高时间同步与最低 DeSync 一致，最高质量与最高感知分数一致，说明人工听测与神经代理在大趋势上相互印证。方差均在 0.82 至 1.36 之间，样本量有限，差值跨零的组别不宜宣称显著，但本方法在三项同时领先且标准差相对较小，仍具说服力。

### 联合编码与双路音色及表征对齐各自隔离何种因素

#### 表征对齐位置与有无的联合差异

下表在 VGGSound-Test 上比较表征对齐的有无与注入位置，指标方向为 ImageBind ↑、CLAP ↑、DeSync ↓、感知分数 ↑、分布散度 ↓，加粗为最优。

| Settings | Semantic alignment Temporal sync Audio quality Distribution matching IB ↑ | Semantic alignment Temporal sync Audio quality Distribution matching CLAPMS ↑ | Semantic alignment Temporal sync Audio quality Distribution matching DeSync ↓ | Semantic alignment Temporal sync Audio quality Distribution matching ISPANNs ↑ | Semantic alignment Temporal sync Audio quality Distribution matching KLPaSST ↓ |
| --- | --- | --- | --- | --- | --- |
| w/o REPA loss | 0.30 | 0.34 | 0.43 | 22.47 | 1.53 |
| unimodal, 24th layer | 0.31 | 0.35 | 0.42 | 21.01 | 1.45 |
| multimodal, 8th layer | 0.31 | 0.36 | 0.43 | 21.82 | 1.44 |
| ours (unimodal, 8th layer) | 0.32 | 0.36 | 0.42 | 22.08 | 1.43 |

逐行可见本设计即浅层单模态第 8 层为 0.32、0.36、0.42、22.08、1.43，整体最均衡。无表征对齐为 0.30、0.34、0.43、22.47、1.53，感知分数最高但语义与分布最差，说明分数上升未必代表全面更好。深层单模态第 24 层为 0.31、0.35、0.42、21.01、1.45，多模态第 8 层为 0.31、0.36、0.43、21.82、1.44，均不及浅层单模态，支持在保留细节的早期阶段注入语义引导而非在深层或多模态层纠缠。由于多因素同变，同一增量不重复归因，这里只报联合差异。

#### 参考音频双通路的互补增益

下表在音频控制任务上比较去掉语义条件、去掉音色条件与保留双通路，音色相似度用 Resemblyzer ↑，同步用 DeSync ↓。

| Settings | Timbre sim. | Temp. sync |
| --- | --- | --- |
|  | Resemblyzer ↑ | DeSync ↓ |
| w/o semantic conditioning | 0.56 | 0.92 |
| w/o timbre conditioning | 0.79 | 0.86 |
| ours (with both conditioning) | 0.81 | 0.85 |

去掉语义条件为 0.56 与 0.92，去掉音色条件为 0.79 与 0.86，保留双通路为 0.81 与 0.85。完整模型相对无语义条件提升 0.25 并降低同步误差 0.07，说明标记级分支捕获高层声学特征且不破坏对齐。相对无音色条件提升 0.02 并降低 0.01，说明全局音色通路在不扰动同步下增强风格一致性。两路缺一不可，但语义通路的边际贡献更大。

#### 中心核对齐揭示的去耦合机制

下表按冲突等级报告中心核对齐值，越高代表表示耦合越强，列为 CLIP 与文本、时空视听编码器与文本、双视觉分支之间、联合视觉与文本的耦合。

| Level | CLIP-Text | CAV-Text | CLIP-CAV | Joint-Text |
| --- | --- | --- | --- | --- |
| L0 | 0.31 | 0.06 | 0.12 | 0.11 |
| L1-sub | 0.24 | 0.06 | 0.13 | 0.10 |
| L1-act | 0.30 | 0.06 | 0.14 | 0.11 |
| L2 | 0.13 | 0.03 | 0.12 | 0.05 |
| L3 | 0.07 | 0.03 | 0.13 | 0.04 |

L0 行为 0.31、0.06、0.12、0.11，L1 主体行为 0.24、0.06、0.13、0.10，L1 动作行为 0.30、0.06、0.14、0.11，L2 行为 0.13、0.03、0.12、0.05，L3 行为 0.07、0.03、0.13、0.04。CLIP 与文本在 L0 高达 0.31，说明 CLIP 视觉可代理文本语义而使文本冗余，至 L3 跌至 0.07。时空视听编码器与文本始终低且稳定在 0.06 至 0.03，未引入新的文本竞争者。双视觉分支之间稳定在 0.12 至 0.14，表明互补而非冗余。联合视觉与文本在各等级均低于 CLIP 与文本，例如 L0 为 0.11 对比 0.31，L3 为 0.04 对比 0.07，支持最终视觉特征与文本耦合更松，从而缓解视觉主导。

### 简单标注与音色感知难度带来哪些复现边界

当前训练数据的文本标注相对简单，限制了细粒度语义控制的上限。论文明确指出，更丰富或结构化的标注能否生效，前提是模型具备跟随文本的能力，因此先提升冲突下的文本可控性是必要步骤。若直接在简单标注上追求复杂描述，容易高估模型的表达能力，复现时应保持与原文相同的标签风格与冲突分级，不自行引入更长的自由文本。

音色控制的内在难度在人工听测中暴露。音频控制的人工音色相似度三项最高仅为本方法的 2.96 ± 0.97，同步为 3.53 ± 1.05，显著低于文本任务的 3.85 与 4.02，说明音色细微感知比文本语义更难。与之对应的客观 Resemblyzer 与同步优势依然成立，但主观与客观的绝对值不可跨量纲比较，百分点与相对百分比也需区分。本方法在分布散度与个别同步点上并非全胜，复现时应逐组核对同表同列全部可比行与方向，不宣称各列最高。

工程与开源边界需要如实说明。代码、模型、数据集与演示均指向同一公开仓库且当前可达，说明文档覆盖安装与推理但完整性为部分，未披露相对实时因子、显存与单条时延，推理代价仅能以 25 步与 4.5 引导强度描述。附录仅见冲突改写提示词，未见额外超参表。复现应采用官方最优权重版本、相同硬件环境与默认接口设置，对闭源工业系统仅以客观指标对比，不做可控性与延迟的过度推断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：生成音频采样率为 44.1 kHz，视频采样为 4 fps，滤波器组为 128 个梅尔频带且帧移为 10 ms，每帧对应约 2 秒即 208 个时间帧，参考音色随机截取 2–4 秒片段，推理采用 25 步与 4.5 的无分类器引导强度
- **训练与评测数据**：视觉音频文本与音频文本按 1:1 构成，视觉部分为 180K 个 10 秒片段共 309 类并重复至 5 倍，音频文本部分共 900K 片段来自 AudioCaps 与 WavCaps 及 Clotho，评测另设 25,005 对冲突基准与 582 对打击乐及 720 对多事件评测
- **算力与训练耗时**：两阶段均在总算力为 176 TFLOPS 的 GPU 设备上训练，CAV-MAE-ST 约 150 轮收敛，ControlFoley 主干训练 300,000 次迭代，所有基线在相同硬件环境下推理评测
- **核心超参数与配置**：掩码比例为 75%，对比损失权重为 0.01 而重建损失权重为 1，学习率为 \(1e-4\) 且批大小为 160，模态随机丢弃概率为 10%，主干为 18 个多模态与 36 个单模态变换器块并在第八个单模态块做表征对齐
- **推理速度与部署开销**：原文披露 25 步采样与 4.5 引导强度下的生成质量，原文未披露 RTF、单条时延、吞吐与显存占用，不做推测
- **开源产物与协议状态**：代码、模型、数据集与演示均指向同一公开仓库且当前可达，说明文档覆盖安装与推理，训练与评测细节以论文正文为准
- **附录与补充材料要点**：所给材料见附录为面向 Gemini 2.5 Pro 的冲突改写提示词，要求短小写、无标点、保留时序结构并输出 L0 至 L2 的 JSON 字段，未见超参表或额外消融附表

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VGGSound-Test 上 IB 0.32、CLAP 0.36、DeSync 0.42、IS 22.08、KL 1.43 全面优于 Kling-Foley 的 0.30、0.31、0.47、15.05、1.84。

- 核心优势：TC-V2A L0 DeSync 0.37 低于 AudioX 0.86 且 AC-VAS 同类余弦 0.65 高于 AudioX 0.42，20 人盲测 MOS-Q 3.99 高于 Hunyuan 3.71 方向一致。

- 主要短板：Kling-Audio-Eval 上 KL 2.07 高于 Kling-Foley 的 1.42 且 MovieGen 上 2.38 高于 2.21，分布匹配落后未实现全面领先。

- 主要短板：材料仅冲突子集余弦相似度 0.74 低于 CondFoleyGen 的 0.76，与正文称 AC-V2A 全部指标最佳存在字面出入。

- 主要短板：联合视觉融合公式与表征对齐损失公式未给出且预训练编码器冻结与参数量未说明，训练设备与时长仅给 176 TFLOPS 总量，复现缺口明显。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
