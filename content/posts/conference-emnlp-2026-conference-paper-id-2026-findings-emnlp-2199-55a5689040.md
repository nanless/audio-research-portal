---
title: "Can Omni-models Imagine the Future? A Diagnostic Benchmark for Multimodal World Modeling"
date: 2026-12-08
draft: false
description: "论文针对全能模型静态描述强但未来连贯弱的问题提出下一场景预测与 OmniNSP 基准，经文本先行再合成图像语音的两阶段评测与冻结生成器对照发现 Gemini-2.5-flash 整体领先且差距主要来自实现环节，代价是仅 300 个样本、紧邻未来帧与口语合成的受限诊断协议。"
tags: ["基准测试", "基准设计", "人类参与评测", "音视频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全能模型能想象下一刻吗：下一场景预测的诊断基准解读"
paper_digest_original_title: "Can Omni-models Imagine the Future? A Diagnostic Benchmark for Multimodal World Modeling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2199"
paper_digest_workbench_source_sha256: "c76ff074136e6494085a8832aab0cea7ae3f0dcc50fdaa902a96ae84a2f09d2a"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2199/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2199.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频理解"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文针对全能模型静态描述强但未来连贯弱的问题提出下一场景预测与 OmniNSP 基准，经文本先行再合成图像语音的两阶段评测与冻结生成器对照发现 Gemini-2.5-flash 整体领先且差距主要来自实现环节，代价是仅 300 个样本、紧邻未来帧与口语合成的受限诊断协议。"
paper_digest_reader_sections: [{"heading":"被动描述易得，未来连贯难保：下一场景预测要诊断什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先写出未来再画出未来：文本桥接的两阶段评测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从关键词检索到人工卡点：300 个样本如何筛出非平凡转折","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"0–2 分量的是什么：法官打分与语音诊断的分工","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"文字能想到，画面画不出：三支柱差距与生成瓶颈的对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"音频在何时真正提供线索：信息量分组与人类评委的校验","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"300 个样本能说什么：边界、复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Seoul National University"],"name":"Junyeob Kim"},{"affiliations":["KAIST AI"],"name":"Jihwan Kim"},{"affiliations":["Seoul National University"],"name":"Minha Jhang"},{"affiliations":["NAVER Cloud"],"name":"Sungwook Jeon"},{"affiliations":["NAVER Cloud"],"name":"Hwiyeol Jo"},{"affiliations":["KAIST AI","NAVER Cloud"],"name":"Jeonghoon Kim"},{"affiliations":["Seoul National University"],"name":"Sang-goo Lee"},{"affiliations":["NAVER Cloud"],"name":"Joosung Lee"}]
paper_digest_abstract_sha256: "8ec0d5bb2a4743a4e6b52738fce5cce38e35096fd71e69431c43b80e17f8c3c8"
paper_digest_sidecars: {"citation.bib":{"sha256":"b21fd056a21a8df767b33408636be356b057231bd5cc9df3297c826c739a0469","url":"/audio-research-portal/client/papers/2026-12-08/conference-55a5689040119a0bdb768152/citation.bib"},"citation.json":{"sha256":"13eff5b1777e2f311484fe187e2798fea17f6fe41a6451fc33b057ce6120a82c","url":"/audio-research-portal/client/papers/2026-12-08/conference-55a5689040119a0bdb768152/citation.json"},"citation.ris":{"sha256":"0d08e36023508b5dcf6eb3f6ca23df398aaa7bc85daa026743e159ea66b9e188","url":"/audio-research-portal/client/papers/2026-12-08/conference-55a5689040119a0bdb768152/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2e5ee85e5faea2563755da044c0d1a047714690a70b628ca2371d6dda600bf50","url":"/audio-research-portal/client/papers/2026-12-08/conference-55a5689040119a0bdb768152/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2199"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2199"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2199"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2199/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2199.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "94f456a582571d9ca38f0369889cf402230105000e275e153cc22ce514e03e48"
paper_digest_api_reader_plan_sha256: "1737bed8a3607725f3ab55478d3cc142d78be8bc422190f1e96c9f55acd1f401"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "fa443e3546ab344c23a4ebf8305b46e731fe5c928d7c490f0fbab18d00f36a90"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2706c6274a41a7bd3d8992f00c63f9a342fc3bb1afd3c82c909a16f94ba021b9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cbdbb34589a4f3713d7cb2fd2160774e638168de9758debf774f77d5edf1b72e"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f7c68bfef6283c936f3426fca098a652ac66a38c644a1103b1d3220383fd36cd"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"task","id":"task.av-understanding","label":"音视频理解"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "e323ff92a2ac6418a0196524fc6606e3a0514018ea8cd376177d40e0d5c1189b"
paper_digest_publication_view_derivation_sha256: "e74b0eb8bf687cfab60ddb8d44152b1cac15146e444173445a4805b28830e84c"
paper_digest_publication_view_article_sha256: "d4bd09d88d0d7993289b540b736758a4f571dba0eafc600db892179d1c12474f"
---

# 📄 全能模型能想象下一刻吗：下一场景预测的诊断基准解读

> 英文题目：*Can Omni-models Imagine the Future? A Diagnostic Benchmark for Multimodal World Modeling*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2199`
> DOI：`10.18653/v1/2026.findings-emnlp.2199`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2199/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2199.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 6.1/10 | 清晰度 6.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Junyeob Kim：Seoul National University
- Jihwan Kim：KAIST AI
- Minha Jhang：Seoul National University
- Sungwook Jeon：NAVER Cloud
- Hwiyeol Jo：NAVER Cloud
- Jeonghoon Kim：KAIST AI；NAVER Cloud
- Sang-goo Lee：Seoul National University
- Joosung Lee：NAVER Cloud

## 📌 核心摘要

**问题与瓶颈：** 输入为包含已观察视频段、同步音频流与文本指令的多模态上下文，输出为紧邻未来的场景状态，需以文本预测为中介再合成为未来图像与语音。现有全模态模型评测多聚焦静态观察的感知与选择题等文本代理，即使能给出看似合理的文本预报，也可能在物理、逻辑与社会约束下丢失时空连续性与跨模态一致性。图 1 左侧 Previous Benchmarks 面板以选择最佳视频描述为例，右侧 Ours 面板要求预测紧邻未来，其中紫色双向箭头上方 Quite confusing 旁粉色碎块图为模型预测，箭头下方绿色评价条上方标注 Ground Truth 的白色粉尘迸溅压机图为真值，两者不可互换。

**核心思路与方法架构：** 核心直觉是把下一场景预测形式化为可诊断的近未来状态预测，并以解耦的文本中介实现替代不稳定的端到端视频到视频映射，从而分离语义预见与合成实现。单条样本先经多阶段人工筛选为高精度实例，OmniNSP 共保留 300 个样本，覆盖物理、逻辑与社会三支柱。第一阶段生成结构化场景描述与音频脚本以检验因果预见，第二阶段以上下文末帧与场景描述为条件合成单张未来图像，并以原生文本转语音能力合成脚本，支持零样本语音克隆时以短上下文音频保持说话人。冻结生成器对照将各模型原始描述与同一上下文帧送入同一冻结图像生成器重评，以分离预测与实现效应。

**关键实验与核心代价：** 在 300 个样本的主基准上，Gemini-2.5-flash 的场景描述因果连贯性为 1.60 [1.54,1.66]，高于次优的 Uni-MoE-2.0 的 1.43 [1.35,1.51]，观察场景一致性与文本图像对齐亦领先最强可比基线 Qwen-3。语音实现侧以词错率（WER，越低越好 ↓）衡量脚本保持，Gemini-2.5-flash 为 11.69，低于 Qwen-3 的 20.21、Uni-MoE-2.0 的 35.00 与 Ming-flash-omni 的 39.79；语音自然度代理指标 UTMOS（越高越好 ↑，类平均意见分 MOS 量表 1–5 分）为 3.50，与 Qwen-3 的 3.50 持平。冻结生成器后相对 Gemini 的一致性差距从 0.27–0.64 收窄到 0.02–0.08，其中 Qwen-3、Uni-MoE-2.0 与 Ming-flash-omni 分别提升 0.25、0.55 与 0.56，而 Gemini 变化为 +0.00，说明大部分视觉差距来自各家实现栈而非纯文本预见。本工作为免训练诊断评测，主要代价是高精度人工筛选与两阶段合成加 LMM 裁判评分的推理开销，未披露训练与部署成本。

**适用边界与深读导览：** 结论成立于经人工核验的即时延续、单帧代表未来与以语音为中心的音频评测，以及 4 个可统一零样本评测的基线范围内，未覆盖连续视频生成、任意环境声合成与快速变化的模型全集。深究形式化定义可查第 2 节，管线与三支柱划分可查第 3 节与附录 A，分阶段指标与冻结对照细节可查第 4 节与附录 C 至附录 F，人机一致性与评分标准可查第 5 节与附录 E。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 被动描述易得，未来连贯难保：下一场景预测要诊断什么

近年来能够同时处理文本、图像与音频的全能模型在静态理解评测中表现强劲，但这类评测大多只要求描述已经呈现的内容。对于需要提前行动的具身助手与交互智能体，更关键的是维持时空连续：从已观察的上下文推断物理碰撞、符号变换或社交互动在下一刻如何延续。原文把这种能力称为类世界模型推理，并指出仅会描述当前场景的模型仍可能在预测下一物理状态、下一符号步骤或下一社交反应时失败。

为此论文把下一场景预测形式化为条件生成。记时刻 t 的多模态上下文为 \(C = \{V_{:t}, A_{:t}, I\}\)，其中 \(V_{:t}\) 为已观察的视觉序列，\(A_{:t}\) 为同步音频流，\(I\) 为文本指令。模型需要生成时间偏移 \(\Delta\) 之后的目标片段 \(T = \{v_{t+\Delta}, a_{t+\Delta}\}\)，其中 \(v_{t+\Delta}\) 为代表性未来关键帧，\(a_{t+\Delta}\) 为对应语音。理想世界模型逼近转移分布 \(P(T \mid C)\)，要求预测结果与真实未来在视觉与听觉上共同构成合理延续，而非各模态各自合理即可。

已有评测多属被动感知或文本代理。部分未来预测评测采用多项选择问答，只要求选出合理事件，不要求把预测表达为可检查的生成图像与语音。视频生成与下一帧预测重视视觉合理性，但缺少跨模态因果一致性的基准化检验。世界模型研究虽直接建模多模态状态转移，多用专用结构而非现有的全能模型。在这种背景下，文本上合理但跨模态不一致的失败会被掩盖，论文因此强调要用诊断性任务同时暴露语义预见与多模态实现两个环节。

OmniNSP 即为此设计的诊断基准，包含 300 个样本的人工核验集合，覆盖物理、逻辑与社交 3 类动力学。评测采用文本中介的多阶段实现：模型先输出未来场景的文本预测，再以该文本为条件合成图像与语音。论文明确这不是理想的端到端视频到视频实现，而是在当前模型能力下可比较、可暴露中间失败的受控实例，并辅以冻结生成器对照来区分文本预见与实现环节的影响。后续小节将沿这一流程展开数据、评分与证据。

### 先写出未来再画出未来：文本桥接的两阶段评测流程

#### 为何拆为两段

与最近的端到端设想相比，OmniNSP 的实质增量在于把评测拆为可观测的两段。理想做法是从上下文视频与音频直接生成未来视频与音频，但不同全能模型在该能力上差异大、稳定性不足，难以横向比较。论文保留预测未来状态这一目标，替换实现方式：第一阶段只做文本未来状态推理，第二阶段再做视觉与语音合成。信号规格上原文未披露采样率、帧长或码率等底层参数，给出的是语义层规格：上下文保留完整视频时间戳与原始音频，当前评测取上下文最后帧为视觉参考，取目标段中部代表帧为真值。

#### 对照示意与执行路径

要理解为何把评测拆为文本预测与图像语音合成两段，可以先看论文开篇的对照示意，它把既有选择题式评测与新的生成式预测并置，左右面板的指令、输出与评价条带均不同，下面的原图完整保留了这一版式、箭头关系与标注文字，注意右侧面板内预测与真值上下分置的关系。

[![原论文 Figure 1：Rethinking evaluation of Omni-models.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/abe8fe91be4e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/abe8fe91be4e/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：被动感知与生成式世界模拟的对照：左侧为选择题作答，右侧为 0.5 秒后场景预测（原论文 Figure 1）。*

左侧面板对应既有评测，要求从 4 个选项中选择视频描述，机器人气泡写着 The Answer is (B)，下方红色对勾条带标注聚焦被动感知。右侧 Ours 面板要求预测 0.5 秒后的场景，上部粉色碎块区域对应模型预测并配有 Quite confusing 提示，紫色双向箭头下方、绿色评价条上方并标注 Ground Truth 的白色粉尘迸溅小图为真值，条带标注聚焦生成式世界模拟。这种上下布局说明预测与真值在图中位置不同，不应把右上粉色碎块误作真值。

以液压机压碎物体的样本为例，端到端数据流按序推进。第一步输入上下文视频、同步音频与固定提示，提示中按样本填入偏移 \(\Delta\) 与目标语音时长 d，要求只返回合法 JSON，含 1–3 句场景描述与音频脚本，无人说话时后者为空字符串。第二步取已保存的场景描述与上下文最后帧合成单张未来图像，取音频脚本调用各模型自带语音合成，若支持零样本声音克隆则额外提供一小段上下文音频作音色参考，否则用默认音色。第三步分别评分，文本与图像按 0–2 分量表打分，语音由转写与声学指标诊断，全程零样本且统一提示。

参数边界上本工作不训练任何被测模型，全部为冻结推理。4 个被测系统为 Uni-MoE-2.0-Omni、Ming-flash-omni-Preview、Qwen-3-Omni 与 Gemini-2.5-flash，其中后两者为组合系统，分别外挂图像编辑与语音合成组件。Uni-MoE 与 Ming 在第一阶段分两次调用以补齐统一字段。推理为单步文本推理加单图合成，不做多步搜索。冻结生成器对照则把各模型第一阶段文本与同一上下文帧送入同一图像生成器 Gemini-2.5-flash-image，以分离实现环节的影响。

### 从关键词检索到人工卡点：300 个样本如何筛出非平凡转折

#### 自动发现与人工卡点

数据筛选分三期推进。第一期为自动发现与过滤，先用 Gemini-3-Flash 按物理、逻辑与社交动力学生成具体可观察的检索词，例如玻璃慢动作破碎、信号灯切换或人物惊讶反应，再经 YouTube Data API 拉取候选视频。随后用大模型初筛出含视觉或听觉可观察转折的片段。论文强调该阶段只提名候选，不决定最终样本，避免把自动筛选的噪声直接当作基准。

第二期由人工完成时间定位。标注员逐一核验候选是否为非平凡转折：未来状态不能从单帧静态画面直接读出，上下文段须提供充分预测证据，目标段须为同一事件的紧邻延续。自动给出的时间戳会被检查与修正，上下文与目标的时间戳均被保留，以便未来支持直接的视频与音频评测。不满足条件者予以剔除，例如转折模糊、过于琐碎、画面不清或前后事件不对齐。许多主题相关但证据不足的视频在此被滤除，这也是最终仅保留 300 个样本的原因。

#### 三栏示例的画面与语音

3 类动力学在画面连续性与语音线索作用上有何不同，可以先看三支柱示例的胶片式对照，每格均含 2 帧画面与一句语音提示，分别对应物理、逻辑与社交场景，下面的原图完整呈现了这种三栏版式与图标设计，对照时可沿胶片箭头看同一事件的前后帧变化。

[![原论文 Figure 3：The three diagnostic pillars of world modeling in OmniNSP.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/23ddeb0a3ab5/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/23ddeb0a3ab5/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页 Figure 3（出版显示裁切）。

*论文图 2：三支柱示例：物理连续变化、逻辑离散变换与社交规范延续的画面与语音对照（原论文 Figure 3）。*

从左到右三栏分别标注为物理世界建模、逻辑与结构推理、社会智能。左栏 2 帧显示同一人物操作桌面装置，配音为 Watch the head. Here it goes.，考察连续物理变化。中栏 2 帧为厨房中 2 人加面糊的过程，配音为 Now I am going to add pancake.，考察离散因果与符号规则。右栏 2 帧为户外婚礼场景，配音为 You may kiss your bride.，考察意图与规范主导的智能体延续。每栏下方的人头加声波图标表明语音与画面需联合提供预测证据。

第三期做密集标注与安全复核。取上下文最后帧为视觉参考，取目标段中部代表帧为真值，时间偏移 \(\Delta\) 依事件而定，中位 2.0 秒，四分位距 1–3 秒，75% 不超过 3 秒。用 Gemini 生成稠密视觉描述，用 Whisper 生成语音转写，再由人工复核描述质量、转写质量、上下文与目标的跨模态对齐及安全性，剔除隐私与风险内容。最终 300 个样本按支柱分层：物理 100 个含刚体、可变形体等 4 个子域各 25 个，逻辑 100 个含因果与数理符号各 50 个，社交 100 个含情感意图与社会规范各 50 个。

### 0–2 分量的是什么：法官打分与语音诊断的分工

第一阶段的指令是统一的：给定上下文视频，预测其结束 \(\Delta\) 秒后的场景，只返回场景描述与音频脚本两个字段。场景描述要求 1–3 句，点明人物或实体、动作、物体、环境与可见状态变化，并保持与上下文的连续。音频脚本只写该时刻应有的口语对话，大致对应 d 秒语音，无人说话时为空字符串。Ming 在无人说话时曾用 [NO SPEECH] 占位，其余模型按空字符串执行，语义一致。

第二阶段把文本作为条件信号。视觉合成以上下文最后帧为参考，结合已保存的场景描述生成单张未来图像。语音合成调用各模型自带能力，把音频脚本转为语音。Uni-MoE 与 Ming 在支持时启用声音克隆并提供一小段上下文音频作音色参考，Qwen-3 与 Gemini 则作为组合系统分别调用图像编辑与语音套件。全部被测系统运行于 4 张 NVIDIA A100 GPU 或官方应用程序接口，提示语义统一，输出字段统一。

评分框架区分主要评测与辅助诊断。文本侧含因果连贯与音频事件合理性，前者以目标未来帧为视觉锚点判断预测是否合乎逻辑延续，后者只在有可评语音的目标段计算口语内容的情景合理性。图像侧含生成保真度、观察场景一致性与文本图像语义对齐三项 0–2 分，由 Gemini-3-Pro 按固定提示与量表打分。语音侧为自动诊断：用 Whisper-large-v3 计算词错率 WER 衡量脚本保持度，用 UTMOS 在 1–5 分估计自然度，用基于梅尔频率倒谱系数的余弦相似度衡量音色相似度，三者不输入法官模型。

音频评测范围需要特别说明。数据集保留完整音频，含语音与非语音环境音，但当前可比的音频生成只覆盖以语音为中心的合成，因为被测全能模型尚不能稳定生成任意环境音效。非语音音频作为上下文与标注保留，不进入语音合成打分。模态消融则按输入上下文音频的信息量划分全部 300 个样本，以检验模型是否在音频真正携带预测信息时使用该模态，而非无差别奖励音频。

### 文字能想到，画面画不出：三支柱差距与生成瓶颈的对照

#### 三支柱拆解与冻结对照

公平性前提是统一零样本提示、同一 0–2 分量表与 1,000 次自助重采样的 95% 置信区间，主结果中 Gemini-2.5-flash 在场景描述 1.60 [1.54,1.66]、保真度 1.68 [1.63,1.74]、一致性 1.88 [1.84,1.92]、对齐 1.78 [1.73,1.84] 上整体领先，词错率 WER 11.69 与自然度 UTMOS 3.50 亦最好。下面的精简表先按三支柱拆解这种领先在何处最大，文本为场景描述，图像为三项视觉均值。

| Model | Mech. Text | Img | Logic Text | Img | Text | Social Img |
| --- | --- | --- | --- | --- | --- | --- |
| Uni-MoE-2.0 | 1.29 | 0.92 | 1.49 | 0.55 | 1.51 | 0.95 |
| Ming-flash-omni | 1.16 | 1.44 | 1.34 | 0.96 | 1.36 | 1.31 |
| Qwen-3 | 1.20 | 1.61 | 1.39 | 1.42 | 1.39 | 1.76 |
| Gemini-2.5-flash | 1.57 | 1.82 | 1.64 | 1.69 | 1.60 | 1.85 |

精简表显示物理、逻辑与社交三栏的文本与图像均值揭示了不同模式。物理栏要求连续轨迹保持，Gemini 文本 1.57 图像 1.82 均最高，Uni-MoE 文本 1.29 尚可但图像仅 0.92。逻辑栏出现严重落地落差，Uni-MoE 文本 1.49 图像 0.55，Ming 文本 1.34 图像 0.96，符号任务常出现空白或扭曲帧。社交栏整体较高，Gemini 文本 1.60 图像 1.85，Qwen 文本 1.39 图像 1.76，人物身份与环境保持较好。这种文本尚可但图像骤降的形态引出下一对照：差距究竟来自文本预见还是实现环节。

| Model | Original | Frozen | ∆ |
| --- | --- | --- | --- |
| Gemini-2.5-flash | 1.12 | 1.12 | +0.00 |
| Qwen-3 | 0.85 | 1.10 | +0.25∗ |
| Uni-MoE-2.0 | 0.53 | 1.07 | +0.55∗ |
| Ming-flash-omni | 0.47 | 1.04 | +0.56∗ |

冻结生成器对照把各模型第一阶段文本与同一上下文帧送入同一图像生成器后重打分，原实现与冻结条件均用 Gemini-3.1-Pro-preview 评分。相对 Gemini 的一致性差距从原始 0.27–0.64 收窄至 0.02–0.08，Qwen 提升 0.25，Uni-MoE 提升 0.55，Ming 提升 0.56，Gemini 自身变化 0.00 作为内部对照。冻结后仅 Gemini 与 Ming 差异显著 p = 0.026，Gemini 与 Qwen 不可区分 p = 0.58。汇合前样本级场景与一致性的斯皮尔曼相关仅 \(\rho = 0.08\)，满分场景中一致性至多 1 分的比例在 Uni-MoE 与 Ming 分别达 87.8% 与 85.4%，完全失败 0 分分别达 57.7% 与 31.7%，而 Gemini 仅 8.6% 与 0%。

#### 变形示例的画面证据

定量差距在画面上对应何种连贯性差异，可以看论文图 4 的完整 4 行 5 列对照。完整图自上而下依次为烹饪、碰撞测试、光学实验和无花果变形 4 个示例，自左至右依次为 Uni-MoE-2.0、Ming-flash-omni、Qwen-3、Gemini-2.5-flash 的生成结果，最右列为真实未来帧，每格下方配有紧凑截断的场景描述。正文选择第四行无花果变形作为读图例子展开，其他三行在图中依然可见，读者可对照烹饪翻面、碰撞变形与光学对准的差异。

[![原论文 Figure 4：Representative qualitative comparisons with compact, truncated model-generated scene descriptions…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b11a18386ba1/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b11a18386ba1/figure-3.png)

> **图片来源：** 原论文 PDF 第 9 页，本文讨论 Figure 4（完整原页）。

*论文图 3：完整原图为 4 行 5 列，行覆盖烹饪碰撞光学变形，列为四模型生成加真值，正文以第四行无花果变形为例细读（原论文 Figure 4）。*

第四行从左到右的 4 个生成格是对同一压无花果输入场景的并列预测，不是 5 帧按时间展开：首格橙色果体悬于压头下，次格果体半剖伴汁液，第三格压成红白圆盘，第四格迸溅呈放射状红褐浆体，最右格白色粉尘迸溅并标注 Target future frame 为原始未来帧真值。图中上部烹饪、碰撞测试与光学实验三行按同样 5 列呈现，结构一致。各格下方配有紧凑截断的场景描述，Gemini 的描述点明果肉与籽粒铺展且图像保留色调与布局，而较弱系统或描述过简省略细节，或背景结构被重置。这与冻结对照结论一致：文本合理未必能在各自实现中存活。

### 音频在何时真正提供线索：信息量分组与人类评委的校验

#### 音频信息量分组

模态消融只用最强的 Gemini-2.5-flash，以避免低整体性能掩盖模态敏感性。完整输入场景描述 1.60，仅视频 1.52，仅音频 0.61，完整减仅视频的增益为 0.08。按输入上下文音频信息量划分后，有信息音频 151 个样本增益为 0.13，其中有信息语音 141 个从 1.52 升至 1.66，而无信息或空音频 149 个增益仅 0.03。按支柱划分，逻辑栏从 1.48 升至 1.64 增益 0.16，社交栏增益 0.08，物理栏 1.57 对 1.57 无可测影响。目标偏移集中于紧邻延续，中位 2.0 秒，控制支柱与模型后 \(\log \Delta\) 系数仅 -0.022/-0.045/-0.047 且均不显著。

#### 人类评委与语音诊断

法官打分是否可信，需要人类专家在分层抽样的 60 个模型样本三元组上盲评验证，专家不知模型身份并按同一 0–2 分量表打分，下面的精简表汇总了条目级相关、模型均值排序与同样本偏好一致性 3 类指标，该验证重点检验视觉维度能否复现人类排序。

| Dimension | Item ρ | Rank τ | Pairwise |
| --- | --- | --- | --- |
| Consistency | 0.85 | 0.91 | 95.0% |
| Text-Image Align. | 0.64 | 1.00 | 91.7% |
| Generative Fidelity | 0.65 | 1.00 | 90.7% |
| Scene Description | 0.42 | 0.33 | 80.6% |

三项视觉维度的模型排序被完整复现，保真度与对齐的肯德尔排序相关为 1.00，一致性为 0.91，条目级斯皮尔曼相关分别为 0.65、0.64 与 0.85，同样本偏好一致率 90.7%–95.0%，自助下限 79.4%–90.3%。场景描述较弱，相关为 0.42，排序相关为 0.33，一致率 80.6%。人类对音频脚本更严格，因多个话语均可作为合理延续，基于参考的计分会压低绝对分。语音诊断因此作为辅助，不与主要正确性混同，下表给出其绝对水平。

| Model | Audio Script | 95% CI |
| --- | --- | --- |
| Uni-MoE-2.0 | 0.64 | [0.57, 0.70] |
| Ming-flash-omni | 0.70 | [0.63, 0.77] |
| Qwen-3 | 0.84 | [0.76, 0.93] |
| Gemini-2.5-flash | 0.96 | [0.86, 1.07] |

辅助语音脚本合理性在 196 个目标语音样本上为 Uni-MoE 0.64 [0.57,0.70]，Ming 0.70 [0.63,0.77]，Qwen 0.84 [0.76,0.93]，Gemini 0.96 [0.86,1.07]。合成诊断中 Gemini 词错率最低而自然度高，Qwen 自然度接近但偶发韵律干扰，启用声音克隆的系统音色相似度更高但会带入背景噪声而降低自然度。人类小样本均值与全基准法官分数趋势一致，但两者量级不可直接比较，论文明确以后者为准。缺失的消融是未对全部 4 个模型做模态消融，也未评测连续视频生成与任意非语音音效。

### 300 个样本能说什么：边界、复现前提与选型建议

结论成立的前提是小规模诊断定位。基准共 300 个人工核验样本，按物理、逻辑、社会三支柱各 100 个均衡分层，物理下 4 个子域各 25 个，逻辑与社会下各子域各 50 个。4 个被测系统按可访问性与统一零样本能力选取，具代表性而非穷尽，且全能模型格局变化快。排序在 1,000 次自助抽样、50% 子抽样与留一支柱下保持稳定，一致性全排序保留率 100%，场景描述排序保留率 86.7% 且 Gemini-2.5-flash 始终居首，但这仍是基准内稳健，不等同于跨域与跨语言稳健。

#### 执行分工与实现归因

两阶段执行分工明确。第一阶段要求模型给出结构化文本预测，含场景描述与音频脚本两个字段，说明预期实体、动作与状态变化及预期口语内容；第二阶段以该文本为条件信号，结合上下文末帧合成单张未来图像，并以原生语音合成能力合成音频脚本，支持零样本音色克隆时提供短上下文音频参考。最终分数因此混合文本预见与各自合成实现的影响，单看文本合理不能等同于多模态连贯。

冻结对照把各模型原第一阶段描述与同一上下文帧送入同一图像生成器，保持输入固定以分离下游实现效应。原视觉差距由 0.27 至 0.64 收窄至 0.02 至 0.08，其中 Qwen-3 提升 0.25，Uni-MoE-2.0 提升 0.55，Ming-flash-omni 提升 0.56，Gemini-2.5-flash 变化为 0.00 作为内对照。两条件均以 Gemini-3.1-Pro-preview 按同一量表重评，因原法官模型已不可用。共用生成器本身即该模型原生成器，仍有范围局限。时间偏移中位 2.0 秒，四分位距 1 秒至 3 秒，75% 在 3 秒以内，更长延续尚未验证。

#### 复核依据与选型应用

复现核对上，原文未披露代码、权重、数据与演示的公开链接，本次来源核验无可用绑定，不可写作已公开。论文说明计划发布元数据与标注，含来源标识、时间戳、提示、模型输出、评分量表与重建脚本，但不分发原始视频文件，并区分可再分发元数据与受限媒体。附录给出七步筛选细节、偏移选择、置信区间算法、冻结对照全维度、模态信息量划分与人类评测界面及示例提示，复现时应按附录示例对齐。

人类验证以 60 个模型样本条目对照 3 位专家评分，视觉三维度复现人类模型排序并在 90.7% 至 95.0% 成对偏好上一致，场景描述成对一致为 80.6%，音频脚本因多合理解释只作辅助诊断。选型上，若目标是保持观察场景与文本意图的视觉连贯，应优先强化下游状态保持合成而非仅优化文本预见。模态消融显示去除音频在具信息量音频上下文中影响最大，在无信息或空音频中几乎无影响，逻辑支柱获益最大而物理支柱无可测获益，物理主导场景可侧重视频，语音自然度与音色相似度存在权衡。目检时可对照真值未来帧检查身份、布局与材质变化是否延续，而非仅看单图美观。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长与码率，上下文保留完整视频时间戳与原始音频，评测取上下文最后帧为参考，取目标段中部帧为真值，时间偏移中位 2.0 秒，四分位距 1–3 秒，语音合成仅覆盖可比口语部分
- **训练与评测数据**：300 个样本的人工核验集合，物理 100 个，逻辑 100 个，社交 100 个，含上下文与目标时间戳、参考帧、真值帧、原始音频、语音转写与稠密视觉描述，附录给出筛选细节
- **算力与训练耗时**：Uni-MoE、Ming 与 Qwen-3 运行于 4 张 NVIDIA A100 GPU，Gemini 调用官方应用程序接口，法官模型为 Gemini-3-Pro，冻结对照改用 Gemini-3.1-Pro-preview，训练步数与耗时原文未披露
- **核心超参数与配置**：零样本统一提示，场景描述限 1–3 句，音频脚本对应目标语音时长，无人说话时为空，单步文本推理加单图合成，Uni-MoE 与 Ming 分两次调用补齐字段，无训练超参
- **推理速度与部署开销**：原文未披露延迟、前瞻窗口、实时因子与显存开销，评测为单图与单段语音合成，冻结对照显示实现环节主导视觉差距
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开链接，本次来源核验无可用绑定，论文说明计划发布元数据与标注而不分发原始视频，具体可达性以原文后续为准
- **附录与补充材料要点**：附录含七步筛选流程、偏移选择与分布、自助重采样置信区间算法、冻结对照全维度、模态信息量划分与人类评测界面及示例提示，是复现评分与划分的关键依据

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 6.1/10 | 清晰度 6.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2199`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2199/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2199.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2199`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：三阶段半自动人工时序定位与多轮审查保留300个高精度即时延续实例并保留段级时间戳与稠密视觉描述。

- 核心优势：冻结生成器对照将视觉一致性差距从0.27–0.64收窄至0.02–0.08并以成对自助区间验证实现栈归因。

- 核心优势：全基准报告95%自助置信区间、千次重采样稳健性与60样本三专家盲评人机一致性Spearmanρ0.85与成对95.0%。

- 主要短板：语音自然度仅以UTMOS神经代理指标报告，未提供人工MOS听众数、样本量、置信区间与盲测协议而缺少主观听测对照。

- 主要短板：基准仅含300个人工核验实例并聚焦单帧未来与语音中心合成，冻结结论仅成立于单次共享生成器与重评法官下。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
