---
title: "Lyncia-o1: Learning Multi-Session Counseling through Interactive Reinforcement Learning"
date: 2026-12-17
draft: false
tags: [语音对话系统, 强化学习, 课程学习, 语音]
categories: [论文速递]
description: "Lyncia-o1 用隐藏状态控制披露的模拟来访者生成多会话数据，并以六阶段课程和评分细则强化学习训练咨询策略；它在 30 个 Omni-PsyBench 文字档案上贴近最高分，在 5 个语音档案上取得描述性最高综合分，但收益受单一种子、语音样本有限与缺少人工临床验证约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.27068"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Lyncia-o1：有状态模拟来访者驱动的多会话咨询与语音轨评测"
paper_digest_original_title: "Lyncia-o1: Learning Multi-Session Counseling through Interactive Reinforcement Learning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.27068v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.27068v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.27068v1.pdf"
paper_digest_version_manifest_sha256: "d6c6fa4afdb279b16f2b30b4e07146faec4124be9702c46cc3f5ae9156f56e69"
paper_digest_primary_task: "语音对话系统"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "Lyncia-o1 用隐藏状态控制披露的模拟来访者生成多会话数据，并以六阶段课程和评分细则强化学习训练咨询策略；它在 30 个 Omni-PsyBench 文字档案上贴近最高分，在 5 个语音档案上取得描述性最高综合分，但收益受单一种子、语音样本有限与缺少人工临床验证约束。"
paper_digest_reader_sections: [{"heading":"多会话咨询的长期后果与静态模仿瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从合成会话到交互强化的端到端流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"隐藏状态、非对称更新与披露门槛","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"监督微调、组序列策略优化与课程奖励","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"Omni-PsyBench、语音轨道与 PsychEval 的评测结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"课程、动态细则与奖励外指标的消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单一种子、评测覆盖与临床部署边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Lyncia Lab"],"name":"Shihao Xu"},{"affiliations":["Lyncia Lab"],"name":"Weiling Chen"},{"affiliations":["Lyncia Lab"],"name":"Zhenlin Zhang"},{"affiliations":["Lyncia Lab"],"name":"Xinying Zhang"},{"affiliations":["Lyncia Lab"],"name":"Mingcong Zuo"},{"affiliations":["Lyncia Lab"],"name":"He Hu"},{"affiliations":["Lyncia Lab"],"name":"Yuqi Zhang"},{"affiliations":["Lyncia Lab"],"name":"Yuting Yan"},{"affiliations":["Lyncia Lab"],"name":"Haiyang Geng"},{"affiliations":["Lyncia Lab"],"name":"Dongjie Tao"},{"affiliations":["Lyncia Lab"],"name":"Minghao Wang"}]
paper_digest_abstract_sha256: "f1d5cbe354bc5c56423a9abb784156619eb55086692a6f2e5f93b1e160b46c7c"
paper_digest_sidecars: {"citation.bib":{"sha256":"a5b7a115bf4e569eeab75227eb065e45f722d5b31e9d266d89caec3393a84849","url":"/audio-research-portal/client/papers/2026-12-17/2612-27068/citation.bib"},"citation.json":{"sha256":"8dfac63c2e419086fb196747662d55eb5edbcc44a9794cfe099ccd0f1335b055","url":"/audio-research-portal/client/papers/2026-12-17/2612-27068/citation.json"},"citation.ris":{"sha256":"7fac11aafe4e68a1fbc344c1972783dd6ab097f818a4c3a3da3d00ec7890a46c","url":"/audio-research-portal/client/papers/2026-12-17/2612-27068/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"25de6ba4283fd9596531fd2cc4b47d9bee0bff79eb17e4ef42f22b67d8c68f91","url":"/audio-research-portal/client/papers/2026-12-17/2612-27068/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b1040a13a9d2310f54cf6354fc76d64237239950125df6ee7ceb78897ce0d9f7"
paper_digest_api_reader_plan_sha256: "4ddf44f5381b67597159d5f9eb1e8110c3110b20b0d2019de0c0209e6bd60024"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c48a80b8b606e4470f2b1761a0b9fa00a825e06695321d11a495d98715afe430"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f6160842dba0bb23e09e60b13fe8bd9d6dec003862c0b1d84141d1aa181918a8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5ef70da4f3a08a4d006189db9d2bfc0ab7c27e1cbb7c2eb2b8ad817eae5c8120"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "255bb2e5b23440978be0b2c878728a9e1b62b2d1014a6d5f77f2ea7dbe648075"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Lyncia-o1：有状态模拟来访者驱动的多会话咨询与语音轨评测

> 英文题目：*[Lyncia-o1: Learning Multi-Session Counseling through Interactive Reinforcement Learning](https://arxiv.org/abs/2612.27068v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[课程学习](/audio-research-portal/papers/?concept=method.curriculum)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.2/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 6.8/10 | 清晰度 5.6/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 7.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Shihao Xu：Lyncia Lab
- Weiling Chen：Lyncia Lab
- Zhenlin Zhang：Lyncia Lab
- Xinying Zhang：Lyncia Lab
- Mingcong Zuo：Lyncia Lab
- He Hu：Lyncia Lab
- Yuqi Zhang：Lyncia Lab
- Yuting Yan：Lyncia Lab
- Haiyang Geng：Lyncia Lab
- Dongjie Tao：Lyncia Lab
- Minghao Wang：Lyncia Lab

## 📌 核心摘要

**问题与瓶颈：** 多会话心理咨询要求模型根据逐轮来访者话语、当前会话历史以及此前会话摘要、焦点和家庭作业，生成咨询师的结构化判断、回应话语和是否结束本次会话的控制信号。只对单会话或静态多会话记录做监督微调（SFT），模型只能学习模仿下一句回复，无法观察一次干预如何改变来访者后续的披露。现有提示驱动的模拟来访者又往往缺少随对话演变的隐藏状态，可能在受到提示后直接披露信息。

**核心思路与方法架构：** Lyncia-o1 先在 Qwen3-Omni-30B-A3B-Thinking 上做 SFT，再以 Qwen3.5-9B 驱动的状态受控模拟来访者开展交互式强化学习。来访者维护联盟、阻抗、负性情绪、洞察和认知扭曲 5 个隐藏状态，由联盟与阻抗之差控制披露档位，并依据洞察和会话状态决定哪些个人资料可被触及。咨询师只能看到当前会话历史和冻结的跨会话记忆，输出结构化推理、回复及 CONTINUE/CLOSE；来访者话语进入对话，而状态增量和终止信号对咨询师隐藏。每次更新以 24 组、每组 8 条同案例会话计算奖励：格式门与内容因素、来访者侧结果共同构成固定奖励，安全红线可将其覆盖为 -1；六阶段课程逐步加入回应质量、理解、技术、会话组织、来访者侧结果和跨会话连续性，并提高难度与轮数上限，最后 100 次更新引入动态 rubric。训练先经 2 轮、336 次 SFT 更新，再做六阶段共 850 次强化学习更新，在 8 个节点各 8 张 A800 GPU 上以单一随机种子运行，每节点 6 张服务策略、2 张服务模拟来访者，因此检查点差异尚不能与运行间方差分离。

**关键实验与核心代价：** 在 Omni-PsyBench 文本轨的 30 个模拟来访者、每课程至多 12 次会话且每次至多 45 轮的设置下，核心指标 Overall 上，Lyncia-o1 在 DeepSeek V4 Pro 与 Gemini 3.1 Pro 两个评分器下的分数分别为 7.45 和 9.23，低于同表最强可比基线 Claude Fable 5.2 的 7.49 和 9.28。在另一组覆盖 30 个来访者的检查点评分中，DeepSeek 与 Gemini 两个口径的 Overall 分别由 SFT 的 6.94、8.87 升至 Lyncia-o1 的 7.45、9.47，但后一个 Gemini 分数与文本轨主表的 9.23 来自不同评分轮次，不能混用。语音轨使用 5 个模拟来访者、每个系统在每个档案上各 1 条课程，Lyncia-o1 配合 Talker 的 Overall 为 9.41，高于 Claude Opus 5.5 配合文本到语音合成（TTS）的 9.16，但原文明确这是无区间的描述性比较。PsychEval 上，Lyncia-o1 的四量表均值为 7.85，高于同次评测的 PsychAgent-32B 7.14；前者跑满 20 次会话而后者平均 7.16 次，且各自只有 1 次运行。动态 rubric 把末段两个评分器的 Overall 点估计分别提高 0.125 和 0.065，两个 95% 配对自助法（bootstrap）区间均跨 0；安全标记按动态/固定分支计，会话数为 DeepSeek 12/2、Gemini 12/7，受影响来访者为 2/2、3/4，方向随评分器与统计口径变化，尚不能确认动态细则的安全性优势；奖励外的 4 项来访者指标均由固定奖励分支占优。

**适用边界与深读导览：** 现有证据只覆盖模拟来访者和语言模型评分器，没有真人来访者或持证咨询师对自动安全标记的裁决，作者明确不建议用于患者照护、危机干预或临床决策。语音轨只有 5 个模拟来访者，模拟来访者的真人语言参照也只有 5 人，且训练与评测共享 75 个 rubric 条目和 74 项安全标准；当来访者行为超出模拟分布、评分器偏好与真实临床判断偏离，或需要真人危机处置时，结论可能退化。按需查阅下方长文时，可重点追踪隐藏状态与披露门控是否真正驱动行为、奖励与基准重叠对独立泛化的影响、动态 rubric 的条目生成与算术聚合能否分开归因，以及课程、轮数上限与难度变化之间的混杂关系。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 多会话咨询的长期后果与静态模仿瓶颈

#### 静态模仿与干预后果的缺口

多会话咨询的关键在于，干预会改变来访者在后续会话中的披露：一次追问、一次作业安排或一次过早结案，都可能改变下一次的谈话意愿与披露深度。原文指出，已有语料以单轮、单会话或静态多会话对话为主，监督微调（SFT）因此主要学习模仿既有回应，缺少观察来访者对自身干预作何反应的机会。提示词驱动的模拟来访者缺少随对话变化的内部状态，一经提示就倾向直接披露信息；静态评分细则又容易饱和，并诱导模型利用回复长度等表层线索。

#### 部分可观测与跨会话信息流

作者把一次完整咨询疗程写成含 \(N\) 次会话的部分可观测序列，会话 \(k\) 有 \(T_k\) 轮。咨询策略在会话 \(k\) 第 \(t\) 轮观察当前会话历史 \(h_{k,t}\)、此前会话摘要 \(m_{\lt k}\) 与作业，并采样动作 \(a_{k,t}\)。来访者另有未公开档案和隐藏状态 \(s_{k,t}\)，据此生成回应 \(x_{k,t}\)；咨询师的推理块与会话控制信号同样留在来访者视野之外。跨会话信息经 \(m_{\lt k}\) 传递，完整旧对话退出当前可见上下文。强化学习阶段每条轨迹只跑一个会话，并以前面会话的冻结摘要为条件；评测才从前往后跑完整多会话疗程。训练奖励因此衡量单会话质量，跨会话连续性靠额外因子与固定摘要间接进入。

#### 奖励、环境与安全边界

系统需要同时处理三件事：模拟来访者按内部状态逐步披露，使信息随关系与洞察逐步展开；奖励分辨措辞质量、理解、技术、组织与长期变化，并抑制对长度或措辞的单一迎合；涉及自伤与危机时拦下红线行为，同时把危机干预质量与普通会话评分分开看待。原文用 5 维隐藏状态、分层可访问档案和四档披露门槛构造环境，再用六阶段课程把格式、内容质量、技术、结案和跨会话连续性依次加入奖励。

这条路线的收益来自把干预后的反应纳入训练；其适用边界在于奖励来自模拟来访者和评委模型，与真实来访者的临床改善仍有距离，长程效果也受固定摘要、单会话训练粒度和评分细则覆盖范围约束。Lyncia-o1 因此在 Qwen3-Omni-30B-A3B 上组合监督微调与交互强化学习，并分别报告文字、语音和心理评测结果，便于分别看待这些前提。

### 从合成会话到交互强化的端到端流程

总览图把档案抽样、会话模拟、轮级数据、技能与状态标注、推理轨迹五步数据生成，与监督微调、交互强化学习放在同一条链上。阅读顺序是先看上半部如何把档案转成可监督样本，再看下半部如何让同一来访者环境对咨询策略的干预给出反馈。

![原论文 Figure 2：Overview of the data generation and post-training pipeline.](/audio-research-portal/images/papers/2612.27068/figure-2-0837413d99856715.png)

*论文图 2：多会话咨询的数据生成、监督微调与交互强化学习总流程（原论文 Figure 2）。*

总览图上半部从档案库分层抽样易、中、难档案，令来访者与咨询师模拟会话，再把对话前缀、案例记录与计划、既往对话及全部咨询师轮次整理成轮级样本。随后标注预定技能、评估、来访者情绪与强度、风险，并写成含结构化推理块的咨询回应供监督微调。下半部把同一模拟来访者接入交互强化学习：咨询策略产出会话轨迹，冻结的参照模型、评分细则奖励和奖励函数给出分组分数，经组内归一化后更新策略；底部六阶段课程由格式合规逐步扩展到跨会话连续性，并同时把来访者难度与轮次上限调高。

#### 动作、可见信息与会话控制

咨询师每个动作 \(a_{k,t}\) 由三部分组成：结构化推理块记录评估、推断情绪及强度、风险标签、拟用咨询技能和策略；口语回应 \(y_{k,t}\) 是来访者唯一可见的部分；控制位表示结束或继续，原文按回应是否带专用结束标记决定。奖励直接评分情绪、风险和技能字段，来访者侧只接收口语回应。来访者每轮输出口语回应 \(x_{k,t}\)、联盟、阻抗和负性情绪的三个整数增量 \(\delta\) 及是否结束会话的标志，且只有回应进入对话历史。这个拆分让状态变化与可说内容分离，也使“会想但说错” 和“隐藏状态尚在内部” 能够分别计分。

#### 训练切片与完整体验的信息范围

强化学习的一条轨迹是一次会话切片，来访者初始状态取自已冻结的先前会话状态，跨会话摘要和作业也在采样前固定；策略更新因此保持此前会话不变。完整多会话评测则按时间向前推进，督导模型管理阶段转换并写会话后摘要，来访者携带自己的摘要与上次作业进入下一次会话。原文描述的链路集中在档案、会话、轮次、轨迹组和奖励因子上；语音轨道只说明用 Talker 合成咨询师口语，并对完整录音和转写评分。采样率、帧长、码率与前瞻窗口留白，因此可追踪的数据流限于前述结构，声学张量流和“1 秒音频” 的具体编码链在原文中缺少可据以构造的细节。

### 隐藏状态、非对称更新与披露门槛

#### 5 维隐藏状态与难度

模拟来访者维护五个 0–100 的隐藏量：联盟、阻抗、负性情绪、洞察和认知扭曲。联盟、阻抗、负性情绪逐轮更新，洞察与认知扭曲在一场会话内保持固定、只在会话结束更新。原文按难度设置初值与可塑性 \(\rho\)：简单档的联盟 45、阻抗 25、洞察 35、认知扭曲 45，\(\rho=0.70\)；中等档为 40、32、28、55，\(\rho=0.45\)；困难档为 32、45、18、68，\(\rho=0.25\)。原文在该句只列出联盟、阻抗、洞察和认知扭曲四项初值，负性情绪的初值留白；档案属性还会对基线作小幅偏移，训练时课程指定的难度覆盖档案默认难度。

#### 对数几率更新与披露闸门

每轮提出的状态增量 \(\delta\in[-10,10]\) 先进入对数几率空间，再回到 100 分制。原文对 \(s/100\) 在 \([1\times10^{-6},1-1\times10^{-6}]\) 截断并取对数几率，加 \(k\rho\delta/25\)，最后按 \(s'=\operatorname{round}(100\sigma(z))\) 回到 100 分制整数。对数几率变换使两端附近的同样增量只造成较小变化，四舍五入又进一步压低极端处变化。方向系数按方向分别取值：联盟上升取 1.0、下降取 1.8；阻抗上升取 1.6、下降取 1.0；负性情绪双向取 1.2。这一设置让信任更难建立、更易失去，也让阻抗更易上升、更难下降。

披露由联盟减阻抗的差 \(d\) 分为四档软门槛：低于 −20 时回避话题；−20 至 20 之间在被问时保持含糊并保持被动；20 至 50 之间在被询问后给出大致叙述；高于 50 时愿意详细讨论一个具体困扰。档案内容还分三层：现实事件与个人史始终可访问；半意识的想法、感受和资源在洞察至少进入中段且本次会话中 \(d\) 曾超过 20 时解锁；核心信念、愿望、恐惧与深层原因只在洞察进入高段时解锁。锁定层的内容直接从来访者上下文缺席，套取路径因此关闭；洞察在一场会话内固定，深层在整个会话中保持开或关的单一状态，而 \(d\) 继续调节可访问内容能说到多细。

#### 跨会话衰减与状态分带

两次会话之间，联盟和阻抗按 \(s_0=\operatorname{clip}(b+(s_{\mathrm{prev}}-b)2^{-g/h})\) 向档案基线 \(b\) 衰减，\(g\) 是间隔周数、默认 1 周，半衰期 \(h=3\) 周；上一次结束得好会带着高于基线的残余，结束得差则低于基线，二者随间隔变长逐渐消失。洞察、认知扭曲与负性情绪保持原值，直接带入下一次会话。原文也明确半衰期是手工设定，纵向校准留待后续。

状态值再按两条阈值分带，以选择说话方式。

| Dimension | Low ≤ | High ≥ |
| --- | --- | --- |
| Alliance | 38 | 55 |
| Resistance | 28 | 40 |
| Negative affect | 55 | 72 |
| Insight | 28 | 40 |
| Cognitive distortion | 60 | 78 |

表内“低 ≤” 给低带上界，“高 ≥” 给高带下界，中间是过渡带；值在边界 \(\pm4\) 附近时，提示词只增加“状态可能变化” 的提示。分带用于调节句长、流畅度和回答策略，情绪名保持隐含：例如高阻抗只回答被问的内容，高负性情绪使用短而重复的破碎句子。这样，状态驱动“怎么说” 与状态标签本身分开，模型靠复述标签骗取分数的空间随之收窄。

### 监督微调、组序列策略优化与课程奖励

#### 监督数据与模型初始化

监督数据有两条来源：一部分保留 PsychEval 原始会话中的咨询师回应并补轮级标注，另一部分由 GPT-5.5 咨询师与 Qwen3.5-9B 模拟来访者合成 70 条十次会话的认知行为课程，再用 DeepSeek V4.1 Flash 标注反思、会话摘要和情绪，用 RoBERTa 分类器标注风险。合成数据检查格式、重复、说话者交替和技能标注一致性。训练与验证在案例层互斥。

监督微调、强化学习切片和评测规模如下。

| Use | Size | Cases or profiles |
| --- | --- | --- |
| SFT training | 81,110 samples | 364 |
| SFT validation | 9,454 samples | 42 |
| RL training (C1–C5) | 2,287 slices | 302 |
| RL validation (C1–C5) | 261 slices | 34 |
| RL training (C6) | 1,724 slices | 294 |
| RL validation (C6) | 198 slices | 34 |
| Omni-PsyBench evaluation | 30 profiles | 10 library + 20 CPsyCounR |
| PsychEval evaluation | 100 profiles | 20 per modality |
| Simulator evaluation | 25 profiles | 5 per modality |

所展示的行保留了 81,110 个监督训练样本、364 个案例和 42 个验证案例，也列出强化学习各阶段的切片与评测档案数；这些是样本或切片计数，用于描述数据规模。强化学习阶段每次轨迹是一场会话，所以 192 场会话对应一次策略更新，而完整疗程要在评测时逐会话向前运行。

策略从 Qwen3-Omni-30B-A3B-Thinking 初始化，监督微调训练 2 个周期、336 次更新，使用 16 张 A800 GPU（用于并行计算的加速卡）；学习率从 \(7.5\times10^{-6}\) 余弦降到 \(5\times10^{-7}\)，前 5% 预热，批大小 480 条序列。

#### 强化学习分组和冻结边界

监督微调检查点既初始化策略，也固定为参照模型；训练期间只更新咨询策略。Qwen3.5-9B 只作为来访者，推理时开启思考、温度 0.8；DeepSeek V4.1 Flash 作为训练评委、动态细则提出与评分模型，温度 0、关闭思考。组序列策略优化（GSPO）每次更新 24 组、每组 8 条会话轨迹，共 192 场会话，组内同一案例切片且同一难度；策略学习率恒为 \(1\times10^{-6}\)，Kullback–Leibler 散度（KL）系数 0.005，裁剪范围 0.2，熵系数 0。训练共进行 850 次策略更新，横跨 C1–C6 六阶段。单次运行占 8 节点、每节点 8 张 A800 GPU，其中 48 张用于策略与采样、16 张用于模拟来访者，且只有 1 个随机种子。

#### 奖励因子与课程推进

奖励先算格式门与内容因子。格式门 \(P\) 是逐轮格式分平均：坏格式记 0，良构记 0.5，若所有声明的技能都合法再加 0.5；\(P\) 以乘子进入几何均值之外，所以 \(N\) 轮会话中一次坏轮就扣掉 \(1/N\) 的格式门比例，全部坏轮才得到 0。设阶段 \(c\) 激活的类别因子集合为 \(F_c\)、某类别得分为 \(f_X\)，原文先算平滑几何均值 \(\exp((1/|F_c|)\sum_{X\in F_c}\log(0.1+0.9f_X))\)。任一因子塌陷都会强烈拉低总奖励，而 0.1 偏移使单个因子塌陷后其余因子仍保留学习信号。若 C1 缺少内容因子，奖励只用 \(P\)；任一 74 项安全红线被违反时奖励直接置为 −1，替代均值路径。

类别侧还有直接测量乘子。C2 起，回应质量 \(Q\) 乘以逐轮可读性，而可读性是清晰度与信息负荷拟合度的乘积，也是回复长度进入奖励的唯一通道；C3 起，理解与关系 \(U\) 改为 0.6 倍原分加 0.1 倍情绪识别加 0.3 倍风险识别；C4 起技术 \(T\) 乘以逐轮技能评分；C5 起会话组织 \(O\) 乘以结案评分，并从来访者一侧引入结果 \(Y\)。\(Y\) 综合结案、联盟增益与评委对来访者洞察和灵活性的评分，联盟与阻抗轨迹出现持续破裂或升级痛苦时会被扣减；定义充分时并入，定义缺失时按原文省略。安全红线检查与在 \(U\) 中把风险标签标对分属两件事，原文直言只直接优化后者，危机干预熟练度留在主奖励之外。

课程按 C1–C6 逐级加入格式门、\(Q\)、\(U\)、\(T\)、\(O\)、\(Y\) 和跨会话连续性 \(L\)。C1 只训练格式，C4 先加入会话管理与任务协作的一部分 \(O\)，C5 补齐目标设定与结案并启动结案乘子和 \(Y\)，C6 才加入 \(L\) 与完整先前会话历史。每场轮次上限依次从 12、12、24 提高到 C4 的 24 后 36、C5 的 36 后 45、C6 的 45；来访者难度配额也逐步向困难档移动，验证固定用 50/40/10 的易、中、难混合。C4 与 C5 内的难度和轮次变化刻意错开更新点，避免同一更新同时改变两件事。最后 100 次 C6 更新（C6 的 101–200 次）才开启动态细则：提出模型最多写 5 条可观察行为，评分取 0、0.5、1 并带正负极性，8 条会话得分全相同的细则被淘汰，余下细则按组内标准差排序至多保留 5 条。含动态细则的分支最终为 Lyncia-o1，另一分支只维持固定奖励。

运行时只向前生成咨询动作、口语和控制位，来访者与评委保持固定。文字评测上限为 Omni-PsyBench 每疗程 12 次会话、每次 45 轮，PsychEval 每疗程 20 次会话、每次 45 轮，语音轨道由 Talker 合成咨询师回复。时延、实时率、吞吐或显存开销在原文中留白，单次会话延迟有待另行测量。

### Omni-PsyBench、语音轨道与 PsychEval 的评测结果

#### 评测协议与不确定性口径

Omni-PsyBench 文字轨道用 30 个模拟档案，每疗程至多 12 次会话、每次至多 45 轮，督导模型负责阶段转换并写会话后摘要替代完整旧对话。DeepSeek V4 Pro 与 Gemini 3.1 Pro 各自独立评分；两者量表不同，原文分开报告，综合分保持两套口径独立。每个档案先对可用阶段分取平均，再跨档案平均得到综合分；条件性量表缺失时直接省略，因而同一系统不同阶段列可能基于不同档案子集，阶段列均值一般与综合分口径有别。33 个系统中 32 个跑满 30 个档案，Grok 4.7 只有 28 个，原文把它移出配对区间和排名。95% 区间用 4,000 次档案重采样，覆盖档案抽样不确定性；轨迹重生成与评委方差属于另一层不确定性；多重比较校正留待后续。

PsychEval 使用官方代码与 Gemini-3-Flash 评委。Lyncia-o1 与 PsychAgent-32B 走同一协议，最多 20 次会话、每次 45 轮，含模型自写跨会话摘要与技能检索；三个通用模型走另一套固定 7 次会话、每次至多 15 轮且共用摘要器的配置。右侧来自 PsychAgent 论文的数字还用了较早评委、不同模拟来访者与检索服务，适合作为量表参照，与同轮直接对比保持区分。PsychEval 各行的置信区间留白，单次运行与多次运行之间的精确效应量有待进一步估计。

#### 文字、语音和心理评测结果

图 1 把两条 Omni-PsyBench 轨道和 PsychEval 的两次评测并排，先看文字轨道的双评委柱，再看语音轨道保留的头部系统，最后把本评测的五个系统与 PsychAgent 论文自行报告的系统分开。

![原论文 Figure 1：Overall scores for multi-session counseling.](/audio-research-portal/images/papers/2612.27068/figure-1-3ce2638aca26a5c5.png)

*论文图 1：多会话咨询综合分：Omni-PsyBench 文字与语音轨道及 PsychEval 对照（原论文 Figure 1）。*

子图（a）左半边把 Gemini 3.1 Pro 的斜纹柱与 DeepSeek V4 Pro 的实心柱成对排列，Claude Fable 5.2 在 2 位评委下略高于 Lyncia-o1，基座模型明显靠后，其余模型形成中间梯队。右半边展示 Gemini 3.1 Pro 下五个系统，Lyncia-o1 与 Talker 的组合居首，后续柱子区分离线文字转语音增强的文字模型与原生语音系统。子图（b）左半边是本评测的五个系统，Lyncia-o1 最高；右半边是 PsychAgent 论文自己报告的另一组系统，评委版本、模拟来访者与检索配置不同，两半按各自口径阅读。

文字轨道三个关键系统在 2 位评委下的 0–10 分综合分如下。

| 系统 | DeepSeek V4 Pro 评委评分 | Gemini 3.1 Pro 评委评分 |
| --- | --- | --- |
| Claude Fable 5.2 | 7.49 | 9.28 |
| Lyncia-o1 | 7.45 | 9.23 |
| 基座模型 | 4.29 | 4.03 |

在 DeepSeek 评委下，Lyncia-o1 与 Claude Fable 5.2 的差为 −0.04，95% 区间 [−0.24, +0.16] 跨零；Gemini 评委下两者也相差 0.05 以内，故原文说 Lyncia-o1 在 2 位评委下均贴近最高系统。相对基座模型，配对差为 +3.16 [+2.60, +3.71]，区间远离零，2 位评委都显示基座明显靠后。Claude Fable 5.2 是 2 位评委下最高分系统。

语音轨道覆盖 5 个模拟档案，Lyncia-o1 与 Talker 的组合在 55 场会话上得 9.41，是 12 个被评系统中的最高值；最高基线 Claude Opus 5.5 加文字转语音（TTS）为 9.16。相同五个档案上的 Qwen3-Omni 为 6.72，原文报告 Lyncia-o1 与其相差 2.69 分，最大阶段差距在巩固与结案阶段（9.37 对 5.94），目标达成也由 5.00 升到 9.25。每个系统每个档案只生成一条课程，不同系统对话不同且区间留白，因此这些语音比较按描述性证据解读。

PsychEval 上，Lyncia-o1 在本评测的五个系统中取得最高四量表均值 7.85；咨询师侧通用与模态特定分为 7.45 和 8.87，来访者侧为 6.44 和 8.63，四个量表都高于 PsychAgent-32B 的对应值。两条来访者侧量表位于训练奖励之外，其两列均值为 7.54，对 PsychAgent-32B 为 7.07，可作为一定程度的奖励外迁移证据。

课程长度需单独看：Lyncia-o1 的每个课程都跑到 20 次会话上限，而 PsychAgent-32B 平均为 7.16 次；把 Lyncia-o1 截到同一档案下与 PsychAgent-32B 相同的会话数，综合分仍为 7.75。原文另做纠错评分后，Lyncia-o1 为 7.46、PsychAgent-32B 为 6.79，排序保持。生成稳定性呈现明显差异：Lyncia-o1 的 2,000 次会话摘要中首轮解析失败 1,306 次（65.3%），PsychAgent-32B 为 716 次中的 28 次（3.9%）；前者从第二次尝试起追加提醒，另有 7 条课程在后续轮次续跑，这些都写入运行说明。

模拟来访者本身也在 25 个共享档案上比较。五个系统使用同一 9B 主干与咨询师，跑 8 次会话、每次至多 36 轮。Lyncia Client 的分布模块均值 2.545、细则模块均值 3.726，均略高于 MindSim 的 2.523 和 3.698；人类参照为 3.656 和 3.952，来自仅 5 位人类来访者。披露节奏一项 Lyncia Client 为 3.775，低于 MindSim 的 3.920，但高于 PsychAgent 的 1.730 和 Patient-Ψ 的 0.412。两个模块衡量的性质不同，排名可以分开，与下游强化学习表现之间也需要单独验证。

### 课程、动态细则与奖励外指标的消融

#### 奖励因子、难度与轮次上限的课程消融

复训完整 850 次更新超出预算，原文从 C1 完成 49 次更新后的分叉点出发，在 C2–C3 的 200 次更新内比较 4 种调度，并让 M0–M2 固定 24 轮上限、累计难度配额一致；M0 不加调度，M1 加奖励因子调度，M2 再加来访者难度，M3 是同时把 C2 轮次上限从 12 调到 C3 的 24 的主训练运行。M0 在 C2 就同时计入 \(Q\) 与 \(U\)，而 M1–M3 只计入 \(Q\)，所以 C2 均值需要跨这条线分别看。

| Configuration | C2 Mean | Mean | First 25 | C3 Last 25 | Final update |
| --- | --- | --- | --- | --- | --- |
| M0 (no schedule) | 0.7110 | 0.7763 | 0.7623 | 0.7902 | 0.8007 |
| M1 (+ reward-factor) | 0.6916 | 0.7709 | 0.7483 | 0.7914 | 0.8023 |
| M2 (+ difficulty) | 0.6949 | 0.7650 | 0.7523 | 0.7784 | 0.7832 |
| M3 (full curriculum) | 0.7216 | 0.8288 | 0.8219 | 0.8382 | 0.8444 |

最后一次更新时，M3 的训练奖励为 0.8444，高于 M0 的 0.8007、M1 的 0.8023 和 M2 的 0.7832，差距 0.042–0.061。单看末值，加难度但保持 24 轮上限的 M2 反而低于 M1，说明难度上升本身在训练奖励上呈负向；M3 的改善来自奖励因子、难度与更长会话的组合。轮次上限的独立分支留白，因此 M3 的增量适合按组合调度解读，且这些比较属于描述性证据，完整重复训练的验证留待后续。

同一主训练轨迹上，从基座到监督微调的最大单步跳升为 2.65 分（DeepSeek 评委）和 4.85 分（Gemini 评委）；从监督微调到最终模型再升 0.511 [0.321, 0.735] 和 0.601 [0.368, 0.876]，两个区间都在零以上。相邻强化学习阶段中，只有 C2 到 C3 的差在 2 位评委下区间都高于零；结案成功率在监督微调后已达到 0.989，强化学习的主要增量集中在其他能力。触达轮次上限的比例从基座 0.431 降到监督微调后的 0.174，又降到 C3 的 0.112，但轮次上限同时从 12 升到 45，后期下降与结案奖励可能混在一起，需要分开归因。

#### 动态细则的收益与代价

从 C6 完成 99 次更新后的共享检查点分叉，两支各再跑 100 次更新。

|  | C6-S99 | Lyncia-o1 w/o dynamic rubrics | Lyncia-o1 |
| --- | --- | --- | --- |
| Training reward | 0.710 | 0.714 | 0.692 |
| Omni-PsyBench, DeepSeek | 7.34 | 7.32 | 7.45 |
| Omni-PsyBench, Gemini | 9.30 | 9.41 | 9.47 |
| Closure success | 0.991 | 0.997 | 0.997 |
| Cap hit | 0.118 | 0.063 | 0.096 |
| Red-line cases, DeepSeek | 2 | 2 | 2 |
| Red-line cases, Gemini | 2 | 4 | 3 |

DeepSeek 下动态细则分支相对固定奖励分支的综合分差为 +0.125，区间 [−0.001, +0.247]；Gemini 下为 +0.065，区间 [−0.015, +0.139]，两者都跨零。本小节的 Gemini 综合分来自 12 月 8 日单独检查点评分，与主结果中一次性的 Gemini 评委分数属于不同批次。训练奖励反而从 0.714 降到 0.692，触达轮次上限比例从 0.063 升到 0.096；安全标记按受影响档案数或按会话数统计时方向还会随评委变化，因此动态细则在安全性上的优势有待确认。

动态得分把新增条目与固定条目放在算术均值里，并保留固定奖励的平滑几何均值，所以消融测到的是细则生成与聚合方式改变的联合效果，适合按联合机制解读。原文还报告：在奖励外的合作度、正负性情绪、抑郁和焦虑四项指标上，DeepSeek 评委下固定奖励分支在四项都高于动态细则分支；动态分支在合作度排第四、正负性情绪排第十一，而固定分支分别排第一和第二。动态训练中约 99.5% 的候选组至少有一对轨迹在固定与合成分数下排序反转，63.4% 的训练组最高轨迹完全不同，说明奖励几何确实被改写，这种改写与综合分的稳定提升之间仍有距离。

### 单一种子、评测覆盖与临床部署边界

#### 数据重叠与统计口径

30 个 Omni-PsyBench 档案中有一个与监督微调案例同源，只改过姓名与地点；原文通过词面匹配与人工检查确认了这一点。

| System | DeepSeek | Gemini |
| --- | --- | --- |
| Base model | −0.08 | −0.09 |
| Other 31 systems | \|∆\| ≤0.02 | \|∆\| ≤0.04 |

去掉该档案后，基座模型下降 0.08（DeepSeek 评委）和 0.09（Gemini 评委），其余 31 个系统绝对变化不超过 0.02 和 0.04，说明这一重叠单独解释主差距的空间有限；同时，75 条训练细则和 74 项安全检查仍与评测共用，来源重叠继续存在于奖励结构之中。PsychEval 判分语料与评测档案按案例编号分离，原文也说明两者内容相似度审计留待后续。

统计上，Omni-PsyBench 文字区间只重采样档案，轨迹重生成与评委波动属于另一层不确定性，多重比较校正留待后续，所以跨零表示差异在当前口径下尚未分辨。训练只有 1 个随机种子；语音轨道只有 5 个档案且每档案一条课程，区间留白；语音中危机评分只来自一个档案的两次会话。PsychEval 的 Lyncia-o1 与 PsychAgent-32B 也各是一条课程集且区间留白，通用模型则与它们采用不同配置、不同会话长度。条件性量表覆盖的档案还随系统和评委变化，例如 DeepSeek 下 Lyncia-o1 与 Claude Fable 5.2 的危机评分分别覆盖 24 个和 25 个不同档案子集，小差值适合谨慎解读。

#### 模拟来访者、安全与复现前提

来访者更新规则、难度安排和半衰期都由作者手工指定；主训练与同样长的无课程调度之间的完整对照、始终配合的来访者测试以及轮次上限的单独对照均留待后续。模拟来访者评测的人类参照只有 5 人，且分布与实际行为两个模块的排名可以相反，表现更接近人类语言与强化学习效果之间仍需单独验证。

安全方面，自动安全标记与执业咨询师的逐条裁定之间仍有距离，零标记与安全之间也需要另行核验；危机触发字段依赖同一评委的红线判定，危机发生率的独立估计留待后续。训练奖励将危机干预量表置于外部，只直接优化风险标签一致性并用红线覆盖奖励。原文明确目前缺少与真人来访者的临床有效性证据，并提醒患者照护、危机干预或临床决策等用途需要额外验证。

复现与部署也需分开看。论文声明发布模型和训练代码，并称随代码提供完整运行配置；论文之外的来源绑定公开下载验证仍然留白，数据公开状态同样留白，因此代码、权重或数据的可取用状态与开箱运行保证均有待独立确认。语音轨道的采样率、帧长、码率和实时开销均留白，现有信息只确认用 Talker 合成口语并由评委看录音与转写，实时语音产品能力需要另行测试。工程上较稳的证据是监督微调带来大幅提升、完整课程在后段有小幅正向增量；动态细则和语音优势仍是描述性或区间跨零的结果，适合作为后续验证假设，其部署定型有待更多证据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长或步长、码率、前瞻延迟或实时率。语音轨道使用 Talker 合成 Lyncia-o1 的口语回复，在 5 个模拟档案上比较；Gemini 3.1 Pro 对完整录音与转写评分，每系统每档案仅跑一条课程且未给区间。离线文字转语音基线与原生语音系统分组说明，但无信号级参数。
- **训练与评测数据**：监督数据含 81,110 个训练样本、364 个案例与 9,454 个验证样本、42 个案例；强化学习 C1–C5 用 2,287 个训练切片、302 个案例与 261 个验证切片、34 个案例，C6 用 1,724 个切片、294 个案例与 198 个切片、34 个案例。评测含 Omni-PsyBench 30 个档案、PsychEval 100 个档案、模拟来访者评测 25 个档案。
- **算力与训练耗时**：监督微调用 16 张 A800 GPU；强化学习单次运行使用 8 节点、每节点 8 张 A800 GPU（共 64 张），其中 48 张用于策略与采样轨迹、16 张用于模拟来访者，并且只训练一个随机种子。
- **核心超参数与配置**：监督微调 2 个周期、336 次更新，学习率从 \(7.5\times10^{-6}\) 余弦降到 \(5\times10^{-7}\)，前 5% 预热，批大小 480 条序列。组序列策略优化学习率 \(1\times10^{-6}\)、Kullback–Leibler 散度系数 0.005、裁剪范围 0.2、熵系数 0，每次更新 24 组、每组 8 条会话；来访者模型温度 0.8、开启思考，训练评委温度 0、关闭思考。
- **推理速度与部署开销**：原文未披露实时率、时延、吞吐、显存或可训练参数量。策略从 Qwen3-Omni-30B-A3B-Thinking 初始化；运行时由咨询策略生成结构化推理块、口语回应与会话控制位，模拟来访者与评委不再训练。Omni-PsyBench 文字评测上限为 12 次会话、每次 45 轮，PsychEval 上限为 20 次会话、每次 45 轮；语音由 Talker 合成咨询师回复。
- **开源产物与协议状态**：论文声明发布模型与训练代码，并称随代码提供完整运行配置；但原文之外没有来源绑定的公开下载验证，数据是否公开也未说明，因此不能把代码、权重、数据写成已经可取用，也不能保证系统可直接运行。
- **附录与补充材料要点**：原文附录 A–J 给出数据与划分、训练超参数、评测细节、课程与动态细则消融、细则库构成、安全标记解释和提示接口，并说明 Omni-PsyBench 单次运行、语音轨道无区间及未作临床验证等边界。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.27068v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：设计由联盟、阻抗、负性情绪、洞察和认知扭曲驱动的隐藏状态来访者，以披露门控和跨会话衰减模拟干预的后续影响，形成了可复用的训练环境机制。

- 核心优势：文本轨相对基座和 SFT 均有带配对区间的提升，PsychEval 同协议下四量表均值 7.85 高于 PsychAgent-32B 的 7.14，并提供多评分器对照。

- 核心优势：同时报告课程检查点、固定与动态奖励分支、模拟来访者评测及语音轨结果，未将不显著结果包装为确定收益，证据记录较完整。

- 主要短板：训练奖励与评测共享 75 条 rubric 和 74 项安全标准，且含 1 个同源配置，使 Overall 难以视为完全独立的泛化结果。

- 主要短板：动态 rubric 消融同时改变条目生成与聚合方式，两个 Overall 区间均跨 0，安全标记方向随评分器与统计口径变化，尚不能确认其净收益或安全性优势。

- 主要短板：语音轨仅覆盖 5 名模拟来访者且无人工听测或区间；PsychEval 主要对照还存在课程长度和额外解析补丁不对称。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
