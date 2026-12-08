---
title: "VoXtream3: Efficient Streaming Multilingual TTS"
date: 2026-12-08
draft: false
tags: [文本到语音, 语音克隆, 自回归模型, 流式处理, 多语言]
categories: [论文速递]
description: "针对多语零样本合成难以兼顾流式低延迟与小数据覆盖的问题,VoXtream3 以三步自回归加一步高斯混合潜变量预测覆盖 32 个码本并以分解式国际音标加语言嵌入共享 80 种语言发音,在 103.3k 小时与 0.47B 参数下实现英语测试集 1.52% 词错误率与 RTX 3090 上 20 ms 首包延迟和 0.091 实时系数,代价是中文与部分低资源语言仅以客观指标验证且无人工听测."
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07804"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "小参数全流式模型如何支撑 80 种语言零样本语音合成"
paper_digest_original_title: "VoXtream3: Efficient Streaming Multilingual TTS"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07804v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07804v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07804v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"setting","id":"setting.multilingual","label":"多语言"}]
paper_digest_primary_method: "自回归模型"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "针对多语零样本合成难以兼顾流式低延迟与小数据覆盖的问题,VoXtream3 以三步自回归加一步高斯混合潜变量预测覆盖 32 个码本并以分解式国际音标加语言嵌入共享 80 种语言发音,在 103.3k 小时与 0.47B 参数下实现英语测试集 1.52% 词错误率与 RTX 3090 上 20 ms 首包延迟和 0.091 实时系数,代价是中文与部分低资源语言仅以客观指标验证且无人工听测."
paper_digest_reader_sections: [{"heading":"小数据覆盖 80 种语言与全流式低延迟为何难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三级变换器与单调对齐如何实现边读边说","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"混合自回归与高斯混合头如何四步覆盖 32 个码本","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分解式国际音标词表与两阶段冻结训练如何支撑低资源语言","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"小模型在可懂度相似度与流式长时指标上实际表现如何","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界未验证部署条件与复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Speech, Music and Hearing, KTH Royal Institute of Technology, Stockholm, Sweden"],"name":"Nikita Torgashov"},{"affiliations":["Department of Speech, Music and Hearing, KTH Royal Institute of Technology, Stockholm, Sweden"],"name":"Gustav Eje Henter"},{"affiliations":["Department of Speech, Music and Hearing, KTH Royal Institute of Technology, Stockholm, Sweden"],"name":"Gabriel Skantze"}]
paper_digest_abstract_sha256: "a8a47c94df523e04f9995deee814cf195274d61394032ccee6cfab2c83411f5a"
paper_digest_sidecars: {"citation.bib":{"sha256":"3d00dde55b33b51b029ea161879f631c4381a5272b37a4e12d760bf2244b5f19","url":"/audio-research-portal/client/papers/2026-12-08/2612-07804/citation.bib"},"citation.json":{"sha256":"c8a369bef1a9d7ce27953fb5ed10d1483270866708fb25db9d782e5e015a79d6","url":"/audio-research-portal/client/papers/2026-12-08/2612-07804/citation.json"},"citation.ris":{"sha256":"2a0e5cd7a71542a12633e906cea8ef4b89b370568f4141995017ed39baed5eab","url":"/audio-research-portal/client/papers/2026-12-08/2612-07804/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"645222b89d4d2eacc6c50095e143fe11fa91aad88d44b552f6d7f0c970358178","url":"/audio-research-portal/client/papers/2026-12-08/2612-07804/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "238c4d49cf48f2b787c8f908181d2c95ea0508a2974890e16f7911a0edb716f9"
paper_digest_api_reader_plan_sha256: "1b0dafcd6df1365a8f3f5e65d164b86adbfe292eb2411c58cb2b6c7b295f6b0b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5db0df0685f80c7cc36fd5f9d1720fe818732d3518426b9c426b3295d6773a94"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "0cc185f1b7a491b39fa53d415150d0bf2fe3d981afdb460a40302b310d77f0be"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3a0bae84baa3a2232c26682385ffb53cf1a7e4171112ce1c9cb81f0984d57c41"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "94f7d8b767de72c314b790e8c5f5f0110c0e768ddb5066ecf746d41d9486bce8"
paper_digest_api_reader_resource_count: 12
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 小参数全流式模型如何支撑 80 种语言零样本语音合成

> 英文题目：*[VoXtream3: Efficient Streaming Multilingual TTS](https://arxiv.org/abs/2612.07804v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)；[多语言](/audio-research-portal/papers/?concept=setting.multilingual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.8/10 | 技术严谨 7.1/10 | 实验充分 7.5/10 | 清晰度 6.5/10 | 影响力 7.3/10 | 开源 6.0/10 | 可复现 6.2/10 | 工程/实践 8.3/10


## 👥 作者与机构

- Nikita Torgashov：Department of Speech, Music and Hearing, KTH Royal Institute of Technology, Stockholm, Sweden
- Gustav Eje Henter：Department of Speech, Music and Hearing, KTH Royal Institute of Technology, Stockholm, Sweden
- Gabriel Skantze：Department of Speech, Music and Hearing, KTH Royal Institute of Technology, Stockholm, Sweden

## 📌 核心摘要

**问题与瓶颈：** 零样本文本到语音需要以前几秒提示音频的音色复现任意文本，输入是逐词到达的文本流，输出是 24 kHz 单声道波形，交互场景要求文本未结束即开始发声且延迟仅数十毫秒。主流多语路线依赖子词文本与 1B 至数 B 参数语言模型骨干，并用 0.6M 至 10M 小时以上语音学习每种文字的发音，小模型难以覆盖 80 种文字。VoXtream 前代仅支持英语，且深度变换器逐个预测每帧全部声学码本，VoXtream2 单帧 62% 时间耗于此，码本增多则延迟与计算同步膨胀。

**核心思路与方法架构：** 与最接近的 VoXtream2 及英语起点 VoXtream2.5 相比，VoXtream3 保留基于音素与音频帧单调对齐的全流式结构和语速控制，仅替换两处，一是将每帧声学头改为 3 步自回归加 1 步高斯混合，二是将子词改为全语言共享的分解国际音标表示。以 1 秒 24 kHz 输入为例，信号为 24,000 个采样点，经 Mimi 编解码器变为 12.5 帧，每帧含 1 个语义码本与 31 个声学码本，音素变换器增量编码带数个音素前视的音素流，时间变换器逐帧预测语义码本与时长码本并决定对齐前进 0 至 2 个音素，深度变换器只预测前 3 个声学码本，混合头一次预测剩余 28 个码本的连续隐变量并直接送入解码器与下一帧。第二阶段冻结音频嵌入、深度变换器与混合头，只更新音素变换器、时间变换器与文本及语言嵌入，语言嵌入逐音素相加因而可在词间切换，全流式在 GPU 上逐词输入，CPU 上文本一次给定而音频流式输出，注意力槽位保留提示并截断为最近 625 帧即 50 s。

**关键实验与核心代价：** 在 Seed-TTS test-en 上以词错率（WER，越低越好 ↓）比较，VoXtream3 为 1.52%，低于 Qwen3-TTS 的 1.54% 与 OmniVoice 的 1.60%，在 MiniMax 24 语平均上为 2.97%，高于 OmniVoice 的 2.85%，去掉粤语后为 2.03%，低于 FireRedTTS3 的 2.16% 与 OmniVoice 的 2.20%，在 CV3-Eval 多语平均上为 4.49%，与 10 倍规模的 Fish Audio S2 持平，跨语平均为 5.42%，低于 CosyVoice3-0.5B 的 12.71% 但高于 Qwen-Audio-3.0-TTS 的 4.05%，在 72 种语言的 FLEURS 上字符错率（CER，越低越好 ↓）平均为 3.17%，低于 OmniVoice 的 3.21% 与参考录音的 4.44%，其中 66 种语言不超过 5%，71 种语言低于 10%。说话人相似度（SIM，越高越好 ↑）与信号质量代理指标 UTMOS（越高越好 ↑）及 DNSMOS（越高越好 ↑）多为第二或第三，论文未提供人工主观平均意见分而只给神经代理分数。主导收益来自混合头，RTX 3090 上实时率（RTF，越低越好 ↓）从 VoXtream2 的 0.256 降至 0.091，首包延迟从 74 ms 降至 20 ms，并省去 28 个码本嵌入表约 59M 参数，代价是中文 test-zh 的 1.52% 仍落后于 1% 以内的头部系统，附录从零训练对照在跨语英转中 CER 从 7.23% 恶化至 12.23%。

**适用边界与深读导览：** 结论成立依赖音素前端正确，尤其 eSpeak NG 在不同语言质量不一，中文训练仅 23.5k 小时 Mandarin，客观指标对韵律自然度覆盖不足，低资源语言自然度差异与非商业语料的使用限制仍在。混合头的公式与隐变量直通设计可查方法概述和架构，多语与跨语及长时分段细化证据可查实验结果，数据筛选与超参及硬件配置可查细节详述。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/herimor/voxtream> — 链接可访问（HTTP 200）

- 模型相关资源：<https://huggingface.co/herimor/voxtream3> — 链接可访问（HTTP 200）；含权重文件（.gguf/.safetensors），许可证：cc-by-nc-4.0

- 论文所列链接：<https://huggingface.co/datasets/the-cramer-project/Akylai_voice_dataset_mk4_Base> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/hayuLabs/amharic-tts-clean> — 链接不可用（HTTP 401）

- 论文所列链接：<https://huggingface.co/datasets/MBZUAI/ClArTTS> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/ylacombe/cml-tts> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/sarulab-speech/commonvoice22_sidon> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/CoRal-project/coral-tts> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/langswap/dialogs-ru-emotional-conversations> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/amphion/Emilia-Dataset> → <https://huggingface.co/datasets/Amphion/Emilia-Dataset> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/disco-eth/EuroSpeech-24kHz> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/k2speech/FeruzaSpeech> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 小数据覆盖 80 种语言与全流式低延迟为何难以兼得

零样本语音合成要求仅凭数秒声音提示克隆音色,将输入文本转为保持可懂度与音色的语音. 交互式对话体要求文本以词为单位流式到达,语言模型逐词生成,合成器不等整句结束就发声,首包延迟需压到数十毫秒量级,并能在用户设备或与语言模型同机运行. 本文模型面向 80 种语言,提示与文本可跨语言,需同时保住可懂度与说话人相似度. 可懂度以 WER (词错误率) 与 CER (字错误率) 衡量,越低越好,相似度以 SIM (说话人相似度) 衡量,越高越好,语音质量以 UTMOS 与 DNSMOS 神经网络预测分衡量.

主流多语路线依赖规模化配方,语言模型主干达数十亿参数,文本用子词,训练语音从 500,000 小时到上千万小时. 该路线解决发音学习,但与交互矛盾突出. 支持流式的 CosyVoice3 仅覆盖 9 种语言,小而快的 Audio8-TTS 支持 23 种语言却非全流式,覆盖 600 余种语言的 OmniVoice 需整句文本才能生成. 前代 VoXtream 与 VoXtream2 实现全流式单调对齐,首词到达即发声,在消费级 GPU 上数倍实时,但仅支持英语,且深度变换器逐码本预测占单帧 62% 时间,随码本数增加而变慢.

下表对比至少支持 5 种语言的开源权重多语零样本系统,按规模排序. 参数量为不含音频编解码器与说话人编码器的生成模型,数据与语言数为开发者报告值,横线表示未报告. 本模型以 0.47B 参数与 103.3k 小时支持 80 种语言,在表中最小且数据量不足任何报告系统的五分之一. 其中英语占 53.8k 小时,普通话占 23.5k 小时,其余 78 种语言共用 26.0k 小时,多数语言不足 500 小时.

| Model | Params | Data (h) | Lang. |
| --- | --- | --- | --- |
| Fish Audio S2 [11] | 4.6B | 10M+ | 80+ |
| VoxCPM2 [18] | 2.3B | 2M+ | 30 |
| Qwen3-TTS-1.7B [19] | 1.7B | 5M+ | 10 |
| FireRedTTS3 [20] | 1.7B | 2.6M+ | 24 |
| CosyVoice3-0.5B [9] | 0.8B | 1M | 9 |
| OmniVoice [10] | 0.6B | 581k | 646 |
| Audio8-TTS [14] | 0.6B | – | 23 |
| VoXtream3 (ours) | 0.47B | 103.3k | 80 |

表中趋势清晰,更大系统配更多数据与更广或更窄语言覆盖,如 4.6B 参数配 10M 小时以上支持 80 余种语言,0.6B 参数配 581k 小时支持 646 种语言. 本模型反其道而行,以共享音素词表与混合头压缩计算,使小数据学多语成为可能. 公平性上需注意各家数据统计口径与参数排除范围不一,基线结果多引自文献而非同机复测,流式与离线因果条件也不同,后文评测节将统一说明.

### 三级变换器与单调对齐如何实现边读边说

下图为整体架构与数据流向导读. 底部文本流经字音转换得音素,叠加语言流送入音素变换器,中部时间变换器逐帧预测语义与时长,顶部混合头生成声学后由 Mimi 解码器出声,右侧声音提示同时送入 Mimi 编码器与说话人编码器,左下与右上分别为单调对齐与混合头放大.

[![原论文 Figure 1：Architecture of VoXtream3.](https://arxiv.org/html/2612.07804v1/figures/architecture.png)](https://arxiv.org/html/2612.07804v1/figures/architecture.png)

*论文图 1：三级变换器与混合头架构,含单调对齐插图与声音提示路径（原论文 Figure 1）。*

像素中绿色方块为音素 P1 至 P6,蓝色短条为语言嵌入,二者求和进入音素变换器. 浅蓝 A1 至 A6 为音频帧,绿色短条为对齐音素,二者求和进入时间变换器,橙色 1 2 0 2 3 1 为时长. 顶部深蓝 DT 加 MoG 方块输出至 Mimi 解码器再到波形. 左下网格横轴为音频帧纵轴为音素,绿色虚线单调上升表示一帧容纳一个或两个音素. 右上深度变换器由 h_t 启动预测 At,2 至 At,4,求和后送 MoG 头得 z_t.

以 1 秒教学例子跟踪张量流,数值由原文 12.5 帧/秒推算.1 秒约 12 帧到 13 帧,每帧 80 ms,每帧含 1 个语义码本与 31 个声学码本,每个码本 2,048 个条目. 文本流按词到达,经前端转为国际音标,每音素嵌入加语言嵌入送音素变换器增量编码,带数个音素前视以看后文. 时间变换器每帧读上一帧音频潜变量与当前对齐音素嵌入,预测语义与时长,时长决定推进 0 个或 1 个或 2 个音素且一帧容纳一个或两个音素,首词到达即发声. 声音提示前数秒 Mimi 标识开音频流,ReDimNet2 给出说话人嵌入,提示文本被遮蔽故无需转写且允许跨语.

信号规格为 24 kHz 单声道,16 kHz 语料经 Sidon 恢复全频带,长静音以 Silero VAD 切除,响度归一化至 -23 LUFS. 变换器遵循 Llama 3 结构,嵌入 1,024 维,音素变换器 6 层,时间变换器 12 层,深度变换器 2 层,高斯混合头为 3 层残差 MLP 隐层 4,096 维. 全模型 0.47B 参数,其中 456M 可训练,16M 为冻结码本向量,音素变换器 91M,时间变换器 182M,深度变换器 30M,混合头 123M. 前视具体音素数与部分中间维度原文未披露,此处如实说明未编造.

### 混合自回归与高斯混合头如何四步覆盖 32 个码本

深度变换器在前代占单帧 62% 时间,成本随码本数线性增长,但码本重要性不均. 在 Mimi 中前 4 个声学码本占全部 31 个总能量 89%,离散分布与采样在前码本最关键,其余可在连续潜变量空间一次解决. 混合头据此保留自回归处理前 3 个声学码本,其余 28 个一次预测. 首要目标是构造剩余码本的潜变量和,作为解码与下一帧的直接输入.

\[z_{t}=\sum_{k=5}^{32}e_{k}(A_{t,k})\in\mathbb{R}^{256},\]

上式定义 z_t 为第 5 至第 32 码本向量之和,每层 e_k 在 Mimi 量化器潜变量空间经单位方差归一化,维度为 256 维. 直觉是前三声学码本重建主要结构后,剩余细节以和的形式保留,幅值小表示前码本已覆盖大部能量,幅值大表示细节丰富. 该向量不量化,直接加到语义与前三码本向量送 Mimi 解码,并经线性投影送下一帧时间变换器. 此举省去 28 个码本各 2,050 词表 1,024 维嵌入共 59M 参数,总量由 514M 降至 456M,原文报告未见质量损失.

\[p(z_{t}\mid x_{t})=\sum_{k=1}^{K}\pi_{k}\,\mathcal{N}\!\left(z_{t};\;\sigma\,U_{k}m_{k}+\mu,\;\sigma^{2}I\right).\]

上式为高斯混合建模,混合数 K 为 1,024. 输入 x_t 为深度变换器末输出,可学习步嵌入,h_t 投影与三码本潜变量投影之和,经 3 层残差 MLP 得特征,再线性预测混合权重 π,共享偏移 μ,共享尺度 σ,以及每分量 64 维坐标 m_k 在可学习基 U_k 256 乘 64 中. 训练固定后验责任 q_k 加权负对数似然加散度,推理取最大分量均值,确定性单次 MLP. 若 σ 趋零则退化为点估计,对离群敏感,若 σ 过大则模糊细节. 梯度经混合头回传至时间变换器,但第二阶段声学侧冻结时该路径不更新.

\[a_{t}=\sum_{k=1}^{4}E_{k}(A_{t,k})+Wz_{t},\]

上式为下一帧输入 a_t,等于前 4 个码本嵌入 E_k 之和加 W 乘 z_t,W 为潜变量线性投影. 提示帧同样构造,由真实标识算 z_t. 对比 ResGen 与 VoiceChat 需多轮精炼再经残差向量量化为离散标识作下一步输入与解码,本模型一次预测不量化,直接用连续潜变量. 3 步 2 层深度变换器加一步 MLP 替代 15 步 4 层结构,实测 RTX 3090 上 RTF 为 0.091 约 11 倍实时,首包延迟 20 ms,约为前代 3 倍速度与三分之一延迟,且每帧码本由 16 个增至 32 个.

### 分解式国际音标词表与两阶段冻结训练如何支撑低资源语言

近期多语系统多读子词,需从音频学每种文字发音,词表随文字膨胀,低资源语言更难. 本模型反向用音素,发音在语言间共享,学到即迁移,早期多语系统用国际音标或发音特征同理. 难点是前端输出带调号组合约 1,400 种,多为稀有,若各作独立符号则稀疏. 故分解为并行流,根与属性分别建表,稀有组合由共有部件拼出.

下表列出音素表示的流划分,每流另有一枚表示无的标识,音素嵌入为各流嵌入之和. 根为去重音长调与附加密着后的基字母,连音与双元音自成根,共 157 个根加 5 个特殊符号计 162 枚,重音 4 枚,长音 2 枚,声调 17 轮廓加无计 18 枚,附加发音 16 种加无计 17 枚,标点 5 枚附于词尾音素,词尾旗 2 枚保持与对齐一对一,共 210 个向量,覆盖训练 99.9% 以上音素. 语言嵌入按音素叠加,另设未知语言,允许流内切语言.72 种用 eSpeak NG,普通话用 pypinyin 加分词声调变调,粤语用 ToJyutping,日语用 Open JTalk,泰语用 PyThaiNLP 加 thaig2p,希伯来语用 renikud,阿拉伯语用 CATT 加 eSpeak NG,马耳他语与蒙古语用 Epitran,俄语用 RUAccent 标重音并按语境展开数字,发音显式可改.

| Stream | Values | Tokens |
| --- | --- | --- |
| Root | 157 root phonemes and 5 special tokens | 162 |
| Stress | primary, secondary, Russian word stress | 4 |
| Length | long | 2 |
| Tone | 17 tone contours | 18 |
| Mark | 16 secondary articulations (aspirated, palatalized, nasalized, …) | 17 |
| Punctuation | . , ? ! after the word the phoneme ends | 5 |
| End of word | set on the last phoneme of a word | 2 |

训练集为 103.3k 小时 80 种语言 25 个公开语料,英语 53.8k 小时取自 Emilia 英语部与 HiFiTTS-2,普通话 23.5k 小时,其余 78 种共 26.0k 小时,68 种不足 500 小时,30 种不足 100 小时,4 种不足 20 小时. 流水线分 4 步,音频转 24 kHz 单声道,16 kHz 经 Sidon 恢复,切长静音并归一化至 -23 LUFS,文本归一化音素化,对齐先以 UnitY2 支持 37 种或 MMS 支持另 43 种做词级,再以 Clap-IPA 在词跨度内对音素,说话人嵌入取前 3 秒,音频以 Mimi 编码. 两过滤器去错配与 2% 最差时长,保留至少 10 小时语言,并移除测试重叠约 220 小时. 样本约 80 秒同音聚类,训练裁 60 秒.

训练分两阶段,先在 53.8k 小时英语上得 VoXtream2.5 混合头模型,再布局多语词表使英语音素保留,未知根按已知分布初始化,声调标记与语言嵌入置零. 第二阶段在 80 种语言上训 10 轮,冻结音频侧即音频嵌入深度变换器与混合头,仅更新音素变换器时间变换器与文本语言嵌入,共训 286M 参数. 优化为 AdamW,学习率 1e-5 热身至 1e-4,每卡批 64 共 4 卡 H200 混合精度,每轮约 3.5 小时,前 3 秒到 10 秒作提示并遮蔽文本,每条件以 0.1 概率丢弃作无分类器引导,统一尺度 2. 注意力窗 625 帧约 50 秒,满后重建,50 秒后加提示偏置 1,语速控制匹配时长分布现适用 80 种. 推理 GPU 以 bfloat16 逐词全流式,CPU 以 8 位整数 GGUF 经 llama.cpp 运行,文本一次给齐音频流式.

### 小模型在可懂度相似度与流式长时指标上实际表现如何

#### 评测协议与公平性前提

评测覆盖英语中文多语长时 4 类。英语中文采用 Seed-TTS-Eval 测试集与 LibriSpeech-PC 跨句协议，多语采用 24 种语言 MiniMax 集、CV3-Eval 多语跨语难例集与 72 种语言 FLEURS，长时采用 LibriSpeech-Long 共 281 段最长 4 分钟语音，以开头数句作提示、其余转写作文本。可懂度以识别转写与输入文本之间的词错率或字错率为准，英语与多语采用 Whisper-large-v3，LibriSpeech-PC 采用 HuBERT 识别器，中文采用 Paraformer，FLEURS 采用 Omnilingual ASR 并告知语言。相似度采用 WavLM 的 ECAPA-TDNN 余弦，质量采用 UTMOS 或 DNSMOS 预测分。基线多引自文献并在附录 C 注明来源，VoXtream2 以相同脚本复测，流式基线同机测量，训练已去除相关测试集录音、说话人与句子，全报告仅客观指标，未做人工听测。

#### 英语中文与多语可懂度

英语部分对比零样本克隆的可懂度、说话人相似度与预测质量，覆盖 Seed-TTS 测试集与 LibriSpeech-PC 跨句集，指标包括词错率、相似度与 UTMOS，方向为词错率越低越好、相似度与 UTMOS 越高越好。下表列出真值与 10 个对比系统及本模型的完整数值，便于逐列核对最低与次低位置，带标记结果引自同一公开评测，其余为原文报告或同脚本复测。该对比同时检验覆盖 80 种语言后英语能力是否受损，并与仅训英语的上一代模型对照。

| Model | Seed-TTS test-en WER ↓ | Seed-TTS test-en SIM ↑ | Seed-TTS test-en UTMOS ↑ | LibriSpeech-PC test-clean WER ↓ | LibriSpeech-PC test-clean SIM ↑ | LibriSpeech-PC test-clean UTMOS ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Ground truth | 2.14 | 0.734 | 3.52 | 1.87 | 0.690 | 4.10 |
| MaskGCT† | 2.88 | 0.713 | 3.55 | 2.26 | 0.691 | 3.91 |
| IndexTTS2† | 2.33 | 0.706 | 3.65 | 2.35 | 0.700 | 4.06 |
| CosyVoice3† | 2.17 | 0.696 | 3.96 | 1.59 | 0.694 | 4.28 |
| VoxCPM† | 1.92 | 0.731 | 3.77 | 1.74 | 0.717 | 4.18 |
| F5-TTS† | 1.85 | 0.664 | 3.72 | 1.89 | 0.655 | 3.89 |
| ZipVoice† | 1.70 | 0.697 | 3.82 | 1.64 | 0.668 | 3.98 |
| VoXtream2 | 1.68 | 0.682 | 3.78 | 1.80 | 0.669 | 4.20 |
| OmniVoice | 1.60 | 0.741 | 3.91 | 1.30 | 0.729 | 4.28 |
| Qwen3-TTS† | 1.54 | 0.708 | 4.16 | 1.60 | 0.704 | 4.41 |
| VoXtream3 | 1.52 | 0.718 | 3.96 | 1.61 | 0.722 | 4.31 |

本模型在 Seed-TTS 测试集词错率为 1.52%，为该列最低，低于 Qwen3-TTS 的 1.54% 与 OmniVoice 的 1.60%。在 LibriSpeech-PC 跨句集词错率为 1.61%，与 CosyVoice3 的 1.59% 及 Qwen3-TTS 的 1.60% 持平，落后于 OmniVoice 的 1.30%。两集 UTMOS 分别为 3.96 与 4.31，均为第二高，相似度分别为 0.718 与 0.722，分列第三与第二。相较仅训英语的 VoXtream2，两集各项指标全面提升，其中相似度由 0.682 升至 0.718、由 0.669 升至 0.722，提升最为明显，说明扩展至 80 种语言并未损害英语质量。

中文方面，测试集字符错率为 1.52%，优于 MaskGCT 的 2.40%，与 F5-TTS 的 1.53% 持平，但落后于 1% 以内的多个最强系统，这与本模型仅见 23.5k 小时普通话而对比系统使用更多中文语音有关。在包含绕口令与重复词的难例集上，字符错率为 6.88%，为第四低，次于 CosyVoice3、FireRedTTS3 与 Qwen3-TTS。该结果表明常规中文句子已接近主流水平，而高难度重复与拗口文本仍有差距，附录对比显示从零训练的声学侧在难中文上更优，但跨语稳定性较差。

多语方面，MiniMax 集 24 种语言平均错率为 2.97%，次于 OmniVoice 的 2.85%，差距主要来自粤语 24.58%。去除粤语后平均为 2.03%，为最低，并在 6 种语言取得最低错率，另在 7 种语言取得次低，相似度为 0.810，低于 FireRedTTS3 的 0.848。CV3-Eval 多语平均为 4.49%，与 10 倍规模的 Fish Audio S2 并列最低，在西班牙语、法语与意大利语最低，在日语次低。跨语平均为 5.42%，不足 CosyVoice3 0.5B 的 12.71% 一半，其中韩语到日语为 2.74%，为该方向最低，中文与英语到日语为次低，提示文本遮蔽使提示语言无关化，无需跨语训练数据即可迁移。

#### 流式延迟与长时稳定性

流式与长时部分检验延迟、实时率与数分钟语音的稳定性。流式在 GPU 上文本逐词给入、音频逐帧输出，在 CPU 上文本一次给齐、音频流式输出，所有系统同机测量，指标为首包延迟与实时率，方向均为越低越好。下表列出 CosyVoice3、DSM-TTS 及本系列三代模型在 RTX 3090 与两种 CPU 上的完整数值，便于核对速度与延迟的相对位置。

| Model | Device | Precision | FPL (ms) ↓ | RTF ↓ |
| --- | --- | --- | --- | --- |
| CosyVoice3 | RTX 3090 | BF16 | 2201 | 0.381 |
| DSM-TTS [63] | RTX 3090 | BF16 | 277 | 0.272 |
| VoXtream | RTX 3090 | BF16 | 78 | 0.306 |
| VoXtream2 | RTX 3090 | BF16 | 74 | 0.256 |
| VoXtream3 | RTX 3090 | BF16 | 20 | 0.091 |
| VoXtream3 | Apple M4, 1 core | INT8 | 204 | 0.247 |
| VoXtream3 | Apple M4, 2 cores | INT8 | 120 | 0.203 |
| VoXtream3 | Intel i9-10920X, 1 core | INT8 | 364 | 0.672 |
| VoXtream3 | Intel i9-10920X, 2 cores | INT8 | 214 | 0.421 |

在 RTX 3090 上，本模型首包延迟为 20 ms，实时率为 0.091，约 11 倍于实时，约为 VoXtream2 的 3 倍速度与三分之一延迟，且每帧码本数翻倍，差异来自混合头以两层深度变换器 3 步加一次多层感知机替代原有 15 步 4 层结构。8 位权重版本在 Apple M4 单核实时率为 0.247，约 4 倍于实时，延迟约 200 ms，在 Intel i9-10920X 单核实时率为 0.672，仍快于实时，原文称客观质量与半精度版本接近。

FLEURS 72 种语言平均字符错率为 3.17%，与 OmniVoice 的 3.21% 相当，并低于录音本身的 4.44%，其中 66 种不超 5%，71 种不超 10%，仅粤语超过 10%，为 13.59%。逐语比较中 OmniVoice 在 52 种更低，本模型在 20 种更低，平均差异受乌尔都语影响较大，原文协议在该语种采用拉丁转写而本模型采用阿拉伯字母乌尔都语，希腊语亦采用标准现代希腊语而非塞浦路斯希腊语。去除乌尔都语后平均为 3.16%，高于 OmniVoice 的 2.85%，低资源语言并未系统性偏高，如爱尔兰语与南非荷兰语在十余小时训练下仍接近或优于录音水平。

长时集总体词错率为 1.63%，次于 Qwen3-TTS 的 1.59%，并低于录音的 1.86%，各 30 秒分段稳定在 1.4% 到 1.9% 之间，相似度为 0.811，为全段最高，由首段 0.817 微降至 3 分钟后 0.806，而 Qwen3-TTS 由 0.780 降至 0.560。冻结声学侧的微调模型与从零训练相比，后者在难中文更优但英语到中文跨语达 12.23%，远高于前者的 7.23%，其余 11 个方向两者接近，前者在英语两集亦更优且训练量更小。全报告仅客观指标，未做人工听测，未给出方差与区间，韵律自然度在小语种上仍待验证。

### 假设边界未验证部署条件与复现选型建议

#### 前端依赖与多语覆盖的不均衡

模型发音完全取决于前端音素序列，音素读错则合成必然读错。72 种语言采用同一成熟前端完成归一化与转写，8 种书写特殊语言另设专用前端并统一输出同一音素字母表，普通话采用分词与声调变调处理，粤语采用粤语拼音词表，日语采用专用切分工具，泰语采用专用模型，希伯来语采用专用注音工具，阿拉伯语先做变音符号恢复再转写，马耳他语与蒙古语采用通用转写工具。成熟前端在不同语言间质量并不一致，专用前端各自存在误差，俄语重音需单独标注且数字需按语境展开变格后转写，任一环节失误都会直接进入声学模型。

为控制小语种学习难度，文本采用分解式音素表示。每音素拆为词根与重音、长短、声调、附加发音 4 类标记，157 个词根在 80 种语言间共享，另设 17 种声调轮廓与 16 种附加发音，罕见组合由高频部件组合表示。每语言学习一个嵌入并叠加到每个音素嵌入上，允许语流中逐词切换语言。词根取自训练数据的汇总计数，覆盖训练音素 99.9% 以上，未登录词根映射到未知符号，标点附着于词尾音素并以词尾标志保持与对齐序列一一对应，发音可通过改写前端输出直接修正。

#### 数据处理与训练复现的执行要点

音频统一转为单声道 24 kHz，16 kHz 语料先恢复高频，长静音经语音活动检测切除，响度归一到 -23 LUFS。对齐分 2 级执行，先以词级对齐器划分词边界，其中 37 种语言使用一种词级工具，其余 43 种使用另一种工具，再在词跨度内用音素对齐器细化词内边界，避免长句直接对齐漂移。说话人表示取每句前 3 秒提取，音频以每秒 12.5 帧编码，每帧含 1 个语义符号与 31 个声学符号，已标注语料按真实说话人分组，未标注语料按说话人嵌入聚类后切分，训练样本组织为约 80 秒长段并裁取 60 秒训练，提示语音取 3 秒至 10 秒且屏蔽其文本。

过滤分两道执行，转写过滤按语速、重复词、词长与异文字符剔除明显错配，阈值按各语言分布尾部设定，对齐过滤按语言与音素拟合时长模型剔除失败对齐并去掉每语言时长最不合理 2%。语言保留门限为 10 小时，30 种语言不足 100 小时，4 种不足 20 小时。训练分两阶段，先在 53.8 k 小时英语上得到混合头模型并保留英语音素嵌入，再在 80 种语言上训练 10 轮并冻结声学侧，只更新文本与时间侧，学习率在首轮由 \(10^{-5}\) 升至 \(10^{-4}\)，每卡批量 64 条，共用 4 卡，每轮约 3.5 小时。

混合头分工是速度来源也是复现关键。深度变换器只自回归预测前 3 个声学码本，剩余 28 个码本以连续隐变量一次预测，单帧由 31 步降至 4 步，省去 28 个码本嵌入表约 59 M 参数，总量由 514 M 降至 456 M。混合高斯分支含 1024 个分量，输入融合上一步输出、学习步嵌入与已预测码本投影，训练按固定后验加权负对数似然与散度优化，推理取最大分量均值故为确定性单次前向。长时以 625 帧约 50 秒滑动窗口加常驻提示语音约束上下文，50 秒后对提示键加值为 1 的偏置，分类器无关引导强度取 2，语速控制沿用时长符号分布匹配并适用于全部语言。

结构配置同样决定复现成本。嵌入维度为 1024，音素变换器设 6 层，时间变换器设 12 层，深度变换器设 2 层，混合高斯分支为 3 层残差结构且隐层宽度为 4096。参数总量为 0.47 B，其中音素侧 91 M、时间侧 182 M、深度侧 30 M、混合分支 123 M，另有 16 M 冻结码本向量参与隐变量计算，声学侧冻结后仅训练文本与时间侧参数，英语模型得以复用。

#### 客观指标边界与适用选型

验证边界清晰，仅报告客观指标，未做人工听测。可懂度以识别词错率与字错率衡量，英文与多语采用通用大词汇识别，中文采用专用识别，长时采用另一识别，相似度以提示语音与合成语音的说话人嵌入余弦衡量，质量以神经网络代理分数衡量。这些代理对韵律与方言口音刻画不足，自然度在低资源语言可能波动，爱尔兰语与南非荷兰语等极小数据语言的误差仍高于高资源语言，方差与区间未报告，长时仅验证英语开发集 4 分钟内。

中文普通话仅见 23.5 k 小时，落后于数倍中文数据的系统，在规则句上与中等系统持平，在绕口令与重复词上差距拉大。跨语平均落后于两个 Qwen 系列模型，虽不到较小对照系统的一半，但由英文提示到中文文本方向仍有明显不稳定，粤语受识别器影响大，乌尔都语与希腊语因识别语言设定不同不可直接比较平均。上述比较均基于原文附录注明的文献来源与自测脚本复算，未补做统一听测，选型时应以目标语听测复核。

复现上原文给出代码库与模型权重地址，外部检查显示两者当前可访问。25 个语料公开但其中 6 个仅限非商业，限制模型用途，附录列出许可与筛选方式。训练测试去重约 220 小时，需按文件标识、说话人嵌入与文本 3 路移除，训练仅用目标测试集之外的划分与说话人，测试句与提示说话人均已剔除。

选型上需 80 种语言会话级全流式与语速控制并长时保持音色时优先本模型。模型在消费级 GPU 上约 11 倍实时且首包约 20 毫秒，8 位权重下在单核 CPU 上亦可实时，推理时 GPU 采用半精度而 CPU 采用整数权重运行。需中文顶尖可懂度或最高相似度或前端不支持语种时考虑更大离线系统，并以目标语听测复核。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 24 kHz 单声道,16 kHz 语料经 Sidon 恢复全频带,帧率 12.5 帧/秒,每帧 80 ms,Mimi 编解码器每帧 1 个语义码本加 31 个声学码本,响度归一化至 -23 LUFS,注意力窗口 625 帧约 50 秒
- **训练与评测数据**：103.3k 小时 80 种语言 25 个公开语料,英语 53.8k 小时,普通话 23.5k 小时,其余 78 种语言共 26.0k 小时,68 种不足 500 小时,30 种不足 100 小时,训练裁剪 60 秒,前 3 秒到 10 秒作声音提示并遮蔽文本,已移除测试重叠约 220 小时
- **算力与训练耗时**：4 张 H200 训练,第二阶段每轮约 3.5 小时共 10 轮,推理在 RTX 3090 以 bfloat16 运行,CPU 以 8 位整数 GGUF 经 llama.cpp 运行,长时训练借助 Berzelius 资源
- **核心超参数与配置**：Llama 3 结构嵌入 1,024 维,PT 6 层 TT 12 层 DT 2 层,MoG 头 3 层残差 MLP 隐层 4,096 维混合数 1,024,AdamW 学习率 1e-5 热身至 1e-4,批大小每卡 64,CFG 尺度 2,提示注意力偏置 1
- **推理速度与部署开销**：RTX 3090 上 RTF 0.091 约 11 倍实时,FPL 20 ms,Apple M4 单核 INT8 下 RTF 0.247 约 4 倍实时延迟约 200 ms,Intel i9-10920X 单核 RTF 0.672,8 位模型客观质量接近全精度
- **开源产物与协议状态**：原文给出代码库与模型权重地址,外部检查显示两者当前可访问,训练语料均为公开来源但部分仅限非商业使用,附录列出语料许可与筛选细节
- **附录与补充材料要点**：附录 A 列出 25 个语料与 80 种语言时长与前端,附录 B 说明与测试集去重与说话人移除阈值,附录 C 列出各基线结果来源,附录 D 对比冻结微调与从零训练,未提供人工听测

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.07804v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：以0.47B参数与103.3k小时在多项公开基准持平或超越数倍至十倍规模系统且FLEURS71语CER低于10%。

- 核心优势：RTX3090上RTF0.091首包20ms约11倍实时并在单核CPU实时且长时三分钟音色几乎不漂移。

- 核心优势：混合头以4步覆盖32码本并省去28个码本嵌入表约59M参数且分解IPA词表覆盖训练音素99.9%以上。

- 主要短板：未提供人工主观MOS/CMOS/SMOS/ABX盲测协议与置信区间，仅凭UTMOS/DNSMOS代理宣称信号质量。

- 主要短板：FLEURS乌尔都语与希腊语识别器语言设定与OmniVoice不完全同条件且MiniMax平均对超17%粤语敏感。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
