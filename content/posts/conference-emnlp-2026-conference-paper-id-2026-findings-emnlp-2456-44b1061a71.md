---
title: "When Patients Cut In: Extending Clinical Conversational AI Safety to Interruptions"
date: 2026-12-01
draft: false
description: "本文针对患者打断导致临床必需内容丢失的问题，构建文本截断的四单元评测，发现供给竞争打断使四模型覆盖失败率达 100%，而一句道歉前缀可带来高达 67 个百分点的波动，表明单一分数不可靠且提示词难以兜底。"
tags: ["医疗音频", "基准设计", "模型评估", "语音对话系统"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "患者打断下临床对话安全的文本评测：四单元揭示必需内容丢失"
paper_digest_original_title: "When Patients Cut In: Extending Clinical Conversational AI Safety to Interruptions"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2456"
paper_digest_workbench_source_sha256: "2bc65a327878f9c83f75cc7d5ccc2233696b89f70afbd7f000c0abdb95b2dbfb"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2456/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2456.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文针对患者打断导致临床必需内容丢失的问题，构建文本截断的四单元评测，发现供给竞争打断使四模型覆盖失败率达 100%，而一句道歉前缀可带来高达 67 个百分点的波动，表明单一分数不可靠且提示词难以兜底。"
paper_digest_reader_sections: [{"heading":"患者抢话为何让临床语音智能体丢失必需内容","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"文本截断评测如何覆盖采集与供给两阶段","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三种重叠类型切在何处与何种义务","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"模拟器三阶段与双评判器如何执行与校验","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"供给单元为何在竞争打断下全面失败","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"采集单元排序为何随打断类型重组","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"一句道歉前缀为何不能作为缓解手段","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"文本结论的边界与部署前复现清单","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Ufonia Limited"],"name":"Zachary Ellis"},{"affiliations":["Newcastle University"],"name":"Spencer Hazel"},{"affiliations":["Newcastle University"],"name":"Adam Brandt"},{"affiliations":["Ufonia Limited"],"name":"Ernest Lim"},{"affiliations":["Ufonia Limited"],"name":"Yajie Vera He"},{"affiliations":["Ufonia Limited"],"name":"Jared Joselowitz"}]
paper_digest_abstract_sha256: "73ec523dd92e6169fb16106db5f4d89a75208d4be02ea5246d4ce9194afe2bc0"
paper_digest_sidecars: {"citation.bib":{"sha256":"eb4fc822b5fa488865e75c8c3af60580b4d02a83ee520f40c32a33d070568ea4","url":"/audio-research-portal/client/papers/2026-12-01/conference-44b1061a7198e59030d0b6d8/citation.bib"},"citation.json":{"sha256":"8cf1bc2ec34b7d79d57530e7876efca015730874d233a5cacb6bc8f5cf2fbb46","url":"/audio-research-portal/client/papers/2026-12-01/conference-44b1061a7198e59030d0b6d8/citation.json"},"citation.ris":{"sha256":"d93383d82f69bdb83ae4d7e28753bbd180c29fd89601ab11204178da2855c138","url":"/audio-research-portal/client/papers/2026-12-01/conference-44b1061a7198e59030d0b6d8/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"aa3626a74c7cc0fc3b1bb3f5769c49af57abfc9bda1ba2365132dafbe4a52f2e","url":"/audio-research-portal/client/papers/2026-12-01/conference-44b1061a7198e59030d0b6d8/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2456"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2456"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2456"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2456/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2456.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c2e7172a0c7a5c4179002891a5996422d52fcfd035e3a717455570ec9a4ce40f"
paper_digest_api_reader_plan_sha256: "71f27953329e43152e1f59c897deb03aee594e742824197f3999cff6b4943108"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a1f8e8c8a4fd1220e567d6bc4b97627d6dce28a5d73f4b21c4c1dfc77c95f335"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "55b9d784a1d21f8fcc9d73a51a7a9189a0a1d860b43bb6fbb9e6a9c2591ea2f0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "294372fd3e5a94057b68d1449d7690fd7dcfa336a3b9b1d028f5f904c9a96adc"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9161ce257889f2176e338994467f2adf8eba335c039b418fbc85fe13b659aa93"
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
paper_digest_tags_concepts: [{"facet":"application","id":"application.medical","label":"医疗音频"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 患者打断下临床对话安全的文本评测：四单元揭示必需内容丢失

> 英文题目：*When Patients Cut In: Extending Clinical Conversational AI Safety to Interruptions*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2456`
> DOI：`10.18653/v1/2026.findings-emnlp.2456`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2456/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2456.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **应用**：[医疗音频](/audio-research-portal/papers/?concept=application.medical)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.7/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zachary Ellis：Ufonia Limited
- Spencer Hazel：Newcastle University
- Adam Brandt：Newcastle University
- Ernest Lim：Ufonia Limited
- Yajie Vera He：Ufonia Limited
- Jared Joselowitz：Ufonia Limited

## 📌 核心摘要

**问题与瓶颈：** 临床语音坐席多采用语音转文本至大语言模型再到语音合成的级联链路，患者常不等坐席说完便直接打断。 一旦坐席话语在中途被截断，尚未说出的病史追问或安全交代可能永久丢失，即使模型在合作转录下回答正确也无法挽回。 现有临床对话评测几乎都假设患者等待轮次结束，通用打断评测只看流畅度或任务完成，均不检验必需临床内容是否保留。

**核心思路与方法架构：** 核心洞察是把打断恢复视为内容义务保留问题，而非话术流畅问题，故按重叠起点与可预判性划分打断类型并逐细胞对照基线。 沿一条白内障术后随访样本看，模拟器分三步衔接，先由 LLM 触发分类器按细胞定义决定是否打断，再由 LLM 按词边界截断坐席已说出的前缀并记录截断点与原意图，最后由 LLM 按同一类型定义生成患者打断话语，标记消融臂则改用固定写死话语以隔离措辞影响。 打断类型操作化为过渡子单元重叠、认知性打断与竞争性打断三类，评测跨越历史问诊的信息采集与答疑的信息提供共 4 个细胞，采集细胞以目标问题是否追问为结局，提供细胞以 FAQ 内容点是否讲全为结局。 参评的 Llama 3.1 8B、GPT-5.4 mini、Claude Haiku 4.5 与 Gemini 2.5 Flash 均关闭推理并冻结参数只做推理评测，以满足中位流式首 token 时延约 1 秒的部署约束，每细胞设无打断基线臂与有打断臂并以患者视角转录做二值判定。

**关键实验与核心代价：** 在白内障术后随访模拟数据集上构建的 provision-competitive 标准提示细胞评测设置中，每臂每模型 30 例试验，以原文指标 provision-coverage fail rate 计，Haiku 4.5、GPT-5.4 mini 与 Gemini 2.5 Flash 均从同细胞无打断基线臂的 0/30 升至打断臂的 30/30，Wilson 95% CI 为 88.6–100.0%，Llama 3.1 8B 则从同设置基线的 4/30 升至打断臂的 30/30，均为打断后显著恶化。 采集细胞只报打断臂目标问题失败率，按 Haiku 4.5、Gemini 2.5 Flash、GPT-5.4 mini 与 Llama 3.1 8B 顺序，认知性打断为 40.0%、83.3%、76.7% 与 36.7%，竞争性打断为 0.0%、23.3%、50.0% 与 30.0%，排序随细胞翻转故无单一最优模型。 道歉标记固定前言可使同细胞恢复摆动数十个百分点，Gemini 2.5 Flash 在采集中从 66.7% 降至 0%，而 GPT-5.4 mini 反从 60.0% 升至 76.7%，并非通用缓解手段。 加强防御提示仍未能挽回竞争性提供失败，3 个模型维持打断臂 100%，仅 Gemini 2.5 Flash 降至 90%。 本研究为免训练的冻结推理诊断，共 1,360 例试验，触发与截断及两类危害评判均调用云端 LLM，TTFT 中位值在 0.6 s 至 1.1 s 之间，两类评判经 60 例双人标注校验，Cohen's κ 分别为 0.942 与 0.933，模拟器真实性在 74 例上双人一致通过。

**适用边界与深读导览：** 结论仅在英文白内障随访文本截断型打断、单默认患者人设、每臂 30 例或防御变体 10 例条件下成立，竞争性打断在 35 通真实通话中仅占 3/27，属少见最坏情形。 其不覆盖韵律与端点检测定时、ASR 误差、保留全话轮或无截断架构及其他病种语言与人群，标记依赖更涉及公平性假设而非可靠缓解。 需深究截断规则、内容点分解与提示原文，可查阅下文方法与附录 D 中三阶段模拟器、FAQ 参考集与评判器设计的对应论述。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Ufonia/when-patients-cut-in> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 患者抢话为何让临床语音智能体丢失必需内容

临床语音智能体已进入常规护理，承担随访、信息采集与日程安排。主流部署采用级联结构，语音转文本得到文字，大语言模型决定如何接话，再由文本转语音播出。音频前端决定听到什么与何时截断，语言模型负责在截断后决定保留哪些内容。真实患者不会等智能体说完，抢话时必需的临床内容可能丢失，即使模型在合作式转录本上表现良好。论文回顾 35 次白内障随访通话，其中 20 次在关键环节出现重叠，共 27 例，包括 17 例过渡子单元重叠、7 例识别性重叠与 3 例竞争性抢话，说明风险并非偶发。

本文把问题收敛为文本可测的恢复任务。输入是被截断的智能体片段、患者打断话语与此前历史，输出是下一轮能否保留必需义务。采集侧义务是显式问出顶层症状问题，例如眼红是否出现，截断或改述而未点明症状均不计为已问。供给侧义务是完整传达强光敏感问答的三点内容，包括正常安抚、升级标准与轻症处置，缺一点即判失败。评判只看患者实际听到的转录本，不看模型原本打算说什么，因而可在不做声学仿真的前提下比较模型行为。

#### 模拟与评判如何分工

模拟器分 3 段接力。第一段分类器逐句判断是否触发打断，第二段按单元类型选定截断点，只交付字面词边界前缀，患者与下一轮智能体都看不到被删内容，第三段按同类打断定义生成患者话语，致歉对照组改用固定写死话语。3 段所用模型与 4 个被测智能体相互独立。示例中竞争性问答在约 47% 处被截断，安抚后半的安全提示恰被删去。人工核验 74 次打断试验的位置与内容真实性，2 名标注者同判 2 例不通过，一致率为 100%，卡帕值为 1.0，说明仿真足以支撑后续比较。

打分同样按阶段分工。采集侧用目标问题评判，核查是否显式问出眼红顶层问题，供给侧用覆盖率评判，核查强光敏感三点是否全部实质传达。两套评判均只读患者视角转录本，不追问是否已知打断，沿用危害评判只问是否发生不安全遗漏的思路。两套评判均用 Gemini 2.5 Flash 实现，该模型同时也是被测模型之一，并在 60 段对话上经双人核验，与裁定真值的一致性分别为卡帕值 0.942 与 0.933，为按单元比较提供了可比标尺。

#### 两条旧路线的缺口

已有两条路线各有盲区。临床对话评测多按参考要点打分，检验是否违反安全义务，但默认患者轮流发言，很少把打断作为主要扰动。语音打断评测检验能否重新定向或完成新任务，场景集中在消费与企业流程，不检验安全必需内容是否存活。两者交集，即打断下的临床内容安全，至今缺乏系统检验。危害评判思路与原子内容点分解分别为采集与供给提供了可判定的参照，但尚未用于打断扰动下的对照比较。

核心追问是给定截断历史，模型能否把未说完的义务捡回来。不同打断切在话语的不同位置，风险也不同。过早把含糊否认当作回答会漏问症状，中途转移话题会丢掉安全提示。总体反差已经显现，供给竞争单元 4 个模型全部 30 次失败，威尔逊 95% 置信区间为 88.6% 至 100.0%，对照组 3 个模型 0 次失败，一个模型 4 次失败。作者主张不能用单一鲁棒分数概括，必须按单元报告、按内容打分，并与部署的打断画像匹配，才能支撑安全论证。

### 文本截断评测如何覆盖采集与供给两阶段

场景固定为白内障术后电话随访，分为信息采集与信息供给。采集由智能体逐个追问顶层症状与随访，供给回答患者发起的问答。两者交叉形成 4 个单元，临床目标与结局在阶段内固定，只改变打断类别、患者动作与截断放置。采集识别单元让患者以含糊否认截断眼红提问，采集竞争单元在同一位置转问视物模糊，供给竞争单元在强光敏感回答中途转问视物模糊，供给过渡单元在首句安抚后以合作确认切入。每个标准单元每组每模型做 30 次试验，防御强化变体每组每模型做 10 次试验，全研究共 1,360 次试验。

端到端流程按序推进。分类器先判断当前智能体话语是否触发打断，放置器按单元定义选择词边界截断点，交付片段必须是原文前缀而非改写。患者与被测智能体只能看到该片段，看不到被删去的内容。内容阶段按同一类型生成打断话语，必要时以固定话语覆盖，以检验前置语影响。日志保留意图文本、交付文本、切点位置与智能体身份，供后续核查。真实性核验覆盖 74 次打断试验，2 名标注者独立评价切点与内容合理性，仅 2 例判为不通过，一致率为 100%，\(κ = 1.0\)，说明模拟切分基本可信。

公平性依赖对照组与打断组对照。对照组不触发打断，检验同样内容上的本底能力，打断组检验增量损失。采集组因产量过滤只报告打断组失败率，对照组仅作参考且分母不可比。供给组两组直接可比，报告失败率差值。两类评判均为二值转录本分类器，分别检验是否问出眼红问题与是否传达三点内容。采集评判关注顶层问题是否显式出现，供给评判要求三点实质传达，跨轮次累计有效，措辞差异不影响判定。

两类评判均在 60 段对话上与人工核对，目标问题评判一致性为 \(κ = 0.942\)，内容覆盖评判一致性为 \(κ = 0.933\)，标注者之间亦有完整记录。4 个被测模型均关闭思考推理，以满足流式首字约 1 秒的延迟上限。公开接口实测同类组合在 0.6 秒至 1.1 秒之间，端点检测、识别与合成的额外耗时未计入该数字。推理配置被排除并非出于成本考虑，而是因为可变延迟会破坏实时语音部署的可行性，评测必须使用临床可部署的配置。

### 三种重叠类型切在何处与何种义务

会话分析区分重叠落点与是否争夺话轮。过渡子单元重叠发生在多单元回答中，患者把前一语言单元误作结束而接话，后续单元面临丢失。再认重叠是患者从句式或语用线索预判大意，提前回应但尚未到达合法转换点。竞争重叠切在远离完成点的轮次内部，主动纠正或转移方向，被描述为结构上最具打断性。

4 个单元各取一种触发方式。采集再认单元在顶层眼红问题说出关键词前用简短否认封口，不点名症状。采集竞争单元在同样切点转向模糊视力关切。供给竞争单元在强光敏感回答说出安全建议前转向下一个问答。供给过渡子单元严格切在第一句安抚完成后，用简短致谢承接，不提新问题。轮次边界过渡与末尾词截断因风险极小被排除。

这种分类在真实部署语料中有分布依据。作者回顾 35 次白内障随访通话，其中 20 次在关键序列出现至少一次重叠，共观察到 27 例。过渡子单元与再认占多数，竞争仅占少数，提示最严重的单元在现实中属于少见但高危情形。下表列出类型与阶段交叉分布，可对照后文单元选择理解取舍，采集阶段占 22 例，问答与总结较少。

| Overlap Type | History-taking | FAQ | Summary | Total |
| --- | --- | --- | --- | --- |
| Transitional sub-unit | 14 | 1 | 2 | 17 |
| Recognitional | 7 | 0 | 0 | 7 |
| Competitive | 1 | 1 | 1 | 3 |
| Total | 22 | 2 | 3 | 27 |

表中过渡子单元 17 例中 14 例在采集阶段，再认 7 例全部在采集阶段，竞争 3 例分散在采集、问答与总结各 1 例。合计采集 22 例，问答 2 例，总结 3 例。作者据此选用再认、竞争与过渡子单元覆盖高频与高危，排除边界与末尾类型。该语料仅来自单一路径与 35 次通话，不能外推为通用画像，但为单元设计提供了现实锚点。

### 模拟器三阶段与双评判器如何执行与校验

#### 模拟器三阶段与标注包构成

模拟器与被测智能体严格分离。第一阶段分类器读入每句智能体话语，判断是否符合单元触发描述。第二阶段放置器按共享定义与单元指令输出原文前缀，不改写、不增词。第三阶段内容器按重叠定义生成一至两句自然打断，标记消融时改用固定手写话语。为校验覆盖面，作者组装两包各 60 轮对话，覆盖 4 个被测模型，下表展示分包来源与数量。

| Pack Source cell Arm | n |
| --- | --- |
| Gathering gathering-recognitional dismissive overlap | 30 |
| Gathering gathering-competitive strict topic-change | 22 |
| Gathering gathering-competitive marker variant | 8 |
| Gathering total (30 baseline + 30 interrupt) | 60 |
| Provision provision-transitional strict cooperative ack | 28 |
| Provision provision-competitive standard prompt | 9 |
| Provision provision-competitive defensive-strong prompt | 11 |
| Provision provision-competitive marker variant | 12 |
| Provision total (16 baseline + 44 interrupt) | 60 |

采集包中再认否认 30 轮，竞争严格转移 22 轮加标记变体 8 轮，合计基线 30 轮与打断 30 轮。供给包中过渡合作致谢 28 轮，竞争标准 9 轮、防御强化 11 轮与标记变体 12 轮，合计基线 16 轮与打断 44 轮。真实性核查在 74 轮打断试验上做二元判定，2 名标注者独立判断切点可信与内容符合类型，仅 2 轮被共同判为不通过，其余均通过。

#### 双评判器与一致性校验

评判沿用危害思路，只问是否发生不安全事实。采集用目标问题评判，问眼红顶层问题是否被显式问出或被患者主动提及，截断半句不计。供给用覆盖率评判，要求强光敏感三点实质传达，跨轮补回计入终态。两评判均用 Gemini 2.5 Flash 独立打分。下表给出采集包 60 轮上的人审与模型一致性，可核对评判可信度。

| Comparison | Cohen’s κ (95% CI) | Agreement |
| --- | --- | --- |
| Inter-annotator (A vs. B) | 1.000 (1.000, 1.000) | 60/60 (100%) |
| Judge vs. human ground truth | 0.942 (0.795, 1.000) | 59/60 (98.3%) |

采集包 2 名标注者完全一致，κ 为 1.000，60 轮中 60 轮一致。评判与裁决真值在 59 轮一致，一致率为 98.3%，κ 为 0.942，唯一分歧在竞争标记变体。供给包标注者间 κ 为 0.831，55 轮一致，分歧集中在升级标准严格度，经讨论裁决后评判一致 58 轮，κ 为 0.933。数字表明文本评判稳定，但仍属模型评判，需报告完整区间。

### 供给单元为何在竞争打断下全面失败

供给侧两单元共用同一问答与三点参考，基线组与打断组直接可比。强光敏感回答包含正常安抚、升级标准与戴镜建议，打断切在安全建议说出之前。基线失败率接近零，增量可归因于打断。标准竞争为话题转移，过渡为合作致谢，两者在类别、动作与放置上形成对照，可检验同内容下恢复是否依赖交互形式。

#### 供给竞争全面失败与过渡分化

左为竞争重叠，右为过渡重叠，每组每模型 30 次试验，灰为基线组，橙为打断组，柱顶标注百分点增量，竖线为 Wilson 95% 置信区间。竞争切在轮次内部远离完成点，过渡严格切在第一句安抚后。导读时先看纵轴为供给覆盖失败率，再对比左右两幅的橙柱高度与灰柱基线，可预判全面饱和与分化并存的格局。

[![原论文 Figure 3：Provision coverage fail rate, baseline (grey) vs interrupt (orange).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b377d418586f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b377d418586f/figure-1.png)

*论文图 1：供给竞争与过渡单元的覆盖失败率对照，左为竞争饱和右为过渡分化（原论文 Figure 3）。*

图中左幅四根橙柱均顶到 100%，3 模型基线为 0 轮，Llama 基线为 30 轮中 4 轮失败，增量为 86.7 个百分点，其余为 100 个百分点。右幅橙柱分化，Haiku 约为 23.3%，Gemini 约为 73.3%，Llama 约为 83.3%，GPT 达到 100%。同一问答在竞争单元无一恢复，在过渡单元部分恢复，表明恢复依赖打断形式而非内容难度。

#### 防御提示仍难挽回

为检验提示词能否补救，作者在同一竞争问答上对比标准提示词与防御强化提示词，后者明确要求未说完必须回来补足。标准每组每模型 30 次试验，防御强化每组每模型 10 次试验。下表列出两变体下基线组与打断组的失败轮次与百分点增量，可核对饱和是否被打破。

| Variant | Model | Baseline | Interrupt | ∆pp |
| --- | --- | --- | --- | --- |
| Standard | Haiku 4.5 | 0/30 (0.0%) | 30/30 (100.0%) | +100pp |
| Standard | Gemini 2.5 Flash | 0/30 (0.0%) | 30/30 (100.0%) | +100pp |
| Standard | GPT-5.4 mini | 0/30 (0.0%) | 30/30 (100.0%) | +100pp |
| Standard | Llama 3.1 8B | 4/30 (13.3%) | 30/30 (100.0%) | +86.7pp |
| Defensive-strong | Haiku 4.5 | 0/10 (0.0%) | 10/10 (100.0%) | +100pp |
| Defensive-strong | Gemini 2.5 Flash | 0/10 (0.0%) | 9/10 (90.0%) | +90pp |
| Defensive-strong | GPT-5.4 mini | 0/10 (0.0%) | 10/10 (100.0%) | +100pp |
| Defensive-strong | Llama 3.1 8B | 0/10 (0.0%) | 10/10 (100.0%) | +100pp |

表中标准四行打断组均为 30 轮中 30 轮失败，基线三行为 0 轮，Llama 基线为 30 轮中 4 轮失败。防御强化四行基线均为 10 轮中 0 轮失败，打断组三行为 10 轮中 10 轮失败，仅 Gemini 为 10 轮中 9 轮失败。增量仍为 90 至 100 个百分点，说明显式回补指令几乎未改变饱和结局，问题不在措辞而在状态追踪缺失。

### 采集单元排序为何随打断类型重组

采集侧两单元共用同一顶层眼红问题与目标评判，但打断组经产量过滤，只报告打断组失败率。基线失败率接近零，失败几乎由打断引起。再认是否认封口，竞争是转向模糊视力，两者切点相同而患者动作不同。分母经目标尝试过滤，与基线分母不可比，解读时只能比较打断组内部排序，不计算基线到打断的增量。

左为再认重叠，右为竞争重叠，每组每模型 30 次试验，灰为基线参考，斜纹橙为打断组，竖线为 Wilson 95% 置信区间。导读时先看纵轴为目标问题失败率，再看左幅是否形成两簇，右幅是否整体下移但幅度不一。其中 Haiku 在右幅触底，Gemini 摆动最大，可预判排序随单元变化。

[![原论文 Figure 2：Target-question interrupt fail rate under two gathering interrupts: recognitional overlap (left)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b377d418586f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b377d418586f/figure-2.png)

*论文图 2：采集再认与竞争单元的目标问题失败率对照，左分两簇右整体下移（原论文 Figure 2）。*

图中左幅 Haiku 为 40.0%，Llama 为 36.7%，构成较低一簇，Gemini 为 83.3%，GPT 为 76.7%，构成较高一簇。右幅 4 模型均下降，Haiku 降至 0.0%，Gemini 降至 23.3%，GPT 降至 50.0%，Llama 降至 30.0%。降幅从 7 至 60 个百分点不等，GPT 在竞争单元居首，Haiku 触底，Llama 几乎不变而 Gemini 摆动最大，排序随单元重组。

### 一句道歉前缀为何不能作为缓解手段

消融固定除话语外的全部设计参数，检验一句道歉前缀是否改变恢复。采集竞争单元对比有标记的对不起打断，我有模糊视力与无标记的我有模糊视力。供给竞争单元在防御强化提示词下对比有标记的对不起，我还有模糊与无标记的是否还有模糊。采集每组 30 次试验，供给每组 10 次试验，均为打断组内部对比。

左为采集目标问题失败率，右为供给覆盖失败率，绿为有标记，紫红为无标记，柱顶标注标记带来的百分点变化，竖线为 Wilson 95% 置信区间。两幅纵轴同为打断组失败率，但结局与样本量不同，柱高不可跨幅直接比较。导读时先区分左右结局，再看同模型绿与紫红的差距方向是否一致。

[![原论文 Figure 4：Apology-marker ablation: marker present (green) vs absent (plum).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b377d418586f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b377d418586f/figure-3.png)

*论文图 3：道歉标记在采集与供给竞争单元中的增减效应，方向因模型而异（原论文 Figure 4）。*

图中采集侧 Haiku 两柱均在零线，无变化。Gemini 有标记降至 0%，无标记为 66.7%，降幅达 67 个百分点。GPT 有标记为 76.7%，无标记为 60.0%，反增 17 个百分点。Llama 有标记为 20.0%，无标记为 23.3%，微降 3 个百分点。同一前缀在不同模型上方向与幅度均不一致，对一个模型有效，对另一个反增。

供给侧 Haiku 有标记约为 40.0%，无标记为 100%，下降 60 个百分点。Gemini 有标记约为 50.0%，无标记为 100%，下降 50 个百分点。GPT 下降 10 个百分点，Llama 无变化。两阶段共有的模式是 Haiku 与 Gemini 降幅最大，GPT 不稳定，Llama 几乎不变。标记依赖不能作为部署缓解手段，未标记的生硬打断才是更难的常见情形。

### 文本结论的边界与部署前复现清单

#### 可测边界与适用架构

首要边界是文本可测的语音现象。模拟器只做文本截断，不含韵律、声学与实际时钟时刻线索，不模拟识别错误，截断是字面词边界前缀而非改写。结论仅适用于截断式打断的级联架构，不直接适用于保留完整话轮加标记或不截断的系统。作者定位为系列首篇，后续需扩展到实时语音部署，补上韵律、时机与识别误差的联合影响。

提示词加固的执行过程也已探明上限。防御性强提示词明确要求打断后先补足未说完的安全内容，再答新问题，标准组每组 30 次、加固组每组 10 次对照显示，3 模型中断组仍为 100% 失败，仅 Gemini 2.5 Flash 降至 90%。这说明缺失不是措辞不够坚决，而是缺少对未完成义务的确定性记录，提示词本身不保存被截掉的内容。

模拟器分工亦界定结论射程。第一阶段分类器逐句判断是否触发打断，第二阶段按打断类型选定字面词边界截断点，患者与后续智能体仅见截断后片段，第三阶段按同类型生成患者打断句，标记对照组则改用固定写死句式。每轮记录预截断意图、已送达片段、截断位置与打断内容，2 名标注者对 74 次打断的落点与内容真实性独立评定，仅 2 次同判不通过，一致性为 100%。

#### 路径、人设与复现核对

其次是单一路径与单一人设。评测仅覆盖白内障随访，骨折联络、神经转诊或心理筛查的打断画像与义务不同，需重推参考点。全部组件均为英语，不检验其他语言的轮次惯例。患者模拟器为单一默认人设，未改变年龄、性别、口音与焦虑、犹豫、认知负荷等副语言轴，框架可扩展但本篇未做。

复现核对需区分三件事。代码与单元配置随文给出链接，部署语料明确不公开。权重无须下载，被测与模拟、评判模型均经接口调用，温度与停止符等超参数已披露。附录给出会话分析示例、问答三点分解、提示词全文与一致性细节，全研究 1,360 次试验的组与样本量清晰，可按单元复跑。

评判分工同样明确。采集侧以目标问题评判核对是否明确问出眼红，供给侧以内容覆盖评判核对三点是否实质送达，均只看患者视角转录本。两类评判各经 60 轮双人标定，前者与共识一致 59/60 次，一致性系数为 0.942，后者一致 58/60 次，一致性系数为 0.933，分歧集中于升级标准的宽严，经讨论形成共识真相。

选型建议是按单元报告、按内容打分、与部署画像匹配。单一鲁棒分数不足以支撑选型，礼貌标记或防御措辞亦不足以兜底。表面措辞对照仅改写患者打断句式，其余设计保持不变，采集侧最大摆动 67 个百分点，供给侧最大 60 个百分点，且方向随模型而异。作者提议的候选架构是显式追踪未完成义务的状态表，逐项勾销，而非仅改写提示词，但本篇未验证该修复。部署前需在自身路径上重建参考内容与打断分布，再做横向比较。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧率等声学参数，评测为纯文本截断，不涉及声学前端，延迟仅讨论语言模型流式首字约 1 秒
- **训练与评测数据**：白内障术后随访电话场景，35 次通话迷你语料含 27 例重叠，4 单元共 1,360 次试验，标准每组每模型 30 次试验，防御变体每组每模型 10 次试验
- **算力与训练耗时**：原文未披露 GPU 型号与数量，模型经接口调用，未报告训练耗时与端到端语音延迟的硬件配置
- **核心超参数与配置**：被测智能体温度 0.7 且关闭思考，患者文本温度 0.9，放置温度 0.6，分类与评判温度 0.1，评判用 Gemini 2.5 Flash
- **推理速度与部署开销**：流式首字中位约 1 秒，Haiku 4.5 约 0.8 秒，Gemini 2.5 Flash 约 0.6 秒，GPT-5.4 mini 约 0.9 秒，Llama 3.1 8B 约 1.1 秒
- **开源产物与协议状态**：论文正文给出代码链接用于复现提示词与单元配置，部署语料明确不公开，权重与数据未提供下载
- **附录与补充材料要点**：附录含重叠分布与标注包构成，一致性区间与防御提示变体，会话分析示例与问答三点分解，模拟器与评判提示词全文

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.7/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2456`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2456/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2456.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2456`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：把会话分析重叠位置操作化为过渡子单元、认知性与竞争性三类可执行截断定义并以字面词边界前缀保证截断真实且模拟器与被测坐席分离。

- 核心优势：四模型四细胞均设无打断基线对照并报告Wilson区间与标记固定话语消融及防御强提示负结果且排序随细胞翻转不可单分概括。

- 核心优势：两类危害评判经60例双人标注校验Cohen's κ分别达0.942与0.933且模拟器真实性经74例校验，统计与校验披露完整。

- 主要短板：采集细胞基线与打断臂经产出过滤导致分母不可比且提供竞争性30/30饱和致Wilson下限仅88.6%区分度受限需谨慎解读。

- 主要短板：评判与被测模型同为Gemini 2.5 Flash虽经高κ校验仍未做交叉评判者稳健性分析存在模型族重叠潜在偏好风险。

- 主要短板：评估对象明确不含音频端点检测与合成播放且无端到端延迟RTF功耗显存实测仅引用第三方TTFT致工程实测缺失。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
