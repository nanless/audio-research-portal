---
title: "LeanTTS: Compact Zero-Shot Text-to-Speech for Real-Time Streaming"
date: 2026-12-24
draft: false
tags: [文本到语音, 流匹配, 一致性模型与少步蒸馏, 零样本, 流式处理]
categories: [论文速递]
description: "LeanTTS 用分块因果流匹配、独立参考引导与两阶段少步蒸馏，在 CPU 上以低于 1 的流式实时因子换取领先的说话人相似度，同时承担转写误差、长语音音色衰减和参考注册成本。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38755"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "LeanTTS 如何在 CPU 上兼顾流式首音延迟与零样本音色保持"
paper_digest_original_title: "LeanTTS: Compact Zero-Shot Text-to-Speech for Real-Time Streaming"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38755v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38755v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38755v1.pdf"
paper_digest_version_manifest_sha256: "1ba5c46e70faa88f6113bbd7c52f359bff65ab3aa60bfeb8523cac26c47b90c8"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"setting","id":"setting.zero-shot","label":"零样本"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "LeanTTS 用分块因果流匹配、独立参考引导与两阶段少步蒸馏，在 CPU 上以低于 1 的流式实时因子换取领先的说话人相似度，同时承担转写误差、长语音音色衰减和参考注册成本。"
paper_digest_reader_sections: [{"heading":"实时零样本合成把首音等待、持续吞吐与未见说话人保持绑在一起","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"参考声学前缀、文本特征与分块速度场在同一个生成器中汇合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒波形如何变成 25 个 64 维潜变量并进入分块流匹配","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"参考引导稳定说话人，两阶段蒸馏把有引导教师压到四步单分支学生","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"Seed-TTS 两语种主结果：相似度领先与转写准确率代价并存","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"CPU 流式计时：聚合实时因子、首音分位数与参考注册成本","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融显示参考引导、采样步数与续接块长度各自交换了什么","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"质量代价、长语音漂移与复现边界决定四步学生的适用场景","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China"],"name":"Xin Jin"},{"affiliations":["Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China"],"name":"Biao Liu"},{"affiliations":["Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China"],"name":"Haoyuan Xie"},{"affiliations":["Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China"],"name":"Zengqiang Shang"},{"affiliations":["Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China"],"name":"Pengyuan Zhang"}]
paper_digest_abstract_sha256: "0fe79e9fe30b99e7d218b163b71ec5ad000685b137be23dbfc24748a657c6fbe"
paper_digest_sidecars: {"citation.bib":{"sha256":"5dab1e2077b0352b62aac72e0f476e55765813238c53fbba9f6e681b990d47db","url":"/audio-research-portal/client/papers/2026-12-24/2612-38755/citation.bib"},"citation.json":{"sha256":"89b1e83c14327ef3987d042eeb80e258010644a0388cc7f1103f4ab399350396","url":"/audio-research-portal/client/papers/2026-12-24/2612-38755/citation.json"},"citation.ris":{"sha256":"3625edc62389480928beedc435e2d2e8b58834c827c772586a1d61194d248e8a","url":"/audio-research-portal/client/papers/2026-12-24/2612-38755/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"252d359fdb6a90e47625914017bf11ecc1897a166df09310793b777f3efdf540","url":"/audio-research-portal/client/papers/2026-12-24/2612-38755/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a01e6cb88f1eedb5b4178afc5fa05b4386dc159d3dc5f557128a1601826be1ac"
paper_digest_api_reader_plan_sha256: "1e982abfbbf201308b689bf08c36684cfede1d2682e009fa9e6c2f8bdbc514ad"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "76d2d27a33d14b24a7b9982e3de2caf194f16128d0c53f829641943f1f542719"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "15e695052cad56612b0c69727ec4669e66246dbd20f74848034f2a3f3b156347"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4a5476a33dee2561a4d65c65ecfc71911e49dbf1d2f66521efa7de6b50609a11"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b5cf2c48bee8eed5529b78d1c84d76a305ecbc2d4f8a4413705746fbb4e0af18"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 LeanTTS 如何在 CPU 上兼顾流式首音延迟与零样本音色保持

> 英文题目：*[LeanTTS: Compact Zero-Shot Text-to-Speech for Real-Time Streaming](https://arxiv.org/abs/2612.38755v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)
- **研究条件**：[零样本](/audio-research-portal/papers/?concept=setting.zero-shot)；[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.0/10 | 技术严谨 7.3/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 6.7/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 7.2/10


## 👥 作者与机构

- Xin Jin：Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China
- Biao Liu：Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China
- Haoyuan Xie：Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China
- Zengqiang Shang：Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China
- Pengyuan Zhang：Key Laboratory of Speech Acoustics and Content Understanding, Institute of Acoustics, Chinese Academy of Sciences, China

## 📌 核心摘要

**问题与瓶颈：** 零样本流式文本到语音（Text-to-Speech，TTS）需要在完整目标文本于请求开始即可得的设定下，根据一段未见说话人的短参考录音合成英语或普通话语音，并同时控制首次播放时延、持续生成速度与音色一致性。现有紧凑系统必须面对逐块生成中的历史误差传播、短首块带来的启动约束以及每块采样步数的计算上限；论文同时以英语词错率（WER，↓）、普通话字错率（CER，↓）、说话人相似度（SIM，↑）和 CPU 实时因子（RTF，↓）检验这些取舍，并指出直接减少采样步数会使转录错误明显上升。

**核心思路与架构：** LeanTTS 以 58M 参数的流生成器在连续潜空间逐块生成语音，使用分块因果注意力让当前块内帧联合求解、历史块保持可见，并以较短首块与较长后续块平衡启动时延和吞吐。冻结的 RedAE 编解码器把 24 kHz 波形映射为 25 Hz、64 维连续潜变量；由 4 个 ConvNeXt V2 块组成的文本编码器拼接参考转写和目标文本，参数量为 6.1M。生成器通过多模态扩散 Transformer 联合文本与声学流，并分别用引导尺度控制文本和原始参考录音的作用，生成历史在各引导分支中固定。四步学生先拟合教师轨迹，再以分布匹配蒸馏处理自身四步滚动样本，推理时每步只做一次全条件速度预测。

**关键实验与核心代价：** 在 Seed-TTS Eval 的标准英语 1,088 条和普通话 2,020 条提示上，各系统接收同一参考音频与目标文本（MOSS-TTS-Nano 仅以参考音频为条件）；与转录错误最低的 Audio8-TTS Preview 相比，8 步流式 LeanTTS 的英语 WER 为 2.86% 对 1.82%、普通话 CER 为 2.74% 对 1.35%，转录准确度较低，但其 SIM 为 0.607 和 0.702，高于四个紧凑基线的最高值 0.566 和 0.680。Seed-Hard 的 400 条挑战性普通话提示上，其 8 步流式 CER 为 12.90%，比 Audio8 的 13.54% 低 0.64 个百分点，但配对 95% 置信区间 [-1.15, 2.38] 跨零；表 1 还列出 25 步离线模型 12.04%，与正文“12.90% 为最低观测 CER”的字面表述不一致，原文未解释。在排除参考注册的四核 CPU、批次大小 1、PyTorch FP32 测速中，8 步流式 RTF 0.669 低于四个基线的 0.715、1.066、1.516 和 6.339；中位首次音频时延 467 ms 高于 MOSS-TTS-Nano 的 234 ms，但后者首块仅有 80 ms 可播音频且 RTF 为 1.516。相同测速与流式设置下，相比 8 步教师，四步分布匹配蒸馏（DMD）学生将 RTF 从 0.669 降至 0.274、中位首次音频时延从 467 ms 降至 199 ms、生成器计算量从 141.43 降至 34.60 GFLOPs/s 音频，代价是英语 WER 从 2.86% 升至 3.64%、普通话 CER 从 2.74% 升至 3.48%，SIM 从 0.607 和 0.702 降至 0.591 和 0.690。8 步参考引导消融中，引导尺度从 0 增至 2 时，两语 SIM 由 0.477 和 0.606 升到 0.607 和 0.702，WER/CER 也由 2.34%/2.22% 升到 2.86%/2.74%，显示音色相似度与转录准确度的权衡。

**适用边界与深读导览：** 上述结论主要适用于英语和普通话、请求开始时目标文本完整可得且 LeanTTS 另接收参考转写的场景；默认流式调度为首块 8 个潜帧（320 ms）、后续块最大 32 个潜帧（1.28 s）。吞吐结论以参考音频预先注册、同一四核 CPU、批次大小 1 下计时为前提（LeanTTS 用 PyTorch FP32，基线用官方 CPU 配置），质量评测的参考与续生语音合计不超过 30 s。超过 30 s、边录边给文本、远场噪声或重叠说话人场景尚未验证；后续块增至 64 帧时 RTF 虽降至 0.477，但英语 WER 与普通话 CER 分别比 32 帧高 2.21 和 2.84 个百分点，显示提速伴随转录退化，且可见证据未呈现人工听测或自然度代理分数。深读可按需核查块长对启动时延、吞吐与转录错误的取舍，参考引导在 SIM 与准确度间的权衡，以及轨迹预热与分布匹配分别恢复哪些指标。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/HojoAI/Hojo-TTS-Light> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 实时零样本合成把首音等待、持续吞吐与未见说话人保持绑在一起

零样本语音合成面对训练中从未出现的说话人：请求开始时给出完整目标文本和一小段参考录音，系统要把文本读成该录音的音色，兼顾可懂度，并立即开始播放、持续供得上。LeanTTS 研究英语和普通话，推理目标是 CPU；它把输出建模为连续声学潜变量的分块延续，逐块生成再解码成波形。参考录音在这里作为条件输入，与目标文本一起决定生成结果，系统直接从文本与参考合成，跳过了说话人检索与后处理混音步骤。

实时性有两个不同约束。首块必须生成完才能解码并开始播放，所以首块越长，首音等待越久；后续每次覆盖的帧越多，块边界、注意力上下文与解码调用越少，持续吞吐通常越好。生成当前块时只利用参考录音以及已经完成的块，未来声学帧由因果掩码隔离；块太长还会让一个采样跨度覆盖更多文本，增加对齐难度。短首块压低启动延迟，长续块控制单位音频的固定开销，二者需要分别报告，单用实时因子（RTF）会遗漏启动约束。

说话人保持还受历史误差影响。已生成声学块会成为后续块的上下文，早期偏差可能在连续生成中传播；训练只让模型看完全干净的历史，推理时的自生成误差就会造成分布不一致。参考录音需要在不断增长的生成历史旁保持独立作用，在历史增长时仍能影响后续块。LeanTTS 因此把参考潜变量与生成块都放在同一连续表示中，用分块因果注意力控制谁能读谁，并显式拆开文本引导与参考引导。

已有路线各有侧重点。VALL-E 一类方法在离散语音码元上做自回归语言建模，Voicebox 使用流匹配生成连续语音特征；Pocket TTS 用自回归骨干配一个流头逐帧生成潜变量，LiveSpeech 把离散码元预测按块分组以流式回放，CosyVoice 2 则用块感知的因果流匹配把语音词元映射成声学特征。论文的差别在于让流匹配生成器本身一次联合生成相邻多帧连续潜变量，完成一块后立即解码，并把该块潜变量加入历史。

评测同时看启动与持续能力。论文把首个 PCM 块的等待记作首音时延（TTFA），同时报告首块持续时间以及请求级中位数和 95 百分位；把累计合成耗时除以累计交付音频时长得到 RTF，RTF < 1 表示整段平均生成快于播放。前者约束启动，后者约束能否追上播放；再配英语词错误率（WER）、普通话字错误率（CER）和说话人相似度（SIM），才能看到速度、内容准确性与音色保持三者交换。需要强调，SIM 是神经说话人嵌入的余弦值，WER/CER 来自自动识别，两者衡量的是嵌入与转写，人工听测自然度需另行验证。

### 参考声学前缀、文本特征与分块速度场在同一个生成器中汇合

LeanTTS 的主体是 58.0M（58,000,000）参数的生成器和 6.1M（6,100,000）参数的文本编码器，另有冻结的 RedAE 音频编解码器。RedAE 编码器把 24 kHz 参考波形变成 25 Hz、64 维连续潜变量前缀，解码器再把新生成的潜变量还原为波形。文本侧把参考文本与目标文本拼接，交给 4 个 ConvNeXt V2 块，直接处理英语字符和普通话字符。参考录音与生成语音因此共享同一时间栅格，参考声学前缀可以逐帧参与后续块的预测。

在联合阶段，多模态扩散变换器（MMDiT）的联合块让声学查询读取有效文本词元与声学上下文；随后声学块只处理声学流，最后由速度头输出与目标潜变量同形的速度场。每个块的声学条件还包含池化后的文本上下文、该块统一的流时间和参考加续接的总时长。文本查询的可见范围限定在文本列，声学查询则可注意文本、参考、当前块和更早块，未来块由掩码隔离。完整目标文本始终可作为语言上下文，未来帧留在掩码之外。

下面三幅子图把模型结构、训练与流式推理的差别，以及查询与键的可见范围放在一起；绿色代表参考前缀，黄色代表含噪续段，紫色代表已完成块，灰色代表尚未生成的未来块。三部分对应同一生成流程的不同阶段与视角，读图时关注当前块是否已经固定为历史。

![原论文 Figure 1：(a) The MMDiT combines text features and acoustic latents to predict a velocity field.](/audio-research-portal/images/papers/2612.38755/figure-1-89567ead945caf2d.png)

*论文图 1：三段式架构、训练与流式推理及分块因果注意力掩码示意（原论文 Figure 1）。*

左侧结构显示文本特征与参考或含噪声学潜变量先进入联合变换器块，再经过声学变换器块到速度头。右上的训练与流式推理面板中，训练路径用干净前缀接一段含噪续段，虚线是随机块界；推理路径在参考与已完成块之后，对当前块做欧拉积分并立即送入 RedAE 解码。右下的注意力矩阵按查询与键分成文本、参考及编号块：文本查询只落在文本列，参考查询可见文本与参考，当前块的声学行可见文本、参考、自身块和更早块，对角块允许同一当前块内各帧互相读取。

与逐帧自回归方案相比，LeanTTS 在每个当前块内让多帧共享一次块级时间并联合预测速度，块间保持严格向前；完整文本经联合块持续参与，文本查询的可见范围限定在文本列。参考录音以潜变量前缀进入注意力，在生成过程中直接参与条件计算，区别于最近说话人检索和末端音色融合。由此，参考、文本和生成历史三者的作用可在同一生成器中分别接受引导与消融。

### 一秒波形如何变成 25 个 64 维潜变量并进入分块流匹配

#### 从 1 秒波形到分块张量

以下按 1 秒长度作一次形状演算（教学算例），仅用于说明张量变化。1 秒参考录音在 24 kHz 下是 24,000 个采样点，经 RedAE 编码成 25 个 × 64 维连续潜变量；若干净目标片段也长 1 秒，其潜变量同样是 25 × 64。文本侧的字符数、文本特征维度以及变换器隐藏维度原文未披露，正文以符号保留这些维度。目标文本与参考文本拼接后由 4 个 ConvNeXt V2 块编码，每个有效字符对应一个文本词元供声学查询读取。

流式推理先把前 8 个潜变量帧作为一个块，即 320 ms；按这个教学算例，剩余 17 帧可作为一个不超过 32 帧的续块。对当前块，模型输出同形的潜变量速度，经若干步积分得到当前块；完成后把它从“当前” 变为“历史”，送 RedAE 只解码新增帧并把音频返回播放。参考前缀始终保留，后续实际块长至多 32 帧；蒸馏教师离线模式首块最多可用 32 帧。隐藏通道、注意力头数和文本长度上界同样未披露，参数量与这些配置之间缺少唯一对应关系。

#### 训练正向插值与推理反向积分

每块训练时只取一个流时间 \(t_b\)，把高斯噪声与干净块按 \(z_b(t_b)=(1-t_b)\epsilon_b+t_b x_b\) 插值，并令网络回归目标速度 \(u_b=x_b-\epsilon_b\)。这条线性路径的速度保持恒定，因而均方误差的目标简单，网络只需根据含噪状态、文本、参考和历史估计指向干净端的方向。时间为 0 是噪声端，为 1 是干净端；块内所有帧共享同一个 \(t_b\)，块与块可有独立时间，所以普通训练中可见的更早目标块也常是含噪的，模型因此见过不完美历史。

连续训练时，论文另从同一话语切出一条边界，把前缀保持在 \(t=1\) 的干净状态，只在后面的帧算损失；推理时编码后的参考录音就承担这个干净前缀。真正采样从 \(t=0\) 的噪声块出发，按欧拉步 \(z_b(t_{k+1})=z_b(t_k)+(t_{k+1}-t_k)\bar v_b(t_k)\) 从 0 积分到 1，每得到一个完整块就固定为 \(t=1\) 的历史。训练是在噪声与干净块之间做前向插值并回归速度，推理是沿相反时间方向做去噪积分，二者对应相反的时间行程；8 步与 4 步只是在同一目标上采用不同粗细的积分网格。

#### 分块因果注意力与边界条件

设帧 \(i\) 属于块 \(b(i)\)，声学查询 \(i\) 可以读取声学键 \(j\) 的条件是 \(b(j)\le b(i)\)。等号允许当前块内各帧互相读取，严格小于的部分暴露已生成历史，大于的部分由掩码挡住；文本查询只读取有效文本词元。训练时在每一帧以 0.15 的概率放一个随机块界，让模型见到不同长度组合，覆盖固定 8 帧首块和 32 帧续块之外的长短变化。推理采样更新当前块时，参考与已完成块固定在 \(t=1\)，只改变当前块状态；参考录音始终保留，声学侧也保持因果，未来音频由掩码隔离。

### 参考引导稳定说话人，两阶段蒸馏把有引导教师压到四步单分支学生

初始生成阶段，RedAE 冻结并预先计算声学潜变量，文本编码器与 58.0M 生成器在 Emilia 的英语和普通话部分联合训练。优化器为 AdamW，峰值学习率 \(10^{-4}\)，2,000 步预热后余弦衰减；批次按话语长度分组，填充后的潜变量帧数上限为 40,000。论文报告训练在单张 NVIDIA A100 80 GB PCIe GPU 上完成，并对 800,000 次更新处的指数移动平均（EMA）权重做评测；训练总时长、语料小时数和温度均未披露，这些字段保持空缺。

#### 文本与参考分开引导

推理时若只调用一次带全部条件的网络，参考录音的影响容易被已生成历史稀释。训练因此随机丢掉文本条件（概率 0.2），并在续接任务中独立把干净前缀的归一化潜变量置零（概率 0.3），得到全条件速度 \(v_{\mathrm{both}}\)、去文本速度 \(v_{-T}\) 与去参考速度 \(v_{-R}\)。三者共享同一含噪当前块和生成历史，组合成 \(v_{\mathrm{guided}}=v_{\mathrm{both}}+(s_T-1)(v_{\mathrm{both}}-v_{-T})+s_R(v_{\mathrm{both}}-v_{-R})\)，其中论文取 \(s_T=5\)、\(s_R=2\)。

式中前一项保留全条件预测，第二项放大“有文本与无文本” 的差，第三项加入“有参考与无参考” 的差；调大 \(s_T\) 更强调文本一致性，调大 \(s_R\) 更强调原始参考音色。由于参考被置零时生成历史仍被保留，第三项专门衡量参考录音本身的贡献，保持更早块固定为同一背景。推理保持生成历史固定，所以参考项在后续块中持续指向原始录音，与最近生成片段保持区分。

#### 轨迹预热与分布匹配两阶段

少步学生从 800,000 次更新的 EMA 教师起步，教师、文本编码器与音频编解码器冻结。轨迹预热阶段，教师用 25 步有引导采样路径，学生要把每步预测速度回归到与 4 步网格相邻的教师端点差除以 \(\Delta t=1/4\)；若起点来自学生自己的积分，教师就从该起点重新积分，且部分更早块替换成学生已完成的块，让学生训练时就见到推理会遇到的自生成历史。

分布匹配蒸馏（DMD）进一步从 4 步学生的整段输出 \(\tilde x\) 构造再含噪样本 \(z_t=(1-t)\epsilon+t\tilde x\)，其中 \(t\sim U(0.05,0.95)\)，参考和更早块保持干净。冻结的有引导教师与一个辅助速度模型接收同一含噪状态、流时间、文本、时长、参考和历史，分别给出 \(\hat x_j=z_t+(1-t)v_j\)；两者差 \(\hat x_A-\hat x_T\) 除以按话语和潜变量通道平均的教师偏差 \(d\)（下界 \(10^{-4}\)）形成方向 \(g\)。学生把自身输出拟合到经过停止梯度处理的 \(\tilde x-g\)，从而把教师与辅助分布之差回传到生成器。每次学生更新配 5 次辅助更新，4 个欧拉步全在正向链路中运行，但只对最后 2 步求梯度。

初始训练、轨迹预热与 DMD 是三个连续阶段，部署时只保留 4 步学生生成器。每个欧拉步只需一次全条件预测，省去了 3 个引导分支的逐次调用；文本编码器和 RedAE 仍冻结。教师 8 步与 25 步的差别只是评测采样预算；轨迹预热用 25 步教师，是为了给学生提供更细的引导终点。

### Seed-TTS 两语种主结果：相似度领先与转写准确率代价并存

质量主实验使用 Seed-TTS Eval 的标准英语子集 1,088 条提示和普通话子集 2,020 条提示，Seed-Hard 再给 400 条普通话困难提示。所有系统收到相同参考音频和目标文本；在参考侧，MOSS-TTS-Nano 只用参考音频，其余模型还收到该参考的文本转录。英语 WER 由 Whisper large-v3 识别后取每条话语错误率的均值，普通话 CER 由 Paraformer-zh 同法计算；SIM 是参考语音与合成语音在 WavLM-Large 加 ECAPA-TDNN 头提取嵌入后的余弦相似度，也按话语取均值。多块输出先拼接再评分。目标时长由参考语速与文本长度估计，英语按词、普通话按字，参考加续接的总时长限制在 \(\le 30\) s；这是评测时采用的时长估计策略。

下表把参数量、三套子集的转写错误与说话人相似度放在同一比较中；参数列是主体规模近似值且不含音频编解码器，论文正文另报生成器 58.0M、文本编码器 6.1M，表中的 60 与这两个分项按各自口径分别报告。每行模型都在同一子集与同一参考条件下评分，WER/CER 向下箭头表示越低越好，SIM 向上箭头表示越高越好，跨子集数值因语言不同只作各自列内比较。

| System | Params (M) | Seed-EN WER (%) ↓ | SIM ↑ | Seed-ZH CER (%) ↓ | Seed-ZH SIM ↑ | Seed-Hard CER (%) ↓ | SIM ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| M5-TTS | 50 | 3.11 | 0.530 | 1.39 | 0.644 | 14.93 | 0.580 |
| MOSS-TTS-Nano | 100 | 5.58 | 0.457 | 4.52 | 0.613 | 17.07 | 0.592 |
| Hojo-TTS-Light | 80 | 2.67 | 0.162 | 1.88 | 0.379 | 15.68 | 0.343 |
| Audio8-TTS Preview | 170 | 1.82 | 0.566 | 1.35 | 0.680 | 13.54 | 0.631 |
| LeanTTS (25-step offline) | 60 | 2.15 | 0.610 | 2.42 | 0.703 | 12.04 | 0.649 |
| LeanTTS (8-step streaming) | 60 | 2.86 | 0.607 | 2.74 | 0.702 | 12.90 | 0.643 |
| LeanTTS (4-step DMD) | 60 | 3.64 | 0.591 | 3.48 | 0.690 | 15.82 | 0.636 |

标准英语和普通话语集上，8 步流式 LeanTTS 的 SIM 为 0.607 和 0.702，四步 DMD 为 0.591 和 0.690，均高于表中四个基线的最高值 0.566 与 0.680；25 步离线版本进一步到 0.610 与 0.703。转写准确性方面，Audio8-TTS Preview 在标准英语与普通话上分别以 1.82% WER 和 1.35% CER 居首，LeanTTS 8 步为 2.86% 和 2.74%；论文的强项是音色保持与实时吞吐的组合，内容指标上的领先属于 Audio8-TTS Preview。

Seed-Hard 上 25 步离线 LeanTTS 的 12.04% CER 最低，8 步流式的 12.90% 比四个基线中 CER 最低（最优）的 Audio8-TTS Preview 的 13.54% 低 0.64 个百分点，原文给的配对 95% 置信区间 \([-1.15, 2.38]\) 包含 0，点估计优势仍需保留这一区间信息。4 步 DMD 在 Seed-Hard 的 15.82% CER 高于 25 步与 8 步 LeanTTS，也高于 M5-TTS 的 14.93% 和 Hojo-TTS-Light 的 15.68%，压步数的转写代价在困难音上更大。Seed-Hard 的 200 条绕口令上，LeanTTS 8 步为 14.65% CER，对 M5-TTS 的 17.21%；其余 200 条为 11.14% 对 12.66%，原文指出总体差距在绕口令上更大。上述均为自动指标，论文未报告人工 MOS/CMOS、听测人数或置信区间，自然度与主观偏好仍需人工听测验证。

### CPU 流式计时：聚合实时因子、首音分位数与参考注册成本

CPU 计时统一在批大小 1、同一颗 Intel Xeon 6326（2.90 GHz）上的 4 个物理核心进行；LeanTTS 用 PyTorch 单精度浮点（FP32），基线用各自官方 CPU 配置。共 77 条英语与 32 条普通话请求，先做 5 次预热，再测同一批请求。主计时从参考注册完成后开始，注册包括参考音频加载、重采样和可复用的音色特征提取；括号内数字把注册也计入。两者都含目标相关处理与生成。RTF 按“到最后一块 PCM 的总实测时间 ÷ 总交付音频时长” 聚合计算，长音频请求按交付时长占更大权重；TTFA 的中位数与 95 百分位取请求级分位数。配对差值用按语言分层的 10,000 次自助重采样给出 95% 百分位置信区间。

下表列出各系统的聚合 RTF、TTFA 中位数与 95 百分位，以及中位首块可播放时长；RTF 列的主值不计参考注册，括号是计入注册的同一系统。RTF 与 TTFA 越低越好，首块时长用来解释等待与可播放音频的折中；破折号或空白表示原文未报告该项，保持缺失标记。

| System | RTF ↓ | TTFA ↓ p50 | TTFA ↓ p95 | 1st chunk |
| --- | --- | --- | --- | --- |
| M5-TTS | 1.066 | 548 | 587 | 220 |
|  | (1.140) | (895) | (1,038) |  |
| MOSS-TTS-Nano | 1.516 | 234 | 277 | 80 |
|  | (1.563) | (497) | (717) |  |
| Hojo-TTS-Light | 0.715 | — | — | — |
|  | (0.957) |  |  |  |
| Audio8-TTS Preview | 6.339 | 4,700 | 5,797 | 511 |
|  | (6.766) | (6,613) | (8,592) |  |
| LeanTTS (8-step) | 0.669 | 467 | 525 | 320 |
|  | (0.742) | (833) | (1,065) |  |
| LeanTTS (DMD) | 0.274 | 199 | 216 | 320 |
|  | (0.344) | (548) | (714) |  |

不计参考注册时，8 步 LeanTTS 的聚合 RTF 为 0.669，低于 M5-TTS 的 1.066、MOSS-TTS-Nano 的 1.516、Hojo-TTS-Light 的 0.715 和 Audio8-TTS Preview 的 6.339；计入注册后为 0.742，仍低于四个基线对应的 1.140、1.563、0.957 和 6.766。四步 DMD 把 RTF 降到 0.274（计入注册 0.344），首块仍为 320 ms；它的 TTFA 中位数 199 ms 比 8 步的 467 ms 少 268 ms，95 百分位从 525 ms 降到 216 ms。

MOSS-TTS-Nano 的基线 TTFA 中位数 234 ms 比 8 步 LeanTTS 更短，中位首块只有 80 ms，但 RTF 1.516 大于 1，持续生成慢于播放；LeanTTS 首块等到 320 ms，却一次带回 4 倍的可播放音频。Hojo-TTS-Light 的 TTFA 项未报告，首音排序中缺少对应数值。参考注册会带来额外等待：8 步 LeanTTS 计入注册后 TTFA 中位数从 467 ms 变为 833 ms、RTF 从 0.669 变 0.742；DMD 则从 199 ms 变 548 ms、RTF 从 0.274 变 0.344。若每次新请求都重新注册，DMD 的低采样步数主要压低生成阶段，首音等待还包含特征提取；原文未说明同一参考能否跨请求完全复用，部署口径需要区分预先登记与每请求登记。

#### 续接块长度与实时边界

前面的主结果固定首块 8 帧、后续最多 32 帧。为看续块长度本身的作用，原文在 800,000 次更新的 8 步教师上固定首块为 8 帧，把续块取 8、16、32、64 个潜变量帧，对同一 109 条请求计时并评分完整 Seed-EN 与 Seed-ZH 子集。

下面两幅曲线都以不计参考注册的 CPU 实时因子为横轴，左图是英语 WER，右图是普通话 CER，并标出续块长度；越靠左越快，越靠下识别错误越少。虚线置于 RTF 等于 1 的位置，菱形代表默认设置，各点都固定首块为 8 帧、每块 8 步，因此横轴变化只来自续接块长度。

![原论文 Figure 3：CPU speed excluding reference registration and transcription accuracy by continuation chunk…](/audio-research-portal/images/papers/2612.38755/figure-3-3ad56aa0d7144501.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 3）

*论文图 3：不同续接潜变量块长度下 CPU 实时因子与英中错误率的关系（原论文 Figure 3）。*

续块从 16 增到 32 帧时，横轴点由 RTF 1.060 左移到 0.669，累计降幅 36.9%；继续到 64 帧可到 0.477，但相对 32 帧的 WER 与 CER 分别上升 2.21 与 2.84 个百分点，配对 95% 置信区间为 \([1.66, 2.81]\) 和 \([2.54, 3.14]\) 个百分点。32 帧因此是在 RTF < 1 的设置中错误率最低的；16 帧与 8 帧位于虚线右侧，错误率更低但慢于实时播放。

首块固定使 TTFA 中位数在各续块设置间保持在 454–470 ms；英语 SIM 在 0.6045–0.6074 间变化，普通话 SIM 从 8 到 32 帧上升 0.0085、到 64 帧变化很小。更长的块减少刷新次数并提高吞吐，代价是一次要对齐更长的文本跨度；错误增加来自续块变长，首块长度在这一组比较中保持固定。

### 消融显示参考引导、采样步数与续接块长度各自交换了什么

#### 采样步数与生成模式

在同一声学检查点上比较每块 25 步与 8 步，以及离线与流式两种调度，可把“少采样” 和“短首块、边生成边解码” 分开看。两种模式沿用同一分块因果注意力规则，差异在首块长度和解码时机；下图分三列对应三套子集，上排是 WER/CER，下排是 SIM，实线圆点为离线，虚线方块为流式，横轴左端 25 步、右端 8 步。

![原论文 Figure 2：Effect of sampling steps and generation mode on synthesis quality.](/audio-research-portal/images/papers/2612.38755/figure-2-3cd54006da272337.png)

*论文图 2：25 与 8 步采样及离线、流式模式在三套测试子集上的错误率与说话人相似度变化（原论文 Figure 2）。*

从 25 步减到 8 步时，三套子集的两条曲线在上排都向右上抬升，即转写错误上升，其中 Seed-Hard 的增幅最大，离线为 1.10 个百分点、流式为 1.09 个百分点，两种调度几乎相同。到了 8 步，3 种子集的离线与流式错误率之差，其配对 95% 置信区间都含 0，因此曲线高低只反映点估计，模式优势需要保留区间信息。每一行内各列纵轴跨度相等、上下限按数据集设定，因此只能读各自列内变化，三列曲线高度之间缺少同一标尺。

下排走势依子集而异：Seed-ZH 上流式相对离线在 25 步与 8 步分别低 0.0019 与 0.0022 SIM，8 步差的区间为 \([0.0005, 0.0039]\)；而该子集把步数从 25 减到 8 只改变不到 0.001 的 SIM。减少采样步对转写错误的影响更清楚，流式与离线的差别则主要落在部分数据集的首音与相似度上，可以按各自子集分别解读。

#### 参考引导尺度的显式交换

为检查参考条件，原文在 8 步流式模型上改变 \(s_R\)，并让所有引导分支共用同一份固定生成历史；即使 \(s_R=0\)，全条件分支仍带参考，因此得到的是附加参考引导项的尺度。

下表在 Seed-EN 与 Seed-ZH 上报告 \(s_R\) 取 0、1、2 时的 WER、CER 与 SIM；三个尺度共用同一固定生成历史与 8 步流式采样预算，属于同一模型的不同引导设置。错误率越低越好，相似度越高越好，读表时逐行看参考引导增大时两类指标怎样朝相反方向移动。

| sR | Seed-EN WER (%) ↓ | Seed-EN SIM ↑ | Seed-ZH CER (%) ↓ | SIM ↑ |
| --- | --- | --- | --- | --- |
| 0 | 2.34 | 0.477 | 2.22 | 0.606 |
| 1 | 2.73 | 0.565 | 2.54 | 0.669 |
| 2 | 2.86 | 0.607 | 2.74 | 0.702 |

随着 \(s_R\) 从 0 增到 2，英语 SIM 由 0.477 升到 0.607、普通话由 0.606 升到 0.702，而 WER 从 2.34% 升到 2.86%、CER 从 2.22% 升到 2.74%。从 0 到 1 已拿到约三分之二的相似度增益：英语增约 0.088，普通话增 0.063；从 1 到 2 再增相似度时，CER 上升 0.20 个百分点，其配对 95% 区间为 \([0.02, 0.38]\)。参考引导提高音色保持会牺牲部分转写准确，选择 \(s_R=2\) 是论文在该交换上的工作点，质量与准确率需要同时报告。

#### 少步蒸馏各阶段的恢复与剩余代价

直接把有引导教师从 8 步降到 4 步会大幅损害转写：原文报告 RTF 从 0.669 降到 0.469、TTFA 中位数从 467 ms 降到 326 ms，但英语 WER 与普通话 CER 分别上升 13.76 与 9.78 个百分点。轨迹预热把学生放在自生成历史上回归教师端点，约恢复直接减步所造成转写差距的 80%；不过英语 SIM 在该阶段只从 0.543 升到 0.547，说明只追速度轨迹对说话人相似度的恢复有限，还需要分布匹配阶段。

随后 2,000 次 DMD 更新把英语 WER 再降 2.01 个百分点、普通话 CER 再降 1.26 个百分点，配对 95% 区间分别为 \([1.46, 2.60]\) 与 \([0.96, 1.56]\)；SIM 再升 0.0442 与 0.0283。预热与 DMD 检查点都做 4 步且每步一次条件预测，生成计算量相同，RTF 0.272 与 0.274 也接近，因此这部分质量恢复来自训练与分布匹配，采样步数在两个检查点之间保持一致。相对 8 步教师，最终学生的 RTF 降 59.1%（区间 \([58.9, 59.3]\)%），TTFA 中位数降 268 ms（区间 \([263, 273]\) ms），生成器估计浮点计算量降 75.5%，但 WER 与 CER 仍分别高出不超过 0.78 与 0.74 个百分点，SIM 也略低。

每个块界还要从参考和已完成块重建注意力键值缓存与卷积上下文，这些刷新约占四步学生估计生成器计算量的 64%，并在欧拉步间复用；因此在相同块调度与缓存实现下，继续减少采样步至多只能触及剩余约 36% 的生成计算，吞吐优化已受到上下文刷新约束。

### 质量代价、长语音漂移与复现边界决定四步学生的适用场景

四步 DMD 的低 RTF 与低 TTFA 适合延迟敏感配置，它在 8 步教师基础上用转写误差上升和 SIM 下降换取速度；8 步模型保留最高 SIM，需要更高的流式计算。任务更重视音色和识别时可选 8 步，首音与持续吞吐优先时可选 4 步并接受前述质量代价。这个选择同时涉及参考引导强度、采样步数与输出时长。

#### 长语音中的相似度衰减与历史误差

长句的音色保持会随生成推进而变化。原文从 Seed-Hard 中取 164 条时长 \(\ge 15\) s 的话语，等分 3 段并对同一参考评分：在 8 步流式下，把 \(s_R\) 从 0 提到 2 可使最后三分之一的 SIM 提高 0.089，配对 95% 区间为 \([0.077, 0.101]\)，说明参考引导到句末仍有作用。可是 \(s_R=2\) 时，首段到末段的 SIM 仍分别由 0.6315 降到 0.4971（离线）、由 0.6257 降到 0.4971（流式）；两者“末段减首段” 之差在流式与离线间为 0.0057，区间 \([-0.0082, 0.0196]\) 含 0。参考引导抬高末段音色相似度，共享分块续接模型仍表现出随时间累积的衰减。

历史误差实验直接扰动已生成上下文。论文在 81 条时长 \(\ge 20\) s 的 Seed-Hard 话语中，于中点或中点后的第一个块界，对前 32 个历史潜变量帧加入高斯噪声，均方根分别为该块潜变量标准差的 0.25 与 0.50 倍，已播放音频保持不动。扰动点之后的整段 CER 相对对照分别上升 1.23 与 1.28 个百分点，SIM 下降 0.0012 与 0.0034；两种强度下，最后 3.84 s 窗口的转写差异都大于紧接着扰动后的前 3.84 s，符合误差经生成历史向后传播的解释。变化幅度较小，说明该检查点对测试扰动有一定容忍度；证据范围限于一个检查点与受控高斯噪声，这种容忍在多大程度上来自训练方法，需要按干净历史训练的匹配模型来分离。

#### 可复现范围与部署前提

论文的设定是请求开始时完整目标文本已可用，边说边识别的增量文本属于另一类场景。质量评测的时长由参考语速与文本长度估计，并把参考加续接限制在 \(\le 30\) s，更长文本、增量文本和时长预测失败尚未验证。CPU 结果对应 4 核、批大小 1、无并发条件，GPU、多路并发、网络抖动或不同 CPU 需要另行测量；RTF < 1 描述平均生成速度，逐块欠载仍要结合首块等待与块间抖动看。参考注册是否按会话复用尚未说明，每请求都注册时首音延迟会按计入注册的列显著上升。

质量方面，证据只有自动识别误差与神经嵌入相似度，人工 MOS/CMOS 听测、听众人数或置信区间尚未报告，码率、隐藏维度、温度或多种子方差也未报告；自然度、韵律、噪声或音色相似的主观上限需要主观听测。可复现状态也要分开看：论文脚注给出若干基线的官方发布地址，所给资源清单只确认 Hojo-TTS-Light 的第三方仓库当前可用；LeanTTS 作者代码、权重或训练数据下载地址未给出，所给材料也未见附录。方法路径与部分超参可读，LeanTTS 系统的开源状态与直接运行证据仍需另行核实，基线仓库针对的是基线系统，LeanTTS 复现需要作者实现或完整复现说明。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：参考波形采样率为 24 kHz；冻结 RedAE 将波形编码为 25 Hz、64 维连续潜变量，即每帧 40 ms，解码时把新增潜变量块还原为波形。流式首块 8 帧（320 ms），后续至多 32 帧（1.28 s）。原文未披露码率、音频前瞻窗口及独立解码时延。
- **训练与评测数据**：声学潜变量由冻结 RedAE 预计算，生成器与 4 个 ConvNeXt V2 文本编码器块在 Emilia 的英语和普通话部分联合训练。评测使用 Seed-TTS Eval 英语 1,088 条、普通话 2,020 条提示，以及额外 400 条 Seed-Hard 普通话困难提示。原文未披露训练语料时长与说话人数。
- **算力与训练耗时**：初始训练使用单张 NVIDIA A100 80 GB PCIe GPU。CPU 计时统一使用同一颗 Intel Xeon 6326（2.90 GHz）上的 4 个物理核心、批大小 1，先做 5 次预热；LeanTTS 以 PyTorch 单精度浮点（FP32）运行，基线使用各自官方 CPU 配置。训练总耗时未披露。
- **核心超参数与配置**：生成器 58.0M 参数、文本编码器 6.1M 参数；4 个 ConvNeXt V2 块，冻结 RedAE。AdamW 峰值学习率 0.0001、2,000 步预热、余弦衰减，批次按话语长度分组且填充潜变量帧上限 40,000，评测 800,000 次更新后的指数移动平均权重。训练随机块界概率 0.15，文本条件丢弃概率 0.2，续接干净前缀置零概率 0.3；文本与参考引导尺度分别为 5 和 2。学生用 4 个欧拉步，教师流式 8 步、离线 25 步。分布匹配蒸馏的流时间在 0.05 至 0.95 间均匀采样，每次学生更新配 5 次辅助更新，偏差下界为 0.0001；原文未披露隐藏维度与温度。
- **推理速度与部署开销**：CPU 流式 8 步的聚合实时因子为 0.669，计入参考注册为 0.742；首音时延中位数 467 ms、95 百分位 525 ms。四步 DMD 学生分别为 0.274、0.344、199 ms、216 ms。生成器估计浮点计算较 8 步教师下降 75.5%，块界缓存与卷积上下文刷新约占四步学生估计计算量的 64%，因此相同缓存实现下继续减步至多触及剩余约 36%。
- **开源产物与协议状态**：论文脚注列出 MOSS-TTS-Nano、Hojo-TTS-Light 与 Audio8-TTS Preview 的模型发布地址；所给资源清单只确认 Hojo-TTS-Light 属第三方且仓库当前可用。材料未给出 LeanTTS 作者代码、权重或数据下载地址，也没有证据表明 LeanTTS 系统可直接运行；不能把第三方基线仓库当作 LeanTTS 的复现资产。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.38755v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在明确硬件与批次下实测 CPU 流式 RTF/TTFA，8 步 RTF 0.669 低于四个紧凑基线的 0.715、1.066、1.516 和 6.339，DMD 学生进一步降至 0.274。

- 核心优势：8 步流式与 4 步 DMD 在标准英语/普通话子集上的 SIM 均高于四个基线，但转录准确度仍低于 Audio8-TTS Preview，不能宣称全指标领先。

- 核心优势：对采样步数、轨迹预热、分布匹配、参考引导尺度和后续块长给出直接对照与配对区间，能定位转录误差、音色相似度和速度之间的取舍。

- 主要短板：全部质量判断依赖 ASR 转写错误和说话人嵌入相似度，当前证据未包含人工主观听测或自然度、韵律与总体听感代理，不能由 SIM 和 RTF 外推听感质量。

- 主要短板：正文称 8 步流式 12.90% 为最低观测 CER，但表 1 的 25 步离线为 12.04%，且相对 Audio8 的配对区间跨零，表文口径存在冲突且未解释。

- 主要短板：评测默认完整目标文本起始可得、另给参考转写且总时长不超过 30 s，未覆盖流式文本、远场噪声、重叠说话人及真实声卡缓冲、并发和端侧设备部署。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
