---
title: "SimulS2ST-Omni: Data-Efficient Streaming Speech-to-Speech Translation via Explicit Trajectory Supervision"
date: 2026-11-30
draft: false
description: "针对长篇流式语音翻译缺少逐步监督与配对数据稀缺的问题，本文用文本声码联合轨迹与思考发声双流结构，仅以约 2,000 小时配对数据在长篇评测上追平闭源系统，代价是合成构建的配对与固定声学后端仍限制真实同传覆盖。"
tags: ["多任务学习", "流式处理", "语音", "语音到语音翻译"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "联合轨迹监督如何让流式语音翻译摆脱大数据依赖"
paper_digest_original_title: "SimulS2ST-Omni: Data-Efficient Streaming Speech-to-Speech Translation via Explicit Trajectory Supervision"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1135"
paper_digest_workbench_source_sha256: "617752e9b816b70b423a1fd198c1270cb16a2c44443fbbc14eba9363b8bcda05"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1135/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1135.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音到语音翻译"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长篇流式语音翻译缺少逐步监督与配对数据稀缺的问题，本文用文本声码联合轨迹与思考发声双流结构，仅以约 2,000 小时配对数据在长篇评测上追平闭源系统，代价是合成构建的配对与固定声学后端仍限制真实同传覆盖。"
paper_digest_reader_sections: [{"heading":"长语音连续翻译为何不能靠短句切分解决","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"联合文本声码轨迹把读与写排成显式时刻表","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"思考者与发声者分工如何缓解模态干扰","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段多任务训练与延迟倍率如何共用一个检查点","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"句子级评测中质量延迟曲线呈现何种形态","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"长篇无界生成能否保持质量延迟前沿","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"单调性过滤与辅助任务何者决定低延迟下限","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"合成配对与固定声学后端带来哪些未验证边界","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong, Shenzhen","Amphion Technology Co., Ltd."],"name":"Rongshen He"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen","Amphion Technology Co., Ltd."],"name":"Xinyu Liang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Dekun Chen"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Jiaqi Li"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen","Amphion Technology Co., Ltd."],"name":"Mingjie Chen"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen","Amphion Technology Co., Ltd."],"name":"Zhizheng Wu"}]
paper_digest_abstract_sha256: "6e5870a89f9ddb05144f54f6a0180c6c7819c19450a0c701ef6eb1d1da665d5a"
paper_digest_sidecars: {"citation.bib":{"sha256":"60e90d6d3983916d76d4e090387b89e35653bc34bc99ad8cc2f54ae8be44325b","url":"/audio-research-portal/client/papers/2026-11-30/conference-7a9097bc36978f69e3161447/citation.bib"},"citation.json":{"sha256":"74203f24d73a19291c37bc71beee78bf2bb040db0c6dcf933a36344de3976824","url":"/audio-research-portal/client/papers/2026-11-30/conference-7a9097bc36978f69e3161447/citation.json"},"citation.ris":{"sha256":"7b42fc340ccf6960c11ff2564634240eceeb0deb8115041a0e50d34e9db39f4b","url":"/audio-research-portal/client/papers/2026-11-30/conference-7a9097bc36978f69e3161447/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0c17ea60d82c45aed2c44171e90cb5339bbd4092b2d9402d75aa715e3c0f706e","url":"/audio-research-portal/client/papers/2026-11-30/conference-7a9097bc36978f69e3161447/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1135"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1135"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1135"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1135/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1135.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c628189ffac6989a176ae92cf266501e56bf00bfa47dbbc0ffd171667c2c3288"
paper_digest_api_reader_plan_sha256: "ad1d1889a5ff9e62cff29f5ea0e13b711dad3c3b6dc1c1168b474aa7c4e298b3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9cc0804c9c9d6e7240984f3a1127b79182e6c388e93dd999c11b89e313f3a2a9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "112e6144059089b653fc1d6dd71462b49b57196d4e57d803af17b7ad3efe06a8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f7c31e7b2d728c06cf1f814ccfd0555efd86981b031b2602e8b2b28532bbe2de"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3316aa33f070c8767ef8b8bf6418c2fa6aab7b64a5b9280dac1b3564aa60bf4c"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-to-speech-translation","label":"语音到语音翻译"}]
paper_digest_primary_method: "多任务学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 联合轨迹监督如何让流式语音翻译摆脱大数据依赖

> 英文题目：*SimulS2ST-Omni: Data-Efficient Streaming Speech-to-Speech Translation via Explicit Trajectory Supervision*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1135`
> DOI：`10.18653/v1/2026.emnlp-main.1135`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1135/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1135.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation) → [语音到语音翻译](/audio-research-portal/papers/?concept=task.speech-to-speech-translation)
- **研究方法**：[多任务学习](/audio-research-portal/papers/?concept=method.multitask)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Rongshen He：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co., Ltd.
- Xinyu Liang：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co., Ltd.
- Dekun Chen：The Chinese University of Hong Kong, Shenzhen
- Jiaqi Li：The Chinese University of Hong Kong, Shenzhen
- Mingjie Chen：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co., Ltd.
- Zhizheng Wu：The Chinese University of Hong Kong, Shenzhen；Amphion Technology Co., Ltd.

## 📌 核心摘要

**问题与瓶颈：** 流式语音到语音翻译以连续源语音为输入，以目标语音波形为输出，要求在未听全句时增量提交并控制延迟。现有路线或依赖句子级边界、对齐触发与单调注意力，在无分句长流上缺乏稳定训练接口，或依赖超过 4 万小时配对音频、专家对齐与复杂强化学习。根本困难有二：一是长流是隐式读、等、写路径问题，语音输出还要求对声学语义码作不可撤销的时间敏感提交；二是同一解码器同时承担理解、文本规划与稠密码预测，统一理解与生成存在表征冲突，在低资源下被放大。

**核心思路与方法架构：** 与最接近的统一解码器基线的实质增量是保留相同语音编码器、基座初始化、语义码表与冻结声学后端，只改变目标侧监督与参数化。单条样本先经强制对齐得词边界，再经跨语言词对齐定最早可提交源前缀，并经单调化吸收局部语序重排，再将目标音频语义码按目标词边界切分并继承同一边界，按源块合并为离散读、等、写轨迹。训练目标为分块联合对数似然，块上下文包含已消费源语音与已生成文本加码序列。Thinker 负责目标文本规划并输出隐状态，0.4B 参数 Talker 以该隐状态加对齐文本嵌入为条件生成语义码，流匹配保留最近 4 秒源音频与 2 秒已生成音频作提示上下文，延迟乘子 m 将多个源块合并为一步，单个检查点覆盖 m 为 1 至 12 的延迟档。

**关键实验与核心代价：** 在 CVSS-T 离线集上，3B 参数 Thinker-Talker 的 ASR-BLEU（对合成语音转写后再计 BLEU，越高越好 ↑）在英译中为 31.12，在中译英为 25.18，高于匹配 Dec-only 基线的 27.12 与 23.41，文本 BLEU（↑）为 33.73 与 26.41，高于基线的 31.59 与 24.90，但声学侧 A.PCP（韵律一致性，越高越好 ↑）与 SIM-O（说话人相似度，越高越好 ↑）低于基线。RealSI 句子级流式中 Talker 在各延迟档高于 Dec-only 与 SeamlessStreaming，波束搜索下高延迟档超过自身离线参考与开源离线 UniSS-Q。ACL60/60-dev 长流英译中流式文本翻译在 m3 档经波束搜索达到 52.30 BLEU（↑），高于同延迟区学术基线。消融显示无单调过滤时 m1 档 BLEU 跌至英译中 4.59 与中译英 3.56，NIR 过滤后恢复至 21.14 与 11.98；配对数据降至 10% 时保留辅助多任务仍接近全量，去掉辅助后英译中 m1 从 17.30 降至 9.47。人工听测总体分在延迟匹配 m5 档为英译中 4.15 对 4.12、中译英 4.64 对 4.01。代价是 Dec-only 约消耗 2 倍 GPU 小时，计算感知延迟比理想延迟平均增加约 2 秒。

**适用边界与深读导览：** 结论成立前提是中英双向、合成目标语音训练、真实人声评测，以及编码器与声学后端冻结。未覆盖多语种、真实同传训练对、端到端流式声学后端与跨块韵律连贯失效场景，附带演示页可对照试听现象与基线差异。欲深究单调边界、联合分布分解与三阶段训练配置，可查阅下文方法概述和架构、细节详述与附录评测协议。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长语音连续翻译为何不能靠短句切分解决

长篇流式语音到语音翻译要求系统在源语音不断到达时增量做出读与写的抉择，并在严格延迟下连续生成目标语音。与离线整句翻译不同，系统无法等待整句结束，也无法回改已发出的声音。级联做法先识别再翻译再合成，延迟叠加且误差逐级放大。端到端语音语言模型虽有较强推理能力，却多限于整句离线处理，难以直接用于无界流。

从输入输出看，源语音记为 \(X\)，目标文本记为 \(Ytext\)，目标波形记为 \(Ywav\)。系统不直接建模波形，而是用固定分词器 \(Q\) 把目标语音转成离散语义码 \(Ycode\)，再用冻结的流匹配模型与声码器后端 \(D\) 从码还原波形。流式训练把联合目标切成多个组块，每块对齐到源帧下标 \(g_c\)，下标单调不减，离线只是组块数 \(C\) 等于 1 的特例，流式则对应 \(C\) 大于 1 的连续承诺。

已有路线有两处具体瓶颈。其一，长篇流式本质是隐式路径问题，模型须自主决定何时读入与何时写出，缺少逐步监督。面向文本输出的轨迹方法可把延迟策略写进自回归过程，但语音输出要求不可撤销地承诺声学语义码，时间敏感性更强。其二，有限的端到端证据须同时支撑源语理解、目标文本规划与稠密声码预测，而统一解码会让理解与生成争夺同一表征，互相干扰。

本文用三项设计回应上述矛盾。首先，仅用约 2,000 小时高质量中英配对语音，叠加在规模大得多的辅助监督之上，配对池经跨语言对齐与单调性过滤得到。其次，提出联合文本声码承诺路径，把目标文本与声码按词边界一起排成读等待写步骤，不再需要单独的语音侧发射控制器。最后，用受控对比证明双流结构比统一解码更能利用有限配对数据，并在 RealSI 与 ACL60/60-dev 上达到与闭源 LiveInterpret 2.0 可比的质量延迟表现。

### 联合文本声码轨迹把读与写排成显式时刻表

训练把整句目标重写为按源前缀分块的教师轨迹。记轨迹为多组三元组，每组包含文本块、声码块与所需源帧边界，边界单调不减。以 1 秒源块为例，系统每读入约 1 秒源语音便形成一个读入区间，落在同一区间的相邻目标词及其声码继承同一单调边界并组成一组写出。若该组无新增目标则记为读等待，否则联合发出文本与声码。原文未披露编码器帧率与隐层维度，此处不虚构具体张量形状，仅保留分块与汇合逻辑。

下面这张轨迹构造示意值得沿箭头细读。左半给出强制对齐与跨语言对齐，绿色与紫色波形分别表示源语音与目标语音，中间中文词与英文词之间有多条交叉连线。右半给出按组块组织的输入、文本目标与声码目标，前两组对应等待，后两组对应写出。先看左侧如何定出每个目标词最早可写的源位置，再看右侧如何把文本与声码绑在同一边界上统一发射。

[![原论文 Figure 1：Streaming trajectory construction.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6aca686f20ea/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6aca686f20ea/figure-1.png)

*论文图 1：流式轨迹构造：左为强制对齐与跨语言对齐定出最早可写位置，右为文本与声码按区间分组为等待与写出（原论文 Figure 1）。*

图中例子为大多数寡妇蜘蛛的毒液并不会致人死命对应 The venom of most widowed spiders does not kill。左侧源词经强制对齐得到 0.1 秒与 0.34 秒等词边界，目标词得到 0.12 秒与 0.53 秒等边界，跨语言连线存在语序交错。经单调化后，目标文本与切分后的目标声码继承同一源边界，再按 1 秒源区间分组。前两组无可写内容记为等待，后两组分别写出长句主体与 kill 及其声码，离线即为整句一次读入的特例。

在该教师轨迹下，模型按组块分解联合对数似然，每步以已消耗源语音与已生成文本声码为条件预测下一组块。训练时用延迟倍率 \(m\) 合并源组块以覆盖多档延迟，单个检查点可扫出整条曲线。推理时用滚动键值缓存与分块流匹配保持跨块音色连贯，并保留最近 4 秒源音频与最近 2 秒生成音频作提示，以减少块间断裂与韵律抖动。

### 思考者与发声者分工如何缓解模态干扰

#### 双流拆分与统一解码的参数化差异

为隔离声码预测路径的影响，两种结构共用同一语音编码器、同一基座大语言模型、同一语义码分词器 \(Q\) 与同一冻结声学后端，训练数据池也完全相同。唯一差别在于如何参数化给定组块上下文的联合分布。思考者负责文本规划，发声者负责声码预测，两者通过隐状态衔接。统一解码则把 16,384 个声码并入文本词表，用单个自回归头在每组块内先写文本后写声码。

双流做法把联合概率拆为两步。思考者先依组块上下文生成目标文本并留下确定性隐状态序列，发声者再以该隐状态与对齐的目标词嵌入为条件预测声码。发声者仅约 0.4B 参数，词嵌入与输出头为 DualCodec 词表重新初始化并加入 4 个特殊符号，分别标记声码序列起止、填充与遮蔽。思考者与发声者均从 Qwen2.5-Omni 初始化，声码相关参数全新学习，编码器与思考主体在部分阶段冻结或只用低秩适配更新。这种衔接使声码预测始终能看到已提交文本与思考者隐状态，从而把语言规划与稠密声学预测分开。

#### 三阶段训练与流式解码的执行过程

统一解码把文本词表与声码词表合并为统一词表，在每组块内先写文本后写声码。为缓解理解与生成的冲突，该对照引入双分支低秩适配预热。理解分支约 7 成训练量为翻译、识别与相关任务并训练 1 个周期，生成分支约 9 成训练量为语音合成与相关生成任务并训练 2 个周期以耗尽语音合成数据，随后再融合进入多任务联合训练。

两条路线在第二阶段共用同一多任务配比，语音识别、语音翻译、文本翻译、语音合成与配对语音翻译按 0.2:1:0.5:1:1.5 抽样，并以 1 成概率把语音翻译目标替换为识别任务，目标为 30k 步。第三阶段合并已有适配器后启用全新低秩适配并冻结嵌入与预测头，在多任务轨迹上微调 1 个周期。延迟乘子取值 1 至 12，用于合并源语块，单个检查点覆盖全部延迟档。该对照消耗约 2 倍 GPU（图形处理器）小时，比较条件对双流并不有利。

初始化公平性也经过对照。两条路线均从同一 Qwen2.5-Omni 家族公开权重起步，仅与 DualCodec 词表直接交互的嵌入与输出头全新初始化。纯语音合成对照显示，从 Qwen 发声体起步仅带来小幅优化，从零起步的发声者依然接近并优于统一解码语音合成支路，说明增益主要来自结构分离而非训练时长或初始化。

结构差异带来智能与音质的权衡。离线评测显示双流在内容指标占优而统一解码在声学指标占优，说明强制同一解码器预测稠密声码会损害中间文本规划。双流把声码生成限制在轻量发声者，既保护文本推理，又为目标语音建立更忠实的内容实现路径。解码侧两条路线保持一致，文本重复惩罚 1.2 并限制 5 元无重复片段，声码重复惩罚 1.4，流式采用滚动窗口键值缓存并在越界时保留最近历史轮次重做前向，声学后端以最近 4 秒源音频与 2 秒生成音频为提示以平滑块间衔接。流式下该优势进一步放大，轨迹微调本身无法弥合统一解码的内部冲突，这一点在后文句子级与长篇曲线中反复出现。

### 三阶段多任务训练与延迟倍率如何共用一个检查点

训练分三阶段并严格控制变量。第一阶段预热时思考者冻结而发声者只学语音合成，统一解码则做双分支低秩适配预热。第二阶段按 0.2 比 1 比 0.5 比 1 比 1.5 混合识别、语音翻译、文本翻译、语音合成与配对语音翻译，并以 1 成概率把语音翻译目标替换为识别以缓解识别数据稀缺。第三阶段合并旧适配器并挂载新的低秩适配，冻结嵌入与预测头，只在过滤后的多任务轨迹上微调 1 轮，延迟倍率在 1 至 12 间采样合并源组块。

下表列出按任务划分的训练数据规模，词元以百万计，音频时长汇总识别、语音翻译、第一阶段语音合成与配对语音翻译 4 类语音。文本翻译不贡献音频时长故记为横线。先看总量与各任务占比，再看配对语音翻译仅约 2,000 小时，其余辅助监督规模大一个数量级，这正是本文低资源设定的核心前提。

| Task | Tokens (M) | Audio duration (h) |
| --- | --- | --- |
| TTS | 4,531.3 | 89,595.8 |
| MT | 4,011.7 | — |
| ASR | 293.1 | 2,811.9 |
| S2TT | 2597.2 | 24,359.1 |
| S2ST | 307.4 | 2,104.8 |
| total | 11,740.7 | 118,871.6 |

表中语音合成词元 4,531.3，音频 89,595.8 小时，占比最大。语音翻译词元 2,597.2，音频 24,359.1 小时。配对语音翻译仅词元 307.4，音频 2,104.8 小时。识别词元 293.1，音频 2,811.9 小时。总量词元 11,740.7，音频 118,871.6 小时。配对稀缺而辅助充足，消融将证明保留辅助混合可在配对降至 1 成时仍维持流式质量，移除则低延迟彻底崩塌。

### 句子级评测中质量延迟曲线呈现何种形态

评测区分离线与流式并统一文本归一与打分流程。离线用 CVSS-T 中英测试集，含 4,897 句对，中文 8.2 小时与英文 6.3 小时。流式句子级用 RealSI，中英方向分别约 51 分 12 秒共 431 段与 44 分 17 秒共 347 段。长篇另用 ACL60/60-dev 共约 1 小时真实演讲。内容用 BLEU（文本翻译得分）与 ASR-BLEU（先识别合成语音再算的翻译得分），语音用 A.PCP（韵律一致性自动分）与 SIM-O（说话人相似度），延迟用 LAAL（长度自适应平均延迟）与 StreamLAAL（长篇流式延迟）。

下表给出 RealSI 流式语音翻译的 ASR-BLEU 随延迟档 m2 至 m6 的变化，分句子级与整篇文档两类，覆盖英译中与中译英两方向。表中同时列出闭源 LiveInterpret 2.0 的报告工作点作参照。先看句子级两方向的绝对值与随延迟上升的斜率，再看长篇文档是否出现灾难性衰减，这是检验联合承诺路径能否管理无界生成的关键。

| Type Direction | m2 | m3 | Ours m4 | m5 | m6 | LiveInterpret ASR-BLEU |
| --- | --- | --- | --- | --- | --- | --- |
| En→Zh | 24.21 | 25.01 | 25.54 | 25.92 | 26.32 | 29.09 |
| Sent |  |  |  |  |  |  |
| Zh→En | 19.55 | 21.07 | 22.47 | 22.94 | 23.47 | 22.19 |
| En→Zh | 26.58 | 28.42 | 29.69 | 30.04 | 29.73 | 29.33 |
| Doc |  |  |  |  |  |  |
| Zh→En | 22.40 | 22.62 | 24.37 | 26.53 | 25.60 | 26.80 |

句子级英译中自家从 24.21 升至 26.32，LiveInterpret 为 29.09，仍有约 3 分差距。句子级中译英自家从 19.55 升至 23.47，已超过 LiveInterpret 的 22.19。长篇文档英译中自家从 26.58 升至 30.04，高档超过 LiveInterpret 的 29.33。长篇中译英自家从 22.40 升至 26.53，LiveInterpret 为 26.80，差距收窄至可比范围。结果说明高延迟档已具竞争力，但句子级英译中仍落后。

下面这张声学质量权衡图把同一批句子级运行换成声学视角。上排为韵律一致性自动分随延迟的变化，下排为说话人相似度随延迟的变化，左右分别为英译中与中译英。红线为双流 4 波束，橙线为双流贪心，蓝线为统一解码贪心，灰线为 Seamless，紫星为 LiveInterpret，粉色虚线为自家离线参照。先看红线是否随延迟超过粉线，再看紫星与红线的相对高低。

[![原论文 Figure 4：RealSI sentence-level acoustic quality tradeoff: A.PCP and SIM-O against LAAL for En→Zh and Zh→En.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6aca686f20ea/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6aca686f20ea/figure-4.png)

*论文图 4：句子级声学权衡：韵律一致性与说话人相似度随延迟的变化，双流随延迟超过离线参照（原论文 Figure 4）。*

图中曲线显示双流红线在两方向韵律分上高于统一解码蓝线与 Seamless 灰线，且随延迟倍率增大超过自家离线虚线，说明分块联合生成改善了局部节奏而非仅保持。说话人相似度上双流与统一解码接近，均远高于 Seamless。LiveInterpret 紫星在韵律与相似度上均低于同延迟红线，尤其在中译英方向差距明显。离线时统一解码曾在声学占优，流式下该优势被逆转，证实结构解耦对连续生成的必要性。

### 长篇无界生成能否保持质量延迟前沿

长篇语音到文本评测进一步检验无界上下文管理。ACL60/60-dev 为 5 场英文口头报告，源语音约 1 小时，报告流式侧 BLEU 与 StreamLAAL 来自同一长篇运行。对比如 CMU 的 7B 与 8B 模型、NAIST-25 与 IWSLT 基线语音活动检测，均取自论文报告或数字化曲线作趋势参照。贪心提供快速基线，4 波束搜索给出质量上限，两者延迟档均由同一检查点经延迟倍率扫出。

下面这张长篇英译中权衡图横轴为流式延迟，纵轴为 BLEU。绿虚线为自家双流 4 波束，蓝点线为统一解码 4 波束，橙实线为双流贪心，青绿实线为 NAIST-25，浅青线为 IWSLT 基线，紫色三角与菱形为 CMU 2 模型。先看绿线与蓝线的上下关系，再看绿线相对外部系统的整体位置，橙线位置则说明贪心是否已具竞争力。

[![原论文 Figure 5：ACL60/60-dev long-form En→Zh streaming S2TT trade-off. BLEU against StreamLAAL.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6aca686f20ea/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6aca686f20ea/figure-5.png)

*论文图 5：长篇英译中语音到文本权衡：BLEU 随流式延迟的变化，双流 4 波束位于最上方（原论文 Figure 5）。*

图中曲线显示绿线在全延迟段位于蓝线上方，低延迟约 1,300 ms 处两者同起于 41 分附近，随后绿线迅速升至 51.6 分以上并在高延迟达 53.9 分，蓝线最高约 51.2 分。橙色贪心在中段约 41.4 分至 48.9 分之间波动，仍高于 NAIST-25 的 33.9 分至 41.4 分与 IWSLT 基线的 20 分至 24 分。CMU 两单点约 40.7 分与 44.4 分，低于同延迟绿线约 7 分以上，证实轨迹加双流在长篇前沿占优。

### 单调性过滤与辅助任务何者决定低延迟下限

消融用 60,000 条轨迹子集分离数据质量、采样策略与配对预算的影响。单调性用归一化逆序率 \(NIR\)（逆序数占比，越低越单调）与 Spearman 相关度量，延迟倍率在 1 至 12 间均匀或按线性高斯加权采样。预算消融把配对语音翻译降至 1 成，并对比保留与移除辅助混合的差异。所有消融均在长篇语音到文本或句子级语音到语音上按 m1 至 m4 报告，以定位低延迟崩塌的来源。

下面这张汇总分布图解释过滤保留了何种样本。上排为 \(NIR\) 分布，下排为 Spearman 分布，左右分别为英译中与中译英，纵轴为对数密度。蓝色为经单调性分层筛选的轨迹池，红色为随机抽样，虚线为各自均值。先看上排蓝色均值是否右移且尾部更厚，再看下排蓝色均值是否略低，这对应有意保留 1 成高逆序配额以覆盖难例，而非一味追求完全单调。

[![原论文 Figure 6：Pooled NIR and Spearman distributions for NIR-stratified vs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6aca686f20ea/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6aca686f20ea/figure-6.png)

*论文图 6：轨迹池分布：单调性分层筛选与随机抽样的逆序率与相关度对比，筛选池更难但可控（原论文 Figure 6）。*

图中分布显示随机抽样在 \(NIR\) 为 0 附近密度更高，筛选池均值英译中 13.79% 对 9.66%，中译英 15.86% 对 9.92%，Spearman 均值略低，证实筛选池更难但仍可控。下表给出句子级配对预算消融，数值为 ASR-BLEU，均为贪心解码。先看双流全量与 1 成保留辅助的差距，再看移除辅助后 m1 是否崩塌，最后看统一解码是否始终被压制。

| Direction | Model | Paired-S2ST budget | m1 | m2 | m3 | m4 |
| --- | --- | --- | --- | --- | --- | --- |
|  | Talker | Full | 17.30 | 21.49 | 23.02 | 24.04 |
|  | Talker | 10% | 15.50 | 20.00 | 21.49 | 23.47 |
| En→Zh | Talker | 10% w/o aux | 9.47 | 18.46 | 21.12 | 21.90 |
|  | Dec-only | Full | 12.70 | 14.98 | 15.61 | 17.44 |
|  | Dec-only | 10% | 13.02 | 14.07 | 15.38 | 16.52 |
|  | Dec-only | 10% w/o aux | 12.96 | 13.97 | 14.22 | 15.93 |
|  | Talker | Full | 12.49 | 16.88 | 17.55 | 18.78 |
|  | Talker | 10% | 9.76 | 15.57 | 17.53 | 18.59 |
| Zh→En | Talker | 10% w/o aux | 8.45 | 14.62 | 16.91 | 18.24 |
|  | Dec-only | Full | 10.88 | 12.94 | 14.01 | 15.45 |
|  | Dec-only | 10% | 10.29 | 12.82 | 14.16 | 15.12 |
|  | Dec-only | 10% w/o aux | 10.24 | 11.68 | 13.83 | 15.12 |

英译中双流全量 m1 至 m4 为 17.30、21.49、23.02、24.04，1 成保留辅助为 15.50、20.00、21.49、23.47，差距很小。移除辅助后 m1 跌至 9.47，下降近 8.0 分。统一解码全量仅 12.70 至 17.44，且移除辅助几乎无变化，说明其瓶颈在内部冲突而非数据。下表为长篇语音到文本的采样策略消融，数值为流式侧 BLEU，先看随机与单调过滤在 m1 的断崖，再看线性与高斯加权是否带来额外增益。

| Direction | Variant | m1 | m2 | m3 | m4 |
| --- | --- | --- | --- | --- | --- |
|  | RANDOM | 4.59 | 24.86 | 26.22 | 26.54 |
|  | NIR | 21.14 | 26.44 | 28.00 | 28.53 |
| En→Zh | NIR+LINEAR | 22.26 | 26.94 | 28.19 | 28.33 |
|  | NIR+GAUSSIAN | 22.08 | 26.91 | 27.60 | 27.90 |
|  | RANDOM | 3.56 | 14.55 | 17.32 | 17.08 |
|  | NIR | 11.98 | 18.42 | 19.89 | 21.73 |
| Zh→En | NIR+LINEAR | 12.83 | 18.83 | 20.40 | 21.63 |
|  | NIR+GAUSSIAN | 11.95 | 17.78 | 19.87 | 21.46 |

英译中随机 m1 仅 4.59，单调过滤升至 21.14，中译英随机 m1 仅 3.56，过滤升至 11.98，证明低延迟完全依赖高质量过滤。线性与高斯加权相对均匀采样差异不足 1.0 分，说明数据池稳定远比采样形状重要。种子重复显示 3 次平均标准差不超过 0.68 分，换用 Qwen3-ASR-1.7B 重打分后仅长篇中译英一处排序变化，整体结论不受转录后端主导。

### 合成配对与固定声学后端带来哪些未验证边界

#### 数据来源与过滤前提

结论成立有三项前提。其一，配对语音翻译经合成、跨语言对齐与内容过滤构建，目标语音为跨语言音色克隆而非真实同传录音，源端填充停顿与口音被有意保留，过于严格的过滤会损失韵律多样性。其二，评测流式测试集均为真实人类录音，合成仅用于训练，离线参照与流式曲线来自同一统一打分流程，LiveInterpret 延迟取论文报告值而非接口实测排队延迟，计算感知延迟另在附录用同种壁钟法重测。

配对池先用两套独立识别引擎对照参考转写做清洗，按词错率与长度阈值保留约 80% 至 95% 语句，再由强文本翻译模型补齐缺失的目标文本，目标语音统一用跨语言音色克隆合成。轨迹就绪池英译中含 1,470,930 条共 1,589.62 小时，中译英含 1,206,014 条共 816.06 小时，经中文 5% 与英文 7% 的识别错率阈值过滤后分别保留 78.76% 与 80.19%，再按归一化逆序率与句长分档抽样，兼顾单调监督与高难度重排序样本。

#### 后端固定与复现核对

其三，语言覆盖仅限中英双向，多语种流式数据稀缺使更广语言的轨迹训练未验证。语音编码器与声学后端固定，当前分块流匹配非完全流式原生，块间拼接存在可闻瞬态，首音节硬切与静音拼接会形成能量台阶。推理保留 4 秒源音频与 2 秒生成音频作提示以缓解，但超长连续生成的相干性与实时率仍受后端制约，统一解码在计算感知延迟下右移更明显。

复现核对须区分代码、权重与数据三件事。原文未披露完整开源状态，本文不声称代码或模型已公开。训练用 8 卡 A800，解码超参数如文本重复惩罚 1.2、声码重复惩罚 1.4、5 元无重复片段等均已给出，附录另有三阶段 GPU（图形处理器）小时与检查点选择规则。工程选型上，若追求内容忠实优先双流与 4 波束，若追求极低延迟可用贪心并接受跨块不连续的代价。

训练稳定性另有低预算多随机种子复核。在 1 成配对预算且无辅助混合的代表性消融中，两条路线各跑 3 个随机种子，标准差不超过 0.68 个 BLEU 点，3 种子均值与单次报告接近。检查点按每数据集 0.5% 抽样且上限 1,000 条的留出验证集选最低损失者，8 卡 A800 预算下全量多种子复跑代价过高，故以该低预算代理确认架构差距远大于随机波动。

人工听评与大模型仲裁进一步限定自动分的解读。15 例每方向的小规模听评显示延迟匹配档自然度与保真度与 LiveInterpret 相当，中译英整体 4.64 对 4.01 占优，英译中 4.15 对 4.12 基本持平，但评委非职业译员且样本少，MOS（平均意见分）标准差约 0.3 至 0.5。VIP 仲裁随延迟单调上升，英译中仍落后而中译英高档反超，说明自动分趋势可信但绝对值受转录后端影响，选型时应结合人工与计算感知延迟综合判断。

转录后端敏感性用同一批生成音频复测。主报告用 Whisper-large-v3 转写英文与 Paraformer-zh 转写中文，复测用 Qwen3-ASR-1.7B 在相同延迟档重算，LiveInterpret 取 3 次官方接口请求的均值与波动。4 组长短篇设置中 3 组排序不变，仅长篇中译英一方得分上移约 1.7 个 BLEU 点，从 26.32 至 28.03 而拉开差距，说明绝对分随后端漂移但主要结论稳定。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测配对波形为 16 kHz，轨迹按 1 秒源区间分组，延迟倍率在 1 至 12 间采样，推理保留最近 4 秒源音频与最近 2 秒生成音频作声学提示，原文未披露编码器帧率与隐层维度
- **训练与评测数据**：训练混合识别、语音翻译、文本翻译、语音合成与约 2,104.8 小时配对语音翻译，总音频 118,871.6 小时，词元总量 11,740.7 百万，评测用 CVSS-T、RealSI 句子级与长篇及 ACL60/60-dev 真人录音，合成仅用于训练
- **算力与训练耗时**：8 卡 A800 训练，双流第三阶段约 176 GPU 小时，统一解码第一阶段双分支预热约 1,248 GPU 小时，总耗约为双流 2 倍，推理侧原文未披露具体硬件与显存
- **核心超参数与配置**：思考者与发声者分阶段用低秩适配，学习率从 0.0004 降至 0.00002 量级，码本 16,384 加 4 个特殊符，文本重复惩罚 1.2 声码重复惩罚 1.4，5 元无重复片段，集束宽度 4
- **推理速度与部署开销**：流式用滚动键值缓存与分块声学合成，计算感知延迟较理想延迟约增 2,000 ms，贪心在低延迟实时率低于 4 波束，高延迟档实时率降至 1 以下，统一解码实时率显著更高
- **开源产物与协议状态**：原文未披露代码仓库与权重下载的公开状态，本文不声称已公开，仅给出演示页地址与附录配置，复现须以公开版本为准
- **附录与补充材料要点**：附录给出配对构建与单调性过滤细节，三阶段超参数与融合公式，离线理解与语音合成对照，计算感知延迟与实时率曲线，种子重复与第二转录后端敏感性，人工听评与大模型仲裁及失败案例分析

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.3/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1135`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1135/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1135.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1135`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：保留相同编码器与冻结声学后端下仅改变目标侧监督与参数化，形成严格匹配的双骨干受控对比。

- 核心优势：在多项公开基准上形成连续质量延迟前沿，并保留单调过滤与配对预算去辅助等直接退化对照行。

- 核心优势：配对预算降至10%保留辅助混合时仍接近全量，展现低资源配方在低延迟档的稳健性。

- 主要短板：配对流式数据经合成对齐过滤而非自然同传采集，强制对齐在口误时把首词压成0.08秒碎片触发过早提交。

- 主要短板：人工听测总体分差距微小且英译中配对检验不显著，第二套ASR重算未完整披露全部数值。

- 主要短板：未提及代码权重数据集可验证链接，附录仅称最终清单将在公开代码版本中列出。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
