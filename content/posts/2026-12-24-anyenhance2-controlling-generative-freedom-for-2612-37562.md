---
title: "AnyEnhance2: Controlling Generative Freedom for Faithful and Universal Audio Restoration"
date: 2026-12-24
draft: false
tags: [音频修复, 强化学习, 流匹配, 语音, 音乐]
categories: [论文速递]
description: "为抑制统一音频修复的幻觉，AnyEnhance2 以分域奖励余量门控约束后训练，并用时间错位的条件交换替代空参考引导；它在 6 个听测集把总体 MOS 从 2.55 提高到 4.12，但语音词错误率仍高于含噪输入，且部署引导约为基础采样耗时的 1.58 倍。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.37562"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "控制生成自由度：统一音频修复中的忠实度、引导与训练稳定性"
paper_digest_original_title: "AnyEnhance2: Controlling Generative Freedom for Faithful and Universal Audio Restoration"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.37562v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.37562v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.37562v1.pdf"
paper_digest_version_manifest_sha256: "af91855771fce0b3023694034cb88e52eb88eb19e202ec420131af09215f4436"
paper_digest_primary_task: "音频修复"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-restoration","label":"音频修复"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"signal","id":"signal.music","label":"音乐"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "为抑制统一音频修复的幻觉，AnyEnhance2 以分域奖励余量门控约束后训练，并用时间错位的条件交换替代空参考引导；它在 6 个听测集把总体 MOS 从 2.55 提高到 4.12，但语音词错误率仍高于含噪输入，且部署引导约为基础采样耗时的 1.58 倍。"
paper_digest_reader_sections: [{"heading":"生成式修复为何会在自然度与内容忠实度之间失稳","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单套流匹配主干如何融合三路条件并恢复四类音频","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"条件交换引导如何利用时间错位的自身条件","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"奖励余量锚定如何抑制分域饱和后的保真度漂移","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"统一模型的自动指标收益、听众评分与语音内容代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融显示门控只减缓漂移，引导收益依赖条件流与设置","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仍未解决的内容保真、持续训练与可复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Junan Zhang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Chong Jing"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Jing Yang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yingda Shen"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yuancheng Wang"},{"affiliations":["Institute of Media Technology and Experience Design, Huawei"],"name":"Fan Fan"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen","Amphion Technology Co., Ltd."],"name":"Zhizheng Wu"}]
paper_digest_abstract_sha256: "a1d290e4b51168c7d23d7937a277ee3ed703b89cee2d0bc96466a034f4ee338d"
paper_digest_sidecars: {"citation.bib":{"sha256":"330430d6b67479ab73adaf497b427846ad0592624091e7edee476cd598a962a1","url":"/audio-research-portal/client/papers/2026-12-24/2612-37562/citation.bib"},"citation.json":{"sha256":"23b708bb85d9df375c82026e8e2cb1ae030992688c2156861f0c6a054774e77e","url":"/audio-research-portal/client/papers/2026-12-24/2612-37562/citation.json"},"citation.ris":{"sha256":"00dcc13292bd217dcf5c03601add238f4b84b1e3c16f2fa699d93f9210d35835","url":"/audio-research-portal/client/papers/2026-12-24/2612-37562/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"137cbbe2b3b2dae6d4cbd37840588d4dc59c5b968ecee585fefddfc74eb55bf1","url":"/audio-research-portal/client/papers/2026-12-24/2612-37562/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "b4ce52fb3ef83063ca641be7ae879f35e2dd2f693abb3e859e359ff36447a59c"
paper_digest_api_reader_plan_sha256: "f11f711d71fe8984b95f0518e2f5841522c86165ef780862106687a60d296424"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0f13b02af8dc4991ba0eca1106be7b06dec3aa460bb79ac0b359262f325d056d"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9a6bc4caa95fb2aa98ff798bc3ddd391682200d4f7ccb10fd63e3633d307db67"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "01a7413c24a10d10301707c1bfa61ae1302398cb42c71954c26e17eaaf396fd7"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "13b09558366b30a1b358a055231e1c0f1cc813f20053fba5c7a13205ac0838f6"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 控制生成自由度：统一音频修复中的忠实度、引导与训练稳定性

> 英文题目：*[AnyEnhance2: Controlling Generative Freedom for Faithful and Universal Audio Restoration](https://arxiv.org/abs/2612.37562v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频修复](/audio-research-portal/papers/?concept=task.audio-restoration)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)；[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 7.7/10 | 技术严谨 7.4/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Junan Zhang：The Chinese University of Hong Kong, Shenzhen
- Chong Jing：The Chinese University of Hong Kong, Shenzhen
- Jing Yang：Institute of Media Technology and Experience Design, Huawei
- Yingda Shen：The Chinese University of Hong Kong, Shenzhen
- Yuancheng Wang：The Chinese University of Hong Kong, Shenzhen
- Fan Fan：Institute of Media Technology and Experience Design, Huawei
- Zhizheng Wu：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co., Ltd.

## 📌 核心摘要

**问题与瓶颈：** 通用音频修复希望用一个模型把语音、歌唱、完整歌曲和器乐从复合退化中恢复；生成式模型依靠干净数据先验补回观测缺失内容，却可能生成没有输入依据的“幻觉”。控制生成自由度存在两处缺口：统一奖励后训练可能让已饱和域继续接受噪声更新，而 CFG（classifier-free guidance，分类器自由引导）使用丢弃退化输入的空参考作为负向方向，不利于忠实恢复。

**核心思路与方法架构：** 论文提出 AnyEnhance2：名义 500M、表中可训练骨干 470.5M 的流匹配 DiT（Diffusion Transformer），以 Mel 频谱为目标，把 Qwen3-ASR 语音语义、MuQ 音乐语义和幂压缩 STFT 声学特征拼成条件；两路语义编码器通过表示蒸馏稳定，另可拼接干净参考作为上下文提示。恢复 Mel 由 Vocos 解码为 24 kHz，听测再用第二个 Vocos 扩展至 48 kHz。训练分流匹配预训练 300k 步、质量筛选数据 SFT（监督微调）50k 步和 DiffusionNFT 后训练 1k 步。Headroom-Anchored RL 按域追踪最高 \(q\) 分位均值与批次均值的奖励余量，以快慢 EMA（指数滑动平均）判断趋势，并用连续门在 DiffusionNFT 与 SFT 锚点之间切换。推理时 CSG（Condition-Swap Guidance，条件置换引导）把输入自身条件按 4 帧（80 ms）分块，配对最不相似块并移动约半数，在 \(t\in[0.1,0.7]\) 内朝“正确对齐条件相对错位条件”的速度方向外推；语音和歌唱置换三路且 \(\omega=1.0\)，音乐只置换 MuQ 且 \(\omega=0.5\)。

**关键实验与核心代价：** 在四个自动测试集和 12 名听者的六组 MOS（平均意见分，↑）听测中，总体 MOS 从受损输入的 2.552 升到 4.121，AnyEnhance 为 3.428；AnyEnhance2 在六组均显著高于 AnyEnhance。MUSDB18 全曲/器乐上，FAD（Fréchet 音频距离，↓）为 0.084/0.041，对次优 MaskSR 的 0.104/0.069；LSD（对数谱距离，↓）为 6.963/6.890，对 7.833/7.982。语音上，Headroom-1k 加 CSG 的 NISQA（语音质量预测，↑）为 4.590、WER（词错率，↓）为 0.2244，高于无引导的 4.363、低于其 0.2516，但 WER 仍高于受损输入 0.2109。20 步求解下 CSG 需 32 次前向、RTF（实时因子，↓）0.1406，基础推理为 20 次、0.0892，CFG 为 40 次、0.1615；峰值显存均为 4.681 GiB。Headroom 从 1k 到 3k 步的音乐 LSD 漂移为 7.032→7.639，完全 RL 为 6.987→8.501。

**适用边界与深读导览：** 结论主要成立于论文模拟退化协议和 MUSDB18 等测试集；Headroom 只减慢而未能阻止继续训练时的音乐保真漂移，语音内容保真仍落后于低幻觉专用系统，音乐 CSG 需逐域选择条件流，迁移只验证一个离散词元语音模型和一个图像修复模型。人工听测仅对照 AnyEnhance，且恢复音频可能改写字词，作者明确反对将其视为取证或档案级忠实记录。深读可重点看奖励余量门控的稳定性、CSG 在不同条件流上的适用条件，以及跨模型迁移的边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 生成式修复为何会在自然度与内容忠实度之间失稳

通用音频修复要把带噪声、混响、削波、带宽受限、丢包或均衡失真的输入恢复为语音、歌声、整曲或器乐。若采用确定性的滤波映射，模型主要依赖观察中尚存的线索，对复合失真中已被遮蔽的内容无能为力。生成式模型学习干净音频的分布，可凭先验补回丢失内容，但同一自由度也会产生幻觉：结果听起来合理，却可能改动了原词、旋律或音色关系。

控制生成自由度落在两个阶段。后训练用奖励把模型推向更高的感知质量；若语音、歌声和音乐共用一套权重，却对每个领域施加相同更新强度，各领域的奖励会以不同速度饱和。原文观察到，语音指标还能上涨时，音乐保真度已开始退化，继续优化会把模型推离干净数据分布，而训练奖励本身未必发出警告。余量门控以批次内最高一档奖励与平均奖励的差距趋势为依据：差距缩小表示高分行为已能被复现，门值维持强化学习；差距扩大则说明高分样本正在远离均值，门值转向监督锚点。

推理阶段则依赖引导。无分类器引导（CFG）把条件预测外推离空条件；在文本到图像里，空条件表示“没有提示”，但在修复任务里，条件就是退化输入，空掉它等于丢弃判断忠实度所需的证据。较小引导强度可能改善质量，较大强度会同时损伤内容准确度与听感，因此引导设计还需考虑以什么作为负参考。条件交换引导（Condition-Swap Guidance，CSG）把条件按时间分块后交换最不相似的块对，使负参考保留同一内容却错开时间；模型减去对错位条件的预测，就把“是否对齐正确时间结构” 写入引导方向。

AnyEnhance2 的方案同时改训练与采样：训练时按域监测奖励余量，在奖励信号不可靠时切回监督锚点；采样时用同一输入条件的时间错位副本替代空参考。系统把语音、音乐和声学 3 路条件逐帧融合进一个流匹配模型，可选干净参考片段仅作为上下文提示。3 路条件分别来自 Qwen3-ASR 的语音语义、MuQ 的音乐语义和幂压缩 STFT 的声学特征，目标为 128 维对数梅尔谱，再由声码器转回波形。训练依次经历流匹配预训练、质量筛选数据上的监督微调和 DiffusionNFT 后训练；CSG 只在 \(t\in[0.1,0.7]\) 运行负分支，20 步求解需要 32 次前向评估。

### 单套流匹配主干如何融合三路条件并恢复四类音频

#### 主干、目标与相对前代的变化

AnyEnhance2 是一个扩散 Transformer（DiT）形态的流匹配模型，用一套权重处理语音、歌声、整曲和器乐，任务由一个任务标记区分。主干堆叠 25 个 LLaMA 式 Transformer 块，隐藏维度 1,024、16 个注意力头、前馈宽度 4,096，采用双向注意力；精确参数量为 470.5M，论文按约 500M 称呼。原文未披露声道数；目标与条件均采用连续特征，生成路径为连续梅尔谱流匹配。

相对前代 AnyEnhance 的离散掩码词元恢复，AnyEnhance2 保留可选干净参考片段作为上下文提示，把生成骨架改为连续梅尔谱流匹配，并加入 Qwen3-ASR、MuQ 与短时傅里叶变换（STFT）3 路条件；音乐对照 AnyEnhance（MERT）采用离散音频词元预测，AnyEnhance2 走连续谱路径。

目标 \(x_0\) 是干净信号在 24 kHz 下提取的 128 维对数梅尔谱，覆盖 0 至 12 kHz，窗长与快速傅里叶变换（FFT）点数均为 1,920、帧移 480，再按全局均值与方差归一化；48 kHz 输入的 50 Hz 共享帧网格对应 20 ms 一帧。退化输入提供 3 路逐帧条件：48 kHz 上 FFT 点数 2,048、帧移 960、幂指数 0.3 的压缩 STFT 幅度（1,025 个频点）；Qwen3-ASR 第 18 层在 16 kHz 输入上得到的 1,024 维、12.5 Hz 语义特征；以及 MuQ 第 11 层在 24 kHz 输入上得到的 1,024 维、25 Hz 音乐语义特征。后两路线性插值到 50 Hz，语义编码器先经去噪表征蒸馏再冻结。

#### 1 秒语音样本的三分支汇合

取 1 秒语音波形作贯穿示例：48 kHz 输入对应 48,000 个采样，声道数原文未披露；在 50 Hz 网格上约为 50 个目标帧，目标梅尔张量约为 \(50\times128\)。STFT 分支约为 \(50\times1,025\)，先经小型卷积预网络去噪，并以辅助均方误差损失对齐干净 STFT；Qwen 分支原为 12.5 Hz、MuQ 分支原为 25 Hz，插值后均为 \(50\times1,024\)。

每一目标帧把带噪插值状态 \(x_t\) 的 128 维向量和 3 路条件各自线性投影后拼接，再由融合线性层送入 1,024 维隐藏空间；原文未单列各投影层输出维度与拼接总维度。序列依次放置任务标记、可选干净提示片段和约 50 个目标帧，时间步 \(t\) 作为标量经自适应 RMSNorm 注入每个 Transformer 块。网络输出与 \(x_t\) 同形状的速度张量，积分后得到恢复的 128 维目标梅尔谱；主模型走连续谱路径，原文未给码率。

#### 从噪声积分到声码器与部署路径

训练时网络在插值状态 \(x_t=t x_0+(1-t)\epsilon\) 上回归速度 \(x_0-\epsilon\)，其中 \(t=0\) 是噪声端、\(t=1\) 是干净数据端；生成时则从 \(t=0\) 的噪声按 20 步 Euler 积分到 \(t=1\) 的目标谱。得到的梅尔谱先由冻结的 Vocos 声码器转为 24 kHz 波形，供客观指标计算；听测时再用第二个 Vocos 带宽扩展模型升至 48 kHz，该扩展模型独立于修复主干的联合更新。

主模型采用非自回归结构，双向注意力看完整片段，与逐帧因果预测相区分；客观测试片段至多 15 s 一次处理，更长的听测录音按 10 s 分块、0.5 s 交叠淡入淡出。原文未披露流式缓存、前瞻窗口或首包延迟；批大小 1 下的实时因子低于 1 反映离线计算开销，流式低延迟表现需另行验证。

### 条件交换引导如何利用时间错位的自身条件

设当前带噪状态为 \(x_t\)、原条件为 \(c\)，CFG 计算 \(v_\theta(x_t,t,c)+\omega[v_\theta(x_t,t,c)-v_\theta(x_t,t,\varnothing)]\)。条件交换引导（CSG）把公式中的空条件 \(\varnothing\) 换成输入自身条件的置换副本 \(\tilde c=\Pi_S(c)\)，得到 \(v_\theta(x_t,t,c)+\omega[v_\theta(x_t,t,c)-v_\theta(x_t,t,\tilde c)]\)；\(\omega\) 控制外推强度，原条件仍保留在正分支。

交换副本保留内容特征却破坏时间对齐：条件按 4 帧一块切开，50 Hz 下每块 80 ms；以 Qwen 特征的余弦相似度衡量块间差异，音乐改用 MuQ，优先交换最不相似的块对，直到一半的块被移动。语音与歌声交换 3 路条件并使用 \(\omega=1.0\)，音乐只交换 MuQ 并使用 \(\omega=0.5\)，负分支只在求解时间 \(t\in[0.1,0.7]\) 运行。这样，引导方向 \(v(c)-v(\tilde c)\) 表示模型对正确结构对齐的依赖，引导基准由输入自身的时间错位副本给出。

与文本到图像的负提示相比，CSG 的负参考由输入自身构造，省去人工描述需回避内容；相较逐块交换隐藏状态或注意力的方案，CSG 每个输入只构造一次 \(\tilde c\)。原文指出，若对 25 个块和 20 步求解逐块重新配对的贪心交换隐藏词元方案，需重复约 500 次，而 CSG 的配对在网络外完成。音乐保留 STFT 锚点、只打乱 MuQ 的原因来自条件流消融：同时打乱 MuQ 与 STFT 会明显抬高 LSD。

CSG 复用的是已经算出的正分支速度，只在选定的 \(t\) 窗口额外计算错位分支，保持现有网络与评价流程。代价是音乐需按域选择交换哪些条件流，且这一配方在语音模型与图像修复模型上的迁移目前各验证一个实例，更广的条件生成任务适用性有待后续测试。

### 奖励余量锚定如何抑制分域饱和后的保真度漂移

#### 前向速度回归与候选打分

预训练与监督微调（SFT）最小化流匹配速度回归损失；原文实际采用其 L1 形式并加入 STFT 预网络损失，还把时间步偏向高噪声段。这里后训练中的 DiffusionNFT 采用先生成候选并用奖励打分，再在插值状态的前向回归目标上构造隐式正负速度分支的路径；相较把整个采样过程离散成策略梯度的方法，二者机制不同。

给定域 \(d\) 的候选奖励向量 \(R_d\)，奖励余量定义为最高 \(q\) 比例奖励均值减批次均值，即 \(g_d=\bar R_d^{(q)}-\mathrm{mean}(R_d)\)。差距收窄说明高分行为正被普通候选追上，强化学习（RL）仍可能带来真实增益；差距扩大则可能只是少数高奖励离群样本钻了奖励模型的空子。控制器用快、慢两个指数移动平均（EMA）的差 \(s_d\) 衡量余量斜率，再以该斜率的滑动幅度归一化，使不同奖励尺度可比。

门值写为 \(a_d=\mathrm{clip}(\sigma[-s_d/(\mathrm{scaled}\cdot\tau)],a_{\min},1)\)，正斜率会把门值压低，负斜率会使门值趋近 1；训练前 20 次迭代固定 \(a_d=1\)。损失为 \(\sum_d[a_d\mathcal{L}_{\mathrm{NFT},d}+(1-a_d)\lambda\mathcal{L}_{\mathrm{SFT},d}]+\beta_{\mathrm{KL}}\mathcal{L}_{\mathrm{KL}}\)，其中监督项是干净目标上的流匹配损失，KL 项惩罚相对冻结的第 50,000 步 SFT 检查点的速度差。门值高时继续奖励优化，门值低时更多由干净数据锚定。

#### 提示、奖励与冻结边界

后训练每次迭代给 8 个提示各生成 \(K=16\) 个候选，语音与音乐提示各半；生成采用 10 步随机 Euler 采样，噪声尺度 0.2 且只作用于 \(t<0.5\)，再用于 8 个优化器步。语音奖励由 DNSMOS 整体质量 0.20、CAM++ 说话人相似度 0.40 和 SpeechBERTScore 0.40 组成；音乐奖励由 Mel-SSIM 0.55、CLAP 与干净参考的相似度 0.40、Audiobox Aesthetics 平均分 0.05 组成，组内标准化后综合奖励截断于 1.5。

冻结边界贯穿三阶段：Qwen3-ASR 与 MuQ 的师生蒸馏完成后，两个学生编码器冻结；Vocos 声码器冻结；主干 470.5M 参数参加预训练、SFT 与后训练；后训练的 KL 锚点指向冻结的第 50,000 步 SFT 权重。用于听测的 14.2M 带宽扩展模型另行以生成对抗方式训练，先混用 10,600 小时语音、歌声与音乐，再用 173 小时全带宽录音；它服务于 48 kHz 听感，24 kHz 客观指标由主修复模型决定。

算力与超参方面，预训练 300,000 步、SFT 50,000 步，均在 4 块 80 GB GPU 上运行；后训练在单块 80 GB GPU 上最多 3,000 步，部署选取 1,000 步。门控参数为 \(q=0.10\)、\(\beta_f=0.90\)、\(\beta_s=0.99\)、\(\tau=0.2\)、\(a_{\min}=0\)、\(\lambda=0.5\)；原文未披露 GPU 型号，也未扫描 \(\tau\)、\(q\) 与 \(a_{\min}\)。

### 统一模型的自动指标收益、听众评分与语音内容代价

#### 评测协议与统计口径

客观评测使用四个留出集合：语音 LibriVox-GSR、歌声 CCMusic-GSR，以及 MUSDB18 整曲与器乐，各 500 条；听测另外加入四类真实录音，共六个集合。语音与歌声报告 DNSMOS 的信号质量 SIG、背景质量 BAK、整体质量 OVRL、NISQA、SpeechBERTScore（SBS）与说话人相似度（SIM）；音乐报告弗雷歇音频距离（FAD）、对数谱距离（LSD）、Mel-SSIM 以及 Audiobox Aesthetics 的 PQ、CE、CU。DNSMOS、NISQA、FAD、Audiobox Aesthetics 都是自动或神经代理指标，应与人工 MOS 分开解读。

词错误率（WER）的汇总口径是全测试集总错误词数除以总参考词数，长句与多错句按参考词数加权。音乐指标也需成对看：若 PQ 上升而 LSD 或 FAD 变差，原文提醒这种组合可能属于“美化”，应按保真指标优先解读。公平性上，MaskSR 与 AnyEnhance（MERT）用同一 SingNet 数据重训，其余音乐系统用官方权重和推理代码；语音系统中 AnyEnhance 使用作者提供的完整模型，RE-USE 公开权重与其论文报告版本不同。

#### 自动指标呈现的收益与代价

在语音 LibriVox-GSR 上，语音专用系统拿下每一列最佳，AnyEnhance2 的 SIG 为 3.594、BAK 为 4.170、OVRL 为 3.353、NISQA 为 4.590、SBS 为 0.800、SIM 为 0.941；它在语音列中处竞争位置，NISQA 低于 SenSE 的 4.719，SBS 与 SIM 分别低于 UniPASE 的 0.862 与 0.959。歌声 CCMusic-GSR 上，AnyEnhance2 的 SIG 3.350、OVRL 2.978、NISQA 4.317 领先，SBS 与 AnyEnhance 同为 0.811，BAK 3.816 低于 RE-USE 的 3.840，SIM 0.909 低于 AnyEnhance 的 0.914。

在 MUSDB18 上，与原文比较的 5 种音乐系统相比，AnyEnhance2 在整曲和器乐两组的六列都最佳：整曲 FAD 0.084、LSD 6.963、Mel-SSIM 0.682、PQ 7.335、CE 6.975、CU 7.165；器乐 FAD 0.041、LSD 6.890、Mel-SSIM 0.683、PQ 7.519、CE 7.217、CU 7.638。整曲 FAD 比次优 MaskSR 的 0.104 相对低 19%，器乐比 0.069 相对低 41%；其 Mel-SSIM 高于退化输入，自动审美分还略高于干净参考。由于 LSD 与 FAD 也最优，这些审美增益与保真改善同步出现，仍需结合其他证据判断来源；它们也仍只是神经代理分数。

#### 12 名听众的 MOS 评分

下面的表格给出 12 名听众在 1 至 5 分尺度上对退化输入、AnyEnhance 与 AnyEnhance2 的 MOS，每个数值保留原文的均值与 95% 置信区间，差值列和 p 值均相对于 AnyEnhance。

| y Category Test set | Degraded | AnyEnhance | AnyEnhance2 | ∆vs. AE (p-value) |
| --- | --- | --- | --- | --- |
| Singing (10) | 2.325 ± 0.142 | 4.075 ± 0.118 | 4.537 ± 0.086 | +0.462 (6.0×10−10) |
| Voice |  |  |  |  |
| Speech (10) | 1.975 ± 0.136 | 4.275 ± 0.107 | 4.500 ± 0.092 | +0.225 (1.9×10−3) |
| MUSDB18-Instr. (10) | 2.500 ± 0.198 | 3.300 ± 0.187 | 4.220 ± 0.135 | +0.920 (7.9×10−11) |
| Instrumental |  |  |  |  |
| Real music (10) | 2.974 ± 0.145 | 3.171 ± 0.166 | 3.750 ± 0.146 | +0.579 (5.4×10−7) |
| MUSDB18-Full (10) | 2.525 ± 0.187 | 2.775 ± 0.221 | 4.081 ± 0.164 | +1.306 (7.3×10−14) |
| Full song |  |  |  |  |
| Real full-song (10) | 3.013 ± 0.169 | 2.974 ± 0.165 | 3.640 ± 0.148 | +0.667 (1.5×10−8) |
| Overall mean | 2.552 ± 0.066 | 3.428 ± 0.067 | 4.121 ± 0.053 | +0.693 (4.0×10−43) |

六类测试集上，AnyEnhance2 的均值都高于 AnyEnhance，所有组 p 值不超过语音组的 \(1.9\times10^{-3}\)；总体由退化输入的 2.552 提高到 AnyEnhance2 的 4.121，较 AnyEnhance 高 0.693。相对 AnyEnhance 的最大差出现在 MUSDB18 整曲组，为 1.306；听测比较对象是 AnyEnhance 这一代表基线，与其他专用系统的人工听感排序需另行盲测。总体均值汇总六个集合的 1,944 次评分，原文报告的是该合并口径。

### 消融显示门控只减缓漂移，引导收益依赖条件流与设置

#### 训练门控与引导交互

训练后段的门控比较从同一起点出发，分别把门值固定为 0、1、0.5，或使用余量锚定，并记录音乐奖励、音乐 LSD、语音 NISQA，以及第 1,000 步检查点在加入 CSG 前后的音乐 LSD。

![原论文 Figure 2：Headroom versus constant-gate schedules, all starting from SFT-50k; Fully-SFT, FullyRL, and Fixed 0.](/audio-research-portal/images/papers/2612.37562/figure-2-667fecf544117eaf.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 2）

*论文图 2：四种训练门控的奖励、音乐 LSD、语音 NISQA 轨迹，以及 1,000 步检查点加入条件交换引导前后的音乐 LSD（原论文 Figure 2）。*

曲线显示，完全强化学习在约 2,000 步后把音乐奖励拉低，保真度同时恶化；余量锚定保持奖励，LSD 仍随继续后训练上升。到 3,000 步，完全强化学习的 LSD 为 8.501、固定 0.5 为 8.921、余量锚定为 7.639；从 1,000 到 3,000 步，完全强化学习增加 1.514，约为余量锚定 0.607 的 2.5 倍。第 1,000 步时，加入 CSG 使完全强化学习的 LSD 由 6.987 升到 7.182，却使余量锚定由 7.032 降到 6.963，这也是部署后者的依据：它未引导时略落后，加入 CSG 后音乐 LSD 更低。

控制器按训练进程重新开关各域。下面四个面板记录门值、奖励余量、余量斜率与门值累计均值随步数的变化，阴影为 20 次预热。

![原论文 Figure 3：Headroom controller during the run of Figure 2.](/audio-research-portal/images/papers/2612.37562/figure-3-e7f436c9f911de63.png)

> **图片来源：** 原论文 PDF 第 21 页（含图 3）

*论文图 3：语音与音乐门值、奖励余量、余量斜率及门值累计均值随后训练步数的变化（原论文 Figure 3）。*

预热后音乐余量斜率转正，音乐门值迅速降到约 0.2，语音门值在 1,000 步前保持高位；到 1,000 步，门值累计均值约为语音 0.96、音乐 0.35。此后语音斜率上升、语音门下降，音乐余量斜率转负又把音乐门打开，因此音乐 LSD 在 1,000 步后继续上升。控制器只减慢漂移，漂移仍持续，这也是部署 1,000 步的依据。

#### 引导方法与交换设置

在语音 LibriVox 的引导比较中，所有方法共用余量锚定第 1,000 步权重、20 步求解器，每种方法在尝试的少量强度里报告一个结果，因此结果来自各方法所试少量强度中的报告点，完整强度曲线上的统一最优尚需另行比较。CSG 的 NISQA 为 4.590、WER 为 0.2244、SBS 为 0.800、SIM 为 0.941；与 CSG 的 NISQA 4.590、WER 0.2244 相比，CFG 的 WER 为 0.2324，SEG 的 NISQA 为 4.457，两方法各缺一项优势。EMAG 与 SAG 的 WER 分别为 0.2578、0.2672，高于未引导的 0.2516，说明更强的注意力扰动可能牺牲内容。

内容分解揭示了生成修复的代价：退化输入 WER 为 0.2109，未引导模型为 0.2516；模型把删除率从 4.96% 降到 2.78%，却把替换率从 11.75% 推到 18.03%。CSG 把插入率从 4.35% 降到 2.99%，替换率降到 16.57%，总 WER 仍高于退化输入；即使 CSG 与 CFG 联用也仅到 0.2175。因此指标改善与内容完全忠实之间仍有距离。

交换设置消融中，相同片段配对会把语音 WER 抬到 0.2583，音乐 LSD 为 7.001，劣于非相似配对的 6.963，说明收益来自破坏时间对齐。随机配对这次 WER 为 0.2307，跨采样种子在 0.2307、0.2531、0.2313 间波动；非相似配对则确定。事后把交换比例提高到 1.0 可得 WER 0.2215、NISQA 4.621，优于主设定的 0.2244 与 4.590，但原文称主结果的比例 0.5 在测试前已固定；事后设置适合作为附加观察，主对照仍按事前设定。

条件流消融支持分域配方：语音交换 3 路最佳；音乐只换 MuQ 或只换 STFT 的 LSD 接近，分别为 7.216 与 7.214，同时交换升至 8.394，且只换 MuQ 的审美分更高。但流选择实验固定 \(\omega=1.0\)，部署音乐使用 \(\omega=0.5\)，两种设定需分开解读。

#### 迁移、规模与统计边界

CSG 以零额外重训把离散词元语音模型的 WER 从 0.207 降到 0.188、SBS 从 0.821 提高到 0.829，但 BAK 由 4.142 降至 4.113、NISQA 由 4.345 降至 4.224，说明内容收益伴随质量代价；图像模型 DiffBIR 在三个基准改进 SSIM、LPIPS、DISTS、NIQE，唯一出现 PSNR 下降的是 DRealSR-Val，从 23.410 降到 23.220。跨模态迁移范围目前仅覆盖各一个模型，普适性有待更多任务验证。

规模与时序消融也有边界：200M 对 500M 的比较中，500M 在多个检查点改善音乐 LSD 与 Mel-SSIM，但 1,000 步无引导时 200M 的语音 NISQA 反而更高，为 4.532 对 4.363；更快的快 EMA 能把后续音乐 LSD 压低，却让语音门下降并压低所有检查点的 NISQA。该 EMA 消融每个设置只有一个训练种子，原文也认为这些差异尚难与噪声分离，且未报告对 \(\tau\)、\(q\) 或门值下限的扫描。

此外，部署模型是在 1,000 步、按 400 条验证片段选定引导强度后确定；主表与附录某些表来自不同评测运行，原文提示不同运行的 FAD 或审美分应在各表内比较。随机种子、单种子消融和有限迁移实例共同限制了显著性外推。

### 仍未解决的内容保真、持续训练与可复现前提

#### 保真度与训练边界

最直接的缺口在语音内容：加入 CSG 后 WER 仍高于退化输入，语音专用低幻觉系统如 UniPASE 在内容指标上仍更好；在法证、档案等要求逐字可信的场景，恢复音频不能被当作原始记录。音乐侧，余量门控只把持续后训练带来的保真度漂移放慢，门值在后期重开时 LSD 仍上升，因此部署必须停在 1,000 步，不能无限续训。控制器在前 20 次迭代把门值固定为 1，避免早期奖励波动误关；到 1,000 步时，音乐门值运行均值约为 0.35，语音约为 0.96。1,000 步以后音乐门值重新打开，音乐 LSD 仍继续上升，说明监督锚点只能延缓而不能彻底阻止漂移。

工程代价还包括推理与条件域配方。CSG 把每次求解的前向调用从 20 次增至 32 次，实时因子从 0.0892 升至 0.1406，虽然比 CFG 的 40 次与 0.1615 稍快且不增加 4.681 GiB 峰值显存，却仍需约 1.58 倍基础耗时；音乐必须保留 STFT、只换 MuQ，跨语音和图像各只验证一个模型。原文也未给流式缓存、首包延迟或低延迟部署结果。原文的流选择消融还显示，在相同强度下同时交换 MuQ 与 STFT 会把音乐 LSD 从只换 MuQ 的 7.216 推高到 8.394，而保留 STFT 锚点并只换 MuQ 才能兼顾音乐保真和审美分数。交换比例和窗口也未收敛为唯一选择：交换全部块时 WER 更低，但主表沿用验证阶段先固定的 0.5；引导窗口 [0.1,0.7] 的 WER 最好，而 [0.0,0.5] 的 NISQA 更高。

#### 听测与复现条件

听测规模只有 12 名听众，并以 AnyEnhance 作为唯一代表基线；统计显著只能说明在这批集合与听众下相对它更高，不能替代与其他系统的盲听排名。论文提供演示页面，若用于判断，应把与基线的实际试听和 12 人 MOS 分开，不把自动音频质量分当成听感结论。许多消融来自单种子、较小模型或固定强度，交换比例与窗口设置存在事后更优结果，也提示超参尚未定论；\(\tau\)、\(q\)、门值下限和若干时间常数没有完整扫描。听测覆盖真实语音、歌声、器乐、整曲以及两个模拟 MUSDB18 子集，共有 648 组匹配三元组、1,944 次评分；结果只能代表这批匿名片段与 12 名志愿者，不能外推为任意录音的逐字保真保证。

复现前提分三层：论文列出演示页面，但没有提供可确认的代码、权重或训练数据公开信息；即使拿到结构，Qwen3-ASR、MuQ 教师、Vocos 声码器、数万小时数据和 80 GB GPU 后训练也都必须另行具备；系统本身是非自回归离线或分块模型，不是可直接接入实时链路的因果流式程序。当前证据支持“单模型在给定基准上可行”，不支持“无额外条件即可直接运行或完全忠实恢复”。原文附录给出了 25 层变换器骨干、3 路条件维度、训练数据组成、学习率、奖励权重和交换设置，预训练与监督微调在四块 80 GB GPU 上进行，后训练在单块 80 GB GPU 上运行；这些细节能降低复现歧义，却不能替代尚未公开的权重与可核查实现。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频统一按 48 kHz 处理并共享 50 Hz 帧网格；目标为 24 kHz、128 维对数梅尔谱，窗长与 FFT 点数均为 1,920、帧移 480；退化 STFT 条件的 FFT 点数为 2,048、帧移 960、幂压缩指数 0.3、1,025 个频点；Qwen3-ASR 与 MuQ 分别以 12.5 Hz、25 Hz 输出 1,024 维特征并插值到 50 Hz。声码器输出 24 kHz，听测用带宽扩展升至 48 kHz；条件交换块长 4 帧（80 ms）。
- **训练与评测数据**：预训练使用 1,021 小时全带宽语音（HiFi-TTS、BibleTTS、HQ-TTS、VCTK、AISHELL-3、EARS）、Emilia 六语种子集、607 小时 AnyEnhance 录音歌声、2,135 小时 SingNet 人声与 6,857 小时 SingNet 音乐；SFT 保留 500 小时语音、750 小时歌声与 2,000 小时音乐的质量筛选子集；后训练语音与音乐提示等比例。语音歌声采用 AnyEnhance 加 UniPASE 降质，音乐按 SonicMaster 并加入环境噪声。
- **算力与训练耗时**：Qwen 与 MuQ 去噪学生各在 4 块 32 GB GPU 上训练 100,000 步；主干预训练与 SFT 在 4 块 80 GB GPU 上分别训练 300,000 与 50,000 步，每 GPU 每批约 96 秒音频；余量锚定后训练在单块 80 GB GPU 上最多 3,000 步，部署 1,000 步；推理在单 GPU、批大小 1 下测量。GPU 型号原文未披露。
- **核心超参数与配置**：主干为 25 个 LLaMA 式 Transformer 块，隐藏维度 1,024、16 头、前馈宽度 4,096，精确 470.5M 参数（按 500M 称呼）。学生峰值学习率 0.00005，批大小 16 或 8；主干预训练、SFT、后训练学习率分别为 0.0001、0.00001、0.000002，SFT 后按余弦衰减。Adam 一阶矩系数 0.9、二阶矩系数 0.95，主干权重衰减 0.1。后训练每批 8 个提示各生成 16 个候选；NFT 系数 0.1，KL 系数 0.001；余量门控 q=0.10、快慢 EMA 系数 0.90 与 0.99、门控温度参数 0.2、监督项权重 0.5，归一化斜率截断至负 4 到正 4。
- **推理速度与部署开销**：主干为 470.5M 参数的非自回归模型，推理采用 20 步 Euler。基础配置 20 次前向调用、RTF 0.0892、峰值显存 4.681 GiB；条件交换引导为 32 次前向调用、RTF 0.1406、峰值显存 4.681 GiB，约为基础配置的 1.58 倍耗时；CFG 为 40 次前向调用、RTF 0.1615。客观测试片段至多 15 s 单次处理，长录音按 10 s 分块并以 0.5 s 交叠淡入淡出；原文未披露流式缓存与首包延迟。
- **开源产物与协议状态**：论文列出演示页面 <https://anyenhance2.netlify.app>，但未说明其当前可达性，也没有确认作者已公开训练代码、模型权重或训练数据；所给信息不足以认定系统可直接运行或完整复现。
- **附录与补充材料要点**：附录补充去噪表征蒸馏、数据与降质流程、全部训练超参、对比模型参数量、梯度探针、EMA 时间常数、引导强度与交换流消融、离散词元语音模型及 DiffBIR 迁移、200M 对 500M 规模比较和干净提示片段实验；并说明 WER 按全测试集总错误词数除以总参考词数计算，以及部分表格来自不同评测运行。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.37562v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 MUSDB18 全曲与器乐两个子集，AnyEnhance2 六项音乐指标均优于同表被比较系统，FAD 为 0.084/0.041、LSD 为 6.963/6.890，优于 MaskSR 的 0.104/0.069 与 7.833/7.982；但该领先仅限所列音乐比较，不代表语音全指标最优。

- 核心优势：12 名听者、648 个匹配三元组与 1,944 次评分显示总体 MOS 由 2.552 升至 4.121，六组均以配对检验显著优于 AnyEnhance（p≤1.9×10^-3），并给出 95% 置信区间。

- 核心优势：Headroom-Anchored RL 与 CSG 均有直接对照：完全 RL 从 1k 到 3k 的音乐 LSD 由 6.987 升至 8.501，Headroom 为 7.032 至 7.639；CSG 在语音同时改善 NISQA 与 WER，并含交换配对和条件流消融。

- 主要短板：语音并非全部指标领先：NISQA 4.590 低于 SenSE 的 4.719，SBS 0.800 与 SIM 0.941 低于 UniPASE 的 0.862/0.959；CSG 的 WER 0.2244 仍高于受损输入 0.2109，音乐引导比较中 CSG 的 FAD 也非最低（0.084 对 EMAG 0.059、SAG 0.062）。

- 主要短板：主观听测仅直接对照 AnyEnhance，未直接包含 SenSE、UniPASE、MaskSR 等强基线；12 名听者且语音与歌唱自动评测各仅一个模拟测试集，限制广泛听者偏好与真实退化泛化证据。

- 主要短板：Headroom 为趋势驱动启发式门控而非有形式保证的饱和检测，3k 步仍有音乐 LSD 漂移；音乐 CSG 需逐域选择条件流与强度，迁移只覆盖一个离散词元语音模型和一个图像模型。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
