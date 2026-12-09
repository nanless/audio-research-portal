---
title: "ToolDF: Tool-Integrated Reasoning for Mixed-Authenticity Audio Deepfake Detection"
date: 2026-12-01
draft: false
description: "针对同一音频内真伪线索共存的混合真伪检测问题，ToolDF 以音频大模型为调度器按需分离与路由领域专家并按早失败规则汇总，在复合类型上以复合平均 81.89% 超过固定流程 14.39 个百分点与最强一体模型 3.72 个百分点，代价是依赖外部工具可靠性与合成基准的真实性差距。"
tags: ["基准测试", "LoRA", "工具增强与约束解码", "音频深度伪造检测"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "混合真伪音频检测：按需调用专家并定位证据的 ToolDF"
paper_digest_original_title: "ToolDF: Tool-Integrated Reasoning for Mixed-Authenticity Audio Deepfake Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.842"
paper_digest_workbench_source_sha256: "ff3e1ddd7960b7b34eb232f159fe95f158728149892f8f2d84bffdc5e49ad4f9"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.842/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.842.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对同一音频内真伪线索共存的混合真伪检测问题，ToolDF 以音频大模型为调度器按需分离与路由领域专家并按早失败规则汇总，在复合类型上以复合平均 81.89% 超过固定流程 14.39 个百分点与最强一体模型 3.72 个百分点，代价是依赖外部工具可靠性与合成基准的真实性差距。"
paper_digest_reader_sections: [{"heading":"同一段音频里真假线索并存为何让整段二分类失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把音频大模型从直接判真伪改为按需调度专家的四阶段流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"理解规划执行汇总如何形成可解析的证据链","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"只训练调度器适配器而冻结基座与外部工具的监督方式","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"联合训练下复合类型增益与定位稳定性的成立前提","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"依赖外部工具与合成拼接带来的边界与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Multi-Modal Research Center, KETI, South Korea","Department of Artificial Intelligence, Korea University, South Korea"],"name":"Taewoo Kim"},{"affiliations":["Multi-Modal Research Center, KETI, South Korea"],"name":"Young Han Lee"},{"affiliations":["Digital Analysis Section, National Forensic Service, South Korea"],"name":"Nam IN Park"},{"affiliations":["Department of Artificial Intelligence, Korea University, South Korea"],"name":"Chanwoo Kim"}]
paper_digest_abstract_sha256: "d44496c94a57cfe6c7e836b29fe7c40548d0faf01d0dae459a9ab479b6b8766b"
paper_digest_sidecars: {"citation.bib":{"sha256":"5aec3b3550715ab30ebd75178e188d33d6414a2b1017a688d250acefd12574e6","url":"/audio-research-portal/client/papers/2026-12-01/conference-2026a26eee2b908a68a0a610/citation.bib"},"citation.json":{"sha256":"2f0feeb1b89687ac62d37241b9f633677777ac4a5eead3630143b6f18beae3d3","url":"/audio-research-portal/client/papers/2026-12-01/conference-2026a26eee2b908a68a0a610/citation.json"},"citation.ris":{"sha256":"3873ec5c349414a64e3ed155e19e75f1b0bc447ee0f69c19304cb80e5126c27d","url":"/audio-research-portal/client/papers/2026-12-01/conference-2026a26eee2b908a68a0a610/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4e604ac2c63760ce4bcc7696b94075f61e28bd011fd1e13e189ec421ed5e361d","url":"/audio-research-portal/client/papers/2026-12-01/conference-2026a26eee2b908a68a0a610/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.842"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.842"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.842"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.842/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.842.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "88eaabcbc85e35e6adcea91e7235235941c64db325893d4fc8cdf063ecb0e21d"
paper_digest_api_reader_plan_sha256: "9918e333910eebac69d9979380d05c414a4a4daa75be287f0007275957115c0e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5c2431cb798066633d1590c0f651d93d70637cc5f7eab83dcc759f44a319e3b1"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e7e580079f3d11ddf8c118a66d287aa698d6b5141a72eceb1d018c879eec64c3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bc512c4ef04f7480eba8d988f63771c60bcb698cc6951e1a44f5dcdf31c539d4"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "edb9c4045568adbee1d34a21dc302d60c1f956ecbc4ade847e0530fc234cd43c"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 混合真伪音频检测：按需调用专家并定位证据的 ToolDF

> 英文题目：*ToolDF: Tool-Integrated Reasoning for Mixed-Authenticity Audio Deepfake Detection*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.842`
> DOI：`10.18653/v1/2026.findings-emnlp.842`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.842/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.842.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.4/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Taewoo Kim：Multi-Modal Research Center, KETI, South Korea；Department of Artificial Intelligence, Korea University, South Korea
- Young Han Lee：Multi-Modal Research Center, KETI, South Korea
- Nam IN Park：Digital Analysis Section, National Forensic Service, South Korea
- Chanwoo Kim：Department of Artificial Intelligence, Korea University, South Korea

## 📌 核心摘要

**问题与瓶颈：** 常规音频深度伪造检测把整段音频判为真或假，默认单一声学域主导。实际篡改音频常呈现混合真实性，同一输入内并存真假线索，涵盖语音与歌声的时间过渡、前背景声源重叠及二者混合。论文把每段输入建模为多个成分集合，每个成分带有内容类型、支撑区域与真假标签，整段遵循任一成分为假则判假的早失规则。单域专家在域外成分下不可靠，整段分类器易漏检局部篡改，固定先分离再检测管线会在无需分离时引入伪影，直接用音频大语言模型作整体分类则缺乏可解释证据。

**核心思路与方法架构：** 与最接近的固定管线相比，ToolDF 的增量是把音频大语言模型从直接分类器改为编排器，按输入结构自适应决定是否分离与调用何种专家。给定一段音频，编排器先生成结构化音频理解块，列出语音、歌声、音乐与环境声成分及其起止时间或声源归属。再生成条件规划块，若人声与背景重叠则先调用 Demucs v4 分离为人声与背景流，否则直接在原时间段上路由。随后按内容类型调用四个 XLSR-AASIST 领域专家，返回二值预测与 0 到 1 之间的置信分数作为工具观测。编排器基于 Qwen2.5-Omni-3B 并以 LoRA 微调，仅对理解、规划、工具调用、证据描述与最终答案标记优化监督微调目标，聚合时任一专家判假则整段判假。

**关键实验与核心代价：** 在包含时间过渡 C1、声重叠 C2 与混合 C3 的混合真实性基准上，以宏平均 F1 为指标，联合训练下 ToolDF 复合平均达 81.89%，高于最强单体基线 XLSR-AASIST 的 78.17% 与固定管线的 67.50%，论文报告分别高出 3.72 与 14.39 个百分点。分项上 C1 为 91.21%，C2 为 77.66%，C3 为 76.81%，其中 C2 略低于固定管线的 78.55%，但 C1 与 C3 明显占优，单类型平均为 86.54%，复合平均与预言机路由版本 82.85% 的差距仅 0.96 个百分点。消融显示去掉规划阶段严格 F1 跌幅最大，C1、C2、C3 分别降至 44.08%、20.87% 与 34.33%，去掉音频理解与去掉描述也大幅降低解析率与分数，去掉描述时 C2 解析率降至 23.69%。细粒度定位按 DCASE 段级与事件级 F1 评估，复合设置事件级宏平均在 C1 达 94.24%，C3 为 87.62%，表明可定位时间区域与声源证据。代价方面自适应分离避免了不必要伪影，但论文未报告推理时延、实时因子或显存开销等部署成本。

**适用边界与深读导览：** 结论依赖外部的分离开关与领域专家可靠性，误差会向上传播，且基准由公开单域语料按规则拼接而成，分布与编辑复杂性不及真实对抗篡改。评估未包含 PartialSpoof 等单话语内局部伪造基准，也未做人工可解释性打分，代码与数据集已公开，可对照工具执行轨迹核查证据。需深究早失聚合公式、监督轨迹构造与阈值选择可查阅下方方法概述与细节详述对应段落，消融与定位数值见实验结果表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/rlataewoo/tooldf> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一段音频里真假线索并存为何让整段二分类失效

传统音频伪造检测常把一段音频看作单一领域整体，只输出真或伪一个标签。这种设定在语音、歌声、音乐与环境声各自独立评测时推动了模型进步，但一旦真伪线索在时间转场与声源重叠中同时出现，整体标签就无法说明伪造证据位于何处。论文把这类输入称为混合真伪，要求系统同时完成整段判定与成分级定位。

为此论文给出形式化定义。输入音频记为 \(x\)，其成分集合包含多个异构成分，每个成分带有内容类型、支撑区域与成分标签。类型取自语音、歌声、音乐与环境声 4 类，时间局部成分以起始与结束时间表示，重叠成分以混合中的声源区域表示。整段标签遵循早失败规则，只要存在一个成分为伪则整段为伪，常规单域问题只是成分数量为一且铺满全段的特例。

已有路线在该设定下各有具体瓶颈。领域专用检测器在遇到域外声源时会不可靠，整段分类器容易漏掉局部篡改。对所有输入都做分离的固定流程会在无需分离的单源信号上引入伪影，而只在语音域内做自适应分离的框架又无法处理歌声、音乐与环境背景中的合成成分。直接把音频大模型当作整体分类器使用，则无法利用专用检测器，也难以揭示支持预测的证据，因而需要按结构调度工具的框架。能否分离应按输入结构决定，而不是对所有输入采用同一固定步骤。

评测口径也随之改变。论文用宏平均 F1 作为整段指标，对真伪两类分别计算再平均，避免多数类主导评价。单类型评测沿用各语料官方划分，音乐真样本因部分原始文件缺失而单独处理以防止配对泄漏。复合类型分为第一类时间转场、第二类声学重叠与第三类两者叠加的混合，分别考验时序定位、声源分离与两者兼顾的聚合能力。

教学例子可设一段 8.5 秒音频，前段为真实语音，后段为合成歌声并叠加真实背景音，理想系统应输出整段为伪并指出歌声段为证据。在此搭配中，混合真伪界定任务目标，结构化推理轨迹承担分工调度，领域专家检测器提供成分证据。三者搭配的原因在于单一整体分类无法同时解决定位与跨域问题，而新增作用是把整段结论锚定到时间与声源上，使判定过程可追溯。

### 把音频大模型从直接判真伪改为按需调度专家的四阶段流程

与最近的固定分离流程和一体分类器相比，ToolDF 的实质增量不在更换更强的单一分类器，而在改变分工。音频大模型不再直接输出真伪，而是作为调度器负责理解声场景、规划工具调用、执行领域专家并汇总证据。保留的是各领域 XLSR-AASIST 专家的判别能力，替换的是固定分离与整段直判，是否分离、何时分离、调用哪一个专家都由输入结构决定。原文未披露采样率、帧长与步长、码率与特征维度，因此无法逐层列出张量形状与帧率变化。

下图是理解全文流水线的总览，建议沿从左到右的箭头阅读。左侧为 4 类输入示例，中部为调度器内部 4 个阶段，右侧为最终判定与可读证据，颜色与方框区分语音、歌声、音乐与环境声等不同分支，汇合点在证据汇总与早失败规则处，阅读时先看输入结构再看分支如何汇合。

[![原论文 Figure 1：Overview of the ToolDF framework for mixed-authenticity audio deepfake detection.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4d2ede5cfa74/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/4d2ede5cfa74/figure-1.png)

*论文图 1：ToolDF 四阶段调度示意：输入类型、理解发现、规划路由、执行汇总与早失败判定（原论文 Figure 1）。*

图中左侧输入均为 0 秒至 15 秒波形，分别为语音转歌声、语音加音乐、歌声加环境声、转场再加音乐 4 种情形。中间第一列给出示例发现，如 0 秒至 8 秒女声语音与 8 秒至 15 秒男声歌声及全程音乐，第二列在检测到重叠时先规划分离器，第三列分别调用语音、歌声与音乐检测器并给出 0.7、0.8 与 0.1 的真实度分数，第四列按任一成分为伪则整段为伪汇总。该图说明自适应只在结构需要时分离，而不是对所有输入分离。

以 1 秒教学片段为例，流程可理解为先做结构分析再做条件执行。调度器先输出结构化理解块，列出成分类型与时间或声源支撑区域。若判断人声与背景在时间上重叠，则先调用 Demucs v4 得到人声与背景两路波形，否则跳过分离以避免伪影。随后将各段送往对应专家，每个专家返回二值预测与 0 至 1 之间的置信度，最后按早失败规则得到整段结论。原文未给出各模块间张量维度与帧率，复述时应明确这是逻辑流而非逐维形状追踪。

### 理解规划执行汇总如何形成可解析的证据链

#### 声场景理解与条件规划

第一阶段为音频理解。调度器生成结构化理解块，枚举成分集合并标注类型与支撑区域，作用是把后续工具选择建立在显式结构上，而非隐式猜测。第二阶段为规划，生成规划块。若存在人声与背景重叠则优先调用分离器，再把分离后成分按类型映射到语音、歌声、音乐与环境声专家。论文中的 8.5 秒执行轨迹是贯穿例子，理解块标出 0.63 秒至 2.34 秒女声语音、2.43 秒至 8.37 秒男声歌声与 0.0 秒至 8.5 秒连续背景音，规划明确先分离再分 3 路调用专家。

#### 局部执行与证据汇总

第三阶段为工具执行。每次调用指明工具名与分析区间或分离声源，例如对分离后人声的 0.63 秒至 2.34 秒调用语音专家，对 2.43 秒至 8.37 秒调用歌声专家，对分离后背景的 0.0 秒至 8.5 秒调用环境声专家。工具返回成分级预测与置信度，示例中分别为真 0.99、伪 0.29 与真 0.95，分数越高表示越倾向于真实，低分对应伪造证据所在。

第四阶段为证据汇总，调度器在描述块中逐条总结各工具预测与分数，再在答案标签中只输出真或伪一个词，任一成分为伪则整段为伪，否则为真。该设计的直觉是把定位误差与判定误差解耦，理解与规划错误会导致路由错误，专家错误会导致证据错误，汇总规则本身是确定性的。因此可读轨迹不仅是解释，也是调试依据，能够看出是时间边界找错、是否误触发分离，还是某个专家置信度不可靠。

原文未披露音频采样率与专家输入窗长，故无法给出每帧特征维度的精确推导，教学时应说明这一缺失而不是编造典型参数。4 个阶段通过带标签的文本块衔接，工具观测作为上下文插入轨迹，既保证格式可解析，也为后续监督训练提供中间 supervision 的落点，使每一步都有据可查。

### 只训练调度器适配器而冻结基座与外部工具的监督方式

混合真伪任务把输入音频记为 \(x\)，其内部可能包含多个异质成分，记为集合 \(C(x)\)。每个成分带有内容类型、支撑区域与成分级真伪标签，类型取自语音、歌声、音乐与环境声 4 类，支撑区域在时间可定位时用起始与结束时刻表示，在声源混合时表示声源在混合中的区域。片段级标签遵循早失败规则，只要任一成分为伪造则整段判为伪造，仅当全部成分为真实才判为真实。传统单域检测是其特例，即成分数量为一且铺满整段。这一定义把检测与定位统一起来，要求系统同时给出片段结论与支撑结论的成分证据。

#### 音频结构解析与调用规划

调度器首先生成结构化音频理解块，概括输入的声学构成。该块列出识别到的成分集合及其类型与支撑区域，例如区分前后相继的人声段与贯穿全程的背景声，并用时间戳标出各段起止。这一环节不直接判定真伪，而是把混杂场景显式化，为后续选择专家提供依据。若缺少这一步，模型只能凭整段印象调用工具，容易把跨域干扰误作伪造线索，也难以说明结论来自哪一段或哪一路声源。理解块的监督来自真值成分标注，训练时要求模型复现区域与类型的结构化描述。

在成分集合给定后，调度器在规划块中给出条件化调用序列。规划按类型把各成分映射到对应专家，并在人声与背景在时间上重叠时优先调用声源分离，将混合拆为人声流与背景流再分别检测。若输入为前后拼接的时间转场且无重叠，则跳过分离，直接对各时间段调用相应专家。这种按需分离避免了对无需分离的单源信号引入伪影，也避免了对重叠信号漏做分离而导致的域外干扰。规划块同样接受监督，使模型学会何种结构对应何种调用组合，系统提示也约束其必须借助工具判定，不得自行臆断或编造工具结果。

#### 局部执行与证据汇总

执行阶段按规划发出结构化工具调用，每次调用指明工具名与作用区域，例如对某一时间区间的人声流调用语音伪造检测专家，对另一区间调用歌声专家，对全程背景调用环境声或音乐专家。外部工具返回该成分的二值预测与 0 到 1 之间的归一化置信度，并作为观测插回轨迹，供后续生成使用。专家阈值按各自开发集等错误率确定，4 类专家均为 XLSR-AASIST，各自在其单类型域数据上训练，并另训分离感知变体以适应分离后输入与潜在伪影。为避免转场处信息丢失，专家训练时使用全时长音频并在批内动态重复至最长序列。

收到全部工具观测后，调度器在描述块中逐项汇总各成分的预测与分数，再按早失败规则导出片段级判定并写入应答标签。只要任一成分预测为伪造，最终判定即为伪造，否则为真实。描述块使结论可追溯到具体时间段与声源，例如哪一段语音判为真实、哪一段歌声判为伪造及其分数。这种显式汇总既约束了大模型的自由发挥，也为复合场景提供了可核查的执行轨迹，是区别于整体二分类黑箱的关键。缺少描述环节时，重叠场景的格式合规率会明显下降，说明结构化汇总对稳定推理不可或缺。

#### 监督轨迹学习与实现配置

训练把完整推理表示为有序轨迹 \(o = \langle u, p, T, d, y \rangle\)，其中 \(u\) 为理解块，\(p\) 为规划，\(T\) 为调用与观测序列，\(d\) 为证据总结，\(y\) 为最终判定。轨迹构造利用真值支撑区域、类型与标签生成理解、规划与局部调用，观测则填入真值标签作为后续生成的条件上下文，总结与判定依早失败规则构造。优化时仅对调度器自身产生的词元计算损失，观测词元位置不计入梯度，目标为掩码对数似然之和。这种掩码使模型学习在给定真实观测下如何规划与汇总，而非记住观测本身。

基座采用 Qwen2.5-Omni-3B，保持冻结，仅在全部线性层插入低秩适配器，秩为 64，缩放系数为 16。训练数据共 428,648 条，覆盖单类型与复合类型，训练 3 轮，优化器为 AdamW，学习率为 1 × 10-5，权重衰减为 0.1，半精度并启用梯度检查点与 DeepSpeed ZeRO-2，最大序列长度为 4,096。硬件为 8 张 NVIDIA A40 GPU，每卡批量为 4 并累积 4 步，全局批量为 128。重叠混合使用 Demucs v4 得到人声与非人声流，推理时调度器按生成计划路由目标片段或分离声源。原文未披露各专家的参数量与单步延迟，部署成本只能定性讨论。

### 联合训练下复合类型增益与定位稳定性的成立前提

#### 联合训练下的主结果与公平性前提

评测分为仅用单类型训练与单类型加复合联合训练两种前提，指标均为宏平均 F1，数值越大越好。其中 C1 为语音与歌声的时间转接，C2 为前景人声与背景音乐或环境声的声学重叠，C3 为两者叠加的混合。仅用单类型训练时，最强一体模型单类型平均可达 86.57%，但复合平均跌至 57.83%，说明单域表现不能直接迁移到混合场景。主对比在联合训练下进行，ToolDF 与一体模型及固定流程使用相同的复合构造与宏平均口径，整段判定遵循任一部件为假则整段判假的规则。下表为精简汇总，原表表头注明数值为宏平均 F1 的百分比，数据格保留原文精度，本表仅汇总复合平均与关键分项，原文完整结果还包含单类型各域与全部 C1、C2、C3 列。

| 系统 | 复合平均 C-Avg.（宏平均 F1，%） | 分项 C1、C2、C3 与差距（宏平均 F1，%） |
| --- | --- | --- |
| ToolDF | 81.89 | C1 91.21，C3 76.81，与理想对照差距 0.96 |
| 固定流程 | 67.50 | C2 78.55，总体低 14.39 |
| ALLM4ADD | 65.04 | 联合训练下单类型强但复合类型回落 |

上表显示，在当前展示的复合平均列中，ToolDF 为 81.89%，固定流程为 67.50%，两者差值为 14.39 个百分点，论文同时报告 ToolDF 超过最强一体模型 3.72 个百分点。固定流程对所有输入先做分离，再把前景与背景送入各自专家并按同样规则汇总。需要同时看到未胜出项，固定流程在 C2 声学重叠上以 78.55% 略高于 ToolDF，这与其对所有输入强制分离有关，而强制分离在无需分离的 C1 与 C3 上反而引入伪影导致明显落后。ToolDF 按输入结构自适应决定是否分离，在时间转接与混合场景上分别取得 91.21% 与 76.81%，并通过显式工具执行轨迹给出部件级依据，而一体模型不提供这类显式依据。ToolDF 与使用真值路由的理想对照变体仅差 0.96 个百分点，说明调度器已接近理想路由。

#### 细粒度定位能力

除整段判定外，论文按声音事件检测常用口径报告段级与事件级 F1 的微平均与宏平均，用于检验模型能否同时给出时间区域与声源归属。该表只评估 ToolDF 自身定位稳定性，不包含一体模型与固定流程的同口径对照，数值均为百分比，越大越好，行覆盖语音、歌声、环境声、音乐与 C1、C2、C3。

| Type | Seg-F1mi. | Seg-F1ma. | Event-F1mi. | Event-F1ma. |
| --- | --- | --- | --- | --- |
| Speech | 97.76 | 98.18 | 93.42 | 93.64 |
| Singing | 95.58 | 97.74 | 95.19 | 97.19 |
| Sound | 99.95 | 99.97 | 99.92 | 99.96 |
| Music | 99.73 | 99.89 | 99.66 | 99.94 |
| C1 | 95.63 | 97.34 | 93.34 | 94.24 |
| C2 | 96.70 | 96.11 | 92.77 | 91.96 |
| C3 | 95.26 | 93.63 | 86.44 | 87.62 |

该定位表数值表明单类型定位接近饱和，环境声段级宏平均为 99.97%，音乐事件级宏平均为 99.94%，语音段级微平均为 97.76% 而事件级宏平均为 93.64%，歌声段级宏平均为 97.74% 而事件级宏平均为 97.19%。复合设置仍保持可用，C1 段级宏平均为 97.34% 而事件级宏平均为 94.24%，C2 段级微平均为 96.70% 而事件级宏平均为 91.96%，C3 段级微平均为 95.26% 而事件级宏平均为 87.62%。C3 明显低于单类型与 C1，反映时间分割与声源分离双重推理的难度。论文未报告方差、置信区间与人工听测规模，指标为模型自动评分而非人工听测，失效案例与未评测的真实对抗编辑条件需在局限中继续讨论。

### 依赖外部工具与合成拼接带来的边界与选型建议

论文明确的第一类边界是误差传播。最终性能受分离器与领域专家可靠性与覆盖范围约束，分离伪影或专家误分类会直接传导至整段结论。当输入包含训练未覆盖的声学类型时，即使路由正确，专家本身也可能不可靠。此时可读轨迹有助于定位是理解、规划还是专家环节出错，但不能自动纠正错误，这说明系统上限取决于底层工具的可靠性。

第二类边界来自基准构造方式。全部复合样本由公开单源语料拼接与叠加合成，第一类覆盖真真、真伪、伪真与伪伪组合，第二类按声源池大小自然形成不均衡分布，第三类在转场上再叠加全程背景。这种可控合成提供成分级标注，但时间拼接规则、背景全程激活假设与编辑伪影都比真实操纵媒体简单。论文也说明未纳入单句内局部篡改基准，后续可把局部篡改检测器作为新的语音专家接入。

训练与复现条件在正文与附录中交代较完整。调度器以 Qwen2.5-Omni-3B 为骨干并冻结基座，仅在全部线性层插入低秩适配器，秩为 64，缩放系数为 16。训练共使用 428,648 个样本，涵盖单类型与复合类型，训练 3 个轮次，优化器为自适应矩估计权重衰减变体，学习率为十万分之一，权重衰减为 0.1，采用脑浮点 16 位精度与梯度检查点策略，最大序列长度为 4096。计算硬件为 8 张 A40 显卡，每张显卡批量为 4，经 4 步累积后全局批量为 128。附录还给出单源标注、混合合成与提示词配置，使轨迹监督与评测划分可复现。

工具侧以混合变换器分离器处理重叠人声与背景混合，得到人声与非人声两路信号，再按内容类型路由至语音、歌声、音乐与环境声各自的专家检测器，并训练分离感知变体以应对分离伪影。各检测器阈值按开发集等错误率确定，推理时返回二值判定与 0 到 1 之间归一化置信度。在此搭配中，自适应分离负责解除重叠，领域专家检测负责跨域判定，证据聚合负责执行早失败规则。搭配的原因在于单一整体分类无法同时处理时序转场与声源重叠，而新增作用是把复合判定转化为可定位到时间与声源的证据链。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长与步长码率与通道数，分离与检测输入时长按附录拼接与叠加规则处理，人声保留局部支撑区间背景视为全时长激活，推理延迟与实时率原文未披露。
- **训练与评测数据**：训练 428,648 条，开发 203,597 条，评测 341,404 条，单类型覆盖语音歌声音乐环境声，复合类型覆盖 C1 时序转场 C2 声学重叠 C3 混合，音乐真假子集按 6 比 2 比 2 划分并将缺失真样本对应假样本归入评测集以防泄漏。
- **算力与训练耗时**：8 张 NVIDIA A40 GPU 上训练 3 轮，最大序列长度 4,096，每卡批量 4 并累积 4 步形成全局批量 128，采用半精度与梯度检查点并结合 DeepSpeed ZeRO-2 策略支撑监督轨迹长序列优化。
- **核心超参数与配置**：基座为 Qwen2.5-Omni-3B 并冻结基座参数，仅在全部线性层插入秩 64 缩放 16 的低秩适配器，优化器为 AdamW，学习率 1 × 10-5，权重衰减 0.1，各领域专家阈值按各自开发集等错误率确定。
- **推理速度与部署开销**：推理按调度轨迹先判断重叠再按需调用 Demucs v4 分离人声与背景并将对应时段送入各领域专家，阈值后二值预测与归一化置信度回填轨迹再按任一为假则整段为假聚合，原文未披露实时率延迟吞吐与显存占用故成本随调用链长度变化。
- **开源产物与协议状态**：论文正文给出仓库链接并说明数据集构建细节见附录，资源身份记录将其标为第三方提及，未确认作者侧发布状态，使用前需自行核对仓库版本许可与缺失样本处理及附录合成规则。
- **附录与补充材料要点**：附录给出单源内容类型支撑区间与真伪标注方法，语音歌声活性区间检测与音乐环境声全时长处理，字幕模型防泄漏提示词，C1 转场顺序与真伪组合配额，C2 前景背景叠加与支撑区间继承，C3 混合构建与评测集防泄漏重划分，以及调度器系统提示词原文。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.4/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.842`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.842/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.842.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.842`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：联合训练下复合平均81.89%超最强单体3.72个百分点且距预言机仅0.96点，C1与C3优势明确可核对。

- 核心优势：以早失规则形式化多成分混合真实性并设计理解-规划-调用-聚合四阶段自适应编排与监督轨迹目标。

- 核心优势：构建97万级混合基准含37.99万复合样本并对FakeMusicCaps按基名重划分防背景泄漏。

- 主要短板：依赖外部份离与领域专家致误差向上传播，基准为规则拼接且未纳入PartialSpoof局部伪造验证。

- 主要短板：未报告推理时延实时因子或显存开销，多专家串行开销与失败回退未评估，缺工程实测。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
