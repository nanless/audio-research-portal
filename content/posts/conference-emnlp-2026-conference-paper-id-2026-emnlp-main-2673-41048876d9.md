---
title: "SPHERE: Automatic Music Upmixing via Audio Language Model Post-Training with Spatial Heuristics Rewards"
date: 2026-11-30
draft: false
description: "针对多分轨双耳上混参数预测不稳定问题，论文以 SPHERE 六项空间启发奖励先过滤教师输出做监督微调再做 GRPO 强化学习，在 618 个测试点上以 4.981 分反超教师并获 440 次中 338 次共 76.8% 的人工偏好，代价是依赖专有头相关传输函数、至多 29 条分轨的上下文上限与 23.5% 超限数据的剔除。"
tags: ["LoRA", "主观评测", "可验证奖励强化学习", "空间音频生成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "空间启发奖励如何让语言模型学会双耳上混"
paper_digest_original_title: "SPHERE: Automatic Music Upmixing via Audio Language Model Post-Training with Spatial Heuristics Rewards"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2673"
paper_digest_workbench_source_sha256: "eae9116d565ce9720bc00defe3e83dd51047a13cf42c34f085618f0d962f24ec"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2673/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2673.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "空间音频生成"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多分轨双耳上混参数预测不稳定问题，论文以 SPHERE 六项空间启发奖励先过滤教师输出做监督微调再做 GRPO 强化学习，在 618 个测试点上以 4.981 分反超教师并获 440 次中 338 次共 76.8% 的人工偏好，代价是依赖专有头相关传输函数、至多 29 条分轨的上下文上限与 23.5% 超限数据的剔除。"
paper_digest_reader_sections: [{"heading":"双耳上混为何既要懂乐器分工又要守混音惯例","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从单声道分轨到双耳成品的推理链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"SPHERE 六项子奖励如何把混音惯例变成可验证分数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"教师生成阈值过滤与两阶段优化如何衔接","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"奖励分数与人工偏好是否一致且超越教师模型","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉一对子奖励或改用阶跃分数会发生什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提未验证的部署条件与复现清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meta Reality Labs, USA","Queen Mary University of London, UK"],"name":"Zixun Guo"},{"affiliations":["Meta Reality Labs, USA"],"name":"Calvin Murdock"},{"affiliations":["Meta Reality Labs, USA"],"name":"Sanjeel Parekh"},{"affiliations":["Meta Reality Labs, USA"],"name":"W. Owen Brimijoin"},{"affiliations":["Queen Mary University of London, UK"],"name":"Simon Dixon"},{"affiliations":["Queen Mary University of London, UK"],"name":"Joshua Reiss"},{"affiliations":["Meta Reality Labs, USA"],"name":"Ishwarya Ananthabhotla"}]
paper_digest_abstract_sha256: "4c4fccd687c0c241c2f471b21d37621b47503ce112c9989931761ff41129ac1c"
paper_digest_sidecars: {"citation.bib":{"sha256":"f53119bb28d5bcd8af1f55b3d18ae5b29883b7b630677ba437972796963e8213","url":"/audio-research-portal/client/papers/2026-11-30/conference-41048876d96919b85faf3a92/citation.bib"},"citation.json":{"sha256":"a160c835817ed93e25c8d02c984c1f1fdfe3d5b15540ba99043ce9b292762a15","url":"/audio-research-portal/client/papers/2026-11-30/conference-41048876d96919b85faf3a92/citation.json"},"citation.ris":{"sha256":"c8df2a0aad53d896d3ac17e17cf50ec01a5ca8d467a414d61367246a68d4cb2e","url":"/audio-research-portal/client/papers/2026-11-30/conference-41048876d96919b85faf3a92/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"df9e456ba9dc6bf2a03865ff49833e92e78aea5db3fcfacfce98f99052d538bd","url":"/audio-research-portal/client/papers/2026-11-30/conference-41048876d96919b85faf3a92/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2673"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2673"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2673"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2673/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2673.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9d0853af30e1905ef6da96ddb951eb2e41b160b3ed9eab28a5203c5b55bb328b"
paper_digest_api_reader_plan_sha256: "a5419cb7169c4d29f4a0ec28a044d90dc4c5601fc3afaa1bdd1b8f4dc4bdeb99"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e71f254406906a173d34374beec1eaf0dde67bcd25ea048233007c4e8196dfae"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3c3d0e9d6786c06a0425c18504cd6df25501dfdaa3de62239d8fa102aa9e7a61"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1f83b66376289e8477c7da40b2205643eaed76bb7bd198ec531eddf9f2fafd9a"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9abd7e0b9fda385ab4a22d46e6845ec7d62683d2449de695a9c7a898834dab08"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.spatial-audio-generation","label":"空间音频生成"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 空间启发奖励如何让语言模型学会双耳上混

> 英文题目：*SPHERE: Automatic Music Upmixing via Audio Language Model Post-Training with Spatial Heuristics Rewards*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2673`
> DOI：`10.18653/v1/2026.emnlp-main.2673`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2673/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2673.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [空间音频生成](/audio-research-portal/papers/?concept=task.spatial-audio-generation)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.7/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zixun Guo：Meta Reality Labs, USA；Queen Mary University of London, UK
- Calvin Murdock：Meta Reality Labs, USA
- Sanjeel Parekh：Meta Reality Labs, USA
- W. Owen Brimijoin：Meta Reality Labs, USA
- Simon Dixon：Queen Mary University of London, UK
- Joshua Reiss：Queen Mary University of London, UK
- Ishwarya Ananthabhotla：Meta Reality Labs, USA

## 📌 核心摘要

**问题与瓶颈：** 自动双耳上混任务输入为多轨录音的 N 路单声道干声与包含混音指令的文本提示，输出为每路干声的方位角、仰角与增益，再经头相关传输函数空间化器渲染为耳机回放的双声道混音。现有深度混音系统多依赖从零训练的卷积编码器隐式推断参数，对乐器分组等音乐语义与混音惯例编码不足。前沿音频语言模型虽能零样本理解多轨语义并给出看似合理的空间参数，但输出质量不稳定，常出现全部声源挤在中央或格式失效等问题。瓶颈在于如何把混音领域知识转化为可验证的训练信号，让小模型稳定产出居中、平衡且开阔的空间混音。

**核心思路与方法架构：** 与最接近的零样本大模型基线相比，本文保留预训练音频语言模型 (Audio Language Model，ALM) 的语义理解能力，新增由拒绝采样监督微调加可验证奖励强化学习组成的后训练增量，并以确定性奖励套件约束探索。单条样本以 30 秒单声道干声为例，经音频分词器变为每路约 750 个音频词元，与元数据、响度与立体声参考混音构成的文本指令交织输入，模型输出包含每轨角色、方位角、仰角、增益与推理痕迹的结构化 JSON。奖励套件空间启发式奖励 (Spatial Heuristic Rewards，SPHERE) 先计算 6 个原始感知指标，方位角加权均值与仰角加权均值衡量居中，非加权标准差衡量铺展，聚光强度与按角色响度标准差衡量电平平衡。阈值取自教师输出分布的第 80 百分位，以高斯函数处理越接近目标越好指标、以 S 型函数处理越大越好指标，在半奖励点处取 0.5 并求和，多角色一致性取几何平均以防止牺牲某一角色。训练分两阶段，教师 Gemini 2.5 Pro 生成候选经 SPHERE 过滤得 1408 个高质量点供学生 Qwen2.5-Omni-3B 做低秩适配微调，再以分组相对策略优化 (Group Relative Policy Optimization，GRPO) 对 SPHERE 直接探索优化。

**关键实验与核心代价：** 在 MedleyDB 保留的 618 个测试点上，学生基线 SPHERE 总分为 3.574，经阈值 0.5 过滤的监督微调升至 4.657，高于教师 Gemini 2.5 Pro 的 4.548，再经强化学习升至 4.981，为同表最高。细分上监督微调将方位角铺展子奖励从 0.177 提升至 0.682，将仰角铺展从 0.182 提升至 0.825，将角色平衡从 0.539 提升至 0.824，代价是方位角居中从 0.918 回落至 0.754，仰角居中从 0.956 回落至 0.798，强化学习进一步将聚光强度从 0.774 提升至 0.879，将角色平衡从 0.824 提升至 0.903，仰角居中从 0.798 回落至 0.734。44 名有效听众的 AB 偏好测试中，高奖励混音在 440 次试验中被选择 338 次，占比 76.8%，显著高于随机水平，个体偏好率均值 0.77 ± 0.11，偏好混音 SPHERE 均值 4.92 ± 0.88，高于非偏好混音的 3.67 ± 1.01。消融显示过滤阈值越严总分越高，0.2 对应 4.517，0.5 对应 4.657，尽管数据量从 4074 降至 1408，移除任一子奖励对均引发奖励投机，移除铺展对后总分跌至 4.388。代价方面，单次 800 步强化学习在 8 张 H100 GPU 上约需 24 小时，且 32k 上下文至多容纳 29 路 30 秒干声，导致 23.5% 原始数据因超长被排除。

**适用边界与深读导览：** 结论成立依赖专有头相关传输函数空间化器、响度归一化至 -23 LUFS 的试听条件与 MedleyDB 内歌曲级划分，未覆盖超长多轨、实时交互与扬声器回放场景，10 人专家多刺激评分中学生为 3.24 ± 2.20，教师为 5.55 ± 2.80，监督微调为 5.71 ± 2.74，完整强化为 5.73 ± 2.85，监督阶段感知跃升大而强化阶段感知增量小，提示子奖励权重与感知权重尚未对齐。项目演示页可对照试听高低奖励混音的声像差异，欲深究高斯与 S 型整形公式、阈值推导与训练动态曲线可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 双耳上混为何既要懂乐器分工又要守混音惯例

#### 输入输出与已有路线的局限

自动双耳上混的输入是同一首歌的多条单声道分轨与一段文本提示词，提示词内含混音指导、元数据、分轨响度与立体声参考混音，输出是每条分轨的方位角、仰角与增益三元组，再经空间化器渲染为耳机播放的双声道混音。与传统立体声混音只处理左右声像不同，该任务要求在三维球面布置声源，既保持整体居中，又拉开铺展并维持响度平衡。原文把映射记为从分轨集合与提示词到参数集合的函数，由音频语言模型以交错词元与结构化 JSON 实现，空间化器再按增益加权并与专有头相关传输函数卷积得到成品，文本中的角色标注则由模型自行指派。

已有音乐混音系统多采用编码器加解码器结构，以卷积网络从零学习表征并直接预测可解释参数或波形。面向双耳的早期工作则依赖其他模态学习单声道到双耳的转换，或从立体声隐式推断空间线索。这类编码器语义理解有限，难以判断哪条是主唱、哪组是伴奏，也难以内化录音师常用的居中与避让惯例。论文指出，仅靠任务专用结构难以同时处理乐器分工与空间美学，这是转向大模型表征的直接动因，也为后文引入混音惯例约束埋下伏笔。

#### 为何借助语言模型与可验证奖励

音频语言模型在大规模音频与文本上预训练，既见过音乐语义，也可能在文本中接触过混音知识，能够在同一提示词内读取多条分轨并输出参数。初步试验显示前沿模型能区分旋律与贝斯并给出看似合理的摆位，但零样本输出质量不稳定，同一首歌多次采样差异明显。上下文窗口是另一瓶颈，模型按每秒 25 个词元编码音频，单条 30 秒分轨约占 750 个词元，多条分轨加提示词开销可达 20,000 个音频词元，32,768 上下文至多容纳 29 条分轨，推理链过长还会挤占输出空间，导致格式失效与声像塌缩。

因此关键缺口不是能否生成参数，而是如何定义可验证的好坏标准并稳定优化。理想奖励应同时奖励居中、铺展与电平平衡，反映人耳对空间美感的感知，且能为强化学习提供平滑梯度。论文提出 SPHERE 奖励套件，用六项子奖励刻画上述目标，原始度量经教师分布分位数定阈，再以高斯与 S 形函数连续平滑，并以人工偏好试听验证其有效性。后续后训练正是围绕该奖励先以阈值过滤教师输出做拒绝采样监督微调，再以分组相对策略优化探索更优分布，形成数据有限领域可复用的专家知识蒸馏思路。

### 从单声道分轨到双耳成品的推理链路

#### 推理链路总览

下图是全文推理链路的唯一依据，请先沿黑色粗箭头看分轨与提示词如何进入语言模型，再看预测参数如何同时驱动空间化器。请特别注意右下参数示例中方位角与增益的对应写法，以及中间球形人头周围声源点的分布含义，后文将逐段追踪张量形状与汇合点。

[![原论文 Figure 1：Automatic music upmixing via audio language modeling. Az. and El. stand for azimuth and elevation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7895d73c8eee/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7895d73c8eee/figure-1.png)

*论文图 1：单声道分轨与提示词经语言模型预测方位角仰角增益再经空间化器生成双耳混音的推理链路（原论文 Figure 1）。*

图中左侧为单声道分轨集合与绿色提示词框，中间为音频语言模型，右下为预测混音参数集合，右上为空间化器与双耳上混成品。像素显示分轨波形示例为 s1 至 sN，参数示例为方位角 0°、-45° 与 +45° 搭配仰角 0° 与增益 3 dB 或 -3 dB，球体中戴耳机的人头周围布满声源点，输出为上下两条波形，箭头明确了分轨同时送入模型与空间化器的分叉汇合。

#### 以 30 秒分轨为例的张量走向

以 30 秒分轨集合为例追踪走向，原文未披露采样率与帧步长，故不换算采样点数而直接从词元切入。Qwen 系列按每秒 25 个词元编码音频，单条 30 秒分轨约 750 个音频词元，至多 29 条分轨叠加提示词开销可达 20,000 个以上音频词元，逼近 32,768 的上下文上限。模型接收交错后的分轨词元与文本提示词，一次输出每条分轨的方位角、仰角、增益、乐器角色与推理痕迹，空间化器按增益放大各分轨再与专有头相关传输函数卷积，叠加为双声道成品。

提示词包含分轨分组、原始响度、立体声参考与混音原则，明确中央锚定、频率避让、高频抬高与后方氛围等摆位惯例。增益预测拆为三阶段，先归一到 -18 LUFS，再按角色做美学偏置，最后做总和补偿，空轨与房间氛围轨直接置 -99 dB 静音。角色由模型自行指派为聚光、基础、打击、伴奏、氛围或其他，原文未披露采样率、码率与头相关传输函数细节，复现时只能沿用相同提示词模板与专有空间化器假设。

### SPHERE 六项子奖励如何把混音惯例变成可验证分数

#### 六项原始指标与加权方式

SPHERE 先计算六项原始指标，分为居中铺展与电平平衡两类。方位角加权均值与仰角加权均值要求趋近 0°，反映整体声像居中；方位角无加权标准差与仰角无加权标准差要求越大越好，反映声场铺展宽广；聚光显著度要求接近 0 dB，反映主奏声部清晰可闻而不压住其余声部，其中聚光显著度度量主奏声部与剩余声部组合之间的响度差，同角色一致性度量同音乐角色各轨响度的标准差；同角色响度标准差要求趋近 0，反映同类乐器之间电平一致。线性权重取 \(w_i = 10^{(l_i+g_i)/10}\)，其中 \(l_i\) 为原始响度，\(g_i\) 为预测增益，均值采用响度加权而标准差不加权，前者突出响亮声部对居中的主导，后者使铺展平等反映所有摆位，该不对称也使仅调增益无法撑大铺展。

#### 阈值标定与连续平滑

为避免手工调参，论文按教师模型输出分布取第 80 百分位为阈值 \(\tau\)，居中类取距零半径覆盖前 80% 数据点，铺展类取排除最窄 20% 的下限。阶跃函数虽可用于过滤，但对强化学习梯度稀疏，故以 \(\tau\) 为半奖励点做连续松弛，即 \(r(\tau)=0.5\)。趋近目标型用钟形函数，越大越好型用乙状曲线，参数由 \(\tau\) 唯一确定，刚达标与远未达标样本因此获得明显区分的梯度信号，优势值计算也更平滑。具体而言，钟形参数取 \(\sigma = \tau / \sqrt{2 \ln 2}\)，乙状曲线取 \(\mu = \tau\) 与 \(\gamma = \tau / (3 \ln 2)\)，阈值处恰为半分，偏离阈值时分数连续变化而不突跳。

#### 聚合方式与非线性制衡

聚合时同角色平衡需先在多个激活角色上取几何平均，若任一角色方差过大则整体骤降，形成柔性合取，防止模型牺牲某一角色换取其他分数。六项子奖励求和为总分，居中与铺展天然互斥，全部堆在中央则居中满分而铺展归零，全部推开则相反，聚光与平衡也牵制极端摆位。论文强调只有六项齐备时景观才难以被简单最大化，任缺一对都会留下可钻的空子，后文消融将验证该判断。

角色标签由模型自行指派为聚光、基础、打击、伴奏或氛围，因元数据常缺功能信息，模型需在结构化输出中同时给出每轨方位角、仰角、增益与推理说明。附录以 MedleyDB 的旋律与贝斯静态标签做部分校验，贝斯多被判为基础，旋律分散于聚光与伴奏，爵士与古典示例显示同一标签在不同乐段可对应不同角色。该设计承认音乐语义的时变与上下文依赖，也意味着电平奖励依赖模型自身的角色判断，其可靠性与静态标签的失配需在解读分数时一并考虑。

该奖励套件承担两项分工，先以阈值过滤教师输出得到高质量配对数据以微调学生模型，再以连续总分作为强化学习目标，使学生模型得以探索教师分布之外的摆位。训练中先按百分位参数为 0.8 定阈，再要求六项子奖励均不低于 0.5 才保留，平滑后的子奖励为优势值计算提供连续梯度，避免阶跃阈值附近同分不同质的问题。六项并存使居中、铺展与平衡相互牵制，单一维度取巧难以提升总分，这正是缺对即出现利用行为的成因。

### 教师生成阈值过滤与两阶段优化如何衔接

#### 三阶段后训练总览

下图概括了教师生成过滤、监督微调与强化学习三阶段的衔接，请先看左上数据生成如何经奖励过滤得到达标样本，再看右上监督微调的梯度回路与右下强化学习的组采样回路，最后看底部奖励盒内从原始指标到阈值平滑再到求和的纵向流程。

[![原论文 Figure 2：Overall post-training paradigm.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7895d73c8eee/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7895d73c8eee/figure-2.png)

*论文图 2：教师生成过滤监督微调与组采样强化学习三阶段衔接及奖励盒内从指标到求和的流程（原论文 Figure 2）。*

像素左上为数据生成与过滤，分轨与提示词经教师模型得到混合参数，再经 SPHERE 奖励按阈值筛选通过。右上为监督微调阶段，学生模型输出预测参数并与达标教师参数计算监督微调损失做梯度下降。右下为强化学习阶段，策略经组推理产生多个候选，再经奖励计算组内优势做策略更新，权重由监督微调初始化。底部放大框显示六项原始指标经阈值与平滑变为六项子奖励后求和，高斯与 S 形曲线示意了两种平滑形态。

#### 数据规模与优化配置

数据侧以 MedleyDB 的 193 首歌曲为源，切为 30 秒非重叠窗得 1,650 个数据点，教师 Gemini 2.5 Pro 每段独立推理 5 次共得 8,243 个点。受 32,768 上下文限制，超 29 条分轨的 23.5% 数据被剔除，剩余 6,304 个点按歌曲划分，15 首测试对应 618 个点，139 首训练对应 5,686 个点，避免同曲音色泄漏。阈值分位数 p 取 0.8，过滤阈值 κ 取 0.2、0.3、0.4 与 0.5 时分别保留 4,074 个、3,152 个、2,283 个与 1,408 个点，越严保留越少。

优化侧监督微调在 16 张 H100 上训练 20 轮，音频编码器保持可训，LoRA 秩 8 缩放 16，学习率 2×10-4 余弦退火与 5% 线性预热，最大序列长 32,768。强化学习从监督微调检查点出发，以 GRPO 至多优化 800 步，8 张 H100 上约 24 小时，6 张做策略优化而 2 张做异步生成并以重要性采样校正滞后。生成侧每步采样 6 个输入段，每段生成 4 个配置，温度 1.0 与 top-p 0.95，策略侧对注意力与多层感知机加 LoRA 并冻结音频编码器，裁剪系数 0.2 且无 KL 惩罚。

### 奖励分数与人工偏好是否一致且超越教师模型

#### 评测协议与公平性前提

客观评测固定在 618 个测试点上，所有模型共用同一提示词模板与渲染器，歌曲级划分避免同曲不同乐段同时出现在训练与测试中。听测试前所有混音响度归一到 -23 LUFS 并随机排序，教师高低奖励对的差距至少 1.0。两款 Gemini Flash 因接口失败仅在 573 个点上评估，45 个含 29 条及以上分轨的点被排除。监督微调报告最后 100 步的平均奖励，强化学习每个配置独立运行 3 次并报告最高奖励的均值与标准差，全文均为人工听测而无神经代理分数，需区分奖励分数与真实偏好。

下图是人工偏好与奖励对齐的三联证据，该图基于 44 位有效听众每人 10 次试验共 440 次试验，随机顺序与响度归一已控制响度与顺序偏差。请先看左上每人偏好率直方图相对随机线的偏移，再看右上偏好与未偏好奖励柱与灰色配对线，最后看下方 10 首歌各自的高奖励偏好率，特别注意最后一首的反例颜色。

[![原论文 Figure 3：AB Listening test results (N=44 valid participants, 10 trials each).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7895d73c8eee/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7895d73c8eee/figure-3.png)

*论文图 3：高奖励与低奖励混音的人工偏好三联证据含每人偏好率配对奖励与逐歌偏好率（原论文 Figure 3）。*

像素左上显示 44 位中 43 位高于随机，均值 0.77，单侧符号秩检验 p 为 4.08e-09，分布主体集中在 0.65 至 0.95。招募 89 位中仅 44 位通过三阶段筛选，耳机校验失败占 24%，间隙检测失败占 21%。总体 440 次中 338 次偏好高奖励即 76.8%，二项检验 p 为 6.65e-31。右上显示偏好混音为 4.92 ± 0.88，未偏好为 3.67 ± 1.01，配对检验 p 为 2.35e-35。下方前 7 首高于 77% 总体线，第 8 首与第 9 首回落至 50% 附近，第 10 首红色低于随机，说明奖励多数有效但存在曲目依赖失效。

#### 专家评分与客观分数的对应

下表是 10 位专家听众对 4 个系统在 10 条音轨上的 0 到 10 偏好评分，分数越高越偏好，覆盖未训练学生、教师与本工作两阶段模型，可直接比较后训练前后的主观增益与离散程度。

| Model | Mean | Std |
| --- | --- | --- |
| Qwen2.5-Omni-3B (Student) | 3.24 | 2.20 |
| Gemini 2.5 Pro (Teacher) | 5.55 | 2.80 |
| SFT (ours) | 5.71 | 2.74 |
| SFT+RL (ours) | 5.73 | 2.85 |

表中 Mean 列最高为监督微调加强化学习的 5.73 分，其次为监督微调的 5.71 分，教师为 5.55 分，未训练学生仅 3.24 分，标准差在 2.20 至 2.85 之间，离散程度较大。结合正文转述的原文完整 Table 2（本精简表未列出），教师总奖励 4.548 分，学生仅 3.574 分，监督微调以 1,408 个点达到 4.657 分并反超教师，强化学习进一步到 4.981 分，相对学生提升 1.407 分。两次听测趋势一致但幅度不同，从监督微调到强化学习客观提升明显而专家评分仅从 5.71 分到 5.73 分，提示不同子奖励的感知权重可能不等。

### 去掉一对子奖励或改用阶跃分数会发生什么

#### 数据质量与奖励完整性的消融

监督微调侧比较 κ 为 0.2、0.3、0.4 与 0.5 四档，分别保留 4,074 个、3,152 个、2,283 个与 1,408 个点，总奖励从 4.517 分经 4.605 分与 4.609 分单调升至 4.657 分。用不到三分之一数据的最严过滤反而最高，证实质量重于数量。训练动态显示前约 100 步模型先学会合法 JSON 与摆开塌缩声像，方位角与仰角铺展陡升而居中回落，100 步至 200 步各子奖励快速爬升，200 步后缓慢收敛，所有过滤档均反超教师红线。

下图是强化学习八面板动态，横轴均为训练步数，纵轴为各子奖励与总分及格式通过率，请先对比左上与左中两列居中与铺展的镜像塌缩，再看右下总分与方差的排序，最后确认最右列格式率始终接近 1，特别注意深绿与黄色两条线的走向。

[![原论文 Figure 4：RL training dynamics. Removing individual sub-reward pairs leads to reward hacking on remaining…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7895d73c8eee/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7895d73c8eee/figure-4.png)

*论文图 4：强化学习八面板动态显示去掉居中铺展或电平对后的镜像塌缩与总分方差变化（原论文 Figure 4）。*

像素显示去掉铺展对的深绿线方位角居中冲到 0.947 分以上而铺展跌至 0.275 分与 0.401 分，总分仅 4.388 分为各配置最低。去掉居中对的黄线则相反，居中跌至 0.681 分而铺展升至 0.787 分以上，总分 4.782 分。去掉电平对的橙线聚光与平衡分别回落至 0.778 分与 0.809 分但无剧烈塌缩，完整六项的深蓝线总分达 4.981 分且方差最小，无平滑的浅蓝线为 4.775 分且方差更大，证实连续松弛提供更有效的学习信号。

#### 镜像塌缩与格式失效的诊断

上述镜像塌缩说明居中与铺展必须成对存在，缺一即被钻空子。电平对缺失时未见剧烈作弊，论文解释为偏离监督微调分布需大幅移动策略，而近端策略裁剪限制了单步偏移。格式通过率在各配置均接近 100%，未训练学生的 80.1% 经监督微调升至 98.8% 再经强化学习达 100%，而零样本思考模型因长推理耗尽上下文仅 41.7% 通过，构成另一失效模式。仰角居中从监督微调的 0.798 分降至强化学习的 0.734 分，是完整模型唯一回落的子项，需与总分提升一并理解。

### 结论成立的前提未验证的部署条件与复现清单

#### 假设边界与未验证条件

结论成立依赖以人工偏好为代理的前提，验证来自教师输出的高低奖励对照试听。原文取 10 个风格多样的片段，每对高低混音的总奖励差至少为 1.0，经响度归一后随机排序呈现。89 位参与者经耳机校验、间隙检测与空间感知 3 轮筛选后剩 44 位有效，每人完成 10 次试验共 440 次，高奖励在 338 次中获选，占比为 76.8%，个体平均偏好率为 0.77，成对比较中获选混音总分明显高于落选混音。专家复测规模更小，仅 10 位听众评价 10 条音轨，4 套系统评分标准差均在 2.20 及以上，客观奖励从监督微调到强化学习的增量在主观上几乎持平。

渲染与数据边界同样明确，空间化依赖专有头相关传输函数并统一归一至 -23 LUFS，更换播放设备或响度基准后对齐是否成立未经检验。评测限于 MedleyDB 的 193 首歌曲切出的 30 秒窗，最多容纳 29 条分轨，超限的 23.5% 数据未进入训练与评测，切分按歌曲划分以防同一首歌的不同片段泄漏音色，测试集为 15 首歌的 618 个数据点。每条 30 秒分轨约占 750 个词元，32,768 上下文难以容纳更长更密的真实多轨，整曲级长音频与密集配器不在本次覆盖之内。

#### 复现核对与工程选型

复现需核对四件事，数据侧分位数参数为 0.8，过滤阈值为 0.5，二者共同筛出 1,408 个高质量数据点，提示词须含三阶段增益、摆位原则与模型自指派角色，优化须从监督微调检查点启动强化学习。监督微调阶段音频编码器保持可训练，低秩适配秩为 8，系数为 16，学习率为 0.0002，共训练 20 轮，最大序列长为 32,768。强化学习阶段则冻结编码器并只调低秩适配参数，异步生成与训练以重要性采样校正时滞，每步采样 6 个片段、每片段生成 4 个配置，温度为 1.0，核采样为 0.95，训练至多 800 步。原文未披露采样率、帧步长与码率等信号细节，也未给出代码与权重的公开链接，仅提及项目演示页面。

工程上若输入在 29 条以内且为短窗，小参数学生经两阶段训练可反超大教师，教师总奖励为 4.548，学生从 3.574 经监督微调升至 4.657，再经强化学习升至 4.981，适合数据有限且需可解释参数的场景。若分轨更多或音频更长，需先解决每秒 25 个词元的编码效率与上下文瓶颈。奖励设计上须六项齐备并保留连续平滑，任缺一对或改用阶跃都会导致塌缩或高方差，未来可探索按感知加权的子奖励组合以缩小客观与主观增益的落差。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长与码率，分轨切分为 30 秒非重叠窗，单条 30 秒分轨约 750 个音频词元，上限 29 条分轨对应 20,000 个以上音频词元，上下文窗口 32,768，渲染后响度归一到 -23 LUFS，双声道耳机播放，未披露前瞻延迟与 RTF
- **训练与评测数据**：MedleyDB 多轨数据集含 193 首全长歌曲多种风格，附立体声参考与单声道分轨与元数据，切分为 30 秒非重叠窗得 1,650 个数据点，教师每段 5 次推理得 8,243 个点，剔除超 29 条的 23.5% 后剩 6,304 个点，按歌曲划分 15 首测试 618 个点与 139 首训练 5,686 个点，κ 为 0.5 时保留 1,408 个高质量点
- **算力与训练耗时**：监督微调使用 16 张 H100 训练 20 轮，强化学习使用 8 张 H100 至多 800 步约 24 小时，其中 6 张做策略优化与 2 张做异步生成并以重要性采样校正滞后，生成时小批量 6 个输入段每段采样 4 个配置
- **核心超参数与配置**：监督微调 LoRA 秩 8 缩放 16 学习率 2×10-4 余弦退火与 5% 线性预热，序列长 32,768，强化学习 GRPO 裁剪系数 0.2 且无 KL 惩罚，采样温度 1.0 与 top-p 0.95，阈值分位数 p 为 0.8，过滤阈值 κ 为 0.5，半奖励点满足 r 为 0.5
- **推理速度与部署开销**：原文未披露延迟吞吐与显存开销的量化数值，仅披露上下文上限 32,768 与至多 29 条 30 秒分轨的输入规模，以及强化学习 800 步约 24 小时的训练耗时，未给出 TTFA 与 RTF 或参数量对应的推理代价
- **开源产物与协议状态**：原文未披露代码权重与数据的公开链接与许可状态，本次未确认可达的作者公开资源，仅提及项目演示页面但未验证其可达性，不可视为已开源或可直接运行
- **附录与补充材料要点**：附录给出完整提示词模板与三阶段增益流程，补充不同 κ 下监督微调动态曲线与教师学生对照，以及基于旋律与贝斯标签的角色指派分析，指出静态标签与时变角色的差异与信息瓶颈，未提供证明与额外超参数

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.7/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2673`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2673/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2673.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2673`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：3B学生经SFT加RL从3.574升至4.981超越教师4.548，并以移除铺展与居中对照证实防奖励投机。

- 核心优势：44名听众440试次中高奖励混音被选338次占比76.8%，经二项与Wilcoxon三重检验显著对齐人类偏好。

- 主要短板：教师候选经同一SPHERE过滤又以同一奖励评测存在循环评价风险，且专家复测仅10人强化感知增量微小。

- 主要短板：32k上下文至多容纳29路致23.5%数据被排除，结论依赖专有空间化器与响度归一化难外推至其他渲染场景。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
