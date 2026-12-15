---
title: "Separate-and-Detect: Unified Drum Transcription and Stem Generation via Latent Diffusion"
date: 2026-12-15
draft: false
description: "以鼓组分离前端加固定起始检测代替直接事件预测，在 MDB Drums 与 ENST-Drums 上以 MSG-LD（＋OB）提升总体转录 F1 并保留可编辑鼓件，代价是 16 kHz 与迭代采样的高频与延迟损失。"
tags: ["扩散模型", "音乐", "音乐源分离", "音乐转录"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先分离后检测：五鼓件潜扩散如何同时给出可编辑鼓组与符号事件"
paper_digest_original_title: "Separate-and-Detect: Unified Drum Transcription and Stem Generation via Latent Diffusion"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-512"
paper_digest_workbench_source_sha256: "6f3c9491654315b213b484c35cb3545a5cb3c5fa75c1aa3f9be97bdeae185eea"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_512.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=11NJHVO860sPvdagzzs93v7Y8qJ2qq27s&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐转录"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以鼓组分离前端加固定起始检测代替直接事件预测，在 MDB Drums 与 ENST-Drums 上以 MSG-LD（＋OB）提升总体转录 F1 并保留可编辑鼓件，代价是 16 kHz 与迭代采样的高频与延迟损失。"
paper_digest_reader_sections: [{"heading":"直接预测丢波形与混合遮蔽下的鼓转录矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先分离后检测的五鼓件潜扩散流水线全览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"起始分支与音色分支如何只在训练时塑形分离器","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分布质量与总体转录精度的跨鼓件对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"辅助分支开闭对总体 F1 与波形瞬态的分离影响","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"高频截断、迭代延迟与宽带纹理的未验证边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Data Science Degree Program, National Taiwan University and Academia Sinica, Taipei, Taiwan","Institute of Information Science, Academia Sinica, Taiwan"],"name":"Wei-Han Hsu"},{"affiliations":["Institute of Information Science, Academia Sinica, Taiwan"],"name":"Chih-Cheng Chang"},{"affiliations":["Rhythm Culture Corporation"],"name":"Bo-Yu Chen"},{"affiliations":["Institute of Information Science, Academia Sinica, Taiwan"],"name":"Li Su"},{"affiliations":["AI Center of Research Excellence (AI-CoRE), National Taiwan University"],"name":"Yi-Hsuan Yang"}]
paper_digest_abstract_sha256: "1b077a41e0ad23f1e4c75277466c8670d6674654811e2fb56e6834898c29aa96"
paper_digest_sidecars: {"citation.bib":{"sha256":"f7d6505cfc585e30dc34799c72b9b27b702193ae0d8cef8e6a6b9bcba6cea132","url":"/audio-research-portal/client/papers/2026-12-15/conference-696d42f2ebc769fd6b746098/citation.bib"},"citation.json":{"sha256":"3767840978a0b1ff1ed9eabd596bc12a449acd2e467cc3c9ef79d3e15de8fd20","url":"/audio-research-portal/client/papers/2026-12-15/conference-696d42f2ebc769fd6b746098/citation.json"},"citation.ris":{"sha256":"02d436138390f546586bb7e783c3123edbb55479bfdd38d5d8e6ab3c941b1a7f","url":"/audio-research-portal/client/papers/2026-12-15/conference-696d42f2ebc769fd6b746098/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"040d6f07bd63f0062836aa45e69d987c92f329954833340fe4ac70131979c7c4","url":"/audio-research-portal/client/papers/2026-12-15/conference-696d42f2ebc769fd6b746098/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-512"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_512.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=11NJHVO860sPvdagzzs93v7Y8qJ2qq27s&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bb0e540b7a4f7bc46158a3e1dc5c84d91091451634bef53c08039d348b1ac4ca"
paper_digest_api_reader_plan_sha256: "435c438e56db113af39b1e9001bac1c8bef5662d74e7385b18dc50057856607c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e7e4d2498e242bad6968252c63ef6b11c86f0589501acce6b21b4edf019a605e"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f34c076324f1bb7d6dd518c5bdceb2c15a4a4780efc23e7d5bf0b53b08fcfac8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "af3ff4045966426fe3abde1aaf8e1d2985a2eed486c63be7fc41fd413c951862"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b066aef97f6defcd1bc0687368f6ad4291a71cd51f3362f506d288986f53b3a1"
paper_digest_api_reader_resource_count: 2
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-separation","label":"音乐源分离"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 先分离后检测：五鼓件潜扩散如何同时给出可编辑鼓组与符号事件

> 英文题目：*Separate-and-Detect: Unified Drum Transcription and Stem Generation via Latent Diffusion*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-512`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_512.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=11NJHVO860sPvdagzzs93v7Y8qJ2qq27s&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [音乐源分离](/audio-research-portal/papers/?concept=task.music-separation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.4/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Wei-Han Hsu：Data Science Degree Program, National Taiwan University and Academia Sinica, Taipei, Taiwan；Institute of Information Science, Academia Sinica, Taiwan
- Chih-Cheng Chang：Institute of Information Science, Academia Sinica, Taiwan
- Bo-Yu Chen：Rhythm Culture Corporation
- Li Su：Institute of Information Science, Academia Sinica, Taiwan
- Yi-Hsuan Yang：AI Center of Research Excellence (AI-CoRE), National Taiwan University

## 📌 核心摘要

**问题与瓶颈：** 自动鼓转录（Automatic Drum Transcription，将音频转为 kick、snare、toms、hi-hats 与 cymbals 等符号化打击事件）的输入是包含人声与和声乐器的全混合音乐，输出是多轨鼓点事件。主流直接事件预测路线从混合直接输出符号，无法还原可编辑的各鼓音频波形，难以支撑替换、分层与重混等制作需求。分离路线需先得到鼓主导信号再细分为 5 个子鼓组，各子组在时频上高度重叠，宽带镲片类纹理与变分自编码器压缩易造成跨鼓组泄漏与起振模糊。

**核心思路与方法架构：** 与最接近的直接预测基线相比，本文的实质增量是保留分离可编辑性并把转录推迟到波形后端，用 5 路联合生成的潜在扩散分离器替代单遍分类器，其余检测器与上游分离器均冻结。单条样本流为全混合输入先经固定的 Demucs 得到鼓主导信号，再送入多轨潜在扩散分离器，在紧凑变分自编码器（Variational Autoencoder，压缩梅尔谱的编解码表示）隐空间以混合隐变量加 5 个可学习音轨标记为条件去噪，解码为 5 组梅尔谱并经 HiFi-GAN 声码器（将声学特征转为波形的神经网络）渲染为波形。起振分支（Onset Branch，鼓励稀疏敲击包络的训练期辅助头）与音色分支（Timbre Branch，回归 7 维 DrumGAN 描述子的全局声学正则头，维度为亮度、硬度、深度、粗糙度、轰鸣感、温暖感与锐度）只附在 U-Net 倒数第二层解码特征上参与训练，推理时完全丢弃。每路波形独立送入冻结的 madmom 卷积神经网络起振检测器，按类阈值拾取峰值后合并为钢琴卷帘。

**关键实验与核心代价：** 在 MDB Drums 上以 50 ms 容差的事件 F1（越高越好 ↑）衡量，MSG-LD（+OB）在 kick 子组为 0.931，高于 ADTOF 的 0.851。在同一任务、划分与指标下，MSG-LD（+OB）在 snare 子组为 0.760，高于 ADTOF 的 0.752。在鼓源分离上以梅尔谱均方误差（mel-MSE，越低越好 ↓）的总体值衡量，Vanilla 为 1.88，低于 LarsNet 的 5.17。在分布保真度上以 Fréchet 音频距离（Fréchet Audio Distance，FAD，越低越好 ↓，用 VGGish 嵌入计算生成与目标的分布距离）的 5 类未加权平均衡量，MSG-LD（+OB）平均为 0.33，为 5 者最低，MSG-LD（+OB+TB）为 0.35，Vanilla 为 0.41。消融的双集平均总体 F1 显示 +OB 为 0.674，高于 Vanilla 的 0.667，而 +TB 为 0.662，低于 Vanilla，说明音色回归改变了重建与检测的权衡。代价是迭代采样在单张 NVIDIA RTX 6000 Ada 上生成 10 秒样本约需 25 秒，且 16 kHz 单声道限制了可恢复高频。

**适用边界与深读导览：** 结论成立前提是鼓主导信号质量可靠、检测器超参数仅在 MDB 训练划分调优后冻结并直接用于 ENST，未覆盖上游分离严重失真与密集 hi-hats 与 cymbals 混叠场景，论文配有代码与演示页可对照试听分离干净度与漏检。建议深读时紧扣训练期稀疏包络约束何时改善起振可检测性、何时因音色回归导致频谱模糊这一权衡主线核查分鼓组 FAD 与 F1 的背离。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/ddman1101/Separate-and-detect> — 链接可访问（HTTP 200）

- 论文所列链接：<https://ddman1101.github.io/Separate-and-Detect-demo/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 直接预测丢波形与混合遮蔽下的鼓转录矛盾

自动鼓转录要把全曲混合还原为底鼓、军鼓、嗵鼓、踩镲与镲片五类打击时刻，人声与和声乐器常常掩盖鼓的瞬态，密集段的起振与延音互相交叠。在当代制作流程中，底鼓承担低频脉动与推进感，军鼓标记反拍并决定律动质感，两者细微的时值或音色偏差就会改变整段节奏的听感，可靠分离因此兼具转录与编辑价值。通用四轨做法难以给出这种细粒度的鼓件划分，转录结果也无法回放为可替换的分轨。

分离后检测把中间表示显式化，先由固定音乐分离前端得到鼓占优信号，再将其分解为 5 路鼓件波形，最后对每一路独立做起始检测并合并为多轨钢琴卷帘，符号事件与可编辑音频同时交付。这种顺序把转录质量系于分轨是否保留了干净的冲击包络，分离器训练只见干净鼓混合与孤立鼓件，推理时才接入固定前端，全曲带来的残留失真在训练中并不出现，检测后端也不向扩散模型回传梯度。

#### 潜扩散分离器如何组织 5 路分轨

分离器沿用多轨潜扩散骨干，混合与各孤立鼓件的梅尔频谱先经变分自编码器压缩为紧凑潜表示，混合潜表示 \(c\) 与五枚可学习轨迹标记共同构成扩散过程的条件信号。去噪网络在该条件下预测目标鼓件潜表示的噪声，解码器再把去噪后的潜表示还原为 5 路梅尔频谱，最后由保留自原骨干的声码器渲染为波形。保留声码器与主干配置的用意是隔离鼓件条件与辅助目标的影响，相位与高频模糊等重建瓶颈也因此被完整继承。

起始分支用细小三维卷积与轻量上采样把频率轴折叠为帧级起始对数几率，强调稀疏冲击包络。目标是由 MIDI 按 100 Hz 帧率转成的二值钢琴卷帘，损失为焦点二值交叉熵，其中 \(\alpha = 0.25\)，\(\gamma = 2.0\)，权重取 \(\lambda_{on} = 0.05\) 并在前 2,000 步内线性预热。这种约束促使潜表示优先保留可检测的能量突变，而不是一味最小化频谱重建误差。

音色分支先对特征 \(h\) 做全局平均池化再拼接鼓件嵌入，用多层感知机回归 7 维鼓机描述子并线性归一到 0 到 1 区间，覆盖亮度、硬度、深度、粗糙度、轰鸣感、温暖感与锐利度，权重取 \(\lambda_{tim} = 0.5\) 以使初始量级与扩散目标大致 1 比 1。两个分支只塑造训练时的表示，推理时完全移除，不增加任何额外开销，也与固定的分离前端与检测后端形成训练与推理方向的明确区分。

#### 起始检测后端与两层评测口径

转录时已重建的波形逐路送入固定的卷积起始检测器，峰值挑选的激活阈值按鼓件在预留开发集上以自动调参选定，大致分布在 0.35 到 0.60 之间，最小起始间隔大致在 30 ms 到 50 ms 之间，随后冻结全部配置并应用于两个测试集。候选后端曾包含卷积检测器与传统通量方法，选定后不再随测试集调整，5 路离散事件按时间聚合为最终转录，外部后端不参与扩散模型的梯度更新，因而差异主要反映分轨的起始可检测性。

评测分为声学与符号两层，声学层用梅尔频谱均方误差衡量特征域重建，用基于听觉嵌入的分布距离衡量生成分布相似度，避免把声码器重建与相位效应误读为分离本身的波形误差。符号层在 50 ms 容差下做一对一匹配，报告每一鼓件的 F1、精确率与召回率并汇总总体分数，双集平均再对两个测试集的总体 F1 做无加权平均。构成占比与按参考量计算的率含义不同，不能把某类错误占全部错误的比例误读为占参考事件的漏检率，也不能把单集总体与跨集平均混为一谈。

### 先分离后检测的五鼓件潜扩散流水线全览

流水线起点是完整音乐混合，固定音乐分离前端 Demucs 只在推理时提取鼓占优信号，分离器训练阶段完全不接触该前端，从而把 5 路鼓子分离任务与上游全曲分离波动隔离开。鼓混合经短时傅里叶变换加梅尔滤波器组得到 64 通梅尔谱，再由冻结的变分自编码器编码器压入紧凑潜空间，混合潜变量 \(c\) 与 5 个可学习轨迹令牌共同作为扩散条件。

以 1 秒输入为例，16 kHz 单声道共 16,000 个采样，跳长 160 采样对应 10 ms 即每秒 100 帧，梅尔谱形状约为 64 通乘 100 帧。目标 5 路鼓件 \(y_{k}\) 的梅尔谱同样编码为潜变量，训练时前向加噪得到含噪目标潜变量 \(z_{t}\)，去噪网络 \(\epsilon_{\theta}\) 预测所加高斯噪声 \(\epsilon\)，推理时则从噪声出发以混合潜变量为条件反向迭代去噪，同时生成 5 路潜变量，这是训练时间方向与反向采样的根本区别。

[![原论文 Figure 1：Overview of the proposed separate-and-detect pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e4bce193a8dc/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e4bce193a8dc/figure-1.png)

*论文图 1：先分离后检测流水线总览：全曲混合经鼓组提取与潜扩散五路分离后由逐类起始检测汇成钢琴卷帘（原论文 Figure 1）。*

上图把实线推理数据流与虚线训练数据流分开绘制，雪花标记表示权重冻结，右侧 MSG-LD 解混器内含变分自编码器编码器、三维 U-Net、潜变量 \(z\)、变分自编码器解码器与 HiFi-GAN 声码器。去噪后的 5 路潜变量经解码器还原为梅尔谱 \(\hat{m}_{k}\)，再由冻结声码器渲染为波形，5 路波形并行进入逐类起始检测器得到离散事件，最后聚合为起始钢琴卷帘。起始分支 OB 与音色分支 TB 只从解码器倒数第二层特征图 \(h\) 引出虚线训练分支，推理路径上被完全移除。

检索与融合在此分工明确，Demucs 与 madmom 起始检测属于检索式固定模块，不接收扩散梯度，各鼓类独立处理。融合发生在共享三维 U-Net 内部，5 路鼓件联合建模并由轨迹令牌区分，既保持鼓件间节奏关联又避免测试时引入额外参数。冻结边界为变分自编码器编码器、解码器与声码器，可训练边界为 305.17M 参数的去噪网络加两个轻量辅助头。

### 起始分支与音色分支如何只在训练时塑形分离器

起始分支把特征图 \(h\) 经 1 × 1 × 1 三维卷积与轻量上采样折叠频率轴，输出逐鼓件逐帧起始对数几率，目标是由 MIDI 转成的 100 Hz 二值起始钢琴卷帘。该分支鼓励稀疏打击结构与陡峭能量包络，损失为焦点二值交叉熵，\(\alpha\) 为 0.25，\(\gamma\) 为 2.0，权重 \(\lambda_{on}\) 为 0.05 并在前 2,000 步线性预热，失衡时优先保证扩散目标主导。

音色分支先对 \(h\) 做全局平均池化再拼接鼓件嵌入，经多层感知机预测 7 维 DrumGAN 描述子，维度为亮度、硬度、深度、粗糙度、轰鸣感、温暖感与锐度。每个训练样本对应一个 \(K \times 7\) 目标矩阵，其中 \(K\) 为 5，每维线性归一化至区间 ［0，1］，损失为最小二乘意义下的平方误差，权重 \(\lambda_{tim}\) 为 0.5，使初始量级与扩散目标大致呈 1 比 1。两分支参数量分别仅为 0.145M 与 0.033M，不足可训练总量的 0.06%，禁用时对应权重直接置零。

转录后端对最终重建波形操作，而非对潜变量直接解码事件，因此转录分数反映生成鼓件是否保留可检测的冲击能量。每个鼓类用 Optuna 在 MDB 训练划分上一次性调好峰值拾取，激活阈值范围从 0.35 到 0.60，最小起始间隔从 30 ms 到 50 ms，阈值比较符、单位、对象与相等时取该组配置的动作全部冻结，随后原样用于 MDB 测试划分与 ENST-Drums。外部后端不回传梯度，分离质量对符号分析的影响因此被严格隔离。

部署执行路径为分块离线生成而非流式自回归，未披露前瞻窗口与缓存设计，原文仅披露在单张 NVIDIA RTX 6000 Ada Generation GPU 上约 25 秒生成 10 秒样本。16 kHz 单声道与 30 Hz 至 8 kHz 梅尔带宽降低了算量，但也截断了踩镲与镲片的高频细节，这是后文宽带混淆与分布差距的重要前提。

### 分布质量与总体转录精度的跨鼓件对比

评测公平性建立在三点冻结上，分离器只在合成加真实鼓多轨上训练，未见过 MDB Drums 与 ENST-Drums，起始检测配置只在 MDB Drums 训练划分上搜索后冻结，对照系统 ADTOF 采用官方事件解码且不重训，LarsNet 采用已发布鼓分离权重。这种隔离把 5 路鼓子分离与上游全混合分离的变化分开，报告差异主要反映分离茎的可检测性，而非测试集调参带来的增益。

#### 声学度量与训练推理分工

声学侧不用波形域信干比，因为梅尔潜变量加神经声码器会把分离误差与重建相位混在一起，改用梅尔谱均方误差看特征重建，再用基于 VGGish 嵌入的 Fréchet Audio Distance 看分布相似度，两者越低越好。训练与推理方向要分清，分离器训练只用鼓混合与孤立鼓茎配对，上游音乐分离前端与后端起始检测都不参与训练，辅助起始分支与音色分支只在训练时塑造特征，推理时完全丢弃，不增加测试开销。

执行过程按固定链条展开，全混合先经固定音乐分离前端得到鼓主导信号，再送入 5 路潜扩散分离器得到底鼓、军鼓、嗵鼓、踩镲与镲片，最后对重建波形逐茎做起始检测并合并为多轨钢琴卷帘。全部音频重采样至 16 kHz 单声道，64 维梅尔谱采用 Hann 窗短时傅里叶变换，FFT 点数为 1024，跳数为 160，对应 10 ms 帧跳，滤波器覆盖 30 Hz 至 8 kHz，训练时切分为 10.24 秒片段。

训练语料为 StemGMD 合成鼓多轨超过 1200 小时加 IDMT-SMT-Drums 真实录音 2.1 小时，目标统一归为上述五类，评测只在未见过的 MDB Drums 与 ENST-Drums 上进行，其中 MDB Drums 沿 MIREX 2017 对半划分保留 11 首测试，ENST-Drums 采用官方划分。可训练 U-Net 去噪器含 305.17M 参数，冻结 VAE 主干含 128.12M 参数，起始头与音色头分别增加 0.145M 与 0.033M 参数，占总量不足 0.06%，推理时丢弃。

辅助目标分工明确，起始分支把解码器特征经 \(1 \times 1 \times 1\) 三维卷积与轻量上采样折叠为帧级起始对数几率，用聚焦二元交叉熵强调稀疏脉冲包络，音色分支经全局平均池化拼接茎嵌入后回归 7 维 DrumGAN 描述子，覆盖亮度、硬度、深度、粗糙度、轰鸣感、温暖感与尖锐度并归一化至 0 至 1。失活时对应权重为零，启用时起始权重为 0.05 且前 2000 步线性暖机，音色权重为 0.5，使初始量级与扩散目标约为 1 比 1。单卡 NVIDIA RTX 6000 Ada 以批量 3 与 AdamW 优化器在 \(3 \times 10^{-5}\) 基础学习率下训练，起始阈值按类在 0.35 至 0.60 间选取，最小间隔在 30 ms 至 50 ms 间选取。

下表展示按鼓件划分的分布质量数值，行按底鼓、军鼓、嗵鼓、踩镲、镲片与无加权平均 Mean 排列，列按 LarsNet、Vanilla、MSG-LD（＋OB）、MSG-LD（＋TB）与（＋OB＋TB）排列，箭头向下表示越低越好。阅读时先看 Mean 行把握整体分布拟合，再逐行对照各鼓件最低值所在列，注意踩镲行的例外走向，避免把合并趋势直接当作逐组结论。

| Class | LarsNet | Vanilla | MSG-LD (+OB) | MSG-LD (+TB) | (+OB+TB) |
| --- | --- | --- | --- | --- | --- |
| Kick | 2.04 | 0.50 | 0.32 | 0.32 | 0.23 |
| Snare | 1.20 | 0.13 | 0.10 | 0.12 | 0.09 |
| Toms | 0.39 | 0.26 | 0.16 | 0.18 | 0.13 |
| Hi-Hats | 2.55 | 0.35 | 0.38 | 0.50 | 0.48 |
| Cymbals | 0.92 | 0.83 | 0.71 | 0.83 | 0.82 |
| Mean | 1.42 | 0.41 | 0.33 | 0.39 | 0.35 |

逐行核对可见，Mean 行以 MSG-LD（＋OB）的 0.33 最低，（＋OB＋TB）为 0.35 次之，Vanilla 为 0.41，LarsNet 为 1.42，差距主要来自生成式潜扩散对目标分布的拟合。分鼓件看，底鼓 0.23、军鼓 0.09 与嗵鼓 0.13 的最低值均出现在联合辅助变体（＋OB＋TB），镲片最低为（＋OB）的 0.71，踩镲则为例外，Vanilla 的 0.35 最低，（＋OB）为 0.38，（＋TB）为 0.50，高于 Vanilla，说明密集宽带纹理对辅助条件强度敏感。

#### 转录对照与可视化衔接

转录侧统一用 50 ms 容差下一对一匹配的 F1、精确率与召回率，并以 Wilcoxon 符号秩检验在分段上检验总体 F1，显著性阈值为 \(p\) 小于 0.01。正文报告的逐类对照显示，在 MDB Drums 上 MSG-LD（＋OB）的底鼓 F1 为 0.931，军鼓 F1 为 0.760，对应 ADTOF 的底鼓 F1 为 0.851，军鼓 F1 为 0.752，分离后检测在节奏骨干两类上占优，同时额外给出可编辑音频，而直接预测系统不输出波形。总体 F1 上 MSG-LD（＋OB）在两集均显著优于 LarsNet，但镲片等宽带类的优势不在分离侧，需要结合钢琴卷帘理解漏检与串扰。

下图为未见片段约 10 秒的钢琴卷帘，横轴为时间，单位为秒，范围从 0 到 10，纵轴自上而下为底鼓、军鼓、嗵鼓、踩镲与镲片，四行子图依次为参考、MSG-LD（＋OB）、LarsNet 与 ADTOF。为了读懂对比，可以先对照参考行中从约 2 秒起的密集踩镲序列，再看各系统在底鼓与军鼓骨干上的保持程度，以及在踩镲与镲片上的增删，这为理解总体 F1 差异提供了直观基础。

[![原论文 Figure 2：A pianoroll comparison on an unseen test excerpt.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e4bce193a8dc/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e4bce193a8dc/figure-2.png)

*论文图 2：未见片段的钢琴卷帘对比：四行子图分别展示参考与三种系统的五类鼓点分布（原论文 Figure 2）。*

从结构机制看，最清晰的趋势是底鼓与军鼓骨干的保持，MSG-LD（＋OB）子图复现了参考中规律的蓝色底鼓与橙色军鼓位置，避免了 LarsNet 子图中部分多余事件。ADTOF 子图在红色踩镲行上最为完整，几乎逐拍对齐参考的密集序列，而两个分离后系统在该行明显稀疏，LarsNet 还在紫色镲片行出现一串参考中不存在的周期性事件，宽带重叠与潜压缩仍是瓶颈。

### 辅助分支开闭对总体 F1 与波形瞬态的分离影响

消融只改变训练时是否启用起始分支与音色分支，四个变体共享同一潜扩散分离器与同一冻结检测协议，差异完全来自训练塑形。总体 F1 是单集内事件级汇总，跨集平均 Mean 则是 MDB 总体与 ENST 总体再做无加权平均，不能把总体当作逐样本平均，也不能把宏平均直接等同于按样本合并。下表仅保留集合名与四个变体的总体 F1 列，精确率与召回率列为精简未展示，列数遵循真实原表结构。

下表列出 MDB 总体、ENST 总体与两集平均总体 F1，数值保留 2 位以上小数精度，用于隔离辅助目标对转录效用的净影响。

| Set | F1 | MSG-LD (+OB) F1 | MSG-LD (+TB) F1 | MSG-LD (+OB+TB) F1 |
| --- | --- | --- | --- | --- |
| MDB Overall | 0.689 | 0.707 | 0.698 | 0.690 |
| ENST Overall | 0.645 | 0.640 | 0.626 | 0.636 |
| Mean overall F1 (2 sets) | 0.667 | 0.674 | 0.662 | 0.663 |

按原文数值逐步计算，以最平衡的（＋OB）为例，MDB 总体 F1 为 0.707，ENST 总体 F1 为 0.640，两集平均为 \((0.707 + 0.640) / 2\) 等于 0.6735，约等于 0.674，与表中 Mean 行 0.674 一致。同理 Vanilla 的 \((0.689 + 0.645) / 2\) 等于 0.667，（＋TB）与（＋OB＋TB）的平均分别为 0.662 与 0.663，因此（＋OB）在平均意义上最优。但例外必须指出，ENST 总体单行以 Vanilla 的 0.645 最高，高于（＋OB）的 0.640，说明音色回归带来的谱模糊在该集抵消了起始锐化收益。

声学侧的权衡与转录侧解耦，Vanilla 重建误差最低而分布与转录并非最好，加入辅助分支后潜空间向任务特征正则化，梅尔重建误差上升但分布相似度与起始可检测性变化。起始分支稳定增强冲击包络，音色分支用 7 维描述子做全局声学正则，维度仍为亮度、硬度、深度、粗糙度、轰鸣感、温暖感与锐度，全文译名统一，联合启用时在基础三类上分布最优，却在踩镲分布与平均转录上付出代价。

下图为对应同一乐句的 5 秒逐鼓件波形分析，横轴为时间，单位为秒，范围从 0 到 5，共 10 行子图按底鼓、军鼓、嗵鼓、踩镲、镲片各分 LarsNet 与 MSG-LD（＋OB）两行，上方彩色三角为预测起始，下方黑色虚线为参考事件。观察前应先区分蓝色底鼓的孤立瞬态与橙色军鼓的密集前奏，再看绿色嗵鼓的长延音与红色宽带纹理的连续包络。

[![原论文 Figure 3：Acoustic analysis of the separated stems for a 5-second excerpt corresponding to the pianoroll in…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e4bce193a8dc/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/e4bce193a8dc/figure-3.png)

*论文图 3：5 秒片段的逐鼓件波形与起始标记对比：上方彩色三角为预测起始，下方黑色虚线为参考事件（原论文 Figure 3）。*

该图显示底鼓两行预测三角与参考虚线基本重合，MSG-LD（＋OB）的军鼓瞬态更干净，静音段基线更平直，减少了跨鼓件泄漏触发的误报。嗵鼓两行均保留较长衰减但位置正确，踩镲与镲片行则暴露剩余困难，LarsNet 的镲片行出现多个无参考支撑的预测三角，MSG-LD（＋OB）的镲片行把能量压成单一长衰减，密集宽带事件的类间混淆与模糊依然存在。

### 高频截断、迭代延迟与宽带纹理的未验证边界

首要边界来自 16 kHz 采样与覆盖 30 Hz 到 8 kHz 的 64 维梅尔配置，计算量下降但可恢复的高频受限，踩镲与镲片恰好依赖高频瞬态与空气感。在此条件下测得的重建误差与分布差距不能直接外推到更高采样率或更高分辨率潜表示，换用音乐专用声码器或更宽频带后，宽带纹理的漏检与串扰结论可能发生变化，原文也把这些方向列为后续工作。

另一边界是迭代扩散采样的延迟，在单块 NVIDIA RTX 6000 Ada GPU 上生成 10 秒音频约需 25 秒，慢于端到端单遍转录系统的直接解码。论文没有报告 RTF（实时系数）、显存占用与流式延迟，面向实时制作与现场演出的可用性仍需另行验证。训练采用批量 3 与 AdamW 优化器，基础学习率为 \(3 \times 10^{-5}\)，采样步数与温度等细节在所给材料中没有展开，复现时以原文给出的配置为准。

#### 上游误差与压缩瓶颈

上游误差的鲁棒性同样未被训练覆盖，分离器训练只见干净鼓混合与孤立鼓件，推理却先经固定前端分离全曲，鼓占优信号中的残留人声与和声失真在训练中不存在。变分自编码器与声码器沿用原骨干配置以隔离鼓件条件与辅助目标的影响，可训练去噪网络约 305.17M 参数，变分自编码器主干约 128.12M 参数在训练中冻结，起始与音色辅助头仅在训练中存在并在推理时舍去，因而波形相位与宽带细节的瓶颈也被完整继承，嗵鼓延音与镲片串扰的改善更多来自起始锐化而非带宽扩展。

宽带重叠仍是主要难点，踩镲密集段与镲片延音互相掩蔽，潜压缩容易模糊快速起振并造成跨类混淆，直接预测在处理完整混合中的密集宽带时仍有优势。评测流程把检测器配置固定在训练划分上选定后再冻结应用于两个测试集，因而报告差异主要反映分轨质量与起始可检测性，而非针对测试集的调参收益。论文没有报告方差与置信区间，总体结论需结合逐组例外来理解。

#### 复现前提与选型建议

论文正文留了代码仓库与演示页的链接，读者可以自行打开试听分轨效果，重点对比底鼓与军鼓骨干的干净度以及踩镲密集段的完整度。按所给材料的标注方式，这两个链接属于第三方转述记录且当前可以打开，这只能说明链接可达，不能据此认定作者权重已经公开或系统可以直接运行。复现前仍需核对仓库内实际文件是否包含权重与运行说明，所给材料未见附录。

工程选型上，若目标是可编辑鼓组加可靠节奏骨干，带起始分支的潜扩散变体在两套测试集的平均转录上表现更均衡，若目标是基础鼓件的分布相似度，联合起始与音色约束的变体在底鼓与军鼓上更优，若目标是密集宽带纹理的完整转录，直接预测仍有优势。具体选择仍需结合采样延迟与高频损失来权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频重采样至 16 kHz 单声道，汉恩窗短时傅里叶变换，FFT 点数 1024，跳长 160 采样即 10 ms，64 通梅尔滤波器组覆盖 30 Hz 至 8 kHz，训练按 10.24 秒切片，辅助起始目标帧率为 100 Hz
- **训练与评测数据**：训练用 StemGMD 合成鼓多轨逾 1,200 小时加 IDMT-SMT-Drums 真实录音 2.1 小时，评测用 MDB Drums 按 MIREX 2017 对半划分保留 11 首测试与 ENST-Drums 官方划分，MDB 训练划分仅用于起始检测调参
- **算力与训练耗时**：单张 NVIDIA RTX 6000 Ada Generation GPU，批大小为 3，其余骨干优化器与噪声表沿用 MSG-LD 原配置
- **核心超参数与配置**：AdamW 优化器，基础学习率 3 × 10-5，可训练去噪网络 305.17M 参数，冻结变分自编码器 128.12M 参数，起始头 0.145M 与音色头 0.033M 仅训练时存在，λon 为 0.05 经前 2,000 步线性预热，λtim 为 0.5
- **推理速度与部署开销**：迭代扩散采样约 25 秒生成 10 秒音频，显著慢于单遍端到端模型，16 kHz 设置降低算量但限制高频恢复
- **开源产物与协议状态**：论文正文给出代码链接与演示页链接，第三方检查显示两个链接当前返回 200，但本次核验归属为第三方提及，未能确认为作者资源已公开，是否可直接运行需以链接内说明为准
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Vanilla 的 mel-MSE 总体 1.88 大幅低于 LarsNet 的 5.17，且 MSG-LD(+OB)的 FAD 平均 0.33 为五者最低并低于 Vanilla 的 0.41。

- 核心优势：MDB 上 MSG-LD(+OB)的 kick 事件 F1 为 0.931 高于 ADTOF 的 0.851，snare 为 0.760 高于 ADTOF 的 0.752，且总体 F1 对 LarsNet 有 p<0.01 显著改善。

- 主要短板：hi-hats 子组上 Vanilla 的 FAD 为 0.35 最优，+OB 为 0.38、+TB 为 0.50、+OB+TB 为 0.48 均退化，构成明确短板行。

- 主要短板：ENST 总体 F1 上 Vanilla 为 0.645 高于 MSG-LD(+OB)的 0.640，双集平均增益微弱且并非两集一致，跨集泛化存在代价。

- 主要短板：迭代采样在单张 RTX 6000 Ada 上生成 10 秒样本约需 25 秒且限 16 kHz 单声道，高频恢复与推理效率受限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
