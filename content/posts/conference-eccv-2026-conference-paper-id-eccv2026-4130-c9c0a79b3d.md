---
title: "Precise Video-to-Audio Generation with Cross-Modal Alignment in Latent Space"
date: 2026-11-29
draft: false
description: "针对无声视频配音需同时保证语义与同步而现有路线或丢时间线索或依赖多阶段对齐器的问题，Flowley 以单阶段流模型内置渐进式软掩码注意力并辅以 SoundCap 重写字幕，在 VGGSound 上取得分布质量语义最佳且人工偏好占优，代价是对齐准确率仍次于特定对照且零样本语义差距明显。"
tags: ["注意力机制", "流匹配", "音频字幕生成", "视频到声音生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无声视频如何生成同步且语义相符的声音"
paper_digest_original_title: "Precise Video-to-Audio Generation with Cross-Modal Alignment in Latent Space"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4130"
paper_digest_workbench_source_sha256: "caacf739c082382fa096e5d546d4eb578dfedb5d08695824f52aa78e38cbbfd3"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4130"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4611.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "视频到声音生成"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对无声视频配音需同时保证语义与同步而现有路线或丢时间线索或依赖多阶段对齐器的问题，Flowley 以单阶段流模型内置渐进式软掩码注意力并辅以 SoundCap 重写字幕，在 VGGSound 上取得分布质量语义最佳且人工偏好占优，代价是对齐准确率仍次于特定对照且零样本语义差距明显。"
paper_digest_reader_sections: [{"heading":"无声视频配音为何既要语义对又要时间准","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单阶段流模型如何同时吃进画面与文字","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"渐进式软掩码怎样把音频帧钉到视频帧","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"切线时刻表与声音字幕器如何补齐训练信号","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"在 VGGSound 与零样本集上的胜负究竟成立在何处","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"窗宽与深度加权各自管什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"能用在何处与复现前必须核对什么","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["FPT Software AI Center, Vietnam"],"name":"Thanh V. T. Tran"},{"affiliations":["FPT Software AI Center, Vietnam"],"name":"Ngoc-Son Nguyen"},{"affiliations":["FPT Software AI Center, Vietnam"],"name":"Luong Tran"},{"affiliations":["FPT Software AI Center, Vietnam"],"name":"Long-Khanh Pham"},{"affiliations":["NVIDIA Corporation, USA"],"name":"Paarth Neekhara"},{"affiliations":["NVIDIA Corporation, USA"],"name":"Shehzeen Hussain"},{"affiliations":["FPT Software AI Center, Vietnam"],"name":"Van Nguyen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"863d339618b1a8b524a4f24c69f99e9384d4adaa536b2d7bb93fa3ac07ff1189","url":"/audio-research-portal/client/papers/2026-11-29/conference-c9c0a79b3ded114e102a9266/citation.bib"},"citation.json":{"sha256":"02dd15f9bf47ebd501e0623502d08f5f09b94d2a4b8d3cc42a2857904b2f2d9f","url":"/audio-research-portal/client/papers/2026-11-29/conference-c9c0a79b3ded114e102a9266/citation.json"},"citation.ris":{"sha256":"6bcb2fbf9c165b9678ca9bba6f7bb8838671cd3715acf52fa5e1b46ebefd0a4d","url":"/audio-research-portal/client/papers/2026-11-29/conference-c9c0a79b3ded114e102a9266/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2d662acb05debd151cf1c5570ce1bb4a8a8263a0f0610fe19a9d295255eb1400","url":"/audio-research-portal/client/papers/2026-11-29/conference-c9c0a79b3ded114e102a9266/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4130"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4130"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4611.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e935b93306db31b596f98da990d7051c9c6ea43a4ac54bf3b97db9162e7b4b3e"
paper_digest_api_reader_plan_sha256: "759cae9043d11b4e68e470509f0895cdbd53d37dca44811ebbe58ec1f5c91d46"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "92f73b40d59bfae8f3756cb9069c7359aab77418d3fdd1d0c5ef2dcd350fa9f8"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "692568dec1559eeffa7527dd7b7dac78ca09d8bb406b6d669a0d203b6d3e975a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "06c36c5216b450940220e2a7bd1b5038ef0a635ff843c16002fb62fe6b87d9b9"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "214dbe73d61fd82e6cc8efa175b87761b55e041ef9074b089f80bc206500f726"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 无声视频如何生成同步且语义相符的声音

> 英文题目：*Precise Video-to-Audio Generation with Cross-Modal Alignment in Latent Space*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4130`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4130) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4611.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Thanh V. T. Tran：FPT Software AI Center, Vietnam
- Ngoc-Son Nguyen：FPT Software AI Center, Vietnam
- Luong Tran：FPT Software AI Center, Vietnam
- Long-Khanh Pham：FPT Software AI Center, Vietnam
- Paarth Neekhara：NVIDIA Corporation, USA
- Shehzeen Hussain：NVIDIA Corporation, USA
- Van Nguyen：FPT Software AI Center, Vietnam

## 📌 核心摘要

**问题与瓶颈：** 视频到声音生成（video-to-audio, V2A）要求由无声视频与文本提示合成语义一致且时间同步的声轨。现有路线分为两支，一支将视觉特征转写为文本后调用预训练文本到音频模型，细粒度时间线索在文本瓶颈处丢失，难以还原敲击与飞溅等瞬态的起止时刻。另一支采用多阶段训练，先以回归或对比目标学习声学线索或对齐模块，再训练生成器，带来额外计算开销与延迟，且文本条件易压制视觉信息。近期联合多模态方法仍依赖外部预训练音视频对齐编码器或 onset 与能量预测器，同步能力外挂而非内建。同时 VGGSound 等数据集多为 6 词至 10 词短标签，缺乏面向声音的细粒度描述，限制语义保真。

**核心思路与方法架构：** 与最接近的联合多模态基线相比，Flowley 保留流匹配 Transformer 主干与多流融合思路，增量在于把同步约束写入注意力内部并以声音感知字幕补齐语义。视频以 8 FPS 采样并经 CLIP 逐帧编码为视觉序列，文本经 FLAN-T5 编码为至多 77 个词元，音频降采样至 16 kHz 并转为梅尔频谱，再经变分自编码器压缩为音频隐变量。5 个多流块对三路表示做联合注意力融合，10 个单流块聚焦音频主流并以可学习权重融合文本交叉注意力与视觉渐进式软掩码交叉注意力。掩码按音频与视频帧率比确定对齐中心，硬窗口外以余弦衰减核保留邻帧上下文，并随层深线性收缩为硬滑窗，全局时间步条件经自适应层归一化注入。推理从高斯噪声出发，以欧拉法 25 步积分结合 7.5 强度的分类器无关引导求解流场，再经解码与 BigVGAN 声码器重建波形。

**关键实验与核心代价：** 在 VGGSound 测试集取前 8 秒评测，Flowley 以 169M 参数在核音频距离（Kernel Audio Distance, KAD, 越低越好 ↓）上以 0.42 低于 MMAudio 的 0.57，在 Fréchet 音频距离（Fréchet Audio Distance, FAD, 越低越好 ↓）上以 7.65 低于 MMAudio 的 7.89，在 Inception 分数（Inception Score, IS, 越高越好 ↑）上以 18.25 高于 MMAudio 的 12.68，在 ImageBind 分数（ImageBind Score, IB-Score, 越高越好 ↑）上以 29.32 高于 MMAudio 的 28.09。对齐准确率（Alignment Accuracy, Align Acc, 越高越好 ↑）上 Flowley 为 89.37，低于 Frieren 的 97.13 且略低于 MMAudio 的 89.73，论文指出该指标骨干与部分基线共享视频编码器可能带来偏置。引入声音感知字幕器后，Flowley 的 KAD 从 0.42 变为 0.39，IS 从 18.25 变为 19.68，KL 散度从 1.57 变为 1.56，MMAudio 的 KAD 从 0.57 变为 0.39，FAD 从 7.89 变为 7.09。人工 A/B 偏好评测过滤低对齐、低分辨率与含人声样本后保留 30 个视频组成 180 对，由 20 名受试者各评 36 对共 720 人次，时间同步上对 MDSGen 胜率达 76%，对 MMAudio 与 Frieren 在高平局率下以微弱优势胜出，与模型指标背离，评测未使用 MOS 而以胜平负统计呈现。消融显示移除双路交叉注意力后各项指标全面回落，移除层间渐进系数后 IS 与对齐准确率下降，扩大硬窗口与衰减区则对齐准确率走低。零样本 Movie Gen Audio Bench 上 Flowley 以约 400 小时数据取得 7.74 的 IS，接近约 1M 小时数据的 Movie Gen Audio 的 8.01，加入字幕后以 8.18 反超，但语义与同步仍落后。论文未报告延迟、吞吐或显存实测，25 步积分成本未量化。

**适用边界与深读导览：** 结论成立前提为 8 秒 VGGSound 片段与 16 kHz 梅尔隐变量管线，未覆盖长视频、强噪声与开放域音乐场景，人工评测子集另过滤人声与低分辨率样本，外推至含语音与长视频受限。噪声感知提示缺失时字幕质量与音频质量均下降。项目页 <https://flowley-v2a.github.io> 可对照试听现象与基线差异。深究流匹配目标与掩码衰减形式可查下方方法概述，消融与零样本细节可查实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://flowley-v2a.github.io> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 无声视频配音为何既要语义对又要时间准

视频到音频生成的输入是无声画面序列与可选文字提示，输出是与画面内容相符且逐帧同步的波形。教学例子：设想一段敲门镜头，理想配音应在手触门的瞬间发出闷响，若延迟半秒或音色变为犬吠，观众会立刻察觉违和。因此任务同时考核语义一致与时间同步，任何单方面的优化都无法满足影视拟音的需求，分布贴合与主观听感缺一不可。

第一类主流路线先把画面转成文字，再调用冻结的文本到音频模型。该做法能借用大规模文本音频预训练的语义能力，却在转写一步丢掉细粒度时间线索。当文字提示主导生成时，模型难以恢复敲击与溅水等瞬态事件的起止时刻，同步精度天然受限，原文指出其默认图文完全对齐会进一步放大偏差，视觉信息反而被弱化。

第二类路线采用多阶段训练，先用回归网络、起始点检测器、能量抽取器或对比目标抽取声学线索，再训练生成器。流程常依赖外部预训练的音视频对齐模块，导致训练开销与运行延迟上升。同时现有数据集多仅提供 6 个词至 10 个词的简短标注，文字条件形同虚设，难以指导语义保真，跨模态不一致问题突出，引擎声误判为狮吼即是一例。

上述瓶颈共同指向一个缺口，能否用单阶段端到端训练直接学会帧级对齐，不再外挂专用对齐器，同时补齐富含声音细节的字幕，兼顾画面内与画面外声源。本文提出的 Flowley 与 SoundCap 正为填补该缺口而设计，前者重构注意力机制，后者重构文本条件，两者相互独立又可叠加使用。

#### 多流融合与单流精修的分工

Flowley 先以 5 个多流块联合处理音频隐变量、视觉特征与文本嵌入，再以 10 个单流块精修音频主路，实现融合与精修解耦。文本编码采用 FLAN-T5，视觉编码按每秒 8 帧抽帧并经 CLIP 得到帧级表示，音频则降采样至 16 千赫兹并经变分自编码器压缩为隐变量。全局条件经平均池化相加后由自适应层归一化注入，联合注意力中加入查询键归一化与旋转位置编码以稳定训练。

单流块内保留两条交叉注意力分支，分别对应文本语义与视觉同步，并以可学习权重调节两者比例。视觉分支采用渐进式软掩膜交叉注意力，按音频与视频采样率换算对齐中心，仅中心窗口保持全权重，邻域以余弦衰减核保留运动上下文，深层以层相关系数收缩淡出区，最终退化为硬滑动窗口。该设计把同步约束写进注意力本身，无需额外对齐器，也不增加标准注意力的计算量。

流匹配训练把噪声与目标隐变量按 \(x_t = t x_1 + (1-t) x_0\) 线性插值，学习目标为恒定速度 \(v_t = x_1 - x_0\)，损失为预测速度均方误差再加余弦方向监督，权重为 0.5。训练采用正切采样覆盖首尾时刻并预先匹配数据与噪声水平，推理从高斯噪声出发以欧拉法积分得到压缩梅尔谱，再经解码与声码器还原波形。训练时以 10% 概率遮蔽视觉或文本以支持无分类器引导。

#### 字幕增强的搭配原因

SoundCap 负责补齐文本条件的语义粒度，其分工与 Flowley 互补。训练时先由音视频大语言模型根据视频音频对与指令生成细粒度声音描述，再以该描述为真值微调视觉语言模型，推理时仅运行视觉语言模型即可推断画面内与画面外事件。原文采用音视频大语言模型生成真值并对 Qwen2.5-VL 微调 1 个轮次，且明确该重字幕步骤独立于 Flowley 单阶段训练。针对野外数据混杂背景声与人声，提示中加入噪声警示以避免学到错位样本。

该搭配的原因在于视觉易见事件与难从画面推断的画外事件需要不同来源，统一由音视频大语言模型撰写真值可消除分开抽取的模态错位，蓝色易见线索得以保留，红色难推断线索得以补全。新增作用是文本条件从短标签变为富含节奏与环境细节的描述，生成器在单流块文本分支中获得更强语义约束，而同步仍由视觉分支承担，两路权重自适应平衡，因而质量与同步可同时提升。

### 单阶段流模型如何同时吃进画面与文字

与依赖外部对齐模块的近期对照方法不同，Flowley 保留流匹配生成范式，改动集中在两处。一是把对齐能力内嵌到单流块的交叉注意力中，不新增专用编码器，推理时无额外计算。二是把文本条件从简短标签升级为声音细节字幕，由 SoundCap 一次性重写，不计为 Flowley 的额外训练阶段。音频降采样至 16 kHz 后转梅尔频谱，视频以 8 FPS 经 CLIP 抽帧，文本经 FLAN-T5 编码，声码器采用 BigVGAN。

为建立端到端数据流的整体印象，请先从下部 3 路输入出发，沿蓝色音频、黄色视觉与紫色文本箭头追踪多流块的联合融合，再进入单流块观察双路加权与条件注入，最后经求解器到达波形，建议先看图例区分实线与虚线，下图完整呈现该路径与声码输出位置。

[![原论文 Figure 1：(a) The proposed Flowley framework consists of two core modules.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7727427d3033/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7727427d3033/figure-1.png)

*论文图 1：多流联合融合与单流精修的整体框架及条件注入与声码输出路径（原论文 Figure 1）。*

像素显示左栏为整体，中栏为多流块，右栏为单流块，左下图例区分蓝色音频流、黄色视觉流、紫色文本流与灰色条件流，实线表示训练与推理共用，虚线表示仅推理。中部联合注意力拼接 3 路序列，右侧以可学习权重平衡文本交叉注意与视觉软掩码注意，顶部经调制投影后由常微分方程求解器输出压缩梅尔频谱，再经变分自编码器解码与声码合成波形，各分支指向无例外。

以 1 秒样本贯穿为例，1 秒 16 kHz 波形含 16,000 个采样，经梅尔变换与变分自编码器压缩为隐变量，原文未披露其序列长度与瓶颈维度。同期视频以 8 FPS 得到 8 帧特征，文本截断至 77 个词元以内。噪声与隐变量线性插值构成训练点，先经 5 层多流块联合融合，再经 10 层单流块精修并预测速度场，最终以 25 步欧拉积分解码为波形，全局条件经池化相加后注入各层。

### 渐进式软掩码怎样把音频帧钉到视频帧

标准交叉注意力允许每个音频查询关注全部视频帧，远距离误配会引入错位。为此 Flowley 为每个音频位置 \(i\) 计算对齐中心 \(j_c\) ，取视频帧率与音频帧率之比映射后截断，距离 \(d\) 为绝对帧差。硬窗 \(ω\) 内权重为 1 ，衰减区 \(δ\) 内以余弦核从 1 平滑降至 0 ，区外为 0 ，再经层相关系数 \(β\) 加权，取对数后加入注意力对数几率，避免直接丢弃邻帧上下文。

系数 \(β\) 随层深线性减小，首层为 1 而末层为 0 ，使浅层保留较宽上下文以纠正对齐误差，深层收敛为硬滑动窗以锁定最紧邻帧。更新量为文本分支与视觉分支的凸组合，权重为可学习的 \(α\) ，兼顾语义与同步，且掩码以加法形式出现，不增加标准注意力的二次复杂度，原文强调零额外计算。

为理解由宽到窄的渐进过程，请先看横轴偏移距离从 1 至 10 与纵轴掩码值从 0 至 1 的对应关系，再对比第 0 块至第 9 块曲线的整体高低与衰减斜率，注意末块趋零的形态，正式实验取更小的衰减区，但趋势相同，下图展示示例参数下的形态与层间排序。

[![原论文 Figure 2：Mask values within the fade region of the progressive soft-mask M across all N2 = 10…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7727427d3033/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7727427d3033/figure-2.png)

*论文图 2：10 个单流块中软掩码随音视频偏移与层深的衰减曲线（原论文 Figure 2）。*

像素横轴为 \(d\) 从 1 至 10 ，纵轴为掩码值从 0.0 至 1.0 ，图例含第 0 块至第 9 块共 10 条曲线。第 0 块在偏移为 1 处接近 0.98 并随距离单调下降至 10 处归零，第 9 块全程贴近零线，中间各块严格按层序由高到低排列，无交叉例外。该图采用 \(ω\) 为 0 、\(δ\) 为 10 的示意设置，与正式实验的 \(δ\) 为 4 不同，但由宽到窄的趋势一致。

该设计把同步偏置写进注意力本身，正式实验取 \(ω\) 为 0 、\(δ\) 为 4 ，仅允许对齐帧全权重通过。消融显示增大窗口会拉低同步分数而质量相对稳定，表明掩码主要约束时间维度。原文完整 Table 2（本精简表未列出）包含全部 \(ω\) 与 \(δ\) 组合，本精简表仅展示部分取值，默认行对应同步最高。

### 切线时刻表与声音字幕器如何补齐训练信号

训练目标为流匹配均方误差加速度方向余弦距离，权重为 0.5 。对数正态时刻表虽强调中间时刻，却在 0 与 1 端点密度归零，Flowley 改用切线采样，使端点仍有覆盖并配合数据噪声对齐加速收敛。训练时以 10% 概率遮蔽视觉或文本，以支持推理时的无分类器引导，引导强度为 7.5 。

VGGSound 多为野外采集，背景人声与无关噪声较多，简短标签无法区分。SoundCap 先用音频视觉大模型同时听看完整片段，生成兼顾画面内溅水与画面外音乐欢呼的细粒度字幕，再以该字幕为真值微调仅见画面的视觉语言模型 1 个周期，损失为负对数似然。推理时仅运行该视觉模型，提示中加入噪声警示以抑制错位学习。

为看清真值如何从音视频共同产生又如何蒸馏到纯视觉模型，请对照上分支同时听看的生成与下分支仅见画面的训练推理分工，并注意红蓝标注分别对应难易不同的声事件，建议先看左右输入，再追踪中间投影与语言模型的连接，下图给出完整分工与损失位置及冻结标识。

[![原论文 Figure 4：Overview of SoundCap’s ground-truth generation, training, and inference pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7727427d3033/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7727427d3033/figure-4.png)

*论文图 4：声音字幕器的真值生成与视觉模型微调及推理流程（原论文 Figure 4）。*

像素上部为真值生成，下部为训练与推理。左侧波形与胶片同时进入音频视觉大模型，输出示例字幕中溅水标蓝表示易从画面推断，音乐与人群欢呼标红表示难从画面推断。下方视觉编码器与文本嵌入器经投影进入语言模型，以交叉熵拟合上部真值，雪花图标表示冻结，火焰图标表示可训练，箭头均指向预测字幕，无缺失分支。

推理从高斯噪声出发，以欧拉法 25 步积分速度场，文本最长 77 个词元，多流 5 层与单流 10 层隐维度均为 512 。SoundCap 为可选一次性重字幕，不计为 Flowley 的多阶段训练，符合单阶段主张。该执行路径未披露延迟与显存，原文仅给出步数与引导强度，显存与吞吐需实测。

### 在 VGGSound 与零样本集上的胜负究竟成立在何处

评测统一取 VGGSound 约 200,000 个 10 秒片段的前 8 秒，分布匹配用 Fréchet 音频距离与核音频距离及 KL 散度，质量用 Inception 分数，语义用 ImageBind 与 LanguageBind 余弦相似度，同步用对齐准确率。参数量不含编码器解码器与声码器，标记区分复现官方脚本、作者提供样本与重训练 3 种来源，方向以箭头为准。下表列出主要对照方法在测试集的分布与质量表现。

| KAD↓ FAD↓ KL↓ | IS↑ | IB-Score↑ | LB-Score↑ | Align Acc↑ |
| --- | --- | --- | --- | --- |
| Frieren [53]† 159M 1.27 12.8 2.82 | 12.02 | 22.45 | 19.09 | 97.13 |
| MDSGen [37]† 131M 5.33 39.68 2.85 | 6.87 | 17.75 | 19.05 | 91.70 |
| VinTAGe [23]† 1.32B 1.08 17.88 2.15 | 17.34 | 21.10 | 21.51 | 67.11 |
| MMAudio [7]⋄ 157M 0.57 7.89 1.91 | 12.68 | 28.09 | 21.98 | 89.73 |

在所展示的精简子集中，分布三项以 MMAudio 最小，质量以 VinTAGe 的 17.34 最高，语义两项以 MMAudio 的 28.09 与 21.98 最高，同步以 Frieren 的 97.13 最高，无一行包揽全部。原文完整 Table 1（本精简表未列出）另含 Flowley 行，正文报告其核音频距离为 0.42 ，较次优的 0.57 提升 26.3% ，Inception 分数为 18.25 ，语义两项居首，同步仅次于 Frieren 。原文指出后者与评测共用编码器可能带来偏差，需结合人工听测判断。为弥补模型指标与感知的偏差，原文过滤低对齐低分辨率与含人声样本，抽取 30 个视频构成 180 组对照，由 20 位参与者每组评 4 次共 720 条反馈，下图展示三维度偏好。

[![原论文 Figure 5：Human preference comparison between Flowley and competing methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7727427d3033/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/7727427d3033/figure-5.png)

*论文图 5：人工三维度偏好中 Flowley 对照各方法的胜平负分布（原论文 Figure 5）。*

像素分三列对应音频质量、语义对齐与时间对齐，每行堆叠深色胜、中色平与浅色负并标注数值。Flowley 对照 MDSGen 在三列胜率分别为 74.7% 、76.0% 与 76.0% ，对照 VinTAGe 时间胜率达 85.5% ，优势明显。对照 Frieren 与 MMAudio 时胜率降至 36.7% 至 18.7% ，平局高达 43.3% 至 66.7% ，仍以胜多于负收场，其中时间对照 MMAudio 仅 18.7% 胜、66.7% 平、14.6% 负。该人工结果与模型同步分数排序背离，且未报告方差与置信区间，失效案例原文未披露。

### 窗宽与深度加权各自管什么

为检验软掩码窗宽的影响，原文固定其余设置并扫描硬窗与衰减区的多种组合，重点观察同步分数是否随窗口扩大而下降，以及质量与语义是否保持稳定，下表给出同一硬窗下部分衰减区取值的质量语义与同步分数，默认行为同步最优，本精简表仅展示其中一组，便于对比趋势。

| ω δ | IS↑ | IB-Score↑ | Align Acc↑ |
| --- | --- | --- | --- |
| 0 | 17.85 | 28.84 | 88.56 |
| 2 | 18.18 | 29.21 | 88.37 |
| 4 | 18.25 | 29.32 | 89.37 |
| 8 | 18.27 | 29.34 | 88.02 |

在所展示行中，衰减区为 8 时 Inception 分数达 18.27 与语义达 29.34 略高，衰减区为 4 时同步达 89.37 为最高，增大窗口总体拉低同步而质量相对稳定。原文完整 Table 2（本精简表未列出）包含全部组合，本精简表仅展示同组部分取值。深度加权的作用见下表，该表完整展示有无层相关系数的对比，无裁剪行列。

| β | KAD↓ | IS↑ | IB-Score↑ | Align Acc↑ |
| --- | --- | --- | --- | --- |
| ✗ | 0.42 | 17.78 | 29.53 | 88.62 |
| ✓ | 0.42 | 18.25 | 29.32 | 89.37 |

该完整子集显示有无 \(β\) 时核音频距离同为 0.42 ，引入 \(β\) 后 Inception 分数从 17.78 升至 18.25 ，同步从 88.62 升至 89.37 ，但语义从 29.53 微降至 29.32 ，未形成全列最优，说明深度渐进主要改善质量与同步。原文完整 Table 3（本精简表未列出）进一步报告双路交叉注意的取舍，移除两路会全面下降，文本分支保语义而软掩码保同步。下表检验字幕噪声处理，该表完整无裁剪。

| Method | KAD↓ | IS↑ | IB-Score↑ | Align Acc↑ |
| --- | --- | --- | --- | --- |
| Flowley | 0.42 | 18.25 | 29.32 | 89.37 |
| + SoundCap w/o noise conditions | 0.45 | 15.16 | 29.61 | 87.13 |
| + SoundCap w/ noise conditions | 0.39 | 19.68 | 30.07 | 90.02 |

该完整子集显示含噪声条件的 SoundCap 在四列全面居首，核音频距离为 0.39 ，Inception 分数为 19.68 ，语义为 30.07 ，同步为 90.02 ，而无噪声条件时质量跌至 15.16 且同步降至 87.13 ，印证野外数据需显式警示。无噪声条件的质量降幅达 16.9% ，与正文描述一致。零样本泛化见下表，该表同样完整展示三行对比。

| Method | Params | Data(h) | IS↑ | IB-Score↑ | Align Acc↑ |
| --- | --- | --- | --- | --- | --- |
| Movie Gen Audio | 13B | O(1M) | 8.01 | 35.86 | 64.33 |
| Flowley | 169M | ∼400 | 7.74 | 23.65 | 59.28 |
| + SoundCap | 169M | ∼400 | 8.18 | 25.78 | 61.07 |

该完整子集显示 Movie Gen Audio 以 13B 参数与 O(1M) 小时数据在语义 35.86 与同步 64.33 居首，Flowley 以 169M 参数与约 400 小时数据在质量上以 8.18 反超 8.01 ，同步以 61.07 接近但仍落后 3.26 个百分点，语义差距更大，原文归因于训练数据覆盖有限。该对比未报告方差与人工听测，同步与语义结论仅限模型指标，且未评测长尾罕见事件。

### 能用在何处与复现前必须核对什么

结论成立依赖 8 秒剪辑与 VGGSound 分布，野外噪声与人声已被人工过滤部分排除。对齐准确率与语义分数均为模型代理，前者与部分对照方法共用编码器，原文已提示可能高估，后者与人工偏好存在背离，人工部分仅 30 个视频与 720 条反馈且未报告置信区间，统计稳健性有限，因此跨集泛化与长期稳定性仍需更多样本验证。

延迟吞吐显存与实时系数原文未披露，25 步欧拉法与 7.5 的无分类器引导强度的实际成本未知，该成本缺失使跨方法效率对比难以成立。零样本中语义差距显著，表明小数据训练难以覆盖合成评测的多样内容。画外音恢复依赖字幕质量，若提示缺失噪声警示，质量会明显回落，含语音场景仍被排除在主观评测之外，部署前需补测。

代码权重数据是否公开与许可原文未披露，项目页链接本次为第三方引用且可访问，不代表作者已开源，是否可直接运行原文未披露。补充材料提及采样推导与提示词及定性示例，可对照试听页感受同步与语义差异，但不虚构听感。若追求同步与质量且能接受一次重字幕开销，可选 Flowley 加 SoundCap，若看重跨域语义覆盖，则需更大数据或更强文本编码。

#### 训练与评测条件的边界

Flowley 采用 5 个多流块与 10 个单流块，隐维度为 512，注意力头为 8 个，前馈倍率为 4 倍，丢弃率为 0.1，文本截断为 77 个词元。流匹配权重为 0.5，硬窗口为 0，淡出区为 4，推理以欧拉法走 25 步并以 7.5 的无分类器引导强度采样。训练采用约 200,000 个 10 秒片段的 VGGSound，统一取前 8 秒，对照 7 种同期方法并以分布距离、质量分数、语义分数与对齐准确率四维评价。

主观评测先过滤低语义分、低分辨率与含人声样本，低分辨率指不高于 360p，再随机抽取 30 个视频构成 180 对成对比较。20 名受试者每人评 36 对，每对被独立评价 4 次，共得 720 条反馈。该设计缓解了测试集噪声，却也收窄了分布，含语音与复杂混响场景的结论外推受限，且未报告置信区间半宽，细微胜负需谨慎解读。

四维评价各有分工，分布距离以 PANNs 为嵌入计算音频距离与核距离并以 PaSST 计算散度，刻画生成与真实统计贴合度，质量分数以 PANNs 分类计算清晰度与多样性，语义分数以 ImageBind 与 LanguageBind 余弦均值刻画视听内容一致，对齐准确率刻画时间相干。参数量均剔除特征编码器与解码声码器，复现、作者样本与重训练 3 种来源已在原表标注，因而跨行比较须在同条件同指标方向下进行。

#### 零样本与噪声条件的启示

零样本合成评测上，大模型参数为 13B，数据为 1000000 小时量级，质量分数为 8.01，语义分数为 35.86，对齐准确率为 64.33%。Flowley 参数为 169M，数据约 400 小时，质量分数为 7.74，语义分数为 23.65，对齐准确率为 59.28%。加入字幕增强后，质量分数为 8.18，语义分数为 25.78，对齐准确率为 61.07%。以约 77 分之 1 的参数与约 2500 分之 1 的数据追平质量并反超，语义差距仍大，说明小数据难以覆盖合成集的多样内容。

噪声警示的作用在消融中得到验证，不含警示时质量分数由 18.25 降至 15.16，降幅为 16.9%，对齐准确率降至 87.13%，分布距离升至 0.45。含警示则分布距离优化至 0.39，质量分数为 19.68，语义分数为 30.07，对齐准确率为 90.02%。渐进掩膜的硬窗口与淡出区主要影响同步，质量与语义保持稳健，去除层相关系数后质量与同步一同回落，证实由宽到窄的收缩对精细同步不可或缺。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频降采样至 16 kHz 后转梅尔频谱并经变分自编码器压缩，视频以 8 FPS 抽帧并经 CLIP 编码，训练与评测取每段前 8 秒，声码器为 BigVGAN，隐变量帧率与维度及前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：在 VGGSound 约 200,000 个 10 秒片段上训练并评测，取前 8 秒，零样本评测用 Movie Gen Audio Bench，字幕增强用 video-SALMONN 生成真值并微调 Qwen2.5-VL 1 个周期
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量以及训练步数与耗时，推理硬件同样未披露
- **核心超参数与配置**：5 个多流块与 10 个单流块，隐维度 512，8 个注意力头，前馈扩展 4 倍，丢弃率 0.1，文本最长 77 个词元，速度方向损失权重 0.5，对齐窗为 0，衰减区为 4，欧拉求解 25 步，无分类器引导强度 7.5，训练时以 10% 概率遮蔽视觉或文本
- **推理速度与部署开销**：模型参数量 169M 且不含编码器解码器与声码器，欧拉求解 25 步并用 7.5 强度引导，延迟吞吐显存与 RTF 原文未披露
- **开源产物与协议状态**：原文未披露代码权重数据是否公开与许可，文中项目页链接本次归属为第三方引用且可访问，不代表作者已开源，是否可直接运行原文未披露
- **附录与补充材料要点**：补充材料提及切线采样推导噪声对齐细节提示词设计与定性示例，失效案例与许可限制原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4130`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4130) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4611.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Flowley以169M参数在VGGSound上KAD 0.42、FAD 7.65、IS 18.25全面领先157M MMAudio并超越约8倍参数VinTAGe。

- 核心优势：表2六行直接消融验证双路交叉注意力与渐进掩码分工，移除层间渐进系数后IS与对齐准确率同步下降。

- 核心优势：仅约400小时数据零样本IS达7.74接近约1M小时13B模型，加入SoundCap后以8.18反超且可迁移至MMAudio。

- 主要短板：人工评测仅30个过滤后视频组成180对共720人次，未报告MOS分值与置信区间及盲测协议，无法核对主客观一致性。

- 主要短板：论文未报告延迟吞吐显存或RTF实测，欧拉法25步积分成本未量化，高效单阶段主张仅停留于口头声称。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
