---
title: "LongSpeak: Mitigating Error Accumulation in Continuous Autoregressive Models for Long-Form TTS"
date: 2026-12-30
draft: false
tags: [文本到语音, 自回归模型, 基准测试, 零样本, 长音频处理]
categories: [论文速递]
description: "LongSpeak 通过自适应交织文本请求与自身生成历史上的续写训练，分别抑制供文时序失步和声学偏差沿历史累积，在普通话长文零样本克隆中改善字错误率与说话人嵌入保持，但证据基于神经相似度指标且尚未分离两项机制的独立贡献。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.42061"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "LongSpeak 如何在长文语音合成中抑制时序与声学误差累积"
paper_digest_original_title: "LongSpeak: Mitigating Error Accumulation in Continuous Autoregressive Models for Long-Form TTS"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.42061v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.42061v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.42061v1.pdf"
paper_digest_version_manifest_sha256: "676f98c7d53632beb41b9ba976498382fa7d98ff87897d399c9c1b8df4eca611"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.zero-shot","label":"零样本"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"}]
paper_digest_primary_method: "自回归模型"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "LongSpeak 通过自适应交织文本请求与自身生成历史上的续写训练，分别抑制供文时序失步和声学偏差沿历史累积，在普通话长文零样本克隆中改善字错误率与说话人嵌入保持，但证据基于神经相似度指标且尚未分离两项机制的独立贡献。"
paper_digest_reader_sections: [{"heading":"长文零样本语音合成为何同时怕文本超前与音色漂移","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"连续声学块框架与两项互补改动","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"自适应交织如何让文本块跟着说话节奏","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"自身生成历史上的续写训练与参数边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"长文与短句评测中的读取准确度和音色保持","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时序保真、历史消融与敏感性重放的证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论适用边界、部署代价与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Qwen Business Unit of Alibaba"],"name":"Yiqing Lu"},{"affiliations":["Qwen Business Unit of Alibaba"],"name":"Jiaxin Li"},{"affiliations":["Qwen Business Unit of Alibaba"],"name":"Chen Ye"},{"affiliations":["Qwen Business Unit of Alibaba"],"name":"Ziqi Liang"},{"affiliations":["Qwen Business Unit of Alibaba"],"name":"Tao Zhang"},{"affiliations":["Qwen Business Unit of Alibaba"],"name":"Jinyan Chen"},{"affiliations":["Qwen Business Unit of Alibaba"],"name":"Guanjun Jiang"}]
paper_digest_abstract_sha256: "2cff39cc40bc043764523edbdc60b5cbbb3f42fec3f115613b40b250e4e388ee"
paper_digest_sidecars: {"citation.bib":{"sha256":"8820d866b92c3c4c9bc936b015bf1e5785ea3882a5e61f723cc043c9fda60ece","url":"/audio-research-portal/client/papers/2026-12-30/2612-42061/citation.bib"},"citation.json":{"sha256":"38cba048bd6cc1f8d7d795fe76e757d9c75d0cdaed8634be6a3f82a78c793b7c","url":"/audio-research-portal/client/papers/2026-12-30/2612-42061/citation.json"},"citation.ris":{"sha256":"baed464e5882adcac59ce1a09e90d01fa036a40b7590e7bd99126dc847a138ef","url":"/audio-research-portal/client/papers/2026-12-30/2612-42061/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e6252dc73947713999d6787df947191a8d754706a5b3baa75e069c4989c1e393","url":"/audio-research-portal/client/papers/2026-12-30/2612-42061/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "62a06b02ddb7d9f36371b87e441ff7111c582e019454183ba75e4df76f9cc001"
paper_digest_api_reader_plan_sha256: "49a898dc1abc9295f291392bf15808a345c57d0eb6b7dabce1c0096b60d8a536"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3edcdcae3b49d68f1f21990bf10088573021d55eda927b6a82664823701c5486"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2f00cb324e19759feb8036432e063782605ccf79c326bb99815ab885e0d0a17c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ce4b1033a74a57f252dd9e17af84a3856049c04d70aaae3079d542668d492ca9"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4dc012244099ce9ef7ecb3ab7dd8ffc24e2ba4f9d3e88a40915187f65c44d261"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 LongSpeak 如何在长文语音合成中抑制时序与声学误差累积

> 英文题目：*[LongSpeak: Mitigating Error Accumulation in Continuous Autoregressive Models for Long-Form TTS](https://arxiv.org/abs/2612.42061v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究条件**：[零样本](/audio-research-portal/papers/?concept=setting.zero-shot)；[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.4/10 | 技术严谨 7.5/10 | 实验充分 7.0/10 | 清晰度 7.2/10 | 影响力 7.2/10 | 开源 6.0/10 | 可复现 5.8/10 | 工程/实践 5.6/10


## 👥 作者与机构

- Yiqing Lu：Qwen Business Unit of Alibaba
- Jiaxin Li：Qwen Business Unit of Alibaba
- Chen Ye：Qwen Business Unit of Alibaba
- Ziqi Liang：Qwen Business Unit of Alibaba
- Tao Zhang：Qwen Business Unit of Alibaba
- Jinyan Chen：Qwen Business Unit of Alibaba
- Guanjun Jiang：Qwen Business Unit of Alibaba

## 📌 核心摘要

**问题与瓶颈：** 连续自回归文本到语音合成（continuous autoregressive TTS）通常用语言模型（language model, LM）读取文本与先前生成的连续声学潜变量块，再由局部扩散 Transformer 逐块生成后续语音。若文字按固定比例送入，停顿会使文字到达时刻相对于实际起音逐词积累领先量；模型可能在尚未读完当前文本时就收到后续整句。即使文字按时到达，先前生成块中的细微声学偏差也会进入 LM 历史，被后续预测反复条件化，使漏读、提前停止和说话人音色漂移在数分钟生成中放大。

**核心思路与方法架构：** LongSpeak 保留连续自回归逐块生成骨架，重点改变文本请求时序和训练时的声学历史来源。Adaptive Interleaving 把转写切为约 2–10 个词元的块，训练时在首词估计起音前 0.4–0.8 s 的窗口内插入文本块，由 CONTINUE/SWITCH 动作监督学习继续或请求下一块；推理时不提供时间戳或预设提前量。声学侧用 24 kHz 内部波形变分自编码器（VAE）每 600 个采样点给出 1 个 32 维潜向量，4 层聚合编码器将 8 帧合成 200 ms 的 patch，28 层且由 Qwen3-1.7B 初始化的 LM 条件化 6 层扩散 Transformer，以 10 步扩散生成下一 patch。On-Policy Continuation Training 先让当前模型自主生成同说话人的 A，再把同一说话人的固定录音 B 拼在 A 后；B 首块拆为前缀 P 和余部 R，A 末两个 patch 夹在 P 与 R 之间，只有 B 计算声学与停止损失。采样得到的 A 数值不回传，但回放时重算 LM 状态，使 B 的梯度可更新处理 A 的聚合编码器。固定目标、文本时序、流时间与噪声时，流匹配平方速度误差可分解为平均预测偏差和不同历史预测之间的分歧，只有生成历史变化时后一项才会被监督。

**关键实验与核心代价：** 在 Long-VoiceClone-ZH 的全部 750 对（250 篇普通话文本，每篇配 3 条 4–7 s 提示）上，LongSpeak 与 VoxCPM2 的字符错误率（character error rate, CER）为 7.29% 与 7.57%，配对差 -0.28 个百分点，95% 置信区间为 [-1.32, 0.71]，区间跨零；CER 至少 20% 的读数分别为 31 与 81 个，分母均为 750。LongSpeak 的平均说话人相似度（speaker similarity, SIM）为 0.7474，SIM Drop 为 0.0513，VoxCPM2 分别为 0.6219 与 0.2413；原文称 LongSpeak 的 SIM Drop 小 79%。固定 2:1 交错的 CER 为 53.24%，Adaptive Interleaving 为 24.16%；窗口化检查点上改用 Recorded History 后 CER 为 15.57%、SIM Drop 为 0.2285，On-Policy 训练后改为 7.29% 与 0.0513，并使达到单个音频块 40 s 上限的读数从 154 个降至 1 个。70 对、10 名未见说话人的受控重放中，patch \(j>1\) 的平均速度分歧从 \(2.057\times10^{-3}\) 降至 \(0.433\times10^{-3}\)，按说话人等权降低 78.9%，95% 置信区间为 70.8%–85.6%，而总体目标 MSE 仅从 0.8265 降至 0.8196。

**适用边界与深读导览：** 现有结论只覆盖普通话长文本及普通话短文本，说话人保持以基于 WavLM-Large 与 ECAPA-TDNN 嵌入的神经 SIM 衡量；可核对正文与附录未报告人工听测或听者对音色漂移的判断。Recorded History 与 On-Policy 的差异同时包含生成语音和请求时序变化，作者明确说明其历史消融不能拆分两者。论文还承认长时训练后克隆音色仍会漂移，现有结果不能区分训练是在阻止小幅偏差累积还是帮助模型恢复。训练语料为内部数据，论文未提及代码或模型权重，也未报告推理时延、吞吐、显存和训练硬件。深读时应围绕共享续写目标的偏差—分歧分解、受控重放如何隔离局部解码器影响，以及 CER、SIM Drop 和提前停止之间的取舍展开；演示页不能替代缺失的人工感知评测。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/glue-yqlu/LongSpeakDemo> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长文零样本语音合成为何同时怕文本超前与音色漂移

设想同一位朗读者朗读长文，在逗号处多停了一会儿；下一句虽晚些开始，听者仍期待是同一把嗓音。连续自回归零样本语音合成要在给定参考提示录音与整段文本时，同时保住读字准确和说话人身份。DiTAR 一类系统让语言模型根据已到达的文本和此前声学块，条件化一个局部扩散变换器，每步生成一个连续声学块；近期声学块直接进解码器，同时也会保留在语言模型历史中。于是，文本到达节奏与模型自身的声学输出共同构成后续预测条件。

第一类问题在时间轴累积。设词 \(i\) 的文本到达时刻为 \(a_i\)、实际起音为 \(\tau_i\)，文本提前量 \(d_i=\tau_i-a_i\) 表示开口比收到文本晚多少，也就是文本先行的时间；相邻词间隔记为 \(\Delta\tau_i\) 与 \(\Delta a_i\)。每推进一个词，提前量把相邻起音间隔与文本到达间隔之差累加上去，故到第 \(n\) 个词时 \(d_n=d_0+\sum_{i=0}^{n-1}(\Delta\tau_i-\Delta a_i)\)。若朗读停顿使 \(\Delta\tau_i\) 大于文本供给间隔 \(\Delta a_i\)，提前量便增加；后续动作需要放慢请求文本或让语音追上进度，才能把这部分增量收回。固定供文比例只约束平均速率，停顿和加速的局部差异仍会累加，模型可能在还没说当前词时已收到后面整句，也可能整体平均匹配却局部错位。

第二类问题在文本准时到达时同样存在。模型仍需条件化自己刚生成的声学块。某个块若出现轻微音色偏移，该偏移成为后续历史的一部分；后续预测若继续复制它，偏移会在更多块中占据历史，语言模型便反复依据这口改变后的嗓音安排下一词。声学块既影响局部解码器，又经语言模型状态影响更远块，因此除波形质量与单步误差外，还需直接观察预测对历史变化的敏感度。

读字错误与音色漂移可以分开出现。固定比例供文可能把整段文本提前送入语言模型，却因文本—语音错位造成漏读或跳读；反之，模型可能准确读完全部字，却在数分钟后逐渐偏离提示音色。已有工作多从解码器如何选取远近声学上下文或限制连续表示范数入手，LongSpeak 则同时处理语言模型的供文时刻和它对自身生成历史的依赖，并把这两种累积机制分别拆开检验。

### 连续声学块框架与两项互补改动

#### 骨架与实质增量

LongSpeak 沿用 DiTAR 的块式连续自回归骨架：语言文字经语言模型交入条件，局部扩散变换器生成下一块连续声学潜变量，再经波形变分自编码器（VAE）还原音频。相对全段文本输入或固定比例交替的既有做法，它保留原骨架，实质改动有两处：一是自适应交织，让模型在说话过程中自主决定何时请求下一文本块；二是采用自身生成历史的续写训练，把可变长度生成历史接到固定录音续写上。两项改动分别针对文本时序与声学历史，配套使用。

#### 一秒钟音频如何经过全链路

以生成长度恰为 1 s 的片段作算术示例。输入语音按 24 kHz 采样，共 24,000 个采样点；内部波形 VAE 每 600 个采样点输出一个 32 维连续潜变量，因此产生 40 个潜变量帧，即 25 ms 步长、40 Hz。四层 Llama Transformer 聚合编码器每 8 帧合成一个声学块嵌入，共得到 5 个块，每块对应 4,800 个采样点、200 ms；连续声学速率因而是每秒 5 块，全链路处理连续声学潜变量。

参考提示先提取说话人 x-vector \(s\)；每个声学块嵌入进入语言模型前，先经残差 FiLM 层由 \(s\) 调制。28 层语言模型由 Qwen3-1.7B 初始化，其输出条件驱动 6 层扩散变换器生成下一连续声学块。生成块一方面送回声学历史并再次进入后续语言模型，另一方面累成声学潜变量序列，最后交 VAE 解码波形；局部解码器直接看到的主要是近期块，更早块仍可经语言模型影响预测。

训练时，文本块长度可变，通常约 2–10 个词元一组；语言模型在文本位置和声学位置都看到共享的 CONTINUE/SWITCH 动作预测。采用自身历史时，模型先以自己的供文节奏生成一段 A，再把固定录音的续写 B 接在后面；B 的首块始终是监督目标，历史长度与时长可变。这样，训练输入同时包含模型自己造成的声学偏差与固定续写目标。

推理阶段由动作分类器决定请求时刻，省去外部时间戳或预设提前量。文本词元之后若分类器给出 SWITCH，就启动一个声学块；每个声学块生成后，若给出 SWITCH 且还有文本，就请求下一文本块，另有独立停止预测器决定是否结束。窗口版本缓存提示、首个音频输入及每模态至多 10 块，并把当前位置到首个音频输入的旋转位置编码（RoPE）距离限制在 256；每个音频块最多生成 200 块，即 40 s。每块内部用 10 步扩散求解，块与块之间沿自回归方向推进。

### 自适应交织如何让文本块跟着说话节奏

#### 文本块与到达窗口

自适应交织先对全文分词一次，再按词组成约 2–10 个词元的文本块，优先在停顿和标点处分块，每个边界完整保留词与词元。第一块位于所有语音之前。对后续块 \(X_j\)，记其首词估计起音为 \(\hat{\tau}_j\)；把它插在若干声学块之后、即录音时间 \(a_j\) 处，并使 \(0.4\ \mathrm{s}\le\hat{\tau}_j-a_j\le0.8\ \mathrm{s}\)。两端取等号仍落在窗口内。相邻 2 次插文之间的声学块构成一个音频块；插入点之后的下一个动作由语言模型继续生成声学块，直至在该块末预测切换标签。

由于每块长 200 ms，训练时在该窗口内按声学块边界均匀抽插入点。例如估计首词在 3.0 s 起音，文本块可落在 2.2 s、2.4 s 或 2.6 s；即使实际起音拖到 2.8 s，三者仍在词前。这样同一个词会在不同声学历史之后进入模型，给近似词对齐留出误差余量，又让文本靠近所述语音。训练对齐由强制对齐器给出，词级时间只用于构造监督；推理直接依据模型状态与动作标签。

#### 切换标签与停止行为

抽到的插入点同时给共享分类器提供二值伪标签：每个文本块最后一个位置标 SWITCH，之前位置标 CONTINUE；音频位置也按切换边界接受相应监督。分类器以交叉熵训练，联合损失中文本动作项权重为 0.25，音频动作项权重为 1。推理阶段分类器在给出 SWITCH 时切换模态，供文快慢由语言模型自身状态决定。

与固定 2:1 相比，固定 2:1 每生成一个 200 ms 声学块便供两个文本词元，名义上是每秒 10 个词元，与停顿或局部语速无关；自适应交织每次请求一个长短可变的文本块，间隔由音频块结束时的 SWITCH 决定。推理时通过“何时结束当前音频块并请求下文” 这一离散动作，把停顿时长和语速变化传递到文本供给节奏；外部时间戳与预设提前量均可省去。

停止由独立预测器负责，SWITCH 只承担切换与请求下一块。每个受监督声学块计算停止二元交叉熵，最后一块另加 \(-0.05\log p_{\mathrm{stop}}\) 项。无论文本是否剩余，真正结束均由停止概率决定。扩散去噪只处理声学潜变量，停止与供文动作在动作头预测。

### 自身生成历史上的续写训练与参数边界

#### 共享续写目标为何惩罚历史分歧

从噪声 \(\epsilon\) 到录音声学块 \(z\) 的直线流匹配中，目标速度是 \(v^*=z-\epsilon\)；模型对速度的预测记为 \(f_\theta(H)\)，其中 \(H\) 包含此前语音与文本请求时刻。固定目标块、续写中先前各块、文本调度、流时间和噪声，只让 \(H\) 按某个分布变化，并记平均预测 \(\bar f=\mathbb{E}_H f_\theta(H)\)，平方损失可分解为 \(\mathbb{E}_H\|f_\theta(H)-v^*\|^2=\|\bar f-v^*\|^2+\frac{1}{2}\mathbb{E}_{H,H'}\|f_\theta(H)-f_\theta(H')\|^2\)。

第一项量的是平均预测偏离续写目标多少，第二项量相同目标下不同历史的预测彼此多分歧。若训练中语音与文本请求始终固定为同一条记录，则第二种历史变化为零，模型对自身错误的敏感性落在该项监督范围之外。让 \(H\) 来自当前模型的生成分布，才把可能出现的音色、韵律和时序偏差带入第二项。预测速度也会随韵律和时序合法变化，所以分歧项衡量预测差，具体偏差性质需结合下游指标判断。

#### 可变长度历史怎样接到固定录音续写

续写训练先取同一说话人的连续两段录音 A、B。给定 A 的文本 \(x_A\) 与从 B 提取的说话人嵌入 \(s\)，当前模型只依据这两项信息生成 \(T\) 个声学块 \(\hat z_{A,1:T}\)，并自行决定文本请求时刻。该生成阶段属于前向采样，梯度回传集中到随后 B 的回放步骤。随后把 A 与 B 拼成一个连续语流：去掉 A 的文本结束和音频结束标记，也去掉 B 的音频开始标记，二者直接相接。B 的首块因此始终紧接模型生成的 A 历史，并被监督。

为让 B 开头保留提前量，B 的第一文本块被拆成前缀 P 与其余 R，A 的最后两个声学块插在 P 与 R 之间。回放时 P 只在拼接序列中出现，故动作标签到 P 为止被屏蔽；A 的倒数第二块标 CONTINUE、最后一块标 SWITCH 以请求 R。声学与停止损失只计 B，最后一块才带正停止标签。如果采样或拼接失败，就用 B 的原录音单独训练。重新计算 B 的语言模型状态后，B 的声学监督梯度能经语言模型更新处理 A 的聚合编码器，已经采出的 A 声学块保持固定。

每个 B 块的扩散损失是预测速度与记录目标 \(z_{B,j}-\epsilon\) 的平方误差；对 B 的损失取平均，就为固定续写目标下变化历史提供了一个蒙特卡洛样本。动作分类器与停止预测器各有损失：扩散损失之外，联合目标加入 0.25 倍的文本动作交叉熵和 1 倍的音频动作交叉熵，停止项另算。后训练采样权重中续写任务占 80%，普通与长文合成各占 10%。VAE、语言模型与扩散变换器的逐项冻结清单超出原文披露范围。

三阶段训练成本由原文表中的步数、峰值与最低学习率、键值窗口及旋转位置编码距离上限给出；下面保留完整三个阶段。所有阶段都用 AdamW、全局批大小 64 和序列长度 11,520，步数按每个阶段内的单次训练计。

|  | Initial | Windowed | Post-training |
| --- | --- | --- | --- |
| Steps | 60,000 | 70,000 | 1,000 |
| Peak LR | 10−4 | 5 × 10−5 | 3 × 10−5 |
| Minimum LR | 5 × 10−5 | 3 × 10−5 | 10−5 |
| KV window | None | 10 | 10 |
| RoPE cap | None | 256 | 256 |

初始阶段与窗口阶段是串行关系，后两行则从同一窗口检查点分支，因此后训练对照的起点相同；窗口与距离限制只在后续阶段启用，学习率也逐阶段下调。固定 2:1 对照与自适应初始模型使用同数据、各训练 60,000 步，均采用全上下文设置；窗口阶段只继续训练自适应模型。原表报告步数与超参数，实际墙钟耗时在该表之外。

### 长文与短句评测中的读取准确度和音色保持

#### 评测口径与主结果

Long-VoiceClone-ZH 用 250 篇普通话篇章各配 3 条 4–7 s 提示录音，共 750 个配对样本，文本长 154–2,438 个汉字，覆盖 6 类文体和 5 个长度组。每系统用同一提示单次通读，输入提示录音与整段文本，句间保持连续状态；所有 750 条读数，包括早停，都计入。CER 由自动语音识别（ASR）转写与完整参考算编辑距离，未读后缀按删除计；SIM 是提示与生成语音的 WavLM-Large、ECAPA-TDNN 嵌入余弦；SIM Drop 是首窗相似度减尾窗相似度，保留负值。外部基线中 VoxCPM2 用参考模式，dots.tts-soar 预先接收全文；外部系统与 LongSpeak 的训练数据、参数量和算力各有差异，同起点内部消融用于严格归因。

原文先对每篇章 3 个提示平均，再对 250 篇章等权，计算顺序为篇章内宏平均后再对篇章宏平均；若把 750 条或所有字拼成合并分母，会得到另一种统计口径。CER 越低越好，Mean SIM 越高越好，SIM Drop 越低越好；末列是达到 CER ≥20% 的读数个数，以 750 为分母计数。置信区间用 20,000 次篇章配对自助重采样，保留同篇章的 3 个提示和两系统一起。SIM 作为神经说话人嵌入分数，其听感边界在末节说明。

主基准按系统列出 CER、Mean SIM、SIM Drop 以及 CER ≥20% 读数，下面保留当前可核对的 VoxCPM2 与 dots.tts-soar 两行；原文完整主结果表还给出内部消融与 LongSpeak，本精简表只列这两行。

| System | CER (%)↓ | Mean SIM↑ | SIM Drop↓ | CER ≥20% (n)↓ |
| --- | --- | --- | --- | --- |
| VoxCPM2 | 7.57 | 0.6219 | 0.2413 | 81 |
| dots.tts-soar | 58.35 | 0.6386 | 0.1491 | 517 |

在所列外部系统中，VoxCPM2 的平均 CER 为 7.57%，dots.tts-soar 为 58.35%；dots 的 SIM Drop 为 0.1491，小于 VoxCPM2 的 0.2413，与读取失败较多的方向相反。原文指出 dots 有 133/750 条输出短于 20 s；早停缩短了显露漂移的时长，因此较小的 SIM Drop 需结合读取成绩解释，dots 的 CER ≥20% 读数有 517 条。

原文完整主结果表报告 LongSpeak 平均 CER 为 7.29%、Mean SIM 为 0.7474、SIM Drop 为 0.0513、CER ≥20% 读数为 31。与 VoxCPM2 相比，CER 配对差为 −0.28 个百分点，95% 区间从 −1.32 到 0.71，区间覆盖 0，平均 CER 差异落在可比范围。LongSpeak 的闭合窗 SIM 为 0.7095，VoxCPM2 为 0.5196，差 0.190，95% 区间为 0.174 到 0.206；按相对幅度计，LongSpeak 的 SIM Drop 小 79%，闭合窗 SIM 在 233/250 篇更高。

#### 文本到达是否跟得上节奏

自适应交织的目标落在逐块首字前的到达提前量，总时长平均语速只是间接量。时序实验使用与主基准分开的 30 篇普通话篇章乘 10 条提示，共 300 条读数；固定 2:1 回放复用同一生成语音，只改文本供给时刻，因此比较的是请求时刻。

![原论文 Figure 1：When does the LM receive the words it speaks?](/audio-research-portal/images/papers/2612.42061/figure-1-473dbb145bbb315c.png)

*论文图 1：阅读中累计供文与各语音起始时段文本提前量的对比（原论文 Figure 1）。*

固定 2:1 在 94.4 s 即送完 946 个词元，自适应交织逐步请求到 264.6 s 才送完；固定回放的中位提前量从 0–30 s 的 11.1 s 升到 120 s 以上的 103.6 s，自适应在五个时段只在 0.49 到 0.57 s 之间，红色阴影是匹配边界的中间 50%。固定比例会在停顿后积累文本提前量，自适应直接依据模型状态维持近恒定提前量；该实验固定生成语音，仅隔离请求时刻，时序对 CER 的作用需结合自由生成结果。

原文还为每条读数事后拟合恒速供文率，以逼近对齐起音。随间隔从一个文本块增至八个，该拟合率的提前量绝对变化从 0.394 s 升到 1.065 s，自适应则从 0.120 s 只升到 0.131 s。总平均速率能压低系统性漂移，对于停顿与加速形成的局部波动仍有明显残差；该拟合使用整段已生成语音，属于事后分析。自由生成时，固定 2:1 即使把全文送到所有 750 条，CER 仍为 53.24%，同数据同 60,000 步训练的自适应为 24.16%，并在 250 篇中 212 篇降低 CER；这 212 篇里有 47 篇首尾 SIM 落差反而更大，说明两项指标需并列观察。

#### 说话人相似度随分钟如何变化

按时到达仍需配合声学历史训练，因此主基准按生成时间跟踪提示与合成语音的相似度。图中只纳入两系统都具有每个完整整分钟分数的同一批篇章—提示对：左侧持续 3 分钟队列含 383 个配对样本，中间持续 5 分钟队列含 74 个，右侧两套后训练策略的队列要求两套系统都具备完整 5 分钟评分，共 159 个配对样本；区间为逐点 95% 自助重采样区间，反映篇章变化且固定生成音频。

![原论文 Figure 2：Speaker similarity to the prompt over time.](/audio-research-portal/images/papers/2612.42061/figure-2-fb1fba5e6fa1dfab.png)

*论文图 2：三分钟、五分钟队列及历史训练对照下的说话人相似度轨迹（原论文 Figure 2）。*

左侧与中间子图里，蓝色圆点的 LongSpeak 曲线保持平稳并只缓降，棕色方块虚线的 VoxCPM2 随分钟数持续下降；右子图比较记录历史后训练与 LongSpeak，紫色菱形在下，蓝色圆点在上，二者首分钟接近。原文对应 383 个配对样本中 VoxCPM2 从第 1 到第 3 分钟平均降 0.173，LongSpeak 降 0.006；74 个配对样本中从第 1 到第 5 分钟分别降 0.262 与 0.031。159 个配对样本的 5 分钟队列中，LongSpeak 的 SIM 优势由 0.007 增至 0.085，增加 0.078，95% 区间为 0.061 到 0.095。三个子图分别使用各自队列，解读时按队列分别比较。

#### 短句泛化与统计含义

长文之外，原文在 Seed-ZH 和 Seed-ZH-Hard 上测短句零样本克隆；每个测试集报告五次运行中最低的平均 CER 及那次运行的 SIM，每条话语每指标计 1 分；该口径为短句话语级统计，与长文按篇章宏平均分开。

| Test set | Pairs | CER (%)↓ | SIM↑ |
| --- | --- | --- | --- |
| Seed-ZH | 2,020 | 1.04 | 0.742 |
| Seed-ZH-Hard | 400 | 6.90 | 0.711 |

Seed-ZH 的 2,020 对 CER 为 1.04%、SIM 为 0.742，Seed-ZH-Hard 的 400 对为 6.90%、0.711；难集错误更高且说话人相似度更低。该表只覆盖 LongSpeak 短句克隆，用作短句对照；长文比较和数分钟漂移分别由前文基准与相似度随分钟曲线承担。

### 时序保真、历史消融与敏感性重放的证据

#### 生成历史敏感度如何测量

为直接检查声学历史影响，原文取训练排除的 10 位说话人共 70 对 A/B 片段；每对从模型独立生成 2 次 A 历史，再用完全相同的文本调度、说话人嵌入、流时间与噪声回放 B，比较给定相同目标时预测速度对两种历史的差异。定义 \(D_j=\frac{1}{2m}\|f_\theta(H_j)-f_\theta(H'_j)\|^2\)，其中 \(m=256\) 是坐标数；表内 D 的数值单位是 \(10^{-3}\)，MSE 则覆盖 B 全段。

| Training | D1 | ¯D2–5 s | ¯Dj>1 | MSE |
| --- | --- | --- | --- | --- |
| Recorded | 77.087 | 2.392 | 2.057 | 0.8265 |
| On-policy | 8.520 | 0.571 | 0.433 | 0.8196 |

记录历史训练的第一个 B 块 D 值为 \(77.087\times10^{-3}\)，自身历史训练为 \(8.520\times10^{-3}\)；对后续块区间，原文报告总体分歧下降 78.9%，95% 区间为 70.8% 到 85.6%，进入记录续写 2–5 s 后仍低 76.1%。B 全段 MSE 从 0.8265 降到 0.8196，约降 0.84%，显示单步 MSE 与历史敏感度可呈现不同量级，解释预测差异需结合 D 项。D 刻画预测速度差，波形偏离与人工听感需由各自指标承担。

从 B 的第 2 块开始，2 次回放的解码器都已看到同一段 B 记录前缀，生成 A 已离开扩散器直接局部上下文，仅通过语言模型条件影响后续预测；表内后续块仍有明显分歧，支持误差离开局部解码器上下文后还可经语言模型继续影响预测。

#### 同一步数下换用哪种历史

窗口检查点上两套后训练都只再训 1,000 步，损失权重、B 的监督和拼接流程相同，差别是一套用 A 的记录语音与词对齐，另一套让模型自己生成 A 并决定请求时刻。记录历史使 Mean SIM Drop 从窗口检查点的 0.2462 小幅降到 0.2285；自身历史则降至前文主结果所列的 LongSpeak 水平，并使 LongSpeak 在 250 篇中 218 篇的首尾落差小于记录历史训练。两套回放同时改变了声学历史和文本请求时刻，这一对比是联合效果，单项贡献仍待分离。

生成长度也明显不同：记录历史模型有 154/750 次在单音频块 40 s 上限停止，自身历史只有 1 次。平均删除率为 9.54% 对 2.13%，原文称其差解释平均 CER 下降的 89%；读取最后 1/4 相对前 1/4 的 CER 增量，记录历史为 21.47 个百分点，自身历史为 1.03 个百分点，差 20.44 个百分点，95% 区间为 17.59 到 23.33。较长音频更易显露漂移，停读份额用于定位差距集中位置，因果解释需额外实验。

为匹配两系统的文字进度，原文在两者都处于单块上限以内且 CER 均低于 20% 的 534 对中，对齐最早与最晚可比的 40 字文本跨度。首尾 SIM 落差均值为 0.0960 对 0.0508，差 0.0452，95% 区间为 0.0367 到 0.0539；原文还指出 155 对触及块上限的读数占总 SIM 落差的 74.9%，该比例定位差距集中位置，早停与差距的因果归因需另行检验。

#### 单块供文时刻的局部扰动

时序重放部分进一步在 LongSpeak 3 段读数（篇章 55、213、314）的 182 个可用边界上，把单个文本块分别提前或延后 0.4 s，即两个 200 ms 声学块，保留此前缀、声学输入序列与缓存策略，观察下一次 SWITCH 预测何时发生。下面两行分母各为 182，合并行分母为 364；同一块与一块以内列均为计数，比例需除以对应分母。

| Intervention | Same patch | Within one | Mean \|δ\| |
| --- | --- | --- | --- |
| 0.4 s earlier | 121/182 | 156/182 | 148 ms |
| 0.4 s later | 132/182 | 180/182 | 60 ms |
| Both | 253/364 | 336/364 | 104 ms |

提前 0.4 s 时，下一请求落到原块的比例低于延后情形；延后时 180/182 在 1 块以内，提前时仅 156/182，合并后 336/364 在 1 块以内，平均绝对位移为 104 ms。多数扰动的下一请求变化小于等幅移动，延后情形更稳定。原文还报告提前供文有时使下一请求移动超过干预本身，最大绝对变化 3.2 s，来自 3 段读数的重复观察，样本范围有限；所有回放固定音频，用于观察请求时刻的局部响应，对 CER 的因果效应需由自由生成比较进一步检验。

### 结论适用边界、部署代价与复现前提

#### 指标的感知边界与外推范围

最关键的边界是 SIM 来自 WavLM-Large 与 ECAPA-TDNN 的余弦分数，人工听测暂缺。原文未报告 MOS、CMOS 或 ABX 听众结果，也没有多人逐分钟评分；因此音色保持更好严格指提示与输出的说话人嵌入更接近且随时间下降更小，听感层面的换嗓判断仍待验证。说话人身份在数分钟内如何被听者感知仍待研究，SIM 轨迹用于观察与提示嵌入的差距，尚难分辨模型是在阻止小偏差累积、在已漂移后恢复，或两者兼有。

所有主评测均为普通话音色克隆，LongSpeak 只测 x-vector 提示条件，带录音与其转录的上下文克隆尚待检验；比数分钟更长的稳定性仍待系统验证。训练和评测在说话人层面是否完全隔离，主基准未给可核对审计；受控历史重放虽排除 10 位训练外说话人，却只覆盖 70 对。提示来源还随长度组变化，长度与音源差异并非完全分离。时序重放只取 3 段读数且固定声学输入，用于观察局部请求响应；历史消融同时改变声学历史与请求时刻。即便改进后，数分钟克隆音色仍会继续偏移，只是幅度较小；即使供文准时，读取错误也仍存在。

#### 训练、推理与复现前提

工程成本披露范围有限：原文未报告 GPU 型号数量、训练墙钟耗时、实时因子（RTF）、首包时间（TTFA）、吞吐或显存，也没有报告温度、引导尺度等采样参数，数值需按已披露项解释。能确认的是推理每声学块做 10 步扩散，自回归还需维护每模态至多 10 块的键值缓存和 256 的位置距离上限，每个音频块受最多 200 块即 40 s 限制；长文因此需要分块连续执行，完整波形由连续音频块累积生成。初始、窗口与后训练三阶段的步数、批大小和序列长度已经给出，实际计算规模仍待成本数据量化。

复现时先分清公开状态：作者给出的代码仓库当前可访问，README 只覆盖部分说明；预训练权重、内部训练数据及系统能否直接运行未获所给作者资源证实。原文称 Long-VoiceClone-ZH 提供 750 对的标识与元数据索引，篇章和 4 至 7 s 提示录音仍来自 Long-TTS-Eval、Emilia-ZH 和 DiDiSpeech-2 等原数据集；比较还须复现中文 ASR、文本归一化、WavLM/ECAPA 嵌入、分段与首尾窗口和按篇章宏平均。演示材料可用于对照固定 2:1、记录历史与 LongSpeak 试听；听感结论需受控听众测试。

从整体看，LongSpeak 的主要证据支持一个较窄而清楚的结论：在普通话音色克隆基准上，把供文时刻交给语言模型决定，再用自身生成历史训练固定续写，可同时减少时序失步和长时间说话人嵌入衰减；两项改动互补，当前实验对各自独立贡献的拆分仍有限。平均 CER 的配对区间覆盖 0，音色指标为神经代理，人工听测与算力时延数据尚待补齐，这些前提需与主结果一并保留。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：生成采样率 24 kHz；内部波形 VAE 每 600 个采样点输出 1 个 32 维潜变量，即 25 ms 步长、40 Hz 帧率；聚合编码器每 8 帧组成 1 个 200 ms 声学块，即每秒 5 块、每块对应 4,800 个采样点。提示录音为单声道 16 bit PCM、24 kHz。原文未给离散码本或码率；推理每块做 10 步扩散，文本请求通常提前约 0.5 s，但不需要外部时间戳或预设提前窗，未报告实时因子（RTF）与首包时间。
- **训练与评测数据**：内部训练数据原文报告包含 1,000,000 小时中英文语音短片段（每段不超过 30 s）和 60,000 小时中文录音（每段不超过 120 s）。评测含 Long-VoiceClone-ZH 的 750 对、Seed-ZH 的 2,020 对与 Seed-ZH-Hard 的 400 对，均为普通话音色克隆；Long-VoiceClone-ZH 的 250 篇文本每篇配 3 条 4 至 7 s 提示。原文未披露主评测在说话人层面与训练集是否完全隔离。
- **算力与训练耗时**：原文未披露 GPU、TPU 型号与数量，也未给各阶段实际墙钟耗时、能耗或单卡显存；只报告三阶段步数、全局批大小 64、序列长度 11,520 及各阶段学习率。推理亦未报告实时因子（RTF）、首包时间（TTFA）、吞吐或显存占用。
- **核心超参数与配置**：AdamW，全局批大小 64，序列长度 11,520；三阶段峰值学习率依次为 \(10^{-4}\)、\(5\times10^{-5}\)、\(3\times10^{-5}\)，最低学习率依次为 \(5\times10^{-5}\)、\(3\times10^{-5}\)、\(10^{-5}\)；键值窗口由无到 10 再到 10 块，旋转位置编码距离上限由无到 256。扩散损失之外，文本动作损失权重 0.25，音频动作损失权重 1；文本块约 2–10 个词元，训练提前窗为 0.4–0.8 s。
- **推理速度与部署开销**：原文未报告实时因子（RTF）、首包时间（TTFA）、吞吐、显存或单条时延。已知训练回放与推理每声学块做 10 步扩散；每个音频块最多含 200 个声学块，即 40 s；键值缓存保留提示、首个音频输入及每模态至多 10 块，当前位置到首个音频输入的位置编码距离上限为 256；固定 2:1 对 L1–L2 限 300 s、L3–L5 限 600 s。
- **开源产物与协议状态**：作者给出的代码仓库当前可访问，但 README 只覆盖部分使用说明；所给材料未确认预训练权重、内部波形 VAE 或训练数据已公开下载，也未证明系统可以直接运行。Long-VoiceClone-ZH 的索引说明列出 750 对标识与元数据，篇章和提示录音需回到 Long-TTS-Eval、Emilia-ZH、DiDiSpeech-2 等原数据集获取。原文称演示页提供示例与交互比较。
- **附录与补充材料要点**：附录 A 给出基准的 5 个长度组、6 类文体与提示筛选规则，包括正常化文本完全匹配、DNSMOS P.835 的 SIG 至少 3.3、BAK 至少 3.8、OVRL 至少 3.0，以及半段 CAM++ 嵌入余弦至少 0.60；附录 B 给三阶段训练、训练与推理上限、动作及停止损失和 CER/SIM 计算；附录 C–D 讨论重复朗读与文本请求时序；附录 E 用可对齐文本跨度复核 SIM；附录 F 给 10 位未见说话人重放与分说话人群组结果。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.42061v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同一数据上直接比较固定 2:1 与 Adaptive Interleaving，CER 从 53.24% 降至 24.16%，且报告 212/250 篇胜出与 47 篇 SIM Drop 反向的取舍。

- 核心优势：从同一窗口化检查点开展 Recorded History 与 On-Policy 后训练消融，CER 由 15.57% 降至 7.29%，40 s 块上限读数由 154 降至 1。

- 核心优势：受控重放按 10 名说话人等权报告 j>1 速度分歧下降 78.9%（95% CI 70.8%–85.6%），同时指出总体目标 MSE 仅下降 0.84%。

- 主要短板：LongSpeak 对 VoxCPM2 的 CER 配对差为 -0.28 个百分点、95% CI [-1.32, 0.71] 跨零，不能宣称 CER 显著领先，仅在 SIM 与 SIM Drop 等指标上胜出。

- 主要短板：说话人保持仅用 WavLM-Large 与 ECAPA-TDNN 神经 SIM 轨迹衡量，未报告人工听测或听者对音色漂移的主观判断。

- 主要短板：历史消融同时改变生成语音与文本请求时序，受控历史重放仅 70 对且一名说话人贡献 43 对，不能拆分两因素或证明时序对 CER 的因果作用。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
