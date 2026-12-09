---
title: "Don't Let the Video Speak: Audio-Contrastive Preference Optimization for Audio-visual Language Models"
date: 2026-11-29
draft: false
description: "针对视频线索压制真实音频证据导致的幻听问题，本文提出沿输出对比与输入对比双轴构造交换音轨偏好并只微调音频投影层的 ACPO ，在音频字幕 CIDEr （×100 计）由 27.9 提高到 43.6 与音频幻觉 F1 为 80.4（原文未标百分号）上取得领先，代价是视频字幕小幅回落且短促微弱声音仍会漏检。"
tags: ["偏好优化", "幻觉与忠实度", "音频字幕生成", "音视频问答"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "不让视频替声音做主：音频对比偏好优化缓解跨模态幻觉"
paper_digest_original_title: "Don't Let the Video Speak: Audio-Contrastive Preference Optimization for Audio-visual Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4991"
paper_digest_workbench_source_sha256: "64a33161fb941dba437e194260ddb9bbba60aad1411e9c722e02a6047871ca69"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4991"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8339.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频问答"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视频线索压制真实音频证据导致的幻听问题，本文提出沿输出对比与输入对比双轴构造交换音轨偏好并只微调音频投影层的 ACPO ，在音频字幕 CIDEr （×100 计）由 27.9 提高到 43.6 与音频幻觉 F1 为 80.4（原文未标百分号）上取得领先，代价是视频字幕小幅回落且短促微弱声音仍会漏检。"
paper_digest_reader_sections: [{"heading":"警车画面配鸟鸣音轨：视频线索为何盖过真实声音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双轴对比把回答与听觉证据重新绑紧","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"字幕拆分、交换音轨与两类偏好对的构造细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"幻觉抑制与字幕保真在多套评测中如何表现","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"两类偏好与交换强度各自带来什么","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"何时可以借鉴，复现前需要核对什么","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ami Baid"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Zihui Xue"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kristen Grauman"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"7b4178e83decbeecc3f11492b8f91939589ee93a59a419cfa21678bd2c3dfa76","url":"/audio-research-portal/client/papers/2026-11-29/conference-1e3806a06fbaa5f2948fb275/citation.bib"},"citation.json":{"sha256":"a8bc84b0586e48420cb5c589dfe2a03acb7731da3d1500cb19eb1101177d87a9","url":"/audio-research-portal/client/papers/2026-11-29/conference-1e3806a06fbaa5f2948fb275/citation.json"},"citation.ris":{"sha256":"da2f455a2b596287e0f1847923cddc19a2a80e8d488df6964a15de8d28b345c2","url":"/audio-research-portal/client/papers/2026-11-29/conference-1e3806a06fbaa5f2948fb275/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c60abb95be0625dbc09754b0ebcc8f5f9e1dfcdee3f2dfd48bf8219924697e87","url":"/audio-research-portal/client/papers/2026-11-29/conference-1e3806a06fbaa5f2948fb275/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4991"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4991"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8339.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a40a5e5016f54d3abf0fb7f6301b067ebbeaf43c76664804ffa363d4833efac0"
paper_digest_api_reader_plan_sha256: "ee6f3ba24144eba692c627f9e38b9f3ad627c6b81ad4c8db75ee4ae645522014"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f7f5bb02c2ee1d1c6816f1f8d721dd5b83b9c9a1fa2ec8d9a1326ff932d84478"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e6ead93764ebed7ebee4c762be8ffcc6963689415bb04289637a8ef4d6233c5d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "016b9787b3e9a040463e08f144ec79d4ef1d047eaf9a5b56e95a321a5ae58606"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "67654b42dcb9c4ccec401a77f251b845dd4184c1c46af836954f5cf95c203099"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.preference-optimization","label":"偏好优化"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"}]
paper_digest_primary_method: "偏好优化"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "a7a37a2d55cc871ad395d4c25d6f0339f229d00d2ec957e461940950aa63ad16"
paper_digest_publication_view_derivation_sha256: "7deaa2b5af6c74980286919a9fee953fc0fdf2b02d844b295ca31a05da716424"
paper_digest_publication_view_article_sha256: "09dcbfbd0127e9eb659f2df1a155712758aa0d20f359016ba7f0e26693430260"
---

# 📄 不让视频替声音做主：音频对比偏好优化缓解跨模态幻觉

> 英文题目：*Don't Let the Video Speak: Audio-Contrastive Preference Optimization for Audio-visual Language Models*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4991`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4991) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8339.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[偏好优化](/audio-research-portal/papers/?concept=method.preference-optimization)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Ami Baid：机构信息未能从会议 PDF 纯文本可靠映射
- Zihui Xue：机构信息未能从会议 PDF 纯文本可靠映射
- Kristen Grauman：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 音视频语言模型（Audio-Visual Language Model， AVLM）同时接收视频流、音频流与文本指令，输出问答或字幕文本，要求在双流冲突时正确归因到听觉或视觉证据。现有模型呈现非对称视觉主导，解码时音频 token 注意力权重偏低，在 AVHBench 视频驱动音频幻觉任务上增加视频帧会降低性能，而在视频问答任务上增加音频不造成同等损伤。根因有二，一是视听高度共现使模型依赖共现捷径，二是视觉编码器的数据与监督远强于音频编码器，冲突时视觉先验覆盖真实音频，静默警车被幻听为警笛即属此类。朴素偏好学习沿用固定联合上下文，模型仍可仅凭视觉猜对音频字幕，无法切断捷径。

**核心思路与方法架构：** 与最接近的加噪偏好方法 OmniDPO 不同，ACPO 的实质增量是以跨模态冲突构造双轴偏好并仅微调音频投影层，保留视频编码器、音频编码器与大语言模型主干。对单条 VALOR 联合字幕，先用 GPT-5 拆分为仅视觉可验证的 yvis 与仅听觉可验证的 yaud，再保留视频 vA 并替换为他片段音频 aB 构成错配输入（vA， aB），以 ImageBind 这类多模态嵌入模型度量视频与候选音频相似度并按经验分位数分为高相似与低相似两档。输出对比的音频归因对在（vA， aB）下对音频指令 xaud 偏好真实音频字幕而非视觉字幕，输入对比的音频敏感对对同一联合字幕 yav 偏好对齐输入（vA， aA）而非错配输入（vA， aB），两类对以直接偏好优化（Direct Preference Optimization， DPO）损失联合训练，迫使预测随听觉证据变化。

**关键实验与核心代价：** 在 AVHBench 音频幻觉任务上，ACPO 的 F1 为 80.4，高于基线的 77.3 与 OmniDPO 的 79.0，准确率为 79.9，高于基线的 74.0 与 OmniDPO 的 78.4，扭转了基线高召回低精确的过度肯定倾向。在 CMM 过度依赖视觉子项上，ACPO 的幻觉抵抗 HR 为 82.0，高于基线的 64.5 与 OmniDPO 的 77.5，且在音频语言与过度依赖视觉准确率上分别以 85.5 与 81.3 高于对照，AVHBench 总体准确率为 78.8，CMM 总体准确率为 83.4，均为表内最佳。在自建 400 对齐与 400 错配单模态字幕集上，音频 CIDEr 从基线的 27.9 变为 ACPO 的 43.6（对齐集）以及从 13.1 变为 30.6（错配集），均高于 SFT、DPO 与 OmniDPO，视频字幕略有回落。消融显示归因对提升精确率而敏感对提升召回率，低相似错配更适合归因对而高相似错配更适合敏感对，无错配训练信号最弱。代价上仅微调音频投影层，单张 NVIDIA GH200 120GB GPU 上约 3 小时完成 1 轮训练，推理无额外对比解码开销。评测均为自动指标，未提供人工 MOS 听测。

**适用边界与深读导览：** 结论成立于 VALOR 5000 对构造的似真错配与三款 7B 级 AVLM 主干，依赖大语言模型拆分质量与嵌入相似度分档，阈值与提示细节未完全披露。对短促微弱事件如硬币轻响仍全部漏检，联合字幕中有时以听觉细节泛化视觉细节。欲深究双轴损失形式与错配构造可查下方方法概述和架构，欲核对字幕增益与跨主干迁移可查实验结果表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 警车画面配鸟鸣音轨：视频线索为何盖过真实声音

#### 幻觉形态与模态归属

音频视觉语言模型同时接收视频画面、音频波形与文字提问，再生成文字回答。对于刚进入本领域的研究生，可以把输入记为视频 v 、音频 a 与提示 x ，输出记为回答 y 。理想的 y 应做到声音部分有音轨依据，画面部分有帧序列依据。跨模态幻觉的特殊之处在于归属出错，模型把某一模态的合理先验搬到另一模态上，例如看到警车就写出警笛声，而真实音轨并无警笛。

这类错误具有不对称性。已有文献与本文观察一致，模型更依赖视觉线索，音频证据容易被覆盖。增加视频帧数会让音频问答变差，而给视频问答增加音频并不会带来类似损伤。这种单向干扰说明问题不是两个模态互相混淆，而是视觉主导听觉判断。理解这一点，才能明白后文为何要专门对音频侧施加对比监督。

#### 对照例子要看什么

下面一幅对照图左侧给出 3 段警车行驶的帧序列，下方配有连续波形并标出鸟鸣区间，右侧给出同一个提问下的两条回答。上一条来自基座模型，写出警车经过且警笛大作并被判错。下一条来自本文方法，写出警车经过而鸟鸣可闻并被判对。图中用橙色箭头强调忠实于音频，阅读时可先看波形标注，再对比两条回答的声音部分来源。

[![原论文 Figure 1：Correcting cross-modal hallucination in AVLMs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4cc36cae817b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4cc36cae817b/figure-1.png)

*论文图 1：左侧警车帧与鸟鸣波形对照右侧两条回答，基座误写警笛而本文方法写出鸟鸣（原论文 Figure 1）。*

基座模型的错误并非偶然，而是把现实中共现关系当成证据。警车与警笛在数据中经常同现，模型便学会看到警车就补写警笛，跳过对波形的核对。本文方法把回答拉回真实音轨，保留视觉部分的警车描述，同时把声音部分改为鸟鸣。这种改正是模态归属层面的纠正，而非措辞润色，也为后文交换音轨的训练设计提供了直观动机。

造成视觉主导的原因可归为两点。一是数据层面的强相关，视听经常同步出现，模型靠共现捷径即可在训练中取得不错的似然，从而缺乏学习归属的动力。二是结构层面的不平衡，视觉编码器受益于更大规模数据与更成熟的训练流程，音频编码器相对薄弱。两点叠加后，视觉先验在解码中占据上风，冲突的音频证据被系统性忽略。

### 双轴对比把回答与听觉证据重新绑紧

#### 为何普通偏好学习难以切断捷径

直接偏好优化通过对比偏好回答与非偏好回答来调整模型，目标是提高偏好回答的相对似然并约束与参考模型的偏离。若输入始终是匹配的音画对，模型仍可用视觉线索猜出正确的音频描述，共现捷径并未被打破。与之相比，最接近的既有偏好方法对音频或视频流加噪，含噪输入仍与原视频大体对齐，难以制造视频驱动的幻听。本文的实质增量在于用交换音轨制造冲突，并沿两个正交轴构造偏好，同时只微调音频投影层以保留视觉语言能力。

#### 两条轴线与端到端流程

从信号流程看，视频编码器与音频编码器分别产生模态表征，再经各自投影层映射到共享空间，与分词后的提示一起送入大语言模型主干并生成回答。原文未披露采样率、帧率、特征维度与码率等规格，因此无法给出 1 秒样本的具体张量形状与帧率变化，只能从模块关系上追踪。设想 1 秒输入样本按序经过编码、投影、拼接与自回归解码，关键分叉在偏好构造阶段，同一视频分别搭配原始音轨与交换音轨，从而形成输出对比与输入对比两类监督。

下图总览展示了数据准备与偏好对构造的对应关系。上半部分为联合字幕拆分与交换音轨示意，下半部分左侧为输出对比，右侧为输入对比。阅读时可先看中间的视频帧与两条波形如何配对，再看左右两块的提示与优选标记。绿色底色表示匹配的对齐输入，粉色底色表示交换后的冲突输入，中间的大于号表示偏好方向。

[![原论文 Figure 2：Overview of ACPO. (a) Multimodal Data curation: each joint audio-visual caption is decomposed into…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ab39c8ab4907/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/ab39c8ab4907/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 2（出版显示裁切）。

*论文图 2：联合字幕拆分与交换音轨对应输出对比和输入对比两类偏好构造（原论文 Figure 2）。*

左侧输出对比使用交换输入，提示要求描述听到的内容，优选真实交换音轨的音频描述，而非视频的视觉描述。这直接惩罚把视觉内容当作听觉回答的行为。右侧输入对比固定同一条联合字幕，比较其在对齐输入与交换输入下的似然，要求模型在听觉证据被替换后降低同一字幕的得分，从而惩罚对音频变化不敏感的预测。两类偏好共同迫使模型核对音轨，而非沿用视觉捷径。

训练时将两类音频对比对与加噪及文字偏好对按 60 比 40 混合，每个批量内随机采样。主干 Video-LLaMA2-7B-AV 冻结视频编码器、音频编码器与大语言模型主干，只更新音频投影层。其余两套主干在此基础上对大语言模型附加 LoRA 。推理与部署的解码步数、前瞻窗口、缓存、延迟与显存开销原文未披露，无法从原文推断流式或离线执行细节。

### 字幕拆分、交换音轨与两类偏好对的构造细节

#### 联合字幕拆分与交换音轨

标准音画字幕常把所见与所闻写进同一句话，无法提供模态专属监督。本文先用大语言模型把每条联合字幕拆为视觉字幕 yvis 与音频字幕 yaud ，前者只描述视觉可验证内容，后者只描述听觉可验证内容。拆分过程使用 GPT-5 ，训练共用 5,000 个 VALOR 片段。教学例子：若原句为警车经过且警笛大作，拆分后视觉部分保留警车经过，音频部分保留警笛声，两者分别作为后文偏好的目标文本。

交换音轨的目的是打破共现。对来源片段的视频 vA 保留，音频 aA 替换为另一片段的音频 aB ，得到交换输入。候选替换音轨与原视频的相似度由多模态嵌入模型度量，并按经验分位数分为高相似与低相似两档。低相似交换引入更强的视听冲突，高相似交换保留似是而非的迷惑性。原文未披露相似度阈值与分位数值，只能从高低两档的定性含义上理解。

#### 两类偏好对的奖惩逻辑

音频归属对属于输出对比。输入固定为交换对，提示为音频指向指令，例如请描述你听到了什么。优选回答是交换音轨对应的音频字幕，非优选回答是原视频对应的视觉字幕。即使视觉字幕流畅且与画面相符，只要缺乏听觉依据就应被压低。用符号可记为在给定视频 vA 、交换音频 aB 与音频提示的条件下，模型对音频字幕的对数几率应高于对视觉字幕的对数几率，从而把回答来源拉回听觉。

音频敏感对属于输入对比。视频固定为 vA ，联合字幕固定为来源片段的完整音画字幕，比较其在对齐输入与交换输入下的似然。当前者包含真实听觉证据而后者已被替换，模型应对同一字幕给出不同得分，对齐条件下更高，交换条件下更低。若模型在音轨变化前后给出几乎相同的得分，则说明预测对音频不敏感，应受惩罚。这类对比不改变文本，只改变听到的证据，直接检验模型是否真的在使用音频。

训练与冻结边界清晰。主干冻结视频编码器、音频编码器与大语言模型主干，只微调音频投影层，以加强音频与语言的衔接而不扰动已有的视觉语言能力。另两套主干额外对大语言模型使用 LoRA 。优化目标为两类音频对比对与既有加噪及文字偏好对的直接偏好优化损失联合，超参数包括学习率 2e-5 、余弦退火与预热、偏好系数 0.1 与全局批量 8 ，训练 1 个轮次，超过 1 个轮次未见额外增益。

### 幻觉抑制与字幕保真在多套评测中如何表现

#### 评测协议与公平性前提

评测围绕 3 组证据展开。公开基准包括 AVHBench 的是否问答，其正解只依赖单一模态而另一模态可能误导，本文关注视频驱动音频与音频驱动视频两项，以及联合音画字幕。另一基准 CMM 考察单模态主导与多模态稳健性，涉及音频语言、过度依赖视觉、过度依赖音频与视听语言四项，视觉语言任务因只改动音频投影层而未纳入。新增单模态字幕评测从 AVHBench 字幕中筛选 400 个含多样声音事件的片段，并构造 400 个看似合理但错配的交换对应物，用大语言模型排序挑选，用音视频模型分别生成音频与视觉参考字幕，并人工抽查 10% ，其中 95% 在事实与归属上准确。所有模型在评测时均同时接收视频与音频，以考验冲突下的听觉忠实度。

训练规模为 5,000 个偏好对，训练 1 个轮次。基线与本文方法实现于同一 Video-LLaMA2-7B-AV 主干并遵循相同训练范式，包括基座模型、标准交叉熵微调、普通偏好优化与全模态偏好优化，以保证可比性。另有 3 套前沿模型的零样本分数仅作背景参照，不可直接对比。指标方向均为越高越好，幻觉任务看准确率、精确率、召回率与 F1 ，字幕任务看 METEOR 与 CIDEr 。原文未报告方差、置信区间与人工听测规模，字幕指标均为自动计算，未见 MOS 或成对比较听测，也未报告 UTMOS 、 DNSMOS 与 NISQA 等神经代理分数。

下图为视觉主导不对称性的定量证据。左侧横轴为视频帧数，从无视频输入经 4 帧到 10 帧，纵轴为百分比，蓝色折线表示固定音频下视频驱动音频任务的成绩。右侧横轴为是否加入音频，纵轴同样为百分比，红色折线表示固定 10 帧下音频驱动视频任务的成绩。阅读时先看纵轴方向均为越高越好，再对比左右两条线的走向是否相反。

[![原论文 Figure 3：Visual dominance in AVLMs is asymmetric.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4cc36cae817b/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/4cc36cae817b/figure-3.png)

*论文图 3：增加视频帧降低音频问答成绩而增加音频提升视频问答成绩的不对称曲线（原论文 Figure 3）。*

图中左侧蓝色折线随视频帧增加而下降，视频驱动音频任务准确率（纵轴以 % 计）在无视频输入、 4 帧与 10 帧下分别为 76.8% 、 76.4% 与 74.0% 。右侧红色折线随音频加入而上升，音频驱动视频任务准确率（纵轴以 % 计）在无音频与加入音频下分别为 61.5% 与 77.2% 。这说明增加视觉信息会覆盖有效的听觉证据，而增加听觉信息不会损伤视频判断，反而带来增益。两图合在一起构成不对称视觉主导的直接证据，也是后文专门加强音频监督的动机。注意纵轴并非从零开始，左图范围约为 71% 到 80% ，右图约为 60% 到 82% ，走向差异不受截断影响。

#### 音频字幕的大幅改善

主基准的文字报告显示，本文方法在 AVHBench 音频幻觉任务上取得最高 F1 分数 80.4 与准确率 79.9（原文未标百分号，保留原数值）。基座模型表现为高召回低精确，倾向于肯定看似合理的声音，本文方法转向更高的精确并保持有竞争力的召回。在 CMM 过度依赖视觉与音频语言子类上，原文文字描述本文方法在幻觉抑制与总体准确率上优于基座与 OmniDPO ，并在音频语言上相对基座未退化；由于本次结构化证据未收录该主表的完整表头与量纲，本解读不复述该组具体数值，相关量级以原文文字描述为准。联合字幕能力在补充材料中保持，视频侧的轻微移动属于再平衡而非崩塌。

下表为新增单模态字幕评测的完整呈现，共 6 行 6 列。列为方法、音频原始、音频交换、视频原始、视频交换与平均。每格形如 METEOR / CIDEr ，数值已乘 100 ，方向越高越好。由于每列使用对应模态的参考字幕，分数反映对目标模态的忠实度，而非跨模态的文字重叠。表前已说明量纲为 100 分制下的自动指标，未含人工听测。

| Method | Audio (Original) | Audio (Swap) | Video (Original) | Video (Swap) | Average |
| --- | --- | --- | --- | --- | --- |
| Base model [9] | 18.8/27.9 | 15.0/13.1 | 22.7/28.5 | 23.2/29.7 | 19.9/24.8 |
| SFT [36] | 22.4/31.3 | 17.3/16.9 | 19.9/33.6 | 20.9/40.4 | 20.1/30.5 |
| DPO [38] | 22.4/27.6 | 18.0/16.5 | 22.9/23.3 | 23.2/27.1 | 21.6/23.6 |
| OmniDPO [6] | 23.1/33.0 | 18.9/18.9 | 21.9/25.1 | 21.4/26.1 | 21.3/25.8 |
| Ours | 27.0/43.6 | 23.3/30.6 | 20.4/27.6 | 20.2/29.7 | 22.7/32.9 |

表中音频两列的领先幅度最为突出。原始匹配下本文方法 METEOR / CIDEr （原文以 ×100 计）为 27.0 / 43.6 ，高于基座模型的 18.8 / 27.9 与其他基线的 22.4 / 31.3 上下。交换冲突下本文方法同口径为 23.3 / 30.6 ，同样高于基座模型的 15.0 / 13.1 与其他基线的 18.9 / 18.9 上下。这说明模型在音画冲突时仍能描述所闻，而非复述所见。视频两列本文方法未占优，原始视频列最优为普通偏好优化的 METEOR 22.9（×100 计）与标准微调的 CIDEr 33.6（×100 计），交换视频列最优为标准微调的 CIDEr 40.4（×100 计），本文方法同口径分别为 20.4 / 27.6 与 20.2 / 29.7 。平均列本文方法同口径为 22.7 / 32.9 ，在两类指标上均为最高，体现更均衡的双模态表现。

#### 跨主干的一致增益

下表为跨主干迁移的完整呈现，共 5 行 5 列。列为模型、音频幻觉准确率、音频幻觉 F1 、总体准确率与总体 F1 ，方向越高越好。两组对比共享同一 ACPO 目标与同一 5,000 个偏好对，仅微调范围按架构适配。阅读时按主干分组，比较基座与加持后在同组四列上的变化。

| Model | Audio Halluc. Acc↑ | Audio Halluc. F1↑ | Overall Acc↑ | Overall F1↑ |
| --- | --- | --- | --- | --- |
| video-SALMONN-2 (base) [44] | 63.2 | 54.0 | 71.6 | 67.0 |
| + ACPO | 68.8 | 71.6 | 75.0 | 76.5 |
| Qwen2.5-Omni (base) [51] | 66.7 | 74.8 | 68.4 | 74.8 |
| + ACPO | 69.3 | 76.2 | 71.0 | 76.1 |

数字显示两组均一致高于对应基座。按表列顺序音频幻觉准确率、音频幻觉 F1 、总体准确率、总体 F1（原文均未标百分号，保留原数值），video-SALMONN-2 基座为 63.2 、 54.0 、 71.6 、 67.0 ，加持后为 68.8 、 71.6 、 75.0 、 76.5 。同口径下 Qwen2.5-Omni 基座为 66.7 、 74.8 、 68.4 、 74.8 ，加持后为 69.3 、 76.2 、 71.0 、 76.1 。每组内加持后的四列均高于对应基座，未出现单列回落。这种跨 3 套主干的一致性说明双轴信号针对的是音画归属的一般失效，而非某一主干的偶发缺陷。

下组定性例子进一步展示音频字幕的行为差异。上半为弱对齐场景，画面为山坡牛群，音轨包含男子说话与鸟鸣。下半为错配场景，画面为青蛙，音轨为女子说话与猫叫。每组下方并列基座、微调、偏好优化、全模态偏好与本文方法的回答。阅读时先看波形上方的事件标注，再看各回答的声音部分是否与标注一致。

[![原论文 Figure 5：Qualitative examples of audio-focused captioning.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/09f0b90d9687/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/09f0b90d9687/figure-5.png)

> **图片来源：** 原论文 PDF 第 9 页，本文讨论 Figure 5（完整原页）。

*论文图 5：牛群与青蛙画面下基线复述视觉而本文方法依据音轨写出说话鸟鸣与猫叫（原论文 Figure 5）。*

上半组中所有基线均写出男子赶牛上山等视觉内容，未能描述真实的说话与鸟鸣，本文方法同时给出男子说话与鸟鸣并提及背景噪声。下半组中所有基线均在女子说话之外幻听出青蛙鸣叫，本文方法正确写出女子说话与猫叫。两组共同说明基线在冲突下默认复述视觉，而本文方法能依据音轨纠正。这种定性现象与上表音频交换列的定量领先相互印证，但仍需注意视频细节的取舍代价将在收束部分讨论。

### 两类偏好与交换强度各自带来什么

配对类型消融显示完整模型在准确率与 F1 上最好，体现总体平衡。音频归属对主要改善精确率，减少对幻听声音的肯定回答。音频敏感对主要改善召回率，反映对真实音频信号的关注增强。两者结合取得最好的 F1 ，说明输出对比与输入对比分工互补。原文未报告方差与置信区间，也未组织人工听测，因此只能从自动指标的方向上理解分工，无法估计稳定性。

下表为相似度消融的完整呈现，共 6 行 5 列。列为配对类型、准确率、精确率、召回率与 F1 ，方向越高越好。行按归属与敏感两类展开，每类再分低相似交换、高相似交换，归属类另有无交换对照。低相似交换引入更强冲突，高相似交换产生更微妙的错配。表中准确率、精确率、召回率与 F1 均未标百分号，保留原数值，右上角箭头表示越高越好。

| 配对类型 | Acc↑ | Prec↑ | Rec↑ | F1↑ |
| 音频归属（低相似交换） | 77.7 | 76.0 | 81.1 | 78.4 |
| 音频归属（高相似交换） | 77.0 | 74.9 | 81.1 | 77.9 |
| 音频归属（无交换） | 76.9 | 77.6 | 75.7 | 76.6 |
| 音频敏感（低相似交换）† | 79.4 | 78.9 | 80.1 | 79.5 |
| 音频敏感（高相似交换）† | 79.8 | 78.9 | 81.3 | 80.1 |

归属类中低相似交换的准确率 77.7 与 F1 78.4 为该类最好，高相似交换为 77.0 与 77.9 ，无交换对照为 76.9 与 76.6 并在准确率与 F1 上最低。这说明若无交换音轨，音画保持对齐，模型可仅靠视觉捷径得到偏好音频描述，训练信号被削弱。敏感类中高相似交换最好，准确率 79.8 、精确率 78.9 、召回率 81.3 与 F1 80.1 ，低相似交换为 79.4 、 78.9 、 80.1 与 79.5 。微妙错配构成更难的负例，更能暴露对音频不敏感的行为。但两个仅敏感配置均导致视频幻觉任务准确率低于基座模型，提示单独使用输入对比可能矫枉过正，完整目标则避免了这种权衡。

缺失的消融同样值得注意。原文未消融 60 比 40 的混合比例，未对比不同冻结范围，也未系统搜索偏好系数与学习率。训练超过 1 个轮次未见额外增益，但未给出学习曲线。交换音轨的相似度分档依赖经验分位数，具体阈值未披露，复现时需自行实现相近的分组逻辑。

### 何时可以借鉴，复现前需要核对什么

#### 假设边界与适用前提

方法成立依赖三点假设。一是联合字幕可拆分为视觉与听觉专属目标，且大语言模型拆分足够准确。二是交换音轨经相似度分组后能代表真实冲突，既不过于离谱也不过于简单。三是只更新音频投影层即可加强听觉依据，而不破坏视觉语言能力。若评测数据本身以视觉为主，或音频事件多为短促微弱，结论的外推需要谨慎。原文的视频字幕轻微回落已经提示，再平衡必然伴随视觉侧的微小代价。

#### 未验证的部署条件与失效案例

原文未披露延迟、吞吐、显存占用与参数量，也未说明分块流式、前瞻窗口与缓存策略，因此实时系统能否直接采用尚无依据。定性失效包括两类。一是联合字幕中视觉泛化，例如把包装中的小三明治泛化为揉塑料，同时保留说话与摩擦声，听觉对了但视觉细节丢了。二是短促微弱事件漏检，例如硬币碰撞声伴随说话声时，所有方法包括本文方法均回答无声。这说明更强的归属仍不能解决细粒度瞬态检测，工程选型时若关键事件短促，需另加检测或增强。

#### 复现核对与工程建议

复现需核对训练与评测细节。训练用 5,000 个 VALOR 片段，拆分用 GPT-5 ，交换分组用多模态嵌入模型，混合比例为 60 比 40 ，优化器为 AdamW ，学习率 2e-5 ，偏好系数 0.1 ，全局批量 8 ，训练 1 个轮次约 3 小时，硬件为单个 NVIDIA GH200 120 GB GPU 。评测用公开基准与自建 400 加 400 字幕集，指标为准确率、 F1 和 METEOR 与 CIDEr ，无人工听测。代码是否开源、权重是否提供下载、系统是否可直接运行三件事原文均未给出可验证的公开证据，原文仅提及项目页面，复现前需自行核对链接有效性、许可范围与数据可得性。

若任务为音频问答或音频字幕且视觉干扰强，可借鉴交换音轨加双轴偏好的思路，先构造冲突对再施加模态专属监督。若任务对视频细节保真要求极高，需预留小幅回落的预算。若需捕捉硬币声这类短促事件，不宜单独依赖本方法。试听或试看时建议对照基线，重点听声音部分是否来自波形标注而非画面联想，重点看联合字幕是否兼顾 2 模态，不臆测未提供的听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数等信号规格，训练与评测所用音频时长与特征维度均未给出，前瞻延迟与 RTF 亦未报告。
- **训练与评测数据**：训练使用 5,000 个 VALOR 片段及其联合字幕，经大语言模型拆分为视觉与音频目标并构造交换音轨偏好对，按 60 比 40 混合音频对比对与其他多模态对，评测使用 AVHBench 问答、 CMM 多任务与自建 400 个匹配加 400 个交换字幕集。
- **算力与训练耗时**：在单个 NVIDIA GH200 120 GB GPU 上训练 1 个轮次约 3 小时，优化器为 AdamW ，其余并行与存储细节原文未披露。
- **核心超参数与配置**：学习率 2e-5 带余弦退火与预热，偏好系数 0.1 ，全局批量 8 ，训练 1 个轮次，主干冻结视频编码器与音频编码器与大语言模型主干，只更新音频投影层，另两套主干附加 LoRA 。
- **推理速度与部署开销**：原文未披露延迟、吞吐、显存占用与参数量等推理开销，解码步数与缓存策略亦未给出。
- **开源产物与协议状态**：原文给出项目页面但本次未收到可验证的公开证据，代码与权重与数据是否可下载均按原文未披露处理，复现前需自行核对链接有效性与许可范围。
- **附录与补充材料要点**：原文未设独立附录章节，完整多模态成绩称在补充材料中，失效案例为联合字幕视觉泛化与短促硬币声漏检，许可限制原文未披露。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.5/10 | 技术严谨 7.1/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4991`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4991) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/8339.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：ACPO在AVHBench音频幻觉F1达80.4与CMM过度依赖视觉HR达82.0均为表内最佳，音频CIDEr从27.9与13.1大幅提升至43.6与30.6。

- 核心优势：双轴直接消融验证归因对提精确率而敏感对提召回率，并在video-SALMONN-2与Qwen2.5-Omni两款异构主干上均提升，针对通用接地失效。

- 主要短板：仅凭METEOR与CIDEr等自动代理指标主张音频描述与感知提升，未提供人工MOS盲测人数样本量与置信区间支撑。

- 主要短板：依赖GPT-5拆分与嵌入相似度分档但阈值与提示未公开，跨主干LoRA范围不一致且细节缺失，主观验证仅抽查10%难以复核。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
