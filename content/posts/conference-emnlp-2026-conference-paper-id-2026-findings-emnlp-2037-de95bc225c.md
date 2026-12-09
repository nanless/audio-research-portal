---
title: "ShizhenGPT: Towards Multimodal LLMs for Traditional Chinese Medicine"
date: 2026-12-01
draft: false
description: "针对中医四诊超出纯文本模型且专用数据不足的问题，时珍模型以两阶段预训练加统一信号接口学习百 GB 文本与百万级图像，在近年考试与视觉基准上领先同级并在信号任务上高于随机基线，但仍落后超大专有模型且信号稀缺无临床验证。"
tags: ["基准测试", "数据集", "多模态学习", "通用多模态问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "时珍模型如何用大规模中医数据统一视觉声音脉搏与气味感知"
paper_digest_original_title: "ShizhenGPT: Towards Multimodal LLMs for Traditional Chinese Medicine"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2037"
paper_digest_workbench_source_sha256: "8f78c62dec55be5d59f4e4a0ff39060fa3d5ac657bf64c66b4b65113e9f8b0db"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2037/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2037.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "通用多模态问答"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "针对中医四诊超出纯文本模型且专用数据不足的问题，时珍模型以两阶段预训练加统一信号接口学习百 GB 文本与百万级图像，在近年考试与视觉基准上领先同级并在信号任务上高于随机基线，但仍落后超大专有模型且信号稀缺无临床验证。"
paper_digest_reader_sections: [{"heading":"四诊依赖多模态感知而文本模型与小规模中医模型为何不足","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段预训练加指令微调的三部件统一接口全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"视觉与信号双编码器加适配器的信号规格与张量路径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据配比过滤与防泄漏下的全参数训练与损失口径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"近期执业考试视觉基准人工偏好与信号泛化的证据与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉预训练与单双划分下的归因与波动校验","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"信号稀缺无临床验证与未证明跨模态协同的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Junying Chen"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Zhenyang Cai"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Zhiheng Liu"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yunjin Yang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Rongsheng Wang"},{"affiliations":["National Health Data Institute, Shenzhen"],"name":"Qingying Xiao"},{"affiliations":["Freedom AI"],"name":"Xiangyi Feng"},{"affiliations":["Halmstad University, Sweden"],"name":"Zhan Su"},{"affiliations":["Guangdong University of Technology"],"name":"Jing Guo"},{"affiliations":["Shenzhen Research Institute of Big Data"],"name":"Xiang Wan"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen","National Health Data Institute, Shenzhen"],"name":"Guangjun Yu"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Haizhou Li"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen","Shenzhen Research Institute of Big Data"],"name":"Benyou Wang"}]
paper_digest_abstract_sha256: "7666e3a6bb41db29a199507b4b8424197009cc7f2d3ca9c95b1d95382b617445"
paper_digest_sidecars: {"citation.bib":{"sha256":"ed5a6d2a566502fe5f594c5b2e8e982a263972f8408420fbcf4b306c26489037","url":"/audio-research-portal/client/papers/2026-12-01/conference-de95bc225c9a97fe8cf82842/citation.bib"},"citation.json":{"sha256":"a7c2dba7a3b72b1d433bf70afbb5c66e2c25200eb58f79a9388a6e88af378b89","url":"/audio-research-portal/client/papers/2026-12-01/conference-de95bc225c9a97fe8cf82842/citation.json"},"citation.ris":{"sha256":"258bafd46703a548b3a31b28b5eaae3b6687c709d9086d4727f772ac027d59d7","url":"/audio-research-portal/client/papers/2026-12-01/conference-de95bc225c9a97fe8cf82842/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5d48a8c31b226871e69368630e020460b9ef3772d415c2df50a2be9061698bd4","url":"/audio-research-portal/client/papers/2026-12-01/conference-de95bc225c9a97fe8cf82842/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2037"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2037"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2037"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2037/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2037.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1b6808946d4fb99987a219b0ad03763ef04e1778bc17f03181a8954f26d7b978"
paper_digest_api_reader_plan_sha256: "57367d16c4620d6a4cfe52a57cfbee4e6dc7254d85707e063fc033f073cc2785"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cd4d9f7012b0b0e4eb827c6f9787406bdca542f9a0551b58f0563a7c2945bbfa"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5ceb43a22165337bbc8d7d49fb2308c5bc6357f530ef8acddcd58a2bfc62683c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "86842a318ef6774a63b106d05ee77c9a53eed16abe7443326357402b673d50a6"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f0904f557520fa066872ddfc37583c41a784b2aad1113d4dde77ee3989e77dc4"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 时珍模型如何用大规模中医数据统一视觉声音脉搏与气味感知

> 英文题目：*ShizhenGPT: Towards Multimodal LLMs for Traditional Chinese Medicine*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2037`
> DOI：`10.18653/v1/2026.findings-emnlp.2037`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2037/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2037.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.8/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：模型报告

## 👥 作者与机构

- Junying Chen：The Chinese University of Hong Kong, Shenzhen
- Zhenyang Cai：The Chinese University of Hong Kong, Shenzhen
- Zhiheng Liu：The Chinese University of Hong Kong, Shenzhen
- Yunjin Yang：The Chinese University of Hong Kong, Shenzhen
- Rongsheng Wang：The Chinese University of Hong Kong, Shenzhen
- Qingying Xiao：National Health Data Institute, Shenzhen
- Xiangyi Feng：Freedom AI
- Zhan Su：Halmstad University, Sweden
- Jing Guo：Guangdong University of Technology
- Xiang Wan：Shenzhen Research Institute of Big Data
- Guangjun Yu：The Chinese University of Hong Kong, Shenzhen；National Health Data Institute, Shenzhen
- Haizhou Li：The Chinese University of Hong Kong, Shenzhen
- Benyou Wang：The Chinese University of Hong Kong, Shenzhen；Shenzhen Research Institute of Big Data

## 📌 核心摘要

**问题与瓶颈：** 中医诊断依赖望、闻、问、切四诊，输入涵盖舌象与药材图像、咳嗽与心音、脉搏与电子鼻气味及心电等连续生理信号，输出为辨证与处方建议。现有中医专用大语言模型多在不足 1GB 文本上训练，仅支持纯文本问答，无法感知图像与声音等模态。通用大语言模型虽具视觉与语音能力，但缺乏中医理论与四诊对齐，且缺少中医多模态数据。根本困难在于高质量中医数据稀缺，以及多感官诊断超出文本建模范围，单一文本通道难以复现真实诊疗依据。

**核心思路与方法架构：** 与最接近的同骨干基线相比，增量在于保留 Qwen2.5-7B 与 Qwen2.5-32B 作为推理核心，新增初始化自 Qwen2.5-VL 的视觉编码器与 Whisper-large-v3 信号编码器，并以两阶段领域预训练与联合指令微调注入中医知识与多模态对齐。沿 1 秒样本追踪，16kHz 波形经 128 通道梅尔频谱变换，窗长 25ms 与跳长 10ms 得到约 100 帧，再经步长 2 池化压缩至约 50 个词元，每词元约 40ms，经单层多层感知机信号适配器映射至大语言模型嵌入空间。图像分支切分高分辨率图像块，相邻四块拼接后经两层多层感知机视觉适配器映射，非音频生理信号先经线性插值转为波形并前置 `<Smell>`、`<Pulse>` 或 `<ECG>` 等模态词元。两阶段预训练与指令微调均采用全参数更新，输入打包为 4096 词元序列且损失仅计算文本或应答词元，推理为离线整段处理，未声称严格因果或流式实时约束。

**关键实验与核心代价：** 在 5 套近年全国中医执业与入学考试平均准确率上，原文报告 ShizhenGPT-32B 平均 78.1，高于同系列 Qwen2.5-32B-Instruct 平均 70.2 与 Qwen2.5-72B-Instruct 平均 70.4，低于 DeepSeek-R1-671B 平均 84.0。ShizhenGPT-7B 平均 72.9，较同骨干 Qwen2.5-7B-Instruct 平均 63.5 高 9.4 分，分项为 70.1、76.7、68.8、69.3、79.4 的均值，与标注一致。在 7204 题中医视觉基准上，原文报告 ShizhenGPT-32B 平均 63.6，高于 Gemini-3-Pro 平均 61.4，分项 71.5、66.5、65.9、65.3、49.5、74.2、54.7、60.9 的均值即 63.6，多种子均值 32B 为 63.3±0.91 与 7B 为 60.2±0.74。90 例真实问诊由 3 名执业医师做 540 次成对偏好，原文称除 DeepSeek-R1 外均优于基线，与其差距小。7 项信号分类中妊娠脉搏 80.5 与心电心搏 83.1 等均高于随机基线，去除领域预训练后 7B 药师考试 70.1 降至 66.9 等，证实预训练收益，代价为 4 节点共 32 张 A100 GPU 全参数训练，未披露推理时延与吞吐。

**适用边界与深读导览：** 结论成立依赖 2023 年前文本与 8 部图谱外评测的来源与 64 字符精确匹配隔离，以及患者不交叠划分，对除脉搏波形外的触诊压力、真实临床反馈与患者级同步融合未覆盖，妊娠脉搏等仅为表征验证，不可作临床诊断。合成视觉问答经大模型抽查而非医师核验，300 例人工检查 94.3% 完全可支撑，事实噪声可能残留，嗅觉与小样本心音泛化受限。欲复核两阶段词元配比、波形化细节与五折交叉验证，可查阅长文方法概述和架构、细节详述与实验结果中消融与信号对照。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 四诊依赖多模态感知而文本模型与小规模中医模型为何不足

中医诊疗建立在望闻问切四诊之上，医生需要同时观察舌象与面色，聆听声音与呼吸，嗅辨气味，并通过切脉感知节律变化。这种依赖视觉、听觉、嗅觉与触觉信号的整体判断，天然超出纯文本模型的输入范围。原文指出，中医服务每年覆盖数亿患者，理论体系复杂且临床延续性强，而现有大语言模型大多只处理文本，难以对应真实诊室中的多感官证据链。

已有两条路线各有短板。一类是中医专用模型，原文统计其文本训练量多不足 1 GB ，输入局限于文本，无法处理舌图、脉搏波形或电子鼻信号。另一类是通用大模型，虽然具备一定视觉与语音能力，但中医知识覆盖不足，对中药识别与舌诊等细粒度任务支持有限。原文以对照方式总结，前者受小规模数据约束，后者受领域专业性约束，均未实现面向四诊的完整感知。

为建立整体直觉，可先浏览关键能力示意。该图上半部分用卡通形象概括大规模多模态数据集如何支撑模型获得广博知识与听观触嗅 4 种感知，下半部分用两组柱状图预览执业考试与视觉技能的相对位置。阅读时先看左侧数据集指向模型的箭头，再看右侧虚线框内 4 种感知图标，最后对比下方两组柱状图的高度排序。

[![原论文 Figure 1：Key Capabilities of ShizhenGPT, a multimodal LLM for Traditional Chinese Medicine (TCM).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f7f99ddefec6/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f7f99ddefec6/figure-1.png)

*论文图 1：大规模数据集支撑四诊感知与考试视觉双柱状预览（原论文 Figure 1）。*

像素显示，左上书籍与太极图标标注大规模多模态数据集，箭头指向带有幼苗的模型形象，右上虚线框内并列知识与感知两项勾选，下方分别列出听、观、触、嗅 4 个卡通形象。下方左侧药师考试柱状图中，红色柱标注 78.1% 高于黄色 74.6% 与其余三柱，右侧视觉技能柱状图中红色柱标注 63.6% 高于 58.3% 、57.1% 、56.0% 与 48.8% 。该图仅为能力预览，具体数值与统计口径以后续表格与正文为准。

### 两阶段预训练加指令微调的三部件统一接口全景

时珍模型采用预训练注入知识加指令微调对齐任务的两阶段流程，主体由三部分构成。大语言模型作为推理核心，分别通过视觉适配器连接视觉编码器，通过信号适配器连接信号编码器。文本直接进入主干，图像走视觉分支，声音、脉搏、气味与心电走统一信号分支，最终都映射到同一嵌入空间生成中文回答。两个尺寸共享相同编码器与训练配置，分别为 7B 与 32B 参数量级。

总览图分为 4 个面板，阅读顺序建议从上到下。上面板展示两段预训练损失曲线与词元规模，右侧列出指令微调覆盖的 6 类输入，下面板展示三部件架构与能力总结。先看左上蓝色曲线从约 1.8 下降至约 1.0 的趋势，再看中部红色第二阶段曲线的起点跳变，然后对照下方面板中文本、视觉与信号 3 路汇入主干的箭头。

[![原论文 Figure 2：Overview of ShizhenGPT. (a) Pre-training process, with the loss curve of ShizhenGPT-7B.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f7f99ddefec6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f7f99ddefec6/figure-2.png)

*论文图 2：两阶段损失曲线三部件架构与六类指令微调总览（原论文 Figure 2）。*

像素显示，上面板左侧标注第一阶段 11.9B 中医文本词元，蓝色损失曲线随训练步数从高位持续下降，右侧标注第二阶段 3.6B 中医多模态词元，红色曲线起点抬升后继续下降。右侧指令微调清单并列图像、声音、脉搏、气味、心电与文本六行，每行均为信号加文本生成回答的图示。下面板中，大语言模型横条居上，视觉编码器与视觉适配器居左，信号编码器与信号适配器居右，底部图标区分舌、掌、草药、眼与声音、脉搏、气味、心电。

两阶段分工明确。第一阶段只学习文本，用 11.92B 词元建立领域知识并保留通用能力。第二阶段加入图文与音频对齐，用 3.84B 多模态词元加 1.8B 文本回放维持文本基础。指令微调阶段将所有模态指令混合，用 3 个训练轮次统一优化，最终得到可处理舌图、脉搏与呼吸声的同一接口模型。附录中的损失细节与本图曲线相互印证。

### 视觉与信号双编码器加适配器的信号规格与张量路径

#### 视觉通路与知识注入

语言主干承担多模态推理核心，分别采用 Qwen2.5-7B 与 Qwen2.5-32B 作为基础模型，负责汇聚多模态输入并生成回答。视觉编码器初始化自 Qwen2.5-VL，支持高分辨率图像的二维旋转位置编码与窗口注意力。编码器输出的相邻 4 个图像块先拼接，再经两层多层感知机映射到语言嵌入空间，形成视觉适配器。舌象、掌纹、草药与眼部图像均走同一视觉通路，预训练与微调均仅对文本词元计算损失，从而保持视觉知识与语言推理的衔接。

视觉知识主要在预训练阶段注入。图像文本合计约 1.86B 词元，其中中医网络图文为 0.87B 词元，对应 1,143,954 张图像与 140.7 GB 存储，书本图文为 0.14B 词元，对应 51,619 张图像与 17.6 GB 存储，合成描述为 0.16B 词元，对应 146,635 张图像与 40.6 GB 存储，通用图文为 0.69B 词元，对应 1,851,321 张图像。中医书库经扫描转换与质量过滤保留 3,256 册，网络语料经中医词表筛选与分类器去噪后保留 21.2 GB 高质量网页。指令阶段视觉问答仅 65,033 对，对应 70,638 张图像，规模远小于预训练，承担问答格式对齐而非知识注入。

#### 统一信号接口与时序处理

信号侧采用统一波形接口，信号编码器以 Whisper-large-v3 为起点。非音频的脉搏、气味与心电先经线性插值转为波形表示，全部波形重采样至 16 kHz，再提取 128 维梅尔谱，窗长为 25 ms，步长为 10 ms。步长为 2 的池化降低时间分辨率后，由单层多层感知机映射到语言嵌入空间，形成信号适配器。输入前端加入 `<Smell>`、`<Pulse>` 与 `<ECG>` 等模态标记以区分传感器来源，原文报告每词元对应 40 ms，仍可保留脉搏慢变节律，附录还比较了其他信号表示。

该统一接口的价值在于兼容语音与多传感器，而非在每种信号上最优。预训练音频文本包含中医领域 58,462 段音频共 238.67 小时与通用领域 282,884 段音频共 353.04 小时，为语音理解打下基础。附录对照显示，原始时序编码器在电子鼻任务上仍具优势，共享语音接口在平均意义上可比，同时保留原生语音理解与单一信号通路。脉搏压力序列与电子鼻多通道时序同样转为波形并标注模态记号后送入同一编码器，避免为每种传感器维护独立前端。

#### 两阶段训练分工

两阶段预训练分工明确。第一阶段聚焦纯文本约 11.92B 词元，包括中医网页与书本约 6.29B 词元与通用英文约 5.63B 词元，以维持通用能力。第二阶段共约 3.84B 词元，涵盖中医与通用图像文本约 1.86B 词元、中医与通用音频文本约 0.07B 词元，并回放第一阶段文本约 1.8B 词元以保持文本根基。两阶段均将输入拼接为 4,096 词元序列，以特殊分隔符区分不同文档，仅对文本词元计算损失，采用全参数更新，学习率为 5e-5，训练 1 轮。第一阶段批量为 256，预热比例为 0.005，第二阶段批量为 128，学习率保持不变。

指令微调将各模态数据联合训练 3 轮，学习率为 5e-6，批量为 128，预热比例为 4%，遵循 Qwen2.5 对话模板且仅对回答词元计算损失。文本指令经 DeepSeek-R1 蒸馏并由 DeepSeek-V3 对照参考答案校验，最终保留 83,629 条中文指令。语音指令含 57,957 条中医语音转写，另以转写式提示复用同一音频生成回答，咳嗽 456 条与心音 189 条复用分类任务改写的指令格式，脉搏 4,101 条，气味 672 条，心电 99,195 条。训练在 4 个计算节点完成，每个节点配备 8 张 A100。

### 数据配比过滤与防泄漏下的全参数训练与损失口径

预训练语料分为三块。中医文本来自 3,256 本教材与 Common Crawl 2017 年至 2023 年及微信文章，经 30K 词中医词表筛选、质量分类器打分与语义去重，得到 21.2 GB 网络语料与 3.8 GB 书籍语料。图像文本包含网页交错数据、书籍插图与合成描述，音频文本包含 58,462 条中医对话合成语音，时长为 238.67 小时。通用英文文本、通用图文与通用音频分别用于维持语言与跨模态基础，避免长期领域训练导致通用能力退化。

下表为原文 Table 2 的精简子表，仅展示各语料的词元与存储规模，便于核对两阶段词元配比。阅读时先看文本部分 5.33B 与 0.96B 的量级差异，再看图像与音频部分 0.87B 至 0.03B 的分布，最后对照正文第一阶段 11.92B 与第二阶段 3.84B 的总量。原文完整 Table 2（本精简表未列出）还列出图像数量、音频条数与时长等上下文行。

| Pre-training Dataset | Description | # Tokens | Storage |
| --- | --- | --- | --- |
| TCM Web Corpus |  | 5.33B | 21.2 GB |
| TCM Book Corpus | A cleaned corpus of 3,256 TCM textbooks. (2 epochs) | 0.96B | 3.8 GB |
| General Text Corpus |  | 5.63B | 29.2 GB |
|  |  | 0.87B | 140.7 GB |
|  |  | 0.14B | 17.6 GB |
|  |  | 0.16B | 40.6 GB |
|  |  | 0.69B | 93.29 GB |
|  |  | 0.03B | 75.72 GB |
|  |  | 0.04B | 111.6 GB |

表格显示，中医网络语料为 5.33B 词元与 21.2 GB 存储，中医书籍语料为 0.96B 词元与 3.8 GB 存储，通用英文语料为 5.63B 词元与 29.2 GB 存储，三者合计对应第一阶段约 11.9B 文本词元。图像与音频行分别显示 0.87B 、0.14B 、0.16B 、0.69B 与 0.03B 、0.04B 的词元规模，存储从 17.6 GB 至 140.7 GB 不等，反映图文交错数据远大于音频对齐数据的特点。精简表省略了每类数据的图像数量与来源说明，完整口径见原文附录。

训练采用全参数优化。两阶段输入均打包为 4,096 词元序列，仅对文本词元计算损失，学习率为 5e-5 ，批量分别为 256 与 128 ，各训练 1 个轮次。第二阶段额外回放 1.8B 文本词元以保持文本基础。指令微调混合全部模态指令，仅对回答词元计算损失，学习率为 5e-6 ，批量为 128 ，训练 3 个轮次。防泄漏依靠来源与时间分离及 64 字符精确匹配过滤，评测图集明确排除训练图源，实验在 4 个 DGX 节点共 32 张 A100 上完成。

### 近期执业考试视觉基准人工偏好与信号泛化的证据与代价

文本评测采用近一年内发布的国家级考试，包括 2024 年药师、医师、助理医师考试与 2024 年至 2025 年研究生入学考试，按参数量分组比较以保证公平。视觉评测自建 7,204 道单选题，覆盖草药识别与舌掌眼等多域诊断，每题一图四选一，答案源自图集标注。人工评测抽取 90 个真实中医问诊，由 3 位持证医师两两比较回答，随机打乱顺序后按正确性、完整性与临床洞察选择偏好。

信号评测检验统一接口能否处理单模态分类。测试覆盖脉搏妊娠与疾病、电子鼻疾病、咳嗽新冠、心脏杂音异常、心电异常与心拍分类，均报告随机基线以校准难度。划分在有被试标识时保持患者不重叠，无官方划分时采用 80/20 划分，并在小样本任务上补充五折分层校验。下表为原文 Table 7 的完整子集，先看随机基线列区分二分类 50.0% 与多分类低基线，再看模型列的绝对提升。

| Modality | Task | Random | ShizhenGPT |
| --- | --- | --- | --- |
|  |  | Baseline | (7B) |
|  | Pregnancy Detection from Pulse Signal | 50.0 | 80.5 |
|  | Disease Classification from Pulse Signal | 11.1 | 20.6 |
| Smell | Disease Classification from E-nose Signal | 14.3 | 48.8 |
|  | COVID-19 Detection from Cough Sound | 50.0 | 58.7 |
|  | Cardiac Abnormality Detection from Heart Sound | 50.0 | 62.9 |
|  | ECG Abnormality Detection | 50.0 | 71.5 |
|  | ECG Heart Beat Classification | 20.0 | 83.1 |

表格显示，脉搏妊娠从 50.0% 提升至 80.5% ，电子鼻七分类从 14.3% 提升至 48.8% ，心电心拍从 20.0% 提升至 83.1% ，其余二分类任务提升至 58.7% 至 71.5% 。提升幅度受类别数与样本量影响，脉搏疾病仅从 11.1% 提升至 20.6% ，反映小样本多分类难度。通用语音能力用另一组基准检验，下表为原文 Table 6 的完整结果，先看 LlamaQuestion 与 TriviaQA 两列的问答准确率，再看网络问题列的泛化表现。

| Model | LlamaQuestion | Speech TriviaQA | General Audio LLMs Benchmarks Speech Web Questions |
| --- | --- | --- | --- |
| Llama-Omni | 45.3 | 22.9 | 10.7 |
| Moshi | 43.7 | 23.8 | 16.7 |
| Qwen2-Audio | 60.0 | 30.4 | 24.0 |
| ShizhenGPT-7B | 64.0 | 27.3 | 25.4 |

表格显示，时珍 7B 在 LlamaQuestion 上得 64.0% ，高于 Qwen2-Audio 的 60.0% ，在网络问题上得 25.4% ，高于 24.0% ，但在 TriviaQA 上得 27.3% ，低于 30.4% ，说明通用语音保持尚可但未全面领先。人工偏好结果用堆叠条形图呈现，阅读时先看图例中胜、平、负 3 段颜色，再从上到下对比 6 个对照模型的条段长度，特别注意首行与次行的负段差异。

[![原论文 Figure 3：Results of the human evaluation. ShizhenGPT refers to ShizhenGPT-32B.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f7f99ddefec6/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f7f99ddefec6/figure-3.png)

*论文图 3：六组对照下专家偏好胜平负堆叠条形分布（原论文 Figure 3）。*

像素显示，首行对照 DeepSeek-R1 的 3 段分别为 26.7% 、41.1% 与 32.2% ，为唯一负段超过胜段的对照，说明面对 671B 推理模型时未取得偏好优势。次行对照 DeepSeek-V3 为 52.2% 、37.8% 与 10.0% ，随后各行胜段升至 53.3% 、78.9% 、86.7% 与 92.2% ，负段降至 3.4% 、0.0% 、0.0% 与 7.8% 。结合文本考试中 32B 得 78.1% 仍低于 84.0% 的超大专有模型，可见参数与推理成本仍是主要代价。末行 0.0 与 7.8 的并列标注存在印刷挤压，解读以数字为准。

### 去掉预训练与单双划分下的归因与波动校验

消融检验大规模中医预训练是否必要。设计固定主干与指令流程，仅去掉两阶段预训练后重新评测药师考试、医师考试与视觉两域，以差值衡量知识注入效果。同时检验联合微调是否损害单模态能力，对比单模态单独训练与多模态联合训练在妊娠、电子鼻与心音三任务上的表现。下表为原文 Table 8 的完整结果，先看两尺寸各自的基准行，再看去掉预训练后的下降幅度。

| Model | TCM Expertise 2024 TCM Pharmacist | 2024 TCM Physician | TCM Visual Capability Medicinal Recognition | Visual Diagnosis |
| --- | --- | --- | --- | --- |
| ShizhenGPT-7B | 70.1 | 76.7 | 52.7 | 64.5 |
| w/o Pretraining | 66.9 (↓3.2) | 68.8 (↓7.9) | 43.7 (↓9.0) | 59.3 (↓5.2) |
| ShizhenGPT-32B | 79.2 | 78.4 | 59.5 | 66.0 |
| w/o Pretraining | 76.9 (↓2.3) | 72.5 (↓5.9) | 51.3 (↓8.2) | 62.7 (↓3.3) |

表格显示，7B 去掉预训练后药师考试下降 3.2 个百分点至 66.9% ，医师考试下降 7.9 个百分点至 68.8% ，药物识别下降 9.0 个百分点至 43.7% ，视觉诊断下降 5.2 个百分点至 59.3% 。32B 呈现同向下降，幅度为 2.3 、5.9 、8.2 与 3.3 个百分点，说明预训练对视觉对齐增益更大。单次划分可能受小样本波动影响，下表为原文 Table 13 的五折分层校验，先看 80/20 单划分列，再看五折平均与标准差列。

| Task (sample size) | 80/20 split | 5-fold mean | Std. |
| --- | --- | --- | --- |
| Cardiac abnormality, heart sound (n = 189) | 62.9 | 62.6 | 3.6 |
| Disease classification, electronic nose (ntrain = 672) | 48.8 | 47.9 | 3.2 |
| COVID-19 detection, cough sound (n = 456) | 58.7 | 57.8 | 2.7 |
| Pregnancy detection, pulse (n = 3,165) | 80.5 | 78.7 | 1.8 |

表格显示，心音异常单划分 62.9% 对应五折平均 62.6% ，标准差为 3.6% ，电子鼻 48.8% 对应 47.9% ，标准差为 3.2% ，咳嗽 58.7% 对应 57.8% ，标准差为 2.7% ，脉搏妊娠 80.5% 对应 78.7% ，标准差为 1.8% 。心音样本仅 189 例，波动最大，脉搏样本达 3,165 例，波动最小。联合微调与单独训练差异多在 1 个百分点内，且均为单模态测试，原文明确指出这不证明跨模态协同，仅说明统一接口未明显损害各通道。

### 信号稀缺无临床验证与未证明跨模态协同的边界

#### 信号与监督短板

文本与图像已达 100 GB 量级，而气味训练指令仅 672 条，心音仅 189 例，脉搏妊娠数据虽有 3,165 名受试者但为合作医院单点采集。采集由具备两年以上经验的持证医师在静息状态下完成，取双侧桡动脉寸关尺部位，每人仅保留一条记录，标签来自产科记录而非主观脉诊判断。心电沿用公开库原有划分，咳嗽数据经类别均衡后按 80 与 20 划分。非音频信号先经线性插值转为波形表示，统一重采样至 16 kHz 后转为 128 通道梅尔频谱，窗口为 25 ms 步长为 10 ms，再经 2 倍下采样与单层适配器映射至语言模型空间，每个编码单元约 40 ms 仍可保留脉搏慢变节律。合成监督经大模型抽查显示视觉问答 500 例中 96.6% 与参考一致，图像描述 500 例中 93.6% 一致，但抽查仅覆盖约 71K 张指令图像，远小于预训练约 1.2M 张图像，且为模型判断而非中医师核验，事实噪声仍可能残留。

附录以五折分层校验评估稳健性，每折训练四折并在剩余一折测试，受试者标识可用时保持患者级不重叠，妊娠脉搏数据每人仅保留一条记录。其中电子鼻交叉验证使用 7 类疾病数据训练部分中 672 例样本，标签比例在样本量允许范围内尽量维持。心音单次划分为 62.9%，五折均值为 62.6%，标准差为 3.6%，电子鼻单次划分为 48.8%，五折均值为 47.9%，标准差为 3.2%，咳嗽单次划分为 58.7%，五折均值为 57.8%，标准差为 2.7%，妊娠脉搏单次划分为 80.5%，五折均值为 78.7%，标准差为 1.8%，均与单次划分接近。心音方差较大源于样本量小，原始时序编码器在电子鼻任务上仍具优势，统一语音接口的价值在于保留语音理解并共用同一信号通路。

#### 临床边界与模态代理

人工评测覆盖 90 例真实问诊，取自中医临床病案成果数据库，6 个模型各与时珍模型配对比较，共形成 540 对比较。乱序后由 3 名持证医师各评 180 对，每对报酬为 300 元人民币。评价依据理论准确性、术语规范性、完整性与临床相关性，可判平局，评价时避免受表达风格与篇幅影响。评测未进入真实诊室随访，也无患者级多模态融合测试，附录 2 例分开呈现音频与图像输入，仅为定性说明，不得解读为治疗有效性或安全性证据。

电子鼻输入为 1153 乘 9 矩阵，经 9 通道气敏阵列采集挥发性有机物时序响应，转为统一波形并标注 `<Smell>` 后送入信号编码器。7 类疾病分类保留 840 例，80 与 20 划分对应 672 条训练指令与 168 例测试，随机对照值为 14.3%。脉搏妊娠标签取自产科记录，孕周由末次月经或超声确定，嗅觉与脉搏等非音频输入均以波形序列加专用标记送入同一编码器，分类任务统一改写为指令问答形式。心电采用现代生物医学测量，心音采用公开心音库并按 80 与 20 划分，均只为检验接口可扩展性。该量化代理不等同于中医闻诊与切诊整体，更不能视为临床诊断试验，触觉检查缺失，问诊依赖文本。

#### 时间隔离与复现前提

防泄漏依赖来源与时间隔离。通用爬取为 2017 年至 2023 年，微信文章早于 2023 年 6 月，教材不晚于 2021 年，评测采用 2024 年后新卷与明确排除训练的八本图集。视觉基准共 7,204 道单图四选一试题，其中题干源自图注的识别类为 3,239 道，占 45.0%，模型生成的视觉推理类为 3,965 道，占 55.0%，300 例人工核查中 283 例完全可由图像与图注支撑。两条路线答案均以图注为据，子集标签将另行发布。年份标签单独不能作为时间隔离证据，视觉评测还遵循 64 字精确匹配的内容重叠过滤，来源隔离与内容检查共同降低泄漏风险，但不能排除所有语义重叠。

文本与视觉推理报告 0 至 4 号随机种子均值，训练采用 42 号随机种子，7B 视觉均值为 60.2%，标准差为 0.74%，32B 均值为 63.3%，标准差为 0.91%，视觉单域数值以 0 号种子精简呈现，信号稳健性另以分层折验证。原文给出代码与模型链接，但本次未验证可达性，不宜直接视为可运行。32B 以远小于 671B 的规模接近专有大模型，适合研究探索，原文明确禁止临床部署，生成内容仍可能存在幻觉与事实误差，仅供科学研究。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：所有波形重采样至 16 kHz ，128 维梅尔谱，窗长 25 ms ，步长 10 ms ，步长为 2 的池化后每词元约 40 ms ，单层映射对接嵌入空间
- **训练与评测数据**：中医文本 100 GB 以上含 3,256 本教材与网络语料，多模态 200 GB 以上含 1.2M 张图像与 238.67 小时音频，指令含 83,629 条文本与 65,033 条视觉及脉搏气味心电信号，评测用近年考试与 7,204 道视觉题
- **算力与训练耗时**：4 个 DGX 节点共 32 张 A100 ，两尺寸共享编码器与配置，预训练批量 256 与 128 ，微调批量 128 ，推理用 0 至 4 号随机种子取平均
- **核心超参数与配置**：预训练学习率 5e-5 训练 1 个轮次，打包 4,096 词元仅文本计损失，第二阶段回放 1.8B 文本，微调学习率 5e-6 训练 3 个轮次仅回答计损失，全参数优化
- **推理速度与部署开销**：原文未披露延迟吞吐与显存，32B 参数量远小于 671B 推理模型，视觉多次推理标准差为 0.74% 与 0.91% ，信号小样本波动达 3.6%
- **开源产物与协议状态**：原文给出代码模型数据链接，但本次未验证可达性，不宜视为已公开可运行，附录含数据筛选与防泄漏说明，复现需核对来源与许可
- **附录与补充材料要点**：附录含通用数据配比，防泄漏 64 字符过滤，合成监督抽查，五折校验，信号编码器对照与输出示例，明确示例不证明临床安全与跨模态融合

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 7.5/10 | 技术严谨 6.6/10 | 实验充分 7.7/10 | 清晰度 6.8/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：模型报告
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2037`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2037/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2037.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2037`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：ShizhenGPT-32B文本平均78.1超越同系列32B的70.2与72B的70.4，7B较同骨干提升9.4分，跨规模效率显著。

- 核心优势：视觉单种子32B平均63.6超越最强基线Gemini-3-Pro的61.4，多种子63.3±0.91，领跑中医视觉理解。

- 核心优势：去除预训练后双尺度四项指标均下降，7B药材识别下降9.0分，直接证实大规模中医预训练收益。

- 主要短板：共享波形接口在电子鼻上48.8远低于原始信号加PatchTST的70.9，平均相当，仅为可用而非最优。

- 主要短板：90例真实问诊人工偏好仅定性称除DeepSeek-R1外占优，未报告具体胜平负百分比无法核对效应量。

- 主要短板：视觉基准55.0%由GPT-4o生成且合成监督未经医师核验，300例抽查94.3%可支撑仍存循环验证风险。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
