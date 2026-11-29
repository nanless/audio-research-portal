---
title: "StarDrinks: An English and Korean Test Set for SLU Evaluation in a Drink Ordering Scenario"
date: 2026-11-28
draft: false
description: "针对受控评测难以反映真实点单中品牌新词与自发迟疑的问题， StarDrinks 以 2,500 份真实收据经结构扩增、自发录音与人工校对构建英语 255 条与韩语 295 条的双语测试集， GPT-4o 在人工转写加 3 示例下达到英语 87.06% 与韩语 89.83% 的无序完全匹配率，而自动识别与 0 示例链路仍损失超过 10 个百分点，最高分距离实用所需的近乎完美仍有差距。"
tags: ["基准测试", "数据集构建", "语音识别", "口语理解"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "真实收据驱动的英韩双语饮品点单理解测试集"
paper_digest_original_title: "StarDrinks: An English and Korean Test Set for SLU Evaluation in a Drink Ordering Scenario"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.453"
paper_digest_workbench_source_sha256: "39440cc66655be10b622ef1ffbfeaf63fa753fee3b12714507279fa0f3933e91"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.453/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.453.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "口语理解"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对受控评测难以反映真实点单中品牌新词与自发迟疑的问题， StarDrinks 以 2,500 份真实收据经结构扩增、自发录音与人工校对构建英语 255 条与韩语 295 条的双语测试集， GPT-4o 在人工转写加 3 示例下达到英语 87.06% 与韩语 89.83% 的无序完全匹配率，而自动识别与 0 示例链路仍损失超过 10 个百分点，最高分距离实用所需的近乎完美仍有差距。"
paper_digest_reader_sections: [{"heading":"受控评测为何难以覆盖真实饮品点单的语言变异","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从真实收据到双语测试集的三段式构建流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"结构扩增与双语示例如何固定评测难度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"无脚本录音与人工校对如何保留自发语音现象","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"识别误差与示例数量如何决定槽位填充成败","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"小规模双语测试集的适用边界与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["NAVER LABS Europe, France"],"name":"Marcely Zanon Boito"},{"affiliations":["NAVER LABS Europe, France"],"name":"Caroline Brun"},{"affiliations":["NAVER LABS Europe, France"],"name":"Inyoung Kim"},{"affiliations":["NAVER LABS Europe, France"],"name":"Denys M. PROUX"},{"affiliations":["NAVER LABS Europe, France"],"name":"Salah Ait-Mokhtar"},{"affiliations":["NAVER LABS Europe, France"],"name":"Nikolaos Lagos"},{"affiliations":["NAVER LABS Europe, France"],"name":"Jean-Luc Meunier"},{"affiliations":["NAVER LABS Europe, France"],"name":"Ioan Calapodescu"}]
paper_digest_abstract_sha256: "dbccae247169f70df6be6f8e47f4594ef33b767452d141ca116d5b0aafc55bee"
paper_digest_sidecars: {"citation.bib":{"sha256":"992a39669007ed32971dc9c5c7d14b7f25580cc67227a90c7a629f6d4a72eee4","url":"/audio-research-portal/client/papers/2026-11-28/conference-470a7355db1d027bfe51f50a/citation.bib"},"citation.json":{"sha256":"287f63aaa3d31f9d4706bc2666770397b172bdb6952b756d42f2a2349015dbd9","url":"/audio-research-portal/client/papers/2026-11-28/conference-470a7355db1d027bfe51f50a/citation.json"},"citation.ris":{"sha256":"539ccd360ac741725d65d604c7f216343315228f1455056aaa8b5faf26956be7","url":"/audio-research-portal/client/papers/2026-11-28/conference-470a7355db1d027bfe51f50a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a41c396ffc67ed45458f3bab469ed935e19b7b4c4f2b71acb173f0a4580b463b","url":"/audio-research-portal/client/papers/2026-11-28/conference-470a7355db1d027bfe51f50a/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.453"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.453"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.453"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.453/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.453.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "aa0bd5ed4677fba397768f2bf35e0fb7a0214821ecf20fe53f318ccfff33a557"
paper_digest_api_reader_plan_sha256: "77339d09f0efdbc8fd57d8d8f83412219610750ff7026e4b15042aceaa1ba775"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f68be177b40edefb361960e2a1973e7a05742601c4755fde48c49cd74904b96d"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c639a5efb24d2daedb2fdf7441e928a6ab60a8e4614c4482f186e4984a3356f3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d432627c6fb8823019dad70691db278f3445b12150f771b391886deee73a2f6e"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8ce44e312c44563863e1ea965128d8b2f29663d186eff67fba9f7b61421f313d"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.spoken-understanding","label":"口语理解"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 真实收据驱动的英韩双语饮品点单理解测试集

> 英文题目：*StarDrinks: An English and Korean Test Set for SLU Evaluation in a Drink Ordering Scenario*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.453`
> DOI：`10.18653/v1/2026.lrec-1.453`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.453/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.453.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[口语理解](/audio-research-portal/papers/?concept=task.spoken-understanding)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.3/10 | 技术严谨 6.2/10 | 实验充分 6.4/10 | 清晰度 7.0/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Marcely Zanon Boito：NAVER LABS Europe, France
- Caroline Brun：NAVER LABS Europe, France
- Inyoung Kim：NAVER LABS Europe, France
- Denys M. PROUX：NAVER LABS Europe, France
- Salah Ait-Mokhtar：NAVER LABS Europe, France
- Nikolaos Lagos：NAVER LABS Europe, France
- Jean-Luc Meunier：NAVER LABS Europe, France
- Ioan Calapodescu：NAVER LABS Europe, France

## 📌 核心摘要

**问题与瓶颈：** 饮品点单看似简单，实际输入为自发语音，输出为结构化槽位集合，单次点单最多包含 6 杯饮品，涉及 15 种槽位与 45 种饮品类型，还包括尺寸、温度、牛奶种类、糖浆用量、奶油与配料等组合，以及品牌专有名称。现有自然语言理解（NLU, natural language understanding）与口语理解（SLU, spoken language understanding）评测多依赖干净、结构规整的文本与有限词表，难以覆盖犹豫、自我纠正、重复与口语化简称等现象。公开资源中缺乏口语饮品点单数据，韩语语音评测资源尤其稀缺，导致模型在受控条件下表现尚可，面对未见命名实体与多属性组合时泛化困难。本文为此构建英韩双语测试集，以真实点单变异与自然口语现象检验识别与理解的鲁棒性。

**核心思路与方法架构：** 与最接近的食品点单文本数据集相比，本文实质增量在于以真实收据驱动构建语音测试集，保留现有识别与语言模型不变而提供新的评测基准。流程沿单条收据展开，收据列出饮品与数量、尺寸、温度及定制选项，母语说话人按收据用自然口语录制完整点单，音频经自动语音识别（ASR, automatic speech recognition）模型 whisper-large-v3 生成初版转写，再由作者人工核对槽位与转写并剔除未按要求完成样本。结构生成从 2,500 张真实收据出发，经语义模式替换扩充至最多 83,974 种结构，优先保留低频结构以提升多样性，再采样覆盖全部属性值对的 326 种结构用于录制，最终保留英语 255 条与韩语 295 条样本，对应时长为 53 min 与 45.7 min，平均话语长度为 12.4 s 与 9.3 s。评测阶段冻结识别与语言模型，仅以零样本与少样本提示完成槽位填充，属于离线评测，未涉及流式约束，原文未说明音频采样率等信号细节。

**关键实验与核心代价：** 在自动语音识别评测中，whisper-large-v3 的词错率（WER, 越低越好 ↓）在英语上为 9.2%，在韩语上为 22.9%，字符错率（CER, 越低越好 ↓）分别为 3.6% 与 7.3%，原文将其归因于语言模型未见过领域专有词表。在槽位填充评测中，使用 GPT-4o 模型时，金标转写加 3-shot 设置的无序精确匹配准确率（UEM, 越高越好 ↑）在英语上为 87.06%，在韩语上为 89.83%，槽位 F1（Slot F1, 越高越好 ↑）分别为 98.04% 与 98.76%。同一语言模型下，自动转写加零样本设置的 UEM 在英语上为 60.00%，在韩语上为 67.80%，低于对应的金标转写零样本结果，原文报告的降幅为英语 11.76 个百分点与韩语 17.96 个百分点。在 3-shot 设置下自动转写与金标转写的差距缩小至英语 2.75 个百分点与韩语 5.08 个百分点，且 3-shot 结果高于零样本结果，原文报告的提升为英语 15.3 个百分点与韩语 4.07 个百分点。关键消融显示少样本示例有助于抵抗识别噪声，但最佳 UEM 仍未达到面向用户部署所需的近乎完美水平，且英语因表达更灵活而略难于韩语。本文未提供人工主观听测，理解任务以槽位准确性为核心，原文也未披露训练、推理或部署成本，免训练基线无需额外拟合。

**适用边界与深读导览：** 结论成立前提为单轮、单一订购意图、英韩双语桌面录音条件，不覆盖多轮澄清、店内噪声、远场拾音与实时交互等部署场景，且口语中的犹豫与重复未作专门标注。数据集已发布下载页，可对照示例音频与转写观察品牌词误识现象，但不宜虚构听感结论。需深究模式替换细节、槽位取值表、提示词与分语言误差示例，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 受控评测为何难以覆盖真实饮品点单的语言变异

大语言模型与语音助手已用于个人助理与客服点单等日常交互，但评测多依赖干净工整的输入与有限词表，难以反映自发语音的语言变化与上下文复杂性。饮品点单看似简单，实则包含饮品类型、杯型、冷热、牛奶偏好、糖浆与配料等多属性组合，表达顺序多变且常用品牌专有词，还伴随迟疑、自我纠正、言语不流畅与韵律提示，对语义解析提出更高要求。

论文聚焦单轮点单，顾客一次交互完成下单，意图固定为点单而不设意图分类标签。单份订单最多包含 6 杯饮品，共涉及 15 个槽位与 45 种饮品，每杯需交代数量、杯型、冷热与定制。创建起点为来自韩国某连锁咖啡店的 2,500 张真实收据，经语义图式替换杯型、冷热与配料等要素生成多达 83,974 个结构，其中低频结构优先以提升多样性，再抽取覆盖全部属性值对的 326 个结构用于口述采集。

已有资源难以覆盖该场景，SNIPS 覆盖 7 类意图如预订餐厅与评价书籍，ATIS 面向航空旅行的航班与票价等槽位，SLURP 提供多域虚拟助理口语并标注 18 类意图与 50 余类槽位，MASSIVE 扩展至 51 种文本语言而 Speech-MASSIVE 覆盖 12 种语音，FSC 以动作、对象与位置三元组标注家居指令，STOP 则基于 TOPv2 覆盖 8 个领域并包含逾 200,000 条音频，FoodOrdering 聚焦 5 家店铺的英语食品点单文本。在上述资源中仅 Speech-MASSIVE 包含韩语语音，且均未覆盖口语饮品点单。

StarDrinks 为补齐空白而设，提供英语与韩语的语音特征、人工校对转写与槽位标注，支持语音到槽位、转写到槽位与语音到转写 3 种评测，重点考验对未见命名实体的泛化。语音经母语者看着收据自发口述采集，英语口述多含迟疑标记或重复，但采集时未刻意引导言语不流畅，论文亦未对不流畅单独标注。采集经众包平台分英语与韩语两轮进行，录制界面呈现收据并要求交代数量、杯型与定制，录后可用重放确认并重录，转写初稿与槽位均经作者人工核对，任务执行有误则整条删除。

### 从真实收据到双语测试集的三段式构建流程

构建流程从韩国某连锁咖啡店的 2,500 份真实收据出发，先用语义模式替换饮品、杯型、温度与配料等元素，优先扩增低频结构，最终生成最多 83,974 种结构，再采样 326 种保证每个属性值至少出现一次，兼顾菜单全覆盖与分布代表性。随后通过众包采集自发语音，最后经自动转写与人工校对输出测试集，全程围绕真实订单形态展开，未引入人工编写的脚本语句。

下面流程示意从左到右串起全部环节，建议沿黑色粗箭头阅读，先看左侧咖啡杯与收据图标，再看中间 3 个浅黄面板内的上下图标与文字说明，最后落到右侧双层咖啡杯图标，注意每个面板底部棕色标题标明的阶段名称，整体为单向推进无分支回路，对照图标颜色可把握数据形态变化。

[![原论文 Figure 1：StarDrinks data generation pipeline overview.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/b1567d6e9c3e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/b1567d6e9c3e/figure-1.png)

*论文图 1：从真实收据经结构创建、采集活动与输出验证到双语测试集的单向构建流程（原论文 Figure 1）。*

图中左侧为真实收据的咖啡杯加账单图标，中间第一面板上方为树状结构生成图标并标注结构数据生成，下方为饼图并标注代表性订单子集，第二面板上方为标注 EN 与 KO 的双人头像并标注说话人招募，下方为带声波的麦克风并注明无脚本自发点单，第三面板上方为对话加文档图标并标注自动转写，下方为铅笔加对错标记并注明转写与槽位人工校对，右侧为分别印有韩国与英国旗帜的双层杯测试集图标。

若以一份两杯收据为例，数据按收据表格、结构字典、语音波形、转写文本与槽位字典五步流转，原文未披露采样率、帧长、步长、特征维度与张量形状，无法给出逐帧维度与帧率变化，只能追踪逻辑形态。与 FoodOrdering 等文本众包相比，实质增量在于双语语音、自发无脚本口述与品牌新词覆盖，保留单轮单意图设定，评估时语音先送识别再送语言模型，全程冻结参数仅靠提示驱动。

### 结构扩增与双语示例如何固定评测难度

结构生成用一张槽位表约束替换，槽位涵盖浓缩增减、咖啡豆、巧克力浓度、定制、淋酱、饮品类型、牛奶量、牛奶种类、数量、杯型、糖浆量、糖浆口味、温度、水冰量与奶油量等 15 类，饮品类型多达 45 种，数量取 1 至 12 ，杯型为大杯、中杯与小杯等，温度为热与冰两档。替换时保持兼容组合，优先保留低频结构以提升多样性，最终从 83,974 种中抽出 326 种用于录音，确保每个属性值至少被说一次。

下面示例图分上下两排对照语音与结构标注，建议先看每排左侧气泡内的自然语句与颜色高亮，再看右侧对应 JSON 字典中的大写槽位名与小写取值，比较英语一次点三杯与韩语单杯多定制的表达差异，体会语序与省略的不同处理，注意颜色与取值的对应关系。

[![原论文 Figure 2：StarDrinks data examples from the English (top) and Korean (bottom) splits.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/b1567d6e9c3e/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/b1567d6e9c3e/figure-2.png)

*论文图 2：英语多杯与韩语单杯的自然语句气泡与对应 JSON 槽位字典对照示例（原论文 Figure 2）。*

上排英语一次点三杯，均含数量、杯型与冰饮温度，气泡中棕色、蓝色与紫色 3 段分别对应三杯，右侧 3 个字典逐杯给出 DRINK_TYPE 、 NUMBER 、 SIZE 与 TEMPERATURE ，取值如 cafe_americano 、 classic_milk_tea 与 grapefruit_honey_black_tea 。下排韩语为单杯冰布隆迪拿铁，要求多加牛奶、去冰、减两份浓缩并指定大杯，右侧字典给出 TEMPERATURE 、 DRINK_TYPE 、 MILK_AMOUNT 、 WATER_ICE_AMOUNT 、 ADDING_SHOT 、 SIZE 与 NUMBER ，颜色与文字逐段对应，展示了定制密集时的表达形态。

为理解评测规模，先看验证后统计，英语经剔除后保留 255 条，韩语保留 295 条，合计槽位分别为 2,058 个与 2,423 个，说话人分别为 32 名与 29 名，总时长与平均时长共同决定识别与理解难度，下表将五项统计并列呈现，便于对照两语种的密度差异。

| 统计项 | 英语 | 韩语 |
| --- | --- | --- |
| 验证样本数 | 255 | 295 |
| 槽位数合计 | 2,058 | 2,423 |
| 说话人数 | 32 | 29 |
| 总时长 | 53 min | 45.7 min |
| 平均话语时长 | 12.4 s | 9.3 s |

表中总时长英语为 53 min 、韩语为 45.7 min ，平均话语时长英语为 12.4 s 、韩语为 9.3 s ，两者相乘与总时长基本吻合，英语平均更长与表达更灵活有关。采集时英语每份收据平均花费 66.4 s 、韩语为 51.7 s ，英语原始录音 291 条经校验剔除 36 条，韩语 295 条全部保留，总体规模虽小但每条包含多槽组合，考验模型的组合泛化能力。

### 无脚本录音与人工校对如何保留自发语音现象

采集通过 Prolific 平台分英语与韩语两批进行，英语招募位于英国的 32 名母语者，年龄 21 岁至 50 岁，要求使用桌面或笔记本加麦克风，每人查看 10 份收据限参加一次会话，构成中男性占 56.3% 、女性占 43.7% 。韩语因合格者较少放宽至英国与美国的 29 名韩语母语者，每人最多完成 3 个会话，男性占 31% 、女性占 69% ，报酬均为每小时 10.66 英镑，屏幕只显示收据不给脚本，允许同义词缩写，每杯须一次说清数量、杯型、定制与温度，可试听重录。

下面录音界面截图还原参与者实际看到的布局，建议从上向下阅读，先看顶部用户信息与统计栏的文字，再看中部黑色表格中数量、饮品选项、杯型与温度四列的排布，最后注意底部红色开始录音与灰色试听、下一页三按钮的交互逻辑，理解无脚本任务的约束条件。

[![原论文 Figure 3：An example from our recording session for English.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/b1567d6e9c3e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/b1567d6e9c3e/figure-3.png)

*论文图 3：众包录音界面截图含用户信息、订单表格与录音试听按钮布局（原论文 Figure 3）。*

图顶部左侧显示用户名、研究编号 PS4 、会话编号与语言 en-US ，右侧显示已完成话语 0 / 1 ，中部黑底表格列出 1 杯草莓巴西莓柠檬特调大杯与 5 杯冰大杯美式，列头为数量、饮品选项、杯型与温度，底部红色按钮为开始录音，灰色按钮分别为试听与下一页，虚线分隔行与橙色进度线清晰可辨，遮挡部分为隐私信息。

下面提示词截图展示供给语言模型的槽位填充指令结构，建议先看顶部系统角色与含模式的用户说明，再看中间对原子值与纯 JSON 输出的要求，最后细读底部 3 个输入输出示例，理解零示例与 3 示例设置的差别，以及模式如何约束输出字典的键名。

[![原论文 Figure 4：An example of prompt for NLU (3-shots, English).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/b1567d6e9c3e/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/b1567d6e9c3e/figure-4.png)

*论文图 4：供给语言模型的槽位填充提示词结构与三个输入输出示例（原论文 Figure 4）。*

图中提示先给出全部槽位类型与取值的模式，再要求分析输入语句并只输出 JSON 订单列表，示例覆盖单杯与多杯，输出字典包含 DRINK_TYPE 、 NUMBER 、 TEMPERATURE 与 SIZE 等大写键。验证阶段作者用 whisper-large-v3 预转写后逐条核对语音、转写与槽位的一致性，不合格则删除，未标注迟疑因识别模型会自动规整，但定性观察显示英语多含迟疑标记与重复，韩语相对规整。

### 识别误差与示例数量如何决定槽位填充成败

评测沿 3 条路径展开，语音到文本用 WER 与 CER ，文本到槽位与语音经识别到槽位用无序完全匹配率 UEM 与槽位 F1 ， UEM 要求整单所有槽位值集合完全一致且不计顺序，槽位 F1 只看单槽命中，两者方向均为越高越好，识别用冻结 whisper-large-v3 ，理解用冻结 GPT-4o ，提示含完整模式，比较人工转写与自动转写、 0 示例与 3 示例，未安排人工听测，全部为客观指标，未报告方差与置信区间。

先看识别难度，英语与韩语均用同一识别模型零样本转写，经 MMS 归一化后计分，数值越低越好，下表列出两语种的 WER 与 CER ，可与后文槽位损失对照，理解品牌新词与自发语音对识别的影响程度，为链路误差分析打下基础。

| 语言 | WER | CER |
| --- | --- | --- |
| 英语 | 9.2 | 3.6 |
| 韩语 | 22.9 | 7.3 |

表中英语 WER 为 9.2 、 CER 为 3.6 ，韩语 WER 为 22.9 、 CER 为 7.3 ，韩语约为英语的 2 倍以上，定性示例显示流利输出虽顺但品牌新词常被近音替换，如 grande 被写作 grand eyes ， strawberry yogurt 被误作 tool to roll over your gut ， youthberry 与 yuja mint 也被改写，说明语言模型未见域内词表是主因，菜单变化时的新词适应仍是开放难题。

再看理解结果，人工转写代表理解上限，自动转写代表真实语音链路， 0 示例考验模式依从， 3 示例考验示例纠错，下表保留全部 4 种组合与所用识别模型，两语种的 UEM 与槽位 F1 并列，表头括号内百分号表示数值含义，方向均为越高越好，重点观察示例带来的增益与识别噪声造成的损失。

| Configuration | ASR Model | English UEM (%) | English Slot F1 (%) | Korean UEM (%) | Korean Slot F1 (%) |
| --- | --- | --- | --- | --- | --- |
| Gold Trans. + 3-shots (NLU) | None | 87.06 | 98.04 | 89.83 | 98.76 |
| Gold Trans. + 0-shot (NLU) | None | 71.76 | 94.51 | 85.76 | 97.75 |
| ASR + 3-shots | Whisper-large-v3 | 84.31 | 97.37 | 84.75 | 97.45 |
| ASR + 0-shot | Whisper-large-v3 | 60.00 | 89.96 | 67.80 | 93.72 |

表中人工转写加 3 示例为上限，英语 UEM 为 87.06% 、槽位 F1 为 98.04% ，韩语为 89.83% 与 98.76% ， 0 示例时英语降至 71.76% 、韩语降至 85.76% ，换用自动转写后 0 示例英语仅 60.00% 、韩语 67.80% ， 3 示例可拉回至 84.31% 与 84.75% ， 0 示例链路损失达 11.76 与 17.96 个百分点， 3 示例损失收窄至 2.75 与 5.08 个百分点， 3 示例较 0 示例提升 15.3 与 4.07 个百分点，韩语上限高于英语 2.77 个百分点，额外 6 示例与 10 示例未再提升，槽位 F1 始终高于 89.96% ，最高分仍未达实用要求。

### 小规模双语测试集的适用边界与复现核对

#### 任务范围与结构数据准备

适用边界首先在于任务与数据来源，意图固定为点单而不做意图分类，评估限于单轮交互，单份订单最多包含 6 杯饮品，共涉及 15 个槽位与 45 种饮品。结构数据始于来自韩国某连锁咖啡店的 2,500 张真实收据，经语义图式替换饮品类型、规格、温度与配料等要素并优先保留低频组合，最多生成 83,974 个结构，再抽取覆盖全部属性取值至少一次的 326 个结构用于录制。

采集通过 Prolific 平台分英语与韩语两批进行，要求受试者按屏显收据以自然口吻点单，可使用常见同义词与缩写，每杯饮品用一句话说清数量、规格、定制与温度，录后可用重播确认并重录。英语组为位于英国的 32 名母语者，年龄为 21 岁至 50 岁，需使用桌面或笔记本电脑麦克风，每人完成 10 张收据且每人仅参与一轮，平均每张耗时 66.4 秒；韩语组为居住于英国与美国的 29 名母语者，每人最多完成 3 轮，平均每张耗时 51.7 秒。

#### 采集执行与校验评估

输出校验先用 whisper-large-v3 生成近似转写，再由作者人工核对语音是否对应结构槽位与转写是否忠实语音，发现不符即修正，任务执行错误则删除对应话语，最终英语收集 291 条并保留 255 条，韩语收集 295 条并保留 295 条。标注由作者完成，其中包括完全流利的英语使用者与一名韩语母语者。采集只展示收据以诱发自发表达，未鼓励不流畅表达亦未单独标注，而该识别模型训练时倾向忽略此类现象，定性检查仍在多数英语输出中发现迟疑标记或重复。

评测比较人工转写与自动转写、零样本与三样本条件，以 UEM（无序精确匹配准确率）衡量整句槽位集合完全一致的比例，以槽位 F1 值衡量槽位级别表现，转写评分前均经文本归一化。总量仅 550 条有效样本，对应 2,058 个英语槽位与 2,423 个韩语槽位，累计时长为 53 分钟与 45.7 分钟，平均每条时长为 12.4 秒与 9.3 秒。

工程选型上，该规模不宜直接当作训练集使用，论文亦指出接近完美理解仍需大量域内或合成适应数据。论文把上下文偏置与测试时自适应视为更有前景的开放式解法，即使菜单已知也应预期新品持续出现。年龄集中于 21 岁至 50 岁，英语组男性占 56.3% 而女性占 43.7%，韩语组男性占 31% 而女性占 69%，加之单意图而不设意图标签，均需在选型时予以考虑。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道数、前瞻延迟与 RTF ，仅给出总时长与平均话语时长
- **训练与评测数据**：无模型训练阶段，评测为 StarDrinks 英语 255 条与韩语 295 条，槽位 2,058 个与 2,423 个，结构源自 2,500 份真实收据扩增至 83,974 种再采样 326 种
- **算力与训练耗时**：原文未披露训练硬件与耗时，无模型训练阶段，评估使用 whisper-large-v3 与 GPT-4o 冻结推理，推理硬件原文未披露
- **核心超参数与配置**：无优化器与学习率，提示设置为 0 示例与 3 示例，英语另试 6 示例与 10 示例未提升，温度与损失权重原文未披露
- **推理速度与部署开销**：参数量、显存、延迟、 RTF 与 TTFA 原文未披露，仅报告识别与理解准确率
- **开源产物与协议状态**：原文称数据集可在欧洲实验室页面获取但本次未确认可达，未披露采集代码、评估脚本与权重下载，系统不可直接运行
- **附录与补充材料要点**：附录列出 15 个槽位含义与全部取值，参考文献覆盖口语理解资源，许可限制与失效案例原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.1/10** | 创新 6.3/10 | 技术严谨 6.2/10 | 实验充分 6.4/10 | 清晰度 7.0/10 | 影响力 5.4/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.453`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.453/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.453.pdf)
- DOI：`10.18653/v1/2026.lrec-1.453`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从2500张真实收据合成最多83974种结构并采样覆盖全部属性值对的326种，保证菜单泛化检验。

- 核心优势：同一测试集统一支持语音到槽位、转写到槽位与语音到转写三类评测并量化金标与自动转写噪声传导差距。

- 核心优势：仅展示收据的自发口语采集保留犹豫重复现象，并经作者人工双重一致性核对与剔除，流程完整可核查。

- 主要短板：韩语样本来自英美而非韩国本土且仅桌面麦克风录音，未覆盖店内噪声远场与多轮澄清场景。

- 主要短板：6-shot与10-shot负结果未报告具体数值且ASR误差仅定性示例无置信区间，统计支撑明显不足。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
