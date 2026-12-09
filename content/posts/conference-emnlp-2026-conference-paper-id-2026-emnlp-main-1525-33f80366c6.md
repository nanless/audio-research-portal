---
title: "DuraS2ST: Chain-of-Thought and Reinforcement Learning for Duration-Aligned Speech-to-Speech Translation"
date: 2026-11-30
draft: false
description: "针对视频配音中翻译语义与目标时长难以兼顾的问题，DuraS2ST 用先显式规划措辞与音素长度再合成语音的两阶段框架，在 CVSS-T 双向评测上把时长符合率推到 0.997 与 0.934 并保持翻译竞争力，代价是思考链使推理实时因子从 0.50 升至 2.99 。"
tags: ["数据集", "可验证奖励强化学习", "语音配音", "语音到语音翻译"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先想后说：用显式推理兼顾翻译时长与语义"
paper_digest_original_title: "DuraS2ST: Chain-of-Thought and Reinforcement Learning for Duration-Aligned Speech-to-Speech Translation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1525"
paper_digest_workbench_source_sha256: "79900060b2b4e2f240985a16517a50b3a56a0fc87adee0c6ec2be9cbef1a6bf2"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1525/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1525.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音到语音翻译"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视频配音中翻译语义与目标时长难以兼顾的问题，DuraS2ST 用先显式规划措辞与音素长度再合成语音的两阶段框架，在 CVSS-T 双向评测上把时长符合率推到 0.997 与 0.934 并保持翻译竞争力，代价是思考链使推理实时因子从 0.50 升至 2.99 。"
paper_digest_reader_sections: [{"heading":"视频配音为何同时要求译准与时长一致","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先推理再合成的两阶段统一框架总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"时长对齐语料如何从筛选到推理标注建成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"边距奖励与分段归因如何稳定强化优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"时长对齐与翻译质量在双向评测中如何兼得","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"仅中英离线验证下的边界与复现注意","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong, China","Microsoft Corporation"],"name":"Yayue Deng"},{"affiliations":["The Chinese University of Hong Kong, China"],"name":"Dingdong Wang"},{"affiliations":["Microsoft Corporation"],"name":"Yuxuan Hu"},{"affiliations":["Microsoft Corporation"],"name":"Jinyu Li"},{"affiliations":["Microsoft Corporation"],"name":"Yanqing Liu"},{"affiliations":["The Chinese University of Hong Kong, China"],"name":"Yuanyuan Wang"},{"affiliations":["The Chinese University of Hong Kong, China"],"name":"Weidong Chen"},{"affiliations":["The Chinese University of Hong Kong, China"],"name":"Helen M. Meng"},{"affiliations":["Microsoft Corporation"],"name":"Shujie Liu"},{"affiliations":["The Chinese University of Hong Kong, China"],"name":"Xixin Wu"}]
paper_digest_abstract_sha256: "e8a63fdce5aae6d0f53f0d2cab9877e912a6db4db8967a79fb10e2ac8cc629db"
paper_digest_sidecars: {"citation.bib":{"sha256":"0fabc00516241763612e2d584b1fb27ac8ab3c3ff31d0b807dcf0ea50836df92","url":"/audio-research-portal/client/papers/2026-11-30/conference-33f80366c686730501fce2b7/citation.bib"},"citation.json":{"sha256":"b9fcd9d149ad425b84db9ccab128f147b760739c0392f0011e7ce283b36e0244","url":"/audio-research-portal/client/papers/2026-11-30/conference-33f80366c686730501fce2b7/citation.json"},"citation.ris":{"sha256":"96ea2a3e1d27dc7dfbf12db8087e6a1f56233aff727db6830ba6eedc3f594dda","url":"/audio-research-portal/client/papers/2026-11-30/conference-33f80366c686730501fce2b7/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ab45b1096fbf64758d5bfd94ce85218568d0d9dfec341409caee3631887b2234","url":"/audio-research-portal/client/papers/2026-11-30/conference-33f80366c686730501fce2b7/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1525"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1525"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1525"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1525/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1525.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2c5448ee864c4c6f6d4ca28924b92535544cf5f3a091eb0fc866bd7eb20324ba"
paper_digest_api_reader_plan_sha256: "03fa287bf28ac57156fb4a522bf318212cc73fcc663927bc58688362e047b501"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "906a38e33bc7b8b56dd2cdd099aa406361e2aa0be9bbe87ae3865b19c393b2b1"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8e85daf67e8ea224d93d26af422b5456578cc94c4c50b0aaad8b337765f24f28"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f7cb1ea116ff6a75a81b1d64df55c0a54979f159c25aa32238745e2f0462f7ea"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0b34ace2cd8829ee4e02b42fa93d218b039ee6961947587a9cdd35695879b703"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.dubbing","label":"语音配音"},{"facet":"task","id":"task.speech-to-speech-translation","label":"语音到语音翻译"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 先想后说：用显式推理兼顾翻译时长与语义

> 英文题目：*DuraS2ST: Chain-of-Thought and Reinforcement Learning for Duration-Aligned Speech-to-Speech Translation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1525`
> DOI：`10.18653/v1/2026.emnlp-main.1525`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1525/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1525.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音配音](/audio-research-portal/papers/?concept=task.dubbing)；[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yayue Deng：The Chinese University of Hong Kong, China；Microsoft Corporation
- Dingdong Wang：The Chinese University of Hong Kong, China
- Yuxuan Hu：Microsoft Corporation
- Jinyu Li：Microsoft Corporation
- Yanqing Liu：Microsoft Corporation
- Yuanyuan Wang：The Chinese University of Hong Kong, China
- Weidong Chen：The Chinese University of Hong Kong, China
- Helen M. Meng：The Chinese University of Hong Kong, China
- Shujie Liu：Microsoft Corporation
- Xixin Wu：The Chinese University of Hong Kong, China

## 📌 核心摘要

**问题与瓶颈：** 语音到语音翻译需将源语言语音转为目标语言语音，并保留语义与说话人声学特征，而视频配音等时间敏感场景还要求目标语音时长与源语音严格对齐，否则会出现音画错位与语音重叠。现有级联系统多依赖后处理时间拉伸，容易损伤韵律与音色，端到端系统多用语速标记或长度嵌入压缩或拉长声学信号，把时长当作低层声学约束。论文以“你说得对”可译为较短的“You're right”或较长的“I think you are absolutely right about that”为例，指出黑盒长度控制缺乏在组词阶段权衡语义密度与音素长度的显式规划机制。

**核心思路与方法架构：** 与无规划时长控制基线的实质差异在于，DuraS2ST 让单个语音语言模型先生成显式思维链推理轨迹规划目标措辞与音素长度，再在同一自回归过程中合成对应的交错文本声学序列。沿一条源语音样本追踪，输入经源语音表示编码后，模型先在 `<think>` 与 `</think>` 之间输出推理文本，比较候选译法的语义与音素足迹，再在 `<tts_start>` 与 `<tts_end>` 之间输出 TA4 流，其中每个翻译文本词元后跟 4 个声学词元，最终经 token2wav 模块合成波形。训练分两阶段，先对 Step-Audio-2-mini-Think 做全参数监督微调，再用组相对策略优化以 LoRA 适配器更新并用 KL 约束锚定监督检查点，推理为离线式，需完整输出推理轨迹后才发声。

**关键实验与核心代价：** 在与 DuraSet-440K 无重叠的 CVSS-T 测试集 4,897 对上，EN-ZH 方向平均 BLEU 从基线 27.25 变为 Think-RL 的 30.95，仍低于 UniSS (Q) 的 32.60，但时长符合率 SLC-0.2 从 0.487 变为 0.997，平均相对时长误差从 0.629 变为 0.038；ZH-EN 方向平均 BLEU 从 23.62 变为 27.30，SLC-0.2 从 0.305 变为 0.934，平均相对时长误差从 0.396 变为 0.068。人工平均主观意见分由 6 名评分者在 160 个匿名样本上按 1-5 分评测翻译充分性、自然度与说话人相似度，Think-RL 在 ZH-EN 平均 4.43 分高于同表其余系统，在 EN-ZH 平均 4.30 分略低于 Think 的 4.36 分，未使用 UTMOS 或 DNSMOS 等神经代理指标。关键消融显示，仅加入思维链监督就将 EN-ZH 平均绝对时长误差从 0.63 s 变为 0.18 s，强化学习进一步将 ZH-EN 平均 BLEU 从 24.88 变为 27.30；代价是推理开销上升，在单张 A100 80GB GPU 上无思维链时实时率为 0.50，有思维链时为 2.99。

**适用边界与深读导览：** 结论目前仅在中英双向 CVSS-T 上验证，未覆盖更多语种、口音与社会语言场景，且先完整解码思维链再发声的架构适配离线配音，不支持流式同传。深究时长边距奖励与模态感知归因公式及消融表可查阅下文方法与实验章节，语料构建过滤阈值与奖励常数见细节详述。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Mia11939/DuraS2ST> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视频配音为何同时要求译准与时长一致

语音到语音翻译需要把一种语言的语音直接转成另一种语言的语音，同时保留说话人的音色与韵律。近年的离散单元建模与语音语言模型已经把语义保真度与说话人保持做得较好，可是在视频配音与同声传译等对时间敏感的场景里目标语音过长会压住原画面节奏过短则留下空白停顿都会造成音画错位与重叠朗读。时长一致因此不是附带优点而是与译准并列的硬约束缺了这一项就无法直接用于配音。

为了看清时长失配从何而来可以先看第一张示意图的排列逻辑。从左到右是源语音波形经过系统后得到目标波形与标注时长从上到下对比了 3 种技术路线的结果标记。请重点留意每行右侧的时长数字与红色叉号或绿色对号以及第三行框内标注的两条显式规划要点这正是后文方法的核心主张所在。

[![原论文 Figure 1：Existing systems suffer from duration mismatch: “你说得对” can be translated as either “You’re right”…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/74878538fed9/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/74878538fed9/figure-1.png)

*论文图 1：三路线时长对比：级联与黑盒控制失配，显式规划恢复一致（原论文 Figure 1）。*

像素显示源句为英文列车晚点句标注为 3 s 。第一行级联路线经过语音识别大模型与语音合成后输出仅 1 s 右侧标红叉。第二行端到端语音模型附带黑盒控制框输出拉长到 5 s 同样标红叉。第三行 DuraS2ST 在框内写明显式规划包含语义加音素长度加 3 s 预算以及先规划措辞再发声输出回到 3 s 并标绿对号。图注另举中文你说得对可译为长短差异很大的两句英文说明同一语义存在多种音长实现只靠压缩难以兼顾内容与节奏。

已有等时研究主要沿两条路线修补时长。级联系统依赖事后拉伸时间轴容易损伤韵律与音色自然度。端到端系统加入速度标记长度嵌入或时长条件生成解码器被鼓励压缩或拉伸以满足目标长度但把时长当作低层声学约束缺少在选词阶段权衡语义密度与音素长度的机制。人类配音恰好相反会先通过改写与措辞调整预留时间再开口配音。论文据此把时长对齐重新定义为规划问题而非声学后处理这直接引出先推理再合成的统一框架。

### 先推理再合成的两阶段统一框架总览

方法建立在预训练语音模型 Step-Audio-2-mini-Think 之上不改结构直接利用其交错输出文本与离散声学单元的能力。输入为源语音表征输出被固定为两段拼接先是位于思考标记内的推理轨迹再是位于合成标记内的目标序列。目标序列采用 TA4 交错格式即每一翻译文本单元后跟 4 个声学单元模型以单一自回归过程先写规划后发声音使语义规划直接约束后续声学生成。

第二张总览图把上述思想画成左右两栏左侧为有监督初始化右侧为强化优化与奖励分配。下文先按箭头看左侧从波形到编码器再到大模型最后到解声器的主路径注意黄色思考单元与粉蓝相间的回应单元如何分开右侧则看多个采样轨迹如何汇入奖励与门控再落到不同片段。带着这种分栏视角阅读能一次看清数据流与优化流的汇合点。

[![原论文 Figure 2：Overview of the DuraS2ST framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/74878538fed9/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/74878538fed9/figure-2.png)

*论文图 2：先思考后合成的两阶段框架：有监督初始化接组相对优化与分段奖励分配（原论文 Figure 2）。*

左侧像素以一句英文驻岛句 3.1 s 为例波形先经音频编码器变成浅色嵌入块再进入大语言模型大模型下方展开一串黄色思考块与粉色文本块蓝色声码块交错的长序列其中思考部分被放大为语义与时长分析最终经解声器还原为中文波形 3.1 s 。右侧策略模型对同一 3.1 s 输入采样出 O1 为 3.3 s 与 O2 为 5.1 s 以及 On 为 2.1 s 3 条轨迹分别经钟形打分得到奖励再经跨模态分配得到优势。底部 4 个小块依次为翻译质量奖励随相对误差增大而下降的时长边距奖励区分推理段与声学段的格式门以及门控聚合公式含义是推理段只拿质量优势声学段叠加质量与时长优势。

训练分两阶段衔接。第一阶段在自建时长对齐推理语料上做全参数有监督微调目标是最小化给定源语音下整条目标序列的负对数似然让模型学会在思考段内同时权衡语义对应与长度再以该规划为条件生成 TA4 。第二阶段在该检查点上做组相对策略优化每次对同一输入采样一组轨迹用翻译质量时长与格式 3 路信号优化格式不合规则直接清零两路奖励避免投机取巧。两阶段共用同一套提示模板与解码配置保持行为一致。

### 时长对齐语料如何从筛选到推理标注建成

语料起点是 LEMAS 的英文与中文子集先按质量与时长筛选出 3 s 到 20 s 的源语音并转写。每条源句用大模型生成 5 个翻译候选采样温度为 0.7 截断阈值为 0.9 提示词强制覆盖直译中性口语学术习语与专业 6 种风格使同一语义具有不同的词汇密度与音素长度为后续挑选留出搜索空间。候选多样性是时长对齐的前提否则再好的合成也只能在单一长度上微调无法找到等长又保义的版本。

第三张流水线图把建库过程切成左中右三列 6 个小框箭头从源筛选指向合成筛选再指向标注组装。阅读时请沿黄色蓝色紫色三块看阶段划分重点核对中间过滤框的三项阈值与右侧最终库的三行统计这能帮你把阈值选择与成品质量直接联系起来并发现印刷细节。

[![原论文 Figure 3：Overview of the DuraSet-440K construction pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/74878538fed9/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/74878538fed9/figure-3.png)

*论文图 3：三阶段建库流水线：候选多样化、时长对齐合成筛选与推理标注组装（原论文 Figure 3）。*

像素左侧第一阶段列出源库与多样化第二阶段上方画出以源音频为音色提示的零样本合成合成采样率为 24 kHz 输出目标语音同样落在 3 s 到 20 s 区间下方过滤框要求 WER（词错率）不高于 5% 绝对时长差不大于 5 s 且相对差不大于 20% 说话人相似度不低于 0.86 通过者取时长误差最小者。右侧第五步用大模型写推理标注并做双向交换第六步给出 440,705 对时长比均值 0.995 与 SLC0.2 为 100.0% 。此处原图第六步把 2 个方向都印成英到中与正文 229,410 条英到中和 211,295 条中到英不一致属原图印刷出入以正文数字为准。

推理标注的输入包含源目标文本及其音素序列与长度音素来自 BigCiDian 词典的最长匹配并映射到国际音标为长度讨论提供可验证依据。标注提示要求温度为 0.0 的确定性输出长度限制在 150 到 300 词之间并执行不提前透露答案的规则先谈第一印象再辩论词汇与时长拉锯最后揭示目标句并做等时校验。成品源平均时长为 7.89 s 标准差为 4.68 s 目标与源时长比均值为 0.995 标准差为 0.008 散点紧贴对角线确认了时长对齐的成品质量。

### 边距奖励与分段归因如何稳定强化优化

#### 有监督初始化与序列组织

有监督阶段在 DuraSet-440K 的 440,705 对样本上做全参数微调，共 4,000 步。优化器为 AdamW (自适应矩估计权重衰减优化器)，学习率为 1e-5，含 5% 线性预热，每设备批量为 1 并累积 16 步，形成 128 的全局批量。最大序列长度设为 16,384 个单元，以容纳思维链 (CoT) 与声学交错流，训练在 8 张 A100 GPU (图形处理器) 上以 bf16 精度与 DeepSpeed ZeRO-3 完成。优化目标是给定源语音表征下整条目标序列的负对数似然，模型必须自回归地先写推理轨迹再写语音单元，使后者以源语音与前者为条件，实现语义规划对声学生成的显式约束。

序列格式遵循先思考后发声的拼接结构，推理段由起始与结束标记界定，回应段由合成起始与结束标记界定。回应段采用 TA4 交错流，其中每一文本单元配 4 个声学单元，合成段内的文本部分即构成时间对齐的转写，可直接拼接为奖励计算用的译文，而无需在训练中调用语音识别。这一结构把语义选择与音素长度规划放在声学输出之前，使时长预算在符号层面先被显式讨论，再由声学单元经 token2wav 模块还原波形，避免把时长压缩完全推给解码后的波形拉伸。

#### 时长约束与奖励归属

时长边距奖励 (DMR) 把对齐建模为有界可行域而非硬回归。先算预测声学长度与目标长度的相对间隙，再映射为带容忍的符号边距，容忍取 5%，平滑尺度取 0.02，锐度与截断分别取 0.5 与 5。相对误差在 5% 以内得高分，在 5% 到 15% 区间提供主要学习信号，更大偏差则平滑饱和。函数随间隙单调递减，既容忍微小抖动，又把梯度集中在可挽回的失配上，避免为几十毫秒的差异牺牲翻译保真度与自然度，相关常数在 DuraSet-440K 的留出子集上调定。

组相对策略优化 (GRPO) 把整条轨迹的奖励折成组内相对优势，但常规做法会把语音特有的时长惩罚广播到前面的思维链单元。模态感知奖励归属 (MARA) 先在组内对质量与时长两路奖励分别做均值方差归一，再按片段指派，质量优势同时作用于推理段与声学段，时长优势只作用于声学段。格式门为二值检查，要求思考开始结束与合成开始结束标记按序出现且结尾后无多余单元，合规则取 1，否则取 0，并以乘法将两路奖励清零，从根上阻止靠破坏格式刷分。

强化阶段从有监督检查点起步，在全部线性投影上挂载 LoRA (低秩适配器)，秩为 16，系数为 32，共优化 1,000 步，学习率为 1.5e-5，KL 系数为 0.001。每输入采样 16 条轨迹，温度为 1.0，截断阈值分别为 0.99 与 50，长于 4,096 个单元的轨迹在更新前过滤，奖励坍缩的组最多重采 3 次，采样由 vLLM 承载以降低长自回归解码开销。为节省预算还做一次性预过滤，每提示采 8 条，若组内方差近零则丢弃，保留中等难度为主，附录显示该策略在中译英上让 4 路奖励爬升更快且平台更高。

### 时长对齐与翻译质量在双向评测中如何兼得

评测用 CVSS-T 中英双向测试集共 4,897 个样本对，其中中文合计 8.2 小时，英文合计 6.3 小时，与训练语料无重叠，可视为域外检验。翻译质量看文本与语音两路 BLEU 及其均值，以及基于参考的 COMET 与免参考的 COMETKiwi，其中语音一路先由语音识别转写再打分，英文转写用既有大词表工具，中文转写用既有中文工具并统一转简体按字符打分。语音与韵律看 A.PCP 与基于 WavLM 嵌入余弦的 SECS，时长看 SLC-0.2 与 SLC-0.4 加平均绝对误差 MADE 与平均相对误差 MRDE。对照覆盖通用大模型、语音翻译模型与自家变体，外部对照均用默认解码与固定方向指令且不做后处理。

#### 评测口径与时长翻译主结果

下表汇总原文双向主结果中的关键变化幅度，列出时长符合率、绝对误差与翻译均分，便于一次看清从基座到显式思考再到强化的阶梯变化。方向标记沿用原文英中与中英双向，时长符合率越高越好，误差越低越好，翻译均分越高越好，表后结合原文数值说明分工。

| 方向 | SLC-0.2 变化↑ | MADE 变化↓ | AVGBLEU 变化↑ |
| --- | --- | --- | --- |
| EN-ZH | 0.487 到 0.997 | 0.63 s 到 0.18 s | 27.25 到 30.95 |
| ZH-EN | 0.305 到 0.934 | 1.31 s 到 0.48 s | 24.88 到 27.30 |

精简对比显示时长收益主要来自显式思考，翻译增益主要来自强化。引入思考后 EN-ZH 的 MADE 从 0.63 s 量级降至 0.18 s，ZH-EN 从 1.31 s 量级降至 0.48 s，SLC-0.2 分别从 0.487 与 0.305 跃升至 0.997 与 0.934。强化再把 ZH-EN 的 AVGBLEU 从 24.88 推到 27.30，EN-ZH 从 27.25 推到 30.95，同时把相对误差压到最低位。思考的作用在于生成声学单元前先在符号层权衡语义密度与语音长度，选词与句式兼顾可懂度与时长预算，后续强化在保持时长同时提升译准，两者互补。

为检验奖励能否在无时长监督语料时依然起效，论文做了零监督强化对照，直接在基座上跑 1,000 步组相对优化。下图为该对照的 4 条训练曲线，横轴均为步数，纵轴依次为时长边距、文本 BLEU 与 COMETKiwi 与总奖励，三色分别对应中译英、英译中与双向合计，请先看总体走势再对比各子图的波动幅度。

[![原论文 Figure 4：Zero-GRPO training dynamics on CVSS-T.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/74878538fed9/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/74878538fed9/figure-4.png)

*论文图 4：零监督强化训练曲线：时长、文本、语义与总奖励随步数变化（原论文 Figure 4）。*

像素左侧时长边距随步数稳步爬升，中译英蓝色从接近 0 升至约 28，双向合计红色升至约 22，英译中绿色升至约 16，三者均高于起点。中间文本 BLEU 在前 100 步冲高后回落震荡，蓝色波动最大但终值仍居上，绿色终值最低。COMETKiwi 蓝色稳定在 80 上下，红色稳定在 72 上下，绿色在 60 到 70 间波动。总奖励蓝色快速抬升后在 125 到 135 间平稳，红色在 110 上下，绿色在 90 上下，说明时长信号可作为序列级目标被优化且未拖垮语义奖励。

#### 推理开销与人工听感检验

下表为原文附录的推理代价表，仅统计大模型部分而不含共用声码器，在单张 A100 80 GB GPU（图形处理器）上平均 100 条测得。列出生成单元数、浮点运算量、时延与实时因子，便于权衡显式思考带来的时长收益与计算代价，表中勾选表示启用思考链。

| Model CoT Gen. Tokens GFLOPs/Utt. | Latency | (s) RTF |
| --- | --- | --- |
| DuraS2ST (ours) 135 1.76k × | 2.48 | 0.50 |
| DuraS2ST (ours) ✓ 909 11.9k | 14.80 | 2.99 |
| Step-Audio-2-mini 128 1.68k × | 2.30 | 0.47 |
| Step-Audio-2-mini-Think ✓ 213 2.78k | 3.64 | 0.73 |
| UniSS (Quality mode) ✓ 286 0.75k | 7.27 | 1.47 |

无思考时本方法平均生成 135 个单元，实时因子为 0.50，与无思考基座的 0.47 接近；启用思考后增至 909 个单元与 2.99，说明开销主要来自推理长度，关闭思考可支持低时延在线推理。人工听评 MOS（平均意见分）请 6 位评分者在 160 个匿名样本上按 1 到 5 分打分，思考强化版在中译英平均 4.43 分居首。该人工结论与 COMETKiwi 等神经代理打分互补，共同说明同步改善未明显损伤音质。零监督对照去掉时长奖励后误差回升，通用模型附加寒暄语音双降，部分对照在翻译分仍占优，提示时长最优不等于翻译最优。

从执行顺序看，质量奖励鼓励语义保真，时长边距奖励把时长一致性做成有容忍的软约束，格式门控先过滤结构非法输出再计分。跨模态分工把时长优势只归于声学段、质量优势同时归于思考与声学段，避免用语音时长误差污染前段语义规划，也避免为压时长牺牲译准，与上文阶梯增益一致，补清了奖励如何各司其职又协同起效。

### 仅中英离线验证下的边界与复现注意

#### 适用边界与离线约束

结论成立的前提是中英双向这一对结构差异较大的语言评测完全落在 CVSS-T 双向测试集上。该测试集含 4,897 对样本，总计中文 8.2 小时与英文 6.3 小时。论文明确该选择只能代表部分跨语现象，尚未覆盖更多语系口音与社会语言场景，音素长度与措辞密度的关系在其他语言中可能不同，因此时长对齐的统计结论不宜直接外推。附录的时长直方图与联合密度同样只反映该语料中等长度区间的分布，超长或极短输入的表现仍是空白，需要更多语种验证。

结构上当前为先想后说的离线形态，必须完整解码思维链 (CoT) 推理轨迹后才输出首个声学单元，天然适配视频配音等可离线处理的任务。论文在局限中承认这还不支持流式与同声传译所需的细粒度交错，未来需探索思维链与发声更紧密交替的变体。实际部署若需低时延，可参考附录关闭思维链的模式，此时 RTF (实时因子) 接近无思考基座，但会损失显式规划带来的时长精度，需要在业务容忍度内取舍。

#### 复现核对与选型建议

复现核对需区分三件事。论文给出项目页链接，该链接为论文提及的第三方链接，当前可访问不等同于作者已公开代码权重与数据。训练侧披露较完整，包含优化器学习率批量序列长度低秩适配器秩与采样配置，可按 8 张 A100 与单张 A100 的硬件说明复刻。数据侧称将发布时长对齐推理语料并给出构造阈值与提示模板，但合成所用内部语音模型与部分评估器版本需按附录实现细节配齐，否则转写与说话人相似度分数难以对齐。

训练执行分两段衔接。先在时长对齐语料上做全参数微调，优化器采用 AdamW，学习率为 1e-5，全局批量为 128，序列上限为 16,384 个单元，共训练 4,000 步，使模型先学会在声学单元前规划语义与音素长度。再以该微调模型为起点做强化优化，接入低秩适配器并更新 1,000 步，时长容忍取 5%，格式门对非合规轨迹清零，两段分工分别解决可学初始化与序列级权衡。

选型上若目标是配音级同步且能接受离线延迟，优先启用思维链与强化后的完整模型并保持 5% 左右的时长容忍与格式门校验。若目标是在线或资源受限场景，可关闭思维链以换取接近一半 RTF 的速度，此时仍保留时长对齐语料带来的基础增益，但需接受绝对误差回升。无论哪种模式都应同时报告 SLC 系列阈值指标与 MADE 与 MRDE 细粒度误差，并补一到五分的人工听评，避免只看神经代理分数而掩盖自然度与音色损失。试听可对照项目页与论文波形示例，重点听目标时长是否贴合源包络而非臆测音质好坏。

推理代价的实测数据可为上述取舍提供依据。在单张 A100 GPU (图形处理器) 上对 100 条 CVSS-T 语音的统计中，不启用思维链时平均生成 135 个单元，计算量为 1.76k GFLOPs，时延为 2.48 s，RTF 为 0.50，接近无推理基座的 0.47。启用思维链后平均生成 909 个单元，计算量升至 11.9k GFLOPs，时延为 14.80 s，RTF 为 2.99。这一对比说明时长精度主要来自显式规划的额外开销，部署时需在同步质量与响应速度之间权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：合成目标语音采样率为 24 kHz ，说话人嵌入提取为 16 kHz ，回应流为每一文本单元配四个声学单元，最大序列长度为 16,384 个单元，源筛选时长为 3 s 到 20 s ，时长容忍为 5% ，声码器与大模型解耦评估。
- **训练与评测数据**：训练用自建 DuraSet-440K 共 440,705 对约 1,000 小时含 229,410 条英到中和 211,295 条中到英源自 LEMAS 英中文子集，评测用 CVSS-T 中英测试集共 4,897 对中文 8.2 小时英文 6.3 小时与训练无重叠。
- **算力与训练耗时**：有监督在 8 张 A100 80 GB GPU 上训练，强化用低秩适配与高效采样服务加速，推理代价在单张 A100 80 GB GPU 上平均 100 条测得，声码器不计入大模型统计。
- **核心超参数与配置**：有监督全参数 4,000 步 AdamW 学习率 1e-5 预热 5% 全局批量 128 最大长度 16,384 ，强化 1,000 步学习率 1.5e-5 散度系数 0.001 每输入 16 条温度 1.0 截断 0.99 与 50 ，低秩秩 16 系数 32 时长容忍 5% 平滑 0.02 锐度 0.5 截断 5 ，推理温度 0.7 截断 0.9 重复惩罚 1.05 。
- **推理速度与部署开销**：无思考平均 135 个单元约 1.76k 十亿浮点运算时延 2.48 s ，实时因子为 0.50 ，有思考增至 909 个单元约 11.9k 十亿浮点运算时延 14.80 s ，实时因子为 2.99 ，关闭思考可支持低时延在线推理。
- **开源产物与协议状态**：论文正文给出项目页链接，第三方检查显示该链接当前可访问，但归属未确认为作者维护，不等同于作者已公开代码权重与数据，骨干模型与评估工具需按附录公开检查点与脚本配齐，原文未披露是否提供一键运行说明。
- **附录与补充材料要点**：附录含预过滤提速对比，建库模型阈值与提示模板，训练奖励实现与基线提示，评测分词与语音识别配置，定性波形示例与主观界面，局限明确仅中英离线验证与流式缺失，伦理强调需授权使用合成语音。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1525`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1525/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1525.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1525`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：单个语音语言模型先显式思维链规划措辞与音素足迹再合成TA4序列，将时长对齐重构为可验证的推理规划问题。

- 核心优势：在CVSS-T 4897对上ZH-EN的SLC-0.2从0.305提升至0.934、MRDE从0.396降至0.068且AVGBLEU同步提升至27.30。

- 核心优势：构成Baseline-Instruct-Think-Think-RL完整消融链并保留Zero-GRPO去时长奖励对照，直接验证边距奖励因果贡献。

- 主要短板：评测仅聚焦中英双向这一结构差异语对，先完整解码思维链再发声的架构仅适配离线配音而不支持流式同传。

- 主要短板：EN-ZH平均BLEU 30.95仍低于UniSS(Q)的32.60且MADE从0.18s微升至0.23s，主观评测仅6名评分者160个样本且未报告置信区间。

- 主要短板：训练奖励直接用&lt;tts&gt;段内文本词元拼接作为语音转写代理，与评测用Whisper-large-v3与Paraformer-zh转写存在代理间隙。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
