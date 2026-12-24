---
title: "SPAR: Selective and Proactive RAG for Low-Latency Streaming SpeechLLMs"
date: 2026-12-23
draft: false
tags: [音频问答, 检索增强, 流式处理, 高效推理]
categories: [论文速递]
description: "SPAR 让流式语音大语言模型在用户仍在说话时提前触发查询、起草答案并判断草案能否信任，只在自身知识不足时等待检索，从而以保留的选择性换取更低的首词元时延。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.35317"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SPAR：在流式语音问答中提前检索并选择性等待"
paper_digest_original_title: "SPAR: Selective and Proactive RAG for Low-Latency Streaming SpeechLLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.35317v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.35317v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.35317v1.pdf"
paper_digest_version_manifest_sha256: "391497a4def40f18e5536d0d64e647e9d10ed680d4594c43919f7962b77de8fb"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "检索增强"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "SPAR 让流式语音大语言模型在用户仍在说话时提前触发查询、起草答案并判断草案能否信任，只在自身知识不足时等待检索，从而以保留的选择性换取更低的首词元时延。"
paper_digest_reader_sections: [{"heading":"检索延迟与模型自知的冲突：为什么每次等待都可能是浪费","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SPAR 的提交串：先触发查询，再用草案与裁决决定是否等待","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒 16 kHz 波形到流式提交：编码、对齐与分块输出","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"词级临界标签映射到语音块，冻结编码器并只训练 LoRA","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"省去等待不等于跳过检索：主结果、条件正确率与阈值代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成单跳问答之外的边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Deepgram"],"name":"Mahmoud Al Ismail"},{"affiliations":["Independent Researcher"],"name":"Yangyang R. Xia"}]
paper_digest_abstract_sha256: "5be8a824109f49c5abed773863934cbe102b9b1f248040fe3e0c66af5d64a61f"
paper_digest_sidecars: {"citation.bib":{"sha256":"1c7f784525e44b7a4c4cd5d5cc4fbef0fc8899fdb4750af21715c4a6f8d60ab2","url":"/audio-research-portal/client/papers/2026-12-23/2612-35317/citation.bib"},"citation.json":{"sha256":"27f0eca67f4ab715f084b7458bf9ca62578d60b830ddb141b66a70e27be8fdd4","url":"/audio-research-portal/client/papers/2026-12-23/2612-35317/citation.json"},"citation.ris":{"sha256":"3557e4ff027990770ff5b23916279ef7a9db5b31e9087f525ad7fcef5217abbb","url":"/audio-research-portal/client/papers/2026-12-23/2612-35317/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"530a32a97594584653278ac35994539b14405f54e427636d49cb30b04f0d0908","url":"/audio-research-portal/client/papers/2026-12-23/2612-35317/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "395b4547c64e5e46b1c804626742bae61d4a1c1dca45488a4dad603fb8f82dc9"
paper_digest_api_reader_plan_sha256: "3113dc468e2c9b363144c11da243fee2af2291db479986ddb1c1fe77ac1ede1d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ba0f4fe4e61ac0ff5272686be0fc9fae597c8ff73a65e45a3c1ed4e55194f7f4"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6bac98b7c4c3dfa748d18726111084266e866628bb038a98da620e3507d9acbe"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "65cc3a4aa63e3727fbd4a56f37129a97a2f299466129966b0fb5dbbb0973640c"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d9e81ed5eea6194340eff435209d69b25429b33007b1a07715b0e1ae0003c8d9"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 SPAR：在流式语音问答中提前检索并选择性等待

> 英文题目：*[SPAR: Selective and Proactive RAG for Low-Latency Streaming SpeechLLMs](https://arxiv.org/abs/2612.35317v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.0/10 | 技术严谨 6.7/10 | 实验充分 7.1/10 | 清晰度 7.0/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Mahmoud Al Ismail：Deepgram
- Yangyang R. Xia：Independent Researcher

## 📌 核心摘要

**问题与瓶颈：** 流式语音大语言模型（SpeechLLM，可在接收语音的同时继续建模）能直接处理口语，但其参数知识会漏掉冷门或新近事实，因此需要检索增强生成（RAG，用外部资料补充参数知识）。已有语音 RAG 可以在用户说话时提前发出查询，却通常仍要等检索结果返回后才回答；即使模型已能凭自身知识作答，外部搜索仍会拖慢响应，而在整句结束后才检索又会增加末端等待。自然对话的轮次转换常按约 200–500 ms 考虑，因此问题不只是“何时查”，还包括检索已经发出后是否真的值得等待结果。

**核心思路与方法架构：** SPAR 将这两个决定分开，其主系统 Draft–Judge–Retrieve（DJR）在连续分块上接收问题。一旦部分问题足以行动，模型就主动写出查询，同时生成短答案草稿，并用 `True/False` 判断草稿是否可信；最终答案只在判定为 `False` 时等待检索，否则直接使用草稿。它基于 3B 参数级的流式 SpeechLLM——Qwen2.5-Omni-3B thinker 配 Nemotron FastConformer 编码器，按 12.5 Hz 输出并以 560 ms 分块；训练时冻结编码器和模态对齐器，只更新新增标记嵌入及 LLM 注意力和 MLP 层上的 rank-16 LoRA（低秩适配）。监督序列由另一个文本大模型生成，包含可行动时的查询、草稿与判定；推理时在 `True/False` 上重新归一化判定概率，默认当 \(P(\text{True})\ge 0.5\) 时接受草稿。另有 Draft First 变体，把草稿与判定放在查询之前，只在判定为 `False` 后发出查询。

**关键实验与核心代价：** TriviaQA 与 Wikipedia 口语问答测试集上，DJR 的判分精确匹配率（judge EM，由大模型把答案判为 CORRECT/INCORRECT 后计算）为 64.6% 与 58.9%；等待问题结束再检索的 EOU-RAG 为 64.0% 与 58.6%，Proactive RAG 为 62.8% 与 56.8%，DJR 与二者的差异均不统计显著。DJR 分别对 34.2% 与 19.2% 的测试问题不等检索就作答，这些答案的正确率为 78.1% 与 71.9%。当每次搜索附加 3 s 延迟时，DJR 的平均 TTFT（从最后一个口语词结束到首个答案词元，越低越好）为 2508 ms 与 2925 ms；EOU-RAG 为 3661 ms 与 3720 ms，Proactive RAG 为 3316 ms 与 3289 ms，即 DJR 相对二者分别降低 0.80–1.15 s 和 0.37–0.81 s。消融中，Draft First 的 EM 为 57.4% 与 52.3%，比 DJR 低 7.2 与 6.6 个点；另一对照 DJR prob 用草稿词元的平均对数概率（log probability）设定阈值而不采用直接判定，其无等待答案正确率只有 56.6% 与 47.5%。Whisper + LLM 非流式级联在相同测试上的 EM 分别为 69.4% 与 65.2%，仍高于 DJR 的 64.6% 与 58.9%。

**适用边界与深读导览：** 实验只覆盖 XTTS v2 合成、由 40 个 LibriSpeech 说话人组成的共用语料池和单跳事实问答；Whisper large-v3-turbo 转写词错率（WER ↓）超过 17% 的样本被丢弃。检索库是 December 2018 Wikipedia 的 2100 万个 100 词段落，以 BM25 初筛和交叉编码器重排；计时采用 RTX 4090 虚拟时钟，并由所有系统共享的 Oracle 端点检测器在最后口语词后 300 ms 结束问题。作者明确把真实录音、多跳问答和多个工具调用留作未来工作，因此结果不能外推到噪声或真实麦克风、多轮部署或端到端服务墙钟延迟。深读时应重点核对部分语音“可行动”标签的生成方式、判定阈值如何在不重训时换取不同等待比例，以及提交顺序与是否跳过查询在 Draft First 对照中同时变化所造成的归因限制。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 检索延迟与模型自知的冲突：为什么每次等待都可能是浪费

语音对话要求系统在较短时间内开始回答。原文以约 200–500 ms 的自然人轮换响应时间作参照。检索增强生成（RAG）若等到问题结束后才查库，搜索时延便直接挡在第一个回答词元之前；即使检索最终补足事实，用户仍要经历一段明显沉默。

已有流式方案会从部分语音提前发查询，或在搜索期间先说引导语。检索一经启动，答案仍需等待结果回来；模型凭参数知识本可答对时，这段等待尤其显得多余。默认相信参数知识同样存在风险：模型对冷门或近期事实的掌握不均，某些检索还会降低热门实体的回答准确率。核心问题因此转向检索启动时机与必须等待检索结果的时点，检索动作本身退居其次。

这两个决策需要拆开看。提前检索要判断当前部分问题是否已经足够具体，太早会把言外内容误写成查询；等待决策则判断当前草稿是否有把握，仓促跳过会放大错误，过度等待会抹掉低时延收益。语音模型还需要在同一时间轴上接收语音块、生成查询和草案，并为稍后返回的检索响应保留可合并的上下文。

本文的评估目标因此同时包含回答质量和首词元时延。若只报告最终精确匹配率，就缺少对多少问题依靠等待检索换来正确回答的区分；若只报告减少的等待，还需同时报告被跳过问题的错误率。方法需要把“可操作前缀”“可信任草案” 和“异步检索结果融合” 放在一条流式路径里，以解释省下的时间来自哪里。

### SPAR 的提交串：先触发查询，再用草案与裁决决定是否等待

SPAR 从一个流式语音大语言模型出发。用户问题分成不重叠的语音块，模型在每个块上按贪婪解码产生一个输出：要么是“等待” 标记，表示问题前缀尚不足以作为检索查询；要么是一次提交，其中依次包含搜索查询、从模型自身知识写出的简短草案，以及对该草案的二元判断。判断取 True 时，模型认为草案可直接信任；取 False 时，则认为需要外部知识。检索结果用于最终答案的条件融合，草案则是参数知识路径的候选答案。

下面这张时间轴式示意图把 3 种系统的动作放在同一条语音时间线上，便于看清“何时检索” 与“是否等检索” 的区别。

![原论文 Figure 1：SPAR drafts and judges its own answer while the question is spoken, and answers without waiting…](/audio-research-portal/images/papers/2612.35317/figure-1-15fb578096586c2a.png)

*论文图 1：流式问答时间轴：EOU-RAG、主动式检索与 SPAR 的检索启动和等待位置差异（原论文 Figure 1）。*

示意图中，问题“Which city is known as the City of Bridges, with over 400 of them?” 在读到“City of Bridges,” 时已经被标成可操作前缀。EOU-RAG 等整句结束后才启动搜索；主动式检索方案把搜索提前，但绿色回答气泡仍排在搜索之后，表示答案要等检索。SPAR 在同一时间附近写出 Pittsburgh 草案并给出可信勾选，虚线框表示这次不需要等待检索，最终回答直接给出。

方案有两个关键变体。主线 DJR 在提交时先放查询，使检索可以从语音块开始异步执行，再写草案并作判断；若判断为可信，最终答案采用草案而跳过检索等待；若判断为不可信，则等待检索响应并把它用于最终生成。DJR-Draft First 改变提交串顺序：先写草案与判断，只有判为不可信时才附上查询，因此接受草案时会省去这次搜索调用；代价是判断发生前检索尚未启动。

推理时模型可以在同一问题中多次提交，后续提交会覆盖先前提交；若到最后一个语音块还没有提交，则强制产生一次。用户回合结束后，系统以最新提交为依据生成最终回答：可信时把草案作为答案依据，不可信时等待检索文本并与问题上下文融合。因此，回答本身仍在回合结束时开始；“提前” 指查询和自判断在说话过程中完成，选择性等待省掉的是本可直接作答那部分问题的检索阻塞。

### 从 1 秒 16 kHz 波形到流式提交：编码、对齐与分块输出

SPAR 的基础模型是 3B 参数的流式语音大语言模型，由 Qwen2.5-Omni-3B 的思考语言模型部分与 Nemotron FastConformer 语音编码器构成。编码器以 12.5 Hz 运行，相当于每 80 ms 输出一组时间表示；560 ms 的块大约覆盖 7 个编码器时间步。波形侧以 16 kHz 采样，因此 1 s 输入有 16,000 个采样点，每个完整 560 ms 块按每通道计有 8,960 个采样点。通道数、编码器层数与非完整尾块的补齐方式属于原文未展开的实现细节。

编码器输出进入四层全连接模态对齐器。每层有残差连接、4,096 维隐藏表示、层归一化与 GELU 激活，作用是把语音表示映到语言模型的输入空间。对齐器先在编码器和语言模型冻结的条件下以 BLSP 目标训练；进入 SPAR 微调后，对齐器与编码器一同保持冻结。语言模型按块读取交错的语音表示与文本标记；提交串中的查询是可供检索器使用的文本词元，草案和判断也是语言模型生成的词元。原文对拼接方式的说明限于对齐器的功能描述与总截断长度；逐层张量形状的细节可留待实现层面确认。

以一段 1 s 的 16 kHz 语音作贯穿说明，前 560 ms 构成一个完整块，余下 440 ms 构成尾部不完整块；尾块补齐方式在原文中留白。第一块到达后，编码器产生约 7 个时间步的表示，经对齐器送入语言模型，模型可能只输出“等待” 标记。到第二块时，如果部分问题已包含足以回答的实体或事件，模型可输出查询、草案与判断组成的提交串。这里的“每块约 7 个时间步” 是依据 12.5 Hz 与 560 ms 得到的近似换算，用于说明数据尺度。

输出词元随后进入不同路径。查询词元触发异步搜索调用，请求发出后可继续接收下一语音块；草案词元保留在提交记录中，用于判断及最终答案的候选依据；判断词元决定最终答案是否依赖检索响应。连续多个提交只在最后一次生效，调度器只保留最新提交，并以更新的判断为准；检索服务返回的旧响应在合并时以最新判断为准。最终答案生成时，问题语音、最新提交与检索响应按条件结合：判断为可信时，最终答案只采用问题语音与最新提交；判断为不可信时，再把检索文本融入最终答案。

### 词级临界标签映射到语音块，冻结编码器并只训练 LoRA

#### 数据标签如何变成逐块监督

训练标签由文本大语言模型从书面问题生成，采用自动流程。给定一个书面问题，标签模型先读前缀并判断它是否已经可操作；若可操作，就由对应语音前缀生成一个短暂答案草案，再让文本大语言模型把规则答案改写成短答案，并判断草案是否保留与标准答案相同的意义，得到 True 或 False 裁决；同时写出适用于当前前缀的查询。这样每个词级位置得到“查询、草案、裁决” 三元组，其余位置标为等待。为了监督最终回答，标签模型还根据问题和规则答案虚构一段可能的检索响应，供最终答案训练使用。

词级目标随后用强制对齐得到的词时间戳映到语音块。连续提交若查询相同，只保留最后一次，其余改为等待，使重复搜索调用只对应一个有效目标。模型最小化每个语音块的下一词元负对数似然，另对最终答案词元计损失；若最后一个提交的裁决为 True，最终答案的条件上下文使用草案，若为 False 则使用模拟检索响应。原文以文字说明对每个语音块及最终答案词元计算下一词元交叉熵；该损失由文字说明给出。

下表汇总训练问题的来源、问题数、提交点数与草案判真比例。这里的 True 是提交点中抽样草案被判与标准答案同义的比例，按提交点统计，区别于按问题数或最终测试答案统计。

| Source | Questions | Commit points | True |
| --- | --- | --- | --- |
| TriviaQA | 24,168 | 46,172 | 37.9% |
| Wikipedia | 15,651 | 34,901 | 24.9% |
| Total | 39,819 | 81,073 | 32.3% |

表中的总计按两个来源的提交点合并计算：总问题数为 39,819，总提交点为 81,073，True 比例为 32.3%；把 TriviaQA 的 37.9% 与 Wikipedia 的 24.9% 做简单平均会得到不同结果。TriviaQA 的提交点判真比例更高，Wikipedia 更低，提示模型在不同来源上的参数知识可靠性存在差异；这一比例描述训练标签的分布，推理跳过检索时的正确率需另行由测试结果衡量。

#### 冻结边界、适配器与训练数据规模

模态对齐器先在 40,000 条语句上训练，包含 22,000 条 LibriHeavy 续写、4,000 条转写和 14,000 条合成问答。语音由 XTTS v2 以 24 kHz 合成，再下采样到 16 kHz；说话人来自 40 个 LibriSpeech test-clean 声音，且各来源共享。Whisper 词错误率超过 17% 的语句会被丢弃，词时间戳来自强制对齐。这些处理减少了合成语音与文字时间错位，但也会把训练分布限制在合成、短问答和相对清晰的声音上。

真正训练 SPAR 行为时，编码器和模态对齐器保持冻结，只更新新加的标记嵌入与语言模型中所有注意力和多层感知机层的秩 16 LoRA，缩放系数为 32。优化器为 AdamW，学习率 \(2\times10^{-4}\)，批大小 16，训练 3 个 epoch。每 1,200 步保存检查点，最终取开发集精确匹配率距最佳不超过 1 个百分点的最早检查点。关于 LoRA 可训练参数量、总参数量拆分与训练耗时，原文只给出上述训练设置。

这个冻结边界说明收益来自语言模型输出侧对新行为与特殊标记的适配；语音编码器维持原有参数且继续参与前向计算。该训练依赖已经对齐的语音—文本表示；换用别的编码器时，需先完成相应对齐，才能套用原文的提交串监督。标签由大语言模型生成，判断模型与写作模型的知识上限和偏差会被带进训练目标，构成方法的前提条件。

### 省去等待不等于跳过检索：主结果、条件正确率与阈值代价

#### 公平比较下的主要结果

评测在两个事实问答数据集 TriviaQA 与 Wikipedia 上进行，每个语料有 300 条开发样本和 333 条测试样本。所有流式系统都从同一个 SPAR-base 检查点出发，使用相同问题、相同训练目标侧监督框架，只在目标行为上不同。推理检索先在 21M 个 100 词段落上做 BM25（k1=0.9、b=0.4），取前 100 篇交交叉编码器重排，最后取前 3 篇合计截到 512 个语言模型词元。为模拟现实网络与检索服务，原文在每次搜索上分别加入 0.5、1、3 s 延迟。

时延指标是从最后一个语音词结束到第一个答案词元的平均首词元时延。所有系统共享同一 Oracle 端点判定器，统一在最后词后 300 ms 结束；时延在 RTX 4090 上按每一步模型计算与搜索延迟推进的虚拟时钟测量。显著性用测试问题的 95% 配对自助区间，重采样 10,000 次。非流式级联另用参考文本或 Whisper 转写整句作检索与问答，作为上限式参考；它们属于非流式对照。

下表把原文结果段中直接报告的关键数值按系统与指标重排。表中以斜杠并列的两值依次对应 TriviaQA 与 Wikipedia；条件中的 1 s、3 s 是人为加在每次搜索上的延迟。表格特意分开总体精确匹配率、无需等待检索回答的问题占比、这些问题的条件正确率以及相对首词元时延，使不同口径的百分比各有归属。

| 系统或对照 | 数据集 | 指标与条件 | 原文报告值 |
| --- | --- | --- | --- |
| SPAR-base | TriviaQA / Wikipedia | 无检索精确匹配率 | 47.7% / 32.7% |
| EOU-RAG | TriviaQA / Wikipedia | 回合末检索的精确匹配率 | 64.0% / 58.6% |
| Proactive RAG | TriviaQA / Wikipedia | 在 1 s 检索延迟下的首词元时延缩短量 | 266 和 331 ms |
| DJR | TriviaQA / Wikipedia | 无需等待检索即可作答的问题占比 | 34.2% / 19.2% |
| DJR | TriviaQA / Wikipedia | 精确匹配率 | 64.6% / 58.9%；与 EOU-RAG、Proactive RAG 的差异不显著 |
| DJR | TriviaQA / Wikipedia | 无需等待检索的答案正确率 | 78.1% / 71.9% |
| EOU-RAG | TriviaQA / Wikipedia | 对 DJR 所跳过同批题经检索后的正确率 | 78.1% / 73.4% |
| DJR 相对 EOU-RAG | TriviaQA / Wikipedia | 首词元时延缩短量，1 s 检索延迟 | 440 ms / 371 ms |
| DJR 相对 EOU-RAG | TriviaQA / Wikipedia | 首词元时延缩短量，3 s 检索延迟 | 1153 ms / 796 ms |
| DJR 相对 Proactive RAG | TriviaQA / Wikipedia | 首词元时延额外节省，3 s 检索延迟 | 808 ms / 365 ms |
| DJR 相对 Proactive RAG | TriviaQA | 首词元时延节省，1 s 检索延迟 | 174 ms |

DJR 的总体精确匹配率只比 EOU-RAG 高 0.6 和 0.3 个百分点，原文明确说与 EOU-RAG、Proactive RAG 的差异都不显著；真正的变化发生在时延与等待路径。DJR 在 34.2% 和 19.2% 的问题上跳过检索等待就作答，这样的无条件占比描述的是被跳过检索的问题集合，其内部正确率为 78.1% 和 71.9%，与 EOU-RAG 对同批题检索后的 78.1% 和 73.4% 接近。换言之，收益是利用参数知识减少等待；对应代价是跳过的答案中有约 21.9% 和 28.1% 错误，且 Wikipedia 上比同题检索低 1.5 个百分点。

延迟收益随外部搜索更慢而放大。相对 EOU-RAG，DJR 在 1 s 检索延迟下分别缩短 440 ms 和 371 ms，在 3 s 下缩短 1153 ms 和 796 ms；相对主动式检索，3 s 下额外节省 808 ms 和 365 ms。1 s 条件下，DJR 相对主动式检索在 TriviaQA 缩短 174 ms，在 Wikipedia 上两者首词元时延相近。这说明提前启动搜索与跳过等待是两种不同收益：前者主要来自查询更早发出，后者来自对已可凭参数知识作答的问题跳过检索等待。

#### 自判断质量、阈值与先删查询的代价

把直接学习的裁决换成草案词元平均概率，能看清“模型自信” 和“答案正确” 属于不同信号。原文报告学习得到的 DJR 裁决将受试者工作特征曲线下面积（AUROC）提高约 0.16，F1 提高约 0.20；被它接受的答案正确率提高 21.5 和 24.4 个百分点，最终精确匹配率提高 5.4 和 3.6 个百分点，其中 TriviaQA 的提升达到统计显著。词元概率测的是下一词元的局部置信，裁决则直接以草案与标准答案是否同义为监督，因此更适合决定是否跳过检索。

DJR-Draft First 的结果显示了提交顺序的代价。它的判断 AUROC 与 DJR 接近，但最后一个提交中的草案正确率只有 29.1% 和 24.6%，低于 DJR 的 36.3% 和 26.7%；跳过检索等待的答案正确率低 15.9 和 13.5 个百分点，总体精确匹配率显著低 7.2 和 6.6 个百分点。它跳过查询后能在末段省下 13–202 ms，因此多回答了少量无需等待的问题，却付出更大准确率代价。原文假设先写查询会把口语问题转成文本形式，之后的草案与判断因而更稳；该解释仍属假设，其与其他因素的区分留待后续实验。

下面这幅双面板曲线展示改变统一阈值后，精确匹配率与平均首词元时延的权衡；检索延迟统一加 1 s，黑圈标出 DJR 在阈值 0.5 的工作点。

![原论文 Figure 2：EM against mean TTFT with 1 s of added search latency across decision thresholds.](/audio-research-portal/images/papers/2612.35317/figure-2-f012fa45a2d62d3c.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 2）

*论文图 2：两个数据集的精确匹配率–平均首词元时延曲线，黑圈高亮 DJR 在阈值 0.5 处的点（原论文 Figure 2）。*

两张面板都把首词元时延向右增大。左面板 TriviaQA 的绿色实线在约 1,200–1,450 ms 区间进入约 64%–65% 的平台；右面板 Wikipedia 的绿色实线在约 1,400 ms 附近达到约 60%，继续增加等待后回到约 59%。这说明阈值提高带来的确定性收益存在饱和区间。灰色虚线多数区段低于绿色实线；阈值选择调整的是接受未等待回答的比例，模型权重保持不变。

原文把阈值从 0.05 调到 0.95：推理时若可信概率 \(P(\mathrm{True})\) 大于或等于阈值 \(\tau\)，就接受草案；低于阈值则等待检索。因此阈值越低，越多草案被判为可信，更多问题跳过检索等待，但准确率下降；阈值升高到 0.5 以后，精确匹配率基本在 1.5 个百分点内波动，却继续增加时延。阈值 0.5 因而提供较低时延与较高准确率的折中操作点；图中更高的精确匹配点出现在其他阈值。相同未等待比例下，学习裁决在 TriviaQA 的未等待比例约 25%–60% 区间比草案概率线高约 3–5 个百分点，在 Wikipedia 约 10%–40% 区间高约 2–4 个百分点；接受比例很高时两条曲线接近，Wikipedia 上概率线略好。这些比较适用于本实验的两个数据集和该固定检索延迟；跨领域适用性需另行验证。

### 合成单跳问答之外的边界与复现前提

证据的首要边界在数据本身。训练与测试问题虽然覆盖 TriviaQA 的 rc.nocontext 和 Wikipedia 语料，但语音由 XTTS v2 合成，说话人池只有 40 个声音，经过 Whisper 词错误率筛选，且问题主要是单跳事实型问答。作者在结论中把实验局限概括为合成语音与单跳问题，并指出未来才研究真实录音、多轮、多次工具调用和多跳问答。因此，结果说明流式提交串与自判断在受控短问答上有效；它没有证明在噪声环境、重叠说话、长对话、指代消解或需要多级证据合成的任务里仍能保持同样的选择性与准确率。

训练目标还依赖一个强文本大语言模型生成可操作前缀标签、改写草案、判真和虚构检索段落。这使标签规模可控，却把生成模型的观念、改写偏差和判断尺度带入语音模型。表 1 中 32.3% 的判真比例是这种标签过程的输出，测试时的“无需等待回答占比” 则是另一口径；两者不能互相替代。复现实验还需要保留连续提交去重、同一查询只取最后一次、最终未提交时强制提交、以及判断为 True 时不把检索文本塞入最终答案这些条件，否则数据流与时间测量都会改变。

部署边界同样明显。论文测量的是从最后词到首个答案词元的时延，并在 RTX 4090 上叠加人工搜索延迟；它没有披露完整回答延迟、实时因子、显存峰值、多并发吞吐或缓存策略。异步搜索必须支持提前发起、晚到响应与最新提交覆盖；真实服务里若请求不能取消或网络抖动更大，选择性等待的收益可能被检索服务排队抵消。阈值可以不改权重地调成更激进或更保守的操作点，但越低阈值越容易接受错误草案，这个代价在避开检索的比例上升时会扩大。

复现状态也需要分开判断。论文脚注称代码与模型权重将发布，但该发布状态未获确认；这既不等于已有可下载权重，也不等于存在可直接运行的系统。基础模型的 Qwen2.5-Omni-3B 与编码器名称清楚，构造训练数据和合成语音的流程也有文字说明，但仓库内容、许可证、标签数据是否一并公开都尚无法确认。一个可复现部署仍要解决异步检索接口、端点判定器、提交覆盖逻辑、阈值校准与合成语音说话人池复建；现有证据足以解释方法为何可能降低首词元等待，却不足以单独保证它在开放域产品环境达到同样权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：合成查询以 24 kHz 生成后下采样至 16 kHz；流式编码器以 12.5 Hz 输出，语音块长 560 ms，统一端点判定在最后词后 300 ms；检索延迟分别人为增加 0.5、1、3 s。原文未披露码率、通道数和 RTF。
- **训练与评测数据**：SPAR 训练集来自 TriviaQA 的 rc.nocontext 划分与 Wikipedia 构造问题，共 39,819 个问题、81,073 个提交点，其中 32.3% 的提交点草案被判为正确；模态对齐使用 40,000 条语句，其中 22,000 条 LibriHeavy 续写、4,000 条转写、14,000 条合成问答；语音由 XTTS v2 生成，使用 40 个 LibriSpeech test-clean 说话人，Whisper 词错误率超过 17% 的语句被丢弃。每个语料有 300 条开发样本和 333 条测试样本。
- **算力与训练耗时**：原文未给出 SPAR 训练所用 GPU、数量与训练时长。评测在同一台 RTX 4090 上以虚拟时钟计算每个模型步骤，并叠加人工设定的搜索延迟；统一端点判定在最后词后 300 ms 结束。
- **核心超参数与配置**：基础模型为 3B 参数的流式语音大语言模型，编码器 12.5 Hz、块长 560 ms；四层残差模态对齐器宽 4,096 维，含 LayerNorm 与 GELU，先用 BLSP 在 40,000 条语句上训练并冻结。SPAR 微调使用秩 16 的 LoRA（alpha=32）、AdamW、学习率 0.0002、批大小 16、训练 3 个 epoch；每 1,200 步保存一次，选择开发集精确匹配率距最佳不超过 1 个百分点的最早检查点。默认判断阈值 τ=0.5；BM25 参数 k1=0.9、b=0.4，取前 100 篇重排，再取前 3 篇合计截到 512 个语言模型词元。
- **推理速度与部署开销**：流式编码器每 12.5 Hz 输出，每 560 ms 构成一个提交机会；DJR 在 1 s 检索延迟下较 EOU-RAG 缩短平均首词元时延 440 ms/371 ms，在 3 s 下缩短 1153 ms/796 ms，3 s 下较主动式检索再省 808 ms/365 ms。原文未给出 RTF、显存峰值或吞吐量。
- **开源产物与协议状态**：论文脚注称代码和模型权重将发布于所给 GitHub 地址，但该地址当前是否可用未获确认；现有材料不能证明代码、权重或构造训练数据已公开。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.35317v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将部分语音上的主动查询、短草稿与可信判定统一为逐块提交，并用 True/False 重归一化在推理时调节等待比例，机制清晰可检验。

- 核心优势：同一 SPAR-base 起点的公平对照显示，DJR 在 TriviaQA/Wikipedia 的 judge EM 为 64.6%/58.9% 并保持与强基线相近，3 秒附加延迟下 TTFT 为 2508/2925 ms，且 34.2%/19.2% 问题无需等待检索。

- 核心优势：DJR verdict 的 AUROC 0.875/0.829 与无等待正确率 78.1%/71.9% 高于概率阈值对照 DJR prob 的 0.715/0.670 与 56.6%/47.5%，支持直接草稿判定监督的有效性。

- 主要短板：DJR 相对 EOU-RAG 与 Proactive RAG 的 EM 差异均不统计显著，且 Wikipedia 同批问题上无等待正确率比 EOU-RAG 低 1.5 点，不能宣称全指标领先。

- 主要短板：证据仅来自 XTTS v2 合成语音、40 个共享 LibriSpeech 说话人和单跳问答，并丢弃 WER 超过 17% 的样本，缺少噪声、真实麦克风与多跳泛化验证。

- 主要短板：TTFT 由 RTX 4090 虚拟时钟加固定搜索延迟和 Oracle 端点触发，并非真实服务墙钟延迟；Draft First 对照还同时改变提交顺序与是否跳过查询，使归因受限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
