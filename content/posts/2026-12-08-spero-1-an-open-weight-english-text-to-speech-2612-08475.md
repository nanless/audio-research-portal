---
title: "Spero-1: An open-weight English text-to-speech system with zero-MOS post-training, defect-gated synthesis, and lossless Triton serving"
date: 2026-12-08
draft: false
tags: [文本到语音, 语音伪造检测, 强化学习, LoRA]
categories: [论文速递]
description: "针对学习型质量预测在同音色升级上与人工听感反向的问题，Spero-1 以冻结主干加 0.50 权重插值与分音色零平均意见分强化及六路缺陷门控重排，在 112 个提示单遍上硬缺陷相对下降 35.3% 与 46.7% 并以 1,437 分居设计竞技场语音合成首位，代价是说话人余弦下降约 0.03 与仅开放两固定音色及流式不对称。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.08475"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "零平均意见分后训练与缺陷门控合成的开放权重英语语音合成"
paper_digest_original_title: "Spero-1: An open-weight English text-to-speech system with zero-MOS post-training, defect-gated synthesis, and lossless Triton serving"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.08475v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.08475v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.08475v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.lora","label":"LoRA"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 8.3
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对学习型质量预测在同音色升级上与人工听感反向的问题，Spero-1 以冻结主干加 0.50 权重插值与分音色零平均意见分强化及六路缺陷门控重排，在 112 个提示单遍上硬缺陷相对下降 35.3% 与 46.7% 并以 1,437 分居设计竞技场语音合成首位，代价是说话人余弦下降约 0.03 与仅开放两固定音色及流式不对称。"
paper_digest_reader_sections: [{"heading":"同一音色升级下学习型质量预测为何与人工听感反向","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Spero-1 两图两库六路并行的完整生产链条","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"两轮基座选型与合成污染筛查如何锁定唯一主干","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"权重插值打破监督墙后双语音分算法强化学习","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"单遍 112 提示验证与六路缺陷门控生产的双重证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"监督斜率与插值盆地的消融对照","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"两音色边界、快照时序与复现核对下的选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Sezgin Saygili"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Emre Kaplaner"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Oncel Ozgul"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Fikri San Koktas"}]
paper_digest_abstract_sha256: "0dc7b00a6b56c5a62a87eea3cfb3d5956299adbc692cb47bbe10e43647812ded"
paper_digest_sidecars: {"citation.bib":{"sha256":"767b86898f2e8aa8b1993a415614151183bfa9864a134bb467ccdf8d38c617bd","url":"/audio-research-portal/client/papers/2026-12-08/2612-08475/citation.bib"},"citation.json":{"sha256":"9f76e591fa6d01abb8273c6772c3626ab481efb820d8ad13712d8aa96c034f4b","url":"/audio-research-portal/client/papers/2026-12-08/2612-08475/citation.json"},"citation.ris":{"sha256":"43cece2dfc149cc71449e59bd3a95f2f2bce4ab2d6346454db30d5537a008c0e","url":"/audio-research-portal/client/papers/2026-12-08/2612-08475/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9bbbb6d5f21bcb9d091be96b96bbfba102f2ed7f241b6e148e3d7ab578539a84","url":"/audio-research-portal/client/papers/2026-12-08/2612-08475/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "119d67f53a5f16b105bdae8c85b257101a63613d9a776fff2448374ca77353c5"
paper_digest_api_reader_plan_sha256: "a6d368763b9c84b702bcbe27e677d9932eb4e3659d20b240c0e192ea7fbedece"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f7435e23c59b825b0279f0c1f1ee3b49fbe4d4a44feeaa19aaffce520bdfcc76"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "7fca76b04490369df0551d1a5025d6acc296530397f2cf0d2b9c7f48582907fd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5b4ffd0649920e93ac7c89ba2efc1ecf40d80376face3c440f470d19b415c47f"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "100ecd146163f903a2a463934917509a71473e377b70a53a12b20930a2148d73"
paper_digest_api_reader_resource_count: 5
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 零平均意见分后训练与缺陷门控合成的开放权重英语语音合成

> 英文题目：*[Spero-1: An open-weight English text-to-speech system with zero-MOS post-training, defect-gated synthesis, and lossless Triton serving](https://arxiv.org/abs/2612.08475v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**8.3/10** | 创新 8.2/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 7.8/10 | 开源 8.0/10 | 可复现 6.3/10 | 工程/实践 8.4/10


## 👥 作者与机构

- Sezgin Saygili：机构信息未能在本次解析中与作者逐人可靠绑定
- Emre Kaplaner：机构信息未能在本次解析中与作者逐人可靠绑定
- Oncel Ozgul：机构信息未能在本次解析中与作者逐人可靠绑定
- Fikri San Koktas：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 面向开放权重英语文本到 24 kHz 语音合成，输入为普通英文文本，输出为 24 kHz 采样、12.5 Hz 帧率、每帧 16 个离散码本的语音波形，要求在 20 s 至 40 s 长段落上同时保住说话人身份、语义完整度与音量稳定。开放权重在 Artificial Analysis 英语榜上落后闭源约 264 Elo，对应约 82% 的闭源成对胜率，而结构分解显示平均 +59.9 Elo 自有音色溢价与 +105.8 Elo 提供商减受控尺度偏移使跨池比较失真。零权重五裁判无参考 MOS 面板在同音色升级 ladder 上仅 1/13 与人类 Elo 一致，未达预注册 11/13 门限，说明其度量的是音色而非合成质量。监督微调进一步陷入衰落与身份帕累托墙，长块衰落中位达 f1 10.52 dB 与 m1 6.69 dB，而急切 Python 解码难以支撑 6 路合成实时服务。

**核心思路与方法架构：** 与冻结的 Qwen3-TTS-12Hz-1.7B-Base 相比，Spero-1 冻结 1,917,747,456 参数主干，仅训练 3 个 38,469,632 参数的秩 32 LoRA 适配器与 2 个 2,048 维说话人标签，并以零训练的 WiSE-FT 锚点 α 为 0.50 打破衰落墙，再叠加无学习型 MOS 的序列级强化学习。Talker 逐帧预测码本 0，Code Predictor 补齐同帧码本 1 至 15，经 12.5 Hz 因果残差向量量化解码为 24 kHz 波形。6 路异构采样候选经 27 项 D-sel 声学与双自动语音识别门与 ECAPA 身份守卫筛选，再由闭式物理韵律分 S_nat 选优，最后经 Theil-Sen 增益骑行与真峰值限制输出，训练侧仅更新 LoRA 与说话人标签而推理侧同时支持离线批量与因果流式。

**关键实验与核心代价：** 在 112 个留出提示词原始单遍条件下，spero-f1 硬缺陷率从 15.18% 降为 9.82%，Whisper 词错率（WER ↓）从 0.80% 降为 0.54%，长段衰落从 10.35 dB 降为 6.33 dB，严重接缝台阶从 14.29% 降为 5.36%，是非问升调从 +0.58 半音升为 +2.23 半音。同条件下 spero-m1 硬缺陷率从 13.39% 降为 7.14%，Whisper WER 从 1.51% 降为 0.96%，长段衰落从 6.83 dB 降为 5.20 dB，严重台阶从 11.61% 降为 5.36%，是非问升调相对 α 为 0.50 的锚点从 -2.97 半音转为 +4.37 半音。在 2026 年 12 月 4 日 Design Arena Audio Realism 快照中，Spero v1 以 1,437 Elo 居文本到语音模型首位，低于人类录音 1,469 Elo 32 分，高于第二名 1,427 Elo 10 分，但该快照未公布投票数与置信区间且主要渲染早于 11 月 30 日强化学习权重上线。全流程以 6.65 H100 小时完成 5 步锚定直接偏好优化与 60 步在线 Dr. GRPO，WiSE-FT 锚点本身零训练代价，代价是平均 ECAPA 余弦下降 0.033 至 0.037 且仍高于 0.60 守卫线。Stage 3 两图 BF16 Triton 在 Blackwell 上达 2.85 倍至 3.74 倍实时与 152 ms 流式首包时延（TTFA ↓），合成污染检测器在 Emilia-YODAS 英语中标记 20.05% 即 4,251.2 小时为合成语音并在 25/25 可判定标记片段上经盲听确认为合成。

**适用边界与深读导览：** 结论仅在美式英语两固定说话人 spero-f1 与 spero-m1、x-vector 推理链路下成立，未覆盖英式口音、多说话人、显式韵律指令与强噪声电话场景，其中 spero-m1 因流式相对整句 Whisper 劣化 +1.01 个百分点未通过 +0.50 个百分点门限而暂限批量合成。持续预训练、四条韵律指向路线与小多说话人适配器均未通过门限而被 withheld，同卡比特一致而跨卡 0/600 不一致，Stage 3 与多进程服务为现网基准而非提交日志。公开演示页可对照试听长段音量、问句尾升与数字串稳定性，公式推导与消融细节可查下文方法概述中 WiSE-FT 与直接偏好优化/群组相对策略优化小节、S_nat 评分小节及实验结果中 112 提示词与服务端表格。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/0daycloud/spero-1> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/cloud0day3/spero-1> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：apache-2.0

- 模型相关资源：<https://huggingface.co/cloud0day3/tts-contamination-detector> — 链接可访问（HTTP 200）；含权重文件（.safetensors），许可证：apache-2.0

- 数据相关资源：<https://huggingface.co/datasets/cloud0day3/emilia-yodas-tts-contamination> — 链接可访问（HTTP 200）；许可证：cc-by-4.0

- 论文所列链接：<https://spero.audio> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一音色升级下学习型质量预测为何与人工听感反向

开放权重英语语音合成与商用接口之间存在超过 200 分的人工偏好差距。2026 年 10 月 9 日最高可用开放权重为 1,065 分，商用顶端达 1,329 分且近两月每月约 25 分爬升，264 分差距对应盲听约 82% 胜率。用户若选开放权重，常遇到长段落丢词、30 秒级音量衰减、串到他人音色或逐步 Python 分发停顿；若选闭源接口，则失去权重控制并承担调用成本。报告把评估标尺、数据治理、训练后优化与服务工程视为与主干同等重要的战场。

#### 竞技场结构与音色溢价

人工偏好底座来自 Artificial Analysis 语音合成竞技场，采用无平局二选一、单次至少收听 3 秒、Bradley-Terry 极大似然拟合 Elo 且无时间衰减。结构分解显示 95 个 US Provider 与 42 个 US Controlled 系统之间存在平均 59.9 分的同音色溢价，Provider 减 Controlled 整体偏移达 105.8 分，单一音色选择可摆动偏好高达 245 分。这意味着对音色敏感的评价器无需测量合成质量，仅凭音色身份即可在跨厂商排序上显得准确，为后续对照埋下混杂。

为检验零权重五裁判无参考面板能否作为训练标尺，报告预注册了 W-0 组合，融合 UTMOSv2、SCOREQ、Audiobox PQ 与 CE、DeEAR，并在两个音色匹配梯子上与人工 Elo 对打。谷歌同音色梯子渲染 10,000 个片段，保留每对至少 391 个共 400 组干净提示；开放克隆梯子渲染 9,600 个片段，覆盖 6 个开放基座与 4 个相同 LibriTTS-R 发音人。下表给出 13 对与 8 对可分对偶上的符合数与预注册门限。

| Validation ladder / subset | Clips | Clean groups | Concordant | Pre-reg. bar | Result |
| --- | --- | --- | --- | --- | --- |
| Google same-voice (W2, all gating) | 10,000 | ≥391/400 | 1 / 13 | 11 / 13 | Fail |
| Identical-AA-voice subset | — | ≥391/400 | 1 / 3 | — | Fail |
| Reported-only subset (Aoede chain) | — | ≥391/400 | 1 / 3 | — | Fail |
| Nuisance-draw sign flips (nz2, nz3) | 2,375 | — | 0 / 13 flips | — | Stable |
| Open Clone (6 bases × 4 LibriTTS-R US) | 9,600 | ≥1,436 | 6 / 8 | 6 / 8 | p=0.250 |
| Clean-vs.-raw Spearman ρ | 9,600 | — | 1.000 | — | 0 flips |

同音色测试要求面板和人工对同一对模型给出相同的优劣顺序，从而控制发音人差异。开放克隆比较跨越不同基座，结果虽达到预设子门槛，原文的精确检验仍不能排除随机排序。

#### 预注册面板与反转证据

表格与像素共同显示鲜明反转。谷歌同音色 13 对中面板仅符合 1 对，远低于预设 11 对门限，12 对方向与人工相反，Aoede 链 2.5 Flash 到 3.1 Flash 再到 3.8 Flash 的单调升级在面板上逐级走低，仅 Gemini 2.5 Flash Lite 超 2.5 Flash 一对以 0.52 分微弱符合。换两组新提示与种子重抽 2,375 个片段，符号翻转 0 对，证明系统性偏差而非抽样噪声。开放克隆 8 对中符合 6 对，恰达 6 对子规则却伴随 p 值为 0.250，与随机无异，两次失手均把 Qwen3-TTS 排在更低名次之下。

教训是立下零平均意见分契约。报告认为学习型预测器奖励平滑低方差棚录质感，惩罚现代英语偏好的起伏、微停顿与呼吸感。后续所有模型门、奖励函数与推理选择只用可验证物理声学、强制对齐、说话人余弦与双语音识别转录，辅以针对性盲听。干净与原始转录的 Spearman 相关为 1.000 且零翻转，说明缺陷过滤未改变排序方向，问题确在评价器本身而非数据清洗。

### Spero-1 两图两库六路并行的完整生产链条

Spero-1 锁定 Qwen3-TTS-12 Hz-1.7B-Base 为唯一冻结主干，参数规模为 1,917,747,456，其中包含 28 层 Talker 与 5 层 Code Predictor，不做继续预训练。增量部分为 3 个参数量各为 38,469,632 的 32 秩 LoRA 与两个维度为 2,048 的说话人标签，总发布参数为 115,412,992，对应 461.82 MB，单个适配器为 153.9 MB。信号规格为 24 kHz 输出、12.5 Hz 帧率、每帧 80 ms 对应 1,920 个采样、16 个码本与 72 帧滑动窗，服务目标为两个美国英语固定音色 spero-f1 与 spero-m1。

下图把权重合并、6 路并行采样、缺陷门控与物理韵律选择放在同一横轴上，是理解后文张量流动的完整总览。阅读时先看左侧权重堆叠，再沿箭头看中间 6 条温度带，最后看右侧频谱与波形汇合点，底部三块 153.9 MB 权重与 16.7 KB 标签及 0.00 GB 切换显存标注可直接核对。

![原论文 Figure 1：Spero-1 turns raw English text into 24 kHz speech via two-graph BF16 Triton decode, six-stream…](/audio-research-portal/images/papers/2612.08475/figure-1-61812795cee384bd.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：左侧权重堆叠经双图引擎六路并行采样与缺陷门控筛选后输出频谱与波形（原论文 Figure 1）。*

该图从左到右分为四栏，左侧为冻结基座与 0.50 锚点及分音色增量的堆叠，中间为温度从 0.78 升至 0.95 的 6 条横条，右侧为 27 项检查门与四项韵律权重，再右侧为 0 到 12 kHz 梅尔频谱与波形，底部 3 段对应 3 个 153.9 MB 权重文件与 16.7 KB 标签，加载耗时从 86 秒降至 21 秒。

#### 权重与信号规格

权重侧采用 CPU 端 FP32 预合并再向 GPU 端原位拷贝的切换方式，基座保持冻结，锚点缩放系数为 0.50，说话人标签不参与缩放，分音色增量分别对应两路后训练路线。该方式不新增显存占用，切换开销为 0.00 GB，同时保留全部计算图指针。引擎侧将原有 640 张计算图收敛为 2 张 BF16 图，冷加载从 86 秒降至 21 秒，节省 2.65 GiB 显存，为批量并行采样提供基础。

信号侧采用因果残差向量量化编码，每 80 ms 一帧，每帧包含 16 个离散码本。Talker 逐帧生成第零号码本刻画语义与韵律起伏，Code Predictor 在同一帧内依次补齐第一至第十五个码本承载音色细节。条件前缀固定占用 10 个位置，包含角色头、语言标记、维度为 2,048 的说话人标签与编码器起始符。采用向量模式后不再拼接参考音频前缀，每请求节省 75 到 125 帧前缀开销，也避免引入外部通道音染。

#### 1 秒内容的 6 路并行旅程

以 1 秒输入为例，文本与 10 位提示前缀进入 Talker 后逐帧生成第零号码本，再由 Code Predictor 补齐同帧其余 15 个码本，1 秒共计 12.5 帧，每帧 16 个离散标记经因果解码器还原为 24,000 个采样。同一输入在服务时被复制为 6 路并行候选，批量为 6 的单次前向耗时接近批量为 1，因此前 5 路解码原始文本，第六路解码确定性归一化文本，不增加额外前向时间。6 路温度取 0.78、0.84、0.88、0.90、0.93 与 0.95，核采样与重复惩罚随槽位拉开以兼顾稳妥与多样性。

6 路波形先经 27 项声学与双识别缺陷门筛选，硬缺陷一票否决，干净候选再按闭式物理韵律分排序选优，暂停、语调、节奏与能量四项权重分别为 0.30、0.30、0.25 与 0.15。选中片段经真峰限制、跟随尾音与 Theil-Sen 增益骑行 3 级拼接链输出，保持响度平稳与接缝自然。两图 BF16 引擎在 Blackwell 上达到 2.85 倍到 3.74 倍实时，流式首包为 152 ms，在 6 张 H200 上 36 路并发可达 91.7 倍实时，首包中位值为 104.3 ms。

### 两轮基座选型与合成污染筛查如何锁定唯一主干

选型分两轮。2026 年 10 月第二阶段在 9 个美国英语参考音色上合成 35,100 个片段，外加 233 段真实语音共 5,432.0 秒的 1,398 次编解码往返重建，耗 176.3 个 A100 小时。评测覆盖短句、整段长文、分块长文与 3 种子稳定性，所有片段经确定性声学与语音识别缺陷套件检验。2026 年 11 月再以相同 1,120 片矩阵考验 6 个新开放基座，每模型 800 短加 320 长，覆盖 8 个 LibriTTS-R 发音人。

#### 十月比选与十一月门控

下表为 10 月比选主表，列为短句硬缺陷、任意标记、短句词错误率、整段长文硬缺陷、分块长文硬缺陷、短句说话人余弦与编解码自保真。阅读时注意短句词错误率与说话人余弦并非 Qwen3-TTS 最优，优势集中在长文稳定与高频纯净度，逐列核对方向与 \(ECAPA\) 高低不可颠倒。

| Model (size, rate) | Short hard | Any flag | Short WER | Long whole | Long chunk | Short ECAPA | Codec self / WER |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen3-12Hz-1.7B (24k) | 0.42 | 11.08 | 0.76 | 0.89 | 2.89 | 0.685† | 0.961 / 1.89% |
| VoxCPM2 (2B, 48k) | 0.72 | 27.61 | 0.69 | 4.89 | 4.22 | 0.775 | 0.957 / 1.51% |
| ZONOS2 (8B/0.9B, 44.1k) | 1.22 | 44.78 | 0.52 | 1.78 | 8.44 | 0.603 | 0.954 / 1.57% |
| MOSS-Local-v1.5 (4.6B, 48k) | 3.81 | 40.67 | 0.94 | 17.11 | 18.44 | 0.781 | 0.961 / 1.50% |
| CosyVoice3 (0.5B, 24k) | 2.25 | 42.64 | 2.52 | 40.22 | 20.89 | 0.728 | 0.817 / 3.32% |
| CosyVoice3-RL (0.5B, 24k) | 2.94 | 31.31 | 1.70 | 12.67 | 6.89 | 0.720 | 0.817 / 3.32% |

同一行的整段长文和分块长文采用两种合成方式，两列应分别比较。基座的选择优先考虑长文缺陷率，再用短句词错误率与说话人余弦检查识别和音色上的代价。

#### 衰减溯源与数据筛查

逐列核对方向后，Qwen3-TTS 在短句硬缺陷 0.42%、整段长文硬缺陷 0.89%、任意标记 11.08% 上最低，编解码自余弦 0.961 与 48 kHz 系统持平，往返词错误率 1.89%。但短句词错误率 0.76% 高于 ZONOS2 的 0.52%，短句余弦 0.685 低于 MOSS 的 0.781，切换到语境延续可升至 0.780 且硬缺陷仅 0.67%。48 kHz 对手的高任意标记来自窄带啸叫，VoxCPM2 触发 15.61%，ZONOS2 触发 34.03%，MOSS 在 4.97% 片段出现八度音高错误而 Qwen3-TTS 为 0.00%。11 月门中 6 个实测挑战者无一同时通过长文缺陷与余弦门，最接近的 ZONOS3 原生版长文硬缺陷 4.69% 对 1.88%，余弦 0.703 对 0.764。

长衰减溯源进一步加固选择。公共基座在 320 段长文上大于 6 dB 跌落为 0.00%，中位仅 0.5 dB；换上两个目标音色后 spero-f1 有 52.5% 片段大于 6 dB，中位 6.3 dB，spero-m1 有 37.5%，中位 5.1 dB；叠加监督语音锁定适配器后中位再增 8.2 dB 与 2.2 dB，而 20 个无关说话人仅变 -0.1 dB，证明衰减来自参考韵律与短教师过拟合的交互。数据侧 8 个许可语料经去重与带宽审计后保留 32,376 小时，LibriVox Once 把 128,060 小时压到 56,814 小时。合成检测器在 10 系上离群片级面积 0.971 到 0.999，检出 Emilia-YODAS 英语 20.05% 即 4,251.2 小时，44 片盲听中可判定 flagged 25 片全中。

### 权重插值打破监督墙后双语音分算法强化学习

语音锁定 v0 用冻结基座语境延续自蒸馏，在 37.1 分钟与 34.1 分钟真实录音外加 8.97 小时与 7.03 小时干净教师上联合微调共享 32 秩适配器与两个 2,048 维标签，约 6 个 A100 小时使保持余弦从 0.674 与 0.533 升至 0.847 与 0.681。但 11 个监督臂耗 110.1 个 L40S 小时仍撞墙，每增 0.03 余弦约增 3 dB 衰减，最优仅 4.99 dB 配 0.804 与 3.84 dB 配 0.655。为分离音色保持与响度衰减，报告先做零训练权重插值，目标与符号如下，锚点取 \(\alpha = 0.50\) 而标签不缩放。

\[W_{\text{anchor}}(\alpha)\;=\;W_{0}+\alpha\,\Delta W_{\text{v0}},\qquad\alpha\in\{0.00,\,0.50,\,0.75,\,1.00\}.\]

#### 监督墙与零训练锚点

该式把微调残差 \(\Delta W_{v0}\) 按标量 \(\alpha\) 缩放后再加回冻结权重 \(W_{0}\)，零梯度步即可在 0.00、0.50、0.75、1.00 间滑动。物理直觉是缩短 LoRA 行程以召回基座声学稳定性，0.50 处出现凹形盆地，spero-f1 硬缺陷从 16.67% 到 4.17%，衰减从 11.17 dB 到 6.68 dB，余弦保持 0.800；spero-m1 硬缺陷从 20.83% 到 12.50%，衰减从 7.48 dB 到 4.96 dB，余弦 0.736。若取 0 则音色锁丢失，若取 1 则衰减全回，极值均不可用。合并后锚点还可作零显存参考，通过临时关闭新增残差在位计算参考对数几率，避免第二份 1,700,000,000 参数副本。序列级奖励在此锚上只用物理与取证信号，总和形式如下。

\[R_{\text{total}}(y,x,v)\;=\;R_{\text{forensic}}(y,x,v)\;+\;R_{\text{prosody}}(y,x).\]

#### 取证奖励与分音色算法

总奖励 \(R_{total}\) 为取证项与有界韵律项之和，前者惩罚可验证缺陷，后者以闭式自然度分作幅度不超过 0.35 的线性斜坡，防止韵律塑形覆盖丢词或串音色等硬错。取证项对灾难性失败扣 4.0 分，对硬缺陷扣 1.5 分再加严重度求和每单位加 0.4 分，对余弦低于 0.60 扣 2.5 分，对双识别词错误率按数值每 1.0 扣 2.0 分，对超出铰链的衰减按每 dB 扣 0.18 分、对大于等于 16 dB 的跳变扣 0.60 分，全部干净奖励 0.40 分。极值下全干净片段得正向小分，全硬片段被大幅负分主导，梯度流向先保可懂度与身份再修韵律。取证细节展开如下，阈值按音色区分。

\[\begin{aligned} \displaystyle R_{\text{forensic}}\;=\; \displaystyle\;-4.0\,\mathbb{I}[\text{catastrophe}]\;-\;\mathbb{I}[\text{hard}]\Bigl(1.5+0.4\sum_{k\in\mathcal{H}}s_{k}\Bigr)\;-\;2.5\,\mathbb{I}[c_{\text{ecapa}}<0.60] \\ \displaystyle\;-2.0\,\text{WER}_{\text{dual}}(y,x)\;-\;2.5\,\max\!\bigl(0,\,\tau_{v}-c_{\text{ecapa}}\bigr)\;-\;0.45\,z_{\text{timbre}} \\ \displaystyle\;-0.18\,\max\!\bigl(0,\,\text{fall}_{\text{dB}}-\phi_{v}\bigr)\;-\;0.60\,\mathbb{I}[\text{step}_{\max}\geq 16\,\text{dB}] \\ \displaystyle\;-R_{\text{anti-flat}}(F_{0,\text{rng}},\,r_{\text{spc}})\;+\;0.40\,\mathbb{I}[\text{clean}]. \end{aligned}\]

该式每项均有可测物理量纲，词错误率 \(WER_{dual}\) 为双识别加权以防单识别被博弈，余弦铰链在 spero-f1 取 0.81、spero-m1 取 0.75 只罚不足不奖过度，音色用 11 带谱均方根标准分，衰减铰链在 2.0 dB 与 2.5 dB 外线性计罚，单调平坦另扣。64 个提示每提示 6 轨共 384 轨按 0.35 裕量挖出每音色 46 对，spero-f1 用 5 步锚定离线 DPO，spero-m1 用 60 步在线 Dr. GRPO 加优胜回放，共 6.65 个 H100 小时。前者在 36 提示上硬缺陷减半而在线法触发熵地板，后者离线过拟合而在线稳定，最终分音色发货而非强求算法统一。

### 单遍 112 提示验证与六路缺陷门控生产的双重证据

112 个提示留出集含 64 个短提示、32 个长提示与 16 个多段落，全部以原始单遍输出评分，不开 6 路并行优选、重试或增益骑行，以隔离权重本身增益。指标方向为硬缺陷率与词错误率与衰减与大于等于 16 dB 跳变越低越好，干净率与自然度与问句尾升越高越好，余弦以 0.60 为串音色地板。下表列出 spero-f1 离线直接偏好优化与 spero-m1 在线分组相对策略优化相对 v0 与 0.50 锚点的完整对照。

| Metric (112 held-out prompts) | f1 v0 | f1 DPO | m1 v0 | m1 Anchor | m1 GRPO |
| --- | --- | --- | --- | --- | --- |
| Hard defect rate % ↓ | 15.18 | 9.82 | 13.39 | 9.82 | 7.14 |
| Relative change vs. v0 | — | −35.3% | — | −26.7% | −46.7% |
| Clean rate % ↑ | 61.61 | 60.71 | 47.32 | 52.68 | 55.36 |
| Whisper large-v3 WER % ↓ | 0.80 | 0.54 | 1.51 | 0.73 | 0.96 |
| Parakeet TDT 0.6B-v2 WER % ↓ | 2.81 | 1.93 | 3.90 | 3.19 | 3.25 |
| Long fade (fall_db), dB ↓ | 10.35 | 6.33 | 6.83 | 6.18 | 5.20 |
| Severe steps (≥16 dB) % ↓ | 14.29 | 5.36 | 11.61 | 9.82 | 5.36 |
| Passages (≥16 dB, n=16) % | 100.0 | 31.3 | 75.0 | 62.5 | 31.3 |
| Prosody naturalness (Snat) ↑ | 0.8225 | 0.8358 | —† | 0.8494 | 0.8601 |
| Yes/no rise (all / short), st ↑ | +0.58/+0.63 | +2.23/+5.81 | —† | −2.97/−3.27 | +4.37/+6.11 |
| Mid-phrase stalls / clip ↓ | 1.90 | 1.38 | —† | 1.17 | 1.19 |
| ECAPA cosine (mean / min) | 0.830 / 0.716 | 0.797 / 0.688 | 0.773 / 0.672 | 0.738 / 0.644 | 0.736 / 0.611 |

这张表先用同一音色的 v0 读出发布权重前后的变化，再用男声锚点区分插值已有的收益与强化学习的增量。硬缺陷、严重接缝跳变和整段音量衰减是三项分别统计的指标。

#### 单遍验证与韵律重排

逐格核对方向后，两音色硬缺陷相对 v0 下降 35.3% 与 46.7%，Whisper 词错误率下降 32.5% 与 36.4%，长衰减从 10.35 dB 到 6.33 dB 与 6.83 dB 到 5.20 dB，大于等于 16 dB 跳变从 14.29% 到 5.36% 与 11.61% 到 5.36%，16 个段落中最难多段落从 100.0% 到 31.3% 与 75.0% 到 31.3%。代价是平均余弦低 0.033 与 0.037，但最小 0.688 与 0.611 远高于 0.60 地板。唯一未胜出是 spero-f1 干净率从 61.61% 到 60.71% 微降，说明单遍干净率并非单调。spero-m1 早期 v0 未记录韵律分，增益严格相对同批锚点。

权重增益来自两阶段堆叠执行。先将 v0 低秩增量以 0.50 系数插值得到锚点，零梯度恢复基座稳定性并兼作零显存散度参照。随后在 64 个去污染训练提示上每提示采样 6 条轨迹，以总分差不小于 0.35 筛出每音色 46 对偏好对。spero-f1 用 5 步锚定离线优化收敛，spero-m1 用 60 步在线分组相对策略优化加胜者回放保持稳定，合计耗费 6.65 个 H100 小时。物理与取证奖励只用可验证声学、双识别转写与说话人余弦门限，不引入任何神经网络平均意见分预测。

韵律重排分闭式定义如下。

\[S_{\text{nat}}(y,x)\;=\;0.30\,S_{\text{pause}}\;+\;0.30\,S_{\text{int}}\;+\;0.25\,S_{\text{rhythm}}\;+\;0.15\,S_{\text{dyn}}.\]

该式以 0.30 暂停、0.30 语调、0.25 节奏与 0.15 能量加权到 0 到 1 区间，每项由人声 2,000 片标定的平顶带函数限幅。物理直觉是停顿看标点对齐间隙与大于 0.22 秒的中段停顿，语调看浊音基频分位跨度与终段 280 ms 斜率，节奏看时长规整度与语速与浊音占比，动态看衰减与最大跳变。极值下全自然片段趋近 1，全平坦或乱停顿趋近 0，输出直接驱动 6 路候选中最优干净候选，而不进入梯度更新。

下图六面板展示原始单遍下两音色的并排柱状对比，横轴均为两音色分组，纵轴分别对应硬缺陷率与词错误率与中位衰减与严重跳变占比与问句尾升半音与长文占比。导读先看灰色 v0 基线与浅蓝 0.50 锚点，再看深蓝 spero-f1 直接偏好优化与绿色 spero-m1 在线优化的增量，重点观察新权重柱是否系统性低于旧权重。

[![原论文 Figure 9：Six-panel 112-prompt held-out verification of Spero-1 zero-MOS post-training (raw single-pass).](https://arxiv.org/html/2612.08475v1/fig_rl_eval.svg)](https://arxiv.org/html/2612.08475v1/fig_rl_eval.svg)

*论文图 9：112 个提示单遍验证六面板对比显示两音色硬缺陷词错衰减跳变下降与问句尾音上升（原论文 Figure 9）。*

六面板像素显示灰色为 v0 基线，浅蓝为 0.50 锚点，深蓝为 spero-f1 直接偏好优化，绿色为 spero-m1 在线分组相对策略优化。a 至 d 面板中新权重柱显著低于旧权重，e 面板问句尾升从平坦或负值翻为正向多个半音，短句更达 +5.81 与 +6.11 半音，f 面板只看 16 个多段落提示。硬缺陷率中，女声从 100% 降至 50%，男声从 75% 降至 44%。严重接缝跳变另算，按至少 16 dB 的阈值，女声从 100% 降至 31%，男声从 75% 降至 31%，发表权重下两者各有 5 个样本。两音色的短提示硬缺陷率均为 0.00%，女声的句中停顿从平均每片 1.90 次降至 1.38 次。

#### 生产门与密封链

权重之外，24 个提示生产门在 Blackwell 上跑通两图引擎、槽 5 归一化、批量 Whisper 门与韵律重排，硬缺陷 0 对 24，词错误率 2.18% 优于预强化 2.29%，自然度 0.9346 优于 0.9266，短句 1.33 秒中句 2.35 秒。密封链把中位衰减从 12.1 dB 到 4.1 dB 与 8.4 dB 到 3.0 dB，身份守卫在 2,012 个普通片段零误杀而拦截 39 个串音色。槽 5 异构 16 片探针把干净率从 87.5% 到 93.75%，证实原始与归一化并行仲裁的价值。

### 监督斜率与插值盆地的消融对照

11 个监督臂跨 110.1 L40S 小时无一进入小于 3.0 dB 且余弦不低于 0.851 与 0.674 的绿色目标框。收紧正则或缩短低秩行程只能沿固定斜率下滑，约每 0.03 余弦换 3 dB 衰减，证实逐标记交叉熵把保持音色与复制呼吸衰减耦合在一起。散点横轴为长块中位衰减越左越好，纵轴为保持余弦越高越好，红点为服役权重，绿框为目标，两侧音色分面板对照呈现同一斜率。

[![原论文 Figure 7：Voice-Lock v3 supervised fine-tuning hits a hard fade-versus-identity Pareto wall.](https://arxiv.org/html/2612.08475v1/fig_pareto.svg)](https://arxiv.org/html/2612.08475v1/fig_pareto.svg)

*论文图 7：十一轮监督微调沿固定斜率下滑始终未进入绿色目标框证实衰减与身份锁定难以兼得（原论文 Figure 7）。*

该散点左右分音色呈现同一面墙。左侧女声面板中服役权重位于右上，绿框位于左上，各轮检查点自右上向左下移动但无一点落入框内；右侧男声面板同样从右上向左下移动，全部检查点停在绿框右侧或下方。两面板共同说明监督微调无法同时实现低衰减与高余弦，收紧约束只是沿墙滑动。

#### 监督斜率与插值盆地

图中左右分音色，左侧女声从 10.52 dB 配 0.861 沿 r1a、r1b、r2d 到 r3a 的 4.99 dB 配 0.804 单调左下移，右侧男声从 6.69 dB 配 0.684 经 r1a、r1c、r2a 到 r3a 的 3.84 dB 配 0.655 同样左下移，无一点落入绿框。预展平教师波形更在编码器改变 80.2% 离散标记后 50 片中 10 片失检而直接弃臂，证明残差量化把响度包络与韵律音色标记紧耦合，逐标记似然无法区分两者。零训练权重插值因此成为跳出该平面的关键，半程缩放不消耗梯度更新即恢复基座稳定性。

[![原论文 Figure 8：Zero-training WiSE-FT interpolation (\\alpha=0.50) cuts v0 fade and defects before any RL step.](https://arxiv.org/html/2612.08475v1/fig_wiseft.svg)](https://arxiv.org/html/2612.08475v1/fig_wiseft.svg)

*论文图 8：零训练插值在系数 0.50 时降低了两种音色相对 v0 的硬缺陷率和长块衰减（原论文 Figure 8）。*

横轴是插值系数，三面板依次报告硬缺陷率、长块衰减和说话人相似度。与完整使用 v0 适配器的系数 1.00 相比，系数 0.50 下女声和男声的硬缺陷率分别从 16.67% 降至 4.17%、从 20.83% 降至 12.50%，长块衰减分别从 11.17 dB 降至 6.68 dB、从 7.48 dB 降至 4.96 dB。在图中四个扫描点里，女声硬缺陷最低点在 0.50，男声在 0.00。女声长块衰减最低点在 0.00，男声在 0.75。系数 0.50 时的说话人余弦分别为 0.8000 和 0.7362，介于不使用适配器与完整使用 v0 之间。作者选择 0.50 作为无需重新训练的折中锚点。

#### 已关闭的方向与适配器

4 条韵律指向路线与两类三阶段适配器同属已关闭分支。交付标签快抖损失为 -0.072%，快慢 12 个提示仅 5 对正确且符号为反，迟疑 0 对；情绪标签把余弦从 0.827 拉到 0.813；字幕微调 500 步把加速响应从 +14.6% 与 +18.6% 压到 +0.7% 与 +3.0%，因相对标签绝对语速面积仅 0.60。英国口音低秩适配把干净率从 57.81% 打到 15.62%，跨说话人自博弈把问句尾升打到 -13.06 半音，均未发货。上述失败共同说明通用大适配器不如紧贴单音色失效模式的短时强化，后者以 6.65 H100 小时实现硬缺陷与衰减双降。

### 两音色边界、快照时序与复现核对下的选型建议

外部盲听来自 Intelligence 设计竞技场音频真实感榜，2026 年 12 月 4 日快照，盲法成对投票拟合 Elo，只公布点估计而不公布票数与区间，榜单持续流动。下表列出人类录音与 14 个语音合成系统的点分、与人类差与与 Spero v1 差，阅读时注意 10 分差距可能落在抽样不确定度内，且渲染时序早于强化上线。

| Rank | System | Elo | Δ vs. Humanity | Δ vs. Spero v1 |
| --- | --- | --- | --- | --- |
| — | Humanity (recorded human speech) | 1,469 | 0 | +32 |
| 1 | Spero v1 (ours) | 1,437 | −32 | 0 |
| 2 | Freya TTS Adam V1 | 1,427 | −42 | −10 |
| 3 | Kalpa TTS Beta V0.1 | 1,371 | −98 | −66 |
| 4 | Bland Speech v3 | 1,364 | −105 | −73 |
| 5 | Cartesia Sonic 3.6 | 1,321 | −148 | −116 |
| 6 | Deepgram Flux TTS | 1,293 | −176 | −144 |
| 7 | Eleven v3 Conversational | 1,219 | −250 | −218 |
| 8 | Murf Falcon 2 | 1,206 | −263 | −231 |
| 9 | Cartesia Sonic 3.5 | 1,203 | −266 | −234 |
| 10 | MAI-Voice-2 | 1,189 | −280 | −248 |
| 11 | HeyGen Voice | 1,175 | −294 | −262 |
| 12 | Grok TTS | 1,166 | −303 | −271 |
| 13 | HeyGen Voice Turbo | 1,162 | −307 | −275 |
| 14 | MAI-Voice-2-Flash | 1,133 | −336 | −304 |

人类录音这一行给出了同一榜单的参照值，语音合成系统的名次只在当日快照内可比较。榜单没有公布投票数和置信区间，分差本身不足以判断某一对系统的优势是否显著。

#### 快照时序与范围边界

逐格核对后 Spero v1 以 1,437 分居语音合成首位，低于人类录音 1,469 分 32 分，高于第 2 名 Freya 1,427 分 10 分，领先 Kalpa 66 分、Bland 73 分及一众流式接口 116 分到 304 分。但三重时序限定成立前提：无票数与区间使 10 分领先无法断言显著；11 月 11 日到 20 日的接口渲染早于 11 月 30 日强化权重上线，1,437 分反映的是语音锁定 v0 全栈而非已发布后强化增益，后者由 112 个提示客观套件与 24 个提示生产门确立；Artificial Analysis 在 11 月 16 日完成 14 次验证渲染但截至 12 月 5 日未公布 Elo，不可外推。

发布范围仅两个美国英语固定音色，多语基座的多语能力未被锁定与门控，英国验证 LoRA 已因 57.81% 到 15.62% 退化而扣留，自然语言指向控制 4 路线全败。流式仅 spero-f1 通过 200 回复门，词错误率增量 +0.35 与 +0.17 个百分点在 +0.50 门内，spero-m1 以 +1.01 与 +0.73 未通过且首包对数几率预测面积 0.476 到 0.588 近随机，暂留批量。归一化在密封 2,135 句上半音义错从 NeMo 的 19.3% 到 3.4%，但必守 567 句仍错 18 句即 3.2%，2,000 字对抗 p99 为 54 ms 到 58 ms。跨 GPU BF16 采样 0 对 600 序列一致，哈希仅同代可复现。

#### 复现核对与选型建议

复现核对以本次核验记录为准。Spero-1 权重与演示、推理栈与污染检测器均 Apache-2.0 开放，Emilia-YODAS 审计数据 CC-BY-4.0 开放，spero.audio 为商用接口与试用页。授权人声录音与内部训练编排因隐私与许可未开放，解析路径探针 404 不代表根仓库不可用。选型上，长客服与叙述优先整段 750 字动态规划分块加 6 路门控与韵律重排；短高频调用可用首包 152 ms 流式或 8 GB 到 12 GB 单路快速模式；含金额日期电话文本务必走 Slot 5 并行仲裁而非默认全量归一化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：24 kHz 输出， 12.5 Hz 帧率对应每帧 80 ms 与 1,920 个采样， 16 个码本， 72 帧滑动窗， 流式首包 152 ms， 批量 2.85 倍到 3.74 倍实时， 6 张 H200 上 36 并发 91.7 倍实时
- **训练与评测数据**：8 个许可语料去重后 32,376 小时跨 5,315 分片， 语音锁定用 37.1 分钟与 34.1 分钟真实录音加 8.97 小时与 7.03 小时自蒸馏教师， 强化用 64 个提示去污染池， 验证用 112 个提示留出集与 24 个提示生产门
- **算力与训练耗时**：比选用 176.3 个 A100 小时， 语音锁定约 6 个 A100 小时， 监督墙用 110.1 个 L40S 小时， 强化用 6.65 个 H100 小时， 继续预训练 576 个 H200 小时未发货， 服务在 RTX PRO 6000 Blackwell 与 6 张 H200 上实测
- **核心超参数与配置**：32 秩 LoRA 缩放 32.0 零丢弃覆盖 231 个线性层， WiSE-FT 系数 0.50 标签不缩放， DPO 5 步学习率 1.5e-5， GRPO 60 步学习率 1.0e-5 组内 6 轨， 6 路温度 0.78 到 0.95， 分块预算 750 字
- **推理速度与部署开销**：两图 BF16 引擎冷加载 21 秒省 2.65 GiB 显存， 6 路短句 1.33 秒中句 2.35 秒， 流式中位 152 ms 到 160 ms， 公网 318 ms， 单路快速模式 8 GB 到 12 GB 显存， 首包后按 2 帧加 1 帧加 2 帧加 3 帧发射
- **开源产物与协议状态**：Spero-1 权重与演示 <https://huggingface.co/cloud0day3/spero-1> 共 81 文件 Apache-2.0 开放， 推理栈 <https://github.com/0daycloud/spero-1> 共 68 文件 Apache-2.0 开放， 污染检测器 <https://huggingface.co/cloud0day3/tts-contamination-detector> Apache-2.0 开放， 审计数据 <https://huggingface.co/datasets/cloud0day3/emilia-yodas-tts-contamination> CC-BY-4.0 开放， <https://spero.audio> 为商用接口与试用页， 授权人声与内部训练编排未开放， 解析探针 404 不代表根仓库不可用， 可用状态以本次核验记录为准
- **附录与补充材料要点**：附录 A 为 461.82 MB 四文件清单与快速启动， 附录 B 为语音锁定与强化及推理常量表， 附录 C 为 27 检查缺陷清单， 另有跨 GPU 非确定性与阶段 3 负向消融及许可限制说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.08475v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：112提示词原始单遍下双音色硬缺陷、WER、衰落与台阶全面下降并以α0.50锚点分离零训练回插与强化学习各自贡献。

- 核心优势：冻结1.9B主干仅训秩32 LoRA与说话人标签，以零训练WiSE-FT锚点打破衰落墙并叠加零MOS物理奖励做序列级强化学习。

- 核心优势：两图BF16 Triton在Blackwell达2.85-3.74倍实时与152ms流式首包时延，并给出多级链路与多进程吞吐实测。

- 主要短板：Design Arena 1437分无投票数与置信区间且主要渲染早于强化学习上线，发布后权重尚无大规模盲听head-to-head，仅靠客观代理不能确立人类感知领先。

- 主要短板：授权人声录音与内部训练编排代码被withheld，优化器调度与部分奖励系数及归一化细节未披露，跨卡0/600不一致且Stage3为现网基准而非逐提示日志。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
