---
title: "Deepfake Speech Detection in German: The Effects of Bona Fide Speech Sources and Synthesis Methods"
date: 2026-12-17
draft: false
tags: [语音伪造检测, 对比学习, 跨语言, 模型比较, 注意力机制]
categories: [论文速递]
description: "该文以 WavLM-Large 分段探测器比较德语真实语音来源与合成方式的影响，并用跨数据集结果说明高排序可分性仍需按数据集选阈值，而降低阈值会以真实语音误报换取向 TTS 漏检的减少。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.25574"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "德语伪造语音检测：真实语音来源、合成方式与判决阈值"
paper_digest_original_title: "Deepfake Speech Detection in German: The Effects of Bona Fide Speech Sources and Synthesis Methods"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.25574v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.25574v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.25574v1.pdf"
paper_digest_version_manifest_sha256: "5b7cb3a9c24749b0bb4871afd911b4384ea9cd4c205b885cfd012d5897eac4fd"
paper_digest_primary_task: "语音伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"setting","id":"setting.cross-lingual","label":"跨语言"},{"facet":"research_focus","id":"research_focus.comparison","label":"模型比较"},{"facet":"method","id":"method.attention","label":"注意力机制"}]
paper_digest_primary_method: "对比学习"
paper_digest_score: 5.3
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "该文以 WavLM-Large 分段探测器比较德语真实语音来源与合成方式的影响，并用跨数据集结果说明高排序可分性仍需按数据集选阈值，而降低阈值会以真实语音误报换取向 TTS 漏检的减少。"
paper_digest_reader_sections: [{"heading":"德语伪造语音检测同时受真实语音来源与合成方法分布差异制约","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"WavLM-Large 分段打分与双损失监督的整体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 秒短语音如何经补零、帧级表示与统计池化走完端到端","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练数据配比、冻结阶段与两类监督权重如何改变模型","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"固定 0.5 阈值下，训练来源与未见过生成器的交互决定可分性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"把判决阈值降到 0.0002 后，跨数据集准确率与生成器类别如何变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"真实语音的任务跨度、方言与噪声条件抬高伪造分数并压缩低阈值安全空间","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"跨语言阈值迁移的失败与可复现边界共同限定结论","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Adéla Skryjová"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Lam Pham"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"David Fischinger"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Martin Boyer"}]
paper_digest_abstract_sha256: "3f9b8c3c1ea5de48cfb835f89cde9bf5c4480e8e719a91c245111e4dadffaffd"
paper_digest_sidecars: {"citation.bib":{"sha256":"9563ef32aa3bdd6b60db90a2267b5fb29da7b3329a23584f9aed62d33674661e","url":"/audio-research-portal/client/papers/2026-12-17/2612-25574/citation.bib"},"citation.json":{"sha256":"6fd02a8f2db17759a29c51622112df11cdd9c45389c0895c8e3e3d14a3146bb6","url":"/audio-research-portal/client/papers/2026-12-17/2612-25574/citation.json"},"citation.ris":{"sha256":"65a933160ec6dde3f327fd0e07bd3576cd5e196481e6f1e28ee74cc70499b3a3","url":"/audio-research-portal/client/papers/2026-12-17/2612-25574/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"08d94cf77a37ef29169ee452091c2827ae0c9a237af26f55f0dcd1228d37406c","url":"/audio-research-portal/client/papers/2026-12-17/2612-25574/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4b541de975ce4e28dc34cebf0b7e6bd8f09eb0114ffff9841d3019a99f08c5fe"
paper_digest_api_reader_plan_sha256: "46f7961a21d57c08924ffa274d46db086b0777bb171dc1392528c540d1607679"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "71aea681e15913fffaa62393612bc3e8008ade82f976db8e123c173034de72a4"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7c66bb3abc01831b5fe592f358aa06f8c09feeff8f9bd388a51f913865e04713"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "24575a6d33e4702a90257103f665d10ff36e76dee846645296b25ae524c55994"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "45998def3494bb7e122967aaf2a75386dc93173f56562c4755411e1b1dabcddd"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 德语伪造语音检测：真实语音来源、合成方式与判决阈值

> 英文题目：*[Deepfake Speech Detection in German: The Effects of Bona Fide Speech Sources and Synthesis Methods](https://arxiv.org/abs/2612.25574v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[注意力机制](/audio-research-portal/papers/?concept=method.attention)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation) → [模型比较](/audio-research-portal/papers/?concept=research_focus.comparison)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**5.3/10** | 创新 5.6/10 | 技术严谨 5.5/10 | 实验充分 6.0/10 | 清晰度 5.6/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 4.5/10 | 工程/实践 4.5/10


## 👥 作者与机构

- Adéla Skryjová：机构信息未能从 arXiv PDF 文本可靠映射
- Lam Pham：机构信息未能从 arXiv PDF 文本可靠映射
- David Fischinger：机构信息未能从 arXiv PDF 文本可靠映射
- Martin Boyer：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 深度伪造语音检测（deepfake speech detection，DSD）要接收一段语音并判断其为真实录音（bona fide）还是伪造语音（spoofed）。德语公开数据集在真实语音来源、录音条件与生成器组合（文本到语音 TTS、语音转换 VC 及两者串联）上并不一致，因此跨数据集使用时同时会遇到类别可分性变化和决策阈值迁移失效。已有研究又多聚焦英语和中文，论文因此考察在德语中固定未见生成器、改变真实语音来源，以及改变判定阈值时检测器表现如何变化。

**核心思路与方法架构：** 作者保留预训练 WavLM-Large 特征提取器、单头注意力统计池化和两层线性多层感知机（MLP），只改变训练语料，得到仅用 ML-DF 的 M1-MLS、仅用 CVoiceFake 的 M2-CV，以及两者联合训练的 M3-MLS&CV。对一条语音，按 4 秒窗口、50% 重叠切分，不足 4 秒补零为单段；WavLM-Large 产生帧级表示，池化层计算注意力加权的均值和标准差并拼接为段向量，分类头输出片段分数，推理时对同一整句的各段分数取平均得到整句分数。训练目标为交叉熵与中心对比损失的加权和：交叉熵作用于分类头对数几率，中心对比损失约束段向量靠近同类动态中心并远离异类中心。前 5 轮更新 WavLM，两项损失权重各为 0.5；后 5 轮冻结 WavLM，权重改为 0.7 和 0.3，并按验证准确率选择检查点。默认比较使用阈值 0.5，随后考察把伪造判定阈值降为 0.0002。

**关键实验与核心代价：** 在两个均由未见 XTTS-v2 生成的测试集上，M1-MLS 对 MLS 来源的准确率为 0.50，对 Common Voice 来源为 0.90，而测试生成器保持相同。M2-CV 在上述两个测试集上的准确率均为 0.51。联合模型 M3-MLS&CV 在 MLS 与 Common Voice 两种来源上的 AUC 分别为 0.99 和 0.98，但在默认阈值 0.5 下的准确率仅为 0.56 和 0.73。把阈值改为 0.0002 后，M3 在德语 SCDF、HQ-MPSD、XMAD-Bench 上的准确率由 0.70、0.61、0.85 提高到 0.96、0.87、0.94。按生成类别计算类别内正确分类比例时，TTS 组由 0.32 升至 0.85，VC 组由 0.98 升至 1.00，真实语音组则由 1.00 降至 0.99，显示漏报减少伴随误报代价。跨语言时，同一阈值使 CVoiceFake 英语的准确率由 0.99 降至 0.89，却使 HQ-MPSD 英语由 0.58 升至 0.88。靠近噪声风扇的录音还会得到更高伪造分数；原文未给出该条件的中位数，只报告低阈值下误报风险上升。

**适用边界与深读导览：** 上述结论限于论文采用的德语训练语料、WavLM-Large 加注意力统计池化与两项损失的检测器，以及所测的数据源和生成器；论文没有报告真实部署时延、未知攻击、外部检测器基线或组件消融。0.0002 的选择依据被写成验证集真实语音的伪造分数分布，但原文未给完整选择公式，也未报告重复运行的不确定性。图 4 标注的三类伪造样本数与表 1、表 4 所述数据集合计不合，原文如此报告，存在字面算术出入，原文未解释；ML-ITW 的生成方法在表 1 标为未说明，却被纳入生成类别分析。深读时应核查训练来源与生成器覆盖是否同时变化、阈值选择是否独立于测试集，以及缺少基线和配置披露对两条主要结论的支持强度。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 德语伪造语音检测同时受真实语音来源与合成方法分布差异制约

德语伪造语音检测把一段语音映射为真实语音或伪造语音及其分数，输出对象是整段语句。文本到语音（TTS）与语音转换（VC）既能改善无障碍朗读和配音，也可制造冒充、诈骗与虚假信息；检测器学习给定数据集中两类语音的差异。原文指出，德语公开基准的真实语音来源和伪造生成方式存在差异，因此跨数据集时会出现两类问题：一是两类本身更难分开，二是即便两类排序可分性尚好，一个数据集上的判决阈值也需要按目标数据重新校准。

#### 真实语音与伪造生成的双重偏移

真实语音来源大致分为两组。LibriSpeech（MLS）、M-AILABS 和 VoxPopuli 偏朗读或有稿正式讲话，其中 MLS 录音长且朗读风格稳定；Common Voice（CV）由志愿者朗读短提示，口音、录音环境与背景噪声变化更大。伪造生成方式则包括 TTS、VC 以及 TTS 后接 VC 的组合。不同生成器产生的伪造分布也随之变化，因此只更换真实语音来源或只更换生成器，都可能改变检测难度与分数位置。

#### 公开德语基准版图

原文梳理了 7 个包含德语语音的公开基准，下表汇总它们的数据规模、真实语音来源与伪造生成方式，是后文选择训练集和跨数据集测试集的依据。

|  | Spoofed No. Dataset Utterances Utterances | Bona fide | Bona fide Source | Spoof Generation Methods |
| --- | --- | --- | --- | --- |
| 1 | SpeechFake [8] 20,000 | 0 | Common | 1 TTS: Edge-TTS |
|  |  |  | Voice [2] |  |
| 2 | SCDF [19] 47,200 | 250 | VoxPopuli [21] | 2 TTS: XTTS-v2, F5-TTS |
|  |  |  |  | 2 VC: OpenVoice v2, |
| DDDM-VC |  |  |  |  |
| 3 | ML-DF [20] 54,000 | 54,000 | Multilingual | 2 TTS: VITS, ZMM-TTS |
|  |  |  | LibriSpeech [16] | 2 VC: LVC-VC, DDDM-VC |
| 4 | HQ-MPSD [10] 8,241 | 8,241 | Multilingual | 1 TTS: XTTS-v2 |
|  |  |  | LibriSpeech [16] |  |
| 5 | CVoiceFake [11] 199,127 | 40,000 | Common | 5 VC: Parallel WaveGAN, |
|  |  |  | Voice [2] | Multi-band MelGAN, Style |
| MelGAN, Griffin–Lim, |  |  |  |  |
| WORLD |  |  |  |  |
| 6 | XMAD-Bench [6] 9,017 | 9,017 | Common | 2 TTS: XTTS-v2, YourTTS |
|  |  |  | Voice [2], | (M-AILABS) |
|  |  |  | M-AILABS [18] | 5 TTS+VC: fairseq VITS + |
| OpenVoice. The four |  |  |  |  |
| M-AILABS pipelines pair |  |  |  |  |
|  |  |  |  | Tacotron2-DDC or VITS |
| with FreeVC or kNN-VC. |  |  |  |  |
| 7 | ML-ITW [9] 356 | 704 | Social media | Generation methods |
|  |  |  | platforms | unspecified |

表中数量结构差异明显：SpeechFake 有 20,000 条伪造语音、真实语音为 0，原文因此将其排除在二分类测试之外；CVoiceFake 的伪造语音达 199,127 条，真实语音 40,000 条；ML-DF、HQ-MPSD 和 XMAD-Bench 的两类数量相等；SCDF 为 250 条真实语音对 47,200 条伪造语音；ML-ITW 有 356 条伪造语音与 704 条真实语音，生成方式一栏写作未说明。生成方式横跨 TTS、VC 与组合方式，这构成后续迁移测试的主要变异源。

因此，原文选 ML-DF 与 CVoiceFake 训练：前者来自 MLS 的干净有声书录音，后者来自 Common Voice 的多说话人、短提示和复杂录音条件。其余基准用于跨数据集测试，SpeechFake 因缺少真实类而只用于观察伪造数据规模。研究重点由此落在真实语音来源、合成方法以及判决阈值这三者如何共同影响泛化。

### WavLM-Large 分段打分与双损失监督的整体流程

#### 主路径与设计增量

输入语音先按 4 s 窗切片，相邻片段 50% 重叠；短于 4 s 的语音补零到 4 s 后作为一个片段。每片送入预训练 WavLM-Large 得到帧级嵌入，再由单头注意统计池化压成片段向量，随后经两层感知机头输出片段分数，最后对所有片段分数求均值得到语句级分数。准确率、F1、受试者工作特征曲线下面积（AUC）与相等错误率（EER）都在语句层面计算，片段仅作为模型处理单位。

相对只做帧表示加分类头的思路，原文保留 WavLM-Large 的预训练通用表示，强调的是单头注意统计池化与交叉熵加中心对比损失的双监督。实验比较 3 种训练数据组合，主干、池化和损失形式固定，观察轴集中在训练数据来源变化带来的差异。原文引用既有比较研究，把 WavLM 视为伪造语音检测中表现较强的预训练模型；本实验的主干对照限于同一种 WavLM-Large。

#### 监督支路与推理支路的区别

下图把主路径、池化后分出的两条训练监督，以及推理阶段的语句分数汇总放在同一流程中；池化嵌入与分类对数几率分别承担不同监督职责。

![原论文 Figure 1：Model architecture and loss functions used during training.](/audio-research-portal/images/papers/2612.25574/figure-1-455e0f6efc417bfe.png)

*论文图 1：WavLM-Large 分段探测流程：帧嵌入经注意统计池化、两层感知机头输出片段分数并汇总为语句分数（原论文 Figure 1）。*

从流程可见，注意统计池化输出的片段向量一路送入两层感知机头产生对数几率并计算交叉熵，另一路直接接受中心对比损失；两路只在训练损失加权求和时汇合。推理沿前向路径完成片段编码、池化、分类头打分和片段平均，中心对比分支只参与训练。训练时交叉熵与中心对比损失按权重相加，测试分数来自分类头；Softmax 把两类对数几率转成概率，片段平均得到语句级伪造概率。

### 1 秒短语音如何经补零、帧级表示与统计池化走完端到端

#### 输入切分与帧级张量

以一段 1 s 的德语真实或伪造语音为例，把时间统一换算为秒，具体采样点数由采样率决定。按原文流程，短于 4 s 的输入补零到 4 s，并作为一个片段送入模型；长于 4 s 的输入则切成 4 s 的片段，相邻片段重叠 50%，也就是共享一半时长。这样，各段输入进入 WavLM-Large 前都具有 4 s 的统一时间跨度；短语音的补零部分也随原片段一起参与后续特征提取，而不会形成额外的片段。

WavLM-Large 对每个 4 s 片段输出帧级嵌入序列，可记为 \((T_f,d_f)\)：\(T_f\) 是该片段包含的帧数，受片段长度和模型内部帧率影响，\(d_f\) 是每一帧向量的维数。该输出仍然是按帧排列的序列，不是每段只有一个类别向量；因此，在进入二分类头之前，必须先从 \(T_f\) 个帧向量中聚合出固定长度表示。帧数 \(T_f\) 与特征维数 \(d_f\) 都不是类别数，也不能直接解释为真实或伪造两类。

#### 池化、分类头与输出位置

单头注意统计池化在 \(T_f\) 个帧位置上学习一组归一化权重，并据此计算加权均值与加权标准差；随后把这两个统计量拼接成一个片段级向量，维数为 \(2d_f\)。加权均值汇总各帧激活的主要成分，加权标准差记录这些帧沿特征维度的离散程度，注意力权重则使与判别更相关的帧占更高比重。该操作把不同片段内可变的帧序列压缩成固定长度向量，使后续线性分类头能够接收每个片段。

两层多层感知机头以片段向量为输入：第一层线性变换后接层归一化、GELU 激活与随机失活，第二层再输出对应真实与伪造两类的对数几率，经 Softmax 换算为两类分数。对于前述 1 s 语音，补零后只有一个片段，片段分数直接成为语句级分数；对于长语音，推理阶段先把所有片段的预测分数取平均，再据此作语句级分类并计算指标。训练时，中心对比损失读取 \(2d_f\) 维池化向量，交叉熵损失读取第二层对数几率，两者作用于不同位置，分别约束嵌入聚集与类别判别边界。

### 训练数据配比、冻结阶段与两类监督权重如何改变模型

#### 3 种训练数据方案

原文用同一架构训练 3 个模型，只改变训练数据来源。下表统计各方案的真实与伪造语句数，计数包含验证集，用于报告各方案的数据规模。

| Model | Training dataset(s) | Speech source | Utterances Bona fide | Utterances Spoof |
| --- | --- | --- | --- | --- |
| M1-MLS | ML-DF | LibriSpeech (MLS) [16] | 54,000 | 54,000 |
| M2-CV | CVoiceFake | Common Voice (CV) [2] | 40,000 | 199,127 |
| M3-MLS&CV | ML-DF + CVoiceFake | LibriSpeech (MLS) [16] & | 94,000 | 253,127 |
|  |  | Common Voice (CV) [2] |  |  |

表中 M1-MLS 来自 ML-DF 的 MLS 朗读语音，真实与伪造各 54,000 条；M2-CV 来自 CVoiceFake，真实 40,000 条、伪造 199,127 条；M3-MLS&CV 合并后为真实 94,000 条、伪造 253,127 条。合并语料中 VC 伪造约占伪造总量的 89%，该分母是合并后的全部 253,127 条伪造样本，TTS 约占其余 11%。这种配比可与后文按生成器类别观察到的错误结构相互参照。

ML-DF 使用作者给出的训练、测试与开发子集；原文把训练子集和测试子集均用于训练，开发子集用于验证，并称划分按说话人分离设计。CVoiceFake 未提供现成划分，原文按标签分层随机留出 10% 作验证。M3 的验证集由 ML-DF 的开发子集与 CVoiceFake 留出的 10% 组成，各模型均用自身训练数据的留出部分选检查点。

#### 两阶段冻结与损失权重

交叉熵 \(L_1\) 作用于第二线性层的对数几率，中心对比损失 \(L_2\) 作用于池化后的片段嵌入，并通过动态更新的两类中心拉近同类嵌入、推远异类嵌入。两者按 \(L=\alpha L_1+\beta L_2\) 加权；该相加只构成训练损失，测试时仅由分类头输出分数。

训练共 10 个轮次，使用 AdamW 与固定学习率 \(10^{-5}\)。前 5 个轮次微调 WavLM-Large 且 \(\alpha=\beta=0.5\)；后 5 个轮次冻结 WavLM-Large，并把权重改为 \(\alpha=0.7\)、\(\beta=0.3\)。原文按 10 个轮次内验证准确率最高的检查点评估。批大小、随机种子、学习率调度、梯度裁剪与训练硬件等复现配置需按作者实现确认。

### 固定 0.5 阈值下，训练来源与未见过生成器的交互决定可分性

#### 测试设置与公平性边界

原文在两个由 XTTS-v2 生成、但真实语音来源不同的测试集上比较 M1-MLS、M2-CV 与 M3-MLS&CV；XTTS-v2 未出现在训练生成器中。两个测试集分别记为 XTTS-v2-MLS 与 XTTS-v2-CV，所用真实语音分别来自 MLS 与 Common Voice。原文报告准确率与 F1 时使用固定阈值 0.5，同时用跨阈值 AUC 和 EER 及其对应阈值衡量排序与平衡点，所有指标在语句级计算。

下列绑定表呈现 M1-MLS 在两个测试集上的固定阈值参照；M2-CV 与 M3-MLS&CV 的原文报告值见下文。

| Model | Test data | Acc↑ | F1↑ | AUC↑ | EER (threshold)↓ |
| --- | --- | --- | --- | --- | --- |
| M1-MLS | XTTS-v2-MLS | 0.50 | 0.02 | 0.76 | 0.30 (6 × 10−5) |
|  | XTTS-v2-CV | 0.90 | 0.89 | 0.99 | 0.05 (1.9 × 10−3) |

M1-MLS 虽用 MLS 真实语音训练，却在 XTTS-v2-CV 上取得准确率 0.90、F1 0.89、AUC 0.99 与 EER 0.05，而在 XTTS-v2-MLS 上只有准确率 0.50、F1 0.02、AUC 0.76 与 EER 0.30；两个括号内相等错误率阈值分别为 \(1.9\times10^{-3}\) 与 \(6\times10^{-5}\)。两个测试集使用同一未见过生成器，差别集中在真实语音来源，因而在此条件下，跨来源测试表现高于同来源测试。

原文还报告 M2-CV 在两个测试集上准确率均为 0.51，F1 为 0.05 与 0.10，AUC 为 0.51 与 0.74，EER 为 0.50 与 0.32，两者 EER 阈值均约 \(4\times10^{-5}\)。M3-MLS&CV 的准确率为 0.56 与 0.73，F1 为 0.21 与 0.62，但 AUC 达 0.99 与 0.98，EER 降至 0.04 与 0.07，两个测试集上的 EER 阈值均为 \(1\times10^{-4}\)。

#### 固定阈值的表象与排序能力

**固定判决阈值 × 相等错误率（EER） × 受试者工作特征曲线下面积（AUC）：** 固定判决阈值，原文用 0.5 与 0.0002，把连续伪造分数转成类别，因此准确率和 F1 会随阈值改变；相等错误率找出假阳性率与假阴性率相等的工作点，并同时报告该点阈值；受试者工作特征曲线下面积衡量跨全部阈值的排序可分性，不保证概率校准，也不决定默认阈值。

固定阈值 0.5 下，M3-MLS&CV 在两个测试集上的准确率与 F1 仍偏低，但 AUC 与 EER 显示两类排序可分性良好。原文据此指出，不少伪造语句的分数低于 0.5，同时高于大多数真实语句；若只把 0.5 当作类别边界，许多低分伪造会被归入真实一侧。判断两类是否可分，应结合阈值相关指标与阈值无关指标；判断部署表现，则要回到阈值下误报与漏报的组合。

### 把判决阈值降到 0.0002 后，跨数据集准确率与生成器类别如何变化

#### 阈值曲线与跨数据集总体表现

M3 在两个 XTTS-v2 测试集的 EER 阈值都为 \(1\times10^{-4}\)，促使原文检查阈值变化对准确率与 F1 的影响。下图左、右子图分别对应 MLS 与 CV 来源的伪造测试集，颜色区分 3 个训练方案，实线与虚线分别给出准确率与 F1。

![原论文 Figure 3：Accuracy and F1 as functions of the decision threshold.](/audio-research-portal/images/papers/2612.25574/figure-2-e78ab4de941ad7b9.png)

*论文图 2：阈值变化下的准确率与 F1：左右子图分别对应 MLS 与 CV 伪造测试集，色线区分 M1、M2、M3（原论文 Figure 3）。*

左子图的 M3 绿色实线在约 \(10^{-4}\) 阈值附近接近 0.95，升至 0.5 附近时已明显回落，绿色虚线 F1 也从低阈值约 0.9 降到 0.5 附近约 0.2；右子图的 M1 蓝色实线与虚线在较宽阈值范围内保持较高，接近 1 才快速下降，M3 绿色曲线随阈值升高逐步回落。各颜色竖直点线标出对应模型的 EER 阈值，灰线是默认阈值 0.5。曲线形态说明 AUC 高与 0.5 处分类好对应不同问题，阈值位置直接改变误报与漏报的组合。

原文据此在 M3 上比较默认 0.5 与较低阈值 \(\tau=0.0002\)，并称降低阈值后在 SCDF、HQ-MPSD 和 XMAD-Bench 三套德语测试集上准确率与 F1 都提高；在 \(\tau\) 下准确率分别为 0.96、0.87、0.94，三套 EER 阈值为 0.0002、0.0001、0.0001，接近所选 \(\tau\)。0.0002 根据验证集上真实语音的伪造概率分布选定；跨数据集结果仍需结合类别构成解释。

#### 类别错误结构与分布证据

为定位降低阈值带来的收益与代价，原文将 SCDF、HQ-MPSD、ML-ITW 与 XMAD-Bench 的测试语句分成真实、TTS、TTS+VC、VC 4 组，并报告两阈值下各组正确分类比例。下表保留完整类别结果；这些比例是各组内部正确率，分母分别为对应类别的样本数，4 组不按相同权重合并。

| Category | Acc↑ | Acc𝜏↑ |
| --- | --- | --- |
| Bona fide | 1.00 | 0.99 |
| TTS | 0.32 | 0.85 |
| TTS+VC | 0.88 | 0.95 |
| VC | 0.98 | 1.00 |

4 组的正确比例变化不同：真实组由 1.00 降至 0.99，TTS 组由 0.32 升至 0.85，TTS+VC 由 0.88 升至 0.95，VC 由 0.98 升至 1.00。TTS 在 0.5 阈值下原本有 0.68 被判成真实，降低阈值后改善 53 个百分点，同时真实语音的误报开始上升；TTS+VC 与 VC 本来已集中于高分，收益较小。原文把这种类别差异与训练中 VC 约占 89% 的伪造样本联系起来；该解释与该数据构成一致，生成器配比的独立因果贡献还需控制实验确认。

**组内正确率 × 宏平均 × 按样本合并：** 组内正确率只回答某一类别中有多少比例判对；若把各类别比例等权相平均，得到的是宏平均；若把全部样本先放在一起按正确数除以总样本数，得到的是按样本合并的结果。原文直接列类别组内正确率，不能把 0.32 到 0.85 的 53 个百分点提升当作总体准确率提升。

下图进一步把 4 组伪造概率画在对数几率刻度上，并用两条竖线比较 0.0002 与 0.5 两个判决阈值；样本数直接写在组名旁。

![原论文 Figure 4：Distributions of predicted spoof probabilities for bona fide speech and three categories of…](/audio-research-portal/images/papers/2612.25574/figure-3-10923d130fda91f1.png)

*论文图 3：不同生成类别的伪造概率分布：TTS 分布更宽并横跨两个候选阈值，TTS+VC 与 VC 集中在接近 1 的区间（原论文 Figure 4）。*

真实语音 \(n=18{,}212\) 的密度集中在 0.0002 左侧；TTS \(n=56{,}080\) 分布横跨低分区与接近 1 的区间，在 0.5 左侧仍有显著质量；TTS+VC \(n=4{,}978\) 与 VC \(n=23{,}799\) 的密度集中在接近 1 处。把阈值从 0.5 左移到 0.0002，主要把低分 TTS 语句转入伪造侧，同时让真实语音分布右尾越过阈值的比例上升，这与类别表的方向一致，代价是更多真实语音误报。

### 真实语音的任务跨度、方言与噪声条件抬高伪造分数并压缩低阈值安全空间

#### 跨来源与任务方言的分数重心

由于 0.0002 接近零，原文进一步用 M3 给多类真实德语语音打分，并以验证集真实语音分布作参照。考察因素包括不同基准来源、RVG1 中的单个数字与句子等任务、3 个方言区，以及 TUDA-De 的干净录音和靠近噪声风扇的录音。

下图 4 个子图分别展示这些条件；前 3 个子图用线性纵轴，第四子图用对数纵轴，红点线标出 0.0002，棕色虚线标出 0.5。

![原论文 Figure 5：Predicted spoof probabilities for bona fide German speech across sources, speaking tasks, dialect…](/audio-research-portal/images/papers/2612.25574/figure-4-e28771c2526087ae.png)

*论文图 4：真实德语语音的伪造分数：跨数据集、任务、方言与噪声条件的箱线分布显示含噪场景整体抬升（原论文 Figure 5）。*

前 3 个子图使用线性纵轴。第一子图里验证集、M-AILABS、ML-ITW 与 VoxPopuli 的箱线中位数都低于红色 0.0002 阈值，箱须也位于该阈值下方；第二子图的单个数字任务上须越过 0.0002，中位数仍在阈值下方，朗读句子与自发语音的箱体更靠近验证集；第三子图 3 个方言区的中位数和箱体位于阈值下方。中位数与上须分别对应组内中心与尾部，这些结果与原文陈述一致：除含噪条件外，各组中位数低于 0.0002。

#### 含噪条件的抬升及代价

第四子图改用对数纵轴，验证集与 TUDA-De 干净录音聚集在约 \(10^{-4}\) 附近，而图中标为 Noisy 的含噪组中位数和箱体明显抬高并越过 0.0002 阈值，分布还跨越多数量级。原文据此指出低阈值下噪声录音更容易被误判为伪造。单个数字任务的尾部越过阈值，其中位数仍低于阈值；含噪组则连中位数也抬高了，两类现象需要分开看。

原文还给出各组规模：RVG1 的单个数字为 20,142 条、朗读句子 54,770 条、自发语音 1,818 条；3 个方言组分别为 33,102、20,564 与 8,152 条；TUDA-De 有 3,072 条干净录音和 1,024 条含噪录音。这些绝对数量是各组自身的样本数，图中箱线按组内分布计算；样本量只影响尾部样本的绝对条数，中位数位置反映条件变化。

降低阈值确实把一部分 TTS 漏检转成了可检出的伪造，但真实语音误报代价并不均匀：在干净、朗读或正式讲话上，真实分数大多压在低阈值以下，而在噪声录音上，整个分布向右移动。因而由验证集分布选出的 0.0002 若部署到含噪或低声质量场景，假阳性风险会上升；这类场景需要另行校准阈值或设计拒识策略，原文的实验止于指出这种分布偏移。

### 跨语言阈值迁移的失败与可复现边界共同限定结论

#### 跨语言结果与阈值选择

原文还在英语、法语、意大利语、中文、西班牙语与罗马尼亚语上评价 M3，各数据集覆盖的语言不同，每种语言随机抽 5,000 条且真实与伪造各半。下列绑定表呈现 CVoiceFake 分组与 EN、FR、IT、CN 四行；ML-DF、HQ-MPSD 与 XMAD-Bench 的结果按下文规律概述。

| Language | Acc↑ | Acc𝜏↑ | F1↑ | F1𝜏↑ | AUC↑ | EER (threshold)↓ |
| --- | --- | --- | --- | --- | --- | --- |
| CVoiceFake |  |  |  |  |  |  |
| EN | 0.99 | 0.89 | 0.99 | 0.90 | 1.00 | 0.01 (0.59) |
| FR | 0.96 | 0.90 | 0.96 | 0.91 | 0.99 | 0.04 (0.07) |
| IT | 0.97 | 0.93 | 0.97 | 0.93 | 1.00 | 0.03 (0.11) |
| CN | 0.98 | 0.85 | 0.98 | 0.87 | 1.00 | 0.02 (0.23) |

在 CVoiceFake 上，阈值从 0.5 改为 \(\tau\) 后，英语准确率由 0.99 降至 0.89，法语由 0.96 降至 0.90，意大利语由 0.97 降至 0.93，中文由 0.98 降至 0.85，F1 也都下降；AUC 仍为 0.99 到 1.00，说明排序仍强。四语种的 EER 阈值在 0.07 到 0.59 之间，远高于 \(\tau=0.0002\)，且与数据集条件相关，阈值选择需要结合语言与数据集。

原文还指出，\(\tau\) 使 HQ-MPSD 与 XMAD-Bench 每个已评语言的准确率提高，却使 CVoiceFake 4 个语言都下降、ML-DF 4 个语言中 3 个下降，意大利语按报告精度不变。同一语言在不同数据集上呈现不同变化，说明语言标签本身不足以选定阈值；比较 EER 阈值与候选阈值的距离，更能解释准确率变化。

#### 证据边界与复现条件

原文的中心结论有两点：训练数据应覆盖不同生成器类型与真实语音来源，以降低分布偏移；推理阈值应在多个数据集上结合 EER 及其对应阈值分析后，再放到未见来源与生成器上考察漏检和误报。证据支持同一 WavLM-Large 架构在不同训练集和阈值下的差异；不同主干、不同池化方式或去掉中心对比损失的独立贡献需要另行消融。原文的实验范围还限于单次训练配置，多随机种子、置信区间和外部检测器对照可作为后续扩展。

训练配比也限制了因果解释。合并语料的伪造样本中 VC 约占 89%，TTS 约占其余 11%；类别表中 TTS 对阈值尤其敏感，可与这种不均衡和分数校准相联系，生成器配比的独立因果贡献还需控制实验确认。ML-ITW 的生成方法一栏写作未说明，进入按生成器类别汇总后增加了归因不确定性。此外，ML-DF 的训练子集与测试子集用于训练、开发子集用于验证；跨数据集测试反映迁移表现，独立同分布性能需另设测试。

复现时需要从作者实现确认的配置包括采样率、通道数、帧移、WavLM-Large 嵌入维度、批大小、训练硬件、参数量、显存与实时因子；分数恰等于阈值时的归类、阈值比较符与 Softmax 温度也会影响边界样本。论文列出基准数据集，检测系统的代码、训练权重、完整推理包与演示的可用状态需按作者资源页逐项核查。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、通道数、帧移、WavLM-Large 帧嵌入维度、码率、前瞻窗口、时延与实时因子（RTF）。做法是把输入语音切成 4 s 片段、相邻片段 50% 重叠；不足 4 s 的语音补零到 4 s 并作为一个片段；推理对各片段预测分数取均值得到语句级分数，原文未说明分数等于阈值时的归类动作及比较符。
- **训练与评测数据**：德语 ML-DF 与 CVoiceFake 的德语子集。计数含验证集：ML-DF 真实 54,000、伪造 54,000；CVoiceFake 真实 40,000、伪造 199,127；合并为真实 94,000、伪造 253,127。ML-DF 原始 train 与 test 用于训练、dev 用于验证，作者称说话人分离；CVoiceFake 分层随机留出 10% 验证，合并模型验证集为 ML-DF dev 加 CVoiceFake 的 10%。
- **算力与训练耗时**：原文未披露 GPU、CPU 或 TPU 型号与数量，也未披露训练步数总耗时、显存、批量大小和能耗；只给出 10 个 epoch 与 AdamW 固定学习率 \(10^{-5}\) 的训练设置。
- **核心超参数与配置**：WavLM-Large 主干，单头注意统计池化，两层感知机头，第一层含 LayerNorm、GELU 与 Dropout，原文未披露 Dropout 比例和隐藏维；AdamW、固定学习率 \(10^{-5}\)、10 个 epoch、批大小未披露；前 5 个 epoch 微调 WavLM 且 \(\alpha=\beta=0.5\)，后 5 个 epoch 冻结 WavLM 且 \(\alpha=0.7\)、\(\beta=0.3\)；以 10 轮内验证准确率最高的检查点为准；默认推理阈值 0.5，另分析 \(\tau=0.0002\)，Softmax 温度未披露。
- **推理速度与部署开销**：原文未披露模型参数量、显存占用、吞吐、单条时延与实时因子。推理先用 WavLM-Large 对每个 4 s 重叠片段前向编码，再池化和两层感知机头打分，最后对各片段预测分数求均值；阈值作用于语句级伪造分数，原文未说明等号归类与比较符。
- **开源产物与协议状态**：作者资源公开状态未说明；论文只列出 ML-DF、CVoiceFake 等公开基准数据集。代码、训练后权重与完整推理包是否可下载，以及系统能否直接运行，均不能由论文确认。
- **附录与补充材料要点**：所给材料未见附录；正文未附更多硬件、批大小、参数量、置信区间或公开资源说明。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：0–5.9 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.25574v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：在固定未见 XTTS-v2 的两个测试集上给出跨 MLS 与 Common Voice 来源的 Acc、AUC、EER 及阈值，M3 的 AUC 为 0.99 和 0.98、EER 为 0.04 和 0.07。

- 核心优势：对 SCDF、HQ-MPSD、XMAD-Bench 同表报告阈值 0.5 与 0.0002 的前后结果，并辅以类别内正确率和跨语言方向差异，呈现低阈值的检出收益与误报代价。

- 主要短板：未与公开 DSD 检测器同指标比较，也无中心对比损失、注意力池化或冻结轮次组件消融；M1、M2、M3 同时改变真实来源、生成器、样本量与录音条件，收益难以分项归因。

- 主要短板：τ=0.0002 的验证集选取缺公式和目标误报率，还出现“结果最好的阈值用于后续实验”的表述，独立选择与测试反馈边界不清，且未报告重复运行不确定性。

- 主要短板：图 4 三类伪造样本数与表 1、表 4 可合计规模不符，生成方法未说明的 ML-ITW 又被纳入类别分析，削弱类别结果的可审计性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
