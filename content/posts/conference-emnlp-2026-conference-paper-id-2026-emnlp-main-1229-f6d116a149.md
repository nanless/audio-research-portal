---
title: "Diagnose, Then Refine: A Closed-Loop TTS System with AudioLLM-guided Correction"
date: 2026-11-30
draft: false
description: "针对单次开环合成偶发的词级重音与停顿缺陷， LOOPTTS 以过滤评价修正三阶段与位置感知修正器实现有界修复，在被标记子集人工听测与三千句客观规模上优于无目标重生成，代价是表现力提升伴随说话人相似度下降且结论限于离线英语子集。"
tags: ["数据集", "指令微调", "韵律与风格控制", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先诊断再修正的闭环语音合成如何修复局部韵律缺陷"
paper_digest_original_title: "Diagnose, Then Refine: A Closed-Loop TTS System with AudioLLM-guided Correction"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1229"
paper_digest_workbench_source_sha256: "1358fec7f7de4edb2a9a565cf47b3f27405ec2d3de759351329e50dc97bbecd3"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1229/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1229.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对单次开环合成偶发的词级重音与停顿缺陷， LOOPTTS 以过滤评价修正三阶段与位置感知修正器实现有界修复，在被标记子集人工听测与三千句客观规模上优于无目标重生成，代价是表现力提升伴随说话人相似度下降且结论限于离线英语子集。"
paper_digest_reader_sections: [{"heading":"单次开环合成为何在局部韵律上失守","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"过滤诊断修正三阶段流程如何分工协作","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对比样本如何把中性克隆与情感录音变成可执行指令","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"位置加权与结构对齐如何让稀疏韵律获得梯度","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三千句客观规模与被标记子集人工听测显示何种恢复","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"损失加权迭代预算与反事实指令揭示何种归因与代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立边界复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zeyang Song"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tianchi Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tianrui Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chenglin Xu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Steven Y. Guo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Haizhou Li"}]
paper_digest_abstract_sha256: "84b4b44e0119ceeb56ad5d65efd6e9dce6984e97b70ec72fc802b0b6e121ffb4"
paper_digest_sidecars: {"citation.bib":{"sha256":"82b5b2961b9ee9e7ec6242ed05aa9fa75b8fb248a170ccb00f0050dde7d2d70d","url":"/audio-research-portal/client/papers/2026-11-30/conference-f6d116a149dd5517bd898573/citation.bib"},"citation.json":{"sha256":"b6f3f3ca29c72bed27df95fa7d4bda6f04cc644a734e6e2c530a39311efca21e","url":"/audio-research-portal/client/papers/2026-11-30/conference-f6d116a149dd5517bd898573/citation.json"},"citation.ris":{"sha256":"f42f9830f70be259b683de8fd20a09cdac5e477f83c065698dec96e30e8ada69","url":"/audio-research-portal/client/papers/2026-11-30/conference-f6d116a149dd5517bd898573/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f8387bb675a0ddf12868d2149a8742f2ec515c85db0d62b6d6cad06de4dec0eb","url":"/audio-research-portal/client/papers/2026-11-30/conference-f6d116a149dd5517bd898573/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1229"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1229"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1229"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1229/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1229.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c8b06a550b03722c7221d214bfa0c6c2a2de90a0e40669054e45e0db1050d5c9"
paper_digest_api_reader_plan_sha256: "14f03a72cfe4fe97c7a44a87e7583769f4a29a26177150485bfbb8b4ef6874fe"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9e2f1c56e8b5c0388e6dbbda6ece8357c45b02ae1c4d670fb52092023dc79d03"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4b8a5b0dc8bc189ffa364b6d85733ddb65a770f3818252c8bcdf42e401d21c72"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9a9c0c468220bd97dec74d6754ff96412af5134babcf0d1f7710af4d3e0758c5"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6485eae8699f587dc7b35e1a58f0680f4a0b618583202a2093676a4ae53a12d7"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.instruction-tuning","label":"指令微调"},{"facet":"task","id":"task.prosody-style-control","label":"韵律与风格控制"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "指令微调"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 先诊断再修正的闭环语音合成如何修复局部韵律缺陷

> 英文题目：*Diagnose, Then Refine: A Closed-Loop TTS System with AudioLLM-guided Correction*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1229`
> DOI：`10.18653/v1/2026.emnlp-main.1229`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1229/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1229.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[指令微调](/audio-research-portal/papers/?concept=method.instruction-tuning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zeyang Song：机构信息未能从会议 PDF 纯文本可靠映射
- Tianchi Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Tianrui Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Chenglin Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Steven Y. Guo：机构信息未能从会议 PDF 纯文本可靠映射
- Haizhou Li：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 单遍开环文本到语音 (Text-to-Speech, TTS) 系统以一次解码接受结果或无目标重抽样重试，随机解码仍会产生零星局部韵律缺陷，如重音错位、不恰当停顿和平坦语调。词错率 (Word Error Rate, WER, 越低越好 ↓)、自动语音质量估计 (UTMOS, 越高越好 ↑) 与说话人相似度 (speaker similarity, SIM, 越高越好 ↑) 运行在整句层面，只能间接反映词级缺陷。已有语音编辑多处理内容替换或插入，不提供对特定词加重或加停顿的可执行控制，而偏好对齐常把诊断压缩为标量分数，丢失修正所需位置信息，因而难以实现可定位的表达性重合成。

**核心思路与方法架构：** 与无目标重合成基线相比，LOOPTTS 的增量在于保留基座 TTS 初次输出，再用音频大模型 (AudioLLM) Judge 输出包含全局风格与词级局部操作的结构化修正指令，由 Refiner 做条件重合成，从而直击位置信息丢失的根因。管线为过滤器-评估-修正 (Filter-Judge-Refiner) 闭环，Judge 诊断显著韵律问题并生成指令，Refiner 以拼接序列 (I, yinit, T) 为输入并把指令置于因果注意前端，基于 EmoVoice 1.5B 初始化微调全部大语言模型参数且编码器冻结，经流匹配与 HiFi-GAN 声码器输出修正波形。为训练 Refiner，作者构建约 42K 个样本的 REFINER-DB 弱监督数据集，仅保留中性合成满足 WER 为 0 且 UTMOS 大于 3 的配对。训练采用位置加权交叉熵与重音段内表征相似矩阵对齐，超参数为 α 0.2、β 0.3 与 λ 0.1，Stage 1 过滤条件为 WER ≤ 3.0% 且 UTMOS > 3.0，Stage 2 阈值 τjudge 为 5 分，推理采用贪心解码。

**关键实验与核心代价：** 在由 CosyVoice2 生成并经 Stage 2 判分为低质量的中性 (Neutral) 与情感 (Emotional) 各 100 条共 200 条失败样本上，比较单轮闭环修正与同预算最强可比基线 EmoVoice 无目标重合成。在中性条件下，单轮 LOOPTTS 的平均意见分 (Mean Opinion Score, MOS, 越高越好 ↑) 为 4.17±.12，高于该基线的 3.90±.13。在情感条件下，单轮 LOOPTTS 为 4.01±.14，同样高于该基线的 3.85±.12，且两条件均高于原始缺陷音频的 3.21±.15 与 3.01±.16。盲听 A/B 显示听者偏好 LOOPTTS 而非原始音频的比例为 85.67%，而非 CosyVoice2 重合成的比例为 77.00%，而非 EmoVoice 重合成的比例为 72.3%，主观 MOS 与 UTMOS 趋势一致且配有 10 人盲测与 95% 置信区间。代价是重合成改变非目标区域与说话人嵌入，中性参照 SIM 由 0.73 左右降至 0.68 左右，第二轮后进一步下降，且完整 Refiner 的 WER 为 2.90，略高于部分消融变体。

**适用边界与深读导览：** 上述结论仅在英语朗读与情感语音的已标记失败子集上成立，未覆盖全分布 MOS、声调语言、多说话人与流式实时场景，部署定位为离线批量质检而非流式 TTS。深读可查下方方法概述中公式 1 至公式 5 的位置权重与结构对齐含义，以及实验结果中管线恢复表、损失消融表与说话人相似度权衡分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Pooookeman/LoopTTS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单次开环合成为何在局部韵律上失守

当前基于神经音频编解码与大语言模型的语音合成已能达到接近真人的整体自然度，情绪控制与自然语言描述引导等可控方向也在快速推进。然而多数部署仍是单次开环流程，生成一次即接受或换随机种子重做一次。自回归与基于流的解码随机性使强系统仍会偶发局部韵律缺陷，如重音错位、语境不当停顿与语调平坦，在复杂语言结构中更易出现。教学例子：英文 the BOOK is on the table 与 the book IS on the table 字面相同，重音落点不同会让可懂话语听感不自然。

从输入输出看，系统输入为目标文本 \(T\) 与说话人提示音频，输出为波形。常用整句级客观指标只能间接反映细粒度失败，WER （词错误率） 关注内容一致性，UTMOS （自动语音质量估计） 关注整体质量，SIM （说话人相似度） 关注身份保持，均在整句层面平均，难以定位哪一词该加重或何处缺少停顿。本文核心问题因此是，如何从单次开环走向带自动韵律诊断与有界修正的闭环，让诊断直接驱动修正生成而非仅给出分数。

#### 已有路线的缺口

已有路线各有局限。默认无目标重合成以不同随机种子从头生成，可能修好缺陷也可能复现缺陷或改变其他属性，属于无指向重试。语音编辑聚焦内容层词替换与插入，不提供对已有音频加重的韵律控制。近期音频大模型评价器多把诊断压缩为标量偏好信号用于后训练奖励，丢失了可执行的位置信息，如哪一词加压、在哪一词后加停顿，无法被独立重合成模型直接执行。评价器参与修正闭环的缺口正在于此。

#### 三阶段分工与数据支撑

LOOPTTS 的回答是把音频大模型评价器置于核心，组织过滤器、评价器与修正器三阶段离线质量保障流程。第一阶段用内容与质量粗筛剔除灾难性失败，满足 WER （词错误率） 不超过 3.0% 且 UTMOS （自动语音质量估计） 大于 3.0 才放行，否则换随机种子最多补做两次生成。第二阶段由评价器按 1 分至 10 分评韵律自然度与情感保真度，达到 5 分即接受，低于 5 分则标记并输出结构化修正指令 \(I\) ，兼顾全局情绪、语速与音高以及局部重音与停顿。第三阶段修正器以初始音频、指令与目标文本为条件做引导性表现力重合成，而非波形局部编辑。

训练依赖约 42,000 个音频大模型对比弱监督样本，每组将表现力录音与同文本同说话人中性克隆配对，由元数据提供全局风格、由评价器抽取词级重音停顿差异，再合并为自然语言指令，形成 \(yneu, I, ytgt, T\) 元组。推理仅对被标记子集修正，未被标记话语直接接受，因此全分布平均会被大量已通过样本稀释。修正明确承担表现力提升与说话人相似度之间的权衡，未请求区域与说话人向量可能随重合成变化，需以相似度与情感实现度共同衡量。

### 过滤诊断修正三阶段流程如何分工协作

要一次看清三阶段如何分流 utterance ，可先沿主箭头阅读下图。左栏做粗筛，中栏做诊断与指令生成，右栏做修正与可选迭代，虚线回路表示残留缺陷可再次诊断。下段将结合像素中的图标与文字逐栏解释。

[![原论文 Figure 1：Overview of the LOOPTTS pipeline. Stage 1 (Filter): coarse-grained metrics (WER, UTMOS) discard…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/99a4ce59fe5a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/99a4ce59fe5a/figure-1.png)

*论文图 1：三阶段闭环流程示意，左粗筛中诊断右修正，虚线表示残留缺陷可选迭代（原论文 Figure 1）。*

图中左米黄框为第一阶段，机器人图标示意基座合成，紫色波形为初始音频，天平图标标注 WER 与 UTMOS 双门限，红色叉与绿色循环箭头表示未通过则再生。中间浅蓝框为第二阶段，放大镜人物示意 AudioLLM ，文字标出韵律自然度与情感保真度及 1 分到 10 分打分，情绪条与修正指令框区分全局情绪语速音高与局部重音停顿，绿色对勾为达到阈值即接受，紫色小波形与右向箭头送往修正。右绿框为第三阶段，蓝色条形加扳手示意修正器，向下箭头经指令引导重合成得到新波形，灰色虚线示意可选迭代回第二阶段。正文阈值为 5 分，图中标注大于 5 分接受，含义一致为达标即放行。下表给出 3,000 个情感合成请求在该级联中的实际分流计数，可对照理解仅小部分进入修正。

| Stage | # Utt. | Rate |
| --- | --- | --- |
| Total | 3,000 | 100.00% |
| Initial pass | 2,367 | 78.90% |
| After regen. | 2,753 | 91.76% |
| Stage 2 flagged | 237 | 7.90% |
| After 1st refine | 103 | 3.43% |

该分流表显示，总计 3,000 个请求中初始通过 2,367 个占比 78.90% ，经再生后累计通过 2,753 个占比 91.76% ，第二阶段标记 237 个占比 7.90% ，一轮修正后剩余 103 个占比 3.43% 。这说明粗筛已去除多数灾难性失败，诊断与修正只作用于小子集，全分布人工平均会被大量已通过样本稀释，因此后文人工评估聚焦被标记子集具有合理性，也提示全分布增益不可直接外推。

具体执行中，第一阶段以 Whisper-large-v3-turbo 转写计算 WER ，以 UTMOS 估计质量，需同时满足 WER ≤ 3.0% 且 UTMOS > 3.0 ，否则最多两次换种子重做，仍失败则排除。第二阶段由 AudioLLM 给出 1 分到 10 分，达到 5 分即接受，低于 5 分生成含全局与局部指令的结构化 JSON 。第三阶段修正器以前次音频、指令与文本为输入重合成，输出可回送再诊断，实用工作点为一轮到两轮。该设计定位为离线批量质检而非流式合成，每保留 utterance 需一次评价器调用，每被标记 utterance 每轮需一次修正器生成。

### 对比样本如何把中性克隆与情感录音变成可执行指令

要理解弱监督从何而来，可先看对比数据构造图的左右流向。左侧为情感库与 3 路派生，中间为双音频对比标注，右侧为合并后的自然语言指令与训练元组示例。下段结合像素中的波形颜色与文字框解释配对逻辑。

[![原论文 Figure 2：Contrastive data construction for REFINER-DB.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/99a4ce59fe5a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/99a4ce59fe5a/figure-2.png)

*论文图 2：对比数据构造示意，中性克隆与情感录音经评价器提炼为自然语言指令（原论文 Figure 2）。*

图中左侧圆柱数据库示意情感语音库，分出 3 路，一路经零样本合成由机器人图标生成紫色中性波形，另一路取真人情感蓝色波形，还有一路取属性框情绪为愤怒、音高为高、语速为中等，底部给出目标文本 T 示例。中间浅蓝框内 AudioLLM 持放大镜对比双音频，提示框写明比较中性与情感并输出韵律差异 JSON ，下方代码框示例重音 no 、停顿 no 与重音 repeatedly 。右侧橙框为合并后指令 I 示例，以愤怒、中等语速与高音高开头，具体要求加重 no 、在 no 后加停顿并加重 repeatedly ，底部标注元组形式。教学例子：该文本 What part of no do you not understand 为原文示例用句，非新增虚构。

REFINER-DB 共约 42,000 个元组，来源为 ESD 14,000 个、RAVDESS 1,440 个、SAVEE 480 个、MESS 6,800 个、EmoVoice-DB 17,280 个情感录音与 LibriTTS 2,000 个朗读，另设 1,796 个验证与 500 个测试且目标录音与文本实例在训练验证测试间无重叠，但原文未声称全语料库未见说话人划分，同说话人中性提示属于零样本克隆设定。每对共享文本与说话人提示，中性克隆仅保留满足 WER = 0 且 UTMOS > 3 的对子，使韵律成为主导对比但不消除全部声学差异。

相对最近基线，该设计保留 CosyVoice 系零样本合成与 EmoVoice 1.5B 编解码语言模型骨干，替换的是诊断到修正的接口，新增词级可执行指令与位置感知修正器，而非仅换种子重试或内容编辑。信号层面，修正器自回归预测 50 Hz CosyVoice 语义 token ，经流匹配与 HiFi-GAN 解码为波形，采用 3 层分组语义码每层词表 4,160 ，语言骨干隐藏维度 896 ，原文未披露采样率、帧长步长与码率。以 1 秒样本计约对应 50 个时序 token ，典型 200 余 token 的 utterance 中仅 10 个至 30 个 token 落在指令指定位置，这种稀疏性是后续加权设计的直接动机。

### 位置加权与结构对齐如何让稀疏韵律获得梯度

要理解稀疏位置如何获得足够梯度，可先看修正器结构与双损失图的上下布局。底部为长条大语言模型与双行 token ，右上为重音跨度放大部分与关系矩阵，中部箭头汇入总损失。下段结合像素颜色解释加权与对齐分工。

[![原论文 Figure 3：Refiner architecture and position-aware training objective.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/99a4ce59fe5a/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/99a4ce59fe5a/figure-3.png)

*论文图 3：修正器输入拼接与双损失示意，加权交叉熵聚焦跨度，关系矩阵约束内部一致（原论文 Figure 3）。*

图中底部白色长条为大语言模型，上方两行色块为输入序列，图例区分精修语音、加重语音、填充、指令、中性语音、目标文本与目标语音等 7 类。右上放大部分以 no 为例，上排红色为加重目标 token ，下排灰绿为预测 token ，双向箭头标注位置加权交叉熵损失。中部两个红蓝棋盘矩阵为表示相似矩阵，右侧条形为嵌入向量，箭头示意预测与目标矩阵对齐并汇入结构损失。底部左框为修正指令文本，红色标注重音词，蓝色标注停顿，右框为目标文本，红色标注 repeatedly ，蓝色竖线示意停顿槽位。

训练输入拼接为指令 I 在前、初始音频 yinit 居中、目标文本 T 在后，指令居首使因果注意力下后续处理均受其约束。Whisper 词级时间戳将指令指定的重音与停顿词映射为编解码 token 跨度，位置标签记为 0 常规、1 重音与 2 停顿，权重为 1 加 α 指示重音加 β 指示停顿，取 α = 0.2 与 β = 0.3 做温和提升，加权交叉熵按权重与非填充掩码归一化。该设计的物理直觉是放大稀疏关键位置的梯度而不淹没全局，若权重过大将破坏情绪语速音高稳定性，过小则退化为均匀监督。

重音实现本质为跨度级现象，常覆盖 5 个至 20 个连续 token ，逐 token 独立优化可能单点正确但内部起伏失真，故仅对重音跨度构造行归一化余弦相似矩阵，对齐预测隐藏表示与目标声学码嵌入的成对关系，以平方弗罗贝尼乌斯距离按跨度数与跨度长度平方平均，无重音跨度时损失置零，总目标为交叉熵加 λ 倍结构损失，λ = 0.1 ，停顿跨度因近乎静音而不做关系对齐。模型初始化自 EmoVoice 预训练检查点并微调全部大语言模型参数而编码器冻结，推理用确定性贪心解码无采样，每 utterance 最多 256 个新 token ，评价器 JSON 解析失败重试一次仍失败则构造时剔除、推理时回退为不修正。

### 三千句客观规模与被标记子集人工听测显示何种恢复

评测协议与公平性核查是理解结论前提的关键。基座为 CosyVoice2 零样本生成，中性与情感各 2,000 条语音，经第一阶段过滤与第二阶段 Gemini-3-pro 诊断后，每条件抽 100 个共 200 个被标记样本做人工听测。10 位专业付费评价器在盲听乱序下打分，MOS（平均意见分）评整体自然度 1 分到 5 分，MOS-I 分情绪音高语速重音停顿 5 维评指令执行，另做每对比 30 个样本的盲听 A/B 偏好与 7/10 与 9/10 一致性计数。WER（词错误率）经 Whisper-large-v3-turbo 转写，SIM（说话人相似度）为 WavLM 嵌入余弦，UTMOS（自动语音质量估计）为神经代理分，需与人工听测区分。下表为 3,000 个情感合成请求的大规模客观对比，同请求同指标下比较，含单次生成、重生成与最优候选重排基线。

| System | WER ↓ | SIM ↑ | UTMOS ↑ |
| --- | --- | --- | --- |
| CosyVoice2 | 3.69 | 0.70 | 3.33 |
| EmoVoice | 3.65 | 0.65 | 3.31 |
| LOOPTTS (Stage 1) | 2.94 | 0.74 | 3.76 |
| CosyVoice2 re-generation | 2.90 | 0.74 | 3.81 |
| EmoVoice re-generation | 2.81 | 0.72 | 3.79 |
| Judge-reranked best-of-5 | 2.90 | 0.74 | 3.82 |
| LOOPTTS (Full) | 2.73 | 0.73 | 3.93 |

在该展示范围内，完整 LOOPTTS 取得 WER 2.73 为最低，UTMOS 3.93 为最高，SIM 0.73 与最高的 0.74 接近，优于单次 CosyVoice2 的 3.69、0.70 与 3.33，也优于两次重试与评价器重排最优 5 选 1 的 2.90 与 3.82，而后者每请求需 5 次生成加 5 次打分，成本更高。需注意 SIM 以中性参照计算，情感增强本身会拉低该值，不可将本表 UTMOS 直接等同人工 MOS。要看人工是否同样认可恢复，可沿横轴胜率与右侧一致性计数阅读下图，每对比均为 30 个被标记样本。

[![原论文 Figure 4：Blind paired preference evaluation on flagged utterances. Each paired comparison uses 30 samples.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/99a4ce59fe5a/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/99a4ce59fe5a/figure-4.png)

*论文图 4：被标记样本盲听偏好条形图，横轴为胜率，右侧为一致性计数，每对比 30 个样本（原论文 Figure 4）。*

图中横轴为胜率，虚线为 50%，右侧为一致性计数。LOOPTTS 对原始低质音频胜率 85.7% 且 27 个样本达 7/10 一致、20 个达 9/10 一致，对 CosyVoice2 重生成胜率 77.0%，对 EmoVoice 重生成胜率 72.3% 且 19 个达 7/10 一致、10 个达 9/10 一致，换用 Qwen3-Omni Thinking 做评价器的 LOOPTTS-Q 对原始音频仍有 79.7% 胜率，而无目标重生成对原始仅 62.3% 且仅 9 个达 7/10 一致。这支持在同等一次修正预算下，有目标引导重合成优于无目标重试，且框架不绑定单一评价器。

被标记子集的人工 MOS 进一步限定结论成立范围。单轮 LOOPTTS 在中性与情感下 MOS 分别达 4.17 分与 4.01 分，高于原始低质音频的 MOS 3.21 分与 3.01 分，也高于最强重生成基线的 MOS 3.90 分与 3.85 分，去掉局部重音停顿仅留全局情绪语速音高的对照 MOS 降至 3.96 分与 3.72 分，而 WER 与 SIM 保持可比，说明词级重音停顿线索有独立贡献。代价是修正器做表现力重合成而非波形局部编辑，SIM 会随情感增强下降，第二轮中性与情感 MOS 为 4.16 分与 4.17 分，客观 WER 停滞而 SIM 继续走低，人类指令上界 MOS 达 4.20 分与 4.26 分，表明自动指令仍有差距。

### 损失加权迭代预算与反事实指令揭示何种归因与代价

消融首先看位置加权与结构对齐各自贡献。原文报告去掉结构损失后平均 MOS-I 下降最明显，去掉位置加权也有小幅一致下降，同时去掉降幅更大，而 WER 在部分变体略优且绝对 MOS 差距温和，故损失为有帮助的设计而非唯一机制。单独的音频条件消融显示去掉初始音频仅使 MOS 从 4.21 降至 4.17 ，但 SIM 从 0.68 降至 0.62 且平均 MOS-I 从 4.21 降至 3.94 ，说明声学参照对保持身份与避免误改重要。下表为不同迭代轮次的客观结果，同请求下比较可判断追加轮次是否持续有效。

| Setting | WER↓ | Neutral SIM↑ | Emotional WER↓ | SIM↑ |
| --- | --- | --- | --- | --- |
| 1-round | 1.86 | 0.66 | 1.79 | 0.65 |
| 2-round | 1.85 | 0.64 | 1.80 | 0.61 |
| 3-round | 1.85 | 0.60 | 1.80 | 0.58 |

在该展示范围内， WER 从 1 轮的 1.86 与 1.79 到 3 轮的 1.85 与 1.80 基本饱和，而中性 SIM 从 0.66 降至 0.60 ，情感 SIM 从 0.65 降至 0.58 ，说明追加轮次不再提升内容一致性反而逐渐偏离原始嵌入，后轮以前轮生成为输入会累积过诊或欠诊编辑，实用工作点为一轮到两轮。下表为 40 个反事实样本上正确指令与错误局部指令的客观结果，可检验是否盲目执行错误编辑。

| Setting | WER↓ | SIM↑ |
| --- | --- | --- |
| Before refinement | 1.92 | 0.68 |
| With GT instruction | 1.72 | 0.67 |
| With counterfactual instruction | 1.87 | 0.68 |

该表显示，修正前 WER 1.92 ，正确指令降至 1.72 ，反事实错误指令为 1.87 仍优于修正前， SIM 保持 0.68 左右，说明模型未为执行噪声指令牺牲内容保真，训练中指令恒配正确目标使其倾向声学合理修正。下表为专业标注的错误执行率与正确保留率，可进一步看词级行为。

| Type | Wrong Exe. Rate | Corr. Pres. Rate |
| --- | --- | --- |
| Stress | 10% | 34% |
| Pause | 28% | 52% |

该表显示，重音错误执行率 10% 而正确保留率 34% ，停顿错误执行率 28% 而正确保留率 52% ，错误编辑多数未被引入但保留率需谨慎解读，部分情感显著 cues 即使指令遗漏仍可自然保留，不能消除欠诊风险。综合看，消融支持位置加权与结构对齐有用、初始音频有助于保持、迭代一轮到两轮最优且对反事实部分鲁棒，但 WER 在激进韵律下略升、 SIM 随情感增强下降、提示试验中部分模型未能可靠执行词级编辑等负结果与未评测范围，限定了增益的适用边界。

### 结论成立边界复现前提与工程选型建议

主要人工结论成立于第二阶段标记的低质子集，而非全分布。该子集是修正可改变输出的部分，全分布平均会被大量已通过样本稀释，原文因盲听成本未做每句初始话语的全分布人工评估，仅以 3,000 句客观指标补充。人工管线评估在中性与情感条件下各抽取 100 句被标记话语，共 200 句，直接检验从已诊断缺陷中恢复的能力。三阶段分工把昂贵处理收敛到少数样本，粗筛先剔除内容与质量崩坏，诊断再对保留话语打分并生成包含整体风格与局部重音停顿的修正指令，修正器仅对未达 5 分的被标记话语做指令条件重合成。

#### 大规模计数与适用边界

大规模计数显示，初始通过 2,367 句，占 78.90%，经重生成后通过 2,753 句，占 91.76%，第二阶段标记 237 句，占 7.90%，首轮修正后剩余 103 句，占 3.43%。语种与说话人覆盖限于英语朗读与情感语料，有限说话人与语料库，声调语言、多语种与多说话人泛化未验证。标注与控制把重音停顿做二值决策，未建模强度等级与停顿时长连续控制。

部署条件亦限于离线批量质检而非流式合成。第一阶段以 WER （词错误率） 不超过 3.0% 且 UTMOS （自动语音质量估计） 大于 3.0 为通过条件，最多补做两次重生成，第二阶段以 5 分为界决定接受或标记。延迟、前瞻缓存、RTF （实时因子） 与显存开销原文未披露，每句保留话语需一次评价器调用，每句被标记话语每轮需一次修正器生成，42,000 元组构建按价格估算约 907.2 美元。推理评价器已验证可用 Qwen3-Omni Thinking 替换 Gemini-3-pro ，但训练标签仍为 Gemini 衍生，专有接口版本可变，需存档提示词与原始输出及调用元数据。

该级联被定位为离线批量质检而非流式合成，修正输出可回送至诊断做有界迭代，首轮未达 5 分才触发第二轮。由于重合成会改变未请求区域与说话人嵌入，情感增强常伴随以中性参照计算的 SIM （说话人相似度） 下降，原文以同说话人同情感参照补充说明该权衡属于预期表达变化而非单纯身份漂移。

#### 复现与对照要点

复现需区分三件事，代码、权重与数据是否可直接运行以链接页面实际内容为准。论文声明代码、数据构建脚本、提示词、模型检查点、标注与评测列表将在接收后为非商业学术研究发布并给出链接，附录细化阶段计数、数据构成、对照搭建、实现超参与评分标准。训练需 EmoVoice 1.5B 初始检查点、AdamW 与确定性贪心解码等设定，单次生成上限为 256 个新词元，随机种子与接口版本需固定，JSON 解析失败的重试与回退逻辑需一致。

在线演示建议对照被标记样本修正前后重音落点与停顿位置，并与同预算无目标重生成对比，注意未请求区域与说话人嵌入可能变化及 SIM 下降权衡。修正器输入为指令、初始话语与目标文本 3 段拼接，指令置于最前以在因果注意下约束后续处理，初始话语在前提供声学参照，目标文本在后锚定内容，首轮未达 5 分可触发第二轮有界迭代。

修正器训练依赖对比标注分工，同一文本与同一说话人提示下，情感录音与中性合成配对，整体风格取自数据集元数据，局部差异由音频大模型对比两段话语抽取并合并为自然语言指令，形成初始话语、指令与目标文本的训练三元组。输入拼接把指令置于最前，使因果注意下的后续声学参照与内容锚定均受指令约束，避免无目标重生成来回摆动。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：修正器预测 50 Hz 语义 token ，3 层分组语义码每层词表 4,160 ，经流匹配与 HiFi-GAN 解码，采样率帧长步长与码率原文未披露，评价阈值 5 分，贪心解码每句最多 256 个新 token
- **训练与评测数据**：REFINER-DB 约 42,000 个对比元组，情感来源 ESD 与 RAVDESS 等五库加 LibriTTS 朗读，另设 1,796 个验证与 500 个测试，目标录音与文本实例无重叠，未声称全库未见说话人划分
- **算力与训练耗时**：原文未披露训练所用 GPU 型号数量与训练耗时，推理为 AudioLLM 接口调用加修正器贪心生成，属离线批量设定
- **核心超参数与配置**：AdamW 学习率 5×10-6 无权重衰减，热身 1,000 步共 300,000 步，批大小 8 ，位置权重 α 0.2 β 0.3 ，结构损失权重 λ 0.1 ，第一阶段 WER ≤ 3.0 百分号且 UTMOS 大于 3.0
- **推理速度与部署开销**：每保留 utterance 需一次评价器调用，每被标记 utterance 每轮需一次修正器生成，实用一轮到两轮，原文未披露 RTF 延迟与显存占用
- **开源产物与协议状态**：论文给出代码链接并说明将发布代码与数据构建脚本及提示词与标注与检查点及评测列表，许可限非商业学术研究，具体以页面实际内容为准
- **附录与补充材料要点**：附录给出三千句全流程客观对比与阶段计数，数据构成与过滤细节，指令基线与编辑方法排除理由，鲁棒性与相似度权衡，实现超参与评价搭建与评分标准及完整提示词

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.5/10 | 实验充分 7.7/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1229`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1229/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1229.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1229`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单轮LOOPTTS在中性与情感失败子集MOS达4.17与4.01，超越同预算EmoVoice重合成基线并附95%置信区间与盲测A/B一致数。

- 核心优势：设有Global-only对照、损失三消融、yinit消融与Judge可换验证及3000条客观与best-of-5对照，直接支撑位置指令增量作用。

- 核心优势：基于约42K对比元组、明确WER与UTMOS过滤阈值及位置加权与段内结构对齐公式构建可核查的方法链条。

- 主要短板：主观管线评估限于Stage2标记的200条失败子集，因盲测成本未做全分布人工评估，证据外推受限。

- 主要短板：重音维度标记基线4.32高于Refiner4.28，与正文称四维度均最高的字面表述不一致，应以表格数值为准。

- 主要短板：论文未说明Refiner权重与REFINER-DB是否已开放下载，链接仅验证可访问未确认资源开放，属承诺未发布。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
