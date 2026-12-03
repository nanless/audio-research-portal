---
title: "STRAdi: Real-Time Violin Transcription for Score Following"
date: 2026-12-02
draft: false
tags: [音乐转录, 乐谱对齐, RNN, 流式处理]
categories: [论文速递]
description: "针对小提琴弱起音、连续音高与长休止导致的离线依赖问题，STRAdi 以全因果卷积循环网络加基频头实现流式转录并接入符号跟踪器，在 104 个测试文件上以 67.3% 总 F1 持平离线对照并将跟踪成功率从 23.5% 提升到 85.3%，代价是 128 ms 内在延迟与装饰音过细转录时的对齐误差。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01513"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "流式小提琴转录如何支撑乐谱跟踪：STRAdi 因果模型与转录后跟踪流程解读"
paper_digest_original_title: "STRAdi: Real-Time Violin Transcription for Score Following"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01513v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01513v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01513v1.pdf"
paper_digest_primary_task: "音乐转录"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.transcription","label":"音乐转录"},{"facet":"task","id":"task.score-alignment","label":"乐谱对齐"},{"facet":"method","id":"method.rnn","label":"RNN"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "RNN"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对小提琴弱起音、连续音高与长休止导致的离线依赖问题，STRAdi 以全因果卷积循环网络加基频头实现流式转录并接入符号跟踪器，在 104 个测试文件上以 67.3% 总 F1 持平离线对照并将跟踪成功率从 23.5% 提升到 85.3%，代价是 128 ms 内在延迟与装饰音过细转录时的对齐误差。"
paper_digest_reader_sections: [{"heading":"小提琴弱起音、连续音高与数据稀缺为何同时困住转录与跟踪","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"转录后跟踪流程：因果转录前端加符号跟踪器的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"全因果小提琴转录器如何做到只看过去：一秒音频的张量流与训练边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"严格因果只损失约一个百分点：转录主结果与数据组合效应","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"哪一处因果化最贵：居中变换与基频头的消融","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"静音段落不再漂移：符号输入对跟踪成功率与精度的提升","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"9.4 秒休止案例与实时开销：具体路径对比及装饰音代价","index":7,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、复现核对与工程选型建议","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Sein Lee"},{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Jiyun Park"},{"affiliations":["Graduate School of Culture Technology, KAIST, South Korea"],"name":"Juhan Nam"}]
paper_digest_abstract_sha256: "34c457e4181644e6b5cc8300f89f893f61c7b68f55d3931074cbc2365deeb6b7"
paper_digest_sidecars: {"citation.bib":{"sha256":"115ecf7055f7ce8f6ac5adb5d41814cb0c194db09b7c89186e1d4ccce684c688","url":"/audio-research-portal/client/papers/2026-12-02/2612-01513/citation.bib"},"citation.json":{"sha256":"97fab850e4397113becd0b78a26b0a21be36e2cd61b1779d2ba7798200d519c4","url":"/audio-research-portal/client/papers/2026-12-02/2612-01513/citation.json"},"citation.ris":{"sha256":"89cae8b0782f58c7b3eaa69853ffaa1d2446f993c7269eff36ba9f443b9136fd","url":"/audio-research-portal/client/papers/2026-12-02/2612-01513/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bf05d98e92e3f6c5aa4144bf97d95dbbcc840b88c86ec75b55c8ff78a49b0db8","url":"/audio-research-portal/client/papers/2026-12-02/2612-01513/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7f10c6b179a470120268b1e101ff75da093772d5b9b69aec46ac48233f80f1a1"
paper_digest_api_reader_plan_sha256: "4f3755fcb7dfc258af4895738003cdd6fa31bdebf0709a4fae7df3ab6c7285ee"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "985682d637376ae400e7f5be2a79e6598b139176cc4c69595fa7c65e2f0b2902"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7534b006ca5f3c24e19202067fb0c95209b2d3e4441ab59faf705aa15037e9f6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "82ea1dad810651c32d97ca8ea9e2187079f3eae3f3a4ec12a2453357698b1ed8"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7981c7735d153fcd55f57482c72234de264e574d609e063d07670726d8b028c4"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 流式小提琴转录如何支撑乐谱跟踪：STRAdi 因果模型与转录后跟踪流程解读

> 英文题目：*[STRAdi: Real-Time Violin Transcription for Score Following](https://arxiv.org/abs/2612.01513v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment)
- **研究方法**：[RNN](/audio-research-portal/papers/?concept=method.rnn)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 6.6/10 | 技术严谨 6.7/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 7.5/10


## 👥 作者与机构

- Sein Lee：Graduate School of Culture Technology, KAIST, South Korea
- Jiyun Park：Graduate School of Culture Technology, KAIST, South Korea
- Juhan Nam：Graduate School of Culture Technology, KAIST, South Korea

## 📌 核心摘要

**问题与瓶颈：** 输入为 16 kHz 单声道小提琴音频，输出为音符级转录结果与以拍为单位的乐谱位置。现有钢琴路线依赖清晰打击性起音与 chroma 或频谱特征匹配，在小提琴上失效：起音弱且融入梅尔谱使起音检测困难，演奏法改变频谱包络并引发八度错误，揉弦与滑音造成连续音高变化并模糊起止边界，可用标注语料仅数十小时，合奏独奏声部长期休止使静音帧无音高锚点而误触发音频跟踪器。已有 MUSC 与 VioPTT 模型仅支持离线处理，尚无实时小提琴转录器可用于构建转录后跟踪管线。

**核心思路与方法架构：** 与 Kong 等人 CRNN 离线基线相比，实质增量是三处因果化改造加一个 F0 辅助头并保留整体 CRNN 容量，再以后端符号跟踪重构对齐方式。以 1 秒音频为例，信号经跳长 160 个采样点、窗长 2048 个采样点、229 个梅尔频带的对数梅尔谱变为约 100 帧谱图，送入四个独立 CRNN 分支分别预测起音、止音、帧激活与 F0 显著度。每个分支含四层卷积块 48、64、96、128 通道并仅在频率维池化，接全连接层加层归一化与两层 512 隐单元单向 GRU，输出起音、止音、帧为 \(T \times 58\) 而 F0 为 \(T \times 580\) 且覆盖 58 个音高类与 10 音分分辨率的 580 个 F0 区间，帧分支再由独立 GRU 融合脱离梯度的起音与止音预测加以精炼。因果左对齐短时傅里叶变换、时域非对称填充的因果卷积与单向 GRU 保证仅用过去与当前信息，卷积块内以组归一化替代批量归一化，有状态流式封装跨分块保留一窗音频缓冲与全部 GRU 隐状态，推理阈值均为 0.5 并按音高独立提取可重叠音符。转录前端输出的离散音符事件送入 Matchmaker 框架中的 OLTWArzt 与 OPHMM 符号跟踪器，将对齐从音频特征匹配解耦为符号匹配。

**关键实验与核心代价：** 转录在 URMP 的 34 个音轨、Bach10 的 10 首曲目与 KRAISLER 的 20 首乐曲各 3 种混音共 60 个录音上以 mir_eval 音符级精确率、召回率、F1 与去止音 F1no 评测，正确要求音高在 50 音分内、起音在 50 ms 内、止音在音符时长 20% 或 50 ms 取较大者内，F1no 不计止音。MUSC 加 MOSA 训练的在线模型总体 F1 为 67.3%，低于自有离线版本的 68.5%，与 VioPTT 的 67.1% 基本持平并高于 MUSC 的 57.5%，总体 F1no 为 83.2%，低于离线版本的 84.3% 但高于 VioPTT 的 81.7%。分集上该在线模型在 Bach10 的 F1 为 77.4%，高于 MUSC 的 64.8% 与 VioPTT 的 69.9%，在 URMP 的 F1no 为 94.6% 且为该列最高，在最难的 KRAISLER 的 F1 为 56.8%，低于离线版本的 59.0%。乐谱跟随使用 OLTWArzt 时 STRAdi 输入将 URMP 跟踪率从音频输入的 23.5% 提高至 85.3%，将 KRAISLER 跟踪率从 43.3% 提高至 95.0%，并降低平均误差与提高对齐率。模型本征延迟为因果窗带来的 128 ms。关键消融显示放宽为居中短时傅里叶变换使总体 F1 从 67.3% 变为 62.4%，去除 F0 头使总体 F1 从 67.3% 变为 66.7% 且 Bach10 从 77.4% 变为 74.3%，单用 MOSA 训练总体 F1 为 55.4% 而双数据组合为 67.3% 说明数据组合必要。

**适用边界与深读导览：** 结论成立前提是独奏小提琴隔离音轨或专用麦克风场景与 10 秒窗中位误差超过 2.0 拍即判丢失的鲁棒性定义，未覆盖现场合奏串音、多声部复音、长时漂移与真实交互延迟体验，颤音等装饰音被转录为比乐谱更细的离散事件时会误导符号跟踪。深读可对照第 3.1 节因果化与流式封装实现、第 4.3 节跟踪率与分窗误差定义、第 5.1 节转录表与第 5.2 节静音与装饰音实例分析查阅公式含义与消融细节。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/seingreen/STRAdi> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pymatchmaker/matchmaker> — 链接可访问（HTTP 200）

- 论文所列链接：<https://www.polyphone.io/en/soundfonts/bowed-strings/270-all-around-violin> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 小提琴弱起音、连续音高与数据稀缺为何同时困住转录与跟踪

钢琴的自动转录与乐谱跟踪近年进展迅速，已出现面向移动设备的实时转录方案，但小提琴等独奏弦乐器仍缺乏对应的实时能力。实时系统需要先感知拉了什么，再把演奏位置对到乐谱上，这两步在小提琴上都更难。本文要解决的正是弱起音与连续音高下的因果转录缺失，以及含休止声部中的跟踪漂移问题。

下图把同一乐句的 3 种表示上下对齐，顶部为谱面，中间为梅尔频谱，底部为真值音符，最左侧起音在频谱上几乎没有竖直突变。沿红色虚线对比谱面与频谱，可以先体会弱起音融入伴奏纹理后，起音检测为何比钢琴难得多。右侧同音反复在频谱上更是连成一片，为后文理解转录前端的必要性做铺垫。

[![原论文 Figure 1：Violin example: score (top), mel-spectrogram (middle), and ground-truth note annotations (bottom).](https://arxiv.org/html/2612.01513v1/figure1.png)](https://arxiv.org/html/2612.01513v1/figure1.png)

*论文图 1：小提琴乐句三层对齐：谱面、上行与长音的梅尔频谱及真值音符（原论文 Figure 1）。*

像素显示顶部为六八拍上行音阶后接高音区同音反复，最高到 G6，中间频谱底色浅黄绿，深绿能量带随音高上行呈斜线爬升，左侧还可见下滑的滑音线。红色虚线标记的音符边界处很少出现全频带突变，右侧长音 G6 的两条主能量带几乎水平延续。底部真值从 C5 阶梯爬升到 G6 后变为长横条，说明谱面离散而声学连续，这正是起音与偏移含糊的直观证据。

数据稀缺加剧了声学难度，可用的标注小提琴语料远小于钢琴，既有 MUSC 与 VioPTT 均为离线模型，无法用于直播伴奏。跟踪侧同样受损，基于色度或频谱特征的跟踪器在揉弦与滑音下特征模糊，合奏中独奏声部的大段休止更让音频跟踪失去音高锚点，残余或无音高能量还可能触发错误推进。

钢琴上已验证的转录后跟踪思路把对齐从音频匹配改写为符号匹配，更适合小提琴，但一直缺少因果小提琴转录器。本文提出 STRAdi 全因果转录模型，并将其音符事件送入符号跟踪器，在 URMP 与 KRAISLER 上验证了稳健性提升，尤其在小提琴静音段落中优势明显。

### 转录后跟踪流程：因果转录前端加符号跟踪器的总体设计

总体流程分为两段，先由 STRAdi 把音频流变为离散音符事件，再由符号跟踪器把事件序列对到乐谱位置。这种转录后跟踪流程把声学多变性隔离开，对齐只看符号层面的先后与音高。为衡量增益，原文对比 3 种输入，理想符号输入直接送真值，音频条件送帧级特征，转录条件送模型输出，并用两类跟踪器交叉验证。

下图为 STRAdi 结构示意，左下为波形经单向变换得到对数梅尔频谱，红色竖线标出当前帧，过去为彩色未来为灰色。4 个虚线分支为因果卷积循环网络，右侧 4 个绿色块为起音、帧、偏移与基频输出头，右下放大显示每个分支内部的卷积块与单向循环结构。

[![原论文 Figure 2：STRAdi architecture. Purple: components modified for causality; green: output heads.](https://arxiv.org/html/2612.01513v1/figure2.png)](https://arxiv.org/html/2612.01513v1/figure2.png)

*论文图 2：因果转录四分支结构：单向变换、卷积循环编码与四个输出头的汇合（原论文 Figure 2）。*

像素中紫色块为因果改造部位，包括单向 STFT（短时傅里叶变换的英文缩写）与卷积块与单向 GRU（门控循环单元的英文缩写），白色块为全连接加激活，绿色块为输出头。起音分支的预测还与帧分支的预测一起送入中间精炼门控循环单元，偏移分支同样汇入该单元，基频分支则独立输出。这种汇合让帧级判断同时看到起音与偏移证据，有助于在揉弦中稳定音符边界。

跟踪器侧选择互补的两族代表，在线动态时间规整的 OLTWArzt 在音频时用色度特征，在符号时扩展接受 MIDI（乐器数字接口的英文缩写，本文指符号音符表示）输入，隐马尔可夫的 OPHMM 在音频时用 CQT（常数 Q 变换的英文缩写）与谱通量特征，在符号时用 MIDI 变体。两者均在 Matchmaker 框架下用默认参数运行，参考乐谱由小提琴音色库渲染为音频以供音频条件使用。

### 全因果小提琴转录器如何做到只看过去：一秒音频的张量流与训练边界

因果化共有三处，左对齐 STFT 使每帧只依赖过去与当前采样，全部卷积改为时间非对称填充的因果卷积，双向 GRU 换为等容量单向结构，隐单元 512 个。卷积块中与批量相关的归一化换为分组归一化，并用有状态封装跨块保留一窗音频缓冲与全部隐状态。输出覆盖小提琴音域 58 个音高类与 10 音分分辨率的 580 个基频档。

以 1 秒 16 kHz（千赫兹，采样率单位）音频为例，共 16,000 个采样，按跳长 160 个采样得到 100 帧，窗长 2,048 个采样，229 个梅尔滤波器组输出 100 × 229 的对数梅尔谱。4 个分支各处理同一频谱，起音、偏移与帧各输出 100 × 58，基频显著性输出 100 × 580，帧分支再经精炼门控循环单元融合已分离的起音与偏移预测后输出最终帧激活。

每个分支内部为四卷积块，通道数 48、64、96、128，仅在频率维池化，随后全连接加层归一化，两层单向循环，全连接加 S 形激活。与钢琴模型不同，速度分支被基频显著性分支取代，因为小提琴数据缺乏有意义的力度标注，而连续音高变化更需要基频约束。帧精炼的设计让起音证据直接锐化帧判断，原文在训练时将起音与偏移预测分离以阻断梯度回流。

训练用 AdamW 优化器，学习率 0.0001 余弦退火到 0.0000001，每步采样 2 段 10 秒随机起点并独立变调至多 5 个半音，目标由音符标注与 CREPE 估计的基频得到，起音、偏移与帧的二元交叉熵权重为 10、5 与 3 再加基频项。推理阈值均为 0.5，从起音开始到帧活性低于阈值或检测到偏移结束，允许多音同时存在。流式时在每块前拼接一窗 2,048 个采样即 128 ms（毫秒，时间单位）缓冲，保证跨块帧连续，模型内在延迟为 128 ms 不含分块。

### 严格因果只损失约一个百分点：转录主结果与数据组合效应

转录评测用 3 套测试集，难度从易到难为 URMP、Bach10 与 KRAISLER，URMP 风格最接近训练，Bach10 为采样渲染起音偏锐仅 10 轨，KRAISLER 含重揉弦快句滑音与多混音最难。指标为音符级精确率、召回率、F1（综合精确率与召回率的分数）与不计偏移的 F1，正确要求音高差 50 音分内、起音差 50 ms 内、偏移差在 20% 音长或 50 ms 取大者内，总列为 104 个文件的加权平均。下表精简为各集 F1 与总 F1，保留全部训练组合与离线对比。

| Model | Mode | Train Set | URMP F1 | URMP F1no | Bach10 F1 | KRAISLER F1 | Overall F1 | Overall F1no |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MUSC† [12] | Offline | MUSC | 84.6 | 93.0 | 64.8 | 40.9 | 57.5 | 72.7 |
| VioPTT† [13] | Offline | MOSA | 84.5 | 93.1 | 69.9 | 56.7 | 67.1 | 81.7 |
| STRAdi (Ours) | Offline | MUSC+MOSA | 82.4 | 94.4 | 78.5 | 59.0 | 68.5 | 84.3 |
| STRAdi (Ours) | Online | MUSC | 81.3 | 93.3 | 72.1 | 54.0 | 64.7 | 81.1 |
| STRAdi (Ours) | Online | MOSA | 79.7 | 91.9 | 74.9 | 38.4 | 55.4 | 73.8 |
| STRAdi (Ours) | Online | MUSC+MOSA | 82.8 | 94.6 | 77.4 | 56.8 | 67.3 | 83.2 |

在线 3 组中表现最好的一组在 MUSC + MOSA 上总 F1 为 67.3%，不计偏移为 83.2%，与同表离线 STRAdi 的 68.5% 与 84.3% 相比分别低 1.2 与 1.1 个百分点，因此该 67.3% 并非全表最高。这一在线结果与离线 VioPTT 的 67.1% 接近，并高于 MUSC 的 57.5%，在 Bach10 上以 77.4% 高于 64.8% 与 69.9%，在 URMP 不计偏移上以 94.6% 为同列全部可比行中最高。差距集中在 KRAISLER，在线 56.8% 对离线 59.0%，说明严格因果主要影响表现力最强的快速装饰与滑音段落。

数据组合效应明确，仅 MUSC 训练总 F1 为 64.7%，仅 MOSA 为 55.4%，合并后到 67.3%。两语料覆盖的音色与录音条件互补，MOSA 独用时在 KRAISLER 上仅 38.4%，说明多乐器演出中的小提琴轨与独奏练习曲分布差异大，必须合并才能达到完整性能。

代价是偏移建模仍弱，计入偏移的总 F1 比不计偏移低约 16 个百分点，且 KRAISLER 在线仍未超过离线。Bach10 仅 10 轨且为渲染音色，结论外推到真实音乐厅需谨慎。原文未报告方差与置信区间，也未评测现场演出中的延迟抖动，复现时应固定 50 ms 起音容差与 20% 偏移规则再比较。

### 哪一处因果化最贵：居中变换与基频头的消融

消融在 MUSC + MOSA 训练的因果模型上每次只放宽一处非因果操作，其余保持因果，另设去掉基频头的一行，指标为各集与总 F1。这种一次一处的方法能分离短时傅里叶变换、卷积与循环各自的未来信息增益，避免多改动混杂。下表为原文完整设计消融，直接对比因果基线、离线模型与各放宽变体。

| Model | F1 URMP | F1 Bach10 | F1 KRAISLER | F1 Overall |
| --- | --- | --- | --- | --- |
| Offline | 82.4 | 78.5 | 59.0 | 68.5 |
| Online (baseline) | 82.8 | 77.4 | 56.8 | 67.3 |
| w/ center STFT | 78.9 | 69.2 | 51.9 | 62.4 |
| w/ symmetric conv | 81.4 | 77.5 | 58.3 | 67.7 |
| w/ BiGRU | 84.1 | 75.7 | 57.6 | 68.0 |
| w/o F0 head | 83.3 | 74.3 | 56.0 | 66.7 |

居中短时傅里叶变换最贵，总 F1 从 67.3% 跌到 62.4%，损失 4.9 个百分点且三集全降。对称卷积微升到 67.7%，双向门控循环单元到 68.0%，距完整离线 68.5% 在 0.5 个百分点内。去掉基频头后总 F1 到 66.7%，下降 0.6 个百分点，其中 Bach10 降 3.1 个百分点，KRAISLER 降 0.8 个百分点，URMP 反升 0.5 个百分点，说明辅助任务在难集上锐化音符预测。

固定窗长下居中是用过去换未来而非增加信息，结果说明过去上下文在小提琴上更有用。长程未来增益主要来自循环而非局部卷积，这与离线优势集中在重揉弦与快速换弓段落一致。基频头在简单集上几乎无用，在难集上才显现，符合音高感知特征辅助边界判断的直觉。

未做的消融包括同时放宽多处、去掉分组归一化或精炼门控循环单元、扫描提取阈值与变调范围。缺少这些，无法判断因果卷积与循环的交互，也无法知道 0.5 阈值是否为最优，工程选型时应补做阈值曲线以及不同分块时长下的稳定性测试。

### 静音段落不再漂移：符号输入对跟踪成功率与精度的提升

跟踪评测用 URMP 34 轨与 KRAISLER 60 个录音即 20 首各 3 种混音，理想符号输入按首评估，其余按录音评估。稳健性用跟踪率（TR，成功跟踪演奏占比）表示，精度只在成功曲目上统计。从首个小提琴音符起按 10 秒非重叠窗取每窗中值绝对拍误差，无标注窗跳过，两窗中值超 2.0 拍判为丢失，成功曲目再报平均绝对误差（MeanAE）、标准差（SD）与 0.5、1.0、2.0 拍内对齐率。

下图按小提琴静音占比把 94 段演奏分为 3 组，样本量为 36、27 与 31，灰柱为音频输入配在线动态时间规整，橙柱为转录输入配同一跟踪器，纵轴为跟踪成功率。先看灰柱随静音增加的下跌幅度，再看橙柱在每组的保持情况，这直接对应休止处理的核心结论。

![原论文 Figure 3：Effect of violin silence on OLTWArzt tracking success with Audio or STRAdi input (URMP + KRAISLER…](/audio-research-portal/images/papers/2612.01513/figure-3-2d59487d3971de1c.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 3）

*论文图 3：静音占比三组下音频与转录输入的跟踪成功率对比，共 94 段演奏（原论文 Figure 3）。*

像素显示 3 组橙柱分别为 92%、100% 与 84%，灰柱为 58%、48% 与 0%，静音超 20% 时音频输入全部丢失而转录输入仍保持 84%。这说明无事件时跟踪器可通过自转移保持位置，残余能量却会误推音频跟踪器。下表列出两类跟踪器在两种数据集上的完整稳健性与精度，精度指标汇集成功曲目的全部标注音符起音。

| Dataset | Input + Method | Robustness Tracking Rate (%) ↑ (n/N) | Precision Error (beat) ↓ MeanAE | Precision Error (beat) ↓ SD | Precision Align Rate (%) ↑ ≤0.5b | Precision Align Rate (%) ↑ ≤1.0b | Precision Align Rate (%) ↑ ≤2.0b |
| --- | --- | --- | --- | --- | --- | --- | --- |
| URMP | GT-MIDI + OLTWArzt | 85.3 (29/34) | 0.461 | 1.091 | 79.5 | 89.7 | 96.4 |
|  | GT-MIDI + OPHMM | 94.1 (32/34) | 0.298 | 0.825 | 86.1 | 94.8 | 98.3 |
|  | Audio + OLTWArzt | 23.5 (8/34) | 0.595 | 0.966 | 73.2 | 82.0 | 93.0 |
|  | Audio + OPHMM | 67.6 (23/34) | 0.746 | 2.109 | 72.1 | 84.7 | 91.9 |
|  | STRAdi + OLTWArzt (Ours) | 85.3 (29/34) | 0.331 | 1.092 | 85.8 | 91.5 | 96.5 |
|  | STRAdi + OPHMM (Ours) | 73.5 (25/34) | 1.880 | 12.852 | 83.1 | 88.9 | 93.2 |
| KRAISLER | GT-MIDI + OLTWArzt | 100.0 (20/20) | 0.374 | 0.861 | 84.7 | 91.6 | 97.3 |
|  | GT-MIDI + OPHMM | 95.0 (19/20) | 0.593 | 3.631 | 82.6 | 89.9 | 96.6 |
|  | Audio + OLTWArzt | 43.3 (26/60) | 0.949 | 1.820 | 62.4 | 77.3 | 88.2 |
|  | Audio + OPHMM | 60.0 (36/60) | 1.001 | 2.088 | 66.2 | 79.0 | 90.4 |
|  | STRAdi + OLTWArzt (Ours) | 95.0 (57/60) | 0.612 | 0.958 | 75.7 | 87.1 | 95.6 |
|  | STRAdi + OPHMM (Ours) | 83.3 (50/60) | 2.512 | 14.370 | 71.1 | 82.8 | 91.7 |

配在线动态时间规整时，转录输入把 URMP 跟踪率从 23.5% 提到 85.3%，KRAISLER 从 43.3% 提到 95.0%，平均误差降低且各对齐率提升，在 URMP 上还持平理想输入的 85.3% 且平均误差更低为 0.331 拍对 0.461 拍。配隐马尔可夫时跟踪率同样提升，但平均误差约 2 拍且标准差超 12 拍，说明部分曲目虽满足窗口判据仍含严重位置错误。音频条件下隐马尔可夫跟踪率高于动态时间规整，与 URMP 长休止更多一致。

### 9.4 秒休止案例与实时开销：具体路径对比及装饰音代价

下图展示 URMP 中一首赋格 9.4 秒休止前后的跟踪路径，顶部为梅尔频谱，上两格为音频输入配两种跟踪器，下两格为转录输入配两种跟踪器。横轴为演奏时间，纵轴为乐谱拍，红叉为真值，绿点为跟踪路径，浅橙竖带为休止区。先对比上两格在竖带内的漂移与跳变，再看下两格在竖带内的空白保持。

![原论文 Figure 4：Score-following across a 9.4 s rest in The Art of Fugue (Bach, BWV 1080, violin 1; URMP dataset).](/audio-research-portal/images/papers/2612.01513/figure-4-2d59487d3971de1c.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 4）

*论文图 4：9.4 秒休止前后两种输入与两种跟踪器的乐谱拍跟踪路径对比（原论文 Figure 4）。*

像素显示音频加动态时间规整在休止内缓慢上漂，平均误差 0.15 拍，音频加隐马尔可夫在休止内乱跳到高拍再跌回，平均误差 2.88 拍。转录输入的两格在休止内几乎无绿点，位置线保持水平，重入后与红叉重合，平均误差均为 0.00 拍。这证实转录前端以无事件让跟踪器保持，比用残余声学能量硬匹配更稳。

除休止外，持续揉弦与同音反复的乐句也受益于符号抽象，音频基频在窄带振荡易锁到乐谱后部相似片段，而音符表示更干净，示例平均误差 0.5 拍。反例是记谱简写的颤音，实际快速交替被转录为大量离散音符，误导符号跟踪器到 6.47 拍而不如音频的 1.12 拍。下表为 200 ms 分块下文件级平均实时系数，区分前端与完整流程。

| Hardware | STRAdi | +OLTWArzt | +OPHMM |
| --- | --- | --- | --- |
| GPU (RTX 2080 Ti) | 0.0323 | 0.0334 | 0.0336 |
| CPU (Apple M5) | 0.3009 | 0.3090 | 0.3098 |

GPU（原文测试用的并行加速硬件，型号为 RTX 2080 Ti）上转录器为 0.0323，加两种跟踪器仅到 0.0334 与 0.0336，CPU（原文测试用的通用计算硬件，型号为 Apple M5）上为 0.3009 到 0.3090 与 0.3098，均远小于 1，支持交互实时运行。开销主要在转录前端，跟踪器附加小。RTF（处理耗时与音频时长之比）在 200 ms 分块下测量，模型内在延迟 128 ms 不含分块，部署需把分块等待与该延迟相加规划。

### 假设边界、复现核对与工程选型建议

结论成立的前提是独奏小提琴隔离轨与完整乐谱，参考音频由音色库渲染，休止判据与对齐容差按拍计算。未验证现场麦克风串音、多人重叠、跳段反复与装饰音密集乐谱，也未测试不同混响与移动设备上的稳定性，音乐厅实测前应补做含噪与弱信号条件。

复现需固定 16 kHz 采样、跳长与窗长、阈值与容差三件套，并用同一 Matchmaker 默认参数。论文正文给出 3 个链接，第三方检查显示当前可达，但归属未确认为作者资源，代码、权重、数据与可直接运行说明是否齐全需以仓库实际内容为准，原文未披露训练硬件耗时与许可细节。

工程上长休止与弱起音场景优先选用转录后跟踪流程配在线动态时间规整，其对转录误差更稳。装饰音多时应把 MusicXML 中的颤音与装饰标记纳入跟踪，或采用更灵活的乐谱表示，避免越细越好的转录。延迟按 200 ms 分块加 128 ms 内在延迟规划，CPU 已能实时，GPU 更有余量。

原文未提供试听页，判断以音符 F1 与跟踪率、对齐率为准，不以听感断言。选用时先在目标厅堂录音上测 KRAISLER 式难例，再定分块与阈值，比只看总平均更能暴露风险。若目标曲目含大量颤音，应先做小规模试跟踪并检查离群标准差。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 单声道音频，短时傅里叶变换窗长 2,048 个采样，跳长 160 个采样，对数梅尔频谱 229 个滤波器组，每秒约 100 帧，模型内在延迟 128 ms 不含分块，评测分块 200 ms，输出为 58 个音高类与 580 个基频档
- **训练与评测数据**：训练用 MUSC 独奏练习曲 834 个音频文件 29.2 小时与 MOSA 多乐器演出中小提琴轨 465 个音频文件 19.1 小时，评测用 URMP 34 个小提琴轨与 Bach10 10 首合唱小提琴轨与 KRAISLER 20 首二重奏各 3 种混音共 60 个音频文件，基频目标由 CREPE 估计得到
- **算力与训练耗时**：原文未披露训练所用硬件型号数量与训练步数耗时，推理耗时在 GPU 与 CPU 上分别测量，型号为 RTX 2080 Ti 与 Apple M5，以文件级平均实时系数报告
- **核心超参数与配置**：优化器为 AdamW，一阶矩系数 0.9，二阶矩系数 0.999，权重衰减 0.0001，初始学习率 0.0001，余弦退火最小 0.0000001，至多 100 轮，每步采样 2 段 10 秒随机起点，独立变调至多 5 个半音，起音偏移帧权重为 10 与 5 与 3，提取阈值均为 0.5
- **推理速度与部署开销**：200 ms 分块下 GPU 上转录器实时系数 0.0323，完整流程约 0.0334，CPU 上约 0.3009 到 0.3098，均远小于 1，模型内在延迟 128 ms 不含分块，跟踪器附加开销很小
- **开源产物与协议状态**：论文正文给出三个链接，第三方检查显示当前可达，但归属未确认为作者资源，代码权重数据与可直接运行说明是否齐全需以仓库实际内容为准，原文未披露许可与一键运行状态
- **附录与补充材料要点**：原文未设附录，未披露证明补充消融与许可限制，失效案例在正文以颤音装饰音与严重离群误差形式给出，未报告方差与置信区间

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.01513v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在线模型总体F1达67.3%仅落后自有离线1.2个百分点，并在Bach10上超越MUSC与VioPTT已有基线。

- 核心优势：OLTWArzt下符号输入将URMP跟踪率从23.5%提至85.3%、KRAISLER从43.3%提至95.0%并降低平均误差。

- 核心优势：三处因果化加组归一化与有状态流式封装保证仅用过去信息，并形成128ms模型本征延迟。

- 主要短板：颤音装饰音被转录为更细离散事件致符号跟踪误差达6.47拍，且OPHMM符号输入均误约2拍标准差超12拍。

- 主要短板：测试仅104个文件且Bach10为10轨采样合成，KRAISLER基线为本文统一评测而非原论文报告跨集可比受限。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
