---
title: "How Much Perceptual Information Does a Question Need? A Cumulative Textual-Information Audit of Multimodal Benchmarks"
date: 2026-12-15
draft: false
tags: [通用多模态问答, 音频问答, 评测协议, 数据集]
categories: [论文速递]
description: "多模态总分混入无需感知的正确，原文用四档累积文本与五模型中位数定级，发现中间级别的媒体增益远大于两端，但单题标签复制仅 81.0% 故应按级别报告而非删除。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.18841"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "问题需要多少感知信息，多模态基准的累积文本审计"
paper_digest_original_title: "How Much Perceptual Information Does a Question Need? A Cumulative Textual-Information Audit of Multimodal Benchmarks"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.18841v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.18841v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.18841v1.pdf"
paper_digest_version_manifest_sha256: "5b1f9795fc4d4de72c2b8351303ca59c298b2157a7276e402db3b6d5b288b34f"
paper_digest_primary_task: "通用多模态问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "多模态总分混入无需感知的正确，原文用四档累积文本与五模型中位数定级，发现中间级别的媒体增益远大于两端，但单题标签复制仅 81.0% 故应按级别报告而非删除。"
paper_digest_reader_sections: [{"heading":"混合总分掩盖感知需求，是非筛查为何不够用","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四档累积文本与五模型中位数如何给出级别","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"文本抽取、判分与缺失处理如何保证可比","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"级别分布与媒体增益如何随基准分化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"推理痕迹与复制面板揭示了哪些不确定性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、代价与复现前提如何理解","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Georgia Institute of Technology"],"name":"Xiaosha Li"},{"affiliations":["Smule Labs"],"name":"Qihui Yang"},{"affiliations":["Smule Labs"],"name":"Christodoulos Benetatos"},{"affiliations":["Smule Labs"],"name":"Junfei Liu"},{"affiliations":["Georgia Institute of Technology","Co-advising"],"name":"Pan Li"},{"affiliations":["Smule Labs","Co-advising"],"name":"Yongyi Zang"}]
paper_digest_abstract_sha256: "3562db4a35cfdd2ecad5c2a705f3c01b907167eb2f58d3d7ba3d0c976db3bb9d"
paper_digest_sidecars: {"citation.bib":{"sha256":"fc2c137c7f399a88dd035936ecfeac2ee0b5f715e77bff3c43bf2463d1549dfd","url":"/audio-research-portal/client/papers/2026-12-15/2612-18841/citation.bib"},"citation.json":{"sha256":"56c6e7f03896ccb83e4fec184763d650f50f5c25ad9504e1b453522d44abd5f8","url":"/audio-research-portal/client/papers/2026-12-15/2612-18841/citation.json"},"citation.ris":{"sha256":"4c453b98a450cdceb8c1d7862e5a743f205f0255c07338bae2db925ed2e5fb6f","url":"/audio-research-portal/client/papers/2026-12-15/2612-18841/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0b02044b20923974db68a69850aac87e287cf449df3aef0a98cbf7c8a9642bb0","url":"/audio-research-portal/client/papers/2026-12-15/2612-18841/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b13986b6b8ff165dc72f50248001ac599f3475ebcb96c1589b16f250db373abe"
paper_digest_api_reader_plan_sha256: "3c9c2848a6e972f5a8bff246d5670d53f65bcac95e480d6ed553005fc9fdefba"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f218e661ae3204fe27d6d05ec4e788451004191db189d51cc373cc27a2c9154d"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ce93cc9be469ba2df557a8972d616b9dc1b37fba223f7b900a54f45f535a5ee4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a66b75b5a6c32c7c65f0798b916dc0b8278c262766ca60d09dfd137e9696a7b8"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cb1dac7f9cfeb2185aa4c773068bd099516635261d00b0fc2131936e4ba70e3e"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 问题需要多少感知信息，多模态基准的累积文本审计

> 英文题目：*[How Much Perceptual Information Does a Question Need? A Cumulative Textual-Information Audit of Multimodal Benchmarks](https://arxiv.org/abs/2612.18841v1)*

> ℹ️ 本文基于论文全文节选生成，超出分析上下文上限的内容未纳入。

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Xiaosha Li：Georgia Institute of Technology
- Qihui Yang：Smule Labs
- Christodoulos Benetatos：Smule Labs
- Junfei Liu：Smule Labs
- Pan Li：Georgia Institute of Technology；Co-advising
- Yongyi Zang：Smule Labs；Co-advising

## 📌 核心摘要

**问题与瓶颈：** 多模态基准的总分混合了需要看图或听音频的题与仅凭文字即可答对的题。审计覆盖五个音频基准与五个图像基准，音频侧为 VoiceBench 口语指令、Clotho-AQA 环境声、MMAU 通用音频推理、MMAR 深度推理与 MuChoMusic 音乐，图像侧为 MathVista 数学、RealWorldQA 照片、CountBench 计数、MMStar 感知考试题与 MMMU-Pro 考试题，每个条目对应一幅图像或一段录音。现有筛查只做是否可答的二值判断，不说明题目需要多少图像或音频信息。根本困难是题面措辞、先验知识与可识别文字会泄露答案，单一总分会掩盖不同信息需求下的真实感知增益。

**核心思路与方法架构：** 与单模型二值筛查相比，本文增量是固定四个累积文本输入并取五个模型中值的最低通过位置作为题级。四个输入为无描述记为 Level 0，叠加语音识别或光学字符识别文本记为 Level 1，再叠加 25 词短描述记为 Level 2，再叠加 200 词详细描述记为 Level 3，同一媒体的所有问题共享同一套与问题无关的描述。五个主面板纯文本模型为 MiniMax-M3、Qwen3.6-35B-A3B、Kimi-K3、DeepSeek-V4-Pro 与 DeepSeek-V4-Flash，每级要求原始与打乱两种选项顺序同时答对，通过即停止，否则记为 Level 4，题级取五个单模型分级的中值，对应至少三个模型通过。方法不训练新模型，全部为冻结模型的推理审计，开放答案由 Gemini 3.1 Flash Lite 在不可见媒体与推理过程的条件下判分。

**关键实验与核心代价：** 在 21,910 个有五个有效单模型分级的问题中，19.4% 为 Level 0，包括已做过筛查的 MMMU-Pro 的 32.4% 与 MMStar 的 20.3%。VoiceBench 的 78.3% 集中在 Level 1，反映口语指令经转写即显现任务，CountBench 的 73.5% 集中在 Level 2。在九个基准汇合的配对比较中，以纯文本输入为基线、完整图像或录音输入为对照，用 ACC 衡量，五个模型在 Level 1 与 Level 2 的 ACC 增益为 36.6–68.9 个百分点，高于在 Level 0 与 Level 4 的 4.9–21.8 个百分点。复现面板在 20,400 个匹配题上精确一致为 81.04%，作者据此提示不宜按单题级别直接过滤。本文无人工主观听测，仅用模型法官判分。

**适用边界与深读导览：** 结论成立前提是同一套机器描述与同一判分管线对所有题与模型保持固定，一旦描述遗漏细节或判分有偏则分级随之偏移。作者承认五个模型共享同一套描述因而可能共同遗漏或幻觉，Gemini 同时承担描述、光学字符识别与判分因而误差可能相关，提示在基准材料上开发，早停使通过后更高级别未测试，Kimi-Audio 仅覆盖约 5% 音频条目而 InternVL3-78B 仅覆盖约 50% 图像条目。配对比较度量的是访问完整图像或录音的效果，除非直接干预特定线索否则不能归因于某一线索。审计未覆盖视频帧采样与视听对齐，也未实测部署延迟与成本。深读应紧扣分级的双重含义，一端是措辞已足够，另一端是描述仍不足，核查汇合增益是否来自真实媒体访问。

## 🔗 开源与复现资源

- 论文所列链接：<https://arxiv.org/abs/2404.12390> — 链接可访问（HTTP 200）

- 论文所列链接：<https://openreview.net/forum?id=KZd1EErRJ1> → <https://openreview.net/challenge?redirect=%2Fforum%3Fid%3DKZd1EErRJ1> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 混合总分掩盖感知需求，是非筛查为何不够用

多模态基准的总准确率把两种正确混在一起，一种只看题干和选项就能答对，另一种必须借助图像或录音才能成立。原文在 5 个语音基准和 5 个图像基准上审计 22,160 个条目，其中 21,910 个得到 5 个纯文本模型的全部有效级别，占比 98.9%。在这批已评分问题中，4,255 个仅凭措辞就被多数模型答对，14,810 个在加入识别词或说明后首次通过，2,845 个始终失败。只报一个总分，就会把不需要感知的正确也算成感知能力。

#### 累积文本如何定级

级别的定义是累积文本的信息量。级别 0 只给题干和选项，级别 1 增加语音识别或光学字符识别得到的词，级别 2 再加 25 字以内的短说明，级别 3 再加约 200 字的详细说明。每个模型在两种选项顺序下都答对才算通过，首次通过即停，否则记为级别 4。问题的级别取 5 个模型级别的中位数，即至少 3 个模型通过的最低档，或不足 3 个通过时记为级别 4。

此前的筛查只做是非判断，把能被纯文本模型答对的条目去掉，但不说明剩下条目需要多少图像或音频信息。主面板在已经筛查过的两个图像基准上仍有可观比例落在级别 0，其中 MMMU-Pro 有 32.4% 的已评分问题不需要任何感知描述，MMStar 有 20.3% 落在同一档。换用 Qwen3-32B 或 Llama-3.3-70B 时，措辞直接答对的比例又会变化，说明单次快照式的过滤受模型选择与知识覆盖影响。

文本抽取与判分按固定流程执行。语音识别采用 Whisper large-v3，光学字符识别与开放答案判分采用 Gemini 3.1 Flash Lite，两种说明均由 Gemini 3.1 Pro 在不见问题的条件下生成。短说明限 25 字以突出显著观察，详细说明约 200 字以覆盖关系与时序，图像侧取前 25 字，音频侧由 Qwen3-32B 归纳全文。开放答案裁判只见题面与参考答案，不见媒体与推理过程。

级别还能预测多模态模型从真实媒体中获得多少增益。把 9 个基准上的配对问题按主面板级别分组，5 个模型在级别 1 与级别 2 上的增益为 36.6 个百分点至 68.9 个百分点，而在级别 0 与级别 4 上仅为 4.9 个百分点至 21.8 个百分点。以 Qwen2.5-VL-72B 为例，含图像时在级别 0 与级别 2 上的准确率分别为 81.1% 与 81.2%，而仅看问题时分别为 68.8% 与 12.2%，同一总分下两端的含义完全不同。

#### 任务构成拉开分布

语音与图像的任务构成进一步拉开分布。口语指令设计的 VoiceBench 有 78.3% 的已评分问题在加入识别文本后首次通过，因为指令本身由语音读出，识别词首先揭示任务。计数基准 CountBench 则有 73.5% 落在级别 2，短说明直接给出计数，模型无需看图即可作答。两类基准的主导级别不同，说明总分高低更多反映任务构成，而非统一的感知难度。

数学、照片与考试类问题有更高比例要到详细说明才首次通过，RealWorldQA、MathVista 与 MMStar 在级别 3 上的占比为 18.8% 至 26.6%，而音频基准的这一比例仅为 1.8% 至 3.7%，CountBench 仅为 4.1%。图像侧短说明取前 25 字以突出显著观察，音频侧由 Qwen3-32B 归纳全文并可能纳入后段细节，写法差异也会影响分布。跨基准比较必须先看构成与说明构造，单看总分会误判。

配对验证把同一问题在有无媒体两种条件下比较，共得到 17,757 组模型与问题配对，相当于 35,514 次作答，覆盖除 VoiceBench 之外的 9 个基准。音频侧为 Qwen3-Omni-30B、Qwen2.5-Omni-7B 与 Kimi-Audio-7B，图像侧为 Qwen2.5-VL-72B 与 InternVL3-78B。其中 Kimi-Audio-7B 仅覆盖约 5% 的音频条目，InternVL3-78B 覆盖约 50% 的图像条目，因此两者在个别级别上的估计更不稳定。

#### 一致性与报告建议

中位数做法抑制了单个模型的偶然性。5 个模型在 21,910 个问题上完全一致的比例为 56.4%，十个模型对平均精确一致为 75.3%，相邻一致为 88.1%，加权卡帕均值为 0.683。每次去掉一个模型后，中位数不变的比例为 84.8% 至 85.3%，同时去掉两个 DeepSeek 变体后仍有 90.2% 保持不变。复制面板在 20,400 个匹配问题上复现 81.0% 的中位数，相邻一致为 92.69%，说明分层报告比单题删除更稳妥。

推理痕迹分析只统计得到 2 名编码者共同支持的观察。在决定级别的那次作答中，级别 0 有 67.0% 携带猜测、已有倾向或默认作答，级别 2 有 25.2% 直接使用陈述事实，另有 26.7% 使用描述性文字线索。级别 4 的失败作答中，不支持或冲突的解读占 36.8%，缺失关键证据占 19.0%，参考答案或判分存疑占 11.9%。编码者共用同一说明文本，说明遗漏会同时影响 5 个模型，这是需要声明的边界。

### 四档累积文本与五模型中位数如何给出级别

要理解级别，先看输入如何从无到有逐档累加，以及首次通过位置如何决定级别，下图把通过规则、总体占比与一个真实实例放在同一版式。

![原论文 Figure 1：Cumulative text inputs and the five-model median.](/audio-research-portal/images/papers/2612.18841/figure-1-d52a2a815caa200e.png)

*论文图 1：累积文本输入与五模型中位数示意，含总体占比与狗和毯子实例（原论文 Figure 1）。*

上方矩阵的行是累积输入，列是级别，深色块为该级别首次通过，浅色块为失败。下方两行给出 21,910 个问题中各级别占比 19.4%、48.2%、13.4%、6.0%、13.0%，以及 5 个多模态模型增益最大所处的级别，分别为 0、1、4、0、0 个模型。底部实例来自 RealWorldQA 测试行 219，问题为狗相对毯子的位置，参考答案为 B，短说明节选提到从深蓝色毯子下探出，5 个纯文本模型的单模型级别分别为 2、2、2、2、3，中位数为 2。

#### 四档输入如何从无到有累加

对问题 \(q\)，记题干与选项为 \(Q_q\)，识别词为 \(T_q\)，短说明为 \(S_q\)，详细说明为 \(L_q\)，输入为 \(I_0(q)=Q_q\)、\(I_1(q)=Q_q⊕T_q\)、\(I_2(q)=I_1(q)⊕S_q\)、\(I_3(q)=I_2(q)⊕L_q\)，其中 \(⊕\) 表示拼接带标签的文本段。若自动语音识别无输出，则 \(T_q\) 为空。每档使用全新提示且不带入 earlier 答案，模型沿 0→3 向前单向推进，首次通过即停，不回头补测更高档。全部说明在生成时不看问题，同一图像或录音的所有问题共享同一组观察，融合只是文本段拼接，不是特征层融合。VoiceBench 的级别 0 使用录制的问题字段，而口语指令本身要在级别 1 经识别后才显现任务。

#### 五模型中位数如何综合多数意见

记模型 \(m\) 在级别 \(r\) 是否按基准判分规则答对为 \(P_m(q,r)\)，单模型级别 \(d_m(q)\) 为首次通过的 \(r\)，若四档全部有效作答仍失败则记为 4，否则缺失。问题级别 \(ed(q)\) 为 5 个单模型级别的中位数，要求 5 个全部有效，此时中位数等价于至少 3 个模型通过的最低档，或少于 3 个 ever 答对时记为 4。级别 4 不是输入档，而是四档文本都失败的状态，可能源于需要媒体、说明缺失、模型失误或参考差异。全体 110,800 次单模型测量中有 352 次缺失，250 个问题因此无中位数。这一设计区分了按问题合并与按基准平均，前者把每个问题等权，后者把每个基准等权，VoiceBench 占比 47.9% 时两者差异明显。

### 文本抽取、判分与缺失处理如何保证可比

图像与录音的文本化共用四档，但细节因模态而异。录音用 Whisper large-v3 做自动语音识别，图像用 Gemini 3.1 Flash Lite 做光学字符识别，说明均由 Gemini 3.1 Pro 书写。短说明上限为 25 个词，侧重显著观察，详细说明目标为 200 个词，覆盖关系与序列，上限为 1,600 个分词。图像取前 25 个词以保留显著细节在前，音频则由 Qwen3-32B 对全文做摘要，试点中两种做法的纯文本准确率相近，且后者引入无依据细节的告警更少。提示均要求少猜测，开发过程使用了基准材料，两个 DeepSeek 变体同属一个家族，这些都会影响外推。

复制面板的覆盖情况决定结论能否跨面板成立，下表给出 5 个本地可部署模型的完整与缺失计数。

| Replication-panel model | Valid | Null Coverage (%) |
| --- | --- | --- |
| gpt-oss-120b | 22,150 10 | 99.95 |
| Qwen3-235B-2507 | 22,073 87 | 99.61 |
| GLM-4.6 | 21,896 264 | 98.81 |
| Qwen3.5-397B | 20,847 1,313 | 94.07 |
| Hy3 | 21,658 502 | 97.73 |

表中 gpt-oss-120b 完整 22,150 个，缺失 10 个，覆盖 99.95%，Qwen3-235B-2507 完整 22,073 个，缺失 87 个，覆盖 99.61%，GLM-4.6 完整 21,896 个，缺失 264 个，覆盖 98.81%，Qwen3.5-397B 完整 20,847 个，缺失 1,313 个，覆盖 94.07%，Hy3 完整 21,658 个，缺失 502 个，覆盖 97.73%。复制面板共缺失 2,176 次单模型级别，来自超时、截断与 140 次不可用的判分，主面板则用高推理投入运行 MiniMax-M3、Qwen3.6-35B-A3B、Kimi-K3 与两个 DeepSeek 模型，复制面板在 A100 上以关闭思考或低投入运行。

#### 判分与有效性如何保证可比

选择题要求在原始选项顺序与一个固定的问题级乱序下都答对才算通过，乱序时参考字母随之更新，这比只测一次多一次呈现，但不同于 MMBench 测试全部轮换。乱序可能偶然复现原顺序，且保留措辞中的暗示。二值与开放答案按各基准规则判分，开放答案由 Gemini 3.1 Flash Lite 做低成本裁判，比对终答案与参考的等价表述，裁判能看到问题，但看不到媒体与模型的书写推理。单模型缺失来自截断与提供方过滤，问题中位数要求 5 个全部有效，以把多数阈值固定在 ≥ 3 个模型。

#### 冻结边界与配对评估如何取舍

全流程无模型训练阶段，所有语言模型均为冻结推理或提示驱动，更新只发生在说明文本的累加，不更新任何权重，梯度不流动。多模态评估采用存档的配对运行，同一问题分别测不带媒体的仅问题准确率与带媒体的准确率，音频测 Qwen3-Omni-30B、Qwen2.5-Omni-7B、Kimi-Audio-7B，图像测 Qwen2.5-VL-72B AWQ 与 InternVL3-78B。Qwen 系列覆盖全量切分，Kimi-Audio 仅覆盖约 5% 音频条目得到 244 对，其中级别 3 仅 7 对，估计不稳定，InternVL3 覆盖约 50% 图像条目得到 2,507 对，抽样比例的原因在存档元数据中未记录。VoiceBench 占审计问题 47.9%，但开放答案配对判分未完成，故无可用配对输出。

### 级别分布与媒体增益如何随基准分化

评测协议先讲公平性，配对比较把同一问题在两种输入下分别判分，增益为两者准确率之差，单位为百分点。汇总时有两种口径，按问题等权会让 VoiceBench 主导总体，按基准等权则每个基准先平均再平均。Kimi-Audio 与 InternVL3 的覆盖不全，级别 3 的格子可能只有个位数配对，解读时须看分母。以下先看汇总增益，再看配对准确率随级别的变化。

#### 汇总增益两端小中间大

下表按模型汇总 9 个基准的配对数与分级别媒体增益，VoiceBench 因开放作答缺少可用配对而不计入，配对数以个为单位，增益以百分点为单位。5 个模型分别为 3 个音频模型与 2 个图像模型，Kimi-Audio 仅覆盖约 5% 音频条目而 InternVL3 仅覆盖约 50% 图像条目，因此小格分母差异很大，阅读时需同时对照配对数与增益幅度。

| Model | Paired n | Media gain (pp) by level 0 | Media gain (pp) by level 1 | Media gain (pp) by level 2 | Media gain (pp) by level 3 | 4 |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen3-Omni-30B | 4,987 | +4.9 | +50.5 | +36.6 | +22.1 | +8.9 |
| Qwen2.5-Omni-7B | 4,987 | +12.8 | +43.1 | +47.6 | +13.0 | +7.5 |
| Kimi-Audio-7B | 244 | +20.2 | +40.5 | +41.3 | +14.3 | +12.0 |
| Qwen2.5-VL-72B | 5,032 | +12.3 | +58.6 | +68.9 | +52.5 | +16.8 |
| InternVL3-78B | 2,507 | +12.5 | +59.3 | +68.5 | +61.0 | +21.8 |

表中 Qwen3-Omni-30B 配对 4,987 个，各级别增益为 +4.9 个百分点、+50.5 个百分点、+36.6 个百分点、+22.1 个百分点、+8.9 个百分点，Qwen2.5-Omni-7B 配对 4,987 个，增益为 +12.8 个百分点、+43.1 个百分点、+47.6 个百分点、+13.0 个百分点、+7.5 个百分点，Kimi-Audio-7B 配对 244 个，增益为 +20.2 个百分点、+40.5 个百分点、+41.3 个百分点、+14.3 个百分点、+12.0 个百分点，Qwen2.5-VL-72B 配对 5,032 个，增益为 +12.3 个百分点、+58.6 个百分点、+68.9 个百分点、+52.5 个百分点、+16.8 个百分点，InternVL3-78B 配对 2,507 个，增益为 +12.5 个百分点、+59.3 个百分点、+68.5 个百分点、+61.0 个百分点、+21.8 个百分点。每一模型在级别 1 或级别 2 的增益都落在 36.6 个百分点–68.9 个百分点区间，每一模型在级别 0 或级别 4 的增益都落在 4.9 个百分点–21.8 个百分点区间，最大增益在 Qwen3-Omni-30B 处为级别 1，其余 4 个模型处为级别 2。两端小中间大的形态说明仅用题面已能答对的问题无需媒体，而始终答错的问题即使给出媒体也难以挽回，真正需要媒体的是靠识别词与简短说明即可通过的中间级别。下图进一步给出每级别的配对准确率与分母。

![原论文 Figure 2：Paired accuracy by main-panel median for question-only baselines (open) and with media (filled)…](/audio-research-portal/images/papers/2612.18841/figure-2-4bed03a4c242089c.png)

*论文图 2：九个基准配对准确率随级别变化，空心为仅问题，实心为含媒体（原论文 Figure 2）。*

5 个子图从左到右依次为 Qwen3-Omni-30B、Qwen2.5-Omni-7B、Kimi-Audio-7B、Qwen2.5-VL-72B 与 InternVL3-78B，横轴均为级别 0 至级别 4，纵轴均为准确率（%），空心圆为仅问题准确率（%），实心圆为含媒体准确率（%），底部数字为该级别配对问题数（个）。以 Qwen2.5-VL-72B 子图为例，级别 2 的空心圆为 12.2%，实心圆为 81.2%，底部为 950 个配对，级别 0 的空心圆为 68.8%，实心圆为 81.1%，底部为 1,320 个配对，级别 4 从 10.3% 升至 27.1%，底部为 797 个配对。Kimi-Audio-7B 子图在级别 3 底部仅 7 个配对，级别 1 与级别 2 的增益分别为 40.5 个百分点与 41.3 个百分点，底部为 42 个配对与 46 个配对，估计不稳定。级别 3 按模态分化，两个图像模型保持 +52.5 个百分点与 +61.0 个百分点，3 个音频模型仅为 +13.0 个百分点至 +22.1 个百分点。

#### 分布与峰值受任务构成影响

分布上，VoiceBench 的 78.3% 集中在级别 1，CountBench 的 73.5% 集中在级别 2 且仅 2.2% 在级别 0，MathVista、MMStar 与 RealWorldQA 有 18.8%–26.6% 要到详细说明才通过。CountBench 占 Qwen2.5-VL-72B 级别 2 配对中的 361 个与 InternVL3-78B 中的 188 个，去掉后前者峰值仍在级别 2 为 +58.4 个百分点，后者峰值移到级别 3 为 +60.4 个百分点，相比级别 2 的 +57.8 个百分点。在 RealWorldQA 单个基准内，两个图像模型的最大增益都在级别 3，分别为 +64.2 个百分点相比 +49.3 个百分点与 +68.3 个百分点相比 +54.5 个百分点。配对比较只改变是否能看到完整媒体，不能把增益归于某个具体线索。

### 推理痕迹与复制面板揭示了哪些不确定性

为理解通过靠什么，原文对决定单模型级别的那次回答做双编码追踪，GPT-Luna 先抽观察与引文，Haiku 用同一本 22 个主题独立编码，只有两者指向同一证据的同一判断才算得到佐证。频率按每模型每问题计一次，可多主题共存。复制面板则检验换一组模型标签是否稳定，两者共同说明单题标签不宜直接用于删除。

下图为 8 个代表性主题随单模型最终级别的变化，列分母为该级别已评审的模型与问题对数。

![原论文 Figure 4：Themes supported by both coders in the response that determined a text-only model’s level.](/audio-research-portal/images/papers/2612.18841/figure-4-29111e264105160f.png)

*论文图 4：决定级别那次回答中得到双编码佐证的主题分布热图（原论文 Figure 4）。*

图中级别 0 列分母为 22,216 对，其中猜测、先验与默认占 67.0%，缺失任务相关证据占 45.9%，级别 1 列分母为 51,836 对，其中知识或符号推理占 33.2%，级别 2 列分母为 14,301 对，其中直接使用陈述证据占 25.2%，描述性文本线索使用占 26.7%，级别 4 列分母为 15,588 对，其中无支持或冲突解读占 15.0%，答案或判分差异占 3.7%。直接使用在级别 2 比级别 4 更常见，原文完整 Table 11（本精简表未列出）的精确计数见下表。

| Theme Assessed All eligible | Level 0 22,216 22,254 | Level 1 51,836 51,877 | Level 2 14,301 14,313 | Level 3 6,357 6,374 | Level 4 15,588 15,630 |
| --- | --- | --- | --- | --- | --- |
| Direct use of stated | 50 (0.2%) | 487 (0.9%) | 3,604 (25.2%) | 848 (13.3%) | 456 (2.9%) |
| evidence |  |  |  |  |  |
| Descriptive-text cue use | 0 (0.0%) | 9 (0.0%) | 3,814 (26.7%) | 1,291 (20.3%) | 403 (2.6%) |
| Guessing, priors and | 14,874 (67.0%) | 4,627 (8.9%) | 1,815 (12.7%) | 433 (6.8%) | 2,797 (17.9%) |
| defaults |  |  |  |  |  |
| Unsupported or conflicting | 1,808 (8.1%) | 1,211 (2.3%) | 765 (5.3%) | 228 (3.6%) | 2,333 (15.0%) |
| interpretation |  |  |  |  |  |

下表为精简子表，保留主题、级别 0–4 的占比，原文完整 Table 11（本精简表未列出）另有 22 个主题的全部行。表中直接使用陈述证据在级别 2 为 3,604 个占比 25.2%，在级别 4 为 456 个占比 2.9%，猜测、先验与默认在级别 0 为 14,874 个占比 67.0%，在级别 1 为 8.9%，无支持或冲突解读在级别 4 为 15.0%，在级别 1 仅 2.3%。级别 2 是首次用短说明通过，级别 4 是看完两档说明仍失败，两者说明长度与结局同时变化，故只能做描述性比较。下表进一步按图像基准拆分同一编码。

| Theme Assessed All eligible | MathVista 4,950 4,960 | MMMU-Pro 7,685 7,728 | MMStar 7,437 7,457 | RealWorldQA 3,821 3,824 | CountBench 2,454 2,455 |
| --- | --- | --- | --- | --- | --- |
| Direct use of stated | 82 (1.7%) | 75 (1.0%) | 532 (7.2%) | 442 (11.6%) | 1,478 (60.2%) |
| evidence |  |  |  |  |  |
| Descriptive-text cue use | 100 (2.0%) | 309 (4.0%) | 1,080 (14.5%) | 649 (17.0%) | 1,233 (50.2%) |
| Guessing, priors and | 1,394 (28.2%) | 1,755 (22.8%) | 2,394 (32.2%) | 1,924 (50.4%) | 187 (7.6%) |
| defaults |  |  |  |  |  |
| Unsupported or conflicting | 551 (11.1%) | 904 (11.8%) | 924 (12.4%) | 409 (10.7%) | 25 (1.0%) |
| interpretation |  |  |  |  |  |

图像基准精简子表中，直接使用陈述证据在 CountBench 为 1,478 个占比 60.2%，在 MMMU-Pro 仅 75 个占比 1.0%，描述性文本线索在 CountBench 为 50.2%，在 MathVista 仅 2.0%，原文完整 Table 13（本精简表未列出）另有音频基准与全部主题。复制面板在 20,400 个双方面板均有效的匹配问题上复现中位数 16,532 个占比 81.0%，差 1 以内 18,909 个占比 92.69%，按 10 个基准等权后降至 78.79%，全量 22,160 个问题的上下界为 74.60%–82.55%，平均级别主面板为 1.378，复制面板为 1.434，配对差为 -0.056，95% 区间为 [-0.067，-0.046]。至少一个未胜出项是 MMMU-Pro 复制面板的级别 4 升至 20.0%，而主面板在匹配集上为 14.6%，且缺失的 372 个 MMMU-Pro 问题中主面板级别 4 高达 31.7%，缺失本身影响比较。

### 边界、代价与复现前提如何理解

级别记录的是一个纯文本面板在一种文本化描述下能答对什么，所有 5 个模型看到同一组说明，即使说明漏掉细节或引入对象也可能一致同意。提示在基准材料上开发，两个 DeepSeek 变体同源， Gemini 3.1 Pro 写说明、 Gemini 3.1 Flash Lite 做光学字符识别与开放答案判分，同一家族的误差可能相关。无独立人工判分时，无法估计裁判的错误率及其对级别的影响，开放答案的模型裁判与人工听测不可等同。

#### 早停与覆盖带来哪些偏差

模型首次通过即停，更高档不再测试，因此级别只反映最低充分的文本量，而不反映更高档是否也充分。主面板的生成上限为先 4,000 个输出字符、重试时 16,000 个字符，Kimi 为 16,000 个字符起步，复制面板重试设 300 秒上限。输出上限不一且部分生成记录缺失，会让个别模型的级别缺失，全量 110,800 次模型级别测量中有 352 次缺失，留下 250 个问题没有中位数。

覆盖也因基准和模型而异。每种多模态比较只覆盖有两个可用判分的问题， Kimi-Audio 仅 244 对且在级别 3 上只有 7 对，估计很不稳定， InternVL3 仅覆盖约 50% 的图像条目。 VoiceBench 有 10,612 个条目，占审计总量的 47.9%，但因开放答案判分未完成而没有配对比较。按问题重抽样会低估同一图像或录音下条目相关，以及跨口音或跨版本重复提示带来的不确定性，附录 B.2 讨论了两种 MMAU 版本共享 623 个完全相同条目时的总体变化。

增益峰值还随基准组合而移。两个视觉模型在级别 3 上仍保留 52.5 个百分点与 61.0 个百分点的增益，而 3 个音频模型在该档仅为 13.0 个百分点至 22.1 个百分点。 CountBench 在 Qwen2.5-VL-72B 的 950 个级别 2 配对中占 361 个，剔除后峰值仍在级别 2，而 InternVL3-78B 剔除后峰值移至级别 3。在 RealWorldQA 上，两个视觉模型均在级别 3 达到最大增益，汇总峰值会掩盖这种构成效应。

#### 工程选型与复现需要什么

原文建议按级别报告准确率，不建议按单题级别直接删除条目，因为复制面板在 20,400 个匹配问题上仅复现 81.0% 的中位数，约五分之一标签会随面板改变。若把 10 个基准等权平均，一致率降至 78.79%，把 1,760 个未匹配问题分别按全对或全错计入，全库一致率界为 74.60% 至 82.55%。单题过滤会把面板差异误读为问题属性，分层报告则保留了这种不确定性。

面板构成的影响经过敏感性检验。十个模型对的加权卡帕在 0.590 至 0.727 之间，两个 DeepSeek 变体之间最高为 0.76，跨家族为 0.66 至 0.70。复制面板采用 5 个本地部署模型，关闭深度推理或设为低强度，覆盖 20,447 个问题。主面板与复制面板的均值分别为 1.378 与 1.434，配对差为 -0.056，标签随面板小幅漂移。

编码分析属于探索性，2 名编码者可能共享误差。一路编码先抽取带引文的观察，另一路独立套用同一套 22 个主题编码，再由单独调用核验同主题候选是否指向同一证据且有引文支撑，同主题候选中 90.02% 通过证据复核。佐证的引文能证明模型写了什么，但要验证细节是否导致答案，需在文本中直接改动该细节，仅看引文不能建立因果。

轨迹佐证显示档位含义不同。级别 0 的 22,216 个已复核模型问题对中有 67.0% 带有猜测或先验痕迹，级别 2 的 14,301 个对中有 25.2% 直接使用陈述事实，26.7% 使用描述性文本线索，而级别 4 的 15,588 个对中这两类仅为 2.9% 与 2.6%。在 2,845 个级别 4 问题中，36.8% 出现无支撑或冲突解释，19.0% 缺失关键证据，11.9% 涉及参考或判分存疑，三类重叠且不能定责。

发布物为逐题级别与逐模型结果，附录 F 给出目录，表格与配对增益均给出基于问题自助抽样的区间估计。复现需按附录重建四档输入与双顺序判分，即同一问题在原始顺序与固定打乱顺序下都答对才算通过，开放答案由低成本裁判在不见媒体与推理过程的条件下比对。所给材料未见可直接运行的系统说明，重建时须保持题面标识唯一、缺失标签保留为空并如实传递中位数。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音侧以录制问题与环境声为对象，识别用 Whisper large-v3，短说明上限 25 个词，详细说明目标 200 个词，上限 1,600 个分词，音频摘要由 Qwen3-32B 生成，采样率与帧率等信号规格原文未披露
- **训练与评测数据**：10 个基准共 22,160 个条目，VoiceBench 10,612 个，Clotho-AQA 2,057 个，MMAU 2,000 个，MMAR 1,000 个，MuChoMusic 1,141 个，MathVista 1,000 个，RealWorldQA 765 个，CountBench 491 个，MMStar 1,500 个，MMMU-Pro 1,594 个，其中 21,910 个得到有效中位数，9 个基准配对 17,757 对共 35,514 答案
- **算力与训练耗时**：主面板以高推理投入运行 5 个开源权重模型，复制面板在 A100 上以关闭思考或低投入运行，图像多模态中 InternVL3-78B 需 4 张 A100，Kimi-Audio-7B 为单样本处理，其余步数与耗时原文未披露
- **核心超参数与配置**：无模型训练阶段，推理侧初始输出上限 4,000 个分词，重试 16,000 个分词，Kimi 初始 16,000 个分词，短说明上限 25 个词，详细说明目标 200 个词，判分要求两种选项顺序都答对
- **推理速度与部署开销**：延迟与吞吐原文未披露，Kimi-Audio-7B 覆盖约 5% 音频条目得到 244 对，InternVL3-78B 覆盖约 50% 图像条目得到 2,507 对，级别 3 在前者仅 7 对，估计不稳定
- **开源产物与协议状态**：原文称发布逐题级别与逐模型结果，附录 F 给出目录与执行记录，所给材料未见代码可运行状态与权重下载地址的逐项说明，不做已公开断言
- **附录与补充材料要点**：所给材料可见附录 A 至 D 与 F，A 对比难度与模态依赖研究，B 给出一致性权重与提示版本及覆盖，C 至 D 给出 22 个主题编码与佐证率，F 为逐题目录与配对增益区间及分基准结果

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.18841v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 21910 个有效中值问题中定位 19.4% 为 Level0，VoiceBench78.3% 集中 Level1 而 CountBench73.5% 集中 Level2，分布可核对。

- 核心优势：Qwen2.5-VL-72B 在 Level2 从无媒体 12.2% 升至有图 81.2%，增益 68.9 个百分点 95% 区间 65.7-72.2，汇合区间 36.6-68.9 高于两端 4.9-21.8。

- 核心优势：复现面板在 20400 匹配题上精确一致 81.04% 即 16532/20400，均值差 -0.056 分层自助区间 -0.067 至 -0.046，提示不宜单题过滤。

- 主要短板：五模型共享同一套机器描述可共同遗漏或幻觉，且 Gemini 同时承担描述 OCR 与判分致误差可能相关，提示在基准材料上开发。

- 主要短板：无人工主观听测仅用模型法官判分且无独立人工判分无法估计误差，Kimi-Audio 的 Level3 仅 7 题估计噪声大，372 缺失题中主面板 Level4 达 31.7% 缺失非随机。

- 主要短板：摘录未给出代码仓库下载地址与许可证及自有权重链接，附录 F 每题级别声称发布但无验证可达的作者产物链接，仅第三方引用可达。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
