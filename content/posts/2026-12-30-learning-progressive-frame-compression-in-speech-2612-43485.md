---
title: "Learning Progressive Frame Compression in Speech Encoders"
date: 2026-12-30
draft: false
tags: [语音识别, 动态计算与早退, 语音翻译, 高效推理, 多语言]
categories: [论文速递]
description: "在高稀疏度下以任务损失学习逐层剪枝或分组加权合并，可在保持或改善识别与翻译质量的同时降低编码器延迟，但剪枝与合并在质量和速度上各有代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.43485"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "学习式逐层帧压缩：语音编码器中的剪枝、合并与延迟权衡"
paper_digest_original_title: "Learning Progressive Frame Compression in Speech Encoders"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.43485v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.43485v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.43485v1.pdf"
paper_digest_version_manifest_sha256: "9f4827446fb5c5312bd317d676881ccb5e357d5a1406e2e891515020c65df188"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.dynamic-computation","label":"动态计算与早退"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"setting","id":"setting.multilingual","label":"多语言"}]
paper_digest_primary_method: "动态计算与早退"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在高稀疏度下以任务损失学习逐层剪枝或分组加权合并，可在保持或改善识别与翻译质量的同时降低编码器延迟，但剪枝与合并在质量和速度上各有代价。"
paper_digest_reader_sections: [{"heading":"长序列编码的计算瓶颈与逐层变化的信息冗余","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"在自注意力之后选择剪枝或分组加权合并","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"每秒帧表示、门控标量与后续序列的形状流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"幽灵帧、累积生存权重与稀疏约束下的联合微调","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"任务指标、延迟与高稀疏度结果的逐组比较","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"压缩策略的选择受层间成本与未验证人群约束","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hosein Mohebbi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Grzegorz Chrupała"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Willem Zuidema"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Ivan Titov"}]
paper_digest_abstract_sha256: "baf72d688905466e8a28eb69aa61b4bbc945fb4f0a1b4cd20e8259f5330d05ac"
paper_digest_sidecars: {"citation.bib":{"sha256":"ff300c720f6e2aad6909f1e612cb169501ecd777c4365c6055033c6913e4c668","url":"/audio-research-portal/client/papers/2026-12-30/2612-43485/citation.bib"},"citation.json":{"sha256":"203ddaf55c61e66621be5d7fe9feef521e8f35bd05810a830757c75a59001e9e","url":"/audio-research-portal/client/papers/2026-12-30/2612-43485/citation.json"},"citation.ris":{"sha256":"62271d2280a49ca6921e90a60481783fc46b1d2215e85d1e113f2d8e19069063","url":"/audio-research-portal/client/papers/2026-12-30/2612-43485/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7a3b83ef8d4bc559bf7914e3893a99f40fe1d3b901c7fd0c7f8b14e4b10302df","url":"/audio-research-portal/client/papers/2026-12-30/2612-43485/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "da23eb43e2d7ce4290271d961dcde76cd94bc66dca7680eaf2715eb185c5b0da"
paper_digest_api_reader_plan_sha256: "4d34dda50f07203091641c51fd39ccb2ccf7f1a2e7346e97f9c3473afc5c0721"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "de19843bc8d84ec04d7cd00126161712836e0ecb0d4eb834d4716b075f7b3626"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4c9ddf1c21bb7b17e78fd3e875cbb40e835a4045f3d7550a45883bfc879f0c8a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6723a1ec5ad48ee558ed7891eb1ed26dee884870ea4e9be6b991a4a62671681a"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "72e2bfddf940beef8a05bd51ea54f1504a6dcc04a760c6ff764238244f9ba90f"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 学习式逐层帧压缩：语音编码器中的剪枝、合并与延迟权衡

> 英文题目：*[Learning Progressive Frame Compression in Speech Encoders](https://arxiv.org/abs/2612.43485v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Hosein Mohebbi：机构信息未能从 arXiv PDF 文本可靠映射
- Grzegorz Chrupała：机构信息未能从 arXiv PDF 文本可靠映射
- Willem Zuidema：机构信息未能从 arXiv PDF 文本可靠映射
- Ivan Titov：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 语音编码器需逐层处理长帧序列；以 Whisper-small 的输入规格为例，30 秒音频对应 1500 帧，自注意力计算随序列长度平方增长，过长的编码器输出还会抬高 Whisper 交叉注意力或 Qwen3-ASR 音频词元预填充与解码成本。相邻帧常冗余，但冗余随静音、语音变化速率及上下文化程度改变；仅按注意力键余弦相似度成对合并的 A-ToMe 难以利用信息已分散到其他帧后形成的冗余。

**核心思路与方法架构：** 论文直接在预训练编码器上联合学习跨层剪枝单帧或合并相邻帧，并把操作放在每层自注意力之后、前馈网络之前，使前馈网络和后续编码层处理更短序列。门控由注意力后残差表示的最后一维生成，训练时采用 Hard Concrete 分布，并以任务损失加稀疏惩罚驱动；推理时改用确定式门控，合并则把同组帧按累计存活权重加权平均并放在组末位置。为调和训练时张量定长与推理时物理删帧的差异，方法累计跟踪每帧跨层的存活权重，屏蔽已删“幽灵帧”的注意力，并防止其边界门控阻断新的相邻帧合并。

**关键实验与核心代价：** 在 CoVoST 2 的英语、德语、法语、意大利语测试集上采用贪心解码，Whisper-small 同时评测四语语音识别和德、法、意到英语语音翻译，Qwen3-ASR 评测四语语音识别，主指标为 WER（词错误率）↓ 与 BLEU（双语评估替补分数）↑。Whisper-small 在 50% 平均编码器稀疏度下，学习式合并相对未压缩原模型把 WER 从 16.68% 降至 15.10%、把 BLEU 从 27.17 升至 29.91；同稀疏度剪枝的 WER 为 15.82%、BLEU 为 29.35，虽也优于原模型，但 WER 高于合并、BLEU 低于合并。Qwen3-ASR 在 40% 稀疏度下的四语语音识别中，合并与剪枝的 WER 分别为 11.71% 和 13.74%，均低于同稀疏度蒸馏基线的 15.54% 与 LayerDrop 的 22.90%，但高于未压缩原模型的 9.66%，说明压缩并非无损。原文在单张 H100、批大小 32 的同一推理测速设置下报告，Qwen3-ASR 上述 40% 稀疏度时剪枝的 TTFT（首词元时间）为 106.99 ms，合并为 147.63 ms，原模型为 201.99 ms，显示剪枝相对合并和原模型延迟更低。与按注意力键余弦相似度合并的 A-ToMe 相比，学习式合并在 Whisper-small 的同一 CoVoST 2 语音识别与翻译评测上于各报告稀疏度均取得更低 WER 与更高 BLEU；在 10% 平均编码器稀疏度下，剪枝在 Whisper-small 与 Qwen3-ASR 的两个四语语音识别设置上的 WER 均略低于合并。相对合并，剪枝通常更快；相对剪枝，合并在较高稀疏度下通常保真更好，并更早开始压缩。

**适用边界与深读导览：** 学习出的留存偏好显示静音被更早、更多地删除，而辅音帧反而比元音帧更常被删；作者提醒位置留存不等于音素信息量得到保留，合并还会混合不同音素的帧。结论只来自 CoVoST 2 的英语、德语、法语、意大利语四种语言、Whisper-small 与 Qwen3-ASR 两个模型，以及单张 H100、批大小 32 的测速，未验证其他语言、口音、方言或噪声条件下的泛化；Whisper-small 的加速还包含原模型补齐到 30 秒而压缩模型只处理非补齐帧的收益。作者还把编码器、解码器预填充和自回归解码成本未被统一稀疏目标直接优化列为局限；深读应核查累计存活屏蔽是否忠实对应推理删帧、平均稀疏度与实际计算成本为何错位，以及剪枝重速度、合并重保真的适用边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 长序列编码的计算瓶颈与逐层变化的信息冗余

语音编码器要在整个编码深度内处理很长的音频帧序列。原文给出的直接尺度是 Whisper 把 30 秒音频表示成 1,500 帧；自注意力的计算随序列长度呈二次增长，前馈网络则呈线性增长。编码器输出还会抬高解码端成本：Whisper 的解码器通过交叉注意力读取编码结果，Qwen3-ASR 则把语音词元直接放在文本词元之前。低延迟或设备端语音应用因此除参数规模外，还需考察每层要处理多少帧，以及缩短后的序列如何影响解码输入。

相邻帧的冗余程度存在差异。静音和变化缓慢的片段可能只需较少表示，快速变化片段需要更多；冗余程度又随话语和层变化。越早删除一帧，后续层和最终解码输入节省越多，这体现了压缩时机的重要性。困难在于跨层语境化：某个信息早期只属于一帧，后来可能已被其他帧吸收，所以早期重要的帧到后层可能变冗余。平均稀疏度也体现了这一点：论文对每条话语计算原始非填充帧到某一层为止被删除的比例，再在各层和话语间平均；帧删除得越早，对平均稀疏度的贡献越大。按层削减时则按被省略层的比例计算，因而相同数值仍可能对应不同计算量。

#### 直接学习压缩决策

已有的 A-ToMe 用相邻帧注意力键的余弦相似度决定合并，属于预设相似度规则；论文指出，一帧即便不与邻帧相似，也可能因信息已经分布在别处而冗余。目标转为直接从下游识别或翻译任务学习两件事：哪些帧可删，以及在哪些层删。两种策略都在自注意力和残差之后、前馈网络之前起作用，并让后续层和解码端看到更短序列。训练时，模型把下游任务损失与稀疏惩罚相加，逐步增大稀疏系数，从而在一次运行中得到多个压缩程度的检查点。

#### 剪枝与合并的对象差别

这里要区分两个对象。剪枝保留或删除单帧：门控 \(\alpha_t=0\) 时删除，否则保留并按 \(\alpha_t\) 缩放表示；推理时被删位置从序列中物理消失，后续层不再处理。合并把相邻若干帧的表示做加权平均并放到组末位置：二值门控下，\(\alpha_t=1\) 开始新组，\(\alpha_t=0\) 把该帧并入前一组，最后一位置总保留；中间门值则在开始新组与延续前组之间插值。组表示是加权平均后的编码器表示，会改变后续层实际接收的序列。剪枝额外计算少，最终序列往往更短；合并保留组内所有帧贡献，但维护加权平均有成本，并可能允许更早压缩。训练时张量大小固定，论文用累计存活权重标记被删位置；剪枝要在注意力中屏蔽这些位置，合并还要让这些位置的边界门失效，避免它们在后续层重新参与。

### 在自注意力之后选择剪枝或分组加权合并

用原文记号，第 \(\ell\) 层进入时的序列为 \(H^{(\ell)}\in\mathbb{R}^{T_{\ell}\times D}\)，其中 \(T_1\ge T_2\ge\cdots\ge T_{L+1}\)，\(T_{L+1}\) 是交给解码器的帧数。每帧先经自注意力和残差得到 \(r_t^{(\ell)}\)，门控标量直接由该表示最后一维产生，无需另设预测网络。压缩后的较短序列再经前馈网络，故从当前层后段开始，后续每一层处理的都是缩短后的序列。

下面的 6 帧示意图把自注意力后的门控、分组和压缩后的表示放在同一编码器层内。底部 6 个输入进入多头自注意力，上方的门控决定哪些位置保留或并入前组，压缩结果再经图中标出的多层感知机传向下一层；带斜线的框是被并入其他位置的帧。

![原论文 Figure 1：Adaptive frame merging within a speech encoder layer at inference time.](/audio-research-portal/images/papers/2612.43485/figure-1-09fc1b3b49acac56.png)

*论文图 1：编码器层内按门控把相邻帧分组，并在组末位置保存加权平均表示（原论文 Figure 1）。*

图中第一帧自行开启一组。后继帧中，门控等于 1 时开启新组，等于 0 时并入前一组；所以第 2、3 帧并入第 1 帧所在组，最终只在位置 3 留下加权平均，第 4 帧因门控等于 1 而独立保留，第 5 帧再次开组、第 6 帧并入，最终在位置 6 留下表示。6 帧于是变为位置 3、4、6 上的 3 帧，再送入前馈网络；层归一化和残差连接在图中省略。

剪枝时，\(\alpha_t=0\) 才删除该帧；其余 \(\alpha_t>0\) 的帧保留并按 \(\alpha_t\) 缩放。合并时，\(\alpha_t=1\) 开始新组，\(\alpha_t=0\) 把当前帧并入前组；若 \(0<\alpha_t<1\)，则在二者之间插值，把前组一部分权重交给当前位置。每层最后一个有效位置始终保留，已删位置不会在后续层重新出现。

相对 A-ToMe 的相似度规则，本方法的分组边界由任务损失和稀疏约束共同学习，分组过程采用学习得到的门控。相对 LayerDrop 整层跳过、蒸馏缩短层数，本方法保留全部编码器层，却逐层缩短每层处理的帧数；相对只缩编码器末端的方法，它让被删帧从当前层之后就不再参与计算。剪枝实现只需门控乘帧表示，合并则要维护累积权重和加权平均；节省因此覆盖后续各层以及解码端。

### 每秒帧表示、门控标量与后续序列的形状流

下面用一个假想的 1 秒非填充语音作贯穿例子，数值仅用于演示张量形状。原文说明 Whisper 的 30 秒窗口对应 1,500 帧，因此可推出相邻帧间隔 20 ms、帧率 50 帧/秒；1 秒非填充片段进入编码器时是 \(50\times D\) 的矩阵。原文对本段涉及的量只列出这些信息；原始音频采样率和声道数、Qwen3-ASR 每秒产生多少编码帧均在来源中留空。

Whisper-small 有 240M 参数、12 个编码器层和 \(D=768\)。进入第 1 层的是 \(50\times768\)；自注意力及残差后，每帧得到 768 维的 \(r_t\)，其末维同时给出一个标量门控。经过剪枝或合并，序列变为 \(T_2\times768\)，且 \(T_2\le50\)；这个矩阵经过前馈网络后进入第 2 层。重复至第 12 层后，向 Whisper 解码器交叉注意力提供 \(T_{13}\times768\) 的帧表示。该示例只展示符号形状，故 \(T_2\) 到 \(T_{13}\) 的具体数值在来源中留空。

合并分支需要两类状态：标量累积权重 \(z_t\) 与 768 维加权平均表示 \(\bar{r}_t\)。每接收一个活动帧，就用它进入该层时的生存权重 \(w_t\) 更新二者；为控制代价，只看最近 \(K=16\) 个活动帧。若当前位置是幽灵帧，则令 \(w_t=0\) 且 \(\alpha_t=0\)，于是 \(z_t\) 与 \(\bar{r}_t\) 原样越过该位置。剪枝分支直接对保留帧乘以自己的门控，维护的状态更少。

Qwen3-ASR 有 0.6B 参数、18 层和 \(D=896\)，输入长度随语音而变，假想 1 秒对应的初始帧数记作 \(T_1\)，具体数值在来源中留空。每层同样先自注意力再压缩，合并窗口取 \(K=8\)，最后生成 \(T_{19}\times896\) 的语音词元表示并直接置于文本词元前。原文保留幸存语音词元的原始旋转位置索引，并让文本位置从完整未压缩语音序列之后开始；该规则让帧数缩短与文本起点解耦，文本起点仍按原长度计算。

### 幽灵帧、累积生存权重与稀疏约束下的联合微调

为了让任务损失训练离散门控，训练时从每个候选帧表示的末维得到门控分数，再从 Hard Concrete 门控分布（一种可微的近似二值分布）采样 \(\alpha_t\)，使近似 0 和 1 都有概率且仍可反向传播。原文取偏移 \(c=4\) 初始偏向保留，温度为 0.3，拉伸常数为 −0.1 与 1.1。根据分布可闭式计算门控非零概率，并在排除填充帧和前面已删候选后对每层求和，再按批大小与平均帧长归一化，得到稀疏惩罚。

总目标是任务损失加上系数 \(\lambda\) 乘以稀疏惩罚；原文从 \(\lambda=0\) 逐步增至 2，得到同一训练轨迹上不同压缩率的检查点，再在小验证集为每个目标稀疏度挑最佳检查点。所有方法使用同一训练数据并微调 5 个轮次，因此比较的是相同任务微调预算下的压缩策略；每个稀疏度另选检查点，所以曲线各点对应分别选择的模型。训练采用 AdamW、常数学习率 0.000005、权重衰减 0.1 和梯度裁剪 1，使用 2 个 GPU（图形处理器），每设备批大小 128。

推理时帧被真正删掉，训练时张量大小固定，已删位置成为幽灵帧。为同步训练与推理，原文给每帧维护累积生存权重：初始为 1，每层乘上本层生存因子；一旦为 0，后层无论门控为何都保持 0。自注意力给每个键的对数几率加上该累积权重的对数，等价于用未归一化生存权重缩放注意力；最终权重也施加到 Whisper 解码器或 Qwen3-ASR 的语音位置。幽灵帧在此基础上获得零注意力，从而避免以中间贡献影响归一化。

合并还需要防止幽灵帧阻断新邻接关系：幽灵帧权重设 0、边界门控设 0，滑动平均于是跨过它们，这正如推理时第 5 帧消失后第 4 与第 6 帧相邻。训练仍沿第 1 层到第 12 或第 18 层正向计算并保留固定张量，反向传播经可微门控及任务损失更新模型；推理时每层物理删去零门控项，最后用贪心方式逐词元输出。原文说明联合微调预训练模型与任务目标，具体参数冻结范围在来源中留空。

### 任务指标、延迟与高稀疏度结果的逐组比较

#### 评测口径与中低稀疏度主表

评测使用 CoVoST 2 的英语、德语、法语、意大利语子集和测试集，并采用贪心解码。自动语音识别（ASR）用 WER（词错误率）衡量，翻译用 BLEU 分数；原文对源语言等权平均，因此总体分数是宏平均，先在各语言内评分，再对语言等权汇总。TTFT（首个输出词元延迟）从音频编码开始计到解码器产生首个输出词元；RTFx（逆实时因子）是音频时长除以编码加贪心解码全过程的耗时。二者均在单个 NVIDIA H100 GPU 上以批大小 32 测量。WER 与 TTFT 越低越好，BLEU 与 RTFx 越高越好。

平均编码器稀疏度的计算是：对每句话、每一层求该层及以前已删非填充帧占原始帧的比例，再对层和话语求平均；越早删帧贡献越大。LayerDrop 等按删掉的层数比例计稀疏度，相同平均稀疏度仍可能对应不同计算量或时延。Whisper 原始模型把音频补到 30 秒再编码，而剪枝和合并模型只处理非填充帧，所以二者的 TTFT 收益还包含避免填充的节省；Qwen3-ASR 没有固定输入窗口。原文给出的结果是点估计，下面按报告值作描述比较。

下表呈现原文可逐格核对的中低稀疏度片段，包含原始模型以及 10% 与 20% 2 个稀疏度组；更高稀疏度结果在后文逐语言表与正文中讨论。稀疏度列沿用纵向分组标签，空白格承接该组标签。

| Sparsity | Method | WER (%)↓ | Whisper-small BLEU↑ | Whisper-small TTFT (ms)↓ | RTFx↑ | WER (%)↓ | Qwen3-ASR TTFT (ms)↓ | RTFx↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0% | Original | 16.68 | 27.17 | 396.64 | 249.15 | 9.66 | 201.99 | 299.13 |
|  | LayerDrop | 19.16 | 26.84 | 371.48 | 276.57 | 11.15 | 201.03 | 296.77 |
|  | A-ToMe | 14.05 | 29.87 | 106.56 | 635.11 | 10.27 | 176.71 | 319.71 |
| 10% |  |  |  |  |  |  |  |  |
|  | Pruning | 13.45 | 30.78 | 97.81 | 692.55 | 9.73 | 151.99 | 352.41 |
|  | Merging | 13.77 | 30.40 | 98.86 | 680.23 | 9.97 | 161.51 | 324.23 |
|  | LayerDrop | 20.98 | 25.78 | 342.80 | 284.88 | 14.47 | 197.94 | 291.04 |
|  | A-ToMe | 13.95 | 30.06 | 94.37 | 721.67 | 11.93 | 159.41 | 337.17 |
| 20% |  |  |  |  |  |  |  |  |
|  | Pruning | 13.97 | 30.59 | 89.98 | 754.61 | 11.60 | 121.95 | 349.97 |
|  | Merging | 13.83 | 30.52 | 91.84 | 716.02 | 10.13 | 162.12 | 317.53 |

在 10% 组内，Whisper-small 的剪枝把 WER 从原始模型的 16.68% 降到 13.45%，BLEU 为 30.78，TTFT 为 97.81 ms、RTFx 为 692.55；WER 与 BLEU 优于同组 A-ToMe 的 13.95%、30.06，但 TTFT 高于 94.37 ms、RTFx 低于 721.67；合并的对应值为 13.77%、30.40、98.86 ms、680.23。Qwen3-ASR 上剪枝 WER 为 9.73%，略高于原始 9.66%，TTFT 则从 201.99 ms 降到 151.99 ms。到 20% 组，Whisper-small 合并的 WER 13.83% 低于剪枝的 13.97%，但 BLEU 30.52 低于剪枝 30.59，TTFT 91.84 ms 也高于剪枝的 89.98 ms；Qwen3-ASR 合并 WER 10.13% 低于剪枝 11.60%，时延则更高，TTFT 为 162.12 ms 对 121.95 ms，RTFx 为 317.53 对 349.97。Whisper-small 的 LayerDrop 在两组分别为 19.16% 和 20.98% 的 WER，明显落后。

#### 逐层删帧、逐语言与高稀疏度结果

逐层结果解释了为什么相同平均稀疏度仍可能带来不同时延。下面的热图用颜色和格内数字同时记录 Whisper-small 与 Qwen3-ASR 在合并和剪枝下各编码器层的累计删帧比例，数字是截至该层的累计值，色标从 0 至 100%，因此可追踪删除发生在哪一层。

![原论文 Figure 2：Layerwise sparsity in Whisper-small (top) and Qwen3- ASR (bottom) under Pruning and Merging at…](/audio-research-portal/images/papers/2612.43485/figure-2-2c460f3d98b14675.png)

*论文图 2：不同平均稀疏度下两种压缩策略在各编码器层的累计删帧比例分布（原论文 Figure 2）。*

Whisper-small 在 30% 平均稀疏度时，合并随层数逐步上升，末层累计 40%；剪枝前 7 层为 0，第 8 层升到 70%，末层为 71%。在 50% 时，剪枝末层为 77%、合并为 55%；Qwen3-ASR 在 40% 时，剪枝末层为 76%、合并为 47%。因此剪枝虽常把删除集中在后段，却留下更短的解码器输入；合并更早开始而保留更多最终位置。这解释了相近平均稀疏度下剪枝通常 TTFT 更低、RTFx 更高；相对于剪枝，合并的编码侧运行平均每批至多多约 2.5 ms。

逐语言表给出 30% 与 50%（Whisper-small）以及 30% 与 40%（Qwen3-ASR）的检查点结果，并保留原始模型参照。它可用于核查总体分数是否由某一种语言拉动；表中 WER 按各源语言分别报告，BLEU 仅对 Whisper-small 的 3 个翻译方向报告。模型和稀疏度列同样使用纵向分组标签，横线对应 Qwen3-ASR 的语音翻译留空项。

| Model Method | Sparsity | En | WER (%) ↓ De | WER (%) ↓ Fr | It | De→En | BLEU ↑ Fr→En | It→En |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Original | - | 13.57 | 14.80 | 21.08 | 17.25 | 25.77 | 27.96 | 27.79 |
| LayerDrop |  | 32.05 | 28.91 | 25.99 | 37.96 | 17.04 | 23.55 | 14.60 |
| Distillation |  | 16.16 | 17.99 | 18.90 | 22.07 | 25.03 | 29.95 | 25.54 |
| A-ToMe | 30% | 13.10 | 13.43 | 14.91 | 15.36 | 27.61 | 32.09 | 28.94 |
| Pruning |  | 13.55 | 13.97 | 15.20 | 15.60 | 27.76 | 32.65 | 29.16 |
| Merging |  | 12.73 | 13.30 | 14.90 | 14.85 | 28.65 | 33.53 | 30.17 |
| Whisper-small |  |  |  |  |  |  |  |  |
| LayerDrop |  | 47.13 | 47.12 | 39.94 | 61.44 | 9.35 | 15.72 | 6.54 |
| Distillation |  | 20.59 | 22.63 | 22.41 | 28.51 | 21.91 | 27.31 | 21.04 |
| A-ToMe | 50% | 15.70 | 15.24 | 16.04 | 17.97 | 26.18 | 31.20 | 27.12 |
| Pruning |  | 15.87 | 15.21 | 15.28 | 16.92 | 27.07 | 32.54 | 28.44 |
| Merging |  | 14.71 | 14.33 | 15.02 | 16.33 | 27.82 | 32.92 | 28.99 |
| Original | - | 8.38 | 9.07 | 11.99 | 9.21 | – | – | – |
| LayerDrop |  | 14.89 | 15.48 | 14.42 | 16.84 | – | – | – |
| Distillation |  | 12.67 | 13.39 | 14.25 | 14.83 | – | – | – |
| A-ToMe | 30% | 12.59 | 14.99 | 14.77 | 19.21 | – | – | – |
| Pruning |  | 11.08 | 11.59 | 12.13 | 12.44 | – | – | – |
| Merging |  | 9.81 | 10.00 | 11.35 | 10.33 | – | – | – |
| Qwen3-ASR |  |  |  |  |  |  |  |  |
| LayerDrop |  | 21.64 | 23.75 | 19.50 | 26.70 | – | – | – |
| Distillation |  | 14.34 | 15.42 | 15.49 | 16.89 | – | – | – |
| A-ToMe | 40% | 17.00 | 22.55 | 20.62 | 29.25 | – | – | – |
| Pruning |  | 13.37 | 13.91 | 13.40 | 14.29 | – | – | – |
| Merging |  | 11.51 | 11.49 | 12.14 | 11.69 | – | – | – |

同一稀疏度组内，合并的 WER 在 Whisper-small 和 Qwen3-ASR 的每一种列出语言中都是最低，且 Whisper-small 三个翻译方向的 BLEU 也最高。例如 Qwen3-ASR 在 40% 时，合并的英、德、法、意 WER 分别为 11.51%、11.49%、12.14%、11.69%，剪枝为 13.37%、13.91%、13.40%、14.29%，而 A-ToMe 在德语方向升到 22.55%；Whisper-small 在 50% 时，合并的法语到英语 BLEU 为 32.92，剪枝为 32.54，A-ToMe 为 31.20。比较限于同组报告值，计算时延见前述 TTFT/RTFx，统计显著性在来源中留空。

合并的任务性能仍随高压缩率下降，部分设置高于原始模型。Qwen3-ASR 在 40% 时，合并的总体 WER 为 11.71%，高于原始 9.66%；剪枝为 13.74%，蒸馏为 15.54%，LayerDrop 为 22.90%。Whisper-small 在 50% 时，合并总体 WER 15.10% 虽低于原始 16.68%，仍高于其 30% 检查点的 13.95%，显示压缩率提高后的质量损失。Qwen3-ASR 在 40% 时剪枝与合并分别降低 TTFT 约 47% 和 27%，蒸馏与 LayerDrop 约 6% 和 4%；剪枝达到原始模型 1.38 倍 RTFx，Whisper-small 剪枝达到 3.62 倍，而蒸馏在这些最高组不超过 1.24 倍。Whisper-small 在 50% 时合并与剪枝的 TTFT 降幅分别为 82% 和 85%，其中还包含避免 30 秒填充的节省，归因时应单独区分。

#### 保留位置、音素类别与解释边界

单句保留图进一步显示两种策略在 12 层里删掉了哪些时间位置。下面三行分别是合并、剪枝和 A-ToMe，两列分别是 10% 与 50% 平均稀疏度；横轴为帧序号与秒数，纵向从第 1 层到第 12 层。颜色标出保留的静音、辅音、元音以及已删位置，底部对齐音素和单词，用来检查删除发生在句子哪一段。

![原论文 Figure 3：Audio frame retention across encoder layers in Whisper-small for an English utterance under…](/audio-research-portal/images/papers/2612.43485/figure-3-0f036725dad52d48.png)

*论文图 3：单个英语句子在两种稀疏度下随十二层变化的保留帧与音素、词对齐（原论文 Figure 3）。*

在 10% 时，两种学习策略都到第 8 层才开始压缩，主要删静音并保留元音位置；到 50% 时，前几层先删大部分静音，同时删掉不少辅音，元音相关位置保留更久。以句中的 sheep 为例，合并到末层仍保留与元音对齐的位置，却删掉末端 /p/ 对应位置；A-ToMe 在 10% 已跨层、跨类别地删帧，还会处理静音之外的其他类别。

对英语测试集的逐类别统计给出：非填充帧中静音占 41.8%、辅音占 33.1%、元音占 25.1%。在最后层稀疏度为 60% 的 Whisper-small 检查点，合并删除各类别自身帧的 96.3%、53.4%、24.9%，剪枝为 94.2%、49.1%、37.5%；Qwen3-ASR 在最后层稀疏度为 40% 时，合并为 87.5%、10.7%、4.4%，剪枝为 90.3%、23.0%、8.1%。这些百分比的分母分别为静音、辅音和元音帧数；各类别占全部删除帧的比例是另一统计口径。

静音优先删除符合预期；辅音删除率高于元音，这难以由局部声学变化速度直接解释，因为元音通常变化更慢。原文提出一种可能机制：自注意力在删帧前已把辅音信息分布到其他帧，或者合并表示包含邻近不同音素。该解释仍属假设，每个音素的信息保留量尚待测量；位置保留与音素信息完整、位置删除与信息完全丢失是两组不同问题。与人耳句子识别偏好元音的现象相似只用于类比，听感可懂度仍需独立证据。

### 压缩策略的选择受层间成本与未验证人群约束

#### 结果比较的条件

在统一平均编码器稀疏度下比较，最优策略随稀疏度和指标而变。10% 左右时，剪枝在两种模型上的任务分数最好或接近最好，并给出较低 TTFT；从 20% 起，合并因保留组内贡献，通常给出更低 WER，在更高稀疏度时质量优势扩大。在报告组内，剪枝因最终序列更短而更快；接近相同平均稀疏度时，合并每批编码最多多约 2.5 ms。压缩还改变了延迟结构：层削减保留原始解码输入长度，而帧压缩会同时减少后续编码层和解码端输入，因此 TTFT 与 RTFx 的改善更明显。在 Whisper-small 上，剪枝与合并在所有报告稀疏度上均优于原始模型；Qwen3-ASR 上剪枝与合并在报告稀疏度下的 WER 都高于原始 9.66%，且随压缩率上升差距扩大。需要高吞吐和低延迟时可选择剪枝，高压缩率下更重视识别或翻译质量时可选择合并。

压缩位置也影响速度。剪枝常在一层集中删除大量帧，合并往往从更早层开始；在较高稀疏度下，剪枝到最终层删除的帧比例更大，因此给解码器的序列更短。论文把稀疏惩罚均匀施加到各层，删除位置由训练后涌现。平均稀疏度只统计跨层累计删除比例，属于计算量的近似指标，因为相近平均值的模型可能有不同最终输出长度，而解码器成本受最终长度影响。稀疏惩罚也集中在帧数，编码器、解码器预填充和自回归解码的分段成本仍有待显式建模。

#### 证据边界与复现前提

测量条件如下。TTFT 从音频编码开始计到解码器生成首个输出词元；RTFx 是音频时长与编码及贪心解码总时间之比。两者在单个 NVIDIA H100 GPU、批大小 32 下测量。原始 Whisper 模型处理填充到 30 秒的音频，而剪枝与合并模型只处理非填充帧，所以它们的速度提升包含避免填充的收益。合并的加权平均限制在最近 \(K\) 个活动帧，长组历史会被截断，16 或 8 的窗口在其他语音长度、语言或模型规模下是否足够仍需验证；分块流式、缓存更新或前瞻窗口需要另行设计，这里的时延结果来自整段编码加贪心解码，推广到在线流式条件需要额外验证。

证据覆盖 CoVoST 2 的 4 种语言；Qwen3-ASR 仅做识别，Whisper-small 虽同一模型兼顾识别和 3 种到英语翻译，但压缩位置是否影响其他语言对、噪声、口音、方言或说话风格，现有实验范围之外仍需补充验证。论文自身也指出压缩可能放大不同说话群体差异，并建议补做相关实验。评测限于客观 WER 和 BLEU，人工听测、置信区间、方差或分层失败统计尚缺，因此部署到任意应用仍需要额外评估，单句保留图的结论也需要在全语料上验证。训练使用 5 个轮次，稀疏系数从 0 逐步增至 2，并在小验证集上按目标稀疏度选检查点；随机种子、训练 GPU 型号、显存与能耗尚待披露。

复现状态包括若干已披露与待确认项。论文脚注列出代码地址，链接可达性仍需确认；论文对模型权重和训练数据的作者提供方式也需确认，拿到代码只是完整复现的一步。复现还须遵循 CoVoST 2 的 4 种语言、5 个轮次微调和按目标稀疏度选检查点的协议，并补齐随机种子、训练 GPU 型号、显存、方差与置信区间，以及跨口音和方言的评测。门控温度、偏移和截断窗口已披露，其余配置按原文披露程度保留为空。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：Whisper-small 的 30 秒输入对应 1,500 帧，即 50 帧/秒、20 ms/帧；Qwen3-ASR 无固定输入窗口，帧率未披露。原文未披露采样率、声道数；本方法不是码流编码，无码率。合并只看最近 K=16（Whisper-small）或 K=8（Qwen3-ASR）个活动帧，原文未报前瞻延迟、实时因子或显存。
- **训练与评测数据**：CoVoST 2 的英语、德语、法语、意大利语子集；Whisper-small 联合微调并评测 4 种源语言的自动语音识别及德、法、意到英语翻译，Qwen3-ASR 只评测 4 语言识别。所有压缩方法使用同一训练数据并微调 5 个轮次；数据规模、时长及验证集、测试集样本数原文未披露。
- **算力与训练耗时**：训练使用 2 个 GPU，每设备批大小 128，训练 GPU 型号与显存原文未披露；速度测量在单个 NVIDIA H100 GPU 上以批大小 32 完成。
- **核心超参数与配置**：AdamW，常数学习率 0.000005，权重衰减 0.1，梯度裁剪 1，5 个轮次，稀疏系数 λ 从 0 增至 2；门控偏移 4、温度 0.3、拉伸常数 −0.1 和 1.1；Whisper-small 的 K=16，Qwen3-ASR 的 K=8；隐藏维度和层数分别为 768、12 与 896、18。
- **推理速度与部署开销**：原文称 Whisper-small 240M 参数、Qwen3-ASR 0.6B 参数，未分列可训练参数量或显存。报告 TTFT 与 RTFx；剪枝通常比合并 TTFT 更低、RTFx 更高，合并的编码侧运行平均每批至多多约 2.5 ms。Whisper 的 TTFT 收益包含避免 30 秒填充的节省。
- **开源产物与协议状态**：原文脚注列出代码地址，但链接当前可达性未确认；模型权重与数据是否由作者提供、系统能否直接运行均未见说明。
- **附录与补充材料要点**：附录披露 Hard Concrete 门控参数化、合并递推与滑动窗口，训练和基线配置，稀疏度与任务性能曲线，以及逐语言结果；未见采样率、训练 GPU 型号、方差或置信区间。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.43485v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：把压缩位置放在每层自注意力之后、前馈网络之前，并以累计存活权重和幽灵帧注意力屏蔽对齐训练定长与推理删帧，机制清晰且直接作用于编码器长序列瓶颈。

- 核心优势：在 Whisper-small 50% 稀疏度下，学习式合并 WER 15.10%、BLEU 29.91，优于原模型 16.68%/27.17；在各已报告稀疏度上也优于 A-ToMe 的对应结果。

- 核心优势：在 Qwen3-ASR 40% 稀疏度下实测剪枝 TTFT 106.99 ms、RTFx 412.46，合并 TTFT 147.63 ms、RTFx 351.02，均快于原模型 201.99 ms/299.13；但其剪枝/合并 WER 分别为 13.74%/11.71%，仍高于原模型 9.66%，不能称为无损压缩。

- 主要短板：显示 Qwen3-ASR 40% 稀疏度下合并与剪枝 WER 均高于未压缩原模型，且 10% 稀疏度时剪枝在两个模型的 WER 均略低于合并，说明质量优势并非所有设置都单向成立。

- 主要短板：指出 Whisper-small 压缩模型的 TTFT/RTFx 包含原模型补齐到 30 秒而压缩模型只处理非补齐帧的差异，故测速收益不能全部归因于压缩算法本身。

- 主要短板：表明只验证四种高资源语言和两个模型，缺口音、方言、噪声条件及随机种子、重复方差或置信区间，且当前账本未展示累计存活屏蔽等组件的直接消融。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
