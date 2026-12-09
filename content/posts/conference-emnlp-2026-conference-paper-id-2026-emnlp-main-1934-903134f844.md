---
title: "SEA-SpeechBench: A Large-Scale Multitask Benchmark for Speech Understanding Across Southeast Asia"
date: 2026-12-04
draft: false
description: "针对英语中心评测忽视东南亚语言的问题，本文构建覆盖 11 种语言 97,194 个样本 9 项任务的 SEA-SPEECHBENCH 并以双语提示评测多模型，发现时间理解情感识别与翻译普遍偏低且低资源提示落后英语至多 41 个百分点，代价是长音频可用性受限与人工听测缺席。"
tags: ["基准测试", "基准设计", "多语言", "音频理解"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "东南亚多任务语音理解评测的规模任务与差距"
paper_digest_original_title: "SEA-SpeechBench: A Large-Scale Multitask Benchmark for Speech Understanding Across Southeast Asia"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1934"
paper_digest_workbench_source_sha256: "77b33b507a9caf8327ffedfa704a92b75ce3629acd340a106ca0219de58945da"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1934/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1934.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频理解"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对英语中心评测忽视东南亚语言的问题，本文构建覆盖 11 种语言 97,194 个样本 9 项任务的 SEA-SPEECHBENCH 并以双语提示评测多模型，发现时间理解情感识别与翻译普遍偏低且低资源提示落后英语至多 41 个百分点，代价是长音频可用性受限与人工听测缺席。"
paper_digest_reader_sections: [{"heading":"东南亚语音理解为何缺少统一衡量标尺","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"九任务三类别的输入输出与双语提示设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"来源筛选统一处理与评分口径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"语音处理与副语言主结果及拒答诊断","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"长音频退化与提示语言敏感性","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute of Advanced Intelligence and Computing, A*STAR","Nanyang Technological University"],"name":"Jingyi Liao"},{"affiliations":["Center for AI Safety"],"name":"Wenyu Zhang"},{"affiliations":["Institute of Advanced Intelligence and Computing, A*STAR"],"name":"Zhuohan Liu"},{"affiliations":["Institute of Advanced Intelligence and Computing, A*STAR"],"name":"Yingxu He"},{"affiliations":["Institute of Advanced Intelligence and Computing, A*STAR"],"name":"Geyu Lin"},{"affiliations":["Institute of Advanced Intelligence and Computing, A*STAR"],"name":"Xunlong Zou"},{"affiliations":["Institute of Advanced Intelligence and Computing, A*STAR"],"name":"Shuo Sun"},{"affiliations":["Nanyang Technological University"],"name":"Syed Ali Redha Alsagoff"},{"affiliations":["Institute of Advanced Intelligence and Computing, A*STAR"],"name":"AiTi Aw"}]
paper_digest_abstract_sha256: "72f0853177dcd696dd69b072d5e63847416c6a730591f35878d108c81fadc220"
paper_digest_sidecars: {"citation.bib":{"sha256":"8b9a16d290e4a3e21b864396f7a9ffdd3437dac601a1f67d34c40c09c77747ee","url":"/audio-research-portal/client/papers/2026-12-04/conference-903134f844b306f9fc188c78/citation.bib"},"citation.json":{"sha256":"74b688ebaea4ae2c8def29b3944454fdff9b2538a45a9969416da5b64fedffb6","url":"/audio-research-portal/client/papers/2026-12-04/conference-903134f844b306f9fc188c78/citation.json"},"citation.ris":{"sha256":"4a772fa0b6bb66fd4154fbae63d1d74dfcf55e29132157a21b099cb983576d95","url":"/audio-research-portal/client/papers/2026-12-04/conference-903134f844b306f9fc188c78/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b41e4c0f9861c682ae3eca03d89980a426180c4c26a2df2563cd4d6de0d32f4a","url":"/audio-research-portal/client/papers/2026-12-04/conference-903134f844b306f9fc188c78/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1934"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1934"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1934"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1934/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1934.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "90c736df8e3ef08f2a9e9352f36ccbe9739673348f3165817aa51e1caae30643"
paper_digest_api_reader_plan_sha256: "0d3386cf0252f0277192a90c526c60d57bab636d7016604745fd0315e4e5a332"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9f2975492ed5d422bb072a8c66e95bb244948ee5a7c0d169045d7cf6a0111953"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "926d1befec93da8718b68b8a57bae5572ba0742a0eea768c79a92d93bf3092cb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c424ae0a13a765c05597897032de9e5c4dd4f1750f762fadc312ed78a93e80c4"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "99a74dccb9fe723cc0a658e41643d5425ab56a33b1917ec238ef021919113ab4"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"setting","id":"setting.multilingual","label":"多语言"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 东南亚多任务语音理解评测的规模任务与差距

> 英文题目：*SEA-SpeechBench: A Large-Scale Multitask Benchmark for Speech Understanding Across Southeast Asia*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1934`
> DOI：`10.18653/v1/2026.emnlp-main.1934`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1934/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1934.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[多语言](/audio-research-portal/papers/?concept=setting.multilingual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 8.3/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.5/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Jingyi Liao：Institute of Advanced Intelligence and Computing, A*STAR；Nanyang Technological University
- Wenyu Zhang：Center for AI Safety
- Zhuohan Liu：Institute of Advanced Intelligence and Computing, A*STAR
- Yingxu He：Institute of Advanced Intelligence and Computing, A*STAR
- Geyu Lin：Institute of Advanced Intelligence and Computing, A*STAR
- Xunlong Zou：Institute of Advanced Intelligence and Computing, A*STAR
- Shuo Sun：Institute of Advanced Intelligence and Computing, A*STAR
- Syed Ali Redha Alsagoff：Nanyang Technological University
- AiTi Aw：Institute of Advanced Intelligence and Computing, A*STAR

## 📌 核心摘要

**问题与瓶颈：** 现有音频大模型评测以英语为中心，东南亚语言严重缺位。输入为语音音频与文本指令，输出为转写文本、翻译文本、简短答案或类别标签与时间区间。区域语音语言多样、声调音系复杂且资源极不均衡，缅甸语、泰米尔语、高棉语与老挝语等标注稀缺，公开语料分散且缺乏统一任务定义、提示模板与文本归一化，长录音中的时间导航能力也未被系统考察。

**核心思路与方法架构：** 与零散语料复用做法相比，增量在于统一为可复现的多任务评测基准，保留原始来源但重做筛选、切分与指标归一。链路覆盖来源按任务筛选、音频与提示标准化、任务样本合成、归一化评测与双语对照分析，不训练新模型，全部使用官方发布检查点冻结推理。体系覆盖 11 种语言、9 项任务与 3 大类，包括识别、翻译与问答、年龄性别情感与说话人判断，以及由时间查内容与由内容定边界的双向时间推理，长音频按 0 秒至 30 秒、30 秒至 60 秒、60 秒至 120 秒与 120 秒至 180 秒分档。筛选使用语句间至多 5 秒拼接、CTC 对数概率小于 -2 剔除、模板短语去除、Lingua 语言识别与转写去重，评测采用英语与本土语言双语提示，指标沿用词错率（WER）/ 字错率（CER）越低越好、BLEU 越高越好与定位区间重叠 F1 越高越好。

**关键实验与核心代价：** 英语提示语音翻译中，开源端到端 Voxtral 3B 的 BLEU 为 19.98，高于 MERaLiON-2 10B 的 17.75。时间任务随长度明显退化，MERaLiON-2 10B 的时间戳内容查询误差从 0 秒至 30 秒的 5.12 升至 120 秒至 180 秒的 17.67，定位 F1 从 22.22 降至 4.53。本土提示在缅甸语、泰米尔语与高棉语上落后英语 19.5 至 41.2。说话人识别出现拒答型负结果，GPT-4o 准确率仅为 14.49%，其中 89.5% 为拒答而 10.5% 应答全对，非拒答准确率为 100%，属安全策略导致的保守缺答。本工作付出代价是面向 97,194 个样本、99 个评测集与 597 小时音频的统一清洗与冻结推理开销，并采用混合评委策略兼顾评测性能与计算成本。

**适用边界与深读导览：** 结论在固定抽样评测集、统一归一化与双语模板下成立，未覆盖方言变体、低质量远场录音与实时交互约束，污染风险因商用模型数据不公开而无法排除。评委采用混合策略，东南亚语言问答上 GPT-4.1 与人的 Spearman 相关 ρ 为 0.76，高于 Gemma-3 的 0.66。读者可对照正文结果与附录深究来源许可、评委模板与时长分档退化细节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 东南亚语音理解为何缺少统一衡量标尺

近年音频大语言模型在语音助手转写无障碍交互与多模态推理中快速发展，但语音理解研究长期集中于英语及少数欧洲与东亚高资源语言。东南亚地区拥有超过 650,000,000 名使用者，声调与音系丰富，各语言资源差距明显，许多语言标注稀缺，数字呈现不足，给评测带来英语评测中不存在的方法困难。低资源语言转写翻译与口语问答缺乏可靠参照，长音频导航与副语言判断更受人口分布与录制条件影响，统一比较需要兼顾语言覆盖与任务可比性。转写翻译要求可靠逐句参照，长片仅容许经对齐与语言过滤的片段用于问答与时间构造，以保证参照层级与任务目标一致。

区域内已有面向新加坡多语环境的 MERaLiON，面向泰语的 Typhoon2-Audio，以及覆盖部分东南亚语言的 SeaLLMs-Audio 等工作，但覆盖语言与任务有限。另有分散小组发布东南亚语音数据，但任务定义提示形式与归一化流程不统一，难以横向比较，缺少系统评估全部东南亚语音理解能力的统一框架。已有工作多聚焦短句转写或单语言建模，未能同时处理时间定位双语提示与人口偏斜，跨语言排序缺乏稳定前提。年龄性别情感与说话人判断仅用源提供标签而不事后推断，说话人标签另用于构造无重叠划分与同异配对，避免训练测试混杂。

本文提出 SEA-SPEECHBENCH，覆盖 11 种东南亚语言，包含 97,194 个样本，99 个评测集，597.49 小时精选音频。任务分为语音处理副语言分析与时间理解 3 类共 9 项，其中时间理解要求在最长 180 秒的长音频中按时间检索内容或按内容定位边界，全部任务采用英语与本地语言两种提示，以贴近真实使用。语音处理含自动语音识别语音翻译与口语问答，副语言含情感性别年龄与说话人识别，时间理解含时间戳内容查询与时间定位两个互补方向。

前两类使用不超过 30 秒的短音频以适配多数模型输入限制，时间类通过长音频考查导航定位能力，填补以往音频评测未涉及的维度。数据统一为音频上下文文本指令与文本答案三元组，音频转为单声道并重采样至 16 kHz，控制幅度后统一封装，保证跨源可比。评测采用固定种子抽样与说话人无重叠划分，问答与情感采用混合模型评审，兼顾规范匹配与自由文本公平性。核心矛盾在于短输入限制与长导航需求之间的落差，以及低资源提示理解不足与分布偏斜之间的落差，后续围绕任务定义数据构建评分口径与实验结论展开。

### 九任务三类别的输入输出与双语提示设计

为建立直观印象，先看任务总览插图的版式与颜色分区。该插图中央为东南亚语言音频输入波形，周围环绕 9 张卡片，顶部棕色对应语音处理，中部绿色对应时间理解，底部蓝色对应副语言，每张卡片均给出提示与回答示例，新加坡官方语言等例子有助于理解跨语言场景。

[![原论文 Figure 1：Overview of SEA-SPEECHBENCH task suite.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f343df029448/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f343df029448/figure-1.png)

*论文图 1：九任务总览中央音频输入周围环绕语音处理时间理解与副语言三类提示回答示例（原论文 Figure 1）。*

该插图顶部 3 卡分别为自动语音识别要求转写，语音翻译要求译为英语文本，口语问答询问新加坡官方语言并回答英语马来语华语泰米尔语。中部左侧时间定位要求给出英语为主要工作语言的起止时间 00:04 至 00:07 ，右侧时间戳内容查询要求转写该区间。底部 4 卡分别为年龄段成人 20-59 ，性别女，情感中性，说话人经蜂鸣音分隔判断是否相同，中央侧脸图标与波形共同标示输入。

九任务输入均为音频加文本提示，输出均为文本。语音处理输出转写或译文或简短答案。副语言为闭集分类，情感含中性高兴愤怒悲伤惊讶厌恶恐惧沮丧失望共 9 类，性别为男或女，年龄为青少年 10-19 成人 20-59 老年 60-100 ，说话人识别判断两段经蜂鸣音分隔的语音是否属同一人。时间理解为双向映射，时间戳内容查询由区间取内容，时间定位由内容预测起止时间。

全部音频统一为单声道 16 kHz 经峰值归一后存为 OGG/OPUS ，以保证跨数据解码一致。每条样本统一为音频语境文本指令文本答案三元组。提示提供英语与本地语言两个版本，附录给出多语言示例。短任务音频不超过 30 秒，时间任务通过拼接同一录音内连续语音扩展至 180 秒，以考查长程记忆与边界定位。

与既有工作相比，实质增量在于首次统一 11 种语言与 9 任务的大规模评测，新增时间双向任务与双语提示对比，并配套统一归一化与评审流程。信号规格上坚持 16 kHz 单声道与一致容器，评测集按语言与时长箱固定抽样，为跨模型比较提供可重复基础，后续将详述来源筛选与评分口径。

### 来源筛选统一处理与评分口径

评测集由公开与社区语料整理，准入标准按任务区分。自动语音识别与语音翻译要求可靠的话语级转写或段级译文，长音频来源仅准入需要段落转写与时间信息的口语问答与时间任务。年龄性别情感与说话人任务仅用源提供元数据，不事后推断缺失属性，说话人标签同时用于保证划分无重叠与构建相同或不同对。

#### 来源筛选与长短音频划分

长音频多来自视频与会话语料，短音频覆盖朗读新闻医疗名人对话等多场景。附录列出全部来源的语言任务时长与许可。为保证语义充足，构建长段时要求同一录音内连续语音，间隔至多 5 秒，超出目标箱或间隔过大或对齐置信过低则截断，并经语速密度模板筛除语言识别与去重等多步筛选。

| Source | Short-form hours | Long-form hours |
| --- | --- | --- |
| SG Streets | 5.73 | 0.82 |
| YODAS2 | 26.77 | 466.35 |
| ASR-SgpCCSC | 31.89 | 11.87 |

该表显示 SG Streets 短 5.73 小时长 0.82 小时，YODAS2 短 26.77 小时长 466.35 小时，ASR-SgpCCSC 短 31.89 小时长 11.87 小时，长音频总量主要由视频类来源贡献，短音频三源相对均衡。原文同时说明总时长含短长两部分，该子表仅为长音频来源的细分，不代表全部来源构成，引用时须注意口径差异并结合时长分箱理解样本充足度。

#### 统一处理与抽样

全部音频下混为单声道，重采样至 16 kHz ，峰值归一后存为 OGG/OPUS 。评测按语言与时长箱固定抽样，每箱至多 1,000 条并固定随机种子以保证可重复，同一说话人仅出现在单一划分内，箱内经质量筛选后抽样并对低资源箱设最低数量保障，缺失姓名等可识别信息与不当内容经筛除。

为把握整体构成，先看组成插图的 3 个面板布局。左环标题为按语言的样本分布，中环标题为按任务的样本分布，右上为不超过 30 秒短音频的细粒度直方图，右下为超过 30 秒长音频按三档聚合的柱状分布。中环多色区分 9 项任务，右侧两图均为单一颜色且无任务图例，不与任务颜色对应，数值可与任务统计相互印证。

[![原论文 Figure 2：SEA-SPEECHBENCH composition: (a) language distribution by audio hours, (b) task distribution by…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f343df029448/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f343df029448/figure-2.png)

*论文图 2：语言任务与时长构成左环中环分别显示语言与任务样本占比右柱显示长短音频分布（原论文 Figure 2）。*

左环按样本占比显示英语 18.9% 泰语 17.2% 汉语 16.8% 居前三，其后越南语 11.0% 印尼语 10.5% 泰米尔语 7.7% 缅甸语 3.8% 马来语 5.3% 他加禄语 4.7% 高棉语 3.2% ，老挝语为极窄条未标注数值，各块合计约 100% 。此处存在源图印刷出入，正文与图注称左环为按音频小时分布，但像素内标题明确为按语言的样本分布，本文以像素为准。

中环 9 项任务合计约 99.9% ，其中语音识别 27.6% 性别识别 14.0% 时间两任务各 13.5% ，另含说话人识别 8.1% 语音翻译 7.4% 口语问答 5.6% 情感识别 5.5% 年龄识别 4.7% 。右上短音频在 3 秒至 6 秒形成高峰，右下长音频 30 秒至 60 秒最多，向 120 秒至 180 秒递减。

#### 评分口径与评审核验

自动语音识别与时间戳内容查询用 WER/CER ，无显式词界语言用字符错误率，其余用词错误率。语音翻译用 BLEU 与 chrF ，时间定位用预测与参考区间的确定性区间重叠 F1 。性别说话人与年龄用 macro-F1 ，以在年龄偏斜下平等对待各类别。口语问答用 0 至 5 分换算为 sSQA ，情感用评审二值正确率，以应对自由文本难以规范匹配的问题。

| Prompt language | Spearman ρ | GPT-4o Rank GPT-4.1 judge | GPT-4o Rank Gemma judge |
| --- | --- | --- | --- |
| English | 0.967 | 2 / 13 | 4 / 13 |
| SEA | 0.885 | 2 / 13 | 4 / 13 |
| Avg. ENG+SEA | 0.951 | 2 / 13 | 4 / 13 |

该表显示英语提示下 Spearman ρ 为 0.967 ，东南亚语言提示下为 0.885 ，平均为 0.951 ，GPT-4o 在 GPT-4.1 评审下排名 2 / 13 ，在 Gemma 评审下排名 4 / 13 ，排序高度一致。原文完整 Table 5（本精简表未列出）另报告评审与人工的相关性，情感分类上 Gemma-3-27B-Instruct 与 GPT-4.1 均达 0.97 至 0.98 ，口语问答等级相关中 GPT-4.1 在东南亚语言下为 0.76 高于 Gemma 的 0.66 。权衡效果与成本，原文采用 GPT-4.1 担任口语问答评审，Gemma-3-27B-Instruct 担任情感评审，人类评审遵循相同指令，每任务每语言抽 100 条对照，相关度量分别为 MCC 与 Spearman 等级相关。

### 语音处理与副语言主结果及拒答诊断

评测覆盖 2B 至 30B 多尺寸开源模型与两款商用模型，含 MERaLiON-2、SeaLLMs-Audio、Phi-4、Qwen2-Audio、Qwen2.5-Omni、Gemma-3n、Voxtral、Kimi-Audio、Qwen3-Omni 及其思考型，另设 Whisper-large-v3-turbo 级联 Qwen3.6 35B-A3B 参与翻译。全部采用官方发布检查点与推荐推理配置，商用中 GPT-4o 在识别任务用专用转写接口其余用通用音频模型，以保证比较公平。转写用词错误率与字符错误率衡量，翻译兼顾词级与字符级重叠，问答与情感由模型评审打分。

下表汇总原文以连续语句明确报告的语音处理与副语言关键数值，保留模型名称与可运行配置的对应关系，避免仅看数据集构成。表中单位与数值与原文完全一致，后文结合该表剖析趋势最强收益与代价，并指出未胜出项与缺席的人工听测前提。该表不展开完整分语言细节，仅提炼可比阈值，为后文拒答与低资源短板提供统一参照。

| 任务与现象 | 原文报告的数值与范围 |
| --- | --- |
| 语音翻译开源上限与商用差距 | 21 BLEU and 45–47 chrF, trailing commercial models at 48–54 chrF |
| 商用翻译字符级与词级分歧实例 | 53.94 chrF under SEA prompts against only 18.89 BLEU |
| 情感识别得分天花板 | above 25, above 50 |
| 说话人识别商用模型拒答与作答 | refuses to answer 89.5% of the queries, does answer for 10.5% of the queries, accuracy = 100% |
| 泰米尔语与缅甸语识别下限 | more than 0.25 WER and CER, respectively |

该表表明语音翻译开源上限为 21 BLEU 与 45–47 chrF，商用达 48–54 chrF，两类指标排序一致，仅 Gemini 2.5 Flash 在东南亚语言提示下出现 53.94 chrF 高而 18.89 BLEU 低的分歧，说明字符内容保留但用词偏离参考。情感识别除 Kimi-Audio 外均未超 25，最优亦未超 50。说话人识别中 GPT-4o 的低分源于大量拒答而非误判，泰米尔语与缅甸语在超过 0.25 WER 与 CER 的错误率尤为突出。词级重叠侧重整词命中，字符级重叠侧重字形保留，双指标互证才能区分用词偏离与内容丢失，单看一侧易误判翻译可用性。

#### 拒答分布的形态划分

为理解说话人识别低分的真实来源，先看回答分布示意的结构。该插图顶部为经蜂鸣音分隔的是否同一人提问，左侧蓝框集中拒答措辞，右侧粉框集中作答并打勾，下方分别标注占比，波形图标提示输入为音频，分支箭头标示模型输出去向。该布局将拒答与作答分为左右两路，便于对照措辞差异与数量对比。

[![原论文 Figure 4：Speaker recognition failure examples in GPT- 4o responses.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f343df029448/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f343df029448/figure-4.png)

*论文图 4：说话人识别回答分布左侧拒答占比多数右侧作答正确占比少数示意（原论文 Figure 4）。*

左侧蓝框内 3 条均为无法判断是否同一人的表述，右下虚线框标注拒答 89.5%。右侧粉框内两条分别判断为同一人与不同人并标绿勾，右下虚线框标注正确作答 10.5%。原文进一步指出作答部分的非拒答正确率为 100%，推测与隐私安全策略有关，而 Qwen2.5-Omni-7B 作答部分含实质错误，指向校准不足而非单纯拒答，需在部署时分别处理。

#### 识别短板与听测边界

语音识别方面原文报告 Gemini 2.5 Flash 总体最优，开源中 MERaLiON-2 最优，指令调优的 Qwen3-Omni 在越南语、印尼语、泰语等语言具竞争力。人工听测缺席是重要前提，当前情感与问答依赖模型评审打分，虽经母语者一致性核验，仍与人工平均意见分等听测不同，不可直接等同可用性，背离时须以人工复核为准。

### 长音频退化与提示语言敏感性

时间推理难度随可搜索时长扩大而上升，原文按四档时长分箱报告，以控制边界定位的候选空间与长程记忆负担。同时系统比较英语与本地语言提示的效果差异，以提示优势分刻画方向与强度，并用纯文本对照排除单纯语言理解不足的解释。时长越长候选边界越多，定位需在更长上下文中保持时间对齐，对记忆与边界约束提出更高要求。

下表汇总原文明确给出的时长分箱与提示差距范围，单位与数值保留原文整组写法，可作为阅读主结果与提示敏感插图时的统一参照。该表不替代完整结果，仅提炼跨箱退化与跨语言分层的关键阈值，完整分箱数值见原文长表。

| 维度 | 原文报告的范围 |
| --- | --- |
| 时间分箱 | 0–30 s, 30–60 s, 60–120 s, 120–180 s |
| 低资源提示落后英语 | up to 41 percentage points |
| 提示优势分组 | (+0.2, 0.0, −0.3), (ranging from −1.9 to −9.0), (−19.5 to −41.2) |

该表显示时间任务覆盖 30 秒以内至 180 秒四档，低资源缅甸语泰米尔语提示落后英语至多 41 个百分点。提示优势分组中中文英语印尼语接近零，其余菲律宾语越南语马来语老挝语泰语为中度负向，缅甸语泰米尔语高棉语为重度负向。时间任务中仅少数模型能覆盖全部分箱，且误差随长度累积表现为边界漂移与截断，覆盖度持续高于纯度。覆盖度高于纯度意味着预测区间偏长，召回有余而边界偏松，需以边界约束抑制过覆盖。

#### 提示敏感的跨语言分层

为看清提示敏感的跨语言分层，先看提示优势分柱状插图的坐标与颜色。该插图横轴为语言代码，纵轴为提示优势分，零线为分界，蓝色为本地提示占优，红色为英语提示占优，各柱顶标注具体数值，柱高向下越长表示英语优势越强，低资源语言柱显著更长。

[![原论文 Figure 3：Cross-linguistic prompt sensitivity measured by Prompt Advantage Score (PAS).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f343df029448/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f343df029448/figure-3.png)

*论文图 3：各语言提示优势分中文英语接近零其余多为负值低资源语言负向幅度最大（原论文 Figure 3）。*

该插图显示中文 +0.2、英语 0.0、印尼语 −0.3 接近零线，本地与英语选择基本中性。他加禄语 −1.9、越南语 −2.0、马来语 −5.1、老挝语 −7.5、泰语 −9.0 为中度英语占优，缅甸语 −19.5、泰米尔语 −36.8、高棉语 −41.2 为重度英语占优，无一例本地提示大幅占优，与原文两类分层描述一致，未出现峰值位置不同的例外合并。

#### 文本对照的排除作用

为排除提示理解本身不足的解释，原文对年龄识别模板做纯文本对照，要求模型将提示译为英语并用一句话说明输出要求。下表为 MERaLiON-2-3B 在四语言下的分差与核查失败率，是判断跨模态对齐差距的关键证据，需结合失败率为零的前提理解。该对照在语音输入之外单独检验文本指令理解，若理解完好而语音任务仍落后，则差距来自跨模态跟随。

| Prompt Language | ∆Score (English −Native) | Prompt Check Failure Rate |
| --- | --- | --- |
| Tamil (ta) | +15.23 | 0 |
| Thai (th) | +1.64 | 0 |
| Vietnamese (vi) | +5.64 | 0 |
| Chinese (zh) | +2.38 | 0 |

该表显示泰米尔语分差 +15.23 最大，越南语 +5.64，中文 +2.38，泰语 +1.64，四语言核查失败率均为 0。文本理解完好但语音任务仍现英语优势，说明不对称不能归因于语言理解，而指向非英语提示下的跨模态指令跟随或对齐不足，该结论依赖该对照成立，缺失该对照则无法排除单语理解差异。

### 假设边界复现核对与选型建议

数据可得性是首要边界，尽管搜集多源公开与社区语料，方言与部分任务类别仍受高质量标注稀缺限制。年龄任务保留源分布而不强制均衡，以 macro-F1 缓解偏斜，但分布本身仍偏向年轻与中年众包者。情感标签经统一为 9 类，单数据集接近均匀，仍难覆盖全部口音与场景，低资源箱样本有限。长音频经连续语音拼接与时长分箱构建，语义密度与对齐置信度过滤保证可用性，但稀有方言与重叠语音依然不足。短音频覆盖 0 秒至 30 秒并按句长自然集中，长音频按 30 秒至 60 秒、60 秒至 120 秒、120 秒至 180 秒分层且长音频样本逾 10,000 个，评测按语言与时长箱定额抽样且上限为 1,000 条，低资源语种设最低量保障。

测试集污染风险难以排除，多数被测模型训练数据与整理流程未公开，无法确认是否见过评测音频或文本。原文明确将此列为局限，任何横向排序都应理解为在未知训练暴露下的观测比较，而非严格控制训练条件的因果优劣，复现时须保留该前提，不可夸大排序的因果含义。跨模型比较还受输入时长上限与解码策略差异影响，长音频缺失多为能力不支持而非随机缺测，解读时须结合可用时长范围与误差累积说明。

复现核对上，固定抽样评测集为官方稳定件，每样本唯一标识可回溯源数据，许可允许时提供处理后音频，否则仅提供清单加脚本提示与本地重建指引。附录给出源目录语言任务时长许可，元数据可用性，情感映射，标签平衡，问答生成核查，提示优势定义，文本对照与三阶段归一化，原文给出基准网址，本文不作超出原文的可获得性断言。评分口径上转写与时间戳内容查询用字词错误率，翻译兼看词级与字符级分数，时间定位用区间重叠分数，问答用分档评审并线性换算，情感用评审归一为标签后计正确率，偏斜分类用宏平均以均衡各类别。问答经母语者抽样核查，生成提示经多轮修订直至核查通过率达标，时间任务经对齐置信度与语言识别过滤，保证重建一致性。

选型上短音频转写可优先考虑商用最优与开源 MERaLiON-2，翻译需同时看词级与字符级分数以免单指标误导。长音频导航须先确认模型支持的时长上限与边界漂移，低资源语言优先英语提示。低资源提示下落后最高达 41 percentage points，复现须同时跑英语与本地提示并按任务取中位数与胜率合成优势分数，避免单提示排序误导。情感与说话人任务远未达可用阈值，部署须设拒答处理与人工复核，并以母语者试听对照现象与基线差异，不虚构听感。试听与复现建议先从短音频与英语提示起步，再逐步扩展至长音频与本地提示，观察覆盖度是否系统高于纯度，以及拒答率是否异常升高，严格遵循固定种子抽样与说话人无重叠划分及原文归一化与评审配置。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：单声道 16 kHz 峰值归一 OGG/OPUS 存储短任务不超过 30 秒时间任务分箱至 180 秒长段同一录音连续语音间隔至多 5 秒对齐置信低则截断
- **训练与评测数据**：11 种东南亚语言 97,194 个样本 99 个评测集 597.49 小时来源含 FLEURS Commonvoice OpenSLR Bloom-Speech 等按任务准入筛选固定抽样每语言每时长箱至多 1,000 条说话人无重叠
- **算力与训练耗时**：无模型训练阶段纯评测复用官方发布检查点原文未披露评测所用 GPU/TPU 型号数量与耗时
- **核心超参数与配置**：无训练优化器与学习率评测侧固定随机种子长段间隔阈值 5 秒对齐对数概率阈值 -2 与 -1 与 -0.1 问答人工核查 90% 通过阈值
- **推理速度与部署开销**：原文未披露延迟吞吐显存与 RTF 仅报告时长分箱可用性随长度下降与边界漂移等定性代价
- **开源产物与协议状态**：原文给出基准网址与附录许可清单及清单加脚本提示重建说明代码权重数据演示的实际可获得性以原文许可为准本文不作超出原文的断言
- **附录与补充材料要点**：附录含来源目录许可元数据可用性情感 9 类映射标签平衡问答生成核查提示优势定义文本对照三阶段归一化与提示示例及发布与重建协议

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 8.3/10 | 清晰度 6.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.5/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1934`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1934/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1934.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1934`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首次统一11种东南亚语言、99个评测集、97194样本与597小时的三类九任务可复现基准。

- 核心优势：采用CTC置信度过滤、Lingua语言识别、去重与说话人互斥划分及母语者校验的完整质量管线。

- 核心优势：同时比较开源端到端、级联管线与商用系统并保留拒答与长音频退化负结果，基线代表性强。

- 主要短板：多数被测模型训练数据不公开导致测试集污染风险难以控制，泄漏控制存在缺口。

- 主要短板：东南亚语言下问答评委与人Spearman相关降至0.76且商用专用转写与通用模型混用影响公平性。

- 主要短板：仓库链接版本未完整列出且无可验证HTTPS，许可受限时仅提供清单需用户本地重建。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
