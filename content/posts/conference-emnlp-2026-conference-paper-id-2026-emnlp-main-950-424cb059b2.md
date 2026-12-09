---
title: "Heard or Read? Separating Text Shortcuts from Audio Perception in Music Multiple Choice"
date: 2026-12-03
draft: false
description: "针对音乐选择题高分可能来自题面线索而非听觉的问题，论文以双文本推理者过滤构建 947 项感知需求切片并做四条件审计，发现 2023 年系统等价于未听而新一代系统呈现可测音频增益，但对比解码与思维链干预均伴随文本可解切片上的代价。"
tags: ["基准测试", "基准设计", "音频问答", "音乐分析"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听见还是读出 音乐选择题中文本捷径与音频感知的分离"
paper_digest_original_title: "Heard or Read? Separating Text Shortcuts from Audio Perception in Music Multiple Choice"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.950"
paper_digest_workbench_source_sha256: "b3e2388f87e649d767bbece9319422eff3b9a09c163359bf5b0119d38c8eae21"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.950/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.950.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频问答"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对音乐选择题高分可能来自题面线索而非听觉的问题，论文以双文本推理者过滤构建 947 项感知需求切片并做四条件审计，发现 2023 年系统等价于未听而新一代系统呈现可测音频增益，但对比解码与思维链干预均伴随文本可解切片上的代价。"
paper_digest_reader_sections: [{"heading":"音乐选择题高分是否等于真正听见音频","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双基准过滤与四条件审计的全景流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双推理者过滤与歌词通道标记的构造细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"2023 年系统等价于未听而新一代系统呈现可测音频增益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"对比解码与音频优先思维链呈现切片依赖的权衡","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"阈值敏感性与部署边界限制了结论的外推范围","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Hong Kong University of Science and Technology"],"name":"Xinyang Wu"},{"affiliations":["The Hong Kong University of Science and Technology"],"name":"Andrew Horner"}]
paper_digest_abstract_sha256: "6d0f11531fc6f00ecdfaf207fa8550f0850b6dc697efaf0e5e2d7adb55ffe734"
paper_digest_sidecars: {"citation.bib":{"sha256":"2f92be4284c77209df0b28439e7b88aba70be95b3de94722c14c25006df57b71","url":"/audio-research-portal/client/papers/2026-12-03/conference-424cb059b2b405e2a78506b5/citation.bib"},"citation.json":{"sha256":"cbea6f9ec52ed9a5675edf984631ea32dca4f5b6a9dc9c4e1d6b74b6f4a3ea61","url":"/audio-research-portal/client/papers/2026-12-03/conference-424cb059b2b405e2a78506b5/citation.json"},"citation.ris":{"sha256":"e86bbb420d37739543d859ad3151c2ee2ddd86d40a6822309b3ef36727fe32dd","url":"/audio-research-portal/client/papers/2026-12-03/conference-424cb059b2b405e2a78506b5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8e9e4d2c72b7b6829df10d8769eedaacec1a9e640bde0ed1db63067fd18b9739","url":"/audio-research-portal/client/papers/2026-12-03/conference-424cb059b2b405e2a78506b5/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.950"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.950"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.950"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.950/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.950.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3986607150f7b61f1693d87044092b65efd9f9ca66a3f2c898fe0da747dbdbf3"
paper_digest_api_reader_plan_sha256: "710959758d59454b41cb65e5e7ed87e5c018ac280bcaa3dbbce160832775e4a5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "19306ee852b6ea3ab04157b72cafb856dcb3b0979ce5f84a10a7c7f63e5ff57a"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0533e9d8767991524f98bbceafd0f1a8e8fb7fd7f56e1eabb0c1909665c53bbb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6f28d51be1a508ccd3d771854ca1fe40dfcba71feee55c42ef154753959cec1a"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ecc86514894bf87053ed653b22e037fc3ff82f27ee5e65beb88ff16135b7d2e4"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 听见还是读出音乐选择题中文本捷径与音频感知的分离

> 英文题目：*Heard or Read? Separating Text Shortcuts from Audio Perception in Music Multiple Choice*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.950`
> DOI：`10.18653/v1/2026.emnlp-main.950`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.950/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.950.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 6.4/10 | 技术严谨 7.6/10 | 实验充分 8.3/10 | 清晰度 5.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.6/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Xinyang Wu：The Hong Kong University of Science and Technology
- Andrew Horner：The Hong Kong University of Science and Technology

## 📌 核心摘要

**问题与瓶颈：** 面向音乐选择题的音频大模型每次接收一段音乐录音加一道文字题干与 4 个文字选项，需输出正确选项字母。现有主流路线是在具备广泛音乐世界知识的指令微调文本大模型上外接音乐音频编码器，headline 准确率在 MuChoMusic 与 MMAU-Pro 音乐子集上达到 75%–80%，但选项文字本身常泄露答案，例如乐器名是否合理或体裁线索可直接排除干扰项。此时模型即使完全不听音频也能答对，headline 数字无法区分听觉证据与语言先验的贡献，评测对音频感知的解释力失效。

**核心思路与方法架构：** 与改写干扰项加固基准的最接近基线相比，本文增量是保留原题不变，仅用文本推理器面板过滤出感知必需子集，并配套四条件审计与等效性检验。沿一道低文本可解度例题追踪，同一题干经释义器生成 5 种改写后交由 Claude-Opus 与 Gemini-2.5-Flash 在无音频条件下作答，文本可解度分数为两者正确率均值，低于或等于 0.30 才保留为 ListenOnly-Music 成员，最终得到 947 项，其中 MuChoMusic 341 项与 MMAU-Pro 606 项。审计时模型参数冻结，仅做贪婪离线推理，每题在真实音频、无音频、高斯噪声与错配音频四种输入下各测 3 种提示模板与 3 次选项乱序，共 36 条记录，单模型共 90,972 条记录，解析先匹配字母再回退到选项词重叠。两类推理期干预分别测试音频优先思维链与音频对比解码，前者先用 80 词元预算生成音频描述再答题，后者以权重 0.5 减去无音频对数几率分布以放大音频证据，等效性边界由先导洗牌噪声 floor 预先锁定为 0.107。分层上先用 Demucs 分离加 RMS 语音活动检测区分器乐与人声，再用 Qwen3-ASR 转录人声词干并复测得到歌词可解标签，统计上以 10,000 次配对自助 BCa 区间与双单侧等效性检验判定是否等效于不听。

**关键实验与核心代价：** 在 ListenOnly-Music 混合切片上以准确率为指标，Qwen-Audio-2 音频为 0.483，高于文本基线 0.243，配对差异为 +0.240，高斯噪声与错配音频分别为 0.288 与 0.268，均接近文本基线；MOSS-Music 音频为 0.563，高于文本 0.423，差异为 +0.140，Audio-Flamingo-3 音频为 0.585，高于文本 0.392，差异为 +0.193，三者配对自助区间下限均高于等效边界 0.107。同期 2023 年队列在同一混合切片上未分离，Mu-LLaMA 音频为 0.262，文本为 0.254，配对差异为 -0.005，SALMONN 音频为 0.324，高于文本 0.255，差异为 +0.069，但上限仍低于 0.107 而被判等效于不听，其中 Mu-LLaMA 行边际均值差与配对差异数值不同源于可用覆盖不等，论文表 7 注已明确配对仅用完全匹配记录，故不按算术错误计。分基准看结论稳定，Qwen-Audio-2 在 MuChoMusic 感知必需切片上音频为 0.585，高于文本 0.306，差异为 +0.282，在 MMAU-Pro 上音频为 0.425，高于文本 0.203，差异为 +0.178，去歌词核心上仍保持正向音频贡献，而 MOSS 约一半增益来自歌词转录通道。本文无人工主观听测，仅以选择题正确率为依据。干预代价清晰，音频对比解码在 4 个可用模型上将感知必需准确率提升 0.009 至 0.029，却使文本可解准确率下降 0.014 至 0.071，全库效应近零或为负；音频优先思维链仅帮助描述型 Audio-Flamingo-3 与 SALMONN，对选择题微调的 Qwen 与 MOSS 则全面损害，选项乱序标准差至多 0.011，远小于等效边界，故字母位置伪影不是主因。

**适用边界与深读导览：** 结论成立依赖文本可解阈值 0.30、双推理器面板与 5 改写、预锁定等效边界 0.107 等操作定义，歌词通道已单独剥离但源基准标签噪声与音频侧记忆污染仍未控制，且代际差异为观察相关，无法分离训练数据与指令微调的因果。未覆盖长音频、实时流式、多轮交互与部署成本，原文未提供延迟、吞吐或显存实测，Mu-LLaMA 因字母对数几率校准不足与两阶段思维链解析失败而未进入干预比较。掩码、面板分数、分层与歌词标签、改写池、面板原始输出、提示文本与审计干预代码已在公开仓库释放，对照试听现象与基线需自行获取上游音频，公式推导查阅方法一节文本可解度与对比解码定义，机制讨论与消融查阅讨论与附录阈值、面板与问题类型分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/bettershins/heard_or_read> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音乐选择题高分是否等于真正听见音频

设想一道音乐选择题，题干问开场乐器，选项包含合成器、悲伤曲调一类不像乐器名的短语、木吉他与人声，模型在听到音频后答对木吉他。单看正确性似乎听见了音频，但若去掉音频仅给题干与选项，模型仍大概率选对，因为悲伤曲调不像真实乐器，人声也不会主导吉他曲目的开场，题面线索已足够缩小答案范围。论文把这类靠语言先验缩小范围的行为称为文本捷径回答，与真正依赖音频证据的行为相对立。

与之对照的是另一道题，题干问贝斯在声场中的主要位置，选项包含前卫摇滚、 Stratocaster 、左侧与中央，两个仅文本推理者在 5 种改写下准确率处于随机水平。此时题干加选项并未决定答案，必须依赖音频中的空间线索。论文把输入定义为音频加题干与 4 个选项，输出为 A 到 D 的字母选择，区分读题与听音频两种行为，前者靠世界知识与选项合理性，后者需声学证据。

这种文本捷径使得总分数字难以解释为听觉理解。近期 7B 到 8B 音频大模型在 MuChoMusic 与 MMAU-Pro 上报告 75% 到 80% 的准确率，看似比 2023 年早期音乐专用系统明显进步，但其中多少来自音频通路无法从总分直接读出。模型本体是经指令调优的大文本模型叠加音乐感知编码器，拥有丰富的音乐风格世界知识，视觉问答中类似的题面偏差已有报道，2026 年初同期工作也从激活调控、原子感知任务与语音情感控制刺激等角度指出文本主导。

#### 改写筛除与四种输入对照

为此论文分离两种区间，先对每题生成 5 种题干改写并保留选项与答案，改写由 Gemini-2.5-Flash 完成，再由 Claude-Opus-4.7 与 Gemini-2.5-Flash 两个独立仅文本推理者只看题干与选项作答，两者正确率平均后记为文本可解分数，以 0.30 为界略高于 4 选 1 随机水平 0.25 ，过滤后得到 947 项感知需求子集 ListenOnly-Music ，其中 MuChoMusic 341 项与 MMAU-Pro 606 项。高斯噪声输入按原始音频均方根校准能量，错配音频取自同库另一题并按散列确定配对，每种输入配 3 种提示模板与 3 次选项乱序，每题形成 36 条记录，全库 2,527 题对应每模型 90,972 条记录，回答先按字母标记正则抽取，抽不到再按选项词重叠回退，无法解析的记录保留在日志但不进入配对比较。

随后用 5 个 2023 年到 2026 年公开音频大模型在真实音频、仅文本、高斯噪声与错配音频 4 种条件下审计，音频贡献以同题音频准确率减仅文本准确率衡量，高斯噪声与错配音频作为对照，用以确认增益来自当前正确音频而非任一波形存在，两种区间划分先行，后续比较均在同一划分下进行，避免总分混入题面可猜项，围绕是否真听、如何放大音频使用与推理方式何时有效 3 个问题组织发现，并释放掩码、分层与歌词可解标记及干预代码。感知需求、文本可解与歌词可解三者分工不同，搭配使用才能把总分拆开，新增作用在于让进步是否来自音频可被证伪。

### 双基准过滤与四条件审计的全景流程

与最近基线相比，实质增量不在新编码器或新训练目标，而在评测设计。论文保留原题不改写，与重写干扰项的加固路线不同，做法是加一层双文本推理者过滤得到感知需求掩码，再配统一 4 个条件、三模板、三乱序审计协议与成对自举等价检验，最后并排比较两种推理时干预。这种设计把总分拆为文本可解与感知需求两部分，使进步是否来自音频可被证伪。感知需求子集、文本可解部分与无歌词核心三者分工不同，前者锁定必须听的题目，中间者暴露语言先验可解的题目，后者排除歌词转录通道，三者搭配才能说明增益来源，新增作用是避免把转录与常识误记为听觉。

端到端看，取 1 秒音乐片段为例，输入为波形加题干与 4 个选项，音频分支经音乐感知编码器与投影进入大语言模型，文本分支直接进入同一模型，最终输出字母。构造上每题先由改写模型生成 \(R = 5\) 种题干改写，再由 2 个仅文本推理者独立作答，取平均正确率得到文本可解分数 \(s_{TS}(x)\) ，以 \(\tau = 0.30\) 为界保留低分题目，得到 341 项 MuChoMusic 与 606 项 MMAU-Pro 。分层上先用分离模型得到人声干声，再按能量阈值与帧占比标记演唱与器乐，全库得到 629 项器乐与 1,898 项演唱，感知需求子集中 716 项演唱经转录与附歌词重答区分出歌词可解与无歌词核心。原文未披露采样率、帧长、步长与特征维度等信号规格，本文不编造每步张量形状。

训练与冻结边界清晰，本研究无新增模型训练阶段。5 个被审计模型均取公开对话指令检查点并冻结参数，文本推理者小组仅用于过滤与改写，人声分离与自动转录仅用于分层标记。梯度不更新任何被测模型，干预只在推理时改变输入组织或首字符对数几率的组合方式，不触及权重。审计对比音频与仅文本的准确率差得到听觉贡献，以高斯噪声与错配音频验证增益是否来自正确音频，等价边界取 \(\delta = 0.107\) 与更严 \(\delta = 0.053\) ，干预权重取 \(\alpha = 0.5\) 。

推理执行走贪心解码，审计生成上限为 Qwen、MOSS、AF3 与 SALMONN 8 个字符，Mu-LLaMA 12 个字符，解析先做字母正则再做选项词重叠。每题每条件产生 36 条记录，每模型共 90,972 条记录。音频优先思维链分两遍，首遍用 80 个字符描述音频，次遍结合描述与原题作答，对比解码则读取 A 到 D 首字符对数几率并按权重相减后取最大，两种干预分别检验显式描述与减去文本分布是否有助听觉。

### 双推理者过滤与歌词通道标记的构造细节

构造审计从 2,527 项源题目开始，最终保留 947 项感知需求题目。过滤、等价边界与分层标记共同决定后续审计的可比性，任一环节的阈值或面板变化都可能改变掩码构成，因此需要交代改写次数、推理者数量、阈值位置与对照条件的配对方式。

#### 双推理者过滤与阈值选择

每题先由 Gemini-2.5-Flash 生成 5 种题干改写，保留原选项与答案，再由 Claude-Opus-4.7 与 Gemini-2.5-Flash 2 位文本推理者仅看题干与选项作答。记每位推理者在 5 种改写上的答对比例，取两者平均为文本可解分数，分数小于等于 0.30 的题目被保留。该阈值略高于 4 选 1 随机水平 0.25 ，得到 MuChoMusic 341 项与 MMAU-Pro 606 项，分数分布呈强双峰，仅 17 项落在 0.30 到 0.50 之间。

等价边界来自先导估计，在 Qwen-Audio-2 乘 MuChoMusic 的 244 项感知需求题目上测得选项乱序噪声标准差为 0.0267 ，取 4 倍得主要边界 0.107 ，另取 2 倍得严格边界 0.053 。判定规则为成对自举 95% 区间完全高于正边界则判为听见，90% 区间完全落在正负边界内则判为等价于未听。自举在题目、模板与乱序对上做 10,000 次偏差校正加速区间，干预效果同样用成对差检验。

#### 人声分层与 4 条件对照

人声是过滤后的剩余捷径，先用 Demucs 分离人声茎再算均方根能量，阈值 0.015 经 Jamendo 验证，超过 5% 帧有声则判为人声项。全库得到 629 项器乐与 1,898 项人声，感知需求子集中 716 项为人声。每段人声茎用 Qwen3-ASR 转录，中值长度 22 个词，58 个茎无转录词，再把歌词拼回题干由双推理者重答，超过 0.30 即记歌词可解，共 375 项，剩余 572 项与器乐合为无歌词核心。

审计对每题设 4 种输入，真实音频、仅文本、等效均方根白噪声与同库内确定性错配音频，每种配 3 种提示模板与 3 次选项乱序，共 36 条记录。解析先匹配 A 到 D 字母，失败则回退到选项词重叠，无可解析回答保留在日志但不进入成对比较，因此各模型可用覆盖略有差异。对比解码权重预先锁定为 0.50 ，思维链首遍预算 80 个字符，次遍 4 个字符，避免事后调参。

### 2023 年系统等价于未听而新一代系统呈现可测音频增益

评测在 MuChoMusic 的 1,187 项专家题目与 MMAU-Pro 的 1,340 项音乐题目上进行，指标为准确率方向向上，同一 4 个条件、3 模板、3 乱序协议对所有模型一致。原文未做人工听测，未报告听众规模与置信区间，也未使用神经代理指标，因此结论仅关于选择题准确率。噪声与错配对照用于确认增益是否依赖正确音频，而非有波形即高分。

#### 4 条件对照与主要增益判定

先看 4 条件柱状的整体形态有助于判断增益是否来自正确音频。下段图按模型分组，每组 4 根柱分别对应真实音频、仅文本、高斯噪声与错配音频，红色虚线标出 0.25 随机水平，纵轴为感知需求准确率，横轴为 5 个被测系统。若音频柱明显高出其余三柱且后三者贴近，则增益可归因于正确音频信号。

[![原论文 Figure 1：Perception-required accuracy across four input conditions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f0934e53d190/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f0934e53d190/figure-1.png)

*论文图 1：感知需求切片上四种输入条件的准确率对比，深色为真实音频，其余三柱为对照条件（原论文 Figure 1）。*

像素显示 Mu-LLaMA 四柱几乎等高并贴近随机线，音频未与对照分离。SALMONN 音频柱仅小幅高出对照，Qwen-Audio-2、MOSS-Music 与 AF3 音频柱则明显高出，高斯噪声与错配音频大多贴近仅文本，说明后三者的提升依赖正确音频而非任意波形。MOSS 与 AF3 的仅文本柱本身已高于随机线，反映题面先验仍有残留，但音频柱的额外高度构成可测贡献。

下表把主要审计对比浓缩为每模型在两个基准上的音频增益与等价判定，便于跨代比较。表中 MuChoMusic 与 MMAU-Pro 两列分别对应各自感知需求切片上的音频减仅文本差值，判定列依据预锁定的主要边界 0.107 ，严格边界 0.053 的敏感性在正文另述。数值保留原文精度与千分位，判定不做跨表外推。

| 模型 | MuChoMusic 上增益 | MMAU-Pro 上增益 | 等价判定 |
| --- | --- | --- | --- |
| Mu-LLaMA | +0.011 | +0.006 | 等价于未听 |
| SALMONN-7B | +0.059 | +0.075 | 等价于未听 |
| Qwen-Audio-2-7B | +0.282 | +0.178 | 听见 |
| MOSS-Music-8B | +0.149 | +0.134 | 听见 |
| Audio-Flamingo-3-7B | +0.236 | +0.169 | 听见 |

跨行看，2023 组增益贴近零且区间落在等价带内，2024 后组增益在 0.140 到 0.240 之间且区间远超边界，其中 Qwen 增益居前。全库总分仍高于感知需求切片，说明总分吸收了文本可解部分的红利。Mu-LLaMA 在双基准上均未分离，构成明确的未胜出项，SALMONN 的 verdict 随边界改变而敏感，其余判定保持稳定。

#### 感知需求与文本可解的增益分野

再看感知需求与文本可解两切片的增益分野有助于理解捷径残留。下图深色为感知需求切片，浅色为文本可解切片，纵轴为音频减仅文本差值，灰色虚线标出正负 0.107 等价带。若深色柱远超上虚线而浅色柱贴近或低于虚线，则增益集中在需听的题目上。

[![原论文 Figure 2：∆listen on perception-required vs. textsolvable items.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f0934e53d190/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f0934e53d190/figure-2.png)

*论文图 2：感知需求与文本可解两切片上的音频增益对比，虚线标出等价边界（原论文 Figure 2）。*

像素显示 2023 组两柱均在带内，Mu-LLaMA 两柱贴零，SALMONN 感知需求小正而文本可解略负。2024 后组深色柱均远超上虚线，Qwen 深色最高，MOSS 与 AF3 深色亦明显超出，浅色柱虽为正但低于深色，说明文本可解切片仍有音频贡献但幅度更小。这种深浅分离支持分开报告两类准确率，而非只看全库总分。

无歌词核心上分裂依旧，Qwen 与 AF3 在双边界下仍判为听见，MOSS 仅越过严格边界而未越过主要边界，Mu-LLaMA 在双边界下等价于未听。每格均配成对自举 95% 区间，选项乱序标准差至多 0.011 ，远小于 0.107 边界，字母位置伪影不是主因。结构与时序类题目准确率最低，上限不及风格类下限，构成主要失效模式。

### 对比解码与音频优先思维链呈现切片依赖的权衡

干预比较两种推理时做法，音频优先思维链先描述音频再作答，对比解码在首字符对数几率上减去仅文本分布。两者均不更新权重，目标是检验音频证据能否被放大，以及放大时是否损伤有用的语言先验。Mu-LLaMA 因字母通道未校准被排除在干预外，其余 4 个模型进入比较。

#### 对比解码的增益与代价

先看散点平面的象限分布有助于一次看清权衡。下图横轴为感知需求准确率变化，纵轴为文本可解准确率变化，圆点为对比解码，三角为音频优先思维链，右上为双增益可部署区，右下为仅感知增益区。若圆点集中右下而三角分散，则两种干预机制不同。

[![原论文 Figure 3：Intervention trade-off scatter: perceptionrequired gain vs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f0934e53d190/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f0934e53d190/figure-3.png)

*论文图 3：两种干预在感知需求增益与文本可解代价平面上的散点分布（原论文 Figure 3）。*

像素显示全部 4 个圆点落在右下浅色区，横坐标为正而纵坐标为负，感知需求小幅提升而文本可解回落。仅 AF3 与 SALMONN 的三角落在右上绿色区，双切片同增，其余两三角落在左侧，感知与文本双降。这种象限分离说明对比解码是诊断性探针而非通用策略，思维链效果依赖模型训练分布。

下表列出两种干预在三切片上的完整效果，基线为感知需求音频准确率，增量为干预减基线。表中 LO 表示感知需求，文本与全库增量并列，最后一列标注是否全切片同增。数值保留原文精度，空位为原文合并单元格所致，不补零。

| Model |  | Interv. LO base | LO w/I | ∆LO | ∆text | ∆full | Uniform? |
| --- | --- | --- | --- | --- | --- | --- | --- |
|  | I1 | 0.483 | 0.456 |  |  |  | no |
| Qwen-Audio-2-7B |  |  |  | −0.027 | −0.040 | −0.035 |  |
|  | I2 | 0.483 | 0.512 | +0.029 | −0.040 | −0.015 | LO-only |
|  | I1 | 0.563 | 0.525 |  |  |  | no |
| MOSS-Music-8B |  |  |  | −0.037 | −0.067 | −0.056 |  |
|  | I2 | 0.563 | 0.581 | +0.018 | −0.014 | −0.002 | LO-only |
|  | I1 | 0.585 | 0.595 | +0.010 | +0.019 | +0.016 | yes |
| Audio-Flamingo-3-7B† |  |  |  |  |  |  |  |
|  | I2 | 0.585 | 0.594 | +0.009 | −0.046 | −0.026 | LO-only |
|  | I1 | 0.324 | 0.351 | +0.027 | +0.025 | +0.026 | yes |
| SALMONN-7B† |  |  |  |  |  |  |  |
|  | I2 | 0.324 | 0.343 | +0.019 | −0.071 | −0.037 | LO-only |
| Mu-LLaMA | — | — | — | — | — | — | n/a‡ |

跨行看，对比解码在感知需求上均为正而在文本可解上均为负，全库效应近零或为负，证实减去文本分布会同时削弱有用先验。思维链则分裂，Qwen 与 MOSS 在三切片上全负，AF3 与 SALMONN 在三切片上全正。同一展示内不展开逐行差值，定性案例见下表。

#### 思维链的模型依赖与定性案例

下表为精简定性案例，覆盖感知成功、感知失败、文本捷径、对比帮助与对比损伤 5 种模式。每行给出题号、截断题干、文本可解分数、是否在感知需求内及基线与干预准确率。原文完整 Table 12（本精简表未列出）另含其余案例，此处仅讨论展示行。

| Item | Question (truncated) | sTS | in ListenOnly? | Qwen audio | Qwen+I2 |
| --- | --- | --- | --- | --- | --- |
| muchomusic_01115 | “Where is the bass mostly heard in the sound | 0.00 | yes | 1.00 | 1.00 |
| field?” |  |  |  |  |  |
| muchomusic_00582 | “How would you describe the overall musical- | 0.00 | yes | 0.11 | 0.22 |
| ity of the piece?” |  |  |  |  |  |
| muchomusic_00155 | “Are there any rhythm changes in the piece?” | 1.00 | no | 1.00 | 0.33 |
| mmaupro_00551 | “Which instrument primarily accompanies the | 0.20 | yes | 0.33 | 0.89 |
| vocalist ...” |  |  |  |  |  |
| muchomusic_01059 | “What types of percussion instruments are | 1.00 | no | 0.89 | 0.11 |
| used in the performance?” |  |  |  |  |  |

展示行显示低分题中既有 muchomusic_01115 的 1.00 到 1.00 稳定成功，也有 muchomusic_00582 的 0.11 到 0.22 低位起伏，其中两者文本可解分数均为 0.00 并位于感知需求内，mmaupro_00551 的 0.20 仍在感知需求内并由 0.33 升至 0.89 。高分文本题如 muchomusic_00155 的 1.00 到 0.33 被拉低，muchomusic_01059 的 0.89 到 0.11 同样被拉低，两者分数均为 1.00 且位于文本可解区间。对比解码在感知需求项上起助推作用，在文本可解项上则起抑制作用，这种切片依赖与散点右下集中一致，说明同一权重无法兼顾两类题目。

最后看随发布时间的变化有助于判断进步是否真实。下图横轴为发布日期，纵轴为感知需求音频准确率，红色虚线为 0.25 随机线，左侧浅红为 2023 组，右侧浅蓝为 2024 后组。若曲线上升但仍远低于全库报道数字，则进步真实但被捷径放大。

[![原论文 Figure 4：Perception-required audio accuracy over release dates.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f0934e53d190/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f0934e53d190/figure-4.png)

*论文图 4：感知需求音频准确率随发布时间的变化曲线，区分两代组别（原论文 Figure 4）。*

像素显示曲线从 Mu-LLaMA 经 SALMONN 爬升至 Qwen，再到 AF3 达顶后 MOSS 略回落，2023 组贴近随机线，2024 后组在 0.48 到 0.59 之间。这种上升与 4 条件增益一致，但仍远低于全库 75% 到 80% 的报道，说明总分确有捷径成分。事后权重扫描显示 0.50 处于感知峰附近，MCQ 调优模型持稳而描述型模型早付代价。

### 阈值敏感性与部署边界限制了结论的外推范围

#### 稳健性边界与通道失配

改写与面板规模是首要边界，每题 5 种改写与 2 个推理者是折中，更大数量会得到更保守的子集。验证显示阈值在 0.20 到 0.70 内掩码为 904 项到 1,764 项但 10 格判定不变，关闭过滤后 MOSS 两格变为未定。单独用 Claude 过滤得到 1,059 项且判定不变，单独用 Gemini 得到 1,259 项并改变一格，按各自仅文本失败重建子集时 9 格不变，仅 SALMONN 一格由等价变为未定。阈值、面板构成与按模型重建三者分工不同，分别检验界线选择、推理者偏好与选择偏差，搭配使用才能说明结论稳健，新增作用是把敏感格定位到 SALMONN 而非全盘否定。

Mu-LLaMA 干预缺席源于通道失配，其字母对数几率与实际选择一致率仅 55.3% ，其余 4 个模型在 87% 到 90% 之间，两遍思维链在 4 种输入下 92.6% 到 93.4% 无可解析回答。等价边界来自 Qwen-Audio-2 在 MuChoMusic 上的先导估计，244 项感知需求题目、1 种模板与 3 次乱序测得乱序波动标准差为 0.0267 ，4 倍得主要边界 0.107 ，2 倍得严格边界 0.053 ，再以配对自助区间判定是否等价于无聆听。单阈值双基准下仅 17 项处于 0.30 到 0.50 中间带，成员几乎不变，源基准的标签噪声与可能污染未受控，文本过滤仅缓解文本侧记忆，音频侧记忆仍开放。

#### 歌词捷径与工程取舍

歌词是文本过滤后的剩余捷径，论文先以声源分离加人声能量检测区分器乐与人声，全库 2,527 项中得到 629 项器乐与 1,898 项人声，能量门限为 0.015 且声活动超过 5% 帧即记为人声。再对人声干的转写文本附加到题干后由双推理者重答，超过 0.30 即记为歌词可解，716 项人声感知需求题目中有 375 项歌词可解，其余与器乐层共同构成 572 项无歌词核心。复现方面，论文在首页脚注给出代码与数据链接，掩码、面板分数、分层与歌词标记、改写池与提示文本按附录以共享许可再分发，源音频需自上游获取，审计与干预脚本及先导脚本随附，预测记录可由代码在贪心解码与锁定种子下复现。

工程选型上，应把音乐选择题准确率分开报告文本可解与感知需求两部分，避免用全库总分代表听觉进步。对比解码宜作诊断探针而非默认策略，音频优先思维链仅对描述型模型有小幅全切片增益，对选择题调优模型反而有害。结构与时序感知仍是短板，题型分析中结构题上限不及流派题下限，部署前应在无歌词核心与错配对照上复核，避免把语言先验误读为听觉能力。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长码率与前瞻延迟，审计沿用基准原始音频并以等效均方根白噪声与库内错配音频作对照
- **训练与评测数据**：源题目 2,527 项中保留感知需求 947 项，其中 MuChoMusic 341 项占 1,187 项的 28.7% ，MMAU-Pro 606 项占 1,340 项的 45.2% ，另标记器乐 629 项与人声 1,898 项及无歌词核心 572 项
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，本研究无新增模型训练阶段，仅做冻结推理审计，评测硬件配置原文未披露
- **核心超参数与配置**：文本可解阈值 0.30 ，改写 5 次，推理者 2 个，模板 3 种，乱序 3 次，等价边界 0.107 与 0.053 ，对比权重 0.50 ，思维链首遍 80 个字符次遍 4 个字符
- **推理速度与部署开销**：原文未披露延迟吞吐与显存，每题每条件 36 条记录，每模型 90,972 条记录，审计生成上限 8 个字符，Mu-LLaMA 为 12 个字符
- **开源产物与协议状态**：论文正文给出仓库链接，第三方存档显示该链接当前可访问，但来源类型为第三方提及，未证明由作者维护，掩码标记与脚本许可等以原文附录为准
- **附录与补充材料要点**：附录给出构造审计歌词标记配置阈值与面板验证选项乱序稳健性超参数敏感性定性案例题型误差与复现清单，含污染与阈值讨论

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 6.4/10 | 技术严谨 7.6/10 | 实验充分 8.3/10 | 清晰度 5.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.6/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.950`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.950/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.950.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.950`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：双推理器对5种题干改写独立作答取均值，以阈值0.30保留原题得到947项感知必需掩码且阈值稳定。

- 核心优势：四条件审计配高斯与错配对照与10000次配对自助BCa及预锁定等效边界0.107实现可证伪代际分离。

- 核心优势：掩码面板分数分层与歌词标签改写池面板原始输出及审计干预代码已公开释放可位确定性复现。

- 主要短板：继承源基准标签噪声与音频侧记忆污染未控制且代际因果无法分离，歌词复答版本差异且问题分类未经人工校准。

- 主要短板：表1配对与边际口径及表3与表4基线定义不同需结合表注正文对齐，易误读但已声明不按算术错误计。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
