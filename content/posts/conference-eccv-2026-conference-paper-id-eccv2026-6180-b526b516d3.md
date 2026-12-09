---
title: "HumanOmni-Speaker: Identifying Who said What and When"
date: 2026-11-29
draft: false
description: "针对全模态大模型靠静态视觉捷径回避音视对齐的问题，本文提出以自然语言视觉注册为输入的 VR-SDR 范式与双流 HumanOmni-Speaker 模型，用 25 fps 每帧 6 个令牌的视觉增量编码器将说话人定位错误率降至 0.8% 并把困难集整体任务做到 47.1% 与 28.5% ，代价是令牌增加约 38% 与显存耗时同步上升且多人重叠仍显著退化。"
tags: ["基准测试", "多模态学习", "语音识别", "说话人分离标注", "声源定位"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "谁在何时说了什么：高频视觉增量如何支撑说话人绑定"
paper_digest_original_title: "HumanOmni-Speaker: Identifying Who said What and When"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6180"
paper_digest_workbench_source_sha256: "604b33f9635b69c717be59096123e915dfad86eff164d1428f531b07b7c7745b"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6180"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "说话人分离标注"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对全模态大模型靠静态视觉捷径回避音视对齐的问题，本文提出以自然语言视觉注册为输入的 VR-SDR 范式与双流 HumanOmni-Speaker 模型，用 25 fps 每帧 6 个令牌的视觉增量编码器将说话人定位错误率降至 0.8% 并把困难集整体任务做到 47.1% 与 28.5% ，代价是令牌增加约 38% 与显存耗时同步上升且多人重叠仍显著退化。"
paper_digest_reader_sections: [{"heading":"多人对话中谁在何时说了什么为何难以端到端回答","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双流视觉与音文汇合的全模态流水线总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"视觉增量编码器如何用每帧 6 个令牌捕捉唇动与轨迹","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练如何冻结与放开不同模块","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"分层基准上的主结果与公平性前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融、帧率与开销：增量来自哪里代价是什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tongyi Lab Alibaba Group"],"name":"Detao Bai"},{"affiliations":["Tongyi Lab Alibaba Group"],"name":"Xihan Wei"},{"affiliations":["Shenzhen University of Advanced Technology","Guangdong Provincial Key Laboratory of Computility Microelectronics","Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences"],"name":"Zhiheng Ma"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"9cb7395405c76561832b9460c443171c353708728d2e24fb44bf442e5cd89bd1","url":"/audio-research-portal/client/papers/2026-11-29/conference-b526b516d36c8a8104dbd463/citation.bib"},"citation.json":{"sha256":"e61ef8d4bcbbc944561edc7e32c23c66e6faed6c0c29866bbf95b60cdceb2a75","url":"/audio-research-portal/client/papers/2026-11-29/conference-b526b516d36c8a8104dbd463/citation.json"},"citation.ris":{"sha256":"a94688461ced452bd0ae0e3b6b26b22c0e3532808fc36467fa79ffb784bc9e1c","url":"/audio-research-portal/client/papers/2026-11-29/conference-b526b516d36c8a8104dbd463/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e552d26ee221670c46c90a7724f6c96ef6984620b0371a6c517280b58311d194","url":"/audio-research-portal/client/papers/2026-11-29/conference-b526b516d36c8a8104dbd463/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6180"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6180"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7e46ad3e7265f0158de6a265d05afc5aa88f135fa604e4669344df91ce250301"
paper_digest_api_reader_plan_sha256: "377461a29f8ddc0a53940657c565480f6c6aa2a9c841f30dbb7d9dddbea0a932"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c0e55e3e23365a99b8c67bc9a3eb5a162000c1abeadb255e87346a2b70b756ec"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0b0eaa08b80af17ee39e64fee6a97a4d362903f85914af2ddea74ca5ded828e6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1089bc021b1f5cba7581071b569b0a2898f8acb76bcb3c1ae024a1e57c0e0e5f"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0f175b348652a69b6347a181c6a3aedc632545910b00531019f234cf70af226d"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"task","id":"task.localization","label":"声源定位"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "58e6d28e977ca7d8d4d4b956b98330a8ed0efd19916f882ec1248f00c1e7f1f7"
paper_digest_publication_view_derivation_sha256: "1dc6e3ce7f35fbb8eccff5de9000888cbc481e8222106c697521cf5f9c0261ad"
paper_digest_publication_view_article_sha256: "3fcc09530c3a574ba5723f959d7bb2c18252a52883a1e46e1593c70115b8c2ab"
---

# 📄 谁在何时说了什么：高频视觉增量如何支撑说话人绑定

> 英文题目：*HumanOmni-Speaker: Identifying Who said What and When*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6180`
> Track：Spotlight




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6180) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)；[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.1/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Detao Bai：Tongyi Lab Alibaba Group
- Xihan Wei：Tongyi Lab Alibaba Group
- Zhiheng Ma：Shenzhen University of Advanced Technology；Guangdong Provincial Key Laboratory of Computility Microelectronics；Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences

## 📌 核心摘要

**问题与瓶颈：** 任务输入为多人对话音视频流与自然语言身份注册描述，例如 Alice 为留长卷发的女性，输出为身份标签、时间戳与转写文本的结构化记录，例如 Alice : our first topic is family... [0.00-6.39s]。现有全模态大模型多采用 1 fps 至 2 fps 稀疏视觉采样，仅保留静态空间语义，丢弃唇动视素与微表情等高频时间动态，类似只处理视频压缩中的静态帧而丢弃动态帧。常规评测同时存在中央主体、手持麦克风与单人构图等视觉捷径，模型可凭单帧启发式取得高分而不对齐音频流与连续面部运动，形成能力幻觉，而直接提高标准视觉变换器采样率会引发二次 token 膨胀并将微弱运动淹没于冗余背景中。

**核心思路与方法架构：** 与最接近基线 Qwen2.5-Omni 相比，改动是保留 1 fps 至 2 fps 视觉基座编码器、音频编码器与语言解码器，新增第二路 25 fps 视觉增量编码器显式编码帧间残差，其余主干保持兼容。沿单条样本追踪，1 s 原始视频以 25 fps 采样得到 25 帧，先经轻量 ResNet-18 提取局部运动特征，再经结构化视觉分词器以 7x7 空间卷积与感受野 k 为 63 的时间卷积压缩为每帧 6 个结构化 token，跨帧送入变换器编码器整合为连贯行为语义。所得视觉时间 token 与视觉空间 token、音频 token 及文本 token 经多层感知机投影对齐后串行送入大语言模型解码器经交叉注意力融合，直接解码出谁在何时说了何内容。第二阶段冻结视觉增量编码器与解码器仅训练投影并隔离基座与音频模态，第三阶段冻结全部编码器仅更新投影，解码器浅层全量微调而深层经低秩适配，推理面向完整片段离线进行，论文中未提及严格因果或流式约束。该设计以密集轨迹与视素表征桥接高频音频流与稀疏视觉语义，直击稀疏采样破坏动态这一根因。

**关键实验与核心代价：** 在 HumanOmni-Speaker Benchmark 的视觉注册说话人日志与识别任务上，HumanOmni-Speaker 的说话人归属词错率 (SA-WER，越低越好 ↓) 为 47.1%，低于同基座微调对照 Qwen2.5-Omni-SFT 的 52.1%，身份识别错误率 (IER，越低越好 ↓) 为 28.5%，低于对照的 31.5%，同期闭源 Gemini3-Pro 在同一基准上 SA-WER 为 36.6% 与 IER 为 36.3%。在说话人定位上，HumanOmni-Speaker 错误率为 0.8%，低于 Qwen2.5-Omni-SFT 的 3.0%、Qwen3-Omni-flash 的 2.8% 与 Gemini3-Pro 的 12.8%，在说话人识别难集上为 21.1%，低于对照的 33.2%。在 LRS3 上视觉语音识别为 33.4%，与专用 Auto-AVSR 的 33.0% 相当，音视频语音识别为 0.76%，低于 Auto-AVSR 的 0.9%，加入视觉使词错率 (WER，越低越好 ↓) 从 3.63% 变为 0.76%，LRS2 上对应从 3.47% 变为 1.36%，但 LRS2 视觉语音识别 29.8% 略高于 Auto-AVSR 的 27.9%，原文如此报告，存在字面算术出入，原文未解释此处为负结果。在 LibriSpeech test-clean 上词错率为 1.88%，低于基座 Qwen2.5-Omni-3B 的 2.2%。全部评测均为客观错误率，论文未提供人工主观 MOS，也未使用 UTMOS / DNSMOS / NISQA 等神经代理指标。代价上，以 5.7 s、420 × 756 片段在 V100 上测得 token 数量从 2257 个变为 3111 个，推理耗时从 2.62 s 变为 3.13 s，峰值显存从 13.2 GB 变为 17.2 GB，浮点运算从 26.9 T 变为 38.2 T，作者称相对朴素 25 fps 视觉变换器逾 10 倍膨胀仅增加约 38% token。

**适用边界与深读导览：** 结论成立于人工过滤去除明显视觉捷径的多人场景且自然语言注册描述具备唯一可绑定性的前提，对三人重叠与身份混淆仍退化明显，残余误差中漏检约占 6%，身份误归约占 25%，跨模态身份绑定仍是首要瓶颈，未覆盖实时流式部署与噪声混响鲁棒性。欲理解身份固定指标与三阶段冻结更新边界可查阅方法概述和架构，欲核对双流消融、流水线退化与唇读增益可查阅实验结果与细节详述。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/HumanMLLM/HumanOmni-Speaker> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人对话中谁在何时说了什么为何难以端到端回答

全模态大语言模型已能把视觉、音频与文本放进统一语义空间， Gemini3 与 Qwen 系列等系统在静态画面描述与干净语音转写上表现强劲。然而进入真实多人对话，模型需要同时回答谁在说话、何时说话与说了什么，这要求把人脸身份、连续声轨与文字描述动态绑定。现有研究把说话人确认、分割与识别拆成孤立原子任务，割裂了三者的时空依赖，也掩盖了跨模态绑定的真实短板。

为看清评测幻觉如何形成，先看任务示例图的上下两部分，上方展示视觉注册分割识别的完整输入输出，下方并列 4 个原子诊断任务。沿箭头对比查询中的自然语言身份描述与输出中的结构化记录，特别注意时间戳与说话人标签是一一绑定的，而非事后重新排列取最优，这种严格绑定正是新范式的关键。

[![原论文 Figure 1：Speaker-Centric examples in HumanOmni-Speaker benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/678c4d57117c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/678c4d57117c/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：说话人任务示例：上方为视觉注册分割识别的查询与结构化输出，下方为四个原子诊断子任务（原论文 Figure 1）。*

像素显示上方为 3 帧双人画面并排，右侧配蓝色声波波形，查询给出 Mike 为长卷黑发女性与 Tony 为黑圆领男性的外观描述，要求只输出 JSON 转写。回复示例为 Mike 首个话题是家庭 [0.00-6.39s] ， Tony 追问长相 [6.43-8.05s] ， Mike 简短确认 [8.85-10.00s] ，身份、文本与起止时间必须同时正确。下方左侧为音频波形配语音识别与说话人确认查询，右侧为双人会议画面配四选一身份辨识与归一化人脸坐标定位查询，共同构成诊断链条。

新范式把注册方式从声纹嵌入改为纯视觉语义描述，评价采用身份固定的 SA-WER （说话人归属词错误率）与 IER （身份固定辨识错误率），两者方向均为越低越好。 SA-WER 要求文字与说话人编号同时正确， IER 累计漏检、误报与混淆时长并除以总时长，均不允许标签重排。困难集由 10 位英语熟练标注员与 3 位高级审核员人工剔除特写、可见麦克风与单人构图等捷径构成，一致性 Fleiss’ κ 为 0.82 ，约 1,500 个样本中有 18% 分歧经裁决解决。

### 双流视觉与音文汇合的全模态流水线总览

与最近基线 Qwen2.5-Omni 相比， HumanOmni-Speaker 保留视觉基础编码器、音频编码器、文本分词器与大语言模型解码器主干，实质增量是新增一路视觉增量编码器。基础分支以 1 fps 至 2 fps 低频采样抽取稳定身份与环境语义，增量分支以 25 fps 高频采样显式编码帧间残差。增量分支采用 ResNet-18 轻量骨干，配合 7 × 7 空间卷积与感受野 k 为 63 的时间卷积，最终每帧只输出 6 个结构化令牌。音频采样率、帧长步长与码率等信号细节原文未披露，通道与特征维度也未给出具体数值。

【教学例子】设想 1 秒双人对话片段，基础分支仅取 1 至 2 帧画面，增量分支取 25 帧画面，每帧 6 个令牌共 150 个令牌，连续音频波形与文本提示分别进入各自编码器。第一步做低频空间语义抽取，第二步做高频残差压缩，第三步做音频与文本编码，第四步经投影对齐后汇入大语言模型统一解码。架构图用颜色区分图像、基础视觉、增量视觉、音频和文本令牌，右侧展开增量编码器的 3 级压缩顺序。

[![原论文 Figure 3：Overview of HumanOmni-Speaker architecture for human-centric speaking scenarios.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2bd5cd6f778d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/2bd5cd6f778d/figure-3.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 3（完整原页）。

*论文图 3：双流架构总览：低频基础分支与高频增量分支经投影汇入大语言模型解码（原论文 Figure 3）。*

左侧 Qwen 视觉基础编码器接收单张图像与低频视频画面，视觉增量编码器接收以 25 fps 采样的密集画面，音频波形进入音频编码器，文本进入分词器。不同颜色令牌汇入 HumanOmni-Speaker 主干，右侧自下而上展示增量分支先用 ResNet 抽取局部特征，再经结构化分词器压缩，最后由 Transformer 整合跨帧信息。论文正文给出的压缩规格是每帧 6 个增量令牌，避免朴素高频采样的令牌膨胀。

4 路令牌经各自多层感知机投影对齐到共享语义空间，再由大语言模型统一解码出带身份、时间戳与转写的内容。原文称融合经由跨注意力实现深度理解，但未给出注意力层数与维度。推理执行路径方面，原文未披露自回归分块流式、前瞻窗口、缓存策略、采样步数、 TTFA （首次令牌时延）与 RTF （实时率），仅给出离线整段推理的令牌量与耗时对比，部署时应按离线整段理解。

### 视觉增量编码器如何用每帧 6 个令牌捕捉唇动与轨迹

视觉增量编码器分 3 级工作，局部特征感知用 ResNet-18 在 25 fps 下平衡算力与局部运动捕获，重点保留嘴部与人脸边缘的高频变化。结构化视觉分词器先以 7 × 7 空间卷积聚合邻域，再以大感受野时间卷积压缩稠密特征，每帧只保留 6 个结构化令牌以抑制背景冗余。全局上下文编码用 Transformer 编码器跨帧整合离散增量，形成连贯行为语义。音频与文本编码器与 Qwen2.5-Omni 保持一致，未引入新的声学前端。

为验证增量分支是否真正盯住说话人，可观察 Grad-CAM 注意力图的 4 帧连续变化，注意蓝色高响应区是否稳定落在嘴部虚线框内。对比背景红色低响应区与嘴部黄蓝高响应区的相对位置，判断轨迹连续性与身份锁定能力，这种可视化直接检验高频分支是否学到运动基元而非背景统计。

[![原论文 Figure 4：The attention maps generated by Grad-CAM show that Visual Delta Encoder successfully localizes…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/bab0038850ad/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/bab0038850ad/figure-4.png)

> **图片来源：** 原论文 PDF 第 9 页 Figure 4（出版显示裁切）。

*论文图 4：增量编码器注意力热力图：四帧中高响应区持续锁定说话人嘴部（原论文 Figure 4）。*

像素为 4 张横向拼接的暗红热力图，中央均有黄绿光晕包裹的蓝色核心，蓝色核心外套黑色虚线框并以两条横向虚线标出垂直漂移范围。4 帧中高亮区始终压在人物嘴部附近，人物手势与身体移动时背景保持暗红，说明浅层卷积持续锁定嘴部运动基元。这种无需人脸对齐与唇部裁剪的整帧输入方式，保留了头姿、相对位置与手势等全局上下文，避免了级联检测误差。

基于上述表示，编码器获得两项关键能力，一是 25 fps 采样下的空时说话人跟踪，提供整体任务所需的连续空间轨迹。二是细粒度视素建模，直接从原始视频提取视觉音素，支撑端到端唇读并在 LRS2 与 LRS3 上达到与专用模型可比的水平。相比朴素提高视觉 Transformer 至 25 fps 将带来 10 倍以上令牌膨胀的方案，结构化压缩把额外开销控制在约 38% ，形成高频感知与效率之间的权衡。

### 三阶段训练如何冻结与放开不同模块

#### 训练分工与数据来源

第一阶段预训练视觉增量编码器，聚合 AVSpeech 、 LRS2 、 LRS3 、 VoxCeleb2 与 AVA-ASD 构成的大规模说话人中心数据。共享编码器骨干上挂多任务头，同时优化人脸中心点回归的空间跟踪目标与来自 CoGenAV 的 VSR （视觉语音识别）与 AVSR （音视语音识别）目标。这种联合优化使编码器同时学会连续空间位移跟踪与时域视素特征抽取，为后续对齐打下运动基础。

双流分工解释了高频分支的必要性，视觉基础编码器以 1 fps 至 2 fps 保留稳定身份与环境语义，难以保留唇动与微表情等高频动态。视觉增量编码器以 25 fps 显式压缩帧间运动残差，每帧仅输出 6 个结构化令牌，既获得连续轨迹与细粒度视素，又避免朴素提高采样带来的令牌激增与背景冗余淹没运动信号。浅层可视化显示其持续锁定说话人脸部与嘴部，为整体绑定提供运动基元。

增量分支内部按 3 级展开，局部感知采用轻量 ResNet-18 骨干，在 25 fps 下兼顾计算效率与局部运动捕获。结构化分词器以 7×7 空间卷积与感受野为 63 的时间卷积压缩稠密特征，每帧只保留 6 个结构化令牌，全局上下文编码再跨帧整合离散增量，形成连贯行为语义。该设计把高频音频流与稀疏高层视觉语义衔接起来，既保留唇部视素保真度，又避免背景冗余淹没运动信号。

#### 对齐隔离与联合微调

第二阶段做模态对齐，冻结视觉增量编码器与大语言模型解码器，只优化轻量多层感知机投影层。训练时旁路源自 Qwen2.5-Omni 的视觉基础编码器与音频编码器，大语言模型只接收增量分支特征。这种严格隔离迫使模型把高保真视素细节与运动轨迹翻译为可解释行为语义，避免依赖已建模态的表征捷径，确保增量特征真正被理解。

第三阶段端到端联合微调，构建约 1,500,000 条音视指令，覆盖 ASR （自动语音识别）、 VSR 、说话人定位、确认、辨识与整体任务。统一指令格式把原始视频帧、连续音频波形与文字提示装入同一模板，使多说话人干扰下的身份、时间与内容绑定可端到端学习。所有结构编码器严格冻结，各自多层感知机投影层参与更新，保留原有语音识别通路不受干扰。

大语言模型采用混合高效策略，浅层全量微调以促进早期深度跨模态融合，深层用 LoRA （低秩适配）调整，在保留生成质量的同时最大化空时协同。基础分支保留稳定身份与环境上下文，增量分支专注帧间残差与视素轨迹，共同输入共享解码器推理身份、时间与内容。音频与文字编码器与 Qwen2.5-Omni 保持一致，通过功能分工维持低负载。原文未披露优化器类型、学习率、批大小、训练步数与总耗时，损失权重与温度系数也未给出，推理配置沿用 Qwen2.5-Omni-3B 主干，训练用硬件规模原文未披露。

### 分层基准上的主结果与公平性前提

#### 评测协议与分层统计

评测覆盖声学、视觉与多模态 3 个层次，指标方向均为越低越好，包含 WER （词错误率）、说话人确认错误率、定位缺失率、辨识错误率、 SA-WER （说话人归属词错误率）与 IER （身份固定辨识错误率）。数据划分上， SL （说话人定位）与 SI （说话人辨识）显式分为简单集与困难集，困难集人工剔除特写、可见麦克风、单人构图与居中强光等捷径。所有模型均经提示调优后取最优表现，比较时需注意闭源模型参数未知，开源模型有 3B 与 7B 之分，均为离线整段解码，原文未披露因果流式差异。下表为基准统计的原始摘录，列数遵循原表。

| Level Speaker-Task | Modality | . Evaluation Framework Core Competency | Metric |  | Benchmark Statistics Samples Duration Avg Pers. Avg Spk. |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Holistic Vision-Registered Speaker | A-V-T | Omni-modal comprehension | SA-WER(%) ↓ | 464 | 1.2h | 3.4 | 2.1 |
| Diarization Recognition (VR-SDR) |  | across audio, text, and video | IER (%) ↓ |  |  |  |  |

上表原始摘录仅完整呈现整体层 VR-SDR （视觉注册说话人分割识别）一行，即 464 个片段、 1.2 h 时长、平均 3.4 人与 2.1 位说话人，其分行 IER 行对应同一任务的时间维度。原文正文与完整 Table 1 还给出 SR （语音识别）为 2,620 个样本与 5.4 h ， SV （说话人确认）为 486 对问答与 1.0 h ， SL 为 500 个片段与 0.62 h ， SI 为 942 个样本与 1.3 h ，平均人数与说话人数各不相同。困难集均为多人与非主体构图，单帧无法可靠推断身份，迫使模型做真正的音视时序对齐。

#### 主结果与语音保持

主结果比较闭源 Gemini3-Pro 、 Qwen3-Omni 系列、开源 OLA 、 VITA1.5 、 Qwen2.5-Omni 3B 与 7B ，以及同基线微调与本文 HumanOmni-Speaker 。下表为基于正文逐字引文整理的精简总结，只保留定位与整体任务困难集三列，更多行列见原文完整 Table 2（本精简表未列出）。精简表内方向均为越低越好，不跨表混用指标。

| 模型 | 说话人定位 简单集 错误率 | 视觉注册分割识别 困难集 说什么 错误率 | 视觉注册分割识别 困难集 何时 错误率 |
| --- | --- | --- | --- |
| Gemini3-Pro | 12.8% | 36.6% | 36.3% |
| Qwen2.5-Omni 微调基线 | 3.0% | 52.1% | 31.5% |
| HumanOmni-Speaker | 0.8% | 47.1% | 28.5% |

三项错误率都越低越好，定位简单集上 HumanOmni-Speaker 为 0.8% ，微调基线为 3.0% ， Gemini3-Pro 为 12.8% 。整体任务困难集上， Gemini3-Pro 的说话内容错误率为 36.6% ，低于 HumanOmni-Speaker 的 47.1% 与微调基线的 52.1% 。说话时间错误率以 HumanOmni-Speaker 的 28.5% 为最低，低于微调基线的 31.5% 与 Gemini3-Pro 的 36.3% 。原论文正文一处将基线时间错误率写作 31.65% ，这里采用表 2 与表 5 一致报告的 31.5% 。原文完整 Table 2（本精简表未列出）的 SI 困难集从 33.2% 降至 21.1% ， SV 降至 13.2% ，残余 47.1% 中约 6% 为漏检、约 25% 为身份错配。

下表为 LibriSpeech 语音识别的精简子表，列数遵循原表，仅展示全模态模型行以核查新增视觉分支是否损害原有声学通路。开发集与测试集各分干净与其他子集，数值保留一位小数，方向越低越好。精简范围为表头第 1 行加第 9 至第 14 行，完整行列见原文表 4 ，本精简表未列出音频专用模型行。

| Method Model Size | Librispeech-dev | Librispeech-test |
| --- | --- | --- |
| HumanOmni [40] 7B | 3.8\|7.5 | 3.7\|8.0 |
| VITA [16] 7B | 7.6\|16.6 | 8.1\|18.4 |
| Mini-Omni2 [36] 7B | 4.7\|9.4 | 4.8\|9.8 |
| OLA [23] 7B | 1.9\|4.4 | 1.9\|4.2 |
| Qwen2.5-Omni [37] 3B | 2.0\|4.1 | 2.2\|4.5 |
| HumanOmni-Speaker 3B | 1.91\|4.16 | 1.88\|4.56 |

在本精简表展示行列中，测试集干净子集 HumanOmni-Speaker 以 1.88% 为最低，优于 OLA 的 1.9% 与 Qwen2.5-Omni-3B 的 2.2% 。开发集干净子集则未胜出， OLA 为 1.9% ，本文为 1.91% ，存在明确未胜出项。其他集上本文为 4.16% 与 4.56% ，与基线基本持平，说明新增视觉分支未损害声学通路。唇读方面 LRS3 纯视觉为 33.4% ，略高于 AutoAVSR 的 33.0% ，加入视觉后音视识别在 LRS2 从 3.47% 降至 1.36% ，在 LRS3 从 3.63% 降至 0.76% 。本研究无 MOS （平均意见分）人工听测，仅基于客观错误率，未报告方差与置信区间。

### 消融、帧率与开销：增量来自哪里代价是什么

#### 组件有效性与流程对比

消融从特征组合、流程形态、超参与开销四视角验证设计，下表为原始消融摘录，列数遵循原表，数值保留一位小数与括号内相对改善。比较包含纯视觉基础、纯视觉增量、双视觉融合以及先分割后辨识的分段组合流程，有助于定位增量分支的独立贡献。

|  | Feature-type visual base \| visual delta \| audio Loc. | Speaker VR-SDR VR-SDR (↓) What (↓) When (↓) |
| --- | --- | --- |
| pipeline-based | Yes \| No \| Yes | - 64.2 39.3 |
|  | Yes \| No \| Yes | 3.0 52.1 31.5 |
| HumanOmni Speaker | No \| Yes \| Yes | 1.2 - - |
|  | Yes \| Yes \| Yes | 0.8 (-73%) 47.1 (-9.6%) 28.5 (-9.5%) |

上表显示仅增量分支在定位上已达 1.2% ，优于仅基础分支的 3.0% ，双分支融合进一步降至 0.8% ，相对改善为 73% 。整体任务从 52.1% 与 31.5% 降至 47.1% 与 28.5% ，相对改善各约 9.6% 与 9.5% 。分段组合流程以 64.2% 与 39.3% 显著更差，改用裁剪人脸输入会使困难集辨识从 21% 升至 38% ，证明保留全局上下文的端到端必要性，缺失的纯音频与纯文本消融原文未补充。

#### 超参与开销权衡

超参敏感性决定每帧令牌与采样帧率的取舍，下图左为令牌数对定位缺失率的影响，右为帧率对视觉语音识别词错误率的影响。注意左图纵轴为缺失率，右图纵轴为词错误率，横轴分别为令牌数与帧率，观察拐点位置可判断继续增加资源的边际收益，这对工程选型具有直接指导意义。

[![原论文 Figure 6：(a) Effect of token number on SL task. (b) Effect of FPS on VSR task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0dbd3b019dd3/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/0dbd3b019dd3/figure-6.png)

> **图片来源：** 原论文 PDF 第 15 页 Figure 6（出版显示裁切）。

*论文图 6：超参敏感性曲线：左为令牌数对定位缺失率影响，右为帧率对唇读错误率影响（原论文 Figure 6）。*

像素显示左图令牌数为 1 时缺失率高于 7% ，增至 4 时降至约 2.6% ， 6 与 9 时均稳定在约 1.2% ，说明 6 为最优平衡。右图 2 fps 时词错误率高达约 140% ， 8 fps 降至约 78% ， 16 fps 降至约 44% ， 25 fps 达最优约 33% ，证实低帧率无法唇读。开销上， 5.7 s 与 420 × 756 片段从 2,257 个令牌增至 3,111 个，耗时从 2.62 s 增至 3.13 s ，显存从 13.2 GB 增至 17.2 GB ，计算量从 26.9 T 增至 38.2 T ，额外令牌仅约 38% ，远优于朴素高频方案 10 倍以上膨胀。

### 假设边界、复现前提与工程选型建议

#### 适用边界与退化规律

当前结论成立于平均 3.4 人与 2.1 位说话人的中等规模对话，对应整体任务约 464 段共 1.2 h 的多说话人片段。作者将 47.1% 的说话人归属词错误率拆开分析，报告漏检约占 6% ，身份错配约占 25% ，其余来自转写错误。单独计算不区分说话人的词错误率为 21.0% 。说话人数从 2 人增至 3 人时两项指标均显著退化， Gemini3-Pro 呈现相同趋势，说明多人重叠语音是现有全模态架构的系统性难题。

更大规模会议、强混响、远场与遮挡条件原文未评测，极端多说话人与长时间跟踪的外推能力未知。光照变化、侧脸与快速头部运动下的轨迹稳定性，以及级联检测裁剪分类的误差传递对比，仅在困难集上部分触及。评测均为离线整段解码，未验证流式分块与佩戴式助手的实时性，仅用客观错误率，未做 MOS （平均意见分）人工听测，也未报告方差与置信区间。

困难集设计进一步限定了结论外延，容易集多含特写、手持话筒与单人构图等视觉捷径，所有模型误差多在 10% 以内。容易与困难按视觉捷径划分，出现特写、可见话筒、单人构图或中央打光其一即判为容易集，否则归入困难集。困难集只保留复杂多人与非主体构图，单帧静态画面无法可靠推断身份，必须依赖时域音视对齐。去除捷径的困难集上基线急剧退化，而增量编码器把困难集辨识误差从 33.2% 降至 21.1% ，定位误差从 3.0% 降至 0.8% ，验证了高频感知的必要性。

#### 复现区分与选型实务

复现需区分三件事，代码方面论文给出地址并称接受后公开基准数据集、代码与模型检查点，权重下载方面同样称接受后提供，系统可直接运行方面未给出环境、脚本与一键复现说明。该地址第三方检查显示当前可访问，但这只证明链接可达，不证明作者已完成开源。训练侧优化器、学习率与批大小原文未披露，三阶段训练框定了可复现范围，预训练、对齐隔离与联合微调各有明确冻结边界。

开销测量使用 420 × 756 画面与 Qwen2.5-Omni-3B 主干，在 V100 上针对 5.7 s 片段给出单点结果。令牌数从 2,257 个增至 3,111 个，推理耗时从 2.62 s 增至 3.13 s ，显存峰值从 13.2 GB 增至 17.2 GB ，浮点运算总量从 26.9 T 增至 38.2 T 。朴素高帧率方案会带来 10 倍以上令牌膨胀，结构化设计只增加约 38% 令牌，在高频时域感知与计算效率之间取得平衡。

选型上，若只需干净单人转写，沿用 Qwen2.5-Omni 基础分支已足够，新增增量分支徒增约 38% 令牌与显存耗时。若需多人场景的定位、困难集辨识与整体绑定，或原生端到端唇读与高精度空间定位， 25 fps 加每帧 6 个结构化令牌是经消融验证的平衡点。标注由 10 位通过大学英语专业 8 级或同等认证的标注员与 3 位资深核查员完成，在约 1,500 个样本上弗莱斯一致性系数为 0.82 ，约 18% 分歧经核查员裁决，身份固定指标均不允许标签重排取优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频为视觉基础编码器 1 fps 至 2 fps 与视觉增量编码器 25 fps ，每帧输出 6 个结构化令牌，音频采样率、帧长步长与码率原文未披露
- **训练与评测数据**：预训练聚合 AVSpeech 、 LRS2 、 LRS3 、 VoxCeleb2 与 AVA-ASD ，评测用 LibriSpeech 干净集、 VoxCeleb2 测试集、 Columbia-ASD 、 AVSpeech 与 VoxMM ，联合微调用约 1,500,000 条音视指令覆盖转写、唇读、定位、确认、辨识与整体任务
- **算力与训练耗时**：原文未披露训练用硬件型号数量与训练时长，开销测量在 V100 上针对 5.7 s 与 420 × 756 片段完成
- **核心超参数与配置**：视觉增量用 ResNet-18 、 7 × 7 空间卷积与感受野 k 为 63 的时间卷积，每帧 6 个令牌与 25 fps ，投影为轻量多层感知机，大语言模型浅层全量微调深层用 LoRA 调整，优化器与学习率原文未披露
- **推理速度与部署开销**：5.7 s 片段令牌从 2,257 个增至 3,111 个，耗时从 2.62 s 增至 3.13 s ，显存从 13.2 GB 增至 17.2 GB ，计算量从 26.9 T 增至 38.2 T ，额外令牌约 38%
- **开源产物与协议状态**：论文给出 <https://github.com/HumanMLLM/HumanOmni-Speaker> 地址并称接受后公开基准数据集、代码与模型检查点，当前链接可访问不代表已完成开源，环境与一键运行说明原文未披露
- **附录与补充材料要点**：原文未披露附录证明与补充细节，许可限制未说明，失效分析分散在多人重叠退化与身份绑定瓶颈讨论中

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 5.1/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6180`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6180) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6777.pdf)
- Track：Spotlight

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：完整双流定位误差从3.0%降至0.8%，SA-WER从52.1%降至47.1%，单增量已从3.0%降至1.2%具空间意识。

- 核心优势：提出身份固定SA-WER与IER公式并配套去捷径Easy/Hard划分，在约1500样本上Fleissκ达0.82。

- 核心优势：无裁剪原始视频下LRS3视觉语音识别33.4%与专用Auto-AVSR相当，音视频融合达0.76%实现增益。

- 主要短板：残余47.1%分解为6%加25%加21.0%合计约52%存在字面算术出入，LRS2负结果亦未解释。

- 主要短板：训练超参、优化器、调度与解码配置缺失，变换器层数与低秩适配秩等关键复现细节未披露。

- 主要短板：整体任务仅464片段1.2h规模有限，闭源对照为最优提示调优但提示细节未公开公平性难核查。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
