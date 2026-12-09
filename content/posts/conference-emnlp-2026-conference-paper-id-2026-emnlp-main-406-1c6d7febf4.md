---
title: "BiMTokenizer: Preserving Semantic-Acoustic Balance in Low-Bitrate Speech Tokenization via Bidirectional State-Space Modeling"
date: 2026-12-04
draft: false
description: "针对低码率下语义保留与声学重建相互挤压的问题，BiMTokenizer 以双向状态空间骨干加残差球面利奇量化的单塔结构在约 1.1 kbps 实现重建质量与可懂度领先并在理解任务保持竞争力，代价是离线依赖未来帧与大词表带来的预测负担。"
tags: ["状态空间模型", "向量量化", "语音离散词元化", "口语理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双向状态空间与固定晶格如何守住低码率语义声学平衡"
paper_digest_original_title: "BiMTokenizer: Preserving Semantic-Acoustic Balance in Low-Bitrate Speech Tokenization via Bidirectional State-Space Modeling"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.406"
paper_digest_workbench_source_sha256: "8822f9c68216faa27ffd9ea551d793d492049c9bc2373b90b87868a9bdf60794"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.406/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.406.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音离散词元化"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对低码率下语义保留与声学重建相互挤压的问题，BiMTokenizer 以双向状态空间骨干加残差球面利奇量化的单塔结构在约 1.1 kbps 实现重建质量与可懂度领先并在理解任务保持竞争力，代价是离线依赖未来帧与大词表带来的预测负担。"
paper_digest_reader_sections: [{"heading":"低码率下语义与声学难以兼顾的单塔困境","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单塔编码量化解码主链与训练期语义分支","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双向状态空间骨干与残差球面利奇瓶颈","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"干净与含噪重建领先及跨任务泛化的证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"整机效率与骨干量化器的受控替换","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"离线假设与大词表代价下的复现选型","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Wuhan University of Technology, Wuhan, China"],"name":"Xin Zhang"},{"affiliations":["Wuhan University of Technology, Wuhan, China"],"name":"Lin Li"},{"affiliations":["Wuhan University of Technology, Wuhan, China"],"name":"Chuanbo Liu"},{"affiliations":["NEC Laboratories Asia Pacific, Singapore","NEC Corporation, Japan"],"name":"Jianquan Liu"},{"affiliations":["The Hong Kong Polytechnic University, Hong Kong"],"name":"Kong Aik Lee"}]
paper_digest_abstract_sha256: "20411b137d31f13e41652fad9e1bf68af0bd829505e8bcf076f6e48a1a387108"
paper_digest_sidecars: {"citation.bib":{"sha256":"d1e83b54503403509904937f94073a00c5448d1ad4fa97253ac11649b7b4c3b4","url":"/audio-research-portal/client/papers/2026-12-04/conference-1c6d7febf458b2f53f20777d/citation.bib"},"citation.json":{"sha256":"2db8c16b21b168c40ac0efc10bf8a2151fe1a7809e662cf0c2f305fbd9c35cd8","url":"/audio-research-portal/client/papers/2026-12-04/conference-1c6d7febf458b2f53f20777d/citation.json"},"citation.ris":{"sha256":"3dbbb9a98093976999e3d0d5f426d4386aa058e14881856582de049ac1223058","url":"/audio-research-portal/client/papers/2026-12-04/conference-1c6d7febf458b2f53f20777d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1566e71a5cb965fa79eecc5ae9951f7544932201b3d469862406be2fd18c302a","url":"/audio-research-portal/client/papers/2026-12-04/conference-1c6d7febf458b2f53f20777d/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.406"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.406"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.406"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.406/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.406.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8f339cc53e6f07abc36fe280dd0cbc123db868e3efaefccb2cc11ed0ae72d24d"
paper_digest_api_reader_plan_sha256: "e05bab90d63e4470861ad03be6425acce1801508b6c5687fc4ff96e08444c3fc"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5c903ba42f6cc69efdd8230c66eb3524a5fc9d5327bb258a82646abaa7542650"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "75753ac5b6741a76d48ec44ac27bc85ed30269cb03b4c5b3914524556c1c7128"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "612dc38dc778eca891b515ed7e8df6094741cc1133e2581f6f3f7191c016d4dc"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "46f840eaa7480c4bdfab11e51914a6f75b3254dbb1aabd8ecd3a0fc9981d8572"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"method","id":"method.vector-quantization","label":"向量量化"},{"facet":"task","id":"task.speech-tokenizer","label":"语音离散词元化"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "状态空间模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 双向状态空间与固定晶格如何守住低码率语义声学平衡

> 英文题目：*BiMTokenizer: Preserving Semantic-Acoustic Balance in Low-Bitrate Speech Tokenization via Bidirectional State-Space Modeling*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.406`
> DOI：`10.18653/v1/2026.emnlp-main.406`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.406/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.406.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)；[向量量化](/audio-research-portal/papers/?concept=method.vector-quantization)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 6.4/10 | 工程/实践 7.4/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xin Zhang：Wuhan University of Technology, Wuhan, China
- Lin Li：Wuhan University of Technology, Wuhan, China
- Chuanbo Liu：Wuhan University of Technology, Wuhan, China
- Jianquan Liu：NEC Laboratories Asia Pacific, Singapore；NEC Corporation, Japan
- Kong Aik Lee：The Hong Kong Polytechnic University, Hong Kong

## 📌 核心摘要

**问题与瓶颈：** 语音词元器需将连续语音波形压缩为可供大语言模型自回归建模的离散词元，要求在约 1.10 kbps 低码率下同时保留声学保真度与语义可理解性。早期单塔路线将语义蒸馏与残差向量量化塞入同一瓶颈，在激进压缩下出现可懂度与音质同步退化，Mimi 等原生 1.10 kbps 设计仍只取得中等语义声学平衡。近期双塔或 X 形路线以独立语义编码器加声学编码器缓解竞争，但带来参数与计算开销大幅增长。本文追问单塔是否真正穷尽，认为瓶颈在于共享时序骨干的上下文建模不足与可学习码本在低码率下的坍缩。

**核心思路与方法架构：** 与最接近的单塔基线相比，本文保留单塔编码器量化器解码器单流，仅将骨干替换为双向状态空间模型并将量化器替换为固定几何的残差球面 Leech 量化。以 1 秒 16 kHz 输入为例，波形经 25 ms 窗 10 ms 跳变为 80 维 100 Hz 梅尔谱，经两层卷积降至 50 Hz 768 维序列，送入 8 层外部双向 Mamba 块同时整合过去与未来上下文，再经下采样至 12.5 Hz 128 维隐序列。每帧用 5 层 RSLQ 量化，每词元承载约 17.58 比特，总码率约为 5 × 12.5 × 17.58 ≈ 1.10 kbps，其中第 1 层对齐语义而后 4 层编码声学残差。训练时冻结的 Whisper-small 或 SenseVoice-small 教师仅提供余弦蒸馏与重建对齐损失，推理时教师与投影分支完全移除，剩余离线单流编解码加 Vocos 声码器合成波形。

**关键实验与核心代价：** 在 LibriSpeech test-clean 上，BiMTokenizer-Whisper 的 SIM（说话人相似度）为 0.87，高于 XY-Tokenizer 的 0.85，STOI（短时客观可懂度）为 0.95，高于 BigCodec 的 0.94，PESQ-NB（窄带感知语音质量）为 3.56，高于 SimWhisper-Codec 的 3.29，PESQ-WB（宽带感知语音质量）为 3.03，高于 SenseVoice 变体的 2.85，UTMOS 为 4.21，高于 XCodec2.0 的 4.13，ViSQOL 为 4.33，仅次于 SenseVoice 变体的 4.34，WER（词错率）为 2.44%，低于 DualCodec 与 XY-Tokenizer 的 2.46%，真值 WER 为 2.16%。语义表示在 ARCH 语音域平均准确率为 45.91%，高于单塔外最强双塔 XY-Tokenizer 的 44.70%，SLURP 为 18.48，AudioMNIST 为 98.02，均为编解码器中最优。代价方面，无语义监督消融显示将双向 Mamba 换为双向自注意力会使 WER 从 2.55% 升至 4.15%，PESQ 从 3.56 / 2.99 降至 3.28 / 2.77，而 RSLQ 换为 GroupFSQ 或 RVQ 均一致退化。效率上单塔总 MACs 为 14.82G，低于 DualCodec 的 40.98G 与 XY-Tokenizer 的 82.02G，总 RTF（实时因子）为 0.007。全部听感证据来自 UTMOS 与 ViSQOL 等神经代理指标，论文未提供人工 MOS 或 CMOS 听测。

**适用边界与深读导览：** 结论成立前提为 16 kHz 英语朗读语音的离线整句编码，依赖未来帧的双向结构不支持低延迟流式，训练仅用 960 小时 LibriSpeech，在 Mandarin 等未见语言上说话人相似度略低于含 Mandarin 训练的 XY-Tokenizer。固定 196560 条目的大词表虽避免码本坍缩，但增大自回归 TTS 的预测空间。欲复核双向块公式、RSLQ 投影归一化与残差链、语义损失权重取舍及长度扩展效率曲线，可查阅下文方法与实验章节对应公式与附录表。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ZhangXinWhut/BiMTokenizer> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://github.com/ZhangXinWhut/BiMTokenizer> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 低码率下语义与声学难以兼顾的单塔困境

#### 离线矛盾与路线分野

语音大模型需要把连续波形变成离散符号，才能沿用文本模型的自回归建模。语义符号多来自自监督或监督语音模型，能保留语言内容却丢失说话人、韵律与细粒度声学细节。声学符号多来自重建导向的神经音频编解码，能高保真还原波形却与文本空间对齐较弱。理想编解码应同时支撑理解与重建，但在低码率预算下两者相互挤压，这一矛盾构成近年低码率语音符号化研究的主线。

早期工作多沿单塔路线探索。SpeechTokenizer 把 HuBERT 特征蒸馏进残差向量量化的第一层，Mimi 把 WavLM 蒸馏进分裂残差量化的语义层而其余层负责声学残差，SimWhisper-Codec 则冻结简化版 Whisper 编码器而不再引入外部语义监督。这类设计推理简洁，但在本文设定的低码率区间平衡能力有限。前者原本面向更高码率，激进压缩后退化明显，后者虽原生面向约 1.1 kbps，语义与声学兼顾仍只达到中等水平。

近期研究转向双塔结构，以独立编码器或独立码流解耦语义与声学建模。X-Codec 与 X-Codec2.0、DualCodec、XY-Tokenizer 与 SAC 均属此列，通过预训练语义编码器搭配声学编码器再在量化前融合特征。这类结构提升了低码率下的语义保留，但参数量与优化复杂度明显上升。以 XY-Tokenizer 的 520M 参数与 DualCodec 的 664M 参数为例，其体量远超单塔编解码。问题在于单塔路线是否真正走尽还是其共享骨干与共享瓶颈仍有未被充分挖掘的潜力。

#### 共享骨干与瓶颈分工

BiMTokenizer 对后一种判断给出肯定回答。它保留单塔编码器量化器解码器主链重点升级共享时间骨干与共享量化瓶颈。骨干采用双向状态空间模型使每一帧同时获得过去与未来上下文为重建提供长时时间依据。瓶颈采用残差球面利奇量化以固定高容量晶格码本在单符号流内容纳语义与声学信息从构造上避开可学习码本的坍缩。训练期引入冻结语义教师提供余弦蒸馏与重建对齐推理期仅保留单路 12.5 Hz 离散流在约 1.1 kbps 下以 253M 参数实现更优重建与最低词错误率并在下游理解任务保持竞争力。

编码器先把 16 kHz 波形转为 80 通道梅尔谱窗长 25 ms、帧移 10 ms 两层卷积把 100 Hz 降至 50 Hz 再经 8 个双向 Mamba 块建模长时依赖。轻量下采样把相邻 4 帧沿通道堆叠并映射为 128 维隐序列得到 12.5 Hz 待量化表示。该模块沿用权重归一化投影与多膨胀残差卷积上采样端镜像恢复。解码端先把量化隐变量映射回高维并拆帧恢复 50 Hz 再经镜像双向块与转置卷积重建梅尔谱最后由 Vocos 声码器合成波形。冻结语义教师只在训练期提供监督推理期自动移除而仅剩单路离散流。

量化瓶颈把第一层分配给语义建模并接受蒸馏其余四层构成残差声学链逐层量化残差并相减后累加还原。每层码本固定为 196,560 条利奇晶格最小向量对应每符号约 17.58 比特 5 层在 12.5 Hz 下约为 1.10 kbps。固定几何分布均匀而容量充足从构造上避开可学习码本坍缩使单流同时容纳语言内容与说话人韵律细节。最近码字分配经直通估计回传梯度仅学习投影层与尺度参数。训练组合多尺度梅尔重建、最小二乘生成对抗与特征匹配及两项语义目标不设码本损失与承诺损失。

### 单塔编码量化解码主链与训练期语义分支

整体为端到端单阶段生成对抗训练的神经语音编解码。输入先重采样至 16 kHz 并转为 80 通道梅尔谱窗长 25 ms 跳长 10 ms 对应 100 Hz 帧率。可训练编码器沿用类 Whisper 卷积前端两层核长 3 的一维卷积把维度投至 768 并把帧率降至 50 Hz 随后经过 8 个双向 Mamba 块再经轻量下采样堆叠至 12.5 Hz 进入量化。量化表示经上采样恢复至 50 Hz 再经镜像解码器与转置卷积重建梅尔谱最后由联合训练的 Vocos 声码器合成 16 kHz 波形判别器采用多周期与多尺度短时傅里叶变换两类结构。

为一次看清训练与推理的完整分合建议按三层阅读总览图。上方浅蓝为语义监督区左右各有一个带雪花标记的冻结语义编码器中间经重建对齐与余弦相似与下方声学主链相连。中间浅黄为声学编解码区从左至右依次为波形梅尔谱、卷积与 Mamba 编码、下采样、残差球面利奇量化、上采样、Mamba 解码与 Vocos 合成下方另有判别器参与声学重建。左下为双向块内归一化与外部双向 Mamba 及门控非线性的两次残差相加黑色实线为仅推理通路蓝黄虚线为仅训练通路。

[![原论文 Figure 2：Overview of BiMTokenizer.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2125517972ee/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2125517972ee/figure-2.png)

*论文图 2：单塔编解码与训练期语义监督汇合的完整链路（原论文 Figure 2）。*

图面显示左侧原始波形 X 与梅尔谱先进入声学编码同时上方同一波形经另一路梅尔谱进入冻结语义编码器得到目标特征。右侧重建波形经梅尔谱与右侧冻结编码器得到对照特征两侧特征在中间重建对齐框汇合。下方声学主链中编码输出先依次经过多个球面量化级每级输出一路相加形成各级累加量同时残差相减送入下一级首级经线性映射向上与余弦相似相连。量化输出经上采样与 Mamba 解码恢复梅尔谱再经 Vocos 得到可听波形黄色虚线把原始与重建波形同时送入判别器。左下细节显示输入先经归一化与外部双向 Mamba 相加再经归一化与门控非线性相加输出。

关键冻结边界在于语义教师、轻量映射与对齐通路只在训练出现推理时全部移除声学编解码独立运行并输出单路 12.5 Hz 符号流。设计面向离线非流式场景编码时整句可见双向结构必须借助未来帧因此无法直接用于低延迟流式需要因果或分块变体。由于量化码本固定目标中不含码本损失、承诺损失或熵正则梯度经直通估计回传至投影与缩放参数判别器与特征匹配稳定对抗训练。

### 双向状态空间骨干与残差球面利奇瓶颈

#### 双向状态空间骨干的时序归纳偏置

语音沿时间连续演化重建既需长程结构也需局部瞬态。选择性状态空间模型以结构化时序递推刻画此类局部相关信号具有线性时间复杂度与依赖内容成对匹配的注意力形成对照。BiMTokenizer 采用外部双向 Mamba 层每块遵循预归一化残差形式先将输入与其时间翻转分别送入两路独立输入输出投影的 Mamba 分支再逐元相加随后叠加逐帧门控非线性以补充语义对齐所需的表达能力。编码器与解码器各堆叠 8 块隐维度 768 状态维度 16 卷积宽 4 扩展因子 2 前馈 1,536 维相对单向与内融合双向变体在语音任务上更快更强。

#### 固定晶格量化的语义声学分工

以 1 秒 16 kHz 输入为例波形含 16,000 个采样经 10 ms 跳长得到 100 帧 80 通道梅尔谱形状约为 100 × 80。两层卷积前端输出 50 帧 768 维序列 8 个双向块保持该形状下采样把相邻 4 帧沿通道堆叠并映射至 128 维得到约 12.5 帧 128 维隐序列 1 秒对应 12 至 13 帧。上采样把 128 维映射回 768 × 4 通道并解堆叠至 50 帧再经 8 个双向块与两层转置卷积恢复梅尔谱 Vocos 以 12 层、隐 512、中间 4,096、傅里叶点数 640、跳长 160 合成波形。下采样与上采样均用权重归一化一维投影加扩张 1、3、9 的残差卷积不用注意力投影。

为理解固定码本是否被有效利用可先看验证期码本行为曲线的版式。左子图为码本使用率纵轴 0.0 至 0.8 右子图为归一化熵纵轴 0.7 至 1.0 横轴均为训练步 0 至 1,000k。5 条曲线分别为语义层与声学一至四层终点以圆圈标出蓝色语义曲线明显偏低而其余四色偏高纵轴范围不同不可直接跨图比高低。

[![原论文 Figure 5：Validation codebook behavior of the five RSLQ levels.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2125517972ee/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2125517972ee/figure-5.png)

*论文图 5：五层固定码本使用率与归一化熵的训练曲线（原论文 Figure 5）。*

图面显示训练收敛后语义层使用率约 0.27 归一化熵约 0.81 声学第一层使用率约 0.74、熵约 0.94 其余三层使用率约 0.80 至 0.81、熵约 0.95 至 0.96 全程稳定无坍缩。语义层受蒸馏约束集中于语言相关晶格区域因而分布更集中而非均匀铺满。声学残差层广泛占用固定晶格以承载说话人、韵律与细节印证了首层语义其余层残差的分工。固定利奇晶格取 24 维单位超球上 196,560 个最小向量每符号约 17.58 比特 5 层 12.5 Hz 下约 1.1 kbps 从构造上避开可学习码本的利用不足。

残差链把首层并行量化记为语义输出并接受帧级余弦蒸馏其余四层对残差逐级量化求和重建。每层先经可学习下投影至 24 维并归一化至单位超球以最大内积选码再经上投影与可学习缩放返回梯度经直通估计回传码本本身固定不学。Whisper-small 教师为 50 Hz 特征映射先把 12.5 Hz 语义序列线性上采样至 50 Hz 再对齐 SenseVoice-small 教师经插值至 12.5 Hz 瓶颈分辨率后以单线性层映射。另对合成音频抽取冻结识别特征施加平均绝对误差重建对齐最终权重取语义 15 与对齐 1 的折中。

### 干净与含噪重建领先及跨任务泛化的证据

评测分重建与表示两视角。重建在 LibriSpeech test-clean 上报告码本规模、码率、帧率、量化器数、是否单塔与参数量指标含可懂度 STOI （短时客观可懂度）与 WER （词错误率经 HuBERT 识别得到）质量含窄带与宽带 PESQ （语音质量感知评价）、UTMOS （平均意见分神经预测）与 ViSQOL （感知质量客观评价）以及说话人相似度 SIM （余弦相似度）。对比覆盖 0.8 kbps 至 1.5 kbps 的重建导向、单塔语义感知与双塔分支 3 类编解码离线与因果条件在公平性上需留意。表示在 ARCH 语音域四任务上把量化表示时间平均池化后接线性分类另以自监督与教师作为参照生成在 Seed-TTS-Eval 英中文集上报告 WER、SIM 与 UTMOS 全程无人工听测只有神经代理与客观指标且未报告方差。

#### 重建质量与可懂度的主对比

为从听感之外理解重建差异先看梅尔谱重建对比的版式。上排五列为整体谱下排为中间蓝色框选区域的局部放大列标签自左至右依次为原始音频、Mimi、SpeechTokenizer、XY-Tokenizer 与本工作。阅读时先对齐上下两排的对应关系再比较放大框内谐波条纹的锐利程度与过渡是否平滑。

[![原论文 Figure 3：Mel-spectrogram reconstructions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2125517972ee/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2125517972ee/figure-3.png)

*论文图 3：梅尔谱重建对比与局部谐波放大的定性证据（原论文 Figure 3）。*

图面显示 Mimi 与 SpeechTokenizer 能恢复主能量区但丢失部分窄带谐波放大框内纹理相对模糊。XY-Tokenizer 保留更多整体结构但局部过渡仍显平滑。本工作最右列保留更锐利的谐波带与更清晰的过渡在五列中最接近最左原始列。该定性证据与 PESQ 与 UTMOS 增益方向一致但不能代替人工听测结论需结合客观指标一起阅读。

#### 生成与理解任务的跨任务表现

下表为原文表 3 的完整呈现共 13 行 4 列列为模型、WER 百分比、SIM 与 UTMOS 行分英文与中文两组各含 Llasa 三档、Spark-TTS 与本工作。需注意本工作生成用变体为重训的语音合成导向版本原球面晶格码本每层子采样至 2,048 条共 8 层一语义七声学每层 11 比特在 12.5 Hz 下仍约 1,100 bps。语言模型骨干为 Qwen3-0.6B 在 VoxBox 数据上以每步 131,072 符号预算训练 400k 步最高学习率 2×10^-4 推理时以提示文本、参考语音与目标文本为条件自回归生成目标符号再经解码器成波。

| Model | WER(%)↓ | SIM↑ | UTMOS↑ |
| --- | --- | --- | --- |
| Seed-TTS test-en |  |  |  |
| Llasa-1B-80k | 3.71 | 0.54 | 4.06 |
| Llasa-1B-160k | 3.60 | 0.56 | 4.05 |
| Llasa-1B-250k | 2.99 | 0.57 | 4.07 |
| Spark-TTS | 1.98 | 0.58 | 3.94 |
| Ours | 1.87 | 0.59 | 4.11 |
| Seed-TTS test-zh |  |  |  |
| Llasa-1B-80k | 2.69 | 0.65 | 3.27 |
| Llasa-1B-160k | 2.22 | 0.66 | 3.28 |
| Llasa-1B-250k | 1.89 | 0.67 | 3.28 |
| Spark-TTS | 1.20 | 0.67 | 3.27 |
| Ours | 1.72 | 0.65 | 3.30 |

英文组中本工作以 1.87% WER、0.59 SIM 与 4.11 UTMOS 在展示的英文五行中同时最优优于 Spark-TTS 的 1.98%、0.58 与 3.94 以及 Llasa 系列更高词错误率。中文组中本工作为 1.72%、0.65 与 3.30 其中 UTMOS 最优但 WER 以 Spark-TTS 的 1.20% 更低 SIM 以 0.67 持平最高者为 Llasa-250k 与 Spark-TTS 故不可笼统称中文组全面最优。重建主对比方面原文表 1 报告 Whisper 变体 SIM 0.87、STOI 0.95、PESQ 窄带 3.56、宽带 3.03、UTMOS 4.21 与 WER 2.44% 最优 SenseVoice 变体 ViSQOL 4.34 最优。ARCH 上 SenseVoice 平均 45.91% 超过 XY-Tokenizer 约 1.21 个百分点并在语言相关任务领先 Whisper 在情感任务领先含噪与分布外趋势一致但中文说话人相似度仍以 XY-Tokenizer 0.88 略高于本工作 0.85。

### 整机效率与骨干量化器的受控替换

#### 整机开销与编码解码分担

整机效率按 1 秒输入在单张 H100 上以批量 1 测量乘加运算量与实时系数互补，前者衡量算术复杂度，后者含硬件与算子实现影响。BiMTokenizer 参数为 253M，编码乘加运算量为 4.79G、实时系数为 0.004，解码乘加运算量为 10.03G、实时系数为 0.003，总计为 14.82G 与 0.007。其中 DualCodec 参数为 664M，编码为 31.83G 与 0.015，解码为 9.15G 与 0.004，总计为 40.98G 与 0.019。XY-Tokenizer 参数为 520M，编码为 63.59G 与 0.005，解码为 18.43G 与 0.002，总计为 82.02G 与 0.007。相对后两者，乘加运算总量分别减少约 63.8% 与约 81.9%，编码侧优势尤其利于大规模语料符号化，总实时系数与 XY-Tokenizer 持平并远低于 DualCodec。

#### 随长度变化的骨干对照

为隔离骨干本身的贡献，对照实验固定卷积前端、上下采样、量化瓶颈、解码器与声码器，仅把双向 Mamba 块换成带旋转位置编码的双向注意力块。阅读时先看上子图乘加运算随秒数变化，再看下子图实时系数随秒数变化，横轴均为 5 秒、20 秒、40 秒、80 秒、160 秒与 320 秒，橙三角为外部双向 Mamba，蓝圆为注意力，短序列与长序列趋势相反，需分段阅读。

[![原论文 Figure 4：Length-scaling comparison between the BiMamba backbone and the bidirectional Transformer…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2125517972ee/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/2125517972ee/figure-4.png)

*论文图 4：双向状态空间与注意力随音频长度的开销变化（原论文 Figure 4）。*

上子图显示 5 秒处橙色约 38G/s 至约 39G/s，高于蓝色约 14G/s 至约 15G/s，20 秒处两者分别约 17G/s 与约 16G/s 而接近交叉，40 秒后橙色约 13G/s 而低于蓝色约 18G/s，80 秒约 12G/s 对约 21G/s，160 秒约 11G/s 对约 29G/s，320 秒约 10G/s 对约 43G/s，蓝色陡增而橙色趋平。下子图 5 秒橙色约 0.0098，高于蓝色约 0.0049，20 秒约 0.0025 对约 0.0019，40 秒约 0.0014 对约 0.0015 而交叉，其后橙色持续更低，至 320 秒约 0.0006 对约 0.0028。结论仅在长序列成立，短序列因固定开销反而更高，不可忽略例外而称全面占优，长音频与批量符号化更适合该骨干。

去除语义监督的核心设计块在相同约 1.1 kbps 下比较，双向 Mamba 加残差球面利奇量化在每项重建指标最强。仅把骨干换成双向注意力，WER 从 2.55% 升至 4.15%，PESQ 从 3.56 与 2.99 降至 3.28 与 2.77。把量化换成 8 组分组有限标量量化或 8 层每层 2,048 条的残差向量量化，SIM、UTMOS、PESQ 与 WER 一致变差。教师权重扫描显示，SenseVoice 教师下语义权重为 15 时加入重建对齐，WER 从 2.58% 降至 2.53%，音频数字识别准确率从 97.79% 升至 98.02%。语义权重增至 20 时 SLURP 准确率继续走高，但 SIM 与 PESQ 回落。Whisper 教师下语义权重从 5 增至 15 时重建与理解同步改善，增至 20 时 UTMOS 与 WER 略有回落，最终两变体均取语义权重 15 与对齐权重 1 的折中。

### 离线假设与大词表代价下的复现选型

#### 适用边界与证据限定

方法假设离线整句可见双向结构依赖未来帧无法直接移植到低延迟流式。当前编解码为卷积与 Mamba 混合的异构结构尚未实现全 Mamba 同构附录亦指出这是未来方向。固定码本单层 196,560 条提供大容量与良好分离但自回归语音合成的预测空间随之扩大低频符号需要更多数据与模型容量才能学稳容量与可预测性的矛盾仍需进一步研究。训练仅见英文朗读中文等未见语言的说话人特性与内容风格天然处于分布外。

证据边界同样明确。全文只有 STOI、PESQ、UTMOS、ViSQOL、WER 与 SIM 等客观与神经代理指标未设人工平均意见分或成对比较听测代理与人耳感知可能背离且未报告多次运行的方差。含噪集上原始音频 UTMOS 从 4.09 降至 3.50、WER 从 2.16% 升至 4.59% 各模型 PESQ 与可懂度同步下降本工作虽保持领先但绝对值仍明显低于干净集。分布外中文集上说话人相似度以 XY-Tokenizer 的 0.88 高于本工作的 0.85 差距虽小却与该对照见过中文训练数据有关中文生成词错误率亦以 Spark-TTS 更低说明跨语言泛化并非无代价。

语义评测沿用语音域基准覆盖情感识别、意图分类与数字识别量化表示经时域平均池化后接线性分类器冻结语音识别编码器只作上限参考而不列为对照。教师帧率差异塑造监督交互 50 Hz 稠密监督利于重建与可懂度更贴近 12.5 Hz 瓶颈的低帧率特征则利于语义迁移两变体在重建与理解上的互补正源于此。重建对齐进一步约束解码输出保留语义而非仅约束瓶颈表示。残差声学层保持高利用率与高熵语义层分布更集中而稳定体现分工设计。

#### 训练执行与工程取舍

复现核对上作者代码与模型权重当前可用官方链接可达说明文档部分完整并覆盖安装与推理训练评测所用 LibriSpeech 与 ARCH 及 Seed-TTS-Eval 均为公开资源生成重训所用 Emilia 与 VoxBox 及 Qwen3 骨干亦有公开来源关键超参与损失权重在正文与附录均有交代。按说明可运行推理流程是否支持一键端到端重训未明确复现时需核对环境与脚本覆盖范围。工程选型上若为离线批量符号化或长音频重建单塔双向骨干编码开销低且随长度扩展平缓可优先考虑本路线。若需流式低延迟则应选择因果或分块变体而非直接部署双向版本。大词表部署前应评估预测端数据量与容量避免低频符号欠拟合。

原文未提供可交互试听页定性判断可回到梅尔谱对比的描述性证据。Mimi 与 SpeechTokenizer 能恢复主能量区但丢失部分窄带谐波 XY-Tokenizer 保留更多结构但局部过渡仍显平滑本工作保留更锐利的谐波带与更清晰的过渡而更接近原始。建议复现时固定同一语句分别生成各对照波形后盲听对比可懂度与自然度重点关注塞音爆破与高频谐波是否发闷而不以单一 UTMOS 数值代替人耳结论。

训练采用全量朗读语料 960 小时随机裁取 2 秒片段单阶段优化 1,000,000 步在 2 张 NVIDIA H100 GPU 上有效批量 128 优化器经 30,000 步预热后余弦退火初始学习率 1×10^-4 衰减至零。教师特征离线预存其中高帧率教师特征直接存储低帧率教师特征插值至 12.5 Hz 后再参与蒸馏语义蒸馏权重 15、对齐权重 1、重建权重 15、对抗与特征匹配权重各为 1。编码开销 4.79G MACs 解码开销 10.03G MACs 总计 14.82G MACs 实时率（RTF）为 0.007 随长度增长保持平缓解决码负担亦可控。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入 16 kHz 波形转 80 通道梅尔谱，窗 25 ms 跳 10 ms，编码前端 100 Hz 降至 50 Hz，下采样至 12.5 Hz，每帧 5 枚符号，码率约 1.1 kbps，离线整句可见，1 秒输入总量 14.82G 乘加运算与 0.007 实时系数
- **训练与评测数据**：训练用 LibriSpeech 全量 960 小时 16 kHz 英文朗读，随机裁 2 秒片段，评测用 test-clean 与 test-other，语义理解用 ARCH 语音域四任务，分布外用 Seed-TTS-Eval 英文与中文，生成重训用 Emilia 英 46.8K 小时加中文 49.9K 小时与 VoxBox 数据
- **算力与训练耗时**：单阶段训练 1,000,000 步在 2 张 H100 GPU 上，每卡批量 64，有效批量 128，单卡批量 1 测量 1 秒输入开销，骨干对照固定其余模块测量 5 秒至 320 秒
- **核心超参数与配置**：AdamW 优化，一阶矩 0.8 二阶矩 0.9 权重衰减 0.01，余弦退火初值 1×10^-4 经 30k 步热身衰减至 0，损失权重语义 15 对齐 1 重建 15 对抗 1 特征 1，8 个双向块隐 768 状态 16，5 层固定码本每层 196,560 条
- **推理速度与部署开销**：编码 4.79G 乘加运算与 0.004 实时系数，解码 10.03G 与 0.003，总计 14.82G 与 0.007，参数 253M，相对双塔减少约 63.8% 与 81.9%，长序列更省而短序列固定开销略高
- **开源产物与协议状态**：作者代码与模型权重已公开，可经官方链接获取，说明文档部分完整，覆盖安装与推理，训练评测所用语料均为公开资源
- **附录与补充材料要点**：附录给出编码器上下采样解码器与声码器细节，固定码本使用率与熵曲线，损失与判别器说明，含噪与分布外重建对比，效率测量与消融权重扫描，局限含大词表离线与异构结构

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 8.0/10 | 可复现 6.4/10 | 工程/实践 7.4/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.406`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.406/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.406.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.406`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在LibriSpeech test-clean上Whisper变体以SIM0.87、PESQ-NB3.56、WER2.44%等多项指标取得低码率编解码器最优并超越双塔基线。

- 核心优势：无语义监督下直接消融显示BiMamba相对双向自注意力将WER从4.15%降至2.55%，RSLQ一致优于GroupFSQ与RVQ。

- 核心优势：单塔总MACs14.82G与总RTF0.007经单张H100实测，较DualCodec降低63.8%较XY-Tokenizer降低81.9%。

- 主要短板：全部听感证据仅来自UTMOS与ViSQOL等神经代理指标，未提供人工MOS或CMOS听测，主客观一致性无法验证。

- 主要短板：未报告多次运行方差与显著性检验，ARCH平均45.91%对44.70%的提升需谨慎解读为相关而非因果。

- 主要短板：LLM生成评估使用重训的8层2048条目码本变体而非原196560条目主码本，两者结果不可直接互换。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
