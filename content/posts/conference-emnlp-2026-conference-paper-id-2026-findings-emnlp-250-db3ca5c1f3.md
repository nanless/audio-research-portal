---
title: "Speech-XL: Towards Long-Form Speech Understanding in Large Speech Language Models"
date: 2026-12-01
draft: false
description: "针对长语音序列过长导致自注意力二次开销与键值缓存膨胀的问题， Speech-XL 用区间交错的语音摘要标记把原声学键值替换为紧凑代理并以课程学习从 2× 渐进到 8× ，在 AudioMarathon 上以 48.9 分接近无压缩上界 51.6 分且在 10 分钟推理时计算量降至对照约 60% ，代价是预训练仅 10,000 小时致总分仍远低于 70.5 分且极高压缩损伤逐词转写。"
tags: ["课程学习", "指令微调", "语音属性识别", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音摘要标记如何让大语音语言模型听懂十分钟长音频"
paper_digest_original_title: "Speech-XL: Towards Long-Form Speech Understanding in Large Speech Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.250"
paper_digest_workbench_source_sha256: "4000f115a38d959fe28b9e02889bba4d7c50c78da74f70824fbab960f11fd449"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.250/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.250.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "口语理解"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长语音序列过长导致自注意力二次开销与键值缓存膨胀的问题， Speech-XL 用区间交错的语音摘要标记把原声学键值替换为紧凑代理并以课程学习从 2× 渐进到 8× ，在 AudioMarathon 上以 48.9 分接近无压缩上界 51.6 分且在 10 分钟推理时计算量降至对照约 60% ，代价是预训练仅 10,000 小时致总分仍远低于 70.5 分且极高压缩损伤逐词转写。"
paper_digest_reader_sections: [{"heading":"长语音为何让端到端大语音语言模型同时撞上长度与显存墙","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段对齐加压缩的全景流程与双适配器骨干改动","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语音摘要标记如何把区间冗余蒸馏进键值对并丢弃原声学键值","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"域外马拉松精度在何种数据前提下接近无压缩上界","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"域内长语音识别保真与十分钟推理的显存算力走势","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"压缩算子与课程进度的消融归因及高倍率外推行为","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["TMCC, College of Computer Science, Nankai University","Alibaba Group"],"name":"Haoqin Sun"},{"affiliations":["Alibaba Group"],"name":"Chenyang Lyu"},{"affiliations":["TMCC, College of Computer Science, Nankai University"],"name":"Shiwan Zhao"},{"affiliations":["Alibaba Group"],"name":"Xuanfan Ni"},{"affiliations":["Alibaba Group","University of Exeter"],"name":"Xiangyu Kong"},{"affiliations":["Alibaba Group"],"name":"Longyue Wang"},{"affiliations":["Alibaba Group"],"name":"Weihua Luo"},{"affiliations":["TMCC, College of Computer Science, Nankai University"],"name":"Yong Qin"}]
paper_digest_abstract_sha256: "bd1ae846f2a6f354f10d01c71ccb212a36bcf8e7bdf60eddb7fda73a772c5b30"
paper_digest_sidecars: {"citation.bib":{"sha256":"4e92a69d42fe4de62aed80a6016c4208402a60d1f4c076ae0258a24da8688a91","url":"/audio-research-portal/client/papers/2026-12-01/conference-db3ca5c1f3d86d3fbec5435d/citation.bib"},"citation.json":{"sha256":"9e8ea84f3f372e440dfb176f229191c51b898c9c138057ef41ad8b268647da2e","url":"/audio-research-portal/client/papers/2026-12-01/conference-db3ca5c1f3d86d3fbec5435d/citation.json"},"citation.ris":{"sha256":"94fcac9a81f2fd86c336103c510a51b5191c3807738aa3d52d315265a968d475","url":"/audio-research-portal/client/papers/2026-12-01/conference-db3ca5c1f3d86d3fbec5435d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e447154804bb49654e92195ecdaa0dcb62d3b98fc79ddf3811781907a2e0b41e","url":"/audio-research-portal/client/papers/2026-12-01/conference-db3ca5c1f3d86d3fbec5435d/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.250"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.250"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.250"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.250/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.250.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f1117ff2c68494ee9fcb82bb5d6e517ff913ebe5a06f522af2ed457aee3394c3"
paper_digest_api_reader_plan_sha256: "829b393137f63bfcf195833ec89d13dd8f6b7c969409917e48a93b31c1b6c750"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "435d072557a64ccd529174bed8d643c8c091c261dbaebdc3b118554d6bdd5069"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "512a7080e9fc90e1389c0efe6988cae8d756b2f6bf1bbbda81c5035a45fedefe"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "01d1926d86e2aa5cd18b84006fefc2ae1876595735b4e0ff6d86ee6d49900ce6"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e955c870f9dc4f837967dbe46cad0a1c5e224bc9431c03c3ba2a79308d733787"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"method","id":"method.instruction-tuning","label":"指令微调"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "课程学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语音摘要标记如何让大语音语言模型听懂十分钟长音频

> 英文题目：*Speech-XL: Towards Long-Form Speech Understanding in Large Speech Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.250`
> DOI：`10.18653/v1/2026.findings-emnlp.250`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.250/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.250.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[指令微调](/audio-research-portal/papers/?concept=method.instruction-tuning)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Haoqin Sun：TMCC, College of Computer Science, Nankai University；Alibaba Group
- Chenyang Lyu：Alibaba Group
- Shiwan Zhao：TMCC, College of Computer Science, Nankai University
- Xuanfan Ni：Alibaba Group
- Xiangyu Kong：Alibaba Group；University of Exeter
- Longyue Wang：Alibaba Group
- Weihua Luo：Alibaba Group
- Yong Qin：TMCC, College of Computer Science, Nankai University

## 📌 核心摘要

**问题与瓶颈：** 面向 1 分钟至 10 分钟长语音的端到端理解需要从连续声学特征直接得到转写、推理与说话人属性等文本结论。现有大语音语言模型多限于 30 秒以内短片段，根本原因在于语音帧率远高于文本且相邻帧高度冗余，Transformer 自注意力呈序列长度二次复杂度，键值 (key-value, KV) 缓存随长度线性增长，导致显存与时延难以承受。若退回先转写后接文本大模型的级联路线，中间文本会丢弃情感、韵律与环境等副语言线索，而直接利用连续特征或离散音频词元的端到端模型仍基于稠密高分辨率序列，长时建模依然未解决。

**核心思路与方法架构：** 与保留全部适配器词元的无压缩上界模型相比，实质增量是在大语言模型 (Large Language Model, LLM) 中引入可学习的语音汇总令牌 (Speech Summarization Token, SST)。Whisper-small 编码器输出经双适配器桥接后形成稠密语音词元序列，论文将其切分为长度为 512 的区间，每隔 α 个语音词元插入 1 个 SST，α 取 2、4、8 等压缩比。模型顺序编码各区间，编码完成后仅保留 SST 在每一层的 KV 状态并卸载原语音词元的 KV 状态，后续区间只以累积 SST 状态为代理进行条件计算，从而缩短有效序列并保留语义与副语言信息。语义适配器为 2 层卷积下采样 4 倍加 2 层线性映射，声学适配器为带 64 个可训练查询向量的 2 层 Q-former，主干为 Qwen2.5-7B-Instruct 模型，训练分三阶段并在第三阶段用由易到难的课程学习先学低压缩再学高压缩，直击冗余 KV 与注意力稀疏的根因。

**关键实验与核心代价：** 在 1 分钟至 5 分钟的 AudioMarathon 基准上，Speech-XL 总体得分为 48.9 分，低于 Qwen2.5-Omni-7B 模型的 70.5 分，也低于同骨干无压缩上界模型的 51.6 分，作者将其归因于约 10,000 小时与数十万至数百万小时预训练数据量的差距而非压缩损失。聚焦人类语音时语音内容抽取得分为 67.6 分，与上界仅相差 1.2%，说话人信息建模与上界仅相差 1.4%，在 4× 统一压缩比下语音内容抽取为 67.4 分，高于平均池化的 62.8 分和相似度剪枝的 62.3 分，总体 48.3 分与上界 51.6 分差距最小。长语音域内词错率 (word error rate, WER) 越低越好，Speech-XL 为 11.4，低于 Whisper 模型的 17.0，接近上界的 11.0。10 分钟推理时前向计算量仅约为竞品的 60%，内存增长平滑而非阶跃式。课程消融中完整模型总体 48.9 分，高于固定 8× 训练的 47.5 分和无课程的 48.4 分，但 16× 未微调直接外推时自动语音识别显著下降，表明极高压缩仍以细粒度声学损失为代价。本任务为理解而非生成，故无人工主观听测及 UTMOS 等神经代理指标对比。

**适用边界与深读导览：** 结论成立前提是以英语人类语音为主且覆盖转写与说话人等任务，对训练未覆盖的非语音事件、音乐与声景分类较弱，总体排名第八而剔除未覆盖类别后升至第六，多语言、代码转换、低资源与流式场景尚未验证。深读时可对照下方方法概述理解区间划分与 KV 卸载公式，对照实验结果核对压缩与课程消融表以及效率曲线，从而判断高压缩在自身长语音任务中的取舍。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长语音为何让端到端大语音语言模型同时撞上长度与显存墙

近年来大语音语言模型把语音编码器与大语言模型的推理能力连接起来，在语音识别与翻译等短音频任务上表现突出，代表工作包括 Whisper、Qwen-Audio 与 Audio-Flamingo 等。这类模型通常只处理 30 秒以内的短片段，输入是原始波形，输出是转写文本或问答推理。短时长下自注意力与键值缓存开销尚可接受，端到端建模能同时利用语义与副语言线索。

从信号角度看，相同语义内容的语音标记通常比文本标记长数倍，原因是帧率高且声学结构冗余，相邻帧常编码相似内容。原文观察指出，这种冗余会在键值缓存中堆积大量近似重复条目，而注意力图谱显示只有少量子集被频繁查询。输入输出定义因此很清晰，输入是数分钟原始语音，输出是内容抽取、分类与说话人建模等多任务答案，瓶颈在于如何去掉重复又不丢关键线索。

困难来自 Transformer 的计算剖面，自注意力复杂度随序列长度二次增长，键值缓存随长度线性增长，音频变长时显存占用与推理延迟会迅速变得难以承受。实践中多数现有模型被限制在约 30 秒的片段，朴素地把高分辨率稠密序列直接喂给模型在计算上极具挑战。这里朴素扩展是指不做任何压缩或驱逐，必然同时撞上长度与显存两面墙。

已有两条主流路线各有具体瓶颈，级联流程先把语音转写为文本再交给文本大语言模型，中间文本表示会丢弃情感、韵律与环境等副语言和声学线索。端到端路线直接以连续特征或 SoundStream 等离散音频标记为条件，避免了文本瓶颈，但仍操作在稠密高分辨率序列上，实际仍是短上下文，长语音理解长期未被充分探索。本文要解决的正是在不退回纯文本中介的前提下扩展端到端模型。

为此原文提出区间摘要思路，把长音频切分为长度为 512 的区间，每个区间按压缩比均匀穿插语音摘要标记，满足 \(k_i = w_i / \alpha_i\)，编码完一个区间只保留摘要标记的键值状态并卸载原始语音标记的键值状态，后续区间直接以累积摘要状态为条件继续编码。训练分 3 段推进，先做语音识别对齐语义，再做问答调优感知副语言，最后在长语音上从 2 倍、 4 倍低倍率渐进到 8 倍高倍率，让摘要标记先学会保真再挑战高倍压缩。

### 三阶段对齐加压缩的全景流程与双适配器骨干改动

与最近的双适配器基线相比， Speech-XL 的实质改动是新增可学习的语音摘要标记压缩，而不是换掉整个骨干。骨干仍用 Qwen2.5-7B-Instruct ，编码器用 Whisper-small ，桥接用双适配器，语义适配器是 2 层卷积下采样率 4 加 2 层线性投影，声学适配器是 2 层 Q-former 配 64 个可学习查询向量，专门从编码器中间态抽取音色与环境。这种保留加新增的设计让语义与声学两路标记先对齐，再被摘要标记压缩。

完整流程分三阶段，第一阶段做语音识别语义对齐，第二阶段做问答模态对齐以细化语境与语言描述的融合，第三阶段做长语音压缩。参数冻结边界清晰，第一阶段冻结语音编码器与大语言模型，只优化语义适配器，第二阶段联合微调语义与声学适配器，第三阶段对编码器、双适配器与带压缩的大语言模型做全参数微调。上界模型与 Speech-XL 同骨干同数据同流程，只是在推理时禁用压缩并保留全部标记。

要一次看清前两阶段的分工，建议先读下面这张原图再进入压缩细节。左面板是第一阶段语音识别，右面板是第二阶段问答，图例用雪花表示冻结，用火焰表示可训练，浅橙为文本标记，浅蓝为语义标记，浅绿为声学标记。请沿箭头看提示词经分词器与波形经编码器到适配器再到大语言模型的汇合位置，注意两阶段在适配器数量与提示词上的差别。

[![原论文 Figure 1：Training process of our Speech-XL framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/48812088207c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/48812088207c/figure-1.png)

*论文图 1：前两阶段对齐流程：左侧语音识别只训练语义适配器，右侧问答联合训练语义与声学适配器（原论文 Figure 1）。*

像素显示，左图提示词为 Please transcribe the audio ，经大语言模型分词器得到 3 个文本标记，波形经冻结语音编码器到可训练语义适配器得到 3 个语义标记，两路同进冻结大语言模型输出 5 个转写标记。右图提示词换为 What can you hear from the audio ，新增可训练声学适配器输出 3 个声学标记，与语义标记、文本标记 3 路并行进入大语言模型输出回答。两图大语言模型均为冻结，编码器均为冻结，差别只在第二阶段同时训练两个适配器，为后续压缩保留了副语言通道。

### 语音摘要标记如何把区间冗余蒸馏进键值对并丢弃原声学键值

#### 区间切分与键值置换

压缩从切分开始，设语音标记序列为 X ，按切分思想分成 N 个区间，每区间长度记为 wi ，原文固定取 512 。每个区间按压缩比 αi 均匀交错 ki 个语音摘要标记，满足 \(k_i = w_i / \alpha_i\) ，即每 αi 个语音标记后追加一个摘要标记。以示例说明，若 αi 取 4 ，则 512 个标记对应 128 个摘要标记，若取 8 则对应 64 个。原文未披露采样率与帧率，因此无法把 1 秒音频换算为精确帧数，这里只能以区间长度与压缩比推演张量收缩比例，未披露维度如实说明不编造。

大语言模型逐个区间顺序编码，编码完第 i 个区间后，只保留其摘要标记的键值状态作为压缩表示，卸载原高密度语音标记的键值。当编码第 i ＋ 1 个区间时，模型直接以累积的前序摘要键值作为代理，代替原始语音键值。这种置换把后续层看到的有效序列大幅缩短，同时保留显著语义与副语言线索。直觉是相邻帧高度冗余，注意力本就稀疏，用少数高密度代理足以支撑长程推理。

下面这张原图是理解置换的关键，左侧画出从波形到回答的纵向堆叠，右侧放大三步代理逻辑。请先看左侧提示词经分词器与波形经编码器到双适配器再到区间切分，最后进入带摘要压缩的大语言模型输出回答的纵向箭头。再看右侧第一步区间内交错、第二步以后续区间以前序摘要为条件、第三步用摘要代理生成回答的三组虚线，体会有效序列如何被缩短。

[![原论文 Figure 2：Training process of our Speech-XL framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/48812088207c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/48812088207c/figure-2.png)

*论文图 2：第三阶段压缩流程：区间切分后交错摘要标记，保留其键值并卸载原语音键值（原论文 Figure 2）。*

像素显示，左侧底部波形进入可训练语音编码器，分别经可训练声学适配器得到 3 个浅绿标记、经可训练语义适配器得到 3 个浅蓝标记，与经分词器得到的 2 个浅橙文本标记一起进入区间切分，虚线框内可见声学、语义标记中每 2 个后插入一个斜纹摘要标记。右侧第一步把每 2 个浅绿块后插一个斜纹块记为区间 i ，第二步用区间 i 的 2 个斜纹块为条件编码区间 i ＋ 1 ，第三步用两个区间的斜纹块代理生成 3 个浅橙回答标记，虚线箭头标出注意力代理方向。

#### 课程进度与自回归目标

只训高压缩比并不稳定，激进压缩易伤识别精度与长程推理，因此第三阶段用课程学习动态调整压缩比。早期用 2× 与 4× 保留较多摘要标记，提供细粒度声学语义锚点以降低学习难度并防止梯度崩塌，后期扩到 8× 迫使摘要标记在更长跨度提取关键特征。生成侧给定全部区间摘要代理与提示词，自回归最小化目标序列负对数似然。原文未披露分块前瞻窗口、缓存实现与 RTF 具体数值， 16× 仅做直接推理未微调。

### 域外马拉松精度在何种数据前提下接近无压缩上界

#### 评测协议与公平性前提

评测协议要先讲清公平性，域外基准 AudioMarathon 覆盖 1 分钟至 5 分钟音频， 10 个子任务归为内容抽取、音频分类与说话人建模三维度，分数越高越好。上界模型与 Speech-XL 同编码器、同双适配器桥、同 Qwen2.5-7B-Instruct 骨干、同训练数据与流程，唯一差别是禁用摘要压缩并保留全部标记。训练仅用约 10,000 小时英语与 127 小时人声，未含非语音内容，而对照大模型预训练达数十万至数百万小时， LongSpeech 域内评测中 Speech-XL 还经过微调而对照多为零样本，比较时须打折。

下表是统一 4× 压缩比下的公平对比，同架构同数据比较平均池化、最大池化、相似度剪枝与 Speech-XL ，列为内容抽取、说话人建模、音频分类与总平均四项，方向均为越高越好。上界作为未压缩参照同列展示，便于判断压缩损失占总差距的多大比例。精简展示即完整原表，未裁剪行列，研读时请注意上界不属于压缩组。

| Model | SCE | SIM | AC | Overall |
| --- | --- | --- | --- | --- |
| Avg Pooling | 62.8 | 39.4 | 34.3 | 45.3 |
| Max Pooling | 53.6 | 40.6 | 34.0 | 42.5 |
| Similarity | 62.3 | 40.8 | 35.2 | 45.9 |
| Speech-XL | 67.4 | 41.3 | 38.4 | 48.3 |
| Upper-bound | 68.8 | 43.4 | 43.1 | 51.6 |

数字显示，压缩组内 Speech-XL 四列均为最高，分别为 67.4 、 41.3 、 38.4 与 48.3 ，内容抽取超平均池化 4.6 个百分点，超相似度剪枝 5.1 个百分点。但全表最高仍是上界 68.8 、 43.4 、 43.1 与 51.6 ， Speech-XL 与上界在内容抽取仅差 1.4 ，总分差 3.3 ，说明每标记信息密度提升后细粒度词错误与粗粒度总结能力基本保留。最大池化在内容抽取仅 53.6 ，明显掉队，音频分类一列压缩组与上界差距最大，暗示非语音泛化仍是短板。

#### 排名像素与数据覆盖短板

只看平均数容易忽略排名与口径差异，建议结合下面这张三面板条形图一起读。左为内容抽取，中为说话人建模，右为两者合并，橙色为上界与 Speech-XL ，蓝色为外部模型，纵轴为分数，横轴为模型。请先看左图前 4 名的顺序，再看中图两者居中的位置，最后看右图合并口径与总分口径的区别，避免把不同口径的数字混为一谈。

[![原论文 Figure 3：(a) shows the ranking for the Speech Content Extraction task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/48812088207c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/48812088207c/figure-3.png)

*论文图 3：三组条形排名：内容抽取、说话人建模及两者合并，橙色为上界与 Speech-XL（原论文 Figure 3）。*

像素显示，左图内容抽取前 2 名为 Qwen2.5-Omni-7B 与 Gemini-2.5-Flash ，上界约 68.8 紧随其后， Speech-XL 以 67.6 位列其后，若不计上界则为外部第三，与上表 4× 下 67.4 不同源于最终模型设置不同，原文分别报告。中图说话人建模上界约 43.4 ， Speech-XL 约 42.0 居中，与课程表 42.0 一致。右图两者合并上界约 56.1 ， Speech-XL 约 54.7 ，而含音频分类的总分原文报告为 48.9 对 51.6 ，对照最强 70.5 ，剔除未覆盖非语音后排名从第八升至第六。全程无人工听测，均为任务精度，原文未报告方差与置信区间。

### 域内长语音识别保真与十分钟推理的显存算力走势

#### 域内识别的保真核查

域内基准 LongSpeech 最长达 10 分钟，任务含内容分离、情感分析、说话人计数、摘要与时间定位，指标含数值精度、解析后精度、严格与宽松准确率及 ROUGE-1 、 ROUGE-2 与 ROUGE-L ，越高越好。需要强调的前提是 Speech-XL 在该集训练集上微调过，而 AudioFlamingo3 、 Voxtral 等对照多为零样本，因此域内领先部分来自数据适配，不能直接等同于泛化能力，附录细表进一步拆了多维度但口径与域外不同。

下表是 LongSpeech 上的语音识别词错误率对比，列为模型与词错误率两项，方向越低越好。精简展示即完整原表，含 Whisper 、 Kimi-audio 、 AudioFlamingo3 、 Voxtral 、 DashengLM 、 Qwen2-Audio 6 个外部基线及 Speech-XL 与上界，便于判断压缩是否损伤逐词转写。

| Model | WER |
| --- | --- |
| Whisper(Radford et al., 2023) | 17.0 |
| Kimi-audio(Ding et al., 2025) | 51.2 |
| AudioFlamingo3(Goel et al., 2025) | 34.5 |
| Voxtral(Liu et al., 2025) | 27.5 |
| DashengLM(Dinkel et al., 2025) | 35.5 |
| Qwen2-Audio(Chu et al., 2024) | 29.9 |
| Speech-XL | 11.4 |
| Upper-bound | 11.0 |

数字显示，上界 11.0 最低， Speech-XL 以 11.4 紧随其后，仅差 0.4 ，远优于 Whisper 的 17.0 、 Voxtral 的 27.5 与 Kimi-audio 的 51.2 。在外部基线中 Speech-XL 最低，但全表最优仍是上界，说明摘要机制在大幅压缩下保留了丰富声学语义信息。结合原文低词错误率的判断，压缩损失很小，但零样本对照前提意味着该结论仅在域内微调条件下成立。

#### 显存与算力的像素走势

精度接近上界是否有代价，要看下面这张显存与算力随时间变长的双面板折线图。左图纵轴为显存，标注 1e1 ，右图纵轴为 TFLOPs ，标注 1e2 ，横轴均为 1 分钟、 3 分钟、 5 分钟与 10 分钟，蓝色实线为 Speech-XL ，橙色虚线为 Qwen2.5-Omni-7B 。请先看两条线随时间变长的斜率，再看 10 分钟处两线的垂直差距，体会压缩对长序列的缓解作用。

[![原论文 Figure 4：Comparison of the memory usage and the forward FLOPs between ours and Qwen2.5-Omni-7B.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/48812088207c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/48812088207c/figure-4.png)

*论文图 4：显存与计算量随音频变长走势： Speech-XL 增长平缓，对照陡增（原论文 Figure 4）。*

像素显示，随音频变长，橙色虚线呈阶梯式陡增，蓝色实线保持平缓，差距在 10 分钟处最大。右图 10 分钟时蓝色约为橙色的 60% ，与原文约 60% 的表述一致，左图显存同样显著更低。原文将其解释为摘要标记把长音频变为精炼序列，既缩短计算序列又缓解注意力稀释。原文未给出具体显存数值、延迟与 RTF ，只能确认趋势而无法核算绝对部署成本。

### 压缩算子与课程进度的消融归因及高倍率外推行为

消融在 AudioMarathon 上进行，压缩算子对比统一用 4× ，课程对比则看随机比率与渐进策略的影响，指标仍是内容抽取、说话人建模、音频分类与总平均，越高越好。所有对比同架构同数据，唯一变量是压缩方式或训练进度，因此差异可归因于算子本身。上界继续作为未压缩参照，但不参与压缩组排名，研读极值时须先排除该行。

下表是课程学习的消融，首行为无随机比率即全程固定 8× ，次行为无课程渐进即去掉由易到难，末行为完整 Speech-XL ，列与主表一致。精简展示即完整原表，未裁剪行列，重点看内容抽取与总分是否因渐进而提升，并注意音频分类一列是否存在例外。

| Model | SCE | SIM | AC | Overall |
| --- | --- | --- | --- | --- |
| w/o random ratio | 63.8 | 40.9 | 37.7 | 47.5 |
| w/o curriculum learn | 64.7 | 41.0 | 39.6 | 48.4 |
| Speech-XL | 67.6 | 42.0 | 39.4 | 48.9 |

数字显示，完整模型在内容抽取 67.6 、说话人 42.0 与总分 48.9 三列最优，较无随机比率的 63.8 提升 3.8 个百分点，较无课程的 64.7 提升 2.9 个百分点，总分分别提升 1.4 与 0.5 。但音频分类一列完整模型 39.4 略低于无课程的 39.6 ，是明确未胜出项，说明渐进课程主要利细粒度语义抽取与说话人建模，对粗粒度音频分类增益有限。原文未报告方差与显著性，也未消融区间长度 512 与查询向量数 64 的影响。

原文还报告了 2× 、 4× 、 8× 到 16× 的保持率走势，实线为含语音识别的总分，虚线为剔除语音识别后的分数。在 2× 到 8× 区间 Speech-XL 与上界差距微小且明显优于平均池化与相似度剪枝， 8× 时仍保持高位，而对照下降更快。外推到未见过的 16× 时直接推理不微调，含语音识别的总分明显下降，但剔除语音识别后仍有效保留性能，说明极高压缩主要损伤逐词转写而保留了概要级理解，课程带来的泛化与鲁棒性在此得到体现。

### 假设边界、复现前提与工程选型建议

长语音理解的困难在于语音序列远长于同义文本，自注意力计算量随长度二次增长，键值缓存随长度线性增长，现有端到端模型多被限制在 30 秒左右的短片段。级联转写再交由文本模型处理虽能延长上下文，却会丢弃情感、韵律与环境等副语言线索。本文利用相邻帧高度冗余与注意力稀疏的观察，将长序列切分为长度为 512 的区间，在每个区间按压缩比均匀插入语音摘要标记，区间编码完成后只保留摘要标记对应的键值状态并卸载原始语音标记，后续区间直接以已累积的摘要状态作为历史条件，从而缩短大语言模型实际看到的有效长度。

#### 双路桥接与三阶段学习分工

语义适配器由两层卷积与两层线性映射组成，卷积下采样率为 4，负责把语音编码器输出映射到文本嵌入空间，承担声学信号到语言含义的转写对齐。声学适配器采用两层查询变换模块并配备 64 个可训练查询向量，专门从编码器中间状态提取音色与环境线索，弥补纯语义通道对副语言信息的损失。两者分工明确，前者保内容，后者保细节，共同为大语言模型提供稠密但冗余的高分辨率输入，再由摘要标记在键值空间完成提炼。训练分为三步，第一步仅优化语义适配器做语音识别，第二步联合优化双适配器做语音问答，第三步联合优化编码器、双适配器与大语言模型学习压缩，压缩比由 2 倍、4 倍逐步扩大到 8 倍，16 倍则直接推理以检验泛化。

#### 评测设置与效率表现

域外评测采用时长为 1 分钟至 5 分钟的 AudioMarathon 基准，涵盖内容抽取、音频分类与说话人建模 3 个维度共 10 个子任务，要求模型在中等时长内兼顾细粒度感知与高层推理。域内评测采用最长为 10 分钟的 LongSpeech 基准，包含长文摘要、关键信息检索与长程推理等任务。上界模型与本文模型共享同一编码器、双适配器与 7B 量级指令骨干及训练数据，仅在推理时关闭摘要压缩并保留全部标记，以衡量压缩本身带来的差距。10 分钟推理时本文模型计算量仅为同量级开源模型的约 60%，显存增长曲线更为平缓，说明把冗余特征转化为高密度表示既缩短了计算序列，也缓解了长序列注意力分散。

当前训练聚焦人声，第一阶段采用 Emilia 约 10,000 小时英语语音做识别对齐，第二阶段采用共计 127 小时混合数据感知副语言线索，第三阶段采用 LongSpeech 训练集学习长程压缩，未覆盖非语音内容，因此音频分类维度差距大于内容抽取。高压缩比虽能处理超长输入，但仍可能丢失微妙韵律、停顿、说话人情绪与瞬态线索，多阶段流程依赖精心筛选的长语音数据与可观算力，区间长度与压缩档位均为人工设定，自适应压缩仍待探索。

从结果看，内容抽取得分接近上界，说明关键语义在高倍压缩下仍能保留，说话人建模处于中等水平，表明少量数据已能收敛到身份关键表示。评测以英语语音理解为主，多语、语码切换、低资源与流式场景尚未充分验证，复杂声学条件与域外非语音事件仍是后续需要拓展的方向，未来需以更多样音频语料补足细粒度声学与韵律感知，同时保持高压缩比下的记忆效率。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率与码率，披露区间长度为 512 个标记，压缩比覆盖 2× 、 4× 、 8× 与外推 16× ，语义适配器下采样率 4 ，声学适配器用 64 个查询向量，推理为区间序贯编码加自回归生成，原文未披露分块前瞻与缓存细节。
- **训练与评测数据**：第一阶段用 Emilia 数据集约 10,000 小时英语语音做语音识别对齐，第二阶段用 VCTK-Corpus 、 Accentdb 、 IEMOCAP 、 DailyTalk 与 VoxCeleb1 共 127 小时混合做问答以增强副语言感知，第三阶段用 LongSpeech 训练集做长上下文压缩，评测用域外 AudioMarathon 1 分钟至 5 分钟与域内 LongSpeech 最长 10 分钟。
- **算力与训练耗时**：全部实验在配备 8 × NVIDIA A800-80 GB GPU 的服务器上进行，三阶段每 GPU 批大小分别为 4 、 2 与 1 ，学习率分别为 5 × 10−5 、 1 × 10−4 与 1 × 10−5 ，原文未披露总步数与耗时。
- **核心超参数与配置**：语音编码器为 Whisper-small ，大语言模型骨干为 Qwen2.5-7B-Instruct ，语义适配器为 2 层卷积下采样率 4 加 2 层线性投影，声学适配器为 2 层 Q-former 配 64 个可学习查询向量，区间长度 512 ，课程压缩比从 2× 、 4× 渐进到 8× ， 16× 仅直接推理，优化目标为自回归负对数似然。
- **推理速度与部署开销**：原文未披露延迟、 TTFA 、 RTF 与显存具体数值，仅在对比图中显示随 1 分钟至 10 分钟增长， Speech-XL 的显存与前向 TFLOPs 增长平缓， 10 分钟时 TFLOPs 约为 Qwen2.5-Omni-7B 的 60% 且显存显著更低。
- **开源产物与协议状态**：本次核查未发现来源绑定且完成可用性验证的作者资源，原文未披露代码、权重、数据与演示的公开状态与下载方式，不可视为已开源或可直接运行。
- **附录与补充材料要点**：附录给出 LongSpeech 域内识别与内容分离等多任务细表，明确 Speech-XL 在该集微调而对照多为零样本，另声明人工智能工具仅用于语言润色，局限部分指出英语为主与高压缩信息损失。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.250`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.250/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.250.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.250`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以512长度区间划分与SST交错插入及KV卸载公式实现可学习的键值空间压缩，直击帧冗余与注意力稀疏根因。

- 核心优势：在4×统一压缩下语音内容抽取67.4分高于平均池化62.8分和相似度剪枝62.3分，且总体与上界差距最小。

- 核心优势：完整课程总体48.9分高于无课程48.4分和固定8×训练47.5分，并设同骨干无压缩上界51.6分以分离压缩损失。

- 主要短板：域内LongSpeech词错率对比中本文模型经该数据微调而多数基线为零样本，公平性受限原文已明确披露。

- 主要短板：整体为离线区间顺序编码未提流式因果约束，效率仅相对计算量与显存趋势而无实测RTF与延迟吞吐条件。

- 主要短板：总体48.9分低于Qwen2.5-Omni-7B的70.5分达21.6分，非语音音乐声景弱且仅英语多语言流式未验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
