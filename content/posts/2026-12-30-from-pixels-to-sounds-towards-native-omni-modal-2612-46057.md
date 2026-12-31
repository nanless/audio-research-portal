---
title: "From Pixels to Sounds -- Towards Native Omni-Modal Understanding"
date: 2026-12-30
draft: false
tags: [音视频理解, 音频理解, 语音识别, 多模态学习, 端到端]
categories: [论文速递]
description: "NEO-Omni 用轻量模态嵌入、统一骨干与共享时间轴，在约 80,810,000,000 个额外词元的三阶段训练后，在多项音频与音视频理解基准上追近模块化模型，但语音识别、视觉文本迁移和部署时延仍有明确边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.46057"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无独立编码器的全模态模型如何共同学习语音、视频与文本"
paper_digest_original_title: "From Pixels to Sounds -- Towards Native Omni-Modal Understanding"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.46057v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.46057v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.46057v1.pdf"
paper_digest_version_manifest_sha256: "b35f2e89cc6f7c97dcfea39a81c274f35a4e29b20e02e2ca63d45b5c26c3fa57"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"setting","id":"setting.end-to-end","label":"端到端"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "NEO-Omni 用轻量模态嵌入、统一骨干与共享时间轴，在约 80,810,000,000 个额外词元的三阶段训练后，在多项音频与音视频理解基准上追近模块化模型，但语音识别、视觉文本迁移和部署时延仍有明确边界。"
paper_digest_reader_sections: [{"heading":"无独立编码器的全模态理解为何难在细节与对齐","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一骨干、交错序列与共享时间轴如何取代独立编码器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"1 秒语音的词元流及音视频交错位置如何形成","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练如何逐步解冻并从语音走向音视频","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"音频理解收益、音视频任务分化与语音识别短板","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练阶段、音频入口与视频采样消融各自能说明什么","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"证据边界、复现空缺与部署前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["USTC","SenseTime Research"],"name":"Ningning Wang"},{"affiliations":["USTC","SenseTime Research"],"name":"Zhiyuan Han"},{"affiliations":["SenseTime Research"],"name":"Wenwen Tong"},{"affiliations":["SenseTime Research"],"name":"Hewei Guo"},{"affiliations":["NTU"],"name":"Haiwen Diao"},{"affiliations":["SenseTime Research"],"name":"Jiahao Wang"},{"affiliations":["SenseTime Research"],"name":"Lewei Lu"},{"affiliations":["NTU"],"name":"Ziwei Liu"},{"affiliations":["USTC"],"name":"Beier Zhu"},{"affiliations":["USTC"],"name":"Xun Yang"}]
paper_digest_abstract_sha256: "9245dc28dadc7f93c3898eda3a28eea1aac070702f2f3e9d98ae2e74ccc9c354"
paper_digest_sidecars: {"citation.bib":{"sha256":"2b0348fb6dd7db1467ceb9cb4d879f0ac534235fe08d48d9b36c2c25ad0fdcd8","url":"/audio-research-portal/client/papers/2026-12-30/2612-46057/citation.bib"},"citation.json":{"sha256":"491be26cd63ed06cfc83e033e0b43d30f41941ea17fee1fd7f8ad4813ec8263e","url":"/audio-research-portal/client/papers/2026-12-30/2612-46057/citation.json"},"citation.ris":{"sha256":"3e4e46d7a0bea089ad474579e2810b01622e081bbe894c642aa36e8c4f0b6e4c","url":"/audio-research-portal/client/papers/2026-12-30/2612-46057/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"29e1a81e3282659dfb114de428caba891f614d4f937cb4a4e5751ea47f580921","url":"/audio-research-portal/client/papers/2026-12-30/2612-46057/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "593234867ba4b23358d9f6139d7325ded37ca9f014f64cfbfdda0f92a8d0cbb1"
paper_digest_api_reader_plan_sha256: "adfcc42fc313978020572a77d11e68e91654a5f6ba58d96b27f39ffe9824324b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4056f7b60a99674496006070f94288ade33a63cefcb728749c27c9553c534792"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "ec9aa921f61ebb7ed0ba48ae2b3f3dfc2da7d279a6b17d34bc2493c8fefe4552"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d46afb0a29753a3a5d4c64466f6c062457c4d6313f7ddc5e4f165c455278cd5e"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2dcc42938378d47e99ed303ecb4485ff3fdfb90f4f038724e0dc9de8adfe8781"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 无独立编码器的全模态模型如何共同学习语音、视频与文本

> 英文题目：*[From Pixels to Sounds -- Towards Native Omni-Modal Understanding](https://arxiv.org/abs/2612.46057v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)；[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[端到端](/audio-research-portal/papers/?concept=setting.end-to-end)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.2/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Ningning Wang：USTC；SenseTime Research
- Zhiyuan Han：USTC；SenseTime Research
- Wenwen Tong：SenseTime Research
- Hewei Guo：SenseTime Research
- Haiwen Diao：NTU
- Jiahao Wang：SenseTime Research
- Lewei Lu：SenseTime Research
- Ziwei Liu：NTU
- Beier Zhu：USTC
- Xun Yang：USTC

## 📌 核心摘要

**问题与瓶颈：** 全模态理解要求同一模型联合处理语音、环境声、音乐、视频帧与文本，并理解声音事件和画面之间的时间关系。现有方案通常先用独立预训练的音视频编码器提取表示，再经投影层接入语言模型；论文认为这种先编码再投影的方式可能在跨模态交互前丢失细粒度线索，并带入编码器自身的归纳偏置。音频具有高频时间动态，视频还包含帧内二维空间结构，如何在一个骨干内同时保留两类结构并对齐时间，是论文针对的核心设计问题。

**核心思路与方法架构：** NEO-Omni 保留轻量的音频、图像块和文本嵌入层，但不使用独立预训练模态编码器，而让三类词元进入同一个原生多模态骨干。音频以 16 kHz 重采样，经 25 ms 窗、10 ms 跳的 128 维对数梅尔特征和 3 个卷积块降到约 25 Hz，再投影为模型词元；视频以每 32×32 像素区域一个词元的方式编码。音视频输入按帧时间戳交错：每个视频帧后接从该时刻开始的音频段。每个词元的原生旋转位置嵌入（Native RoPE）用三维索引 \((t,h,w)\) 表示绝对时间和帧内空间位置，绝对时间 \(t\) 的分辨率为 40 ms，同一视频帧共享其音频段的起始时间索引；注意力在整条序列上因果，但在同一图像或视频帧内双向。骨干由原文名为 pre-buffer 的前段和 post-LLM 组成，分别采用 Qwen3-1.7B 或 Qwen3-8B，并以自回归方式输出文本。训练时音频嵌入层随机初始化，其余模块继承 NEO-ov；先在约 135M 条、320K 小时、单例最长 60 秒的语音识别与翻译样本上训练音频嵌入层和 pre-buffer，再以 4.5M 条通用音频样本和 380K 条音视频样本逐步解冻，最后在约 1.44M 条高质量指令样本上全参微调，三个阶段估计共 80.81B 词元。

**关键实验与核心代价：** 在论文等权汇总的 10 个音频及音视频理解基准上，NEO-Omni-9B 相对更大的 Gemma 4 12B Unified 平均高 9.58 分，2B 在 8 个基准胜出且覆盖全部 6 个音视频基准，平均高 6.86 分。9B 的 10 项等权平均为 59.70，略低于 MiniCPM-o 4.5 的 59.98；6 个音视频基准平均为 58.08，高于 Qwen3-Omni-30B-A3B 的 57.00，但 WorldSense 45.68 对 54.00、OmniVideoBench 37.60 对 43.90 仍然落后。音视频情绪基准 MER-UniBench 上，9B 与 2B 分别为 73.15 和 71.57，高于 MiniCPM-o 4.5 的 69.44，但该均值以 Qwen2.5-7B-Instruct 作裁判，论文未报告人工核验。语音识别是明显短板：LibriSpeech test-other 的词错率（WER↓）为 13.1%，高于 Gemma 4 12B Unified 的 8.4%。FLEURS 英文 WER 为 16.6% 对 5.7%；LibriSpeech test-other 上最低的模块化结果为 Kimi-Audio-7B 的 2.4%。相对地，9B 在 WenetSpeech test net、test meeting 和 FLEURS 中文上的字符错误率（CER↓）均低于 Gemma，其中 test net 为 21.5% 对 107.4%。在 2B 规模从 NEO-ov-2B 出发的对照中，原生 pre-buffer 在 MMAU、Daily-Omni、WorldSense 上分别比采用随机初始化的 Whisper large-v3 编码器结构加投影层高 4.70、9.28、4.54 分；三阶段曲线中，第二阶段平均分增幅最大，2B 与 9B 分别提高 28.74 和 20.99 分。加入音频也伴随能力取舍：两个规模在 ChartQA、TextVQA、Video-MME、AI2D 四项视觉基准上均低于同规模 NEO-ov；9B 的 GPQA-D 为 39.4，既低于 Gemma 4 12B Unified 的 78.8，也低于 NEO-ov-9B 的 50.0。

**适用边界与深读导览：** 上述结果限于论文所测的中英文语音、通用音频和音视频理解任务；模型在此流程中输出文本，论文未验证语音生成、实时流式或全双工交互，也未报告吞吐、时延、端侧实测和完整参数量分解。论文给出项目主页，但未说明其中包含可运行演示，且未提供代码、权重或第一方数据集发布说明。深读时应重点检查音视频交错与 Native RoPE 是否获得单独消融、阶段得分是否会随数据混合和词元量同步变化，以及英文识别、视觉迁移和部分推理指标下降的来源。

## 🔗 开源与复现资源

- 第三方资源：<https://beierlab.github.io/NEO-Omni> → <https://beierlab.github.io/NEO-Omni/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 无独立编码器的全模态理解为何难在细节与对齐

全模态理解既要保留每种模态自身的细粒度信息，又要学习跨模态关系。常见模块化路线先用独立预训练的音频编码器和图像编码器提取表示，再经投影层送入大语言模型；这种做法可复用已有感知能力，代价是模态交互开始前可能丢掉声学瞬态等细节，并把编码器的归纳偏置带入后续模型。NEO-Omni 让音频、视频和文本词元从输入起就在同一骨干中共同建模。

困难来自物理形态和统计节拍差异。语音与一般音频需要保留短时频谱与事件先后，视频还包含每帧的空间结构，音视频理解要求声音和画面在同一时间线上对应。采用统一骨干后，同一个模型既学习声学特征，也学习视觉块之间的二维关系，再处理跨模态组合；词元化过粗会损失时间定位，过密会拉长序列并增加计算负担。

论文在 NEO 与 NEO-ov 的基础上保留统一骨干和原生多模态机制，新增关键落在音频嵌入层、音视频交错序列和共享时间位置三处。音频与视觉词元按时间先后排列，扩展的旋转位置编码同时标出绝对时间与画面坐标；跨模态信息经注意力与后续生成直接交换，候选检索与融合由同一骨干内的词元交互承担。模型输出文本，训练与推理围绕文本预测展开，这与扩散式音频反向采样流程相区分。

落实到执行，三类输入先经轻量嵌入进入共享词元空间：音频重采样到 16 kHz，以 25 ms 窗和 10 ms 帧移提取 128 维对数梅尔特征，再经三层卷积与激活把时间速率降到约 25 Hz，展平频率和通道维度后先作一次投影，叠加正弦时间位置，再经第二次投影对齐到骨干维度；图像或视频帧由两层步长分别为 16 和 2 的卷积压成每 32 × 32 像素区域一个词元，并加入二维旋转位置；文本仍由原有分词器转为词嵌入。音视频输入中，每一帧与其时间戳起始的音频段相邻排列；位置索引以约 40 ms 分辨率记录绝对时间，每帧词元共享其对应音频段首词元的时间坐标，并以高、宽坐标区分帧内位置，音频与文本的空间坐标取零。

### 统一骨干、交错序列与共享时间轴如何取代独立编码器

下面的结构对照把模块化方案与 NEO-Omni 放在一起，可以帮助看清差别发生在输入到骨干的哪一段，以及统一模型为何仍需轻量模态相关嵌入层。

![原论文 Figure 1：Modular and encoder-free omni-modal models.](/audio-research-portal/images/papers/2612.46057/figure-1-853e93226460ad90.png)

*论文图 1：模块化全模态结构与 NEO-Omni 统一骨干的对照及同规模基准表现（原论文 Figure 1）。*

在（a）中，音频和图像先由独立编码器处理，再分别投影到大语言模型；（b）的 NEO-Omni 把音频、图像或视频帧、文本直接映射为同一词元空间，交给一个无独立编码器的骨干。音频嵌入层、图像块嵌入层和词嵌入层负责把原始输入变成统一维度与节拍的词元；前置缓冲器与后置语言模型部分均由原生多模态模块堆叠而成，使感知表示和跨模态交互在训练中联合形成。

#### 统一入口与词元序列

两个规模分别以 Qwen3-1.7B 与 Qwen3-8B 作语言骨干，统一维度 \(d\) 为 2,048 和 4,096；前置缓冲器在 2B 模型中有 12 层，在 9B 模型中为 6 层。除随机初始化的音频嵌入层外，其余模块继承 NEO-ov 的预训练权重，这也意味着论文所衡量的“从头学习听觉” 主要落在音频入口与逐步解冻的统一骨干上。

输入序列的组织方式决定不同模态如何在同一上下文里相遇。纯音频先给出一段全局文本前缀，说明时长、词元数和词元速率，再把词元按不超过 1 s 的连续片段分组；每段带起始时间戳，并用音频起止标签包住，最后接文本。音视频输入则把每个采样帧与从该帧时间戳开始的音频片段交错写成“帧词元在前、对应音频词元在后”，最终接文本指令。

#### 共享时间位置与帧内双向注意力

原生旋转位置编码给每个词元一个三维位置 \((t,h,w)\)。文本的 \(t\) 按词元顺序递增；音频与视频的 \(t\) 表示绝对时间，分辨率为 40 ms；音频和文本在空间维取 \(h=w=0\)，同一视频帧的各个图像块共享 \(t\) 但具有不同的 \(h,w\)。每个视频帧与其片段的第一个音频词元共享时间索引，使音画交错既有顺序相邻关系，也有共同时间标尺。

具体到每个注意力头的查询和键，向量从 \(D\) 维扩展到 \(2D\) 维：原来的 \(D\) 维由时间 \(t\) 旋转，新增的 \(D\) 维平均分给高度与宽度，分别由 \(h\) 和 \(w\) 控制；时间、宽度和高度方向的基础频率分别为 \(10^6\)、\(10^4\)、\(10^4\)。旋转后的点积同时包含内容相似度与相对位置。

注意力掩码规定：位置 \(j\) 的键对位置 \(i\) 的查询可见，当且仅当 \(j\le i\)，或者 \(j>i\) 但二者仍在同一图像或同一视频帧内；其余位置屏蔽。等于当前查询的位置由 \(j\le i\) 覆盖，同帧内未来位置由第二条规则放行，因此序列整体保持因果性，一帧内部则允许双向建模空间结构。骨干输出接后置语言模型部分，自回归生成回答文本。

### 1 秒语音的词元流及音视频交错位置如何形成

#### 从波形到约 25 Hz 的音频词元

为追踪形状，取一段 1 s、16 kHz 的单通道波形作为教学示例，输入就是 16,000 个振幅采样。先按 25 ms 窗和 10 ms 步长提取 128 维对数梅尔滤波器组特征；10 ms 步长意味着每秒约有 100 个步进位置，确切帧数取决于原文未给出的补边和末端对齐方式。得到的特征矩阵记作 \(F\)，其时间维随后进入三层卷积-GELU（ConvGELU）单元。

每一层卷积为 3×3 卷积核、填充 1、480 个输出通道，频率—时间顺序的步幅依次为 \((2,2)\)、\((2,2)\)、\((2,1)\)。因此频率维从 128 降到 16，时间维最快每 4 步合并一次，整体约降到 25 Hz，即每秒约 25 个音频词元。层后接 GELU 激活；展平通道和频率维后每步得到 7,680 维向量，第一层投影把它降到 1,280 维，再加一维正弦式时间嵌入，最后由 1,280→1,280→\(d\) 的两层投影得到音频词元矩阵 \(x_a\in\mathbb{R}^{N_a\times d}\)。

这一步可写成 \(x_a=\mathrm{Proj}_2(\mathrm{Proj}_1(\mathrm{Flatten}(\mathrm{ConvGELU}_{1:3}(F)))+P_a)\)，其中 \(F\) 是二维时频特征，\(P_a\) 是正弦式时间位置嵌入，\(N_a\) 是所得音频词元数。卷积先在局部时频邻域提取模式并压缩节拍，展平把“通道×频率” 留在同一时间步，投影再把它们送入骨干维度；正弦嵌入给出入口内的绝对时间线索，后续原生旋转位置编码再把音频放到跨模态共享时间轴上。1 s 示例因此约为 25 个、每个 \(d\) 维的音频词元，确切末帧数仍取决于边界处理方式。

#### 图像、文本与一帧音画如何汇合

同样的 1 s 音视频教学示例若按评测默认的 1 帧/秒采样，就只取 1 帧画面。图像块嵌入层用两层卷积、步幅 16 和 2，把每 32×32 像素区域变成一个视觉词元；输入分辨率未给出，帧内词元数记作 \(N_v\)，其具体整数取决于该分辨率。文本则用原语言模型的分词器变成 \(N_t\) 个、维度为 \(d\) 的词嵌入。三者经序列化后可概括为：全局前缀、时间戳 0.0 s、帧词元、对应音频词元、文本指令。

随后每个词元获得位置并进入统一骨干。视觉词元共享帧时间但带二维空间坐标，约 25 个音频词元沿 40 ms 节拍展开，文本使用顺序时间；前置缓冲器先做联合编码，后置语言模型部分再据此生成回答。音频以逐词元序列承载细粒度时间信息；一帧内双向注意力要求流式使用时先形成完整帧词元，因此因果性与低延迟流式接口之间还存在帧形成条件。

### 三阶段训练如何逐步解冻并从语音走向音视频

三阶段配方决定听觉能力如何从零建立，也决定哪些继承模块在何时参与更新；下面的流程概览对应预训练、中期训练和监督微调以及各阶段可训练模块。

![原论文 Figure 5：Overview of the three-stage training recipe of NEO-Omni.](/audio-research-portal/images/papers/2612.46057/figure-3-39617f980421d1eb.png)

*论文图 3：三阶段训练流程：语音文本预训练、一般音频与音视频中期训练、监督微调（原论文 Figure 5）。*

第一阶段以约 135,000,000 条自动语音识别（ASR）与自动语音翻译（AST）示例建立语音到文本的对齐，总时长约 320,000 小时，单条 ≤60 s，并混入约 3,000,000 条图像—文本、纯文本与视频—文本示例；此时只训练音频嵌入层与前置缓冲器。第二阶段先做一般音频理解，再扩展到音视频理解：前者训练音频嵌入层、词嵌入层、前置缓冲器与后置语言模型部分而冻结图像块嵌入层，后者以及第三阶段优化全部参数。

#### 数据规模与语料构成

一般音频中期训练有 4,500,000 条示例、约 18,000 小时，单条 ≤900 s；语音、环境声和音乐分别占 59%、18% 和 23%，描述生成、问答和分类任务占 50%、40% 和 10%。音视频中期训练有 380,000 条示例、约 16,000 小时、单条 ≤900 s，描述生成与问答占 10% 和 90%，视频最多 256 帧，并混入 130,000 条图像、视频或纯文本辅助示例。

监督微调用 1,441,656 条高质量音频与音视频示例，约 10,000 小时、单条 ≤900 s，并含 100,000 条图像—文本、纯文本与视频—文本辅助示例。三阶段合计约 80,810,000,000 个估计词元，分阶段约 61,070,000,000、14,950,000,000 和 4,780,000,000 个；附录统计 146,133,928 条示例，且每条示例只计一次，不因训练中重复采样而重复计数。

#### 优化设置与未披露项

优化使用 AdamW、余弦学习率衰减和 0.03（3%）的预热比例；第一阶段音频嵌入层与前置缓冲器的峰值学习率分别为 \(5\times10^{-4}\) 和 \(8\times10^{-5}\)，中期训练和监督微调统一为 \(5\times10^{-5}\)，权重衰减为 0.01。硬件为 4 个节点、每节点 8 块 80 GB GPU；GPU 型号、批大小、训练步数、随机种子、具体训练损失及总训练时长在原文中留待披露。

训练采用动态打包提高填充效率。音视频中期训练的视频帧上限按 128 帧占 80%、256 帧占 20% 混合，监督微调改为 128 帧占 25%、256 帧占 75%，以在时间覆盖和计算开销之间取舍。结构上，模型根据输入序列预测后续文本词元；推理评测以贪心解码生成文本，整个方法围绕文本输出训练，与生成式音频模型的反向采样相区分；具体损失形式原文尚未给出。

### 音频理解收益、音视频任务分化与语音识别短板

NEO-Omni 的定量结果分音频理解、音视频理解和自动语音识别三块；音频与音视频共 10 项基准，论文报告跨基准平均时对每个基准等权，各基准样本量保留在各自的单项分数中。模型规模一栏排除语音解码器参数，标有 † 的基线结果由论文作者复现。评测在给定完整序列后做贪心生成，默认音视频每秒 1 帧、最多 256 帧；这里的分数是问答、分类等基准指标，与 MOS 或神经听感代理评分属于不同指标族，原文也未给出置信区间与人工听测规模。

#### 音频理解主结果与规模对照

下面的主表保留音频理解场景的全部展示行，涵括模块化全模态模型、模块化音频模型与无独立编码器模型三组，四项指标均按原表数值呈现。

| Model | Size | MMAU | Audio understanding MMAU-Pro | Audio understanding MMAR | MMSU |
| --- | --- | --- | --- | --- | --- |
| Modular omni models |  |  |  |  |  |
| Nemotron 3 Nano Omni 30B-A3B [42] | 33B | 77.60 | 60.16† | 60.70 | 62.60 |
| Qwen3-Omni-30B-A3B [46] | 32B | 77.50 | 61.22 | 66.40 | 69.00 |
| MiniCPM-o 4.5 [8] | 9B | 76.90 | 39.65 | 55.75 | 60.96 |
| OmniVinci-9B [63] | 9B | 73.10 | 31.16† | 58.40 | 61.30† |
| Qwen2.5-Omni-7B [45] | 9B | 71.50 | 52.20 | 56.70 | 58.10 |
| Qwen2.5-Omni-3B [45] | 5B | 69.40 | 46.10 | 53.80 | 56.83 |
| Baichuan-Omni-1.5 [2] | 9B | 66.20 | 33.90 | 40.70 | 57.25 |
| Modular audio models |  |  |  |  |  |
| Kimi-Audio-7B [25] | 9B | 68.20 | 46.60 | 48.00 | 59.78 |
| MiMo-Audio-7B [35] | 8B | 74.90 | 53.35 | 63.60 | 61.70 |
| Step-Audio 2 mini [52] | 8B | 72.73 | 47.91 | 55.80 | 57.18 |
| Audio Flamingo 3 [19] | 8B | 73.30 | 51.70 | 58.50 | 61.40 |
| Encoder-free models |  |  |  |  |  |
| Gemma 4 12B Unified† [18] | 12B | 64.80 | 45.38 | 55.40 | 57.58 |
| CARD† [27] | 4B | 52.80 | 39.19 | 38.20 | 41.54 |
| NEO-Omni-2B (ours) | 2B | 73.40 | 52.08 | 52.80 | 54.38 |
| NEO-Omni-9B (ours) | 9B | 75.50 | 56.27 | 56.80 | 59.98 |

按表值，NEO-Omni-9B 的 MMAU、MMAU-Pro、MMAR 和 MMSU 分别为 75.50、56.27、56.80 和 59.98，均高于同组 Gemma 4 12B Unified 的 64.80、45.38、55.40 和 57.58；前两项差距为 10.70 和 10.89 分。NEO-Omni-2B 为 73.40、52.08、52.80 和 54.38，前两项超过 Gemma 4 12B Unified，后两项分别低 2.60 和 3.20 分，其优势限于前两项。

与模块化行比较，NEO-Omni-9B 四项都超过 Qwen2.5-Omni-7B，同时低于更大的 Qwen3-Omni-30B-A3B；例如 MMAU 为 75.50 对 77.50，MMAU-Pro 为 56.27 对 61.22。该行也低于 MiniCPM-o 4.5 的 MMAU 76.90，表明无独立编码器的收益主要见于同组比较，在所有强模块化模型面前尚未取得每列最高。

#### 音视频结果与九子集宏平均

音视频主结果包含 Daily-Omni、Video-Holmes、WorldSense、JointAVBench、OmniVideoBench 与 MER-UniBench；论文正文报告两规模均在这 6 项上超过 Gemma 4 12B Unified。其中 NEO-Omni-9B 在 Daily-Omni、JointAVBench、OmniVideoBench 分别领先 12.95、20.29 和 9.00 分，2B 在 Video-Holmes 和 JointAVBench 分别领先 11.81 和 14.93 分。相对 Qwen3-Omni-30B-A3B，9B 在 6 项中的 4 项胜出，6 项等权均分由 58.08 对 57.00，WorldSense 与 OmniVideoBench 两项低于对手；跨基准均值需要与逐项胜负一起看。

情感与多任务音视频理解用 MER-UniBench；原文按 9 个子集分别给出细粒度、基础情绪和情感分析指标，再用未加权平均汇总，下表列出两个规模的逐子集分数。

| Model | Fine (EW-F1) OV-MERD+ | MER23 | Basic emotion (hit rate) MER24 | Basic emotion (hit rate) MELD | Basic emotion (hit rate) IEMOCAP | Sentiment analysis (weighted F1) MOSI | Sentiment analysis (weighted F1) MOSEI | Sentiment analysis (weighted F1) SIMS | Sentiment analysis (weighted F1) SIMSv2 | Mean |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NEO-Omni-2B | 55.74 | 79.41 | 84.29 | 68.39 | 65.18 | 78.62 | 59.89 | 76.71 | 75.91 | 71.57 |
| NEO-Omni-9B | 56.93 | 75.10 | 79.72 | 56.27 | 62.80 | 80.43 | 81.35 | 84.76 | 80.99 | 73.15 |

9B 的 9 子集未加权均分为 73.15，2B 为 71.57，论文据此列二者为 MER 项第一和第二。逐子集互有胜负：2B 在 MER23、MER24、MELD 与 IEMOCAP 的命中率分别高 4.31、4.57、12.12 和 2.38 分，9B 在 MOSI、MOSEI、SIMS、SIMSv2 的加权 F1 上占优，其中 MOSEI 为 81.35 对 59.89。该均值是九个不同任务指标的等权宏平均；若改为合并全部样本计算微平均，或统计人群情绪的单一总体比例，会得到另一口径，阅读时需与本表区分。

#### 语音识别的代价与短板

语音识别构成同一模型的关键短板；下表给出 LibriSpeech、WenetSpeech 与 FLEURS 的测试结果，LibriSpeech 与 FLEURS 英语列用词错误率（WER，%），WenetSpeech 与 FLEURS 中文列用字错误率（CER，%），均为越低越好。

| Model | Size | LibriSpeech test-clean | LibriSpeech test-other | WenetSpeech test net | WenetSpeech test meeting | FLEURS Chinese test | FLEURS English test |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Modular omni models |  |  |  |  |  |  |  |
| Nemotron 3 Nano Omni 30B-A3B [42] | 33B | 1.6 | 3.0 | 126.3† | 165.4† | 142.9† | 3.4† |
| Qwen3-Omni-30B-A3B [46] | 32B | 1.2 | 2.5 | 5.0† | 6.5† | 5.4† | 2.7 |
| MiniCPM-o 4.5 [8] | 9B | 1.4 | 2.8 | 5.9 | 5.7 | 4.3† | 4.2† |
| Qwen2.5-Omni-7B [45] | 9B | 1.8 | 3.4 | 5.9 | 7.7 | 3.0 | 4.1 |
| Qwen2.5-Omni-3B [45] | 5B | 2.2 | 4.5 | 6.3 | 8.1 | 3.2 | 5.4 |
| Modular audio models |  |  |  |  |  |  |  |
| Kimi-Audio-7B [25] | 9B | 1.3 | 2.4 | 5.7† | 6.3† | 5.4† | 4.4 |
| MiMo-Audio-7B [35] | 8B | 3.5 | 16.8† | 58.8† | 11.2† | 17.9† | 4.8† |
| Step-Audio 2 mini [52] | 8B | 1.3 | 2.9 | 4.8 | 4.9 | 2.5 | 3.1 |
| Audio Flamingo 3 [19] | 8B | 1.6 | 3.1 | 46.2† | 78.7† | 28.3† | 4.8† |
| Encoder-free omni models |  |  |  |  |  |  |  |
| Gemma 4 12B Unified† [18] | 12B | 4.3 | 8.4 | 107.4 | 150.6 | 56.0 | 5.7 |
| NEO-Omni-2B (ours) | 2B | 6.1 | 17.0 | 30.8 | 34.1 | 41.9 | 21.4 |
| NEO-Omni-9B (ours) | 9B | 4.1 | 13.1 | 21.5 | 23.9 | 12.2 | 16.6 |

NEO-Omni-9B 在 3 个中文集上的 CER 为 21.5%、23.9% 和 12.2%，均低于 Gemma 4 12B Unified 的 107.4%、150.6% 和 56.0%；LibriSpeech test-clean 的 WER 为 4.1%，也略优于其 4.3%。它在 test-other 为 13.1%，高于 8.4%；FLEURS 英语为 16.6%，高于 5.7%，2B 的 3 个英语集也全部高于 Gemma 4。

与表中低错误率模块化行相比，Qwen3-Omni-30B-A3B 的对应 6 项为 1.2%、2.5%、5.0%、6.5%、5.4% 和 2.7%，Step-Audio 2 mini 的中文相关列也低至 2.5%，说明无编码器模型在语音识别上仍有明显差距。Nemotron 3 Nano Omni 30B-A3B 在中文集出现 142.9% 等极高值，提示模块化群体内部差异显著，实际比较需要按模型与语种逐格核对。

### 训练阶段、音频入口与视频采样消融各自能说明什么

消融分别处理三类问题：训练阶段改变数据与可训练范围，前置结构对照替换音频入口，测试时视频采样改变输入帧率与帧上限；每类对照各有变量，解读时按对应问题分开考察。

#### 训练阶段和音频入口对照

训练阶段比较使用固定的 9 项音频与音视频基准平均分；主结果采用 10 项基准平均，两处数值分别使用各自口径。下面的柱状图按 2B 与 9B 分别给出三个阶段。

![原论文 Figure 6：Performance across training stages.](/audio-research-portal/images/papers/2612.46057/figure-5-3b6ba9aab2cbb2e6.png)

*论文图 5：训练三阶段在固定 9 项音频与音视频基准上的平均分：2B 与 9B 两规模（原论文 Figure 6）。*

2B 三阶段平均分为 23.11、51.85、55.36，阶段 2 增加 28.74 分，阶段 3 再增 3.51 分；9B 为 34.02、55.01、58.21，对应阶段 2 增加 20.99 分、阶段 3 再增 3.20 分。两规模的最大阶段增益均出现在阶段 2；由于每一阶段同时改变示例构成和可训练模块，这些分数呈现训练配方的联合效果，单一数据集或解冻动作的独立贡献需在控制其他因素后判断。

音频入口对照从 NEO-ov-2B 出发，把原生前置缓冲器与一个从头初始化的 Whisper large-v3 编码器架构加投影层方案比较；下面的柱状图给出三项基准得分。

![原论文 Figure 7：Native pre-buffer vs. audio encoder.](/audio-research-portal/images/papers/2612.46057/figure-4-e24bbed9266f4b1e.png)

*论文图 4：从 NEO-ov-2B 出发，原生前置缓冲器与从头初始化音频编码器方案的三项得分对照（原论文 Figure 7）。*

浅色柱的编码器方案在 MMAU、Daily-Omni、WorldSense 分别为 68.70、61.40 和 41.08，深色的原生前置缓冲器为 73.40、70.68 和 45.62，分别高 4.70、9.28 和 4.54 分。该对照仅到 2B 规模，且编码器与投影层都随机初始化，直接回答此设置下两种入口的相对表现；使用现成预训练 Whisper 权重时的结果需另行实验。

#### 测试时视频采样

测试时视频采样表在 Daily-Omni、WorldSense 和 JointAVBench 上改变帧率与最大帧数；记号“0.5/128” 表示每秒 0.5 帧且最多 128 帧，默认设置是每秒 1 帧、最多 256 帧，表中数值为准确率（%）。

| Model | 0.5/128 | Daily-Omni 1/256 | Daily-Omni 2/256 | 2/512 | 0.5/128 | WorldSense 1/256 | WorldSense 2/256 | 2/512 | 0.5/128 | JointAVBench 1/256 | JointAVBench 2/256 | 2/512 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| NEO-Omni-2B | 67.34 | 70.68 | 72.01 | 72.01 | 44.29 | 45.62 | 45.90 | 45.90 | 55.94 | 56.89 | 57.20 | 56.82 |
| NEO-Omni-9B | 70.68 | 73.18 | 73.68 | 73.68 | 45.59 | 45.68 | 45.46 | 45.90 | 61.20 | 62.25 | 62.67 | 62.32 |

把默认设置降为 0.5 帧/秒、最多 128 帧，会让 2B 与 9B 的三项准确率全部下降，例如 9B 的 Daily-Omni 从 73.18% 降到 70.68%。把帧率从 1 提高到 2 而保持 256 帧上限时，2B 在 Daily-Omni、WorldSense 和 JointAVBench 分别提高 1.33、0.28 和 0.31 个百分点，论文汇总为平均提高 0.65 个百分点；9B 分别变化 0.50、−0.22 和 0.42 个百分点，平均提高 0.23 个百分点，其中 WorldSense 反降。保持 2 帧/秒并把上限升至 512 帧后，结果随模型与基准而异：2B 三项为持平、持平、下降 0.38 个百分点，9B 为持平、上升 0.44、下降 0.35 个百分点。更多帧伴随更长序列，其收益取决于任务，计算代价原文未量化。

### 证据边界、复现空缺与部署前提

#### 证据能支持到哪一步

NEO-Omni 的最强证据是：在统一无独立编码器骨干下，9B 音频理解主表 4 项均高于同组 Gemma，音视频 6 项与 2B 一起超过它，并且部分任务上追近甚至超过更强的模块化模型；2B 也在多个音频与全部 6 个音视频基准上超过 Gemma。证据边界同样清楚：NEO-Omni-9B 在音频主表部分列低于领先模块化模型，音视频在 WorldSense、OmniVideoBench 等项低于更大或模块化模型，ASR 与最强低错误率系统仍有明显差距。

论文还报告能力迁移代价：与同规模 NEO-ov 相比，两个 NEO-Omni 在 4 项视觉基准上都更低；9B 的 GSM8K 与 GPQA-Diamond 也低于 NEO-ov-9B，2B 在这两项则略高。这里的比较来自不同任务表，说明加入音频训练后视觉与文本能力需要重新权衡，部署时是否接受这种交换取决于目标场景，阅读时也要结合音频平均分与单项任务判断。

#### 统计、复现和部署前提

统计上，原文以基准点估计报告结果，置信区间、重复训练随机种子与显著性检验留待补充；MER 的均值是 9 子集等权宏平均，其他跨基准平均也按基准等权。因而小差距在现有材料下需要谨慎解读，子集结构与样本构成也会影响结论。原文未报告人工听测、MOS 或 UTMOS、DNSMOS 等神经听感代理评分，因为其实验任务是理解、问答与识别，与主观音质比较属于不同评测目标。

复现信息仍有缺口：损失函数、批大小、训练步数、随机种子、总训练耗时和 GPU 型号留待披露；推理侧给出贪心解码，其中音频与音视频基准的重复惩罚为 1.0，ASR 为 1.05，音视频默认每秒 1 帧且最多 256 帧。RTF、TTFA、显存、吞吐、流式缓存与前瞻窗口及温度设置同样未给出，需要按原文留白处理。

工程可用性需要单独核实。论文给出项目网站链接，所给材料尚未确认代码仓库、模型权重或训练数据的开放状态，也未说明系统是否可直接运行；该链接只能证明论文提到该网站，可用性判断需等待作者资源的明确归属与状态。若后续复现，应先核对入口采样率、卷积步幅、三维位置索引、分阶段冻结范围以及评测帧率与最大帧数，再判断新环境中的结果是否与本文同口径。

因此，这项工作的可靠结论是提供了一条可训练的无独立编码器全模态路线，在多项音频与音视频理解上缩小了与模块化系统的差距；它在强噪声、实时流式、低延迟与所有语种识别上的表现仍需验证，视觉与文本能力保留幅度也需结合迁移代价评估。工程选型应把这些未验证范围与已量化的入口和采样代价一起考虑。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频重采样至 16 kHz，提取 128 维对数梅尔特征，窗长 25 ms、步长 10 ms；三层卷积后约 25 Hz，即每 40 ms 一个音频词元。输入按不超过 1 s 分段并附时间戳；音视频默认 1 帧/秒、最多 256 帧，测试最高考察 2 帧/秒、最多 512 帧。原文未披露音频码率、前瞻延迟或 RTF。
- **训练与评测数据**：训练混合含 LibriSpeech、WenetSpeech、GigaST、CoVoST、Clotho-AQA、AudioCaps、MusicQA、FineVideo、AVQA、MUSIC-AVQA 等；第一阶段约 135,000,000 条 ASR/AST、320,000 小时、≤60 s，第二阶段 4,500,000 条一般音频加 380,000 条音视频、单条 ≤900 s，第三阶段 1,441,656 条，三阶段约 80,810,000,000 个词元。评测含 MMAU、MMAU-Pro、MMAR、MMSU、Daily-Omni、Video-Holmes、WorldSense、JointAVBench、OmniVideoBench、MER-UniBench、LibriSpeech、WenetSpeech、FLEURS，其中识别评测覆盖中文与英语测试集。
- **算力与训练耗时**：训练使用 4 个节点、每节点 8 块 80 GB GPU，合计 32 块，优化器为 AdamW；原文未披露 GPU 具体型号、训练步数、总耗时或单条时延。推理硬件与显存占用也未报告。
- **核心超参数与配置**：AdamW；余弦学习率衰减，预热比例 0.03（3%），权重衰减 0.01；第一阶段音频嵌入层峰值学习率 \(5\times10^{-4}\)、前置缓冲器 \(8\times10^{-5}\)，中期训练与监督微调为 \(5\times10^{-5}\)。2B 与 9B 的统一维度分别为 2,048 与 4,096，前置缓冲器层数为 12 与 6，时间、高度、宽度方向基础频率为 \(10^6\)、\(10^4\)、\(10^4\)。原文未披露批大小、训练步数、温度或损失权重。
- **推理速度与部署开销**：论文未报告推理显存、RTF、TTFA、延迟或吞吐；评测为贪心解码，音频与音视频任务重复惩罚为 1.0，ASR 为 1.05，音视频默认每秒 1 帧且最多 256 帧。可确认的规模为 NEO-Omni-2B 与 NEO-Omni-9B，表内规模排除语音解码器参数；可训练参数量数值未披露。
- **开源产物与协议状态**：论文列出项目网站 <https://beierlab.github.io/NEO-Omni>；所给材料未说明代码仓库、模型权重、训练数据或演示是否由作者开放，也没有 README 内容可供确认，因此代码是否开源、权重是否可下载、系统是否可直接运行三件事均未获证实。
- **附录与补充材料要点**：附录给出音频嵌入层三层卷积均为 3×3 核、填充 1、480 通道，步幅依次为 \((2,2)\)、\((2,2)\)、\((2,1)\)，展平后 7,680 维经第一投影层到 1,280 维；还补充三阶段示例与词元统计、最大帧数混合策略、评测使用 Qwen2.5-7B-Instruct 作为 MER-UniBench 评判模型，以及按子集拆分结果。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.46057v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：在 10 个音频及音视频理解基准上，NEO-Omni-9B 相对更大的 Gemma 4 12B Unified 平均高 9.58 分，2B 也在 8 项胜出，体现 encoder-free 架构跨规模竞争力。

- 核心优势：将轻量音频与图像嵌入、音视频时间交错、三维 Native RoPE 及分阶段解冻整合进共享骨干，方法链条与实现细节较完整。

- 核心优势：在 2B 整体方案对照中，保留原生 pre-buffer 比采用随机初始化 Whisper 编码器结构与投影层在 MMAU、Daily-Omni、WorldSense 分别高 4.70、9.28、4.54 分。

- 主要短板：缺少仅改变音视频交错顺序、移除 h/w 位置编码或改变 t 时间分辨率的独立消融，三阶段同时改变数据与可训练模块，组件贡献难以归因。

- 主要短板：英文 ASR 明显落后：LibriSpeech test-other 的 WER 为 13.1% 而 Gemma 为 8.4%，FLEURS 英文为 16.6% 而 Gemma 为 5.7%；WorldSense 和 OmniVideoBench 也分别落后 Qwen3-Omni-30B-A3B 的 54.00 与 43.90。

- 主要短板：MER-UniBench 使用 Qwen2.5-7B-Instruct 裁判但未报告人工一致性核验，整体也缺重复运行方差或置信区间，情绪与感知优势的稳健性证据不足。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
