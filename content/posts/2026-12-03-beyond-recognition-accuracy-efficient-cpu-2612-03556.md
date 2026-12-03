---
title: "Beyond Recognition Accuracy: Efficient CPU Streaming ASR for Dysarthric Speech"
date: 2026-12-03
draft: false
tags: [语音识别, SFT, 模型量化, 流式处理]
categories: [论文速递]
description: "针对构音障碍语音在 100 ms CPU 串流下的高可变性与延迟约束，论文以 66.1M 参数因果换能器加 510 词元移植与混合精度部署在官方测试集取得 31.73% WER 与 22.18% CER 并揭示清晰度主导误差，代价是稳定首字仍需 1.38 s 且极速原型精度不足。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.03556"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "超越识别精度：在 CPU 上兼顾精度与稳定的构音障碍流式识别"
paper_digest_original_title: "Beyond Recognition Accuracy: Efficient CPU Streaming ASR for Dysarthric Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.03556v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.03556v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.03556v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.quantization","label":"模型量化"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对构音障碍语音在 100 ms CPU 串流下的高可变性与延迟约束，论文以 66.1M 参数因果换能器加 510 词元移植与混合精度部署在官方测试集取得 31.73% WER 与 22.18% CER 并揭示清晰度主导误差，代价是稳定首字仍需 1.38 s 且极速原型精度不足。"
paper_digest_reader_sections: [{"heading":"构音障碍流式识别为何在因果与 CPU 约束下两难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"六段流程总览：数据整理到混合精度部署的实质改动","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双速率因果原型如何以固定状态融合快慢信息","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"随机块微调与混合精度量化的冻结边界和执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"官方测试集上贪心系统超越对照但稳定首字仍超 1 秒","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"清晰度分层与解码消融定位误差来源与计算代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现核对：延迟口径与未验证的部署条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Sanjid Hasan"},{"affiliations":["Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh"],"name":"Zaina Rahman"},{"affiliations":["Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh"],"name":"Suhita Islam Aurthi"},{"affiliations":["Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh"],"name":"Md Rashaduzzaman Rakib"},{"affiliations":["Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh"],"name":"Sadia Jahan Turabe"},{"affiliations":["Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh"],"name":"Md. Wasif Rahman"}]
paper_digest_abstract_sha256: "3663dcc5be24f86edf3f9ba184b493dc7e76fddf4ca8fec8c06fd60436c46d28"
paper_digest_sidecars: {"citation.bib":{"sha256":"860c49356c8f00992b1726a30f52b486d60541b8282e9daa1371623537054880","url":"/audio-research-portal/client/papers/2026-12-03/2612-03556/citation.bib"},"citation.json":{"sha256":"2dc50519e91db48da1aefca5e8f72dac72d90192e7b939581da73c2b431a5de4","url":"/audio-research-portal/client/papers/2026-12-03/2612-03556/citation.json"},"citation.ris":{"sha256":"fe74ea5c841bb53588b84d80c35ba1c5909fb630b8a5d0488a12cd63146fa3c0","url":"/audio-research-portal/client/papers/2026-12-03/2612-03556/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0a455cd625e956350e652910cd1e7c0df5fb942a695c4b51f61f42ab8ccf660f","url":"/audio-research-portal/client/papers/2026-12-03/2612-03556/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b3e30cc5c41780c23c4691a9014adf3393ed8b174deaf58600ce6b6df0d2a5b0"
paper_digest_api_reader_plan_sha256: "41a664c3f9d996a55e3fe686a865c18d5c2b8cebde5dbc1383c5d9c05d9ddf88"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6403968db7d2df9569852e66e9fc672c5799178323aa0b33fa737fcfbbc841ea"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "a528ca994623210cbe8bdd7e779bedba47e656f232a3d47b773741cd8c1ff9b5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "512e0eb39de97eb2994cd39d59f9b386a1352a503736a7f18778a846d96bdc93"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f9210cf4be88f0ef36130efd16b6657ec240cacfc4cdeeca47f3cb4c18f46413"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 超越识别精度：在 CPU 上兼顾精度与稳定的构音障碍流式识别

> 英文题目：*[Beyond Recognition Accuracy: Efficient CPU Streaming ASR for Dysarthric Speech](https://arxiv.org/abs/2612.03556v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 6.2/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 7.8/10
>
> 发表/录用标记：NeurIPS 2026


## 👥 作者与机构

- Sanjid Hasan：机构信息未能在本次解析中与作者逐人可靠绑定
- Zaina Rahman：Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh
- Suhita Islam Aurthi：Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh
- Md Rashaduzzaman Rakib：Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh
- Sadia Jahan Turabe：Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh
- Md. Wasif Rahman：Dept. of Computer Science and Engineering Khulna University of Engineering and Technology, Khulna 9203, Bangladesh

## 📌 核心摘要

**问题与瓶颈：** 本文处理 SAPC2 Track 2 的 CPU 流式构音障碍语音识别，输入为 16 kHz 单声道语音提取的 80 维对数梅尔滤波器组特征，系统须在无未来视野下按 100-ms 音频块增量输出含数字的文本。主流离线路线依赖全句非因果注意力与 GPU 推理，表 3 实测的微调 Parakeet RNN-T 离线为 22.22% WER 与 9.67% CER、Whisper large-v3 零样本离线为 36.56% WER 与 15.34% CER，但在 CPU 流式夹具中 RTF 高于 1.0 而无法实时运行。未适配的流式 Zipformer 在 Dev-501 上高达 58.20% WER 与 34.91% CER，说明典型语音预训练与紊乱构音之间存在显著域失配。ALS 平均 8.97 s 的慢速长句、Down 综合征平均 6.73 s 的短句、脑瘫与 Down 综合征群体的构音与节奏变异，以及训练集中 68% 重复语音助手指令与数字转写问题，共同构成准确率与稳定时延难以兼顾的根因。

**核心思路与方法架构：** 与预训练因果 Zipformer 基线相比，本文增量为保留原 500 行嵌入与连接权重的数字词表移植至 510 词元、随机因果块微调与多源增强，其余多速率因果编码器与无状态预测器结构保持不变。主系统为约 66.1M 参数预训练流式 Zipformer RNN-T，经 Icefall 框架微调，多速率因果编码器覆盖 50 Hz、25 Hz、12.5 Hz、6.25 Hz、12.5 Hz 与 25 Hz 六堆叠，配合无状态预测网络与剪枝 transducer 损失。训练随机在 16 帧与 32 帧因果块及 128 帧或 256 帧左上下文间切换，并叠加 SpecAugment、TORGO 与 41,850 条 Qwen 与 Kokoro 合成语音及 6 级声学失真，原 500 词元参数完整保留而新增 10 个数字行以缩放高斯噪声初始化且偏置置零。部署将编码器与连接器做 INT8 动态量化而轻量预测器保留 FP32，经 sherpa-onnx 以 100-ms 块在 CPU 上流式贪婪或 4 路改进束搜索解码并辅以尾部填充，直击因果约束与 CPU 时延约束。

**关键实验与核心代价：** 在官方 Test1 的 CPU 流式 100-ms 评测中，本文 INT8 贪婪系统取得 22.18% CER 与 31.73% WER，低于挑战基线的 34.59% CER 与 52.77% WER，绝对 CER 降低 12.41%，中位稳定首词元时延 TTFT-stable 为 1.38 s 而尾词元时延 TTLT 为 117 ms。在 100 条本地开发子集上，贪婪解码的 22.02% WER 与 14.70% CER 经 4 路束搜索降为 19.47% WER 与 12.59% CER，总 CPU 解码耗时从 140 s 变为 157 s，而 1.28 s 尾部填充进一步得到 19.44% WER 与 12.58% CER，但总耗时增至 277 s。437 样本人工感知标注显示 Zipformer 在清晰语音上为 19.30% WER 而在含糊不清语音上高达 57.28% WER，慢速语音为 21.02% WER，构音不精确、口吃与含糊语音集中在 33.56% 至 35.30% WER 区间。关键消融表明 INT8 4 路束搜索以 157 s 完成解码，快于 FP32 同配置的 457 s 约 2.9 倍且精度略优，而 2.70M 参数 Cadrate 原型虽取得更低 CPU 实时率与 P95 块时延却在未见说话人上出现高 WER。本任务为识别而非合成，原文未提供 MOS 或 UTMOS、DNSMOS 等听感代理指标，感知分析为作者重复聆听的人工清晰度标签而非听众打分。

**适用边界与深读导览：** 上述结论成立于 SAPC2 英语构音障碍语料、训练与评测零说话人重叠、sherpa-onnx 的 CPU 100-ms 流式夹具与混合精度 INT8 部署前提下，未覆盖构音不精确等 33.56% 至 35.30% WER 区间及含糊不清语音 57.28% WER 的高误识区间，以及脑瘫 36.0% WER 与 Down 综合征 40.5% WER 群体的稳定交互需求。Cadrate 从零训练无法泛化至未见说话人，57 例 Moonshine 零样本 67.78% 至 74.71% WER 与本地 100 条子集同官方 Test1 的分布差异亦限制跨硬件与长尾指令的直接外推，论文中未提及演示页。欲深究双速率因果融合公式、249 KiB 状态量推导与 15 组解码消融及 437 例标注协议，可查阅下方方法概述与实验结果及附录对应章节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 构音障碍流式识别为何在因果与 CPU 约束下两难

构音障碍属于运动性言语障碍，与帕金森病、脑瘫、肌萎缩侧索硬化、唐氏综合征及卒中等神经病因相关。它破坏发声控制与构音动作，带来含糊、缓慢或节律不规则的语音，且差异不仅存在于说话人之间，也会出现在同一句话内部。面向典型语音训练的常规识别系统在这种高度可变的声学分布下容易失效，这是后续设计的起点。

流式识别要求系统仅凭已到达的短音频块逐步输出文字，无法等待完整话语或利用未来上下文。本次第二赛道规定以 100 ms 音频块在 CPU 上严格串流推进，并同时考核精度与响应。精度以 CER（字错率）与 WER（词错率）衡量，数值越低越好。响应区分稳定首字延迟与尾字延迟，前者指首个不再改动的词稳定出现的时间，后者指尾字确认的时间，两者共同决定用户感知的卡顿与闪烁。

此前高精度系统多依赖离线大模型，例如参数量达 1.1B 量级的换能器与大规模弱监督模型。它们依赖全句非因果注意力与 GPU 推理，在 100 ms CPU 串流约束下实时系数超过 1.0，无法实时跟随语音。原始计算速度并不能代表用户感知的响应，因为局部假设修正与端点判定都会拉长等待。如何在紧凑因果换能器上兼顾精度与稳定延迟，仍是开放问题。

数据划分进一步收紧泛化要求。训练与开发集说话人零重叠，文本提示仍有 20.02% 重叠，迫使系统实现零样本说话人泛化。多数录音短于 10 s，肌萎缩侧索硬化组平均 8.97 s 最长，唐氏综合征组平均 6.73 s 最短。约 68% 训练文件共享重复的语音助手指令，去重与去流畅性归一后仅剩 88,694 条不同文本目标，词汇与声学多样性都受限。

### 六段流程总览：数据整理到混合精度部署的实质改动

原图 6 个方框自左向右以箭头串联，依次为数据、文本与词表、自适应、开放神经网络交换导出、CPU 串流与评测。框内标注 336,075 句 742.72 h 与 41,850 条合成语音、500 至 510 词元扩展、16 / 32 帧因果块与频谱增强、编码器与结合网络整数 8 位量化而预测网络保持 32 位浮点、100 ms 块贪心与 4 路波束解码，以及错误率与延迟加感知审计。沿箭头阅读即可一次看清主路径与分支汇合位置。

![原论文 Figure 1：Overview of our SAPC2 Track 2 streaming ASR pipeline, spanning domain-specific data curation,…](/audio-research-portal/images/papers/2612.03556/figure-1-95a99d794a1dc15d.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：六段流式识别流程：从数据整理与词表扩展到因果微调与 CPU 部署（原论文 Figure 1）。*

与离线大模型相比，实质改动集中在三处。第一，保留因果多速率编码器而放弃全句注意力，保证无未来上下文也可逐块推进。第二，移植 510 词元词表，直接输出 0 至 9 10 个数字而不覆盖原有 500 行嵌入与投影，新增行以缩放高斯噪声初始化且偏置置零。第三，以混合精度整数 8 位导出编码器与结合网络并经 sherpa-onnx 在 CPU 上串流。以下为教学例子：取 1 秒 16 kHz 单声道输入，按 10 ms 步长可得 100 帧 80 维对数梅尔特征，再以 4 帧分组投影至 25 Hz，共 25 个 256 维向量进入快慢双支路。

训练与评测的数据构成决定结论适用边界，下表整理了话语数、时长、说话人数与病因分布及增强来源。训练与开发集零说话人重叠，提示重叠与指令重复影响词汇多样性，合成与失真增强正是为此补充。阅读时先看行列含义，再对比时长与人数。

| Dataset Split / Source | Utterances | Hours | Speakers | Key Characteristics & Distribution |
| --- | --- | --- | --- | --- |
| SAPC2 Train Hasegawa-Johnson et al. [2024], Speech Accessibility Project Challenge 2 [2026b] | 336,075 | 742.72 | 875 | PD: 311, CP: 167, ALS: 167, DS: 145, Stroke: 85 |
| SAPC2 Dev Speech Accessibility Project Challenge 2 [2026b] | 47,929 | 106.62 | 124 | 0% speaker overlap; 20.02% text prompt overlap |
| Synthetic TTS (Qwen + Kokoro) | 41,850 | — | — | Timing, channel, and volume perturbations |
| TORGO + 6-Stage Acoustic Aug. | Suppl. | — | — | Noise, 0.9× stretch, +2 st pitch, 4 kHz LPF, echo, reverb |

训练集含 336,075 句话语共 742.72 h 来自 875 人，其中帕金森病 311 人、脑瘫 167 人、肌萎缩侧索硬化 167 人、唐氏综合征 145 人、卒中 85 人。开发集含 47,929 句共 106.62 h 来自 124 人，文本提示重叠为 20.02%。合成部分生成 41,850 条，叠加时间、通道与音量扰动。TORGO 补充经过 6 阶段失真链路，依次为高斯噪声、0.9 倍拉伸、升高 2 个半音、4 kHz 低通、单抽头回声与多抽头混响，用于区分通道退化与构音本身。

### 双速率因果原型如何以固定状态融合快慢信息

主系统与原型在编码器、时间分辨率、跨速率融合、解码目标与精度上全面不同，下表先给出并排对照。主系统为约 66.1M 参数的多速率因果变换器加剪枝换能器，原型为约 2.70M 参数的双速率因果深度卷积加单向循环网络。先明确行列定义，再看参数量与解码目标差异，有助于理解速度与精度不同来源。

| Specification | Adapted Zipformer (Primary) | Cadrate ASR (Prototype) |
| --- | --- | --- |
| Encoder Backbone | Multi-rate Causal Transformer (6 stacks) | Dual-rate Causal Depthwise CNN–GRU |
| Temporal Resolutions | 50, 25, 12.5, 6.25, 12.5, 25 Hz | 25 Hz (fast acoustic) & 12.5 Hz (slow context) |
| Cross-Rate Integration | Downsampling, upsampling, bypasses | Causal gated additive channel fusion |
| Decoding Objective | Pruned RNN-T (Greedy / Modified Beam-4) | Framewise CTC (Greedy collapse) |
| Vocabulary & Precision | 510 BPE (INT8 encoder/joiner, FP32 pred.) | 510 BPE (FP32 / INT8 streaming state) |
| Trainable Parameters | ∼66.1M (pretrained + fine-tuned) | ∼2.70M (trained from scratch) |

对照显示主系统覆盖 50 Hz、25 Hz、12.5 Hz、6.25 Hz 等多级分辨率并以上下采样与旁路贯通，原型仅保留 25 Hz 快声学支路与 12.5 Hz 慢上下文支路并以因果门控加法融合。解码上前者用剪枝换能器支持贪心与 4 路修正波束，后者用帧级连接时序分类加贪心折叠。下图进一步展开原型的分组投影、膨胀卷积、循环上下文与状态拆解，阅读时先区分上下两条支路，再定位中间橙色融合块与底部三栏说明。

[![原论文 Figure 4：Detailed architecture, pathway roles, gated causal fusion equations, and persistent streaming…](https://arxiv.org/html/2612.03556v1/assets/Cadrate_asr_architecture.png)](https://arxiv.org/html/2612.03556v1/assets/Cadrate_asr_architecture.png)

*论文图 4：双速率卷积循环原型的前端分组与门控融合及状态构成（原论文 Figure 4）。*

图中左侧为 16 kHz 音频经 80 维 100 Hz 特征到 4 帧分组 320 至 256 维投影至 25 Hz，上方快支路为 4 个卷积块，下方慢支路先做 512 至 192 维投影再经 4 个卷积块与 192 维循环网络，融合后仍有 4 个后融合块再接分类头，底部给出门控公式与 63,744 个值约 249 KiB 状态。前端分组形式如下，其中 N 为帧数，g_t 为拼接向量，x_t 为嵌入，W_s 与 b_s 为权重与偏置。

\[\mathbf{g}_{t}=[\mathbf{f}_{4t-3};\mathbf{f}_{4t-2};\mathbf{f}_{4t-1};\mathbf{f}_{4t}]\in\mathbb{R}^{320},\qquad\mathbf{x}_{t}=\operatorname{SiLU}\!\left(\operatorname{LN}(\mathbf{g}_{t})\mathbf{W}_{s}+\mathbf{b}_{s}\right).\]

该式把 4 个 100 Hz 帧拼为 320 维再映射为 256 维，直觉是以 4 倍降采样保留组内动态，同时把帧率降至 25 Hz 以节省开销。若为静音或平稳元音，投影接近线性映射。若为快速过渡，组内差异大，非线性激活保留边界。输出的 25 Hz 序列送入快慢支路，驱动融合。融合形式如下，其中 x_t 为 256 维快特征，c_t 为 192 维上下文，W_g 与 W_c 为门控与映射矩阵。

\[\boldsymbol{\gamma}_{t}=\sigma(\mathbf{W}_{g}\mathbf{x}_{t}+\mathbf{b}_{g}),\qquad\widetilde{\mathbf{x}}_{t}=\mathbf{x}_{t}+\boldsymbol{\gamma}_{t}\odot\mathbf{W}_{c}\mathbf{c}_{t}.\]

该式先由快特征算出 0 至 1 门控系数，再把映射后的慢上下文逐通道相加，直觉是让每一维自主决定引入多少长时信息而保留局部细节。门控接近 0 时退化为恒等映射，适合短促音。接近 1 时充分注入上下文，适合拖长音节，但受损上下文也可能引入干扰。融合后进入后融合块与分类头，梯度可回传双支路。

### 随机块微调与混合精度量化的冻结边界和执行路径

微调保留预训练声学表示并适配构音分布。原有 500 行嵌入与结合投影保持不变，新增 10 个数字行以缩放高斯噪声初始化且偏置置零，避免灾难性遗忘。训练在单张 NVIDIA RTX 4070 GPU 上以 16 位混合精度进行 19 个周期，基学习率为 3e-05，按时长动态组批每批至多 120 s，叠加频谱增强与声学扰动。块大小在 16 至 32 帧随机，左向上下文取 128 或 256 帧，以匹配 100 ms 串流。第 19 周期记为 E19 作为主提交。原型则从零训练。帧级分类与损失形式如下，其中 P_t 为后验，y 为目标，B 为折叠映射。

\[\mathbf{P}_{t}=\operatorname{Softmax}\!\left(\mathbf{W}_{o}\operatorname{LN}(\widetilde{\mathbf{x}}_{t})+\mathbf{b}_{o}\right),\qquad\mathcal{L}_{\mathrm{CTC}}=-\log\sum_{\boldsymbol{\pi}\in\mathcal{B}^{-1}(\mathbf{y})}\prod_{t=1}^{T}P(\pi_{t}\mid\mathbf{X}).\]

该损失对所有与目标相容的对齐路径求和取负对数，直觉是允许空白与重复以容纳缓慢拖长与停顿，不强制逐帧对齐。当后验集中于正确路径时损失趋近于 0，当概率分散或偏向错误词元时损失增大。梯度经归一化与投影矩阵回传到快慢支路与前端，驱动声学表示向构音分布移动。主系统另用剪枝换能器损失联合优化预测网络与结合网络，推理时可切换贪心或波束而不必重新训练。

原型的流式代价由卷积缓存与循环状态决定。核长为 7、膨胀为 1、2、4、8 时，每通道需缓存 6 乘膨胀因子个历史激活。12 个卷积块按通道数累加，加上 192 维循环隐状态与 192 维融合保持，总量如下，其中 N_state 为持久值个数，C_f 为 256，C_s 为 192。

\[\begin{aligned} \displaystyle N_{\mathrm{state}} \displaystyle=2(256)(6)(1+2+4+8)+(192)(6)(1+2+4+8)+192+192 \\ \displaystyle=63{,}744\text{ values}\approx 249\text{ KiB (FP32)}. \end{aligned}\]

该式第一项为两组快堆叠与后融合的缓存，第二项为慢堆叠缓存，常数项为循环与融合保持，总计 63,744 个值约 249 KiB，批量为 1 时跨块保持不变，复杂度随快慢帧数线性增长。当序列很短时缓存占比小，当序列很长时状态仍固定，这是与注意力缓存随长度增长的关键区别。部署时 E19 导出为 ONNX 格式，编码器与结合网络做整数 8 位动态量化，轻量预测网络保持 32 位浮点，经 sherpa-onnx 以 100 ms 块串流，支持贪心与 4 路修正波束及 0.96 s 至 1.28 s 尾部填充。

### 官方测试集上贪心系统超越对照但稳定首字仍超 1 秒

评测分官方与本地两层。官方在 CPU 上以 100 ms 块串流考核测试集，报告 WER 与 CER，数值越低越好，并统计 89 句定时子集上的稳定首字与尾字中位数。本地在 501 句与 100 句开发子集上对比离线与流式、零样本与自适应后、贪心与波束。下表按系统与划分列出错误率与延迟或速度，阅读时先对齐划分再比较同划分内的行，避免跨划分直接排序。

| System / Configuration | Evaluation Split | WER (%) | CER (%) | TTFT-stable | TTLT / Speed |
| --- | --- | --- | --- | --- | --- |
| SAPC2 Track 2 Challenge Baseline | Official Test1 | 52.77 | 34.59 | — | 367 ms |
| Ours: Zipformer INT8 (Greedy) | Official Test1 | 31.73 | 22.18 | 1.38 s | 117 ms |
| Whisper Large-v3 (Zero-shot Offline) | Dev (Offline) | 36.56 | 15.34 | N/A | RTF >1.0 (CPU) |
| Parakeet RNN-T (Fine-tuned Offline) | Dev (Offline) | 22.22 | 9.67 | N/A | RTF >1.0 (CPU) |
| Zipformer Pretrained (Zero-shot) | Dev-501 (Stream) | 58.20 | 34.91 | N/A | — |
| Zipformer Fine-tuned (Val Baseline) | Dev-501 (Stream) | 27.48 | 18.90 | N/A | — |
| Zipformer E19 INT8 (Greedy) | Dev-501 / 100 | 21.74 / 22.02 | — / 14.70 | ∼395 ms† | 140 s total |
| Zipformer E19 INT8 (Beam-4) | Dev-100 | 19.47 | 12.59 | ∼395 ms† | 157 s total |
| Zipformer E19 INT8 (Beam-4, Pad 1.28s) | Dev-100 | 19.44 | 12.58 | — | 277 s total |
| Cadrate ASR 2.70M (From Scratch) | Local Val | High WER | — | Ultra-low | Lowest CPU RTF |

同为官方测试集，贪心整数 8 位系统取得 31.73% WER 与 22.18% CER，相对挑战方对照的 52.77% WER 与 34.59% CER 下降 12.41 个百分点字错率，中位稳定首字为 1.38 s，中位尾字为 117 ms，而对照尾字为 367 ms。本地上零样本流式达 58.20% WER，验证后降至 27.48%，E19 贪心在 501 句为 21.74% 与在 100 句为 22.02% WER，而 4 路波束降至 19.47% WER 与 12.59% CER，仅增加约 17 s 总解码时间。离线微调模型虽达 22.22% WER，但实时系数超过 1.0，无法在 CPU 串流下运行。下图把测试集字符错误率与首尾延迟放在同一平面，越靠左下越好。

[![原论文 Figure 2：Accuracy-latency trade-offs on SAPC2 Test1 comparing character error rate (CER) against median…](https://arxiv.org/html/2612.03556v1/sapc2_pareto_ttft_2500.svg)](https://arxiv.org/html/2612.03556v1/sapc2_pareto_ttft_2500.svg)

*论文图 2：官方测试集上字符错误率与首尾延迟中位数的权衡散点（原论文 Figure 2）。*

图中左子图纵轴为稳定首字中位数毫秒，右子图为尾字中位数毫秒，横轴均为测试集 CER，图例区分对照、混合整数 8 位、带填充与浮点版本。自适应后系统聚集在左下，对照孤立在右侧约 34.59% CER 处。橙色外部系统首字延迟更高，表明字错率相近时稳定输出仍可能更慢。官方计分注明延迟统计基于 89 句定时话语，样本小于全量测试集，解读权衡时应以同子集比较为准。

跨行趋势显示领域自适应比单纯增大模型更关键，解码端加宽波束与 1.28 s 尾部填充可在不重新训练时再降至 19.44% WER 与 12.58% CER，但总时间从 157 s 增至 277 s。原型实时系数最低但字错率记为高，未给出具体数值，说明极低计算仍需大规模预训练支撑。全文未报告方差或置信区间，也未做 MOS 类人工听测，感知审计仅为清晰度标签，不能等同于听众偏好。

### 清晰度分层与解码消融定位误差来源与计算代价

为超越病因标签，作者对 501 句中 437 句做人工听辨，按清晰、缓慢、闷、困倦、发音不准、口吃、含糊与不清等非互斥维度标注。下表列出样本数不少于 16 的 8 类主组，原文完整 Table 9（本精简表未列出）给出低频组细节。阅读时先看每类样本量，再比较同行三系统，方向均为越低越好。

| Perceptual Characteristic | n | Zipformer E19 (Ours) WER | Zipformer E19 (Ours) CER | FastConformer WER | FastConformer CER | Nemotron INT4 WER | Nemotron INT4 CER |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Clear | 152 | 19.30 | 13.78 | 40.15 | 25.32 | 33.03 | 24.70 |
| Slow | 21 | 21.02 | 14.36 | 42.05 | 25.83 | 28.30 | 23.46 |
| Muffled | 30 | 23.08 | 14.64 | 40.00 | 24.77 | 38.46 | 26.56 |
| Drowsy | 25 | 28.68 | 21.18 | 67.55 | 45.43 | 49.81 | 39.61 |
| Imprecise articulation | 19 | 33.56 | 25.98 | 77.18 | 51.08 | 77.85 | 68.69 |
| Stammered | 16 | 33.95 | 26.18 | 72.84 | 49.34 | 70.37 | 60.13 |
| Slurred | 48 | 35.30 | 26.77 | 68.05 | 47.24 | 62.30 | 54.15 |
| Unclear | 46 | 57.28 | 44.52 | 89.74 | 65.93 | 90.40 | 81.01 |

8 类中自适应后系统在每一行词错率与字错率均为三者最低，例如清晰组 19.30% WER 对 40.15% 与 33.03%，不清组 57.28% 对 89.74% 与 90.40%，差距为 7 至 44 个百分点。误差随感知清晰度单调爬升，缓慢组 21.02% 与闷组 23.08% 较低，困倦组 28.68% 居中，发音不准、口吃与含糊组集中在 33.56% 至 35.30%，不清组跃升至 57.28%。下图按病因切分呈现相同趋势，颜色越浅误差越低，阅读时先看横轴 5 类与样本量，再纵向比较三行。

[![原论文 Figure 3：Heatmap of ASR error rates (WER/CER) across clinical etiologies, illustrating strong performance…](https://arxiv.org/html/2612.03556v1/fig5_etiology_heatmap.png)](https://arxiv.org/html/2612.03556v1/fig5_etiology_heatmap.png)

*论文图 3：五类病因下三系统词错率与字错率的热力分布（原论文 Figure 3）。*

图中左为 WER 热力，右为 CER 热力，横轴自左向右为肌萎缩侧索硬化 107 句、脑瘫 120 句、唐氏综合征 81 句、帕金森病 152 句、卒中 41 句，纵轴自上而下为自适应后系统、快速卷积系统与 4 位量化系统。帕金森病与肌萎缩侧索硬化列颜色最浅，自适应后系统分别为 26.0% 与 23.1% WER，脑瘫 36.0% 与唐氏综合征 40.5% 最深，与感知分层一致。解码消融进一步量化精度代价，下表为 15 配置中的代表性子集，原文完整 Table 8（本精简表未列出）还含其余空白惩罚与波束组合，阅读时先看解码配置再看总时间。

| Decoding Configuration | WER (%) | CER (%) | Total Decode Time (s) |
| --- | --- | --- | --- |
| INT8, beam 4, pad 1.28 s | 19.44 | 12.58 | 277 |
| INT8, beam 4 | 19.47 | 12.59 | 157 |
| FP32, beam 4 | 19.64 | 12.82 | 457 |
| INT8, beam 12 | 19.73 | 12.88 | 1496 |
| FP32, greedy | 21.83 | 14.53 | 269 |
| INT8, greedy baseline | 22.02 | 14.70 | 140 |
| FP32, greedy, blank 2.0 | 24.83 | 17.72 | 513 |

子集显示整数 8 位 4 路波束为 19.47% WER 与 12.59% CER，相对贪心 22.02% 与 14.70% 下降超过 2.5 个百分点，加 1.28 s 尾部填充达最优 19.44% 与 12.58%，但总时间从 157 s 增至 277 s。32 位浮点同波束为 19.64% 且需 457 s，约为整数 8 位的 2.9 倍，12 路波束更增至 1496 s。空白惩罚增至 2.0 时恶化至 24.83% WER，说明过度抑制空白会截断拖长音节。探索集上未经自适应的外部模型误差显著偏高，印证架构本身不能替代构音数据暴露。

### 假设边界与复现核对：延迟口径与未验证的部署条件

结论成立依赖四项前提。第一，因果与 100 ms CPU 串流，左向上下文有限，任何利用未来信息的非因果注意力都不在比较范围内。第二，零说话人重叠但提示重叠 20.02%，且训练目标为去流畅性归一文本，数字直接输出依赖 510 词元移植。第三，延迟口径为官方 89 句定时子集中位数与本地约 395 ms 中位首字，两者硬件与负载不同，不能直接等同。第四，原型从零训练且未大规模预训练，其速度优势以高误差为代价。

未验证范围同样明确。不同 CPU 型号、真实远场噪声、长时对话与端点判定稳定性均未测试。不清组 57.28% WER 与唐氏综合征组 40.5% WER 仍远高于清晰组，脑瘫组 36.0% 亦然，说明重度构音仍是失效集中区。稀有组样本仅 3 至 7 句，无法支撑稳定估计。全文未报告方差或置信区间，本地 100 句、57 句与 89 句子集的波动可能大于尾部填充带来的微小增益。

复现需核对三件事。训练侧为单张 NVIDIA RTX 4070 GPU、19 个周期、E19 选中、频谱增强与随机块策略。部署侧为 ONNX 混合精度导出与 sherpa-onnx 100 ms 串流，贪心与 4 路波束及尾部填充参数需与原文一致。公开状态上原文未披露代码、权重或数据下载链接，本次亦未确认可用作者资源，不可视为已公开或可直接运行，附录数学、15 配置消融、6 阶段失真与 437 句标注协议是复现核对的主要依据。

选型上若追求稳定可用，优先在 CPU 上部署整数 8 位贪心并按需切换 4 路波束加 1.28 s 填充，以总时间翻倍换取约 2.5 个百分点增益。若追求最低实时系数与 249 KiB 状态，原型思路可参考，但须先补足大规模预训练，否则精度难以跨过实用门槛。分诊时感知清晰度比病因标签更能预示误差，对不清与含糊语音应预留人工确认或二次解码。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道 80 维对数梅尔滤波器组 25 ms 分析窗 10 ms 帧移 100 Hz 帧率 4 帧分组至 25 Hz 与 12.5 Hz 双支路 100 ms 音频块串流尾部填充 0.96 s 至 1.28 s
- **训练与评测数据**：SAPC2 训练 336,075 句 742.72 h 875 人开发 47,929 句 106.62 h 124 人零说话人重叠 20.02% 文本重叠 TORGO 补充与 41,850 条合成语音及 6 阶段失真
- **算力与训练耗时**：单张 NVIDIA RTX 4070 GPU 12 GB 显存 16 位混合精度微调 19 个周期 CPU 侧经 sherpa-onnx 串流解码
- **核心超参数与配置**：基学习率 3e-05 时长动态组批每批至多 120 s 随机因果块 16 至 32 帧左向上下文 128 或 256 帧频谱增强 510 词元 E19 为主检查点
- **推理速度与部署开销**：官方测试贪心中位稳定首字 1.38 s 尾字 117 ms 本地 100 句贪心 140 s 4 路波束 157 s 加 1.28 s 填充 277 s 原型 63744 值约 249 KiB 状态实时系数最低
- **开源产物与协议状态**：原文未披露代码权重数据下载链接本次未确认可用作者资源不可视为已公开或可直接运行
- **附录与补充材料要点**：附录 A 给出原型数学与复杂度附录 B 给出 57 句探索与 15 配置解码消融附录 C 给出 6 阶段失真附录 D 给出 437 句感知标注与稀有组

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.03556v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：官方Test1 INT8贪婪以22.18% CER与31.73% WER显著低于34.59% CER挑战基线，并实测中位TTFT-stable为1.38 s与TTLT为117 ms。

- 核心优势：本地100条15组INT8与FP32及束宽与尾部填充和空白惩罚对照完整，保留负结果且INT8束4较FP32约快2.9倍可核对。

- 核心优势：437例感知分层与病因细分对比FastConformer等强基线，清晰19.30%与含糊57.28% WER揭示失效分布且零说话人重叠。

- 主要短板：全文无置信区间与显著性检验，437例作者重复聆听未报告一致性与评分者间信度，低频3至7例统计不稳且本地束搜索增益不可外推官方。

- 主要短板：全文未给出第一方代码与66.1M E19权重下载链接，无演示与独立复现包且未发现可验证官方HTTPS资源URL。

- 主要短板：优化器类型与预热调度和SpecAugment掩蔽参数及随机种子均未说明，Zipformer前端窗移与训练时长缺失导致关键配置不全。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
