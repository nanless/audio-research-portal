---
title: "FuzhouBench: A Benchmark for Eastern Min Chinese with Tone Sandhi Annotations"
date: 2026-11-30
draft: false
description: "针对闽东方言缺乏公开评测的问题，论文发布首个含变调标注与配套音频的福州话基准并定义注音、变调与检索三任务，显示大模型零样本注音低于 3% 而符号规则与两阶段重排可部分恢复，代价是长词、口语分布与说话人覆盖仍受限。"
tags: ["基准测试", "数据集", "LoRA", "规则与词典方法", "字素到音素转换"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "福州话首个公开基准：注音、变调与释义检索"
paper_digest_original_title: "FuzhouBench: A Benchmark for Eastern Min Chinese with Tone Sandhi Annotations"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.618"
paper_digest_workbench_source_sha256: "a1c7ace5dfa6ed314b0f831530ce47b9b305a83ec10d19109de7fd8adf553f3a"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.618/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.618.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "字素到音素转换"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对闽东方言缺乏公开评测的问题，论文发布首个含变调标注与配套音频的福州话基准并定义注音、变调与检索三任务，显示大模型零样本注音低于 3% 而符号规则与两阶段重排可部分恢复，代价是长词、口语分布与说话人覆盖仍受限。"
paper_digest_reader_sections: [{"heading":"福州话的谱系位置与四类结构性难题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"数据全貌与版本构成：词条、注音、音频的覆盖关系","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"星形数据模式与音频形态约束","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三任务定义与两阶段检索执行路径","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"零样本注音失效与符号规则的稳胜","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"检索分布偏移、编码器选择与人工复现","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、复现清单与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["SeeDict Team"],"name":"Xiaocan Li"},{"affiliations":["SeeDict Team, Tsinghua Fuzhou School"],"name":"Haoyu Lin"}]
paper_digest_abstract_sha256: "fc99076fb30a6dc5aa6c28c46972fc12f242c57d344bc6e40dded6f9982b48dc"
paper_digest_sidecars: {"citation.bib":{"sha256":"e18cb6b1a9a73e91b6b1112d943903cd662f6424245793a6fba4cebe3f837699","url":"/audio-research-portal/client/papers/2026-11-30/conference-56ef4ee7aa7e56b1902bb642/citation.bib"},"citation.json":{"sha256":"5c66622723067a0c5000308d58095ab9fa6fab6c5da3a77d38d8909095474d0e","url":"/audio-research-portal/client/papers/2026-11-30/conference-56ef4ee7aa7e56b1902bb642/citation.json"},"citation.ris":{"sha256":"17a4047b86b4475a9d992644642b5a237cdc9fe1f42b6abb7f37a8be52616c59","url":"/audio-research-portal/client/papers/2026-11-30/conference-56ef4ee7aa7e56b1902bb642/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a8da6ec7f2be6e43ab24cc940baf55f7410b1ec21d0664eaf2885cb08799da94","url":"/audio-research-portal/client/papers/2026-11-30/conference-56ef4ee7aa7e56b1902bb642/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.618"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.618"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.618"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.618/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.618.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "3acdf872fd4224f033303397f0d0c1277bd9b72fefd65f026d1de8b205aafb8b"
paper_digest_api_reader_plan_sha256: "18344b8a9dbb8b7b0e619c38c19d780aa599ca8e2226adfb7d8b9262437eb621"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6b24c3624fda19e9191c315598fcae96942eccacc290df46f4e84be6c4e2e968"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "59a8448ab66e00b7b230eb5cb98a3801c8c314de83f6d7df69c8b973bb1062e9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4002e342035d03240eecef5c202f2a68121475c3e098e4862aa2f52fa23f2437"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "90963f5de5b4ebc7ad3b8da12de3095a8e0f978e7abbfefaf3a0f85f22c3570d"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"task","id":"task.grapheme-to-phoneme","label":"字素到音素转换"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 福州话首个公开基准：注音、变调与释义检索

> 英文题目：*FuzhouBench: A Benchmark for Eastern Min Chinese with Tone Sandhi Annotations*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.618`
> DOI：`10.18653/v1/2026.emnlp-main.618`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.618/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.618.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[字素到音素转换](/audio-research-portal/papers/?concept=task.grapheme-to-phoneme)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 5.2/10 | 开源 8.0/10 | 可复现 6.0/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Xiaocan Li：SeeDict Team
- Haoyu Lin：SeeDict Team, Tsinghua Fuzhou School

## 📌 核心摘要

**问题与瓶颈：** 闽东语福州话约有 1,000 万使用者，在主流自然语言处理评测中长期缺席，其音系与词汇和普通话差异显著。论文归纳四个结构难点：非末音节声调由后一音节本调决定的变调系统，非末位置的声母同化，常用字中高达 45% 具 2 种以上声段读音的文白异读，以及锅、筷子、屋、站、蛋等日常词完全另用闽东方言语素的词汇分歧。现有大模型沿普通话拼音先验生成，难以产出合法的榕拼音节，且词典原文查询与口语查询的词汇错位使词面匹配检索失效。

**核心思路与方法架构：** 核心洞察是把词典中可验证的本调与变调对应关系显式存表并用符号规则锁定音系，再用混合检索桥接词面错位，而不让大模型凭普通话先验猜测榕拼。资源层负责对齐底座，以社区词典 SeeDict 为基础整理 22,890 个词条、51,505 条榕拼读音、11,276 条变调标注与 5,160 条释义，另附 3.06 小时双人词典式音频仅作发音参照而不进入三项纯文本任务评测。音系层负责条件改写，输入汉字先经词表映射得到本调榕拼，再查从 8,072 条训练池计数学习的 62 组前后字声调对照表改写非末音节声调并兼顾韵母交替与声母同化，未见上下文回退至单声调众数规则，双字词 houk24 ziu55 到 huk21 ziu55 即为声调加韵母变化实例。检索与评测层负责分工验证，字素到音素与变调预测用冻结参数贪心解码评测 Qwen3 系列与 gpt-5.4-mini，仅 Qwen3-1.7B 低秩适配更新 17.4M 参数作域内上限，定义检索则以 BM25 字符加 2 元切分与 326M 参数 bge-large-zh-v1.5 向量并行打分，经倒数融合选出 50 个候选再由 568M 参数交叉编码器重排至前 10，从而分别直击变调条件依赖与口语词汇错位根因。

**关键实验与核心代价：** 在 500 词分层字素到音素测试集（1 至 4 字各 125 词，种子 42）上，词级准确率指标下 Qwen3-1.7B 低秩微调达 17.20%，高于同集最强少样本基线 gpt-5.4-mini 的 2.40%，对应音节准确率 43.06% 与声调准确率 61.85%，证明可学但远未饱和。在 8,880 条原文查询与 11,225 条口语化查询的定义检索评测中，MRR 指标下 BM25 从 0.799 跌至 0.372，低于同期向量检索的 0.684，而倒数融合基线经交叉编码器重排从 0.560 升至 0.716，收复大部分领域内差距。代价集中在长度泛化上，二音调规则在双音节词为 45.97% 但三音节词仅 1.89%、四音节以上为 0%，长词变调扩展仍是开放问题。

**适用边界与深读导览：** 结论成立前提是城市福州音为主的词典词与短语、纯文本评测与种子 42 的固定抽样，未覆盖连江、长乐、罗源等次方言连续语流、跨说话人变调与实时部署。口语查询多由大模型改写，自然度低于人工撰写，200 条人工池仅作复制验证，音频亦未进入任务评测。想深究星型表连接与覆盖率计算可看方法概述和数据统计，想核对符号表与检索管线增益可看实验结果两表及相邻分析，想复现低秩适配与重排配置可看附录细节与局限讨论。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Nang-muoi-sing/FuzhouBench> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

- 数据相关资源：<https://github.com/Nang-muoi-sing/FuzhouBench> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 福州话的谱系位置与四类结构性难题

福州话是闽东代表方言，国际代码为 cdo，使用人口约 10,000,000 人，集中于福州市及东南亚与北美侨居社区。与普通话约 1,400,000,000 人、闽南话约 50,000,000 人、粤语约 85,000,000 人相比，其规模偏小。论文指出主要会议此前未以闽东为主题，粤语已有 Yue-Benchmark 等资源，闽南已有歌仔戏合成与码混语料，而吴语、客家话、湘语及闽北等仍缺乏公开资源，语言多样性覆盖极不均衡。

论文提炼 4 类结构差异。其一为变调系统，非末音节声调随后续音节本调改变，映射约 60 种本调与后字组合，普通话仅有上声变调一条主规则。其二为声母类化，非末位置的 s、d、g 受前字影响变为 l、l 与零声母，普通话与多数闽南话均无此现象。其三为文白异读，2,893 个复词用字中 18% 具两种以上声韵读法，高频 515 字中升至 45% 。其四为词汇分歧，锅、筷子、屋、站、蛋等日常词另选语素，与普通话无共同汉字，直接导致字面检索失效。

为理解为何现有普通话模型难以直接迁移，请先看语系树状示意。图中自顶向下展示汉语分支与闽语内部分支，黄色高亮节点为本次目标，左右并列节点用于对照普通话、粤语与闽南话的位置。请沿顶层向下追踪闽语分支，再横向比较各分支是否互通，据此建立后续数据与任务的定位框架。

[![原论文 Figure 1：Position of Fuzhou Eastern Min within Sinitic.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d87b1f4f293c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d87b1f4f293c/figure-1.png)

*论文图 1：汉语语系树，黄色高亮闽东福州目标节点（原论文 Figure 1）。*

像素显示顶层为汉语，上层分出普通话、吴语、粤语与闽语 4 个方框，闽语再分出闽南、闽东福州、闽北与莆仙 4 个子节点。闽东福州节点以浅黄填充并加粗边框，其余节点均为白底。图注明确省略客家话、赣语、湘语及更细分枝，仅用于定位福州相对普通话、粤语与闽内其他分支的位置。原文强调闽内各分支彼此及与汉语其他分支均不能互通，目标节点即为黄色高亮处，不存在其他高亮或并列目标。

### 数据全貌与版本构成：词条、注音、音频的覆盖关系

数据底座为志愿者长期维护的在线福州话词典，整合当代词条、冯爱珍与李荣 1998 年福州方言词典所整理的冯表，以及戚林八音韵书范畴标签。v1.0 共 22,890 个词条，对应 51,505 条注音行，平均每词约 2.25 行，含本调、变调、文白与地域变体。11,276 条具显式变调标注，5,160 条具释义，3.06 小时词典式音频来自 2 名母语者，为文本任务提供发音参照而非评测模态。

覆盖深度决定 3 个任务的可训练性与评测口径。下表统计 22,890 个词条中有多少同时拥有注音、变调标注、释义与可对齐音频，百分比以词条总数为分母。其中注音覆盖近全量，音频经注音字符串精确匹配关联，变调与释义覆盖不足一半，直接限定变调预测与检索的监督规模。

| Coverage | Count | % |
| --- | --- | --- |
| Words with Yngping reading | 22,883 | 99.97 |
| Words with Feng sandhi annotation | 11,170 | 48.80 |
| Words with explanation | 4,359 | 19.04 |
| Words with audio (Yngping match) | 17,180 | 75.05 |

数据显示 22,883 个词条具注音读法，占比 99.97% ，支撑全词表字形转注音训练。具冯式变调标注者为 11,170 个，占比 48.80% ，可构成约 11,000 对本调与变调真值。具释义者为 4,359 个，占比 19.04% ，检索语料即源于此。经注音匹配具音频者为 17,180 个，占比 75.05% ，其余词条仅有文本而无对应录音，跨资源缺失在建模时须明确处理。

为直观把握词长、时长、声调与覆盖 4 个维度的分布，请看四联柱状与直方示意。左上按汉字字数统计词条，右上统计 10,652 个片段时长并标出中位数，左下按本调统计音频片段数，右下按资源类型统计词条占比。请先比较单字与双字词条高度，再观察时长峰形是否窄而对称，最后核对声调柱高低排序。

[![原论文 Figure 2：FuzhouBench v1.0 composition.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d87b1f4f293c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d87b1f4f293c/figure-2.png)

*论文图 2：四联分布：词长、时长、声调与跨资源覆盖（原论文 Figure 2）。*

像素显示左上单字 11,156 个、双字 8,034 个、三字 2,844 个、四字及以上 625 个，以单双音节为主。右上时长集中于 0.70 s 至 1.50 s ，中位线标为 1.02 s ，样本数为 10,652 个，呈词典式短语而非连续叙述语音特征。左下 55 为 4,914 个、53 为 4,047 个、33 为 2,850 个、21 为 3,322 个，其余 24、242、213、5 与 0 依次递减，中性 0 仅 134 个。右下注音 100.0% 、音频 75.10% 、变调 48.80% 、释义 19.00% ，与前表计数一致。

### 星形数据模式与音频形态约束

10 张资源表以词条表为中心构成星形结构，外围表经词条编号关联，仅注音到音频为间接关联。这种设计源于录制先于注音编号定版，只能以注音字符串精确匹配。理解主键与外键走向，是复现统计与划分训练测试集的前提，也决定音频覆盖率按词条去重计数的口径。

请看星形结构示意，左侧黄色节点为中心词条表，右侧并列节点为各资源表，线条表示关联键。注意最下方注音到音频的横向连线与其他放射线方向不同，该差异即为间接匹配的视觉线索。请先数清外围节点个数，再定位音频节点与中心节点的连接路径。

[![原论文 Figure 3：Star-schema view of the ten resource tables (row counts in parentheses; the “Audio” node…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d87b1f4f293c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d87b1f4f293c/figure-3.png)

*论文图 3：星形数据模式，中心词条表关联九张资源表（原论文 Figure 3）。*

像素显示左侧中心为 22,890 ，右侧自上而下为 121 、1,059 、27,871 、9,811 、11,512 、11,276 、5,160 、51,505 ，最右音频为 10,659 。全部放射边均自中心发出，仅注音至音频为横向单边，注音字符串匹配而非编号关联。社区投稿两表为已审与待审队列，验证后才并入主表，70.60% 变调对子本调与变调面不同。

音频形态直接约束语音研究的可用方式。下表按说话人拆分文件数、时长与声道，采样率混有 48 kHz 的 9,129 个文件与 44.10 kHz 的 1,523 个文件，中位时长为 1.02 s ，99 分位为 1.42 s 。任务时统一重采样至 24 kHz 单声道并做语音活动检测裁剪，原始文件保留混合规格。

| Speaker | Files | Hours | Channel |
| --- | --- | --- | --- |
| Speaker 1 | 7,405 | 2.13 | mono |
| Speaker 2 | 3,247 | 0.94 | stereo |
| Total | 10,652 | 3.06 | mixed |

数据显示说话人 1 贡献 7,405 个文件、2.13 小时、单声道，说话人 2 贡献 3,247 个文件、0.94 小时、立体声，合计 10,652 个文件、3.06 小时、混合声道。说话人 2 几乎只读单字本调，跨说话人变调与合成分析受此限制。另有 4 个文件峰值幅度达 0.999 已标记为疑似削波，中位静音比为 53% ，声学任务前必须裁剪静音。

### 三任务定义与两阶段检索执行路径

3 个任务均为纯文本，音频不进入评分。字形转注音给定汉字或复词预测 Yngping，500 词分层抽样按字长各 125 个，种子为 42 ，指标为整词、音节与声调 3 级准确率。变调预测给定多音节本调注音预测变调，11,276 条冯式对子中留 500 个多音节样本测试，余 8,072 个为训练池。释义检索给定口语普通话查询，在 22,883 个有注音词条中排序，以命中率与平均倒数排名计分。

为理解口语查询为何需要两阶段流程，请看检索流程示意。顶部为查询输入，中部分叉为稀疏与稠密两路，下部经融合形成候选池再做联合打分。请沿箭头自上而下追踪数据走向，重点观察第一阶段如何从 22,883 个词条缩至 50 个候选，第二阶段如何从 50 个缩至前 10 个结果。

[![原论文 Figure 4：Two-stage retrieval pipeline used for Task 3 Definition Retrieval.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d87b1f4f293c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/d87b1f4f293c/figure-4.png)

*论文图 4：两阶段检索流程：稀疏稠密融合后交叉编码重排（原论文 Figure 4）。*

像素显示顶部黄色为查询框，分出左侧稀疏框与右侧向量稠密框，两框均为浅紫底，分别标注字符加二元切分与中文大向量稠密字样。两路箭头汇入绿色融合框，参数标为 K 为 60 ，向下经前 50 个候选池白框，再入橙色交叉编码重排框，标注 568M 参数，最终输出浅黄前 10 个结果框。左侧灰字标出第一阶段与第二阶段分界，箭头均为自上而下单向流动。

提示与解码边界均已固定。开源三档与闭源模型均用贪心解码，上限 40 个词元，固定 5 例或按首个非末音节组合匹配 5 例。向量检索用 326M 参数、1,024 维度的中文专用编码，融合用倒数排名融合，重排对前 50 个逐对联合打分。符号规则直接从训练池计数学习 62 组上下文映射，未见组合回退至单字众数规则。

### 零样本注音失效与符号规则的稳胜

评测协议强调可比性与低调参。全部划分采用固定种子且不设独立验证集，所有基线均为零样本、固定提示或自训练池计数的规则学习，无超参搜索。开源推理在单块 H100 80 GB 上完成，闭源经批量接口调用并关闭思考。字形转注音上限定制为字符重叠检索 8 例与 LoRA 微调，变调用模式匹配 5 例，检索对比词典原句与口语改写两种查询分布，以暴露分布偏移而非编码器容量差异。

#### 零样本注音几近失效，领域微调可学但远未饱和

字形转注音考验模型能否输出合法注音而非普通话拼音。下表为 500 词分层样本上的整词、音节与声调准确率，单位均为百分比。上半为固定 5 例提示，下半为仅用发布数据的领域上界，含字符重叠检索 8 例与微调。比较时请先看整词列是否低于 3% ，再看微调相对零样本的抬升幅度。

| System | Word | Syl. | Tone |
| --- | --- | --- | --- |
| Qwen3-1.7B | 0.00 | 0.58 | 6.48 |
| Qwen3-8B | 0.40 | 1.00 | 16.21 |
| Qwen3-30B-A3B | 0.80 | 0.83 | 8.56 |
| gpt-5.4-mini | 2.40 | 3.57 | 24.52 |
| Qwen3-8B + retrieval 8-shot | 13.00 | 37.16 | 52.45 |
| Qwen3-1.7B + LoRA SFT | 17.20 | 43.06 | 61.85 |

数据显示固定 5 例下三档开源整词为 0.00% 、0.40% 与 0.80% ，闭源为 2.40% ，均低于 3% 。音节与声调列同样偏低，最优声调仅 24.52% 。字符重叠检索 8 例将 8B 模型整词抬至 13.00% ，微调将 1.70B 模型整词抬至 17.20% 、音节至 43.06% 、声调至 61.85% 。435 个全字符覆盖词上微调整词为 18.85% ，含未见字词仅 4.62% ，残余难度在文白选读与变调组合而非字符覆盖。

#### 符号规则稳胜大模型，长词仍是共同断点

变调预测比较符号计数规则与模式匹配大模型。下表为 500 个多音节样本上的 3 级准确率，单位均为百分比。符号侧含恒等复制、单字众数、双字上下文与全规则四档，大模型侧每题配与其首个非末音节组合相同的 5 例。比较时请先看整词列的规则与大模型分界，再看声调列是否存在并列最高。

| System | Word | Syl. | Tone |
| --- | --- | --- | --- |
| Identity | 7.60 | 33.19 | 53.52 |
| Mode-rule (1-tone) | 14.40 | 42.92 | 67.33 |
| Context-rule (2-tone) | 34.60 | 56.56 | 85.75 |
| Full rule (tone+rime+assim.) | 44.80 | 69.33 | 85.75 |
| Qwen3-1.7B | 21.20 | 42.48 | 68.81 |
| Qwen3-8B | 23.40 | 44.92 | 70.03 |
| Qwen3-30B-A3B | 23.80 | 45.79 | 71.76 |
| gpt-5.4-mini | 27.20 | 50.48 | 77.24 |

数据显示恒等复制整词为 7.60% ，单字众数为 14.40% ，双字上下文跃至 34.60% ，全规则达 44.80% 、音节 69.33% 。大模型整词为 21.20% 、23.40% 、23.80% 与 27.20% ，最优闭源仍落后全规则约 18 个百分点。声调列双字上下文与全规则均为 85.75% ，并列最高，大模型最优为 77.24% 。双音节上双字规则为 45.97% ，三音节跌至 1.89% ，四字及以上为 0.00% ，大模型同样崩塌，扩展至长词是未解难题。

### 检索分布偏移、编码器选择与人工复现

释义检索的主结论来自原文完整 Table 8（本精简表未列出），此处仅转述数值而不复刻原表。词典原句 8,880 个查询上字面匹配平均倒数排名为 0.799 ，口语改写 11,225 个查询上跌至 0.372 ，向量由 0.591 升至 0.684 ，融合为 0.727 与 0.560 ，重排后分别达 0.877 与 0.716 。重排单步带来 0.150 与 0.156 的提升，是流程中最大增量。查询分布而非编码器容量主导成败，词汇分歧使字面匹配在口语侧失效。

#### 中文专用编码胜过参数量，迷你多语模型垫底

编码器消融固定为口语查询上的纯向量检索，重排前比较，避免重排掩盖编码差异。下表为三款编码器的参数量、维度与向量平均倒数排名，模型名分两行存放，首行简称次行参数。比较时请先看中文专用与多语大模型的差距是否在 0.002 以内，再看迷你模型相对字面匹配 0.372 的位置。

| Embedding Params | Dim | Vec MRR |
| --- | --- | --- |
| MiniLM-L12 |  |  |
| 118M | 384 | 0.257 |
| bge-large-zh-v1.5 |  |  |
| 326M | 1024 | 0.684 |
| gte-Qwen2 |  |  |
| 1.5B | 1536 | 0.686 |

数据显示迷你多语以 118M 参数、384 维度取得 0.257 ，低于同池字面匹配的 0.372 ，是全部配置中唯一输给字面匹配者。中文专用以 326M 参数、1,024 维度取得 0.684 ，多语大模型以 1.5B 参数、1,536 维度取得 0.686 ，两者差 0.002 ，参数量差约 4.60 倍。中文覆盖比参数量更关键，多语通用在每语深度上付出代价，与既有文献记载的模式一致。

#### 人写小池复现排序，合成查询可用但欠自然

为检验合成查询是否扭曲结论，作者另设 200 个人写自然查询金标准池，流程与候选规模与主评测一致。下表为该池上的前 1、前 5、前 10 命中率与平均倒数排名，系统含字面匹配、纯向量、混合融合与融合加交叉编码重排。比较时请先看字面匹配是否仍在 0.387 附近，再看各列最高是否归属同一系统。

| System | H@1 | H@5 | H@10 | MRR |
| --- | --- | --- | --- | --- |
| BM25 | 0.270 | 0.515 | 0.660 | 0.387 |
| Vector | 0.555 | 0.855 | 0.905 | 0.680 |
| Hybrid RRF | 0.420 | 0.780 | 0.915 | 0.580 |
| RRF + rerank | 0.575 | 0.850 | 0.910 | 0.689 |

数据显示字面匹配为 0.270 、0.515 、0.660 与 0.387 ，与合成池 0.372 接近，崩塌非合成假象。向量为 0.555 、0.855 、0.905 与 0.680 ，混合为 0.420 、0.780 、0.915 与 0.580 ，重排后为 0.575 、0.850 、0.910 与 0.689 。最高分散在四列：前 1 与平均倒数排名属重排后，前 5 属纯向量，前 10 属混合融合，无单一系统包揽全部列。盲评自然度合成均值 4.08 分对人工 4.70 分，74% 合成被评为完全自然，质量差距已量化且不改变排序。

### 边界、复现清单与选型建议

#### 音频形态与采集边界

音频仅来自 2 名说话人，第一位提供 7,405 个文件共 2.13 h 单声道，第二位提供 3,247 个文件共 0.94 h 立体声，合计 10,652 个片段共 3.06 h。采样率混杂，48 kHz 文件 9,129 个，44.1 kHz 文件 1,523 个。片段中位时长为 1.02 s，99 分位为 1.42 s，属词典式短语而非叙述语音，现成连续语音合成微调流程需改造。静音占比中位为 53%，使用前须做语音活性裁剪，4 个峰值达 0.999 以上的文件已标记为可能削波但保留，文件与元数据校验通过。

任务时音频统一重采样为 24 kHz 单声道并做语音活性裁剪，文字部分按原样使用，不做额外归一。词条与录音之间没有编号直连，而是以榕拼字符串精确匹配挂接，因为录制先于现行读音编号体系建立。10 张资源表以词条表为中心呈星形展开，读音、释义、变调与录音等表通过词条编号或榕拼挂接，社区投稿与待审两表经审核后才并入主表，保证词典式配对可追溯。中位静音比决定裁剪为必备步骤，削波标记文件保留但使用时需留意能量失真。

三项文字任务均不消耗音频，音频仅在数据发布层与榕拼读音配对，一方面作读音参照，另一方面为后续语音合成与识别留作种子。第二位说话人几乎只贡献单字本调，跨说话人变调与合成研究因此受限。地域上以市区福州话为主，连江、长乐、罗源等县次方言差异未覆盖，当前发布反映社区词典收录的市区口音，长词变调在三音节以上覆盖崩塌，全规则三音节整词仅 6.60%，四字及以上为 0.00%，描述语法本身在长词段变稀疏。

#### 查询分布与长词规则的天花板

检索金标准人写池仅 200 个查询，统计效力依赖 11,225 个大模型改写查询，改写查询自然度已盲评量化但与真实用户分布差异仍未测定。盲评抽取 50 个改写查询与 50 个人写查询混排匿名打分，自然度均值 4.08 对 4.70，\(p = 0.009\)，74% 改写查询被评为完全自然，人写为 94%。失效模式可辨认，分别为定义片段拼贴、模板化姓氏查询与语义漂移。人写池复现显示字面匹配均值倒数排名为 0.387，与改写池 0.372 相近，系统排序一致，说明口语分布下的落差并非合成分布假象。

口语查询落差根子在词汇层面而非声韵交替，锅、筷子、屋、站、蛋等日常概念在两地选用完全不同语素，动宾搭配与复合名词同样另起写法。附录列出 14 组代表性对子，分属单语素替换、动宾搭配改写与复合名词改写 3 类，转厝对回家、食熏对抽烟即属此类换词而非换音。词典原文查询与索引文本近乎重复，字面匹配因而占优，换成口语改写后查询与词条不再共享字面词元，字面匹配随即失灵。稠密向量与联合打分重排在大规模预训练中见过跨语概念对应，能部分找回方言词条，而纯字面匹配没有这类后备，这是两阶段结构在口语池上必需的原因。

双字上下文规则在双字词上整词约 45.97%，三字词仅 1.89%，四字及以上为 0.00%，大模型同样不善处理多字边界。声学核验显示 18 条文献规则中 11 条在不少于 30 个词元上定向符合率达 77% 以上，53 变 33 仅 12%，5 变 33 仅 2%，33 变 21 仅 42%，3 条强背离覆盖约 8% 变调对子，究竟是口音漂移还是语法变化留待语音学专文判定，规则整词上限据此打折。大模型提示仍只把变调当声调改写，未建韵律与声母类化分工。

#### 复现方式与数据归属

复现依赖公开快照与重算脚本，读取发布表格与音频能量汇总即可重算统计，版本递增可能导致数字漂移。文本任务在单块 H100 上可跑，低秩微调约 340 s，17.4M 个可训练参数占 1.00%。数据属社区所有，采用知识共享署名非商业相同方式共享 4.0 许可，禁止商业克隆语音，公开发布已去标识、去投稿人信息并清除音频标签，伦理审查按二次研究处理。

发布渠道为数据集托管与典藏两处并附数字标识，来源社区经主要维护人做语义版本管理，数据继承自社区开放词典而非抓取。推荐用途为注音、变调预测、释义检索、合成研究与方言学，不推荐训练克隆语音与未经许可商用。2 名录音人已同意录音用于非商业研究与教学，工作属既有去标识数据的二次分析，未走新采集伦理审查。公开发布删去投稿人姓名、联系方式、读者与审核列，2 名说话人仅记为第一与第二编号，帖文中的社交账号字样与音频标签一并清除，志愿者历史标注因早于本项目而未另行付酬。为防克隆冒充，不发布可零样本克隆的合成检查点，并建议下游发布加水印，社区保留底层库的维护更新与再许可权利。

选型上，零样本注音不宜直接用大模型输出，宜加合法音节约束解码以消除拼音形输出，再经领域微调解决选读。变调宜用符号表优先，双字上下文已稳超大模型，长词需另建韵律模型。检索在词典原句上可用字面匹配，在口语查询上必须走稠密加交叉编码重排，并优先中文专用编码而非单纯增大参数。试听应以配套音频核对声调与类化实例，不虚构连续语流效果。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原始为 MP3 混合规格，48 kHz 文件 9,129 个，44.10 kHz 文件 1,523 个，单声道与立体声混合，中位时长 1.02 s ，99 分位 1.42 s ，中位静音比 53% ，任务时统一重采样至 24 kHz 单声道并做语音活动检测裁剪，帧率与码率及延迟与实时系数原文未披露
- **训练与评测数据**：文本来自社区维护词典，含 22,890 个词条、51,505 条注音行、11,276 条变调标注、5,160 条释义，音频 10,652 个片段共 3.06 小时，语种为闽东方言福州话及普通话查询，划分含 500 词注音分层测试、500 词变调多音节测试与 8,072 个训练池、8,880 个原句查询、11,225 个改写查询与 200 个人写查询
- **算力与训练耗时**：开源推理在单块 H100 80 GB 上完成，闭源经批量接口调用，LoRA 微调在单块 H100 上约 340 s ，其余符号计数与检索融合重排无大规模训练，训练步数与集群规模原文未披露
- **核心超参数与配置**：LoRA 秩为 16 ，可训练 17.40M 参数占 1.00% ，训练 3 个周期，仅对答案词元计损失，贪心解码上限 40 个词元，检索融合 K 为 60 ，候选前 50 个重排取前 10 个，优化器与学习率及批大小原文未披露
- **推理速度与部署开销**：参数量含向量编码 326M 与重排 568M ，解码上限 40 个词元，重排每次处理前 50 个候选，延迟与吞吐及显存占用与实时系数原文未披露
- **开源产物与协议状态**：作者代码与数据集当前可用，地址为公开仓库，说明文档覆盖部分完整，支持推理与重算统计，含重算脚本与任务提示，数据采用知识共享署名非商业相同方式共享 4.0 许可
- **附录与补充材料要点**：附录含九个声调释义与频数、14 组普通话对照词汇、星形数据模式、任务提示示例、检索增强与微调上界、人工查询复现与自然度盲评、重算说明、数据主权与说话人知情及克隆风险与去标识处理

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 5.2/10 | 开源 8.0/10 | 可复现 6.0/10 | 工程/实践 6.3/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.618`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.618/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.618.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.618`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个闽东语公开基准整合22890词条、51505条榕拼与11276条显式变调标注并定义三项针对性任务。

- 核心优势：完整符号规则变调词级44.80%领先最佳大模型17.6个百分点，重排器两池各提升约0.15MRR且系统排序经人工池复制验证。

- 核心优势：十表星型架构计数精确并由公开recount.py重算，文件MD5全通过且4个疑似削波已标记，数据治理透明。

- 主要短板：仅2位发音人且说话人2几乎只贡献单音节本调，次方言仅覆盖市区音，跨说话人变调与连续语音未验证。

- 主要短板：音频任务时统一重采样至24kHz并作语音活动检测修剪，但原文未披露具体检测器阈值，存在复现缺口。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
