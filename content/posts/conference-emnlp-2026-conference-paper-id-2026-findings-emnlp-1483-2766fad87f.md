---
title: "MIS-Bench: Benchmarking Multimodal LLMs for Psychotherapeutic Interpersonal Skills Assessment"
date: 2026-12-06
draft: false
description: "MIS-Bench 用 996 个治疗师应答视频检验多模态大模型能否复现八维度专家人际评分，发现最强模型平均一致性仅 38.6% 远低于人类 43.0% 至 64.0% 的上限且多模态与思维链增益不稳定而回归感知微调 MIS-RAFT 将平均一致性从 13.8% 提升至 31.1% 代价是言语流畅性仍近零且仅在单一骨干验证。"
tags: ["基准测试", "基准设计", "参数高效微调", "互动亲和度估计"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多模态大模型能否复现心理治疗人际技能的专家评分"
paper_digest_original_title: "MIS-Bench: Benchmarking Multimodal LLMs for Psychotherapeutic Interpersonal Skills Assessment"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1483"
paper_digest_workbench_source_sha256: "614c760770c2e73146ebe5734eb1d2e9b0c114468029fc54ed1e595cf13ff8e4"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1483/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1483.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "互动亲和度估计"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "MIS-Bench 用 996 个治疗师应答视频检验多模态大模型能否复现八维度专家人际评分，发现最强模型平均一致性仅 38.6% 远低于人类 43.0% 至 64.0% 的上限且多模态与思维链增益不稳定而回归感知微调 MIS-RAFT 将平均一致性从 13.8% 提升至 31.1% 代价是言语流畅性仍近零且仅在单一骨干验证。"
paper_digest_reader_sections: [{"heading":"专家人际技能评估为何难以直接套用通用多模态评委","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MIS-Bench 从应答视频到八维度分数的评估流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"MIS-RAFT 把整数与小数位期望组合为连续分数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"最强模型仍低于人类上限且模态与推理增益不稳定","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"回归感知微调显著改善校准但言语流畅性仍无起色","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"样本信息差与单一骨干验证决定结论的适用边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["NYU Shanghai, New York University"],"name":"Yuhan Lu"},{"affiliations":["NYU Shanghai, New York University"],"name":"Yi Yao"},{"affiliations":["NYU Shanghai, New York University"],"name":"Hua Shen"},{"affiliations":["NYU Shanghai, New York University"],"name":"Katie Aafjes-van Doorn"},{"affiliations":["NYU Shanghai, New York University"],"name":"Zhaonan Wang"}]
paper_digest_abstract_sha256: "90d462a10ca0af0a0883eafb2300a8c5368e3c6a01bfb244ec3304bd1fd5496c"
paper_digest_sidecars: {"citation.bib":{"sha256":"7abbbea665d3a2baea786de8f7091a83e6e2617aba52a0b0d9b53caa5f43a6c7","url":"/audio-research-portal/client/papers/2026-12-06/conference-2766fad87f15d02c5bab8a65/citation.bib"},"citation.json":{"sha256":"c9b102a042c93d06191e779a53f55e6c08c7e41e2acff86e3e8f7c757ddc3337","url":"/audio-research-portal/client/papers/2026-12-06/conference-2766fad87f15d02c5bab8a65/citation.json"},"citation.ris":{"sha256":"5783d84e9c2cc5d75c1e42aba451a7e0efb9686c56a5c6148acab3c2b00fc351","url":"/audio-research-portal/client/papers/2026-12-06/conference-2766fad87f15d02c5bab8a65/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ad0e704e8e825575b35bee61e84f6c6ea916936289827939ad9748679eea40ec","url":"/audio-research-portal/client/papers/2026-12-06/conference-2766fad87f15d02c5bab8a65/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1483"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1483"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1483"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1483/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1483.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "db4101de7e26f0a103775994227eed6692722f171605be26f4611d6e43182e59"
paper_digest_api_reader_plan_sha256: "8d35ad5191529186f7e42241bf466ce95eb4378fbf1ea4250bbccb70f88fc94f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3b03c235f55ac9134da975575fb3970f6801303b818d35f0cd4c5efa6c4ae684"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7d84971264e844e09171b201db19f0eb8ade5b0018e9b712d8dc6868888aae4f"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "468008a9a8a26a66fb0d69594b338365bdf85f45288b02a4df4e9130cca2ad4b"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e4d46d4612b478491f9591001f55984f90f6ca7f802c654953b3423ca66091d7"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"task","id":"task.rapport-estimation","label":"互动亲和度估计"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 多模态大模型能否复现心理治疗人际技能的专家评分

> 英文题目：*MIS-Bench: Benchmarking Multimodal LLMs for Psychotherapeutic Interpersonal Skills Assessment*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1483`
> DOI：`10.18653/v1/2026.findings-emnlp.1483`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1483/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1483.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[互动亲和度估计](/audio-research-portal/papers/?concept=task.rapport-estimation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.7/10 | 技术严谨 7.4/10 | 实验充分 8.2/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.4/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Yuhan Lu：NYU Shanghai, New York University
- Yi Yao：NYU Shanghai, New York University
- Hua Shen：NYU Shanghai, New York University
- Katie Aafjes-van Doorn：NYU Shanghai, New York University
- Zhaonan Wang：NYU Shanghai, New York University

## 📌 核心摘要

**问题与瓶颈：** 心理治疗人际技能评估要求综合治疗师说什么与如何表达的副言语及非言语线索，在 8 个促成性人际技能维度上给出 1.0 至 5.0 保留 1 位小数的校准分数，3.0 对应受训临床医生的普通水平。本文组内相关系数（intraclass correlation coefficient, ICC）均以百分点表示，数值后带 %。现有通用多模态大模型虽能处理感知问答与情感识别，却缺乏临床量表约束下的专家级数值校准能力，且常用词元级交叉熵把 3.1 与 5.0 相对 3.0 视为同等错误，无法反映数值距离与临床含义差异。

**核心思路与方法架构：** 与通用裁判基线相比，本文增量在于构建专家锚定的多模态基准并把训练目标从字符串匹配改为标量回归，保留自回归架构而不增加额外回归头。基准包含 996 个治疗师回应视频，单段平均 62.42 秒，公开版本提供去标识视觉特征、音频嵌入与韵律谱特征、词级转录文本与 8 个维度量表描述，模型在文本、音频加文本、视频加文本、音频加视频加文本共 4 种模态配置与直接打分及思维链共 2 种提示下为每个维度输出 1 个标量分数。MIS-RAFT 把目标分数拆为整数位与小数位，对 0 至 9 数字词表求概率加权期望并组合为连续预测，再以均方误差优化期望与金标准距离，从而直击词元交叉熵只奖精确字符串匹配的根因。

**关键实验与核心代价：** 在包含 996 个视频的 MIS-Bench 零样本评测中，以维度级组内相关系数（%）为指标，GPT-5.4 在温暖接纳理解维度上为 46.7%，高于同列 Qwen2.5-VL-7B-Instruct 的 36.4%，仍低于 625 个全评分视频上人类单评分者上限从共情维度的 43.0% 至言语流畅性维度的 64.0% 区间。在以 Qwen2.5-VL 为骨干的消融中，8 个维度平均的 ICC（3,1）以百分点计，MIS-RAFT 为 31.1%，高于原始推理的 13.8% 并高于常规微调的 2.7%，其中希望与积极期待维度从原始推理的 37.6% 提升至 50.7%，而常规微调仅为 21.7%。常规微调构成明确代价，在共情维度从原始推理的 43.6% 跌至 3.7%，并在情感表达等维度出现负值，MIS-RAFT 在言语流畅性维度仍为 -0.7%，未能突破该维度瓶颈。

**适用边界与深读导览：** 结论仅在去标识特征与转录加量表提示下成立，未覆盖原始视听直接输入与真实临床督导部署，且模型仅见治疗师回应而人类评分者还可见标准化患者刺激片段，存在信息不对称。模型仍与专家判断存在系统性偏差，不应用于治疗师督导、培训、招聘或面向患者的评价。欲复核量表定义与维度细分可深读下方方法概述与架构章节，对照表 3 与表 4 的维度细分与置信区间理解校准边界，附录另有分布直方图与评分手册可供核对。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 专家人际技能评估为何难以直接套用通用多模态评委

心理治疗中的人际能力很难只看文字内容判定。促进性人际技能 (Facilitative Interpersonal Skills, FIS) 把这种能力拆为 8 个维度涵盖言语流畅性、希望与积极期待、说服力、情绪表达、温暖接纳理解、共情、联盟联结能力与联盟破裂修复反应。每段治疗师应答按 1.0 至 5.0 分评分 3.0 分视为合格治疗师的普通水平。评分员被要求同时权衡说了什么与如何说包括语速停顿、语调能量与面部姿态等副语言与非言语线索这使任务天然依赖多模态证据。

为理解任务难度先看人类专家自身的一致性。下文组内相关系数 (intraclass correlation coefficient, ICC) 均以 100 分制表示数值越高代表与人类专家判断越一致。公开基准包含 996 个治疗师应答视频与 7,968 条维度标注其中 625 个视频拥有 3 名评分员的完整评分。基于这 625 个视频计算的单评分者一致性可视为模型追赶的经验上限其数值与区间如下表所示。该上限反映了临床判断本身的主观方差并非可以轻易超越的完美目标。

|  | VF | H/PE | Per. | Emo. | WAU | Emp. | ABC | ARRR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Human ICC(3,1) | 64.0 | 53.0 | 54.0 | 51.0 | 50.0 | 43.0 | 51.0 | 53.0 |
| 95% CI | [61.0, 68.0] | [49.0, 58.0] | [49.0, 58.0] | [46.0, 55.0] | [45.0, 54.0] | [38.0, 48.0] | [46.0, 55.0] | [48.0, 57.0] |

人类单评分者一致性在 43.0% 至 64.0% 之间其中言语流畅性最高为 64.0% 共情最低为 43.0% 其余维度多在 50.0% 至 54.0% 附近。区间宽度显示即使受训评分员之间也存在不确定性例如共情的 95% 置信区间为 [38.0%, 48.0%] 希望与积极期待为 [49.0%, 58.0%]。这意味着模型评估的合理目标是接近而非超越该区间尤其在共情与情绪表达等依赖细微线索的维度上微小分数差异也会显著影响一致性。

通用多模态大模型作评委多在问答对排序与离散打分上验证缺少对临床量表的校准。MIS-Bench 针对这一缺口提出三点设计要求模型同时利用言语与表达方式证据围绕 8 个维度做细粒度连续打分并以专家聚合分为金标准。为保护隐私公开发布不含原始音视频仅提供去标识特征、转录文本、量表描述与专家分数。核心矛盾在于通用网络数据训练出的模型能否转化为稳定的专家级人际判断而多模态输入与推理提示是否真正带来校准增益仍需实证检验。

### MIS-Bench 从应答视频到八维度分数的评估流程

要复述端到端数据流可先把握总览图的四栏结构。该图自左向右展示基准输入、模态条件、按维度打分与评估输出明确了每次只评一个视频与一个维度的独立实例划分。图中第二栏列出 4 种模态组合与两种提示风格第三栏以环形呈现 8 个维度第四栏给出主要与辅助指标公式及雷达展示形式。下段将结合像素中的方框、箭头与环形分布说明各环节的输入输出与分支汇合位置。

[![原论文 Figure 1：Overview of MIS-Bench. Each benchmark instance is built from a psychotherapy response video and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9dd6366b2936/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9dd6366b2936/figure-1.png)

*论文图 1：基准总览：从治疗师应答到四种模态与两种提示下八维度打分及一致性评估（原论文 Figure 1）。*

从左向右看第一栏为心理治疗视频应答配有示例转录文本与要求在 1.0 至 5.0 分内预测的量表说明。第二栏上方为文本、音频加文本、视频加文本与音频视频文本 4 种模态条件下方为直接评分与思维链评分两种提示风格。第三栏中央为多模态大模型评委外环八色分别对应言语流畅性至联盟破裂修复反应。第四栏上方给出组内相关系数与均方误差公式下方以八轴雷达图汇总各维度表现箭头方向始终从输入指向输出。

形式化上每个治疗师应答与维度的组合被视为独立实例。记第 i 个应答的视频、音频与转录为 Vi、Ai 与 Ti 第 d 个维度的量表描述与专家聚合分为 Rd 与 yi,d 分数保留一位小数。对给定模态组合 m 与提示策略 s 模型输入包含可用模态、转录文本与量表信息模型输出经确定性解析器提取为 1.0 至 5.0 分的标量预测。评估比较该预测与专家均值在全部实例上的接近程度主指标为 100 分制组内相关系数辅助指标为均方误差方向分别为越高越好与越低越好。

评测覆盖文本、音频加文本、视频加文本与 3 模态 4 种配置但每款模型仅测其接口支持的组合不支持的组合留空。提示分为直接输出数字与先分析行为再给出数字两种零样本为主仅在 MiniCPM-o-4.5 上补充少样本思维链对照。所有模型尽量使用一致提示模板仅在音频模型处将视频字样替换为音频等必要改动。若某视频 8 个维度中任一维度解析失败则在计算总体分时剔除该视频平均剔除率为 1.5% 以保证跨模型比较的公平性。

### MIS-RAFT 把整数与小数位期望组合为连续分数

零样本结果显示自回归目标与标量评分存在失配。常规微调以交叉熵奖励字符串精确匹配把预测 3.1 分与 5.0 分相对真值 3.0 分视为同等错误忽略了临床意义与数值距离的差异。这种离散匹配难以奖励接近真值的预测也无法引导模型学习一位小数精度下的排序与校准。因此需要在保留自回归结构、不新增额外回归头的条件下修改训练目标以直接优化标量期望使相邻数值的概率质量也能改善最终分数。

为看清回归感知目标如何落地可先理解一位小数打分流程图。该图自下而上展示视频帧经视觉编码器变为视觉词元、文本提示变为文本词元、解码器输出分布再拆为整数与小数期望的完整链路。图中黄色与紫色分别标记整数位与小数位顶部给出期望组合与均方误差公式。下段将按箭头顺序追踪张量汇合与概率加权步骤并说明最终误差如何驱动梯度更新。

[![原论文 Figure 3：MIS-RAFT scoring pipeline for one-decimal score prediction.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9dd6366b2936/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9dd6366b2936/figure-3.png)

*论文图 3：一位小数回归感知流程：整数与小数位概率期望组合为连续分数并计算均方误差（原论文 Figure 3）。*

底部视频帧经视觉编码器转换为视觉词元与要求输出 1.0 至 5.0 分一位小数的文本提示词元拼接为多模态序列。序列经解码器层与语言模型头做概率归一化得到输出词元概率分布其中整数位与小数位各取 0 至 9 的概率分布。图中央黄色柱状在 3 处约 0.6 达峰紫色柱状在 6 处约 0.6 达峰对应示例分数 3.6 附近的分布。两处期望按整数加 0.1 倍小数的形式组合为连续预测再与金标准计算批内均方误差。该设计使相邻数字的概率质量也能改善预测而非只有命中字符串才获奖励。

训练保留标准自回归结构仅改变目标函数不新增额外回归头。消融实验以 Qwen2.5-VL-7B-Instruct 为骨干采用 4 位量化与参数高效 LoRA 微调在 2 张 A100 上训练 2 个轮次学习率为 2 × 10-5 单设备批量为 2 最大序列长度为 512 使用 bfloat16 计算与分页优化器。数据按视频划分为 80 / 10 / 10 的训练验证测试集确保同一视频不跨划分。常规微调与 MIS-RAFT 在相同骨干与高效微调框架下对比前者用交叉熵后者用期望分数的均方误差。

### 最强模型仍低于人类上限且模态与推理增益不稳定

评测协议与公平性核查是理解结论的前提。实验评估 9 款开源与闭源模型包括 Qwen2-Audio-7B、Qwen2.5-VL-7B、Qwen2.5-Omni-7B、Qwen3-Omni-30B-A3B、InternVL3.5-8B、MiniCPM-V-4.5、MiniCPM-o-4.5、GPT-5.4 与 Gemini-3.1-Pro-Preview。每款模型仅测其支持的模态主指标为 100 分制组内相关系数辅助指标为均方误差。若任一维度解析失败则剔除该视频平均剔除率为 1.5%。下表为各模型在其最优配置下的维度一致性精简展示总体分由 8 维预测平均后再与人类平均分比较得出。

| Model | LLM Size | A | V | T | VF | H/PE | Per. | Emo. | WAU | Emp. | ABC | ARRR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Qwen2.5-VL-7B-Instruct (Bai et al., 2025) | 7B |  | ✓ | ✓ | 2.8 | 39.9 | 29.9 | 16.5 | 36.4 | 28.8 | 33.0 | 27.4 |
| MiniCPM-o-4.5 (OpenBMB, 2026) | 9B | ✓ | ✓ | ✓ | 30.5 | 32.6 | 26.7 | 21.9 | 32.4 | 29.2 | 31.0 | 22.1 |
| GPT-5.4 (OpenAI, 2026) | — |  | ✓ | ✓ | 40.1 | 46.4 | 31.2 | 21.8 | 46.7 | 42.4 | 36.5 | 43.3 |
| Gemini-3.1-Pro-Preview (Google, 2026) | — | ✓ | ✓ | ✓ | 17.5 | 37.8 | 35.9 | 32.0 | 33.9 | 25.3 | 38.7 | 46.6 |

在展示的四款代表模型中 GPT-5.4 在温暖接纳理解上达 46.7% 在希望与积极期待上达 46.4% 在联盟破裂修复反应上达 43.3%。Gemini-3.1-Pro-Preview 在联盟破裂修复反应上达 46.6% 在情绪表达上达 32.0%。开放模型中 MiniCPM-o-4.5 在言语流畅性上达 30.5%Qwen2.5-VL-7B 在希望与积极期待上达 39.9%。原文报告的 8 维平均一致性为 GPT-5.4 的 38.6%、Gemini 的 33.5% 与 MiniCPM-o-4.5 的 28.3% 所有模型均低于 40.0% 开源模型均低于 30.0% 明显低于人类 43.0% 至 64.0% 的上限。原文完整 Table 3（本精简表未列出）还包含其余模型的完整行可对照最优配置的模态差异。

为观察模态与提示的细粒度效应需查看全部模型乘模态乘提示组合的维度热图。该热图分上下两排分别对应直接评分与思维链提示左右四块分别对应文本、音频加文本、视频加文本与 3 模态行对应模型列对应 8 个维度空白表示该接口不支持。颜色越深代表 100 分制一致性越高红色代表零附近或负值。下段将结合像素颜色深浅与具体数值说明直接提示的优势与音频对言语流畅性的独特作用。

[![原论文 Figure 2：Dimension-level ICC heatmaps on MIS-Bench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9dd6366b2936/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9dd6366b2936/figure-2.png)

*论文图 2：全部模型乘模态乘提示组合的维度一致性热图：直接提示整体更深言语流畅性最浅（原论文 Figure 2）。*

像素显示上排直接评分整体颜色更深下排思维链多为浅色量化上直接提示在 20 组匹配比较中平均高出 4.7 个百分点在 160 组维度比较中 96 组一致性更高且 159 组均方误差更低。言语流畅性列多为浅色平均一致性仅 7.1% 但在支持 3 模态与视频文本对照的三款模型中加入音频后该维度平均提升 13.6 个百分点均方误差平均降低 0.178。希望与积极期待平均为 21.4% 联盟联结能力与温暖接纳理解均约为 20.6% 情绪表达仅 10.8% 表明关系类维度相对易学表达类维度仍困难。最优配置分散在不同模态与提示之间说明瓶颈在融合而非模态数量。

### 回归感知微调显著改善校准但言语流畅性仍无起色

消融在 Qwen2.5-VL 骨干上固定高效微调框架对比原始推理、常规交叉熵微调与 MIS-RAFT 3 种策略。数据仍按视频级 80 / 10 / 10 划分指标为 100 分制组内相关系数括号内为基于视频 10,000 次百分位自助重采样的 95% 置信区间。下表展示 8 个维度与平均值的完整对比可直接读出常规微调的不稳定性与回归目标的增益幅度。该对照排除了骨干与微调框架差异聚焦目标函数本身的作用。

| FIS Dimension | Raw | Fine-tuning | MIS-RAFT |
| --- | --- | --- | --- |
| VF | −3.8 [−12.5, 2.0] | 1.2 [−16.3, 18.9] | −0.7 [−16.0, 12.6] |
| H/PE | 37.6 [24.0, 49.5] | 21.7 [12.3, 31.2] | 50.7 [38.0, 62.3] |
| Per. | −2.0 [−6.6, 0.0] | 1.8 [−15.7, 16.6] | 33.6 [20.2, 45.9] |
| Emo. | −0.0 [−0.0, 0.0] | −13.5 [−29.4, 4.1] | 17.0 [0.6, 31.1] |
| WAU | 12.9 [−1.6, 27.3] | −12.2 [−22.9, 0.0] | 31.4 [14.9, 46.6] |
| Emp. | 43.6 [28.2, 55.9] | 3.7 [−7.6, 15.3] | 35.5 [19.1, 50.7] |
| ABC | 15.2 [−5.3, 34.9] | 7.6 [−16.6, 28.7] | 41.8 [26.8, 55.2] |
| ARRR | 6.7 [−12.8, 25.6] | 11.1 [−1.9, 24.2] | 39.2 [24.4, 52.4] |
| Mean Average | 13.8 | 2.7 | 31.1 |

平均一致性从原始推理的 13.8% 经标准微调跌至 2.7% 再经 MIS-RAFT 升至 31.1%。分维度看希望与积极期待从 37.6% 升至 50.7% 说服力从 -2.0% 升至 33.6% 联盟联结能力从 15.2% 升至 41.8% 联盟破裂修复反应从 6.7% 升至 39.2%。常规微调在共情上从 43.6% 崩塌至 3.7% 在情绪表达与温暖接纳理解上出现负值显示字符串匹配目标的不稳定。共情上原始推理的 43.6% 仍高于 MIS-RAFT 的 35.5% 言语流畅性三者分别为 -3.8%、1.2% 与 -0.7% 均贴近零构成明确的未胜出项。

为直观比较 3 条策略的维度轮廓可看八轴雷达图。该图 8 个顶点分别对应言语流畅性至联盟破裂修复反应蓝色为原始推理橙色为常规微调绿色为回归感知微调越靠外代表 100 分制一致性越高。图中已在各顶点标注具体数值中心附近为零与负值区域。下段将结合各顶点标注数值说明轮廓扩张的均匀性与剩余短板。

[![原论文 Figure 4：Radar chart of ICC scores across eight FIS dimensions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9dd6366b2936/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9dd6366b2936/figure-4.png)

*论文图 4：原始推理常规微调与回归感知微调在八维度上一致性的雷达轮廓对比（原论文 Figure 4）。*

像素显示绿色多边形面积最大在希望与积极期待上达 51.0% 在联盟联结能力上达 42.0% 在联盟破裂修复反应上达 39.0% 在说服力上达 34.0% 在温暖接纳理解上达 31.0%。蓝色原始推理轮廓不均在共情上达 44.0% 高于同维度绿色的 35.0% 但全图单点最高仍为绿色在希望与积极期待上的 51.0% 蓝色在说服力与情绪表达上接近零。橙色常规微调整体收缩在中心附近多在 -14.0% 至 22.0% 之间波动。这表明回归感知带来更均衡的提升但言语流畅性仍贴近零且共情例外提示原始模型已编码的部分能力在微调中未完全保留。

### 样本信息差与单一骨干验证决定结论的适用边界

当前结论成立于 996 个视频与 80 / 10 / 10 视频级划分的条件下平均时长为 62.42 秒金标准均值分布在 3.420 至 3.658 之间标准差在 0.394 至 0.585 之间极端分数样本较少。996 个视频按 8 个维度共形成 7,968 个人工金标准标注其中 625 个视频具备 3 位评分员的完整评分其余视频取已有评分的算术均值并保留一位小数。模型仅接收治疗师应答的指定模态而人类评分员还观看标准化患者刺激片段量表描述仅能部分补偿这种信息差。因此跨场景泛化到真实诊疗多样性时一致性可能进一步下降音频增益在言语流畅性上的结论也依赖具备音频接口的模型子集。

缓解方法仅在 Qwen2.5-VL-7B-Instruct 单一骨干上验证未系统比较指令微调、偏好对齐与强化学习等更广的后训练路线也未测试其他开源骨干上的稳定性。常规微调崩塌是否源于学习率与数据量选择原文未做超参数扫描回归期望在言语流畅性与共情峰值上的短板亦未消融。附录训练固定骨干与高效微调框架两类目标均训练两个周期并保持划分一致因此不能断言回归期望在所有骨干与数据分布上均最优工程选型时应先在目标维度上复测 100 分制一致性与均方误差的双重变化。

原文给出数据与代码的 GitHub 链接附录给出 8 套提示模板、8 维度完整量表、评分员培训至连续 6 个片段一致性超 0.8 与每周校准会议的流程以及视频像素预算与预处理细节。公开版本仅含去标识特征如动作单元、面部关键点、Wav2Vec 2.0 嵌入、韵律、对数梅尔谱与梅尔倒谱系数不含原始音视频。研究明确不适用于治疗师督导、招聘或患者评估解读时应先对照人类上限区间理解其系统性偏差。

选型上若目标是接近专家判断的自动评分优先采用直接评分而非思维链解释因后者在 160 组配对比较中多数一致性更低且误差更高。配对统计显示直接评分在 20 组总体比较中平均高 0.047 维度层面在 96 / 160 组比较中一致性更高在 159 / 160 组比较中误差更低少样本思维链在 14 / 16 组比较中仍未反超。若关注言语流畅性需要保留音频输入并检查韵律特征是否可用仅用转录文本会丢失停顿与流畅度信息。若做任务适配优先尝试回归期望目标而非字符串精确匹配并在验证集上同时监控 100 分制一致性与均方误差避免单一指标掩盖维度间的不均衡。

#### 任务标度与多模态比较条件

该基准围绕促进性人际技能的 8 个维度组织评分涵盖言语流畅性、希望与积极期待、说服力、情绪表达、温暖接纳理解、共情、联盟联结能力与联盟破裂修复反应。每段治疗师应答独立按 1.0 至 5.0 计分并保留一位小数同一视频维度对的专家均值作为金标准其中 625 个视频具备 3 位评分员的完整评分。人类单评分员一致性在 43.0% 至 64.0% 之间 3 分对应受训临床工作者的常规水平为模型结果提供可对照的上限区间。

主实验在零样本条件下比较 9 个多模态大模型覆盖 4 种输入组合与两种提示策略每次输入均附带转录文本与量表描述。文本条件仅给转录文本音频加文本补充声音信号视频加文本补充视觉信号 3 模态条件同时提供视觉、听觉与文本信息。直接评分要求只输出数字思维链提示先分析观察到的治疗师行为再给出数字。少样本思维链只在 MiniCPM-o-4.5 的代表性配置上追加验证仍未反超直接评分。平均维度一致性居前的三者分别为 38.6%、33.5% 与 28.3% 全部模型低于 40% 开源模型低于 30% 说明通用多模态能力尚未转化为可靠的专家判断。

评价以组内相关系数为主要指标将模型视作固定新增评分员数值越高表示与专家判断越接近均方误差作为辅助误差指标数值越低表示数字校准越好。总体分先对每个视频平均 8 个维度的预测分再与人类平均分比较若 8 个维度中任一维度无法解析则剔除该视频平均剔除率为 1.5%。维度均值显示希望与积极期待相对容易言语流畅性与情绪表达较难这种分化与韵律和细微表达线索的依赖有关。

#### 回归感知微调的分工与执行过程

字符串精确匹配把 3.1 与 5.0 视作相对 3.0 的同等错误忽略临床含义与误差距离的差异这是自回归目标与标量评估之间的错位。回归感知微调保留自回归结构而不新增分类或回归头只改训练目标。整数位与小数位分别在数字词表上求概率加权期望再按 \(\hat{s} = \hat{s}_{\text{int}} + 0.1 \hat{s}_{\text{frac}}\) 合成连续预测并以均方误差逼近金标准从而让数值更接近的输出获得更小惩罚。该思路受回归感知微调启发把离散字符串生成改写为期望值回归以适应一位小数的细粒度评分。

训练固定骨干与高效微调框架对比原始推理、常规字符串微调与回归感知微调避免骨干差异干扰目标本身的比较。两类微调均在两块 A100 GPU（图形处理器）上完成采用 4 位量化与低秩适配训练两个周期学习率为 2 × 10−5 单设备批量为 2 序列上限为 512 计算采用半精度。数据在视频级按 80 / 10 / 10 划分总体像素预算为 20480 × 28 × 28 最小为 16 × 28 × 28 复现时需保持同一划分避免视频泄露。

结果上原始推理 8 维度均值为 13.8% 常规微调降至 2.7% 回归感知微调升至 31.1% 在说服力、情绪表达与联盟联结能力上提升明显。希望与积极期待达 50.7% 联盟联结能力达 41.8% 接近人类上限区间但言语流畅性仍为负值共情峰值仍低于原始推理说明改进分布不均衡。这种组合把促进性人际技能量表、多模态证据整合与回归期望目标结合前者提供临床依据中间者提供言语与非言语线索后者提供数值校准新增作用在于把生成能力转化为可校准的专家一致性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：平均时长 62.42 秒，公开版不含原始音视频仅提供去标识特征包括动作单元、面部关键点、注视方向、Wav2Vec 2.0 嵌入、韵律、对数梅尔谱与梅尔倒谱系数原文未披露采样率与帧率
- **训练与评测数据**：996 个治疗师应答视频与 7,968 条维度标注，625 个视频有三名评分员完整评分，MIS-RAFT 按视频级 80 / 10 / 10 划分训练验证测试集，金标准为专家均值保留一位小数
- **算力与训练耗时**：2 张 A100 上 4 位量化高效微调，主基准用 vLLM 与 Transformers 统一流程推理开源模型本地推理闭源模型经官方接口调用原文未披露完整耗时与显存
- **核心超参数与配置**：2 个轮次，学习率 2 × 10-5 单设备批量 2 最大序列长度 512bfloat16 计算分页优化器整数小数各 0 至 9 期望组合目标为批内均方误差
- **推理速度与部署开销**：零样本直接与思维链提示为主解析失败平均剔除率 1.5% 原文未披露延迟吞吐与实时率 MIS-RAFT 推理沿用自回归解码分布求期望
- **开源产物与协议状态**：原文称数据与代码发布于 GitHub 本次资源核验未确认可达不作可用性断言复现以原文附录模板与特征说明为准
- **附录与补充材料要点**：附录含 8 套提示模板、8 维度完整量表、评分员培训与每周校准流程、标注分布与维度相关矩阵、均方误差及多种相关系数的补充热图、模型雷达与预测直方图

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.7/10 | 技术严谨 7.4/10 | 实验充分 8.2/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 5.4/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1483`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1483/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1483.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1483`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：996视频7968条标注经80%以上一致性培训与每周校准，625视频具三评分者完整评分并以均值保留一位小数作金标准，标注协议扎实可核对。

- 核心优势：9模型全模态提示网格对照人类上限43.0%至64.0%，固定骨干直接消融显示MIS-RAFT31.1%显著高于原始推理13.8%与常规微调2.7%且附一万次自助区间。

- 主要短板：缺低秩秩数与解码温度束宽等细节且采样率帧率未说明，训练复现关键配置缺失较多。

- 主要短板：明确不宜用于督导培训招聘等高风险部署且属离线整段推理无延迟吞吐实测，言语流畅性仍为-0.7%未突破。

- 主要短板：公开版本不含原始视听仅提供去标识特征且未给出可验证官方仓库链接，未提及微调权重发布。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
