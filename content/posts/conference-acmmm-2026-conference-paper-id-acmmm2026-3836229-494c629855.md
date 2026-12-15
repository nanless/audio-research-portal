---
title: "Efficient Chain-of-Modality Reasoning via Progressive Compression for Spoken Language Models"
date: 2026-12-15
draft: false
description: "口语数学问答需要显式文本推理，压缩推理文本并以三阶段课程训练，可在更少文本词元下提升准确率，但先文本后语音的延迟与助手文本不可压缩仍是代价。"
tags: ["课程学习", "端到端学习", "音频推理", "语音对话系统"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "压缩文本如何同时引导语音与承载推理"
paper_digest_original_title: "Efficient Chain-of-Modality Reasoning via Progressive Compression for Spoken Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836229"
paper_digest_workbench_source_sha256: "30a915df7246130b89ef6f89636d812cc5d8b984e12940b95a584baa10cb477c"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836229"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2607.19932v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频推理"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "口语数学问答需要显式文本推理，压缩推理文本并以三阶段课程训练，可在更少文本词元下提升准确率，但先文本后语音的延迟与助手文本不可压缩仍是代价。"
paper_digest_reader_sections: [{"heading":"口语数学问答为何难倒语音语言模型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从语音转写到压缩推理的生成链变化","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"句子级删除与词元级保留如何构造压缩数据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段课程如何从完整推理过渡到压缩推理","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"数学推理与无推理问答的准确率与词元代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"压缩比例与训练课程为何决定推理成败","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"先文本后语音的延迟边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University, Shanghai Innovation Institute, Shanghai, China"],"name":"Pengchao Feng"},{"affiliations":["Token Foundry, Alibaba Group, Shanghai, China"],"name":"Chao-Hong Tan"},{"affiliations":["Token Foundry, Alibaba Group, Hangzhou, China"],"name":"Qian Chen"},{"affiliations":["Token Foundry, Alibaba Group, Sunnyvale, CA, USA"],"name":"Wen Wang"},{"affiliations":["Token Foundry, Alibaba Group, Hangzhou, China"],"name":"Xiangang Li"},{"affiliations":["Shanghai Jiao Tong University, Shanghai Innovation Institute, Shanghai, China"],"name":"Xie Chen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"23a43da5bd83d611e35ec21461214dc75a43436dd669327a06f76fdfb1c14c17","url":"/audio-research-portal/client/papers/2026-12-15/conference-494c629855d13dd22de80fd4/citation.bib"},"citation.json":{"sha256":"79bbbc092192c0b8497f781400b82570553e3f822e32f28dd70de7f83a74449b","url":"/audio-research-portal/client/papers/2026-12-15/conference-494c629855d13dd22de80fd4/citation.json"},"citation.ris":{"sha256":"bd56d3adb20eae3f6696631e6b8a64f608bf40c4cee6b88f1420a124be68fc8c","url":"/audio-research-portal/client/papers/2026-12-15/conference-494c629855d13dd22de80fd4/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"60f24cfa19ce122ea1d19ef5ca1a37782443c0f6cc1c5ac5aae99b131df8dd4f","url":"/audio-research-portal/client/papers/2026-12-15/conference-494c629855d13dd22de80fd4/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836229"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836229"
paper_digest_conference_doi: "10.1145/3767308.3836229"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836229"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2607.19932v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a42a31421170001c102b39ed1332742416fbf57496c1f86b941f774a9a20fa02"
paper_digest_api_reader_plan_sha256: "80df29266b821a300ca60793a5a9f6a22ebc7c8a339334815ad2c964ca0f7ed3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0ca6a394b7b04397b27b96e89f062b70f15cfbb471d9c443e7bbbbda98208cca"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5bfea985cda8709629fd59fa6574d6f634050f94611257cfee5b60013043acc2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9be4c9019b0c28b8c0232e4781edbfe46ec5dea6124831c41bae6094fb507335"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c08fcb33e3a8bdc3284dd47c131fd4aa1984ffce0aa884b853e108370107ddef"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"}]
paper_digest_primary_method: "课程学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 压缩文本如何同时引导语音与承载推理

> 英文题目：*Efficient Chain-of-Modality Reasoning via Progressive Compression for Spoken Language Models*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836229`
> DOI：`10.1145/3767308.3836229`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836229) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2607.19932v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.8/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Pengchao Feng：Shanghai Jiao Tong University, Shanghai Innovation Institute, Shanghai, China
- Chao-Hong Tan：Token Foundry, Alibaba Group, Shanghai, China
- Qian Chen：Token Foundry, Alibaba Group, Hangzhou, China
- Wen Wang：Token Foundry, Alibaba Group, Sunnyvale, CA, USA
- Xiangang Li：Token Foundry, Alibaba Group, Hangzhou, China
- Xie Chen：Shanghai Jiao Tong University, Shanghai Innovation Institute, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 口语语言模型以语音为输入并以语音为回答，需同时完成语音理解与多步推理，而纯口头化的数学表达如 x plus five y equals zero 比符号文本更难解析。并行生成与交错生成若在语音通道插入长推理文本，需要大量填充并推迟首个有用语音词元，还可能出现语音早于对应文本的不对齐。链式模态（Chain-of-Modality，CoM）按用户文本、助手文本、助手语音顺序生成，虽更适合插入推理，但推理越强文本越长，直接增加推理成本。

**核心思路与方法架构：** 与完整链式模态推理基线相比，实质增量是删除中间用户文本并对推理文本做重要性保留的压缩，同时保留助手文本不压缩，再用由易到难的三阶段课程逐步过渡。其中用户中间文本做句子级压缩而推理文本按词元级重要性压缩，使压缩文本同时承担语音引导与推理表征。语音经 Whisper-Small 编码进入 Qwen2.5-1.5B 骨干，先只生成压缩推理词元序列，再生成助手文本，最后经 CosyVoice 3 解码器与组建模生成语音，其中语音编码器与编解码器解码器冻结而编码器适配器、语言模型与语音词元投影层参与训练，推理为离线顺序生成并在单张 A800 的流式模式下测首包语音时延。

**关键实验与核心代价：** 在 AddSub、SingleEq、MultiArith 与 SVAMP 的口语数学评测上，ECoM Reasoning 平均准确率（Accuracy，越高越好 ↑）为 60.66%，高于无显式推理标准 CoM 的 39.58%，原文概括为提升 21%。同口径下该准确率也高于完整推理 CoM Reasoning 的 57.74%，原文概括为提升 3%。在文本预算上，ECoM Reasoning 平均生成文本词元数为 30.21，低于 CoM Reasoning 的 96.56，压缩设置为推理文本保留 40%。词元效率（Acc/#Tok，越高越好 ↑）为 2.05，高于 CoM Reasoning 的 0.61。流式下首个语音词元时延从 4.90 s 降为 1.60 s。语音自然度代理指标 UTMOS（越高越好 ↑）从 4.22 变为 4.14，词错率 WER（Word Error Rate，越低越好 ↓，此处为助手文本与合成语音之间的一致性）从 11.33% 变为 10.38%，论文未提供人工主观 MOS 听测。

**适用边界与深读导览：** 结论成立于英语中等难度口语数学问答与 1.5B 规模链式模态架构，不覆盖更大骨干、多语种及并行低时延交互，作者已明确助手文本对压缩高度敏感而列为开放问题，项目页提供带音频的压缩案例可对照试听压缩前后推理保留情况。下文值得核查的是压缩率与课程顺序如何共同决定推理信息保留，以及文本预算下降时精度为何先升后降的权衡机制。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/QwenAudio/FunResearch> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 口语数学问答为何难倒语音语言模型

#### 语音交互与推理差距

语音语言模型把语音同时作为输入与输出，支持更自然的轮流发言与韵律回应。原文指出，端到端语音建模已明显改善语音理解与生成的质量，使语音模型可能成为未来智能体的重要接口。但交互流畅并不等于推理可靠，在需要精确多步推导的口语数学问答中，语音模型的表现仍弱于基于文本的大语言模型，后续工作围绕这一差距展开。

差距的重要来源是数学表达形态不同。语音模型必须在完全口语化的数学表达上推理，例如把符号式读成文字描述，这比直接阅读符号文本更难解析。口语缺少括号与上下标等视觉结构，长链更容易累积误差。原文选择 AddSub 与 SingleEq 与 MultiArith 与 SVAMP 共 4 个数据集作为主要评测，认为其难度适中且能自然地用语音表达，适合检验中等规模模型的理解与推理能力。

#### 结构约束与紧凑载体思路

三类语音生成结构对推理文本的容纳能力不同。并行生成让文本与语音并行输出，交织生成把两类词元交错在同一输出流中。若在回答前插入较长推理，这两类结构需要在语音通道做大量填充，会增加计算量并推迟第一个有用语音词元，还可能出现语音超前于对应文本，造成错位与不稳定。模态链结构先生成文本再以文本为条件生成语音，天然适合插入结构化推理。标准模态链可记为用户语音 \(X_{s}\) 到用户文本 \(X_{t}\) 再到助手文本 \(Y_{t}\) 最后到助手语音 \(Y_{s}\)，其中 \(X_{s}\) 始终是用户提问时刻说出，\(Y_{s}\) 始终是助手回答时刻说出。

矛盾在于文本已经是语音生成的中间模态，推理越强往往需要越长文本，直接增加文本就等于增加推理开销。原文提出的核心问题是，文本能否同时承担两项功能，既引导语音生成又承载解题所需的关键推理，从而用更少词元实现更强推理。高效模态链推理把文本看作紧凑推理载体，只保留解题与生成所需的关键信息，以提高文本的功能密度。后续评测围绕准确率与词元预算的权衡展开，并把首个语音词元延迟作为实时性代价一并考察。

紧凑载体的训练思路是先学完整推理再学压缩表达。原文提出渐进压缩课程，先建立基本语音理解与生成能力，再引入完整推理监督，最后过渡到压缩推理表示，使模型在保留关键推理信息的同时减少文本词元开销。摘要给出总体权衡，高效链在仅用 40% 文本词元的条件下，平均准确率高于无显式推理的标准链与带完整推理痕迹的推理链，说明更强的口语推理不必依赖更大的推理预算，而是可以通过提高文本功能密度实现。

数据构造上区分两种压缩。用户文本采用整句级压缩并从训练序列中移除，推理文本采用词元级压缩并按重要性分数保留关键词元，重要性由外部压缩模型估计。最终生成顺序变为系统提示与用户语音之后直接生成压缩推理，再生成助手文本与助手语音，使压缩文本同时承担语音引导与推理承载。此处训练目标是学会保留关键信息，推理方向仍是先文本后语音。

### 从语音转写到压缩推理的生成链变化

方法从后验 \(P(Y_{s}|X_{s},S)\) 出发，其中 \(S\) 为系统提示，\(X_{s}\) 为用户语音输入，\(Y_{s}\) 为助手语音回应。为引入结构化推理，原文加入中间文字变量 \(X_{t}\) 与 \(Y_{t}\)，分别表示用户语音的文字转写与语音生成前的助手文字回应。精确边缘化不可行时，模型采用维特比近似，依次取概率最大的转写与回应，再以它们为条件生成语音。

为了看清标准与压缩两种文本链的差异，下面对照同一道梨子题的输入输出，请先观察左右两侧中间文本块的长度与内容密度差异。

[![原论文 Figure 1：Overview of (a) the standard CoM framework and (b) the ECoM Reasoning framework, both built upon…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/122bfd2db626/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/122bfd2db626/figure-1.png)

*论文图 1：标准与高效模态链对照，同一梨子题下完整转写与压缩推理的文本密度差异（原论文 Figure 1）。*

左侧标准结构保留完整语音转写与完整文字回答，右侧高效结构把中间文字换成压缩推理。同一用户语音都是杰森摘 46 个梨等 3 人摘梨求总数，右侧中间块只保留 Jason 46 47 93 Mike 93 12 105 等关键数字与中间和，仍能支撑得出 105 的文字回答与语音回答。中间由渐进压缩连接两侧，说明训练方向是从完整形式走向压缩形式。

带读者按原文算一步，右侧压缩串的含义是先算 46 加 47 等于 93，再算 93 加 12 等于 105。这里 \(X_{t}\) 为用户文本变量，\(R_{t}\) 为完整推理变量，\(\tilde{R}_{t}\) 为压缩推理变量，\(Y_{t}\) 为助手文本变量。压缩串丢掉梨子与树等修饰词，只保留参与运算的操作数与中间结果，其输出直接作为 \(Y_{t}\) 与 \(Y_{s}\) 的条件。标准推理链为 \([S][X_{s}]\to[X_{t}][R_{t}][Y_{t}][Y_{s}]\)，高效链为 \([S][X_{s}]\to[\tilde{R}_{t}][Y_{t}][Y_{s}]\)，训练与推理均为前向生成，不存在反向采样。

### 句子级删除与词元级保留如何构造压缩数据

压缩数据构造分两路处理。用户文本 \(X_{t}\) 采用激进的句子级压缩，训练序列中直接删去整段用户文本及其两侧特殊符号。原文的经验依据是，经过渐进训练后，即使输出序列完全去掉 \(X_{t}\)，模型仍能保持较强的语音理解能力，因此可以省掉这部分文本开销。数学推理数据按此方式生成压缩监督，而通用对话数据仍以原始形态用于口语对话训练。

推理文本 \(R_{t}\) 采用保守的词元级压缩。先用 LLMLingua-2 对每个推理词元计算重要性分，再按预设保留比例留下最重要的部分，删除其余词元，得到更短的 \(\tilde{R}_{t}\)。原文强调完全删去 \(R_{t}\) 带来的性能下降远大于保留完整推理，因此需要选择性保留以兼顾推理效果与效率。这一取舍与用户文本不同，推理链是解题信号的主要载体，不宜整段删除。

重要性分的直觉是条件概率越高越值得保留。记输入序列为 \(x_{\le n}=(x_{1},\cdots,x_{n})\)，打分器参数为 \(\theta_{MB}\)，第 \(i\) 个词元的重要性为它在全序列条件下的预测概率。打分器作为词元级分类器训练，监督来自词元重要性标注，原文沿用 TokenSkip 的做法选用该打分器，理由是不必改动底层大语言模型结构且能达到较高的推理步骤缩减率。分数的去向只是排序与截断，不直接作为损失权重，这是检索打分与融合生成的分工差异，打分只做筛选，生成仍需完整载体。

苹果题直观展示了压缩去向。完整推理包含设问复述与加法解释，压缩后只保留表示数量与加法动作的实质词，仍能驱动助手文本生成正确计数结果。适度压缩有效的解释是冗长推理含有冗余，过长序列更容易分心与累积错误，简洁推理提供更干净的预测信号。但压缩过度会丢掉算术结构，20% 保留的例子把 41 减 33 算成 74 并得出 76 的错误答案。助手文本 \(Y_{t}\) 则不压缩，因为它与下游语音生成紧密耦合，压缩后语音准确率会明显下降，寻找无损压缩仍是开放问题。

### 三阶段课程如何从完整推理过渡到压缩推理

直接训练压缩推理很困难，因为模型要同时学会语音交互与压缩文本推理，压缩文本还要同时支撑语音生成与承载推理。原文采用由易到难的课程，第一阶段为标准模态链，只用无显式推理的对话与问答数据建立基本听说能力，第二阶段加入完整推理监督学会全量推导，第三阶段再把中间文本换成压缩表示。

下面展示三个训练阶段与推理阶段的模块连接与冻结标记，请注意每阶段顶部输出块的颜色变化与底部输入是否保持语音耦合。

[![原论文 Figure 2：Overview of the proposed progressive training pipeline for ECoM Reasoning.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/122bfd2db626/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/122bfd2db626/figure-2.png)

*论文图 2：三阶段渐进训练与推理执行路径，冻结与训练模块及文本语音输出分流（原论文 Figure 2）。*

第一阶段顶部输出为用户文本与助手文本语音 3 段，第二阶段加入浅色推理文本段，第三阶段则变为深黄色压缩推理文本段。底部始终是用户语音 \(X_{s}\) 经音频编码器进入大语言模型，系统提示 \(S\) 经分词器进入同一模型。蓝色大语言模型块带火焰表示训练，音频编码器与推理侧编解码器带雪花表示冻结。最右侧推理时主干输出压缩推理加文本加语音词元，文本经分词器输出文字，语音词元经编解码器输出语音。

参数冻结边界是原文披露的重点。语言模型初始化为 Qwen2.5-1.5B 且全程可训练，语音编码器为 Whisper-Small 且全程冻结但其适配器三阶段均训练，语音词元投影层全程训练而编解码器冻结。目标为统一的下一词元交叉熵，同时生成文本与语音词元。语音解码采用分组建模，分组大小为 3，即一个投影对应三个码元，可缩短语音序列。无推理的高效结构形式为 \([S][X_{s}]\to[X_{t}][Y_{t}][Y_{s}]\Rightarrow[Y_{t}][Y_{s}]\)，同样先学完整再学压缩。

### 数学推理与无推理问答的准确率与词元代价

评测分为推理与非推理两类。推理侧为 AddSub 与 SingleEq 与 MultiArith 与 SVAMP，难度适中且可用语音自然表达，沿用与 STITCH 相同的完整评测集。非推理侧取 UltraEval-Audio 中的 Llama Questions 知识问答。所有实验在 URO-Bench 与 UltraEval-Audio 框架下进行，语音答案先经 Whisper-large-v3 转写再用 GPT-mini 判定正确性。

#### 解码与训练配置的公平性依据

主指标有三项，准确率越高越好记为 Acc ↑，平均生成文本词元越少越好记为 #Tok ↓，词元效率为两者相除记为 Acc/#Tok ↑。词元统计只看文本不看语音，因为研究问题是省下的文本预算能否用于推理，统计前用四分位距系数为 10 去除极端离群。平均准确率是四个数据集各自准确率的宏观平均，不是把所有样本混合后按样本合并，效率指标是平均准确率除以平均词元数，也不是逐样本相除再平均。

下表为统一评测配置，是判断跨模型对比是否公平的前提，请注意测试切分与解码惩罚在各实验中保持一致。

| Setting | Value |
| --- | --- |
| Test Split | test |
| Dataset Version | speech-to-speech |
| Random Seed | 888 |
| Text Repetition Penalty | 1.0 |
| Audio Repetition Penalty | 1.2 |
| Max New Tokens | 9000 |
| Sampling | Disabled |
| Output Text Only | False |
| Speech Sample Rate | 24000 |
| Online Inference | Disabled |
| Audio Prompt | default_tone |

该表说明测试切分为 test，数据版本为 speech-to-speech，随机种子为 888，文本重复惩罚为 1.0 而音频重复惩罚为 1.2，最大新词元为 9000，采样关闭且非仅输出文本，语音采样率 1 栏记为 24000，原文未标注单位，在线推理关闭且音频提示固定为 default_tone。对象相等时的动作是统一模板与统一解码，任何模型都不单独调参。

下表为训练配置补充，与评测表共同构成复现规格，请注意冻结范围与分组大小等影响开销的字段。

| Setting | Value |
| --- | --- |
| Hardware | 4 × NVIDIA A800 GPUs |
| LLM Backbone | Qwen2.5-1.5B |
| LLM Hidden Size | 1536 |
| Speech Encoder | Whisper-Small |
| Audio Code Type | CosyVoice 3 |
| Group Size | 3 |
| Epochs | 2 |
| Learning Rate | 1 × 10−5 |
| Encoder Freeze | Yes |

该表锁定硬件为 4 张 NVIDIA A800，语言模型主干为 Qwen2.5-1.5B 而隐层为 1536，语音编码器为 Whisper-Small 而隐层为 768，音频码型为 CosyVoice 3 且分组大小为 3，训练轮数为 2，学习率为 1×10−5，编码器冻结为 Yes。原文还说明编码器适配器与语音投影层参与训练而编解码器冻结，三阶段均保持语音输入与语音输出耦合。

#### 无推理问答与语音质量的代价

原文文字报告的数学平均结果是，标准模态链平均准确率仅为 39.58%，完整推理链为 57.74% 且平均文本词元为 96.56，压缩至 40% 的高效链为 60.66% 且平均文本词元为 30.21，效率达 2.05，对比完整推理的 0.61 与级联系统的 0.62 与标准链的 0.22。推理时强行截断完整推理至 20 或 30 词元预算会严重损害多步题，流式首语音词元延迟从 4.90 s 降至 1.60 s。

下表为无推理语音问答结果，用于检验压缩中间文本在知识问答上的保留程度，请注意准确率与效率方向相反。

| Model w/o reasoning | Acc ↑ | LlamaQ #Tok ↓ | Acc/#Tok ↑ |
| --- | --- | --- | --- |
| standard CoM | 56.00 | 153.21 | 0.37 |
| ECoM (direct) | 49.66 | 84.95 | 0.58 |
| ECoM (progressive) | 52.66 | 80.68 | 0.65 |

该表显示标准模态链准确率为 56.00% 且词元为 153.21，效率为 0.37，直接训练的高效结构为 49.66% 与 84.95，效率为 0.58，渐进训练的高效结构为 52.66% 与 80.68，效率为 0.65。结论是压缩文本能保留大部分有用引导并显著降低文本代价，但准确率仍略低于保留完整用户文本的标准结构，未出现全面胜出。

下表为四个数学集上的语音合成质量，区分神经代理分数与可懂度，缺少人工听测是重要前提。

| Method | Average WER% ↓ | UTMOS↑ |
| --- | --- | --- |
| Cascade | 12.60 | 4.20 |
| CoM | 14.61 | 4.36 |
| CoM Reasoning | 11.33 | 4.22 |
| ECoM Reasoning | 10.38 | 4.14 |

该表保留平均词错误率与 UTMOS 两列，方向为 WER% ↓ 与 UTMOS ↑。级联平均为 12.60% 与 4.20，标准链为 14.61% 与 4.36，完整推理链为 11.33% 与 4.22，高效链为 10.38% 与 4.14。高效链可懂度最优而自然度略降，但 4.14 仍接近原文提及的人声参考 4.09，说明压缩推理对语音生成质量影响有限，评价依赖 UTMOS 神经代理而非人工平均意见分。

### 压缩比例与训练课程为何决定推理成败

压缩比例消融把推理文本保留为 100% 与 80% 与 60% 与 40% 与 20% 与 0%。原文报告 40% 综合最优，准确率最高且效率较高，0% 虽然效率最高但准确率大幅下降，说明 Acc/#Tok 越高不一定推理越好。适度压缩去掉冗余而保留算术骨架，压缩不足保留多余开销，压缩过度则丢掉关键信息。

下面两个子图分别检验渐进训练的表征机制与助手文本的可压缩性，请对照图例颜色与横轴变量理解趋势与例外。

[![原论文 Figure 3：Case studies on progressive training and assistanttext compression.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/122bfd2db626/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/122bfd2db626/figure-3.png)

*论文图 3：渐进训练隐状态相似度与助手文本压缩后准确率变化的两个子图（原论文 Figure 3）。*

子图 (a) 横轴为层索引 0 为嵌入，纵轴为与标准链的隐状态余弦相似度，蓝色为渐进高效对比标准链，棕色为直接高效对比标准链。两条曲线都在第 3 层附近出现下探，在第 27 层附近达到峰值后于第 28 层回落，蓝色在全部 29 层始终高于棕色且 95% 置信区间不重叠，平均增益为 0.058，说明先学完整链再压缩能保留更多原文信息。子图 (b) 横轴为助手文本保留比例，纵轴为准确率，蓝色圆点为压缩训练模型的文本准确率，棕色方块为语音准确率，黑色虚线为仅推理时压缩。保留比例下降时三者总体下降，激进压缩段恶化尤其严重，证明助手文本不是冗余副产物。

训练课程消融保持初始学习率与总步数批量不变。单阶段直接学压缩最差，两阶段由标准链直接跳压缩仍适应不足，逆序三阶段先压缩推理再删用户文本不如默认顺序，四阶段分两步压缩未带来进一步提升且可能过拟合。架构对比用同数据同主干预训练，标准链在 Llama Questions 上达 56.00%，交织为 45.67%，并行为 38.33%，级联为 60.33%，且长推理段更适合模态链的顺序插入。

另一处反常是压缩示例中 100% 与 80% 与 60% 与 40% 均答对 10，20% 给出 76 的错误答案，0% 直接给答案反而偶然答对。这表明逐点压缩比例与最终对错并非单调关系，关键在于是否保留 41 减 33 等于 8 与加 2 等于 10 的算术链，未胜出项与失效案例必须与最优项一并报告。

### 先文本后语音的延迟边界与复现前提

#### 延迟与规模语种边界

首要边界是必须先生成文本再生成语音。与并行或交织结构相比，首个语音词元延迟更高，原文认为这在口语数学问答或辅导等准确率优先任务中可以接受，但未验证强实时打断与全双工场景，部署时需要按延迟预算重新选型。流式评测显示压缩推理把首词元延迟从 4.90 秒降至 1.60 秒，方向上有改善，但仍属于先文本后语音的生成顺序。该延迟在单卡流式推理下测得，与 4 卡训练硬件口径不同，不可直接换算为训练耗时。

其次是规模与语种边界。实验仅在 1.5B 主干上完成，更大主干的可扩展性尚未验证，仅评测英语，跨语种与多语种仍待未来工作。语音质量侧缺少人工听测，数学正确性依赖转写加模型判定，噪声与口音等条件下表现也未覆盖。附录给出了训练与评测配置等补充材料，可用于核对冻结范围与解码设置，但不能替代更大规模与更多语种的结论。

压缩边界也有明确例外。原文发现助手文本对压缩高度敏感，压缩后语音准确率明显下降，因此用户文本与推理文本可以压缩而助手文本仍保持完整，寻找无损压缩仍是开放问题。同时推理文本完全删除时词元效率虽高但回答准确率大幅下降，四阶段相比三阶段也未带来进一步提升，反而可能增加过拟合风险，因此不宜自行加大压缩或阶段数。

#### 复现口径与听测建议

复现需要区分三件事，代码是否开源与权重是否提供下载与系统是否可直接运行。项目页链接当前可以访问，但按来源归属属于第三方提及，尚不足以认定为作者已公开全部实现。训练需重建 12.7K 小时对话合成与 206216 条数学合成，保留三阶段课程与 40% 压缩比例，并保持编码器冻结与分组大小为 3 等设置，否则难以复现准确率与词元数。数学合成对应 1.5K 小时合成语音，对话过滤保留单轮且总长度不超过 4K 词元，改变任一条件都可能同时改变准确率与词元数。此处训练目标是让压缩文本同时支撑语音生成与推理，推理方向仍是先文本后语音，不可倒置。

若对照演示试听，建议以同一题目对比标准链与完整推理链与高效链的文字中间态与语音答案，重点听数字与中间求和是否完整，不凭印象补充听感。项目页载有代表性压缩案例与音频标注案例，可用于核对 40% 保留是否保留关键算术结构，任何超出原文表格与像素的结论都不应作为复现依据。未展示的表行与参数不宜猜补，比较时应在同一划分与同一指标下写明双方模型名与数值，避免把平均趋势直接当作逐组结论。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 80-bin 梅尔谱，语音编码为 CosyVoice 3 码元并启用分组解码，分组大小为 3，评测语音采样率一栏记为 24000，原文未标注单位，最大生成长度为 9000 个词元。
- **训练与评测数据**：通用对话取 MagpiePro 与 InfGen 单轮样本并用 CosyVoice3 合成，过滤后为 12.7K 小时语音，数学推理取 GSM8K 与 NuminaMath 与 MathQA 中含问题求解答案的样本共 206,216 个并用 GPT-4o-mini-TTS 合成，对应 1.5K 小时语音，评测为 AddSub 与 SingleEq 与 MultiArith 与 SVAMP 及 Llama Questions。
- **算力与训练耗时**：训练使用 4 张 NVIDIA A800，以 torchrun 做数据并行，FP16 混合精度全参数训练，每轮约 63,900 步共训练 2 轮，流式首语音词元延迟对比在单张 A800 上测得。
- **核心超参数与配置**：每卡批量为 2，有效批量为 8，学习率为 1×10−5，热身 3000 步并按余弦衰减至最多 300000 步，每 6390 步验证一次且验证切分为 0.01，语言模型为 Qwen2.5-1.5B，语音编码器为 Whisper-Small 且训练时冻结。
- **推理速度与部署开销**：原文报告流式下完整推理的平均首语音词元延迟为 4.90 s，压缩推理降至 1.60 s，文本重复惩罚为 1.0，音频重复惩罚为 1.2，采样关闭且仅输出文本关闭，文本词元平均数经四分位距系数为 10 去除极端离群后统计。
- **开源产物与协议状态**：所给材料提及项目页并在资源清单中标为第三方可用，未确认为作者官方开源，权重下载与系统可直接运行状态在原文中未披露，复现仍需按附录重建合成与训练流程。
- **附录与补充材料要点**：所给材料可见附录给出训练与评测配置表，说明三阶段均保持语音输入与语音输出耦合，另有压缩案例与音频标注案例放在项目页，补充多种高效推理对照与语音质量评测，并声明人工智能工具仅用于语言润色。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：ECoM 平均准确率 60.66% 超越完整推理 CoM Reasoning 的 57.74% 与标准 CoM 的 39.58%，以更少文本词元实现精度提升。

- 核心优势：平均生成文本词元从 96.56 降至 30.21，词元效率从 0.61 提升至 2.05，流式首包语音时延从 4.90s 降至 1.60s。

- 核心优势：压缩率与训练策略直接消融显示 40% 保留精度最优且默认三阶段最高，推理时预算截断对照退化严重，支撑因果解释。

- 主要短板：语音自然度代理指标 UTMOS 从 4.22 微降至 4.14 且无真人 MOS 盲测，仅凭代理指标断言影响有限证据不足。

- 主要短板：非推理 Llama Questions 精度 52.66% 低于标准 CoM 的 56.00%，关键子集落后故不能宣称全面领先无短板。

- 主要短板：结论仅限英语中等难度口语数学与 1.5B 链式模态架构，更大骨干可扩展性与多语种泛化均未验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
