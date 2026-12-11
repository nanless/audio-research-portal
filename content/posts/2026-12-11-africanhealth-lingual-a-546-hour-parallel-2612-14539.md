---
title: "AfricanHealth Lingual: A 546-Hour Parallel Scripted Maternal and Child Health Speech Corpus for Four Nigerian Languages"
date: 2026-12-11
draft: false
tags: [语音识别, 数据集构建, 数据集, 基准测试]
categories: [论文速递]
description: "针对尼日利亚母婴健康场景缺少临床可靠平行语音的问题，论文构建 200,000 条共 546.59 小时的四语平行朗读语料并在说话人不重叠划分上微调 Whisper-small 与 XLS-R-300M，最强证据是三语词错误率低至 10.75% 至 13.98% 且字错误率上 XLS-R 四语更优，代价是伊博语词错误率高达约 40% 且自回归解码慢 13 至 32 倍。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14539"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "四语平行母婴健康语音语料的构建与识别评测"
paper_digest_original_title: "AfricanHealth Lingual: A 546-Hour Parallel Scripted Maternal and Child Health Speech Corpus for Four Nigerian Languages"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14539v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14539v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14539v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对尼日利亚母婴健康场景缺少临床可靠平行语音的问题，论文构建 200,000 条共 546.59 小时的四语平行朗读语料并在说话人不重叠划分上微调 Whisper-small 与 XLS-R-300M，最强证据是三语词错误率低至 10.75% 至 13.98% 且字错误率上 XLS-R 四语更优，代价是伊博语词错误率高达约 40% 且自回归解码慢 13 至 32 倍。"
paper_digest_reader_sections: [{"heading":"尼日利亚母婴健康语音为何需要临床可靠的平行语料","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从英文临床筛选到四语录音再到识别评测的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"均衡语料的规模时长与平行结构","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"说话人不重叠划分与两种架构的相同数据微调口径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三语约 11% 至 14% 与伊博语约 40% 的词错误率分化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"插入率差异与解码速度的架构对比","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"朗读式录音与单一种子评测的适用边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["HelpMum Africa"],"name":"Thanni Adewuyi"},{"affiliations":["HelpMum Africa"],"name":"Lily Aimas-Love"},{"affiliations":["HelpMum Africa"],"name":"Samuel Omolaiye"},{"affiliations":["HelpMum Africa"],"name":"Abdulquddus Ajibade"},{"affiliations":["HelpMum Africa"],"name":"Oluwasegun Oguntuase"},{"affiliations":["HelpMum Africa"],"name":"Eniola Benson"},{"affiliations":["HelpMum Africa"],"name":"Ruth Ijeoma"},{"affiliations":["HelpMum Africa"],"name":"Ifeoma Nwabueze"},{"affiliations":["HelpMum Africa"],"name":"Oluwafunke Akinbuwa"},{"affiliations":["HelpMum Africa"],"name":"Oluwamayowa Owoo"},{"affiliations":["HelpMum Africa"],"name":"Sandra Oko-oba"},{"affiliations":["HelpMum Africa"],"name":"Ekene Achebe"},{"affiliations":["HelpMum Africa"],"name":"Sylvia Essessien"},{"affiliations":["HelpMum Africa"],"name":"Jeremiah Adepoju"},{"affiliations":["HelpMum Africa"],"name":"AbdulQahhar Okenla"},{"affiliations":["HelpMum Africa"],"name":"Chibike Aniagor"},{"affiliations":["HelpMum Africa"],"name":"Nicholas Bature"},{"affiliations":["HelpMum Africa"],"name":"Princess Emmanuella Anyanwu"},{"affiliations":["HelpMum Africa"],"name":"Abiodun Adereni"}]
paper_digest_abstract_sha256: "16b853dfe1f823f6e3022f0894fb4653d7e308a635826ea57924f32447fd2597"
paper_digest_sidecars: {"citation.bib":{"sha256":"04d153c05d2925ad694c40bb0ead027468c683ec4ea4ca20e4594d3bf2cfee8a","url":"/audio-research-portal/client/papers/2026-12-11/2612-14539/citation.bib"},"citation.json":{"sha256":"c55a70c2bb3937598432c6cf0c82c620d072b64c7fcaff5ce93ba10e0c29ff02","url":"/audio-research-portal/client/papers/2026-12-11/2612-14539/citation.json"},"citation.ris":{"sha256":"23e0a433fa733f9eefbe8878ffdfd13f081db482f76c73150819adcc6a535961","url":"/audio-research-portal/client/papers/2026-12-11/2612-14539/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"68778538dd7e548659df6393fb46bdbcfefa31c68eda8f7725f8e8dcde3cb378","url":"/audio-research-portal/client/papers/2026-12-11/2612-14539/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "64ef094e3b9dd79d5177c25ea3bcaf3aa6da9754ee0ad70d09155350a7ca8c08"
paper_digest_api_reader_plan_sha256: "2cc85f0cce79199728648f439f250b5efbd28fcfbd602151bbc3ac38143619ec"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "75523e63b19b63598a940bd58a850c9b10ef72eb32af34ac2155cbfbb41aa8aa"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a220fddd48225e3bb52068f5a89d4f0bdd146e3ffecbe06a1df119890b850e27"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3dd15e54a0403b49ab7f1d2fb29ebdb6122eb08b889559469372d0ae8b741aea"
paper_digest_api_reader_author_count: 19
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d2ee964bc21cdad7135c8e73e7700de1cd2ef9d1b2c0b2dcaf3b4f82dee53d06"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 四语平行母婴健康语音语料的构建与识别评测

> 英文题目：*[AfricanHealth Lingual: A 546-Hour Parallel Scripted Maternal and Child Health Speech Corpus for Four Nigerian Languages](https://arxiv.org/abs/2612.14539v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.1/10 | 技术严谨 8.3/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 7.4/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Thanni Adewuyi：HelpMum Africa
- Lily Aimas-Love：HelpMum Africa
- Samuel Omolaiye：HelpMum Africa
- Abdulquddus Ajibade：HelpMum Africa
- Oluwasegun Oguntuase：HelpMum Africa
- Eniola Benson：HelpMum Africa
- Ruth Ijeoma：HelpMum Africa
- Ifeoma Nwabueze：HelpMum Africa
- Oluwafunke Akinbuwa：HelpMum Africa
- Oluwamayowa Owoo：HelpMum Africa
- Sandra Oko-oba：HelpMum Africa
- Ekene Achebe：HelpMum Africa
- Sylvia Essessien：HelpMum Africa
- Jeremiah Adepoju：HelpMum Africa
- AbdulQahhar Okenla：HelpMum Africa
- Chibike Aniagor：HelpMum Africa
- Nicholas Bature：HelpMum Africa
- Princess Emmanuella Anyanwu：HelpMum Africa
- Abiodun Adereni：HelpMum Africa

## 📌 核心摘要

**问题与瓶颈：** 语音驱动的疫苗提醒、产前筛查、分类辅助与文档工具需要在尼日利亚日常使用 Yoruba 语、Hausa 语、Igbo 语和 Nigerian Pidgin 语服务母婴健康，输入为 16 kHz 单声道朗读语音，输出为保留声调符号与特殊字母的本地文字转写。覆盖免疫接种时间、妊娠危险征兆、婴儿喂养与产后护理等临床表达的领域匹配语音是主要瓶颈，而 Common Voice、FLEURS 与 MMS 等通用多语语料偏重通用或宗教文本，AfriSpeech-200 仅覆盖非洲口音英语，均未提供经临床审核且四语平行的母婴健康朗读语料。构建此类语料的根本困难在于源句须先去标识并经医学准确性与文化适宜性审核，翻译须保留 Yoruba 语声调符号与下点字母、Hausa 语钩形字母与 Igbo 语下点元音等正字法区别，否则词法与语法对立会被抹平。评测侧还须保证说话人不重叠、长句不被静默截断，并审计文本在划分间的复现，否则记忆脚本会被误认为泛化。

**核心思路与方法架构：** 与 NaijaVoices、WaZoBiaSpeech 与 NaijaS2ST 等通用或自发语料相比，本文增量是围绕同一批临床英文提示构建四语平行脚本化语料，并以统一平台流程与确定性审计保证可比性。单条样本沿英文提示、母语翻译、翻译校验、平台朗读录制与录音校验传递，经回听自查与校验后与英文源句及本地转写共同存档，全程保留变音符号并链接英文原文。建设从 540,708 个英文去重句子经 4 词至 25 词过滤得到 140,085 个候选，再经 13 名签约女医生与内部医生团队在 10 个工作日内审核通过 106,637 句，通过率 76.1%，随后 359 名以上标注者与 18 名语言校验者完成四语翻译与 233 个说话人账户的录制。自动波形审计对 201,048 个候选录音逐文件解码，剔除静音、重复 PCM、短于 0.3 秒与缺失文件等 28 条记录，再以 SHA-256 决胜的平行优先规则选出每语 50,000 条，共 200,000 条 546.59 小时 4.36M 词符，含 49,980 个四语录音组与 34 个超 30 秒保留标记文件。基准侧对每语划分约 70% 训练、10% 验证与 20% 测试且说话人与录音标识均不重叠，Whisper-small 微调编码器与解码器而 XLS-R-300M 冻结卷积特征编码器并微调 Transformer 与字符级 CTC 头，均采用贪婪解码与保留变音符号的 NFC 归一化评分。

**关键实验与核心代价：** 在说话人不重叠的完整测试集上，Yoruba 语词错误率（WER，越低越好 ↓）为 Whisper-small 12.82% 与 XLS-R-300M 13.98%，Nigerian Pidgin 语为 10.75% 与 12.24%，其中 Whisper-small 在两语上经说话人聚类自助法 95% 区间确认低于 XLS-R-300M，而 Hausa 语 13.42% 对 12.61% 与 Igbo 语 40.27% 对 40.68% 的 WER 差异区间跨零。字错误率（CER，越低越好 ↓）则全部偏向 XLS-R-300M，Yoruba 语 5.56% 对 4.81%、Hausa 语 4.95% 对 3.75%、Igbo 语 13.34% 对 11.35% 与 Nigerian Pidgin 语 4.87% 对 4.33%，对应原文报告的相对降低 13.5%、24.2%、14.9% 与 11.2%，且 XLS-R-300M 词插入占比仅 3.5% 至 9.9% 而 Whisper-small 为 6.2% 至 17.4%。解码代价差异明显，在单张 NVIDIA A10G GPU 上约 10,000 条测试集 XLS-R-300M 需 226 秒至 263 秒而 Whisper-small 需 2,939 秒至 7,825 秒，前者快 13 倍至 32 倍，Igbo 语则以 89.1% 至 90.8% 的替换占比与约 40% WER 形成集中失效。剔除训练中出现过的英文或本地文本后严格未见脚本子集保留 92.8% 至 96.9% 测试录音，8 个模型 WER 变化均小于 0.9 个百分点且排序不变，本文未设人工主观听测，结论仅基于客观 WER 与 CER。

**适用边界与深读导览：** 上述结论仅在脚本化朗读的母婴健康域内成立，未覆盖真实诊所的自发、多说话人与噪声场景，且基线为单一种子 42 与贪婪解码、无外部语言模型重打分，跨语言说话人账户未独立验证为不同自然人。34 个超长录音虽完整保留并打标，但长音频解码仍采用特殊分块策略，Igbo 语高替换成因亦未定位到具体词边界或方言变体。建议深读时紧扣同一临床内容下 WER 与 CER 为何互补、插入与替换如何随架构分化，以及 Igbo 语中低 CER 伴随高 WER 的正字法线索，这决定了该语料能否真正支撑跨语临床术语对齐与翻译研究。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 尼日利亚母婴健康语音为何需要临床可靠的平行语料

语音提醒热线、产前筛查助手、分诊对话与病历记录工具要在尼日利亚扩大母婴与儿童健康服务覆盖，就必须听懂约鲁巴语、豪萨语、伊博语与尼日利亚皮钦语的日常说法与临床表达。原文列举的领域包括免疫接种时间表、妊娠危险征兆、婴儿喂养与产后护理，书面读写能力差异使语音成为关键入口，而识别系统须同时捕捉生活化措辞与领域化术语。

已有多语与尼日利亚语音资源尚不能直接支撑这一场景。Common Voice 与 102 语的 FLEURS 属于通用朗读与维基领域，大规模项目 MMS 以宗教文本覆盖 1,000 余语，ÌròyìnSpeech 聚焦约鲁巴语新闻与创作朗读，约 1,800 小时的 NaijaVoices 侧重通用文化朗读，WaZoBiaSpeech 强调四语自发语音的社会语言学变异，NaijaS2ST 配对四语与英语做多口音语音翻译，200 小时的 AfriSpeech-200 只覆盖非洲口音临床英语。原文指出，尚无把临床审核后的母婴英文源文本与四语母语正字法朗读实现一一链接的平行资源。

构建此类语料有三处具体困难。第一，源句须在翻译前去标识并经医学准确性、临床相关性与表达适宜性审查，剔除错误、域外、重复与语种错误文本。第二，临床表达译入声调与形态丰富的语言时须保留约鲁巴语锐符与 grave 声调符号及下点字母 ẹ、ọ、ṣ，豪萨语钩形字母与伊博语下点元音，变音缺失会抹掉词汇与语法区别。第三，音频整理与评测须保证说话人不重叠、长语句不被静默截断，并审计文本在划分间的复现，否则难以反映对未见说话人与未见脚本的泛化。

AfricanHealth Lingual 为此提供 200,000 条共 546.59 小时的均衡四语平行朗读语音，每语 50,000 条，覆盖 233 位说话人账号与约 4,362,384 个空白分隔词元。每条录音保留母语转写与英文源句的链接，形成 49,980 个四语录音组，并配套 8 个同规模说话人不重叠的微调识别模型与严格未见脚本子集评测，为母婴健康语音研究建立可复现的参考点。

### 从英文临床筛选到四语录音再到识别评测的完整流程

下图把端到端工作切为四个虚线框，从左至右依次是临床文本筛选、四语平台作业、音频审计与均衡语料、说话人不重叠评测，箭头表示数据只向前流动。其中 (a) 负责英文源句的清洗与医师审核，(b) 负责四语翻译与录音，(c) 负责波形核查与平行挑选，(d) 负责划分与模型评测，阅读时可先对照各框标注的数量理解输入输出关系。

![原论文 Figure 1：End-to-end construction, curation, and benchmarking pipeline for AfricanHealth Lingual.](/audio-research-portal/images/papers/2612.14539/figure-1-adfc54f9c80d52fc.png)

*论文图 1：从临床英文筛选到四语翻译录音再到波形审计与识别评测的四段流程（原论文 Figure 1）。*

(a) 去标识英文健康文本经清洗去重得到 540,708 句，4 至 25 词过滤后剩 140,085 候选，13 位签约女性医师加内部医师团队以每日抽检在 10 个工作日内批准 106,637 句，通过率 76.1% 。(b) 四语共用翻译、译文核查、录音与录音核查四步，动员 359 余名注释者与 18 名语言核查者，约鲁巴语 94 余名与 4 名核查者，豪萨语 85 余名与 4 名，伊博语 100 余名与 6 名，皮钦语 80 余名与 4 名，233 位说话人录音时自查噪声与清晰度，核查者再查清晰度、词汇准确性与图文一致性。

审计覆盖全部候选文件的完整解码，要求非零 16 kHz 单声道且时长不短于 0.3 秒并以解码字节哈希判重。下表按约鲁巴语、豪萨语、伊博语与皮钦语分列剔除数量与合格数量，可对照后文每语 50,000 条的挑选规则阅读，重点看静音与重复两行的分布。

| Audit Stage / Exclusion | Yo | Ha | Ig | Pg | Total |
| --- | --- | --- | --- | --- | --- |
| All-zero (silent) waveform | 11 | 3 | 3 | 2 | 19 |
| Eligible after curation | 50,572 | 50,343 | 50,096 | 50,009 | 201,020 |
| Selected balanced release | 50,000 | 50,000 | 50,000 | 50,000 | 200,000 |

自动审计共剔除 28 条，占 0.014% ，包括 19 条全零静音波形、5 条语内解码重复、2 条短于 0.3 秒、1 条文件缺失与 1 条既往 CTC 对齐隔离，剩余 201,020 条合格。确定性挑选以哈希散列种子标签 42 优先保留四语英语文本一致的提示标识，不足部分补齐每语 50,000 条，跨语解码重复检查确认为零，34 条超 30 秒录音完整保留并打标而非截断。

与覆盖相同四语的 WaZoBiaSpeech 与 NaijaS2ST 相比，实质增量在领域与平行结构，本文保留母语正字法与英文源句链接并新增医师审核漏斗与四语组优先挑选。以 1 秒 16 kHz 单声道样本为例，它对应 16,000 个采样点，原文未披露梅尔滤波器组帧长、步长与编码器隐层维度等中间张量形状，本文不虚构这些维度，只依据原文确认采样率、声道数、时长分布与词元规模。

### 均衡语料的规模时长与平行结构

下表给出四语各自的时长、说话人、词元与时长分位，是判断每语 50,000 条是否均衡以及平行核心占比多大的直接依据。表中小时数按 16 kHz 单声道累计，中位与 95 分位按秒统计，超 30 秒列单独标出长尾保留情况，阅读时可先看小时数与说话人数的跨语差异再看中位与 95 分位时长，并与后文分布图对照。

| Language | Utterances | Hours | Speakers | Tokens | Unique Texts | Med. (s) | P95 (s) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Yoruba | 50,000 | 133.45 | 51 | 1,178,221 | 49,447 | 9.29 | 16.13 |
| Hausa | 50,000 | 143.83 | 48 | 1,100,127 | 49,627 | 10.15 | 17.07 |
| Igbo | 50,000 | 146.46 | 72 | 1,055,913 | 49,694 | 10.24 | 18.09 |
| Nigerian Pidgin | 50,000 | 122.86 | 78 | 1,028,123 | 49,565 | 8.70 | 14.25 |
| Total / Global | 200,000 | 546.59 | 233 | 4,362,384 | — | — | — |

均衡后总量为 200,000 条共 546.59 小时，其中约鲁巴语 133.45 小时 51 人，豪萨语 143.83 小时 48 人，伊博语 146.46 小时 72 人，皮钦语 122.86 小时 78 人，全局 233 个说话人账号因多语者跨语计数一次。转写总量达 4,362,384 个空白分隔词元，每语平均 20.6 至 23.6 个词元，每语 49,447 至 49,694 条转写精确字符串唯一，占比 98.9% 至 99.4% 。平行核心为 49,980 个四语组，占每语 99.96% ，对应 50,054 个提示标识与 48,545 种不同英文精确字符串，最长 149.33 秒出现在豪萨语，超 30 秒共 34 条。

左右两组柱状图把上表的时长与说话人规模及语句时长分位可视化，左侧蓝色柱为小时数橙色柱为人数，右侧青色柱为中位紫色柱为 95 分位。横轴均为约鲁巴语、豪萨语、伊博语与皮钦语，纵轴左侧为计数与小时数右侧为秒数，阅读时先看柱高排序再对照上表具体数值。

![原论文 Figure 2：Language-level overview of AfricanHealth Lingual.](/audio-research-portal/images/papers/2612.14539/figure-2-80371494d131e12d.png)

*论文图 2：四语时长与说话人规模及语句中位与 95 分位时长的并列分布（原论文 Figure 2）。*

左图显示伊博语小时数最高而皮钦语最低，皮钦语与伊博语说话人数明显多于约鲁巴语与豪萨语。右图显示伊博语中位 10.24 秒与 95 分位 18.09 秒均为最长，皮钦语中位 8.70 秒与 95 分位 14.25 秒均为最短，四语中位 8.70 至 10.24 秒与 95 分位 14.25 至 18.09 秒说明语料以完整临床句子与解释为主而非短指令。

### 说话人不重叠划分与两种架构的相同数据微调口径

下表给出每语约 70% 训练、10% 验证与 20% 测试的语句数、小时数、说话人数及文本复现审计，是判断评测公平性的关键。划分前已按说话人贡献降序加哈希散列种子标签 42 决胜负逐人归入缺口最大的集合，保证三集合之间说话人、录音标识与提示标识均不重叠，可结合正文归一化口径理解复现审计列。

| Language | Utts | Hrs | Spk | Utts | Hrs | Spk | Utts | Hrs | Spk | Nat./Eng. Ov. | Unseen Both |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Yoruba | 35,005 | 91.15 | 19 | 4,998 | 14.45 | 15 | 9,997 | 27.85 | 17 | 70 / 237 | 9,688 (96.9%) |
| Hausa | 35,021 | 100.50 | 29 | 5,001 | 14.85 | 6 | 9,978 | 28.47 | 13 | 42 / 557 | 9,381 (94.0%) |
| Igbo | 35,000 | 101.22 | 34 | 5,000 | 14.17 | 17 | 10,000 | 31.06 | 21 | 65 / 533 | 9,402 (94.0%) |
| Nigerian Pidgin | 35,000 | 85.55 | 36 | 5,000 | 12.76 | 19 | 10,000 | 24.55 | 23 | 55 / 661 | 9,277 (92.8%) |

约鲁巴语训练 35,005 条 91.15 小时 19 人，验证 4,998 条，测试 9,997 条 27.85 小时 17 人，豪萨语、伊博语与皮钦语训练均约 35,000 条，测试约 9,978 至 10,000 条。归一化文本复现审计在 NFC、小写与空白折叠后保留标点与变音，每语仅 42 至 70 种母语文本与 237 至 661 种英文文本在训练与测试间复现，剔除任一复现后严格未见脚本子集保留 92.8% 至 96.9% ，对应 9,688 、9,381 、9,402 与 9,277 条。

8 个分语种模型在相同合格训练录音上微调，约鲁巴语 34,980 条，豪萨语 35,008 条，伊博语 34,984 条，皮钦语 34,995 条并经录音哈希核对一致。Whisper-small 名义 244M 参数，实际 241.7M 总量与 240.6M 可训练，编码器与解码器均更新，约鲁巴语与豪萨语用预训练语言标记，伊博语与皮钦语新增标记并以已有标记均值初始化。XLS-R-300M 名义 300M 参数，实际 315.5M 总量与 311.3M 可训练，冻结卷积特征编码器，微调全部 Transformer 层与按训练集字符表新建的 CTC 线性头。

优化均用 AdamW ，有效批量 16 ，10% 线性预热，权重衰减 0.01 ，BF16 混合精度与固定随机种子 42 ，峰值学习率 Whisper 为 \(2\times10^{-5}\) 而 XLS-R 为 \(1\times10^{-4}\) ，在 1 张 NVIDIA A10G 上每任务最多 5 轮，以验证集词错误率选优且 2 轮无改善早停，每模型均通过参数更新探针与保存重载贪心解码一致性检查。

评测对全部测试录音含超 30 秒文件做确定性贪心解码，Whisper 用原生长文解码且无前段条件，XLS-R 按 20 秒分块每侧加 4 秒边界上下文。归一化流程为 NFC 组合、小写、撇号规范、标点转空格但保留撇号、空白折叠，并严格保留变音、声调与特殊字母，字错误率按 NFC 码点含空格计。不确定性以配对说话人聚类百分位自助区间估计，重采样 2,000 次，随机种子 42 ，覆盖每语 13 至 23 位测试说话人，只反映测试说话人抽样不确定性而不含训练种子方差。

### 三语约 11% 至 14% 与伊博语约 40% 的词错误率分化

下表给出四语完整测试集的词错误率 WER（词错误率）与字错误率 CER（字错误率）及 95% 说话人聚类自助区间，以及 Whisper 减 XLS-R 的配对差异区间，负值偏向 Whisper，正值偏向 XLS-R 。表中还含严格未见脚本子集的对照行，阅读时先看三语与伊博语的数量级差异再看区间是否跨零。

| Language (Unseen / Full) | Full Test WER [95% CI] Whisper-small | Full Test WER [95% CI] XLS-R-300M | Full Test CER [95% CI] Whisper-small | Full Test CER [95% CI] XLS-R-300M | Whisper − XLS-R 95% CI (pp) Δ WER | Whisper − XLS-R 95% CI (pp) Δ CER |
| --- | --- | --- | --- | --- | --- | --- |
| Yoruba (9,688 / 9,997) | 12.82 [10.46, 18.95] | 13.98 [11.92, 19.51] | 5.56 [4.36, 8.76] | 4.81 [3.76, 7.81] | [−1.57,−0.35] | [+0.35,+1.25] |
| Unseen-text subset | 12.83 | 13.98 | 5.57 | 4.79 | — | — |
| Hausa (9,381 / 9,978) | 13.42 [10.76, 16.45] | 12.61 [10.40, 14.97] | 4.95 [3.61, 6.55] | 3.75 [2.95, 4.66] | [−0.16,+1.86] | [+0.52,+2.00] |
| Unseen-text subset | 13.31 | 12.55 | 4.84 | 3.72 | — | — |
| Igbo (9,402 / 10,000) | 40.27 [33.73, 49.86] | 40.68 [36.79, 46.24] | 13.34 [10.03, 19.31] | 11.35 [9.82, 13.90] | [−3.08,+3.55] | [+0.16,+5.36] |
| Unseen-text subset | 39.39 | 40.14 | 12.90 | 11.15 | — | — |
| Nigerian Pidgin (9,277 / 10,000) | 10.75 [9.65, 12.05] | 12.24 [11.26, 13.29] | 4.87 [4.22, 5.66] | 4.33 [3.93, 4.77] | [−2.18,−0.67] | [+0.04,+1.14] |
| Unseen-text subset | 10.85 | 12.28 | 4.94 | 4.35 | — | — |

完整测试词错误率在约鲁巴语、豪萨语与皮钦语为 10.75% 至 13.98% ，其中 Whisper-small 在约鲁巴语 12.82% 对 13.98% 与皮钦语 10.75% 对 12.24% 显著更低，配对差异区间为 [−1.57,−0.35] 与 [−2.18,−0.67] 。豪萨语 XLS-R 低 0.81 个百分点而伊博语 Whisper 低 0.41 个百分点，但区间 [−0.16,+1.86] 与 [−3.08,+3.55] 均跨零。字错误率则四语均为 XLS-R 更低，区间全部偏向 XLS-R ，相对降幅为约鲁巴语 13.5% 、豪萨语 24.2% 、伊博语 14.9% 与皮钦语 11.2% ，对应字错误率 3.75% 至 13.34% 范围。

左右两组柱状图把上表的完整测试词错误率与字错误率及词编辑构成可视化，左侧深色柱为词错误率浅色柱为字错误率，右侧橙红蓝堆叠分别表示替换、删除与插入占比。横轴为四语，纵轴左侧为错误率百分比右侧为词编辑占比，可对照上表数值看伊博语高柱与替换主导的堆叠。

![原论文 Figure 3：Left: Full speaker-disjoint test WER and CER across all four languages, highlighting…](/audio-research-portal/images/papers/2612.14539/figure-3-add92f2d5de17cf8.png)

*论文图 3：四语词错误率与字错误率对比及替换删除插入占比的堆叠构成（原论文 Figure 3）。*

左图显示伊博语两根深色柱高达约 40% ，而其余三语深色柱仅约 11% 至 14% ，浅色字错误率柱则明显更矮且 XLS-R 浅柱在四语均低于 Whisper 浅柱。右图 8 根堆叠中橙色替换段在伊博语两柱明显最高，其余语种替换段相对更矮，而蓝色插入段在 XLS-R 各柱均薄于同语 Whisper 柱。严格未见脚本子集剔除训练中出现过的英文或母语文本后，8 个模型词错误率变化均小于 0.9 个百分点，最大为 Whisper 伊博语从 40.27% 到 39.39% ，且模型排序不变。伊博语完整测试词错误率为 40.27% 与 40.68% 而字错误率仅 13.34% 与 11.35% ，原文指向词边界、复合词切分、下点元音规范或方言实现差异而非漏识别，并把母语语言学细查列为首要后续工作。

### 插入率差异与解码速度的架构对比

下表给出完整测试的参考词数与替换、删除与插入计数及占比，以及 XLS-R 相对 Whisper 的字错误率降幅，是解释词与字粒度排序背离的关键。阅读时可重点看插入占比的跨架构差异与伊博语替换占比，表中参考词数约 209,717 至 227,302 为分母口径。

| Lang. | Model | Ref. W | Sub. (%) | Del. (%) | Ins. (%) | Rel. CER |
| --- | --- | --- | --- | --- | --- | --- |
| Yo | Whisper | 227,302 | 20,857 (71.6) | 3,897 (13.4) | 4,396 (15.1) | — |
|  | XLS-R | 227,302 | 24,294 (76.4) | 4,525 (14.2) | 2,965 (9.3) | −13.5% |
| Ha | Whisper | 219,390 | 20,613 (70.0) | 3,712 (12.6) | 5,125 (17.4) | — |
|  | XLS-R | 219,390 | 20,696 (74.8) | 4,242 (15.3) | 2,735 (9.9) | −24.2% |
| Ig | Whisper | 221,355 | 79,421 (89.1) | 4,167 (4.7) | 5,541 (6.2) | — |
|  | XLS-R | 221,355 | 81,797 (90.8) | 5,055 (5.6) | 3,196 (3.5) | −14.9% |
| Pg | Whisper | 209,717 | 17,285 (76.6) | 1,707 (7.6) | 3,559 (15.8) | — |
|  | XLS-R | 209,717 | 22,181 (86.4) | 1,918 (7.5) | 1,567 (6.1) | −11.2% |

四语中 XLS-R 插入占比为 3.5% 至 9.9% ，明显低于 Whisper 的 6.2% 至 17.4% ，而替换与删除占比更高，伊博语替换占比达 89.1% 与 90.8% ，删除与插入分别仅 4.7% 至 5.6% 与 3.5% 至 6.2% 。原文解释为自回归序列到序列模型在声学清晰时易生成规整词汇从而词错误率更低，但整词幻觉带来更高字符编辑距离，而字符级 CTC 常仅错一个变音或边界，计为整词替换却保留低字错误率。相对字错误率降幅 11.2% 至 24.2% 与上一节区间结论相互印证。

解码效率差异显著，在 1 张 NVIDIA A10G 上非自回归 XLS-R 解码约 10,000 条测试集用 226 至 263 秒，约 3.8 至 4.4 分钟，而自回归 Whisper-small 需 2,939 至 7,825 秒，约 0.82 至 2.17 小时，折合 13 至 32 倍更快。这一速度权衡与字粒度优势共同构成临床部署选型依据，长音频按原文分块与长文策略完整解码而不截断。

新增语言标记不能单独解释伊博语差距，皮钦语用相同初始化却取得 Whisper 最低 10.75% ，而无语言标记的 XLS-R 仍有 40.68% 。豪萨语与伊博语词错误率配对区间跨零表明两架构在该粒度未分出显著胜负，而字错误率四语区间均偏向 XLS-R ，说明评价粒度会改变架构排序，部署前须明确以词准确性还是字符准确性为目标。

### 朗读式录音与单一种子评测的适用边界与复现前提

语料为网页平台朗读而非真实门诊自发对话，部署到真实诊所仍需在含噪、多说话人的实地录音上评测与适配。基线仅用单一训练种子 42 与贪心解码且无外部语言模型重打分，多种子方差与语言模型增益仍未验证。说话人划分依赖平台账号，未独立核验跨语是否为同一自然人，自动波形核查也未对每条转写重新认证。

伦理方面，聊天机器人对话与电子病历笔记在医师审核与翻译前已按机构隐私与使用条款去标识，参与者为经筛选的成年人并经结构化招募，原文说明完整的知情同意、伦理审查与公开发布许可将随音频分发一并提供。研究应用包括相同临床内容的跨语正字复杂度对比、多语预训练与零样本或少样本语音翻译、临床命名实体与术语准确性审计，以及从结构化临床语音向自发患者对话的持续适配。

复现方面，本次收到的资源核查结果为 NONE ，未确认代码、权重或音频已公开可用，复现须依赖原文记录的划分规则、哈希散列种子标签 42 、相同合格训练录音哈希、峰值学习率与早停口径，以及保留变音的 NFC 归一化与说话人聚类自助区间。34 条超 30 秒录音的显式时长标记在训练与评测中均须保留原样处理，不可静默截断。

选型上，若看重字符准确性与吞吐，可优先考虑 XLS-R 类 CTC 架构，其四语字错误率更低且解码快 13 至 32 倍，若看重约鲁巴语与皮钦语的词准确性则 Whisper-small 更优。伊博语约 40% 词错误率与约 90% 替换集中提示先做母语语言学误差分析再扩大训练，不宜直接以外推三语结论部署。有试听或演示页时建议对照基线细听变音与词边界差异，本文不虚构听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道，每语 50,000 条共 200,000 条 546.59 小时，中位 8.70 至 10.24 秒 95 分位 14.25 至 18.09 秒，最长 149.33 秒，34 条超 30 秒完整保留并打标，解码要求非零且不短于 0.3 秒
- **训练与评测数据**：AfricanHealth Lingual 母婴健康平行语音，每语约 70% 训练 10% 验证 20% 测试且说话人不重叠，实际微调录音每语约 34,980 至 35,008 条，严格未见脚本子集每语 9,277 至 9,688 条
- **算力与训练耗时**：每组微调任务使用 1 张 NVIDIA A10G，最多 5 轮并以验证集词错误率选优，约 10,000 条测试集 XLS-R 解码用 226 至 263 秒而 Whisper 用 2,939 至 7,825 秒
- **核心超参数与配置**：AdamW 有效批量 16，10% 线性预热，权重衰减 0.01，BF16 混合精度，固定随机种子 42，峰值学习率 Whisper 为 0.00002 而 XLS-R 为 0.0001，2 轮无改善早停
- **推理速度与部署开销**：1 张 NVIDIA A10G 贪心解码，XLS-R 约 3.8 至 4.4 分钟每万条，Whisper 约 0.82 至 2.17 小时每万条，折合 13 至 32 倍速度差，评测含超 30 秒长音频
- **开源产物与协议状态**：本次收到的资源核查结果为 NONE，未确认代码、权重或音频已公开可用，复现依赖原文记录的划分与评测口径
- **附录与补充材料要点**：原文无独立附录证明，正文已给出替换删除插入分解、配对差异区间与未见脚本对照，伦理与许可随音频分发说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.14539v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以 106637 句医生审核英文为源池建成每语 50000 条共 200000 条 546.59 小时语料，含 49980 个四语平行组与 201048 条全量波形审计，覆盖与流程扎实。

- 核心优势：说话人不重叠测试上 Whisper-small 在 Yoruba 与 Pidgin 语 WER 显著低 1.16 与 1.49 个百分点区间不含零，而 XLS-R 在四语 CER 全面更低相对降低 11.2% 至 24.2%，胜负并列无全面领先虚称。

- 核心优势：严格未见脚本子集保留 92.8% 至 96.9% 且 8 系统 WER 变化均小于 0.9 个百分点排序不变，另以单张 A10G 实测 XLS-R 解码快 13 至 32 倍支撑代价分析。

- 主要短板：Igbo 语 WER 高达 40.27% 至 40.68% 且替换占比达 89.1% 至 90.8%，成因未定位到具体词边界或方言变体，构成跨架构集中失效短板。

- 主要短板：结论仅限平台脚本化朗读域，基线为单一种子 42 贪婪解码无外部语言模型重打分，且跨语说话人账户未验证为不同自然人，泛化与方差控制不足。

- 主要短板：正文中无代码权重数据集可验证链接，伦理文件与许可为未来时态表述，独立复现暂时受限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
