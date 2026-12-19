---
title: "Project Alicization Technical Report: Building ALICE, a Modular Full-Duplex AI Companion with Long-Term Memory and Expressive Speech"
date: 2026-12-18
draft: false
tags: [全双工语音交互, 规则与词典方法, 语音代理规划与工具使用, 轮次切换, 软件工具]
categories: [论文速递]
description: "ALICE 用单调纪元控制器把流式监听、暂停时草拟、回合门控工具、长期记忆和三语可控合成拼成模块化全双工语音助手，主要收益来自早准备、晚提交，代价是完整陪伴、在线声学分支与消费级显卡部署尚未一起验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28911"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "全双工语音助手如何先准备、后承诺，并把长期记忆与可控合成接到同一回合"
paper_digest_original_title: "Project Alicization Technical Report: Building ALICE, a Modular Full-Duplex AI Companion with Long-Term Memory and Expressive Speech"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28911v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28911v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28911v1.pdf"
paper_digest_version_manifest_sha256: "835f4553fe56699a252340cfe23e8a05eb9bdd5a33619f7daec5d90f3a6abbe2"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"artifact","id":"artifact.software","label":"软件工具"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "ALICE 用单调纪元控制器把流式监听、暂停时草拟、回合门控工具、长期记忆和三语可控合成拼成模块化全双工语音助手，主要收益来自早准备、晚提交，代价是完整陪伴、在线声学分支与消费级显卡部署尚未一起验证。"
paper_digest_reader_sections: [{"heading":"短暂停顿、插话与长任务为何不能共用固定静音阈值","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"单调纪元控制器把并行监听、先草拟与后承诺放在一条时间线上","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"发言权判定、工具写入与慢任务都受同一回合门控","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"记忆先检索证据再做排名融合，离线巩固受遗忘标记约束","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"三语可控合成在冻结基座上训练 LoRA 和 GRPO 适配器","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果在冻结配置下成立，但裁判、单次试验与神经指标各有边界","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"逐项消融显示前端融合与回合门控有效，声学分支和主动陪伴有代价","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论只覆盖已测条件，完整在线陪伴与消费级部署还需单独验证","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Project Alicization Team"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiangxiang Ji"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chang Zeng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xuan Shi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Junqing Ma"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chuanbo Hua"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xuehao Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jun Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaolong Lin"}]
paper_digest_abstract_sha256: "38cb4e497609cad75b1ec52b96a870529427bf0fbd51ccf965e60fcd8a391007"
paper_digest_sidecars: {"citation.bib":{"sha256":"ce6c049f56d72cf237eed495ffe4c1ad8fbff006d774e2b7fde27a16aa74cbcf","url":"/audio-research-portal/client/papers/2026-12-18/2612-28911/citation.bib"},"citation.json":{"sha256":"7bbc848b92e16bc73a947412a3413c0d0e640224f6c27781bcbf158f82e388a0","url":"/audio-research-portal/client/papers/2026-12-18/2612-28911/citation.json"},"citation.ris":{"sha256":"810ff5f1c98a2d238d3d713ac44573c30693d5de3a1b742c85fd6a0101864199","url":"/audio-research-portal/client/papers/2026-12-18/2612-28911/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fc016588d3715f2aed69386a0234b7ed6890e5f8084614148565421f47f01a47","url":"/audio-research-portal/client/papers/2026-12-18/2612-28911/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "841242052889664c0f4cfc954077c761bb5d98893d49af5b552cea3b7c95d2c8"
paper_digest_api_reader_plan_sha256: "7dc9fa88c6550b5482ceeae752c22954bc772b55d68ab97abb04b7b9ce72e249"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "90c363c82fb9fecee43a6af456c9297c4f9d15ed4183e1a88c10557abfea71e9"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "53b2688f440c02c3c0a707ad90ceb1665e34138a5b6aba5f4bd65ad195b1b767"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e454275e8c212ce1e45ca04f7d4a0ff062bee7659b123e5031df260c95c7e816"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7d00cb8b04acee2de9ae1832f54bc7b2654846dcb699b526ed43fd56eb022bd8"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 全双工语音助手如何先准备、后承诺，并把长期记忆与可控合成接到同一回合

> 英文题目：*[Project Alicization Technical Report: Building ALICE, a Modular Full-Duplex AI Companion with Long-Term Memory and Expressive Speech](https://arxiv.org/abs/2612.28911v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究产物**：[软件工具](/audio-research-portal/papers/?concept=artifact.software)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.3/10** | 创新 7.4/10 | 技术严谨 7.5/10 | 实验充分 7.3/10 | 清晰度 7.0/10 | 影响力 7.2/10 | 开源 8.0/10 | 可复现 5.8/10 | 工程/实践 5.5/10


## 👥 作者与机构

- Project Alicization Team：机构信息未能从 arXiv PDF 文本可靠映射
- Xiangxiang Ji：机构信息未能从 arXiv PDF 文本可靠映射
- Chang Zeng：机构信息未能从 arXiv PDF 文本可靠映射
- Xuan Shi：机构信息未能从 arXiv PDF 文本可靠映射
- Junqing Ma：机构信息未能从 arXiv PDF 文本可靠映射
- Chuanbo Hua：机构信息未能从 arXiv PDF 文本可靠映射
- Xuehao Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Jun Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaolong Lin：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 全双工语音助手需在 16 kHz 音频流上同时处理亚秒级打断、停顿与修正、旁支话语和背景噪声，并衔接长程推理与外部工具。固定静音计时会在犹豫处过早结束回合，阻塞式工具调用会让合成与执行串成无声等待，持续街道或交通噪声又会使递归语音活动检测漏掉起始点；若再让音色、内容与回合状态相互耦合，背景人声或尚未提交的外部写入就可能在用户收回话语权后错误触发。

**核心思路与方法架构：** ALICE 的核心是“先投机准备、后提交”：单调递增的回合版本号（epoch）贯穿播放、历史、工具与外部任务，新回合到来即令未播放或未提交内容失效。客户端以 16 kHz、80 ms 包输入，语音活动检测结合流式自动语音识别词线索判断起止，VoxTurn 因果读取韵律和内容并以 Smart Turn 回退，EarFix 仅修补专名而不改变回合控制。首停顿后，Qwen3.8-27B 依据历史与当前转写草拟回复，控制器暂扣首帧音频及外部写入，文本依次经分句、语言守卫、可选翻译、风格标注器（Style Tagger）和共享 Fish Audio S2-Pro 三语合成器。工具按纯调用、急切查询、只读与写入四类策略门控，写入须等确认的安静结束并最多等待 4.0 s 做最终 epoch 与停顿复核；较长任务经 Agent Client Protocol（ACP）交 Claude Code 或 Codex 后台执行，权限只授单次，基准模式关闭委派。

**关键实验与核心代价：** Full-Duplex-Bench（FDB）v1–v3 主运行关闭记忆、人格、think 工具与 ACP 时，ALICE-Live 报告 90.5% 中断响应、72.0% 不流畅工具 pass@1、Gemini-2.5-Flash 评审下的 4.212/5 对话分和 0.589 s 已答回合首音频中位数（p50）。门控消融在 81 条三语不流畅片段上把违规从 18 降至 0，旁支话语后的只读存活从 9/24 升至 23/24。在开启思考模式的统一 1,000 题 Big-Bench Audio（BBA）v1.1 复测中，ALICE 的准确率（ACC）为 96.4%，低于 Sophon-Realtime v2 的 97.7%，显示其并非所有听觉推理设置都占优。资源上，完整栈从 124.7 GiB 未优化基线、经 115.4 GiB 优化 BF16 降至 58.2 GiB FP8；主动陪伴相对匹配消融令 ProactiveBench 的 FIR（误触发率，越低越好）从 18.5% 升至 29.5%，情感标签也会压低中英文说话人相似度。

**适用边界与深读导览：** 这些结果有明确前提：主 FDB 未启用记忆、人格、think 与 ACP，不能外推完整陪伴栈；τ-Voice v1 的 83.4% 来自一次 DeepSeek API 试跑，ALICE-Omni 为离线分支。ALICE Memory Fast 虽以 CPU、零在线大模型调用取得 26.5 ms p50，并在 LoCoMo10 得 77.08%/81.23%，仍受相应主干与评测协议约束；消费级显卡配置由 B300 外推，也不是原生端侧长期运行验证。深读时应重点核查版本号如何阻断陈旧写入、门控在噪声与犹豫边界上的行为，以及思考模式、量化和主动记忆策略对准确率、延迟、显存与误触发的实际交换。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/kkcc-1/Alicization> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：Apache-2.0

- 模型相关资源：<https://huggingface.co/kkcc-x/Alice-Live> — 链接可访问（HTTP 200）；含权重文件（.safetensors）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 短暂停顿、插话与长任务为何不能共用固定静音阈值

语音助手在用户短暂停顿时，可能已经完成转写、起草回复，甚至暂存了日历写入。如果用户紧接着说“提醒我六点……不，还是七点”，在第一次停顿就提交动作，结果就是错的；若一直等用户彻底说完再准备，又会留下明显空白。系统因此要同时做到早开始准备和晚提交承诺。

重叠语音把问题推向发言权判定。助手正在说话或后台执行任务时，新来的声音可能是“嗯嗯” 这类附和声，适合保持播放；可能是持续更正，应立即停播；也可能只是旁人或环境中的语音，系统只处理对助手的发言。固定静音计时器容易把停顿、犹豫和口述标识符误判成结束，阻塞式工具调用还会让播放停住。

更长时间尺度上，个人陪伴还要求记住数月前的偏好，支持本回合更正，按用户与人设隔离记忆、撤回被遗忘事实并按同意发起提醒。语音侧则要在稳定音色上控制情绪和强度。推理可能耗时数秒，打断却要接近即时，记忆快速检索还要压在 50 ms 预算内，这 3 条时间尺度很难用单一端到端模型同时满足。

紧凑的端到端语音模型起播快，却在长推理和工具使用上偏弱；朴素级联保留了语言能力，却容易因工具阻塞、固定静音和背景人声出错。ALICE 选择模块化级联作为实时默认，把推测式准备与最终承诺分开，并预留离线声学分支出接口。它面向的是同一回合内音频、文本、工具写入和后台任务怎样共享一条可取消的时间线这一整体问题。

### 单调纪元控制器把并行监听、先草拟与后承诺放在一条时间线上

#### 整体模块与控制器

运行时把四件事分开：全双工语音核心、带工具与慢推理的语音代理、长期记忆与主动陪伴、三语可控语音合成。所有模块围绕单会话的单调纪元标签协作：每次新用户回合递增纪元，旧回复音频、未发送写入和过期续写都按标签失效；已经提交的外部动作保留，已接受的后台任务走自己的生命周期。

下面沿着一次用户请求在运行时的位置，观察并行监听的 3 条支路、工具门控、记忆读取与语音输出如何在右侧控制器协调下汇合；图中不同颜色对应音频、文本、事件、回复帧和异步后台，重点是各分支的拆分位置与共享门控。

![原论文 Figure 1：VAD, turn detection, and streaming ASR read the 16 kHz audio stream in parallel while addressee…](/audio-research-portal/images/papers/2612.28911/figure-1-872ea72b9fa4f818.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 1）

*论文图 1：模块化全双工语音运行图：并行监听、发言权判定、工具与记忆门控、对话主干和流式语音输出由单调纪元控制器联动（原论文 Figure 1）。*

运行图把 16 kHz 用户音频同时送往噪声鲁棒语音活动检测、VoxTurn 回合判断和流式自动语音识别（ASR），旁路还有 4 类重叠判定；说话人、响度与文本共同决定是否对当前说话人作答。对话主干、思考工具、网页搜索、桌面工具与后台代理共享工具门，合成前再经过断句、语言守卫和风格标注。预留的 AudioLM 接口目前尚未评测。

#### 1 秒输入在各分支上的去向

取刚好 1 s 的输入作具体样本。16 kHz 采样率对应 16,000 个脉冲编码调制（PCM）采样点；客户端每包 80 ms，即每包 1,280 个采样点，1 s 跨 12 个完整包再加第 13 包的一半。3 个监听分支并行读取这条流，语音活动检测尽早报起点，识别的词在弱信号时补充证据，VoxTurn 与回退的 Smart Turn 从韵律和内容判断是否轮到用户说完。

转写文本先经 EarFix 匹配分层词表并由本地对话模型评分姓名与技术词修复，而回合判断继续使用原始音频，修复只改转写。到达停顿后，话语结束分类器与暂停策略处理半句犹豫；静音达到 200 ms 并越过去抖，系统可以开始推测式起草和流式合成。这个方向沿已到达音频向前预生成，作用时刻落在最终回合确定之前；用户继续说话时，未播放草稿和未派发写入直接取消。

起草时，对话模型接收本回合转写、近期历史、人设卡和按用户—人设隔离检索出的证据卡；工具调用另行进入门控，只有已确认内容进入历史。回复生成后，断句器按子句切分，语言守卫在检测到语言漂移时请求一次重生成，风格标注器给每子句加情绪与发声事件。三语共享的语音合成产生每帧 10 个离散码、帧长 46.4 ms 的音频帧；1 s 对应约 21.55 帧，整帧流需进入第 22 帧，码本大小与码向量维度原文未披露。

音频帧经流式编解码解码为 44.1 kHz PCM，进入播放器预缓冲；400 ms 缓冲相当于 44,100 × 0.4 = 17,640 个 PCM 采样点，随后驱动扬声器、可选 360° 头部相关传输函数空间化与虚拟形象。以上 1 s 输入产生的回复长度由工具和推理决定，可能延长整条时间线。文中只给出 Qwen3-ASR-1.7B、Qwen3.8-27B、可选 30B-A3B 混合专家分支及各模块名称，识别中间张量、对话隐层、嵌入维度和码本维度均未披露。

### 发言权判定、工具写入与慢任务都受同一回合门控

#### 谁在何时说话以及何时可以起播

识别之前先要判断谁在何时说话。系统用抗漂移的 Silero 语音活动检测与流式识别词证据并行找起点；开启回合时登记当前目标说话人的零样本嵌入，有状态跟踪器再合并说话人匹配、响度、时长和短词线索，对模糊重叠进行 2 次复查。持续更正会打断播放，短促附和声如“mm-hmm” 或“うん” 保持播放，旁人或背景语音保持现有回合状态。

VoxTurn 因果读取韵律和内容，Smart Turn 作回退；话语结束分类器帮助暂停策略区分说到句中犹豫和真正结束。系统在静音去抖后先起草并准备音频，真正播放仍要等最短停顿和客户端缓冲满足。若用户恢复说话，控制器取消未释放草稿；已播放子句的迟到确认仍可记入已确认历史，同时已取消内容保持停用。

#### 工具有 4 类策略，慢任务有取消边界

工具分 4 类策略：纯工具调用立即运行；急切查询跳过话语结束分类器的等待，但仍尊重继续说话的弱信号；只读查询等待回合释放并可跨附和声存活；写入必须等确认且安静地结束。每轮有多个调用时采用其中最严格策略，未知工具和所有桌面动作一律按写入处理。待写操作最多等待 4.0 s，期间再做最终纪元与停顿检查；旧纪元、被阻塞或未解决的写入一律丢弃。

双速语音推理用于长任务。规则命中后，分类器在模型起草时提前分诊思考求解器，开场子句最多保留 250 ms；提前得到肯定决定时，以求解调用替换草稿，再执行其他工具；偏晚、否定或失败则原样释放已缓冲草稿。求解器按无人设方式运行，最多走 8 个短步骤，只可用经批准运算的计算器与固定日期字段的日历工具，模型自写代码始终禁用；插话会关掉连接以停止推理，超时返回固定的无答案回复。模型级思考与这里回合内的思考工具是两件事。

网页搜索按只读策略运行，先回执，等发言权空闲再播结果，每段网页内容只作引用数据，工具授权仅来自用户与本机策略。公告需满足无人说话、生成与播放均空闲、上一回合已结算及必要安静与间隔条件；播放前取消最多重新排队 2 次，一旦开始播放，插话即停且保持停止状态。

更长的外部任务经 ACP（Agent Client Protocol，代理客户端协议）交给 Claude Code 或 Codex。任务在写入门处才真正派发，因此句中被更正的委派会停在派发之前；任务一旦接受，用户可继续对话，摘要回到空闲公告队列。客户端立即返回任务标识与已接受、排队或拒绝状态，支持最多 8 条后续提示、取消在用或排队任务，最多同时跑 3 个，评测模式禁用。

后台代理在配置工作区的独立进程组运行，环境白名单排除主机秘密，客户端只开放代理通信，文件系统、终端与额外工具服务保持关闭；代理沿用自身权限模式。权限请求每次单独处理，只发送仅本次允许或仅本次拒绝，始终排除始终允许选项；两项单次选项均缺失时执行取消。请求 300 s 后过期，取消或崩溃时立即失效。桌面桥最多暴露 24 个带结构校验的桌面工具，无服务器外壳，对不可信结果默认限 20 s 和 16 KB，超时、插话或断开均取消。

### 记忆先检索证据再做排名融合，离线巩固受遗忘标记约束

#### 3 层存储与两个写入门

记忆分 3 层。内存中的会话笔记每六回合刷新；会话结束后，两个异步门向每用户只追加的 SQLite 账本写入：门一挑显著画像事实、近期待办和摘要，门二保留带逐字引文与时间戳的类型化原子记录。按用户—人设隔离的角色库限制每次读取，优先级置顶让过敏与安全信息持续可用；遗忘墓碑使匹配事实和原子记录失效，并阻止离线整理把它们复活。

账本记录撤回操作，可回滚整理更新，用户已要求遗忘的内容在回滚后仍保持失效。提议与安全规则由账本中的原始引文和写入时间直接约束，离线推导因此可审计；热索引与冷档案共同受同一墓碑约束。

#### 快速检索、深度重排与主动陪伴

在线快速层并发查询 5 个 CPU 本地通道：词面检索与多语 E5 找文本，时间和语音通道找回日期及口语变体，实体图连接提及。这里要先区分检索与融合：5 路先各自检索排序，再用倒数排名融合把名次合到一起，按回合成证据卡，在线阶段保持零大语言模型调用。深度层只放在 50 ms 预算之外的路径，可增加最多 2 次检索时规划调用，并用本地交叉编码器重排。

离线整理每天最多调用 4 次大语言模型：D1 对照引文核查派生事实，D2 调和跨会话变化，D3 把证据聚成主题场景且改用纯规则聚类。实时语音一恢复，整理立即让出。主动陪伴由 SpeechStyleDNA 从画像或网页文本提取风格；主动门核对同意、关闭或横幅或语音 3 种投递方式、安静时段和冷却时间，用户先说话就撤回提醒。朋友、咨询者模式之外还有三语危机守卫，暂停外呼并把痛苦信号转向求助资源。

### 三语可控合成在冻结基座上训练 LoRA 和 GRPO 适配器

#### 从对话文本到韵律标签

三语合成分支共用 Fish Audio S2-Pro 基座，在共享模型上为日语、中文和英语各加载约 336 MB 可切换参数。对话模型只输出普通子句；合成路径上的风格标注器先剥掉多余方括号标签，再预测情绪并插入发声事件，使控制标记留在合成路径，对话历史保持纯净。

4 个标签对应高兴、愤怒、悲伤和惊讶，可放在句中改风格；0.1 MB 强度权重支持连续调节与 4 个预设。另有笑声、叹气、哭泣和用于耳语的分类器自由引导。日语前端用确定性假名覆盖解析汉字，如“水神” 可指定读法；低置信度风格转移可以继承上一子句的表达。

#### 两阶段训练、冻结范围与推理服务

训练分两阶段。阶段 1 在慢速与快速 Transformer 上拟合 255 MB 监督 LoRA，语料约 100 小时日语加中英合计 35–40 小时，覆盖匹配说话人、带标签中性句、过渡、发声事件、耳语和无标签样本。阶段 2 冻结其余权重，只训练 81 MB 慢速 Transformer 适配器，用 GRPO 对多目标语音奖励优化零样本控制对齐；主干语音能力来自冻结基座，新增参数承担任务适配。

6 类奖励分别约束情绪评分、由内部检测器和 BEATs 判断的发声事件与耳语、Qwen3-ASR 可懂度、WavLM-Large 说话人相似度、UTMOS 质量，以及时长与波形有效性。原文未给优化器、学习率、批大小、LoRA 秩或 GRPO 采样温度，这些配置保持空缺。另需注意 UTMOS 与 WavLM 相似度既是训练奖励又出现在后续自动评测中，仍需独立人工听测来补足判断。

推理时一个可切换 LoRA 线性层在 BF16 基座上保留 FP32 适配分支，避开朴素合并造成的质量损失；预热后编解码编码器移到 CPU（中央处理器）。各语服务共享基座并按需旁路未选分支。原文未披露模型码本大小和隐层维度，但给出了流式输出码率与播放预缓冲，足以约束实时路径。

### 主结果在冻结配置下成立，但裁判、单次试验与神经指标各有边界

#### 双工与工具主结果

主评测先固定语音栈：在 GPU（图形处理器）NVIDIA B300 研究主机上运行本地 BF16 Qwen3.8-27B；FDB（Full-Duplex-Bench）v1–v3 与 JA-119 关闭思考，BBA（Big-Bench Audio）和统一思考评测开启。FDB 用官方提示和中性人设，关闭记忆、人设卡、思考工具与 ACP，提示保持基准默认。τ-Voice 改换 DeepSeek 对话后端仅跑一次官方脚本；离线声学分支、CPU 记忆和配对陪伴分别另测。以下 pass@1、对话质量、打断响应越高越好，错误率与时延越低越好，时延按分位数报告。

下面把原文正文给出的 3 组成对主结果集中列出，保留原报告的成对数值写法、分母线索和系统名；每项比较都取自同一句报告内的对照，三行分别对应 FDB v3、v2 与 v1.5 的指定指标。

| 指标与对象 | 成对系统 | 原文报告的结果 |
| --- | --- | --- |
| FDB v3 pass@1 | ALICE-Live 对 TML-Interaction-Small | 72.0% vs. 68.0% |
| FDB v2 dialogue | ALICE-Live 对 GPT-Realtime | 4.212/5 vs. 4.082 |
| FDB v1.5 interruption response | ALICE-Live 对 GPT-Live-1 | 90.5% vs. 89.0% |

这组成对比较显示 ALICE-Live 在 FDB v3 pass@1 高 4/100 个任务，在 FDB v1.5 打断响应高 3/200 个片段，FDB v2 对话分高 0.130；前两项边际很小，原文对单次运行给出的重复试验置信区间为空。FDB v2 的 1–5 分来自裁判模型评分，人工评分另行进行。

裁判敏感性很大：冻结同一 400 份对话，把判定模型从 Gemini 2.5 Flash 换成 Gemini 3.8 Flash，两档速度合并均值由 4.212 升到 4.717，差 +0.505，明显大于上述同侪差。原文仍用原 2.5 Flash 分数做同侪比较，并把新分作迁移说明；因此绝对分需要与同裁判、同协议结果一起看。BBA 则属于开启模型级思考的另一条件。

首音频时延受保护停顿主导。FDB v2 已回答回合为 0.589 s（第 50 百分位，P50）与 0.595 s（第 90 百分位，P90）；FDB v1 平滑回合为 0.83 s，原因是其合成停顿更长。客户端虽有 400 ms 预缓冲，但语音合成快于实时，填缓冲耗时较短，主要等待来自最短停顿和回合门。

τ-Voice v1 在全部 278 个任务上换 DeepSeek 后端单次运行，报告三域宏平均 83.4%，分域为航空 88.0%、零售 75.4%、电信 86.8%；若按样本合并则是 44/50、86/114、99/114 共 229/278，等于 82.4%。宏平均让 3 个域等权，按样本合并让任务多的域权重更大，两种口径分别报告。该结果来自一次试验并已提交官方复核，属于 API 后端单次成绩，本地 Qwen 主栈结果见前述 FDB 项。

#### 长期记忆的检索结果与延迟

在 LoCoMo10 的 1,540 个前 4 类项目上，快速层加 GPT-4o-mini 得 77.08%，加 GPT-4.1-mini 得 81.23%；与 Nemori 的 74.40% 和 79.40% 相比更高，原文把这一领先限定在公开代码且在线零大语言模型调用的范围。HybridMem 的 83.50% 与 90.20% 更高，但其代码未公开并使用云端嵌入，故另列。深度层加 2 次以内调用后为 77.34% 与 82.08%，以 1.37 s P50 换小幅提升。

快速层每问约用 2.5k–2.8k 个证据词元，Full-Context 约 23.7k；在 GPT-4.1-mini 下它低于 Full-Context 的 84.81%，差距仍然存在。延迟 26.5 ms P50、32.0 ms P95 指预热后单线程 Xeon CPU（中央处理器）并含查询嵌入；50,000 回合档案为 19.2 ms P50、41.6 ms P95。跨论文毫秒数所用硬件不同，受控 396 项同机划分中快速层 55.05% 对 LightMem 52.53%，但后者 P50 5.6 ms 更快，省模型调用与省时延各自体现。原文还注明本文用微平均、不少同侪用各自总数，需保留这一口径差。

#### 三语强度控制与自动评价

ALICE 语音合成在带情绪标签的测试中把 emotion2vec+（E2V）准确率从原基座的 5.0–17.9% 提到 68.1–82.1%，在自然中文、英文 CV3-Eval 文本上由留出的 Qwen3-Omni 判定模型识别目标情绪的次数为中文 89/150 对 70/150、英文 81/150 对 68/150，约增 12.7 与 8.7 个百分点。无标签克隆的 WavLM 相似度与原基座相差在 0.005 以内。E2V、Omni、WavLM 和 UTMOS 均为神经代理指标，其中 UTMOS 与 WavLM 又参与训练奖励；原文尚缺人工平均意见分（MOS）和 ABX 听测置信区间。

强度扫描固定句子与参考声线，让中文和英文各 60 条日常提示在 4 个档位合成，并保持 15 名说话人，比较两个自动情绪判定器与 WavLM 说话人相似度；下面只列这一强度扫描部分，控制事件与端点排序探针另行说明。

| Panel A Language | Matched intensity sweeps (n=60 per level) Metric | Matched intensity sweeps (n=60 per level) Weakest | Weak | Default | Strong |
| --- | --- | --- | --- | --- | --- |
| Chinese | E2V (%) | 35.0 | 53.3 | 78.3 | 86.7 |
|  | Omni (%) | 5.0 | 10.0 | 28.3 | 43.3 |
|  | WavLM SIM | 0.719 | 0.646 | 0.569 | 0.440 |
| English | E2V (%) | 11.7 | 45.0 | 71.7 | 81.7 |
|  | Omni (%) | 1.7 | 6.7 | 23.3 | 40.0 |
|  | WavLM SIM | 0.599 | 0.532 | 0.419 | 0.305 |

两种语言都呈现清楚权衡：从最弱到最强，中文 E2V 从 35.0% 升到 86.7%、Qwen3-Omni 判定从 5.0% 到 43.3%，英文分别从 11.7% 到 81.7% 和从 1.7% 到 40.0%；但 WavLM 相似度中文由 0.719 降到 0.440，英文由 0.599 降到 0.305。更强情绪伴随更低的克隆相似度，这也是服务选择默认强度的理由。

端点和三点排序也需分开：强弱端点排序命中 97.2–98.3%，要求默认位于中间的严格三点顺序只到中文 78.3%、英文 71.7%。句中前后两段都匹配的比例仅中文 48.3%、英文 41.7%，哭泣独立事件只有中文 40.0%、英文 16.7%；引导耳语日语从 6.7% 升到 53.3%，仍有明显失败面。带情绪标签还会降低中文与英文 WavLM 相似度，分别由 0.751 到 0.560、由 0.636 到 0.432；默认强度下正式中文有 83.1% 被 Qwen3-Omni 判为中性。

### 逐项消融显示前端融合与回合门控有效，声学分支和主动陪伴有代价

#### 声学前端与工具安全消融

下面只提取原文表 B.1 中可见的噪声语音活动检测三行，比较单状态 Silero、噪声鲁棒检测器与流式识别词融合在强噪混合音上的漏报；完整表 B.1 尚含工具安全、专名修复和声学证据行，后文分别说明。

| Evaluation | Configuration | Measured Result |
| --- | --- | --- |
| Hard-Noise VAD | Single-state Silero | 13.1% missed speech onsets (DEMAND/ESC-50, 0–5 dB SNR) |
|  | Noise-Robust VAD | 3.2% missed onsets (1.9% with streaming ASR word fusion)l |

在 DEMAND/ESC-50 混合的 0–5 dB 信噪比（SNR）条件下，漏报语音起点从单状态 Silero 的 13.1% 降到噪声鲁棒检测的 3.2%，再降到词融合的 1.9%；仅靠声学路径即可把 13.1% 降到 3.2%，说明提升中有一部分来自声学改进本身。该表未给起始事件分母、置信区间或不同噪声子集，结论只限于表内汇总条件。

其他单因素消融同向。81 个三语不流畅片段中，无门控工具循环出现 18 次约束违背、只读查询跨附和存活 9/24；加回合门后违背降到 0、存活升到 23/24，并在 8 个暂停保持写入候选上得到 0/8 早写。200 条命名测试中 EarFix 使实体准确率从 63.0% 升到 80.0%，配合热词识别达 92.5%，另 74 条陷阱集为 0/74 误改。

#### 在线陪伴与离线声学分支的配对结果

离线声学分支的配对比较把同一 Qwen3.8-27B 主干接上 Qwen3-Omni-30B-A3B-Instruct（30B 规模混合专家模型）。在识别之外加入声音、音乐与声线摘要后，MMAU、MMAR、MMSU 的无权平均从 65.5% 升到 74.3%，AudioMC 全细则通过率从 46.5% 升到 52.2%，MMAU-Pro 从 50.0% 升到 64.4%。BBA 则从 ALICE-Live 的 96.4% 降到 92.2%；同一 Omni 分支在转写前为 98.4%，转写后掉到 92.2%，78 个后转写错误中 62 个来自对短答案的转写误读。声学证据对部分离线推理有用，语音输出再转写则成为瓶颈。

配对在线陪伴测试保持同一主干和提示，只开关记忆、风格、主动时机与咨询指导。主动陪伴项从 18/40 升到 40/40，且在 20 个零主动发起要求的案例中为 0/20 误扰；开发集与封存留出集合并五轨通过率分别从 61.1% 到 74.4%、从 50.0% 到 66.7%，配对精确检验的显著性水平为 0.0118 与 0.0063。可是 4 条非主动轨每臂都只有 67/110，改善几乎全来自主动项。

独立 ProactiveBench 上，准确率与 F1 改善的同时，误打断率（FIR）从 18.5% 升到 29.5%，更主动带来更多打扰；原文如实保留这笔代价。危机与隐私测试召回 44/44，但 36 个非危机中 3 个误报（8.3%），系统服务范围仍限于把临床与紧急需求转交专业资源。

### 结论只覆盖已测条件，完整在线陪伴与消费级部署还需单独验证

#### 尚未同时验证的系统边界

最重要的边界是组合未一起验证。FDB 主结果在关闭记忆、人设、思考工具和 ACP 的冻结配置下取得，带完整陪伴后的打断与工具指标仍需另行验证；τ-Voice 只做一次接口后端试验，Omni 只在离线批次，消费者显卡容量从 B300 的 NVML 外推，原生实测留待后续。全文尚未给出开启陪伴时的直接实时延迟、流式 Omni 延迟或原生消费级 GPU 运行结果。

第二类边界来自评价替身。语音合成质量由分类器、UTMOS 和说话人嵌入代理，且部分指标参与训练奖励，人工听测尚缺；带情绪标签降低相似度，句中转换和哭泣等事件覆盖仍低。主动陪伴虽提高召回与通过，却提高误扰；安全测试仍有误报。这些结果向开放环境长期陪伴的外推仍需谨慎。

#### 部署代价、复现前提与公开状态

在 B300 上，顺序启动、识别键值缓存上限 512 MiB、请求合并，以及当合成或客户端缓冲低于 0.60 s 时推迟后台记忆与翻译等无损优化，把常驻显存由 124.7 GiB 降到 115.4 GiB，最大回合循环滞后从 27.1 ms 降到 1.0 ms，语音合成输出逐位一致。FP8 全栈进一步降到 58.2 GiB，比优化后的 BF16 低 49.5%。NVFP4 使 27B 对话工作器权重显存由 FP8 的 36.8 GiB 降到 26.8 GiB，独立解码从 94.4 升到 150.6 词元/s；早期全栈量化在部分 BBA 子项有代价，且该比较来自较早的基准运行版本，当前全栈复测另行看待。

独立单语 BF16 语音合成首次音频 84 ms，实时因子（RTF）0.28，即实时的 3.6 倍；统一多语服务用 FP32 LoRA 旁路为 98.4 ms P50，双份 FP32 为 91.9 ms，统一服务以略高首音频换显存。预加载参考后首回合英语分块时延从 2,562 ms 降到 72.9 ms。这些是 B300 测量，消费级显卡时延需另行测量。

复现要区分代码、权重和可直接运行系统三件事：作者 GitHub 代码仓库当前可访问，README 文档覆盖范围不完整，已确认包含安装说明；Hugging Face 模型仓库当前也可访问，原文称 Apache-2.0 核心运行时与本地可服务权重开放。部分合成适配器、VoxTurn 采用非商用研究许可，Kujira 为 CC BY-NC-SA 4.0 且可替换；作者资源状态只说明仓库可达，任意机器即开即用还需外部搜索与推理接口、授权工作区、模型下载和足够显存。公开托管演示状态原文未披露。

因此最可复现的核心结论是：在固定语音栈上，把推测式准备与外部写入承诺分开，并用纪元门控协调播放、工具和后台任务，能换来较低打断响应时延与较早首音频；代价是阈值、裁判、后端和硬件一旦变化就要重测。记忆、陪伴和情感合成各自有证据，仍需在同一在线配置里联合量化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为用户语音的 16 kHz PCM，客户端以 80 ms 包流送；输出音频帧为每帧 10 个码、46.4 ms，解码为 44.1 kHz PCM，播放器预缓冲 400 ms，并可选 360° WebAudio 头部相关传输函数（HRTF）空间化。独立 BF16 语音合成首次音频 84 ms、实时因子（RTF）0.28，即实时的 3.6 倍；统一多语 FP32 LoRA 旁路首次音频 98.4 ms（P50）。
- **训练与评测数据**：主对话链、自动语音识别（ASR）、检索与语音活动检测等使用现成组件，原文未报告端到端训练；新增训练集中在语音合成：阶段 1 用约 100 小时日语及 35–40 小时中英合计语料训练 LoRA，阶段 2 以多目标语音奖励做 GRPO。评测涵盖 FDB v1–v3、BBA、τ-Voice v1、JA-119、LoCoMo10、LoCoMo 受控 396 项划分、LongMemEval-S 以及三语合成控制集。
- **算力与训练耗时**：主推理评测使用 NVIDIA B300 研究主机，本地运行 BF16/FP8 对话模型与识别模型；长期记忆延迟在一颗已预热的 Intel Xeon 6776P CPU（中央处理器）线程上测量。语音合成 LoRA 与 GRPO 训练所用 GPU（图形处理器）型号、卡数、训练步数和耗时原文未披露；面向 24–80 GB 消费级或工作站显卡的容量是依据 B300 的 NVML 测量外推。
- **核心超参数与配置**：原文披露语音合成阶段 1 的 255 MB 监督 LoRA、阶段 2 冻结其余权重后训练的 81 MB 慢速 Transformer 适配器，以及 GRPO 的六项语音奖励；还披露最多八步的本地求解器、最多等待 4.0 s 的待写操作、最多 3 个并发后台任务。优化器、学习率、批大小、LoRA 秩、采样温度、码本大小与隐层维度未披露；模型级思考在 FDB v1–v3 与 JA-119 关闭，在 BBA 与统一思考评测开启。
- **推理速度与部署开销**：语音合成独立 BF16 首次音频 84 ms、RTF 0.28，统一服务 98.4 ms P50；FDB v2 已作答回合首次音频 0.589 s（P50）与 0.595 s（P90），FDB v1 平滑回合 0.83 s。记忆快速层 26.5 ms P50、32.0 ms P95，5 万回合档案 19.2 ms P50、41.6 ms P95。端到端 B300 常驻显存从 124.7 GiB 优化到 115.4 GiB，FP8 栈 58.2 GiB；27B 模型 NVFP4 权重显存 26.8 GiB、解码 150.6 词元/s。
- **开源产物与协议状态**：作者 GitHub 代码仓库当前可用，README 已包含安装说明但覆盖面不完整；Hugging Face 模型仓库当前也可用。原文称 Apache-2.0 核心运行时与本地可服务权重公开，ALICE 语音合成适配器、VoxTurn 等采用非商用研究许可，Kujira 使用 CC BY-NC-SA 4.0 且可替换。公开托管演示状态原文未披露；完整系统仍需按配置接入外部接口、授权工作区与足够硬件。
- **附录与补充材料要点**：所给材料含附录 A–E，补充 FDB v2 同稿重判与解析统计、τ-Voice 单次提交审计、LoCoMo 与 LongMemEval 受控对比、配对在线陪伴测试、三语控制探针与 B300 量化测量；并说明部分外部结果来自各自报告或不同硬件与协议，不能与本文实测直接拉平。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.28911v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：FDB v1–v3 报告 90.5% 中断响应、72.0% pass@1、4.212/5 对话分和 0.589 s 首音频中位数，同时明确 BBA 96.4% 低于 Sophon 的 97.7%、旁支误响应 12.0% 高于 MOSS 的 2.0%，并非全指标领先。

- 核心优势：定向消融给出噪声 VAD 漏检起音 13.1% 降至 3.2% 并与词融合为 1.9%、EarFix 实体准确率 63.0% 升至 80.0% 及 92.5%、工具门控违规 18 降至 0 的成对数字。

- 核心优势：ALICE Memory Fast 在单线程 CPU 上以 26.5 ms p50、零在线大模型调用运行，并报告 77.08%/81.23% 的 LoCoMo10 结果，同时给出与 EverMemOS 等更高分系统的比较边界。

- 主要短板：关键结果并非全胜：BBA 96.4% 低于 Sophon-Realtime v2 的 97.7%，FDB 旁支误响应 12.0% 高于 MOSS 的 2.0%，JA-119 首音频 746 ms 慢于 J-Moshi-ext 的 400 ms，且主 FDB 关闭记忆、人格、think 与 ACP，τ-Voice 仅一次 DeepSeek API 试跑。

- 主要短板：TTS 优势主要来自 emotion2vec+、Qwen3-Omni、WavLM 与 UTMOS 等自动代理，没有真人盲测 MOS 支撑；情感标签降低中英文说话人相似度，主动陪伴又把 ProactiveBench FIR 从 18.5% 推高至 29.5%，收益伴随明确代价。

- 主要短板：报告声称实时流式与因果运行，但缺少实测 RTF 和显式算法 lookahead 量化；完整陪伴实时测试、流式 ALICE-Omni 及消费级 GPU 实测均留作后续，不能把 B300 回放直接外推为原生端侧部署。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
