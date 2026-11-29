---
title: "Prerequisites for Advancing Automatic Speech Recognition in Breton"
date: 2026-11-28
draft: false
description: "针对布列塔尼语方言碎片与录音权利受限导致识别难以落地的问题，YAR 项目以权利澄清、Kerneveg 自发语转写规范与多方言评测为前置工作，并在约 7 h 新转写语料上继续微调 Whisper，在 KT 测试上取得相对最优的同时在标准朗读集上出现退化，且除 20 h 外商业使用仍被拒绝。"
tags: ["数据集", "数据集构建", "口音与方言", "低资源", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "布列塔尼语语音识别的前置工作：权利澄清、方言转写与多域评测"
paper_digest_original_title: "Prerequisites for Advancing Automatic Speech Recognition in Breton"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.113"
paper_digest_workbench_source_sha256: "03cd842d34527ce56bfa4bd0cc00c4cdcbb2c276fce011dd415a81c400c19e12"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.113/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.113.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 5.7
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对布列塔尼语方言碎片与录音权利受限导致识别难以落地的问题，YAR 项目以权利澄清、Kerneveg 自发语转写规范与多方言评测为前置工作，并在约 7 h 新转写语料上继续微调 Whisper，在 KT 测试上取得相对最优的同时在标准朗读集上出现退化，且除 20 h 外商业使用仍被拒绝。"
paper_digest_reader_sections: [{"heading":"布列塔尼语逆转与方言碎片带来的识别起点","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"YAR 三线并进的总体流程与资源现状","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从贴近发音到标准正字法的转写规范","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"在约 7 h Kerneveg 语料上继续微调 Whisper 的边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"自发方言评测揭示的增益与跨域代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"污染假设未验证条件与工程选型前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Morgan Grobol"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Alice Millour"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wassim Zemouri"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yuna Drapier"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Mélanie Jouitteau"}]
paper_digest_abstract_sha256: "baa4bce293f60fca67b83b4cf821b552d05a697548bf4c2d6607c8eb7189fef1"
paper_digest_sidecars: {"citation.bib":{"sha256":"826b797e8ecac4fb736bb94af66fbff425e66da08008d6520396ec135b5935aa","url":"/audio-research-portal/client/papers/2026-11-28/conference-dcd0b05a526f01907fa7e1ac/citation.bib"},"citation.json":{"sha256":"bba4e3b733ba40711c858a2df9669188be1411bc3c78cbe4fde8015ea74a404a","url":"/audio-research-portal/client/papers/2026-11-28/conference-dcd0b05a526f01907fa7e1ac/citation.json"},"citation.ris":{"sha256":"cdb8bb039c8f1c66ddee6c57c4c96c240c3b921d1a6b6470c7f9a758bcab3cdd","url":"/audio-research-portal/client/papers/2026-11-28/conference-dcd0b05a526f01907fa7e1ac/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3e18c68b5235ccc707629d3de018bfb79a4d57de878613846930b215b5dc15ae","url":"/audio-research-portal/client/papers/2026-11-28/conference-dcd0b05a526f01907fa7e1ac/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.113"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.113"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.113"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.113/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.113.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0a7daea4b7dedbd5b80eabb40fbaf9094b8041b1af5dea681e443c4ce14a9bb9"
paper_digest_api_reader_plan_sha256: "e324fc2d84228e4b1ce0e69171c2ae85be52530fd551556158828e2dc4fb486e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "41ef87ded59fe1c6e8c317fcaed4d10543911bec93fde060789a184ebbc674ed"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "be44f85d7f0220c55d879be752218dec0f06ec5df36d878d4d5f045f69c2bdc3"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ee79331c10be8dbd17293ae780bf962e1055185186ae5035a94b067c2e68ca36"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.accent-dialect","label":"口音与方言"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 布列塔尼语语音识别的前置工作：权利澄清、方言转写与多域评测

> 英文题目：*Prerequisites for Advancing Automatic Speech Recognition in Breton*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.113`
> DOI：`10.18653/v1/2026.lrec-1.113`
> Track：LREC 2026 Main



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.113/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.113.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)；[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.4/10 | 技术严谨 7.0/10 | 实验充分 5.6/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 6.2/10

排名：后50% | 文档类型：数据集与基准

## 👥 作者与机构

- Morgan Grobol：机构信息未能从会议 PDF 纯文本可靠映射
- Alice Millour：机构信息未能从会议 PDF 纯文本可靠映射
- Wassim Zemouri：机构信息未能从会议 PDF 纯文本可靠映射
- Yuna Drapier：机构信息未能从会议 PDF 纯文本可靠映射
- Mélanie Jouitteau：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** Breton 在法国西部 Lower Brittany 百年前曾为多数人母语，现仅剩约 107 000 名使用者，分散在数百万人口中，且全部兼用法语，日常语料中语码转换普遍，法语与布列塔尼语口音并存。语言内部有 Kerneveg、Leoneg、Tregerieg 组成的 KLT 群体与 Gwenedeg 四大传统变体，另有近百年形成的 Standard Breton，学校与媒体多用旨在兼顾 Gwenedeg 发音的 peurunvan 统一正字法，转写全部方言时需牺牲发音透明度。社区需求包括日常听写、纪录片素材索引、字幕与语音档案整理，但 Radio Kreiz Breizh 约 1500 h 录音、Dastum 数百小时数字化音频及 Finistère 省 343 h Kerneveg 收藏多因权利不清或限制商业使用而无法用于自然语言处理，而此前可用转写语料仅 42.7 h，且以短时朗读为主，难以支撑稳健识别。

**核心思路与方法架构：** 与仅在 Common Voice 朗读数据上微调的最接近基线相比，本文增量在于以社区需求为锚的权利疏通加 Kerneveg 优先的部分多样转写加三语料评测，而非更换声学建模主体。田野访谈录音经 Duval-Guennoc 2025a 的 Vosk 模型预切分词与话语，再由布列塔尼语语言学家按基于 ICOR 改编的指南转写，拼写尽量采用 peurunvan，距标准过远的方言形式按所听记录并记入对照表，脱落成分以撇号标记，另设备选层记录不确定处供讨论。约 7 h 的 KT 2025.0 按 80 % 微调与 20 % 测试划分，基座选用 Koadek 2024 的 Whisper small br，语言标识强制为 Breton，目标是供人工校对的 peurunvan 文本，原文未说明采样率、冻结层与优化器细节，未涉及流式与实时约束。权利侧 6 个月工作解锁 Marsel Gwilhou 20 h 与 Per Denez 150 h Kerneveg 音频，转写总量达 13 h 的 KT 语料为后续迭代提供多样声音。

**关键实验与核心代价：** 在 BSDB、CV 21 测试集与 KT 2025.0 的 20 % 测试集上，以词错率（WER，词错误率，越低越好 ↓）与字符错率（CER，字符错误率，越低越好 ↓）衡量，在 KT 2025.0 同一 WER 列下 gweltou/wav2vec2-xls-r-300m-br 的 WER 为 0.39，低于 ArzhurKoadek/whisper-small-br 的 0.60，同一 CER 列下前者为 0.16，低于后者的 0.38。作者称在 KT 上继续微调 3 个轮次约 2 h 的 Whisper-small-KT2025.0 在 KT 测试集上优于其他模型，但在 CV 21 上相对基座退化，具体数值原文未给出而无法逐格核对，定性上对常用词与访谈高频专业词更稳定，发音一致性提升且基座常见的重复误写消失。由于 Vosk-BR 与 Whisper 系列训练集未公开并可能与除 KT 外的测试集相交，其数值应视为上限而不可直接比较，且本文无人工主观听测，仅有 WER 与 CER，未测量实时率与时延。

**适用边界与深读导览：** 现有结论仅在 Kerneveg 自发访谈与 Standard Breton 朗读的有限对比中成立，未覆盖 Gwenedeg 内部变异、不同熟练度学习者语音、儿童语音与高交互会议场景，且 BSDB 的标准化版本有时实为跨方言翻译，CV 缺乏可用方言标签，多数新解锁音频拒绝商业使用，法语混段仍需语言标识与法语系统交替转写。论文中未提及音频试听页与在线演示，试听验证无从对照。欲深究权利表格与转写取舍可查方法概述中转写例证，欲核对跨语料退化幅度与污染上限说明可查实验结果双表及局限与问题对应讨论。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 布列塔尼语逆转与方言碎片带来的识别起点

一个世纪前，下布列塔尼乡村的多数人仍以布列塔尼语为单语日常用语，如今估计仅剩 107,000 名使用者，零散分布在数百万人口之中，且全部兼用法语。乡村人口外流重塑了语言实践空间，城市散居群体扩大了变异范围。自然语料中布列塔尼语与法语交替十分普遍，两种语言的重音习惯在同一人身上并存。大量历史录音虽已存档，却因数字化不足与权利状态不明而无法直接用于自然语言处理，这构成后续工作的现实起点。

布列塔尼语有 4 个传统地域变体，Kerneveg 、 Leoneg 与 Tregerieg 组成 KLT 群体，另有 Gwenedeg 。近百年在 KLT 群体内又形成第五种标准语，其形态句法深受 Leoneg 影响并保留保守特征，同时混入 Kerneveg 与 Tregerieg 成分，还允许 Gwenedeg 变体。目前学校、出版社与多数媒体采用 peurunvan （完全统一）正字法，该写法照顾 Gwenedeg 的显著发音，可用于转写 KLT 与 Gwenedeg 口语，但以牺牲发音透明度为代价，地方写法在方言研究中仍在使用。

社区对语言技术的需求来自政策制定者、教师、配音与翻译从业者、开发者与田野语言学家。政策文件要求发展语音识别，教师需要声音与转写配对的教学材料，前期访谈归纳出 4 类用途，日常用语听写、纪录片素材快速索引、字幕制作以及对已有语音资料的广义记录。YAR 项目由此提出与社区共同设计两套工具，一是带地理定位的语音采集移动应用，二是协作转写网络平台，所获资源再用于训练与评测语音识别，并反过来辅助人工转写。

直接训练大模型在此生态中难以成立，原因不在单一算法，而在数据可得性、方言粒度与书写目标三重错位。可用录音多为权利不明或禁止商用的档案，自发方言与朗读标准语在时长、交互程度与韵律上差异显著，而社区与政策制定者又期待输出统一的 peurunvan 文本。本文的前置工作因此围绕三件事展开，澄清权利并推动开放许可，建立方言转写的金标准方法，再搭建能暴露方言差异的评测框架，为后续采集与建模探明前提与代价。

### YAR 三线并进的总体流程与资源现状

YAR （国家语言）项目是嵌入布列塔尼语社区的公民科学与自然语言处理协作，学术方包括语言学家与计算机科学家，社会方包括收集存档录音的 Dastum 网络、教授成人布列塔尼语的 Roudour 、 Stumdi 与 Mervent 三家教育机构，以及一家服务配音行业的翻译微型企业。资助来自学术机构与布列塔尼数字发展捐赠基金 Breizh Niverel ，其联系着地方企业与政策制定者，这种多方结构决定了方法必须同时回应技术可行性与社区接受度。

第一条线是数据权利意识行动。欧盟 2019/790 号指令建议为数据挖掘设立可退出的知识产权例外，而法国转位将其收窄至科研人员，官方对正当利益范围的解释直到 2025 年 7 月才发布。团队梳理了欧洲与法国法律状况，编写问答与可复制的简短标准表格，并提供一对一适配帮助。 outreach 归纳出 3 个关键因素，说明材料对自然语言处理的可用性，说明数字工具如何帮助机构利用自身材料，以及说明澄清权利的具体步骤与现成材料，其中第三点是决定性因素。

6 个月的行动带来实质解锁，Kerneveg 方言的两个档案得以开放，Marsel Gwilhou 的 20 h 录音采用 CC BY-SA 许可，Per Denez 的 150 h 录音采用 CC BY-NC-SA 许可并附带家事内容除外条款。除 20 h 外，商业使用至今被一致拒绝，使本地企业无法作为使用者与开发者参与。作者据此判断，原生开放权利的数据采集是语言保护与技术发展的可行策略，而权利沟通仍因伦理原因不可或缺，政策制定者对文化机构的支持十分关键。

第二条线与第三条线构成闭环。转写行动采取抽样多样文档并只做部分转写，以较快获得 Kerneveg 内部的声音多样性与方言谱，再用更好的预转写模型去预标注剩余部分。评测行动则先在 CV21 、 BSDB 与 KT 2025.0 的 20% 测试划分上比较现有模型，再做一次小规模微调以探测数据多样性的作用。原文未披露采样率、帧长、步长、码率与张量维度，因此无法给出帧率变化与特征形状，只能追踪系统级的数据流向与划分汇合点。

### 从贴近发音到标准正字法的转写规范

转写规范基于 ICOR 标准并由 2 位布列塔尼语语言学家在转写中适配，一位是音系学者，一位是句法学者，指南以维基形式发布并可由社区直接修改。团队在可能处沿用此前布列塔尼语识别项目的转写惯例，但严格避免翻译与纠错。6 个月后指南已足够稳健，可供另外 2 位语言学训练程度不一的转写员作为参照，这说明规范不仅是文本，更是可传递的协作工具。

BSDB 的例子解释了为何不能把标准化文本直接当作方言声学目标。同一句话在 BSDB 有贴近录音的地方写法与标准化改写两个版本，地方版保留 lâr 这类发音，标准版改写为 peurunvan 的 lavar ，并补出因辅音交替 b 变 v 而可推知的否定词 ne 。更关键的是两者词汇与句法已不同，一为带省略进行小品词的进行体结构，一为用知晓动词作习惯体助动的 Kerneveg 典型结构，且保留了第一人称主语配第三人称动词形态的罕见一致规则。该标准版对标准语读者友好，但在标准语与多数方言中并不合语法。

新建的 Korpus Treuzskrivyardurioù （KT）采取折中策略，大体按标准 peurunvan 拼写，但被判定与现有写法距离过远的方言形式按所听直接拼写，并用一致表记录这些个案。未发音的标点与大写予以保留，虽脱落但与韵律相关的成分用撇号标出，另设一层专门记录不确定个案的转写建议，供转写员之间讨论。并非所有文档在识别实验前都得到第二位专家的复核，这一缺口在解读金标准质量时需要记在心上。

以 1 秒 Kerneveg 自发访谈为贯穿样本，流程可按序理解。第一步用当时可得的 Duval-Guennoc 2025a 模型做词语与话语切分，尽管质量仍较低，但能给出初始边界。第二步人工按指南判定每个词用标准形还是按所听拼写，对脱落成分加撇号，对存疑处写入建议层。第三步将多样文档的部分转写汇成约 7 h 的 KT 2025.0 ，按 80% 训练与 20% 测试划分，分别流向微调与评测。由于原文未披露采样率与模型内部维度，本节不虚构任何张量形状与帧率数字。

### 在约 7 h Kerneveg 语料上继续微调 Whisper 的边界

相对最近基线的实质增量很集中，保留 Whisper small 的整体结构与 ArzhurKoadek/whisper-small-br 已在 CV17 上获得的标准朗读能力，将其继续适配到 Kerneveg 自发语。团队明确表示现阶段更关心数据多样性的探测，而非交付最终下游模型，又因先前比较显示模型尺寸对效果影响有限，故不做多尺寸扫描。信号规格方面，采样率、帧长、码率与通道数原文未披露，目标是提升常见词与访谈高频专门词的一致性，而非单纯压低某个全局数字。

训练设置披露得很少，微调在 Google Colab 提供的 T4 GPU （16 GB 显存）上约 2 h 完成 3 个轮次，评测时将语言标识强制设为布列塔尼语，词错误率 WER （词错误率）与字错误率 CER （字错误率）用 Vangberg 2025 年的工具计算。优化器、学习率、批大小、损失权重、冻结与更新边界以及梯度流向原文均未说明，因此无法判断是全参数更新还是只调部分模块，初学者应把此处记为未披露而非默认全量微调。

推理与部署路径同样不完整。转写工作流把低质量识别结果仅当作切分与预标注，人工仍是质量闸门。评测解码强制为布列塔尼语，但分块方式、流式缓存、前瞻窗口、采样步数、延迟、RTF （实时系数）与显存占用均未报告。对于代码切换录音中的法语片段，原文指出需要口语语种标识来实现法语与布列塔尼语系统的交替，但本次并未实现该多语模块。

下一步计划在文本中已有交代，将 BSDB 按主要地域变体拆分，将 KT 补写为更贴近期望输出的 peurunvan 版本以便比较两种策略，并已开始用原生开放权利的当代标准语口语约 4 h 扩充 KT 。这一安排呼应了小语料先用音系透明写法、数据充足后再挑战该假设的两步设想，即先实现声音到方言写法再到 peurunvan ，只是目前尚无足够数据检验第二步是否成立。

### 自发方言评测揭示的增益与跨域代价

评测协议与公平性前提需要先说清。CV21 验证集共 26.2 h 、201 个声音与 7,708 个不同句子，平均不足 3.2 s ，多为朗读，标准切分后仅 7.6 h 用于常规训练开发测试划分。BSDB 为 7,291 对共 18.5 h 的调查录音，覆盖传统方言，由 19 名志愿采集者历时约十年完成，其中 8 人提供地方写法与标准化两个版本。KT 2025.0 约 7 h ，取 20% 作测试。指标方向为 WER 与 CER 越低越好。公平性上，Vosk-BR 与 Whisper 系列的训练集从未发布，可能与 CV21 测试重叠，仅 KT 测试可视为未污染，因此前者的分数应理解为上限而非可比基线，且 BSDB 评测针对有时已属翻译的标准版。

已有基线表明朗读集上的数字不可外推。Vangberg 与 Farhat 在 CV11 上的评估报告 WER 高于 30% ，并发现用 8,000,000 词纯文本训练 KenLM 语言模型去支撑 CTC 解码，比直接端到端训练 Whisper 更有效。Duval-Guennoc 对 Hugging Face Hub 上 16 个布列塔尼语模型的比较显示，从 8,000,000 至 1,550,000,000 参数的规模与效果无明显相关，最好为 WER 0.33 与 CER 0.14 ，所有系统在 CV15 约 2 h 测试上都明显好于 32 min 电视节目 BB ，这与 CV 易得而易被反复微调有关。

本次对比延续了同一趋势，所有模型在 BSDB 上都显著差于在 CV 上的表现。在 KT 2025.0 的 20% 测试划分上，继续微调得到的 Whisper-small-KT2025.0 优于本次对比的其余模型，但在 CV21 上相对其基线出现退化。定性观察更具体，基线模型除发音特别清晰或特别标准处外词汇错误多，微调后常见词与访谈高频专门词明显改善，转写与发音更一致，基线对重复话语的系统性误写在微调后不再出现。这支持了只有多样且有记录的评测集才能做深入诊断的判断。

代价与未验证范围同样明确。全文只有 WER 与 CER ，没有人工听测 MOS 、 CMOS 、 ABX 及听众数与置信区间，也没有 UTMOS 、 DNSMOS 、 NISQA 等神经代理指标，更无方差报告，朗读韵律带来的混淆未被量化。说话人覆盖 excl? 儿童声音缺席，Gwenedeg 在现有数据中被边缘化，学习者变体需求虽被提出但未评测。已解锁的 170 h 多为 Kerneveg ，商业许可缺口与法语交替处理缺失意味着当前结论只适用于 Kerneveg 自发语的预转写辅助，尚不能推广到全方言统一输出。

### 污染假设未验证条件与工程选型前提

最大的方法假设是污染可控。作者承认在某版 CV 上微调又在另一版 CV 上评测时，污染高度可能且难以估计，但认为 KT 上的相对提升不受此影响，因为 KT 与既有训练集基本不重叠。这一辩护对多样性有益的结论成立很关键，初学者应理解其逻辑，跨 CV 版本的横向排名不可信，而 KT 带来的增益方向仍可参考，只是具体分差不宜当作稳定数值引用。

多项部署条件尚未验证。小语料用音系透明写法更优的假设需要足够数据才能挑战，目前两步策略的声音到方言写法再到 peurunvan 尚未实现可比实验。原文明确需要比 CV 更长的片段，以及会议式多交互与短信式少交互的不同韵律，学习者语音、儿童语音与 Gwenedeg 内部变异都缺 pilot 研究。法律上文化机构何为正当利益仍需政策支持，法语片段自动转写与语种标识交替也只停留在需求层面。

复现需要区分三件事，代码是否公开、权重是否提供下载、系统是否可直接运行。原文未提供经验证的代码与权重下载，本次也未确认任何长期可达的资源页。能依据的是 KT 2025.0 约 7 h 按 80% 与 20% 划分、语言标识强制为布列塔尼语、微调 3 个轮次的文字描述，以及维基上的转写指南与法律表格。2025.1 仅在规模上不同，实验对应的是 2025.0 ，复现时须锁定版本并自行实现划分与解码设置。

工程选型建议由此而定。若服务 Kerneveg 自发访谈的预标注，可在标准朗读基线上继续用小量方言数据适配，以换取常用词一致性与重复错误减少，但要接受在 CV 类朗读上退化的权衡。若目标是面向全方言的 peurunvan 输出，则应先拆分 BSDB 地域变体、补齐 peurunvan 参考版本并引入约 4 h 当代标准语增量，同时规划法语交替模块。长远看，原生开放权利采集比解锁旧档案更可持续，旧档案中约半数无明确权利人、商业使用长期被拒的教训应计入成本。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率、帧长、步长、码率、通道数与特征维度原文未披露；评测涉及平均不足 3.2 s 的朗读短句与自发访谈长片段，方言覆盖 KLT 群体与标准语，前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：训练与评测使用 CV21 验证集 26.2 h、201 个声音与 7,708 个不同句子，BSDB 7,291 对共 18.5 h，KT 2025.0 约 7 h 按 80% 训练与 20% 测试划分，新转写总量 13 h，另有约 170 h Kerneveg 录音已获许可待转写
- **算力与训练耗时**：微调使用 Google Colab 提供的 T4 GPU （16 GB 显存）约 2 h 完成 3 个轮次，其余对比模型的训练硬件、步数与耗时原文未披露
- **核心超参数与配置**：在 ArzhurKoadek/whisper-small-br 基础上继续微调 3 个轮次，解码时语言标识强制为布列塔尼语，优化器、学习率、批大小、损失权重与冻结范围原文未披露
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐与显存占用，仅说明转写流程中使用 Duval-Guennoc 2025a 模型做词语与话语切分且质量仍较低，评测解码强制为布列塔尼语
- **开源产物与协议状态**：原文未提供经验证的代码与权重下载，KT 语料库标注版本 2025.1 已存档而实验使用 2025.0，转写指南与法律指南等发布于维基页面但本次未确认可达，音频开放许可状态以正文所述为准
- **附录与补充材料要点**：原文未设附录，参考文献列出 NALBB、ALCAM、BWD 与 CV 各版本及 KT，讨论部分指出 CV 跨版本训练与评测污染高度可能但难以估计

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.7/10** | 创新 6.4/10 | 技术严谨 7.0/10 | 实验充分 5.6/10 | 清晰度 5.4/10 | 影响力 5.0/10 | 开源 0.0/10 | 可复现 4.7/10 | 工程/实践 6.2/10
- 排名：后50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.113`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.113/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.113.pdf)
- DOI：`10.18653/v1/2026.lrec-1.113`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：6个月权利疏通解锁Marsel Gwilhou 20h CC BY-SA与Per Denez 150h附条件开放音频，并提供极简授权表格与法律综述等可复用治理工具。

- 核心优势：基于ICOR改编的living转写指南坚持按所听记录、撇号标记脱落并设建议层，6个月后可支撑2名新转写者并产出总量13h的KT语料。

- 核心优势：并置BSDB自发方言、CV21朗读与KT访谈统一以WER/CER度量，揭示单一CV评测高估方言自发语音稳健性的问题并标注污染上限。

- 主要短板：Whisper-small-KT2025.0在BSDB/CV21/KT各列均无可核对数值，仅以定性描述称KT最优伴随CV退化而无法逐格核对。

- 主要短板：微调仅说明T4上约2h完成3个轮次，未说明采样率、损失权重、学习率、批量、优化器与冻结范围等关键训练配置。

- 主要短板：gweltou行CV21的WER1.87/CER1.73高于BSDB的0.92/0.58，与正文所有模型在BSDB上差于CV的概括存在出入且原文未解释。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
