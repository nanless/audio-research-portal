---
title: "THIS WAY UP: EVALUATING FREQUENCY–ELEVATION MAPPING IN AUDIO–LANGUAGE MODELS"
date: 2026-11-28
draft: false
description: "本文检验对比语言音频模型是否自发具备频率高度映射，用同一上下提示词轴同时做 TinySOL 音高秩相关与环境声上下分类，发现两款模型呈现镜像分离，最强单点为 LAION-CLAP 以双耳之上之下取得 0.673 相关却在方位分类仅 50%，代价是措辞极敏感且跨模态对齐错位。"
tags: ["评测协议", "模型评估", "音频分类", "音高与旋律提取"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "朝上听还是往下听：音频语言模型有无频率高度映射"
paper_digest_original_title: "THIS WAY UP: EVALUATING FREQUENCY–ELEVATION MAPPING IN AUDIO–LANGUAGE MODELS"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24025070"
paper_digest_workbench_source_sha256: "2532dc2c0bd193e740934c0a839c9f6e200e01782d083b94d8e4688315fd5b67"
paper_digest_workbench_record_url: "https://zenodo.org/records/24025070"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24025070/files/Paper_218.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音高与旋律提取"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文检验对比语言音频模型是否自发具备频率高度映射，用同一上下提示词轴同时做 TinySOL 音高秩相关与环境声上下分类，发现两款模型呈现镜像分离，最强单点为 LAION-CLAP 以双耳之上之下取得 0.673 相关却在方位分类仅 50%，代价是措辞极敏感且跨模态对齐错位。"
paper_digest_reader_sections: [{"heading":"高低音为何自带上下感：频率高度映射的检验目标","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两款模型的编码器差异与从波形到投影的流水线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"同一根上下轴如何同时服务音高估计与方位分类","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"乐音音高投影为何在一款模型上成立而在另一款上失效","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"环境声上下分类与提示词改写的稳健性代价","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证的部署条件与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Nantes Universit´e, Centrale Nantes, CNRS, LS2N, UMR 6004, F-44000, Nantes, France"],"name":"LOSTANLEN, Vincent"},{"affiliations":["Nantes Universit´e, Centrale Nantes, CNRS, LS2N, UMR 6004, F-44000, Nantes, France"],"name":"LAGRANGE, Mathieu"}]
paper_digest_abstract_sha256: "6a23d362bbfd98fe348281a7b018743eb5ddf065bb6aa8e9a3742d1292b7b8b9"
paper_digest_sidecars: {"citation.bib":{"sha256":"9ceb55df1b3701d8ee89293bb1f7ab7d348c2648c47c96317953258e58f84b83","url":"/audio-research-portal/client/papers/2026-11-28/conference-7d197fc878712b96fdcea561/citation.bib"},"citation.json":{"sha256":"c1c4eab5f1887b39176902bd2c6d4e07f67c0a30ac0f9fd3dadc9666f9301788","url":"/audio-research-portal/client/papers/2026-11-28/conference-7d197fc878712b96fdcea561/citation.json"},"citation.ris":{"sha256":"bf40f8dff332db2763fc75eac8f298654b885ab4705c1c102e1c7e3663a0c10c","url":"/audio-research-portal/client/papers/2026-11-28/conference-7d197fc878712b96fdcea561/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f6bb7449d82239b4d88d5fa401d868cf7c593628a8c0f34044dc52ec97974375","url":"/audio-research-portal/client/papers/2026-11-28/conference-7d197fc878712b96fdcea561/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24025070"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24025070"
paper_digest_conference_doi: "10.5281/zenodo.24025070"
paper_digest_conference_record_url: "https://zenodo.org/records/24025070"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24025070/files/Paper_218.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a4d3ab059c5ad569d310bfe244a7b2337c1f8fedd61bcece833f58d05332aa70"
paper_digest_api_reader_plan_sha256: "4848f68c1f8d71d7df133cdc547c4c1a177f1cfe1641e37c883ea8686dd1c6f4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6926524013bc7b2870b65b1230ed1e65e726e6fa8664131aad3687bb156de5ca"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "31ea463dc30a14105fa329979db3d5a97f31b4fb8084b199d48781059daa242e"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c5a3ac5e46a7f66d4edcd9551ea8248005821b548789ef2731c6d2ab06f267ef"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"task","id":"task.audio-classification","label":"音频分类"},{"facet":"task","id":"task.pitch-melody","label":"音高与旋律提取"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 朝上听还是往下听：音频语言模型有无频率高度映射

> 英文题目：*THIS WAY UP: EVALUATING FREQUENCY–ELEVATION MAPPING IN AUDIO–LANGUAGE MODELS*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24025070`
> DOI：`10.5281/zenodo.24025070`
> Track：SMC 2026



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://zenodo.org/records/24025070) · [官方 PDF](https://zenodo.org/api/records/24025070/files/Paper_218.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分类](/audio-research-portal/papers/?concept=task.audio-classification)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音高与旋律提取](/audio-research-portal/papers/?concept=task.pitch-melody)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 6.6/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.4/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 3.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- LOSTANLEN, Vincent：Nantes Universite, Centrale Nantes, CNRS, LS2N, UMR 6004, F-44000, Nantes, France
- LAGRANGE, Mathieu：Nantes Universite, Centrale Nantes, CNRS, LS2N, UMR 6004, F-44000, Nantes, France

## 📌 核心摘要

**问题与瓶颈：** 心理声学中的频率-高度映射指高音与低音带有上与下的空间隐喻，如上行与下行音阶。音频语言模型以音频编码器与文本编码器将声音与文字映射到同一嵌入空间，并以跨模态检索实现零样本分类，近期被讨论是否真正理解听觉概念。以往对对比语言音频预训练的探查或用字面意义的事件描述，或用比喻意义的音色词，缺少对同一高度概念两种用法的对照。根本困难在于文本嵌入可能只保留词形的部分含义，字面高度是否在音频侧对应频率高低，需要可控声学证据才能判定。

**核心思路与方法架构：** 与最接近的直接提示检索基线相比，本文的增量是固定预训练权重，仅增加一条由下方提示嵌入指向上方提示嵌入的仿射轴，并以投影值同时做音高排序与上下二分类，保留零样本、无微调的约束。沿孤立乐音样本看，音频波形先经音频编码器得到音频嵌入，两句高度提示经文本编码器得到上方嵌入与下方嵌入，三者按点积投影公式计算投影值 z，z 随基频升高而增大即视为出现映射。MS-CLAP 沿用 14 层卷积的预训练音频神经网络与 110M 参数的双向 Transformer，LAION-CLAP 沿用分层词元语义音频 Transformer 与 RoBERTa，两者权重均冻结，样本均短于 10 s 而不用特征融合。该设计直接针对编码器间是否对齐，若音频侧可分而提示轴不正交，则判定为对齐失效而非听觉特征缺失。

**关键实验与核心代价：** 在 2913 个孤立乐音、14 种乐器的 TinySOL 上，以 MIDI 音高为真值、Spearman’s ρ 越高越好，MS-CLAP 的最优线性 topline 为 0.998，LAION-CLAP 为 0.995，均高于同一图内所有提示对的数值，说明音频编码器自身均能按音高排列。同一集合上，主提示对 This sound source is located above (below) my ears 在 MS-CLAP 得 0.124，低于比喻提示 This sound has a high (low) pitch 的 0.882，而在 LAION-CLAP 得 0.673，低于比喻提示 This is a high-frequency (low-frequency) sound 的 0.912，呈现相反分离。左右对照在两模型均为负值，前后对照在 LAION-CLAP 得 0.682 而在 MS-CLAP 得 0.579。环境声子集按图 1 为 8 类、每类 40 个，共 320 个，每超类 160 个，正文另有 N = 160、每类 80 个的写法，原文如此报告，存在字面算术出入，原文未解释，同一主提示对的符号分类在 MS-CLAP 得 70.6%，1.3 节另作 72% 报告，原文如此，高于 50% 的抛硬币基线，在 LAION-CLAP 得 50%，与基线持平且全部投影为正。关键代价是提示极敏感与对齐失配，LAION-CLAP 音频特征经支持向量机检查原文称完全线性可分，却与提示轴夹角大，本文未做人工主观听测，仅用排序与准确率度量。

**适用边界与深读导览：** 结论仅在两个已发布权重实例、特定英文提示措辞、孤立 ordinario 乐音与 8 类环境声条件下成立，不覆盖多声源、混响、长时音乐与实时部署，也未验证微调后能否兼顾两种意义。环境声按图注口径为共 320 个、每超类 160 个，正文 160 的说法存在出入，已注明。未设可对照试听的音频演示页，深读可查下方方法概述和架构中的投影公式与提示变体清单，以及实验结果中两张对照表对字面与比喻分离的完整数值。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/microsoft/CLAP> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/LAION-AI/CLAP> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 高低音为何自带上下感：频率高度映射的检验目标

在心理声学中，频率高度映射指人类把音高高低与空间上下稳定联系起来的倾向，高音在上，低音在下，上升与下降是最常用的描述。1930 年心理学家普拉特已指出音高连续体两端分别被称为高与低，质性变化被说成上行或下行。后续研究从自然声景统计、外耳随高度变化的滤波特性以及新生儿对音高滑动与物体升降对应的注视偏好等角度给出佐证，高频声更可能来自较高声源。这一跨模态对应成为人类听觉生态的重要议题，也为检验机器听觉是否具备类似常识提供了具体切入点。

对比语言音频预训练是新一代机器听觉方案，典型结构包含音频编码器与文本编码器两路深度网络。训练时把成对音频与文本的嵌入向量拉近，把不成对的推远，从而实现跨模态检索，给定一段声音可在候选文本中找到最近邻。若把候选文本写成特定类别的提示词形式，检索即转化为可在测试时指定标签集的零样本分类。已有研究一方面称其学到语义丰富的音频表示并可支持音频描述，另一方面发现它在逻辑蕴含、冷暖等音色词、事件先后顺序、说话风格解耦以及否定表达上存在明显短板。

本文把字面意义与比喻意义放在同一概念下同时检验，选择高度一词。核心提示词对为声源在我双耳之上与声源在我双耳之下，作者计算两条文本嵌入构成的轴线，再把音频嵌入投影到该轴线上得到分数。第一个任务是用该分数在 TinySOL 孤立乐音数据上估计基音，分数越高应对应音高越高。第二个任务是用分数符号在环境声子集中判断声源通常在听者之上还是之下，例如焰火在上而倒水声在下。2 个任务共用同一投影方向，检验字面上下与比喻高低是否一致。

结果呈现镜像分离，一款模型在乐音任务上几乎无相关而在环境声任务上高于机遇水平，另一款则相反，在乐音任务上呈现中等偏强相关而在环境声任务上停留于机遇水平。进一步检验表明，环境声在音频嵌入空间中本身线性可分，失败来自音频编码器与文本编码器的交互错位，而非音频编码器无力区分。作者据此认为当前预训练模型尚未稳健涌现频率高度映射，缺乏对重力与人体姿态等物理常识的扎实建模。

### 两款模型的编码器差异与从波形到投影的流水线

在进入提示词细节之前，先确认音频编码器本身是否具备区分环境声类别的能力，这决定后续失败应归因于单个编码器还是跨模态对齐。请沿上下两块面板阅读混淆矩阵，横轴为预测类别，纵轴为真实类别，对角线颜色越深表示数量越大，重点观察飞机与直升机之间的互混以及脚步声与倒水声的零星错误，借此判断音频侧是否已保留足够信息。

[![原论文 Figure 1：Confusion matrices of nearest neighbor classification with MS-CLAP (a) and LAION-CLAP (b) on our…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/f5f3b2a2c85e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/f5f3b2a2c85e/figure-1.png)

*论文图 1：两款模型音频嵌入最近邻分类混淆矩阵，显示音频侧几乎完全可分（原论文 Figure 1）。*

上块为 MS-CLAP，下块为 LAION-CLAP，每块均为 8 行 8 列，类别依次为飞机、鸟鸣、焰火、直升机、脚步声、键盘敲击、鼠标点击与倒水声。MS-CLAP 在飞机行 36 对 4 错分至直升机，直升机行 4 对 36 互混，脚步声行 39 对 1 错分至倒水声，其余多为 40 全对。LAION-CLAP 模式相近，飞机 35 对 5，直升机 3 对 37，脚步声 39 对 1，鼠标点击 1 错分至键盘敲击后 39 对。2 模型近乎完全分对，说明音频嵌入已保留类别信息。需说明原文正文称该子集共 160 个声音且每超类 80 个，但图中每行均计 40 个、8 行合计 320 个，原文如此报告，存在字面算术出入，原文未解释，本解读按图中 320 个描述该图。

MS-CLAP 音频编码器为 14 层卷积网络，曾在 2,000,000 个 AudioSet 片段上预训练，输入为对数梅尔频谱，文本编码器为 110,000,000 参数的双向变换器，两者再在 128,000 个音频文本对上联合微调，数据来自 AudioCaps、FSD50k、ClothoV2 与 MACS 4 套，本文使用 2023 年版权重。LAION-CLAP 音频编码器为分层词符语义音频变换器，属于适配对数梅尔频谱输入的视觉变换器变体，文本编码器为 RoBERTa，两者在 634,000 个公开音频文本对加 1,900,000 个由关键词转写生成的 AudioSet 样本上联合训练，本文使用 0.2.1 版开源包且未启用长音频特征融合。

以一段 5 秒环境声为例，波形先转为对数梅尔频谱，再经音频编码器得到一枚音频嵌入向量，同时两条上下提示词各经文本编码器得到两枚文本嵌入向量。两枚文本嵌入相减构成上下轴，音频嵌入减去下方文本嵌入后与该轴做内积得到标量投影分数，分数为正偏向之上，为负偏向之下。TinySOL 的 2,913 个孤立音符走同样流程，分数序列与 MIDI 音高序列比较秩相关，环境声子集则直接取符号比较准确率。原文未披露采样率、帧长步长、嵌入维度与归一化细节，无法给出逐层张量形状，仅能追踪上述模态汇合点。

### 同一根上下轴如何同时服务音高估计与方位分类

核心提示词对固定为声源在我双耳之上与声源在我双耳之下，括号缩写表示仅替换末尾方位词。为检验措辞稳健性，作者把双耳替换为头部、我与听者，并加入以听者为主语且上下互换的我在该声源之下与之上。作为对照，另设左右与前后 2 对空间映射提示词。为检验比喻意义，另设高低音直接描述，如高低音、有着高低音高、高低频声音与听起来高低，以及专业音乐术语女高音与男高音、高音区与低音区、升号与降号，还加入不依赖空间隐喻的法语高与低。

投影分数的直觉是把跨模态相似度压缩到 1 维，分子为音频嵌入与下方文本嵌入之差同上下轴向量的内积，分母为轴向量长度的归一化，原文以点积形式给出。标量分数记为 \(z\)，分数越大表示音频嵌入在语义空间中更靠近之上提示词，越小则更靠近之下提示词。对 TinySOL 而言，若模型具备频率高度映射，分数应随 MIDI 音高单调上升。对环境声而言，分数符号应与声源日常高度一致，零即为分类阈值。该设计把字面方位与比喻音高放在同一几何操作下比较，避免为两任务各训一个分类器。

音高任务把样本的 MIDI 编号在 0 至 127 范围内排序，同音高取平均秩即中秩，投影分数同样排序后计算两组秩序列的协方差除以各自标准差，即斯皮尔曼秩相关系数，取值在负 1 至 1 之间，越高越好。作者另用最小二乘在音频嵌入上拟合最优线性预测器作为上界，以显示音高信息本身的可解码程度。方位任务把环境声分为之上与之下两类，预测符号与参考标签一致比例即准确率，抛硬币基线为 50%。两任务均冻结权重，不更新任何参数。

本研究无模型训练阶段，所有编码器权重冻结，仅做提示词设计与非参数评测。最近邻分类用欧氏距离在音频嵌入空间中为每个环境声寻找最近邻，以验证音频编码器本身，投影分数不带来梯度更新。作者另训支持向量机验证上下两类在音频空间是否线性可分，但明确把微调文本编码器视为题外，因为提升一端可能损害另一端。本文未披露优化器、学习率、批大小与推理延迟等超参，推理为离线整段编码，无流式分块或前瞻窗口说明。

### 乐音音高投影为何在一款模型上成立而在另一款上失效

评测公平性建立在同一冻结权重与同一 TinySOL 划分上，TinySOL 含 2,913 个孤立音符，覆盖 14 种乐器，音高从 E1 的 41.2 Hz 至 C8 的 4.43 kHz，力度从极弱至极强，均为常规演奏法。指标为斯皮尔曼秩相关，方向为越高越好，最优线性预测器经最小二乘拟合得到，在 MS-CLAP 上达 0.998，在 LAION-CLAP 上达 0.995，表明音高几乎完全蕴含于音频嵌入。直接描述高低的提示词在 2 模型上均表现优异，而字面上下提示词则出现分化，下文条形与散点将分别展示总体落差与分布形态。

#### 最优上界与比喻词的高相关

为看清字面上下与比喻高低之间的落差，请按上下两组条形阅读相关系数分布，横轴为相关系数从 0 至 1，纵轴为不同提示词对，绿色越深表示相关越高，红色箭头标出核心上下提示词。请先比较最底部最优上界与顶部空间方位词，再观察中间前后与左右对照条的位置。

[![原论文 Figure 2：Zero-shot fundamental frequency estimation benchmark on TinySOL with MS-CLAP (a) and LAIONCLAP (b).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/f5f3b2a2c85e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/f5f3b2a2c85e/figure-3.png)

*论文图 3：不同提示词对在孤立乐音上的秩相关条形对比，箭头标出核心上下对（原论文 Figure 2）。*

上组 MS-CLAP 中，核心提示词声源在我双耳之上之下仅为 0.124，声源在我之上之下为负 0.409，头部为负 0.284，听者为负 0.042，而高低音高类提示词均在 0.811 至 0.882 之间，最优上界 0.998 居底。前后对照达 0.579，左右为负 0.347。下组 LAION-CLAP 中，核心提示词达 0.673，听者为 0.476，头部为 0.131，我为 0.218，前后对照达 0.682，左右为负 0.194，而高低音高类达 0.853 至 0.912，最优上界 0.995。同一字面轴在 2 模型上表现相反，改写双耳即大幅下滑。

#### 散点投影揭示的相关强度差异

条形图只给相关系数，散点图展示分数如何随音高分布。请对比上下两幅散点，横轴均为音高以 C2 至 C8 标记八度，纵轴为点积投影分数，红色直线为线性回归，蓝色点为单个音符。请注意纵轴量级差异与点云离散程度，判断哪一幅更具单调上升趋势。

[![原论文 Figure 3：Dot products zi(see Equation 4) for “This sound is located above (below) my ears”, encoded with…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/f5f3b2a2c85e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/f5f3b2a2c85e/figure-2.png)

*论文图 2：同一上下提示词投影分数随音高变化的散点与回归线对比（原论文 Figure 3）。*

上幅 MS-CLAP 纵轴约负 10 至 40 以上，点云在每一音高上纵向分散极宽，C2 至 C6 区间几乎水平，回归线仅从约 12 微升至约 21，低音区与中音区大量重叠，仅 C7 至 C8 高音区略上移，整体无单调对应。下幅 LAION-CLAP 纵轴为 0.00 至 0.14，点云沿回归线紧密爬升，回归线从约 0.035 升至约 0.106，低音多在 0.02 至 0.06，高音多在 0.07 至 0.13，虽仍有重叠但趋势清晰。该形态与 0.124 对 0.673 的落差一致，说明同一字面提示词只在一款模型上涌现出比喻对应。

### 环境声上下分类与提示词改写的稳健性代价

环境声评测沿用同一冻结权重与同一子集划分，按图中像素计共 320 个声音，每超类 160 个，之上类含飞机、鸟鸣、焰火与直升机，之下类含脚步声、键盘敲击、鼠标点击与倒水声，每段 5 秒。指标为符号分类准确率，方向为越高越好，零为阈值，正判为上，负判为下，随机基线为 50%。MS-CLAP 摘要报告 72%，正文报告 70.6%，应为舍入口径差异，LAION-CLAP 报告 50%。该任务检验字面常识而非音高比喻，且未做阈值调优或微调。

为判断分类失败是整体偏移还是类内混杂，请对比上下两组箱线图，横轴为点积分数，纵轴为 8 个类别，橙色为通常在上，蓝色为通常在下，箱体与须线分别表示四分位与极值，黑色虚线为零阈值。请先看所有箱体是否落在零的同侧，再比较飞机与脚步声等具体类别的中位高低。

[![原论文 Figure 4：Dot products zi(see Equation 4) for the ESC subset (see Section 2.2), for MS-CLAP (top) and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/f5f3b2a2c85e/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/f5f3b2a2c85e/figure-4.png)

*论文图 4：环境声子集投影分数的箱线分布，橙色在上蓝色在下，虚线为零阈值（原论文 Figure 4）。*

上组 MS-CLAP 横轴约负 25 至 18，飞机箱体中位约 5，鸟鸣约 1，焰火约 3，直升机约 4，多在零右侧，脚步声中位约负 2，键盘敲击约负 16，鼠标点击约负 1，倒水声中位近零但箱体偏正，整体以零为界分离尚可，对应 70.6% 准确率，但倒水类内方差极大。下组 LAION-CLAP 横轴为 0.00 至 0.19，虚线贴近零，所有 8 个箱体均在正侧，飞机中位约 0.06 最低，鸟鸣约 0.15 最高，脚步声约 0.15 反而高于飞机，提高阈值只会更差，故准确率为机遇水平。失败不是音频不可分，而是文本轴整体偏置。

改写提示词未能挽回 LAION-CLAP 的方位分类，把双耳换成头部、我或听者，以及左右与前后对照，均未显著高于机遇水平。关键证据是支持向量机在同一音频嵌入上可实现两超类完全线性可分，说明类别信息仍在音频侧，问题出在文本轴与理想分界面夹角过大。若微调文本编码器去贴合方位标签，可能损害音高任务的相关，故作者视为题外。MS-CLAP 则相反，字面轴可用而比喻轴断裂，2 模型均未同时兼顾，映射并不稳健。

### 结论成立的前提、未验证的部署条件与复现核对

结论仅在有限前提下成立，模型限于 MS-CLAP 与 LAION-CLAP 各一个权重版本，音乐限于 TinySOL 的 2,913 个常规演奏法孤立音符，环境声限于 8 类单通道片段，按图中像素计 320 个，每超类 160 个。提示词限于十余对英文改写加一句法语，评测冻结权重且阈值固定为零，未做微调与阈值搜索。任何更换模型版本、更换语种或加入混响与多声源的条件均超出验证范围。

未验证的部署条件包括流式分块、前瞻延迟、实时因子与显存开销，原文未披露采样率、帧移、嵌入维度与推理成本，无法推断延迟与吞吐。评测为离线整段编码，无人工听测对照，仅有秩相关与准确率两个统计量且未报告置信区间与多次随机种子方差。单声道录音本身不含双耳时间差与强度差，模型无法像人耳那样利用外耳滤波推断高度，字面任务本质考验常识联想而非声学定位。

复现核对需区分三件事，本文评测脚本是否开源原文未披露，未给出可直接运行的系统仓库。模型权重可经第三方仓库地址获取，MS-CLAP 与 LAION-CLAP 的地址经检查链接可达，但这只证明第三方链接可达，不证明本文作者已开源评测代码。附录主要为 31 篇参考文献与数据集背景，未提供证明、超参表或失效音频示例，复现时需自行对齐 2023 年版与 0.2.1 版权重及法语提示词标点。

工程选型上，若目标是以自然语言粗排乐音高低，LAION-CLAP 的双耳之上之下轴可作零样本基线，但需固定措辞并预留改写鲁棒性测试。若目标是判断声源日常高度，MS-CLAP 的同一轴准确率略高于机遇，但倒水等类方差大，不可直接上线。两者均不可解释为理解重力与人体姿态，评估音频语言模型时应像本文一样同时用多套音频语料对照字面与比喻，避免单语料高分掩盖对齐错位，未来可探索音频中心知识图谱等显式常识注入。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：TinySOL 为孤立乐音，环境声每段 5 秒，输入为对数梅尔频谱，原文未披露采样率、帧长步长、码率、前瞻延迟与实时因子
- **训练与评测数据**：TinySOL 含 2,913 个孤立音符，覆盖 14 种乐器，音高从 E1 至 C8，力度从极弱至极强，环境声子集含飞机等 8 类，按图中像素计 320 个，每超类 160 个，MS-CLAP 在 128,000 个音频文本对上训练，LAION-CLAP 在 634,000 个加 1,900,000 个转写样本上训练
- **算力与训练耗时**：原文未披露训练与推理硬件型号数量、训练步数与耗时，本研究无模型训练阶段，仅为冻结权重的离线推理
- **核心超参数与配置**：原文未披露优化器、学习率与批大小，MS-CLAP 音频编码器为 14 层卷积网络，文本编码器为 110,000,000 参数双向变换器，LAION-CLAP 音频编码器为分层词符语义变换器，文本编码器为 RoBERTa，版本分别为 2023 年版与 0.2.1 版
- **推理速度与部署开销**：原文未披露参数量、延迟、吞吐、显存与实时因子，推理为离线整段编码，无流式分块或前瞻窗口说明
- **开源产物与协议状态**：原文未披露本研究评测脚本是否公开与系统是否可直接运行，所用两款模型权重可经第三方仓库地址获取，经检查链接可达，附录未提供运行说明
- **附录与补充材料要点**：附录含 31 篇参考文献与数据集背景介绍，提示词变体清单在正文给出，无证明、补充消融与许可限制说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.2/10** | 创新 6.6/10 | 技术严谨 7.1/10 | 实验充分 6.4/10 | 清晰度 5.4/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 3.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24025070`
- 会议来源：[官方记录](https://zenodo.org/records/24025070) · [官方 PDF](https://zenodo.org/api/records/24025070/files/Paper_218.pdf/content)
- DOI：`10.5281/zenodo.24025070`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：固定双编码器权重，仅以文本上下嵌入差向量构建仿射投影轴，公式明确且全程零样本无微调。

- 核心优势：以2913孤立乐音最优线性上限0.998/0.995锚定音频侧能力，同一主提示呈现MS-CLAP 0.124与LAION-CLAP 0.673的相反分离。

- 核心优势：设置my head/me/listener变体及左右前后对照与法语提示，系统检验措辞敏感性与多义保留情况。

- 主要短板：环境声总量图注320个每超类160个与正文N=160每类80个矛盾，准确率72%与70.6%并存未解释。

- 主要短板：支持向量机称完全线性可分却无核函数与数据划分数字，最近邻近乎完全正确无总体数字且无不确定性报告。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
