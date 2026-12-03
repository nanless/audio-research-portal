---
title: "MedInstructBench: Vision-Audio-Language Benchmark Towards Procedural Step Segmentation and Captioning in Medical Instructional Videos"
date: 2026-12-03
draft: false
tags: [音视频理解, 可验证奖励强化学习, 基准测试, 数据集]
categories: [论文速递]
description: "针对医疗教学视频中指令分散在画面、旁白与屏上文字且粒度含糊的问题，论文提出显式多模态步骤协议与三维评估，构建 1,974 个片段的测试集与 10,441 个片段的训练集，并以有监督微调加分组相对策略优化训练 Qwen2.5-Omni，在时间定位上取得最优但仍系统性欠切分且训练测试粒度存在分布差异。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.03656"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "医疗教学视频的多模态步骤切分与描述基准"
paper_digest_original_title: "MedInstructBench: Vision-Audio-Language Benchmark Towards Procedural Step Segmentation and Captioning in Medical Instructional Videos"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.03656v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.03656v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.03656v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对医疗教学视频中指令分散在画面、旁白与屏上文字且粒度含糊的问题，论文提出显式多模态步骤协议与三维评估，构建 1,974 个片段的测试集与 10,441 个片段的训练集，并以有监督微调加分组相对策略优化训练 Qwen2.5-Omni，在时间定位上取得最优但仍系统性欠切分且训练测试粒度存在分布差异。"
paper_digest_reader_sections: [{"heading":"医疗教学视频为何需要显式多模态步骤定义","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"原子指令与首次出现即起点如何消除粒度含糊","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分层融合与双重评审如何从 2,903 个片段得到基准","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"有监督微调加策略优化如何对齐时间语义与数量","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"微调模型在时间定位上为何领先而字幕指标被反超","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时间匹配与粒度加权如何改变方法排序","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证范围与复现核对要点","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Doshisha University"],"name":"Zihao Chen"},{"affiliations":["German Research Center for Artificial Intelligence (DFKI)"],"name":"Frédéric Li"},{"affiliations":["Endo Health GmbH"],"name":"Falco Lentzsch"},{"affiliations":["Doshisha University"],"name":"Miho Ohsaki"},{"affiliations":["University of Luebeck","German Research Center for Artificial Intelligence (DFKI)"],"name":"Marcin Grzegorzek"},{"affiliations":["Doshisha University"],"name":"Kimiaki Shirahama"}]
paper_digest_abstract_sha256: "52c4c8f56b0384dab0a93bd2e5be8ea10aa40a0cac4726637e85e8ba6730f922"
paper_digest_sidecars: {"citation.bib":{"sha256":"1054cfc759d0ae8afd89967e16bbc581e95488d6d84a257c521f4cbaf51d3c75","url":"/audio-research-portal/client/papers/2026-12-03/2612-03656/citation.bib"},"citation.json":{"sha256":"241ba84ae6cf4d24a91e647f4a254ef88c0ab0efb6a5b4c80ac8cb33d97c5c5d","url":"/audio-research-portal/client/papers/2026-12-03/2612-03656/citation.json"},"citation.ris":{"sha256":"f89cc26cb189007ba9798fbdeb2a6ccc801488fb321269df4f607eef522d37ef","url":"/audio-research-portal/client/papers/2026-12-03/2612-03656/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7f83eac96f5aeded062eaf179c483af84e5a3dd10fe21efc45185216216988fd","url":"/audio-research-portal/client/papers/2026-12-03/2612-03656/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "37e77583cb58ff48dda41d71a42ca3c39707e3668f72fc9905df9b2c1ea9184b"
paper_digest_api_reader_plan_sha256: "ef35b42ab95b30d477e0623b2b68923d709d71e160042deb2d08773282849918"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7e28508b205ae9ad1ae5086280c4c5935f597ef0af99ecdc7e1f88cfbbc07fab"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "fcf766317eae8337066d91a3f731e161a0cd2b5501737c53f543625e7884d345"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1c8364fd76ea1cad4bfba5718680be7c778660845c6df1b872e2a256acfdfd0d"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "de44a085ced30230668b139c5b0a6b8c9c4e446d60b7fe936112f120f863806b"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 医疗教学视频的多模态步骤切分与描述基准

> 英文题目：*[MedInstructBench: Vision-Audio-Language Benchmark Towards Procedural Step Segmentation and Captioning in Medical Instructional Videos](https://arxiv.org/abs/2612.03656v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 7.9/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 8.6/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Zihao Chen：Doshisha University
- Frédéric Li：German Research Center for Artificial Intelligence (DFKI)
- Falco Lentzsch：Endo Health GmbH
- Miho Ohsaki：Doshisha University
- Marcin Grzegorzek：University of Luebeck；German Research Center for Artificial Intelligence (DFKI)
- Kimiaki Shirahama：Doshisha University

## 📌 核心摘要

**问题与瓶颈：** 面向健康问答的医疗教学视频以问题 q 与应答片段 v 的视觉流加音频流为输入，要求输出铺满片段的连续步骤序列，每步含起止时间戳与一句祈使句字幕。现有医疗视频基准多做答案定位或纯视觉字幕，沿用各来源数据集的任务词表界定事件，缺乏显式粒度约定。常用稠密字幕评测假设单一参考粒度，把语义等价但切分更粗的结果与错误切分同等惩罚，而仅在匹配步上计算的字幕相似度会被过切分抬高。叙述者常先口播再演示，78.7% 边界起于语音，19.2% 起于执行动作，2.1% 起于屏上文字，32% 片段混合至少两种起始模态，单看画面无法确定起点。

**核心思路与方法架构：** 核心直觉是以显式全模态步骤协议固定何为一步，再以同维奖励把时序、粒度与字幕质量联合优化。协议把一步定义为可用单句祈使句表述的单指令，要求原子性、动作、语音与屏上文字均可成步，起点取最早出现模态，步骤铺满无缝隙，非指令性解说归入所指步骤。以片段为例，0.2 fps 采样帧与音频编码特征进入 Qwen2.5-Omni 语言模型，模型直接生成片段相对时间的 JSON 步骤表，解析后平移回全视频时间轴。监督微调在语言模型全层与音频编码器加低秩适配，视觉塔与音频投影器冻结，强化阶段以组相对策略优化直接优化时序、语义与粒度加权奖励，直击口播先行与演示滞后的跨模态错位。

**关键实验与核心代价：** 在 MedInstructBench 同一 1,974 片段测试集、同一匈牙利匹配平均评测下，SFT 加 GRPO 训练的 Qwen2.5-Omni-7B 模型 ROUGE-L 为 0.422，低于文本级联基线 Cascade ASR + Qwen3-32B 的 0.4786，BLEU-4 为 0.129，低于该基线的 0.1859，BERTScore F1 为 0.925，略低于该基线的 0.9264，呈现时序占优而字幕 n-gram 偏弱的格局。同一评测下该 7B 模型 IoU 为 0.562，高于上述级联基线的 0.3476，平均步数差 Δ 为 -1.38 呈欠切分，绝对差 Δa 为 1.71。单步铺满可达到完美 mIoU，无信息通用字幕仍得 BERTScore 0.886 与 ROUGE-L 0.175，说明字幕分须相对下界解读。训练代价为 7B 音视频模型监督微调 14.8 h、GRPO 71.7 h，均在 3× NVIDIA H100 PCIe 上完成，采样率为 0.2 fps。

**适用边界与深读导览：** 结论在测试集比训练集切分更细时成立，平均每片段 4.83 步对 3.81 步，步均长 12.9 s 对 17.3 s，模型仍系统性欠切分。主题集中于运动与康复占 56%，急救、检查与按摩占比较小，仅验证于 Qwen2.5-Omni 3B 与 7B，纯视觉或无声操作未覆盖。欲复核边界 Jaccard 配对与合并交并比动态规划可查附录 D 算法，融合提示词与裁判规则可查附录 B 与代码，粒度加权字幕对照可查附录 D.4。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Frederic-Li-Hanchen/medinstructbench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 医疗教学视频为何需要显式多模态步骤定义

在线健康视频已成为患者与照护者学习操作的重要来源，提问常为如何完成某项护理、康复或急救动作。有用回答不只是给出大致区间，而是按时间先后列出完整步骤序列，每一步带有精确起止时间与一句祈使句说明。旁白可能先于演示出现，也可能仅以口头或屏上文字给出指示，动作本身往往细微，如手部移动或器械操作，漏掉或合并一步都可能影响安全执行。

#### 输入输出与连续约束

任务输入为健康问题与回答该问题的视频片段，包含画面与声音两路信号，输出为有序步骤表。每一步记录区间与一句祈使句字幕，步骤之间首尾相接、既无间隙也不重叠，覆盖整个片段。时间戳采用相对完整视频的分秒表示，最终以 JSON 列表返回，模型还需自行决定切分粒度。符号中 a 与 b 分别为起止，t 上标 s 与 e 为片段起止，n 为步数，下标 v 区分不同片段。

\[a_{v}^{(1)}=t_{v}^{s},\qquad b_{v}^{(k)}=a_{v}^{(k+1)}\;\;(1\leqslant k<n_{v}),\qquad b_{v}^{(n_{v})}=t_{v}^{e}.\]

该式计算目标是强制步骤铺满片段。符号含义如上，链条形式要求后一步起点等于前一步终点。直觉是过程没有背景段可丢弃，介绍、解释与提示都必须归入其所指的步骤。极端取值上若允许间隙，模型可故意留白以避开难标边界，若允许重叠则同一时刻可归属多步，评估将无法区分漏检与重复。下游上该约束让预测完全由内部边界与字幕决定，解码只需输出 n 减 1 个边界与 n 句字幕，训练与解析均围绕边界误差展开。

#### 任务示意与既有瓶颈

下图以指压止吐为例直观呈现输入输出与协议要点。上方并排显示视觉帧与音频波形，中部彩色条带为四步切分，下方三块分别说明任务格式、5 条协议与数据规模，可对照阅读后文的形式化定义。

![原论文 Figure 1：MedInstructBench. We introduce a vision-audio-language benchmark for dense procedural captioning…](/audio-research-portal/images/papers/2612.03656/figure-13-9d6dd4a4b1da53d4.png)

*论文图 13：任务与协议示意：问题加回答片段输入，连续步骤加祈使句输出，以及首次出现即起点规则（原论文 Figure 1）。*

图上部问题为如何指压止吐，片段 0:13 至 1:19 共 66 s，蓝色、紫色、橙色与绿色 4 段分别对应手掌向上、三指定位、拇指放置与环形按压。第三步在 0:31 先被说出、0:34 才做出，标注起点取 0:31，灰色介绍与提示警告被归入相邻指令步。底部统计显示 1,974 个片段、737 个视频、9,542 步与 34.1 h 视频，步骤数直方图峰值在 2 至 4 步，平均每片段 4.83 步、每步 12.9 s。既有烹饪与手术数据集多只看画面、只给单区间或沿用标签词表，无法处理先说后做与纯语音步骤，这是单模态路线在该任务上的结构性短板。

### 原子指令与首次出现即起点如何消除粒度含糊

协议把一步定义为一条指令，即可写成一句祈使句的单个子目标，并用 5 条规则固定边界。原子性要求每个需独立成句的动作单独成步，换边或换物即新步，不间断重复则为一步。任一模态均可成步，表演、口述或屏上文字具有同等效力。起点取其在任一模态首次出现的最早时刻，终于下一步起点。非步骤的解释、原因、提示、警告与寒暄不单独成步，归入其所指或相邻步骤。

#### 多模态起点与连续铺排

该定义使任务本质上需要同时听看。测试集中 78.7 % 的边界始于语音，19.2 % 始于动作，2.1 % 始于屏上文字，628 个片段混合至少两种起点模态。语音覆盖测试片段时长中位数达 88 %，仅 5 个片段完全无语音。若只看画面，先说后做的边界会被系统性推迟，若只听音频，纯演示的细微手部变化又易被合并。连续性进一步要求首步始于片段起点、末步终于片段终点，任何空隙都会被计为错误，重复中断后再次出现则另起一步。

#### 人工锚定流程导读

下图展示从 2,903 个片段到最终 1,974 个片段的五阶段流程。左侧为人工标注与 3 路自动信号，中部为分层融合与两轮评审，右侧为人工核验，可重点看各阶段保留数量与箭头指向。

[![原论文 Figure 2：Human-anchored benchmark construction pipeline.](https://arxiv.org/html/2612.03656v1/fig2_generation_pipeline.png)](https://arxiv.org/html/2612.03656v1/fig2_generation_pipeline.png)

*论文图 1：人工锚定构建流程：人工标注打底，自动信号补漏，大模型融合与评审加人工核验（原论文 Figure 2）。*

流程图左侧 3 名标注者共标注 2,011 个三标注片段，左下转录推理、视觉变化与预测误差 3 路信号平均每片段给出 12.68 个候选，其中转录每片段 3.97 个、视觉变化 7.49 个、预测误差 8.16 个。中部融合器按 A 至 D 分层接收不同数量候选，评审后图显示接受 800 个、修订 1,205 个、拒绝 555 个，论文正文的 1,753 个与 7 个与图不一致。右侧人工核验保留全部 800 个接受片段与 970 个小问题修订片段，仅保留 204 个大问题修订片段，最终形成 1,974 个片段与 9,542 步。该流程两端均为人工锚定，76 % 片段基于 3 人标注，59 % 片段即 1,174 个经人工修改，为后文评估可信度提供前提。

### 分层融合与双重评审如何从 2,903 个片段得到基准

人工标注提供精确但可能漏步的锚点。三标注片段仅 14 % 在 transition 数量上完全一致，2 人标注的对应边界平均相差 4.5 s，因此对 A 类片段采用高斯混合真值发现方法合并共识，按标注者可靠性加权并随标注进程平滑漂移。对 B 与 C 类片段直接传入各标注者边界，对 D 类无人工片段则传入全部自动候选。自动候选按 2 s 窗口合并，平均每片段 3.97 个转录候选、7.49 个视觉变化候选与 8.16 个预测误差候选，仅 9 % 同时被 3 路支持。

#### 候选筛选与融合写字幕

Qwen3-Omni 以 2 fps 观看并保留 33.9 % 候选，单信号支持者保留率 32 % 至 36 %，三信号支持者保留率 40 %。融合器 Claude Opus 5.5 在 1 fps 帧与词级转录条件下，不知候选来源，仅按协议保留、移动至多 2 s、拒绝或新增边界，并为每步写一句祈使句字幕。共接收 19,363 个候选即平均每片段 6.67 个，保留 43 %，其中人类与自动共同支持者保留率最高达 64 % 至 67 %，纯自动者仅 29 %，新增边界占最终边界 23 %，三分之二源于口头指令。

#### 评审规则与数据形态

评审器 Gemini 3.1 Pro 按完整性、有效性、边界时机、字幕准确性与字幕形式 5 条细则打分，接受 493 个、修订 2,130 个、拒绝 66 个，严重问题经重融后重新评审。2 名独立标注者再对修订片段逐条确认或改写，50 个抽查接受片段全部保留，1,450 个重定时步骤由模型重写字幕并经字幕评审。最终测试集平均每片段 4.83 步、步长 12.9 s、字幕 13.2 词，问题平均 10.9 词，主题以运动康复 55.5 % 为主，其次为急救 11.0 % 与检查自测 7.1 %，颈肩膝背为高频身体部位。

### 有监督微调加策略优化如何对齐时间语义与数量

训练对象为 Qwen2.5-Omni 的 3B 与 7B 规模。训练集 MedInstruct10K 由 HealthVidQA 经健康操作筛选、Gemini 3.1 Pro 生成与 GPT-4o 评审两轮得到，从 73,223 对过滤至 10,441 对，平均每片段 3.81 步、步长 17.3 s，粗于测试集。训练提示与测试协议一致，要求输出 JSON 步骤表，片段起止相对片段起点，首步始于 00:00，推理时再映射回完整视频时间。采样帧率为 0.2 fps，以保证最长片段仍在 32,768 个词元上下文内，音频缺失或过短的 9 个片段在音频输入下跳过。

#### 两阶段参数冻结与奖励设计

有监督阶段最小化补全词元的下一词元交叉熵，语言模型全层加 LoRA，音频编码器加低学习率 LoRA，视觉编码器与音频投影冻结。策略优化阶段从微调模型出发再训语言模型 LoRA，视觉与音频编码器冻结，组大小为 8，温度为 1.0，最大补全长度为 2,048 个词元。奖励为三项加权，分别度量时间、语义与数量一致性，不可解析样本奖励为零。下式为策略优化目标，其中 A 为组内相对优势，KL 项锚定参考策略。

\[\mathcal{J}_{GRPO}=\mathbb{E}\Big[\frac{1}{K}\sum_{k=1}^{K}\frac{\pi_{\theta}(o_{k}|q)}{\pi_{\theta,old}(o_{k}|q)}A_{k}-\beta KL\left(\pi_{\theta},\pi_{ref}\right)\Big]\]

该目标计算组内相对优势以降低方差。符号中 pi 为当前策略，pi 旧为采样策略，pi 参考为微调后模型，beta 为 KL 系数。直觉是以组均值为基线突出相对好的补全，同时用散度防止偏离参考过远。极端上若 beta 过大则几乎不更新，若组内奖励全同则优势为零、梯度消失。下游上优势驱动语言模型 LoRA 参数更新，直接改变边界时间与字幕措辞的生成概率。

#### 训练总览与加权奖励导读

下图下半部分展示训练与评估对应关系。上方示例中预测将两个系带步骤合并为一步，虽粗但有效，提示评估需容忍粒度差异。下方中部 3 路奖励分别对应时间校正交并比、字幕 ROUGE-L 与步数一致性，可对照理解权重选择。

[![原论文 Figure 3：Overview of the proposed training framework and benchmark evaluation.](https://arxiv.org/html/2612.03656v1/fig3_benchmark_evaluation.png)](https://arxiv.org/html/2612.03656v1/fig3_benchmark_evaluation.png)

*论文图 2：训练与评估总览：训练集生成、有监督微调加策略优化、以及三维指标评估（原论文 Figure 3）。*

图中部 r 时间、r 语义与 r 数量 3 路并行计算后加权求和，K 个候选补全经组相对优势更新策略，参考策略取自同模态有监督模型。下式为最终奖励，权重取 0.7、0.2 与 0.1，时间项经边界误差指数衰减，语义项为匹配对的 ROUGE-L 均值，数量项为步数相对误差的指数衰减。

\[r=\alpha_{temp}\cdot r_{temp}+\alpha_{sem}\cdot r_{sem}+\alpha_{step}\cdot r_{step}\]

该式目标是兼顾定位、措辞与粒度。符号中 alpha 为 3 项权重，r 下标分别为时间、语义与数量。直觉是时间权重最高以优先拉准边界，语义与数量起辅助作用。极端上若只保留时间项，模型可能以牺牲措辞换取边界，若数量权重过大则会向训练集的粗粒度靠拢。下游上该标量奖励经组内归一化形成优势，直接决定每次策略梯度的方向与步长。

### 微调模型在时间定位上为何领先而字幕指标被反超

评估在 1,974 个片段上进行，输入模态分为转录文本、纯视频与音频加视频。时间维度用匹配后交并比、粒度容忍的合并交并比与容差为 1 s 及 3 s 的边界杰卡德衡量，粒度用预测减真实的均值与绝对均值衡量，字幕用 BLEU-4、ROUGE-L 与 BERTScore 在匹配对上先平均再全局平均衡量。解析失败或空输出的样本时间与字幕指标置零，步数置零。所有基线在相同片段与相同框架下零样本评估，部分基线经 100 个片段选出最优指令变体，该选择本身有利于基线。

#### 主表显示时间增益与字幕反转

下表精简自原文完整 Table 1，保留转录级联、音频视频基线与本工作 7B 微调模型，列出交并比、3 s 边界杰卡德、步数偏差、ROUGE-L 与 BERTScore。比较中交并比与字幕越高越好，步数偏差越接近零越好，粒度绝对偏差越小表示数量越接近真实。

| Method | Input | Temporal IoU ↑ | Temporal J3 ↑ | Granularity Δ →0 | Captioning ROUGE-L ↑ | Captioning BERTScore ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Cascade ASR + Qwen3-32B | T | 0.3476 | 0.4662 | +4.0800 | 0.4786 | 0.9264 |
| ChronusOmni (7B) [7] | A+V | 0.2807 | 0.5109 | −0.3506 | 0.1610 | 0.8643 |
| MedGRPO (7B) [34] | V | 0.2648 | 0.4264 | −3.0871 | 0.1946 | 0.8804 |
| Qwen2.5-Omni-7B SFT (Ours) | A+V | 0.5157 | 0.6090 | −1.3627 | 0.3973 | 0.9220 |
| Qwen2.5-Omni-7B SFT + GRPO (Ours) | A+V | 0.5624 | 0.6498 | −1.3759 | 0.4216 | 0.9253 |

表中 7B 微调加策略优化模型交并比达 0.5624，3 s 边界杰卡德达 0.6498，均为展示列最高。级联 Qwen3-32B 交并比为 0.3476，ROUGE-L 为 0.4786，字幕未加权时领先，但其步数偏差为正 4.0800，绝对偏差 4.4215，82 % 片段过切分。ChronusOmni 边界杰卡德达 0.5109 但 ROUGE-L 仅 0.1610，MedGRPO 合并交并比达 0.7994 但交并比仅 0.2648 且欠切分。有监督已大幅超越零样本，策略优化在 7B 上再提升交并比约 0.047，3B 上提升约 0.085，时间与字幕同步改善。

#### 平凡基线揭示指标可被操纵

下表精简自原文完整 Table 10，比较单步、均匀四步与步数先知的均匀切分，字幕统一用无信息通用句。该对照用于检验各指标是否会被退化解操纵，通用句可给出字幕指标相对零点的下界估计。

| Prediction | Temporal grounding IoU ↑ | Temporal grounding mIoU ↑ | Granularity Δ →0 | Captioning ROUGE-L ↑ | Captioning BERTScore ↑ |
| --- | --- | --- | --- | --- | --- |
| Single step | 0.203 | 1.000 | −3.83 | 0.175 | 0.886 |
| Uniform, k=4 | 0.271 | 0.674 | −0.83 | 0.156 | 0.877 |
| SFT+GRPO 7B (Ours) | 0.562 | 0.802 | −1.38 | 0.422 | 0.925 |

单步的合并交并比达 1.000，因合并全部真实步必还原全片，但其交并比仅 0.203，边界杰卡德 0.415。步数先知的均匀切分 Temporal grounding IoU 达 0.271，Granularity Δ 趋近 0 但边界精度仍低。通用句的 BERTScore 高达 0.886，超过多个基线，ROUGE-L 达 0.175，说明字幕指标相对零点存在较高下界，必须相对该下界解读。微调 7B 在除被操纵项外的其余列领先，但在 Granularity Δ 趋近 0 列 Uniform k=4 为 -0.83 并非本方法最优，表明三维同时达标才能排除退化解。

#### 定性示例中的改进与残留误差

下图展示 7B 在 3 组片段上的预测色带，虚线为真实边界，颜色按最大重叠真实步着色。上方上胸廓扩张呼吸示例中策略优化恢复三步，中部短步被合并但边界更准，下方第二轮弓步被合并。可重点看基线漏开头与留空隙的形态。

[![原论文 Figure 11：Qualitative examples on MedInstructBench (Qwen2.5-Omni-7B, A+V).](https://arxiv.org/html/2612.03656v1/qualitative_examples.svg)](https://arxiv.org/html/2612.03656v1/qualitative_examples.svg)

*论文图 10：7B 模型三组定性示例：策略优化改进边界，短步合并为主要失效模式（原论文 Figure 11）。*

图示 3 组中基线均漏掉片段开头且步骤间留有空隙并过切分。有监督合并最后两步，策略优化在第一组恢复三步且交并比达 1.00，第二组交并比约 0.59，第三组约 0.39。主导失效为欠切分，微调模型在 58 % 片段中预测步数少于真实，仅 13 % 多于真实，2 s 至 3 s 的极短步最易被相邻步吸收，重复被打断后的第二轮动作也易被合并。

该式为字幕匹配交并比。分子为预测与真实区间交集长度，分母为并集长度，先在匈牙利匹配对上平均再跨片段平均，匹配依据为字幕 BERTScore 相似度。

\[IoU=\frac{1}{N}\sum_{v=1}^{N}\frac{1}{|\mathcal{M}_{v}|}\sum_{(i,j)\in\mathcal{M}_{v}}\frac{\big|[a_{v}^{(i)},b_{v}^{(i)}]\cap[\bar{a}_{v}^{(j)},\bar{b}_{v}^{(j)}]\big|}{\big|[a_{v}^{(i)},b_{v}^{(i)}]\cup[\bar{a}_{v}^{(j)},\bar{b}_{v}^{(j)}]\big|}\]

直觉是同时要求找对动作与找准时间，字幕不相似则时间再准也不计分。极端上若字幕风格与真实差异大，即使边界完美也会因错配而低分，若过切分则增加命中相似字幕的机会而虚高。下游上该值不直接参与梯度，仅用于排序方法，训练中对应的可微替代为时间校正交并比奖励。

### 时间匹配与粒度加权如何改变方法排序

交并比依赖字幕匹配，可能惩罚措辞风格不同的模型。为分离切分与措辞，原文另算时间匹配交并比，即按时间交并比做匈牙利匹配后的最佳可达交并比。粒度加权字幕指标则乘以细粒度与粗粒度步数之比，使未匹配步按零分计入，遏制过切分红利。两者与边界杰卡德互补，分别隔离时间切分质量与数量一致性，加权后排序更能反映数量与措辞的联合质量。

#### 时间匹配显示切分与措辞分离

下表精简自原文完整 Table 11，保留级联、纯视频与音频视频代表方法，列出字幕匹配与时间匹配两种交并比。括号内为原表排名，方向均为越高越好，时间匹配可视为给定切分下不计措辞差异的最佳可达交并比。

| Method | IoU ↑ | IoUt ↑ |
| --- | --- | --- |
| Cascade Qwen3-32B | 0.348 (3) | 0.500 (5) |
| ChronusOmni | 0.281 (6) | 0.559 (3) |
| SFT 7B (Ours) | 0.516 (2) | 0.668 (2) |
| SFT+GRPO 7B (Ours) | 0.562 (1) | 0.704 (1) |

微调 7B 在两种交并比均为第一，分别为 0.562 与 0.704。ChronusOmni 从字幕匹配第六升至时间匹配第三，时间匹配达 0.559，说明其切分优于措辞，ROUGE-L 仅 0.1610 拖累原指标。TimeChat-Captioner 从第五跌至第八，时间匹配仅 0.468，过切分使即使最优时间匹配也重叠有限。两类交并比在 7 个基线上的排序相关仅 0.21，证实单一交并比不足以评估稠密字幕，切分与措辞需分别考察。

#### 粒度加权后字幕排序反转

下表精简自原文完整 Table 12，列出未加权 ROUGE-L、加权 ROUGE-L 与加权 BERTScore。w 上横线为平均粒度比，越高表示步数越接近真实，加权后未匹配步按零分计入以抑制过切分红利。

| Method | Input | ROUGE-L ↑ | ROUGE-L(w) ↑ | BERTScore(w) ↑ |
| --- | --- | --- | --- | --- |
| Cascade Qwen3-32B | T | 0.479 (1) | 0.280 (3) | 0.529 (6) |
| ChronusOmni | A+V | 0.161 (9) | 0.111 (7) | 0.597 (3) |
| SFT 7B (Ours) | A+V | 0.397 (4) | 0.285 (2) | 0.662 (2) |
| SFT+GRPO 7B (Ours) | A+V | 0.422 (3) | 0.306 (1) | 0.675 (1) |

未加权时级联 Qwen3-32B 的 ROUGE-L 为 0.479 居第一，微调 7B 为 0.422 居第三。加权后微调 7B 以 0.306 居第一，级联跌至 0.280 居第三，加权 BERTScore 微调 7B 以 0.675 居第一。微调模型平均粒度比达 0.730，为展示方法最高，级联仅 0.567。奖励消融显示仅时间奖励即带来交并比 0.042 与边界杰卡德 0.054 增益，语义奖励主要提升字幕，去除数量奖励反而轻微缓解欠切分，Δ 从负 1.38 变为负 1.32，代价是合并交并比与 ROUGE-L 小幅下降。

该式为容差边界杰卡德。分子为双向顺序配对成功的边界数，分母为两表边界总数减去配对数，容差 tau 取 1 s 与 3 s。

\[J_{\tau}=\frac{1}{N}\sum_{v=1}^{N}\frac{|X_{\tau}^{(v)}|}{(n_{v}+1)+(m_{v}+1)-|X_{\tau}^{(v)}|}\]

直觉是直接考核边界时刻误差而非区间重叠，对短步更敏感。极端上若预测为单步，内部边界缺失将显著拉低分母，无法像合并交并比那样得满分，若容差过大则不同步骤边界被错误配对。下游上该值同样只用于评估，但其配对逻辑揭示了欠切分与过切分的代价，是识别 MedGRPO 与 TRACE 单步率达 39 % 与 43 % 的关键。

### 结论成立的前提、未验证范围与复现核对要点

在 1,974 个片段的三维评估下，微调模型的结论成立需要同时满足三项前提。其一，时间最优指交并比与边界杰卡德同时最优，而非合并交并比最优，单步退化解在合并交并比上仍为 1.000。其二，字幕最优需经粒度加权后才成立，未加权时转录级联因过切分而虚高。其三，训练与测试粒度存在分布差异，测试平均 4.83 步，训练平均 3.81 步，片段时长相近为 62 s 对 66 s，微调模型因此系统性欠切分，58% 片段步数少于真实，该偏差在解释 Δ 为负时必须考虑。

平凡基线进一步说明单指标不可靠，单步覆盖全片仍可得到合并交并比满分，均匀切分在粒度上占优但边界精度偏低，没有退化解能在时间、粒度与字幕三维同时占优。粒度加权把未匹配步数计为零分后，微调后 7B 模型在加权 ROUGE-L 与 BERTScore 上居首，转录级联的优势随之回落，这与过切分虚高字幕分的解释一致。

#### 假设边界与部署外推限制

质量过滤倾向剔除过短与过长片段，可能使基准偏向中等长度。800 个评审接受片段仅抽查 50 个，60 个 D 类片段无人工锚点，多数字幕由大模型撰写再经核验，仍残留措辞偏好风险。模态消融显示音频单模态与音频视频相当甚至略优，纯视频明显落后，语音覆盖 88% 时长是重要背景，若部署于无语音或强噪声操作视频，结论不可直接外推。步骤起始多为先被说出再被演示，口播起始占 78.7%，动作起始占 19.2%，屏上文字起始占 2.1%，32% 片段混合多种起始模态，这解释了纯视频模型难以定位边界的原因。训练仅在 Qwen2.5-Omni 家族验证，换家族的泛化性原文未验证。

#### 可运行性核对与选型建议

复现需区分数据、流程与许可三件事。论文附录说明了训练、推理与评估流程，标注与训练语料对应附录中的获取说明，视频本身不分发，需按编号自行获取 YouTube 源。权重许可沿用基座许可，7B 为 Apache 2.0，3B 为研究许可，运行仍需自备视频与转录工具。本文核验仅确认论文提及仓库链接，不据此断言资源当前可达。

训练分工上，监督微调先学习输出格式与任务知识，策略优化再以时间、语义与粒度三项奖励联合校准，权重分别为 0.7、0.2 与 0.1。若任务以时间定位为首要目标，优先选择微调加策略优化的 7B 音频视频模型并保留 0.2 fps 推理。若以字幕措辞为首要目标且能容忍过切分，转录级联仍具竞争力，但须辅以粒度比与边界杰卡德联合判断，避免被单一 ROUGE-L 误导。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练与推理主要采用 0.2 fps 取帧，基线中 ChronusOmni 与 TimeChat-Captioner 使用 16 kHz 音频，TRACE 等仅用视频，测试片段平均 62.1 s，训练片段平均 65.9 s，最长 531 s，原文未披露统一采样率与码率
- **训练与评测数据**：测试集 MedInstructBench 含 1,974 个问题片段对，来自 737 个视频，共 9,542 步，平均每片段 4.83 步，训练集 MedInstruct10K 含 10,441 个问题片段对，来自 3,548 个视频，共 39,796 步，平均每片段 3.81 步，训练视频已剔除与测试重叠的 MedVidQA 视频
- **算力与训练耗时**：7B 模型有监督微调与策略优化均使用 3 张 NVIDIA H100 PCIe 80 GB，3B 模型使用单张 RTX PRO 6000 Blackwell Max-Q 96 GB，推理采用贪心解码与 JSON 解析
- **核心超参数与配置**：有监督微调对语言模型与音频编码器加 LoRA，语言模型秩 64，学习率 1e-4，音频编码器学习率 1e-5，3 轮，批量 15，策略优化组大小 8，温度 1.0，KL 系数 0.04，奖励权重 0.7 0.2 0.1，时间衰减 2.0，数量衰减 1.0，学习率 1e-5，1 轮
- **推理速度与部署开销**：原文未披露 RTF 与显存峰值，披露推理取帧 0.2 fps，最大输入 32,768 个词元，最大生成 2,048 个词元，1 fps 推理仅 1,550 个片段可放入上下文，82 个片段无法处理
- **开源产物与协议状态**：作者资源当前可用，代码与测试标注及训练语料已在 GitHub 公开，代码为 Apache 2.0，标注为 CC BY-NC 4.0，视频本身不分发仅给 YouTube 编号，7B 模型沿用 Apache 2.0，3B 模型沿用研究许可
- **附录与补充材料要点**：附录给出测试集分层融合细节与三路自动信号统计，评审与人工核验流程，训练集两轮生成与评审数量，合并交并比与边界杰卡德的动态规划伪代码，平凡基线、时间匹配交并比与粒度加权字幕指标的补充分析，以及模态、奖励、训练时长与推理帧率消融

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.03656v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：显式全模态步骤协议固定单指令粒度与最早模态起点，并以高斯混合真值发现融合三人标注，人锚定两端验证扎实。

- 核心优势：同一1974片段划分下保留零样本、文本级联、纯视觉与音视频基线及SFT对SFT+GRPO直接消融，并以单步铺满与通用字幕界定指标博弈下界。

- 主要短板：60个测试片段无人工锚点且参考字幕多由大模型撰写后核验，训练与测试粒度口径不同导致模型系统性欠切分。

- 主要短板：主题56%集中于运动康复且仅验证Qwen2.5-Omni 3B与7B，纯视觉或无声操作未覆盖，跨场景复用受限。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
