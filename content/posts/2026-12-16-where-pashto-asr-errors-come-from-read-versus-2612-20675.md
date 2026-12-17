---
title: "Where Pashto ASR errors come from: read versus unscripted speech, variety, orthography and script"
date: 2026-12-16
draft: false
tags: [语音识别, 评测协议, 口音与方言, 人类参与评测, 统计分析]
categories: [论文速递]
description: "单一词错误率混合五种误差，十一套系统在朗读与自发语音上排名反转，耶字母与转写习惯解释主要差距，脚本检查失效与失控解码带来额外代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.20675"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "朗读排名为何在自发普什图语上反转与误差分源"
paper_digest_original_title: "Where Pashto ASR errors come from: read versus unscripted speech, variety, orthography and script"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.20675v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.20675v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.20675v1.pdf"
paper_digest_version_manifest_sha256: "47cd79e7248ca5c4331e6ad4bbe230fda743fe150967bf72e3fd54acdc5db82b"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"setting","id":"setting.accent-dialect","label":"口音与方言"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"}]
paper_digest_primary_method: "评测协议"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "单一词错误率混合五种误差，十一套系统在朗读与自发语音上排名反转，耶字母与转写习惯解释主要差距，脚本检查失效与失控解码带来额外代价。"
paper_digest_reader_sections: [{"heading":"单一词错误率掩盖的五种普什图语误差来源","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"朗读与自发语料采样与十一套系统的全景对照","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三档归一化与脚本语言检查及说话人层面的不确定度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"无新模型训练条件下的冻结边界与切分推理路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"朗读排名在自发语音上的反转与方言差距的转写成分","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"耶字母折叠上限与盲审拆分及脚本检查失效与失控解码","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署边界与复现前提及选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Hanif Rahman"}]
paper_digest_abstract_sha256: "1572823666528755e36eba5ec58a787039280063d6ef6652c5d1b5826831ee73"
paper_digest_sidecars: {"citation.bib":{"sha256":"e72c8d5d45b9e5ffcd9cc4a216fb6fafe41145014a78765c90389bd9d1d4da01","url":"/audio-research-portal/client/papers/2026-12-16/2612-20675/citation.bib"},"citation.json":{"sha256":"7430cee0fc5ea50887db3a61f3e3f260dd5b04e0d04187c073f5c7d8023ffcce","url":"/audio-research-portal/client/papers/2026-12-16/2612-20675/citation.json"},"citation.ris":{"sha256":"69af8680105b68e00f0aaf1176aa3a0fd47935cbbc0b06a1d566e80b81b3214f","url":"/audio-research-portal/client/papers/2026-12-16/2612-20675/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c9f2e0e031ebae429614b4601529105b8b20be7d8add81c9d1158cc012cf219e","url":"/audio-research-portal/client/papers/2026-12-16/2612-20675/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ba2658793716d31d0e7f6a6df28ec40b86fd2a6321636573c5803c7bb79da4fa"
paper_digest_api_reader_plan_sha256: "94acb40512f249727c4f57e50d360c7495553e39f4bacee2895f51d442c98355"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2eced23c2c3c467ecdee96f2643145dca642b450bd8232b292902d4160932147"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ae34a0b2c245f4f306f45c367fe38d575f67cb79115a9b9735f079ed50920b14"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "42ca7e4c1fb1675d9c170e45f389d73678c13dbd27b40f5bd49d0798c3b2a68a"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8b386187209be1643f43b6361c6a03314bd8280f76563b4a915ba800b6c793cd"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 朗读排名为何在自发普什图语上反转与误差分源

> 英文题目：*[Where Pashto ASR errors come from: read versus unscripted speech, variety, orthography and script](https://arxiv.org/abs/2612.20675v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.0/10 | 技术严谨 8.0/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.5/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Hanif Rahman：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 普什图语已公开识别结果均来自朗读语音或广播新闻，单个词错率混杂多种误差来源。词错率（WER，错误词数占参考词总数比例，越低越好 ↓）无法区分说话风格、说话人变体、参考转写拼写约定、输出是否为普什图语和偶发解码失败。普什图语有五种 yeh 字母，在词尾标记性数格人称但书写并不一致，波斯语或乌尔都语风格输出仍具阿拉伯文字形，常规脚本检查难以识破。朗读基准上的排序能否迁移到自发语音，以及变体差异究竟多大，尚无自发多变体实测。

**核心思路与方法架构：** 本研究不训练新模型，对同一批 11 个系统做冻结推理式诊断评估并按误差来源分解。系统包括 4 个宣称支持普什图语的多语言模型与 7 个普什图语微调，其中 5 个由作者发布、2 个为第三方，所有系统共用同一推理、归一化与评分流程。评估并置 FLEURS 朗读集与 9.3 小时、31 位说话人、覆盖南部、中部和北部三种变体的 Omnilingual 非脚本化问答，除 OmniASR 外其余训练均未见过该语料。长于 30 秒的片段在最后 5 秒窗内选最安静 100 ms 帧切分为至多 30 秒块，贪婪解码后经三级归一化比对，基础级做统一码 NFC 与标签清理并删除数字，变体级映射形近码点，yeh 级合并五个 yeh 字母以量化拼写份额。输出端并行计算语料级 WER 与字错率（CER，字符编辑数占参考字符数比例，越低越好 ↓）、重复截断 WER、脚本保真率与普什图语特有字母召回，全部推理以 float32 在 Apple 硬件上运行，失控解码对该细节敏感。

**关键实验与核心代价：** 主结果剔除 46 段经人工核验转写失配的片段，主排名在保留全部片段时仍成立。以 WER 为指标，SeamlessM4T-v2 在 FLEURS 朗读上落后最强微调 8.7 至 9.0 点，去除含数字参考后差距为 6.6 至 7.1 点仍显著，而在合并自发语音上反超 5.5 至 6.2 点且显著，第三方 BuzzASR-large-v3 对同一作者基线呈现同向反转。在 6 个 held-out 说话人的 240 段 Omnilingual 测试子集上，WER 下 SeamlessM4T-v2 为 27.9，BuzzASR-large-v3 为 28.5，前者低于后者，而在该语料训练的 OmniASR 为 34.0，高于二者，未实现 held-out 超越。最强系统 18% 至 33% 的词替换仅差 yeh 字母，300 项盲审可判部分中约五分之三为词尾语法真错误，约三分之一在参考侧，Southern 参考非标准率远高于 Central。Southern 比 Central 的 WER 高 8.2 至 11.6 点，yeh 折叠后降至 5.5 至 7.4 点，变体仅解释说话人间方差的 10% 至 26%。Whisper large-v3 脚本保真率近乎完美但几乎不写普什图语特有字母，单条失控输出可抬高某系统 FLEURS 的 WER 达 3.2 点，构成最显著的单点代价。

**适用边界与深读导览：** 结论成立前提是剔除 46 条失配转写，其中 40 条为 Southern，阈值取 40% 或 60% 时各系统干净 WER 变动至多 0.6 点，全部保留时 Southern 上升至多 4.5 点而其余测试集至多 0.3 点。保留部分匹配片段时 pashto-asr-v3 的自发增益与 BuzzASR 经 yeh 折叠后领先不再显著，Southern 与 Central 差距扩大约 4 点属转写误差而非识别退化。材料为提示性独白，不含轮替、重叠、电话或广播条件，变体标签沿用发布未核验籍贯，单标注人盲审仅为探索性分解，FLEURS 朗读参考未经逐句听审。后续可对照已发布的假设与标注复核 Southern 转写约定、yeh 拼写折叠与变体差距的联动，以及脚本检查为何放行非普什图语输出。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/ihanif/wav2vec2-xls-r-300m-pashto> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/ihanif/w2v-bert2-pashto-augmented> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/ihanif/ps_base_l1> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单一词错误率掩盖的五种普什图语误差来源

普什图语有数千万使用者，已公开的识别结果几乎都来自朗读或广播新闻，包括 FLEURS 基准、Common Voice 朗读与特许的广播语料。朗读基准在其他语言上已被证明会高估自发说话的表现，但普什图语缺少这类跨风格度量。一个词错误率把不同成因混在一起，无法直接指导改进，因此需要按来源拆分误差并分别给出修复方向。

#### 五类误差与度量分工

原文把误差分为五个来源，分别是说话风格、说话人方言、参考转写的拼写习惯、输出是否为普什图语，以及偶发解码失控。说话风格对应朗读与无稿独白的差异，方言对应南部、北部与中部 3 种标签之间及同一标签内说话人的差异，拼写习惯对应转写员对五个耶字母的不同取舍，语种对应波斯语或乌尔都语风格输出混入同一字符集的情况，失控对应少数重复循环输出拉动语料级数字的情况。

普什图语五个耶字母在词尾标记性、数、格与人称，写错会改变语法意义。转写员自带习惯，识别系统又学到训练转写的习惯，两者不一致即被计为错误。波斯语与乌尔都语同用阿拉伯字符集，单看字符集无法区分语种，因此除字符集符合率外还需检查普什图语特有字母是否出现。失控重复则用重复截断后的词错误率对照呈现，避免以截断值替代标准值。

#### 抽样设计与标题口径

自发材料来自 Omnilingual 语料的普什图语部分，为日常问题的无稿独白，含犹豫、重复与自我修正，但不是多人对话。抽样覆盖训练、验证与测试三个划分，按每位说话人固定种子抽取 40 条，共 1,205 条 9.29 小时 31 人，覆盖南部、北部与中部 3 种标签。除 OmniASR 外其余系统训练时均未见过该语料，因此可直接在全部划分上评测，OmniASR 则只在每种 80 条测试划分上比较。

标题结果剔除 46 条经作者听审确认未记录语音的片段，其中南部 40 条、北部 2 条、中部 1 条与朗读 3 条，南部被剔除者多集中于同一位说话人。核查规则是所有未见过该语料的系统在该条上字符错误率均高于 50%，只要有一套系统偏低即予保留。主要排名在保留全部片段时仍成立，朗读与无稿之间的名次反转结论不受剔除口径影响。

本文贡献是分源度量而非新模型，包括 11 套系统的自发评测与全部假设发布，三档归一化与重复截断及普什图语字母召回与说话人区间和校正检验的代码，错配规则与单听者全量核查表，300 条耶字母替换的盲审标签，以及据此提出的训练与评测建议。微调系统在架构、数据与步数上同时不同，只报联合差异，不做单因素因果断言。

### 朗读与自发语料采样与十一套系统的全景对照

四测试集为 FLEURS 朗读 512 条 1.76 小时，南部自发 405 条 3.17 小时 11 人并标记 40 条，北部自发 400 条 3.05 小时 10 人并标记 2 条，中部自发 400 条 3.06 小时 10 人并标记 1 条。全部音频重采样至 16 kHz。官方测试每品种仅 2 人，为分离人与方言，作者按固定种子从训练、开发与测试三划分中每人抽 40 条并等权处理，一位南部说话人仅 5 条。说话人分析仅用洁净片段不少于 20 条的 29 人。

11 套系统含四个多语模型与七个普什图语微调。多语为 SeamlessM4T-v2 2.3B、MMS-1B 1B、OmniASR-CTC 0.3B 与 Whisper large-v3 1.55B。作者发布的五个微调为 pashto-asr-v3 0.6B、w2v-b2-aug 0.6B、xls-r-300m-ps 0.3B、pashto-asr-base 74M 与 ps_base_l1 74M。另加第三方 BuzzASR-large-v3 1.55B 与 Adnan-small-s2 0.24B。由训练日志恢复的规模约为 w2v-b2-aug 2,730 条、xls-r-300m-ps 2,530 条、pashto-asr-base 2,690 条、pashto-asr-v3 约 3,960 条。除 OmniASR 外均未见过自发语料。

以贯穿的 1 秒输入为例，1 秒 16 kHz 对应 16,000 个采样点。长于 30 s 的语句切为至多 30 s 的块，每一切点落在窗口最后 5 s 内最安静的 100 ms 帧，块转写以空格拼接，不用各家自带长语音切分。解码均为贪婪前向，无束搜索与反向采样。Whisper 族给普什图语标记与转写任务，单块新词上限 444 即解码器 448 减提示词，仅在循环时起约束。MMS 无南部与北部适配器而用通用 pus，SeamlessM4T-v2 仅有 pbt 码而全品种给 pbt，CTC 系统忽略语码。帧率与隐层维度等原文未披露，不做猜测。

训练与推理方向在此是分离的，本文无模型训练阶段，所有参数冻结推理，无检索与融合。词错误率与字符错误率为语料级合并，即总编辑操作除以总参考词数或字数，不是先算每句再做宏平均。说话人分析则先算每位说话人词错误率，再分解方差并以说话人为簇重抽区间。OmniASR 因见过本语料而排除于全部显著性检验，仅在 240 条共享测试块上对照。

### 三档归一化与脚本语言检查及说话人层面的不确定度

参考与假设经同一归一化器三档处理，每档累加。基础档做统一码 NFC，括号标签连同拼错如 hestation 转空格，删零宽连接符，删阿拉伯变音与延长符，数字转空格，标点符号转空格，拉丁字母小写并合并空白。标题数字均为该档。数字变空格使含数词的 72 条 FLEURS 与 14 条自发参考无法计分，写出词形反而计插入。

变体档把形近但码点分属阿拉伯语、波斯语与乌尔都语的字符映射为普什图字母，对除 Whisper large-v3 外所有系统影响至多 0.1 个百分点，对该系统为 0.7 个百分点，说明误差在真普什图字母选择而非码点。耶字母档把五个耶字母合并为一，会抹除标准语的语法信息，仅用于度量拼写上限，绝不作为报告级。术语上，对数几率与干扰参数等本文未用，价值评估模型等亦未用。

度量均为比率型变量，结果去向是选型与误差归因，不驱动梯度更新。词错误率与字符错误率用总编辑除以总数，另报替换、删除与插入率。重复截断词错误率把连复超过 3 次的词截为 3 次，相等为 3 次时不截断，仅显示对少数失控的依赖。脚本保真率为可数输出字符中属阿拉伯字符集的占比，数字忽略。普什图字母召回为参考含特定字母时输出亦含的占比，集合不含日常常写作波斯形的普什图卡夫，另报含乌尔都独有字母的输出占比。

不确定度用 95% 分位区间，自助 1,000 次。自发以说话人为簇，因同人片段不独立，朗读以句子为簇，因 287 句中 175 句被多人朗读。检验用 2,000 次，同集配对重抽同一簇，跨集独立重抽，取分布差值双尾 2 倍小尾。分三族做 Holm 校正，分别为 35 对系统、10 组朗读对自发、30 组方言对。2,000 次下最小可达 0.0005，校正后下限约 0.018，只报 pHolm ＜ 0.05 是否显著。转写错配规则为所有未见过本语料且参评数至少为 3 的系统在该句字符错误率都高于 50% 才标记，任一系统小于或等于 50% 即保留，阈值取 40% 或 60% 时任系统任集变化至多 0.6 个百分点。

### 无新模型训练条件下的冻结边界与切分推理路径

本文明确无模型训练阶段，七个微调均按发布状态评价，不再训练，相同推理与评分适用于全部系统。五个作者微调与两个第三方微调在架构、训练数据与训练时长上同时不同，差异只描述发布状态的联合差异。旧预印本曾把 w2v-b2-aug 的小跨域损失归于增广，但 pashto-asr-v3 还多用 Common Voice 17 与近 2 倍步数，无法隔离增广，本文撤回该断言。两者在 FLEURS 差 0.3 个百分点不显著，合并自发差 0.7 个百分点。

参数冻结边界是全部冻结推理。语言设置为 Whisper 族给普什图语标记与转写任务，最旧的 pashto-asr-base 由分词器重建映射，Adnan-small-s2 沿用未改的 Whisper small 分词器。SeamlessM4T-v2 目标语为 pbt，MMS-1B 用 pus，OmniASR-CTC 忽略语码，W2V-BERT 2.0 与 XLS-R 为单语模型无语码。除 SeamlessM4T-v2 单码外，无系统获得品种信息，若偏袒应利好南部，但其南部词错误率反而最高。

部署路径为分块前向贪婪，无前瞻窗口与缓存细节披露。全部推理在单台 Apple M4 Pro 48 GB 经 Metal 后端以 float32 运行，禁用融合注意力而用普通实现，两者计算同一函数。变长输入下融合路径每句泄漏约 0.2 GB 显存，数百句即耗尽。处理速度为 OmniASR 约 0.02 倍实时至 BuzzASR-large-v3 约 0.34 倍实时，全系统约 15 小时。数值细节影响失控句，旧半精度他机跑 ps_base_l1 为 59.0%，本轮为 64.2%。

说话人标识按品种内编号，跨品种同号未必同一人，spk21 在三品种训练划分同现，无法确认是一人还是 3 人。每段为单人回答问题的独白，无轮替与重叠，标注只需说明该段是谁在说话，不存在多人同时说话的分离问题。检索与融合在此不存在，宏平均仅用于说话人方差分解，语料词错误率始终为按样本合并的微平均，两者分母不同不可混用。

### 朗读排名在自发语音上的反转与方言差距的转写成分

评测协议公平性前提是相同输入、相同切分、相同贪婪解码与相同三档评分，标题数字剔除 46 条错配并用洁净子集计算。FLEURS 对八套系统为域内，含六个微调与按文档含 FLEURS 的 MMS-1B 及 OmniASR，SeamlessM4T-v2 是否用过未披露。区间在自发侧重抽说话人，在朗读侧重抽句子，避免把同人相关片段当独立样本。本文无人工听测的平均意见分与成对比较，只有客观错误率与盲拼写审核，缺听感证据须明示。

#### 朗读与自发排名反转

FLEURS 上两个 W2V-BERT 2.0 微调最好，分别为 34.6% 与 34.9%，SeamlessM4T-v2 为 43.6% 区间为 41.6% 至 45.9%，字符错误率为 21.1%。三个自发品种上 SeamlessM4T-v2 分别为南部 31.3%、北部 22.8% 与中部 19.7%，第三方 BuzzASR-large-v3 分别为 31.5%、25.8% 与 22.1% 紧随，Whisper large-v3 各集均高于 80%。字符错误率排序与词错误率不一致，SeamlessM4T-v2 在 FLEURS 字符错误率差于 OmniASR 与 xls-r-300m-ps，但在 240 条共享块上词错误率最低而字符错误率更高，说明其词错偏离更多字符。

按原文算一步，以 SeamlessM4T-v2 为例，FLEURS 词错误率 43.6%，合并自发 24.6%，变化为 24.6% 减 43.6% 等于 −18.9 个百分点，负号表示自发更低，变量为语料级比率，结果去向是跨域迁移方向而非梯度。BuzzASR-large-v3 为 −10.7 个百分点，pashto-asr-v3 为 −4.7 个百分点且在保留部分匹配片段时不再显著，xls-r-300m-ps 为 ＋11.3 个百分点，pashto-asr-base 为 ＋6.1 个百分点，其余四套校正后不显著。两类语料在内容、录音与转写习惯上亦不同，故为迁移差异而非单纯自发效应。百分点是算术差，不是相对百分比，不可跨量纲相减。

下段导读对照朗读圆点与自发方块的位置与连线样式，重点看顶行左移长度、中部虚线不显著行与底行极右点，有例外不得称全面高于。

![原论文 Figure 2：WER on FLEURS (circles) and on pooled unscripted speech (squares) for each system, ordered by…](/audio-research-portal/images/papers/2612.20675/figure-1-aa8f6882c5ce7572.png)

*论文图 1：朗读与合并自发语音词错误率对照，圆点为朗读，方块为自发，数字为变化量（原论文 Figure 2）。*

该图横轴为词错误率百分比，纵轴按自发词错误率排序，浅圆为 FLEURS 朗读，深方为合并自发，实线为校正后显著，虚线加 n.s. 为不显著。顶行 SeamlessM4T-v2 实线最长，标注 −18.9。xls-r-300m-ps 与 pashto-asr-base 向右，分别标注 ＋11.3 与 ＋6.1。中部 w2v-b2-aug −3.7 n.s.、MMS-1B −1.2 n.s.、Adnan-small-s2 ＋4.5 n.s. 与 ps_base_l1 −6.8 n.s. 为虚线。底行 Whisper large-v3 虽标注 −8.5 但仍在约 81.0% 至 89.5% 极右，其变化因输出非普什图语而少有意义。配对差显示 SeamlessM4T-v2 对 pashto-asr-v3 在朗读为 ＋8.7 而自发为 −5.5，对 w2v-b2-aug 为 ＋9.0 而 −6.2，去含数词引用后缺口 6.6 与 7.1 仍显著，按朗读选型会为自发选错。

#### 方言差距与说话人方差

基础归一化下九个输出普什图语的系统均南部最高，例外是 pashto-asr-base。四强南部减中部分别为 SeamlessM4T-v2 ＋11.6、BuzzASR-large-v3 ＋9.4、pashto-asr-v3 ＋8.2 与 w2v-b2-aug ＋8.9 个百分点，该四组与 Adnan-small-s2 在校正后显著，南部减北部与北部减中部无显著。耶字母折叠后差距降至 5.5 至 7.4，仅 w2v-b2-aug 仍显著。仅折叠词尾去 36% 至 51%，多于全折叠的 25% 至 39%，因词内折叠更降低中部。盲审中南部 47.2% 在参考侧而中部仅 14.7%，参考拼写非标准南部 38.7% 而中部 5.3% 约 7 倍，支持转写习惯差异，未证南部更难识别。

说话人差异大于方言差异，品种解释每人词错误率方差的 10% 至 26%，即 \(\eta^{2}\) 为 0.10 至 0.26，余量在同品种内。单品种内最佳与最差说话人差 15.2 至 42.5 个百分点，含录音与转写差异，非纯声学。官方每品种 2 人会把个人差误作方言差，需数十人与说话人重抽区间，语句级区间会低估不确定度。OmniASR 在 240 条共享测试块上为 34.0%，落后 SeamlessM4T-v2 6.1 个百分点并落后两 W2V-BERT 约 4 个百分点，见过训练划分仍未胜留出说话人。

下表为盲审中词尾与词内替换的精简表，仅示 2 行 6 列，原文完整 Table 8 本精简表未列出其余测试集与系统分行。

| Word-final | 188 | 65.4 [58.3, 72.8] | 34.0 [26.7, 41.2] | 0.5 [0.0, 1.6] | – |
| --- | --- | --- | --- | --- | --- |
| Word-internal | 91 | 54.9 [44.4, 65.2] | 35.2 [25.0, 45.6] | 9.9 [4.3, 16.7] | – |

该精简表显示词尾 188 条中 65.4% 区间为 58.3% 至 72.8% 为真错，34.0% 区间为 26.7% 至 41.2% 在参考侧，两可仅 0.5%。词内 91 条中真错 54.9%，参考侧 35.2%，两可 9.9%。词尾真错更高而两可极低，词内自由变体更高，但两类约三分之一在参考侧，说明折叠上限高估了可修正部分，分母均为该类替换数而非参考总词数。

### 耶字母折叠上限与盲审拆分及脚本检查失效与失控解码

#### 耶字母上限与盲审拆分

合并五个耶字母使各系统各集降低 3.8 至 9.5 个百分点，例外是 OmniASR 在中部仅 3.1 个百分点。四强中仅耶字母不同的词替换占全部词替换的 18% 至 33%，pashto-asr-v3 在 FLEURS 为 21.7%，自发为 28.5% 至 30.8%。高频为词内 ې 对 ی 与词尾 ي、ی 与 ې，词尾占四强耶字母替换的 35% 至 79%，南部高于中部，对应词尾后缀混淆。非普什图形近码点折叠至多 0.1 个百分点，证误差在真字母选择。

词尾分布上南部参考以 ی 结尾的耶尾词占 28.5%，而 FLEURS、北部与中部分别为 11.7% 至 15.3%。最强系统各集输出分布相近，SeamlessM4T-v2 以 ی 结尾占 11.6% 至 13.0%。Whisper large-v3 词尾全为 ی 的波斯习惯。FLEURS 拉丁词 88 占 13,076，自发仅 3 个，可忽略。系统学到一种习惯而在另一习惯的转写上被计错，即使听对也被判错。

300 条盲审剔除 21 条两不匹配或无法判断，余 279 条。62.0% 区间为 56.1% 至 67.9% 为真错，即参考拼写合音而系统写错结尾，34.4% 区间为 28.6% 至 40.4% 在参考侧，3.6% 两可。分系统看 SeamlessM4T-v2 参考侧 57.8%，MMS-1B 参考侧 20.3%，两 W2V-BERT 约三分之一，与其拼写最标准一致。分测试集看中部真错 80.0% 而南部仅 51.4%，参考非标准南部 38.7% 而中部 5.3%。重复 20 条自洽 16 条，\(\kappa\) 为 0.64。按各自比例折算，非识别差约 1.6 至 5.0 个百分点，远小于折叠去掉的 3.8 至 9.5 个百分点。

下段导读四个子图横轴均为词错误率百分比，蓝色为折叠后剩余，橙色斜线为仅耶字母部分，重点看顶行与底行长度及南部与中部差异。

![原论文 Figure 3：Each bar is a system’s WER.](/audio-research-portal/images/papers/2612.20675/figure-2-46c15e9fc275914a.png)

*论文图 2：四测试集上各系统词错误率中仅耶字母拼写部分的堆叠条形对照（原论文 Figure 3）。*

该图四个子图分别为 FLEURS、Southern、Northern 与 Central，纵轴同为十余系统自上而下按自发优劣排列。顶行四强蓝色条最短但橙色斜线清晰，底行 Whisper large-v3 蓝色条最长而橙色相对小。同一系统在 Central 子图最短，在 Southern 子图更长，斜线在各子图均存在，无系统能消除。多因素同变下只报联合差异，不把同一增量重复归因于增广或数据。

#### 脚本保真失效与失控解码

所有系统脚本保真率均高于 99.6%，Whisper large-v3 为 100.0% 但普什图字母召回仅 0.4% 至 4.8%，其余系统均不低于 99.2%。其含乌尔都独有字母的输出占 21.2% 至 41.0%，其余至多 0.8%。这与其文档 63 小时普什图语音配英译而无普什图转写的训练说明一致，请求转写时回退亲属语言正字法。字母法为库存启发式，只证非普什图正字法，不鉴定具体语种，需文本语种标识符。两者须并报。

下段导读左右子图横轴均为百分比，左为脚本保真率，右为普什图字母召回率，须线为四集范围，重点看橙条在左右的反差。

![原论文 Figure 5：Script fidelity rate (left) and Pashto-letter recall (right), mean over the four test sets with…](/audio-research-portal/images/papers/2612.20675/figure-3-99d585aa5ead02c1.png)

*论文图 3：四测试集平均脚本保真率与普什图字母召回率对照，须线为跨集范围（原论文 Figure 5）。*

该图左子图所有蓝色条与 Whisper large-v3 橙条均近 100%，标注 100.0%，右子图其余蓝色条仍近 100%，唯 Whisper large-v3 橙条近零约 2.4% 并带须线。左右并置证明单看脚本会通过波斯与乌尔都风格拼写，须加普什图特定字母检查。该检查取参考含特定字母的语句为分母，输出亦含为分子，与语料级词错误率分母不同。

失控定义为输出长于 2 倍参考加 10 词，相等时不计。ps_base_l1 有 16 句，pashto-asr-base 有 12 句，另四个序列到序列系统各 3 或 4 句，CTC 系统为零。截断把连复超过 3 次截为 3 次，两 base 系统降低 1.7 至 3.8 个百分点，其余至多 0.3 个百分点。FLEURS 单句多 416 词推动 ps_base_l1 词错误率 3.2 个百分点，去 5 最差句从 64.2% 降至 59.9%。失控句依赖数值细节，他机半精度旧跑为 59.0%，评估须设输出长帽并并报失控数与截断值。

### 部署边界与复现前提及选型建议

语种与场景边界是提示性独白，含犹豫与修正但无轮替、重叠、电话信道与广播条件，不描述对话或广播普什图语。朗读对自发比较还混入内容、录音与转写习惯差异，只描述 FLEURS 分数向自发的迁移，不做自发净效应因果。FLEURS 参考为提示句而非实说，误读、重复与自纠会计入系统。每句取最佳系统时中位词错误率 FLEURS 为 26.7%，去含数词后 25.0%，而自发北部与中部均为 14.6%，难词与朗读错为可能二因，未随机抽审。

说话人与品种上每品种约十人，标签沿用发布无籍贯，spk21 三品种同现无法确认是一人还是 3 人，品种断言相应收窄。正字法上折叠仅为上限，盲审为作者单人母语者盲听，A 与 B 随机不知何为参考，自洽 16 对 20，\(\kappa\) 为 0.64，样本取自系统犯错子集而非全部耶字母，需第二标注人与统一规范参考。错配阈值高于 50% 为先看最差者后定，40% 或 60% 至多 0.6 个百分点但阈下残留可能，单听者核查，保留部分匹配时 pashto-asr-v3 自发改善与 BuzzASR-large-v3 折叠后领先不再显著。

系统上微调三因素同变无单因素因果，三系统训练数据仅凭日志与作者记录，第三方凭模型卡未提 Omnilingual，SeamlessM4T-v2 未按数据集披露，MMS 仅语料级披露，两者发布早约两年而假定未见。语言检查为字母库存启发式，不鉴定语种。归一化删数字使 86 条参考不可评，FLEURS 占 72 条，自发占 14 条，对 SeamlessM4T-v2 抬升更多，去数字对照见原文。推理为苹果硬件 float32，失控依赖数值，他机差数点。

复现前提分三事，代码、权重与可直接运行须分别核对。原文称假设、标注与代码及错配表已发布于指定数据集页，本轮仅收到 3 条第三方模型链接且可达，只证明文中提及，不证明作者已开源。建议为按目标语音选自发评测并剔除错配，重视词尾语法结尾训练与误差分析，统一并核查耶拼写且并报折叠上限，脚本与语言检查并报，多说话人加说话人区间，并报失控数与截断值，模型卡写明训练与评测数据。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：全部音频重采样至 16 kHz，长于 30 s 的语句切为至多 30 s 的块，切点为最后 5 s 内最安静的 100 ms 帧，块转写以空格拼接，Whisper 族单块新词上限为 444，解码器上限 448 减提示词，仅约束循环输出。
- **训练与评测数据**：评测为 FLEURS 普什图语测试 512 条 1.76 小时与 Omnilingual 自发 1,205 条 9.29 小时 31 位说话人，其中南部 405 条 3.17 小时 11 人，北部 400 条 3.05 小时 10 人，中部 400 条 3.06 小时 10 人，标题结果剔除 46 条错配，微调训练量由日志恢复约 2,530 至 3,960 条。
- **算力与训练耗时**：推理在单台 Apple M4 Pro 48 GB 经 Metal 后端以 float32 运行，禁用融合注意力后 plain 实现函数等价，处理速度为 0.02 至 0.34 倍实时，全系统约 15 小时，微调阶段训练硬件原文未披露。
- **核心超参数与配置**：无新模型训练，全部贪婪解码无束搜索，Whisper 族用普什图语标记与转写任务，MMS 用通用 pus 适配器，SeamlessM4T-v2 仅 pbt 码，显著性以说话人或句子为簇自助 1,000 次求区间与 2,000 次检验，三族 Holm 校正后以 pHolm ＜ 0.05 为显著。
- **推理速度与部署开销**：OmniASR 约 0.02 倍实时，BuzzASR-large-v3 约 0.34 倍实时，变长输入下融合注意力每句泄漏约 0.2 GB 显存，重复截断为连复超过 3 次截为 3 次，失控定义为输出长于 2 倍参考加 10 词，单句可推动语料 WER 达 3.2 个百分点。
- **开源产物与协议状态**：原文称十一套系统的逐句假设、采样表、错配表、耶字母盲审标签与评分作图代码已发布于指定数据集页，本轮资源清单仅收到三条第三方模型链接且状态为 200 可达，只证明文中提及该链接，代码是否开源、权重能否下载、系统能否直接运行三事须按原文模型卡与环境文件逐项核对。
- **附录与补充材料要点**：所见附录含阈值 40% 与 60% 的洁净 WER 对照、保留全部片段的 WER 对照、去数字引用的主对照、正字法分系统区间、说话人方差与逐说话人 WER、旧预印本 FLEURS 复现差与归一化器分步实现，未见附录外新增训练细节。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.20675v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SeamlessM4T-v2 在 FLEURS 落后最强微调 8.7 至 9.0 点而在合并自发语音反超 5.5 至 6.2 点且均显著，第三方 BuzzASR-large-v3 呈现同向反转。

- 核心优势：最强系统 18% 至 33% 词替换仅差 yeh 字母，279 项可判盲审中真错误 62.0% 参考侧 34.4% 并报告置信区间，量化拼写份额。

- 核心优势：11 系统共用统一分块贪婪解码与三级归一化评分，以说话人为簇自助并经 Holm 校正，OmniASR 仅在 240 段 held-out 子集同条件比较以防泄漏。

- 主要短板：300 项 yeh 盲审为作者单标注人且 Cohenκ 仅 0.64，属探索性分解，听测协议稳健性不足。

- 主要短板：材料仅为提示性独白不含轮替重叠电话广播条件，变体标签沿用发布未核验籍贯，FLEURS 参考未经逐句听审。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
