---
title: "M3EC: A Multimodal Multidocument Benchmark for Event Extraction and Event Coreference Resolution"
date: 2026-12-06
draft: false
description: "针对同一真实事件散落在多篇文本、多段视频与多路音频中难以联合抽取与链接的问题，M3EC 以视频为锚构建 20,384 个新闻簇并用 AutoEventAnnotator 生成银标签，再以显式区间预测的 SpanQwen 实现视频 AI 集 32.21 与端到端 CoNLL-F1 55.05 的提升，代价是增量推理、依赖解说文本与仅限英语来源的适用边界。"
tags: ["基准测试", "数据集", "数据集构建", "音视频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "跨越文本视频音频的多文档事件抽取与共指：M3EC 基准与自动标注流程"
paper_digest_original_title: "M3EC: A Multimodal Multidocument Benchmark for Event Extraction and Event Coreference Resolution"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2502"
paper_digest_workbench_source_sha256: "f1c11eff7c116c1fa2054027bf92715d2cc67840828c938e4ebdcc0c3722af06"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2502/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2502.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频理解"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对同一真实事件散落在多篇文本、多段视频与多路音频中难以联合抽取与链接的问题，M3EC 以视频为锚构建 20,384 个新闻簇并用 AutoEventAnnotator 生成银标签，再以显式区间预测的 SpanQwen 实现视频 AI 集 32.21 与端到端 CoNLL-F1 55.05 的提升，代价是增量推理、依赖解说文本与仅限英语来源的适用边界。"
paper_digest_reader_sections: [{"heading":"同一事件散落三模态多文档为何难以抽取与链接","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以视频为锚的新闻簇构建如何保证事件级紧密度","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"自动标注三路抽取如何统一为可比短语","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"自回归分桶与显式区间预测在时间定位上分岔","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"端到端共指崩塌为何由抽取缺失而非推理失败驱动","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界与部署代价如何限定结论的适用范围","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science, Virginia Tech"],"name":"Zaber Ibn Abdul Hakim"},{"affiliations":["Department of Computer Science, Virginia Tech"],"name":"Najibul Haque Sarker"},{"affiliations":["Department of Computer Science, Virginia Tech"],"name":"Aafiya Hussain"},{"affiliations":["Department of Computer Science, Virginia Tech"],"name":"Hani Alomari"},{"affiliations":["Department of Computer Science, Virginia Tech"],"name":"Alvi Md Ishmam"},{"affiliations":["Department of Computer Science, Virginia Tech"],"name":"Ali Asgarov"},{"affiliations":["Department of Computer Science, Virginia Tech"],"name":"Chia-Wei Tang"},{"affiliations":["Department of Computer Science, Virginia Tech"],"name":"Chris Thomas"}]
paper_digest_abstract_sha256: "72d256c2ab3b392e7ab05bd0dff7e79ea0f5167364612f74642ed43c3c4d6665"
paper_digest_sidecars: {"citation.bib":{"sha256":"c2902518da337022bc761386bf469c0218da9a3cc6d088e92d633ce583b2e281","url":"/audio-research-portal/client/papers/2026-12-06/conference-30aec76c2b0b30c6eff81f26/citation.bib"},"citation.json":{"sha256":"6f14502b0a0eaf45e0570b23089f719ab36b797efaa6a9e22c73236dcd93086a","url":"/audio-research-portal/client/papers/2026-12-06/conference-30aec76c2b0b30c6eff81f26/citation.json"},"citation.ris":{"sha256":"c355fb290ab792adf0d8e62bc20781dccad25169b74b813d8d6cd1634e310357","url":"/audio-research-portal/client/papers/2026-12-06/conference-30aec76c2b0b30c6eff81f26/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fa3a066e9f58b046c0edaa3679b191b88ad10f6f6153d5ba73f11e31e2f434ce","url":"/audio-research-portal/client/papers/2026-12-06/conference-30aec76c2b0b30c6eff81f26/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2502"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2502"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2502"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2502/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2502.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "87062dbbb918f9e7dc8a83e1d7c754e7e723053c4f26f5ec1ab4ef162b8bb6e3"
paper_digest_api_reader_plan_sha256: "e5a4f8ed8c81ab6f562f87fc894e6df4c867799b2b5be351dd327ec6a7e7a893"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "52e2dc68c448302abc239ac473fa211c122004901ffc8498c7cf48753d9d30c2"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c8d553b8b33395a0c44e47a589f8b2cf71d842f1ddf3de964dbab17dba72e457"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f2bd8f5ccd3eed8bd676653e51801b424820acfcec5c01bcb13557577dc46f0d"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "aa9af2a10166cae3f59ed221da7c288e3da916130a9a45fb99163a69333f8ebf"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 跨越文本视频音频的多文档事件抽取与共指：M3EC 基准与自动标注流程

> 英文题目：*M3EC: A Multimodal Multidocument Benchmark for Event Extraction and Event Coreference Resolution*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2502`
> DOI：`10.18653/v1/2026.emnlp-main.2502`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2502/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2502.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 8.1/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 7.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Zaber Ibn Abdul Hakim：Department of Computer Science, Virginia Tech
- Najibul Haque Sarker：Department of Computer Science, Virginia Tech
- Aafiya Hussain：Department of Computer Science, Virginia Tech
- Hani Alomari：Department of Computer Science, Virginia Tech
- Alvi Md Ishmam：Department of Computer Science, Virginia Tech
- Ali Asgarov：Department of Computer Science, Virginia Tech
- Chia-Wei Tang：Department of Computer Science, Virginia Tech
- Chris Thomas：Department of Computer Science, Virginia Tech

## 📌 核心摘要

**问题与瓶颈：** 输入为新闻簇 C = {D1, ..., DN}，包含文本文章、视频与音频文档，输出为全部文档中的事件集合与簇内每对事件的二值共指标签。每个事件表示为三元组 e = (l, t, p)，其中 l 为定位，t 为触发词，p 为实体富集短语，文本用词符起止定位，视频与音频用时间区间 (ts, te) 定位。既有工作或限定单文档，或限定预定义图文对，或只做定位而不跨文档链接，或采用固定窄本体，无法同时支持文本间、视频间、音频间与三组跨模态共指。触发词相同但实体、地点或时间冲突的事件属于不同实例，仅凭表面相似无法判定，而多模态大语言模型 (LLM) 的对齐训练优化发生什么而非何时发生，导致时序幻觉与时间戳漂移，这是跨模态跨文档推理的根本困难。

**核心思路与方法架构：** 核心直觉是以事件验证图与团约束构建异构新闻簇，并以开放触发词加全局实体短语实现模态无关比较，保留 ACE 式规则而不固定本体。文本分支全文抽取触发词并经 PropBank、NomBank 与 VerbNet 过滤后抽取全局实体合成 p，视频分支经稠密描述、查询改写、CG-DETR 检索、视频语言模型 (VLM) 复核与交并比 (IoU) 不小于 0.9 合并，音频分支区分 Whisper 转写语音事件与 10 秒窗背景音事件并做环境音过滤与视觉交叉验证。共指阶段对六种模态组合统一比较短语，微调以低秩自适应 (QLoRA) 更新 Qwen2.5-Omni-7B，跨度定位与词元生成解耦，推理仍逐文档增量处理。

**关键实验与核心代价：** 在 AI 辅助集上，视频与音频 F1 均在时序 IoU 阈值 0.30 至 0.60 上平均，SpanQwen 视频 F1 为 32.21，高于同骨干零样本 Qwen2.5-Omni-7B 的 0.00，也高于同骨干自回归微调 AutoregQwen 的 3.17。同一设置下 SpanQwen 音频 F1 为 20.57，高于同骨干零样本的 0.00 与 AutoregQwen 的 3.42，人类集趋势一致，SpanQwen 视频为 35.13，高于零样本的 0.00 与 AutoregQwen 的 4.26。端到端共指以 CoNLL F1 计，AI 辅助集上 SpanQwen 为 55.05，高于零样本同骨干的 8.92 与 AutoregQwen 的 24.88，人类集上为 56.18，高于零样本的 9.55 与 AutoregQwen 的 23.41，而银标签上限在 AI 辅助集为 63.11。管线消融显示视频分段验证与区间合并使 F1 从 72.03 变为 80.00，背景音环境过滤与视觉验证使 F1 从 59.19 变为 82.35 且精度从 45.20 变为 84.50。代价为银标签生成约 500 小时推理，SpanQwen 微调约 40 小时而 AutoregQwen 约 8 小时，均在 4 张 NVIDIA H200 GPU 上完成 1 个轮次。

**适用边界与深读导览：** 结论在英语新闻簇、依赖编辑故事线补充命名实体、离线增量管线与大语言模型语义裁判条件下成立，未覆盖无故事线视频、多语言与整簇联合推理场景。盲标研究显示发布金标与独立从零标注在事件上 F1 为 96.26，在共指上 F1 为 84.11，锚定效应较小但共指盲标仅覆盖单个簇，因而精度外推需谨慎。深读可查下方评测章节的三元组定义、贪心匹配与多 IoU 平均，以及实验与附录表格中的跨度头设计与六对模态分解及消融细节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一事件散落三模态多文档为何难以抽取与链接

任务输入是一个新闻簇，簇内包含多篇文本报道、多段视频及其伴随音频，输出要求在每份文档内抽取出事件提及并在簇内建立共指链接，每个事件由触发词与参与实体共同刻画，文本事件以字符区间定位，视频与音频事件以开始与结束时间区间定位，再以实体丰富的短语表达语义以便跨模态比较，同一触发词在不同文档可能指向完全不同发生，只有结合人物地点时间才能判定是否共指，抽取缺失会直接使相关链接无法评分。

既有路线多带有简化假设，一是文档隔离，只在单篇内抽取与链接，二是模态隔离或固定配对，只处理单模态或预设的图文与视频文章对，三是只做时间定位而不做跨文档跨模态链接，定位回答事件在何处出现，共指回答不同提及是否为同一发生，需要推理参与者与时间一致性，四是依赖固定或狭窄本体难以覆盖开放事件，更关键是没有已有资源同时支持 6 种配对，包括文本与文本、视频与视频、音频与音频以及文本与视频、文本与音频、视频与音频，这使联合推理无法被训练与评测。

为建立直观，先看合唱示例的连接方式，请沿箭头注意触发词相同的两组事件如何被实体与地点区分，绿色对勾表示共指，红色叉号表示非共指，蓝色块与紫色块分别对应实体与事件，时间区间标注在视频与音频旁，上下两组分别对应不同教堂与人物，跨组与组内的连线差异是理解后续定义的关键。

[![原论文 Figure 1：Example of multimodal, multidocument event extraction and coreference.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93504989fbc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93504989fbc/figure-1.png)

*论文图 1：同触发词指向不同事件的跨文档跨模态示例，绿勾为共指红叉为非共指（原论文 Figure 1）。*

上方一组围绕坎特伯雷大教堂女子合唱团首演，人物为戴维纽肖姆，视频时间分别落在 0:20 与 0:27 附近并延续至 0:50，转录文本对应 10 秒至 40 秒，解说文本强调结束千年全男性传统，下方一组围绕剑桥国王学院传统圣诞合唱团，人物为史蒂芬克莱奥伯里，视频跨越 1:12 至 4:12，音频背景对应 180 秒至 240 秒，两组共享合唱与歌唱等触发词但人物地点完全不同，跨组连线均为红色叉号，组内连线为绿色对勾，说明仅靠触发词无法判定，必须联合文档与模态上下文。

### 以视频为锚的新闻簇构建如何保证事件级紧密度

构建采用以视频为锚的策略，动机有三，新闻视频多呈现具体真实动作，天然具有事件证据，每段视频自带一路音频，可一次获得两种模态，一旦围绕视频形成紧密簇，相关文章可通过网页检索补充，反向从文章大规模检索视频则不可行，流程从约 400,000 段视频出发，保留约 330,000 段具有充分解说文本的视频，过滤演播室评论与无动作访谈，最终得到约 1,800,000 个事件提及，为后续成图提供基础。

下图展示从无序视频与解说文本到紧密新闻簇的两条支路，上方为基于事件的簇创建，下方为新闻收集，请先看 Qwen3-VL 8B 与 Qwen3 30B 在描述与事件细节生成中的位置，再看文件图与网页检索的汇合方式，图中标题与 bbc.com 示例有助于理解检索过滤的实际效果。

[![原论文 Figure 2：Overview of the pipeline for constructing multimodal news clusters from unstructured video and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93504989fbc/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93504989fbc/figure-2.png)

*论文图 2：以视频为锚的新闻簇构建流程，上路成团下路检索文章（原论文 Figure 2）。*

上方支路先由 Qwen3-VL 8B 生成稠密描述，例如身穿紫袍的女孩在大教堂唱诗，再由 Qwen3 30B 结合解说文本生成事件细节，例如合唱事件与地点人物，随后将每个短语转为稠密向量，每事件检索前 10 个近邻，得到约 18,000,000 个候选对，去重后约 12,000,000 个，再经大模型语义核验保留强关系，以视频为节点、共享事件数为边权，只保留边权大于 3 的边，并用 Bron-Kerbosch 算法枚举极大团，每个团即一个视频簇，再经解说文本一致性核验，下方支路则由解说文本生成标题，经网页检索与 Qwen3 30B 过滤补充文章，初始约 2,000 个域名最终覆盖约 70,000 篇文章与约 14,000 个来源。

为说明开放词表的广度，下表对比不同数据集在 3 个事件词库中的覆盖比例，重点看最强既有资源与本数据集的差距，表头百分比含义为触发词与词库谓词的重合度，数值越高说明词汇多样性越好，这直接支撑开放本体设计的可行性，阅读时请注意列为 3 个词库，行为不同数据集。

| Dataset | PropBank(%) | NomBank(%) | VerbNet(%) |
| --- | --- | --- | --- |
| GLEN (Li et al., 2023) | 12.49 | 24.42 | 14.46 |
| M3EC | 50.77 | 85.98 | 81.41 |

精简表显示 GLEN 在 PropBank、NomBank 与 VerbNet 上的覆盖分别为 12.49% 、24.42% 与 14.46%，M3EC 则为 50.77% 、85.98% 与 81.41%，差距分别超过 30 个百分点，原文完整 Table 2 (本精简表未列出) 还列出 MAVEN、SpeechEE 与 VidEvent 等更低覆盖，均在 3.50% 以下，这表明本数据集采用开放 ACE 式触发词规则而不绑定固定本体，具有更广的词汇多样性，也为后续 3 路抽取的泛化提出更高要求。

### 自动标注三路抽取如何统一为可比短语

标注流程对簇内多模态文档分两阶段处理，先分模态抽取事件，再统一做簇级共指，每种模态最终输出结构化表示，包含触发词、实体丰富短语与起止位置，文本用字符起止，视频与音频用时间起止，关键在于无论来源是原文、视频还是音频，每个事件都转写为文本短语作为模态无关表示，一旦形成短语，后续共指可在统一文本空间比较触发词、实体、地点与时间上下文，并对 6 种模态配对逐对判定，存疑时判为非共指以保证精度。

下图为 3 路流程与右侧共指消解的汇合，请先看新闻、视频与解说文本、音频 2 分支各自的触发词抽取与实体短语生成，再看右侧图结构如何由黑边转为绿色共指与红色非共指，图中图标区分转写、检索、过滤与核验等不同操作，虚线表示跨模态汇入共指。

[![原论文 Figure 6：Overview of the AutoEventAnnotator pipeline for multimodal event extraction and coreference…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93504989fbc/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93504989fbc/figure-5.png)

*论文图 5：三模态分路抽取统一为短语后再做共指判定的标注流程（原论文 Figure 6）。*

上方新闻支路遵循 ACE 规则抽取候选触发词，再经 NomBank 与 PropBank 与 VerbNet 过滤误报，结合全文抽取全局实体并合成短语，中部视频与解说文本支路先生成稠密描述，再抽取触发词并改写为视觉查询，交由 CG-DETR 检索候选区间，经视觉模型复核剔除不可见事件，结合解说文本补充人名地名等实体并合成短语，重叠度 IoU 大于或等于 0.90 的区间合并，下方音频分两路，语音路由 Whisper 转写获词级时间戳后同样抽取过滤并以最小连续口语片段定界，背景声路由以 10 秒窗交 Qwen2-Audio-7B 描述声音，经环境音过滤与视频片段核验及标签归一化后合并相邻同标签窗，右侧对每对短语比较动作实体地点时间后输出二值标签。

为检验银标签与人工金标的接近程度，下表给出人工密集子集上各模态银标签的保留、删除、新增与改写数量，表头分别为银标签数、删除数、新增数、改写数与金标数，行按文本视频音频与总量划分，阅读时请将删除理解为幻觉剔除，将新增理解为漏检补充。

| Modality | #Silver | #Removed | #Added | #Modified | #Gold |
| --- | --- | --- | --- | --- | --- |
| Text | 538 | 20 | 14 | 29 | 532 |
| Video | 215 | 46 | 11 | 11 | 180 |
| Audio | 185 | 15 | 1 | 18 | 171 |
| Total | 938 | 81 | 26 | 58 | 883 |

总量由 938 个银标签经核验变为 883 个金标签，保留率 91.40%，仅新增 26 个，漏检率 2.90%，分模态看文本由 538 个变为 532 个，保留 96.30%，音频由 185 个变为 171 个，保留 91.90%，视频由 215 个变为 180 个，保留 78.60%，其中删除 46 个多为幻觉，新增 11 个占比 6.10%，改写 58 个，说明视频是误报与漏报的主要来源，文本与语音起点较干净，这也解释为何中间验证在视频与背景声上收益最大。

### 自回归分桶与显式区间预测在时间定位上分岔

微调在同一 Qwen2.5-Omni-7B 骨干上分岔为两种配置，AutoregQwen 采用标准自回归下一词元目标，文本输入全文输出触发词集合与短语并回标词元起止，视频与音频将全长离散为 100 个等宽桶，训练模型预测起止桶序号，共指则输入两短语与规则输出是否共指，SpanQwen 保持文本与共指形式不变，但视频与音频的时间定位改由视觉与音频塔后的区间预测头完成，设计借鉴 UniVTG，将时间回归与语言生成解耦，直接解决自回归模型难以回归精确时间戳的问题。

下图对比两种微调在特征时间化上的差异，请注意左侧视频每格代表 2 秒、右侧音频每格代表 0.64 秒的含义，以及区间预测模块如何独立于解码器输出时间段，图中或字表示每次处理视频或音频其中一路，虚线表示特征送入区间模块的路径，底部拼接表示文本与视觉听觉表示的汇合。

[![原论文 Figure 3：SpanQwen: Qwen-Omni’s pipeline enhanced with a span prediction network (Lin et al., 2023), which…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93504989fbc/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a93504989fbc/figure-3.png)

*论文图 3：显式区间预测将时间定位与语言生成解耦的微调结构（原论文 Figure 3）。*

左侧视频帧以 1 FPS 抽取，经 Qwen Visual Tower 编码后做全局平均池化，使每格对应 2 秒，右侧音频以 16,000 采样率输入，经 Qwen Audio Tower 编码后经四层步长为 2 的一维卷积与平均池化，使每格对应 0.64 秒，两路特征择一送入区间预测模块产生候选事件段，每段与事件规则及解说文本经 Qwen Text Encoder 编码后的表示拼接后交 Qwen Decoder 只生成事件短语，时间完全由区间头承担，事件规则与解说文本提供实体与动作约束，避免解码器同时承担定位与生成。

2 模型均以 QLoRA 在 4 卡 H200 GPU 上微调 1 轮，4 比特量化，LoRA 秩为 8，缩放系数为 16，AutoregQwen 每轮约 8 小时，SpanQwen 约 40 小时，中间验证在上游噪声最大的环节最有效，主文报告视频流程经区间复核与合并后 F1 由 72.03 提升至 80.00，增加 7.97，背景声经环境过滤与视觉核验后由 59.19 提升至 82.35，增加 23.16，精度由 45.20 升至 84.50，文本与语音因上游较干净无需同等过滤，这直接对应人工核验中视频修正最多的分布。

### 端到端共指崩塌为何由抽取缺失而非推理失败驱动

评测在新闻簇级独立按模态进行，文本要求预测触发词区间与金标完全一致，视频与音频要求预测与金标区间的 IoU 超过阈值，阈值集合为 0.30 至 0.60 步长 0.05，共七档取均值，语义一致由 Qwen3-30B 作为裁判比较预测短语与金标短语是否指向同一发生，再按簇统计真正例、误报与漏报算 F1，共指同时报告链路级宏平均 F1 与簇级 CoNLL-F1，后者为 MUC、B3 与 CEAFe 三者平均，设置分为使用真实事件与短语的给定条件与使用模型自抽取的端到端，零样本下所有未微调模型音频 F1 均为 0.00，仅 Gemini 视频达 33.01 与 26.50，文本最高约 45.19。

为理解银标签共指的过度链接偏向，下表对比人工核验前后 6 种模态配对的链接数量变化，表头分别为自动版与人工版数量，行按文本与文本、文本与视频、文本与音频、视频与视频、视频与音频、音频与音频划分，总量行汇总全部配对，阅读时请将数量下降理解为过度链接被剪枝。

| Link Type | Before (Auto) | After (Human) |
| --- | --- | --- |
| Text–Text | 4931 | 2955 |
| Text–Video | 248 | 136 |
| Text–Audio | 558 | 305 |
| Video–Video | 413 | 276 |
| Video–Audio | 532 | 367 |
| Audio–Audio | 595 | 420 |
| Total | 7277 | 4459 |

总量由 7,277 条降至 4,459 条，文本与文本由 4,931 条降至 2,955 条，文本与视频由 248 条降至 136 条，文本与音频由 558 条降至 305 条，视频与视频由 413 条降至 276 条，视频与音频由 532 条降至 367 条，音频与音频由 595 条降至 420 条，大模型逐对比较倾向过度链接，核验大幅剪枝，这与盲标研究中银标签对独立参考共指 F1 仅 62.47 而金标对盲标达 84.11 的结论一致，说明成对判定本身是主要误差源，上游抽取与短语误差合计占比不足 30%。

下表给出共指在真实事件与端到端预测事件两种设定下的宏平均与 CoNLL 得分，重点比较零样本大模型与微调变体及银标签上限，表头分别为人类集与辅助集的宏平均与 CoNLL，前四行属给定真实事件设定，后四行属端到端设定，阅读时请先区分设定再跨行比较，方向均为越高越好。

| Experiment Details | Model | F1 | Human CoNLL F1 | F1 | AI CoNLL F1 |
| --- | --- | --- | --- | --- | --- |
|  | Llama3.3-70B | 61.47 | 53.18 | 59.78 | 50.22 |
|  | GPT-4o | 62.04 | 49.92 | 60.12 | 51.23 |
|  | Gemini2.5-Flash | 61.33 | 51.44 | 59.18 | 48.55 |
|  | Qwen2.5-Omni-7B | 51.07 | 29.88 | 48.28 | 26.73 |
|  | GPT-4o | 12.27 | 15.93 | 12.55 | 16.81 |
|  | Gemini2.5-Flash | 16.41 | 19.55 | 15.18 | 20.42 |
|  | Qwen2.5-Omni-7B | 4.55 | 9.55 | 4.18 | 8.92 |
| (SpanQwen) |  |  |  |  |  |

给定真实事件时各模型共指尚具竞争力，人类集 CoNLL-F1 多在 29.88 至 53.18 之间，端到端则全面坍塌，GPT-4o 由 49.92 降至 15.93，Gemini 由 51.44 降至 19.55，原因是任一模态抽取为零则涉及其全部配对得 0 分，音频抽取为零的模型在文本与音频、视频与音频、音频与音频三组均为 0.00，文本抽取强不能挽回，AutoregQwen 文本 AI 集达 72.46 但视频 AI 集仅 3.17、音频 AI 集仅 3.42，端到端人类集 CoNLL-F1 仅 23.41，SpanQwen 将视频 AI 集提至 32.21、音频 AI 集提至 20.57，相对零样本基线 0.00 是从无到有，相对同骨干自回归基线 3.17 与 3.42 则分别约 10 倍与 6 倍，端到端 AI 集 CoNLL-F1 由 24.88 升至 55.05，人类集达 56.18，银标签上限为 61.77 与 63.11。

### 假设边界与部署代价如何限定结论的适用范围

联合多文档多模态簇仍受计算约束，文本视频音频总体词元量大，流程只能增量处理文档与事件，无法单遍联合推理全局，这可能削弱跨文档上下文整合，未来需研究能整体编码簇的压缩技术，视频实体还依赖编辑提供的解说文本补充人名地名与机构，此类元数据在经编辑整理的新闻视频平台常见，但在野外视频中未必存在，缺失时视觉事件的实体质量可能下降，这也反映当前视觉语言模型难以从画面直接可靠抽取细粒度命名实体。

实验仅限英语来源，标注流程与微调模型均依赖语言，扩展至非英语需多语言大模型与多语言语音识别及跨语言链接，另因数据集源自公开新闻，不能排除部分文章曾出现在被评模型的预训练语料中，训练数据未公开使逐文档污染分析不可行，但需注意接触新闻文本不等于接触本基准的监督信号，触发词边界、实体丰富短语、时间区间、簇成员与共指链接均为新标注，零样本文本表现远低于人工核验与银标签上限，且在视频与音频定位上坍塌，文本熟悉无法帮助时间定位，故将其视为当代基线而非泛化证据。

评测分工同样明确，事件判定需位置与语义同时成立，文本要求触发词区间精确一致，视频与音频要求时间交并比超过阈值，语义则由大模型判断两条实体丰富短语是否指向同一现实事件，视频与音频在 0.30 至 0.60 共 7 档阈值上取平均，以包容边界不确定性，共指同时报告链路级宏平均 F1 与簇级平均值，后者为 MUC、B3 与 CEAFe 三者平均，兼顾链接重叠、提及一致与实体对齐，所有指标均先按簇计算再跨簇平均。

标注流程的分工解释了模态差异的来源，文本与转录语音起点较干净，仅需触发词抽取加词库过滤与实体丰富短语合成，视频则需稠密描述、触发词抽取、查询改写、时段检索、视觉复核、实体合成与交并比 0.9 以上合并，背景音则需 10 秒分窗描述、环境过滤、视觉复核与归一、相邻合并与短语合成，核验越靠后，噪声越大处收益越大，这与视频幻觉移除最多、音频次之、文本最少的校正分布一致。

#### 盲标核验的分工与误差传递

评测可靠性经过专项核验，语义裁判在 100 对抽样中准确率 86.00%，Cohen κ 为 0.72，正确识别 47 个共指，误判 11 个非共指为共指，精度 81.03%，召回 94.00%，F1 为 87.04%，呈过度肯定偏向，Claude Opus 4.7 在辅助集共指上准确率 91.00%，κ 为 0.82，精度 93.60%，召回 88.00%，F1 为 90.70%，呈保守拒判偏向，单簇重核验保留 137 条、剔除 14 条、新增 19 条，盲标研究显示金标对盲标事件 F1 为 96.26，共指 F1 为 84.11，锚定效应较小，但共指盲标仅覆盖一个簇，结论为指示性而非决定性。

盲标研究设置了 3 套标签对照，银标签为自动流程输出，已发布金标为核验修订结果，盲标为从零开始独立标注，事件抽取完成 2 个簇，共指仅完成 1 个簇，因簇内两两配对可达数千量级，穷举标注成本过高，比较分为两组，银标签对盲标衡量流程相对独立参照的质量，发布金标对盲标衡量核验引入的锚定偏差，事件层面银标签对盲标总体 F1 为 85.56，其中视频最弱为 77.02，发布金标对盲标总体 F1 为 96.26，仅 9 个事件为盲标发现而核验遗漏，表明起点差异带来的遗漏较小。

共指层面银标签对盲标召回为 78.77，精度仅为 51.75，总体 F1 为 62.47，呈现过度链接倾向，与银标签 7277 条经核验缩减至 4459 条一致，发布金标对盲标 F1 为 84.11，单簇内上游误差分解显示，事件识别误差影响 182 条分歧链接，占 19.30%，短语误差影响 95 条，占 10.10%，剩余 664 条为两端正确而配对判断错误，占 70.60%，三者合计覆盖 941 条分歧，说明多数分歧来自配对决策本身，而非抽取瑕疵的放大，上游两类误差合计影响 277 条，放大效应存在但为次要因素。

#### 定位解耦与训练执行的取舍

定位解耦是跨模态恢复的关键分工，自回归微调将全时长离散为 100 个等宽区间，直接预测起始区间序号，文本尚可而时间回归困难，区间预测方案保持文本与共指做法不变，将定位交由视觉与音频塔后的区间预测模块承担，解码器仅根据区间表征与文本编码的上下文生成实体丰富短语，使时间定位与词元生成分离，该设计直接回应自回归模型难以回归精确时间戳的已知短板，也是视频与音频端到端共指能否恢复的前提，上游任一模态缺失将使涉及该模态的全部配对类型归零，与共指推理能力无关。

训练执行均在 4 张 H200 上以量化低秩适配完成 1 个轮次，秩为 8，缩放系数为 16，采用 4 比特量化，自回归方案约需 8 小时，区间预测方案约需 40 小时，银标签全量推理约需 500 小时，辅助集共指调用另有约 200 美元接口开销，针对性过滤同样不可或缺，视频分段核验与区间合并合计提升 7.97，背景音环境过滤与视觉复核合计提升 23.16，精度由 45.20 升至 84.50，复现时应以附录超参与耗时为准，不将未验证资源记为可运行。

复现层面，训练与评测规模、超参、耗时与附录细节均已披露，唯代码权重数据可运行状态本次未获可验证证据，不作可直接运行断言，试听页亦未提供，工程选型上若只需文本事件，自回归微调已足够，若需跨模态端到端，必须优先提升视频与音频定位，显式区间头与针对性过滤是当前最高杠杆，银标签可作为有效训练信号，但仍需人工核验控制过度链接。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16,000 Hz，视频抽帧 1 FPS，视频池化后每格 2 秒，音频经四层步长 2 池化后每格 0.64 秒，背景声按 10 秒窗口描述，延迟与 RTF 原文未披露
- **训练与评测数据**：训练用银标签大规模集，约 20,384 个簇，156,518 篇文档，3,610,000 个事件提及，53,240,000 条共指链接，文本 71,051 篇，视频 55,251 段，音频 30,216 段，语种为英语，测试含 5 个人工密集簇与 10 个辅助标注簇
- **算力与训练耗时**：使用 NVIDIA H200 GPU 推理，银标签生成全流程约 500 小时，4 卡 H200 微调 1 轮，AutoregQwen 约 8 小时，SpanQwen 约 40 小时
- **核心超参数与配置**：QLoRA 4 比特量化，LoRA 秩为 8，缩放系数为 16，微调 1 轮，Autoreg 将全长离散为 100 个等宽桶，Span 采用区间预测头，IoU 阈值 0.30 至 0.60 步长 0.05 取均值，IoU 大于或等于 0.90 合并
- **推理速度与部署开销**：延迟吞吐显存与参数量原文未披露，流程对簇内文档增量推理，端到端共指依赖各模态抽取成功率
- **开源产物与协议状态**：原文在摘要给出 <https://github.com/zaber666/m3ec-event-understanding> 仓库地址，本次未收到可验证的公开状态证据，不作代码权重数据可直接运行断言，README 覆盖原文未披露
- **附录与补充材料要点**：附录含规模对比与词库覆盖，簇一致性抽查，新闻源分布，标注流程细节，评测公式，盲标一致性，语义裁判与 Claude Opus 4.7 验证，误差传播与定性案例，标注工具界面

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 8.1/10 | 技术严谨 6.6/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 7.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2502`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2502/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2502.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2502`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次同时支持文本视频音频三模态簇级多文档抽取与六类共指的大规模基准构建。

- 核心优势：触发词覆盖PropBank50.77% NomBank85.98% VerbNet81.41%远超GLEN等先前数据集。

- 核心优势：SpanQwen视频32.21高于同骨干零样本0.00与自回归微调3.17，音频20.57高于零样本0.00与自回归3.42且端到端CoNLL达55.05。

- 主要短板：训练与预训练重叠无法做文档级污染分析且视频实体依赖编辑故事线无故事线时质量下降。

- 主要短板：语义裁判精度81.0%召回94.0%呈过预测偏置且银链接7277降至4459存在过度链接问题。

- 主要短板：盲标仅两簇事件与单簇共指呈指示性而非决定性且未发布原始音视频仅给URL影响精确复现。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
