---
title: "HEAR Who Said What: Unlocking Speaker-Attributed Reasoning via Counterfactual Voice Grounding"
date: 2026-12-01
draft: false
description: "针对语音语言模型依赖语义先验猜测谁说了什么而忽略音色的问题，本文以 HEAR 分层基准诊断辨别、归属与推理能力并以 CASH 反事实难负例训练出先转录后推理的 A2R 模型，在零样本迁移上相对基座提升十余至三十余个百分点，代价是外显转录带来延迟且仍未追平闭源最优。"
tags: ["基准测试", "可验证奖励强化学习", "语音大模型", "音频推理"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听声辨人：多人对话中说话人归属推理的分层诊断与反事实训练"
paper_digest_original_title: "HEAR Who Said What: Unlocking Speaker-Attributed Reasoning via Counterfactual Voice Grounding"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2503"
paper_digest_workbench_source_sha256: "780201c32ac32643c4dd48545518ed6148e652b6fa1f7a25a803482ed8db1ee1"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2503/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2503.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对语音语言模型依赖语义先验猜测谁说了什么而忽略音色的问题，本文以 HEAR 分层基准诊断辨别、归属与推理能力并以 CASH 反事实难负例训练出先转录后推理的 A2R 模型，在零样本迁移上相对基座提升十余至三十余个百分点，代价是外显转录带来延迟且仍未追平闭源最优。"
paper_digest_reader_sections: [{"heading":"谁说了什么：多人对话中感知、归属与推理的三层诊断","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"反事实语音克隆与转录优先：迫使模型听声辨人的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"奖励构成与分组相对策略优化的训练与冻结边界","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果、重叠退化与零样本迁移：增益在何种条件下成立","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"难负例、奖励塑形与训练方式的消融：增益来自何处","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、延迟代价与复现核对：何时选用转录优先策略","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["IPAI, Seoul National University (SNU)"],"name":"Dongwook Lee"},{"affiliations":["Department of ECE, SNU"],"name":"Sangkwon Park"},{"affiliations":["Department of EE, Yonsei University"],"name":"Eunwoo Song"},{"affiliations":["Department of ECE, SNU"],"name":"Che Hyun Lee"},{"affiliations":["IPAI, Seoul National University (SNU)"],"name":"Youngho Cho"},{"affiliations":["IPAI, Seoul National University (SNU)"],"name":"Junho Kim"},{"affiliations":["Department of CSE, SNU"],"name":"June Young Yi"},{"affiliations":["Department of AI, University of Seoul"],"name":"Heeseung Kim"},{"affiliations":["IPAI, Seoul National University (SNU)","Department of ECE, SNU","AIIS, ASRI, INMC, and ISRC, SNU"],"name":"Sungroh Yoon"}]
paper_digest_abstract_sha256: "d5ab1c9b1970e24b5acc5f6e039a903c8b6406f90e7ccd8bfb4458ea46a5feb5"
paper_digest_sidecars: {"citation.bib":{"sha256":"a64f896f1097f1974b18cdce1bac61ef55dd8665cb986a2b6d15771dee2d6ebc","url":"/audio-research-portal/client/papers/2026-12-01/conference-de257a65a8ea6043e86f771a/citation.bib"},"citation.json":{"sha256":"757e936349138e0a81d5fb3318d91d23ced2dc3e0df36950664f03b6fc84d7ad","url":"/audio-research-portal/client/papers/2026-12-01/conference-de257a65a8ea6043e86f771a/citation.json"},"citation.ris":{"sha256":"9e5b20c820c883fdd688813681cd9a3ac60ad22737d72a658b1d7cbcbb4e6908","url":"/audio-research-portal/client/papers/2026-12-01/conference-de257a65a8ea6043e86f771a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d3f2328dc9962e1afb109fff7cfea27bd7abc7da24e69a548c1c2552b68d2cde","url":"/audio-research-portal/client/papers/2026-12-01/conference-de257a65a8ea6043e86f771a/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2503"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2503"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2503"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2503/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2503.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0a8b16e78502efe6a587f2376d7c62c99c097946f09d5bc27cb1a7d3ed7b0cc1"
paper_digest_api_reader_plan_sha256: "c8e2dfb9916c2c11026c31d04b8b5f74cdc0c8d8a48bef135e24ea807940dbae"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "eb06908c0480a2094fe267429ba9236eab67068ff21e0d243e8b0c604f0f01cf"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4c87a7c5658b72d59a8f917f00e1724d8d92363655c125978bcf86bb5a1a1b5d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2ea50256b81fbf5ff3fa35bb875897bdda29a80964b750fddd13c95a3d0dc770"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "85dbf6b6b2389e971af0d2d38d0d163f4faa03064a6f0a7714e66d3c742cc12e"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"model_family","id":"model_family.speech","label":"语音大模型"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "75ea980d481b06b057f5e18a86d63d2de69c3dbf78d3eaf81ba3e33c83463a0b"
paper_digest_publication_view_derivation_sha256: "002edd419596c6a1638411d7049dcfb2800a3658611f70ee8d89280f5d794b49"
paper_digest_publication_view_article_sha256: "7aa4d72091f6ee22fef17c54fc968491d6e152528d4fe29b8b64277328a92b15"
---

# 📄 听声辨人：多人对话中说话人归属推理的分层诊断与反事实训练

> 英文题目：*HEAR Who Said What: Unlocking Speaker-Attributed Reasoning via Counterfactual Voice Grounding*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2503`
> DOI：`10.18653/v1/2026.emnlp-main.2503`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2503/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2503.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 8.2/10 | 技术严谨 6.2/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Dongwook Lee：IPAI, Seoul National University (SNU)
- Sangkwon Park：Department of ECE, SNU
- Eunwoo Song：Department of EE, Yonsei University
- Che Hyun Lee：Department of ECE, SNU
- Youngho Cho：IPAI, Seoul National University (SNU)
- Junho Kim：IPAI, Seoul National University (SNU)
- June Young Yi：Department of CSE, SNU
- Heeseung Kim：Department of AI, University of Seoul
- Sungroh Yoon：IPAI, Seoul National University (SNU)；Department of ECE, SNU；AIIS, ASRI, INMC, and ISRC, SNU

## 📌 核心摘要

**问题与瓶颈：** 多说话人场景要求模型先分辨不同嗓音，再把每段文本绑定到正确说话人，最后基于归属关系做计数、排序与时序推理。现有语音语言模型多经由下游任务间接考察归属，无法定位失败发生在辨别、绑定还是推理环节。论文指出这类模型过度依赖语义先验，遇到语义合理但说话人不同的情形仍按文本猜测，忽略决定谁说了什么的声学嗓音线索。重叠语音进一步造成声学混合，使区分与定位更加困难，而已有评测把计数与匹配混为少数子项，缺乏从感知到认知的分层诊断。

**核心思路与方法架构：** 与最接近基线 Qwen3-Omni-30B-A3B-Instruct 相比，实质增量在于反事实语音克隆数据与转录优先的强化学习，保留基座本身的推理能力。单条样本取一段平均约 92.7 秒的多人音频，模型先在 `<reasoning>` 起始处生成 `<transcript>` 形式的说话人标签转录，按首次出现顺序记为 Speaker 1、Speaker 2 等，再基于该转录展开推理并在 `<answer>` 中输出 JSON 答案，整体属于使用完整片段的离线推理。训练数据 CASH 通过 VoxCPM2 把目标语句换成另一说话人音色重说，保持文本与时序不变，形成答案随嗓音翻转的难负例。优化采用分组相对策略优化 GRPO，奖励由转录奖励、答案正确奖励与格式奖励组成，转录奖励又分解为基于 cpWER 的归属奖励、说话人数奖励与基于最长公共子序列的长度归一化顺序奖励。训练仅更新语言模型侧 LoRA 适配器，冻结音频编码器与模态对齐器，从而把离散说话人标签确立为推理锚点。

**关键实验与核心代价：** 在 HEAR 基准上，A2R 平均准确率 67.1%，高于基线 Qwen3-Omni-30B-A3B-Instruct 的 35.4%，低于 Gemini-3.1-Pro-preview 的 88.8%。推理维度的配对准确率更能暴露语音盲区，A2R 配对平均为 60.5%，高于基线的 24.1%，而 Gemini-3.1-Pro-preview 配对平均为 75.8%。在未见过的归属关键任务上，A2R 在 What Do You Like、GAOKAO 与 Find the Spy 上的准确率分别为 97.7%、88.2% 与 48.2%，分别高于基线的 61.3%、65.6% 与 29.2%。消融显示去掉说话人级难负例后，单种子推理配对准确率从 60.0% 降至 43.0%，同答率上升，说明难负例迫使模型依赖声学。代价是显式生成转录带来延迟，论文承认这限制实时应用，且监督微调对照在 HEAR 与 VoiceBench 上均更弱。评测未使用 MOS 或 UTMOS 等听感代理指标，依赖人工核验自然度与答案翻转有效性。

**适用边界与深读导览：** 结论成立前提是 30 秒至 150 秒、2 至 12 人的会议、日常对话与网络视频类多方音频，且训练语音主要为合成克隆语音。人类录音验证仅覆盖 100 组对话与 5 名录制者，重叠语音下所有模型仍明显下降，双人对话能力基本保持但存在轻微损失。合成波形受门控限制，公开复现依赖非波形标注与评测协议。欲深究奖励公式与最长公共子序列实现可查阅方法概述和架构，消融与提示词对比可查阅实验结果，训练超参与数据筛选可查阅细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 谁说了什么：多人对话中感知、归属与推理的三层诊断

多说话人场景是语音语言模型走向实际部署必须跨越的门槛。判断某句话由哪位说话人说出，即说话人归属，是理解会议、日常对话与纪录片等长音频的前提。以往评测多把归属藏在下游问答中一并打分，无法定位失败发生在区分音色、绑定内容还是利用归属进行推理。本文解读的 HEAR 基准为此建立了分层诊断框架，并配套 2,395 道人工核验选择题。

#### 三层能力与八项子任务

HEAR 借用听觉层级思想划分 3 个维度。辨别维度考查音色层面的感知，包括话者数量、话者定位与话者变化检测，分别对应数出有几人、给定参考音找出目标出现或缺席的时间段、找出轮换或同时说话的时间段。归属维度考查内容与音色的双向绑定，包括内容到声音与声音到内容，均采用五选一并配外部参考音，干扰项取自同一片段以强化音色区分。

推理维度考查基于归属的基本推理，含同一性推理、时序推理与定量推理。同一性推理要求找出同一说话人的另一句话，时序推理要求找出某人的首末句或跨说话人的相对顺序，定量推理要求统计提及特定词的人数或按总时长排序辨认第几长的说话人。每道推理题均配对一个仅替换关键句音色而保留文字的反事实变体，两题答案不同，忽略音色必错其一。

为帮助初学者建立直观印象，下面展示 HEAR 题例的 3 个切面。左侧为话者变化检测，配三色波形与说话人头像，中部为归属类五选一，右侧为提及咖啡人数的定量推理。请沿从左到右的顺序观察题干、选项与答案标注的位置关系，留意波形颜色与说话人编号的对应方式。

[![原论文 Figure 1：Illustration of HEAR benchmark. Inspired by Erber’s auditory hierarchy (Erber, 1982), HEAR breaks…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c537881207aa/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c537881207aa/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 1（出版显示裁切）。

*论文图 1：HEAR 三类题例示意：话者变化定位、内容与声音绑定及提及人数统计（原论文 Figure 1）。*

图中左侧黄色卡片给出在哪个时间段发生说话人切换，波形按绿蓝红区分不同音色并以粉色标记边界。中部绿色卡片列出 5 个候选话语与说话人头像，答案标为 B 项。右侧蓝色卡片统计 4 个话语中提及咖啡的说话人数，答案为 C 项。3 卡共同说明 HEAR 把长音频理解拆解为定位、绑定与计数推理，便于定位模型在哪一环失效。

#### 数据来源与评测口径

HEAR 的音频全部取自已有人工转录的测试集，保证文字与说话人边界可靠。片段时长、说话人数与领域分布决定了评测的难度与公平性，下表按 VoxMM、AMI 与 ICSI 3 个来源列出片段数、源录音数、说话人数、平均时长与总时长，可据此判断会议与网络视频两类场景的占比。

| Domain | #Clip | #Src. | #Spk. | Dur. | Spk/clip | Hours |
| --- | --- | --- | --- | --- | --- | --- |
| VoxMM | 360 | 34 | 245 | 87.8 | 3.64 | 8.78 |
| AMI | 241 | 23 | 24 | 97.4 | 3.93 | 6.52 |
| ICSI | 286 | 6 | 21 | 94.9 | 4.65 | 7.54 |
| TOTAL | 887 | 63 | 290 | 92.7 | 4.05 | 22.84 |

表中可见 887 个片段共 22.84 小时，平均约 93 秒，平均每个片段 4.05 个说话人。VoxMM 贡献 360 个片段与 245 位说话人，覆盖 34 个源视频的多种体裁，AMI 与 ICSI 则提供更长更密集的会议录音，平均时长分别为 97.4 秒与 94.9 秒。这种构成使基准同时包含日常交互与正式会议，且说话人数量从 2 到 12 不等，避免模型仅靠猜测人数取胜。

评测采用 MCQA（多项选择问答）形式，辨别与归属按单题准确率计分，推理按成对准确率计分，仅当原始题与其语音替换变体同时答对才算 1 分，总平均按 3 类评测单元数加权而非简单平均。随机猜测在五选一任务中为 20.0%，在二选一任务中为 50.0%。所有推理变体均满足文字不变、相似度高于 0.7、词错误率等于 0 且经人工确认音色自然，这是后文诊断语义幻觉公平性的前提。

### 反事实语音克隆与转录优先：迫使模型听声辨人的总体设计

现有模型在 HEAR 上常依赖语义先验而忽略音色，例如按话题合理性猜测谁说了什么，在动态对话中必然失效。CASH 的实质增量是构造说话人层面的难负例，保持文字与时序结构不变，仅通过语音克隆把关键句换成另一说话人的音色，使正确答案随音色翻转。A2R 则在 Qwen3-Omni-30B-A3B-Instruct 基座上用强化学习学会先写带说话人标签的转录，再据此推理，保留基座原有推理能力的同时补上归属短板。

#### 数据构造与端到端信号流

下图左侧展示同一文字内容如何被重新分配给不同音色，右侧对比基座与 A2R 在水果偏好提问上的行为差异，下方给出先转录后推理的输出格式。请先看左侧 5 种替换组合的波形颜色变化，再看右侧谁答对了指代消解，最后看下方转录块与推理块的先后顺序。

[![原论文 Figure 2：Overview of our dataset and method on speaker-attributed reasoning.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bf4e48939962/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bf4e48939962/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 2（出版显示裁切）。

*论文图 2：CASH 语音替换构造难负例与先转录后推理的输出格式（原论文 Figure 2）。*

左侧五行情境共用同一问句，每行波形按红蓝绿标示不同声音，圆圈标出正确答案随音色组合在 1 至 3 人之间变化，说明文字相同但答案必须听声才能确定。右上水果示例中基座误答苹果而 A2R 答对葡萄，右下示例先列出说话人 1 至 3 的四句转录，再写出由首句定位到同说话人另一句的链条并输出结构化答案。这种设计把声学证据外显为离散标签，避免用高低音等模糊描述追踪人物。

以 1 秒多人片段为例说明完整流程，原文未披露采样率、帧率与特征维度，此处仅描述阶段与汇合点。音频先进入冻结的音频编码器与对齐模块得到帧级表征，再送入语言模型。模型首先按出现顺序输出说话人 1、说话人 2 等标签的逐句转录，将连续声学信号离散为可引用的身份符号，随后在转录基础上生成简短推理并输出选项编号。训练时转录、答案与格式三部分共同决定奖励，推理时转录块置于推理块之前。

#### 语料规模与质量过滤

CASH 基于 VoxMM 训练集抽取 5,242 个真实多说话人片段，合成 14,180 个语音替换变体，平均每个原始片段约 2.7 个变体，共 19,422 个音频片段与 59,762 个查询，其中归属 31,045 个、推理 20,094 个、辨别 8,623 个。所有克隆使用 VoxCPM2 系统，仅保留 WER（词错误率）低于 0.1 且说话人相似度高于 0.7 的样本。HEAR 推理变体则改用另一合成器以避免拟合特定合成痕迹，这是迁移可信性的关键。

### 奖励构成与分组相对策略优化的训练与冻结边界

训练目标是先把话写对写全再答对。总体奖励为答案正确、格式规范与带标签转录三部分加权，原文完整 Table 6（本精简表未列出）给出权重分别为 1.0、0.2 与转录相关的三项各 0.5。转录奖励又拆为基于会面词错误率的归属项、说话人数量项与说话人顺序项，分别惩罚张冠李戴、漏数多数与轮次错乱，梯度经由转录质量回传，迫使模型关注音色而非仅靠文字先验。

顺序奖励用最长公共子序列衡量预测说话人序列与真实序列的一致性，再除以两者长度的最大值归一到 0 到 1 之间。举例 5 轮对话中错标一人得 0.8，多出一轮分母变大得约 0.83，漏掉一轮同样得 0.8，孤立错误不会打乱全局对齐。组内优势通过同提示多次采样的奖励均值与标准差归一化得到，当前策略与旧策略的概率比经上下裁剪后取最小值优化，正则系数为 0。

基座为 Qwen3-Omni-30B-A3B-Instruct，音频编码器与对齐模块全程冻结，仅在语言模型线性层加秩为 64 的低秩适配器，缩放系数 128，丢弃率 0，专家并行度 4。训练在 4 张 H200 上进行一轮，有效批为 64，由 16 个提示各采样 4 个回答构成，精度为 bfloat16，学习率 5×10−6 经 239 步预热后余弦衰减至 5×10−7，采样温度 1.0，裁剪下限 3×10−4 上限 4×10−4。

推理时采用两阶段提示，先在转录块内按出现顺序输出说话人 1、说话人 2 等标签的逐句转录，再基于转录给出推理并以结构化格式输出答案。开放基线解码多用温度 0.6 与核采样 0.95，A2R 最大标识长度为 8,192，具体见原文完整 Table 7（本精简表未列出）。外显转录带来可解释性与准确率提升，但也增加延迟，这是后文权衡分析的起点。

### 主结果、重叠退化与零样本迁移：增益在何种条件下成立

评测覆盖 20 个领先模型，含多模态、语音语言与闭源 3 类，开放模型用各自仓库默认解码，闭源用默认接口。公平性关键在于合成器错开，CASH 用 VoxCPM2 而 HEAR 推理变体用另一合成器并要求词错误率为 0，相似度高于 0.7 且经人工核验，避免模型记住合成痕迹。迁移评测的 3 个新任务均未经针对性训练，问题均需先辨声再推理。评测为选择准确率，未采用 MOS（平均意见分）等人工听测，A2R 取 3 个随机种子的平均，其余模型未报告方差。

#### 主结果与重叠和幻觉的影响

原文完整 Table 1（本精简表未列出）显示多数开源模型在辨别与归属上接近随机猜测的 20.0% 水平，闭源 Gemini 系列明显更高，A2R 平均 67.1% 大幅高于基座的 35.4%，接近 Gemini 闪光版的 73.1% 但仍低于 Gemini 专业版的 88.8%。括号内成对准确率揭示语义幻觉，开源模型推理单题看似可达 50.0% 至 70.0%，但要求原题与变体同时答对时多跌至 10.0% 以下，说明其依赖文字先验而非音色。

下图按 7 个代表模型分组展示重叠与幻觉的双重打击。蓝色为辨别，紫色为归属，绿色为推理，实色为非重叠，斜线为重叠，浅色顶部为幻觉损失。请先对比同色实色与斜线的高低，再对比绿色实色与浅色顶部的落差，最后观察 A2R 与 Gemini 两组柱群的整体高度。

[![原论文 Figure 4：Performance degradation under overlap samples and the effect of semantic hallucination.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/38cd33da865a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/38cd33da865a/figure-4.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 4（出版显示裁切）。

*论文图 4：重叠与语义幻觉下的准确率退化及 A2R 与闭源模型的对比（原论文 Figure 4）。*

像素中蓝色与紫色两组多呈现实色高于斜线，重叠样本的准确率总体走低。绿色推理柱的浅色顶部占比很大，意味着去掉幻觉对后保留的成对得分远低于单题得分，基座与同系列思考模型的深色保留部分仅剩较低水平。A2R 的各色柱群明显高于 3 个开源基座并接近 Gemini 闪光版，而 Gemini 专业版在各维度仍保持领先，说明能力可达但开源基线尚未掌握。

#### 跨任务迁移与真人语音验证

零样本迁移检验归属能力是否为可复用的归纳偏置，而非拟合 HEAR 题型。下表在 3 个新任务上对比随机猜测、两个 Qwen3 基座、去掉难负例的 A2R 与完整 A2R，指标为选择准确率，WDYL 与 GAOKAO 随机为 50.0%，FTS 随机为 23.8%。请重点看完整 A2R 相对基座的增量，以及去掉难负例后是否回落。

| Model | WDYL | GAOKAO | FTS |
| --- | --- | --- | --- |
| Random Choice | 50.0 | 50.0 | 23.8 |
| Qwen3-Omni-30B-A3B-Instruct | 61.3 | 65.6 | 29.2 |
| Qwen3-Omni-30B-A3B-Thinking | 67.1 | 54.8 | 17.2 |
| A2R (CASH w/o HN) | 95.0 | 78.5 | 40.5 |
| A2R (CASH) | 97.7 | 88.2 | 48.2 |

在该展示子表中完整 A2R 在三列均为最高，分别为 97.7%、88.2% 与 48.2%，相对 Qwen3 指令基座分别提升 36.4、22.6 与 19.0 个百分点。去掉难负例后仍达 95.0%、78.5% 与 40.5%，说明 HEAR 维度数据本身已带来声学敏感性，而语音替换的难负例结构进一步放大增益，尤其在 GAOKAO 上带来约 9.7 个百分点的额外提升。该表未列出 HEAR 主表的辨别与归属细项，相关数值见原文完整 Table 1（本精简表未列出）。

合成语音训练能否迁移到真人声音是关键的外部效度检验。下表抽取 100 例对话并招募 5 位说话人按相同文本重新录制，随机分配角色，对比合成与真人两种音频下基座与完整 A2R 的表现。请对比同音频条件下 2 模型的差值，而非跨音频条件的绝对值。

| Model | Audio | WDYL | GAOKAO | FTS |
| --- | --- | --- | --- | --- |
| Random Choice | - | 50.0 | 50.0 | 23.8 |
| Qwen3-Omni-30B-A3B-Instruct | Synthetic | 50.0 | 76.7 | 50.0 |
| A2R (CASH) | Synthetic | 96.0 | 93.3 | 65.0 |
| Qwen3-Omni-30B-A3B-Instruct | Human | 50.0 | 63.3 | 40.0 |
| A2R (CASH) | Human | 98.0 | 83.3 | 70.0 |

同条件下 A2R 均大幅领先基座，合成条件下分别领先 46.0、16.6 与 15.0 个百分点，真人条件下分别领先 48.0、20.0 与 30.0 个百分点。真人 WDYL 上 A2R 达 98.0%，FTS 达 70.0%，说明从合成难负例学到的归属能力可迁移到真实音色。需注意该子表样本仅 100 例，且真人录制控制了文本内容，未覆盖远场噪声与强混响等未评测范围。

尽管增益显著，A2R 仍未在所有维度追平闭源最优，其 HEAR 平均 67.1% 与 Gemini 专业版 88.8% 仍有差距，重叠样本的退化也未完全消除。方差方面仅 A2R 报告 3 个随机种子的平均，其余模型为单次解码，未给出置信区间。双人任务后文将显示小幅权衡，提示转录优先并非全免费。

### 难负例、奖励塑形与训练方式的消融：增益来自何处

#### 难负例与奖励塑形的贡献

消融沿三轴展开，难负例、奖励塑形与训练方式。去掉 CASH 中语音替换难负例后，单随机种子下 HEAR 推理成对准确率从 60.0% 降至 43.0%，同答率同步上升，说明模型重新滑向忽略音色而两题同答。保留 HEAR 维度数据但去掉替换结构仍有提升，证明维度覆盖本身促进声学敏感性，而翻转答案的难负例进一步迫使模型依据音色而非文字先验。

下图左右分别展示同答率越低越好与成对准确率越高越好，横轴为同一性、定量、时序与总体，4 个颜色区分两个基座、去掉难负例的 A2R 与完整 A2R。请先看左侧绿色是否最低，再看右侧绿色是否最高，最后对比桃色与绿色的差距以估计难负例的贡献。

[![原论文 Figure 5：Results on semantic hallucination pairs in the “Reasoning” category of HEAR.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/311b8af004fb/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/311b8af004fb/figure-5.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 5（完整原页）。

*论文图 5：去掉难负例后同答率上升与成对准确率下降的消融对比（原论文 Figure 5）。*

像素中左侧 4 个分组内绿色柱均为最低，总体同答率约 20.0%，远低于基座约 48.0% 与去掉难负例版本约 34.0%，表明完整 A2R 声学敏感性最强。右侧 4 个分组内绿色柱均为最高，总体成对准确率约 60.0%，去掉难负例版本约 44.0%，两个基座仅约 15.0% 至 18.0%。同一性维度差距最大，完整版超 70.0% 而基座不足 10.0%，说明难负例对身份绑定的塑造最为关键，不存在任一子维度被基线反超的例外。

去掉结构化转录约束而仅奖励答案正确时，HEAR 总体准确率与成对一致性同步变差，3 组柱状对比显示应答式强化学习已优于监督微调，但仍低于完整 A2R。用低秩监督微调直接拟合答案在 HEAR 与多数双人任务上更弱，推测其死记文字映射而未建立音色到离散标签的一对一对齐，导致长链推理中身份漂移。

#### 双人对话能力的保持与提示依赖

为检验多人归属训练是否损伤日常双人对话能力，下表在 VoiceBench 上对比基座、完整 A2R 与监督微调消融。左侧四项为开放问答与安全，右侧四项为野外语音、指令遵循与常识推理，数值为模型得分，越高越好。请关注 A2R 相对基座的降幅是否微小，以及监督微调是否明显更差。

| Datasets | Model | Performance |
| --- | --- | --- |
| AlpacaEval \| BBH \| | Baseline | 4.38 \| 94.00 \| 99.42 \| 4.07 |
| AdvBench \| CommonEval | A2R | 4.31 \| 93.90 \| 96.35 \| 3.75 |
|  | Ablation (SFT) | 3.19 \| 68.10 \| 89.62 \| 1.90 |
| WildVoice \| IFEval \| | Baseline | 4.15 \| 87.97 \| 80.84 \| 95.38 |
| MMSU \| OpenBookQA | A2R | 3.93 \| 86.01 \| 76.87 \| 92.53 |
|  | Ablation (SFT) | 2.14 \| 78.05 \| 75.73 \| 90.33 |

在该展示子表中基座在两行均略高于 A2R，例如第一组 4.38 对 4.31、99.42 对 96.35，第二组 4.15 对 3.93、95.38 对 92.53，降幅多在 0.1 至 3.1 之间，属于小幅权衡。监督微调消融则大幅落后，如第一组跌至 3.19、68.10 与 1.90，说明强化学习更好地保留了通用能力。该表列数遵循原表三列结构，多值单元格内各分量对应不同子基准，量纲见表前说明，不跨表比较绝对最优。

提示分析显示转录支架并非拐杖。去掉转录而仅要求简短推理时，A2R 在多数基准上仍领先基座，加上转录后在多个基准上再提升数个至十余个百分点，而基座加转录几乎无增益甚至微降。作者据此认为显式一对一标签为推理提供了稳定锚点，模糊的音色形容词易引发身份幻觉，而离散编号有效减少了长链中的混淆。

### 假设边界、延迟代价与复现核对：何时选用转录优先策略

外显转录是准确率与延迟的权衡。逐句转录加长了输出并引入等待，在实时交互中可能不可接受。作者指出去掉转录仍显著优于基线，说明归属能力已内化为表征，未来可用隐式推理压缩延迟。当前结论仅覆盖近场清晰与轻度重叠的多人片段，未验证远场、强混响、大规模重叠与方言口音，跨语种与儿童、老年声音的稳健性仍属未知。

从执行过程看，转录优先把归属与推理拆成两段分工。模型先为多人音频生成带说话人编号的转录，按首次出现顺序编号并按时间顺序归并同一人的话语，再依据该转录完成指代消解、时序比较与计数等推理并给出答案。训练奖励同时约束转录内容与说话人对应、说话人总数、轮次顺序与最终答案正确性，其中顺序约束以最长公共子序列衡量预测与真实轮次的对齐程度，对错标、多写与漏写均按比例扣分。反事实难负例则通过声音克隆只替换目标话语的音色而保留文字与时序，使正确答案仅随音色翻转，从而切断语义先验捷径。这种设计使后续推理有明确的说话人锚点，避免用模糊的音色形容词追踪身份而引入混淆。

语音克隆带来冒充与再识别风险。源语料许可不等于克隆同意，作者未获针对性授权，因此合成波形仅限经审批的非商业研究并需签署数据使用协议，禁止重识别、冒充、误导性使用与生产系统部署。所有合成均标注为人工生成，不代表原说话人观点，去除姓名等可识别元数据并提供下架通道，权利人可要求移除相关条目。

复现需区分三件事。代码、权重与数据是否可直接运行，本次仅收到论文字符与图表像素，未收到可验证的公开仓库链接，不得声称已公开，原文提及的项目页本次未提供可核验地址。HEAR 来源遵循 CC BY 4.0，基座遵循 Apache 2.0。训练需 4 张 H200 与特定并行后端，采样率等信号规格原文未披露，复现时应固定解码与随机种子并报告成对准确率。

选型建议上，若任务必须区分谁说了什么，如会议纪要归属、偏好指代消解与卧底式社会推理，优先采用转录优先的流程并保留难负例训练。若为双人日常问答且延迟敏感，可关闭外显转录而保留归属能力，损失数个百分点但仍领先基线。涉及真人声音时务必走审批与授权，避免将克隆声音用于生产或对外展示，试听时应核对基线是否同条件对比。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长、码率与通道数；片段平均约 93 秒，最长 150 秒，外部参考语音 3 秒至 10 秒，合成筛选要求词错误率低于 0.1、说话人相似度高于 0.7，评测区分重叠与非重叠
- **训练与评测数据**：HEAR 评测含 887 个片段、2,395 道人工核验选择题，总计 22.84 小时，平均约 93 秒，平均 4.05 个说话人，覆盖 VoxMM、AMI、ICSI；CASH 训练含 5,242 个原始片段、14,180 个替换变体，共 19,422 个音频与 59,762 个查询，其中归属 31,045 个、推理 20,094 个、辨别 8,623 个；迁移含 WDYL 793 题、GAOKAO 93 题、FTS 400 题及 100 例真人对照
- **算力与训练耗时**：4 张 NVIDIA H200 显卡，专家并行度 4，一轮训练，有效批 64，bfloat16 精度，基于 MEGATRON-SWIFT 与 vLLM 采样实现
- **核心超参数与配置**：LoRA 秩 64，缩放系数 128，丢弃率 0，冻结音频编码器与对齐模块，仅更新语言模型线性层；学习率 5×10−6 经 239 步预热后余弦衰减至 5×10−7；每提示采样 4 个回答，温度 1.0，裁剪下限 3×10−4 上限 4×10−4，正则系数 0；奖励权重答案 1.0、格式 0.2、转录三项各 0.5
- **推理速度与部署开销**：推理采用转录优先提示，先输出带说话人标签的转录再推理并输出 JSON 答案；开放基线多用温度 0.6 与核采样 0.95，A2R 最大标识长度 8,192，原文未披露延迟、实时系数与显存开销，外显转录带来延迟代价
- **开源产物与协议状态**：原文称资源见项目页，但本次未收到可验证的公开代码、权重或数据链接，按本次资源核查不得声称已公开；合成语音为受控研究资源，需申请与数据使用协议，不可随意分发
- **附录与补充材料要点**：附录给出 CASH 两阶段过滤、HEAR 规则生成与人工审核界面、重叠标注标准、说话人顺序最长公共子序列实现、解码超参数、VoiceBench 八项双人评测说明、许可限制与伦理下架流程

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 8.2/10 | 技术严谨 6.2/10 | 实验充分 7.6/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2503`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2503/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2503.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2503`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：887片段2395问题的三轴八维分层诊断与答案翻转反事实配对，可定位辨别绑定推理断点。

- 核心优势：去除说话人级难负例后单种子推理配对显著回落且同答率上升，验证声学依赖的因果贡献。

- 核心优势：双重过滤阈值与训练评测异构合成器隔离伪影，配对要求转写全对并人工确认翻转有效性。

- 主要短板：人工核验由8名作者完成而非独立标注，且人类录音仅少量说话人难以证明广泛泛化。

- 主要短板：合成波形仅门控非商业共享且无可核验官方链接，权重与一键运行仓库均未提供。

- 主要短板：优化器学习率调度批量总步数训练时长及LoRA缩放丢弃等关键配置均未说明。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
