---
title: "Audio Editing in the Era of Foundation Models: A Survey"
date: 2026-11-28
draft: false
description: "针对基础模型音频编辑缺乏系统梳理的问题，综述以声学、语义与实例 3 类 12 种任务统一分类，串联编解码语言模型与扩散流匹配两大骨干及有监督与免训练两类习得路径，并以指令配对稀缺与多维评测错位为主要代价，指出精确局部改写与非目标保持仍是开放挑战。"
tags: ["扩散模型", "文献综述方法", "音频编辑", "音频生成"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "基础模型时代的音频编辑综述：任务分类、两类范式与评测资源"
paper_digest_original_title: "Audio Editing in the Era of Foundation Models: A Survey"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.78"
paper_digest_workbench_source_sha256: "178377cc30648c140036c375192fa7f7d6c84da4cb9438e225449cba3465d5de"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-aacl.78/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-aacl.78.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频编辑"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "综述"
paper_digest_one_sentence: "针对基础模型音频编辑缺乏系统梳理的问题，综述以声学、语义与实例 3 类 12 种任务统一分类，串联编解码语言模型与扩散流匹配两大骨干及有监督与免训练两类习得路径，并以指令配对稀缺与多维评测错位为主要代价，指出精确局部改写与非目标保持仍是开放挑战。"
paper_digest_reader_sections: [{"heading":"从生成到改写：音频编辑的任务定义与三层划分","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两类生成骨干如何变为编辑器：离散词元与连续扩散","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"学到编辑能力：三类监督如何构造配对与指令","index":3,"kind":"training","roleLabel":"训练与优化"},{"heading":"不动参数改音频：反演、注意力与掩码三路推理","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"可用的粮食与量尺：数据集、构造工具与四维评测","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"离散与连续为何各有短板：表示、监督与控制的诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"能用与不能用：范围边界、伦理与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Changhao Pan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"YiFei Fan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Fan Zhuo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yifu Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wenxiang Guo"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yu Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhiyuan Zhu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Rui Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shengpeng Ji"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chenyuhao Wen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jiayang Xu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ke Lei"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Xiaoda Yang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jingyu Lu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zhou Zhao"}]
paper_digest_abstract_sha256: "fe89aee4f1bf7251ac40788972a110afa149cc0d5bdaa99d4f7d9b7427bae7ce"
paper_digest_sidecars: {"citation.bib":{"sha256":"cde808ae97ac87b02ae2eac9fbbbd6c920b72dd90642c8ebdd08341d71b677d0","url":"/audio-research-portal/client/papers/2026-11-28/conference-19a35d15bda4a20616ae12bf/citation.bib"},"citation.json":{"sha256":"a081ca617077812aad98fa39aaec997943e1795b8dc4a4837491e462b6662bca","url":"/audio-research-portal/client/papers/2026-11-28/conference-19a35d15bda4a20616ae12bf/citation.json"},"citation.ris":{"sha256":"d16b3fc79757233aba3f8e040af71cfd398f0cd2c7b734866c3b0e35125f418d","url":"/audio-research-portal/client/papers/2026-11-28/conference-19a35d15bda4a20616ae12bf/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"dcaf6284baf63188c9983f62bf6dd1badb5b571c7bca4ca00b5b48de44908d3c","url":"/audio-research-portal/client/papers/2026-11-28/conference-19a35d15bda4a20616ae12bf/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.findings-aacl.78"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.findings-aacl.78"
paper_digest_conference_doi: "10.18653/v1/2026.findings-aacl.78"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-aacl.78/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-aacl.78.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6ea0001e48e7b49cb997cfb40a9ed1a498eacb8e60552d0ba659dadc7c94368f"
paper_digest_api_reader_plan_sha256: "cdfb9a903434e72483dddff42bac9cd80539858b10f969c0951308440b022ecb"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "797eda635a618a941d67bc3bea63066c8bfd04407890a1b24056d70b66044270"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ff7def8fe54cb8d2f4a89241ac911eefd37f3e9922cd02d35cc5c35e21706d7c"
paper_digest_api_reader_author_count: 15
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fea1c0fa8dc757b144171ee358ab2f48f52113f3f2c1aaaddfd139640a48b9ca"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.literature-review","label":"文献综述方法"},{"facet":"task","id":"task.audio-editing","label":"音频编辑"},{"facet":"task","id":"task.audio-generation","label":"音频生成"}]
paper_digest_primary_method: "文献综述方法"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "ac79a977940c8e16d3275ff1fdbec1a412d4c933980f42b010f1149c955a812a"
paper_digest_publication_view_raw_page_sha256: "a7c5ba4e95a79395bad2eeb4b07613d66c0992b5ad83ae89cdd12640da6350de"
paper_digest_publication_view_derivation_sha256: "35cfe1f0ab97ccb8eb61204b8693709ac2e143a3dd5bb9e9e809bb9fe6e4e6c7"
paper_digest_publication_view_article_sha256: "624121d5a6b2e9ff8d3eaa451ba6e4437db3322c93ecb7a377c497278e6092fc"
---

# 📄 基础模型时代的音频编辑综述：任务分类、两类范式与评测资源

> 英文题目：*Audio Editing in the Era of Foundation Models: A Survey*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.78`
> DOI：`10.18653/v1/2026.findings-aacl.78`
> Track：Findings of AACL 2026



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.78/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.78.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[文献综述方法](/audio-research-portal/papers/?concept=method.literature-review)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.5/10 | 技术严谨 5.4/10 | 实验充分 5.6/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：综述

## 👥 作者与机构

- Changhao Pan：机构信息未能从会议 PDF 纯文本可靠映射
- YiFei Fan：机构信息未能从会议 PDF 纯文本可靠映射
- Fan Zhuo：机构信息未能从会议 PDF 纯文本可靠映射
- Yifu Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Wenxiang Guo：机构信息未能从会议 PDF 纯文本可靠映射
- Yu Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Zhiyuan Zhu：机构信息未能从会议 PDF 纯文本可靠映射
- Rui Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Shengpeng Ji：机构信息未能从会议 PDF 纯文本可靠映射
- Chenyuhao Wen：机构信息未能从会议 PDF 纯文本可靠映射
- Jiayang Xu：机构信息未能从会议 PDF 纯文本可靠映射
- Ke Lei：机构信息未能从会议 PDF 纯文本可靠映射
- Xiaoda Yang：机构信息未能从会议 PDF 纯文本可靠映射
- Jingyu Lu：机构信息未能从会议 PDF 纯文本可靠映射
- Zhou Zhao：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 音频编辑以一段已有的合成或真实录音为输入，按用户指令改写指定语言内容、声学条件或声源实例，同时保持非目标内容与时间连贯性，覆盖语音、音乐与环境声。早期流程依赖数字音频工作站与信号处理工具，手工成本高且需要专家经验，难以实现语义级与指令级操控。直接套用从零合成的生成模型缺乏对原录音的局部定位与非目标保留约束，容易造成过编辑或边界不连续。现有综述多围绕音频语言模型或通用生成组织文献，缺少以编辑成功与保留为双重目标的统一任务划分与方法对照。

**核心思路与方法架构：** 与生成中心综述相比，本文增量在于提出按被编辑信息层划分的声学编辑、语义编辑与实例编辑 3 大类 12 项任务，并对应组织编解码语言模型、扩散与流匹配模型、指令接口与智能体编排等实现路径。以一条含人声与狗吠的录音为例，系统先将波形转为离散词元序列或连续梅尔频谱图与隐变量，再由文本指令、掩码区域或参考音频确定改写范围与目标条件，仅重生成目标片段并拼接保留其余部分。词元路线依托自回归填补与上下文续写，适合语言内容与说话人结构的局部改写，但受编解码压缩与误差传播影响；连续路线依托条件去噪、隐变量逆变换与流变换，擅长高保真重建与细粒度声学控制，但依赖准确定位与保留约束。训练式路线更新模型参数以拟合配对或指令三元组，免训练路线冻结预训练生成器并在推理期施加逆变换、注意力调制或掩码约束，两者在冻结与更新边界上形成互补。

**关键实验与核心代价：** 本文为资源型综述，未开展新的受控对比实验。在第 6 节表 2 的资源盘点中，音乐类 Slakh2100 标注 145 小时与 2100 条，高于同表同口径下 MUSDB18 的 ∼10 小时与 150 条，原文将此类规模差异归为指令对齐瓶颈，并建议以词错率（WER ↓）度量编辑成功而未给出双方 WER 数值对照。原文系统归纳指令遵循、保留与局部性、时间结构一致性、质量与自然度 4 个评测维度，涉及字错率（CER ↓）、平均意见分（MOS ↑）、感知语音质量评估（PESQ ↑）及短时客观可懂度（STOI ↑），但未在同一基准下给出两种编辑方法的双方数值与高低方向，故原文未提供可核对的关键定量结果。主导代价来自逆变换误差导致非目标区漂移、注意力定位失准与掩码质量不足，以及合成配对带来的分布偏差，原文未报告统一的延迟或显存实测。

**适用边界与深读导览：** 结论仅在单声道、基于基础模型的编辑范围内成立，未覆盖双耳与多通道 Ambisonics 空间编辑，也明确排除以溯源验证为目标的水印与篡改检测及传统信号处理深挖。附录 D 给出组合指令的归属规则与复合示例，附录 E 列出时间定位、语义标注与配对构造三类工具，评测部分强调人工听测对自动代理的校准作用。欲深究离散与连续表示的失效差异可查阅第 3 节与附录 C，欲复用训练式与免训练式机制划分可对照第 4 节与第 5 节及相应图示，资源清单可查第 6 节表 2。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从生成到改写：音频编辑的任务定义与三层划分

音频编辑与音频生成目标不同。生成是从零开始创造声音，编辑是修改已有录音，使其满足用户需求，同时保留与任务无关的声音内容与时间连贯性。改动可以是细粒度局部修复，也可以是覆盖全时的风格切换，涉及内容、背景、风格、说话人身份或声学条件。早期工作依赖数字音频工作站与信号处理工具，需要大量人工与专业知识。近年来扩散模型与音频语言模型推动范式转向数据驱动与基础模型主导，实现更灵活的语义理解与指令控制。

为回答模型到底改了音频中哪一层信息，综述提出统一分类框架，将任务分为声学编辑、语义编辑与实例编辑 3 类，共覆盖 12 种细粒度任务。下图按 3 列展示该框架，每列用不同底色与波形风格区分信息层级，并配有自然语言指令与转写示例。阅读时可先看列标题把握划分依据，再对照每行波形变化与文字指令，理解可控性、定位与保持要求如何随目标变化。

[![原论文 Figure 1：Taxonomy of audio editing tasks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/44c727969ae6/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/44c727969ae6/figure-1.png)

*论文图 1：三列任务分类总览：声学、语义与实例编辑的波形与指令示例对照（原论文 Figure 1）。*

图中左侧蓝色区域为声学编辑，包含响度与音量编辑、降噪与修复、混响编辑与音频均衡 4 行。每行左右波形分别表示改前与改后，中间配有喇叭、降噪、房间与均衡曲线图标，指令如调高人声、去除背景噪声、降低房间混响与使音频更明亮。中间绿色区域为语义编辑，语言编辑以 I went to the park on Monday 变为 Friday 为例，表情编辑以更开心为例，风格编辑以更正式为例，均保留说话人与伴奏连贯性。右侧橙色区域为实例编辑，以狗吠换车喇叭、删除狗吠、插入门铃与叠加人群氛围为例，用分叉与汇合箭头表示替换、分离、插入与叠层。

3 类划分依据是主要被改的信息层，而非互斥标签。去除无结构噪声属于声学编辑，将可辨识背景声作为独立声源去除则属于实例删除，修改房间响应仍属于声学编辑。替换词语同时保留音色属于语义编辑，更换说话人则属于实例编辑。复合请求可能跨类，例如去除录制嘶声同时将交通环境换为鸟鸣，兼具声学修复与实例编辑。非目标内容的意外变动应视为保持失败，而非额外编辑任务，这对后文评测中改对与保住的分离测量十分关键。

### 两类生成骨干如何变为编辑器：离散词元与连续扩散

在基础模型时代之前，早期神经编辑方法围绕局部重建与属性控制展开。基于生成对抗网络的语音修复重建缺失或损坏的时频区域，支持局部修复。对抗式基于文本的语音编辑修改语言内容与情感属性区域。这些方法规模与泛化能力有限，但提出局部生成、上下文感知重建、边界一致性与属性条件编辑等核心思想，为后续离散词元填充与连续潜变量约束提供了问题雏形，也揭示了编辑必须同时处理目标生成与非目标保持的双重压力。

基于编解码词元的语言模型将编辑看作离散词元序列上的条件生成。连续音频先被压缩为紧凑词元，目标区域通过自回归延续、填充或选择性重生成完成改写，并以上下文、提示词或任务控制为条件。AudioLM 以语义与声学词元表示语音，VALL-E 以说话人提示实现零样本合成，MusicGen 将思想扩展到文本控制音乐生成，SoundStorm 以并行迭代提升解码效率。VoiceCraft 将目标区域视为填充区间，实现不重生成整句的零样本语音编辑，SpeechX 以离散词元统一编辑、提取与转换，后续工作加入多区间、背景感知与幻觉抑制。

扩散与流匹配模型在连续声学空间中描述编辑，如梅尔频谱图或音频潜变量。它们不填充离散词元，而是通过条件去噪、潜变量反演或连续流变换改写音频，适合高保真重建、区域细化与复杂场景细粒度声学控制。WaveGrad 、 F5-TTS 、 MegaTTS 3 、 AudioLDM 、 Moûsai 与 Stable Audio 等生成模型奠定迭代去噪基础。编辑方法据此适配全样本合成，FluentSpeech 与 DiffEditor 用于语音细化与边界一致，uSee 引入环境条件声学控制，CosyEdit 以流匹配提升区域一致，AUDIT 、 PPAE 、 AudioMorphix 与 MelodyFlow 分别探索指令引导、事件定位、参考引导与音乐潜变量编辑。

原文未披露统一采样率与帧级维度，故无法给出贯穿的 1 秒张量形状追踪，只能从表示层面比较两条路线。指令与多模态界面将高层控制转化为编辑条件与保持约束。早期工作将用户请求转为任务级或词元级控制，统一编辑、提取与转换，后期加入多区间、背景感知与非目标保留。AuK 结合语言条件与整流流生成语音，Audio-Omni 以多模态大语言模型耦合扩散变换器，支持语音、音乐与通用音频生成与编辑。智能体编辑更进一步，以大语言模型理解复杂请求、分解步骤并调用专用模型与处理工具，如 MusicAgent 、 WavCraft 、 AudioAgent 与 Loop Copilot 支持多轮交互，RIME 与 PO-EMS 工具包面向音乐后期制作。这类系统本身不是生成骨干，其效果依赖规划、工具选择与多步保持。

### 学到编辑能力：三类监督如何构造配对与指令

有监督编辑从成对、伪成对或指令式监督中学习编辑行为，直接优化编辑成功、非编辑区保留与输出自然度，对预定义或用户指定的改写提供稳定控制。综述按监督与条件机制分为 3 类。任务专用训练面向语音编辑、韵律校正、声源分离与音乐分轨等固定功能，依赖转写、掩码、对齐信息、语言查询或声源标签等结构化条件。参考与属性训练以外部示例、风格样本或属性标签指定方向，指令训练以三元组形式用自然语言统一操作、区域、风格与保留要求，从模板指令走向开放组合。

下图概括有监督编辑的完整流程，分为目标条件、数据生成与编辑训练 3 段。阅读时可沿从左到右顺序，先看左侧如何用任务、参考与指令 3 种条件定义改写目标，再看中间如何用传统信号处理或大语言模型加语音合成构造配对数据，最后看右侧基础模型如何通过参数更新学到编辑映射。注意中间虚线上下两条路线分别对应无需语义改写的声学变换与需要语义改写的内容生成，有助于理解数据偏差来源。

[![原论文 Figure 2：Overview of training-based audio editing methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/44c727969ae6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/44c727969ae6/figure-2.png)

*论文图 2：有监督编辑三阶段流程：目标条件、数据合成与基础模型训练（原论文 Figure 2）。*

图中左侧纵列对应第 4.1 至 4.3 节，上方任务行以节奏校正为例展示源波形与编辑波形差异，中间参考行展示参考音频、源音频与编辑结果 3 段紫色波形，下方指令行以去除狗吠为例展示指令文本与源和目标波形。中间上半以传统信号处理方框连接左右波形，表示直接变换构造配对。下半以转写 A boy is sitting on the bench 输入大语言模型，输出目标转写与替换 “a boy” 为 “a girl” 的编辑提示，再与原始波形共同送入语音与音频生成模型，合成目标音频。右侧基础模型方框带火焰图标表示可训练，上方紫色波形输入，下方紫色波形输出。

代表性进展显示从专用到开放的演进。语音编辑早期以部分推理、双向融合与对齐感知声学文本表示降低伪影，后期以上下文韵律与注意力边界缝合改善连贯。实例操作以语言查询分离混合中的目标声或乐器。参考训练如 DeepAFx-ST 迁移制作风格，属性训练解耦语言内容与外在因素，以目标情感为条件实现情感转换。指令训练以 AUDIT 的增加、删除、替换、修复与超分为起点，经 SAO-Instruct 与 MMEdit 扩展到自由指令、重排与属性修改，并延伸到语音与音乐。这种稳定性的代价是对训练覆盖的依赖，在指令对齐数据稀缺时多依赖合成配对，易引入分布偏差。

### 不动参数改音频：反演、注意力与掩码三路推理

免训练方法复用预训练生成模型，不更新参数，主要在推理时通过反演、注意力与掩码约束实现编辑。综述强调这类方法多组合使用，以兼顾定位、保持与可控性。由于自回归词元模型不易做免训练编辑，本部分聚焦非自回归范式，尤其是扩散模型。核心难点不仅是生成合理目标音频，更要强制编辑局部性，使改写区满足条件而周围内容在感知上不变，这对重叠声源、长语音与稠密音乐尤为困难。

下图展示免训练编辑的推理走向，可分为反演阶段与编辑路径两大部分。阅读时可从左侧源音频出发，沿中间反演轨迹看到潜变量如何被映射到噪声空间，再沿下方编辑轨迹看到掩码与注意力如何共同约束重生成。图中雪花图标表示参数冻结，箭头表示信息流向，左右两侧转写对比直观显示语义改写目标。注意上方与下方两条路径分别对应重建与改写，有助于理解保持与修改的权衡。

[![原论文 Figure 3：Overview of training-free audio editing methods.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/dc51434aad15/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/dc51434aad15/figure-3.png)

> **图片来源：** 原论文 PDF 第 6 页 Figure 3（出版显示裁切）。

*论文图 3：免训练编辑推理路径：反演、掩码与注意力共同驱动改写（原论文 Figure 3）。*

图中左侧紫色波形为源音频，配有转写 Alice is flying a kite in the park 。中间斜置条块标注 \(Z_{0}\) 、 \(Z_{t}\) 与 \(Z_{T}\) ，表示第 5.1 节反演映射的潜变量序列。下方浅蓝方框内标注 \(\tilde{Z}_{T}\) 至 \(\tilde{Z}_{t}\) ，表示待编辑的噪声起点，箭头指向右侧蓝色多块结构，分别标注第 5.3 节掩码引导编辑与第 5.2 节注意力修改。雪花图标出现在反演与重生成模块，表示冻结不训练。右侧紫色波形为编辑结果，配有转写 Alice is running around the park ，与左侧形成 flying 与 running 的动词替换对照。图像顶部虽有裁切，但反演、掩码与注意力 3 路标签与波形对应关系依然清晰。

3 类机制各有侧重与失效模式。反演将源音频映射到潜变量、噪声或轨迹空间，再修改条件或采样路径，DDPM 反演、潜变量反演与常微分方程反演均有应用，后续以抑制结尾伪影、放宽提示约束与解耦控制改善保持。注意力修改复用或调整内部模式，交叉注意力利用文本音频对应定位事件，自注意力保留音乐结构，已扩展到整流流与扩散变换器。掩码在波形、潜变量或声源分量空间指定改写位置，显式时频掩码支持修复，优化掩码支持分离，潜通道与相似度掩码支持音色迁移。掩码质量直接决定边界伪影与过改或欠改风险。

### 可用的粮食与量尺：数据集、构造工具与四维评测

公开音频数据集多为可迁移监督，而非直接编辑配对。语音资源覆盖直接编辑基准 LibriSpeech-Edit ，以及大规模生成资源 Emilia 与 WenetSpeech4TTS ，还有面向对话与会议的 DailyTalk 、 SeniorTalk 与 AliMeeting ，支持内容改写、音色保持与长上下文修改。音乐资源覆盖分轨与符号结构 Slakh2100 、 MUSDB18 与 MAESTRO ，语义控制 MusicCaps 与 MTG-Jamendo ，音高音符 GTSinger 与 NSynth 。通用音频覆盖事件标注 AudioSet 、 FSD50K 与 ESC-50 ，字幕监督 AudioCaps 、 Clotho 与 WavCaps ，以及含噪混响 VoiceBank 加 DEMAND 、 WHAM 与 DNS Challenge 。指令对齐的三元组仍然稀缺，系统多依赖合成配对。

数据构造工具将原始音频转为可编辑监督，按产物分为 3 类。时间定位决定何处改写，语音常用 Praat 人工检查、 MFA 强制对齐与 WhisperX 词级时间戳，说话人活动用 pyannote 与端点检测，通用音频用 PANNs 与声谱变换器检测边界，音乐用 CREPE 与 RMVPE 提取基频，ROSYOT 与 MusicYOLO 给出音符起止。语义标注为区域赋予描述，转写用 Whisper ，事件标签用检测模型，情感用 emotion2vec ，音频语言模型辅助字幕生成。配对构造定义目标输出，可控合成用 MaskGCT 与 StyleTTS ，音色转换用 AutoVC ，退化仿真加噪加混响，分离重混用 Spleeter 、 Demucs 与 AudioSep 构造增删替换叠加对。

评测需同时回答是否改对与是否保住，综述归纳为 4 维。指令遵循看编辑后是否满足文本要求，语音用 WER（词错误率） / CER（字错误率）衡量转写偏差，用 emotion2vec 表征评估情感，一般音频用 CLAP（对比语言音频预训练）音频文本相似度作为语义代理，音乐分解为标签预测、事件分类、音高与节奏误差。保持与局部性量化非目标区不变，常用说话人嵌入余弦相似度，以及波形、频谱或嵌入级对比，局部性要求惩罚欠改与过改。时间结构一致性考察连贯性，边界误差、 WDTW（词级动态时间规整）词级时间保真、旋律准确率、 Rhythm F1 、动态相关与 MuseCPBench 结构保持均有应用。质量自然度以 MOS（平均意见分）听测为直接依据，以 MOSNet 、 DNSMOS 与 NISQA 为可扩展估计，参考型场景用 PESQ 、 STOI 、 SI-SDR ，以 FAD 衡量分布质量。

近年基准趋向多维联合评测。SpeechEditBench 评估双语原子与组合语音编辑的目标成功、非目标语言保持与联合成功，MMAE 扩展到语音、音乐、声音及其混合的多轮编辑与实例级细则，AuditScore 、 AuditEval 、 TTA-Bench 、 AudioEval 与多模态大模型裁判进一步结合感知质量、指令相关与源保真。但自动代理只能捕捉局部，文本相似反映语义而非保持，语音准确率与说话人相似度难迁移到音乐，质量预测器能发现伪影却无法判断改写正确性。人工听测对主观风格、指令跟随与复杂编辑仍不可替代，可靠基准需显式标注目标区、操作、保持区与控制信号。

### 离散与连续为何各有短板：表示、监督与控制的诊断

离散与连续表示带来不同失效模式。编解码语言模型将音频离散为词元序列，提供填充、延续与任务条件生成的紧凑接口，显式建模语言内容、说话人身份与局部时序，因而在语音编辑中有效。但编解码压缩可能丢失频谱细节，自回归延迟与误差传播在音色动态复杂的音乐与通用音频中更明显，弱语义边界、稠密混合与长结构约束易导致词元级错误、上下文漂移与保真下降。

扩散与流匹配模型在连续声学表示上运行，如频谱图或潜特征，更适合高保真重建、细粒度声学操控与目标区约束生成，能较好保留局部声学结构。但其编辑行为对目标定位、源条件、掩码设计与保持目标高度敏感，指令引导的潜扩散编辑已见成效，局部改动仍可能波及非目标区，尤其在声学分量强相关的音乐与复杂声景中。两类架构的共同难题是显式保持编辑区外区域，而非仅优化生成质量。

有监督与免训练反映不同习得假设。有监督从配对或指令监督直接优化改写成功、保留与自然度，在任务与数据分布明确时稳定，适合可靠指令跟随、属性控制与固定功能重复使用，但受覆盖与质量制约，合成配对易引入偏差，开放请求泛化有限。免训练通过反演、注意力修改或掩码约束挖掘基础模型已有能力，避免专用训练成本，适用于新提示、新领域或无配对数据场景，但可控性较弱，保持难以预测，质量依赖反演精度、注意力定位与改写保留分离的可靠性。两者互补，未来系统可能结合有监督适配与测试时定位修正。

综述亦指出缺失的消融与未验证范围。现有方法多受领域任务定义塑造，语音重文本替换与自然度，通用音频重事件增删替换，音乐重和声节奏配器与长结构保持，远非统一框架。真实录音将语义事件、音色、纹理、背景氛围、节奏、空间线索与混响耦合在单一波形中，要求同时定位可编辑区、修改目标属性并在音色、时序、响度与声学连贯上保持上下文。重叠声源、长语音、稠密声景与音乐边界弱或隐式，亟需解耦与对象感知的源感知表示、结构化控制信号与迭代自验证、多阶段校正。

### 能用与不能用：范围边界、伦理与复现核对

本综述聚焦基础模型时代，骨干为大规模生成模型、音频语言模型、编解码语言模型、扩散模型与流匹配框架。早期统计参数、传统信号处理流程与任务专用小模型仅作背景，不作详细梳理。研究对象以单声道为主，立体声、双耳或多通道高阶 Ambisonics 等空间音频涉及空间渲染、房间声学与感知定位，已明确超出范围。水印嵌入与篡改检测以可追溯与验证为目标，不修改输入的声学、语义或实例层，也不在讨论之列。

面向实用的挑战集中在 3 方面。复杂编辑面对纠缠声景，领域专用定义难以统一任意分量精确修改与无关保持。开放域稳健性在噪声、混响、重叠声源、长依赖或模糊意图下不稳定，既要将指令定位到正确声学目标，又要在复杂混合中保持非目标。忠实评测存在基准错位，生成、标注、字幕理解与推理资源缺乏指令、输入与输出三元组，易将生成质量与编辑质量混淆，且编辑需联合测量目标修改、非目标保持、声学自然度与指令遵循，四者相关但不等价。

复现核对需区分代码、权重与数据三件事。原文在引言末尾给出伴随仓库链接，但正文未说明代码覆盖哪些方法、是否提供可运行权重与环境配置，数据集多为第三方公开资源的转用与合成，许可与人物声音、演唱与版权音乐的使用需自行核对。附录 A 说明纳入标准与排除范围，附录 B 对比既有综述，附录 C 比较离散连续表示与有监督免训练范式，附录 D 给出任务边界与复合示例，附录 E 梳理时间定位、语义标注与配对构造工具，附录 F 展开未来方向，可作为复现起点。试听页若可访问，建议对照基线辨别改写成功与保持失败，不凭主观印象外推。

选型上，任务明确且需重复调用的固定功能宜用有监督方案，以稳定性换取数据构造与训练成本。开放域、低资源或新提示探索可用免训练方案，但需校验反演误差、注意力定位与掩码质量，警惕边界伪影与非目标漂移。长语音、密集声景与音乐应显式给出时间区域、事件边界、说话人标签、声源掩码或声学属性等结构化控制，降低自由指令歧义。涉及人声身份、情感、背景与音乐改写时，应遵守数据许可与使用政策，考虑来源追踪、水印与篡改检测等防护，不将逼真改写用于冒充或误导。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：综述未给出统一信号规格，覆盖语音、音乐与通用音频，提及梅尔频谱图与音频潜变量等连续表示及离散词元序列，未披露统一采样率、帧率、码率、前瞻延迟与实时系数
- **训练与评测数据**：训练与评测资源以公开数据集转用为主，包括语音直接编辑基准与大规模生成对话会议语料，音乐分轨符号字幕与演唱语料，通用事件字幕与含噪混响语料，缺乏统一指令输入输出三元组，多依赖合成配对与适配资源
- **算力与训练耗时**：原文未披露统一训练硬件配置，未报告 GPU 型号数量、训练步数与耗时，综述性质决定其不涉及单一模型训练开销，推理硬件亦未统一说明
- **核心超参数与配置**：原文未披露统一优化器、学习率、批大小、层数维度、码本规模、温度或损失权重等超参数，各引用方法沿用各自基础模型配置，未做横向统一
- **推理速度与部署开销**：原文未披露统一延迟、吞吐、显存或参数量等推理代价，未报告实时系数、首包延迟或分块流式开销，不同范式在自回归延迟与迭代去噪步数上差异未量化比较
- **开源产物与协议状态**：原文在引言末尾给出伴随仓库链接，正文未说明代码覆盖范围、权重提供与数据下载方式，是否可直接运行未知，使用前需核对仓库说明与数据许可
- **附录与补充材料要点**：附录 A 明确纳入与排除标准，附录 B 对比既有综述，附录 C 比较离散连续表示与有监督免训练范式，附录 D 给出任务边界与复合示例，附录 E 梳理定位标注与配对构造工具，附录 F 展开复杂编辑稳健性与忠实评测挑战

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.0/10** | 创新 6.5/10 | 技术严谨 5.4/10 | 实验充分 5.6/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：综述
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.findings-aacl.78`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-aacl.78/) · [官方 PDF](https://aclanthology.org/2026.findings-aacl.78.pdf)
- DOI：`10.18653/v1/2026.findings-aacl.78`
- Track：Findings of AACL 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：提出声学、语义与实例3大类12项任务分类，并在附录D给出跨类复合指令归属规则与边界示例。

- 核心优势：系统汇总跨语音音乐环境声数据集规模与配对情况，明确指令对齐三元组稀缺瓶颈及其单声道适用边界。

- 核心优势：对比离散词元填补与连续扩散去噪双路线失效差异，并归纳训练式三分支与免训练三机制的互补取舍。

- 主要短板：作为资源型综述未开展新的受控对比实验与听测，未在同一基准下给出编辑方法的双方数值对照。

- 主要短板：仅给出两条纳入排除准则，未披露系统检索库、检索式与去重筛选流程，严谨性存在缺口。

- 主要短板：伴随仓库仅给链接未说明代码完整度、文档与许可，且未发现可验证官方资源URL。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
