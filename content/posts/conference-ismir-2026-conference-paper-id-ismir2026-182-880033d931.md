---
title: "MIDI-LLM: Improving Text-to-MIDI Music Generation via Adapting Large Language Models"
date: 2026-12-15
draft: false
description: "针对符号音乐缺少自由文本控制与定制架构难复用加速生态的问题，MIDI-LLM 以词表扩张加两阶段训练复用大语言模型生态，在 896 个交集上以 FAD 0.818 到 0.173 与 CLAP 0.187 到 0.221 超过 Text2midi 并快 7 至 13 倍，在 4,002 次真实请求中从零生成接受率达 13.0%，代价是更大参数、填充刚性与神经代理评估的局限。"
tags: ["SFT", "迁移学习", "大语言模型", "符号音乐生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "把大语言模型改成 MIDI 乐手：词表扩张、两阶段训练与真实共创验证"
paper_digest_original_title: "MIDI-LLM: Improving Text-to-MIDI Music Generation via Adapting Large Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-182"
paper_digest_workbench_source_sha256: "277f78b7a12342902ea0abe8afc7639da5fb5d3c7c73e28323c341bc41884d4a"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_182.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1oJk5KAd_NyM_72CnQK-w7H0oEElv_OvF&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "符号音乐生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对符号音乐缺少自由文本控制与定制架构难复用加速生态的问题，MIDI-LLM 以词表扩张加两阶段训练复用大语言模型生态，在 896 个交集上以 FAD 0.818 到 0.173 与 CLAP 0.187 到 0.221 超过 Text2midi 并快 7 至 13 倍，在 4,002 次真实请求中从零生成接受率达 13.0%，代价是更大参数、填充刚性与神经代理评估的局限。"
paper_digest_reader_sections: [{"heading":"可编辑性与自由文本控制难以兼得：音频波形与符号序列的分岔","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"词表扩张与两阶段训练：从 Llama 3.2 到多轨 MIDI 基础模型","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三词元音符与前瞻交织：在填充任务中组织左右文","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"多轨文本到 MIDI 与真实共创：在 896 个交集与 4,002 次请求中验证","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"文本预训练、单模态延续与配对监督的协同及无分类器引导强度","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提：从受控评测到长期共创","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shih-Lun Wu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Dave Carlton"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ryan Miyakawa"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yoon Kim"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chris Donahue"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Cheng-Zhi Anna Huang"}]
paper_digest_abstract_sha256: "8879ef3a6e1f8605eabfeb7d725fdc348cec25b4cd14bc29d6f1d787d5c117cb"
paper_digest_sidecars: {"citation.bib":{"sha256":"371b73631a3db08487817f15b7091d19bf8b63e4e18a8cd42ad921b5305fc30e","url":"/audio-research-portal/client/papers/2026-12-15/conference-880033d931419f871f85984a/citation.bib"},"citation.json":{"sha256":"2f5423c201b7a62386b36cf5fdfe80491bb046d68472cd5ea48bea5da6645b62","url":"/audio-research-portal/client/papers/2026-12-15/conference-880033d931419f871f85984a/citation.json"},"citation.ris":{"sha256":"5e09eae5cc04637ef42b6918e00392a559f4f4e393bc8417ae9d5ff9018bf7b2","url":"/audio-research-portal/client/papers/2026-12-15/conference-880033d931419f871f85984a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"335843587142960b5ae2bd1126eb011a835b0f0553d9cf5fe1f11d7ece11af17","url":"/audio-research-portal/client/papers/2026-12-15/conference-880033d931419f871f85984a/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-182"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_182.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1oJk5KAd_NyM_72CnQK-w7H0oEElv_OvF&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9767ced213ff83a0ed7e95371efe669d6fb61b06020b5f4182258b3d8bd985d5"
paper_digest_api_reader_plan_sha256: "61524c6ad740faf3c92463638c117c7719a359241c1da5026e3855a0e83949af"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "018c71af75d3deb4d379b28fde4677cdc1cae2ef0b84b7440c34bbda9df7e675"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6ea5138151e81cbc8f1d9e279308b5dc5a402010f14bd9e4306970bf7b45668b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "544271be6a3c7392239980caacea30201ec0d039900311ab6da119272ed4d169"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ef3fc18a1f3ef87de1824a0fb26a2c4a8984bb9f6a76652a6e0df93ca72d64d1"
paper_digest_api_reader_resource_count: 3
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"},{"facet":"task","id":"task.symbolic-music","label":"符号音乐生成"}]
paper_digest_primary_method: "迁移学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "efe66352d15fa7d446ee825f76e98f9addd340271386a6a73ed7489ba4919b4a"
paper_digest_publication_view_derivation_sha256: "e0cd83ec176fd41decf62e908ba3c790bc9aa5897bd4a365ef29ff4779a3de27"
paper_digest_publication_view_article_sha256: "afbed5a1f18af058a0c10e32bee69fd81133de212413bb4233146129701c1ea6"
---

# 📄 把大语言模型改成 MIDI 乐手：词表扩张、两阶段训练与真实共创验证

> 英文题目：*MIDI-LLM: Improving Text-to-MIDI Music Generation via Adapting Large Language Models*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-182`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_182.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1oJk5KAd_NyM_72CnQK-w7H0oEElv_OvF&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation) → [符号音乐生成](/audio-research-portal/papers/?concept=task.symbolic-music)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.4/10 | 技术严谨 6.8/10 | 实验充分 6.6/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 7.3/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Shih-Lun Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Dave Carlton：机构信息未能从会议 PDF 纯文本可靠映射
- Ryan Miyakawa：机构信息未能从会议 PDF 纯文本可靠映射
- Yoon Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Chris Donahue：机构信息未能从会议 PDF 纯文本可靠映射
- Cheng-Zhi Anna Huang：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 文本到 MIDI 生成的输入是包含风格、情绪、调性、和弦与配器等属性的自由文本，输出是多轨 MIDI 音符的可编辑符号序列。与之对照的音频生成虽拟真度高，但波形难以精确编辑与复用。已有符号模型多用定制架构并缺乏有效的自由文本控制，且每种架构需单独做推理加速。根本困难在于文本中的音乐语义与 MIDI 的离散时间结构分属不同模态，直接从零训练难以同时获得语言理解与音乐语法。

**核心思路与方法架构：** 与最接近基线 Text2midi 的冻结 T5 编码器加从零训练 REMI 解码器不同，MIDI-LLM 增量为扩展 Llama 3.2（1B）的词嵌入与输出头以直读 Anticipatory Music Transformer 的 MIDI 词元，并保留整体参数结构以复用 LLM 推理生态。沿一条样本看，JSON 文本控制串如任务模式、调性、流派与 1–7 级乐理标签先作指令前缀，Click 轨作预期控制，待生成的旋律与和弦音符各以 onset 时间、duration 与乐器加音高三词元表示，序列长度 2048 约对应 30 秒，模型以标准下一词元预测统一建模文本与 MIDI。新增 55K 音乐词使总词表为 183K，模型总量为 1.5B，新增嵌入随机初始化后全量训练而不冻结，推理为离线整段生成与片段补全，未声称流式或严格因果。

**关键实验与核心代价：** 在 MidiCaps 加 LMD 的 896 样本交集上，FAD ↓（Fréchet Audio Distance，越低越好）为 Text2midi 0.818，MIDI-LLM bf16 0.173，后者低于前者。在同一任务与划分上，CLAP ↑（对比语言音频预训练余弦相似度，越高越好）为 Text2midi 0.187，MIDI-LLM bf16 0.221，后者高于前者。在同一 2K 序列长度与 L40S GPU 条件下，RTF ↑（原文标注越高越快）bsz=1 时为 Text2midi 0.56，MIDI-LLM bf16 3.33，后者高于前者。在同一条件下 bsz=4 时为 Text2midi 1.06，MIDI-LLM bf16 11.48，后者高于前者。作者将速度差异概括为 7–13×，将 fp8 概括为约 20% 额外加速与约 50% 显存节省伴随适度质量影响，此为包含架构、vLLM 生态与量化的联合差异而非单一因素的对照隔离。在 TheoryTab 导谱下游上，验证 NLL ↓ 为无预训练 0.543，MIDI-LLM 0.423，前者高于后者。在野共创中 From Scratch 下 MIDI-LLM 接受率 13.0%，高于两个基线的 7–8%，分母为各模型在该任务的生成数。客观指标均为合成音频代理，未设人工 MOS，行为证据为接受率。

**适用边界与深读导览：** 结论成立前提是英文文本标签加西方流行主导的 TheoryTab 三轨导谱与 Lakh 多轨分布，未覆盖长曲结构、复杂配器与统一符号加音频生产管线。有在线演示页可对照试听现象与基线差异，不虚构听感。深读应重点核查文本预训练与独立 MIDI 预训练何以协同改善质量与控制，以及 CFG 尺度在补全中如何打破 MIDI 上下文刚性并付出质量代价。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/slSeanWU/MIDI-LLM> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/slseanwu/MIDI-LLM_Llama-3.2-1B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://midi-llm-demo.vercel.app> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 可编辑性与自由文本控制难以兼得：音频波形与符号序列的分岔

文本到音乐在音频域已能从简短提示生成逼真波形，但波形输出难以精确编辑、重组或复用于下游流程。这种刚性限制了迭代式人机协作，而大语言模型在文本域已证明协作价值。符号域模型多生成 MIDI，可直接剪辑与复用，受到乐手肯定并接入创作软件，却普遍缺少音频对应物那样的自由文本控制，难以支撑快速立意与指令式修改。这直接决定后文为何同时报告质量与可控性，而非单一分数。

另一重瓶颈在工程侧。符号模型常采用定制架构，每套加速都要重复造轮子，难以复用大语言模型生态中成熟的推理优化。原文以近期 Text2midi 为对照，该模型用冻结 T5 编码器提供文本条件，从零训练解码器建模类 REMI 词元。若想获得分页键值缓存、计算图捕获与量化加速，定制解码器往往需要可观的额外工程，而单体大语言模型结构可直接接入 vLLM 等服务框架。这也是后文强调 7 至 13 倍加速时必须同时注明 5 倍参数与 L40S 测量条件的原因。

从任务看，输入是自由文本与可选 MIDI 上下文，文本侧含流派、情绪、配器、速度、调性与和弦等属性，先导谱场景还含调、流派多标签、情绪多标签与五项乐理难度等级。输出是多轨 MIDI 音符三元组或先导谱的主音与和弦音，节拍由 Click 轨道显式标记。MIDI 原生支持微时序与力度细节，不要求节拍对齐的量化谱面，因此比依赖节拍同步的 REMI 与基于文本的 ABC 记谱适用面更广。Click 恒给意味着节拍已知，模型只需补足旋律与和声，这是先导谱任务区别于完全开放多轨的关键。

统计上需要区分两类目标。音乐质量关心生成群体在音高与节奏行为上是否接近人类先导谱，常用分箱直方图的杰森香农距离衡量，取值在 0 至 1 之间，越低越好。文本可控性关心换提示是否换输出，流派与情绪用分类器分数分布的组间距离再宏平均，乐理等级用输入 1 至 7 级与生成原始分的斯皮尔曼排序相关衡量，越高越好。前者是分布贴近度，后者是提示敏感度，两者构成后文反复出现的权衡。后文的分类器分数差与刚性比例分别对应宏平均与按样本合并，分母不可混淆。

#### 词表扩展与三元组表示

在词表层面，模型沿用预期音乐变换器的类 MIDI 切分，每个音符固定为 3 个词元，分别表示起始时间、持续时间与乐器音高联合标记。起始覆盖 0 至 100 秒并按 10 ms 量化，持续覆盖 0 至 10 秒并按 10 ms 量化，乐器音高联合空间为 129 种乐器乘 128 个音高。为支持填充，另设一套镜像的预期词元表示右侧上下文，总音乐词表为 55K 个，叠加原文词表后总量达 183K 个。新嵌入与输出头随机初始化后参与全参数训练，避免把词元序列化为冗长文本字符串。

预期机制按 \(\Delta\) 交织未来音符，当常规音符推进至时刻 \(T\) 时，位于 \(T+\Delta\) 的预期三元组提前插入序列，其中 \(\Delta\) 取 5 秒。该设计不依赖节拍同步，因而适用于未量化谱面，并保留微时序与力度细节。延续预训练将音乐相关文本与独立多轨 MIDI 混入同一批次，MIDI 侧在线构造预期增强，文本侧用于唤醒大语言模型已有的音乐知识，MIDI 侧用于学习句法与结构，两者在同一目标下完成单模态适配。

#### 两阶段训练与下游适配分工

监督微调阶段以 MidiCaps 文本为指令前缀拼接对应 Lakh MIDI，前缀含流派、情绪、配器、速度、调性与和弦等属性，并对全部或部分乐器构造片段填充目标，缺失的目标提示由音乐描述模型补写。该阶段原始规模约为 1.71B 个词元，增强后增至 3 倍。先导谱适配把主音、和弦与节拍三轨映射为钢琴、吉他与鼓，节拍轨恒作预期控制，4 种任务模式均匀采样，调性、流派、情绪与五项乐理等级组织为 JSON 字符串并随机丢弃，仅保留任务模式的样本占比为 15% 以支持无条件引导。

### 词表扩张与两阶段训练：从 Llama 3.2 到多轨 MIDI 基础模型

MIDI-LLM 的实质增量是把 Llama 3.2 (1B) 的词嵌入层与输出头从纯文本扩展为文本加音乐的联合词表。新增音乐词表大小为 55K，原文本词表与之拼接后总量为 183K 词元，记嵌入维度为 \(D\)，原文本词表大小为 \(|V_{LLM}|\)，新增音乐词表大小为 \(|V_{AMT}|\)。每个音符固定为 3 个词元，新建部分随机初始化后全量训练，而非冻结主干。这种保留参数结构的单体设计使后续可直接调用大语言模型推理生态。总量 183K 中音乐部分占 55K，文本部分未单独披露具体数值，此处如实保留未知。

下表概括两阶段训练的数据来源、规模与序列长度，三列分别对应延续预训练文本、延续预训练 MIDI 与微调文本到 MIDI。延续预训练旨在唤醒文本中的音乐知识并教会 MIDI 语法，微调旨在把文本概念译为音符。理解三列的词元分配与序列长度，是把握 4B 以上训练量与下游 34M 微调之间关系的关键。延续预训练批量为 512K 词元，监督微调批量为 1M 词元，均为有效词元数而非样本数。

| Continued Pretraining Text | Continued Pretraining MIDI | Finetuning Text -to- MIDI |
| --- | --- | --- |
| Dset. (Subset of) MusicPile [28] | GigaMIDI [30] |  |
| Size 1.69 B tokens | 1.38 B tokens | 1.71 B tokens |
| Seqlen 2048 | 2048 (≈30 sec.) | Text ≤256 |

三列规模分别为 1.69B 词元、1.38B 词元与 1.71B 词元，延续预训练混合音乐网页文章 56%、合成乐理知识 17%、ABC 问答 16% 与常识问答 12%，MIDI 侧用排除 Lakh 重叠的 GigaMIDI，微调用 MidiCaps 文本配 Lakh MIDI，扩充后由 1.7B 增至 3 倍的 5.1B。序列长度文本为 2,048，MIDI 为 2,048 约 30 秒，微调文本前缀不超过 256 词元加 2,048 MIDI 词元。两阶段均用下一词元预测目标，输出指向 183K 联合词表的对数几率。MusicPile 子集的四类占比相加为 100%，可直接用于复现混合比例。

需要区分训练时间方向与推理采样方向。训练时模型从左至右学习下一词元，延续预训练把文本与 MIDI 样本混在同一批次，并按 5 秒前瞻即时构造填充视角。推理时模型自回归逐词元采样，用核采样 top p = 0.98 平衡多样性与连贯性，并经 vLLM 的分页注意力、计算图与 FP8-W8A8 动态量化加速，试点中比默认接口快 50% 以上。温度等其它采样参数原文未披露，此处不补。推理与训练共享同一从左至右的词表，只是采样侧多了引导重加权。

### 三词元音符与前瞻交织：在填充任务中组织左右文

每个音符被编码为起始时间、持续时间与乐器音高联合词元。起始时间为第 0 至 100 秒以 10 ms 量化，持续时间为 0 至 10 秒以 10 ms 量化，乐器音高为 129 种乐器乘 128 个音高的联合编号。三者组合的常规空间为 27.5K 种可能，再镜像一套前瞻词元表示未来音符，总词表为 55K。前瞻音符在常规音符推进到时刻 \(T\) 时，将 \(T\) 加 \(\Delta\) 处的音符交织进序列，原文取 \(\Delta\) 为 5 秒。该设计不依赖小节线，因此对无节拍标注的 GigaMIDI 依然适用。

教学例子：取 1 秒先导谱片段按原文换算。原文给出 2,048 词元约 30 秒，则 1 秒约 68 词元，按 1 音符等于 3 词元折合约 22 个音符。端到端张量流为 JSON 文本前缀经文本分词器变为可变长文本序列，Click 轨道作为恒定前瞻控制，主音与和弦音符展开为起始、持续、乐器音高的三元组序列，两路在同一 2,048 上下文中拼接。文本嵌入维度与 \(D\) 对齐后进入解码器，输出为指向联合词表的分布，未披露的 \(D\) 具体数值与原文本词表大小如实保留未知。该换算仅用原文给定的 2,048 约 30 秒，不引入外部采样率假设。

下游先导谱把主音、和弦与 Click 三轨映射为钢琴、吉他与鼓 3 种乐器，Click 恒作为前瞻控制，模型按任务生成主音或和弦。4 种任务模式为从零生成、填充主音、填充和弦与两者都填，训练时均匀随机采样。文本控制把任务模式、调、流派、情绪与五项乐理等级组织为 JSON 字符串，除任务模式恒保留外其余随机丢弃以支持任意子集，其中 15% 时间仅保留任务模式以支持无分类器引导。增强用全部 12 种移调与原速 95% 至 105% 的变速。平均 11.4 小节对应 165 个音符与 497 个 MIDI 词元，标准差分别为 6.1、87 与 261，说明长度差异显著。

融合方式不是检索，而是拼接与交织。文本 JSON 作为指令前缀，MIDI 上下文随生成演进记为 \(c_{M,t}\)，目标提示记为 \(c^{cond}_{T}\)，仅含任务模式的基线提示记为 \(c^{base}_{T}\)，引导强度记为 \(\lambda\)。采样分布在每一词元步按基线与目标的对数几率差加权修正，\(\lambda\) 越大文本越能压过周围 MIDI。原文只给出 top p = 0.98，不涉及温度设定。该加权在每一词元步独立进行，MIDI 上下文随已生成词元滚动更新。

### 多轨文本到 MIDI 与真实共创：在 896 个交集与 4,002 次请求中验证

评测协议先讲公平性。多轨侧用合成音频计算 FAD (衡量生成与真实分布距离) ↓ 越低越好与 CLAP (衡量文本与音乐匹配度) ↑ 越高越好，前者以 V-GGish 提取特征算生成集与真实集协方差的弗雷歇距离，后者以 LAION 音乐检查点的文本与音频编码余弦相似度衡量跟随度。由于双方 MidiCaps 留出划分不同，原文取交集 896 个样本评测。实时系数 RTF (实时系数) 在 L40S GPU 上以 2K 序列长度测得，区分 bsz = 1 与 bsz = 4。先导谱侧在 67K 件中留 2K 件监控验证损失，另 2K 件测试，再分为质量集与控制集。本文没有人工听测的 MOS 与置信区间，只有神经代理与符号统计，这是解读上限的前提。质量集用全部 2K 件的原始调与 Click 生成主音和弦，控制集用 250 件组合单因素提示，这是理解消融与引导实验分母的前提。

#### 合成音频口径下的速度与质量

下表为改用列头清晰的标准表呈现的原文多轨对比，7 列分别为模型、大小、精度、FAD ↓、CLAP ↑、实时系数 bsz = 1 与 bsz = 4，3 行分别为 Text2midi 与 MIDI-LLM 的两种精度。分隔行补为 7 格以对齐数据，数值与单位与原文一致，MIDI-LLM 的 1.5B 大小同时约束两种精度行。实时系数条件为 2K 序列长度与 L40S GPU，FAD 越低越好而 CLAP 与实时系数越高越好。原文表头经提取合并导致语义错位，此处按 FAD、CLAP 与两档批量拆分为独立列。

| Model | Size | Prec. | FAD ↓ | CLAP ↑ | RTF ↑ bsz=1 | RTF ↑ bsz=4 |
| --- | --- | --- | --- | --- | --- | --- |
| Text2midi | 0.3B | fp32 | 0.818 | 0.187 | 0.56 | 1.06 |
| MIDI-LLM (Ours) | 1.5B | bf16 | 0.173 | 0.221 | 3.33 | 11.48 |
| MIDI-LLM (Ours) | 1.5B | fp8 | 0.216 | 0.218 | 4.02 | 14.17 |

Text2midi 以 0.3B 参数与 fp32 精度取得 FAD 0.818 与 CLAP 0.187，实时系数为 0.56 与 1.06。MIDI-LLM 以 1.5B 参数与 bf16 精度取得 FAD 0.173 与 CLAP 0.221，实时系数为 3.33 与 11.48，fp8 精度对应 FAD 0.216 与 CLAP 0.218，实时系数为 4.02 与 14.17。尽管参数为 5 倍，推理快 7 至 13 倍，fp8 再加速约 20% 并节省约 50% 显存，代价是 FAD 从 0.173 回升至 0.216。FAD 下降为好，CLAP 与实时系数上升为好，不可跨量纲相减，同一增量不重复归因。三行共享同一交集与同一合成流程，多因素同变时只报联合差异。

#### 真实工作流中的接受率

下图上半为共创界面组件，下半为接受率对比，是理解真实工作流价值的关键。上半含控制面板、建议列表与编辑及片段选择窗，控制示例含流派、情绪与贝斯进行等雷达图，建议以 A、B、C 乱序呈现，编辑窗含 2 至 4 小节与光标选择。下半按任务分为从零生成、填充主音、填充和弦与两者都填四组，图例区分无文本的 Anticipatory Music Transformer、无文本的 MIDI-LLM 与完整 MIDI-LLM，纵轴为接受率，误差线为 95% 置信区间。四组柱的高度直接对应接受率，误差线越长代表估计越不确定。

[![原论文 Figure 4：Co-creation user study acceptance results.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/61ccfe210203/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/61ccfe210203/figure-2.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 4（完整原页）。

*论文图 2：共创界面组件与四任务接受率对比：完整模型在从零生成中领先，填充任务各有胜负（原论文 Figure 4）。*

四组请求总数分别为 673 次、1,475 次、629 次与 1,225 次，相加为 4,002 次。从零生成组中完整 MIDI-LLM 接受率为 13.0%，接近两条基线 7 至 8% 的 2 倍，在 p < 0.1 下显著。58 位用户在 7 天中共接受 594 次，总体为 14.8%。填充侧则更微妙，无文本的 Anticipatory Music Transformer 在填充和弦等组持平或更高，在填充和弦组 p < 0.05 下显著。原文提出上下文与文本失配、偏好连续性与熟悉偏好 3 种解释，推广后每日接受生成增长 22% 至约 1.5K 次。接受率分母是各任务请求总数，属按样本合并而非宏平均。总体 594 次接受对应 14.8%，与四组加总一致，可互相校验。

### 文本预训练、单模态延续与配对监督的协同及无分类器引导强度

消融在相同架构下逐段去掉 Llama 文本预训练约 9T 词元、单模态延续的 MusicPile 文本 1.7B 词元与 GigaMIDI 1.4B 词元，以及 Lakh 文本到 MIDI 配对监督 1.7B 词元，共设无预训练、仅文本预训练、仅 MIDI 预训练、文本加 MIDI 预训练、仅配对监督与完整配方。下游仅用 67K 件 34M 词元的先导谱微调，约为配对监督规模的 2%，考验数据受限下的迁移。质量侧看验证负对数似然 ↓ 与色度及律动的杰森香农距离 ↓，控制侧看流派情绪分类器分数差 ↑ 与五项乐理等级斯皮尔曼相关 ↑。完整配方在质量与控制间最均衡，这是原文明确给出的定性结论，本节不引用未绑定的具体数值。

下图展示无分类器引导强度对从零生成与两者都填的影响，是理解质量与控制权衡及上下文刚性的关键。左列为音乐质量的色度与律动负杰森香农距离，中列为文本可控性的流派与情绪分类器分数差，右列为跨提示刚性的主音与和弦色度完全复制比例，每子图再分从零生成与两者都填两条曲线，横轴为无引导与 3、5、7、10 的引导强度。横轴的无引导记为 n/a，与 3、5、7、10 共同构成强度序列。

[![原论文 Figure 2：Effects of classifier-free guidance (CFG) scale on lead sheet generation vs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2e561a2bd33d/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/2e561a2bd33d/figure-1.png)

*论文图 1：无分类器引导强度对从零生成与两者都填在质量、可控性与跨提示刚性上的影响（原论文 Figure 2）。*

从零生成在引导强度为 3 时即获可观的控制增益，质量代价相对温和。两者都填的权衡更缺乏弹性，需 7 以上才获相近控制增益且质量下滑更大，源于周围 MIDI 条件的压制。右列跨提示刚性子图中，从零生成的主音与和弦完全复制比例接近于 0，而两者都填在无引导时和弦完全复制比例超过 25%，随引导强度单调下降。流派可控性子图中从零生成曲线在强度 7 处已高于两者都填在 10 处，说明无上下文时文本更易生效。各曲线峰位不同，不可笼统称全面高于。无引导时文本几乎不改变填充结果，有引导后差异逐渐显现，这正是刚性指标的设计初衷。

此处须区分两种合并口径。流派与情绪的分类器分数差先算某标签下生成分布与给其它标签时分布的杰森香农距离，再在 20 个流派与 22 个情绪上宏平均，分母是标签数。跨提示刚性算不同文本下时间对齐小节色度向量完全相同的占比，分母是小节对数，属按样本合并。两者分母不同，不可互换。训练仍是从左至右的下一词元方向，引导只在推理采样时重加权分布，不是扩散式反向过程。若把占比误读为占参考词数的比例，会低估或高估控制效果，此处严格区分分母。

### 假设边界、部署代价与复现前提：从受控评测到长期共创

结论成立依赖多项假设。实例仅基于 Llama 3.2 (1B)，未验证更大参数或其它大语言模型是否保持协同。下游仅验证主音加和弦的先导谱，未覆盖更复杂多轨配器。12 种移调与 95% 至 105% 变速假设调性节奏不变性成立，Click 恒给假设节拍已知。质量与控制分别依赖合成音频的神经代理与符号统计，与人耳感知的背离未被人工听测校准，用户研究的接受率也不是 MOS。五项乐理属性各分 1 至 7 级，等级按全库排名均匀划分，超出该分箱的泛化未被验证。

部署条件亦未充分验证。实时系数仅在 L40S GPU 上以 2K 序列长度与 bsz = 1 及 bsz = 4 测得，未给首词元延迟、长曲外推与显存峰值。FP8-W8A8 动态量化在其它硬件的表现未知。用户研究限于 58 位 Hookpad Aria 订阅爱好者与 7 天窗口，填充任务中完整模型并未胜出，引导强度固定为 3，未开放给用户调节文本与上下文的比重，长期反馈调优的闭环尚未建立。7 天窗口与爱好者群体的选择偏差，可能放大对旧模型的熟悉偏好。

工程选型是一次明确的权衡。5 倍参数换 7 至 13 倍速度靠的是 vLLM 生态的分页缓存、计算图与量化，而非注意力本身更快。fp8 在约 20% 加速与约 50% 显存节省之外，付出 FAD 从 0.173 升至 0.216 的代价。训练需 25K 步，延续预训练有效批量为 512K 词元，监督微调为 1M 词元，学习率分别为 2×10-4 带余弦衰减与 10-4 带 3K 步衰减，分别耗时 4 张 H100 约 6 天与 4 张 A6000 约 1 天并在约 1.5K 步早停，复现需同等算力。下游微调在约 1.5K 步收敛，继续训练未带来增益，说明小数据下早停至关重要。

复现需严格对齐数据与划分。延续预训练用 MusicPile 子集与 GigaMIDI 并排除与 Lakh 重叠，监督微调用 MidiCaps 配 Lakh MIDI，先导谱用 TheoryTab 的 67K、2K 验证与 2K 测试划分，多轨对比需复刻 896 个交集样本。论文正文列出演示、模型检查点与推理代码链接，所给材料仅显示第三方可达，未确认作者归属与许可，是否可直接运行原文未披露。所给材料未见附录。建议对照基线试听演示中的从零生成与填充示例，不臆测听感。复现时需同时复刻 12 种移调与 95% 至 105% 变速的在线增强，否则分布不一致。

#### 测试划分与指标方向

测试划分进一步决定结论边界。质量侧测试给节拍轨与原调性并采用从零生成，要求补足主音与和弦两轨。控制侧测试取 250 个先导谱，组合 20 种常见流派、22 种情绪与五项乐理属性各 1 至 7 级分别生成，并在部分试验中对随机 4 小节裁剪做双轨填充。质量以小节级音高与节奏直方图的杰森香农距离衡量，控制以流派情绪分类器分数差与乐理等级斯皮尔曼相关衡量，两类指标方向相反，不可互换解读。

#### 引导强度与野外接受率边界

引导强度的作用在两类任务中并不对称。从零生成在强度为 3 时已获得明显可控增益，填充则需 7 以上才能克服周围 MIDI 上下文的约束，且质量代价更大。无引导时填充下不同文本提示仍有超过 25% 的对齐小节共享完全相同的和弦音高分布，表现为跨提示刚性。野外研究共收集 4,002 次生成并接受 594 次，总体接受率为 14.8%，从零生成中完整模型接受率为 13.0%，接近 2 对照约 7% 至 8% 的 2 倍，在 \(p\lt 0.1\) 下显著，填充和弦任务中旧模型仍占优。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：起始时间 0 至 100 秒以 10 ms 量化，持续时间 0 至 10 秒以 10 ms 量化，乐器音高 129 乘 128 联合编号，1 音符等于 3 词元，2,048 词元约 30 秒，实时系数在 L40S GPU 上以 2K 序列长度与 bsz = 1 及 bsz = 4 测得
- **训练与评测数据**：延续预训练文本 1.69B 词元来自 MusicPile 子集，延续预训练 MIDI 1.38B 词元来自 GigaMIDI 并排除与 Lakh 重叠，监督微调 1.71B 词元来自 MidiCaps 文本配 Lakh MIDI，扩充后三倍至 5.1B，下游先导谱 67K 件 34M 词元，留 2K 件验证与 2K 件测试，控制集取 250 件
- **算力与训练耗时**：两阶段各 25K 步，有效批量分别为 512K 与 1M 词元，在 4 张 H100 80G 上约 6 天，下游在 4 张 A6000 48G 上约 1 天并在约 1.5K 步早停，推理在 L40S GPU 上测实时系数
- **核心超参数与配置**：优化器为 AdamW，延续预训练学习率为 2×10-4 带余弦衰减，下游为 10-4 带 3K 步余弦衰减，核采样 top p = 0.98，引导强度从零生成取 3，填充需 7 以上，无分类器训练时 15% 时间仅保留任务模式
- **推理速度与部署开销**：1.5B 参数以 bf16 实时系数为 3.33 与 11.48，fp8 为 4.02 与 14.17，相对 0.3B 对照快 7 至 13 倍，fp8 再加速约 20% 并节省约 50% 显存，代价为 FAD 从 0.173 升至 0.216，试点中 vLLM 比默认接口快 50% 以上
- **开源产物与协议状态**：论文正文列出演示、模型检查点与推理代码链接，所给材料仅显示第三方可达，未确认作者归属与许可，是否可直接运行原文未披露
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 896 样本交集上 FAD 由 Text2midi 的 0.818 降至 0.173，CLAP 由 0.187 升至 0.221，RTF 在 bsz=1/4 下分别达 3.33/11.48 显著快于基线。

- 核心优势：TheoryTab 验证 NLL 由无预训练 0.543 单调降至全配方 0.423，Groove Both 由 0.245 降至 0.170，且 Ch-D、Ch-N、Mel-D 与 Ch-Mel-T 为消融中最高。

- 主要短板：FAD 与 CLAP 均为合成音频代理而无人工 MOS 盲测，仅以接受率作行为证据，感知更优主张缺乏真人听测支撑。

- 主要短板：系统比较仅覆盖 Text2midi 单基线且划分不同取 896 交集，Mood 控制 0.207 低于#2 的 0.705，Bass-M 亦非最优而仅称均衡。

- 主要短板：在野 From Scratch 子组未披露每模型分母且报告 p 小于 0.1，上线后 22% 增量为部署观察而非对照因果估计。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
