---
title: "Lightweight Audio Deepfake Detection with Robust Cross-Dataset Generalization"
date: 2026-12-29
draft: false
tags: [语音伪造检测, 模型集成, 模型剪枝, 模型量化, 语音]
categories: [论文速递]
description: "在仅用 ASVspoof 2019 训练且不接触目标域的条件下，三支路等权晚期融合加非对称剪枝量化把 826.0 MB 压到约 54 MB，取得 24.78% 的三域外 EER 宏平均，但代价是域内准确率略降，且延迟、能耗与物理重放尚未验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.41698"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "轻量多分支音频伪造检测如何兼顾跨语料泛化与端侧存储"
paper_digest_original_title: "Lightweight Audio Deepfake Detection with Robust Cross-Dataset Generalization"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.41698v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.41698v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.41698v1.pdf"
paper_digest_version_manifest_sha256: "d306cd00b8dcbff2bb0b760cad73dcef3f9e044a40ee7be7b0037edea73840a4"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.model-ensemble","label":"模型集成"},{"facet":"method","id":"method.pruning","label":"模型剪枝"},{"facet":"method","id":"method.quantization","label":"模型量化"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "模型集成"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在仅用 ASVspoof 2019 训练且不接触目标域的条件下，三支路等权晚期融合加非对称剪枝量化把 826.0 MB 压到约 54 MB，取得 24.78% 的三域外 EER 宏平均，但代价是域内准确率略降，且延迟、能耗与物理重放尚未验证。"
paper_digest_reader_sections: [{"heading":"跨语料泛化与端侧存储为何相互牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三支路等权晚期融合与非对称离线压缩","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 秒输入中的张量流、分支形状与判决去向","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练、层剪枝与量化为何发生在不同阶段","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"跨语料评测协议、主要结果与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"量化方案、压缩前后与三支路组合的消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、部署未验证项与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Computer Science and Engineering, National Sun Yat-sen University, Kaohsiung 804, Taiwan"],"name":"Wei-Chieh Peng"},{"affiliations":["Department of Computer Science and Engineering and the Security Research Center, National Sun Yat-sen University, Kaohsiung 804, Taiwan"],"name":"Ming-Feng Tsai"},{"affiliations":["Department of Computer Science and Engineering, the Information Security Research Center, and the Intelligent Electronic Commerce Research Center, National Sun Yat-sen University, Kaohsiung 804, Taiwan"],"name":"Chun-I Fan"},{"affiliations":["University of Hyogo, Kobe, Japan"],"name":"Tomohiro Morikawa"}]
paper_digest_abstract_sha256: "a4e954f3fc6f2caadbb49b931021338520290292c715e52ac89efeb800dea2aa"
paper_digest_sidecars: {"citation.bib":{"sha256":"52e4103b80f08560b1ce69d6526661940905e277d2e1509ddc9be946239026b0","url":"/audio-research-portal/client/papers/2026-12-29/2612-41698/citation.bib"},"citation.json":{"sha256":"144c504c7993d91379d68b16fc2bd4ea812b0527f99466ed4d7a1349a8993248","url":"/audio-research-portal/client/papers/2026-12-29/2612-41698/citation.json"},"citation.ris":{"sha256":"22a4bb5fa76bd4150708d0b7602602dabc13b345764ace231174e08f3dac3fd5","url":"/audio-research-portal/client/papers/2026-12-29/2612-41698/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0f79c8893c81fcc32ee65dce7bd6fb212e6beb177b39fc821878d51d8ca84791","url":"/audio-research-portal/client/papers/2026-12-29/2612-41698/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4edb8f822468b9a143456453f19122c0374b6f69473231556949f78bcda5bd9d"
paper_digest_api_reader_plan_sha256: "725ca65364e1932d4d93060ca34064419e90b7724c191a6efebb3a5cbaa410f8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "85cdd1c1a93e74249df23c67980c73bc9c1b81e4bc053a7c01f3de61f615eb95"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "605dc84a1db18fb068248e6318a8db4be12648ed2f8e09dc79a89177c910f53b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "57a3af8a9c41cc8019734d631d080aeefbb1a952ba5c28e2b55c1cab1d668807"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cc33ca97657bb767523dcb3241cbeb83591681baa4c614aca42f8d8bc12cd76a"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 轻量多分支音频伪造检测如何兼顾跨语料泛化与端侧存储

> 英文题目：*[Lightweight Audio Deepfake Detection with Robust Cross-Dataset Generalization](https://arxiv.org/abs/2612.41698v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination) → [模型集成](/audio-research-portal/papers/?concept=method.model-ensemble)；[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型剪枝](/audio-research-portal/papers/?concept=method.pruning)；[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.0/10** | 创新 5.8/10 | 技术严谨 6.2/10 | 实验充分 6.7/10 | 清晰度 5.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 4.6/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Wei-Chieh Peng：Department of Computer Science and Engineering, National Sun Yat-sen University, Kaohsiung 804, Taiwan
- Ming-Feng Tsai：Department of Computer Science and Engineering and the Security Research Center, National Sun Yat-sen University, Kaohsiung 804, Taiwan
- Chun-I Fan：Department of Computer Science and Engineering, the Information Security Research Center, and the Intelligent Electronic Commerce Research Center, National Sun Yat-sen University, Kaohsiung 804, Taiwan
- Tomohiro Morikawa：University of Hyogo, Kobe, Japan

## 📌 核心摘要

**问题与瓶颈：** 本文面向逻辑访问场景的语音伪造检测，输入为统一到 16 kHz 的语音波形，输出真实或伪造的判断。模型只在 ASVspoof 2019 逻辑访问训练集上适配，却在同域以及 DSD Corpus、Fake-or-Real、In-the-Wild 三个未见域上评测，分别考察新合成器、录音环境与网络传播差异。大型基础模型在部分域外条件下更稳健，但 WavLM-Large 约 3.6 GB，难以满足端侧存储限制。

**核心思路与方法架构：** 系统把关注局部谱—时域伪迹的 AASIST、提供自监督语音表示的 Wav2Vec 2.0 编码器，以及提供大规模弱监督语义和声道特征的 Whisper-Base 编码器并联。前两者直接接收标准化波形，Whisper 分支先把波形转为对数梅尔谱；Wav2Vec 2.0 与 Whisper 的帧级表示经轻量卷积神经网络（Lightweight CNN，LCNN）头产生伪造概率，三个概率作无参数等权平均。训练后，Wav2Vec 2.0 的 12 层编码器整层剪至 3 层，Whisper 的 6 层剪至 2 层并短时微调，AASIST 不剪枝；随后 AASIST 量化为 INT8，两个 Transformer 分支量化为带位打包的自定义 INT4。推理直接使用压缩权重，不恢复 FP32，也不需要联合训练融合模块。

**关键实验与核心代价：** 论文所报三个域外语料的平均值显示，54 MB 的压缩系统达到 70.99% 准确率（Accuracy，Acc，越高越好 ↑）与 24.78% 等错误率（Equal Error Rate，EER，越低越好 ↓），优于表中 XLS-R-SLS 的 68.52%/30.00% 和 WavLM-Large 的 66.76%/34.81%。在 DSD Corpus 和 Fake-or-Real 上，其 EER 为最低；在 In-the-Wild 上则落后于 WavLM-Large 与 XLS-R-SLS，说明严重信道失配仍是短板。压缩前后对照同时显示，三个域外集的 Acc 和 EER 均改善，但域内 ASVspoof 2019 的 Acc 从 99.23% 降至 97.57%，EER 从 1.13% 升至 1.37%，且该比较同时改变剪枝、量化与后续微调。

**适用边界与深读导览：** 可见证据只支持逻辑访问语音及序列化存储层面的轻量化，不含物理重放、端侧实测时延、峰值内存或能耗。单模型和双分支消融使用 FP32，而三分支使用压缩版本；压缩前后对照也未分离剪枝与量化，因此不能把全部增益单一归因于分支数量或容量正则化。固定判定阈值、训练超参数和量化校准大量缺失，部分阈值相关表格还存在按类别计数与指标定义无法完全对齐的字面算术出入。较稳妥的结论是：在该训练协议和所复现系统中，异质等权集成与激进压缩取得了有竞争力的域外平均表现，但尚非完整端侧部署验证。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 跨语料泛化与端侧存储为何相互牵制

本文把音频深度伪造检测写成二分类问题：输入语音 \(x\)，标签 \(y\in\{0,1\}\) 中 \(y=0\) 表示真实语音、\(y=1\) 表示合成或转换得到的伪造语音；检测器 \(f_\theta\) 输出伪造后验概率 \(p=f_\theta(x)\in[0,1]\)。判决规则是 \(p>\tau\) 时判为伪造，其余情形（包括 \(p=\tau\)）判为真实，因此阈值相等时归入真实类。跨语料设定中，训练分布 \(D_{\mathrm{train}}\) 与测试分布 \(D_{\mathrm{test}}\) 不同，目标域样本只在测试阶段出现；同一套参数在源域拟合后直接处理未见语料，校准信息来自源域训练与官方开发集。EER 作为跨数据集主指标，用于描述真实与伪造两类分数分布的分离程度；准确率、精确率、召回率与 F1 则在同一固定部署阈值上计算。

实际操作会遇到两种叠加压力。一是分布变化：合成器家族、录音设备、编解码和背景条件离开实验室后会改变，ASVspoof 2019 上很强的检测器在未见语料上可能失准；规模更大的自监督主干通常提供更强的迁移表示，同时增加占用。二是端侧计算与存储：本地处理可避免上传敏感语音并消除网络往返，而 WavLM-Large 一类主干约 3.6 GB，XLS-R 检测器超过 1.3 GB，紧凑的 AASIST 约 3.7 MB。大型预训练表示通常利于泛化，小型任务专用模型容易记住训练攻击，模型容量、泛化与部署开销由此形成牵制。原文把压缩与泛化放在同一设计中处理，使跨域所需表示在较小体积内保留下来。

本文的范围限定为逻辑访问攻击，即合成与声音转换语音；物理重放与蓄意构造扰动下的对抗鲁棒性属于另外的问题。考察的变化来自合成器、录音环境、信道或语料来源的自然分布变化。效率证据主要是用于推理的序列化模型磁盘大小，并以约 54 MB 与压缩前 826.0 MB 对照说明体积缩减。真实手机上的延迟、能耗、吞吐率、实时因子与峰值内存留待专门实测，54 MB 这一数字本身说明的是存储可行性。论文还指出三个分支在融合前彼此独立，必要时可顺序加载以限制峰值内存；这是结构上的可行方案，特定设备上的性能仍待验证。

### 三支路等权晚期融合与非对称离线压缩

#### 并行支路与决策融合

统一预处理后，同一段 16 kHz 语音并行送入 3 条归纳偏置不同的支路：AASIST 用图注意力捕捉局部的频谱与时间不一致，Wav2Vec 2.0 提供自监督长程声学表示，Whisper 编码器提供来自大规模弱监督的语音与语义线索并对通道变化较稳健。AASIST 直接给出伪造概率；另两条支路先把帧级表示送入轻量 LCNN 头，再各给出一个概率。3 条概率等权平均，属于决策级晚期融合，融合层只包含求和与缩放，各支路独立运行。

下面的架构图把每次推理执行的实线路径与部署前做一次的离线剪枝量化路径分开画出；读图时可先沿原始音频看 3 条并行支路，再核对每条支路保留多少编码器层、采用何种数值精度，最后看三个概率在何处汇合并输出真实或伪造判决。这样可区分部署后反复调用的前向计算与只付一次的压缩操作。

![原论文 Figure 1：Architecture of the proposed ensemble.](/audio-research-portal/images/papers/2612.41698/figure-1-38db9c8851072d5a.png)

*论文图 1：AASIST、Wav2Vec 2.0 与 Whisper 三支路并行检测及各自离线压缩架构（原论文 Figure 1）。*

实线部分显示 3 条支路在推理时并行读取同一输入，输出最终真实或伪造判决。灰色离线带中的操作只改动权重：AASIST 保留完整层结构并直接量化为 INT8；Wav2Vec 2.0 把 12 个编码器层剪到 3 个再做 INT4；Whisper 把 6 个编码器层剪到 2 个再做 INT4。压缩后的权重就是部署时实际使用的权重，前向路径中没有新增模块。

#### 非对称压缩与部署形态

压缩称为非对称，是因为资源分配跟随分支大小和数值敏感性：小的 AASIST 保留完整层结构并给 INT8 精度，两个大 Transformer 承担主要删层与低比特化。AASIST 压缩后为 0.29 MB，Wav2Vec 2.0 为 19.97 MB，Whisper 为 33.75 MB，三者相加为 54.01 MB，融合没有额外参数；部署时直接使用压缩权重，无需恢复 FP32。

等权的依据来自可观察域的限制：非均匀权重只能在训练时可观察的源域上估计，而 3 条支路在不同合成器、录音通道和编解码条件下的相对可靠性会改变。原文报告开发阶段的权重网格搜索中，最佳配置随语料明显变化，未知部署域需要一套跨语料稳定的权重；因此固定均匀权重，融合成本只有一次求和与缩放。

### 固定时长输入中的张量流、分支形状与判决去向

#### 输入与两条波形支路

论文披露输入统一为 16-bit PCM、重采样到 16 kHz，并通过补齐或截断得到固定时长；固定时长的具体秒数在原文中缺失。按已披露流程，AASIST 与 Wav2Vec 2.0 直接读取归一化波形，Whisper 支路在进入编码器前先转成对数梅尔频谱；同一波形会复制到 3 条支路。由于固定时长、窗长、帧移、梅尔带数等参数缺失，这里只沿着已知张量与输出维度说明数据流，常见默认值留待复现时另行确认。

AASIST 直接接收归一化波形，用异构图注意力对显著频谱与时间区域建模，输出 0 到 1 之间的伪造概率 \(p_{\mathrm{A}}\)；节点数、特征维度和帧化细节在原文中缺失。Wav2Vec 2.0 编码器也读波形，剪枝后保留的 3 层输出帧级矩阵 \(H_{\mathrm{W}}\in\mathbb{R}^{T_{\mathrm{W}}\times d_{\mathrm{W}}}\)，其中 \(T_{\mathrm{W}}\) 与 \(d_{\mathrm{W}}\) 分别代表帧数和特征维度，具体数值及卷积步长均未披露；LCNN 头再把该矩阵映成一个标量概率 \(p_{\mathrm{W}}\)。原文只给出该编码器约 95,000,000 个参数。

#### 频谱支路与融合去向

Whisper 支路先把波形转成对数梅尔频谱，具体窗长、帧移、梅尔带数与帧数均未说明；剪枝后的 2 层编码器输出另一帧级矩阵 \(H_{\mathrm{Wh}}\in\mathbb{R}^{T_{\mathrm{Wh}}\times d_{\mathrm{Wh}}}\)，再由独立 LCNN 头得到概率 \(p_{\mathrm{Wh}}\)。在这里，已知量是输入采样率与编码器层数，两条 Transformer 支路的帧数、隐藏维度和频谱参数仍待原文补全。

融合处只接收三个标量概率 \(p_{\mathrm{A}}\)、\(p_{\mathrm{W}}\)、\(p_{\mathrm{Wh}}\)，计算等权平均 \(\bar p=(p_{\mathrm{A}}+p_{\mathrm{W}}+p_{\mathrm{Wh}})/3\)，随后当 \(\bar p>\tau\) 时判为伪造，其他情形（含相等）判为真实。整个过程是判别式前向推理：输入语音，输出二分类判决。参数更新发生在训练与剪枝后的微调阶段，部署后的压缩权重保持固定；反向传播用于这些更新阶段，推理阶段只做前向计算。融合只对三个概率求平均，音频生成、语音库检索和自回归解码属于其他任务。

### 训练、层剪枝与量化为何发生在不同阶段

#### 判别式微调与输入路径

训练阶段把 3 条支路都用于二分类微调，初始化来自各自的预训练主干或原有结构；所有检测头训练和下游微调只使用 ASVspoof 2019 训练集，并以官方开发集执行早停，优化器为 Adam。统一预处理先把每条语音转为 16 kHz，再通过补齐或截断统一到固定时长。AASIST 与 Wav2Vec 2.0-Base 直接读取归一化后的原始波形，Whisper-Base 则先转换为对数梅尔频谱。两条 Transformer 支路由剪枝、量化后的编码器接轻量 LCNN 检测头输出各自的伪造概率，AASIST 由图注意力骨干直接输出概率，3 路概率在推理末端等权平均。AASIST、Wav2Vec 2.0 与 Whisper 均随检测任务微调，预训练主干也参与适配。原文没有披露学习率、批大小、训练轮数、损失函数权重或温度。

#### 结构化层剪枝

结构化剪枝以整个编码器层为删除单位，先按每层参数的归一化 L2 范数 \(I(w)=\lVert w\rVert_2/\sqrt{n}\) 排序，越小越先删；除以 \(\sqrt{n}\) 用于在参数量不同的结构单元之间作较公平比较。Wav2Vec 2.0 从 12 层保留 3 层，Whisper 从 6 层保留 2 层，AASIST 保持完整。保留层数由 ASVspoof 2019 开发集上的逐步删层扫描决定，原文称扫描配置之间的准确率没有大幅变化，并选择仍保持性能的最激进配置；删层后只对受影响的 Transformer 支路再微调少量轮次，使幸存层吸收被删除邻居层原先承担的功能，具体轮次和优化参数在原文中缺失。该阶段先把 FP32 集成从 826.0 MB 降到 430.72 MB，降幅约 48%。

#### 训练后量化与离线执行

随后进行训练后量化。AASIST 用对称 INT8：取尺度 \(S=\max|W|/127\)，把 \(W/S\) 四舍五入并限制在 \([-128,127]\)。Wav2Vec 2.0 与 Whisper 用非对称 INT4：取尺度 \(S=(\max W-\min W)/15\)，令 \(q_{\min}=-8\)，计算零点 \(Z=\operatorname{clamp}(\operatorname{round}(-8-(\min W)/S),-8,7)\)，再把 \(W/S+Z\) 四舍五入并限制在 \([-8,7]\)。这种非对称映射使张量最小值对应最低可表示整数，因此比固定零点的对称方案更适合偏斜权重分布；AASIST 不剪枝并保留 INT8，是为了保护其较小的参数规模下更关键的数值精度。

为了得到真正的 4 位文件占用，每两个偏移到 0 至 15 的 INT4 值被打包进一个字节，加载时一次性解包，因此每次前向无需重复拆包。由此，Transformer 支路采用 INT4 的主要收益是减小存储占用，而非已经证实的计算加速。量化在训练和剪枝后微调之后离线执行，属于训练后量化；部署时按压缩后的数值精度保存，不恢复为 FP32。量化把剪枝后的模型从 430.72 MB 降到 54.01 MB，连同剪枝阶段形成的总降幅约 93%。

### 跨语料评测协议、主要结果与代价

#### 评测协议与指标

评测采用严格跨语料协议：所有被比较系统都在 ASVspoof 2019 训练集上训练或微调，使用相同的 16 kHz 预处理、相同的补齐或截断流程以及同一个固定判决阈值，再原样测四个语料，目标域数据只进入最终测试。8 条基线按公开实现复现，比较数值来自同一协议。准确率、精确率、召回率与 F1 都依赖阈值，并把伪造类当正类；EER 与阈值无关，由 FAR（错误接受率）与 FRR（错误拒绝率）相等附近的工作点定义，数值越低越好。FAR 的分母是全部真实语音，FRR 的分母是全部伪造语音；随阈值升高，FAR 下降而 FRR 上升。

在进入各语料数值比较前，先列出四个语料的评估样本规模与类别。表中的总数分别构成准确率、精确率和召回率的分母，也决定跨语料汇总是做语料级宏平均还是把全部样本混在一起计算；真实与伪造条数用于识别源域和目标域的类别不平衡，后文所有比率均以相应类别或全体为分母。

| Dataset | Total | Bona Fide | Spoofed |
| --- | --- | --- | --- |
| ASVspoof 2019 (LA) [2] | 121,461 | 12,483 | 108,978 |
| DSD Corpus [8] | 10,000 | 5,000 | 5,000 |
| Fake-or-Real (FoR) [9] | 4,338 | 1,968 | 2,370 |
| In-the-Wild [5] | 31,779 | 19,963 | 11,816 |

表中的 121,461 条 ASVspoof 2019 语音里有 108,978 条伪造、12,483 条真实，类别明显偏向伪造；DSD 为 5,000 对 5,000 的平衡子集；Fake-or-Real 的 4,338 条中含 2,370 条伪造；In-the-Wild 的 19,963 条真实多于 11,816 条伪造。域外平均值是 DSD、Fake-or-Real 与 In-the-Wild 三个语料各自指标的等权算术平均，例如 24.78% 是 24.48%、13.06% 与 36.80% 的平均；按样本数加权合并是另一种口径。

#### 分语料结果与总体结论

在作为源域的 ASVspoof 2019 上，所提 54 MB 系统达到 97.57% 准确率、98.63% F1 与 1.37% EER；AASIST 的 EER 为 1.39%，两者接近，而基础模型基线 XLS-R-SLS 与 WavLM-Large 的 EER 分别为 16.75% 与 8.88%。这说明压缩后在域内仍保有判别力；固定阈值下准确率与 F1 的逐项比较需按各自分母理解。

在含大量未见合成器的 DSD 语料上，所提系统为 72.85% 准确率与 24.48% EER，EER 比次优 AASIST 的 33.70% 低 9.22 个百分点，也低于 WavLM-Large 的 36.51%；原文还报告其 F1 达 74.63%，明显高于基础模型基线。这里的最强收益主要来自跨合成器迁移。

在 Fake-or-Real 上，所提系统的 EER 为 13.06%，略低于 XLS-R-SLS 的 13.36%，准确率 77.06% 排第三，低于 XLS-R-SLS 的 85.15% 与 Whisper 的 78.01%。它的工作点偏召回：精确率 70.44%、召回率 99.96%；WavLM-Large 则为精确率 100%、召回率 24.77%。这一工作点适合重视漏检风险的安全筛查；精确率与召回率之间的取舍需按应用决定。

在通道与传输退化最重的 In-the-Wild 上，所提系统 EER 为 36.80%，在全部系统中列第三；WavLM-Large 与 XLS-R-SLS 分别为 30.29% 与 32.25%，均低于该值。WavLM-Large 同时取得 77.42% 准确率。原文指出所提系统在这个强偏移分布上依赖阈值的准确率等指标偏弱，固定阈值与目标域分布有偏差，而阈值无关的 EER 仍排第三，说明差距主要来自极端通道变化。

把三个域外语料按上述宏平均汇总，所提 54 MB 系统的平均 EER 为 24.78%，低于 XLS-R-SLS 的 30.00% 与 WavLM-Large 的 34.81%，同时取得 70.99% 的最高平均准确率。这里的比较前提完全相同：只用 ASVspoof 2019 训练、无目标域自适应、相同预处理与阈值；结论限定在汇总结果，单个语料和单个指标的排名仍各不相同。

为看清模型规模与多指标排名是否同步增长，下面的图按序列化模型大小排列各系统；浅色条读取左轴的存储规模，深色条读取右轴在十项性能列中排名第 1 的次数。极值落在哪个系统上值得逐条核对；两种坐标轴单位不同，只有同一坐标系列内部的高度差才有意义。

![原论文 Figure 2：Model size against detection quality, with systems ordered by size.](/audio-research-portal/images/papers/2612.41698/figure-2-25a2fb3b3729ef71.png)

*论文图 2：九种系统的序列化模型规模与十项性能列排名次数对照（原论文 Figure 2）。*

浅色条对应左轴的序列化模型规模，采用逐个 10 倍区间等距、区间内线性的尺度，从 AASIST 到 WavLM-Large 横跨近三个数量级；深色条对应右轴的排名第一次数，统计范围是四个数据集的准确率与 EER 再加上域外平均，共 10 列。按这一条件，所提系统的深色条为 6，是各系统最高；WavLM-Large 为 2，XLS-R-SLS 与 AASIST 各为 1，其余系统为 0。浅色条在 WavLM-Large 处最高、在 AASIST 处最低；左右轴单位不同，比较时只看同一系列内部，规模与性能之间也没有单调递增关系。

### 量化方案、压缩前后与三支路组合的消融

#### 非对称量化方案

量化消融比较 3 种方案：3 条支路统一 INT8、统一 FP8，以及本文的 AASIST INT8 加两条 Transformer INT4。该比较覆盖 ASVspoof 2019、DSD 与 Fake-or-Real；In-the-Wild 以通道偏移为主，留待其他分析。剪枝后的 FP32 集成 430.72 MB 是规模参照。表中每格按准确率/EER 顺序报告，读表时需区分 EER 越低越好而准确率越高越好；3 种方案的体积和数值都在同一评估协议下给出。

| Quantization Scheme | Size (MB) | ASVspoof 2019 | DSD Corpus | Fake-or-Real |
| --- | --- | --- | --- | --- |
| Uniform INT8 | 107.94 | 96.65 / 1.39 | 73.73 / 27.13 | 78.10 / 28.10 |
| Uniform FP8 | 110.27 | 90.10 / 3.25 | 68.11 / 33.61 | 81.35 / 21.80 |
| Proposed | 54.01 | 97.57 / 1.37 | 72.85 / 24.48 | 77.06 / 13.06 |

所提方案为 54.01 MB，约为统一 INT8 的 107.94 MB 与统一 FP8 的 110.27 MB 的一半，并在三个语料上都取得最低 EER：ASVspoof 2019 为 1.37%（另两者 1.39% 与 3.25%），DSD 为 24.48%（另两者 27.13% 与 33.61%），Fake-or-Real 为 13.06%（另两者 28.10% 与 21.80%）。准确率排名另有差异：统一 INT8 在 DSD 为 73.73%、在 Fake-or-Real 为 78.10%，均略高于所提方案的 72.85% 与 77.06%；统一 FP8 在 Fake-or-Real 达 81.35%，其体积最大且 ASVspoof 与 DSD 的 EER 更差。

#### 压缩前后与支路组合

除量化外，完整压缩流程的影响还需与未压缩 FP32 集成比较：826.0 MB 的 FP32 系统在 ASVspoof 2019 达 99.23% 准确率，54 MB 压缩系统为 97.57%，即下降 1.66 个百分点；在 DSD、In-the-Wild 与 Fake-or-Real 三个域外语料上，压缩系统的准确率均上升、EER 均下降。原文把这一现象解释为删层与降精度带来隐式正则化，抑制了对源域的过拟合；这是合理假说，具体因果机制仍需更多实验。

三支路组合消融中，单模型与两两组合均保留 FP32，三模型行则是已压缩的部署系统。单模型域外平均准确率/EER 分别为：AASIST 62.28%/35.03%，Wav2Vec 2.0 48.24%/37.95%，Whisper 58.75%/34.36%。最小模型 AASIST 的平均准确率最高，Whisper 的平均 EER 略低；单一指标的方向存在差异，模型大小也需结合跨语料表现判断。

两两组合中，AASIST 加 Wav2Vec 2.0 为 63.51%/29.35%，AASIST 加 Whisper 为 62.61%/30.37%，两个大型主干 Wav2Vec 2.0 加 Whisper 为 55.54%/32.08%；三支路部署系统为 70.99%/24.78%，在准确率与 EER 两个平均指标上都最好。含有 AASIST 的每一种配置平均准确率都高于不含 AASIST 的配置，说明局部伪影敏感性与大模型覆盖具有互补性；两个大主干组合较差也提示它们可能较同质，这属于解释而尚待独立验证。

这张消融的关键限制是精度不一致：单支与双支为 FP32，三支为压缩后系统，三支路的表面增益同时包含增加分支与压缩两种因素，归因时需同时看这两项。前面的压缩前后比较与量化比较提供了部分分离；单支或双支的同等压缩对照仍缺，量化比较的范围止于三个语料，In-the-Wild 留待扩展。现有数据支持的结论是完整方案在所测配置中最优，各因素的完整隔离仍需后续实验。

### 适用边界、部署未验证项与复现前提

适用边界首先在攻击类型与偏移类型：结果覆盖逻辑访问的合成或声音转换语音；物理重放与蓄意构造扰动属于另外的问题。DSD、Fake-or-Real 与 In-the-Wild 三个域外语料代表合成器、声学环境和真实媒体退化等自然分布变化，结论范围限于这些语料。在所测范围内，In-the-Wild 上相对 GB 级基础模型基线的 EER 差距仍需缩小，DSD 的优势也有待更多合成器家族验证。因此，24.78% 的三域外 EER 与 70.99% 的平均准确率对应固定训练源与四个评测语料的组合。

部署证据目前支持存储可行性。54 MB 的序列化大小说明体积适合边缘设备的存储预算；特定手机或边缘设备上的实时运行还需单条延迟、峰值内存、能耗、吞吐与实时因子实测，原文没有给出目标硬件结果。AASIST 的 INT8 可直接交给整数运算单元，两条 Transformer 的 INT4 权重在加载时解包，收益主要体现为存储。顺序加载 3 条支路、把 Transformer 卸载到移动神经处理单元 NPU，或先在 CPU 上运行 AASIST，都是原文提出的可能执行方式，目标硬件上的效果尚待验证。

复现所需数值中，固定时长的具体秒数、帧移与窗长、对数梅尔带数、学习率、批大小、训练轮数、损失权重、温度以及判决阈值 \(\tau\) 的取值均未披露，复现时应以作者公开配置为准。原文说明所有语料统一重采样到 16 kHz 并补齐或截断到固定时长，AASIST 与 Wav2Vec 2.0 直接使用波形，Whisper 先转为对数梅尔谱；3 条支路都只在 ASVspoof 2019 训练集上适配，并以官方开发集早停。材料能够确认论文称比较基线按其公开实现复现；本文代码是否开源、训练权重是否可下载或系统是否可一键运行，仍以作者资源状态为准。

综合来看，3 条异构支路的等权融合加非对称离线压缩，在只训练 ASVspoof 2019 的条件下以约 54 MB 存储取得 24.78% 的三域外 EER 宏平均和 70.99% 平均准确率。压缩系统在三个域外语料上均优于其 826.0 MB 的未压缩 FP32 对照，域内 ASVspoof 2019 准确率则由 99.23% 降至 97.57%；固定阈值下各域的精确率与召回率各有取舍，这些收益带有条件。后续数据增强、轻量域自适应、蒸馏或置信度加权可能改善边界，仍需本文之外的实验支撑；真实部署所需的延迟、峰值内存与能耗也需单独测量。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入统一为 16-bit PCM，重采样到 16 kHz，并按固定时长补齐或截断；固定时长秒数、帧率、帧移/窗长、对数梅尔带数、码率、前瞻延迟、TTFA 与 RTF 均未披露。Whisper 支路先转对数梅尔频谱，AASIST 与 Wav2Vec 2.0 直接接收归一化波形。
- **训练与评测数据**：所有分支仅在 ASVspoof 2019 逻辑访问训练集上微调，使用官方训练、开发、评估划分，开发集用于早停；随后不做事后自适应，评测 ASVspoof 2019、DSD 平衡子集 10,000 条、Fake-or-Real 官方 4,338 条测试划分与 In-the-Wild 31,779 条。ASVspoof 2019 统计为 121,461 条，其中真实 12,483 条、伪造 108,978 条；源域各划分的单独条数未披露。
- **算力与训练耗时**：训练、剪枝与量化在 NVIDIA GeForce RTX 3090、24 GB 显存与 Intel Core i7-14700 CPU、32 GB 内存的开发环境完成，FP32 训练和评测使用 GPU 上的 CUDA 加速。训练步数、总时长、能耗、目标手机或 NPU 上的推理实测均未披露。
- **核心超参数与配置**：以 Adam 做二分类微调，用 ASVspoof 2019 开发集早停；剪枝按层参数归一化 L2 范数排序，Wav2Vec 2.0 保留 3/12 层、Whisper 保留 2/6 层，AASIST 不剪枝；AASIST 做对称 INT8，Transformer 支路做带位打包的非对称 INT4。学习率、批大小、训练轮数、损失权重、温度与判决阈值 τ 数值未披露；判决保持 p &gt; τ 为伪造，相等时判真实。
- **推理速度与部署开销**：压缩后为三支路权重固定的前向推理，等权平均 3 个伪造概率后按阈值判决；序列化权重约 54 MB，包含 0.29 MB 的 INT8 AASIST、19.97 MB 的 INT4 Wav2Vec 2.0 与 33.75 MB 的 INT4 Whisper，融合参数为 0。RTF、单条延迟、TTFA、吞吐、峰值内存与能耗均未实测；顺序加载支路以限制峰值内存只是可能的执行方式。
- **开源产物与协议状态**：原文称各比较基线按其公开实现复现，但所给材料未绑定可确认的作者代码资源、训练权重下载或演示链接，因此不能认定本文代码已开源、权重可获取或系统可直接运行。
- **附录与补充材料要点**：所给材料未见附录，因此没有可补充的附录训练细节、额外结果或部署测量；正文未给出的固定时长、阈值与优化超参不能从附录补足。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.41698v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：54 MB 系统的域外平均 Acc 为 70.99%、EER 为 24.78%，优于所引 XLS-R-SLS 的 68.52%/30.00% 和 WavLM-Large 的 66.76%/34.81%，且 DSD 与 Fake-or-Real 的 EER 最低；但 In-the-Wild EER 为 36.80%，仍落后于这两类大模型。

- 核心优势：整层剪枝配合 INT8/INT4 将 FP32 集成由 826.0 MB 降至约 54 MB；量化消融中非对称位宽方案在 ASVspoof、DSD 和 Fake-or-Real 上的 EER 均低于统一 INT8/FP8，不过 Acc 并非三处都最高。

- 核心优势：在 ASVspoof 2019 及 DSD、Fake-or-Real、In-the-Wild 四个公开集上与多类基线同表比较，并以阈值无关的 EER 作为跨域主指标，评测范围覆盖新合成器、录音环境和网络传播差异。

- 主要短板：单模型与双分支为 FP32 评测而最终三分支为压缩版本，压缩前后对照又同时改变剪枝、量化与后续微调，导致分支数量和压缩处理相互混杂，不能作单因素因果归因。

- 主要短板：分域结果并非全胜：In-the-Wild EER 为 36.80%，落后于 WavLM-Large 的 30.29% 和 XLS-R-SLS 的 32.25%，DSD 与 Fake-or-Real 上的 Acc 也不是最高，不能宣称全指标或全子集最优。

- 主要短板：效率证据只覆盖序列化文件体积，缺少端侧推理时延、吞吐、峰值内存和能耗实测；逐分支加载以及 INT4 打包状态下的计算收益均未实际验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-29 音频研究日报](/audio-research-portal/posts/2026-12-29/)
