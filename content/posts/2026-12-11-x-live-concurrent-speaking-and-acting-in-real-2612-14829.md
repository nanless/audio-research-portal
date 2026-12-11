---
title: "X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents"
date: 2026-12-11
draft: false
tags: [全双工语音交互, 语音代理规划与工具使用, 工具增强与约束解码, 基准测试]
categories: [论文速递]
description: "针对长任务执行中对话中断与单流耦合问题，提出冻结共享主干加动作门控双分支并行生成话语与调用，在两个流式基准上以翻倍的轨迹成功率与更高自然度验证分支分离的价值，代价是确认式填充偏高与部分追问延迟略增。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.14829"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "边说话边做事的实时语音智能体双分支解法"
paper_digest_original_title: "X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.14829v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.14829v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.14829v1.pdf"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对长任务执行中对话中断与单流耦合问题，提出冻结共享主干加动作门控双分支并行生成话语与调用，在两个流式基准上以翻倍的轨迹成功率与更高自然度验证分支分离的价值，代价是确认式填充偏高与部分追问延迟略增。"
paper_digest_reader_sections: [{"heading":"边说话边做事的并发难题与已有路线的瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"X-Live 系统组成与连续交互时间线","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"动作门控双分支如何分离说话与做事","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练冻结边界与并行推理执行","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"双基准主结果与公平性核查","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"动作嵌入与分支深度的消融诊断","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与工程选型","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University"],"name":"Hengtao Wu"},{"affiliations":["MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Zhanxun Liu"},{"affiliations":["MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University"],"name":"Ningkai Wu"},{"affiliations":["MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Yifan Duan"},{"affiliations":["MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Xie Chen"}]
paper_digest_abstract_sha256: "10fb640d52cd5bc8d161d4058059d95372aee92a5aa79ea6fbbc163b3ddbbe60"
paper_digest_sidecars: {"citation.bib":{"sha256":"e0708473395d6cd991ed57f5d4bd6c2b76bbe5913baab9d7f282e33f3e2a9c7d","url":"/audio-research-portal/client/papers/2026-12-11/2612-14829/citation.bib"},"citation.json":{"sha256":"cb43c42a32f63fc81d9885d37dec1aedaeead19816fe8cb88c1e55c046aec5a2","url":"/audio-research-portal/client/papers/2026-12-11/2612-14829/citation.json"},"citation.ris":{"sha256":"530ffc092f263b9d16c37700060d52b1df7f6d5efab072b39419eaeddebedc6f","url":"/audio-research-portal/client/papers/2026-12-11/2612-14829/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ed59e0bf40f69000fd139550e837a10ab554b364f9fe1abb53629667dfe9253a","url":"/audio-research-portal/client/papers/2026-12-11/2612-14829/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5c751640d393014730a1b61af1bf2d967ffc617c2903198f859416d596930149"
paper_digest_api_reader_plan_sha256: "51276926eedf4b0abcd0129a245f1f4aa36c2328aee764d3b54216e131a88d3d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0c3ee603e6b7a9c89c6d3a88e934cf267e2b37d56621488c4f61518a24d2b67e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "359f35bc8addace5983149b4ff52846a8c8e4606bce84a577b05884c5e7901bb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "36e7ff29dd9dad0a4f64dbb55a208983d2e37a574fc9e964eb8f352dc682dcb2"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d866a8a78617da8b15034b2dd0592bc6d17ee8df6941099426995f0858518aec"
paper_digest_api_reader_resource_count: 5
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 边说话边做事的实时语音智能体双分支解法

> 英文题目：*[X-Live: Concurrent Speaking and Acting in Real-Time Voice Agents](https://arxiv.org/abs/2612.14829v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 8.1/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 6.5/10 | 影响力 7.1/10 | 开源 8.0/10 | 可复现 5.8/10 | 工程/实践 6.1/10


## 👥 作者与机构

- Hengtao Wu：MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University
- Zhanxun Liu：MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University；Shanghai Innovation Institute
- Ningkai Wu：MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University
- Yifan Duan：MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University；Shanghai Innovation Institute
- Xie Chen：MoE Key Lab of Artificial Intelligence, X-LANCE Lab, Shanghai Jiao Tong University；Shanghai Innovation Institute

## 📌 核心摘要

**问题与瓶颈：** 实时语音智能体正从纯对话转向在交互中为用户执行长时任务，要求在后台执行期间维持自然对话。已有前后端双智能体架构把复杂执行交给后端，但前端模型仍在单一生成流内同时处理说话与动作，导致相互干扰。当用户在后台执行期间继续追问、追加约束、检查或取消任务，以及进度与结果异步到达时，单流的生成顺序、停止条件与上下文组织难以同时兼顾对话连贯与任务控制。已有 Full-Duplex-Bench v3 等基准主要检验同步工具调用，未覆盖长时异步工作流。

**核心思路与方法架构：** X-Live 为全双工语音智能体系统，含流式语音组件、前端大语言模型、异步运行时与后端任务智能体。前端 X-Live Dual 冻结共享语义主干并只做一次预填充，轻量动作门控（Action Gate）从最后词元隐状态预测 5 类任务动作，按需启动工具分支。对话分支与工具分支在边界表示上注入共享动作嵌入后并行解码，对话经公开流送往语音合成（TTS），工具经隐藏边信道送往运行时校验与异步分发。对话从不等待任务结果，历史只追加最终对话、已验证工具调用与工具回执，后续任务事件再以工具消息追加。

**关键实验与核心代价：** 在 100 个 spoken 场景的 Full-Duplex-Bench v3 流式评测中，X-Live System（Dual）的 ToolSel 为 0.887，高于 GPT-Realtime 的 0.876，ArgAcc 为 0.680 与 GPT-Realtime 的 0.680 持平，Pass@1 为 0.600 与 GPT-Realtime 的 0.600 持平。在 100 个多轮 spoken 剧集的 AsyncVoiceBench 上，X-Live System（Dual）的 Pass@1 为 0.470，高于最强可比外部基线 Realtime-Venus-Audio 的 0.230，RespQual 为 0.471，Natural 为 0.618。去掉共享动作嵌入后，Full-Duplex-Bench v3 的 RespQual 从 0.680 降为 0.485，AsyncVoiceBench 的 FU-Ans 从 72.4% 降为 51.5%，而两基准 Pass@1 分别为 0.590 与 0.480 基本不变，说明任务成功与对话贴合发生分化。主代价是 Full-Duplex-Bench v3 的 Filler 为 93.5，虽低于 Base 的 98.9 但仍处高位，且双分支需额外 4,481,029 个参数并禁用前缀缓存与组块预填充，同机批化解码下完成延迟高于单流 Base。

**适用边界与深读导览：** 结论成立依赖相同的语音识别（ASR）、轮次检测、TTS、运行时与后端，以及 4 张改装后 48 GB 显存的 NVIDIA RTX 4090 GPU 上张量并行 4 的部署，未覆盖端到端语音模型、更大范围主干与多语言异步对话，AVB 仅为英语且监督微调（SFT）以中文为主。深读应紧扣同一动作条件下工具成功与对话贴合为何分化，核对动作嵌入对跨轮对齐的作用与分支深度在工具精度和对话自然度之间的权衡，以及流式评测与离线工具子集评测的口径差异。

## 🔗 开源与复现资源

- 代码相关资源：<https://hengtaowu.github.io/xlive> → <https://hengtaowu.github.io/xlive/> — 链接可访问（HTTP 200）

- 模型相关资源：<https://hengtaowu.github.io/xlive> → <https://hengtaowu.github.io/xlive/> — 链接可访问（HTTP 200）

- 数据相关资源：<https://hengtaowu.github.io/xlive> → <https://hengtaowu.github.io/xlive/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/pipecat-ai/smart-turn> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/breezeblue-ai/breeze-tts> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 边说话边做事的并发难题与已有路线的瓶颈

#### 从轮流应答到边说边做

实时语音交互正从轮流应答转向全双工并行收听与发声，用户不再满足于只聊天，还要求智能体在通话中代办长耗时任务，例如先让系统查找上海到西雅图的早班航班，随后继续追问行李要求或改期，系统必须在后台检索推进的同时保持自然对话。这种边说话边做事的并发需求把对话连贯性与任务正确性压在同一时间线上，等待中的闲聊、追加约束与结果到达都发生在同一段语音里，构成全文要解决的核心问题。

已有单核全双工方案把对话生成与任务控制放在同一自回归流中，虽然支持打断与同时听说，但遇到外部工具时陷入两难，等待任务完成会造成明显停顿，在回复流中穿插结构化调用又会延迟语音输出，并迫使模型在闲聊与任务语言之间频繁切换。这种共享单流的耦合使复杂任务难以与流畅对话兼得，输入是持续累积的对话与任务事件，输出既要是自然话语又要是可执行调用，任何一侧的等待或插队都会直接反映为可感知的停顿或错乱。

#### 从单流耦合到双路并行

近期前后端双智能体架构用轻量前端维持实时对话，并把复杂推理交给后端智能体，运行时负责协调任务状态，但前端仍在同一生成流中先后产生话语与工具调用。当用户在后台执行期间继续补充约束或打断查询进度，工具控制与结果播报会干扰正在进行的对话，破坏连贯与一致。为此需要在前端内部进一步把对话生成与结构化任务控制解耦，动作空间明确为无工具与委派、更新、查看、取消 4 种任务操作，评测也需从同步单次调用扩展到完整异步生命周期的联合检验。

原文提出的 X-Live 系统为此配对了双分支前端模型与异步运行时，前 44 层冻结共享语义主干只对当前上下文做一次预填充，动作门依据末尾标记隐状态预测当前任务动作，再以 2048 维动作嵌入在主干与分支边界做一次性注入。对话分支与工具分支在后 4 层各自使用独立适配参数与缓存并行解码，无工具时仅启动对话分支，有任务动作时双路并发，运行时负责校验分发、维护任务状态并协调结果交付，从而让话语播报不必等待后台完成。

在执行顺序上，对话分支生成自然话语后直接送往语音合成并逐块播放，工具分支经由隐藏通道把完整调用交运行时校验分发，后台任务在话语尚未播完时即可启动。后台通过只读任务事件回报进度、部分结果、完成、失败或澄清请求，运行时把最终话语与已校验调用合并为一条助手历史，再追加工具回执与后续事件，下一轮上下文只保留可见对话与确认任务状态，而门控标签与中间生成状态均不写入历史。

这种设计把评测从同步单次调用推向完整异步生命周期的联合检验，既要看操作选择与参数是否保住用户原意与修改约束，也要看等待闲聊、追加条件、乱序到达与结果播报是否自然连贯。异步语音基准为此把从任务请求经后台执行到结果交付的多轮过程视为单个片段，覆盖并行独立任务、条件递进、状态查看、选择性取消与失败重试等时序条件，从而区分只会产生单次有效调用与能在持续对话中可靠管理任务的差异。

### X-Live 系统组成与连续交互时间线

X-Live 由四部分组成，流式语音接口负责识别与合成，X-Live Dual 前端负责对话与任务控制，异步运行时管理任务生命周期，后端执行长任务，默认采用双分支前端以实现并发说话与做事，为看清从阻塞轮流到单核并行再到前后端分离最后到分支分离的演进，请先对照下图的四栏布局，重点比较听说关系、任务执行位置与对话工具是否共享同一生成流。

[![原论文 Figure 2：Evolution of voice agent architectures.](https://arxiv.org/html/2612.14829v1/X-Live-Intro.png)](https://arxiv.org/html/2612.14829v1/X-Live-Intro.png)

*论文图 2：从轮流到双分支的四类语音智能体架构演进与耦合点对比（原论文 Figure 2）。*

上图显示轮流式严格按听想说串行并带有等待间隙，单核全双工虽支持打断但任务能力受限且工具调用会阻塞语音流，前后端双智能体虽能异步执行后台任务但前端仍耦合对话与控制，只有最右侧在共享模型核心后分出对话分支与工具分支并连接后端智能体，接下来请看系统组成与连续时间线，关注用户语音如何经识别进入共享主干，动作门如何分流，以及后端状态如何与对话波形交错推进。

[![原论文 Figure 3：Overview of X-Live. Top: system architecture, including the action-gated dual-branch frontend LLM…](https://arxiv.org/html/2612.14829v1/X-Live-Arch.png)](https://arxiv.org/html/2612.14829v1/X-Live-Arch.png)

*论文图 3：包含语音接口前端双分支异步运行时与后端的系统组成及连续交互时间线（原论文 Figure 3）。*

系统上半部分中用户语音先经识别转文本并同时送入语义端点检测用于打断抢话，文本进入共享主干与动作门，对话分支产生自然话语送入语音合成，工具分支产生结构化调用经运行时校验后发往后端，后端可并行执行检索等工具，下半部分时间线展示了委派航班搜索后继续委派酒店搜索、更新为晚班、查看进度、取消酒店并交付结果的全过程，期间对话波形始终连续，后端状态在空闲与运行之间切换。

原文提供两种前端变体，X-Live Base 在单流中先后生成话语与调用，X-Live Dual 则用两个分支并行生成，两者共享相同的识别、端点检测、合成、运行时与后端执行器，部署均采用半精度与 4 卡张量并行，这种除前端生成组织方式外其余完全一致的对照，使得后续在两个基准上的差异可以归因于分支并行本身，而非语音组件或后端能力的不同。

### 动作门控双分支如何分离说话与做事

相对单流基线，双分支的实质增量是保留 48 层中的前 44 层作为冻结共享语义主干，只在最后 4 层为对话与工具各加一套轻量适配器，并用一个线性动作门与一张 5 行 2,048 维的动作嵌入表来协调，信号层面评测采用 16 kHz 单声道 16 位脉冲编码，推送以 20 ms 帧连续进行且不提示话语边界，请先看下图，重点观察一次编码、末标记门控、嵌入叠加与按需跳过工具分支的走向。

[![原论文 Figure 1：Overview of X-Live Dual.](https://arxiv.org/html/2612.14829v1/X-Live-Model.png)](https://arxiv.org/html/2612.14829v1/X-Live-Model.png)

*论文图 1：冻结主干一次编码后由动作门选择嵌入并按需启动工具分支的解码流程（原论文 Figure 1）。*

图中以预订巴黎航班为例，各词元经 1 至 44 层一次编码得到隐状态序列，仅末尾提示符的表示被送入动作门查表叠加，其余位置直接复制共享，判为无工具时跳过工具分支，否则双分支并发解码，门控计算目标是从当前上下文判断五选一动作，关键符号为上下文 \(C_{t}\)、末标记隐状态 \(h_{t}\)、层归一化与线性权重 \(W_{g}\) 和偏置 \(b_{g}\)，输出为动作概率分布。

\[p(a_{t}\mid C_{t})=\mathrm{softmax}(W_{g}\,\mathrm{LN}(h_{t})+b_{g}).\]

该式直觉是任务意图在生成前已线性可分，门只需读懂末标记的语义即可预判是否需要工具与需要哪种操作，若分布尖锐则路由明确，若均匀则不确定性高，下游直接决定嵌入选择与是否启动工具分支，错误路由会在后文运行时被部分包容，嵌入注入目标是把离散动作变为公共条件向量，符号 \(e_{a_{t}}\) 为查表得到的动作向量，\(\tilde{h}_{t}\) 为叠加后的末标记表示，其余标记保持不变且不写入历史。

\[\tilde{h}_{t}=h_{t}+e_{a_{t}}.\]

叠加的物理含义是一次性边界调制，只改变当前步的末标记而不污染历史，若嵌入为零则退化为无条件共享表示，若不同动作向量差异大则两分支起点明显分开，下游两分支从同一条件表示出发独立解码话语与调用且互不可见，可理解为联合分布分解为对话项与工具项的乘积，以 1 秒 16 kHz 语音为例，约 50 个 20 ms 帧转文本后经 44 层一次预填充，门控与叠加后在 45 至 48 层分叉，对话流向合成，工具经隐藏通道发往运行时，原文未披露识别帧移与合成采样率等细节。

### 两阶段训练冻结边界与并行推理执行

训练分两大阶段，先由 Qwen3-30B-A3B 混合指令模型经有监督微调与一轮组相对策略优化得到 X-Live Base，覆盖中英双语澄清、委派、更新、查看、取消与结果交付，再冻结主干先训动作门后联合训练分支适配器与动作嵌入，所有变体同数据同超参独立训练以保证可比，为理解单流串行与双分支并行的时间差异，请先对照下图三行色块，比较用户音频、助理音频与工具调用在时间格上的先后与重叠。

[![原论文 Figure 4：Temporal comparison of X-Live System with the Base and Dual configurations.](https://arxiv.org/html/2612.14829v1/Compare.svg)](https://arxiv.org/html/2612.14829v1/Compare.svg)

*论文图 4：单流串行先说后调与双分支说话做事并行的时间占用对比示意（原论文 Figure 4）。*

上图中单流配置先播四格助理语音后才在末两格发出工具调用，双分支配置则在用户音频结束后立即并行产生语音与调用，工具不再排在话语之后，门训练目标是在主干冻结下学会五分类，符号 \(C_{t}\) 为当前可见上下文，\(a_{t}^{\ast}\) 为来自有监督轨迹的真实动作标注，损失为负对数似然。

\[\mathcal{L}_{\mathrm{gate}}=-\log p(a_{t}^{\ast}\mid C_{t}),\]

该损失直觉是让门在生成前读懂是否需要工具与需要哪种操作，正确时损失趋零，错误时损失增大并只更新门参数，主干保持冻结以隔离门误差，分支训练目标是让对话与工具各自拟合目标序列，符号 \(\mathcal{L}_{\mathrm{dlg}}\) 为全样本对话交叉熵均值，\(\mathcal{L}_{\mathrm{tool}}\) 仅在需工具样本上计算并以指示函数屏蔽无工具轮次。

\[\mathcal{L}=\mathcal{L}_{\mathrm{dlg}}+\mathbf{1}[a_{t}^{\ast}\neq 0]\mathcal{L}_{\mathrm{tool}},\]

求和前各自按有效词元取平均可避免短工具序列被低估，梯度上对话适配器只收对话损失，工具适配器只收工具损失，选中嵌入则在工具轮同时收两路梯度，在无工具轮只收对话梯度，推理时共享预填充 44 层后取门的最大概率动作做硬路由，无工具只起对话分支，否则双分支复用前 44 层键值并分叉后 4 层，工具经校验异步派发而不等待语音播完，额外参数约 4,481,029 个，不足 30B 主干的 0.02%，固定请求上解析计算量增加 7.44%，每卡峰值显存 39.21 GiB 与单流 39.48 GiB 相当。

### 双基准主结果与公平性核查

评测覆盖两个互补基准，全双工第三版含 100 个语音场景，考察选工具、参数保真、单次全对率与回复质量，以及抢话、打断与填充词行为，异步语音基准含 100 个多轮片段与 29 种交互模板，共 456 条真实录音约 26 分 14 秒，考察操作级效果、参数终态、轨迹全对率、回复质量、自然度、有效追问应答率与中位延迟，其中工具与时间行为由轨迹确定性计算，质量与自然度由固定文本裁判评分，自然度只反映话语组织而不含音色韵律，另有 20 个片段的 6 人盲听作对照，前后端除前端外其余组件完全一致，外部基线保留原生语音与委派逻辑仅做接口适配。

主结果表在流式条件下对比闭源、开源与两种前端配置，需注意闭源与部分开源数值引自既有报告，其中两项离线工具子集成绩不可直接等同流式表现，重点观察双分支相对单流的变化，以及在开源组内的任务四指标与交互三指标位置，表头箭头表示越大越好或越小越好，填充率高低需结合确认策略理解。

| Type | Model | ToolSel↑ | ArgAcc↑ | RespQual↑ | Pass@1↑ | Take-turn↑ | Interrupt↓ | Filler↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Closed-source | GPT-Realtime (OpenAI, 2025) | 0.876 | 0.680 | 0.792 | 0.600 | 96.0 | 13.5 | 16.9 |
| Closed-source | Gemini Live 3.1 (Wu and Ding, 2026) | 0.817 | 0.588 | 0.718 | 0.540 | 78.0 | 19.2 | 31.7 |
| Closed-source | Cascaded (Lin et al., 2026a) | 0.803 | 0.562 | 0.600 | 0.450 | 100.0 | 33.0 | 26.9 |
| Closed-source | Grok (xAI, 2026) | 0.797 | 0.542 | 0.617 | 0.430 | 94.0 | 25.5 | 44.3 |
| Closed-source | Gemini Live 2.5 (Google, 2025) | 0.786 | 0.593 | 0.554 | 0.490 | 92.0 | 14.1 | 8.9 |
| Open-source | Gander (Orantqing et al., 2026) | 0.759 | 0.503 | 0.490 | 0.400 | 100.0 | 8.0 | 51.6 |
| Open-source | Ultravox v0.7 (Fixie AI, 2025) | 0.794 | 0.513 | 0.510 | 0.410 | 96.0 | 47.9 | 88.0 |
| Open-source | Realtime-Venus-Audio† (Ant Group, 2026) | 0.820 | 0.522 | – | 0.420 | – | – | – |
| Open-source | Realtime-Venus-Omni† (Ant Group, 2026) | 0.860 | 0.531 | – | 0.430 | – | – | – |
| Open-source | X-Live System (Base) | 0.854 | 0.593 | 0.540 | 0.520 | 100.0 | 8.0 | 98.9 |
| Open-source | X-Live System (Dual) | 0.887 | 0.680 | 0.680 | 0.600 | 100.0 | 7.0 | 93.5 |

表中 X-Live System Dual 配置取得工具选择 0.887、参数准确 0.680、单次全对 0.600 与回复质量 0.680，相对单流基线的 0.854、0.593、0.520 与 0.540 全面提升，其中参数与回复增益最大，在开源组已报告任务指标上均为最好，工具选择与参数、单次全对追平或超过最强闭源的 0.876、0.680 与 0.600，但回复质量仍低于该闭源的 0.792，交互侧抢话接管率 100.0 并列最高，不当打断率 7.0% 为已报告行中最低，填充率 93.5% 仍处高位，原文解释为收到请求即先口头确认，该类无结果话语被计为填充，体现及时确认与简洁的权衡。

异步基准表检验长时后台执行中的持续对话能力，工具正确只看沙箱实际生效效果，单次全对要求所有操作与参数一次全对且不以话语质量否决，回复质量关注关键轮应答与结果交付是否忠实有据，自然度按轮评分，跟进指标只统计预先标注的有效追问并排除要求沉默的轮次，阅读时应把轨迹成功与对话体验分开比较。

| Model | ToolSel↑ | ArgAcc↑ | Pass@1↑ | RespQual↑ | Natural↑ | FU-Ans↑ | FU-Lat↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Gander (Orantqing et al., 2026) | 0.360 | 0.327 | 0.180 | 0.189 | 0.274 | 34.9 | 4.55 |
| Venus-Audio (Ant Group, 2026) | 0.649 | 0.637 | 0.230 | 0.026 | 0.074 | 4.7 | 2.21 |
| Venus-Omni (Ant Group, 2026) | 0.566 | 0.496 | 0.220 | 0.048 | 0.103 | 3.3 | 19.98 |
| X-Live System (Base) | 0.750 | 0.732 | 0.370 | 0.324 | 0.583 | 78.1 | 1.65 |
| X-Live System (Dual) | 0.808 | 0.730 | 0.470 | 0.471 | 0.618 | 72.4 | 2.24 |

表中双分支取得工具选择 0.808、参数准确 0.730、单次全对 0.470、回复质量 0.471、自然度 0.618 与追问应答率 72.4%，中位延迟 2.24 s，相对最强外部基线的单次全对 0.230 实现翻倍以上领先，追问应答率也从 34.9% 与个位数提升至 70% 以上，单流基线虽在参数准确 0.732 略高 0.002，在应答率 78.1% 与延迟 1.65 s 上占优，但在单次全对 0.370 与回复质量 0.324 上明显落后，说明单流更倾向即时作答而双分支更擅长轨迹级成功与内容一致，文本裁判与 20 片段人听在五系统排序上斯皮尔曼相关系数均为 0.900，趋势一致。

### 动作嵌入与分支深度的消融诊断

消融从同一基线权重独立训练各变体，对话与工具适配器与动作嵌入均重新初始化并采用相同 20,091 条配对轨迹、最大长度 4,096、秩 32 与学习率 0.00002 等设置，默认以第 44 层为界保留 44 层共享并适配最后 4 层，去嵌入变体保持门与路由不变仅把嵌入置零，深 2 与深 8 变体分别改从第 46 层与第 40 层分叉并重训对应门，以分离条件信号与分支容量的各自贡献。

分支消融表同时报告两个基准的工具与对话指标，重点不是单点高低而是工具成功与话语同步是否同向变化，去嵌入行检验公共动作条件的作用，深 2 与深 8 行检验共享计算多与分支容量大的各自倾向，阅读时需对照原文消融表的多列趋势，而非只看单列极值。

| Model | Full-Duplex-Bench v3 ToolSel↑ | Full-Duplex-Bench v3 ArgAcc↑ | Full-Duplex-Bench v3 RespQual↑ | Full-Duplex-Bench v3 Pass@1↑ | AsyncVoiceBench ToolSel↑ | AsyncVoiceBench ArgAcc↑ | AsyncVoiceBench Pass@1↑ | AsyncVoiceBench RespQual↑ | AsyncVoiceBench Natural↑ | AsyncVoiceBench FU-Ans↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| X-Live Dual (Depth-4) | 0.887 | 0.680 | 0.680 | 0.600 | 0.808 | 0.730 | 0.470 | 0.471 | 0.618 | 72.4% |
| w/o Action Embedding | 0.893 | 0.678 | 0.485 | 0.590 | 0.830 | 0.759 | 0.480 | 0.360 | 0.480 | 51.5% |
| Depth-2 Branch | 0.902 | 0.668 | 0.586 | 0.580 | 0.830 | 0.759 | 0.480 | 0.464 | 0.624 | 68.1% |
| Depth-8 Branch | 0.848 | 0.647 | 0.710 | 0.550 | 0.794 | 0.742 | 0.470 | 0.513 | 0.661 | 76.7% |

去掉动作嵌入后单次全对几乎不变，在全双工第三版为 0.590 对 0.600，在异步基准为 0.480 对 0.470，工具选择甚至略升至 0.893 与 0.830，但回复质量从 0.680 跌至 0.485，异步回复、自然度与追问应答率从 0.471、0.618 与 72.4% 跌至 0.360、0.480 与 51.5%，独立诊断集上约 45.2% 出现跨轮错位，即工具已执行当前修改而话语仍回应上一轮请求，分支深度上浅分叉工具选择最高达 0.902，深分叉回复质量最高达 0.710 且异步自然度达 0.661，默认深 4 取中间平衡。

门验证表比较第 40 层、第 44 层与第 46 层三个边界的线性可分性，采用平衡与自然分布两种划分，分别报告宏平均与准确率，阅读时关注三者是否均超过 96% 以及默认边界是否在共享计算与分支容量之间折中，表中数值均为原文直接报告。

| Gate | Depth | Balanced Macro-F1 | Natural Macro-F1 | Natural Acc. |
| --- | --- | --- | --- | --- |
| Layer 40 | 8 | 0.9900 | 0.9748 | 0.9647 |
| Layer 44 | 4 | 0.9880 | 0.9726 | 0.9647 |
| Layer 46 | 2 | 0.9860 | 0.9712 | 0.9620 |

三门在平衡宏平均上为 0.9900、0.9880 与 0.9860，自然分布准确率为 0.9647、0.9647 与 0.9620，默认第 44 层门在 1,500 个自然样本上错 53 个，其中 45 个为无工具误判为有工具，仅 6 个为漏启动，自然样本中查看操作 57 个全对，运行时对门与工具分支不一致时采信完整校验通过的工具调用，固定请求解析计算量增加 7.44%，解析路径对话完成 0.789 s 对单流全程 2.757 s，流式边界对话完成 0.717 s 对 0.485 s，工具完成 3.335 s 对 2.726 s，未胜出项仍包括单流的追问延迟与深 8 的对话指标。

### 假设边界复现前提与工程选型

#### 适用边界与待验证环节

系统假设建立在级联语音链路之上，延迟与鲁棒性依赖识别、端点检测、合成与后端各环节，动作门控双分支目前仅在 Qwen3-30B-A3B 混合专家主干上完整验证。该主干保留前 44 层冻结共享，后 4 层以独立适配参数分出对话与工具两路，另有在 Qwen3-8B 稠密主干上的小规模初步试验显示类似分化，但缺乏系统定量评估。能否直接迁移到端到端语音模型或更广的模型规模与音频主干，原文明确留作未来工作，尚未验证。

评测边界同样明确，异步基准仅含英文语音，100 个片段虽覆盖 22 个领域与乱序到达、说话中到达、部分结果、静默到达等时序条件，但仍为受控沙箱与冻结物料。默认限时 420 s 且尾部保留 90 s 与 12 s 静默等待，真实噪声、多语混杂、更长上下文与跨设备部署下的表现未经检验。填充词定义与追问延迟口径也与日常体感存在差异，前者把无结果的即时确认计为填充，后者只统计有效追问到首个有据回答的时延。

#### 复现条件与工程取舍

复现前提需区分三件事，代码、模型、数据集与基准在作者页面已公开，可查阅轨迹与模板，第三方端点检测与合成仅为论文引用的外部链接，不代表作者开源。权重与运行时需配合半精度 4 卡张量并行与定制并行推理扩展使用，当前实现要求关闭前缀缓存、分块预填充与推测解码并采用急切执行。附录给出监督与强化训练超参、动作门三处边界的分离度、随机种子 20261122 与自举置信区间细节，可据此核对训练与评测条件。

工程选型上若同时看重轨迹成功与对话自然可采用默认深 4，若极致追求工具选择可试深 2，若更看重回复组织可试深 8，但需接受填充确认带来的冗余与部分追问漏答。深 2 保留更多共享表示而工具指标占优，深 8 给对话分支更多专用层而回复质量占优，深 4 居中兼顾。若有试听页建议对照同一片段比较有无动作嵌入时的跨轮延迟，以及乱序到达时结果交付是否自然，不必追求单轮最快，而应观察多轮一致性与失败重试时的诚实说明。

动作门在三处分支边界均超过 96% 保持准确，错误多为把无需工具判为委派，漏激活仅占极少数，用户复述或补充后下一轮多可恢复。人工试听在 20 个共享片段上与文本评价趋势一致，双分支在自然度上的改善更为清晰。选型时应把分支深度、填充确认策略与追问覆盖一并权衡，兼顾轨迹成功、回复质量与多轮一致，而非只看单轮工具是否成功。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测语音为 16 kHz 单声道 16 位脉冲编码，推送以 20 ms 帧连续进行且不提示话语边界，异步片段默认限时 420 s，末轮后至少观察 90 s 并覆盖末事件后 30 s 与 12 s 连续静默，识别帧移与合成采样率等原文未披露。
- **训练与评测数据**：X-Live Base 有监督含 96,795 条轨迹与 209,639 条用户话语，去重后 155,071 条，策略优化含 1,151 个场景与 12,359 条变体，双分支配对含 20,091 条轨迹与 68,982 个有监督轮次，异步基准含 100 个片段与 456 条录音。
- **算力与训练耗时**：全系统实验使用改装版 4 张 NVIDIA RTX 4090，每卡 48 GiB 显存，半精度运行并采用 4 路张量并行，前后端与语音组件同机部署，模型加载约占用 14.30 GiB 每卡。
- **核心超参数与配置**：有监督适配器秩 32，系数 64，丢弃率 0.05，最大长度 4,096，全局批量 16，策略优化秩 8，系数 32，学习率 0.0000002，采样温度 0.3，门学习率 0.001，权重衰减 0.01，批量 512，双分支学习率 0.00002，预热 3% 并余弦衰减训练 1 轮。
- **推理速度与部署开销**：双分支额外参数 4,481,029 个，不足 30B 主干的 0.02%，固定请求解析计算量增加 7.44%，每卡峰值显存 39.21 GiB，与单流 39.48 GiB 相当，对话分支完成约 0.789 s，工具分支约 3.325 s，流式对话完成约 0.717 s，工具完成约 3.335 s。
- **开源产物与协议状态**：代码、模型、数据集与基准在作者页面已公开，可查阅轨迹与模板，第三方端点检测与合成仅为论文引用的外部链接，附录另有去污与超参细节，完整服务还需自备后端执行器与定制推理扩展。
- **附录与补充材料要点**：附录详述有监督与策略优化数据构造、门在三层的可分性、双分支训练控制、并行推理与显存调度、异步基准去污与裁判一致性、门混淆矩阵与跨轮错位案例，以及填充词来源与局限说明。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.14829v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：FDB-v3 上 Dual 的 ToolSel 为 0.887 高于 GPT-Realtime 的 0.876，且 ArgAcc 为 0.680 与 Pass@1 为 0.600 均与其持平。

- 核心优势：AVB 上 Dual 的 Pass@1 为 0.470 超过 Venus-Audio 的 0.230，且 RespQual 为 0.471 与 Natural 为 0.618 明显占优。

- 核心优势：去掉动作嵌入后 RespQual 从 0.680 降为 0.485 且 FU-Ans 从 72.4% 降为 51.5% 而 Pass@1 基本不变，证实共享条件对对话贴合的关键作用。

- 主要短板：FDB-v3 的 Filler 为 93.5 远高于 GPT-Realtime 的 16.9，且 Dual 对话与工具完成延迟均慢于 Base 并多耗 7.44% 解析计算量。

- 主要短板：AVB 上 Dual 的 ArgAcc 为 0.730 略低于 Base 的 0.732，且 FU-Ans 为 72.4% 低于 Base 的 78.1% 而 FU-Lat 为 2.24 差于 Base 的 1.65。

- 主要短板：门控误判 No_Tool 时本轮无法通过解码恢复在 held-out 上为 6/1500，且 GPT-5.2 转录本评测不含音色韵律而自动 Natural 不可等同声学自然度。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
