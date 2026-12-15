---
title: "Beyond Piano: Cross-Instrument MIDI Velocity Estimation via Differentiable SoundFont Proxies"
date: 2026-12-14
draft: false
description: "从钢琴预训练估计器出发，以冻结 SoundFont 代理的逐音符响度参数监督适配吉他力度，诊断恢复约三分之二误差而波形监督退化，代价是力度定义为渲染器条件且依赖人工选琴。"
tags: ["领域适应", "信号处理", "Transformer", "MIDI力度估计"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "超越钢琴的跨乐器 MIDI 力度估计"
paper_digest_original_title: "Beyond Piano: Cross-Instrument MIDI Velocity Estimation via Differentiable SoundFont Proxies"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-433"
paper_digest_workbench_source_sha256: "2511bbd63e815368befae45983c08c94a3c78cfa82c99a24c47e4d3dac272947"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_433.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1GcyYURUfIQgbhmB0X2Suq20Yrh_C6hhd&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "MIDI力度估计"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "从钢琴预训练估计器出发，以冻结 SoundFont 代理的逐音符响度参数监督适配吉他力度，诊断恢复约三分之二误差而波形监督退化，代价是力度定义为渲染器条件且依赖人工选琴。"
paper_digest_reader_sections: [{"heading":"缺力度标签时跨乐器力度估计的难点","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"共用前端与两条适配分支的总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"响度参数定义与编码器代理结构","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界、正则项与优化配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"恢复诊断与跨乐器适配的得失","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界、代价与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Western Australia, Perth, Australia"],"name":"Zhanhong He"},{"affiliations":["University of New South Wales, Sydney, Australia"],"name":"Hanyu Meng"},{"affiliations":["University of Western Australia, Perth, Australia"],"name":"David Huang"},{"affiliations":["University of Western Australia, Perth, Australia"],"name":"Roberto Togneri"}]
paper_digest_abstract_sha256: "49c0195ee62b62d0cc382b2ea3c0b0b149f5eb588d7b305562914987027d0d25"
paper_digest_sidecars: {"citation.bib":{"sha256":"6d94478f790637da99bb928b0e82627a4fd2a5012d7266883ef1daf0644254e7","url":"/audio-research-portal/client/papers/2026-12-14/conference-cdd6fc69affd2012fe621969/citation.bib"},"citation.json":{"sha256":"dfb67145ad6a01e9826d51ea733f82b605cb09970fd2f66165a15a7d0e425c37","url":"/audio-research-portal/client/papers/2026-12-14/conference-cdd6fc69affd2012fe621969/citation.json"},"citation.ris":{"sha256":"7a2da438ae3702637718cda2f7ba7e1d7a6e11354339db984c2e81a2f8b20516","url":"/audio-research-portal/client/papers/2026-12-14/conference-cdd6fc69affd2012fe621969/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"58d59aab59ac175a70bfec08cb59432d721e211be2cb306b36fe635ad150f9b3","url":"/audio-research-portal/client/papers/2026-12-14/conference-cdd6fc69affd2012fe621969/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-433"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_433.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1GcyYURUfIQgbhmB0X2Suq20Yrh_C6hhd&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "10674a6031b0c1f6b799d06779fd1c251bc3ed267469864d32fca924510a62bf"
paper_digest_api_reader_plan_sha256: "6fb7b923dc324710119379f191083601a8d7f3b6fbb0f08ce9022343a87a7043"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "41ca5daed67a8b8cf32f1eebb03d6a31106f6fa952875d4991e7c610c9331879"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b7734ef9cac5bc81f1439d77c209c34d3b748fd3981d1f93f095428c358ed082"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "caa465ca178fc99f3aee9a1fa374d999a8af6aaf526d1c5afbc1546adf40caff"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d37b80d86ee4c2047fcdb54b8da322fece118a07b9cd0744b539a53094bd9d5a"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.domain-adaptation","label":"领域适应"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"task","id":"task.midi-velocity-estimation","label":"MIDI力度估计"}]
paper_digest_primary_method: "领域适应"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 超越钢琴的跨乐器 MIDI 力度估计

> 英文题目：*Beyond Piano: Cross-Instrument MIDI Velocity Estimation via Differentiable SoundFont Proxies*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-433`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_433.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1GcyYURUfIQgbhmB0X2Suq20Yrh_C6hhd&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Zhanhong He：University of Western Australia, Perth, Australia
- Hanyu Meng：University of New South Wales, Sydney, Australia
- David Huang：University of Western Australia, Perth, Australia
- Roberto Togneri：University of Western Australia, Perth, Australia

## 📌 核心摘要

**问题与瓶颈：** MIDI 力度是逐音符的表情控制参数，决定渲染时的幅度与音色，但多数公开 MIDI 文件缺失与人演奏对应的力度，常被默认记为 64 而丢失表情信息。钢琴可依靠带传感器的 Yamaha Disklavier 获得 MAESTRO 这类带力度标签数据，吉他等乐器只有音频与对齐音符而无力度标签。力度效果随乐器与录制条件变化，且与踏板、连续控制器和混响等控制混叠，因此不能被响度测量直接替代，而波形级合成监督又易受音色与房间声学失配干扰。

**核心思路与方法架构：** 本文保留在钢琴上以真值监督预训练的速度估计器 VeloEst，把目标乐器适配定义为预测渲染条件力度，使其渲染动力学匹配真实录音动力学。输入为 22050 Hz 单声道音频按 100 fps 计算的对数梅尔频谱，FFT 尺寸为 2048，跳长为 221 个采样并加 Hann 窗，结合对齐的音高、起始与时值输出 [0, 1] 区间的力度，适配时只更新 VeloEst 而冻结后端。Diff-Synth 路线用冻结的乐器相关可微合成器渲染波形并计算多尺度频谱损失，Diff-SFProxy 路线用冻结的 Transformer 代理预测音高条件谐波能量 PHE 与起始窗谱通量 OSF，再与真实录音提取值计算损失，使梯度集中于强度与起振线索，其中代理为 6 层编码器，维度为 256，约 4.9 M 参数，默认处理 5 s 片段与最多 64 个音符，并以防坍缩与饱和正则约束力度分布。

**关键实验与核心代价：** 在 GAPS 测试集上以原文指标 rBSSL 比较，提议的 Diff-SFProxy 为 0.794，高于平直力度 64 的 0.737。在 FL 数据集上以同一原文指标 rBSSL 比较，Diff-SFProxy 为 0.777，高于 5 s Diff-Synth 的 0.646，也高于平直力度的 0.714，表明参数级监督在两个吉他集上均最优而波形监督出现退化。在 MAESTRO 测试集上以原文指标 MAEVelo 比较，钢琴预训练 VeloEst 为 3.9，低于 Diff-SFProxy 适配后的 10.5，作者明确将其定位为非力度监督是否指向正确方向的检查，而非超越监督。受控反演诊断中，吉他 5 s 代理域内初始误差为 34.6 个 MIDI 单位，恢复后为 9.1，增益为 73.7%，说明代理梯度指向真值方向。代价是适配依赖钢琴预训练先验与人工试听挑选 SoundFont，10 s 代理增加训练成本而无进一步增益，本文未做人工主观听测，仅用 Bark 尺度响度相关性等客观指标评估。

**适用边界与深读导览：** 恢复的力度是相对于所选 SoundFont 的渲染条件力度，会吸收其他控制的影响，不是录音声学性质的规范真值，评估需对渲染器校准鲁棒并对表情差异敏感。代码仓库已给出，可对照复现代理训练与适配流程。建议深读时重点核查响度参数监督为何比波形监督更少受到音色失配干扰，以及防坍缩与饱和正则如何防止力度坍缩。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/zhanh-he/sfproxy-velocity-estimation> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 缺力度标签时跨乐器力度估计的难点

MIDI 力度是符号音乐中逐音符的控制参数，主要决定渲染时的振幅与音色变化。力度与响度测量相关，但随乐器与录制条件变化，不能直接用响度代替。可靠的力度标签对表情渲染、音乐生成、演奏分析与数据整理都很关键。现实中多数公开 MIDI 文件缺少与真实演奏对应的力度，常见做法是把谱面强弱记号映射为固定值，或在缺失时默认取 64，这类取值几乎不携带表情信息。

钢琴是例外，得益于装有传感器的雅马哈自动演奏钢琴，MAESTRO 等数据集能提供与录音对齐的逐音符力度标签。吉他与小提琴等乐器缺乏同类采集条件，公开数据集往往只提供音频与对齐音符，没有力度标签。本文把这种设定明确为标签稀缺下的跨乐器 MIDI 力度估计，以钢琴为源域，以吉他为主要目标域，起点是已在钢琴上训练好的力度估计器。

#### 适配路线、前端输入与冻结分工

主流迁移路线是在合成音频上训练再迁往真实演奏，合成时符号标签天然存在，但合成到真实的差距仍然存在，近期合成监督的力度工作同样受此限制。更直接的想法是利用真实演奏音频做适配，预测一组力度，使其渲染结果与录音的动态走向一致。若在波形或频谱域比较渲染与录音，残余音色失配会占据大量梯度，真正与力度相关的强度与起振线索反而被淹没，这是波形域适配的关键困难。

共享前端采用已在 MAESTRO 上以真实力度监督训练的 score-HPT 力度估计器，输入为 22050 赫兹单声道音频计算的对数梅尔频谱图，每秒 100 帧，FFT（快速傅里叶变换）长度为 2048 点，跳步为 221 个采样，窗函数为汉恩窗，再结合已对齐的音符事件估计力度。跨乐器适配时仅更新该估计器，可微合成器与 SoundFont 代理后端均保持冻结，梯度只沿渲染或参数失配回传到力度预测，避免后端拟合录音音色。

本文把目标重新表述为渲染器条件力度，即相对于选定 SoundFont，能最好复现原录音感知动态的那组力度。它不是录音本身的规范声学属性，踏板、连续控制器与混响等同样影响响度的因素若被固定或不可观测，其残余会部分被力度吸收。适配时仅更新力度估计器，两类后端保持冻结，波形域路线用冻结的可微合成器做监督，代理路线用音符级响度参数做监督，后者使梯度集中于强度与起振行为，同时大量现成 SoundFont 可直接接入，而波形域路线需为每种乐器单独设计合成器。

#### 重渲染评测、响度形态与稳健要求

在缺少力度标签的目标乐器上，评测无法直接比较力度绝对值，论文采用重渲染思路，把预测力度送入选定 SoundFont 重新合成，再在感知响度空间比较重合成与原录音。Bark 尺度特定响度刻画分频带帧级分布，Bark 尺度总响度刻画随时间变化的整体轮廓，两者捕捉力度主导的响度时间形态，同时降低对音色与录制条件的敏感性，这为跨乐器比较提供了可行基础。

这一定义也要求评测对渲染器选择稳健，同时对动态差异敏感，否则就会把校准差异误读为表情差异。论文因此以真实录音与重渲染响度轮廓之间的皮尔逊相关为主要度量，该度量对整体增益与偏置不敏感，能减少话筒响应与渲染器校准带来的整体响度偏移干扰，使比较聚焦于时间起伏是否一致，为无标签吉他数据的动态保真度提供了可操作的判断依据。

### 共用前端与两条适配分支的总览

#### 前端与两条后端分工

整体框架共用一个前端估计器，记为 VeloEst，采用文献中的乐谱知情 Transformer 结构与在 MAESTRO 上以真值力度监督训练好的公开检查点。前端输入为 22,050 Hz 单声道音频算得的对数梅尔频谱与对齐音符信息，输出为每音符力度。适配阶段只更新 VeloEst，两条后端保持冻结。一条是乐器专用的可微合成器，记为 Diff-Synth，提供波形域监督。另一条是本文提出的 SoundFont 代理，记为 Diff-SFProxy，提供逐音符响度参数监督。

下图把输入、估计与两条分支放在同一版式中，左侧为 10 s 输入段的对齐 MIDI 音符与演奏录音，中间为估计器与力度输出，右侧上下分别为波形分支与参数分支，红色虚线表示梯度回传方向，阅读时可先看清数据走向再看损失比较对象。

[![原论文 Figure 1：Overview of the cross-instrument velocity estimation framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/13f920232307/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/13f920232307/figure-1.png)

*论文图 1：跨乐器力度估计总览，共用前端与波形分支和响度参数分支的监督走向（原论文 Figure 1）。*

图中中间输出的 10 s 力度估计与真值 MIDI 音符共同送入右上分支，Diff-Synth 渲染为估计合成音频，再与演奏录音比较得到音频损失。同一组音符与力度同时向下送入右下分支，代理预测估计响度参数，录音经参数提取得到真值响度参数，两者比较得到参数损失。两条虚线分别把对应损失的梯度送回中间估计器，训练时间方向是更新估计器网络，而非更新后端。下部黑色虚线表示仅在钢琴阶段使用的真值力度监督，适配阶段不再使用。

#### 一秒信号的走向与冻结边界

以 1 s 演奏片段为例，22,050 Hz 采样对应 22,050 个采样点，按 100 fps 计算对数梅尔频谱得到约 100 帧，帧设置沿用 FFT 长度 2,048、跳长 221 点与汉宁窗。设该段含 \(N\) 个音符，每个音符事件携带音高、起始与时长，VeloEst 输出向量 \(\hat{v} = (\hat{v}_{1}, \ldots, \hat{v}_{N})\)，每个分量取值在 \([0, 1]\) 区间，类型为连续标量。结果去向有两路，波形分支把该向量与音符事件渲染为波形再算多尺度频谱损失，参数分支把该向量与音符事件映射为每音符两个参数再算 Huber 距离。前端内部维度在所给材料中未披露，代理内部维度则已披露。

两条分支的工程代价不同，Diff-Synth 需要为每种乐器专门设计，本文采用 DDSP-Piano 与 DDSP-Guitar-Synth。Diff-SFProxy 不重建波形，只拟合 SoundFont 渲染的响度行为，多种 SoundFont 可直接替换使用。波形目标对音色与房间声学失配更敏感，参数目标把梯度集中在强度与起振等与力度强相关的行为上，这是本文强调的实质增量。图中为流程示意，没有定量曲线与极值，不做峰位比较。

### 响度参数定义与编码器代理结构

#### 两个响度参数的提取逻辑

音高条件谐波能量，记为 PHE，借鉴基于谐波结构的音符强度估计。它在每个有效音符起始后 120 ms 窗内累积幅度谱能量，只累积保留谐波附近正负 1 个频点区间，最多保留奈奎斯特频率以下的 5 个低次谐波并取对数。窄带处理兼顾频谱泄漏与邻近音高抑制，谐波上限使参数集中在受失谐、调音与渲染失配影响较小的低次分量上，类型为每音符连续标量。

起始窗频谱通量，记为 OSF，基于起振检测中常用的正向频谱差。它在音符起始前 20 ms 至起始后 80 ms 窗内累积全频带半波整流后的频谱增量并取对数，短的前置边吸收对齐误差并提供局部参考，较长的后置边覆盖击弦或拨弦的主要瞬态而不引入过多持续段能量。该参数同样为每音符连续标量，与 PHE 堆叠为 \(Z_{n}\)，全部音符堆叠为 \(Z\)，形状为 \(R^{N \times 2}\)，其中 \(N\) 为段内有效音符数。

#### 代理网络与训练数据构成

下图展示代理的训练走向，底部为 MIDI 输入与 SoundFont 教师分支，右侧为音符分词器、编码器与预测头，左侧为目标与估计参数的掩码损失，阅读时可先看清音符到参数的映射再看掩码排除补齐槽的位置。

[![原论文 Figure 2：An encoder-only Transformer maps padded note sequences to per-note PHE/OSF targets extracted from…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/13f920232307/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/13f920232307/figure-2.png)

*论文图 2：编码器代理把补齐音符序列映射为每音符响度参数的训练结构（原论文 Figure 2）。*

底部 MIDI 序列包含音高、起始、时长与力度并补齐至 \(N = 64\)，经音符分词器相加为单个记号。分词器由可学习音高嵌入、把起始、时长与力度分别归一化至 \([0, 1]\) 后映射为相加方向的共享基，以及作用于归一化起始的两层 GELU 多层感知机位置编码组成，三者相加后经层归一化并将补齐位置零化。编码器堆叠 6 层预归一化 Transformer 层，维度 \(d = 256\)，8 个注意力头，前馈宽度 \(4d = 1024\)，丢弃率 0.1，键补齐掩码使注意力忽略补齐槽。共享逐音符头输出每音符一对预测参数，仅在有效音符上计算损失，补齐槽不参与梯度。该图为结构示意，无定量曲线极值。

代理训练数据来自三部分混合采样，50% 在音高、时长与音符间隔上均匀抽取以覆盖普通复调织体，30% 为单声部或低复调以孤立速度对单个音符的影响，20% 为密集重叠起始与大和弦的对抗情形以暴露最坏输入。和弦内各音符力度独立采样，使代理学习逐音符而非和弦级响应。为适配 2 s、5 s 与 10 s 输入，最大音符数 \(N_{max}\) 分别取 32、64 与 128，对应 5 s 默认取 64。教师音频由指定 SoundFont 经 sfizz 包在 22,050 Hz 下渲染，关闭混响并加短淡出以抑制合成器状态泄漏，渲染一次后缓存复用。优化目标为预测与目标之间的 Huber 损失，严格掩码排除补齐槽，每种设置参数量为 4.9 M。

### 冻结边界、正则项与优化配置

#### 更新对象与损失权重

适配阶段的参数冻结边界清晰，两种路径都只更新 VeloEst，Diff-Synth 与 Diff-SFProxy 后端保持冻结。这与诊断性反演的方向相反，诊断时冻结代理，直接以 Adam 优化候选力度数值本身，共 120 步，学习率为 0.03，初值全部置为 64，目标是使代理预测的参数与目标参数一致。前者改变网络权重以适应真实录音，后者不改变网络，只检验代理梯度是否指向真值力度方向，两者不可混淆。本文没有检索库与融合模块，两分支是监督空间的选择，不是检索与加权融合。

主损失之外共享两项辅助正则，作用对象均为预测力度向量 \(\hat{v}\)。防坍缩项约束经验均值 \(\bar{v}\) 靠近期望工作点 \(\mu = 0.5\)，并以铰链形式约束方差不低于最小方差阈值 \(\sigma^{2}_{min} = 0.01\)，即当 \(\mathrm{Var}(\hat{v})\) 大于或等于 0.01 时铰链部分取零不惩罚，小于时才惩罚向单一值坍缩。软饱和项以近最大阈值 \(\tau = 0.95\) 约束每个分量，当 \(\hat{v}_{n}\) 小于或等于 0.95 时取零不惩罚，大于时二次惩罚，避免预测进入音频梯度不再敏感的饱和区。总损失权重按主损失、防坍缩与软饱和固定为 1 比 0.2 比 0.4，Huber 默认 \(\beta = 1.0\)，多尺度频谱集合取 \(\Omega = \{2048, 1024, 512, 256, 128, 64\}\)，对数幅度加 \(\epsilon = 10^{-7}\) 保证数值稳定。

#### 分段与优化细节

代理训练与适配的优化配置分别给出，代理在 20,000 个 MIDI 段上训练，另加 2,000 个验证，采用 AdamW，学习率为 \(10^{-4}\)，权重衰减为 0.01，批大小为 64，随机种子为 19，训练 200 轮，验证损失多在 150 至 200 轮之间趋平，取验证损失最低的检查点。适配时 VeloEst 处理 10 s 段，冻结后端默认在 5 s 裁剪上运算，2 s 作为消融，后端损失在每个裁剪的有效音符上平均，再反传到对应的 10 s 预测，使不同裁剪长度下梯度尺度可比。适配在 MAESTRO 与 GAPS 训练集上分别运行 120,000 次迭代，采用 Adam，学习率为 \(10^{-4}\)，批大小为 8，每 10,000 次迭代衰减 0.9，种子为 19，最终检查点按 MAESTRO 或 GAPS 验证集的特定响度相关性选取。

推理与部署路径在原文中披露有限，方法为非自回归的逐音符回归，一次前向给出整段力度，不是逐帧采样生成。分块上训练时间为 10 s 输入配 5 s 后端裁剪，推理时同样需要对齐音符与音频分段，但原文未披露前瞻窗口、缓存策略、实时率、首次音频延迟与显存开销，也未给出温度等采样超参，缺值不按惯例补充。平均方式需要区分，Huber 在两个参数分量与全部有效音符上平均且权重为 1 比 1，不是宏平均与按样本合并的混用，Pearson 相关在整段响度轮廓上计算，不是逐音符误差的平均。

### 恢复诊断与跨乐器适配的得失

#### 评测协议与公平性前提

评测分两层，诊断层用合成音频检验梯度方向，适配层用真实录音检验跨乐器效果。钢琴用 MAESTRO 的 198.7 h 默认划分训练，以 MAESTRO 测试集与 SMD 的 4.7 h 检验，吉他以 GAPS 的 14 h 默认划分适配，以 GAPS 测试集与弗朗索瓦·勒杜克数据集的 4.0 h 检验跨数据集泛化。钢琴有真值力度，报告逐音符平均绝对误差，记为 MAEVelo，方向越小越好。吉他无真值力度，改用重渲染比较，将对齐音符以预测力度经选定 SoundFont 重渲染，再与原录音比较巴克尺度特定响度与总响度，分别记为特定响度与总响度，帧级临界带表示与带求和轮廓分别记为 BSSL 与 BSTL。主指标为轮廓间 Pearson 相关，分别记为特定响度相关与总响度相关，方向越大越好，因其对整体增益与偏置不敏感，能减少话筒与渲染器校准差异的影响。余弦相似度与平均绝对误差只作诊断，前者对尺度不敏感但对偏置敏感，后者对两者都敏感。评测没有人工听测与神经代理分数，缺听众数与置信区间，需要在结论中如实说明。

#### 绑定表的逐步验算与趋势

下表为速度恢复诊断的完整绑定，比较钢琴与吉他代理在 2 s、5 s 与 10 s 分段上的域内与压力测试表现，初值误差与恢复误差均以 MIDI 单位报告，增益为相对下降比例，阅读时先看同行初值与恢复值再看增益列，以判断梯度方向是否可信。

| Diff-SFProxy | Init | In-domain Rec. | In-domain Gain ↑ | Init | Stress Rec. | Gain ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Piano, 2 s | 37.2 | 12.3 | 66.9% | 38.6 | 19.5 | 49.5% |
| Piano, 5 s | 37.9 | 12.2 | 67.8% | 38.5 | 17.7 | 54.0% |
| Piano, 10 s | 38.2 | 12.5 | 67.3% | 38.5 | 17.8 | 53.7% |
| Guitar, 2 s | 33.6 | 9.3 | 72.3% | 34.2 | 11.3 | 67.0% |
| Guitar, 5 s | 34.6 | 9.1 | 73.7% | 33.8 | 10.7 | 68.3% |
| Guitar, 10 s | 34.6 | 9.5 | 72.5% | 33.8 | 10.8 | 68.0% |

表中域内六格均把初值误差降至约三分之一，例如钢琴 5 s 域内初值 37.9 经优化后为 12.2，代入增益定义 \((Init - Rec.) / Init \times 100\%\) 得 \((37.9 - 12.2) / 37.9 \times 100\% = 25.7 / 37.9 \times 100\% \approx 67.8\%\)，与表内 67.8% 一致，说明该格降低了约三分之二。变量类型上初值与恢复值均为逐音符平均绝对误差，单位为 MIDI 力度单位，分母为测试段内全部有效音符数，增益为相对比例。压力测试下 2 s 到 5 s 有改善，钢琴压力恢复值从 19.5 降至 17.7，吉他从 11.3 降至 10.7，而 5 s 到 10 s 各格差异在半个 MIDI 单位以内，吉他域内 9.1 对 9.5 与压力 10.7 对 10.8 均无进一步收益，因此后续适配默认采用 5 s 代理并保留 2 s 作消融，10 s 因增加训练代价而舍去。在展示的同组同列中，吉他 5 s 的恢复值在域内与压力下分别为 9.1 与 10.7，均为对应列最低，方向越小越好。

#### 跨乐器与消融的原文叙述

跨乐器适配的数字在正文叙述中给出，钢琴预训练检查点在钢琴上仍是最强的监督参考，两种适配因优化间接的演奏匹配目标而非真值力度，在钢琴上均低于该参考，这不是对监督基线的改进声明，而是检验监督信号是否指向正确方向的合理性检查。吉他上原文叙述指出参数代理在两套测试的两个相关指标上高于持平力度（取 64）、零样本迁移与波形适配，且两种裁剪长度下均成立。波形适配不可靠，在爵士吉他集合上 5 s 后端的特定响度相关为 0.646，低于持平力度的 0.714。裁剪长度效应差异明显，该集合上后端从 2 s 增至 5 s 时波形分支下降 0.083，参数分支仅变化 0.006，说明较长裁剪使波形目标暴露于更多残余失配，而逐音符参数监督仍聚焦力度相关线索。

消融显示去掉防坍缩与饱和损失后平均绝对误差看似可行，但特定响度相关跌至持平力度附近，输出坍缩为近常数。去掉钢琴预训练权重后四套测试全面漂移，在四个吉他指标中的三项上低于持平力度，说明预训练提供了关键先验。度量诊断进一步给出，区分表情与持平渲染时 Pearson 在特定与总响度上分离为正 0.118 与正 0.263，大于余弦的正 0.052 与正 0.047。更换渲染器时平均绝对误差漂移达 0.193 与 1.723，远大于相关的 0.034 与 0.011，因此保留 Pearson 作主指标。未验证范围包括小提琴与管乐器，压力测试之外的更密复调仍需检验。

### 适用边界、代价与复现前提

#### 适用边界与渲染器条件定义

力度并非唯一决定渲染响度的因素，踏板、连续控制器与混响等同样参与塑造，DDSP 钢琴等波形后端还显式暴露其中部分控制量。当适配只更新力度，而其余控制量被固定或不可观测时，与这些控制量相关的残余会混入力度梯度，使更新方向受到干扰。可微 SoundFont 代理把优化限制在力度 1 维，目标更易处理，代价是恢复的力度会吸收其他因素的影响，因此它应理解为相对于选定 SoundFont，能最好复现原录音感知动态的那组取值，而非录音本身的规范声学属性。

SoundFont 需要按目标音色人工试听选择，钢琴选用 Salamander 大钢琴以逼近 MAESTRO 与 SMD 背后的雅马哈大钢琴音色，吉他选用西班牙古典吉他以匹配 GAPS 的尼龙弦质感及 FL 中的尼龙弦演奏，另以早期采样、真实感较弱的 YDP 大钢琴检验度量对渲染器更换的稳健性。人工试听限制了向更大数据集的扩展，论文把通过音色匹配自动选择 SoundFont、把框架推广至小提琴与管乐器、以及恢复钢琴踏板与小提琴运弓压力等其他表情控制量列为后续方向。

#### 度量取舍与动态灵敏性

评测采用重渲染思路，把预测力度送入选定 SoundFont 重新合成，再比较重合成与原录音在感知响度空间的一致性。Bark 尺度特定响度是帧级临界频带表示，Bark 尺度总响度是其频带求和轮廓，跟踪感知响度随时间的起伏，两者捕捉力度主导的响度时间形态，同时降低对音色与录制失配的敏感性。原始均方根能量忽略频率相关的感知敏感性，音符级响度参数锁定起始并与代理训练目标重合，会使评测循环，因此不作为评测特征。

Pearson 相关系数在区分表情与持平渲染时分离更大，更换渲染器时漂移更小。真实力度与固定取 64 的重合成相比，Pearson 分离在 Bark 尺度特定响度上为 \(+0.118\)，在 Bark 尺度总响度上为 \(+0.263\)，余弦相似度仅给出 \(+0.052\) 与 \(+0.047\)，对细微动态差异不够敏感。更换 Salamander 与 YDP 时，平均绝对误差漂移在两特征上达到 0.193 与 1.723，远大于 Pearson 的 0.034 与 0.011，会把校准差异误读为表情差异。余弦相似度对整体缩放不敏感但对整体偏置敏感，平均绝对误差对两者都敏感，两者仅保留为诊断性参考。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 22,050 Hz 单声道音频，对数梅尔频谱按 100 fps 计算，FFT 长度 2,048，跳长 221 点，汉宁窗，多尺度频谱集合为 2048、1024、512、256、128 与 64，75% 重叠，对数幅度加 1.0e-7，PHE 窗为起始后 120 ms，OSF 窗为起始前 20 ms 至起始后 80 ms，代理分段为 2 s、5 s 与 10 s，最大音符数分别取 32、64 与 128，适配时前端处理 10 s，后端默认裁剪 5 s，原文未披露码率、前瞻延迟与实时率
- **训练与评测数据**：源域为 MAESTRO V3 的 198.7 h 默认划分，目标域为 GAPS 的 14 h 默认划分，跨数据集检验用 SMD 的 4.7 h 与弗朗索瓦·勒杜克数据集的 4.0 h，SMD 与 MAESTRO 为雅马哈自动演奏钢琴，GAPS 为尼龙弦古典吉他，勒杜克集含尼龙弦、钢弦、电与原声吉他的独奏爵士吉他录音，代理训练另用 20,000 个 MIDI 段加 2,000 个验证
- **算力与训练耗时**：作者致谢提及西澳大学 Kaya 高性能计算设施与技术支持，原文未披露具体 GPU 型号数量与整批耗时，代理训练为 200 轮，验证损失多在 150 至 200 轮之间趋平，适配运行 120,000 次迭代，随机种子为 19
- **核心超参数与配置**：代理优化为 AdamW，学习率为 1.0e-4，权重衰减为 0.01，批大小为 64，诊断反演为 Adam，120 步，学习率为 0.03，初值全置为 64，适配优化为 Adam，学习率为 1.0e-4，批大小为 8，每 10,000 次迭代衰减 0.9，总损失权重按主损失、防坍缩与软饱和固定为 1 比 0.2 比 0.4，期望均值为 0.5，最小方差阈值为 0.01，大于或等于时铰链取零，小于时惩罚，饱和阈值为 0.95，小于或等于时取零，大于时二次惩罚，Huber 参数为 1.0
- **推理速度与部署开销**：原文未披露实时率、首次音频延迟、吞吐与显存开销，适配时前端处理 10 s 段，后端在 5 s 裁剪上运算，2 s 作消融，方法为一次前向给出整段力度的非自回归逐音符回归
- **开源产物与协议状态**：正文给出代码链接，本次收到的第三方记录显示该链接可达，但这只证明链接可达，不证明作者资源已公开，权重是否提供下载与系统是否可直接运行需要以仓库实际内容为准
- **附录与补充材料要点**：所给材料未见附录，声学参数窗长、谐波上限、采样比例与优化配置均在正文给出，不做附录推测

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Diff-SFProxy 在吉他 GAPS 上 rBSSL 达 0.794 超越平直力度 0.737，在 FL 上达 0.777 超越 5s Diff-Synth 的 0.646，参数级监督双集最优。

- 核心优势：吉他 5s 受控反演域内 MAE 从 34.6 降至 9.1 增益达 73.7%，压力测试恢复 10.7，验证代理梯度指向真值方向。

- 核心优势：提出 PHE 与 OSF 响度参数监督的 6 层 256 维约 4.9M Transformer 代理，聚焦强度与起振线索并配防坍缩饱和正则。

- 主要短板：MAESTRO 上 MAEVelo 为 10.5 劣于预训练的 3.9，SMD 上 11.3 劣于直接迁移的 8.0，钢琴端未超越监督基线。

- 主要短板：吉他评估依赖同一 SoundFont 重渲染的响度相关性，与代理训练目标存在循环风险，且无真值力度与人工听测佐证。

- 主要短板：SoundFont 靠人工试听挑选且去掉预训练后 MAEVelo 恶化至 20.5，适配强依赖钢琴先验与人工选型。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
