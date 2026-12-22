---
title: "Lock Settled Tokens: Accelerating Continuous Diffusion Language Models by Decoupling State Evolution from Recomputation"
date: 2026-12-22
draft: false
tags: [语音识别, 动态计算与早退, 语音翻译, 高效推理, 语音]
categories: [论文速递]
description: "连续扩散语言模型可在每个位置预测稳定后停止 Transformer 重算、同时让状态继续按采样器演化，从而在文本与语音条件任务中提高吞吐，但需以阈值校准、锁定策略和部分语音翻译质量为代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.32271"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "锁定已稳定位置：连续扩散语言模型如何分离状态推进与重算"
paper_digest_original_title: "Lock Settled Tokens: Accelerating Continuous Diffusion Language Models by Decoupling State Evolution from Recomputation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.32271v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.32271v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.32271v1.pdf"
paper_digest_version_manifest_sha256: "cee3c8b72b54528f516649e12ea02677e2200df7bafe936a77820f7083e5bf49"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.dynamic-computation","label":"动态计算与早退"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "动态计算与早退"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "连续扩散语言模型可在每个位置预测稳定后停止 Transformer 重算、同时让状态继续按采样器演化，从而在文本与语音条件任务中提高吞吐，但需以阈值校准、锁定策略和部分语音翻译质量为代价。"
paper_digest_reader_sections: [{"heading":"连续扩散为何要反复计算整段序列","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"LST 把状态演化与网络重算分开，并按活跃行打包","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"锁定判据、状态收缩与推理执行路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本与语音主结果：吞吐提升伴随何种质量变化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融显示状态必须继续演化，锁定对象与时机共同决定质量","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署前提、质量代价与复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China","National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China"],"name":"Ya Zhang"},{"affiliations":["Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China","National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China"],"name":"Yonggang Che"},{"affiliations":["Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China","National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China"],"name":"Tong Lei"},{"affiliations":["Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China","National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China"],"name":"Yao Chen"},{"affiliations":["Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China","National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China"],"name":"Chuanfu Xu"},{"affiliations":["Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China","National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China"],"name":"Haozhong Qiu"},{"affiliations":["Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China","National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China"],"name":"Yusong Tan"}]
paper_digest_abstract_sha256: "203d2f8cb9332fc6cb845ce892d96b46212b12456d23d945dd5bb0941dbf44ae"
paper_digest_sidecars: {"citation.bib":{"sha256":"148e9072a9f84e8f18a62f8d0a176b053e627c372d09e55e3a59e16f13b4af42","url":"/audio-research-portal/client/papers/2026-12-22/2612-32271/citation.bib"},"citation.json":{"sha256":"e3c0280e0b34c8df18ba2c372dd71021006e014f6716cb135f795524aa6c6ca0","url":"/audio-research-portal/client/papers/2026-12-22/2612-32271/citation.json"},"citation.ris":{"sha256":"2e45ea2e8c5d9be06101fb3d52b6da34820e19e1c0acee3dab3f79baf8ad5445","url":"/audio-research-portal/client/papers/2026-12-22/2612-32271/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3c5defb3e8187ffbb1407d87a4493f623b328b939de1f99405a537b046a42eb6","url":"/audio-research-portal/client/papers/2026-12-22/2612-32271/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "6e2306b8e4c8348fe64a062fc7d2f02558ba9cee2974bb5818f0f0e0d948eacb"
paper_digest_api_reader_plan_sha256: "b883ee3853c613f15b34b46599eda661e65220a96969dc44a5d145af53261b33"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "70565bf538e0c5e3fe1c0b306e92b885f0095ce5c092e5f04b12bb3ad0aa8b4d"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "dbe7a79d15558baef38c8416fdbbc58f09a1633c0c4b0ced524099b119d84de5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "270890c8f313a5912640c373dbd2ce7fb507f488f1f5fd1c35467c6a454d47f8"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0bb0c73abc0b272d39393a9379761b3be587bca1d5053c267f6f6276abbf0c60"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 锁定已稳定位置：连续扩散语言模型如何分离状态推进与重算

> 英文题目：*[Lock Settled Tokens: Accelerating Continuous Diffusion Language Models by Decoupling State Evolution from Recomputation](https://arxiv.org/abs/2612.32271v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.4/10 | 技术严谨 7.4/10 | 实验充分 7.2/10 | 清晰度 7.1/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 6.8/10


## 👥 作者与机构

- Ya Zhang：Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China；National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China
- Yonggang Che：Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China；National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China
- Tong Lei：Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China；National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China
- Yao Chen：Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China；National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China
- Chuanfu Xu：Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China；National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China
- Haozhong Qiu：Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China；National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China
- Yusong Tan：Laboratory of Digitizing Software for Frontier Equipment, National University of Defense Technology, Changsha 410073, China；National Key Laboratory of Parallel and Distributed Computing, College of Computer Science and Technology, National University of Defense Technology, Changsha 410073, China

## 📌 核心摘要

**问题与瓶颈：** 嵌入式语言流（Embedded Language Flows，ELF）这类连续扩散语言模型把高斯噪声并行变换为连续文本嵌入，直到采样结束才解码为离散词元，每一步都要用双向 Transformer 处理整个序列。长文档条件、投影后的长语音特征以及较短输出被放在同一序列中时，条件部分也会随每一步重复计算。离散掩码扩散可用“遮罩被词元替换”提示缓存时机，连续模型在采样结束前没有这种事件，而且双向注意力会使固定条件位置的表示随输出变化，因此需要判断每个位置何时可以停止重算而状态仍继续演化。

**核心思路与方法架构：** 论文提出免训练的锁定已稳定词元（Lock Settled Tokens，LST），保留 ELF 的干净嵌入预测、采样器和最终离散解码，只改变每一步哪些位置继续经过 Transformer。控制前缀始终参与计算；条件位置在首次评估后锁定；生成位置从指定步数起，以相邻干净预测的相对 \(L_2\) 变化低于校准阈值为锁定条件。锁定只停止该位置的重算，其键/值（K/V）仍保留给活跃查询读取，生成位置的连续状态则由存储的最后一次干净预测继续驱动采样器更新。LST 将剩余活跃行连同原位置索引打包，以变长注意力读取全部保留的 K/V，并在采样后单独执行最终解码。

**关键实验与核心代价：** 在 64 步的 OWT B/M/L 无条件生成上，LST 相对全重算 Full 的吞吐为 1.32×、1.27× 和 1.39×，生成困惑度（PPL，越低越好 ↓）均低于 Full。XSum 摘要上，含序列切片的 LST 达到 5.26× 吞吐，ROUGE-L 从 27.59 提高到 28.12；仅复用首步条件表示时 ROUGE-L 为 28.40，但吞吐较低。消融显示，在相同估计矩阵运算节省下，冻结锁定位置状态会使 OWT-B 的 PPL 达到 344.29，而继续推进状态的 LST 为 18.69；随机锁定和统一锁定也不如按位置稳定时刻锁定。LST 可与减少采样步数组合，在相同步数下相对 Full 再增加 19.7%–22.2% 的吞吐。语音条件的 LibriSpeech test-clean 自动语音识别与 CoVoST 2 De–En 语音翻译上，LST 相对采用相同 FlashAttention 后端的 Full 加速 7.48×–11.03×，但语音翻译 B/L 的 BLEU 分别由 25.32/28.38 变为 24.87/27.51，语音识别 B 的词错率（WER，越低越好 ↓）由 9.22 升至 9.29，L 则由 5.10 降至 4.98。

**适用边界与深读导览：** 结论限于已训练的 ELF/ELF-S2T、按模型和采样网格校准的阈值、文中的步数与硬件批次设置；当前锁定位置之后不再重算，作者将检测锁定后预测变化并选择性刷新列为未来工作。两项语音任务输出文本而非合成语音，因此没有主观听感质量结论；吞吐也不能替代单样本时延、显存或多硬件成本。当前摘录未含补充材料，完整算法、实现和部分计时协议只能确认正文指向 Supplementary Sec. A、B、D、E，不能据此断言原论文没有报告。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 连续扩散为何要反复计算整段序列

ELF 是一类连续扩散语言模型。训练时，它把干净词元嵌入 \(x\) 与高斯噪声 \(\epsilon\) 按 \(z_t=tx+(1-t)\epsilon\) 插值，让双向 Transformer 从含噪状态预测干净嵌入；推理时则从噪声出发，沿递增的时间网格执行 \(K\) 个去噪步，每一步都让网络看整段序列，直到最后才把连续序列解码为离散词元。最终解码仍由同一网络完成，但它位于采样结束之后，是独立于去噪循环的一次映射。这个设计让所有输出位置并行演化，代价是每个位置在每个采样步都要重新送入网络。语音条件任务 ELF-S2T 把冻结 Whisper 编码器输出的投影语音特征放进同一序列，较长的语音条件会随输出一起被反复计算。

序列位置分为控制前缀、条件位置与生成位置。控制前缀携带时间等采样控制，每一步都变化；条件位置放文档或投影语音；生成位置对应待生成输出，无条件生成时条件位置为空。由于注意力是双向的，条件位置自身的隐藏表示会受控制前缀和生成位置影响，即使条件输入本身固定，它在后续步也会变化；生成位置的干净预测则随连续状态缓慢变化。

离散掩码扩散会在掩码被词元替换时产生可观察事件，并据此决定缓存；ELF 的离散词元到采样结束才出现，可供缓存决策的事件信号因此只在最终解码阶段出现。减少采样步数会一次性少算整网，却把所有位置同等对待；已有跨步复用方法多依赖预设日程、中间特征或离散解码事件。要区分不同位置何时可以停算，还需分别考察两类对象：条件查询所读的前缀与生成键值能否在首步后固定，以及各生成位置的相邻干净预测何时才足够稳定。前者可通过干预两类键值来源来检验，后者可在完整重算轨迹上记录相对变化首次低于阈值的步数；这两项观察共同说明，按位置决定停止重算具有实验依据。核心问题由此落定：在连续状态仍需继续演化的前提下，按位置决定停止重算的时机，并让跳过计算转化成实际吞吐。

从成本看，长度 \(N\) 的序列在每层要付约 \(N^2\) 的注意力配对，并处理 \(N\) 行投影与前馈网络；语音条件很长而输出较短时，重复计算尤其突出。另一方面，锁定一个位置后，该位置仍要留在上下文中，其他活跃位置仍需读取它的键值，因此难点在于同时保住上下文访问、状态演化和可打包的执行，简单裁剪序列只能处理其中一面。只有把剩余活跃行真正集中计算，跳过位置才会从计算量估计转化为吞吐收益。

### LST 把状态演化与网络重算分开，并按活跃行打包

#### 总体架构

锁定已稳定位置（Lock Settled Tokens，LST）是免训练方法，模型权重保持原样。它为每个位置分配锁定步 \(\tau_i\)：锁定前正常计算，锁定后停止 Transformer 重算，同时保留所有注意力层的键值（K/V）；对生成位置还保留锁定时的干净预测。活跃查询仍读取全部位置的保留键值，生成位置的状态继续由采样器推进，最后再单独执行一次离散解码。

下面的三联示意图分别说明何时锁定、锁定什么以及如何执行。它把位置行、采样步、状态轨迹与打包后的查询放在同一流程中，适合先建立对象关系，再看后面的判据与张量形状。

![原论文 Figure 1：Overview of LST. (a) Computation and reuse of each position across denoising steps; from k0…](/audio-research-portal/images/papers/2612.32271/figure-1-1d22f9c3e832b3fc.png)

*论文图 1：锁定与打包执行流程：计算位置、复用位置和最终解码在三联示意中分工（原论文 Figure 1）。*

左侧面板中，控制前缀在采样全程保持计算，条件位置首步后转为复用，生成位置在各自的 \(\tau_i\) 后转为复用；中间面板说明锁定保存的是干净预测与 K/V，位置状态仍向存储目标推进，其轨迹继续演化；右侧面板中，步 \(k\) 只收集活跃查询，却让它们访问全部 \(N\) 个位置的键值，因而把全量注意力矩阵压成活跃行数乘全长的形状。最终解码独立于采样阶段。

#### 一秒语音的端到端追踪

把一段 1 秒语音作为教学例子：原始波形先经冻结 Whisper 编码器，再投影成语音特征序列，作为条件位置进入 ELF-S2T；控制前缀位于序列前部，生成位置承载识别文本或翻译文本。在原文给出的信息范围内，可确定的类型是：单条样本在步 \(k\) 的序列矩阵形状为 \(N \times d\)，其中 \(d\) 是隐藏宽度，\(N=L_P+L_C+L_G\)；连续扩散阶段以连续向量表示位置，离散词元只在最终解码出现。

每个去噪步中，模型先根据锁定状态构造活跃集合 \(A_k\)。打包后，活跃行查询形状为 \(|A_k| \times d\)，注意力的查询—键值配对矩阵为 \(|A_k| \times N\)，投影与前馈网络（FFN）也只处理 \(|A_k|\) 行；随后网络给出活跃位置的干净预测，锁定生成位置改用已存预测，采样器据此更新连续状态。多条样本连同原位置索引和样本边界一起打包，后续步骤采用变长注意力，键值访问限定在各自样本内部。

到第 \(K\) 步后，采样结束，网络再把演化后的连续序列单独映射为离散输出；语音任务随后按识别文本计算词错误率（WER），或按翻译文本计算 BLEU。锁定判据在最后一层之后评估并组装当前预测与存储预测，其结果只决定后续活跃集合，已存键值保持原值。最终解码独立于去噪循环，因此不纳入打包后的去噪行数统计。推理时真正被跳过的只是被锁定位置在后续步的 Transformer 行计算，缓存占用与最终解码仍按原流程保留。

### 锁定判据、状态收缩与推理执行路径

#### 何时锁定

控制前缀携带每步变化的采样控制，因此其锁定步设为 \(\tau_i=K\)，在整个采样阶段都活跃；条件位置只在首步计算，设为 \(\tau_i=0\)；生成位置从 \(k_0\) 起监测连续两次干净预测的相对变化，并在首次满足 \(r_i(k)<\theta\) 时锁定。若整个采样过程都保持 \(r_i(k)\ge\theta\)，则把 \(\tau_i\) 设为 \(K\)。判据采用严格小于号：\(r_i(k)=\theta\) 时继续活跃，待后续步满足严格小于才锁定。活跃集合按 \(k\le\tau_i\) 判定，所以位置在自己的锁定步仍计算一次，从下一步起跳过。

相对变化写为 \(r_i(k)=\frac{\|\hat{x}_i^{(k)}-\hat{x}_i^{(k-1)}\|_2}{\max(\|\hat{x}_i^{(k-1)}\|_2,\varepsilon)}\)。分子衡量相邻两步干净预测的差异，分母用上一步预测范数与正数 \(\varepsilon\) 兜底，避免预测接近零时比值失真。阈值 \(\theta\) 来自开发集全量重算轨迹上相对变化分布的分位数，默认取中位数 q50；改变分位数会调整锁定早晚以及速度与质量的取舍。文本从步 34 起统计，语音从步 68 起统计，且换用不同采样步数时要重新校准。

每个 OWT 规模用 32 条与评测不重叠的开发序列做全量重算，汇总位置与步数后取分位数；B、M、L 三档中位数阈值分别为 0.05483、0.03179、0.01783，XSum 为 0.01537，并在评估种子间固定使用。该过程只估计锁定判据，模型参数保持原样。

#### 锁定后如何推进

锁定步会保留该位置在所有注意力层的 K/V；对生成位置还保存当时的干净预测 \(\hat{x}_i^{(\tau_i)}\)。采样器实际使用的预测在 \(k\le\tau_i\) 时取当前网络输出，在 \(k>\tau_i\) 时取存储值。以欧拉步为例，连续状态按 \(z_i^{(k+1)}=z_i^{(k)}+\Delta t_k(\tilde{x}_i^{(k)}-z_i^{(k)})/(1-t_k)\) 更新；把存储目标移到左侧可写成 \(z_i^{(k+1)}-\hat{x}_i^{(\tau_i)}=\frac{1-t_{k+1}}{1-t_k}(z_i^{(k)}-\hat{x}_i^{(\tau_i)})\)。

由于时间递增到 1，系数 \((1-t_{k+1})/(1-t_k)<1\)，每步都会把状态与存储目标的残差缩小，所以“停止重算” 仍保留“继续向目标演化”。直接冻结状态本身时，残差会停在锁定值，状态随之停留在该处，后文消融中困惑度大幅恶化正对应这一点。随机采样器也一样：只把输入预测替换为存储值，保留原噪声抽取和时间网格。

#### 打包执行与冻结边界

实现上只计算活跃集合 \(A_k\) 的行，并把原位置索引与样本边界一起打包；每层只投影活跃行并更新其 K/V，随后用变长注意力让每条样本的活跃查询读取本样本全部保留键值。锁定位置停止发出查询与经过前馈网络，但它的键仍参与注意力归一化，因此需要保留在键值张量中。对长度不同的文档，原文还按长度分组并在批次级切去填充，直接缩小保留长度 \(N\)；这与锁定减少活跃行数 \(|A_k|\) 作用于不同维度。

对固定长度 \(N\)，单层注意力乘法从 \(O(N^2d)\) 降为 \(O(|A_k|Nd)\)，投影与 FFN 只处理 \(|A_k|\) 行。若某位置在 \(\tau_i<K\) 锁定，它少做 \(K-1-\tau_i\) 次查询计算；总节省行比例为 \(R_{\mathrm{row}}=\frac{1}{KN}\sum_{i=1}^{N}\max(0,K-1-\tau_i)\)。该比例统计最终解码之前的去噪行，缓存搬运、索引与打包开销另计，缓存本身仍按 \(N\) 增长，因此它只是计算量估计，实测加速比需看吞吐测量。

训练与冻结边界同样清楚：LST 属于纯推理方法，运行过程只涉及前向计算与阈值校准；ELF 与冻结 Whisper 编码器的权重维持原值，唯一的数据驱动步骤是前述阈值校准。推理默认文本 64 步、语音 128 步；锁定判据在 GPU（图形处理器）上评估并组装当前预测与存储预测，最终解码另走一次网络。

### 文本与语音主结果：吞吐提升伴随何种质量变化

#### 评测口径

文本任务包含 OpenWebText（OWT）的 B、M、L 三档无条件生成与 XSum 的 B 档摘要；语音任务用 ELF-S2T 的 B、L 两档做 LibriSpeech test-clean 自动语音识别（ASR）和 CoVoST 2 De–En 语音翻译（ST）。全量重算（Full）在每个去噪步计算全部位置，是统一基线；文本采样 64 步，语音采样 128 步。

文本主结果平均种子 42、43、44，原文报告 PPL 的种子标准差至多 0.30。OWT 每个种子生成 1,000 条长度 1,024 的序列；生成困惑度（PPL）先把总负对数似然除以有效计分词元数，再取指数，即汇总全部有效词元后归一化。XSum 每个种子评 7,712 条摘要并报告 ROUGE；语音报告 WER 与 BLEU。语音指标的聚合细节在原文主文从略，因此按原文给出的任务级结果理解。

计时使用 NVIDIA A800 GPU（图形处理器）、批大小 32，包含活跃位置选择、查询打包与缓存更新；文本每个种子取 7 次同步运行中位数，XSum 还计入批准备、初始化、编码、去噪与最终解码，指标计算在计时之外完成；语音在混合长度批次上单独计时。加速比定义为同一次计时中 LST 与 Full 的每秒样本数之比，再按种子对配对比例取平均。

#### 文本与语音结果

文本主结果在 64 步、三个种子平均下报告。下表汇总原文连续句给出的相对吞吐与质量变化，绝对指标随后结合完整行说明。

| 设置 | 相对 Full 的吞吐 | 质量变化 |
| --- | --- | --- |
| OWT-B | 1.32× | PPL 降低 0.35 |
| OWT-M | 1.27× | PPL 降低 1.32 |
| OWT-L | 1.39× | PPL 降低 1.68 |
| XSum（序列切片） | 5.26× | ROUGE-L 由 27.59 升至 28.12 |

在 OWT 三档上，LST 的 PPL 分别从 19.28 降到 18.93、从 21.75 降到 20.43、从 24.49 降到 22.81，吞吐从每秒 4.88、1.67、0.81 个样本升到每秒 6.42、2.13、1.13 个样本；词元熵变化小于 0.008，三元组重复率变化小于 0.002。XSum 上 ROUGE-1 从 35.83 微降到 35.81，ROUGE-2 从 12.26 升到 12.90，ROUGE-L 从 27.59 升到 28.12，吞吐从每秒 4.90 个文档升到 25.77 个文档。ROUGE-1 的下降说明各摘要指标存在不同走向。按文档长度再分组时，短、中、长文档的加速分别为 6.05×、5.38×、4.56×，表明加速覆盖不同输入长度。

语音结果先看相同注意力后端。与采用同一 FlashAttention 后端的 Full（Flash）相比，LST 在 ASR B、L 上的 WER 为 9.29% 与 4.98%，相对 Flash 的 9.22% 与 5.10% 分别上升 0.07 个百分点和下降 0.12 个百分点；ST B、L 的 BLEU 为 24.87 与 27.51，相对 Flash 的 25.32 与 28.38 分别下降 0.45 与 0.87。也就是说，ASR 质量接近，ST 存在明确 BLEU 损失。

吞吐方面，按 ASR B、ASR L、ST B、ST L 顺序，相对 Flash 的加速依次为 7.48×、10.97×、7.62×、11.03×，范围为 7.48×–11.03×；相对原始实现为 20.07×–22.04×。后一组同时包含注意力后端差异，公平增益主要看前一组。长声学条件首步后即可复用，提供了主要复用空间；在首步条件复用之上再加入生成位置锁定，吞吐还能增加 11%–36%。上述语音结果只含自动 WER、BLEU，人工听测或 MOS 分数留待其他评测。

#### 与减少步数叠加

LST 与减少采样步数正交。原文在独立计时环境用三个种子比较 64、56、48 步：相对同一步数的 Full，LST 分别增加 21.9%、19.7%、22.2% 吞吐；48 步时还把 PPL 从 27.32 降到 26.50。56 步 LST 相对 64 步 Full 达到 1.364×、PPL 18.02，而 48 步 Full 为 1.324×、PPL 27.32。

在单种子 42 的参数扫描中，LST 取 q50 时为 PPL 18.69、1.29×；48 步 Full 为 27.20、1.32×；适配到 ELF 的 dLLM-Cache 在刷新间隔 4、更新比例 0.25 时为 34.66、1.38×。同一扫描里 56 步 Full 为 18.38、1.14×，说明减少步数对质量呈非单调变化，且低步数代价可能很大；LST 的吞吐在 1.19×–1.43×间变化时，PPL 从 18.52 到 20.02，可用于连续换取速度与质量。越出常规范围的设置即刷新间隔 8、更新比例 0.25，则达到 PPL 61.43、1.52×，显示过度复用会明显损害质量。

XSum 上，把 Full 减到 8 步得到 5.80× 加速，但 ROUGE-L 只有 26.38；适配缓存达到 ROUGE-L 28.50、1.66×；LST 保持 64 步时达到 5.26× 与 ROUGE-L 28.12，比 8 步 Full 高 1.74 个点。减少步数可用较少步数换取速度，LST 则保持原采样步数并接近其加速幅度。

### 消融显示状态必须继续演化，锁定对象与时机共同决定质量

#### 位置级复用证据

在讨论锁定策略前，先看位置级复用的两项直接证据。下面的左图比较条件查询读取的前缀与生成 K/V 取当前值还是首步值时，输出与首步条件复用的匹配率及 ROUGE-L；右图追踪不同 ELF 规模在完整 OWT 轨迹上首次跨过阈值的生成位置累计比例。

![原论文 Figure 2：Position-wise reuse opportunities. (a) On 200 XSum articles with two seeds, output agreement with…](/audio-research-portal/images/papers/2612.32271/figure-2-6cc6269c02af42d6.png)

*论文图 2：位置级复用依据：条件键值干预匹配率与生成位置跨阈比例（原论文 Figure 2）。*

左图基于 200 篇 XSum 文章和两个种子，并保持条件查询活跃。前缀 K/V 与生成 K/V 同时取首步值时，匹配率达到 98.50%，四格中 ROUGE-L 的 27.51 也最高；只固定生成 K/V 或只固定前缀时匹配率分别为 5.75% 与 3.50%。这里的 27.51 是局部干预结果，完整测试集上“仅首步条件” 的数值为 28.40。右图 ELF-B 实线在步 40 的跨阈比例为 23.9%，到步 55 才为 88.2%；ELF-M 虚线与 ELF-L 点线也分散上升，说明统一锁定步会过早或过晚地对待大量位置。

#### 消融与锁定策略

下面的完整消融表上半部在 OWT-B、单种子 42 下比较状态演化与锁定策略，下半部分解 XSum 的吞吐与 ROUGE-L 来源。节省列是相对 Full 估计节省的矩阵浮点运算比例，含主要矩阵运算和最终解码，缓存流量与索引开销另计；带星号项是原文标明的离线参考日程，在线实现需另行区分。

| (a) OWT-B | Saved | PPL ↓ | Entropy |
| --- | --- | --- | --- |
| Full | 0.00% | 19.05 | 5.0913 |
| Freeze state z* | 24.83% | 344.29 | 5.4406 |
| Prediction only* | 0.00% | 19.29 | 5.1028 |
| Random locking* | 24.83% | 24.66 | 5.1250 |
| Uniform locking (step 48) | 24.27% | 20.23 | 5.1041 |
| Early start (k0 = 16) | 61.86% | 24.82 | 4.6854 |
| LST | 24.83% | 18.69 | 5.0922 |
| (b) XSum | R-L ↑ | Docs/s | Speedup |
| Full | 27.59 | 4.90 | 1.00× |
| First only | 28.40 | 7.70 | 1.57× |
| Slice only | 27.42 | 8.23 | 1.68× |
| First + Slice | 28.09 | 22.15 | 4.52× |
| Full LST | 28.12 | 25.77 | 5.26× |

表中冻结状态在节省 24.83% 的同时把 PPL 推高到 344.29，而只复用预测、保留全部网络计算时为 19.29，接近 Full 的 19.05 且节省为 0.00%；这说明主要收益来自跳过重算，同时被锁定位置的状态必须继续演化。随机锁定与统一在第 48 步锁定的 PPL 为 24.66 与 20.23，均差于 LST 的 18.69；提前到 \(k_0=16\) 虽把估计节省提高到 61.86%，PPL 却升到 24.82。LST 是所展示行中唯一低于 Full 的 PPL，其估计节省为 24.83%，加速伴随相应计算取舍。

原文进一步报告，相对自适应锁定，随机锁定与统一锁定分别把 PPL 提高 5.97 与 1.53，种子 42 上按样本编号做配对自助法的区间分别为 5.78–6.16 与 1.46–1.61。区间整体位于零以上，支持两种固定策略更差；该证据限于该种子和给定校准条件，跨数据集置信区间需另行检验。

#### 加速来源分解

XSum 的分解显示各组件作用于不同维度：仅首步条件复用把 ROUGE-L 提到 28.40、吞吐从 4.90 提到 7.70 个文档/秒，即 1.57×；仅序列切片在重建计时环境中为 27.42、8.23、1.68×；两者合并为 28.09、22.15、4.52×；再加入生成位置锁定与打包后，完整 LST 为 28.12、25.77、5.26×。所列配置中，首步条件复用给出最高 ROUGE-L，完整 LST 给出最高吞吐，二者属于不同配置。

从 22.15 到 25.77 个文档/秒相当于再增 16.3%，而 ROUGE-L 只从 28.09 变到 28.12；首步条件复用主要减少条件位置的查询计算，序列切片缩短剩余查询要读取的键长度，生成位置锁定则进一步压缩活跃行。三者叠加解释 5.26×，其中仅序列切片的计时环境与其他项存在差异，小差值的统计显著性留待单独检验。按短、中、长文档分组，锁定与打包分别再增加 15.3%、16.9%、16.7% 吞吐，随长度变化不大；因此总加速随文档长度变化的来源主要落在条件复用和序列切片。

### 部署前提、质量代价与复现边界

#### 适用边界与质量代价

LST 的前提是首步条件表示可复用，以及生成位置预测在某个较晚步后足够稳定；这些是实验观察，不是连续扩散的普遍定理。阈值按 OWT 规模、XSum、语音任务及采样网格分别校准，减少步数也必须重做；换成新模型、新数据、不同噪声设置或新模态时，需要自己的开发集，否则可能出现锁定过早。这种校准只读取开发集完整重算轨迹并确定判据，不产生新参数，也不改变双向 Transformer 或冻结 Whisper 编码器的权重。

锁定位置永不重算，错误会保留到最终解码。语音翻译的 BLEU 损失已经显示这一代价，原文把“检测锁定后预测变化并选择性刷新” 列为未来工作。ASR 的接近表现和 OWT 的 PPL 改善不等于所有任务、说话人或噪声条件都安全；原文没有人工听测，也没有跨说话人、口音或真实声学环境的鲁棒性实验。

#### 工程部署与复现条件

工程上，跳过行计算不等于跳过缓存：键值存储仍随保留长度 \(N\) 增长，打包活跃行、索引、缓存更新与变长注意力都有开销，理论节省比例 \(R_{\mathrm{row}}\) 不含这些项，也不含最终解码。现有实测只在 NVIDIA A800 GPU、批大小 32 的同步吞吐下进行，原文未给实时因子（RTF）、首字延迟（TTFA）、显存、低批大小或流式输入结果，因此不能直接推断单路实时部署。

统计与评测口径也有边界。OWT 的 PPL 是汇总有效词元后的结果，不能当样本级宏平均；文本主结果用三个种子，消融多为种子 42；语音 WER、BLEU 的主文聚合方式未说明。语音条件来自冻结 Whisper 编码器的投影特征，但原文未披露采样率、帧率、特征维度或码率，音频前端不能按常识补全。

复现还需要区分三件事：代码是否公开、预训练 ELF 与 ELF-S2T 权重能否下载、系统是否能直接运行。所给材料没有可确认的作者代码、权重、数据发布或演示资源，也没有收到补充材料全文；因此不能据此声称任一环节已可直接复现。论文只说明需要预训练模型、冻结 Whisper、相应数据集与开发集校准，具体实现和补充计时协议在当前材料中不可见。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：论文涉及语音条件生成，使用冻结 Whisper 编码器输出的投影语音特征作为条件位置，语音任务采样 128 步并从步 68 开始检测锁定；原文未披露音频采样率、帧率、码率、特征维度、前瞻延迟或实时因子（RTF），也未给出原始波形到特征的数值张量形状。
- **训练与评测数据**：LST 为免训练推理方法，未报告新模型训练；评测覆盖 OpenWebText（OWT）的 B、M、L 三档无条件生成、XSum 的 B 档摘要、LibriSpeech test-clean 自动语音识别和 CoVoST 2 De–En 语音翻译。OWT 每种子生成 1,000 条长度 1,024 的序列，XSum 每种子评 7,712 条摘要，主结果平均种子 42、43、44；阈值校准另用 32 条与评测不重叠的 OWT 开发序列。
- **算力与训练耗时**：原文未报告模型训练硬件或训练耗时；推理吞吐在 NVIDIA A800 GPU（图形处理器）上同步计时，批大小 32，GPU 数量原文未披露。文本任务对每个种子取 7 次运行的中位数，语音任务在混合长度批次上单独计时；未披露显存、功耗或不同硬件对比。
- **核心超参数与配置**：文本默认 64 步、语音 128 步；锁定起始步分别为 34 与 68；文本相对变化阈值 B、M、L 为 0.05483、0.03179、0.01783，XSum 为 0.01537，默认取校准分布中位数 q50，仅当 \(r_i(k)&lt;\theta\) 触发锁定，\(r_i(k)=\theta\) 不触发；活跃集合按 \(k\le\tau_i\) 判定，故锁定步当步仍计算。OWT 使用随机采样噪声参数 γ=1、自条件引导尺度 3；56 步与 48 步重校准的起始步与阈值分别为 30、0.05764 以及 26、0.02808；无训练优化器或学习率。
- **推理速度与部署开销**：文本主结果吞吐为每秒 4.88、1.67、0.81 个样本升到每秒 6.42、2.13、1.13 个样本，对应 1.32×、1.27×、1.39×；XSum 从每秒 4.90 个文档升到 25.77 个文档，对应 5.26×。语音相对同一 FlashAttention 后端的全量重算基线为 7.48×–11.03×，相对原始实现为 20.07×–22.04×。原文未报告 RTF、首字延迟、显存占用或参数量；锁定后的缓存仍随保留序列长度增长。
- **开源产物与协议状态**：所给材料没有可确认的作者代码、模型权重、数据发布或演示资源；不能据此认定代码已开源、权重可下载或系统可直接运行。OWT、XSum、LibriSpeech、CoVoST 2 只是论文使用的数据集名称，不等同于作者公开的实现资源。
- **附录与补充材料要点**：所给材料未见附录或补充材料全文；正文仅提到补充材料含完整算法与实现细节、数据集与计时协议、额外结果，无法根据当前材料补写这些内容。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.32271v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出免训练的位置级锁定机制，在停止锁定位置重算后保留其 K/V，并以存储的干净预测继续推进状态，机制清晰且可验证。

- 核心优势：在 OWT B/M/L 上吞吐提升 1.27×–1.39×且 PPL 均低于 Full，XSum 上 ROUGE-L 由 27.59 提高到 28.12 并达到 5.26× 吞吐。

- 核心优势：直接消融显示继续推进状态远优于冻结状态（PPL 18.69 对 344.29），自适应位置锁定也优于随机锁定和统一锁定，并报告配对自助法区间。

- 主要短板：语音任务并非全面领先：ST B/L 的 BLEU 由 25.32/28.38 降至 24.87/27.51，ASR B 的 WER 由 9.22 升至 9.29，仅 ASR L 的 WER 由 5.10 降至 4.98。

- 主要短板：XSum 的 ROUGE-1 由 35.83 略降至 35.81，仅 ROUGE-2 与 ROUGE-L 上升；还缺少与 AdaELF 等样本级早停方法的直接比较。

- 主要短板：吞吐结论仅来自 A800、批次 32 的同步计时，未报告显存占用、单条时延或不同硬件收益，且锁定后不刷新会带来语音翻译等任务的质量损失。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-22 音频研究日报](/audio-research-portal/posts/2026-12-22/)
