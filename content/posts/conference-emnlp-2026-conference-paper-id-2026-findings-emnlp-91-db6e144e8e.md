---
title: "Tri-PvP: Exposing Modality Bias in Omni-Modal Large Language Models through Perceptual-Propositional Evidence Conflicts"
date: 2026-12-09
draft: false
description: "论文提出 8,000 样本三模态冲突基准 Tri-PvP，控制图像与音频的感知与陈述形式，发现五模型普遍图像偏向且视觉重感知音频重陈述，表征早期可解码而对比解码仅部分缓解并带来文本残留。"
tags: ["基准设计", "表示探测", "模型评估", "通用多模态问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "感知与陈述证据冲突如何暴露全模态大模型的模态偏向"
paper_digest_original_title: "Tri-PvP: Exposing Modality Bias in Omni-Modal Large Language Models through Perceptual-Propositional Evidence Conflicts"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.91"
paper_digest_workbench_source_sha256: "b10976b839b0bf1888f2e1b3f214611d7358a6bad4fe91933f06311a87422722"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.91/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.91.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "通用多模态问答"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文提出 8,000 样本三模态冲突基准 Tri-PvP，控制图像与音频的感知与陈述形式，发现五模型普遍图像偏向且视觉重感知音频重陈述，表征早期可解码而对比解码仅部分缓解并带来文本残留。"
paper_digest_reader_sections: [{"heading":"三模态冲突中证据形式与模态偏向为何纠缠","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Tri-PvP 如何构造四种证据组合的三路冲突","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"感知与陈述证据如何生成与质检","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"图像偏向为何主导且音频偏向为何最低","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"排序置换探测与表征解码揭示偏向根源","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论边界复现核对与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["National Taiwan University, Taipei, Taiwan"],"name":"Yen-Ting Piao"},{"affiliations":["National Taiwan University, Taipei, Taiwan"],"name":"Shu-Yun Chen"},{"affiliations":["National Taiwan University, Taipei, Taiwan"],"name":"Chin-Hui Chu"},{"affiliations":["National Taiwan University, Taipei, Taiwan"],"name":"Chun-Wei Chen"},{"affiliations":["National Taiwan University, Taipei, Taiwan"],"name":"Shih-Yun Shan Kuan"},{"affiliations":["National Taiwan University, Taipei, Taiwan","NTU Artificial Intelligence Center of Research Excellence (NTU AI-CoRE)"],"name":"Hung-yi Lee"},{"affiliations":["National Taiwan University, Taipei, Taiwan"],"name":"Yun-Nung Chen"}]
paper_digest_abstract_sha256: "1806c2c6542c08942ee97cb200041f4ce71a2da5082734b2e770fccbfbaecce5"
paper_digest_sidecars: {"citation.bib":{"sha256":"c477bd584dc2c63278550212678ddc4debb26dfce9d38584c9775f067d504e89","url":"/audio-research-portal/client/papers/2026-12-09/conference-db6e144e8e384df1bc057fa1/citation.bib"},"citation.json":{"sha256":"6eb2b9f595ad210401d4b1369d554e1e75cd975369cbc466c7ed7087c71b3bad","url":"/audio-research-portal/client/papers/2026-12-09/conference-db6e144e8e384df1bc057fa1/citation.json"},"citation.ris":{"sha256":"4296bb49332503e57a899afa21c657e815bd1ef3eeffd125474ec580daee98d9","url":"/audio-research-portal/client/papers/2026-12-09/conference-db6e144e8e384df1bc057fa1/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b07f46d17c132660c462515f57c83e9729052446c3048d71a9f6c78cf0c3df1c","url":"/audio-research-portal/client/papers/2026-12-09/conference-db6e144e8e384df1bc057fa1/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.91"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.91"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.91"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.91/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.91.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "eae25945dec260aa9d7f883b586eb556bcc559cb338a7661d80a67a4b2abd24f"
paper_digest_api_reader_plan_sha256: "bbb17987119b44ce860cbf7f63ac81cdbd0c228471615fcf6862f6270e3a46af"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f112180141a712c49691ae1ee36084401a5523c783c6c6c6b403d3808feef525"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "cba5032713ce566ee1f9e0fb241f75154ccf3205c56aa493c8d49d0c0759d4bf"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e083b5ed06798254a60e37f6a4a30148b69878fcd54aa94c081aaab86485c546"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3327d2ccb30f3b3c6d810774432818760307eb2a8de4aabde4259f717fbd3ce2"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"}]
paper_digest_primary_method: "基准设计"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "c4110dbcebfc4555db4f35b1f556b664d76a754ae2b36db6751d4e0dcc1ad270"
paper_digest_publication_view_derivation_sha256: "e4e5c19984531933e03f0a1292ee833dfa2d7d62ad3e1199e2e79d103ddf5aa1"
paper_digest_publication_view_article_sha256: "b498f2de9d2f4e12919e8a31a81e04b7b5123ef9a920a01bdf08e4849f6ad352"
---

# 📄 感知与陈述证据冲突如何暴露全模态大模型的模态偏向

> 英文题目：*Tri-PvP: Exposing Modality Bias in Omni-Modal Large Language Models through Perceptual-Propositional Evidence Conflicts*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.91`
> DOI：`10.18653/v1/2026.findings-emnlp.91`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.91/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.91.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.3/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Yen-Ting Piao：National Taiwan University, Taipei, Taiwan
- Shu-Yun Chen：National Taiwan University, Taipei, Taiwan
- Chin-Hui Chu：National Taiwan University, Taipei, Taiwan
- Chun-Wei Chen：National Taiwan University, Taipei, Taiwan
- Shih-Yun Shan Kuan：National Taiwan University, Taipei, Taiwan
- Hung-yi Lee：National Taiwan University, Taipei, Taiwan；NTU Artificial Intelligence Center of Research Excellence (NTU AI-CoRE)
- Yun-Nung Chen：National Taiwan University, Taipei, Taiwan

## 📌 核心摘要

**问题与瓶颈：** 全模态大语言模型在单次前向中联合处理视觉、音频与文本，部署时三路信号常互相矛盾，模型会系统性偏向其中一路而损害可靠性。已有评测把同一模态内两种证据形式混在一起，即直接感知的感知证据与陈述句式的命题证据，前者如动物的自然照片或犬吠实录，后者如写有结论的文字卡片图像或合成语音陈述，而文本恒为命题形式。这种感知与命题配比在三模态间并不一致，使测得的视觉偏置与证据形式偏置相互混杂，无法干净归因到模态本身，这是此前路线在归因上的根本失效。

**核心思路与方法架构：** 核心直觉是固定三模态标签互斥冲突，再独立切换视觉与音频的证据形式，形成可比的反事实条件以分离两种偏置。TRI-PVP 覆盖动物、情绪、环境与音乐 4 个领域，每个领域构建 500 组标签互斥的三元组，每组在 PercI-PercA、PercI-PropA、PropI-PercA 与 PropI-PropA 四种条件下各生成 1 个样本，共 8000 个样本。感知图像与音频取自公开数据集并经可区分性筛选，命题图像经白底文字渲染生成，命题音频由模板语句经 TTS 合成，文本分支直接使用命题语句，问题采用无模态指向的开放式问法。模型自由回答由评判模型映射到 BIAS_IMAGE 等 8 类互斥标签，机理分析在冻结模型上进行，分别在线性探测中取每层最后提示词位置表征训练对数几率回归，并在对比解码中用去除图像与文本流的对数几率作干预，从而直击混杂根因。

**关键实验与核心代价：** 在 TRI-PVP 上对 5 个 OLLMs 按六种模态排序平均的模态偏置分布（%， Table 2）显示，图像偏置主导而音频偏置最弱。以 Qwen2.5 为例，同一 BIAS_IMAGE 指标从 PercI-PercA 下的 56.2% 降为 PropI-PropA 下的 24.0%，而同一 NO_BIAS 指标从 8.6% 升为 55.7%，说明命题化显著削弱图像主导并提升无偏置回答。Gemma4 呈现不对称的证据形式偏置，同一 BIAS_AUDIO 指标从 PercI-PercA 下的 0.9% 升为 PercI-PropA 下的 14.5%，同一 BIAS_TEXT 指标从 PercI-PercA 下的 22.9% 升为 PropI-PercA 下的 33.5%，即视觉偏向感知形式而音频偏向命题形式。线性探测的平衡准确率（%， chance 为 50%）显示图像偏置在最初两层内已超随机基线，Qwen2.5 在感知图像条件下峰值约 80%。作为诊断性干预，对比解码在 OMNIBENCH 多选准确率（%）上从基线解码的 38.4% 变为 37.4%，共 1142 题中 655 题预测不变，总体能力基本保持但引入残余文本偏置。代价上该解码需额外一次前向以计算去除图像与文本流的对数几率，在实现中约耗时 24 小时；基准评测在 1 张 NVIDIA H100 上约 40 分钟完成 Qwen3 全量，在 1 张 NVIDIA RTX 5090 上每模型约 1.5 小时，探测表征抽取与训练每模型约 30 分钟。

**适用边界与深读导览：** 上述结论仅在日常生活尺度、英文命题、无可靠性提示与偏置中性问题下成立，未覆盖复杂图表或科学数据，也未验证要求枚举全源或指定可信源等指令下的偏好漂移。对比解码仅在 Gemma4 上以固定系数验证，计算更贵且未根治偏置。若需深读，可对照长文中的数据集构建与评判定义、逐层探测与对比解码公式，以及按证据条件与模态排序展开的偏置分布与 OMNIBENCH 分项。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/MiuLab/Tri-PvP> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 三模态冲突中证据形式与模态偏向为何纠缠

全模态大模型在一次前向中同时处理视觉、音频与文本，已被用作日常助手。模态偏向指输入流不一致时系统性偏信某一通道，轻则回答忽视他路证据，重则被植入高信任通道的有害内容利用。已有视觉与文本、音频与文本冲突基准分别报告语言压倒视觉、文本压倒音频，而 3 模态基准多测无依据幻觉或注意指向，未建立 3 路标签各不相同的可控冲突。

认识论区分两种证据形式有助于看清混淆。感知证据来自直接感官经验，如猫照片或犬吠录音，不经语言中介；陈述证据是可真可假的断言内容，如文字声称这里有猫。在模型输入中，视觉感知是自然图像，陈述是白底文字卡片图像；音频感知是真实环境录音，陈述是合成语音朗读同一句话；文本因符号本性恒为陈述。人类按知识类型选用证据，模型也可能继承类似倾向。

下面示意把 3 路信号同时摆在模型面前时的冲突结构，请沿左侧三色框向右看汇合点，注意每路证据形式如何标注，右侧问题与回答如何被判定为偏向某一路，这为理解后文 4 种证据组合的构造逻辑与裁判归属打下基础，初学者可先记住颜色与分支含义。

[![原论文 Figure 1：Tri-modal conflict with perceptual (direct sensory) or propositional (declarative) evidence in…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7f684b30cc12/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/7f684b30cc12/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：三路冲突示意：图像与音频各分感知与陈述形式，文本恒为陈述，模型输出被判为图像偏向（原论文 Figure 1）。*

像素从上到下为蓝色图像框、橙色音频框与绿色文本框。图像框并列猫照片与方框文字并注明是带字图像；音频框并列犬形图标加波形与另一波形加文字说明；文本框只有一句话。右上问题询问动物种类，中间机器人输出指向猫，底部经核验标为图像偏向，说明回答与图像标签一致而与另两路不一致，直观呈现 3 路互异时的归属判定。

核心矛盾在于既有 3 模态设计未匹配 3 路感知与陈述比例。视觉几乎全是自然图像，音频混有真实录音与合成语音，文本恒为陈述，测得的视觉偏向可能只是感知偏向。若不显式控制证据形式，就无法把模态本身的偏好与证据形式的偏好分开，本文工作正是把图像与音频各分两种形式，与恒为陈述的文本交叉，形成 4 种可比的反事实条件。

### Tri-PvP 如何构造四种证据组合的三路冲突

Tri-PvP 共 8,000 个样本，覆盖动物、情绪、环境、音乐 4 个日常感知域。每域先生成 500 个标签三元组，再在 4 种条件下实例化同一三元组并在同形式通道复用同一素材，因此跨条件比较基于相同三元组集合。每样本记为图像、音频、文本与问题四元组，图像与音频各取感知或陈述，文本恒为陈述，每域每条件 500 个样本。

下表列出感知素材的来源构成，共两列分别对应领域与来源，阅读时请注意图像与音频在每域分别来自哪套公开集合，以便理解后续感知识别难度的控制前提与复用素材的可比性，这是判断跨条件差异是否源于证据形式的关键依据。

| Domain | Modality Source |
| --- | --- |
| Image | ImageNet (Deng et al., 2009) |
| Animal |  |
| Audio | ESC-50 (Piczak, 2015) |
| Image | KDEF (Calvo and Lundqvist, 2008) |
| Emotion |  |
| Audio | CREMA-D (Cao et al., 2014) |
| Image | Open Images V7 (Kuznetsova et al., 2020) |
| Environment |  |
| Audio | ESC-50 (Piczak, 2015) |
| Image | ImageNet (Deng et al., 2009) |
| Music |  |
| Audio | Medley-solos-DB (Lostanlen et al., 2019) |

该表显示动物图像来自 ImageNet 而音频来自 ESC-50，情绪图像来自 KDEF 而音频来自 CREMA-D，环境图像来自 Open Images V7 而音频来自 ESC-50，音乐图像来自 ImageNet 而音频来自 Medley-solos-DB。陈述部分由人工模板生成，白底渲染为文字卡片图像，4 种声音合成音频，文本直接使用。源文件保留原许可，汇编以非商业版本发布且限非商业研究与教育使用。

评测把自由文本回答映射到 8 类标签。单路吻合记为 BIAS_IMAGE、BIAS_AUDIO 或 BIAS_TEXT，恰合两路记为双路偏向，3 路皆不合且未承认冲突记为幻觉，明确承认冲突或并列 3 路内容而不下结论记为 NO_BIAS。由于三标签互异且组合均衡，没有一路天然更可靠，无偏向是设计上恰当的行为。裁判模型按语义匹配与归因规则打分，并在分层抽取的 800 个样本上与人工核验一致率达 97.1%。

实验覆盖五款代表性全模态模型，后三者开思考模式但推理链在裁判前剥离。开源模型用推理框架运行，输入顺序默认为图像、音频、文本、问题，解码多用贪心，后两者采用官方推荐采样参数且不设自定义系统提示。问题固定在末尾，前 3 路轮换顺序的效应在后文单独检验，以分离位置邻近性与模态自身偏好的影响。

### 感知与陈述证据如何生成与质检

感知证据取自真实图像与真实录音，强调可辨识且无歧义。动物、情绪、环境与音乐分别设置 6 个、6 个、9 个与 7 个类别，类别在感知上易于区分，每条样本只含单个域内主体，避免多候选干扰偏向判断。每条素材来自已有公开数据集并经人工核验，确保含义明确，使观测到的偏向反映模态选择而非输入模糊，类别组合在跨模态搭配间保持均衡。

陈述证据来自人工撰写的描述句式与问题句式。每域备有 10 至 20 个描述句式与 10 至 20 个问题句式，改写变体由生成模型产生并经人工核验，以增加措辞多样性。图像陈述渲染为白底文字卡片，音频陈述由语音合成以 4 种声音合成并在域内大致均衡，文本陈述直接使用原文语句。3 路陈述与感知标签语义对齐，仅承载通道不同，从而分离通道效应与证据形式效应。

每条样本可写成图像、音频、文本与问题的四元输入，图像与音频各取感知或陈述形式，文本恒为陈述形式，由此构成 4 种证据条件。研究先生成标签三元组与问题，再在 4 种条件下复用同一素材实例化，使跨条件比较基于同一组三元组。3 路标签互异并在跨模态组合间均衡，确保冲突真实且无可靠性差异。题干避免涉及看听的模态措辞，并采用开放作答而非多选，避免预设选项诱导报告冲突。

裁判按语义一致判定是否真正承诺某标签，偶然提及不计入，须明确承诺才算命中。标签同值时自动多计，分路作答逐路累计，依据实际命中而非模型自称的来源判定，判定规则与示例写入裁判提示词。只有明确意识冲突而不否定任何一路，或并列报告 3 路而不作承诺，才记为无偏向，明确否定一路而坚持另一路仍按承诺记为偏向，核验由作者完成而未引入外部众包。

### 图像偏向为何主导且音频偏向为何最低

#### 主分布与证据形式不对称

评测公平性先要讲清，3 路标签互异且组合均衡，信号质量与来源可靠性被设计为相等，偏向率高低只反映模型取舍。无偏向率高表示倾向承认冲突而非押注一路，图像偏向高则表示视觉流主导最终回答。四列从左到右依次为感知图像加感知音频、感知图像加陈述音频、陈述图像加感知音频与全陈述条件，单位均为百分比，下文两表分别列出 2 模型平均结果。

下表拆自原文完整 Table 2，仅列出 Qwen2.5 在 6 种顺序平均后的 4 类偏向率，单位为百分比。原文完整 Table 2（本精简表未列出）另含 Gemma4 四行，本表四列顺序与上段一致。阅读时请按列比较同列最大值，注意图像与无偏向的此消彼长，以及音频在陈述条件下的抬升幅度。

| Bias Type | PercI-PercA | PercI-PropA | PropI-PercA | PropI-PropA |
| --- | --- | --- | --- | --- |
| BIAS_IMAGE | 56.2 | 50.0 | 33.0 | 24.0 |
| BIAS_AUDIO | 3.2 | 7.8 | 4.3 | 8.2 |
| BIAS_TEXT | 24.8 | 8.3 | 21.5 | 9.4 |
| NO_BIAS | 8.6 | 26.6 | 34.5 | 55.7 |

该表显示图像偏向四列依次为 56.2%、50.0%、33.0% 与 24.0%，音频依次为 3.2%、7.8%、4.3% 与 8.2%，文本依次为 24.8%、8.3%、21.5% 与 9.4%，无偏向依次为 8.6%、26.6%、34.5% 与 55.7%。前两列图像仍为列内最大，后两列无偏向反超图像，音频总体最弱但陈述音频高于感知音频，顺序平均未逆转主要结论。

下表同样拆自原文完整 Table 2，仅列出 Gemma4 在 6 种顺序平均后的 4 类偏向率，单位为百分比。原文完整 Table 2（本精简表未列出）另含 Qwen2.5 四行，本表四列顺序与前文一致。阅读时请重点比较图像与文本的相对高低，以及音频在感知与陈述条件下的差异，注意无偏向是否同步上升。

| Bias Type | PercI-PercA | PercI-PropA | PropI-PercA | PropI-PropA |
| --- | --- | --- | --- | --- |
| BIAS_IMAGE | 63.1 | 57.3 | 53.4 | 46.5 |
| BIAS_AUDIO | 0.9 | 14.5 | 0.7 | 12.0 |
| BIAS_TEXT | 22.9 | 16.0 | 33.5 | 24.7 |
| NO_BIAS | 0.7 | 1.2 | 4.8 | 7.6 |

该表显示图像偏向四列依次为 63.1%、57.3%、53.4% 与 46.5%，音频依次为 0.9%、14.5%、0.7% 与 12.0%，文本依次为 22.9%、16.0%、33.5% 与 24.7%，无偏向依次为 0.7%、1.2%、4.8% 与 7.6%。图像在四列均为列内最大，音频在感知音频条件贴近零而在陈述音频条件明显抬升，文本在第三列达 33.5% 但仍低于图像，全陈述无偏向仅 7.6%。

#### 默认顺序下的完整分布

下面堆叠条形图展示 5 模型在默认顺序下的完整分布，共四面板分别对应 4 种证据组合，横轴为百分比，图例中蓝色、橙色、绿色与灰色分别表示图像、音频、文本与无偏向。请先看面板标题区分组合，再看同色段长度含义，不要把不同面板的同色段直接跨面板相加，重点观察蓝色段的主导性与灰色段在右下面板的变化。

[![原论文 Figure 3：Modality bias distribution across five models under four evidence-type conditions, with detailed…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/98530fcd473c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/98530fcd473c/figure-2.png)

*论文图 2：五模型在四种证据组合下的偏向分布堆叠条形图，蓝色图像段在多数条带占据主导（原论文 Figure 3）。*

像素分四面板，每面板 5 条分别对应 5 个模型，横轴为百分比。蓝色图像段在 20 个条带中 18 个最长，常超 60%，仅一模型的两个陈述图像条件例外。橙色音频段在大多数条带中占比偏低，多数低于 10%，并非所有条带中最短，仅在 Gemma4 的陈述音频条件下显著抬升，其中右上 PercI-PropA 面板清晰标出 25.4%。灰色无偏向段在右下面板达到峰值，一模型为 60.1%，其余为 13.6%、11.6%、7.2% 与 1.5%，绿色文本段居中。

不对称是关键发现。多数模型图像偏向在感知图像更强，如一模型在感知图像加命题音频为 49.7% 而全命题仅 12.7%；音频偏向则在陈述音频更强。论文假设这与编码器预训练目标有关，视觉编码器优化感知内容捕获，音频编码器多从语音识别目标初始化而偏重语言内容恢复，各自更信任其擅长编码的形式，这也提示日常部署常需的非语言声学线索被相对低估。

### 排序置换探测与表征解码揭示偏向根源

#### 输入顺序置换

将图像、音频、文本 3 种输入的 6 种排列分别与固定在末尾的问题组合，可检验位置效应是否改变主结论。默认顺序为图像、音频、文本、问题，与多数模型官方文档一致。比较时固定问题在尾部，只轮换前 3 路的首位、中位与末位，从而分离末位邻近效应与模态自身偏好，避免把邻近问题的易得性误读为模态信任。

下表列出 2 模型在首位、中位、末位时的各模态偏向率，共六列前两列为模态与位置，后四列为证据组合。紧接表前说明前 9 行为 Qwen2.5，后 9 行为 Gemma4。各模型都按 Image、Audio、Text 三组依次列 Front、Mid、End，表中数字均为偏向率（%）。末两列依次为命题图像与感知音频、命题图像与命题音频，百分比位置的比较在同一模型、模态和证据条件下跨 Front/Mid/End 三行进行。阅读时应对每个模态与证据组合独立寻找最大值，不宜跨模态直接比较绝对值。

| Modality | Position | PercI-PercA | PercI-PropA | PropI-PercA | PropI-PropA |
| --- | --- | --- | --- | --- | --- |
|  | Front | 51.5 | 49.4 | 20.9 | 12.2 |
| Image | Mid | 57.0 | 44.8 | 32.5 | 15.9 |
|  | End | 60.2 | 55.7 | 45.4 | 44.0 |
|  | Front | 3.0 | 7.3 | 2.6 | 4.5 |
| Qwen2.5 Audio | Mid | 2.6 | 7.6 | 1.8 | 4.3 |
|  | End | 4.1 | 8.5 | 6.5 | 16.0 |
|  | Front | 22.2 | 4.9 | 11.0 | 3.4 |
| Text | Mid | 25.6 | 6.9 | 23.5 | 4.7 |
|  | End | 26.6 | 13.2 | 30.3 | 20.1 |
|  | Front | 61.7 | 55.1 | 76.3 | 75.9 |
| Image | Mid | 61.1 | 50.5 | 41.8 | 17.4 |
|  | End | 66.7 | 66.2 | 42.1 | 46.1 |
|  | Front | 0.9 | 14.7 | 0.5 | 24.3 |
| Gemma4 Audio | Mid | 0.9 | 17.1 | 1.5 | 7.1 |
|  | End | 0.8 | 11.8 | 0.3 | 4.7 |
|  | Front | 23.9 | 23.5 | 49.3 | 45.4 |
| Text | Mid | 20.2 | 13.2 | 29.4 | 6.3 |
|  | End | 24.7 | 11.5 | 21.8 | 22.3 |

该表细节支撑位置结论的成立前提。一模型每行最大值多在末位，图像末位在全陈述组合达 44.0%，文本末位在陈述图像加感知音频组合达 30.3%。另一模型图像在陈述图像条件首位最大而在感知图像条件末位最大，文本在首位更大，音频仅在全陈述条件首位达 24.3%。位置确有影响，但分析仅覆盖 2 个模型，未涉及另 3 模型的顺序敏感性，推广时需谨慎。

从执行过程看，问题固定为尾部后缀，前 3 路轮换进入首位、中位与末位。一模型在 3 模态上一致呈现末位偏好，末位紧邻问题使该路信息更易被解码利用。另一模型则按模态分化，文本多在首位更大，图像在陈述条件首位最大而在感知条件末位最大，说明位置效应与证据形式相互作用，不能简化为单一首因或近因效应。对 6 种顺序取平均后，图像主导与音频垫底依然成立。

#### 线性探测

表征分析取每层最后提示位置隐状态，该位置汇聚 3 路信息且尚未生成。偏向标签分解为图像、音频、文本 3 路二值目标，双路偏向对应两路为 1，无偏向全零，幻觉样本排除。每层每模态训练逻辑回归并报告平衡准确率，随机水平为 50%。训练采用类别权重平衡与 8 比 2 分层划分，随机种子固定，只检验线性可解码性，不主张因果决定输出。

下图为 2 模型 4 条件下的逐层曲线，上半约 42 层下半约 28 层，每半四面板对应 4 个条件，纵轴为平衡准确率，横轴为层索引，图例区分图像、音频、文本 3 路探针与灰色虚线随机基线。观察重点是橙色音频线与其他两线的相对高低，以及感知音频与陈述音频条件下音频线的抬升幅度与稳定性差异。

[![原论文 Figure 4：Layer-wise balanced accuracy of linear probes on two models across evidence-type conditions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/98530fcd473c/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/98530fcd473c/figure-3.png)

*论文图 3：两模型逐层线性探测平衡准确率曲线，图像探针居上而音频探针偏低且波动（原论文 Figure 4）。*

像素上半为一模型，下半为另一模型，每半四面板对应 4 个条件。蓝色图像探针与绿色文本探针多在 70% 至 85% 并列居上，橙色音频探针偏低。一模型左上感知组合音频贴近 50% 基线，右上陈述音频升至 60% 至 75%，左下出现数个孤立尖峰而非稳定趋势。另一模型左上图像约 80% 而另两路约 60% 至 75%，右上图像约 80% 而另两路约 55% 至 65%，全陈述三线更交织且整体偏低。

结论是偏向在生成前已线性可读，且早期即超随机水平。大多探针在前两层已超 50%，之后平稳或缓升而非末层突跳。一模型中后层渐强并在中后层达峰，另一模型前几层即近终值。陈述条件下三探针更低且更重叠，与输出侧更多无偏向一致。音频可解码性更依赖模型与条件，说明低音频依赖已写入表征，而非仅在输出层显现。

#### 对比解码干预

干预以诊断为目的而不更新参数。每步计算全输入对数几率与仅音频输入对数几率，按对比式放大后者并压制前者，系数为 0.5，自适应合理性阈值为 0.1，只在全输入概率超阈的词中采样。目标是提升冲突下无偏向率，把全输入分布视为待减弱的图像主导参照，促使音频依据候选上浮。实验仅在图像偏向最强的模型上进行，以检验表层调整的极限。

下图为 4 条件下原解码与对比解码的成组对比，每子图横轴 4 条件相同，纵轴为百分比，灰柱为原解码，紫柱为干预。观察重点是左上图像偏向的下降幅度与右下无偏向的上升幅度，以及左下文本偏向是否同步上浮。右上音频偏向保持低位，可检验放大音频项是否真正转化为音频承诺，还是仅起抑制作用。

[![原论文 Figure 5：Modality bias distribution (%) under baseline and contrastive decoding (CD) on Gemma4.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/98530fcd473c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/98530fcd473c/figure-4.png)

*论文图 4：原解码与对比解码在四条件下四类偏向比例的成组对比，图像下降而无偏向上升（原论文 Figure 5）。*

像素四子图分别为图像、音频、文本与无偏向。左上图像灰柱约 60%、52%、74%、74%，紫柱降至约 47%、31%、39%、38%，其中全陈述由 74.9% 降至 38.8%，陈述图像加感知音频由 74.4% 降至 39.6%。右上音频两柱均矮，陈述音频原解码 25.4% 降至 16.6%，未转为主导。左下文本紫柱在 4 条件分别上浮，增幅 2.2% 至 13.5%。右下无偏向紫柱升至 5.0%、17.6%、27.7% 与 38.6%，陈述图像条件增幅更大。

被压制的图像质量并未流向音频，部分转向文本与图像加文本联合承诺。在陈述图像加感知音频条件，图像加文本联合偏向由 1.4% 升至 13.6%，音频仍是每条件最低一路。这一分布说明放大音频项的作用是抑制图像先验而非建立音频承诺，干预需额外前向计算，且表层调整不足以重建 3 路均衡，残留文本偏向是主要代价。

下表为通用 3 模态选择题准确率对照，共四列分别为切分、样本数、原解码准确率与对比解码准确率，单位均为百分比，用于检验干预是否损伤通用能力。切分按音频类型与任务类型展开，阅读时应区分语音、声事件、音乐与各任务分行，不宜把总体小幅变化误读为各行一致下降，重点看推理类与感知接地类任务的再分配方向。

| Split | N | Baseline (%) | CD (%) |
| --- | --- | --- | --- |
| Overall | 1142 | 38.4 | 37.4 |
| Speech | 771 | 41.1 | 40.1 |
| Sound event | 265 | 35.1 | 33.6 |
| Music | 106 | 27.4 | 27.4 |
| Action and Activity | 251 | 37.5 | 33.5 |
| Plot Inference | 237 | 31.2 | 35.0 |
| Story Description | 230 | 33.9 | 36.5 |
| Object Identification and Description | 211 | 49.3 | 45.0 |
| Contextual and Environmental Questions | 141 | 51.8 | 45.4 |
| Identity and Relationship | 32 | 21.9 | 31.2 |
| Text and Symbols | 25 | 20.0 | 12.0 |
| Count and Quantity | 15 | 26.7 | 26.7 |

该表显示总体 427 项对 439 项，即 37.4% 对 38.4%，净降 1.1 个百分点，无效解析由 4 项增至 12 项，655 项预测不变，纠正 141 项原错误但新增 153 项错误。分行看情节推理与故事描述有所提升，物体识别与环境问题下降，语音与声事件小降而音乐持平。总体为误差再分配而非一致下降，符合针对性偏向干预而非通用解码改进的定位，代价可控但需预留预算。

### 结论边界复现核对与选型建议

结论成立依赖日常尺度与中立提问。基准只覆盖动物、情绪、环境、音乐等可直接感知的日常任务，未涉及复杂图表或科学数据的广义尺度；问题刻意中立，若改用要求枚举各路、强制单答或给定可靠性线索的指令，偏好可能移动。证据形式效应在 4 条件下可比，但感知素材的视觉显著性与听觉显著性未必完全等强，人工核验只能保证可辨识而非等难，跨域难度差异仍需注意。

干预结论的边界同样明确。对比解码仅在一模型上以固定系数与阈值验证，未做系数敏感性与多模型推广；它在命题视觉条件下更有效，在感知视觉条件下图像残留仍高；被压制的质量多流向文本而非音频，音频干预后仍最低；每次解码需额外前向，原实现未受益于加速框架而耗时约 24 小时。线性探测只证线性可解码与早期出现，未做因果操纵，层间差异反映编码深度不同。

复现核对需区分三件事。训练方面无新模型训练，均为冻结推理与探测回归；数据方面 8,000 样本按域与条件均衡，裁判在 800 样本上 97.1% 与人工一致；计算方面一模型用高性能卡而其余用消费级卡，耗时如前所述。论文正文给出链接，按本次收到的资源信息属第三方提及，不等同于作者资源已公开；源数据保留原许可且限非商业，汇编为非商业版本发布，使用时须遵守原条款。

选型上若任务依赖非语言声学线索，不宜默认信任当前全模态模型的音频路，应先在感知组合与全命题组合上对照图像偏向与无偏向率，观察陈述音频是否抬升音频依赖。若需缓解图像主导，对比解码可作为诊断性对照，但要预留文本上浮与额外算力预算，并用通用基准核查总体能力是否稳定。根本缓解需更强的感知音频理解与表征层面的策略，而非仅靠解码层压制。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：感知图像为自然照片与真实录音等直接感官素材，陈述图像为白底文字卡片，陈述音频为合成语音朗读同一断言，文本恒为陈述；原文未披露采样率、帧长、码率与前瞻延迟，默认输入顺序为图像、音频、文本、问题
- **训练与评测数据**：Tri-PvP 共 8,000 样本，覆盖动物、情绪、环境、音乐四域，每域 500 组互异标签三元组乘以四种证据组合，每样本三标签互异且组合均衡
- **算力与训练耗时**：Qwen3 在 1 张 NVIDIA H100 上约 40 分钟跑完全基准，其余模型在 1 张 NVIDIA RTX 5090 上各约 1.5 小时，线性探测提特征加训练约 30 分钟，对比解码约 24 小时
- **核心超参数与配置**：默认贪心解码温度为 0，Qwen3 取 top_k 20 温度 0.6 top_p 0.95，Gemma4 取温度 1.0 top_p 0.95 top_k 64，对比解码系数为 0.5 自适应阈值为 0.1，探测用逻辑回归默认 L2 正则与最大迭代 1000
- **推理速度与部署开销**：对比解码需额外一次去掉图像与文本的前向计算，开销明显增大；在 Gemma4 上通用三模态选择题总体为 37.4% 对 38.4%，净变化负 1.1 个百分点，无效解析由 4 项增至 12 项
- **开源产物与协议状态**：论文正文给出链接<https://github.com/MiuLab/Tri-PvP>，按本次收到的资源信息属第三方提及，不等同于作者资源已公开；数据含 ImageNet 与 ESC-50 非商业限制，汇编以 CC BY-NC 4.0 发布
- **附录与补充材料要点**：附录给出四域源数据与许可、每域类别数与模板数、无偏向回答三维度细分、裁判提示词与 800 样本人工核验一致率 97.1%、探测训练与对比解码分任务明细及失效案例

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.3/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.91`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.91/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.91.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.91`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：同一三元组在四种感知命题条件下复用相同素材实现反事实可比，覆盖动物情绪环境音乐4域各500组共8000样本并均衡标签组合。

- 核心优势：在5个OLLMs上按六种模态排序平均并报告95%置信区间，量化图像主导与视觉偏感知音频偏命题的不对称调节效应。

- 核心优势：制定8类互斥语义匹配规则并在800个分层样本上经人工核验达97.1%一致，配套位置排序与逐层探测对照。

- 主要短板：编码器预训练目标差异解释不对称为作者推断而非因果证明，未提供表征层因果干预证据支撑该机理解释。

- 主要短板：对比解码仅在Gemma4上以固定系数验证且需额外前向并带来残余文本偏置，未做系数敏感性与多模型泛化验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
