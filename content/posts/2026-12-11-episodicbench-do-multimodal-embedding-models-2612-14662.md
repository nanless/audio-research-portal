---
title: "EpisodicBench: Do Multimodal Embedding Models Really Understand Videos?"
date: 2026-12-11
draft: false
tags: [文本查询视频检索, 基准设计, 基准测试, 数据集]
categories: [论文速递]
description: "针对字面描述检索无法检验情景理解的问题， EpisodicBench 以 4,127 个长视频与 17,739 条情景查询构建部分相关评测，发现最强模型总体首位命中率仍不足 50% ，而加入音频与分段打分可带来数个百分点的提升，但重排增益伴随更高的联合编码开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14662"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "情景式视频检索：多模态嵌入模型真的理解视频吗"
paper_digest_original_title: "EpisodicBench: Do Multimodal Embedding Models Really Understand Videos?"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14662v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14662v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14662v1.pdf"
paper_digest_primary_task: "文本查询视频检索"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.text-video-retrieval","label":"文本查询视频检索"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对字面描述检索无法检验情景理解的问题， EpisodicBench 以 4,127 个长视频与 17,739 条情景查询构建部分相关评测，发现最强模型总体首位命中率仍不足 50% ，而加入音频与分段打分可带来数个百分点的提升，但重排增益伴随更高的联合编码开销。"
paper_digest_reader_sections: [{"heading":"从看到什么到记住什么：部分相关检索忽视的情景语义","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"开放域长视频语料与两阶段人工核验流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四视角十二子类：情景查询的能力分类与分布","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果：无模型首位命中率过半与结构化理解相对最易","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"采样、音频与查询范式：三组对照揭示的瓶颈与增益","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)","Alibaba Cloud Computing"],"name":"Yu Huang"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)","Alibaba Cloud Computing","The Hong Kong University of Science and Technology"],"name":"Yibo Yan"},{"affiliations":["Alibaba Cloud Computing"],"name":"Jiejian Zhang"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Jiahao Huo"},{"affiliations":["Alibaba Cloud Computing"],"name":"Yi Cao"},{"affiliations":["Alibaba Cloud Computing"],"name":"Mingdong Ou"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Jungang Li"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Hanqian Li"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)","The Hong Kong University of Science and Technology"],"name":"Yonghua Hei"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)"],"name":"Haowen Xiang"},{"affiliations":["The Hong Kong University of Science and Technology (Guangzhou)","The Hong Kong University of Science and Technology"],"name":"Xuming Hu"}]
paper_digest_abstract_sha256: "50695c98730de2a74ce55bf722a9342d9d07ac0530b705227bf6c2a6b4eb14f3"
paper_digest_sidecars: {"citation.bib":{"sha256":"25df0d9efe0783e7e2907f67199ab52f56b77384ad370b31f92b84fce9e052f9","url":"/audio-research-portal/client/papers/2026-12-11/2612-14662/citation.bib"},"citation.json":{"sha256":"f40eb641197915da9102837d4802ea4902efc170bc3ea1c664894815d62512a2","url":"/audio-research-portal/client/papers/2026-12-11/2612-14662/citation.json"},"citation.ris":{"sha256":"032316ed310b40112f27401b78cbe1b961bf5829cf4fb5b73eccb52b06ed4ad7","url":"/audio-research-portal/client/papers/2026-12-11/2612-14662/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a09f846d9e17d5c265b3d61c9e7ff2b48b1ccc8091f54dedcbbd1f1fd19e641d","url":"/audio-research-portal/client/papers/2026-12-11/2612-14662/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8a51c41889cbf0acdf5be7daf17b2c7eb0afaed858a348ab44fde5b8bf3222b8"
paper_digest_api_reader_plan_sha256: "ea3ee73f00e5c0169f0eed2fdd251d49c6aaeee3b961f7b3e00d2188526d08bd"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "63ac244077a39552adf103ce466c988e24a073ec1d1b9d091d1a36fb582de4d2"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b2fd836584a12cb6a10118f1edb103cd979f81ebf31c8f70ee2434ad955666f8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bdfcecfba31c94126bda26189265929f3b900cee584962da7d612c90bfdc73ca"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ba016c8769470026dc855a9324509fdea788595a9826fbd3e7ec34d2732ed549"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 情景式视频检索：多模态嵌入模型真的理解视频吗

> 英文题目：*[EpisodicBench: Do Multimodal Embedding Models Really Understand Videos?](https://arxiv.org/abs/2612.14662v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[文本查询视频检索](/audio-research-portal/papers/?concept=task.text-video-retrieval)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.1/10 | 实验充分 7.9/10 | 清晰度 6.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 5.0/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Yu Huang：The Hong Kong University of Science and Technology (Guangzhou)；Alibaba Cloud Computing
- Yibo Yan：The Hong Kong University of Science and Technology (Guangzhou)；Alibaba Cloud Computing；The Hong Kong University of Science and Technology
- Jiejian Zhang：Alibaba Cloud Computing
- Jiahao Huo：The Hong Kong University of Science and Technology (Guangzhou)
- Yi Cao：Alibaba Cloud Computing
- Mingdong Ou：Alibaba Cloud Computing
- Jungang Li：The Hong Kong University of Science and Technology (Guangzhou)
- Hanqian Li：The Hong Kong University of Science and Technology (Guangzhou)
- Yonghua Hei：The Hong Kong University of Science and Technology (Guangzhou)；The Hong Kong University of Science and Technology
- Haowen Xiang：The Hong Kong University of Science and Technology (Guangzhou)
- Xuming Hu：The Hong Kong University of Science and Technology (Guangzhou)；The Hong Kong University of Science and Technology

## 📌 核心摘要

**问题与瓶颈：** 以往文本到视频检索多在修剪好的短片段上检验文字描述与画面的字面对应，典型基准如 MSR-VTT 与 VATEX 即属此类。部分相关视频检索（Partially Relevant Video Retrieval，PRVR）放宽为只要未剪辑长视频中含有相关片段即算相关，但 TVR 与 ActivityNet Captions 等沿用的查询仍是可见动作的局部描述，考查的是浅层视觉对齐。真实回忆往往是抽象情节，如意图、因果与结论，而非逐帧旁白。以多模态大语言模型为底座的嵌入模型已成为检索系统主流，其表征是否保留这类情节语义尚不清楚。本基准面向平均时长 441.6 秒的未剪辑视频，要求对完整视频排序，输入为情节级查询，输出为包含对应情节的视频。

**核心思路与方法架构：** 与最接近的描述级部分相关基准相比，增量在于把查询从字面描述换成人类回忆视角的情节查询，并配套四视角十二细类的能力分类，模型与评测流程其余保持可比。一条样本先按时间切块，若有字幕则将字幕块与视频段对齐后送入 Qwen3-VL-235B-A22B-Instruct 生成块级多模态描述，若无字幕则用 Qwen3.5-Omni 从音频轨生成替代文本，再按时间戳合并为全片时序描述。DeepSeek-V4-Pro 在此基础上提炼候选情节查询并附支撑时间戳，Gemini-3.1-Pro-Preview 自动剔除无支撑、冗余、过泛或近似复述描述的查询，最后由人工核验修正与精简。最终得到 4127 个视频与 17739 个查询，评测统一按 1 FPS 采样至多 64 帧、单帧上限 256×28×28 像素且总量上限 8192×28×28 像素编码后计算查询与视频相似度。

**关键实验与核心代价：** 在 4127 个候选视频的全库评测中，Qwen3-VL-Embedding-8B 的 R@1 为 48.94% 与 R@5 为 77.14%，高于 omni-embed-nemotron-3B 无音频时的 44.84% 与 70.29%，但无音频时所有模型 R@1 均低于 50%。同一最强模型在结构化理解上的 R@1 为 52.98%，高于话语理解上的 46.10%，十二细类中定量关系最易而对话交互最难，呈现一致的方向性差距。加入音频后 omni-embed-nemotron-3B 的 R@1 达到 51.36%，原文报告较无音频提升 6.52 个百分点并超过无音频最强纯视觉模型，同时 R@5 达到 76.22%。在 1000 个查询子集上，Qwen3-VL-Embedding-2B 的情节查询 R@1 为 42.7%，低于同情节完整描述的 53.7% 与等长精简描述的 50.8%，说明差距不只来自长度。代价方面，16 帧增至 64 帧时原文报告 8 个模型中有 7 个同时提升 R@1 与 R@5，之后多趋于平稳，而 GVE-3B 在 32 帧后回落，查询无关的 Swift 采样原文报告至多带来 0.82 个百分点的 R@1 变化，重排序虽能将首阶段 47.8% 的 R@1 提升至 8B 重排器的 64.2% 但需逐视频联合编码查询与候选，开销明显增大。本工作为检索评测，报告的均为 R@1、R@5、R@10 与 MRR 等排序指标。

**适用边界与深读导览：** 结论成立于开放域未剪辑视频的全视频检索与情节级查询之下，依赖两阶段自动生成加人工精修的标注，对极长视频切分与极短视频拼接做了时长归一，音频描述仅在无字幕时作为替代文本参与构建。未覆盖需要精确定位起止时刻的时刻检索、实时流式检索与部署成本约束，以及除三款全模态嵌入模型外更广泛的音频融合方式。建议对照音频案例与描述对照案例细读，即话语与因果类为何持续偏低而音频与分段打分能部分补救，这指向超越可见变化的语义建模缺口。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/hardenyu21/EpisodicBench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/Vectora/EpisodicBench> — 链接不可用（HTTP 401）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从看到什么到记住什么：部分相关检索忽视的情景语义

早期文本到视频检索多在修剪好的短片上做字面对齐， MSR-VTT 与 VATEX 是代表，模型学会把可见物体与动作和描述对应起来。部分相关视频检索放宽了这一假设，只要未修剪长视频中包含与查询相关的片段，就判定整部视频相关，检索目标仍是完整视频。这一设定更接近真实应用，但已有部分相关数据集的查询大多继承自密集描述与时刻定位标注，仍在考查看见了什么。

TVR 、 CharadesSTA 、 ActivityNet Captions 与 QVHighlights 等数据集提供了大量定位级描述，查询多为对可见内容的复述。这类查询能检验细粒度图文对齐，却难以回答模型是否理解因果、意图与跨时刻联系。前者罗列每个时刻谁做了什么，后者追问整段情节让人记住的含义，下图用同一卡通片段直观对比两种查询范式。

[![原论文 Figure 1：Comparison of the setting between EpisodicBench and existing PRVR benchmarks.](https://arxiv.org/html/2612.14662v1/intro.png)](https://arxiv.org/html/2612.14662v1/intro.png)

*论文图 1：同一卡通片段的字面复述查询与情景记忆查询对比（原论文 Figure 1）。*

示意顶部是一段未修剪动画的连续胶片，4 个编号帧分别对应汤姆与杰瑞的对视、躲藏与追逐，背景包含蓝色垫子与白色布帘等可描述元素。中间 4 条已有范式查询各带时间区间，逐段复述谁站在何处与谁跑向何方，甚至可拼接成全片描述。底部情景查询把 4 个时刻压缩为一句话，点出识破伪装后不再害怕的反转含义，强调理解超越看见的部分。

由此引出核心问题，多模态嵌入模型究竟是真正理解视频，还是只会匹配字面描述。为此作者构建 EpisodicBench ，包含 4,127 个视频与 17,739 条人工精修的情景查询，平均时长 441.6 秒，并从语义推理、时序理解、话语理解与结构化理解 4 个视角划分 12 种细粒度能力。下文将沿流水线、评测与代价展开，说明查询如何产生与模型差距何在。

### 开放域长视频语料与两阶段人工核验流水线

视频语料主要取自六个公开视频理解与定位数据集，包括 VideoMME 、 VideoMME-V2 、 Video-Holmes 、 VideoMathQA 、 MomentSeeker 与 QVHighlights ，覆盖短片、影视、体育、生活记录、卡通与教学等开放域，兼顾短视频与长视频及推理导向内容。为适应检索评测，超过 30 分钟的极长视频被切分为独立条目，短于 20 秒的极短视频则拼接为中等时长条目，最终形成时长分布广泛的未修剪集合。

下表系统对比 TVR 、 CharadesSTA 、 ActivityNet Captions 、 QVHighlights 、 MultiVENT 系列与 EpisodicBench 在标注方式、是否部分相关、是否情景导向、平均时长、视频数、查询数与领域上的差异，有助于定位新基准相对已有工作的增量价值，其中时长与情景导向最能体现从字面匹配到情景记忆的转向。

| Benchmark | Label | Partially Relevant? | Episodic Oriented? | Video Avg. Dur. (s) | #Videos | #Queries | Domain |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TVR (Lei et al. 2020) | Auto | ✓ | × | 76.2 | 1,090 | 5,450 | TV show |
| CharadesSTA (Gao et al. 2017) | Human | ✓ | × | 30.6 | 1,334 | 3,720 | Activity |
| ActivityNet Captions (Krishna et al. 2017) | Human | ✓ | × | 117.6 | 4,885 | 17,031 | Action |
| QVHighlights (Lei, Berg, and Bansal 2021) | Human | ✓ | × | 150 | 476 | 1,542 | Vlog/News |
| MultiVENT 1.0 (Sanders et al. 2023) | Human | × | × | 83 | 2,400 | 2,400 | Open |
| MultiVENT 2.0 (Kriz et al. 2024) | Human | × | × | 145 | 218,000 | 3,900 | Open |
| EpisodicBench (ours) | Auto + Human | ✓ | ✓ | 441.6 | 4,127 | 17,739 | Open |

表中可见已有部分相关数据集平均时长多在 30.6 秒至 150 秒之间，查询源自人工或自动描述，均非情景导向，领域多为剧集或活动。EpisodicBench 以 441.6 秒的平均时长、 4,127 个视频与 17,739 条查询实现更长的未修剪覆盖，且是唯一标注为情景导向的部分相关基准，标注方式为自动加人工。下图展示其两阶段构建流水线，说明字幕与音频如何互补生成密集描述。

[![原论文 Figure 2：Construction pipeline of EpisodicBench.](https://arxiv.org/html/2612.14662v1/pipeline.png)](https://arxiv.org/html/2612.14662v1/pipeline.png)

*论文图 2：两阶段流水线：多模态描述生成与情景查询生成及人工核验（原论文 Figure 2）。*

左侧为多模态描述生成，把视频切块后将字幕块与对应片段对齐送入 Qwen3-VL-235B-A22B-Instruct ，无字幕时则用 Qwen3.5-Omni 从音轨补充音频描述，再按时间戳合并为全片结构化描述，保留视觉与语言上下文。右侧为情景查询生成，先由 DeepSeek-V4-Pro 从合并描述中提炼可记住的语义片段并附时间证据，再经 Gemini-3.1-Pro-Preview 剔除无支撑、冗余与复述式候选，最后由人工校正冗长与视觉复述，形成带定位的最终查询。

### 四视角十二子类：情景查询的能力分类与分布

分类体系从模型视角定义，考察嵌入表示为检回整部未修剪视频必须编码的主导理解形式，而非查询的字面长度。体系含 4 个 1 级视角与 12 个 2 级能力，查询分布主要源自视频内容本身，而非构建流程的人为偏置。每个情景查询可对应单个或多个时刻，关键在于语义焦点而非时间跨度，证据区间要求尽量短而语义完整。

语义推理考察因果推理、过程推理与上下文推断，时序理解考察事件组合、事件动态与状态变迁，结构化理解考察空间符号关系、数量关系与比较分类，话语理解考察对话互动、观点论证与解释结论。其中话语类并非有声音即算，必须依赖对所传达内容的理解，时序类难点在于连接不同时刻而非识别孤立动作，结构化类需处理图示与数值关系。

下图给出十二子类的查询数量与占比，可直观看到哪些情景类型在开放域视频中最常见，哪些相对稀少，为理解后续难易差异提供背景。事件组合与因果推理占比较高，对话互动等话语类占比较低，这种不均衡源自内容本身，也与教学、影视与生活记录的混合来源有关。

[![原论文 Figure 8：Subcategory distribution of EpisodicBench](https://arxiv.org/html/2612.14662v1/query_subcategory_distribution.svg)](https://arxiv.org/html/2612.14662v1/query_subcategory_distribution.svg)

*论文图 8：十二子类查询数量与占比分布（原论文 Figure 8）。*

图中事件组合达 4,100 条，占 23.1% ，为最大子类，其次为因果推理 3,229 条与过程推理 2,440 条，上下文推断为 2,000 条。对话互动仅 368 条，占 2.1% ，为最小子类，解释结论 713 条，观点论证 1,112 条，空间符号关系 549 条，数量关系 579 条，比较分类 933 条。这一分布说明开放域视频天然包含更多跨时刻事件整合，而依赖对话含义的情景相对稀缺，也预示了后续检索难度的分化。

### 主结果：无模型首位命中率过半与结构化理解相对最易

评测覆盖 VLM2Vec-V2 、 Unite 、 GVE 、 Ops-MM-Embedding 与 Qwen3-VL-Embedding 等多模态嵌入模型，以及 LCO-Embedding-Omni 与 omni-embed-nemotron-3B 等全模态嵌入模型，包含 2B 至 8B 多种规模。所有模型统一按 1 帧每秒采样且至多 64 帧，单帧上限为 256 × 28 × 28 像素，总量上限为 8,192 × 28 × 28 ，主表在无音频条件下比较。指标为首位与前五命中率，越高越好，实验在 Nvidia H20 上完成，附录另报前十命中率与平均倒数排名。

下表按语义推理、时序理解、话语理解与结构化理解四列给出各模型的首位与前五命中率及总体成绩，是判断情景检索整体难度与类别差异的核心证据。维度列给出嵌入向量长度，数值越高表示在 4,127 个候选视频中命中目标的能力越强，方向均为越高越好。

| Model | Dim. | SR R@1 | SR R@5 | TU R@1 | TU R@5 | DU R@1 | DU R@5 | SU R@1 | SU R@5 | All R@1 | All R@5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MLLM-based Embedding Models |  |  |  |  |  |  |  |  |  |  |  |
| Ops-MM-embedding-v1-2B | 1536 | 35.87 | 63.91 | 36.12 | 63.81 | 33.70 | 57.91 | 40.47 | 68.46 | 36.22 | 63.66 |
| Unite-Instruct-Qwen2-VL-2B | 1536 | 29.46 | 56.98 | 28.63 | 55.36 | 28.73 | 54.67 | 32.95 | 60.55 | 29.50 | 56.58 |
| GVE-3B | 2048 | 13.60 | 33.13 | 15.06 | 33.65 | 12.22 | 26.99 | 16.35 | 36.78 | 14.23 | 32.97 |
| Qwen3-VL-Embedding-2B | 2048 | 46.19 | 74.34 | 42.85 | 70.75 | 41.54 | 68.45 | 50.46 | 76.37 | 45.01 | 72.67 |
| VLM2Vec-V2-2B | 1536 | 31.28 | 58.21 | 29.83 | 54.80 | 28.41 | 53.17 | 33.96 | 62.98 | 30.76 | 57.02 |
| Ops-MM-embedding-v1-7B | 3584 | 43.83 | 72.67 | 42.83 | 70.25 | 43.05 | 70.59 | 48.67 | 75.93 | 43.97 | 72.00 |
| Unite-Instruct-Qwen2-VL-7B | 3584 | 38.87 | 69.63 | 38.36 | 66.56 | 39.12 | 67.90 | 42.46 | 70.55 | 39.15 | 68.52 |
| GVE-7B | 3584 | 17.38 | 38.62 | 16.16 | 36.33 | 17.51 | 36.30 | 21.15 | 43.23 | 17.44 | 38.12 |
| Qwen3-VL-Embedding-8B | 4096 | 50.10 | 78.51 | 47.04 | 75.31 | 46.10 | 73.55 | 52.98 | 80.98 | 48.94 | 77.14 |
| OmniLLM-based Embedding Models (without audio) |  |  |  |  |  |  |  |  |  |  |  |
| LCO-Embedding-Omni-3B-2605 | 2048 | 33.13 | 57.75 | 29.02 | 52.75 | 32.28 | 58.14 | 39.64 | 65.45 | 32.44 | 57.06 |
| omni-embed-nemotron-3B | 2048 | 44.92 | 71.26 | 42.62 | 68.48 | 43.68 | 66.62 | 52.06 | 75.69 | 44.84 | 70.29 |
| LCO-Embedding-Omni-7B | 3584 | 35.47 | 60.65 | 32.07 | 56.55 | 34.29 | 58.64 | 40.13 | 65.65 | 34.75 | 59.64 |

表中 Qwen3-VL-Embedding-8B 以总体 48.94% 首位命中率与 77.14% 前五命中率居首，并在 4 个视角均领先，维度为 4,096 。全模态模型中 omni-embed-nemotron-3B 在无音频时总体达 44.84% 与 70.29% ，为该组最强。所有模型总体首位命中率均未超过 50% ，其中 GVE-3B 仅 14.23% 与 32.97% ，表现最弱。同系列内增大规模均有提升，但跨系列并非越大越强， 2B 量级的 Qwen3-VL-Embedding-2B 已超过全部 7B 模型。

难度上所有模型均在结构化理解上首位与前五命中率最高，以 Qwen3-VL-Embedding-8B 为例，结构化理解达 52.98% ，高于语义推理的 50.10% 、时序理解的 47.04% 与话语理解的 46.10% 。原文完整 Table 6 至 Table 9 （本精简表未列出）进一步显示，数量关系为各模型最易子类，对话互动则为最难，附录前十命中率与平均倒数排名延续同一排序。评测未报告方差与置信区间，也未做人工听测，结论仅在自动召回指标下成立。

### 采样、音频与查询范式：三组对照揭示的瓶颈与增益

#### 时间采样与分段策略

三个对照问题分别考察采样切分、音频与查询范式，子集评测固定 4,127 个候选以保证可比。原文报告将均匀采样从 16 帧增至 64 帧时八个模型中七个均有提升且主要增益集中于此区间，之后多趋于平坦， GVE-3B 在 32 帧后反而下降，而 Qwen3-VL-Embedding-8B 在 128 帧时仍升至 51.61% 首位命中率与 79.27% 前五命中率。原文完整 Table 3 （本精简表未列出）显示 Swift 采样至多提升 0.82 个百分点，前五波动不足 0.5 个百分点。另在 1,000 条子集上四切分取最大片段相似度均优于整视频编码，而仅用标注区间反而可能丢失周围上下文。

#### 音频增益、描述对照与重排代价

音频对照在三个全模态嵌入模型上比较不加入与加入音轨时的首位与前五命中率，下图用并列柱状给出绝对增益，有助于判断语音、对话与音效是否为采样帧之外的互补线索。三组柱状分别对应 LCO-Embedding-Omni-3B 、 omni-embed-nemotron-3B 与 LCO-Embedding-Omni-7B ，紫绿两色区分无音频与有音频条件，纵轴为命中率。

[![原论文 Figure 7：Impact of the audio modality on retrieval performance of OmniLLM-based embedding models.](https://arxiv.org/html/2612.14662v1/audio_input_retrieval_comparison.svg)](https://arxiv.org/html/2612.14662v1/audio_input_retrieval_comparison.svg)

*论文图 7：加入音频后三个全模态模型命中率的绝对提升（原论文 Figure 7）。*

图中加入音频后， LCO-Embedding-Omni-3B 首位命中率提升 3.12 个百分点，前五提升 3.09 个百分点， LCO-Embedding-Omni-7B 分别提升 4.98 与 5.36 个百分点， omni-embed-nemotron-3B 分别提升 6.52 与 5.92 个百分点并达到 51.36% 与 76.22% ，超过此前无音频时的最高纪录。提升说明语音、反应与音效提供了采样帧缺失的情景线索，且增幅随规模与融合质量增大。下表在同一 1,000 条子集上比较情景查询、完整描述与等长精简描述，三类平均词数分别为 19.3 、 35.5 与 20.9 。

| Model | Episodic (19.3 words) R@1 | Episodic (19.3 words) R@5 | Full caption (35.5 words) R@1 | Full caption (35.5 words) R@5 | Short caption (20.9 words) R@1 | Short caption (20.9 words) R@5 |
| --- | --- | --- | --- | --- | --- | --- |
| GVE-3B | 12.6 | 28.9 | 22.6 | 40.0 | 18.8 | 36.0 |
| GVE-7B | 17.1 | 33.1 | 26.1 | 42.6 | 22.5 | 38.9 |
| VLM2Vec-V2-2B | 30.6 | 51.7 | 36.9 | 56.5 | 31.2 | 52.4 |
| Ops-MM-embedding-v1-2B | 35.4 | 58.7 | 44.4 | 67.1 | 40.8 | 63.2 |
| Ops-MM-embedding-v1-7B | 44.9 | 69.8 | 50.4 | 71.9 | 46.0 | 68.5 |
| Unite-Instruct-Qwen2-VL-2B | 28.9 | 50.9 | 37.2 | 58.2 | 32.3 | 52.7 |
| Unite-Instruct-Qwen2-VL-7B | 38.0 | 63.6 | 39.2 | 63.2 | 34.3 | 59.3 |
| Qwen3-VL-Embedding-2B | 42.7 | 68.4 | 53.7 | 76.6 | 50.8 | 73.5 |
| Qwen3-VL-Embedding-8B | 49.9 | 73.6 | 56.2 | 77.3 | 52.4 | 75.1 |

表中完整描述在九个模型上均提升首位命中率，在八个模型上提升前五命中率，仅 Unite-7B 前五从 63.6% 微降至 63.2% 。精简到相近长度的短描述仍在七个模型上双项提升，说明显式视觉描述的优势不止来自长度。以 Qwen3-VL-Embedding-2B 为例，首位命中率从 42.7% 升至短描述的 50.8% 与完整描述的 53.7% 。同系列增大规模可缩小差距， Unite-7B 甚至在前五上情景查询达 63.6% ，超过完整描述的 63.2% 与短描述的 59.3% ，但最强模型仍落后于两类描述。下表进一步给出对首阶段前 20 名重排的效果，以评估交叉编码器的增益与开销。

| Reranker | R@1 | R@5 | R@10 | MRR↑ |
| --- | --- | --- | --- | --- |
| None (first stage) | 47.8 | 71.1 | 79.0 | 0.5869 |
| Qwen3-VL-Reranker-2B | 56.2 | 77.9 | 84.3 | 0.6572 |
| Qwen3-VL-Reranker-8B | 64.2 | 82.9 | 85.6 | 0.7194 |

在 1,000 条子集上重排由 Qwen3-VL-Embedding-8B 先从 4,127 个候选中检回前 20 个视频，再分别用 2B 与 8B 重排模型以至多 32 帧联合处理查询与每个候选。首位命中率从首阶段的 47.8% 升至 56.2% 与 64.2% ，前五从 71.1% 升至 77.9% 与 82.9% ，前十从 79.0% 升至 84.3% 与 85.6% ，平均倒数排名从 0.5869 升至 0.6572 与 0.7194 。增益随重排规模增大，但原文指出联合编码带来显著更高的推理开销，需在精度与成本之间权衡。

### 假设边界、复现核对与工程选型建议

本基准沿用部分相关视频检索设定，只要视频包含与查询相关的片段即判为相关，检索目标为完整未修剪视频。查询可以对应单个时刻，也可以跨越多个时刻，其身份由语义焦点界定，而不由时间跨度决定。证据区间要求尽量短而完整，避免把不相关前后文收入区间，也避免把同一语义片段拆散。分类体系从模型视角划分主导理解形式，包括语义推理、时间理解、话语理解与结构化理解四大类，下分 12 个细类，分布差异主要源自视频内容本身，而非标注偏好。该设定更贴近真实应用中视频未经修剪且仅局部相关的情形，区别于要求整体对齐的修剪片段检索。

#### 多模态描述生成的分工与时长处理

构建分为描述生成与情景查询生成两个阶段。给定未修剪视频，先按时间切分为若干片段，若存在字幕，则把字幕片段与对应视频段对齐后送入 Qwen3-VL-235B-A22B-Instruct 生成片段描述。若无字幕，则抽取音轨并用 Qwen3.5-Omni 生成音频衍生描述作为补充文字来源。全部片段描述再按时间戳合并，形成具有时间结构的整视频描述，既保留视觉信息，也保留语言或听觉上下文。字幕与视频段对齐后共同送入模型，避免仅依赖画面而丢失对话与讲解信息。对于时长超过 30 分钟的极长视频，按段切分为多个独立视频，对于短于 20 秒的极短视频，则拼接为中等时长视频，以稳定检索候选分布。

在合并后的时间结构描述之上，用 DeepSeek-V4-Pro 生成候选情景查询，指示其发现有意义的片段，而非穷举可见内容。每个查询附带支撑时间戳与来源描述编号，便于回查。随后用 Gemini-3.1-Pro-Preview 担任自动检查，剔除缺乏支撑、重复冗余、过于宽泛或近似复述描述的查询。最后由人工核验精修，修正不准确表述，删除低质量查询，并改写冗长或停留于视觉复述的写法。人工环节重点使查询更贴近观众事后回忆时的自然提问方式。经过两阶段自动生成与人工核验，基准共包含 4,127 个视频与 17,739 条人工精修查询，视频平均时长为 441.6 秒，覆盖短片、生活记录、体育、影视、动画与教学等多种领域。

四类能力各有侧重。时间理解考察跨时刻信息整合，包含事件组合、事件动态与状态转变，难点在于连接不同时刻的观察，而非识别孤立动作。语义推理考察可见内容之下的含义，包括因果推理、过程推理与上下文推断，需从更广证据推断原因、目标、机制与意图。结构化理解考察对组织化视觉或概念信息的解读，包括空间与符号关系、数量关系，以及比较与分类。话语理解考察经由对话、解释、论证与互动传递的含义，包括对话互动、观点论证与解释结论，是否有音频并不决定归属，关键是查询是否主要依赖对表达内容的理解。该划分强调模型为检回完整视频必须编码的主导理解形式，而非查询的时间长短。

#### 评测执行、对照分析与局限

评测时对全部模型采用统一视频输入设置，每秒取 1 帧，至多 64 帧，每帧最大像素为 256 乘 28 乘 28，总量上限为 8,192 乘 28 乘 28，其中 Qwen3-VL-Embedding 系列补丁边长设为 32。嵌入模型以冻结方式编码查询与视频并按相似度打分，未针对情景查询做专门微调。该预算对全部被测模型保持一致，以保证类别间比较条件相同。指标采用召回率与平均倒数排名，附录另给出 R@10 与平均倒数排名的完整对照。全部实验在 Nvidia H20 上运行，附录还列出采样、切分、描述生成与重排的实现细节与提示词，便于按相同预算复现。

规模效应呈现两层规律。同一系列内更大规模模型在四类能力上均有提升，跨系列比较中规模并非唯一决定因素，Qwen3-VL-Embedding-2B 与 omni-embed-nemotron-3B 的整体首位召回均超过部分 7B 模型。其中 Qwen3-VL-Embedding-8B 整体 R@1 为 48.94%，R@5 为 77.14%，为全部模型中最高，且无任何模型整体 R@1 超过 50%。即使最强模型在结构化理解上首位召回达到 52.98%，在话语理解上仍仅为 46.10%，类别差距始终存在，说明融合质量与训练适配同样关键。

三组对照分析各有明确执行过程。时间采样上从 16 帧增至 128 帧，多数模型在 16 帧至 64 帧区间提升明显，超过 64 帧后增益收窄或趋平。与均匀采样相比，按视觉预测误差挑选帧的采样方式仅带来微弱提升，R@1 至多提升 0.82 个百分点，说明语义相关并不总与视觉变化一致。分段对照把均匀采样帧按相邻关系分为 4 个连续段，各段独立编码并取查询与任一段的最大相似度作为视频得分，在 1,000 条查询子集上优于整视频编码，说明分段有助于检回仅短暂匹配的视频。

音频对照在全模态嵌入模型上一致提升检索效果，其中 omni-embed-nemotron-3B 加入音频后整体 R@1 达到 51.36%，超过未用音频的最强纯视觉模型，表明解说、对话与声音事件补充了采样帧遗漏的片段线索。查询范式对照在同一 1,000 条子集上比较情景查询、完整描述与精简描述，情景查询平均 19.3 词，完整描述平均 35.5 词，精简描述平均 20.9 词。完整描述在 9 个模型上均提升首位召回，精简描述在 7 个模型上同时提升首位召回与前五召回，说明显式视觉描述的优势并非仅来自长度，更大规模模型虽能缩小差距，但仍未完全消除情景理解与描述匹配之间的落差。

重排对照在 1,000 条情景查询上先用 Qwen3-VL-Embedding-8B 检回前 20 个视频，再分别用 2B 与 8B 交叉编码器重排，每视频至多取 32 帧。两次重排均使目标视频平均排名前移，8B 重排增益更大，但因需联合处理查询与每个候选视频，开销明显增加。真值区间采样把目标视频输入限制在标注区间内均匀取帧，其余候选仍用整视频编码，该设置可能丢弃周边上下文，因而未必总能带来增益，印证了情景理解对前后关联的依赖。

失效分布呈现稳定规律。全部模型在结构化理解上相对最好，在话语理解中的对话互动上相对最弱，数量关系在全部模型上最高，对话互动在全部模型上最低，且在前十结果与平均倒数排名上依然垫底。主题匹配会造成误检，网球投票案例中情景查询问及投票结果，首位误检为共享网球主题的卡通比赛，而描述式查询均能首位命中。

旅行者中转点餐案例中情景查询追问点沙拉的原因，目标排名为 47 位，而两种描述式查询同样首位命中。基准尚未验证流式部署与实时延迟，原文未披露相对实时因子、首词元时延与显存占用，仅给出采样帧数与像素预算。评测未报告方差、置信区间与人工听测，结论限于自动召回指标，不宜直接外推为通用理解能力的强弱排序。

复现需按论文列出的六个来源数据集重建语料分布，包括 VideoMME、VideoMME-V2、Video-Holmes、VideoMathQA、MomentSeeker 与 QVHighlights，再按超过 30 分钟切分、短于 20 秒拼接的规则处理时长，复现字幕对齐、描述生成、音频补充、查询生成、自动检查与人工精修两阶段。论文给出代码仓库与数据集链接，权重沿用各被测公开模型自带参数，能否直接运行需按仓库说明自行核对。选型上若追求情景级检回，优先考虑 Qwen3-VL-Embedding-8B 或搭配音频的 omni-embed-nemotron-3B，音频对解说与对话类情景互补明显。对短暂片段宜采用分段独立编码取最大相似度，采样超过 64 帧后多数模型增益收窄，按视觉变化选帧优势有限。若用交叉编码器对前 20 名重排，精度提升显著但开销更高，宜在候选规模与延迟预算内权衡，不可将描述级匹配的成绩直接外推为情景理解能力。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测统一按 1 帧每秒采样且至多 64 帧，单帧上限 256 × 28 × 28 像素，总量上限 8,192 × 28 × 28 ， Qwen3-VL-Embedding 系列补丁尺寸为 32 ，重排阶段至多 32 帧，原文未披露采样率与码率等音频信号参数。
- **训练与评测数据**：无模型训练阶段，全部模型以冻结方式直接评测，基准含 4,127 个视频与 17,739 条情景查询，语料取自 VideoMME 、 VideoMME-V2 、 Video-Holmes 、 VideoMathQA 、 MomentSeeker 与 QVHighlights ，平均时长 441.6 秒。
- **算力与训练耗时**：原文仅披露全部评测在 Nvidia H20 上完成，描述生成与查询生成所用计算资源与耗时等原文未披露。
- **核心超参数与配置**：无训练优化器与学习率，评测超参为 1 帧每秒与至多 64 帧及像素上限，四切分取 \(N=4\) ， Swift 在均匀间隔内至多细分 4 段并用三阶泰勒外推选帧，重排取前 20 名。
- **推理速度与部署开销**：原文未披露相对实时因子、首 token 时延、吞吐与显存占用，仅给出帧数与像素预算，重排需联合编码查询与每个候选，原文指出开销显著更高。
- **开源产物与协议状态**：论文正文列出代码仓库与数据集链接，附录给出提示词与实现细节，权重沿用各被测公开模型自带参数，系统能否直接运行需按仓库说明自行核对。
- **附录与补充材料要点**：附录给出前十命中率与平均倒数排名、十二子类细分结果、采样切分与描述生成的实现细节、重排设置、完整提示词与四个案例分析，说明音频互补与描述对照的失效模式。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.14662v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以 4127 视频与 17739 人工精修查询及 441.6 秒平均时长超越表 1 所列 TVR 等部分相关基准的规模与时长。

- 核心优势：Qwen3-VL-Embedding-8B 以 48.94%R@1 领先全库但在解释结论与定量关系 R@1 两列由无音频 omni 模型领先，未全面最优。

- 核心优势：同库音频对照中 omni-embed-nemotron-3B 提升 6.52 个百分点至 51.36%R@1 并配套等长描述与分段打分对照。

- 主要短板：GitHub 虽 HTTP200 但未检出代码权重数据文件且许可证未声明，HF 数据集探测 401 不可用。

- 主要短板：构建依赖 Qwen 系列与 DeepSeek 及 Gemini 描述判断可能引入模型偏置而未量化，且视频源复用六个现有基准。

- 主要短板：部分关键分段与查询范式及重排序对照仅用 1000 查询子集，且音频分析仅覆盖 3 款全模态模型。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
