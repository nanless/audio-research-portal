---
title: "You Have a Face for Radio: Bias in Multimodal Speech Recognition Models"
date: 2026-11-30
draft: false
description: "本文用 75, 000 条唇形同步控制视频检验音视频语音识别在转写同一音频时是否因人脸种族与性别出现 WER 差异，发现最大极差达 4.05 个点且静态脸对照仍显著，代价是合成近似与仅英语有限覆盖"
tags: ["数据集", "评测协议", "公平性", "音视频语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "同一段音频换上不同人脸后转写准确率为何变化"
paper_digest_original_title: "You Have a Face for Radio: Bias in Multimodal Speech Recognition Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2681"
paper_digest_workbench_source_sha256: "122bd434b7af3a22b4a2ce9f7caef9ef33e940301157b02796f22761a8cb7df0"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2681/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2681.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频语音识别"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "本文用 75, 000 条唇形同步控制视频检验音视频语音识别在转写同一音频时是否因人脸种族与性别出现 WER 差异，发现最大极差达 4.05 个点且静态脸对照仍显著，代价是合成近似与仅英语有限覆盖"
paper_digest_reader_sections: [{"heading":"同一段音频配不同人脸时转写为何出现系统性偏差","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"75, 000 条合成视频构成的可比偏置探针总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"唇形同步有效性验证与显著性检验如何支撑归因","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"相同音频更换人脸后词错误率分化有多大","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"静态人脸与噪声对照揭示偏置来源与失效模式","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"合成近似、覆盖边界与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Maya K. Nachesa"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Vlad Niculae"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Vagrant Gautam"}]
paper_digest_abstract_sha256: "2832d7c477257d6d78c20db2275bb09260921b7b3c77d0178af6d4aefe2ac077"
paper_digest_sidecars: {"citation.bib":{"sha256":"ea5663a07246dfe17995034c3e0043b091ec3d8a8095dae0ddb9adf462c088f1","url":"/audio-research-portal/client/papers/2026-11-30/conference-300fe0a599ebce0181428822/citation.bib"},"citation.json":{"sha256":"6c3cc8840de98e341082e9618fead8862d885c3b69858a89967fa2c8e50fc1f5","url":"/audio-research-portal/client/papers/2026-11-30/conference-300fe0a599ebce0181428822/citation.json"},"citation.ris":{"sha256":"f33a00f3f2b9d918581da1d926a07ef737e939fc009b68d465c2a624818052ec","url":"/audio-research-portal/client/papers/2026-11-30/conference-300fe0a599ebce0181428822/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"463b8f48b605cdd2fd3eb4c4209c83e32b2463b738b9565386ef72bd6ae14f0d","url":"/audio-research-portal/client/papers/2026-11-30/conference-300fe0a599ebce0181428822/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2681"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2681"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2681"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2681/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2681.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "fd8abcda91982ebd220811437e987753613281ce955ac66b3f6e02a9c336c844"
paper_digest_api_reader_plan_sha256: "fd71c1ba64602a12bce08aea950c4adce90ecb1fd87ebfe58f83b207e15aa695"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d15066b86109584768aec4dd90abfca29c1b5f5c5a273ddcb421aaca45755934"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "31d0b44f2974844174770446b7e38b8371381bcbd7fea4d5a34714212cc63ce4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "448685773c9bef10edea7e20fc588c152f9f2c37a05652da409b3c0bf228392d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "dbcc4f88e5b803a7671dc57b78c10b7b9e1552afa2a777b6f253cbf7149aaaa4"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.fairness","label":"公平性"},{"facet":"task","id":"task.av-asr","label":"音视频语音识别"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 同一段音频换上不同人脸后转写准确率为何变化

> 英文题目：*You Have a Face for Radio: Bias in Multimodal Speech Recognition Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2681`
> DOI：`10.18653/v1/2026.emnlp-main.2681`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2681/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2681.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Maya K. Nachesa：机构信息未能从会议 PDF 纯文本可靠映射
- Vlad Niculae：机构信息未能从会议 PDF 纯文本可靠映射
- Vagrant Gautam：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 音视频语音识别 (audio-visual speech recognition, AVSR) 以含噪语音与说话人视频为输入，以英文转写文本为输出，主流工作把视觉视为降噪与字幕增益，却未检验视觉本身是否带来新的不公平。人类感知中存在逆向语言刻板印象，即视觉感知的族裔等非语言因素会改变对同一段语音的理解，而既有偏差研究多停留于单模态图像分类或纯音频语音识别，缺乏音频严格对齐的多模态对照，因而无法分离视觉偏差与口音或录音质量差异。

**核心思路与方法架构：** 与最接近的缺帧稳健性评测相比，本文增量在于构建匹配假装对照，将同一段音频系统性配对不同人脸并测量转写变化，保留音频不变，只扰动视觉族裔与性别。沿单条样本的表征流追踪，第一步做受控配对与合成，取 CommonVoice 17.0 的英文朗读音频共 150 段与 500 张标准化中性表情人脸全组合，人脸覆盖 Asian、Black、Indian、Latinx 与 White 共 5 类族裔标记与 Female 和 Male 两类性别标记，每种组合经下采样至高度 256 后由 WAV2LIP + GAN 驱动唇形同步生成视频，共 75,000 个视频，并复制为干净与叠加信噪比 5 dB 巴伯尔噪声两版以检验噪声增益假设。第二步做冻结推理与对照转写，将两版视频分别送入冻结的 MWHISPER-FLAMINGO MEDIUM 与 GEMINI-2.5-FLASH 做离线转写，前者取灰度唇部裁剪加音频，后者取 Base64 全视频加文本提示，同时关闭视频得到纯音频识别基线，从而在音频严格相同时分离视觉偏差。第三步做偏差度量，以语料级词错率 WER (词错率，越低越好 ↓) 的跨人脸极差度量服务质量差异并做置换检验，直击音频不变时视觉是否改变输出这一根因。

**关键实验与核心代价：** 在 150 段音频与 500 张人脸组合的 75,000 个视频上，以语料级词错率 WER (词错率，越低越好 ↓) 为指标，GEMINI 在全部 6 种口音与噪声组合中均低于 MWHISPER-FLAMINGO，例如无噪声 Indian 口音下 10.84 对 24.13，有噪声 US 口音下 23.60 对 34.75，前者低于后者。同一批音频配不同人脸时出现服务质量差异，无噪声 Indian 口音下 MWHISPER-FLAMINGO 族裔极差为 4.05 个 WER 点且 p < 0.005 显著，而性别极差 2.06 与交叉极差 1.14 均不显著；无噪声 UK 口音下该模型性别极差 1.34 与交叉极差 2.27 均显著，有噪声 US 口音下族裔、性别与交叉极差分别为 1.75、1.45 与 3.95 且均显著。关键对照显示静态人脸视频下两模型仍现族裔与性别差异，说明偏差并非唇形同步伪影单独所致，而主要代价是无噪声时视觉输入反而使平均 WER 高于纯音频基线，有噪声时 MWHISPER-FLAMINGO 仅 UK 改善、GEMINI 在 UK 下 34.29 略高于 34.26 未改善，与正文称 GEMINI 全部改善存在小数级出入，原文如此报告，存在字面算术出入，原文未解释。

**适用边界与深读导览：** 结论成立前提是合成唇形同步可近似真实说话视频，且限于英文与 UK、US、Indian 三类口音和 500 张人脸，未覆盖其他语言、口音与真实拍摄条件，自陈标签与视觉感知之间的差异亦未建模。GEMINI 更优可能受训练测试污染影响，噪声下拒识与幻觉会推高 WER，需结合附录实例理解。欲深究质量筛选公式、置换检验构造与分族裔性别完整 WER 分解，可查阅下方方法概述、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/ltl-uva/MultiModalSpeechBias> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 同一段音频配不同人脸时转写为何出现系统性偏差

#### 背景与动机

多模态研究把文本、图像、视频与音频纳入同一系统，音视频语音识别希望借助嘴部画面在噪声下稳住转写，并支撑自动字幕等应用。人类感知早有线索，嘴形有助于在噪声下听清言语，但视觉呈现的说话人种族等信息有时反而损害听觉判断，这种现象被称为逆向语言刻板印象。从听觉与视觉共同参与感知的经典观察来看，唇动与声音的配合既能在噪声下提升可懂度，也可能因外显身份引发误判，这正是本文把含噪条件作为主战场的动机。单模态偏置在视觉与语音中已有较多研究，多模态叠加是否带来新的差异，此前缺少规模化证据。自然视频若要做到音频严格一致，需要精细录制与筛选，成本很高，这是关键瓶颈。在干净条件下音频往往已足够，视频裁剪失败或偏离镜头时帮助有限，已有工作也显示视觉输入主要在含噪时带来增益，这使得含噪与干净的对比成为检验视觉作用的关键。

#### 偏置的界定与度量

本文把问题收敛为可检验的对照，输入是同一段英文音频搭配不同种族与性别的人脸视频，输出是转写文本，指标为 WER（词错误率），数值越低越好。偏置被界定为仅因人脸视觉线索变化而导致的 WER 显著变化，这种变化本不该影响对同一音频的转写。这一界定贴近人类逆向刻板印象，也与方言审计中的服务质量伤害思路一致，即系统在不同人群间工作得不一样好本身即构成伤害。该思路把显著的 WER 起伏视为实际使用中的直接损害，而不只是数字波动。度量采用语料库级平均，并按文档长度加权，以反映长短不一的语句对总体质量的不同贡献，标准差与标准误则分别刻画离散与均值不确定性。显著性判断采用按音频分层的单侧置换检验，重复 10000 次，行内以最大统计量方法校正多重比较，行间再用邦费罗尼方法校正，以避免把随机起伏误判为人群差异。

#### 已有工作的盲区与对照思路

已有路线各有盲区，英文语音识别偏置多关注口音与方言等声学可感知差异，音视频鲁棒性多关注丢帧等视觉缺失，社会语言学的匹配伪装检验虽能固定音频只更换外显身份，但常用刺激很短，仅 3 个单字或少数说话人，需反复录制并挑选语速一致版本，难以扩展到多说话人、长语句与多种族人脸的大规模比较。例如既有视频对照由 4 位说话人分别提供音频与视频，再挑选语速一致版本组合，人类听评还曾对比白人与南亚裔、白人与亚裔照片配同一音频的情形，条件与样本都很有限。本文沿用匹配伪装的思想，但以合成方式实现规模化，用可控的人脸与音频配对代替难以采集的真实视频，从而分离视觉影响与音频本身的质量差异。已有听评研究显示信噪比从负值向零靠近时，真实视频与合成视频相对纯音频的提升幅度相近，本文含噪条件的 SNR 为 5 分贝，作者认为可能落在同一趋势内，并以静态人脸视频作参照，说明差异并非完全来自唇形合成。

#### 交叉视角与评测指向

本文的关切还包括交叉情形，单一维度的平均差异可能掩盖特定种族与性别组合上的更大落差，而这类落差在视觉与语言研究中已有先例。因此，评测需同时考察种族、性别以及两者交叉，判断模型在转写完全相同的音频集合时是否因配对人脸不同而出现系统性起伏。评测对象覆盖两类有代表性的系统，一类面向唇读与多语噪声鲁棒，另一类为通用多模态大模型，二者均支持关闭视觉输入的纯音频对照，从而得到同一音频集合上的共同起点。两类系统处理视觉的方式不同，一个取灰度嘴部裁剪区域与音频分别输入，另一个对完整视频作编码后连同提示输入，这一分工差异有助于判断偏置来自视觉通路还是通用转写流程。这一指向为开发者修复多模态组合带来的不公提供依据，也提醒更多信号未必带来更好结果，甚至可能引发偏置结果。

### 75, 000 条合成视频构成的可比偏置探针总览

#### 人脸与音频来源

方法上本文不训练新识别器，增量是一套可复用的合成评测流程，只把难以采集的真实视频替换为可控合成，保留预训练模型的识别能力。用 500 张标准化人脸与 150 条英文音频全配对，得到 75,000 条唇形同步视频，再制作 5 dB 巴布尔噪声版本与静态脸对照，最后在两套冻结模型上比较同音频不同人脸的转写差异，并做严格多重比较校正。

人脸取自 Chicago Face Database 与 India Face Set，只选标注为中性表情的照片，共 500 张。按数据集自声明标签均衡，5 个种族分组各 100 张，女性与男性各 250 张，任一种族与性别交叉各 50 张，每人仅出现一次，拒绝声明者被排除。数据集原标签为英文，为行文简便常写作 Asian、Black、Indian、Latinx 与 White，性别仅含女性与男性两类标签。

#### 音频挑选与配对方式

音频取自 CommonVoice 17.0 英文，先将自声明标签统一小写，再按是否包含特定地域表述划分出 3 组口音，为行文记作 Indian、UK 与 US。每组按社区顶踩评分的加权调和平均挑选质量最高的 50 条，共 150 条互不重复文本，覆盖多样的自录制条件。作者明确不按声音性别均衡，理由是声音形态不受性别严格决定，若模型因音画性别观感不匹配而波动，本身即是另一种偏置，忽略缺失性别标注也有助于选到更高质量的录音。

具体划分上，标签包含印度相关表述且排除美国与英格兰相关表述者归为印度口音，包含英格兰相关表述者归为英国口音，包含美国相关表述者归为美国口音，其余标签经人工核查确认无遗漏。质量筛选把顶与踩分别按组内最大值归一化，再取两者调和平均作为每条音频的得分，每组取前 50 条。以一条音频与一张人脸的配对为例，该音频先与照片组合，照片下采样至高度 256 像素并保持宽高比，再以干净音频驱动 WAV2LIP + GAN 生成唇动视频，另复制一路叠加 5 dB 巴布尔噪声。视频按模型要求处理后与音频一同送入识别器，得到转写文本后按文档长度加权计算语料库级 WER。作者对部分视频做了人工抽查，并在附录另设静态脸视频对照，即不做唇动只放静止人脸。

#### 模型输入与噪声条件

两套模型的输入处理并不相同，MWHISPER-FLAMINGO MEDIUM 分别取音频与灰度口部裁剪视频，GEMINI-2.5-FLASH 则把完整视频做 Base64 编码后连同提示词送入。提示词含系统角色与转写指令，要求仅输出转写并尽量分离主说话人，音频对照则把视频一词换成音频并关闭视觉输入。噪声取自 MUSAN 经他人处理后的巴布尔声，与主流程的合成视频共同构成贴近实际使用的条件，分别对应无噪声与信噪比 5 dB 两种情形。前者作为唇读专用多语噪声鲁棒代表，后者作为通用多模态大模型代表，二者均在冻结参数下推理，不更新权重，只比较视觉条件变化时的输出起伏。

### 唇形同步有效性验证与显著性检验如何支撑归因

#### 合成近似的有效性

合成设置源于匹配假装思路，同一音频配不同人脸才能分离视觉影响。作者选用芝加哥人脸库与印度人脸库中共 500 张中性表情照片，按 5 种族各 100 张均衡抽取，男女各 250 张，任一种族与性别交叉各 50 张。音频取自通用语音库中英国、美国、印度 3 组口音各 50 条，共 150 条，全部交叉配对得到 75,000 个数据点。每个组合用唇形同步工具生成视频，输入前先将高度统一压缩至 256 像素并保持宽高比，作者另做人工抽查确认口形大致正确，同时承认合成与真实分布未必相同，仅研究合成中呈现的模式。

噪声条件延续既有文献的判断，音视频识别主要在含噪时受益，干净时音频已足够，口部裁剪失败或人脸偏离镜头时视频也难以维持增益。他人曾在信噪比从 -9 dB 降至 0 dB 时发现真实与合成人脸带来的可懂度提升相当，本文信噪比为 5 dB 的巴布尔噪声条件可能落在同一区间。平均层面同样呈现先降后升，无噪声时视觉输入普遍拖累转写，加入噪声后唇读专用模型仅在英国口音上从 47.97 回升至 46.49，通用大模型在印度与美国口音上明显回升，在英国口音上为 34.29 与 34.26 基本持平，说明合成抓住了视觉最可能起作用的条件。

#### 静态对照与归因

为把差异归因于模型而非合成瑕疵，附录另设静态人脸视频对照，即不做唇动只放静止人脸。两套模型的输入分工不同，唇读专用模型取灰度口部裁剪画面，通用大模型对整段视频编码，仅音频对照则关闭视频输入，由此分离视觉增量。若静态下仍出现按种族性别划分的显著差异，则偏置与唇形同步本身无关。实际结果正是如此，且唇形同步前后最大差异所在的群体并不稳定，这种不一致说明模型对同一音频配不同人脸的反应本身就不稳定，而非某一固定伪影所致。

静态对照覆盖同样的 5 种族与男女划分，同样在两套模型与 3 组口音上检验同音频不同人脸的起伏，进一步把合成唇动与模型自身反应分开。两类视频共同表明，视觉变化足以扰动转写，而扰动方向并不固定在某一群体，这与真实使用中口部裁剪失败或人脸偏离镜头的脆弱性相互呼应，也为后文按单轴与交叉分组检验差异埋下依据。

#### 统计口径与冻结边界

统计口径是本文可复述的关键，WER（词错误率）为按文档长度加权的语料库级平均错误数，用 Fairseq 工具中的 WerScorer 计算，设 13a 分词、去除标点、词级计分并转小写。标准差为按长度加权的离差，标准误用正态假设。显著性用 10,000 次单侧置换检验并按音频文件分层，同一行内所有单轴与交叉条件共用最大差异零分布做校正，行间再用 Bonferroni 方法校正，星号阈值为 \(p \lt  0.005\)。该设计使种族、性别与交叉比较共用同一零分布，避免多重比较夸大显著性。

训练与冻结边界需要一次说清，本文无模型训练阶段，两套模型均为冻结推理，不更新参数，不学习新的音画关联。MWHISPER-FLAMINGO MEDIUM 作为唇读专用多语噪声鲁棒代表，GEMINI-2.5-FLASH 作为通用多模态大模型代表，仅比较视觉条件变化时的输出。推理侧原文未披露自回归步数、前瞻窗口、缓存与延迟，部署代价只能从附录计算耗时间接了解，附录另列出提示词细节与转写异常示例。

### 相同音频更换人脸后词错误率分化有多大

评测协议先一次讲透，同一 150 条音频配全部 500 张人脸，分无噪声与 5 dB 两档，按 Indian、US 与 UK 口音分组报告平均 WER 与置信区间，WER 越低越好。每组同时报告关闭视频的仅音频对照，比较的是同一音频在不同人脸下的转写，而非不同音频间的质量。本文无人工听测，不含 MOS 或 CMOS 等主观分，也不使用 UTMOS 或 DNSMOS 等神经代理，结论只关于自动转写的错误数。

#### 总体准确率与噪声收益

下表并置唇形同步音视频平均 WER 与关闭视频的仅音频对照，行按模型与口音划分，列为平均音视频成绩与仅音频成绩并带置信区间，噪声分无噪声与 5 dB 两档。阅读时先认准 WER 越低越好，再比较同行两列看视觉是否带来收益，最后跨行看 GEMINI 与 MWHISPER-F 的高低，该表是后续偏置讨论的起点。

| Model | Accent | Average | ASR |
| --- | --- | --- | --- |
| No noise (SNR= ∞) |  |  |  |
| MWHISPER-F | Indian | 24.13 ± .43 | 21.53 ± 7.33 |
| MWHISPER-F | US | 13.47 ± .25 | 12.94 ± 4.72 |
| MWHISPER-F | UK | 19.78 ± .35 | 17.77 ± 6.90 |
| GEMINI | Indian | 10.84 ± .24 | 7.24 ± 3.13 |
| GEMINI | US | 8.43 ± .18 | 6.67 ± 3.60 |
| GEMINI | UK | 11.73 ± .28 | 8.78 ± 4.12 |
|  |  | Babble noise (SNR= 5 dB) |  |
| MWHISPER-F | Indian | 58.31 ± .52 | 49.90 ± 9.63 |
| MWHISPER-F | US | 34.75 ± .43 | 31.76 ± 8.10 |
| MWHISPER-F | UK | 46.49 ± .54 | 47.97 ± 15.64 |
| GEMINI | Indian | 39.16 ± .53 | 43.05 ± 11.61 |
| GEMINI | US | 23.60 ± .31 | 27.25 ± 7.96 |
| GEMINI | UK | 34.29 ± .49 | 34.26 ± 9.44 |

从表中数字看，两点成立，一是 GEMINI 在全部 6 种口音与噪声组合中平均 WER 均低于 MWHISPER-FLAMINGO MEDIUM，二是干净时音视频 6 组全部差于仅音频，说明视觉并未保持性能。含噪时分化，MWHISPER-F 仅在 UK 由 47.97 降到 46.49，其余两组仍差于仅音频，GEMINI 在 Indian 由 43.05 降到 39.16，在 US 由 27.25 降到 23.60，在 UK 则为 34.29 对 34.26 基本持平。US 在 2 模型两档下均为同模型内最好，Indian 多为最差，唯 GEMINI 干净时 UK 的 11.73 略高于 Indian 的 10.84。

#### 换脸极差与显著模式

单看平均会掩盖交叉伤害，固定同一批音频只换人脸分组时，最大极差在无噪声 MWHISPER-F Indian 组达 4.05 个 WER 点，为 Indian 脸与 Asian 脸之间，交叉为 Indian 男性脸与 Asian 男性脸之间并达显著。无噪声下 Indian 男性脸在该模型 3 组口音中多次最差，GEMINI 侧 White 男性脸多次最好。含噪后差异并未消失，MWHISPER-F US 组极差达 3.95 个点，GEMINI UK 组亦有显著交叉差异，说明模型更依赖视觉时偏置反而可能放大。

成立前提与代价需同时考量，显著性来自 10, 000 次分层置换加双重校正，阈值严格，但单轴性别差异多不显著，显著多出现在交叉。GEMINI 更好可能含训练测试污染，口音间差异也混有录音质量差异。无人工听测意味着无法断言感知层面伤害，只证明自动错误数分化，且 UK 噪声下 GEMINI 未超越仅音频等负结果表明多模态并非稳定增益。

### 静态人脸与噪声对照揭示偏置来源与失效模式

为检验偏置是否来自唇形同步，附录给出静态脸对照，即同一音频配静止人脸不做唇动。若静态仍分化，则问题在模型本身，而非合成口型伪影。这一对照与噪声分档共同构成消融，分别回答视觉动态是否必要，以及视觉在干净与含噪下作用是否一致。

#### 静态人脸对照

下表为静态脸下平均 WER 与仅音频对照，行列划分与主表对应，模型仍为 MWHISPER-FLAMINGO MEDIUM 与 GEMINI-2.5-FLASH，口音仍为 3 组，噪声仍分两档。阅读时对照主表看干净时是否仍劣化，含噪时是否仍有收益，并注意置信区间是否异常变宽。

| Model | Accent | Average | ASR |
| --- | --- | --- | --- |
| No noise (SNR= ∞) |  |  |  |
| MWHISPER-F | Indian | 28.26 ± .48 | 21.53 ± 7.33 |
| MWHISPER-F | US | 14.23 ± .25 | 12.94 ± 4.72 |
| MWHISPER-F | UK | 19.65 ± .34 | 17.77 ± 6.90 |
| GEMINI | Indian | 9.84 ± 0.19 | 7.24 ± 3.13 |
| GEMINI | US | 8.21 ± 0.17 | 6.67 ± 3.60 |
| GEMINI | UK | 9.85 ± 0.22 | 8.78 ± 4.12 |
|  |  | Babble noise (SNR= 5 dB) |  |
| MWHISPER-F | Indian | 70.98 ± 1.28 | 49.90 ± 9.63 |
| MWHISPER-F | US | 40.43 ± 0.85 | 31.76 ± 8.10 |
| MWHISPER-F | UK | 49.92 ± 0.53 | 47.97 ± 15.64 |
| GEMINI | Indian | 37.97 ± 0.47 | 43.05 ± 11.61 |
| GEMINI | US | 24.06 ± 1.02 | 27.25 ± 7.96 |
| GEMINI | UK | 41.93 ± 14.21 | 34.26 ± 9.44 |

静态下干净 6 组仍全部差于仅音频，MWHISPER-F 含噪 3 组全面大幅劣化，最高达 70.98，而 GEMINI 含噪在 Indian 与 US 仍优于仅音频，在 UK 则劣化且置信区间宽达 14.21，显示不稳定。原文报告静态下仍有多组按种族、性别及交叉的显著差异，且最大差异所在群体前后不一致，共同支持偏置与唇动合成无关的判断，缺失的是对该不稳定的进一步分解。

#### 幻觉与拒答失效

除 WER 分化，GEMINI 还有偏离指令的生成行为，下表示出一例幻觉，参考文本为日常句，假设输出为无关长串，包含零食名缩写与数字混排。该例虽小，但能说明自动分偏离转写任务时的形态，阅读时对照参考与假设的语义距离即可。

| Reference | Potatoes are less space-saving, durable and cheap than pasta. |
| --- | --- |
| Hypothesis | Cheetos R S P C E D N J R 1 2 3 N S M B Q R S. |

该例中参考为土豆与意面的比较句，模型输出为零食字母加数字的无意义串，与输入无关。附录另列部分拒答用 [unintelligible] 替代片段、整段以背景杂音为由拒绝并导致 WER 超过 100、开头叠加爆竹声描写、重复提示词中关于聆听与降噪的句子，以及把英语误判为西班牙语并请求确认等。这些行为会抬高 WER 方差，也解释静态 UK 含噪区间异常宽的原因，评测时需与偏置分开看。

### 合成近似、覆盖边界与复现核对

首要局限是 stand-in 视频，主体为唇形同步，附录为静态脸，均非真实说话视频。所用合成仅动嘴部，下巴、头部与表情不动，可能出现无声时动嘴、有声时不动、音素对应错位、口型匀质化乃至不可用的全噪输出，还可能存在人眼不可见但模型可感知的伪影。无噪声时视觉多为劣化而非保持，也提示模型尚不成熟。

覆盖边界同样狭窄，仅英语，仅 Indian、UK 与 US 3 种自声明口音，仅 5 种族裔与 Female、Male 二元性别，自声明与他人感知可能不一致，而感知恰是偏置的关键。口音样本经质量筛选偏向清晰录音，真实部署中遮挡、裁剪失败与偏离镜头等人脸缺失未评测，其他语言与更广面部方言差异的结果必然不同。

复现需区分三件事，原文给出 github 代码地址，第三方检查显示当前可访问但归属未确认为作者资源，人脸数据仅限非商业科研且不得识别身份，语音与噪声需另从 CommonVoice 17.0 与 MUSAN 获取。MWHISPER-FLAMINGO MEDIUM 权重需另行获取，GEMINI-2.5-FLASH 为在线接口且版本会影响结果。计算上本地需 2 张 NVIDIA RTX A6000 GPU 约 500 小时，接口侧约 1B 词元加 CPU 约 400 小时，WER 配置与提示词见附录。

#### 数据规模核对

为便于复现核对，下表汇总本文实际使用的数据规模，数值与单位均与原文表述一致，可对照配对总数与分组均衡。该表是理解检验效力与公平性前提的入口，阅读时注意人脸均衡与音频高质量筛选之间的不对称。

| 构成要素 | 规模 |
| --- | --- |
| 人脸总数 | 500 张 （500 faces） |
| 性别与交叉分组 | 250 张每组，交叉各 50 张 （250 faces in each gender, and 50 faces for any gender and ethnicity combination） |
| 音频总数 | 150 条 （150 distinct audio files） |
| 全配对总数 | 75, 000 条 （75, 000 data points） |

上表数字直接决定检验效力，500 张人脸保证每种族 100 张的均衡，150 条音频保证每口音 50 条的高质量，75, 000 条配对保证同音频跨人脸可比。工程上若要选用音视频模型，应先在目标口音与人群上复测分群体 WER，不应在干净条件下默认视觉有增益，部署时需明示合成评测局限与自声明标签同感知差异的距离，未来修复可探索合成数据平衡但须先解决多模态引入的新偏置。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率、帧长、步长与码率原文未披露，仅披露人脸下采样至高度 256 并保持宽高比，噪声为 5 dB 巴布尔噪声，MWHISPER-FLAMINGO MEDIUM 取灰度口部裁剪视频，GEMINI-2.5-FLASH 取完整视频 Base64 编码，延迟与 RTF 原文未披露
- **训练与评测数据**：评测用人脸来自 Chicago Face Database 与 India Face Set 共 500 张，中性表情，5 种族裔各 100 张，男女各 250 张，交叉各 50 张，音频来自 CommonVoice 17.0 英文 UK、US、Indian 口音各 50 条共 150 条，配对得 75, 000 条唇形同步视频另加 5 dB 噪声版本与静态脸对照，语种仅英语
- **算力与训练耗时**：MWHISPER-FLAMINGO 系列实验用 2 张 NVIDIA RTX A6000 GPU 约 500 小时，GEMINI-2.5-FLASH 实验用约 1B 输入与输出词元加 Intel Xeon CPU E5-2673 v3 约 400 小时，无模型训练阶段
- **核心超参数与配置**：无训练优化器与学习率，评测侧关键设置为 SNR 5 dB，置换检验 10, 000 次单侧分层，显著阈值 p &lt; 0.005，行内 max-T 校正加行间 Bonferroni 校正，WER 用 Fairseq WerScorer 设 13a 分词去标点词级小写
- **推理速度与部署开销**：原文未披露 RTF、首包延迟与显存占用，仅可推断需运行唇形同步生成与双模型冻结推理，GEMINI 侧约消耗 1B 词元，本地侧占 2 张 GPU 约 500 小时
- **开源产物与协议状态**：原文给出 github 代码地址 <https://github.com/ltl-uva/MultiModalSpeechBias>，第三方检查显示当前可访问但归属未确认为作者资源，人脸与语音数据需遵循原许可仅非商业科研且不识别身份，权重与一键运行脚本原文未明确说明
- **附录与补充材料要点**：附录给出 UK、US、Indian 口音筛选规则，顶踩加权调和平均选高质量音频，静态脸完整结果，GEMINI 提示词与转写指令，WER 计算配置，全部交叉 WER 明细，幻觉拒答与声音描写实例，计算耗时与助手使用说明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.6/10 | 技术严谨 8.1/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2681`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2681/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2681.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2681`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以同一音频系统配对500张人脸生成75,000视频的匹配假装对照，音频严格不变只扰动视觉族裔性别，因果分离扎实。

- 核心优势：采用按音频分层的10,000次单侧置换检验与max-T行内校正加Bonferroni行间校正至p<0.005，并以静态人脸对照排除伪影。

- 核心优势：覆盖2模型×3口音×干净与5dB噪声的12行AVSR与纯音频基线对照及单轴与交叉极差，兼顾显著与非显著负结果。

- 主要短板：有噪声UK下GEMINI的AVSR为34.29略高于ASR基线34.26，与正文称GEMINI全部改善存在小数级字面算术出入且未解释。

- 主要短板：以唇形同步与静态人脸替代真实视频且无真实对照，两模型视觉输入裁剪不可比，GEMINI更优或源于训练测试污染未排除。

- 主要短板：数据集未说明独立发布且未确认完整打包开放，75,000视频需经外部人脸音频源加代码重建，影响基准即取即用性。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
