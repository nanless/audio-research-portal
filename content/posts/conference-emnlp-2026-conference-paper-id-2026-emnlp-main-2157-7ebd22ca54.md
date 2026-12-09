---
title: "OmniReasoner: Thinking with Long Audio-Video via Native Tool Use"
date: 2026-11-30
draft: false
description: "针对长音视频稀疏证据难以用统一降采样保留的问题，本文提出先全局速览再按秒级区间调用放大工具的两步推理框架，并以时间锚点保证区间在稀疏与稠密观察之间一致，实验显示问答准确率与时间定位同步提升，但结论依赖两步流程与特定数据配方且推理代价未量化。"
tags: ["工具增强与约束解码", "可验证奖励强化学习", "音视频问答", "音频时间定位"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长音视频先速览再放大：按需取证的工具调用推理"
paper_digest_original_title: "OmniReasoner: Thinking with Long Audio-Video via Native Tool Use"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2157"
paper_digest_workbench_source_sha256: "de6161e2c63941f70ea81ea5915a772bbd633c8ab9bb38d6ba100431af64d2ac"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2157/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2157.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频问答"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长音视频稀疏证据难以用统一降采样保留的问题，本文提出先全局速览再按秒级区间调用放大工具的两步推理框架，并以时间锚点保证区间在稀疏与稠密观察之间一致，实验显示问答准确率与时间定位同步提升，但结论依赖两步流程与特定数据配方且推理代价未量化。"
paper_digest_reader_sections: [{"heading":"长音视频稀疏证据与统一降采样的根本矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先全局速览再按需放大的两步推理流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"时间锚点如何让秒级区间跨越采样粒度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"编辑合成区间监督与两阶段混合训练配方","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"六项基准提升与时长越长放大收益越大","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"数据配方输入配置与训练阶段的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"两步放大的边界与可复现性核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yu Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Qiufeng Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Caorui Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ziyu Xiong"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yi-Dong Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Mingqi Gao"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shuman Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Biao Liu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chunfeng Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Anxiang Zeng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Haibo Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chaofan Chen"}]
paper_digest_abstract_sha256: "a9c91f3d1e84b87759589b7cda2bfba8938f3408780e96b390d63a16515c42d4"
paper_digest_sidecars: {"citation.bib":{"sha256":"6ed4d305298c9a50e01df7e3c197afd8523501af7e9d97fa0739d4f62b8eb858","url":"/audio-research-portal/client/papers/2026-11-30/conference-7ebd22ca54b67468396ee27b/citation.bib"},"citation.json":{"sha256":"6d05d17ad9a1408e53ec282877aa7c28f7e892a35a81bcdd5ebd759f40b9c8a1","url":"/audio-research-portal/client/papers/2026-11-30/conference-7ebd22ca54b67468396ee27b/citation.json"},"citation.ris":{"sha256":"f19eaee55d2b3915198a607e9817b855ea4bacdd572c2ea0edfbf5e1ecd7af87","url":"/audio-research-portal/client/papers/2026-11-30/conference-7ebd22ca54b67468396ee27b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5a6e794195e519d569519361c85ae012df90c354ec5c8f1b37c934ec0781ff6c","url":"/audio-research-portal/client/papers/2026-11-30/conference-7ebd22ca54b67468396ee27b/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2157"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2157"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2157"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2157/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2157.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c7c1cecc4fcc9f8e3f8ce6112e43393eb19f0ee1d9ff9a6478e0f745826563cf"
paper_digest_api_reader_plan_sha256: "4f356f6d65443e3e55ff472e5281f6dac7de551476850d3c7d3cb82ace9b8844"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3ad4c28e635a3cbb19637ea30fb5ed257857b90411df7655565ac81fe48f10e2"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "439444a1783971f451aab34893b2c2d2b83c2efbf09e5943719b53ee7a6eb80b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "950b3eaa6e977887e7428778eec82f64dcc5daef9ede466bfdb28e46cf8a57a1"
paper_digest_api_reader_author_count: 12
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "085ec93ff0b91ae4e1d20fc723c5ed16fcaeb263095348c7140b0bfcf221fce2"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 长音视频先速览再放大：按需取证的工具调用推理

> 英文题目：*OmniReasoner: Thinking with Long Audio-Video via Native Tool Use*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2157`
> DOI：`10.18653/v1/2026.emnlp-main.2157`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2157/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2157.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Yu Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Qiufeng Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Caorui Li：机构信息未能从会议 PDF 纯文本可靠映射
- Ziyu Xiong：机构信息未能从会议 PDF 纯文本可靠映射
- Yi-Dong Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Mingqi Gao：机构信息未能从会议 PDF 纯文本可靠映射
- Shuman Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Biao Liu：机构信息未能从会议 PDF 纯文本可靠映射
- Chunfeng Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Anxiang Zeng：机构信息未能从会议 PDF 纯文本可靠映射
- Haibo Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chaofan Chen：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 长音视频推理的输入为时长为 T 的音视频流 x 与问题 q，输出答案 y，决定性证据在时间上稀疏并分布在视觉动作、口语短语、背景声及其视听时间重合之中。对全流保持均匀高保真会消耗大量上下文，而统一降采样虽保留覆盖却常抹除决定答案的细粒度线索。现有长视频自适应取证多围绕视觉证据设计，模型学会去哪里看，但未解决何时需要听、去哪里同时听看以及何时依赖模态间交互的联合决策问题。

**核心思路与方法架构：** 与最接近的纯视觉工具调用路线相比，OmniReasoner 保留低成本全局覆盖，增量在于把是否放大与放大到哪里作为后训练目标加以学习，并以绝对时间保持调用参数跨粒度有效。模型先以低帧率视频帧加完整音轨构建全局观测 g，再由策略决定直接回答或请求秒级区间放大，媒体环境返回该区间更高保真的局部音视频片段后，模型结合全局与局部共同推理得出答案。TimeAnchor 在每 2 秒音视频交织块前置普通文本时间标记，使放大请求以源流绝对秒表示，不绑定某种采样下的帧序号，无需新增特殊词元或架构改动。训练侧以多段拼接与异常插入合成已知区间监督，经有监督微调建立格式与基本放大策略，再以组相对策略优化精炼决策质量。

**关键实验与核心代价：** 以 Qwen2.5-Omni-7B 为基座，在同一评测框架下 OmniReasoner 高于基线，OmniVideoBench 从 29.3 变为 34.8，LVOmniBench 从 32.0 变为 35.4，VideoHolmes 从 24.4 变为 40.0，Daily-Omni 从 62.1 变为 64.2，WorldSense 从 45.4 变为 46.7，VideoMME 从 64.3 变为 65.4，均为百分制准确率且数值越高越好。增益随视频变长而扩大，10 分钟至 30 分钟段原文报告为 36.6（+9.9），同期放大调用率升至 84.8%，Charades-STA 上平均交并比从无锚点变体的 37.9 变为 41.3。关键消融显示移除返回片段与移除音频均导致下降，仅用强化学习而无监督冷启动则大幅退化至低于基线。两阶段后训练共耗费约 480 个 H100 GPU 小时，原文未提供推理时延或吞吐实测，评测均为自动准确率与定位指标，未涉及人工主观听测。

**适用边界与深读导览：** 结论在证据稀疏且依赖音视频联合证据的长视频问答中成立，对短中视频增益较温和，不覆盖多轮反复缩放、外部知识检索或代码执行等多工具协同，也不覆盖高风险场景下 grounding 幻觉的可靠性保障。深读可查下文方法概述了解全局到局部的数据流与 TimeAnchor 对齐机制，查实验结果了解主基准、消融对照与时长分桶下的调用行为差异。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长音视频稀疏证据与统一降采样的根本矛盾

长音视频问答的难点在于决定性证据在时间上高度稀疏且分散在视觉与声音两侧，1 小时记录中可能只有几秒的动作、几句旁白或声音与画面同时出现才决定答案。若对全流始终保持高保真输入，稠密视频帧与连续音频词元会迅速占满上下文并浪费在无关时刻，这是全模态大模型首先要面对的预算约束。

已有做法多用统一降采样保留覆盖面，把长流均匀变稀后再一次性作答，代价是细粒度证据被抹平，例如碗中鱼的数量或哨声响起时谁在奔跑这类需要看清听清的细节。另一类长视频工作转向自适应取证，包括检索相关帧、裁剪可疑片段或用强化学习优化时间搜索，但大多只定义视觉动作，没有回答何时该听、看听交互何时关键。

本文把问题定义为在原始时间线上的工具调用决策。输入为时长为 \(T\) 的长音视频与问题，模型先以低代价全局预览形成保留完整时间结构的观察，再决定直接回答还是请求秒级放大区间。若选择放大，系统按同一绝对时间裁剪出高保真音视频片段，模型结合全局与局部证据作答。这一定义把是否需要更多证据与证据在何处绑在一起学习，放大不再是固定预处理规则，而是需要训练的调用行为。策略的输出只有回答与放大两种选择，区间端点满足零至片长之间的先后关系。

在执行上，全局观察保留全片时间结构但感知代价低，局部观察只覆盖被选区间但视听保真度高。策略先根据全局预览与问题判断证据是否充分，证据充分则直接作答，否则输出秒级区间。媒体环境依据绝对秒数返回对应片段与对齐音频，最终答案以全局上下文为底、以局部证据为据生成，使稀疏线索定位与细粒度辨别分开承担。

教学例子可以帮助理解取舍。面对卡塔夜市纪录片中的提问，需要判断主人公说不在夜市吃东西的原因，模型需先速览发现与饮食顾虑相关的旁白线索，再把进度条拖回可疑区间细看，才能同时听到怕吃坏肚子乃至腹泻的解释并看清对应画面。原文正是把这种先粗后细的日常策略转化为可训练的放大工具调用行为，使高保真计算集中于信息量大的区域，而不是均匀消耗在无关时刻。

### 先全局速览再按需放大的两步推理流程

下图左侧展示了完整的推理走向，右侧展示了时间锚点如何组织词元序列，建议先对照左右两部分的位置关系阅读。左侧从底部低分辨率视频帧与完整音轨进入视觉与音频编码器，中间经时间锚点汇入大语言模型，上方经历快速扫描、集中观察、综合思考再到回答。

[![原论文 Figure 2：Overview of OmniReasoner. Left: the inference workflow.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f9fca966747d/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f9fca966747d/figure-1.png)

*论文图 1：左侧为速览后按需放大的推理流程，右侧为每 2 秒块前加秒级文本标记的音视频序列（原论文 Figure 2）。*

像素显示顶部为一条 00:00 至 30:22 的胶片时间轴与波形，中间橙色横条标出 15:40 至 15:60 附近的放大区间，下方放大框同时给出多帧夜市场景与音频波形及怕吃坏肚子的文字线索。底部绿色流程条明确写出快速扫描到集中观察再到综合思考的顺序，右侧 token 序列中橙色块为文本时间标记，蓝色为视频词元，绿色为音频词元。

从数据流看，模型先构造全局观察 g 以保留完整时间结构但感知代价很低，再根据 g 与问题 q 采样工具决策，动作空间只有直接回答或请求区间二选一。若选择放大区间，媒体环境返回该区间的高保真局部观察，模型再结合全局与局部证据生成最终答案。原文未披露具体帧率、分辨率与词元维度数值，仅定性区分低代价全局与高保真局部。

贯穿全文的红烧鳜鱼例子能串起流程，模型先在全局速览中定位到 02:49 附近关于红烧鳜鱼是当地渔民家常菜的旁白，接着请求 168 秒至 174 秒附近的区间，环境实际返回 168.0 秒至 178.0 秒的片段，模型在该片段中同时听到旁白并数出碗中 3 条鱼后选择选项 B。强化学习仅用格式与准确率奖励优化该策略，没有为调用放大单独设奖励。

### 时间锚点如何让秒级区间跨越采样粒度

基座模型原本按实际时间把流切成 2 秒块，块内视频词元在前音频词元在后，时间信息只隐含在与采样帧绑定的块序号中。当模型从稀疏全局预览进入稠密局部片段时，同一物理时刻落在不同采样网格上，帧序号或块序号不再指向同一位置，音频更无法沿用视频帧编号。这正是长音视频工具调用特有的参数接地问题，区间参数必须跨越保真度边界仍然有效。

时间锚点的构造极为简单，它在全局时间线每个 2 秒块最前面插入一个纯文本标记，例如 0 秒、2 秒等，把该块交错的视频与音频词元绑定到源流的绝对时刻。这些标记由标准分词器产生，不新增特殊词元，不改架构，也不设独立定位目标。策略读出与写回的都是绝对秒数，例如检查 32 秒至 38 秒，媒体环境再按同一绝对时间线裁剪高保真片段与对齐音频，该秒数指向源流本身，与各阶段采样密度无关。

这种设计的物理直觉是向媒体处理中用绝对时间对齐音视频的做法借鉴，而不是依赖某 1 采样率下的索引。往返一致性意味着请求区间在调用前后解析到同一时刻，无论全局多稀疏或局部多稠密。极端情况下若去掉该标记，模型仍能输出数字区间，但该数字在两种粒度下会错位，尤其对音频事件与视听同时性判断影响更大。

对下游的影响体现在两处，一是区间参数在训练与推理中始终落在共享绝对时间线上，监督区间与预测区间可比，二是返回片段能与全局上下文按秒对齐，模型可做跨阶段修正。若区间非法或格式错误，格式奖励会惩罚该轨迹，定位能力只通过最终答案正确性与轨迹合法性间接优化。

从分工看，锚点只负责时间对齐，不负责判断是否放大或放大到何处。是否调用由策略根据全局预览与问题的证据充分程度决定，放大到何处由策略输出的秒级区间决定，媒体环境只负责按秒解析并返回片段。这种分工使定位表示与采样密度解耦，稀疏预览与稠密片段可共用同一套秒数语言，也为监督微调与强化学习提供了可比的区间监督基础。

### 编辑合成区间监督与两阶段混合训练配方

下图总结了后训练数据的来源与分布，阅读时先看左侧按来源划分的堆叠柱高度，再看右侧按题型划分的饼图比例。柱内不同深浅表示不同时长段，饼图区分选择题、开放问答与异常检测 3 类，有助于判断长时任务占比。

[![原论文 Figure 6：Post-training data used by OmniReasoner.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f9fca966747d/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f9fca966747d/figure-4.png)

*论文图 4：监督微调与强化学习混合数据的来源构成与题型时长分布，上方为监督混合下方为强化混合（原论文 Figure 6）。*

像素显示监督混合上方柱体从左到右依次为 13,222 个多段拼接样本、5,319 个异常插入样本、2,581 个开放长视频样本、2,988 个图像音频样本与 1,729 个公开长视频样本，右侧饼图为选择题 38.7%、开放问答 40.8% 与异常检测 20.6%。下方强化混合为 1,366 个拼接样本、658 个公开长视频样本与 707 个开放长视频样本，右侧饼图为选择题 74.1% 与开放问答 25.9%。

数据引擎用编辑操作而非人工标注获得区间监督，多段拼接把若干语义独立片段贪心拼成更长流并记录每段起止偏移，目标段偏移即为证据区间。异常插入在长主视频中采样时间窗并只替换音频、只替换视觉或同时替换两者，替换窗即为异常区间，3 种模式分别要求检测声画不一致、视觉不一致与局部事件冲突。

媒体沙箱以基于 FFmpeg 的环境实现与推理相同的全局到局部协议，只物化全局预览与被请求的局部片段。轨迹分工具调用与直接回答两类，前者包含请求区间与结合两段证据作答，后者直接作答。合成有在线与事后两种模式，前者不给参考答案与区间并只保留答案一致轨迹，后者给参考答案与区间作指导但要求推理中不泄露监督痕迹。过滤含结构、泄露、答案、区间与大模型评审，监督混合最终含 21,032 条区间轨迹、1,819 条直接回答轨迹与 2,988 个图像音频样本。强化混合经 8 次采样的组内筛选与文本可猜测性筛除，只保留有时对有时错的 2,731 个样本。

### 六项基准提升与时长越长放大收益越大

主结果的公平性前提需要先说明，基座为 Qwen2.5-Omni-7B，评测主要用 LMMS-Eval，分数均按百分比报告。闭源模型仅作参考，关键对比是同一基座前后变化。原文指出 VideoHolmes 增益部分源于基座每视频仅用 32 帧，而本文方法经放大可获得更多帧，因此该项数字不宜直接理解为同等输入下的纯推理增益。

下表为精简整理，仅列出基座与本文方法在 6 个基准上的得分，原文完整 Table 1（本精简表未列出）还包含多个闭源与开源对照模型。表前已说明单位为百分比，单元格保留一位小数与原文一致。

| 评测基准 | 基座模型得分 | 本文方法得分 |
| --- | --- | --- |
| OmniVideoBench | 29.3 | 34.8 |
| LVOmniBench | 32.0 | 35.4 |
| Daily-Omni | 62.1 | 64.2 |
| WorldSense | 45.4 | 46.7 |
| VideoMME | 64.3 | 65.4 |
| VideoHolmes | 24.4 | 40.0 |

表后解释需要点出趋势与代价，六项全面上升但幅度分化，长上下文与稀疏定位压力大的 OmniVideoBench 提升 5.5，LVOmniBench 提升 3.4，VideoHolmes 提升 15.6 但含输入帧数差异。短中视频为主的 Daily-Omni 提升 2.1，WorldSense 提升 1.3，VideoMME 提升 1.1，说明长音视频后训练未损害通用能力，但在短流上收益温和。按时长划分，0 分至 5 分钟提升 3.2，5 分至 10 分钟提升 6.6，10 分至 30 分钟提升 9.9，音频类型上音乐、声音与语音均有提升。

[![原论文 Figure 4：Duration-wise tool behavior on LVOmniBench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f9fca966747d/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f9fca966747d/figure-2.png)

*论文图 2：两基准上工具调用率随视频变长而上升，以及直接回答与工具调用两种模式的准确率对比（原论文 Figure 4）。*

该图左列显示调用率随分钟数上升，OmniVideoBench 从 0 分至 1 分钟的 33.3% 升至 10 分至 30 分钟的 84.8%，LVOmniBench 从 10 分至 20 分钟的 78.7% 升至 50 分至 90 分钟的 93.6%。右列按回答模式划分准确率，短段直接回答可达 47.4% 而工具调用仅 29.8%，长段工具调用反超，例如 10 分至 30 分钟工具调用 38.5% 高于直接回答 25.6%。这并不意味直接回答总体更优，而是模型把简单明确样本留给直接回答，把困难样本交给放大。

[![原论文 Figure 5：Attention rollout visualization for OmniReasoner.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f9fca966747d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f9fca966747d/figure-3.png)

*论文图 3：两组动画问答的区间预测与返回片段示例，下方时间轴色带显示第二阶段注意力集中于放大片段（原论文 Figure 5）。*

该图给出因果性核查的另一面，拿掉返回的放大片段后性能下降，说明片段并非装饰。注意力回溯分析将第二阶段全部词元的因果注意力汇总到 2 秒块并投影到同一时间轴，色带在放大区间呈现亮黄高值，全视频上下文则相对分散。结合干预与注意力两项证据，可以认为模型在推理中实际使用了交错的音视频线索，但注意力高值本身只是相关性佐证，关键仍是移除片段后的准确率下降。

### 数据配方输入配置与训练阶段的消融证据

消融对比围绕数据配方、输入配置与训练阶段展开，每次变体只调整一处，其余保持完整流程，列为 3 个基准上的准确率，括号内为相对完整模型的差值，完整模型在三列上分别为 34.8、35.4 与 46.7。这样的安排把数据贡献、听觉依赖、取证增益与两阶段训练分开考察，便于判断哪一处缺失会带来最大损失，也为后文时间锚点的增益提供参照。

| Model |  |  | OmniVideoBench LVOmniBench WorldSense |
| --- | --- | --- | --- |
| Data Recipe |  |  |  |
| w/o self curated data | 31.0 (-3.8) | 29.8 (-5.6) | 44.1 (-2.6) |
| w/o tool-use data | 32.8 (-2.0) | 33.3 (-2.1) | 44.5 (-2.2) |
| Input Configuration |  |  |  |
| w/o audio input | 30.9 (-3.9) | 31.3 (-4.1) | 38.4 (-8.3) |
| w/o tool-return | 32.6 (-2.2) | 33.9 (-1.5) | 44.7 (-2.0) |
| Training Stage |  |  |  |
| sft | 32.9 (-1.9) | 34.2 (-1.2) | 45.1 (-1.6) |
| rl-only | 27.6 (-7.2) | 26.7 (-8.7) | 38.4 (-8.3) |
| Full | 34.8 | 35.4 | 46.7 |

从整表看，完整模型在三列均为最高，去掉自建长时数据与去掉音频输入的回落最大，去掉返回片段与只保留直接回答的回落较小，说明已知区间监督与听觉证据是主要增益来源，而无监督冷启动的强化学习显著落后。

#### 数据配方与输入配置的权衡

全局观察保留完整时间结构但感知代价较低，策略据此决定直接作答或请求区间，选中区间后媒体环境返回更高保真的局部音视频证据，最终答案同时以全局观察与局部证据为条件。稀疏预览负责时间推理，稠密片段负责细节核验，放大调用因此不是固定预处理，而是需要学习的取证行为，这种分工使高保真计算集中在信息量大的区域。

去掉自建长音视频问答数据后下降最为明显，在 OmniVideoBench 上为 31.0，在 LVOmniBench 上为 29.8，在 WorldSense 上为 44.1，相对完整模型分别低 3.8、5.6 与 2.6。多段拼接把语义独立的短片段连成更长的流并记录每段起止偏移，异常插入则替换音频、视觉或两者并以编辑窗口作为区间标签，两者都提供按构造可知的区间监督，缺失后长时定位能力首先受损。

只保留直接回答样本并把工具指令改写为普通逐步推理后，成绩为 32.8、33.3 与 44.5，相对完整模型低约 2.0。此时模型先思考再直接作答，不再主动获取局部证据，差距说明按需取证优于一次性作答。去掉音频输入后为 30.9、31.3 与 38.4，在 WorldSense 上低 8.3，说明任务无法仅靠视觉解决。去掉返回片段后为 32.6、33.9 与 44.7，全面回落表明返回的音视频证据参与了最终推理。

监督微调混合共 25,839 条，其中多段拼接占 13,222 条，异常插入占 5,319 条，FineVideo 占 2,581 条，AVQA-R1 占 2,988 条，CG-Bench 占 1,729 条。按轨迹类型划分，区间轨迹为 21,032 条，直接回答轨迹为 1,819 条，其余为图像音频样本。前者提供答案、区间与工具使用三重监督，后者保留图像音频覆盖与长视频多样性，避免只学放大而丢失通用能力。

强化学习混合共 2,731 条，其中拼接样本占 1,366 条，CG-Bench 占 658 条，FineVideo 占 707 条。候选样本先经过监督微调策略的 8 次采样回放，全对或全错者被丢弃，只保留时对时错的样本以产生有效的组相对优势。拼接候选还经过纯文本可猜测性筛选，剔除不看视频也能答对的问题，使奖励集中在需要定位与取证的样本上。

#### 训练阶段与时间锚点的分工

仅监督微调已达 32.9、34.2 与 45.1，强化学习在此基础上再提升约 1 至 2 个点，达到完整模型的 34.8、35.4 与 46.7。直接在基座上做强化学习则跌至 27.6、26.7 与 38.4，低约 7 至 8 个点。原文指出此时模型不愿调用工具，被迫用固定两段模板先强制观察再作答仍严重漂移，甚至丢失格式，说明冷启动监督对建立格式、基本放大策略与稳定作答是必要前提。

时间锚点的实现沿用 Qwen-Omni 的时间交错方式，流按绝对时间切为 2 秒分块，每块内视频词元在前、音频词元在后，并在每块前端加入纯文本绝对秒数标记。策略以绝对秒数读写放大区间，例如检查 32 秒至 38 秒，媒体环境按同一时间线裁剪高保真片段及其对齐音频，使请求在调用前后指向同一时刻。该做法不新增特殊词元，不改结构，也不设独立定位目标。

时间锚点的对比包含基座、去掉时间锚点与完整模型三行，列覆盖两个问答基准与 Charades-STA 的 4 个定位指标，分数均按百分比报告。时间锚点在每个 2 秒分块前加入纯文本绝对秒数标记，使稀疏全局预览与稠密局部片段落在同一时间线。这种安排把定位能力与问答准确率放在同一框架下检验，便于区分数据本身的增益与时间对齐带来的额外增益。

| Model | OmniVideoBench | LVOmniBench | IoU@0.3 | Charades-STA IoU@0.5 | IoU@0.7 | mIoU |
| --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni-7B | 29.3 | 32.0 | 53.3 | 31.7 | 13.4 | 33.7 |
| OmniReasoner w/o TimeAnchor | 32.3 (+3.0) | 32.8 (+0.8) | 58.8 (+5.5) | 37.5 (+5.8) | 16.2 (+2.8) | 37.9 (+4.2) |
| OmniReasoner | 34.8 (+5.5) | 35.4 (+3.4) | 64.9 (+11.6) | 41.1 (+9.4) | 17.7 (+4.3) | 41.3 (+7.6) |

去掉时间锚点仍优于基座，例如 OmniVideoBench 从 29.3 到 32.3，说明数据与训练配方本身已改善时间定位。加上时间锚点后定位大幅跃升，IoU@0.3 从 58.8 到 64.9，IoU@0.5 从 37.5 到 41.1，mIoU 从 37.9 到 41.3，问答也从 32.3 到 34.8 与从 32.8 到 35.4。这与设计一致，绝对秒数让请求区间在调用前后指向同一时刻。严格阈值下提升有限，例如 IoU@0.7 仅从 16.2 到 17.7，提示精细边界仍有改进空间。

### 两步放大的边界与可复现性核对

基础设施是首要边界，本文只做两步工具调用，部分原因是多轮智能体强化学习在全模态上尚不成熟。原文明确现有框架面向纯文本或视觉语言，未原生支持音频条件输入与重复音视频工具返回，团队基于 TRL 自行实现但成熟度远低于文本与视觉分支。基座为 7,000,000,000 参数且上下文为 32K 词元，预训练缺少智能体与工具数据，轻监督或直接强化易出现拒绝调用或格式错乱。

工具范围是第二边界，当前仅有一个感知型放大工具，用于取回更高保真音视频片段。未探索检索外部知识的搜索工具、对提取信息做符号推理的代码执行工具，以及访问结构化知识的查询工具。因此需要结合感知证据与外部事实、计算步骤或领域知识的任务不在验证范围内，扩展多工具协同是后续方向。受限于算力与工程经验，未试验更大更新的 Qwen-Omni-3，长多轮推理的可扩展性仍待检验。

复现核对需要区分三件事，原文给出代码仓库链接但本次未能验证可达，不作已公开断言。权重是否提供下载与系统是否可直接运行在原文中未披露，数据方面给出混合数量与附录构造细节，但合成依赖的外部教师模型与评审模型版本需按附录核对。训练硬件与超参数披露完整，8 张 80 GB H100 约 480 小时，监督与强化超参数均有数值，可作为复现起点。

工程选型上，若输入为短中视频且全局预览已足够，模型会倾向直接回答，此时强制放大反而增加代价。若视频超过 10 分钟或证据稀疏，调用率显著上升且收益随长度扩大，适合采用先速览后放大的流程。部署前需注意公共音视频可能含可识别人物、声音与场景文字，模型仍可能产生错误定位与幻觉，高风险场景应保留人工核验。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：按 2 秒块切分并在块前加秒级文本标记，块内视频词元在前音频词元在后，全局为低帧率低分辨率预览加完整音轨，局部分辨率与采样密度更高但原文未披露采样率帧率码率与前瞻延迟，区间以秒为单位往返解析。
- **训练与评测数据**：监督混合 25,839 个样本含多段拼接 13,222 个异常插入 5,319 个开放长视频 2,581 个图像音频 2,988 个公开长视频 1,729 个，强化混合 2,731 个样本含拼接 1,366 个公开长视频 658 个开放长视频 707 个，评测覆盖音视频与通用视频基准。
- **算力与训练耗时**：基座为 Qwen2.5-Omni-7B，在 8 张 80 GB H100 上完成监督微调与强化学习两阶段，合计约 480 个 H100 GPU 小时，评测主要使用 LMMS-Eval 框架。
- **核心超参数与配置**：监督微调训练 2 轮批大小 128 学习率 5e-6 优化器 AdamW 余弦调度，强化学习批大小 64 每提示采样 8 条轨迹 KL 系数 0 最大 8192 词元学习率 1e-6，奖励为准确率加格式约束且无独立定位奖励。
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐与显存占用，仅说明先全局速览再按需请求一个高保真区间并结合两段证据作答，工具调用率随视频变长而上升。
- **开源产物与协议状态**：原文给出代码仓库链接并说明训练使用公开或整理音视频资源，但本次未能验证链接可达与权重数据公开状态，不作已公开断言，使用前需核对许可与隐私约束。
- **附录与补充材料要点**：附录说明多段拼接与异常插入构造细节，媒体沙箱全局到局部协议，在线与事后合成与多重过滤，混合题型时长统计，四类推理提示词与质量评审规则，以及伦理与局限说明。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2157`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2157/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2157.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2157`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以同一评测框架下同基座对照在六项公开基准上全部提升，且增益随视频变长而扩大至长视频段。

- 核心优势：具备直接因果消融支撑，移除工具返回与音频均导致下降且TimeAnchor提升定位平均交并比。

- 核心优势：以普通文本绝对秒标记实现跨粒度时间对齐，并以拼接偏移与替换窗口合成区间监督无需人工标注。

- 主要短板：VideoHolmes对比基线每视频仅用32帧而方法经放大获得更多帧，帧预算并不完全对等。

- 主要短板：全文无置信区间与显著性检验，时长桶内直接回答与工具使用准确率比较存在样本选择偏差。

- 主要短板：原文未提供推理时延或吞吐实测，结论不覆盖多轮缩放与高风险场景定位可靠性保障。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
