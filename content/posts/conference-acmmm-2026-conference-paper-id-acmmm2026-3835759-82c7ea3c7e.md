---
title: "Let Me Look at You: Advanced Facial Expression Modeling for Conversational Speech Synthesis"
date: 2026-12-15
draft: false
description: "问题是只看文本与声音难以读懂用户情绪，方法是用单符号表情编码加双偏好约束把表情送入大语言模型，最强证据是三套数据上情感与韵律指标提升，代价是 VSDD-1K 上说话人相似度三方并列且部署开销未披露。"
tags: ["数据集", "偏好优化", "向量量化", "文本到语音"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "看脸说话：表情感知如何改变对话语音合成"
paper_digest_original_title: "Let Me Look at You: Advanced Facial Expression Modeling for Conversational Speech Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835759"
paper_digest_workbench_source_sha256: "04a849a939097cc2964667fd78518a9a4efeac4574bc84f408be51468dd90d47"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835759"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.24430v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "问题是只看文本与声音难以读懂用户情绪，方法是用单符号表情编码加双偏好约束把表情送入大语言模型，最强证据是三套数据上情感与韵律指标提升，代价是 VSDD-1K 上说话人相似度三方并列且部署开销未披露。"
paper_digest_reader_sections: [{"heading":"看不见脸时对话语音为何难以贴合情绪","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四段式框架如何把表情语音文本串成一个序列","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"AUTokenizer 如何把一帧表情压成一个离散符号","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四阶段训练与双偏好约束如何同时看住表情与语音","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"数据集规模、表情识别与语音合成在三套数据上的表现与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"可用边界、未验证条件与复现前提","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Inner Mongolia University, Hohhot, China"],"name":"Yifan Hu"},{"affiliations":["Inner Mongolia University, Hohhot, China"],"name":"Shuwei He"},{"affiliations":["Inner Mongolia University, Hohhot, China"],"name":"Rui Liu"},{"affiliations":["SRIBD, School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen, China"],"name":"Haizhou Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f55c3877090df0febd584399a15c67713aa14f26cfbd47da116d87e872bea88f","url":"/audio-research-portal/client/papers/2026-12-15/conference-82c7ea3c7ef024ffafff1518/citation.bib"},"citation.json":{"sha256":"8b5da5448975d6d28665879e3aa73727898d67dae1c4b968be6c5c77e086775c","url":"/audio-research-portal/client/papers/2026-12-15/conference-82c7ea3c7ef024ffafff1518/citation.json"},"citation.ris":{"sha256":"3d90ddbc3ce187380d839f70231a0619f3ead16315db9a0ffa294e0806dbbc5c","url":"/audio-research-portal/client/papers/2026-12-15/conference-82c7ea3c7ef024ffafff1518/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f4d5ff89e67a7a9619e07add08367121ba25eeb60cfa5950e870c32fbdb70429","url":"/audio-research-portal/client/papers/2026-12-15/conference-82c7ea3c7ef024ffafff1518/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835759"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835759"
paper_digest_conference_doi: "10.1145/3767308.3835759"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835759"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.24430v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b8baedc2d139fab79178f674721331ac1559cc86bb28d195daeba7536a3cce91"
paper_digest_api_reader_plan_sha256: "77c7ae4e3d32ee39a3b36e59ecc9a4cd09fa8da18ba1da5648c456f9fc34a469"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6f1538956b4517d4054447615bcc4ed76b428688cddcc54dc0dbc0f930d1e386"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "170278a90828837ecd8ece02f1fc28d41d9952b5c88a4dee4d4598692c186c37"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "47ac7d7109676373286b98b4c033ce2cc4a35fb5d79e7b5b07bb3d38e1c66944"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2c19d4e87b37e770845103dcd8976666b79cdd8d09b8cffc7e3d7b8738451941"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"method","id":"method.vector-quantization","label":"向量量化"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "向量量化"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 看脸说话：表情感知如何改变对话语音合成

> 英文题目：*Let Me Look at You: Advanced Facial Expression Modeling for Conversational Speech Synthesis*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835759`
> DOI：`10.1145/3767308.3835759`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835759) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.24430v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yifan Hu：Inner Mongolia University, Hohhot, China
- Shuwei He：Inner Mongolia University, Hohhot, China
- Rui Liu：Inner Mongolia University, Hohhot, China
- Haizhou Li：SRIBD, School of Artificial Intelligence, The Chinese University of Hong Kong, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 对话式语音合成以多轮对话历史 H 与目标话语 C 为输入，输出情感与上下文适配的自然语音，VSDD-1K 统一为 25 FPS 视频与 16 kHz 单声道音频。现有路线仅依赖文本与声学上下文，辅以多尺度表示、图神经网络或大语言模型扩展数据，仍无法感知用户非言语情感信号。面部表情蕴含局部肌肉细微变化等丰富线索，但利用受限于两点：其一缺乏大规模同步语音与面部视频的自然对话数据，其二通用视觉编码器偏向图文对齐或仅覆盖口眼眉的稀疏关键点，难以捕捉全脸微表情细节。

**核心思路与方法架构：** 与最接近的 UniTalker 地标编码基线相比，FacialTalker 保留大语言模型自回归统一建模，增量是以面部动作单元组合监督的单 token 视觉量化替代通用编码，并增加视觉与语音双序列偏好约束。一帧面部图像经 ConvNeXt-Tiny 主干提取 4 级层次特征并经可学习加权融合，N 个可学习 AU 查询经交叉注意力聚焦表情区并压缩为 128 维表示，再经有限标量量化舍入为单个离散面部 token。同一轮次文本经子词编码离散化，语音沿 CosyVoice2 路线在 SenseVoice-Large 编码器后加有限标量量化离散化，说话人经预训练声纹模型提取连续表示，上述 token 连同 `<BOS>`、`<TASK>`、`<EOS>` 与 `<EMO>` 等串接送入大语言模型，推理时先预测情感类别再逐 token 生成目标语音序列，最后由语音合成器结合智能体音色、情感与语音 token 渲染波形，大语言模型具体型号与声码器结构在可见正文中未说明。

**关键实验与核心代价：** 在 MultiDialog 划分上比较说话人相似度 SIM↑ 时，FacialTalker（D）为 0.92，高于 UniTalker 的 0.90。在同一划分上比较韵律距离 PDTW↓ 时，FacialTalker（D）为 39.29，低于 UniTalker 的 42.01。在同一划分上比较情感准确率 ACC_E↑ 时，FacialTalker（D）为 0.79，高于 UniTalker 的 0.74。在 VSDD-1K 划分上比较 SIM↑ 时，FacialTalker（D）与 FT-base 均为 0.92，呈并列而非单一最高，另有 CASME II 训练的变体同为 0.92 构成三方并列。在同一划分上比较 PDTW↓ 时，FacialTalker（D）为 40.10，低于 FT-CLIP 的 43.67。在 AvaMERG 划分上比较 ACC_E↑ 时，FacialTalker（D）为 0.76，高于 FT-base 的 0.72。主观平均意见分（Mean Opinion Score，MOS，越高越好↑）由 50 名英语为第二语言的受试者在安静环境参考上下文按 1-5 分评定并给出 95% 置信区间，MultiDialog 上 FacialTalker（D）的 MOS_N 为 4.22±0.02，高于 UniTalker 的 4.13±0.02。单帧单 token 较原文称通用切分所需至少 64×64 个 token 压缩序列长度，但论文未提供 RTF 或时延实测，真实推理代价无法核验。

**适用边界与深读导览：** 结论成立前提为英语采访与面对面播客类真实对话、仅用户轮次保留面部、超过 85% 帧含有效人脸，未覆盖多语种、强噪声、智能体面部缺失与端侧实时部署场景。面部动作单元分类上 AUTokenizer 在 DISFA 上平均 F1↑ 为 0.65 居第二，在 CASME II 上为 0.75 具竞争力，数据集质量对比受原表列错位影响逐格数值无法可靠核对。值得深读的是单 token 能否在舍弃身份与背景的同时保留微表情组合语义，以及双偏好约束是否真正引导模型注视表情区而非走语音语义捷径。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 看不见脸时对话语音为何难以贴合情绪

#### 上下文构成与预测目标

对话语音合成要为当前用户与智能体的交互生成自然且富有同理心的回应，模型看到的不只是当前要读的文本，还包括前 \(N-1\) 轮历史与目标话语。每轮话语被写作五元组，分别记录说话人身份 \(U^{p}_{i}\) 、面部表情 \(U^{v}_{i}\) 、文本 \(U^{t}_{i}\) 、情感标签 \(U^{e}_{i}\) 与语音 \(U^{s}_{i}\) ，其中面部视觉只保留用户轮次，更贴近真实应用中智能体观察用户的情形。目标话语由智能体身份与待合成文本构成，历史 \(H\) 与目标 \(C\) 共同作为输入，模型 \(F\) 需预测目标情感 \(U^{e'}_{N}\) 与目标语音 \(U^{s'}_{N}\) ，并保持风格音色与情感连贯。

为把异构输入送入基于 Qwen2.5-0.5B 的语言模型，文本采用基于频率合并子词的字节对编码方式离散化，8 类情感沿用与文本相同的符号方案，语音则在语音识别大模型编码器之后接入有限标量量化模块离散化，说话人身份则由预训练声纹模型提取连续表示以保留跨说话人差异。序列首尾分别设置起始与结束符号，任务符号之后模型先预测情感类别 \(T^{e'}_{N}\) 再逐个预测语音符号 \(T^{s'}_{N}\) 直至结束，合成器结合语音符号序列、情感、智能体身份与最近一轮智能体参考梅尔频谱图，以条件流匹配生成目标频谱并由声码器转成波形。

#### 已有路线的缺口与表情建模动机

已有路线主要围绕文本与声学上下文打转，早期用句子与词语级多尺度表征分别送入合成器，后来用图神经网络把每条话语的多模态信息做成节点，把说话人关系与跨模态交互做成边，近期则借助大语言模型做自回归生成并扩大训练数据。这些做法提升了自然度与情感理解，却仍然看不见用户的脸，当语气平静但表情愉悦时容易误判安慰策略，复杂多轮对话中的情感支持依然不足，智能家居与座舱陪伴等场景对情绪贴合的要求也未得到满足。

难点有两个，一是缺少大规模同步的视频与语音对话数据，影视剧常带背景音乐且远近景切换频繁，目标说话人的脸难以稳定捕获，访谈与面对面播客则相对自然稳定，二是通用视觉编码器偏向高维图文匹配，容易关注非面部区域，即使考虑面部也只用 128 个覆盖口、眼与眉的关键点，难以刻画其他区域肌肉运动。上述缺口使得细微的局部表情变化难以进入上下文建模，也限制了共情语音的恰当性。

面部动作单元提供另一视角，单个单元对应局部肌肉动作，多个单元组合则构成整体表情的结构化描述。编码器先以轻量卷积主干提取多层特征，再以可学习权重融合粗细尺度差异，经局部上下文模块提炼后展平为空间符号，引入面向动作单元的可学习查询经交叉注意力注入全局空间上下文，以区分表情运动与静态身份特征，最终拼接为 128 维紧凑表示并经映射与取整量化为单帧单个符号，解码侧再映射回原维度并预测动作单元组合，单帧单个符号的压缩方式与至少需要 64 × 64 个符号才能重建一帧的通用视觉符号化思路形成对照，更适合自回归建模并降低训练与推理开销。

#### 训练策略与数据支撑

语言模型训练分为四个阶段，从 170,000 小时大规模单句语音预训练权重出发，先后在对话语音合成数据与视频语音对话数据上微调以增强语音理解与视觉语音理解，稳定后再用双重直接偏好优化同时对视觉与语音符号序列施加偏好约束。语音侧以微调模型生成语音的重符号化结果为拒绝样本，以真实语音的离散序列为偏好样本，视觉侧以自回归生成的面部符号解码采样为拒绝样本，以真实人脸的离散序列为偏好样本，策略模型与参考模型均从第三阶段微调模型初始化且参考模型冻结，以防偏离初始微调模型过远，训练时联合优化三类符号的交叉熵损失与两项偏好损失。

表情符号化模块则用非对称损失与软宏平均 F1 损失缓解类别不均衡，以改善少见动作单元组合的学习。数据集一侧以全自动流程从真实网络对话中收集约 1,033 小时同步视频与语音且超过 85% 帧包含有效人脸，覆盖文化、体育、人文、经济与医疗等话题，为表情理解提供支撑，表情与语音偏好约束只在训练阶段联合优化，推理阶段仍为先预测情感再逐符号预测语音的自回归方向，两者不可混淆。

### 四段式框架如何把表情语音文本串成一个序列

要一次看清表情、说话人、文本、情感与语音如何汇入同一个自回归序列，可以先看整体框架的四个分区，左侧是用户与智能体的多轮交互，底部是离散化分支，右侧是序列建模与语音渲染，顶部还标出仅在训练时起作用的双偏好约束。理解箭头走向有助于区分训练时同时学习三类交叉熵与两种偏好损失，与推理时只做由左向右的预测转换。

[![原论文 Figure 2：The overview of FacialTalker.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/32430427b9f4/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/32430427b9f4/figure-2.png)

*论文图 2：四部分串联的对话合成框架，从多模态上下文到表情感知语音渲染（原论文 Figure 2）。*

框架把对话历史与目标话语先变成离散符号，说话人用连续声纹表征 \(P_{i}\) ，用户人脸经表情符号化模块变成面部符号 \(T^{v}_{1}\) ，文本经子词切分变成 \(T^{t}\) ，情感与语音各自变成 \(T^{e}\) 与 \(T^{s}\) ，再按轮次拼接成以 `<BOS>` 开头、以 `<EOS>` 结尾的长序列。从 `<TASK>` 开始，大语言模型先预测目标情感类别 \(T^{e'}_{N}\) ，再逐个预测目标语音符号 \(T^{s'}_{N,1→L_{s}}\) ，语音合成器结合音色与参考梅尔频谱生成波形。

取一条 16 kHz 单声道语音与 25 FPS 视频对齐的 1 秒片段为例，音频侧共 16,000 个采样点，经语音符号化模块变成长度为 \(L_{s}\) 的离散序列，具体维度原文未披露。视频侧共 25 帧，每帧经表情符号化模块只产出 1 个符号，1 秒共 25 个面部符号，与文本子词符号、8 类情感符号与连续声纹表征在轮次维度对齐后汇合。这里不存在检索分支，只有拼接后的融合建模，缺失帧用特殊 `<IGNORE>` 标签保持视觉与语音长度对齐。

推理时没有偏好对比分支，语言模型做由左向右的自回归预测，语音合成器以预测语音符号、预测情感、智能体身份 \(P_{N}\) 与最近一轮智能体语音提取的参考梅尔频谱为 4 个条件，用因果卷积 Transformer UNet 预测向量场并采样目标梅尔频谱，再经 HiFi-GAN 声码器转成波形。训练时向量场向真实向量场靠拢的方向与推理时由符号反向采样出频谱的方向不同，前者求梯度更新，后者只做前向生成，原文未披露采样步数、延迟与显存开销。

### AUTokenizer 如何把一帧表情压成一个离散符号

要理解为何一帧脸只需一个符号就能送入大语言模型，需要细看表情符号化模块的编码、量化与预测 3 段结构，左侧是分层骨干与多尺度融合，中间是注意力交互，右侧是有限标量量化与动作单元解码，阈值判断决定单元是否激活。单符号设计是本文相对通用符号化的核心差异。

[![原论文 Figure 3：The overall architecture of AUTokenizer.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/32430427b9f4/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/32430427b9f4/figure-3.png)

*论文图 3：面部表情离散化模块结构，从分层特征融合到单符号量化与单元预测（原论文 Figure 3）。*

编码器采用 ConvNeXt-Tiny 提取四个层级特征，图注形状从 96×56×56 逐级变化到 768×7×7 ，可学习多尺度融合以权重 \(w_{k}\) 平衡粗细粒度，再经局部上下文块展平为 49 个空间符号。N 组可学习动作单元查询 \(Q_{AU}\) 以空间特征为键与值做交叉注意力，把全局上下文注入查询，再经自注意力与前馈网络投影拼接为 128 维紧凑表征，分离表情运动与身份信息。

紧凑特征经两层线性变换加取整操作得到面部符号 \(T^{v}_{i,j}\) ，每帧仅 1 个符号，量化层级标注为 8 、8 、8 、8 、8 。解码侧先经升维投回 128 维，再由动作单元预测器输出各单元激活强度，经逐单元仿射校准与阈值比较判定是否激活，监督信号为动作单元组合标签。这种逐帧单符号设计显著短于通用图像视频符号化动辄 64×64 个符号的开销，更适合自回归建模。

表情数据存在类别不均衡，训练采用 AsymmetricLoss 与 SoftMacroF1Loss 共同优化，侧重学习少见动作单元模式。评测用 F1 分数，即精确率与召回率的调和平均，表中的平均值是对多个动作单元取宏平均，而非把所有样本混在一起按样本合并，某一类错误占比不能直接当作占参考词数的比例，类别增多时样本数与占比变化需要分开看。

### 四阶段训练与双偏好约束如何同时看住表情与语音

训练策略与数据流程决定了表情能力从何而来，一侧是语言模型四阶段与双偏好约束的正负样本构造，另一侧是五步全自动视频语音对话构建流程，从原始访谈与面对面播客视频到结构化落盘，中间包含人声提纯与说话人标注。两条线共同解决数据 scarcity 与感知粗糙的问题。

[![原论文 Figure 4：The construction pipeline of the VSDD-1K visualspeech dialogue dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/32430427b9f4/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/32430427b9f4/figure-4.png)

*论文图 4：五步全自动构建流程，从视频收集与人声提纯到结构化数据集落盘（原论文 Figure 4）。*

流程第五步把视频统一为 25 FPS ，音频统一为 16 kHz 单声道，并以字典形式记录对话编号、话语编号、说话人、文本内容、音频路径与视频路径。第一步收集 1,362 个真实面对面访谈与播客视频，避开影视剧背景音乐多与镜头切换频繁的问题。第二步先用语音活动检测剔除停顿长于 5 秒的片段，再用高质量人声背景分离工具计算人声与背景噪声的信噪比，剔除低于 4 的区域，保证语音纯净度。

语言模型基于 Qwen2.5-0.5B ，第一阶段从 CosyVoice2 的 170,000 小时高质量单句语音预训练权重初始化，第二阶段在对话语音合成数据微调，第三阶段在视频语音对话数据进一步微调并以交叉熵学习面部、语音与情感符号，第四阶段在训练稳定后做双直接偏好优化。语音侧把第三阶段模型生成的重符号化序列做拒绝样本，真值离散序列做选择样本，视觉侧把自回归生成的面部符号解码采样做拒绝样本，真实人脸经表情符号化模块的序列做选择样本，策略与参考模型均从第三阶段初始化，参考模型冻结以防偏离初始监督微调模型。

训练时联合优化三类模态的交叉熵与两种偏好损失，梯度流向策略语言模型，参考模型保持冻结，原文未披露优化器、学习率与批量大小等超参。视频处理阶段用强主动说话人检测模型判断音画一致性并保留目标说话人面部区域，被滤除帧用特殊 `<IGNORE>` 标签训练，保持视觉与语音符号长度对齐，说话人、转录文本与时间戳标注则由 Pyannote 的转录精度接口完成，明确谁在何时说话，而非输出系统运行记录。

### 数据集规模、表情识别与语音合成在三套数据上的表现与代价

为公平比较，表情符号化模块在 CASME II 与 DISFA 上采用留一会话交叉验证，保证受试者独立，语音合成在 MultiDialog 、AvaMERG 与 VSDD-1K 上各随机抽取 200 个对话样本与 400 个同说话人话语对做质量对比，训练验证测试按 8:1:1 划分。主观评测招募 50 名以英语为第二语言的听音人，在安静环境结合上下文以 1–5 分评价自然度与情感恰当度，并报告 95% 置信区间。下表先看数据规模差异，这是理解后续收益与代价的前提。

| Dataset | Language | Modal | Duration (h) | Speaker |
| --- | --- | --- | --- | --- |
| NCSSD [34] RAMC [65] DailyTalk [22] STUDIES [52] RyanSpeech [66] CALLS [51] | CN, EN CN EN JP EN JP | ( ,a,t) ( ,a,t) ( ,a,t) ( ,a,t) ( ,a,t) ( ,a,t) | 236 180 20 8.2 10 6.5 | >776 663 2 3 1 1 |
| ECC [24] MultiDialog [44] AvaMERG [69] | EN EN EN | (v,a,t) (v,a,t) (v,a,t) | 24 340 239 | > 26 12 65 |
| VSDD-1K | EN | (v,a,t) | 1033 | >1498 |

精简表保留原表分组与五列，VSDD-1K 为英语、视频音频文本三模态、时长 1,033 小时、说话人多于 1,498 人，显著大于 MultiDialog 的 340 小时 12 人、AvaMERG 的 239 小时 65 人以及仅含音频文本的多个集合。结合正文统计，VSDD-1K 共 61,801 个对话、991,439 条话语，平均每个对话 16.04 条，平均时长 64.60 秒，每条平均 12.59 个词、3.75 秒，至少 85% 视频帧含有效目标人脸，为表情理解提供充足线索。

#### 表情识别的宏平均表现与量化消融

表情符号化模块在 DISFA 上平均 F1 为 0.65 ，居第二位，在 CASME II 上平均 F1 为 0.75 ，具有竞争力，平均值均是对 8 个动作单元取宏平均。相比把有限标量量化换成向量量化的变体，平均 F1 在两套数据上分别提升约 0.10 与约 0.05 ，验证量化选择的有效性。客观语音质量用 DNSMOS 与 UTMOS 等神经代理分数评估，图像质量用 CR-FIQA 与 IFQA 评估，均非人工听测，不能等同于平均意见分。

#### 对话合成的主客观对照与并列提醒

在三套数据上，FacialTalker (D) 的说话人相似度与韵律距离总体占优，MultiDialog 上为 0.92 与 39.29 ，AvaMERG 上为 0.93 与 40.12 ，VSDD-1K 上为 0.92 与 40.10 ，情感分类准确率分别为 0.79 、0.76 与 0.78 ，主观自然度与情感分也最高并最接近真值。但需注意前提，除 VSDD-1K 上说话人相似度三方并列 0.92 外，其余相似度、韵律距离、情感准确率与主观分高于所列对照模型。消融显示，相比通用视觉编码变体在 MultiDialog 上情感准确率从 0.72 升至 0.79 ，主观情感分从 4.13 升至 4.23 ，在 VSDD-1K 上韵律距离从 43.67 降至 40.10 ，相比去掉双偏好约束的变体在 AvaMERG 上情感准确率从 0.72 升至 0.76 ，在 MultiDialog 上韵律距离从 41.35 降至 39.29 。

为直观检验表情符号化是否真正看脸而非看背景，可对比通用视觉编码与两个表情符号化版本在三套数据样例上的注意力热区分布，红色为高响应，蓝色为低响应，观察眉、眼与口周围的集中程度与背景散点差异。

[![原论文 Figure 5：Visualization of Facial Expression Attention Between CLIP (text prompt “facial expression”) and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/32430427b9f4/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/32430427b9f4/figure-5.png)

*论文图 5：三套数据上通用视觉编码与表情符号化编码的注意力区域对比（原论文 Figure 5）。*

在 MultiDialog 、AvaMERG 与 VSDD-1K 三行样例中，通用视觉编码的响应较为分散，常落到背景或弱相关区域，口部虽有响应但伴随多处散点。两个表情符号化版本更持续地聚焦眉、眼与口等表情相关区域，其中在 DISFA 上训练的版本激活更紧凑、判别性更强，可能得益于更大面部数据量带来的稳健性，与定量上该版本更优的趋势一致，但定性可视化不能替代方差与置信区间的统计检验。

### 可用边界、未验证条件与复现前提

#### 适用前提与数据处理边界

方法假设用户轮次有可用的同步人脸与语音，且主动说话人检测能正确选出目标说话人帧，缺失帧以特殊标签保持视觉与语音长度对齐，该策略在多人同框或遮挡严重时是否仍有效原文未验证。情感类别限定为 8 类，超出该集合的细腻情绪如何映射原文未说明，单帧单符号的压缩是否丢失微表情时序细节也有待进一步检验，表情与语音偏好约束在训练阶段联合优化而推理阶段仍为自回归预测，两者方向不可混淆。

数据侧从访谈与面对面播客等真实场景收集 1,362 段对话视频，避开影视剧中背景音乐多与镜头切换频繁的问题，先用语音活动检测移除长于 5 秒的停顿，再做人声背景分离并移除信噪比低于 4 的区域，随后用转写接口获得说话人、文本与时间戳，并用主动说话人检测保留音画一致的人脸区域。所有视频统一为 25 FPS，所有音频统一为 16 kHz 单声道，缺失视觉帧以特殊标签占位以维持两类符号长度一致。

最终得到 61,801 段对话与 991,439 条话语，每段对话包含 3 至 20 条话语且平均为 16.04 条，单条平均含 12.59 个词并平均持续 3.75 秒。对话时长为 5.00 秒至 353.23 秒且平均为 64.60 秒，单条时长为 0.06 秒至 104.88 秒，超过 85% 视频帧包含目标说话人的有效人脸，话题覆盖文化、体育、人文、经济与医疗等方向，为多轮上下文建模保留了较为充足的表情与语音依据。

#### 评测条件与复现使用要点

实验为离线评测，未报告流式分块、前视窗口、实时因子与显存占用，语音合成器虽采用因果卷积结构，但整体延迟与吞吐未知，智能家居、智能座舱与养老机器人等提及的应用场景仍需实际部署验证。主观评测招募 50 名以英语为第二语言且听说良好的受试人，在安静环境下参考对话上下文按 1 至 5 分评价，分别考察自然度与上下文贴合度以及情感准确度与恰当度，客观评测则在每个数据集随机抽取 200 段对话，数据集质量对比时从每个数据集随机抽取 400 对同说话人话语对，训练验证测试按 8:1:1 划分，对照时应保持相同划分与抽样方式。

客观方面分别考察说话人相似度、基频分布动态时间规整距离、情感分类准确率、语音整体质量与面部图像质量，其中相似度越高越好而韵律距离越小越好。训练侧以对话语音数据与视频语音对话数据配合，前者约 112 小时，后者约 1,612 小时，表情符号化模块另在两类微表情数据集上学习动作单元组合，评价时以同一划分下同一指标比较双方模型名与数值，若更换参照模型须重新核算差值，多因素同时变化时不作单项归因。

复现需要表情符号化模块、语言模型四阶段权重与语音合成器协同，原文给出项目页面链接，权重是否提供下载、系统能否直接运行原文未披露。数据侧声明以知识共享署名非商业相同方式共享 4.0 协议发布，所给材料未见附录。总体看，表情线索的加入改善了上下文理解，使生成语音更自然、更富有表现力并与对话情境更贴合，但结论成立的前提是同步人脸可用、评测划分一致且以所列对照模型为参照，不宜把机器分数直接当作听感保证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频统一为 16 kHz 单声道，视频统一为 25 FPS，每帧表情压缩为 1 个符号，1 秒对应 25 个面部符号，语音符号长度与声学特征维度原文未披露，前视延迟与实时因子原文未披露。
- **训练与评测数据**：表情训练用 CASME II 与 DISFA 并采用留一被试交叉验证，对话语音训练用 DailyTalk 与 NCSSD 英语子集共 112 小时，视频语音训练用 VSDD-1K 约 1,033 小时加 MultiDialog 340 小时与 AvaMERG 239 小时共约 1,612 小时，均按 8:1:1 划分，合成评测每套数据各抽 200 个对话样本。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，推理硬件配置亦未披露，仅说明语言模型初始化自大规模单句语音预训练权重。
- **核心超参数与配置**：语言模型基于 Qwen2.5-0.5B 分四阶段微调后做双偏好优化，表情分支用 AsymmetricLoss 与 SoftMacroF1Loss，量化层级为 8、8、8、8、8，优化器学习率与批量大小原文未披露。
- **推理速度与部署开销**：推理为先预测情感类别再逐符号生成语音符号，经因果卷积 Transformer UNet 采样梅尔频谱再经 HiFi-GAN 声码器成波，采样步数延迟吞吐与显存原文未披露。
- **开源产物与协议状态**：原文给出 GitHub 项目页面链接并声明 VSDD-1K 以知识共享署名非商业相同方式共享 4.0 协议发布，所给材料未验证链接当前可达性，代码权重数据能否直接运行原文未披露。
- **附录与补充材料要点**：所给材料未见附录，仅能依据正文概括流程阈值与数据规模要点。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：除 VSDD-1K 上 SIM 三方并列 0.92 外，FacialTalker(D)在 MultiDialog、AvaMERG 其余 SIM、PDTW、ACC_E 及双 MOS 均高于 UniTalker、FT-CLIP 与 FT-base。

- 核心优势：AUTokenizer 以 AU 组合监督将每帧面部经 ConvNeXt-Tiny 四级融合与 FSQ 层级[8,8,8,8,8]压缩为单个离散 token，较通用切分至少 64×64 个 token 显著压缩。

- 核心优势：DualDPO 单因素消融显示 MultiDialog 上 PDTW 从 FT-base 的 41.35 降至 39.29，AvaMERG 上 ACC_E 从 0.72 升至 0.76，因果证据直接可核对。

- 主要短板：VSDD-1K 上 SIM 三方并列 0.92 非单一最高，主观仅 50 名英语为第二语言受试者而非母语者，且合成主表未列 DNSMOS 与 UTMOS 数值。

- 主要短板：公式排版存在歧义且 SIM 提及 WavLM 与 CAM++两种但表格仅列单列，数据集质量对比表列错位无法逐格核对，阈值相等处理未说明。

- 主要短板：单帧单 token 压缩宣称序列长度优势却未提供 RTF、前瞻、帧延迟及测试硬件实测，真实推理代价无法核验。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
