---
title: "Towards End-to-End Conversational Multi-Talker Speech-to-Speech Translation"
date: 2026-12-21
draft: false
tags: [语音到语音翻译, 端到端学习, 自回归模型, 数据集, 跨语言]
categories: [论文速递]
description: "COMUS 把说话人档案与带说话人标签的语义标记放进同一次自回归生成，在真实会议翻译、音质、重叠语音和人工听测上取得优势，但长对话仍受文本收益不足和语音标记序列过长的限制。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.30247"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "完整会议录音如何直接转成保留说话人身份的目标语音：COMUS 的方法、证据与边界"
paper_digest_original_title: "Towards End-to-End Conversational Multi-Talker Speech-to-Speech Translation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.30247v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.30247v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.30247v1.pdf"
paper_digest_version_manifest_sha256: "de17ae6cd0988150d157e86a3e3670ea86b2dcc3fb9124122308319084b54981"
paper_digest_primary_task: "语音到语音翻译"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-to-speech-translation","label":"语音到语音翻译"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"setting","id":"setting.cross-lingual","label":"跨语言"}]
paper_digest_primary_method: "端到端学习"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "COMUS 把说话人档案与带说话人标签的语义标记放进同一次自回归生成，在真实会议翻译、音质、重叠语音和人工听测上取得优势，但长对话仍受文本收益不足和语音标记序列过长的限制。"
paper_digest_reader_sections: [{"heading":"完整会议录音中的谁在何时说、跨轮语义与同一嗓音为何不能被分段切开","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"共享说话人索引把全局档案与逐轮语义标记接入同一次自回归生成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从一秒录音到逐轮语音：时间分辨率、说话人档案与 BiCodec 解码的数据流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"合成对话规模化监督与半真实会议适配的两阶段训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"真实双人会议上的说话人归属翻译、语音质量与分离误差","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"解码模式、阶段训练与说话人数扩展分别能解释哪些差异","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"长对话的输出预算、语音标记负担与复现条件界定了收益边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The University of Texas at Dallas, USA"],"name":"Haoyuan Yang"},{"affiliations":["Amazon, USA"],"name":"Dongmei Wang"},{"affiliations":["Amazon, USA"],"name":"Yang Liu"},{"affiliations":["Amazon, USA"],"name":"Xiaohang Sun"},{"affiliations":["Amazon, USA"],"name":"Fanjie Kong"},{"affiliations":["Amazon, USA"],"name":"Zhu Liu"},{"affiliations":["Amazon, USA"],"name":"Rohith Mysore Vijaya Kumar"},{"affiliations":["Amazon, USA"],"name":"Yuzong Liu"}]
paper_digest_abstract_sha256: "9154df8b3a698dc6a6e85959c586fa521e852f8f55a10f4100773e21e8f4742c"
paper_digest_sidecars: {"citation.bib":{"sha256":"d03dd122c0ed1c6d1e1eb2fa9a2bfebc9c3a91c58a50d3920653669abf6a0b36","url":"/audio-research-portal/client/papers/2026-12-21/2612-30247/citation.bib"},"citation.json":{"sha256":"2d3d55f967b26dc95c756ab00d408e85f09adccda0b306b8730fb81270679b87","url":"/audio-research-portal/client/papers/2026-12-21/2612-30247/citation.json"},"citation.ris":{"sha256":"5ee7d423f849162768861c2d871c99fee168e7208b2e643e4b530d63c0df324b","url":"/audio-research-portal/client/papers/2026-12-21/2612-30247/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c193dade6d01fac12abe22441b5f8f5bcaf1afda31a737d9cb5629aaa9147510","url":"/audio-research-portal/client/papers/2026-12-21/2612-30247/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ca97151471000d7c53bf3c41da506808fb0d75f45f70f5f725c883730bde639b"
paper_digest_api_reader_plan_sha256: "13597da515edb82b5ee45000999686e3d0dbaeefb04f10a5c4913e46e7e7e183"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "220972771cefb6c0c2e43e394289cfb2d16521551302dcb3ee9bea0f17458bf6"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a302e45dec74c0a10dd721e27d5458e49e5e6988bbc2540011bb91ddf30e9bd5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fa773192c1d71e5c8793d9c8b79d52caf104354b40816ae086a94fdcfeca8272"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "62293268421bc47e307c9c1e926e295318dba0cb8152d2d93a9c9569161b5f4d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 完整会议录音如何直接转成保留说话人身份的目标语音：COMUS 的方法、证据与边界

> 英文题目：*[Towards End-to-End Conversational Multi-Talker Speech-to-Speech Translation](https://arxiv.org/abs/2612.30247v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 6.9/10 | 技术严谨 6.9/10 | 实验充分 7.2/10 | 清晰度 7.2/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 4.8/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Haoyuan Yang：The University of Texas at Dallas, USA
- Dongmei Wang：Amazon, USA
- Yang Liu：Amazon, USA
- Xiaohang Sun：Amazon, USA
- Fanjie Kong：Amazon, USA
- Zhu Liu：Amazon, USA
- Rohith Mysore Vijaya Kumar：Amazon, USA
- Yuzong Liu：Amazon, USA

## 📌 核心摘要

**问题与瓶颈：** 多说话人会话语音到语音翻译不仅要把每句译成目标语语音，还要在整段录音内恢复谁在何时说话、保持跨轮语义，并让同一说话人在各轮及跨语言时保持音色一致。完全级联系统把分离、识别、翻译和合成串起来，误差会逐级传播；逐轮翻译看不到对话上下文，逐轮选定声音也容易造成音色跳变。重叠语音和噪声进一步把声学归属与语义内容纠缠，使“先分离再翻译”的流水线在边界处放大错误。

**核心思路与方法架构：** 核心洞察是把说话人归属、上下文翻译和音色保持放在同一条自回归生成链中，而不是依赖外部日志与分离前端。COMUS 基于 Qwen3-Omni，由 COMUS-Dec 改造 Thinker：整段混合录音先经音频编码器与对齐器形成听觉表征，再由 Thinker 在单条词元流中联合预测文本、说话人标签和 BiCodec 语音词元，并以单流语音生成替换原来的多词元语音生成模块。模型为每个发现的声音预测一组 speaker-profile 词元，各轮带说话人标签的语义词元通过共享索引绑定该声音，使说话人轮次、译文与目标音色在同一次生成中对应起来。训练上，Phase A 先以显式转写和译文监督建立组件映射，联合 Phase B 再混合会话翻译、说话人归属与语音生成任务；CoM 模式保留中间文本，Direct 模式省略显式文本而直接生成语音词元，依赖 Phase A 的监督学会隐式映射。联合训练完全微调 Thinker，音频编码器和对齐器保持冻结，真实会话适配则使用模式特定的 LoRA；训练在 H200 和 H100 GPU 上进行。为训练该模型，作者构建 SODA-SoulX，包含大规模全合成英中平行对话与保留真实源端声学的半真实对话，合计约 26K 小时。

**关键实验与核心代价：** 在 AMI、AliMeeting 等真实会话上，摘要报告 COMUS 的说话人归属 ASR-BLEU 为 31.9 / 20.4（英→中 / 中→英），优于多数级联基线；重叠语音上为 31.6 / 27.1，而加 SepFormer 前端的 SD+UniSS 为 10.7 / 11.4，较该对照系统的说话人日志错误率（DER）相对降低 46.0% / 82.1%。其预测语音质量评分（UTMOS）3.38 / 3.79 在两个方向均最高，说话人相似度 0.82 / 0.89 距最佳基线不超过 0.01，但相对同基座文本输出强系统仍低约 3 说话人归属 BLEU（SAtBLEU，差值 2.7–3.4 / 2.8–3.2，依系统而定）。18 名听者的 20 段短对话评测中，COMUS 的说话人轮次正确率 0.92，明显高于两条级联的 0.44–0.45，总体质量 3.52 高于级联的 2.41–2.63，与 Qwen3-OmniFT+TTS 的 3.55 统计相当（最大差 0.08）。代价在于同基座文本输出系统在客观翻译指标上仍占优，且联合生成文本与语音增加学习与生成负担，语音词元主导输出序列时，长序列偶有轮次漏说。

**适用边界与深读导览：** 评测以英中双人会议为主，扩展到三、四人时说话人归属变差，四人输出中有些把四人压成三个索引；长对话差距扩大，最长四分位上 Qwen3-OmniFT+TTS 的语音 SAtASR-BLEU 分别高出 COMUS 9.6 / 4.9，至少一轮未生成语音的会话比例升至 20% / 14%。目标语音和评测参考译文大量依赖合成系统与大模型，人工听测只覆盖 10–35 s，长对话差距是否可听仍未确认；实时流式、开放域长对话和更多说话人的部署表现也尚未在本评测验证。演示样例见 <https://demopage-1.github.io/s2st-rebuttal-samples/> ，深读时应重点核对 speaker profile 的绑定、文本—语音目标竞争以及数据合成对结论适用范围的影响。

## 🔗 开源与复现资源

- 论文所列链接：<https://demopage-1.github.io/s2st-rebuttal-samples/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 完整会议录音中的谁在何时说、跨轮语义与同一嗓音为何不能被分段切开

多说话人会议的语音翻译以整段会话为对象，需要把连续录音中的语义、轮次和音色一起传到目标语。源录音是一整段未分段音频，同一说话人会反复出现，前后轮次存在指代、问答和语气衔接，录音还可能带有混响、背景噪声或 2 人同时说话。翻译既要保留语义和轮次结构，也要让同一源说话人在各轮译文中保持同一嗓音；推理输入仅含原始录音，说话人标签、轮次边界、转录、译文和参考声音都由模型自行推断。

传统级联路线先做说话人分离与分段，再逐段完成自动语音识别、机器翻译和文本转语音，必要时在前后加入语音增强或语音分离。混合路线同样先分段，再用单说话人语音到语音翻译模型处理每一段。这两条路线都把完整会话拆成相互独立的局部任务：前级边界或识别错误会传到翻译和合成，逐段翻译难以利用其他轮次的信息，各段单独估计音色会造成同一说话人的声音漂移。

从物理过程看，重叠语音意味着同一时刻有两个声源；从统计建模看，模型既要跨轮保持说话人身份，又要按正确轮次分配译文内容。若目标端直接生成语音，还需处理随会话时长增长的离散语音标记序列。与此同时，具有一致跨语言音色的成对对话语音远比单语录音难收集，监督数据因此成为另一瓶颈。

COMUS 将上述三个问题放入同一模型联合建模：从完整录音自动发现说话人数，为每名说话人生成一次可复用的说话人档案，按轮次生成带说话人索引的目标语义标记，再由语音编解码器解码成目标语音。该设计省去外部说话人分离或语音分离阶段；它在小规模真实域适配后的适用范围，则由后续实验与长对话分析界定。

### 共享说话人索引把全局档案与逐轮语义标记接入同一次自回归生成

COMUS 建立在 Qwen3-Omni-30B-A3B 之上，保留并冻结其音频 Transformer（AUT）和音频对齐器，只调整 Thinker。为了输出语音表示，模型词表由 151,676 扩展到 163,976，新增 4,096 个 BiCodec 全局标记、8,192 个语义标记及必要的边界和语言控制标记，输入嵌入和输出预测头随之扩展。它用单一流 BiCodec 标记替换原来的多标记语音预测，原文报告每帧预测标记数约减少 75%。

一次自回归输出的骨架是：先给说话人数；在不同模式下，可再给源语转录、目标语翻译及其时间戳和说话人标签；随后按说话人逐个生成全局标记序列 \(g_k\) 作为档案；最后逐轮生成说话人索引 \(z_i\) 与该轮语义标记序列 \(u_i\)。同一索引把源语中的说话人归属与目标语中的嗓音条件绑定起来：同一说话人复用同一份 \(g_k\)，不同轮次则更换 \(u_i\)。

下面的路线对照图给出三类做法的差别，可先看级联与混合路线如何依赖分段，再看 COMUS 如何由发现说话人直接走到语音解码。

![原论文 Figure 1：Comparison of cascaded and end-to-end approaches to multi-talker conversational S2ST.](/audio-research-portal/images/papers/2612.30247/figure-1-f6597b28766ff38d.png)

*论文图 1：级联、混合与端到端三条多说话人语音翻译路线的对照示意（原论文 Figure 1）。*

图中级联路线经过说话人分离与分段、自动语音识别、机器翻译、文本转语音和轮次拼装；混合路线把识别与翻译交给单说话人语音到语音翻译模型；COMUS 则把发现说话人、产生说话人标记与带说话人标签的语义标记、解码目标语音连成一条端到端路径。

3 种解码模式共享模型结构、目标表示和说话人绑定方式，差别只在输出中保留多少中间信息。CoM 生成说话人数、带标签和时间戳的源语转录、带说话人归属的目标语翻译，再生成语音标记；Direct+SD 保留说话人数和带时间戳的源语说话人标签；Direct 保留说话人数。CoM 的中间文本带来更高的可解释性和训练支架强度，Direct 的序列更短；三者共用同一网络，并按模式分别训练输出结构。

### 从一秒录音到逐轮语音：时间分辨率、说话人档案与 BiCodec 解码的数据流

原文对输入录音采样率、通道数、声学前端输出帧率和隐藏维度均未给出数值，这些项目留作待补规格。能够确定的规格是：训练对话的轮次时间戳分辨率为 10 ms，BiCodec 在输出侧把每名说话人的声音压缩成 32 个全局标记，并以 50 Hz 产生该轮语义标记。

用一个 1 s 源录音作教学性追踪：冻结的音频前端把整段录音送入 Thinker，源端内部表示的具体形状留待补充；模型先判断说话人数。1 s 在 10 ms 分辨率下对应 100 个时间刻度，这只界定了轮次边界可达的时间粒度；模型实际按说话人轮次组织输出，粒度高于逐刻度标记。若目标轮次恰为 1 s，50 Hz 语义流对应 50 个 \(u_i\)；若对话有 2 名说话人，则 2 名说话人各需 32 个全局标记，共 64 个。隐藏状态、注意力头和嵌入维度仍属未披露项。

BiCodec 解码时，第 \(i\) 轮的输出语音由对应说话人的全局档案与该轮语义标记共同决定，对应原文的 \(D(g_{z_i},u_i)\)。全局标记承担跨轮稳定音色，语义标记承担该轮说了什么；同一说话人的轮次反复出现时可持续复用该档案，每轮只更新语义标记。训练时目标语音及其 BiCodec 标记保持干净，混响、噪声或重叠加在源录音侧；推理时目标轮次长度由生成的语义标记数列决定。

下面的流程把源音频理解、说话人档案预测、说话人归属语义生成和解码展开，并同时列出 3 种模式保留的字段。

![原论文 Figure 2：Overview of speaker-attributed conversational generation in COMUS.](/audio-research-portal/images/papers/2612.30247/figure-2-09fa4f3091e34de4.png)

*论文图 2：从完整录音到说话人档案、逐轮语义标记及目标语音的解码流程（原论文 Figure 2）。*

从流程可见，全局说话人档案先按说话人生成一次，随后各轮只输出说话人索引与语义标记，彩色连线表示索引绑定；最右端解码器把这两类信息合成为带同一嗓音的目标语音。3 种模式都在说话人数之后汇入相同的档案与语义标记生成路径。

这种职责划分决定了输出顺序：全局档案先于逐轮语音生成；若先逐轮生成语音而尚未确定全局档案，模型就难以复用同一说话人的固定音色。共享词表让说话人索引、全局标记、语义标记和文本都在同一个自回归序列中出现，BiCodec 在序列末尾按索引取对应档案。代价是，语义标记以 50 Hz 计，长会话会挤占与转录和翻译共享的输出预算。

### 合成对话规模化监督与半真实会议适配的两阶段训练

#### 对话、平行嗓音池与源侧增强

全合成部分从 SODA 英语双人对话出发，整段翻成中文并判断是否需要口语化改写，同时保留轮次顺序、说话人标签和一一对应关系。中文嗓音池用 CAM++ 语句嵌入构造：先在 \(k=50\)、余弦相似度 >0.75 的近邻图上用 Leiden 得到 36,268 个社区，再对较大社区做阈值 0.75 的全连接层次聚类得到 73,832 个子簇，最后合并余弦相似度 >0.85 的子簇，得到 6,108 个嗓音簇，其中 2,238 女、3,870 男。UniSS 为每个中文嗓音生成匹配的英语参考，SoulX-Podcast 再按对话文本和双语嗓音渲染两个语言版本。

![原论文 Figure 4：Construction of the fully synthetic component of SODA-SoulX.](/audio-research-portal/images/papers/2612.30247/figure-3-9cb749377b7b5335.png)

*论文图 3：合成对话数据的翻译口语化、平行嗓音池与多说话人语音渲染流程（原论文 Figure 4）。*

图中把这条数据构造链分成三步：先由 SODA 英语对话完成翻译、口语化与性别推断，再在中文语音池上通过说话人嵌入、Leiden 社区发现、层次聚类和合并得到 6,108 个嗓音簇，并由 UniSS 建立配对英语参考。最后一列把双语对话与平行嗓音池送入 SoulX-Podcast 多说话人合成，输出说话人轮次对齐的两种语言渲染；图底汇总给出 1.17 M 对话、26K 总时长和 6,108 个嗓音簇覆盖，说明声学池的复用范围与合成对话规模分别由中、右两段流程决定。

这些合成对话同时给出一致说话人标签与 10 ms 分辨率时间戳。下面保留数据统计的关键行，以看清全合成规模与半真实会议数据的差别。

| Corpus / Source | Direction | Speakers | Examples | Hours |
| --- | --- | --- | --- | --- |
| SODA-SoulX-Synthetic | EN↔ZH | 2 | 1,171,614 | 25,976 |
| RAMC | ZH→EN | 2 | 11,399 | 102.6 |
| AliMeeting | ZH→EN | 2 | 28,469 | 92.7 |
| AMI | EN→ZH | 2 | 15,945 | 61.8 |
| ICSI | EN→ZH | 2 | 11,921 | 52.4 |
| AMI/ICSI/AliMeeting subsets | EN↔ZH | 3–4 | ∼6,900 | ∼36 |
| CVSS-T (train + dev) | ZH→EN | 1 | – | ∼18 |

全合成数据有 1,171,614 对、共 25,976 小时，小时数包含两种语言渲染；半真实数据的时长只计真实源录音。RAMC、AliMeeting、AMI、ICSI 分别提供 11,399、28,469、15,945、11,921 段双人材料，合计 67,734 段、约 310 小时，另有 3–4 人约 6,900 段和 CVSS-T 单人约 18 小时。不同来源的方向各异：RAMC 与 AliMeeting 是 ZH→EN，AMI 与 ICSI 是 EN→ZH，因此五行应分别按来源和方向作答，合并统计时需保持这一对应关系。

半真实数据保留真实源音频中的停顿、说话人切换、重叠、混响和噪声，再把翻译后的说话人归属文本用相应源嗓音渲染到目标侧。构造时删除缺少目标语音、源语音少于 3 s，或目标与源时长比落在区间 [0.5, 2.0] 之外的样本；半真实源侧沿用采集时的声学条件，合成增强只施加于全合成源侧。全合成增强只改源侧，目标波形和标记保持干净：混响与加性噪声各以 0.7 的概率独立抽取，约形成 21% 仅混响、21% 仅噪声、49% 两者兼有和 9% 不增强；约 12% 的合成数据加入重叠，采样真实对话轮间间隔时约 53% 为负值，并把重叠限制在较短轮次时长的一半以内，使较短轮次至少 1/2 保持无遮挡。训练监督来自目标语侧生成结果，源侧加噪用于形成输入变化。

#### 阶段组合、损失监督范围与微调边界

阶段 A 用 6 类辅助任务把新引入的 BiCodec 全局和语义标记嵌入原模型能力，包括语音到语义标记、语音到全局标记、文本到语义标记、文本翻译、带说话人归属识别以及源语音到目标文本的翻译，混合数据约 20,810,000 个实例。阶段 B 从阶段 A 检查点出发，先在 SODA-SoulX 合成部分联合训练 CoM 与 Direct+SD，再在相同的半真实训练集上分别做模式适配；Direct 使用同一批对话单独训练。

下表列出联合阶段 B 的三阶段任务混合；括号内百分比是该语音任务在“语音任务之间” 的份额，计算时不计纯文本机器翻译。

| Stage | CoM | CoM w/ ASR | Direct+SD | Text MT | Total | Selected for |
| --- | --- | --- | --- | --- | --- | --- |
| Stage 1 | 1.274 (70%) | 0.362 (20%) | 0.180 (10%) | 0.269 | 2.087 | CoM |
| Stage 2 | 0.188 (30%) | 0.313 (50%) | 0.125 (20%) | 0.313 | 0.938 | – |
| Stage 3 | 0.036 (10%) | 0.036 (10%) | 0.290 (80%) | 0.181 | 0.543 | Direct+SD |

第 1 阶段中 CoM 占语音任务的 70%，第 3 阶段中 Direct+SD 占 80%；原文分别选第 1 阶段的 18,000 步检查点作为 CoM、第 3 阶段的 30,000 步检查点作为 Direct+SD。Direct 在联合表之外单独训练：从同一阶段 A 检查点出发，使用与第 1 阶段 CoM 相同的 1,274,000 个实例，仅保留主任务而省略辅助任务。

阶段 A 与阶段 B 全量更新 Thinker，冻结音频编码器和对齐器；联合阶段 B 用全局批大小 128、峰值学习率 \(10^{-5}\) 和余弦衰减。半真实模式适配改用 LoRA，秩为 128、α 为 256、学习率 \(3\times10^{-5}\)、最大序列长 8,192、约 2 个轮次；音频编码器和对齐器仍冻结。原文未披露各任务损失权重、采样温度和总 GPU 数量，这些配置只能说明训练设置，推理成本仍需另行核实。

### 真实双人会议上的说话人归属翻译、语音质量与分离误差

#### 评测协议与指标口径

主评测 real-eval 由 400 段无重叠真实双人对话组成，来自 RAMC、AMI、AliMeeting 和 ICSI；另有 400 段平均重叠率约 8% 的 overlap-eval 和 300 段合成对话。由于缺少人工参考译文，评估参考由 GPT-5.5 生成，而训练数据主要用 Claude，以降低对单一翻译模型的依赖；目标参考音频用 SoulX 合成，只用于说话人相似度和音频质量比较，翻译打分另用上述参考文本。基线分为逐轮翻译、零样本整段翻译和同域微调三组，输出文本的系统统一由 CosyVoice3 合成语音。

指标需分清评价对象：SAgASR-BLEU 和 SAtASR-BLEU 都先识别生成语音再算 BLEU，前者忽略说话人，后者惩罚说话人归属错误；CoM 的中间文本另报 SAgBLEU、SAtBLEU 和整段对话的 conv-MQM。conv-MQM 为扣分型得分，越接近 0 越好，按分值计；源侧说话人分离误差 DER 单位为 %、越低越好，只对能输出时间对齐说话人标签的系统计算。UTMOS 与说话人相似度属于自动指标，听感仍需人工听测核验。

#### 主结果、上下文收益与逐会议分离误差

主表每格先报 EN→ZH，再报 ZH→EN。COMUS 的 SAtASR-BLEU 为 31.9 | 20.4，SAtBLEU 为 34.9 | 24.3，conv-MQM 为 −7.7 | −6.4，UTMOS 为 3.38 | 3.79，说话人相似度为 0.82 | 0.89，DER 为 9.3% | 4.1%。共享同一基座与同域数据的 Qwen3-OmniSD-ASR+MTFT 和 Qwen3-OmniFT+TTS 分别达到 37.6 | 27.5 与 38.3 | 27.1 的 SAtBLEU，比 COMUS 高约 3 个点；COMUS 的 UTMOS 在 2 个方向均为全表最高，说话人相似度与最强基线相差不超过 0.01。

整段上下文本身有明确收益：把逐轮 NLLB 换成零样本 Qwen3-Omni 后，在同一个说话人分离器下，SAtBLEU 从 13.3 升到 20.7（EN→ZH），从 6.5 升到 16.2（ZH→EN），conv-MQM 也明显接近 0。给 Community-1 说话人分离器提供真实说话人数（理论上限）后，DER 从 30.3% | 23.7% 降到 27.0% | 18.5%，SAtBLEU 由 18.7 | 14.5 升到 21.7 | 16.9，而 conv-MQM 没有同步改善；这说明上下文翻译和说话人归属是两条不同的收益来源。

COMUS 相对带专用说话人分离器的微调级联 Conv-Cascade†C1+MTFT，SAtBLEU 高 7.0 | 1.7，DER 相对低 65.6% | 77.8%。相对同基座的纯文本输出系统，原文承认 COMUS 仍有约 3 个 SAtBLEU 的差距，且差距集中在长对话。下面按会议来源列出 DER，用于检查总体均值背后的语料差异。

| System | Diarization | English source (en→zh) AMI | English source (en→zh) ICSI | Chinese source (zh→en) RAMC | Chinese source (zh→en) AliMeeting |
| --- | --- | --- | --- | --- | --- |
| Pure Cascade | pyannote 3.1 | 26.4 | 29.7 | 25.3 | 13.2 |
| SoulX-Transcriber | Native | 19.7 | 19.6 | 12.9∗ | 8.1∗ |
| Qwen3-Omni | Native | 35.0 | 27.5 | 25.2 | 27.3 |
| Conv-Cascade† C1+MTFT | Community-1† | 24.3 | 29.6 | 24.3 | 12.8 |
| Qwen3-OmniSD-ASR+MTFT | Qwen3-OmniSD-ASR | 4.0 | 10.2 | 7.8 | 0.5 |
| Qwen3-OmniFT+TTS | Native | 6.0 | 10.6 | 9.2 | 0.4 |
| COMUS (ours) | Native | 4.0 | 14.5 | 7.9 | 0.2 |

这些 DER 先在每段对话内计算，再对会话等权平均，与按语音总时长合并的全局比值采用不同口径；带星号的两项分别只有 99 段 AliMeeting 和 98 段 RAMC 计分。保留对照中，COMUS 在 AMI 的 4.0% 与 SD-ASR 前端的 4.0% 并列，在 AliMeeting 的 0.2% 低于保留行的 0.4%–0.5%；ICSI 的 14.5% 高于 SD-ASR 的 10.2% 和 Qwen3-OmniFT+TTS 的 10.6%，RAMC 的 7.9% 也略高于 SD-ASR 的 7.8%。因此原文关于“除 ICSI 外多数会议来源更低” 的概括，在逐来源表里呈现具体例外。

#### 重叠语音、噪声与人工听测

在平均重叠率约 8% 的 overlap-eval 上，COMUS 省去分离前级，SAtBLEU 达到 31.6 | 27.1，DER 为 16.7% | 3.3%；带 SepFormer 前级的 UniSS 只有 10.7 | 11.4，DER 为 30.9% | 18.4%。文本输出的 Qwen3-OmniFT 在重叠集上为 34.4 | 29.9，仍高约 3 个 SAtBLEU，而 COMUS 直接给出目标语音。竞争说话人比环境噪声更难：在竞争说话人 5 dB 条件下，COMUS 的两方向 SAgBLEU 为 12.5 | 14.1，UniSS 为 4.4 | 7.1；竞争语音会带入参考内容之外的语言信息，因此应作为压力测试，与普通加噪分开解读。

人工听测由 18 名双语听众评价 20 段 10–35 s 的真实双人对话，每方向 10 段，覆盖 real-eval 对话的 70%。每名听众先在 20 段上取平均，再对 18 名听众取均值，这是两阶段宏平均；说话人轮次准确率则把所有“听众—对话” 二值判断合并成比例，属于按样本合并。COMUS 的轮次准确率为 0.92，整体质量为 3.52；最强文本输出基线 Qwen3-OmniFT+TTS 分别为 0.91 和 3.55，两者六项差值最大 0.08，统计上相当。COMUS 相对两条传统级联在六项上均显著更好，轮次准确率约为 0.44–0.45 的 2 倍。分方向的结果各有差异：EN→ZH 的整体质量为 3.46 对 3.41，ZH→EN 则为 3.58 对 3.69，因此总体持平对应方向各有胜负，应如实保留 ZH→EN 的差距。

### 解码模式、阶段训练与说话人数扩展分别能解释哪些差异

#### 解码模式与阶段 A 的消融

3 种模式共享基座、目标语音表示和说话人绑定，但按各自输出结构训练，因此比较的是整套模式配置，包含各自输出结构与训练方式。CoM 在 real-eval 的 SAtASR-BLEU 为 33.68 | 21.54，Direct+SD 为 22.40 | 8.66，Direct 为 21.34 | 9.12；在合成评估中，三者分别为 50.20 | 42.50、42.20 | 36.83 和 43.62 | 37.81，差距明显缩小。这表明在真实域适配有限时，中间转录和翻译是有效的生成支架。Direct 只输出说话人数和语音标记，缺少时间戳，DER 一栏留空；3 种模式的说话人相似度只在 0.821–0.828 | 0.893–0.898 间变化，中间文本对说话人档案预测影响很小。

阶段 A 的作用在两种模式下差别很大。仅看 CoM，加入阶段 A 后合成集 SAgASR-BLEU 从 48.34 | 41.31 小幅提高到 49.76 | 41.88；Direct 则严重依赖阶段 A，合成集由 33.75 | 25.41 升到 43.62 | 37.81，真实集由 7.90 | 1.99 升到 21.34 | 9.12。原文的解释是，CoM 显式输出文本，阶段 A 的收益部分已由该支架覆盖；Direct 缺少中间文本，需要阶段 A 先建立语音、语义和说话人标记之间的映射，再在生成时隐式调用。

#### 多说话人扩展、单人保持与跨数据集迁移

3 人和 4 人扩展如下。每格方向顺序仍为 EN→ZH | ZH→EN，DER 单位为 %。

| #Spk | System | SAgBLEU ↑ | DER (%) ↓ |
| --- | --- | --- | --- |
| 3-spk | COMUS | 30.7 \| 23.0 | 23.9 \| 5.3 |
|  | UniSS + pyannote | 16.1 \| 12.0 | 43.8 \| 26.6 |
| 4-spk | COMUS | 29.2 \| 21.6 | 33.8 \| 21.1 |
|  | UniSS + pyannote | 17.5 \| 11.6 | 47.7 \| 32.5 |

这张比较两侧条件不对称：COMUS 在 3–4 人数据上微调，UniSS 加 pyannote 为零样本，因此主要作为级联行为的参照边界，解读时需注明两侧训练条件不同。可读出的主要信息是：COMUS 在 3 人时 DER 为 23.9% | 5.3%，4 人时为 33.8% | 21.1%，随人数增加明显变差，且部分 4 人输出只生成 3 个说话人索引；UniSS 的概括能力更弱，这一差距同时包含训练条件差异，模型结构的贡献需另行匹配实验才能分离。单人 CVSS-T 上，COMUS 的 ASR-BLEU 为 24.00，与复现 UniSS 的 24.09 接近，UTMOS 为 4.02，高于后者的 3.78，说明会话适配后单说话人能力仍得到保持。

为检查真实会议收益是否来自对训练会议的逐段记忆，原文只用 ICSI 做 EN→ZH 适配、只用 RAMC 做 ZH→EN 适配，再测试未见的 AMI 和 AliMeeting；星号标出留出数据集。

| System | ⋆AMI | ICSI | RAMC | ⋆AliMeeting |
| --- | --- | --- | --- | --- |
| Qwen3-Omni S2TT | 26.9 | 27.7 | 21.8 | 20.8 |
| COMUS, without FT | 25.4 | 22.9 | 10.5 | 11.1 |
| COMUS, FT on all | 34.8 | 32.5 | 22.4 | 25.5 |
| COMUS, FT on ICSI and RAMC | 32.3 | 33.7 | 21.1 | 20.9 |

表中每格是相应来源方向的 SAgBLEU。只在 ICSI 与 RAMC 上适配的模型，在未见 AMI 上达到 32.3，高于未适配的 25.4，也接近全量适配的 34.8；在未见 AliMeeting 上得到 20.9，高于未适配的 11.1，并与 Qwen3-Omni S2TT 的 20.8 接近。它仍低于全量适配的组合，说明同域数据确有额外贡献；这也表明改善具有跨会议迁移成分，逐会议记忆只能解释部分收益。与此同时，未适配 COMUS 在 ICSI、RAMC 和 AliMeeting 上的数值明显低于有真实域适配的版本，可见合成阶段训练仍需配合真实会议适配才能发挥迁移效果。

### 长对话的输出预算、语音标记负担与复现条件界定了收益边界

#### 长对话中的两类成本

按源对话时长把 real-eval 分成四等份后，COMUS 与 Qwen3-OmniFT+TTS 在最短四分位的 SAtASR-BLEU 几乎相同，为 31.5 | 23.1 对 31.6 | 23.4，差值 95% 置信区间包含 0；在最长四分位则变为 30.0 | 19.0 对 39.6 | 24.0，差值为 +9.6 | +4.9，95% 置信区间 [+3.7, +16.2] | [+2.9, +7.1]。这里的正值表示文本输出基线减去 COMUS，说明 COMUS 的翻译语音在长会话中确实落后。

原文把差距拆成两类。第一，COMUS 的文本翻译本身从长上下文获益较少：SAtBLEU 差距从最短四分位的 +1.4 | +1.6 扩大到最长四分位的 +6.4 | +4.3，作者据此认为这解释了 EN→ZH 差距约三分之二以及 ZH→EN 的大部分；这是基于差值的归因推断，仍需单独干预实验验证。第二，语音标记序列变长：每段对话的语音标记从 537 | 819 增至 2,011 | 3,188，最长样本用到与转录、翻译共享的 8,192 输出预算中的 6,843 个；至少一轮缺少生成语音的对话比例从 0% 升到 20% | 14%，在“译文完整但无语音” 的 8 段中有 7 段位于最长四分位。EN→ZH 中，从文本译到语音输出的 SAtBLEU 损失由 0.8 增到 6.2，而 CosyVoice3 由 2.0 增到 2.9，语音输出环节追加了约 +3.2 的差距；ZH→EN 这一项只增加约 +0.6。

论文观察到训练目标中约 75% 的标记是语音，超过 80 s 的对话升到 80%–85%，于是推测重新平衡文本与语音损失、或用更低帧率、粗到细分解的声码表示可以缓解；这些仍是待验证假设。短会话表现接近与长会话落后两项事实应同时保留，并分别对应各自的适用条件。

#### 复现边界与工程选型

人工听测覆盖 10–35 s 对话，而长对话差距出现在最长四分位（不同方向下界分别约 34 s 和 46 s）；因此即使客观指标显示长会话落后，听众是否感知到这一差距仍需评测。UTMOS 和说话人相似度的优势也需与真人判断配合；强文本输出系统的 UTMOS 较低，人工总体评分则与 COMUS 接近。

复现条件同样有限。论文称将发布构造 SODA-SoulX 文本数据的代码，以及合成集、AMI、ICSI 评估集的翻译转录；受重分发限制和声音隐私影响，派生语音数据不公开，模型权重和完整训练代码的公开范围需以作者发布为准，系统能否一键运行也应据此核实。第三方演示页可访问，可用于对照样例，听感判断仍应基于自身试听。输入采样率、BiCodec 码率、输出采样率、推理温度、实时率、端到端延迟和显存开销均需等待原文披露后再补，实时性声明也需相应证据。

工程上，若目标是 10–35 s 的双人会议、希望单模型直接产生保留源说话人音色的目标语音，并重视重叠语音下省去外部分离器的简化与较高自动音质，COMUS 的优势更贴合；若要求长对话中尽可能高的译文质量，或必要部署指标尚待给定，同基座文本输出再合成或带真实域适配的级联仍是更稳妥的选择，代价是模块更多、说话人归属和嗓音一致性需要额外协调。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入采样率、输入声道数和声学前端帧长原文未披露；训练时间戳分辨率为 10 ms；BiCodec 每名说话人使用 32 个全局说话人标记，语义标记为 50 Hz；输出采样率、码率、前瞻窗口、延迟和 RTF 未披露。
- **训练与评测数据**：SODA-SoulX 含 1,171,614 对全合成英中双向双人对话，共 25,976 小时；半真实双人数据 67,734 段、约 310 小时真实源语音，另有 3–4 人约 6,900 段、约 36 小时和 CVSS-T 约 18 小时。阶段 A 混合数据约 20,810,000 个实例；阶段 B 另用合成与半真实数据，评估集为 real-eval、overlap-eval 和 synth-eval。
- **算力与训练耗时**：阶段 A 与阶段 B 使用 H200 和 H100 GPU 全量微调 Thinker；半真实适配使用 A100 节点。原文未披露 GPU 数量、训练总耗时和单次推理硬件。
- **核心超参数与配置**：全局批大小 128，峰值学习率 \(10^{-5}\)，余弦衰减；阶段 A 约 140,000 步，联合阶段 B 为 30,000 步，CoM 取 18,000 步检查点、Direct+SD 取 30,000 步。半真实 LoRA 秩 128、α 为 256、学习率 \(3\times10^{-5}\)、最大序列长 8,192、约 2 个轮次。温度及其他采样参数原文未披露。
- **推理速度与部署开销**：基座为 Qwen3-Omni-30B-A3B；原文未给可训练参数量、推理时延、RTF、吞吐或显存。长对话输出与转录、翻译共享 8,192 个标记的预算，最长观察样本使用 6,843 个语音标记。
- **开源产物与协议状态**：论文称将发布构造 SODA-SoulX 文本数据的代码以及合成集、AMI、ICSI 评估集翻译转录；受限语音数据不公开，未说明模型权重是否发布。论文给出第三方演示页且当前可访问。
- **附录与补充材料要点**：附录披露模型词表扩展、BiCodec 输出规格、阶段 A 六类任务、阶段 B 三阶段混合、数据构造阈值与噪声重叠比例、基线组件、逐会议分离误差、1–4 人扩展、留数据集迁移、人工听测协议及 GPT 参考翻译人工核验。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.30247v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将全局 speaker-profile、共享说话人索引与带标签语义词元统一到单流自回归生成，并明确了 Direct 模式下 DER 不适用等度量边界。

- 核心优势：在真实会议、重叠语音和噪声条件开展对照，18 名听者的配对听测采用 Wilcoxon 或 McNemar 检验、Holm 校正及 bootstrap 区间，统计协议较完整。

- 核心优势：Phase A 对 Direct 模式有直接消融，真实会话 SAgASR-BLEU 从 7.90/1.99 升至 21.34/9.12，同时披露了约 26K 小时数据与分阶段训练配置。

- 主要短板：COMUS 虽在重叠条件相对 SD+UniSS 及 AliMeeting DER 上胜出，但同基座强文本系统与长会话 Q4 在翻译指标上更高、ICSI DER 为 14.5% 而劣于 10.2%/10.6%，不能宣称全指标最优。

- 主要短板：人工听测仅覆盖 10–35 秒双人短对话，长对话落差能否被听者感知及文本—语音目标竞争机制仍待受控验证，三至四人比较也不对称。

- 主要短板：代码、模型权重及 SODA-SoulX 派生语音均未公开，也无许可或获取方式，仅演示页面已验证可访问，完整复用材料不足。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-21 音频研究日报](/audio-research-portal/posts/2026-12-21/)
