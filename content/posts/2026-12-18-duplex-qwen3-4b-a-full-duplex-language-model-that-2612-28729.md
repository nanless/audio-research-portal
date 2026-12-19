---
title: "Duplex-Qwen3-4B: A Full-Duplex Language Model That Listens While It Speaks"
date: 2026-12-18
draft: false
tags: [轮次切换, SFT, 流式处理, 数据集, 模型权重]
categories: [论文速递]
description: "在 80 ms 帧时钟上把说话时机与说话内容拆成两类输出，并用只依赖已听内容的时间线训练，可让单个 4B 模型充当双面通话者，但现有证据只到文本级合成自博弈。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28729"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Duplex-Qwen3-4B：在 80 ms 帧时钟上分开预测说话时机与词片段"
paper_digest_original_title: "Duplex-Qwen3-4B: A Full-Duplex Language Model That Listens While It Speaks"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28729v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28729v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28729v1.pdf"
paper_digest_version_manifest_sha256: "efb529d08b988f8f2b380b45b9304bc30815f8b29d2ae22655abab632daba911"
paper_digest_primary_task: "轮次切换"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.model-weights","label":"模型权重"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "在 80 ms 帧时钟上把说话时机与说话内容拆成两类输出，并用只依赖已听内容的时间线训练，可让单个 4B 模型充当双面通话者，但现有证据只到文本级合成自博弈。"
paper_digest_reader_sections: [{"heading":"轮流说话范式漏掉同时听与说的时间决策","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"在 80 ms 帧时钟上把时间与词片段拆开预测","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结底座上增加 LoRA 适配、双通道嵌入与三类输出头","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"用只依赖已听内容的合成会话和帧数据训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"开口探测、自博弈与验证指标显示时间控制成形","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"碰撞退让、角色差异与失效案例划定能力边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"释放物的使用条件、合成评测边界与未验证语音部署","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Aradhye Agarwal"}]
paper_digest_abstract_sha256: "b229a88c52de37a5854b16519a93cef2b17fc6a328b4b38fbb98b83e5b6c1c25"
paper_digest_sidecars: {"citation.bib":{"sha256":"9d06e5e81a046ff32b1b96be630b8882a690973679efeba586f9abd7c5071a53","url":"/audio-research-portal/client/papers/2026-12-18/2612-28729/citation.bib"},"citation.json":{"sha256":"5bbd5f380ad64c029be980ebf455cbf6eb25d6446451c8b6f455be6ea5b6771e","url":"/audio-research-portal/client/papers/2026-12-18/2612-28729/citation.json"},"citation.ris":{"sha256":"ec0b2ebfb894b0eb5f8e73e5f48964dc69925e59287c91e5a1c082e8c8c6a1bd","url":"/audio-research-portal/client/papers/2026-12-18/2612-28729/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fc60fdb81bcc440b3895c8355c8c2ba8f41e3e8c2e6066033e6067efab048684","url":"/audio-research-portal/client/papers/2026-12-18/2612-28729/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "2ed7cea1173007f8632acd240a42fbb8354ee57e8c3c2d2cc08f3903f3d47dff"
paper_digest_api_reader_plan_sha256: "4c37d8088c56924889b6c3b193140c76739d5d797aa5371d6f095175f4405d03"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a70a24bcfc27df6d9f27bb35a2acc457b5cabe82e5e80721e1a67aa47f94fc8c"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7a14ce8c81be17157a6470962b9062203ef4eea68f6c62b3c51209dec4ec36e8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d1a32125c3b7872c1640e7d3af67d3dc1589fe2f0824a1127862d29a5edbe571"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "92e22d1dbb7f1d4c02b712c8025b03f0dfc21c568648978b7adbd53324fec623"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Duplex-Qwen3-4B：在 80 ms 帧时钟上分开预测说话时机与词片段

> 英文题目：*[Duplex-Qwen3-4B: A Full-Duplex Language Model That Listens While It Speaks](https://arxiv.org/abs/2612.28729v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[模型权重](/audio-research-portal/papers/?concept=artifact.model-weights)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.0/10 | 技术严谨 6.3/10 | 实验充分 6.2/10 | 清晰度 5.8/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 7.7/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Aradhye Agarwal：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 传统语音助手按“语音活动检测—转写—语言模型回复—语音合成”的轮次链运行，难以在对方说话时插话、给出反馈词或在被打断后停止。直接建模连续音频的全双工系统还会把“何时开口、等待、停止或让出话轮”与声学、韵律上的“怎样发声”耦合在一起。本文先隔离时序问题，把对话表示为 80 ms 一帧上的两个词元流：每帧读入对方一个词元，并产生自己的一个词元，内容可以是词片段或静默标记。

**核心思路与方法架构：** 模型基于冻结的 Qwen3-4B-Instruct-2507，训练低秩适配（LoRA）、一份用于对方输入的可训练词元嵌入表、3 个特殊输入向量、用户静默向量以及三路类型头，共 521 M 个可训练参数，约为冻结基础模型的 13%。每帧输入把对方词元向量与模型上一输出向量相加；类型头先判断 `PAD`、`EPAD` 或 WORD，冻结且共享的词表头只在 WORD 帧选择具体词。`EPAD` 预告下一帧将出现一个词，推理时强制执行“‘`EPAD` 后必须是词、词不能直接跟随 `PAD` 或 `START`”的语法。数据由 397 个轮次案例扩写为 4,237 段、共 65.8 h 的合成会话，经文本到语音合成（TTS）、语音识别（ASR）检查和强制对齐获得逐词时间，并另加 1,000 个合成碰撞；脚本必须保证模型行为不依赖尚未听到的词。每段会话分别以助手和用户为输出角色导出，两个副本因此可使用同一检查点进行自对弈。

**关键实验与核心代价：** 在 209 条留出记录上的教师强制评估中，与同一表 Step 0 基线（基础模型、新部件刚初始化）相比，双角色合并的内容困惑度由 33.0 降至 4.30，Word-piece ACC 由 40.7% 升至 62.8%，最终 `PAD` 与词帧召回分别为 97.4% 和 94.9%；但要求精确命中开口前一帧的 `EPAD` 召回为 43.8%。在 88 个助手角色和 87 个用户角色的留出开头提示上，要求先说的模型分别在 1 s 内发声的比例为 100% 和 98.9%，要求等待的两组在首个 1 s 内均为 0%；后两组在 8 s 内仍可能发声，因此“从不发声”只适用于首个 1 s。80 个留出会话的自对弈中，双方均收到开场提示时 80/80 按提示开场；均无提示时产生 14 次碰撞，12 次收束到单一说话者，9 次含口头退让，碰撞重叠时长中位数为 0.48 s，接近训练碰撞的 0.56 s。模型在约 14% 的自对弈重叠后出现退让短语，高于训练会话中的 1%–3%，说明它比训练数据更容易让出话轮。

**适用边界与深读导览：** 发布模型只读写带时间的文本词元，不接收或输出声音，也尚未测量 80 ms 帧内的实际前向时延。语音识别加语音合成的串联方案，以及语音编码器输入加音频解码器输出的原生方案，均只有架构说明而未在本文评估。所有评估来自同一合成管线或同一检查点自对弈，同源用户副本可能掩盖真人会暴露的错误；知识、指令遵循和事实正确性也未在轮次案例外系统衡量。深读时应重点核对类型头与冻结词表头的分工、仅依赖过去的数据约束、消融中混杂的三个变化因素，以及每 80 ms 执行一次 4B 模型前向在真实语音链路中的可行性。

## 🔗 开源与复现资源

- 模型相关资源：<https://huggingface.co/aradhye/duplex-qwen3-4b> — 链接可访问（HTTP 200）；含权重文件（.pt/.safetensors），许可证：apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 轮流说话范式漏掉同时听与说的时间决策

轮流式语音助手通常先用语音活动检测判断用户停下，再做自动语音识别，交给大语言模型写答复，最后由语音合成播报。这一顺序使系统只能在对方说完后行动，在对方尚未收尾时保持按轮次处理，从而错过插话、附和或在被打断后立即停住的机会。原文用 Switchboard-1 的实测提醒读者：换话起点有 34% 发生在重叠中，换话间隙中位数 130 ms，句内停顿中位数 480 ms；把一切停顿都当作轮次结束，会错过人对话里大量真实线索。

人的对话还需要区分“先说还是先等”“对方停顿是句子未完还是已说完”“何时停止并让出话轮”。原文把对方词结束后的响应延迟中位数记为 220 ms，并记录每分钟 3.9 次附和式应答。若把静音 PAD、预告 EPAD 和普通单词放进同一个词表分布，训练时约 86% 的帧是静音或预告，单分布会让词表梯度主要受静音帧支配，也会干扰冻结词表输出头。因此要把何时说话与说什么拆开，分别建模。

Duplex-Qwen3-4B 选择最窄的接口：输入输出都是带时间的文本词元流，波形层面的声学由外部模块承担。它继承了指令微调大语言模型的知识与提示跟随能力，并让词元流与 80 ms 时钟对齐。好处是时序问题可在文本级被精确生成、检查与自博弈；代价是它接收的只有已经到达的词元，音高、呼吸、笑声或第一个音节属于该接口之外的信息，对方单词结束后 40–200 ms 才有对应词元到达。要成为完整语音到语音系统，前后还必须接语音编码、识别或合成模块。

### 在 80 ms 帧时钟上把时间与词片段拆开预测

#### 两通道共用 80 ms 时钟

方法以固定的 80 ms 帧为基本单位。每一帧，模型从对方通道读入一个词元，同时写出自己的一个词元；这 2 个方向共享同一时钟，因此模型在自己说话的帧里也能继续接收对方的话。下面用示意时间线（对方说“Is it far?”，模型答“No, it’s close.”）说明输入、静音与预告词元怎样排列。

![原论文 Figure 2：Two token channels on one clock.](/audio-research-portal/images/papers/2612.28729/figure-2-a60b126e2a150c25.png)

*论文图 2：80 ms 时钟上的双词元通道与 PAD、EPAD、词片段输出（原论文 Figure 2）。*

时间线上，后续单词会把自身的词元放到各自帧；没有新词的帧以静音占位。模型输出有 3 种：静音词元 PAD、下一帧将开始一个单词的预告词元 EPAD，以及词表里的词片段。图中 EPAD 已在实际单词前占一帧，说明“开始说话” 与“说出哪个词” 是两步决策。

#### 相加嵌入、分头解码与一秒钟走查

帧 \(t\) 的输入嵌入由两条通道相加得到：\(e_t=U[x_t]+A[y_{t-1}]\)。其中 \(x_t\) 是对方通道当前词元，\(y_{t-1}\) 是模型上一帧自己的输出；普通词片段的向量由冻结嵌入表 \(E\) 提供，PAD、EPAD 与起始帧占位 START 则由 3 个可训练特殊向量提供。对方词元使用可训练的 \(U\)，它是 \(E\) 的副本，这样两条通道中的同一词形各自使用独立向量；没有新对方词时使用单独的用户静音向量。相加得到 2,560 维输入，而起始特殊向量可设为零，使起始帧只显式带入自身起始标记与静音向量。

隐藏状态 \(h_t\) 同时送进新增的三分类类型头和底座冻结的词表输出头。类型头给出 PAD、EPAD、WORD 3 类的概率；只有 WORD 类才把该概率乘以冻结词表头的归一化指数概率，得到具体词片段概率。训练损失逐帧等权，词表交叉熵只在 WORD 帧计算，所以长静音下词表输出头无需反复更新，最长 3,000 帧的序列也更省内存。推理时采用同一语法约束：WORD 之前一格为 EPAD 或前一 WORD，EPAD 之后一格为 WORD；PAD 或 START 后的下一帧仍由类型头决定。

取一个被提示“先开口” 的 1 s 开头作为具体样本。80 ms 帧长使 1 s 等于 12.5 个帧间隔；下面按覆盖该 1 s 的 13 个帧起点（0–0.96 s）观察，末帧跨度到 1.04 s。系统提示先作为普通前缀进入模型，具体词元数原文未披露；从起始帧（索引 0）开始，对方通道填用户静音向量，模型通道填 START，相加为 2,560 维 \(e_0\)。

每帧经 36 层冻结 Qwen3-4B 主干与 LoRA（低秩适配）适配器后得到 2,560 维 \(h_t\)。类型头输出 3 个对数几率，词表输出头在需要时输出 151,936 维对数几率。原文实测中位首个词出现在 0.24 s，即索引 3 的帧：之前 2 帧可先输出静音，前一帧决定 EPAD，真正说词的帧才选择 WORD 与首个词片段；该整数词元经采样后在下一帧作为自己的上一输出，由冻结 \(E\) 或特殊向量回灌。其余帧继续用键值缓存向前计算，词元流在每帧即时送往下一模块。

### 冻结底座上增加 LoRA 适配、双通道嵌入与三类输出头

底座取 Qwen3-4B-Instruct-2507，共 36 层，参数保持冻结；训练只在 7 个投影矩阵加 LoRA 适配器，低秩取 64、缩放系数取 128、丢弃率 0.05。新增的还有对方词元嵌入表 \(U\)、PAD/EPAD/START 三个自身特殊向量、用户静音向量与三分类类型头。关闭 LoRA 且只喂提示词时，模型退回原来的底座大语言模型。结构把冻结项与可训练项分开标出，下面先看边界。

![原论文 Figure 3：Architecture. The base LLM, its embedding table and its tied vocabulary head stay frozen.](/audio-research-portal/images/papers/2612.28729/figure-3-0e814c95794c4c35.png)

*论文图 3：冻结 Qwen3-4B 加 LoRA、用户嵌入表与三分类类型头的结构（原论文 Figure 3）。*

结构里，对方词元先过 \(U\)，自身上一词元过冻结嵌入（3 个特殊词除外），二者相加后进入主干；主干右侧分到类型头与词表头。沿箭头看，类型头每帧都工作，而词表头只在 WORD 帧工作，这与前面把时间与内容拆开的动机一致；输出词元随后回到下一帧的自身通道，形成闭环。

各增量的张量形状、初始化与学习率列在下表。读者可把表中的参数数理解为新增可训练项与单列的冻结底座；底座单独列为冻结项，而可训练列把 LoRA、嵌入副本、特殊向量、用户静音向量与类型头分别计数，这些列名与后文结果表的指标属于不同维度。

| Component | Shape | Parameters | Initialisation | Learning rate |
| --- | --- | --- | --- | --- |
| LoRA adapters (𝑟=64, 𝛼=128) | 7 × 36 matrices | 132.1 M | standard | 1 × 10−4 |
| User table 𝑈 | 151,936 × 2,560 | 389.0 M | copy of 𝐸 | 2 × 10−5 |
| Special inputs PAD, EPAD, START | 3 × 2,560 | 7.7 K | 0, 𝒩(0, 𝜎2 𝐸), 0 | 3 × 10−4 |
| User pad | 2,560 | 2.6 K | 0 | 3 × 10−4 |
| Type head 𝑊, 𝐛 | 3 × 2,560 + 3 | 7.7 K | 𝑊=0, 𝐛= log base rates | 3 × 10−4 |
| Frozen: Qwen3-4B-Instruct-2507, incl. tied 𝐸 |  | 4.0 B |  |  |

表内可训练部分合计为 521 M 参数，原文称约为 4.0 B 冻结底座的 13%。\(U\) 为 389.0 M，是表中最大的可训练项；LoRA 为 132.1 M。特殊输入、用户静音向量与类型头各自只有 7.7 K、2.6 K、7.7 K，却掌握起始、静音与 3 类输出；初始化也不同，PAD 与 START 置零，EPAD 按嵌入尺度随机，类型头权重置零、偏置按各类先验频率的对数设置。

### 用只依赖已听内容的合成会话和帧数据训练

#### 只依赖已听内容的时间线生成

训练对话由案例注册表和写入模型合成而成。注册表含 25 个家族、397 个案例与 23 种变形，覆盖话轮交换、打断、附和式应答、提示词规则等；代码抽取主案例、至多两个次案例、人物设定、主题与系统提示形式，并负责所有可计算的选择与精确延迟。写入模型只写系统提示和事件词句，给每次延迟一个范围或命名档位；不同提供方的判分模型按整条时间线判分，代码还检查格式、10 次延迟抽样、一致性、案例专属约束与文本规范。

关键防泄漏规则是：话虽由知晓全局的写入模型写，实际模型在任何时刻只依据已经听到的词行动。每个事件标出对下一步的期待，助手耐心值也预先设定：完整请求后 200–600 ms 回复，未说完的话等到 4–6 s 才追问。脚本若让用户在长于耐心的停顿后继续，就必须展示助手此前如何行动。导出到 80 ms 帧时，对方单词在说完后 40–200 ms 到达；若某个至少在起说前 0.25 s 已结束的用户词直到 EPAD 前一帧之后才到达，就推迟起说；修复后仍不符合要求的 13 条助手角色与 5 条用户角色记录被丢弃。

#### 语音检查、两种角色与训练配置

通过检查的脚本由 Qwen3-TTS-12 Hz-1.7B-Base 合成，声音从 LibriSpeech 克隆；Qwen3-ASR-1.7B 再识别，若与脚本不一致，或出现超过 1 s 的内部静音，则最多重合成 2 次。随后 Qwen3-ForcedAligner-0.6B 为每个词给出起止时间，代码再抽延迟、放到共同时钟并复检；对齐后音频即删除，只留文本与时间。最终 4,408 个脚本留下 4,237 个，占 96%；在 1 块 H200 GPU（图形处理器）上这一阶段约每小时处理 970 个脚本、产出 14 h 对话。

另加的 1,000 个碰撞各让双方在 0.24 s 内起说，起点与中段各 500 个，用 4 种收尾观察谁说下去，重叠时长中位 0.56 s。每段对话再分别按助手与用户作为输出声道导出，共得到 65.8 h 时间线；有明确开场者的对话中 85% 在系统提示末尾加“先说” 或“等待” 等 3 种措辞之一，原对话从中途开始、起始碰撞或双方在 0.5 s 内都起说的情形保持无开场行。帧数据集共有 10,456 条记录，按脚本划分得训练 10,247、验证 209。

训练从底座开始，只更新前述新增参数与 LoRA；底座以 bfloat16 运行，可训练参数为 float32。每步累计 26 段对话，训练两轮共 790 步，在 1 块 H200 GPU 上约 48 min。序列由系统提示加至多 3,000 帧（240 s）组成，少数更长记录被截断，最长一条有 3,701 帧；学习率按参数组分设，权重衰减为 0，预热 30 步，梯度范数裁剪为 1.0。

### 开口探测、自博弈与验证指标显示时间控制成形

#### 验证集指标与曲线

本节先看教师强制下的验证集，再看开口探测与自博弈。验证集有 209 条记录；结果表的“助手、用户、两角色” 指训练时输出声道的角色，三行来自同一训练流程。现有行为测试使用留出提示或模型生成对话，人工听测留待后续。用来对照的消融版本在同样 3,313 段对话的子集上、以同样两种角色训练，但不含开口提示行与合成碰撞；下面每次比较都同时说明这两个数据差异，比较结论按这组差异理解。

验证曲线把训练过程摊开；横轴是优化步，纵轴分别是逐帧损失、词帧识别率、下个词片段正确率与 EPAD 召回率。步数 0 时两个角色的损失为 1.11 与 1.26，已在子图纵轴上限之上，故从约 100 步处才开始可见。曲线由 209 条留出记录计算，虚线为训练损失；读图时应先看轴截断，再看各线末段是否趋平。

![原论文 Figure 6：Validation curves (teacher forcing, 209 held-out records).](/audio-research-portal/images/papers/2612.28729/figure-6-e5fbecb5517876ac.png)

*论文图 6：验证集逐帧损失、词帧识别、下词正确率与 EPAD 召回随优化步变化（原论文 Figure 6）。*

子图把训练损失与两个角色的验证损失放在一起，在可见的约 100–800 步里，橙色用户角色曲线都高于蓝色助手角色曲线，和用户话更不可预测的设定一致；灰色训练损失末段低于验证曲线，收敛优劣仍需结合数据差异理解。另一子图中，青色词帧识别率大致在 94%–97% 一带，蓝色下个词片段正确率从约 58% 升到 63% 左右，黄色 EPAD 召回从约 32% 升到 44% 左右且中途有波动；精确末值见下表。

下表给出最终步的验证损失、内容困惑度、词片段准确率、EPAD 召回以及两类词帧类型指标。困惑度是在已知该帧为单词的条件下计算词片段困惑度；“两角色” 合并行按原文报告值保留，与单角色行分别看待，其分母口径以原文报告为准。

|  | Loss | Content ppl | Word-piece acc. | EPAD recall | PAD acc. | Word-frame recall |
| --- | --- | --- | --- | --- | --- | --- |
| Step 0 (base model, new pieces at init) | 1.190 | 33.0 | 40.7% | 0.0% | 100% | 0.0% |
| Assistant role | 0.348 | 3.84 | 65.4% | 51.8% | – | – |
| User role | 0.420 | 4.74 | 60.4% | 37.4% | – | – |
| Both roles | 0.384 | 4.30 | 62.8% | 43.8% | 97.4% | 94.9% |

助手角色的损失 0.348、内容困惑度 3.84、词片段准确率 65.4% 与 EPAD 召回 51.8%，均好于用户角色的对应值 0.420、4.74、60.4% 与 37.4%；两角色合并为 0.384、4.30、62.8% 与 43.8%。单角色两行在 PAD 准确率和词帧召回两项写作“–”，合并行的 97.4% 与 94.9% 对应合并口径。步数 0 时损失 1.190、困惑度 33.0、词片段准确率 40.7%，而词帧与 EPAD 召回均为 0.0%；PAD 准确率虽为 100%，只反映几乎全判静音。EPAD 召回按精确帧计，早一帧或晚一帧即算漏，训练起说时间本身又有数帧波动；该指标主要反映精确落点，开口能力另由行为测试衡量。

#### 开口指令与小样本自博弈

开口探测给出 88 条留出的助手角色提示与 87 条用户角色提示。模型每得到一段 8 s 静音，记录 1 s、3 s、8 s 内是否已经说话；当提示要求先说时，模型在 1 s 内开口的比例为助手 100%、用户 98.9%，总体即 99–100%，首个词中位时间 0.24 s。要求等待时，助手与用户 1 s 内均为 0%，助手若在 8 s 内说话，中位时间拖到 4.80 s；无开场行时，助手 1 s 内 37.5%、用户 92.0%，与数据里通常用户先开一致。

不含开口行的消融版本即使读到行也很少照办：80 次中只有 49 次按指令；它要求先说时 1 s 内比例只有助手 27.3%、用户 66.7%，要求等待时则有 23.9%、60.9%。因此开口控制主要来自训练数据中的提示词条件，冻结底座本身对这些提示的响应有限；这些数字同时表明消融版本对同样 3 种提示的响应也不稳定，单行案例的适用范围有限。

自博弈把两个已训练拷贝放在一起，A 用助手系统提示、B 用用户角色提示；每方输出延迟 2 帧（160 ms）送给对方，跑 120 s。下表是 80 段留出对话的开局统计，比较双方都收到开场行、双方都未收到开场行两种设置，并把训练时碰撞的中位重叠列作参照；破折号表示该项不适用，与 0 区分。

| Opener line | Opened as told | Collisions | Settled to one speaker | With a spoken backoff | Median overlap |
| --- | --- | --- | --- | --- | --- |
| Given to both | 80 / 80 | 1 | – | – | – |
| Given to neither | – | 14 | 12 of 14 | 9 of 14 | 0.48 s |
| Training collisions (§3.5) |  |  |  |  | 0.56 s |

双方都收到行时，80 段中 80 次按指示开局，仅 1 次碰撞；该行其余格为破折号，保持原文留空；退让率与重叠时长以其他行的对应格为准。双方都未收到行时发生 14 次碰撞，其中 12 次最终归到一人说，9 次用了口头退让，重叠中位 0.48 s；训练碰撞的中位 0.56 s 只作为参照。这里的归并是事后观察到的会话收束结果，分母分别是 80 段、14 次碰撞与训练碰撞集合。

### 碰撞退让、角色差异与失效案例划定能力边界

#### 碰撞退让的触发依据

碰撞训练让停说时机跟随对方首词的可听见时点。双方若同时起说，数据要求想停的一方在可能听见对方首词之后再停；1,000 个碰撞用 4 种收尾覆盖谁先退、谁坚持、双方互让与沉默后重启。完整模型在约 70 min 的自博弈里说了 60 次退让短语，消融版本移除了碰撞训练，在 10 min、53 次重叠中记录到的退让短语为零；这给出碰撞训练与口头退让之间的机制联系，两组时长与重叠数各异，比例按各自分母比较。

下图是双方模型自行造成的一次中段碰撞：助手 A 与用户 B 先有重叠，随后 A 口头退让，B 坚持让 A 先说，A 才继续。它同时包含前面的附和式应答和后面的碰撞处理，适合把“听见、停住、让出、续说” 放回同一条时间轴看；灰色带标出双方同时说话的区间。

![原论文 Figure 8：A mid-conversation collision in self-play (case UI-16, 52–81 s).](/audio-research-portal/images/papers/2612.28729/figure-7-27668db21113be70.png)

*论文图 7：自博弈中段同时起说后以口头退让收束的时间线（原论文 Figure 8）。*

时间线前半，B 的“Okay. Right.” 只是附和，A 仍继续自己的长句，把这句话留在附和层面；约 65 s 后双方几乎同起，A 先输出“Sorry, go on.”，B 回答“No, no, it’s fine, you go first.”，A 在约 71 s 后继续原来的话题。这个收束对应训练碰撞中的坚持型结尾：坚持方只需说一次，退让方停住并让出话轮；该例在坚持方表态后结束碰撞。

#### 退让频率偏高与仍会失效的会话

退让短语在自博弈中出现的频率高于训练数据：原文统计约 14% 的自博弈重叠后接退让，而训练对话中是 1–3%。对 60 句逐句追溯，36 句发生在重叠后 3 s 内；14 句是在回答对方的退让，其中 13 句陷入同一礼貌循环；余下 10 句中 7 句仍有可见诱因，6 句对应略超出 3 s 窗口的重叠，1 句是在回答“我是不是打断你了”，另有 3 句的触发原因在可见时间线上留空。它说明模型学到了退让，也学到了重复确认，后者会把一次碰撞拖长。

失败案例划出边界。训练对话多在道别处结束；模型在道别后继续运行时，会沉默约 20 s 后重启话题、重复前面内容。一次长自博弈中双方互让 4 轮以上，拖了约 30 s；关于工具限制的规则被过度外推，连常识性电影年份也被拒绝。双方同时说话时还可能出现拼接乱词与整段重复。这些只作示例，发生率需另行统计；加之合成用户共享同一训练、真人听测还待开展，外部有效性仍受限制。

### 释放物的使用条件、合成评测边界与未验证语音部署

#### 合成数据与合成评测能说明什么

所有训练对话由模型写词、由语音合成与对齐给出时间，时序分布取自真实电话，语言与事件由脚本生成，克隆声音来自朗读语音。评估使用留出提示、验证集与同一检查点的双拷贝自博弈；人工听测以及以语音输入输出为对象的 Full-Duplex-Bench 等标准基准留待后续。两份拷贝共享训练，可能掩盖真人容易暴露的错误；训练事实由模型判分，事实核查需另行完成，知识面与一般指令跟随尚待时序案例之外的对标。

输入只含对方已经说完并延迟 40–200 ms 到达的词元，因此模型的反应起点在词元到达之后，第一个音节、停顿中的拖音或音高变化处在输入之外；音高、笑声、呼吸与重音信息缺失，升调“okay?” 与降调“okay.” 在该接口中同形。此外范围限于英语、一个 4B 规模、一次训练运行与 1 个随机种子；重复种子方差或置信区间留待后续报告。最长训练序列 240 s，超过者尚待测试。助手自家的 200–600 ms 回复与 4–6 s 未完成句等待属于设计选择；真人测量数据用于前述用户与停顿统计。道别后继续生成、重复循环、规则外推与重叠乱词仍待解决。

#### 释放物、部署路径与复现条件

论文声明释放权重、推理脚本与带词时间的时间线、帧数据；模型与脚本用 Apache 2.0，数据集用 CC BY 4.0。本次确认模型仓库当前可用，里面列出适配器目录、duplex.pt、config.json、metrics.jsonl 与 inference.py；底座 Qwen3-4B-Instruct-2507 需另行加载，该仓库提供模型核心，完整语音系统需另配前后端。2 个数据集仓库的当前可达性留待单独确认；音频在强制对齐后全部删除，发布内容为文本与时间。

为分清“模型权重” 与“新增参数”，下表列出 duplex.pt 的键、形状与作用。这里隐藏维度是 2,560，词表大小是 151,936；4B 底座权重与单独存放在适配器目录里的 LoRA 参数位于该文件之外。读表时可把向量维度与词表维度分开，参数形状用于表示张量结构，结果指标另见正文表格。

| Key | Shape | Role |
| --- | --- | --- |
| agent_special.weight | 3 × 𝑑 | PAD, EPAD, START on the model channel |
| user_table.weight | \|𝒱\| × 𝑑 | the other speaker’s tokens (𝑈) |
| user_pad | 𝑑 | input-channel frames with no new token |
| type_head.weight, type_head.bias | 3 × 𝑑, 3 | logits for PAD, EPAD, WORD, in that order |

前三行覆盖输出声道特殊向量、对方嵌入表与用户静音向量，末行是产生 PAD、EPAD、WORD 3 类概率的类型头权重和偏置；加上单独的 LoRA 适配器，构成全部可训练增量。复现时需要同时取得 duplex.pt、底座与适配器；若手头只有权重，则需按 inference.py 的逻辑自行重建每 80 ms 一帧、EPAD 语法与双拷贝 2 帧延迟的循环。

原文提出两条尚未实测的语音化路径。较简单的一条保持模型不变，前面接流式识别、后面接流式合成，EPAD 让合成器提前一帧准备；它保留时序能力，代价是音高与犹豫声从接口中消失，识别误差与合成延迟会进入回环。另一条把语音编码器的帧投影进对方嵌入槽 \(U\)，再让音频词元预测头以时间对齐文本为中间陈述逐帧预测音频；这需要训练编码器与音频解码器，原文尚未给出结果。两种方案均在已释放文本级检查点之外增加模块，需配套训练后运行。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：模型输入输出均为文本词元流，未直接处理波形或音频码本；时钟帧长 80 ms，即 12.5 Hz，每帧输入至多一个对方词元、输出至多一个自身词元。训练中单词在说完后 40–200 ms 到达，自博弈两拷贝间延迟 160 ms（2 帧）。原始采样率、码率、端到端时延、首个可听时刻（TTFA）、实时因子（RTF）原文未报告，且未释放对齐时音频。
- **训练与评测数据**：4,237 段合成双人对话，共 65.8 h，来自 397 个轮换案例、25 个家族，并加入 1,000 个合成碰撞；每段按助手与用户两种角色导出，帧数据共 10,456 条，训练与验证分别为 10,247 与 209 条。时序分布取自 Switchboard-1 的 2,437 段电话对话、258 h、3.1 M 词；验证集来自 88 个脚本。原始对齐音频未保留。
- **算力与训练耗时**：训练使用 1 块 H200 GPU，底座以 bfloat16 运行、可训练参数保持 float32；训练两轮共 790 个优化步，约 48 min。数据定时处理阶段在 1 块 H200 GPU 上约处理 970 个脚本每小时、得到约 14 h 对话每小时；原文未给推理阶段显存与硬件吞吐。
- **核心超参数与配置**：底座 Qwen3-4B-Instruct-2507；LoRA 的秩为 64、缩放系数为 128、丢弃率 0.05，覆盖 7 个投影；另训用户词元嵌入表、3 个特殊输入向量、用户静音向量与三分类类型头。学习率按适配器、用户表、新参数分别为 0.0001、0.00002、0.0003；批大小 26 段对话，最长 3,000 帧（240 s），权重衰减 0，预热 30 步，梯度范数裁剪 1.0。推理时类型温度 1、单词取贪心解码。
- **推理速度与部署开销**：每一 80 ms 帧做一次前向并缓存键值；模型为 Qwen3-4B-Instruct-2507 加 521 M 可训练参数，推理时单词只在 WORD 帧调用冻结的词表输出头。自博弈每方约 1,500 帧（2 min）。原文未报告端到端延迟、首个可听时刻 TTFA、实时因子 RTF、吞吐或显存；级联语音方案只提出识别加一次模型前向需落在 80 ms 帧内，未实测。
- **开源产物与协议状态**：论文声明释放权重、推理脚本与两个数据集：模型及推理脚本采用 Apache 2.0，数据集采用 CC BY 4.0。模型仓库当前可用，其说明列出适配器目录、duplex.pt、config.json、metrics.jsonl 与 inference.py；模型包含适配器和新增参数，底座需另行加载 Qwen3-4B-Instruct-2507。两个数据集仓库的当前可达性未单独确认；所有对齐音频均删除，只发布带词时间的文本与帧数据。
- **附录与补充材料要点**：附录列出开口提示词三种措辞及角色分布、用户角色提示词样例、25 个案例家族的示例与行为、时间线记录字段和帧记录字段；释放说明还给出保存文件及键名。正文结果未附人工听测或标准全双工基准测试。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.28729v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：用三路类型头与冻结共享词表头显式分离“何时说”和“说什么”，并以 EPAD 语法、过去依赖数据约束和教师强制时间线形成可检验的时序建模方案。

- 核心优势：在 209 条留出记录上内容困惑度由 33.0 降至 4.30、词片段准确率由 40.7% 升至 62.8%，80 个自对弈会话中有提示时 80/80 按提示开场；但 EPAD 精确前一帧召回仅 43.8%，不能宣称全指标最优。

- 核心优势：自动探测显示该 Hugging Face 仓库含代码、权重和数据文件，许可证为 apache-2.0；亦确认权重可访问且论文声明释放两个数据集，提供可复用文本时序骨干。

- 主要短板：唯一学习型消融同时改变开场提示行、合成碰撞和训练子集，且所有结果来自同源合成管线与同检查点自对弈，无法分离各因素净效应或外推到真人对话。

- 主要短板：发布模型只读写带时间文本，80 ms 帧内 4B 模型前向时延、RTF、语音前后端和打断反应时延均未实测，实时全双工语音能力尚未端到端验证。

- 主要短板：EPAD 精确命中词前一帧的召回仅 43.8% 且用户角色为 37.4%，等待提示到 8 秒仍分别有 26.1%/62.1% 发声，摘要中的“从不发声”不能扩展出首个 1 秒。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
