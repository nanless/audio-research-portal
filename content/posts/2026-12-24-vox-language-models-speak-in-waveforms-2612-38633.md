---
title: "VOX: Language Models Speak in Waveforms"
date: 2026-12-24
draft: false
tags: [文本到语音, 语音克隆, 流匹配, 自回归模型, 流式处理]
categories: [论文速递]
description: "VOX 用块间因果自回归、块内流匹配和 24 至 96 Hz 波形细化，把预训练 Qwen3-4B 变成无神经编解码器与声码器的零样本波形生成器，在 Seed-TTS-Eval 英文集取得 2.59% WER、0.66 SIM-O 与 3.89 UTMOS，但以 4B 规模、每块 32 NFE、两秒块内前瞻和仅限自动代理指标的证据为代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.38633"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "VOX 如何让预训练语言模型直接在 24 kHz 波形上说话"
paper_digest_original_title: "VOX: Language Models Speak in Waveforms"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.38633v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.38633v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.38633v1.pdf"
paper_digest_version_manifest_sha256: "ae70f2f36eaa9a28edf5e608d95c2596b408ea50bc5d0725f638ba123aaf9ae6"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "VOX 用块间因果自回归、块内流匹配和 24 至 96 Hz 波形细化，把预训练 Qwen3-4B 变成无神经编解码器与声码器的零样本波形生成器，在 Seed-TTS-Eval 英文集取得 2.59% WER、0.66 SIM-O 与 3.89 UTMOS，但以 4B 规模、每块 32 NFE、两秒块内前瞻和仅限自动代理指标的证据为代价。"
paper_digest_reader_sections: [{"heading":"24 kHz 原始波形压到 24 Hz 后，语义对齐、频率细节与说话人条件会相互牵扯","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"块间因果自回归与块内双向流匹配把两秒波形变成可缓存单元","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"声学接地、早期表示对齐与两级波形细化分别负责语音形成和细节合成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"并行前向训练与缓存式迭代推理共享位置编号，但计算图不同","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"Seed-TTS-Eval 英文集上的收益来自直接波形接口，但并非所有指标最优","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"多分辨率、说话人条件与流时间门控的消融显示互补而非替代","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"两秒块、自动代理指标与未确认的公开资源决定复现和部署边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Albert Du"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yanqing Liu"}]
paper_digest_abstract_sha256: "570e8646756c2ad380fb4c859f7a79d95ec99ccb1fb26a1fb4e6cdfd04b78243"
paper_digest_sidecars: {"citation.bib":{"sha256":"096b0807f97ea661a476d1dfa617bffac6693bbf1ce1c3de5fcecf77ed7eb37b","url":"/audio-research-portal/client/papers/2026-12-24/2612-38633/citation.bib"},"citation.json":{"sha256":"c446740ea1aa98c556fa96be0b3fd9be82dc7d27d1ffffe45bbe15de8db0251d","url":"/audio-research-portal/client/papers/2026-12-24/2612-38633/citation.json"},"citation.ris":{"sha256":"e2b54dad0a296533dd75c9d72144ee2f18553e2ebb734db29e64e9f213b68602","url":"/audio-research-portal/client/papers/2026-12-24/2612-38633/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bbeedaf4ed55a4bff5d69bb7047511bf7ec94a9dda7bc7e0090951a87b933569","url":"/audio-research-portal/client/papers/2026-12-24/2612-38633/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5b43be7939c9199985c3af46f676a9bfa7f60ae6f2eba2b5d03c6e26c5bfaf80"
paper_digest_api_reader_plan_sha256: "48dd31f4c116d202f8d87f3c4371e65ae19d9c6fceb06c05d09bcedab0fc3bb2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "712fb28a6205dd5423b470704a6dced246ead720b7a93d7872b60ab7cccc4044"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3915daba7539b45e32999d650ea249f898e37b831023da89faa3df7d2d49b4af"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0161447172a1b76a3ee021717d4607aa396770bcb845c5286486f2c94af111f5"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "45039ba8295f8f10797b23a0002b5dc10f0125018b60189d2eb47f956e2f8613"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 VOX 如何让预训练语言模型直接在 24 kHz 波形上说话

> 英文题目：*[VOX: Language Models Speak in Waveforms](https://arxiv.org/abs/2612.38633v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.2/10 | 技术严谨 6.4/10 | 实验充分 6.4/10 | 清晰度 6.8/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Albert Du：机构信息未能从 arXiv PDF 文本可靠映射
- Yanqing Liu：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 零样本文本到语音合成（text-to-speech，TTS）以文本和未见说话人的参考波形为输入，要求输出对应文本和同一说话人音色的语音。主流系统先把声音压缩为离散神经编解码词元、连续低维表示或梅尔谱，再由语言模型（large language model，LLM）或流匹配模型生成，并交给独立声码器还原；中间压缩与重建误差难以在主生成目标中共同修正。首批直接在波形空间工作的非自回归扩散 Transformer（Diffusion Transformer，DiT）需要预先估计整句时长，不能复用键值缓存（KV-cache），也不便于与文本在同一个因果解码器中联合训练。当每个波形片段（patch）放大到 1,024 点，即 24,576 Hz 下的 41.67 ms 和 24 Hz patch 率时，还会出现文本语义难以对齐波形相位、单一粗粒度状态难以合成高频谐波，以及全局音色与局部提示声学纠缠三个问题。

**核心思路与方法架构：** VOX 沿用 Dragon-FM 的分块自回归流匹配，保留块间因果历史与块内并行去噪，但删除离散神经编解码器、外部时长预测器和独立声码器，把目标直接改为无损的 24,576 Hz 原始波形。目标波形按 1,024 点无重叠切成 patch，再由 48 个 patch 组成 2 s 的自回归块（chunk）。训练时文本、参考提示 patch 和干净历史块遵循因果注意力，当前加噪块只在自身内部双向注意，不能看到未来块。设当前干净块为 \(X^{(k)}\)、噪声为 \(z^{(k)}\sim\mathcal{N}(0,I)\)，在流时刻 \(t\) 构造 \(y_t^{(k)}=(1-t)z^{(k)}+tX^{(k)}\)，由预训练初始化的 36 层 Qwen3-4B 与输出模块直接预测干净波形，即 x-prediction，再换算为速度目标。输入的 patch 表示还叠加冻结预训练波形编码器提供的残差特征，即 Acoustic Grounding；网络先形成 24 Hz 的语义—韵律状态和粗波形，再经 4 倍上采样、每个词元含 256 点的 96 Hz 谐波细化器与含噪状态融合，输出 1,024 点原始波形。训练还用冻结 WavLM-Large 特征对中层隐藏状态做仅限早时段的表示对齐（representation alignment，REPA），用冻结 ECAPA-TDNN 从完整、未截断参考波形提取的 256 维向量向两级网络注入零初始化说话人条件，并在晚时段施加说话人监督与梅尔谱监督；停止头逐 patch 输出结束概率。

**关键实验与核心代价：** 论文用 Whisper-large-v3 计算词错误率（word error rate，WER，越低越好 ↓），用经说话人验证微调的 WavLM-Large 计算与原始参考提示的余弦说话人相似度 SIM-O（越高越好 ↑），并报告 UTMOS 预测自然度（越高越好 ↑）；UTMOS 不是人工平均意见分。在 Seed-TTS-Eval（EN）中，WavTTS 的 WER 1.50% 低于 VOX +SWA 默认设置的 2.59%，LongCat-AudioDiT 的 1.94% 和 Spark-TTS 的 1.98% 也低于 VOX；CosyVoice 2 的 2.57% 与 VOX 48 NFE 的 2.57% 相等。SIM-O 上 LongCat-AudioDiT 的 0.76 高于 VOX 的 0.66，而 VOX 高于 WavTTS 的 0.65 和 BareWave 的 0.60；UTMOS 上 WavTTS 的 3.92 略高于 VOX 的 3.89，VOX 又高于 BareWave 的 3.72。转到 LibriSpeech-PC test-clean，VOX 的 SIM-O 0.648 高于 BareWave 的 0.614，但 BareWave 的 WER 2.88% 低于 VOX 的 3.09%。代价体现在实时因子（real-time factor，RTF，越低越好 ↓）和首块时延 TTFB（越低越好 ↓）：8 NFE 时 RTF 为 0.575，但 WER 已升至 5.63%；16 NFE 时 RTF 为 0.912、TTFB 为 2,164 ms，WER 退到 2.97%；默认 32 NFE 的 RTF 为 1.593、TTFB 为 3,429 ms，且这些数字来自未优化推理。消融中，改用 v-prediction 会使 WER 从 2.92% 恶化到 12.92%，去掉 WavLM REPA 后变为 3.50%，说明直接预测干净样本与早时段表示约束都很重要。

**适用边界与深读导览：** 结论目前只在英文朗读式零样本 TTS、固定 2 s chunk 和 1,024 点 patch 下成立；论文没有多语种、噪声或口音、较短 chunk、跨域部署及与其他模态联合训练的实验，也没有人工听测。深读时应核查早、晚流时刻阈值均未给出数值但公式包含等号、停止阈值及比较符缺失、所谓多分辨率与说话人条件“正交”的消融缺少双关闭基线，以及阶段诊断以均值声称接缝连续等证据边界。论文所称“首个 AR Waveform Space benchmark”是建立比较类别，并非发布新的评测基准数据集；训练和评测所用说话人编码器在原文中声明分离，但未给完整模型标识与层配置。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 24 kHz 原始波形压到 24 Hz 后，语义对齐、频率细节与说话人条件会相互牵扯

零样本文本到语音（TTS）的输入是文本与一段说话人提示，输出是目标语音。主流系统先把波形压成离散神经编解码器词元、连续潜变量或梅尔频谱，再由序列模型与独立声码器还原。码本量化引入细节损失并拉长序列；连续潜变量和梅尔频谱把高频重建交给外部声码器，声码器误差因而留在同一次训练之外。

VOX 直接生成 24 kHz 原始波形。每 1,024 个采样点组成一个波形片，在 24,576 Hz 下每片约 41.67 ms，对应 24 Hz 帧率；每 2 秒块恰好有 48 片。如此粗的片把多个基音周期和瞬态压到一次预测中，形成三处牵连：文本语义与波形相位的对齐困难；单一 24 Hz 状态要兼顾长时韵律与 4–12 kHz 谐波；仅靠提示前缀容易把全局音色与提示中的噪声或局部声学绑在一起。

WavTTS 与 BareWave 同样在原始波形上生成，采用从零训练的非自回归扩散 Transformer，依赖预先给定的总时长，缺少跨块键值缓存复用，与文本交替放入因果语言模型的训练结构也有隔阂。VOX 把 2 秒波形块之间的因果自回归、块内双向流匹配、可学习停止头、24 Hz 到 96 Hz 的波形细化以及分时监督收进同一训练流程，逐采样保留波形，跳过有损词元瓶颈。

每个活动块从高斯噪声出发，按线性插值路径逐步回到干净波形。网络直接预测当前块的干净波形 \(\hat{X}^{(k)}\)，再用该预测与当前含噪状态 \(y_t^{(k)}\) 之差换算瞬时速度。块间注意力覆盖文本、提示和已清洗的历史波形；块内注意力先屏蔽同块干净目标，再允许各波形片双向互看，以共同确定局部相位和韵律。干净前缀与历史块写入键值缓存，并在流匹配迭代期间维持原值；当前块完成后，其最终干净波形追加到缓存，供下一块查询。历史块的键和值因此只计算一次，块内各迭代步共享同一缓存，省去全句逐轮双向注意力。

推理默认采用 16 步二阶中点法，每步计算两次函数评估，共 32 次函数评估（NFE）；条件分支与无条件分支合批为一次前向计算。接到每一片最终隐藏状态上的轻量停止头给出停止概率，当前活动块内某位置的概率越过阈值就终止生成并裁掉尾部静音；概率恰好等于阈值时的动作与阈值数值在原文中留空。这一机制省去事先预测整句时长。语义骨干在 24 Hz 下给出每片对应 1,024 个采样点的语义与韵律状态；细化器把该状态沿时间轴上采样 4 倍，与当前含噪波形按每单位 256 个采样点重组，并结合流时间与同一套解耦说话人条件融合残差，最终在 24 kHz 原始采样坐标直接输出波形，省去独立声码器。

### 块间因果自回归与块内双向流匹配把两秒波形变成可缓存单元

#### 相对 Dragon-FM 与原始波形扩散模型的增量

相对直接前身 Dragon-FM，VOX 保留“块间自回归、块内并行去噪” 的骨架，并把 12.5 Hz FSQ 神经编解码器及其因果逆短时傅里叶变换解码器换成完整的 1,024 点原始波形片。相对 WavTTS 的 160 点、16 kHz 波形片和 BareWave 的 768 点、24 kHz 波形片，VOX 的 24 Hz 单元更粗，并借助预训练 Qwen3-4B、96 Hz 细化器和完整键值缓存形成因果流式接口。

总览图给出从文本、提示和干净历史块到最终 24 kHz 波形的各支路，也标出两阶段细化与说话人嵌入的注入位置。

![原论文 Figure 1：Overview of VOX. A pretrained text LLM (Qwen3-4B) processes text tokens, a rawwaveform speaker…](/audio-research-portal/images/papers/2612.38633/figure-1-127852bbbf192d62.png)

*论文图 1：VOX 总览：24 Hz 语义主干与 96 Hz 谐波细化器在说话人嵌入和时间门控条件下，把文本、提示及干净历史合成为 24 kHz 原始波形（原论文 Figure 1）。*

总览从左上的完整干净参考波形抽出独立音色支路，经冻结 ECAPA-TDNN 得到 256 维归一化嵌入，再以零初始化投影分别送入语义主干与谐波细化器。左下的文本词元、提示波形片、过去 2 秒的干净历史块和当前含噪块汇入语义主干；主干同时产生粗波形估计与停止概率，细化器再融合当前含噪状态并输出 48×1,024 的 2 秒波形。

#### 以 1 秒波形核算一次端到端张量流

为便于核算，取 1 秒、24,576 Hz 的目标波形，它是 24 个 1,024 点波形片，形状为 24×1,024；实际封块时每两块并成 48×1,024 的 2 秒单元。文本经 BPE 后长度为 \(M\)，隐藏宽度为 \(d\)，这两项在原文中留空。含噪状态 \(y_t\) 与目标同形，语义主干在 \(K=48\) 个位置输出隐藏状态 \(h\) 与粗波形 \(\hat{X}_{\mathrm{coarse}}\)；4 倍上采样后变成 192×256 的 96 Hz 序列，与当前含噪块重排后的同一形状逐点融合，最终还原为 48×1,024。若只看 1 秒样本，上述 48 改为 24，192 改为 96。

说话人向量是独立连续向量，通过投影直接融入两个阶段的特征；声学码本负责离散项检索，评估用说话人验证器负责相似度打分，二者与该注入路径分开。每个波形片还有一个停止概率，共 48 个位置。文本长度、Qwen3-4B 隐藏宽度、声学接地残差投影维度和说话人投影后的维度在原文中留空，核算时按已知形状参数处理。

### 声学接地、早期表示对齐与两级波形细化分别负责语音形成和细节合成

#### 声学接地与早期表示对齐

为让粗波形片先学到“说什么” 的语音骨架，声学接地把冻结波形编码器抽出的特征经时间条件残差投影加到波形片输入上，使 24 Hz 主干在处理文本与历史前获得局部声学先验。原文对该冻结波形编码器的具体型号和残差宽度留空；该支路负责输入条件，最终重建由细化器完成，输出保持在原始采样坐标。

WavLM 表示对齐约束主干中间层。取自 Qwen3-4B 第 12 层的中间隐藏状态经轻量投影后，与冻结 WavLM-Large 对干净目标波形的特征作余弦对齐，并按时间插值到波形片位置。该损失只在 \(t\le t_{\mathrm{repa}}\) 的早期去噪区间生效，\(t_{\mathrm{repa}}\) 数值在原文中留空。对齐头只在训练阶段启用，推理开销为零。这样早期步骤被拉向语音与词汇结构，高 \(t\) 区间承担摩擦音、瞬态与静音纹理。

#### 96 Hz 细化与全局说话人条件

频率瓶颈由 2 级原始波形层级化解。24 Hz 语义主干先给出粗粒度波形和隐藏状态，谐波细化器把隐藏状态沿时间上采样 4 倍到 96 Hz，每单位对应 256 个采样点，并与当前含噪状态、流时间及说话人向量融合。时间门在低 \(t\) 抑制含噪状态直接泄漏，在高 \(t\) 允许细相位通过，最终在原始采样坐标输出波形，省去外接声码器。

说话人条件取自完整的干净参考波形，经冻结 ECAPA-TDNN 编码并作 L2 归一化，得到 256 维向量；该支路与截断的提示波形片路径、WavLM 表示对齐器以及评估用说话人验证器彼此独立。向量通过零初始化投影注入语义主干和谐波细化器，训练初期的主干扰动因此得到缓冲。训练还在高流时间 \(t\ge t_{\mathrm{spk}}\) 对有效语音片段加入说话人余弦约束，并联合晚时梅尔重建、流匹配均方误差、停止二元交叉熵与早期对齐项；门控时刻、速度项权重和部分投影维数在原文中留空。冻结组件包括 WavLM、ECAPA-TDNN、声学接地编码器与评估器；主干、细化器、投影及停止头参与参数更新。

### 并行前向训练与缓存式迭代推理共享位置编号，但计算图不同

#### 从并行掩码训练到缓存式迭代推理

训练时一次并行前向即可把文本、提示、全部干净历史块与全部含噪目标块放入同一注意力掩码；下面的对照图分别标出可见位置与需要屏蔽的位置。

![原论文 Figure 2：Hybrid Causal–Blockwise Attention and KV-Cached Chunk-AR Decoding.](/audio-research-portal/images/papers/2612.38633/figure-2-6df2e399f317b013.png)

*论文图 2：混合因果块内掩码与键值缓存逐块解码：左为并行训练时的可见关系，右为当前两秒块在冻结缓存上的迭代求解（原论文 Figure 2）。*

左面板中，文本、提示与干净历史块内部按严格因果三角可见；每个含噪 2 秒块只访问干净前缀和更早历史，同块干净目标由掩码屏蔽，块内各波形片之间可以双向互看。右面板中，推理把干净前缀冻结在键值缓存，只让当前 48 片噪声块在固定缓存上反复求解，再把生成的干净块追加进去。

训练与推理共享“左侧噪声、右侧干净” 的时间方向：\(t=0\) 对应标准高斯噪声，\(t=1\) 对应干净波形。训练在 \(t\in[0,1)\) 采样并构造 \(y_t\)，网络直接预测干净块，再由预测值与当前含噪状态之差除以 \(\max(1-t,\epsilon_{\min})\) 得到瞬时速度；\(\epsilon_{\min}>0\) 用来稳定 \(t\to1\) 附近的计算，其具体数值在原文中留空。推理从 \(t=0\) 的随机噪声沿同一参数化积分到 1，因此整条路径沿噪声到干净波形的方向推进。

#### 停止条件与数值求解

每个位置的对数几率经 Sigmoid 化为停止概率，训练只对经过条件增强的样本计算二元交叉熵；启用时机为语音对齐稳定之后，具体步数在原文中留空。推理时，当前块内某个位置的概率越过阈值 \(\tau_{\mathrm{stop}}\) 就终止并裁掉尾部静音；块间干净历史 \(X^{(<k)}\) 与生成的干净块共享连续位置编号，使训练掩码与推理缓存沿用同一位置语义。

推理在每个当前块上采用 16 步二阶中点求解器，每步 2 次函数评估，每 2 秒块共 32 次函数评估（NFE）；条件分支与无条件分支合批为一次前向，因此有效顺序解码率约为每 2 秒块 32 次评估折算出的 16 次/秒。偏移后的幂次时间网格把更多步数放在早期语音形成段，生成的干净块随后追加到键值缓存。训练在 8× A100 上以全分片数据并行、AdamW 和梯度裁剪运行，随机权重平均取 120,000 至 140,000 步检查点；学习率、批大小、裁剪阈值和完整步数在原文中留空。

### Seed-TTS-Eval 英文集上的收益来自直接波形接口，但并非所有指标最优

#### 指标来自识别器与预测器，与时域听测分开

零样本评测在 Seed-TTS-Eval 英文子集和 LibriSpeech-PC test-clean 上进行。词错误率（WER）由 Whisper-large-v3 转写后计算；SIM-O 由说话人验证微调的 WavLM-Large 对参考提示与输出计算余弦相似度；UTMOS 是预测自然度分数。这三类都是自动指标，与时域人工平均意见分（MOS）听测分开；所给材料对听众数、置信区间或盲听 ABX 结果留空。原文主表还列出参考真值的 WER 1.79%、SIM-O 0.73、UTMOS 3.53，其代理自然度低于多个生成系统，可见 UTMOS 只作代理分数。

公平性也受训练条件影响：VOX 是 4B 参数、100,000 小时 Emilia 训练；WavTTS 为 673M、100,000 小时 Emilia；BareWave 为 984M、19,400 小时英文；CosyVoice 2 为 618M、167,000 小时多语种；LongCat-AudioDiT 为 1,420M、100,000 小时多语种。各基线部分数值转引原文论文并沿用不同训练规模，架构差值需与训练规模差异一并考虑。原文对 WER 是先按句宏平均还是按全部参考词数与错误数合并统计留有空缺，因此这里保留其报告值。

下表列出同一评测表可直接核对的若干配置。

| 模型或配置 | WER | SIM-O | UTMOS |
| --- | --- | --- | --- |
| VOX（+SWA，默认 32 NFE） | 2.59% | 0.66 | 3.89 |
| VOX（+SWA，48 NFE） | 2.57% | 0.67 | 3.90 |
| VOX 基础版（32 NFE） | 2.92% | 0.65 | 3.88 |

在可核对项中，32 NFE 加随机权重平均把基础版从 2.92% WER、0.65 SIM-O、3.88 UTMOS 改到 2.59%、0.66 与 3.89；增至 48 NFE 再小幅变为 2.57%、0.67 与 3.90。相对 BareWave，报告段称 SIM-O 高 0.06–0.07、UTMOS 高 0.17–0.18；相对 WavTTS，SIM-O 从 0.65 提高到 0.66–0.67，UTMOS 3.89–3.90 则比 WavTTS 的 3.92 低 0.02–0.03。完整主表中，WavTTS 的 WER 为 1.50%、F5-TTS 为 1.65%、ZipVoice 为 1.60%、BareWave 为 1.75%，均低于 VOX 的 2.59%；LongCat-AudioDiT 的 SIM-O 0.76、MaskGCT 的 0.71、ZipVoice 的 0.70 也高于 VOX 的 0.66。VOX 的收益集中在省去词元与声码器的直接波形接口，以及相对部分波形模型的相似度；全指标比较中仍有多项由其他系统领先。

#### 跨集泛化与实时代价

在 LibriSpeech-PC test-clean，VOX（+SWA，32 NFE）为 3.09% WER、0.648 SIM-O、3.96 UTMOS。CosyVoice 2 报 2.05% WER 与 4.38 UTMOS，BareWave 报 2.88% WER 与 4.01 UTMOS，该项上两系统领先；VOX 的说话人相似度 0.648 在所列系统里次于 CosyVoice 2 的 0.659，高于 BareWave 的 0.614、F5-TTS 基础加 Vocos 的 0.597 与 E2-TTS 基础的 0.632。这里 VOX 用 100,000 小时 Emilia，而 F5-TTS、BareWave、E2-TTS 等使用 19,400 小时英文数据，跨行差距同样混有数据规模因素。

速度方面，默认 32 NFE 在纯 Python PyTorch 即时执行模式、单张 A100 80 GB PCIe、批大小 1 下，对 20 条平均 9.7 s 多块话语测得实时因子（RTF）1.593、首个音频块时延（TTFB）3,429 ms；RTF 高于 1，处于实时线之外。降到 16 NFE 后 RTF 0.912、TTFB 2,164 ms，WER 升到 2.97%；8 NFE 时 RTF 0.575，WER 达 5.63%。升到 48 NFE 时质量略好，RTF 与 TTFB 又增到 2.263 和 4,683 ms。该测量采用关闭编译、计算图捕获、量化及张量运行库优化的纯即时执行环境；这些数字描述给定工程实现，后续优化空间另计。

### 多分辨率、说话人条件与流时间门控的消融显示互补而非替代

#### 多分辨率细化与全链路说话人条件

下表比较只有全局说话人条件、只有多分辨率细化，以及两者同时启用的 3 种受控配置；原表第 4 列表头为空，末列把 WER 与 SIM-O 写在同一标题中，阅读时按数据格位置对应。

| Architecture Variant | Multi-Res. | Spk Cond. |  | WER↓SIM-O↑ |
| --- | --- | --- | --- | --- |
| Spk-Only (no Refiner) | × | ✓(LLM) | 3.25 | 0.61 |
| Multi-Res.-Only | ✓ | × | 3.52 | 0.56 |
| VOX Joint (Full-Chain) | ✓ | ✓(Both) | 2.92 | 0.65 |

只有多分辨率细化时 WER 为 3.52%、SIM-O 为 0.56；细波形结构本身主要处理局部细节，跨块音色由全局说话人条件和联合目标共同约束。只有说话人条件时为 3.25% 与 0.61；全局音色条件单独使用时，高频与瞬态重建仍由扁平结构承担。两者合用得 2.92% 与 0.65，词错误率和相似度同步改善，支持二者互补。该比较来自同一训练配方内的联合变化，单个组件的独立贡献需按整行配置理解。

#### 对齐层深度与训练目标

下表把早期 WavLM 对齐分别加到 36 层主干的第 8、12、24 层，层号旁百分数是原文给出的相对深度。

| REPA Layer (Qwen3-4B) | WER↓ | SIM-O↑ |
| --- | --- | --- |
| Layer 8 (22% depth) | 3.21 | 0.645 |
| Layer 12 (Default, 33%) | 2.92 | 0.650 |
| Layer 24 (67% depth) | 2.96 | 0.634 |

三行中，第 12 层报 2.92% WER 与 0.650 SIM-O，优于第 8 层的 3.21% 与 0.645，也优于第 24 层的 2.96% 与 0.634；测试范围限于这三个深度，其他层的表现留待后续验证。

下一张表隔离流参数化、声学接地以及早期对齐和晚时梅尔损失的流时间门控；其中 dBFS 越负表示静音底噪越低，箭头向下为优。

| VOX Training / Objective Variant | WER (%)↓ | SIM-O↑ | UTMOS↑ | Silence Floor (dBFS)↓ |
| --- | --- | --- | --- | --- |
| VOX (Full, Base) | 2.92 | 0.65 | 3.88 | −68.4 |
| Parameterization & Frontend (Wall 1) |  |  |  |  |
| v-prediction (instead of x-prediction) | 12.92 | 0.15 | 2.00 | −44.2 |
| w/o Acoustic Grounding (Linear Patch Proj.) | 3.10 | 0.62 | 3.81 | −64.4 |
| Flow-Time Supervision Decoupling (Walls 1–2) |  |  |  |  |
| w/o WavLM REPA (λrepa = 0) | 3.50 | 0.56 | 3.72 | −51.4 |
| Full-t WavLM REPA (t ∈[0, 1], un-gated) | 3.70 | 0.61 | 3.69 | −48.4 |
| Full-t Chunk Mel Loss (t ∈[0, 1], un-gated) | 3.80 | 0.60 | 3.71 | −50.1 |

表中差异最大的单项是改用速度预测：WER 从 2.92% 恶化到 12.92%、SIM-O 从 0.65 降到 0.15、UTMOS 降到 2.00，说明在这组大波形片上直接预测干净状态优于预测速度。去掉声学接地把 WER、SIM-O、UTMOS 改到 3.10%、0.62、3.81，显示输入侧冻结声学先验具有独立贡献。去掉 WavLM 对齐或把它从早期门控扩展为全时间时，静音底噪从 −68.4 dBFS 升到 −51.4 dBFS 或 −48.4 dBFS；把晚时梅尔损失改成全时间也升到 −50.1 dBFS，且 WER 达 3.80%。原文解释为高流时间仍强制语义特征会与零幅度静音抑制冲突，低流时间用绝对值梅尔重建会把早期高斯噪声抹进清音区间。

#### 同一检查点的 2 级输出诊断

最后一张表比较同一训练检查点的 24 Hz 主干输出与 96 Hz 细化输出，共抽 100 条随机多块话语；它衡量同一检查点的声学变化，与另训一个省去细化器的对照模型分开。

| VOX Decoding Stage Output | 4–12 kHz Ratio↑ | Silence Floor (dBFS)↓ | Boundary ∆LSD (dB)≤0 |
| --- | --- | --- | --- |
| Stage 1: Semantic Backbone (24 Hz, 1,024-pt) | 4.66% | −64.8 | −0.15 |
| Stage 2: Harmonic Refiner (96 Hz, 256-pt) | 5.10% | −68.4 | −0.79 |

细化后 4–12 kHz 能量比从 4.66% 增至 5.10%，静音底噪由 −64.8 dBFS 降至 −68.4 dBFS，块边界相对对数谱跃变由 −0.15 dB 变为 −0.79 dB。边界量定义为接缝对数谱距离减内部对数谱距离，原表规定数值 \(\le0\) 表示与内部音素过渡相近的连续；两行都满足 \(\le0\)，细化后更负。这些诊断限于高频能量、静音和谱连续性，主观听测与置信区间留待补充。

### 两秒块、自动代理指标与未确认的公开资源决定复现和部署边界

证据范围止于英语零样本 TTS 与固定 2 秒块。多语种、跨语种、500 ms、1 s 或 3 s 等不同块长及不同波形片大小均列为未来工作，与文本及其他模态联合训练后的结果也留待后续；主结果采用 Whisper、说话人验证器和 UTMOS 三类自动指标，人工听测、置信区间或失败样例统计尚待补充，可懂度、相似度、自然度与真实听感之间的差距因而只由代理分数间接反映。

效率上，默认 32 NFE 的给定实现慢于实时；降到 16 NFE 才在单一纯即时执行测量中达到 RTF 0.912，词错误率同时上升；论文提出用一致性模型或 MeanFlow 压到 1–4 NFE，属于未来方向，相应质量与硬件数据留待补充。2 秒块内的双向处理带来块内前瞻并抬高首块时延；长度超过一块时，当前块求解完成后才追加并继续。动态停止阈值、偏移时间网格参数和不同求解器的边界行为在原文中留有空缺。

从执行顺序看，块内流匹配迭代完成之后，最终波形才写入缓存，因此首块等待与后续块的连续生成共享同一求解预算。停止判定发生在活动块内并决定裁切位置，与块内求解各司其职。偏移时间网格把更多离散步放在低流时间阶段，让音素形成先获得足够预算；若把离散预算从低流时间移开，原文的受控诊断显示相对词错误率会上升超过 50%。减少函数评估次数会同时缩短串行循环并改变离散误差，表中词错误率、说话人相似度、自然度、实时因子与首块时延随次数一起变化，因此比较不同次数时需同时看质量与成本。

#### 复现信息的缺口

复现上，原文给出 Qwen3-4B、36 层、100,000 小时 Emilia、8× A100、优化器矩衰减、两个损失权重、第 12 层对齐和 120,000 至 140,000 步检查点平均；学习率、批大小、裁剪阈值、引导强度、停止阈值、3 个流时间门控阈值、投影维度、冻结波形编码器型号以及训练与验证切分在原文中留白。所给材料中，可确认的代码、权重、数据包或演示下载来源、附录和完整复现实验步骤均缺位；列出 Emilia、Seed-TTS-Eval、LibriSpeech-PC 的名称与形成可运行包是两件事。

#### 部署约束与验证需求

工程选型上，VOX 的价值在于把原始波形块直接放进因果语言模型，并让解码次数成为推理时可调旋钮；全指标对比中另有多项由其他系统领先。采用它需要接受 4B 模型规模、每块数十次函数评估、2 秒块前瞻和即时执行模式下高于 1 的实时因子。面向真实部署还需独立验证长文本稳定性、跨块说话人漂移、静音尾部裁剪误差和环境噪声下的鲁棒性；论文对高风险语音克隆只提出明示同意、不可感知水印与合成语音检测等要求，实现或评测留待后续。

在系统层面，仍需把求解次数、批处理与硬件调度一起统计：单条批大小为 1 的测量只给出单请求延迟，并发时的尾延迟和显存占用另需测量；量化后数值误差与停止判定也可能变化。论文只报告启用纯即时执行、关闭计算图编译、张量推理优化或量化时的平均实时因子和首块时延，并发请求或不同求解器配置下的最坏等待分布留待补充。因此默认次数与低次数之间的选择，需要同时结合平均质量、平均时延、服务端吞吐、流式到达间隔与显存预算。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输出为 24 kHz 原始波形，精确采样率为 24,576 Hz；每个波形片 1,024 个采样点，约 41.67 ms，对应 24 Hz 帧率；两秒块含 48 个波形片，谐波细化器采用 96 Hz、每单位 256 个采样点。原文未披露量化位深、码率及块外额外前瞻窗口；块内双向处理的窗口为一个两秒块。
- **训练与评测数据**：使用 100,000 小时 Emilia 语音训练，重采样至 24,576 Hz 并作有效语音均方根归一化；评测为 Seed-TTS-Eval 英文子集与 LibriSpeech-PC test-clean。对照系统使用 19,400 至 250,000 小时不等数据及多语种语料；原文未给出训练与验证切分细节。
- **算力与训练耗时**：训练使用 8× A100 GPU 与全分片数据并行并作梯度裁剪，原文未披露训练总时长和显存。推理延时在单张 NVIDIA A100 80 GB PCIe、批大小 1、纯 Python PyTorch 即时执行模式下测量，未用编译、CUDA Graph、TensorRT、vLLM 或量化。
- **核心超参数与配置**：初始化自 36 层 Qwen3-4B；AdamW 的一阶、二阶矩衰减分别为 0.9 与 0.95；对齐损失权重 0.05，说话人损失权重 0.14；停止损失只含条件样本；推理为 16 步二阶中点求解器、每两秒块 32 次函数评估；权重平均取 120,000 至 140,000 步检查点。学习率、批大小、引导强度、采样温度、各时间门控阈值与停止阈值数值原文未披露。
- **推理速度与部署开销**：模型为 4B 参数；每两秒块 32 次函数评估时有效顺序解码率为 16.0 次/秒。未优化单 A100、批大小 1 的报告中，32 次函数评估的实时因子为 1.593、首个音频块时延 3,429 ms；16 次时为 0.912 与 2,164 ms；48 次时为 2.263 与 4,683 ms。测量基于 20 条平均 9.7 s 的多块话语，不能直接外推到优化部署。
- **开源产物与协议状态**：所给材料没有可确认的作者代码、模型权重、训练数据包或演示下载来源，也未说明许可证；仅凭论文叙述不能认定已公开或可直接运行。列出 Emilia、Seed-TTS-Eval 与 LibriSpeech-PC 的名称不等于提供所需数据包或复现脚本。
- **附录与补充材料要点**：所给材料未见附录；正文未给出完整超参、数据切分、检查点清单或开源复现实验步骤。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.38633v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将分块自回归流匹配直接用于 1,024 点原始波形，去除离散神经编解码器、独立时长预测器和声码器，并给出 24→96 Hz 两级细化结构。

- 核心优势：在 Seed-TTS-Eval(EN)与 LibriSpeech-PC 两个公开英文划分上报告了可核对结果；默认 VOX+SWA 的 SIM-O 0.66 与 0.648 分别高于 BareWave 的 0.60 与 0.614。

- 核心优势：x-prediction、Acoustic Grounding 与早时段 WavLM REPA 均有直接退化消融，SWA 也改善三项主指标，关键组件作用有配对数据支撑。

- 主要短板：VOX 并非全指标领先：Seed-TTS 默认 WER 2.59% 落后 WavTTS 的 1.50% 等系统，SIM-O 0.66 低于 LongCat-AudioDiT 的 0.76，UTMOS 3.89 低于 WavTTS 的 3.92；LibriSpeech 上 WER、SIM-O 和 UTMOS 均低于 CosyVoice 2。

- 主要短板：评测没有人工听测、听者数、置信区间或显著性检验，仅用 UTMOS 预测分数表征自然度，且未报告停止头准确率、提前或延迟停止率及停止阈值敏感性。

- 主要短板：多分辨率与说话人条件所谓“正交”消融缺双关闭基线，外部基线未统一重训且 VOX 使用 4B 预训练主干，使原始波形收益与预训练规模收益未完全分离。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
