---
title: "Tartar: A Lightweight Raw-Waveform Keyword Spotting Model"
date: 2026-12-01
draft: false
tags: [关键词检测, 模型量化, 语音, 硬件系统设计与验证]
categories: [论文速递]
description: "针对常开关键词检测中倒谱前端与非乘加层尾主导开销的问题，Tartar 以可调正弦卷积加深度可分离卷积全量化架构与增量压缩阈值实现，在语音命令数据集第二版上以 95.93% 精度仅用 4,028 个 LUT、8 个 DSP 与 16 个 BRAM，代价是将激活限制在 6 位以内且高吞吐下压缩收益减弱。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38733"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "轻量原始波形关键词检测：可调架构与无损阈值压缩"
paper_digest_original_title: "Tartar: A Lightweight Raw-Waveform Keyword Spotting Model"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38733v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38733v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38733v1.pdf"
paper_digest_primary_task: "关键词检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.keyword-detection","label":"关键词检测"},{"facet":"method","id":"method.quantization","label":"模型量化"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"method","id":"method.hardware-system-design","label":"硬件系统设计与验证"}]
paper_digest_primary_method: "模型量化"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对常开关键词检测中倒谱前端与非乘加层尾主导开销的问题，Tartar 以可调正弦卷积加深度可分离卷积全量化架构与增量压缩阈值实现，在语音命令数据集第二版上以 95.93% 精度仅用 4,028 个 LUT、8 个 DSP 与 16 个 BRAM，代价是将激活限制在 6 位以内且高吞吐下压缩收益减弱。"
paper_digest_reader_sections: [{"heading":"常开关键词检测为何被预处理与层尾开销卡住","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Tartar 三阶段原始波形架构与四个可调参数","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"正弦带通首层与深度可分离卷积的量化分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"增量压缩阈值如何无损省掉片上存储","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"层尾复合实现与阈值化在不同激活位宽下的资源对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"吞吐与时钟约束下三档模型的精度资源权衡","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"结论成立的前提代价与可复现性边界","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Charalampos Bezaitis"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Magnus Själander"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Di Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yaman Umuroglu"}]
paper_digest_abstract_sha256: "a7151baefef11f7193e497b675d30778dbfd195960e025ae4dee9936853149c6"
paper_digest_sidecars: {"citation.bib":{"sha256":"7e58ef16ef6d2731a188c77e376a5622869312bd6c3b1d732f2a0a7765e14d0d","url":"/audio-research-portal/client/papers/2026-12-01/2611-38733/citation.bib"},"citation.json":{"sha256":"ba9f2c264d297b4c73dec7f9ed788fc97fd2b702201cb0230dfb297e3825e01a","url":"/audio-research-portal/client/papers/2026-12-01/2611-38733/citation.json"},"citation.ris":{"sha256":"6574d69b53f86c1911e1c114f6731759412a3f39d091282bea19f6b397fd406c","url":"/audio-research-portal/client/papers/2026-12-01/2611-38733/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"79988018b18baa0a1f82fe4995bebbfe82d2362b770120a4d43225694fd057a3","url":"/audio-research-portal/client/papers/2026-12-01/2611-38733/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a12e0d559cc064ea26d42cb2c8686e513a7abad4ae4fcafe237c5010b12f4c2a"
paper_digest_api_reader_plan_sha256: "16a555f340f7fa14d147a380ccdaf6c9b3ccb50aeeb90d56b3f8727b43b03229"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "66603803d99ce8b8a76c180bccbc18be38c320a31f131465bfe06f258c852042"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "501ca41b09f3715f6bba1ccea7f27b9e684273765c5e8096c91eab7f40303cd5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4365c84f16ab55be9cd3dc68354046b9725773d2e34f256aa330b4e14055ba59"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1b38a3d21541c5a7364ea4cb851077c676d11f1898980298feafe67572200225"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 轻量原始波形关键词检测：可调架构与无损阈值压缩

> 英文题目：*[Tartar: A Lightweight Raw-Waveform Keyword Spotting Model](https://arxiv.org/abs/2611.38733v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[关键词检测](/audio-research-portal/papers/?concept=task.keyword-detection)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)；[硬件系统设计与验证](/audio-research-portal/papers/?concept=method.hardware-system-design)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 6.4/10 | 技术严谨 6.9/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 7.6/10


## 👥 作者与机构

- Charalampos Bezaitis：机构信息未能在本次解析中与作者逐人可靠绑定
- Magnus Själander：机构信息未能在本次解析中与作者逐人可靠绑定
- Di Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yaman Umuroglu：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 关键词检测 (keyword spotting, KWS) 需从连续音频流中检出目标词，本文输入为 1 秒 16 kHz 脉冲编码调制 (pulse code modulation, PCM) 波形，输出为 12 类判决。主流路线先计算梅尔频率倒谱系数 (Mel-frequency cepstral coefficients, MFCC) 再送神经网络，但在微控制器 (microcontroller unit, MCU) 实现中 MFCC 仍占约 50% 时延，在专用电路实现中其功耗约为网络 2 倍，仅加速网络受 Amdahl 定律限制。轻量化部署需联合权衡准确率与乘累加 (multiply-accumulate, MAC) 及非 MAC 开销，而低位宽下归一化与量化尾部反而主导资源。

**核心思路与方法架构：** 与最接近的 SincConv 基线相比，Tartar 保留 SincConv 加深度可分离卷积 (depthwise separable convolution, DSConv) 加全连接的三段布局，增量在于全量化可调设计加阈值压缩。1 秒 16,000 个有符号 8 位采样经核长 51 的 SincConv 压缩为 oc 通道特征，经对数压缩、批归一化、激活、池化与丢弃后进入 nds 个 DSConv 块，每块以核长 9 的深度卷积配合 1×1 点卷积维持 160 通道并做 4 位权重量化训练，最终 8 位权重、6 位激活全连接层输出 12 通道响应。首层通道数 oc 与步幅 s 控制首层算力与内存，激活位宽 a 控制阈值尾部代价且取 a 不大于 6 并只用阈值法，块数 nds 控制深度，训练时含 sinc 生成与可学习量化步长的量化感知训练全程在图，推理时尺度折叠为阈值，低吞吐下以单并行度时间换资源，高吞吐下自动折叠增加并行。

**关键实验与核心代价：** 在 Google Speech Commands Dataset v2 (GSCD v2) 12 类评测上，TartarL 准确率为 95.93%，低于 Ju 等人模型的 96.0%，但查找表 (lookup table, LUT) 用量从 29,100 降为 4,028，数字信号处理 (digital signal processing, DSP) 单元从 85 降为 8，分别约为 7 倍与 10 倍以上减少。TartarS 与 TartarM 准确率分别为 91.22% 与 94.12%，增量阈值压缩将 TartarL 阈值存储从 16.0 个块随机存取存储器 (block RAM, BRAM) 降为 4.5 个，总量从 27.5 降为 16，LUT 总量从 4,190 降为 4,028，且 K 不大于 15 个周期的串行比较被 160 至 1,600 周期的矩阵计算完全掩盖。增大 oc 并减小 s 在 2 次每秒推理下几乎不增加资源却提升精度，但在 10 次与 25 次每秒下因并行展开而拉开差距，高吞吐下唯一非压缩 Pareto 点显示压缩收益减弱。

**适用边界与深读导览：** 结论成立于 GSCD v2 均衡验证与测试集、10 MHz 与 2 次每秒等低吞吐边缘条件及所用折叠策略，未覆盖噪声混响、跨语种、连续大词表与专用电路功耗实测。无人工主观听测，准确率与资源为唯一依据，神经代理指标不适用。欲深究 sinc 参数化与增量阈值重构可查下文方法公式与硬件结构，欲核对折叠与 Pareto 权衡可查下文实验表格与资源分解。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 常开关键词检测为何被预处理与层尾开销卡住

常开关键词检测要求设备在麦克风持续供电下实时判断短语音是否包含目标词，典型输入为 1 秒长、采样率为 16 kHz 的原始 PCM（Pulse Code Modulation）波形，输出为 12 类中的一类。传统链路先计算 MFCC（Mel-Frequency Cepstral Coefficients）再送入神经网络，原文引用单片机与专用芯片实测指出该预处理仍占总延迟的 50% 或消耗 2 倍于网络的功耗。此时仅加速网络部分受限于阿姆达尔定律，难以进一步降低端到端延迟与功耗。

端到端思路直接对原始波形学习带通滤波器，避免显式特征提取。正弦卷积一类工作证明可训练滤波器能在精度上达到较强水平，但首层卷积核较大且浮点实现代价高。若进一步做轻量化部署，低位宽量化虽能压缩 MAC（Multiply-Accumulate）代价，却会放大层尾中归一化、缩放与量化取整等非 MAC 操作的相对占比。小模型中这部分甚至主导资源、延迟与能耗，单纯比较乘加次数会低估真实硬件开销。

本文要解决的核心问题是在原始波形输入下同时兼顾精度与两类硬件代价，并给出可在不同常开目标间调节的设计。输入明确为 16,000 个 8 位有符号采样点，输出为 10 个关键词加静音与未知词共 12 个通道。评测沿用语音命令数据集第二版的 12 类划分，训练集类别不均衡而验证集与测试集按类均衡。硬件侧以 LUT（Look-Up Table）、DSP（Digital Signal Processing block）与 BRAM（Block RAM）的用量以及每秒推理次数衡量，区分折叠复用与并行展开带来的差异。

已有主流路线分为两支，一支保留倒谱系数并优化其定点或硬件实现，但前端仍是瓶颈。另一支学习原始波形滤波器，却多把首层留在浮点或忽略层尾开销。本文的判断是轻量设计必须把激活位宽、首层通道数与步长、重复块数作为显式调节旋钮，并对阈值存储做无损压缩，否则非乘加部分会抵消量化收益。

### Tartar 三阶段原始波形架构与四个可调参数

#### 可调参数与量化规格

Tartar 沿用三段式布局并针对轻量映射做了针对性改动。首段为可学习的正弦卷积，中段为一串深度可分离卷积，末段为小型全连接层。与最接近的正弦卷积加深度可分离卷积基线相比，保留了原始波形直接输入与对数压缩思想，替换点在于首层经量化感知训练后固化为普通 8 位一维卷积，中段统一为 4 位权重，全模型不再保留浮点首层。信号规格固定为 16 kHz 采样、单通道、每样本 1 秒共 16,000 点，目标为 12 类输出，首层核长固定为 51，中段逐点卷积输出通道固定为 160。

下图为原文结构示意，建议沿从左到右的主数据流阅读，先看麦克风输入的位宽标注，再看 3 个阶段方块下方的权重位宽与激活位宽，最后对照上方小字框中的卷积通道数、核长与池化位置。重点观察 4 个加粗可调参数在首层与重复块中的出现位置，以及 6A 与 8W 在末段的衔接方式。

![原论文 Fig. 1：The Tartar kws model architecture.](/audio-research-portal/images/papers/2611.38733/figure-1-ec00df969e83eb05.png)

*论文图 1：三阶段可调架构示意：正弦首层、深度可分离块与全连接层的位宽与参数标注（原论文 Fig. 1）。*

像素显示最下方主链为麦克风经 8A 进入 SincConv 8W，再经 aA 进入 DSConv 4W，再经 aA 进入可重复 nds 次的 DSConv 4W，最后经 6A 进入 Fully Connected 8W 输出。上方注解框分别给出 Conv1D 输入通道为 1、输出通道为 oc、核长为 51、步长为 S，以及深度卷积核长为 9、逐点卷积输出为 160 的细节，并标出对数压缩、归一化、激活、最大池化与丢弃的位置。重复块以叠影表示 nds 可变深度。

#### 一秒样本的张量旅程

以 1 秒样本为例，16,000 个 8 位采样先进入核长为 51、步长为 S、输出通道为 oc 的一维卷积，例如 oc 为 7 且 S 为 40 时输出长度大幅缩短并形成 7 路特征图。随后经对数压缩、归一化、a 位激活、最大池化与丢弃进入首个深度可分离块，该块先对每通道做核长为 9 的深度卷积，再用核长为 1 的逐点卷积升至 160 通道。后续重复 nds 个同形块后由 160 维特征经全连接映射到 12 个类别，原文未披露各次池化后的确切时间长度与帧率数值。

部署时首层已是普通定点卷积，无需在线生成正弦权重。推理采用 FINN 数据流映射，以处理单元与单指令多数据并行度折叠满足每秒 2 次、10 次或 25 次的吞吐目标，时钟可配为 5 MHz、10 MHz 或 50 MHz。原文在 10 MHz 下以每 500 ms 一次推理报告后实现资源，并说明在 50 MHz 下同资源可达每 40 ms 一次，折叠度决定计算逻辑是分时复用还是空间展开。

### 正弦带通首层与深度可分离卷积的量化分工

#### 正弦滤波器的带通原理

首层目标是从原始波形直接学习一组带通滤波器，替代倒谱系数前端。公式中 \(n\) 为时域采样索引，\(f1\) 与 \(f2\) 为该滤波器可学习的低截止与高截止频率，\(sinc\) 为正弦基函数。每个滤波器由这对频率唯一确定，训练时通过反向传播更新，推理时固化为一维卷积核。首层输入为单通道波形，输出通道数即滤波器个数 \(N\)，核长 \(D\) 在本文固定为 51。

\[g(n,f_{1},f_{2})=2f_{2}sinc\!\left(2\pi f_{2}n\right)-2f_{1}sinc\!\left(2\pi f_{1}n\right)\]

该式的物理直觉是时域正弦差对应频域矩形窗相减，因而形成带通特性，只保留 \(f1\) 至 \(f2\) 之间的频带。若 \(f1\) 趋近于 0 则退化为低通，若 \(f2\) 趋近于上限则保留高频，上下限靠拢时带宽变窄而选择性增强。卷积输出随后取绝对值加一取对数，压缩动态范围并进入量化节点，量化感知训练保留正弦生成与可学习步长在计算图中，训练结束后转为 8 位有符号普通卷积权重，进一步降位会带来明显精度损失。

#### 权重组织与量化训练边界

下一式的目标是把 \(N\) 个长度为 \(D\) 的滤波器组织为卷积权重矩阵。\(H\) 为堆叠后的权重集合，\(h(i)\) 为第 \(i\) 个滤波器的 \(D\) 个抽头，\(i\) 的范围为 1 至 \(N\)。在卷积术语中 \(N\) 对应输出通道数 \(oc\)，\(D\) 对应核长 \(ks\)，转置后作为一维卷积的权重。首层还带有步长 \(S\)，决定输出时间长度的下采样倍数，\(oc\) 与 \(S\) 共同决定首层计算量与后续深度卷积的输入通道数。

\[\mathbf{H}=[\mathbf{h}^{(1)};\ldots;\mathbf{h}^{(N)}]\quad\mathbf{h}^{(i)}=[h^{(i)}_{0},\ldots,h^{(i)}_{D-1}]\]

该组织的意义在于每个通道独立学习一个频带，网络靠增加 \(oc\) 覆盖更密的频率划分，但计算量近似随 \(oc\) 线性增长。中段每个深度可分离块先用核长为 9 的深度卷积按通道滤波，再用核长为 1 的逐点卷积混合通道并固定输出为 160 通道。两处卷积后均做激活量化，权重统一为 4 位并采用量化感知训练而不用训练后量化，因为少参数低位宽卷积难以事后校准。全网不使用偏置，末层全连接保留 8 位权重与 6 位激活以稳定分类。

训练侧使用 Brevitas 扩展量化正弦卷积层，全层采用 LSQ（Learned Step Size Quantization）学习缩放因子，缩放按统计初始化后在训练中更新。末层全连接采用每张量缩放，其余层采用每通道缩放并可吸收进归一化，不带来额外推理代价。学习率初值为 0.001 并做余弦退火带热重启，批大小为 256，丢弃率为 0.1，训练中无偏置，首层正弦生成与量化节点保留在计算图中直至固化。

### 增量压缩阈值如何无损省掉片上存储

#### 阈值序列的线性直觉与重建

阈值化要把卷积累加值映射为低位宽激活，每个通道需存 \(K\) 个有序阈值，\(K\) 最大为 \(2a\) 减 1，\(a\) 为激活位宽，\(\alpha\) 为累加器位宽取 16 至 24 位。原文观察到量化激活的阈值近似呈线性，仿射缩放经取整扰动后形成等步长加微小误差，类似图形学直线绘制中的累积误差。记名义步长为最小差分 \(step\)，二阶误差 \(ei\) 只取 0 或 1，首误差置 0，即可用基值、步长与 1 位误差向量无损编码全序列。

\[T_{0}=base,\qquad T_{i}=T_{i-1}+step+e_{i}.\]

该重建的直觉是逐级累加步长加误差即可精确还原阈值，例如原文 3 位示例中基值为 100、步长为 25 时误差向量能精确算出 125 与 176 等值。若步长估计偏大则误差不再限于 0 或 1，压缩将失效，好在训练阈值满足该分布。重建值直接驱动比较器输出计数，梯度侧阈值来自量化缩放与归一化吸收后的范围分析，推理时无需浮点运算。由此每通道存储可从 \(\alpha\) 乘以 \(2a\) 减 1 的规模降为基值、步长、误差向量与有效计数之和，记为如下形式。

\[M_{\mathrm{delta}}=2\alpha+\mbox{\large\(\mathbf{a}\)}+(2^{\mbox{\large\(\mathbf{a}\)}}-1)\quad\text{bits per channel,}\]

该式表明指数项 \(2a\) 减 1 前不再乘以 \(\alpha\)，只需 2 个 \(\alpha\) 位数加 \(a\) 位计数与 \(2a\) 减 1 位误差。以 \(\alpha\) 为 16 位计，\(a\) 为 3 时每通道从 112 位降至 42 位，约 2.67 倍，\(a\) 为 4 时从 240 位降至 51 位，约 4.7 倍，\(a\) 为 6 时从 1,008 位降至 101 位，约 10.0 倍。首层因含非线性对数压缩不适用该压缩，其余层均可应用，未使用步数以不可达值填充。

#### 硬件数据通路与延迟隐藏

下图为单处理单元数据通路像素，建议先看左侧 4 个存储块的位宽标注，再沿中间阈值生成器的循环箭头理解每周期步长加误差的累加过程，最后看顶部比较器与右侧计数器的 valid 控制。重点观察 1 位误差如何直接连入加法器进位端，以及计数存储如何决定循环次数。

![原论文 Fig. 2：Architecture of the delta-compressed thresholding unit (single pe datapath).](/audio-research-portal/images/papers/2611.38733/figure-2-746c1e0840c2270e.png)

*论文图 2：单处理单元增量阈值数据通路：四块存储、阈值生成循环与计数控制（原论文 Fig. 2）。*

像素显示输入寄存器经大于等于比较器连向计数寄存器，阈值寄存器初载基值后每周期加步长与 \(e[i]\) 生成下一阈值，误差存储的 1 位线直连加法器进位端，无需额外加法逻辑。每通道需四块存储，分别存基值、步长、误差向量与计数，单处理单元仅需一个 \(\alpha\) 位加法器、比较器与累加寄存器。在低吞吐折叠下矩阵向量单元每样本需 160 至 1,600 周期，完全覆盖 \(a\) 为 4 时至多 15 个阈值周期，故不增加端到端检测延迟。

### 层尾复合实现与阈值化在不同激活位宽下的资源对比

#### 复合与阈值化的总量对比

层尾指卷积后的批量归一化、量化缩放与量化激活等非 MAC 操作，原文指出小模型中这部分会主导资源、延迟与能耗。实现上有复合式与阈值化两条路径，前者把每个非 MAC 算子做成独立浮点或高精度定点模块，后者把全部非 MAC 操作吸收为一组有序阈值比较。每个通道阈值数至多为 \(2a\) 减 1，每个阈值需匹配累加器位宽 \(\alpha\)，未用步数以不可达值填充，因此未压缩存储为 \(\alpha\) 乘以 \(2a\) 减 1 位每通道。

下表直接对比复合式层尾与阈值化在激活位宽为 8、6、5、4 位时的 LUT、DSP 与 BRAM 用量。该对比是理解为何轻量模型必须放弃浮点复合路径的关键证据，也为后文引入增量压缩的动机提供定量起点。阅读时先看 DSP 是否清零，再看 BRAM 随位宽下降的趋势，以及复合式行与位宽无关的特性。

| Module | Origin | LUT | DSP | BRAM |
| --- | --- | --- | --- | --- |
| Composite | 𝐚 = any bits | 1659 | 8 | 1 |
| Threshold | 𝐚 = 8 bits | 100 | 0 | 32 |
| Threshold | 𝐚 = 6 bits | 104 | 0 | 18 |
| Threshold | 𝐚 = 5 bits | 93 | 0 | 9 |
| Threshold | 𝐚 = 4 bits | 63 | 0 | 2.5 |

表中复合式需 1,659 个 LUT、8 个 DSP 与 1 个 BRAM，与位宽无关，已相当于一个轻量模型的体量。阈值化在 \(a\) 为 8 时需 100 个 LUT、0 个 DSP 与 32 个 BRAM，在 \(a\) 为 6 时为 104 个 LUT 与 18 个 BRAM，在 \(a\) 为 5 时为 93 个 LUT 与 9 个 BRAM，在 \(a\) 为 4 时为 63 个 LUT 与 2.5 个 BRAM。阈值化在 6 位以下明显优于复合式，但即使 6 位仍存十余个 BRAM，故原文把全网激活限制在 6 位以内并仅用阈值化，末层同样取 6 位。

#### 复合内部的子模块拆解

为看清复合式开销的来源，下表将其拆解为批量归一化中的逐元素乘法与加法、激活中的逐元素取大、量化缩放中的逐元素乘法、浮点转定点的取整以及额外缓冲。每行给出 LUT、DSP 与 BRAM 的分项用量，可对照总量 1,659、8 与 1 的构成关系，重点观察取整与乘加的占比。

| Module | Origin | LUT | DSP | BRAM |
| --- | --- | --- | --- | --- |
| Elementwise multiply | BatchNorm | 330 | 3 | 0.5 |
| Elementwise add | BatchNorm | 343 | 2 | 0.5 |
| Elementwise maximum | ReLU | 133 | 0 | 0 |
| Elementwise multiply | Quant Scale | 164 | 3 | 0 |
| Float-to-int | Rounding | 533 | 0 | 0 |
| FIFO (×4) | Extra Buffers | 156 | 0 | 0 |
| Composite | Total | 1659 | 8 | 1 |

拆解显示浮点转定点的取整占 533 个 LUT，批量归一化的乘法与加法各占 330 个与 343 个 LUT 并消耗 3 个与 2 个 DSP，量化缩放乘法占 164 个 LUT 与 3 个 DSP。合计恰为 1,659 个 LUT、8 个 DSP 与 1 个 BRAM，表明复杂算术与取整是主要负担。结合上表可见阈值化在 \(a\) 为 8 时 BRAM 反而高达 32，超过复合式的 1，说明阈值化并非在所有维度全面占优，低位宽才是其成立前提。

### 吞吐与时钟约束下三档模型的精度资源权衡

#### 标准阈值与增量阈值的资源差

评测协议上训练与测试均用语音命令数据集第二版 12 类划分，指标为测试准确率，方向为越高越好。硬件侧用 FINN 映射量化网络，以处理单元与单指令多数据并行度折叠满足吞吐，时钟可配 5 MHz、10 MHz 或 50 MHz，目标含每秒 2 次、10 次与 25 次。后实现结果取自 Xilinx UltraScale+ XCZU7EV 以避免拥塞惩罚，再按 Artix-7 XC7A35T 的 20,800 个 LUT、50 个 BRAM 与 90 个 DSP 取三项平均得到平均利用率。

下表给出在 10 MHz 与每秒 2 次条件下三档参考模型的准确率与标准阈值到增量阈值的资源变化。每格为标准到增量，分为阈值部分与总量两列，分别看 BRAM 与 LUT。三档为 TartarS、TartarM 与 TartarL，对应通道数、步长、重复块数与激活位宽的不同组合，均位于部分帕累托前沿上。

| Model | Acc. (%) | BRAM Thresh. std→Δ | BRAM Total std→Δ | LUT Thresh. std→Δ | LUT Total std→Δ |
| --- | --- | --- | --- | --- | --- |
| TartarS | 91.22 | 8.0→2.0 | 13.5→7.5 | 626→432 | 3,176→2,969 |
| TartarM | 94.12 | 14.0→3.5 | 24.5→14 | 745→605 | 4,028→3,872 |
| TartarL | 95.93 | 16.0→4.5 | 27.5→16 | 732→566 | 4,190→4,028 |

TartarS 精度为 91.22%，阈值 BRAM 从 8.0 降至 2.0，总量从 13.5 降至 7.5，阈值 LUT 从 626 降至 432，总量从 3,176 降至 2,969。TartarM 精度为 94.12%，阈值 BRAM 从 14.0 降至 3.5，总量从 24.5 降至 14。TartarL 精度为 95.93%，阈值 BRAM 从 16.0 降至 4.5，总量从 27.5 降至 16，总 LUT 从 4,190 降至 4,028。阈值占总 BRAM 的 59.3%、57.1% 与 58.2%，增量压缩以阈值周期换存储，在低吞吐下被矩阵向量单元的数百周期完全覆盖，故不增加检测延迟。唯一例外是 10 MHz 每秒 25 次下的 TartarL 未采用增量压缩，说明极高并行时收益减弱。

#### 与已有现场可编程门阵列实现的对比

下表对比近年现场可编程门阵列关键词检测实现，列出是否直接用原始 PCM、是否在芯片上实现 MFCC，以及 BRAM、LUT、DSP 与 12 类准确率。公平性上 Ju 一家含 MFCC 硬件，其余多不含前端开销，属对 Tartar 不利的对比。Zhang 一行带星号表示仅做单关键词，与 12 类任务不可直接比较，阅读时需先区分任务口径。

| Work | Raw PCM | MFCC on FPGA | BRAM | LUT | DSP | Acc. (%) |
| --- | --- | --- | --- | --- | --- | --- |
| Ng [28] | No | NO | 20.5 | 16,000 | 0 | 91.01 |
| Dembeck [29] | No | NO | 53 | 25,762 | 93 | 91.48 |
| He [30] | No | NO | 8 | 5,575 | 64 | 95.36 |
| Zhang [31] | No | NO | 6.5 | 1,939 | 0 | 97.29* |
| Ju [9] | No | YES | N/A | 29,100 | 85 | 96.0 |
| Yang [32] | YES | No | 137 | 43,605 | 200 | 91.1 |
| TartarS | YES | No | 7.5 | 2,969 | 7 | 91.22 |
| TartarM | YES | No | 14 | 3,872 | 8 | 94.12 |
| TartarL | YES | No | 16 | 4,028 | 8 | 95.93 |
| *one keyword instead of the 12 keywords of TinyML |  |  |  |  |  |  |

TartarL 以 16 个 BRAM、4,028 个 LUT 与 8 个 DSP 达到 95.93%，与 Ju 的 29,100 个 LUT、85 个 DSP、96.0% 相比少约 7 倍 LUT 与 10 倍以上 DSP，且 Ju 的 LUT 已超器件上限 20,800，DSP 占用 85/90 近乎占满。TartarM 以 14 个 BRAM、3,872 个 LUT 与 8 个 DSP 达到 94.12%，TartarS 以 7.5 个 BRAM、2,969 个 LUT 与 7 个 DSP 达到 91.22%。Yang 直接处理 PCM 但需 137 个 BRAM、43,605 个 LUT 与 200 个 DSP 仅得 91.1%。原文未报告方差、置信区间与听测规模，也未测量功耗，能耗结论仅由资源推断。

### 结论成立的前提代价与可复现性边界

上述结论成立依赖若干前提。精度仅在语音命令数据集第二版 12 类均衡测试集上测得，训练集未知类显著多于其余类，换数据集或噪声、远场条件未验证。资源为后实现逻辑与存储用量经器件折算的平均利用率，未直接测量功耗与能耗，延迟隐藏结论依赖低吞吐下矩阵向量单元周期覆盖阈值周期的特定折叠，高吞吐例外已显示边界。

未验证范围包括 35 词任务仅有一个小配置达到 91.19% 的附带结果，虽高于某专用芯片无片上训练时的 75.3%，但非主表系统对比。附带提及的模拟域可学习特征与块复用推理引擎等路线未纳入定量对比。方差、置信区间、失效样例与不同说话人、口音下的稳定性均未披露，准确率数字不宜理解为最坏情况保证。

复现核对上需区分三件事。代码是否开源、权重是否提供下载、系统是否可直接运行在本次收到的证据中均无可用性校验通过的链接，证据清单明确为无绑定完成验证的资源，不可声称已公开。训练依赖 Brevitas 扩展与自定义对数绝对值模块，其中对数可吸收进阈值而绝对值需自研高层次综合模块，加之 FINN 版本与折叠策略影响资源，复现需严格对齐后实现流程与时钟吞吐组合。

工程选型上若目标为每秒 2 次的常开唤醒，优先选小通道大步长浅深度低位宽组合，以时间换资源并开启增量压缩。若需每秒 25 次或更高并行，则大通道小步长的精度收益会被折叠展开抵消，需重新评估是否保留压缩。原文未提供试听演示页，无法对照听感，选型应以实测准确率与后实现资源为准，并补测目标器件上的功耗与延迟。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为单通道原始 PCM 波形，采样率为 16 kHz，每样本 1 秒共 16,000 点，首层核长固定为 51，中段逐点输出固定为 160 通道，末层为 6 位激活，吞吐目标为每秒 2 次、10 次或 25 次，时钟为 5 MHz、10 MHz 或 50 MHz，原文未披露帧率与 RTF 数值
- **训练与评测数据**：训练与评测使用语音命令数据集第二版，按 12 类划分含 10 个关键词加静音与未知词，未知词由剩余 25 个词构成，静音由背景噪声生成，训练集未知类约 54,000 个而其余每类约 3,000 个，验证集与测试集按类均衡
- **算力与训练耗时**：原文未披露训练所用处理器型号数量与训练耗时，评估侧经 FINN 映射并在 Xilinx UltraScale+ XCZU7EV 上做后实现，再按 Artix-7 XC7A35T 资源折算平均利用率
- **核心超参数与配置**：学习率初值为 0.001 并做余弦退火带热重启，批大小为 256，丢弃率为 0.1，全网无偏置，末层每张量缩放其余每通道缩放并可吸收进归一化，首层 8 位权重中段 4 位权重，激活位宽可调且末层为 6 位
- **推理速度与部署开销**：以 TartarL 为例后实现为 16 个 BRAM、4,028 个 LUT 与 8 个 DSP，精度为 95.93%，在 10 MHz 下每 500 ms 一次推理，同资源在 50 MHz 下可达每 40 ms 一次，原文未披露完整延迟与显存数值
- **开源产物与协议状态**：本次收到的证据中无经可用性校验的作者代码权重或数据链接，原文未给出可验证公开仓库与演示页面，不可声称已开源或可直接运行
- **附录与补充材料要点**：原文未披露附录证明与许可限制，仅在正文提及 35 词小配置精度与高吞吐下压缩收益减弱的例外

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38733v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：TartarL在GSCD v2十二类达95.93%精度，LUT从29100降至4028、DSP从85降至8约七倍与十倍减少。

- 核心优势：增量阈值以基值步长加一位误差精确重构，a=6时每通道从1008位降至101位约十倍压缩。

- 核心优势：标准与增量阈值精度不变下阈值BRAM降为约四分之一，总BRAM与LUT同步下降且串行周期被矩阵计算掩盖。

- 主要短板：缺失优化器类型与训练轮数及训练硬件时长，复现关键配置不完整。

- 主要短板：结论仅依GSCD v2均衡验证测试与低吞吐条件，未做噪声混响跨语种连续大词表压力验证。

- 主要短板：增量压缩假设误差e_i仅取0或1且首层不压缩，未给出线性假设失效条件与误差界。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
