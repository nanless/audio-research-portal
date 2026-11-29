---
title: "WhiteHouse: Translation of the Casablanca Corpus for Multi-dialectal Arabic Speech Translation"
date: 2026-11-28
draft: false
description: "针对阿拉伯方言缺乏多方言端到端语音翻译评测资源的问题，论文在 Casablanca 转写基础上为 8 个方言逐句补充英文翻译构成三路平行语料 WhiteHouse，并在零样本与每方言约 45 分钟微调条件下评测 5 个主流模型配置，报告整体 BLEU 与 chrF++ 得分偏低且提升有限，而结论成立依赖特定划分与自动指标口径并受原文内部数值归属出入限制。"
tags: ["基准测试", "数据集构建", "语音", "语音翻译"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "WhiteHouse：覆盖 8 个阿拉伯方言的首个语音翻译语料与基准评测"
paper_digest_original_title: "WhiteHouse: Translation of the Casablanca Corpus for Multi-dialectal Arabic Speech Translation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.463"
paper_digest_workbench_source_sha256: "2471d353223c5702a864179908ceb5ca0bfdbb37bdcd9d9241e7fd6a61e26aec"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.463/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.463.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音翻译"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对阿拉伯方言缺乏多方言端到端语音翻译评测资源的问题，论文在 Casablanca 转写基础上为 8 个方言逐句补充英文翻译构成三路平行语料 WhiteHouse，并在零样本与每方言约 45 分钟微调条件下评测 5 个主流模型配置，报告整体 BLEU 与 chrF++ 得分偏低且提升有限，而结论成立依赖特定划分与自动指标口径并受原文内部数值归属出入限制。"
paper_digest_reader_sections: [{"heading":"阿拉伯方言语音翻译为何缺乏可用的端到端评测资源","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"WhiteHouse 三路平行语料的构建流程与信号规格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"两阶段人工翻译与微调推理的执行边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"零样本与少量微调下多模型方言翻译得分的分布与前提","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据覆盖与评测口径的边界及原文内部出入说明","index":5,"kind":"limitation","roleLabel":"适用边界"},{"heading":"复现核对清单与工程选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["ELYADATA","Laboratoire Informatique d’Avignon, Avignon, France"],"name":"Fethi Bougares"},{"affiliations":["Laboratoire Informatique d’Avignon, Avignon, France"],"name":"Salima Mdhaffar"},{"affiliations":["Laboratoire Informatique d’Avignon, Avignon, France"],"name":"Yannick Estève"}]
paper_digest_abstract_sha256: "3d5f634779c5ede5ab0e47bed3e3d94356a3b6b7b87c3236c05c936689685470"
paper_digest_sidecars: {"citation.bib":{"sha256":"758104f647bdf8b799ba63039fb42a17ec583244dcaf10f4d4baa812739af77c","url":"/audio-research-portal/client/papers/2026-11-28/conference-e3ff823b5a5a4c69d0bce5c3/citation.bib"},"citation.json":{"sha256":"81eb279a797bb9ac0e71e5e6de0395a28a7203bb08ca21fee3322f1add91bf3e","url":"/audio-research-portal/client/papers/2026-11-28/conference-e3ff823b5a5a4c69d0bce5c3/citation.json"},"citation.ris":{"sha256":"e199c9e3b21746a1cafdd14796c8ef06199bbe75769f6951a91f19f2c4706695","url":"/audio-research-portal/client/papers/2026-11-28/conference-e3ff823b5a5a4c69d0bce5c3/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ee189cf733348e1206dc85bd453c2acf326eeaa8c16ffe96acf18beed367fefe","url":"/audio-research-portal/client/papers/2026-11-28/conference-e3ff823b5a5a4c69d0bce5c3/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.463"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.463"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.463"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.463/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.463.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "84c83fd4d0e85221323fa61e2ed60caf6a63460fa42c474c60fe99dc4a622eae"
paper_digest_api_reader_plan_sha256: "42677d0a7a9134b142c485c23e4f4d279ec6362e0a69a245519c8bcb3e87a8a4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "06cf2f466ab2ae9e24951c150c1f05e95d412f676ce51586c0bb204927a7e822"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "26cd81dc89b1c1ce45de8f888a01c40eee378fb70233724cbe272eb1a26e7624"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7118b7d2c5edc80b828e8b959ee53ea5cea8324a2506d3468cb9b1783d6c1360"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4ec770b94b136574dc7f4f35b3e7c4b14e7dc30e05faced317496214f9e1c3b9"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 WhiteHouse：覆盖 8 个阿拉伯方言的首个语音翻译语料与基准评测

> 英文题目：*WhiteHouse: Translation of the Casablanca Corpus for Multi-dialectal Arabic Speech Translation*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.463`
> DOI：`10.18653/v1/2026.lrec-1.463`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.463/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.463.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.1/10 | 技术严谨 5.9/10 | 实验充分 7.1/10 | 清晰度 5.2/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 5.0/10 | 工程/实践 6.4/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Fethi Bougares：ELYADATA；Laboratoire Informatique d’Avignon, Avignon, France
- Salima Mdhaffar：Laboratoire Informatique d’Avignon, Avignon, France
- Yannick Estève：Laboratoire Informatique d’Avignon, Avignon, France

## 📌 核心摘要

**问题与瓶颈：** 语音到文本翻译需将源语言语音直接转为目标语言文本。级联路线先由自动语音识别生成源语言转写，再由机器翻译转为目标文本，存在误差传播、高延迟与高训练成本。端到端模型将两级合一，但高度依赖大规模语音、转写、翻译三向平行语料，而现有语料集中于英语、汉语、法语及 CoVoST 等多语集合，低资源口语方言覆盖不足。阿拉伯语各方言是现代标准阿拉伯语的口语非正式变体，相互近乎难以互通，且缺乏统一书写与正字法，使依赖源语言词形的级联难以实施，而既有阿拉伯语语音研究多集中于方言辨识与语音识别，缺少多方言语音翻译基准。

**核心思路与方法架构：** 与最接近的单方言翻译语料相比，增量是保留 Casablanca 数据集 8 个方言的音频与转写，按 LDC 阿拉伯语到英语翻译指南增加每条转写的英语译文，形成语音、转写、翻译三向平行的 WhiteHouse 数据集并用于基准评测，其余音频与划分保持不变。沿单条样本看，16 kHz 波形与对应方言转写一同进入两阶段人工流程，先由译者主要依据转写初译、仅在转写不清时参考音频，再经第二阶段按指南校对笔误与违规，输出英语译文，评测时同一音频经重采样至 16 kHz 后送入多语模型离线整句解码为英文文本。所评模型包括基于 Transformer 编解码的 Whisper small、medium 与 large-v3，统一语音文本框架 SeamlessM4T-v2-large，以及 Whisper-large-v3 音频编码器加 Qwen-7B 大语言模型组成的 8.2B 参数 Qwen2-Audio-7B-Instruct，其中 Qwen2-Audio-7B-Instruct 仅做零样本，Whisper 与 SeamlessM4T 另以每方言约 45 分钟做 5 个训练轮次的少量微调，原文未说明层冻结与参数更新边界。

**关键实验与核心代价：** 在 WhiteHouse 测试集上以区分大小写并去标点后的 BLEU（↑）与 chrF++（↑）计分，按表 3 列序零样本下 Qwen2-Audio-7B-Instruct 在约旦为 21.2 / 43.8，高于 Whisper-large-v3 的 19.5 / 41.6，在阿联酋为 14.3 / 36.0，高于 Whisper-large-v3 的 12.3 / 32.7，在埃及为 16.5 / 38.2，高于 Whisper-medium 的 14.2 / 35.4 和 Whisper-large-v3 的 11.4 / 32.1，而毛里塔尼亚仅为 3.9 / 19.8，摩洛哥仅为 5.2 / 22.3，显示低资源方言更弱。少量微调后多数组合上升，如阿尔及利亚 SeamlessM4T-v2-large 从零样本 4.0 / 23.0 变为 13.2 / 35.8，约旦从 13.9 / 35.8 变为 25.5 / 47.2，但埃及 Whisper-large-v3 按表列归属应为从 11.4 / 32.1 变为 7.5 / 33.6，BLEU 下降而 chrF++ 微升，属负结果，而正文第 5 节将其零样本写成 16.5，该值按列序属 Qwen2-Audio-7B-Instruct 列，存在归属矛盾，原文未解释。全部评测仅用 BLEU 与 chrF++，未做人工主观听测与显著性检验，也未报告 RTF 或时延，微调成本仅体现为单节点 Tesla A100 80 GB 上每方言约 45 分钟数据训练 5 个训练轮次，零样本解码使用单节点 Quadro RTX 6000 24 GB。

**适用边界与深读导览：** 结论仅在 Casablanca 已公开的验证与测试子集成立，每方言每划分约 1 小时，无训练集，翻译质量无一致性分数，且词数表埃及测试集 10,116 / 12,228 与毛里塔尼亚测试集 10,116 / 12,228 逐字相同，原文如此报告，存在字面重复，原文未解释，加之正文对 large-v3 总体占优及仅在约旦与阿联酋被 Qwen 超过的概括与表 3 同列多格 medium 或 Qwen 更优不符，引用时须以表格列值为准。未覆盖训练集可得后的扩展、电话对话之外的自发场景、流式实时部署及级联系统的直接对比，数据集可经论文所给 Hugging Face 链接获取以复核划分与文本。欲深究翻译指南两阶段流程、词数分布与零样本及少量微调两表细节，可查阅下方方法概述和架构与实验结果章节。

## 🔗 开源与复现资源

- 数据相关资源：<https://huggingface.co/datasets/fbougares/WhiteHouse> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 阿拉伯方言语音翻译为何缺乏可用的端到端评测资源

语音到文本翻译任务要求把一种源语言语音直接转写为另一种目标语言文本，历史上主流做法是先用自动语音识别模块生成源语言转写，再用机器翻译模块译为目标语言，这种级联结构存在误差传播、高延迟与高训练开销。为此研究转向端到端模型，把两部分统一为一个可训练模型以降低延迟并阻断误差传播，并在高资源语言上取得成功。但端到端模型高度依赖数据规模与质量，大量标注工作集中于英语、汉语与法语等少数语言， CoVoST、mTEDx 与 FLEURS 等多语言语料虽覆盖多种语言，低资源语言与口语方言仍缺乏可用的训练与评测数据。

阿拉伯语包含多种被称为方言的语言变体，它们是现代标准阿拉伯语的口语非正式形态，彼此差异显著且近乎无法互通，从标准语或一种变体向另一种变体迁移技术十分困难。口语方言缺乏统一书写系统与正字法约定，级联方案依赖源语言词形作为中间表示，难以直接套用。虽有研究为多种方言制定正字法指南，但因细节不足且缺少配套语法与拼写检查工具，尚未被广泛接受。此前多数阿拉伯方言语音研究集中于方言辨识与自动语音识别，自动语音翻译长期缺位。

已有可用于方言到英语语音翻译的资源均为单一方言或特定场景，埃及电话对话语料 Callhome 补充 4 个英文参考译文并经众包完成 143,568 个翻译， ArzEnST 在 12 小时语码混合访谈基础上构建 6,216 个句子，北黎凡特语料由查理大学学生在布拉格等地录制并组织 IWSLT 方言翻译评测，突尼斯电话语音含 210 小时转写与 175 小时翻译， TEDxTN 收集 108 场共 25 小时覆盖 11 个区域的突尼斯语码混合演讲。这些资源验证了级联或特定方言评测的可行性，但均未提供覆盖 8 个方言的 3 路平行基准。

论文把输入定义为方言语音波形，输出定义为英文文本，中间可保留源方言转写以支持级联对比，端到端路径则无需源语言词形，直接从语音生成英文。 WhiteHouse 在 Casablanca 多方言识别语料基础上，为每一条转写逐句补充人工英文翻译，形成语音、转写与翻译 3 路平行，覆盖阿尔及利亚、埃及、约旦、毛里塔尼亚、摩洛哥、巴勒斯坦、阿联酋与也门 8 个方言。 Casablanca 原始收集约 48 小时电视剧语音并切分为短句，已公开部分为验证集与测试集每方言约 1 小时，论文全部实验均基于该划分展开。

### WhiteHouse 三路平行语料的构建流程与信号规格

与最近的单一方言翻译语料相比， WhiteHouse 的实质增量在于保留 Casablanca 的音频切分、方言转写与性别标注不变，新增每句转写的英文翻译，使原有语音到转写两路平行扩展为语音、转写与翻译 3 路平行。信号规格方面，实验统一把全部音频片段重采样至 16 kHz， Casablanca 验证集与测试集每方言时长均在 1 小时左右，片段数从 667 至 1,045 不等，例如摩洛哥验证集与测试集各 1,045 段，巴勒斯坦两集合各 667 段。论文未披露原始采集采样率、帧长步长与编码器特征维度，复现时只能以 16 kHz 为准。

以贯穿全文的 1 秒样本为例， 1 秒 16 kHz 单通道波形对应 16,000 个采样点，先重采样至 16 kHz 并按整句切分输入编码器， Whisper 系列采用 Transformer 编码器加解码器结构， SeamlessM4T 把语音与文本翻译统一为多模态框架， Qwen2-Audio 则以 Whisper large-v3 音频编码器接 Qwen 7B 语言模型构成约 8.2B 参数的音频语言模型。编码器输出的声学表示经解码器生成英文词序列，最后经去除标点后的大小写敏感 SacreBLEU 流程计算 BLEU 与 chrF++ 得分。帧率变化、注意力维度与码本结构等细节原文未披露，此处只能追踪采样点到词序列的汇合关系而无法给出张量形状。

为说明翻译带来的文本量变化，下文给出 WhiteHouse 各方言验证集与测试集在去除 [music]、[crying] 与 [noise] 等特殊标记后的词数统计，左侧为方言转写词数，右侧为英文翻译词数，计数均保留千分位。阅读时可先对比同一方言验证集与测试集的量级，再对比阿拉伯语与英语两列的相对大小，以形成对文本扩张现象的直观预期。该表对应原文 Table 2 的完整内容， 8 个方言共 16 组对照，数值直接支撑后文对阿拉伯语简洁性与英语功能词差异的讨论。

| Dialect | Valid | Test |
| --- | --- | --- |
|  | AR/EN | AR/EN |
| Algeria | 8,548/11,286 | 8,032/10,559 |
| Egypt | 10,046/13,019 | 10,116/12,228 |
| Jordan | 9,065/12,333 | 8,804/12,188 |
| Mauritania | 10,149/12,531 | 10,116/12,228 |
| Morocco | 11,820/15,218 | 11,959/15,796 |
| Palestine | 8,958/11,809 | 8,833/11,729 |
| UAE | 9,336/12,579 | 8,766/12,163 |
| Yemen | 9,175/12,955 | 9,359/13,296 |

从完整表格可见，全部 8 个方言在验证集与测试集共 16 组对照中，英文词数均多于方言转写词数，例如阿尔及利亚验证集为 8,548 对 11,286，摩洛哥测试集为 11,959 对 15,796，也门验证集为 9,175 对 12,955，论文将其解释为阿拉伯语词根型简洁结构与英语助动词、冠词及介词需求之间的结构差异。需要特别指出，原文 Table 2 如此报告埃及测试集与毛里塔尼亚测试集同为 10,116 对 12,228，而两方言验证集分别为 10,046 对 13,019 与 10,149 对 12,531，测试集四格逐字相同极不合理，原文如此报告，存在字面算术出入，原文未解释，引用时应保留原数并注明该印刷疑点。

### 两阶段人工翻译与微调推理的执行边界

翻译遵循美国语言数据联盟阿拉伯语到英语翻译指南，采用两阶段流程，第一阶段以音频文件与源方言转写为输入生成初始翻译，仅在转写不清时参考录音，第二阶段系统复核第一阶段输出，纠正不符合指南与疏忽错误。全部计数在去除 [music]、[crying] 与 [noise] 等标记后报告，保证词数对比不受非语音事件干扰。教学例子：可把第一阶段理解为初译者听读转写后给出英文初稿，第二阶段理解为校对者对照指南逐句修订，此为帮助理解的类比，并非原文给出的具体句例。

论文报告所有方言均出现由阿拉伯语译为英语时的文本扩张，原因在于阿拉伯语高度简洁且基于词根，而英语常需助动词、冠词与介词表达相同含义，导致文本量增加。方言差异方面，阿尔及利亚与摩洛哥因语码混合使用率高而得分偏低，也门与毛里塔尼亚被描述为近乎零资源方言，埃及、约旦、巴勒斯坦与阿联酋因更接近现代标准阿拉伯语且已有资源而相对较好，这些解释为后文结果分组提供了语言学预期，但具体增益仍需以评测得分为准。

训练与参数边界方面，零样本条件不更新任何参数，直接用预训练模型解码，少量微调条件则把每国验证集切分为约 15 分钟验证与约 45 分钟训练，每方言用约 45 分钟样本微调 5 个训练轮次并采用各模型默认参数。实现基于 SpeechBrain 与 Transformers 程序库，零样本解码使用单节点 Quadro RTX 6000 24 GB，微调使用单节点 Tesla A100 80 GB， Qwen2-Audio-7B-Instruct 因微调计算资源需求大而仅参与零样本评测，留待后续研究。

推理执行路径为离线整句解码，先把语音重采样至 16 kHz，再送入编码器加解码器生成英文，评测统一用 SacreBLEU 工具计算大小写敏感的 BLEU 与 chrF++，计算前去除参考与系统输出中的标点。原文未披露自回归步数、前瞻窗口、缓存策略、首包延迟、实时率与显存占用，流式分块与在线部署条件也未验证，因此复现只能保证整句离线得分可比，无法推断流式延迟或吞吐表现。

### 零样本与少量微调下多模型方言翻译得分的分布与前提

评测协议方面，实验基于上文每方言约 1 小时的验证集与测试集展开，对比 Whisper small、Whisper medium、Whisper large-v3、SeamlessM4T v2 large 与 Qwen2-Audio-7B-Instruct 共 5 个配置，分为零样本直接解码与每方言约 45 分钟微调两类条件。指标为向上越大越好的 BLEU 与 chrF++，均经 SacreBLEU 以大小写敏感方式在去标点后计算。公平性前提是全部模型统一重采样至 16 kHz 并用相同划分评测，但原文未说明因果流式与离线差异，未报告方差、置信区间与人工听测，仅用自动指标衡量翻译质量。

下表为精简对照，仅列出原文正文逐字给出数值的 3 组 BLEU 对照，分别对应约旦与阿联酋零样本下 2 模型数值差异，以及埃及同一模型零样本与微调后数值变化，其余行列见原文完整 Table 3（本精简表未列出）与原文完整 Table 4（本精简表未列出）。阅读时请注意数值方向均为向上越大越好，且埃及 16.5 分的模型归属在原文存在冲突，后段将专门说明。

| 方言与条件 | 前者 BLEU | 后者 BLEU |
| --- | --- | --- |
| 约旦零样本 Qwen 对 Whisper large-v3 | 21.2 | 19.5 |
| 阿联酋零样本 Qwen 对 Whisper large-v3 | 14.3 | 12.3 |
| 埃及零样本对微调后 | 16.5 | 7.5 |

结合原文文字，3 组数值分别对应约旦 Qwen2-7B-Instruct 21.2 对 Whisper large-v3 19.5，阿联酋 Qwen2-7B-Instruct 14.3 对 Whisper large-v3 12.3，以及埃及零样本 16.5 对微调后 7.5，方向均为 BLEU 向上越大越好。论文文字把阿尔及利亚、摩洛哥、毛里塔尼亚与也门归为低分组，把埃及、约旦、巴勒斯坦与阿联酋归为相对高分组，解释为语码混合、零资源程度与接近标准语差异所致，该分组描述来自原文完整 Table 3（本精简表未列出）与原文完整 Table 4（本精简表未列出），此处不作全表最优断言。但原文存在两处归属冲突， Table 3 行列位置显示 16.5 位于 Qwen 列，而第 5 节文字归于 Whisper large-v3，两处直接冲突，原文未解释。同时正文一处称 Whisper large-v3 总体占优仅在两方言被超越，另一处数值分布与之矛盾，原文未解释，引用时不应宣称任一方全面最优。

少量微调方面，论文称几乎全部模型在仅用每方言约 45 分钟数据微调 5 个训练轮次后得分提升， Whisper medium 在零样本弱于 Whisper large-v3 而在微调后于半数方言反超，构成与零样本排序的反转。唯一的负结果是埃及 Whisper large-v3 从零样本 16.5 降至微调后 7.5，但该 16.5 的归属同样受前述冲突影响。未验证范围包括 Qwen 未参与微调、缺少人工听测与神经代理对比、缺少方差与失效案例剖析，以及未评测训练集公开后的大规模训练效果，因此微调增益结论仅在当前 45 分钟加默认参数条件下成立。

### 数据覆盖与评测口径的边界及原文内部出入说明

WhiteHouse 本质是对 Casablanca 的英文翻译增补，因而继承其全部局限，原始 48 小时语料仅公开验证集与测试集，训练集尚未发布， WhiteHouse 同样只覆盖每方言约 1 小时的验证与测试划分，论文明确指出该限制可在 Casablanca 训练集公开后缓解。在当前条件下，任何依赖大规模方言内训练的结论均无法验证，少量微调仅用约 45 分钟每方言数据，其泛化能力与过拟合风险需谨慎看待，埃及个例的下降已提示小数据微调的不稳定性。

原文内部存在三处需如实保留的出入，第一是词数表埃及测试集与毛里塔尼亚测试集同为 10,116 对 12,228，原文如此报告，存在字面算术出入，原文未解释，不应自行配平或更正其中一行。第二是埃及 16.5 分的模型归属， Table 3 行列位置指向 Qwen2-Audio-7B-Instruct，而第 5 节文字归于 Whisper large-v3，两处直接冲突，原文未解释。第三是零样本最优归属，正文一处称 Whisper large-v3 总体占优仅在约旦与阿联酋被超越，另一处数值分布与之矛盾，原文未解释，解读时须并列呈现冲突而非择一采信。

评测口径方面，全部结论基于大小写敏感且去标点后的 BLEU 与 chrF++ 自动指标，经 SacreBLEU 计算，未开展人工听测与神经代理评分对比，无法判断自动分数与人耳感知的背离程度。论文未报告多次运行方差、置信区间与听众规模，未剖析典型失效语句，也未披露延迟、实时率与显存开销， Qwen2-Audio-7B-Instruct 未参与微调的原因仅归于计算资源需求，缺少消融以分离编码器与语言模型各自贡献。

### 复现核对清单与工程选型建议

复现核对需区分三件事，数据方面 WhiteHouse 已在 HuggingFace 发布，作者资源当前可用， Casablanca 源转写来自公开语料，全部音频需重采样至 16 kHz 并去除 [music] 等标记后计数。模型方面依赖公开预训练权重，包括 Whisper small、Whisper medium、Whisper large-v3、SeamlessM4T v2 large 与 Qwen2-Audio-7B-Instruct，论文使用 SpeechBrain 与 Transformers 程序库完成解码与微调，微调划分为每方言约 15 分钟验证加约 45 分钟训练并训练 5 个训练轮次。代码是否开源、权重是否提供下载与系统是否可直接运行三者中，仅数据下载作者资源当前可用，作者未给出独立代码仓库与一键运行脚本。

论文未提供试听页与演示系统，无法对照听感与基线差异，工程选型只能依据自动分数与数据条件。若目标覆盖阿尔及利亚、摩洛哥等语码混合或也门、毛里塔尼亚等近乎零资源方言，应预期零样本 BLEU 偏低，需准备方言内标注微调，即使约 45 分钟也能带来提升，但需监控过拟合。若目标为埃及、约旦等相对高分组方言，可优先试探中等规模模型微调后的性价比，因论文观察到 Whisper medium 在微调后于半数方言超过 large-v3，不必默认越大越好。

整体上， WhiteHouse 以首个覆盖 8 个方言的 3 路平行语料填补了阿拉伯方言语音翻译基准空白，实验证明当前前沿多语言模型在零样本与少量微调下仍难以有效处理方言输入，结论成立的前提是约 1 小时每方言的验证与测试划分、大小写敏感去标点 SacreBLEU 口径与默认超参微调，代价是小数据微调不稳定、缺少人工验证与部署指标。后续工作可在训练集公开后开展大规模训练，并补充方差、失效分析与流式延迟评估，以夯实基准的工程指导价值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 重采样单通道整句输入，验证集与测试集每方言约 1 小时，片段数 667 至 1,045 不等，帧长步长与编码器维度原文未披露
- **训练与评测数据**：Casablanca 约 48 小时 8 方言电视剧语音转写，仅验证集与测试集公开，WhiteHouse 为其每句补充英文翻译形成三路平行，微调每方言用约 45 分钟训练加约 15 分钟验证
- **算力与训练耗时**：零样本解码使用单节点 Quadro RTX 6000 24 GB，少量微调使用单节点 Tesla A100 80 GB，基于 SpeechBrain 与 Transformers 程序库
- **核心超参数与配置**：每方言约 45 分钟微调 5 个训练轮次，采用各模型默认参数，Qwen2-Audio-7B-Instruct 仅参与零样本，优化器与学习率等原文未披露
- **推理速度与部署开销**：原文未披露实时率延迟吞吐与显存占用，模型包括 Whisper small 与 medium 与 large-v3 及 SeamlessM4T v2 large 与 Qwen2-Audio-7B-Instruct 约 8.2B 参数
- **开源产物与协议状态**：WhiteHouse 数据集作者资源当前可用，已在 HuggingFace 发布，模型依赖公开预训练权重，原文未披露独立代码仓库与一键运行脚本
- **附录与补充材料要点**：原文未披露附录，局限性小节说明仅覆盖验证集与测试集且训练集未公开，参考文献列出相关方言语料与模型报告

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 6.1/10 | 技术严谨 5.9/10 | 实验充分 7.1/10 | 清晰度 5.2/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 5.0/10 | 工程/实践 6.4/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.463`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.463/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.463.pdf)
- DOI：`10.18653/v1/2026.lrec-1.463`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：首个覆盖阿尔及利亚等八个方言的三向语音转写翻译平行语料，遵循LDC指南的两阶段人工翻译质控流程。

- 核心优势：在同一测试集上系统对比Whisper多尺寸等代表性模型零样本与少量微调，并如实保留埃及BLEU退化负结果。

- 核心优势：数据集经HuggingFace链接公开可访问并配套披露每方言时长段数与词数划分细节。

- 主要短板：正文埃及16.5分BLEU模型归属与表格列序矛盾，且large-v3总体占优概括与多格medium更优冲突。

- 主要短板：翻译质量无译者间一致性量化且成因解释均为推测，少量微调复用验证集切分削弱评估独立性。

- 主要短板：仅称默认参数而未说明层冻结与参数更新边界，束宽温度等解码设置及训练时长均未披露。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
