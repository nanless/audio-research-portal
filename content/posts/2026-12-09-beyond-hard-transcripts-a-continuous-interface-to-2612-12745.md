---
title: "Beyond Hard Transcripts: A Continuous Interface to Pre-trained TTS for Dysarthric Speech Reconstruction"
date: 2026-12-09
draft: false
tags: [语音转换, Adapter, 可验证奖励强化学习, 语音, 多语言]
categories: [论文速递]
description: "针对构音障碍语音可懂度低且级联转写易传播错误的问题，连续前缀重建框架以连通时序分类对齐压缩保留声学证据并交由预训练合成重建韵律，在 TORGO 上以 CosyVoice2 主干将词错误率降至 0.3043，代价是依赖完整话语输入与伪目标音色且未实现流式与患者音色保持。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12745"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "绕开硬转写的可连续接口让预训练语音合成重建构音障碍语音"
paper_digest_original_title: "Beyond Hard Transcripts: A Continuous Interface to Pre-trained TTS for Dysarthric Speech Reconstruction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12745v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12745v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12745v1.pdf"
paper_digest_primary_task: "语音转换"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.voice-conversion","label":"语音转换"},{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"setting","id":"setting.multilingual","label":"多语言"}]
paper_digest_primary_method: "Adapter"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对构音障碍语音可懂度低且级联转写易传播错误的问题，连续前缀重建框架以连通时序分类对齐压缩保留声学证据并交由预训练合成重建韵律，在 TORGO 上以 CosyVoice2 主干将词错误率降至 0.3043，代价是依赖完整话语输入与伪目标音色且未实现流式与患者音色保持。"
paper_digest_reader_sections: [{"heading":"构音障碍重建为何卡在硬转写与异常时长之间","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"连续前缀框架如何串起对齐压缩与预训练合成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对齐引导压缩与跨主干适配如何保留内容证据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练与面向转写误差的序列精调","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多语料内容准确率与人工听感的实测表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"压缩边界与连续表示及两项训练目标的归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["The Hong Kong Polytechnic University, Hong Kong SAR, China"],"name":"Haoshen Wang"},{"affiliations":["Nanjing University, China","Shenzhen Loop Area Institute, China"],"name":"Shuai Wang"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong SAR, China","Shenzhen SolidMind Technology Co., Ltd., Shenzhen 518057, China"],"name":"Nizhuan Wang"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong SAR, China"],"name":"Wai Ting Siok"}]
paper_digest_abstract_sha256: "72526e6ec9f75d122f2baef15e86f060e987fb0fe783cc50a25fc37a63ad04ee"
paper_digest_sidecars: {"citation.bib":{"sha256":"666d24512cd222b189a8531f935f0bc4e6b4839ee5a6d58e16997c1ae21117fb","url":"/audio-research-portal/client/papers/2026-12-09/2612-12745/citation.bib"},"citation.json":{"sha256":"1c938fe7d14de22f368f4d81c5ede3182cbb3df8d3b2f784778c772e14f8adc4","url":"/audio-research-portal/client/papers/2026-12-09/2612-12745/citation.json"},"citation.ris":{"sha256":"4d734cd6d514466fb38edf5df5c5f1dac1a8fafc0102dea494ab9706c75ecfa0","url":"/audio-research-portal/client/papers/2026-12-09/2612-12745/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"66306cc25661de765629fc7ba633f9a46510ddd84a8444aabe3d4fb7f07a994b","url":"/audio-research-portal/client/papers/2026-12-09/2612-12745/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b01f8689d97963816b3363122acb3d20860b2fe1956971bdf9a44eaaf5f39455"
paper_digest_api_reader_plan_sha256: "c9bc93742c79cf299dd17ff603e79ac2c85c64a39a3515020ff45bbe4f8563e6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e7678ba3993527ae4c06f9a1f3ccd9326688236336a3d197a02f965a35d6c676"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "21f4dfd9a90cf37bca3f20befd44866ddea840338c4441303059f6794866fea2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "abb0d587ab38767cb62ad740903c4795fb139bae0aa961a71dd280e66f145156"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1eb5beb7044e8836c044ee7e2f379c5821a05a379efce9555ec544b97c9169ec"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 绕开硬转写的可连续接口让预训练语音合成重建构音障碍语音

> 英文题目：*[Beyond Hard Transcripts: A Continuous Interface to Pre-trained TTS for Dysarthric Speech Reconstruction](https://arxiv.org/abs/2612.12745v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音转换](/audio-research-portal/papers/?concept=task.voice-conversion)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Haoshen Wang：The Hong Kong Polytechnic University, Hong Kong SAR, China
- Shuai Wang：Nanjing University, China；Shenzhen Loop Area Institute, China
- Nizhuan Wang：The Hong Kong Polytechnic University, Hong Kong SAR, China；Shenzhen SolidMind Technology Co., Ltd., Shenzhen 518057, China
- Wai Ting Siok：The Hong Kong Polytechnic University, Hong Kong SAR, China

## 📌 核心摘要

**问题与瓶颈：** 构音障碍性语音重建要把发音含糊、时长异常的病理语音转为清晰可懂的语音，同时保留说话人想表达的语言内容。主流识别合成级联先用自动语音识别得到一份硬转写再合成，若识别选错词，合成器即失去原始声学证据，错误直接传播。直接语音到语音重建则需同时从受损语音恢复意图词并生成清晰发音、合理时长与自然韵律，而延长音会占据大量帧，使生成器对源时长过度敏感。

**核心思路与方法架构：** 本文取消推理期硬转写，改用语言对齐引导的连续前缀适配冻结的预训练语音生成器。对输入波形 x，自监督编码器先输出帧特征序列 H，再用贪婪联接时间分类（connectionist temporal classification，CTC）路径确定每个相同非空标签的连续段，丢弃空白对齐帧并在段内做均值池化得到内容序列 Z，延长段无论多长只贡献一个向量。语音适配器经线性投影加小型 Transformer 把 Z 映射为同长度软前缀 E，条件分布生成语音词元序列 s，再由骨干原生解码器合成波形，输出时长由预训练韵律先验决定。训练分三段，适配器与部分生成器可更新而前端与波形合成冻结，并用生成侧 CTC 损失与组相对策略优化约束内容忠实度。

**关键实验与核心代价：** 在 TORGO 文本不交叠说话人相关测试上，CosyVoice2 变体总体 WER 为 0.3043，低于最强复现基线微调识别合成级联的 0.4051，原文报告相对降低 24.9%，并较源语音的 0.5726 降低，原文报告相对降低 46.9%。在 Mandarin CDSD 说话人相关划分上，总体 CER 为 0.4188，低于源语音的 0.5449 与微调级联的 0.4248，为所比较重建系统中最低。在 UASpeech B2 孤立词上，该变体总体为 57.38%，低于最强文献对照 EA-VAE 的 62.19%，但双方源 WER 不同，原文同时报告相对降低以缓解起点差异。内容准确率的代价是自然度与音色相似度折损，该变体 UTMOS（自动平均意见分预测，越高越好）为 3.7503，低于 Piper 级联的 3.9584，SS（说话人相似度，越高越好）为 0.1972，低于患者音色级联的 0.2964。消融证实接口设计不可替代，去除生成侧 CTC 使 WER 从 0.3521 升至 0.3796，改用均匀池化使 WER 从 0.3521 升至 0.4592，而组相对策略优化使 CosyVoice2 从 0.3521 降为 0.3043，Qwen3-TTS 则在 0.3542 未变化，呈现骨干依赖性。人工转写小样本上 CP-DSR 在 TORGO 与 CDSD 的错误率分别为 40.74% 与 8.77%，低于微调级联的 51.85% 与 26.32%。

**适用边界与深读导览：** 结论成立于完整话语输入、英文与普通话朗读及孤立词、固定参考音伪目标训练条件下，推理需等待整句结束才能压缩与生成，原文未给出延迟、吞吐或硬件口径，未覆盖因果流式、实时通信与患者本人音色保持场景。项目页提供试听样例、代码与基线实现，可对照重建前后可懂度差异。深读应重点核查 CTC 池化边界与连续特征的作用分离、生成侧监督与奖励优化各自贡献，以及跨严重程度与未见说话人的稳定性边界，UASpeech 文献对照与 9 句人工样本的外推限度需单独评估。

## 🔗 开源与复现资源

- 论文所列链接：<https://mors20.github.io/CP-DSR/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 构音障碍重建为何卡在硬转写与异常时长之间

构音障碍源于神经系统损伤导致的发音肌肉控制障碍，常见表现是发音含糊与节奏异常。说话人想要表达的内容本身是完整的，但听者难以从失真声学信号中恢复原本意图。重建任务的目标是生成更清晰的话语，使听者能够理解说话人原本想说的内容，因此内容保真被放在首要位置，评价时以词与字错误率为核心。

已有路线主要分为识别与合成级联和直接语音到语音两类。级联先由识别器输出一份转写，再由合成器朗读该转写，一旦识别器选错词，后续合成只能见到错误文本，原始波形中可能残留的正确线索已被丢弃，错误会直接固化。直接重建则试图从失真信号中恢复内容，常用音素后验或归一化离散单元作为中间表示，再重新合成清晰语音。

直接重建同时面临两个耦合难题。一方面要从含糊发音中找回目标词，保留足以区分词义的细微声学证据。另一方面要处理异常时长，拉长音会占据大量帧，若把帧级时长直接传给生成器，重建语音容易继承拖沓与断裂的节奏。以往研究多为某种表示搭配某种生成器，缺乏可在多个预训练合成之间复用的统一输入方式。

本文提出的核心问题可以归纳为一句话。语言学对齐能否给出分组边界，把每一组连续相同标记的帧压缩为一个向量，从而抹掉帧数多少带来的时长影响，同时仍把连续编码特征交给生成器，让预训练合成利用自身学到的发音与韵律先验重新决定时长与语调。该思路试图同时兼顾发音修复、时长归一与韵律再生 3 个方向。

### 连续前缀框架如何串起对齐压缩与预训练合成

从输入波形到重建波形的总体流程可以沿一条主线理解，编码、对齐、压缩、适配与生成依次衔接，各分支在此汇合。下图展示了该主线与各模块的位置关系，为后文张量变化提供参照，有助于看清帧特征如何变为软前缀。

[![原论文 Figure 1：Overview of CP-DSR. An SSL encoder extracts frame features \\mathbfH.](https://arxiv.org/html/2612.12745v1/framework.svg)](https://arxiv.org/html/2612.12745v1/framework.svg)

*论文图 1：连续前缀重建总览：编码特征经对齐压缩与适配形成软前缀再驱动合成（原论文 Figure 1）。*

图中左侧为构音障碍波形与自监督编码器，输出帧特征，顶部对齐头给出示例路径中的空白与重复符号。中部连续条件接口先丢弃空白帧并对每个非空白连续段取平均，再经适配器映射为等长软前缀。右侧虚线框内为预训练合成，负责生成语音单元并恢复波形，全程不产生中间文本假设。

框架围绕三个维度组织。发音维度依靠对齐提供的语言学锚点，从失真语音中抽取与内容相关的连续表示，避免离散标记过早丢弃声学证据。时长维度通过把每个连续段压缩为单一向量，显式去掉帧级时长信息，使异常拉长不再直接影响生成。韵律维度不搬运源韵律，而是依靠预训练合成重新生成节奏与语调，连续表示中残留的声学线索仅作为弱提示。

为说明生成器如何使用软前缀，原文给出自回归分解形式，目标是刻画以软前缀为条件下生成完整单元序列的概率。其中 \(s\) 表示离散语音单元序列，\(s_{m}\) 表示第 \(m\) 个单元，\(s_{\lt m}\) 表示此前历史，\(E\) 表示长度为 \(N\) 的软前缀，\(M\) 表示生成长度。

\[p_{\theta}(\mathbf{s}\mid\mathbf{E})=\prod_{m=1}^{M}p_{\theta}\left(s_{m}\,\middle|\,s_{\lt m},\mathbf{E}\right),\]

该乘积形式的直觉是把整句生成拆成逐步预测，每一步都同时看到软前缀与已生成历史。当前缀内容清晰时，条件分布尖锐，生成更易保持词序正确。若前缀受损或对齐错位，生成会偏离目标词。输出的单元序列随后进入原生解码，不再回看源时长，因此重建节奏主要由合成先验决定，这正是时长归一得以落地的机制。

### 对齐引导压缩与跨主干适配如何保留内容证据

#### 前端表示与对齐目标

前端把每条话语表示为 \(T\) 个帧向量组成的矩阵 \(H\)，每列 \(h_{t}\) 处于 \(d_{e}\) 维空间，\(T\) 随输入时长变化。训练时给定参考文本导出的语言单元序列 \(u\)，对齐头在词表加空白符号上输出每帧后验。对齐单位按主干而定，面向文本的主干用字符，面向音素的主干用音素，普通话前端基于中文 wav2vec2 并使用字符监督。原文未披露 \(d_{e}\) 与具体帧率数值。

为建立多对一的帧到文本映射，原文采用连通时序分类的边缘化思想。所有能经折叠得到目标序列的帧级路径都被求和，每条路径概率为各帧后验的连乘。该设计允许同一语言单元占据多帧，天然适合处理拉长音。计算目标与符号在下式中给出，其中 \(u\) 为目标序列，\(\pi\) 为帧级路径，\(B\) 为折叠操作。

\[p_{\mathrm{CTC}}(\mathbf{u}\mid x)=\sum_{\boldsymbol{\pi}\in\mathcal{B}^{-1}(\mathbf{u})}\prod_{t=1}^{T}p(\pi_{t}\mid\mathbf{h}_{t}).\]

该式的统计直觉是对时长不确定性求和，而不是强制指定边界。目标序列固定时，拉长发音对应更多可行的对齐路径，模型通过增大这些路径的后验来降低负对数似然。若某帧后验长期偏向空白或错误标记，包含正确路径的总概率下降，损失上升并推动编码器修正。输出的梯度流向编码器与对齐头，为后续贪心路径提供更可靠的分组依据。

#### 贪心分组与连续池化

推理与适配阶段采用贪心路径，每帧取后验最大标记，记为对齐序列。按相同非空白标记的连续段切分，被空白隔开的相同标记视为不同段。对第 \(i\) 段记起止帧为 \(b_{i}\) 与 \(d_{i}\)，丢弃空白帧后对段内编码特征取平均，得到该段的内容向量 \(z_{i}\)。全部段向量拼接为 \(Z\)，长度 \(N\) 不大于 \(T\)。

\[\mathbf{z}_{i}=\operatorname{Mean}\left(\mathbf{h}_{b_{i}},\ldots,\mathbf{h}_{d_{i}}\right).\]

均值池化的物理直觉是以段为单位抹掉帧数影响。无论拉长音占据 5 帧还是 50 帧，该段只贡献一个向量，异常时长因此无法直接传递到生成器。若对齐全为空白，则 \(N\) 趋近于零，条件信息缺失，生成只能依赖先验而容易偏离。若对齐过度碎片化，\(N\) 接近 \(T\)，时长归一效果减弱。池化保留的是连续编码而非离散标记，使细微发音线索仍能进入适配器。

适配器由线性投影加小型变换器组成，把 \(Z\) 映射为处于主干嵌入维度 \(d_{b}\) 的软前缀 \(E\)，长度保持为 \(N\)。变换器在位置间建模上下文，使每个前缀向量兼顾局部内容与前后依赖。不同主干保留各自生成与声码部件，CosyVoice2 采用低秩适配的语言模型加冻结流匹配解码，Qwen3-TTS 预测首码本再补全其余码本，GPT-SoVITS 全量微调生成器，VALL-E 全量微调自回归部分而非自回归部分冻结。

### 三阶段训练与面向转写误差的序列精调

#### 伪目标与有监督适配

构音障碍语料缺乏同一文本的清晰平行录音，原文用 Piper 以固定参考音色从参考文本合成伪目标波形，再经各主干分词器得到离散目标序列。选择 Piper 的理由是其在极短话语尤其是孤立词上表现更稳，而 TORGO 含大量孤立词且 UASpeech 全部为孤立词。固定音色提供一致声学目标并减少说话人变异，但目标音色未必对应患者本人，内容与音色解耦程度随架构而异。

三阶段流程从左到右依次为前端对齐学习、有监督生成适配与序列精调，各阶段冻结与更新范围不同。下图用虚线箭头标出监督与反馈方向，有助于看清梯度流向与解码路径，是理解参数冻结边界的关键。

[![原论文 Figure 2：Three-stage training of CP-DSR. Stage 1 adapts the SSL encoder and frontend CTC head.](https://arxiv.org/html/2612.12745v1/training_pipeline.svg)](https://arxiv.org/html/2612.12745v1/training_pipeline.svg)

*论文图 2：三阶段训练：前端对齐学习、有监督生成适配与序列策略精调（原论文 Figure 2）。*

图中阶段一仅更新编码器与前端对齐头，阶段二冻结前端与波形合成并训练适配器、辅助头与选定生成参数，阶段三冻结识别器并以转写误差为奖励仅更新自回归策略。解码始终使用主干原生部件，伪目标单元损失与生成侧对齐损失共同约束阶段二，组采样与冻结识别转写支撑阶段三。

有监督阶段的损失由单元似然与生成侧对齐损失加权组成。其中 \(s^{*}\) 为伪目标单元序列，\(h^{dec}\) 为生成器在语音单元位置的隐状态，\(g\) 为训练期附加的辅助头，\(u\) 为与前端一致的语言目标，系数 \(\lambda\) 在前 1,000 步内从 0 线性增至 0.3。

\[\mathcal{L}\;=\;\underbrace{-\log p_{\theta}(\mathbf{s}^{\ast}\mid\mathbf{E})}_{\mathcal{L}_{\mathrm{tok}}}\;+\;\lambda\,\underbrace{\mathcal{L}_{\mathrm{CTC}}\!\left(g(\mathbf{h}^{\mathrm{dec}}),\,\mathbf{u}\right)}_{\mathcal{L}_{\mathrm{gen\text{-}ctc}}},\]

该目标同时要求生成正确的伪目标单元并使生成隐状态可对齐到目标文本。仅用单元损失时，模型按教师强制学习局部预测，容易在自由生成时偏离。辅助对齐损失提供内容正则，使生成轨迹整体更贴近语言目标。若 \(\lambda\) 过大，生成可能过度迎合对齐而损失声学自然度，若过小则内容约束不足。梯度流向适配器、辅助头与选定生成参数，不更新前端与声码器。

#### 以转写误差为奖励的组相对优化

有监督似然不直接优化可懂度，原文引入组相对策略优化作为可选终段。对同一软前缀采样 \(K\) 个候选序列，每条解码为波形后经冻结识别器转写，以与参考文本的误差负值作为奖励。TORGO 用词错误率，普通话用拼音转换后的序列错误率。组内归一后的优势记为 \(A_{k}\)，候选长度记为 \(M_{k}\)。

\[\mathcal{L}_{\mathrm{GRPO}}=-\frac{1}{K}\sum_{k=1}^{K}A_{k}\sum_{m=1}^{M_{k}}\log p_{\theta}\left(s_{m}^{(k)}\,\middle|\,s_{\lt m}^{(k)},\mathbf{E}\right).\]

该式的直觉是用组内相对好坏代替学到的价值评估模型。同一输入的多个采样构成相互比较的基线，优于均值的候选获得正优势并被增强，劣于均值的候选被抑制。若某组全部候选转写相同，优势趋零而不产生梯度，避免无效更新。该阶段仅更新自回归生成器的可训练部分，编码器、适配器、对齐头与声码器冻结，码本预测器与非自回归部分也不参与更新。

### 多语料内容准确率与人工听感的实测表现

#### 文本不相交与跨语料评测协议

评测公平性首先体现在划分与指标方向。TORGO 主实验采用文本不相交且说话人相关划分，测试文本在训练中未出现，测试说话人出现在训练中，另做留一说话人评测考察未见说话人。UASpeech 在 B1 与 B3 上训练或适配并在 B2 上测试，CDSD 采用说话人相关 8 比 1 比 1 划分。内容指标均为越低越好，TORGO 用固定 Whisper-medium 词错误率，UASpeech 用 Jasper 贪心解码加精确词匹配，CDSD 用固定 Conformer 字错误率以避免分词依赖。测试话语均排除在伪目标生成与三阶段之外。

需要区分自动指标与人工听测。音素错误率、预测质量与说话人相似度分别刻画发音准确性、预测质量与音色接近度，其中 UTMOS 与相似度为神经代理或嵌入余弦，并非人工平均意见分。人工部分仅 6 位听众与每集 9 条话语，每对组合仅一次转写，自然度为 1 至 6 名排序，样本量小，结论仅描述所评话语。UASpeech 基线为文献报告值，源词错误率与本文实测不一致，因此同时报告相对约减以对齐不同起点。

#### 主结果与跨语料表现

TORGO 主结果的精简子表保留原始全部 5 列与关键行，完整表含分隔行与全部四个主干，此处为聚焦可比行略去分隔行，数值与精度保持原样。评估器为固定 Whisper-medium，参考与假设均经小写与去标点归一，严重度分组覆盖轻度、中度与重度。

| Method | Mild | Moderate | Severe | Overall |
| --- | --- | --- | --- | --- |
| Original dysarthric speech | 0.1866 | 0.3137 | 1.0074 | 0.5726 |
| Zero-shot ASR–TTS | 0.2500 | 0.3882 | 0.8861 | 0.5599 |
| Fine-tuned ASR–TTS | 0.2394 | 0.2588 | 0.6139 | 0.4051 |
| Unit-based DSR | 0.3099 | 0.5020 | 0.7698 | 0.5589 |
| Flow-matching DSR | 0.4683 | 0.7020 | 0.9332 | 0.7306 |
| CP-DSR (Qwen3-TTS) | 0.2218 | 0.3255 | 0.4653 | 0.3542 |
| CP-DSR (GPT-SoVITS) | 0.2641 | 0.3451 | 0.5223 | 0.3966 |
| CP-DSR (VALL-E) | 0.1620 | 0.2392 | 0.4629 | 0.3118 |
| CP-DSR (CosyVoice2) | 0.1901 | 0.2588 | 0.4134 | 0.3043 |

上表显示四个主干整体词错误率均低于复现对比系统。CosyVoice2 主干以 0.3043 居首，较最强基线微调识别与合成级联的 0.4051 实现原文报告的 24.9% 相对降低，较原始障碍语音的 0.5726 实现 46.9% 降低。VALL-E 主干以 0.3118 居次，并在轻度与中度组分别以 0.1620 与 0.2392 最优，CosyVoice2 主干在重度组以 0.4134 最优。基于单元与流匹配的重建在轻度与中度上反而高于源语音，说明保留本已清晰内容同样困难。

跨语料方面，留一说话人评测与普通话评测的逐说话人明细见原文完整表格，此处仅呈现孤立词基准的精简子表。该子表保留原文全部 11 列，仅选取最强文献系统与本文实测源及重建行，完整表另含其余文献基线。不同源错误率使绝对值不可直接等同，需同时观察相对约减。

| Method | Overall WER | Overall RR | F02 WER | F02 RR | F04 WER | F04 RR | M05 WER | M05 RR | M07 WER | M07 RR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ASR–TTS† | 75.30 | 17.30 | 81.60 | 14.91 | 75.40 | 7.71 | 74.20 | 18.46 | 70.00 | 26.78 |
| EA-VAE [18]† | 62.19 | 31.70 | 63.81 | 33.46 | 62.60 | 23.38 | 61.72 | 32.18 | 60.64 | 36.57 |
| Source (our measurement) | 87.75 | — | 95.30 | — | 74.10 | — | 87.10 | — | 94.50 | — |
| CP-DSR (CosyVoice2) | 57.38 | 34.61 | 56.40 | 40.82 | 55.90 | 24.56 | 57.90 | 33.52 | 59.30 | 37.25 |

上表精简子表显示重建系统整体词错误率为 57.38%，低于最强文献可比系统 EA-VAE 的 62.19%，相差原文报告的 4.81 个百分点。相对约减达 34.61%，高于 EA-VAE 相对其自身源的 31.70%，并在四个说话人上词错误率与相对约减均占优，其中 F02 相对约减达 40.82%。由于文献源为 91.05% 而本文实测源为 87.75%，直接比较绝对值需谨慎，相对约减提供了起点归一后的视角。

人工听测的完整小表如下，误差为 TORGO 词错误率与 CDSD 字错误率，自然度为平均名次，数值均为百分比或名次原样保留。该表样本量小但覆盖原始语音、零样本与微调级联、基于单元与流匹配系统以及本文重建系统。表后将结合分布图说明可懂度与自然度的对应关系。

| Method | TORGO Error | TORGO Rank | CDSD Error | CDSD Rank |
| --- | --- | --- | --- | --- |
| Original speech | 72.22 | 5.76 | 84.21 | 4.52 |
| Zero-shot ASR–TTS | 59.26 | 2.48 | 64.91 | 4.09 |
| Fine-tuned ASR–TTS | 51.85 | 2.24 | 26.32 | 2.19 |
| Unit-based DSR | 74.07 | 3.69 | 87.72 | 3.98 |
| Flow-matching DSR | 103.70 | 4.63 | 108.77 | 5.04 |
| CP-DSR (CosyVoice2) | 40.74 | 2.20 | 8.77 | 1.19 |

上表显示重建系统在两集人工转写误差均为最低，TORGO 为 40.74%，CDSD 为 8.77%，较微调级联的 51.85% 与 26.32% 优势明显。自然度在 TORGO 与级联相当，分别为 2.20 与 2.24，在 CDSD 以 1.19 明显领先。下图给出转写柱状与排序分布的像素结构，左侧柱长越短越好，右侧深蓝占比越高表示首位越多，为理解平均名次提供分布视角。

[![原论文 Figure 8：Human evaluation on TORGO and CDSD.](https://arxiv.org/html/2612.12745v1/human_evaluation_blue_1x4.svg)](https://arxiv.org/html/2612.12745v1/human_evaluation_blue_1x4.svg)

*论文图 8：人工转写错误率与自然度排序分布：重建系统在两语料均居首（原论文 Figure 8）。*

图中左侧两组转写柱状中重建柱最短，右侧两组排序堆叠中重建行深蓝首位占比最高，在 CDSD 首位占比达 81.5% 且其余均为第二位，在 TORGO 首位占比为 40.7%。该分布与上表平均名次一致，但同样受限于小样本，仅支持所评话语范围内的可懂度与自然度判断，不能外推到全部语料。预测质量与相似度的权衡在附录完整表中进一步展开。

### 压缩边界与连续表示及两项训练目标的归因

#### 池化边界与表示形式的对照

为检验压缩增益是否仅来自长度缩短，原文以相同预测段数的均匀切分替代对齐引导的非空白池化，同时改变边界位置与是否包含空白帧。为检验连续特征是否超出标记不确定性，原文以预测标记嵌入与后验分布替代连续编码特征。以下精简子表保留原文全部 3 列，仅略去两类分隔行，数值保持原样，均为未精调的阶段二 CosyVoice2 结果。

| Setting | WER ↓ | PER ↓ |
| --- | --- | --- |
| Full Stage 2 | 0.3521 | 0.2844 |
| Uniform pooling | 0.4592 | 0.3624 |
| Hard-label conditioning | 0.4072 | 0.2981 |
| Posterior conditioning | 0.4305 | 0.3255 |

上表显示完整阶段二词错误率为 0.3521，音素错误率为 0.2844。均匀池化使两项分别升至 0.4592 与 0.3624，说明仅缩短长度不能复现对齐引导的效果。硬标记条件与后验条件分别升至 0.4072 与 0.4305，音素错误率也同步上升，说明保留标记不确定性仍不足以替代连续特征。线性探针与可视化进一步表明，从对数梅尔到前端特征再到压缩向量与软前缀，词身份线性可分性上升而严重度与说话人可分性下降。

压缩行为的像素证据如下，左中两面板横轴均为含空格的参考字符数，纵轴分别为前端帧数与压缩运行数，右面板为同文本跨说话人变异系数。该图有助于判断压缩后长度是否更贴近语言内容而非输入时长，颜色区分轻度、中度与重度。

[![原论文 Figure 3：CTC-guided compression on TORGO.](https://arxiv.org/html/2612.12745v1/ctc_duration_main.png)](https://arxiv.org/html/2612.12745v1/ctc_duration_main.png)

*论文图 3：压缩前后长度与文本长度关系及同文本跨说话人长度变异变化（原论文 Figure 3）。*

图中左面板点云分散且严重样本纵向拉长，与字符数的等级相关仅为 0.491，中面板点云紧贴对角线且相关达 0.861。右面板每条细线为一个文本压缩前后的变异系数，粗红线连接中位数并从 0.324 降至 0.079，40 个文本中有 37 个下降。附录完整分析给出保留长度比中位数在轻度、中度与重度分别为 5.93%、3.75% 与 4.07%，无单调严重度趋势，支持压缩削弱时长变异而不简单依赖文本长度。

#### 生成侧约束与序列精调的增益

训练目标消融区分两处增益。生成侧对齐在不引入精调时比较，序列精调则比较各主干有无组相对优化。以下完整小表未裁剪任何行列，粗体含义以原文为准，表后将聚焦三组均改善与个别持平的差异。该对照均在文本不相交且说话人相关的 TORGO 测试集上进行。

| Setting | Mild | Moderate | Severe | Overall |
| --- | --- | --- | --- | --- |
| Qwen3-TTS |  |  |  |  |
| w/o GRPO | 0.2148 | 0.3255 | 0.4703 | 0.3542 |
| w/ GRPO | 0.2218 | 0.3255 | 0.4653 | 0.3542 |
| GPT-SoVITS |  |  |  |  |
| w/o GRPO | 0.2817 | 0.3843 | 0.5446 | 0.4221 |
| w/ GRPO | 0.2641 | 0.3451 | 0.5223 | 0.3966 |
| VALL-E |  |  |  |  |
| w/o GRPO | 0.2218 | 0.3373 | 0.5322 | 0.3860 |
| w/ GRPO | 0.1620 | 0.2392 | 0.4629 | 0.3118 |
| CosyVoice2 |  |  |  |  |
| w/o GRPO | 0.2250 | 0.3020 | 0.4730 | 0.3521 |
| w/ GRPO | 0.1901 | 0.2588 | 0.4134 | 0.3043 |

上表显示 GPT-SoVITS、VALL-E 与 CosyVoice2 在轻度、中度与重度三组均改善，整体分别从 0.4221 降至 0.3966、从 0.3860 降至 0.3118、从 0.3521 降至 0.3043。Qwen3-TTS 整体保持 0.3542 不变，重度略改善而轻度变差，中度持平，呈现与主干相关的增益差异。需要指出的现象是患者音色级联虽提升相似度但大幅推高音素错误率，内容与音色之间存在明显权衡。

### 适用边界复现核对与工程选型建议

当前结论成立依赖若干明确前提。文本不相交保证测试文本未见，但说话人相关设定仍允许说话人重叠，留一说话人结果增益幅度小于说话人相关设定。UASpeech 为文献报告对比而非完全复现对照，源错误率不同使绝对值不可直接等同，需以相对约减辅助判断。CDSD 未施加 TORGO 式文本不相交约束，录制实例不相交但文本可重叠。人工评价样本小且无方差与置信区间报告，自动指标亦未报告多次运行波动。

复现核对需区分三件事。论文给出了展示页链接并提到代码与基线实现，但代码是否已公开可用尚无法确认，展示材料能否顺利打开也需以实际访问情况为准，本文不补充链接细节与主观听感。伪目标依赖 Piper 固定音色合成，普通话与英语前端起点不同，低秩适配设置按语言与模块而异，阶段三奖励识别器与拼音转换流程需与原文一致才能复现序列精调增益。

工程选型上，若首要目标是内容准确率且允许离线整句输入，CosyVoice2 主干在三语料综合最稳，VALL-E 在轻中度英语上可作为备选。若需患者音色保持，现有软前缀偏向内容而削弱说话人可分性，需额外说话人条件与解耦目标，不宜直接依赖内容前缀保留音色。若面向实时通信，当前需要完整话语输入，因果前端、增量压缩与分块生成均未实现，延迟与吞吐尚无实测数据，不宜直接部署为流式方案。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长等信号规格，仅说明编码器输出为帧级特征并压缩为运行级向量，合成侧沿用各主干原生声码器与分词器。
- **训练与评测数据**：英语阶段一与阶段二联合使用 LibriTTS-clean 与目标语料训练分区，阶段三仅用目标语料训练分区，普通话仅用 CDSD，测试话语均排除在伪目标生成与三阶段之外。
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅说明每条话语采样 4 个候选、温度 0.8、top-p 0.95、top-k 25，以及阶段三学习率设置。
- **核心超参数与配置**：英语 Qwen3-TTS 与 CosyVoice2 在阶段二使用秩为 2 与缩放为 8 的低秩适配，普通话 CosyVoice2 使用秩为 8 与缩放为 16，单元损失权重为 1，生成侧对齐系数在前 1,000 步内从 0 线性增至 0.3。
- **推理速度与部署开销**：原文未报告实时率、首包延迟与显存占用，仅说明推理时无需中间文本假设并直接以软前缀驱动自回归生成，当前需要完整话语输入。
- **开源产物与协议状态**：论文提到了展示页链接与代码及基线实现，但代码是否已公开可用尚无法确认，具体以链接实际访问情况为准。
- **附录与补充材料要点**：附录给出患者音色条件配置、按严重度分组的策略精调分解、辅音类别失配率、压缩比与线性探针分析，以及 6 位听众与每集 9 条话语的听测流程与排序分布。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.12745v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TORGO 上四个 CP-DSR 变体总体 WER 均低于最强复现微调级联，CosyVoice2 以 0.3043 显著低于基线 0.4051 且重度组从 1.0074 降至 0.4134。

- 核心优势：直接消融证实接口不可替代，均匀池化使 WER 从 0.3521 升至 0.4592，去除生成侧 CTC 升至 0.3796，GRPO 使 CosyVoice2 从 0.3521 降至 0.3043。

- 主要短板：内容准确率以自然度与音色为代价，CosyVoice2 的 UTMOS 为 3.7503 低于 Piper 级联 3.9584，SS 为 0.1972 低于患者音色级联 0.2964，未实现全指标最优。

- 主要短板：推理需等待整句结束且原文未给出延迟吞吐硬件口径，不支持流式重建，人工每数据集仅 9 条话语且未报告置信区间，UASpeech 因源 WER 差异仅能作文献参照。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
