---
title: "GUIDE: Guiding Internal Evidence with Language Instructions"
date: 2026-12-01
draft: false
description: "针对多模态模型只控输出不管证据依赖的问题 GUIDE 以分组低秩适配与指令门控实现证据级可控路由在 6 个数据集上保持 91.1% 至 93.8% 的同答案率与 0.84 的字幕相似度并将门控响应推至 0.63 代价是证据划分仍为操作性近似且缺乏大规模开放部署验证。"
tags: ["LoRA", "多模态学习", "语音", "语音情感识别", "通用多模态问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语言指令如何调控多模态证据依赖"
paper_digest_original_title: "GUIDE: Guiding Internal Evidence with Language Instructions"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2440"
paper_digest_workbench_source_sha256: "687a9a511eebe3cfdb9368deb786756f3338f075fb6dcd59c352dc57b5e0beb2"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2440/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2440.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "通用多模态问答"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多模态模型只控输出不管证据依赖的问题 GUIDE 以分组低秩适配与指令门控实现证据级可控路由在 6 个数据集上保持 91.1% 至 93.8% 的同答案率与 0.84 的字幕相似度并将门控响应推至 0.63 代价是证据划分仍为操作性近似且缺乏大规模开放部署验证。"
paper_digest_reader_sections: [{"heading":"只控输出不管证据依赖是多模态指令跟随的盲区","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"GUIDE 用分组适配与指令门控把语言变成证据路由器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"分组低秩分支与状态相关门控如何协同调制证据通路","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"相同答案下证据依赖发生系统性再分配且扰动稳健性提升","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"解码全程持续调制与扩展指令对比及人工语义保持","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分组结构与动态门控各自贡献多少与仅提示词为何不足","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"操作性干预的边界与复现部署前必须确认的前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Caren Han"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Hyunsuk Chung"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jinwoo Kim"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Seungyeon Ji"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kyungreem Han"}]
paper_digest_abstract_sha256: "3c981f68075bd00c18fe61151449abb9e3ee8e17697271fa16afc675d2d02ab9"
paper_digest_sidecars: {"citation.bib":{"sha256":"ed7765c1dad2d255ea4a82c889873467a9734ba9f2c937630b85a5b0b16960cf","url":"/audio-research-portal/client/papers/2026-12-01/conference-e95ff3d1c0b5dfdc34e63dc6/citation.bib"},"citation.json":{"sha256":"20d70e93221a408358eba6c701749463cd2d89f850e8b37ff53d293ddcee2038","url":"/audio-research-portal/client/papers/2026-12-01/conference-e95ff3d1c0b5dfdc34e63dc6/citation.json"},"citation.ris":{"sha256":"c5c1dde79915bd7bb7078e44253120bc8637cedabd82f8688651505d2d99a6f6","url":"/audio-research-portal/client/papers/2026-12-01/conference-e95ff3d1c0b5dfdc34e63dc6/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"099d511e7f0588eb64235e4ceae0ca23234c4c6222e7113d26790917eb471783","url":"/audio-research-portal/client/papers/2026-12-01/conference-e95ff3d1c0b5dfdc34e63dc6/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2440"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2440"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2440"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2440/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2440.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "45c2c97508f7ca5128406baca0e693e0d9221eabfa69c181fb8890c886bc4e03"
paper_digest_api_reader_plan_sha256: "c79fdfbec66fffa363e404608d877c6150e4701912b785f1928d7da1fbd38a0f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "60a760978b2e5fb9668d53e4ed264f174001245860e664674f1799323a62a8fd"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cbfc2e85a12ca83e99166bbddda20d3544563a198a2af3dc733d809fcfe9967b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "655d04f65b4a2a97fd1dc923867aa98be878995893e5c872872458fa8b1faa32"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "990ca811437231ddbc270aa8767727ffb24f03a5b2aead2ed0790f8c489a42a5"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"}]
paper_digest_primary_method: "LoRA"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语言指令如何调控多模态证据依赖

> 英文题目：*GUIDE: Guiding Internal Evidence with Language Instructions*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2440`
> DOI：`10.18653/v1/2026.findings-emnlp.2440`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2440/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2440.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)；[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Caren Han：机构信息未能从会议 PDF 纯文本可靠映射
- Hyunsuk Chung：机构信息未能从会议 PDF 纯文本可靠映射
- Jinwoo Kim：机构信息未能从会议 PDF 纯文本可靠映射
- Seungyeon Ji：机构信息未能从会议 PDF 纯文本可靠映射
- Kyungreem Han：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 多模态推理、分类与生成需综合图像、文本、语音与视频线索并输出答案、类别或描述序列，现有指令遵循主要约束生成文字而缺少对内部证据通路的显式调节。由于相关学习偏好高预测性捷径，外观、背景、人口统计、运动或声学线索可在相同预测下替代语义关系、交互或 OCR 文本证据。提示工程、可控解码与静态参数高效适配只能改变输出或注意力分布，无法在推理时按语言指令持续放大或抑制特定证据的函数贡献。

**核心思路与方法架构：** 与单分支静态 LoRA 或纯提示控制相比，GUIDE 保留冻结多模态主干与原始任务损失，仅新增按任务证据分类组织的分组低秩分支与由指令表征和当前隐状态共同预测的独立门控。同一条样本以多模态输入与证据偏好指令共同输入，指令嵌入与层隐状态经门控网络产生 0 到 1 之间多路并存的权重，预训练权重矩阵叠加多组门控加权的低秩增量后完成推理或逐词解码，门控在自回归生成中每步更新并在同层共享。分组数量随数据集证据结构取 4 到 6 组且秩固定为 8，训练仅更新分组适配参数与门控网络并以门控正则约束选择性激活，从而在不改输入表征与任务目标的前提下分离输出可控与证据可控。

**关键实验与核心代价：** 在以 Accuracy (%) 与 F1 Score (%) 为任务指标的 GQA 推理与 MM-IMDb 分类扰动稳定性评估中，语义聚焦与背景抑制指令在颜色偏移与背景替换下保持较高稳定性，而外观聚焦指令在颜色偏移下退化最快，同答案行为量化显示重路由未改变多数预测，GQA 同预测率为 93.8%，高于 TextVQA 的 91.8%，MM-IMDb 同预测率为 92.1%，高于 RAVDESS 的 91.1%，Flickr30K 描述相似度为 0.84，同时门控调制响应 GMR 为 0.51 到 0.63 且功能依赖变化 ΔRS 为 0.16 到 0.20。消融显示完整模型在调制、依赖变化与扰动鲁棒性上同步高于去分组、静态门控与纯提示控制，50 个 Flickr30K 样本的 11 人人工评测在 1 到 4 分量表上外观聚焦对齐为 3.82，高于语义聚焦的 3.76，总平均对齐与保留分别为 3.72 与 3.59。代价侧仅称轻量分组低秩适配开销明显小于全量微调，主干冻结而秩固定为 8，未报告延迟、吞吐或显存实测。

**适用边界与深读导览：** 结论成立依赖于粗粒度操作性分组与近似扰动评估，分组未实现语义解耦且扰动可能同时影响多类证据，大规模开放式智能体与真实部署场景尚未验证，证据抑制不应视为公平性或去偏保证。深读可对照下方方法概述查门控与度量公式，对照实验结果查同答案行为与消融表以核对调制与鲁棒性的对应关系，再对照细节详述查主干、超参与人类评测协议。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只控输出不管证据依赖是多模态指令跟随的盲区

多模态大模型常能按指令决定生成什么却难以按指令决定依赖什么证据。同一道视觉问答可能同时被物体关系、OCR 文本、视觉属性或背景语境支撑模型在相关性驱动下会沿用捷径线索即使指令要求关注动作或忽略外观输出变化也未必伴随证据依赖的系统变化。已有提示工程、指令微调、可控生成、注意力操控与视觉定位多聚焦输出可控对内部特征级依赖缺乏显式调节而偏差缓解多在训练期降低数据集偏置难以在推理期按用户指定切换证据。

为建立相同答案不同证据的直观认识下图用滑雪问答展示两条指令如何引导不同内部通路请沿从左至右的输入、语义指令与外观指令三栏对比高亮区域与文字标注。左侧为原始图像与问题及正确答案中间与右侧分别对应语义聚焦与外观聚焦的证据强调与最终答案注意答案一致但依赖线索完全不同。

[![原论文 Figure 1：Motivation of GUIDE. Given the same input image and question, different language instructions…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0d80ee0bd55f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0d80ee0bd55f/figure-1.png)

*论文图 1：同一滑雪问答在语义与外观指令下保持相同答案但依赖不同证据示意（原论文 Figure 1）。*

图中显示左侧为雪地滑雪者问题为人物在做什么正确答案为滑雪。中间语义分支以绿色高亮身体运动、滑雪板移动与雪道轨迹右侧外观分支以蓝色高亮护目镜、黄色服装与服装颜色两路最终答案均为滑雪。该对比说明输出可控与证据可控可以分离也是 GUIDE 要解决的核心矛盾即让模型在输入相同而指令不同时保持输出相近但通路激活与功能依赖显著不同。

原文将问题形式化为模型对输入与指令的映射目标是调节证据通路的贡献而非修改任务目标或输入表示。评估需同时看通路调制与功能依赖包括门控激活响应、受控扰动分析、通路调制量与自回归解码动态。为此需要按数据集定制证据分类并用分组适配提供可干预的操作空间而非假设表征已完全解耦。

### GUIDE 用分组适配与指令门控把语言变成证据路由器

与单共享低秩适配、静态路由与仅提示词控制相比 GUIDE 保留冻结基座与原始任务目标新增按数据集定制的分类对齐分组分支与指令状态联合门控。GQA 用物体、关系、动作、属性、背景与人口统计 6 组 TextVQA 用语义、OCR 文本、外观与背景 4 组其余数据集用 5 组。原文未披露采样率、帧长、码率与特征维度等信号规格披露秩为 8 分组数为 4 至 6 门控正则系数为 0.01。

整体数据流覆盖从多模态编码到分组调制再到冻结解码与扰动评估的闭环下图展示指令编码器、门控权重、分组适配器与评估模块的位置关系请重点看箭头指向的主路径与汇合点。左侧输入与问题进入冻结基座顶部指令进入门控控制器中间 4 路适配经加权求和送入解码器底部为扰动探针与调制评估。

[![原论文 Figure 2：Overview of GUIDE, an instruction-conditioned evidence routing framework for controllable…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0d80ee0bd55f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0d80ee0bd55f/figure-2.png)

*论文图 2：分组适配器与指令门控协同实现证据路由及扰动评估的整体框架（原论文 Figure 2）。*

图中显示左侧冲浪图像与音频波形及问题共同进入冻结多模态基座基座包含视觉编码器、音频编码器、文本编码器与多模态投影所用基座包括 Qwen3-VL-30B 与 Qwen3-Omni-30B 等。顶部语义指令经指令编码器输出 0.7、0.2、0.1 与 0.1 4 路门控权重分别对应语义、外观、背景与人口统计适配器加权求和后送入冻结解码器右侧在相同答案下呈现不同热图与柱状分布底部为 4 类扰动探针与门控响应及依赖敏感度的评估示意。

以滑雪样本贯穿为例图像与问题经冻结基座得到隐状态指令嵌入与当前隐状态拼接后经线性加 S 形函数得到每组 0 至 1 的独立门控允许多路并存并随推理演化。分类任务从最终表示聚合门控生成任务在每个解码步重新计算并在同层共享。原文未披露具体张量形状、帧率变化与通道维度故只能确认模块顺序与汇合逻辑无法复述逐层形状。

### 分组低秩分支与状态相关门控如何协同调制证据通路

#### 证据族与操作组的划分

高层证据族跨数据集共享大类划分，涵盖语义交互、外观属性、环境背景、运动时序、声音线索、人口统计外观与 OCR 文本等，操作路由组则按数据集证据结构细化。以 GQA 为例，语义族细分为物体、关系与动作 3 组，外观族由属性组承担，再配背景组与人口统计组，共 6 组。TextVQA 另设 OCR 文本族，共 4 组。

MM-IMDb 区分叙事语义与人物交互关系，并保留海报外观、背景风格与人口统计线索，共 5 组。CREMA-D 与 RAVDESS 区分面部表情、声音情绪、运动、外观与背景，各 5 组。Flickr30K 保留语义、交互、外观、背景与人口统计，共 5 组。划分遵循识别主证据、分离捷径关联线索、可扰动验证 3 条原则，需弱定位的区域由预训练多模态基座给出提议，无需额外监督与任务微调，只作粗粒度功能划分而不主张因果解耦。

指令族与证据族对应，包含语义聚焦、外观聚焦、背景抑制、运动聚焦与 OCR 聚焦等，并按数据集选用。训练与评估采用基础模板，另以改写与组合变体检验超出固定措辞的泛化，组合指令如在强调语义关系的同时忽略外观，用于考察冲突偏好下的连续调制。

#### 门控加权与状态演化

设指令表示为 \(eI\) 而隐状态为 \(ht\) ，则门控网络输出 \(C\) 维向量，各分量经 S 形函数独立映射到 0 至 1 区间，不作互斥归一，允许多条通路同时激活。权重更新为基座 \(W\) 加上各组低秩分支加权和，权重即对应门控值，指令可在推理期增强或抑制特定分支，同一输入在不同指令下形成不同加权组合。

门控同时依赖指令与演化状态，因而在生成过程中可逐层逐符号变化。同一层内各分组适配模块共享当步门控，分类任务从最终预测表示聚合各门控层的激活，生成任务在每个解码符号记录门控并先按符号平均再按门控层聚合。语义指令下语义通路在整个解码中保持较高激活，外观指令下外观通路激活提升，深层更偏语义而浅层外观较强，门熵随深度下降，同一预测可由不同依赖模式产生。

#### 训练冻结与双重度量

训练冻结全部预训练基座参数，只更新分组低秩参数与门控网络，损失为任务负对数似然加 Bernoulli 熵正则，正则系数为 0.01，促使门控趋向确信选择。门控无通路激活的显式监督，经由跨分组任务优化习得指令敏感调制，无需人工标注证据标签与显式解耦。优化采用 AdamW 优化器，学习率按验证性能在 0.0001 与 0.0002 间选择，秩固定为 8，批大小为 32 至 64，轮数为 5 至 10，组合分析另用 0 至 1 的插值系数刻画语义与外观的相对侧重。

功能依赖只在评估期用受控扰动度量，扰动不参与训练。语义对应物体遮挡与关系破坏，外观对应颜色抖动与纹理扰动，背景对应替换与模糊，人口统计对应匿名与发型遮挡，OCR 对应区域遮挡与字符破坏，运动对应乱序与模糊，声音对应音高扰动与谱掩蔽。门控响应取对比指令下同输入激活差的组平均，依赖敏感度取扰动前后对数概率差绝对值的期望，前者刻画激活变化，后者刻画预测层面的实际依赖变化，两者再经组平均与全集平均得到总体指标。

### 相同答案下证据依赖发生系统性再分配且扰动稳健性提升

评测覆盖推理、分类与生成 3 类任务共 6 个数据集。GQA 训练为 943,000 验证为 132,062 测试为 12,578 且用平衡划分以减弱答案偏置 TextVQA 为 34,602、5,000 与 5,734 MM-IMDb 为 2,142、1,071 与 1,072 CREMA-D 为 5,152、736 与 1,472 RAVDESS 为 1,470、490 与 491 Flickr30K 为 28,998、1,024 与 992。扰动仅在保留测试划分上执行训练未见扰动指令含模板、改写与组合变体基座跨 5 个模型验证趋势一致。

#### 指令对齐的门控激活

门控激活是否随指令系统变化是可控路由的第一证据下图为 GQA 在 5 种指令下 6 类通路的激活热图横轴为物体、关系、动作、属性、背景与人口统计纵轴为语义聚焦、外观聚焦、背景抑制、人口统计抑制与中性条件请对比行内峰值与列内抑制位置。颜色越暖表示激活越高右侧色条为 0 至 1 的门控取值。

[![原论文 Figure 3：Gate activation heatmap on GQA under different instruction conditions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0d80ee0bd55f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0d80ee0bd55f/figure-3.png)

*论文图 3：GQA 上五种指令条件下六类证据通路的门控激活热图（原论文 Figure 3）。*

图中显示语义聚焦行在物体 0.83、关系 0.79 与动作 0.84 处呈高激活而属性 0.31、背景 0.24 与人口统计 0.18 较低。外观聚焦行在属性 0.92 处形成唯一峰值其余为 0.33 至 0.41。背景抑制行在背景列降至 0.08 人口统计抑制行在对应列降至 0.05 同时保留语义三列 0.64 至 0.74 的较高值。中性行在 0.48 至 0.58 间相对均衡表明调制具有指令对齐的结构性而非随机波动。

#### 相同答案下的大幅调制

确认激活可调后需检验输出语义是否保持下表汇总 6 个数据集在语义与外观冲突指令下的输出一致性、门控响应与依赖变化前五行为同预测率而 Flickr30K 行为 0 至 1 的字幕相似度量纲不同需分别解读。请注意 GMR 越大表示通路变化越强 ∆RS 越大表示功能依赖再分配越大。

| Dataset | Output Consistency | GMR | ∆RS |
| --- | --- | --- | --- |
| GQA | 93.8 | 0.61 | 0.19 |
| TextVQA | 91.8 | 0.51 | 0.16 |
| MM-IMDb | 92.1 | 0.58 | 0.17 |
| CREMA-D | 91.7 | 0.55 | 0.18 |
| RAVDESS | 91.1 | 0.53 | 0.17 |
| Flickr30K | 0.84 | 0.63 | 0.20 |

数据显示 GQA 以 93.8% 的同答案率伴随 0.61 的门控响应与 0.19 的依赖变化 TextVQA 为 91.8% 与 0.51 及 0.16 MM-IMDb 为 92.1% 与 0.58 及 0.17 CREMA-D 为 91.7% 与 0.55 及 0.18 RAVDESS 为 91.1% 与 0.53 及 0.17 Flickr30K 为 0.84 与 0.63 及 0.20。即使冲突最强的语义与外观对比仍保持高一致性说明模型可用不同证据组合支撑相同预测而在所展示六行中 Flickr30K 的两项调制值最高生成任务的持续路由要求更高。

### 解码全程持续调制与扩展指令对比及人工语义保持

功能层面的再分配通过依赖敏感度条形图验证语义聚焦提高物体、关系与动作的敏感度并压低属性、背景与人口统计外观聚焦则将属性敏感度推至约 0.28 的峰值抑制类指令将目标列降至接近 0。反事实稳定性显示语义与背景抑制在颜色、背景与人口统计编辑下保持 0.89 至 0.98 的高稳定而外观聚焦在颜色偏移下仅 0.71 物体移除在所有指令下均降至 0.48 至 0.50 表明物体级证据仍具任务关键性。

#### 解码全程的持续调制

生成任务要求调制贯穿自回归全程而非仅偏置初始状态下图以骑车儿童与冰淇淋车为例对比语义聚焦、外观聚焦与外观抑制的字幕差异与门控轨迹请看文字高亮与底部 3 段曲线的分离趋势。上半为两组图像与 3 类字幕下半为解码步从 0 至 50 以上的语义、外观与背景 3 条激活曲线。

[![原论文 Figure 7：Instruction-conditioned decoding-time evidence routing on Flickr30K.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0d80ee0bd55f/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0d80ee0bd55f/figure-7.png)

*论文图 7：Flickr30K 上三种指令下字幕示例与解码步门控激活轨迹（原论文 Figure 7）。*

图中显示语义聚焦字幕强调骑行、行驶与居住区等动作关系外观聚焦字幕增加白色头盔、橙色自行车、浅色路面、白色车身与彩色菜单等属性细节外观抑制字幕退化为人物、车辆、户外小径与街区等通用表述。底部曲线中语义聚焦的语义线维持 0.67 至 0.82 高位外观聚焦的外观线从约 0.28 爬升至约 0.70 抑制条件的背景线维持 0.50 至 0.64 而外观线仅 0.12 至 0.16 表明指令效应在整个生成过程中持续存在。

#### 扩展指令对比与人工语义保持

为检验超出固定模板的组合与冲突控制下表精简展示 GQA 在 5 组指令对比下的一致性与调制量原文完整 Table 5（本精简表未列出）还包含 TextVQA、MM-IMDb、CREMA-D、RAVDESS 与 Flickr30K 的多组对比此处仅讨论所展示的 GQA 子集。请对比同组内一致性与调制量的此消彼长。

| Dataset | Instruction Pair | Output Consistency | GMR | ∆RS |
| --- | --- | --- | --- | --- |
|  | Semantic ↔Appearance | 93.8 | 0.61 | 0.19 |
|  | Semantic ↔Background Suppress | 95.1 | 0.47 | 0.14 |
| GQA | Appearance ↔Background Suppress | 91.4 | 0.54 | 0.17 |
|  | Semantic ↔Demographic Suppress | 94.6 | 0.42 | 0.12 |
|  | Neutral ↔Semantic | 89.7 | 0.31 | 0.09 |

所展示的 GQA 子集中语义与外观对比为 93.8% 与 0.61 及 0.19 语义与背景抑制对比为 95.1% 与 0.47 及 0.14 外观与背景抑制对比为 91.4% 与 0.54 及 0.17 语义与人口统计抑制对比为 94.6% 与 0.42 及 0.12 中性与语义对比为 89.7% 与 0.31 及 0.09。冲突越直接则调制越大中性对比最小输出一致性始终保持高位支持连续组合调制而非单路开关。

自动指标之外需人工判断指令对齐与语义保持下表为 11 名标注者在 50 个 Flickr30K 样本上的 4 级评分涵盖语义聚焦、外观聚焦与背景抑制 3 种条件请注意样本量较小且无区间估计。评分维度为指令对齐与语义保持总分为各条件平均量表为 1 至 4 分。

| Condition | Alignment | Preservation |
| --- | --- | --- |
| Semantic Focus | 3.76 | 3.63 |
| Appearance Focus | 3.82 | 3.67 |
| Background Suppress | 3.59 | 3.47 |
| Grand Total | 3.72 | 3.59 |

数据显示语义聚焦为 3.76 与 3.63 外观聚焦为 3.82 与 3.67 背景抑制为 3.59 与 3.47 总计为 3.72 与 3.59 均处于高分区表明不同证据偏好下字幕仍保持场景语义。本文未使用神经代理客观分数人工评价仅覆盖字幕任务情绪分类等任务缺乏对应人工验证且未报告方差与置信区间结论的统计稳健性受限。

### 分组结构与动态门控各自贡献多少与仅提示词为何不足

消融对比 4 种变体以分离结构与门控的贡献完整模型保留分组与动态门控无分组变体以单共享分支加标量门替代静态门控变体固定路由权重仅提示词变体不加任何适配只靠文字指令。指标为门控响应、依赖变化与反事实稳健性方向均为越大表示调制或保持越好稳健性指扰动后预测不变的比例。

下表精简展示 GQA、CREMA-D 与 Flickr30K 在 4 种变体下的三项指标原文完整 Table 6（本精简表未列出）还包含 TextVQA、MM-IMDb 与 RAVDESS 的完整消融此处仅讨论所展示的 3 组子集请对比同组同列数值。

| Dataset Variant | GMR↑ | ∆RS↑ | Robust.↑ |
| --- | --- | --- | --- |
| Full | 0.61 | 0.19 | 0.93 |
| No grouped | 0.22 | 0.07 | 0.81 |
| Static gates | 0.38 | 0.10 | 0.86 |
| Prompt-only | 0.18 | 0.06 | 0.79 |
| Full | 0.55 | 0.18 | 0.91 |
| No grouped | 0.19 | 0.06 | 0.79 |
| Static gates | 0.33 | 0.09 | 0.84 |
| Prompt-only | 0.16 | 0.05 | 0.77 |
| Full | 0.63 | 0.20 | 0.84 |
| No grouped | 0.23 | 0.07 | 0.73 |
| Static gates | 0.39 | 0.11 | 0.78 |
| Prompt-only | 0.19 | 0.06 | 0.71 |

所展示子集中 GQA 完整模型为 0.61、0.19 与 0.93 无分组为 0.22、0.07 与 0.81 静态门控为 0.38、0.10 与 0.86 仅提示词为 0.18、0.06 与 0.79。CREMA-D 完整模型为 0.55、0.18 与 0.91 其余依次降低。Flickr30K 完整模型为 0.63、0.20 与 0.84 其余同样降低。在所展示的每一列内完整模型均高于其余 3 种无分组下降幅度最大仅提示词最弱表明分组结构与动态门控共同支撑可控性。

未胜出项同样重要物体移除在所有指令下稳定度仅 0.48 至 0.50 说明核心语义不可替代。中性与语义对比的门控响应仅 0.24 至 0.31 远小于冲突对比。原文未报告多次运行的方差与置信区间扰动为近似操作可能同时波及多类证据层间熵降与改写泛化的二维投影分离等补充证据见附录开放智能体与真实部署条件尚未验证。

### 操作性干预的边界与复现部署前必须确认的前提

#### 干预边界与误用风险

GUIDE 明确不把分组视为语义因素的完全解耦，路由组只是按任务相关的粗粒度操作划分，门激活不应解读为与纯概念一一对应。扰动协议属于近似操作干预，颜色、背景与人口统计编辑可能同时波及多类线索，弱区域提议亦可能引入伪影，因而门控变化与依赖敏感度只刻画操作层面的调制而不等同于因果分离。

扰动以遮挡、破坏、替换与抑制等方式定向削弱目标证据，同时保持任务整体可解，仅在评估期使用而不参与训练。需粗定位时由预训练多模态基座提供弱区域提议，不做额外监督与任务微调。证据路由的可控性若被误用，可能选择性放大或抑制特定来源，使输出不变而掩盖推理偏好。因此该框架不能视为公平性、去偏或可解释性的保证，只宜作为研究性干预工具，用于考察指令如何改变功能依赖而非为部署背书。

#### 评估范围与部署外推

评估限于受控的多模态推理、分类与字幕基准，覆盖 GQA 平衡划分、TextVQA、MM-IMDb、CREMA-D、RAVDESS 与 Flickr30K 标准划分，扰动评估只在留出评估划分上进行，未覆盖大规模开放智能体与真实交互部署。GQA 采用平衡划分以降低答案捷径偏置，字幕任务要求调制在整个自回归解码中持续存在而非只影响单步预测，扰动强度为受控放大以暴露依赖差异，不模拟自然损坏分布。

音频采样率、帧长、前瞻延迟、RTF、吞吐与显存等部署关键量原文未给出量化依据，训练只更新分组低秩参数与门控网络而冻结基座，计算开销小于全量微调但缺乏延迟与吞吐数字。不可把受控条件下的保持率直接外推为实时系统的稳健性与成本，组合指令的插值分析亦只说明平滑调制而不承诺线上泛化，工程选型前需在目标分布与硬件上实测。

#### 复现区分与选型建议

复现需区分三件事。代码方面原文称仅发布框架、训练与评估流程所需代码，但本次未收到可验证的可用链接，故不视为已公开。权重方面 Qwen3-VL-30B 等基座与 InternVL3.5-38B 等模型需按各自许可自行获取，未提供下载。系统方面无可直接运行的整体服务，需自备 6 个数据集并按秩 8 与正则系数 0.01 等超参复现，并遵守数据与模型许可。

各基准基座与分组数各异，GQA 为 6 组，TextVQA 为 4 组，其余 4 个基准各 5 组，秩均为 8，批大小为 32 至 64。若任务需按指令抑制外观或背景依赖并保留语义，可考虑分组门控思路，先在目标扰动上测量依赖敏感度与保持率，保留物体级核心通路，因其移除在各指令下均导致大幅下降。若仅需输出可控，提示词控制已足够，不必引入额外适配。上线前应在改写与组合指令上检验泛化，避免把操作性调制误读为因果解耦。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、前瞻延迟与 RTF 等信号规格
- **训练与评测数据**：GQA 训练为 943,000 验证为 132,062 测试为 12,578 平衡划分 TextVQA 训练为 34,602 验证为 5,000 测试为 5,734 MM-IMDb 训练为 2,142 验证为 1,071 测试为 1,072 CREMA-D 训练为 5,152 验证为 736 测试为 1,472 RAVDESS 训练为 1,470 验证为 490 测试为 491 Flickr30K 训练为 28,998 验证为 1,024 测试为 992 扰动仅评估使用
- **算力与训练耗时**：原文未披露 GPU 型号与数量训练与评估使用标准 GPU 分布式环境冻结基座下仅更新轻量分组参数与门控计算开销远小于全量微调
- **核心超参数与配置**：分组数 GQA 为 6 TextVQA 为 4 其余为 5 秩为 8 学习率在 0.0001 与 0.0002 间按验证选择批大小为 32 至 64 轮数为 5 至 10 正则系数为 0.01 组合插值系数在 0 至 1 间
- **推理速度与部署开销**：原文未披露延迟吞吐显存 RTF 与 TTFA 推理为分类单步聚合与生成逐步门控共享无前瞻窗口与采样步数说明
- **开源产物与协议状态**：原文称仅发布框架训练与评估流程代码数据集与基座遵循各自许可本次未收到可验证的可用链接故不视为已公开权重无下载系统不可直接运行
- **附录与补充材料要点**：附录含数据集证据分类指令模板改写与组合泛化门控计算训练目标冲突路由层间分析扰动稳定全量消融可视化人工评价与许可说明指出非解耦与操作性干预局限

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 7.2/10 | 清晰度 6.7/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2440`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2440/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2440.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2440`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：分组低秩分支与指令条件独立门控公式完整，给出W'叠加与GMR/RS度量及冻结主干训练目标。

- 核心优势：六个公开基准上保持91%以上同预测率同时实现0.51-0.63门控调制与三基准一致的直接消融增益。

- 主要短板：分组未显式解耦语义因子且扰动为近似操作可能同时影响多类证据，削弱因果解释严密性。

- 主要短板：消融仅对比内部退化与纯提示而无外部特征操控同条件对比，且不同主干一致性仅定性观察无交叉数值表。

- 主要短板：仅定性称轻量开销明显小于全量微调而未报告延迟吞吐显存实测，工程落地无法核对。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
