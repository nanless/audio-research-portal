---
title: "G-STAR: End-to-End Global Speaker-Tracking Attributed Recognition"
date: 2026-12-06
draft: false
description: "G-STAR 针对长会议重叠语音中跨分块说话人编号漂移与细粒度时间戳缺失问题，以到达顺序缓存跟踪提供的时间敏感线索经交错融合条件化语音大语言模型按全局 SOT 格式生成归因转写，在局部 Fisher 上取得 10.29% 的 cpWER 与 8.18% 的 DER 均为同表最低，代价是 AMI 上 cpWER 为 24.86% 略高于 Parakeet 的 24.62% 且全局区分纯度仍让位于专用区分系统。"
tags: ["端到端学习", "长音频处理", "说话人分离标注", "多说话人语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "缓存跟踪如何让大语言模型在长会议中写对谁在何时说了什么"
paper_digest_original_title: "G-STAR: End-to-End Global Speaker-Tracking Attributed Recognition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1697"
paper_digest_workbench_source_sha256: "84d6e2bfc80a9bc225c91f98881c3a36967bdb5217c4f5591dbdb31ad39429a7"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1697/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1697.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "多说话人语音识别"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "G-STAR 针对长会议重叠语音中跨分块说话人编号漂移与细粒度时间戳缺失问题，以到达顺序缓存跟踪提供的时间敏感线索经交错融合条件化语音大语言模型按全局 SOT 格式生成归因转写，在局部 Fisher 上取得 10.29% 的 cpWER 与 8.18% 的 DER 均为同表最低，代价是 AMI 上 cpWER 为 24.86% 略高于 Parakeet 的 24.62% 且全局区分纯度仍让位于专用区分系统。"
paper_digest_reader_sections: [{"heading":"长会议转写中全局身份一致与时间戳归因的核心矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分支编码加到达顺序缓存的端到端生成路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"到达顺序缓存的跨块链回规则与交错时间融合","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从会议转写预训练到全局微调的三阶段冻结与加权策略","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"局部与完整会议协议下的转写收益与说话人误差表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"交错密度与层次化损失的消融归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"流式部署缺失评估与复现核对前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jing Peng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Ziyi Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Haoyu Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yucheng Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Mengtian Li"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Duo MA"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yu Xi"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Yunfan Du"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Kai Yu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Shuai Wang"}]
paper_digest_abstract_sha256: "afb236a9874d9a65dd81a5d7f539cea4cf3a1d3446e1cb0f8aa62e0c10f1f42c"
paper_digest_sidecars: {"citation.bib":{"sha256":"1df65a2d1f369c69917eb045594c883669ef5b418d4f7fc457603d6654e1e33a","url":"/audio-research-portal/client/papers/2026-12-06/conference-c885430c5686ef72400dae6d/citation.bib"},"citation.json":{"sha256":"9f85c73e4b43102529972ff5a399ddd7c00992b5cd301604c93d48effd882b36","url":"/audio-research-portal/client/papers/2026-12-06/conference-c885430c5686ef72400dae6d/citation.json"},"citation.ris":{"sha256":"aba82b03da9051d9bf0ac74a9a5a77cc5d3d6c13e9bbe3c607592f024785bbed","url":"/audio-research-portal/client/papers/2026-12-06/conference-c885430c5686ef72400dae6d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"38219f96fb86677c82d8a3d7871614b9b8c9558468303ecd4ead48b6cb4a6f5f","url":"/audio-research-portal/client/papers/2026-12-06/conference-c885430c5686ef72400dae6d/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1697"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1697"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1697"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1697/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1697.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f8d2f862ef20193aa1685fc0cdd238435f5ddf604b7708a66b2804819188507a"
paper_digest_api_reader_plan_sha256: "6cd8b86b817d76b8953ac00928a31c1f0cac74b0227f032afc68aa98f092154d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6cfc2cdeb3b1a137cb89864f742187d9ed280505e625e5de8d14339b97890228"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "62553c7f266351c9dd13280263cbdff4ba18a6da867b50d59291ad353d5a328e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a0ce936a0311bdf78823009f6e71039a8b8700c7358a85ffd02d5767e4e4145a"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "813a8d76343752ce5a46a91437d6a4de74104dad3ac1e498f5666df5ef6f99c5"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.end-to-end-learning","label":"端到端学习"},{"facet":"setting","id":"setting.long-audio","label":"长音频处理"},{"facet":"task","id":"task.diarization","label":"说话人分离标注"},{"facet":"task","id":"task.multi-talker-asr","label":"多说话人语音识别"}]
paper_digest_primary_method: "端到端学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 缓存跟踪如何让大语言模型在长会议中写对谁在何时说了什么

> 英文题目：*G-STAR: End-to-End Global Speaker-Tracking Attributed Recognition*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1697`
> DOI：`10.18653/v1/2026.findings-emnlp.1697`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1697/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1697.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人分离标注](/audio-research-portal/papers/?concept=task.diarization)；[语音识别](/audio-research-portal/papers/?concept=task.asr) → [多说话人语音识别](/audio-research-portal/papers/?concept=task.multi-talker-asr)
- **研究方法**：[端到端学习](/audio-research-portal/papers/?concept=method.end-to-end-learning)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jing Peng：机构信息未能从会议 PDF 纯文本可靠映射
- Ziyi Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Haoyu Li：机构信息未能从会议 PDF 纯文本可靠映射
- Yucheng Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Mengtian Li：机构信息未能从会议 PDF 纯文本可靠映射
- Duo MA：机构信息未能从会议 PDF 纯文本可靠映射
- Yu Xi：机构信息未能从会议 PDF 纯文本可靠映射
- Yunfan Du：机构信息未能从会议 PDF 纯文本可靠映射
- Kai Yu：机构信息未能从会议 PDF 纯文本可靠映射
- Shuai Wang：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 时间戳说话人归属自动语音识别的输入为长时多人重叠波形，输出为包含说话人编号、起止时间边界与词序列的结构化片段，要求同一真实说话人在整场录音中保持同一编号。现有语音大模型路线往往只解决块内分离标注或只输出全局标签而缺少精细时间边界，或具备时间锚点却无法在按块推理时跨块链接身份。级联管线依赖后处理全局聚类与强制对齐来拼接词时间戳与说话人时间戳，难以与语言模型生成共享上下文，在重叠与快速轮转下容易出现边界漂移与跨块置换。

**核心思路与方法架构：** 与使用相同跟踪器与主干但做晚融合的受控级联相比，G-STAR 保留声学分支与 Sortformer 风格跟踪前端，把晚融合改为跟踪条件生成，将投影后槽位对齐的说话人线索直接注入大语言模型解码，使词符、时间戳与全局说话人标识在同一条件上下文中生成。单条长录音先切分为块序列，当前块经音频编码器得到帧级声学表示并经第一投影映射到大语言模型嵌入空间，当前块音频与上一块到达顺序说话人缓存状态共同送入流式跟踪器得到帧同步说话人线索并更新缓存，新说话人分配新槽位而重现说话人链回旧槽位。声学嵌入与经第二投影映射的说话人嵌入按插入步幅 K 交错融合成单条时间有序流，默认 K = 5，帧数失配时做确定性重采样，语言模型在融合流与可选文本提示下按序列化输出训练格式生成结构。训练分三阶段推进，跟踪器在前两阶段冻结而声学投影、说话人投影与 LoRA 适配器持续更新，仅在全局阶段联合微调长时跟踪，支持块级推理而无需后处理全局聚类。

**关键实验与核心代价：** 局部分块设置使用长至 20 秒的 oracle 切分输入并以 collar 为 0 统计，说话人归属转写词错率（concatenated minimum-permutation word error rate，cpWER，越低越好↓）与说话人分离标注错误率（diarization error rate，DER，越低越好↓）同时报告，G-STAR 在 Fisher 上为 10.29% / 8.18%，低于 MOSS-Diarizen 的 11.69% / 21.61%，在 MLC 上为 13.90% / 6.49%，低于 MOSS-Diarizen 的 14.16% / 10.58%，在 AMI 上 DER 为 19.00%，低于 Sortformer 的 29.87%，但 cpWER 为 24.86%，高于 Parakeet 的 24.62%，故局部 AMI 的 cpWER 并非同表最低。整场会议全局设置使用各系统自带切分前端并以 collar 为 0 统计，G-STAR 在 Fisher, MLC, Candor 与 AMI 上的 cpWER 分别为 16.44%, 17.15%, 15.17% 与 30.85%，分别低于同表受控晚融合级联的 17.62%, 21.01%, 23.18% 与 39.52%，此为全局 cpWER 同表可比行最低。主要收益来自交错融合与分层交叉熵的互补，前者更明显降低 cpWER，后者主要收紧 DER，交错过密会干扰词建模而过疏则说话人指引不足。代价是 DER 仍存在权衡，Fisher 与 Candor 全局 DER 仍高于专用 Sortformer 前端，且原文未提供人工主观听测与实时延迟实测，均为错误率客观统计。

**适用边界与深读导览：** 结论成立前提是块级解码、给定 collar 与切分协议、英语为主的公开会议训练与小量内部中文会话微调，未覆盖严格在线流式部署、延迟与缓存稳定性、大规模多语言多声学条件泛化。数值比较须严格区分局部 oracle 切分与全局自带切分两种设置，不可把局部 AMI 的 24.86% 与全局 AMI 的 30.85% 混为同一口径。欲深究缓存检索分配细节、交错融合公式与分层损失权重及消融对照，可查阅下方方法概述和架构与实验结果对应小节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长会议转写中全局身份一致与时间戳归因的核心矛盾

真实会议与多人对话常出现重叠语音与快速轮替，系统既要写对文字内容，又要标出谁在何时说了哪句话。原文把长录音切为 T 个连续分块，每个分块对应数量可变的编码帧与跟踪帧，目标是输出带时间戳的归因序列，每项包含说话人编号、起止边界与词序列。关键在于会议级一致性，同一位真实说话人在全部录音中应使用同一编号，而非在每个分块内重新编号。

若仅在短分块内做局部区分，跨块重现的说话人极易发生编号漂移，而事后全局聚类难以与 LLM 式生成共享条件上下文。原文因此提出跟踪条件生成视角，说话人跟踪不再是转写后的独立步骤，而是为转写模型提供结构化、可复用的时间敏感线索。声学分支负责词内容表征，跟踪分支负责帧同步活动与跨块身份状态，两者在解码前融合，使词符、时间戳与全局编号在同一条件下生成。

已有 3 条路线各有缺口。SpeakerLM 在语音 LLM 流程中增加说话人嵌入提取，块内区分能力较强，但未给出跨分块显式关联机制。JEDIS-LLM 引入说话人提示缓存来存储与索引表征，可在分块推理下输出全局一致编号，但缺少细粒度时间边界的感知与输出。TagSpeech 借助专用说话人编码器与时间锚点获得说话人与时间戳线索，但同样未解决会议级全局链接。三者共同说明，需要同时实现带时间戳的重叠感知归因与持久的会议级身份一致。

### 双分支编码加到达顺序缓存的端到端生成路径

G-STAR 把缓存条件的说话人跟踪模块与语音 LLM 转写主干耦合。声学分支输出映射到 LLM 嵌入空间的声学嵌入，跟踪分支输出帧同步说话人线索并维护到达顺序说话人缓存，两类嵌入经交错时间融合形成单一时间有序流，LLM 在此条件下按 SOT 格式自回归生成带全局编号与时间戳的文本。该设计兼容组件分步优化与联合端到端训练，可在监督异构与领域偏移下灵活学习，并在分块长音频推理中保持会议级编号稳定，无需事后全局聚类。

为理解 1 秒样本如何走完全流程，可先看总体结构示意。左面板展示当前分块内双分支并行、缓存检索更新与融合解码的连接关系，右面板展示从语音语言预训练到局部对齐再到全局微调的递进，底部转写示例同时呈现词内容、时间区间与全局编号，有助于对照后续张量形状与训练冻结边界。

[![原论文 Figure 2：Overview of G-STAR Structure.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5608701890a7/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5608701890a7/figure-2.png)

*论文图 2：G-STAR 双分支推理与三阶段训练总览：声学与说话人线索经交错融合送入大语言模型（原论文 Figure 2）。*

左面板顶部为 Segment 1 至 Segment N 的彩色波形条带，中部 Chunk t 方框内左侧为音频编码器加 ASR 投影机，右侧为流式 Sortformer 加说话人投影机，绿色 AOSC 缓存以检索箭头指向跟踪器并以更新箭头收回。两路输出汇入 K 等于 5 的交错时间融合，右侧粉色文本提示框横向接入，再经大语言模型输出底部全局先进先出 SOT 转写示例，如 `<spk1>` 对应 00:00:00.0 至 00:00:02.0 。右面板自上而下为第一阶段、第二阶段跨模态对齐与第三阶段端到端微调，标注第二阶段用局部标签、第三阶段用全局标签，且前两阶段冻结跟踪分支。

推理时按分块循环处理 T 个分块。缓存初始化为空并维护转写列表，对每个分块依次编码声学帧得到 H(t) ，投影得到 U(t) ，结合前一缓存跟踪得到 S(t) 与新缓存 C(t) ，投影得到 V(t) 并重采样到插入网格，再按时间顺序交错为 E(t) ，长度约 Lt 加 Lt 除以 K 上取整。LLM 以可选提示 p 为前缀，依条件概率逐词元生成 z(t) ，其中 &lt;spk=k> 对应第 k 个到达顺序索引，最后拼接全部 z(t) 即得带会议级编号的时间戳转写。

### 到达顺序缓存的跨块链回规则与交错时间融合

声学分支对分块 x(t) 用音频编码器提取帧级表征 H(t) ，维度为 Lt 行 dh 列，再经投影机映射为 U(t) ，维度为 Lt 行 dllm 列。说话人跟踪分支以前一缓存为条件输出帧同步线索 S(t) ，维度为 Mt 行 ds 列，并更新为新缓存，再经投影机映射为 V(t) ，维度为 Mt 行 dllm 列。音频编码器与投影机初始化自 FireRed-LLM ，LLM 采用 Qwen2-7B-Instruct 加 LoRA ，跟踪器初始化自流式 Sortformer ，说话人投影机为步长为 5 的一维卷积下采样加两层多层感知机并随机初始化。原文未披露采样率、帧长、步长与各维度具体数值，仅给出上述符号形状。

到达顺序缓存是跨块一致的关键，需结合流式 Sortformer 示意理解其存取规则。该图按时间展开 t 等于 0 、1 、2 三列，展示每块如何利用历史嵌入与使用前缓存进行预测，再经更新形成新的缓存，底部还分解了每块更新的三步操作，可对照新说话人分配与回归说话人链回的逻辑。

[![原论文 Figure 1：Illustration of Streaming Sortformer with AOSC.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5608701890a7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5608701890a7/figure-1.png)

*论文图 1：流式 Sortformer 跨分块跟踪示意：到达顺序缓存存储说话人状态并在重现时链回原槽位（原论文 Figure 1）。*

三列自上而下均为波形、当前分块、预编码器、Sortformer 、预测标签与缓存更新。t 等于 0 时无历史缓存，直接输出如 0 、0 、静音、1 、1 的标签并形成初始缓存。t 等于 1 起顶部出现 FIFO 历史嵌入与使用前缓存，方块颜色如黄色、紫色分别代表已见说话人，绿色代表新说话人，灰色代表静音。预测标签如 0 、1 、静音、2 、2 、0 显示新编号出现，更新后缓存按到达顺序保留三色证据。底部三步为按帧打分保留每位说话人高置信帧、保持到达顺序排列、补静音嵌入占位。

融合时按插入步长 K 在声学流中稀疏插入说话人词元，对 i 从 1 至 Lt 依次追加 U(t) 的第 i 帧，每逢 i 被 K 整除则插入一个说话人嵌入。当 Mt 与插入计划不一致时以最近邻或线性重采样对齐，形成长度 Nt 的融合序列 E(t) 。LLM 以 E(t) 为条件按 SOT 接口解码，目标形如起始时间符、词符 w 、结束时间符与 &lt;spk=k> ，其中 k 为 AOSC 维护的全局到达顺序索引，从而在生成阶段直接使用持久身份概念，避免块内标签跨块置换。

### 从会议转写预训练到全局微调的三阶段冻结与加权策略

整体优化分 3 个连续阶段。第一阶段为会议风格 ASR 预训练，适配语音编码器、投影机与 LLM 流程对对话与会议音频的建模。第二阶段为局部 SA-ASR 训练，使用至多 20 秒切分输入，学习生成带时间戳与归因词元的转写。第三阶段为全局 SA-ASR 训练，适配会议级推理，要求说话人身份跨分块一致而非每段独立编号，并在同 4 个数据集的 90 秒分块上继续调整 Sortformer 以改善长程跟踪。

3 个语音 LLM 训练阶段的可训练模块保持一致，均为 ASR 投影机、说话人投影机与 LoRA 适配器，跟踪器主体在第一阶段与第二阶段冻结，仅在第三阶段经说话人投影机与下游生成器耦合实现模块化解耦调整。这种划分使声学与词汇建模统一优化的同时，跟踪监督可在领域偏移下灵活加强。

训练采用至多 12,000 词元的打包样本。LoRA 秩、缩放系数与丢弃率分别固定为 64 、16 与 0.05 ，优化器为 AdamW ，权重衰减为 0.01 ，一阶与二阶矩系数为 0.9 与 0.95 并做梯度裁剪。前两阶段学习率以 0.01 预热比例线性升至峰值 5.00E-05 后余弦退火，各训练 20,000 步，第三阶段峰值降至 2.00E-05 训练 5,000 步。生成目标采用层次化交叉熵，时间戳词元加权 1.50 倍，说话人标签词元加权 2.00 倍。Sortformer 调整阶段用 AdamW ，学习率为 1.00E-04 ，批大小为 4 ，训练 5 个轮次。

推理统一采用分块解码，局部评测用理想分割的至多 20 秒输入以隔离后端能力，全局评测用各系统自带前端处理完整会议并保留全局时间戳。原文未披露采样率、帧移、前瞻窗口、缓存显存与 RTF 等部署开销，也未评估严格流式实时条件下的延迟与稳定性，因此分块离线推理与在线流式部署的差距仍待验证。

### 局部与完整会议协议下的转写收益与说话人误差表现

评测围绕两个互补问题展开。局部条件用理想分割的至多 20 秒输入，隔离后端归因能力，DER 领宽设为 0 。全局条件用完整会议与各系统自带前端，更接近长时使用但包含分割行为差异，DER 领宽同样为 0 ，内部集领宽为 0.50 。出现幻觉假设片段时统一计为错误并反映在 cpWER 与 DER 中。cpWER 为面向多说话人的连接词错率，越低越好，DER 为说话人误差率，越低越好。对照包含 NVIDIA 级联、语音 LLM 对照、受控晚融合级联与内部基于聚类的方法。

#### 局部受控条件下的归因能力

下表为局部条件下 4 个公开集的 cpWER 与 DER ，NVIDIA 级联拆为 Sortformer 负责 DER 与 Parakeet 负责 cpWER 两行，另有两套端到端语音 LLM 对照与 G-STAR 。该协议使用理想分割的至多 20 秒输入并将 DER 领宽设为 0 ，幻觉片段统一计错，适合隔离后端归因能力，可先看 DER 是否下降再看词错率是否受损。

| Component | AMI cpWER/DER↓cpWER/DER↓cpWER/DER↓cpWER/DER↓ | Fisher | MLC | Candor |
| --- | --- | --- | --- | --- |
| Sortformer (SD) (Park et al., 2024) | – / 29.87 | – / 18.33 | – / 17.76 | – / 30.92 |
| Parakeet (ASR) (Wang et al., 2025) | 24.62 / – | 27.73 / – | 25.90 / – | 27.44 / – |
| Vibevoice-ASR (Peng et al., 2026) | 30.51 / 31.99 | 15.18 / 17.68 | 21.74 / 14.01 | 22.12 / 30.89 |
| MOSS-Diarizen (MOSI.AI et al., 2026) | 25.13 / 32.20 | 11.69 / 21.61 | 14.16 / 10.58 | 16.38 / 31.76 |
| Ours | 24.86 / 19.00 | 10.29 / 8.18 | 13.90 / 6.49 | 14.54 / 17.56 |

G-STAR 在 4 个集的 DER 分别为 19.00% 、8.18% 、6.49% 与 17.56% ，均低于 Sortformer 的 29.87% 、18.33% 、17.76% 与 30.92% ，也低于两套端到端语音 LLM 对照。cpWER 方面，Fisher 为 10.29% 、MLC 为 13.90% 、Candor 为 14.54% ，均为同表最低且低于 Parakeet 的 27.73% 、25.90% 与 27.44% 。唯一例外是 AMI 上 G-STAR 为 24.86% ，略高于 Parakeet 的 24.62% ，仅在 DER 占优，说明注入的说话人线索未损害词汇识别但并未在该集同时拿下两项最低。

#### 完整会议与内部泛化的表现

下表为全局条件下 4 个公开集的级联分量结构化提取，展示 Sortformer 与 Parakeet 各自负责的指标列。原文完整 Table 2 （本精简表未列出）还包含语音 LLM 对照、受控晚融合级联与 G-STAR 行，此处仅就可见分量说明协议差异，不基于被裁行列宣称极值，极值判断以原文正文文字为准并区分局部与全局。

| Group Component | Fisher cpWER/DER↓ | MLC cpWER/DER↓ | Candor cpWER/DER↓ | AMI cpWER/DER↓ |
| --- | --- | --- | --- | --- |
| Sortformer (SD) (Park et al., 2024) | – / 15.21 | – / 21.92 | – / 18.03 | – / 28.35 |
| Parakeet (ASR) (Wang et al., 2025) | 24.41 / – | 31.03 / – | 26.92 / – | 35.70 / – |

可见两行中 Sortformer 在 Fisher 、MLC 、Candor 与 AMI 的 DER 分别为 15.21% 、21.92% 、18.03% 与 28.35% ，Parakeet 的 cpWER 分别为 24.41% 、31.03% 、26.92% 与 35.70% 。原文正文文字称 G-STAR 在 4 个集的会议级 cpWER 最优，且相对采用相同主干但做晚融合的受控级联持续更低。DER 则呈现权衡，专用区分系统仍可能在纯区分纯度上更强。全局与局部数值因前端与领宽不同不可直接对比，幻觉片段统一计错是公平性前提。

下表为内部域外会议集的全局表现，按 2 人与 3 至 4 人划分并给出平均，DER 领宽为 0.50 。对照为语音 LLM 对照与内部基于聚类的方法，其中 G-STAR 经过少量内部对话数据微调，可关注多人条件下误差放大的幅度与平均是否仍保持领先。

| System | 2 speakers | 3–4 speakers | Avg. |
| --- | --- | --- | --- |
|  | cpWER/DER↓ | cpWER/DER↓ | cpWER/DER↓ |
| Vibevoice-ASR (Peng et al., 2026) | 11.10 / 14.83 | 54.48 / 38.33 | 47.64 / 34.62 |
| Cluster-based Pipeline | 23.56 / 14.20 | 41.14 / 30.76 | 38.37 / 28.15 |
| G-STAR | 10.42 / 4.86 | 38.85 / 28.59 | 34.37 / 24.88 |

G-STAR 在 2 人条件下为 10.42% 与 4.86% ，低于语音 LLM 对照的 11.10% 与 14.83% ，也低于内部基于聚类方法的 23.56% 与 14.20% 。在 3 至 4 人条件下为 38.85% 与 28.59% ，平均为 34.37% 与 24.88% ，仍为三者最低，但绝对误差较双人大幅上升。结果缺少人工听测与方差区间，仅以 cpWER 与 DER 衡量，且泛化结论以经内部微调为前提，未评测未见语种与更大人数范围。

### 交错密度与层次化损失的消融归因

消融聚焦说话人信息进入 LLM 的两处设计，交错时间融合控制注入频率，层次化交叉熵控制结构词元权重，两者在局部条件下互补而非冗余。以下先看开关组合，再看注入频率本身的 V 形变化，有助于区分词序列改善与边界分割改善的不同来源。

#### 融合与损失权重的分工

下表在局部条件下对比是否使用层次化损失与交错融合，报告 AMI 、Fisher 与 Candor 的 cpWER 与 DER ，完整模型为两项全开。可先对比仅开融合与仅开损失的差异，再看全开是否同时改善两项指标。

| Hierarchical CE loss | Interleave Temporal Fusion | AMI cpWER/DER↓ | Fisher cpWER/DER↓ | Candor cpWER/DER↓ |
| --- | --- | --- | --- | --- |
| × | ✓ | 26.33 / 21.06 | 10.88 / 10.24 | 14.97 / 20.21 |
| ✓ | × | 28.63 / 21.28 | 14.23 / 9.02 | 18.30 / 18.10 |
| ✓ | ✓ | 24.86 / 19.00 | 10.29 / 8.18 | 14.54 / 17.56 |

仅开融合时 AMI 为 26.33% 与 21.06% ，Fisher 为 10.88% 与 10.24% ，Candor 为 14.97% 与 20.21% 。仅开损失时 AMI 为 28.63% 与 21.28% ，Fisher 为 14.23% 与 9.02% ，Candor 为 18.30% 与 18.10% 。两项全开时 AMI 为 24.86% 与 19.00% ，Fisher 为 10.29% 与 8.18% ，Candor 为 14.54% 与 17.56% ，在三集两项上均为最低。交错融合降低两项且对 cpWER 增益更大，层次化损失则更清晰改善 DER 而 cpWER 变化相对较小，两者结合兼顾词序列与结构边界。

#### 注入频率的 V 形曲线

为理解注入频率本身的影响，可看不同 K 在 MLC 局部条件下的曲线。该图横轴为 K ，纵轴左右分别为 cpWER 与 DER ，粉色圆点与蓝色方块各有三点，有助于判断过密与过疏何者代价更大，以及中等密度是否同时利于两项指标。

[![原论文 Figure 3：Effect of the interleave ratio K on MLC SAASR performance in the local setting.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5608701890a7/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5608701890a7/figure-3.png)

*论文图 3：交错步长 K 对 MLC 局部转写与说话人误差的影响：中等密度最优（原论文 Figure 3）。*

K 等于 1 时 cpWER 为 14.20% ，DER 为 6.72% ，K 等于 5 时分别降至 13.90% 与 6.49% ，K 等于 10 时微升至 13.94% 与 6.51% ，两条曲线均呈 V 形且最低点一致。过密注入增加非词汇条件词元比例而干扰词汇建模，过疏则提供不足的跟踪指引，中等密度在归因与转写间取得平衡，且增益依赖如何频繁整合而非是否使用线索。

### 流式部署缺失评估与复现核对前提

尽管框架兼容分块推理，原文未评估严格流式部署，未报告延迟、吞吐、显存与 RTF ，也未分析缓存更新稳定性与在线约束下的记忆增长。局部与全局结果均基于离线分块解码，不能直接外推到实时系统，延迟与稳定性仍待验证。

数据层面覆盖 MLC 英文子集、AMI 、Fisher 与 Candor 音频模态及内部中文双人对话与 AISHELL-4 、AliMeeting 的使用差异，但作者也指出更大更多样数据可能进一步提升对声学条件、说话风格、语种与人数配置的鲁棒性。内部集 2 人、3 人与 4 人分别仅 0.50 小时、0.49 小时与 1.86 小时，多人平均误差仍显著高于双人，泛化结论以经内部数据微调为前提。

复现核对上，模型基于 WEST 框架实现，编码器与 LoRA 权重继承自 FireRed-LLM ，跟踪器初始化自流式 Sortformer ，但原文仅称将发布模型与代码，本次未发现可验证的公开资源，代码、权重与数据的公开状态均未确认。附录未披露关键证明，工程上若以转写归因准确为目标可优先考虑跟踪条件生成，若以纯区分纯度为目标则需权衡专用区分系统的优势，且全局评估须统一前端与领宽协议。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：训练切分至多 20 秒，Sortformer 调整用 90 秒分块，推理分块时长近似稳定但帧数随分块变化，交错步长 K 默认取 5 ，DER 领宽公开集为 0 、内部集为 0.50 ，原文未披露采样率、帧长、步长与码率
- **训练与评测数据**：MLC 英文子集、AMI 、Fisher 与 Candor 音频模态，训练切分至多 20 秒，另有内部中文双人对话，是否使用内部数据与 AISHELL-4 、AliMeeting 为内外模型唯一训练差，内部测试含 2 人 0.50 小时、3 人 0.49 小时与 4 人 1.86 小时
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练耗时，实现基于 WEST 框架，推理为分块解码，无严格流式硬件评估
- **核心超参数与配置**：打包至多 12,000 词元，LoRA 秩为 64 、缩放系数为 16 、丢弃率为 0.05 ，AdamW 权重衰减为 0.01 ，系数为 0.9 与 0.95 ，预热比为 0.01 ，峰值 5.00E-05 训练 20,000 步，全局峰值 2.00E-05 训练 5,000 步，时间戳加权 1.50 倍，说话人标签加权 2.00 倍，Sortformer 学习率 1.00E-04 批大小 4 训练 5 轮
- **推理速度与部署开销**：原文未披露 RTF 、延迟、吞吐与显存，推理为分块式，局部用理想分割，全局用自带前端，领宽公开集为 0 、内部集为 0.50 ，幻觉片段统一计错
- **开源产物与协议状态**：原文称将发布模型与代码，但本次未发现可验证的公开资源，代码、权重与数据的公开状态均未确认
- **附录与补充材料要点**：原文未设附录关键证明，局限为未评估严格流式部署与数据规模不足，多人误差仍高，需更大更多样训练改善泛化

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.5/10 | 技术严谨 6.5/10 | 实验充分 8.1/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 4.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1697`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1697/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1697.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1697`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：全局自带切分口径下G-STAR在Fisher、MLC、Candor与AMI的cpWER分别为16.44%、17.15%、15.17%与30.85%，均低于同表受控晚融合级联的对应结果。

- 核心优势：保留交错时间融合与分层交叉熵的直接消融对照，两者全开在AMI、Fisher与Candor上最优，默认K=5中等步幅平衡最好，验证组件互补性。

- 主要短板：未充分评估严格流式部署，未提供实时延迟、内存占用与在线约束下缓存更新稳定性的任何实测数据。

- 主要短板：交错重采样仅写最近邻或线性两种可能，未明确最终选用分支，缓存检索分配细节欠形式化披露。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
