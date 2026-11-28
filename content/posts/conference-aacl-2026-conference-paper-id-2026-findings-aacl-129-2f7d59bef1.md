---
title: "EXAM2: ̲Extending ̲Audio Understanding in ̲Multilingual and ̲Multimodal Analysis"
date: 2026-11-28
draft: false
description: "针对纯音频英语评测难以检验场景相关理解的问题，EXAM2 以 5,667 道单选题统一六种语言与图像选项，Gemma3n-EXAM2 在原始音频加图像条件下以平均 61.24% 居该条件下开源最高，代价是声音子域仍低于级联文本的 67.12% 且未评估效率与更广语系。"
tags: ["基准测试", "LoRA", "音频问答", "音视频问答"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多语言多模态音频理解基准 EXAM2 的构建与轻量融合验证"
paper_digest_original_title: "EXAM2: ̲Extending ̲Audio Understanding in ̲Multilingual and ̲Multimodal Analysis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.129"
paper_digest_workbench_source_sha256: "90f700bb2bd1ee1a5281363ef612eb5ffdc1a87b47a6f8d20be2fe68fbb99dac"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-aacl.129/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-aacl.129.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频问答"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对纯音频英语评测难以检验场景相关理解的问题，EXAM2 以 5,667 道单选题统一六种语言与图像选项，Gemma3n-EXAM2 在原始音频加图像条件下以平均 61.24% 居该条件下开源最高，代价是声音子域仍低于级联文本的 67.12% 且未评估效率与更广语系。"
paper_digest_reader_sections: [{"heading":"纯音频英语评测为何难以检验场景相关的音频理解","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"EXAM2 如何把六种语言与图像选项统一到同一选择框架","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"七步构建流程如何保证图像与译文质量","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"Gemma3n-EXAM2 如何组织多模态输入与多语言均匀微调","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多语言多模态评测显示何种优势与未胜出项","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态语言与图像质量各自带来多大变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"在何种前提下复现与选型才成立","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Munich, Germany"],"name":"Jiawen Wang"},{"affiliations":["School of Artiﬁcial Intelligence, The Chinese University of Hong Kong, Shenzhen, China"],"name":"Xiaoxue Gao"},{"affiliations":["Kyoto University, Japan"],"name":"Zi Haur Pang"},{"affiliations":["A*STAR, Singapore"],"name":"Nancy F. Chen"}]
paper_digest_abstract_sha256: "ee7447175556c595ddcaf38a6159a8fea666a1dce4de78b8764cae23dce29727"
paper_digest_sidecars: {"citation.bib":{"sha256":"0c57ed74ffce73272d606fa148e64c79850fc7cd145cb9a44c633b3b4da55731","url":"/audio-research-portal/client/papers/2026-11-28/conference-2f7d59bef1e80a083c16f1b0/citation.bib"},"citation.json":{"sha256":"7139deba1deea14686cd9ae43fa30b37e2356f908b5583f8c2b95927fc87e782","url":"/audio-research-portal/client/papers/2026-11-28/conference-2f7d59bef1e80a083c16f1b0/citation.json"},"citation.ris":{"sha256":"b10d8c7cb725d47ca18fe037e19fade24590c08d96d145716571f3b72fc04057","url":"/audio-research-portal/client/papers/2026-11-28/conference-2f7d59bef1e80a083c16f1b0/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2de219ff20eddf3eea88f383f1b7782626b8a0cbda581c60238077ba4cc12ce3","url":"/audio-research-portal/client/papers/2026-11-28/conference-2f7d59bef1e80a083c16f1b0/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.129"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.findings-aacl.129"
paper_digest_conference_doi: "10.18653/v1/2026.findings-aacl.129"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-aacl.129/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-aacl.129.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0926f3033f0257ff9e78960cedafc6f958ee78ac9c38a40d8d571e42a0b690b5"
paper_digest_api_reader_plan_sha256: "4c8dea60cc5f4fa6a496b65b511196d8318a949349f06c919e7698e2b1a142ea"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "37ff22d44ab8166be597952975c9ed5149785194b3380b85e4ace7666e985fc0"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "55a4a661dd9f8582559b0b2b0c035b4acdb217ad604784550b8a8c432b6b632a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "72a9e6a0187d71c086d1df63a7e2014f8e7309f7c6df439cb9f6c2f6f552e522"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f375353dd8ffaf70b4dc523d549ed9b7419b543b4c41ef0eebb2250a69d39519"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"}]
paper_digest_primary_method: "LoRA"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 多语言多模态音频理解基准 EXAM2 的构建与轻量融合验证

> 英文题目：*EXAM2: Extending Audio Understanding in Multilingual and Multimodal Analysis*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.129`
> DOI：`10.18653/v1/2026.findings-aacl.129`
> Track：Findings of AACL 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.129/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.129.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 6.1/10 | 清晰度 5.4/10 | 影响力 7.3/10 | 开源 10.0/10 | 可复现 6.0/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Jiawen Wang：University of Munich, Germany
- Xiaoxue Gao：School of Artiﬁcial Intelligence, The Chinese University of Hong Kong, Shenzhen, China
- Zi Haur Pang：Kyoto University, Japan
- Nancy F. Chen：A*STAR, Singapore

## 📌 核心摘要

**问题与瓶颈：** 现有大型音频语言模型评测多局限于英语单音频模态，输入为原始波形，输出为单项选择答案，缺乏对混合音频与视觉场景的联合考量。这种设定无法刻画面向场景的听觉推理，因为相同歌词俚语在不同语言文化中含义不同，而含混的环境声事件需要视觉上下文才能消歧声源身份、活动与意图。论文指出跨模态缺失与语言覆盖不足是制约音频智能泛化评估的根本瓶颈。

**核心思路与方法架构：** 与基座 Gemma3n-E4B 相比，核心直觉是保留统一 Transformer 主干与跨模态自注意力对齐，仅以全语言均匀抽样的低秩适配完成多语言多模态适配。以平均时长为 12.9 秒的原始波形为例，波形重采样至 16 kHz 并转为频谱图，经音频编码器映射为软音频词元，每个选项对应图像编码为图像块嵌入，再与问题及选项文本词元拼接为统一序列输入语言模型主干，跨模态对齐完全由自注意力学习，无额外融合层。训练时冻结主干参数，仅更新注意力与前馈层中的低秩矩阵，每个训练样本每轮从 EN、DE、ES、JA、MS 和 ZH 中均匀抽取 1 种语言渲染文本，并以答案序号为目标计算交叉熵损失，推理时沿用相同提示词作零样本选择。

**关键实验与核心代价：** 在包含 998 道试题的 EXAM2-test 上，以准确率为指标比较六语言平均表现，多模态音频加图像为 61.22%，高于仅音频的 60.05%，大幅超过仅图像的 41.23%，其中环境声在各语言下均从视觉接地中系统性获益。为分离多语言监督收益，同表德语测试下全语言训练的音频加图像为 63.0%，高于仅英语训练的 47.8%，原文另报告德语语音域提升 26.43%，全语言语音平均增益 22.32%，声音与音乐全局提升分别为 11.91% 与 13.15%。消融显示语音理解在仅音频下最强，级联文本加图像的独立处理反而引入表征竞争与视觉混淆，表现为声音与音乐子任务回落，凸显紧耦合对齐的必要性。训练代价为 4 张 NVIDIA A40 GPU 上的监督微调，人工校验将 25.05% 的生成图像替换为真实截图，原文未披露推理时延、吞吐或部署成本。

**适用边界与深读导览：** 结论成立前提为多项选择式音视频问答、六种欧洲与亚洲语言及人工校验后的视觉选项，不覆盖开放问答、非洲语系、纯生成图像未校验场景与实时部署约束。西方语言德语、英语和西班牙语在多数模型族中系统性高于日语与中文，声音与音乐子任务的东西方差距尤为明显。需深究融合序列与损失形式可查阅方法概述和架构中的公式说明，需核对跨语言与跨模态细节可查阅实验结果中的主表与消融表。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/werywjw/EXAM-2> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

- 模型相关资源：<https://github.com/werywjw/EXAM-2> — 链接可访问（HTTP 200）；许可证：MIT

- 数据相关资源：<https://github.com/werywjw/EXAM-2> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 纯音频英语评测为何难以检验场景相关的音频理解

#### 现实场景中的双重瓶颈

近期大型音频语言模型在语音、声音与音乐理解上取得明显进展，评测多采用单选题形式检验模型在不同场景下对音频内容的解释与推理能力。已有基准如 AudioBench、MMAU 与 MMAR 覆盖了多音频领域，却仍以纯音频输入与英语问答为中心，很少考察异质音频来源与视觉场景之间的相互作用，难以系统回答模型能否在多样视觉场景中泛化。级联系统先转写再推理，多模态大语言模型虽能处理图像，却缺少统一的听觉与视觉联合评测。

跨模态缺失构成第一个瓶颈。现实听觉推理常依赖场景信息，例如模糊的声事件需要结合人物活动或场所来判断声源身份与意图，而既有音频理解基准大多不提供与选项对应的图像表示。MMAR 虽涉及混合音频，仍缺少视觉对应，纯视觉基准则完全不含语音与声音输入，两种路线各自缺失一侧模态，无法评价声学线索与场景语义线索的互补作用，东部语言的非语音任务落差尤其明显。

#### 基准构成与统一任务形式

语言覆盖不足构成第二个瓶颈。音频内容的语义解释常与语言文化交织，同一歌词俚语在不同语言中可能含义不同，而既有基准多为英语中心问答，忽视模型在语言切换时保持任务意图的能力。面向纯文本的多语言基准无法评价听觉输入，MMAR 仅提供极少多语言音频且缺少多语言问答对，难以衡量听觉理解在德语、西班牙语、日语、马来语与中文间的迁移与落差，西方语言长期占有优势。

为此，论文把任务形式化为多模态单选题。每个样本为元组 \(a\)、\(V\)、\(q\)、\(C\) 与 \(y^{\ast}\)，其中 \(a\) 为原始音频波形，\(V\) 为与每个候选答案一一对应的图像集合，\(q\) 为自然语言问题，\(C\) 为候选答案集合，\(y^{\ast}\) 为正确答案。模型须联合音频与图像推理出正确序号，评价指标为选择准确率，方向为越高越好，这一定义把多语言推理、语义对应与跨模态理解统一到同一选择框架。

基准总量与语言覆盖方面，论文报告共 5,667 道音频问题、22,614 张视觉选项图像与 135,684 条多语言实例，覆盖英语、德语、西班牙语、日语、马来语与中文 6 种语言。音频平均时长 12.9 秒，问题平均长度 10.7 词，选项平均长度 3.2 词。测试集含 998 道问题与 3,938 张视觉选项且 3 类分布为 333:333:332，训练集含 4,669 道问题与 18,676 张视觉选项且 4 类分布为 396:3737:243:293，总量分布为 729:4070:575:293，声音类数量最多。

数据来源与质量控制方面，来源选择汇集测试迷你集、混合推理集、描述集与单选集并保留共享许可基础，质量核查由作者人工检查并剔除 2 道不合格音乐样本与重复选项，丢弃 129 条失效链接后保留有效音频。小规模子集采用稳定扩散生成图像，大规模描述训练部分采用图像生成模型，25.05% 含糊图像被替换为真实截图。翻译由大语言模型完成 5 种语言转换，人工修改率分别为 3.01%、2.30%、2.81%、1.10% 与 5.31%，一致性系数达 0.9830。

### EXAM2 如何把六种语言与图像选项统一到同一选择框架

#### 总体设计与示例形态

理解 EXAM2 的关键是先看清一个完整样本如何同时承载听觉与视觉信息。下例以 2 人对话关系判断为问题，原始英语提供 4 个文本选项，每个选项配一张场景图像，下方再以 5 种语言复述同一问题与选项。沿从上到下的顺序阅读，可把握音频、图像与多语言文本三者在一次判断中的具体位置与对应关系，为后续统计口径打下基础。

[![原论文 Figure 1：Overview of a multimodal and multilingual example from our EXAM2 Benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/105531a39e72/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/105531a39e72/figure-1.png)

*论文图 1：同一语音问题的多模态多语言示例：四张场景图像对应四个选项并配五种译文（原论文 Figure 1）。*

图面顶部灰框给出原始英语问题与 4 个文本选项，右侧喇叭图标表示对应音频输入。中部 4 张照片分别呈现移民官与旅客、司机与乘客、艺术家与收藏家、消防官员与活动策划人的场景，与 4 个选项一一对应。下方 5 条彩色横带依次给出德语、西班牙语、日语、马来语与中文译文，每条均保留 4 个选项的对应关系，右侧卡通人物旁带有勾选的有效标识，表示该组图文已经人工校验。

#### 划分与统计口径

EXAM2 包含训练与测试两个子集，测试集源自 MMAU 测试迷你集并经人工过滤，训练集由 MMAR 与 Clotho 重构过滤而来，覆盖语音、声音、音乐与混合音频 4 个领域。为核对规模口径，下表精简展示问题数、领域分布与多语言实例数，完整六语与视觉选项细节见表后文字说明。

| Benchmark | Statistics | Number |
| --- | --- | --- |
|  | Question | 998 |
| EXAM2-test | Category Distribution | 333:333:332 (1:1:1) |
|  | Question | 4669 |
| EXAM2-train | Category Distribution | 396:3737:243:293 |
|  | Question | 5667 |
|  | Category Distribution | 729:4070:575:293 |
|  | Multilingual Instances | 135,684 |

精简表显示测试集为 998 道问题，语音、声音与音乐按 333:333:332 均衡分布，对应 3,938 张视觉选项与 23,628 条多语言实例。训练集为 4,669 道问题，四域分布为 396:3,737:243:293，对应 18,676 张视觉选项与 112,056 条多语言实例，源数据写作 396:3737:243:293 与千分位写法一致。两者合计 5,667 道音频问题、22,614 张视觉选项与 135,684 条多语言实例，平均题长 10.7 词、选项长 3.2 词、音频时长 12.9 sec，训练集声音类占比最高，构成后续微调的数据基础。

### 七步构建流程如何保证图像与译文质量

构建从多样真实录音出发，优先选用 MMAU 测试迷你集、MMAR、Clotho 与 AudioMCQ-Clotho 4 套来源，强调真实录音而非合成数据以保证生态有效性。作者对音频、问题、选项与答案逐一人工检查，测试集删除 2 道不达标音乐样本并去除重复选项，MMAR 因链接失效剔除 129 道，最终保留 871 道有效音频，Clotho 衍生出 3,798 道音频与 15,192 个选项，许可遵循知识共享与开放模型许可。

七步流程分为筛选过滤、图像与翻译双支并行、人工校验汇合 3 个阶段，箭头方向表示数据流向。为读懂该图，可先从左侧数据源与过滤漏斗入手，再分别沿上支图像生成与下支语言翻译追踪，最后看右侧校验如何汇入同一基准，下文结合图面说明各环节的具体操作与人工比例。

[![原论文 Figure 2：EXAM2 Benchmark Construction Pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/105531a39e72/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/105531a39e72/figure-2.png)

*论文图 2：基准构建流程：筛选过滤后图像与翻译双支并行再经人工校验汇合（原论文 Figure 2）。*

图面最左侧为地球与数据库图标代表来源选择，箭头指向带漏斗与盾牌的夹板表示质量控制与过滤。随后流程分叉为上下两路，上路为显示器与画笔图标代表图像生成，下接人物手持平板表示人工验证，下路为中心英语向 5 个方向扩散代表语言翻译，下接 3 人小组表示专家复核，两路箭头最终汇入右侧标有基准名称的夹板，该布局与原文七步文字描述一致。

图像侧对较小子集采用 Stable Diffusion 生成，Clotho 训练部分采用 GPT-image-2 生成，作者对 25.05% 的生成图以真实截图替换以消除误导与模糊。语言侧以 GPT-5-mini 将英语问题与选项译为其余 5 种语言，提示词要求保留技术记号与被提问原词，译后由母语者或五年以上熟练使用者复核，人工修改率为德语 3.01%、西班牙语 2.30%、日语 2.81%、马来语 1.10% 与中文 5.31%，一致性 Cohen’s kappa 达到 0.9830，质量控制完整。

### Gemma3n-EXAM2 如何组织多模态输入与多语言均匀微调

方法基于 Gemma3n-E4B 多模态大语言模型，该模型在同一变换器内编码音频、图像与文本。音频波形先重采样至 16 kHz 并转为频谱 \(S\)，再经卷积音频编码器映射为 \(d\) 维隐状态序列 \(H\)，作为柔性音频标记前置于文本之前。每张选项图像编码为块嵌入并与文本标记交错拼接，组合序列为图像嵌入、音频嵌入、问题嵌入与选项嵌入的拼接，原文未披露频点数、帧数、隐维度与块数的具体取值。

教学例子有助于建立直觉。以 1 秒样本贯穿张量流，1 秒 16 kHz 波形共 16,000 个采样点，经频谱变换与编码后变为长度为 \(L'\) 的 \(d\) 维序列。若问题有 4 个选项，则对应 4 张图像，每张高 \(H\) 宽 \(W\) 3 通道图像变为 \(N_{p}\) 个 \(d\) 维块嵌入，4 组图像嵌入与一组音频嵌入共同拼入同一输入序列，问题与选项文本嵌入紧随其后。注意力在该长序列上学习跨模态对应，未增设专用融合层，原文未给出各阶段帧率变化。

全量微调计算代价过高，方法冻结原始参数并在注意力与前馈层注入低秩更新矩阵，以 LoRA 仅优化答案标记上的交叉熵损失，目标为正确选项序号的对数概率。OmniLoRA 在此基础上每轮对每个训练样本均匀抽取 6 种语言之一渲染文本，保持多模态表示不动的同时适配六语任务，训练后适配器合并回基座权重存为单一模型用于推理，有效降低显存与计算负担。

微调基于 EXAM2 训练集，在 4 张 NVIDIA A40 GPU 上以 bfloat16 精度进行，优化器、学习率与批量等设置见下表。该表为原文超参数表的完整复现，批量与累积步数共同决定实际更新步幅，训练轮数与 LoRA 系数控制适配强度，提示词在各领域间保持一致，复现时可直接参照。

| Hyperparameter | Value |
| --- | --- |
| Data Type | bfloat16 |
| Learning Rate | 2e-4 |
| Batch Size | 4 |
| Gradient Accumulation Steps | 8 |
| Training Epochs | 6 |
| Lora Alpha | 32 |
| Lora Dropout | 0.05 |

表列学习率为 2e-4，批量为 4，梯度累积步数为 8，训练轮数为 6，LoRA 系数 Alpha 为 32，丢弃率为 0.05。结合每轮均匀采样 6 种语言的策略，该配置在有限算力下实现多语言多模态适配。推理时采用零样本方式，同一提示词覆盖语音、声音与音乐三域，输出仅为选项文本或序号，不输出解释，原文未披露延迟、吞吐与显存开销，部署条件未经验证。

### 多语言多模态评测显示何种优势与未胜出项

#### 评测协议与主结果精简表

评测在 EXAM2 测试集 998 道问题上以零样本方式进行，覆盖德语、英语、西班牙语、日语、马来语与中文 6 种语言与语音、声音、音乐三域，指标为选择准确率，方向为越高越好。闭源模型与 Phi-4 多模态指令版经云端接口调用，其余开源模型经 Hugging Face 库评测，级联系统以转写文本代替原始波形，提示词在各模型与语言间保持一致，随机猜测平均约 25.72%，人类上限平均约 80.44%，为判断难度提供参照。

下表为原文主结果的精简整理，保留闭源最强音频模型、开源多模态新模型与同基座级联文本对照，数值与单位与原文同格书写。完整六语分表见原文完整 Table 4（本精简表未列出其余模型的逐语细节），仅聚焦平均值与声音子域的关键对比，表头未单列单位符号以避免无来源量纲，数字保留原文精度。

| 模型与输入 | 准确率 |
| --- | --- |
| GPT-4o-audio 平均 | 73.83% |
| Gemma3n-EXAM2 平均 | 61.24% |
| Gemma3n-EXAM2 语音 | 64.31% |
| Gemma3n-EXAM2 音乐 | 60.14% |
| Gemma3n-EXAM2 声音 | 59.26% |
| Gemma3n 级联文本声音 | 67.12% |

主表显示闭源 GPT-4o-audio 以 73.83% 平均领先，语音、声音与音乐三域均居闭源前列。在原始音频波形加图像条件下，Gemma3n-EXAM2 以平均 61.24% 为该输入条件下开源最高，语音 64.31% 与音乐 60.14% 亦为同条件开源最高，但声音 59.26% 明显低于同基座级联文本输入的 67.12%，故不构成跨输入方式的最优。原文消融文字另以 61.22% 概括多模态均值，与主表 61.24% 相差 0.02 个百分点，原文如此报告，存在字面算术出入，原文未解释，此处主结果按主表口径陈述。

#### 趋势代价与未胜出项

分语言看，德语、英语与西班牙语等西方语言平均高于日语与中文，声音与音乐子任务落差尤为明显，马来语音乐理解达 62.65% 为各语言音乐最高，语音与声音跨语言 Pearson 相关约 0.80。本基准以选择准确率为客观指标并报告人类上限，未采用主观听感指标，故不存在神经代理替代听测的问题，显著性以配对 t 检验报告，原文未给出方差与置信区间，复现时应注意统计稳健性。

图像总体有助于音频理解，Qwen-2.5-omni 音频加图像较纯音频提升 15.55%，声音域增益最大，其中 Qwen 声音提升 11.71%，Gemma3n 声音提升 4.31%，但级联流程中图像有时分散推理注意力，出现视觉混淆。德语语音提升达 26.43%，全语言语音平均提升 22.32%，声音与音乐全局提升分别为 11.91% 与 13.15%，代价是声音子域仍需改进，东部语言落差尚未消除。

### 模态语言与图像质量各自带来多大变化

#### 模态对照与精简表

消融在 EXAM2 测试集上比较多模态、纯音频与纯图像，以及全六语训练与仅英语训练的差异，输入模态通过增删提示词中的图像或音频控制。下表精简展示英语与德语测试下的关键对照，完整六语细节见原文完整 Table 5（本精简表未列出其余四语行），表头单位与数据格保留原文写法，不逐格追加百分号，仅聚焦模态与语言组成的影响。

| Test Lang. | Train Lang. | Modality | Accuracy (%) Speech / Sound / Music | Avg. |
| --- | --- | --- | --- | --- |
|  | ALL | Audio+Image | 64.6 / 62.2 / 59.9 | 62.2 |
|  | EN | Audio+Image | 61.9 / 58.0 / 56.6 | 58.8 |
| EN | ALL | Audio | 67.0 / 57.7 / 61.1 | 61.9 |
|  | ALL | Image | 40.5 / 43.5 / 43.4 | 42.5 |
|  | ALL | Audio+Image | 66.4 / 62.8 / 59.9 | 63.0 |
|  | EN | Audio+Image | 48.9 / 49.2 / 45.8 | 47.8 |
| DE | ALL | Audio | 64.6 / 57.1 / 57.2 | 59.6 |

精简表显示英语测试下多模态 62.2% 略高于纯音频 61.9%，德语测试下多模态 63.0% 明显高于纯音频 59.6%，纯图像仅 42.5% 与 41.1%，未经训练的纯生成图像更低至 34.3% 与 30.7%。声音域在各语言下均获系统性增益，语音域则多在纯音频下略高，纯图像仍显著高于随机猜测，说明视觉先验编码了场景与声事件的弱相关，训练有效且人工校验提升了视觉质量。

#### 语言组成与图像质量

语言消融显示全六语训练较仅英语训练平均提升约 12.39 个百分点，单语训练平均约 48.83%，该模式在 6 种测试语言下普遍成立。英语自身亦提升约 3.4 个百分点，德语声音与音乐分别提升约 13.6 与 14.1 个百分点，日语、马来语与中文亦有类似增益，说明多语言监督充实了声学与语言的对齐多样性，起到正则作用而非引入有害干扰，东部语言改善尤为明显。

纯生成图像消融比较人工校验图与未经 25.05% 真实截图替换的图像，未经校验时各语言大幅下降，训练后纯图像仍高于未训练纯图像，表明人工精修提升质量而非引入可利用的生成伪影。原文未报告方差与置信区间，配对检验仅用于主结果显著性，未覆盖全部消融对比，失效案例集中于声音与音乐的东部语言，复现时应重点关注该范围，避免过度泛化。

### 在何种前提下复现与选型才成立

#### 成立前提与复现边界

结论成立依赖 3 个前提。其一，评测以单选题准确率为唯一目标，未纳入推理速度与部署约束，优先准确率而轻效率，流式与端侧条件未经验证。其二，训练集由 MMAR 与 Clotho 重构过滤而成的 4,669 道问题组成，未使用全量数据，声音类 3,737 道占比畸高可能偏向非语音推理，混合音频仅在训练集中出现，测试集仅含语音、声音与音乐 3 类。其三，语言仅覆盖欧洲与亚洲六语，未含非洲语系，文化多样性仍不足，东部语言落差提示预训练分布不均，音乐推理的跨文化差异尚未充分检验。

复现核对需区分三件事。代码、数据与模型均在同一作者仓库当前可用，文档完整覆盖安装、推理与微调，超参数与提示词已在附录给出，4 张 A40 GPU 与 bfloat16 精度可复现微调。权重为低秩适配器合并回基座后的单一自包含模型，可直接用于推理，评测脚本与数据划分明确，随机猜测与人类上限为校准参照。原文未披露延迟、吞吐与显存占用，推理硬件仅说明云端接口与本地模型库调用，部署成本需自行实测，附录翻译修改率与一致性系数可佐证数据质量。

#### 微调分工与选型启示

输入表示与参数更新方面，基座为统一变换器，音频波形重采样至 16 kHz 后转为频谱并经卷积编码为柔性音频标记前置于序列，每张选项图像编码为切块嵌入并与问题及选项文本拼接为统一序列 \(X\)，不设专用融合层而由自注意力学习跨模态对应。冻结基座参数后仅在注意力与前馈层注入低秩更新矩阵，损失只作用于代表正确选项序号的单个答案标记，多语言均匀微调每轮为每样本均匀抽取 6 种语言之一呈现文本，保持预训练表示稳定并适配目标任务。

训练配置与评测组织方面，监督微调使用 4 张 A40 GPU，数据类型为 bfloat16，学习率 2e-4，批量大小 4，梯度累积 8 步，共训练 6 轮，低秩缩放系数 32，丢弃率 0.05。闭源模型与部分开源模型经云端接口评测，其余经本地模型库评测，所有模型与语言共用同一套提示词并按语音、声音与音乐分域比较，转写任务另用专用转写模型完成。适配器合并回基座权重后保存为单一自包含模型用于推理，评测脚本与数据划分明确，随机猜测与人类上限作为校准参照。

工程选型上，若任务以语音与音乐为主且需多语言覆盖，可优先考虑音频加图像的多模态输入与多语言均匀微调，德语、英语与西班牙语效果相对稳定。若以环境声音为主，需注意纯音频或级联文本在部分语言下更强，应按子域分别验证，不可直接套用平均值。视觉混淆提示级联晚期融合需谨慎，宜采用共享表示的紧密融合，并在目标语言上实测后再部署。

未来工作可探索更高效训练方法与更广语系覆盖，以利用全量数据并降低计算负担。附录已给出翻译指南、图像生成与推理提示词、多语言示例与视觉示例，翻译修改率与一致性系数齐全。试听与查看示例时，可对照基线行为观察图像何时帮助消歧，何时分散注意力，从而形成符合自身场景的选型判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 重采样，平均音频时长 12.9 sec，问题平均 10.7 词，选项平均 3.2 词，帧率与前瞻延迟原文未披露
- **训练与评测数据**：训练集 4,669 道问题，测试集 998 道问题，合计 5,667 道，视觉选项 22,614 张，多语言实例 135,684 条，语种含德语英语西班牙语日语马来语中文，领域含语音声音音乐与混合音频
- **算力与训练耗时**：4 张 NVIDIA A40 GPU 用于监督微调，精度为 bfloat16，闭源模型经云端接口评测，开源模型经 Hugging Face 库评测
- **核心超参数与配置**：学习率 2e-4，批量 4，梯度累积 8，训练 6 轮，LoRA 系数 32，丢弃率 0.05，主干为 Gemma3n-E4B，每轮均匀采样六种语言
- **推理速度与部署开销**：原文未披露延迟吞吐与显存开销，推理为零样本单选题输出，适配器合并为单一模型直接运行
- **开源产物与协议状态**：代码数据与模型均已在作者仓库当前可用，文档完整覆盖安装推理与微调，评测脚本与数据划分明确
- **附录与补充材料要点**：附录给出翻译指南图像生成提示词推理提示词与多语言示例，翻译修改率与一致性系数齐全，数据许可遵循知识共享与开放模型许可

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.4/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 6.1/10 | 清晰度 5.4/10 | 影响力 7.3/10 | 开源 10.0/10 | 可复现 6.0/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.129`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.129/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.129.pdf)
- DOI：`10.18653/v1/2026.findings-aacl.129`
- Track：Findings of AACL 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以每选项一图视觉锚点加16kHz频谱软词元统一序列与OmniLoRA六语均匀抽样适配，人工校验替换25.05%误导图像。

- 核心优势：构建5667题22614图135684多语言实例覆盖语音声音音乐混合音频与六种语言，多模态多语言覆盖规模扎实。

- 核心优势：代码数据集经HTTP200验证可达且README含安装推理微调文档，检出代码文件与MIT许可复用基础好。

- 主要短板：主表61.24%与摘要61.22%口径未统一且开源最优断言与同表级联文本67.12%更高值矛盾，表文一致性存在硬伤。

- 主要短板：明确承认仅整理AudioMCQ子集未用全量且语言限于欧亚六语缺非洲语系，优先准确率未评估推理速度部署约束。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
