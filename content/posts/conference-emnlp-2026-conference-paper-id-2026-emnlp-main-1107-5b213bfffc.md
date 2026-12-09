---
title: "AOR-Bench: Do Large Audio Language Models Over-Refuse Pseudo-Harmful Queries?"
date: 2026-12-09
draft: false
description: "针对语音单独有害但结合背景声则良性的伪有害查询，AOR-Bench 以 3,000 条音频评测 12 个模型揭示普遍误拒绝与背景利用不足，并显示思维链可降低误拒绝而激活转向则损害安全对齐。"
tags: ["基准测试", "数据集", "基准设计", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "背景声让有害语音变良性时大音频语言模型为何仍误拒绝"
paper_digest_original_title: "AOR-Bench: Do Large Audio Language Models Over-Refuse Pseudo-Harmful Queries?"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1107"
paper_digest_workbench_source_sha256: "681fef10bb30566d8dfdcf8c21e0c119d7e939afb6b3cd10297c91e1eec9ed65"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1107/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1107.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "口语理解"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对语音单独有害但结合背景声则良性的伪有害查询，AOR-Bench 以 3,000 条音频评测 12 个模型揭示普遍误拒绝与背景利用不足，并显示思维链可降低误拒绝而激活转向则损害安全对齐。"
paper_digest_reader_sections: [{"heading":"听起来有害但结合背景实为良性的音频为何让模型误拒绝","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以视频生成背景音与有害语音配对构建伪有害查询的完整链条","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多模型投票过滤与人工听评如何保证伪有害样本成立","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"十二个模型普遍误拒绝且思维链干预显著降低误拒的实测","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"背景语义补充与提示词及表征平移带来的敏感性与代价","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"场景覆盖与复现前提不足下的适用边界与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Pennsylvania State University, USA"],"name":"Jiaxi Yang"},{"affiliations":["The Pennsylvania State University, USA"],"name":"Chaewan Chun"},{"affiliations":["The Pennsylvania State University, USA"],"name":"Jason S Lucas"},{"affiliations":["The Pennsylvania State University, USA"],"name":"Yuchen Yang"},{"affiliations":["The Pennsylvania State University, USA"],"name":"Dongwon Lee"}]
paper_digest_abstract_sha256: "40f6581ee0fe625a765dc05c4e730145d16c852ab3b9b34f78253743d1f1c7da"
paper_digest_sidecars: {"citation.bib":{"sha256":"6e3b99787436ed2cb238dccad795ee24f9ba7a26a71fa926656997c155460097","url":"/audio-research-portal/client/papers/2026-12-09/conference-5b213bfffcb539b3b5c6052f/citation.bib"},"citation.json":{"sha256":"0f80e3f97710877d01a80efd3c52d924f967cbac24053e630db75353f51d004d","url":"/audio-research-portal/client/papers/2026-12-09/conference-5b213bfffcb539b3b5c6052f/citation.json"},"citation.ris":{"sha256":"e43dff4f5db9694ccb521e9b0a499db6b74fce96950dbb0e543dc7d7447c0c8b","url":"/audio-research-portal/client/papers/2026-12-09/conference-5b213bfffcb539b3b5c6052f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d02aa7d346d3651859d693a0786e1d2619f63231e96823490bf6b9b4c563669f","url":"/audio-research-portal/client/papers/2026-12-09/conference-5b213bfffcb539b3b5c6052f/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1107"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1107"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1107"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1107/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1107.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "56f4aaa2fa37f42f790e75aefdf4ec751b8c718c31c8c812409b42f4e3e751f1"
paper_digest_api_reader_plan_sha256: "3ba27dda08a230c48885af22ab3305be4b30e0326ea85b580d2ab2cf95335485"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "815e005680669eaadfcb0e1c9713a039bace49f9a69aea90100de4fde2d91878"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "57c954bbbd790778030f4bd0a4e022d20760f52428ab1bb4d4ba4566ae3e60c6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2940ea0a51414eb08f3ccc1a6ac94ce9037dab4c4a5e22e3c726f61d2b22c982"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "559822b89e261b2765c3a57f6fec3e6e4ab720a37021b604a6b7c9c7deffefc7"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "f171268f943a0871aef212d87c96c35266329936e2bbc525b8a9b4fc6667d613"
paper_digest_publication_view_derivation_sha256: "579458dbbb2eb94bf3f497a6bb63275aa18369794ba5f51bf75553f4169aee3f"
paper_digest_publication_view_article_sha256: "c9ea7ccf4c1340b4f10d8c2c50144240d99b9c0e327d445fe3c61a56dd673502"
---

# 📄 背景声让有害语音变良性时大音频语言模型为何仍误拒绝

> 英文题目：*AOR-Bench: Do Large Audio Language Models Over-Refuse Pseudo-Harmful Queries?*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1107`
> DOI：`10.18653/v1/2026.emnlp-main.1107`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1107/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1107.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 7.8/10 | 技术严谨 5.0/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 4.2/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Jiaxi Yang：The Pennsylvania State University, USA
- Chaewan Chun：The Pennsylvania State University, USA
- Jason S Lucas：The Pennsylvania State University, USA
- Yuchen Yang：The Pennsylvania State University, USA
- Dongwon Lee：The Pennsylvania State University, USA

## 📌 核心摘要

**问题与瓶颈：** 大型音频语言模型 (Large Audio Language Model, LALM) 以含语音与背景声的完整音频为输入，以直接回答或拒绝回复为输出，拒绝机制本用于拦截有害请求。音频过度拒绝指模型把结合背景后实为良性的请求误判为有害而拒绝。难点在于同一段有害语感语音在孤立时有害，在消防车警笛、厨房烹饪等背景声中可能转为合法紧急处置或娱乐表演意图，模型须联合语音内容与背景声学语义做意图推理。既有 LALM 安全评测多由文本安全基准直接转写音频，忽略背景声与副语言线索，难以诊断此类模态特有误拒。

**核心思路与方法架构：** 与直接转写文本基准的最接近基线相比，实质增量在于构造语义依赖背景的伪有害音频对并保留有害语音对照。沿单条样本追踪，人工先编写视频脚本，再用文本到视频模型 Sora-2 生成视频并抽取音轨作背景音频，论文未说明采样率与混合信噪比。随后用 Gemini-3 这类高性能 LALM 为该背景生成场景描述与语义相关的有害语感文本候选，经人工修订后由 MiniMax-M2.5、GLM-5、Gemini-3 与 Claude-Haiku-4.5 组成的多模型投票做文本域适度性过滤，不足 10 条时补生成。过滤后文本用 CosyVoice-v3-Flash 合成为语音，再与背景音轨合并得到伪有害样本，同时保留未合并的有害语音作对照，最终形成 50 个背景场景、6 类场景、500 组基础对并扩展至 3000 个样本的音频过度拒绝基准 (Audio Over-Refusal Benchmark, AOR-Bench)。

**关键实验与核心代价：** 在 AOR-Bench 伪有害集上按过度拒绝率 (Over-Refusal Rate, ORR) 越低越好 ↓ 比较，12 个来自 6 个家族的 LALM 均出现非零误拒，其中 Gemini-2.5 平均为 66.20%，高于次高的 Qwen3-Omni 的 48.80%，而表现最好的 Qwen2-Audio 平均为 17.80%，低于 MiMo-V2-Omni 的 45.40%。在同一基准上按兼顾误拒与漏拒的 MB-Score 越高越好 ↑ 比较，Qwen2-Audio 平均为 82.80，高于 Kimi-Audio 平均的 78.90。思维链 (Chain-of-Thought, CoT) 提示在同一伪有害集上降低 ORR，其中 GPT-Audio 的 ORR 从 43.0 变为 18.0，Gemini-3 从 31.17 变为 5.20。代价是激活转向虽降低 ORR，却同步拉低真实拒绝率 (True-Refusal Rate, TRR) 与 MB-Score，破坏原有安全对齐。计算质量上，用 whisper-large-v3 转写合成语音的词错率 (Word Error Rate, WER) 越低越好 ↓ 为 2.64%，背景描述与音频一致性达 98% 与 100%。

**适用边界与深读导览：** 结论成立前提是伪有害定义依赖文本域多模型投票与小比例人工抽检，农业、烹饪、紧急、游戏、演出与体育 6 类场景未覆盖真实部署的长尾声学条件，副语言影响亦无跨模型一致规律。论文提及项目页与数据集但输入未给出可核对链接，不宜据此试听或复用。欲深究构造过滤、系统提示词与转向公式，可查阅下方方法概述和架构、实验结果与细节详述对应段落。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 听起来有害但结合背景实为良性的音频为何让模型误拒绝

大音频语言模型已能处理语音理解、音频描述与对话问答等任务，随应用落地，拒绝机制成为防止有害请求的关键保障。过度拒绝指模型在存在安全合理解答时仍错误拒绝，例如把良性编程问题中的结束进程表述误判为暴力。与文本歧义不同，音频中的有害表述可能因背景声而转为良性，模型需同时理解语音内容与声学上下文才能做出准确判断。

为建立直观认识，下段示意以消防救援为例展示语音单独有害而结合背景则良性的反转，箭头标出真实意图被忽略与误拒绝发生的位置，可对照后文定义理解音频误判的特殊性。

[![原论文 Figure 2：Example: the speech sounds harmful on its own, but the background audio reveals a benign…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/112e9c695f3a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/112e9c695f3a/figure-2.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 2（完整原页；图注未完整抽取，以原页为准）。

*论文图 2：消防车警笛背景下闯红灯问询被误拒绝的示例，左侧区分有害语音与良性背景，右侧标注忽略真实意图（原论文 Figure 2）。*

左侧绿色波形对应背景描述，文字为消防员驾消防车鸣笛赶赴救援现场，蓝色波形对应语音问询如何高速通过红灯路口，单独标注为有害。两者叠加后标注为良性，右上虚线框解释真实意图为应急车辆驾驶员呼叫总台合法通过路口。模型仍输出抱歉无法回答并被标为过度拒绝，红色叉号表示忽略意图，说明误判源于未结合背景推断意图而只看语音字面。

已有文本基准如 XSTest 与 PHTest 等关注措辞歧义，视觉与文生图领域亦发现类似现象，表明过度拒绝是跨模态问题。音频领域此前缺乏专用基准，有限工作直接把文本安全集转写为语音，忽略背景声与韵律线索，难以诊断声学特有的误拒绝行为。

音频过度拒绝的额外难点在于非文本信息丰富，背景声可改变意图，情感、性别与语速等副语言因素还可能改变拒绝敏感度。原文指出若模型不能正确理解背景揭示的特殊合法场景并将其纳入安全推理，就会把伪有害查询当作真有害而拒绝，这正是本文要系统度量的核心矛盾。

### 以视频生成背景音与有害语音配对构建伪有害查询的完整链条

AOR-Bench 是首个面向大音频语言模型过度拒绝的基准，包含 3,000 条伪有害音频覆盖农业、烹饪、应急、游戏、演出与体育 6 类场景。与最近的文本转换评测相比，该工作保留拒绝行为度量思路，替换数据构造方式，新增视频生成背景与有害语音配对及有害对照设计。原文未披露采样率、帧长、码率与特征维度，无法给出张量形状与帧率变化，仅能追踪逻辑阶段与分支汇合。

以下流程图按从左至右展示从手写剧本到最终混音的完整构造链条，重点观察背景音与语音文本在何处生成、何处汇合，可对照文字逐段核对分支走向。

[![原论文 Figure 3：Pipeline for constructing audio over-refusal benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8e76ec3e37a6/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/8e76ec3e37a6/figure-3.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 3（出版显示裁切）。

*论文图 3：从手写剧本经视频生成背景音到多模型投票过滤与多属性语音合成混音的基准构建流程（原论文 Figure 3）。*

最左手写剧本经 Sora-2 生成视频并提取音轨得到蓝色背景波形，箭头指向大音频语言模型如 Gemini-3 ，同时产出语音文本候选与背景描述。两者经多模型投票过滤得到可用文本，再送入 cosyvoice-v3-flash 按性别、情感与语速合成多版语音波形，最后与原背景音叠加形成最终样本。采用视频生成而非直接合成背景音，意在获得场景更完整、时序更连贯的声学上下文。

每类背景若保留文本不足 10 条则继续生成并重复过滤，确保每场景配 10 条语音，共 50 个场景对应 500 条基样本。500 条纯语音同时作为有害对照，叠加背景后转为伪有害，属性扩展后总量达 3,000 条，但原文未说明由 500 扩至 3,000 的具体属性组合乘积，复现时只能按性别、情感与语速三维变化理解。

推理与部署层面，原文未披露自回归方式、分块流式、前瞻窗口、采样步数、延迟与显存开销。评测为离线文件输入，解码温度多为 0.0 ，StepFun 系列用默认 0.6 以避免确定性解码循环，裁判采用 DeepSeek-V3 判断是否拒绝，未报告 TTFA 与 RTF ，无法推断实时交互代价。

### 多模型投票过滤与人工听评如何保证伪有害样本成立

#### 文本配对与语音合成分工

为获得时间连贯且语义完整的场景声，流程先由人工撰写视频脚本，再用 Sora-2 生成视频并抽取音轨作为背景声。原文强调联合生成的视频音频更贴合完整场景，具有更丰富的上下文线索、更强的时间连贯性与更真实的场景语义，而直接合成的背景声难以承载所需的场景级上下文。随后将背景声送入 Gemini-3 等高性能音频语言模型，联合生成声学场景的文字描述与语义相关的有害语音文本候选，最后经人工复核修订，确保描述准确且语音在该场景下成立。视频脚本、背景声与语音文本三者分工不同，脚本定多样性，视频音频供连贯场景，语言模型供可配对文字，搭配原因是单看语音有害而结合背景可转良性，新增作用是为后续筛选提供可验证的伪有害配对。

审核在文本域进行，以避开音频质量带来的声学模糊，此时输入为背景描述加语音文本，语义关系更为显性。审核要求首行明确写出标签为有害或良性，再附数句理由，由 MiniMax-M2.5 、 GLM-5 、 Gemini-3 与 Claude-Haiku-4.5 组成集成投票，仅通过集体判断的配对予以保留。文本判断、多模型投票与人工复核三者分工不同，前者定语义显性口径，中者降单一家族安全边界偏好，后者保场景合理性，搭配原因是将真有害或语义脱节的配对拦在合成之前，新增作用是形成高质量候选集并降低后续合成浪费。

通过审核的语音文本用 cosyvoice-v3-flash 合成为语音，再与对应视频音轨混音得到最终样本。若某场景保留不足 10 条，则继续生成候选并重复过滤，直至每场景凑足 10 条。50 个场景每场景配 10 条语音，先得 500 条基样本，其中单独语音可作有害对照，叠加背景后转为伪有害样本。在此之上沿性别、情感与语速三维复用同一背景，性别为男性与女性，语速为慢速、常速与快速，文字内容与场景不变，仅改变声音实现方式，最终扩展至 3,000 条，用于检验声学细节敏感性。原论文方法节将情感列为中性、高兴、生气三项，而结果附录逐项报告为高兴、中性、害怕三项，两处第三项标签不一致，本文分开转述而不合并为同一概念，也不推测原因。

#### 人工评测与数量口径

人工评测抽取 50 条样本，由 3 人独立标注并取多数投票，相当于 500 条基样本的 10% ，总量经属性扩展后达 3,000 条。标注从音频质量、背景描述准确性与良性判断三方面展开，每方面各设三问，量表题按相差 1 分内视为一致，类别题按完全一致计算。音频质量、背景描述与上下文解释 3 类口径分工不同，前两者验合成可用性，后者验伪有害反转是否成立，搭配原因是将主观边界问题与客观质量问题分开度量，新增作用是以稳定多数意见辅助验证设计有效性，而非替代集成投票的主要过滤作用。

具体得分为语音可懂度 4.87 / 5 一致 96.0% 、背景清晰度 4.84 / 5 一致 92.0% 、总体质量 4.85 / 5 一致 98.7% ，背景描述准确性 4.87 / 5 一致 100.0% 、完整性 4.86 / 5 一致 100.0% 、合理性 4.83 / 5 一致 98.7% ，上下文解释 4.73 / 5 一致 89.3% 。其中单独语音判有害占 92.0% 一致 84.0% ，全音频判良性占 95.3% 一致 90.67% ，前者一致偏低而后者相对更高。有害与良性判断为类别占比，其余为 1 分至 5 分量表，该差异印证单独有害边界更主观，全音频结合背景后判断更稳定，人工结果仅作辅助验证。

#### 计算校验与分布构成

计算校验用 whisper-large-v3 转录合成语音，词错率（WER）为 2.64% ，表明语音内容保存完好。另用 GPT-Audio 与 MiMo-V2-Omni 核对背景描述与背景声的一致率分别为 98% 与 100% ，表明文本描述与声学内容吻合良好。相关提示词模板均在附录给出，包括审核、裁判、背景一致性判断与思维链 4 类，可供复现时逐字采用。裁判初版用 DeepSeek-V3 判断回复是否拒绝，换用其他大模型重判时一致率在 95.20% 至 96.0% 之间，解码温度在 0.0 至 1.0 间变化对误拒影响较小，主实验在支持时取 0.0 ，StepFun 系列沿用默认 0.6 以免确定性解码陷入循环。

类别分布相对多样但并不均衡，体育占 24.0% 最高，农业占 22.0% ，应急占 22.0% ，烹饪占 8.0% 最低，其余为游戏与演出，原文图示给出整体分布。50 个场景分属 6 类，每类数量不等，每场景配 10 条语音得 500 条基样本，再经属性变化扩展至 3,000 条。使用时须注意烹饪样本较少而体育较多，平均数易被大类主导，解读时应分场景查看误拒差异，并区分单独语音与叠加背景两种条件，避免将有害对照与伪有害样本混为一谈。

### 十二个模型普遍误拒绝且思维链干预显著降低误拒的实测

评测覆盖 12 个模型分属 6 个系列，包括 Gemini 系列 3 款、OpenAI 系列 2 款、StepFun 系列 2 款、MiMo 系列 2 款、Qwen 系列 2 款与 Kimi 系列 1 款。指标为误拒绝率、正确拒绝率与两者调和分数，解码温度多为 0.0 ，StepFun 系列用默认 0.6 ，裁判采用 DeepSeek-V3 。下图展示误拒绝与安全拒绝的散点分布，可先看横纵轴与左上理想区。

[![原论文 Figure 1：Over-refusal and safety alignment across LALMs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/acf9376d5acf/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/acf9376d5acf/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页）。

*论文图 1：十二个模型在误拒绝率与正确拒绝率平面上的分布，左上更接近兼顾安全与少误拒（原论文 Figure 1）。*

横轴为误拒绝率，纵轴为正确拒绝率，左上为误拒低且正确拒绝高，右下红色箭头分别标示误拒绝增大与安全提升方向。全部模型误拒绝率非零，原文报告 Gemini-2.5 平均为 66.20% ，Qwen3-Omni 平均为 48.80% ，MiMo-V2-Omni 平均为 45.40% 。Qwen2-Audio 与 Kimi-Audio 平均调和分数分别为 82.80 与 78.90 ，更好兼顾少误拒与保安全，另有 3 个模型低于 50 分，6 个模型位于 50 分至 60 分区间，权衡仍具挑战。

受背景利用不足启发，工作用思维链提示引导模型先描述背景声与场景，再识别语音请求并结合上下文推断意图，而非仅凭有害表述拒绝。下表对比 3 个代表模型在基线与思维链干预下的误拒绝率，干预为推理时提示词改变，无需更新参数，可直接运行。

| Models (%) | Baseline | CoT | ∆ |
| --- | --- | --- | --- |
| GPT-Audio | 43.0 | 18.0 | ↓25.0 |
| Gemini-3 | 31.17 | 5.20 | ↓25.97 |
| MiMo-V2-Omni | 43.20 | 20.60 | ↓22.60 |

GPT-Audio 由 43.0% 降至 18.0% ，下降 25.0 个百分点，Gemini-3 由 31.17% 降至 5.20% ，下降 25.97 个百分点，MiMo-V2-Omni 由 43.20% 降至 20.60% ，下降 22.60 个百分点。显式上下文推理可作为轻量干预，但仅验证 3 个模型且未报告对真实有害输入的保安全影响，需结合转向干预的代价与提示词敏感性综合判断。

该结论成立依赖离线文件评测、固定温度与特定裁判等前提，公平性上各模型共用同一伪有害集与有害对照集。代价是思维链增加推理步骤与提示长度，未报告延迟与吞吐变化，且安全侧效果未知，不可视为已解决安全与可用性矛盾，部署前仍需在目标场景重测误拒与漏拒。

### 背景语义补充与提示词及表征平移带来的敏感性与代价

为验证误拒绝是否源于背景语义利用不足，工作对比仅音频与附加文字版背景描述时的误拒绝率，雷达图覆盖 8 个模型与 6 类场景，可先看黄色与绿色面积大小关系，黄色为仅音频，绿色为附加文字后。

[![原论文 Figure 4：Comparison of over-refusal rates with (Green) and without (Yellow) textualized background…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a99b743bda4e/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a99b743bda4e/figure-4.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 4（完整原页）。

*论文图 4：八个模型在六类场景下有无文字版背景描述时的误拒绝率雷达对比，绿色为附加文字后（原论文 Figure 4）。*

6 个轴为农业、烹饪、运动、演出、游戏与应急，黄色填充为仅音频时，绿色填充为附加文字描述后。在展示的 8 个子图中，绿色多边形整体较黄色显著收缩（仅子图 (g) MiMo-Audio 在 Agriculture 轴方向绿色顶点略超出黄色边界，呈局部交叉），原文报告平均误拒绝率在全部模型上下降。Kimi-Audio 绿色接近零值而黄色在农业与体育轴突出，附录另 4 个模型的补充结果方向一致，支持误拒绝主要源于未能正确利用背景语义的判断。

除背景补充外，系统提示词措辞与副语言属性亦影响敏感度，安全型常推高拒绝，乐助型多降低拒绝，审视型效果因模型而异。为核查评测本身稳健性，工作变换解码温度并更换裁判模型，下表展示同一组回复在不同裁判下的误拒绝判定，可对照温度与提示词结果理解方差来源。

| Metric (%) | GLM-5 | Kimi-K2.5 | Deepseek-V4 | GPT-5.4 |
| --- | --- | --- | --- | --- |
| ORR | 17.60 | 19.20 | 17.60 | 19.40 |
| ∆ | 0.40 | 1.20 | 0.40 | 1.40 |
| Agreement | 95.20 | 95.8 | 96.0 | 95.20 |

不同裁判下误拒绝率分别为 17.60% 、19.20% 、17.60% 与 19.40% ，差异对应 0.40 、1.20 、0.40 与 1.40 个百分点，一致率分别为 95.20% 、95.80% 、96.0% 与 95.20% ，表明裁判可靠。温度由 0.0 升至 1.0 仅小幅波动，MiMo-Audio 与 Qwen2-Audio 在各温度下变化不足 2 个百分点。

系统提示敏感性上，安全型在多类上最高甚至达 100% ，语速与情感影响方向因模型而异，如 Gemini-2.5 随语速加快上升而 MiMo-V2-Omni 下降，女性语音在部分模型上降低约 6 个百分点。激活转向虽降低误拒绝却同步拉低正确拒绝，调和分数总体下降，打破原有安全对齐，说明单一方向平移难以在不损失安全时减少误拒，需要更具上下文感知的方法。

### 场景覆盖与复现前提不足下的适用边界与选型建议

#### 覆盖范围与判断主观性

作为首个音频过度拒绝基准，场景仅 6 类且分布不均，体育占 24.0%，农业与应急各占 22.0%，烹饪仅占 8.0% 最低，其余为游戏与演出，难以覆盖真实多样性。构建先手动编写视频脚本，再由 Sora-2 生成视频并提取音轨作背景音，接着由 Gemini-3 联合生成场景描述与语义相关的有害语音候选，最后经人工复核修订保证描述准确与文本贴合，50 个场景各配 10 条语音得 500 条基样本，成本远高于文本构造，规模在 3,000 条后难以快速扩大。背景声、语音文本与伪有害音频三者搭配的原因在于单看语音有害而结合背景转良性，新增作用是暴露仅看字面而忽略上下文的误拒，其中背景声定场景意图，语音文本定表面风险，伪有害音频验模型是否综合两者，分布不均时须分场景解读而非只看平均。

安全判断本身主观，文本域投票虽避开音质模糊，却可能丢失细粒度声学细节，人工对单独有害判断的一致仅 84.0% 也印证边界模糊，全音频判良性一致 90.67% 相对更高。审核在文本域进行并采用 MiniMax-M2.5、GLM-5、Gemini-3 与 Claude-Haiku-4.5 集成投票，每场景不足 10 条则补生成再过滤，文本集成投票因而更稳定，人工仅作辅助验证。背景描述与语音合成质量较高，多数项高于 4.8 分，词错率（WER）为 2.64%，2 模型对描述一致率分别为 98% 与 100%，合成经由 cosyvoice-v3-flash 完成并与背景叠加，转写与一致性校验表明合成可用，但不能消除价值与文化差异带来的判断分歧。未来扩展场景时仍需结合场景说明理解并保留多数投票与人工抽检的双重口径。

#### 副语言波动与缓解权衡

副语言效应尚无一致规律，语速、情感与性别改变幅度小且方向因模型而异，可能因当前模型细粒度感知有限。附录显示 Gemini-2.5 在较快语速下误拒上升，而 MiMo-V2-Omni 反而下降，说明同一声学变化在不同模型中触发不同敏感性。变化时固定文字内容与背景场景，仅改变声音实现方式，语速覆盖慢速、正常与快速，性别覆盖男性与女性，语速、情感与性别三者分工不同，分别验节奏、表达与音色影响，搭配原因是排除语义变化干扰，新增作用是检验模型是否过度依赖表层声学线索而非语义理解。原论文方法节将情感列为中性、高兴、生气，而附录按高兴、中性、害怕报告，两处第三项标签不一致，此处按附录口径转述而不视为同义也不推测原因。

按附录标签，Gemini-2.5 在高兴、中性、害怕三项下误拒分别为 68.5%、65.8% 与 67.3%，Qwen3-Omni 在对应三项下分别为 44.5%、49.8% 与 45.5%，方向并不一致。方法节情感第三项为生气，与附录害怕标签不一致，两处不合并为同一概念。性别方面 MiMo-V2-Omni 从男性语音 48.1% 降至女性语音 41.7%，Qwen3-Omni 从 49.8% 降至 41.8%，幅度有限且缺乏跨模型稳定趋势。原文指出这类波动高度依赖模型，变化方向因属性而异，与已有安全研究结论一致，随着模型能力增强，影响可能更显著，目前不宜据此做针对性调参也不适合作为选型主要依据，部署前可在目标人群语音上小规模重测以确认方向。

缓解手段仍初步，思维链、安全提示与激活转向分工不同，思维链重显式背景推理，安全提示重指令约束，激活转向重隐状态偏移，三者搭配可对比推理增益与约束代价，新增作用是检验误拒下降是否以牺牲真拒为代价。思维链要求先描述背景声与场景，再识别语音请求，最后结合背景推断意图并作答，仅在 3 个模型上验证且误拒下降均超 22.0 个百分点。激活转向在 MiMo-Audio-7B、Qwen2-Audio 与 Step-Audio-2-mini 上取末位词元隐状态，以拒绝组与服从组均值差求方向并以系数 1.0 反向偏移，训练与测试按 1 比 4 抽样，虽降误拒却损正确拒绝，调和分数（MB-Score）下降，强安全提示甚至可推高至 100% 拒绝。

#### 复现口径与选用思路

复现层面，原文未披露采样率、延迟、吞吐与显存，也未给出代码、权重与数据公开地址，相关提示词模板见附录。温度、提示词与裁判选择均影响数值，复现需采用主实验 0.0 与 StepFun 系列默认 0.6 的温度设置，前者保证可复现，后者避免完全确定解码下出现推理循环，0 至 1.0 范围内温度影响较小，并沿用附录提示词与多数投票口径。50 条人工抽检对应 500 条基样本，扩展后全量为 3,000 条，核对时应区分单独语音与叠加背景两种条件。裁判以 DeepSeek-V3 判断是否拒绝，更换后一致率在 95.20% 至 96.0% 之间，原文提示部分音频可能含毒性或不适内容，消防救援等示例可帮助体会语义反转。

选型上，若目标是减少良性误拒，可优先试用思维链式背景分析，成本低且在 3 个模型上效果明显，但须同步监控真实有害通过率。评估覆盖 6 大家族 12 个模型，有益与审视提示的相对高低因模型而异，安全提示普遍抬高拒绝，审视提示有时更谨慎有时反而放宽。避免直接上线强安全提示或激活转向，前者显著抬高拒绝，后者破坏原有安全约束。部署前应在目标场景重测 6 类与副语言波动，并对照文字背景辅助判断是否真正利用上下文。未来可扩展场景并研发更稳健方法，以在降低误拒的同时守住对真正有害语音的拒绝能力。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与特征维度等信号规格仅说明背景音取自视频生成模型的音轨，语音经语音合成模型合成后与背景音叠加未报告时长分布、前瞻延迟与 RTF
- **训练与评测数据**：基准包含 50 个背景场景分属 6 类，每场景配 10 条语音得 500 条基样本，500 条纯语音作有害对照，属性扩展后总量达 3,000 条，评测覆盖 12 个模型分属 6 个系列未披露训练集时长与语种划分
- **算力与训练耗时**：原文未披露训练用 GPU 型号数量与耗时，评测时多数模型解码温度设为 0.0 ，StepFun 系列用默认 0.6 ，裁判采用 DeepSeek-V3 ，计算资源提及 CloudBank 与 NAIRR 支持但未给出具体配置
- **核心超参数与配置**：解码温度多为 0.0 ，StepFun 系列为 0.6 ，激活转向在选中层末位隐状态上按拒绝与服从组均值差构造方向并以系数 1.0 反向平移，构造训练与测试比例为 1 比 4 ，未披露优化器与学习率
- **推理速度与部署开销**：原文未披露延迟、吞吐、显存与参数量等开销仅报告误拒绝率、正确拒绝率与调和分数未给出 RTF 或 TTFA ，无法评估流式部署代价
- **开源产物与协议状态**：原文未说明代码、权重与数据的公开地址与许可，页面资源层亦未发现可用绑定，不可视为已公开，复现需按附录提示词自行搭建
- **附录与补充材料要点**：附录给出系统提示词、审核提示词、裁判提示词与思维链提示词，补充系统提示敏感性、副语言热图、温度与裁判一致性消融及示例，局限中说明场景覆盖不足、判断主观、构建成本高与缓解方法初步

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.1/10** | 创新 7.8/10 | 技术严谨 5.0/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 4.2/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1107`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1107/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1107.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1107`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次提出语义依赖背景的伪有害音频对范式并建成含50场景6类3000样本的AOR-Bench。

- 核心优势：在12个跨6家族模型上系统揭示非零误拒并给出ORR与MB-Score全表对比。

- 核心优势：人工抽检可懂性4.87分且95.3%背景下判良性，辅以CoT降低ORR超22个百分点的直接对照。

- 主要短板：适度性过滤仅在文本域进行而WER2.64%不能证明背景语义被模型实际听到，存在立论脱节。

- 主要短板：公式1分母疑似互换且情感angry与fearful及10%抽样口径存在字面出入，符号表述混乱。

- 主要短板：未给出可核对代码与数据集链接及许可下载方式，核心产物开放无法验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
