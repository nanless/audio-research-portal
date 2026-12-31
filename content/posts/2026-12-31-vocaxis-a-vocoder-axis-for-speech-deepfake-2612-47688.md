---
title: "VocAxis: A Vocoder Axis for Speech Deepfake Detection Using Whitened Representations from Frozen Self-Supervised Encoders"
date: 2026-12-31
draft: false
tags: [语音伪造检测, 表示探测, 信号处理, 鲁棒性, 语音]
categories: [论文速递]
description: "以四语料真实语音白化冻结自监督编码器，用成对声码器重合成差估计固定声码器轴，再用轴向投影与正交残差的两路线性头，把域外七集平均等错误率（EER）降至 7.95%；代价是窄带电话、短语音与参考语料依赖，且数据集尚未确认公开可用。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.47688"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结自监督表示的声码器轴：面向跨语料语音深度伪造检测的白化与轻量分类"
paper_digest_original_title: "VocAxis: A Vocoder Axis for Speech Deepfake Detection Using Whitened Representations from Frozen Self-Supervised Encoders"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.47688v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.47688v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.47688v1.pdf"
paper_digest_version_manifest_sha256: "771b868447885ebdee5a48c936ac034898997786b80f9c63a5099aa9471e05d0"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "表示探测"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以四语料真实语音白化冻结自监督编码器，用成对声码器重合成差估计固定声码器轴，再用轴向投影与正交残差的两路线性头，把域外七集平均等错误率（EER）降至 7.95%；代价是窄带电话、短语音与参考语料依赖，且数据集尚未确认公开可用。"
paper_digest_reader_sections: [{"heading":"跨语料深伪检测为何被说话人、内容与信道变化主导","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先固定白化与声码器轴，再把冻结编码器输出分成两路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"成对差分估计方向，正交残差补足轴外线索","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"哪些参数更新，哪些统计量在离线阶段固定","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同口径比较：域外七集收益与匹配语料的代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融揭示参考语料、轴方向与电话信道的作用","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、参考语料依赖与公开复现条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Electrical and Information Engineering, Wuhan Institute of Technology, Wuhan 430205, China"],"name":"Ruikang Zhan"},{"affiliations":["School of Computer Science and Engineering, Wuhan Institute of Technology, Wuhan 430205, China"],"name":"Yuanjun Zhao"},{"affiliations":["School of Computer Science and Engineering, Wuhan Institute of Technology, Wuhan 430205, China"],"name":"Pengcheng Gong"},{"affiliations":["School of Computer Science and Engineering, Wuhan Institute of Technology, Wuhan 430205, China"],"name":"Yuntao Wu"}]
paper_digest_abstract_sha256: "86aade6b1aeb2b9a1080d68d39900577c41a9e5a24bb29dfcc7ffc5b28682b02"
paper_digest_sidecars: {"citation.bib":{"sha256":"d8f4bc13869e7cadfcc68cc5fb7d85833299a6d65271e51a45ff2bfc886c4e26","url":"/audio-research-portal/client/papers/2026-12-31/2612-47688/citation.bib"},"citation.json":{"sha256":"8943a15b9d7565f1d4895dff4e7cc4101229ee2690d705405da9c671f82d5092","url":"/audio-research-portal/client/papers/2026-12-31/2612-47688/citation.json"},"citation.ris":{"sha256":"897f283ad476342098d87d4a023b310d6e94fbebbc1ff7a51b13d7cdb4b8fa32","url":"/audio-research-portal/client/papers/2026-12-31/2612-47688/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"25e9d280c12211aa2746767667a7fe01feea4aa671326ad4c7c6d479b6805adb","url":"/audio-research-portal/client/papers/2026-12-31/2612-47688/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c1f06b61aa66f1d32b6335618af06332b6488464b5f951163300c61bb480f08a"
paper_digest_api_reader_plan_sha256: "c0ae880a131215731b5a82bb24bca2032c5cf5dc4c33ec4435a0fdc49af0cb94"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "35a87c223e954c88ec8107cb2b794463105c72bc7d6e430c9f817528a4af6c40"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "215b58270bb44d64155480d9c2b5454c957d8a83c9355d8a9c39cc90d95e804b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5e73ddc433e7b6e41483f9ee7a726ed10536eef72174a4f8eeb52793d9d360d2"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3386cf459ae56ae6ce387dade933a91e0d7325b96cd15ffac19ea24d9d9cfcdc"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结自监督表示的声码器轴：面向跨语料语音深度伪造检测的白化与轻量分类

> 英文题目：*[VocAxis: A Vocoder Axis for Speech Deepfake Detection Using Whitened Representations from Frozen Self-Supervised Encoders](https://arxiv.org/abs/2612.47688v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.9/10** | 创新 7.4/10 | 技术严谨 7.6/10 | 实验充分 8.4/10 | 清晰度 7.1/10 | 影响力 7.2/10 | 开源 6.0/10 | 可复现 8.0/10 | 工程/实践 6.7/10


## 👥 作者与机构

- Ruikang Zhan：School of Electrical and Information Engineering, Wuhan Institute of Technology, Wuhan 430205, China
- Yuanjun Zhao：School of Computer Science and Engineering, Wuhan Institute of Technology, Wuhan 430205, China
- Pengcheng Gong：School of Computer Science and Engineering, Wuhan Institute of Technology, Wuhan 430205, China
- Yuntao Wu：School of Computer Science and Engineering, Wuhan Institute of Technology, Wuhan 430205, China

## 📌 核心摘要

**问题与瓶颈：** 语音深度伪造检测通常输入一段语音并输出真伪判别；当训练攻击类型有限时，模型易在未见语料上退化。冻结自监督学习（SSL）编码器虽保留丰富声学线索，却也把说话人身份、语言内容和录音条件编码进表示；若不能先区分这些正常变异与神经声码器留下的位移，仅依赖类中心方向、几何距离或整段微调，跨语料泛化往往不稳定。

**核心思路与方法架构：** VOCAXIS 以冻结 SSL 编码器为固定前端，核心直觉是先白化正常语音变异，再抽取神经声码器在表示空间中的主导方向。具体而言，方法从四语料真实语音估计逐层白化变换，使正常语音的协方差近似各向同性；再对每条参考语音用两个公开声码器生成重合成副本，以配对差在每层主特征方向上的投影定义“声码器轴”。经白化的向量沿固定轴做有符号投影，按参考分布标准化后跨层平均，即得零训练参数的判别分数。可训练版本把轴向投影的层权重与轴外残差空间中的学习方向相加；对 XLS-R 300M，编码器、白化矩阵和轴均冻结，仅分类头约 24,601 个参数需要更新。

**关键实验与核心代价：** 在七个域外语料合并的平均等错误率（EER，↓）上，训练无关的轴分数为 10.50%，低于七个已发布 19LA 系统的同列最好值 13.36%；带轻量分类头的 VOCAXIS 为 7.95 ± 0.24%，低于在同一 19LA 加参考语音数据上重训练模型的 13.99%–15.31%，留一语料库（LOO）为 8.96%。仅以 19LA 训练分类头时，依托离线估计的白化与轴仍达 8.44%，说明参考重合成副本不必全部进入判别器训练。消融中，去掉四语料白化会升至 11.59%，仅保留残差方向则升至 22.53%；不设固定轴的单方向参数化在加入参考数据后为 7.65%，略低于主设置，提示固定轴更主要贡献低标签训练与零参数评分。近分布上，表现最佳的已发布微调编码器 19LA EER 为 0.15%、21LA 为 1.02%，低于 VOCAXIS 的 0.36% 与 3.19%；在 DF progress 与 CodecFake-A 上分别为 0.64% 对 1.16%、0.08% 对 1.12%。固定 λ = 0.1 时采用 RawBoost 可使 21LA EER 由 7.22% 降至 3.61%，并把公共交换电话网（PSTN）误拒率由 20.70% 降至 14.47%，表现为域内与信道鲁棒性同时改善。效率上，冻结 XLS-R 在单张 RTX 5090 D v2 GPU 上约 11.4 条语音/秒，10,000 个预计算特征向量的评分为 31 ms；后者反映批处理评分，而非单条在线时延。

**适用边界与深读导览：** 在含 108,203 条中文社交媒体语音的 Fake Speech Wild（FSW）上，VOCAXIS 的全量 EER 为 18.18 ± 1.43%，高于同数据微调的 XLS-R + AASIST 的 17.27%，而 VOCAXIS-LR 为 16.38%；限定到时长至少 3 s 的 FSW 子集时，VOCAXIS 的 EER 为 12.77%。全量 In-the-Wild 上 VOCAXIS 为 5.12%，仍高于同数据重训练的 XLSR-SLS 的 3.83% 与 DPDA-GA-AASIST 的 4.50%，VOCAXIS-LR 为 3.30%。这些结果表明优势并非在所有近分布或未知生成器上成立：短于 3 s 语音、录制静音端点、真实网络编码、跨族声码器和未披露生成器的社交媒体语音都可能改变白化与轴同测试分布的匹配，仍需单独核验。方法成立依赖冻结编码器、参考语音与训练攻击覆盖的代表性，尚未证明对完全未见生成机制、未知录音链路或极短语音的稳健部署。后续值得重点核查白化轴在生成器族漂移、时长与静音端点变化、真实压缩信道下的稳定性，以及固定轴与残差方向在不同标注规模下的收益—代价权衡。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ZeitReisendeKairot/VocAxis_public> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

- 代码相关资源：<https://github.com/ZeitReisendeKairot/VocAxis> — 链接不可用（HTTP 404）

- 模型相关资源：<https://github.com/ZeitReisendeKairot/VocAxis> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 跨语料深伪检测为何被说话人、内容与信道变化主导

当语音伪造检测器只在有限的攻击类型上训练时，换到新的语料库、说话人、内容或信道后，等错误率（EER）常显著上升；原文引用的汇总中，仅用 ASVspoof 2019 逻辑访问（19LA）训练集的系统中位聚合 EER 为 21.0%。冻结自监督学习（SSL）编码器能够保留声学、韵律和合成伪影线索，同时也编码说话人身份、语言内容和录音条件。正常语音变化若压过声码器痕迹，简单的线性探测或类中心方向就容易把语料迁移误当成伪造。

问题可以写成：输入是 16 kHz（千赫兹）、单声道的语音波形，输出是越高越偏向伪造的标量分数；阈值处要让真实语音拒绝率等于伪造语音接受率，并可用 EER、最小检测代价函数（minDCF）或最小串联检测代价函数（min t-DCF）汇总。困难在于伪造标签稀缺、跨语料类中心方向差异大；原文引用的余弦相似度为 −0.24 至 +0.10。冻结表示还混有信道压缩和电话传输造成的位移，偏离真实均值的距离本身缺少方向信息。

核心思路先用真实语音刻画正常变化：取四语料真实语音建立白化变换，再把每条真实语音用两个声码器重合成副本。在轴估计阶段，副本与对应真实语音成对相减，控制说话人、内容与录音条件，主方向就是声码器轴；这些副本后续还作为训练样本进入轻量分类头。白化之前，高方差方向可能与声码器位移重合；白化之后，真实语料沿轴的散布被压缩，伪造位移更容易同向投影。由此正常语音变化与合成所致位移得以分开，分类器也能聚焦于合成位移。这里白化协方差和投影统计只由真实参考语音估计，不借用伪造标签；编码器在全过程中保持冻结。

### 先固定白化与声码器轴，再把冻结编码器输出分成两路

相对把声码器副本直接当数据增强或对比训练目标的路线，VOCAXIS 的增量在于：副本首先用于离线估计固定声码器轴，同时可作为轻量分类器的训练样本；冻结编码器本身不更新，在线检测的轴保持固定。检测分数由轴向投影分支和正交残差分支相加，白化变换与固定轴仅依据真实语音及其副本估计。与端到端微调相比，主模型只更新 24,601 个参数，而 XLS-R 与 AASIST 联合微调约更新 315,900,000 个参数。

#### 将 1 秒输入展开到冻结编码器

取一个具体的 1 s（秒）、16 kHz 单声道样本，它含 16,000 个采样点。方法将短于 3 s 的语音重复补齐到一个 3 s 段，这个样本会重复到 48,000 个采样点；每段先做零均值、单位方差归一化，再送入冻结 XLS-R 300M。该编码器取 24 个变换器层特征，每层维度为 1,024，统计范围为第 1 至 24 层。每层内先对帧激活求平均，再对可用段求平均，得到一个 1,024 维句级向量 \(h_l(x)\)，24 层合计 24 个这种向量。

对每层，用参考真实语料的层均值与层方差标准化，再乘以参考协方差乔列斯基因子的逆，得到白化向量 \(\tilde z_l\in\mathbb{R}^{1024}\)。轴向分支把 \(\tilde z_l\) 投影到单位声码器轴 \(q_l\)，再按参考投影均值、方差标准化成标量 \(s_l\)，24 个标量经可学习权重 \(a\) 加权得到 \(S\)。残差分支先去掉轴分量 \(r_l=\tilde z_l-(q_l^T\tilde z_l)q_l\)，把 24 个 1,024 维向量拼成 24,576 维，再与一个可学习方向 \(w=cb\) 做内积得到 \(K\)。最终分数为 \(S+K\)，采用无独立偏置项的形式。

各层采用相同权重时，把标准化投影直接平均即可得到零可训练参数的免训练分数。原文对更长的语音采用 3 s 段、1.5 s 步移，并最多均匀保留 4 段。下面的流程图把离线估计出的量标为固定，并区分蓝色冻结编码器和橙色可训练部分。

![原论文 Figure 2：The proposed VOCAXIS countermeasure.](/audio-research-portal/images/papers/2612.47688/figure-2-6b50cab7f6d53ed1.png)

*论文图 2：冻结自监督编码器的白化、声码器轴估计与轴向—正交残差打分流程（原论文 Figure 2）。*

离线阶段由真实语音与成对声码器副本估计白化变换和 \(q_l\)；在线阶段这些量保持固定。轴向分支把已知的声码器位移方向转成每层可解释的标量，残差分支保留与声码器轴正交的合成线索。两条分支的标量相加后给出一个总分，\(K\) 是同一输入的轴外线性分数。

#### 双分支标量与参数计数

参数计数可以直接核对：轴向权重 \(a\) 有 24 个；残差方向参数化含 24,576 个 \(b\) 分量与 1 个标量 \(c\)；合计 24,601 个。换成 WavLM-Large 时，开发集选择较低 12 层，对应 12,301 个可训练参数；编码器本身保持冻结。

原文还给出同一冻结前向下的后端开销：给定预计算特征，训练约 2.5 分钟，打分 10,000 个特征向量需 31 ms（毫秒）；冻结 XLS-R 在单张 RTX 5090 D v2 GPU（图形处理器）上的特征提取速率为 11.4 条/秒。这些数值把编码器前向成本与轻量后端训练、打分成本分开，说明参数量小并不等于端到端推理成本只由后端决定。

### 成对差分估计方向，正交残差补足轴外线索

#### 白化与成对差分轴

白化会连同各维相关结构一起校正。对第 \(l\) 层，先计算 \(z_l(x)=(h_l(x)-\mu_l)/(\sigma_l+10^{-8})\)，再用 Ledoit–Wolf 收缩估计 \(1,024\times1,024\) 协方差，写成 \(\hat\Sigma_l=L_lL_l^T\)，最后算 \(\tilde z_l(x)=L_l^{-1}z_l(x)\)。各方向的尺度与相关性由此统一，离轴方差在量纲上占优的情况得到控制；样本标准差用 \(N-1\) 自由度，轴向标准化的稳定项为 \(10^{-12}\)。

轴估计只使用成对副本。设第 \(i\) 条参考语音及其第 \(v\) 个声码器副本的白化差为 \(v_{i,v,l}=\tilde z_l(\hat x_{i,v})-\tilde z_l(x_i)\)，对所有成对差构造未中心化二阶矩并取最大特征值对应的单位特征向量作为 \(q_l\)，再翻转到副本投影为正。这个过程只依赖真实语音及其副本；成对相减让说话人、文本与录音条件近似抵消，剩下系统性的声码器位移。

#### 两类评分头及其约束

轴向投影的标准化使用真实参考语音在 \(q_l\) 上的投影均值和标准差，并除以稳定项，因此不同层的尺度可以相加。VOCAXIS 的损失是加权二元交叉熵加正则项，正则项只惩罚 \(cb\) 的平方范数；它作用于投影前，而进入残差分数的是去掉轴分量后的 \(c(Pb)\)。主配置正则系数为 0；此时它对白化特征是线性分类器的一种重参数化，固定轴把残差限定在轴的正交补，形成与普通线性头不同的参数几何。

免训练分数对 24 层 \(s_l\) 等权平均，不进行层选择或系数调整；VOCAXIS 则让每层贡献可由 \(a\) 调整，并由残差补足轴外信息。两种分支分别承担固定方向解释与轴外补偿，后文会用受控消融量化各自得失。标准化投影的参考均值与标准差在固定轴后离线计算，测试时不再更新；正则项强度变化只改变后端权重，不改变白化变换或声码器轴。

### 哪些参数更新，哪些统计量在离线阶段固定

#### 数据角色与训练权重

原文把语料分成训练、参考统计、轴估计与训练、开发选择几类；与本段直接相关的已展示行如下，原文完整表 I 还列有其余评测集与说明，本精简表列出其中五行。

| Dataset | Utterances (Bona fide / Spoofed) Role |
| --- | --- |
| ASVspoof 2019 LA train | 25,380 (2.6k / 22.8k) Training (existing spoofing dataset) |
| 4-corpus reference (R) | 11,809 (11.8k / —) Whitening (all 11,809) |
| Usable ref. + copies | 35,313 (11.8k / 23.5k) Axis estimation and training |
| 19LA / ASV5 / ADD22 dev | 14.4k / 10.0k / 14.0k Development set Ddev |

这里的“可用参考加副本” 由四语料参考语音与声码器副本合并而成：11,809 条参考先用于全部白化统计；其中剔除 38 条未通过波形对齐检查后留下 11,771 条真实语音，再用于轴估计和分类器训练。每条保留语音用 HiFi-GAN 与 SpeechT5 HiFi-GAN 生成两份副本，合计 23,542 条副本；加上 11,771 条真实语音为 35,313 条。剔除条件是任一声码器的零延迟包络相关系数小于 0.8，原文指出多数源于原音频的直流偏移或 80 Hz（赫兹）以下强能量。

分类器训练集由 19LA 训练集 25,380 条、11,771 条参考真实语音、23,542 条副本组成 60,693 条；每条原始版本与两份独立 RawBoost（配置 5）增强版本共形成 182,079 个特征向量。训练权重按 19LA、参考真实语音、副本分别为 50%、25%、25%。参考统计全部取自未增强语音，开发与评测阶段也保持未增强输入。

#### 冻结边界与开发集选择

冻结范围包括 XLS-R 编码器、每层标准化与白化变换、声码器轴 \(q_l\)；可训练参数只有 \(a,b,c\)，主模型共 24,601 个。优化器为 Adam，学习率 \(10^{-2}\)，批大小 256，最多 60 轮；\(a\) 初始化为 0，\(b\) 与 \(c\) 取高斯初值。正则系数从 0、0.01、0.1、1、10 中按开发集选择，主配置选 0、全部 24 层，并跑 3 个随机种子。

开发集由 19LA、ASVspoof 5 与 ADD 2022 的开发数据组成，用来选正则、层集与停止轮次；选择依据仅来自开发集，测试语料不参与白化、轴估计或停止轮次选择。固定正则系数为 0.1 时，域外七集平均 EER 略低，这一结果作为对照呈现，主配置仍采用开发集选出的 0。对照 VOCAXIS-LR 是以 L-BFGS 一次拟合的正则逻辑回归，有 24,577 个参数，作为同样的白化特征上的普通线性头。

### 同口径比较：域外七集收益与匹配语料的代价

#### 评测口径与公平性

结果首先看留出语料上的分数方向：检测分数越高表示伪造证据越强，等错误率（EER）则越低越好；EER 是真实语音拒绝率与伪造语音接受率相等处的错误率。域外七集（OOD-7）把 MLAAD、ADD23 R1、ADD22 T1、ADD23 R2、CodecFake-A、WaveFake 与至少 3 s 的 In-the-Wild（ITW）七个 EER 做不加权平均，因此小测试集与大测试集等权；这是宏平均，与把所有试次混在一起按样本合并计算的 EER 属于不同口径。主表默认过滤短于 3 s 的语音，ASVspoof 2021 LA（21LA）一行在进度、评测与隐藏三个子集的 3 s 及以上试次合并后计算，与官方单子集结果口径不同；并列分数按原文同分口径计入。

公平性上，冻结模型与微调基线的训练数据须明确区分：三个微调检测器在同一条 19LA 加参考数据的组合上重训，按各自配方并用开发集选检查点；七个对比的 19LA 训练系统采用原研究报告的模型检查点与各自原输入长度复现。多随机种子系统报三次均值与样本标准差，配对 95% 区间由按类别分层的 2,000 次重采样得到。留一语料库评估也有对应排除规则：MLAAD 排除 M-AILABS，三个 ADD 测试集排除 ADD 2022，ITW 排除 VoxCeleb2，且排除同时作用于白化、轴估计和分类器训练。

还应留意输入长度差异：七个对比系统取开头 64,600 或 66,800 个采样点，而 VOCAXIS 最多平均四个 3 s 段；单取开头 4 s 时，VOCAXIS 的 OOD-7 为 8.25 ± 0.47%，因此观察更长窗口只是可能的来源之一。数据集尚未确认公开可用；本次资源检查确认代码仓库 VocAxis_public 可访问、README 含安装与推理文档并标注 MIT 许可证，但未确认权重可下载或系统可直接运行；下文按论文记录比较实验口径与结果。

下表按同一口径摘录冻结主模型、同数据微调、免训练与最佳对比系统的代表结果，数值均直接来自原文正文陈述。

| 方法或设置 | 评测口径 | 报告等错误率 |
| --- | --- | --- |
| 免训练轴分数 | 域外七集平均 | 10.50% |
| 免训练轴分数 | 留一语料库平均 | 12.35% |
| VOCAXIS，XLS-R 冻结 | 域外七集平均 | 7.95 ± 0.24% |
| VOCAXIS，XLS-R 冻结 | 留一语料库平均 | 8.96% |
| 微调 XLS-R + AASIST，仅 19LA | 域外七集平均 | 16.52% |
| 微调 XLS-R + AASIST，19LA 加参考数据 | 域外七集平均 | 15.31% |
| 同一数据微调 XLSR-SLS | 域外七集平均 | 13.99% |
| 同一数据微调 DPDA-GA-AASIST | 域外七集平均 | 15.13% |
| 七个已发布 19LA 系统中的最佳者 | 域外七集平均 | 13.36% |

读数时最直接的两个对照是：冻结的 VOCAXIS 把域外七集平均 EER 压到 7.95%，仅用 19LA 训练的微调 XLS-R + AASIST 为 16.52%；让三个微调系统使用相同参考数据后，它们位于 13.99% 至 15.31%。免训练轴分数 10.50% 低于最佳已发布系统的 13.36%，留一语料库为 8.96%；各单项表现仍有差异。

#### 主结果和参数效率

参数效率的对照把免训练分数、轻量冻结头、同数据微调与七个对比系统放在同一纵轴下；横轴对正参数量取对数，零点另用标记表示。

![原论文 Figure 3：Mean OOD-7 EER versus the number of trainable parameters for VOCAXIS variants (blue), systems…](/audio-research-portal/images/papers/2612.47688/figure-3-a052f4c892a675dc.png)

*论文图 3：可训练参数量与域外七集平均等错误率的对照关系（原论文 Figure 3）。*

图中零参数的免训练点为 10.50%，24,601 个参数的 VOCAXIS 主配置为 7.95%，仅用 19LA 训练的冻结版本为 8.44%，位于主点附近；约 300,000,000 参数的橙色同数据微调点集中在 13.99% 至 15.31%，紫色对比系统还包括最佳已发布值 13.36%，以及位于 35.9% 至 36.1% 的 AASIST 与 AASIST-L 两点。横轴是参数量，点低说明在给定训练条件下用更少可训练参数获得更低平均误差；部署时延需另行评估。

#### 单项差异、外部语料与分数融合

匹配协议下，已发布微调编码器在若干近分布列表仍更低：其 19LA EER 为 0.15%、21LA 为 1.02%、21DF progress 为 0.64%、CodecFake-A 为 0.08%，分别低于 VOCAXIS 的 0.36%、3.19%、1.16% 与 1.12%；此外，ITW 短于 3 s 上 DPDA-GA-AASIST 为 7.41%，VOCAXIS 为 9.47%。VOCAXIS 在 21LA 隐藏子集去除无语音帧后，于全部已评测系统中达到最低 EER，为 9.60%，各同数据重训系统为 9.93% 至 12.76%。因此排序会随评测协议与试次构成变化。

换到 WavLM-Large 后，开发集保留较低 12 层，OOD-7 为 10.62 ± 0.28%，高于 XLS-R 的 7.95%，同时优于该编码器免训练分数 15.05% 与最后一层探测 27.83%；几何流程可以迁移，编码器选择也有影响。外部中文社交媒体 Fake Speech Wild（FSW）全量为 18.18 ± 1.43%，至少 3 s 为 12.77%，优于七个对比系统的全量表现；全量 FSW 上重训的 XLS-R + AASIST 为 17.27%，略好于 VOCAXIS，而 VOCAXIS-LR 为 16.38%。

两个冻结头做分数融合时，先各自用真实参考语音的均值和标准差标准化，取 \(w=0.5\) 的加权和，权重在开发集选。它属于两条打分路径的分数层融合；融合把全量 ITW 从 5.12% 降到 3.96%、全量 FSW 从 18.18% 降到 16.75%，对已经等权的 OOD-7 几乎保持不变，为 7.95% 对 7.94%。这条融合路径没有再次训练编码器或重估声码器轴，只组合两条现成标量分数；开发集权重选择也不使用外部 FSW 或全量 ITW 结果。

### 消融揭示参考语料、轴方向与电话信道的作用

#### 组件与数据消融

消融都围绕开发集选出的设置。四语料参考语音白化的作用明显：去掉白化使 OOD-7 从 7.95% 升到 11.59%，只用 19LA 真实语音估计白化也升到 11.60%；19LA 单独训练的逻辑回归加四语料白化则从 16.52% 降到 14.10%，这一收益同样出现在普通逻辑回归上。

评分头的约束也带来差异：只用 24 个轴向权重为 9.93%，只用正交残差则升到 22.53%；在包含声码器副本的完整训练下，去掉固定轴的普通线性头为 8.92%，无投影的单方向乘积为 7.65%，轴向项加未投影乘积项为 7.59%，都与主模型的 7.95% 接近或略低。原文保留固定轴，是因为它同时支撑零参数分数，并在只训练 19LA 时保持稳定：此时固定轴为 8.44%，随机轴升到 12.94%，普通线性头升到 14.88%。主模型的定位因此是轴可解释、轴可复用与误差之间的综合取舍。

数据角色各有分工。匹配类别权重时，仅 19LA 为 8.76%；在匹配权重下删去声码器副本升到 9.73%，删去参考真实语音升到 8.87%；三者齐全的主配置为 7.95%。19LA 单独训练且系数为 0 时升到 14.39%，选 0.1 正则后回到 8.44%。去掉 RawBoost 使 OOD-7 升到 8.68%，对 21LA 电话条件的影响更大；把 24 层缩成较低 12 层为 8.25%。

轴估计本身较稳定：均值位移和随机重配对所得轴与原轴的平均绝对余弦至少 0.99，轴单独使用时 EER 为 9.93% 至 10.05%；随机单位方向轴则达到 35.73%。成对精确匹配提供了便利，方向来源仍须合理；当声码器副本进入分类器训练时，残差方向可部分补偿随机轴，因此只训练 19LA 时固定轴最关键。

#### 层内能量与单层差异

轴能解释成对偏移的一部分能量，同时各层在不同语料上的可分性存在差异；下面两幅曲线分别给出每层主特征向量的能量占比和单层投影 EER。

![原论文 Figure 4：Panel (a) shows the energy fraction captured by the leading eigenvector of the paired differences…](/audio-research-portal/images/papers/2612.47688/figure-4-af3c8eff89029018.png)

*论文图 4：各变换器层成对声码器偏移能量占比与单层投影等错误率（原论文 Figure 4）。*

子图（a）中，组合曲线在约第 6 层达到接近 13.1% 的首峰，随后在第 19 层附近形成次峰；各层主方向占成对偏移能量的 4.4% 至 13.1%，远高于约 0.10% 的各向同性基线。子图（b）中，开发集与多数测试曲线在中间层较低，MLAAD 曲线长期高于 20%，ITW 与 ADD23 R1 的第 1 层都高于 40%；第 19 层虽被开发集选为最佳层，红色虚线 MLAAD 的 EER 仍约为 26%，橙色 ADD23 R1 约为 10%，其余曲线约为 2% 至 3%。层权重与跨语料平均因此用于平衡单层波动，使各语料表现更稳。

能量集中程度与可分性需要一起看：白化前的主方向在第 5、12、19、24 层能解释 21% 至 33% 的能量，跨层平均后的 OOD-7 却为 19.99%，白化后降到 10.50%；某些白化前深层还出现方向反转。最大能量占比本身不能保证类间分离，关键是受控的几何方向与尺度。

#### 信道偏移与波形增强

电话与有损压缩会沿着同一固定轴推动真实语音；下面三幅图分别看真实语音的层均投影，以及 24 层、正则系数 0.1 时加与不加 RawBoost 的分数分布。阈值已从每次运行的总体 EER 阈值对齐到 0，右侧阴影代表被判为伪造。

![原论文 Figure 6：Distributions for bona fide ASVspoof 2021 LA trials by codec.](/audio-research-portal/images/papers/2612.47688/figure-6-ce5b223b412faba7.png)

*论文图 6：ASVspoof 2021 LA 真实语音按编解码器区分的轴向投影与打分分布（原论文 Figure 6）。*

子图（a）显示，相比未编码真实语音接近零的均值，Opus、PSTN 与 GSM 使投影依次右移，原文给出的均值从 −0.08 升到 +0.96、+1.19 与 +1.86 个参考标准差；对 2,953 条干净参考语音直接模拟 GSM 也复现 0.00 到 +1.71 的移动。子图（b）无 RawBoost 时，Opus、PSTN 与 GSM 真实语音的拒绝率为 10.6%、20.7% 和 18.1%；子图（c）加 RawBoost 后分别降到 1.4%、14.5% 和 8.7%，总体 21LA EER 从 7.22% 降到 3.61%。图中保留一位小数，正文引用值保留 2 位小数。在 21LA 全部条件下，7.22% 与 3.61% 是正则系数 0.1 的受控对照，主配置正则系数 0 的 EER 为 3.19%，两者取参条件不同。PSTN 的残留最多，波形增强能够减轻窄带信道偏移，残留部分仍需关注。

跨家族探针用 FastDiff 的 6 步逆向采样生成副本，再把 22.05 kHz 输出重采样到 16 kHz；该逆向采样只用于离线生成声码器副本。FastDiff 相对 HiFi-GAN 轴平均移动 +6.3 个参考标准差，而 HiFi-GAN 为 +8.3、单独重采样为 +0.4；用 FastDiff 副本训练而仍保留原 HiFi-GAN 轴时，OOD-7 为 8.81%，重新估轴则为 13.44%，说明轴估计与训练副本分布会相互作用。

### 适用边界、参考语料依赖与公开复现条件

结论的边界首先在参考语料。留一法会把对应语料从白化、轴估计和分类器训练中一并去掉：去掉 M-AILABS 后 MLAAD 从 13.81% 升到 17.69%，去掉 VoxCeleb2 后 ITW 至少 3 s 从 1.50% 升到 2.81%，OOD-7 留一平均为 8.96%。此外，6,685 条伪造 MLAAD 的提示音来自 M-AILABS 参考说话人，排除相应参考后 MLAAD 仍为 17.69%；VoxCeleb2 与 ITW 的 2 位共享公开人物只改变最多 0.013 个百分点。参考集和测试集需要按同一语料来源做留出审计。

窄带电话和低码率压缩仍是主要未解条件。RawBoost 能把 GSM 真实语音拒绝率从 18.08% 降到 8.66%，PSTN 从 20.70% 降到 14.47%，主配置在总体阈值下 GSM 真实语音拒绝率仍为 13.56%。短于 3 s 时 VOCAXIS 的 OOD-7 升到 14.18%，而 VOCAXIS-LR 为 12.50%，虽仍优于同数据微调系统的 18.12% 至 19.65%，也显示短语音与重复补齐条件下的退化；全量 FSW 上 VOCAXIS 略逊于普通微调头。

部署层面，原文只给分段分数和部分计时，尚缺因果流式方案、实时因子（RTF）、首次输出时延（TTFA）或统一阈值下的跨域校准证据；16 kHz 单声道、3 s 段与最多 4 段意味着输入长度和延迟条件受限制。评测覆盖 XLS-R 300M 与 WavLM-Large 两种编码器，其 OOD-7 宏平均与 AASIST4 在 15 个基准上的汇总 EER 4.05% 属于不同口径。跨家族测试用的是 6 步扩散 FastDiff，后续仍需更多声码器家族验证。

复现条件需分开看：论文描述了声码器、统计量、训练与推理配方，并说明训练代码计划在录用后发布；本次资源检查发现代码仓库 VocAxis_public 可访问、README 含安装与推理文档且许可证为 MIT（未见微调文档），另两条正式代码/模型仓库链接返回404；数据集尚未确认公开可用，权重是否可下载以及系统是否可直接运行仍未确认。上述实验配方不随公开状态改变，取用时应以实际可获取情况为准。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 单声道；按 3 s 分段、步移 1.5 s，短于 3 s 重复补齐，长语音最多保留 4 个均匀分段；每段零均值、单位方差。两个离线声码器输出均为 16 kHz；80 个频带的对数梅尔谱窗长 1,024 个采样点、帧移 256 个采样点。原文未披露码率、流式前瞻、RTF 或 TTFA。
- **训练与评测数据**：分类器训练由 ASVspoof 2019 LA 训练集 25,380 条、四语料参考真实语音 11,771 条和两声码器副本 23,542 条组成 60,693 条；每条另作两份 RawBoost 增强，共 182,079 个特征向量，三部分权重 50%、25%、25%。白化用 11,809 条参考真实语音，开发集取 19LA、ASVspoof 5 与 ADD 2022 的开发子集；默认评测语音至少 3 s。
- **算力与训练耗时**：特征提取在单块 RTX 5090 D v2 GPU（图形处理器）上为 11.4 条/秒；预计算特征后，在 Intel Core i9-12900KF CPU（中央处理器）的 8 线程上训练约 2.5 分钟，评分 10,000 个特征向量约 31 ms（毫秒）。联合微调的 XLS-R + AASIST 约 11 分钟/轮，其硬件原文未详列。
- **核心超参数与配置**：XLS-R 300M 取 24 层、每层 1,024 维，主模型有 24,601 个可训练参数；Adam 学习率 0.01、批大小 256、最多 60 轮，层权重初值为零，残差方向与尺度取高斯初值；正则系数从 0、0.01、0.1、1、10 中按开发集选，主配置为 0，并训练三个随机种子。WavLM-Large 取较低 12 层、12,301 个参数。
- **推理速度与部署开销**：主分类头有 24,601 个可训练参数，免训练分数为 0 个；预计算特征后评分 10,000 个向量约 31 ms（毫秒），冻结编码器特征提取为 11.4 条/秒。推理按最多 4 个 3 s 段平均，原文只描述离线分段汇总，未给 RTF、吞吐或显存开销。
- **开源产物与协议状态**：本次资源检查确认代码仓库 VocAxis_public 可访问、README 含安装与推理文档且许可证为 MIT（未见微调文档）；数据集尚未确认公开可用，权重是否可下载及系统是否可直接运行仍未确认。论文说明训练代码计划在录用后发布，另两条正式仓库/模型链接当前返回404。
- **附录与补充材料要点**：所给材料含补充 S-I 至 S-XVII，给出 RawBoost 配置、静音与时长分层、官方试次列表、参数化对照、开发集组成、语料重叠审计、随机配对轴、WavLM-Large 无 RawBoost 结果以及 FastDiff 六步逆向采样探针；还报告参考语料逐项留出和短语音退化。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.47688v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VOCAXIS 的 OOD-7 为 7.95±0.24%，优于公开最好值 13.36% 与同数据微调 13.99%–15.31%，且关键配对 95% 置信区间排除零。

- 核心优势：白化、声码器轴、训练数据与增强均有同特征同协议直接消融，例如去白化升至 11.59%、仅正交残差升至 22.53%。

- 核心优势：冻结 SSL 编码器并只训练 24,601 个参数，同时提供零参数轴分数；表明其在 LOO 和 WavLM-Large 上仍保持可核对收益。

- 主要短板：固定轴并非普遍增益：带参考语料和副本训练时，不设固定轴单方向参数化为 7.65%、均值配对轴为 7.69%，均略优于主设置 7.95%。

- 主要短板：方法并非全指标最优：19LA 为 0.36% 对公开 0.15%，21LA 为 3.19% 对 1.02%，CodecFake-A 为 1.12% 对 0.08%，全量 FSW 与 ITW 也落后部分基线。

- 主要短板：93.75% 的 M-AILABS 参考语音首尾 100 ms 为零值，且 6,685 条 MLAAD 伪造语音与参考提示词重叠；分层和排除分析只能缓解，不能完全确证收益均来自声码器痕迹。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
