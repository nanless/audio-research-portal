---
title: "TRILOGUE: A Trilingual Spoken Dialogue Fact-Checking Benchmark with Evidence and Paired Audio"
date: 2026-12-01
draft: false
description: "针对错误信息先被听到且断言跨说话人与轮次累积而自动语音识别错误进一步扭曲输入的问题，三语播客式基准以 11,957 段对话与 390.3 小时配对音频构建可核查性检测证据定位与断言验证三项任务，最强证据是加入来源证据后验证大幅提升且检索证据接近金证据效果，主要代价是哈萨克语识别与合成质量瓶颈及跨语言迁移下的验证性能显著下降。"
tags: ["基准测试", "基准设计", "多语言", "语音", "语音对话系统"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "三语口语对话核查如何连接轮次标签证据与配对音频"
paper_digest_original_title: "TRILOGUE: A Trilingual Spoken Dialogue Fact-Checking Benchmark with Evidence and Paired Audio"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2269"
paper_digest_workbench_source_sha256: "d46594c5294467a2c57c4452e1d5786372ce39f600a759d5d62956e81da00c53"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2269/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2269.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对错误信息先被听到且断言跨说话人与轮次累积而自动语音识别错误进一步扭曲输入的问题，三语播客式基准以 11,957 段对话与 390.3 小时配对音频构建可核查性检测证据定位与断言验证三项任务，最强证据是加入来源证据后验证大幅提升且检索证据接近金证据效果，主要代价是哈萨克语识别与合成质量瓶颈及跨语言迁移下的验证性能显著下降。"
paper_digest_reader_sections: [{"heading":"口语对话核查为何不能照搬书面断言验证","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三语播客式对话基准如何从文章走到三项任务","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对话生成标注与语音转写对齐如何落地","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"自动语音识别文本上的三阶段核查表现与语言差异","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"上下文窗口与证据来源如何改变虚假断言检出","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"受控生成与已知来源设定下的适用边界和复现要点","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Pennsylvania State University, USA"],"name":"Chaewan Chun"},{"affiliations":["Satbayev University, Kazakhstan"],"name":"Meruyert Aristombayeva"},{"affiliations":["Independent Researcher"],"name":"Jiyoung Choi"},{"affiliations":["The Pennsylvania State University, USA"],"name":"Mahjabin Nahar"},{"affiliations":["University of Sheffield, UK"],"name":"Delvin Ce Zhang"},{"affiliations":["The Pennsylvania State University, USA"],"name":"Dongwon Lee"}]
paper_digest_abstract_sha256: "1fa8e1d28ca64edcd2d14c0007781f6d893e8758c6ba3ff722e742024a4a85b1"
paper_digest_sidecars: {"citation.bib":{"sha256":"d1761c82d01f6fcfacf0be2b68fe80d2db60a1bbc6b78cea630689c5c6833c6f","url":"/audio-research-portal/client/papers/2026-12-01/conference-e56c79726d5d809d39623f98/citation.bib"},"citation.json":{"sha256":"af8ad25ff782f5af3b3209e9cd07020d177c3a9688d07e7a1a39e26d285b7678","url":"/audio-research-portal/client/papers/2026-12-01/conference-e56c79726d5d809d39623f98/citation.json"},"citation.ris":{"sha256":"b4f8ef112c4650923149c5d287fcff834b8a328e3ff03d7a2022a5ed21c7ae72","url":"/audio-research-portal/client/papers/2026-12-01/conference-e56c79726d5d809d39623f98/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5f5407e375d6af07c756e0f2c819f27ef6e2a38cbd51f706006d3be3474b57fa","url":"/audio-research-portal/client/papers/2026-12-01/conference-e56c79726d5d809d39623f98/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2269"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2269"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2269"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2269/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2269.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e5054602267653c7f07e82050a9abf0aa64ddd36c9a5669daa340af065dcfd9f"
paper_digest_api_reader_plan_sha256: "d2fe7ff9a2dd299e444417a9531100a13a623aad0c526fd07d2ce3c8c17fb37c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c7ccd80d4a47824be7b8a713153b1f453bc1cee6d3df749cfe00f7fcc443ea89"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f201e7abeaab533b45e4ecac5c4eed7fd1b3f73d722b012c96fe87b5f21f2695"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "483b4f9b690f102b5364bd65b67720e0f207bf9079fcc706b213002f8b38bcab"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ff60ebd82368a85748e678ff96e1d30619dac1565ab33c2471b3e7670cfbe7ab"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"setting","id":"setting.multilingual","label":"多语言"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "a4644d7fada6c49249ff4b461737827f9367e200d5d77ad330b8689a7994f4ed"
paper_digest_publication_view_derivation_sha256: "68de07f9d2f50de747d17518979f55277c4a281162bafe5c8ce3cd31199ffc44"
paper_digest_publication_view_article_sha256: "a8fba3617af50abd48b6a08ebdfe10f56c0ada63fd02db9793b91497c3c9e5b8"
---

# 📄 三语口语对话核查如何连接轮次标签证据与配对音频

> 英文题目：*TRILOGUE: A Trilingual Spoken Dialogue Fact-Checking Benchmark with Evidence and Paired Audio*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2269`
> DOI：`10.18653/v1/2026.findings-emnlp.2269`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2269/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2269.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 5.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Chaewan Chun：The Pennsylvania State University, USA
- Meruyert Aristombayeva：Satbayev University, Kazakhstan
- Jiyoung Choi：Independent Researcher
- Mahjabin Nahar：The Pennsylvania State University, USA
- Delvin Ce Zhang：University of Sheffield, UK
- Dongwon Lee：The Pennsylvania State University, USA

## 📌 核心摘要

**问题与瓶颈：** 论文处理双人播客式口语对话，输入为约 2 分钟的对话音频及其自动语音识别（Automatic Speech Recognition, ASR）转写与词级时间戳，输出为轮次级是否值得核查的二分类、句子级源文章证据定位与 True / False / NEI 三分类事实标签。口语主张分散在不同说话人与轮次中，依赖省略、反问、修正与回指，孤立轮次常无法判定，需跟踪说话人角色与上下文累积。自动转写错误会直接污染验证器输入，而不同语言的识别与检索资源极不均衡，哈萨克语等低资源语言的语音工具更不可靠。已有资源或规模小且仅覆盖英语，或只做小子集标注与简化建模，缺少大规模多语种配对语音与轮次级标签的端到端基准。

**核心思路与方法架构：** 与最接近的英语小规模口语对话基准相比，增量在于以已知源文章为锚构建三语可控生成对话，并配齐合成与真人录制音频、ASR 转写与词级对齐及三阶段评测。单条样本以一篇新闻为例，生成模型将其改写为约 14 个至 20 个短轮次的 Host_A 与 Host_B 对话，标注模型始终对照清洁原文判定每轮是否值得核查，仅对值得核查轮次给出事实标签并从原文复制 1 句至 2 句证据。对话文本经数字与缩写口语化规范后，一部分由文本到语音系统合成，一部分由两名说话人分角色朗读并拼接为对话级音频，再经 Whisper large-v3 全对话识别与 WhisperX 强制对齐还原轮次级 ASR 文本。生成与标注大模型按设定温度冻结使用，基线编码器约 278M 参数在源文章族不相交划分下微调，检索基线除重排器外免训练，官方评测统一使用 ASR 文本以模拟播客与广播下游条件。

**关键实验与核心代价：** 在官方 ASR 输入下，mDeBERTa 在可核查性检测宏平均 F1（macro-F1, 越高越好 ↑）上英语为 86.4%，俄语为 87.8%，哈萨克语为 83.6%，均高于对应 TF-IDF 与逻辑回归基线。证据检索中 BM25 的 Hit@1（越高越好 ↑）为英语 74.3%、俄语 61.9%、哈萨克语 54.9%，哈萨克语低于英语。事实验证仅用主张时 mDeBERTa 宏平均 F1 英语为 49.2%，而加入金证据后英语为 89.3%，金证据条件高于仅主张条件，检索证据接近金证据。语音噪声代价集中在哈萨克语，清洁与 ASR 对比中 BM25 的 Recall@5（越高越好 ↑）从 86.2% 变为 74.3%，金证据验证的 F1False 从 88.8% 变为 76.3%，均为清洁高于 ASR。上下文消融中全对话输入的 F1False 英语为 80.3%，高于仅主张的 72.3%，俄语对称窗口为 67.4%，高于仅主张的 58.7%。声学质量方面深度噪声抑制平均意见分（Deep Noise Suppression Mean Opinion Score, DNSMOS, 越高越好 ↑）总体质量（overall quality, OVRL, 越高越好 ↑）估计英语 All 合成子集为 3.496，哈萨克语 All 子集为 3.132，而词错误率（word error rate, WER, 越低越好 ↓）对应为 0.0424 与 0.6849，哈萨克语显著高于英语，表明哈萨克语识别仍是主要瓶颈。

**适用边界与深读导览：** 结论仅在源文章已知且证据限定在该文章句子的受控条件下成立，未覆盖开放域来源发现、跨源冲突与时变证据，也未覆盖自然社交对话与对抗性现实误信息。哈萨克语结论受限于合成语音与识别瓶颈，真人录制可用性高于合成，语音原生与韵律和说话人感知模型仍待探索。数据集在 Hugging Face 发布并要求保留事实标签与来源，使用须遵守第三方语音服务条款。需复现生成与标注提示可查附录 A，录制与对齐细节可查附录 B，人工与模型裁判核验可查附录 D，基线超参与额外对照可查附录 E 与附录 F。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 口语对话核查为何不能照搬书面断言验证

现代错误信息越来越多先被听到而非读到，播客逐渐成为新闻消费渠道之一，语音消息也是日常分享断言的常见方式。错误断言经由音频到达听众时，常缺少附带纠正、反驳链接或可见警示，听众可能在核查线索出现前已经接受说法。这种先听后核的顺序，使口语场景与安静的书面互联网存在明显差异，也对核查系统的输入假设提出挑战。

与书面文本不同，对话含义在轮次之间逐步累积，一个可核查命题可能分散在多位说话人与多个轮次之中，伴随提问、让步、质疑、修复与重复。系统需要跟踪说话人角色、邻接回应、回调指代与先前断言，才能判断当前轮次是否提出可验证事实。自动语音识别错误会进一步扭曲验证器的输入，使转写文本丢失数字、名称或否定含义，单纯分类孤立语句的方法难以处理这种累积与噪声。

已有主流路线各有具体瓶颈，书面核查多建模为断言证据与结论的 3 段结构，多语言扩展仍假设输入为干净文本。多模态核查配对图文证据，相关谣言检测研究图像文本不一致，但缺少口语对话、自动语音识别转写、轮次标签与配对音频的组合覆盖。播客核查工具提供多语言资源与标注功能，但事实标注仅覆盖少量节目。英语多轮音频对话基准建立了配对音频验证，但规模较小且仅覆盖英语。

三语播客式基准把上述需求转化为可控的多语言口语核查任务，包含 11,957 段对话、187,544 个轮次与 390.3 小时配对音频，覆盖英语、俄语与哈萨克语，其中 4,998 段为俄语与哈萨克语人工录制。每轮配有可核查性二分类标签，可核查轮次进一步标为真、假或信息不足，并附句级来源证据。基准支持可核查性检测、句级证据检索与 3 类断言验证，评测覆盖单语、混合多语与留一语言迁移，官方输入采用自动语音识别转写而非干净剧本。

### 三语播客式对话基准如何从文章走到三项任务

下图为原文构建流程的总览，从左向右依次为来源文章、对话生成、轮次标注、语音构建、转写与对齐、基准任务 6 个部分。阅读时可先看顶部箭头指示的主路径，再看每块底部标注的规模数字，最后对比英语、俄语、哈萨克语 3 条语音分支的异同，这样能一次看清数据从文本到音频再到任务的完整走向。

[![原论文 Figure 1：Overview of the TRILOGUE dataset construction pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e85e6462be69/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e85e6462be69/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：三语对话核查基准构建流程，从新闻文章到对话生成标注再到语音转写与三项评测任务（原论文 Figure 1）。*

像素显示最左侧为深蓝竖条与三色语言块，下方并列干净文章与改写变体，上标注明 11,957 篇文章。中间两块分别列出生成模型与标注模型及主持人双人对话样式，标注块用对勾叉号与问号表示真假与信息不足，下方标注 187,544 个轮次。右侧语音块按语言分三行，英语指向合成，俄语与哈萨克语指向人工加合成，下方标注 390.3 小时音频，其后为识别模型与词级时间戳，最右侧为三项任务框。

#### 从文章到对话标注

来源池来自多语言口语幻觉基准的文本侧，共 12,013 篇哈萨克斯坦平台新闻，其中英语 3,967 篇、俄语 4,068 篇、哈萨克语 3,974 篇。每篇含干净参考文章，部分含受控改写版本。对话生成时输入干净文章或改写版本之一，转换为约 14 至 20 个短轮次的双人播客式对话，使用高温采样鼓励词汇结构与角色多样性，少于 7 轮的畸形输出被过滤，最终保留 11,957 段，其中 8,246 段来自改写版本，3,711 段来自干净文章。标注阶段统一以干净文章为事实依据，即使对话由改写版本诱发也对照原文判定。每轮先判是否可核查，仅可核查轮次再标真假或信息不足，真假轮次复制原语言一至两句作为证据，信息不足轮次证据清空并做规范化清理。

#### 从波形到任务输入

语音侧英语全部合成，采用多口音多性别语音库。俄语 2,499 段与哈萨克语 2,499 段由约 40 位成年母语者按角色朗读录制，其余俄语 1,563 段与哈萨克语 1,475 段分别合成，每段对话分配两个声音并保留合成语音元数据。对齐阶段对人工录制用原始文本，对合成用语音归一化文本，英语与俄语用对应对齐模型，哈萨克语用哈萨克语声学模型做连接时序分类对齐，得到词与轮次起止时间。转写阶段用大识别模型处理整段音频并按语言解码，再按词中点与 0.35 秒容差归属到对齐轮次区间，无词归属的轮次留空。基准任务为二分类可核查性检测、已知文章内的句级证据排序、以及仅断言、金证据或检索证据 3 类输入下的三分类验证，评测分单语、混合多语与留一语言 3 种语言机制。

以 1 秒音频片段为例理解端到端流向，第一步取某对话中连续 1 秒波形，其时间戳落在某轮次区间内。第二步识别输出的词按时间中点归入该轮次，与同轮次其他词按时间排序拼接为轮次级自动语音识别文本。第三步该轮次文本作为可核查性分类输入，若判为可核查则进入检索，以该轮次为查询在已知来源文章句集合中排序。第四步将断言与金证据或前 3 句检索证据拼接送入验证器输出 3 类标签。原文未披露采样率、帧长步长、特征维度与张量形状，因此无法给出逐层维度变化，只能在逻辑与时间戳层面追踪，凡涉及信号规格处均如实说明缺失。

### 对话生成标注与语音转写对齐如何落地

下表为三语数据规模总览，列分别为英语、俄语、哈萨克语与合计，行覆盖对话数、轮次数、可核查轮次、真假与信息不足分布、合成与人工音频段数及总时长。阅读时先看总量行把握规模，再对比三语在可核查比例与标签分布上的差异。

| Metric | EN | RU | KZ | Total |
| --- | --- | --- | --- | --- |
| Dialogues | 3,921 | 4,062 | 3,974 | 11,957 |
| Turns | 62,377 | 63,340 | 61,827 | 187,544 |
| CW turns | 43,835 | 35,325 | 33,000 | 112,160 |
| T | 23,488 | 18,268 | 15,798 | 57,554 |
| Factual F | 19,161 | 13,971 | 12,483 | 45,615 |
| NEI | 1,186 | 3,086 | 4,719 | 8,991 |
| TTS | 3,921 | 1,563 | 1,475 | 6,959 |
| Human | 0 | 2,499 | 2,499 | 4,998 |
| Hours | 148.0 | 121.5 | 120.9 | 390.3 |

表中对话合计 11,957 段，轮次合计 187,544 个，可核查轮次合计 112,160 个。英语可核查轮次 43,835 个，俄语 35,325 个，哈萨克语 33,000 个。事实标签仅在可核查轮次上统计且 3 类相加等于可核查数，英语真 23,488 个假 19,161 个信息不足 1,186 个，俄语与哈萨克语信息不足明显更多。音频侧合成 6,959 段加人工 4,998 段等于对话总数。时长分项为 148.0 小时、121.5 小时与 120.9 小时，相加为 390.4 小时，原文报告总量为 390.3 小时，存在 0.1 小时出入，应为小数舍入所致，原文未解释。

#### 规模与来源改写程度

为检验对话是否简单复述原文，原文比较每段对话与其匹配来源文章及同语言同条件的随机文章的词汇重叠。匹配来源的一元与二元重叠及 ROUGE 均明显高于随机文章，说明来源依据关系成立，但二元重叠远低于一元重叠，表明信息多经改写而非逐字复制。该分析支持基准不是记忆原文措辞的简单任务，证据定位需要语义匹配。生成侧三批分别用不同温度与多样性约束减少通用开场，标注侧用确定性低温保证标签稳定，置信度与优先级仅作过滤审计元数据，不作为主要标签。

下表为语音与转写质量，行为语言与音频来源，列为整体质量、信号质量、背景质量、感知质量、词错误率与字错误率。前四列为 1 至 5 分量表且越高越好，后两列为错误率且越低越好。阅读时先看质量分是否整体偏高，再重点对比三语错误率的数量级差异。

| OVRL | SIG BAK | P.808 | WER | CER |
| --- | --- | --- | --- | --- |
| EN All (TTS) 3.496 3.693 | 4.208 | 4.165 | 0.0424 | 0.0316 |
| RU All 3.075 3.497 | 3.782 | 3.596 | 0.1224 | 0.0632 |
| Human 2.892 3.441 | 3.551 | 3.314 | 0.1405 | 0.0733 |
| TTS 3.366 3.587 | 4.151 | 4.048 | 0.0926 | 0.0458 |
| KZ All 3.132 3.540 | 3.832 | 3.639 | 0.6849 | 0.4376 |
| Human 2.980 3.466 | 3.657 | 3.578 | 0.6846 | 0.4431 |
| TTS 3.390 3.665 | 4.129 | 3.740 | 0.6855 | 0.4269 |

表中感知质量整体偏高，英语合成整体质量 3.496 且词错误率仅 0.0424，接近干净文本条件。俄语整体质量 3.075 且词错误率 0.1224，其中合成子集 0.0926 优于人工子集 0.1405。哈萨克语整体质量 3.132 与俄语相近，但词错误率高达 0.6849 且字错误率 0.4376，合成与人工子集均在 0.68 以上，说明当前识别是哈萨克语的主要瓶颈。合成语音因信号干净常得更高预测分，不能据此认为合成比人工更自然，需结合人工听辨判断。

#### 语音质量与人工验证

人工验证抽取 600 段对话，占比 5.02%，每语 200 段并按生成条件分层，每语超 3,000 个轮次标注检查，英语与俄语各 3 位标注者，哈萨克语 2 位，共约 240 个人时。第一部分评可懂度、说话人可区分度与总体质量，第二部分评自然度、连贯性与吸引力，均用 1 至 5 分并统计不低于 4 分与不低于 3 分的通过率。英语与俄语通过率高，哈萨克语人工录制子集表现稳健，合成子集在可懂度与总体质量上明显偏低，是主要质量瓶颈。第三部分以聚合人工标签与基准标签的一致率为主要质量度量，事实标签在真类上极少争议，信息不足类在英语与哈萨克语上较不稳定，多数分歧转向具体真假判断。模型复核用大模型在固定审计集上与人工对比校准，再在全库上检查一致性，可核查一致率 93.7%，事实一致率 92.1%，证据适用片段正确率 85.5%，属可扩展的次要检查而非主要证据。

### 自动语音识别文本上的三阶段核查表现与语言差异

评测协议把公平性放在开头，为防止来源泄露，按来源文章家族划分训练开发与测试，同一文章的不同版本及派生音频转写与对齐归入同一划分，大致为 80 比 10 比 10 并按生成条件分层。官方输入采用轮次级自动语音识别文本，干净剧本仅作诊断对照。评测分单语、混合多语与留一语言 3 种机制，所有结果为 3 个随机种子平均。可核查性以宏平均与可核查类分数为主要对，检索以首位命中与前 5 召回为主要对，验证以宏平均与虚假类分数为主要对。分类阈值在开发集上按可核查类分数调优后单次应用于测试集，检索单元为单个文章句子，金证据片段经词符重叠不低于 0.5 对齐到源句。

#### 协议与主趋势

下表为主要结果的精简子集，列为单语英语俄语哈萨克语、混合多语与 3 个留一语言方向，行覆盖可核查性三基线与检索三方法。阅读时先按任务分块看行，再按语言列对比，重点看混合与迁移是否保持稳定。

| Task/Input | System | EN | RU | KZ | ALL | →EN | →RU | →KZ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  | Task 1: check-worthiness detection (F1CW) |  |  |  |  |  |  |  |
| CW | TF-IDF+LR | 90.9 ± 0.1 | 84.8 ± 0.7 | 82.5 ± 0.4 | 86.6 ± 0.3 | 70.0 ± 12.0 | 69.4 ± 0.6 | 71.4 ± 0.6 |
| CW | XLM-R | 92.5 ± 0.1 | 88.1 ± 0.9 | 85.2 ± 0.7 | 89.3 ± 0.4 | 90.0 ± 0.7 | 86.4 ± 0.8 | 81.2 ± 1.1 |
| CW | mDeBERTa | 92.7 ± 0.3 | 88.6 ± 0.7 | 85.6 ± 0.4 | 89.5 ± 0.3 | 90.1 ± 0.9 | 86.7 ± 1.2 | 82.3 ± 0.6 |
|  | Task 2: evidence retrieval (Recall@5) |  |  |  |  |  |  |  |
| Retrieval | BM25 | 86.0 ± 0.5 | 83.4 ± 1.1 | 74.3 ± 2.7 | 82.1 ± 0.7 | 86.0 ± 0.5 | 83.4 ± 1.1 | 74.3 ± 2.7 |
| Retrieval | Dense E5 | 87.2 ± 0.1 | 84.1 ± 2.4 | 73.0 ± 1.7 | 82.5 ± 0.3 | 87.2 ± 0.1 | 84.1 ± 2.4 | 73.0 ± 1.7 |
| Retrieval | mDeBERTa BM25@5 | 86.0 ± 0.5 | 83.6 ± 1.1 | 74.3 ± 2.7 | 82.1 ± 0.6 | 86.0 ± 0.5 | 83.6 ± 1.1 | 74.3 ± 2.7 |

表中可核查性最稳定，多语言解码器在展示的七列中均为同组最高，英语 92.7%，俄语 88.6%，哈萨克语 85.6%，混合 89.5%，留一方向 90.1%、86.7% 与 82.3%，跨语言迁移损失相对较小。检索的前 5 召回更具语言敏感性，英语稠密向量 87.2% 高于稀疏词频 86.0%，俄语稠密 84.1% 略高于稀疏 83.4%，哈萨克语稀疏与重排均为 74.3% 而稠密仅 73.0%。监督重排未提升首位排序，说明短名单召回比首位精排对下游更关键。原文完整 Table 6 中的首位命中结论为稀疏方法跨语言更强，但该指标在本精简表未列出，此处不据此表断言首位最优。验证是中心难点，仅断言输入在留一迁移下最弱，加入金证据带来大幅提升，检索证据在多组英语与俄语设置下接近金证据，哈萨克语在检索与验证上持续最低，与其识别错误率最高一致。

下表为零样本大模型对照，在固定文章不交叠测试划分上用贪心解码且无示例，输入同样为自动语音识别轮次。阅读时对比仅断言与加入金证据两行的增益，再看哈萨克语是否仍落后。

| Input / task | Overall | EN | RU | KZ |
| --- | --- | --- | --- | --- |
| Check-worthiness | 69.4 | 70.4 | 67.7 | 66.2 |
| Verification: claim only | 14.1 | 15.1 | 11.3 | 12.7 |
| Verification: claim+gold | 62.1 | 63.4 | 59.9 | 52.9 |

表中可核查性总体 69.4%，英语 70.4%，俄语 67.7%，哈萨克语 66.2%。仅断言验证总体仅 14.1%，加入金证据后升至 62.1%，增益约 48.0 个百分点，英语金证据 63.4%，俄语 59.9%，哈萨克语 52.9%。该对照不依赖生成器微调，仍显示强证据依赖，与微调结果方向一致，但与微调验证器的差距说明基准远未饱和。干净与带噪对照显示英语接近干净条件，俄语有持续小幅损失，哈萨克语检索前 5 召回从干净 86.2% 降至带噪 74.3%，证据验证虚假类分数下降约 12 分，说明强文本验证器无法完全补偿低资源语音识别错误。

#### 证据依赖与语音噪声代价

综合看任务层级清晰，可核查信号跨语言迁移较好，证据使用与事实推理才是验证关键。人工听测缺失是重要前提，原文以神经代理分数与有限人工审计代替大规模听测，未报告开放域检索与时变冲突证据。方差方面多数标准差较小，但个别仅断言设置标准差较大，如俄语跨模型波动可达十余分，引用时应同时看均值与离散。至少一个未胜出项是监督重排在首位上未胜过简单检索，至少一个未评测范围是韵律说话人与长音频语言模型未被基线利用，配对音频与时间戳的价值留待未来工作。

### 上下文窗口与证据来源如何改变虚假断言检出

断言验证常需邻近轮次才能判定，省略号回答、前句纠正与回调指代都依赖对话上下文。为隔离上下文的作用，该消融固定最强仅断言验证器，仅改变输入窗口，目标轮次用起始与结束标记包围，相邻轮次用分隔符连接，分别比较仅断言、前 3 轮、前后各 3 轮与全对话 4 种输入，评测为单语虚假类分数。下表第二列每个单元格内含英语俄语哈萨克语 3 个数值，阅读时按行看窗口扩大是否单调提升，再按语言对比最优窗口是否相同。

| Context | EN RU KZ |
| --- | --- |
| Claim only | 72.3±0.9 58.7±1.8 58.0 ± 0.6 |
| −3 turns | 77.6±0.8 63.7±1.6 62.7 ± 2.7 |
| ±3 turns | 79.3±1.2 67.4±1.8 61.9 ± 1.5 |
|  | Full dialogue 80.3±1.0 66.5±2.0 63.7 ± 3.3 |

表中所有上下文窗口均优于仅断言基线，增益约 5 至 9 分。仅断言英语 72.3%，俄语 58.7%，哈萨克语 58.0%。前 3 轮分别升至 77.6%、63.7% 与 62.7%，前后各 3 轮为 79.3%、67.4% 与 61.9%，全对话为 80.3%、66.5% 与 63.7%。最优窗口并不相同，英语与哈萨克语以全对话最好，俄语以对称局部窗口最好，说明增加更多对话不总是单调更好，合适量需按语言调优。该结果表明孤立轮次遗漏了附近质疑修复与回调信息，但长上下文也可能引入噪声。

证据来源消融进一步显示任务不是记忆措辞，仅断言即使在干净文本下依然困难，加入金证据与检索证据均大幅提升。原文完整表格中金证据与前 3 句检索证据的差距在多组英语俄语上较小，哈萨克语差距更大，此处因精简表未列出验证行而不逐格复述，仅概括趋势。语音来源诊断显示人工录制子集高于合成子集，尤其虚假类分数差距可达十余分，但两子集对应不同对话子集，应理解为来源诊断而非严格因果对比。哈萨克语合成子集即使获得证据仍具挑战，与合成质量审计结论相互印证。

缺失的消融同样重要，重排器基于前 5 候选微调 500 步仍未改善首位，说明词面匹配在已知文章内已很强。开放域来源发现、跨来源冲突与随时间变化的证据未纳入评测， prosody 与说话人信息未被基线使用。负结果方面，哈萨克语在检索召回与验证虚假类上持续落后，跨语言迁移下词频基线方差大且性能骤降，这些边界界定了当前文本基线在口语多语条件下的适用范围。

### 受控生成与已知来源设定下的适用边界和复现要点

基准的受控属性既是优点也是边界，对话由来源文章与受控改写版本生成而非采集自然误导会话，标注对照干净文章可审计，但自然社交对话、私聊记录与对抗性现实误导仍是互补场景。模型在该基准上的表现应理解为在可控口语、多语与证据接地条件下的处理能力，不能直接外推到开放网络谣言治理。复现时须严格按来源文章家族划分，避免同一文章不同版本跨划分泄露，官方输入用轮次级自动语音识别文本，阈值与超参按原文附录设置。

检索限定在已知来源文章内做证据定位，不做开放域来源发现，也不处理多源冲突与时变证据，这是清晰的可审计目标，但也是部署前必须补足的环节。语音侧哈萨克语合成质量与识别精度仍是瓶颈，人工录制质量稳健而合成子集通过率低，词错误率高达 0.68 以上。基线仅用转写文本，未充分利用配对音频、词级时间戳、韵律与说话人信息，语音原生与长音频模型留待未来工作。附录给出三语完整示例与哈萨克语 3 类典型错误，可对照重复、数字事实丢失与轮次边界溢出现象理解误差形态。

复现核对需区分三件事，论文正文给出数据集地址但代码模型权重与数据可下载状态原文未披露，附录覆盖提示模板、评分归一化、聚合规则与实现细节。训练侧多语言解码器约 278,000,000 参数，在 4 张 NVIDIA H100 GPU 上约需 400 H100 GPU 小时，词频与稀疏检索为 CPU 运行。伦理侧人工朗读为指定剧本而非个人观点，成年说话者知情同意并按高于当地最低工资补偿，发布条款禁止声音克隆、冒充、说话人识别与生物特征画像，使用含虚假断言内容时须保留事实标签与来源出处，不得用于生成或放大误导。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：平均每段对话约 117.5 秒，总量 390.3 小时，英语全合成，俄语与哈萨克语各含 2,499 段人工录制其余合成，单声道转换后评分，词级时间戳对齐，0.35 秒边界容差，采样率帧率码率前瞻延迟与实时系数原文未披露
- **训练与评测数据**：新闻文章池 12,013 篇，其中英语 3,967 篇俄语 4,068 篇哈萨克语 3,974 篇，保留对话 11,957 段轮次 187,544 个，可核查轮次 112,160 个，按来源文章家族划分训练开发测试约 80 比 10 比 10，审计抽样 600 段对话占比 5.02 百分之
- **算力与训练耗时**：4 张 NVIDIA H100 GPU，报告的转写诊断检索验证与上下文试验约需 400 H100 GPU 小时，词频模型与 BM25 为 CPU 运行且未保留耗时记录，单模型约 278,000,000 参数
- **核心超参数与配置**：词频逻辑回归用 1 至 2 元词特征加 3 至 5 元字符特征各 50,000 维并平衡类别权重，XLM-R 学习率 2×10-5 批大小 16 共 3 轮，mDeBERTa 学习率 1×10-5 批大小 8 共 3 轮，长输入用批大小 2 累积 4 步，BM25 取 k1 为 1.5 与 b 为 0.75，重排器在前 5 候选上微调 500 步，阈值在开发集按 F1CW 调优
- **推理速度与部署开销**：实时系数延迟吞吐与显存原文未披露，检索验证固定 mDeBERTa 验证器并取前 3 句证据，阈值单次应用于测试集，所有结果为 3 个随机种子平均并报告标准差
- **开源产物与协议状态**：论文正文给出数据集地址，代码模型权重与数据可下载状态原文未披露，附录提供提示模板评分细节与示例对话
- **附录与补充材料要点**：附录含生成与标注提示模板及三批温度与多样性设置，录制声明与轮次重建及哈萨克语错误案例，三语完整示例对话，评分与人工验证聚合规则及模型复核，实现细节与零样本干净对照及语音来源诊断

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 5.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2269`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2269/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2269.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2269`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：11957条对话187544轮次390.3小时三语配对音频含4998条俄哈真人录制，规模与语种覆盖扎实。

- 核心优势：源文章族不相交80/10/10划分与单语混合留一三机制及官方ASR输入，防泄漏与协议设计严谨。

- 核心优势：三阶段强基线对比与全对话上下文直接消融及清洁ASR诊断加600对话240人时人工核验，验证链完整。

- 主要短板：表1分语种时长相加390.4小时与总计390.3小时存在0.1小时字面算术出入且原文未解释。

- 主要短板：人工核验NEI类吻合率英语仅34.5%哈萨克语仅22.2%，自动标注NEI不稳定影响标注可靠性。

- 主要短板：未提及代码与权重链接且无可验证官方HTTPS资源URL，核心产物可达性不足。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
