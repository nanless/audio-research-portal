---
title: "AT-ADD: All-Type Audio Deepfake Detection Challenge Summary"
date: 2026-12-14
draft: false
description: "AT-ADD 以鲁棒语音与全类型两条赛道考察未见生成器与复杂声学下的真假判定，优胜系统靠自监督表示、增强、多裁剪与路由融合取得 90.71% 与 96.10% 的宏平均分数，代价是多分支开销与细分缺失"
tags: ["基准测试", "数据集", "基准设计", "音频深度伪造检测"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全类型音频伪造检测的鲁棒性与泛化挑战"
paper_digest_original_title: "AT-ADD: All-Type Audio Deepfake Detection Challenge Summary"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836628"
paper_digest_workbench_source_sha256: "615d7189d4d739c26d01c3819d19fb2285a55565c787c58e45cfd151184042b5"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836628"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.14249v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "AT-ADD 以鲁棒语音与全类型两条赛道考察未见生成器与复杂声学下的真假判定，优胜系统靠自监督表示、增强、多裁剪与路由融合取得 90.71% 与 96.10% 的宏平均分数，代价是多分支开销与细分缺失"
paper_digest_reader_sections: [{"heading":"真实部署的两道难关：未知生成器与复杂声学条件","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两条赛道的分工与从波形到真假判定的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"数据划分与评测集设计：多来源真音频与未见伪造方法的组合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"优胜系统的共性设计：自监督前端、增强策略与路由融合选择","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"排行榜实测：在进度集与最终评测集上的宏平均分数与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"适用边界、部署差距与复现需要遵守的封闭条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Communication, University of China, & Ant Group, Beijing, China"],"name":"Yuankun Xie"},{"affiliations":["Communication, University of China, Beijing, China"],"name":"Haonan Cheng"},{"affiliations":["Machine Intelligence, Ant Group, Shanghai, China"],"name":"Jiayi Zhou"},{"affiliations":["Communication, University of China, Ant Group, Beijing, China"],"name":"Xiaoxuan Guo"},{"affiliations":["Machine Intelligence, Ant Group, Shanghai, China"],"name":"Tao Wang"},{"affiliations":["Machine Intelligence, Ant Group, Shanghai, China"],"name":"Changhao Zhang"},{"affiliations":["Machine Intelligence, Ant Group, Shanghai, China"],"name":"Jian Liu"},{"affiliations":["Machine Intelligence, Ant Group, Shanghai, China"],"name":"Weiqiang Wang"},{"affiliations":["Institute of Automation, Chinese, Academy of Sciences, Beijing, China"],"name":"Ruibo Fu"},{"affiliations":["Beijing Institute of Technology, Beijing, China"],"name":"Xiaopeng Wang"},{"affiliations":["Communication, University of China, Beijing, China"],"name":"Hengyan Huang"},{"affiliations":["Communication, University of China, Beijing, China"],"name":"Xiaoying Huang"},{"affiliations":["Communication, University of China, Beijing, China"],"name":"Long Ye"},{"affiliations":["Shanghai Jiao Tong University, Shanghai, China"],"name":"Guangtao Zhai"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"4b24c83b894acbd1c8d7947bef27bf4fb5d617dea3b0dade676742a1acace617","url":"/audio-research-portal/client/papers/2026-12-14/conference-d6ba7d4207d464da5f76e18a/citation.bib"},"citation.json":{"sha256":"2b2259638e9e41e009c858c43bc8f10363bec886774088115d1903059cb58952","url":"/audio-research-portal/client/papers/2026-12-14/conference-d6ba7d4207d464da5f76e18a/citation.json"},"citation.ris":{"sha256":"67bcbefc048c5049ec7e6e1b4c1caaeab5f119486043df7c05daa08638ede7fa","url":"/audio-research-portal/client/papers/2026-12-14/conference-d6ba7d4207d464da5f76e18a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3e85e16c25a76dc636188846bad1d5c607d8132ad959d5ab8d05b5bfd3ea7fc2","url":"/audio-research-portal/client/papers/2026-12-14/conference-d6ba7d4207d464da5f76e18a/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836628"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836628"
paper_digest_conference_doi: "10.1145/3767308.3836628"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836628"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.14249v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e5279b74fe11986508b667f81c048399abcfdf57ab33ca85a744d9f75d276e5c"
paper_digest_api_reader_plan_sha256: "c5bb3a86ab6f8665ee86c46578cde33544a8bd1c3b73d82a15910061c4058e54"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e58bb4d12da7c3f09835fdf0f10326d98d15316a77fcc4171ecb63eb0a6aee48"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "171586b76da5db7b7ee4dadadc8c0aac66b02509948e4986c79e6f1cb16f3842"
paper_digest_api_reader_author_count: 14
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f20974d7fdccbf7873caae34aff912b34f4859e0a4b42a55000031f80e3f55fb"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 全类型音频伪造检测的鲁棒性与泛化挑战

> 英文题目：*AT-ADD: All-Type Audio Deepfake Detection Challenge Summary*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836628`
> DOI：`10.1145/3767308.3836628`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836628) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.14249v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（非出版商最终版 camera-ready PDF）；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.5/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：数据集与基准

## 👥 作者与机构

- Yuankun Xie：Communication, University of China, & Ant Group, Beijing, China
- Haonan Cheng：Communication, University of China, Beijing, China
- Jiayi Zhou：Machine Intelligence, Ant Group, Shanghai, China
- Xiaoxuan Guo：Communication, University of China, Ant Group, Beijing, China
- Tao Wang：Machine Intelligence, Ant Group, Shanghai, China
- Changhao Zhang：Machine Intelligence, Ant Group, Shanghai, China
- Jian Liu：Machine Intelligence, Ant Group, Shanghai, China
- Weiqiang Wang：Machine Intelligence, Ant Group, Shanghai, China
- Ruibo Fu：Institute of Automation, Chinese, Academy of Sciences, Beijing, China
- Xiaopeng Wang：Beijing Institute of Technology, Beijing, China
- Hengyan Huang：Communication, University of China, Beijing, China
- Xiaoying Huang：Communication, University of China, Beijing, China
- Long Ye：Communication, University of China, Beijing, China
- Guangtao Zhai：Shanghai Jiao Tong University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 现有音频伪造检测多在干净语音上评估，输入为单条音频波形、输出为真或假的二分类判定，但在真实部署中会遇到录音设备、声学环境与后处理链带来的分布偏移，同时伪造形式已从语音扩展到环境声、歌声与音乐。文中将假定义为基于深度神经网络方法生成的音频，真定义为非深度伪造音频，并明确压缩、重采样、变速、变调与回放等信号失真不改变真假标签。Track 1 要求在参考说话人防泄漏与未见生成器条件下保持鲁棒，Track 2 则要求在测试时未知音频类型条件下给出统一判定。已有 ASVspoof 与 ADD 系列在语音上进展迅速，但其协议难以同时覆盖真实信道扰动与异构音频类型间的泛化，因而需要受控可比的新基准。

**核心思路与方法架构：** 与单类型干净基准相比，本文的增量是保留二分类任务形式，新增鲁棒语音与全类型两条互补赛道，并以封闭数据、统一划分与未见生成器评估来隔离泛化能力。沿单条未知类型音频样本看，系统先提取音频表示，再经后端分类器输出真假分数并经阈值判定，优胜方案或经类型路由选择分支检测器，或以统一模型融合多前端表示后直接判定。自监督学习（self-supervised learning，SSL）表示指利用音频自身构造监督信号预训练的大规模音频表示，本文优胜系统多复用 W2V-BERT 2.0、XLSR、BEATs 与 EAT-large 等已预训练前端，搭配 AASIST 系列图注意力后端完成谱时建模。训练侧允许信号级增强与可追溯通用预训练模型，冻结与更新边界因队而异，如冻结路由、阶段性冻结加 LoRA（low-rank adaptation，低秩适配）再联合微调或全量微调，推理侧常见多裁剪与对数几率（logit）或分数加权融合。

**关键实验与核心代价：** 评测采用 Macro-F1（宏平均 F1，对真假两类 F1 取平均，越高越好 ↑，单位 %，分母为类别平均而非样本准确率）。在同一 Track 1 决赛评估 Eval 划分下，以 Macro-F1（%）为指标，第一名 WaveShield 为 90.71%，高于第二名 Fosafer 的 86.67%。在同一 Track 1 Progress 划分下，以 Macro-F1（%）为指标，第三名 sonomsl 为 86.63%，高于第二名 Fosafer 的 85.31%。在同一 Track 2 Eval 划分下，以 Macro-F1（%）为指标，第一名 starfire 为 96.10%，高于第二名 orange9 的 95.58%。在同一 Track 2 Progress 划分下，以 Macro-F1（%）为指标，starfire 为 96.28%，高于 orange9 的 95.13%，其中 Progress 为按评估分布采样的占完整评估 20% 的子集。关键代价是优胜系统多为多子系统集成并配合多裁剪推理，如 orange9 采用随机 4 秒裁剪训练与 5 裁剪推理，原文未报告 RTF（real-time factor，实时系数，越低越好 ↓）或时延实测，也未提供可核对的消融增益数值。本文为检测任务，未涉及生成语音听感评测，故无人工主观 MOS（mean opinion score，平均意见分，越高越好 ↑）对比。

**适用边界与深读导览：** 结论成立前提是封闭数据、仅用官方训练与开发集、不用外部伪造检测数据与评估自适应，未见生成器与 OOD 真实样本仅覆盖文中所列来源，跨设备与扰动组合之外的部署条件仍未验证。官方网站 <https://at-add.com> 可对照任务说明与排行榜动态。后续深读可围绕类型路由误差如何传导到最终真假判定，以及增强、融合与多裁剪的联合收益在异构类型间是否均衡来核查证据链。

## 🔗 开源与复现资源

- 论文所列链接：<https://at-add.com> → <https://www.at-add.com/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 真实部署的两道难关：未知生成器与复杂声学条件

近年音频生成模型已能合成高保真语音、环境声、歌声与音乐，逼真伪造不再局限于语音合成或语音转换，而是出现在多种内容形态中，可能被用于冒充身份与误导听众，对多媒体信任构成新的风险，既有研究借助 ASVspoof 与 ADD 系列挑战取得快速进展，但实际部署仍面临两大缺口，一是真实声学与通道条件下的鲁棒性，二是跨异构音频类型的泛化能力，检测器输入为一段音频波形，输出为真或假的二值判定，其中假指基于深度神经网络生成的伪造音频，真指非伪造音频，而压缩、重采样、变速、变调与回放等失真不改变原有真假标签。

本挑战设置两条互补赛道，Track 1 聚焦稳健语音伪造检测，要求在未见生成器与真实扰动下判断语音真假，Track 2 要求在未知音频类型下判断语音、环境声、歌声与音乐的真假，测试时不提供类型标签，两条赛道均采用封闭设置，只允许使用官方训练集与开发集、允许范围内的信号级增强与可追溯通用预训练模型，不允许使用外部伪造检测数据，也不允许针对进度集与评测集做适配，从而在有限数据下隔离泛化与鲁棒性的比较条件。

#### 稳健性缺口与类型差异

真实部署中的偏移来自录音设备、声学环境、语言与通道后处理等多因素叠加，评测真实语音覆盖自采多设备录音与公开语音，伪造语音来自训练时未见的 26 种方法，部分样本再叠加音量、重采样、变速及其组合，Track 2 则去掉信号扰动与回放以突出跨类型泛化，环境声、歌声与音乐的伪造痕迹分布不同，单一特征与单一全局阈值难以兼顾，这是封闭比较要检验的核心变量。

评测采用 Macro-F1（宏平均 F1 分数），方向为越高越好，具体做法是先分别计算真类与假类的 F1 分数，再对两类取算术平均，平等对待真与假两类，而不是把全部样本混在一起计算总体准确率，两类 F1 各自由精确率与召回率合成，平均后直接决定排行榜顺序，进度集占全部评测集的 20%，仅用于过程中观察，最终名次由最终评测集决定，Track 1 冠军 WaveShield 为 90.71%，Track 2 冠军 starfire 为 96.10%，分属不同赛道不可直接互比。

#### 训练与推理分工及路由与融合分工

训练与推理方向不同，训练阶段对输入做前向计算得到损失，再反向更新参数，推理阶段仅做前向计算得到分数并经阈值判定为真或假，不存在生成式反向采样过程，大规模自监督音频表示用于提供通用声学特征，数据增强用于模拟噪声、混响、编解码与扰动，多裁剪推理用于对长音频分段打分再汇总，三者分工不同但均在封闭数据约束下使用，不改变真假标签的定义。

路由与融合分工不同，路由指先判断音频类型再选用对应分支做真假判定，融合指合并多个子系统分数再做判定，前者依赖类型判断准确性，后者依赖加权与阈值校准，Track 2 冠军采用硬路由，亚军采用统一融合，两类做法的代价与误差来源不同，不能混为一谈，比较时须在同一划分与同一指标下进行。

### 两条赛道的分工与从波形到真假判定的完整流程

要一次看清挑战如何组织数据与任务，可先从全景示意入手，它把真实来源与伪造范式放在顶部，把两条赛道的变量放在左右两侧，把通用检测模型放在中间，有助于对照后文的数据划分与系统设计思路，也能理解鲁棒性与泛化性为何需要分赛道考察，顶部区分来源，底部区分任务，中部收敛判定，层次清晰。

[![原论文 Figure 1：AT-ADD challenge overview.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6b8de14853f3/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6b8de14853f3/figure-1.png)

*论文图 1：全类型音频伪造检测挑战全景：顶部汇集真实来源与伪造范式，中部分流至鲁棒语音赛道与全类型赛道，中间由通用检测模型输出真假判定（原论文 Figure 1）。*

全景顶部左侧并列公开数据、自主录制与多类型三类真实来源，右侧并列声码器、神经编解码与扩散三类伪造范式，中部箭头同时指向左右赛道与中间检测模型，左侧绿色板块强调 40 余种语音伪造生成器，列出智能手机、智能眼镜、录音室麦克风与车载麦克风四类设备，室内、室外、机场与车内四类环境，以及压缩、重采样、变速与变调四类扰动，右侧粉色板块强调 70 余种音频伪造生成器，涵盖语音、歌声、环境声与音乐四类音频，中间模型以特征网格与网络加放大镜示意判别过程，最终只输出真或假一种结论。

Track 1 为鲁棒语音伪造检测，输入为语音话语，要求在未见生成器与真实扰动下判定真假，Track 2 为全类型音频伪造检测，输入为类型未知的音频片段，可能是语音、环境声、歌声或音乐，要求在不知类型时同样给出真假判定，前者侧重通道与声学鲁棒性，后者侧重跨类型泛化，两者任务不同，分数不可直接比较高低，类型标签在 Track 2 测试时未知，更贴近实际部署场景，这种类型未知设定要求检测器同时处理语言信息与声学纹理差异很大的输入，对特征通用性提出更高要求。

两条赛道均采用封闭设置，参与者只能用组织方提供的训练集与开发集训练对策模型，可做允许范围内的信号级增强并使用可追溯通用预训练模型，不可用外部伪造检测数据，进度集按评测分布抽取并约占完整评测集的 20%，用于过程中观察，评测集保留用于最终排序，少量计数差异来自静音段去除等质量筛选，保证比较在有限数据条件下进行，这种设计使进度集可用于观察趋势，但不能用于评测适配，保证公平。

### 数据划分与评测集设计：多来源真音频与未见伪造方法的组合

原文报告 Track 1 训练集为 49,575 个片段，开发集为 49,734 个片段，进度集为 29,269 个片段，评测集为 146,346 个片段，Track 2 训练集为 146,781 个片段，开发集为 91,069 个片段，进度集为 45,875 个片段，评测集为 229,373 个片段，其中 Track 2 按语音、环境声、歌声与音乐四类分别统计，两赛道进度集合计与评测集合计的量级差异，反映全类型任务需要更大规模异构数据支撑，原文未披露采样率、帧长与步长、通道数与码率等信号规格，也未给出目标时长与特征维度，后续流程只能定性描述，未披露项如实说明。

训练集与开发集真语音包含多语种话语，既有跨多种录音设备的内部录制，也有来自 AISHELL-3 的高质量中文语音、来自 LibriTTS-R 与 LJSpeech 的英文语音，以及来自 Common Voice 的多语种样本，覆盖不同语言与声学条件，假语音覆盖语音合成与声码转换等任务，合成文本取自上述真语音，克隆所需参考说话人在训练集与开发集共用同一池，而评测集另用不同说话人池，且克隆时参考说话人与源说话人永不为同一人，以防身份信息泄露，保证未见说话人条件下的评估有效性，这种多来源组合既增加声学多样性，也为后续鲁棒性评估提供基础。

评测集真语音来自六个来源域，包括 5,000 个内部多设备录制、2,000 个 3D-Speaker 录制、2,000 个 EchoFake 非回放样本、2,000 个 AISHELL-3 样本、4,000 个 LibriTTS-R 样本与 5,000 个 Common Voice 样本，其中 20% 的真样本施加信号扰动，分母为真样本总数，含 1,000 个变速、1,000 个音量变化、1,000 个重采样与 1,000 个组合变换，假语音由训练时未见的 26 种方法生成，部分再做二次变换，含 5,000 个音量变化、5,000 个重采样、10,000 个变速与 10,000 个三者组合，全面考察通道鲁棒性。

Track 2 语音沿用 Track 1 的训练集与开发集，但评测集去掉 Track 1 中的信号扰动与回放攻击，以突出跨类型泛化而非信号退化鲁棒性，语音评测假样本简化处理，环境声真样本取自 AudioCaps 并划分训练、开发与评测，假样本由文本到音频模型按文本描述生成，评测假样本用 4 种未见方法生成，并加入各 1,000 个来自 AVQA、CompA-R、VocalSound 与 TUT2016 的域外真样本，歌声真样本取自 OpenCpop、M4Singer 与 KiSing，评测假样本用 5 种未见方法生成，音乐真样本取自 MusicCaps，评测假样本用 4 种未见方法生成，并加入各 5,000 个来自 FMA 与 FortisAVQA 的域外真音乐样本，强调异构泛化。

### 优胜系统的共性设计：自监督前端、增强策略与路由融合选择

#### 前端复用与类型感知分工

优胜系统共同保留大规模自监督音频表示加轻量后端的路线，前端多用 W2V-BERT 2.0、XLSR 系列、BEATs 与 EAT-large，后端多用 AASIST 系列或 TSSDNet 系列，增量集中在如何控制通道与生成器失配，例如分阶段微调、提示调优、条件匹配配对、域对抗与分组鲁棒优化，以及按音频类型组织数据与阈值，对照最近基线，保留的是预训练前端加判别后端的整体流程，替换的是通道控制、类型感知与融合方式，这种保留整体流程而替换失配控制的做法，是本次优胜系统的实质增量所在，原文未披露各分支张量形状、帧率变化与码本维度等细节。

以 1 秒输入片段为例（教学例子，原文未给出采样率与帧率，形状数字仅为流程示意，不代表原文报告），波形先经自监督前端编码为帧级表示，再经图注意力或时序后端得到片段级分数，推理时对长音频做多裁剪或滑窗切分，对每段打分后再经平均、中值或加权方式汇成一个音频级分数，最后经阈值判定为真或假，拆分与汇合点在裁剪聚合与多分支融合两处，帧率变化与特征维度因原文未披露而只能定性说明，不补数值，这种定性描述虽无具体数值，但足以讲清拆分汇合与阈值判定的先后关系。

#### 首赛道分支执行与分数汇合

WaveShield 用 3 个 W2V-BERT 2.0 子系统分阶段先冻结并用 LoRA（低秩适配方法）再联合微调，损失用 AM-Softmax 加焦点损失，sonomsl 用基本冻结的 1B 规模 XLSR 前端加小波提示调优，三个成员分别引入类别重平衡、条件匹配真假配对与后六层部分微调，并用 DANN（域对抗方法）与 GroupDRO（分组鲁棒优化）减少捷径，NKU-HLT 先全量微调再冻结前端加混响视图并用 MSE（均方误差）约束分数一致，orange9 合并训练集与开发集做分层五折并用加权交叉熵，温度等缺值原文未给出，不按惯例补充。

Fosafer 用 4 个子系统的多尺度 XLSR 集成，前端覆盖 0.3B、1B 与 2B 3 种规模，后端配 TSSDNet 系列并另设一路 GFCC 增强分支，训练时对 30% 官方训练样本做在线增强，内容含噪声、混响、电平变化、滤波、静音插入与变速变调，推理做分数层融合后用固定阈值判定。其中 GFCC 分支用于补充倒谱域细节，与自监督表示搭配可兼顾内容表征与通道变化，分数融合一步把多路分数汇成单一分数。

ThreeTO 用 3 个分支的 XLSR 与 AASIST 集成，第一分支融合第 3、11、24 层并以 GRKAN 模块替换原输入投影，第二分支与第三分支经交叉注意力引入 CQCC 频域特征，第三分支另加编解码往返与仅对假样本小概率回放模拟，最终做加权对数几率融合。其中 CQCC 属频域倒谱补充，与自监督表示搭配可兼顾生成痕迹与通道变化，交叉注意力一步实现跨特征加权选取，新增作用在于强化高频失配下的判别依据。

#### 次赛道路由分流与统一融合

推理均为前向执行，无自回归生成与扩散反向采样，前瞻窗口与缓存等流式细节原文未披露，WaveShield 对子系统对数几率平均后用固定阈值判定，Fosafer 做分数层融合后用固定阈值判定，sonomsl 对 4.04 秒滑窗的每窗对数几率做中值池化再经逻辑回归融合，ThreeTO 做三分支加权对数几率融合，Track 2 中 starfire 用冻结 BEATs 路由器先判四类音频再选分支检测器并用类别专用阈值，orange9 则把双前端表示加权拼接后统一分类，路由是先分流再判定，融合是多分支分数合并，两者分工不同，原文未披露延迟、RTF 与显存开销，也未给出阈值比较符与相等时归属。

starfire 用冻结 BEATs 做四类音频路由，语音分支用 XLSR 加 AASIST，非语音分支用 EAT-large 加 AASIST 并按音乐与声音偏置组织数据，判定用类别专用阈值加保守多裁剪汇合。orange9 把 EAT-large 与 XLSR 隐层以可学习权重加权拼接，经 SwiGLU 与多头注意力汇合后统一分类，另设语音路由与类型分类辅助头。ThreeTO 的 MEDS 融合 XLSR 第 3、11、24 层与 BEATs 第 3、6、9 层，用四专一统共 5 个 AASIST 分支判定，Fosafer 另加场景分类器做场景专用阈值，KETI-KU 仅用单个 W2V-BERT 2.0 加 AASIST 并以开发集阈值判定。双前端搭配兼顾语音内容与通用音频纹理，路由先分流可减少类型混淆，统一融合则保留跨类型共享痕迹，场景专用阈值一步把场景预测转为判定偏置，新增作用在于平衡四类音频的误判代价。所给材料未见附录。

### 排行榜实测：在进度集与最终评测集上的宏平均分数与代价

评测协议上，两条赛道均在封闭条件下比较，训练与开发数据限定，进度集按评测分布抽取，最终排序只看最终评测集上的 Macro-F1（宏平均 F1 分数），方向为越高越好，Track 1 考察未见生成器与真实声学通道扰动下的语音真假判定，Track 2 考察类型未知时四类音频的统一真假判定，两赛道任务不同，分数不可跨赛道比较高低，公平性前提还包括生成器未见、说话人池不重叠与扰动后标签不变，原文未报告方差、置信区间与失效案例，也未做人工听测，未用 UTMOS、DNSMOS 等神经代理分数，Macro-F1 高低不代表听感判断。

Track 1 最终评测中，WaveShield 的 w2vBERT2.0-AASIST 集成以 90.71% 居首，其进度集分数为 84.54%，Fosafer 的 ssl_gfcc_multiscale_ensemble 以 86.67% 列第二，其进度集分数为 85.31%，sonomsl 以 86.25% 列第三，其进度集分数为 86.63%，ThreeTO 的 atadd_track1_xlsr_aasist_ensemble 以 83.79% 列第四，其进度集分数为 83.61%，NKU-HLT 的 EnvRobust-XLSR-AASIST 以 83.68% 列第五，其进度集分数为 84.20%，子系统数分别为 3 个、4 个、3 个、3 个与 1 个，多子系统集成整体占优。

Track 2 最终评测中，starfire 的 starfire_track2_audio_type_routed_ensemble 以 96.10% 居首，其进度集分数为 96.28%，orange9 的 E2E-ATADD 以 95.58% 列第二，其进度集分数为 95.13%，ThreeTO 的 MEDS 以 93.95% 列第三，其进度集分数为 93.76%，Fosafer 的 ssl_gfcc_scene_adaptive_ensemble 以 91.62% 列第四，其进度集分数为 91.61%，KETI-KU 的 Wav2Vec2-BERT-AASIST 以 91.10% 列第五，其进度集分数为 91.31%，子系统数分别为 4 个、4 个、3 个、5 个与 1 个，单系统在两赛道均未夺冠，类型路由与多分支集成在异构任务中占优，但也带来训练与推理开销。

跨行看，共性收益来自大规模自监督表示、噪声混响编解码扰动与回放模拟等增强、多裁剪推理与结构化融合或路由，代价是子系统增多与阈值调校复杂化，例外是 sonomsl 与 NKU-HLT 等进度集分数高于最终评测集，而 Fosafer 等最终评测集高于进度集，说明进度集仅占评测分布的一部分，单点高低不决定最终排序，原文未按生成器、扰动与音频类型给出细分，也未报告显著性与未评测范围，若只看总分，容易忽视某一类型或某一扰动下的短板，Track 1 整体分数低于 Track 2，但因任务不同不可理解为同一能力的退化。

### 适用边界、部署差距与复现需要遵守的封闭条件

本挑战假设信号失真与回放不改变真假标签，Track 2 测试时不提供音频类型标签，训练集与开发集在需要参考说话人的语音转换与单样本语音合成任务中共用参考说话人池而评测集另用不同说话人池，评测伪造方法在训练时均未见过，这些设定使结论只在分布偏移受控时成立，若实际中出现全新录音链路或未覆盖的语言与音乐风格，表现可能偏离排行榜，此处说话人区分仅指克隆时参考说话人与源说话人是否为同一人，不涉及多人对话中谁在何时说话的标注问题，且少量计数差异已说明质量筛选会影响样本量。

评测真实语音覆盖多设备自采录音与公开语音，Track 1 真实语音包括内部多设备录音与 3D-speaker、EchoFake 非回放样本及公开语音，部分真实样本叠加变速、音量、重采样及其组合，伪造语音覆盖主流合成范式并叠加相应变换，Track 2 在语音上去掉扰动与回放以突出跨类型比较，环境声与音乐引入域外真实样本以检验泛化，歌声划分非重叠歌手以避免身份泄露，上述组合决定了结论的适用边界。

#### 总分之外的不均衡与开销权衡

Track 1 在未见生成器、真实设备、声学环境与扰动组合下仍具挑战，Track 2 总分可能掩盖四类音频之间的不均衡，环境声、歌声与音乐的伪造痕迹不同，总体平均可能拉平短板，原文明确未来应按生成器、扰动、音频类型与可复现细节给出更细分解，当前未提供按类型与扰动的细分、未报告方差与听众规模，也未做人工听测，Macro-F1 高不直接等同于实际应用中的误报与漏报代价，部署前需补做分条件评估。

从结果看，多子系统集成、广泛增强、多裁剪与路由融合有助于提升最终评测分数，但会增加训练与推理负担，单系统结构简单但在两赛道均未取得首名，路由分流依赖类型判断准确性，一旦分流错误会连带判错，统一融合则依赖加权与阈值校准，选型需结合算力与延迟预算权衡，原文未披露延迟、RTF（实时因子） 与显存等开销细节，也未给出参数量与因果流式与离线的对比。

#### 复现边界与封闭约束

复现需区分三件事，代码是否开源、权重是否提供下载、系统是否可直接运行，原文未披露代码与权重的公开状态，仅提到官方网站链接，所给材料未见附录，复现时只能使用官方训练集与开发集、允许范围内的信号级增强与可追溯通用预训练模型，不可使用外部伪造检测数据。

也不可针对进度集与评测集做适配，否则不再属于封闭比较，进度集占全部评测集的 20%，仅用于过程中观察，最终比较以最终评测集为准，未来工作应补充可复现细节与细分报告，以避免把合并趋势误读为逐组结论，任何选型结论都应在同一划分与同一指标下核对后再做判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长与步长、通道数、码率、前瞻延迟与 RTF 等信号规格，仅说明涉及压缩、重采样、变速、变调、音量变化及其组合等扰动，未给出具体参数数值
- **训练与评测数据**：Track 1 训练集为 49,575 个片段，开发集为 49,734 个片段，进度集为 29,269 个片段，评测集为 146,346 个片段，Track 2 训练集为 146,781 个片段，开发集为 91,069 个片段，进度集为 45,875 个片段，评测集为 229,373 个片段，真语音含内部多设备录制与 AISHELL-3 等多语种来源，伪造覆盖语音合成与声码转换等，评测用未见生成方法，Track 2 另含四类音频及域外真实样本
- **算力与训练耗时**：原文未披露 GPU 或 TPU 型号数量、训练步数与耗时及推理硬件，仅描述系统结构、增强策略与融合方式，未给出整批耗时与单条时延的区分
- **核心超参数与配置**：原文未披露优化器、学习率与批大小等完整超参，仅披露 WaveShield 分阶段冻结并用 LoRA 再联合微调，损失用 AM-Softmax 加焦点损失，sonomsl 微调后六层并用域对抗与分组鲁棒优化，ThreeTO 融合第 3 层、第 11 层与第 24 层特征，另有 4.04 秒滑窗与 4 秒随机裁剪加五裁剪推理等，温度等缺值未给出
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐、显存或参数量等推理开销，仅说明多子系统对数几率平均、分数层融合、加权融合、中值池化、五裁剪推理与类别专用阈值等执行路径，未给出具体阈值数值、比较方向与相等时归属
- **开源产物与协议状态**：论文提到官方网站链接 <https://at-add.com>，该链接在本次检查中可达，但这仅证明链接可达，不证明代码与权重已公开，原文未披露代码开源状态、权重下载与可运行情况，所给材料未见可运行封装与说明文档覆盖情况
- **附录与补充材料要点**：所给材料未见附录，原文未提供补充实验、证明或超参表的附录要点

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：Track2 中 starfire 在 Progress 以 96.28% 与 Eval 以 96.10% 双划分均领先 orange9，显示类型路由在异构音频上有效。

- 核心优势：构建鲁棒语音与未知类型全类型双赛道封闭基准，覆盖多设备多环境真实采集、定量扰动、26 种未见生成器与跨类型 OOD 样本并隔离说话人泄漏。

- 核心优势：Track1 决赛 Eval 中 WaveShield 以 90.71% 领先 Fosafer 的 86.67% 为胜出项，但 Progress 榜首为 sonomsl 的 86.63% 而 WaveShield 仅 84.54% 为未胜出项。

- 主要短板：未按生成器、扰动类型与音频类型给出细分 breakdown 与统计显著性，且多系统多条件同变仅能报告联合差异。

- 主要短板：论文未提及自有代码仓库与模型权重发布，仅引用外部预训练前端，官网链接虽验证可达但未确认资源开放。

- 主要短板：优胜系统多为多子系统集成并依赖多裁剪推理，原文未报告 RTF 显存或延迟实测，无部署实测支撑。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
