---
title: "A Systematic Study of Long-Context Streaming Audiovisual Memory Representations for Embodied Agents"
date: 2026-12-31
draft: false
tags: [音视频问答, 评测协议, 流式处理, 长上下文, LoRA]
categories: [论文速递]
description: "本文统一比较四类流式视听记忆在准确率、保持、更新可塑性、强化、存储和读写时延上的取舍，并用写入淘汰、读取选择与低秩适配提升隐式记忆的保持与部分准确率，但实时读取问题尚未解决。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.47401"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长时流式视听记忆的表征取舍与保持改进"
paper_digest_original_title: "A Systematic Study of Long-Context Streaming Audiovisual Memory Representations for Embodied Agents"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.47401v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.47401v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.47401v1.pdf"
paper_digest_version_manifest_sha256: "e1d0a27d43d1a57c4ee111d9cdf28f18b7f86e97e46f919c6cc17034822e61be"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.long-context","label":"长上下文"},{"facet":"method","id":"method.lora","label":"LoRA"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文统一比较四类流式视听记忆在准确率、保持、更新可塑性、强化、存储和读写时延上的取舍，并用写入淘汰、读取选择与低秩适配提升隐式记忆的保持与部分准确率，但实时读取问题尚未解决。"
paper_digest_reader_sections: [{"heading":"长时流式视听记忆的容量、时延与未知问题瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四类记忆表征与写入、读取闭环","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从分段写入到问题条件读取的实际数据流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"读选择器、LoRA 适配器与测试时写入的训练边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"总体准确率与写入、读取成本的分化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"长时保持、偏好修订与重复强化的保真表现","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"隐式记忆的瓶颈定位与三项定向修补","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现缺口与部署选择","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haochen Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Sachit Mahajan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Omid Alizadeh"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Richard Kim"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yonatan Bisk"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Luca Carlone"}]
paper_digest_abstract_sha256: "9946ad26a0f59e54aa0d8575014690660d0735185fe44f036499ce6b07586870"
paper_digest_sidecars: {"citation.bib":{"sha256":"03358a7c093e8ca1ad8c4836dc79f41bcf04861280a97accb3cfa8b8b63b4436","url":"/audio-research-portal/client/papers/2026-12-31/2612-47401/citation.bib"},"citation.json":{"sha256":"e640da420a5486732e7c11cbebf592f079f829d04b2ec025ffe89550a3170602","url":"/audio-research-portal/client/papers/2026-12-31/2612-47401/citation.json"},"citation.ris":{"sha256":"228e4df1ed9de7b32245f8dc2e9eb5b42bd58cb158bf4fb29f2a1725d7e5876d","url":"/audio-research-portal/client/papers/2026-12-31/2612-47401/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ae3b6bde25ea2b957397889ef465bdab8b18172c738c12ac72e64e186ecb6a1c","url":"/audio-research-portal/client/papers/2026-12-31/2612-47401/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "d49a318ac2eae2966614bdecde5443b77377602fb06d33a8289498db146bbf34"
paper_digest_api_reader_plan_sha256: "779cecbe6d24dfcbef06c2bf573bc1950ef205fafa95980d2623db80e0ecb22e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "969ac0793612322218cee42fd7a187b37137e5c602bf36d14cd3224df93cad38"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6a518d36d0f1c8dfdbff361a2f5e1ab87a7c302eed93c48862f226be8ad5d215"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "42262632367d7851e5de057ead5c040855f9fb6d3b784bf14f9f811ce01d832e"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8f01bcea3d3c9efd43e5af479c862d81c9240f837bfd184c4f5ab1d24fc33ef8"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 长时流式视听记忆的表征取舍与保持改进

> 英文题目：*[A Systematic Study of Long-Context Streaming Audiovisual Memory Representations for Embodied Agents](https://arxiv.org/abs/2612.47401v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio) → [长上下文](/audio-research-portal/papers/?concept=setting.long-context)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.0/10 | 清晰度 5.5/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Haochen Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Sachit Mahajan：机构信息未能从 arXiv PDF 文本可靠映射
- Omid Alizadeh：机构信息未能从 arXiv PDF 文本可靠映射
- Richard Kim：机构信息未能从 arXiv PDF 文本可靠映射
- Yonatan Bisk：机构信息未能从 arXiv PDF 文本可靠映射
- Luca Carlone：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 论文面向连续运行的具身智能体，研究如何把按片段到达的音视频流写成可实时更新、可后续查询的持久记忆。输入是音视频流和之后才出现的问题，输出是答案；核心约束是有限存储、不断增长的多模态上下文与查询时延，同时还要在干扰内容之后保留证据、覆盖细粒度信息修改并利用重复。作者指出，既有记忆研究常只比较一两项指标，或在完整上下文的非流式设置下评估，因而难以判断不同表示的真实取舍。

**方法架构：** 论文把记忆表示分为隐式、显式非结构化（摘要中亦称 raw）、显式结构化和混合四类，并定义准确率、保持、可塑性、强化、存储规模、写入时延和读取时延七个关键指标。每个系统都按与问题无关的写入阶段和依赖问题的读取阶段拆分；保持探针考察证据出现后延迟 10、20、30、40 min 的回忆，可塑性使用合成偏好修订对话，强化按重复次数 1 至 5 测量准确率。案例以 Video-SALMONN S 为对象：写入时用测试时梯度更新外部快速权重多层感知机，把音视频词元写入 32K 缓冲并按余弦相似度合并，读取时由问题—记忆注意力从缓冲选取 4K 词元；改进包括为较旧词元留出额度、用轻量线性评分器替换一半 4K 选择，以及在回答视觉语言模型上加入 43.6M 参数的低秩适配（LoRA）增量。

**主要证据：** 在 117 道最长 MMOU-mini 视频题上，默认 4K 读取为 44.4，Oracle 读取为 59.8，只给证据片段的 Oracle 裁剪为 70.1，论文据此把主要损失指向查询相关选词与干扰语境；40 min 证据延迟时，默认淘汰可令最多 72% 的相关证据词元不再保留，优先保留旧词元可保留 96%。完整改进在 MMOU-mini 上把准确率由 54.0 提高到 60.7（\(p<10^{-33}\)），在 TraceAV-Bench 由 58.3 提高到 61.5（\(p<10^{-4}\)），M3-Bench-robot 则由 41.2 变为 41.0（\(p=0.9\)）。保持探针中，40 min 后初始答对者仍答对的比例由 69.2% 提高到 83.1%；相对默认方法，最多增加 10% 写入时间、30% 读取时间、2% 峰值 GPU 显存和 87 MB 适配器权重。

**边界与深读：** 这些结果来自给定片段粒度、每道问题从零构建并读取记忆的离线评测，不能直接外推为多天机器人在线部署。候选系统使用不同视觉、语音或回答主干以及不同写入机制，类别的整体差异不能全部归因于记忆表示；改进又把“写入＋选择器”和“读取适配器”成组报告，单项贡献未被拆开。所给摘录还显示正文与表 2、表 3 对强化最高增益及 Oracle 读取增益存在字面不一致，阅读时应回到原始对照行和分母。偏好更新数据为合成头像与文本到语音对话，保持实验只到 40 min，且可见材料未给出代码、权重或探针视频获取方式，适合作为系统选型与后续消融的起点。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 长时流式视听记忆的容量、时延与未知问题瓶颈

家庭机器人和常驻助手需要在数小时乃至数天中持续接收视频、语音与环境声，并在事后回答事先未知的问题，例如某件物品何时被移动、某人后来改了什么偏好。对长度为 \(T\) 的视听流 \(x_{1:T}\)，系统在流到达时先把与当前问题无关的信息写入持久记忆 \(m_T\)，等问题 \(q\) 出现后再读取相关证据并生成答案。原文把前者称为写入阶段，把检索、问题词元预填和生成等依赖问题的计算称为读取阶段；在线摄入要求写入耗时小于或等于新到片段的时长，使系统跟得上输入。

全上下文方法把原始流直接送入多模态语言模型，省去显式记忆结构，同时受上下文窗口和存储约束。原文按每秒 90 个词元的视频输入估算，32K 窗口覆盖约 6 分钟，65K 约 12 分钟，128K 约 24 分钟，1M 约 194 分钟；最大专有模型的覆盖范围约 3 小时，之后需要压缩。原始 720p、每秒 30 帧视频在不压缩时每分钟可达数 GB，经重新编码后，存储 60 至 70 分钟视频也可能超过恒定记忆方案；实际部署时程可延续数天至数周。

只报告问答准确率会掩盖对象差异：同为保留 60 分钟记忆，参数化压缩、逐段转写追加、关系图与向量索引在存储增长、写入成本、抗延迟衰减和更新偏好上的表现各有不同。本文因此把已有方法分为隐式、显式非结构化、显式结构化和混合四类，并以准确率、保持、偏好修订可塑性、重复强化以及存储、写入时延、读取时延七个轴统一评测。这里的语音承担提供问答证据的角色，方法通过 Whisper 转写或原始音视频编码进入记忆，评价目标落在回答是否正确；双人对话探针按说话者建立的偏好线程记录建立与修订时刻，在指定时刻发出问题，按时间标明谁在何时说话的说话人分离标注位于任务目标之外。

因此核心问题在于：在问题未知、数据持续到达的条件下，哪种记忆形态能在保真与成本间形成可用组合。本文既做跨方法系统比较，也以表现最均衡的隐式记忆为例定位保持衰减，再检验只改写入淘汰、读取选择与回答适配三处能否提高保持；后文数字均来自同一评测协议，各数据集、分母与硬件条件在对应位置分别标明，阅读时按各自口径。

### 四类记忆表征与写入、读取闭环

形式化地，任一记忆系统面对分段到达的视听流 \(x_{1:T}\)，在每个片段结束时产生查询无关的记忆状态 \(m_t\)，并在时刻 \(t_q\) 接收到问题 \(q\)。七项指标由此分成两类：存储规模 \(S(T)\)、写入时延和读取时延衡量效率；准确率、保持、可塑性即偏好修订和强化衡量保真。全上下文模型把整段流留到读取时计算，写入时延记为零，整次前向计入读取；隐式方法把记忆压入参数或键值（KV）缓存，显式方法保留可人工映射的文本、图像或关系结构，混合方法同时保留多种记忆库并由代理式编排选择。

检索和融合承担不同动作。TextMemory 把带时间戳字幕和转写直接追加，读取时让语言模型面对整份记录；ReMA 先用向量索引检索片段，再检查原始视频并生成；Light-Omni 检索前 \(k\) 个多级字幕片段；M3-Agent 搜索实体关系图。这些步骤取回候选证据；候选与问题词元、原始片段共同进入回答模型并影响输出，这一步构成融合。隐式记忆把候选选择内置在问题条件注意力中，直接从压缩缓存选取词元，检索与融合在同一个模型前向中完成，选错对象表现为词元选择偏差。

下面的总览图把连续视听观测、四类记忆形态和事后问题放在同一条时间线上，并在右上角并列准确率、保持、可塑性、强化与存储、读取、写入时延七轴画像。观察流中的语音、提示音和静默画面变化都可能在数小时后成为证据，问题则在记忆形成之后才发出；图用于交代对象关系，具体分段长度、读写顺序和实际实现将在下节展开。

![原论文 Figure 1：Embodied agents need to form memories of long-context, streaming, and multi-modal data, to support…](/audio-research-portal/images/papers/2612.47401/figure-1-0f186ab0e1edc2df.png)

*论文图 1：连续视听流写入四类记忆并由问题触发读取的总体结构（原论文 Figure 1）。*

观测流从 \(t_1\) 的语音与画面到 \(t_N\) 的物体位置变化，先写入参数化权重、帧与字幕、关系结构或文本加向量库，再由“杯子放到哪里” 这类问题触发读取。四类记忆块分别展示参数权重、帧和字幕、场景图以及文本加向量库，箭头表示在线写入与读取方向；右侧雷达把七个轴放在同一张图上，各轴为相对比较量，后面的结论以具体表格、曲线和协议为准。

### 从分段写入到问题条件读取的实际数据流

#### 写入粒度与信号规格

跨方法的底层音频规格由各方法原配置承载，原文给出方法级分段长度、缓存预算与读取规模。唯一以 1 秒为写入粒度的是 SimpleStream：它每秒更新一次，并以每秒 1 帧保留最近 4 帧，记忆写入集中在最近的有限画面窗口，其表中主干只列 Qwen3-VL-8B。其他方法分别每 10 秒（TextMemory、Gated VL Buffer）、30 秒（M3-Agent）、不超过 30 秒（Light-Omni）、64 秒（Video-SALMONN S、OmniMem）或 300 秒（ReMA）形成一次记忆更新；在这之前，1 秒新数据先留在当前分段内。

音频分支的去向依方法而异。TextMemory 与 Gated VL Buffer 等借助 Whisper 把语音转成带时间戳转写或字幕，再与视觉关键帧共同写入；OmniMem 与 Qwen 全上下文模型按各自编码器处理音视频输入；SimpleStream 的记忆只含最近帧。波形采样率、声道数、短时窗、跳步、音频特征维度、码本大小和每秒音频词元数属于编码器内部配置，原文的方法级说明只给到上述分段与预算。可确认的规模量级出现在 Video-SALMONN S 的缓存与读取：32K 个编码后音视频词元作为固定预算，问题出现时从中选 4K 个送入回答模型；32K 与 4K 沿用原文预算记法。

#### 选择、检索和融合的边界

写入后的选择、检索和融合各有处理对象。Video-SALMONN S 默认按问题到记忆的注意力从固定缓存选 4K，OmniMem 在压缩 KV 缓存上生成；TextMemory 读取整份字幕日志；ReMA 先从向量索引找字幕片段，再检查原始视频片段；Light-Omni 取前 \(k\) 个多级字幕；M3-Agent 迭代搜索实体与事件节点后再生成。

这些动作可以分成两步：向量检索或图搜索取回时间片段、字幕或节点，回答阶段再由视觉语言模型或大语言模型把返回证据与问题一起融合并生成答案。隐式系统把候选选择放进模型内部，问题条件注意力直接给压缩记忆词元加权，再由回答模型生成；同样的选择错误会表现为词元选择偏差，而显式检索中的同类错误会落到整段时间或节点上。就音频记忆研究而言，转写路线先把语音压成语义文本，原始 Omni 路线保留声学信息并增加上下文词元；两条路线的共同评价目标是问答准确率，声学重建质量位于该目标之外。

### 读选择器、LoRA 适配器与测试时写入的训练边界

#### 测试时写入与读选择器

Video-SALMONN S 在静态编码之外还执行流式写入：视觉词元经外部快速权重多层感知机（MLP），写入时按测试时训练（TTT）做梯度步，再与音视频词元进入 32K 缓存，缓冲溢出时用余弦相似度淘汰。这里 TTT 的梯度发生在流式写入端，用于更新每条流自己的快速权重；这一过程与扩散模型的反向去噪采样、从未来时间倒采样分属不同机制。

改进保留原回答主干，只动三处。写入端先用固定 256 维随机投影计算每个词元与更早词元的最大余弦相似度，把相似度最高的 30% 视为重复；缓存溢出时为最旧词元预留 87.5% 的预算，减少旧证据反复与较新内容竞争而被淘汰。读取端做两遍：第一遍记录问题查询与缓存键在 12 层、每层 32 个头上的最大与平均余弦相似度，汇成每个词元 768 维特征；再接一个线性评分器，并按 1、5、15、45 秒做时间平滑，总参数 774 个。评分器从零训练，以标注证据窗为目标做二元交叉熵，共 13,299 个问题窗、550 个留出窗，训练 2 个轮次，学习率 \(10^{-3}\)，余弦衰减。

最终读取时，默认注意力分数保留 2K 个词元，学习评分器在余下词元中再取 2K 个，合计 4K 送入回答模型。第三个改动是给回答模型加低秩适配（LoRA）：秩 16、\(\alpha=32\)，共 43.6M 可训练参数，在 Video-SALMONN S 原有权重上训练。训练数据为 16,743 个问题、1,342 条拼接长流、共 1,100 小时，来源含 CinePile、ActivityNet、NExT-QA、Charades 与 YouCook2；MMOU、TraceAV-Bench 与 M3-Bench-robot 均位于训练集之外。数据以 10 选项选择题、4 选项选择题与开放题约 34/33/33 混合并在每步重采样，10 选项题按 0.5 概率置换选项，读取预算按 0.6 概率变化，困难干扰词元替换按 0.5 概率执行并替换非证据词元的 12.5%。适配器权重的公开状态仍待确认。

适配器用学习率 \(5\times10^{-5}\)、余弦衰减、20 步预热、800 步计划和梯度累积 8 训练，有效批量大小为 8 个问题；报告的是第 400 步，即见过 3,200 个问题、约 0.19 个轮次，单块 H100（80 GB）上约用 7 小时。原文对优化器名称与问答训练的具体损失函数只给到方法级说明，现有复现参数以所列学习率、调度、批量和步数为准。梯度更新集中在新增评分器与 LoRA 适配器，Whisper 与编码器的状态按原文描述保持原位；基础 TTT 快速权重仍按流在写入时更新。

### 总体准确率与写入、读取成本的分化

#### 评测协议、未答与分母

结果以 MMOU-mini（2,841 段视频、5,000 题，视频最长 59.8 分钟）、TraceAV-Bench（578 段视频、2,200 题，最长 140 分钟）和 M3-Bench-robot（100 段视频、1,276 道开放题）为主；保持、强化与偏好修订另用探针。各方法按各自发布配置、检查点、提示、解析器和预算运行，遇专有语言模型时统一换成本地 Qwen3-VL-8B，提示不变；开放式 M3 答案由本地 Qwen3-8B 判分。未作答、内存不足（OOM）、超时或解析失败一律计错，准确率分母取该基准全部问题。每题都从流开头重建记忆并从头读取，问题之间各自独立；各基准准确率按全部问题合并计分。后文类别雷达先按方法极差归一化，再在类别内取方法均值，那属于画像汇总。

硬件除特别说明外为单块 NVIDIA L40S（48 GB）、批量大小 1；M3-Agent 的推理大模型需两块 L40S，案例与改进方法使用双 H100（80 GB）节点。解码方面，ReMA 和 M3-Agent 保留发布采样（温度 0.6，M3-Agent 另有核采样阈值 0.95 与候选截断 20），其余方法为贪心解码，Gemini 3.8 Flash 用温度 0。所有指标限于问答正确率、存储与墙钟时延，指向音视频证据保真和运行效率。

#### 总体准确率

总体准确率如下面 3 个并列子图，从左到右依次对应 MMOU-mini、TraceAV-Bench 与 M3-Bench-robot。纵轴都是百分比准确率，左起为各种流式记忆方法，虚线右侧依次为全上下文 Qwen2.5-Omni-7B、Qwen3-Omni-30B 与 Gemini 3.8 Flash；每根柱上的数字已写在图内。读图时要把部署条件一并看：全上下文模型把整段流放入问题上下文，成本记在读取端；流式系统必须在线写记忆。

![原论文 Figure 2：Accuracy over (a) MMOU-mini, (b) TraceAVBench, and (c) M3-Bench-robot.](/audio-research-portal/images/papers/2612.47401/figure-2-0672bc621f99c11f.png)

*论文图 2：三个长时视听问答基准上的总体准确率对比，右侧为全上下文模型（原论文 Figure 2）。*

逐基准看，MMOU-mini 的流式方法中 Video-SALMONN S 为 53.9%，OmniMem 为 49.8%；TraceAV-Bench 上 OmniMem 为 59.2%、Video-SALMONN S 为 58.0%；M3-Bench-robot 上 OmniMem 为 42.3%、Video-SALMONN S 为 41.2%。流式方法在这三个基准上均低于 60%。全上下文一侧，Qwen3-Omni-30B 分别为 57.7%、61.5%、44.7%，Qwen2.5-Omni-7B 为 38.1%、49.7%、35.8%；Gemini 3.8 Flash 分别达到 92.4%、68.4%、66.5%，在 3 个子图中均为最高，在与流式最高值比较时，TraceAV-Bench 的差距为 9.2 个百分点，小于 MMOU-mini 的 38.5 个百分点和 M3-Bench-robot 的 24.2 个百分点。柱图为点估计；M3-Agent 在最长 TraceAV-Bench 视频上出现挂起，未答计错后覆盖下降，存储曲线对该部分作外推。

#### 存储与读写时延

存储规模 \(S(T)\) 统计查询时持久记忆字节数，冻结模型权重另计。原文指出 Video-SALMONN S、OmniMem 与 SimpleStream 保持恒定，其他系统随流长近似线性增长；TextMemory 与 Gated VL Buffer 因不断追加而持续恶化，M3-Agent 的实体图在身份重复出现时增长较慢。隐式缓存或参数记忆在较短流上可能更大，在 20 至 30 分钟之后常显示较好的扩展性。峰值显存与写入记忆大小属于不同指标：隐式方法可能在剪枝前编码整段视频，故显存随输入增长。

时延方面，写入曲线几乎都随输入线性增加，SimpleStream 增长较慢；混合与显式结构化方法明显最高，Light-Omni 处理 10 分钟观测最长约需 15 分钟。按写入耗时小于或等于输入片段时长这一在线判据，原文报告除 Light-Omni 与 M3-Agent 外其余方法均达到门槛。读取端中，M3-Agent 与 ReMA 在 10 至 80 秒间变化，即使上下文增长时扩展较好仍很慢；固定大小的隐式缓存也会因查询时要纳入更多输入词元而抬高读取时间。多数其余方法在上下文不超过 60 分钟时低于约 10 秒，与约 1 秒的用户期望仍有明显距离。原文引用机器人交互研究称超过 2.5 至 3 秒后满意度明显下降；Gemini 应用接口的中位查询时延为 11.2 秒、19.8 秒、20.6 秒，原文将接口查询时延单列，本地方法保留读写拆分评测。

### 长时保持、偏好修订与重复强化的保真表现

#### 保持探针的原始与条件口径

采用主动延迟探针，在自然视频长度之外另行构造延迟条件：在 MMOU-mini 随机取 800 题，把流在证据后 0、10、20、30、40 分钟处截断；过短的流用同视频证据窗外的 2 分钟片段随机补足，使每个延迟都有观测。保留率 \(R(\tau)\) 以证据刚出现时已答对的题为条件分母，再看其中到延迟 \(\tau\) 仍答对的比例；原始准确率以全部题在延迟处的作答为分母，两者分别报告。

下面曲线画原始准确率，即每方法在自身完整探针题上的正确比例随延迟的变化；条件保留率则以 0 分钟答对者为 100% 基准。各方法起点不同，曲线高度要结合起点比较；终点还要与延迟 0 分钟和条件保留率一并解释。图例中的 Qwen 为全上下文对照，SimpleStream 只保留近期窗口，其余曲线对应各流式记忆方法。

![原论文 Figure 23：800-question retention probe on MMOU-mini plotted with the raw accuracy at each delay bin.](/audio-research-portal/images/papers/2612.47401/figure-22-0f85e210fd4706ae.png)

*论文图 22：800 题保持探针在不同延迟下的原始准确率（原论文 Figure 23）。*

从条件口径看，原文报告所有方法从约 10 分钟延迟即开始下降，SimpleStream 下降最快；TextMemory 与 Gated VL Buffer 因持续追加上下文保持相对较好，Video-SALMONN S、OmniMem 等隐式缓存在条件分母下下降更明显。原始曲线上，延迟 0 分钟处 Qwen3-Omni-30B 的准确率最高，随后随干扰上下文增长而回落，显示全长上下文同样受读取干扰影响；各曲线起点不同，比较时以各自起点为参照，图中给出点估计。

#### 偏好修订可塑性

偏好修订探针来自简化 PersonaMem：118 段双人对话视频共 437 个偏好线程，由合成头像以文本转语音发声；每个线程先由说话者建立偏好，随后以替换、增加或删除更新。评测分别在刚建立后、刚更新后和视频末尾提问同一选择题，正确选项依次取旧状态、新状态和新状态，选项在每次探测时打乱。报告先保留建立后答对的线程，3 个点的分母受初始条件约束；该测试按线程级问答计分。

下面折线的全部起点都是 100%，因为统计只保留建立后答对的线程；它反映条件正确率，并与总体准确率分开看。横轴为建立后、更新后与视频结束 3 个探针点，纵轴为条件正确率；高位组在更新后回落，到结束时恢复程度因方法而异，紫三角的 M3-Agent 处于最低位，橙红菱形等高位曲线在末端回到较高水平。

![原论文 Figure 7：Plasticity. QA accuracy before, right after, and farther after a fine-grained information update.](/audio-research-portal/images/papers/2612.47401/figure-7-bf46363b2da50128.png)

*论文图 7：细粒度信息更新前后条件准确率变化（原论文 Figure 7）。*

更新刚发生时，多数高位方法从条件 100% 回落，原文概括为约 20% 的即时信息损失；低位方法回落更大，M3-Agent 在更新后和视频末尾均为所有曲线最低，两个时点都低于 20%。到视频结束，部分方法能把新状态重新答对；原文指出低位组中的 Qwen2.5-Omni-7B、SimpleStream、ReMA 与 M3-Agent 对这类细粒度更新反映有限；Qwen3-Omni-30B 属于高位组，Post-update 约 80%、End 约 100%，与其他高位方法一样恢复。该测试覆盖偏好更新；物体位置变更或长期并发变更由相应探针另行验证。

#### 重复强化

强化测试把同一子集的视频重复 \(n\) 次并反复问同一题，\(n\) 取 1 至 5。表中列的是从 \(n=1\) 到 \(n=5\) 的准确率变化，单位为百分点；正值表示提高，负值表示下降。该列记录相对基线的差值，第 5 次单独准确率与相对于人类记忆的保留率属于另外的指标。该探针检查冗余重复能否被系统转成更稳固的记忆，并与简单增加可看帧数区分。

| Method | ∆Accuracy (n = 5) |
| --- | --- |
| Video-SALMONN S | +3.9 |
| OmniMem | +1.0 |
| TextMemory | +1.0 |
| Gated VL Buffer | +3.0 |
| SimpleStream | +1.0 |
| Qwen2.5-Omni-7B | −8.8 |
| Qwen3-Omni-30B | +3.6 |
| M3-Agent | +3.0 |
| ReMA | +4.2 |
| Light-Omni | +2.5 |

逐行核对可见，ReMA 的 +4.2 个百分点为本表最大正变化，Video-SALMONN S 为 +3.9 个百分点，Qwen3-Omni-30B 为 +3.6 个百分点；Qwen2.5-Omni-7B 为负值 −8.8 个百分点，其余方法在 +1.0 至 +3.0 个百分点之间。原文正文另称 Video-SALMONN S 的重复增益最高，同页表格则给出 ReMA +4.2 高于 +3.9，阅读时保留表格数值并留意这句正文表述。原文把总体模式归因于相似度门控或剪枝删掉冗余；行级样本数与置信区间在现有表中以点估计呈现，不同重复次数的显著性留待补充，小幅正值宜按初步观察解读。

### 隐式记忆的瓶颈定位与三项定向修补

#### 理论上限拆分编码、淘汰与读取损失

案例只在 MMOU-mini 最长的 117 段视频上分析 Video-SALMONN S。系统分为三层：编码端用测试时训练（TTT）更新快速权重，写入端把音视频词元维持在 32K 缓存并在溢出时淘汰，读取端用问题注意力从缓存取 4K 词元。作者用真实证据区间 \([t_s,t_e]\) 构造理论上限：上限读取保证 4K 输入中含证据词元，上限裁剪则只把证据片段交给模型。

下面表在三列上比较默认 4K 读取、上限读取和仅证据裁剪，并分别开关 TTT。每一行代表逐步去掉一种性能损失，数值是准确率百分比；TTT 打开与关闭在同一行内配对比较，行间差异对应不同的信息条件，开关差值与瓶颈贡献分别读取。表中样本为 117 题，差异结合后面的显著性讨论。

| Read / input | TTT on | TTT off |
| --- | --- | --- |
| Default 4K read | 44.4 | 43.6 |
| Oracle read of the memory | 59.8 | 61.5 |
| Oracle crop (evidence clip only) | 70.1 | 70.9 |

表中默认 4K 在 TTT 开、关分别为 44.4% 与 43.6%，上限读取为 59.8% 与 61.5%，仅证据裁剪为 70.1% 与 70.9%；本表最高值是仅证据裁剪且关闭 TTT 的 70.9%。默认读取换成上限读取时，TTT 开的一列从 44.4% 到 59.8%，字面增加 15.4 个百分点，正文写的是“9.8% 增益”；原文如此报告，表格与正文出现 15.4 对 9.8 的字面出入，原文未解释。仅证据裁剪相对上限读取再增 10.3 个百分点，显示除缓存淘汰外，干扰上下文使问题条件选择更难；TTT 开关的差在 0.8 至 1.7 个百分点内，支持快速权重编码属于次要损失。

另一条证据在淘汰本身：40 分钟证据延迟时，默认余弦淘汰使最高约 72% 的相关证据词元离开缓存；改成优先保留旧词元后可保留 96%，在同一编码与读取器下把准确率下降减少约 8%。保持瓶颈因此同时落在缓存丢弃与读取时的注意力选择两处，后文两项改进分别针对这两处。

#### 固定读取预算与合并效果

固定总读取预算的实验以长 117 题为对象，写入端保持默认；证据行均包含全部约 1.5K 证据词元，剩余预算 \(K\) 分别由默认分数或时间最近词元填满。下表保留 \(K\) 为 1.5K、2K、4K、8K 的表头，以及默认分数、证据加默认分数填充、证据加连续上下文共 3 行；证据加连续上下文在 \(K=1.5K\) 处原表记为“–”，其余展示格均为数值。

| Read | K=1.5K | K=2K | K=4K | K=8K |
| --- | --- | --- | --- | --- |
| Default score (no oracle) | 43.6 | 44.4 | 45.3 | 47.9 |
| Evidence + default-score filler | 55.6 | 54.7 | 51.3 | 50.4 |
| Evidence + contiguous context | – | 59.0 | 56.4 | 57.3 |

在展示格中，无证据保障的默认分数随预算从 1.5K 增到 8K，由 43.6% 升到 47.9%；一旦保证证据已在上下文中，证据加默认填充随预算增大从 55.6% 降到 50.4%，在更多默认分数词元加入时反而下降。证据加连续上下文在 \(K=2K\) 时为 59.0%，到 4K 与 8K 分别为 56.4% 与 57.3%；在本表保留的数值格中，最高值是 \(K=2K\) 的证据加连续上下文 59.0%。这组结果说明在固定总读取预算下，预算大小、证据是否得到保障以及剩余预算的填充方式共同决定准确率。

把三处改动合并后，40 分钟条件保留率从默认的 69.2% 升到 83.1%。3 个主基准的总体准确率按正文配对检验分别为：MMOU-mini 从 54.0% 升到 60.7%，提高 6.7 个百分点（双侧麦克尼马尔检验 \(p<10^{-33}\)）；TraceAV-Bench 从 58.3% 升到 61.5%，提高 3.2 个百分点（\(p<10^{-4}\)）；M3-Bench-robot 从 41.2% 降到 41.0%，差 −0.2 个百分点且 \(p=0.9\)，统计上不显著。正文配对起点 54.0%、58.3% 与总柱图的 53.9%、58.0% 相差 0.1 至 0.3 个百分点；原文将两套数值分别用于配对检验与总览，改进幅度 6.7 和 3.2 个百分点来自配对口径。

代价方面，原文报告完整改进相对 Video-SALMONN S 最多增加 10% 写入时延、30% 读取时延、2% 峰值显存，并多出 87 MB 适配器权重；开放题回答还从中位 9 个词缩短到 3 个词。这些开销仍然存在，读取时延与实时目标仍有距离，作者把更高效、更稳健的检索列为后续工作。

### 适用边界、复现缺口与部署选择

证据边界首先在评测对象：全文用问答准确率、探针正确率、时延和存储衡量记忆，评价目标集中在音视频证据能否在回答时保住，以及系统运行成本；平均意见分（MOS）、听感对比测试、自动语音识别词错率、声学重建和说话人分离错误率均处于该评测目标之外。M3-Bench-robot 的开放题由本地 Qwen3-8B 判分，虽对所有基线用同一判分器，原文对判分器的人机一致性、判分偏差与置信区间只给到判分模型说明；除改进方法给出若干配对 \(p\) 值外，大量横比以点估计呈现。

复现前提集中在已披露的方法级配置。音频采样率、声道、声学前端、每秒词元数、编码器隐藏维度、适配器问答损失和优化器均属于原文信息之外；方法名后的已发布配置虽被引用，现有来源清单只确认论文提及资源，作者资源的归属与可达性仍待确认，因此对外表述限定为论文报告。M3-Agent 会在最长 TraceAV-Bench 视频上挂起，相关存储为外推；Gemini 通过应用接口查询，时延采用接口整体查询时间，与本地读写拆分采用不同测量粒度。

工程选型上，隐式记忆在流式方法中总体准确率较强且存储有界，长延迟保持较弱；显式文本追加保持较好却线性扩大存储；结构化与混合读取可快于线性扩展，但写入和代理循环带来 10 至 80 秒甚至更高的读取代价。全上下文模型准确率高，同时受约 3 小时上下文窗口、原始流存储和 11 至 20 余秒接口时延限制。按写入耗时小于或等于片段时长的在线门槛，Light-Omni 与 M3-Agent 超出要求，因此高保真、低存储和实时读取 3 种目标之间仍存在取舍。

最后，验证范围覆盖最长 140 分钟的视频和最多 40 分钟的人工延迟，距离数天至数周连续部署仍需更长时程验证；所有问题都从流起点重新构建记忆，跨问题共享缓存、并发写入读取与多天漂移处于当前验证范围之外。改进只在 MMOU-mini、TraceAV-Bench、M3-Bench-robot 的准确率及 MMOU-mini 保持上报告，偏好修订、重复强化、能耗和更小硬件上的结果留待后续。更稳妥的结论是：这组方法比较给出不同记忆形态在现有基准上的取舍边界，并把隐式记忆的保持提升到可量化的一步；长期部署仍依赖后续研究。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、声道数、波形窗长、步长、特征维度、码本或每秒音频词元数；不同方法使用 Whisper 转写、原始音视频编码或缓存词元。SimpleStream 以 1 秒为写入粒度并按 1 fps 保留最近 4 帧；TextMemory、Gated VL Buffer 为 10 秒，M3-Agent 为 30 秒，Light-Omni 为不超过 30 秒，Video-SALMONN S、OmniMem 为 64 秒，ReMA 为 300 秒，全上下文模型不分段。原文未报告前瞻延迟、实时因子（RTF）或首音频时延。
- **训练与评测数据**：评测为 MMOU-mini 5,000 题、2,841 段视频，TraceAV-Bench 2,200 题、578 段视频，M3-Bench-robot 1,276 题、100 段视频；保持与强化探针基于 MMOU-mini 800 题，偏好修订来自 118 段双人对话、437 个偏好线程。读选择器用 LLaVA-Video-178K 学术源与 CinePile 的 13,299 个问题窗训练，550 个留出；读适配器用 16,743 题、1,342 条流共 1,100 小时训练，排除上述三个评测集。
- **算力与训练耗时**：常规评测在单块 NVIDIA L40S（48 GB）上以批量大小 1 运行，M3-Agent 的推理大模型使用两块 L40S；案例研究与改进方法在双 NVIDIA H100（80 GB）节点上运行；读适配器报告在单块 H100（80 GB）上约 7 小时完成 400 步。原文未披露能耗或总训练机时。
- **核心超参数与配置**：优化器名称未披露。读选择器训练 2 个轮次，学习率 10 的负 3 次方并余弦衰减；输入为 32 头乘 12 层汇成的 768 维特征，线性评分器共 774 个参数；缓存溢出时预留 87.5% 给最旧词元，重复判定用 256 维投影并取相似度最高 30%。读端保留 2K 默认分与 2K 学习分，合计 4K。LoRA 秩 16、缩放系数 32、43.6M 参数，学习率 5 乘 10 的负 5 次方，余弦衰减，20 步预热，800 步计划，梯度累积 8，报告第 400 步；ReMA 与 M3-Agent 温度 0.6，M3-Agent 另有核采样阈值 0.95、候选截断 20，其余贪心解码，Gemini 温度 0。
- **推理速度与部署开销**：写入判据为写耗时小于或等于输入片段时长；原文称除 Light-Omni 与 M3-Agent 外均满足。读取耗时方面，M3-Agent 与 ReMA 约 10 至 80 秒，多数其余方法在 60 分钟以内低于约 10 秒，但均未达到约 1 秒的对话响应期望；Gemini 应用接口中位查询时延分别为 11.2 秒、19.8 秒和 20.6 秒。改进方法最多增加 10% 写入耗时、30% 读取耗时、2% 峰值显存与 87 MB 适配器权重。原文未报告吞吐。
- **开源产物与协议状态**：论文所述各方法的推理代码与配置、本文适配器权重、训练数据与演示当前是否公开可用，尚无法确认；不能据此认定统一实现包已经公开或可以直接运行。
- **附录与补充材料要点**：所给材料含补充说明：逐题构建并从头读取记忆，不跨问题缓存；未答、内存不足、超时或解析失败按错；M3-Bench-robot 开放式答案由本地 Qwen3-8B 判分。保持探针用 800 题，并把过短流以 2 分钟片段补到 40 分钟；改进比较报告 764 题配对集。补充材料还给出 Gemini 的保持、偏好修订与重复探针、平均查询时延，以及各方法解码设置。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.47401v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将音视频记忆统一拆为写入与读取，并提出七轴指标和四类表示对照，测量框架清晰且可复用。

- 核心优势：在配对问题上报告 MMOU-mini 由 54.0 升至 60.7（p<10^{-33}）、TraceAV-Bench 由 58.3 升至 61.5（p<10^{-4}），保持探针 40 min 由 69.2% 升至 83.1%。

- 核心优势：117 题诊断中 Oracle 裁剪为 70.1 而对默认读取 44.4，40 min 旧词元保留策略可保留 96% 证据词元，为选词与淘汰瓶颈提供直接证据。

- 主要短板：完整改进在 M3-Bench-robot 为 41.2→41.0（p=0.9）未胜出；旧词元额度、线性评分器和 LoRA 仅成组消融，单项作用未隔离。

- 主要短板：不同记忆方法采用不同编码器、回答模型和系统配置，类别均值与排序是整体系统差异，不能归因于记忆表示本身。

- 主要短板：正文关于最高强化增益、所有方法均有增益及 Oracle 读取 9.8% 的表述与表 2、表 3 存在字面算术或口径矛盾，引用时须以原表为准。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
