---
title: "Adaptive Method for Self-Supervised Learning Models on Automatic Dialect Speech Recognition Based on Shared Knowledge of Japanese Dialects and Standard Japanese"
date: 2026-11-29
draft: false
description: "针对方言适配后标准语识别下降的问题，本文在 XLS-R 三阶段多任务微调的最终步同时混入标准语与方言数据，以 3.7 小时标准语加 62 小时方言取得方言字符错误率 28.5% 与标准语 5.5% 的兼顾效果，代价是标准语比例提高会轻微回升方言误差且电视与日常会话语料因标签与预处理问题未能超越讲座语料。"
tags: ["Adapter", "多任务学习", "自监督学习", "语音识别", "语言识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "方言与标准语兼顾的日语音频识别：三阶段微调的最终步混合策略"
paper_digest_original_title: "Adaptive Method for Self-Supervised Learning Models on Automatic Dialect Speech Recognition Based on Shared Knowledge of Japanese Dialects and Standard Japanese"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.285"
paper_digest_workbench_source_sha256: "3e52676305530b08468371781bde938573394fb406f4b4285ca6d81fd098d5fd"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.285/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.285.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对方言适配后标准语识别下降的问题，本文在 XLS-R 三阶段多任务微调的最终步同时混入标准语与方言数据，以 3.7 小时标准语加 62 小时方言取得方言字符错误率 28.5% 与标准语 5.5% 的兼顾效果，代价是标准语比例提高会轻微回升方言误差且电视与日常会话语料因标签与预处理问题未能超越讲座语料。"
paper_digest_reader_sections: [{"heading":"方言识别提升为何总以标准语下降为代价","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段多任务微调如何分工与冻结参数","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"最终步混入标准语与引入新语料改了什么","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"少量标准语混入为何能同时稳住两端","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"电视与日常会话语料为何未带来预期增益","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"语言距离证据与尚未验证的部署边界","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Shizuoka University, Hamamatsu, Shizuoka, Japan"],"name":"Naoru Asakawa"},{"affiliations":["Shizuoka University, Hamamatsu, Shizuoka, Japan"],"name":"Naoki Takahashi"},{"affiliations":["Shizuoka University, Hamamatsu, Shizuoka, Japan"],"name":"Atsuhiko Kai"},{"affiliations":["Shizuoka University, Hamamatsu, Shizuoka, Japan"],"name":"Seiichi Nakagawa"}]
paper_digest_abstract_sha256: "76da2b2c6de200e2631887907b61752cf2a6a005a956501bb299bcd9afa15e94"
paper_digest_sidecars: {"citation.bib":{"sha256":"9284c5eec5aedd33ef624c233f7d95be38243849602855ba24bf98daa3d5e5c0","url":"/audio-research-portal/client/papers/2026-11-29/conference-bc3d3235a9eafee2ab0382d5/citation.bib"},"citation.json":{"sha256":"6fac0a5b455d2933bd163415ac4d222956e09a8224165f39320edf9894ca8492","url":"/audio-research-portal/client/papers/2026-11-29/conference-bc3d3235a9eafee2ab0382d5/citation.json"},"citation.ris":{"sha256":"82fdb3952dee6a20e187cb98a20c94d5574d972e68087651a2157f87493d4131","url":"/audio-research-portal/client/papers/2026-11-29/conference-bc3d3235a9eafee2ab0382d5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b16dcf09cc6bf1aaab9d99e86672521af1a2f118ea33f1d21f6eebed34979219","url":"/audio-research-portal/client/papers/2026-11-29/conference-bc3d3235a9eafee2ab0382d5/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.285"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.285"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.285"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.285/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.285.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c398bbe8441c51f058c2fcec6f5a2b25b27ea6b3e7aedfdb51afa4b389cee949"
paper_digest_api_reader_plan_sha256: "3bef798adb59a929c5e4c51732e58a0a519d879a720032e9176fadd62aed547a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e57e8d5cb8785375d1904ba632d13254c4d84af7ed08e5dce254bcd5c1c43179"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "93afdea804fe2e154de39ec644d055d973a76d9c35fa352dc39f3d9a1121635f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4a11dffedfe9d9162381e3ed4fb707f732aabf5e225f7ca443b36b6703d83f9a"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "51530657b2d41d7eaaacd08d14619f875c6c705ea361c80cf6c8c5a553e3313e"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.adapter","label":"Adapter"},{"facet":"method","id":"method.multitask","label":"多任务学习"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.language-identification","label":"语言识别"}]
paper_digest_primary_method: "Adapter"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "ac79a977940c8e16d3275ff1fdbec1a412d4c933980f42b010f1149c955a812a"
paper_digest_publication_view_raw_page_sha256: "4f2fbd59f8e72ea04e3794f95e1edf3f48771ca945413b620d3ece94c9444b3b"
paper_digest_publication_view_derivation_sha256: "1b2f76b85fecb89485199f8a1771a6b5fadb014c899eaa186e865bfe00347615"
paper_digest_publication_view_article_sha256: "76070c7d03d0ad2891b6a652368b86215aa31f844eb1a74a9825856aa3213dd8"
---

