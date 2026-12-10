---
title: "MemMESC: An Emotional Schema Memory Framework for Multimodal Emotional Support Conversation"
date: 2026-12-09
draft: false
tags: [语音对话系统, 语音情感识别, 检索增强, 强化学习]
categories: [论文速递]
description: "针对多模态情绪支持对话只看当前或短期上下文而丢失长期关键人物与事件的问题，论文提出情绪图式记忆库与技能选择加技能演化的管理闭环，并在重划分为按来访者划分的 1,019 对话数据集上以零样本与微调两类评测全面超过通用记忆基线，代价是依赖多模型协作与问答式奖励带来的训练开销和有限规模验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10920"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以情绪图式记忆支撑长期多模态情绪支持对话"
paper_digest_original_title: "MemMESC: An Emotional Schema Memory Framework for Multimodal Emotional Support Conversation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10920v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10920v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10920v1.pdf"
paper_digest_primary_task: "语音对话系统"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"method","id":"method.reinforcement","label":"强化学习"}]
paper_digest_primary_method: "检索增强"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多模态情绪支持对话只看当前或短期上下文而丢失长期关键人物与事件的问题，论文提出情绪图式记忆库与技能选择加技能演化的管理闭环，并在重划分为按来访者划分的 1,019 对话数据集上以零样本与微调两类评测全面超过通用记忆基线，代价是依赖多模型协作与问答式奖励带来的训练开销和有限规模验证。"
paper_digest_reader_sections: [{"heading":"长期情绪线索缺失导致支持回复停留表面","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"情绪图式记忆库、管理者与优化闭环总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"图式检索、技能选择与可执行编辑动作","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"问答式评估、新颖性奖励与技能演化训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"零样本与微调下理解与生成的全面提升","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"记忆结构、扩展、技能与检索规模的归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Harbin Institute of Technology, Shenzhen, China","Shenzhen Loop Area Institute, Shenzhen, China"],"name":"Bojun Jin"},{"affiliations":["Harbin Institute of Technology, Shenzhen, China"],"name":"Geng Tu"},{"affiliations":["Harbin Institute of Technology, Shenzhen, China"],"name":"Taiyu Niu"},{"affiliations":["TEG AIPD, Tencent"],"name":"Yang Sun"},{"affiliations":["School of Artificial Intelligence, Shenzhen Technology University, Shenzhen, China"],"name":"Qianlong Wang"},{"affiliations":["Harbin Institute of Technology, Shenzhen, China","Shenzhen Loop Area Institute, Shenzhen, China"],"name":"Ruifeng Xu"}]
paper_digest_abstract_sha256: "86c5424c3789f1eb191697589125bb5d323f1cd382de7b754123575cd1b53cbd"
paper_digest_sidecars: {"citation.bib":{"sha256":"34759eba5d0ce4d2aadf6b908446a46068dd655abfa3a3ca795675ad2b2095ff","url":"/audio-research-portal/client/papers/2026-12-09/2612-10920/citation.bib"},"citation.json":{"sha256":"827dfdcf1291594a1e375107e5f24518a6bf476ea0b87e0dafb0f8c993a153d3","url":"/audio-research-portal/client/papers/2026-12-09/2612-10920/citation.json"},"citation.ris":{"sha256":"9de24a3bc5e5ca8cb45dba8d77645cc8f98ee14c71cd52b6ac5a585fd4617fba","url":"/audio-research-portal/client/papers/2026-12-09/2612-10920/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"14ef3d6b9c285736e5dfb059dc5e43814cf7475e7d1d0c46a28b2df7cbcee099","url":"/audio-research-portal/client/papers/2026-12-09/2612-10920/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0126a09d5a39dc62a7c736f524b03f2cacd5f97026400b76f061feb1aad74867"
paper_digest_api_reader_plan_sha256: "c390f0a73732356832df984a1e3f588e4bb02a51a886a31b98f0dc2e3ef6b79c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "07515581885bff2eb4651a822ad2eab2955cd581a78e02d8e8cd0b4633e6277a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "541ba0570aacb7bc090e1f5c331769de3a613c7c166e09744bf10e71cb10dcae"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8020c6ad6f76def259fd25f3f349252e40b6d2e4b01e1f9dbd0104b272e21708"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "35104b63b6cdc3cba46b5bb23b2e25639fa5b9f2af852ed22d501e1122078e7d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 以情绪图式记忆支撑长期多模态情绪支持对话

> 英文题目：*[MemMESC: An Emotional Schema Memory Framework for Multimodal Emotional Support Conversation](https://arxiv.org/abs/2612.10920v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.1/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Bojun Jin：Harbin Institute of Technology, Shenzhen, China；Shenzhen Loop Area Institute, Shenzhen, China
- Geng Tu：Harbin Institute of Technology, Shenzhen, China
- Taiyu Niu：Harbin Institute of Technology, Shenzhen, China
- Yang Sun：TEG AIPD, Tencent
- Qianlong Wang：School of Artificial Intelligence, Shenzhen Technology University, Shenzhen, China
- Ruifeng Xu：Harbin Institute of Technology, Shenzhen, China；Shenzhen Loop Area Institute, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 多模态情感支持对话（Multimodal Emotional Support Conversation， MESC）以包含文本、音频与视频线索的多轮对话为输入，需要识别求助者情绪、预测安抚策略与安抚者情绪并生成共情回复。认知图式理论认为当前困扰常由过往重要人物、关键事件及其交互激活，而这些线索分散在长期历史中逐步显露。现有 MESC 方法多基于当前或短期上下文生成回复，通用对话记忆框架又未显式建模情感层面的人物、事件与关联，因而无法关联深层丧失恐惧，只能给出泛化安抚。

**核心思路与方法架构：** 与扁平或通用图记忆相比，MemMESC 的增量在于将记忆组织为以求助者为中心的情感图式网络，并以可选择的技能与可演化的技能池驱动图编辑。单条对话进入时，全模态编码器 Omni-Embed-Nemotron-3B 将当前对话与记忆库 M_{t-1} 中节点编码后按余弦相似度取前 10 个，若命中影响事件节点则进一步纳入其父重要人物节点与直连事件节点以补全情感上下文。随后技能选择策略对候选技能与条件化记忆状态做交叉注意力打分并取前 3 个，在其指引下由 Qwen3-Omni-30B-A3B 生成插入、更新与删除动作并将 M_{t-1} 更新为 M_t，回复生成再检索相关记忆并与近期历史及当前求助者话语一同送入生成模型，依次输出求助者情绪、安抚策略、安抚者情绪与安抚回复。技能选择策略以轻量网络经 PPO 更新，回复模型经监督微调与群体相对策略优化更新，动作生成与质量评估的大模型以推理方式调用，原文未说明编码器冻结状态，也未声明严格因果或实时约束。

**关键实验与核心代价：** 在按求助者重划分的 MESC 数据集微调评测设置下，以 Qwen2.5-Omni-7B 为回复模型时，MemMESC（GRPO）求助者情绪识别准确率（Accuracy， Acc）为 76.61，高于最强可比基线 MemOS 的 74.52，治疗师策略预测 F1 为 31.39，高于 MemOS 的 30.57。在零样本评测设置下，以 Gemini-3.1-pro 为回复模型时，MemMESC 求助者情绪 Acc 为 52.24，高于 MemOS 的 49.89，治疗师策略 Acc 为 31.27，高于 MemOS 的 29.39。主导消融显示去掉情感图式记忆、图式驱动扩展与技能演化均导致回落，检索数 P 在 10 附近最优而增至 15 或 20 后因引入无关记忆而下降，技能演化在 3 轮后趋于平稳。工程代价上，原文分析称推理仍由编码、记忆检索、回复生成与记忆维护构成，与主流记忆框架步骤与计算量大致相当，且对话级维护开销低于逐轮维护，但在回复生成中调用 Gemini-3.1-pro 过滤超量记忆会引入额外开销。

**适用边界与深读导览：** 结论成立依赖同一求助者多轮对话连续可得且困扰与历史人物事件强相关的前提，未覆盖跨数据集、跨语言与实时部署场景，训练与评估深度依赖闭源模型裁判与问答构造。后续深读可围绕图式检索与双奖励是否真正抑制冗余插入并保留事件间因果链，以及记忆 grounded 生成在提升相关性的同时带来何种权衡展开核查，重点核对显著性标记与检索量取舍的范围含义。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/bj-jin/MemMESC> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长期情绪线索缺失导致支持回复停留表面

多模态情绪支持对话要求系统同时理解文本、音频与视频，再选择合适策略并生成安抚性回复。已有工作集中在当前对话的状态建模、推理增强与可靠性提升，把任务处理为只依赖当前或短期上下文的理解与生成。这种设定在单轮安慰中可行，但在长期陪伴中会丢失关键背景，因而难以解释反复出现的不安模式。

认知图式理论指出，当前痛苦常由过去重要人物、关键事件及其相互作用激活，而这些信息分散在长期历史中逐步显露。论文用一个具体例子说明该困难，当来访者坚持女儿出国工作与弟弟去世没有可比性时，无记忆系统只能附和表面区别，无法识别否认背后对失去家人的深层恐惧。早期对话其实已经透露噩梦与触发线索，只是当前窗口看不到。

为理解上述对照，可先看官方示例图的上下三栏布局，最上为当前对话中治疗师的推测与来访者的否认，中间为无记忆基线的泛化安慰，最下为带检索记忆的针对性回复。图中同时给出影响事件的触发、信念、情绪与后果四要素，以及真实回复，便于对照记忆如何改变归因与支持策略。

[![原论文 Figure 1：An example comparing MemMESC with baselines.](https://arxiv.org/html/2612.10920v1/Intro.png)](https://arxiv.org/html/2612.10920v1/Intro.png)

*论文图 1：女儿出国与弟弟去世否认关联的例子中无记忆回复与有记忆回复的对照（原论文 Figure 1）。*

该图上半部分显示无记忆回复只确认出国不同于死亡，下半部分显示系统取出睡眠中惊醒的事件记忆，包含触发、信念、情绪与后果，并据此把否认连接到害怕再次失去家人。真实回复同样指向该噩梦，说明长期记忆是做出贴切回应的必要条件。由此引出核心问题，如何为情绪支持专门组织可维护的长期记忆，而不是沿用通用开放域记忆。

通用记忆框架多面向长期陪伴或智能体，保存用户偏好或行为轨迹，缺少对情绪相关人物与事件的显式建模。直接移植这类框架会保留大量闲聊细节，却抓不住信念、情绪与后果等治疗相关字段，也难以表达事件之间的共享触发与因果影响。论文因此提出面向多模态情绪支持的情绪图式记忆框架，目标是长期跟踪并在生成时准确调用。

### 情绪图式记忆库、管理者与优化闭环总览

系统对每个来访者维护一个随对话推进的情绪图式记忆库，输入为包含文本、视频与音频的多模态对话。首先从上一时刻记忆库中取出相关记忆，再由管理者选择管理技能并生成编辑动作，将记忆库更新到当前时刻。更新后的记忆库随后为回复生成提供长期背景，优化模块则评估编辑质量并改进选择与技能本身。

记忆库采用图结构，包含来访者节点、重要人物节点与影响事件节点 3 类。来访者节点记录工作、情绪问题与人格特质等相对稳定信息，重要人物节点记录关系类型、关系状态与来访者态度，影响事件节点记录情绪触发、信念、情绪与后果。四类关系覆盖来访者到人物、来访者到事件、人物到事件以及事件之间的相互作用，使重复模式与因果链条有显式位置存放。

为把握整体数据流向，可先浏览官方框架图左侧到右侧的三列结构，左侧为文本、音频与视频组成的多模态输入，中间为记忆库、管理者与优化闭环，右侧为回复生成的四个预测目标。图中实线表示推理时的数据走向，虚线表示训练与演化时的反馈回路，有助于定位检索、选择与生成的衔接位置。

[![原论文 Figure 2：The framework of our proposed MemMESC.](https://arxiv.org/html/2612.10920v1/Method.png)](https://arxiv.org/html/2612.10920v1/Method.png)

*论文图 2：情绪图式记忆管理、优化与多模态回复生成三部分组成的总体框架（原论文 Figure 2）。*

该图中间上方显示技能选择策略通过交叉注意力从技能池挑选技能，选中技能指导大语言模型生成插入、更新与删除 3 类可执行动作。下方绿色部分显示问答生成、问答作答与评分构成优化闭环，分别指向策略优化与技能演化。右侧显示检索记忆、对话历史与当前话语共同用于预测来访者情绪、咨询师策略、咨询师情绪与最终回复。这一总览为后文展开检索、选择与训练细节奠定基础。

### 图式检索、技能选择与可执行编辑动作

记忆检索先用全模态编码器把当前对话编码为对话向量，并把每个记忆节点编码为节点向量，再按余弦相似度取前 10 个最相关节点。为补全情绪上下文，系统执行面向图式的扩展，若取出影响事件节点，则一并纳入其父级重要人物节点以及与之直接相连的其他事件节点。若扩展后数量超过回复阶段上限 20，则用大模型筛选最关键节点，避免无关记忆干扰生成。

技能池把管理能力组织为插入、更新、删除与跳过四类，每条技能写明描述、目的、适用情形与编辑指南。初始技能覆盖四类基本操作，例如捕获新人物或新事件、修订已有字段、删除矛盾或重复节点以及确认无需改动。技能属于高层指南，真正可执行的是插入、更新与删除 3 种原子动作，更新通过设置字段与增删图链接实现。

\[X_{t}=\{W_{x}[h_{t}^{D};f_{enc}(r_{i,t})]\}_{i=1}^{P^{\prime}},\quad r_{i,t}\in R_{t}^{P^{\prime}}\]

上式构建输入条件化的记忆状态表示，其中 \(h_{t}^{D}\) 为当前对话嵌入，\(f_{enc}(r_{i,t})\) 为第 \(i\) 个取出记忆的编码，\([;]\) 表示拼接，\(W_{x}\) 为投影矩阵，\(P^{\prime}\) 为扩展后记忆数。该设计的直觉是让每个记忆都带上当前对话条件，判断是新增人物事件还是修正旧信息。若对话与记忆完全无关，拼接后仍保留可比性，避免把所有记忆同等对待。输出状态随后作为注意力的值与键，驱动技能选择。

\[Z_{t}=\mathrm{CrossAttn}(H^{S},X_{t},X_{t})\]

上式为技能到状态的交叉注意力，其中 \(H^{S}\) 为全部候选技能的编码矩阵，\(X_{t}\) 为上式得到的状态集合，技能编码作为查询，逐一关注每个输入条件化记忆。该机制让每条技能看到不同记忆证据，例如插入技能关注无覆盖的新触发，更新技能关注可修正的信念字段。若候选技能很多，注意力可以并行比较，避免逐条人工规则判断。得到的 \(Z_{t}\) 为状态感知的技能表示，直接送入打分网络。

\[S_{t}=TopK\big(softmax(\mathrm{MLP}(Z_{t}))\big).\]

上式先用多层感知机对 \(Z_{t}\) 打分，再经归一化取前 \(K\) 个技能，原文取 \(K\) 为 3。采用前 3 而非单选，是因为一次对话可能同时需要插入新事件并更新来访者核心问题。初始池中加入多个跳过技能，使无需编辑时也能选出合法组合。若分数分布平坦，取前 3 能保留多种可能，再由大语言模型按所选技能类型生成对应动作并强制每类至少执行一次。

### 问答式评估、新颖性奖励与技能演化训练

管理者面临两类挑战，一是选择不当会导致冗余插入或错误修改，二是静态技能难以覆盖隐式因果等复杂情形。为此引入优化模块，先用问答评估更新后记忆库的质量，再把评估结果同时用于训练选择策略与演化技能池。问答对聚焦应新增、修正或删除的人物、信念、情绪与事件链接，保证编辑动作围绕长期情绪背景展开，避免把闲聊或与治疗无关的情节误记为持久记忆。

#### 问答生成与质量信号如何形成

问答对由大模型依据当前对话与更新前取出记忆生成，上限为 4 对。每道问题只考查当前对话带来补充或修正的持久信息，围绕预设属性或图链接展开，除事件描述外不自创属性维度。题干须点明对象是来访者、重要人物还是具体事件，避免使用含糊指代，答案要求简洁精确易于核对，并附带当前对话中的原文证据。生成时先判断人物是否具有情绪意义，忽略无关人物，只抽取与情绪困扰相关的关键事件，若对话未引入持久变化则不追问未变信息。

评估时把每道问题作为查询从更新后记忆库检索，再让大模型作答并与标准答案比较，给出 0、0.5、1.0 三档分数作为情绪图式奖励。该分数衡量编辑的正确性与完整性，若关键事件未插入或信念未修正，分数会明显降低。单独追求该分数会鼓励滥用插入，因此对每个插入动作再评估新颖性，判断是否与已有取出记忆重复，完全重复得 0 分，部分重叠但有新增信息得 0.5 分，多个插入取平均得到新颖性奖励。

\[r_{t}=\lambda_{ESM}r_{t}^{ESM}+\lambda_{novel}r_{t}^{novel}.\]

上式为最终奖励，其中 \(r_{t}^{ESM}\) 为问答正确性奖励，\(r_{t}^{novel}\) 为插入新颖性奖励，\(\lambda_{ESM}\) 取 0.8 且 \(\lambda_{novel}\) 取 0.2。该加权直觉是正确完整优先、简洁次之，若新颖性权重过大，系统可能为避免重复而漏记重要细节。若插入内容完全重复，新颖性为 0 会拉低总奖励，从而抑制无节制增长，使补全与去冗余目标在同一标尺下权衡。

#### 选择策略与技能池如何协同改进

策略网络为两层四头的轻量交叉注意力网络，丢弃率为 0.1，学习率为 \(1\times10^{-4}\)，裁剪参数为 0.2 且目标散度阈值为 0.02。网络先把取出记忆与对话表示拼接投影，再让候选技能逐一关注输入条件下的记忆状态，从中判断是新增人物事件、修正已有记忆还是无需更新。训练时每次选取最相关的 3 个技能，执行后立即用加权奖励评估更新质量，该奖励驱动单步执行下的近端策略优化，优势估计退化为一步时间差分形式。

技能演化只在每轮训练结束后执行，先对得分低于 1.0 的失败问答去重聚类，再抽样分析失败原因，例如态度更新不清或事件链接缺失，进而细化旧技能或新增技能。回复生成侧先做有监督微调，再用分组相对策略优化增强，奖励为前三项理解任务平均 F1 与 BERTScore 各占一半权重，解码采用贪心策略。近期对话取当前轮前 10 轮，必要时筛选至 20 个关键记忆，以保证回应聚焦情绪相关信息并控制上下文负担。

### 零样本与微调下理解与生成的全面提升

#### 评测划分与指标含义

评测使用重划分后的数据集，避免同一来访者对话跨越训练、验证与测试划分，数据集共包含 1,019 个对话与 28,762 条话语。任务包括来访者情绪识别、咨询师策略预测、咨询师情绪预测与回复生成，前三者报告准确率与 F1，回复生成报告 BERTScore、DIFF-EPITOME 与可信度。其中 DIFF-EPITOME 越低越好，其余越高越好，可信度由 gpt-oss-120b 在 1 到 10 量表上从七个维度评分。

下表先看零样本部分两种回复模型上的理解与生成全量对照，覆盖来访者情绪识别、咨询师策略预测与咨询师情绪预测等任务，以及 BERTScore、DIFF-EPITOME 与可信度等生成指标。两种回复模型分别为 Gemini-3.1-pro 与 Qwen3-Omni-30B-A3B，均在按来访者重划分的数据上评测，星号表示显著优于最强通用记忆基线。

| Settings | Response Models | Methods | Client Emotion Acc | Client Emotion F1 | Therapist Strategy Acc | Therapist Strategy F1 | Therapist Emotion Acc | Therapist Emotion F1 | Response Generation BERT. | Response Generation DIFF-E. | Response Generation Trust. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Z-S | Gemini- 3.1-pro | No Memory | 48.48 | 51.97 | 28.45 | 26.23 | 96.82 | 97.78 | 85.59 | 0.8218 | 6.03 |
| Z-S | Gemini- 3.1-pro | A-Mem† | 50.12 | 52.92 | 29.15 | 27.09 | 96.97 | 98.04 | 86.12 | 0.7962 | 6.49 |
| Z-S | Gemini- 3.1-pro | MemOS† | 49.89 | 52.75 | 29.39 | 27.15 | 97.19 | 98.21 | 86.03 | 0.8009 | 6.33 |
| Z-S | Gemini- 3.1-pro | MemMESC | 52.24* | 54.88* | 31.27* | 28.17* | 98.91* | 99.33* | 86.96* | 0.7774* | 7.08* |
| Z-S | Qwen3-Omni- 30B-A3B | No Memory | 22.78 | 31.60 | 19.48 | 12.55 | 82.91 | 90.55 | 85.84 | 0.9362 | 6.78 |
| Z-S | Qwen3-Omni- 30B-A3B | A-Mem† | 23.19 | 31.04 | 19.11 | 12.62 | 85.97 | 91.82 | 86.04 | 0.9179 | 6.91 |
| Z-S | Qwen3-Omni- 30B-A3B | MemOS† | 23.34 | 31.22 | 19.89 | 13.21 | 86.28 | 92.11 | 86.11 | 0.9124 | 7.15 |
| Z-S | Qwen3-Omni- 30B-A3B | MemMESC | 25.45* | 33.13* | 21.09* | 15.11* | 90.30* | 94.79* | 86.79 | 0.8824* | 7.76 |

在 Gemini-3.1-pro 零样本下，所提方法来访者情绪准确率与 F1 为 52.24 分与 54.88 分，策略准确率与 F1 为 31.27 分与 28.17 分，均高于无记忆与两种通用记忆方法。Qwen3-Omni-30B-A3B 零样本下绝对值较低，但所提方法仍以 25.45 分与 33.13 分在来访者情绪上领先，策略 F1 达到 15.11 分。两组星号表明相对 MemOS 的提升通过显著性检验，说明结构化情绪记忆在不微调时已改善理解。

#### 微调对照与生成补充视角

下表转向微调模型的完整对照，统一使用 Qwen2.5-Omni-7B，包含监督微调与分组相对策略优化两个版本，并与无记忆、FIRES、MultiMood 与通用记忆方法并列。FIRES 在理解任务上以横线表示未报告，只参与生成比较，可信度仍以 1 到 10 计，便于判断微调带来的整体增益。

| Settings | Response Models | Methods | Client Emotion Acc | Client Emotion F1 | Therapist Strategy Acc | Therapist Strategy F1 | Therapist Emotion Acc | Therapist Emotion F1 | Response Generation BERT. | Response Generation DIFF-E. | Response Generation Trust. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F-T | Qwen2.5- Omni-7B | SMES† (No Memory) | 73.98 | 73.52 | 35.71 | 29.89 | 98.13 | 98.39 | 86.03 | 0.7541 | 5.11 |
| F-T | Qwen2.5- Omni-7B | FIRES† | – | – | – | – | – | – | 86.89 | 0.7225 | 5.37 |
| F-T | Qwen2.5- Omni-7B | MultiMood† | 74.39 | 73.72 | 36.66 | 30.01 | 97.59 | 98.28 | 86.17 | 0.7378 | 5.59 |
| F-T | Qwen2.5- Omni-7B | A-Mem† | 74.69 | 73.95 | 36.57 | 30.13 | 98.12 | 98.37 | 86.52 | 0.7289 | 5.44 |
| F-T | Qwen2.5- Omni-7B | MemOS† | 74.52 | 73.81 | 36.89 | 30.57 | 98.19 | 98.49 | 86.75 | 0.7271 | 5.51 |
| F-T | Qwen2.5- Omni-7B | MemMESC (GRPO) | 76.61* | 75.47* | 38.79* | 31.39 | 99.88* | 99.82* | 87.46* | 0.6941* | 5.85 |
| F-T | Qwen2.5- Omni-7B | MemMESC (SFT) | 76.32 | 75.21 | 38.34 | 31.19 | 99.21 | 99.15 | 87.41 | 0.6983 | 5.78 |

在 Qwen2.5-Omni-7B 微调下，所提方法的分组相对策略优化版本在咨询师情绪上达到 99.88 分与 99.82 分，BERTScore 为 87.46 分，DIFF-EPITOME 为 0.6941 分，可信度为 5.85 分，全面优于 SMES、FIRES、MultiMood、A-Mem 与 MemOS。对比可见，7B 微调模型的绝对分数超过更大的零样本模型，说明在该数据集上微调带来的任务适配超过单纯增大规模。监督微调版本已很强，分组相对策略优化进一步小幅提升。

下表补充词重叠与多样性视角，报告 ROUGE-L、BLEU-2、METEOR 与 Distinct-3 四个生成指标，覆盖零样本两种模型与微调模型的全部对照。四者均以分数计，其中前三者越高越好，Distinct-3 反映词汇多样性，该表作为主表生成指标的补充，星号同样表示显著优于 MemOS。

| Settings | Response Models | Methods | Response Generation R-L | Response Generation BLEU-2 | Response Generation METEOR | Response Generation Distinct-3 |
| --- | --- | --- | --- | --- | --- | --- |
| Z-S | Gemini- 3.1-pro | Baseline | 13.50 | 4.19 | 16.60 | 98.51 |
| Z-S | Gemini- 3.1-pro | A-Mem | 13.77 | 4.62 | 16.99 | 98.75 |
| Z-S | Gemini- 3.1-pro | MemOS | 13.89 | 5.02 | 17.72 | 98.82 |
| Z-S | Gemini- 3.1-pro | MemMESC | 14.49* | 5.91* | 17.92 | 99.79 |
| Z-S | Qwen3-Omni- 30B-A3B | Baseline | 12.84 | 4.96 | 16.12 | 97.21 |
| Z-S | Qwen3-Omni- 30B-A3B | A-Mem | 12.78 | 4.85 | 16.32 | 98.02 |
| Z-S | Qwen3-Omni- 30B-A3B | MemOS | 13.02 | 5.32 | 16.39 | 98.19 |
| Z-S | Qwen3-Omni- 30B-A3B | MemMESC | 13.59* | 5.77* | 16.55 | 99.09 |
| F-T | Qwen2.5- Omni-7B | A-Mem | 12.38 | 5.95 | 13.97 | 91.03 |
| F-T | Qwen2.5- Omni-7B | MemOS | 12.55 | 6.03 | 14.52 | 93.05 |
| F-T | Qwen2.5- Omni-7B | SMES | 10.93 | 5.89 | 13.89 | 92.41 |
| F-T | Qwen2.5- Omni-7B | FIRES | 12.85 | 6.06 | 14.70 | 94.64 |
| F-T | Qwen2.5- Omni-7B | MultiMood | 8.72 | 5.52 | 14.27 | 90.85 |
| F-T | Qwen2.5- Omni-7B | MemMESC (SFT) | 14.54 | 6.49 | 14.43 | 91.99 |
| F-T | Qwen2.5- Omni-7B | MemMESC (GRPO) | 14.59* | 6.62* | 14.82 | 92.27 |

所提方法在零样本两种模型与微调模型上 ROUGE-L 与 BLEU-2 均显著最高，例如微调分组相对策略优化版本为 14.59 分与 6.62 分。METEOR 也有提升但幅度较小，Distinct-3 在微调下为 92.27 分，反而低于 FIRES 的 94.64 分。原文解释为记忆引导生成更聚焦具体上下文，提升相关性与连贯性，但可能减少词汇多样性，这是一个未胜出的负结果。

#### 人工成对评测与数量分布

人工成对评测从测试集随机抽取 100 个实例，超过测试样本的 10%，由 2 名研究生标注胜平负并以独立标注计算一致性。零样本与微调一致性分别为 0.61 与 0.65，属于基本一致。下图显示两个设置下的数量分布，横轴为成对判断数，纵轴区分零样本与微调分组相对策略优化版本，便于直观比较两种训练范式下的人工偏好差异。

[![原论文 Figure 3：The human evaluation results by comparing the response of MemMESC with the MemOS under two settings.](https://arxiv.org/html/2612.10920v1/HumanEvalResults.svg)](https://arxiv.org/html/2612.10920v1/HumanEvalResults.svg)

*论文图 3：零样本与微调下与最强通用记忆方法的人工成对比较胜平负分布（原论文 Figure 3）。*

图中零样本为 45 次胜、35 次平、20 次负，微调分组相对策略优化版本为 69 次胜、23 次平、8 次负，均偏向所提方法。微调优势更大，可能因为微调后回复更稳定，记忆带来的个性化差异更易被察觉。该结果与自动指标方向一致，但人工评测只比较最强通用记忆基线，未覆盖全部基线与全部测试集，这是结论成立的重要前提。

### 记忆结构、扩展、技能与检索规模的归因

消融在两个最强配置上分别进行，包括去掉情绪图式记忆、去掉图式扩展、去掉技能指南、去掉技能演化与去掉学习到的选择策略。去掉图式记忆意味着退化为常规扁平记忆，去掉技能意味着只保留插入与更新等简短操作，去掉选择策略意味着改用大语言模型直接推理选择。评价仍用六个理解指标与三个生成指标，其中 DIFF-EPITOME 越低越好。

下表集中展示一次看清各变体的关键落差，重点看策略 F1、BERTScore、DIFF-EPITOME 与可信度四列，覆盖零样本与微调两种最强配置。表头沿用主表的指标定义，数值精度与原表一致，去掉任一组件的下降幅度可直接对比完整方法，便于归因结构、扩展与优化各自的贡献。

| Methods | Client Emotion Acc | Client Emotion F1 | Therapist Strategy Acc | Therapist Strategy F1 | Therapist Emotion Acc | Therapist Emotion F1 | Response Generation BERT. | Response Generation DIFF-E.↓ | Response Generation Trust. |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gemini-3.1-pro (Zero-shot) (Ours) | 52.24 | 54.88 | 31.27 | 28.17 | 98.91 | 99.33 | 86.96 | 0.7774 | 7.08 |
| w/o Emotional Schema Memory | 51.70 | 54.51 | 30.55 | 27.82 | 98.79 | 99.22 | 86.89 | 0.7822 | 6.87 |
| w/o Schema-driven Expansion | 51.52 | 54.21 | 30.62 | 27.57 | 98.62 | 99.09 | 86.72 | 0.7815 | 6.92 |
| w/o Skill | 51.09 | 54.56 | 30.18 | 27.11 | 98.18 | 98.96 | 86.86 | 0.7745 | 7.03 |
| w/o Skill Evolution | 50.91 | 54.27 | 30.79 | 27.75 | 97.45 | 98.59 | 86.07 | 0.7856 | 7.01 |
| w/o Skill Selection Policy | 52.06 | 54.43 | 30.91 | 27.01 | 98.30 | 99.02 | 86.50 | 0.7792 | 7.02 |
| Qwen2.5-Omni-7B (GRPO) (Ours) | 76.61 | 75.47 | 38.79 | 31.39 | 99.88 | 99.82 | 87.46 | 0.6941 | 5.85 |
| w/o Emotional Schema Memory | 74.97 | 73.95 | 38.19 | 29.87 | 99.81 | 99.79 | 87.36 | 0.7180 | 5.81 |
| w/o Schema-driven Expansion | 75.56 | 74.39 | 38.27 | 30.23 | 99.72 | 99.68 | 87.32 | 0.7133 | 5.77 |
| w/o Skill | 75.95 | 75.04 | 37.94 | 29.56 | 99.34 | 99.51 | 87.34 | 0.7102 | 5.78 |
| w/o Skill Evolution | 75.87 | 74.77 | 37.70 | 30.20 | 99.62 | 99.43 | 87.36 | 0.7162 | 5.82 |
| w/o Skill Selection Policy | 75.62 | 74.13 | 37.94 | 30.94 | 99.72 | 99.67 | 87.36 | 0.7127 | 5.79 |

表中完整方法在两组配置上多数指标最高，去掉任一组件大多下降。例如零样本下去掉图式记忆后来访者情绪准确率从 52.24 降至 51.70，可信度从 7.08 降至 6.87。去掉扩展、去掉演化与去掉策略也呈现类似下降，说明结构、扩展与优化均有贡献。存在个别例外，去掉技能后零样本 DIFF-EPITOME 为 0.7745，反而略优于完整的 0.7774，表明该指标上并非全面占优，解读时不应忽略例外。

检索规模实验显示并非越多越好，横轴为取出前 P 个记忆的数量，纵轴分别为咨询师策略预测 F1 与回复差异分数 DIFF-E.。两条曲线分别代表零样本大模型与微调 7B 模型，纵轴对不同量级做了截断显示，便于在同一图中观察峰值位置与走势差异，该实验固定其他超参只改变检索数。

[![原论文 Figure 4：The performance of therapist strategy prediction (F1) and response generation (DIFF-E.) with…](https://arxiv.org/html/2612.10920v1/MemtopkStrategyDiffe.svg)](https://arxiv.org/html/2612.10920v1/MemtopkStrategyDiffe.svg)

*论文图 4：检索记忆数变化时策略预测与回复差异分数的两模型走势（原论文 Figure 4）。*

图中策略 F1 在 P 为 10 时达到峰值，继续增至 15 与 20 后下降。DIFF-E. 分数走势不同：微调模型在 10 处最低、随检索数增大回升至 20 处最高，零样本线在 15 处最高。原文在附录补充来访者情绪 F1 与可信度也呈现 10 最优的形态，说明过少会遗漏关键人物事件，过多则引入无关噪声。技能演化次数实验显示策略 F1 随演化轮数增至 3 而提升，之后趋于平稳，可信度也有类似先升后平，表明技能池在 3 轮后达到相对成熟状态。

可靠性核查进一步支撑结论前提，问答对正确性为 98.7%，情绪相关性为 96.2%，覆盖率为 97%。编辑动作人工评分为 1.89，满分为 2。检索包含真实回复所需长期信息的比例为 96%。奖励一致性上，人与大模型评分的 Kappa 在两类奖励上为 0.82 与 0.85。但这些核查基于 50 到 100 个抽样实例，且部分经过预过滤，不能推广为全量保证。

### 假设边界、复现核对与工程选型建议

该方法的有效性依赖若干明确假设，一是长期历史确实包含可复用的情绪触发与人物关系，二是全模态编码器能按相似度找回相关节点并通过事件扩展补全上下文，三是问答评估与新颖性评分能忠实反映编辑质量。若对话多为闲聊或人物事件与当前痛苦无关，记忆维护的收益会下降。若检索被噪声主导或问答对本身有误，优化信号也会失真。

#### 记忆组织与检索执行

记忆库以 3 类节点组织长期情绪背景，来访者节点记录工作、情绪困扰与人格特质，重要他人节点记录关系类型、关系状态与来访者态度，影响事件节点记录触发因素、信念、情绪与后果，四类关系把三者连成网络。每次输入先用全模态编码器计算对话与节点的相似度，取出最相关的 10 条记忆，若其中含影响事件则进一步纳入其所属重要他人与直接相连事件，以补全触发与重复模式。

#### 技能选择与双路优化

管理技能池分为插入、更新、删除与跳过四类，每类技能写明适用情形与编辑指引。选择时把每条候选技能与输入条件化后的记忆状态做交叉注意，再经多层感知机打分并取前 3 项，由大语言模型生成插入、更新或删除等原子编辑动作。优化侧用新对话生成至多 4 组问答，以更新后记忆作答并按 0、0.5、1.0 计分，再叠加新颖性得分按 0.8 与 0.2 加权，既保证补全又抑制冗余节点，失败案例按轮次聚类后用于修订旧技能与补充新技能。

#### 生成衔接与适用边界

回应生成沿用相近的检索流程，依据当前来访者话语与对话历史取出最相关的 10 条记忆并做图式扩展，若扩展后超过 20 条则过滤保留关键子集，再与最近 10 轮历史一并送入生成模型，依次推断来访者情绪、支持策略与咨询师情绪并生成回复。记忆在此只在确有帮助时被引用，避免把全部历史堆入提示词，也避免编造无依据的解释。

未验证范围包括跨数据集泛化、实时多轮部署与长期记忆膨胀控制。数据集仅来自重划分后的同一来源，共 12 对配对进入划分，规模有限。评测中可信度依赖神经代理打分而非大规模人工量表，人工成对比较仅 100 个实例。计算开销未给出延迟与吞吐数值，只定性说明对话级维护低于逐轮维护，训练阶段的问答与评分开销集中在离线阶段。

复现时需核对三件事，代码链接是否可达与分支是否完整，权重是否提供下载与版本是否匹配，系统是否可直接运行而无需补全私有接口。论文给出实现细节与提示词附录，有助于复现检索数、技能数与奖励权重等关键超参。建议先按原文设置复现 P 为 10 与演化 3 轮的峰值，再根据自身数据调节检索上限与过滤阈值。若追求词汇多样性，需权衡记忆约束带来的聚焦效应，必要时在生成侧加入多样性控制。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与流式前瞻延迟，记忆与回复均以对话级多模态输入处理，回复生成时取当前话语前 10 轮历史并限制精选记忆为 20 条以内。
- **训练与评测数据**：采用多模态情绪支持对话数据集，共 1,019 个对话与 28,762 条话语，来自 14 对来访者与咨询师配对，重划分为按来访者划分的训练验证测试配对数为 8 对、2 对、2 对并剔除涉及多来访者的 2 对，比例约为 6 比 2 比 2。
- **算力与训练耗时**：计算实验在 4 张 H100 80 GB 上进行，零样本侧三次调用接口取平均，微调侧使用 42、44、46 三个随机种子重复三次。
- **核心超参数与配置**：编码器为 Omni-Embed-Nemotron-3B，编辑动作为 Qwen3-Omni-30B-A3B，优化与问答为 Gemini-3.1-pro，每次选择 3 个技能，问答对上限为 4，奖励权重为 0.8 与 0.2，检索数为 10，回复微调批大小为 16 且学习率为 1e-4。
- **推理速度与部署开销**：原文未给出 RTF 与延迟数值，说明推理包含编码、检索、生成与对话级维护四步，检索过多时调用大模型过滤至 20 条以内以控制生成开销。
- **开源产物与协议状态**：论文正文给出代码链接，本次资源核查将其记为第三方记录并显示可达，该记录只说明链接可访问，不等同于已确认作者仓库完整可运行，权重与数据划分需以原文与链接实际内容为准。
- **附录与补充材料要点**：附录给出记忆编辑、回复生成、问答生成、答案评分、新颖性评分与可信度评分的完整提示词，补充了奖励可靠性、检索准确率、编辑质量评分与计算开销讨论，以及初始四类技能的详细说明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10920v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：微调 Qwen2.5-Omni-7B 求助者情绪 Acc76.61 高于 MemOS74.52 且 BERT87.46 与 DIFF-E0.6941 同步占优。

- 核心优势：零样本 Gemini-3.1-pro 求助者情绪 Acc52.24 高于 MemOS49.89 且 Trust7.08 高于 MemOS6.33。

- 核心优势：去掉情感图式记忆与图式扩展及技能演化等多组直接消融多数指标回落验证结构必要性。

- 主要短板：微调 Trust5.85 反而低于零样本 7.08 与 7.76 致原文跨所有任务指标最优表述不成立。

- 主要短板：微调 Distinct-392.27 低于 FIRES94.64 且 w/o Skill 的 DIFF-E0.7745 优于完整模型 0.7774 存在单项波动。

- 主要短板：单一 MESC 数据集仅保留 12 对且问答构造与评分均依赖 Gemini-3.1-pro 存在泛化与裁判偏好风险。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
