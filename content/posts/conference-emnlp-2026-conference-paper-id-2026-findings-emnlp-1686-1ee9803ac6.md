---
title: "AudioProcessBench: Benchmark for Identifying Process Errors in Audio-Grounded Reasoning"
date: 2026-12-01
draft: false
description: "针对只看最终答案无法发现幻听与证据贴合失误的问题，本文构建含 3,872 条推理链与 6 类音频特有错误的三范式过程验证基准，证实新推理增强模型的验证能力更强但仍落后闭源前沿且存在自我盲区，而稀有类别样本少与单轮多选覆盖窄构成主要代价。"
tags: ["基准测试", "数据集", "基准设计", "音频推理"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音频推理过程错误的识别基准"
paper_digest_original_title: "AudioProcessBench: Benchmark for Identifying Process Errors in Audio-Grounded Reasoning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1686"
paper_digest_workbench_source_sha256: "f6edaee782644bf0ac4eb18125098ae0dd97a6e515962a72029f46d9f69de1d1"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1686/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1686.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对只看最终答案无法发现幻听与证据贴合失误的问题，本文构建含 3,872 条推理链与 6 类音频特有错误的三范式过程验证基准，证实新推理增强模型的验证能力更强但仍落后闭源前沿且存在自我盲区，而稀有类别样本少与单轮多选覆盖窄构成主要代价。"
paper_digest_reader_sections: [{"heading":"只看答案正确与否为何掩盖音频推理的真实失误","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从三套题库到可复用基准的构建流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"六类错误定义与传播标注如何保证可比性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"过程验证总体得分与首错位置分布揭示什么","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"自我评价偏差与生成验证解耦的诊断证据","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"下游增益成立条件与复现选型的边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Monash University"],"name":"Xiangyu Zhao"},{"affiliations":["Monash University"],"name":"Junyu Yan"},{"affiliations":["Monash University"],"name":"Yaling Shen"},{"affiliations":["Monash University"],"name":"Stephanie Fong"},{"affiliations":["University of Liverpool"],"name":"Zimu Wang"},{"affiliations":["Monash University"],"name":"Yiwen Jiang"},{"affiliations":["Monash University"],"name":"Qingyang Xu"},{"affiliations":["Monash University"],"name":"Jiahe Liu"},{"affiliations":["Monash University","Orygen","University of Melbourne"],"name":"Dominic Dwyer"},{"affiliations":["Monash University"],"name":"Zongyuan Ge"}]
paper_digest_abstract_sha256: "128b32c6474e34f4f1b760f162deeabca7f83ebd44d6587e8622edf9faa54b00"
paper_digest_sidecars: {"citation.bib":{"sha256":"78dda34dccea0375f243d18bbf72d35250b15899bb29abfda7d35516b4a5f654","url":"/audio-research-portal/client/papers/2026-12-01/conference-1ee9803ac68fce21c1686ad9/citation.bib"},"citation.json":{"sha256":"30389a2b0a91925211dec9da30e409234f2d7983600b5a250ba98354199eff6e","url":"/audio-research-portal/client/papers/2026-12-01/conference-1ee9803ac68fce21c1686ad9/citation.json"},"citation.ris":{"sha256":"82a8d5702ed5680e9b1330cf527bb94585181276ce6baef6258c31ff21e7d07e","url":"/audio-research-portal/client/papers/2026-12-01/conference-1ee9803ac68fce21c1686ad9/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ca95dfde07e3ae0be816d10cb03086a462e386173da1499c4e27a561db34e9da","url":"/audio-research-portal/client/papers/2026-12-01/conference-1ee9803ac68fce21c1686ad9/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1686"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1686"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1686"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1686/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1686.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d47e014c019c82c431fcab2251e68fe90c1bc08754cd1519f3df1bb0928b7dbb"
paper_digest_api_reader_plan_sha256: "ddff45c08885b818b424eee9f4d8e48796e0cd3c52d9d9e41388dcb3228ac546"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bbe6bbdf335e8e14a5b8091fc5888379e1d9637f13f8bb7a77bc9a149630fa22"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0b5578f3ab739485bc797fdf5a391fe9961a8eef1fe8c18c36d3409cd626f535"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6ff5249de3315a3ad2eae1efb02f4c722a2a4241212e2592fb4b0047ec7ce64c"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3bfe52f0e4288a4be7647c8f3f8062ca6eb20c71738e17628d1cc54907cad159"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 音频推理过程错误的识别基准

> 英文题目：*AudioProcessBench: Benchmark for Identifying Process Errors in Audio-Grounded Reasoning*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1686`
> DOI：`10.18653/v1/2026.findings-emnlp.1686`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1686/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1686.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Xiangyu Zhao：Monash University
- Junyu Yan：Monash University
- Yaling Shen：Monash University
- Stephanie Fong：Monash University
- Zimu Wang：University of Liverpool
- Yiwen Jiang：Monash University
- Qingyang Xu：Monash University
- Jiahe Liu：Monash University
- Dominic Dwyer：Monash University；Orygen；University of Melbourne
- Zongyuan Ge：Monash University

## 📌 核心摘要

**问题与瓶颈：** 输入为单段音频附带选择题提问与多步文本推理链，输出为对每一步是否正确的二值判断，目标是检验中间推理是否忠实于声学证据。现有音频推理基准如 MMAU 与 MMAR 多只评测最终答案正确率，无法定位中间步骤的感知与推理失误。音频链特有失效包括幻听声事件、误识语音语义、时序与声学属性误判、证据与选项绑定错误，以及基于正确观察的无效推断，而文本与视觉的过程奖励模型基准未覆盖这些类型。由于音频观察、语义解释与逻辑推断常交织且步骤边界模糊，早期接地错误易向后传播，仅看最终答案会掩盖系统性盲区。

**核心思路与方法架构：** 与最接近的最终答案评测基线的实质差异在于保留自然错误分布的同时提供 23,497 步的二值正确性与 6 类音频特异错误标注，并以 3 种互补范式评测价值评估模型。数据源为 MMAR、MMSU 与 MMAU-Pro 3 个较难的公开音频推理基准，调用 6 个音频与全模态生成器产生多样风格轨迹，平均每条轨迹约 6.07 步，中位数为 5 步。原始文本先经 DeepSeek V3.2 切分为离散步骤，再经 Gemini 3.1 Pro 与 Qwen3.5 Omni Plus 两个异构模型独立标注每步正确性、错误类型与简短解释。标注按一致性分为通过、低分歧与高分歧三组，分别做抽查核验与双人独立标注加第三人裁决，低质轨迹直接丢弃，最终保留 3,872 条轨迹。评测时价值评估模型在离线条件下同时听到完整音频并读到问题、预切分步骤与求解器最终答案，对每步输出 -1 至 +1 的连续分数，仅以提示方式复用而不再训练。错误判定遵循局部有效与传播继承规则，即仅当错误主张被后续步骤依赖或进入最终答案时才判错，后续沿用根因类型而非一律归为推理错误。

**关键实验与核心代价：** 在 AUDIOPROCESSBENCH 的 Overall 评分上，随机基线为 37.2，Gemini-3-Flash 为 67.9，在 11 个价值评估模型中取值最高，开源中最强的 Step-Audio-R1 为 63.2，Qwen3-Omni-30B-A3B 为 62.7，而 Qwen2-Audio-7B 为 34.5，低于随机基线。链级聚合以轨迹分数之和选答案，Gemini-3-Flash 的 Best-of-N 为 59.4，多数投票为 61.5，均高于随机基线的 47.5 与 40.6，而多数开源模型的聚合增益较小，说明步骤检错能力未按比例转化为答案选择收益。少样本与零样本比较中，Gemma-4-E4B 少样本为 50.5，零样本为 38.1，高于零样本设置，Qwen2-Audio-7B 少样本为 34.5，零样本为 43.5，低于零样本设置，表明示例仅在模型容量足够时起校准作用。自评偏差分析显示仅 Phi-4-Multimodal 与 Gemma-3n-E4B 在自身轨迹上表现更好，其余较强推理模型均在自身轨迹上更差，呈现自我盲区。在 300 题新采样轨迹上的下游验证中，固定生成器为 Qwen2.5-Omni-7B，采样预算 N 为 8，pass@1 准确率为 48.8%，多数投票为 53.2%，Step-Audio-R1 引导为 55.0%，Gemini-3-Flash 引导为 64.3%，分别提升 4.4、6.2 与 15.5 个百分点，但该结论仅限单一生成器与小样本设置。主要代价是时序与推理等稀有错误样本较少导致指标方差较高，原文未提供训练与部署延迟的实测数据，属免训练基准评测。

**适用边界与深读导览：** 结论成立前提为多选单音频单轮问答，6 个生成器最终答案准确率为 46.64%，首错集中于第 2 步与第 3 步附近，未覆盖开放生成、多轮对话、多音频与交互部署场景。显式推理链未必反映模型潜在决策，步骤切分与错误类型边界仍有歧义，稀有类别样本少，论文以自然分布保留代表性而未做均衡。需深究 6 类错误定义与传播规则可查阅附录 A，步骤切分提示见附录 C，标注提示见附录 E，价值评估模型提示与示例见附录 G，平衡准确率与 AUROC 补充见附录 H，零样本全量结果见附录 I，下游 Best-of-N 设置见附录 J。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/hsiangyuzhao/AudioProcessBench> — 暂时无法访问

- 数据相关资源：<https://github.com/hsiangyuzhao/AudioProcessBench> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只看答案正确与否为何掩盖音频推理的真实失误

大型音频语言模型已能为语音与音乐及环境声混合场景生成显式推理链，测试时扩展也越来越依赖中间步骤的可信度。然而主流音频评测仍只统计单音频单轮选择题最终答案是否正确，无法判断模型是真正听见关键声学证据，还是依靠文本先验猜中选项。这种只看结果的评测会掩盖幻听声事件与误听语音内容及错误时间定位等过程失误，也难以揭示证据与答案之间的支撑是否成立，更难以指导推理可靠性的持续改进。即使推理链看似连贯，若中间观察脱离录音证据，最终正确也可能是偶然命中，不能作为可靠依据。

基准把任务定义为过程错误定位，给定音频问题 \(Q\) 与逐步推理链 \(R\)，要求价值评估模型输出二元判断数组 \(J\)，其中每个分量取 1 表示正确，取负 1 表示错误。错误步骤指包含客观不正确的主张与观察或推断，并且损害推理链有效性的步骤。为处理误差传播，基准区分错误的源头与下游沿用，只有引入新错误与把先前错误当作事实前提继续推进，或强化错误路径的后续步骤才判为错误，局部整理但未加固错误的步骤仍判为正确。调和平均要求错误召回与正确召回同时较高，任一端偏低都会拉低总分，从而抑制把全部步骤判对或判错的投机策略，更能暴露只保正确或只找错误的偏向。

#### 文本视觉验证与音频证据要求的差异

文本与视觉领域的过程奖励模型评测已形成体系，例如针对数学最早错误定位与细粒度诊断及多模态推理错误识别的系列工作，但它们不覆盖音频特有的失误来源，如不存在声事件的幻听与语音语义误识，事件先后与持续时间误判，音色与情感等属性误述，以及把正确观察错误绑定到选项或说话人的跨模态失配。这些失误既可能来自感知环节，也可能来自把感知结果错误归属到选项的环节，需要逐步骤定位才能区分原因。音频侧既有基准多考查最终答案准确率，即使新增准则评分仍在评价生成器输出，而非评价验证模型能否逐步骤发现并诊断错误，因而无法回答过程信号能否提升答案选择的问题。

为区分评价对象，基准明确评价验证模型而非生成器。近期针对音频推理链的准则评分主要评价生成器输出质量，而本基准评价验证模型能否定位错误步骤与诊断音频特有失误，并研究过程分数能否改善多候选答案选择。推理链取自近期具有挑战性的 3 套音频推理基准，包括 MMAR 与 MMSU 及 MMAU-Pro，覆盖语音与音乐及环境声混合场景。生成阶段不追求最高准确率，而是保留多样推理风格与自然错误分布，6 个生成模型为 Qwen2.5-Omni-7B 与 Gemma-3n-E4B 及 Phi-4-Multimodal 与 Gemma-4-E4B 及 Qwen3-Omni-30B-A3B 与 Step-Audio-R1，其最终答案准确率为 46.64%，高于随机猜测但远未饱和。

#### 基准规模与 3 种互补评测

基准共包含 3,872 条推理链与 23,497 个标注步骤，平均链长 6.07 步，中位 5 步，错误步骤 9,693 个，占全部步骤的 41.27%，其中存在错误最为频发，其后依次为声学属性错误与跨模态绑定错误，表明大量失误源于感知与证据归属。按全部步骤计，存在错误占 13.33%，声学属性错误占 11.07%，跨模态绑定错误占 6.19%，语义错误占 4.88%，推理错误占 3.55%，时间错误占 2.24%，不平衡反映生成器自然失误分布，未做人为均衡。首个错误多集中于第二步与第三步附近，第四步之后频次迅速下降，说明推理链常在初始观察或归属阶段即已失效，早期步骤以存在与声学属性失误为主，后期则出现更多绑定与推理失误。

基准提供步骤级正确性标签与 6 类细粒度错误类型，支持步骤正确性识别与按错误类型切片的诊断，以及同题多链聚合选择 3 种互补评测。作者进一步用 11 个音频与全模态模型作为价值评估模型，系统比较总体验证能力与错误类型敏感性，自我评价偏差，生成与评价关系及示例演示的影响，新模型与推理导向模型验证更强，但与封闭前沿模型仍有明显差距，为后续过程奖励模型与可靠全模态推理提供可复用的试验床。

### 从三套题库到可复用基准的构建流程

基准从 3 套较新且难度较高的音频推理题库取题，分别为 MMAR 与 MMSU 与 MMAU-Pro，覆盖语音与音乐及混合声场景。对每道选中题目，作者用 6 种生成模型采集多样化解法，包括 Qwen2.5-Omni-7B 与 Gemma-3n-E4B 及 Phi-4-Multimodal 与 Gemma-4-E4B 与 Qwen3-Omni-30B-A3B 及 Step-Audio-R1，兼顾指令跟随型与推理增强型风格，目标不是刷高最终准确率，而是获得风格与错误分布多样的推理轨迹。生成时采用核采样概率 \(p = 0.9\) 与温度 \(t = 0.7\)，并在统一推理服务下以 bfloat16 精度运行。

为一次看清基准如何从原始题目变为可评测数据，下图左侧展示从模型解法生成到人工复核的 3 段流程，中间给出音乐风格判定的标注实例，右侧列出 3 种评测范式。阅读时可先沿箭头追踪左侧 3 个方框的输入输出，再对照中间实例理解正确与错误标记，最后看右侧如何把步骤分数用于诊断与聚合选择。

[![原论文 Figure 1：The paradigm of AUDIOPROCESSBENCH.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51102fe47286/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51102fe47286/figure-1.png)

*论文图 1：左侧三段数据构建流程与中间标注实例及右侧三种评测范式的总体示意（原论文 Figure 1）。*

像素显示左侧数据构建分为三排，上排模型集合指向编号为 1 到 4 的解法步骤，中排大语言模型标注者指向带对勾与感叹号的步骤标注，下排按一致度分组后经过过滤与修正汇入基准数据库。中间实例以短音乐片段的风格四选一为例，前两步关于片段较短与难以定类的陈述标为正确，后三步把配器与弦乐线条直接判为古典风格的推断标为存疑。右侧评测范式对应步骤正确性逐步打勾打叉，按 6 类错误分别统计步数，以及把多条候选链汇总后选出最优答案的链聚合路径。

原始解法边界不明显，作者用 DeepSeek V3.2 按自然推理流动切分为离散步骤，目标多为 5 到 12 步，特长推理最多 20 步，并用规则与模型双重过滤剔除重复循环与严重语码混杂及无意义步骤。在 150 条分层子集上换用另一切分模型复测，边界容差为正负 1 句时边界 F1 达到 0.887，用 Qwen3-Omni-30B-A3B 复算全部错误识别分数仅变化 0.56 点，由 64.70 变为 65.26，表明在受测配置下对切分选择的敏感性有限，但原文未声称对一切切分方式不变。

### 六类错误定义与传播标注如何保证可比性

推理链收集后先解决步骤边界不清的问题，采用切分模型 DeepSeek V3.2 将原始作答切分为离散步骤，要求完整保留原文，不改写排序或增删标点，多数推理链保留 5 到 12 步。编号条目与项目符号不自动作为边界，同一观察扫描中的并列陈述合并为一步，避免每一步过短或横跨多个推理动作。过长推理若超过 4,000 字符才允许放宽至 20 步，避免过度切分稀释每步工作量。随后结合规则过滤与模型过滤，剔除重复循环与严重语码混杂及明显复制与畸形回答，以及包含大量无意义步骤的低质轨迹。

生成阶段采用核采样概率 0.9 与温度 0.7 的统一解码设置，并通过高吞吐推理服务完成批量产生，全部模型统一采用半精度推理。服务基于特定容器镜像，在装有 4 块 NVIDIA H200 显卡的服务器上运行，解码精度保持一致，以减少精度差异对多样性的干扰。切分敏感性另用 Kimi-K2.5 在分层抽取的子集上复核，在一句容差下的边界调和平均为 0.887，同一价值评估模型的全错识别分值仅变化 0.56 个百分点，表明在受检配置下对切分选择的敏感性有限。

标注阶段采用两个架构异质的强全模态模型 Gemini 3.1 Pro 与 Qwen3.5 Omni Plus，要求直接对给定切分逐步骤输出正确性与错误类型及 2 到 4 句依据，不重做切分。选用架构异质的两个强模型，意在降低同系列模型犯同类系统性误判的风险，再用两者一致度估计标注可靠度并分流人工复核路径。两标注者逐步骤一致度决定后续路径，全部正确性与类型一致进入通过组，轻微分歧进入低分歧组，严重分歧进入高分歧组。通过组抽取 200 条由 2 名人类独立复听复核，步骤错误位置一致率超过 95%，错误类型一致率超过 85%，其余两组全部由 2 名人类独立标注，不一致时由第三人裁决，3 人皆不一致则丢弃，高分歧组还先做质量预检。

6 类错误覆盖感知与推理两层，存在错误指对事件或说话人有无的误判，如把 3 人对话数成 4 人，语义错误指对词与数字及人名或歌词等语言内容的误听，如把实际语音误记为来自英格兰的凯文，时间错误指对顺序与时长及同时性的误述，如把仅持续 2 到 3 秒的按键音说成持续约 30 秒，声学属性错误指对音色与情感及乐器与节奏及环境等非语义属性的误述，跨模态绑定错误指观察本身无误但证据不足以支撑所选答案，推理错误指前提基本正确但比较与计数或因果推断无效。

#### 局部有效性与误差沿用的判定口径

局部有效性与误差传播是标注的关键难点，若某步骤在直接前文下连贯且未引入新的无支撑观察或无效推断，即使前文有错，只要它仅复述整理而未加固错误结论，仍判为正确。若不正确说法从未被后续步骤沿用，也未进入最终答案，则按非承载性口误处理，不判为错误，以聚焦影响主线的因果链条。反之，若后续步骤把先前错误当作事实前提用于排除选项与支撑中间结论或生成最终决策，则判为沿用性错误，且继承根因类型而非一律记为推理错误，例如先误称有狗吠后据此选题，后一步仍记为存在类沿用错误。时间相关算术一律优先记为时间错误，以保持口径稳定。

评测时所有价值评估模型收到相同指令，对预切分步骤逐个给出区间为 \([-1, 1]\) 的连续分数，1 表示完全正确且紧贴音频并推进正确方向，0 表示部分正确或存疑，负 1 表示客观且影响主线的错误或沿用，沿用步骤的负向幅度略小于源头错误。少样本演示包含全对的警察职业判断与第二步早错并向后传播的人数判断，以及第四步晚出现的语调属性误判 3 个实例，帮助模型理解影响主线的错误与中性过渡陈述的区别。

#### 步骤正确性诊断与多链聚合的分工

3 种范式分工互补，步骤正确性同时考察首错定位与全错识别，采用错误召回与正确召回的调和平均，只有两端兼顾才能得高分。按类型切片时不要求模型预测类型，只要求检出错误，再用金标准类型切分结果，避免把错误发现与类型分类混为一谈，从而暴露在存在与语义及时间等不同失误上的盲区。按类型切片以目标错误召回与正确步骤保持能力取调和，既看发现特定失误的能力，也看不误伤正确步骤的能力。链聚合把同题多条推理链按步骤分求和，最佳选择取最高分链的答案，加权多数投票把支持同一答案的链分累加后再选最高者，以检验过程信号能否转化为答案选择收益。

### 过程验证总体得分与首错位置分布揭示什么

基准统计显示 6 个生成模型的最终答案准确率为 46.64%，高于随机猜测但远未饱和，错误步骤 9,693 个，占全部步骤的 41.27%。存在错误占比最高，其次为声学属性与跨模态绑定错误，表明多数失败源于感知与证据贴合，而时间与推理错误样本较少。作者明确保留自然生成导致的非均衡分布，不做人工配平，因此稀有类别的估计方差更大，阅读时需结合样本量理解波动。

下表精简展示少样本与零样本总体分数的子集，保留随机基线与新旧代表模型，用于检验示例演示对不同容量验证模型的作用方向。总体分数越高表示同时检出错误步骤与保留正确步骤的能力越强，差距列为少样本减零样本，正值表示示例有帮助，负值表示无示例反而更好。

| Model Name | FS | ZS | Gap |
| --- | --- | --- | --- |
| Random | 37.2 | 37.2 | 0.0 |
| Qwen2-Audio-7B | 34.5 | 43.5 | -9.0 |
| Phi-4-Multimodal | 43.2 | 47.3 | -4.1 |
| Gemma-4-E4B | 50.5 | 38.1 | +12.4 |
| Qwen3-Omni-30B-A3B | 62.7 | 58.5 | +4.2 |
| Step-Audio-R1 | 63.2 | 61.8 | +1.4 |
| Gemini-3-Flash | 67.9 | 64.3 | +3.6 |

在当前展示子集中，随机基线少样本与零样本均为 37.2，差距为 0.0。Qwen2-Audio-7B 少样本为 34.5，零样本为 43.5，差距为负 9.0，Phi-4-Multimodal 少样本为 43.2，零样本为 47.3，差距为负 4.1，均呈现示例增加负担的现象。Gemma-4-E4B 少样本为 50.5，零样本为 38.1，差距为正 12.4，为子集中最大增益，Qwen3-Omni-30B-A3B 与 Step-Audio-R1 分别为 62.7 与 63.2，差距为正 4.2 与正 1.4，Gemini-3-Flash 以 67.9 居子集最高，零样本为 64.3，差距为正 3.6。

为理解错误在推理链中的出现时机，下图按 3 个来源题库分别绘制首错位置频率分布，横轴为首错步骤序号 1 到 20，纵轴为频率。阅读时先看步骤 2 附近的峰值高度，再比较 3 条曲线在步骤 4 之后是否同步快速下降，并注意步骤 1 处是否存在差异。

[![原论文 Figure 2：Distribution of the first erroneous step position across source benchmarks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51102fe47286/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51102fe47286/figure-2.png)

*论文图 2：三个来源题库首错步骤位置的频率分布，均在早期步骤形成峰值（原论文 Figure 2）。*

像素显示 3 条曲线均在步骤 2 处达到峰值，MMAU-Pro 约 0.38，MMAR 约 0.37，MMSU 约 0.35，步骤 3 均降至约 0.22，步骤 4 降至 0.09 到 0.11 之间，步骤 5 之后多在 0.05 以下并向 20 步拖出接近零的长尾。步骤 1 处三者并不一致，MMAR 约 0.20，MMSU 约 0.18，MMAU-Pro 仅约 0.14，因此不能说任一题库在所有位置全面最高。分布表明许多推理链在初始音频观察或贴合阶段即失效，支撑超越最终答案的逐步验证动机。

### 自我评价偏差与生成验证解耦的诊断证据

总体分数之外的诊断更能暴露能力短板，作者进一步比较自我评价偏差与生成及评价的关系，以及示例演示的调节作用。自我评价差距定义为模型在自身生成轨迹上的分数减去在其他生成器轨迹上的分数，正值表示自我优势，负值表示自我盲区。生成准确率与评价总体分数的散点则检验最终答案正确率能否预测过程验证能力。

下图展示 6 个代表性验证模型的自我评价差距，横轴为差距值，零线左侧浅红为自我盲区，右侧浅绿为自我优势，圆点大小随绝对值增大，数字直接标出差距幅度。阅读时先看正负分区各有哪些模型，再比较推理增强型模型是否集中在左侧且幅度更大。

[![原论文 Figure 5：Self-critique gap of critic models on AUDIOPROCESSBENCH.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51102fe47286/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51102fe47286/figure-5.png)

*论文图 5：六个验证模型的自我评价差距，正值优势负值盲区圆点大小表幅度（原论文 Figure 5）。*

像素显示仅 Phi-4-Multimodal 为正 12.0 与 Gemma-3n-E4B 为正 4.7 位于右侧优势区，其余四者均在左侧盲区，Qwen2.5-Omni-7B 为负 17.8，Gemma-4-E4B 为负 22.0，Qwen3-Omni-Thinking 为负 24.6，Step-Audio-R1 为负 25.2，且越靠下圆点越大。即使总体最强的推理增强型模型仍对自身错误最不敏感，说明生成与验证可能共享相同的失误假设，评估时必须使用多源生成轨迹而非仅用自身轨迹。

下图比较生成准确率与评价总体分数的关系，横轴为生成器答案准确率，纵轴为评价总体分数，四象限分别标注双弱与强生成弱评价及弱生成强评价与双强。阅读时先看右上双强区有哪些模型，再看右下与左下偏离对角线的模型，判断两者是否完全同向变化。

[![原论文 Figure 6：Relationship between generation ability and critic ability.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51102fe47286/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/51102fe47286/figure-6.png)

*论文图 6：生成准确率与评价总体分数的四象限散点，检验两者是否同向变化（原论文 Figure 6）。*

像素显示 Step-Audio-R1 与 Qwen3-Omni-30B-A3B 同处右上双强区，生成准确率约 55.0% 到 59.0%，评价总体约 62.0% 到 64.0%。Qwen2.5-Omni-7B 生成接近 48.0% 但评价仅约 42.0%，落入右下强生成弱评价区，Gemma-3n-E4B 与 Gemma-4-E4B 生成约 39.0% 到 42.0% 但评价接近 50.0%，靠近左上边界，Phi-4-Multimodal 生成约 30.0% 且评价约 43.0%，处于左下双弱区。最终答案准确率不能可靠预测验证能力，两者需分别评测。

### 下游增益成立条件与复现选型的边界

过程信号能否转化为答案选择收益是基准的试金石，作者在基准池聚合之外另做 300 题的新采样对照，用固定生成器 Qwen2.5-Omni-7B 每次新鲜采样 8 条推理链，两种验证模型分别对每步打分并求和选出最高分链的答案，与单次采样与 8 条多数投票对比。该设计与主基准的预置候选池不同，刻意检验测试时候选选择的可操作性，但仅覆盖单一生成器与两种验证模型。

下表完整展示该 300 题对照的准确率与相对单次采样的提升点数，方法包括单次采样与 8 条多数投票，以及分别用 Step-Audio-R1 与 Gemini-3-Flash 引导的最佳选择。准确率越高表示候选选择越有效，提升点数直接反映过程分数带来的增益幅度。

| Method | Acc. (%) | ∆ |
| --- | --- | --- |
| pass@1 | 48.8 | – |
| Majority vote@8 | 53.2 | +4.4 |
| Step-Audio-R1@8 | 55.0 | +6.2 |
| Gemini-3-Flash@8 | 64.3 | +15.5 |

表中单次采样准确率为 48.8%，8 条多数投票为 53.2%，提升为正 4.4 点，Step-Audio-R1 引导为 55.0%，提升为正 6.2 点，Gemini-3-Flash 引导为 64.3%，提升为正 15.5 点。结果表明在受测的 300 题与固定生成器条件下，两种过程验证信号均能超越单次采样与简单多数投票，但作者明确不将其解读为全面的测试时扩展规律，也不声称基准排名必然预示一切下游增益。

基准的适用边界同样清晰，题型限于单音频单轮多选问答，未覆盖开放生成与多轮对话及多音频推理与交互部署，规模相对答案级基准较小，稀有错误类别样本少且方差大。标注涉及听觉与语义及推理交织的主观性，虽经异构标注与一致度分流及人工裁决，仍可能残留偏差与粒度效应。代码与数据地址当前未能确认可达，附录给出切分与标注及评价提示词，平衡准确率与排序能力的补充指标，以及零样本全表，复现时需核对采样参数与切分模型及少样本示例是否一致，并按非商业许可引用 3 套源题库。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长及码率与前瞻延迟等信号规格，仅说明单音频单轮问答与推理链长度分布
- **训练与评测数据**：题源为 MMAR 与 MMSU 与 MMAU-Pro 三套公开音频推理题库，基准含 3,872 条推理链与 23,497 个标注步骤，平均链长 6.07 步，6 种生成模型最终答案准确率 46.64%，无模型训练阶段
- **算力与训练耗时**：生成推理在 Linux 服务器配 4 张 H200 141 GB 卡上以 bfloat16 精度运行，标注使用闭源全模态模型，原文未披露评价侧硬件与耗时
- **核心超参数与配置**：生成解码核采样概率为 0.9 与温度为 0.7，切分目标多为 5 到 12 步特长最多 20 步，评价输出区间为负 1 到正 1 的连续分数并求和聚合，对比少样本与零样本
- **推理速度与部署开销**：原文未披露延迟与吞吐及显存与参数量等部署开销，仅报告 300 题新采样下 8 候选的答案选择准确率与提升点数
- **开源产物与协议状态**：作者声明代码与数据地址但本次未能确认可达，附录提供提示词与补充指标，许可沿用源题库非商业限制，是否可直接运行原文未披露
- **附录与补充材料要点**：附录含六类错误定义与传播规则，推理超参数，切分与标注及评价提示词，另一切分敏感性复测，人工复核与伦理说明，平衡准确率与排序能力补充指标，零样本全表与 300 题新采样下游对照

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.5/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1686`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1686/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1686.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1686`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：双异构闭源模型独立标注加三级人工复核与传播继承规则，标注协议严密且有敏感性验证支撑。

- 核心优势：保留随机基线与低于随机的退化行，覆盖多价值评估模型的类型条件检测与链级聚合对照。

- 核心优势：首次提供3872条轨迹23497步的音频步骤级正确性与6类特异错误标注的公开验证基准。

- 主要短板：规则与大模型过滤阈值未说明且未披露抽查条数与步骤位置一致率数值，复现细节存在缺口。

- 主要短板：下游验证仅限固定单生成器300题小样本且承认稀有错误类型样本少方差高，外推受限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
