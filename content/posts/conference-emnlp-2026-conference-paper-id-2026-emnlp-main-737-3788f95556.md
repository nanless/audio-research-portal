---
title: "FlexLTS: A Unified Paradigm for Content-Accurate Lip-to-Speech Synthesis with Optional Lip Reading"
date: 2026-11-30
draft: false
description: "针对无声唇动到音素一对多映射导致的内容错误，FlexLTS 以 128 个可学习音素先验嵌入与视觉中心门控融合及渐进式文本丢弃实现同一模型免唇读与借助唇读两种推理，在 LRS2-BBC 与 LRS3-TED 上内容正确率与语音质量达到现有最优，但结论限于英语野外数据且极模糊唇形仍可能误生成。"
tags: ["流匹配", "多模态学习", "语音合成"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "FlexLTS：以可学习音素先验实现可选唇读的唇到语音合成"
paper_digest_original_title: "FlexLTS: A Unified Paradigm for Content-Accurate Lip-to-Speech Synthesis with Optional Lip Reading"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.737"
paper_digest_workbench_source_sha256: "fe1a2134ba179d29d1d8d735e63ed0bcc2722084feb36920d30fad7336345075"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.737/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.737.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音合成"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对无声唇动到音素一对多映射导致的内容错误，FlexLTS 以 128 个可学习音素先验嵌入与视觉中心门控融合及渐进式文本丢弃实现同一模型免唇读与借助唇读两种推理，在 LRS2-BBC 与 LRS3-TED 上内容正确率与语音质量达到现有最优，但结论限于英语野外数据且极模糊唇形仍可能误生成。"
paper_digest_reader_sections: [{"heading":"无声唇动为何难以还原准确内容","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"同一套参数如何兼容免唇读与借助唇读两种推理","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音素先验如何被激活并以视觉为中心融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"渐进丢弃如何让模型摆脱对显式文本的依赖","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"内容正确率与语音质量是否同时达到现有最优","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"哪些模块与训练策略真正带来内容增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"在何种边界下结论成立与如何复现选用","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["State Key Laboratory of AI Safety, Institute of Computing Technology","University of Chinese Academy of Sciences, Beijing 100190, China"],"name":"Zhechen Liu"},{"affiliations":["State Key Laboratory of AI Safety, Institute of Computing Technology","University of Chinese Academy of Sciences, Beijing 100190, China"],"name":"Shuang Yang"},{"affiliations":["State Key Laboratory of AI Safety, Institute of Computing Technology","University of Chinese Academy of Sciences, Beijing 100190, China"],"name":"Shiguang Shan"},{"affiliations":["State Key Laboratory of AI Safety, Institute of Computing Technology","University of Chinese Academy of Sciences, Beijing 100190, China"],"name":"Xilin Chen"}]
paper_digest_abstract_sha256: "0d77d564f6587131361b0f385612c696b78782dbf11a2af5842892c19a585c41"
paper_digest_sidecars: {"citation.bib":{"sha256":"422fd408d15aca20e9d66982efa3806789cf5c46f7661a824bf2046f5ac7480a","url":"/audio-research-portal/client/papers/2026-11-30/conference-3788f95556aa7dd57e7db8e3/citation.bib"},"citation.json":{"sha256":"03991e121134899f395c158a17c12d04db3e7371ac5bd2670774e45e9b2e1c8d","url":"/audio-research-portal/client/papers/2026-11-30/conference-3788f95556aa7dd57e7db8e3/citation.json"},"citation.ris":{"sha256":"f331109e7de9682c8cae2b135fc711afc845b98a18c59e5612740c7d05025af6","url":"/audio-research-portal/client/papers/2026-11-30/conference-3788f95556aa7dd57e7db8e3/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5907a41f72280465862403652a573dbb1ecd9fa7411639660f9b93d0195e81f8","url":"/audio-research-portal/client/papers/2026-11-30/conference-3788f95556aa7dd57e7db8e3/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.737"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.737"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.737"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.737/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.737.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7ff33e938f1fbf8101a65b68aa6a1229c0122e24bd760444adface90b4c36ac4"
paper_digest_api_reader_plan_sha256: "ecef91bc61921c8813ca6690093b0c4d548b1175e689a5cfaf2f25c3ec65abd8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3c95395a18981ae60a44562bce8b587194c28b9d5f01a8a1cea837f4af5f5049"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e7f7e4de317f83b4df25b44eb2e3494b38328ce17804ff1358bcbe1b8515d644"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c8ebcb146389486cb7d98b55fded4db6a29c0204afa3cc21d2228c2f74efd864"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "bce179a71c9792014d5e4c26ae24d4f038912426efc6f9c956b165bc63725f6b"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.speech-synthesis","label":"语音合成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "49b69906d98ed5cfe462c87cd492170b212af71201160e14bb7a1178dcb75109"
paper_digest_publication_view_derivation_sha256: "dc9e92c15a74b9f4bbbd176ec8d7db39066c740b1c0bc282709560e835a9d40d"
paper_digest_publication_view_article_sha256: "90084c632172bedb0f79e1c824a3a8c48f85232e8089be69fd455da59ec1ceac"
---

# 📄 FlexLTS：以可学习音素先验实现可选唇读的唇到语音合成

> 英文题目：*FlexLTS: A Unified Paradigm for Content-Accurate Lip-to-Speech Synthesis with Optional Lip Reading*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.737`
> DOI：`10.18653/v1/2026.emnlp-main.737`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.737/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.737.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.7/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Zhechen Liu：State Key Laboratory of AI Safety, Institute of Computing Technology；University of Chinese Academy of Sciences, Beijing 100190, China
- Shuang Yang：State Key Laboratory of AI Safety, Institute of Computing Technology；University of Chinese Academy of Sciences, Beijing 100190, China
- Shiguang Shan：State Key Laboratory of AI Safety, Institute of Computing Technology；University of Chinese Academy of Sciences, Beijing 100190, China
- Xilin Chen：State Key Laboratory of AI Safety, Institute of Computing Technology；University of Chinese Academy of Sciences, Beijing 100190, China

## 📌 核心摘要

**问题与瓶颈：** 唇到语音合成的输入是静默唇部视频序列，输出是可懂且内容忠实于说话意图的语音波形，同时需保留说话人特性。根本困难是视觉到音素的一对多模糊映射，同一唇形可对应 /p/、/b/、/m/ 等不同音素，仅靠视觉难以恢复准确文本内容。现有路线分为两类，直接合成路线不使用外部文本，流程简单但在开放词汇与野外场景下内容错误率高。借助外部唇读文本的路线能缓解歧义，但需要在合成之外运行唇读模型，带来额外计算开销，并可能把识别错误传播到合成内容中。因此目标是在不强制依赖外部唇读模型的前提下实现内容准确合成，同时在提供唇读文本时仍能进一步获益。

**核心思路与方法架构：** 与把两条路线做成独立系统的做法相比，FlexLTS 的实质增量是保留视觉主干与语音生成器不变，新增可学习的音素先验嵌入并通过渐进式文本丢弃将其内化为模型参数，再以视觉为中心的门控融合按当前唇动自适应选用先验，使同一模型只切换激活条件就支持两种推理模式。以 25 FPS 唇部序列为例，冻结的 AV-HuBERT Large 提取初始视觉特征，2 层 Transformer 文本编码器对音素序列或特殊 ` <global> ` 标记编码，128 个 512 维先验嵌入以查询方式交叉注意力得到全局或内容相关先验。4 层视觉中心融合层先用 Conformer 建模时序，再检索先验并以门控决定融合强度，输出内容增强语义表示后与 0.5 秒参考语音提取的说话人嵌入拼接，经 4 层 Acoustic Converter 得到声学条件，最后由条件流匹配以 5 步 Euler 求解生成梅尔谱并经 HiFi-GAN 合成波形。冻结与更新边界清晰，视觉编码器与声码器冻结，其余联合训练，推理可离线整句生成。

**关键实验与核心代价：** 在 LRS2-BBC 无唇读设置下，FlexLTS 的词错率（Word Error Rate, WER，越低越好 ↓）为 22.1%，低于既往无唇读最强结果 35.6%，在 LRS3-TED 上为 20.6%，低于 27.9%，且无唇读结果已低于既有唇读辅助方法的 22.6% 与 22.3%。在 LRS2-BBC 唇读辅助设置下，FlexLTS 的 WER 为 17.8%，低于 LipVoicer 的 22.6%，短时客观可懂度（Extended Short-Time Objective Intelligibility, ESTOI，越高越好 ↑）为 0.595，高于 RESOUND 的 0.424，两种模式在 LRS3-TED 上的 WER 差距仅为从 20.6% 变为 20.5%。人工主观平均意见分（Mean Opinion Score, MOS，越高越好 ↑）与神经代理指标方向一致，无唇读自然度为 4.27 分且可懂度为 4.14 分，均高于既往系统，语音质量代理指标 DNSMOS 与 UTMOS 保持相当或更优。主导收益来自先验内化，消融显示去掉先验嵌入后无唇读 WER 从 22.1% 退化为 43.3%，渐进式丢弃将双模式 WER 差距收窄到 4.3%，代价是仍需 5 步流匹配采样与冻结大视觉编码器。

**适用边界与深读导览：** 结论成立前提是英语野外广播与演讲数据、提供 0.5 秒参考语音控制音色、评测以 Auto-AVSR 与 Whisper 的 WER 及 ESTOI、DNSMOS、UTMOS、LSE-D/C 与 20 人主观 MOS 为依据，未覆盖其他语言、强遮挡或高噪声部署场景。演示页可对照试听基线浊音模糊与本文清晰结构差异，但不应把试听印象代替 WER 与听测数值。欲深究查询激活公式、门控融合细节与丢弃 schedule 消融，可查阅下方方法与实验对应章节及附录表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://jasonliu20020101.github.io/FlexLTS/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 无声唇动为何难以还原准确内容

唇到语音合成的输入是一段无声唇部视频，输出是与口型同步的可懂语音，应用包括辅助交流、无声视频配音与取证分析。评价不仅看声音是否自然，还要看内容是否与说话意图一致。开放词汇与野外场景下头部运动幅度大、词汇不受限，内容正确率成为核心难点，下一段先说明歧义来源，后续解读围绕这一难点展开。

困难根源在于视觉到音素的一对多映射。同样的唇形可能对应 /p/、/b/ 与 /m/ 等不同音素，上下文与用词变化又会放大不确定性。论文在 LRS2-BBC 与 LRS3-TED 上展开验证，前者约含 224 小时 BBC 节目视频，后者超过 439 小时 TED 演讲，均为开放词汇野外数据。早期方法在小词汇受控数据上尚可使用，迁移到这类数据后内容偏差明显增大。

#### 内容与听感如何衡量

论文采用多维指标衡量合成效果。内容正确率用 WER（词错率）衡量，由语音识别模型转写生成语音后统计词级错误。可懂度用 ESTOI（短时客观可懂度）衡量，质量用 UTMOS（平均意见分预测）与 DNSMOS（深度噪声抑制平均意见分）衡量，音画同步用 LSE-D（同步距离）与 LSE-C（同步置信度）衡量，效率用 RTF（实时因子）衡量，并辅以 20 名听音人参与的 MOS（平均意见分）听测，每人评价 165 个样本。

#### 两条旧路线为何受限

已有路线分为两类。免唇读方法直接从唇序列映射到语音，结构简单，推理时不依赖外部文本，但缺少显式语义线索，难以解开视觉歧义。借助唇读方法先用外部唇读模型预测文本，再经分类器引导或特征融合辅助生成，内容正确率有所提升，但需要额外运行一个识别模型，增加了计算开销，一旦识别文本出错，错误会被传导至合成器，结果仍受外部模型可用性与可靠性的制约。

因此，理想方案应让合成模型自身具备内容恢复能力，把外部文本作为可选项而非必需项。衡量这类方案需要同时报告内容、可懂度、质量、同步与效率，并在跨域零样本条件下检验迁移性。为检验迁移性，论文仅在 LRS3-TED 上训练，直接在 LRS2-BBC、WildVSR 与 CelebV-Dub 上测试，不做目标域训练或微调，更贴近真实部署。本文解读的 FlexLTS 正是围绕这一目标提出统一范式，下一节先看它与两条旧路线的本质差别。

### 同一套参数如何兼容免唇读与借助唇读两种推理

与最近既有借助唇读方案相比，FlexLTS 保留了视觉主干与语音生成器，改动集中在文本侧。新增 128 个 512 维可学习音素先验嵌入，用于存储训练转写中的音素规律；新增视觉为中心的门控融合层，只在需要时吸纳相关先验；新增渐进式文本丢弃训练策略，逐步用全局标记替代完整音素序列。推理时同一套主干与生成器不变，仅切换激活先验的条件。

请先看三栏范式对比示意。左栏为仅唇动输入的免唇读链路，中栏为外挂唇读文本的借助唇读链路，右栏为本文的可选唇读方案。注意每栏顶部输入均为同一唇动片段与同一句话，底部用勾叉清单总结内容正确率、语音质量、可懂度与外部依赖，右栏还带有开关图标与大脑形状的先验示意。

[![原论文 Figure 1：Comparison of lip-to-speech synthesis paradigms.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7f429eb110d5/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7f429eb110d5/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：三栏范式对比：仅唇动链路、外挂唇读文本链路与内化音素先验的可选唇读方案（原论文 Figure 1）。*

像素显示三栏输入均为“She ate an apple” 对应的唇动图像。左栏经唇到语音模型生成模糊频谱，识别为“He hate unable”，下方标 3 个红叉，表示内容正确率低、质量低与可懂度差。中栏引入唇读文本后频谱稍清晰，但仍有“hate” 一词标红，下方为一绿两红，提示内容改善但仍依赖外部且可能传导错误。右栏经 Flex LTS 生成清晰频谱，识别完全正确并标绿笑脸，下方 3 个绿勾，表示内容正确率高、内化文本先验且无需唇读即可推理。

信号规格上，视频为 25 FPS，唇区经 96 × 96 灰度提取并中心裁剪至 88 × 88，按序列均值方差归一化。音频为 16 kHz 采样，提取 80 维对数梅尔谱，窗长 640 点，跳长 160 点，每秒约 100 帧，训练时按均值 -5.5 与标准差 2.0 归一化。说话人特征来自 0.5 秒参考音频，推理采用 5 步欧拉求解，引导尺度为 1.3，温度为 0.5。下面一节追踪 1 秒样本的完整张量流。

### 音素先验如何被激活并以视觉为中心融合

音素先验编码器不直接预测文本，而是把音素级信息转为可复用的先验表示。128 个可学习嵌入作为查询，2 层 Transformer 文本编码器输出的文本特征作为键与值，经交叉注意与前馈得到音素先验。若输入为外部唇读文本，则得到内容相关的特定先验；若输入为特殊全局标记，则激活语料级全局先验，代表训练中沉淀的音素规律而非当前句子的转写。

请看整体架构的局部放大。左侧为文本编码器、交叉注意、前馈与先验嵌入的组合，中部为重复 4 次的融合层，包含交叉注意、门控层、Conformer 层与相加归一化，右侧为声学转换器、条件流匹配模块与声码器。注意虚线表示可选外部唇读通路，先验编码器本身不接收唇输入，箭头标明查询与键值的来源。

[![原论文 Figure 2：Architecture overview of FlexLTS.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9f6d4df97573/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9f6d4df97573/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页 Figure 2（出版显示裁切）。

*论文图 2：整体架构局部：先验编码器、中部重复融合层与右侧声学生成链路的查询键值走向（原论文 Figure 2）。*

像素中左侧查询箭头来自底部先验嵌入，键值箭头来自上方文本编码器，输出指向右侧的音素先验条带。中部每层先用 Conformer 建模视觉时序，再以视觉表示为查询检索先验，门控层根据视觉与检索结果计算融合权重，经逐元相乘后与视觉主路相加归一化。这种视觉主导的选择使不同唇动即使共享同一组全局先验，也能挑出不同信息，形成内容增强的语义表示，避免先验淹没视觉证据。

以 1 秒样本为例，25 帧唇图经冻结的 AV-HuBERT Large 第 24 层提取特征并投影至 512 维，进入 4 层门控融合层，帧率保持不变。输出与重复至相同时长的说话人嵌入拼接并投影至声学空间，经 4 层 Conformer 生成 80 维粗梅尔谱，时长约 100 帧。再以该粗谱为条件，经条件流匹配生成终谱，最后由预训练 HiFi-GAN 声码器合成 16,000 个采样点。冻结范围包括唇编码器、说话人编码器与声码器，可训练部分为先验嵌入、融合层与声学转换。

### 渐进丢弃如何让模型摆脱对显式文本的依赖

训练文本来自音频转写。模型先用 Whisper（语音识别模型）对训练音频做识别得到转写，再经字音转换工具转为音素序列，并保留词间空格标记。音素序列用于激活内容相关先验并监督先验嵌入。若始终提供完整音素序列，模型会过度依赖显式文本。为此，渐进式文本丢弃按训练步数逐步提高用全局标记替换完整序列的概率，最大丢弃概率为 0.8，进度系数为 0.6，使模型先从文本中学习规律，再适应无文本条件。

视觉与音频按固定流程预处理。视觉侧对 25 帧每秒视频逐帧提取以唇部为中心的 \(96 \times 96\) 灰度图，中心裁剪至 \(88 \times 88\) 像素，再按序列均值与标准差做归一化。音频侧从 16 kHz 原始波形提取 80 维对数梅尔谱，窗长为 640 点，帧移为 160 点，并用训练集统计的均值 -5.5 与标准差 2.0 做归一化，保证优化稳定。

#### 联合优化与训练配置

整体采用端到端联合优化。梅尔空间监督用预测粗谱与真值谱的一阶范数差，条件流匹配监督预测向量场与目标向量场的二阶平方差，两项权重均为 10。条件流匹配训练时以 0.2 概率丢弃条件，以支持无条件引导。优化器为 AdamW（解耦权重衰减优化器），学习率在前 30% 迭代预热至 \(5 \times 10^{-5}\) 后按余弦衰减，共训练 40,000 次迭代。

训练在 8 张 24 GB 显存卡上采用混合精度与分布式数据并行，全局批量不超 256，每卡每批处理音频不超 320 秒。唇部编码器采用冻结的 AV-HuBERT（视听自监督模型）大模型通用预训练版本，先验融合视觉编码器含 4 层门控融合层，维度为 512，先验嵌入数为 128，文本编码器为 2 层变换器，声学转换器含 4 层卷积增强变换器，条件流匹配采用 2 下采样加 2 中间加 2 上采样结构，声码器采用预训练 HiFi-GAN（高保真生成对抗声码器）。

#### 推理时两种条件如何切换

说话人控制独立于内容。说话人编码器为轻量预训练模型，从 0.5 秒参考语音提取说话人向量，沿时间重复后与语义特征拼接再映射到声学空间。替换为统一说话人向量后词错率与可懂度仅轻微变化，说明内容正确率主要来自视觉流与语音先验，而非说话人向量泄露的语句级别信息，该结论与原文对照试验一致。

推理输入恒为唇序列，条件二选一。免唇读时送入全局标记，激活全局先验；借助唇读时送入外部唇读模型预测的音素序列，激活内容相关先验。两种模式共享视觉主干与生成器。以粗谱为条件，用一阶欧拉求解生成常微分方程，5 步完成，引导尺度为 1.3，温度为 0.5。借助唇读模式报告的 RTF（实时因子）包含外部识别模型的耗时，体现了可选文本带来的真实开销。

### 内容正确率与语音质量是否同时达到现有最优

评测在 LRS2-BBC 约 224 小时与 LRS3-TED 超过 439 小时两个英语野外集上进行，跨域时仅用 433 小时 LRS3-TED 训练，直接测试 LRS2-BBC、WildVSR 与 CelebV-Dub。内容正确率以 Auto-AVSR 识别的词错率为主并用 Whisper 复核，方向越低越好；可懂度用 ESTOI（扩展短期客观可懂度），质量用 DNSMOS（深度噪声抑制平均意见分）与 UTMOS（东京大学平均意见分预测），同步用 LSE-D（唇音同步距离越低越好）与 LSE-C（唇音同步置信度越高越好），效率用 RTF（实时率），另有 20 位专家的盲测 MOS（平均意见分）及 95% 置信区间。

#### 跨域零样本与主结果趋势

下表为跨域评测的精简子集，聚焦 LRS2-BBC 在未见域上的表现，保留同一测试集上免唇读与借助唇读两种模式的可运行对照。斜杠前后分别表示借助唇读与免唇读，短横表示该模式不适用。原文完整 Table 6（本精简表未列出）还包含 WildVSR 与 CelebV-Dub 的完整行。

| Model | Test Data | WER(%)↓ | UTMOS↑ | DNSMOS↑ |
| --- | --- | --- | --- | --- |
|  | LRS3-TED | 20.5 / 20.6 | 3.734 / 3.678 | 2.885 / 2.728 |
| FlexLTS (ours) | LRS2-BBC | 21.4 / 24.7 | 3.421 / 3.407 | 2.655 / 2.592 |
| FlexLTS (w/o TS) | LRS2-BBC | – / 38.6 | – / 3.243 | – / 2.594 |
| RESOUND (Pham et al., 2025) | LRS2-BBC | 27.4 / – | 3.090 / – | 2.417 / – |
| V2SFlow (Choi et al., 2025a) | LRS2-BBC | – / 38.0 | – / 3.380 | – / 2.629 |

表中 FlexLTS 在 LRS3-TED 上借助与免唇读分别为 20.5% 与 20.6%，原文报告双模式词错率仅差 0.1%。零样本到 LRS2-BBC 时为 21.4% 与 24.7%，同集上借助唇读的 RESOUND 为 27.4%，免唇读的 V2SFlow 为 38.0%。质量侧 UTMOS（东京大学平均意见分预测）与 DNSMOS（深度噪声抑制平均意见分）保持可比，说明内容提升未以牺牲质量为代价。纯视觉变体在各集上词错率明显更高，证实文本先验提供了跨域可迁移的补充信息。

请看 LRS2-BBC 上的梅尔谱可视化大图，共 11 行 3 列。行自上而下为 FlexLTS 借助唇读、FlexLTS 免唇读、真值、声码器重建、RESOUND、LipVoicer、Faces2Voices、V2SFlow、DiffV2S、Intelligible 与 Multitask，列为 3 个不同样例。注意比较顶部两行与真值行的纹理清晰度及横向结构对齐程度。

[![原论文 Figure 4：Mel-spectrogram visualization on LRS2-BBC dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5c0c1f780aaf/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5c0c1f780aaf/figure-4.png)

> **图片来源：** 原论文 PDF 第 18 页，本文讨论 Figure 4（完整原页）。

*论文图 4：LRS2-BBC 上 11 行 3 列梅尔谱对比：两种模式 FlexLTS 与真值及 7 种既有方法的纹理差异（原论文 Figure 4）。*

像素中顶部两行 FlexLTS 的谐波条纹与能量分布最接近真值行，时频结构锐利且背景干净。中间 RESOUND 与 LipVoicer 在部分样例尚清晰，但时谱走向与真值存在偏移，暗示语义不一致。底部 Multitask 与 Intelligible 明显模糊，细节丢失。免唇读与借助唇读两行差异很小，与词错率差距小的结论一致，表明内化先验已能恢复接近真值的谱结构。

#### 与视觉条件语音合成方法的受控对比

下表对比近期视觉条件语音合成方法 AlignDiT，控制变量在于统一唇读输入与语音识别评估器。首行为原文报告的 19.5%，后两行为同一 Auto-AVSR 输入与 Whisper-medium 评估下的重测结果，消除评估器差异带来的不可比。

| Method | VSR Model | ASR Evaluator | WER(%)↓ |
| --- | --- | --- | --- |
| AlignDiT (Choi et al., 2025b) (reported) | Same as LipVoicer | Whisper-large-v3 | 19.5 |
| AlignDiT (re-evaluated) | Auto-AVSR | Whisper-medium | 21.6 |
| FlexLTS (LR-aided) | Auto-AVSR | Whisper-medium | 20.5 |

受控后 AlignDiT 为 21.6%，FlexLTS 借助唇读为 20.5%。结合主观听测，FlexLTS 在 LRS2-BBC 上自然度 4.27 与可懂度 4.14 均为免唇读最优，借助唇读时可懂度进一步升至 4.31，质量与同步与最强基线相当。主观细节见原文完整 Table 2（本精简表未列出）。需要指出，客观神经代理分与人工听感并非完全一致，本文同时报告两者，避免单一代理指标掩盖听感短板。

### 哪些模块与训练策略真正带来内容增益

消融在 LRS2-BBC 上进行，保持参数量可比，报告斜杠前后借助与免唇读的词错率、可懂度与质量。重点检验先验嵌入、文本分支、门控融合、低高层融合、声码器后处理与丢弃策略的作用，并用随机化干预验证先验是否存储了有效信息。原文完整 Table 4（本精简表未列出）还包含门控与高低层融合的更多行，本节先看核心两项。

#### 先验嵌入与文本分支的必要性

下表为范式消融的精简子集，保留完整 FlexLTS、去掉音素先验嵌入与去掉文本分支三行。去掉先验嵌入时直接用文本编码器输出作先验，去掉文本分支时仅用视觉流，均控制参数量相当。LSE-D 与 LSE-C 因变化可忽略而省略。

| Method | WER(%)↓ | ESTOI↑ | DNSMOS↑ | UTMOS↑ |
| --- | --- | --- | --- | --- |
| FlexLTS | 17.8 / 22.1 | 0.595 / 0.596 | 2.701 / 2.680 | 3.533 / 3.496 |
| –w/o PPE | 19.7 / 43.3 | 0.441 / 0.392 | 2.558 / 2.461 | 3.550 / 3.263 |
| – –w/o TS | – / 37.0 | – / 0.413 | – / 2.527 | – / 3.432 |

完整模型为 17.8% 与 22.1%，去掉先验嵌入后变为 19.7% 与 43.3%，免唇读端明显恶化，说明直接文本特征不足以支撑无文本推理，可学习嵌入是内化的关键。去掉文本分支后免唇读为 37.0%，证实先验通路提供了视觉之外的互补信息。随机化先验参数的对照进一步将双模式推高至 30.3% 与 30.4%，而其余部件不变，直接证明嵌入中存储了可被检索的音素规律。

请看先验与音素关联及梅尔谱细节对比。左为先验嵌入与音素表示点积的热图，横轴为 128 个先验序号，纵轴为音素表，右侧色条为 0.00 至 0.05。右为 3 列样例的梅尔谱，上中下分别为真值、纯视觉流与本文免唇读方法，白色虚框标出差异区。

[![原论文 Figure 3：Visualization Results.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/40cab939c0ec/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/40cab939c0ec/figure-3.png)

> **图片来源：** 原论文 PDF 第 9 页，本文讨论 Figure 3（完整原页）。

*论文图 3：左为先验嵌入与音素相似度热图，右为真值、纯视觉流与本文方法的梅尔谱细节对比（原论文 Figure 3）。*

像素中热图呈稀疏亮带，不同嵌入与不同音素形成对应，视觉相似的 /AW/、/AE/ 与 /AA/ 共享部分相关嵌入，另一些嵌入提供区分性线索，支持先验作为可复用参考空间的判断。右侧梅尔谱中纯视觉流在虚框内模糊缺失细节，本文方法恢复出与真值更接近的清晰结构，与客观可懂度提升一致，而非仅整体变亮。

#### 丢弃策略与编码器兼容性

下表比较无丢弃与渐进式文本丢弃在 RESOUND 与 FlexLTS 上的效果。无丢弃时两者免唇读均超 44.0%，双模式差距巨大。固定丢弃的细节见原文完整 Table 3（本精简表未列出）。渐进策略先学文本再适应全局条件，兼顾两者。

| Method | WER(%)↓ | ESTOI↑ | DNSMOS↑ | UTMOS↑ |
| --- | --- | --- | --- | --- |
| RESOUND* (Pham et al., 2025) | 25.6 / 44.7 | 0.424 / 0.397 | 2.445 / 2.376 | 2.997 / 2.766 |
| FlexLTS | 18.6 / 44.0 | 0.444 / 0.388 | 2.585 / 2.438 | 3.625 / 3.220 |
| RESOUND* (Pham et al., 2025)(+PTD) | 25.0 / 35.9 | 0.435 / 0.417 | 2.420 / 2.409 | 3.003 / 2.950 |
| FlexLTS(+PTD, ours) | 17.8 / 22.1 | 0.595 / 0.596 | 2.701 / 2.680 | 3.533 / 3.496 |

引入渐进丢弃后，RESOUND 免唇读从 44.7% 降至 35.9%，FlexLTS 从 44.0% 降至 22.1%，借助唇读也分别优化至 25.0% 与 17.8%。FlexLTS 双模式差距收窄至 4.3%，显著小于固定丢弃。先验数 128 为实用权衡，64 容量不足，256 未带来一致提升却增加开销。训练文本质量试验显示，即使唇读转写词错率高达 26.7%，仍接近真值训练效果，缓解了对人工标注的依赖。

下表检验先验学习与融合机制是否绑定特定视觉编码器。将默认 AV-HuBERT Large 替换为 USR2.0 Huge，其余部件不变，双模式词错率、可懂度与质量同步对比，验证框架的通用性。两种编码器均在 LRS2-BBC 上报告斜杠前后借助与免唇读结果。

| Visual Encoder | WER(%)↓ | DNSMOS↑ | UTMOS↑ | ESTOI↑ |
| --- | --- | --- | --- | --- |
| AV-HuBERT Large (Shi et al., 2022) | 17.8 / 22.1 | 2.701 / 2.680 | 3.533 / 3.496 | 0.595 / 0.596 |
| USR2.0 Huge (Haliassos et al., 2026) | 16.9 / 19.7 | 2.710 / 2.698 | 3.606 / 3.565 | 0.587 / 0.591 |

USR2.0 下为 16.9% 与 19.7%，优于 AV-HuBERT 下的 17.8% 与 22.1%，DNSMOS 与 UTMOS 亦有提升，ESTOI 保持可比。结果表明更强视觉表示能进一步放大收益，而机制本身不依赖特定编码器。说话人嵌入对照显示统一嵌入仅带来微小变化，证实内容增益主要来自视觉流与音素先验，而非说话人向量泄露。

### 在何种边界下结论成立与如何复现选用

结论成立依赖英语野外数据的假设。训练与评测仅用英语集，未验证其他语言的有效性。当唇证据严重不足时，学习到的先验可能偏向更常见的短语，定性示例中“TIME NOW” 被改写为“TIME OUT” 即属此类。借助唇读时若外部转写错误，仍可能误导生成，推理文本质量越差，输出词错率越高，但输出通常优于输入文本，显示先验的纠错作用有限而非完全消除依赖。

部署上需区分两种开销。免唇读无需外部识别模型，链路最简；借助唇读需计入外部模型耗时，原文要求实时率包含该部分。模型仅在学术许可下使用 LRS2-BBC 与 LRS3-TED，含可识别面部与声音信息，不得重分发原始音视频，公开展示示例应筛查敏感内容。生成语音不得作为可靠取证证据，使用需经视频人物与参考音频说话人明确同意，并清晰标注为合成。

复现需核对三件事。数据与预处理按附录的视频与音频流程执行，训练文本默认用语音识别转写而非真值。计算为 8 卡混合精度训练 40,000 次迭代，冻结唇编码器、说话人编码器与声码器。推理统一用 5 步欧拉与引导，未披露前瞻窗口与显存峰值。论文提及演示页链接，但该链接仅证明提到该地址，不证明代码与权重已公开，原文未披露可直接运行的仓库与权重下载，复现应以附录超参与本文数值为准。

选型建议上，若追求内容正确率且无外部唇读条件，优先采用本文免唇读模式，其在两集上已超越既有借助唇读方法。若有可靠唇读文本，可切换至借助唇读模式进一步降低词错率。试听时可对照演示页中 25 个未见说话人样例与野外片段，重点比较元音与短语连贯性，而非仅看频谱清晰度。未来可探索多语与不确定条件下更可靠的先验选择与融合。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频为 25 FPS，唇区 96 × 96 灰度提取并裁剪至 88 × 88，按序列均值方差归一化；音频为 16 kHz 采样，80 维对数梅尔谱，窗长 640 点，跳长 160 点，每秒约 100 帧，按均值 -5.5 与标准差 2.0 归一化；说话人嵌入来自 0.5 秒参考音频；推理用一阶欧拉 5 步，引导尺度 1.3，温度 0.5；前瞻延迟与显存峰值原文未披露。
- **训练与评测数据**：LRS2-BBC 约 224 小时 BBC 节目与 LRS3-TED 超过 439 小时 TED 演讲，均为英语野外音视频标准划分；跨域仅用 433 小时 LRS3-TED 训练，直接测试 LRS2-BBC、WildVSR 与 CelebV-Dub；训练文本默认用语音识别转写再经字音转换得保留词间空格的音素序列，对比用真值与唇读转写。
- **算力与训练耗时**：8 张 NVIDIA RTX 3090 24 GB，混合精度与分布式数据并行，训练 40,000 次迭代，AdamW 优化器，学习率前 30% 预热至 5 × 10^-5 后余弦衰减，动态批最大全局 256，每卡每批不超 320 秒音频。
- **核心超参数与配置**：冻结 AV-HuBERT Large 第 24 层投影至 512 维，文本编码器 2 层 Transformer 512 维中间 2048 维，128 个 512 维可学习音素先验嵌入，视觉融合 4 层 512 维 Conformer，声学转换 4 层 Conformer 输出 80 维粗谱，条件流匹配为 2 下 2 中 2 上 Transformer 块，损失权重均为 10，条件丢弃概率 0.2，渐进丢弃最大概率 0.8 进度系数 0.6。
- **推理速度与部署开销**：两种模式共享主干与生成器，仅先验激活条件不同，欧拉 5 步生成终谱后经预训练声码器合成；借助唇读模式实时率包含外部唇读模型耗时；具体毫秒延迟、吞吐与显存占用原文未披露完整表格。
- **开源产物与协议状态**：论文正文提及演示页链接可试听 500 个视频与野外片段，未给出可直接运行的代码仓库、权重下载与数据重分发说明，复现应以附录预处理与超参为准并遵守学术许可。
- **附录与补充材料要点**：附录给出视频音频文本预处理、编码器与声码器结构、训练推理与基线复现细节、先验数敏感性、随机化先验、说话人嵌入、训练与推理文本质量、不同语音识别评估、渐进丢弃跨方法迁移、梅尔谱可视化、演示视频组织、数据许可与伦理说明，LRS2-BBC 与 LRS3-TED 限于学术研究使用。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.7/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.737`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.737/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.737.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.737`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：无唇读WER在LRS2由35.6%降至22.1%、LRS3由27.9%降至20.6%，且无唇读已超越既有唇读辅助方法，幅度大且同协议可核对。

- 核心优势：去掉先验嵌入无唇读WER从22.1%退化至43.3%，渐进丢弃四列最优并将双模式差距收窄至4.3%，因果证据直接充分。

- 核心优势：20人165样本盲评报告95%置信区间且双ASR评测器差距仅0.7%与0.3%，跨数据集零样本亦优于RESOUND与V2SFlow，协议规范。

- 主要短板：跨域绝对词错率仍高达WildVSR无唇读55.6%与CelebV-Dub43.9%，且仅英语数据验证，多语言与强遮挡高噪声场景未覆盖。

- 主要短板：推理仍需5步流匹配采样与冻结大视觉编码器，原文提RTF评价却未给出具体硬件延迟实测，仅支持离线整句生成。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
