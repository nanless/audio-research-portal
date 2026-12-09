---
title: "SpeechRole: A Large-Scale Dataset and Benchmark for Evaluating Speech Role-Playing Agents"
date: 2026-11-30
draft: false
description: "本文针对语音到语音角色扮演缺乏大规模数据与保留副语言信息的评测这一问题，构建 98 个角色约 111,000 段合成对话与三维八指标成对参照评测，证明近期端到端系统已接近级联系统但韵律与情感仍弱，而基于 Qwen2.5-Omni 的角色微调可提升已知与未知角色表现，结论仅在合成参照与受控对比条件下成立。"
tags: ["基准测试", "数据集", "评测协议", "语音对话系统"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音角色扮演需要怎样的数据与评测"
paper_digest_original_title: "SpeechRole: A Large-Scale Dataset and Benchmark for Evaluating Speech Role-Playing Agents"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2196"
paper_digest_workbench_source_sha256: "c93e35026ad42e7561786180ec3cbc353272a69a4a50e1bd45a85f6cc7243e44"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2196/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2196.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "本文针对语音到语音角色扮演缺乏大规模数据与保留副语言信息的评测这一问题，构建 98 个角色约 111,000 段合成对话与三维八指标成对参照评测，证明近期端到端系统已接近级联系统但韵律与情感仍弱，而基于 Qwen2.5-Omni 的角色微调可提升已知与未知角色表现，结论仅在合成参照与受控对比条件下成立。"
paper_digest_reader_sections: [{"heading":"为何语音角色扮演需要可控数据与可比评测","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一框架如何串起角色抽取到多维打分","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对话任务如何覆盖内在推理与经历叙述与社会交往","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"参考音色筛选与时长分布如何支撑合成对话","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"角色专用微调如何组织与复现","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"端到端与级联系统在三维指标上呈现何种差距","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"参照后端与计分形式是否改变系统排序","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"受控合成参照下的结论边界与选型建议","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Fudan University"],"name":"Changhao Jiang"},{"affiliations":["Fudan University"],"name":"Jiajun Sun"},{"affiliations":["Fudan University"],"name":"Yifei Cao"},{"affiliations":["Fudan University"],"name":"Jiabao Zhuang"},{"affiliations":["Fudan University"],"name":"Xinmeng Che"},{"affiliations":["Fudan University"],"name":"Hui Li"},{"affiliations":["Fudan University"],"name":"Xiaoran Fan"},{"affiliations":["Fudan University"],"name":"Ming Zhang"},{"affiliations":["Fudan University"],"name":"Junjie Ye"},{"affiliations":["Fudan University"],"name":"Shihan Dou"},{"affiliations":["Fudan University"],"name":"Zhiheng Xi"},{"affiliations":["Fudan University"],"name":"Jingqi Tong"},{"affiliations":["Fudan University"],"name":"Yilong Wu"},{"affiliations":["IEIT Systems Co., Ltd."],"name":"Baoyu Fan"},{"affiliations":["Fudan University"],"name":"Tao Ji"},{"affiliations":["Fudan University"],"name":"Tao Gui"},{"affiliations":["Fudan University"],"name":"Qi Zhang"},{"affiliations":["Fudan University"],"name":"Xuanjing Huang"}]
paper_digest_abstract_sha256: "c55162fc428910ede7eaa9885a6eef0c704d19412042c2238a266772994adaba"
paper_digest_sidecars: {"citation.bib":{"sha256":"269d7d14e17b7510e8eac710abb2cf4634a9c724f7a1507253d49db5db345897","url":"/audio-research-portal/client/papers/2026-11-30/conference-0cf07c27025c136e5ce3096d/citation.bib"},"citation.json":{"sha256":"6dcbd560b23a988bdc28e4cf891376b56a17254bf2a0fe0cb10909d0b40cd4fd","url":"/audio-research-portal/client/papers/2026-11-30/conference-0cf07c27025c136e5ce3096d/citation.json"},"citation.ris":{"sha256":"17f1c5c2ec07fc005cf8ce7b8e0c158514fc8b03437ee3eb55d709eb9d3bcc33","url":"/audio-research-portal/client/papers/2026-11-30/conference-0cf07c27025c136e5ce3096d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9f7283060f070c0aadfa4d8630e3b0772c1a5e6cf53efabcd7aef91f37a59899","url":"/audio-research-portal/client/papers/2026-11-30/conference-0cf07c27025c136e5ce3096d/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2196"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2196"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2196"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2196/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2196.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "4a53b7045a429edb9eebbe9aea9cc74838f805ad8c4c9c3cc60042d2c12882c9"
paper_digest_api_reader_plan_sha256: "5053ae215ac0f97130a0289b2b234ec868fc8598d5947de151bb038b7846b617"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "50d674222ae3e900b211569d65dea562f7aaa3b49bec09d7637bbad3c39926b6"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b3f3f35e70be3a86e519777bf73f0302d097588a6f4583b06d5d971d85fa97d5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "124023d65fc6b074a4b09d8e7f5685fc6b3ff53d0dd605732b6cafe526c8ba81"
paper_digest_api_reader_author_count: 18
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "406445974eba3424e3da6ba9b921e4498852b87046ee812fcff83977be7c6fab"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语音角色扮演需要怎样的数据与评测

> 英文题目：*SpeechRole: A Large-Scale Dataset and Benchmark for Evaluating Speech Role-Playing Agents*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2196`
> DOI：`10.18653/v1/2026.emnlp-main.2196`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2196/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2196.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.1/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 7.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Changhao Jiang：Fudan University
- Jiajun Sun：Fudan University
- Yifei Cao：Fudan University
- Jiabao Zhuang：Fudan University
- Xinmeng Che：Fudan University
- Hui Li：Fudan University
- Xiaoran Fan：Fudan University
- Ming Zhang：Fudan University
- Junjie Ye：Fudan University
- Shihan Dou：Fudan University
- Zhiheng Xi：Fudan University
- Jingqi Tong：Fudan University
- Yilong Wu：Fudan University
- Baoyu Fan：IEIT Systems Co., Ltd.
- Tao Ji：Fudan University
- Tao Gui：Fudan University
- Qi Zhang：Fudan University
- Xuanjing Huang：Fudan University

## 📌 核心摘要

**问题与瓶颈：** 语音角色扮演智能体需完成语音到语音的在戏应答，输入为用户语音与角色设定，输出为保持角色音色、韵律、情感与人格知识一致的角色语音，并维持多轮连贯。既有角色扮演研究集中于文本，忽视音高、节奏、重音与音色等副语言线索对人格与意图的承载，少量语音尝试缺乏可扩展数据与可比评测。人工听评虽能感知自然度与演技，但成本高且难以跨研究复现，而依赖语音转文本再打分的链路会丢弃韵律与情感证据，无法衡量语音表现力与扮演保真度。

**核心思路与方法架构：** 与最接近的文本角色扮演加独立语音合成基线相比，增量在于用同一合成管线同时构造大规模训练对话与对照可控的多参考直接语音评测，保留副语言信息。对单个角色，以其画像、背景与台词为条件，用 gpt-4.1-2025-04-14 生成约 800 段单轮与 800 段多轮文本对话，经 embedding 去重后保留语义差异样本。并行一路从影视与游戏音频中经 ffmpeg 转为单声道 16 kHz WAV，再经 Emilia 分离、说话人日志与语音活动检测得到 3 秒至 10 秒片段，语音质量代理指标 DNSMOS P.835 OVRL 低于 3 分剔除，经 Whisper-large-v3-turbo 转写加语言模型推断加人工核验映射到角色，用 CAM++ 说话人嵌入选平均余弦相似度最高片段作参考音色。以该参考为条件，CosyVoice2、F5-TTS 与 E2 TTS 各合成一版角色语音以弱化单一合成器伪影，用户侧用固定音色的 VolcEngine TTS 合成。评测一路将候选语音与 3 个不同后端参考并排送入 gemini-2.5-pro，先给简短理由再按 1 分至 10 分打分，实例得分为 3 个候选分与参考分比值的平均，系统得分为全部实例平均，覆盖交互、语音表现与扮演保真共 8 个维度。

**关键实验与核心代价：** 数据规模为 98 个角色与 111k 段语音到语音对话，训练集含 78 个角色的 89461 段样本与 875.25 小时语音，域外集含 20 个未见角色的 21993 段样本与 203.60 小时语音，测试集含 98 个角色的 392 段会话与 1448 条角色话语约 4.20 小时语音。在 SpeechRole-Eval 上，英文 Overall 从 Qwen2.5-Omni 基线的 0.568 提高到 SpeechRole-Agent 的 0.801，中文 Overall 从 0.706 提高到 0.936，均高于同一基线，英文追平同期 Qwen3-Omni 的 0.801，中文高于 Qwen3-Omni 的 0.841。近期端到端已大幅缩小与级联差距，但跨语言与多轮仍不均匀。人工与自动的系统排序一致性较高，英文 Spearman ρ 为 0.67 至 0.98，中文为 0.64 至 0.96，多数维度 Human–LLM Agreement 超过 0.75，但中文韵律一致性与情感恰当性 Kendall τ 仅 0.43，判为诊断性指标。代价与稳健性方面，去掉 F5-TTS 参考后排序仍高度一致，英文 Spearman ρ 为 0.9762，中文为 0.9286，而开放语音评测者出现天花板，MiMo-Audio 有 56.6% 并列与 91.9% 集中于 9 分对 9 分或 8 分对 9 分，区分度不足。

**适用边界与深读导览：** 结论仅在合成参考对照下成立，短参考片段主要约束音色而非完整演技、情感跨度与上下文 delivery，语言限于英文与中文，评测为零样本平均行为，未覆盖细粒度可控、长期人设漂移与对抗模糊指令。自动法官 gemini-2.5-pro 排序与专家一致但未校准，韵律与情感维度需与其余维度联合解读。深究去重阈值、参考选择与比值打分稳定性可查阅下文方法与附录 F 的跨 TTS、说话人相似度与开放法官分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/yuhui1038/SpeechRole> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何语音角色扮演需要可控数据与可比评测

文字角色扮演已经积累了较多方法，常见做法是为大语言模型设定人物小传与社会关系，再要求其以特定口吻作答。从早期人物一致性对话与共情对话，到 ChatHaruhi 与 RoleLLM 等显式扮演方法，评测多围绕知识是否虚构与性格是否稳定展开。这条路线在文字层面形成了数据与指标积累，但默认忽略了声音。人物在真实交流中依靠音高与节奏与停顿传递身份，而文字转写会把这些信息抹平。

语音到语音的角色智能体要求直接听懂用户语音，再以目标人物的音色与说话方式直接输出语音，并在多轮中保持连贯。这比文字扮演多出两层约束，一是声音要像该人物，二是表达要符合当下情绪与场景。音高与节奏与语调与音色还会影响性格与情绪与意图的传达，同一句话换一种说法给人的角色感受完全不同。已有尝试开始强调语音的作用，但公开可用的大规模语音对话与统一打分手段仍然稀缺。自然录音难以大量获取且涉及版权，人工听评又贵又难复现，导致不同系统之间难以公平比较。

#### 两种语音路线的对照难点

已有主流路线分为两类。级联式先做语音识别，再由文字模型推理，最后做语音合成，模块成熟但误差容易累积，跨模态信息也容易丢失。端到端式由同一模型直接完成语音理解与语音生成，延迟更低但角色与韵律控制更难。两类路线此前缺少同一套保留副语言信息的对照，文字转写评测无法反映音色与韵律差异，人工评测又难以规模化。角色语音的获取与清洗同样困难，需要在版权约束下做声源分离与说话人区分与质量过滤。原文从影视剧与电影与动画与游戏中挑选 98 个角色，其中 18 个来自 ChatHaruhi、80 个来自 RoleLLM，兼顾语言与性别与性格，并优先选择嗓音特点鲜明的对象。原始声音统一转为单声道 16 kHz 波形，再经分离与区分与端点检测切成 3 秒至 10 秒的单人片段，质量过低者被滤除，转写后结合上下文判别身份并经人工核对。

#### 数据与评测的分工定位

为此作者提出 SpeechRole 这一统一框架，一侧建设 SpeechRole-Data，大规模合成 98 个角色的语音对话，提供音色与韵律多样的训练材料。人物小传覆盖性情偏好与社会关系，台词覆盖独白与对白，生成时以这些材料约束故事与性格一致。每角色初始生成约 800 段单轮与约 800 段多轮文本，再按语义相似度去重保留多样样本。结构化材料分为 3 类，分别是性情偏好的角色小传、社会身份与人际关系的背景、独白与对白的代表性台词，三者共同约束生成。每角色用说话人向量余弦相似度选出最具代表性的参考音，再以 3 种合成后端分别克隆音色与韵律以减少单一系统的偏差，用户侧则用固定音色合成以保持对照稳定。另一侧建设 SpeechRole-Eval，直接对生成语音打分而不经过语音转文字，覆盖交互能力与语音表达与角色保真 3 个维度。参照音频本身也是合成的，因此该基准定位为受控可比的系统排序工具，而非对演员级扮演的完整度量，后续结论都应在这个前提下理解。

### 统一框架如何串起角色抽取到多维打分

框架起点是影视剧与游戏与动画等来源，例子包括原神与生活大爆炸与福尔摩斯与蜘蛛侠与权力的游戏与疯狂动物城。来源经过筛选得到角色集合，经过抽取得到剧本与原始声音。角色侧形成人物画像与背景与代表性台词，声音侧形成可用于模仿的参考片段。两路信息在中间汇合，先由大语言模型生成文字对话，再经语音合成得到用户与角色双声道语音对话。

[![原论文 Figure 1：Overview of the SpeechRole framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cacb79f253f3/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cacb79f253f3/figure-1.png)

*论文图 1：框架总览：从影视来源筛选角色与声音到文本对话合成语音再到成对打分（原论文 Figure 1）。*

中部 3 个深色块分别对应人物画像与所处环境关系与叙述独白对话等台词，灰色块对应人物声音，蓝色块对应文字对话经语音合成指向语音对话。箭头标明合成方向由文字指向语音，人物声音以弧形箭头汇入合成。下方语音对话作为输入进入多模态角色智能体，区分端到端与级联两种形态，生成输出音频。再与参考音频一起送入打分模型，左侧输出交互能力与语音质量与角色保真 3 组分数，虚线表示参考音频来自已建对话。

评测不做转写，而是让人耳可感的维度直接在语音上比较。交互能力看是否紧扣指令与上下文连贯，语音表达看流畅与自然与韵律一致与情感恰当，角色保真看性格与知识是否符合人物设定。每个样本同时比较候选回答与高质量参考回答，先写简短理由再给出 1 分至 10 分的成对分数。每个实例使用 3 种不同合成后端得到的参考，取候选与参考比值的平均作为最终得分，以减少单一合成痕迹带来的偏向。

需要明确的边界在原文中已经写明。参考音频由语音合成得到，短参考片段主要约束音色而非完整表演风格，打分模型虽与人工排序一致性较高，但不是听觉感知的完全替代。韵律一致与情感恰当更为主观，出现削波与声码器噪声与不自然停顿与闷音与机械韵律等底层瑕疵时，自动打分可能不够敏感。因此后文把这两项当作诊断性指标，与其余指标联合解读。

### 对话任务如何覆盖内在推理与经历叙述与社会交往

数据建设先解决人物从哪里来。作者从 ChatHaruhi 取 18 个角色，从 RoleLLM 取 80 个角色，共 98 个，兼顾语种与性别与性格，优先选择声音有辨识度的对象。每个角色整理 3 类材料，一是气质与偏好等人物画像，二是社会身份与关系等背景，三是对话与独白等代表性台词。生成时以这些材料为约束，用 gpt-4.1-2025-04-14 为每个角色生成约 800 段单轮与约 800 段多轮文字对话，内容围绕主线剧情并保持性格与故事一致。

[![原论文 Figure 2：Examples of the three major task categories in SpeechRole.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cacb79f253f3/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cacb79f253f3/figure-2.png)

*论文图 2：三类任务示例：内在推理追问动机，经历叙述追问历史，社会交往追问建议（原论文 Figure 2）。*

3 类任务在图中左右并列，每类上方给出定义与下属子类型名称，下方给出语音对话示例。左侧内在推理关注主观世界，以雷神被缚于苏尔特尔巢穴为例追问当时所想与是否恐惧预言。中间经历叙述强调回忆与讲述，以胡桃介绍往生堂早期历史为例追问演变。右侧社会交往强调人际理解，以朱迪警官为例追问如何回应否定与害怕失败，用户提问简短而角色回答保留口吻与背景。

为避免重复问答挤占多样性，作者做对话级去重。英文用 all-MiniLM-L6-v2，中文用 text2vec-bge-large-chinese 计算语义相似度，阈值分别为 0.9 与 0.85，高于阈值视为近似重复仅保留其一。用户意图细分为 8 个子任务，观点情感追问与动机推理与他人事件评价各占 14.73%，其余 5 类在 6.38% 至 13.61% 之间，分布相对均衡，覆盖追问动机与历史与评价建议等能力。

这种设计使测试不仅考察知识记忆，还考察动机解释与经历复述与人际建议。单轮检验自洽与人物口吻，多轮检验连贯与情绪延续。附录给出 8 个子任务的占比与定义，内在推理与经历叙述与社会交往 3 类下各含 2 至 3 个子类型。后续声音合成与评测都沿用同一套任务划分，保证训练与测试在意图覆盖上一致。

### 参考音色筛选与时长分布如何支撑合成对话

声音侧关键是为每个角色找到干净可用的参考音色。原始流用 ffmpeg 抽取并转为单声道 16 kHz WAV，再用 Emilia 开源流程做分离与说话人区分与端点检测，得到 3 秒至 10 秒的单人片段。用 DNSMOS P.835 总分滤除低于 3 分的片段，用 Whisper-large-v3-turbo 转写后结合大语言模型推断归属，最后人工核验。用 CAM++ 提取说话人向量，取与同角色其余片段平均余弦相似度最高者作为参考。

[![原论文 Figure 3：Speech duration distribution of SpeechRoleData.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cacb79f253f3/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cacb79f253f3/figure-3.png)

*论文图 3：用户与角色语音时长分布：用户集中于短句，角色覆盖更长的叙述表达（原论文 Figure 3）。*

横轴为音频时长以秒为单位从 0 至 30，纵轴为频数从 0 至 25,000，深色为用户语音，浅色为角色语音。深色呈窄峰，峰顶约 23,000，集中在 3 秒至 6 秒。浅色呈宽峰，峰值约 8,000 至 9,000，主体落在 10 秒至 20 秒，长尾延伸至 25 秒以上。两条拟合曲线分别跟随各自直方图，在 8 秒附近交叉，符合用户提问简短直接而角色回答承担叙述与表达的预期。

合成时角色话语用 CosyVoice2 与 F5-TTS 与 E2 TTS 3 种模型分别合成，以减少单一模型痕迹，用户话语用固定音色合成。由此得到多个语音版本，文本内容一致而声学实现不同。训练集与域外集与测试集划分对应不同目标，训练集用于拟合人物与语音风格，域外集检验对新人物泛化，测试集覆盖全部角色用于系统比较，具体规模如下表所示。

| Splits | Characters | Samples (single-turn/multi-turn) | Speech Hours (user/character) |
| --- | --- | --- | --- |
| Train | 78 | 89,461 (43,082/46,379) | 875.25 (204.45/670.80) |
| Out-of-domain | 20 | 21,993 (10,627/11,366) | 203.60 (49.84/153.76) |
| Test | 98 | 392 (196/196) | 4.20 (0.94/3.26) |

训练集 78 个角色 89,461 段，其中单轮 43,082 段与多轮 46,379 段，语音 875.25 小时，其中用户 204.45 小时与角色 670.80 小时。域外集 20 个角色 21,993 段，其中单轮 10,627 段与多轮 11,366 段，语音 203.60 小时。测试集覆盖全部 98 个角色，仅 392 段，其中单轮 196 段与多轮 196 段，语音 4.20 小时。测试按系统汇总时以 1,448 条角色话语计分，因此对话数虽少但话语级证据更密，域外角色未出现在训练中。

### 角色专用微调如何组织与复现

为检验角色语音监督是否有效，作者在 Qwen2.5-Omni-7B 上做角色专用微调，得到 SpeechRole-Agent。训练数据即上述合成对话，测试时报告两种口径，一是在全部 98 个角色上评估，二是仅在训练未见的 20 个角色上评估并记为域外口径。前者看拟合与整体水平，后者看是否只是记住训练人物。该设计把泛化结论锚定在同一套三参照打分流程上，避免更换评测带来不可比。

[![原论文 Figure 11：Training script configuration for fine-tuning the Qwen2.5-Omni-7B model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cacb79f253f3/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cacb79f253f3/figure-7.png)

*论文图 7：角色智能体训练脚本：基于 Qwen2.5-Omni-7B 的单轮低秩适配配置（原论文 Figure 11）。*

图题为角色智能体训练的脚本配置，模型路径为 Qwen2.5-Omni-7B，输出目录为 checkpoint。启动方式为 8 卡并行，训练类型为低秩适配，数据集为 train.jsonl，精度为 bfloat16，训练 1 轮，每设备训练批量为 2，评估批量为 1，学习率为 1e-4，低秩秩为 8，系数为 32，目标模块为全部线性层，梯度累积为 1，每 500 步评估与保存并最多保留 2 个检查点，预热比例为 0.05。原文称该配置在 8 张 H100 上约 15 小时完成。

从执行路径看，级联系统为三段式，先用 Whisper-large-v3-turbo 转写，再用 Qwen3-8B 或 Llama-3.1-8B 或 Mistral-7B 生成角色化文字，最后用 F5-TTS 做音色克隆，另有一路专有级联整合实时识别与角色模型与合成。端到端系统直接由语音输入生成语音输出，包括 GPT-4o Audio 与 Qwen2.5-Omni 与 LLaMA-Omni 与 Qwen3-Omni 与 MiMo-Audio 与 Step-Audio-2-mini，注意 LLaMA-Omni 仅支持英文。

推理延迟与吞吐与显存等开销原文未披露，复现时应以各自官方实现为准。评测输入为测试集语音提问与角色设定，输出为角色化语音回答。所有系统使用同一套三参照打分，保证比较条件一致。微调仅针对 Qwen2.5-Omni 一种设定展开，是否适用于其他端到端骨干仍是开放问题，不能直接推广。

### 端到端与级联系统在三维指标上呈现何种差距

评测公平性先交代清楚。所有系统使用同一套测试语音输入与同一套三参照打分，指标为指令遵循与对话连贯与语音流畅与语音自然与韵律一致与情感恰当与性格一致与知识一致共八项，外加总分。打分模型为 gemini-2.5-pro，先给理由再给 1 分至 10 分，最终得分为候选与参考比值在 3 个参照与全部样本上的平均。人工核查抽取半数样本由 3 名专家按 1 分至 5 分独立打分，重点看系统排序是否一致。

3 种参考后端下的总体表现对比将交互能力与语音质量与角色扮演三维平均后呈现，覆盖专有接口与开源级联与开源端到端系统。同一模型在 CosyVoice2 与 E2 TTS 与 F5-TTS 下的得分接近程度反映了评估对合成风格的敏感度，可以直接观察绝对分数是否随后端漂移，具体数值如下表所示。

| Models | CosyVoice2 | E2 TTS | F5-TTS |
| --- | --- | --- | --- |
| Alibaba Cloud API | 0.8866 | 0.9057 | 0.8739 |
| GPT-4o Audio | 0.9344 | 0.9236 | 0.8962 |
| Llama-3.1-8B | 0.9630 | 0.9338 | 0.9014 |
| LLaMA-Omni | 0.5694 | 0.5541 | 0.5590 |
| Qwen3-8B | 0.9130 | 0.9200 | 0.8646 |
| Mistral-7B | 0.8382 | 0.8402 | 0.8142 |
| Qwen2.5-Omni | 0.5938 | 0.5975 | 0.5797 |
| SpeechRole-Agent | 0.8261 | 0.8194 | 0.8238 |

绝对分数在不同后端下保持稳定，同一模型三列数值接近。GPT-4o Audio 在三列分别为 0.9344 与 0.9236 与 0.8962，Llama-3.1-8B 为 0.9630 与 0.9338 与 0.9014，Qwen2.5-Omni 为 0.5938 与 0.5975 与 0.5797，SpeechRole-Agent 为 0.8261 与 0.8194 与 0.8238。早期开源端到端基座明显偏低，而微调后提升显著，近期端到端在单轮上大幅缩小差距但多轮仍有分化。

人工与模型排序一致性需要分维度观察。英文与中文在 8 个维度上分别报告斯皮尔曼秩相关与肯德尔秩相关与成对排序一致率，数值越高表示两者对系统高低的判断越一致。该对照可以定位哪些维度更依赖细微听感，肯德尔系数更能反映成对排序的稳定性，具体结果如下表所示。

| Language | Measure | IA | CC | SF | SN | PC | EA | PeC | KC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | Spearman’s ρ | 0.88 | 0.79 | 0.83 | 0.71 | 0.98 | 0.77 | 0.67 | 0.88 |
| English | Kendall’s τ | 0.71 | 0.64 | 0.71 | 0.57 | 0.93 | 0.62 | 0.50 | 0.79 |
|  | Human–LLM Agreement | 0.86 | 0.82 | 0.86 | 0.79 | 0.96 | 0.81 | 0.75 | 0.89 |
|  | Spearman’s ρ | 0.72 | 0.70 | 0.77 | 0.86 | 0.64 | 0.64 | 0.96 | 0.89 |
| Chinese | Kendall’s τ | 0.59 | 0.59 | 0.59 | 0.71 | 0.43 | 0.43 | 0.90 | 0.81 |
|  | Human–LLM Agreement | 0.80 | 0.80 | 0.80 | 0.86 | 0.71 | 0.71 | 0.95 | 0.90 |

英文斯皮尔曼系数在 0.67 至 0.98 之间，中文在 0.64 至 0.96 之间，成对一致率多在 0.75 以上。中文韵律与情感两项肯德尔系数仅 0.43，为全表最低，说明音高重音停顿与情绪强度最难判准。原文因此把韵律与情感当作诊断性指标，不单独作为胜负依据。开放语音打分模型在附录中出现天花板与分数压缩，未能提供同样可辨的排序信号。

### 参照后端与计分形式是否改变系统排序

附录的稳健性分析围绕一个担忧展开，合成参考是否会奖励模仿特定合成痕迹的系统。为此作者做了跨后端一致性检验，把同一批模型分别放在不同参考下打分，再比较系统排序。该检验将三维平均后汇总，避免单一后端风格主导结论，同时对照比值与差值两种计分形式。

两两后端之间的斯皮尔曼排序相关反映了更换参考后系统相对高低是否稳定，取值为纯排序一致性而非语音分数高低。若相关接近 1，则说明排序不受后端切换影响，评估结论更少依赖特定合成风格。该视角与绝对分数稳定性互补，共同支撑跨后端稳健性判断，具体数值如下表所示。

| Reference Pair | Spearman ρ |
| --- | --- |
| CosyVoice2 vs. E2 TTS | 1.0000 |
| CosyVoice2 vs. F5-TTS | 0.9524 |
| F5-TTS vs. E2 TTS | 0.9524 |

CosyVoice2 对比 E2 TTS 为 1.0000，另 2 对均为 0.9524，表明排序高度一致，没有因更换后端而大面积翻转。结合绝对分数稳定的观察，可以认为主要比较不是由单一后端主导。但这只是相对排序的稳健，不代表合成参考已等同于自然人声，表演风格与情感幅度与节奏的上下文变化仍未被充分覆盖。

另一组对照移除与开源级联相同的参考后端，仅用其余两个后端重新计分。原始三参照与去 F5 后排序的相关可以检验参考重叠是否驱动结果，若相关依然接近 1，则说明级联占优并非来自同源偏向。该对照直接回应了参考与被测使用同一合成模型的潜在公平性质疑，结果如下表所示。

| Language | Original vs. no-F5 Spearman ρ |
| --- | --- |
| English | 0.9762 |
| Chinese | 0.9286 |

去 F5 后英文为 0.9762，中文为 0.9286，仅相邻系统交换位置，主要结论不变。这降低了参考重叠驱动级联占优的担忧，但并未消除合成语音整体分布偏窄的问题。说话人相似度检查支持音色身份得到保持，但同样不证明演技风格与情绪幅度已被完整保留。长程人物漂移与对抗模糊指令与少样本引导等尚未覆盖，恰是实际部署的关键风险。

### 受控合成参照下的结论边界与选型建议

综合来看，数据侧的贡献是明确的。98 个角色与约 111,000 段对话覆盖单轮与多轮，训练 89,461 段与域外 21,993 段的划分使拟合与泛化可分开检验，测试 392 段按 1,448 条话语汇总使证据密度高于对话数本身。声音与文本两条链路相互配合，共同保证人物一致与声音可控。

#### 数据链路与合成控制

声音处理链路完整，从 16 kHz 单声道抽取到 3 秒至 10 秒切分，再经质量过滤与说话人向量比对选出代表性参考音，最后以 3 种合成后端生成角色语音而用户语音采用固定音色，兼顾了可控性与多样性。文本侧以性情偏好与社会关系与台词 3 类元数据约束生成，每角色初始生成约 800 段单轮与约 800 段多轮文本，再按英文 0.9 与中文 0.85 的相似度门限去重，保留多样样本。

复现可依据论文给出的材料展开。数据发布覆盖训练与域外与测试划分及人物小传与台词与参考语音，评测发布覆盖 3 套参考音频与打分脚本与判定提示与原始输出。训练给出在 8 卡 H100 上进行一轮低秩适配的完整配置，学习率为 1e-4 并定期评估与保存，其他骨干的迁移效果仍有待验证。

#### 评测约束与选型取舍

评测侧把副语言信息保留在打分输入中，用成对比较与多参照平均减少量表歧义与单后端偏向。结论成立需要 4 个前提，一是语种限定为英文与中文，跨语言文化泛化未验证。二是参考与训练语音均为合成，自然录音的复杂性与表演幅度不在覆盖内，短参考主要约束音色而非完整演技。三是自动打分依赖专有大模型，虽排序一致性高但会漏检削波与底噪与停顿等底层瑕疵。四是评估为零样本系统级平均，不足以推广到未覆盖人物与话题。

工程选型上，若追求稳定的人物知识与连贯，带有强文字模型的级联仍是稳妥选择。若追求低延迟与自然流畅，专有端到端与近期开源端到端已具竞争力，但需接受多轮连贯波动与韵律情感短板，并以人工试听补足自动分数。韵律一致性与情感贴切度更为主观，需与其他维度联合解读，涉及真实表演者模仿时应明确标注为合成。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：单声道 16 kHz WAV 存储，清洗后保留 3 秒至 10 秒单人片段，DNSMOS P.835 总分低于 3 分滤除，角色回答多为 10 秒至 20 秒，用户提问多为 3 秒至 6 秒，延迟与 RTF 原文未披露
- **训练与评测数据**：98 个角色约 111,000 段语音到语音对话，训练集 78 个角色 89,461 段，域外集 20 个角色 21,993 段，测试集 98 个角色 392 段含 1,448 条角色话语约 4.20 小时，中英文覆盖影视游戏动画来源
- **算力与训练耗时**：角色智能体微调使用 8 张 H100，完整训练约 15 小时，评测打分使用 gemini-2.5-pro，人工核查由 3 名专家完成
- **核心超参数与配置**：基座为 Qwen2.5-Omni-7B，低秩适配秩为 8，系数为 32，学习率为 1e-4，训练 1 轮，每设备训练批量为 2，预热比例为 0.05，每 500 步评估与保存
- **推理速度与部署开销**：原文未披露逐系统延迟吞吐显存与参数量对比，仅区分级联三段与端到端直出两种执行形态
- **开源产物与协议状态**：论文声称在 <https://github.com/yuhui1038/SpeechRole> 释放数据代码与评测工具，该链接本次第三方可达记录为状态码 200，因归属未确认为作者资源，是否长期可运行仍需自行核验
- **附录与补充材料要点**：附录给出八指标定义与八子任务占比，跨语音合成后端一致性与差值比值两种计分对照，文本角色与音频表达分组分解，说话人相似度与开放打分模型失效分析以及去 F5-TTS 对照

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.1/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 6.9/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 7.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2196`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2196/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2196.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2196`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：98个角色111k段超1000小时语音到语音对话，含78训练角色与20未见角色域外切分，规模与覆盖扎实。

- 核心优势：每实例配CosyVoice2、F5-TTS与E2 TTS三版合成参考并取比值平均，直接语音比听保留韵律情感证据。

- 核心优势：11系统英中对照、人类专家排序一致性加自助区间、去F5控制与开放法官天花板负结果验证充分。

- 主要短板：中文韵律一致性与情感恰当性Kendallτ仅0.43，人机与人人一致性均低于语义维度，细粒度排序不稳定。

- 主要短板：全部语音为TTS合成而非自然录音，短参考仅约束音色不保证演技情感跨度与上下文delivery。

- 主要短板：自动评测依赖私有gemini-2.5-pro未校准，级联用F5-TTS与参考重叠绝对分或存同源偏好，开放法官高度压缩。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
