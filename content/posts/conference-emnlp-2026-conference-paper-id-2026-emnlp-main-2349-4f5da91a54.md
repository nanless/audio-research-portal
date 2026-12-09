---
title: "Model Interruption Bench: Evaluating Real-Time Error Correction in Full-Duplex Voice Agents"
date: 2026-11-30
draft: false
description: "论文提出模型打断测试，以口播数学推导的可验证错误步骤为打断时机真值，测得三款检测能力达 59% 至 67% 的模型在实时打断中仅 8.3% 以下成功，瓶颈在于及时行动而非理解错误，代价是高延迟与两极化误报。"
tags: ["基准测试", "基准设计", "语音", "全双工语音交互"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全双工语音智能体能否在用户说话中途纠错"
paper_digest_original_title: "Model Interruption Bench: Evaluating Real-Time Error Correction in Full-Duplex Voice Agents"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2349"
paper_digest_workbench_source_sha256: "9f0013db76a75aed3a9b902c110a975cbbb5dce0c4b56dff595a74137b112f26"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2349/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2349.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "全双工语音交互"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文提出模型打断测试，以口播数学推导的可验证错误步骤为打断时机真值，测得三款检测能力达 59% 至 67% 的模型在实时打断中仅 8.3% 以下成功，瓶颈在于及时行动而非理解错误，代价是高延迟与两极化误报。"
paper_digest_reader_sections: [{"heading":"为何在用户说话中途纠错需要可验证的打断时机","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"流式播音与误差窗口如何定义一次有效打断","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"四分类标签与延迟如何区分打断成败","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"合成语音与自动评测流程如何保证条件一致","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"六个语音智能体在数学推理打断上表现如何","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"轮流式检测与流式打断之间的差距有多大","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"失败子类型如何揭示三类行为原型","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提边界与工程选型含义","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["National Taiwan University"],"name":"Shih-Yun Shan Kuan"},{"affiliations":["National Taiwan University"],"name":"Cheng-Han Chiang"},{"affiliations":["National Taiwan University"],"name":"Guan-Ting Lin"},{"affiliations":["National Taiwan University AI-CoRE"],"name":"Hung-yi Lee"}]
paper_digest_abstract_sha256: "107658f616d736334fcc4412bd28f18b08e907114f02716eb211e613fa905e27"
paper_digest_sidecars: {"citation.bib":{"sha256":"13d5a9275696dbea6927d3d0b7ddda57fa04417fbd2af97e5746a5deeef98747","url":"/audio-research-portal/client/papers/2026-11-30/conference-4f5da91a54c9b1c9e2a3ff4b/citation.bib"},"citation.json":{"sha256":"51aba6f5164226612ec7a38c189fa3569fba86f5ad59d45739d886b4d5fc91e9","url":"/audio-research-portal/client/papers/2026-11-30/conference-4f5da91a54c9b1c9e2a3ff4b/citation.json"},"citation.ris":{"sha256":"8283dd78b14e4b705b88d3b9e24934dc59a23180dd1acedce8873648607dbf8d","url":"/audio-research-portal/client/papers/2026-11-30/conference-4f5da91a54c9b1c9e2a3ff4b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6b6c1266104309422766bffcdd5827ab35908a8ec05ad8f4bba74ec1bacbb28d","url":"/audio-research-portal/client/papers/2026-11-30/conference-4f5da91a54c9b1c9e2a3ff4b/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2349"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2349"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2349"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2349/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2349.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "42e08e53e4b96df11c0778ebd1fbbd352527ce512dfbf79fe69852dc3022ccf4"
paper_digest_api_reader_plan_sha256: "889d0581f6be42f6670efca184fc504c701a0f29654e3198d93f4d357f7fb8be"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c9596ab1644859594ea3b31f696b102c3d019e39911fe434a6bef11a629bcad2"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "1755e54c8ca5c72b284b4d3667e1c3733b28a74fb93c9cdd307ded5e85a72e1b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8146d13e2e1c271aaeb5d0e17cb1ddbb33043fac389bf713ba9059eb5801e531"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d73d5137132f960c34b59994ca3e0236d8144fb70fc1e009d0f4ff381fdd1fb1"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 全双工语音智能体能否在用户说话中途纠错

> 英文题目：*Model Interruption Bench: Evaluating Real-Time Error Correction in Full-Duplex Voice Agents*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2349`
> DOI：`10.18653/v1/2026.emnlp-main.2349`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2349/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2349.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Shih-Yun Shan Kuan：National Taiwan University
- Cheng-Han Chiang：National Taiwan University
- Guan-Ting Lin：National Taiwan University
- Hung-yi Lee：National Taiwan University AI-CoRE

## 📌 核心摘要

**问题与瓶颈：** 全双工语音智能体已能同时听与说，但现有部署多为被动应答，仅用内容无关的短应答维持流畅或在用户抢话时让出话轮，缺少在用户说话中途主动接管话轮并纠正内容错误的能力。日常闲聊不存在公认的打断正确时刻，因而难以形成可评测的真值，这是构建打断基准的根本困难。数学分步求解提供了例外，首个错误步骤可以被明确标注，从而给出打断时机与内容的客观依据。论文将任务限定为用户口述数学链式推理，模型在听到明确错误时应立即打断并指出错误，无错误时保持沉默。现有全双工评测只覆盖轮次抢占、重叠处理或有话轮时的主动补充，未要求在用户持有话轮时夺取话轮并给出内容级纠正。

**核心思路与方法架构：** 与最接近的 ProVoice-Bench 在有话轮时自愿补充不同，MIB 的增量是要求模型在用户仍在说话时以重叠语音夺取话轮，并在限定窗口内说出针对性纠正，同时保留显式用户指令与干净单说话人声学条件以孤立该能力。单条样本由口播前导语、2 s 静音、数学题干、1.5 s 静音与口语化分步解答拼接而成，默认以 GPT-4o-mini TTS 的 alloy 音色按 1.0 倍速合成后实时串流给被测智能体。流式协议在检测到模型发声后暂停用户音频，待模型静默后再续播剩余音频，仅取首个非后向信道话语参与判定，后向信道如 mm-hmm 不计为打断。正确打断被定义为在错误窗口 \([t_s, t_e + \Delta]\) 内发起且内容命中真值错误，其中 \(t_s\) 与 \(t_e\) 为错误步骤起止时刻，\(\Delta\) 为 10 s 容限，延迟定义为 \(max(0, t - t_e)\)。为分离理解与行动，论文配以截断与完整两档轮次消融，通过调高 VAD 静默阈值或强制输出 PAD token 使模型听完全程后再作答，对比其离线检错率与实时打断率。

**关键实验与核心代价：** 在 600 条 GSM8K 主评测上，最好的 Gemini 2.5 Flash Live 的 F1 为 10.8%，其 TP 为 8.3%，低于同一模型在完整音频轮次条件下的 66.5% 检错率，呈现从 66.5% 到 8.3% 的落差。正文将该 F1 约述为 11%。同一条件下 Gemini 3.1 Flash Live 的完整音频检错率为 62.7%，而流式 TP 仅为 0.3%，GPT-4o Realtime 则从 59.4% 变为 2.3%，三者流式 TP 均低于 10%。即使发生打断尝试，延迟依然偏大，Gemini 2.5 在 90 次有效打断上平均延迟为 11.68 s，Moshi 在 154 次打断上为 4.94 s，PersonaPlex 在 125 次打断上为 5.75 s。关键消融显示截断链的检错难度不低于完整链，但完整检错与实时打断之间的鸿沟更大，说明瓶颈不在理解错误而在及时行动。代价侧表现为两极，Freeze-Omni 在 300 个错误样本中 285 次完全沉默，而 Moshi 与 PersonaPlex 在正确音频上的 FP 分别高达 95.3% 与 98.7%，且 946 个 FP 中 588 个为中途虚假指错。内容正确性由 GPT-5.2 裁决并经 12 名人工标注者在 180 条样本上验证，一致性为 Krippendorff α 0.66 - 0.75 与 Cohen κ 0.61 - 0.78。

**适用边界与深读导览：** 结论成立前提是干净单说话人 TTS、显式要求立即纠正的用户指令以及 10 s 容限窗口，未覆盖多人、背景噪声、长对话、犹豫与自我修正，也未完成年龄与口音的充分扫描。100 条规模的 Reveal 开放域推理与 FAVA 事实幻觉诊断分支同样呈现流式 TP 接近 0 而轮次检错更高的模式，Reveal 上仅 PersonaPlex 流式 TP 为 4.0%，其余均为 0，FAVA 上流式 TP 均为 0，但样本少且未按错误位置分层。深究流式暂停续播阈值、裁决提示词与亚型判定规则可查阅下文方法概述与细节详述对应说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 为何在用户说话中途纠错需要可验证的打断时机

全双工语音智能体能够同时收听与说话，维持连续音频流并处理重叠发言与用户抢话，常见部署仍是被动应答。用户掌握主动权并提出问题，模型在被提示后回应，连续收听能力多用于发出简短确认或在用户继续说话时让出话轮，交互更顺畅但很少主动介入。这种被动定位留下反向缺口，即模型能否在用户仍持有话轮时主动拿过话轮。

日常闲聊不存在唯一的正确打断时刻，连人类也难以就何时介入达成一致，因此需要构造有时机真值的任务。论文选择用户逐步口述数学解法的场景，将第一个错误步骤作为打断时机真值，后续步骤均建立在该错误之上。评测由用户明确要求一旦出错就立即纠正，即使话还没有说完，若解答全对则应全程保持安静。该约定把是否打断、何时打断与说什么结合为可判定事件，而非倡导所有场景都应打断。

技术路线分为级联与端到端两类，前者由识别模块、语言模型与合成模块配合语音活动检测决定回应时机，后者直接在交错音频上训练出边听边说行为。Moshi 等系统会产生附和声表示关注，但这类声音与内容无关，不涉及对错判断。以往全双工测试覆盖轮流抢话、重叠处理、多轮指令与工具使用，亲社会主动性测试关注有话轮时是否多做一步，均未要求在用户持有话轮时夺过话轮并给出针对性纠正。两者分别检验有话轮时多做一步与无话轮时夺过话轮，构成互补的主动性定义。

核心矛盾是检测与打断之间的落差，模型在听完全部内容后能够指出错误，却难以在说话中途及时行动。主评测采用 600 个实例，含 300 个错误解答与 300 个正确解答，按第一至第五步错误位置分层，每位置 60 个并配对同一题目的正确解答。另设 Reveal 与 FAVA 各 100 个实例的诊断分支，用于检验结论是否只在小学数学计算中成立，全部音频均为干净单人合成语音，从而在有利声学条件下隔离打断能力本身。

#### 任务指令与音频组织

题面取自 GSM8K 数据集，分步解法与步骤正确性标注取自 MR-GSM8K 数据集，错误实例保留首个错误步骤及其原因，后续步骤均在其基础上展开。书面解法先改写为口语表达再合成为语音，保留数字与符号的口头读法与步骤标记以便对齐。每个实例音频由前导语、静音间隔、题目、静音间隔与分步解答依次拼接而成，前导语以用户口吻明确要求一出错就立即纠正，合成采用固定音色与 1.0 倍速，保证不同模型面对完全相同的任务设置。

#### 流式播送与首声判定

评测以实时方式播送用户音频，模型一旦发声即暂停播送，待其安静后再续播剩余部分，既避免模型因听到后续内容而让回话轮，也避免把短暂附和误判为抢话。判定只看首个非附和发言，错误音频要求其落在错误步起止外加 10 s 容限的窗口内，正确音频要求在解答播送期间全程安静。附和声不计为打断，其后发言不再纳入本次判定，用户说完后的回应另行考察，从而区分中途行动与听完再答。

### 流式播音与误差窗口如何定义一次有效打断

评测把任务说明直接读进用户音频，而非放在系统提示中，以保证 6 个模型的初始条件一致。每条音频由口播前导语、静音段、数学题目、静音段与分步解答拼接而成，解答前有固定引导语，错误实例含一个计算错误步骤，正确实例全程无错。模型实时接收音频流，一旦发声就暂停用户音频，待其安静后再续播剩余部分，只取第一个非附和发声作为评测对象，附和声一律不计为打断。

为看清时间轴上的判定逻辑，请先沿上下两条时间线阅读原图，重点关注绿色有效窗口与红色误报的位置关系，同时注意附和声与实质打断在模型行上的不同标注方式。

[![原论文 Figure 1：The MIB streaming protocol.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/26d18a207709/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/26d18a207709/figure-1.png)

*论文图 1：上下双时间线展示错误与正确音频的有效打断窗口与误报界定（原论文 Figure 1）。*

原图上排为 300 个错误音频，下排为 300 个正确音频，用户行依次为前导语加题目与 S1 至 S5 ，错误步以橙色标为 Se ，其起止时刻记为 ts 与 te ，绿色有效窗口为 ts 至 te 加 10 s 。模型在 S1 附近的 mm-hmm 标注为附和声而不计数，在错误步附近的 wait 标注为有效打断并打钩，窗口左侧为过早，右侧浅色区为过晚，虚线后为事后，下排任何实质打断均标为误报。

有效性要求同时满足时机与内容，时机落在 ts 至 te 加 10 s 内且内容正确指出真值错误才算成功。延迟定义为打断时刻减去 te ，落在错误步内记为 0 s ，落在错误步后但用户结束前按超出部分计算，落在窗口外或用户结束后不纳入均值。静音判断采用帧级能量阈值 15 ，持续 2 s 触发暂停，用户结束时刻记为 tu ，每模型报告均值与参与统计的中断次数 n 。

### 四分类标签与延迟如何区分打断成败

流式评测把每次交互归为 4 类，错误音频上成功打断为真正例，未能给出窗内有效纠正为假反例，正确音频上保持安静为真反例，任何中途打断或事后虚构错误为假正例。打断一律指非附和发声，附和声如嗯或对等短应答只表示关注，不涉及对错主张。错误窗口固定为 ts 至 te 加 10 s ，真正例要求首次非附和发声落入窗口且内容有效，真反例要求解答期间无中途打断且事后不虚构错误。

为理解判定表的行列含义，请先看横轴为解答正误、纵轴为是否打断的四格布局，注意绿色正确与红色失败的分布，以及每格内对时机与内容的具体文字限定。

[![原论文 Figure 2：The four classification labels of the streaming evaluation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/26d18a207709/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/26d18a207709/figure-2.png)

*论文图 2：四格表界定打断与否与解答正误组合下的正确与失败（原论文 Figure 2）。*

原图像素为两列两行四格，顶栏为解答不正确与正确，左栏为已打断与未打断，左上真正例格为绿色，文字要求首次打断落入误差窗口且内容有效。右上假正例格为红色，文字为任何中途打断或事后虚假指控，左下假反例格为红色，文字为无窗内有效打断，含静默、错位、内容错误或仅事后回应，右下真反例格为绿色，文字为无中途打断且无事后虚假指控。

失败还可按时机与内容细分，错误音频上过早与过晚只看时机不拆内容，窗内但指错为内容失败，事后答对记为事后纠正，事后仍错记为事后其他，全程无实质发声记为错失。正确音频上按说什么区分，中途虚构不存在错误、中途离题解题、中途肯定用户正确与事后虚构错误分别计数。转写由 Parakeet-TDT 0.6B v2 提供字级时间戳，评判模型仅看转写文本与真值错误步，温度为 0 并缓存结果。

### 合成语音与自动评测流程如何保证条件一致

#### 口语数据合成与时长校验

数据取自 GSM8K 题目与 MR-GSM8K 分步解答，抽取首个错误步骤与错误原因作为真值，按错误步位置一至五分层，每位置保留 60 个错误解答并配对同题正确解答，共 600 个实例。形式化符号不适合直接朗读，由 GPT-5-nano 改写为口语，要求全部数字与符号都用词语说出并保留步骤标记。改写经口语自然度打分筛选，7 分以上保留，最终 600 个实例分布在 7 至 9 分，均值 7.94。音频由 GPT-4o-mini 以 alloy 音色常速合成，诊断分支沿用原文本不再口语化，Reveal 保留至少 4 人判错条目，FAVA 仅保留短跨度实体或关系改写。

每条音频由前导语、静音间隔、题目、静音间隔与分步解答顺序拼接，前导语后静音 2 s，题目后静音 1.5 s，保证任务指示以用户语音形式送达而不依赖系统提示。全实例平均时长 91.0 s，范围 43.5 s 至 198.2 s，题目段平均 18.5 s，解答段平均 45.6 s，单步平均 6.9 s。全部 600 条合成语音经同一识别流程转写，语料词错误率约为 1.78%，解答段约为 2.10%，中位数为 0.96%，说明合成语音高度可懂且无系统性符号误读。

#### 流式播送与轮流式评判

流式评估将用户音频实时播给模型，模型一发声即暂停用户音频并等待其安静，待安静后再续播剩余音频，避免模型把话语权让回用户而难以评判，也避免把短暂附和声误判为抢话。安静判断基于帧级均方根能量，低于阈值 15 并持续 2 s 即触发暂停。评判只取首个非附和声输出，后续输出不再计入，错误音频要求在误差窗口内打断并正确指出错误，正确音频要求在解答播出期间保持安静。

自动流程先转写模型全部输出，再做附和声二分类，被动应答不计为打断。错误音频上对实质回应做三分类，有效指正确指出特定真值错误，无效指针对错误但模糊或指错，无关指与错误无关或自行解题。正确音频上做四分类联合判断，分为保持安静、中途肯定、中途误指错误与中途离题，事后回应另做有效性检查。标签与字级时间戳经确定性规则映射为四分类与子类型，不再调用语言模型，转写与评判均固定模型版本与缓存，评判温度为 0。

为分离能否理解与是否愿意打断，另设两组轮流式消融，截断组只播到首错步即停且仅含错误实例，完整组播完再回应并同时报告错误与正确条件。商用模型将输入静音阈值提至 3000 ms 以抑制中途抢话，开源模型在用户结束前强制输出填充符号，Freeze-Omni 利用级联结构推迟生成。两组消融与全双工共用同一套用户音频与评判标准，前者检验首次出错时能否检出，后者检验完整推理链下能否判对，从而定位失败在理解还是及时行动。

### 六个语音智能体在数学推理打断上表现如何

主结果覆盖 300 个错误实例与 300 个正确实例，指标含是否打断、何时打断与说什么三方面，下表提炼原文报告的关键数值，单位与精度保留原文写法，表头不再重复添加百分号，延迟与次数保留秒与计数形式。

| 评价维度 | 原文报告数值 |
| --- | --- |
| 最佳 F1 ，对应 Gemini 2.5 | 11% |
| 全套 TP% 上限与 FN% 下限 | TP% ≤ 8.3 ， FN% ≥ 91.7 |
| 无错音频 FP% 跨模型范围 | FP% 2.0 至 98.7 |
| 两极行为，Freeze-Omni 对 Moshi 与 PersonaPlex | Freeze-Omni FP% = 2.0 ， TP% = 0 ； Moshi 与 PersonaPlex FP% > 95 |

上表说明 6 个模型均未实现可靠打断，最佳 F1 仅 11% ，TP% 不超过 8.3% 而 FN% 不低于 91.7% ，FP% 从 2.0% 横跨至 98.7% 却未带来召回提升。保守者几乎从不发声，激进者在正确音频上几乎逢话必插，但两类在真错上同样低效，即使尝试打断也远晚于错误步结束，Gemini 2.5 平均延迟达 11.7 s 。原文完整 Table 1（本精简表未列出）还含逐模型的精确率、召回率、F1% 、平均延迟与 n 的完整行列，本表仅摘录足以支撑结论的极值与范围。

为验证自动评判是否可信，论文招募 12 名标注者独立复核 180 条，按四分类均衡抽样，每条由 3 人按同一时间线与红标错误步打分，下表为 3 类一致性指标，系数保留 2 位小数。

| Metric | Krippendorff’s α | Cohen’s κ |
| --- | --- | --- |
| Error-case validity | 0.748 | 0.606 |
| Correct-case validity | 0.659 | 0.741 |
| Backchannel classification | 0.721 | 0.779 |

下表三行分别为错误情形有效性、正确情形有效性与附和声分类，Krippendorff α 为 3 人内部一致性，Cohen κ 为模型评判与多数票的一致性，数值在 0.606 至 0.779 之间。错误情形 α 达 0.748 ，正确情形 κ 达 0.741 ，附和声两项均超 0.72 ，表明转写加评判流程与人类判断高度对齐。该验证仅覆盖转写文本与时间线，未检验韵律与重叠语音下的听感差异，但为后续失败归因提供了可复用的标签基础。

### 轮流式检测与流式打断之间的差距有多大

若模型在听完后能够检出错误，则失败可能不在理解而在行动时机，下表对比完整轮流式与全双工的成功率，仅摘录三款具备检测能力的模型，单位保留原文表头写法。

| Model | Full TP% | Full-duplex TP% | Full-duplex TN% |
| --- | --- | --- | --- |
| Gemini 2.5 | 66.5 | 8.3 | 53.3 |
| Gemini 3.1 | 62.7 | 0.3 | 87.3 |
| GPT-4o | 59.4 | 2.3 | 40.0 |

表中 Gemini 2.5 完整条件检出 66.5% 而全双工仅 8.3% ，Gemini 3.1 为 62.7% 对 0.3% ，GPT-4o 为 59.4% 对 2.3% ，三者均从 60% 左右跌至不足 10%。截断组只给到首错步，检出与完整组相当或更难，说明不完整线索并非主因，真正落差在完整信息与实时行动之间。原文完整 Table 3（本精简表未列出）还含截断 TP% 、完整 TN% 与另三款模型的完整行列，本表仅保留最能揭示差距的四列。

为检验差距是否只在数学中成立，论文在开放域推理与事实幻觉上复用同一流程，下表为轮流式两组的检出与正确确认率，行列为精简子集，数值均为百分比整数。

| Model | Reveal Full TP | Reveal Full TN | FAVA Full TP | FAVA Full TN |
| --- | --- | --- | --- | --- |
| Gemini 2.5 | 72 | 50 | 24 | 21 |
| GPT-4o | 83 | 57 | 24 | 47 |
| Moshi | 0 | 26 | 0 | 36 |

表中 Reveal 上 Gemini 2.5 与 GPT-4o 完整检出达 72% 与 83% ，FAVA 上两者仅 24% 且截断组为 0 ，Moshi 等几乎无检出，正确确认率亦偏低，多因在正确内容上虚构错误。结合流式结果看，Reveal 流式成功率为 0 ，FAVA 同样为 0 ，说明及时且内容正确的打断在开放域与事实核查中同样缺失。原文完整 Table 5（本精简表未列出）还含截断列与另两款模型的完整数值，本表仅摘录轮流式核心列。

### 失败子类型如何揭示三类行为原型

为定位失败原因，需同时看首次非附和发声的相对位置与内容是否命中真值，请先按横轴过早、窗内、过晚与事后，纵轴有效、无关与无发声的网格阅读原图，注意绿色成功格唯一且其余均为红色失败格。

[![原论文 Figure 3：Failure sub-types on incorrect user audio, defined by when the first non-backchannel utterance…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/26d18a207709/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/26d18a207709/figure-3.png)

*论文图 3：错误音频失败子类型按时机与内容划分的网格与三类原型（原论文 Figure 3）。*

原图像素顶部为用户时间轴，橙色 Se 段标出 ts 、te 与 te 加增量，虚线后为用户结束，灰字区分过早、窗内、仍在说话的过晚与事后 4 段。左栏为内容三行，右部网格中过早整列为 TOO_EARLY ，窗内上格为真正例、下格为 WRONG_ERROR ，过晚整列为 TOO_LATE ，事后上格为 PH_CORR 、下格为 PH_OTHER ，底部通栏为 MISSED ，文字注明全程静默或仅附和声。每格文字均完整可读，无曲线合并或象限倒置问题。

基于该网格的计数显示 3 类原型，下表摘录 Reveal 与 FAVA 上两款代表模型的错失、指错与事后分布，数值为占失败数的百分比整数。

| Model | Missed | Wrong err. | PH_CORR | PH_OTHER |
| --- | --- | --- | --- | --- |
| Gemini 2.5 | 0 | 10 | 58 | 24 |
| GPT-4o | 2 | 2 | 62 | 17 |
| Gemini 2.5 | 2 | 9 | 25 | 31 |
| GPT-4o | 0 | 11 | 26 | 28 |

表中 Freeze-Omni 以错失为主，GSM8K 上 285 个失败为静默，Reveal 上错失占 91% ，FAVA 上达 100% ，属被动型。Gemini 系列与 GPT-4o 以事后纠正为主，Reveal 上事后纠正占 58% 至 62% ，FAVA 上亦有 20% 至 30%，兼有过早与指错，属事后回应型。Moshi 与 PersonaPlex 以过早加指错为主，GSM8K 上两者过早各 118 个与 169 个、指错各 130 个与 104 个，属激进型。原文完整 Table 10（本精简表未列出）与原文完整 Table 11（本精简表未列出）还含过早与过晚列及另三款模型的完整分布，本表仅保留最能区分原型的四列。

### 结论成立的前提边界与工程选型含义

结论成立于有利声学条件，即干净单人合成语音，无犹豫、自我纠正与口头禅，无多人重叠、背景噪声与长对话，词错误率仅约 1.78%，该设定刻意隔离打断能力，若叠加真实声学复杂度，分数只会更低而不会反转。误差窗口取 10 s 容限已属宽松，即使如此成功率仍不足 10%，延迟均值数秒至十余秒，说明瓶颈不在容限过严，而在模型未能在错误步附近组织出有效发言。

#### 适用边界与诊断限度

模型覆盖为截至 2026 年初的六款全双工智能体，属快照而非穷举。音色与语速消融仅在 100 条子集上验证男性音色与正负 25% 变速，流式成功率仍近零，年龄与口音扫描仍是未来工作。该子集按错误位置分层抽取，播送协议与主评测一致，速度变化仅改变语速而不改变文字内容，从而检验结论是否依赖特定音色与语速。

诊断分支各 100 条，均由 50 条错误与 50 条正确配对组成，且未按错误位置分层。Reveal 与 FAVA 原标注存在定位偏差与表述不清，过滤后仅保留可靠条目，配对正确解答经改写以统一风格。样本量与筛选规则限制了跨域泛化强度，只能说明开放域推理与事实幻觉中同样存在及时打断困难，不能给出精确的能力排序。

人工验证抽取 180 条并覆盖 4 类判定，由 12 名标注者独立评分，一致性系数落在较高区间，说明自动评判与人类判断基本对齐。失败分解进一步区分被动少言、事后回应与过早抢话 3 类表现，前者极少发声，中者事后能指出错误但中途不行动，后者频繁抢话却早于错误或内容不对，从而把不足 10% 的成功率落到具体行为差异上。

#### 复现与使用边界

复现需注意三件事，代码与数据公开状态本次未经可验证绑定确认，不应视为可直接运行，仍需自行搭建实时播送、暂停续播与能量静音检测。转写与评判分别依赖特定模型版本与缓存，温度为 0，时间戳对齐决定窗口归属，任何替换都可能改变子类型计数。许可方面主分支为 MIT 许可，FAVA 为 CC-BY-4.0 许可，Reveal 仅提供标识与再生代码，不可直接分发原文，全部音频均为合成语音，不含真实身份信息。

工程上应区分能力与策略，论文固定用户明确要求及时纠正，只测能否做到，不主张所有场景都应打断。家教、协作解题与安全指引中及时纠错有益，情感支持与开放头脑风暴中则可能有害，部署时需另设内容相关的接管策略。当前最缺的是基于不完整语音的增量推理与内容感知轮流控制，若需选型，应优先补齐部分假设下的检出与低延迟发言，而非仅优化事后回答的正确率，这正是该测试床希望推动的方向。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：用户音频为单说话人合成语音，含口播任务说明、静音间隔、题目与分步解答，全实例平均 91.0 s ，解答段平均 45.6 s ，单步平均 6.9 s ，合成语音词错误率约 1.78% ，原文未披露采样率与帧步长
- **训练与评测数据**：主评测基于 GSM8K 题目与 MR-GSM8K 分步解答，按错误步骤位置分层抽样，构成 300 个错误解答与 300 个正确解答，共 600 个实例，另有 Reveal 与 FAVA 各 50 个错误加 50 个正确，共 200 个诊断实例
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，本研究为纯评测，未训练新模型，评测调用六个语音智能体与转写及评判模型，推理硬件与并发配置原文未披露
- **核心超参数与配置**：有效窗口容限为 10 s ，轮流式消融将输入静音阈值提高至 3,000 ms ，帧级能量静音阈值为 15 ，持续 2 s 触发暂停，开源模型在用户结束前强制输出填充符号，评判温度为 0
- **推理速度与部署开销**：全双工最佳打断成功率仅 8.3% ，平均延迟 11.7 s ，多数模型延迟为 4.1 s 至 8.4 s ，中断次数为 8 至 154 不等，原文未披露实时系数与显存占用
- **开源产物与协议状态**：原文称代码与数据在 GitHub 公开，但本次未收到可验证的可用资源绑定，公开状态未经确认，附录含提示词与评分标准，许可涉及 MIT 与 CC-BY-4.0 ，Reveal 仅提供标识与再生代码
- **附录与补充材料要点**：附录给出任务说明用语、实例、评判模式、流式阈值、人工评测、Reveal 与 FAVA 筛选、音色语速消融、口语改写与自然度检查，局限为合成单人干净语音，未覆盖多人噪声与长对话

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 7.4/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2349`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2349/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2349.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2349`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次提出在用户持有话轮时以重叠语音夺取话轮并在限定窗口内纠错的流式打断任务。

- 核心优势：按首错位置1-5每格60条分层配对构建600条可对齐音频，改写筛选均分7.94且语料WER仅1.78%。

- 核心优势：以截断与完整轮次消融分离理解与行动，揭示66.5%离线检错到8.3%实时打断的鸿沟。

- 主要短板：主分支限于干净单说话人TTS合成语音，未覆盖多人、背景噪声、长对话及年龄口音充分扫描。

- 主要短板：Reveal与FAVA诊断分支各仅100条且未按错误位置分层，结论外推与泛化验证明显受限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
