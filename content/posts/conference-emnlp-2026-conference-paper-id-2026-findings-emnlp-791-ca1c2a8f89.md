---
title: "Modality Fault Lines: Structural Corruptions Reveal Fragile Omni-Modal Reasoning"
date: 2026-12-03
draft: false
description: "论文针对干净三通道高分无法证明跨通道绑定的问题提出固定任务只损伤内部结构的 SCEVAL 诊断，在 273 个样本与 14 个系统上发现文本加视觉破坏最稳定且联合损伤呈次相加，而高剔除算子的保留偏差使部分表观增益只能读作保守下界。"
tags: ["基准测试", "基准设计", "数据集构建", "统计分析", "音视频问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "结构破坏如何暴露全模态推理的断层线"
paper_digest_original_title: "Modality Fault Lines: Structural Corruptions Reveal Fragile Omni-Modal Reasoning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.791"
paper_digest_workbench_source_sha256: "072515902521f53430df8d86ed39fef31ac9ae226d40b890bb5831c0cac93403"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.791/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.791.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频问答"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文针对干净三通道高分无法证明跨通道绑定的问题提出固定任务只损伤内部结构的 SCEVAL 诊断，在 273 个样本与 14 个系统上发现文本加视觉破坏最稳定且联合损伤呈次相加，而高剔除算子的保留偏差使部分表观增益只能读作保守下界。"
paper_digest_reader_sections: [{"heading":"干净三通道高分为何不能证明跨通道绑定可靠","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SCEVAL 如何固定任务只损伤内部证据结构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"十四种算子与严重度分级如何组织证据损伤","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"何处损伤最稳定地拉低准确率与联合破坏如何偏离相加","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"联合损伤为何不随通道数相加与何种控制排除捷径解释","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"273 例诊断的边界与复现核对前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Hunyuan, Tencent","Peking University"],"name":"Zhaolu Kang"},{"affiliations":["Peking University"],"name":"Meixin Wu"},{"affiliations":["Peking University"],"name":"Yu Xue"},{"affiliations":["Peking University"],"name":"Yingjie He"},{"affiliations":["Zhejiang University"],"name":"Qiming Shi"},{"affiliations":["Peking University"],"name":"Lei Wei"},{"affiliations":["Peking University"],"name":"Yidi Wang"},{"affiliations":["Hunyuan, Tencent"],"name":"Richeng Xuan"},{"affiliations":["Hunyuan, Tencent"],"name":"Zhichao Hu"}]
paper_digest_abstract_sha256: "6924585b9a2feae99807bff295a28a58857cb999a36f189a19dae8c720311fd1"
paper_digest_sidecars: {"citation.bib":{"sha256":"ad65905f32a5937f0044363c612d48262ba92ac046d3281dbe25bf756f97cec1","url":"/audio-research-portal/client/papers/2026-12-03/conference-ca1c2a8f8951ef515ee0b121/citation.bib"},"citation.json":{"sha256":"517306d09ca8c601649568c1a5219d8813e3c25ac6e6f3b3d3609a4e7ede61f1","url":"/audio-research-portal/client/papers/2026-12-03/conference-ca1c2a8f8951ef515ee0b121/citation.json"},"citation.ris":{"sha256":"cf943d0736d12f992f350658143c11718ebc554ec2b9056d32db180a566ba553","url":"/audio-research-portal/client/papers/2026-12-03/conference-ca1c2a8f8951ef515ee0b121/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b2386075adc365f797308efc7e69c86d9c16a4acf5296a45a603fa3890a4f92a","url":"/audio-research-portal/client/papers/2026-12-03/conference-ca1c2a8f8951ef515ee0b121/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.791"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.791"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.791"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.791/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.791.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8b431ec1b5754f13e0ea02da0e7c636f95c36be9bd2983eb06f7e4736f2d5b19"
paper_digest_api_reader_plan_sha256: "46764bdea56395dad737289c8820d151e9e74267e13488344987906db51e932d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8411f949d94a8f51af29d046d1a844572e8cd0b5691f11c5ae72ca8399824697"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "179ba836ad9e3d29209c669c4188099af5c2db150144919e5d9589c1e29f8990"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9dd5c0169cb4b930366bc556d78e878a9f886002dfbca100405b084358d6a539"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a8c1c4690b61018eac84c6376b55cd6c7bd6781e62cd7a621f6ed7d8de310178"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 结构破坏如何暴露全模态推理的断层线

> 英文题目：*Modality Fault Lines: Structural Corruptions Reveal Fragile Omni-Modal Reasoning*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.791`
> DOI：`10.18653/v1/2026.findings-emnlp.791`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.791/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.791.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 8.4/10 | 实验充分 8.2/10 | 清晰度 6.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Zhaolu Kang：Hunyuan, Tencent；Peking University
- Meixin Wu：Peking University
- Yu Xue：Peking University
- Yingjie He：Peking University
- Qiming Shi：Zhejiang University
- Lei Wei：Peking University
- Yidi Wang：Peking University
- Richeng Xuan：Hunyuan, Tencent
- Zhichao Hu：Hunyuan, Tencent

## 📌 核心摘要

**问题与瓶颈：** 全模态大语言模型以同一问答接口融合文本问题、视觉帧与音频波形并输出单选答案。现有干净文本-视觉-音频评测将三通道同步完整呈现，模型仅凭单通道线索或答案先验也可答对，却被记为跨模态融合进步。另一极端的缺失模态消融直接删除整路通道，改变任务定义并引入分布偏移，无法回答通道仍在且人可辨读、但内部证据结构退化时会发生什么。

**核心思路与方法架构：** 核心洞察是通道仍在且人可辨读时的失效才能暴露融合断层，因而固定问题、选项与三通道容器而只扰动内部证据结构。SCEVAL 先从 Social-IQ、OmniBench 与 VALOR 汇聚 300 个候选并经第三方校验保留 273 个三模态可答基例，构成冻结评测的诊断池，该池只做诊断而不更新任何被测模型参数。随后同一基例沿文本、视觉、音频三路分别接受结构破坏，文本 4 类算子只改问题串而保留选项键，视觉 7 类算子破坏像素与空间证据，音频 3 类算子破坏时间完整性，强度统一取 10、30、50、70，随机算子至多采样 3 个变体取均值并核对最差变体以抑制抽样偶然性。最后在最陡峭的删词、词序打乱、噪声算子及其覆盖感知对照上铺设双路与三路联合压力格与算子替换格，所有比较只在同一样本干净与破坏配对内进行，从而把结构脆弱性与缺失通道偏移及题目变难区分开来。

**关键实验与核心代价：** 在 273 个基例与 14 个系统的严重度 70 单模态矩阵上，结构破坏一致拉低干净准确率，面板均值损失最大的 3 个算子为噪声 11.39 个百分点、删词 11.28 个百分点与词序打乱 11.17 个百分点，静音与删除分别损失 7.46 个百分点和 7.20 个百分点。最稳定的共享断层在文本-视觉上显现，每个深潜模型的最差联合单元均为轻文本重视觉的 t30 与 v70 非对称配对，三模态损伤随视觉分量爬升而非随通道数爬升。联合破坏呈行为次加性，Gemini 3 Flash 在文本-视觉典型格平均比加性预测高 11.50 个百分点，在 8 个三模态格平均高 22.62 个百分点，而 Qwen3.5-Omni-Plus 接近加性基线，分别仅高 0.94 个百分点和 2.58 个百分点，但所有联合条件仍低于干净基线。代价侧高剔除算子在严重度 70 下呈覆盖偏移，遮挡、变暗、静音与删除的大量变体因不可辨读被剔除，金答案保留队列上模型额外损失仍达 5.52 至 10.90 个百分点，说明退化不能全归因于题目变难。

**适用边界与深读导览：** 上述结论仅在英语多选结构化判定、静态非对抗扰动与人验可辨读变体上成立，未覆盖开放生成、长时流式与真实噪声部署，也不提供表征层因果解释。严重度 70 下高剔除算子的表观增益应读作覆盖偏移下界而非鲁棒性提升。需复核配对聚合与 Δ 定义、算子参数与消融对照，可查阅下文方法概述和架构中的协议定义、实验结果中的单模态与保留对照表，以及细节详述中的归一化条件。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 干净三通道高分为何不能证明跨通道绑定可靠

全模态大语言模型被期待同时利用问题文本，视觉帧与音频波形给出唯一答案，干净 3 通道评测因此成为主流进步标尺，3 路证据完整，同步且相互冗余时准确率上升便被解读为融合能力增强。本文指出这种解读存在缺口，3 通道完整时模型可以依赖转录线索，显著视觉物体，音频事件或选项先验答对，无需真正绑定 3 路结构，删去整通道的缺失实验又走向另一极端，直接改变任务并引入分布偏移。

为定位部署相关的中间状态，论文定义模态断层线，即通道仍然存在且人类可读，但内部证据结构被扰动后行为失稳的边界。诊断需要回答 3 个纠缠问题，哪一通道真正承载答案，通道变弱但未消失时会发生什么，多个变弱通道是相互补偿还是触发新的崩塌模式。结构破坏评测正是为测量该边界而设，它固定问题，选项，正确答案与通道数量，只损伤通道内部组织。

演讲厅示例把抽象定义变为可对照的现象，上半以绿色框标出结构完整，下半以红色框标出结构破坏，左右两侧并列视频，音频与文本 3 通道，右侧 4 个回答者的对错分化直接展示干净高分掩盖的失败，阅读时可先比较上下两半的波形完整性，遮挡位置与题干拼写变化。

[![原论文 Figure 1：Teaser illustration of modality fault lines.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b442f9425ce3/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b442f9425ce3/figure-1.png)

*论文图 1：演讲厅问答在结构完整与破坏下的回答分化示意（原论文 Figure 1）。*

像素层面，上半视频为 4 张清晰演讲与观众帧，音频为完整绿色波形，题干为规范英文问句并配 4 个选项，右侧 Gemini，ChatGPT，Qwen 与人类均选 C 并标记绿色对号。下半视频出现模糊，黑色遮挡块与条纹伪影，音频中段出现静音图标，题干出现 dose 与 audnces 等拼写损伤与下划线缺失，右侧 Gemini 误选 A，ChatGPT 误选 B 并标记红色错叉，Qwen 虽选 C 但标注信心不足，人类仍选 C。该对比说明通道未消失但证据不可靠时，模型已偏离人类可恢复的答案，断层线正在此处显现。

### SCEVAL 如何固定任务只损伤内部证据结构

SCEVAL 的设计选择是保留模态，只破坏结构。从 Social-IQ，OmniBench 与 VALOR 各抽取 100 个候选，统一为问题，选项，正确答案，视频帧与音频波形的记录，经第三方团队校验示例有效性，三模可答性与通道存在性，剔除 27 个候选后保留 273 个验证基线，其中 Social-IQ 100 个，OmniBench 77 个，VALOR 96 个。每个基线同时接受干净对照与单，双，3 通道结构破坏，题干，选项，正确答案与通道数量全程固定。

#### 任务固定与 3 通道保留的构造

为看清固定任务与只损伤结构的含义，可观察骑车人与牛群及女士手持信封的两个上下对照案例，左侧为结构保留的视频帧，波形与题干，右侧为每通道一种典型破坏，中间箭头表示扰动方向，右侧人类与模型的选择差异直接对应断层探测与缺失消融的区别。

[![原论文 Figure 3：SCEVAL case illustration.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b442f9425ce3/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b442f9425ce3/figure-3.png)

*论文图 3：两组三通道保留但单通道结构受损的对照案例（原论文 Figure 3）。*

像素层面，上组左侧视频为骑车人与黄牛同框，音频标注蹄声拟声词，文本问 What is happening 并列 4 个选项，右侧视频叠加黑色遮挡块，音频出现 Missing segment 缺口，文本出现 hapening 拼写损伤，人类仍选 D，模型误选 A。下组左侧视频为女士手持信封，音频为 I am getting merried，文本问手持何物，右侧视频整体失焦模糊，音频标注 Higher pitch，文本出现 h0lding 字符替换，人类仍选 C，模型误选 B。所有变体均保留正确答案，选项与通道，仅损伤内部证据组织。

#### 均值聚合与配对比较的统计口径

人工校验是结论成立的前提，文本破坏因确定性可读而不做逐变体可读性标注，音频与视觉每个样本乘算子乘严重度乘随机变体的单元格均送审，下表精简展示 3 类音频与两类视觉代表的送审规模与保留情况，完整 19,944 个音频加视觉单元格中共保留 16,049 个，保留率为 80.5% ，其余因无法辨认而从准确率分母中剔除。

| Operator | Annotated | Retained | Retain |
| --- | --- | --- | --- |
| mute | 3,324 | 2,362 | 71.1% |
| remove | 3,324 | 2,478 | 74.5% |
| distortion | 1,108 | 1,074 | 96.9% |
| noise | 3,324 | 3,250 | 97.8% |
| occlusion | 3,324 | 1,761 | 53.0% |
| Total annotated (audio + vision) | 19,944 | 16,049 | 80.5% |

表中 mute 送审 3,324 个并保留 2,362 个，保留率为 71.1% ，remove 送审 3,324 个并保留 2,478 个，保留率为 74.5% ，distortion 送审 1,108 个并保留 1,074 个，保留率为 96.9% ，noise 送审 3,324 个并保留 3,250 个，保留率为 97.8% ，occlusion 送审 3,324 个并保留 1,761 个，保留率为 53.0% 。评测对随机破坏取至多 3 个变体的均值作为 headline，另记最差变体以暴露种子脆弱性，主指标为相对干净对照的下降与相对最弱单模的增量，并以 1,000 次样本层自助与配对检验给出区间与校正 p 值。

### 十四种算子与严重度分级如何组织证据损伤

14 种算子按通道分为 4 类文本，7 类视觉与 3 类音频，文本包括词丢弃，词序打乱，光学字符识别式拼写损伤与断句，视觉包括加性噪声，物理遮挡，低分辨率，运动模糊，失焦模糊，过曝与亮度降低，音频包括片段删除，片段静音与波形失真。选择规则强调三点，只做结构性损伤而不改语义，迫使模型重组跨通道证据而非依赖单通道冗余，且严重度可控可复现，装饰性扰动与语义替换被明确排除。

#### 同心地图中的模态与算子对应

结构破坏地图把分类组织为可一眼读出的同心结构，中心为评测机制，中环为模态，外环为算子，右侧图例列出 3 组数量与名称，阅读时可先定位中环紫色文本，橙色视觉与绿色音频的占比，再沿外环数出每组扇块数量是否与图例一致。

[![原论文 Figure 2：The fourteen structural corruption operators used by SCEVAL (4 text, 7 vision, 3 audio).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b442f9425ce3/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b442f9425ce3/figure-2.png)

*论文图 2：十四种结构破坏算子的同心分类与数量分布（原论文 Figure 2）。*

像素层面，中心饼分为 Single 主体与 Dual 加 Tri 小块，中环文本为紫色大扇区，音频为绿色扇区，视觉为橙色大扇区，外环浅紫四块对应文本四算子，浅红七块对应视觉七算子，浅绿三块对应音频三算子，右侧图例逐行列出 remove，mute，distortion，noise，occlusion，low resolution，motion blur，defocus blur，overexposure，brightness，typo OCR，drop words，word shuffle 与 sentence break，共计 14 块，与中环数量一致。

#### 严重度分级与保留偏差的分组处理

严重度统一为 10，30，50 与 70 四档，随机算子在同一强度下抽取不同词，像素或时间片段而非改变强度，下表把 14 个算子按保留偏差分为主要组与高剔除压力组，主要组含确定性文本四算子与低剔除音频视觉六算子，其余四算子因高严重度下大量不可读而单独列为压力证据。

| Operator group | Mean drop (pp) |
| --- | --- |
| Primary (10 operators) | ↓5.31 |
| All operators (14) | ↓5.14 |
| High-rejection stress set (4) | ↓4.72 |

表中主要 10 算子组在严重度 70 下的面板均值下降为 5.31 个百分点，全部 14 算子为 5.14 个百分点，高剔除 4 算子组为 4.72 个百分点，三者接近说明总体脆弱性并非由高剔除组驱动。结合送审保留，遮挡，亮度降低，静音与删除在高严重度下保留池偏向较易基线，相关表观增益应读作保守下界，而噪声，低分辨率与失真在全程保留率高于 88% ，其结论不受选择偏差影响。

### 何处损伤最稳定地拉低准确率与联合破坏如何偏离相加

#### 单模矩阵的硬核与档位差异

14 个系统在严重度 70 下的单模矩阵显示脆弱集中于少数结构算子，面板均值下降最陡的 5 个为噪声 11.39 个百分点，词丢弃 11.28 个百分点，词序打乱 11.17 个百分点，静音 7.46 个百分点与删除 7.20 个百分点，前三者均属主要组，分别针对词身份，词序与密集视觉信号。装饰性视觉算子与音频失真接近零或出现小幅表观增益，未触及证据组装路径，最硬单格如 Baichuan-Omni-1.5 在噪声下下降 15.70 个百分点，Qwen2.5-Omni-7B 在词序打乱下下降 14.60 个百分点，已接近专有侧最差格。

按干净准确率可分两档，专有 6 系统为 75% 至 84% ，开放 8 系统为 64% 至 74% ，但在硬算子上的相对稳健性接近，噪声平均下降在专有侧为 11.6 个百分点，在开放侧为 11.3 个百分点，最大专有模型与最小开放模型在两类文本硬算子上均损失 8 至 14 个百分点。差异集中于软尾，专有侧在多类视觉算子上出现表观增益，而开放侧小模型几乎无增益格，Qwen3.5-Omni-Plus 在噪声上仅下降 3.26 个百分点，成为跨档例外。

#### 非对称最差点与视觉主导的阶梯

联合破坏的散点把 29 格按总预算 st 加 sv 加 sa 排在横轴，相对干净的下降排在纵轴，按图注分工圆点对应文本加视觉，方块对应文本加音频，三角对应视觉加音频，菱形对应 3 通道，阅读时可先比较各面板顶部点的颜色与高度差异，再看菱形是否随总预算分层，以及零线附近或以下点的面板分布是否一致，以便区分相同预算下不同配比与覆盖偏差的影响。

[![原论文 Figure 5：Severity-stacking scatter for joint corruption (29 cells per deep-dive model).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b442f9425ce3/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b442f9425ce3/figure-4.png)

*论文图 4：四系统联合破坏预算与下降的散点与非对称最差点（原论文 Figure 5）。*

像素层面，4 个面板横轴均为 60 至 190 左右的总预算，纵轴为相对干净的下降，零线以虚线标出，各面板顶部点的符号并不一致。右上与左下面板顶部为红色圆点，左上 Gemini 3.1 Pro 与右下 MiniCPM-o 4.5 面板全局最高点均为紫色菱形，位于横轴 170 附近纵轴 10 以上，比同面板红色圆点高约 2 个百分点。论文依据表 5 网格编号指出最差文本加视觉格对应轻文本损伤配重度视觉噪声，而同视觉重度下加重文本反而回落，该配比无法从本图加和横轴直接读出，需对照外部条件表。零线以下点的分布因面板而异，右上面板另有一枚紫色菱形位于零线附近及以下，右下面板基本无零线以下点，不能概括为全部集中于绿三角与蓝方块。下表把单模最陡算子排序收敛为联合构建块的依据，可对照噪声，词丢弃与词序打乱为何成为文本加视觉规范网格的核心。

| Rank | Operator | Panel-mean drop (pp) | Group |
| --- | --- | --- | --- |
| 1 | noise | ↓11.39 | Primary |
| 2 | drop_words | ↓11.28 | Primary |
| 3 | word_shuffle | ↓11.17 | Primary |
| 4 | mute | ↓7.46 | Coverage-aware stress |
| 5 | remove | ↓7.20 | Coverage-aware stress |

表中噪声以 11.39 个百分点居首，词丢弃 11.28 个百分点次之，词序打乱 11.17 个百分点第三，三者均属主要组，静音 7.46 个百分点与删除 7.20 个百分点属高剔除压力组。该排序说明联合深挖选用词丢弃乘噪声，词丢弃乘静音与噪声乘静音作为规范网格具有单模依据，而装饰性算子未进入前五，也解释了文本加视觉成为最稳定共享断层线的算子基础。

### 联合损伤为何不随通道数相加与何种控制排除捷径解释

#### 次相加与误导效应的双重分解

联合是否比最弱单模更差需要区分两个口径，相对干净的下降几乎恒为正，而相对最弱单模的增量多为负，29 格中 Gemini 3 Flash 无一为正，Qwen3.5-Omni-Plus 仅 3 格在重视觉下窄幅越过阈值，最大仅 1.09 个百分点。更严格的相加零假设进一步显示行为次相加，联合温和于单模下降之和，深挖面板 16 个点估计全为正，但 5 行配对自助 p 大于 0.05 ，Qwen 在半数格接近相加基线，专有侧次相加更强。误导效应平均文本为负 4.27 个百分点，视觉为正 1.93 个百分点，音频为正 2.69 个百分点，文本破坏轻于直接删除，视觉与音频破坏则比删除更具误导性。

覆盖与无效输出是联合结论的一部分，下表展示两类深挖系统在双模与三模下的有效与期望试验数，试验总数，无效数与准确率，阅读时可先比较双模 4,368 次与三模 6,552 次的规模，再看无效数是否随通道数上升，以及准确率是否同步走低，表中无效已按接口，解析，拒绝与空输出分解记录。

| Model | Group | Valid/expected | Trials | Invalid | Acc. |
| --- | --- | --- | --- | --- | --- |
| Qwen3.5-Omni-Plus | Bimodal | 4,368/4,368 | 4,368 | 53 | 67.42 |
| Qwen3.5-Omni-Plus | Trimodal | 6,552/6,552 | 6,552 | 124 | 64.78 |
| Gemini 3 Flash | Bimodal | 4,368/4,368 | 4,368 | 41 | 74.16 |
| Gemini 3 Flash | Trimodal | 6,552/6,552 | 6,552 | 98 | 72.18 |

表中 Qwen3.5-Omni-Plus 双模有效 4,368 次中有 53 例无效，准确率为 67.42% ，三模 6,552 次中有 124 例无效，准确率为 64.78% ，Gemini 3 Flash 双模 41 例无效，准确率为 74.16% ，三模 98 例无效，准确率为 72.18% ，主要准确率仅在可解析项上计算，显著性检验则把无效计为错误，三模无效数高于双模而准确率同步走低，说明缺失输出本身已构成联合压力的一部分。

为判断上述下降是否只是固定选项带来的假象，下表汇总无选项生成对照，多选下降与生成下降并列呈现，转移差值衡量格式变化的影响，阅读时先看单模与联合行的对应关系，再看差值是否系统为正，选项单独基线与顺序扰动作为参照，判断主破坏是否被选项捷径解释，以便区分格式效应与结构损伤。

| Condition | Existing MC drop (pp) | No-option drop (pp) | Transfer ∆(pp) |
| --- | --- | --- | --- |
| drop_words@70 | 11.28 | 13.64 | +2.36 |
| noise@70 | 11.39 | 14.22 | +2.83 |
| TV t30/v70 | 10.01 | 12.25 | +2.24 |
| TV t70/v70 | 8.28 | 9.80 | +1.52 |
| TVA t30/v70/a30 | 6.36 | 7.95 | +1.59 |

表中多选下降与无选项下降同向变化，转移差值均为正，单模两行差值相对更大，联合三行依然为正且幅度收窄，说明去掉固定选项后断层并未消失，反而更加明显，格式变化没有逆转文本与视觉主导的排序，选项捷径不足以解释主要下降。该对照在共享金答案保留子集上完成，多选与生成使用同一批样本与同一金答案，差值方向一致指向生成任务对结构损伤更为敏感。

#### 覆盖生成迁移与失败交集的三角验证

表中词丢弃在多选下降 11.28 个百分点时无选项下降 13.64 个百分点，转移差为 2.36 个百分点，噪声对应 11.39 个百分点对照 14.22 个百分点，差值为 2.83 个百分点，文本加视觉 t30 乘 v70 差值为 2.24 个百分点，3 通道差值为 1.59 个百分点。选项单独基线为 29.96% ，仅高于随机 4.96 个百分点，选项顺序最差重排平均损失约 2 至 3 个百分点，均小于主破坏。失败交集从干净 0.17 升至文本加视觉最差 0.42 与 3 通道最差 0.49 ，共享难例从 17 个增至 103 个与 122 个，校准误差与高置信错误率同步上升，说明断层并非选项捷径。

### 273 例诊断的边界与复现核对前提

#### 样本与算子边界

基线规模决定结论适用域，验证集共 273 个样本，来自 3 套英语问答来源，每套先抽 100 个候选再逐级过滤，第三方团队双人独立标注并由高级标注员裁决分歧，作者再抽查一成接受与拒绝决定。漏斗中先剔除媒体破损与无 3 通道证据者，再剔除文本泄露答案或音视频缺失者，最后剔除各严重度下均不可辨读者样本，剩余 100 个社交推理、77 个图文音联合推理与 96 个视听事件样本，拒绝的 27 个中有 23 个来自第二套来源，清单与失败原因随标注手册公开。

算子库为针对性精选而非穷举，共 14 种，分为文本 4 种、视觉 7 种与音频 3 种，只破坏通道内部结构而不替换语义，装饰性扰动与改写含义的操作被明确排除。文本侧直接作用于题干而选项文字与字母键保持原样，视觉侧作用于有序抽帧集合，音频侧作用于归一化波形并尽量保持时长与标识不变。严重度统一取 10、30、50 与 70 四档，随机算子在同严重度下至多生成 3 个变体并取均值，另记最差变体以暴露种子波动，19,944 个音视频变体中共保留 16,049 个，保留率 80.5%，未通过可辨读性者不进入准确率聚合。

联合深挖只覆盖 4 个代表系统共 29 格，含文本加视觉、文本加音频、视觉加音频 3 组四格规范网格与 6 格双通道替换压力格，再加 3 通道八格立方体与 3 格 3 通道替换格。14 系统全覆盖依靠 12 格轻量组合，保留最强共享对的完整四格并以中高压力代表其余绑定，3 通道取含最强替换条件的四格。46 格扩展套件为 29 格的严格超集，新增 17 格严重度 50 中压行与轻重非对称角，只用于代表系统以补足阈值与拐点证据。

分来源复核显示故障线并非单一基准驱动，专有与开放两带在 3 套来源上的干净准确率虽有约 10 个百分点差距，但文本加视觉与 3 通道下降在各来源上同向出现，最强单源下降在 10 至 16 个百分点之间。开放侧在噪声与词序打乱等硬算子上接近甚至达到专有侧最差格，专有优势集中于装饰性视觉与失真等软尾，跨来源排序保持文本最陡而视觉与音频依赖少数灾难性格，说明结构脆弱性具有跨分布稳定性。

#### 覆盖偏差与度量分工

高剔除四算子在高严重度下保留池偏向较易基线，70 档下遮挡剔除 82.7%，亮度降低剔除 51.6%，静音剔除 55.6% 与删除剔除 47.5%，其余 6 种音视频算子在 70 档仍保留 90% 左右。为此区分主要组 10 种与高剔除压力组 4 种，前者面板均值下降 5.31 个百分点，后者下降 4.72 个百分点，全部 14 种均值下降 5.14 个百分点，说明总体脆弱性并非由高剔除组驱动。相关结果应读作稳健性损失的保守下界，出现的表观增益集中于含音频单元并源于幸存者偏差，不得解读为破坏有益，增益断言只在 6 类无混杂算子上成立。

度量分工上，干净准确率与破坏准确率之差记为相对干净的下降，联合条件与最弱单通道条件之差记为相对单通道的增量，前者回答是否变差，后者回答是否超出最弱环节。均值聚合反映典型行为，最差变体反映种子波动，两者差距在抽查格中约 1 至 2 个百分点，替换为中位数或次差均值不改变算子排序与次相加方向。人类在金答案保留子集上的下降远小于模型，差值在最弱音频约 5.52 个百分点，在文本、视觉与联合最强处约 8.77 至 10.90 个百分点，证明下降不能归因于题目变难或答案失效。

输入与提示口径严格对齐以保证可比，视频按每秒 1 帧均匀抽取至多 8 帧并在各模型与各条件下复用同一有序集合，图像按单帧提交，音频统一为单声道 16 千赫波形并以首帧起点为零偏移锚点。提示统一要求只依据所给证据作答并输出含选项键、置信度与一至两句理由的结构化对象，无效输出分解为接口失败、解析失败、明确拒绝与空输出 4 类，准确率仅在可解析项上计算而显著性检验把无效计为错误，并配对自助重抽样区间与配对检验的多重校正。

提示与选项对照排除格式产物，标准结构化提示、逐步推理提示与开放式作答在诊断子集上保持损伤排序不变，无选项短答的下降反而更大，选项单独呈现仅略高于随机猜测，选项轮换的一致率约 90% 而均值与最差顺序差距约 3 个百分点。这些效应远小于主破坏下降，缺失通道对照更显示受损视觉与音频比直接删除更具误导性，而受损文本仍弱于删除文本，证明测得的是结构依赖而非缺失分布偏移或位置捷径。

#### 复现与选型要点

工程选型上，干净 3 通道准确率不能作为可靠性证明，14 个系统在重度视觉噪声固定时轻度文本损伤反而弱于重度文本损伤，3 通道阶梯几乎完全随视觉分量爬升而与文本和音频严重度关系很小。联合损伤相对各单通道下降之和呈次相加，深挖的四系统在文本加视觉与 3 通道上均更为缓和，其中开放侧更接近相加基线而专有侧次相加更强。无选项生成对照仍为正下降并比多选高 1.52 至 2.83 个百分点，校准误差与高置信错误率同步上升，说明故障线并非选项格式产物且伴随静默失效。

机制探针进一步限定解释边界，冲突跟随度在不同通道上差异明显，时序打乱与中间丢帧的影响小于音画错位与关键帧位置效应，帧数本身不能解释视觉故障线。无关但结构完整的干扰通道仍能拉低准确率，置信度探针显示校准误差与高置信错误率随联合破坏同步上升。作者明确这些均为行为层模式，不主张表征层因果，音素级噪声与对抗优化等更强压力留作未来工作，当前静态人类可读破坏给出敏感性下界。

复现需严格对齐输入与聚合口径，视觉统一为有序抽帧而非原生视频上传，音频统一为归一化波形并保持容器一致，提示统一为含置信度与简短理由的结构化模板，随机条件取至多 3 个变体均值并另记最差变体。回归建议以主要组算子为门槛，重点补做词丢弃乘噪声的非对称压力与 3 通道视觉主导阶梯两项检查，阅读时以人类仍对而模型已错的案例为参照，对比自家系统在相同遮挡、缺段与拼写损伤下的行为是否复现文本加视觉最陡与次相加模式，再决定是否上线。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频统一为单声道 16 kHz 波形并保留原时长，视觉按 1 帧每秒均匀抽取至多 8 帧，图像示例为单帧，破坏强度以严重度 10 至 70 控制，联合预算记为 \(st+sv+sa\)
- **训练与评测数据**：无模型训练阶段，评测基线为 273 个三通道验证样本，由 300 个候选经第三方校验过滤得到，来源为 Social-IQ 100 个，OmniBench 77 个，VALOR 96 个，覆盖视频，图像，音频与文本问答
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，评测为 14 个全模态系统推理，含 6 个专有接口系统与 8 个开放系统，视觉统一为抽帧输入，音频统一为单声道波形
- **核心超参数与配置**：严重度取 10，30，50，70 四档，随机算子每条件最多 3 个变体并取均值，另记最差变体，显著性采用 1,000 次样本层自助与配对检验并做校正
- **推理速度与部署开销**：原文未披露延迟吞吐与显存，报告以有效覆盖与无效输出衡量，双模 4,368 次试验中无效 41 至 53 例，三模 6,552 次试验中无效 98 至 124 例
- **开源产物与协议状态**：原文称将释放标注清单，失败原因，生成种子与 14 种算子实现以复现基线与变体，公开链接原文未披露
- **附录与补充材料要点**：附录细化 56 格单模网格，29 格与 46 格联合套件，缺失与捷径控制，提示稳健性，人工答案保留审计，接口与无效输出分解及时间同步与置信度探针

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.5/10 | 技术严谨 8.4/10 | 实验充分 8.2/10 | 清晰度 6.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.791`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.791/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.791.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.791`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：通道保留只破内部证据结构的设计区分缺失通道偏移，14算子分级加压与配对比较构成可验证诊断协议。

- 核心优势：273人验基例上14系统矩阵与金答案保留队列扣除人工损失后仍有5.52至10.90个百分点额外损失，统计与种子方差完备。

- 主要短板：仅273个英语多选基例且算子为静态curated非穷举，联合深潜仅4模型其余轻量面板，分源切片效力有限。

- 主要短板：声称发布算子实现与标注清单但未提供仓库链接许可与可验证HTTPS资源，复用产物不可达。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
