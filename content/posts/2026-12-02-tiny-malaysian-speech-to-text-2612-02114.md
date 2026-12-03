---
title: "Tiny Malaysian Speech-to-Text"
date: 2026-12-02
draft: false
tags: [语音识别, 知识蒸馏, 流式处理, 模型融合]
categories: [论文速递]
description: "针对马来西亚混语通话装不下 1.54B 生产模型的问题，该文经教师接口蒸馏 3,247 小时文本并统一四语书写与电话线模拟训练出 36.1M 与 40.4M 双头 Zipformer，在公开基准上 transducer 以 10.2% 追平教师 10.7% 并远好于同尺寸马来西亚 Whisper tiny 27.0%，代价是读英语与大陆口音普通话仍弱、流式分块掉点与新数据直接微调会遗忘而须混入旧数据重训加权平均弥补。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.02114"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单核可跑的马来西亚四语小语音识别器"
paper_digest_original_title: "Tiny Malaysian Speech-to-Text"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.02114v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.02114v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.02114v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"method","id":"method.model-combination","label":"模型融合"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对马来西亚混语通话装不下 1.54B 生产模型的问题，该文经教师接口蒸馏 3,247 小时文本并统一四语书写与电话线模拟训练出 36.1M 与 40.4M 双头 Zipformer，在公开基准上 transducer 以 10.2% 追平教师 10.7% 并远好于同尺寸马来西亚 Whisper tiny 27.0%，代价是读英语与大陆口音普通话仍弱、流式分块掉点与新数据直接微调会遗忘而须混入旧数据重训加权平均弥补。"
paper_digest_reader_sections: [{"heading":"马来西亚混语通话为何装不下大模型","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从四类音频到统一训练表的双头蒸馏路线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"Zipformer 编码器与双解码头的帧率与词表设计","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"电话线模拟与多阶段训练及流式因果改造","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"公开基准与分语言分信道的误差对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练子集与权重平均的归因与失效模式","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"数据偏差与部署验证边界及选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Scicom (MSC) Berhad, Malaysia"],"name":"Husein Zolkepli"}]
paper_digest_abstract_sha256: "f4fe0f5ead1c53fb1b79a68e76444817c3e9d3ab205e96e2d7fd02e0184d6957"
paper_digest_sidecars: {"citation.bib":{"sha256":"af8c0b0e5e14cf6c46fe3622a466740752cb50b2246c2fa4989d3e5509cbbd6b","url":"/audio-research-portal/client/papers/2026-12-02/2612-02114/citation.bib"},"citation.json":{"sha256":"da48a33b6d11c02668a0ff0976f8c616a5d3c071bbcb5cf5ee2465f9ff5a3617","url":"/audio-research-portal/client/papers/2026-12-02/2612-02114/citation.json"},"citation.ris":{"sha256":"2ac119653850e6f54bb0773cfa56919ae6494d13c241ba84bd51cff7f949dd16","url":"/audio-research-portal/client/papers/2026-12-02/2612-02114/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"88e413750f5b8b6a71e2fd06fdfb7bca84335f3f79d6ebd4c60e4b0a858f1007","url":"/audio-research-portal/client/papers/2026-12-02/2612-02114/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8699b564cbf70ea6ce537dc888722d0a30a9711526dd061172166c0332eb41bb"
paper_digest_api_reader_plan_sha256: "1a0ed75975d62f984149a91ae73a1a1fb4f6f1f70cc685f7f5c74b9e73ea47f9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a6811eca4de7f7be86862dfa6c3072f0190488d7d42e51c23d1cd56262ea460c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "046c897bdf90b513e4eab3260019239f46a498432bbe996a731e751531aed65e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "964fd5d02542ec01cc821ff853b561f5a6ce3ff467728001692723ca08d935ba"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b537ab789f374d80e97bd514d3004302adf40813dbd6a6f555145a95b44c1abc"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 单核可跑的马来西亚四语小语音识别器

> 英文题目：*[Tiny Malaysian Speech-to-Text](https://arxiv.org/abs/2612.02114v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.4/10 | 技术严谨 6.4/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 5.9/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 8.4/10


## 👥 作者与机构

- Husein Zolkepli：Scicom (MSC) Berhad, Malaysia

## 📌 核心摘要

**问题与瓶颈：** 马来西亚日常语音在一次通话内混合马来语、英语、普通话和泰米尔语，输入覆盖宽带播客与窄带电话，输出为统一书面转写。生产系统是经马来西亚电话语音微调的 Whisper large-v3，含 1.54 B 参数，需 GPU 才能运行，无法用于语音代理触发器、坐席桌面和电话终端。公开小模型仅覆盖英语、中文或欧洲语言，在本地口音、电话信道和语码混合下错误率高。根本困难在于多语言声学差异大、电话带宽与噪声造成信息缺失，以及四种语言书写规范不一致，单一小编码器难以同时兼顾容量、鲁棒性和统一输出。

**核心思路与方法架构：** 与最接近的 icefall 小 Zipformer 基线相比，本文保留编码器一次前向加轻量输出头的思路，增量在于只经接口蒸馏大模型、统一书写形式并让同一套权重兼顾离线与流式。以一段呼叫中心通话为例，音频先变为 80 维对数梅尔特征并降至每秒 50 帧，经 6 组分别运行于每秒 50、25、12.5、6.25、12.5 和 25 帧的 Zipformer 层后输出每秒 25 帧表示，编码器含 33.8 M 参数。线性 CTC 头与只看前两词的无循环解码器的换能器头共享该编码器，分别形成 36.1 M 和 40.4 M 模型，词表为四语言等权训练的 6,000 个 SentencePiece 子词，v4 后扩至 6,877 片，经 8 位量化后小于 50 MB。训练时教师转写仅保留满足阈值的高置信片段，全部文本经语言模型提议加确定性守卫改写为一种形式，45% 片段过模拟电话线，因果化后同一权重以整句和 320 ms、640 ms、1,280 ms 分块混合训练，另有 160 ms 分支，从而直击容量与信道失配根因。

**关键实验与核心代价：** 在公开马来西亚基准 Revolab 的 820 个片段上，词错率 (WER，越低越好 ↓) 以整句贪婪解码评分，v3 换能器为 10.2%，低于 50 MB 以下最强可比 Whisper 系基线 Malaysian Whisper tiny 的 27.0%，与经接口调用的教师模型的 10.7% 基本持平，而 CTC 模型为 14.2%。字符错率 (CER，越低越好 ↓) 用于普通话集合，马来西亚普通话上 CTC 为 20.5%，换能器为 19.8%，教师模型为 22.6%。本文未做人工主观听测，仅以 WER 与 CER 评分，不涉及 MOS 或神经代理指标。代价方面，8 位量化仅增加 0.1 至 0.2 个百分点，最差电话编码 Opus 8 kbit/s 增加 2.0 个百分点至 12.1%，仍低于干净音频上 Malaysian Whisper small 的 13.6%。同一权重流式化后，v6 在 320 ms 分块下基准为 13.8%，中位词延迟为 425 ms，CTC 在单 CPU 核心上达每秒处理 60 秒音频。关键消融显示，仅用人工标注训练比全量高 10.3 个百分点，而仅用教师转写使 FLEURS 普通话从 35.0% 恶化至 88.0%，五路短延续平均较最优单路在基准上降低 0.7 个百分点。

**适用边界与深读导览：** 结论成立前提是测试语音接近训练中的广播、播客和朗读，以及经模拟电话线增强的呼叫语音，并依赖人工标注覆盖普通话、泰米尔语、方言和电话场景。未覆盖重口音、重叠语音和劣质线路等被置信过滤丢弃的困难音频，泰米尔语和普通话来源少，句内真实语码切换仅以合成与拼接近似，基准与训练播客是否重叠未核查，速度与延迟为单机实测。权重已在 Hugging Face 集合发布，可对照趋势与基线差异。深读可查下方方法概述的编码器与双头连接、创新点的过滤与归一化机制，以及实验结果中消融与合并表的适用范围。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/Scicom-intl/Tiny-Malaysian-STT-CTC> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Scicom-intl/Tiny-Malaysian-STT-Transducer> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/collections/Scicom-intl/tiny-stt> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 马来西亚混语通话为何装不下大模型

马来西亚日常通话常在一通电话内混合马来语、英语、普通话与泰米尔语，生产系统使用微调后的 Whisper large-v3，参数达 1.54B，必须依赖 GPU。语音助手中的话音检测、坐席桌面与电话机通常只有单核 CPU，难以承载大模型。公开小模型难以填补空白，Whisper tiny 与 base 在四语上错误很多，开放的 CTC 与 transducer 检查点多覆盖英语、中文或欧洲语言，对马来西亚混说支持不足，端侧落地面临精度与算力双重缺口。

识别任务可定义为输入 16 kHz 音频，输出统一书写形式的文字，评测用词错率与普通话字错率。目标是在 50 MB 以内 8 位权重下同时保证整段识别精度与流式低延迟。基准为 Revolab 公开集 820 段，分 12 类，每段有两个参考，以更接近者计分并统一所列拼写变体。域外还需按语言在 FLEURS 与 Common Voice 上计分，并在电话编解码后复测，以检验信道失配下的稳定性。

#### 教师监督与统一书写形式

训练表共 4,071 小时 1,877,943 段，来自 11 个来源，其中教师转写 3,247 小时，人工标注 502 小时，朗读脚本 322 小时。教师为生产用微调模型，仅经转写接口访问，不提供权重与隐状态，共转写 1,905,235 段。过滤保留平均对数几率不低于 -0.35、压缩比不高于 2.4、无一至五词短语连续重复 15 次且语言属四语者。在标注电话上，阈值上 85% 片段词错率为 16.9%，阈值下为 55.5%，整体为 31.4%，过滤后保留 81% 无标注片段。

所有转写须归一为教师训练标签的书写惯例，共六步逐编辑改写。先按固定表改写填充词并整理空格与全半角标点，再由微调语言模型连接马来语缀与英语复合词并修正大小写与标点。确定性守卫要求每个输出词为输入词、列表改写或邻词同字母拼接，否则逐条拒绝并回退。第二模型复核疑问词缀等守卫难见错误，第二遍再处理电话与身份证分组与拼读字母，最后统一引号破折号与重音符号。3,890,429 条中 29.4% 被改动，2.9% 至少被拒绝一次。

词汇表按四语等权重训练共 6,000 个子词，否则泰米尔语会被切成单字母。其中中文占 2,933 个并覆盖文本中 99.95% 汉字，泰米尔语占 873 个，马来语与英语共用 2,155 个拉丁子词，每个数字自成一片，词汇表外字符仅占 0.01% 并从目标中舍去。后续版本为补足大陆普通话常见姓氏地名追加 877 个高频汉字至 6,877 个并保留旧编号，新行以已知中文行均值初始化，使输出在学到之前保持不变。

#### 编码器结构与训练部署衔接

学生为 Zipformer 编码器同时带 CTC 头与 transducer 头，编码器将 80 维对数梅尔特征降至每秒 50 帧，6 组堆叠分别跑在 50、25、12.5、6.25、12.5 与 25 帧，输出为 25 帧。CTC 头为单层线性层，transducer 头为连接器加仅看前两词的无循环解码器。为压至 8 位 50 MB 以内，中间 3 组由 256 加宽至 320、384 与 320 并在最慢组加一层，编码器为 33.8M 参数，CTC 整机为 36.1M，transducer 整机为 40.4M。量化后 CTC 单文件为 43.9 MB，transducer 三文件共 48.7 MB，均可在 sherpa-onnx 运行。

训练中 30% 片段变速 10% 以内，30% 加 3 至 25 dB 呼叫中心噪声，12% 过真实编码器，45% 在显卡上过模拟电话线，保留 200 至 350 Hz 起至 2.8 至 4.2 kHz 通带并以 G.711 压至 8 位，另加线路噪声与丢包。一个周期为 1,000 小时按固定比例抽样，共看 90,000 小时。因果化后注意力只看过去与当前块，40% 批次仍看整段，使同一套权重兼顾整段与 320、640 与 1,280 ms 分块。短延续平均与新旧混合再平均得到 v6，首版 v3 在基准上 transducer 为 10.2%，CTC 为 14.2%，优于 50 MB 内最优的马来西亚 Whisper tiny 的 27.0%，与教师的 10.7% 持平。

训练按固定比例抽样，一个周期为 1,000 小时并向人工标注与电话倾斜，批次按长度归组至 800 秒，损失为剪枝 transducer 加权重 0.2 的 CTC，优化器与掩膜沿 Zipformer 配方并以 0.045 基础学习率推进。整个过程共看 90,000 小时，前 60,000 小时即早期版本 v2，后续在同一计划上继续并对尾段取平均。教师转写在训练中仍在陆续到达，前 38% 仅见约 2,000 小时，最后 46% 才接近最终 4,071 小时。

流式与整段共用同一套权重。编码器改为因果形式后注意力只看过去与当前块，卷积按块内与块外拆分且保持精确等价，起始时整段精度与 v3 一致。每批按 320、640 与 1,280 ms 分块，另有 40% 批次仍看整段，每块可见过去 1.28 至 5.12 秒。v3.1 在此继续 30,000 小时，v4 再继续 30,000 小时并换至 6,205 小时大表与扩充后词汇，使整段与分块精度兼得。

### 从四类音频到统一训练表的双头蒸馏路线

训练表共 4,071 小时 1,877,943 段，来自 11 个来源。教师转写占 3,247 小时，人工标注占 502 小时，朗读脚本占 322 小时。按主导语言约 50% 马来语、32% 英语、6% 普通话与 12% 泰米尔语。每轮取 1,000 小时按固定比例抽样，人工标注与电话音频占比高于其规模，来源过小则只给一遍，余量按比例分给其余来源。

| SOURCE | TRANSCRIPT | HOURS | CLIPS | LANGUAGES | SPEECH |
| --- | --- | --- | --- | --- | --- |
| Malaysian Emilia | Teacher | 1,933 | 718,451 | Malay, English | podcasts, parliament, online video |
| IMDA National Speech Corpus | Teacher | 627 | 363,991 | Malay, English, Mandarin, Tamil | conversations in Singapore English |
| Common Voice 22 Tamil | Human | 242 | 136,885 | Tamil | read sentences |
| Synthetic calls | Script | 306 | 105,133 | Malay, English, Mandarin, Tamil | voice-model speech of call-centre text |

本表为摘选，原文完整 Table 1（本精简表未列出）包含更多行列。下表保留马来西亚 Emilia 1,933 小时、IMDA 国家语料 627 小时、Common Voice 泰米尔语 242 小时人工朗读与合成呼叫 306 小时脚本 4 类，分别对应教师、人工与脚本 3 种转写来源。电话未标注与已标注呼叫为私域音频，文本均不公开。Emilia 的播客与议会节目与基准节目类型相近，后续需警惕录音重叠。

为理解从音频到训练表的完整路线，下图按序展示 3 条来源如何汇入同一归一化流程。未标注音频经教师与置信度过滤，已标注保留自身转写，脚本保留朗读文本，随后逐词编辑统一为教师训练约定的书写形式，最终汇总为 4,071 小时训练表。

[![原论文 Figure 1：From audio to the training table: one transcript after each stage.](https://arxiv.org/html/2612.02114v1/img/fig_pipeline.png)](https://arxiv.org/html/2612.02114v1/img/fig_pipeline.png)

*论文图 1：从三类音频经教师过滤与六步归一到训练表的完整数据路线（原论文 Figure 1）。*

像素中顶行自左向右为片段、教师、置信度过滤、人工转写与朗读脚本，底行为模型编辑、守卫、裁判、确定性遍与码点共 6 步。置信度条横轴为 -1 至 0，阈值画在 -0.35 处，右侧保留 81% 片段。示例中填充词由 laa 改为 la，bilnya 合并，tak ada 改为 tiada 被标粉退回，号码改为 012-3456789 分组，引号改为直引号。右侧堆条蓝色教师最长，绿色人工与橙色脚本较短。

### Zipformer 编码器与双解码头的帧率与词表设计

与最近的 icefall 小 Zipformer 相比，本工作保留整体骨架，只加宽中间 3 组并给最慢组加一层。3 组宽度由 256 增至 320、384 与 320，最慢组层数增加。由于这几组每秒帧数少，参数增加而计算增加有限。编码器为 33.8M 参数，CTC 模型 36.1M 参数，transducer 模型 40.4M 参数。词表用 6,000 个 SentencePiece，四语等权训练，否则泰米尔语会被拆成单字母。

以 1 秒 16 kHz 音频为例，波形共 16,000 采样，先算 80 维对数梅尔特征，每秒 100 帧，得到 100 × 80 张量。卷积降至每秒 50 帧后进入 6 组，帧率依次为 50、25、12.5、6.25、12.5 与 25 帧每秒，宽度为 192、256、320、384、320 与 256，输出为每秒 25 帧、宽度 384。CTC 头为一层线性 384 到 6,000 加 Softmax，transducer 头为联合器加只看前两个词元的解码器。

下图自下而上展示同一 320 ms 音频的帧数收缩与加宽过程，右侧拆解单层内部模块，顶部对比两种头如何把编码器输出变为文字。深色行表示更宽的层，箭头标出上下采样与汇合位置，可对照上一段的帧率变化阅读。CTC 分支显示空白与重复合并，transducer 分支显示空白右移与写词上移的格点路径。

[![原论文 Figure 5：The student, from the audio at the bottom to the text at the top.](https://arxiv.org/html/2612.02114v1/img/fig_student.png)](https://arxiv.org/html/2612.02114v1/img/fig_student.png)

*论文图 5：Zipformer 六组帧率收缩与 CTC 和 transducer 双头的文字生成方式（原论文 Figure 5）。*

像素中底部为 16 kHz 波形与 80 bins 每秒 100 帧的对数梅尔，随后卷积降采样与 6 组堆叠向上收窄再展开，顶部左侧 CTC 用一层线性输出 nak 与 bayar 等，右侧 transducer 用一帧加前两个子词经线性相加与 tanh 线性 Softmax 决定空白或子词。右侧单层自下而上为前馈、非线性注意力、自注意力、卷积、前馈、自注意力、前馈与 BiasNorm，旁路将输入混合回输出。量化时编码器与 CTC 头每矩阵一 scale，联合器每通道一 scale，解码器只量化嵌入表，卷积保持浮点，文件为 43.9 MB 与 48.7 MB。

### 电话线模拟与多阶段训练及流式因果改造

教师为微调后的 Whisper large-v3，只经转写接口调用，返回文本、检出语言、分段平均词元对数几率与压缩比。保留需同时满足平均对数几率至少 -0.35、压缩比至多 2.4、无一至五词短语连续重复 15 次且语言为四者之一。在已标注电话上教师总体 31.4% 词错率，阈值上 85% 片段为 16.9%，阈值下为 55.5%。泰米尔语与马来西亚普通话趋势相同，方言在阈值上仍达 41.4%，置信度不可信。空转写永不视为静音，有语音但教师给空的占 13%，未标注共保留 81% 片段。

所有转写经六步硬归一化统一为教师训练约定的写法。先按规则改填充词并去括号、合中文空格与全角标点，再由微调语言模型合马来语缀与英语复合词、改大小写与标点，不许增删调序翻译或改数字。守卫逐词检查输出词须为输入词、列表改写或同字母邻词合并，失败单条退回。裁判二次读义，kan 作疑问标记误合则整段回退到第一步。随后号码按组加横线、拼读字母加横线连起，最后统一引号横线与去重音。3,890,429 条中 29.4% 改动，2.9% 至少被退回一条，1,024 条模型调用失败只保留确定性步骤。

下图展示训练时同一片段如何被逐级劣化，左侧数据工人逐片段处理速度、噪声与真实编解码，右侧 GPU 整批处理房间、电话带通与 G.711 链路，最后算特征并做 SpecAugment。每级标注适用比例，电话线 4 级为累积叠加，其余单独示意，合成片段演示，编解码示例为低码率 Opus。

[![原论文 Figure 6：Augmentation: one clip after each stage, time across and frequency up to 8 kHz (the last two…](https://arxiv.org/html/2612.02114v1/img/fig_telephone.png)](https://arxiv.org/html/2612.02114v1/img/fig_telephone.png)

*论文图 6：训练时速度噪声编解码与电话线四级累积的数据劣化示意（原论文 Figure 6）。*

像素中时间横向、频率纵向至 8 kHz，最后两图为梅尔 bins。电话带通保留 200 至 350 Hz 起到 2.8 至 4.2 kHz，G.711 以 8 位压扩，随后 60% 加嘶声与工频 hum，35% 加 20 ms 成串丢包，电平峰值 0 至 -30 dBFS，3% 削波。速度取 0.9 至 1.1 倍占 30%，呼叫中心噪声 3 至 25 dB 信噪比占 30%，真实编解码占 12%，合成混响占 8%，电话线占 45%，另 1% 纯噪声给空文本。特征为 80 bins 每秒 100 帧，90% 做时频掩码。每轮 1,000 小时固定比例抽样，批按时长分组至 800 秒，损失为剪枝 transducer 加 0.2 权重 CTC，ScaledAdam 基础学习率 0.045，累计 90,000 小时。

### 公开基准与分语言分信道的误差对比

评测以 Revolab 基准 820 段 12 类为主，每段有两个参考，取更接近者计分并统一所列拼写变体。域外按语言在 FLEURS 测试集与 Common Voice 泰米尔语测试集上计分，自有域用标注来源留出片段，普通话用字错率，其余用词错率。基准外先经归一化第一步再小写去标点并合数字组。电话条件为 G.711 mu-law 8 kHz、GSM 全速率、Opus 8 kbit/s 与 MP3 16 kbit/s。基线中 Whisper 类用 CTranslate2 8 位宽 5 解码，另 4 类用 Transformers 贪心 32 位浮点，尺寸按每参数 1 字节计。速度为单核贪心每秒音频秒数，区间为片段重抽样，全部为客观词错率字错率，无人工听测，自有行因基线未见训练音频不可比。

#### 基准总体与尺寸速度

下表为摘选主结果，保留可实际运行的两种发布与同尺寸最强基线及最强跨尺寸基线与教师。尺寸为 8 位权重文件，速度为单核倍速，基准词错率附 95% 区间。CTC 与 transducer 同编码器不同头，可对照精度与速度差异阅读。本表为摘选，原文完整 Table 3（本精简表未列出）还包含更多基线行。

| SYSTEM | PARAMETERS | SIZE, 8-BIT | SPEED, ONE CORE | BENCHMARK WER | 95% CI |
| --- | --- | --- | --- | --- | --- |
| Ours, CTC | 36.1M | 44 MB | 60x | 14.2 | 13.2–15.2 |
| Ours, transducer | 40.4M | 49 MB | 49x | 10.2 | 9.3–11.0 |
| Malaysian Whisper tiny | 37.8M | 39 MB | 16x | 27.0 | 24.0–30.9 |
| Malaysian Whisper small | 241.7M | 245 MB | 3x | 13.6 | 12.3–15.0 |
| Teacher | 1.54B | – | – | 10.7 | 9.7–11.8 |

精简表内 transducer 为 10.2%，95% 区间 9.3–11.0，CTC 为 14.2%，区间 13.2–15.2。同 50 MB 内最强 Whisper 族为马来西亚 Whisper tiny 27.0%，区间 24.0–30.9，transducer 低 16.9 个百分点，区间 -20.4 至 -14.0。跨尺寸最强为马来西亚 Whisper small 13.6%，教师为 10.7%，区间 9.7–11.8，transducer 与教师相差区间 -1.5 至 +0.4，可视为相当。速度上 CTC 60x 与 transducer 49x 明显快于 tiny 的 16x 与 small 的 3x，文件为 44 MB 与 49 MB。

#### 分语言与分领域的强弱分化

下表为原文完整 Table 4，按语言与领域拆分误差，普通话为字错率，其余为词错率，教师列仅作参照。行覆盖 FLEURS 四语、Common Voice 泰米尔语、方言、马来西亚普通话、电话呼叫与两组合成呼叫，列覆盖本工作双头、Whisper 三尺寸、马来西亚 Whisper 三尺寸与教师。

| SET | RATE | THIS PAPER | THIS PAPER | WHISPER | WHISPER | WHISPER | MALAYSIAN WHISPER | MALAYSIAN WHISPER | MALAYSIAN WHISPER | TEACHER |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  | CTC | TRANSDUCER | TINY | BASE | SMALL | TINY | BASE | SMALL |  |
| FLEURS Malay | WER | 16.9 | 12.2 | 72.5 | 40.6 | 21.6 | 30.6 | 19.5 | 12.9 | 11.8 |
| FLEURS English | WER | 29.4 | 21.3 | 14.8 | 13.4 | 8.5 | 25.1 | 64.5 | 89.1 | 6.5 |
| FLEURS Mandarin | CER | 26.6 | 32.7 | 42.3 | 32.1 | 20.4 | 369.1 | 421.8 | 366.8 | 8.5 |
| FLEURS Tamil | WER | 19.7 | 16.0 | 125.7 | 70.9 | 43.8 | 119.0 | 138.6 | 101.7 | 27.6 |
| Common Voice Tamil | WER | 12.1 | 8.4 | 142.3 | 64.7 | 38.2 | 121.0 | 132.6 | 102.1 | 26.1 |
| Malay dialects | WER | 22.1 | 14.9 | 92.2 | 67.1 | 55.6 | 65.9 | 56.1 | 47.6 | 49.7 |
| Malaysian Mandarin | CER | 20.5 | 19.8 | 119.0 | 97.0 | 77.5 | 312.9 | 290.0 | 179.8 | 22.6 |
| Telephony calls | WER | 24.3 | 23.2 | 130.3 | 124.3 | 78.0 | 101.8 | 84.6 | 59.7 | 36.2 |
| Synthetic calls | WER | 9.7 | 6.5 | 58.7 | 49.4 | 37.7 | 87.4 | 93.7 | 63.9 | 5.4 |
| Synthetic calls, agent path | WER | 10.0 | 6.7 | 51.1 | 55.7 | 39.4 | 83.7 | 86.1 | 95.0 | 4.4 |

完整表内读马来语 transducer 12.2% 接近教师 11.8%，FLEURS 泰米尔语 16.0% 与方言 14.9% 明显好于教师 27.6% 与 49.7%，马来西亚普通话 transducer 19.8% 好于教师 22.6%，电话呼叫 transducer 23.2% 好于教师 36.2%。未胜出项同样明确，读英语 transducer 21.3% 远差于教师 6.5%，FLEURS 普通话 transducer 32.7% 差于 Whisper small 20.4%，合成呼叫 transducer 6.5% 差于教师 5.4%。电话与合成呼叫为学生训练留出集，基线未见这些音频，数值不可比。全部为客观误差，无人工听测。

### 训练子集与权重平均的归因与失效模式

消融固定总音频量 20,000 小时与同一配方与词表，子集越小重复越多，可比性来自重复而非时长。共试全量、仅标注加脚本、标注加播客视频、标注加会话、标注加未标注呼叫、仅教师转写、去合成呼叫与去已标注呼叫 8 种。每种报告基准两种头与 transducer 分语言分领域误差，电话合并测试与开发留出段。

下表摘选关键 4 种与两种去留对照，保留基准双头与普通话、泰米尔语、方言、电话与合成列。小时列可看出子集重复程度，小时越少重复越多。本表为摘选，原文完整 Table 5（本精简表未列出）还包含会话与未标注呼叫等行。

| TRAINING AUDIO | HOURS | BENCHMARK CTC | BENCHMARK TRANSDUCER | TRANSDUCER, BY SET MANDARIN | TRANSDUCER, BY SET TAMIL | TRANSDUCER, BY SET DIALECTS | TRANSDUCER, BY SET CALLS | TRANSDUCER, BY SET SYNTHETIC |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Every source | 1,995 | 22.2 | 14.5 | 35.0 | 19.8 | 20.2 | 28.6 | 11.0 |
| Labelled and scripted only | 824 | 36.4 | 24.8 | 31.7 | 17.5 | 25.0 | 31.1 | 9.8 |
| Labelled + podcasts and video | 1,309 | 22.0 | 14.4 | 32.7 | 18.6 | 19.9 | 28.6 | 11.3 |
| Teacher’s transcripts only | 1,171 | 23.1 | 15.7 | 88.0 | 42.9 | 51.7 | 34.9 | 19.7 |
| All but synthetic calls | 1,689 | 22.0 | 14.7 | 38.8 | 19.1 | 20.4 | 27.5 | 17.8 |
| All but labelled calls | 1,897 | 22.1 | 14.5 | 34.6 | 19.5 | 20.4 | 34.1 | 10.3 |

精简表内全量基准 transducer 14.5%，仅标注加脚本为 24.8%，高 10.3 个百分点。加播客视频后为 14.4%，与全量相差区间 -0.6 至 +0.4，可视为持平，播客视频扛起基准。仅教师转写时 FLEURS 普通话由 35.0% 升至 88.0%，泰米尔语由 19.8% 升至 42.9%，方言由 20.2% 升至 51.7%，人工标签扛起三者。去已标注呼叫后电话由 28.6% 升至 34.1%，高 5.5 个百分点。去合成呼叫后合成集由 11.0% 升至 17.8%，合成只帮自身。

缺失消融同样重要。词汇加普通话数据同时加入，无法分离两者对 FLEURS 普通话由 32.7% 到 22.3% 的各自贡献。合成代码切换 3 组各只改善自身测试集，基准与电话基本不动，真实句内切换 301 词仅长句组改善 -4.3 个百分点且区间含零。合并上原文 Table 10 报告均匀平均最稳，线性中点与全平均相当，任务算术在 0.5 处达 639% 词错率崩溃，TIES 与 DARE 更差，说明同任务同起点权重同向移动，丢权重即丢共识。

### 数据偏差与部署验证边界及选型建议

训练文本多为模型所写，过滤丢掉教师不确定者，也丢掉最难音频，重口音、重叠与坏线路首当其冲。置信度在方言上失灵，阈值上仍为 41.4% 错误，与标注电话阈值上 16.9% 形成对照，说明阈值在该域不可信。泰米尔语靠域外朗读加机器转写视频，普通话靠单一自有集加 FLEURS 与 Common Voice，来源少且口音覆盖窄。真实句内切换词数稀少，拼接长句或合成语音只能改善自有测试集，对真实混说迁移有限，消融中教师转写承载基准而人工标注承载方言与电话。

基准的播客与议会节目与 Emilia 同类节目，原文未查录音重叠，增益可能含同分布红利。速度与延迟在单机单核测得，换机型会变。v4 在基准上整段为 10.4%，320 ms 块为 15.3%，160 ms 分叉为 18.1%，20 ms 馈入时中位词延迟为 414 ms，90 分位为 493 ms，块计算为 13 ms。电话编解码最差加 2.0 个百分点，Opus 8 kbit/s 下为 12.1%，仍低于干净音频下马来西亚 Whisper small 的 13.6%。240 比较规则未校正多重比较，9 个候选多因一至四处刚过零被拒，通过也可能为运气，大增益集中于新音频相近集合。

语言切换代价在拼接评估中显现。将两种语言片段拼成一轮时 v3 为 28.0%，分开听为 17.1%，代价为 10.9 个百分点。训练中将两成片段与同语另一片段以室内底噪相接后，试点代价由 11.0 降至 0.6 个百分点，v4 整段代价为 0.5 个百分点。3 组合成混说各约 10 小时、13 小时与 15 小时，每组只改善自有测试集，对基准与电话几乎不动，长句组仅使真实混句中英语词改善 4.3 个百分点且区间跨零，故未单独进入发布版。

流式与整段共用一套权重的执行过程已有明确分工。因果编码器只看过去与当前块，卷积拆为跨越过去帧的部分与块内部分，拆分精确故起初与整段持平。训练时每批按 320 毫秒、640 毫秒或 1,280 毫秒分块，另有四成批次仍看整段，每块再回看 1.28 秒至 5.12 秒历史，使同一套权重兼顾两种模式。后续平均亦分工明确，短延续各走不同随机种子与增强选项，平均后基准与多集同时趋稳。

#### 复现核实与运行条件

复现需分三事。训练配方按附录采样比例抽样，Emilia 占 30%，国家语料占 15%，未标注电话占 12%，过小来源只跑一遍后按比例分摊，优化器与掩膜沿 Zipformer 配方，损失为剪枝 transducer 加权重 0.2 的 CTC。权重方面论文命名两仓库并给出集合，电话音频文本明确不公开，本次收到的第三方链接检查显示可访问，未确认归属，公开状态以原文为准。系统方面 sherpa-onnx 可直接运行 8 位文件，CTC 单文件为 43.9 MB，transducer 三文件共 48.7 MB，8 位相对 32 位仅升 0.2 与 0.1 个百分点。未提供试听页，无法以听感对照基线，只能以词错率复核。

权重平均贯穿后续版本。5 个试点平均比分块最优者基准低 0.7 个百分点，v4 与 v3 相距 60,000 小时则直线插值失效，中点达 90.3%。v4.1 为 v4 后 5 路各 3,000 小时延续之平均，基准为 10.1%，在整段与 320 ms 块各 11 集里 9 集优于 v4 且无一变差。v4.2 纳入含混说 3 路共 8 路平均，v5 再以 10 路平均兼顾 160、320 与 640 ms，160 ms 输出基准为 17.2%，优于单练分叉的 18.1%。

#### 选型权衡与数据补充路径

选型上单核优先看延迟与精度权衡。整段最高精度选 transducer，单核 49x，基准为 10.2%，当前发布 v6 整段基准相当，320 ms 块由 14.5% 降至 13.8%，自发马来语由 10.1% 降至 9.2%。极速转写选 CTC，单核 60x，基准为 14.2%，8 位代价小。电话部署须留编解码余量，最差编码约加 2 个百分点。方言与英语弱项需人工标注补数据，教师转写单独训练时方言由 20.2% 恶化至 51.7%，合成切换与支付名等新域须混入旧数据重训加平均，直接微调会遗忘，带重放插值比例为 0.3 时支付名写对率由 60.5% 升至 73.1% 且旧集平均几乎不升。

新数据须混入旧数据重训。支付合成 9.1 小时含 372 个支付名，普通话视频由 287.8 小时筛出 178.2 小时，马来语视频筛出 182 小时，另加新加坡会话 1,741 小时与 3 套 Common Voice 共约 2,120 小时。单用新数据微调会遗忘，视频单练使泰米尔语升 88.5 个百分点，支付单练写对率达 87.9% 但旧集平均升 11.6 个百分点。带重放并以 0.2 回插得到 v6，240 对比无一变差且 76 处改善，320 ms 基准由 14.5% 降至 13.8%。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz 波形，经 80 维对数梅尔特征每秒 100 帧，卷积降至每秒 50 帧，编码器输出每秒 25 帧，流式分块含 160 ms、320 ms 与 640 ms，320 ms 块在单核上计算用时 13 ms，中位词延迟 425 ms
- **训练与评测数据**：训练表共 4,071 小时 1,877,943 段，含教师转写 3,247 小时、人工标注 502 小时与朗读脚本 322 小时，按主导语言约 50% 马来语、32% 英语、6% 普通话与 12% 泰米尔语，评测用 Revolab 基准 820 段及 FLEURS 与 Common Voice 等
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，仅说明电话线模拟在 GPU 上整批执行，速度与延迟在单核 CPU 上测得，量化与解码在 sherpa-onnx 中运行
- **核心超参数与配置**：每轮 1,000 小时按固定比例抽样，批按时长分组至 800 秒，损失为剪枝 transducer 损失加 0.2 权重 CTC，ScaledAdam 基础学习率 0.045，累计 90,000 小时音频，发布权重平均训练尾段
- **推理速度与部署开销**：CTC 模型 8 位文件 43.9 MB 单核 60x，transducer 三文件共 48.7 MB 单核 49x，8 位相对 32 位浮点在基准上分别增加 0.2 与 0.1 个百分点，电话最差编解码增加至多 2.0 个百分点
- **开源产物与协议状态**：论文给出 Hugging Face 集合并命名两个发布模型，电话音频与文本明确不公开，采样配方与附录细节已公开，本次收到的第三方链接检查显示可访问，未确认归属，是否可直接运行以原文为准
- **附录与补充材料要点**：附录给出每轮采样比例、基准按类别细分、教师采样覆盖率、归一化改动统计、FLEURS 括号处理及合并方法对比，许可限制未披露，失效案例为方言置信失效与合成切换难迁移

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.02114v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：换能器以10.2%大幅低于同尺寸Malaysian Whisper tiny的27.0%且与1.54B教师10.7%基本持平并附95%区间。

- 核心优势：单CPU实测CTC达每秒处理60秒音频、换能器49x，320ms分块中位词延迟425ms且8位模型均小于50MB。

- 核心优势：同配方同20000小时可见量数据子集消融与量化编解码压力测试及多分块流式对照齐备可组内比较。

- 主要短板：训练表3890429条转写与表1总片段1877943存在字面数量出入且原文未解释，影响数据口径可信度。

- 主要短板：基准播客议会与训练Emilia同类型却未核查录音重叠，且电话集与部分新集私有或教师标签外部无法核验。

- 主要短板：正文称换能器8位代价为+0.1个百分点，但按表7的10.0%至10.2%应为+0.2个百分点存在字面算术出入。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
