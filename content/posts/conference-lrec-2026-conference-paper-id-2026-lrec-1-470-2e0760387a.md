---
title: "How Much Data for Stable Formant Values? Pipeline for Convergence Detection Based on Read Speech"
date: 2026-11-28
draft: false
description: "本研究以 3,384 个章节约 942 小时有声书追踪元音共振峰累积均值并比较 6 种稳定判定方法，发现每音素 60 至 230 个样例约 1,050 词或 7 分钟语音可使稳定点均值与终值平均差异仅 0.53%，其中阈值 0.001 加窗口比 0.05 的累积和最稳健，代价是结论限于英语单人朗读章节内稳定且男性平均多需 16.2% 样例。"
tags: ["统计分析", "语音", "强制对齐", "语音属性识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "朗读语音中稳定共振峰均值需要多少数据"
paper_digest_original_title: "How Much Data for Stable Formant Values? Pipeline for Convergence Detection Based on Read Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.470"
paper_digest_workbench_source_sha256: "0ac520271d84584c4cde28abb58ab71e2d7916ad6859bdb53f3c91777372f714"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.470/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.470.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音属性识别"
paper_digest_score: 5.9
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "本研究以 3,384 个章节约 942 小时有声书追踪元音共振峰累积均值并比较 6 种稳定判定方法，发现每音素 60 至 230 个样例约 1,050 词或 7 分钟语音可使稳定点均值与终值平均差异仅 0.53%，其中阈值 0.001 加窗口比 0.05 的累积和最稳健，代价是结论限于英语单人朗读章节内稳定且男性平均多需 16.2% 样例。"
paper_digest_reader_sections: [{"heading":"实验室短句之外为何需要回答稳定样例数","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从章节音频到累积均值曲线的处理链条","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"转写对齐与共振峰提取如何保证大规模一致性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"六种统计方法如何定义稳定点","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"稳定需要多少样例与哪种判定更可信","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"结论成立的前提边界与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University"],"name":"Kayla Sward"},{"affiliations":["Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University"],"name":"Johan Sjons"},{"affiliations":["Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University"],"name":"Axel G. Ekstrom"}]
paper_digest_abstract_sha256: "13ca4263d0aa80714cd0f43b2cec9122bfdf2c3001cb0962b1d35cf2bb936165"
paper_digest_sidecars: {"citation.bib":{"sha256":"d30b2bf7bd47a94d13efaf585d75d4669348d360d0e69c1e5480cb1a6cccd5a8","url":"/audio-research-portal/client/papers/2026-11-28/conference-2e0760387a7acac8bc95311f/citation.bib"},"citation.json":{"sha256":"4b6dc888e9999b5e4476c1a481a22ee4af66d60fb91a136e8d86be3322cda6a0","url":"/audio-research-portal/client/papers/2026-11-28/conference-2e0760387a7acac8bc95311f/citation.json"},"citation.ris":{"sha256":"76f0de36b41a31c84afa9b1de522ba4123978e7365aec183d60f1f79bebf9c21","url":"/audio-research-portal/client/papers/2026-11-28/conference-2e0760387a7acac8bc95311f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3f21d0134354b57d8941bb6a3af8a113667bcd771e7b949eb5e633b32fc4d266","url":"/audio-research-portal/client/papers/2026-11-28/conference-2e0760387a7acac8bc95311f/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.470"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.470"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.470"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.470/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.470.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "899257dc6f9c3253574518d56b887a90c3d0336854281ae56dbc0f34a456e660"
paper_digest_api_reader_plan_sha256: "e6f21a835b2ed628ba87b5e9dbd96a04027c8dd3323410449877ce74b5898760"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2d7f82939a57ef190b5921489e266b465ac1ce6029e1fe096d5008f07d979870"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ccf02d93c35fa7fa2b3e0e9817a81671f30e2c16af292bb63ad6f66c65069e25"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c24f30f6e03ef74ee0af41b8d093d2039903445626199dc35c0a6c90f548c0d4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.forced-alignment","label":"强制对齐"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"}]
paper_digest_primary_method: "统计分析"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 朗读语音中稳定共振峰均值需要多少数据

