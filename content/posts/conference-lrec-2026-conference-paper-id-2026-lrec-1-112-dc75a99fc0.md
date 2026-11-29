---
title: "Adapting Pretrained Models to Endangered Languages in Japan: A Comparative Study on Ryukyuan and Ainu Speech Recognition"
date: 2026-11-28
draft: false
description: "针对琉球语首里方言与阿伊努语沙鲁方言的低资源识别难题，研究对比多语言预训练与仅用 90,251 小时日语预训练的 JP-90k，发现后者在同尺寸下四组评测均最优并在 1 小时以下优势最显著、3 到 5 小时即收敛，代价是仍需大规模日语预训练且跨领域绝对错误仍高达 9.2% 与 19.0%。"
tags: ["迁移学习", "低资源", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "日语大规模预训练如何支撑琉球语与阿伊努语低资源识别"
paper_digest_original_title: "Adapting Pretrained Models to Endangered Languages in Japan: A Comparative Study on Ryukyuan and Ainu Speech Recognition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.112"
paper_digest_workbench_source_sha256: "31bcdf59fc4662c1f421ac7765cdad7ce8c45761f101b6116796e6596cb404f8"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.112/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.112.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "针对琉球语首里方言与阿伊努语沙鲁方言的低资源识别难题，研究对比多语言预训练与仅用 90,251 小时日语预训练的 JP-90k，发现后者在同尺寸下四组评测均最优并在 1 小时以下优势最显著、3 到 5 小时即收敛，代价是仍需大规模日语预训练且跨领域绝对错误仍高达 9.2% 与 19.0%。"
paper_digest_reader_sections: [{"heading":"琉球语首里方言与阿伊努沙鲁方言为何难以直接训练高精度识别","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三路预训练模型的实质差异与日语专用模型的信号规格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从词典朗读到传说讲述的划分与一秒音频的张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"日语预训练在四组评测中的排序与随数据量的收敛","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"误差类型与特有音位的互补弱点及跨领域曲线","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仅覆盖两方言与离线评测的边界及复现选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["NTT Human Informatics Laboratories","Kyoto University"],"name":"Kohei Matsuura"},{"affiliations":["NTT Human Informatics Laboratories"],"name":"Takanori Ashihara"},{"affiliations":["Kyoto University"],"name":"Tatsuya Kawahara"}]
paper_digest_abstract_sha256: "e846135756c104166b338c4cedfd07553ed7f8b7399a65dce986868e4559790e"
paper_digest_sidecars: {"citation.bib":{"sha256":"6695674338c5322c2b24fafde32d9322604a135a2e3dd66aa9a0ae0181656855","url":"/audio-research-portal/client/papers/2026-11-28/conference-dc75a99fc0084e36ceafcf1e/citation.bib"},"citation.json":{"sha256":"6584e0c7bdfa3b53f3fa9a342e4a4bd6edd24ba04b5d43651715ff5f5789308d","url":"/audio-research-portal/client/papers/2026-11-28/conference-dc75a99fc0084e36ceafcf1e/citation.json"},"citation.ris":{"sha256":"139d15739e205a5d4667218d2ee8b7f15a45709c7ff01e445a36837cd3f24b35","url":"/audio-research-portal/client/papers/2026-11-28/conference-dc75a99fc0084e36ceafcf1e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f5d8e083a7565cf42fd863b97d847fc937a8bcf113cfa7a2eb51bfbc49349e01","url":"/audio-research-portal/client/papers/2026-11-28/conference-dc75a99fc0084e36ceafcf1e/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.112"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.112"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.112"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.112/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.112.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9694d68208fe3da915f3114d62f7dac58a8d6b2a528498b2d9377d206068032a"
paper_digest_api_reader_plan_sha256: "f906c2356cb851a478bcf3d9eac4e083a5fbe65b86fb7891ef96768f76793f1d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7ae26cb6d48c4a9bc80387e582363d835eee08e71aa588df299e3b24c245a315"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9d76349cdea246ddcd2ab4aa0d75388db65193d5f4ae7b3d255130a4c18691e9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "574f7f4336a863037f2300ca9d1f171373baf77de9154c4a55fbd83b9ecc1d79"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "43f3742282301ed6203315f0d2c6529be279097c2f124061262af38b522ac7f8"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.transfer","label":"迁移学习"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "迁移学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 日语大规模预训练如何支撑琉球语与阿伊努语低资源识别

> 英文题目：*Adapting Pretrained Models to Endangered Languages in Japan: A Comparative Study on Ryukyuan and Ainu Speech Recognition*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.112`
> DOI：`10.18653/v1/2026.lrec-1.112`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.112/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.112.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 6.1/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 5.2/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.7/10

排名：前50% | 文档类型：应用研究

## 👥 作者与机构

- Kohei Matsuura：NTT Human Informatics Laboratories；Kyoto University
- Takanori Ashihara：NTT Human Informatics Laboratories
- Tatsuya Kawahara：Kyoto University

## 📌 核心摘要

**问题与瓶颈：** 本文任务为濒危语言自动语音识别 (automatic speech recognition, ASR)，输入为琉球语首里方言与阿伊努语沙流方言的连续语音，输出为音节转写再映射为字符的文本。现存转写依赖精通目标语言的专家逐句听写，耗时且成本高，而目标配对数据仅 10 小时与 32 小时量级，难以直接训练实用模型。多语言大规模预训练虽能缓解数据稀缺，但其预训练语言与目标语言在谱系与音系上距离较远，跨语言迁移时对未见说话人与域外录音条件的泛化仍不可靠。琉球语与日语同属日本语系但互通困难，阿伊努语则允许闭音节并以人称标记屈折动词，与日语差异显著，统一建模需兼顾亲属语言知识与特有音素。

**核心思路与方法架构：** 与直接复用多语言 Whisper 与 XLS-R 的路线相比，本文增量在于以 90,251 小时日语弱监督数据单独预训练日语专用模型 JP-90k，保留 Conformer 编码器加 Transformer 解码器结构，再在目标语言上微调。沿单条 1 秒输入看，80 维对数梅尔滤波器组 (log-Mel filterbank) 特征以 25 ms 窗与 10 ms 移提取得到 100 帧 × 80 维表示，经 4 层卷积 4 倍下采样后送入 17 层编码器与 12 层解码器，模型维度为 512，含 12 个注意力头。XLS-R 分支则直接输入原始波形经可学习卷积提取特征，并以连接主义时间分类 (connectionist temporal classification, CTC) 损失微调，其余模型以交叉熵损失在 191 个琉球语音节与 488 个阿伊努语音节上建模，解码束宽为 4。JP-90k 参数量为 167M，小于 Whisper-S 的 244M 与 XLS-R 的 317M，远小于 Whisper-L 的 1.55B，论文未说明冻结层，推断为全参数微调，论文未说明流式或实时，按描述为整句解码，以亲属与接触语言的大规模数据对齐目标音系来应对小样本泛化。

**关键实验与核心代价：** 在琉球语词典内测 eval1 与未见说话人故事 eval2 上，以字符错误率 (character error rate, CER, 越低越好 ↓) 衡量，JP-90k 的 CER 为 4.1%，低于最强同量级基线 Whisper-S 的 4.4%；在 eval2 上 JP-90k 的 CER 为 9.2%，低于 Whisper-S 的 9.7%，同期 XLS-R 的 CER 为 5.1% 与 14.8%。在阿伊努语民俗故事 eval1 与演讲比赛域外 eval2 上，JP-90k 的 CER 为 7.3% 与 19.0%，分别低于 Whisper-S 的 7.7% 与 20.1%，同期 XLS-R 的 CER 为 10.4% 与 27.8%。数据量缩减显示 0.5 小时微调时 JP-90k 在琉球语 eval2 的 CER 为 10.8%，在阿伊努语 eval1 的 CER 为 17.8%，1 小时以内优势扩大并反超 Whisper-L，3 小时至 5 小时即接近 10 小时与 32 小时全量精度。本文无人工主观听测，仅用 CER 自动指标，未使用平均意见分等神经代理指标。

**适用边界与深读导览：** 结论成立前提为首里与沙流两种相对资源较多方言及给定录音与转写规范，3 小时至 5 小时稳定的判断不自动外推至资源更少的其他方言、非母语学习者以外的年龄性别分布与强噪声部署场景。语言特有半元音 /gw/ 与 /kw/ 在日语中不对立，JP-90k 在此类音素上弱于多语言模型，提示单一亲属语言预训练的边界。深究编码器解码器配置、微调超参与误差类型可查阅下方方法概述和架构、细节详述与实验结果对应表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 琉球语首里方言与阿伊努沙鲁方言为何难以直接训练高精度识别

世界约有 6,000 种语言，其中许多处于濒危状态。在日本，琉球语分布于冲绳县与鹿儿岛县奄美群岛，内部按岛屿与地域分化为多种变体，过去抑制方言的政策阻断了家庭与社区代际传承，如今年轻使用者稀少，联合国教科文组织将各变体列为明确濒危或严重濒危。阿伊努语曾通行于北海道、库页岛与千岛群岛，近代同化政策使使用者锐减，被列为极度濒危。两者的口头文学与传统知识依赖录音保存，转写需精通目标语言的专家逐句听写，耗时且成本高昂。

语音识别通常以语音与人工转写配对训练单个深度模型，将语音转换为文字。濒危语言可用的配对时长仅为数小时，属于低资源情形。本研究聚焦琉球语首里方言与阿伊努语沙鲁方言，前者与日语同属日本语系但相互难懂，后者与日语无确认谱系关系但长期接触并吸收借词。论文给出日语、琉球语、阿伊努语对照例句，展示假名拼写与音位转写差异，并声明这是首个对琉球语构建并评测识别模型的实验研究。

识别以音节为建模单元，输出再转为字符后以 CER（字符错误率）衡量，数值越低越好。琉球语训练约 10 小时，阿伊努语训练约 32 小时，各设开发集与两个评测集。第一个评测集与训练同分布，琉球语为同一说话人词典朗读，阿伊努语为同类老年女性讲述的传说。第二个评测集考验未见说话人与跨领域泛化，琉球语为另 2 位说话人讲述的故事，阿伊努语为 24 位学习者演讲赛，涵盖日常生活与社会议题，年龄性别与内容均显著偏离传说。

缓解数据稀缺的主流路线是大规模预训练后微调。一路为有监督或弱监督预训练，先在英语、汉语等高资源语言识别数据上训练，再微调至目标语言，弱监督利用大规模网络数据而不苛求标注质量。另一路为自监督预训练，仅用无标注音频经掩码对比学习表征。既有讨论对预训练应选亲缘语言还是单纯扩大规模尚无定论。本研究以多语言模型 Whisper 与 XLS-R 为对照，自研仅用日语的 JP-90k，检验与目标亲缘或长期接触的高资源语言大规模预训练能否在极少微调数据下保持对未见说话人的稳健性。

### 三路预训练模型的实质差异与日语专用模型的信号规格

3 路模型在预训练前均未见过琉球语与阿伊努语语音。XLS-R 为基于 wav2vec 2.0 的 Transformer 自监督模型，在 128 种语言 436k 小时音频上掩码预测量化表征，本研究取 300M 参数版本。Whisper 为 Transformer 编码器加解码器弱监督模型，在 99 种语言约 681k 小时识别与翻译数据上训练，取 244M 参数的 Small 与 1.55B 参数的 Large-v2 作参照。JP-90k 为自研 Conformer 编码器加 Transformer 解码器，仅用 90,251 小时日语弱监督数据预训练，参数量为 167M，约为 Whisper Small 的三分之二。

微调输入对三者并不相同。JP-90k 与 Whisper 以 80 维对数梅尔滤波器组特征为输入，窗长为 25 ms，帧移为 10 ms。XLS-R 直接输入原始波形，依靠可学习卷积层提取特征。全部模型训练时均施加频谱增强，沿频率轴 2 个掩码至多遮挡 30%，沿时间轴 5 个掩码至多遮挡 5%。建模单元为音节，阿伊努语去重后为 488 个，琉球语为 191 个，输出音节序列再转为字符后计算错误率。

下表对比 3 路模型预训练总量与其中日语占比，可看出总量与亲缘语言占比的倒置关系。XLS-R 总量最大但日语极少，Whisper 总量更大而日语居中，JP-90k 总量最小但全部为日语。这种总量小而亲缘占比极高的配置，正是检验亲缘语言规模效应的关键对照，阅读时请先看总量列再看日语列。

| 模型 | 总量 (k hrs) | 日语部分 (k hrs) |
| --- | --- | --- |
| XLS-R | 436 | 0.049 |
| Whisper | 681 | 15.9 |
| JP-90k | 90.3 | 90.3 |

JP-90k 总量仅为 90.3k 小时，远小于 XLS-R 的 436k 小时与 Whisper 的 681k 小时，但日语部分为 90.3k 小时，远超 Whisper 的 15.9k 小时与 XLS-R 的 0.049k 小时。XLS-R 日语仅约 49 小时，Whisper 日语包含约 7k 小时识别与 8.9k 小时日英翻译。总量与亲缘占比的倒置使比较更具解释力，后续微调结果可直接对应这一差异。

JP-90k 编码器为 17 层，解码器为 12 层，模型维度为 512，注意力头数为 12，卷积核数为 15，编码器前另有 4 层卷积作 4 倍下采样。预训练至多 1.2M 更新步，平均批大小为 202，学习率为 1e-4，暖机为 10k 步。从零训练的对照模型沿用同类结构但缩小为编码器 12 层、解码器 6 层、维度 256、头数 4，参数量仅为 28.5M，用于衡量无预训练时的退化程度。

### 从词典朗读到传说讲述的划分与一秒音频的张量流

琉球语数据来自两处。第一处为大琉球词典首里方言 16,490 个词头，由一位男性与一位女性母语者录制 12,725 条，约 12 小时音频，其中 1,000 条作开发集，另 1,000 条作评测集 eval1，训练为 2 位说话人 10,725 条 10:02，平均每条 3.4 秒。第二处为岛话档案首里部分，取语义平行的句子与故事作第二评测集 eval2，共 2 位未见说话人 463 条 0:37，平均 4.1 秒，长故事经标注者切分为适合识别的长度。

阿伊努语数据同样来自两处。第一处为国立阿伊努博物馆与二风谷文化博物馆提供的传说，共 114 个故事约 39 小时，8 位老年女性讲述，取数据量最大的 4 人作训练 17,142 条 32:15，平均 6.8 秒，2 人作开发集 2,874 条 3:28，另 2 人作评测集 eval1 2,329 条 3:12。第二处为演讲赛学习者发表，含传统复述与日常社会议题，24 位不同年龄性别非母语者 2,463 条 1:31，平均 2.2 秒，作跨领域评测集 eval2。

以 1 秒样本贯穿张量流。1 秒按 10 ms 帧移得约 100 帧，每帧 80 维。对 JP-90k 与 Whisper，100 × 80 特征经前端 4 倍下采样变为约 25 帧，每帧 512 维，进入编码器作上下文建模，再由解码器逐音节输出。对 XLS-R，1 秒原始波形直接经卷积特征器变为帧序列，再经编码器以 CTC（联结时序分类）输出音节后验。解码时编码器解码器模型束宽为 4，CTC 模型束宽为 1，音节转字符后计错误率。

训练目标与参数边界清晰。JP-90k、Whisper 与从零模型以交叉熵训练，XLS-R 以 CTC 损失微调。超参按语言在开发集上小范围优选，批大小琉球与阿伊努分别为 75 与 76，学习率 JP-90k 为 5e-5，Whisper 为 1e-5，XLS-R 为 1e-4 与 5e-4，从零模型为 2e-3，优化器为 Adam 或 AdamW，权重衰减为 1e-6 或 1e-2。每 1,000 步在开发集评测，若验证损失连续 5,000 步不下降则停止，取损失最低的 5 个检查点平均为最终模型。推理为离线整句解码，原文未披露采样率、分块流式、前瞻窗口、RTF（实时率）与显存开销。

### 日语预训练在四组评测中的排序与随数据量的收敛

评测协议需先交代公平性前提。全部模型在同一训练划分上微调，琉球语全量约 10 小时，阿伊努语全量约 32 小时，开发集用于调参，指标均为 CER（字符错误率），数值越低越好。同尺寸比较限定为 JP-90k、Whisper-S 与 XLS-R，Whisper-L 仅作大模型参照，从零小模型衡量无预训练下限。输入与损失并不完全一致，XLS-R 用波形与 CTC，其余用滤波器组与交叉熵，束宽亦不同。评测仅用字符错误率，未设人工听测，亦未用神经代理分数，无法反映可懂度与自然度主观差异。

#### 全量微调的排序与代价

下表汇总全量微调后 4 组评测的错误率与参数量，列数与原表一致，表头单位保留在列名中。行为琉球语与阿伊努语各两个评测集，列为 5 路模型，最后一行为参数量，可先横向比较同行内同尺寸三者，再纵向观察跨说话人与跨领域评测的抬升幅度。阅读时注意最后一行参数量单位为百万与十亿，错误率单位见表头。

| 评测集 CER (%; ↓) | JP-90k | Whisper-S | XLS-R | Scratch | Whisper-L |
| --- | --- | --- | --- | --- | --- |
| Ry eval1 | 4.1 | 4.4 | 5.1 | 4.5 | 4.1 |
| Ry eval2 | 9.2 | 9.7 | 14.8 | 25.0 | 8.4 |
| Ai eval1 | 7.3 | 7.7 | 10.4 | 11.0 | 6.6 |
| Ai eval2 | 19.0 | 20.1 | 27.8 | 40.6 | 18.9 |
| 参数量 | 167M | 244M | 317M | 28.5M | 1.55B |

JP-90k 在同尺寸三者中 4 组均为最低，与 10 倍参数的 Whisper-L 可比。琉球语 eval2 与阿伊努语 eval2 的差距拉得更大，从零模型在琉球语 eval1 与预训练接近，但在 eval2 骤升至 25.0%，在阿伊努语 eval1 亦显著落后，说明预训练对未见说话人至关重要。原文如此报告，存在字面算术出入，原文未解释，此处数字以正文叙述与琉球误差分解表相互印证后的列对应呈现，Whisper-L 在阿伊努语 eval1 以 6.6% 略胜 JP-90k 的 7.3%，为明确未胜出项。

#### 低数据区间的分化与收敛

下图展示琉球语两评测错误率随训练时长 0.5 小时、1 小时、3 小时、5 小时与全量 10 小时的变化，横轴为训练时长，纵轴为 CER（字符错误率），5 条曲线分别为从零模型、XLS-R、Whisper-S、Whisper-L 与 JP-90k。左为同分布评测，右为跨说话人评测，可对照低数据区间的分化程度与 3 小时后的收敛形态。

[![原论文 Figure 1：CERs as a function of training data amounts in Ryukyuan ASR on eval1 and eval2](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/5d3766170099/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/5d3766170099/figure-1.png)

*论文图 1：琉球语识别错误率随微调数据量变化，左为同分布评测，右为跨说话人评测（原论文 Figure 1）。*

像素显示左为 eval1，右为 eval2，纵轴均以百分比计并在高位截断。从零模型蓝色三角线在 0.5 小时高达约 70% 以上，1 小时仍超 15%，3 小时后才回落至 6% 附近。预训练四线在 eval1 均位于 4% 到 9% 窄带，紫色圆点 JP-90k 全程最低。eval2 中 XLS-R 橙色叉线长期徘徊于 15% 附近，JP-90k 与 Whisper-L 在 3 小时后趋平，表明 3 到 5 小时已接近全量精度，即使 0.5 小时 JP-90k 仍保持约 10.8% 的可用水平。

### 误差类型与特有音位的互补弱点及跨领域曲线

#### 替换删除插入的分布与半元音弱点

琉球语 eval1 上 XLS-R 替换 1.1% 与删除 1.9% 高于其余，推测与其 CTC 弱上下文约束导致局部音位误识有关。eval2 上从零模型替换骤升至 13.4%，删除 5.6%，插入 6.0%，合计 25.0%，呈一错带多音节的连续错误。JP-90k 在 eval1 为替换 0.6%、删除 1.3%、插入 2.1%、合计 4.1%，在 eval2 为 3.1%、3.1%、3.0%、合计 9.2%，误差分散而局部。最高频 5 类为长音符号脱落、长音符号多插、 /gw/ 变 /g/、 /d/ 变 /r/、 /kw/ 变 /k/，其中后两者在日语中非对立音位，推测日语预训练难以区分。

#### 阿伊努跨领域曲线与例句对照

下图展示阿伊努语两评测随训练时长 0.5 小时、1 小时、3 小时、5 小时、10 小时与全量 32 小时的变化，左为同分布传说评测，右为跨领域演讲赛评测，纵轴为 CER（字符错误率），图例与琉球语图一致。可观察极少数据下日语预训练的拉开幅度，以及跨领域评测整体抬升的代价，横轴训练时长跨度更大。

[![原论文 Figure 2：CERs as a function of training data amounts in Ainu ASR on eval1 and eval2](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/5d3766170099/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/5d3766170099/figure-2.png)

*论文图 2：阿伊努语识别错误率随微调数据量变化，左为传说评测，右为演讲赛跨领域评测（原论文 Figure 2）。*

像素显示 0.5 小时处从零模型蓝色三角线在两图中均超 75%，XLS-R 橙色叉线在 eval1 约 52% 与 eval2 约 63%，Whisper 双线在 39% 到 51% 之间，紫色圆点 JP-90k 在 eval1 仅约 17.8% 与 eval2 约 27%，优势最为显著。随数据增至 3 小时与 5 小时，各预训练线陡降后趋平，3 到 5 小时已接近全量精度。eval2 绝对值整体高约 10 个百分点以上，XLS-R 在跨领域下维持高位，从零模型在全量仍达 40.6%，说明跨说话人与跨内容代价高昂。

下表为琉球语跨说话人评测两条例句的人工对照，展示从零模型长程连错与预训练模型局部误识的差异。第一例与第二例均给出参考文本与各模型假设，粗体为错误处，阅读时可先看参考再逐行对比 JP-90k、Whisper-S 与从零模型的改写范围，注意长音与词首差异。

| reference JP-90k 1 Whisper-S Scratch | unu waraba:ja gaQko:Nkai ikaN unu waruba:ja gaQko:Nkai ikaN unu waruba:ja kwaQko:Nkai ikaN unu warumo:ja aQtaQko:ga ikaN |
| --- | --- |
| reference | Ùinu:N iju ñi:tekutu Ùu:ja |
| JP-90k | Ùinu:N iju ñi:te:kutu Ùu:ja |
| Whisper-S | Ùinu:N iju mi:te:kutu Ùu:ja |
| Scratch | Ùinu:N iju mi:Ùakutu Ùu:ja |

第一例参考为 unu waraba:ja，第二例含 ñi:tekutu。JP-90k 仅将 ra 误作 ru 或漏写长音冒号，Whisper-S 将 ga 误作 kwa 或 ñ 误作 m，均为单音节局部替换。从零模型则将整词串改写为 warumo:ja 与 aQtaQko:ga，第二例连错为 mi:Ùakutu，显示无预训练时一旦偏离便难以回正。多语言 Whisper-S 对 /gw/ 与 /kw/ 的替换少于 JP-90k，表明日语专用与多语言预训练在特有半元音上互补，融合两者为后续方向。

### 仅覆盖两方言与离线评测的边界及复现选型建议

结论成立依赖多项前提。方言仅覆盖琉球语首里与阿伊努语沙鲁，未验证资源更少的其他岛屿变体与北海道其他方言。训练与评测均为离线整句，未检验流式分块、前瞻窗口与实时率。微调数据为朗读词典与传说讲述，eval2 虽引入故事与演讲赛，但仍为录制语音，未含电话、噪声与远场。指标仅为字符错误率，未做人工听测，替换、删除、插入对可懂度影响不等，长元音与半元音错误的主观代价未知。

复现需区分三件事。代码是否开源、权重是否提供下载、系统是否可直接运行，原文均未披露，本次亦未发现可验证的作者资源，不可视为已公开。数据来自大学词典、县档案馆与博物馆，未说明统一下载入口。超参与训练配置在正文与表格中披露较全，但采样率、硬件型号与训练耗时原文未披露，随机种子、方差与置信区间亦未报告，缩减数据实验为随机抽样一次，未交代重复次数。

原文未提供试听页，无法直接对照听感。建议结合误差分解阅读，长音符号脱落与多插多为一字符差异， /gw/ 与 /kw/ 合并则涉及音位对立，实际应用中可请母语者复核高频 5 类错误，优先检查长音与半元音，避免仅看平均错误率推断可懂度，跨领域应用更需留出人工校对预算。

选型上，若目标为与日语同语系或长期接触的极低资源语言，且微调不足 1 小时，日语大规模预训练的 JP-90k 路线更稳健，3 到 5 小时即可接近全量精度，可优先收集数小时高质量转写。若目标含日语缺失的对立音位，需补多语言预训练知识或融合两者。若算力允许且追求极限精度，可试 10 倍参数的 Whisper 大模型，但跨领域演讲赛上优势有限，需权衡参数与数据成本。向其他方言扩展时，应预留未见说话人与新领域评测，避免仅在同分布上乐观估计。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 80 维对数梅尔滤波器组特征，窗长为 25 ms，帧移为 10 ms，XLS-R 直接使用原始波形，原文未披露采样率与声道数，前端 4 倍下采样，频谱增强为频率 2 掩码与时间 5 掩码，离线整句解码，原文未披露 RTF（实时率）与延迟
- **训练与评测数据**：琉球语首里方言约 10 小时，2 位说话人 10,725 条训练，开发与评测各 1,000 条，跨说话人评测 463 条，阿伊努语沙鲁方言约 32 小时，4 位老年女性 17,142 条训练，开发 2,874 条，同分布评测 2,329 条，演讲赛跨领域评测 24 位说话人 2,463 条，预训练为日语 90,251 小时弱监督与多语言 436k 小时及 681k 小时
- **算力与训练耗时**：原文未披露训练硬件型号数量与耗时，仅披露 JP-90k 预训练至多 1.2M 步，平均批大小为 202，微调每 1,000 步评测开发集，连续 5,000 步无提升停止
- **核心超参数与配置**：批大小琉球与阿伊努为 75 与 76，学习率 JP-90k 为 5e-5，Whisper 为 1e-5，XLS-R 为 1e-4 与 5e-4，从零模型为 2e-3，优化器为 Adam 或 AdamW，权重衰减为 1e-6 或 1e-2，暖机为 2k 或 500 与 20k 步，损失为交叉熵或联结时序分类，束宽为 4 或 1
- **推理速度与部署开销**：参数量 JP-90k 为 167M，Whisper-S 为 244M，XLS-R 为 317M，从零模型为 28.5M，Whisper-L 为 1.55B，解码束宽为 4 或 1，取 5 个检查点平均，原文未披露延迟吞吐显存与实时率
- **开源产物与协议状态**：原文未披露代码是否开源与权重是否提供下载，亦未说明可直接运行的系统，数据来自词典档案馆与博物馆，未给出统一公开下载说明，本次未发现可验证的作者资源
- **附录与补充材料要点**：原文未披露附录证明与补充消融许可限制，仅在正文给出误差类型与例句，失效案例为跨说话人与跨领域高错误，未见其他附录

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.1/10** | 创新 6.1/10 | 技术严谨 6.7/10 | 实验充分 7.3/10 | 清晰度 5.2/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.7/10
- 排名：前50% | 文档类型：应用研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.112`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.112/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.112.pdf)
- DOI：`10.18653/v1/2026.lrec-1.112`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：JP-90k以167M参数在四组评测上均低于同量级Whisper-S与XLS-R并逼近9倍参数Whisper-L，优势可核对且具效率价值。

- 核心优势：首次对琉球语开展ASR实证评估，填补该语言方向空白并给出可核对的识别基线。

- 核心优势：0.5小时微调仍保持领先且3-5小时即接近全量精度，低资源下泛化规律清晰并经数据缩减曲线验证。

- 主要短板：表4与表5及正文对琉球语JP-90k与Scratch的CER给出两套字面矛盾数值且原文未解释，影响结果核对。

- 主要短板：训练说话人仅2名与4名老年女性且无统计显著性检验与同数据先前工作对比，外部验证强度受限。

- 主要短板：全文未提及代码权重数据集与演示链接且无可验证官方资源URL，核心产物均未开放无法复用。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
