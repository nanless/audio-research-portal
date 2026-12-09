---
title: "SpokenUS: A Spoken User Simulator for Task-Oriented Dialogue"
date: 2026-12-06
draft: false
description: "论文以 52,390 个对话与 1,034 小时语音的 SpokenTOD 为基础，训练带说话时机判断的三模式 SpokenUS，在目标传达与人工听感上接近或超过更大通用语音模型，并证实跨轮、不流畅与插话会显著增加助手状态追踪难度，但结论限于英语与干净合成语音条件。"
tags: ["数据集", "数据集构建", "语音对话系统", "语音合成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "口语求助行为如何被系统化增强与模拟"
paper_digest_original_title: "SpokenUS: A Spoken User Simulator for Task-Oriented Dialogue"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.87"
paper_digest_workbench_source_sha256: "4d1382119d67ba6a45edece31b4fae9f55b77447f86c4d5602181fe31ed4964a"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.87/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.87.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以 52,390 个对话与 1,034 小时语音的 SpokenTOD 为基础，训练带说话时机判断的三模式 SpokenUS，在目标传达与人工听感上接近或超过更大通用语音模型，并证实跨轮、不流畅与插话会显著增加助手状态追踪难度，但结论限于英语与干净合成语音条件。"
paper_digest_reader_sections: [{"heading":"文本模拟器与通用语音模型为何测不出真实口语求助","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SpokenTOD 四类口语增强与大规模语音合成流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"SpokenUS 监听预写说话三模式与三头联合训练","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"目标覆盖与人工听感主结果及跨域泛化表现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"打断时机判断与口语行为对助手追踪的压力测试","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"英语单语与单合成后端的边界及复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jonggeun Lee"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Junseong Pyo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jeongmin Park"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yohan Jo"}]
paper_digest_abstract_sha256: "4d6aae3502268a6ed732bf0d1bd3a7b7e851105c9018e80575a6c185b900eb00"
paper_digest_sidecars: {"citation.bib":{"sha256":"1906bb90e849b31ce18be65dab5db67ea1c129be2ed0ad9c0867936095af73f7","url":"/audio-research-portal/client/papers/2026-12-06/conference-6279822ce57d429f79f93e3c/citation.bib"},"citation.json":{"sha256":"98e651cebc3877f6806b873ce0b089d5d447d05ad216c13bc3920a861a5377cd","url":"/audio-research-portal/client/papers/2026-12-06/conference-6279822ce57d429f79f93e3c/citation.json"},"citation.ris":{"sha256":"e84168e8091b61909548b20ace86e72ec562fd068c7449c16ea4d707a7b0dd1c","url":"/audio-research-portal/client/papers/2026-12-06/conference-6279822ce57d429f79f93e3c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"89c391cd84ea3e4abafe5697266b64ae41f97ae6cf4d6bb7efb7d3cc170fd26f","url":"/audio-research-portal/client/papers/2026-12-06/conference-6279822ce57d429f79f93e3c/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.87"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.87"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.87"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.87/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.87.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e375ee13f156aed5d3b64d899cd907e7c62890cdcbc6c16522629880895a0481"
paper_digest_api_reader_plan_sha256: "296f9d952f817ac93a1e8c117e5e5870f12ac94e98fc63306b9b6e79858fd350"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e9b810f650a349558cda9727fd258b4fa9dfe558f749374a9a0ef2498e4c6c23"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "759a414bb506d993690aee4860a5a2c079f775d15d1a85f4c1a7f9666aee7760"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "713d9950c321c42eea378fe099bfc45251565549c20bae3f8a0cb4afc3c9dcd0"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fae3c19b214c9f2982845e15eddc3cf53ee5931c8a817d032f6fd610fc7d451f"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "bee6c96c29ed1658c7e97ed117333501ba9d6fd17ed2d69a9f3c1f77e01d5259"
paper_digest_publication_view_derivation_sha256: "e2067b8b2f08d6ecb5ec5af843c240bc6d11662eddbb613283653378a64c9208"
paper_digest_publication_view_article_sha256: "91222874eac4556eda0ecfcad6d9f1fb19de960b5af509c55fe99797c54e9211"
---

# 📄 口语求助行为如何被系统化增强与模拟

> 英文题目：*SpokenUS: A Spoken User Simulator for Task-Oriented Dialogue*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.87`
> DOI：`10.18653/v1/2026.emnlp-main.87`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.87/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.87.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jonggeun Lee：机构信息未能从会议 PDF 纯文本可靠映射
- Junseong Pyo：机构信息未能从会议 PDF 纯文本可靠映射
- Jeongmin Park：机构信息未能从会议 PDF 纯文本可靠映射
- Yohan Jo：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 语音助手需要在任务型对话中帮助用户完成订餐、订票与出行安排等具体目标，输入是连续的用户语音流与多轮对话历史，输出是可执行的槽位状态与系统回复。现有基于文本的大模型用户模拟器只能在完整话语结束后接收文本，即使外接语音合成模块引入情感韵律，也无法在助手中途说话时主动打断，因而无法检验助手对抢话的恢复能力。原生端到端全模态模型与全双工模型虽能直接处理语音并边听边说，但缺少为抢话时刻决策设计的结构支持，且经助手角色优化后常滑向服务提供方，难以在多轮中忠实传达目标槽值。数据侧同样受限，已有口语任务型对话语料规模小、领域窄，缺少把跨轮槽值、抢话、非流利与情感韵律系统化注入文本语料的可复用管线。

**核心思路与方法架构：** 与直接提示全模态模型扮演用户的做法不同，SpokenUS 保留 Qwen2.5-3B 骨干并新增轮次、文本与语音三个头，以专用抢话判决与先写稿再发声的分工同时解决目标忠实与口语行为真实性。助手语音流经 25 Hz 离散语音词元化后逐词元进入监听模式，轮次头在每个词元输出听从、抢话或轮次结束三类概率并以线性递增权重聚合近期证据，触发后转入预写稿模式。预写稿模式由文本头生成以 `&lt;BOT&gt;` 与 `&lt;EOT&gt;` 界定的结构化转录本，句首放置情感标记并在槽值附近交织非流利标记，语音头再以 `&lt;BOA&gt;` 与 `&lt;EOA&gt;` 界定自回归生成 6,561 词表中的语音词元，经条件流匹配模型与 HiFi-GAN 声码器合成为 24 kHz 用户语音。训练分两阶段，先在纯文本 SpokenTOD 上学习任务知识，再在用户轮次上联合优化三头损失，声码侧仅用用户语音微调，推理支持完整文件跳过监听与流式逐词元监听两种条件。

**关键实验与核心代价：** 在 100 个 SpokenWOZ 测试目标与固定级联助手下，SpokenUS (3B) 的目标对齐率为 0.82，低于 Qwen3-Omni-30B-A3B 的 0.93，但高于同量级 Qwen2.5-Omni-3B 的 0.36 与 InteractiveOmni-4B 的 0.59，槽匹配率达 0.99，接近大模型的 0.97 至 0.99 区间。人工主观平均意见分 (MOS，越高越好 ↑) 上，10 名评测者对 20 组满分对齐对话的三维度打分中 SpokenUS 以 4.06 高于人类录音的 3.67 与最强基线的 3.18，实验未采用 UTMOS 或 DNSMOS 等神经代理指标。词错误率 (WER，越低越好 ↓) 上 SpokenUS 为 11.36%，略高于 Qwen2.5-Omni-7B 的 10.53%，说话人相似度接近人类水平的 0.93 与 0.92，而全模态基线多呈现过高均匀性。消融显示线性加权聚合在抢话检测正确率 58.6% 上优于概率阈值等保守策略，代价是抢话误触发与混淆仍存，论文未披露实时系数或推理时延等部署成本。

**适用边界与深读导览：** 结论成立于英语任务型对话、高质量合成语音与固定级联助手条件下，未覆盖背景噪声、混响、低带宽信道、笑声与重叠语音等真实部署扰动，且合成仅依赖单一语音合成骨干。目标对齐的剩余失败集中于领域切换后的请求遗漏，抢话检测仍难区分抢话与正常轮次结束，提示在新领域与强噪声下表现可能回落。欲复核多任务损失权重、6 词元触发窗与聚合阈值选择，可查阅后文方法描述与实验对比中的公式、机制与消融分析。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/holi-lab/SpokenUS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 文本模拟器与通用语音模型为何测不出真实口语求助

任务型对话要求系统帮用户完成订餐订房与出行等具体目标，用户模拟器被赋予完整目标后逐轮与助手交互。真实口语充满犹豫重复、半路插话与情绪起伏，这些现象会明显降低语音助手表现。若全靠人工录制来获得足够多样的口语交互成本极高因此需要可自动产生多样口语行为的用户模拟器来支撑训练与评测。

#### 口语求助与 4 类行为

任务型对话以事务完成为中心，系统须在多轮中收集槽位取值并回应请求。人类说话常把电话号码与邮箱等长串取值分多轮说出在对方说完前打断追问用填充词、话语标记与自我修正组织语言并带有中性、满意或不满等情绪。论文把上述现象归纳为跨轮槽值、插话、不流畅与情感 4 类模拟器输入为用户目标画像、历史文本与语音以及流式助手语音输出是紧扣目标的下一轮用户语音。评价需兼顾目标覆盖、听感、文本语音一致性与说话人一致性才能反映真实压力。

为支撑合成论文统一 ABCD、EmoWOZ、SGD 与 Taskmaster 4 套文本语料与 SpokenWOZ 人声语料重建自然语言目标文本与结构化目标并标出槽值位置以便在槽值附近注入不流畅。长串数字按 3 至 4 位切分邮箱按组成部分拼读误说按 20% 概率以规则生成并以固定模板修正。插话按 25% 比例抽样候选轮次再由 Qwen3-32B 判断是否自然植入人工抽查显示 83% 被评为上下文恰当。不流畅概率随话语长度增长长度模型为 \(P = 1 - b^{L}\) 其中 \(b = 0.9453\) 除修正外以一半概率落在槽值两侧两词窗口内修正只针对槽值情感标注沿用 7 类任务情绪体系助手轮次统一标为中性。

情感侧沿用以 OCC 模型为基础的 7 类体系包含中性、恐惧、不满、道歉、粗鲁、兴奋与满意跨轮切分片段继承最近非片段轮次的情感助手轮次统一标为中性。合成前先以文本规范化把数字日期时间货币与缩写转成可读形式合成时按情感类别抽取语气关键词并随机切换以保留变化。说话人从语音口音档案库中抽样得到 542 位参照者分三步按人口权重选口音池再选国家再选人并按年龄段与性别分层助手另设 10 位本地口音说话人以保持身份稳定。

#### 文本外接与端到端模型的缺口

现有基于文本的大模型模拟器只能在助手整句结束后才收到文本即使外接语音合成也只能读出完整回复无法在助手说话中途判断是否应该打断。这种设置从根本上缺少对打断时机的建模因而无法检验助手被打断后能否恢复也无法反映人类边听边决策的真实听感压力。直接处理语音的端到端通用模型与可同时说听的全双工模型看似更接近口语但原文指出它们缺少为求助方设计的主动抢话结构且并未在任务目标约束下训练。

它们难以在多轮中稳定传达目标要求的槽位与请求常把求助行为做成助人行为甚至在对话中滑向助手角色反而替用户提供服务。论文以实例说明全双工对照模型在相同目标下目标覆盖率仅为 0.06 槽位匹配率为 0.51 远低于 SpokenUS 的 0.82 与 0.99 原因正在于角色漂移。同类通用模型亦受助人调优影响难以维持求助者身份因而无法作为目标可信的用户模拟器。

通用大模型倾向于在前几轮集中披露槽值而人类与 SpokenUS 则把信息分散到多轮这种节奏差异直接影响状态跟踪难度。即使明确指令每轮只说一至两个槽值 Qwen2.5-Omni-3B 的累积曲线仍与未加指令时基本重合并在前 5 轮饱和而人类与 SpokenUS 在后续轮次仍持续出现新槽值。这说明逐步披露并非可在推理时用一句话约束复现的习惯而是需从人类对话中学习的分布特征。

#### 数据瓶颈与本文思路

数据侧同样受限已有口语任务数据规模小且领域窄缺少把现有文本语料系统化升级为带口语行为语音数据的方法。为此论文构建 SpokenTOD 数据集包含 52,390 段对话与 1,034 小时语音覆盖 542 位说话人训练划分包含 39,430 段验证划分包含 5,390 段测试划分包含 7,570 段。增强共产生 11,045 组跨轮槽值、79,141 次插话、118,377 处不流畅与 511,468 条情感标注合计 720,031 个行为标注。说话人参照美国人口分布抽样助手固定使用 10 位本地口音说话人以保持身份稳定合成前先做文本规范化合成后以 Whisper-large-v3 抽测 500 段对话 WER（词错误率）为 4.69%。

基于该数据训练的 SpokenUS 模拟器以 Qwen2.5-3B 为起点设监听、预写与说话 3 个模式分工协作。监听模式逐词元计算听、插话与轮次结束 3 类概率并以线性加权聚合近期证据监督时每轮助手语音仅最后 6 个词元标为插话或结束对应 \(6 \div 25 = 0.24\) 秒约 240 毫秒与人类平均抢话反应相当。预写模式生成带情感与不流畅标记的文本说话模式再将其转为离散语音词元并经条件流匹配与声码器还原。

训练采用多任务目标同时优化文本头、语音头与话轮决策头第一阶段在文本数据上学习任务知识 3 轮第二阶段在用户轮次上联合训练 12k 步声学部分的流匹配与声码器仅在用户语音上训练硬件为 5 张 H200。这种安排使目标约束与口语行为表达解耦预写文本既约束语音内容又保留行为标注的可解释性从而在保持目标覆盖的同时逐步披露槽值更接近人类多轮揭示信息的节奏。

### SpokenTOD 四类口语增强与大规模语音合成流程

要理解数据如何从文本语料变为带口语行为的语音可先看构建流程示意。它自左向右展示原始对话、中间四步增强与右侧最终语音的对应关系有助于把切分、插话、标记与合成步骤一次看清。原始侧统一了 4 个文本来源与一个人工录制来源中间对长槽值、打断位置、不流畅与情感逐一建模右侧则把文字转为带说话人特征的语音。

[![原论文 Figure 1：SpokenTOD Construction Pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cdcbf05a3da6/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/cdcbf05a3da6/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 1（出版显示裁切）。

*论文图 1：口语任务对话构建流程，从文本统一到四类行为增强再到语音合成（原论文 Figure 1）。*

像素显示左侧为用户与助手交替的原始轮次中间用箭头标出四步改写第一步把 555-1234 拆成两轮呈现第二步把完整介绍截断并插入纠错式插话第三步在槽值附近加入更正标记第四步为每轮补上情感标签。右侧最终文本同时带有情感、不流畅与插话标记说明增强并非简单配音而是改变了对话结构与信息分布。

数据规模与构成为 52,390 个对话 1,034 小时语音 1,208,554 个话轮平均每轮 9.95 个词 542 位说话人。行为总量为 720,031 件其中跨轮 11,045 件插话 79,141 件不流畅 118,377 件情感标注 511,468 件。划分训练 39,430 个验证 5,390 个测试 7,570 个来源覆盖 ABCD 与 EmoWOZ 与 SGD 与 Taskmaster-2 与人工录制的 SpokenWOZ。

合成与质量核查使用 Qwen3-32B 完成增强与情感标注使用 Qwen3-TTS 合成语音并用文本规范化处理数字日期。口音池按人口加权采样助手固定 10 位本地口音以保持声音一致。500 个对话转写词错误率（WER 词错误率）为 4.69% 人工打分显示自然度接近人工录制而不流畅与情感真实感明显高于无增强合成插话经人工判断 83% 位置恰当。

### SpokenUS 监听预写说话三模式与三头联合训练

模拟器结构可对照总览理解底部是统一输入中间是主体模型顶部是 3 类输出头。左侧输入包含目标画像与历史中间处理流式助手语音右侧依次产生文本草稿与语音颜色区分监听、预写与说话 3 个阶段。这种分阶段设计使打断决策、内容规划与声音实现解耦便于分别监督。

[![原论文 Figure 2：Overview of SpokenUS. The model processes streaming assistant speech in Listening Mode, determines…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/652e40cf2776/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/652e40cf2776/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 2（出版显示裁切）。

*论文图 2：模拟器三模式总览，监听判断时机，预写生成文本说话合成波形（原论文 Figure 2）。*

像素中黄色块对应监听模式蓝色块对应预写模式红色块对应说话模式。助手轮用黄色小方块表示逐个到来的语音单元轮次判断头在每个单元输出继续听、轮末结束或中途插话 3 种概率并用越靠近当前时刻权重越大的方式累积避免单点误触发。用户轮先产生带情感与不流畅标记的文本再转成离散语音单元最后经条件流匹配与 HiFi-GAN 波形器还原波形。

词表与信号规格方面文本侧新增 17 个特殊标记其中模式控制 4 个情感 7 个不流畅 6 个语音侧为 6,561 个离散单元。监督时助手轮除最后 6 个单元外全标为继续听最后 6 个按轮次类型标为轮末或插话 6 个单元在 25 Hz 下约 240 ms 接近人类接话反应。语音单元来自 CosyVoice3 分词器的有限标量量化编码声学解码只用用户语音训练。

训练与执行分两阶段主体由 Qwen2.5-3B 初始化先在纯文本数据上训练 3 轮以习得任务知识再对三头联合训练 12k 步损失为文本、语音与轮次三项交叉熵之和只在用户轮计算监督。推理时若输入为完整文件则跳过监听若为流式则逐单元判断一旦触发插话或轮末即插入分隔符并转入预写再由文本生成语音支持按参考音频切换不同用户音色。

### 目标覆盖与人工听感主结果及跨域泛化表现

累积槽位揭示曲线能直观看出谁在前几轮倾倒信息、谁更接近人类逐轮推进。横轴为用户轮次纵轴为已出现槽位占总槽位的比例曲线越早走平说明越倾向开场倾倒缓慢爬升则说明信息分布更均匀。结合后文跨域表格可判断逐步揭示是否为稳定行为而非单次评测的偶然现象。

[![原论文 Figure 3：Cumulative goal slot coverage over user turns.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3b7847990d0c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3b7847990d0c/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 3（出版显示裁切）。

*论文图 3：各系统累积槽位揭示比例随用户轮次变化的对比曲线（原论文 Figure 3）。*

像素中黑色人类曲线从接近零缓慢爬升红色 SpokenUS 曲线介于人类与通用模型之间持续上升至第 10 轮左右而多个蓝色与绿色通用模型曲线在第 2 轮至第 4 轮即快速抬升后走平。本图仅含未加提示的各基线加提示前后是否改变倾倒习惯的直接对比见后文对照图那里两条绿色曲线几乎重合说明逐步揭示难以靠提示强制实现。为量化这种泛化是否超出原领域下表给出在 SGD 测试集上的目标达成率与槽位匹配率对比。

| Model | GA ↑ | SMR ↑ |
| --- | --- | --- |
| Qwen2.5-Omni-7B | 0.95 | 0.98 |
| Qwen3-Omni-30B-A3B | 0.98 | 0.99 |
| Qwen2.5-Omni-3B | 0.59 | 0.78 |
| InteractiveOmni-4B | 0.83 | 0.94 |
| SpokenUS (3B) | 0.90 | 0.97 |

上表显示 SpokenUS 在 SGD 上取得 0.90 的目标达成率（GA 目标达成率）与 0.97 的槽位匹配率（SMR 槽位匹配率）高于同量级对比并接近更大模型说明目标约束能力可迁移到不同领域。主评测在 100 个 SpokenWOZ 目标上原文报告 SpokenUS 为 0.82 对比 7B 量级为 0.80 同量级为 0.36 与 0.59，30B 量级为 0.93 但用了约 20M 小时音频。人工平均意见分（MOS 平均意见分）原文报告 SpokenUS 为 4.06 对比最强为 3.18 人类录制为 3.67 词错误率原文报告为 11.36%。为检验角色保持能力下表对比全双工模型的覆盖情况。

| Model | GA ↑ | SMR ↑ |
| --- | --- | --- |
| GLM-4-Voice-9B | 0.33 | 0.79 |
| InteractiveOmni-4B | 0.59 | 0.89 |
| PersonaPlex (7B) | 0.06 | 0.51 |
| SpokenUS (3B) | 0.82 | 0.99 |

上表所列 4 个模型中 SpokenUS 在目标达成率与槽位匹配率两列数值均为组内最高分别为 0.82 与 0.99 而全双工 PersonaPlex 仅为 0.06 与 0.51。原文把主因归于频繁滑向助手角色主动问候并提供预订服务而非陈述自身约束。GLM-4-Voice 与 InteractiveOmni-4B 同样存在角色漂移只是程度较轻说明专用用户角色训练在保持求助身份上具有重要作用。

### 打断时机判断与口语行为对助手追踪的压力测试

提示无效的结论需用对照曲线进一步确认该图只保留人类、SpokenUS 与加提示前后的同一基线便于排除多条曲线交叉带来的视觉干扰。横轴仍为用户轮次纵轴仍为累积揭示比例若提示有效加提示曲线应明显低于原曲线并向人类靠近否则说明行为已固化在模型习惯中。

[![原论文 Figure 4：Cumulative goal slot coverage over user turns with and without gradual-disclosure prompting (+P).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/efedcd4290f3/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/efedcd4290f3/figure-4.png)

> **图片来源：** 原论文 PDF 第 21 页，本文讨论 Figure 4（完整原页）。

*论文图 4：增加逐步揭示提示前后同一基线与人类及模拟器的对比（原论文 Figure 4）。*

像素中两条绿色基线几乎重合均在第 4 轮前快速走平而红色 SpokenUS 曲线明显更平缓黑色人类曲线最平缓。红色在约第 6 轮至第 7 轮追平并反超绿色排序由绿高于红转为红高于绿而非保持不变两绿线重合证实提示几乎不改变倾倒习惯。说话时机判断是另一关键能力下表给出轮末与插话在触发窗口内正确、提前、混淆与漏检 4 类占比可看出检测时刻与区分类型的难度差异。

| Label | Correct | Early | Confused | Missed |
| --- | --- | --- | --- | --- |
| Turn-end | 66.0% | 10.4% | 16.4% | 7.2% |
| Barge-in | 58.6% | 18.0% | 11.0% | 12.4% |

上表显示轮末正确率为 66.0% 漏检仅 7.2% 插话正确率为 58.6% 漏检 12.4% 提前触发分别为 10.4% 与 18.0%。两类混淆为 16.4% 与 11.0% 但因两者都会进入说话阶段实际在窗口内开始说话的比例分别达 82.4% 与 69.6% 说明难点在区分插话与轮末而非是否开口。错误恢复类插话正确率最高达 63.7% 澄清与高效推进更难。为验证这些行为是否真正增加追踪难度下表比较文本直给与经语音识别后最终槽位 F1 的落差。

| Assistant Model | Text | Cascaded |
| --- | --- | --- |
| Qwen2.5-7B-Instruct | 73.5 | 57.2 ↓16.3 |
| Llama-3.1-8B-Instruct | 65.8 | 45.7 ↓20.1 |

上表为 SpokenUS 输入下两个新增助手的结果文本条件下最终槽位 F1 为 73.5 与 65.8 经语音识别后为 57.2 与 45.7 落差分别为 16.3 与 20.1 个百分点。原文同时报告不流畅轮次词错误率达 18.78% 明显高于流畅轮次 10.68% 姓名与预订时间等非类别槽位最易丢失错误转写常被助手直接接受而不作确认说明压力来自内容分布与识别误差的叠加。

### 英语单语与单合成后端的边界及复现选型建议

数据与模型当前仅覆盖英语流程要扩展到其他语言需要目标语的任务对话语料与口语行为标注。行为集合为预先定义的 4 类尚未包含笑声与重叠语音等现象。合成只用一种语音合成后端虽经人工评测自然度接近人工录制但仍可能无法完全复现真实环境的声学多样性。评价集中在固定级联助手与 100 个目标集上结论需结合比较条件理解。

#### 语言与行为覆盖的边界

两阶段扩展思路在原文中已有说明英语之外的语言需要同等质量的任务对话语料与口语行为标注否则跨轮切分、打断植入与情感映射都难以直接迁移。当前 4 类行为已覆盖长串槽值分轮、纠错与澄清等打断、6 类不流畅标记与 7 类任务情绪但笑声、重叠语音与更细的韵律变化尚未建模。情感标注沿用以 OCC 模型为基础的 7 类体系助手轮次统一标为中性以符合助手机器人保持中性语气的预期。跨轮片段继承最近非片段轮次的情感避免为切分片段重复打标。

细分规则亦限定了迁移难度长串取值按数字 3 至 4 位切分、邮箱按部件拼读、字母数字分组误说修正按 20% 概率以规则生成并以固定模板补全。打断按 25% 比例抽样后由大模型判断植入 7 种有效组合中简短应答只配效率类纠错类需先在截断助手中植入错误槽值再由用户纠正。不流畅 6 类中 4 类按规则插入、两类需改写长度模型与槽值附近偏置共同决定位置这些语言相关假设在新语言中均需重新校验。

#### 合成质量与声学条件的限度

合成统一使用 Qwen3-TTS 并以指令关键词控制每轮语气同一情感类别内随机切换关键词以保留变化。说话人参照语音口音档案库抽样得到 542 位参照者助手另设 10 位本地口音说话人以避免身份重叠。抽样分三步完成先按人口权重选口音池再在池内均匀选国家最后在国家内均匀选人并按年龄段与性别分层合成前先做文本规范化。

人工对比显示合成自然度为 3.88 分人工录制为 3.95 分对话连贯性为 3.75 分对照 3.91 分加入增强后不流畅表现从 2.97 分升至 3.76 分情感表现从 3.59 分升至 4.33 分。合成可懂度以 Whisper-large-v3 抽测总体 WER（词错误率）为 4.69%。部署条件方面合成音频为干净单文件未加入背景噪声、混响与低带宽信道影响如需此类条件可在已有语音上叠加常规声学增强。人工听感对比需注意人类录制为 8 kHz 电话信道且 45.61% 对话来自南非口音群体可能带来熟悉度差异。

#### 复现核对与工程选型

复现核对上代码仓库当前可访问说明文档覆盖为部分覆盖训练与评测所用公开语料与合成流程均有披露超参与硬件配置完整。模型以 Qwen2.5-3B 为起点词表新增 4 个模式控制标记、6 个不流畅标记与 7 个情感标记第一阶段在文本数据上训练 3 轮第二阶段联合训练 12k 步声学部分的流匹配与声码器仅在用户语音上训练硬件为 5 张 H200。目标对齐由大模型逐轮判定听测仅覆盖 20 个对话每对系统与对话至少由 3 位评分者打分组内相关系数为 0.726 原文未给出方差与置信区间。

工程选型上若目标是检验助手抗干扰能力可用该模拟器生成跨轮与不流畅用例重点观察助手是否对可疑槽值主动确认而非被动接受识别结果。若追求覆盖率可结合更大模型但需注意角色漂移风险。若部署多语或噪声环境需先补充相应增强。有试听页时可对照现象与对照系统差异不宜仅凭单轮音质判断系统优劣。

从执行分工看模拟器按监听、预写与发声 3 段顺序工作监听段对流入的助手语音逐词元给出开口判断预写段先生成带情感与不流畅标记的文本发声段再据此生成离散语音并经条件流匹配与声码器还原波形。3 段共用同一对话历史与用户目标标记与合成约束保持一致因而跨轮切分与打断位置能在文本与语音两侧对齐。若用于回归测试可分别检查开口时机、文本内容与最终语音三处是否一致从而定位是判断过早、内容遗漏还是合成失真。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：离散语音单元帧率 25 Hz，触发窗口 6 个单元约 240 ms，合成采样率 24 kHz，梅尔维度 80，原文未披露帧长步长毫秒数与码率
- **训练与评测数据**：SpokenTOD 共 52,390 个英语对话与 1,034 小时语音，训练 39,430 个，验证 5,390 个，测试 7,570 个，来源含 ABCD 与 EmoWOZ 与 SGD 与 Taskmaster-2 与 SpokenWOZ，评测用 100 个 SpokenWOZ 目标与 100 个 SGD 对话
- **算力与训练耗时**：主体在 5 × H200 上训练第一阶段 3 轮第二阶段 12k 步，条件流匹配与波形器各 30k 步，推理硬件原文未单独披露
- **核心超参数与配置**：主体为 Qwen2.5-3B，隐藏维度 2,048，上下文 4,096，优化器 AdamW，学习率 5 × 10-5，批大小 10，轮次判断采用线性加权累积，轮末阈值 0.45，插话阈值 0.05
- **推理速度与部署开销**：参数量为 3B 量级，训练音频约 1K 小时，延迟与 RTF 与显存开销原文未披露
- **开源产物与协议状态**：代码仓库当前可访问，说明文档覆盖为部分覆盖，数据集随论文发布，权重下载与可直接运行演示的状态原文未给出明确说明
- **附录与补充材料要点**：附录给出统一格式与增强模板，聚合策略对比，角色漂移与槽位丢失分析，数据许可遵循原语料协议，并提示合成语音可能被误用的风险

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.1/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.87`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.87/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.87.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.87`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以约1K小时音频实现0.82目标对齐率与0.99槽匹配率，大幅超越同量级基线并在SGD未见领域保持0.90泛化。

- 核心优势：五种聚合策略直接对照显示线性加权抢话正确率58.6%最高，并量化提前触发与混淆漏检权衡。

- 核心优势：监听预写稿说话三模式与专用轮次头及6词元线性加权聚合实现可解释的流式抢话时刻决策。

- 主要短板：目标对齐依赖GPT-4.1-mini判定且一致性引用既往MCC而非本任务复测，听测仅20组满分筛选对话可能高估流畅度。

- 主要短板：流式逐词元监听设计未提供实时系数推理时延与硬件规格实测，部署成本无法核对。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
