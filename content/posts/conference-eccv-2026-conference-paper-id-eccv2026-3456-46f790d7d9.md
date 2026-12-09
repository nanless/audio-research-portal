---
title: "DiaDem: Advancing Dialogue Descriptions in Audiovisual Video Captioning for Multimodal Large Language Models"
date: 2026-11-29
draft: false
description: "针对视听描述长期讲不准谁说了什么的问题，DiaDem 以 70,000 条互补合成对话描述加 15,000 条通用描述做监督微调再加 3,000 条人工标注的难度划分两阶段强化学习，在 1,039 段基准总体上以 65.9 与 79.3 超过闭源最强的 63.6 与 74.8，同时在用户生成内容均值上以 75.6 领先，代价是在三人以上与重叠语音等极难子集仍略逊且依赖闭源裁判与不超过 20 s 的短片段假设。"
tags: ["基准测试", "可验证奖励强化学习", "音视频", "音视频理解"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "谁说了什么：DiaDem 让视听描述讲准对话"
paper_digest_original_title: "DiaDem: Advancing Dialogue Descriptions in Audiovisual Video Captioning for Multimodal Large Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3456"
paper_digest_workbench_source_sha256: "e7d8e2683663661baeb2b6ab60037c4196aefb46adeb427fc9f54e058be0c77d"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3456"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1522.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频理解"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视听描述长期讲不准谁说了什么的问题，DiaDem 以 70,000 条互补合成对话描述加 15,000 条通用描述做监督微调再加 3,000 条人工标注的难度划分两阶段强化学习，在 1,039 段基准总体上以 65.9 与 79.3 超过闭源最强的 63.6 与 74.8，同时在用户生成内容均值上以 75.6 领先，代价是在三人以上与重叠语音等极难子集仍略逊且依赖闭源裁判与不超过 20 s 的短片段假设。"
paper_digest_reader_sections: [{"heading":"多人对话的视听描述为何难把谁说了什么讲准确","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"基准与模型的整体流程清单","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"自适应合并如何缓解话语切分的主观性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"互补合成监督与难度划分强化的训练安排","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"超越 Gemini 系列的总体证据与仍落后的极难子集","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分阶段与对话奖励设计的增益分解","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界复现核对与工程选型","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences","School of Artificial Intelligence, University of Chinese Academy of Sciences","Kling Team, Kuaishou Technology"],"name":"Xinlong Chen"},{"affiliations":["Kling Team, Kuaishou Technology"],"name":"Weihong Lin"},{"affiliations":["Kling Team, Kuaishou Technology"],"name":"Jingyun Hua"},{"affiliations":["Peking University"],"name":"Linli Yao"},{"affiliations":["NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences","School of Artificial Intelligence, University of Chinese Academy of Sciences"],"name":"Yue Ding"},{"affiliations":["Peking University"],"name":"Bozhou Li"},{"affiliations":["Peking University"],"name":"Bohan Zeng"},{"affiliations":["Peking University"],"name":"Yang Shi"},{"affiliations":["NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences","School of Artificial Intelligence, University of Chinese Academy of Sciences"],"name":"Qiang Liu"},{"affiliations":["Kling Team, Kuaishou Technology"],"name":"Yuanxing Zhang"},{"affiliations":["Kling Team, Kuaishou Technology"],"name":"Pengfei Wan"},{"affiliations":["NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences","School of Artificial Intelligence, University of Chinese Academy of Sciences"],"name":"Liang Wang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"d7f47a97fee294accc323894c61fc295f997c5428716b555a57f5b05fc0339e6","url":"/audio-research-portal/client/papers/2026-11-29/conference-46f790d7d978fcf93228c504/citation.bib"},"citation.json":{"sha256":"0168a64823fe46651e9cbaa8bba06971e03be3e92aa3ab6de60f51d2051a7c3f","url":"/audio-research-portal/client/papers/2026-11-29/conference-46f790d7d978fcf93228c504/citation.json"},"citation.ris":{"sha256":"d53870cae0c3c0f6b94bd59e21b542d37e0df0f8bb67a1d43c931171a7d79c9a","url":"/audio-research-portal/client/papers/2026-11-29/conference-46f790d7d978fcf93228c504/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6e876398cc6d6764d9cc3ebceb2933312f631698630d7cadc8c4a0fdea271514","url":"/audio-research-portal/client/papers/2026-11-29/conference-46f790d7d978fcf93228c504/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3456"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3456"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1522.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2dd65b9ca41a19e07ce78e9be1fa5cfded612a72c85aaf7a5a1d79c9c249a396"
paper_digest_api_reader_plan_sha256: "d703aa651ca2d8bdcbc670c146c9e6ea214ce69a0e5221a1133433501dfada50"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a74caafa7083587ebb958d8b7e0a57b4feb66b142a6c6aa3a2cd043d7f481291"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "370899e88c3850f734b635c434a95eddfd223eadec7fa0120a86eb8b63f85a36"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ade66577cbb494ac90310dce8491105ed37812ba45c3e1a04d276f78c07348fa"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "abe5bd85e599abc2a4ac8f9f6c25baa5ae0dc6392cce2780ad01a8d3a250e731"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 谁说了什么：DiaDem 让视听描述讲准对话

> 英文题目：*DiaDem: Advancing Dialogue Descriptions in Audiovisual Video Captioning for Multimodal Large Language Models*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3456`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3456) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1522.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xinlong Chen：NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences；School of Artificial Intelligence, University of Chinese Academy of Sciences；Kling Team, Kuaishou Technology
- Weihong Lin：Kling Team, Kuaishou Technology
- Jingyun Hua：Kling Team, Kuaishou Technology
- Linli Yao：Peking University
- Yue Ding：NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences；School of Artificial Intelligence, University of Chinese Academy of Sciences
- Bozhou Li：Peking University
- Bohan Zeng：Peking University
- Yang Shi：Peking University
- Qiang Liu：NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences；School of Artificial Intelligence, University of Chinese Academy of Sciences
- Yuanxing Zhang：Kling Team, Kuaishou Technology
- Pengfei Wan：Kling Team, Kuaishou Technology
- Liang Wang：NLPR, MAIS, Institute of Automation, Chinese Academy of Sciences；School of Artificial Intelligence, University of Chinese Academy of Sciences

## 📌 核心摘要

**问题与瓶颈：** 视听联合视频字幕的输入为同步的视频画面与音频波形，输出为一段自然语言字幕，既要描述场景与事件，又要写清谁说了什么。现有模型多追求描述完整度，忽视对话准确度，在多人对话、可视人数众多、语音重叠、面部较小或画外音与画面人物错位时，常出现说话人张冠李戴与话语转写错误。图 1 示例显示已有模型把三人对话的归属混淆，而 DiaDemBench 上人类 REF 达到 97.9，Gemini-2.5-Pro 仅为 63.6，说明根本困难在于跨模态说话人与话语的精确对齐，而非单纯漏描述。

**核心思路与方法架构：** 与基座 AVoCaDO 相比，DiaDem 的增量是保留整体视听描述能力，针对性补强对话描述的合成数据与强化学习。处理一条不超过 20 s 的短片时，AVoCaDO 先生成包含场景与声音的基座字幕，Gemini-2.5-Pro 生成原始对话，Gemini-3-Pro 修正说话人描述后再将其融合为对话感知的完整字幕，由此得到 70K 条对话字幕与 15K 条非对话字幕用于监督微调。随后以 3K 条人工标注为奖励依据，采用难度划分的两阶段 GRPO，用 REF 与 ASR 之和加清单奖励与长度正则奖励优化策略，使转写与归属同时向人类标注靠拢。

**关键实验与核心代价：** 在 DiaDemBench 总体评测上，DiaDem 的 REF 为 65.9、ASR 为 79.3，高于 Gemini-2.5-Pro 的 63.6、74.8，也高于 Gemini-3-Pro 的 63.1、71.0，论文报告分别高出 2.3% 和 4.5%。在通用字幕基准 UGC-VideoCap 上，DiaDem 平均分为 75.6，高于 Gemini-3-Pro 的 73.2，论文报告高出 2.4%，在 video-SALMONN-2 测试集上总误差为 36.5，低于基座 AVoCaDO 的 37.3。消融显示 SFT 将总体从 38.7、51.7 提升到 59.3、74.0，第一阶段 GRPO 到 64.7、77.6，第二阶段到 65.9、79.3，而去掉对话奖励回落到 60.1、74.3。代价是 SFT 阶段曾使 SALMONN-2 总误差恶化到 42.0，论文称与基座无 GRPO 的 SFT 版本 41.4 相当，经两阶段 GRPO 才恢复，论文未报告 RTF 与显存等部署成本，未采用 MOS 主观听测，仅以 200 例 5 级人工打分验证排名一致性。

**适用边界与深读导览：** 结论成立于不超过 20 s、以对话为中心的短片字幕任务，不覆盖长视频、实时交互与三说话人以上及重叠语音等极难场景，后者仍略落后于 Gemini。项目页 <https://diadem-captioner.github.io/> 提供示例可对照基线差异，不构成听感证明。欲深究自适应合并的动态规划、GRPO 目标与消融细节，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

## 🔗 开源与复现资源

- 论文所列链接：<https://diadem-captioner.github.io/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人对话的视听描述为何难把谁说了什么讲准确

视听联合视频描述近年受到更多关注，与纯视觉描述相比，听觉信号能让模型生成更全面更贴近人类习惯的文字，既有助于预训练阶段对齐音频视觉与文本，也为下游理解与生成任务提供支撑。然而，现有模型与基准多强调描述完整性，例如原子事件准确完整、多维度打分或视听事件时间对齐，却忽视了对话场景中的关键维度，也就是话语转录是否精确以及说话人归属是否正确，而这正是推断意图、还原人物关系与叙事逻辑不可缺少的依据。

从输入输出看，任务输入是一段不超过 20 s 的电影或用户生成内容片段，包含画面与声音，输出是一段视听描述，其中对话部分需要以说话人描述加引号话语的元组序列呈现，同时保留镜头、表情、背景声等其他细节。评测因此包含两个层次，只有当预测话语与真值话语相似度足够高完成匹配，归属判定才有意义。挑战集中在单镜头与多镜头、不同说话人数以及时间重叠语音，此外还包括面部区域过小与画外音和可见人物错位等容易被忽视的失效情形。

已有路线各有具体瓶颈，纯音频说话人日志多采用语音活动检测加说话人嵌入加聚类再接语音识别的多段串联，误差逐级累积，后续虽引入大语言模型后处理或端到端方案，仍局限于音频。视听早期工作多输出说话人编号加时间戳，或借助唇动辅助嘈杂条件识别，却未对齐说话人描述与话语内容。近期多模态大语言模型描述器整体能力较强，但在多人对话中仍难分辨谁说了什么，简单一对一匹配更因切分主观性而失效，无论是否合并相邻同说话人话语，都可能出现反直觉的匹配结果。

为此论文同时给出基准与模型，基准共收录 1,039 段人工标注视频并配套说话人归属与话语转录两项调和均值分数，模型以整体描述能力较强的 7B 描述器为基座，先用 70,000 条对话感知描述加 15,000 条非对话描述做监督微调，再用 3,000 条人工标注对话做难度划分两阶段强化学习，奖励取两项对话分数之和并叠加清单与长度约束，目标是在提升对话准确性的同时保持整体质量。

补充来看，基准以 3 人共识加资深复核保证真值可靠，模型以互补合成奠定基础再以分难强化集中补强难例，前者解决可比性，后者缓解过易样本稀释学习信号的问题。

### 基准与模型的整体流程清单

为系统衡量上述能力，论文构建 DiaDemBench 基准，共收录 1,039 段人工标注视频，覆盖单镜头与多镜头、不同说话人数以及重叠语音等多样对话情形，并配套说话人归属准确率 REF 与话语转录保真度 ASR 两项分数。在模型侧，DiaDem 以 AVoCaDO 7B 为基座，先用 70,000 条对话感知描述加 15,000 条非对话描述共 85,000 条数据做监督微调，再用 3,000 条人工标注对话做难度划分两阶段强化学习，目标是在提升对话准确性的同时保持整体描述质量。

原始视频来自电影片段与用户生成内容平台的短视频，先依据元数据核对是否含对话，再用场景切分工具切成不超过 20 s 的片段以保证分辨率与帧率，随后用多个开源模型交叉验证说话人数、可见人数、镜头剪辑类型与语种并过滤，最终保留分布均衡的 1,039 段。每段先由转录能力较强的模型给出初始对话描述，再经 3 名标注者一致认可并由资深复核者确认，才作为可靠真值用于评测。

在查看原图之前，建议先明确左右两栏的分工与箭头含义，左侧蓝色边框内为视频收集与处理循环，包含爬取、核对、切分与过滤 4 个环节，右侧绿色边框内为对话标注两步，包含模型初标与人工校对，中间浅绿箭头表示从处理到标注的流向，先看筛选维度再看标注输出，有助于理解后文公平性讨论的数据来源与覆盖范围。

[![原论文 Figure 3：Overview of the data curation pipeline for DiaDemBench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/847d3a048daf/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/847d3a048daf/figure-2.png)

*论文图 2：基准数据筛选与对话标注流程：左侧循环处理视频，右侧两步产生说话人与话语标注（原论文 Figure 3）。*

该原图左侧以深蓝边框容纳 4 个浅蓝子框，分别配有摄像机、漏斗、人物与剪刀图标，文字依次为爬取电影与用户生成内容短视频、依据元数据核对对话、按不超过 20 s 切分、依据说话人数可见人数镜头类型与语种过滤，浅蓝箭头在四框间形成循环，右侧以深绿边框容纳 3 个浅绿子框，分别以彩星与扳手图标标示模型初标与人工校对，最终输出说话人甲乙与对应话语示例，中间粗浅绿箭头从左栏指向右栏，整体呈现从采集到可评测标注的闭环。

训练流程同样围绕互补与分难展开，监督阶段利用不同模型的互补优势，先由转录较强的模型生成初稿，再由归属较强的模型修正说话人，最后融入基座模型的整体描述，形成高质量对话感知描述，非对话数据则用于保持通用能力。强化阶段先过滤重复采样奖励几乎无差异的过易样本，再在全量过滤数据上训练泛化能力，随后依据平均对话奖励划分出高难度子集并加倍训练，以集中补强极难情形，奖励由对话分数与清单分数及长度正则共同构成。

补充来看，初标与精修分别对应转录保真与归属准确，过滤与加倍分别对应效率与难度，两组分工使监督基础扎实而强化集中于难例，数据来源与覆盖范围也因此更清晰。

### 自适应合并如何缓解话语切分的主观性

评测先用解析模型从每条描述中抽取说话人加话语的元组序列，记预测序列长度为 \(M\)，真值长度为 \(N\)，任意话语对的相似度以归一化编辑距离度量，即一减去编辑距离除以两者长度最大值，取值在零到一之间，完全相同为一，完全不同趋近零。动态规划在阈值 \(\gamma\) 与最大合并窗口 \(W\) 约束下寻找总相似度最大的等长子序列，窗口越大匹配越准但计算开销越大，阈值则过滤低质匹配，只有超过阈值的话语对才允许计分。

解析与判定分工明确，结构化抽取由转录能力较强的闭源模型承担，归属一致性则由轻量判断模型结合视频内容 \(v\) 给出二值分，条件中包含双方说话人描述与画面声音，避免仅比文字表面相似。两者分开既能容忍描述措辞差异，又能让归属判定扎根于实际视听证据。

在阅读下图之前，建议对照上下两条胶片静帧与下方绿蓝文本框来理解，左侧关注同一说话人拆分为两句时的合并收益，右侧关注强制合并导致的失效，链条图标表示合并操作，笑脸与哭脸分别表示匹配成功与失败，虚线表示切分边界，颜色区分真值与预测。

[![原论文 Figure 2：Illustration of potential segmentation inconsistencies between ground-truth annotations and model…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/847d3a048daf/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/847d3a048daf/figure-1.png)

*论文图 1：同一说话人相邻话语切分不一致的两种匹配困境与合并前后对照（原论文 Figure 2）。*

该原图左右各有一条胶片式静帧，左侧为室内 1 女 1 男对视，右侧为户外 2 女回头，下方左侧绿色框为真值，右侧蓝色框为预测。左侧真值第一条为长发深棕发女性两句话，第二条为短金发男性一句话，预测将女性拆为黑衣女性两条加灰衣男性一条，合并前第二条无法匹配并配哭脸，合并后链条图标显示前两条合并匹配第一条真值并配笑脸。右侧真值两条均为同发型女性不同话语，预测为不同发型描述，合并前全部可匹配并配笑脸，合并后链条图标显示无一能匹配并配哭脸，2 例共同说明固定合并策略必然顾此失彼。

形式上记累计相似度为 \(F_{i,j}\)，当所有窗口内合并相似度 \(\Phi\) 均低于阈值时直接继承上或左最优，否则在跳过与合并间取最大，合并仅允许同说话人相邻话语，跨说话人合并相似度置为负无穷以避免歧义。匹配完成后得到话语分 \(S_{utterance}\) 与合并后长度 \(M'\) 和 \(N'\)，再由判断模型结合视频内容 \(v\) 对每对匹配元组的说话人描述是否一致给出二值分 \(S_{speaker}\)，两者分别除以 \(M'\) 与 \(N'\) 得查准查全并取调和均值 \(F1\)，即得 REF 与 ASR，匹配质量直接决定归属计分与后续强化奖励的梯度信号。

补充来看，该设计既容忍同说话人切分的主观性，又以极小值阻断跨说话人误并，使匹配结果更贴近人工直觉，并为后续对话奖励提供稳定依据，阈值与窗口的权衡也直接影响计分稳定性。

### 互补合成监督与难度划分强化的训练安排

监督数据合成利用 2 个模型的互补特长，转录强的模型先生成话语保真高但归属偏弱的初稿，归属强的模型在转录相当时修正说话人，得到 70,000 条高质量对话描述，与此同时基座模型为同批样本生成整体描述，再由归属强的模型将精修对话融入整体，形成 70,000 条对话感知视听描述，另加 15,000 条非对话视频描述以保持通用能力，三者共 85,000 条用于对基座模型做监督微调，使其具备基础对话描述技能。

若以一段不超过 20 s 的输入为例，流程可按序号追踪，第一步将画面与声音送入视听编码，第二步抽取对话元组并转录话语，第三步判定说话人并与视觉外观对齐，第四步将精修对话与整体背景声镜头等细节汇合为完整描述。原文未披露采样率、帧长步长、码率、通道特征维度与各模块张量形状，因此无法给出每一步的帧率变化与维度拆分，只能确认拆分点在对话与整体描述之间，汇合点在最终融合处，未披露处如实说明不做编造。

强化阶段采用分组相对策略优化，省去价值评估模型，对同一问题采样一组回答并计算奖励，以组内均值与标准差求优势 \(A_{i}\)，再经截断系数 \(\varepsilon\) 限制更新幅度，并以散度系数 \(\beta\) 约束与参考策略的偏离。对话奖励取 REF 与 ASR 之和，再叠加清单奖励与长度正则，先剔除多次重复采样奖励几乎相同的过易样本，第一阶段在全量过滤数据上提升泛化，第二阶段将高难度子集加倍以强化极难样本，预备试验发现过易或过难样本多次采样方差极小，会稀释学习信号，因而分难与过滤必不可少，梯度仅流经当前策略，参考策略与奖励中的判断模型均不更新，原文未披露冻结细节与具体超参数数值。

推理与部署的执行路径在原文中未披露，未说明自回归或分块流式方式、前瞻窗口与缓存、采样步数，也未给出延迟、首次响应时间、实时系数与显存开销，复现时只能以 7B 基座的常规生成方式试探，无法依据原文评估流式可用性与成本边界。

补充来看，拆分点在对话与整体描述之间，汇合点在最终融合处，优势计算与截断约束共同保证更新稳定，而判断模型与参考策略均不参与更新。

### 超越 Gemini 系列的总体证据与仍落后的极难子集

评测公平性需先明确协议，DiaDemBench 共 1,039 段，每段不超过 20 s，划分覆盖单镜头与多镜头、说话人数为一人 2 人 3 人以上以及互斥的重叠语音子集，REF 与 ASR 均为调和均值越大越好。整体质量另在视频描述测试集与用户生成内容描述基准上衡量，前者以遗漏与幻觉合计越低越好，后者以音频视觉细节均值越高越好，判断模型沿用基座做法以 GPT-4.1 保证可靠，参评模型从 3B 到 30B-A3B 以及闭源系列不等，规模与因果流式等条件并不完全对齐，解读时需结合规模与基准特性。

为对照对话描述总体水平，下表精简保留主要基线与可运行策略的总体分数，总体列同时包含说话人归属与话语转录两项，数值越大越好，列数遵循原表未新增无来源列，规模列保留以提示公平性差异，表后将结合单镜头与多镜头与极难子集展开趋势与代价分析。

| Model | Size | Overall (REF \| ASR) |
| --- | --- | --- |
| Gemini-2.5-Pro | - | 63.6 \| 74.8 |
| Gemini-3-Pro | - | 63.1 \| 71.0 |
| AVoCaDO | 7B | 38.7 \| 51.7 |
| Qwen3-Omni-Captioner | 30B-A3B | 43.9 \| 58.8 |
| DiaDem (Ours) | 7B | 65.9 \| 79.3 |

从精简总体看，人类平均达 97.9 与 97.1 遥遥领先，闭源系列约 63 与 71 至 74 之间，开源此前最强约 43.9 与 58.8，基座为 38.7 与 51.7，本模型达 65.9 与 79.3，相对最强闭源分别高出 2.3% 与 4.5%，单镜头与多镜头均保持领先。闭源系列大幅领先此前全部开源模型，其中 30B-A3B 系列在开源中居前，基座因整体视听描述能力居中。代价在原文完整 Table 1（本精简表未列出）的 3 人以上与重叠语音子集中仍略逊于闭源，说明极难条件下的归属与转录仍是主要短板，且与人类平均仍有明显差距，开放与闭源鸿沟虽缩小但未消除。

为验证对话提升是否损伤整体质量，下表精简展示整体描述的合计与均值，合计为遗漏加幻觉越低越好，均值为音频视觉细节平均越高越好，保留基线与本模型的可运行对照，列数遵循原表未新增无来源列，表后将说明改进是否伴随权衡与代价。

| Model | Total ↓ | Avg. ↑ |
| --- | --- | --- |
| Gemini-2.5-Pro | 31.3 | 72.6 |
| Gemini-3-Pro | 35.6 | 73.2 |
| AVoCaDO | 37.3 | 73.2 |
| DiaDem (Ours) | 36.5 | 75.6 |

从精简结果看，本模型合计 36.5 优于基座 37.3 但仍逊于闭源 31.3 与 35.6，均值 75.6 高于最强闭源 73.2 与基座 73.2，在用户生成内容基准上相对最强闭源高出 2.4%，表明对话增强未损伤其他维度并在细节均值上领先，但遗漏幻觉合计并非最优。需要区分自动裁判与人工判断，整体质量依赖模型打分，原文未报告方差与置信区间，也未系统统计失效案例，解读时需逐格核对方向与规模差异。

补充来看，解读需同时考虑规模差异与基准特性，总体领先并不意味着极难子集同样最优，逐格核对方向与条件仍是公平比较的前提。

### 分阶段与对话奖励设计的增益分解

为分解训练贡献，下表完整呈现基座加监督加两阶段强化的总体对话分数与整体质量，总体越大越好，合计越低越好，均值越高越好，保留基座监督与各强化变体的可运行对照，便于归因增益来源与代价及缺失消融。

| DiaDem- Model Bench | SALMONN-2 testset ↓ | UGC- VideoCap |
| --- | --- | --- |
| AVoCaDO (base model) 38.7 \| 51.7 | 37.3 | 73.2 |
| Staged Post-training Recipe |  |  |
| + SFT 59.3 \| 74.0 | 42.0 | 74.8 |
| + GRPO-Stage-1 64.7 \| 77.6 | 38.4 | 74.7 |
| + GRPO-Stage-2 (DiaDem) 65.9 \| 79.3 | 36.5 | 75.6 |
| GRPO Variants |  |  |
| + GRPO w/o staged training 64.5 \| 78.2 | 37.5 | 74.8 |
| + GRPO w/o easy filtering 63.2 \| 78.2 | 37.7 | 74.5 |
| + GRPO w/o dialogue reward 60.1 \| 74.3 | 37.0 | 75.2 |
| w/o GRPO |  |  |
| + SFT using GRPO data 59.2 \| 73.6 | 42.4 | 75.0 |

监督阶段带来最大单步跃升，基座总体 38.7 与 51.7 经监督后达 59.3 与 74.0，第一阶段强化后达 64.7 与 77.6，第二阶段达 65.9 与 79.3，合计由 37.3 先升至 42.0 再回落至 38.4 与 36.5，均值由 73.2 升至 74.8 再到 74.7 与 75.6。原文假设监督覆盖了早期强化增益导致测试集退化，原论文无强化监督版本为 41.4 与之接近。变体中无分阶段为 64.5 与 78.2，无过易过滤为 63.2 与 78.2，无对话奖励为 60.1 与 74.3，均低于完整两阶段，而用强化数据再做监督仅得 59.2 与 73.6，证明增益来自奖励与分阶段而非数据量。

为验证奖励改进，下表对比问题奖励与增强奖励在两阶段的表现，指标方向与上表一致，总体越大越好，合计越低越好，均值越高越好，保留两阶段的可运行对照，便于判断奖励设计是否稳定带来对话与整体双重增益。

| DiaDem- Model Bench | SALMONN-2 testset ↓ | UGC- VideoCap |
| --- | --- | --- |
| GRPO w/ the problematic dialogue reward in AVoCaDO |  |  |
| Stage-1 63.5 \| 76.9 | 40.1 | 74.6 |
| Stage-2 63.7 \| 77.2 | 37.1 | 74.9 |
| GRPO w/ our enhanced dialogue reward |  |  |
| Stage-1 64.7 \| 77.6 | 38.4 | 74.7 |
| Stage-2 (DiaDem) 65.9 \| 79.3 | 36.5 | 75.6 |

增强奖励在两阶段均稳定占优，第一阶段总体 64.7 与 77.6 高于问题奖励 63.5 与 76.9，第二阶段 65.9 与 79.3 高于 63.7 与 77.2，合计 38.4 与 36.5 优于 40.1 与 37.1，均值 74.7 与 75.6 优于 74.6 与 74.9。裁判稳健性方面，以 Qwen3-VL-32B 替换闭源解析与判断后绝对分数小幅波动但排序基本不变，REF 相关达 0.995，ASR 相关达 0.983，200 例人工 5 级打分相关达 0.994 与 0.982，人工 5 级按准确率高于 95%、80%、60%、40% 与不高于 40% 划分，多裁判聚合可缓解单模型偏置但增加计算成本，原文未消融窗口阈值与非对话比例。

总体看，监督奠定基础而强化负责精修，奖励改进在两阶段均带来对话与整体双重增益，裁判替换试验说明排序稳健而数值不可跨裁判直接比较，缺失的窗口与比例消融仍有待后续补足。

### 适用边界复现核对与工程选型

假设边界首先来自数据与裁判，每段不超过 20 s 以保证高分辨率与帧率，3 人共识加资深复核保证标注质量，但短片段假设未验证长视频部署，依赖闭源解析与判断带来成本偏置与可复现性风险，绝对分数会随裁判波动，排序虽稳但不可直接跨裁判比较数值。原文未披露音频采样与特征规格，也未给出延迟吞吐与显存，失效集中在 3 人以上、重叠语音、面部过小与声画错位，表明极难归属仍需未来补强。

定性示例显示本模型能同时给出正确归属与精确转录并保留其他视听细节，右栏 4 个代表性难例则为多人多可见人物、时间重叠语音、面部区域过小以及画外说话人与可见人物错位，前两者常见但后两者较少被关注，却同样频繁导致现有模型误述，可为后续稳健描述提供方向。复现核对需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行，论文仅给出项目页链接，原文未披露三者的具体状态，补充材料提及标注细节、匹配实现、指标对比、视频来源、奖励函数与定性对比，但本次未获全文。

复现需确认场景切分工具、说话人数与语种过滤阈值、合成提示、难度划分标准、高难度加倍比例以及清单与长度正则权重，缺失处无法依据原文配平。工程选型上，若首要目标是对话准确且需 7B 可部署规模，本模型在总体与均值上已超越闭源并保持通用质量，可优先考虑并保留非对话数据以防退化。若场景集中于 3 人以上或重叠语音等极难条件，闭源仍略优，需权衡规模成本与精度，可考虑多裁判聚合提升稳健性。试听时建议对照项目演示页中的基线现象观察归属与转录差异，不虚构听感，任何最优断言都应限定在已展示列与已核对方向内。

补充来看，短片段假设与闭源依赖共同构成主要边界，前者限制长视频推广，后者带来成本与复现风险，未来补强应优先聚焦极难归属情形。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长步长码率通道特征维度前瞻延迟与实时系数
- **训练与评测数据**：训练用 70,000 条对话感知描述加 15,000 条非对话描述共 85,000 条监督数据，强化学习用 3,000 条人工标注对话，评测用 1,039 段不超过 20 s 的电影与用户生成内容片段
- **算力与训练耗时**：原文未披露训练所用 GPU 或 TPU 型号数量与训练步数耗时
- **核心超参数与配置**：监督微调基于 AVoCaDO 7B，强化学习采用分组相对策略优化与难度划分两阶段训练，对话奖励为 REF 与 ASR 之和并结合清单与长度正则，原文未披露学习率批量窗口阈值截断与散度权重具体数值
- **推理速度与部署开销**：原文未披露推理延迟吞吐显存参数量与实时系数等部署开销
- **开源产物与协议状态**：论文给出项目页链接，原文未披露代码权重数据与演示的具体公开下载与运行状态
- **附录与补充材料要点**：原文提及补充材料含匹配实现细节指标对比标注流程视频来源奖励函数与定性对比，原文未披露具体内容

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3456`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3456) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/1522.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：7B模型在DiaDemBench上REF65.9、ASR79.3超越Gemini系列最强值并在通用基准保持领先。

- 核心优势：提供SFT、两阶段GRPO、分阶段过滤与去对话奖励的完整直接消融及增强奖励对照。

- 核心优势：给出归一化编辑相似度、自适应合并动态规划与GRPO裁剪目标的完整形式化定义。

- 主要短板：训练奖励与评测解析均依赖Gemini同系模型，困难划分仍落后且人工验证缺置信区间。

- 主要短板：合并窗口W、相似阈值γ与难度划分阈值及学习率批量硬件等关键配置未在正文披露。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
