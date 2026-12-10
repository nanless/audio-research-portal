---
title: "AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent"
date: 2026-12-09
draft: false
tags: [全双工语音交互, 语音代理规划与工具使用, LoRA, 数据集构建]
categories: [论文速递]
description: "针对长任务下单模型无法保持即时响应的难题，AmphionLive 以 80 ms 常开语音前端搭配异步后端智能体实现边说边听边转交，9B 版在轮转与工具评测中领跑已评开源全双工模型，代价是真人停顿接管与无关重叠语音拒绝仍弱且复杂工具链落后于闭源系统。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.13684"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "边说边听边做事的全双工语音交互体设计与验证"
paper_digest_original_title: "AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.13684v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.13684v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.13684v1.pdf"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"}]
paper_digest_primary_method: "LoRA"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "针对长任务下单模型无法保持即时响应的难题，AmphionLive 以 80 ms 常开语音前端搭配异步后端智能体实现边说边听边转交，9B 版在轮转与工具评测中领跑已评开源全双工模型，代价是真人停顿接管与无关重叠语音拒绝仍弱且复杂工具链落后于闭源系统。"
paper_digest_reader_sections: [{"heading":"长任务即时响应难题与交互体前后端分工","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"80 毫秒并行时钟的前端总体装配与信号规格","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三状态机、输入融合与让出判决头的协同机制","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"EmiliaDuplex 双族数据构建与三阶段轻量训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"轮转延迟、重叠语音、知识与工具的实测权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"延迟目标、让出头设计与文本能力保持的验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Amphion Technology Co., Ltd.","The Chinese University of Hong Kong, Shenzhen"],"name":"Jiaqi Li"},{"affiliations":["Amphion Technology Co., Ltd.","The Chinese University of Hong Kong, Shenzhen"],"name":"Yutong Bian"},{"affiliations":["Amphion Technology Co., Ltd."],"name":"Yanglin Zhang"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Zihao Wang"},{"affiliations":["Amphion Technology Co., Ltd."],"name":"Wancheng Niu"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Luoyuan Zhang"},{"affiliations":["Amphion Technology Co., Ltd."],"name":"Junjie Ma"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yingda Shen"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen"],"name":"Yuxiang Wang"},{"affiliations":["Amphion Technology Co., Ltd.","The Chinese University of Hong Kong, Shenzhen"],"name":"Zhizheng Wu"}]
paper_digest_abstract_sha256: "7035b7f06c961f91962083482e403627fb0526b69e980d55c9ba5960420996fb"
paper_digest_sidecars: {"citation.bib":{"sha256":"3c9a32b2e6ac2c827440c889ef5dd019dcdcdff93a80e7217a1be90496d825aa","url":"/audio-research-portal/client/papers/2026-12-09/2612-13684/citation.bib"},"citation.json":{"sha256":"d504af6d930e1e3e9d43c07f63bc8b6a0f4496c20a67e0fc378c1c46fe6c6326","url":"/audio-research-portal/client/papers/2026-12-09/2612-13684/citation.json"},"citation.ris":{"sha256":"87ed5e1240e5a39ae203e59f00075d94dbaa6f5fe40d0edc1f1cee672e25ce55","url":"/audio-research-portal/client/papers/2026-12-09/2612-13684/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d0ce5eca9abe564019a41aaf69ed4df5bd0df5e1d29c857008e87cb7c3fbf23d","url":"/audio-research-portal/client/papers/2026-12-09/2612-13684/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a90f495d29f6951e0aeaaa1e72856062c2b312a8f37910cd032c40ccebb3d8e7"
paper_digest_api_reader_plan_sha256: "7b94fa9bc145f41e925deaef489ac0af81c2096cd443cb29befc4ffde9f77145"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f567c05e8d23e4deb19ccda3a307376d4f7704170e7571b55e766a18a48c42dc"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "25a07df92e0546b36bf93ca4564084edbc782c947a629375d093658fcd684757"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4c42dd008bfa69cff73b75c17a43bc26961a22d57abe71582c02c2bee167b454"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ada2c24847c6a0833fcc16758610dff8558b255b9aeb0f77372aac5e3c9cf6a8"
paper_digest_api_reader_resource_count: 6
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 边说边听边做事的全双工语音交互体设计与验证

> 英文题目：*[AmphionLive: An Open-Source Full-Duplex Voice Interaction Agent](https://arxiv.org/abs/2612.13684v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)
- **研究方法**：[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)；[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 7.9/10


## 👥 作者与机构

- Jiaqi Li：Amphion Technology Co., Ltd.；The Chinese University of Hong Kong, Shenzhen
- Yutong Bian：Amphion Technology Co., Ltd.；The Chinese University of Hong Kong, Shenzhen
- Yanglin Zhang：Amphion Technology Co., Ltd.
- Zihao Wang：The Chinese University of Hong Kong, Shenzhen
- Wancheng Niu：Amphion Technology Co., Ltd.
- Luoyuan Zhang：The Chinese University of Hong Kong, Shenzhen
- Junjie Ma：Amphion Technology Co., Ltd.
- Yingda Shen：The Chinese University of Hong Kong, Shenzhen
- Yuxiang Wang：The Chinese University of Hong Kong, Shenzhen
- Zhizheng Wu：Amphion Technology Co., Ltd.；The Chinese University of Hong Kong, Shenzhen

## 📌 核心摘要

**问题与瓶颈：** 传统单模型语音助手在处理需要数秒至数分钟的多步推理、深度研究或代码库编辑时难以在工作中保持响应，用户只能等待结果且无法中途打断、查询进度或改变方向。现有语音系统多为纯语音短应答，缺少语音与键入或粘贴文本交错输入的原生支持，难以处理代码片段、精确标识符与误听纠正。更深层的困难在于低延迟轮次管理与后台长任务执行的耦合，若由前端总结改写后再交接容易丢失细节，若让前端兼做规划与长链工具调用则小模型难以承载且文本智能易被破坏。

**核心思路与方法架构：** 与从零训练语音骨干或复用已双工骨干的路线不同，本文从公开文本大语言模型出发经三阶段轻量低秩适配保留文本能力，同时以 80 ms 并行时钟统一监听、说话、工具调用与让出决策。连续语音按每 80 ms 一帧送入冻结的流式 FastConformer 编码器并经两层多层感知机投影到思考器嵌入空间，思考器每帧输出 `<PAD>`、回复文本或 `<tool_call>`，文本流直接驱动冻结的 2.2B 参数流式语音合成器以每两帧一个 160 ms 语音块并行播放。57.8M 参数的让出决策头在写作与说话期间常开，对最近 37 帧即 2.96 s 冻结音频特征加窗注意并拼接思考器末层隐状态，经多层感知机得到让出残差叠加到控制头对数几率上，以 Sigmoid 超过 0.005 即让出，训练以 0.3 概率逐帧与 0.5 概率整段用可学习空向量替代隐状态，推理在写作帧用空向量而在说话帧用真实隐状态。

**关键实验与核心代价：** 在 Full-Duplex-Bench v1.0 的 119 例轮次评测中，AmphionLive-1.0-9B 以 1.00 s 延迟、97.5% 及时接管与 4.2% 早切入运行，延迟高于 Moshi 的 0.44 s 但早切入远低于 Moshi 的 84.9%，并快于 Qwen-Audio-3.1-RT Plus 的 1.24 s。在 Full-Duplex-Bench v1.5 中，该模型对用户打断响应 88.0% 并以 92.9% 继续通过听众附和，附和通过率高于 Fun-Audio-Chat-8B 的 25.5% 与 Qwen-Audio-3.1-RT Plus 的 32.7%。独立 τ-Voice 的 278 个英语任务上 9B 总体通过率为 23.4%，τ-Voice 2.0 的 99 个匹配任务上经共享 DeepSeek V4.1 Flash 后端取得均值 51.6%，低于同协议 GPT-Live-1 的 67.8% 但高于 VoiceChat-11B 的 15.8%。训练在 8 张 A100-80GB GPU 上以每步 64 会话的全局批量完成三阶段轻量微调，单路通话占用一张 A100 GPU，1.00 s 端到端延迟可分解为到回复启动 0.67 s、到模型时钟首词 0.11 s 与到播放首词 0.22 s，委托脚本生成约花费 1k 美元。

**适用边界与深读导览：** 结论成立依赖连接后端大模型执行委托与长任务，独立前端在复杂多步工具调用上仍弱于大型商用系统，且底层流式编码器在中文误听更多，旁路语音抑制与停止延迟仍有差距。合成停顿误接管与人类真实停顿存在差距，合成进度偶有超前汇报，小模型委托频率随领域变化大。值得深读的是让出头在文本写作帧以空向量替代隐状态的权衡、720/1040 ms 与更短监督目标的延迟与误切入权衡，以及委托覆盖随模型规模变化的探索性评测。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/AmphionTeam/AmphionLive> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/AmphionLive/EmiliaDuplex> — 链接可访问（HTTP 200）

- 论文所列链接：<https://amphionlive.github.io> → <https://live.amphion.dev/> — 链接可访问（HTTP 200）

- 论文所列链接：<https://emiliaduplex.github.io> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/AmphionTeam/AmphionLive/blob/9c86cfa6fc35915fb1ca6da6fb58e283b1320fda/model_serving/config/serving_delegation_prompts_v5_1.json> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/AmphionTeam/AmphionLive/blob/9c86cfa6fc35915fb1ca6da6fb58e283b1320fda/model_serving/amphionlive1/layout.py> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长任务即时响应难题与交互体前后端分工

传统单模型助手处理多步推理、深度研究或代码仓编辑往往需要数秒至数分钟，工作期间无法保持即时响应。交互体范式将面向用户的快速前端与后台子智能体分离，前端边说边听，直接应答并把重活转交给后端，后台执行时用户仍能听到进展并随时打断或转向。AmphionLive 正是这一范式的前端实现，以常开语音前端搭配异步后端智能体，同时处理直接对话与工具调用。编码与技术流程中用户常交错使用连续语音与打字粘贴文本，前端需同时消化语音请求与精确标识。

输入输出定义在 80 ms 离散时钟上，每帧对应 12.5 Hz 的一次决策。输入侧为连续用户音频、交错到达的打字或粘贴文本与图像占位、客户端工具返回以及后端进度与最终结果。输出侧为等待词元或回复文本词元或标准工具调用消息，叠加发声器音频与让出判决。Listening、Writing 与 Speaking 三状态在同一时钟上并发推进，转交时前端原文转发用户请求而不做概括改写，后端负责任务分解与工具排序，从而避免低延迟前端在概括中丢失细节。

#### 前端三状态与监听合成的分工

Listening 下思考器输出等待词元且发声器静默，让出判决保持关闭；一旦输出文本词元即进入 Writing 并向解耦流式发声器送入文本，短暂启动延迟后进入边写边说。思考器以每秒 12.5 词元解码，至少 3 倍于每秒约 2.7 词的自然语速，因而写完远早于播完并转入纯 Speaking。留出验证中 98.7% 的用户打断落在写后 Speaking 的等待帧，仅 1.3% 落在活跃 Writing 帧。让出判决头在播放期间常开，每 80 ms 结合思考器隐状态与直接音频监视决定是否让出，推理阈值为 \(0.005\)，取值更低则附和声易触发让出，取值更高则真实打断停顿变长；触发即清空发声缓冲并回到 Listening。工具调用书写期间仍停留在 Writing，已排入发声器队列的语音确认继续播放。

为不扰动文本主干，适配分三阶段引入语音：投影对齐把 80 ms 语音帧映射到语言模型嵌入空间，语音识别阶段训练秩为 64 的低秩适配，起始检查点直接进入双工适配并联合训练融合模块与让出判决头。输入融合按前一词元状态切换基向量，等待时贴近用户语音，书写时锚定自身文本词元，仅在让出后单帧使用习得的让出嵌入；两条标量门控分别注入当前用户音频与 2.96 s 双通道上下文记忆，帮助占据话轮或让出。发声器单独在录音室女声录音上微调，双工训练中冻结且仅由文本流驱动，说话、工具调用与监听得以并发而不联合训练。

#### 数据路由与评测口径

EmiliaDuplex 提供 55.8k 小时双通道合成对话，训练保留 46.5k 小时，含 1.44M 个转交与工具会话与 981k 个多轮问答会话。转交会话覆盖 10 种语言，每会话声明 2 至 8 个客户端工具，转交时前端原文转发用户口语请求，后端承担多步规划与工具排序。约半数回合为语音与文本交错，纯语音约占 45%，纯文本约占 5%；超 1,500 字符的长粘贴先给尺寸提示，约 2 至 6 s 后再给约 60 词摘要。后端在步骤间给出单句可听进度，12 s 以上静默补心跳，进度播报间隔不小于 8 s，最终结果以一至两句口语总结，只说可执行结论而不朗读代码路径。

评测在同一端到端实测口径下比较，本地与云端系统均计入实际播放时延并扣除云端网络往返。轮转与停顿覆盖 119 例轮转、216 例真人对话中停与 137 例合成中停，重叠语音覆盖 200 例打断、98 例附和声及旁观与背景语音各 100 例；工具侧为 100 例口语化工具请求与 278 项多轮任务，知识侧为跨两套基准的 5,410 道问答。9B 前端在 116 例及时接管上均值 1.00 s，可拆为用户话语结束到回复开始 0.67 s、到模型时钟首词 0.11 s、到播放首词 0.22 s。代价集中在真人停顿接管率仍近四成与对无关重叠语音的高响应，慢速分块模型虽更能抑制旁观语音，但以更高时延与更多漏掉打断为代价。

### 80 毫秒并行时钟的前端总体装配与信号规格

AmphionLive-1.0 从公开文本大模型直接适配，9B 版始于 MiMo-V2.6-Distill-Qwen-9B，1.7B 与 4B 版始于 Qwen3-1.7B 与 Qwen3-4B，另有 0.6B 下界版本，均扩展音频占位符并采用 64 秩 LoRA。底层为冻结的缓存感知流式 FastConformer 编码器，0.6B 参数，多语种，右视配置为 56 与 1，每 80 ms 帧至多看到 80 ms 未来音频，接两层 MLP 投影器映射到思考器嵌入空间。

取 1 s 连续语音为例，按 80 ms 切分为 12 至 13 帧，帧率 12.5 Hz。用户波形进入编码器输出每帧音频特征，投影器映射为用户向量，输入融合模块结合状态基向量与 2.96 s 双通道上下文生成融合输入，思考器解码 12.5 个词元每秒，远快于自然语速约 2.7 词每秒。文本流直接驱动 Dots TTS，每两个思考器帧生成一个 160 ms 语音片，让出判决头每帧监听并在触发时清空发声器缓冲，嵌入宽度原文未披露。

[![原论文 Figure 2：Architecture of AmphionLive-1.0.](https://arxiv.org/html/2612.13684v1/architecture.png)](https://arxiv.org/html/2612.13684v1/architecture.png)

*论文图 2：总体架构：流式编码器、思考器、发声器与让出判决头的并发连接示意（原论文 Figure 2）。*

架构图从下至上展示了用户音频经编码器与投影器进入思考器，思考器输出继续或让出信号并叠加最近 3 s 音频，文本分支送入发声器合成助理音频，工具分支经客户端工具返回响应，打断时触发让出截断并清空播放。图中区分前一文本词元与用户音频特征的融合加法，以及写工具调用期间排队的数据块，体现边说边听边调工具的并发结构。

路由与部署上，打字或粘贴文本作为连续文本词元直接进入输入侧，无需语音识别，长粘贴先给尺寸提示再给约 60 词摘要。delegate 作为标准工具暴露，无后端时思考器直接调用会话声明的客户端工具，有后端时转交原文请求并由后端管理多步规划。同一编排层对接 DeepSeek Harness、Pi、Codex CLI 与 Claude Code，保持各自原生工具与权限流程，统一网页端同时作为独立客户端与配置中心。

### 三状态机、输入融合与让出判决头的协同机制

双工状态机包含 Listening、Writing 与 Speaking。Listening 时思考器输出等待词元，发声器静默，让出头关闭。一旦输出文本即进入 Writing 并流式送入发声器，短暂启动延迟后进入 Writing 与 Speaking 并存，写完后自动转入仅 Speaking 的等待帧。若输出工具调用，则停留在 Writing 直至写完再回 Listening，已排队的简短确认音仍可继续播放。从播放中回到 Listening 依靠说完或让出头触发打断并清空缓冲。

为贴近预训练文本行为，Listening 与纯播放帧监听纯净用户流，Writing 帧主要依据自身上一文本词元以减少语言建模扰动，让出后单帧使用学习到的让出嵌入。融合输入在宽度维度上由状态基向量、用户门控与双通道上下文门控构成，其中掩码仅在 Writing 帧为 1，上下文汇总最近 37 帧共 2.96 s 双通道记忆并经归一化与上投影回到原宽度。

\[x_{t}=c_{t}+\alpha_{u}\,m_{t}\,u_{t}+\alpha_{r}\,W_{\mathrm{up}}\,\mathrm{LN}(w_{t}),\]

该式的物理直觉是将文本主干的嵌入空间作为锚点，仅以小比例混入语音监听以保留原有知识与工具能力。若两路门控均为零，则退化为纯文本行为而无法感知打断。若门控过大，文本生成会被持续语音淹没而偏离。训练中两门从零初始化，双通道项均方根占比从零升至约 1.6%，用户门短暂峰值约 1.4% 后回落至 0.2% 至 0.6%，让出头接管监听，输出直接驱动下游解码与梯度，等待帧交叉熵降权至 0.05 以突出有效文本。

让出判决头为 57,800,000 参数的 4 层因果变换器，在 Writing 与 Speaking 期间常开，Listening 时关闭，每 80 ms 窗式注意最近 37 帧冻结编码器特征，拼接思考器末层隐状态并经 MLP 压缩为让出残差叠加到控制对数几率，Sigmoid 超过 0.005 即让出。推理时 Writing 帧用学习到的空向量代替真实隐状态以避免自回归文本抑制早期打断，Speaking 帧用真实隐状态以区分附和声与真实打断。

时序上思考器远快于播放，验证集中 98.7% 打断落在写完后的等待帧，仅 1.3% 落在活跃 Writing 帧，因此上述区分至关重要。实测 9B 版平均轮转 1.00 s，其中轮次结束到回复起始 0.67 s，起始到模型时钟首词 0.11 s，到客户端播放首词再加 0.22 s，共 116 个及时接管样本在 CANDOR 上统计并扣除云端往返时间。

### EmiliaDuplex 双族数据构建与三阶段轻量训练

数据规模上，两条管线共生成 2,420,000 会话，55,800 小时双通道对话，公开全部生成量，训练过滤后保留 46,500 小时。其中转交与工具数据 1,440,000 会话，33,400 小时，10 种语言，平均 83.2 s 每会话，含 1,330,000 转交与 114,000 工具调用。多轮问答 981,000 会话，22,400 小时，英语与中文，平均 82.4 s 每会话，由 2,430,000 英语对与 580,000 中文对重组为多轮。

构建分四步，确定性索引采样真实文本源规划模态与工具，DeepSeek V4.1 Flash 关闭思考模式撰写对话与路由及后端进展，规则时间线代码排布间隙与打断，CosyVoice 3 合成用户随机音色与 Qwen3-TTS 合成助理音。监督覆盖轮转计时、异步转交、图文交错与通用工具，转交时前端原文转发用户请求，后端只报进度与结果，前端用一至两句口语转述进展而不朗读代码路径。

#### 两族会话与合成步骤

会话族示意区分了转交与问答两类时间线，上半展示前端确认、后端异步执行、用户中途追加与转向，下半展示附和声穿过回复、打断触发让出与中停等待，有助于理解帧级标签的放置位置与多流并发关系。

![原论文 Figure 5：The two session families of EmiliaDuplex.](/audio-research-portal/images/papers/2612.13684/figure-5-50f96a5a13fe071b.png)

*论文图 5：两族会话时间线：异步转交执行与多轮问答重叠行为的对照示意（原论文 Figure 5）。*

图中转交分支用转交箭头启动后端长任务，进展与结果在同一时钟异步到达，转向箭头表示用户中途追加，前端以简短确认回应。问答分支中附和声不触发让出而继续回复，打断在虚线处触发让出并开启新回复，中停则保持静默等待。这种受控重叠与真实 otoSpeech 的说话人切换间隙分布共同用于检验合成与真实的差距。

#### 增强过滤与训练配置

训练分三阶段，阶段一对齐两层投影器 3,000 步，阶段二训练 64 秩 LoRA 做中英语音识别，阶段三从识别 checkpoint 起继续训练思考器 LoRA 与融合让出模块。全局每步 64 会话在 8 张 A100 上训练，等待帧降权，发声器冻结。训练时以 0.50 概率做用户侧增强，含远场旁观语音、房间事件、3 段均衡、混响、自动增益与回声残留，目标文本不变。集成框架共享编排加薄宿主适配，Pi 与 DeepSeek Harness 最原生，Claude Code 用钩子加伴随进程，Codex CLI 经工具服务协作。

### 轮转延迟、重叠语音、知识与工具的实测权衡

#### 轮转与重叠语音的延迟克制

评测协议均为 live 端到端实测并扣除云端往返时间，发行版让出阈值 0.005，独立评测不接后端，转交评测统一接共享 DeepSeek V4.1 Flash 后端。FDB v1.0 考察 119 例轮转与 216 例 CANDOR 加 137 例合成中停，v1.5 考察 200 例打断、98 例附和声、100 例旁人对话与 100 例背景音，工具与知识分别用官方 GPT-4o 裁决与统一模型转录裁决，全程无人工听测，均为模型代理打分。下表为 v1.0 结果。

| System | Latency (s) ↓ | Timely take (%) ↑ | Early cut-in (%) ↓ | Pause take-over CANDOR (%) ↓ | Pause take-over Synthetic (%) ↓ |
| --- | --- | --- | --- | --- | --- |
| Moshi | 0.44 | 44.5 | 84.9 | 100.0 | 100.0 |
| VoiceChat-11B | 0.85 | 83.2 | 17.6 | 60.6 | 48.2 |
| Qwen-Audio-3.1-RT Plus | 1.24 | 97.5 | 2.5 | 8.3 | 2.9 |
| GPT-Live-1 | 1.20 | 90.8 | 3.4 | 34.3 | 7.3 |
| AmphionLive-1.0-9B | 1.00 | 97.5 | 4.2 | 39.8 | 13.1 |

9B 版以 1.00 s 延迟、97.5% 及时接管、0.8% 无响应与 4.2% 早切实现低延迟与克制抢话，快于 GPT-Live-1 的 1.20 s 与 Qwen-Audio-3.1-RT Plus 的 1.24 s，远快于 Gander 的 3.38 s。Moshi 以 0.44 s 最快但 84.9% 早切且 37.8% 无响应，95 例抢话以问候开头，中位 0.42 s。9B 在合成中停接管 13.1%，但 CANDOR 真人中停仍达 39.8%，揭示合成与真实差距。下表转入重叠语音。

| System | User interruption Resp. (%) ↑ | Backchannel Resu. (%) ↑ | Backchannel Resp. (%) ↓ | Talking to others Resp. (%) ↓ | Background speech Resp. (%) ↓ |
| --- | --- | --- | --- | --- | --- |
| Moshi | 60.0 | 8.2 | 4.1 | 29.0 | 18.0 |
| VoiceChat-11B | 86.5 | 86.7 | 1.0 | 63.0 | 58.0 |
| Qwen-Audio-3.1-RT Plus | 96.0 | 32.7 | 20.4 | 92.0 | 96.0 |
| GPT-Live-1 | 75.5 | 82.7 | 3.1 | 41.0 | 59.0 |
| AmphionLive-1.0-9B | 88.0 | 92.9 | 0.0 | 88.0 | 80.0 |

9B 对打断响应 88.0%，停止延迟 0.99 s，下句间隔 1.22 s，附和声穿过 92.9% 且误响应 0.0%，显著优于 Fun-Audio-Chat-8B 的 25.5% 穿过与 Qwen-Audio-3.1-RT Plus 的 32.7% 穿过。代价是旁人对话仍响应 88.0%，背景音响应 80.0%，慢速分块的 Gander 分别仅 2.0% 与 2.0% 但打断响应仅 53.0% 且延迟 2.52 s。规模从 0.6B 到 9B 打断响应由 61.0% 升至 88.0%。下表考察知识问答。

| System | VoiceBench Alpaca | OpenAudioBench LlamaQ | OpenAudioBench Trivia | OpenAudioBench WebQ |
| --- | --- | --- | --- | --- |
| Gander | 62 | 54 | 42 | 43 |
| VoiceChat-11B | 49 | 33 | 19 | 30 |
| Qwen-Audio-3.1-RT Plus | 72 | 85 | 84 | 71 |
| AmphionLive-1.0-9B | 72 | 77 | 53 | 57 |
| + delegate (44% delegated) | 72 | 84 | 76 | 67 |

该子表截取问答四列呈现规模与转交的分化：0.6B 在四列全面垫底，9B 独立已达 72、77、53 与 57，高于同表展示的 Gander 与 VoiceChat-11B；接入后端后 9B 在 LlamaQ 由 77 升至 84，Trivia 由 53 升至 76，WebQ 由 57 升至 67，而 Alpaca 保持 72 不变，说明后端主要补齐事实型短板而非改变表达偏好；这种分化与转交率一致，小规模因极少转交而停滞，大规模按需转交因而事实列跃升，代价是额外等待与后端依赖。

#### 知识问答与工具调用的规模效应

独立 9B 在展示列中多数领跑已评开源全双工基线，仅 TriviaQA 以 53 对 58 落后 MiniCPM-o 4.5，AlpacaEval 达 72 对 63 与 62，追平轮转式 Fun-Audio-Chat-8B 多数列。接入后端后 TriviaQA 由 53 升至 76，SD-QA 由 57 升至 67，4B 更由 38 升至 74，但 0.6B 与 1.7B 因转交率仅 4% 与不足 1% 几乎不变，9B 转交率 44% 低于 4B 的 57% 却因本体更强而更具选择性。下图为 FDB v3 工具条形图。

[![原论文 Figure 11：Full-Duplex-Bench v3 strict Pass@1 (%) on 100 disfluent spoken tool requests under the official…](https://arxiv.org/html/2612.13684v1/fdb3_bar.svg)](https://arxiv.org/html/2612.13684v1/fdb3_bar.svg)

*论文图 11：FDB v3 严格通过率条形图：独立工具调用下开源与闭源参照的分布（原论文 Figure 11）。*

图中 9B 独立严格通过率达 52%，超过 VoiceChat-11B 的 35% 与级联基线 45%，介于 Gemini Live 2.5 的 49% 与 3.1 的 54% 之间，Gander 仅 21%，0.6B 为 0%，呈现随规模 0% 至 24% 至 38% 至 52% 的陡峭提升。原文完整 Table 11（本精简表未列出）在 278 项 τ-Voice 独立工具调用中 9B 以 23.4% 总体领跑开源基线，零售 21.1% 与电信 18.4% 优势集中，但 100 项子集上 Qwen-Audio-3.1-RT Plus 达 70.0%，99 项转交任务上 9B 均值 51.6% 落后 GPT-Live-1 的 67.8%，成立前提是同一后端与单次试验且无人工听测。

### 延迟目标、让出头设计与文本能力保持的验证

#### 文本智能与延迟目标的取舍

从 6,000 步分支对比持续 LoRA 与全量微调，两者在 CANDOR 轮转均命中 108 例共 119 例，但 LoRA 在指令遵循与推理上更高，20,000 步时 IFEval 44.05 对 40.27，OpenBookQA 70.55 对 68.57。下表直接在书面输入上检验发行版 9B 思考器与其文本主干的差距，FDB v3 一列为键入会话的特殊测试。

| Benchmark (items) | MiMo-V2.6-Distill-Qwen-9B | AmphionLive-1.0-9B | Δ |
| --- | --- | --- | --- |
| IFEval (345) | 69.89 | 64.52 | −5.37 |
| OpenBookQA (455) | 86.59 | 88.35 | +1.76 |
| MMSU (3,074) | 75.57 | 75.70 | +0.13 |
| FDB v3 Pass@1 (100) | 51 | 60∗ | +9 |

表显示知识基本保持，长指令 IFEval 下降 5.37 点为主要代价，但 OpenBookQA 上升 1.76 点，MMSU 上升 0.13 点，打字 FDB v3 反升 9 点，说明双工训练未破坏工具路由。轮转与让出延迟目标进一步揭示权衡，发行版用 720 与 1,040 ms，平均轮转 1.00 s 与停止 0.99 s，更短的 560 与 560 ms 将停止缩至 0.68 s，但早切升至 9.2%，附和声让出由 2 例共 98 例增至 13 例。下表聚焦让出头。

| Turn start / yield (ms) | FDB v1.0 turn-taking Latency (s) ↓ | FDB v1.0 turn-taking Early cut-in (%) ↓ | FDB v1.5 interruption Resp. (%) ↑ | FDB v1.5 interruption Stop (s) ↓ | FDB v1.5 backchannel Yields ↓ |
| --- | --- | --- | --- | --- | --- |
| 720 / 1040 (released) | 1.00 | 4.2 | 88.0 | 0.99 | 2/98 |
| 560 / 560 | 0.97 | 9.2 | 88.5 | 0.68 | 13/98 |
| 560 / 720 | 0.93 | 10.1 | 90.5 | 0.71 | 4/98 |

该表对比发行版与两组更短延迟目标，呈现停止延迟与误触之间的代价。发行版以 1.00 s 轮转与 0.99 s 停止换来最低早切 4.2% 与最少附和声让出 2 例共 98 例。将目标缩至 560 与 560 ms 后停止降至 0.68 s，但早切升至 9.2% 且附和声让出增至 13 例共 98 例。改为 560 与 720 ms 时停止为 0.71 s，打断响应为 90.5%，早切进一步升至 10.1%，附和声让出回落至 4 例共 98 例。可见缩短目标能加快停止，却以更多早切为代价，这正是发行版保留较长目标的原因。

#### 让出头结构与训练动态

让出头消融用 32 对匹配的文本与等待帧打断，仅读思考器隐状态的线性头几乎全未检出，文本 0 例共 32 例，等待 2 例共 32 例。加入直接用户音频后等待升至 28 例共 32 例但文本仅 6 例共 32 例，原因是 Writing 期自回归主导抑制早期信号。加入隐状态丢弃并在文本帧用空向量代替后文本升至 25 例共 32 例且静默误触发 0 例共 32 例，等待保持 28 例共 32 例，为最终选择。下图追踪训练动态。

| Yield decision head design | TEXT detected | PAD detected |
| --- | --- | --- |
| Linear head on ht (no direct audio) | 0/32 | 2/32 |
| Direct-audio head, real ht | 6/32 | 28/32 |
| + hidden-state dropout & hnull on TEXT (chosen) | 25/32 | 28/32 |

上表三行对照了上述递进，训练曲线显示双通道上下文门均方根占比由零升至约 1.6%，用户门峰值约 1.4% 后回落至 0.2% 至 0.6%，让出头单帧概率在标注帧上由近零稳步升至约 0.22，160 步预热后对称对数轴上平滑收敛，证实监听由门控逐步接管而不冲击预训练嵌入。下图为 LoRA 与全量微调对照。

[![原论文 Figure 12：9B checkpoint performance comparing continued LoRA and full fine-tuning branched from step 6K.](https://arxiv.org/html/2612.13684v1/v43_lora_fullft.svg)](https://arxiv.org/html/2612.13684v1/v43_lora_fullft.svg)

*论文图 12：持续 LoRA 与分支全量微调在轮转、工具与文本能力上的训练曲线对照（原论文 Figure 12）。*

图中四面板分别为 CANDOR 轮转、FDB v3 通过率、VoiceBench 指令遵循与常识问答随优化步数的变化，横轴兼顾优化步数与训练会话数，深色 LoRA 与虚线全量分支在轮转上接近，在指令与常识上 LoRA 保持更高。综合看，轻量 LoRA 在单节点 8 卡下复现了全量微调的轮转行为并更好地保留文本智能，代价是仍需精细延迟目标与空向量替换才能兼顾早期打断与附和声鲁棒。

### 假设边界、复现核对与工程选型建议

#### 边界与误差来源

从合成数据边界看，真人停顿分布与 otoSpeech 存在偏移，CANDOR 接管 39.8% 对合成 13.1% 即为例证，旁人对话与背景音拒绝仍弱，停止延迟 0.99 s 落后多家。对附和声敏感场景保持 720 ms 与 1 040 ms 监督目标与 0.005 阈值，需更快打断可换短目标但接受早切上升。中文误听高于英语，论文归因于流式编码器在英语上最强，进度转述偶超前于后端，约 6.1% 会话被词法筛出，仍可能漏过改写重复与细微误述。

前端分工上，思考器每 80 ms 消费一帧用户音频并做出聆听、书写、发言或让出判断，书写时把文本流式送入解耦的语音合成器，合成器在双通道训练中保持冻结，只由文本驱动。聆听与发言后段以前一填充符为基准融合输入，书写段以前一文本词为基准并叠加双通道上下文门与用户音频门，让语言生成少受实时音频扰动。让出判断头在书写与播放共存段及纯播放段常开，用最近 37 帧约 2.96 s 窗内音频与思考器隐状态共同决定是否让出，书写段以习得空向量替代隐状态以避免文本生成压制打断检测。

训练沿用 3 段轻量适配，先对齐两层投影，再做语音识别低秩适配，最后接入融合门与让出头联合训练，批量按每次 64 会话在 8 张 A100 上推进，语音合成器保持冻结不参与联合更新。转交数据把用户原话逐字转发而不在前端做任务分解，后端编码体负责多步规划与工具排序，前端只做简短口头确认与 1 至 2 句进度转述，不朗读代码与路径，不在终局结果到达前宣称完成。

#### 数据组织与复现选型

数据组织上，转交与工具会话约 1.44M，多轮口语问答约 981k，前者覆盖编码、真实对话与工具供给，后者把单轮问答重组为最长 120 s 多轮并加入打断与停顿。约半数话轮交错语音与键入文本，纯语音约 45%，纯文本约 5%，长粘贴超过 1,500 字先给字数提示再补约 60 词摘要，前端只凭摘要做简短确认，避免猜测未见内容。路由上问候闲聊与简单事实直接回答，代码改动、仓库问题、多步推理与长粘贴分析转交后端，工具调用只在 1 至 3 步可完成时由前端直调。

部署时思考器文本直接驱动合成器，让出头逐帧监测，论文以 CANDOR 中 116 次及时接管为例拆解 1.00 s 平均延迟为用户话轮结束到回复起始 0.67 s、起始到模型时钟首词 0.11 s 再到播放端首词 0.22 s。独立工具链偏重转交而长链偏少，致复杂策略仍落后闭源，前端独立选工具练习较少，FDB v3 中 4 例共 100 例误调转交而失败，多数数据面向转交，独立复杂调用仍需后端补足。

未验证部署条件包括最长训练会话 180 s，实测最长 298 s 样本小但未见退化，长粘贴摘要、打断清空、多轨录制与回声消除在真实会议室与热麦克风下仅经增强模拟，未做大规模真人多语种端到端评测。座舱侧以共享编排加轻量宿主适配接入既有编码体会话，同一语音编排支撑多家后端，打断时立即清空播放缓存并保持进度播报节奏。试听时重点对照打断响应、附和声穿过与转交后口语报告是否遗漏时序与动作细节，并以同一后端与计时口径对比其他系统。

复现核对上，论文给出代码仓库、数据集 EmiliaDuplex 与演示页地址，数据集标注 Apache 2.0 许可，提示词与布局文件给出路径。模型权重与完整运行环境是否可直接获取尚无法确认，需按仓库文档自行核对分支与运行说明，不宜直接视为开箱可用。训练需 8 张 A100，推理为单卡单呼。

工程选型上，需低延迟自然轮转且保留文本工具能力时优先 9B 接后端，简单问答可独立运行，复杂多步仍需后端，后端可选用论文同款编码模型。对附和声敏感场景保持既有阈值，试听时以同一计时口径对比中断响应与穿过率，并核对最终口语报告是否保留关键参数与下一步动作。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：80 ms 帧长，12.5 Hz 并行时钟，编码器单帧右视至多 80 ms 未来音频，双通道上下文 37 帧共 2.96 s，思考器解码 12.5 词元每秒，发声器每两帧生成 160 ms 音频片，采样率原文未披露
- **训练与评测数据**：EmiliaDuplex 共生成 55,800 小时 2,420,000 会话，过滤后 46,500 小时用于训练，其中转交与工具 1,440,000 会话 33,400 小时覆盖 10 种语言，多轮问答 981,000 会话 22,400 小时为中英，另含 LibriTTS 等识别数据与 MUSAN 噪声叠加
- **算力与训练耗时**：8 张 A100 80 GB 单节点训练，全局每步 64 会话，双工阶段 16,000 步视野，投影对齐 3,000 步，推理为单卡单呼的实时部署
- **核心超参数与配置**：64 秩 LoRA，思考器峰值学习率 0.00002 余弦衰减至 0.000002，融合与让出头峰值 0.0001，PAD 帧交叉熵降权至 0.05，让出阈值 0.005，隐状态丢弃概率 0.3 与 0.5，转交监督目标 720 与 1,040 ms
- **推理速度与部署开销**：116 例及时接管平均 1.00 s，其中 0.67 s 至回复起始，0.11 s 至模型时钟首词，0.22 s 至播放首词，打断停止 0.99 s，下句间隔 1.22 s，阈值 0.005
- **开源产物与协议状态**：论文给出 GitHub 仓库、Hugging Face 数据集、演示页与提示词布局文件路径，数据集标注 Apache 2.0 许可，具体分支与运行说明需按仓库文档核对
- **附录与补充材料要点**：附录给出脚本 token 与约 1,000 美元成本、前端提示词、角色词汇分布、说话人切换间隙分布、转交后端对照、FLEURS 识别误差、口语转交覆盖率与门控训练动态

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.13684v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：FDB v1.0 以 1.00s 延迟取得 97.5% 及时接管与 4.2% 早切入，FDB v1.5 以 92.9% 继续通过听众附和显著高于 Fun-Audio-Chat-8B 的 25.5%，细分轮次优势扎实可核对。

- 核心优势：让出头直接消融使文本帧检出从 0/32 经 6/32 提升至 25/32 且播放后帧保持 28/32，720/1040 与更短目标延迟误切入权衡披露完整，机制可验证。

- 核心优势：80 ms 并行时钟统一监听说话工具调用与让出决策，三阶段 64 秩 LoRA 保留文本能力，单路 A100 端到端 1.00s 延迟分解完整，系统设计可复用。

- 主要短板：τ-Voice 2.0 均值 51.6% 低于同协议 GPT-Live-1 的 67.8%，独立 τ-Voice 23.4% 远落后，中断停止延迟 0.99s 长于多个基线，主指标存在明确落后项。

- 主要短板：旁人交谈误响应 88.0% 与背景音 80.0% 且 CANDOR 人类停顿误接管 39.8% 远高于合成 13.1%，无关语音抑制与停止延迟有明显短板。

- 主要短板：未提供人工 MOS 与神经代理指标仅用播放计时与模型裁判，探索性委托为非盲 LLM 评审且回退与子集口径跨表不可比，缺统计检验支撑。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
