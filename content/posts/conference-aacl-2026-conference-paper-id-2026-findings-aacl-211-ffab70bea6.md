---
title: "It Hears, It Sees too: Multi-Modal LLM for Depression Detection By Integrating Visual Understanding into Audio Language Models"
date: 2026-11-28
draft: false
description: "针对文本模型丢失声学与视觉非言语线索的问题，本文在 Qwen2-Audio 上叠加镜像视觉编码器并做时间戳同步与三阶段训练，在 DAIC-WoZ 与 E-DAIC 测试集上分别取得 0.825 与 0.857 的 F1 新纪录，代价是约 90 个 GPU 小时训练与三尺度共 600 个子对话投票推理。"
tags: ["LoRA", "多模态学习", "自监督学习", "会话抑郁风险筛查"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听见与看见结合的多模态大模型抑郁检测"
paper_digest_original_title: "It Hears, It Sees too: Multi-Modal LLM for Depression Detection By Integrating Visual Understanding into Audio Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.211"
paper_digest_workbench_source_sha256: "0b1bc6ba71bbc783ee1d5ac98deae0efcf2f99f56dc856e9694bf2f05ad5837f"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-aacl.211/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-aacl.211.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "会话抑郁风险筛查"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对文本模型丢失声学与视觉非言语线索的问题，本文在 Qwen2-Audio 上叠加镜像视觉编码器并做时间戳同步与三阶段训练，在 DAIC-WoZ 与 E-DAIC 测试集上分别取得 0.825 与 0.857 的 F1 新纪录，代价是约 90 个 GPU 小时训练与三尺度共 600 个子对话投票推理。"
paper_digest_reader_sections: [{"heading":"抑郁访谈中非言语线索缺失与文本模型的局限","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"以音频语言模型为底座叠加视觉理解的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"时间戳同步的双编码器与逐点相加融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练、时间同步增强与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"双数据集 F1 对比成立的公平性前提与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态贡献、基座选择与子对话长度的取舍","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"时间对应假设、复现核对与临床距离","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Monash University"],"name":"Xiangyu Zhao"},{"affiliations":["Monash University"],"name":"Yaling Shen"},{"affiliations":["Monash University"],"name":"Yiwen Jiang"},{"affiliations":["University of Liverpool"],"name":"Zimu Wang"},{"affiliations":["Monash University"],"name":"Jiahe Liu"},{"affiliations":["Monash University"],"name":"Maxmartwell H Cheng"},{"affiliations":["Monash University"],"name":"Guilherme C Oliveira"},{"affiliations":["McGovern Institute for Brain Research, MIT"],"name":"Robert Desimone"},{"affiliations":["Monash University","Orygen","University of Melbourne"],"name":"Dominic Dwyer"},{"affiliations":["Monash University"],"name":"Zongyuan Ge"}]
paper_digest_abstract_sha256: "28e0b8f141ff80e92a2913e6c99093b4d4ad5aba05bb9826f61e2ebb5249a02e"
paper_digest_sidecars: {"citation.bib":{"sha256":"c3ca6ec4bcca707bc39069e9a1bc266623c8dfc4f67b78e6f52525de0f2ef9c8","url":"/audio-research-portal/client/papers/2026-11-28/conference-ffab70bea61ecb5d839c339d/citation.bib"},"citation.json":{"sha256":"e0320f88fd44ac6f3a1d9c9356ff74dcb33f18bf83812721e9d993cf7075a0d5","url":"/audio-research-portal/client/papers/2026-11-28/conference-ffab70bea61ecb5d839c339d/citation.json"},"citation.ris":{"sha256":"981d42302fb9ce0ccc189e8b91189898a03168411238dab43efabd5e02d9426f","url":"/audio-research-portal/client/papers/2026-11-28/conference-ffab70bea61ecb5d839c339d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e88c4b5ba2486ff40c67e369b5f114bef1a4a2c66ba6e2828db5dd65adde6024","url":"/audio-research-portal/client/papers/2026-11-28/conference-ffab70bea61ecb5d839c339d/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.211"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.findings-aacl.211"
paper_digest_conference_doi: "10.18653/v1/2026.findings-aacl.211"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-aacl.211/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-aacl.211.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "689b7963fec1166d10408c4f6d235f1a9bfebcc05f0b9a885a22cc3b0f100b2f"
paper_digest_api_reader_plan_sha256: "f424df44585884fe16ef1720fcbedb10b5ede51afabd822ef30e75cc04173aca"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "203f222ad20b9683d1d843d218a6cb82d9d7fdd6d6daa8fc8d352ab0f86d18cb"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b6acc3adda7d15e766ae10b2d520f785bf6a325da39bccf2c85651a7530ea215"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e11e43c4a7415ef2a9f63e83c8491e8a84263ab513a5d6002c5f05936cc6d5c2"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c88be71841d402080f1f3c948fcab20df330cee46cd769743f291c0318e7c51d"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 听见与看见结合的多模态大模型抑郁检测

> 英文题目：*It Hears, It Sees too: Multi-Modal LLM for Depression Detection By Integrating Visual Understanding into Audio Language Models*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.211`
> DOI：`10.18653/v1/2026.findings-aacl.211`
> Track：Findings of AACL 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.211/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.211.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.4/10 | 技术严谨 6.3/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xiangyu Zhao：Monash University
- Yaling Shen：Monash University
- Yiwen Jiang：Monash University
- Zimu Wang：University of Liverpool
- Jiahe Liu：Monash University
- Maxmartwell H Cheng：Monash University
- Guilherme C Oliveira：Monash University
- Robert Desimone：McGovern Institute for Brain Research, MIT
- Dominic Dwyer：Monash University；Orygen；University of Melbourne
- Zongyuan Ge：Monash University

## 📌 核心摘要

**问题与瓶颈：** 抑郁检测需要从参与者与访谈者的长时访谈中综合言语内容、声音特质与面部行为，输出是否抑郁的二分类判断，原文以 PHQ-8 ≥ 10 为抑郁阈值。常规大语言模型只接受文本，无法利用单调语调、语速迟缓、能量偏低与表情减少、眼神接触下降等非言语线索。已有多模态大语言模型多以静态图像为主，难以建模音频与视频的时间动态，而抑郁语料规模远小于通用语料，DAIC-WoZ 仅 189 人，E-DAIC 仅 275 人，直接扩大模型易过拟合且训练代价高。

**核心思路与方法架构：** 与直接拼接多模态序列的最接近基线相比，本文的增量是保留 Qwen2-Audio 基座，新增与 Whisper 编码器同构的视觉编码器并在时间戳层面同步后做逐元素相加融合。音频侧将 16 kHz 波形转为 128 通道梅尔谱，每帧对应 10 ms，再经步进卷积与池化压缩为每帧对应 40 ms 的音频嵌入，视觉特征序列同样经一维卷积下采样到每 token 20 ms 再池化到 40 ms，两者时刻对齐后相加并经投影层送入 Qwen2-7B 语言模型输出 Depressed Yes/No。训练分 3 个阶段，第一阶段冻结音频侧并以掩码自编码器在预提取视觉特征上做自监督预训练，第二阶段冻结音频编码器与视觉下层以上层对比学习实现话语级音频视觉对齐，第三阶段以 LoRA 只更新语言模型与投影层。推理时对整段对话以 30 s、75 s 与 120 s 三种尺度各抽 200 个子对话投票得到会话级结论，属离线聚合而非流式输出。

**关键实验与核心代价：** 在 DAIC-WoZ 测试集上以 F1 为指标，本文 A+T+V 系统为 0.825，高于同期多模态基线 HiQuE 的 0.79 与 MultiDepNet 的 0.785，方向为越高越好。在 E-DAIC 测试集上本文为 0.857，高于 MLlm-DR 的 0.79 与 MultiDepNet 的 0.768，方向同样为越高越好。在 DAIC-WoZ 开发集上文本基线 Qwen2-7B 为 0.564，加入音频后 Qwen2-Audio-7B-Instruct 升至 0.720，再加入视觉后本文不含多尺度版本为 0.789，叠加多尺度滑动窗后为 0.844。消融显示去掉音频的 7B-Instruct 版本仅 0.643，低于完整多模态的 0.789，说明音频对齐不可缺。本任务为分类判断，无人工 MOS 听测与 UTMOS 等代理指标问题。代价方面三阶段训练约需 90 小时以上 H200 GPU 时间，多尺度推理需对每段对话生成数百子对话并投票，未实测 RTF 或时延。

**适用边界与深读导览：** 结论依赖访谈式英语语料与 PHQ-8 阈值划分，依赖预提取面部特征而非原始视频，且假设音频与视觉存在一致的时间对应，未验证同时引入脑电等多路生理信号时的对齐效果。模型仅供研究，不可用于临床诊断，且长子对话会降低样本多样性并带来过拟合风险。欲复核掩码重建与对比对齐公式含义可看下方方法部分的公式说明，欲对比模态贡献与窗长取舍可看下方实验部分的消融表格与上下文讨论。

## 🔗 开源与复现资源

- 论文所列链接：<https://dcapswoz.ict.usc.edu/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 抑郁访谈中非言语线索缺失与文本模型的局限

#### 访谈任务与划分标准

抑郁是全球高发的心理健康问题，青少年群体的发生率在过去十年明显上升，给家庭与医疗系统带来沉重的人力与经济负担。自动抑郁检测希望借助访谈数据减轻人工干预，输入通常包括参与者与访问者之间的对话音频、转录文本与派生视觉特征，输出为是否抑郁的二分类判断。原文以 PHQ-8 不低于 10 分作为抑郁划分标准，并在两个公开访谈库上验证，DAIC-WoZ 共 189 位参与者，分为 107 位训练、35 位验证与 47 位测试，E-DAIC 共 275 位参与者，分为 163 个训练样本、56 个验证样本与 56 个测试样本，后者同时覆盖人机控制与自主访谈形式。训练沿用各自训练集，并同时报告验证集与测试集表现，以兼顾可比性与泛化检验。

#### 非言语依据与文本瓶颈

仅看文字会丢失大量判断依据。高风险个体常表现为面部表情减少、活力下降以及对外部刺激反应减弱，例如眼神接触减少。在声音侧，语调单调、语速缓慢、不流畅与能量偏低都与抑郁状态相关，这些行为信号与文本互补。传统文本模型只能处理字词，无法利用声学与视觉中的细微动态，因而在心理评估中存在明显短板。已有融合尝试多面向静态图像，难以处理音频与视频这类时间信号，而抑郁语料规模远小于通用语言语料，若直接扩大模型复杂度，容易出现过拟合且训练效率偏低。如何在小数据与有限算力下建模跨模态时间动态，成为本文要解决的核心矛盾。

#### 复用底座与时间戳取舍

本文思路是复用已有的音频语言模型，在保留其时间建模能力的基础上以较小代价引入视觉理解。底座采用 Qwen2-Audio，其音频编码器为 Whisper-large-v3，语言部分为 Qwen2-7B，音频重采样至 16 kHz 后转为 128 通道梅尔频谱，每帧对应 10 毫秒，再经步幅卷积与平均池化降至每帧对应 40 毫秒。视觉编码器镜像该结构，经一维卷积由 20 毫秒降至 40 毫秒，从而与音频逐帧同步，再以逐点相加送入大语言模型，避免拼接带来的序列长度与位置编码扰动。训练分三阶段推进，先以掩码重构在预提取视觉特征上预训练，再冻结音频编码器与视觉下层，以话语级对比将视觉向上层对齐，最后以低秩适配联合更新投影层与大语言模型。推理时从每次完整访谈中按 30 秒、75 秒与 120 秒 3 种尺度各取 200 个子对话投票，兼顾短期与长期线索，并为心电、光电容积脉搏波等生理时间序列留下扩展接口。

#### 跨模态互补的预期

该设计利用音频与视频共享的时间结构，在时间戳层面实现细粒度融合，既减少对大规模预训练的依赖，也保持模块化扩展能力。原文报告在 DAIC-WoZ 与 E-DAIC 测试集上分别取得 0.825 与 0.857 的 F1 分数，模型规模为 7B，对照的多模态大模型为 13B。这一取舍直接决定后文的数据增强与融合方式，子对话需严格保证转录、音频与视觉的时间戳一致，并以整数秒边界缓解 100 赫兹频谱帧与 30 帧每秒视频的采样差异。增强时丢弃访问者音频与对应视觉帧，但保留访问者转录，以兼顾声学价值与对话连贯，参与者片段被优先保留，访问者语音的取舍则留待消融检验。

### 以音频语言模型为底座叠加视觉理解的总体设计

#### 底座保留与新增模块

方法底座为 Qwen2-Audio-7B-Instruct，其中音频编码器采用 Whisper-large-v3，语言模型为 Qwen2-7B。音频侧将重采样至 16 kHz 的波形转为 128 通道梅尔谱，每帧对应 10 ms，再经步进卷积与平均池化降至每帧对应 40 ms。原文在初始阶段完整保留 Qwen2-Audio 预训练权重，仅在最后阶段做参数高效微调，这种模块化使方案可迁移到其他输出固定时间间隔的音频语言模型。

实质增量是新增一个与 Whisper 编码器镜像的视觉编码器，包含步进卷积嵌入层、Transformer 编码层堆叠与输出平均池化层。视觉特征先重采样到与梅尔谱相同的时间分辨率，经一维卷积降至每 token 对应 20 ms，再经 Transformer 与池化降至 40 ms，从而与音频输出严格同步。融合时不做序列拼接，而是将两路嵌入逐点相加，保持预训练语言模型期望的序列长度与位置编码不变。

#### 三类令牌的汇合方式

下面的整体框架图把推理时的数据走向画得很完整，建议沿底部两路编码器向上阅读，先看音频与视觉如何变为 token，再看文本如何汇入。注意图中雪花与火焰标记分别表示冻结与可训练，颜色区分了音频、视觉、多模态与文本 4 类 token，右侧还给出了一段访问者与参与者的对话示例。

[![原论文 Figure 2：The framework of the proposed multi-modal large language model.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3905d5f932b3/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3905d5f932b3/figure-2.png)

*论文图 2：推理框架示意：双编码器输出逐点相加后与文本共同送入语言模型（原论文 Figure 2）。*

像素显示底部左侧为蓝色波形输入视觉编码器，右侧为黄绿柱状谱输入音频编码器，两者均标为冻结。向上各产生一排浅蓝视觉 token 与浅绿音频 token，经加号汇合为虚线框内的一一对应序列，再经投影变为浅橙色多模态 token。右侧文本示例经分词变为黄色文本 token，三者共同送入顶部黄色长条语言模型，输出抑郁或非抑郁判断，投影与语言模型旁均带有火焰标记表示参数高效可训练。

以 1 秒输入为例的教学示意可帮助理解帧率变化，数值由原文帧率推算而非新增实测。1 秒波形对应 16,000 个采样点，转为 100 Hz 梅尔谱即 100 帧，每帧 10 ms。经步进卷积与池化后降至 25 帧，每帧 40 ms。视觉支路同样从对应 1 秒的特征序列出发，先降至 50 个 token，每 token 对应 20 ms，再池化至 25 个 token，与音频一一对应后相加，具体特征维度原文未披露。

### 时间戳同步的双编码器与逐点相加融合

#### 编码器镜像与分辨率同步

音频编码器处理 16 kHz 波形，先得 128 通道梅尔谱，帧率为 100 Hz。两层一维卷积加 GeLU 做嵌入并降采样，叠加正弦位置编码后送入多层自注意力与前馈网络，最后再经平均池化得到 40 ms 分辨率的音频嵌入。这种固定间隔输出是后续同步的前提，原文强调只要音频编码器满足该性质，整体方案即可迁移。

视觉编码器刻意镜像上述结构，同样使用两层一维卷积加 GeLU、正弦位置编码、自注意力与前馈网络堆叠以及池化。区别仅在输入为预提取视觉特征序列而非梅尔谱，避免使用原始视频以保护隐私并降低算力。视觉先对齐到 100 Hz，再降至 20 ms 每 token，最后池化到 40 ms，与音频在每一时间戳上对齐。原文未披露卷积核宽、层数与隐藏维度等具体数值。

#### 话语级对齐与融合取舍

下面的双塔示意把对齐发生的 3 个高度画了出来，建议从底部原始帧向上看，先对比两路卷积与位置编码的对应，再看中间嵌入层的横向箭头，最后看顶部话语向量之间的虚线。左右两侧结构对称，中间红色箭头表示需要拉近的距离，是理解第二阶段对比目标的关键。

[![原论文 Figure 3：The scheme of utterance-level audio-visual alignment.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3905d5f932b3/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3905d5f932b3/figure-3.png)

*论文图 3：话语级音视对齐示意：双塔同步步进与三处时间戳对应（原论文 Figure 3）。*

像素左右分别为音频塔与视觉塔，底部标注梅尔谱帧与视觉特征序列，均经过绿色梯形两层一维卷积加 GeLU，再与正弦位置编码相加。向上各经过两组自注意力与前馈模块，中间经池化得到音频嵌入与视觉嵌入，之间以红色点线双向箭头连接。顶部再经投影与时间池化得到话语向量 \(h_a\) 与 \(h_v\)，顶端红色虚线双向箭头标注话语级音视对齐，左右各有向上黑箭头引出向量。

融合选择逐点相加而非序列拼接。若拼接，两路序列首尾相接会使长度翻倍，破坏预训练语言模型的位置预期。三阶段训练已逐步拉近两路表示，相加不会导致表征坍缩，反而保留时间结构，使语言模型在每个时间戳同时看到声音与表情。这种设计以较小的结构改动换取兼容性，但也隐含了强时间对应假设，后文局限将回扣这一点。

### 三阶段训练、时间同步增强与冻结边界

#### 前两阶段的目标与冻结边界

第一阶段为自监督视觉预训练，灵感来自掩蔽自动编码器。给定长度为 \(T\) 的视觉特征序列，随机掩蔽 \(K\) 帧并以可学习掩蔽 token 填充，未掩蔽部分送入视觉编码器得隐表示，再与掩蔽帧拼接送入解码器重建原始序列，目标为最小化掩蔽区均方误差。该阶段在预提取特征而非原始视频上进行，兼顾隐私与算力，也为心电等时序信号留下通用接口。

第二阶段为话语级音视对齐，在两编码器后各加投影层并在时间维池化，得到话语级音频向量与视觉向量。对小批量内 \(N\) 个样本计算相似矩阵除以温度系数，再以交叉熵促使对角线配对正确。本阶段冻结整个音频编码器与视觉编码器下层，仅更新视觉上层，以保留第一阶段表示并防止灾难性遗忘，投影层随之适配。

#### 指令微调、增强与推理执行

下面的三阶段训练示意把每一阶段的输入输出与冻结状态画在 3 个虚线框内，建议从左向右阅读。注意火焰表示可训练，雪花表示冻结，中间阶段顶部 \(h_a\) 与 \(h_v\) 之间的红色虚线是对比目标，右侧阶段顶部直接输出是否抑郁，可对照正文的冻结描述核对箭头走向。

[![原论文 Figure 1：The training scheme of the proposed multimodal LLM for depression detection.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3905d5f932b3/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3905d5f932b3/figure-1.png)

*论文图 1：三阶段训练示意：自监督预训练、话语级对齐与多模态指令微调的冻结分工（原论文 Figure 1）。*

像素左侧框标注自监督视觉预训练，底部为带缺失的点线波形，经视觉编码器与解码器后顶部输出完整波形，两模块均带火焰。中间框标注话语级音视对齐，左右分别为音频与视觉编码器，音频带雪花，视觉带火焰，各经投影与池化后引出 \(h_a\) 与 \(h_v\)，顶部红色双向虚线连接两者。右侧框标注多模态指令微调，底部两编码器均带雪花，中间投影与顶部语言模型均为雪花加火焰，顶部输出是否抑郁，右侧还带有文本图标。

第三阶段为多模态指令微调，将预训练视觉编码器与音频语言模型拼接，以 Low-Rank Adaptation 更新语言模型与模态投影层，两编码器冻结。由于前两阶段已实现时间同步与话语级对齐，融合复杂度大为降低。增强上采用时间戳同步的子对话打乱，要求起止对齐到整数秒，以访问者话语起始、参与者回应结束，每例抑郁样本生成 1,000 个子对话，上限 120 s。推理时在 30 s、75 s 与 120 s 3 种时长下各抽取 200 个子对话投票，原文未披露延迟与显存。

### 双数据集 F1 对比成立的公平性前提与代价

#### 开发集协议与单模态差距

评测以 F1 为主指标，DAIC-WoZ 按 107 例训练、35 例开发与 47 例测试划分，E-DAIC 按 163 例训练、56 例开发与 56 例测试划分，均以 PHQ-8 不低于 10 分界定抑郁。原文遵循已有协议在各自训练集训练，借助已发布金标签在开发集与测试集报告。下面第一张完整表汇总开发集上单模态与多模态的对比，模态列区分文本、音频、视频与组合，阅读时可先看文本与音频的差距，再看融合的增益。

| Modality | Models | F1 |
| --- | --- | --- |
|  | RoBERTa 2022 | 0.602 |
|  | Llama2-7B 2024b | 0.578 |
| Text | Llama2-13B 2024b | 0.636 |
|  | Qwen2-7B 2024 | 0.564 |
|  | GPT4 2024b | 0.571 |
|  | HuBERT 2023 | 0.640 |
|  | WavLM 2023 | 0.720 |
| Audio | SpeechFormer 2022 | 0.694 |
|  | SpeechFormer++ 2023 | 0.709 |
|  | Whisper-v3 2023 | 0.694 |
|  | GSM 2016 | 0.530 |
| Video |  |  |
|  | SSL + CLS | 0.668 |
|  | AudiBERT 2021 | 0.709 |
| A+T | TOAT 2022 | 0.741 |
|  | LSTM 2018 | 0.770 |
|  | C-CNN 2018 | 0.769 |
| A+T+V | ConvBiLSTM 2022 | 0.70* |
|  | Ours w/o MS | 0.789 |
|  | Ours | 0.844 |

在该表展示的全部行中，本文方法 0.844 为 F1 列最高，去除多尺度后 0.789 仍高于同表多模态 LSTM 的 0.770 与 TOAT 的 0.741。音频侧 WavLM 的 0.720 高于多数文本模型，文本侧 Llama2-13B 的 0.636 为文本组内最高，视频侧数值整体偏低。这种跨行趋势说明声学线索信息量较大，而时间戳同步的融合进一步利用了互补性。表内未报告方差与置信区间，星号仅表示 2 位小数精度，本任务为抑郁二分类，无人工听测，F1 为自动指标。

#### 测试集新纪录与规模代价

下面第二张完整表报告两库测试集上与既往最优方法的对比，模态列标明文本、音频与组合，星号同样表示 2 位小数。DAIC-WoZ 与 E-DAIC 各占上下两段，阅读时可分别核对本方法与 HiQuE、MultiDepNet 等强基线的相对位置，并注意模型规模从 13B 降至 7B 的代价变化。

| Dataset | Models | Modality | F1 |
| --- | --- | --- | --- |
|  | GloVe-CNN (Campbell et al., 2022) | Text | 0.68* |
|  | TOAT (Guo et al., 2022) | Audio | 0.647 |
| DAIC-WoZ | EmoAudioNet (Othmani et al., 2021) | Audio | 0.66* |
|  | HiQuE (Jung et al., 2024) | A+T+V | 0.79* |
|  | MultiDepNet (Kumar et al., 2025) | A+T | 0.785 |
|  | Ours | A+T+V | 0.825 |
|  | HiQuE (Jung et al., 2024) | A+T+V | 0.70* |
|  | LLM w/ Facial Feat (Sadeghi et al., 2024) | A+T+V | 0.743 |
| E-DAIC | MultiDepNet (Kumar et al., 2025) | A+T | 0.768 |
|  | MLlm-DR (Zhang et al., 2025) | A+T+V | 0.79* |
|  | Ours | A+T+V | 0.857 |

在 DAIC-WoZ 段，本方法 0.825 高于 HiQuE 的 0.79 星号值与 MultiDepNet 的 0.785。在 E-DAIC 段，本方法 0.857 高于 MLlm-DR 的 0.79 星号值与 MultiDepNet 的 0.768。两段均为各自展示行中的最高值，且底座仅 7B，小于前人 13B 路线。代价是训练需约 90 个 GPU 小时以上，推理需三尺度共 600 个子对话投票，原文未披露延迟与显存，也未报告多次运行的波动与失效案例。

### 模态贡献、基座选择与子对话长度的取舍

#### 大模型对比中的模态归因

下面这张完整表聚焦多模态大模型之间的对比，基座列区分 7B、13B 与是否指令微调，原文注明未使用集成与多尺度推理。阅读时可对比声学地标路线与原生音频路线的差异，并观察去掉音频后性能的变化，这直接对应模态贡献与基座选择的归因问题。

| Model | Base Model | F1 |
| --- | --- | --- |
|  | 7B | 0.545 |
| Acoustic LLM | 7B-Chat | 0.500 |
| (Zhang et al., 2024b) |  |  |
|  | 13B | 0.695 |
|  | 13B-Chat | 0.666 |
| Qwen2-Audio | 7B | 0.650 |
| (Chu et al., 2024) | 7B-Instruct | 0.720 |
|  | 7B | 0.617 |
| Ours w/o audio |  |  |
|  | 7B-Instruct | 0.643 |
|  | 7B | 0.709 |
| Ours |  |  |
|  | 7B-Instruct | 0.789 |

在该表展示范围内，本文 7B-Instruct 的 0.789 为最高，高于 Qwen2-Audio 7B-Instruct 的 0.720 与声学大模型 13B 的 0.695。去掉音频后同为 7B-Instruct 降至 0.643，说明音频缺失会破坏跨模态对齐。该 0.789 与前表无多尺度配置数值一致，可视为同一配置在不同对比中的复现。同时 7B 底座普遍低于 7B-Instruct，表明指令微调在此任务上有增益，与前人声学地标工作中退化现象不同。

#### 子对话长度与访问者话语取舍

下面的折线图对比了两种增强策略随子对话长度的变化，建议先看横纵轴含义，再对比两条曲线的走向。注意蓝色为原文拼写 Orginal 的原始保留策略，橙色为移除访问者话语策略，重点观察 30 s 处的交叉与 120 s 处的峰值差异，这直接支撑后文关于信息取舍的讨论。

[![原论文 Figure 4：The depression detection performance on subdialogue length with or without interviewer’s utterances.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3905d5f932b3/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/3905d5f932b3/figure-4.png)

*论文图 4：子对话长度与是否移除访问者话语的 F1 变化曲线（原论文 Figure 4）。*

像素横轴为最大子对话长度，取 30、60、90、120 与 180，纵轴为 F1 从 0.50 至 0.80。蓝色原始曲线从 30 处约 0.52 缓升至 180 处约 0.62，中间在 120 处略有回落。橙色移除曲线从 30 处约 0.50 低于蓝色，随后陡升至 120 处约 0.79 达峰，再回落至 180 处约 0.71。除 30 s 外橙色全面高于蓝色。短时可完整编码无需截断，删除反而丢视觉，长时超出音频容量后优先保留参与者声音有益，过长则多样性下降易过拟合。

### 时间对应假设、复现核对与临床距离

#### 时间对应的假设边界

框架假设音视之间存在一致的时间对应，话语级对比与逐点相加都依赖该假设。这难以刻画复杂或长程的多模态交互，例如表情延迟于语义的反应或跨话语的情绪累积。原文明确承认该局限，并指出尚未验证同时引入两种以上额外模态的情形，同时接入脑电与心电等生理信号仍是未来方向。视觉侧使用预提取特征而非原始视频，既回应隐私顾虑，也降低计算开销，并为光电容积脉搏波等时间序列留下通用接口，但信息损失仍可能削弱表达能力，尤其当音频缺失打断跨模态协同时刻。为实现对应，音频编码器将 16,000 Hz 波形转为 128 通道梅尔谱，每一帧对应 10 毫秒，再经步幅卷积与平均池化降至每一帧 40 毫秒，视觉编码器镜像该结构，先以一维卷积降至每一记号 20 毫秒，再经变换器层与平均池化对齐至 40 毫秒，两路嵌入以逐点相加融合，避免拼接打乱预训练语言模型的位置编码与序列长度。三阶段分工依次为自监督掩码重构预训练、冻结音频编码器与视觉下层而只更新视觉上层的话语级对比，以及只更新投影层与大语言模型的低秩适配指令微调，逐步缩小跨模态差距。

#### 数据规模与评测口径

两库规模分别为 189 位与 275 位参与者，均为访谈场景，其中前者按 107 位、35 位与 47 位划分训练、开发与测试集，后者按 163 例、56 例与 56 例划分，均以 PHQ-8 不小于 10 判定抑郁，扩展库覆盖人机与自主访谈。原文评测以 F1 分数为主要口径，星号表示原结果仅保留 2 位小数，这限制了细粒度比较。子对话增强虽缓解类别不均，但过长子对话多样性下降的过拟合风险仍未量化，失效案例也未系统披露。增强要求每一段起于访问者话语、止于参与者回应，并将起止取整至整数秒，以调和 16,000 Hz 音频、100 Hz 梅尔谱与每秒 30 帧视频的帧率差异，推理时对每一次完整访谈在 30 秒、75 秒与 120 秒 3 种时长下各取 200 个子对话并以多数投票汇总，兼顾短期与长期线索。长度消融显示，最大长度受限于 30 秒时，完整子对话可被直接编码，剔除访问者轮次反而损失视觉线索而降低表现。超出音频容量后，优先保留参与者语音带来增益。长度过大时增益衰减，与多样性下降有关。

#### 复现条件与使用边界

复现需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文未披露代码仓库与权重下载信息，也未提供可直接运行的系统，附录仅给出超参表、增强算法流程与提示词模板。数据集需经申请获取，属受控访问。模型基于 Qwen2-Audio-7B-Instruct 底座构建，训练使用 2 张 NVIDIA H200，全流程约 90 个 GPU 小时以上，其中视觉预训练约 40 小时，话语级对齐约 20 小时，多模态指令微调约 30 小时，并采用早停，硬件门槛较高。对齐阶段冻结音频编码器与视觉下层，仅更新视觉上层，以保持稳定并防止灾难性遗忘。优化采用 AdamW 优化器，开启 TensorFloat32 计算并以 BFloat16 自动混合精度训练，指令微调阶段对大语言模型与投影层采用 4 比特量化低秩适配压缩，以减少显存占用。增强阶段以 120 秒为上限，为每个抑郁样本生成 1,000 个子对话，要求起于访问者话语、止于参与者回应，并以整数秒边界对齐转录、音频与视觉。提示词采用对话模板，统一要求结合转录与音频判断是否抑郁，视觉嵌入直接叠加而不改结构，因此不单独提及视觉。方法仅面向研究，不可用于临床诊断、治疗或干预，大模型固有的幻觉、偏见与有害输出风险依然存在，使用需遵守数据许可与伦理约束。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频重采样至 16 kHz，128 通道梅尔谱每帧 10 ms，经步进卷积与平均池化后每帧对应 40 ms；视觉特征重采样对齐后经步进降至每 token 对应 20 ms，再池化至 40 ms，与音频严格时间戳同步；推理采用 30 s、75 s 与 120 s 三种尺度子对话
- **训练与评测数据**：DAIC-WoZ 共 189 位参与者，划分为 107 例训练、35 例开发与 47 例测试；E-DAIC 共 275 位参与者，划分为 163 例训练、56 例开发与 56 例测试；两库均含访谈音频、转录文本与派生视觉特征，以 PHQ-8 不低于 10 分界定抑郁；增强阶段每例抑郁样本生成 1,000 个子对话，上限 120 s
- **算力与训练耗时**：基于 Qwen2-Audio-7B-Instruct 构建，使用 2 张 NVIDIA H200 GPU 训练，全流程约 90 个 GPU 小时以上，其中视觉自监督预训练约 40 小时，话语级音视对齐约 20 小时，多模态指令微调约 30 小时；开启 TensorFloat32 与 BFloat16 混合精度
- **核心超参数与配置**：优化器为 AdamW，三阶段学习率分别为 1.5e-4、1e-6 与 3e-6，批大小分别为 128、64 与 8，梯度累积步数分别为 8、16 与 8，训练轮数分别为 50、20 与 3；最终阶段采用 QLoRA 对语言模型与投影层做低秩适配，基座压缩至 4 位精度
- **推理速度与部署开销**：训练用子对话推理用多尺度滑窗，每段完整访谈在 30 s、75 s 与 120 s 三种时长下各抽取 200 个子对话，相邻重叠按谈话长度动态调整，三种尺度分别投票后再多数投票；原文未披露 RTF、首 token 延迟与显存峰值
- **开源产物与协议状态**：原文未披露代码仓库、权重下载与可直接运行系统的公开信息；数据集 DAIC-WoZ 与 E-DAIC 需经申请获取，论文给出申请地址，属受控访问；附录给出超参表、增强算法与提示词模板，可供复现核对
- **附录与补充材料要点**：附录汇总三阶段超参表，给出时间同步增强算法流程，要求子对话起止对齐到整数秒且以访问者话语起始、参与者回应结束；另给出指令微调系统提示词模板，训练细节含 QLoRA 与早停策略

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.4/10 | 技术严谨 6.3/10 | 实验充分 7.3/10 | 清晰度 5.6/10 | 影响力 5.8/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.211`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.211/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.211.pdf)
- DOI：`10.18653/v1/2026.findings-aacl.211`
- Track：Findings of AACL 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在DAIC-WoZ测试集以0.825超越HiQuE的0.79，在E-DAIC以0.857超越MLlm-DR的0.79实现双基准最高。

- 核心优势：开发集上完成文本0.564到音频0.720再到视觉0.789及多尺度0.844的直接模态与策略消融链条。

- 主要短板：仅以F1为指标未报告精确率召回率AUC或置信区间且测试集仅47人与56人缺乏统计检验支撑。

- 主要短板：原文将未掩码序列记为R^{K×d}而隐表示记为R^{T-K×d}存在字面算术出入且原文未作解释说明。

- 主要短板：逐元素相加与拼接缺乏直接对照数值且声称可迁移至其他音频基座与生理信号但无任何实证支撑。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
