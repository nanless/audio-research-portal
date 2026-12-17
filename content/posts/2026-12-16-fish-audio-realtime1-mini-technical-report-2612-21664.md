---
title: "Fish Audio Realtime1-Mini Technical Report"
date: 2026-12-16
draft: false
tags: [全双工语音交互, 语音对话系统, 强化学习, 混合专家模型]
categories: [论文速递]
description: "非因果编码器等待未来帧与转写丢信息是瓶颈，因果流式编码加冻结思考器与单结果强化在直播指数与离线理解上取得领先，代价是工具任务成功率垫底与首音频偏慢。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.21664"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "因果流式编码支撑边听边想的实时语音智能体"
paper_digest_original_title: "Fish Audio Realtime1-Mini Technical Report"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.21664v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.21664v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.21664v1.pdf"
paper_digest_version_manifest_sha256: "ae848a4114af395e2d9c102f75322a13c8e54809ad1daf995fe9161ac03126c4"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"method","id":"method.moe","label":"混合专家模型"}]
paper_digest_primary_method: "强化学习"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "非因果编码器等待未来帧与转写丢信息是瓶颈，因果流式编码加冻结思考器与单结果强化在直播指数与离线理解上取得领先，代价是工具任务成功率垫底与首音频偏慢。"
paper_digest_reader_sections: [{"heading":"转写级联丢细节与非因果编码器等待未来帧的矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三段式智能体结构与 1 秒语音的张量贯通","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从双向 8 秒分段到只看过去 20 秒的因果改造","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"中间训练定格式与三阶段强化的单结果奖励","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"直播指数领先与任务成功率垫底的同表对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"思考时长缩短与裁判差异的隔离限度","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"因果窗口与模拟电话之外的未验证条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yifan Cheng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shijia Liao"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiahua Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Qingzheng Wang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chang Zeng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haoyang Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiangyu Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xin Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zeyuan Cui"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyi Guan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shidong Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Tianyu Li"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Songting Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yun Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Gangin Park"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiawei Qian"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xuan Shi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xuehao Yang"}]
paper_digest_abstract_sha256: "5ff99017a21fb5c3ad6460a53796209ac441544935fb63c4de36f73a99c199ee"
paper_digest_sidecars: {"citation.bib":{"sha256":"e80b05ea36406a89a12586fc8f5f2624f4c38253429a86536bfd11ad7dd92c89","url":"/audio-research-portal/client/papers/2026-12-16/2612-21664/citation.bib"},"citation.json":{"sha256":"4b5140a9d8d9cf22a07f501fc2c7a9d8fc633edfcadd28481fe164434df4b9fd","url":"/audio-research-portal/client/papers/2026-12-16/2612-21664/citation.json"},"citation.ris":{"sha256":"22c0dedec488762dca4fd9414212d3ebdfdfd777a250a747d97d8dd965f71afb","url":"/audio-research-portal/client/papers/2026-12-16/2612-21664/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"682f61c4be0f55a7c2fe444d4493e9e30eec12aab2a4e268b198e372e9ae2b21","url":"/audio-research-portal/client/papers/2026-12-16/2612-21664/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "433775551333d349d8bd54fa3c9086b1888c5bf75c60131f87f234eb5d51b8de"
paper_digest_api_reader_plan_sha256: "4dc5c9ade5c69bf5debda9886c72ec143debcb99baf3c374e7932b02c1e603b8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ec10f2ed4e543a49fea167208de89b5d5ee44016823026cc6bddd4e0b29f2707"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a950a48b0e68f2b6199b6536cb3b5f0fde24cd8354fde5707f794a4bdbfdc29c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "185d7f40d1b225ee596d294fc0bb7c2bd802a88991d94a72b67157583c392e92"
paper_digest_api_reader_author_count: 18
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "bb0fa4f7b9bdcea7e10f761e096ba1736a6f6925988128ede7fc763ad209aeb0"
paper_digest_api_reader_resource_count: 5
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 因果流式编码支撑边听边想的实时语音智能体

> 英文题目：*[Fish Audio Realtime1-Mini Technical Report](https://arxiv.org/abs/2612.21664v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)；[混合专家模型](/audio-research-portal/papers/?concept=method.moe)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.6/10** | 创新 7.2/10 | 技术严谨 7.1/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 7.5/10 | 开源 6.0/10 | 可复现 6.8/10 | 工程/实践 7.3/10


## 👥 作者与机构

- Yifan Cheng：机构信息未能从 arXiv PDF 文本可靠映射
- Shijia Liao：机构信息未能从 arXiv PDF 文本可靠映射
- Jiahua Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Qingzheng Wang：机构信息未能从 arXiv PDF 文本可靠映射
- Chang Zeng：机构信息未能从 arXiv PDF 文本可靠映射
- Haoyang Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Xiangyu Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Xin Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Zeyuan Cui：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyi Guan：机构信息未能从 arXiv PDF 文本可靠映射
- Shidong Li：机构信息未能从 arXiv PDF 文本可靠映射
- Tianyu Li：机构信息未能从 arXiv PDF 文本可靠映射
- Songting Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Yun Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Gangin Park：机构信息未能从 arXiv PDF 文本可靠映射
- Jiawei Qian：机构信息未能从 arXiv PDF 文本可靠映射
- Xuan Shi：机构信息未能从 arXiv PDF 文本可靠映射
- Xuehao Yang：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 全双工语音智能体需持续听取 16 kHz 来电语音，并在多轮中完成问答与工具调用，输出为可播报文本或工具调用，需在噪声电话线下记准人名与数字并在用户插话时即时回应。级联路线先经语音识别转写再交由文本模型推理，丢失转写未保留的声学线索，一个数字听错即拖累后续全部工具调用。常用音频语言模型虽避开转写，但其音频编码器为非因果结构，需看到未来帧或等待约 8 秒分段结束，或随新音频到达反复重编码，无法边到达边编码而引入等待与重复计算。

**核心思路与方法架构：** 与最接近的非因果音频加文本模型基线相比，本文实质增量是将预训练非因果编码器改为因果流式编码并与冻结的大模型对齐后全程冻结编码器，仅适配思考模型，再以显式思考块统一推理与行动并与语音合成解耦。沿一条输入追踪，16 kHz 波形先变为每秒 100 帧 128 维对数梅尔特征，窗长 25 ms 跳长 10 ms 且非居中计算以不依赖未来样本，经 3 层步长 2 卷积得到 13 个音频 token，再经 32 层 Transformer 编码，每 token 仅注意自身及前 255 个 token，约 20 秒上下文，随后经 2 层投影器映射至语言模型嵌入空间并与文本内联。此处因果指编码时仅可见过去与当前音频而不可见未来，冻结指对齐后编码器主体不再更新，流式指每 1 秒块音频一到即编码一次且 token 此后不变。思考模型 Realtime1-Mini-Thinker 初始化自 Qwen3.5-35B-A3B，总量 35B，每 token 激活 3B，40 层中每 4 层含 3 层 Gated DeltaNet 线性注意力加 1 层门控全注意力，每层含 256 个路由专家取 8 加 1 个共享专家，仅 10 层全注意力保留随通话增长的键值缓存，长通话缓存仅在四分之一层增长，单轮先生成 `<think>` 至 `</think>` 思考块再给出可播报回复或工具调用，由 320 ms 级回合检测器决定回应时机并由独立语音合成引擎播报。

**关键实验与核心代价：** 在 Artificial Analysis Speech-to-Speech v2.1 实测中，Fish Audio Realtime1-Mini 指数为 84.9，低于 Gemini 4 Live (High) 86.6 与 Grok Voice 3.0 85.5，在 23 个系统排第 5，在旗舰实时系统中排第 3。在同一榜单 Big Bench Audio 上为 99.7，高于 Qwen Audio 3.0 RT Plus 99.2。在同一榜单 τ-Voice 2.0 上为 80.7，高于 GPT-Live-1 (Astra, medium) 80.4，其中电信子项 95.3 超出同表次位 9.3。在同一榜单 Arena 任务成功率上为 82.6，低于同表 86.6 至 94.8 区间。在 Audio MultiChallenge 上，独立思考模型离线文本输出以 GPT-5 Mini 为判官通过 63.6% 对话，95% 区间为 60.0 至 67.3，共 452 段对话，仅低于榜单上 Gemini 4 系列。因果化代价是精度低于原双向编码器，但在低时延方案中最准且最省；单张 B200 GPU 上同架构早期检查点将会话首 token 时间从 250–300 ms 降至 77–85 ms，多 token 预测层起草 3 个 token 将解码速度从 243 提高至 367 token 每秒。主导收益伴随思考缩短，在 352 通留出模拟通话上每轮平均思考从 179 token 变为 142 token，超 512 token 预算轮次占比从 7.1% 变为 3.7%，整通从 4090 token 变为 3379 token，人工盲测 Arena 得分 76.8。

**适用边界与深读导览：** 上述实时指数成立前提为生产端点经 Artificial Analysis 公网实测，而音频理解分数来自独立思考模型离线文本输出而非全双工语音链路，且 Audio MultiChallenge 为作者自测并以 GPT-5 Mini 代替榜单 o4-mini 判官，电信场景强而 Arena 工具完成率弱，首音频时延 1.448 秒在 41 系统中排第 29，噪声打断电话与思考预算结论限于训练仿真环境。读者可在 <https://fish.audio> 试用实时语音智能体并对照听感与打断恢复现象。值得深读的是因果一次编码的精度损失与全程冻结如何在单结果奖励下与分轮思考预算相互制衡，从而在保持电信任务通过的同时压缩超预算长思考。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/fishaudio/fish-realtime> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

- 论文所列链接：<https://huggingface.co/collections/fishaudio/fish-audio-realtime1-mini> — 链接可访问（HTTP 200）

- 论文所列链接：<https://fish.audio> — 链接可访问（HTTP 200）

- 论文所列链接：<https://arxiv.org/abs/2312.07104> — 链接可访问（HTTP 200）

- 论文所列链接：<https://arxiv.org/abs/2509.17765> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 转写级联丢细节与非因果编码器等待未来帧的矛盾

语音智能体要处理多轮客服与订票等工作，需持续倾听，在带噪电话线路上听清人名与账号数字，跨多次工具调用遵守既定策略，并在来电者插话时立刻回应。若先由识别器转写再交文本模型，转写文本漏掉的发音细节便彻底丢失，一位数字听错即可带偏整通电话。这里说话人分离标注要讲清谁在何时说话，来电者说话时智能体倾听，来电者可在智能体回复中途打断，被打断后历史只保留来电者实际听到的部分。

音频语言模型跳过转写，直接听声，但多数编码器要看未来帧，在整句或数秒大块内双向注意，只能等音频结束或随新到音频反复重编。原文所改的起点编码器把梅尔帧做了居中，每帧多读 12.5 ms 未来音频，绝对位置在每段注意分段内重启，在约 8 s 段内双向注意。放在直播通话里，就要等每段结束，或把已到音频再编一次，既增加等待，也浪费算力。

全双工要求边到边编码永不重编，思考后再说或调工具。Fish Audio ATD 每 320 ms 判一次来电者轮次是否结束，含智能体被打断之后。Realtime1-Mini 读入来电者音频，先在显式思考块内推理，再给出可说文本或工具调用，语音合成引擎随流播报，把推理与合成解耦。系统提示词放智能体指令与工具定义，每轮来电者只进音频 token 无转写，工具结果进文本，早轮只留回复与调用不留旧推理。

评测口径决定结论前提，直播经公开端点测整机，含轮次检测与合成，离线只测独立思考器文本输出，不含轮次检测与合成。人工盲听偏好与模型裁判不可互换，综合指数为四分直接平均，任务成功率按通计数，多轮通过率要求整轮条目全过，条目均值则宽松一档。延迟与工具成功率是主要代价，首音频延迟与竞技场任务成功率需与强项同表读，不可只看单项最高，还需看置信区间是否重叠。

### 三段式智能体结构与 1 秒语音的张量贯通

智能体分 3 段，来电者音频先到 Fish Audio ATD，再到 Realtime1-Mini，最后由 Fish Audio TTS 说出。ATD 每 320 ms 做一次轮次结束判断，来电者打断智能体后同样判断。Realtime1-Mini 内因果编码器编码来电者音频，Realtime1-Mini-Thinker 先思考再回复或调工具，工具负责查表与动作，整机经 OpenAI Realtime 兼容 WebSocket 接口对外服务，也是直播评测所测的端点。

#### 信号规格与编码投影

信号规格按原文交代，输入 16 kHz，128 维对数梅尔，25 ms 窗与 10 ms 步长且不做居中，使每帧不依赖未来采样。三层步长 2 卷积对每 1 s 块处理，100 帧变 13 个 token，1 分钟语音约 780 个音频 token。32 层 Transformer 宽 1,280，20 头，前馈 5,120，GELU 激活，RoPE 基 10,000，每 token 只看自身与前 255 个 token，两层投影把 1,280 维映到 2,048 维，连续输出无离散切分。

以 1 s 来电语音贯穿为例，16,000 个采样先成 100 帧对数梅尔，经卷积茎下采样成 13 个 token，进入 32 层因果编码器，每层只看过去约 20 s 窗内，再经投影进入思考器嵌入空间。思考器为 35B-A3B 混合专家，总量 35B，每 token 激活 3B，40 层宽 2,048，词表 252,288，上下文 262,144 个 token。层模式为 10 组三层 Gated DeltaNet 加一层门控全注意力，仅 10 层注意力保留随通话增长的键值缓存，长通话只在 1/4 层增长缓存。

#### 会话组织与流式服务

对话按多轮会话组织，系统提示词放指令与工具定义，每轮来电者只进音频 token，工具结果进文本，每轮助手以思考块开篇再给回复或调用，早轮丢弃旧思考只留说做。会话驻留基于 SGLang 的定制引擎，存注意力缓存与 DeltaNet 状态，新轮在存量上预填充不再重算，因果编码可在来电者还在说时边到边编码。早检查点同架构实测，会话使首 token 时间从 250–300 ms 降至 77–85 ms，推测解码从 243 升至 367 token 每秒。

下图为智能体 3 段连接示意，左为来电者与轮次检测，中为编码器与思考器，右为语音合成与工具调用，箭头指明音频与控制走向，可对照上文 3 段分工与 320 ms 检测节奏阅读，理解边听边想与随流播报的解耦关系。

![原论文 Figure 2：Fish Audio Realtime1-Mini in the voice agent.](/audio-research-portal/images/papers/2612.21664/figure-1-31d7d9c7077faf87.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 1：三段式实时语音智能体结构示意，来电检测、因果编码思考与语音合成经工具调用衔接（原论文 Figure 2）。*

图中 Fish Audio ATD 检测来电者轮次结束，含被打断情形，触发后因果编码器编码已到音频，Realtime1-Mini-Thinker 先思考再给出回复或工具调用，Fish Audio TTS 把可说文本说出。工具为双向连接，负责查表与动作，思考器按需调用。该图只讲模块顺序与触发关系，不含定量曲线极值，左右顺序不可倒置，也不可把轮次检测误读为语音合成。

### 从双向 8 秒分段到只看过去 20 秒的因果改造

起点编码器来自 Qwen3-Omni-30B-A3B-Captioner，并非因果，梅尔居中使每帧读 12.5 ms 未来音频，绝对位置在每注意分段内重启，双向注意约 8 s 段内。团队先在 2B 音频语言模型内试多种低延迟方案，含居中帧因果注意无前瞻与首层一个 token 前瞻，非居中帧加旋转位置，非居中帧加旋转位置加只看过去滑窗，最终保留最后一种，兼顾准确与开销。

保留方案算梅尔时不居中，全音频样本上用 RoPE 至多 32,000 个位置，每 token 只看自身与前 255 个 token，约 20 s 音频，不看未来 token。卷积茎不变，每 1 s 块独立下采样，token 至多块内前瞻 70 ms，块外无前瞻，块音频一到即编一次，token 永不变。这里训练时间方向为只看过去的前向编码，无反向采样，融合只经两层投影完成，无检索模块介入。

该设计比原双向精度低，符合延迟收紧预期，但在低延迟方案中最准最省。对齐分两阶段且思考器冻结，两阶段均为音频入文本出，迫使编码器与投影学会产出不变思考器可读的输入。第一阶段只训投影，6,800 步，学习率 \(10^{-3}\)，起连接作用。第二阶段连编码器带投影同训，20,400 步，学习率 \(10^{-4}\)，使在 2B 内做因果的编码器适配大得多的思考器。

思考器逐位不变，首次在中间训练才从音频学习，终模编码器 525 张量中 521 张与对齐结束逐位一致，仅 4 张属投影变化，此后编码器体全程冻结。思考器起自 Qwen3.5-35B-A3B，门控注意力带输出门与 QK 归一化，仅 1/4 头做旋转嵌入基 107，DeltaNet 短卷宽 4。多轮样例仅当前助手轮有思考块，无需推理则空块且 token 不计损失，使模型学会任务而不学遇音停想。

### 中间训练定格式与三阶段强化的单结果奖励

中间训练首次让思考器听懂音频，监督微调定住先想后答与话线行为，三阶段强化分别管理解、多轮体验与整机任务。共用设置中音频永远只做输入，损失只算文本 token，多 token 预测层同训而强化时固定。下面先讲监督部分，再讲强化与单结果奖励，兼顾冻结边界与前向采样，区分训练时间方向的前向推进与反向重算，区分检索与投影融合。

#### 中间训练与监督微调

监督阶段把样例打成 32K token 序列，先对序列内受督 token 平均，再对步内序列平均，用 Muon 优化器 BF16 计算 FP32 主权重，更新缩放 0.2，梯度裁剪 1.0，线性热身加余弦衰减，权重衰减 0，对齐时 0.01。中间训练更新思考器、投影与多 token 预测层，约 97K 步每步 128 序列，余弦峰值 \(2\times10^{-5}\)，多 token 权重 0.1，文本与音频混训保文本推理，配方明细记 95,594 加 1,500 步两段衰减。

监督微调两步均起自上步，每步 64 序列。第一步 1,801 步峰值 \(2\times10^{-5}\)，重锚音频下先想后答，修中间训练后音频问答常烂尾在思考块内无可见答案，使音频提示与文本提示同为先想关块再答。第二步 791 步峰值 \(10^{-5}\)，教学话线行为，来电者轮为音频，智能体多轮调工具，每次回复与调用前都想，学会听清人名数字并找来电者确认，被纠正后恢复，被打断后简短先给单个问题。

#### 三阶段强化与单结果奖励

强化三阶段均用 GRPO，每提示 8 采样，Adam 恒定学习率 \(10^{-6}\)，无 KL 惩罚。对话与智能体阶段采样温度 1.0 开思考，每批一次更新，优势为样本奖减组均，不除组标准差，裁剪比 0.2 按 token 平均。音频理解只训思考器，投影连编码器同冻，每批 32 提示乘 8 回复至多 8,192 token，奖查终答规则加模型裁判。对话阶段给前文用户轮为音频生成下回复，按会话专属评分细则模型裁判加程序检查，空回复或未闭合思考块 0 分。

智能体阶段训整机循环，每任务定目标域规则与有状态工具环境，模型模拟用户握私信渐释，用户语音合成加背景噪声与电话信道效应，模型只收音频。每组同任务匹配设置 8 通，混标准轮流与简洁分段增量中断全双工，被断轮历史截至用户实听，加每通时限。每通上下文 65,536，轮至多 8,192，共享前缀按前缀树一次算，训练时间方向只向前推进，无反向采样。

每通一个结果奖 \(R\)，每轮一样本优势 \(A\)，\(R = s - 0.3 m\)，\(A = (R - \bar{R}) - \alpha c - 0.5 I[style]\)，其中 \(s \in \{0, 1\}\) 为任务成败，\(\bar{R}\) 为组均，\(m\) 为整通被标出的可说回复占比，\(I[style]\) 为本轮是否标出。因 \(0.3 < 1\)，成功恒高于失败，逐轮风格式错位罚，思考代价 \(c\) 只罚超预算 \(B\) 部分，回复与只读 \(B\) 为 512 token，写与交接 \(B\) 为 1,024 token，超 2,500 部分双计上限 2，权重 \(\alpha\) 由 0 升至 0.6。

![原论文 Figure 3：Training steps of Fish Audio Realtime1-Mini.](/audio-research-portal/images/papers/2612.21664/figure-2-30e0717c683cc24b.png)

*论文图 2：训练四阶段与冻结边界示意，从编码器对齐经中间训练与监督微调到三阶段强化（原论文 Figure 3）。*

训练步骤图自左向右四块，编码器对齐内含投影再到编码器，中间训练为音频加文本，监督微调为推理再到话务智能体，强化为音频理解再到对话再到智能体。底线左段标思考器冻结，右段标音频编码器冻结，箭头指明顺序，说明对齐时只动投影与编码，之后编码器永冻，思考器才开始学音频。该图无曲线极值，只讲顺序与冻结边界，左右不可倒置。

### 直播指数领先与任务成功率垫底的同表对照

#### 直播与离线评测口径

直播经 Artificial Analysis 公开端点测整机，语音指数 v2.1 为四分直接平均，需四分齐全才入指数。Big Bench Audio 有 1,000 道语音逻辑推理题，四类各 250 道，语音作答转写后模型裁判，3 轮平均。τ-Voice 2.0 每轮每域 50 通，主叫为 GPT-5.5 经 ElevenLabs 配音，每通 2,400 s 限，pass@1 先域平均再 3 轮共 450 通，终报无设施失败，7 通断连重跑。

竞技场评分为盲人双选拟合 Bradley–Terry Elo，锚 GPT Realtime 1.5 等于 1000，再映到 100 除以 1 加 10 的 800 减 Elo 除 400 次方。任务成功率用模型裁判查末工具调用是否成事。τ-Voice 1.0 已退役由作者自跑 278 个任务，航空 50，零售 114，电信 114，每通 600 s 限，12 并发，模型温度 0.6，主叫 gpt-4.1 温度 0 定打断与应答声，经 eleven_v3 5 人声与 Deepgram Nova-3 通话，疑造由 claude-opus-4.5 审计至多 3 重试。

离线理解测独立思考器文本输出，不含轮次检测与合成。引擎开思考，32,768 token 思考与回复共用，未闭合判错，采样温度 1.0，top-p 0.9，top-k 30。集为 MMAU test-mini 1,000，MMSU 5,000 经重编错包为标准 PCM，MMAR 1,000，多轮 452 对话 1,712 条目，前三者 3 轮，后者 6 轮。MMAU 与 MMAR 模型裁判加精确匹配对拍，MMSU 精确字母匹配，多轮逐条判全过才过，前用户轮音频重放转写扣留。

均值口径需分清，指数为四分直接平均，τ-Voice 先按域平均再按轮平均，自助区间先对每条多轮平均再做 10,000 重采样，任务成功率按样本合并用 Wilson 区间，τ-Voice 1.0 按域计数视 3 轮为独立样本估区间。人工听测只在竞技场，理解三项均为神经代理与规则对拍，缺人工分时不夸大体验，区间重叠时不称稳胜，上升未必更好，需看方向箭头。

#### 离线理解与直播指数对照

下表为独立思考器离线 3 轮均值与自助区间及生产端语音分，方向均为越高越好，需对照区间重叠读趋势，不可单点定胜负。离线三项测思考器文本输出，语音分测整机生产端，两类口径不可混比。采样与裁判见上段口径说明，模型裁判与精确匹配对拍相近才可比规则打分，缺人工分时不夸大体验，区间重叠处只谈趋势不称稳胜。

| Model | MMAU test-mini ↑ | MMSU ↑ | MMAR ↑ | BBA ↑ | Source |
| --- | --- | --- | --- | --- | --- |
| Fish Audio Realtime1-Mini | 76.9 [74.5, 79.2] | 84.3 [83.3, 85.2] | 72.0 [69.5, 74.5] | 99.7s | Ours / AA |

本行 76.9 [74.5, 79.2] 对应 MMAU，84.3 [83.3, 85.2] 对应 MMSU，72.0 [69.5, 74.5] 对应 MMAR，99.7s 对应生产端语音 Big Bench Audio。该表只含本轮完整展示的一行，三项理解测独立思考器，语音分测整机生产端。同尺寸开放模型中在 MMSU 与 MMAR 领先，MMAU 持平，精确匹配 77.2 与 76.6 与 76.9 几乎一致故可比规则打分，更大模型仍在前。3 轮均值已先按条目平均再做自助重采样，区间反映条目抽样波动。

下表为直播语音指数与三域拆分及竞技场对照，含大厂旗舰实时系统基线与可运行生产端策略，方向均为越高越好。指数为四分直接平均，τ-Voice 先按域平均再按轮平均，任务成功率按样本合并。电信拆分最能见工具链差距，标有符号者见表注，官方分与自评分需分开读，不可跨口径直接定胜负。

| Model | S2S Index ↑ | BBA ↑ | τ-Voice 2.0 ↑ | Air / Ret / Tel | Arena ↑ | Task Succ. ↑ | τ-Voice 1.0 ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Gemini 4 Live (High) | 86.6 | 97.9 | 79.3 | 80.7 / 72.7 / 84.7 | 78.3 | 90.7 | 75.0 |
| Grok Voice 3.0 | 85.5 | 98.5 | 66.9 | 71.3 / 54.0 / 75.3 | 81.9 | 94.8 | 71.6 |
| Fish Audio Realtime1-Mini | 84.9 | 99.7 | 80.7 | 78.7 / 68.0 / 95.3 | 76.8 | 82.6 | 68.7† |
| GPT-Live-1 (Astra, medium) | 83.6 | 90.1 | 80.4 | 84.0 / 71.3 / 86.0 | 74.2 | 89.6 | 74.5 |
| Eleven Realtime v1 Max | 80.2 | 98.8 | 57.8 | 63.3 / 39.3 / 70.7 | 75.3 | 89.1 | 47.6 |
| Qwen Audio 3.0 Realtime Plus | 75.5 | 99.2 | 59.8 | 64.7 / 55.3 / 59.3 | 56.3 | 86.6 | 54.6 |
| GPT-Realtime-2.1 High | 73.4 | 95.8 | 35.8 | 60.0 / 31.3 / 16.0 | 70.8 | 91.3 | 45.7 |

指数 84.9 在 23 系统中第五，表内第三，次于 86.6 与 85.5，激活 3B 总量 35B 下取得。Big Bench Audio 99.7 表内最高，46 系统并列第二，τ-Voice 2.0 80.7 表内最高，25 系统并列第三，450 通通过 363 通，电信 95.3 高出表内次位 9.3。竞技场 76.8 表内第三，Elo 1008 区间 983–1034，32 系统第十，任务成功率 82.6 表内最低，321 通成 265 通 Wilson 区间 78.0–86.3，32 系统第二十，为落后主因。首音频 1.448 s，41 系统第 29。

自跑 τ-Voice 1.0 均值 68.7，三次为 67.5 与 67.6 与 71.0，区间 65.3–72.1，航空 61.3，零售 60.8，电信 83.9。期间更换话音两次但模型与采样设置不变，服务端仍有细微更新，存在端点漂移。已退役协议结果需与官方存档分开读，不可与直播官方分混比，比较时需注明自评与官方之别，区间重叠处不称稳胜。

任务成功率只查末工具调用是否成事，竞技场偏好则含语音自然度与多轮体验，两者分离说明说得好不等于办得成。电信域得分突出反映结构化流程执行稳定，零售与航空相对偏弱提示开放任务跟进仍有缺口。首音频时延单独排名，不计入指数，解读指数时需将速度与质量分开看，避免单项高分掩盖短板。比较时需对照样本量与区间，不以单点差距断言稳胜。

区间口径需与样本量一起读，理解三项先对每条多轮平均再做 10,000 次重采样，任务成功率按 321 通中 265 通合并用 Wilson 区间，已退役协议按域计数视 3 轮为独立样本估区间。Big Bench Audio 3 轮平均，τ-Voice 共 450 通，竞技场任务成功率样本相对较少，区间更宽，单点排序波动更大，解读时需留有余地。

执行顺序上直播先经轮次检测定何时应答，再由思考器边听边想并给出可说文本或工具调用，最后由合成引擎流式播报，推理与合成解耦。离线则跳过检测与合成，直接以思考器文本输出参评，因此离线高分只证明听懂与想清，直播指数才检验听清、想对、办成与及时应答的完整链路。

### 思考时长缩短与裁判差异的隔离限度

智能体强化前后在 352 通训练环境留存通话各跑一次，轮均思考 179 降至 142 token，降 21%，中位 97 降至 85 token，降 12%，90 分位 412 降至 325 token，降 21%，超 512 token 轮占比 7.1% 降至 3.7% 约一半，通均思考 4,090 降至 3,379 token，降 17%，思考占输出 79% 降至 75%，通均轮数多约 4%。中位同降说明非仅被收费轮变短，但该阶段未做无代价对照。

多轮 6 轮 10,272 次条目判定中 GPT-5 Mini 与内 DeepSeek V4.1 Flash 一致 94.5%，κ 0.793，前者标过 85.2% 后者 83.0%，402 条由不过翻过，168 条由过翻不过，配对对话 APR 升 4.20 点，区间 +2.29 至 +6.19。DeepSeek 下均值 59.40，标准差 1.58，区间 [55.68, 63.16]，ARS 76.34，GPT-5 Mini 下均值 63.61，标准差 1.13，区间 [59.96, 67.26]，ARS 79.75。

分轴在 GPT-5 Mini 下推理记忆 132 项 66.9，指令保持 120 项 72.5，自洽 83 项 61.2，语音编辑 117 项 52.4。该对比说明裁判偏移可搬动通过率，条目小差经全过门槛放大为对话大差，换裁判需重报两档，不可只报一档。官方 o4-mini κ 0.873，自用 GPT-5 Mini κ 0.870 相近但裁判不同不可直比，区间与次 2 位重叠时不可称稳胜。

隔离限度有三，其一未跑无思考代价的智能体强化，变短不能全归因代价，同通任务成功率亦更高但未给数值。其二 τ-Voice 1.0 三次自跑间服务小更新含两次换声，模型与采样不变，仍引入端点漂移。其三多轮官方用 o4-mini，供应商已不供，自判改 GPT-5 Mini，虽人一致性相近，仍为自评非官方上榜，需注明裁判与运行版本。

### 因果窗口与模拟电话之外的未验证条件

假设边界在因果窗口，每 token 只看过去 255 个 token 约 20 s，块内至多 70 ms 前瞻，RoPE 至多 32,000 位置，上下文 262,144 token，编码器对齐后永冻，强化无 KL 惩罚，结果奖只看成败加风格式与思考约束，预算按轮延迟定价，回复只读 512 token，写交接 1,024 token。模拟带噪电话中断截断历史，虽混简洁分段增量中断，仍非真实线路。

未验证处含真实噪声电话、长时多轮漂移、开放式工具成事。弱项明确，任务成功率表内最低，首音频 1.448 s 偏慢，MMAU 未领先同尺寸，理解三项无人工分，竞技场人工偏好第十，成功率第二十，思考占比仍 75%，预算外长想仍 3.7%。选型上线性注意力省缓存但只在 1/4 层，推测解码提速但依赖浮点等价，温度等未披露处不补。

复现前提分三事，代码为作者资源当前可用，文档部分完整仅覆盖推理，权重合集与试听站在文中提及，其中合集为第三方收录站点为第三方站点，按规则仅证明提及。训练硬件与数据规模原文未披露，超参与附录 B，评测协议见附录 A，双裁判见附录 C。可到官网对照基线试听实时智能体，勿编听感，本地运行先看文档推理说明。

工程选型与延迟取舍需按自身线路重测，不可照搬指数。长通话缓存仍在 1/4 层增长，会话驻留省首 token 但需保状态，工具调用成败取决于环境与用户配合，单结果奖励只保成败与风格预算，不奖中间过程。若换语音合成或轮次检测，首音频与打断体验都会变化，需在公开端点条件下复测四分与区间。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入 16 kHz，128 维对数梅尔，25 ms 窗，10 ms 步长，不做居中，每 1 s 块 100 帧经三层步长 2 卷积成 13 个 token，一分钟约 780 个 token，每 token 看自身与前 255 个 token 约 20 s，块内至多 70 ms 前瞻，RoPE 至多 32,000 位置，上下文 262,144 token，码率原文未披露，会话首 token 77–85 ms，解码 367 token 每秒，生产端首音频 1.448 s
- **训练与评测数据**：训练数据名称与规模时长语种划分原文未披露，仅知音频文本混训与电话话线行为及模拟带噪电话中断多轮任务，评测为语音指数 Big Bench Audio 1,000 题 τ-Voice 2.0 共 450 通 Arena 盲人偏好与任务成功率 321 通 τ-Voice 1.0 共 278 任务及 MMAU test-mini 1,000 MMSU 5,000 MMAR 1,000 多轮对话 452 对 1,712 条目
- **算力与训练耗时**：训练硬件型号数量与耗时原文未披露，推理在一块 B200 GPU 上实测早检查点同架构会话与推测解码，直播生产端经公开端点测试，离线思考器用基于 SGLang 的定制引擎，32,768 token 思考与回复共用，会话驻留存注意力缓存与状态
- **核心超参数与配置**：监督用 Muon 更新缩放 0.2 梯度裁剪 1.0 BF16 计算 FP32 主权重线性热身余弦衰减权重衰减 0 对齐时 0.01，对齐一阶段 6,800 步学习率 10-3 量级，二阶段 20,400 步 10-4 量级，中间训练约 97K 步 128 序列峰值 2 乘 10-5 量级，多 token 权重 0.1，监督一 1,801 步峰值 2 乘 10-5 量级，二 791 步峰值 10-5 量级，强化 GRPO 每提示 8 采样 Adam 恒定 10-6 量级无 KL 惩罚裁剪比 0.2，采样温度 1.0 自跑温度 0.6 主叫温度 0，预算回复只读 512 token 写交接 1,024 token 权重 0 至 0.6
- **推理速度与部署开销**：思考器总量 35B 每 token 激活 3B，会话使首 token 从 250–300 ms 降至 77–85 ms，单多 token 预测层起草 3 个 token 使解码从 243 升至 367 token 每秒，生产端首音频均值 1.448 s，上下文 262,144 token，长通话仅四分之一层缓存增长，显存原文未披露
- **开源产物与协议状态**：代码仓库当前可用，文档部分完整仅覆盖推理能力，权重合集与试听站在文中给出链接，其中合集所在站点为第三方收录，试听站点为第三方站点，附录与正文给出评测与配方，本地直接运行需看文档推理说明
- **附录与补充材料要点**：附录 A 给出离线与直播评测协议与采样裁判与区间做法，附录 B 列出各阶段步数批量学习率与训练模块，附录 C 给出双裁判一致 94.5 百分号与通过率提升 4.20 点及分轴得分，所给材料未见更多附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.21664v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：Big Bench Audio 99.7 为同表最高在 46 系统中并列第 2，τ-Voice 2.0 80.7 同表最高且电信 95.3 超出次位 9.3。

- 核心优势：MMSU 84.3 与 MMAR 72.0 均为同级或更小开放模型中最高，显著高于 Step-Audio-R1 与 Qwen3-Omni-Thinking。

- 核心优势：因果一次编码每 1 秒块到达即编码且 token 此后不变，单张 B200 上会话首 token 降至 77-85 ms 且解码达 367 token 每秒。

- 主要短板：S2S 指数 84.9 低于 Gemini 86.6 与 Grok 85.5 排第 5，Arena 任务成功率 82.6 为同表最低且首音频时延 1.448 秒排 41 系统第 29。

- 主要短板：Audio MultiChallenge 为作者自测并以 GPT-5 Mini 代替榜单 o4-mini 判官，判官替换使 APR 由 59.40 变为 63.61 且区间与后两位重叠。

- 主要短板：因果设计精度不如原双向编码器且思考缩短未跑无代价对照，中位数亦降不能单独归因于思考代价。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
