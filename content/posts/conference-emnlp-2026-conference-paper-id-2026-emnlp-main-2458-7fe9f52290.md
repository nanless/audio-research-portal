---
title: "ParsVoice: A Large-Scale Multi-Speaker Persian Speech Corpus for Text-to-Speech Synthesis"
date: 2026-12-08
draft: false
description: "针对波斯语多说话人合成数据稀缺，作者从有声书自动构建 2,200 小时语料并微调零样本模型取得自然度 3.60 与相似度 4.03 ，代价是朗读风格单一与转写残留误差及单架构验证局限。"
tags: ["数据集", "数据集构建", "低资源", "语音", "文本到语音"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "ParsVoice 大规模多说话人波斯语合成语料与自动构建流程"
paper_digest_original_title: "ParsVoice: A Large-Scale Multi-Speaker Persian Speech Corpus for Text-to-Speech Synthesis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2458"
paper_digest_workbench_source_sha256: "2f97acb663703a26c3c39c2c88e6789a75b3a8f5c7d59fb2b2965e23d7c035f1"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2458/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2458.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "文本到语音"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对波斯语多说话人合成数据稀缺，作者从有声书自动构建 2,200 小时语料并微调零样本模型取得自然度 3.60 与相似度 4.03 ，代价是朗读风格单一与转写残留误差及单架构验证局限。"
paper_digest_reader_sections: [{"heading":"波斯语合成资源稀缺与长时有声书建库难点","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"九阶段自动流程从有声书到可训练语料","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"边界精修与多维质量过滤及说话人归并","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"微调零样本模型的主观与客观可懂度验证","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据规模与切分转写选择的消融对照","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界与复现使用前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Electrical and Computer Engineering, University of Tehran, Iran"],"name":"Mohammad Javad Ranjbar Kalahroodi"},{"affiliations":["School of Electrical and Computer Engineering, University of Tehran, Iran","Institute for Research in Fundamental Sciences (IPM), Tehran, Iran"],"name":"Azadeh Shakery"},{"affiliations":["School of Electrical and Computer Engineering, University of Tehran, Iran"],"name":"Heshaam Faili"}]
paper_digest_abstract_sha256: "6a64809137c010dac532076f563cbf669a1d113db51af3a154520c306a319be2"
paper_digest_sidecars: {"citation.bib":{"sha256":"1bad7e95dc352680e45698684462d75bf35b632d7d3247fb9cc3507e482b3aa8","url":"/audio-research-portal/client/papers/2026-12-08/conference-7fe9f52290bd647d4d3e3c9a/citation.bib"},"citation.json":{"sha256":"073a3f5465da7690cbf640a6f042eb81b1a72fd9cc37d425eff4ac9bf050cbec","url":"/audio-research-portal/client/papers/2026-12-08/conference-7fe9f52290bd647d4d3e3c9a/citation.json"},"citation.ris":{"sha256":"4cb4ecd0d902dc39b235d6949170556b01bdafa9cb30e6b4660431380b162b08","url":"/audio-research-portal/client/papers/2026-12-08/conference-7fe9f52290bd647d4d3e3c9a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fa995effd9dad745aedc7cc3c04e2552ac2ca8e3afbdb2fde36726f2f099b10b","url":"/audio-research-portal/client/papers/2026-12-08/conference-7fe9f52290bd647d4d3e3c9a/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2458"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2458"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2458"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2458/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2458.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "dd27c90a77cb974873668164dc1e28314e21e25b5950250cdc8a42b855510a86"
paper_digest_api_reader_plan_sha256: "eb95e7aa566318e8b95c4e3572ced79c08744c42634bcc496769cf634de9f0f5"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "67e2f9a3be9be36508006be83bde4331f4d0f37be7554313f2404689c908a1c4"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d02f0ec5409e1e6569dd7a51012d99aafd85800281a71257c9232b3ab49b62d7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4c5c8b76c3fec38b6bd12b14ee78923b46305eba7cdb18e601ffe302795125ab"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "aa111290e98dffd9716bd7b4b8c693be94d3a3ab12cbfe1fc03cd4a8a4fedc6d"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.tts","label":"文本到语音"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "b64f1b0e4993d76c350780495df84d59485b9efe45bd135ba0e6711f2b6cbf18"
paper_digest_publication_view_derivation_sha256: "d83d43eb8e484ead2a0627353721969405d05eb517188ca62205f6212b8ca1d4"
paper_digest_publication_view_article_sha256: "4fb098cbe0f538d9c5bb8878edc9a1e9a1faa77be2c257167e1b2295438f5bf6"
---

# 📄 ParsVoice 大规模多说话人波斯语合成语料与自动构建流程

> 英文题目：*ParsVoice: A Large-Scale Multi-Speaker Persian Speech Corpus for Text-to-Speech Synthesis*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2458`
> DOI：`10.18653/v1/2026.emnlp-main.2458`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2458/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2458.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 6.7/10 | 技术严谨 6.2/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Mohammad Javad Ranjbar Kalahroodi：School of Electrical and Computer Engineering, University of Tehran, Iran
- Azadeh Shakery：School of Electrical and Computer Engineering, University of Tehran, Iran；Institute for Research in Fundamental Sciences (IPM), Tehran, Iran
- Heshaam Faili：School of Electrical and Computer Engineering, University of Tehran, Iran

## 📌 核心摘要

**问题与瓶颈：** 波斯语在开放语音文本资源中长期缺位，制约多说话人文本到语音合成（text-to-speech synthesis, TTS）、语音语言建模与低资源语音处理。输入为原始波斯语文本，输出为对应自然语音波形，TTS 训练同时要求录音干净无音乐噪声、转写为完整带标点句子、音文在句子边界精确对齐并覆盖多说话人与多领域。现有波斯语 TTS 数据多为单说话人小规模或商业受限，英语式大规模有声书资源与成熟对齐工具难以直接迁移。波斯语自身书写省略短元音，连接元音埃扎菲只发音不书写，一字多音依赖上下文，使直接基于原始文本建模更易出现韵律与发音错误。

**核心思路与方法架构：** 与依赖现成书籍文本或人工校对的最接近基线不同，本文保留有声书长音频来源，新增与版本无关的自动转写加句子完整性循环和边界精修。管线以 44.1 kHz 采样的 IranSeda 有声书长录音为输入，先经 WebRTC 语音活动检测（voice activity detection, VAD）切出候选片段，再由谷歌语音识别后端转写为无时间戳文本。转写文本送入微调 ParsBERT 句子完整性分类器判定是否成句，不完整则以 0.1 秒步长迭代外扩至多 5 秒并重新转写，直至判完整或保留缺句标记。成句片段再经二分加线性精搜的边界优化，以转写逐字不变为约束切除首尾静音与伪影，初始修剪上限为 3 秒。随后多维质量评估过滤低分片段，说话人表征 ECAPA-TDNN 聚类先书内再跨书合并为全局说话人编号，ParsBERT 标点恢复模型补回标点。适配验证仅更新 XTTSv2 的 GPT 组件并扩展 2500 个波斯语词表单元，其余模块冻结，整体为离线构建语料加微调验证。该链路直击版本错配、VAD 切分与句子边界错位以及首尾噪声三类根因。

**关键实验与核心代价：** 在 90 条合成样本加 42 位未见参考说话人的零样本评测中，22 位母语听众每条中位 7 人打分，微调模型自然度平均意见分（mean opinion score, MOS）为 3.60，说话人相似度 MOS 为 4.03，可懂度 MOS 为 4.03，客观说话人余弦相似度为 80.0%。论文同时引用不同听众与条件下 DeepMine Tacotron2 未见说话人 MOS 3.80 与 FastSpeech2 已见说话人 MOS 4.12 仅作背景对照，未做同条件直接比较。客观可懂度以词错率（word error rate, WER）与字错率（character error rate, CER）衡量，谷歌语音识别在合成语音上 WER 为 10.40% 与 CER 为 5.92%，在 FLEURS 真实语音上 WER 为 6.53% 与 CER 为 2.55%，独立的波斯语微调 Whisper 在合成与真实语音上 WER 分别为 17.20% 与 13.07%，人工听写 90 句的 WER 为 4.78%。数据量消融在相同轮数下谷歌 WER 从 120 小时的 42.89% 变为 530 小时的 20.06% 再变为全量 2200 小时的 17.83%，但同期 Whisper WER 为 48.51%、27.81%、30.36%，全量反高于 530 小时，NISQA-TTS 从 2.968 升至 3.081 再升至 3.165。匹配优化步数时差异缩小且无一致最优，全量仅在 Whisper 上最低而 NISQA 非最高，小数据出现过拟合而全量仍欠收敛。代价方面边界优化共切除 507.0 小时音频，音文质量过滤剔除 30.3% 的边界优化片段，最终 TTS 子集保留 1364671 个片段共 2199.7 小时。

**适用边界与深读导览：** 结论成立依赖朗读式有声书域、受控录音环境与自动推断说话人编号可接受小错的前提，不覆盖自发对话韵律、强噪声远场与需经核验说话人标签的场景，约 40% 有声书缺叙述者元数据且元数据关联部分呈性别不均衡。管线依赖专有谷歌语音识别且保留片段残留约 4.90% WER，验证仅覆盖单一 XTTSv2 架构与有限算力下的超参数。欲深究二分加线性边界搜索细节可查第 3.3 节与图 3，质量打分权重与分布见附录 D 与附录 E，说话人合并阈值敏感性与数据量消融曲线见附录 F.1 与附录 H，主观评测流程与听众一致性见附录 G。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/MohammadJRanjbar/ParsVoice> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 波斯语合成资源稀缺与长时有声书建库难点

波斯语在公开语音文本资源中长期处于欠缺状态，制约了多说话人语音合成与低资源语音语言研究。英语已拥有数百小时乃至上千小时的有声书朗读数据与成熟的对齐工具，而波斯语书写省略短元音，从不书写的连接元音需要在发音中补出，同一字母在不同语境可对应多个音素。这些特性使直接从原始文本合成更为困难，以往系统多依赖音素序列与发音词典，增加了流程复杂度。

为理解规模差距，可先看按时长对数刻度排列的波斯语数据集对比。横轴为小时数并以对数显示，刻度包含 50 、 100 、 500 、 1k 与 2k ，条形长度表示时长，右侧一列为说话人数，未报告记为 n/r 。阅读时先比较顶部 ParsVoice 条带与其他条带的长度差异，再对照右侧人数，留意对数轴会压缩大数值之间的视觉差距。

[![原论文 Figure 1：Comparison of Persian speech datasets by duration, in hours of audio on a logarithmic scale.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d178ac99a8e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7d178ac99a8e/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：波斯语数据集时长对数对比与右侧说话人数分布（原论文 Figure 1）。*

像素显示顶部 ParsVoice 条带标注为 2,200 小时，对应 1,815 个说话人，明显长于下方所有条带。其后依次为 FarsSpon 标注 +530 小时对应 +5,300 人， DeepMine+ 标注 +480 小时对应 +1,850 人， CommonVoice+ 为 416 小时， MLCommons+ 为 327 小时， Shenasa 约 300 小时， ASR Farsi 标注 +300 小时，以上四者说话人数均记为 n/r 。下方 Arman AV 为 220 小时对应 1,760 人， DeepMine TTS 为 120 小时对应 67 人，底部 Mana TTS 仅 86 小时对应 1 人。原文以 25 倍以上描述与最大开放波斯语语音合成数据的差距，阅读时应注意横轴为对数刻度。

语音合成对数据提出比语音识别更严格的同时性要求。音频须干净且无背景噪声与音乐，文本须为完整且标点规范的句子以支撑韵律建模，语音与文本须在句子边界精确对应而非任意静音处切分，同时需要覆盖多说话人与多领域以支持泛化。此前波斯语资源多为单说话人或受限许可，最大开放语音合成集仅数十小时规模，且部分众包数据不满足合成所需的录音质量，因此需要从长时有声书自动构建大规模多说话人语料。

### 九阶段自动流程从有声书到可训练语料

语料源头选自 IranSeda 平台的 3,800 余部有声书，覆盖多品类以保证词汇与风格广度。录制由专业播讲人在受控环境完成，源采样率为 44.1 kHz ，质量稳定适合神经语音合成训练。平台提供音频与元数据但不公开对应文本，作者曾考虑用扫描版图书做光学字符识别获取文本，但旁白常有删减改写与版本差异，微小错位会引入系统性对齐噪声，因此采用与版本无关的自动语音识别转写路线，可在无源文本条件下规模化运行。

下图概括 9 阶段构建流程，阅读时沿箭头追踪主路径。上排第一至第五阶段完成切分与转写，第三至第四阶段之间有一条虚线回路表示不完整句的扩展重转写。下排第六至第九阶段完成过滤、说话人标识、标点恢复与最终输出，第五至第六阶段之间以灰色虚线衔接。先看清切分与转写的循环位置，再看过滤与聚类汇合点，有助于理解后文数据流向。

[![原论文 Figure 2：Overview of the ParsVoice corpus construction pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6249e278af9d/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6249e278af9d/figure-2.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 2（出版显示裁切）。

*论文图 2：九阶段语料构建流程与不完整句扩展回路（原论文 Figure 2）。*

流程按序推进为有声书输入、基于静音的边界检测、语音转文本、句子完整性检查、边界精修、音频文本质量过滤、说话人聚类、标点恢复与语料输出。若完整性检查判定不完整，则每次向外扩展 0.1 s 并重新转写，最多扩展 5 s ，仍不完整则保留并标记不完整标签供用户自行过滤。最终发布包含 2,199.7 小时语音、 1,364,671 个片段与 1,815 个自动推断说话人标识，下表对比加工前后两个子集的规模差异。

| Metric | ASR Subset | Final TTS Subset |
| --- | --- | --- |
| Total Hours | 4,096.2 | 2,199.7 |
| Segments | 2,999,296 | 1,364,671 |
| Total Tokens | 29,566,314 | 17,347,614 |
| Unique Word Forms | 309,406 | 229,860 |

表中面向识别的子集为 4,096.2 小时与 2,999,296 个片段，最终面向合成子集为 2,199.7 小时与 1,364,671 个片段，词例总数从 29,566,314 降至 17,347,614 ，不同词形从 309,406 降至 229,860 。最终子集平均每段 12.71 个词与 60.7 个字符，长度集中于适合合成的区间。两列对比显示质量与完整性过滤去除了约 40% 以上时长，保留部分更干净且语言规范，代价是数据总量明显收缩。

### 边界精修与多维质量过滤及说话人归并

#### 切分与完整性判断

长时音频先以 WebRTC 静音检测切分为候选片段，激进程度取 0 级以保留更多完整句。候选片段经 Google 网络语音后端转写，该后端在 1,000 条波斯语众包样本上取得最低错误率且免费快速，任何识别器均可替换，但其仅返回文本串而无词级时间戳，因此无法直接做时间戳对齐。转写文本送入基于 ParsBERT 微调的完整性分类器，训练用完整句与截断句构造，截断模拟尾部缺词或缺字符并以 3 比 2 过采样， 10,000 条保留集上两类平均 F1 达到 97.4% 。

下图为边界精修的判定流程，阅读时注意该流程对起始与结束边界分别独立执行。顶部先从边界去除 3 s 并重新转写，中间菱形判断转写是否逐字变化，若变化则减半去除量继续二分搜索，若无变化则进入下方每次 0.1 s 的线性精修。下方第二个菱形同样依据转写是否变化决定继续去除或回退上一步并接受边界。沿是与否分支追踪循环出口即可看清粗调与细调的分工。

[![原论文 Figure 3：Boundary optimization algorithm, applied independently to the start and end boundaries of each…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e3bff7698efe/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/e3bff7698efe/figure-3.png)

> **图片来源：** 原论文 PDF 第 4 页 Figure 3（出版显示裁切）。

*论文图 3：起止边界独立执行的二分搜索加线性精修流程（原论文 Figure 3）。*

具体执行时先去除 3 s 作为硬上限以防过度裁剪，若重转写后即使一个字符不同即视为过度，需要减半区间并迭代至逐字一致。二分收敛后再以 0.1 s 步进继续去除，直至转写变化则撤销最后一步并接受边界。统计显示起始端 81.2% 的片段被修剪，结束端为 50.4% ，全部保留段平均修剪 426.9 ms 与 181.6 ms ，已修剪段平均 526.0 ms 与 360.5 ms ，合计去除 507.0 小时，占修剪前 4,603.2 小时的 11.0% 。另有 324,383 段因转写不稳定被丢弃，约 524 小时。

#### 质量过滤与说话人归并

质量评估分两路并行。音频侧按信噪比、动态范围、时长、背景音乐、削波与静音占比加权求和并钳位于 0 至 100 分， 75 分以下剔除，文本侧按字符质量、长度、重复度、语言复杂度与音素覆盖 5 维加权至 0 至 1 分， 0.5 以下剔除。说话人标识分两阶段，先在每部书内用 ECAPA-TDNN 向量做集成聚类并剔除低置信度与过小簇，再跨书以余弦相似度 0.90 合并全局标识，要求跨书合并至少共享 100 个片段。下表展示各加工阶段的数量与时长衰减，可对照过滤强度理解。

| Stage | Segments | Hours |
| --- | --- | --- |
| VAD output | 5,161,459 | 5,824.7 |
| After removing empty transcripts | 3,323,679 | 5,127.3 |
| After boundary optimization | 2,999,296 | 4,096.2 |
| After text-audio quality filtering | 2,089,749 | 3,007.8 |
| Final TTS subset | 1,364,671 | 2,199.7 |

从静音检测输出的 5,161,459 段 5,824.7 小时起，经去空转写保留 3,323,679 段 5,127.3 小时，边界优化后为 2,999,296 段 4,096.2 小时，音文本过滤后为 2,089,749 段 3,007.8 小时，最终面向合成子集为 1,364,671 段 2,199.7 小时。转写后平均段长 5.55 s ，中位 4.20 s ，仅 1.1% 短于 1 s 且 1.9% 长于 20 s 。音频质量均值 89.5 分，中位 92.0 分， 83.1% 达 90 分以上高质档， 13.4% 处于 75 分至 89 分可接受区间，文本均值 0.737 ，中位 0.748 ，合计过滤约 30.3% 的优化后片段。

### 微调零样本模型的主观与客观可懂度验证

#### 评测配置与主观相似度

为验证语料可用性，作者仅微调 XTTSv2 的 GPT 部件并冻结其余模块，另训练波斯语 BPE 并新增 2,500 个词元。训练在单张 NVIDIA A100 GPU 上以 AdamW 进行 340,000 步，学习率 5 × 10-6 ，权重衰减 10-2 ，单设备批大小 21 累积 8 步得有效批大小 168 。评测用 90 条合成样本对应 42 位未见参考说话人，取自波斯语众包数据并按性别年龄分层， 22 位保留评分者每条中位 7 人打分，另以 3 种识别器与真实语音参考做客观对照。

| System | MOS | SMOS | Intel. MOS | Spk.Sim. (%) |
| --- | --- | --- | --- | --- |
| Real Persian Speech† | 4.72 | 4.86 | — | — |
| XTTSv2 + ParsVoice | 3.60 ± 0.09 | 4.03 ± 0.08 | 4.03 ± 0.08 | 80.0 |
| DeepMine Tacotron2 (unseen spk.)† (Adibian et al., 2025) | 3.80 ± 0.04 | — | — | — |
| DeepMine FastSpeech2 (seen spk.)† (Adibian et al., 2025) | 4.12 ± 0.06 | 3.98 ± 0.11 | — | — |

主观结果显示自然度 MOS 为 3.60 ± 0.09 ，说话人相似度 SMOS 为 4.03 ± 0.08 ，可懂度 MOS 为 4.03 ± 0.08 ， ECAPA-TDNN 余弦相似度为 80.0% 水平。作为语境对照，原文引用 DeepMine 在不同评分者与材料下的 4.12 ± 0.06 可见说话人、 3.80 ± 0.04 未见说话人与真实语音 4.72 与 4.86 ，明确说明并非受控头对头比较。本模型自然度未胜出引用基线，但相似度与可懂度达到可用水平，评分者一致性 Krippendorff α 分别为 0.418 、 0.146 与 0.368 ，均值信度在 7 人条件下为 0.819 、 0.591 与 0.808 。下表进一步给出 3 种识别器在合成与真实集上的字错率对照。

| ASR System | TTS WER | TTS CER | Real WER | Real CER | Gap WER |
| --- | --- | --- | --- | --- | --- |
| Google ASR | 10.40 | 5.92 | 6.53 | 2.55 | +3.87 |
| Whisper fine- | 17.20 | 7.79 | 13.07 | 5.05 | +4.13 |
| Qwen ASR 1.7B | 34.08 | 15.32 | 22.92 | 8.56 | +11.16 |

客观侧 Google 识别器在合成集上 WER 为 10.40% 与 CER 为 5.92% ，在真实 FLEURS 集上为 6.53% 与 2.55% ，差距为 +3.87 个百分点。与流程无关的波斯语微调 Whisper 显示类似趋势，合成集 17.20% 与 7.79% ，真实集 13.07% 与 5.05% ，差距为 +4.13 个百分点， Qwen 识别器绝对值更高但保持同向，差距为 +11.16 个百分点。2 名母语者独立盲听转写 90 条合成样本得 WER 为 4.78% ，对应 942 词中 45 词错误， 52 条完全正确，词级一致率达 97.8% ，与机器识别形成互补。

#### 人工与模型评估的分工

需区分人工听测与神经代理的证据等级。 Google 识别器曾参与建库转写，仅作诊断性参考，波斯语微调 Whisper 作为独立评估更具说服力， ECAPA 余弦与 NISQA-TTS 属于模型预测而非人工感知。综合看合成语音可懂且能保持音色相似，但自然度与真实语音仍有距离，且引用对比受试者与材料不同，不能解读为同条件最优， 42 位参考中女性得分略高于男性也提示覆盖仍不均衡。

### 数据规模与切分转写选择的消融对照

#### 规模消融与损失趋势

为检验规模是否带来增益，作者从全量随机排序截取嵌套子集构成 120 小时含于 530 小时含于 2,200 小时，保持分词器与模型配置一致。比较分两种口径，同轮数比较反映数据量与更新量叠加效应，同更新量比较则对齐优化预算，另辅以切分器、识别器与合并阈值的选择依据。下图先看验证损失随轮数与步数的变化趋势，再看两张字错率对照表，注意小数据过拟合与大数据欠优化的非对称现象。

[![原论文 Figure 5：Validation loss.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5237e7e434db/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5237e7e434db/figure-5.png)

> **图片来源：** 原论文 PDF 第 16 页，本文讨论 Figure 5（完整原页）。

*论文图 5：同轮数与同更新量口径下的验证损失趋势（原论文 Figure 5）。*

像素左图横轴为轮数，纵轴为验证损失，3 条曲线均随轮数下降，蓝色最低，橙色居中，绿色最高。右图横轴为优化步数以千计，纵轴范围约 3.3 至 3.5 ，3 条曲线在 50 步以后逐渐收敛，绿色在末端出现轻微上扬。由于裁切像素未显示图例，颜色与数据规模的对应无法从像素直接确认，解读以原文文字为准，即全量仍处优化早期而 120 小时在高步数出现过拟合迹象。

| Training data | Google fa-IR WER (%) | Google fa-IR CER (%) | Whisper-fa WER (%) | Whisper-fa CER (%) | NISQA |
| --- | --- | --- | --- | --- | --- |
| 120 h | 42.89 | 33.68 | 48.51 | 27.53 | 2.968 |
| 530 h | 20.06 | 13.84 | 27.81 | 13.66 | 3.081 |
| Full | 17.83 | 12.14 | 30.36 | 14.58 | 3.165 |

同轮数下增大数据总体改善合成可懂度与神经代理自然度。 Google 口径字错率从 120 小时的 42.89% 降至 530 小时的 20.06% 再降至全量的 17.83% ，字符错率从 33.68% 降至 13.84% 再降至 12.14% ， NISQA-TTS 从 2.968 升至 3.081 再升至 3.165 。但独立 Whisper 口径出现例外，全量字错率 30.36% 高于 530 小时的 27.81% ，字符错率 14.58% 亦高于 13.66% ，因此不能说全量在每列均为最好，下表同更新量对照进一步剥离优化步数的影响。

| Training data | Google fa-IR WER (%) | Google fa-IR CER (%) | Whisper-fa WER (%) | Whisper-fa CER (%) | NISQA |
| --- | --- | --- | --- | --- | --- |
| 120 h | 15.18 | 10.34 | 26.01 | 12.30 | 3.035 |
| 530 h | 19.11 | 12.26 | 28.24 | 12.70 | 3.075 |
| Full | 17.62 | 11.96 | 25.58 | 10.90 | 3.015 |

同更新量下差异明显缩小且无一致最优。 120 小时在 Google 口径为 15.18% 与 10.34% ， 530 小时为 19.11% 与 12.26% ，全量为 17.62% 与 11.96% 。独立 Whisper 口径分别为 26.01% 与 12.30% 、 28.24% 与 12.70% 、 25.58% 与 10.90% ，全量最低但优势微弱， NISQA 分别为 3.035 、 3.075 与 3.015 ，以 530 小时略高。原文指出约 160,000 步对应 120 小时约 140 轮而全量仅约 8.9 轮，前者显露过拟合，后者仍欠优化。

#### 切分识别选型与阈值依据

切分与转写选型同样支撑流程合理性。十部有声书上 WebRTC 0 级完整率 75.31% 最高，其后 1 级 73.43% 、 2 级 59.62% 、 3 级 31.60% ， Silero 为 42.02% 且更重，基于 Whisper 的切分为 52.10% 。 1,000 条众包样本上 Google 识别字错率 20.10% 与字符错率 7.03% 最低，优于微调 Whisper 的 32.50% 与 11.14% 及原始 Whisper 的 43.77% 与 15.62% 。全局合并阈值 0.90 得 1,815 个标识与中位纯度 1.000 ， 0.95 虽增至 2,448 个但中位纯度跌至 0.832 ，故取 0.90 。

### 适用边界与复现使用前提

#### 有声书来源与文体边界

本库全部取自公开有声书平台 IranSeda，该平台收录 3,800 余部有声书，由职业播讲人在受控录音环境以 44.1 kHz 采样制作，词汇与题材覆盖较广。当前发布包含 2,231 部加工后有声书，其中 1,706 部保留在最终语音合成就绪子集中。朗读体正式叙述占主导，自发对话缺失，韵律停顿语速与词汇均与日常交谈差异明显，在朗读场景听感自然，在对话场景可能不够贴切，这是文体层面的固有边界。声学初筛得 5,161,459 段 5,824.7 小时，去空转写后余 3,323,679 段 5,127.3 小时，为后段精修提供起点。同一平台内题材多样有助于词汇风格覆盖，录音环境一致有助于模型学到稳定发音而非录制差异。

平台仅提供录音与元数据而不公开对应文本，扫描版图书的光学字符识别在大规模下并不可靠，有声书常有缩写改写译文差异与版本用词出入，细微图文错位会形成系统性对齐误差并向后传播。论文因此采用与版本无关的自动语音识别转写策略，不依赖源文本即可自动扩展，这一选择决定了后续必须以质量过滤消化残留误差。

#### 切分完整性与边界精修分工

切分采用声学检测转写与完整性判断三阶段衔接，静音检测选用 WebRTC 最宽松档，其完整句比例为 75.31%，在 6 种配置中最高且运行轻量。转写后端选用免费快速可靠的谷歌语音识别，在 1,000 条波斯语众包语音上字错率为 20.10%，字符错率为 7.03%，为三者最低，但接口仅返回文本串而不给词级时间戳。ParsBERT 句完整性分类器逐段判断，不完整段以 0.1 秒步长迭代外扩至多 5 秒，仍不完整则保留标记供下游自定阈值筛选。该外扩循环对应总览中第三至第四阶段之间的虚线回路，不完整即回退重转写直至达标或触及上限。该分类器以波斯语标点数据构造完整句与截断句，负例为去尾至多 5 词或末词截去至多 5 字符，不完整例以 3 比 2 过采样，训练 3 轮，在 10,000 条留出集上两类平均 F1 为 97.4%。

边界精修对起始与结束独立执行，先起始后结束，初始去除上限为 3 秒。若重转写出现任一字符变化即视为过度裁剪，随后以二分搜索收敛至转写逐字不变的最大裁剪量，再以 0.1 秒线性微调至变化前一步并回退确认。起始端 81.2% 被裁剪，结束端 50.4% 被裁剪，共去除 507.0 小时，占保留段裁剪前 4,603.2 小时的 11.0%，另有 324,383 段因转写不稳或重转写失败被舍弃。

#### 质量过滤与文本精度核验

音质与文本过滤分别以 75 分与 0.5 分为界，语料由边界优化后的 2,999,296 段 4,096.2 小时收敛至 2,089,749 段 3,007.8 小时，再剔除低置信度说话人聚类与不完整句后得到 1,364,671 段 2,199.7 小时。终集平均音质为 89.5 分，中位 92.0 分，83.1% 达 90 分以上高质层，13.4% 处 75 分至 89 分可接受区间，平均信噪比为 41.8 dB，96.5% 超过 20 dB，平均文本质量为 0.737，中位 0.748。文本侧 5 维权重为字符质量 0.25、长度质量 0.20、重复度 0.20、语言复杂度 0.175 与语音覆盖度 0.175，阈值经人工抽查接受与剔除样本后确定。报告用分层为 0.78 以上高质、0.62 至 0.78 中质与 0.62 以下低质，仅作分析之用，真正剔除线仍为 0.5，音频层 90 分以上高质与 75 分至 89 分可接受对应同一思路。

转写精度经独立人工核验，2 名波斯语母语者背对背听写 500 段共 7,013 词，逐词一致率达 100%。归一化去除标点变音符号并统一半空格阿拉伯字母变体数字与空白后，发布文本相对人工基准的字错率为 4.90%，字符错率为 1.81%，其中 345 段共 69.0% 完全正确。该核验仅反映保留段质量而不含已剔除段，波斯语短元音省略与连接元音不书写而须发音，同形字随语境变音，这些特性均会以发音偏差进入可懂度评价，发布同时给出每段音质与文本分数以便按阈值重筛。

#### 模型适配与主观比较条件

验证仅微调 XTTSv2 的生成部件而冻结其余模块，为波斯语训练字节对编码分词器并新增 2,500 个词元。训练在单块 A100 上以 AdamW 优化器学习率 5×10-6 与权重衰减 10-2 持续 340,000 步，单设备批量 21 经 8 步累积形成 168 的等效批量。评测以 90 条合成样本对应 42 位未见过的众包参考说话人，保留 22 名至少评 10 条的母语评分者共 1,812 条评分，每条中位 7 人评分，自然度为 3.60 ± 0.09，相似度为 4.03 ± 0.08，可懂度为 4.03 ± 0.08，说话人嵌入余弦相似度为 80.0%。评分者男女各 11 人，均龄 28.6 岁，年龄跨 19 岁至 60 岁，参考说话人中女性 17 位，男性 20 位，5 位未报告性别。评分时要求先听参考再听合成，可懂度以 0.5 分步长记录缺字增字与误读，短元音与连接元音的发音偏差亦计入其中。

受计算所限未能尝试多架构与超参数搜索，结论外推需谨慎。也未能与受限的 DeepMine 多说话人模型做同条件头对头比较，主观分引用不同评分者与材料，仅作语境参考而非优劣裁决。其中未见说话人条件下 Tacotron2 为 3.80 ± 0.04，可见说话人条件下 FastSpeech2 自然度为 4.12 ± 0.06、相似度为 3.98 ± 0.11，真实语音上限约为 4.72 与 4.86。在谷歌语音识别与独立波斯语微调模型上合成相对真实分别退化 3.87 个百分点与 4.13 个百分点，人工听写字错率为 4.78%，同轮数据规模对比在等轮次下随数据量提升而改善，在等更新量下差异收窄且无一致最优。

#### 说话人标识与使用约束

约 40% 有声书缺播讲人元数据且部分书籍含多名播讲人，标识分两步先在书内聚类再跨书合并，所用嵌入来自 ECAPA-TDNN。书内以轮廓系数、间隙统计与密度聚类估计共识定簇数，以集成聚类择优，置信度以 0.6 与 0.4 加权融合轮廓与距离，不足 0.4 者与过小簇舍去，不足书内高置信段 10% 的组整体丢弃。

跨书合并阈值为 0.90 且需合计至少 100 段，否则保留为单书身份。叙述人元数据覆盖 83.2% 片段，阈值敏感性显示 0.90 之前纯度稳定而 0.95 反而下降，故取 0.90。全局 1,815 个标识中位纯度为 1.00，均值为 0.871，65.8% 达 0.90 以上，10.8% 关联多名播讲人且含多播讲书籍的混杂上界，标识应理解为自动推断而非人工核验，发布中已标记元数据确认段供需验证标签的用户筛选。

已关联部分中约 33% 为女性与 67% 为男性，全库性别分布仅部分可观测，女性音色合成质量可能相对受限。版权仍归 IranSeda 与播讲人，短片段按伊朗著作权法第 7 条引用条款用于科研教学，代码为 Apache 2.0，标注为 CC BY-NC 4.0，音频门控非商业获取并支持权利人要求下架。因可支撑音色克隆，下游应获说话人同意并对公开合成加水印与来源标识，以防冒充欺诈与虚假合成传播。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：源录音采样率为 44.1 kHz ，片段平均时长 5.55 s ，中位 4.20 s ，多数集中于 3 s 至 15 s ，帧率步长码率与时延吞吐原文未披露
- **训练与评测数据**：训练用 ParsVoice 全量约 2,200 小时与 1,364,671 片段，源自 IranSeda 约 3,800 部有声书，另有 4,096.2 小时识别子集；评测用 90 条合成样本对应 42 位未见说话人，真实参考为 FLEURS 波斯语测试集，另用 1,000 条众包样本与 500 段人工核验
- **算力与训练耗时**：单张 NVIDIA A100 GPU 微调 340,000 步，有效批大小 168 ，其余训练耗时与显存占用原文未披露
- **核心超参数与配置**：仅更新 XTTSv2 的 GPT 模块并冻结其余部分，新增 2,500 个波斯语 BPE 词元，使用 AdamW ，学习率 5 × 10-6 ，权重衰减 10-2 ，每设备批大小 21 累积 8 步；完整性分类器微调 3 轮，学习率 2 × 10-5 ，批大小 128
- **推理速度与部署开销**：零样本推理仅需一段参考音频克隆音色，无需针对说话人微调，延迟吞吐与实时率等原文未披露
- **开源产物与协议状态**：论文给出 Hugging Face 语料链接与 GitHub 流程链接，所给 GitHub 链接本次检查暂时无法访问，许可表述为代码 Apache 2.0 ，标注 CC BY-NC 4.0 ，音频仅限非商业门控获取，权利人可要求下架
- **附录与补充材料要点**：附录给出六种切分与三种识别器对比，音频文本打分规则与分布，边界修剪统计，说话人合并阈值敏感性，听测界面与评分者一致性，人工转写协议与数据规模消融曲线，并说明引用复制的版权依据与门控限制

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 6.7/10 | 技术严谨 6.2/10 | 实验充分 7.3/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.3/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2458`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2458/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2458.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2458`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以44.1kHz有声书构建2200小时136万片段1815说话人语料，较既有开放波斯语TTS数据扩大25倍以上。

- 核心优势：提出ParsBERT完整性循环加二分加线性转写不变边界精修，分类器留出集平均F1达97.4%并切除507小时伪影。

- 核心优势：在42位未见说话人上完成22人中位7人MOS与多ASR加人工听写交叉验证，转写核验500条WER仅4.90%。

- 主要短板：Whisper下全量WER30.36%反高于530小时27.81%，等步数下无一致最优，规模增益依赖评估器而非单调。

- 主要短板：名义1815个说话人编号有效数N2仅142.1且约40%缺元数据，自动聚类未经人工核验存在碎片化风险。

- 主要短板：DeepMine对照取自不同听众与条件未同条件重测，且SMOS一致性α仅0.146使相似度结论依赖平均。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
