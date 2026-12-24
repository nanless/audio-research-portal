---
title: "Can Human-Human and Human-Robot Conversation Share a Brain Encoding Model?"
date: 2026-12-23
draft: false
tags: [刺激到脑响应预测, 迁移学习, 多模态学习, 脑信号, 音视频]
categories: [论文速递]
description: "冻结多模态编码器、时间编码器与按参与者区分的读出组成共享模型，可预测人与人（HH）和人与机器人（HR）对话中的血氧水平依赖（BOLD）响应；在伙伴差异较大的语料中，由机器人训练后在 HH 测试的损失大于由 HH 训练后在 HR 测试，伙伴差异主要落在视觉动态，跨语料差异的代价高于伙伴失配，但合并训练没有证明稳定的输入驱动增益，也缺少实时部署与跨任务外推证据。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.34518"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "人与人对话和人与机器人对话能否共享同一个全脑编码模型"
paper_digest_original_title: "Can Human-Human and Human-Robot Conversation Share a Brain Encoding Model?"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.34518v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.34518v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.34518v1.pdf"
paper_digest_version_manifest_sha256: "6c8bff37e25ef2ac0f4dad48fb622ffa5e5cd7e6986d1b2e69d1a2fbd4cdc829"
paper_digest_primary_task: "刺激到脑响应预测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.brain-response-encoding","label":"刺激到脑响应预测"},{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.neural","label":"脑信号"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "迁移学习"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "冻结多模态编码器、时间编码器与按参与者区分的读出组成共享模型，可预测人与人（HH）和人与机器人（HR）对话中的血氧水平依赖（BOLD）响应；在伙伴差异较大的语料中，由机器人训练后在 HH 测试的损失大于由 HH 训练后在 HR 测试，伙伴差异主要落在视觉动态，跨语料差异的代价高于伙伴失配，但合并训练没有证明稳定的输入驱动增益，也缺少实时部署与跨任务外推证据。"
paper_digest_reader_sections: [{"heading":"连续对话的脑活动预测为何不能只看伙伴类别","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结多模态表征、时间编码器与条件读出的适配结构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 s 对话采样点到 20,484 个皮层顶点的张量去向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界、参与者身份与五折验证的训练约束","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"伙伴迁移的强弱、输入动态与跨数据集代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"零输入控制与四路通道归因能隔离什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"迁移结论的适用范围、复现缺口与部署边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KTH Royal Institute of Technology, Stockholm, Sweden"],"name":"Ricardo Santana"},{"affiliations":["KTH Royal Institute of Technology, Stockholm, Sweden"],"name":"Ekaterina Torubarova"},{"affiliations":["Stockholm University, Stockholm, Sweden"],"name":"Julia Uddén"},{"affiliations":["KTH Royal Institute of Technology, Stockholm, Sweden"],"name":"Andre Pereira"}]
paper_digest_abstract_sha256: "57338d6a358a6e517c1e1448a919d45f1fe86cb3ef95344f1f2b72e097fdff83"
paper_digest_sidecars: {"citation.bib":{"sha256":"709486350765107675a7c9119fd6bffb0beded37ed102ba0bc7b32659f723444","url":"/audio-research-portal/client/papers/2026-12-23/2612-34518/citation.bib"},"citation.json":{"sha256":"cf5a1d19b05612413f7af399b0117687853fb9471ac68e3ddc3aac4561411ba0","url":"/audio-research-portal/client/papers/2026-12-23/2612-34518/citation.json"},"citation.ris":{"sha256":"54795c066657d9d443ac568e0db72e2b715499e0f703a3191232a00adfa782f5","url":"/audio-research-portal/client/papers/2026-12-23/2612-34518/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cad19d0d8237288ea4e1110f942b4158f47dad801733d78252f08bcd57e6eb76","url":"/audio-research-portal/client/papers/2026-12-23/2612-34518/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bbf1d9a4ed55d383681099be2ff56e2f6cb9ee31de9460d123b6d7aeda42c88d"
paper_digest_api_reader_plan_sha256: "5fe20ffa8c5bb82535cc3554e7b61feb8ec8371a39c536b083018b7c009844d0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "50123aa0550ad281c1b6bbe171628829089dddd2c49129e456b390fb7374c241"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b19b17827e4b94949f0dddaa21b27386dec298dea7fb3f7241a886307374f5fe"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "59d4e040c90932daa29db7023b710a89c3509a0d116378e08f750186e4a97e10"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5865b0f7eaf552ffeea6817a220978853f95b65f11b42e0ce243821c453ccf05"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 人与人对话和人与机器人对话能否共享同一个全脑编码模型

> 英文题目：*[Can Human-Human and Human-Robot Conversation Share a Brain Encoding Model?](https://arxiv.org/abs/2612.34518v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[刺激到脑响应预测](/audio-research-portal/papers/?concept=task.brain-response-encoding)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[脑信号](/audio-research-portal/papers/?concept=signal.neural)；[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.9/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 7.1/10 | 清晰度 7.1/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Ricardo Santana：KTH Royal Institute of Technology, Stockholm, Sweden
- Ekaterina Torubarova：KTH Royal Institute of Technology, Stockholm, Sweden
- Julia Uddén：Stockholm University, Stockholm, Sweden
- Andre Pereira：KTH Royal Institute of Technology, Stockholm, Sweden

## 📌 核心摘要

**问题与瓶颈：** 研究目标是从持续对话的多模态记录预测扫描者全脑血氧水平依赖（blood-oxygen-level-dependent，BOLD）响应，而不是判断伙伴类别或识别情绪、意图。输入包括两名说话人的语音、伙伴单向视频与转写文本；TRIBE 类全脑编码模型此前主要面向被动感知或仅包含人–人（HH）对话，而人–机器人（HR）条件会同时改变语音、动作、任务脚本和远程操控方式，因此模型能否共用、迁移是否对称以及差异由哪些输入通道承载，仍需直接检验。

**核心思路与方法架构：** 论文沿用已有的交互式 TRIBE/TRIBE v2 编码架构，并把它用于 HR 对话：冻结文本、双说话人音频和伙伴视频编码器，将表示对齐到共享 2 Hz 网格，分别投影并合并后送入 8 层时间 Transformer 与参与者条件线性读出，由 100-TR 输入窗回归全脑皮层 BOLD。文本由 Llama-3.2-3B 在移位 1,024-token 窗内编码；音频由 Wav2Vec-BERT 2.0 对两名说话人的 60 s 块分别处理，且仅参与者自身音频先去噪；视频由 V-JEPA 2 读取采样点前 4 s 的伙伴画面。未见被试使用随机丢弃参与者身份训练出的通用读出。预测按 1 s 间隔并配合固定 5 s 偏移评估，同一内部表示服务全部参与者，个体差异通过 run 归一化、个人读出和通用读出处理。

**关键实验与核心代价：** 在 Rauchbauer 的留出会话分析中，拿错伙伴类型训练会使 HH、HR 测试准确度分别相对下降 28.5% 与 9.0%，且 23/25 名被试的 HR→HH 损失更大。扣除零输入模型所代表的固定时序成分后，HR→HH 损失仍存在（\(\Delta z=+0.051\)，\(p<10^{-6}\)），HH→HR 损失则消失，HH 训练模型反而略高（\(\Delta z=+0.009\)，\(p=0.085\)）。NeuroEngage 的留出被试分析未检出显著迁移损失，最大 HR 错配变化为 -11.1%（未校正 \(p=0.10\)）。两组伙伴视频输入的人/机器人时间变化比分别为 2.56×和 1.53×；Rauchbauer 中该差距与 HR→HH 迁移成本的相关为 \(r=+0.460\)（\(p=0.021\)），但四通道 Holm 校正后为 \(p_{\mathrm{Holm}}=0.082\)。网络层面，固定训练、只改变测试伙伴时，仅视觉周边网络通过校正（+18.6%，\(q=0.007\)）；把机器人训练模型用于人–人测试则会在全部 17 个网络降低预测。在留出被试设置下，按预测准确度——预测与实测 BOLD 时间序列的 Pearson 相关系数经 Fisher 变换后取 \(\tanh\) 的均值 ± SEM——在同一测试列内比较：Rauchbauer 单语料模型在 Rauchbauer 人–人和机器人列分别为 .186±.014 与 .161±.028，高于 NeuroEngage 错配模型的 .110±.011 与 .103±.021；NeuroEngage 单语料模型在其人–人和机器人列分别为 .082±.008 与 .112±.012，高于 Rauchbauer 错配模型的 .057±.013 与 .081±.012，相对领先依次为 +69.2%、+56.8%、+44.3% 和 +37.2%，均大于同一语料内的伙伴错配代价。联合训练未观察到任何条件下降，但 NeuroEngage HH 的表面增益约 43% 来自刺激无关成分。

**适用边界与深读导览：** 两组数据均使用 Furhat，但语言、任务、时间结构、被试设计和绿野仙踪式（Wizard-of-Oz，WoZ）界面同时不同，因此跨语料劣势不能归因于任一单项因素；NeuroEngage 分组较小且统计功效有限，不显著不能当作等价证据。伙伴视频差距与迁移成本的关联未通过通道校正，Shapley 值分摊也基于彼此相关的输入流，只能解释为相对贡献而非因果。作者提出，保留类人多模态动态可能改善 HH 与 HR 之间神经模型的迁移，并认为预测响应可在正式 fMRI 研究前用于比较候选行为，这些用途仍待验证。深读应重点核查留出会话与留出被试两种验证的差别、零输入等对照如何剥离固定任务时序，以及视觉条件效应与全皮层错训代价各自的证据边界。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/ricardocsantana/TribeHRI> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 连续对话的脑活动预测为何不能只看伙伴类别

人机交互研究常用自陈或行为指标，难以连续捕捉认知与情感状态。功能磁共振成像（fMRI）具有毫米级空间定位，能覆盖脑电和功能近红外难以到达的深部皮层；血氧水平依赖（BOLD）响应峰值通常在刺激后约 5–6 s 出现，时间分辨率较慢。本文把持续数分钟的人与人对话（HH）或人与机器人对话（HR）作为连续刺激，预测逐顶点的 BOLD 时间序列。

预测器接收扫描仪内参与者自己与另一房间伙伴的双向音频、转录文本以及伙伴单向视频；伙伴可能是人，也可能是 Furhat 机器人。音频按说话人分路：一路标明参与者自己的发声时段，另一路标明伙伴的发声时段，分别编码后再合并，以保留说话人归属。视频通路对应伙伴画面，输入模型的是伙伴一侧的图像。

两套语料在伙伴类别与交互设计上同时变化。Rauchbauer 数据集用平板做向导控制（Wizard-of-Oz，WoZ），机器人说 30 句预写内容，使用内置文本转语音（TTS），动作很少；NeuroEngage 用虚拟现实（VR）遥操作，让同一实验者保留自然语音、轮流发言以及自发表情和头动来驱动机器人。两套数据还分别使用法语和瑞典语，任务、时长与参与者设计也不同。因此，跨伙伴迁移同时承载“人还是机器人” 的类别差异、多模态动态差异和语料语境差异。

迁移成本定义为匹配训练的准确率相对失配训练的损失，分别考察两个训练方向：由 HH 训练后在 HR 测试，以及由 HR 训练后在 HH 测试；方向名称依训练伙伴而定，与时间轴上的采样方向无关。聚合分两层：先对每个参与者计算结果，再对参与者取均值。判断共享编码模型迁移了哪些内容，需要并列检查输入动态、脑网络定位与跨数据集泛化。

### 冻结多模态表征、时间编码器与条件读出的适配结构

模型沿用 TRIBE v2 的多模态适配思路，把一段对话的特征时间窗回归到全脑皮层表面。文本、音频、视频 3 路先用冻结的预训练模型提特征：文本来自 2 名说话人的逐词转录，经 Llama-3.2-3B 在滑动的 1,024 词元范围内处理；音频用 Wav2Vec-BERT 2.0；视频用 V-JEPA 2。参与者音频先以 Adobe Enhance Speech 去噪，2 名说话人的音频在 60 s 块内各自提特征；伙伴视频取每个采样点之前 4 s。所有模态对齐到 2 Hz 时间网格。

3 路冻结表征经过可训练投影。音频两路先分别投影，再由新初始化的线性层合并，随后与文本、视频表示拼合，送入 8 层时间 Transformer。Transformer 按 100 个重复时间（TR）组成的块运行，输出一个所有参与者共享的内部表示，再由按参与者区分的线性读出层预测皮层顶点。整体结构如下。

![原论文 Figure 1：Overview of the adapted TRIBE v2 architecture.](/audio-research-portal/images/papers/2612.34518/figure-1-95f07cc3b0cad62c.png)

*论文图 1：冻结的文本、双说话人音频和伙伴视频编码经投影汇合，再由时间编码器与按参与者区分的读出预测 BOLD（原论文 Figure 1）。*

图中的星号与火焰标出参数归属：预训练编码器保持冻结，投影、跨说话人线性合并、时间编码器和参与者层参与适配。模态丢弃位于冻结特征与投影之间，训练时可将整路模态置零；丢弃概率原文未披露。最终输出为 BOLD 值，任务属于编码预测；脑信号到这里充当被拟合的目标。

fMRI 体积先经 fMRIPrep v21.0.1 预处理，再投影到 fsaverage5 表面；每个运行去趋势并做 \(z\) 标准化，从原始重复时间 1.205 s（Rauchbauer）或 1.2 s（NeuroEngage）重采样到 1 s。模型在 1 s 间隔上评估，并设置固定 5 s 偏移，与时间 Transformer 的注意力一起覆盖 BOLD 峰值延迟。参与者差异分 3 级处理：每个运行做标准化，每个参与者拥有自己的读出层，另设通过随机丢弃参与者身份训练的通用读出层，供训练中未出现的参与者使用。

### 从 1 s 对话采样点到 20,484 个皮层顶点的张量去向

取任一参与者运行中某个目标 1 s 采样点说明数据流。原始音频采样率、量化位深和码率原文未披露；提取后的特征位于 2 Hz 网格，因此每 1 s 含 2 个特征时间步。文本分支在该时刻附近取转录词序列，经 Llama-3.2-3B 得到与 2 Hz 对齐的上下文表示；音频分支把参与者和伙伴各自的 60 s 流送入 Wav2Vec-BERT 2.0；视频分支把伙伴此前 4 s 送入 V-JEPA 2。

投影前，文本、伙伴视频以及参与者和伙伴两路音频各自是 \([T,d_m]\) 序列，\(T\) 为时间步数，\(d_m\) 为该路模态的原始特征维度；编码器原始维度与批量大小原文均未给出。音频两路各经独立投影，再由一个新初始化的线性层合并为一路；文本、合并后的音频、伙伴视频再映射到共同的未披露维度 \(D\)，在每一时间步拼接。于是进入时间编码器的是“时间 × 模态拼接特征” 的连续张量；原文未定义离散码本，也未给出说话人分离的输出格式。

在模态丢弃边界，某一路可被整体清零，概率未披露。拼接后的序列按 100 个 TR 的时间块送入 8 层 Transformer，层内头数、前馈维度和其余结构未披露；Transformer 产出的共享序列再到按参与者区分的线性读出层，对每个预测时刻给出 20,484 个皮层顶点的值。固定 5 s 偏移把当前对话特征与稍后的 BOLD 目标配对。预测完成后，再在每个顶点上跨运行内时间点计算与实测 BOLD 的 Pearson 相关；20,484 维输出进入这一相关计算。

这条路径可核对的环节包括 2 Hz 特征网格、1 s 目标、5 s 偏移、100 个 TR 窗口、8 层 Transformer 和 20,484 个输出顶点；原始采样率、音频帧长、编码器隐层宽度、Transformer 头数、投影维度与批量大小原文均未披露。嵌入网格为 2 Hz，fMRI 目标重采样到 1 s；从 2 Hz 转换到 1 s 评估网格的具体池化或采样实现未披露。音频经同一编码器进入 BOLD 回归链，文中未见独立声码器或检索索引。

### 冻结边界、参与者身份与五折验证的训练约束

参数更新集中在适配层：Llama-3.2-3B、Wav2Vec-BERT 2.0 和 V-JEPA 2 保持冻结；文本、音频、视频投影，双说话人音频的线性合并，8 层时间 Transformer 和参与者层接受训练。图中的火焰也标在这些模块上。论文把任务称为序列回归；损失函数、优化器、学习率、批大小、训练轮数、梯度裁剪和模态丢弃概率均未披露，复现时以这些原文边界为准。梯度沿可训练适配模块回传，预训练表征保持原值。

共享时间表示承担跨参与者泛化，参与者差异由读出层吸收。每个运行先做标准化，使输入尺度差异按统一尺度进入回归；对于见过的参与者，使用其专属读出层；对于留出参与者，使用通过随机丢弃身份训练的通用读出层。原文说明每个参与者在共享模型之上设有读出，未进一步说明该读出是单个线性映射还是多层映射。

验证采用 5 折。留出运行的分法中，各参与者的对话被分到不同折，模型在训练折见到该参与者，并用训练中未包含的对话作预测，同时使用其专属读出；Rauchbauer 每名参与者的约 12 段 1 分钟对话按条件分配到各折，NeuroEngage 每人的 3 段 10 分钟对话分在 3 折，由另外 2 段和其他人的数据训练后预测。留出参与者的分法中，参与者被分成 5 组，轮流用 4 组训练、第 5 组测试，采用通用读出，预测对象与训练对象完全分离。两者分别回答新对话与新人如何泛化。

Rauchbauer 同时提供两种验证；NeuroEngage 为 26 名 HH 与 19 名 HR 的组间设计，伙伴迁移只在留出参与者上评估。两套语料训练规模约为 592 min 与 1,340 min，前者每段 1 分钟，后者每段 10 分钟，有效样本量还取决于段时长。所有统计推断把参与者作为重复单位；顶点与时间点先用于运行内相关和图内聚合。这条约束也决定了后面的配对检验与置信区间。

### 伙伴迁移的强弱、输入动态与跨数据集代价

#### 相关准确率、检验单位与可比条件

准确率定义为在参与者 \(s\) 的第 \(k\) 个运行、顶点 \(v\) 上，预测与实测 BOLD 时间序列在运行内时间点上的 Pearson 相关 \(r_{skv}\)。先把相关作 Fisher 变换 \(\operatorname{artanh}r_{skv}\)，在有效顶点 \(V_{sk}\) 上取平均，再对该参与者的留出运行取平均得到 \(\hat z_s\)。\(V_{sk}\) 计有限相关的顶点，排除内侧壁和该运行内无方差的顶点；同时先记每个运行的均值，再对 \(K_s\) 个留出运行取均值。报告值是各参与者 \(\tanh\hat z_s\) 的均值与标准误，推断则在未反变换的 \(\hat z_s\) 上进行。

因为相关在每个运行内计算，准确率衡量模型能否跟踪同一对话内的时间变化，也反映不同运行平均水平的区分度。全脑配对比较在同一批参与者上对 \(\hat z_s\) 的差值做双侧配对 \(t\) 检验，并报告 \(d_z\)；不相交参与者组用双侧 Welch \(t\) 检验。17 个 Yeo 功能网络用参与者层面的双侧符号翻转置换检验，并在各自检验族内做 Holm 校正，记校正后 \(p\) 值为 \(q\)；20,484 个顶点的比较也做 Holm 校正。置信区间按参与者自举；表观无效应另用 \(\pm 0.02\) Fisher-\(z\) 的双单侧等效检验，达到等效标准者称等效成立，其余按功效受限处理。

可比性按设计分开：Rauchbauer 的留出运行可在同一参与者内配对，留出参与者则把 13 名 HH 测试者与 12 名 HR 测试者分开；NeuroEngage 本就是不相交队列。跨数据集、跨测试列的绝对准确率还受时间结构影响：Rauchbauer 的 1 分钟固定事件序列给模型提供了时间位置线索，NeuroEngage 没有同样的固定轮次。所有结果来自离线运行内相关，不涉及在线因果流式推理。以下只比较同一列中的训练来源或同一面板内的匹配与失配差异。

#### 匹配伙伴训练收益为何在 Rauchbauer 不对称

下面的逐参与者连线比较匹配训练与失配训练：黑点和灰点分别对应训练伙伴与测试伙伴相同和不同，细线连接同一参与者，百分数表示从匹配到失配的相对变化，分母是匹配模型准确率。三个面板的纵轴范围和验证分组不同，只能面板内比较。

![原论文 Figure 2：Matched versus mismatched partner training.](/audio-research-portal/images/papers/2612.34518/figure-2-f8e6bf705c20c186.png)

*论文图 2：匹配与失配伙伴训练下的参与者准确率连线，分别对应留出运行、留出参与者与 NeuroEngage 留出参与者（原论文 Figure 2）。*

在左侧留出运行面板，同一参与者跨条件配对：把 HH 训练模型用于预测 HR 对话时，失配相对匹配的损失为 9.0%，25 名参与者中有 20 名匹配更好，\(\Delta z=-0.021\)，\(d_z=0.71\)，\(p=.002\)；把 HR 训练模型用于预测 HH 对话时损失为 28.5%，25/25 名匹配更好，\(\Delta z=-0.079\)，\(d_z=1.78\)。机器人到人的损失大于人到机器人的损失，这一差值在 23/25 名参与者上为正，\(\Delta z=+0.057\)，\(d_z=1.33\)，\(p<10^{-6}\)。在训练与测试的双因素设计中，HH 训练平均优于 HR 训练（\(\Delta z=+0.029\)，\(d_z=1.33\)，\(p<10^{-6}\)），测试伙伴主效应未达显著（\(\Delta z=+0.011\)，\(d_z=0.23\)，\(p=.25\)）。

Rauchbauer 的留出参与者分析平均 5 个训练随机种子。预测 HH 时失配损失 21.6%（12/13 名匹配更好，\(\Delta z=-0.039\)，\(p=.0008\)），预测 HR 时损失 13.8%（9/12 名，\(\Delta z=-0.022\)，\(p=.027\)，Holm 校正）；方向与同人配对分析一致，二者差异检验为 \(p=.10\)。不相交组的误差项保留个体差异，灵敏度低于同人配对分析；未通过该差异检验的结果按功效受限解释。NeuroEngage 留出参与者中，人测试列总体变化为 +4.9%，但仍有 17/26 名参与者的匹配训练更高；机器人测试列为 −11.1%，14/19 名匹配训练更高。两列整体都未达显著，最大失配出自机器人列，未校正 \(p=.10\)，校正后 \(p=.20\)。

#### 跨数据集迁移比伙伴失配更昂贵

下表按训练语料（行）和测试语料及伙伴（列）列出留出参与者的均值、标准误和参与者数，数值以 \(\tanh\hat z_s\) 的均值加减标准误表示。同列差值按配对处理，跨列绝对数值需结合各自时间结构解读。先看同一测试列里匹配语料与失配语料的训练差异，再看合并两套语料是否减少损失。

| trained on | Rauchbauer human | Rauchbauer robot | NeuroEngage human | NeuroEngage robot |
| --- | --- | --- | --- | --- |
| Rauchbauer | .186 ± .014 | .161 ± .028 | .057 ± .013 | .081 ± .012 |
| NeuroEngage | .110 ± .011 | .103 ± .021 | .082 ± .008 | .112 ± .012 |
| both corpora | .197 ± .015 | .173 ± .033 | .095 ± .011 | .112 ± .012 |
| participants | 13 | 12 | 26 | 19 |

以 Rauchbauer 人测试列为例，仅用 Rauchbauer 训练的 .186±.014 高于用 NeuroEngage 训练得到的 .110 ± .011；Rauchbauer 机器人列为 .161±.028 对 .103 ± .021，NeuroEngage 人列为 .082±.008 对 .057 ± .013，机器人列为 .112±.012 对 .081 ± .012。论文报告匹配单语料模型在每列都强于失配模型，优势分别为 +69.2%（\(p=.0002\)）、+56.8%（\(p=.020\)）、+44.3%（\(p=.019\)）和 +37.2%（\(p=.0001\)）。这些损失大于同一语料内的伙伴失配成本，支持跨语料差异比伙伴类别差异更伤泛化的假设。

合并训练在四列均持平或上升：Rauchbauer 人列从 .186±.014 升到 .197 ± .015，机器人列从 .161±.028 升到 .173 ± .033，但两处都未达显著，机器人列 \(p=.24\)，人列 Fisher-\(z\) 置信区间从 −.0001 到 +.0234；NeuroEngage 人列从 .082±.008 升到 .095 ± .011，报告 +16.4%，17/26 人改善，自举置信区间从 +.0004 到 +.0273，不含 0，但预设配对检验 \(p=.064\)；机器人列基本持平，等效性成立（+0.7%，\(p=.88\)）。

NeuroEngage 人列的合并增益也部分来自刺激无关成分。拆出该成分后，约 43% 来自从 .0027 升到 .0086 的基线成分；输入驱动的增加只有 +.0078，\(p=.37\)，未达显著。合并训练表现为持平或数值上升，跨语料互换仍需专门验证；两套语料在语言、任务、时间结构、参与者设计和 WoZ 接口上同时变化，本文把跨语料代价保留为整体语料差异。

### 零输入控制与四路通道归因能隔离什么

#### 固定一分钟事件序列的零输入基线

Rauchbauer 的 60 s 对话都从广告图片开始，随后是固定刺激与伙伴顺序，并由参与者发起对话，模型还带学习到的窗口绝对位置嵌入。因此，仅凭窗口位置也可能预测部分 BOLD。论文用四个互补控制估计时间表基线：把所有输入清零、给预测配错时间段、测量反应对反应的刻板性，以及只用窗口内位置的时钟模型；四者结论相近。

清零输入的模型单独达到 Rauchbauer 留出运行准确率的 50–55%，达到留出参与者准确率的 59–66%。输入驱动准确率以完整模型准确率减去零输入模型准确率得到。刺激无关部分的差异接近零（\(\Delta z=-0.007\)，\(p=.32\)）；输入驱动准确率的整体不对称仍为 \(\Delta z=+0.060\)，\(p<10^{-5}\)，23/25 名参与者如此。机器人到人的代价仍在（\(\Delta z=+0.051\)，\(p<10^{-6}\)，24/25 名，且 17 个网络均 \(q<.05\)）。扣除零输入后，人到机器人的差异接近零：HH 训练模型在机器人数据上略高（\(\Delta z=+0.009\)，\(p=.085\)，18/25 名），并在边缘网络 A、B 与默认网络 B 显著更高（\(q\le .02\)）。

#### 输入动态差异与脑网络定位

模型拟合前的输入比较显示，所有伙伴相关输入在 HR 条件下的时间变化都更小，而参与者自身声音的比值接近 1，充当阴性对照。伙伴视频差距最大，人条件相对机器人条件的时间变化比为 2.56 倍（Rauchbauer）和 1.53 倍（NeuroEngage）；原始全画面光流给出 1.75 倍与 1.54 倍，478 个 MediaPipe 面部关键点的位移给出 2.20 倍与 1.34 倍。按刚体头动和非刚体表情拆开后，Rauchbauer 的差距主要来自头动（2.67 倍对表情 1.35 倍），NeuroEngage 的 VR 追踪把头动差距收窄到 1.49 倍，表情比值 0.86 倍已接近人条件。伙伴声音的时间变化仍在 1.18 倍与 1.13 倍附近，尽管仅用原始声学或音高做留一参与者分类可将 HH 与 HR 完全分开，曲线下面积（AUC）在两套语料均为 1.00，机会水平 0.5，置换 \(p=.0005\)。

在 Rauchbauer 的 25 名参与者中，把机器人到人迁移成本与各输入差距做相关，伙伴视频为 \(r=+0.460\)（\(p=.021\)），原始光流复现为 \(r=+0.465\)；伙伴声音为 +0.333，转录为 +0.120，自己声音为 +0.098。该关联呈相关性，跨 4 路通道做 Holm 校正后 \(p=.082\)，因此视为提示视频动态可能重要的证据。NeuroEngage 因队列不相交，未做同种个体内相关。

下面的三个面板把联合 HH 与 HR 模型的网络基线、固定训练后的人机测试差异，以及 4 路输入对该差异的 Shapley 归因并排呈现；中间面板按面板 (a) 的平均基线准确率归一化（图内横轴标作 ceiling-normalised effect），填充点表示 Holm 校正后 \(q<.05\)。

![原论文 Figure 4：Rauchbauer, held-out runs, n= 25 paired, summarized over 17 Yeo functional networks and ordered…](/audio-research-portal/images/papers/2612.34518/figure-3-c491568737900ee8.png)

*论文图 3：17 个功能网络中的联合模型基线、HH 与 HR 条件差异以及 4 路输入的 Shapley 归因（原论文 Figure 4）。*

条件差异很集中：只有视觉外周网络在 Holm 校正后保留（+18.6%，\(q=.007\)），视觉中央网络次之但未过校正（+12.0%，\(q=.079\)）；基线准确率居前的颞顶网络和躯体运动 B 分别只差 +2.1% 与 +1.3%，说明条件差异并非简单追随可预测性高低。Shapley 归因中，伙伴视频在 16/17 个网络有显著效应（\(q<.05\)），热图 φ human − robot 中多数对应格为正值，具体方向与色标一致；两种条件下的参照均值分别为 0.0280 与 0.0165，视觉外周网络为 0.0454 与 0.0160，不能把这两组均值直接写成已核实的负向贡献差；转录在听觉与外侧裂周网络和显著网络更偏向 HR（躯体运动 B \(q=.005\)），与预写机器人话语更规则一致；伙伴声音在躯体运动 B 几乎相同（0.0586 对 0.0611，差 \(-0.0024\)，\(q=1.0\)），听觉贡献保持稳定，与合成语音条件下该编码器仍能表征其声学相符。

由于 4 路输入流彼此相关，Shapley 值刻画相对贡献；伙伴声音的听觉贡献保持稳定，只能支持该冻结语音编码器能够表征 TTS 声学，向其他合成语音的外推仍需验证。视觉条件差异与原始视频动态相互印证，机器人动作中具体物理量的作用尚待进一步锁定。

#### 失配训练代价为何呈全皮层分布

固定测试伙伴、改变训练伙伴时，机器人训练模型用于人类对话的代价呈全皮层分布：同一参与者和运行下，17 个网络全部显著，效应量 \(d_z\) 从 +1.11 到 +1.89；以匹配相对失配的准确率增益表示，领先的是边缘网络 B（+75.5%）、边缘网络 A（+71.3%）、视觉中央网络（+49.0%）和默认网络 B（+48.5%），但最大与最小之间仅 2.83 倍。反向的 HH 训练模型用于机器人数据只在 5/17 个网络显著，领先为控制网络 A（+13.7%）、视觉中央网络（+12.4%）和颞顶网络（+11.9%），扣除输入基线后该差异消失，并在边缘网络 A、B 与默认网络 B 逆转。

在留出参与者且平均 5 个种子的 Rauchbauer 分析中，由 HR 训练后在 HH 测试的代价在全部 17 个网络为正、6 个显著，领先仍是视觉、躯体运动与显著网络，排序与联合模型不同；NeuroEngage 未见网络通过多重比较校正，原文把这一结果解释为组间队列功效有限。最稳妥的表述是：条件差异主要落在视觉动态，错误训练造成的下降弥散于多个网络，视觉、听觉和言语网络的具体排序在留出运行与留出参与者之间有所变化。

### 迁移结论的适用范围、复现缺口与部署边界

首要限制来自语料混淆：两套数据同时换了语言、任务、固定或开放时间结构、组内或组间参与者设计以及 WoZ 接口。因此，跨语料损失显著大于伙伴失配，说明的是整体语料语境差异比伙伴类别更突出；法语换到瑞典语、脚本话语和机器人控制方式各自占多少，仍需在成分可控的数据上分解。伙伴视频与迁移成本的个体内相关未通过 4 路通道的 Holm 校正，NeuroEngage 的网络检验功效有限，这些结果按方向提示处理。

模型面向离线 fMRI BOLD 预测：目标以 1 s 采样并配 5 s 偏移，空间输出覆盖 20,484 个皮层顶点，依赖扫描仪和高成本预处理；机器人身上的在线监测需要另行实现。原文尚未给出适配模型总参数量、可训练参数量、实时因子（RTF）、首次响应时间（TTFA）、吞吐或显存，也未说明在线分块缓存、前瞻窗口或采样步数，相关闭环控制实验尚未开展。人机交互中，它可作为已有录音录像上的离线神经预测工具或提出行为假设的手段；相较行为特征能否增加参与度等预测价值，仍是开放问题。

复现方面，冻结编码器名称与适配结构明确；实际检查点、预训练版本细节、输出维度、优化器与损失信息仍不完整，模态丢弃、训练随机种子、计算硬件数量也未说明。论文给出分析代码、配置和图表脚本的 GitHub 地址，该链接属于第三方来源记录，仓库归作者所有这一点尚需确认；模型权重、原始 fMRI 数据再分发和可直接运行的端到端环境也未说明。因此“代码可得”“权重可得”“系统可运行” 分别需要独立核实。

工程选择上，同一任务内建模 HR 对话脑活动时，Rauchbauer 的输入驱动结果支持先用较丰富的 HH 数据预训练、再在 HR 上适配；跨任务、跨语言或跨交互设置的通用预训练仍需验证。缩小人机动态差距时，伙伴视频尤其头动与自发表情的保真度值得优先检查，效果优于单纯让机器人声音更像人或只调整对话任务。合并训练在四列持平或上升，其输入驱动增益尚未稳定；扩充语料有价值，验收宜看扣除时间表基线后的增量。共享编码模型能同时预测 HH 与 HR 对话的 BOLD，伙伴差异主要落在视觉动态，迁移性取决于互动动态的保留程度，伙伴标签本身不足以说明迁移。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原始音频采样率、量化位深、声道数、码率与帧长原文均未披露；所有模态嵌入对齐到 2 Hz 网格，即 500 ms 步长。参与者音频先降噪，并与伙伴音频按 60 s 块分别处理；伙伴视频取每个采样点之前 4 s。fMRI 原始重复时间为 1.205 s（Rauchbauer）或 1.2 s（NeuroEngage），重采样到 1 s，目标间隔 1 s 并设固定 5 s 偏移。原文未披露前瞻延迟、实时因子（RTF）或在线缓冲。
- **训练与评测数据**：Rauchbauer 数据集含 25 名参与者、297 段人与人（HH）与 295 段人与机器人（HR）1 分钟对话，共 592 min，法语，组内设计；NeuroEngage 分析 26 名 HH 与 19 名 HR，含 78 段 HH 与 56 段 HR 10 分钟对话，共 1,340 min，瑞典语，组间设计。两套数据合计 70 名参与者，均使用 Furhat 平台，并做 5 折留出运行或留出参与者验证。
- **算力与训练耗时**：原文仅说明计算与数据处理使用瑞典国家学术基础设施 NAISS 的 Arrhenius 与 Berzelius 系统，并列出项目编号；未披露 GPU、CPU 或 TPU 型号与数量，也未给出训练步数、时长或能耗。
- **核心超参数与配置**：冻结 Llama-3.2-3B、Wav2Vec-BERT 2.0 与 V-JEPA 2；文本在滑动 1,024 词元范围处理，参与者与伙伴音频在 60 s 块内分别投影后线性合并，伙伴视频取前 4 s。三路对齐 2 Hz，投影拼合后经 8 层时间 Transformer 与 100 个重复时间（TR）窗口，由参与者条件读出预测 20,484 个顶点；采用运行标准化与随机丢弃身份的通用读出。原文未披露优化器、学习率、批大小、损失权重、隐层维度、头数与温度。
- **推理速度与部署开销**：原文未披露适配模型总参数量、可训练参数量、实时因子（RTF）、首次响应时间（TTFA）、端到端时延、吞吐或显存。预测在 1 s 网格上输出 20,484 个皮层顶点的 BOLD 值，并配固定 5 s 偏移；没有实时机器人控制或在线流式推理测试。
- **开源产物与协议状态**：论文给出分析代码、配置文件以及表格和图形脚本的 GitHub 地址 <https://github.com/ricardocsantana/TribeHRI>；该仓库归属未被确认，论文也未说明模型权重、原始 fMRI 数据是否提供下载，或是否有可直接运行的端到端环境。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.34518v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在两个独立语料上同时实施留出会话、留出被试和交叉伙伴训练，并配合零输入对照、Holm 校正与等价检验，验证层次较完整。

- 核心优势：定量发现伙伴视频动态的人机差距最大，且 Rauchbauer 中该差距与 HR→HH 迁移成本呈提示性关联，并由原始光流复现。

- 核心优势：分析仓库已验证可达且含代码与数据文件，支持对主要统计和制图流程的外部核查。

- 主要短板：NeuroEngage 样本较小且校正后未检出显著迁移，伙伴视频关联经四通道 Holm 校正后为 p=0.082，相关证据只能作提示性解释。

- 主要短板：两组语料同时改变语言、任务、时间结构、被试设计和 WoZ 界面，跨语料性能差无法归因于任一单一因素。

- 主要短板：公开仓库未检出模型权重或检查点且未声明许可证，核心产物仅部分开放，不能支持完整模型复现。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