> 英文题目：*How Much Data for Stable Formant Values? Pipeline for Convergence Detection Based on Read Speech*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.470`
> DOI：`10.18653/v1/2026.lrec-1.470`
> Track：LREC 2026 Main



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.470/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.470.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[强制对齐](/audio-research-portal/papers/?concept=task.forced-alignment)；[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.9/10** | 创新 5.2/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.5/10

排名：后50% | 文档类型：应用研究

## 👥 作者与机构

- Kayla Sward：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University
- Johan Sjons：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University
- Axel G. Ekstrom：Department of Linguistics and Philology, Uppsala University, Centre for Cultural Evolution, Department of Psychology, Stockholm University

## 📌 核心摘要

**问题与瓶颈：** 待分析对象为连续朗读语音中六个英语元音 /i I E a @ 6/ 的第一至第三共振峰 (F1, F2, F3) 均值，目标是回答每个音素需要多少个 token 才能使累积均值不再实质变化。现有多数共振峰研究依赖实验室录制的短促孤立 utterance，数据量小且风格单一，无法刻画有声书这类风格多变连续语音中的波动与收敛过程。若沿用固定阈值判定稳定，会因元音内在离散度与说话人差异而失效，低变异元音会被高估需求，高变异元音则过早停止。人工处理长时音频在规模与一致性上也难以为继，亟需可扩展的自动流水线与数据驱动的收敛判据。

**核心思路与方法架构：** 与最接近的常规做法相比，本文保留成熟的转写与对齐工具不变，将增量集中于大规模累积均值轨迹上的多方法收敛定位与参数优选。单条章节 MP3 先转为 16 kHz 单声道 16 位 PCM 波形，再经冻结的 faster-whisper small 模型生成词级转写，继而经冻结的 Montreal Forced Aligner (MFA, 3.2.1) 英语声学模型切分音素边界，最后经 Praat Burg 算法经 Parselmouth 接口提取每段元音中点处 F1, F2, F3 取值，男性上限 5000 Hz，女性上限 5500 Hz，时间步长 0.0025，按章节批量离线处理。章节内按出现顺序计算累积均值并以四分位距按章剔除极值，再并行施加六种判定器比较稳定点，从而绕开固定阈值对不同元音与性别的一刀切假设。

**关键实验与核心代价：** 在包含 3384 个章节约 942 小时约 8.85 百万词的 47 部有声书集合上，累积和 (Cumulative Sum, CUSUM, t = 0.001, w = 0.05) 给出既不过早也不过晚的稳定点，摘要报告总体需 60 个至 230 个 token，对应约 1050 个词或约 7 分钟语音。同表可比的 /a/ F1 女性条件中置信区间收缩法为 55.0 个 token，首个进入法为 57.9 个 token，均早于 CUSUM 的 194.3 个 token，而二元分割法高达 476.1 个 token，男性 /a/ F1 的 CUSUM 为 225.7 个 token，高于女性的 194.3 个 token。本文无人工主观听测与 UTMOS, DNSMOS, NISQA 等神经代理指标，验证依靠声学数值本身，CUSUM 稳定点取值与章终均值的平均绝对差异为 0.53%，85.8% 的 43417 次比较差异小于 1%，67.3% 在 0.5% 以内，21.3% 在 0.1% 以内。关键对照显示四次随机重排 token 顺序后收敛曲线视觉无差异，t 检验窗口需随章节长度动态调整，男性平均多需 16.2% 的 token，平均绝对差 16.06 个 token，配对 t 检验 t(17) = 7.36, p < 0.001，代价是低频元音与高变异 /a/ 需采集更多词数，且原文未提供运行时间、显存或 RTF 实测。

**适用边界与深读导览：** 结论成立于英语单人朗读、独立章节内录制条件近似稳定、仅考察六个高频元音中点均值，未覆盖自发对话、跨语言、儿童或病理语音与整轨迹建模，且跨章节风格与录制条件变异大故无法给出通用章节数。本文未提供可试听 Demo 页，深究 Burg 参数、四分位距按章过滤与六种判定器调参细节可查阅下方方法概述和架构与细节详述，数值对比、分性别细分与 t 检验性别反转等负结果可查阅实验结果表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 实验室短句之外为何需要回答稳定样例数

元音共振峰 F1、F2、F3 是刻画元音音质的核心声学量，与开口度、前后位置及唇形等发音动作相关。研究常以同一说话人同一元音多次发音的平均值代表其发音目标，用于比较性别、方言或录制条件差异。若平均值仍随样例增加而明显漂移，后续比较便缺少稳定参照，因此需要明确收集多少个样例后平均值不再发生有意义的变化。

本文把输入定义为章节内按出现顺序排列的同一元音同一共振峰的中点值序列，每新增一个样例便更新一次前 n 个样例的累积均值。输出是累积均值由波动转入平坦所需的样例数，常以每个音素多少个样例表述，并可换算为达到该样例数所需的词数与语音时长。F1、F2、F3 分别独立追踪，这一定义把稳定从主观观感转化为可用统计准则自动判定的转折位置。

已有多数共振峰研究依赖实验室录制的简短孤立语句，录制条件可控但数据量小、风格单一，难以观察均值随大量连续语音的变化。固定样例数阈值也不适用，因为不同元音离散程度不同，低元音 /a/ 分布较宽、高前元音 /i/ 与 /I/ 聚类较窄，所需样例自然不同。若不区分元音类型与说话人性别，统一阈值要么浪费数据，要么在变异大的类别上过早停止。

本研究改用公开有声书的连续朗读语音，共 3,384 个章节约 942 小时，通过全自动转写、对齐与提取获得大规模元音中点序列，再以 6 种统计方法比较何者能给出既不过早也不过晚的稳定点。目标不是提出新的声学特征，而是给出在非实验室语音中获得可靠元音平均值所需数据量的实用指南，并说明结论依赖的录制与处理前提。

### 从章节音频到累积均值曲线的处理链条

与依赖短句的既有做法相比，本研究保留的声学目标仍是元音时段中点的 F1、F2、F3 均值，改动的是数据来源与稳定判断方式。数据源换成单人朗读的长篇连续有声书，以章节为分析单元累积大量同人样例。判断方式不再预设统一数量，而是计算累积均值随样例增加的轨迹，再用多种统计准则自动定位由波动转入平坦的位置，兼顾可重复性与音素差异。

以下为教学例子，用于串起数据形态，非原文新增实测。设某章节经转码得到 16 kHz 单声道波形，则 1 秒对应 16,000 个采样点。波形经自动转写得到词与词级时间戳，再经强制对齐得到音素边界，每个元音段取中点时刻的一个 F1、F2、F3 三元组作为一个样例。样例按章节内出现顺序逐个送入累积均值计算，原文未披露中间特征维度与帧移细节，维度变化以样例数为核心。

为建立对收敛形态的直观认识，可先观察同一朗读者同一元音在多个章节中的累积均值如何从剧烈波动走向平坦。下图以 Mil Nicholson 朗读的 Great Expectations 中元音 /a/ 为例，分三行展示 F1、F2 与 F3 随样例数增加的变化，横轴为样例序号纵轴为中点均值频率，图中同时给出章节最终均值与全书均值，便于对照波动何时贴近稳定值。

[![原论文 Figure 1：Cumulative chapter-level convergence of formant midpoints for /a/ in Charles Dickens’ Great…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/27fc8083431a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/27fc8083431a/figure-1.png)

*论文图 1：同一朗读者朗读长篇小说时元音 /a/ 三个共振峰累积均值随样例数收敛的过程（原论文 Figure 1）。*

三幅子图横轴均为 Token Index，范围约 0 至 1,600，纵轴分别为 F1、F2、F3 中点均值，单位为 Hz，量级分别在 440 至 580、1,410 至 1,710 与 2,550 至 2,830 附近。彩色实线为各章节累积均值，灰色横虚线为各章节最终均值，红色横虚线为全书均值，F1 全书均值约 510 Hz，F2 约 1,560 Hz，F3 约 2,700 Hz。曲线在起始数十个样例内上下剧烈摆动，随后振幅收窄并向各自终值靠拢，但不同章节终值仍有分散，说明章节内部趋稳与章节之间差异并存。

本流程无模型训练阶段，Whisper 转写模型、MFA 声学模型与词典、Praat 提取算法均为冻结调用，仅做批量推理与统计计算。执行按章节文件顺序离线批量完成，不是流式实时识别，原文未披露前瞻窗口、缓存、采样步数、延迟、RTF 或显存开销。参数冻结边界清晰，收敛判定阈值与窗口的选择是唯一的调参环节，其余环节保持固定以保一致。

### 转写对齐与共振峰提取如何保证大规模一致性

全部有声书原始文件为按章节切分的 MP3，经 pydub 0.25.1 的 AudioSegment 类转为 16 kHz 单声道 16 位 PCM WAV，以符合后继工具推荐的输入格式。只选用单人朗读的有声书，排除多人合著，避免引入说话人分离或手动切分。研究限定为英语材料，以保证数据规模一致并发挥研究者母语优势，另有补充录音仅作非正式泛化观察，不计入最终统计。

由于 LibriVox 不提供官方文本版本，且朗读常含介绍语等原文之外的话语，直接套用外部文本难以同步，因此全部音频用自动语音识别重转写。转写选用 faster-whisper 1.1.0 的 small 模型并开启词级时间戳，该实现基于 CTranslate2 加速，原文引述可达 4 倍以上提速且准确性无明显损失。模型训练超 680,000 小时多语音频并含源自 LibriVox 的 LibriSpeech，可能对本数据有亲和优势。

音素级对齐是获得可用元音时长与中点的前提。研究在 TIMIT TEST 子集上比较了 MFA 与 WebMAUS，该子集含 630 位美国英语说话人 8 个方言区每人 10 句音素平衡句，附手工标注的词与音素边界。以平均绝对误差为指标，MFA 在各类音素上误差更低，因而选用 MFA 3.2.1 加预训练 english_mfa 声学模型与词典，输出含词与音素时间戳的 TextGrid，低置信段标为 spn 予以剔除。MFA 原元音标签直接保留，仅将 ARPAbet 转写为 IPA 以利阅读，/a/、/a:/、/aI/ 与 /aU/ 等变体独立处理。

每个元音样例的 F1、F2 与 F3 轨迹用 Parselmouth 调用的 Praat Burg 算法提取，共振峰上限男性设为 5,000 Hz、女性设为 5,500 Hz 以对应声道差异，time_step 设为 0.0025 提高时间分辨率，其余沿用默认设置。每个样例只取时段中点单点值作为代表，因中点受边界误差与过渡协同发音影响较小，在大规模数据中更稳健。随后按章节做四分位距过滤，超出 1.5 倍四分位距上下界者剔除，平均约 4% 的样例被去除，章节分析处报告为 4.09%，剩余样例进入累积均值计算。

### 六种统计方法如何定义稳定点

对章节内同一元音同一共振峰的样例按顺序计算累积均值，即在第 n 个样例处取前 n 个值的平均，观察其随 n 增大由波动转向平坦的过程。由于元音声学稳定性与出现频率不同，不宜用固定阈值 1 刀切。调参时以 30 个样例为可信下限，系统尝试阈值、窗口与显著性组合，优先保留稳定点持续落在 30 之上的配置，以避免把早期偶然贴近终值的波动误判为稳定。

FTW 记录累积均值首次进入最终均值预设范围时的样例序号，直观但易把初次贴近当作稳定。置信区间收缩法用 scipy.stats 1.13.0 的 sem() 在每个序号处由已见样例算标准误差，得到 95% 区间宽，宽度低于最终均值固定比例即判稳定，该法对早期低离散敏感，常在前 15 个样例内触发。分段线性拟合用 pwlf 2.5.1 只拟合两段折线，以斜率由陡转平的折点为稳定起点，标志初始剧烈波动结束而进入平台期前段。

双样本 t 检验用 scipy.stats 1.13.0 的 ttest_ind() 比较相邻窗口的累积均值，一旦无显著差异即判稳定，容易被局部不显著提前触发。累积和累计每个样例偏离总均值的差值，对长期趋势敏感而对瞬时波动不敏感，当滑动窗口内累积和变化低于预设阈值即判稳定。二元分割用 ruptures 1.1.9 只找单一最显著结构突变点，把此前波动都视为未稳定，常最晚触发，适合作为稳定区间的上界。

双样本 t 检验尝试窗口比 0.005、0.01 与 0.05 及显著性 0.01 与 0.05，显著性间差异常小于每章节 20 个样例，最终取 0.01 以增强严谨性，窗口则按章节长短适配，Bible 短章多用 0.005，长章多用 0.05。累积和尝试阈值 0.001、0.005 与 0.01 及同组窗口比，以阈值 0.001 加窗口比 0.05 有效检出最多而入选，置信区间与 FTW 沿用同组配置以保一致。实际形成由早到晚的区间链条，置信区间最早，FTW 紧随，分段线性拟合居中，累积和与 t 检验居中偏后，二元分割最晚。

### 稳定需要多少样例与哪种判定更可信

评测以章节为单元，共 3,384 个章节来自 47 本有声书，总计约 942 小时约 8,850,000 词，平均章节长 16.7 分钟含 2,617 词。其中 Bible 占 1,189 个短章节，平均 4.26 分钟 648 词，其余长章节平均 23.44 分钟 3,684 词。每位朗读者每元音共振峰组合至少有 45,000 个样例，多数远超 100,000。分析限 6 个高频元音 /i I E a @ 6/ 的 F1、F2、F3，按性别分别汇总，无人工听测，仅比较声学数值的稳定位置。

#### 稳定曲线的形态与顺序无关性

原始中点分布随共振峰升高而变宽，F2 宽于 F1，F3 最分散。元音间 /a/ 分布较宽而高前元音 /i/ 与 /I/ 聚类较窄，女性绝对频率高于男性，但收敛形态在性别间相似。章节累积均值曲线多从起始剧烈摆动逐渐收窄为平滑渐近线，3 种共振峰无本质差异。对同一章节做 4 种随机重排后曲线在视觉上难以区分，拐点与终值位置相当，说明章节内语音特性足够平稳，样例顺序不影响均值，连续录制至目标数量即可，无需为前 n 个代表性样例单独设计文本。

#### 方法时间线显示的上下界分工

为看清 6 种方法在同一元音上给出的稳定点如何系统错开，可观察同一朗读者多本书的稳定点时间线。下图以 Mil Nicholson 的元音 /a/ 为例，分 F1、F2、F3 三行展示每本书各方法的区间、中位数与均值，横轴为稳定点序号，纵轴为书名。该图是理解下界诊断与上界保守估计分工的关键，也为后文选择累积和提供直观依据。

[![原论文 Figure 2：Stablepoint timeline for F1 (top), F2 (mid), and F3 (bottom) for /a/, for each audiobook sampled…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/27fc8083431a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/27fc8083431a/figure-2.png)

*论文图 2：同一朗读者多本书中元音 /a/ 六种方法稳定点由早到晚的时间线对比（原论文 Figure 2）。*

三行子图横轴均为稳定点序号，范围为 0 至 1,000，纵轴从上到下依次列出 Barnaby Rudge 等 9 本书。右侧图例以颜色区分方法，橙色为置信区间，黄色为 FTW，红色为分段线性拟合，蓝色为 t 检验，绿色为累积和，紫色为二元分割，分别用横线表区间、圆点表中位数、叉号表均值，另有虚线表全部女性平均。像素显示由左到右的稳定顺序在各书各共振峰中保持一致，置信区间与 FTW 挤在 100 以内，分段线性拟合与 t 检验居中，绿色累积和居中偏后，紫色二元分割最靠右且区间常延伸至 800 以上。

#### 从样例数到词数时长的换算与性别差异

以阈值 0.001 加窗口比 0.05 的累积和被选为定位稳定的首选，因其既不像置信区间与 FTW 那样过早，也不像二元分割那样过晚，且对音素敏感，对变异大的 /a/ 延迟触发而对稳定的 /i/ 较早触发，符合语音学预期。综合全部元音与共振峰，共振峰均值一般在每音素 60 至 230 个样例内稳定。为检验自动稳定点是否接近终值，比较每个累积和稳定点处均值与该章节终值，共 43,417 组可比章节，平均绝对差异为 0.53%，85.8% 的差异小于 1%，67.3% 在 0.5% 以内，21.3% 在 0.1% 以内。考虑频率差异，约 1,050 词或 7 分钟语音可覆盖 6 类元音需求，男性平均多需 16.2% 样例，绝对差 16.06 个，t(17) = 7.36、p < 0.001，讲述人之间变异显著，跨书汇总难于单章节内稳定。

### 结论成立的前提边界与复现核对

结论依赖章节即单次一致录制的假设，原文承认无法验证每章是否一次录完，仅依据 LibriVox 建议整章不间断录制的工作流将其视为麦克风摆位、背景噪声与身体状态基本一致的单元。数据限定为英语单人朗读，排除多人合著，朗读虽覆盖多文体情感变化仍比日常自发语音更清晰可控，因此指南直接外推至会话或噪声场景需谨慎，方言覆盖也限于所选朗读者。

分析只覆盖 6 个高频元音 /i I E a @ 6/，未涉及英语全部元音与辅音语境细化，且只用中点单点值代表整个轨迹，未利用动态变化。共振峰上限按性别固定为 5,000 Hz 与 5,500 Hz，跟踪误差与基频的交互可能是男性需更多样例的原因之一，属假设性解释。跨章节跨书的讲述人级平均变异大，单章节内约 7 分钟稳定的结论不等于整套作品稳定的用时，这是范围转换时需注意的边界。

复现需核对三件事，代码是否开源、权重是否提供下载、系统是否可直接运行。原文未披露作者代码、模型权重或数据的公开下载信息，属不可确认公开。第三方工具版本已给出，包括 pydub 0.25.1、faster-whisper 1.1.0、MFA 3.2.1、scipy 1.13.0、pwlf 2.5.1 与 ruptures 1.1.9，可据此重建转写、对齐、提取与判定环节，但需自行准备音频。无模型训练阶段，故无训练硬件与耗时，推理批量开销如 RTF 与显存原文未披露。

工程选型可按元音类型准备 60 至 230 个样例，保守按低元音 /a/ 上限预留，连续录制约 1,050 词或 7 分钟语音通常可覆盖 6 类元音。自动判定优先采用阈值 0.001 加窗口比 0.05 的累积和，置信区间与 FTW 仅作下界参考，分段线性拟合标志平台期起点，二元分割作保守上界。男性与高变异元音预留更多余量，跨书汇总时按书分别估计而非合并平均，以保留风格与录制差异。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为按章节切分的 MP3，转码为 16 kHz 单声道 16 位 PCM WAV；共振峰上限男性 5,000 Hz 女性 5,500 Hz，时间步长 0.0025，其余提取参数沿用默认值；每个元音只取时段中点单点值，原文未披露帧长与帧移
- **训练与评测数据**：3,384 个章节来自 47 本有声书约 942 小时约 8,850,000 词，含 LibriVox 6 位朗读者长章节与 Winfred Henson 朗读的 King James Bible 1,189 个短章节；对齐选型用 TIMIT TEST 子集 630 位说话人 8 个方言区每人 10 句手工标注作参照；分析限 6 个元音 /i I E a @ 6/ 的 F1、F2、F3
- **算力与训练耗时**：原文未披露转写与对齐批量处理的 GPU 与 CPU 型号数量与耗时，无模型训练阶段
- **核心超参数与配置**：转写用 faster-whisper 1.1.0 small 加词级时间戳，对齐用 MFA 3.2.1 加 english_mfa 模型与词典；收敛判定累积和取阈值 0.001 窗口比 0.05，双样本 t 检验取显著性 0.01 并按章节长短适配窗口比，可信下限 30 个样例，四分位距按 1.5 倍过滤
- **推理速度与部署开销**：原文未披露延迟、前瞻窗口、RTF、吞吐或显存开销，流程为按章节离线批量执行而非流式实时系统
- **开源产物与协议状态**：原文未披露作者代码、模型权重或数据的公开下载信息，仅给出第三方工具与版本号，无法确认可直接运行的系统
- **附录与补充材料要点**：原文未披露附录，参考文献列出 Praat、MFA、Whisper 与统计方法来源，失效案例在正文以过早或过晚触发的方法对比呈现

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.9/10** | 创新 5.2/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.5/10
- 排名：后50% | 文档类型：应用研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.470`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.470/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.470.pdf)
- DOI：`10.18653/v1/2026.lrec-1.470`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：基于3384章节约942小时约8.85百万词的大规模公开有声书完成六种判定器系统对比与43417次验证，平均差异仅0.53%。

- 核心优势：以TIMIT人工边界为受控集比较MFA与WebMAUS选型，并辅以四次随机重排对照与配对t检验，保留t检验性别反转等负结果。

- 主要短板：章节等同单次录制会话缺乏直接验证仅以LibriVox工作流建议支撑，且共振峰上限固定与30个token下限未经本数据推导。

- 主要短板：论文未提及代码权重数据集与Demo链接且无未来公开承诺，未发现可验证官方HTTPS资源URL。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
