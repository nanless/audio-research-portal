---
title: "GroovaMusic: An End-to-End Music Generation Agent Built Around a Stable Autoregressive Text-to-Music Model with Continuous Representations"
date: 2026-12-31
draft: false
tags: [音乐生成, 自回归模型, 强化学习, 音乐, 流式处理]
categories: [论文速递]
description: "GroovaMusic 以 Composer 整理并校验风格、歌词与可选 ABC 乐谱，再由 Producer 在 25 Hz 连续潜空间分块自回归生成 48 kHz 歌曲；自动指标领先多数基线并接近商业系统，但主观平均分仅列第三，且语言、器乐与部署证据仍有限。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.48515"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "GroovaMusic 如何用连续表示、历史加噪与符号规划稳定长歌生成"
paper_digest_original_title: "GroovaMusic: An End-to-End Music Generation Agent Built Around a Stable Autoregressive Text-to-Music Model with Continuous Representations"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.48515v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.48515v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.48515v1.pdf"
paper_digest_version_manifest_sha256: "e29f1e0e8eb3e8cbb1f7b897da1d470be5c4334a21fdf1353f02d1c3157d71a6"
paper_digest_primary_task: "音乐生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-generation","label":"音乐生成"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "自回归模型"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "GroovaMusic 以 Composer 整理并校验风格、歌词与可选 ABC 乐谱，再由 Producer 在 25 Hz 连续潜空间分块自回归生成 48 kHz 歌曲；自动指标领先多数基线并接近商业系统，但主观平均分仅列第三，且语言、器乐与部署证据仍有限。"
paper_digest_reader_sections: [{"heading":"多尺度歌曲生成为何受制于量化损失、误差累积与欠约束输入","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Composer 准备可验证条件，Producer 在连续潜空间分块自回归","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"连续语义潜变量、因果语言模型与历史感知流头","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"Composer 将多模态请求组织为风格、歌词与可校验的 ABC 乐谱","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"从分级曲库到表示学习、课程预训练和退化感知偏好优化","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"自动指标接近头部商业系统，主观平均分仍列第三","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"分阶段收益并不一致，移除 ABC 思维链主要损失歌词准确度","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"语言、器乐、自改进与复现材料界定了当前适用范围","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Groova Team, Ant Group"],"name":"Zhiyu Cui"},{"affiliations":["Groova Team, Ant Group"],"name":"Guobin Ma"},{"affiliations":["Groova Team, Ant Group"],"name":"Yiyuan Peng"},{"affiliations":["Groova Team, Ant Group"],"name":"Ruian Tie"},{"affiliations":["Groova Team, Ant Group"],"name":"Lifang Wang"},{"affiliations":["Groova Team, Ant Group"],"name":"Xinda Wu"},{"affiliations":["Groova Team, Ant Group"],"name":"Haoyu Wang"},{"affiliations":["Groova Team, Ant Group"],"name":"Fangqing Teng"},{"affiliations":["Groova Team, Ant Group"],"name":"Huan Wang"},{"affiliations":["Groova Team, Ant Group"],"name":"Guochen Yu"},{"affiliations":["Groova Team, Ant Group"],"name":"Yuan Zhou"},{"affiliations":["Groova Team, Ant Group"],"name":"Jinjie Gu"},{"affiliations":["Groova Team, Ant Group"],"name":"Wei Cai"},{"affiliations":["Groova Team, Ant Group"],"name":"Xie Chen"},{"affiliations":["Groova Team, Ant Group"],"name":"Shuai Wang"},{"affiliations":["Groova Team, Ant Group"],"name":"Lei Xie"},{"affiliations":["Groova Team, Ant Group"],"name":"Pengcheng Zhu"}]
paper_digest_abstract_sha256: "1a51be6de078335e5130cc50b511bad4f218eaf4d90851ba078517c89abf3763"
paper_digest_sidecars: {"citation.bib":{"sha256":"1404f1b59b7154a91ef6f998180c5430ecf25cf83cadb0de0cd3c0e28a02fe35","url":"/audio-research-portal/client/papers/2026-12-31/2612-48515/citation.bib"},"citation.json":{"sha256":"11c7a58a3e3ef1e836c9ad98018f0bac400ac6ad35e00ab6aeb43ffe464a8602","url":"/audio-research-portal/client/papers/2026-12-31/2612-48515/citation.json"},"citation.ris":{"sha256":"bf1dce25bc7aa90398d9cbd915b360db26b89423c5e5e0c33b607ccbdb0bc673","url":"/audio-research-portal/client/papers/2026-12-31/2612-48515/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"313c0e458ec6c36e71eaa5f377afc14d081a6beabc9e91963ee0d8a20a2ce5a4","url":"/audio-research-portal/client/papers/2026-12-31/2612-48515/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "1250e2496ec94309feaf15c2550d3a44c361a8f3453ba84fc2ec5dc2f4b0617a"
paper_digest_api_reader_plan_sha256: "a43b7688f5b276b8a98620ae8d514764bdc2d710921f2866ff7b9e2db114071c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "10e4465adad9ca57b512441515192bc971710aa9648a911155349fc6e2270baf"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "46532c3e84ad88164b8e1ab71e373ac6b0eaa8ccc06a2b1e0f5e4b86a58ab1d3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "06ad6dcda28ff81601a71129484b4ad69661eafe9ce65e96363fa979847c003c"
paper_digest_api_reader_author_count: 17
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "46a66e2ea6d0bce55a90853603067f7d7170ad0ffece386f74da8ec7fb38eb8a"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 GroovaMusic 如何用连续表示、历史加噪与符号规划稳定长歌生成

> 英文题目：*[GroovaMusic: An End-to-End Music Generation Agent Built Around a Stable Autoregressive Text-to-Music Model with Continuous Representations](https://arxiv.org/abs/2612.48515v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐生成](/audio-research-portal/papers/?concept=task.music-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.6/10 | 实验充分 6.6/10 | 清晰度 6.9/10 | 影响力 7.3/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 5.3/10


## 👥 作者与机构

- Zhiyu Cui：Groova Team, Ant Group
- Guobin Ma：Groova Team, Ant Group
- Yiyuan Peng：Groova Team, Ant Group
- Ruian Tie：Groova Team, Ant Group
- Lifang Wang：Groova Team, Ant Group
- Xinda Wu：Groova Team, Ant Group
- Haoyu Wang：Groova Team, Ant Group
- Fangqing Teng：Groova Team, Ant Group
- Huan Wang：Groova Team, Ant Group
- Guochen Yu：Groova Team, Ant Group
- Yuan Zhou：Groova Team, Ant Group
- Jinjie Gu：Groova Team, Ant Group
- Wei Cai：Groova Team, Ant Group
- Xie Chen：Groova Team, Ant Group
- Shuai Wang：Groova Team, Ant Group
- Lei Xie：Groova Team, Ant Group
- Pengcheng Zhu：Groova Team, Ant Group

## 📌 核心摘要

**问题与瓶颈：** 论文面向带人声和伴奏的整首歌曲生成，用户可给文本风格提示与结构化歌词，也可附图像、多轮对话历史或 ABC 记谱法乐谱，目标输出为 48 kHz 音频。长曲生成同时要求旋律能够发展、歌词清晰可懂、人声与伴奏协调并保留细粒度音色。非自回归整段生成需预定时长且难流式输出；离散码本词元化可能损失细节；直接自回归连续潜变量又会在长序列上累积误差，造成后段编配重复或质量持续恶化。

**核心思路与方法架构：** 系统由条件准备器 Composer 与生成模型 Producer 组成。Producer 使用音乐语义变分自编码器（MSVAE）把 48 kHz 立体声压为 25 Hz、64 维连续潜变量，并以 4 帧片段为单位自回归预测；历史感知条件流匹配头（HA-FlowHead）根据因果语言模型给出的状态和先前片段生成新的连续片段，再把片段回填到上下文并送入解码器。训练阶段用索引反向传播量化（IBQ）从同一潜空间导出语义词元，以 4 个辅助头同时监督当前及未来片段；还引入时间依赖的历史噪声、从短到长再到高质量的课程训练，以及 ABC 记谱思维链（ABC-CoT）。后训练依次使用监督微调、两阶段直接偏好优化（DPO）和组相对退化感知优化（GRDO）。Composer 通过检索增强生成补充音乐知识，由视觉语言模型形成风格提示和分节歌词，并可生成、校验、修订 ABC 乐谱。

**关键实验与核心代价：** 在 160 个覆盖 8 种风格、中英文各半且男女声音均衡的提示上比较 6 个商用与 3 个开源系统，GroovaMusic 的 SongBench 音乐性为 5.9106，略高于 Lyria 4 的 5.9061；SongBench 平均分为 6.7269，也高于后者的 6.7244。其 SongEval 音乐性 4.4694 则低于 Lyria 4 的 4.5485，并不在全部维度领先。音素错误率（PER ↓）为 0.1372，仅略高于 HappyShrimp 2.0 的 0.1370。32 个分层抽样提示的主观评测中，GroovaMusic 的歌唱得分 3.5580 居首，但平均分 3.5815 低于 HappyShrimp 2.0 的 3.6172 和 Mureka V9.6 的 3.6103，只略高于 Suno V6.1 的 3.5749。消融中，加入 GRDO 后 SongBench 音乐性由 5.8543 升至 5.9106，PER 却由 0.1101 退至 0.1372；推理时去掉 ABC-CoT 后，PER 由 0.1372 升至 0.2091，而 SongBench 两项反而改善。

**适用边界与深读导览：** 本文的低时延结论以 48 kHz 流式合成和可用的 ABC 乐谱为前提：无预置 ABC 时首段音频时延（TTFA ↓）约 15 秒，当 ABC 直接输入或预先由 Composer 生成时可低于 10 秒；若 ABC 不可得、歌曲更长或偏离训练分布，后段误差累积仍可能表现为质量回落。作者明确承认器乐生成质量不足、Composer 尚不能从生成音频持续学习；现有评测覆盖的是中英文人声歌曲，主观分来自内部专家，正文未交代专家人数、盲法与显著性检验，也未披露 GPU、显存或实时率（RTF ↓），因此 15 秒时延不能直接外推为跨硬件保证。深读时应重点核查连续自回归误差累积的直接曲线、GRDO 退化反馈的归因，以及 ABC 润色为何提升多数客观指标却降低 SongEval，并避免把阶段合并增益全部归给单一组件。

## 🔗 开源与复现资源

- 第三方资源：<https://github.com/inclusionAI/GroovaMusic> — 链接可访问（HTTP 200）

- 第三方资源：<https://huggingface.co/inclusionAI/GroovaMusic> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多尺度歌曲生成为何受制于量化损失、误差累积与欠约束输入

文本到音乐生成需要把风格提示、歌词以及可选的旋律与和声意图，合成为结构连贯、人声清楚、伴奏细致的完整歌曲。难点横跨多个时间尺度：几秒内要保持音色和发音细节，几十秒内要维持节奏与和声，整首还要有段落对比和旋律发展。非自回归模型可以联合修正整段音频潜变量，使每个位置同时看到前后文，但全序列迭代去噪计算量大、流式输出受限，并且通常先要给定总时长；仅凭歌词和风格也很难确定这个时长。

块级非自回归缓解了时长预设，例如按 2 秒块推进，却仍采用固定块长，难以照顾不同片段建模难度的差异；生成条件只在块边界更新，也会让歌词与节拍的细粒度联系变粗。自回归模型逐块更新上下文，天然适合流式合成和较细的时间条件，但每一步都依赖此前输出，长序列中误差会累积；若先把连续音频压成离散词元，量化损失又会伤及人声发音、颤音和多样伴奏音色。

离散词元加非自回归扩散声学解码器能改善局部保真度，但声学渲染被放到全序列或非流式解码阶段，单独训练的解码器还会承接上游误差，量化时丢掉的信息难以补回。直接预测连续表示可绕开量化损失，而仅面向重建的潜变量未必组织好旋律、和声与歌词语义，连续表示的自回归长歌生成也容易在后半段崩溃。与此同时，用户的自由文本、图片和对话历史与训练时的风格提示存在差异，歌词也通常给不出旋律与和声，推理前还需要一个可校验的条件准备过程。

### Composer 准备可验证条件，Producer 在连续潜空间分块自回归

GroovaMusic 把用户到音频的流程拆成 Composer 与 Producer。Composer 是自动化推理编排与校验组件，Producer 是独立生成模型，二者通过风格提示、结构化歌词和可选 ABC 乐谱衔接。Composer 接收文本查询、可选图片与对话历史，经检索增强生成补充音乐知识，再用视觉—语言模型产出一份 JSON 条件；Producer 据此生成音频。

Producer 直接预测连续块，从而减少整体离散量化环节，这是相对“离散词元自回归再接非自回归扩散声学解码器” 路线的实质变化。音乐语义变分自编码器（MSVAE）把 48 kHz 立体声音频压成 25 Hz、64 维连续表示；分块因果语言模型输出长期条件，历史感知流头（HA-FlowHead）在该条件与前 4 块声学历史下生成新连续块；最后由 MSVAE 解码器还原 48 kHz 音频流。离散音乐语义词元在训练时提供多步辅助监督。

稳定性来自几处互补设计。表示层把 64 维拆成旋律和声与歌唱语言两个 32 维子空间，以保留声学细节；生成层用语义词元监督当前与未来块、用层级掩蔽限制浅层查看历史，并按流匹配时间步给历史加噪；训练层先用音乐理解初始化，再按声学历史长度、片段长度和质量层级推进课程，后训练加入监督微调、两阶段偏好优化和组相对退化感知优化。推理按 160 ms 块自回归流式推进，输出 48 kHz 音频，原文报告首段音频到达时间（TTFA）约 15 秒，提前准备 ABC 乐谱时可低于 10 秒。

### 连续语义潜变量、因果语言模型与历史感知流头

#### MSVAE 如何把波形压成 25 Hz 的语义与声学潜变量

MSVAE 负责把波形编码成可供生成使用的连续表示。它接收 48 kHz 立体声音频，先由冻结的 MuQ 音乐自监督编码器提取特征，得到潜变量后验的基均值和基对数方差；另一条可训练的声学残差编码器在语义与声学特征门控下，为这两个参数预测有界修正。最终连续表示以 25 Hz 输出，每帧 64 维，并拆成互不重叠的 32 维语义子空间 \(z_{\mathrm{comp}}\) 与 32 维语言子空间 \(z_{\mathrm{ling}}\)，训练时分别向 SheetSage 的旋律和声特征与 FireRedASR 的歌唱语言特征对齐。

下面的结构示意图把连续表示学习和离散语义词元学习分成左右两部分。读它时先看清哪些编码器被冻结、哪些损失只用于训练，再看连续表示如何经索引反向传播量化（IBQ）码本产生离散词元，以及语义子空间和语言子空间各自对齐到哪里。这两条分支彼此配合：连续表示是 Producer 要生成的目标，离散词元在训练时提供直接语义监督。

![原论文 Figure 3：Music representation learning in GroovaMusic-Producer.](/audio-research-portal/images/papers/2612.48515/figure-2-a034ecae37fa3c78.png)

*论文图 2：MSVAE 连续表示学习与冻结编码器上的 IBQ 语义词元学习（原论文 Figure 3）。*

MSVAE 的重建、对抗、特征匹配和 KL 散度正则，以及来自 SheetSage、FireRedASR 的子空间对齐都连在连续表示分支上；冻结的是 MuQ、SheetSage 与 FireRedASR 编码器。右侧 IBQ 阶段先冻结训练好的 MSVAE 编解码器，再用一个含 16,384 个条目的码本按最大内积选取词元索引，形成 25 Hz 的离散序列。量化结果一路送冻结解码器计算重建损失，一路经适配器送入冻结的 Qwen3-0.6B 预测歌词；原文明确更新的是码本与适配器。

#### 一秒输入如何经过张量拆分与生成块

教学示例取 1 秒输入；原文的训练和推理时长采用可变设置，未固定为 1 秒。48 kHz 的 1 秒立体声含 48,000 个采样点乘 2 个声道；经 MSVAE 后得到 \(25\times 64\) 的连续矩阵，拆成 \(25\times 32\) 的语义部分和 \(25\times 32\) 的语言部分。IBQ 对每一帧选取一个索引，因而得到 25 个 25 Hz 的离散语义词元。组块规则每 4 帧取一个连续块 \(z_i\in\mathbb{R}^{4\times 64}\)，跨度为 160 ms，所以 1 秒对应 6 个完整块再加 1 帧；原文对末尾不足 4 帧时的补齐、截断或解码方式保持未说明。

对一个完整块，辅助监督目标包含 4 个位置词元 \(q_i\in\{1,\ldots,16384\}^4\)。在生成端，风格提示、结构化歌词和可选 ABC 文本先编码为条件序列，再与前一块的表示一起送入因果语言模型；语言模型的隐藏维度和序列长度原文未披露。旧块嵌入更新长期上下文，旧块本身同时进入局部声学历史，新块 \(z_i\) 生成后又并行回到这两条路径。该块最终送入 MSVAE 解码器，25 Hz 潜变量序列还原成 48 kHz 波形。

每步语言模型输出隐藏状态 \(h_i\)，供 HA-FlowHead 条件化，并供仅训练时使用的辅助头预测当前与未来块语义词元。生成新块后，长期反馈和局部历史反馈都会携带先前误差，原文把后半段重复、噪声累积和整体崩塌归因于这两条路径。语言模型、流头与辅助头的隐藏维度及参数量仍有部分未披露，张量流可追到公开的 25 Hz、64 维和 4 帧块边界。

#### 双向误差路径、历史加噪与训练和推理的时间方向

因果语言模型由基座语言模型和残差语言模型分层组成。基座语言模型处理条件序列与旧块嵌入，输出先经有限标量量化得到离散状态；残差语言模型再把量化状态与块嵌入结合，形成送给 HA-FlowHead 的状态 \(h_i\)。这一层叠结构公开了建模分工，各层宽度、层数和有限标量量化码表大小仍需查证，Producer 总参数量也需依据完整配置确认。

HA-FlowHead 在每个块上以 \(h_i\) 和前 4 个块为条件，用条件流匹配生成 \(4\times 64\) 连续块，前 4 块共覆盖 640 ms。层级声学掩蔽让浅层少看历史声学块，先依赖 \(h_i\) 的语义指导，深层再吸收局部音色与节奏线索。历史块先按通道标准化；训练和推理都按当前流匹配时间步 \(t\) 加时变噪声，噪声最大比例为 \(\alpha_{\max}=0.5\)。推理时每个块只采样一份噪声并在整条去噪轨迹中复用，随着 \(t\) 从 1 降到 0，历史噪声比例线性降到零。

这里要把训练时的流匹配目标和反向采样方向分开理解。原文只说明历史扰动随流匹配时间步 \(t\) 变化，以及推理从 \(t=1\) 向 \(t=0\) 去噪；正文未给出训练插值端点和完整速度目标公式，因此反向去噪次序与训练过程应分开表述。另一个直接监督来自语义辅助头：对同一个 \(h_i\)，并行预测偏移 \(k\in\{0,1,4,16\}\) 个块处的当前与未来词元，并分别对当前和未来有效词元求平均。辅助头只在训练使用，未来偏移监督帮助减少伴奏重复、维持歌曲后段质量。

### Composer 将多模态请求组织为风格、歌词与可校验的 ABC 乐谱

#### 检索增强与风格、结构化歌词

Composer 面向的是用户请求与生成模型条件格式之间的落差。它把文本查询、可选图片和可选对话历史送入检索增强生成步骤，用查询、图片描述和对话内容检索相关音乐知识；检索结果作为上下文进入视觉—语言模型，由该模型融合音乐知识、用户意图与可选图像。模型在一个 JSON 对象中同时给出风格提示和结构化歌词，文中写明使用的是 Qwen3-VL-235B-A22B-Instruct，并在生成风格提示时把用户自由表达整理成训练时常见的音乐属性描述。

下面的流程图把检索、视觉—语言模型联合生成、结构化歌词修订以及可选 ABC 乐谱的生成和校验放在同一条工作流中。需要分清两条支路：风格与歌词是 Producer 的常规输入，ABC 乐谱只有启用符号规划时才加入，并会经过验证或返回局部修订。最终送入 Producer 的有风格提示、结构化歌词和经确认的 ABC 乐谱；检索到的原始资料先经视觉—语言模型整合。

![原论文 Figure 4：Musical planning and conditioning by Composer.](/audio-research-portal/images/papers/2612.48515/figure-3-8fbcca8138b9ea91.png)

*论文图 3：Composer 从检索增强上下文生成风格与歌词，并可选生成、校验和修订 ABC 乐谱（原论文 Figure 4）。*

风格提示部分把类型、情绪、器乐编制、人声表现、节奏、速度、织体和显式用户限制写成英文描述；若为器乐音乐，歌词字段为空。结构化歌词先形成带段落标签的草稿，再检查叙事线、副歌钩子、重音、韵脚、呼吸位置、固定行、段落标签和行数。原文强调固定行保留不动，局部调整只改歌词字段，让风格提示与歌词各自承担条件角色。把检索和融合分开看，检索负责补充音乐知识，视觉—语言模型负责把这些知识与用户意图压成统一文本条件。

#### 可选 ABC 乐谱的生成、校验与局部修订

启用可选 ABC 规划时，Composer 可依据风格提示与结构化歌词做零样本作曲，无需检索参考乐谱。它先把歌词分成乐句，再规划调、拍号、速度、音域与和弦进行；人声与器乐共享同一和声计划，人声旋律让副歌动机与音节重拍对齐，器乐在歌声停顿时提供间奏或回应。人声与器乐两个声部都写入 ABC，和弦符号放在人声声部上方。

乐谱可来自 Composer 草稿、Producer 的 ABC 思维链输出或用户直接提供，随后进入统一验证。验证先查 ABC 语法、小节时长、两个声部对齐以及歌词音节与歌唱起音是否对应，并考虑延音线与一字多音；再做音域、乐句和动机再现等音乐审查。发现问题时只修改被标记的小节，保留副歌钩子，并把修订版与原版比较后重新检查两个声部；若修订引入新错误就拒绝该修改。通过后才把已确认的 ABC 乐谱作为可选条件送入 Producer。

### 从分级曲库到表示学习、课程预训练和退化感知偏好优化

#### 数据筛选、标注与分级

训练曲库由自动筛选、标注与分级流水线构建。筛选保留时长落在预先定义范围内、有效采样率 ≥ 32 kHz 的曲目，并用 Audiobox Aesthetics、SongEval、SongBench 与 GroovaScore 给多个维度打分；任一自动分数低于该维阈值即丢弃，分数等于阈值时仍保留。系统还合并 FireRed-AED 事件检测与内部歌声检测，排除纯语音并区分歌曲与器乐。原文没有给出时长范围和各审美阈值的具体数值。

歌曲用经过微调的 BSRNN 分离人声，再由内部模型识别歌唱语言；VibeVoice-ASR 与 MOSS-Music 独立转写人声轨，以音素错误率（PER）衡量两份转写分歧，PER > 50% 的歌曲丢弃，等于 50% 时保留。ACE-Step Captioner 根据整曲生成风格提示，SongFormer 识别整段混音中的段落边界；带时间戳的 LRC 歌词再按时间对齐到段落，形成结构化歌词。器乐仅生成风格描述，歌词字段留空。

分级先综合 SongBench、Audiobox 与 GroovaScore 计算质量分，全部曲目看音频保真度，歌曲再加入 PER。按分数从高到低排序后丢弃最低的 5%，其余曲目用原分数分布的第 95、75、50、25 百分位划为 Q1 至 Q5，Q1 质量最高；百分位恰好相等时的归档规则原文未说明。最终每首保留曲目连同元数据、质量层级以及歌曲的人声轨一起入库。

#### 表示学习与课程预训练

表示训练先学连续潜变量。MSVAE 在约 1,000,000 首曲目上随机取 4 秒、48 kHz 立体声片段训练，冻结 MuQ、SheetSage 和 FireRedASR，组合多分辨率频谱重建、对抗、特征匹配、KL 散度正则与双流语义对齐，还惩罚两个 32 维子空间的交叉协方差，并用通道间电平差预测保留立体声线索。随后冻结 MSVAE 编解码器，在 4–12 秒片段上训练 IBQ 码本；除量化损失与熵正则外，还在左右声道及左右声道和、差上计算多分辨率短时傅里叶变换（STFT）损失。

Producer 预训练先把音乐理解当作初始化：基座语言模型从 Qwen2.5-1.5B 初始化，与局部编码器在 100,000 小时音乐上联合训练，从音乐预测风格描述和歌词；随后把局部编码器与基座语言模型权重转入 Producer，初始化残差语言模型和 HA-FlowHead，目标全部切换为音乐生成。课程学习先从短声学历史开始，逐步扩展到完整的 4 块历史，再在固定短时长与不同时长之间推进，直至所有样本为完整歌曲，期间使用 Q1–Q5 全部层级；之后按质量退火逐步排除低层级，最后只用 Q1。部分样本还通过下一词元预测学习 ABC 乐谱，训练乐谱由 SheetSage2 从录音转写；长 ABC 序列用多词元预测（MTP）从单个隐藏状态并行预测连续 4 个词元。

#### 偏好优化与退化感知优化

预训练后先做高质量监督微调，选取音频保真度、音乐性和描述匹配都较好的歌曲，覆盖 14 个宽类型并重新平衡类型分布。随后进行直接偏好优化（DPO）中的离线阶段：同一提示与歌词生成多个候选，按预测 MOS 排序构造偏好对，并引入随时间衰减的 DPO 权重。设已播放时间为 \(t\)，随机采样衰减起点 \(\tau\) 与衰减长度 \(\Delta\)，则 \(t\le\tau\) 时权重为 1，\(\tau<t<\tau+\Delta\) 时线性衰减，\(t\ge\tau+\Delta\) 时为 0；监督微调项始终保留，以正则化后段累积误差。\(\tau\) 与 \(\Delta\) 每步独立均匀采样，取值范围原文未披露。

半在线 DPO 从离线检查点继续多轮：每轮用当前策略在多样提示下采样候选，多个奖励模型加权汇总分数，据此构造偏好对并重新平衡类型分布，再用更新后的策略刷新偏好数据。组相对退化感知优化（GRDO）进一步为每个提示采样多首完整歌曲，把每首切成开头、中段和结尾，在同组候选的对应段落间比较得到相对优势；由于所有候选可能共同退化，它再用每首歌结尾与开头质量差形成归一化退化信号，加到结尾段优势上，并通过历史桥接收尾段退化反馈送回更早的块预测。为稳定训练，这些优势被并入锚定冻结参考模型的固定流匹配速度目标。

### 自动指标接近头部商业系统，主观平均分仍列第三

客观评测用 Qwen3.8-Max 分两步构造 160 个提示：先生成覆盖人声性别、类型、情绪、乐器、场景和歌词主题的真实请求，再转成各系统兼容的风格描述并配歌词。8 种风格为流行、嘻哈/说唱、节奏布鲁斯、爵士、摇滚、电子、中国风与民谣/乡村，每种含中文 10 首、英文 10 首，男女声各半。对比对象有 6 个商业系统和 3 个开源系统；每个系统对这 160 个提示各生成歌曲后计算自动指标。

SongEval 与 SongBench 的音乐性、GroovaScore 的整体分、Audiobox 的制作质量（PQ）与 MuQ-MuLan 越高越好，音素错误率 PER 越低越好；各评估器的平均值取该评估器各维度的均值。原文未列各系统参数量、训练规模、采样步数、是否流式以及是否额外使用符号规划，因此这是固定提示集的系统级对比，比较范围限于表中列出的条件。

#### 自动指标的胜负与口径

下方主结果表列出 9 个系统在 9 项自动指标上的数值。这里没有人工 MOS，SongEval、SongBench、GroovaScore、Audiobox 与 MuQ-MuLan 都是自动评价器输出；原表未给目标指标的置信区间或显著性检验，因此只能按点估计描述排序与差距。阅读时要把同列同方向比较，并把音频质量、音乐性、文本—音乐一致性和歌词准确度分开看，一项高值只代表对应指标。

| System | SongEval Mus. ↑ | SongEval Avg. ↑ | SongBench Mus. ↑ | SongBench Avg. ↑ | GroovaScore Overall ↑ | GroovaScore Avg. ↑ | Audiobox PQ ↑ | Alignment MuQ-MuLan ↑ | Lyrics PER ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Commercial systems |  |  |  |  |  |  |  |  |  |
| HappyShrimp 2.0 | 4.3234 | 4.3518 | 5.4688 | 6.3979 | 3.7139 | 3.7604 | 8.4050 | 0.4317 | 0.1370 |
| Mureka V9.6 | 4.4434 | 4.4565 | 5.4642 | 6.3884 | 3.6448 | 3.7009 | 8.4061 | 0.4276 | 0.2300 |
| Suno V6.1 | 4.3069 | 4.3382 | 5.5222 | 6.4481 | 3.5853 | 3.6146 | 8.3275 | 0.4955 | 0.1945 |
| Lyria 4 | 4.5485 | 4.5783 | 5.9061 | 6.7244 | 3.5614 | 3.6432 | 8.3558 | 0.4557 | 0.1583 |
| StepAudio 3 Music | 4.2733 | 4.2994 | 5.4907 | 6.3853 | 3.2677 | 3.3488 | 8.3709 | 0.3503 | 0.2937 |
| MiniMax V2.6 | 4.0972 | 4.1242 | 5.2761 | 6.1954 | 3.3191 | 3.4470 | 8.2569 | 0.3912 | 0.4532 |
| Open-source systems |  |  |  |  |  |  |  |  |  |
| ACE Music V1 Flash | 4.2357 | 4.2908 | 5.3073 | 6.1661 | 3.3518 | 3.4273 | 8.3305 | 0.4804 | 0.2214 |
| YuE2 | 4.2172 | 4.2359 | 5.4838 | 6.3045 | 3.3156 | 3.3979 | 8.2754 | 0.4388 | 0.3529 |
| DiffRhythm 2 | 3.5601 | 3.5928 | 4.4438 | 5.1564 | 2.0636 | 2.1492 | 8.1653 | 0.3881 | 0.1485 |
| GroovaMusic (Ours) | 4.4694 | 4.4925 | 5.9106 | 6.7269 | 3.5826 | 3.6426 | 8.3867 | 0.4229 | 0.1372 |

GroovaMusic 在全部 10 个评估系统的 SongBench 音乐性与平均值上最高，分别为 5.9106 与 6.7269，较 Lyria 4 的 5.9061 与 6.7244 分别高 0.0045 与 0.0025；SongEval 两项为 4.4694 与 4.4925，均列 Lyria 4 之后第二。PER 为 0.1372，较 HappyShrimp 2.0 的 0.1370 高 0.0002，居第二低；在越低越好的口径下，两者差距很小，区间与显著性信息尚缺。

在开源系统内部，GroovaMusic 的 9 项中有 8 项点估计最好，例外是 MuQ-MuLan 为 0.4229，低于 ACE Music V1 Flash 的 0.4804 和 YuE2 的 0.4388，高于 DiffRhythm 2 的 0.3881。其 Audiobox PQ 为 8.3867，在全部系统中列 Mureka V9.6 的 8.4061 与 HappyShrimp 2.0 的 8.4050 之后第三；GroovaScore 两项均高于所有开源行，其中 Overall 为 3.5826，低于 HappyShrimp 2.0、Mureka V9.6 与 Suno V6.1，Avg 为 3.6426，低于 HappyShrimp 2.0 与 Mureka V9.6。MuQ-MuLan 为 0.4229，与 HappyShrimp 2.0 的 0.4317、Mureka V9.6 的 0.4276 接近但数值更低，按越高越好的口径计为落后。

#### 主观听测的差距与不确定性

主观表只抽取 160 个提示中的 32 个做分层随机评测，由内部专家按旋律、编曲、歌声、混音、整体和风格一致性六个维度打分，并报告均值加减 95% 置信区间；表中平均列是 6 维均值。32 是提示数，听众数量、盲测方式与区间所用的统计分母原文未披露，因此该表适合描述内部专家评分的均值和区间。

| System | Melody ↑ | Arrangement ↑ | Singing ↑ | Mixing ↑ | Overall ↑ | Style ↑ | Avg. ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Commercial systems |  |  |  |  |  |  |  |
| HappyShrimp 2.0 | 3.6582 ± 0.0486 | 3.6387 ± 0.0379 | 3.5313 ± 0.0443 | 3.3008 ± 0.0513 | 3.5391 ± 0.0307 | 4.0352 ± 0.0524 | 3.6172 ± 0.0302 |
| Mureka V9.6 | 3.6615 ± 0.0478 | 3.6337 ± 0.0431 | 3.5382 ± 0.0389 | 3.3343 ± 0.0498 | 3.5833 ± 0.0384 | 3.9107 ± 0.1152 | 3.6103 ± 0.0451 |
| Suno V6.1 | 3.6016 ± 0.0307 | 3.5759 ± 0.0393 | 3.5357 ± 0.0312 | 3.2868 ± 0.0572 | 3.5480 ± 0.0310 | 3.9014 ± 0.0753 | 3.5749 ± 0.0277 |
| Lyria 4 | 3.5052 ± 0.0284 | 3.5231 ± 0.0314 | 3.4858 ± 0.0418 | 3.2009 ± 0.0441 | 3.4881 ± 0.0238 | 3.7872 ± 0.0781 | 3.4984 ± 0.0287 |
| StepAudio 3 Music | 3.5045 ± 0.0327 | 3.4464 ± 0.0327 | 3.4821 ± 0.0414 | 3.2366 ± 0.0441 | 3.4643 ± 0.0334 | 3.8438 ± 0.0646 | 3.4963 ± 0.0251 |
| MiniMax V2.6 | 3.4888 ± 0.0419 | 3.4643 ± 0.0376 | 3.4710 ± 0.0462 | 3.2366 ± 0.0487 | 3.4487 ± 0.0348 | 3.8058 ± 0.0717 | 3.4859 ± 0.0369 |
| Open-source systems |  |  |  |  |  |  |  |
| ACE Music V1 Flash | 3.4539 ± 0.0374 | 3.3973 ± 0.0449 | 3.3266 ± 0.0496 | 2.9665 ± 0.0663 | 3.3631 ± 0.0432 | 3.8080 ± 0.0766 | 3.3859 ± 0.0392 |
| YuE2 | 3.4531 ± 0.0374 | 3.4598 ± 0.0358 | 3.3973 ± 0.0559 | 3.1674 ± 0.0700 | 3.4107 ± 0.0307 | 3.7879 ± 0.0884 | 3.4460 ± 0.0354 |
| DiffRhythm 2 | 2.5781 ± 0.0686 | 2.5938 ± 0.0704 | 2.5469 ± 0.0664 | 2.5000 ± 0.0431 | 2.3594 ± 0.0719 | 2.8750 ± 0.1150 | 2.5755 ± 0.0615 |
| GroovaMusic (Ours) | 3.5938 ± 0.0389 | 3.5625 ± 0.0345 | 3.5580 ± 0.0288 | 3.2813 ± 0.0458 | 3.5424 ± 0.0225 | 3.9509 ± 0.0764 | 3.5815 ± 0.0278 |

GroovaMusic 的主观平均为 3.5815 ± 0.0278，列全部系统第三，后于 HappyShrimp 2.0 的 3.6172±0.0302 与 Mureka V9.6 的 3.6103 ± 0.0451，略高于 Suno V6.1 的 3.5749 ± 0.0277。歌声维度 3.5580±0.0288 为全表最高点估计，风格维度 3.9509±0.0764 为第二，低于 HappyShrimp 2.0 的 4.0352 ± 0.0524；这些都是均值比较。

GroovaMusic 在旋律、编曲、歌声、混音、整体与风格的 6 维点估计均高于 3 个开源行。相对 Suno V6.1，GroovaMusic 的旋律 3.5938 对 3.6016、编曲 3.5625 对 3.5759、混音 3.2813 对 3.2868、整体 3.5424 对 3.5480 都略低，只在歌声和风格上更高，因此对 Suno 的描述限于部分维度领先。多数维度的 95% 置信区间彼此重叠，平均分与 Suno 的区间也重叠；原文据均值顺序说略高，区间重合意味着显著胜出的依据仍不足。

### 分阶段收益并不一致，移除 ABC 思维链主要损失歌词准确度

下方消融表在同一组 9 项自动指标上比较预训练、加监督微调、加 DPO、加 GRDO 四行，以及去掉推理时 ABC 思维链和打磨 ABC 两种变体。表中仅报告自动指标点估计，未包含人工听测或置信区间；训练阶段按顺序叠加，前后差值应解释为该整段流程加入后的联合变化，单一损失、单一模块或数据配比的独立贡献仍需单独消融。

| Configuration | SongEval Mus. ↑ | SongEval Avg. ↑ | SongBench Mus. ↑ | SongBench Avg. ↑ | GroovaScore Overall ↑ | GroovaScore Avg. ↑ | Audiobox PQ ↑ | Alignment MuQ-MuLan ↑ | Lyrics PER ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Training stages |  |  |  |  |  |  |  |  |  |
| Pre-training | 4.3409 | 4.3688 | 5.2352 | 6.0486 | 3.2824 | 3.3900 | 8.1927 | 0.4029 | 0.1756 |
| + SFT | 4.3301 | 4.3602 | 5.3764 | 6.2170 | 3.3982 | 3.4861 | 8.2535 | 0.4277 | 0.1539 |
| + DPO | 4.4610 | 4.4809 | 5.8543 | 6.6665 | 3.5606 | 3.6213 | 8.3852 | 0.4261 | 0.1101 |
| + GRDO | 4.4694 | 4.4925 | 5.9106 | 6.7269 | 3.5826 | 3.6426 | 8.3867 | 0.4229 | 0.1372 |
| CoT variants |  |  |  |  |  |  |  |  |  |
| w/o CoT at inference | 4.4590 | 4.4822 | 5.9987 | 6.8134 | 3.5798 | 3.6282 | 8.3703 | 0.4159 | 0.2091 |
| Polished ABC | 4.4375 | 4.4534 | 5.9447 | 6.7491 | 3.6102 | 3.6590 | 8.3887 | 0.4410 | 0.1299 |

从预训练到加监督微调，SongBench 两项从 5.2352 与 6.0486 升到 5.3764 与 6.2170，MuQ-MuLan 从 0.4029 升到 0.4277，PER 从 0.1756 降到 0.1539；SongEval 两项从 4.3409 与 4.3688 微降到 4.3301 与 4.3602，说明监督微调对各指标的影响方向不同。加入 DPO 后，SongEval、SongBench、GroovaScore 的六项音乐性指标与 Audiobox PQ 明显提高，PER 降到 0.1101，是训练阶段中最低；MuQ-MuLan 从 0.4277 降到 0.4261。

从 DPO 到 GRDO，六项音乐性指标和 PQ 继续小幅提高，例如 SongBench 音乐性从 5.8543 升到 5.9106；MuQ-MuLan 从 0.4261 降到 0.4229，PER 从 0.1101 升到 0.1372，文本一致性和歌词准确度出现代价。去掉推理时 ABC 思维链后，SongBench 两项升到 5.9987 与 6.8134，其他 7 项均变差，PER 由 0.1372 升到 0.2091；打磨 ABC 相对 GRDO 有 7 项改善，SongEval 两项降到 4.4375 与 4.4534。现有表覆盖训练阶段与 CoT 变体，历史噪声、层级掩蔽、语义辅助头、课程学习和数据分级的单因素影响，以及去噪步数与计算代价，仍需后续补充。

### 语言、器乐、自改进与复现材料界定了当前适用范围

原文明示的适用范围有 3 条边界。第一，当前只支持中文与英文歌曲，其他语种需要新的训练数据和发音、韵律、歌词—旋律对齐建模。第二，系统主要面向带人声歌曲，器乐生成质量仍落后，缺少歌词与歌声时旋律发展、和声推进和器乐编排需要专门训练与符号规划扩展。第三，Composer 尚不能从生成音频中学习并反向改进规划，原文把接入音频理解模型形成迭代反馈列为未来工作。

部署证据集中在音频规格和起播时间。48 kHz 流式合成和约 15 秒 TTFA 已报告，提前提供或生成 ABC 乐谱时可低于 10 秒；实时因子（RTF）、显存占用、总参数量、流匹配步数、停止条件、长时缓存上限或不同硬件实测仍需补充。1 秒示例中的 25 帧与 4 帧块存在余数，尾部如何处理也未披露，因此端到端时延预算需要按实际实现核算。主观评测的听众规模、盲法与置信区间分母同样待补充。

复现状态要分开判断代码、权重与可运行系统。资源链接检查确认论文列出的 GitHub 与 Hugging Face 地址可访问，自动探测在仓库中检出代码文件与 safetensors 权重；不过许可证、接口说明、训练数据获取方式、硬件配置、评测脚本覆盖及系统能否直接运行仍需按仓库内容进一步核对。训练依赖约 1,000,000 首曲目的表示学习数据、100,000 小时音乐理解数据和多阶段后训练数据，原始数据获取方式未披露；当前证据适合判断方法可行性与评测表现，独立复现同等结果需要补齐上述资源。

若目标是中文或英文、带人声、需要流式输出且能接受约 15 秒起播等待的歌曲生成，这套证据最相关；器乐、其他语种、严格实时或小显存部署的选型需要更多实测。正文明确给出的降低起播等待途径是提前准备 ABC 乐谱，其额外生成与校验时间需按实际流程单独核算，并计入端到端延迟。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：MSVAE 训练输入为 48 kHz 立体声，连续潜变量为 64 维、25 Hz；每 4 帧组成 1 个生成块，跨度 160 ms，历史窗为前 4 块（640 ms）；IBQ 码本 K=16,384。系统以 48 kHz 流式输出，首段音频到达时间约 15 秒，提前具备 ABC 乐谱时低于 10 秒；原文未披露 RTF、流匹配去噪步数、前瞻窗口与部署声道配置。
- **训练与评测数据**：自动筛选保留预设时长内且有效采样率 ≥ 32 kHz 的曲目；任一审美分数低于对应阈值即丢弃，PER &gt; 50% 的歌曲丢弃，再丢弃最低 5% 并按原分布第 95、75、50、25 百分位分为 Q1–Q5。MSVAE 用约 1,000,000 首曲目的 4 秒、48 kHz 立体声片段，IBQ 用 4–12 秒片段，音乐理解初始化用 100,000 小时；监督微调覆盖 14 个宽类型。评测含 160 个中英文提示，主观取其中 32 个。
- **算力与训练耗时**：原文未披露训练与推理所用的 GPU 或 TPU 型号、数量、训练步数、时长和能耗，也未披露分布式配置或显存占用；只能确认系统报告 48 kHz 流式输出与首段音频到达时间，不能据此反推硬件规模。
- **核心超参数与配置**：优化器、学习率、批大小、采样温度、流匹配去噪步数和多数损失权重原文未披露。已知连续表示为 64 维、25 Hz，分成两个 32 维子空间；IBQ 码本 K=16,384；每 4 帧组成 160 ms 块，历史窗 4 块；辅助语义偏移 k 取 0、1、4、16 个块；历史最大噪声比例 0.5；ABC 多词元预测每步 4 个词元；DPO 的衰减起点与长度每步独立均匀采样，但取值范围未披露；监督微调覆盖 14 个宽类型。
- **推理速度与部署开销**：每次生成以分块流式方式输出 48 kHz 音频，首段音频到达时间约 15 秒；若提前直接提供 ABC 乐谱或提前生成，则可降到低于 10 秒。原文未披露 RTF、显存、吞吐、流匹配步数、Producer 总参数量及不同硬件时延；Composer 使用正文列出的 Qwen3-VL-235B-A22B-Instruct，Producer 基座语言模型由 Qwen2.5-1.5B 初始化，二者不能当作 Producer 总参数量的完整口径。
- **开源产物与协议状态**：论文给出的 GitHub 与 Hugging Face 资源地址本次均可访问，仓库自动探测检出代码文件与 safetensors 权重；但许可证、README 完整覆盖范围、权重下载与加载方式、训练数据发放方式、接口与硬件配置以及系统能否直接运行仍未全部核实。代码与权重有可访问实体不等于已独立复现，安装、权重可下载性与直接运行仍应分别核对。
- **附录与补充材料要点**：所给材料未见附录；正文未提供附录级训练细节、硬件清单、额外消融或数据发放说明。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.48515v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在 160 个覆盖 8 种风格、中英文均衡的提示上，对 3 个开源基线 9 项客观指标领先 8 项，SongBench 音乐性和均值均排名第一，且有具体数值可核对。

- 核心优势：以 25 Hz、64 维连续潜变量和 4 帧片段自回归为核心，结合 MSVAE、HA-FlowHead、IBQ 多时段语义监督与多阶段后训练，形成完整可描述的生成架构。

- 核心优势：自动探测确认 GitHub 仓库检出 32 个代码文件、HuggingFace 模型仓库检出.safetensors 权重，代码与权重两类核心产物均有可访问实体。

- 主要短板：SongEval 音乐性与均值落后 Lyria 4，Audiobox PQ 和 GroovaScore 整体未居首，MuQ-MuLan 低于 ACE Music V1 Flash 与 YuE2，主观均分仅列第三，GRDO 还使 PER 由 0.1101 退至 0.1372，不能宣称全维领先。

- 主要短板：长曲退化这一核心问题仅有训练阶段总差值和去 ABC、修订 ABC 对照，缺少误差随片段位置曲线、后段单独评分、崩溃率，以及对多时段语义头、历史噪声、历史桥的独立消融。

- 主要短板：主观评测仅用 32 个提示且来自内部专家，未报告评分人数、盲法、差异检验或重复次数，前列系统 95% 区间重叠；约 15 秒及低于 10 秒的 TTFA 也未给硬件、首包定义或 RTF 实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-31 音频研究日报](/audio-research-portal/posts/2026-12-31/)