# 📄 方言与标准语兼顾的日语音频识别：三阶段微调的最终步混合策略

> 英文题目：*Adaptive Method for Self-Supervised Learning Models on Automatic Dialect Speech Recognition Based on Shared Knowledge of Japanese Dialects and Standard Japanese*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.285`
> DOI：`10.18653/v1/2026.lrec-1.285`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.285/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.285.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[语言识别](/audio-research-portal/papers/?concept=task.language-identification)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [Adapter](/audio-research-portal/papers/?concept=method.adapter)；[多任务学习](/audio-research-portal/papers/?concept=method.multitask)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Naoru Asakawa：Shizuoka University, Hamamatsu, Shizuoka, Japan
- Naoki Takahashi：Shizuoka University, Hamamatsu, Shizuoka, Japan
- Atsuhiko Kai：Shizuoka University, Hamamatsu, Shizuoka, Japan
- Seiichi Nakagawa：Shizuoka University, Hamamatsu, Shizuoka, Japan

## 📌 核心摘要

**问题与瓶颈：** 该文处理日语方言与标准日语的自动语音识别，输入为讲座、电视音频或日常对话的录音波形，输出为仅用片假名书写的字符序列，以字符错误率衡量准确性。先前基于 XLS-R 的三步微调在前两步分别用标准语和方言做自监督学习加识别与方言识别训练，第三步仅用方言做识别与方言识别训练，结果方言误差下降但标准日语误差明显回升，出现对方言适配覆盖标准语知识的问题。困难还来自语料领域差异，方言语料以高龄者自由会话为主且部分录音与转写质量较低，标准语料以干净环境讲座为主，风格与词汇分布不同。Whisper 对照倾向把填充词、犹豫与方言特有表达归一为常用词，方言误差更高，说明需要能共享两类知识的单一模型。

**核心思路与方法架构：** 与最接近的三步基线相比，实质增量是保留第一步标准语适配器训练与第二步方言适配器训练不变，把第三步从仅用方言改为方言加标准日语联合训练识别与方言识别任务，冻结两个适配器而只更新 Transformer 参数。单条样本沿链路传递为波形经 7 层卷积编码进入 24 层 Transformer，每层含层归一化、多头自注意力与两层全连接，适配器以 1024 维内部输出插入全部 Transformer 层，第一步只训练标准语适配器，第二步只训练方言适配器，第三步固定适配器而训练 Transformer 并由线性头输出识别与 17 个区域的方言识别结果。标准日语分别尝试讲座语料、电视语料与日常对话语料并统一为片假名标签，电视语料标签由先前最优模型自动转写得到，整个流程为离线微调而不涉及流式约束，直接针对原文指出的标准语遗忘与领域失配根因。

**关键实验与核心代价：** 在标准日语评估集与方言测试集上，第三步仅用方言时标准日语字符错误率为 11.2 % 而方言为 29.2 %，加入 3.7 h 标准日语后标准日语变为 5.5 % 而方言变为 28.5 %，两者均低于仅用方言对照，加入 230 h 标准日语后标准日语进一步变为 3.7 % 而方言为 29.4 %，显示数据配比决定兼顾方向。同一方言测试集上 Whisper 单步全量微调方言误差为 36.1 %，加入标准日语后为 34.2 %，均高于本文方言 28.5 % 的结果。用电视语料做第一步时方言误差为 40.3 %，完成第三步后为 28.8 %，用日常对话语料做第一步时方言误差为 45.3 %，完成第三步后为 29.0 %，均未超过讲座语料混合方案。区域细分平均基线从 50.0 % 变为 28.5 %，区域 7 从 78.2 % 变为 59.2 %。电视标签经抽查字符错误率达 25.1 %，其中替换为 6.4 %、删除为 5.4 %、插入为 13.3 %，构成主要代价。训练设备型号与耗时以及推理时延在原文中未说明，听感主观评价未开展，均为字符错误率客观评价。

**适用边界与深读导览：** 结论成立前提是片假名转写评价、17 个区域标签监督以及高龄自由会话方言与讲座标准语的特定领域组合，未覆盖汉字混合书写、实时流式部署与其他语言方言场景，电视语料自动标签噪声与日常对话语料重叠话语及非专用麦克风话语的处理仍不成熟。附录以标准日语微调的 BERT 困惑度量化语言差异，平均为 91.4 而标准语料为 9.5，可对照区域识别难度一起阅读。欲深究三步冻结与更新边界可查下方方法概述和架构，欲核对数据配比、电视与对话语料对照及区域细分可查实验结果表格与原文 Table 4 至 Table 8。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 方言识别提升为何总以标准语下降为代价

日语方言使用者老龄化与减少使方言识别兼具文化保存与技术挑战双重意义。基于自监督学习的大规模语音基础模型 XLS-R 在 128 种语言的 436,000 小时语音上预训练，只需少量标注微调即可用于识别，但方言语音在发音、词汇与韵律上偏离标准语，且录音条件与说话人年龄分布差异显著，导致方言字符错误率长期高于标准语。已有三阶段微调在方言上取得进展，却在适配方言后丢失标准语知识，形成两者难以兼得的局面。

本文任务可定义为用单一模型同时转写标准语与方言语音。输入为讲座、电视或日常会话等不同领域的波形，输出为仅由片假名书写的转写文本，同时在训练中预测 17 个方言区域标签以辅助辨别方言。评测以 CER（字符错误率）为核心，数值越低越好，另用标准语训练的语言模型困惑度衡量文本层面的偏离程度。标准语料以讲座为主，环境干净且标注规范，方言语料则以老年人自由会话为主，存在录音质量不齐与转写精度偏低的问题，难度不仅来自方言本身。

三阶段方法的分工十分明确。第一阶段在标准语语料上做自监督学习与语音识别多任务学习，只训练标准语适配器而固定其余多数参数，目的是把多语基础模型转向日语识别。第二阶段在方言语料上做自监督学习、语音识别与方言辨别三任务学习，只训练方言适配器以吸收方言知识。第三阶段固定两个适配器，只训练变换器层，做语音识别与方言辨别两任务学习。这种先分开适配、再统一变换器层的安排，解释了方言增益与标准语遗忘并存的原因。

已有路线的瓶颈具体而明确。标准语 CER 曾在仅训练标准语适配器时达到 4.4%，完成三阶段后回落至 11.2%，而方言 CER 为 29.2%，参数向方言领域偏移是直接原因。跨语言观察也显示，大规模弱监督模型倾向把方言输入规整为标准语写法，对填充词、犹豫与方言特有未知词处理粗糙，难以忠实保留口语声学细节。为此，本文提出在最终步同时使用方言与标准语的适应方法，比较全部用量、等时长配比与按分区折算 3 种标准语用量，并引入电视语音语料 ReazonSpeech 与日常会话语料 CEJC，检验语料类型与领域差异对识别的影响。保留少量标准语参与最终步即可维持标准语能力，同时不损害方言增益的假设在后文得到部分证实与部分否定。

### 三阶段多任务微调如何分工与冻结参数

理解本文改进需先看清已有三阶段流程的分工与参数冻结边界。下图从左至右展示了 3 个阶段的数据来源、学习任务与可训练模块，其中红色块表示该阶段更新的参数，深色箭头表示阶段之间的继承关系。阅读时可先看底部数据椭圆，再向上追踪卷积编码器、变换器层与顶部任务头的连接，有助于把握适配器与主干的分工。

[![原论文 Figure 1：Three-step learning from SSL models for Japanese dialect ASR (Kamiya et al., 2024) (ft (task)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/0eb15e387d9f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/0eb15e387d9f/figure-1.png)

*论文图 1：三阶段微调流程示意：标准语适配、方言适配与主干调优的任务与冻结切换（原论文 Figure 1）。*

图面显示三列结构对应 3 个阶段，顶部箭头分别标注自监督学习加识别、再加方言辨别、最后为识别加方言辨别，损失分别对应识别的联结时序分类损失、自监督学习损失与方言辨别的交叉熵损失。中间为 24 层变换器示意，包含层归一化、全连接、注意力与适配器，底部左侧绿色椭圆为标准语数据，中间与右侧橙色椭圆均为方言数据。第一阶段红色集中在标准语适配器，第二阶段红色转向方言适配器，第三阶段红色转向主干全连接与注意力，适配器固定为白色，直观呈现了从标准语适配到方言适配再到主干调优的冻结切换。

基座为 wav2vec2.0 定义的大尺寸结构，包含 7 层卷积编码器与 24 层变换器，预训练使用 128 种语言共 436,000 小时语音，适配器插入全部变换器层且内部输出维度为 1024。以 1 秒音频为例作为教学例子，原文未披露采样率与帧率，不虚构具体帧数，流程为波形经卷积编码器压缩时间分辨率后进入变换器堆叠，适配器以旁路方式注入标准语或方言偏置，顶部线性头分别输出识别与方言辨别结果，量化器仅在含自监督学习阶段保留。

冻结边界是理解泛化的关键。第一阶段只训练标准语适配器，第二阶段只训练方言适配器，其余主干大多固定，第三阶段则固定两个适配器而训练变换器层。第一阶段执行自监督学习加识别，第二阶段叠加方言辨别，第三阶段仅保留识别加方言辨别。实验基于 fairseq 工具包，训练变换器层时学习率为 3e-5，不训练时为 5e-4，更新次数在 25,000 至 40,000 之间，不含自监督学习时移除量化器与对应线性层。

### 最终步混入标准语与引入新语料改了什么

本文实质增量不在网络结构，而在最终步的数据构成与标准语料来源。下图与前图结构基本一致，关键差异位于第三列底部数据椭圆，阅读时可重点对比两图第三列的输入标注，观察新增的标准语分支如何与方言数据汇合，这决定了知识共享是否发生。

[![原论文 Figure 2：Three-step learning from SSL models for Japanese dialect and Standard Japanese ASR](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/0eb15e387d9f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/0eb15e387d9f/figure-2.png)

*论文图 2：改进后三阶段流程示意：最终步同时混入方言与三选一标准语数据（原论文 Figure 2）。*

图面显示前两列与已有流程完全相同，第三列顶部任务与红色分布不变，底部则由单一橙色方言椭圆变为橙色方言加绿色标准语的叠加，中间以加号连接，绿色椭圆内注明标准语数据为讲座语料、电视语音或日常会话三选一。这种图示表明适配器与主干结构未变，改变的是最终步同时见到两类数据的训练分布，为后文 3 种配比与两种新语料的对比埋下伏笔。

数据规格决定了公平性前提。标准语讲座语料训练为 227.4 小时，方言语料训练为 61.5 小时并划分为 17 个区域，区域标签作为方言辨别的监督信号。电视语音取 medium-v1 版本约 300 小时，其中 261.6 小时训练与 14.5 小时验证，日常会话语料约 141.5 小时训练与 17.7 小时验证。最终步比较了 3 种配比，分别为全部标准语 230 小时加方言 62 小时、等时 60 小时加 62 小时、按区域平均 3.7 小时加 62 小时，其中 3.7 小时对应 62 小时除以 17 个区域。

新语料的处理方式影响标签质量。电视语音原始字幕含平假名、汉字与符号，为与方言的片假名统一，先用已有最优讲座加方言模型自动转写为片假名并剔除低质样本，但抽查显示该自动标签字符错误率达 25.1%，其中替换 6.4%、删除 5.4%、插入 13.3%，且字幕常省略填充词与犹豫。日常会话语料可生成准确片假名并保留口语现象，但存在重叠语音、非专属麦克风与数据量偏小的问题，预处理选择对结果影响显著。

### 少量标准语混入为何能同时稳住两端

#### 评测公平性与主表结论

评测统一用片假名转写以消除文字体系差异，标准语取语料内定义的评测集，方言取 0.83 小时评测集，字符错误率越低越好。原文完整 Table 4（本精简表未列出）以适配器结果为主并在括号内给出全参数结果，仅用方言的最终步为标准语 11.2% 与方言 29.2%，括号内全参数为 11.1% 与 28.8%，构成了判断兼顾效果的起点。

混入 3.7 小时标准语后变为标准语 5.5% 与方言 28.5%，混入 60 小时后为 4.3% 与 29.2%，混入 230 小时后为 3.7% 与 29.4%，呈现标准语越多则标准语越好而方言最优点出现在最小配比的规律。作为对照，Whisper 单阶段全参数在仅方言时为 10.3% 与 36.1%，混入 230 小时标准语后为 4.5% 与 34.2%，方言明显弱于 XLS-R 路线，作者归因于后者更忠实保留填充与犹豫等口语特征。

#### 区域差异与地图对照

区域层面的差异需结合地理分布理解。下图左侧为日本列岛录音点与 17 个区域划分，右侧附带困惑度表，阅读时可先看颜色圆点与数字编号的对应，再对照右侧数值，观察南部与东北部是否系统性偏高，这有助于区分语言距离与录音条件的贡献。

[![原论文 Figure 3：The 17 dialect regions of COJADS and the locations where speech data were recorded](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/90aaa3cdd1f1/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/90aaa3cdd1f1/figure-3.png)

> **图片来源：** 原论文 PDF 第 10 页，本文讨论 Figure 3（完整原页）。

*论文图 3：方言 17 个区域录音分布地图与标准语语言模型困惑度对照（原论文 Figure 3）。*

图面左侧显示北海道记为 0，东北至九州依次分布 1 至 15，右下插图放大冲绳为 16 并标注平良宫古岛与与那国岛，边界线划分出 17 个区域，圆点颜色与编号一一对应。右侧表格列出各区域困惑度与标准语对照，标准语仅 9.5 而方言平均达 91.4，区域 1、15、16 均超过 140.0，直观呈现了方言文本偏离标准语训练语言模型的程度，也为下表识别误差的区域不均提供了语言层面的旁证。

下表为区域识别误差的精简摘选，仅列出误差最高、最低与代表性区域及平均，完整 17 个区域见原文完整 Table 5（本精简表未列出其余区域）。基线为仅用标准语单阶段训练的模型，提议模型为混入 3.7 小时标准语的三阶段适配器模型，两列均为字符错误率，数值越低越好。

| Region | Baseline | Proposed model |
| --- | --- | --- |
| 7 | 78.2 | 59.2 |
| 12 | 35.9 | 15.9 |
| 16 | 55.4 | 40.6 |
| Average | 50.0 | 28.5 |

在本精简表展示的几行中，平均由 50.0% 降至 28.5%，区域 7 由 78.2% 降至 59.2% 仍为最高，区域 12 由 35.9% 降至 15.9% 为最低，区域 16 由 55.4% 降至 40.6% 依然偏高。原文完整 Table 5（本精简表未列出）显示其余 13 个区域同样全部下降，表明改进具有跨区域一致性，但绝对值差异仍大，作者指出区域 7 与 16 的困难来自音韵词汇差异与录音条件的叠加，而不仅是方言本身。

### 电视与日常会话语料为何未带来预期增益

#### 电视语音的标签噪声

电视语音本被期望以多样说话人与会话风格弥补讲座语料的单一性，但结果并未延续第一阶段的势头。下表为使用电视语音作为标准语的三阶段字符错误率精简表，略去空分隔行，第一阶段用 260 小时电视语音，第二阶段用 62 小时方言，第三阶段比较两种混入配比，两列分别为标准语与方言字符错误率，越低越好。

| ASR Learning Method (Fine-tuning Data) | CER [%] CSJ | CER [%] COJADS |
| --- | --- | --- |
| 1st step (Reazon:260h) | 7.2 | 40.3 |
| 2nd step (COJADS:62h) | 15.6 | 34.6 |
| (Reazon:3.7h, COJADS:62h) | 9.0 | 28.8 |
| (Reazon:260h, COJADS:62h) | 6.1 | 29.4 |

表中第一阶段为标准语 7.2% 与方言 40.3%，第二阶段变为 15.6% 与 34.6%，第三阶段小配比为 9.0% 与 28.8%，大配比为 6.1% 与 29.4%。与讲座语料最优的 5.5% 与 28.5% 相比，电视语音在完成三步后标准语与方言均偏弱。作者归因于自动片假名标签 25.1% 的误差与字幕省略口语现象的失配，大量错标直接进入训练，削弱了领域接近带来的好处，如何准确转写仍是未来课题。

#### 日常会话的预处理短板

日常会话语料具有准确片假名与忠实口语记录的优势，理论上领域匹配度更高。下表结构与上表对应，第一阶段用 140 小时日常会话，第二阶段同样用 62 小时方言，第三阶段比较 3.7 小时与 140 小时两种混入量，评测口径一致，可直接对比电视语音与讲座语料的走势。

| ASR Learning Method (Fine-tuning Data) | CER [%] CSJ | CER [%] COJADS |
| --- | --- | --- |
| 1st step (CEJC:140h) | 9.6 | 45.3 |
| 2nd step (COJADS:62h) | 15.6 | 34.3 |
| (CEJC:3.7h, COJADS:62h) | 10.8 | 29.0 |
| (CEJC:140h, COJADS:62h) | 8.8 | 28.8 |

表中第一阶段为 9.6% 与 45.3%，第二阶段为 15.6% 与 34.3%，第三阶段小配比为 10.8% 与 29.0%，大配比为 8.8% 与 28.8%，同样弱于讲座语料路线。作者指出数据量相对偏小、重叠语音未剔除、非专属麦克风语音混入训练是主要原因，预处理选择显著影响性能，提炼更干净的日常会话子集有望改善结果，但本次实验未观察到明显增益，构成明确的负结果。

### 语言距离证据与尚未验证的部署边界

为从文本层面量化方言与标准语的距离，附录用标准语文本微调的 BERT 大尺寸日语字符模型计算各区域困惑度，数值越低表示越接近标准语。下表为原文完整 Table 8 的精简摘选，仅列出最高、低与代表性区域及平均与标准语对照，其余区域见原文完整 Table 8（本精简表未列出），困惑度无单位，越低越好。

| Region | Perplexity |
| --- | --- |
| 1 | 146.1 |
| 4 | 60.9 |
| 15 | 140.2 |
| 16 | 143.6 |
| Average | 91.4 |
| CSJ | 9.5 |

在本精简表展示的几行中，标准语为 9.5，平均为 91.4，区域 1 为 146.1，区域 15 为 140.2，区域 16 为 143.6，均处于高位，区域 4 为 60.9。需注意此 60.9 为困惑度，见原文完整 Table 8（本精简表已列出该行），而区域 4 的识别误差为 23.9%，见原文完整 Table 5（本精简表未列出该行），两者量纲不同不可混淆。区域 4 口音接近标准语但困惑度仍高，作者解释为老年日常会话与学术演讲的内容领域差异所致。

方法的成立前提与代价应当明确。增益依赖最终步同时见到两类数据与适配器冻结策略，标准语比例需在两者间权衡，最小配比保方言，最大配比保标准语。本文未安排人工听测，评测完全基于字符错误率与困惑度，未报告方差与置信区间。方言困难混杂老年人与自由会话因素，录音质量与转写精度偏低，结论外推至年轻人或干净录音需谨慎。推理侧未披露延迟、前瞻、实时率与显存，流式部署能力未经验证。

复现需以 fairseq 与 XLS-R 大尺寸预训练为起点，学习率与更新步数按原文设置，标签统一为片假名，区域标签取 17 类。原文未披露采样率、帧长、优化器细节与具体计算硬件，代码、权重与数据链接本次未获可确认的公开信息，复现时需自行准备语料划分。工程选型上，若优先保方言可选 3.7 小时配比，若优先保标准语可选 230 小时配比，新语料需先解决准确转写与重叠语音剔除，否则难以超越讲座语料路线。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，适配器内部输出维度为 1024，基座为 7 层卷积加 24 层变换器大尺寸结构，推理延迟与实时率原文未披露。
- **训练与评测数据**：标准语讲座语料 227.4 小时训练，方言语料 61.5 小时训练加 0.83 小时评测并划分为 17 个区域，电视语音约 261.6 小时训练，日常会话约 141.5 小时训练，评测统一用片假名转写。
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号与数量，实验基于 fairseq 工具包，更新次数在 25,000 至 40,000 之间，训练耗时与显存占用原文未披露。
- **核心超参数与配置**：训练变换器层时学习率为 3e-5，不训练时为 5e-4，适配器插入全部变换器层，量化器仅在含自监督学习阶段保留，优化器与批大小原文未披露。
- **推理速度与部署开销**：原文未披露参数量、实时率、首包延迟、吞吐与显存开销，解码基于联结时序分类头，流式与离线模式未明确区分。
- **开源产物与协议状态**：原文未提供代码、权重、数据下载与演示链接，本次未发现可确认的作者公开资源，复现需自行准备语料与预训练模型。
- **附录与补充材料要点**：附录给出 17 个区域划分地图与基于标准语微调的 BERT 困惑度对照，标准语困惑度为 9.5，方言平均为 91.4，另讨论电视语音自动标签误差与日常会话预处理影响。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.7/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.285`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.285/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.285.pdf)
- DOI：`10.18653/v1/2026.lrec-1.285`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：第三步加入3.7h标准语后标准语11.2%变为5.5%且方言29.2%变为28.5%，同时优于仅用方言对照。

- 核心优势：17区域平均从50.0%变为28.5%且全部下降，并保留电视与对话语料负结果与25.1%标签噪声分解。

- 主要短板：无置信区间与显著性检验且方言测试仅约0.83h，统计稳健性不足影响结论强度。

- 主要短板：未给出显式损失公式与任务权重，优化器批量预热及硬件时长与解码设置缺失较多。

- 主要短板：训练设备型号耗时与推理时延均未说明且为离线识别，缺乏部署实测支撑工程价值。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
