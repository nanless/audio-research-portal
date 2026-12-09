---
title: "TC-BiMamba: Efficient Dynamic-Chunk Bidirectional Mamba for Unified Streaming and Offline ASR"
date: 2026-12-01
draft: false
description: "针对统一流式与离线识别中固定块双向建模难兼顾多档延迟与训练膨胀问题，TC-BiMamba 以块内翻转的整序列训练实现动态块建模，在 AISHELL 与 LibriSpeech 上优于可比规模 U2++ 并接近外部固定延迟结果，代价是拼接边界流式仍有未胜出项且重打分长输入显存仍增长。"
tags: ["状态空间模型", "流式处理", "语音", "语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "跨块翻转的双向 Mamba 如何兼顾多档延迟与训练效率"
paper_digest_original_title: "TC-BiMamba: Efficient Dynamic-Chunk Bidirectional Mamba for Unified Streaming and Offline ASR"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.330"
paper_digest_workbench_source_sha256: "23d2808f511e276356d4e27f8532b204992e18118a3913c40dcb22208aed4e2d"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.330/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.330.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对统一流式与离线识别中固定块双向建模难兼顾多档延迟与训练膨胀问题，TC-BiMamba 以块内翻转的整序列训练实现动态块建模，在 AISHELL 与 LibriSpeech 上优于可比规模 U2++ 并接近外部固定延迟结果，代价是拼接边界流式仍有未胜出项且重打分长输入显存仍增长。"
paper_digest_reader_sections: [{"heading":"统一流式与离线识别为何难以兼顾延迟与长时记忆","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"TC-BiMamba 如何用一套编码器支撑多种延迟档","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"跨块翻转如何实现序列级动态块训练","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"动态块采样、联合损失与两遍解码如何协同","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多数据集与长语音上的精度与显存表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"双向建模、卷积与融合方式各自带来什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China"],"name":"Jing Peng"},{"affiliations":["AISpeech Ltd, Suzhou, China"],"name":"Qingshun She"},{"affiliations":["School of Electronic Information and Communications, Huazhong University of Science and Technology, Wuhan, China"],"name":"Yangui Fang"},{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China"],"name":"Yu Xi"},{"affiliations":["School of Computer Science, Nanjing University, Suzhou, China"],"name":"Shuai Wang"},{"affiliations":["X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China"],"name":"Kai Yu"}]
paper_digest_abstract_sha256: "c011f3e3485deb4636c82461464f8d18385cdc4a81f234393015e567e289efa7"
paper_digest_sidecars: {"citation.bib":{"sha256":"7530c6cd626efdd11106c3264febe8ce0e139105b00dae3b3d38b069b8d37567","url":"/audio-research-portal/client/papers/2026-12-01/conference-1cae41378efea4b0a4109b39/citation.bib"},"citation.json":{"sha256":"d7129dc0306627d1c577e34720605848500262bdc587155f8c1ef940014bf49f","url":"/audio-research-portal/client/papers/2026-12-01/conference-1cae41378efea4b0a4109b39/citation.json"},"citation.ris":{"sha256":"4c6852d2fe0d0c6d9356363d67a366c1ec1692ca61049e525c46a1a255130064","url":"/audio-research-portal/client/papers/2026-12-01/conference-1cae41378efea4b0a4109b39/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"110f3b191cad5a6014205ebf91891038d001b803d0af07e1c8c1b7cfd45aa1c3","url":"/audio-research-portal/client/papers/2026-12-01/conference-1cae41378efea4b0a4109b39/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.330"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.330"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.330"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.330/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.330.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "df0a9690eecb3dda1ce381302791946ca93738d148fb4587c40e3654734a9cf2"
paper_digest_api_reader_plan_sha256: "6dac1ff6affe1a7dd0554fc204678c6b1b710be16a4406b208c06c405d44fcf6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "675e44cfbac5eced95bb25b520ec849c9243c0b76073c368db6345a63930b84b"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "df578764079e3c9b9f8a4490ec87903a086c77e2e57d24ec5cc82fc22def56f7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2461f38b525873ae56cea08d9ddd8758e896a11f6081fe673304cbcf0e1e9870"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "29d493114952147770964637f3f1a78af4144b756e79c9438b55fa9c5060448c"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "状态空间模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 跨块翻转的双向 Mamba 如何兼顾多档延迟与训练效率

> 英文题目：*TC-BiMamba: Efficient Dynamic-Chunk Bidirectional Mamba for Unified Streaming and Offline ASR*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.330`
> DOI：`10.18653/v1/2026.findings-emnlp.330`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.330/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.330.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jing Peng：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China
- Qingshun She：AISpeech Ltd, Suzhou, China
- Yangui Fang：School of Electronic Information and Communications, Huazhong University of Science and Technology, Wuhan, China
- Yu Xi：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China
- Shuai Wang：School of Computer Science, Nanjing University, Suzhou, China
- Kai Yu：X-LANCE Lab, School of Computer Science, Shanghai Jiao Tong University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 统一流式与离线语音识别要求同一模型同时支持全上下文高精度转写与低延迟增量输出，输入为 80 维滤波器组特征，输出为中文字符或英文子词序列。基于 Transformer 或 Conformer 的主流路线依赖 \(T \times T\) 自注意力交互与左上下文缓存，在长语音流式推理中出现注意力掩码、历史缓存与显存随保留历史增长的矛盾。无注意力的延迟受控双向 Mamba 将后向分支限制在固定块内，只能绑定单一延迟，若直接扩展为动态块训练，需把 \(B \times T \times D\) 的序列物理切分为 \((B N_c) \times C \times D\) 的短块，使后向分支处理序列数扩大 \(N_c\) 倍，训练吞吐与显存效率下降。

**核心思路与方法架构：** 与最接近的 LC-BiMamba 相比，TC-BiMamba 的实质增量是将块内局部未来建模改写为序列级块感知排序训练，保留前向 Mamba 按原始时序扫描，取消按块切分与状态重置。编码器输入为经 2 层卷积 4 倍下采样后的序列 \(X\)，维度为 256 或 320，论文明确在 10 ms 帧移与 4 倍下采样下每个块单元对应约 40 ms。训练时每批采样一个块大小 \(C\)，对补齐序列逐块反转得到 \(\tilde{X}\)，后向 Mamba 在完整长度上连续传播状态后再逆置换恢复时序，经可学习门控按通道融合双向输出并接卷积增强局部声学建模。混合解码器以 Mamba 建模左到右与右到左标签依赖并保留交叉注意力对齐编码器输出，推理时先由 CTC 前缀束搜索生成 N-best 再加权重打分重排，块大小 \(C\) 在推理时直接控制右向窗与延迟，\(C = T\) 即退化为离线全上下文扫描。

**关键实验与核心代价：** 在 AISHELL-1 上，TC-BiMamba（S）离线重打分 CER（字符错误率，越低越好 ↓）从 U2++ 的 5.31% 降为 5.25%，Chunk16 设置下从 5.75% 降为 5.70%，对应 CTC 路径分别从 6.12% 降为 5.92% 与从 6.78% 降为 6.60%。在 LibriSpeech test-clean 上，TC-BiMamba（L）离线重打分 WER（词错误率，越低越好 ↓）为 2.97%，低于 U2++（47.05 M）的 3.32% 与同参数块切分对照 TC-BiMamba（L）-CS 的 3.07%，TC-BiMamba（L）参数量为 70.76 M，大于该 U2++ 基线但少于外部报告 LC-BiMamba 的 118.70 M。本文未涉及人工主观听测，均为错误率与显存指标。关键消融显示去除后向分支的 UniMamba 明显退化，去除卷积或改用拼接融合均未带来提升。代价方面，Trans-Chunk 相对块切分实现 1.3 倍训练加速与约 50% GPU 显存下降，长语音上 CTC 路径显存在 10 s 到 160 s 保持在 0.41 GB 至 0.66 GB 区间，而重打分路径在超长输入上仍增长。

**适用边界与深读导览：** 结论成立前提是普通话与英语朗读语音及 60 s 拼接长语音评测，块大小与 40 ms 延迟换算依赖 4 倍下采样与 10 ms 帧移，多语言与生产规模验证仍是未来工作，重打分路径不适合整段超长录音，更适合端点切分后使用。本文未提供音频试听页。欲深究块内翻转置换与门控融合公式、动态块采样分布及长语音显存与 60 s 拼接 WER 细节，可查阅下方方法概述和架构、实验结果与细节详述对应章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 统一流式与离线识别为何难以兼顾延迟与长时记忆

统一流式与离线语音识别希望用同一套参数同时服务两种部署形态，离线识别可以使用整句完整上下文追求准确率，流式识别则必须在严格延迟、显存与算力预算下增量输出部分假设。WeNet 工具与 U2 系列把这种统一具体化为完整上下文建模、动态块训练、CTC 前缀束搜索与两遍重打分，同一模型在离线与不同块延迟下运行。然而多数统一系统仍依赖注意力编码器或解码器，注意力掩码、左向缓存与记忆状态在长语音与工业流式场景下随保留历史增长而膨胀，形成延迟与显存之间的权衡，成为落地的物理瓶颈。

注意力开销可以用显式量级理解，全自注意需要计算 \(T \times T\) 的交互矩阵，上下文混合代价为 \(O(T^2)\) ，流式变体虽限制右向可见范围，仍常保留长度为 \(L\) 的左向缓存或记忆库，每层缓存代价约为 \(O(LD)\) ，其中 \(D\) 为隐层维度。Mamba 与选择性状态空间模型提供无注意力的长序列原语，用输入相关的递推状态转移概括历史，配合硬件感知的并行扫描实现线性序列复杂度。单向 Mamba 对流式友好，但输出仅依赖 \(x_{\le t}\) 的过去信息，而语音的声学消歧、边界检测与语言预测常需要有限右向窗口 \(x_{t:t+r}\) ，其中 \(r\) 为延迟预算允许的未来帧数，这使延迟可控的双向建模比简单替换注意力更为关键。

延迟控制双向 Mamba 的最近基线把后向分支限制在固定块内，块内翻转帧顺序以暴露局部未来上下文，再恢复原始顺序，构成固定延迟预算下的无注意力基线。该设计难以适配不同设备、网络与应用的多档延迟需求，若直接扩展为动态块训练，需要把序列物理切分为大量短块。为使形状变化显式化，设编码器输入为 \(X \in R^{B \times T \times D}\) ，取块长 \(C = 2\) 为例，\(X \in R^{50 \times 100 \times 256}\) 每条包含 \(N_c = \lceil T / C \rceil = 50\) 个块，后向模块输入形状变为 \(R^{2,500 \times 2 \times 256}\) ，有效批量膨胀为原来的 \(N_c\) 倍，显著拖慢训练吞吐并抬高显存占用。

核心矛盾因此不是 Mamba 能否替代注意力，而是双向 Mamba 能否在不切分短序列的前提下实现动态延迟可控，同时保留序列级状态传递与完整序列张量形状。TC-BiMamba 把局部未来建模表述为块感知的全序列排序，前向分支扫描原始时间顺序，后向分支扫描块内翻转后的重排序列再恢复顺序，块保持时间先后，递推状态跨块连续传递。较小 \(C\) 限制右向窗口，\(C = T\) 退化为离线全双向扫描，同一模型从而支持多档块延迟，编码器与 CTC 路径在长输入上保持显存稳定，并改善训练可扩展性。

### TC-BiMamba 如何用一套编码器支撑多种延迟档

要一次看清数据如何从声学特征走到文字输出，可沿整体结构自左向右追踪 3 段，训练时用动态块模拟多延迟，推理时用任意块延迟解码。最左为对数梅尔特征的时频输入，经 4 倍卷积下采样进入堆叠的 TC-BiMamba 编码器层，输出编码隐状态后分叉为 CTC 头与混合解码器两路，分别产生 CTC 输出与词元输出或重打分结果，右上角标注点明训练与推理的块策略差异。

[![原论文 Figure 2：Overall architecture of TC-BiMamba: (a) unified CTC/rescoring pipeline, (b) TC-BiMamba encoder…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a17655f20e28/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a17655f20e28/figure-2.png)

*论文图 2：统一识别整体流程与编码器层及双向解码器结构：下采样后双分支建模与重打分输出（原论文 Figure 2）。*

图中上半为总体结构，左侧可见 \(T \times F\) 标注的语谱图色块，经橙色下采样方框进入绿色编码器方框，中间以 \(T' \times d_{model}\) 标注的隐状态示意分出两条黑箭头，上路指向黄色 CTC 头与紫色 CTC 输出，下路指向蓝色混合解码器与紫色词元输出。下半左侧为编码器层，输入经归一化进入绿色双分支，前向与后向 Mamba 并行后汇入灰色相加融合，再经归一化与橙色卷积模块输出，右侧虚框注明跨块翻转见另一示意。下半右侧为混合解码器，编码隐状态同时送入左向与右向两个蓝色解码器，各自由标签嵌入经 Mamba 与交叉注意力及前馈网络汇合至底部重打分输出。

以 1 秒样本贯穿为例，80 维滤波器组按 25 ms 窗长与 10 ms 帧移提取约 100 帧，经两层核长 3 步长 2 的卷积实现 4 倍下采样后剩余约 25 帧。若隐层维度为 256 ，单条输入进入编码器时形状为 \(1 \times 25 \times 256\) ，依次经过 17 层小型配置的双向建模与门控相加及局部卷积，帧率不再变化，维度保持 256 ，最终输出 \(1 \times 25 \times 256\) 的编码序列。与 U2++ 基线相比，实质增量是用双向 Mamba 与卷积组合替代 Conformer 编码器，用双向 Mamba 解码器替代双向 Transformer 解码器，与固定块基线相比，改动是把物理切分改为序列级重排训练，从而保留批量维度并支持动态采样。

延迟控制落到块长 \(C\) 上，4 倍下采样与 10 ms 帧移使一个块单元对应约 40 ms ，Chunk16 对应约 640 ms ，\(C \ge 2\) 保证至少 2 帧局部未来，\(C = T\) 恢复离线全上下文。推理时只需改变分块而不改参数，同一模型可在响应优先的小块、精度优先的大块或离线之间切换，长录音可先走编码器与 CTC 路径保持稳定，重打分再用于端点切分后的片段或候选假设。

### 跨块翻转如何实现序列级动态块训练

理解训练加速的关键要对比两种后向组织方式，上半绿色为本文提出的跨块翻转机制，下半灰色为常规分块处理，两者都以块长 \(C = 4\) 与 12 帧三色块为例。前向均为 1 至 12 的原始顺序，后向均为块内翻转，但张量是保持整序列连续还是切成短块，直接决定批量是否膨胀与状态是否重置。

[![原论文 Figure 1：Illustration of the proposed Trans-Chunk mechanism and conventional chunk-wise processing with…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a17655f20e28/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a17655f20e28/figure-1.png)

*论文图 1：跨块翻转与分块处理的训练形态对比：整序列扫描保留状态传递，分块切分膨胀批量（原论文 Figure 1）。*

图中上半前向长条由黄蓝橙 3 段组成，数字为白色 1 2 3 4 与 5 6 7 8 与 9 10 11 12 ，顶部黑色长箭头向右，中间标注整序列翻转块，后向长条数字为黑色 4 3 2 1 与 8 7 6 5 与 12 11 10 9 ，底部仍为一根黑色长箭头，表明整序列一次扫描。下半前向相同，中间标注切分整序列并翻转，后向为 3 段分离小条，数字同样翻转，但底部为三根分离虚线箭头，各自独立向右，表明每个短块独立建模。颜色上黄蓝橙始终对应 3 个块位置，块顺序未变，只有块内顺序翻转，上下差异全部体现在是否切断连续性。

形式上对采样块长 \(C\) 满足 \(2 \le C \le T\) ，记 \(N_c = \lceil T / C \rceil\) 与 \(T_C = N_c C\) ，先沿时间补齐得到长度为 \(T_C\) 的序列，块内翻转置换为 \(\pi_C(kC+j) = kC+(C-1-j)\) ，重排保持块顺序只翻转块内。前向输出为原始输入的扫描，后向先扫描重排序列再经同样翻转恢复并裁剪补齐帧，翻转自逆保证回到原始时间顺序。两路恢复后记为前向与后向输出，以可学习门控按通道加权相加，再接卷积模块补足短程谱时线索，门控使每通道自适应平衡过去与有限未来。

因果性上原始帧 \(t = kC+j\) 的后向分支仅见同块未来集合，至多 \(C-1-j\) 个下采样帧，从不超过 \(C-1\) ，跨块递推状态按时间顺序进入当前块，只携带过去块信息，不泄露未来块。后向计算形状为 \(B \times T_C \times D\) 而非 \((B N_c) \times C \times D\) ，以上述 \(50 \times 100 \times 256\) 与 \(C = 2\) 为例，前者保持 50 条整序列，后者膨胀为 2,500 条长度 2 的短序列，前者保留跨块状态演化，后者每块重置，这正是 1.3 倍加速与约 50% 显存下降的来源。

### 动态块采样、联合损失与两遍解码如何协同

训练时每个小批量采样一个块长，记批内最大下采样长度为 \(l_{max}\) ，抽取均匀变量，若大于 0.5 则取全长做全上下文离线训练，否则从离散均匀中抽取流式块长，保证至少 2 帧局部未来。\(C = 1\) 被排除，因其不提供未来而退化为因果建模，采样上限 25 与下采样帧率结合覆盖从约 80 ms 到约 1,000 ms 的多档延迟，使单模型在训练中轮流经历离线与多种流式条件。

优化目标为 CTC 与序列到序列的联合损失，方向混合为左向与右向解码损失的加权，总损失为 CTC 与方向混合损失的加权，其中一个系数控制 CTC 与解码器权衡，另一个控制右向解码器占比，训练时两者均取 0.3 。梯度经交叉注意力回流到编码器，经门控同时更新前向与后向 Mamba 参数及卷积与解码器参数，原文未设置冻结模块，所有参数均参与更新，门控参数量小而允许通道级自适应。

推理分两遍，先由 CTC 前缀束搜索在选定块延迟下产生 N 最佳候选，波束宽度为 10 ，再对每个候选计算解码得分与总分，其中各项为同候选的对数概率，解码时两个插值权重均取 0.5 ，输出总分最高者。编码器与 CTC 路径可按块流式推进，混合解码器通过交叉注意力对齐不同长度的编码帧与标签序列，重打分需要较完整编码上下文，因而长输入更适合先用 CTC 输出再对片段重打分。

实现基于 WeNet 工具，输入为 80 维滤波器组，应用频谱增强、变速扰动与频谱切分增强，AISHELL-1 与 AISHELL-2 词表分别为 4,232 个汉字与 5,257 个汉字，LibriSpeech 为 5,002 个词元。优化用 Adam ，25,000 步预热，峰值学习率为 0.001 ，动态组批至多 15,000 帧，在 NVIDIA RTX 3090 GPU（并行计算硬件）上训练，中文模型训练 100 轮次并平均验证损失最低的 10 个检查点，英文模型训练 120 轮次并平均最后 30 个检查点。小型配置编码器为 17 层，大型在英文上增至维度 320 与卷积核 15 ，对照用的分块变体保持同参以隔离训练形态影响，系统性实时率评测原文未披露。

### 多数据集与长语音上的精度与显存表现

评测公平性需先看数据与规模，训练量约为 178 小时、1,000 小时与 960 小时，中文用 CER（字符错误率）衡量，英文用 WER（词错误率）衡量，方向均为越低越好。小型模型参数量约为 47.03 M ，与 U2++ 的 46.11 M 处在可比量级，同库、同特征、同束宽与同插值权重下对比，固定延迟基线的数字为外部报道，官方实现不可用故非同库复现。长语音为约 60 秒拼接构造，非真实会议录音，重打分记为 Res ，CTC 为首遍结果，全程无人工听测与方差区间报告，结论依赖错误率数值趋势。

#### 短语音精度

下表精简自原文完整 Table 1（本精简表未列出其他消融行），聚焦 AISHELL-1 离线与 Chunk16 两档，列为离线重打分、离线 CTC 与参数量，行选 U2++ 、最优加法融合配置、卷积增强 Mamba 对照与单向对照，用以判断双向与注意力替代是否同时兼顾离线与流式。

| Test set | Model | Res | Offline CTC | Params (M) |
| --- | --- | --- | --- | --- |
|  | U2++ | 5.31 | 6.12 | 46.11 |
|  |  | 5.25 | 5.92 | 47.03 |
|  | ConMamba | 5.38 | 6.33 | 47.13 |
|  | UniMamba | 6.28 | 7.43 | 45.36 |

在当前展示的 4 行子集中，加法融合小型配置离线重打分 5.25% 与离线 CTC 5.92% 均为最低，对应 U2++ 为 5.31% 与 6.12% ，Chunk16 两项为 5.70% 与 6.60% ，对应 U2++ 为 5.75% 与 6.78% ，原文表述为双模式一致的温和改善。单向变体在两档均为 6.28% 与 7.43% ，明显退化，证实即使流式模型也需要局部未来，卷积增强 Mamba 对照为 5.38% 与 6.33% ，弱于显式双向结构。此处仅断言展示子集内的排序，不外推为原文全表的逐列最优。

#### 长语音稳定性

下表精简自原文完整 Table 4 ，为 60 秒拼接长语音的离线与 Chunk16 对比，前两数据行对应 Clean-60s ，后两数据行对应 Other-60s ，原文的空分隔行本精简表未列出，列为两档下的重打分与 CTC ，用以检验长输入下编码器与 CTC 路径是否稳定。

| Test set Model | Offline Res | CTC | Chunk16 Res | CTC |
| --- | --- | --- | --- | --- |
| U2++ | 7.20 | 7.35 | 7.63 | 7.76 |
| TC-BiMamba(S) | 5.67 | 5.87 | 8.52 | 8.83 |
| U2++ | 23.35 | 23.54 | 24.45 | 24.58 |
| TC-BiMamba(S) | 15.33 | 15.48 | 21.53 | 21.78 |

离线重打分由 7.20% 降至 5.67% 对应干净长语音，由 23.35% 降至 15.33% 对应困难长语音，CTC 趋势相同，显示长输入编码优势。Chunk16 下困难集仍由 24.45% 降至 21.53% 保持领先，但干净集由 7.63% 升至 8.52% 出现未胜出项，提示拼接边界与有限右向在干净流式下仍敏感。实践含义是长录音以编码器与 CTC 为主路径，重打分更适合端点切分后的片段或精选假设，而非整段未切分录音。

### 双向建模、卷积与融合方式各自带来什么

为确认增益来源，原文做多组控制消融，保持参数量级可比，只改一处结构，中文两套数据分别检验，英文多延迟检验泛化。单向对照去掉后向分支并增至 32 层以补参数，卷积增强对照沿用同动态块流程，解码器对照在混合与双向 Transformer 间切换，融合对照在相加与拼接间切换，分块对照保持同参只换训练形态。

下表精简自原文完整 Table 1（本精简表未列出离线列与部分消融行），聚焦 AISHELL-2 的 Chunk16 重打分与 CTC ，行选 U2++ 、拼接融合与加法融合小型配置，列为流式两项与参数量，用以判断融合方式与跨数据集泛化。

| Test set | Model | Res | Chunk16 CTC | Params (M) |
| --- | --- | --- | --- | --- |
|  | U2++ | 6.74 | 7.72 | 47.36 |
|  |  | 6.70 | 7.59 | 48.51 |
|  |  | 6.43 | 7.53 | 48.28 |

在当前展示的 3 行子集中，加法融合 Chunk16 重打分 6.43% 与 CTC 7.53% 均为最低，对应 U2++ 为 6.74% 与 7.72% ，拼接融合为 6.70% 与 7.59% ，原文指出拼接虽在该数据集离线 CTC 曾最优，但重打分与流式仍以加法更强，而统一目标更看重后者。离线侧原文报道由 6.41% 降至 6.00% ，流式侧由 6.74% 降至 6.43% ，显示小数据之外的泛化，此处排序仅限展示子集。

其余消融未在展示子集中，去卷积、换解码器或换拼接均未超越最终配置，卷积增强结构弱于显式双向，作者假设 Conformer 式的前馈与 Mamba 的输入相关投影及门控存在冗余。LibriSpeech 多延迟趋势见原文完整 Table 2（本精简表未列出），此处不做逐列最优断言，原文描述为小型配置多数档优于 U2++ ，大型进一步改善干净集，固定延迟点仍部分强于本文。同参分块对照多数档不优于跨块翻转，训练加速 1.3 倍与约 50% 显存下降不牺牲精度，支撑序列级状态演化的假设。

### 假设边界、复现前提与工程选型建议

结论成立依赖受控前提，数据为标准普通话朗读与英文有声书朗读及拼接长语音，未覆盖多语种、口音、噪声会议与生产规模，60 秒拼接的边界人为引入，与真实长会议的端点与说话人切换不同。块内未来上限为 \(C-1\) 个下采样帧，跨块状态虽连续但仍按时间顺序，对拼接边界敏感的结果已在干净集流式长语音中显现，右向窗口固定而非按内容自适应。

未验证的部署条件包括系统性实时率、首包延迟与流式发射时延，峰值显存仅在 10 秒至 10,240 秒档报道，重打分显存随长度仍增长，主要增益来自编码器与 CTC 路径。原文建议的实践是长录音以编码器与 CTC 为主，重打分用于端点片段或精选假设，整段未切分重打分不在推荐路径内，小块偏响应，大块或离线偏精度，块长成为推理时延迟旋钮。

复现需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行，原文未披露公开链接，需按同工具、同特征、同超参与同平均策略重建。中文平均验证损失最低的 10 个检查点，英文平均最后 30 个检查点，动态块采样引入随机性，平均方式与随机种子均影响可比性，外部固定延迟数字因实现不可用只能作外部参考而非同库对照。

工程选型上，若参数预算与 U2++ 相当且需多档延迟，小型配置可作为替代，干净与困难短语音均有温和改善，长语音离线改善明显，困难集流式仍占优。若追求更高精度或更大右向，可增大维度与卷积核至大型配置，但需接受参数与算力代价。本任务为语音转写，无试听页可对照，选型应以 CER 与 WER 在目标延迟档的实测为准，并单独压测长录音分段策略。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：80 维滤波器组特征，25 ms 窗长，10 ms 帧移，2 层卷积 4 倍下采样，块单元约 40 ms，Chunk16 约 640 ms，采样率与码率原文未披露，实时率原文未披露
- **训练与评测数据**：AISHELL-1 约 178 小时，词表 4,232 个汉字，AISHELL-2 约 1,000 小时，词表 5,257 个汉字，LibriSpeech 约 960 小时，词表 5,002 个词元，60 秒拼接长语音为构造评测，测试含干净与困难集
- **算力与训练耗时**：NVIDIA RTX 3090 GPU 并行训练，动态组批至多 15,000 帧，中文模型训练 100 轮次，英文模型训练 120 轮次
- **核心超参数与配置**：Adam 优化，25,000 步预热，峰值学习率 0.001，训练时插值权重 0.3，解码时 0.5，波束宽度 10，小型编码器 17 层，扩展系数 4，状态维度 64，大型维度 320
- **推理速度与部署开销**：训练加速 1.3 倍，显存约降低 50%，长语音编码器与 CTC 路径显存稳定，重打分长输入仍增长，实时率与首包延迟原文未披露
- **开源产物与协议状态**：原文未披露代码与权重下载链接，也未说明可直接运行的系统，基于 WeNet 工具实现，需自行复现环境与流程
- **附录与补充材料要点**：附录为语言润色声明与参考文献，无额外证明，补充消融与许可限制原文未披露，失效案例在正文长语音部分讨论

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 6.7/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 5.4/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.330`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.330/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.330.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.330`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Trans-Chunk以块内翻转在完整序列上连续传播状态，保持B×T×D形状避免批量膨胀的序列级训练形式。

- 核心优势：在AISHELL-1/2与LibriSpeech三公开集上对比同规模U2++并含UniMamba去卷积拼接等多组直接消融与同参数块切分对照。

- 核心优势：长语音CTC路径10s至160s显存稳定在0.41GB至0.66GB，10240s仍可行而U2++两路径均OOM。

- 主要短板：宣称统一流式低延迟却未报告RTF与端到端延迟吞吐实测，仅有块大小到毫秒的理论换算与显存数值。

- 主要短板：第5.4节U2++在40s内更高效的表述与表3中10s至40s绝对值更小的数值存在字面出入且长表存在排版错位。

- 主要短板：与LC-BiMamba仅为无代码权重的外部报告比较且60s拼接Clean-60s Chunk16以8.52%差于U2++的7.63%。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
