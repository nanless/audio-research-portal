---
title: "Efficient Layer Selection and Downstream Architecture Comparison for Frozen SSL-Based Cross-Corpus Speech Emotion Recognition"
date: 2026-12-16
draft: false
tags: [语音情感识别, 自监督学习, 表示探测, 鲁棒性]
categories: [论文速递]
description: "跨语料情感识别在冻结 WavLM 上以第 6 层单层取得接近全层聚合的平均召回率，并以截断上半编码器降低约三成端到端延迟，但编码器与下游的平均优势均具场景异质性且等价性多未确立。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.22057"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结自监督表征的跨语料情感识别与中间层截断"
paper_digest_original_title: "Efficient Layer Selection and Downstream Architecture Comparison for Frozen SSL-Based Cross-Corpus Speech Emotion Recognition"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.22057v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.22057v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.22057v1.pdf"
paper_digest_version_manifest_sha256: "72b5380f0d35875df09e2c819e20e306a85ec67835f2b940cbf8ad83ca9b8d11"
paper_digest_primary_task: "语音情感识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"}]
paper_digest_primary_method: "自监督学习"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "跨语料情感识别在冻结 WavLM 上以第 6 层单层取得接近全层聚合的平均召回率，并以截断上半编码器降低约三成端到端延迟，但编码器与下游的平均优势均具场景异质性且等价性多未确立。"
paper_digest_reader_sections: [{"heading":"跨语料情感识别的迁移瓶颈与冻结表征路线","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"数据构成、跨语料划分与三阶段选择流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"下游容量递增的三个架构与可学习加权聚合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"中间层表示的逐层评估与截断部署的代价构成","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"编码器、下游与层级的跨语料召回率对比与计算代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"线性探测、类别混淆与先验校正的诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、未验证条件与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Rımaz Alasaaf"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Canan Zehranur Gökmen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Esra Aykut"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Mahmud Esad Arar"}]
paper_digest_abstract_sha256: "5fadd92336f84233e5b87aecbe69199ef52bc877e9737a9633cd06c867b38737"
paper_digest_sidecars: {"citation.bib":{"sha256":"99230f18760d7010984218b424d5ec1937ad200727dc6b4c57fd75b164fa7cf2","url":"/audio-research-portal/client/papers/2026-12-16/2612-22057/citation.bib"},"citation.json":{"sha256":"fd0f1ffe9c0a4b2aef8fad3b03062194eeb4ab60b48d56a6d296d80baa59cbbe","url":"/audio-research-portal/client/papers/2026-12-16/2612-22057/citation.json"},"citation.ris":{"sha256":"c4627b16184ee4c65af67c4dc87dcc8092f48a6ccea0db34a3c93ddeb9b78781","url":"/audio-research-portal/client/papers/2026-12-16/2612-22057/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"959956aa75acf116b5f00bc61e458c195d83f4fa711381fd08c0d5b9a6eec830","url":"/audio-research-portal/client/papers/2026-12-16/2612-22057/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c2c65147cd51dc911bb2cb61cafb4f36a8562b057fa3d76cd6c34c80a9275d1f"
paper_digest_api_reader_plan_sha256: "f573e4187eac0beb256a1f09cb0868e0eabccffce834ae9cce0cbcf0ccf038b0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cd9a5b26342c4b40d51b9f8f0750ed053310409144118bb2db4526ca3fc12ac9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c9f2bb7bed5907dd310bcdbdb246d10d48de1d675c89c45857971f72521c0e8b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c440679e89318b4921a3082ef9366afe64a9f9c8408f2e2a6fe696421feb57be"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3dc450b8eade7a16c0b6be077ef02e1016ced372c2647bf5838878ded9f7e9ef"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 冻结自监督表征的跨语料情感识别与中间层截断

> 英文题目：*[Efficient Layer Selection and Downstream Architecture Comparison for Frozen SSL-Based Cross-Corpus Speech Emotion Recognition](https://arxiv.org/abs/2612.22057v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 6.2/10 | 技术严谨 7.4/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 6.0/10 | 开源 6.0/10 | 可复现 7.6/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Rımaz Alasaaf：机构信息未能从 arXiv PDF 文本可靠映射
- Canan Zehranur Gökmen：机构信息未能从 arXiv PDF 文本可靠映射
- Esra Aykut：机构信息未能从 arXiv PDF 文本可靠映射
- Mahmud Esad Arar：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 跨语料语音情感识别要求把 16 kHz 采样、统一为 4 s 的语音波形映射到 6 种共享情感，训练语料与测试语料在说话人、录音条件与表达风格上均不一致。冻结自监督编码器避免了微调成本，但其跨语料迁移能力、需要多少层编码器以及下游建模应做到多强仍不清楚。已有工作多在单语料或单轴上比较编码器、下游结构与层选择，层选择与推理代价的联合权衡缺乏同一协议下的证据。

**核心思路与方法架构：** 与最接近的单轴比较基线相比，增量是把编码器选择、下游容量选择与层选择放在同一三阶段冻结流程中串行评估，且所有选择只用源语料验证集未加权平均召回率 (unweighted average recall, UAR, 越高越好 ↑)。沿一条 4 s 录音看，64,000 个采样点经卷积特征编码器与 12 个 Transformer 块得到 13 个 199 × 768 表示，经 13 层可学习加权和或单一第 6 层进入下游 H2，再由每方向 256 单元双向长短期记忆网络、4 头多头自注意力、注意力统计池化与 256 单元多层感知机输出 6 类。编码器全程冻结为评估模式，仅下游可训练；最终把编码器物理截断在第 6 个 Transformer 块之后，上层 6 块在推理时不再执行。

**关键实验与核心代价：** 在 5 个随机种子、H2 与 WavLM 条件下，第 6 层的场景平均 UAR 为 57.5%，加权和为 58.0%，原文报告差距为 -0.5 点且配对 t 检验均不显著，而 ±2 点等价性除 CC4 外均未成立。同一划分可比的细分是 CC2 中第 6 层为 60.3%，加权和为 59.1%，前者高于后者；CC3 中第 6 层为 59.3%，加权和为 62.0%，前者低于后者。截断使 200 条 CC2 测试语音的预测与全量配置完全一致，GPU 中位延迟从 24.0 ms 变为 16.0 ms，CPU 从 175.8 ms 变为 122.4 ms，编码器参数量从 94.4 M 变为 51.9 M，峰值显存从 440 MB 变为 286 MB。最终配置相对经典 eGeMAPS 基线高出 28.9 个 UAR 点。

**适用边界与深读导览：** 结论成立前提是英语表演语音、Base 规模冻结 WavLM、源验证选择、批量为 1 的 4 s 离线推理以及 A100 与 6 线程云 CPU 实测，不覆盖自发与多语语音、微调、移动端与流式部署。建议对照验证排序与测试排序的 Spearman 相关、±2 点等价检验与说话人块自助区间的宽度来理解平均差异小但等价未确立的格局，并注意语料身份在所有层均可线性解码的现象。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ser-project/frozen-ssl-cross-corpus-ser> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

- 论文所列链接：<https://doi.org/10.5683/SP2/E8H2MF> → <https://borealisdata.ca/dataset.xhtml?persistentId=doi:10.5683/SP2/E8H2MF> — 链接可访问（HTTP 200）

- 论文所列链接：<https://cvssp.org/savee> → <https://cvssp.org/savee/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 跨语料情感识别的迁移瓶颈与冻结表征路线

#### 跨语料任务与评价口径

语音情感识别要从声学与韵律线索推断说话人的情感状态，跨语料评测要求在一个语料上训练、在另一个从未见过的语料上测试。本文固定 6 类共有情感，分别为生气、厌恶、恐惧、高兴、中性与悲伤，覆盖 4 个英语表演型语料。不同语料在说话人构成、录音增益、话筒距离与表达风格上存在差异，绝对响度等线索难以跨语料复用，模型容易把语料特性误读为情感线索。

近年自监督编码器从大量无标注语音学习通用表征，本文对比 wav2vec 2.0、HuBERT 与 WavLM 3 种 Base 规模编码器。三者均含卷积特征编码器加 12 个 Transformer 块、768 维隐状态，并在 960 h 的 LibriSpeech 上预训练，主要差别在预训练目标。微调一般精度更高，但会改写预训练内部表征。冻结编码器只训练下游网络，计算开销更小，也能在受控条件下比较表征本身的判别力。

#### 编码器比较与分阶段验证

冻结路线仍有三个关键选择。第一是选用哪一种编码器，不同语料与下游搭配下优劣可能翻转。第二是下游容量，从注意力统计池化加多层感知机，到增加双向长短期记忆网络，再到叠加多头自注意力，时序建模能力逐级增强。第三是使用哪一层表征，中间层常比最顶层更具情感判别力。已有工作多单独考察其中一轴，缺少同一协议下三者的联合比较与计算代价核算。

评测以无加权平均召回率为主要指标，它先求每一类的召回率，再对 6 类取算术平均，属于宏平均口径，能够抵抗类别不均衡。其中类别数 \(C = 6\)，\(TP_i\) 为第 \(i\) 类被正确预测的条数，\(n_i\) 为该类总条数，输出直接决定早停与模型选择。准确率则按样本合并计数，大类权重更高，宏观 F1 为每类 F1 的无加权平均。三个阶段的所有选择只看源语料验证集，目标语料仅用于最终测试。说话人划分严格互斥，源语料按约 80% 与 20% 划分训练与验证说话人，目标语料说话人全部放入测试集。

三个跨语料场景均保留 CREMA-D 作为源语料，目标依次为 RAVDESS、TESS 与 SAVEE，其余两语料与 CREMA-D 共同构成训练与验证来源。全部录音统一重采样至 16 kHz 并转为单声道，先去除直流偏置，再修剪首尾低能量静音并峰值归一化至 0.95，统一为 4 秒输入，不足右侧补零，过长居中截断。编码器输出 13 个层级，记为 L0 至 L12，下游按容量逐级比较，层选择比较单层与全部层级可学习加权聚合，全部选择依据源语料验证集均值。

### 数据构成、跨语料划分与三阶段选择流程

#### 数据构成与跨语料划分

4 个语料均为英语表演型语音，仅保留音频。统一记录表把每条音频与语料、说话人与情感标签关联，文件命名解析处理了 CREMA-D 与 RAVDESS 的文件名编码、SAVEE 的说话人与情感缩写、TESS 的文件夹与文件名标签，并在说话人编号前加语料前缀防止碰撞。下表概括了过滤非共有情感前后的条数变化，所有实验只保留 6 类共有情感。

| Corpus | Speakers | Initial | Removed class(es) | Retained |
| --- | --- | --- | --- | --- |
| CREMA-D | 91 | 7,442 | – | 7,442 |
| RAVDESS | 24 | 1,440 | calm, surprise | 1,056 |
| TESS | 2 | 2,800 | pleasant surprise | 2,400 |
| SAVEE | 4 | 480 | surprise | 420 |
| Total | 121 | 12,162 | 844 recordings | 11,318 |

过滤后共保留 11,318 条，来自 121 位说话人，其中 CREMA-D 贡献 7,442 条与 91 位说话人，规模远大于其余三者。RAVDESS 去掉平静与惊讶后保留 1,056 条，TESS 去掉愉快惊讶后保留 2,400 条，SAVEE 去掉惊讶后保留 420 条。CREMA-D 采用演员意图标签，保证与另 3 个语料的意图标签定义一致。类别比例在 CREMA-D 为 1.17，RAVDESS 与 SAVEE 存在 2 倍不均衡，TESS 完全均衡，因此主指标选用对不均衡稳健的无加权平均召回率。

评估采用留一语料协议，每次留出一个语料整体作为未见目标集，其余 3 个语料用于训练与验证。CREMA-D 因说话人池最大，在 3 个场景中始终作为源语料。若留出 CREMA-D 作为目标，剩余仅 30 位训练说话人，故该场景未纳入。下表列出 3 个场景的源与目标划分、样本量与说话人数，所有划分一次性固定，不随随机种子改变。

| Scenario | Source corpora | Target | Train | Val | Test | Speakers (Tr/V/Te) |
| --- | --- | --- | --- | --- | --- | --- |
| CC2 | CR, TS, SV | RAVDESS | 8,687 | 1,575 | 1,056 | 78 / 19 / 24 |
| CC3 | CR, RV, SV | TESS | 7,167 | 1,751 | 2,400 | 96 / 23 / 2 |
| CC4 | CR, RV, TS | SAVEE | 9,252 | 1,646 | 420 | 95 / 22 / 4 |

CC2 以 RAVDESS 为目标，含 1,056 条测试与 24 位测试说话人。CC3 以 TESS 为目标，测试集达 2,400 条，但仅含 2 位女性说话人。CC4 以 SAVEE 为目标，测试集仅 420 条与 4 位男性说话人。源语料内部按说话人划分训练与验证，例如 CREMA-D 为 73 位训练与 18 位验证，RAVDESS 为 20 位与 4 位，SAVEE 为 3 位与 1 位，TESS 作为源时 2 名说话人全部放入训练。这种说话人分离标注明确了谁在何时说话，训练与验证说话人互斥，目标说话人从不参与训练与选择。

#### 预处理与三阶段选择流程

三阶段框架按固定顺序收缩选择空间，每一步的选择依据均为 3 个场景平均的源语料验证集无加权平均召回率，目标语料不参与任何选择。第一阶段在冻结编码器与最简下游下比较 3 种编码器，第二阶段在选定编码器上比较 3 种下游容量，第三阶段逐层评估 13 个表征层级。下图展示了各阶段候选与每阶段被选中的加深分支，以及最终截断方案的构成。

![原论文 Figure 1：Three-stage experimental pipeline.](/audio-research-portal/images/papers/2612.22057/figure-1-5e1436db882f4ae5.png)

*论文图 1：三阶段冻结情感识别流程，从编码器比较经下游比较到单层选择与截断部署（原论文 Figure 1）。*

最终方案为 WavLM 在第 6 个 Transformer 块后截断，取该层输出直接送入最强下游网络，不再执行上层 6 个块。输入统一为 16 kHz、4 s、64,000 个采样点，不足右补零、超长居中裁剪，修剪首尾低能量区时设置 top db = 30，峰值归一到 0.95，峰值低于 \(10^{-8}\) 的录音保持不缩放。4 s 输入经编码器得到 \(Z \in R^{13 \times 199 \times 768}\)，其中 13 为 \(L_0\) 至 \(L_{12}\)，199 为帧数，768 为通道维。1 s 输入按比例约为 49 至 50 帧，帧率与维度保持一致。

### 下游容量递增的三个架构与可学习加权聚合

3 个下游架构共享第一步的可学习加权聚合，13 个层级的权重经柔性最大值归一化后学习得到，训练中自动分配各层贡献。注意力统计池化为每一帧学习一个注意力权重，加权求均值与标准差并拼接，兼顾显著帧与整体离散度。分类器均为单隐层多层感知机，隐层 256 单元、线性整流激活与丢弃率 0.3。下图并列展示了从最简到最强的 3 条支路，便于对照新增模块带来的变化。

![原论文 Figure 2：Downstream architectures H0, H1, and H2.](/audio-research-portal/images/papers/2612.22057/figure-2-890524f428e5b3ee.png)

*论文图 2：三档下游架构对照，加权聚合后接池化、记忆网络与自注意力组合（原论文 Figure 2）。*

最简分支 H0 直接池化加分类，作为编码器比较的对照，避免下游容量干扰判断。H1 在池化前插入单层双向长短期记忆网络，每方向 256 单元、丢弃率 0.3，使每一帧融入前后文。H2 在双向长短期记忆网络后叠加 4 头多头自注意力，内部丢弃率 0.15，之后经丢弃率 0.3、残差连接与层归一化，再进入相同的池化与分类器。三者逐级只增一个模块，容量差异可直接归因。

所有架构在相同条件下训练，优化器为 Adam，损失为交叉熵，梯度裁剪在 1.0，批大小为 32，最多 100 个周期。若验证集无加权平均召回率连续 10 个周期无提升则早停，初始学习率为 \(10^{-3}\)，若验证损失连续 5 个周期无改善则减半。编码器全程冻结并置于评估模式，表征离线缓存为 16 位浮点，保证各实验使用完全相同的编码器输出，梯度只流经加权权重与下游网络。

以 1 s 音频为例，16,000 个采样点经冻结编码器得到约 50 帧、每帧 768 维的单层表征，或 13 层加权后的同形张量。双向长短期记忆网络将其扩展为每帧 512 维双向上下文，注意力统计池化压缩为 1,024 维整句向量，多层感知机输出 6 类对数几率，再经最大值选择得到预测类别。冻结边界清晰，编码器参数不更新，训练时间方向为前向提取加反向更新下游，推理时则为纯前向执行，不存在扩散式反向采样。

### 中间层表示的逐层评估与截断部署的代价构成

WavLM 的 13 个层级包括特征投影与位置卷积嵌入之后、进入首个 Transformer 块之前的 \(L_0\)，以及 12 个 Transformer 块各自的输出 \(L_1\) 至 \(L_{12}\)。层分析时关闭可学习加权聚合，每个层级以 199 × 768 的帧序列独立送入 H2，按相同训练配置与随机种子分别训练。这种单层检索与多层融合形成对照，前者只取一层，后者融合全部 13 层，能够分离层位置本身的信息量与融合带来的增益。

每一阶段的选择标准均为 3 个场景平均的源语料验证集无加权平均召回率，目标语料不参与选择。选中第 6 层后，部署时物理截断编码器，仅执行卷积编码器、位置嵌入与前 6 个 Transformer 块，后 6 个块不再执行。验证显示截断前后 \(L_6\) 表征最大绝对差为 0，200 条测试语音的预测完全一致，因此效率增益不改变输出。事后用验证与测试排序的斯皮尔曼相关与留一场景程序量化了选优乐观度。

端到端代价从原始波形到预测类别计量，输入固定为 4 s、64,000 个采样点、批大小为 1、32 位浮点。硬件为 NVIDIA A100-SXM4-40 GB GPU 与同一云实例的 6 线程 x86-64 CPU。每个配置经 50 次预热后循环 200 条 CC2 测试语音计时 1,000 次，每条被处理 5 次，GPU 每次运行前后调用同步，报告中位数与四分位距。同步记录编码器参数量、每条 4 s 的浮点运算数、峰值显存与实时率，实时率定义为延迟除以 4 s 时长。另设对照，仅计时已驻显存表征上的下游耗时。

以 1 s 输入为例，完整方案需执行全部 12 个块并融合 13 个 50 × 768 张量，截断方案仅执行前 6 个块并直接取单层 50 × 768 张量。卷积特征编码器与位置卷积嵌入在两种方案中均保留，因此浮点运算缩减比例小于 Transformer 深度减半比例。对照显示加权求和本身在 GPU 上耗时差异不足 1%，真正的实用增益来自跳过上半编码器，而非融合算子本身。峰值显存与延迟的下降均源于此，符合冻结推理的部署直觉。

### 编码器、下游与层级的跨语料召回率对比与计算代价

#### 评测协议与经典基线对照

所有比较共用同一确定性预处理、固定说话人划分与随机种子，编码器比较时统一使用最简下游 H0，仅检查点本身与各检查点特征提取器的归一化与注意力掩码处理不同。下游比较时固定 WavLM 与 13 层加权聚合，层分析时固定 WavLM 与 H2。选择依据均为 3 个场景平均的源语料验证集无加权平均召回率，数值越大越好，报告 3 个随机种子的均值与标准差。目标语料仅用于测试，不参与早停与超参数选择。下表为经典声学基线的跨语料成绩，用于锚定冻结表征的增益幅度。

| Scenario | Val UAR | UAR | Acc | F1 |
| --- | --- | --- | --- | --- |
| CC2 | 0.514 | 0.294 | 0.300 | 0.238 |
| CC3 | 0.515 | 0.306 | 0.306 | 0.246 |
| CC4 | 0.519 | 0.257 | 0.250 | 0.238 |
| Mean | 0.516 | 0.286 | 0.285 | 0.241 |

该基线从相同预处理录音提取 88 维扩展日内瓦极简声学参数集 functionals，经训练集统计标准化，类别按频率倒数加权，以径向基核支持向量机分类，正则化参数 C 仅按源语料验证集无加权平均召回率从 0.01、0.1、1、10、100 中选择。源验证平均为 0.516，目标平均无加权平均召回率仅 0.286，其中 CC2 为 0.294，CC3 为 0.306，CC4 为 0.257，随机猜测水平为 16.7%。WavLM 加最简下游已达 48.6%，超出该基线 20.0 个百分点，最终配置 57.5% 超出 28.9 个百分点。基线从验证到目标下降 23.0 个百分点，最终冻结配置仅下降 14.2 个百分点。本研究未安排人工听测，全部为客观计分。

#### 编码器、下游与层级的场景差异

编码器阶段，源验证平均以 WavLM 最高 67.1%，其次为 HuBERT 66.6%，wav2vec 2.0 为 66.1%，故保留 WavLM。但目标平均顺序翻转，wav2vec 2.0 为 49.4%，WavLM 为 48.6%，HuBERT 为 41.6%。分场景看，wav2vec 2.0 在 CC2 以 53.5% 对 48.8% 与 CC3 以 58.9% 对 54.3% 领先，WavLM 仅在最小目标 CC4 以 42.6% 对 35.9% 占优。弗里德曼检验在 9 个场景与种子组合块上对目标与验证均不显著，目标检验统计量为 \(\chi^2(2) = 1.56\)，\(p = 0.46\)。下游阶段，H1 将目标平均从 48.6% 提升到 55.0%，H2 进一步到 56.9%，验证平均 H2 以 72.0% 领先。但 CC2 中 H1 以 63.7% 大幅超过 H2 的 56.6%，差距 7.1 个百分点远超种子标准差，而 CC3 相反 H2 领先 11.9 个百分点。目标检验边缘显著 \(\chi^2(2) = 6.00\)，\(p = 0.0498\)，但两两事后比较均不显著。

逐层评估关闭加权聚合，每个层级独立训练 H2，目标无加权平均召回率随层索引的变化呈现先升后降的倒 U 形。下图同时画出 CC2、CC3 与 CC4 3 条曲线，横轴为层索引 0 至 12，纵轴为测试集无加权平均召回率，红色虚线标出第 6 层，便于对照中间峰与两侧衰减的幅度差异。

![原论文 Figure 3：Layer-wise test UAR for cross-corpus scenarios CC2 (RAVDESS), CC3 (TESS), and CC4 (SAVEE),…](/audio-research-portal/images/papers/2612.22057/figure-3-4f957e27f848e207.png)

*论文图 3：三场景逐层测试召回率曲线，虚线标出第 6 层峰值与两侧衰减（原论文 Figure 3）。*

3 条曲线均在第 6 层达到各自最高，CC2 蓝线为 60.9%，CC3 橙线为 61.7%，CC4 绿线为 52.6%，平均 58.4%。低端 \(L_0\) 在 CC4 仅 30.8%，为全图最低之一，高端衰减明显，CC2 在 \(L_{12}\) 跌至 43.0%，CC3 在 \(L_{10}\) 跌至 33.0% 后在 \(L_{11}\) 回升至 46.9% 附近。CC2 蓝线从 \(L_1\) 的 54.2% 爬升至 \(L_4\) 后平台，CC3 橙线在 \(L_4\) 出现 47.6% 的局部低谷后陡升至峰值，CC4 绿线则从低位单调爬升至峰值后缓慢下滑。峰后上层信息量下降的结论在三场景一致，但其余名次的验证与测试排序相关仅为中等，CC2 为 0.44，CC3 为 0.23，CC4 为 0.87，说明验证集能抓住峰顶，却不能完全复现全序。

### 线性探测、类别混淆与先验校正的诊断

#### 探针假设与选择性指数的构成

为检验中间层优势是否来自语料信息减少，对每个层级独立训练 3 个线性探针。每条语音的表征先按时间平均为 768 维向量，再用训练集统计标准化。情感探针为多项对数几率回归，正则化强度仅按源验证从 \(10^{-4}\)、\(10^{-3}\)、\(10^{-2}\) 中选择，在目标语料上以无加权平均召回率评估。语料探针为 4 分类，说话人探针为 121 分类，均以平衡准确率报告，前者说话人分离五折，后者分层五折。另定义选择性指数 \(S(l)\) 为情感召回率减语料准确率，并计算 6 个语料对的代理距离与平方最大均值差异。下图左面板为 3 条探针曲线，右面板为选择性指数，虚线标出第 6 层。

![原论文 Figure 4：Layer-wise linear probing of WavLM representation levels.](/audio-research-portal/images/papers/2612.22057/figure-4-83a2f7001a5485ab.png)

*论文图 4：逐层线性探测与选择性指数，语料可分性全程居高而情感峰居中（原论文 Figure 4）。*

左子图中橙色语料探针在所有层级保持 96.1% 至 99.8%，代理距离维持 1.90 至 1.99，接近最大值 2，说明 4 个语料在任何层级均线性可分。蓝色情感探针在 \(L_7\) 达到 55.1% 最高，\(L_6\) 为 50.7% 次高，与 H2 架构的 \(L_6\) 峰值相差一层。绿色说话人探针从 \(L_3\) 的 86.7% 缓降至深层约 70%。右子图选择性指数全为负值，在 \(L_7\) 最不负，驱动力是情感探针更高而非语料准确率更低。平方最大均值差异从 \(L_2\) 的 0.41 降至深层 0.26 至 0.30，无 \(L_6\) 极小值。因此中间层优势不能解释为语料信息减少，而是情感线性可分性与说话人信息开始下降的叠加，确切峰位随下游是线性还是循环加注意力而在 6 至 7 间浮动。

#### 类别偏移与先验校正为何无效

最终配置的混淆矩阵呈现场景特异的单类过预测。CC2 中生气获得 35% 的预测占比，实际仅占 18%，高兴与悲伤召回率最低，分别为 30.3% 与 27.1%。CC3 中厌恶获得 37% 预测，实际占 17%，中性召回率仅 21.1%，多被判为厌恶或悲伤。CC4 误差较分散，恐惧最低为 28.0%，中性与悲伤部分互混。预测分布与真实分布的总变差距离在 3 场景为 0.228、0.290 与 0.127，远大于目标真实分布与源训练先验在 CC2、CC3 的 0.066 与 0.021。下表展示了对数几率先验校正的诊断结果，原始预测、减源先验对数与再加目标先验对数的三列对比可判断是否为先验失配。

| Method Scenario | Base | Prior | Oracle |
| --- | --- | --- | --- |
| CC2 | 60.33 | 60.35 | 60.43 |
| CC3 | 59.27 | 59.37 | 59.37 |
| Layer 6 |  |  |  |
| CC4 | 52.92 | 52.86 | 52.69 |
| Mean | 57.51 | 57.52 | 57.50 |
| CC2 | 59.06 | 59.06 | 58.87 |
| CC3 | 62.01 | 62.15 | 62.15 |
| WS |  |  |  |
| CC4 | 52.97 | 53.06 | 52.64 |
| Mean | 58.01 | 58.09 | 57.89 |

无论减去源先验对数还是 Oracle 地加上目标先验对数，目标无加权平均召回率变化均在正负 0.33 个百分点以内，第 6 层平均保持 57.5%，加权聚合平均保持 58.01% 至 58.09%。源先验本身接近均匀，类别占比为 0.15 至 0.17，减去它几乎不改变对数几率，全局校正无法消除场景特异的单类过预测。5 个种子均值下第 6 层与加权聚合相差仅 0.5 个百分点，配对检验在 3 场景均不显著，等价性检验在正负 2 个百分点裕度内仅 CC4 成立。说话人块自助的 95% 区间远宽于种子间的离散，例如第 6 层在 CC2 为 56.2% 至 64.1%，在 CC4 为 41.6% 至 60.2%，说明目标说话人过少是主要不确定性来源。

### 适用边界、未验证条件与复现前提

结论限定于英语表演型语音，4 个语料均为摆拍表达，能否推广到自发或多语语音未经验证。CREMA-D 使用演员意图标签，该标签与众包感知标签仅部分一致，尤其在纯音频呈现时存在分歧，标签定义差异可能影响跨语料边界。预处理中重采样、去直流、中值修剪、峰值归一与 4 s 补零裁剪作为整体应用，未做消融，无法分离各步骤贡献。仅评估 Base 规模编码器，更大模型、其他家族或微调路线的最优层可能不同，第 6 层的具体位置不宜直接外推。

编码器全程冻结，未评估微调与参数高效适配，冻结与微调的相对优劣不在本文证据内。推理代价仅在 NVIDIA A100-SXM4-40 GB GPU 与 6 线程 x86-64 CPU 上以批大小为 1 与固定 4 s 输入测得，未覆盖移动端、嵌入式或流式场景。三阶段逐级选择未考察交互，例如 H1 加第 6 层的组合从未评估，CC2 中 H1 优于 H2 的反例提示分阶段最优未必全局最优。多数比较基于 3 个种子，第 6 层对比基于 5 个种子，在正负 2 个百分点裕度内的等价性多未确立。CC3 仅 2 位说话人，CC4 仅 4 位，结果反映小而同质的说话人池，解释需谨慎。

复现需要 4 个公开语料与固定说话人划分，划分一次性固定，目标说话人全部隔离。作者代码当前可用，地址为 GitHub 仓库，另有 Zenodo 存档，说明文档完整度为部分，覆盖安装与推理，推理配置可直接参考。WavLM、HuBERT 与 wav2vec 2.0 检查点来自公开预训练模型，特征提取器配置与注意力掩码处理须按原文逐检查点复刻。训练采用 Adam、交叉熵、梯度裁剪 1.0、批大小 32、最多 100 周期、10 周期早停与 5 周期减半策略，随机种子为 42、123、2026，5 种子追加 7 与 77。附录补充了类别分布、补零裁剪统计、逐层验证成绩、逐层准确率与探测细节，可用于核对。

工程选型上，若部署冻结 WavLM，应保留卷积编码器与位置嵌入，仅执行前 6 个 Transformer 块并取 \(L_6\) 直连 H2，预期编码器参数减少 45.1%，峰值显存减少 34.9%，GPU 延迟从 24.0 ms 降至 16.0 ms，降幅 33.3%，CPU 延迟从 175.8 ms 降至 122.4 ms，降幅 30.4%，实时率分别为 0.0040 与 0.0306。实际收益须在自有硬件与目标说话人上重测，不宜把 4 s 批大小为 1 的数值直接视为流式延迟。建议在自有数据上并行比较单层与加权聚合，关注场景特异的单类过预测，而非仅看平均数。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道，4 s 定长 64,000 个采样点，不足右补零、超长居中裁剪，首尾低能量修剪 top db = 30，峰值归一到 0.95 且峰值低于 \(10^{-8}\) 时不缩放，编码器每层 199 × 768，13 层堆叠，1 s 约 49 至 50 帧，计时为 32 位浮点、批大小为 1，实时率等于延迟除以 4 s
- **训练与评测数据**：CREMA-D 7,442 条 91 位说话人，RAVDESS 1,056 条 24 位说话人，TESS 2,400 条 2 位说话人，SAVEE 420 条 4 位说话人，共 11,318 条 121 位说话人，6 类共有情感，CC2 训练 8,687 条验证 1,575 条测试 1,056 条，CC3 训练 7,167 条验证 1,751 条测试 2,400 条，CC4 训练 9,252 条验证 1,646 条测试 420 条，说话人分离固定划分，无增强
- **算力与训练耗时**：全部实验在 Google Colab 上以 PyTorch 运行，推理计时在 NVIDIA A100-SXM4-40 GB GPU 与同一实例 6 线程 x86-64 CPU 上进行，输入 4 s，批大小为 1，32 位浮点，50 次预热后循环 200 条 CC2 语音计时 1,000 次，GPU 运行前后同步，报告中位数与四分位距
- **核心超参数与配置**：Adam 优化器，交叉熵损失，梯度裁剪 1.0，批大小 32，最多 100 周期，验证无加权平均召回率 10 周期无提升早停，初始学习率 \(10^{-3}\) 且验证损失 5 周期无改善减半，双向长短期记忆网络每方向 256 单元丢弃率 0.3，多头自注意力 4 头内部丢弃率 0.15，分类器 256 单元丢弃率 0.3，种子 42、123、2026，5 种子追加 7 与 77
- **推理速度与部署开销**：编码器参数 94.4 M 降至 51.9 M，降幅 45.1%，总参数 97.9 M 降至 55.3 M，每条 4 s 浮点运算 57.8 GFLOPs 降至 40.2 GFLOPs，峰值显存 440 MB 降至 286 MB，GPU 延迟 24.0 ms 降至 16.0 ms，降幅 33.3%，CPU 延迟 175.8 ms 降至 122.4 ms，降幅 30.4%，GPU 实时率 0.0060 降至 0.0040，CPU 实时率 0.0440 降至 0.0306，下游单独耗时差异不足 1%
- **开源产物与协议状态**：作者代码当前可用，GitHub 仓库公开并有 Zenodo 存档，说明文档完整度为部分，覆盖安装与推理，4 个语料与预训练检查点来自公开渠道，是否提供训练好的下游权重与一键可运行系统需按说明文档核对，未见演示试听地址
- **附录与补充材料要点**：所见附录含 A 类别分布与补零裁剪统计及 4 s 时长分布与逐层验证成绩，B 逐层准确率与线性探测数值，C 最终配置分层召回率与先验校正数值及按说话人与词汇着色的可视化，未见超附录范围的新训练配置

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.22057v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：最终配置平均目标 UAR 为 57.5%，相对同划分 eGeMAPS 基线 28.6% 高出 28.9 点，验证到目标下降 14.2 点小于基线 23.0 点，跨语料稳健性可核对。

- 核心优势：第 6 层截断后 200 条 CC2 预测逐条不变，GPU 中位延迟 24.0 ms 降至 16.0 ms、CPU175.8 ms 降至 122.4 ms、编码器参数 94.4M 降至 51.9M；但同表 CC2 第 6 层 60.3% 高于加权和 59.1%，CC3 第 6 层 59.3% 低于加权和 62.0%，并非全面领先。

- 核心优势：以 Friedman 加 Nemenyi、配对 t 检验、±2 点双单侧等价检验与说话人块自助区分不显著与未证等价，并以每层语料探针平衡准确率 96.1% 至 99.8% 否定去语料信息解释。

- 主要短板：验证最优 H2 在 CC2 目标 UAR 为 0.566，低于 H1 的 0.637 且超出种子标准差，下游目标 Friedman 后 H1 对 H2 的 Nemenyi 检验 p 值为 1.00，存在场景异质性。

- 主要短板：第 6 层场景平均 57.5% 对比加权和 58.0% 差距为负 0.5 点，三场景配对 t 检验均不显著且±2 点等价仅 CC4 成立，场景平均 p 为 0.21，说话人块自助区间宽至 52.3% 至 62.5%。

- 主要短板：仅用英语表演语音且 CREMA-D 用意图标签，仅 Base 冻结编码器，CC3 仅 2 名说话人而 CC4 仅 4 名说话人，代价仅批量 1 固定 4s 的 A100 与云 CPU 离线实测，分阶段选择未评估 H1 加第 6 层交互。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
