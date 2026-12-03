---
title: "The Beyond Transcription Challenge: End-to-End Long Clinical Audio Summarization"
date: 2026-12-02
draft: false
tags: [语音摘要, 基准设计, 基准测试, 语音]
categories: [论文速递]
description: "针对长医患对话直接生成 SOAP 笔记幻觉多、级联依赖转写的问题，BeTraC 以无转写规则与合成训练加双指标评测组织挑战，重量级 TalTech 以 0.563 的 ID C-F1 与 0.08% 幻觉率领先并迁移至真实录音，代价是参考与指标均有否定与可读性盲区且合成未复现非词彙线索。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.39970"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "超越转写：长临床音频直达 SOAP 笔记的挑战"
paper_digest_original_title: "The Beyond Transcription Challenge: End-to-End Long Clinical Audio Summarization"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.39970v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.39970v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.39970v1.pdf"
paper_digest_primary_task: "语音摘要"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-summarization","label":"语音摘要"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对长医患对话直接生成 SOAP 笔记幻觉多、级联依赖转写的问题，BeTraC 以无转写规则与合成训练加双指标评测组织挑战，重量级 TalTech 以 0.563 的 ID C-F1 与 0.08% 幻觉率领先并迁移至真实录音，代价是参考与指标均有否定与可读性盲区且合成未复现非词彙线索。"
paper_digest_reader_sections: [{"heading":"长对话临床摘要为何需要端到端挑战","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"无转写规则与双赛道任务如何限定系统行为","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"合成数据生成与双轨评测的构造细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"九支队伍的适配路线与优胜配方","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"合成到真实迁移成立的证据与双指标分歧","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"可用边界、复现前提与工程选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Computer Science and Engineering The Ohio State University Columbus, United States"],"name":"Jiyun Chun"},{"affiliations":["Language Technologies Institute Carnegie Mellon University Pittsburgh, USA"],"name":"Samuele Cornell"},{"affiliations":["Abigail Wexner Research Institute Nationwide Children’s Hospital Columbus, Ohio"],"name":"Syed-Amad Hussain"},{"affiliations":["Center for Language and Speech Processing Johns Hopkins University Baltimore, United States"],"name":"Leibny Paola Garcia Perera"},{"affiliations":["Data Science and AI Institute Johns Hopkins University Baltimore, United States"],"name":"Ahmed Hassoon"},{"affiliations":["IAR Karlsruhe Institute of Technology Karlsruhe, Germany"],"name":"Markus Müller"},{"affiliations":["Health Information Systems Solventum Pittsburgh, United States"],"name":"Thomas Schaaf"},{"affiliations":["Computer Science and Engineering The Ohio State University Columbus, United States"],"name":"Andrew Perrault"}]
paper_digest_abstract_sha256: "5e60007b4145fe5ed87e54bc0ebf5b4d41c239aa16c4bcbee08e866fc79ce745"
paper_digest_sidecars: {"citation.bib":{"sha256":"5db7c0258dc5b3f3396364927bc732dde5dee1017dd0a57f3f3ba2181c2b5d4f","url":"/audio-research-portal/client/papers/2026-12-02/2611-39970/citation.bib"},"citation.json":{"sha256":"9a953075fd01fa1e2f10c44f0013a4c72098fe18d80ff775c25707dbd4a87362","url":"/audio-research-portal/client/papers/2026-12-02/2611-39970/citation.json"},"citation.ris":{"sha256":"57bc01721eb771fcde0bb817cee2ffce55381e4698e0576e65e3c4c3ace58553","url":"/audio-research-portal/client/papers/2026-12-02/2611-39970/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"de634a3a80db419a9dfdd85c80e4490062e5f72a010a7961f727b797ec8d33bd","url":"/audio-research-portal/client/papers/2026-12-02/2611-39970/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9a9bc0ca6a2fa5c24cdc957774e074245be19cbe9d9493df1ef3bd55df8679fe"
paper_digest_api_reader_plan_sha256: "cb2197649b74644c34804ffb5466234435ff0655f6c7e289ad710f565ca8e93c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0ccbaeb961d1497c5133dc766572c4c59bb1ae9fdf5a5292ba617978e130e4c2"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "bb81686a8a5f8af232044c11cc1e8cb2d4083c2d327cc525f04b2f70e3501dc3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "07f9495f84351dea64879475d3bea1aad9129368655eaa4f15443c2ee828a952"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "87d78151373114ecb0e76e7f3ecbdc1e6bb350a4bc7e60d609e11787cf5d58ae"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 超越转写：长临床音频直达 SOAP 笔记的挑战

> 英文题目：*[The Beyond Transcription Challenge: End-to-End Long Clinical Audio Summarization](https://arxiv.org/abs/2611.39970v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.5/10 | 技术严谨 6.1/10 | 实验充分 7.1/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 3.0/10 | 可复现 4.6/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Jiyun Chun：Computer Science and Engineering The Ohio State University Columbus, United States
- Samuele Cornell：Language Technologies Institute Carnegie Mellon University Pittsburgh, USA
- Syed-Amad Hussain：Abigail Wexner Research Institute Nationwide Children’s Hospital Columbus, Ohio
- Leibny Paola Garcia Perera：Center for Language and Speech Processing Johns Hopkins University Baltimore, United States
- Ahmed Hassoon：Data Science and AI Institute Johns Hopkins University Baltimore, United States
- Markus Müller：IAR Karlsruhe Institute of Technology Karlsruhe, Germany
- Thomas Schaaf：Health Information Systems Solventum Pittsburgh, United States
- Andrew Perrault：Computer Science and Engineering The Ohio State University Columbus, United States

## 📌 核心摘要

**问题与瓶颈：** 开放音频大模型 (large audio language models, LALMs) 在短音频上表现较好，但随输入时长增加性能急剧下降，长时多说话人医患对话尤为困难。每段对话平均约 9 分钟，症状、病史、查体发现、评估与治疗计划分散在全程对话中，目标是从原始音频直接生成分为主观 (Subjective) 、客观 (Objective) 、评估 (Assessment) 、计划 (Plan) 四部分的 SOAP 笔记。现有端到端音频到 SOAP 系统常添加无支持信息或遗漏细节，而级联的自动语音识别 (automatic speech recognition, ASR) 转写再摘要路线虽常被报告更优，却会传播识别错误并丢弃韵律、犹豫、咳嗽与呼吸困难等非词汇线索。加之 HIPAA 等隐私法规严重限制真实医患对话公开，缺乏可复用的长音频推理与忠实度评测基准。

**核心思路与方法架构：** 与不合格的 ASR 级联参考相比，本挑战保留开放权重 LALM 主干，实质增量是强制无转写规则并配套双轨预算与合成训练加双重评测。对单条约 9 分钟对话样本，系统须独立处理音频并经一次前向生成含思维链的原始输出，再经确定性脚本抽取最终 SOAP 笔记，推理时任何转写、改写、摘要、关键词或实体列表都不得在组件间传递，仅末端模型可输出源自音频的文本。训练数据 Synth-DoPaCo 由 Gemma 3 27B IT 生成角色扮演对话、多说话人语音合成还原声学与非语音事件、再由 Kimi K2 Thinking 仅依据转写抽取的临床事实生成参考笔记，约 10 分钟对话仅约 1,200 个文本词元却对应约 10 倍音频词元。优胜队伍多在 Qwen2.5-Omni-3B、Voxtral 3B 或重型 Qwen3-Omni-30B-A3B 上做全量或 LoRA 微调，再以奖励 C-F1 的强化学习优化，辅以平均池化或波形时间压缩缩短序列，轻量轨限单个模型 6B 参数内一次调用，重型轨允许多模型与工具但总计 36B 参数内且音频工具仅返回时间戳、说话人编号与声学特征。

**关键实验与核心代价：** 在合成分布内 Synth-DoPaCo 测试与含 272 段 OSCE 面试及 3 段 JSALT 实录共 275 段人类扮演对话的分布外测试上，重型 TalTech 系统 Open Medical Concept F1 (C-F1) 为 0.563 ± 0.006 (分布内) 与 0.556 ± 0.008 (分布外)，均高于同轨次优 KUSLP 系统的 0.544 ± 0.006 (分布内) 与 0.530 ± 0.009 (分布外)。LLM 评测中重型 TalTech 忠实度为 4.80 ± 0.04 (分布内) 与 4.63 ± 0.08 (分布外)，幻觉率为 0.08% (分布内) 与 0.30% (分布外)。分布内到分布外转移接近线性，C-F1 相关 r ≥ 0.97，LLM 总分相关 r ≥ 0.93，未见系统性过拟合。主导收益来自微调加对齐 C-F1 的强化学习，最显著代价是 LLM 评测成本约 23 个 H100 GPU 秒每对话，以及长笔记换覆盖的权衡，ASLP 重型笔记比 TalTech 重型长 15-30%，在参赛重型内覆盖更高但忠实度更低。

**适用边界与深读导览：** 结论成立依赖合成音频训练与以 Kimi 生成参考为比对的 C-F1，合成音频尚未复现韵律、犹豫与可听症状，C-F1 对重复不变、误处理否定且受参考错误牵连，LLM 评测虽捕捉可读性但存在量化变宽容约 0.1 与 vLLM 比 Ollama 宽容约 0.4 的偏差与成本。OOD 仅覆盖呼吸科 OSCE 与 3 段 JSALT 实录，重型轨的检索、本体与智能体工具几乎未被使用，仅 JSALT 私有可保无污染，OSCE 是否被预训练见过原文未说明。欲深究 C-F1 公式与 ROUGE 定义可查下文方法概述，设计空间与否定词分析可查核心创新与实验结果对照。

## 🔗 开源与复现资源

- 论文所列链接：<https://betrac.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长对话临床摘要为何需要端到端挑战

开放音频语言模型在短语音识别与问答上进展迅速，但输入拉长到数分钟多说话人对话时性能急剧下降。临床文档是检验长音频理解的合适场景，症状、病史、查体发现、评估与治疗计划分散在整场问诊中，模型须同时完成识别、长上下文整合、临床信息抽取与结构化生成。与会议摘要相比，临床笔记结构固定，更易客观比较，这也是文本临床笔记共享任务延续到音频的重要原因。

本挑战定义输入为单次首诊医患对话原始音频，平均约 9 分钟，每文件独立处理，不得跨文件使用信息。输出为 SOAP 笔记，主观部分记录患者自述症状与病史，客观部分记录观察与检查所见，评估部分给出临床判断，计划部分列出治疗与随访安排。系统须在约 1 周内对 875 个盲测音频生成笔记，其中 600 个为合成测试，275 个为分布外真实录音。

当前常用路线是级联，先由识别模型转写再由大语言模型总结，转写后总结常优于直接从音频生成，但两类小开放权重系统仍有限。级联难以分离音频理解与文本总结能力，转写误差会向下游传播，还会丢掉韵律、迟疑、重音、咳嗽与呼吸困难等非词彙线索。端到端直接生成则常添加对话不支持的信息或遗漏关键细节，幻觉是核心矛盾，挑战问题即能否在无中间转写下生成忠实有用的笔记并减少幻觉。

隐私法规严格限制真实医患对话公开，合成数据成为可行路径。原文称 Synth-DoPaCo 含 8,800 例首次就诊约 1,300 小时，每例配音频与参考笔记，全部由开放权重模型生成。10 分钟对话仅约 1,200 个文本词元，而音频词元约 10 倍，长上下文负担是端到端困难的重要来源。这一设定把研究焦点从单纯转写准确率转向长音频推理与笔记断言能否由音频支持。

### 无转写规则与双赛道任务如何限定系统行为

挑战的核心约束是无转写规则。在推理时，任何源自语音内容的文本表征，包括转写、改写、摘要、关键词或临床实体表、草稿笔记，均不得在独立模型或组件之间传递，仅最终模型可输出源自音频的文本。已预训练的识别编码器仍可用，但只能作非解码声学特征提取器。在训练时允许多任务训练与蒸馏，最终模型的思维链形式不限，自然出现的类转写文本不算违规，唯一禁令是不得以输入音频的转写作思维链目标、前缀或监督信号，也不得从转写对齐教师蒸馏。

赛道按总前向参数与架构自由度划分。轻量赛道要求单个端到端模型每文件恰调用一次，不得另行执行预处理或工具，学习型音频组件仅能作集成子模块并计入至多 6B 参数预算。重量赛道允许多模型、智能体、工具与检索，总前向参数至多 36B 参数，音频工具可独立运行但只能返回时间戳、说话人编号、声学特征等非语言输出。事后学习改写、跨文件上下文、测试标签使用与输出集成均被禁止，仅允许确定性格式清理。

提交与执行路径体现了可审计性。队伍在 2026 年 6 月 24 日前提交系统说明后领取测试音频，于 7 月 1 日前提交结果，期间不得修改系统。每队收到 875 个随机排序音频，需提交每文件的原始模型输出、从原始输出提取最终笔记的脚本与提取后笔记，重量系统还需提交全部模型与工具调用输入输出的完整执行轨迹。原文要求原始输出包含思维链、标签与分隔符在内的全部生成词元，以备核查是否绕过无转写规则。

用 1 秒样本理解端到端张量流时须承认信息缺失。原文未披露采样率、帧长、步长、码率、通道与特征维度，无法给出各模块间张量形状、帧率变化与码本维度。逻辑流程为原始波形进入音频编码器压缩为长序列音频词元，与指令拼接后由语言模型一次性解码为 SOAP 文本。原文未披露分块流式、前瞻窗口、缓存、采样步数、延迟与 RTF，实际参赛系统均为单遍生成，未使用检索、本体或智能体多步调用。

### 合成数据生成与双轨评测的构造细节

#### 合成对话与参考笔记的生成分工

Synth-DoPaCo 采用三阶段生成，全部使用许可宽松的开放权重模型。人设驱动对话生成由 Gemma 3 27B IT 完成，多说话人语音合成负责真实声学与非语音事件渲染，参考笔记生成由 Kimi K2 Thinking 根据从真实转写抽取的临床事实完成，仅用事实有助于限制无支持的临床信息。赛后法官另用 Gemma 4 31B IT，与参考笔记构造模型不同，以避免自偏好。官方排序用合成测试集上的开放医学概念 F1。

| Split | #Conv. | Hrs | Release |
| --- | --- | --- | --- |
| Train [21] | 7,200 | ∼1,087 | Audio + reference SOAP notes |
| Dev [21] | 400 | ∼59 | Audio + reference SOAP notes |
| Test [21] | 600 | ∼101 | Audio only* |
| OSCE [20] | 272 | ∼55 | Audio only* |
| Realistic | 3 | ∼0.4 | Audio only* |

上表为原文 Table I 的完整呈现。训练 7,200 个约 1,087 小时，开发 400 个约 59 小时，测试 600 个约 101 小时，均发放音频，测试参考笔记盲评未发放。分布外 272 个 OSCE 呼吸科角色扮演约 55 小时加 3 个 JSALT 真实录音约 0.4 小时，共 275 个，仅发放音频。原文正文称总量 8,800 例约 1,300 小时，而表内合成三划分合计 8,200 例约 1,247 小时，原文如此报告，存在字面算术出入，原文未解释。

#### 开放医学概念 F1 的集合计算

开放医学概念 F1 先用精选 MeSH 词表匹配加 scispaCy 生物医学命名实体识别，把生成笔记与参考笔记各映射为概念标识集合。对第 i 个对话，记 \(C_{i}^{\mathrm{pred}}\) 为生成集合，\(C_{i}^{\mathrm{ref}}\) 为参考集合，交集大小为命中概念数。分母加极小量 epsilon 为 10 的负 6 次方，避免空集合除零，概念以集合比较，同一概念在笔记内重复出现仅计一次。

\[P_{i}=\frac{\left|C_{i}^{\mathrm{pred}}\cap C_{i}^{\mathrm{ref}}\right|}{\left|C_{i}^{\mathrm{pred}}\right|+\epsilon},\]

该式为概念精确率，含义是生成集合中有多少被参考集合支持。分子为交集大小，分母为生成集合大小加 epsilon。若生成为空或全错，分子为零，分数趋零；若生成精简且全中，分母小而分子接近分母，分数趋 1。精确率直接惩罚过度生成与幻觉概念，以 C-F1 为奖励的强化学习会通过该项梯度抑制无支持断言，但也会诱使模型少写以保精确，需与召回平衡。

与精确率对应，召回率考察参考集合中有多少被生成覆盖，符号与 epsilon 含义相同，仍为集合计数，重复出现不加分。该视角对遗漏敏感，适合衡量覆盖完整性，模型若漏掉关键症状或随访计划，该项明显下降。下游优化会推动模型写全参考概念，但若参考本身欠记阴性，该项也会误导模型少写阴性。

\[R_{i}=\frac{\left|C_{i}^{\mathrm{pred}}\cap C_{i}^{\mathrm{ref}}\right|}{\left|C_{i}^{\mathrm{ref}}\right|+\epsilon},\]

该式为概念召回率，分子仍为交集，分母换为参考集合大小加 epsilon。若生成覆盖全部参考概念，分数趋 1；若大量漏写，分子小而分母大，分数走低。由于集合去重，长篇重复同一概念不能刷高该项。ROUGE 2、ROUGE 3 与 ROUGE L 作为次要指标补充字面重叠，分别计二元、三元重叠与最长公共子序列，每对话先算再宏平均。

单对话 F1 为精确率与召回率的调和平均，最终概念 F1 为全部 N 个对话的宏平均，每对话等权，概念精确率与召回率同样先按每对话计算再宏平均。调和平均对短板敏感，精确与召回任一走低则整体走低，宏平均避免长对话主导评测，保证短问诊与长问诊同等重要。

\[F_{i}=\frac{2P_{i}R_{i}}{P_{i}+R_{i}+\epsilon}\qquad\text{and}\qquad\mathrm{Concept\ F1}=\frac{1}{N}\sum_{i=1}^{N}F_{i}.\]

该式前半为调和形式，分母加 epsilon 防零除，后半为宏平均。若模型为保精确而过度精简，召回拖累 F1；若为保召回而冗长，精确拖累 F1。下游以 C-F1 为奖励的强化学习直接优化该平衡，TalTech、KUSLP 等队的 GSPO、GRPO 与 DAPO 均以此为主要奖励，有时附加 ROUGE 或格式项。集合比较与去重使该指标对重复不敏感，对否定盲区也无处理，这是后文分歧的根源。

#### 法官评测的互补视角

赛后法官流程分两步，先从 SOAP 笔记抽取断言列表，再相对对话转写评忠实、覆盖、结构与简洁。忠实看断言有无支持与矛盾，覆盖看相对转写证据是否写全，结构看 SOAP 分段与归位，简洁看冗余与低价值内容，其中忠实与覆盖被视为最重要。法官以 FP8 精度经 vLLM 运行，温度为 0，断言抽取与最终判断最大生成长度分别为 16,000 与 12,000 词元，每对话约需 23 个 H100 GPU 秒。原文报告法官随量化略宽容 0.1 内，随服务栈差异可达 0.4，需谨慎对待绝对分值。

### 九支队伍的适配路线与优胜配方

九队共提交轻量 8 个、重量 5 个，其中 4 队兼顾双赛道，还可提交榜外对比系统。所有系统均微调开放音频语言模型而非从零训练，基座选择集中而适配差异大。下表为原文 Table III 的完整呈现，展示基座、参数量、适配方式、偏好优化、外部数据、长上下文与结构化工具的组合，是理解优胜配方的关键。

| System | Track | Backbone | Params | Adapt. | RL/Pref | Ext./Aug. | Long-ctx | Struct./Tools |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TalTech [34] | L,H | Voxtral 3B / 24B | 3/24B | full | GSPO | – | – | – |
| KUSLP [35, 36] | L,H | Qwen2.5-Omni / Qwen3-Omni-30B | 3B / 30B | LoRA | GRPO | ✓ (TTS) | time-compress | – |
| NTT-HI-CS [37] | L,H | Qwen2.5-Omni-3B | 4.0B | full | DAPO | ✓† | avg-pool | – |
| ASLP [38] | L,H | Qwen2.5-Omni / Qwen3-Omni-30B | 4B / 30B | full | GRPO | ✓ | – | – |
| JYVA [39] | L | Qwen2.5-Omni + DiariZen | 6.0B | QFormer | – | ✓ | – | diar (encoder) |
| KIT-ISL-AI4LT [40] | L | Qwen2.5-Omni-3B | 4.0B | LoRA | – | ✓ | – | – |
| Slate Lab | H | Qwen3-Omni-30B | 35B | LoRA | – | – | – | diar (tool)‡ |
| DirectSense | L | Voxtral-Mini-3B | 4.7B | prompt-only | – | – | – | – |
| IASP | L | Qwen2.5-Omni-3B | 4.1B | QLoRA | – | – | – | – |

从表中可见，Qwen2.5-Omni-3B 为最常见基座，共 6 队使用，备选为 Voxtral 与 Qwen3-Omni-30B-A3B。TalTech 用 Voxtral 3B 与 24B 全量微调加 GSPO，KUSLP 用 Qwen2.5-Omni 与 Qwen3-Omni-30B-A3B 的 LoRA 加 GRPO 并补外部语料与 TTS 重渲染，NTT-HI-CS 用 Qwen2.5-Omni-3B 的 4.0B 全量微调加 DAPO 与平均池化，ASLP 用双基座全量微调加 GRPO。JYVA 训练 QFormer 对齐含说话人日志的音频特征，KIT-ISL-AI4LT 用 LoRA，Slate Lab 用 35B 的 LoRA，直接感知仅提示，IASP 用 QLoRA。

训练数据均为 Synth-DoPaCo，4 队补充外部临床语料，KUSLP 额外做语音重渲染。显式长上下文机制仅 3 队采用，NTT-HI-CS 做特征平均池化，KUSLP 做波形时域压缩，目的均为缩短输入序列以降低算力。4 强均采用微调加指标对齐强化学习的配方，以 C-F1 为主要奖励，有时附加 ROUGE 或格式项。原文未披露优化器、学习率、批大小与冻结层细节，仅给出适配类型，无法还原梯度流经哪些模块。

推理侧主打功能几乎未用。重量赛道允许的检索、本体、指南与智能体调用均无人使用，所有队伍均为单遍生成，仅说话人日志例外，JYVA 在编码器集成，Slate Lab 对比系统用外部步骤。后处理均为确定性题头与格式清理，无学习型改写。原文未披露分块、前瞻、采样步数、RTF 与显存，部署成本仅能从参数预算推断，轻量至多 6B 参数，重量至多 36B 参数。

### 合成到真实迁移成立的证据与双指标分歧

#### 评测协议与公平性前提

评测分同分布与分布外两部分。同分布为 600 个合成测试音频，分布外为 272 个 OSCE 呼吸科角色扮演加 3 个 JSALT 真实录音，共 275 个，转写半自动生成，参考笔记同用 Kimi K2 Thinking 流程生成，JSALT 私有未公开，可作无污染测试。官方排序用合成集 C-F1，赛后加 ROUGE 与法官 4 维。C-F1、ROUGE、忠实、覆盖、结构与简洁越高越好，幻觉率越低越好，灰色正负值为 95% 置信区间半宽。零样本基线未微调，级联因传递转写属违规仅作参考，开发集分别为 0.288 与 0.281。

| System | Automated metrics C-F1 ID | Automated metrics C-F1 OOD | LLM-as-a-Judge Faith. ID | LLM-as-a-Judge Faith. OOD | LLM-as-a-Judge Cov. ID | LLM-as-a-Judge Cov. OOD | LLM-as-a-Judge Halluc. (%) ID | LLM-as-a-Judge Halluc. (%) OOD |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni-3B | 0.309 ± 0.005 | 0.251 ± 0.008 | 2.92 ± 0.07 | 1.96 ± 0.08 | 3.63 ± 0.08 | 3.03 ± 0.11 | 8.91 | 19.72 |
| TalTech | 0.543 ± 0.006 | 0.505 ± 0.010 | 4.71 ± 0.05 | 4.31 ± 0.11 | 4.49 ± 0.06 | 3.85 ± 0.10 | 0.25 | 1.25 |
| NTT-HI-CS | 0.540 ± 0.006 | 0.510 ± 0.008 | 4.58 ± 0.06 | 3.91 ± 0.12 | 4.37 ± 0.06 | 3.64 ± 0.08 | 0.24 | 1.20 |
| TalTech | 0.563 ± 0.006 | 0.556 ± 0.008 | 4.80 ± 0.04 | 4.63 ± 0.08 | 4.50 ± 0.06 | 4.14 ± 0.10 | 0.08† | 0.30 |
| ASLP | 0.506 ± 0.006 | 0.501 ± 0.008 | 4.36 ± 0.07 | 4.41 ± 0.10 | 4.69† ±0.05 | 4.38† ±0.10 | 0.94 | 0.79 |

上表为原文完整 Table II 的精简子集，仅示基线与前后代表系统，原文完整 Table II 还含 ROUGE、字数、结构与简洁等，本精简表未列出。在所示子集中，重量 TalTech 的 ID C-F1 为 0.563，OOD 为 0.556，忠实 ID 为 4.80，幻觉 ID 为 0.08%，均为所示最优。轻量 TalTech ID 为 0.543，NTT-HI-CS 为 0.540，两者 ID 差距在原文所述 0.003 范围内，而 OOD 后者 0.510 反超前者 0.505。重量 ASLP 的 ID 覆盖达 4.69，超过参考，但其 ID C-F1 仅 0.506，呈现覆盖与自动指标的背离。表中十字标记表示超过对应参考笔记分数。

#### 跨集迁移与指标分歧

原文图 1 报告的跨集关系显示，C-F1 从同分布到分布外近乎完美迁移，皮尔逊相关 \(r\) 不低于 0.97，法官总分相关 \(r\) 不低于 0.93，未见对合成集的系统性过拟合，异常点分布在线两侧。高分系统双指标一致，低分系统分歧明显，原因至少有四，C-F1 不奖可读性、不罚重复、否定处理错误、参考误差会传给 C-F1 而不传给法官。左簇无关联笔记仍获可读性高分，右簇高度重复笔记简洁差但 C-F1 仍高，去除结构与简洁后同分布拟合收紧而分布外未收紧。

最突出的分歧是重量 TalTech 对比 ASLP。ASLP 详记大量阴性，如否认咳嗽与胸痛，而参考笔记少记阴性，且 C-F1 匹配器把咳嗽等抽为阳性概念，导致记阴性反而降精确率与 F1。原文归因约 57% 精确率差距与 35% F1 差距源于否定，法官不看参考而奖励有支持的阴性，故 ASLP 覆盖更高。方差上轻量前二 ID 差 0.003 落在置信区间重叠内。未胜出项如 IASP 轻量 ID C-F1 仅 0.362，幻觉 ID 达 18.75%，直接感知仅提示 ID 为 0.434，均未改变格局。参考笔记忠实 4.85 与结构最强但覆盖与简洁并非顶峰，多系统已超越参考，说明参考非完美天花板。全程无人工听测，仅法官与自动指标，法官自身有量化与服务栈偏置。

### 可用边界、复现前提与工程选型建议

参考笔记是强比较器而非完美上限。它们由 Kimi K2 从抽取事实生成，忠实达 4.85，结构近 4.89，但覆盖 4.66 与简洁 4.39 相对弱，尤其欠记阴性，超越参考不等于临床理想。合成音频未复现韵律、迟疑、可听症状等非词汇线索，而这正是端到端动机的长期目标，当前合成技术难以模拟。C-F1 集合去重、否定盲区、重复不变与参考误差传播，使其便宜可复现但不可全信，法官互补但带来成本与偏置。

未验证的部署条件较多。分布外以高质量少迟疑的呼吸科 OSCE 为主加 3 例真实，病种、口音、噪声与远场覆盖窄，均为首诊长对话，未测急诊、多轮随访与多方言。重量赛道主打的检索、工具与智能体几乎未用，原文解读为音频工具远不如文本成熟，且难在不触碰无转写规则下使用。法官温度为 0 仍对量化与服务栈敏感，量化宽容 0.1 内，vLLM 对比 Ollama 可达 0.4，绝对分值需谨慎解读。

复现须区分代码、权重与系统三件事。原文称代码将发布，其后续发布状态原文未披露。参赛微调权重与训练脚本的发布状态原文未披露，系统状态亦未在原文披露。论文提及挑战介绍页链接，该链接为第三方提及，不作为作者资源确认依据。复现涉及 Synth-DoPaCo 训练音频加参考笔记、官方 C-F1 计算代码，法官评测涉及 Gemma 4 31B IT 与每对话约 23 个 H100 GPU 秒。

工程选型上，预算至多 6B 参数时优先微调加指标对齐强化学习，基座差异小，TalTech 与 NTT-HI-CS 分差仅 0.003 即为例证，可辅以平均池化或时域压缩降算力。若需高覆盖且容忍稍长笔记，可参考重量 ASLP 详记阴性的思路，但须接受精确率代价与 C-F1 低估。求极低幻觉则参考重量 TalTech 范式。论文提及挑战介绍页链接，未给出试听相关描述，建议对照基线冗长与优胜简洁的字数差异理解现象。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道与特征维度；仅说明单次对话平均约 9 分钟，10 分钟对话约 1,200 个文本词元而音频词元约 10 倍；推理延迟与 RTF 原文未披露。
- **训练与评测数据**：训练用 Synth-DoPaCo 合成医患对话音频加参考 SOAP 笔记，训练 7,200 个约 1,087 小时，开发 400 个约 59 小时，测试 600 个约 101 小时；分布外 272 个 OSCE 呼吸科角色扮演约 55 小时加 3 个 JSALT 真实录音约 0.4 小时，参考笔记盲评未发放；部分队伍补外部临床语料与 TTS 重渲染。
- **算力与训练耗时**：训练硬件型号与数量原文未披露；赛后法官评测以 FP8 精度经 vLLM 运行 Gemma 4 31B IT，每对话约需 23 个 H100 GPU 秒。
- **核心超参数与配置**：基座多为 Qwen2.5-Omni-3B，备选 Voxtral 与 Qwen3-Omni-30B-A3B；适配含全量微调、LoRA、QLoRA、QFormer 与仅提示，4 队加 GSPO、GRPO 或 DAPO 奖励 C-F1；优化器、学习率、批大小与轮数原文未披露。
- **推理速度与部署开销**：参数预算轻量至多 6B 参数单次调用，重量至多 36B 参数实际亦单遍生成；RTF、首包延迟、吞吐与显存原文未披露；法官成本见训练硬件项。
- **开源产物与协议状态**：代码方面原文称将发布，发布状态原文未披露；参赛微调权重与训练脚本的发布状态原文未披露；论文提及挑战介绍页链接，该链接为第三方提及；系统状态原文未披露。
- **附录与补充材料要点**：原文未披露独立附录；正文已含关键补充：开发集级联参考分数、无转写规则细节、否定性归因与法官量化敏感性说明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.39970v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：无转写推理训练双约束与6B单调加36B多模型预算及执行轨迹审计规则完备，9队合规参赛可核查。

- 核心优势：600合成ID与275人演OOD双分布下重型TalTech以C-F1 0.563与0.556双领先且附95%置信区间支撑转移结论。

- 核心优势：合成到真实近线性转移C-F1相关r≥0.97并定量归因否定占精确率差距57%与F1差距35%揭示指标盲点。

- 主要短板：训练加开发加测试合计8200与报告总量8800存在字面算术出入且原文未作任何解释说明。

- 主要短板：仅有神经代理LLM评测而无人工临床MOS一致性验证，且OOD以呼吸科OSCE为主加3段实录覆盖狭窄。

- 主要短板：数据集与计分代码均无公开下载链接与许可证，仅承诺代码将发布导致基准复用受限。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
