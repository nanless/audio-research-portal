---
title: "HumanOmni-Speaker: Identifying Who said What and When"
date: 2026-12-07
draft: false
description: "论文针对多说话人场景中身份、时间与内容难以联合绑定的问题，提出视觉配准说话人日志识别任务与 HumanOmni-Speaker 双流模型，以每帧 6 个词元的 25 fps 增量编码器实现端到端唇读与定位，在说话人定位与困难集标识上明显优于同基线，但整体视觉配准错误率仍高达 47.1%，且伴随约 38% 的词元与显存开销。"
tags: ["基准测试", "多模态学习", "音视频语音识别", "说话人分离标注", "说话人识别"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多人对话中谁在何时说了什么：视觉配准评测与高帧率增量视觉建模"
paper_digest_original_title: "HumanOmni-Speaker: Identifying Who said What and When"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4632"
paper_digest_workbench_source_sha256: "604b33f9635b69c717be59096123e915dfad86eff164d1428f531b07b7c7745b"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4632"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "说话人分离标注"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文针对多说话人场景中身份、时间与内容难以联合绑定的问题，提出视觉配准说话人日志识别任务与 HumanOmni-Speaker 双流模型，以每帧 6 个词元的 25 fps 增量编码器实现端到端唇读与定位，在说话人定位与困难集标识上明显优于同基线，但整体视觉配准错误率仍高达 47.1%，且伴随约 38% 的词元与显存开销。"
paper_digest_reader_sections: [{"heading":"多人对话中谁在何时说了什么为何难以一次测准","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双码率视觉双流如何与音频文本汇入统一解码","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"视觉增量编码器怎样用每帧 6 个词元捕捉唇动轨迹","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练如何先隔离模态再联合微调","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主基准显示的协同增益与仍未追平的闭源差距","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"词元数帧率与端到端设计的取舍证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tongyi Lab Alibaba Group"],"name":"Detao Bai"},{"affiliations":["Tongyi Lab Alibaba Group"],"name":"Xihan Wei"},{"affiliations":["Shenzhen University of Advanced Technology","Guangdong Provincial Key Laboratory of Computility Microelectronics","Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences"],"name":"Zhiheng Ma"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"5004d9500d60ec8015187513abea1fd7c2e7ceddc485b1217ed6e2a3e254376d","url":"/audio-research-portal/client/papers/2026-12-07/conference-87b9ce514b0020875d2d9c19/citation.bib"},"citation.json":{"sha256":"93491ff13e1bd1cfbd25150420ff76075cbe10a7c67b83b65c66530b97460063","url":"/audio-research-portal/client/papers/2026-12-07/conference-87b9ce514b0020875d2d9c19/citation.json"},"citation.ris":{"sha256":"e3ab0fc9f793058ff1f9bcadd0ece52e185d8dc82469b58599683b8e4d0bafa4","url":"/audio-research-portal/client/papers/2026-12-07/conference-87b9ce514b0020875d2d9c19/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c942e85a6373041a90afeca417a2b4f4f715dd40213413f5c67bd3237ae72c06","url":"/audio-research-portal/client/papers/2026-12-07/conference-87b9ce514b0020875d2d9c19/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4632"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4632"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9b844c08aa34677bb4ca540b8ca85c7444ebf28b672c37ee075bd180c9835a5d"
paper_digest_api_reader_plan_sha256: "8232c489d3cdfbf1338ef34d3f23966a55822f60578c663ace80d12ede038805"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "aba4697fb322e6127fc2ea5d2b6999c39d5272f3e1828be1e8310d7a8a782ded"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0923dacde74899dc09c915dd9d69ed05cd7bb72c32b492e806b40683f1097ba8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1089bc021b1f5cba7581071b569b0a2898f8acb76bcb3c1ae024a1e57c0e0e5f"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c5cc5f79c9be97870871d7ed1a9278d29ed45405fd6334b3b9bd2777a2723bb2"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.av-asr","label":"音视频语音识别"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"task","id":"task.speaker-identification","label":"说话人识别"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "261059addc3dfce336d512e72f8e7c3902f986ca7e73585034ae0f1d67e199cb"
paper_digest_publication_view_derivation_sha256: "b8bfcf08999c6e5103db844e0c519290314666f37dd1ef514a56109a2f48d3f9"
paper_digest_publication_view_article_sha256: "808218ac1835dd0115982bff9d617de6307c5d7674921220595a2641f17a52ba"
---

# 📄 多人对话中谁在何时说了什么：视觉配准评测与高帧率增量视觉建模

> 英文题目：*HumanOmni-Speaker: Identifying Who said What and When*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4632`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4632) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)；[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 5.6/10 | 影响力 7.3/10 | 开源 3.0/10 | 可复现 4.6/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Detao Bai：Tongyi Lab Alibaba Group
- Xihan Wei：Tongyi Lab Alibaba Group
- Zhiheng Ma：Shenzhen University of Advanced Technology；Guangdong Provincial Key Laboratory of Computility Microelectronics；Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences

## 📌 核心摘要

**问题与瓶颈：** 输入为多人对话音视频流与自然语言身份描述，输出为身份标签、起止时间与转写文本的结构化记录。现有全模态大模型多依赖 1 fps 至 2 fps 稀疏视觉采样，仅保留静态空间语义，丢失唇动视素与微表情等高频时序动态。常规评测又允许中央构图、手持麦克风与单人特写等视觉捷径，使模型仅凭单帧静态启发即可得分，形成伪多模态对齐的能力假象。若直接提升标准视觉变换器采样率，则面临二次词元膨胀并将微弱运动淹没于冗余背景噪声，难以实现跨模态空时身份绑定。

**核心思路与方法架构：** 与最接近的 Qwen2.5-Omni 微调基线相比，本文保留视觉基础编码器、音频编码器与语言解码器主干，实质增量是新增一路 25 fps 视觉增量编码器。以 1 s 视频为例，25 帧原始画面先经轻量 ResNet-18 提取局部运动特征，再由结构化视觉词元化器以 7×7 空间卷积与感受野 k 为 63 的时间卷积压缩为每帧 6 个结构化词元，随后由变换器编码器跨帧整合成连贯行为语义。双流设计让 1 fps 至 2 fps 基础流负责稳定身份与环境上下文，25 fps 增量流专职捕捉视素与说话人轨迹，所有模态词元经各自多层感知机投影对齐后送入大语言模型解码。训练分三阶段推进并严格冻结结构编码器，仅更新投影器与解码器浅层全参数加深层低秩适配，直击高频感知缺失根因。

**关键实验与核心代价：** 在自建 HumanOmni-Speaker Benchmark 上，以 VoxMM 来源约 464 段多人对话组成的视觉注册说话人日志与识别 Hard 考验为例，说话人归属词错率（SA-WER，越低越好 ↓）从 Qwen2.5-Omni-SFT 基线的 52.1% 降低为 47.1%，身份固定识别错误率（IER，越低越好 ↓）从表格值的 31.5% 降低为 28.5%，其中前者高于闭源 Gemini3-Pro 的 36.6%，后者低于 Gemini3-Pro 的 36.3%，综合均值 37.8% 略高于 Gemini3-Pro 的 36.5%。同一基准说话人定位任务漏检率（Miss Rate，越低越好 ↓）从 3.0% 降低为 0.8%，低于 Qwen3-Omni-flash 的 2.8% 与 Gemini3-Pro 的 12.8%；说话人识别 Hard 集错误率（Error，越低越好 ↓）从 33.2% 降低为 21.1%。唇读方面 LRS3 集视觉语音识别词错率（WER，越低越好 ↓）为 33.4%，接近需唇部裁剪的 AutoAVSR 的 33.0%，音视频语音识别进一步降至 0.76%，明显低于纯音频的 3.63%。关键消融显示单用增量流定位错误率为 1.2%，双流融合达 0.8%。代价上 25 fps 结构化设计使词元数从 2,257 增加为 3,111，推理时间从 2.62 s 增加为 3.13 s，峰值显存从 13.2 GB 增加为 17.2 GB，浮点运算量从 26.9 T 增加为 38.2 T，远低于朴素 25 fps 视觉变换器超 10 倍词元膨胀。全文仅用错误率与可视化验证，未提供人工主观平均意见分听测或神经代理指标一致性对比。

**适用边界与深读导览：** 结论在去除视觉捷径的多人非正对场景与整段输入解码前提下成立，说话人数从 2 增加为 3 时两项 VR-SDR 指标均明显退化，重叠语音仍是系统性挑战。残余 47.1% 中漏检约占 6%，身份误归约占 25% 与 Hard 识别错误一致，其余为转写错误，表明跨模态身份绑定是首要瓶颈。本文未覆盖实时流式部署与强混响远场条件。需深究 SA-WER 与 IER 公式推导可查方法概述和架构，完整基准对比、唇读与消融代价可查实验结果，复现配置与缺失超参可查细节详述与局限与问题。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/HumanMLLM/HumanOmni-Speaker> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人对话中谁在何时说了什么为何难以一次测准

多人对话理解要求把视觉身份、连续声学轨迹与文本描述绑定为谁在何时说了什么。论文指出这既是会议记录、可穿戴助手与具身交互的实用基础，也是检验多模态协同的科学试金石。静态描述或清晰单人转写做得好，不代表模型能在多人干扰下跟踪唇动与轮替发言。

已有评测把谁、何时、说什么拆成孤立的单模态原子任务，常用基准又带有强视觉偏置。处于画面中央的人、手持话筒的人、特写单人构图都可能成为识别捷径。模型仅凭单帧静态启发即可得分，无需真正对齐音频流与连续面部运动，由此形成能力假象。

下面示例把整体任务与 4 个诊断子任务并置，有助于看清输入输出定义。导引阅读时可先区分顶部整体记录与底部 4 个独立探针，再注意查询中自然语言身份描述的位置。

[![原论文 Figure 1：Speaker-Centric examples in HumanOmni-Speaker benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d2e87314f3a5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/d2e87314f3a5/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：视觉配准任务与四个原子诊断子任务的输入查询与结构化输出示例（原论文 Figure 1）。*

该图顶部给出 3 帧双人画面与右侧声波，查询要求依据可区分外观描述转写内容并仅输出 JSON，回应示例为 Mike 与 Tony 分别带有 0.00-6.39 s、6.43-8.05 s 与 8.85-10.00 s 时间戳的文本。底部左侧并置语音识别与说话人确认查询，右侧并置说话人标识四选一与说话人定位坐标查询，回应分别为转写句、是否同一人、选项 A 与 213,158,449,577 归一化坐标。

为消除捷径，论文提出视觉配准说话人日志识别。输入为多人音视频与自然语言视觉身份注册，输出为身份标签、时间戳与转写内容的结构化记录，无需预先声学注册。评测采用身份固定的 SA-WER 与 IER，前者要求文本与说话人编号同时正确，后者累计漏检、虚警与混淆时长，均不允许像传统 cpWER 与 DER 那样重排标签取最优，因而更为严格。

### 双码率视觉双流如何与音频文本汇入统一解码

相对最近的 Qwen2.5-Omni 基线，实质增量是新增一路高帧率视觉增量编码器。保留部分包括视觉基础编码器、音频编码器与语言解码器主干，替换或新增部分是 25 fps 帧间残差建模与对应的轻量投影器。基础分支以 1 fps 至 2 fps 提取稳定身份与环境语义，增量分支显式压缩帧间运动残差。

教学示例：取 1 秒多人片段为贯穿样本。基础分支在 1 秒内仅取 1 帧至 2 帧，增量分支按 25 fps 取 25 帧，每帧压缩为 6 个结构化词元，1 秒共约 150 个增量词元。连续音频波形与文本提示分别经音频编码器与文本分词器转换为词元，4 路词元经各自投影器对齐后送入共享大语言模型解码。原文未披露音频采样率与各投影后维度，此处不补具体数值。

下图展示 4 路输入如何汇合，阅读时可沿底部箭头向上追踪采样率标注，再看顶部不同颜色词元的汇合顺序，右侧为增量编码器内部放大视图。

[![原论文 Figure 3：Overview of HumanOmni-Speaker architecture for human-centric speaking scenarios.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/197a3337eee4/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/197a3337eee4/figure-3.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 3（完整原页）。

*论文图 3：双流视觉与音频文本统一解码架构及增量编码器内部三级结构（原论文 Figure 3）。*

该图左侧底部为 3 帧示例画面、堆叠的密集帧组与音频波形，分别标注 2 fps、25 fps 与音频输入，上方为视觉基础编码器、视觉增量编码器、音频编码器与文本分词器 4 个梯形模块，再上方为 HumanOmni-Speaker 解码条带，顶部与中部分别排列文本、图像、音频、基础视觉与增量视觉 5 类色块。右侧放大显示 ResNet 卷积特征提取经结构化视觉分词器到 Transformer 编码器，最终每帧输出 6 个结构化词元。

推理时模型直接从原始视频输出结构化转写、说话人定位坐标与标识答案，无需外接人脸检测裁剪。多模态信息经交叉注意力在解码器内融合，浅层促进早期跨模态融合，深层保持生成质量。论文披露的部署代价集中于词元量、耗时与显存增量，具体数值见消融与开销分析。

### 视觉增量编码器怎样用每帧 6 个词元捕捉唇动轨迹

#### 双流分工与采样设定

人声场景的视觉表示采用双流分工。视觉基础编码器与 Qwen2.5-Omni 共用主干，以 1 fps 至 2 fps 低频采样提取稳定的身份特征与环境上下文。视觉增量编码器以 25 fps 高频采样显式建模帧间运动残差，捕捉唇动视觉音素与说话人轨迹。音频编码器与文本分词器与基础模型保持一致，各模态词元对齐后送入统一大语言模型解码器。这种分工的原因在于稀疏采样会丢失视觉音素与微表情等高频时间动态，而朴素提高标准视觉 Transformer 采样率会引发平方级词元膨胀，并让微弱运动信号淹没在背景冗余中。原文把稀疏采样比作仅处理视频压缩中的静态帧而丢弃动态帧，以此解释高频建模的必要性与功能解耦的动机。

#### 3 级编码与词元压缩

视觉增量编码器包含 3 级结构。局部特征感知使用轻量 ResNet-18 主干，在 25 fps 下兼顾计算效率与局部运动捕获，得到稠密卷积特征。结构化视觉分词器采用分层空间 \(7 \times 7\) 卷积与大感受野时间卷积 \(k = 63\)，把稠密特征压缩为每一帧仅 6 个结构化词元。大时间感受野用于衔接连续唇动与位移，分层空间压缩用于保留嘴部细节并抑制冗余背景。全局上下文编码再用 Transformer 编码器跨帧整合离散时间增量，把逐帧增量组织为连贯行为语义，从而兼顾高频感知与序列负担控制。该压缩不是事后合并词元，而是先以卷积显式提取残差再做结构化组织，因此能在保留轨迹连续性的同时限制序列增长。

#### 跟踪能力与唇读作用

该设计对应两种能力。时空说话人跟踪依赖 25 fps 连续轨迹，浅层卷积经 Grad-CAM 可视化显示持续锁定说话人面部与嘴部，提供视觉配准说话人日志所需的运动基元。细粒度视觉音素建模直接从原始视频提取唇动视觉音素，无需人脸对齐或唇部裁剪，从而补足基础编码器因稀疏采样丢失的高频动态。两者协同使密集时空词元跨越高频音频流与稀疏高级视觉语义之间的鸿沟，让模型在多人干扰下对齐视觉身份、连续声学轨迹与文本描述。原文把该模块称为高频跨模态桥梁，强调其输出的密集时空词元直接服务于多说话人动态的空间与时间对齐。

#### 开销对照与未披露边界

与朴素高频路线相比，该模块避免平方级词元膨胀。原文以大于 10 倍词元膨胀为参照，强调本设计把高频感知的额外词元控制在约 38%。以 5.7 秒片段为例，词元总数从 2,257 增至 3,111，推理时间与峰值显存同步小幅上升，显著低于朴素高频方案的开销量级。需要明确的边界是原文未披露卷积通道数、Transformer 层数与隐藏维度，也未给出 1 秒样本在各级的张量形状变化。复述时只能确认输入为 25 fps 原始帧、输出为每一帧 6 个词元的序列，其余维度以原文未披露处理，不可自行设定具体数值。

#### 融合解码与任务衔接

多模态词元在共享大语言模型解码器中对齐并完成推理，视觉空间特征、视觉时间增量、音频与文本词元经跨注意力机制融合，共同回答谁在何时说了什么。视觉基础编码器提供稳定的身份与场景上下文，视觉增量编码器提供连续轨迹与唇动细节，两者在解码端互补，避免单一稀疏视觉语义主导判断。这种组织使视觉配准说话人日志、说话人定位与标识等任务共用同一表征基础，而不依赖级联检测裁剪或预先声纹注册。

### 三阶段训练如何先隔离模态再联合微调

第一阶段为视觉增量编码器预训练。数据汇聚 AVSpeech、LRS2、LRS3、VoxCeleb2 与 AVA-ASD，采用共享编码器主干加任务专用头的多任务监督，同时优化空间跟踪的人脸中心点回归与来自 CoGenAV 的视觉语音识别及音视频语音识别目标，使编码器掌握持续位移跟踪与时域视觉音素特征。

第二阶段为模态对齐。冻结视觉增量编码器与大语言模型解码器，仅优化轻量多层感知机投影器。关键是强制模态隔离，旁路来自 Qwen2.5-Omni 的视觉基础编码器与音频编码器，大语言模型仅接收增量分支特征，迫使其把高保真视觉音素细节与运动轨迹翻译为可解释行为语义，避免依赖已有模态的表征捷径。

下图用火焰与雪花图标区分更新与冻结，阅读时可按从左到右三列对照适配器与编码器的状态变化，特别注意第二列的隔离设计。

[![原论文 Figure 5：The Progressive Training Pipeline of HumanOmni-Speaker.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2261c1b17718/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2261c1b17718/figure-5.png)

> **图片来源：** 原论文 PDF 第 9 页 Figure 5（出版显示裁切）。

*论文图 5：三阶段渐进训练中各编码器与适配器的冻结与更新划分（原论文 Figure 5）。*

该图分为三列。左列第一阶段下方为视觉增量编码器，上方为多任务头，两者均带火焰标记表示更新。中列第二阶段下方为带雪花标记的视觉增量编码器，中部为带火焰标记的增量适配器，顶部为带雪花标记的大语言模型。右列第三阶段下方为 3 路带雪花标记的视觉基础、增量与音频编码器，中部为 3 路带火焰标记的对应适配器，顶部为带火焰标记的大语言模型。

第三阶段为端到端联合微调。构建约 1,500,000 条音视频指令，统一覆盖语音识别、视觉语音识别、定位、确认、标识与视觉配准日志识别。所有结构编码器严格冻结而各自投影器更新，大语言模型浅层全量微调以促进深层早期跨模态融合，深层采用 LoRA 适配以保留基础生成质量。原文未披露优化器、学习率与批量大小，复现时须以原文未披露记录。

### 主基准显示的协同增益与仍未追平的闭源差距

#### 评测公平性与指标方向

评测协议把声学基线与视听任务分层。语音识别采用 LibriSpeech，转写用 WER，数值越低越好。说话人确认基于 VoxCeleb2 测试集构建 486 对二元问答，正负比例 1 比 1，用错误率衡量。定位取自 Columbia-ASD 500 个多人片段，要求直接输出人脸坐标，用漏检率衡量。标识取自 AVSpeech 942 题四选一，视觉配准日志识别取自 VoxMM 约 464 段多人对话，分别用错误率、SA-WER 与 IER 衡量，方向均为越低越好。困难集经人工剔除特写、可见话筒、单人构图与中央打光等捷径样本。

下表为 LibriSpeech 语音识别主结果，保留音频专用模型与开放多模态模型的必要基线。左列为方法与参数量，中列与右列分别为开发集与测试集的清晰与复杂子集，单元格以竖线分隔两个子集数值。

| Method Model Size | Librispeech-dev | Librispeech-test |
| --- | --- | --- |
|  | dev-clean \| dev-other | test-clean \| test-other |
| Audio Models |  |  |
| Whisper-small [30] 0.3B | 4.4\|10.1 | 4.6\|10.3 |
| SenseVoice-L [2] 1.6B | - | 2.6\|4.3 |
| Qwen-Audio [10] 7B | 1.8\|4.0 | 2.0\|4.2 |
| Qwen2-Audio [9] 7B | 1.3\|3.4 | 1.6\|3.6 |
| Omni Models |  |  |
| HumanOmni [40] 7B | 3.8\|7.5 | 3.7\|8.0 |
| VITA [16] 7B | 7.6\|16.6 | 8.1\|18.4 |
| Mini-Omni2 [36] 7B | 4.7\|9.4 | 4.8\|9.8 |
| OLA [23] 7B | 1.9\|4.4 | 1.9\|4.2 |
| Qwen2.5-Omni [37] 3B | 2.0\|4.1 | 2.2\|4.5 |
| HumanOmni-Speaker 3B | 1.91\|4.16 | 1.88\|4.56 |

该表显示 HumanOmni-Speaker 3B 在开发集清晰子集取得 1.91%，测试集清晰子集取得 1.88%，与基线 Qwen2.5-Omni 3B 的 2.0% 与 2.2% 相当且在清晰子集略优，明显优于 HumanOmni、VITA 与 Mini-Omni2 等 7B 开放模型，与专用音频模型相比也以更小参数量保持可比。复杂子集 4.16% 与 4.56% 则与基线基本持平，说明新增视觉分支未破坏原有语音识别通路。

#### 视觉定位与困难集绑定

下表整理视觉定位、困难集标识与视觉配准日志识别的关键对比，单元格内数值均保留原文百分号。各行分别对应闭源参照、仅基础视觉微调基线与完整双流模型，各列为定位错误率、困难集标识错误率、SA-WER 与 IER。

| 模型条件 | 说话人定位错误率 | 说话人标识困难集错误率 | 视觉配准 SA-WER | 视觉配准 IER |
| --- | --- | --- | --- | --- |
| Gemini3-Pro | 12.8% | 原文完整 Table 2 本精简表未列出 | 36.6% | 36.3% |
| Qwen2.5-Omni-SFT 3B 仅基础视觉 | 3.0% | 33.2% | 52.1% | 31.5% |
| HumanOmni-Speaker 3B 完整双流 | 0.8% | 21.1% | 47.1% | 28.5% |

该表显示增量编码器把定位错误从 3.0% 降至 0.8%，困难集标识从 33.2% 降至 21.1%，视觉配准两项指标从 52.1% 与 31.5% 降至 47.1% 与 28.5%。两列含义不同且均越低越好：SA-WER 列完整模型 47.1% 高于 Gemini3-Pro 的 36.6% 因而较差，IER 列完整模型 28.5% 低于 Gemini3-Pro 的 36.3% 因而较好。定位列完整模型 0.8% 优于 Qwen3-Omni 的 2.8%，表明高帧率对空间精度确有帮助，但内容绑定仍有差距。原文完整 Table 2 本精简表未列出的其余基线行列不得据此宣称同组最优。

#### 唇读带来的音视频增益

下表整理唇读与音视频融合增益，单元格内均保留百分号。行按数据集与模型区分，列分别为纯视觉、纯音频与音视频 3 条件下的 WER。

| 数据集与模型 | 视觉语音识别 WER | 音频语音识别 WER | 音视频语音识别 WER |
| --- | --- | --- | --- |
| LRS2 HumanOmni-Speaker | 29.8% | 3.47% | 1.36% |
| LRS3 HumanOmni-Speaker | 33.4% | 3.63% | 0.76% |

该表显示无任何唇部裁剪时模型达到 LRS3 视觉 33.4% 对比 33.0%，LRS2 视觉 29.8% 对比 27.9%，音视频条件降至 LRS3 0.76% 与 LRS2 1.36%。加入视觉后相对纯音频的 3.63% 与 3.47% 下降明显，证明增量分支提取的唇动特征可作为跨模态语义桥接。缺人工听测，主张仅基于 WER 与错误率等客观指标。

### 词元数帧率与端到端设计的取舍证据

下图为超参数敏感性曲线，阅读时先看横轴分别为每帧词元数与帧率，纵轴分别为漏检率与 WER，方向均为越低越好，再比较曲线在低配置段与高配置段的斜率差异。

[![原论文 Figure 6：(a) Effect of token number on SL task. (b) Effect of FPS on VSR task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3c8bcd24a5a4/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/3c8bcd24a5a4/figure-6.png)

> **图片来源：** 原论文 PDF 第 15 页 Figure 6（出版显示裁切）。

*论文图 6：每帧词元数对定位漏检率与帧率对视觉语音识别错误率的影响曲线（原论文 Figure 6）。*

该图左子图横轴词元数为 1、4、6、9，纵轴漏检率从约 7.4% 降至约 2.6% 再降至约 1.2% 后持平，6 与 9 处基本无增益。右子图横轴帧率为 2、8、16、25 fps，纵轴 WER 从约 140% 经约 78% 与约 44% 降至约 33%，2 fps 几乎不可用，16 fps 具备基础能力，25 fps 达到最优。两条曲线均不支持把不同峰值位置的趋势合并为全面高于的表述。

下表汇总端到端与替代流程及计算开销，单元格内时间、显存与算力均保留原文单位。行按是否启用基础视觉、增量视觉与音频区分，列为视觉配准两项错误率与 5.7 s 片段的资源增量。

| 特征组合条件 | 视觉配准 SA-WER | 视觉配准 IER | 5.7 s 片段资源变化 |
| --- | --- | --- | --- |
| 分段串联流程 | 64.2% | 39.3% | 原文完整 Table 5 本精简表未列出 |
| 仅基础视觉加音频 | 52.1% | 31.5% | 基准词元数 2,257 |
| 仅增量视觉加音频 | 原文完整 Table 5 本精简表未列出 | 原文完整 Table 5 本精简表未列出 | 定位错误率 1.2% |
| 基础加增量加音频完整模型 | 47.1% | 28.5% | 词元数 3,111，耗时 3.13 s，显存 17.2 GB，算力 38.2 T |

该表显示分段串联流程的 64.2% 与 39.3% 明显高于端到端完整模型的 47.1% 与 28.5%，仅增量分支已可把定位做到 1.2% 而优于仅基础分支的 3.0%。改用外部检测器的人脸裁剪会使困难集标识从 21% 升至 38%，原因归于多人场景级联检测误差与头部姿态、相对位置与手势等全局上下文丢失。资源上词元从 2,257 增至 3,111，耗时从 2.62 s 增至 3.13 s，显存从 13.2 GB 增至 17.2 GB，算力从 26.9 T 增至 38.2 T，增量控制在约 38%。

综合看 6 个词元与 25 fps 是性能与开销的折中点。低于 6 个词元空间表达不足，高于 6 个词元增益极小。帧率不足则唇读失效，但继续提升帧率的边际收益递减。消融未覆盖投影器维度、Transformer 层数与不同 LoRA 秩的影响，不可外推为全局最优。

### 结论成立的前提代价与复现核对清单

#### 结论前提与标注基础

结论成立依赖人工过滤定义的容易集与困难集划分。容易集保留显著视觉捷径，如特写、可见话筒、单人构图或居中照明，困难集则由人工剔除这些线索，仅保留多人物与非居中构图，要求结合听觉与视觉时序完成身份绑定。困难集仅保留复杂多人场景，任何单帧静态启发都难以可靠推断身份，因此必须依赖时序听觉视觉对齐。标注由 10 名英语熟练标注者与 3 名高级检查者完成，标注者通过英语专业 8 级或同等水平认证，在约 1,500 个样本上一致性 Fleiss \(\kappa = 0.82\)，约 18% 分歧经检查者裁决解决。指标均为客观错误率与字错率，未采用人工平均意见分等听感评分，因此听感层面的协同主张未经验证。

#### 残差瓶颈与人数扩展

未验证范围包括重叠语音与人数扩展。对 47.1% 的说话人归属字错率的分解显示，漏检约 6%，身份误归因约 25% 且与困难集标识错误一致，其余为转写误差，说话人无关字错率为 21.0%，表明跨模态身份绑定是首要瓶颈。开放模型在完整模态融合下表现吃力，而困难集标识任务中所有基线均出现大幅退化，说明静态视觉启发在动态环境中失效。说话人数从 2 增至 3 时说话人归属字错率与标识错误率均明显退化，Gemini3-Pro 呈现相同趋势，说明多方重叠与多说话人干扰仍是当前架构的系统性挑战，换用其他捷径定义或语种场景时困难集差距也可能变化。

#### 公开状态与复现核对

复现须区分三件事。代码与权重方面论文称录用后公开基准数据、代码与模型检查点，论文给出地址对应第三方记录，不证明作者已开源。数据方面原子任务源数据集明确，语音识别、说话人确认、定位与标识分别源自公开语音与音视频数据集，但视觉配准所用 VoxMM 约 464 段的具体划分与描述细化流程需待公开后核对。训练侧已披露三阶段流程与约 1,500,000 条音视频指令的任务覆盖，但优化器与学习率等超参数仍待公开版本核对。系统方面直接运行需要补足未披露的优化器、学习率、批量大小与投影维度，训练三阶段的数据配比与指令模板细节亦需以公开版本为准。

#### 选型权衡与对照建议

工程选型上若目标是高精度说话人定位与免裁剪唇读，该双流设计值得考虑，代价是约 38% 额外词元与相应显存算力增长，且需要 25 fps 连续输入。改用现成检测器的人脸裁剪区域会使困难集标识错误率从 21% 升至 38%，原因在于多人场景级联检测误差与全局线索丢失，包括头部姿态、相对位置与手势等上下文。若目标是在多人强干扰下达到闭源水平的视觉配准精度，当前说话人归属字错率 47.1% 仍落后于 Gemini3-Pro 的 36.6%，而标识错误率 28.5% 则优于对照的 36.3%，数值越低越好，不宜一并视为落后。演示对照应以困难集多人样本与纯音频对照为参照，重点观察嘴部跟踪是否稳定而非仅看容易集得分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率与分帧步长；视觉为基础分支 1 fps 至 2 fps 与增量分支 25 fps，每帧 6 个结构化词元；5.7 s 片段在 420 × 756 分辨率下词元数从 2,257 增至 3,111，推理耗时从 2.62 s 增至 3.13 s，峰值显存从 13.2 GB 增至 17.2 GB，计算量从 26.9 T 增至 38.2 T。
- **训练与评测数据**：第一与第二阶段汇聚 AVSpeech、LRS2、LRS3、VoxCeleb2 与 AVA-ASD；第三阶段构建约 1,500,000 条音视频指令，覆盖语音识别、视觉语音识别、定位、确认、标识与视觉配准日志识别；评测覆盖 LibriSpeech、VoxCeleb2 486 对问答、Columbia-ASD 500 个片段、AVSpeech 942 题与 VoxMM 约 464 段多人对话。
- **算力与训练耗时**：原文未披露训练所用 GPU 或 TPU 型号数量与总步数耗时；开销评测使用 Qwen2.5-Omni-3B 与 V100，给出 5.7 s 片段的耗时、显存与计算量对比。
- **核心超参数与配置**：视觉增量编码器采用 ResNet-18 主干，结构化视觉分词器含 7 × 7 空间卷积与感受野 k = 63 的时间卷积，每帧 6 个词元，输入 25 fps；第三阶段编码器冻结而投影器更新，大语言模型浅层全量微调而深层采用 LoRA，优化器与学习率等原文未披露。
- **推理速度与部署开销**：完整模型相对仅基础视觉增加约 38% 词元，5.7 s 片段推理时间增加约 0.51 s，峰值显存增加 4.0 GB，计算量增加 11.3 T；直接输出身份标签、时间戳与转写文本及人脸坐标，无需唇部裁剪流水线。
- **开源产物与协议状态**：论文正文给出 <https://github.com/HumanMLLM/HumanOmni-Speaker> 并称将在录用后公开基准数据、代码与模型权重；本次收到的第三方可达记录不证明作者仓库已公开，实际可用性以作者页后续更新为准。
- **附录与补充材料要点**：原文未设独立附录章节；关键细节分散于正文，包含困难集人工过滤标准、残差错误分解与说话人数从 2 增至 3 时的退化趋势，许可限制与失效案例原文未披露。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.2/10 | 清晰度 5.6/10 | 影响力 7.3/10 | 开源 3.0/10 | 可复现 4.6/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4632`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4632) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：新增25fps视觉增量编码器以ResNet-18加7×7空间与k为63时间卷积压缩为每帧6词元，显式建模帧间残差并避免朴素ViT超10倍词元膨胀。

- 核心优势：自建Hard集上SL漏检率由3.0%降至0.8%、SI-Hard由33.2%降至21.1%，LRS3免裁剪VSR33.4%接近AutoAVSR的33.0%且AVSR达0.76%。

- 核心优势：保留Gemini3-Pro与多开源基线对照及仅基础、仅增量、双流与管线直接消融，并报告多公开集样本规模与残余误差分解。

- 主要短板：正文第12页基线When写作31.65%与表2和表5的31.5%存在字面出入且原文未解释，影响表文一致性。

- 主要短板：Easy与Hard依赖人工剔除视觉捷径但划分阈值未公开，且定位漏检率空间容差与坐标格式未细述。

- 主要短板：第二三阶段学习率批量优化器步数调度、LoRA秩数层划分及训练设备数量时长等关键复现配置均未说明。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
