---
title: "PATH: Policy Learning for Audio-Grounded Tool Use in Hop-Aware Agentic Retrieval-Augmented Spoken Question Answering"
date: 2026-12-30
draft: false
tags: [音频问答, 检索增强, 基准测试, 数据集, 音频大模型]
categories: [论文速递]
description: "PATH 把何时检索、怎样形成查询与如何利用证据写进可监督的语音问答轨迹，在真实联网评测中以更多检索动作换取答案分数提升，但任务组不匹配、金证据参照和联网可变性限制了外推。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.46021"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "PATH 如何学会在语音问答中按需联网检索"
paper_digest_original_title: "PATH: Policy Learning for Audio-Grounded Tool Use in Hop-Aware Agentic Retrieval-Augmented Spoken Question Answering"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.46021v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.46021v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.46021v1.pdf"
paper_digest_version_manifest_sha256: "7e546870f92b44793c4e18ec69e70a33ba1aa2dc73478d58c462835e1a71ae2e"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"}]
paper_digest_primary_method: "检索增强"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "PATH 把何时检索、怎样形成查询与如何利用证据写进可监督的语音问答轨迹，在真实联网评测中以更多检索动作换取答案分数提升，但任务组不匹配、金证据参照和联网可变性限制了外推。"
paper_digest_reader_sections: [{"heading":"闭卷语音问答为何无法覆盖实时外部知识","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"RagSQA 把问答写成带可变检索步数的交互轨迹","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语料与评测集的分层构造及隔离条件","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"PATH 在冻结声学编码器上训练 LoRA 策略","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"真实联网评测中的答案质量与检索行为","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"哪些结论仍受评测条件与复现边界约束","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Science and Technology Beijing, China"],"name":"Yuwen Wang"},{"affiliations":["University of Science and Technology Beijing, China"],"name":"Tian-hao Zhang"},{"affiliations":["University of Science and Technology Beijing, China"],"name":"Ziyang Jiang"},{"affiliations":["University of Science and Technology Beijing, China"],"name":"Yilin Ren"},{"affiliations":["University of Science and Technology Beijing, China"],"name":"Xueyan Chen"},{"affiliations":["Zhengzhou University, China"],"name":"Qingyu Pan"},{"affiliations":["Queen’s University Belfast, United Kingdom"],"name":"Chen Feng"},{"affiliations":["University of Science and Technology Beijing, China"],"name":"Xinyuan Qian"}]
paper_digest_abstract_sha256: "2d86243f218bb416a84816cb3a2e4f78c973d94f61089d7d08123b72d119f7e5"
paper_digest_sidecars: {"citation.bib":{"sha256":"1fecce7a0ff3637d56bc414280f6fd04b1bd40dbaa64a0532cc125a1689ee92b","url":"/audio-research-portal/client/papers/2026-12-30/2612-46021/citation.bib"},"citation.json":{"sha256":"d5d984214618d97dee78b594e9f14b2486940eed91015d7ccb5ec8fb2575fb1e","url":"/audio-research-portal/client/papers/2026-12-30/2612-46021/citation.json"},"citation.ris":{"sha256":"0465d266e1b77b7bf41b2edbf05c700534003777f8ae83fc013a59b5a615fe62","url":"/audio-research-portal/client/papers/2026-12-30/2612-46021/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1785c72541545316a440bb8215fa09e0220225cf486181b98b7227147c8bd7ed","url":"/audio-research-portal/client/papers/2026-12-30/2612-46021/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a44f63c64d9e9dd7ffded9fd0613154b71c2f409f91475b4f183a6e5fdf1ad3d"
paper_digest_api_reader_plan_sha256: "9238a20c1e8cb00f6aee01d242cfaa05223c6c53cfb4b9bcd53a23afd36d475a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3fb9e6e625b579ef8194c55d6993189bbd8af385b91bf11ab36d57f16a3f2026"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b098cd90bec6a404540796ea08281bf816dafd940d3b108c16ea02ba9726e7d9"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "08ebc7dc06219d978a2de16d933e3943e3630d80a418cca97a0d4022c1ef41af"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 PATH 如何学会在语音问答中按需联网检索

> 英文题目：*[PATH: Policy Learning for Audio-Grounded Tool Use in Hop-Aware Agentic Retrieval-Augmented Spoken Question Answering](https://arxiv.org/abs/2612.46021v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.4/10 | 清晰度 5.4/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yuwen Wang：University of Science and Technology Beijing, China
- Tian-hao Zhang：University of Science and Technology Beijing, China
- Ziyang Jiang：University of Science and Technology Beijing, China
- Yilin Ren：University of Science and Technology Beijing, China
- Xueyan Chen：University of Science and Technology Beijing, China
- Qingyu Pan：Zhengzhou University, China
- Chen Feng：Queen’s University Belfast, United Kingdom
- Xinyuan Qian：University of Science and Technology Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 语音问答（Spoken Question Answering, SQA）传统上以闭卷测试为主，默认答案可从语音本身得到，但真实问题常需要外部且可能变化的知识。大音频语言模型（Large Audio-Language Model, LALM）必须从语音中识别可用线索，判断是否需要检索、如何把线索转成可搜索查询，并依据返回证据继续检索或作答。本文把这一设定称为智能体式检索增强语音问答（agentic retrieval-augmented SQA, RagSQA），并指出仅向模型提供可调用的网页搜索工具，并不会自动产生有效的检索决策。

**核心思路与方法架构：** 关键不只是接入搜索接口，而是用完整交互轨迹教会模型何时检索、如何把语音线索转成查询，以及如何依据返回证据决定继续检索或作答。RagSQA-Corpus 从公开问答数据、公开视频中的真实语音和人工问答标注出发，由 Qwen3.5-122B 改写问题、生成含实体线索的口语段落、指定检索深度并构造轨迹，Qwen3-TTS 再合成多种声音，共得到 11,332 条、38.68 小时音频，其中零跳、一跳、二跳分别为 2,999、2,997、5,336 条，真实语音占 52.9%、TTS 占 47.1%。PATH 从 Qwen2-Audio-7B-Instruct 初始化，冻结音频编码器，仅以 LoRA 适配语言模型侧，监督完整轨迹中的推理、网页搜索调用和答案 token，使模型在听到语音与问题后学习直接作答或发出查询，并在检索证据返回后继续推理、查询或作答。训练使用单张 NVIDIA A100 GPU、LoRA 秩 64、alpha 128、学习率 3×10−4、两轮；推理时由阿里云服务执行搜索，每次查询取前 5 条结果作为证据。

**关键实验与核心代价：** RagSQA-Bench 含 1,189 个样本和 3.77 小时音频，分为直接回答（DA）299 个、单次检索（SR）301 个和多次检索（MR）589 个；这些设置的数据源和声学条件不同，并非匹配难度刻度。在真实网页 rollout 与 Agent Harness（智能体工具框架）下，PATH 的词元级总体 F1 为 56.0%，BERTScore 为 79.22%，较同一 Qwen2-Audio 基座在 Direct Answer 下的 17.6% 高 38.4 点，较其 Agent Harness 下的 15.8% 高 40.2 点。PATH 在 DA、SR、MR 的 F1 分别为 56.4%、34.7%、66.6%，平均搜索动作数依次为 0.40、1.15、1.96；其中 DA 的 0.40 表明仅靠语音不确定时仍会保守验证、校准尚有收紧空间，从 SR 到 MR 动作数增加 0.81，中位推理时间由 2.1 秒升至 2.9 秒，而 DA 为 1.3 秒。提供金标查询关联的完整正确知识后，PATH 的 SR、MR F1 分别从 34.7%、66.6% 升至 58.4%、84.7%，说明查询生成和真实网页检索仍有明显剩余损失；Gold Evidence 的长证据上下文成本更高，仅作为精度参考而非延迟目标。将 Qwen2-Audio 的 MR 评测从 Agent Harness 改为强制至少检索一次，F1 仅从 10.6% 升到 12.4%，表明强制调用搜索本身不足以解决问题。

**适用边界与深读导览：** 上述结论限定于自建 RagSQA-Corpus 与 RagSQA-Bench、中英文混合数据、Qwen2-Audio-7B-Instruct 主基座、阿里云搜索每次取前 5 条结果以及实时网页 rollout；换用其他检索服务、领域、语言或更大模型时的泛化尚未验证。真实语音与背景噪声会使 SR 中的实体定位更困难，PATH 的 SR F1 只有 34.7%，明显低于 DA 的 56.4% 和 MR 的 66.6%，但 SR 与 MR 的数据源和声学条件本就不同，不能视为匹配难度比较。金标证据同时提供正确查询关联的完整知识，且原文表中仍列出对应平均搜索动作数，故它只能界定查询生成与真实检索的合计损失，不能分别归因，也不宜把其动作数直接当作真实检索调用次数。可见证据中未见检索查询准确率、证据召回率或人工答案质量评测；实时网页结果还会随时间变化，复现需固定检索时点与环境。深读时应重点核查轨迹监督相对于单纯工具接口、强制检索与查询质量各自的作用，以及实时网页基准的时间可复现性和长证据上下文成本。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 闭卷语音问答为何无法覆盖实时外部知识

语音问答长期被当作闭卷任务，答案被假定已经包含在语音内容中；模型只需听懂涉及实体的叙述，再与问题对应。现实问题却常常只给出一个实体、事件或上下文线索，完整答案位于外部资料中，并且可能随时间改变。模型因此需要先判断语音本身是否足够，再决定是否检索、把哪些听到的线索写成查询，以及看到证据后直接作答还是继续检索。

已有路线分别处理了其中一部分。文本检索增强生成可以学习何时检索，但不直接面对语音里不稳定的实体识别；面向多模态集合的规划系统通常依赖已建索引或专门工具，SpeechAgent-R 也主要编排任务化的音频技能。开放网页检索则需要从开放语音输入出发，把听到的线索转成查询。换言之，听懂一段话、拥有搜索入口和学会搜索属于三项不同能力。

真正困难的是策略而非按钮。真实视频里的自然停顿、背景噪声和不精确指称会使关键实体被听错或省略；关键实体一旦进入查询时偏离原意，后续证据再丰富也往往难以弥补。即使给出工具说明，模型也可能完全不查、无必要地反复查，或只查一次便停在错误证据上。因此，平均搜索次数可以描述行为与调用成本，答案质量则需另行考察。

论文把这类问题定义为智能体式的检索增强语音问答（RagSQA），并构建可监督的交互轨迹数据与真实联网评测集。其方法 PATH 将检索时机、查询形成、证据利用和后续决策纳入完整交互轨迹训练；评估时同时考察答案质量、动作次数与时延代价。

### RagSQA 把问答写成带可变检索步数的交互轨迹

#### 可变检索步数的统一表示

给定语音输入 \(u\) 与问题 \(q\)，模型输出最终答案 \(y\)。论文把一次交互写成 \(\hat{\tau}(u,q)=((s_i,e_i)_{i=1}^{K},y)\)，其中 \(s_i\) 是第 \(i\) 次检索查询，\(e_i=R(s_i)\) 是搜索工具 \(R(\cdot)\) 返回的证据，\(K\) 为检索步数且允许为 0。\(K=0\) 时直接依据 \(u\) 与 \(q\) 给出 \(y\)；\(K>0\) 时，模型需要用语音线索形成查询，并让已返回的证据参与后续查询或最终答案。

训练语料按构造时的检索深度分为直接回答、单次检索和多次检索三类，对应 0、1、2 次搜索。这里的 0、1、2 是样本标签中的计划深度；评测时模型仍可在每次证据返回后决定是否追加查询，所以实际轨迹长度 \(K\) 可以变化。论文用平均搜索动作数记录这种变化，同一类样本在评测时也可经历不同的动作序列。

#### 两条决策路径及证据的角色

下面的任务流程图概括同一段语音分出的两条决策路径：问题能否仅靠语音回答先被分开；若能则直接产出答案；若不能，外部知识需求会被转成检索、证据查看和推理，并允许从推理阶段再发出后续查询。该图只规定任务分支，具体声学前端或模型层结构可在方法其余部分查看；读者可先看两条分支何时分开，再追踪证据如何影响后续生成。

![原论文 Figure 1：The RagSQA task. Given a spoken passage and question, the model either answers directly or…](/audio-research-portal/images/papers/2612.46021/figure-1-0eb7edd57a6b051c.png)

*论文图 1：RagSQA 任务的两条分支：语音可直接作答，或经多轮检索、证据与推理后作答（原论文 Figure 1）。*

流程上支在问题可由语音回答时直接输出答案；下支在需要外部知识时先检索，再让证据与推理共同决定是否发出后续查询，最后给出答案。指向“传统语音问答在此不足” 的虚线说明，若仍按闭卷思路处理下支，外部证据就缺少进入答案形成过程的入口。这一分支结构把“要不要查” 和“查到后怎么办” 放在同一条轨迹中。

这里还要区分检索与特征融合。搜索工具返回文本证据 \(e_i\)，按文中任务定义，它进入后续查询或答案生成；方法说明聚焦文本证据在交互顺序中的作用，声学编码表示与检索文本之间的向量级融合细节未在原文展开。训练阶段按轨迹时间顺序对已经给定的推理、搜索调用与答案段施加监督，推理阶段也从输入向前逐词元续写，收到工具返回后再生成下一段。查询由语音线索和已有证据产生，答案在证据之后生成，训练监督与部署推理共享这一向前顺序。

### 语料与评测集的分层构造及隔离条件

#### 轨迹语料的生成与核验

RagSQA-Corpus 首先从公开数据集收集问答对与支撑知识，也从公开视频选择真实语音片段并人工标注问答。为迫使模型依赖听到的内容，Qwen3.5-122B 把公开问题中的显式实体替换为指称性描述，再生成包含关键实体线索的自然口述段落；Qwen3-TTS 以多种声音把这些段落合成为语音。这样，问题本身不再直接送出实体名，语音线索成为检索入口。

随后，Qwen3.5-122B 为每个问答对指定 0、1 或 2 次检索，并生成相应轨迹。直接回答样本直接生成推理；单次与多次检索样本利用来源证据和答案生成推理，以及不含未解决指代、可独立搜索的标准查询，并在轨迹中保留查询和检索证据。人工核对纠正不完整查询、答案泄漏与轨迹不一致，还删除音频不可用样本。最终语料含 11,332 个样本、38.68 小时音频，其中 0、1、2 次检索分别为 2,999、2,997、5,336 个；真实语音占 52.9%、合成语音占 47.1%，中文占 13.2%、英文占 86.8%。

#### 评测集的来源互补与数据隔离

评测集 RagSQA-Bench 沿用同一构造协议，但采用与训练语料互不相交的来源实例、音频片段和关键实体；它共含 1,189 个样本、3.77 小时音频，其中直接回答 299 个、单次检索 301 个、多次检索 589 个。真实语音 600 个、占 50.5%，合成语音 589 个、占 49.5%；中文占 16.8%，英文占 83.2%。这些数量同时决定了总体列可能受哪一组影响；原文的聚合权重尚未披露。

数据来源也不对称。单次检索的问答来自公开视频中人工选择的真实语音片段；多次检索则由 HotpotQA 的 294 个实例和 2WikiMultihopQA 的 295 个实例组成，并使用合成的较干净语音。原文明确说这些设置的区别在来源与声学条件，并不构成严格匹配的难度量表，所以单次与多次检索的分差应结合来源和声学条件解读。

评测时，模型必须自己生成查询，并通过真实网页搜索取得证据；评分同时考察答案与检索决策，标准证据只在训练轨迹中提供。搜索经过阿里云服务，每条查询取前 5 条结果作为证据。这一运行方式让结果贴近开放网页，也把可复现性部分交给当时的外部搜索状态，复现时需记录相应的运行条件。

### PATH 在冻结声学编码器上训练 LoRA 策略

#### 参数冻结、训练监督与组合示意

PATH 从 Qwen2-Audio-7B-Instruct 初始化，用 RagSQA-Corpus 中经核验的完整轨迹进行 LoRA 有监督微调。训练只更新语言模型一侧的 LoRA 参数，声学编码器保持冻结；监督对象是生成的推理、网页搜索调用和最终答案词元。论文报告 LoRA 秩为 64、缩放系数为 128、训练 2 个轮次、学习率为 \(3\times10^{-4}\)，在单张 NVIDIA A100 GPU 上完成。可训练参数量、优化器状态显存与训练总时长属于现有材料中的待补信息。

下面的组合示意图把三件事并排呈现：语料如何从公开问答与人工语音生成并核验，PATH 如何冻结声学编码器、只训练语言模型中的低秩分支，以及同一语音问题在无搜索和发起一次搜索时的结果差异。它可用于核对训练阶段哪些部分更新、每个生成词元属于哪种监督类型，也便于区分参数更新、监督对象与推理结果这三个层面。

![原论文 Figure 2：a) RagSQA-Corpus construction from public QA sources and annotated real speech.](/audio-research-portal/images/papers/2612.46021/figure-2-00c0196260bbf648.png)

*论文图 2：RagSQA-Corpus 构造、PATH 的 LoRA 训练与有无搜索的案例对照（原论文 Figure 2）。*

组合图左侧从公开问答与人工语音出发，经 Qwen3.5-122B 改写问题与口述段落、Qwen3-TTS 合成语音，再生成并人工核验直接回答、单次检索和多次检索三类轨迹；中部把语音编码器标为冻结，并在原语言模型旁加入可训练的低秩分支，只对思考、搜索调用和答案词元计监督；右侧对照两种推理结果，基础 Qwen2-Audio 加工具框架时工具调用为 0、未发起搜索，PATH 发起 1 次搜索后依据返回知识作答。

中部画出的原语言模型权重 \(W_0\) 被冻结，旁路用可训练低秩矩阵 \(A\)、\(B\) 修正输出，因此变换写成 \(W_0x+BAx\)。这表示 PATH 以冻结的声学编码器和语言模型主干为基础，由低秩分支学习把听到的线索组织成检索决策、工具调用与答案；低秩分支之外的参数分组细节以原文披露为准。

#### 从 1 秒语音到检索与回答

为把端到端路径落到一个具体尺度，可把一段 1 秒的语音片段作为教学例，并配一个问题文本；这只是说明用的例子，论文样本时长与分布以其语料报告为准。语音与问题进入同一个大型音频语言模型条件上下文后，PATH 先生成是否搜索的内部判断。若决定搜索，就把生成的查询送到外部搜索接口，将返回的前 5 条结果加入上下文，再生成后续查询或最终答案。

论文没有披露采样率、帧长或帧率、码率、编码器层数与输出维度、每秒词元数、码本或跨模态投影维度，所以无法为这 1 秒音频给出可核验的张量形状、帧数或汇合维数，也不能虚构声学前端的拆分与拼接。原文也没有说明码本量化步骤。可确定的是：搜索返回的是文本证据，不是与声学表示做张量拼接的特征；最终从语言模型侧读出的是决策、工具调用、推理和答案词元。

训练与推理的时间方向都是向前的。训练从完整轨迹中已经给出的思考、工具调用和答案段取得监督；推理从语音与问题开始逐词元生成，并在外部工具返回后继续生成。系统没有扩散去噪式的反向采样，也没有先猜答案再反推查询的步骤。脉冲或流式前端如何切块、是否存在前瞻窗口均未披露，因此只能确认任务级先后顺序，不能据此承诺逐帧流式时延。

### 真实联网评测中的答案质量与检索行为

#### 评测口径、直接回答与工具框架的反例

评测在 RagSQA-Bench 上进行，要求模型生成查询并通过真实网页搜索取回证据，标准证据在训练轨迹中提供。比较 3 种条件：直接回答只依赖语音；工具框架提供工具说明与搜索入口，并把是否检索留给模型；强制检索推理只用于单次与多次检索对照，要求至少发出一次查询，之后仍可追加查询再作答。检索条件共享同一工具框架，同一主干下 PATH 与对照的差别可归于训练得到的检索决策、查询形成和证据使用，搜索入口保持一致。

指标包括逐词元 F1、BERTScore 和平均搜索动作数 \(\bar S\)：前两者越高表示答案匹配或语义相似程度越高；\(\bar S\) 描述检索行为与调用成本，需要与答案指标合看。原文没有说明总体列是按直接回答、单次检索、多次检索三个子集做宏平均，还是把所有样本合并计算；三组样本量分别为 299、301、589，两种口径会产生不同结果，重算时需保留这一口径差异。论文也尚未报告方差或置信区间。

直接回答条件下，所有对照模型的总 F1 都低于 40.0%。较强的是 Kimi-Audio 的 38.2% 与 Qwen3-ASR 加 Qwen3.5-9B 的 39.7%，二者接近；同一主干 Qwen2-Audio 为 17.6%。单次检索组明显更难，例如 Kimi-Audio 从直接回答组的 41.3% 降到 27.9%，Qwen2-Audio 从 31.1% 降到 8.1%。作者认为真实视频语音与背景噪声使实体定位更难，后续搜索难以挽回一开始听错的线索。

只开放工具入口没有带来稳定收益。加入同一工具框架后，Kimi-Audio 的总 F1 从 38.2% 降到 24.0%，MiDashengLM 从 32.0% 降到 17.8%，Qwen2-Audio 从 17.6% 降到 15.8% 且平均搜索动作数为 0.00 次，即在该设置下从未调用搜索；Kimi-Audio 与 MiDashengLM 的平均动作数也只有 0.88 次和 0.09 次。这是一个明确的负结果：搜索入口可用，与模型掌握何时查、如何把语音线索写成有效查询之间仍有距离。

#### 强制检索的差异与 PATH 的收益

强制至少检索一次后，单次与多次检索组的表现因模型而异。Kimi-Audio 在多次检索组从工具框架的 22.7% 升到 48.0%，其报告的平均动作数由 0.93 次变为 0.91 次；MiDashengLM 在该组从 14.1% 升到 45.5%；Qwen2-Audio 则只从 10.6% 升到 12.4%，并平均检索 1.00 次。可见动作数接近一次与有效检索之间仍有差距，查询是否抓住语音线索、返回证据是否被正确使用才是剩余瓶颈。

这里有一个表中的字面现象：强制检索条件被称为“至少一次查询”，但 Kimi-Audio 在单次和多次检索的 \(\bar S\) 分别写 0.59 次与 0.91 次，MiDashengLM 在单次检索的 \(\bar S\) 写 0.55 次，均低于 1.00 次。上述数值按原文保留；查询门槛与平均动作数之间的口径解释在现有材料中尚未给出，重算时需据此核对分母。

主结果表的 PATH 行显示，直接回答、单次检索、多次检索和总体的 F1 分别为 56.4%、34.7%、66.6% 和 56.0%，BERTScore 分别为 83.14%、68.40%、82.75% 和 79.22%。在金证据之外的展示行中，PATH 在四个 F1 列均为最高。这里比较的是同一真实联网评测表内的行；金证据条件属于另一参照，需与真实证据成绩分列理解。

以同一 Qwen2-Audio 主干为参照，PATH 的总体 F1 比直接回答的 17.6% 高 38.4 个百分点，比工具框架的 15.8% 高 40.2 个百分点，与原文摘要和结论给出的差值一致。作者将收益归于轨迹监督学到的检索决策与证据条件推理，声学编码器保持不变；两个差值都针对总体列，子组收益需分开看。

PATH 的平均搜索动作数在直接回答、单次检索、多次检索上依次为 0.40、1.15、1.96 次，总体为 1.36 次；从单次检索到多次检索增加 0.81 次。作者说直接回答组仍平均搜索 0.40 次，反映证据不足时的保守核验，并承认校准仍可收紧。动作数与答案正确性各自衡量不同方面，但它与多次检索组更高的 F1 同时出现，显示 PATH 的检索深度随任务变化。任务组来源不同，这一相关性需结合来源差异解读。

#### 金证据、时延与分组混杂

所谓金证据条件，是用与完全正确标准查询配套的完整相关知识替代真实检索结果，因此它同时改变查询正确性与证据完整性。该条件下单次检索 F1 从 34.7% 升到 58.4%，多次检索从 66.6% 升到 84.7%，动作数分别为 1.00 次和 2.00 次。由于使用理想查询与完整知识，这是理想上限参照，需与 PATH 的真实联网成绩分列；剩余差距综合反映从语音形成查询和从网页取回证据两阶段的损耗。

成本方面，原文报告 PATH 的中位推理时延从直接回答的 1.3 秒升到单次检索的 2.1 秒和多次检索的 2.9 秒。金证据省去搜索接口调用，却仍报告 3.9、9.9 和 17.0 秒的耗时，说明长证据上下文本身代价很高；作者据此把它定位为准确率参照。现有数据给出中位数，尾部时延和调用的经济成本尚缺。

单次检索的分组分数低于多次检索还混有声学差异：前者是公开视频的真实语音，后者使用合成的较干净语音，而且两类任务并非匹配难度量表。因此分组数值应结合来源与声学条件解读，不能只归于搜索深度；能够确认的是，真实语音上的线索定位和查询形成尤其困难。

### 哪些结论仍受评测条件与复现边界约束

#### 统计与覆盖边界

上述收益是在特定语料构造与联网条件下观察到的。训练语料与评测集虽在来源实例、音频和关键实体上隔离，仍是单次静态划分；跨时间漂移测试与重复联网测试尚缺。开放网页的排序与内容会变化，因此长期稳定性和部署时的网页分布仍需验证。

评测使用逐词元 F1 与 BERTScore 等自动计分；人工答案质量评分、随机种子、重复训练次数、置信区间与显著性检验均属现有报告中的待确认项。总体列的宏平均或样本合并口径也尚未说明，因此几分的子组差距、排序稳定性和统计显著程度都需要补充材料后判断。评测集中英文占 83.2%、中文占 16.8%，但分语种结果尚缺，两种语言上的表现差异有待报告。

#### 复现与部署条件

部署所需的信息同样需要补齐：现有材料报告了模型与训练设置，采样率、帧长或帧率、码率、编码器与词元维度、可训练参数量、显存、吞吐、RTF 或 TTFA，以及推理温度、采样或束搜索设置仍待披露。它只给出三组中位时延，尾部时延与失败案例分布尚缺；声学前端的精确形状、实时流式处理能力和特定硬件预算下的吞吐结论都需要这些参数支持。

工程选型上，PATH 用更多平均检索动作换取更高的答案分数；是否值得取决于搜索接口费用、时延上限和对错误检索的容忍度。强制检索能让 Kimi-Audio 等模型在多次检索组改善，Qwen2-Audio 的查询质量仍构成瓶颈，说明单纯增加查询次数作用有限。金证据参照还说明即使无需调用搜索接口，长上下文仍可能比联网搜索更慢，低时延部署需要另行优化上下文处理。

复现要分别确认三件事：训练语料与评测样本是否可获得、训练后的模型权重是否可获得、整套系统能否在真实搜索服务上直接运行。论文只称数据与代码将发布；本次材料没有可核验的当前作者资源，也没有说明训练后权重已公开；联网评测还依赖阿里云返回的前 5 条结果，服务状态和排序变化会影响复现。因此现阶段可确认的是发布计划，实际可直接运行的公开系统仍待资源核实。

综合来看，PATH 最强的证据是：把检索决策纳入完整轨迹训练后，同一 Qwen2-Audio 主干的答案 F1、BERTScore 与搜索行为均发生变化；机制上最重要的是按证据需求调整检索步数，而不是固定每次都查。代价是额外查询、时延和对外部服务状态的依赖。要推广到全部语种、声学条件、时延预算与动态网页分布，仍需更多验证；金证据差距显示，从语音线索生成可靠查询仍是主要瓶颈。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长或帧率、码率、前瞻延迟、RTF 或 TTFA；只给出训练音频 38.68 小时、评测音频 3.77 小时及中位推理时延。语音合成采用 Qwen3-TTS 并覆盖多种声音，但未给声学参数。
- **训练与评测数据**：训练用 RagSQA-Corpus：11,332 条轨迹、38.68 小时音频，0/1/2 次检索为 2,999/2,997/5,336 条，52.9% 真实语音、47.1% 合成语音，13.2% 中文、86.8% 英文。评测用 RagSQA-Bench：1,189 条、3.77 小时，299/301/589 条分属直接回答、单次检索、多次检索，中文 16.8%、英文 83.2%。语料经 Qwen3.5-122B 生成改写并人工核验；PATH 初始化自 Qwen2-Audio-7B-Instruct。
- **算力与训练耗时**：训练在单张 NVIDIA A100 GPU 上完成；原文未给显存、混合精度、训练总时长或评测硬件。真实联网检索通过阿里云服务并取前 5 条结果。
- **核心超参数与配置**：PATH 以 Qwen2-Audio-7B-Instruct 为初始模型，语言模型原主干和声学编码器冻结，仅更新 LoRA；LoRA 秩 64、缩放系数 128，训练 2 个轮次，学习率 0.0003。每个查询取前 5 条检索结果。推理温度、采样和束搜索设置未披露。
- **推理速度与部署开销**：PATH 中位推理时延：直接回答 1.3 秒、单次检索 2.1 秒、多次检索 2.9 秒；平均每样本搜索动作数依次为 0.40、1.15、1.96 次，总体 1.36 次。模型参数量只知主干 Qwen2-Audio-7B，未给总参数与可训练参数细分；显存、吞吐、RTF、TTFA 未披露。金证据条件报告 3.9、9.9、17.0 秒。
- **开源产物与协议状态**：论文仅称数据与代码将发布；本次没有可核验的作者资源，未说明训练后 LoRA 权重、RagSQA-Bench 或演示系统已公开，也不能据此声称整套系统可直接运行。
- **附录与补充材料要点**：所给材料未见附录；正文未报告随机种子、置信区间、按语种拆分或失败案例分布。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.46021v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在自建 RagSQA-Bench 的真实网页 rollout 中，PATH 总体 F1 56.0、BERTScore 79.22，高于表中代表性 Kimi-Audio、Qwen2-Audio 与级联基线的总体指标，且 DA/SR/MR 子集 F1 均为该表最高。

- 核心优势：提出统一轨迹形式化并构建覆盖零跳、一跳、二跳的 11,332 条、38.68 小时语音检索语料，为音频驱动检索决策提供结构化监督。

- 核心优势：通过同基座 Agent Harness、Retrieval-Required 与 Gold Evidence 对照，显示仅提供工具接口或强制检索并不足以达到 PATH 的效果，诊断价值较明确。

- 主要短板：Retrieval-Required 要求至少检索一次但多个平均动作数低于 1.00，PATH 混列且 All 覆盖口径不同，Gold Evidence 动作数又与其避免搜索 API 调用的说法冲突，构成表文口径矛盾。

- 主要短板：仅使用单一基座和自建基准，未报告查询准确率、证据召回率、真实语音/TTS 与中英文分组、重复运行方差或显著性检验，跨搜索服务与跨语言泛化未验证。

- 主要短板：检索依赖实时阿里云结果且未给出搜索日期、地区、版本或缓存，训练与评测的解码、批量、损失掩码和最大检索轮数等关键配置未披露，影响复现。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
