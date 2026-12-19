---
title: "Pine Voice 1.0: Real-Time Reasoning for Complex Tasks"
date: 2026-12-18
draft: false
tags: [语音代理规划与工具使用, 强化学习, 基准测试, 实时处理, 高效推理]
categories: [论文速递]
description: "Pine Voice 1.0 以可自适应交错的推理、回复、工具调用与语音控制块，使复杂语音任务能在推理未全部结束时推进决策，在 pine-negotiate 取得 85.2% 准确率和 0.75 s 中位首音延迟，代价是部分基准不及对手、延迟高于最快系统且声学规格与复现证据不完整。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28768"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Pine Voice 1.0 如何用自适应交错推理支撑实时语音任务"
paper_digest_original_title: "Pine Voice 1.0: Real-Time Reasoning for Complex Tasks"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28768v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28768v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28768v1.pdf"
paper_digest_version_manifest_sha256: "cd50da7759a42fce3b328fe2e8897c1eb9ccc132490ad898631e09fdcf4bef54"
paper_digest_primary_task: "语音代理规划与工具使用"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 5.5
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "Pine Voice 1.0 以可自适应交错的推理、回复、工具调用与语音控制块，使复杂语音任务能在推理未全部结束时推进决策，在 pine-negotiate 取得 85.2% 准确率和 0.75 s 中位首音延迟，代价是部分基准不及对手、延迟高于最快系统且声学规格与复现证据不完整。"
paper_digest_reader_sections: [{"heading":"复杂语音任务为何需要边推理边推进","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以自适应交错块连接语音、推理与工具调用","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从短推理冷启动到奖励驱动的自适应长度","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"协商、智能体与文本推理基准上的收益和代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练曲线、开头填充词与机制归因边界","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"声学规格、评测公平性与复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hao Fu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Rui Jin"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Arvin Xu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Noah Shi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Vincent Sun"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Stanley Wei"}]
paper_digest_abstract_sha256: "4188740c49973d34a50f65037d45012f4dbe63b73726e09949a12a7c7f38342d"
paper_digest_sidecars: {"citation.bib":{"sha256":"71a14eb8be98f5d3031bcddcdc791062f735c6223d8368d1eec016890d854845","url":"/audio-research-portal/client/papers/2026-12-18/2612-28768/citation.bib"},"citation.json":{"sha256":"58608b2aca038c16147aacb593df7702b0e70736d0d350bccce6830df559fd49","url":"/audio-research-portal/client/papers/2026-12-18/2612-28768/citation.json"},"citation.ris":{"sha256":"a9dba9a63e8c2d6342885d8e835e8e6520fa063f5a74921405a2f9a5111e3d3e","url":"/audio-research-portal/client/papers/2026-12-18/2612-28768/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3fe75fb45651c04bc760b24a125890fa794fd90fd72d50732724af25826c54b1","url":"/audio-research-portal/client/papers/2026-12-18/2612-28768/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4eb67578d8054ac724796dae685b5dac880253d8c5ab822fd3f3e2940951769f"
paper_digest_api_reader_plan_sha256: "6ddf1a469a7d4e836af64dd026715e215919c9a5659e65219550b1b836617cfb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c9c445fd7c4981febb28d10da6885e843da74f4d9004fe319265cf79ff4201ab"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "96f9d923110208a7c2535b96d3e82ec3f72bb1e3ce3b3584be46ae147189dd1d"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2d72395b2da5e172961cce36f3235cdd1d7eedd681b49c774dd27c10a803042e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Pine Voice 1.0 如何用自适应交错推理支撑实时语音任务

> 英文题目：*[Pine Voice 1.0: Real-Time Reasoning for Complex Tasks](https://arxiv.org/abs/2612.28768v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.5/10** | 创新 6.3/10 | 技术严谨 5.8/10 | 实验充分 5.6/10 | 清晰度 5.5/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 3.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Hao Fu：机构信息未能从 arXiv PDF 文本可靠映射
- Rui Jin：机构信息未能从 arXiv PDF 文本可靠映射
- Arvin Xu：机构信息未能从 arXiv PDF 文本可靠映射
- Noah Shi：机构信息未能从 arXiv PDF 文本可靠映射
- Vincent Sun：机构信息未能从 arXiv PDF 文本可靠映射
- Stanley Wei：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 实时语音代理在电话协商、账单争议等任务中，必须一边理解用户目标与约束，一边比较报价或办理路径并及时回应。若等待全部推理完成再开口，对话会停顿；若只追求首个声音，则可能用“让我查一下”等开场填充语拖延实质回答。论文指出，固定长度分块或严格“先推理、后回复”的顺序难以兼顾任务推进和响应速度，而协商场景要求代理在预算、承诺期和设备费等冲突条件下，于对话进行中作出下一步决定。

**核心思路与方法架构：** Pine Live-R1 以 Qwen3.8-27B 为骨干，采用因果语言模型；输入由用户语音块、工具返回结果和此前模型输出组成，输出为推理、面向用户的回复、工具调用和语音控制等交错块。各块的顺序与长度由模型结合前文自行决定，使一个推理块足以支持下一句回复或下一项动作，而不必先解决整个任务。工具始终异步执行，模型在等待结果时仍可继续生成；用户打断后，尚未播放的回复词元与未执行的工具调用会从模型输入中排除，使模型看到的历史与用户实际听到的内容一致。训练依次包括监督微调（SFT）、以群组相对策略优化（GRPO）为核心的强化学习（RL）以及多教师同策略蒸馏（MOPD）；SFT 阶段采用短推理块，论文称其使推理长度下降 90%，但造成明显性能损失，随后由 RL 恢复并学习自适应推理长度。

**关键结果与代价：** Pine Voice 1.0 在 pine-negotiate 上报告 85.2% 准确率，高于最强基线 Grok Voice 3.0 的 75.6%；其中位响应时延为 0.75 秒，高于 Grok Voice 3.0 的 0.50 秒和 Gemini 4.0 Live 的 0.71 秒。在 τ-voice 1.0 上，Pine Voice 1.0 的 Pass@1 为 87.3%，高于 Gemini 4.0 Live 的 75.0%。在 BIG-Bench Audio 上，Pine Voice 1.0 的准确率为 94.9%，低于 Grok Voice 3.0 的 98.5%、Gemini 4.0 Live 的 98.3% 和 Gemini 3.8 Live 的 97.7%；其首次可听音频时延（TTFA，越低越好 ↓）为 0.73 秒，高于 Gemini 4.0 Live 的 0.39 秒。文本评测中，Pine Live-R1 报告 0.15 秒时延，并在亚秒模型中于 8 个基准中的 5 个领先，但在 BBH、SuperGPQA 和 DROP 上落后；原论文正文称时延高于 1 秒的模型在 7 个基准上得分更高，而同表可逐格核对为 8 个。

**适用边界与深读导览：** 上述结果限于论文自建的逐步回放评测评、公开接口版本及各自推理服务条件，不能直接证明完整真实通话、不同语言或不同服务预算下同样成立。pine-negotiate 主要要求在给定历史后续写下一步，并由 LLM 依据细则同时检查回复与工具使用；其样本量、划分、判分一致性和人工审核未报告，且 TTFA 只表示代理开始发声，可能奖励没有实质进展的开场语。深读时应重点核查块顺序与长度的奖励塑形、打断后的状态处理、文本基准中时延分组与表文出入，以及缺失的关键消融、统计区间和真实部署成本。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 复杂语音任务为何需要边推理边推进

实时语音代理要在不断变化的口语对话中理解目标、约束和动作，同时保持对话推进。协商尤其困难：代理要分清硬约束与可让步偏好，跟踪已作承诺，比较多个报价，并在时间压力下决定下一句话或工具调用；若等整个任务想清再开口，对话会停顿，用户可能打断或错失机会。工具结果可能晚到，用户的新信息与打断会改写上下文，而模型说出的话会立即成为历史。这些条件要求推理与说话并行，并使每轮对话都能形成可用的下一步，慢而完整的离线推理因此难以直接套入实时电话。

近期的实时语音工作多把重点放在低延迟与拟人交互，如犹豫、附和和打断；复杂任务还需要持续推理。另一些方案把输出切成固定长度块，例如 200 ms，或强制先推理后回复。固定块与固定顺序便于调度，却把推理、回复和工具调用约束在预设排列里，长推理会把开口拖后；块边界若与语义决策错位，回复、核实或承诺还可能落在不合时宜的位置。

单看首音时间，容易把“让我查一下” 之类填充语当成进展：这些词可以先占住音频通道，而答案仍在形成。因此评价需要同时看任务是否成功、工具调用是否正确，以及说的是否是有用回复。论文把协商准确率与响应延迟成对报告，并把开头填充语单列分析，目的就是区分“先出声” 与“有进展”。

更合适的机制是让模型在最小可独立推进的语义块上工作：够回答一个问题就先回答，需要核实就发工具调用，在等待工具结果时继续当前对话，用户纠正到来时丢弃未说出的内容。由此引出 Pine Live-R1 的自适应交错设计，其核心是让模型决定下一块的类别、顺序和结束位置；块边界随当前决策变化，音频窗长则作为另一层工程参数。

### 以自适应交错块连接语音、推理与工具调用

Pine Voice 1.0 是面向电话与语音助手的部署型代理。核心模型 Pine Live-R1 采用因果语言模型结构，骨干为 Qwen 3.8-27B。模型把用户语音块、工具结果和前序模型输出放入同一上下文，再生成交错的推理、回复、工具调用与语音控制块；每块以已经进入上下文的前序块为条件。

#### 自适应交错块与固定设计的差别

与固定长度分块或严格按“先推理、后回复” 排序相比，Pine Live-R1 让模型自行决定推理、回复、工具调用和语音控制四类输出块的顺序与长度，形成尽量最小自足的语义块，并在合适时先给出回复。块结束位置由模型决定，任务成功优先于固定长度约束；当请求含有可独立回答的部分时，模型可先处理一项，再进入下一项。论文还报告采用紧凑工具调用格式并缩短推理序列，同时性能未见显著退化；格式压缩比例及定量对照尚待补充。

这些输出块共享同一词元流，去向分为 4 路：面向用户的回复进入语音输出，推理留在模型内部，工具调用交给外部执行器，语音控制信号驱动语音行为。论文在此只概述语音控制信号的作用，其信号集合、到语音合成或声码器的映射，以及对停顿、附和与轮次的具体调节方式属于后续技术细节；图例列出输入、回复、推理与工具调用四类，语音控制的专项类别尚待说明。

这里的“块” 指模型输出词元流上的连续片段，可含若干词元；文中以固定 200 ms 分块作为对照做法。论文优先考虑任务成功，块长度由模型决定。块时长分布、各类型块的平均长度与最大长度尚需专门报告，图中的编号表示逻辑次序，毫秒时长需另行给出。

下面的流式示意给出一个纠错例子：用户先说周五晚上 7 点订 2 人桌，随后改口为周六；模型在两段用户语音之间已经生成回复、推理和一次追问，并在纠正后调用查位工具。

![原论文 Figure 3：Pine Live-R1 generates interleaved minimally self-contained chunks of reasoning, response, tool…](/audio-research-portal/images/papers/2612.28768/figure-2-b2eeab76ec3b9090.png)

*论文图 2：推理、回复、工具调用与中断丢弃的流式块示意（原论文 Figure 3）。*

第一段用户请求进入上下文后，模型输出第一块回复，表示周五晚上 7 点为 2 人订桌，接着生成第二块推理；第三块追问“Any special requests?” 在图中被红叉标出，表示该句在用户改口时尚未说出，按图注规则应从后续模型输入中排除。用户的周六纠正随后进入上下文，模型生成第四块推理、第五块回复“Let me check Saturday at seven.”、第六块 check_availability 工具调用与第七块。

工具异步执行期间，模型继续生成后续推理与回复；结果返回后追加到输入，并产生第八至第十一块。未执行的工具调用同样按图注规则排除在输入之外，使模型看到的自身历史与用户实际听到的内容保持一致。图例把绿色、灰色与橙色分别用于回复、推理与工具调用，蓝色用于输入；语音控制信号在该图中的颜色归属尚待正文说明。

#### 块级张量与实现边界

若按语言模型接口表示，输入是按到达顺序拼接的用户语音块、已经消费的模型输出块与异步返回的工具结果；输出是一段带块类型和结束点的词元序列。波形到输入单元的数量关系、独立声学编码器、离散语音码本、隐藏层维度与帧率等关键配置尚待公布，因此目前可确认的是块级信息流；传统声学流水线中的批维、时间帧维与特征维需待这些配置公布后确定。

当前可确认的拆分与汇合点有三处：用户语音块与工具结果汇入同一模型输入；一个自回归输出序列按块类型分流到语音输出、工具执行器和语音控制；工具完成结果异步回填输入，用户打断后尚未消费的输出块在形成下一轮输入前被删去。这些属于块级信息流；编码器、声码器、采样率、码本维度、码率、帧长、步长、前瞻窗口和缓存大小等实现细节仍待说明，音频链路究竟采用全神经端到端还是级联识别与合成也需补充依据。

### 从短推理冷启动到奖励驱动的自适应长度

训练数据大致分成通用、智能体和协商三类。通用任务包括指令遵循、问答、常识推理、数学、编程以及多种口语风格与对话模式的多轮会话；这些任务用于增强一般推理。智能体任务包括长程助手、客服、深度研究和多智能体协作；协商任务覆盖压低账单、争议收费与合同谈判等策略沟通。所有期望输出都标成交错的推理、回复、工具调用和语音控制块，再按回复质量与块间依赖筛选，并转为定制流式 ChatML 格式；样本条数、语音时长、语种、说话人分布与划分尚待披露。

#### 三阶段后训练与轨迹来源

后训练先做有监督微调，以建立冷启动策略，学习任务语境、口语会话和交错输出格式。为降低推理带来的交互延迟，这一阶段使用短推理块；原文报告推理长度因此减少 90%，同时出现显著性能损失，百分比所依据的基线与统计口径尚待说明。随后强化学习按自适应推理长度恢复并提高表现，最后用架构和流程相同的多个领域教师做多教师同策略蒸馏（MOPD），进一步改善部分任务；教师数量、领域划分、采样责任与蒸馏损失尚待披露。

强化学习采用群体相对策略优化（GRPO）。样本先按 1–5 的难度标注并以受控分布混合，困难样本上采样，其生成轨迹总由当前策略重新生成；动态采样器过滤所有尝试全对或全错的低区分度样本。训练方向是当前策略生成轨迹，奖励比较相对好坏并据此更新当前策略；同策略蒸馏中具体由学生还是教师生成轨迹，原文尚待说明。

#### 奖励检查与参数冻结边界

奖励从三方面检查：第一，块结构与工具调用格式；第二，回复、工具选择和参数的正确性与相关性，数学、编程等可验证任务用规则奖励，开放对话和协商用专家设计的评分细则交给大语言模型判断；第三，生成回复的流畅度与自然度，也由大语言模型按类似“说出口是否像专业客服” 的问题判断。论文称模型在数学、编程等难题上分配更多推理词元，在简单任务上少推理，并随训练缩短面向用户的回复；定量形态留到训练曲线讨论。

原文只给出 Qwen 3.8-27B 初始化及三阶段后训练；各阶段冻结或更新的参数范围，以及工具执行器、语音前端、语音控制模块和教师是否带有可训练参数，仍待交代。因而“只训练投影层” 或“教师冻结” 等常见做法在本文中缺少对应说明；优化器、学习率、批大小、总步数、随机种子、采样温度、重复惩罚与各奖励权重同样尚待披露。

### 协商、智能体与文本推理基准上的收益和代价

评测先看实时口语协商和智能体任务，再看文本推理。pine-negotiate 由真实协商案例合成，用内部语音合成模型生成多种语音，并加入犹豫、韵律和口音，再实时送入代理；对手可以是用户、同事、客服人员或另一人工智能代理，代理可用按键、检索信息、向后台代理委派任务和发起新电话等工具。为便于复现，协议回放对话历史并要求代理继续，最终由大语言模型按相关性、忠实性、自然度、任务完成度及工具选择与参数正确性评分，全部满足才算正确。协商延迟从对手语音结束计到代理首段可听音频。

该基准的任务类别包括降低成本、追回款项、追回财物、结束承诺、解决冲突、获得批准、安排服务、变更安排和恢复访问共九类，附录另列电信、公用事业、银行支付等二十个行业领域；样本量、语音条数、对手方比例、工具执行次数、语种与口音数量尚待报告。

语音基线 GPT Live、Gemini Live 和 Grok Voice 通过公开流式应用编程接口（API）运行，Pine Voice 使用作者优化的部署流程；延迟因此反映模型、网络、接口、语音输入输出与调度的系统级结果。文本基准在文字模态下评测，专有基线取最高可用服务档，开源基线选所调查服务商中最快者，Pine Live-R1 用作者低延迟流程；文本延迟终止于首个面向用户词元或完整且可解析的工具调用，内部推理、控制词元和填充词均不计入。BIG-Bench Audio 报告首次音频时间（TTFA）。

#### 协商与智能体基准上的取舍

下面的散点图把 pine-negotiate 的准确率与响应延迟放在同一坐标，横轴是响应延迟，纵轴是准确率；左上区域表示准确率较高且延迟较低，各点形成具体取舍。

![原论文 Figure 1：Accuracy and response latency of voice agents on spoken negotiation tasks, e.g., lowering bills,…](/audio-research-portal/images/papers/2612.28768/figure-1-900956bc95e84794.png)

*论文图 1：语音代理在协商任务上的准确率与响应延迟散点（原论文 Figure 1）。*

图中 Pine Voice 1.0 位于约 0.75 s、约 85.2% 附近，Grok Voice 3.0 位于 0.50 s、约 75.6%，Gemini 4.0 Live（High）位于 0.71 s、约 68.0%。Pine 在协商准确率上明显更高，其延迟为 0.75 s，高于 Grok 的 0.50 s 与 Gemini 4.0 Live 的 0.71 s；具体数值仍以原文报告为准。

在 pine-negotiate，Pine Voice 1.0 准确率为 85.2%，比最强基线 Grok Voice 3.0 的 75.6% 高 9.6 个百分点，中位响应延迟为 0.75 s；Grok Voice 3.0 为 0.50 s，Gemini 4.0 Live（High）为 0.71 s。在 τ-voice 1.0，Pine 的通过率为 87.3%，比最强基线 Gemini 4.0 Live 的 75.0% 高 12.3 个百分点，原表尚缺 τ-voice 延迟。BIG-Bench Audio 上 Pine 准确率为 94.9%，低于 Grok Voice 3.0 的 98.5%、Gemini 4.0 Live 的 98.3% 和 Gemini 3.8 Live 的 97.7%；TTFA 为 0.73 s，高于 Gemini 4.0 Live 的 0.39 s，同时低于 Grok Voice 3.0 的 0.81 s。各基准的领先项不同，高分与低延迟之间存在具体取舍。

另外，pine-negotiate 的中位首音延迟、BIG-Bench Audio 的 TTFA 和文本基准到首个用户词元或完整工具调用的时间终点各不相同，比较时需分别对齐 0.75 s、0.73 s 与 0.15 s 的口径。

#### 文本推理的低接口延迟及其边界

在文本模态，Pine Live-R1 到首个面向用户词元或完整工具调用的延迟为 0.15 s，是原文报告的最低值。延迟低于 1 s 的模型中，它在 AIME 2026、GPQA Diamond、IFEval、IFBench 和 BFCL v4 五项得分最高；BBH、SuperGPQA 和 DROP 则由其他亚秒模型领先，例如 Qwen 3.8-27B 的关闭推理配置在 BBH 和 DROP 分别为 90.65% 和 85.40%，DeepSeek 4.1 Flash 1017 的关闭推理配置在 SuperGPQA 为 62.67%，而 Pine 对应为 86.21%、74.98% 和 59.93%。原文还概括延迟超过 1 s 的模型在八项中的七项得分更高；逐项看，展示数值说明 Pine 的长处是把较低接口延迟与多项较强成绩结合，各单项仍各有领先者。

### 训练曲线、开头填充词与机制归因边界

下面的训练曲线按强化学习步数展示平均推理长度与平均回复长度，纵轴单位是字符，与词元数或实际语音时长分属不同口径；3 条曲线分别汇总整体、数学和编程任务。它用于观察自适应推理投入是否随训练形成，机制归因则需要受控消融。

![原论文 Figure 4：Mean reasoning chunk and response chunk lengths over reinforcement learning training steps.](/audio-research-portal/images/papers/2612.28768/figure-3-dd7c002e491816a3.png)

*论文图 3：强化学习训练步上的平均推理长度与平均回复长度曲线（原论文 Figure 4）。*

子图（a）中，整体推理长度前期较低，约 200 步后上升，到约 700 步升过 1,000 字符刻度；数学和编程曲线整体更高且波动更大，编程曲线在约 700 步达到该面板所有曲线的最高点、略高于 2,500 字符刻度，数学曲线在约 500 步有局部高点并在约 550 步回落。子图（b）中，整体回复长度从约 650 字符降到约 300–400 字符后趋稳，数学曲线有起伏，编程曲线先在约 50 步升过 2,000 字符刻度、成为该面板所有曲线最高点，随后急降并长期波动；因此“回复持续变短” 对应整体趋势，分项轨迹则有波动。

#### 训练均值能说明什么

这些均值曲线支持一个有限判断：随强化学习推进，模型在数学和编程上使用更多推理字符，整体面向用户的回复变短，与自适应投入的描述一致。曲线尚缺误差条、置信区间、每步样本数或任务难度分层，也尚缺固定推理预算、固定块长或固定块序的对照；因此现有结果只能支持上述一致趋势，交错顺序单独带来的任务增益仍需对照实验，字符数到词元、时间或成本的换算也需另行给出。

#### 首音延迟背后的填充词对照

首音延迟可被开头套话拉低，所以论文统计开头填充词。填充词定义为在实质内容前出现、可删除且不增加信息的致谢、犹豫、话语标记或过程播报；没有填充词的回复按零计。统计覆盖 pine-negotiate 的全部回复，Grok Voice 3.0 的均值最低，为 0.64 个填充词；Pine Voice 1.0 为 1.24 个，GPT-Live-1（Astra Medium）为 1.88 个，Gemini 4.0 Live（High）为 3.58 个，Gemini 3.8 Live（Extended Thinking High）为 4.72 个。Pine 的填充词数量排在其后。

论文进一步把开头填充词分成五类：简短致谢占 60.5%，过程或进度播报占 17.2%，犹豫或作废开头占 12.1%，话语标记占 7.1%，答案预告占 3.1%，合计 100.0%。这个分布显示多数填充词是简短应答，实质内容前的长推理播报占比较小；填充词与任务结果的关联尚待检验。

在 BIG-Bench Audio 中，Pine 在 57.6% 的回复里以开头填充词起始，在 31.4% 的回复里以直接回答起始；这两个口径以外，其余回复的类别分布尚待报告。论文还引用第三方对 Gemini 4 Live 的测试，称 95% 的回复以“让我查一下” 这类短语开头；该数据来自第三方测试，与本文评测流程不同。报告据此指出首音延迟与开始处理任务的时点并不等同，因此准确率、工具正确性、填充词与延迟需要合看；Pine 的 1.24 个填充词表明其低首音还包含填充成分。

### 声学规格、评测公平性与复现边界

#### 声学与系统条件

从语音与音频研究的角度看，报告尚未给出采样率、位深、帧长、步长、码率、语音编码器或声码器、码本、声学隐藏维度、语音控制信号维度、前瞻窗口与缓存策略，也尚未给出实时因子（RTF）、吞吐、显存或 GPU 型号。这些信息缺失，使波形到语音块的时频或神经编码复算、全神经端到端与级联识别合成或多供应商组件拼接等系统形态判断，以及把 0.75 s 拆分为识别、推理、工具与合成各段耗时，都缺少依据。

pine-negotiate 使用内部语音合成、回放历史并由大语言模型评分；人工听测 MOS、CMOS 或 ABX，以及听众数、置信区间、评分者一致性或错误案例分析，原文均未报告，因此自然度判断来自大语言模型评分。τ-voice 与 BIG-Bench Audio 同样尚缺方差或置信区间，上述百分点差值的统计显著性仍需检验。文中“数百万通真实电话” 的部署声明尚无配套失败率、延迟尾分布、工具执行成功率或安全审计，与受控基准分开理解。

语音与文本延迟都混合了模型、接口、网络、语音输入输出与调度。语音基线走公开 API，Pine 走作者优化流程；文本基线中开源模型选最快服务商、专有模型取高服务档。作者在降低基线延迟上做了努力，但比较仍属不同硬件、批大小与请求负载下的系统级对照。文本结果限于文字模态，向背景噪声、方言、用户重叠说话、打断恢复或长程多轮语音会话的外推仍需验证，这些条件下的一致性和安全性也尚待检验。

#### 复现材料与可迁移的设计判断

复现时先区分三件事：代码是否开源、权重能否下载、系统是否可直接运行。现有证据尚未确认作者归属且当前可用的代码或权重资源；原文只称若干商业语音代理由公开流式接口评测，证据中尚无 Pine Voice 或 Pine Live-R1 的代码、权重、训练数据、教师模型、评分细则或部署服务。因此目前可依据论文理解设计，关于作者已开源或系统可一键复现的说法仍缺少依据。

要复算一条语音交互轨迹，至少需补齐四组材料：骨干及各阶段参数更新或冻结策略与优化超参；语音采样率、编码器或声码器、语音控制接口和流式缓存；pine-negotiate 的语音、工具环境、大语言模型评分细则与统计显著性；推理硬件、批处理、RTF、显存和尾延迟。原文对这几组仅给原则或尚未披露，具体值需要补齐。

更可迁移的设计判断是把“何时开口” 与“何时完成推理” 解耦到可独立推进的语义块，让音频帧长与决策粒度分别处理；评价则同时看任务成功、工具正确性、有用回复、首音延迟与填充词。若要验证核心机制，应在同一骨干、数据与推理硬件上做固定与自适应块长、固定与自由块序、同步与异步工具、丢弃与保留未说内容的对照，并报告人工听测、置信区间、打断恢复与尾延迟。音频前端还应给出采样率、码率、编解码延迟和 RTF，以判断方法进入真实电话链路的条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、位深、帧长、步长、码率、语音编码器、声码器、码本、声学特征维度、前瞻窗口与实时因子（RTF）；仅说明输入为用户语音块，输出包含回复、推理、工具调用与语音控制信号。
- **训练与评测数据**：训练数据分为通用、智能体和协商任务，含指令遵循、问答、常识推理、数学、编程、多轮口语会话、长程助手、客服、深度研究、多智能体协作与议价等；期望输出标成交错的推理、回复、工具调用和语音控制块，按回复质量与块间依赖筛选后转为定制流式 ChatML。样本量、时长、语种、说话人分布与划分原文未披露。
- **算力与训练耗时**：原文未披露 GPU、CPU、TPU 型号与数量、训练时长、功耗或显存；仅说明以 Qwen 3.8-27B 为骨干，经有监督微调、强化学习和多教师同策略蒸馏三阶段后训练。
- **核心超参数与配置**：原文未披露优化器、学习率、批大小、训练步总数、随机种子、采样温度、损失权重与教师数量。可确认强化学习采用群体相对策略优化（GRPO），训练难度为 1–5 级，困难样本上采样，动态采样器过滤全对或全错样本；有监督微调用短推理块，强化学习奖励含格式、正确性与相关性、流畅自然度三类。
- **推理速度与部署开销**：语音侧 pine-negotiate 中位首音延迟为 0.75 s，BIG-Bench Audio 的首次音频时间（TTFA）为 0.73 s；文本侧 Pine Live-R1 到首个面向用户词元或完整工具调用为 0.15 s。推理使用作者优化流程，但实时因子（RTF）、吞吐、显存、参数量与硬件未披露。
- **开源产物与协议状态**：现有证据未确认作者公开了代码、模型权重、训练数据或可直接运行的系统；论文只说明 GPT Live、Gemini Live 与 Grok Voice 通过公开流式接口评测，这不等于 Pine Voice 或 Pine Live-R1 开源。
- **附录与补充材料要点**：论文附录列出 pine-negotiate 的 20 个行业领域及示例，包括电信、公用事业、银行支付、借贷、保险、医疗、旅行、零售、物流、住房、汽车与政务服务等；未见额外训练超参、声学规格、置信区间或代码权重说明。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.28768v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：在 pine-negotiate 与 τ-voice 1.0 上分别报告 85.2% 准确率和 87.3% Pass@1，较所列相关最强基线高 9.6 和 12.3 个百分点，同时其 pine-negotiate 中位时延 0.75 秒慢于 Grok Voice 3.0 的 0.50 秒。

- 核心优势：文本评测报告 0.15 秒首个用户可见响应或完整工具调用解析时延，在所列亚秒模型中最低，并在 AIME 2026、GPQA Diamond、IFEval、IFBench、BFCL v4 五项领先，同时 BBH、SuperGPQA、DROP 三项落后。

- 核心优势：定量分析显示 Pine Voice 1.0 平均每条回复有 1.24 个开场填充词，低于 GPT-Live-1 的 1.88 和两个 Gemini 变体的 3.58、4.72，但高于 Grok Voice 3.0 的 0.64，为审视 TTFA 的实质进展含义提供可核对依据。

- 主要短板：pine-negotiate 仅为给定历史后的下一步回放并由 LLM 判分，样本量、划分、判分一致性与人工审核未报告，且缺重复测量、统计区间和受控消融，难以将收益归因于交错设计。

- 主要短板：BIG-Bench Audio 准确率 94.9% 低于 Grok Voice 3.0 的 98.5%、Gemini 4.0 Live 的 98.3% 和 Gemini 3.8 Live 的 97.7%，TTFA 0.73 秒也慢于 Gemini 4.0 Live 的 0.39 秒，不能宣称全面领先。

- 主要短板：正文称时延高于 1 秒的模型在 8 个基准中的 7 个得分更高，但同表逐格可见 8 个基准均有更高值；Qwen3.8-27B Low 行印出的 82.31 秒亦未解释，构成表文口径矛盾。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
