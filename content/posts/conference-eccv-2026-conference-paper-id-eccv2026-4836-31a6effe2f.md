---
title: "MGM-Omni: Scaling Omni LLMs to Personalized Long-Horizon Speech"
date: 2026-11-29
draft: false
description: "针对文本与语音速率失配导致的长理解失 coherence 与长生成漂移，MGM-Omni 以多模态大模型加语音模型的双轨结构配合双编码器与分块并行解码，在约 400,000 小时音频上实现 60 分钟级理解与 10 分钟级零样本克隆，代价是并行加速带来轻微错率上升且尚缺人工听测与极长交互验证。"
tags: ["基准测试", "自回归模型", "音频理解", "文本到语音", "语音克隆"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MGM-Omni：用脑嘴分轨实现长时理解与个性化长语音生成"
paper_digest_original_title: "MGM-Omni: Scaling Omni LLMs to Personalized Long-Horizon Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4836"
paper_digest_workbench_source_sha256: "12176c1de8fe73449c02fb74c24a7a3f5200c0c3bd6feca520ba417a80ca1375"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4836"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7663.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "文本到语音"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对文本与语音速率失配导致的长理解失 coherence 与长生成漂移，MGM-Omni 以多模态大模型加语音模型的双轨结构配合双编码器与分块并行解码，在约 400,000 小时音频上实现 60 分钟级理解与 10 分钟级零样本克隆，代价是并行加速带来轻微错率上升且尚缺人工听测与极长交互验证。"
paper_digest_reader_sections: [{"heading":"长语音为何难懂又难说：文本与语音速率失配带来的三重困难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"脑与嘴分开工作：MGM-Omni 如何组织理解与生成流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双音频编码器加信息挖掘：让模型同时听清内容与声学细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分块与并行如何缩短文本语音距离并支撑流式克隆","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"长时理解与长时生成是否同时成立：主结果与前提核查","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"能用在何处与尚不能保证什么：边界、复现与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong"],"name":"Chengyao Wang"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Zhisheng Zhong"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Bohao PENG"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Senqiao Yang"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Yuqi Liu"},{"affiliations":["Hong Kong University of Science and Technology"],"name":"Haokun GUI"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Bin Xia"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Jingyao Li"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Bei Yu"},{"affiliations":["Hong Kong University of Science and Technology","SmartMore"],"name":"Jiaya Jia"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"bf378438c65520f52d6a9d161dc44d54d46a26e0f2f0e64de9edd13bd81ea395","url":"/audio-research-portal/client/papers/2026-11-29/conference-31a6effe2fdaa82a2b1abdc1/citation.bib"},"citation.json":{"sha256":"26369c7105fc6c57d39260b4f378226fca54cbf711700943d66151aac285b8c1","url":"/audio-research-portal/client/papers/2026-11-29/conference-31a6effe2fdaa82a2b1abdc1/citation.json"},"citation.ris":{"sha256":"228d244fc6ae05d816232a30ecf0c5c7727b66a2421a2d1aaf3797c84ba9a194","url":"/audio-research-portal/client/papers/2026-11-29/conference-31a6effe2fdaa82a2b1abdc1/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5a5431bb0389467b5191be228a02bffeecf9118938ebcdeb75d6f0d071e8dfa4","url":"/audio-research-portal/client/papers/2026-11-29/conference-31a6effe2fdaa82a2b1abdc1/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4836"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4836"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7663.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e818fd8c7e2f238e50044d8705a12805a3727d44a8c8bb9d7c85f06e056de109"
paper_digest_api_reader_plan_sha256: "be8b1d64da4c00523b81330a579edb3a4ca61ccddc49c224e199fe98ed71ee66"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5815db10ba2ab41d68703d07eca7f4171464b530e6ea1d3079fafecac2f400f2"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f7b2c87aafa20bd0c2f577167b47fe90356889786882a6279b498a90bec93e1c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b748fc254b025a4983f32c34f5e82173bc675f7003e9d5108ebbf75cc0719c80"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ce99caeeeddb8230cbc8e4826eb638eaf8f0fd67ed0109fc84fd55b3a3da734d"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.voice-cloning","label":"语音克隆"}]
paper_digest_primary_method: "自回归模型"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "3aa3f0feae23b93705c012636d3be6c840f03e2689d773dc503b14fa5eea456b"
paper_digest_publication_view_derivation_sha256: "97c458442373b7e860c2d0f7375f066677ba293fbd4de19e6baf19c1d9db071d"
paper_digest_publication_view_article_sha256: "cab3933dc41c2c69fba99baaa3dc60b2d236fa0aa4b7293757fc34608976bdbe"
---

# 📄 MGM-Omni：用脑嘴分轨实现长时理解与个性化长语音生成

> 英文题目：*MGM-Omni: Scaling Omni LLMs to Personalized Long-Horizon Speech*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4836`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4836) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7663.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音克隆](/audio-research-portal/papers/?concept=task.voice-cloning)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 8.1/10 | 技术严谨 6.5/10 | 实验充分 6.9/10 | 清晰度 5.5/10 | 影响力 8.4/10 | 开源 8.0/10 | 可复现 5.0/10 | 工程/实践 7.5/10

排名：前25% | 文档类型：方法研究

## 👥 作者与机构

- Chengyao Wang：The Chinese University of Hong Kong
- Zhisheng Zhong：The Chinese University of Hong Kong
- Bohao PENG：The Chinese University of Hong Kong
- Senqiao Yang：The Chinese University of Hong Kong
- Yuqi Liu：The Chinese University of Hong Kong
- Haokun GUI：Hong Kong University of Science and Technology
- Bin Xia：The Chinese University of Hong Kong
- Jingyao Li：The Chinese University of Hong Kong
- Bei Yu：The Chinese University of Hong Kong
- Jiaya Jia：Hong Kong University of Science and Technology；SmartMore

## 📌 核心摘要

**问题与瓶颈：** MGM-Omni 面向任意到任意的全模态交互，输入覆盖文本、图像、视频与语音，输出为文本与可定制音色的语音。音频词元序列远长于文本且时间分辨率更细，论文以有限标量量化语音分词器为例，1 秒语音对应 25 个离散词元，而人每秒仅说出两三个词。失配带来三重困难，长音频理解难以在数十分钟跨度上维持连贯与语义准确，文本到语音存在一对多映射，语义词到长声学序列的对齐易出现韵律错位与节奏不自然。自回归生成随长度累积误差，音色漂移与音质退化加剧，现有短音频系统难以同时解决长理解、对齐与长生成问题。

**核心思路与方法架构：** 与最接近的思考者与讲述者级联基线相比，MGM-Omni 保留脑与口双路解耦，但以显式分块与并行解码缩小文本与语音速率差。一条 1 秒语音经 25 Hz 语音分词器变为 25 个离散词元，文本侧仅两三个词元，多模态大语言模型作为脑融合文本、图像、视频与双音频编码器特征并自回归生成文本，语音语言模型作为口以文本与参考音频为条件实时生成语音词元，再经流匹配模型转为梅尔频谱并由 HiFi-GAN 声码器合成波形。理解侧以 Qwen2-Audio 为主编码器、Belle-Whisper-large-v3 为辅助编码器，经信息挖掘注意力融合声学与语义线索，训练按长度分组并动态调整批量，两阶段均用 LoRA 微调。生成侧按句界与 50 词元缓冲、150 词元强制切分将长文本切为约 20 秒至 40 秒的块，块内延迟 4 个文本词元再起语音解码并保留全局上下文。词表扩展满足 \(|V| = |V_{\text{text}}| + k |V_{\text{speech}}|\)，每步并行预测 \(k = 4\) 个语音词元，预训练冻结 Qwen3 只更新 6 层 TTS-Adapter，后训练以 5 倍速率联合优化，流匹配支持分块流式解码以降低延迟。

**关键实验与核心代价：** 在 Seed-TTS-Eval 短语音上，4B 语音模型英文本字错率（WER，越低越好 ↓）为 2.22，低于 Higgs-Audio-v2 的 2.44，中文字符错误率（CER，越低越好 ↓）为 1.18，低于 Higgs-Audio-v2 的 1.66，说话人相似度（SIM，越高越好 ↑）英文为 0.686、中为 0.758，均高于 Higgs-Audio-v2 的 0.677 与 0.743。在自建 Long-TTS-Eval 长子集上，2B 语音模型实时因子（RTF，越低越好 ↓）为 0.19，低于 CosyVoice2 的 0.34 与 MOSS-TTSD-v0.5 的 0.23，英文 WER 为 4.98，低于 CosyVoice2 的 5.27 与 MOSS-TTSD-v0.5 的 8.69，中文 CER 为 5.58，低于 CosyVoice2 的 14.80 与 MOSS-TTSD-v0.5 的 6.82，长时音色一致性英文平均相似度为 84.66%，高于 VibeVoice 的 84.22%，标准差为 1.63，低于 VibeVoice 的 4.19。长音频理解采用插入问答的干草堆找针评测，可确认的评测时长上限为 4,500 秒，MGM-Omni 成功率为 94%，高于 Qwen2.5-Omni 的 58%，正文称 five long audio materials each longer than three hours，图 5 却写 FIVE DIVERSE LONG VIDEOS (> 60 MINS) 且 Presentation 示例为 1:22:27，音频与视频口径不一致，此处仅保留上限与成功率，不据此断定素材均超 3 小时。论文未提供人工主观平均意见分（MOS）听测，仅以 WER、CER、SIM 与 RTF 评价，未用 UTMOS、DNSMOS 或 NISQA 等神经代理指标对照。主导收益来自消融，并行尺寸从 1 增至 4 时 RTF 从 0.57 降为 0.19，英文 WER 从 1.86 变为 2.28，去除分块时长英文 WER 从 4.98 升至 31.84，代价是并行带来轻微误差上升。

**适用边界与深读导览：** 结论成立依赖中英文约 40 万小时语音训练、参考音频提供目标音色、有标点句界可切分及流式分块合成条件，未覆盖极长交互会话、细粒度风格控制与罕见声学条件，视觉理解弱于专用视觉语言模型，且暂不支持工具调用与全双工语音交互。论文未提及公开试听页，效果需以原表 WER、CER、SIM 与 RTF 为准，不以模型名或数据量代替效果。欲深究信息挖掘与并行解码公式含义可查阅下方方法概述和架构，欲核对长语音误差、音色方差与消融退化可查阅下方实验结果。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/dvlab-research/MGM-Omni> → <https://github.com/JIA-Lab-research/MGM-Omni> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://github.com/dvlab-research/MGM-Omni> → <https://github.com/JIA-Lab-research/MGM-Omni> — 链接可访问（HTTP 200）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长语音为何难懂又难说：文本与语音速率失配带来的三重困难

MGM-Omni 要做的是任意模态输入、文本与语音输出的全模态对话。输入可以是文本、图像、视频与语音，输出则同时包含文本回答与连续语音。论文把能力目标写得很具体：理解超过 60 分钟的语音输入，生成超过 10 分钟的连贯语音，并能用一段参考音频克隆任意音色，还要保持低延迟流式输出。读者可以把输入输出记成两条线：理解线是语音到文本，生成线是文本到语音，两条线都要在很长的时间跨度上保持稳定。

#### 速率失配带来的三重困难

困难首先来自物理上的速率差异。语音分词器工作在 25 Hz，即 1 秒音频对应 25 个语音标识，而人每秒只说出两三个词，对应文本标识数量要少得多。随着语句变长，文本标识与语音标识的数量差距越拉越大，两者的对应关系被拉长稀释。模型在长序列上既要记住很远的语义，又要用多得多的声学标识去表达，推理步数与等待时间也随之增加，这直接伤害流式效率。

在上述失配下，论文归纳出 3 个相互缠绕的问题。第一是长理解的连贯性，模型要在数十分钟的输入中维持语义准确而不丢失关键信息。第二是一对多的对应难题，一个语义词要对应很长一段声学序列，语调与节奏容易错位，长朗读会显得停顿与重音不自然。第三是自回归生成的误差累积，前面小的发音或音色偏差会在后续被放大，表现为音色漂移与音质下降，三者在长时场景下同时出现。

#### 已有路线的局限与评测缺口

已有路线分别只解决其中一部分。CosyVoice2 用分块感知的流匹配加语言模型做流式多语合成与零样本克隆，Qwen2.5-Omni 用思考者与讲述者流程做端到端感知生成，MOSS-TTSD、Higgs-Audio-v2 与 VibeVoice 则尝试原生支持长对话与个性化音色。但原文指出，这些工作在超长序列上仍会出现音色不一致、跨模态保真不足与延迟偏高，且多用 1,000,000 小时甚至 10,000,000 小时量级的数据。另一块短板是评测多用短而简单的句子，很少检验公式、网址、电话号码或古典诗歌等难例，这正是 Long-TTS-Eval 要补上的部分。

为此论文提出大脑与嘴分开的双轨结构。理解侧的多模态大模型负责推理与文本生成，合成侧的语音模型负责把文本实时转成语音，两侧分开训练又协同工作。这种分工让理解速度不受合成拖累，也让合成可以在保留全局文本与语音上下文的前提下分段推进。训练只用约 400,000 小时音频，明显少于同期长语音工作的 1000000 至 10000000 小时量级，评测则把可懂度、文本规范化稳健性与音色稳定性分开考察，避免用短句成绩掩盖长时漂移。

### 脑与嘴分开工作：MGM-Omni 如何组织理解与生成流程

要看清整体分工，可以先沿左侧输入向右侧输出浏览总体结构图。左侧有图像与视频、文本提示、语音与音色 3 路输入，分别进入视觉编码器、文本分词器与音频编码器，再汇入中央的多模态大语言模型。中央模型负责理解与文本生成，右侧的语音模型则实时把文本变成语音，并通过并行加速与长语音分块支撑超长合成，文末再经流匹配与嵌入层完成音色克隆。

[![原论文 Figure 2：The overview of MGM-Omni.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1d17bb1847bd/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1d17bb1847bd/figure-2.png)

> **图片来源：** 原论文 PDF 第 4 页 Figure 2（出版显示裁切）。

*论文图 2：总体流程：左侧三路输入经各自编码器汇入多模态大模型，右侧语音模型并行加速并分块生成长语音（原论文 Figure 2）。*

该图右侧值得细读。中央模型输出的前缀标识与生成文本标识被送入语音模型，语音模型下方还有参考音频转成的音频标识作为音色条件。上方标注的 4 倍并行加速表示一次解码可产出多个语音标识，下方的长语音分块把输出切为 Chunk 1、Chunk 2 直至 Chunk N。最右侧虚线把克隆语音的音色信息回送给参考端，形成闭环，而生成波形图标与流匹配方框说明声学后端仍是逐块合成，并非一次输出全部波形。

用 1 秒样本贯穿一次流程会更具体。假设输入 1 秒语音，按 25 Hz 将得到 25 个语音标识，而同样 1 秒对应的文本可能只有两三个词。左侧音频编码器先把波形变成声学与语义特征并转成音频标识，与图像标识、文本标识一起进入多模态大语言模型。模型自回归产出文本标识后，文本被追加到缓冲并切块，每块连同历史文本语音与参考音色一起进入语音模型，产出语音标识后再经流匹配变成梅尔频谱，最后由 HiFi-GAN 声码器合成波形。原文未披露各阶段张量通道维度，因此只能追踪标识数量与帧率变化，不能给出确切特征维度。

训练与推理的冻结边界同样围绕分轨设计。多模态理解与语音生成分别训练，各自包含两个阶段，理解侧两阶段均用 LoRA 接入音频能力，语音侧预训练冻结 Qwen3 只更新 TTS 适配器，后训练才联合优化。推理时多模态大语言模型先流式产出文本，语音模型按句界与 50 个、150 个标识的阈值切块并保留历史上下文做并行解码，配合分块感知的流匹配实现低延迟输出。原文未给出优化器、学习率与批大小等超参，因此不能复述完整的训练配方。

### 双音频编码器加信息挖掘：让模型同时听清内容与声学细节

理解侧基于 Qwen2.5-VL 构建，该基座本身带有原生分辨率视觉变换器，能处理图像与视频。直接在该基座上接入音频时，若只用单一编码器，容易在语言内容与声学细节之间顾此失彼。MGM-Omni 的做法是保留视觉通路不变，新增双音频编码器分支，分别捕捉通用声音感知与中英文语音识别所需的语义线索，再经信息挖掘融合后形成音频标识送入大语言模型。该设计把视觉理解与音频理解放在同一多模态大语言模型中统一处理。

#### 两路编码器分工与信息挖掘融合

两路编码器分工明确。主编码器为 Qwen2-Audio，它在 Whisper-large-v3 基础上继续训练，偏向通用声音感知。辅助编码器为 Belle-Whisper-large-v3，同样基于 Whisper 但专攻中英文语音识别，能提供更细的语言线索。两者输出记为主特征与辅助特征，前者保留更广的声学与副语言证据，后者补充细粒度语言内容，互为补充而不是简单备份。融合前两者先经过投影对齐到同一表示空间，避免量纲与分布差异直接干扰后续检索，使跨编码器相似度计算更可比。

融合时主特征作为查询 \(Q\)，辅助特征同时提供键 \(K\) 与值 \(V\)，先计算投影后查询与键的相似度并经归一化得到权重，再按权重搬运对应的值，最后与原查询相加并经过多层感知机，得到兼顾声学与语义的音频标识。这种以主特征引导、从辅助特征中检索相关线索的做法，借鉴了 Mini-Gemini 的思想。当权重接近均匀分布时，融合结果偏向多路语义线索的平均，保留更宽的声学背景。当权重高度集中时，融合结果偏向个别最相关的语言片段，语义指向更明确。残差相加保留了主分支的原始感知能力，最终输出的音频标识直接作为大语言模型的输入标识参与后续推理，使下游转写与问答都能受益。

#### 两阶段训练与长短序列效率

训练沿用 Lyra 的两阶段思路。第一阶段做音频到文本的预训练，把音频编码器与信息挖掘模块对齐到大语言模型，主要使用转写数据，解决音频表示与文本空间不一致的问题。第二阶段做统一的全模态训练，混合转写、音频问答、语音指令视觉问答与纯文本指令微调数据，使模型具备跨模态推理能力。这种搭配使短时转写数据奠定的对齐能力可以迁移到多模态问答中。两阶段都使用低秩适配（LoRA）微调，而不是全量更新视觉与语言主干，这也是视觉能力得以基本保留的原因之一。

长短序列的效率问题用分组与动态批大小解决。若把长短音频混在一个大批中，长样本容易显存溢出，小批又会浪费短样本的吞吐。做法是先把长度相近的音频分到同一批，避免长短混排造成的填充浪费与显存峰值拉高，再按上下文长度动态调整批大小，长上下文用更小的批，短上下文用更大的批。如此单个模型可同时具备长短序列的理解能力，而不必为长短分别维护两套参数。原文未披露具体批大小数值与长度分桶边界，复现时只能保留策略思想而不能照抄数字。

### 分块与并行如何缩短文本语音距离并支撑流式克隆

语音侧的输入是多模态大语言模型已生成的文本标识与一段参考音频，目标是实时产出带目标音色的语音标识。下图把这条线画得很细：上方参考语音经语音分词器得到文本与语音两列表示，并按 1 乘 n 与 4 乘 m 的网格组织，下方生成文本先切为 Chunk 1 与 Chunk 2，再经拼接与嵌入送入语音模型做并行解码，白色方块表示填充标识，十字圆圈表示拼接操作。

[![原论文 Figure 3：The overview of SpeechLM in MGM-Omni.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e006ea000ab1/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e006ea000ab1/figure-3.png)

*论文图 3：语音模型细节：参考语音与生成文本先分块再拼接嵌入，送入语音模型做并行解码（原论文 Figure 3）。*

结合像素可以读出三处关键。参考分支中文本列宽度为 1，语音列宽度为 4，且标注 n 不大于 m，直观表现语音标识多于文本标识。对齐与拼接嵌入模块把每块的文本与语音按行拼接后取平均作为模型输入，语音模型一次输出多个语音标识。底部虚线把已生成的语音标识回送给长语音分块，说明每一块的解码都以此前全部文本与语音为上下文，而不是孤立生成，这对维持全局流畅很重要。

分块的动机在另一张对比图中更为直接。左侧为不分块情形，所有文本标识集中在前，后面跟 7 个填充标识，3 段音频被远远甩在后面，标注为显著滞后。右侧为分块情形，每块文本后只跟两三个填充，音频紧随其所属文本，3 段音频分别对齐到各自文本块。解码时每块在见到前 4 个文本标识后才启动语音标识生成，并用填充占位避免过早错位，从而把跨模态距离从整篇长度缩短到块内长度。

[![原论文 Figure 4：Speech token decoding. Chunk-based decoding narrows the gap between text and its corresponding…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e006ea000ab1/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e006ea000ab1/figure-4.png)

*论文图 4：是否分块的解码对比：不分块时文本集中在前导致显著滞后，分块后每块文本语音就近对齐（原论文 Figure 4）。*

该设计同时带来速度与克隆稳定性。词汇表被扩展为文本词表加 k 倍语音词表，k 取 4，每步输入为 1 个文本标识与 k 个语音标识的嵌入平均，输出经 TTS 适配器与输出头一次预测下一组 k 个语音标识。原文报告并行数为 4 时相对单步约 3 倍加速，而错率仅轻微上升。切块规则是缓冲超过 50 个标识且遇到句末标点或换行即成块，超过 150 个标识则强制切块，每块对应约 20 秒至 40 秒音频。参考音频作为全程音色条件，使长达 10 分钟以上的合成仍能保持音色稳定，流匹配部分直接沿用 CosyVoice2 的分块流式实现。

### 长时理解与长时生成是否同时成立：主结果与前提核查

评测分为理解与生成两大线，公平性前提需要先讲清。理解侧用 LibriSpeech、CommonVoice 与 AISHELL 测中英文转写，用 AIR-Bench 测语音、声音与音乐问答，用 AI2D、ChartQA、MMBench、MME 与 VideoMME 测视觉保持，用语音指令视觉问答测跨模态协同。生成侧用 Seed-TTS-Eval 测短句，用自建 Long-TTS-Eval 测长与难例，长子集含文学、新闻、知识、访谈、评论与论文六域共 360 个英文与 356 个中文样本，难子集含网址、邮件、电话、大数字与公式共 262 个英文与 265 个中文样本。指标方向为 WER（词错率）与 CER（字错率）越低越好，SIM（说话人相似度）越高越好，RTF（实时率）越低越好，问答成功率越高越好。全文未报告人工听测的 MOS（平均意见分）或 CMOS 与听众数，也未使用 UTMOS、DNSMOS 等神经代理，结论只建立在客观错率、相似度与问答得分上。

下表为短音频转写的完整结果原表，需先说明列含义再解读。原表矩阵首行存在空列与合并列名，解析后自左向右依次为模型名、LibriSpeech 清晰集 WER、LibriSpeech 难集 WER、CommonVoice 英文 WER、CommonVoice 中文 CER、AISHELL CER，空单元格表示该模型在该集上未报告数值，方向均为越低越好。

| Model |  | LibriSpeech Test | CommonVoice | clean WER ↓other WER ↓EN WER ↓ZH CER ↓ | AISHELL CER ↓ |
| --- | --- | --- | --- | --- | --- |
| Audio LLMs |  |  |  |  |  |
| Whisper-large-v3 [45] | 1.8 | 3.6 | 9.3 | 12.8 |  |
| Qwen2-Audio [10] | 1.3 | 3.4 | 8.6 | 5.2 |  |
| Omni LLMs |  |  |  |  |  |
| Lyra [64] | 2.0 | 4.0 |  |  |  |
| VITA-1.5 [17] | 3.4 | 7.5 |  |  | 2.2 |
| Ola [35] | 1.9 | 4.3 |  |  |  |
| Qwen2.5-Omni [58] | 1.6 | 3.5 | 7.6 | 5.2 | 1.5 |
| MGM-Omni-7B | 1.7 | 3.6 | 8.8 | 4.5 | 1.9 |
| MGM-Omni-32B | 1.5 | 3.2 | 8.0 | 4.0 | 1.8 |

逐格核对该展示表可得有得有失。MGM-Omni-32B 在难集 3.2 与中文 4.0 上为同列最低，在清晰集 1.5 上仅次于 Qwen2-Audio 的 1.3 而优于 Qwen2.5-Omni 的 1.6。但在 CommonVoice 英文 8.0 上不如 Qwen2.5-Omni 的 7.6，在 AISHELL 1.8 上不如 Qwen2.5-Omni 的 1.5，因此不能称为全表最好。部分行存在空缺，如 Lyra 与 Ola 未报告 CommonVoice 与 AISHELL，跨模型比较时只能在各自报告的子集上进行。MGM-Omni-7B 在多数列上略逊于 32B，说明规模扩大带来转写收益，但代价是参数与计算增加。

长音频理解采用干草堆插针法，导读如下图所示。左侧列出 5 段长视频素材，涵盖演讲、访谈、播客、讲座与日常，右侧两张热图横轴为 900 秒至 4,500 秒的输入时长，纵轴为插入深度 0% 至 100%，颜色由深到浅表示得分由低到高，标题分别标注成功率 58% 与 94%。此处需核对一个口径出入：正文称 5 段素材均长于 3 小时，而原图左侧标题印为大于 60 分钟，且演讲缩略图像素显示为 1:22:27，明显不足 3 小时，两者矛盾且原文未解释，因此不能断定 5 段均超 3 小时，可确认的只是评测时长上限为 4,500 秒。

[![原论文 Figure 5：Omni-comparison for Long Audio Understanding.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e006ea000ab1/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e006ea000ab1/figure-5.png)

*论文图 5：长音频问答干草堆评测：五段长视频上两种模型的成功率热图对比，横轴为时长纵轴为插入深度（原论文 Figure 5）。*

像素显示 Qwen2.5-Omni 热图在 3,600 秒与 4,500 秒列明显变深，而 MGM-Omni 热图整体保持浅色，平均成功率 94% 对 58%。这支持长时检索更稳的判断，但不应表述为每一格都高于，因为热图为连续得分可视化而非逐格显著性检验。长语音生成方面，原文报告 MGM-Omni-TTS-2B 在 Long-TTS-Eval 上取得最低 RTF 0.19，并在多数长与难子集上错率更低，长时音色一致性按 30 秒分段的均值最高、标准差最低，英文为 84.66% 均值与 1.63 标准差，中文为 94.32% 均值与 0.97 标准差。消融显示去掉分块后英文错率升至 31.84 量级，并行数从 1 增至 4 时 RTF 从 0.57 降至 0.19 而错率轻微上升，双编码器融合在 CommonVoice 上优于任一单编码器。视觉侧 MGM-Omni-7B 在 ChartQA 与 VideoMME 上略有提升，在 AI2D 与 MME 上略有下降，整体为基本保持而非超越专用视觉模型。

### 能用在何处与尚不能保证什么：边界、复现与选型建议

从假设边界看，MGM-Omni 的长时结论建立在特定数据与评测上。训练用约 300,000 小时开源语音加约 100,000 小时合成对话，其中合成部分从 900,000 个中文与 700,000 个英文对话中按长度均匀抽样并用大模型重写回答，再随机分配参考音色合成。评测的长文本多取自新闻、维基、视频转写与论文，难例覆盖公式与网址等，但未覆盖极长交互会话、细粒度风格控制与罕见声学条件。视觉理解虽通过低秩适配尽量保留，仍不及专用视觉语言模型，且当前系统不支持工具调用与全双工语音交互，未来工作才计划补齐。

#### 复现要点与资源现状

复现需要区分三件事。代码与模型已在 GitHub 仓库公开且当前可达，说明文档覆盖安装与推理但完整度为部分缺失，未给出训练硬件、步数、优化器与完整超参，也未提供一键复跑全部基准的脚本。研究者可按仓库说明运行推理，对比 CosyVoice2 分块模式与 Higgs-Audio-v2 等可运行策略，但长达 4,500 秒的干草堆评测与 Long-TTS-Eval 的 GPT-5 归一化文本需要自行按附录描述重建。附录补充了长音频定量对比与基准构建细节，可作为复现核对的第一手依据。

具体到 Long-TTS-Eval，长时子集覆盖文学、新闻、知识、访谈、评论与学术论文 6 类载体，共 360 个英文与 356 个中文样本，难例则聚焦网址、邮箱、电话号码、大数字与数学公式，共 262 个英文与 265 个中文样本。可懂度用词错率（WER）与字错率（CER）衡量，另以 GPT-5 生成的归一化文本取最小值，音色稳定性把每段生成切成 30 秒小段再算分段相似度均值与标准差。这种把可懂度、规范化稳健性与音色稳定性分开的设计，决定了结论只在该切分与计分方式下成立，换用人工听感或更长切分可能得出不同排序。

#### 工程选型与负责任使用

工程选型上，若任务是 60 分钟级会议、讲座的理解与 10 分钟级有声书、播客的个性化合成，且能接受约 400,000 小时量级数据训练的模型体量，该双轨加分块并行的思路具有数据效率优势。若任务要求极低错率的短句合成或需要人工听感背书，则不应仅凭词错率、字错率与说话人相似度做决策，因为原文既无平均意见分（MOS）人工听测，也未报告方差与置信区间，难例中归一化文本的取最小值做法也可能低估真实文本规范化难度。

负责任使用同样是前提。语音克隆应默认获得说话人同意，部署时应考虑同意核查、来源元数据、水印与合成检测，避免合成语音被误认为真人。训练依赖的 Emilia、Libri-heavy、Common Voice 与 Aishell 等开源数据须遵循各自许可与治理要求。由于音色稳定性只在 30 秒分段相似度上验证，未验证跨会话长期记忆与情感风格的细控，涉及身份与安全的场景应先做小范围试听与合规评审，再决定是否上线。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率原文未披露，语音分词器为 25 Hz，1 秒对应 25 个语音标识，每块约 20 秒至 40 秒音频，长语音一致性按 30 秒分段计算，评测时长上限为 4,500 秒。
- **训练与评测数据**：约 400,000 小时音频，含约 300,000 小时开源 raw 语音与约 100,000 小时合成对话语音，另用转写问答与视觉指令数据做两阶段理解训练，评测覆盖 LibriSpeech 与 CommonVoice 等。
- **算力与训练耗时**：训练所用硬件型号与数量原文未披露，推理速度在单个 H800 GPU 上以 Long-TTS-Eval 子集测得实时率，多模态理解提供 7B 与 32B 两种规模。
- **核心超参数与配置**：理解侧两阶段均用 LoRA，语音侧预训练冻结 Qwen3 只更新 6 层 TTS 适配器，后训练联合优化且适配器学习率为大模型 5 倍，分块阈值 50 与 150 并行数取 4。
- **推理速度与部署开销**：并行数为 4 时实时率最低约 0.19 且相对单步约 3 倍加速，支持 60 分钟以上理解与 10 分钟以上生成并做流式分块合成，显存与时延细节原文未披露。
- **开源产物与协议状态**：代码与模型已在 GitHub 仓库公开且当前可达，说明文档覆盖安装与推理但内容尚不完整，未提供一键运行全部评测的完整脚本说明。
- **附录与补充材料要点**：附录补充长音频定量对比与 Long-TTS-Eval 构建细节，另有视觉与语音基准划分说明，以及合成语音需经说话人同意与遵循数据许可的使用要求。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.5/10** | 创新 8.1/10 | 技术严谨 6.5/10 | 实验充分 6.9/10 | 清晰度 5.5/10 | 影响力 8.4/10 | 开源 8.0/10 | 可复现 5.0/10 | 工程/实践 7.5/10
- 排名：前25% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4836`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4836) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7663.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：自建长语音上2B模型RTF为0.19系所列最低且中英文误差最低，长时音色均值最高且方差最低。

- 核心优势：短语音4B模型WER2.22与CER1.18及相似度均优于6B Higgs-Audio-v2，长音频理解94%远高于Qwen2.5-Omni的58%。

- 核心优势：分块并行解码给出词表扩展与每步预测4词元完整公式，双编码器信息挖掘与延迟4词元对齐设计自洽可核对。

- 主要短板：未提供人工MOS/CMOS/ABX听测且未用UTMOS/DNSMOS等代理指标，仅以WER/CER与嵌入相似度支撑自然度主张。

- 主要短板：长音频评测正文称五段均超3小时，图5却写大于60分钟且示例仅1:22:27，音频与视频材料口径未交待清楚。

- 主要短板：学习率批量优化器步数调度、LoRA秩与目标模块、训练硬件数量时长及解码温度束宽等关键复现配置均未说明。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
