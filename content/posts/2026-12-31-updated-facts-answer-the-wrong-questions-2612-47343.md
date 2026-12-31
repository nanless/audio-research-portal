---
title: "Updated Facts Answer the Wrong Questions: Knowledge Editing Across Text and Speech"
date: 2026-12-31
draft: false
tags: [音频问答, 评测协议, LoRA, 语音大模型, 语音]
categories: [论文速递]
description: "批量权重更新能让新答案跨文本与语音浮现，却常把它错绑到同一关系的其他主语并向外泄漏，评测必须同时检查可用性、主语指派与更新边界之外的行为。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.47343"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "更新事实为何答错主语：跨文本与语音的知识编辑"
paper_digest_original_title: "Updated Facts Answer the Wrong Questions: Knowledge Editing Across Text and Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.47343v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.47343v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.47343v1.pdf"
paper_digest_version_manifest_sha256: "eaa5ec6ee47ee5d5aa1be62e8155db4812cbb453261654d16257f7630f76f77b"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"model_family","id":"model_family.speech","label":"语音大模型"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "批量权重更新能让新答案跨文本与语音浮现，却常把它错绑到同一关系的其他主语并向外泄漏，评测必须同时检查可用性、主语指派与更新边界之外的行为。"
paper_digest_reader_sections: [{"heading":"更新事实跨模态后为何仍会答错主语","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从语音波形到文字答案的分支汇合与写入边界","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"相同示例预算下的更新条件、回放与语音来源","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"跨模态可用性、主语指派与同关系泄漏的实验结果","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"同关系监督、模型自身答案与评分口径的消融","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"合成语音、文字答案与权重编辑的适用边界","index":6,"kind":"limitation","roleLabel":"适用边界"},{"heading":"按自由生成、跨模态与邻域验收更新","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University"],"name":"Xiutian Zhao"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University"],"name":"Zihan Zhang"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University"],"name":"Luqi Sun"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University"],"name":"Shreeram Suresh Chandra"},{"affiliations":["Department of Electrical and Electronic Engineering, Hong Kong Polytechnic University"],"name":"Siqing Qin"},{"affiliations":["Group on Language, Audio & Music (GLAM), Imperial College London"],"name":"Björn Schuller"},{"affiliations":["Center for Language and Speech Processing (CLSP), Johns Hopkins University"],"name":"Berrak Sisman"}]
paper_digest_abstract_sha256: "130fcac3b27be673f0565563e0ed48eacbb74bb8f62f53e1a2df6a950e54b9c7"
paper_digest_sidecars: {"citation.bib":{"sha256":"51bb968bfb39d5147285ed60a4222edcc1b6e1371fe2eebe9b0b6a21dd4b76cd","url":"/audio-research-portal/client/papers/2026-12-31/2612-47343/citation.bib"},"citation.json":{"sha256":"28eacaa779e45302f51d1256e539f885d048296af3f1fe52cbb6a38c23a9b8a8","url":"/audio-research-portal/client/papers/2026-12-31/2612-47343/citation.json"},"citation.ris":{"sha256":"72879e10ea99d1277ab0b112bd7dbf68560b057b4d68599276f7a91478578963","url":"/audio-research-portal/client/papers/2026-12-31/2612-47343/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"479ee811d3c7435ad7e7ac60386e89c044b74023dbedb391c91f4c5a069fc206","url":"/audio-research-portal/client/papers/2026-12-31/2612-47343/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "f72b152951fe5c674ee61b346e05cc2689b995f0c877aab0e633d261553e258d"
paper_digest_api_reader_plan_sha256: "e2cedec74ea7cde4dbadb9f382523fd515ede76ff43ff541509b7dd0e25dabc9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3415217409120cfc9ff9a3fde79dc1456416d24a68add3e0223f5a82b41642b8"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1f2512b04b56c030fe56459486f6ecb0bcfc009955013c51bf37948d47906eb1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8cc443e2af40c418d735f0b87b538c7f07cd9dfc898a852cf6113f272956ddb2"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "06020b6aab479b1c736f1207b65b93396e8bdfac6ad108a23246186428172125"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 更新事实为何答错主语：跨文本与语音的知识编辑

> 英文题目：*[Updated Facts Answer the Wrong Questions: Knowledge Editing Across Text and Speech](https://arxiv.org/abs/2612.47343v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.2/10 | 技术严谨 7.8/10 | 实验充分 8.0/10 | 清晰度 7.2/10 | 影响力 7.2/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Xiutian Zhao：Center for Language and Speech Processing (CLSP), Johns Hopkins University
- Zihan Zhang：Center for Language and Speech Processing (CLSP), Johns Hopkins University
- Luqi Sun：Center for Language and Speech Processing (CLSP), Johns Hopkins University
- Shreeram Suresh Chandra：Center for Language and Speech Processing (CLSP), Johns Hopkins University
- Siqing Qin：Department of Electrical and Electronic Engineering, Hong Kong Polytechnic University
- Björn Schuller：Group on Language, Audio & Music (GLAM), Imperial College London
- Berrak Sisman：Center for Language and Speech Processing (CLSP), Johns Hopkins University

## 📌 核心摘要

**问题与瓶颈：** 语音语言模型接收文字或语音提出的事实问题，并以文本作答；向权重写入“主体—关系—对象”的新事实后，即使问题内容不变，换一种输入模态也应得到同一新答案。然而，跨模态权重更新可能在关系层级抬高一组新对象的概率，却没有把答案绑定到被问主体，形成“答出某条更新、却不是被问对象”的误归属。现有知识编辑评测常以总体准确率或单个错误邻域的概率排序衡量，容易混合跨模态可用性、主体归属、同关系泄漏与旧知识保持等不同失效。

**核心思路与方法架构：** 核心设计是把更新后的关系级可用性与主体级归属分开测量，同时追踪跨模态转移、干扰和保持。一次更新写作 \((s,r,o_{\text{old}}\to o_{\text{new}})\)，训练输入是询问该事实的问题，目标始终是文本新对象；文字、语音与联合更新（T、S、J）只改变问题输入模态，语音经冻结的音频编码器和投影进入语言模型，LoRA 只更新语言模型，音频编码器与投影保持冻结。所有条件共享无关问题的回放题，并按相同训练样本数比较 T、S、J；随后用同关系其他主体探针、主体遮蔽和隐藏状态替换，分别检验关系级泛化、主体归属与已知事实保持。这里“可用性”指问题能生成更新关系的某个新对象，“归属”指该对象确实对应被问主体。

**关键实验与核心代价：** 在 891 条 Wikidata 真实世界更新、六个模型、三随机种子的评测中，按目标准确率（target accuracy）比较，文字输入更新 T 在文字目标题达到 100%，但在留出音色语音目标题仅 18.6%–71.5%；语音输入更新 S 在语音目标题达到 98.9%–99.7%，但在文字目标题仅 30.6%–77.7%。同一设置下，联合更新 J 在文字目标题达到 100%，在语音目标题达到 94.8%–99.4%，其文字目标准确率不低于 T 的 100%，语音目标准确率高于 T 的 18.6%–71.5%，其语音目标准确率均值为 97.9%，低于专做语音输入更新的 S 的均值 99.3%；J 的范围 94.8%–99.4% 与 S 的 98.9%–99.7% 有重叠，不能理解为所有设置下都低于 S。作为机制诊断，在 Qwen2.5-Omni 的反事实更新主体片段替换为噪声实验中，联合更新 J 对 93.0% 的问题仍输出该关系的某个更新对象（关系级可用性），但只有 0.5% 匹配被问主体（主体级归属）；文字输入更新 T 对应为 45.8% 和 0.2%，说明两者都存在可用性远高于归属的问题。六个接受真实世界更新的模型在留出同关系文字/语音探针上，联合更新 J 相对仅回放把同关系泄漏率均值从 1.7%/2.6% 提高到 44.5%/53.1%，并在留出已知事实上把已知事实准确率均值从 73.5%/61.6% 降至 27.5%/24.6%。在六个模型的同项留出同关系文字/语音探针与已知事实评测中，J 加入未编辑模型自答与关系事实（J+Self+Facts）后，相对 J 的 44.5%/53.1%，泄漏率降至 14.0%/16.4%；相对 J 的 27.5%/24.6%，已知事实准确率回升至 42.5%/38.7%；但在留出的未见 MMS-TTS 合成器语音目标题上，六模型 J+Self+Facts 的目标准确率均值从 J 的 41.7% 降至 38.3%。这组结果给出主要收益与代价：联合更新和后续监督信号能压低泄漏、恢复部分旧事实，却可能在未见合成音色上损失目标准确率。

**适用边界与深读导览：** 主结果覆盖六个接受真实世界更新的模型，机理解释中的主体遮蔽、对象置换和激活替换主要在一两个模型上完成；更新用语音均为合成语音，并与文字问题保持相同措辞，真实人声只进入一般口语问答，评测主要面向以 LoRA 写入权重、输出文本和英文人物关系为主的设置，其他编辑范式比较有限。联合更新在未见合成音色上会退化，失败还集中在 Whisper 也误识别的姓名，因此低资源音色、识别错误与同关系更新竞争构成重要边界。下文值得重点核查“关系级可用性与主体级归属的分离是否跨模型稳健”“修复归属、抑制泄漏和保持旧事实之间的代价”以及“跨模态迁移与同关系竞争如何随更新密度变化”的证据。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 更新事实跨模态后为何仍会答错主语

语音语言模型可以在部署后接收文字或语音问题，再用文字给出事实答案。把一条新事实写成（主语，关系，新对象）并覆盖旧对象，看似只是把新对象记住；但同一个问题换一种输入模态后，模型可能在回答其他主语的问题时也说出这个新对象。论文把“答出了本关系的新对象，却对应其他主语” 单列，与“完全答不出新事实” 的不可用情形区分。

一条更新记作主语、关系以及旧对象到新对象的替换。原文把训练样本的问题输入分成文字、语音、文字加语音三类，监督目标始终是文字形式的新对象；所谓语音到语音只指训练问题与查询问题都是语音，模型输出仍是文字。这里的两向仅指文本更新输入查语音问题与语音更新输入查文字问题的互换；时间反演、反向采样和从文字重建波形属于另一类操作。

评测沿更新边界分两侧。对更新自身的问题，用 \(a_p(q)\) 表示输入模态为 \(p\) 时对问题 \(q\) 的自由生成答案。令 \(o(q)\) 为该问题的正确对象，\(O\) 为全部更新对象的集合，\(O_r(q)\) 为其中与本问题同关系的对象子集，\(m(a,S)\) 表示答案 \(a\) 是否命名集合 \(S\) 中的对象。若答案命名 \(O_r(q)\) 中任一对象，记作可用；若命名的是当前主语的正确新对象，记作正确。可用性把正确和错配相加，指派率是正确占可用答案的比例，因此准确率等于可用性乘指派率。可用性低表示本关系的新答案浮出较少；指派率低表示已浮出的新答案较多挂到别的主语。

更新边界之外还要看范围。同关系其他主语的问题若收到某个更新对象，就记作泄漏；相关关系的其他问题、更新主语的无关事实、模型原本知道的事实和本来会弃答的问题，构成保留与弃答检查。对同关系问题的单个候选错误答案做邻域比较，只覆盖一个错误候选，批次里其他更新对象留在视野外；无关问题测试主要落在同关系之外，因而容易给出偏安全的印象。

难点在于，权重更新是在一个批次里同时写入多条事实的。同一关系的对象共享问题措辞，模型可能学到关系层面的答案分布，主语绑定较弱。只在训练模态里提问，或者只检查完全无关的问题，总准确率会掩盖这种失败，诊断也容易受遮蔽。后文因此同时检查文字与语音、训练模态与非训练模态、自身问题与邻域问题。

### 从语音波形到文字答案的分支汇合与写入边界

这篇论文在已有的 8 个开放语音语言模型上比较知识更新方式。相对未更新模型和只训练回放题的对照，主要增量是在语言模型注意力与多层感知机投影上为每批更新训练一个 LoRA 适配器，声学编码器和到语言模型的投影保持冻结。这样可以把模态迁移失败集中到语言模型写入与读取，同时保留各模型声学前端的差异。

#### 从输入问题到答案的分支合流

取一条语音问题作为贯穿样本。输入是一维语音波形；原文的报告粒度到模块层面，采样率、时长、量化、通道数、帧长、帧移和声学特征维度属于该粒度之外。波形进入模型自带的声学编码器，变成帧级表示，再经投影层并入语言模型的词元序列；原文给出的信息显示合流点位于语言模型输入附近，码本、量化器和投影后的具体维度属于报告范围之外。

文字分支直接形成提示词元，语音分支合流后与问题指令一起进入同一个语言模型骨干。Qwen3-Omni 在批处理中用掩码隔开各段语音；MiniCPM-o 在语音分隔词元内回答，梯度停留在冻结的音频合并处之外；Gemma-4 采用线性层直接投影原始音频，省去声学编码器。其余模块的维度和位置编码细节属于原文报告范围之外。这里只区分文本转语音的合成音色，数据以单条问题音频为单位，未包含多说话人分离或“谁在何时说话” 的标注。

语言模型经 LoRA 适配后的上下文状态产生词表上的对数几率，推理按贪心解码，最多生成 48 个新词元。被评分的答案是输出的第一行；只要该行包含某对象别名中的任一个，且按词边界、不区分大小写匹配，就记为该对象。解码词元序列在回合结束词元处停止，输出文字；因此全文的文本答案都是实际输出，语音只作为问题侧输入。

#### 冻结范围与端到端去向

训练时，文字问题或合成语音问题先走上述合流路径，答案侧只保留对象字符串和回合结束词元。损失在这些答案词元的平均对数似然上计算，回传范围到语言模型的 LoRA 权重，冻结的声学编码器与投影保持不变。回放问题与更新样本共享同一目标格式，用来观察只训练和格式变化本身的影响。

推理时，可确认的路径是按更新数据集批量加载相应适配器，语音问题经冻结前端进入语言模型，贪心输出文字。原文的报告粒度到该路径为止，流式缓存、前瞻窗口、分块状态以及实时率、首字延迟、显存和吞吐属于该路径之外的工程项。因此后续结果衡量的是权重更新在输入模态间的可读性，重点是事实答案和主语指派；声码器质量、语音自然度和在线服务时延属于另一类评测。

### 相同示例预算下的更新条件、回放与语音来源

#### 数据与语音来源

主实验用 891 条真实 Wikidata 更新，分布在 5 个以人为答案的关系中，关系内条数分别为 532、201、85、44、29，时间从 2025-03 到 2026-11。原文让关系规模保持原始分布，因此密集关系会主导按更新数合并的均值。对 8 个模型还准备每个模型 122–188 条来自 MQuAKE-Remastered 的反事实更新，以及 500 条 CounterFact 邻域编辑；另有 469 条以组织为对象更新在 Qwen2.5-Omni 上单独检验。

真实更新的问题语音由 Kokoro 的 6 个训练音色合成，另用 2 个留出音色评测；反事实更新用前 4 个训练音色和 4 个评测音色。未见合成器包括 MMS-TTS、Parler-TTS 和以 8 名 LibriSpeech 说话人克隆的 F5-TTS；Whisper-large-v3-turbo 为同一批语音提供转写，SLUE-SQA-5 只用于录制的通用口语问答。F5-TTS 权重受非商业许可约束；公开朗读授权与声音克隆同意分别处理，作者因此把克隆音频排除在发布内容之外。

#### 条件、冻结与评分配置

主条件共享检查点、事实、文字目标和优化器，只改更新问题的输入，并保持每事实总示例数一致：文本更新给 6 条文字问题，语音更新给 6 个训练音色各 1 条，联合更新给 3 条文字加 3 条语音；反事实集按每事实 4 条做同样配比。所有条件还共享由 5,584 条文字和 3,000 条语音组成的无关问题回放，反事实集各有 2,193–3,409 条文字回放和 3,000 条语音回放。文本与语音条件在总监督量和优化器上对齐；语音示例同时引入音色变化，这两种因素在训练中同时存在。

每个更新批次训练一个 LoRA 适配器，秩 16、缩放系数 32、丢弃率取 0，作用于语言模型注意力和多层感知机投影；Qwen3-Omni 例外，仅作用于注意力投影。除 Qwen3-Omni 学习率 0.0001 外，其余为 0.00005；使用 AdamW 训练 6 轮、批大小 16、10 步预热后余弦衰减，Kimi-Audio 一次生成一项并以 16 次梯度累积模拟批大小 16。原文报告的硬件与时长范围止于上述优化配置，GPU、TPU 型号、数量与总训练时长属于报告范围之外；解码采用贪心生成，每步直接取词表最大对数几率，温度参数属于采样解码。

文字问题末尾要求仅答实体名，Gemma-4 和 Kimi-Audio 因接口不同换用各自口语提示。评分的每个回答只计一次，按首个匹配标签归类；答案为空或含不知、无法、抱歉等短语才记弃答。准确率、可用性和指派率按更新、音色与种子的回答计数合并后相除，95% 区间按更新做自助重采样，并先把回答在种子上平均。差异和比值以全精度数值计算，所以可能与按表中四舍五入结果相减相差 0.1 个百分点。

### 跨模态可用性、主语指派与同关系泄漏的实验结果

以下比较都让模型自由生成并以第一行匹配对象，代替从两个候选里挑分。同一数据集内文本、语音和联合更新的每更新示例数、目标、回放、优化器与种子数一致；真实更新报告 6 个模型的均值及最低到最高范围，反事实更新覆盖 8 个模型。这里的模型均值先在每个模型内计算指标，再做宏平均；它和把所有模型回答合并成一个池的口径相区分。按更新合并与按关系等权另在相应散点处检验。95% 区间按更新自助重采样，回答先在种子上平均，配对差异也按更新聚类。

#### 可用性保留而主语指派下降

单个模型 Qwen2.5-Omni 的示例已经显示两种失败如何并存：同一更新问题换模态后，正确对象常与另一更新对象一起出现；换到同关系的其他主语，模型又会把更新对象泄漏出去。下面的柱图用颜色拆开回答类别，所有数值都是回答占比，和准确率形成不同口径；面板(a) 对应更新自身问题，面板(b) 对应同关系其他主语。

![原论文 Figure 1：Updated answers stay available across modalities but are often mis-assigned, and they leak in both.](/audio-research-portal/images/papers/2612.47343/figure-1-4993b0c32036e3e0.png)

*论文图 1：真实更新问题上的可用性、错配、弃答与同关系泄漏（原论文 Figure 1）。*

面板(a) 显示训练与查询同为文字时正确率 100%，文本训练改查语音时绿色正确占 58.5%、金色错配占 26.9%，其余为不可用；语音训练查语音则正确 99.5%。语音训练反过来查文字时，正确占 77.7%、错配占 17.8%。面板(b) 问的是同关系另一位主语：未更新模型以弃答为主，蓝色分别为 58.5% 和 51.3%；更新后红条泄漏占 41.1%–57.8%。两个 58.5% 来自不同面板与类别，应各自对号。

把这种对比扩展到全部 8 个模型和反事实更新，就得到训练模态与查询模态之间的缺口；它衡量同一批问题换模态后损失多少个百分点，和绝对准确率是两个口径。缺口按每个查询模态计算，并保留按更新聚类的 95% 区间；图中再把直接语音与同一段音频的 Whisper 转写并列。

![原论文 Figure 2：Modality gap in points on all eight models (counterfactual updates, 3 seeds; 95% intervals…](/audio-research-portal/images/papers/2612.47343/figure-2-903268b85eb2bb5c.png)

*论文图 2：8 个模型在反事实更新上的模态缺口及置信区间（原论文 Figure 2）。*

图中灰色方块对应先转写成文字的查询，八行都靠近横轴左端，说明转写带来的缺口较小，直接跨模态的缺口明显更大；蓝色圆点和洋红三角明显右移，表示直接跨模态会损失很多分。黑色菱形联合更新到语音在多数模型贴近 0。最靠右的蓝色圆点与洋红三角都在 Qwen3-Omni-30B-A3B 行，该模型的适配器仅加在注意力投影上；误差线为按更新聚类的 95% 区间，各模型和方向的极值应分开看。

在 6 个接收真实 Wikidata 更新的模型上，文本训练对文字问题均达 100%，但留出音色语音只有 18.6%–71.5%；语音训练对语音问题达 98.9%–99.7%，反过来查文字却只有 30.6%–77.7%。联合更新把两端拉到 100% 与 94.8%–99.4%，且仍用同样示例数。文本训练在 Whisper 转写上的准确率为 61.0%–76.2%，高于直接语音而低于文字，说明识别误差解释一部分，主要缺口留在直接跨模态。

对模型原本已知旧答案的反事实更新，换模态失败主要落在不可用，错配较少：在 6 个模型的 2 个方向，正确指派占可用答案的 74%–99%；错误跨模态回答有 80%–100% 回到旧对象，只有 Gemma-4 的文本训练为 43%。对模型原本不知道答案的真实更新，错配更常见，失败回答中 33%–80% 是另一条同关系更新的对象，弃答比例为 0。这个对照说明先验知识会改变错误类型。

#### 同关系竞争、主语遮蔽与层间证据

同关系更新越多，主语绑定越容易在跨模态时丢失。下面左、右两栏分别看文本更新查语音和语音更新查文字，横轴是可用性，纵轴是可用答案中正确指派的百分比，灰色斜虚线是二者乘积相等的准确率轮廓；比较集中在非训练模态，训练模态的可用性与指派率都接近 100%。

![原论文 Figure 3：Cross-modal transfer weakens assignment where many updates compete.](/audio-research-portal/images/papers/2612.47343/figure-3-9ea070b5c361fec7.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 3）

*论文图 3：可用性与指派在按更新合并和按关系等权下的对照（原论文 Figure 3）。*

实心点按更新合并，受条数最多的关系拉动较大；空心点改为每个关系等权后相对上移。原文统计显示，12 个“模型×方向” 组合中，按更新合并时有 11 个指派低于可用性，幅度为 6.4–19.8 个百分点；按关系等权后只剩 2 个。损失因此集中在更新密集的关系；单一最大关系之外也有贡献。按更新合并的口径会放大这种竞争。图中 Qwen2.5、Kimi 等标签只标位置，各子图的点应各自比较。

固定 60 条更新核心、把同批共同训练更新增到 891 条时，Qwen2.5-Omni 文本训练对语音问题的准确率下降 18.3 个百分点，主要去向是同关系错配；联合更新核心保持 98%–99%。加入 220 条同类更新时，同关系新增条件比加入等量其他关系或非人物关系多出约 6 个百分点错配，Qwen2.5-Omni 和 Kimi-Audio 的控制区间都高于 0。原文用对象出现频率做对照，结果排除了这一解释。

机制干预进一步把“想到关系答案” 和“选中主语答案” 分开。把语音问题中的主语片段换成白噪声直至全替换时，联合更新仍能给出本关系某个更新对象 93.0%，但恰好给当前主语正确对象的只有 0.5%，且弃答比例为 0；文本训练对应为 45.8% 与 0.2%。在逐层替换问题之后隐藏状态的实验中，关系与答案类型信息早于主语信息起作用；到第二十层（共 28 层）附近，用同一问题另一模态的状态替换能修复一部分跨模态失败，而替换成同关系另一主语的提问状态时，修复效果接近零。这些干预只在 Qwen2.5-Omni 和部分 Kimi-Audio 设置上完成，结论范围限于这些模型。

#### 转写识别、人工听测与失败边界

Whisper 转写是否包含问题主语与失败相关，但属于相关切分：未识别到主语的片段承载 61%–83% 的同关系错配失败，其他片段仍有 4.8%–18.6% 错配；两类片段在主语、音色和合成器上不同。为看识别本身能修多少，作者比较直接回答、先由模型转写再答，以及把 Whisper 转写交给更新模型 3 种路径。

为把识别子集与总体差距对应起来，下表在留出 Kokoro 音色和未见 MMS 合成器上列出新答案比例。表内数值单位为 %，列对应两种语音来源，行名保留原文的 3 种回答路径和识别子集口径；“识别问题” 按 Whisper 转写是否包含问题主语划分，末行为该子集在两种来源中的占比。

|  | Kokoro | MMS |
| --- | --- | --- |
| Direct answer to the spoken question | 60.4 | 31.6 |
| Transcribe, then answer (text only) | 82.2 | 51.7 |
| ASR cascade (Whisper) | 70.5 | 33.3 |
| Recognized questions: direct / transcribe | 73.7 / 99.9 | 64.5 / 99.6 |
| Recognized questions (share) | 65% | 38% |

最直接的对照是：文本输入更新直接答语音问题时，留出音色为 60.4%、MMS 为 31.6%；让模型先转写再以文字回答升到 82.2% 和 51.7%，而把 Whisper 转写单独交给模型自动语音识别路径得到 70.5% 和 33.3%。在 Whisper 已转出主语的子集中，直接回答／先转写后回答分别为 73.7%／99.9% 与 64.5%／99.6%；但转写包含主语的比例在两种来源只有 65% 与 38%。因此识别率解释一部分，已识别子集里的差距仍然存在。

人工听测只检查听者能否听出问题主语，自然度和音质属于另一类指标。2 名听者对 376 条中的 375 条在 4 个同关系名字与“听不清” 中选择；在留出音色和 F5 克隆音频上，更新失败与成功片段被正确认出主语的比例为 96.4% 对 96.5% 以及 93.0% 对 94.7%；在 MMS 与 Parler 上，失败片段的识别率更低，为 67.9% 对 94.6% 与 55.4% 对 92.9%。所以识别切分与失败相关，但在留出音色和 F5 上，失败与成功片段的听辨率接近；整体上应把它当作相关性证据。

### 同关系监督、模型自身答案与评分口径的消融

如果跨模态失败和范围失败各有原因，增加不同训练样本应产生不同改变。作者在主条件上增加同关系其他主语的问题：增加金标准的条件给出该主语当前真实对象；匹配的“其他关系” 条件提供同样数量的其他人物关系问题；增加模型自身答案的条件改用未更新模型自己对同一批文字问题的回答作目标；增加关系事实的条件混入已知事实与模型答“我不知道” 的未知事实。

#### 同关系问题与自身答案的分离作用

对联合更新加入金标准同关系问题会把其他主语的泄漏对象压下去，但新增问题自己的答案会顶替泄漏名；单看正确回答提升有限，换到未见合成器与转写也有代价。改用未更新模型自身答案作为监督，目标直接来自模型自身回答，省去真实金标准，可把原先弃答的模式带回来，并在全部 6 个模型上把同关系泄漏降低一半以上；原先很少弃答的 3 个模型也出现下降，说明效果超出重新训练弃答。关系事实单独恢复部分旧事实，但对泄漏的约束小于自身答案。

下面的组合图把真实更新的同关系回答构成与 CounterFact 配对差异放在一起。左半按回答类别显示新增监督把错误重排到哪里，右半用配对点线比较自由生成、泄漏和邻域评分；两者合读可以解释只比较一个错误候选的邻域评分与自由生成为何给出相反排序。

![原论文 Figure 5：Added same-relation questions redistribute wrong answers; unedited answers restore abstention,…](/audio-research-portal/images/papers/2612.47343/figure-5-a2328789d7f86ee3.png)

*论文图 5：同关系问题与未编辑答案对弃答、泄漏和评分排序的影响（原论文 Figure 5）。*

面板(a) 中，未更新模型以弃答为主，文本更新与联合更新的红条是泄漏；联合更新叠加金标准把很大一块改成灰色“新增问题答案”，泄漏缩短但正确仍少；叠加自身答案与叠加自身答案和关系事实的 2 个条件把青色弃答恢复到接近未更新水平，并把泄漏降到 13%–14%。右侧已知事实列显示，在叠加更新样本的条件中，叠加自身答案和关系事实保留最多。面板(b) 零点右侧代表叠加自身答案较好，正确回答与泄漏减少的实心、空心点都在右侧，邻域评分却在左侧；单候选分数因此给出与自由生成相反的排序。

两者合并后，留出已知事实正确率相对联合更新在文字和语音上分别提高 6–20 与 3–24 个百分点，相关关系泄漏下降 6–19 个百分点，代价是未见合成器最多下降 7.2 个百分点。Qwen2.5-Omni 的真实更新中，合并条件恢复了接近未更新模型的弃答，并比自身答案条件保留更多已知事实；逐模型区间有例外，Gemma-4 等模型仍呈现差异。

为把收益与代价放回同一口径，下面列出转写和未见合成器上的目标准确率，以及旧答案先验、识别子集和联合更新在 MMS 上的识别差异。表的上半比较 3 个条件，下半按文本或语音更新及识别子集拆开；除首行条件标签外，数值单位均为 %，方括号内为 95% 自助区间。

| Target accuracy T J J+Self+Facts | Whisper transcript 69.7 [61.0, 76.2] 79.9 [68.4, 88.8] 72.3 [64.7, 83.4] | MMS voice 20.8 [5.1, 30.4] 41.7 [32.3, 47.6] 38.3 [28.7, 44.0] |
| --- | --- | --- |
| Text- or speech-input update | T | S |
| Accuracy on paraphrases, trained modality | 88.8 [68.8, 94.9] | 87.8 [73.0, 96.6] |
| Assignment, other modality, former holder known | 89.5 [74.4, 98.7] | 91.4 [81.4, 98.6] |
| Spoken target questions | recognized | misrecognized |
| T, held-out voices: mis-assigned | 12.4 [4.8, 18.6] | 39.3 [29.0, 44.9] |
| assignment | 80.1 [62.7, 94.9] | 38.0 [15.0, 66.0] |
| J, MMS voice: accuracy | 81.3 [63.0, 88.2] | 30.4 [22.4, 36.0] |

首行按文本更新、联合更新、联合更新叠加自身答案与关系事实的次序，在 Whisper 转写上的均值分别为 69.7%、79.9% 和 72.3%，在 MMS 上分别为 20.8%、41.7% 和 38.3%；区间有重叠，均值差异应连同区间解释。第二、三行显示文本与语音训练在各自模态的复述准确率为 88.8% 与 87.8%，而模型原本知道旧答案时，跨模态正确指派仍达 89.5% 与 91.4%。

识别子集部分，文本更新在留出语音上对已识别与未识别片段的错配分别为 12.4% 与 39.3%，正确指派为 80.1% 与 38.0%；联合更新到 MMS 时，两者准确率为 81.3% 与 30.4%。这些列的主语识别按 Whisper 转写是否包含主语划分，属于相关性证据，识别误差解释其中一部分。由于表中不同区块的分母随行名变化，错配百分比与准确率百分比应各自按所在区块解释。

#### 评分口径反转、控制条件与替代路线

在 500 条 CounterFact 编辑上，叠加自身答案与使用同一批问题但改给真对象的配对条件只在目标上不同。自由生成时，前者在文字和语音上分别多答对 5.7 与 5.2 个百分点、少泄漏 6.0 与 4.9 个百分点，但只拿本条编辑的一个错误候选比较的邻域评分反而给后者高 4.9 与 6.0 个百分点。把同一关系的全部更新对象概率相加后，排序又与自由生成一致。反转反映单候选测试只覆盖一个错误候选，批次内其他对象留在视野外。

控制条件显示，去掉回放时这些指标几乎不变，而加入 440 条无关“我不知道” 示例的效果和自身答案不同。定位后编辑的 MEMIT 在 60 条更新核心上把文字泄漏压到 0.5%，远低于文本训练的 34.6%，但仍有模态迁移缺口，更多给出不可用答案或更新集合外的名字；它采用定位后编辑，与批量训练适配器属于不同路线。上下文存全量更新与 BM25 检索均使用未更新权重：前者在更新外语音问题更易泄漏，后者受 Whisper 能否认出稀有名字限制；检索文本直接进入系统提示，和适配器权重写入相区分。

文本输入更新在 600 条与更新无关的口语问题上的局部性，可以帮助解释只测无关问题时为何显得风险较低。下表从可核对裁剪中保留文本输入更新参照行，列按留出 Kokoro、自动语音识别、MMS、Parler、F5 的直接与复述问题，以及无关口语问题的准确率和切换比例展开；除最后一列外，各数值单位为 %。

| Method | Kokoro (held-out voices) dir | Kokoro (held-out voices) para | ASR dir | MMS (unseen) dir | MMS (unseen) para | Parler (unseen) dir | Parler (unseen) para | F5 (unseen) dir | F5 (unseen) para | Spoken locality acc / switch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Text-input update | 60.5 | 53.0 | 70.5 | 31.6 | 25.5 | 39.4 | 31.3 | 55.9 | 48.1 | 80.7 / 0.0 |

这一行显示文本输入更新在留出 Kokoro 上的直接与复述新答案比例为 60.5% 与 53.0%，在 MMS 为 31.6% 与 25.5%，在 Parler 为 39.4% 与 31.3%，在 F5 为 55.9% 与 48.1%；Whisper 转写直接项为 70.5%。无关口语问题的准确率为 80.7%，切换到更新对象的比例为 0.0%，说明范围破坏集中在同关系邻域，其他问题保持较多。该裁剪只保留文本输入更新一行，排序结论限于已展示行；其中 60.5% 与此前修复重跑中的 60.4% 相差 0.1 个百分点，原文说明来自不同批次，属于重跑批次差异。

在修复比较里，带信号增广的联合修复在所用合成器上优于按层、秩和轮数调过的 AFFIRM 式低秩校正，也高于直接给语言模型的自动语音识别级联；这一结论限于所测声学条件，且 AFFIRM 在原文中是简化代理。转写检索的上限受限于转写是否包含主语；包含主语时可接近高准确率，稀有名字仍限制其上限。

### 合成语音、文字答案与权重编辑的适用边界

#### 实验外推边界

更新问题的语音全部为合成语音，而且每个更新在同一措辞下构造文字和语音问题，所以两种模态主要只差在载体；这提高了控制性，而真实人声、口音、背景噪声和自发措辞下的表现仍需另外验证。F5-TTS 从真实说话人片段克隆的语音仍出现相同量级缺口，SLUE-SQA-5 的人工语音只进入通用口语问答，更新问题本身使用合成语音。MMS 与 Parler 在联合更新后仍较低，部分失败片段连听者都难识别出主语，且 Whisper 转写错误与失败相关。

所有答案都是英文文字，语音输入也指向文字目标，所以这里的语音更新关注语音问题到文字答案的转换，学习新知识和生成语音属于另一类任务；声码器、语音自然度和重叠说话人场景在评估范围之外。主结果来自有真实更新的 6 个模型，反事实集覆盖 8 个模型；主语遮蔽、层替换等机制诊断只做一两个模型。Qwen3-Omni 只调注意力投影、Gemma-4 采用线性投影结构并省去独立声学编码器等架构差异仍在，模型间范围应结合这些差异解释。

真实 Wikidata 更新在 5 个关系上分布不均，按更新合并的均值受最大关系影响；原文用关系等权和加入同类更新控制这一点，真实世界中的错误还可能随日期和条目质量变化。人工抽查 50 条检索时有 41 条符合当时记录，5 条过期、1 条关系归属错、3 条未解决；对完整集合另有 15 条被标记，剔除后关键指标变动在 1 个百分点以内。所有条件训练同一目标，内部比较依赖训练目标的一致性；外推到真实助手时仍要面对记录变化。

#### 方法与部署边界

论文只对通过训练写入权重的更新给出强结论。定位后编辑的 MEMIT 也测到从文字到语音的缺口，但误配和泄漏较少；上下文放入和 BM25 检索属于保持权重不变的替代路线，内存型编辑器在测试范围之外。因此这些结果揭示的是批量权重更新中关系答案与主语绑定的失效，其他知识编辑方法的泄漏规模需另行检验。

部署所需的采样率、帧率、声学维度、码率、缓存、前瞻窗口、实时率、首字延迟和显存属于原文报告范围之外，流式分块推理也落在该范围之外。因而可以判断跨模态准确性和泄漏，实时语音助手的服务配置仍需额外数据。论文将更新后的模型和克隆音频排除在发布内容之外；F5-TTS 权重受非商业许可约束。这些限制影响复现和部署，受控实验内的主要结论仍成立。

### 按自由生成、跨模态与邻域验收更新

全文最重要的区分是“关系里出现了新答案” 与“新答案绑定到了正确主语”。前者可在换模态后保留，后者主要留在训练模态；后者失效时，错名常来自同批同关系的另一条更新，旧答案回归与弃答比例随更新类型变化。对真实更新，失败回答中旧答案很少，弃答比例为 0。与此同时，同关系泄漏会随更新进入另一模态，无关问题测试的覆盖范围较小。

干预说明主语指派与范围属于不同的监督问题：让模型在语音里认出主语、给它看同关系的正确问答，以及让它保留自己对旧问题的回答，会对错配、弃答、已知事实和未见合成器产生不同组合效果。联合更新叠加自身答案与关系事实能改善弃答和已知事实，同时要为未见合成器付出代价；金标准邻域问题压降泄漏，也可能把错误换成新增问题的答案。

因此作者建议用模型实际自由生成的答案，在它服务的每一种输入模态里，同时检查被更新主语、同关系其他主语和相关关系；既看新对象是否出现，也看旧知识、正确弃答和无关问题是否保住。单看自身问题的总分、只比一个错误候选的概率，或只做无关问题测试，容易把有副作用或答错主语的更新判为成功。

对工程选型，若目标是跨模态稳定，同样例数的联合语音监督通常比单向更新合适，同时需要评估泄漏增加；若重点是范围与弃答，来自未更新模型的自身答案比泛泛的“我不知道” 示例更有效，模型和未见合成器之间的代价仍会变化。上述结论以英语、文字输出、合成更新语音和批量权重训练为边界，真实人声与部署时延仍需验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、量化位深、通道数、帧长、帧移、声学特征或投影维度、码率、前瞻延迟与 RTF；输入为文字问题或合成、克隆、录制语音问题，所有条件输出均为文字。语音来源包括 Kokoro、MMS-TTS、Parler-TTS、F5-TTS 和 SLUE-SQA-5；音色区别不等于多说话人分离标注。
- **训练与评测数据**：真实更新 891 条，来自 5 个 Wikidata 人物关系；8 个模型另各用 122–188 条 MQuAKE-Remastered 反事实更新，CounterFact 邻域编辑 500 条，另有 469 条组织对象更新在 Qwen2.5-Omni 上检验。回放含 5,584 条文字与 3,000 条语音无关问题；语音训练用 Kokoro，评测另含留出音色、MMS-TTS、Parler-TTS、F5-TTS 与 SLUE-SQA-5。
- **算力与训练耗时**：原文未披露 GPU、TPU 型号与数量，也未披露训练总时长；每个更新批次训练独立 LoRA 适配器，只报告优化配置与批处理方式，没有硬件耗时。
- **核心超参数与配置**：LoRA 秩 16、缩放系数 32、无丢弃；AdamW 训练 6 轮，批大小 16，10 步预热后余弦衰减，答案词元平均损失；学习率 0.00005，Qwen3-Omni 为 0.0001 且仅注意力投影；Kimi-Audio 批大小 1、累积 16 次；贪心解码最多 48 个新词元，温度未披露。
- **推理速度与部署开销**：原文未披露 RTF、首字延迟、吞吐或显存；解码为贪心，最多生成 48 个新词元。推理需为更新批次加载语言模型上的 LoRA 适配器，声学编码器与投影保持冻结。
- **开源产物与协议状态**：未发现可确认归属且当前可用的代码、模型或数据下载链接；论文明确不发布更新后的模型和克隆音频，F5-TTS 权重受非商业许可约束。
- **附录与补充材料要点**：所给材料包含附录 A–I，覆盖模型批处理细节、数据筛选与人工标注一致性、转写与候选概率口径、主语遮蔽和层替换、激活修补、CounterFact 邻域评分、修复方法及逐模型结果；还报告人工抽查 50 条 Wikidata 更新有 41 条在检索时正确，以及剔除 15 条标记更新后关键指标变动不超过 1 个百分点。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.47343v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在六个模型的 891 条真实更新与三个随机种子下系统比较 T/S/J，报告留出音色、同关系探针与已知事实的胜出项及代价，规模扎实。

- 核心优势：将准确率分解为可用性与主体归属，并配合同关系探针、双盲标记和按更新聚类的 bootstrap，评测定义清晰且可核对。

- 核心优势：通过对象置换、主体噪声和逐层激活替换区分关系偏好与主体绑定，并显示 J+Self+Facts 降低泄漏、恢复部分旧事实。

- 主要短板：联合更新 J 的语音目标准确率均值 97.9% 低于专做语音更新的 S 的 99.3%，同关系泄漏 44.5%/53.1% 高于 T 的 34.5%/34.0%，且已知事实准确率降至 27.5%/24.6%，并非全指标最优。

- 主要短板：更新语音全为合成音且与文字题同措辞，真实人声未进入更新问题；机理诊断仅在一两个模型完成，结论限于英文人物关系与 LoRA 权重编辑。

- 主要短板：论文未提供代码、派生数据或更新后模型且明确不发布模型，第三方无法逐题复核，核心产物开放度为零。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
