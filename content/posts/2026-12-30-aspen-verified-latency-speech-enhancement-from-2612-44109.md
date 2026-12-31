---
title: "ASPEN: Verified-Latency Speech Enhancement from Zero to Eight Milliseconds"
date: 2026-12-30
draft: false
tags: [语音增强, 信号处理, 状态空间模型, 端侧运行, 实时处理]
categories: [论文速递]
description: "ASPEN 用长分析窗保持频率分辨率、短合成窗单独定义 0 至 15.875 ms 延迟，并以扰动未来输入的测试核验延迟；1.40 M 模型在 7.875 ms 下超过两个 32 ms 基线的全部指标，但更长延迟系统仍在 PESQ 上领先，参数量、跨帧状态、权重复用、定点误差和片上内存共同构成部署代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.44109"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "非对称重叠相加如何把语音增强延迟压到数毫秒"
paper_digest_original_title: "ASPEN: Verified-Latency Speech Enhancement from Zero to Eight Milliseconds"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.44109v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.44109v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.44109v1.pdf"
paper_digest_version_manifest_sha256: "0fa0569f253bb62ace3f1b048b83b614945f3f1367b8760131528b7f7c432ed4"
paper_digest_primary_task: "语音增强"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-enhancement","label":"语音增强"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"setting","id":"setting.on-device","label":"端侧运行"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "ASPEN 用长分析窗保持频率分辨率、短合成窗单独定义 0 至 15.875 ms 延迟，并以扰动未来输入的测试核验延迟；1.40 M 模型在 7.875 ms 下超过两个 32 ms 基线的全部指标，但更长延迟系统仍在 PESQ 上领先，参数量、跨帧状态、权重复用、定点误差和片上内存共同构成部署代价。"
paper_digest_reader_sections: [{"heading":"几毫秒延迟与频率分辨率为何互相牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"长分析窗固定频率分辨率，短合成窗单独给出延迟","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"逐频点时间卷积与频带共享状态空间估计复增益","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"宽信噪比混合训练、复合损失与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"域内主对照、外域测试与输入输出延迟证书","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"参数规模、频带共享与训练配方的代价分解","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"8 位权重量化、内存流量与单片机上的时限","index":7,"kind":"reproduction","roleLabel":"复现核对"},{"heading":"适用边界、未验证听感与复现前置条件","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Analog Devices, Inc."],"name":"Adam S. Rowell"}]
paper_digest_abstract_sha256: "bafc53c33fca1df93fe0375b71d9d113a3d74f5f84909ab58afe6eef22789fa5"
paper_digest_sidecars: {"citation.bib":{"sha256":"e3db6c98290685b69d7ebb29467dcef5bbd4170903a722e607fb195bf0ad6cd1","url":"/audio-research-portal/client/papers/2026-12-30/2612-44109/citation.bib"},"citation.json":{"sha256":"a114cd1b17237dff45d7a4662c412f941c7698a9d5186889c1ca534a16f4578c","url":"/audio-research-portal/client/papers/2026-12-30/2612-44109/citation.json"},"citation.ris":{"sha256":"368d096cc5882d351b1c36895c0a4ae6fffc1bd3b0674664dcaa6306eeefbd54","url":"/audio-research-portal/client/papers/2026-12-30/2612-44109/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"07c2f9fd8448b6384cc98d216b527fb5defe9a18b00b9682688fb7350de448c4","url":"/audio-research-portal/client/papers/2026-12-30/2612-44109/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "6528e9e06d587a234784b0fc839ef29f7b901d7342bb1a81c664e30f452823ba"
paper_digest_api_reader_plan_sha256: "7429f41ba69c15368476a8a997a3b66d83c9545b60f8a9a91d545e5cb829572e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "20f20233a612a80e744f414aabd71647172bc285043132de63879311468505ae"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b230b61b6043ff27f791b2f8978cd34179e5f34934be0550b95b6e06a4120585"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4729ddf76b90195781cd4e84e009ef4d9f1cde36ea0ad772714a57cd8f97dbd3"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "18885b64e91a90a8939a5c7a80f5ddde3709f61c6b1c4f9e9be96dc38350c4e2"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 非对称重叠相加如何把语音增强延迟压到数毫秒

> 英文题目：*[ASPEN: Verified-Latency Speech Enhancement from Zero to Eight Milliseconds](https://arxiv.org/abs/2612.44109v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)
- **研究条件**：[端侧运行](/audio-research-portal/papers/?concept=setting.on-device)；[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.3/10 | 技术严谨 7.4/10 | 实验充分 7.7/10 | 清晰度 6.9/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 7.7/10


## 👥 作者与机构

- Adam S. Rowell：Analog Devices, Inc.

## 📌 核心摘要

**问题与瓶颈：** 助听器和通透式耳机若处理延迟达到数毫秒，处理声会与经通气孔直达声叠加并产生梳状滤波；常用帧式增强器让分析窗与合成窗相同，缩短窗以降低时延就会牺牲频率分辨率。论文面向 16 kHz 单通道含噪语音，同时研究低延迟结构设计和低延迟声明的可核验性。

**核心思路与架构：** ASPEN 固定 512 点分析窗和 257 个频点，只由合成窗长度 \(S\) 决定算法延迟 \(D=S-2\)、\(L=(S-2)/f_s\)，以同一前窗几何覆盖 0、3.875、7.875 和 15.875 ms；0 ms 档在 \(S=2\) 时退化为 512 抽头因果 FIR。以 7.875 ms 档为例，每帧读取最新分析窗，经加窗和实数快速傅里叶变换（rFFT）后由估计器给出各频点的有界复增益，再逆变换、乘合成窗并重叠相加；0 ms 档每 16 个样本刷新一次抽头并在相邻抽头组间交叉淡化。估计器有两种布局：将 257 个频点映射到多通道的因果空洞时间卷积网络（TCN），以及先压缩为 32 个等效矩形带宽（ERB）频带、再用跨带短卷积和共享对角状态空间层 S4D 处理的布局；后者每个权重每帧被约 32 个频带复用。训练使用多分辨率短时傅里叶变换（STFT）的幅值与复数损失、小权重尺度不变信号失真比（SI-SDR，越高越好 ↑）项和随训练衰减的 Oracle 增益正则项，各延迟档模型分别训练。延迟测试扰动分割点之后的未来输入，要求较早输出逐位一致，并要求比声称延迟再紧 1 个样本的对照失败；测试也被用于公开基线。

**主结果与代价：** 在 824 个 VoiceBank-DEMAND 测试文件上，7.875 ms、1.40 M 参数的主模型取得 PESQ 窄带 3.546、宽带 2.893、SI-SDR 18.52 dB 和 SCOREQ 4.019，四项均高于 32 ms 的 GTCRN 与 DTLN。相同 200 k 训练步下，438 k 模型在 3.875 ms 的 PESQ 宽带 2.646、SI-SDR 17.43 dB 和 SCOREQ 3.724，均高于约大 20 倍的 8.85 M 模型在 0 ms 的 2.558、17.33 dB 和 3.614。无混响 DNS2020 上，15.875 ms、8.85 M 模型以 PESQ 宽带 2.948 和 SI-SDR 18.01 dB 领先所有比较系统；EARS-WHAM 上它只领先 SI-SDR，PESQ 宽带 1.703 低于三种较长延迟基线。主模型在 PESQ 上仍落后于 40 ms 的 DeepFilterNet3 和使用本基准训练对的 24.875 ms LaCo-SENet，后者比主模型低约 1.0 dB SI-SDR而计算量约高 30 倍。在 Alif Ensemble E8 上，0 ms、4.47 M 模型连同信号处理最迟使用每个 1 ms hop 的 84% 周期；8-bit 权重、16-bit 激活下，4.47 M 及以下逐频点模型相对浮点最多损失不超过 0.025 PESQ 窄带。

**边界与深读导览：** 结论限于 16 kHz 单通道、宽 SNR 混合训练配方和所测无混响与噪声测试集；作者明确承认保留宽配方会牺牲部分基准分数，并将去混响和硬件能耗留作后续。全文没有人工平均意见分（MOS）、比较 MOS 或 ABX 听测，SCOREQ 与 DNSMOS 等预测分数不能替代听者判断，真实录音上的排名也落后于 40 ms 和 46.5 ms 系统。较大噪声集变体同时改变训练步数、噪声规模和估计器前视，收益只能视为联合差异。深读时宜核对延迟扰动如何检出整句归一化和浮点状态空间泄漏、LaCo-SENet 的 12.5 ms 声明与 24.875 ms 核验结果，以及参数规模、延迟、频带共享和权重读取流量之间的交叉。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 几毫秒延迟与频率分辨率为何互相牵制

助听器和透传耳机增强后的声音会与经通风孔直达鼓膜的原始声混合。若处理延迟超过数毫秒，两路声音叠合会产生可闻梳状滤波，因此器件可接受的处理延迟常被限制在低毫秒量级。原文列举的 DeepFilterNet 为 40 ms、aTENNuate 为 46.5 ms、GTCRN 为 32 ms，而 VoiceBank-DEMAND 上最强的若干系统会处理整句，超出这一时限。

瓶颈来自常规短时分析合成常用同一扇窗。要缩短等待，可缩短窗或改为逐样本滤波；窗长缩短会把频率分辨变粗，低延迟与时频分辨率因而相互牵制。既有做法分别用非对称时间填充或由慢速路径调制逐样本滤波器；原文强调这些低延迟声明需要通过仅依赖系统输入与输出的实测核验。ASPEN 的输入是一路带噪波形，输出仍是同一采样率的增强波形，学习部分负责估计频域复增益。

ASPEN 把分析窗与合成窗拆开：长分析窗保持频率分辨率，短合成窗单独定义算法延迟，同一套前端可服务 0、3.875、7.875 ms 模型，并用 15.875 ms 作参照。作者还给出扰动未来输入、要求较早输出逐位一致的测试。收益伴随代价：参数量、跨帧状态、权重复用、定点误差和片上内存共同决定其能否真正落在助听设备上，后续证据按这些条件分别考察。

### 长分析窗固定频率分辨率，短合成窗单独给出延迟

每个 ASPEN 系统都由固定加权重叠相加通路和可学习估计器组成。设分析窗 \(a\) 长度为 \(A\)，合成窗 \(s\) 长度为 \(S \le A\)，步长为 \(H\)；第 \(m\) 帧读取截至输入样本 \(x[mH-1]\) 的 \(A\) 个样本。16 kHz 下 4 种几何均取 \(A=512\)，实数快速傅里叶变换得到 257 个频点，估计器为每个频点给出一个有界复增益，逆变换再写出从 \(mH-S\) 到 \(mH\) 之前的 \(S\) 个样本。完美重建只依赖 \(s\) 与分析窗末尾 \(S\) 个样本的乘积，因此分析窗可远长于合成窗。

采用周期 Hann 原型且 \(s[0]=0\) 时，算法延迟为 \(D=S-2\) 个样本，即 \((S-2)/f_s\)；\(A\) 与 \(H\) 均在该式之外，所以频率分辨率、更新步长和延迟可以独立设置。\(S=2\)、\(H=1\) 时，结构精确退化为长度 \(A\) 的因果有限冲激响应滤波器，由谱估计器驱动抽头，无需逐样本重算谱；原文另说明 0 ms 模型每 16 个样本刷新一次抽头，并在相邻抽头集间交叉淡化。

下表给出四个几何的窗长、步长、延迟与纯音频通路成本。四者共用 512 样本分析跨度，成本只计固定信号处理，不含学习估计器。

| Class | Latency | S | H | D | MMAC/s |
| --- | --- | --- | --- | --- | --- |
| L0 | 0 ms | 2 | 1 | 0 | 26.6 |
| L4 | 3.875 ms | 64 | 16 | 62 | 10.4 |
| L8 | 7.875 ms | 128 | 32 | 126 | 5.2 |
| L16 | 15.875 ms | 256 | 64 | 254 | 2.6 |

从 L0 到 L16，\(S\) 依次为 2、64、128、256，延迟从 0 ms 增至 15.875 ms，分析跨度保持不变；步长从 1 增至 64，固定音频通路的每秒 1000000 次乘加（MMAC/s）成本从 26.6 降至 2.6。该列反映固定通路开销，整机算力还要加上估计器开销。

下面的结构图把固定信号通路与合成窗几何放在同一时间尺度上，学习权重只存在于估计器，其余模块均为固定数字信号处理。

![原论文 Figure 1：Left: the ASPEN signal path.](/audio-research-portal/images/papers/2612.44109/figure-1-523048cd9797ee4f.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：ASPEN 固定重叠相加通路与合成窗几何，学习权重集中在复增益估计器（原论文 Figure 1）。*

左侧从输入 \(x[t]\) 依次经过分析加窗、实数变换、复增益相乘、逆变换以及合成加窗和重叠相加，最后输出 \(y[t]\)。右侧可见的 \(S=128\)、64、2 分别标为 7.875、3.875、0 ms，输出起点到最新输入样本的距离随合成窗缩短而缩小，分析跨度保持相同。

### 逐频点时间卷积与频带共享状态空间估计复增益

两种布局读取相同特征：每帧沿频率归一化的对数幅度谱，并输出每频点、每步长的一个复增益；对增益幅度重新缩放并设界，可在估计误差下保持输出稳定。逐频点时间卷积网络先把全部 257 个频点映到 \(C\) 个通道，再用深度可分离块沿时间卷积，膨胀率从 1 循环到 128。各规模的 \(C\) 与层宽属于原文未给出的细节，可核对的参数量从 39 k 连续覆盖到 8.85 M。

频带共享状态空间模型先用固定的等效矩形带宽滤波器组把 257 个频点平均成 \(K=32\) 个频带，每块以短卷积混合邻带，再沿时间运行对角状态空间层，所有频带共用一套权重，最后把 32 个频带增益插值回 257 个频点。参数约 48–58 k、训练 100 k 步的配对比较中，状态空间结构与频带共享合计增益 0.196 PESQ-NB（窄带语音质量客观评价）；单独加入状态空间结构增 0.068，仅加入共享则损失 0.019。

取 16 kHz 的 1 秒输入，即 16,000 个样本；以 7.875 ms 几何为例，\(H=32\) 个样本，每秒 500 帧。每帧截取 512 个样本并加分析窗，变换后为 257 个频点；逐频点网络保持 257 个输出频点，频带共享网络则形成 257→32→257 的频带压缩与插值，二者最终都在每帧产生 257 个复增益。逆变换还原时域样本，经合成窗取 \(S=128\) 个、按 32 个样本重叠相加，仍输出每秒 16,000 个样本。

下表比较两布局在 7.875 ms、每秒 500 帧时的参数、权重复用、乘加成本和跨帧状态，状态以 16 位字计。

| Layout | Params | Reuse | MMAC/s | State |
| --- | --- | --- | --- | --- |
| per-bin TCN | 39 k | 0.97 | 19 | – |
|  | 1.40 M | 0.98 | 689 | – |
|  | 8.85 M | 0.99 | 4,392 | 1.0 MiB |
| band-shared SSM | 53 k | 31.9 | 843 | 160 KiB |
|  | 452 k | 31.6 | 7,143 | 216 KiB |

逐频点布局每个权重每帧约用一次，频带共享约复用 32 次，这解释了相同参数量级下的内存访问优势。总计算量还取决于乘法次数与状态维护：53 k 频带共享模型为 843 MMAC/s、需 160 KiB 状态，而 1.40 M 逐频点模型为 689 MMAC/s；452 k 频带共享模型达到 7,143 MMAC/s、216 KiB 状态。复用次数高说明单次参数读取更经济，系统总成本仍受状态内存影响。

### 宽信噪比混合训练、复合损失与冻结边界

ASPEN 的训练语料以自建混合数据为主；仅一项数据消融使用官方 VoiceBank-DEMAND 带噪与干净配对。干净语音取 VoiceBank-DEMAND 训练集的 11,572 条、28 位说话人，再加 12,000 条 LibriSpeech；2 位测试说话人被排除并核对散列。噪声为 DNS Challenge、MUSAN、DEMAND 与 ESC-50 中的 8,911 条录音，35% 的混合另加合成噪声。混合在线生成，信噪比从 −12 至 20 dB，电平从 −8 至 +4 dB。有一条 DEMAND 噪声同时是测试集办公室条件的来源录音；排除全部办公室文件只使配对比较改变 0.004 PESQ-NB。

损失由多分辨率短时傅里叶幅度与复数项、较小权重的 SI-SDR（尺度不变信源失真比）项，以及随训练衰减的理论理想增益正则项组成。优化器为 AdamW，使用单周期学习率调度，批大小 24 个 2 秒片段。规模对照中的模型训练 200 k 步，公开系统主对照的逐频点模型继续训练至 400 k 步，15.875 ms 模型也训练 400 k 步。另有一版以 7.875 ms 几何加四个步长的估计器前瞻，总输入依赖仍为 254 个样本，在 67,407 个文件、约 7.5 倍噪声语料上训练至 600 k 步。

训练更新只发生在估计器权重；分析窗、合成窗、变换与逆变换、重叠相加和频带映射均为固定信号处理常数，梯度只作用于估计器参数。具体学习率、损失各项权重、增益界常数、各模型逐层宽度以及温度一类数值在原文中留作待补信息；复现配置可按已明示内容列出，并把这些空项标为待确认。

### 域内主对照、外域测试与输入输出延迟证书

#### 评测口径与对比前提

主测试集是 VoiceBank-DEMAND 的 824 个文件，统一在 16 kHz 上报告 PESQ-NB、PESQ-WB（宽带语音质量客观评价）、SI-SDR 与无参考 SCOREQ（无参考语音质量分）。作者用同一评分流程复现带噪输入 PESQ-WB 1.968（原文对照 1.97）、DeepFilterNet3 3.162（对照 3.17）和 LaCo-SENet 3.336（对照 3.35），显示评分口径大体一致。

公平性有几项关键条件：ASPEN 除一项消融外使用自建训练混合，而 LaCo-SENet、SlowFast-SSM 自制复现等带星号系统使用了官方训练配对；基线按各自训练输入在另外 40 个文件子集上选择。DeepFilterNet3 按原生 48 kHz 运行，LaCo-SENet 接收其要求的单位均方根输入，GTCRN 采用 DNS3 训练检查点。SlowFast-SSM 的公开检查点在原文中缺失，作者按 62.5 μs 样本级配置重训。

#### 主对照、外域与代价

下表以连续原文句固定主模型对 32 ms 系统、长延迟基线以及外域和真实录音的关键比较；每个数值与单位均随原句保留，摘录指向公开系统对照的核心证据。

| 比较范围 | 连续原文摘录 |
| --- | --- |
| 主模型与 32 ms 系统 | Our main model, the 1.40 M per-bin TCN at 7.875 ms, leads both 32 ms systems on every metric (Table 4), and the 1.40 M model at 3.875 ms, about an eighth of their latency, does too. |
| 长延迟基线与主模型 | Against the 46.5 ms aTEN- Nuate the main model leads on SI-SDR and SCOREQ, and our 8.85 M model matches it on PESQ-WB at one sixth of its latency and is higher by 2.9 dB SI-SDR and 0.27 SCOREQ, but aTEN- Nuate leads by 0.043 PESQ-NB. |
| DNS2020 无混响 | On DNS2020 without reverberation, the 15.875 ms model leads every compared system on PESQ-WB and SI-SDR, by 0.205 and 1.9 dB, at a third of the latency of the 46.5 ms system. |

域内结果呈两面性：1.40 M 逐频点模型在 7.875 ms 超过两个 32 ms 系统的全部指标，3.875 ms 版本同样做到；15.875 ms 版本的 SI-SDR 为 19.01 dB，原文称其为流式系统最高。与此同时，24.875、40 与 46.5 ms 三个长延迟系统在 PESQ 上更高，DeepFilterNet3 与 LaCo-SENet 高于所有 ASPEN 模型的 PESQ。LaCo-SENet 使用了基准训练配对，计算量约为主模型的 30 倍，SI-SDR 仍低约 1.0 dB。

8.85 M、7.875 ms 模型与 46.5 ms 的 aTENNuate 在 PESQ-WB 持平，且 SI-SDR 高 2.9 dB、SCOREQ 高 0.27，PESQ-NB 低 0.043。SCOREQ 与 SI-SDR 需要和 PESQ 同看：MetricGAN+ 的 PESQ-WB 达 3.176，SI-SDR 为 6.44 dB，低于带噪输入的 8.45 dB。53 k 频带共享模型比 48 k 的 GTCRN 高 0.176 PESQ-WB 和 2.03 dB SI-SDR，延迟约为 1/4，计算量约 30 倍，SCOREQ 低 0.10。

另外两套测试集含 150 与 886 个文件。DNS2020 无混响集与训练噪声有重叠；在该集上，15.875 ms 模型在 PESQ-WB 与 SI-SDR 上领先所有对照，领先量为 0.205 与 1.9 dB，延迟约为 46.5 ms 系统的三分之一。EARS-WHAM v2 作为独立外域集，该模型 SI-SDR 领先 0.86 dB，在 PESQ-WB 上落后三个系统。7.875 ms 的 8.85 M 模型在 DNS2020 两项均领先所有基线；在 EARS-WHAM 上 SI-SDR 领先所有基线，PESQ-WB 上 8.85 M 与 1.40 M 的分数均高于 GTCRN-VCTK。

在 EARS-WHAM 上加大噪声语料并训练至 600 k 步的版本，比标准 15.875 ms 模型分别高 0.29 和 0.07 PESQ-WB，在两套外域数据的两项指标上均领先所有系统；域内提高 0.034，达到 3.076（标准为 3.042）。真实录音使用 DNSMOS（DNS 语音质量客观分）评价：标准 15.875 ms 模型在 DNS4 盲集 859 条中列六者第三，在 DNS2020 真实 300 条与 DNS3 盲集 600 条中列第四，落后 40 与 46.5 ms 系统，并在后两套上低于 GTCRN-DNS3。每项增强器都优于带噪输入。

#### 输入输出扰动如何验证

延迟测试只读取系统输入与输出。若系统算法延迟为 \(L\)，则每个输出样本 \(t\) 只依赖截至 \(t+L\) 的输入；作者制作两个仅在分割点 \(\sigma\) 之后不同的输入副本，要求较早输出逐位一致。扫描覆盖 1,333 个分割点，容差为 0.0，并同时放入预期在 0 ms 声明下出现差异的对照；比声称值再紧一个样本的对照也应出现差异。7.875 ms 导出模型在 126 个样本处差值为零，在 125 个样本、64 个分割点上差值约为 \(5.7\times10^{-8}\)。

该测试在开发中抓到过读取整句的归一化层和浮点下泄漏的基于变换的状态空间求值，质量分数对此类实现问题较为迟钝；每个检查点都另带延迟证书。下表把 ASPEN 与临近延迟范围的公开系统并列，容差同为 0.0。

| System | Stated | Verified |
| --- | --- | --- |
| ASPEN (all models) | 0–15.875 ms | = stated |
| GTCRN | 32 ms | = stated |
| DTLN | 32 ms | = stated |
| NSNet2 | 20 ms | = stated |
| SlowFast-SSM (reimpl.) | 0.0625 ms | = stated |
| DeepFilterNet3 | 40 ms | = stateda |
| LaCo-SENet | 12.5 ms | 24.875 msb |

ASPEN 全部模型、GTCRN、DTLN、NSNet2 与自制 SlowFast-SSM 的核验值均等于其声称值。DeepFilterNet3 在 48 kHz 运行，测试外层 16 kHz 重采样器预读 6.375 ms，扣掉它后核验为 39.4 ms，落在声称 40 ms 内；LaCo-SENet 声称 12.5 ms，其对称分析窗与合成窗相加按式给出 24.875 ms，且整句均方根缩放使每个输出依赖整段输入，去掉缩放后在 24.8125 ms 处核验，比公式值少一个样本。离线系统如 CMGAN 属于整句处理类别，按定义没有有限算法延迟。

### 参数规模、频带共享与训练配方的代价分解

下表固定全部模型 200 k 步，列出 ASPEN 在不同参数量与 0、3.875、7.875 ms 延迟下的 PESQ-WB、SI-SDR 与 SCOREQ，延迟均经核验；15.875 ms 行需 400 k 步，故不在该表。

| Layout | Params | 0 ms | 3.875 ms | 7.875 ms |
| --- | --- | --- | --- | --- |
| PESQ-WB |  |  |  |  |
| per-bin | 39 k | 2.142 | 2.333 | 2.409 |
|  | 438 k | 2.337 | 2.646 | 2.726 |
|  | 1.40 M | 2.399 | 2.736 | 2.843 |
|  | 4.47 M | 2.471 | 2.835 | 2.915 |
|  | 8.85 M | 2.558 | 2.909 | 2.982 |
| SSM | 53 k | 2.330 | 2.552 | 2.605 |
|  | 148 k | 2.395 | 2.680 | 2.704 |
| SI-SDR (dB) |  |  |  |  |
| per-bin | 39 k | 13.71 | 15.33 | 16.51 |
|  | 438 k | 15.84 | 17.43 | 17.90 |
|  | 1.40 M | 16.51 | 18.09 | 18.38 |
|  | 4.47 M | 17.09 | 18.52 | 18.72 |
|  | 8.85 M | 17.33 | 18.66 | 18.90 |
| SSM | 53 k | 15.25 | 16.99 | 17.52 |
|  | 148 k | 15.70 | 17.53 | 17.97 |
| SCOREQ |  |  |  |  |
| per-bin | 39 k | 3.083 | 3.261 | 3.342 |
|  | 438 k | 3.294 | 3.724 | 3.815 |
|  | 1.40 M | 3.417 | 3.912 | 4.001 |
|  | 4.47 M | 3.538 | 4.043 | 4.064 |
|  | 8.85 M | 3.614 | 4.088 | 4.109 |
| SSM | 53 k | 3.279 | 3.700 | 3.744 |
|  | 148 k | 3.339 | 3.834 | 3.843 |

在同一训练预算下，每个模型的三个指标都随延迟变长而改善；从 0 到 3.875 ms 的 PESQ-WB 增量至少是从 3.875 到 7.875 ms 增量的 2 倍。438 k、3.875 ms 模型以 8.85 M、0 ms 模型二十分之一的参数，在 PESQ-WB 2.646 对 2.558、SI-SDR 17.43 dB 对 17.33 dB、SCOREQ 3.724 对 3.614 三项上全部更高。

7.875 ms 下，小规模时频带共享占优：53 k 频带共享模型比 39 k 逐频点模型高 0.234 PESQ-NB；随后其曲线趋平，而逐频点网络持续改善至 8.85 M，两条曲线约在 270 k 至 450 k 参数间交叉。论文有 6 个单元用 2 至 3 个随机种子复跑，PESQ-NB 波动 0.0004 至 0.047，因此交叉写成区间。0 ms 时，53 k 频带共享模型与 8 倍参数量逐频点模型的 PESQ-WB 为 2.330 对 2.337，148 k 对 1.40 M 为 2.395 对 2.399，二者 SI-SDR 分别低 0.6 与 0.8 dB；这种接近应连同 SI-SDR 一起解读。

数据消融表明宽训练配方主动牺牲部分域内分数。把训练信噪比收窄到测试集的 2.5 至 17.5 dB 并去掉合成噪声，1.40 M 模型 PESQ-WB 从 2.843 升 0.064；同一联合改动在 −10 至 +5 dB 低信噪比测试台上让 8.85 M 模型从 2.023 降到 1.839，损失 0.184 PESQ-WB 和 4.0 dB SI-SDR。这里信噪比范围变窄与合成噪声被删同时发生，差异对应这两项的联合改动。

只用 VoiceBank-DEMAND 配对训练的 1.40 M 模型下降 0.196 PESQ-WB，其验证分数在 200 k 步中的 84 k 后即见顶。把噪声语料扩大到 7.5 倍仅让 391 k 参数模型的域内 PESQ-NB 改变 0.003，但对外域提升更大。上述消融报告 PESQ-WB 与少量客观指标；主对照的置信区间与人工听测信息属于待补内容。

### 8 位权重量化、内存流量与单片机上的时限

部署实验使用 Alif Ensemble E8：这是面向电池供电设备的 Arm 微控制器，含 Cortex-M55 CPU（通用处理核心）与 Ethos-U85 NPU（神经网络处理器），二者均为 400 MHz，NPU 有 256 个乘加单元，片上有 8 MB SRAM（静态随机存取存储器）。固定重叠相加通路在 Cortex-M55 上运行，估计器放在 Ethos-U85；频带共享状态空间模型的递推缺少对应 NPU 算子，因此也留在 Cortex-M55。

时限方面，0 ms 的 4.47 M 逐频点模型在 3 次各 10,000 步真实语音会话中，每个 1 ms 跳最多用去周期的 84%，其中已含信号处理。7.875 ms 的 1.40 M 模型每 2 ms 跳需 0.41 ms NPU 时间。频带共享模型按分阶段实测相加，16 位状态下每次复更新不到 4 个周期；7.875 ms 跳对 53 k 与 452 k 模型分别占周期 32% 与 62%，53 k 模型在 0 与 3.875 ms 配置各占 1 ms 跳的 66% 与 64%。这些数值是特定会话或分阶段估算的执行占用率；算法延迟按前文定义衡量，覆盖面限于所测输入。

定点采用 8 位权重、16 位激活的 a16w8。824 个测试文件上，至多 4.47 M 的逐频点模型相对浮点版 PESQ-NB 损失都不超过 0.025；若把激活压到 8 位，438 k 模型会损失 0.10 至 0.59。16 位状态下的 53 k 频带共享模型只损失 0.006 PESQ-NB，12 分钟输入内漂移保持有界。NPU 的倒数平方根与 SiLU 用 16 位查表，把表拆成若干输入区间后每个逐频点程序与主机端图的偏差不超过 0.7 dB；在硅片上实际运行的每个程序都与整数参考模型逐位一致。

8 位权重下，8.85 M 模型的权重超出片上内存容量。用 Arm Vela 编译的 8.72 M 逐频点变体有 8.7 MiB 权重，每秒 500 帧时要读 4.5 GB/s；107 k、64 频带的共享导出每个权重每帧约用 65 次，只需 135 KiB 与 69 MB/s。把交替块的权重共享可把 8.85 M 模型压到 1.50 M 个存储权重，代价是 0.096 PESQ-WB；每帧仍要读取各块权重，所以权重流量保持原有水平。

### 适用边界、未验证听感与复现前置条件

#### 指标含义与听感证据

论文的质量结果以宽带和窄带 PESQ、SI-SDR 和 SCOREQ 为主，并在没有干净参考的真实录音上用 DNSMOS 对系统排序，现有证据属于客观或预测指标，听众数量、听感评分与置信区间有待补充；指标领先与听感领先之间的对应关系需通过人工听测确认。不同指标关注的误差也不同：PESQ 侧重感知语音质量，SI-SDR 衡量与干净参考之间的尺度不变信噪比，SCOREQ 和 DNSMOS 则是不依赖干净参考的预测分数。MetricGAN+ 的例子说明单一指标可能给出误导排序：它的 PESQ-WB 达到 3.176，但 SI-SDR 只有 6.44 dB，低于噪声输入的 8.45 dB。多指标并列有助于暴露这种分歧，人工听测仍是独立证据。

#### 延迟验证的范围

输入输出扰动测试检验的是算法依赖上界。若系统延迟为 L，那么两个仅在分叉点之后不同的输入，应在分叉点减 L 之前的输出逐位相同。论文扫描 1,333 个分叉点，并为每轮设置 0 ms 对照及更紧 1 采样的对照；7.875 ms 的导出在 126 样本处差异恰为零，在 125 样本处为 \(5.7\times10^{-8}\)。该过程可发现读取未来输入或浮点泄漏，例如读取整句的归一化层和基于 FFT 的状态空间求值。这个测试回答“输出是否用到超出声明的未来输入”；音质、处理时间、功耗与最坏时限需要另行评估。

#### 统计波动与复合改动

主对照的方差、置信区间与人工听测数据在现有材料中待补。论文只有 6 个单元用 2 至 3 个随机种子复跑，PESQ-NB 的种子极差为 0.0004 至 0.047，所以两种布局的交叉点写成约 270 k 至 450 k 参数的区间；0 ms 时 53 k 频带共享模型与约 8 倍参数的 438 k 逐频点模型分别为 2.330 和 2.337 PESQ-WB。这类小差需结合种子波动解读。7.5 倍噪声语料版本同时包含 600 k 步训练、四跳估计器前瞻与 67,407 个文件扩大，三项变化在同一 7.875 ms 几何、同一 254 样本延迟下联合报告，收益归属仍需拆分。

低信噪比消融表报告 PESQ-WB；正文另述，收窄训练信噪比并去掉合成噪声使 1.40 M 模型在 VoiceBank-DEMAND 上增加 0.064 PESQ-WB，却让 8.85 M 模型在低信噪比台架上损失 0.184 PESQ-WB 和 4.0 dB SI-SDR。该消融覆盖客观指标，主观听感与重复运行波动有待补充。因此，它支持“宽信噪比训练配方牺牲一部分域内分数以覆盖低信噪比” 的判断；各因素在不同数据分布上的独立贡献仍需进一步拆分。

#### 设备部署、量化与内存

设备证据绑定 Alif Ensemble E8 上的特定编译、Arm Vela 导出和抽样会话。该芯片含 Arm Cortex-M55 处理器与 256 个乘加单元的 Arm Ethos-U85 神经处理单元，二者均在 400 MHz，另有 8 MB 片上 SRAM；加权叠加信号路径在处理器上运行，估计器在神经处理单元上运行，频带共享状态空间模型的递推因缺少对应算子也由处理器执行。0 ms 的 4.47 M 模型在三次各 10,000 帧移的真实语音会话中，每次 1 ms 帧移含信号处理最多占 84%；1.40 M 模型在 7.875 ms 时每 2 ms 帧移需 0.41 ms 神经处理单元时间。频带共享模型按实测阶段相加，7.875 ms 帧移时 53 k 与 452 k 模型分别约占周期 32% 和 62%。

量化表覆盖至 4.47 M 的 200 k 步逐频点模型；8.85 M 及所有延迟组合属于表外范围。8 位权重、16 位激活下，逐频点模型在该范围内相对浮点版本的 PESQ-NB 损失不超过 0.025；激活降至 8 位时，438 k 模型的损失为 0.10 至 0.59。频带共享的 53 k 模型在 16 位状态下损失 0.006，并在 12 分钟输入上保持有界漂移。8.85 M 模型在 8 位权重下超出片上内存容量：一个 8.72 M 的逐频点变体有 8.7 MiB 权重，在每 2 ms 一帧时读取约 4.5 GB/s；交替块共享把存储权重降到 1.50 M，同时仍要每帧读取各块权重，权重流量保持原有水平，并带来 0.096 PESQ-WB 的代价。能量实测与去混响训练列为后续工作。

#### 复现材料与公开状态

作者代码、模型权重、数据或演示资源在当前来源核对中处于未确认状态，也没有可确认的官方直接运行包；这一状态只说明当前证据范围，后续公开情况需另行确认。复现还依赖具体学习率、损失各项权重、增益幅度界和各模型通道宽度等待补信息，并使用 VoiceBank-DEMAND、LibriSpeech、DNS Challenge、MUSAN、DEMAND、ESC-50 及合成噪声等数据。当前证据支持论文级模型与测量结果；代码是否公开、权重是否可下载、系统是否可直接运行三项状态仍需逐项确认。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz；分析窗 512 个样本、257 个频点；合成窗与步长在四种几何中分别为 2/1、64/16、128/32、256/64 个样本，对应算法延迟 0、3.875、7.875、15.875 ms；7.875 ms 配置每秒 500 帧。码率与实时因子（RTF）原文未披露；0 ms 估计器每 16 个样本刷新抽头。
- **训练与评测数据**：干净语音为 VoiceBank-DEMAND 训练集 11,572 条、28 位说话人，加 12,000 条 LibriSpeech；2 位测试说话人被排除并经散列核对。噪声为 8,911 条录音，来自 DNS Challenge、MUSAN、DEMAND 和 ESC-50，35% 的混合另加合成噪声；在线混合信噪比 −12 至 20 dB，电平 −8 至 +4 dB。
- **算力与训练耗时**：训练所用 GPU、TPU 或 CPU 的型号与数量原文未披露；主模型训练 400 k 步，规模扫描为 200 k 步，较大语料变体至 600 k 步。部署测量使用 Alif Ensemble E8，含 2 个 400 MHz 处理单元、256 个乘加单元与 8 MB SRAM。
- **核心超参数与配置**：AdamW 优化器与单周期学习率调度；批大小 24 个 2 秒片段；损失含多分辨率短时傅里叶幅度与复数项、较小权重的 SI-SDR 项及随训练衰减的 Oracle / 理论上限增益正则项。规模对照训练 200 k 步，公开系统主对照训练 400 k 步，较大语料变体训练 600 k 步；具体学习率、损失权重、增益界和各模型通道宽度原文未披露。
- **推理速度与部署开销**：参数范围 39 k 至 8.85 M；7.875 ms 下逐频点布局为 19 至 4,392 MMAC/s，频带共享布局为 843 至 7,143 MMAC/s。1.40 M 模型每 2 ms 跳需 0.41 ms NPU 时间；0 ms 的 4.47 M 模型每个 1 ms 跳最多用去 84%。实时因子原文未披露。
- **开源产物与协议状态**：论文材料未发现归属明确且验证可用的作者代码、模型、数据或演示资源，也未给出可确认的官方权重下载或可直接运行系统。
- **附录与补充材料要点**：所给材料未见附录，未见额外训练超参、补充消融或公开复现清单。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.44109v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：固定 512 点分析窗而由合成窗独立决定延迟，给出 0 ms 的 512 抽头因果 FIR 退化及只依赖输入输出的逐位延迟核验，机制清楚且可检查。

- 核心优势：824 文件 VoiceBank-DEMAND 上 7.875 ms 主模型四项指标均超过两个 32 ms 基线，无混响 DNS2020 上 15.875 ms 模型领先 PESQ 与 SI-SDR；但 EARS-WHAM 仅 SI-SDR 领先，并非全指标占优。

- 核心优势：在 Alif Ensemble E8 上实测 0 ms、4.47 M 模型含信号处理最多占 1 ms hop 的 84%，并报告定点误差、片内存储和权重流量，工程证据可核对。

- 主要短板：主模型 PESQ 仍落后于 24.875、40 和 46.5 ms 基线，EARS-WHAM 上 15.875 ms 模型 PESQ-WB 1.703 低于三种较长延迟系统，DNS4 与 DNS2020 真实集 DNSMOS 仅居第三和第四，不能宣称全面领先。

- 主要短板：全文没有人工 MOS、比较 MOS 或 ABX 听测，SCOREQ、DNSMOS 和 PESQ 等代理指标不能验证听者主观排序，真实录音上的感知排序仍缺证据。

- 主要短板：600 k 较大噪声集变体同时改变训练步数、噪声规模和估计器前视，只能报告联合收益；主结果无完整置信区间，随机种子复跑只覆盖 6 个规模交叉单元。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
