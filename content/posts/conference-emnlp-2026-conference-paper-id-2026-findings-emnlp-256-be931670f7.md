---
title: "FastSLM: Hierarchical Temporal Abstraction for Efficient Long-Form Speech Adaptation"
date: 2026-12-03
draft: false
description: "针对长语音输入导致大语言模型输入过长的问题，FastSLM 用三级分层时间抽象器将声学特征压缩至每秒约 1.67 个词元，以三阶段语音识别为基础的训练在多任务上保持可比精度，并以近线性显存扩展支持小时级音频，代价是韩语长任务依赖合成语音且超长分布外精度仍会下降。"
tags: ["多模态学习", "长音频处理", "语音识别", "音频问答", "语音摘要"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "FastSLM 以分层时间抽象实现每秒 1.67 个语音词元的长语音建模"
paper_digest_original_title: "FastSLM: Hierarchical Temporal Abstraction for Efficient Long-Form Speech Adaptation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.256"
paper_digest_workbench_source_sha256: "14ba9e469f29416244bdda8bbbb70ab3416f4526ec5559d0864b99bedadab7d9"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.256/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.256.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长语音输入导致大语言模型输入过长的问题，FastSLM 用三级分层时间抽象器将声学特征压缩至每秒约 1.67 个词元，以三阶段语音识别为基础的训练在多任务上保持可比精度，并以近线性显存扩展支持小时级音频，代价是韩语长任务依赖合成语音且超长分布外精度仍会下降。"
paper_digest_reader_sections: [{"heading":"长语音为何难以直接送入大语言模型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"FastSLM 如何把 50 Hz 声学帧压到每秒 1.67 个词元","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分层时间抽象器内部的三级压缩与恢复","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练如何避开昂贵的长上下文指令数据","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"极端压缩下的多任务精度与计算量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉分层、下采样与长语音适配会发生什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的边界与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["OKESTRO Co., Ltd."],"name":"Junseok Lee"},{"affiliations":["Department of Artificial Intelligence and Data Science, Sejong University"],"name":"Chang-Jae Chun"}]
paper_digest_abstract_sha256: "6d23407162075df7aa1b0d7574f3c3df0cf795606e6c2ec2406f727d3c7e1c56"
paper_digest_sidecars: {"citation.bib":{"sha256":"49d976a87a8d4ad64066d3e78400ed4b3343cbc38078e1801b322a8492c47bf5","url":"/audio-research-portal/client/papers/2026-12-03/conference-be931670f7b3c97dab504f42/citation.bib"},"citation.json":{"sha256":"cd6bea62dee5332dd9c7cebd501f47f5165077e2153e89c87815752c0810e9b6","url":"/audio-research-portal/client/papers/2026-12-03/conference-be931670f7b3c97dab504f42/citation.json"},"citation.ris":{"sha256":"a94f5257f67624a313b058043eb1266e1126349689f7e62ee8a68e2d94870afa","url":"/audio-research-portal/client/papers/2026-12-03/conference-be931670f7b3c97dab504f42/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c28610afd1f1450c55c6469761f21a687f1f73a8be46a03b753b97faa3cc36ab","url":"/audio-research-portal/client/papers/2026-12-03/conference-be931670f7b3c97dab504f42/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.256"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.256"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.256"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.256/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.256.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "db4ddf09a22425d6f811e6069494f48bf0de426cee7dbb058de4a3a09f252b08"
paper_digest_api_reader_plan_sha256: "53c86eb6345432e27f908596fb6e576ee2c02418237ebadb02c9f5f2d7046477"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f9704dd2812b5bc0016e16f5be54b3815762f886eac6fbce7ea77e4e0ff4bca2"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7158d804a9e376a43184dba65386d859173f7ffa8e7770add3b06c4cc2b4cecf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3edd3846fb676fdae2c802d08145f210d1785cd2902d02d8137d6d1d4acbd18c"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5d3530d4900cd449332d5ec65ecab2417567e3248052125da79cec8d0680bd51"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.speech-summarization","label":"语音摘要"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 FastSLM 以分层时间抽象实现每秒 1.67 个语音词元的长语音建模

> 英文题目：*FastSLM: Hierarchical Temporal Abstraction for Efficient Long-Form Speech Adaptation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.256`
> DOI：`10.18653/v1/2026.findings-emnlp.256`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.256/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.256.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding) → [语音摘要](/audio-research-portal/papers/?concept=task.speech-summarization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 7.9/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 8.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Junseok Lee：OKESTRO Co., Ltd.
- Chang-Jae Chun：Department of Artificial Intelligence and Data Science, Sejong University

## 📌 核心摘要

**问题与瓶颈：** 长语音理解的输入是连续波形经梅尔频谱与语音编码器得到的 50 Hz 帧级特征，30 秒即上千帧，若直接拼接到大语言模型输入空间，自回归解码的二次计算代价随分钟级音频爆炸。与图像视频不同，语音是无重叠的时序局部声学事件流，缺乏空间冗余，单阶段扁平池化或窗口投影做极端压缩会丢失音素与语调等细粒度线索，导致语言理解所需的声学细节灾难性损失。

**核心思路与方法架构：** 与单阶段分段或窗口查询压缩基线相比，实质增量是把扁平对齐改为三阶段渐进抽象加最终语义蒸馏与细节回补。以 1 秒语音为例，梅尔频谱按 25 ms 窗与 10 ms 步长提取后经 Whisper-large-v3 编码为 50 帧特征，阶段 1 用 80 个可学习查询经交叉注意力在原始分辨率探测音素级细节并注入正弦位置编码以保持时序秩序。阶段 2 与阶段 3 各经双卷积核大小为 3 加 GELU 激活且步长为 2 的下采样器将时间分辨率减半，查询感受野从词与短语扩大到句子级，三阶段输出拼接为特征库，再用固定 50 个查询做语义蒸馏得到每 30 秒 50 个 token 即 1.67 tokens/sec。蒸馏后的紧凑表征经细节恢复注意力块重新关注原始多尺度声学特征以回补细粒度线索，再与文本提示拼接送入 Qwen3-4B，骨干以秩为 16 与 alpha 为 64 的 LoRA 微调，从而缓解高帧率特征直接拼接带来的长上下文开销。

**关键实验与核心代价：** 在 LibriSpeech 与 VoxPopuli 的 ASR 压缩对比中，HTA 以 1.67 tokens/sec 与 LLM FLOPs 2.15 T 在 VoxPopuli 上 WER 为 6.55，低于 WQ-Former 的 7.26 与 AvgPool 的 7.14，在 LS-clean 上 WER 为 2.09，略高于 AvgPool 的 1.88，论文称将 FLOPs 从 3.65 T 降至 2.15 T。多任务方面论文报告英文 OpenASR 上 WER 为 6.47，优于 Whisper 的 7.44 但不及 Phi-4-MM 的 6.14，韩语基准 CER 为 3.82，Fleurs Ko2En 上 BLEU 为 19.5，Minds14 Ko2En 上为 28.9。英文 SDS-PART6 摘要评分为 5.40，韩语 KMSS-speech 为 4.12，LibriSQA 准确率为 69.5%，KorQuAD-speech 为 64.9%，其中摘要采用 GPT-4 担任评委的 1-7 分制而未设人工听测。代价上 token 率压至 1.33 tokens/sec 时性能明显退化，边际语义效用在 1.33 到 1.67 区间约为 1.00 而在 1.67 到 2.00 区间骤降至约 0.08，8 小时音频在单卡 40GB A100 上显存仍低于 30GB 且首 token 时延增长平缓。

**适用边界与深读导览：** 结论成立依赖三阶段管线与双语 ASR 预训练加 1 到 15 分钟长语音 ASR 适配，韩语摘要与问答在 TTS 合成受控环境验证，真实长时口语与情感、说话人身份、环境声等副语言信息未覆盖，极长分布外音频虽不溢出但精度会下降。欲深究压缩公式与查询规模选择可查下方方法概述和架构与细节详述，欲核对消融与扩展性曲线可查实验结果与附录 A 至 C 的注意力可视化及附录 F 至 H 的评测与训练配置。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长语音为何难以直接送入大语言模型

长语音建模的核心矛盾是时间密度与文本密度的不匹配。语音编码器通常输出每秒数十帧的连续特征，而文本每秒仅对应少量词元。当音频从数十秒延长到数分钟甚至数小时时，直接拼接会使语言模型输入长度急剧膨胀，自回归注意的二次计算开销迅速变得不可承受，这正是已有语音语言模型多停留在 60 秒以内的结构原因。

语音与图像视频的压缩逻辑并不相同。图像存在空间冗余，可以丢弃相邻像素而不伤大意。语音是随时间单向展开的局部事件序列，音素、语调与停顿都挤在时间轴上。若只用单层池化或单次投影把数千帧压成几十个向量，细粒度声学线索容易被抹平，识别与推理都会受损。论文把这一点作为扁平压缩的物理瓶颈反复强调。

从任务定义看，输入是一段连续波形加文本指令，输出是文本回答，覆盖识别、翻译、摘要与基于语音的问答。英语评测使用真实人声，韩语摘要与问答因公开语料不足而使用合成语音。理想方法需要在保留语言信息的前提下，把每秒词元数压到与人类语速可比的量级，同时让内存与时延随音频长度缓慢增长，而不是指数增长。

执行过程上，原文管线从原始波形出发，先以 25 毫秒窗与 10 毫秒步长转为梅尔频谱，再经语音编码器得到每秒 50 帧的特征，随后由分层时间抽象器逐级蒸馏为每秒 1.67 个词元的紧凑语义词元，最后与文本提示拼接后交由语言模型推理。第一阶段保留分辨率以捕捉音素细节并维持顺序，第二阶段与第三阶段经下采样将长度逐次减半，查询视野从词与短语级扩大到句子级，末端的定长蒸馏与细节回看分别负责压缩与补偿，共同实现 97% 的长度缩减。

### FastSLM 如何把 50 Hz 声学帧压到每秒 1.67 个词元

与最近的查询压缩基线相比，FastSLM 的改动在于把单次压缩改为渐进抽象。保留的部分是 Whisper-large-v3 编码器与 Qwen3-4B 语言模型，替换的部分是两者之间的对齐模块。新模块为分层时间抽象器，用 3 级压缩加一次语义蒸馏与一次细节恢复，替代窗口级或片段级单次查询器，从而在更低词元率下保持语言信息。

下图为总体数据流导读。左侧自下而上为频谱、编码器与抽象器，右侧为分词与嵌入，中间拼接后进入语言模型。注意图中自下而上标注的每秒词元数变化，以及左右两路汇合的位置与颜色区分，这决定了后续张量形状的讨论起点。

[![原论文 Figure 1：Architecture of FastSLM.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7bb7b6540699/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7bb7b6540699/figure-1.png)

*论文图 1：FastSLM 总体流程：语音分支经编码与压缩后与文本提示拼接送入语言模型（原论文 Figure 1）。*

像素显示底部为语音转梅尔频谱，向上箭头标注 100 个词元每秒，进入粉色语音编码器后标注 50 个词元每秒，再经粉色分层时间抽象器后标注 1.67 个词元每秒。右侧蓝色分支为文本转词元、Tokenizer 与 Embedding，示例提示为转写任务。中间粉蓝拼接块向上进入顶部浅蓝长条所示大语言模型，右侧橙色小块为低秩适配，顶部输出文本回答。

以 1 秒音频为例，信号规格与张量变化如下。原始波形按 25 ms 窗长与 10 ms 步长求梅尔频谱，每秒约 100 帧。编码器输出约 50 Hz 帧特征，隐层维度为 1,280。若为 30 秒输入，编码器输出约 1,500 帧，而抽象器最终只输出 50 个紧凑语音词元，折合每秒约 1.67 个，序列长度相对编码器输出减少约 97%。这些词元与文本嵌入拼接后送入隐层 2,560 的语言模型，上下文长度为 4,096。

### 分层时间抽象器内部的三级压缩与恢复

分层时间抽象器的设计意图是让时间分辨率逐级减半、语义层级逐级升高。第 1 级保持原始分辨率，抽取音素级局部细节。第二级与第三级之前各有一个下采样器，由两次卷积加激活构成，步长为 2，负责滤除静音与平稳噪声等冗余。深层可学习查询关注更宽的上下文，从词与短语过渡到句子级语义，3 级输出再拼接成综合特征库。

下图为细节结构导读。上方为 3 路压缩与拼接蒸馏的主干，下方左为单个压缩器，右为注意恢复块。阅读时先看上方 3 路的时间分辨率标注与拼接走向，再顺着虚线框找到下方两处放大结构，最后对照查询、键与值的箭头理解信息如何汇聚与回补，整体先压缩再恢复的顺序有助于把握长语音抽象逻辑。

[![原论文 Figure 2：Detailed architecture of the Hierarchical Temporal Abstractor (HTA). C denotes concatenation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7bb7b6540699/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7bb7b6540699/figure-2.png)

*论文图 2：分层时间抽象器内部：多尺度压缩、拼接蒸馏与细节恢复注意块（原论文 Figure 2）。*

像素显示上方大框顶部输入标注为音频特征维度，音频编码器向右输出第一尺度特征，向下经两个下采样器得到第二与第三尺度特征，3 路分别经横向压缩器得到 3 组查询后汇入中间拼接圆圈。拼接结果经竖向压缩器得到紧凑查询，再经右侧注意块输出最终查询。下方左框显示可学习查询与位置编码进入交叉注意，右框显示紧凑查询先自注意再以多尺度原始特征为键值做交叉注意。

#### 分辨逐级减半与语义逐级升高

前端从原始波形提取梅尔频谱，窗长为 25 毫秒，步长为 10 毫秒，经语音编码器得到每秒 50 赫兹的帧级特征。第一路直接送入压缩器，保留音素级时间精度。第二路与第三路先经下采样器再压缩，每个下采样器包含两层卷积与激活，卷积核尺寸为 3，步长为 2，每经过 1 级时间长度减半。这样的安排使静音段与平稳段冗余被逐步滤除，而有效语音内容的相对占比随之提高。

3 级压缩分别使用 80 个可学习查询，各自在其对应分辨率上抽取信息。浅层查询覆盖较窄时窗，侧重发音局部；中层查询跨越词与短语范围；深层查询面向句子级语义。3 组输出拼接为多尺度特征库，再由固定数量的蒸馏查询进一步提炼。原文实验取 50 个作为送入语言模型的上下文词元数，对应 30 秒 50 个词元，折合 1.67 个词元每秒，相对编码器原始输出减少 97%，形成贴近自然语速的信息瓶颈。

从序列长度看，编码器原始输出密度较高，长语音直接送入语言模型会使计算负担急剧增长。经分层抽象后密度降至 1.67 个词元每秒，30 秒语音仅对应 50 个上下文词元，大幅减轻自回归解码开销。该瓶颈并非简单丢弃，而是把局部声学证据逐级提炼为全局语义，使语言模型能够以接近处理文字的节奏消费连续音频，从而兼顾效率与语言理解完整性。

#### 压缩与恢复的分工协作

单个压缩器以交叉注意为核心，查询侧为可学习查询，键与值侧为对应尺度的语音特征。两侧在计算相似度之前均加入正弦位置编码，使顺序信息在密集交互中得以保留。查询如同局部探针，依据内容与位置的匹配程度加权汇聚特征，输出该尺度的抽象表示。这种带位置约束的汇聚避免了扁平池化对细微时序的粗暴合并，为后续跨尺度拼接保留了可区分的层次差异。

极端压缩必然丢失细节，因此设有细节恢复注意块。它让紧凑语义查询重新关注原始多尺度声学特征，把被平滑掉的语音过渡与发音细节补回一部分。执行时先对紧凑查询做自注意以增强内部一致性，再以原始特征为键值做交叉注意，逐点找回有助于语义判定的声学证据。最终输出在语义密度与声学保真之间取得平衡，进而缓解引言所述的粒度不匹配，使长语音推理保持稳定。

扁平池化或单级投影试图一步完成大幅压缩，容易丢失音素与语调等细粒度线索。分层做法把压缩分散到多个时间尺度，每 1 级只承担有限的抽象任务。浅层负责保真，中层负责组块，深层负责提炼，职责分离使每 1 级的可学习查询能够专注于其尺度内的模式。这种分工也是长语音可扩展的基础，深层全局表示随语音变长而被更多使用，从而在有限词元预算内维持语义连贯。

### 三阶段训练如何避开昂贵的长上下文指令数据

训练分为短语音适配、长语音适配与指令调优 3 段，全程使用低秩适配，只更新少量参数。低秩适配秩为 16，系数为 64，缩放因子为 4，作用目标包括查询键值投影与门控上下投影。优化采用线性衰减与 BF16 混合精度，深度加速为 Zero2。第一阶段学习率为 1e-4，第二与第三阶段为 5e-5，权重衰减与轮数按阶段有所不同。

第一阶段用约 17,000 小时 30 秒以内的英韩语音文本对学习通用识别与对齐能力，并引入分层语言标签以增强语言感知。第二阶段是关键的成本节约设计，不直接训练抽象推理，而是用 1 秒至 15 分钟的语音识别数据训练模型处理长序列与保持时间连贯的能力。英语长语音约 1,224 小时，韩语约 1,012 小时，数据比专用长上下文指令数据更易获得。

第三阶段才做多任务指令调优，覆盖识别、翻译、摘要与问答。此时不再需要语言标签，但使用任务标签显式指明任务。英语摘要使用真实对话语料，韩语因缺乏高质量语义标注而用语音合成引擎基于文本摘要与阅读理解数据生成。下表为指令调优数据的任务划分，阅读时注意各任务的时长与条数分布。

| Task | Dataset | Duration (hours) | #Samples | speech Language |
| --- | --- | --- | --- | --- |
| ASR | GigaSpeech-S | 250 | 230,068 | En |
|  | AI-HUB AST (En2Ko) | 1,209 | 400,000 | En |
|  | SDS-PART6 | 1,600 | 103,935 | En |
|  | KMSS | 668 | 84,000 | Ko |
| SQQA |  |  |  |  |

该精简子表保留了识别、翻译、摘要与问答的代表行。可见识别含英语朗读与韩语数据，翻译含 2 个方向各 400,000 条，摘要中英语对话达 1,600 小时，问答两语种各约 100,000 条，总计 8,186 小时 2,023,501 条。韩语长任务依赖合成语音的事实，决定了后文韩语摘要与问答结论只在受控环境下成立，不能直接外推到真实人声。

### 极端压缩下的多任务精度与计算量对比

#### 评测口径与公平性前提

评测覆盖 4 类任务。识别按韩语用字错率、英语用词错率报告，翻译用 BLEU，摘要用 1 至 7 分的大模型打分并采用固定零样本提示与评分细则，问答用准确率。摘要打分属于神经代理评价，不是人工听测，原文未报告听众数与置信区间。压缩方法对比保证了相同预训练数据、相同语言模型主干、相同低秩配置与嵌入维度，计算量以 5 分钟输入下的语言模型浮点运算量衡量。

#### 词元率、精度与计算量的主结果

下表为边际语义效用的量化总结，用于解释为何选择每秒 1.67 个词元。表中区间、误差变化与计算量变化需结合方向理解，效用越高表示单位计算量换来的误差下降越大。

| Token Rate Interval (r) | ∆WER | ∆FLOPS | Utility (η) ↑ |
| --- | --- | --- | --- |
| 1.33 →1.67 | ≈0.3% | ≈0.3 T | ≈1.00 |
| 1.67 →2.00 | ≈0.1% | ≈1.3 T | ≈0.08 |

表中 1.33 至 1.67 区间误差下降约 0.3%，计算量增加约 0.3 T，效用约 1.00。而 1.67 至 2.00 区间误差仅下降约 0.1%，计算量却增加约 1.3 T，效用跌至约 0.08。这种非线性骤降说明超过 1.67 后新增词元多编码冗余声学变化，推理开销呈二次增长而语义收益甚微。原文将该饱和点与每分钟约 100 至 120 词的人类语速类比。

#### 与单级抽象器的同词元预算对比

下表对比了更大容量的单级抽象器与分层设计在相同词元预算下的表现。需注意原表对长任务行做了拆分显示，本精简表保留了关键数值行，完整行列以原表为准。

| Method Dataset | Larger Single-stage Abstractor | HTA (ours) |
| --- | --- | --- |
| LS-clean (WER ↓) | 2.11 | 2.09 |
| Voxpopuli (WER ↓) | 7.11 | 6.55 |
|  | 5.04 | 5.40 |
|  | 61.2 | 64.9 |

可见两类模型在干净朗读集上接近，分别为 2.11% 与 2.09%。但在自然演讲、摘要与问答上，分层模型分别取得 6.55% 对 7.11%、5.40 分对 5.04 分、64.9% 对 61.2% 的优势。这支持了渐进多尺度建模比单纯增大单级容量更有效的判断。主结果中本模型 30 秒仅用 50 个语音词元，远少于对比模型的数百至上千词元。

下图为词元率扫描的原始曲线导读。左右面板横轴相同，左纵轴为误差，右纵轴为计算量，蓝色折线与灰色柱分别表示两者，虚线标出所选工作点。

[![原论文 Figure 3：ASR performance of FastSLM with various speech tokens.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7bb7b6540699/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7bb7b6540699/figure-3.png)

*论文图 3：词元率与识别误差及计算量的权衡曲线，虚线标出每秒 1.67 个词元（原论文 Figure 3）。*

像素显示左右面板横轴均为每秒 1.00 至 2.67 个语音词元。蓝色折线随词元增多单调下降，在 1.00 至 1.67 段下降陡峭，之后趋平。灰色柱随词元增多持续增高。红色与蓝色虚线均位于 1.67 处，正是效用骤降的拐点。左右两数据集趋势一致，说明该权衡不是单一数据集的偶然现象。

必须同时看到未胜出项。本模型在干净朗读集上并非最优，简单平均池化在该集可达更低误差，但需要每秒 25 个词元与约 30.6 T 计算量。细粒度多集对比中，本模型在部分英语集上也落后于更大参数模型。这表明极端压缩的优势集中在长输入与计算受限场景，而非所有短语音识别指标。

### 去掉分层、下采样与长语音适配会发生什么

#### 长语音适配与结构消融

下表为去掉下采样、去掉分层注意与去掉第二阶段训练后的长任务表现。表中同时报告长识别误差、问答准确率与摘要得分，方向分别为越低越好、越高越好、越高越好。

| Dataset | LS-Long | KorQuAD-Speech | SDS-PART6 |
| --- | --- | --- | --- |
| Method | WER ↓ | ACC ↑ | Score (1-7) ↑ |
| w/o Downsample Stage | 12.4 | 56.7 | 4.12 |
| w/o Hierarchical Attention | 10.8 | 56.9 | 4.92 |
| w/o Training Stage 2 | 6.81 | 59.0 | 5.07 |
| FastSLM | 5.78 | 64.9 | 5.40 |

可见去掉下采样后长识别误差升至 12.4%，去掉分层注意后为 10.8%，远高于完整模型的 5.78%。问答准确率从 64.9% 跌至 56.7% 与 56.9%，摘要从 5.40 分跌至 4.12 分与 4.92 分。去掉第二阶段训练同样带来退化，误差升至 6.81%，问答降至 59.0%。这说明结构与长语音适配缺一不可，单靠短语音预训练无法处理长上下文。

#### 分层级数逐步增加的效果

下表进一步拆分层级数量的影响，从仅用第 1 级到使用 2 级再到完整 3 级。注意本精简表未列出原文其他附表中的解码与模型配置行，那些内容见规格卡。

| Dataset | LS-clean | SDS-PART6-Speech | KorQuAD-Speech |
| --- | --- | --- | --- |
| Method | WER ↓ | Score (1-7) ↑ | ACC ↑ |
| w/o Stage 2/3 | 2.23 | 4.12 | 56.7 |
| w/o Stage 3 | 2.15 | 4.98 | 62.2 |
| HTA | 2.09 | 5.40 | 64.9 |

随着层级增加，干净集误差从 2.23% 降至 2.15% 再到 2.09%，摘要从 4.12 分升至 4.98 分再到 5.40 分，问答从 56.7% 升至 62.2% 再到 64.9%。长推理任务的增益幅度明显大于基础识别，说明深层全局语义对长输入尤为重要。原文完整 Table 7 的三行趋势一致，不存在例外反转。

#### 显存与时延随长度的扩展性

下图为扩展性测量的导读。横轴为音频秒数，左纵轴为显存，右纵轴为首词元时延。多条曲线中低位平缓者对应本模型，高位快速上升者对应对比模型，部分曲线提前中断表示未能继续测量。

[![原论文 Figure 4：Comparison VRAM usage and time-to-first-token (TTFT) according to speech length.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7bb7b6540699/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7bb7b6540699/figure-4.png)

*论文图 4：显存占用与首词元时延随音频长度的变化，低位平缓曲线对应本模型（原论文 Figure 4）。*

像素显示低位红色曲线在 30 秒至数千秒区间几乎平坦，在 14,400 秒附近仍约 14 GB 至 15 GB 量级。绿色与橙色等对比曲线在数百秒后明显上扬，在数千秒后超出显示范围或中断。右侧时延面板呈现相同分化，低位曲线增长缓慢，对比曲线在 600 秒后迅速拉开差距。原文报告本模型可在单卡处理 8 小时音频且显存低于 30 GB，但同时承认超长分布外音频的识别精度仍会因训练数据限制而下降。

### 结论成立的边界与工程选型建议

综合来看，结论成立依赖 3 个前提。第一，计算收益在长输入下最显著，短语音识别上并非全面最优，若任务仅为 30 秒内干净朗读，更高词元率或更大模型可能精度更高。第二，韩语摘要与问答的数字来自合成语音的受控环境，存在合成到真实的领域差距，不能直接视为真实会议或电话场景的性能保证。第三，摘要质量由大模型打分给出，缺少人工听测与方差报告，打分提示与裁判模型的偏好会影响绝对分值。

复现时需核对三件事。数据方面，预训练与长语音数据的具体混合比例与切分需按附表重建，韩语合成部分需用相同引擎与文本源。模型方面，编码器、抽象器与语言模型的维度、查询数与下采样倍数需一致，低秩适配目标与缩放因子不可遗漏。运行方面，扩展性数字基于特定单卡与批设置，显存与首词元时延会随硬件与实现变化，复现时应固定音频长度点位重新测量。

工程上，若部署目标是小时级会议转写、长播客摘要或语音问答，且显存与时延受限，该分层压缩路线具有吸引力，可从每秒 1.67 个词元的工作点起步。若目标是保留情感、说话人与环境声等副语言信息，或处理重口音与强噪声，原文明确未评测这些维度，需要额外数据与模块。试听与可视化方面，可对照附录注意力图观察短输入关注局部、长输入转向深层全局的现象，以此检验模型是否按预期在不同长度下切换表征重点。

训练分工上，原文采用三阶段渐进适配。第一阶段用 30 秒以内的短语音学习通用识别与跨模态对齐，语料规模约 17,000 小时并覆盖韩英两种语言。第二阶段改用 1 分钟至 15 分钟的长识别语料改善时间连贯性，英语与韩语分别约 1,224 小时与 1,012 小时，避免直接依赖稀缺的长指令数据。第三阶段再用多任务指令微调覆盖识别、翻译、摘要与问答，全程采用低秩适配控制可训练参数，复现时需对齐查询数、下采样倍数与适配目标，否则长语音收益难以重现。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：梅尔频谱 25 ms 窗长 10 ms 步长，语音编码器输出约 50 Hz，分层抽象后约 1.67 个词元每秒，30 秒对应 50 个语音词元，单查询阶段可学习查询数为 80。
- **训练与评测数据**：预训练约 16,964 小时 10,212,348 对英语与韩语语音文本，含朗读与会议等；长语音适配英语 1,224 小时韩语 1,012 小时；指令调优共 8,186 小时 2,023,501 条覆盖识别翻译摘要与问答，韩语摘要问答由合成语音构成。
- **算力与训练耗时**：训练使用 4 卡 80 GB A100，全局批大小 256，混合精度 BF16，深度加速 Zero2；扩展性测量在单卡 40 GB A100 上报告显存与首词元时延。
- **核心超参数与配置**：语音编码器为 Whisper-large-v3，语言模型为 Qwen3-4B，抽象器隐层 1280；低秩适配秩 16 系数 64 缩放因子 4，作用于查询键值与门控上下投影；三阶段学习率与轮数分别为 1e-4 与 5e-5，解码温度 0.2。
- **推理速度与部署开销**：5 分钟输入下语言模型计算量约 2.15 T，8 小时音频显存低于 30 GB，首词元时延随长度缓慢增长；具体吞吐与参数量之外的显存细节原文未全部披露。
- **开源产物与协议状态**：原文给出代码与模型检查点网址，本次未确认该链接当前是否可达，是否包含完整训练与评测脚本需以实际页面为准。
- **附录与补充材料要点**：附录含注意力可视化、分层建模补充分析、查询数影响、提示模板、预训练明细、摘要评测提示、解码配置、模型与训练参数表及细粒度识别结果，超长音频精度仍受训练数据限制。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 7.9/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 8.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.256`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.256/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.256.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.256`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同数据同骨干同LoRA公平对比下HTA以1.67 tokens/sec在VoxPopuli上WER达6.55最优并将LLM FLOPs从3.65T降至2.15T。

- 核心优势：在单卡40GB A100上实测30秒至8小时显存近线性增长且8小时低于30GB而Qwen2-Audio与Phi-4-MM数分钟即OOM。

- 核心优势：去除下采样或分层注意力致LS-Long WER升至12.4与10.8且长推理任务同步回退的直接消融验证分层结构必要性。

- 主要短板：摘要质量仅用GPT-4担任1-7分评委而无人工评分一致性报告，自动代理指标不能等同人类感知验证。

- 主要短板：韩语指令微调依赖TTS合成语音存在合成到真实域差异，且附录对比与主实验均未报告方差与显著性检验。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
