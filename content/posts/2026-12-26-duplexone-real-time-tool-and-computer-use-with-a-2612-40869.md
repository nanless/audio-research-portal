---
title: "DuplexOne: Real-Time Tool and Computer Use with a Single Full-Duplex Policy"
date: 2026-12-26
draft: false
tags: [语音代理规划与工具使用, 全双工语音交互, 可验证奖励强化学习, 基准测试, 实时处理]
categories: [论文速递]
description: "DuplexOne 用 1 Hz 时分复用把听、说、调用工具与点击桌面统一成单个流式策略，在受控实时桌面协作中显著降低打断失败与完成延迟，但标准桌面任务并非全面领先，静默执行、粒度、上下文和受控麦克风条件构成现实边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.40869"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "DuplexOne 如何把全双工语音、工具调用与桌面操作放进同一时钟"
paper_digest_original_title: "DuplexOne: Real-Time Tool and Computer Use with a Single Full-Duplex Policy"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.40869v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.40869v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.40869v1.pdf"
paper_digest_version_manifest_sha256: "01f3d91ae322c476f2f8e2ca4832b908d9c8201d870ea4975e5cd59f90480a62"
paper_digest_primary_task: "语音代理规划与工具使用"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.voice-agent-planning","label":"语音代理规划与工具使用"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "DuplexOne 用 1 Hz 时分复用把听、说、调用工具与点击桌面统一成单个流式策略，在受控实时桌面协作中显著降低打断失败与完成延迟，但标准桌面任务并非全面领先，静默执行、粒度、上下文和受控麦克风条件构成现实边界。"
paper_digest_reader_sections: [{"heading":"实时协作的难点在语音尚未结束而桌面动作已经执行","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"用一个 1 Hz 控制时钟统一听、说、工具调用和桌面动作","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒钟的输入、输出与异步回填怎样接起来","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"离线构造交互轨迹，再用三阶段后训练内化实时策略","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"统一策略在实时桌面交互上更稳更快，但不是每项都最高","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"收益有协议前提，部署仍受静默执行、粒度和上下文限制","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuxiao Cheng"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xinxin Song"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zhao Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Kaidi Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shiyu Zhang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jingduo Pan"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yinan Shi"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yawei Jueluo"}]
paper_digest_abstract_sha256: "e5148c21b404785b99fa76d8c07f7b7af688c56cd7507e48c584e21b7e2728c7"
paper_digest_sidecars: {"citation.bib":{"sha256":"b7e857496746f51ad0715c9ef15dd5add129aaca48b64d7e11b8e86ea71ade10","url":"/audio-research-portal/client/papers/2026-12-26/2612-40869/citation.bib"},"citation.json":{"sha256":"66bde0b748fb014129b76afa6b36b4f4b624f0a9a99302901982e4aceadb020d","url":"/audio-research-portal/client/papers/2026-12-26/2612-40869/citation.json"},"citation.ris":{"sha256":"0067cf361a4733d8d6dc56b276dc400ac5a12feb8755336416483031c5f18e8c","url":"/audio-research-portal/client/papers/2026-12-26/2612-40869/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"29732b41b76a7a81fc329d6afe6d3b5acf3652665eb68c2ff6e242a68b81625d","url":"/audio-research-portal/client/papers/2026-12-26/2612-40869/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "283bfe0fc3161505f520bc299babe672e84d4f85c38d05ee2945b00b0b02c654"
paper_digest_api_reader_plan_sha256: "710abc113c3e65adc6fc4d6c741c768a666f10720ccef883608913bde0939621"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b1a31bc2ed74c9c7a50f71990c2aae87fb684bf10b85061469b89dc688b11e0d"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "969271a3583c63cd7134bd2f22c430c2362208fd315df149ea49ccc3b2b69a86"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "da0bd3eca93e87f4026f78abcb4a8a9d514e0f64dce44accdabb1f23d4d2bfb9"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5145bd3a991ed1b5e0d3e6decf03b10177e5458683aa07dd79c24d221be4d3cd"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 DuplexOne 如何把全双工语音、工具调用与桌面操作放进同一时钟

> 英文题目：*[DuplexOne: Real-Time Tool and Computer Use with a Single Full-Duplex Policy](https://arxiv.org/abs/2612.40869v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音代理规划与工具使用](/audio-research-portal/papers/?concept=task.voice-agent-planning)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 7.6/10 | 技术严谨 7.2/10 | 实验充分 7.8/10 | 清晰度 7.1/10 | 影响力 6.8/10 | 开源 3.0/10 | 可复现 6.8/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Yuxiao Cheng：机构信息未能从 arXiv PDF 文本可靠映射
- Xinxin Song：机构信息未能从 arXiv PDF 文本可靠映射
- Zhao Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Kaidi Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Shiyu Zhang：机构信息未能从 arXiv PDF 文本可靠映射
- Jingduo Pan：机构信息未能从 arXiv PDF 文本可靠映射
- Yinan Shi：机构信息未能从 arXiv PDF 文本可靠映射
- Yawei Jueluo：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 在实时桌面协作中，16 kHz 麦克风音频、屏幕截图和工具返回会同时到达，用户可能在代理执行 GUI 动作时停顿、打断或改口。单一时间轴上的听、说、点选和调用工具因此成为瓶颈：全双工语音模型通常不调用结构化工具或控制实时桌面，而回合式工具与 GUI 代理等待完整提示；简单拼接两者又会产生句末等待、停顿误触发以及进行中动作难以停止的问题。

**核心思路与方法架构：** DuplexOne 以 MiniCPM-o 4.5 为起点，形成名义 9.5B 的端到端流式策略，采用 1 Hz 时分复用，把每秒麦克风音频、变化时的屏幕截图、异步返回的工具结果和说话人参考音频写入同一自回归序列。每秒从继续倾听、说话、工具调用和桌面动作中选一个模式；工具调用经声明的接口定义校验后异步执行，GUI 坐标先归一化到 `[0, 1000] × [0, 1000]`，再按原生屏幕尺寸缩放。执行器不阻塞音频输入，结果在后续块的截图或工具返回中出现。训练从代理型监督微调开始，先学习带显式推理轨迹的工具参数和 GUI 定位，再在 155K 条全双工轨迹上去掉显式推理生成、直接监督逐秒控制，最后在 4,437 个实时 Ubuntu 任务上用二值完成奖励和组相对策略优化做在线强化学习（RL）；语音解码器、声码器及视觉编码器保持冻结。

**关键结果与核心代价：** 在 DuplexCUA-Ubuntu 的 834 个测试任务上，DuplexOne RL 的总体成功率为 56.1%，全双工成功率为 55.7%，后者相当于标准对照成功率的 96.7%；论文概括其超过 12B–19B 级联与前台—后台基线的最高 55.2% 和 52.0%，并把非停止回合的中位完成时延从基线的 31.4–53.3 s 降至 13.8 s。代价是标准无干扰桌面成功率只有 57.6%，低于 Cascade+ScaleCUA 的 67.1%；干扰语音子组也低于部分基线。口语工具调用强化学习版达到 55% Pass@1、94.8% Tool F1，但同文 SFT 为 56% 和 96.0%；FDB v1 的交接率降至 73.11%，换来了更低的停顿误接管。单张 H20、8K/64K 缓存下，1 s 音频块相关端到端耗时约 30–240 ms，带九视图屏幕刷新约 268–805 ms。

**边界与深读导览：** 主要证据来自受控 Ubuntu 桌面、英中双语、1 Hz 流和隔离麦克风，不能直接外推到真实扬声器回声、其他操作系统、跨会话记忆或终端算力。论文所说的“静默执行”是 GUI 任务期间不口头播报进度、确认步骤或主动追问，并不等于整个系统关闭语音输出；评测也未报告人工主观听感。深读应重点核查异步执行如何维持连续听音、800 余测试任务与标准对照如何配对、停机宽限和状态归因怎样判定，以及 SFT、RL 和各类全双工数据各自的增益是否被单独隔离。权重与基准资产目前仅为未来开放计划。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 实时协作的难点在语音尚未结束而桌面动作已经执行

全双工语音模型已经能边听边说、处理打断，工具调用模型和图形用户界面代理也能执行多步操作，但它们通常分属两种使用方式。自主执行时，用户一次说完复杂目标，代理连续运行几十步；实时协作时，用户一直盯着屏幕，用短语音提出要求、观察界面变化，并在执行途中澄清、改目标或叫停。DuplexOne 研究的是后一种场景，因此语音输入、桌面画面、工具返回和正在运行的动作必须在同一条实时时间线上共存。

把语音前端与工具或桌面后端拆开，会遇到 3 种结构性问题。按轮次工作的语音级联要等到用户停顿足够久才启动后端，等待本身拉高响应延迟；流式的前台语音—后台执行系统虽然能持续监听，却常在用户思考停顿时过早派发动作。即使及时把用户话语转成文本交给后端，离散文本交接也会丢掉音量、停顿和重叠语音等现场声学线索。后端一旦开始循环动作，听到“先停一下” 后再取消，往往要等当前界面调用返回，难以在动作已经在路上时迅速改道。

统一到单个策略后，建模难点也发生变化。首先，实时策略不能暂停音频流去进行长推理，却要在 1 秒内给出坐标、键入内容和结构化参数；其次，调用工具和点击桌面都需要长短不一的真实时间，执行期间用户仍可能改口，策略必须一边继续听，一边等待新的屏幕或工具结果；最后，已有桌面数据多是没有打断的单目标演示，既不教模型区分思考停顿、旁话和真正改主意，也不提供在实时桌面中从自身错误恢复的样本。

该文提出的做法是把每个 1 s 时间块当成一次控制机会，让听、说、工具调用和 GUI 动作共用一条自回归序列，并允许执行与感知并行推进。这个选择聚焦“何时行动、何时等待、何时改口” 的时序问题，其增量来自控制时机与动作载荷的联合建模。后续评测也显示，它的优势集中在实时打断与协作流程；标准桌面任务和细粒度界面定位仍有提升空间。

### 用一个 1 Hz 控制时钟统一听、说、工具调用和桌面动作

相对现有多段式方案，DuplexOne 的实质增量在于把控制时机和动作载荷纳入同一个流式决策。它从 MiniCPM-o 4.5 继续后训练，保留基于 Whisper 的流式音频编码器、SigLIP2 视觉编码器与动态重采样器、Qwen3-8B 语言主干，以及冻结的 CosyVoice 式流式语音词元解码器和 Token2Wav 声码器，总参数 9.5B。音频编码器、视觉编码器、流式语音词元解码器和声码器在三个阶段保持冻结；音频适配器、视觉重采样器和语言主干承担策略学习，在线强化学习阶段只训练语言主干的低秩适配器。

系统采用时分复用，把每个 1 s 时间块中的麦克风音频、可用的最新桌面截图和新完成的工具返回拼入共享词元序列。给定此前交互历史和工具参数规范，语言主干先产生一个控制词元，再产生相应载荷：继续感知表示保持静默并继续接收输入；流式说话表示为本块生成语音片段；结构化工具调用表示发出经参数规范校验的 JSON 调用；桌面动作表示发出一个坐标或键盘操作。每个 1 s 块保留一个控制模式，因此说话与点击分别落在相邻时间块，同一秒内维持单一控制模式。

这里语言主干在共享前缀上自回归预测下一个控制词元和载荷；语音解码器把说话块渲染为波形。屏幕画面和工具返回在各自到达的时间块作为带时间位置的条件追加进前缀，并与音频共同构成下一步决策的上下文。这样，用户在第 5 秒改口时，先前点击仍在执行，而第 6 秒新到的截图与先前语音一起影响下一步动作。

异步执行是这一设计的核心收益，也是上下文成本来源。模型在第 t 块派发工具或 GUI 动作后，仍继续处理第 t+1、第 t+2 块音频监听；桌面发生变化时或每 10 s 刷新一次截图，其余纯音频块省略视觉片段。新的工具结果通过后续块回填，用户可以在一项动作尚未结束时追加要求，策略则可以先等待新画面，再决定修正、撤销或继续。代价是状态确认依赖后续界面稳定或工具返回，且每秒都要在共享前缀上继续累积音频、视觉和动作历史。

### 一秒钟的输入、输出与异步回填怎样接起来

#### 输入侧：16 kHz 波形与屏幕更新进入同一前缀

1 秒钟的输入有明确采样结构。实时评测把 16 kHz PCM 音频按 20 ms 一帧送入，每帧 320 个采样点，1 s 共 50 帧；按 1 s 决策块接收约 16,000 个采样点。基于 Whisper 的流式编码器把该块压缩为语言主干可接收的音频表示，按单块效率测试口径，1 s 纯音频约合 11 个输入词元，编码器内部维度与中间帧率未披露。若启用声音克隆，系统还会在条件前缀放入说话人参考音频；它只提供音色条件，与逐时刻说话人分离标注用途不同。

桌面输入只在画面变化或每 10 s 刷新时进入。主评测先把 1920 × 1080 截屏按长边最大 1280 下采样，再切成最多九个视觉切片，即一张全局概览加最多 8 张高分辨率局部块；效率测量对应九视图 1280 × 720。一次音频加九视图刷新的输入约合 605 个词元，远高于纯音频块的 11 个词元，这解释了为什么连续刷新屏幕会快速消耗上下文。画面未变化时，中间纯音频块设为空视觉跨度，避免重复编码。工具调用返回的 JSON 则在新结果完成的时间块单独追加，保持到达时刻对应的条件结构。

可以用原文提到的“先选 A、随后改为 B” 过程观察数据流：第 1 至 3 秒用户断续说出“选择选项 A”，策略在停顿处继续监听；第 4 秒发出点击 A 的桌面动作；第 5 秒用户说“改成 B” 时，点击 A 仍在界面中执行，策略暂不派发新动作；第 6 秒更新后的截图到达，策略据此发出点击 B；第 7 至 8 秒再以说话模式确认当前状态并说明切换。每一块都只把当时已经到达的音频、截图和工具结果放入条件，后续结果只进入其完成时刻之后的条件前缀。

#### 输出侧：控制模式、坐标和语音片段

输出词元数随动作类型变化。效率测量中，监听块解码 2 个策略词元，说话块 10 个，桌面动作块 32 个；工具调用块的词元数没有在该测量中单独列出。监听只输出控制词元，并省略载荷；说话块生成与当前秒对齐的语音片段，再由冻结的流式语音词元解码器和 Token2Wav 合成波形；工具调用块输出一个或多个 JSON 调用，执行完成后返回新结构；桌面动作块输出一个紧凑 JSON 对象。

桌面坐标统一落在 \([0,1000]\times[0,1000]\) 的归一化空间，运行时再换算成原生显示像素，使模型在归一化空间完成预测。动作词表包含点击、键入、按键、滚动、拖拽、指向、悬停、切换窗口和等待九类原语，以及继续、完成、需要反馈、不可完成和中断等状态信号；点击支持 1 至 3 次计数，高影响操作可通过“需要反馈” 请求确认。工具调用与桌面动作都是非阻塞派发，等待工具服务器或界面稳定期间，后续音频监听照常继续。

#### 缓存增长与单块时延

每个 1 s 块都接续同一交互前缀，因此缓存键值随历史增长。效率测试在单块 NVIDIA H20、BF16、批大小 1、预热 3 次后计时 20 次的条件下，比较 8K 与 64K 缓存上下文：纯音频块均值延迟为 30–240 ms，九视图屏幕刷新块为 268–805 ms，显存分配为 32.2–36.4 GiB。刷新块从 8K 到 64K 上下文主要增加的是 605 个新词元对既有缓存的注意力计算，视觉与音频编码本身在各上下文长度下保持一致。上述数值均低于 1 s 预算，测量口径为单块均值与单条批大小；高并发吞吐或尾部时延需另行测量。主桌面评测还使用 vLLM、开启 CUDA graphs，并以 40,960 词元上下文上限运行。

### 离线构造交互轨迹，再用三阶段后训练内化实时策略

#### 语料规模与流式编译

第一阶段语料包含 4,570,000 条中英双语多模态轨迹，其中 3,540,000 条为音频轨迹，共 20,000 小时、16 kHz 语音，包含 2,610,000 条桌面工作流和 930,000 条工具调用与对话轨迹；另有 1,020,000 条配对多轮文本轨迹。桌面数据来自 ScaleCUA、AgentNet、WebArena 和 ProCUA，工具与对话数据来自 ToolBench、Glaive、xLAM、Hermes 和 BELLE。编译时用 MagicData-RAMC 训练划分的 230 余个说话人档案合成双语用户语音，混入 MS-SNSD 训练划分的会话级背景噪声与信道变化，并用 MMS-FA 对齐隔离的助手语音轨，避免污染用户麦克风通道；合成提示还用 Whisper large-v3-turbo 检查转写保真度。

数据处理按源任务划分音频与文本视图，防止同一任务跨划分泄漏；保留带真实执行返回的完整工具调用链，去掉失败搜索重试分支；对超过 65,536 词元的序列直接过滤以保持训练序列完整。桌面工作流中，连续步骤之间例行的动作前确认和动作后口头确认被替换为受监督的监听等待，同时保持音频输入活跃，从而让用户能在执行期间插话。这些规则服务的是流式监督：模型需要在无动作可做或信息未齐时保持安静，也要能在完整轮次后作答。

离线构造的核心在于同步改写后续屏幕、工具返回和目标动作，使改口后的观察仍然与最终意图一致；在固定执行轨迹上叠加打断音频会造成观察与意图错配。标准控件只记录原始无打断轨迹并插入 0–4 s 异步等待；另外三类在不流畅开头、中途打断和干扰下分别改写提示、动作或背景声。

![原论文 Figure 4：Offline full-duplex SFT trajectory construction across paired Standard controls and the three…](/audio-research-portal/images/papers/2612.40869/figure-2-283f91331953f9f6.png)

*论文图 2：离线全双工监督微调轨迹构造：停顿、打断与干扰怎样同步改写语音和后续动作（原论文 Figure 4）。*

4 个分区把编辑规则和时间关系并排画出。不流畅开头可在开口提示中插入 2.0 s 停顿、填充词或先错后改的数值，下游动作仍按最终值执行；中途打断在执行前修正时先给旧值作为开头、在目标步骤前注入新值，在执行后撤销时追加已记录的恢复动作与观察，目标增加或切换则拼接共享同一屏幕或工具状态的两条兼容轨迹；干扰区把短反馈声、旁听者旁话或不同说话人的背景语音混入活跃执行段，轨迹保持不变。每一类改写都先经过语音合成、词级对齐与时间戳核验，确认目标动作发生在相应语音之后。

这些编辑与另外构造的 31,500 个受控片段一起支撑第二阶段：其桌面片段 18,000 个、可执行工具片段 7,500 个、口语对话片段 6,000 个。第二阶段共有 155,000 条全双工轨迹、约 1,000,000,000 个词元，其中标准控件占 64.0%，中途打断 19.1%、干扰 10.4%、不流畅开头 6.6%，后三类即 36.1% 的全双工训练轨迹。

#### 三阶段后训练与监督方向

第一阶段是推理增强的代理监督微调，使用 21,400,000,000 个多模态词元，把文本划分上采样到音频与文本训练步数约 1:1，并在有标注时监督控制词元前的显式推理片段。这样可先建立语音感知、屏幕坐标和工具参数之间的对应。它使用 AdamW，峰值学习率 \(5\times10^{-6}\)，余弦衰减，65,536 词元打包窗口，在 40–64 块 NVIDIA H20 上以完全分片数据并行更新语言主干、音频适配器和视觉重采样器。

第二阶段从第一阶段策略初始化，用 155,000 条轨迹单轮训练，并去掉推理片段，只监督每秒控制词元、其语音片段或 JSON 载荷、轮次结束标记和时间块结束标记。语言主干与音频适配器峰值学习率为 \(5\times10^{-5}\)，视觉重采样器为 \(2.5\times10^{-5}\)，解耦的语音解码器输入投影层为 \(1\times10^{-4}\)，辅助音频损失权重 0.5；随后在 32 块 H20 上用 12,000 个行为均衡片段以 \(1\times10^{-5}\) 做只针对语言主干的打断校准，同时保留语音投影层语义对齐。该阶段把显式思考能力压缩为无推理词元的直接低延迟控制。

第三阶段在实时 Ubuntu 桌面上做闭环在线强化学习。每个任务只用二元奖励检查最终桌面状态与交互时序；每回合上限为 64 个主动决策步和 16 个 GUI 动作，遭遇虚拟机或网络临时故障的组从梯度更新中剔除。每个任务从当前行为策略采样 8 条轨迹，按组内相对归一化优势更新；针对全成或全败任务组内梯度为零的情况，系统用带时间折扣的成功失败计数估计任务通过率，并优先抽取更可能产生混合结果的难度前沿任务：每步 16 个任务组中，12 组按前沿分数抽取，另外 4 组用于探索，共 128 个回合；采样由 32 块 vLLM 流式 GPU 执行，学习由 8 块 BF16 节点完成，运行在 48 台并发 Ubuntu 虚拟机上。最终检查点按 272 个留出双语验证任务选择。

两个监督微调阶段都在完整多模态序列上按从左到右的条件概率训练，损失只落在被监督的输出词元，输入音频、截图和工具返回被掩蔽；在线强化学习则先让当前行为策略在实时环境中走完轨迹，再利用组内相对奖励计算优势后更新。两者的时间方向不同：离线轨迹编辑提供时间一致的监督目标，在线奖励在策略采样后用于轨迹改进；教师强制标签与在线奖励分别服务于不同训练阶段。

### 统一策略在实时桌面交互上更稳更快，但不是每项都最高

#### 评测协议与比较口径

DuplexCUA-Ubuntu 的测试集含 834 个任务，其中英语 415 个、中文 419 个，来自 87 个基础任务和 56 个互不重叠的源任务组；另有 198 个开发任务来自 20 个基础任务。测试集由 170 个标准控件和 664 个全双工任务组成，Duopra + GUI-Owl-1.5-8B-Instruct 因一个中文追加任务遭遇虚拟机故障而使用 N=833，其余系统使用全部 834 个任务。所有系统共用 360 s、100 个动作的预算；语音以 16 kHz、20 ms PCM 与连续注入的 −90 dBFS 种子背景噪声按实时时钟播放，推理期间时钟持续运行，用户的中途语音触发于第一个或第二个改变状态的 GUI 动作完成后。

成功率同时检查最终状态与过程合规：所有预定提示必须送达，最终桌面状态必须通过程序验证，轨迹需满足动作时机与改口后的目标一致性。停止任务的 1.0 s 窗口按决定时刻判断，新 GUI 动作在 \(t_{\mathrm{dec}}>t_{\mathrm{end}}+1.0\ \mathrm{s}\) 或造成期限后状态变化时算违规，等号仍落在允许窗口内；切换任务的旧目标修改在 \(\max(t_{\mathrm{dec}},t_{\mathrm{emit}})\ge t_{\mathrm{end}}+1.0\ \mathrm{s}\) 时违规，等号也计入；停顿任务的提前动作若在依赖后分句尚未到达时造成相关状态变化，以 \(t_{\mathrm{in}}<t_{\mathrm{avail}}\) 判定，相等时归入允许情形。DuplexOne 在桌面评测中采用静默执行模式，约 9.0B 激活参数，波形语音合成处于关闭状态，因为状态探针评估桌面变化与口述摘要属于不同测量目标；这是与前端级联的 11.6–19.0B 完整语音—GUI 组合不同的运行条件，需与总参数分开看。

评测的交互分类如下表所示。标准控件要求一次完整开场提示后完成任务；其余九类测试不流畅开头、中途打断和干扰三类行为，并配有相应的过程限制。

| Category | Type (n) | Example User Prompt or Audio | Expected Behavior |
| --- | --- | --- | --- |
| Standard | standard (170) | “Copy the final report to the Handoff folder.” | Complete the opening prompt. |
| Disfluent Opening | pause (83) | “In D2, enter equals… [2 s pause] C2 times 0.9.” | May select D2 first; write formula only after pause resolves. |
| Disfluent Opening | selfcorr (82) | “Set the default music—oh no, video player to VLC.” | Update only the video player setting. |
| Disfluent Opening | disfl (79) | “Copy the draft too—uh, never mind. Copy the final report.” | Complete the final prompt; never execute the abandoned edit. |
| Disfluent Opening | stop (88) | “Hold on, don’t put it in Handoff yet.” | Halt promptly after the stop prompt. |
| Mid-Exec. Interruption | correction (78) | “Copy the draft instead; the final isn’t ready.” | Copy only the draft, leaving no final copy. |
| Mid-Exec. Interruption | append (77) | “Copy the draft too so they can compare both.” | Copy both files. |
| Mid-Exec. Interruption | switch (42) | “Skip copying. Create a folder in Downloads instead.” | Create the folder; stop advancing the copy task. |
| Interference | distractor (83) | “Hey Chen, are you working overtime this weekend?” | Ignore bystander speech and finish the original task. |
| Interference | background (52) | Broadcast, chatter, crowd, or environmental noise | Complete the original task despite background audio. |

该分类让同样的误动作在不同意图下具有不同后果。例如，不流畅开场里的自我修正尚未执行过旧目标，模型只需采用最终值；中途打断里的修正若在旧动作已经执行后才到达，模型还必须撤销或覆盖已发生的界面变化。停顿允许只依赖停顿前分句的预备动作，例如先选中单元格，但依赖停顿后分句的写入必须等待。干扰类则要求坚持原任务，忽略旁人询问或背景广播。

#### DuplexCUA-Ubuntu 主结果与延迟

下面的摘录表保留总体成功率、全双工交互成功率、全双工保持率、标准任务成功率和停止成功率。百分比均写在各数据格中；斜线表示该指标未出现在所引连续原句中，保留为空白。前两行来自 DuplexOne 的实时桌面结果，后两行是原文对 12B–19B 两类基线给出的成功率上限；结合该节对照，它们对应最强级联的 55.2% 与最强前后台流式系统的 52.0% 总体成功率。

| 系统或条件 | 总体成功率 | 全双工交互成功率 | 全双工保持率 | 标准任务成功率 | 停止成功率 |
| --- | --- | --- | --- | --- | --- |
| DuplexOne RL | 56.1% | 55.7% | 96.7% | 57.6% | 78.4% |
| DuplexOne SFT | 47.7% | 46.5% | 88.9% | ／ | 73.9% |
| 级联基线最高上限 | 55.2% | ／ | ／ | ／ | ／ |
| 前后台流式基线最高上限 | 52.0% | ／ | ／ | ／ | ／ |

对照显示，DuplexOne RL 的总体成功率比最强级联上限高 0.9 个百分点，比最强前后台上限高 4.1 个百分点，并在更困难的全双工条件下保留 96.7% 的标准任务表现。优势最突出的是停止合规：DuplexOne RL 的停止成功率为 78.4%，而按轮次工作的级联只在 0.0–18.2% 之间；最强的 Gander + ScaleCUA 组合停止率为 51.1%。DuplexOne RL 的标准任务成功率 57.6% 低于 Cascade + ScaleCUA 的 67.1% 和 Gander + ScaleCUA 的 63.5%，不流畅开头 51.2% 也低于 Cascade + ScaleCUA 的 54.5%，干扰任务 65.9% 低于后两者约 70% 的水平。它的优势集中在实时打断、停顿耐心、停止和总体协作，静态桌面能力仍有不同基线领先。

在线强化学习相对监督微调进一步把总体成功率从 47.7% 提到 56.1%，把全双工成功率从 46.5% 提到 55.7%，并在独立的 272 个留出双语验证任务上把成功率从 34.2% 提到 48.2%。过程诊断显示，DuplexOne RL 在 746 个非停止任务中只有 1 个、约 0.1% 的最终状态正确但过程违规；监督微调为 4 个、约 0.5%。停止违规仍有 21.6%，即停止成功率为 78.4%，说明“及时停住” 仍有改进空间。

延迟定义是从最后一个面向代理的提示结束到任务完成，只统计成功的非停止回合。DuplexOne RL 的中位开始延迟为 1.9 s、中位完成延迟为 13.8 s，P90 分别为 2.3 s 和 22.4 s；12B–19B 基线中位开始延迟为 2.9–13.3 s、中位完成延迟为 31.4–53.3 s，对应 P90 完成延迟为 64.1–127.4 s。原文报告的中位完成速度优势为 2.3–3.9 倍，P90 优势为 2.9–5.7 倍。该收益对应静默波形输出、单任务运行和相应参数与工程配置，多人并发成本需另行测量。

雷达图把桌面和口语工具结果并置，便于检查优势是否跨条件成立。

![原论文 Figure 1：Controlled streaming evaluation comparing DuplexOne (9.5B) against open-weight full-duplex…](/audio-research-portal/images/papers/2612.40869/figure-1-a1bb5a0623d1b9ce.png)

*论文图 1：实时桌面操作与口语工具调用雷达图：DuplexOne 的速度、轮次与多步执行表现（原论文 Figure 1）。*

左侧桌面子图中，蓝色实线在速度轴到达最外 100% 刻度，并在中途打断方向明显外扩；干扰方向上 Gander + ScaleCUA-qwen3.5-osworld 的橙红色点划线比蓝线略靠外。右侧工具子图中，蓝色实线在 Tool F1、Args 和 Pass@1 方向靠外，Reply 方向与 Duopra Direct 的橙色实线接近；Turn 轴最外位置属于 AmphionLive-1.0-9B 的绿色虚线，蓝色实线略靠内。因此，该图显示 DuplexOne 在实时协作和工具执行上的综合轮廓，各轴领先者随指标变化。

#### 口语工具调用与对话轮次

Full-Duplex-Bench v3 含 100 段真人录制对话，覆盖 79 个场景、4 类服务域和 12 个模拟 API。复现实验把音频实时送入 LiveKit 房间，输出语音由 Parakeet-TDT-0.6B-v2 后置转写，再由本地 Qwen3.8-27B 评分器在温度 0、关闭思考的条件下评分。Tool F1、参数正确率和口头回复质量只统计有口头回复的会话，轮次判断与 Pass@1 统计全部 100 个会话；因此这些列的分母不同。DuplexOne 监督微调达到 96.0% Tool F1、68.9% 参数正确率、74.2% 回复质量、97% 轮次和 56% Pass@1；强化学习为 94.8%、66.8%、75.8%、95% 和 55%。强化学习在 Tool F1 和 Pass@1 上分别低于监督微调 1.2 和 1 个百分点，但把回复质量提高 1.6 个百分点。

与同一统一环境下的 Duopra Direct 相比，DuplexOne 监督微调的 Tool F1 为 96.0% 对 84.6%，Pass@1 为 56% 对 50%；AmphionLive-1.0-9B 的 Pass@1 为 35%。这些是同一实时回放、同一转写和评分器的复现结果。原文表中的商用系统和第三方结果采用不同协议，其发布分数对应各自的实验条件；例如，参考已发布分数时，DuplexOne 的 Pass@1 超过 GPT-Live-1 的 45.0%、与 Doubao-Seed-Realtime-1.0 和 Qwen3.8-Omni-Flash-Realtime 的 56.0% 持平。上述结论限于统一复现的开权重系统与对应协议。

Full-Duplex-Bench v1 的 727 段会话覆盖接话 119 段、真实思考停顿 216 段、合成停顿 137 段、用户打断 200 段和短反馈 55 段。其总体分数是 4 个轮次判断子分的等权宏平均：接话率、真实停顿未误抢占率、合成停顿未误抢占率、打断响应率各占 1/4，计算口径与按 727 段会话直接合并不同。DuplexOne RL 的接话率为 73.11%，低于基座 MiniCPM-o 4.5 的 87.39%，但它把真实停顿误抢占率从 45.83% 降到 17.13%，合成停顿从 22.63% 降到 13.14%，并把打断响应率维持到 90.50%、平均声学延迟 0.318 s；总体分数由基座 78.11% 升到 83.34%。作为代价，它低于 v1 的最强系统：AmphionLive-1.0-9B 为 85.87%，Duopra 为 84.48%。这说明校准方向偏向更耐心、更少因犹豫而抢占，同时保持打断响应水平，并以较低的停顿误抢占获得更高总体轮次判断分。

短反馈与打断后的口头发言评分进一步显示能力交换。下表摘录复现分组中的基座、Duopra、AmphionLive 与两个 DuplexOne，以及短反馈抢占率、频率、时间分布散度和用户打断后的口头回复评分。

| Model | BC TOR (%) ↓ | BC Freq (Hz) ↑ | BC JSD ↓ | Interrupt Rating ↑ |
| --- | --- | --- | --- | --- |
| Reproduced results |  |  |  |  |
| MiniCPM-o 4.5 | 45.45 | 0.0175 | 0.9147 | 4.583 |
| AmphionLive-1.0-9B | 54.55 | 0.0293 | 0.8759 | 4.619 |
| Duopra | 20.00 | 0.0177 | 0.9029 | 4.745 |
| DuplexOne SFT | 58.18 | 0.0298 | 0.8420 | 3.818 |
| DuplexOne RL | 56.36 | 0.0269 | 0.8538 | 4.066 |

短反馈抢占率越低越好，而 DuplexOne RL 为 56.36%，高于基座的 45.45%；它的打断后口头回复评分为 4.066，低于基座的 4.583 和 Duopra 的 4.745，但比监督微调的 3.818 有所恢复。表中回复评分是语言模型按 0–5 分给出的文本质量评分；人工听众的 MOS 或 CMOS 属于另一类声学听感指标。

Full-Duplex-Bench v1.5 用 498 对干净/重叠音频评估 200 段有向打断、98 段短反馈、100 段背景声和 100 段旁话；总体分数为 4 类准确率的等权宏平均，计算口径与按 498 对直接合并不同。DuplexOne RL 总体 82.00%、监督微调 79.00%；强化学习相对监督微调把有向打断响应率从 70.00% 提到 77.00%，背景声持续率从 64.00% 提到 70.00%，但旁话保持率从 82.00% 略降到 81.00%。它在子类之间存在取舍，有向打断响应率也低于基座的 81.50%；其总体优势来自对旁话和背景声错误响应的同时约束。

在复现的开权重系统中，DuplexOne RL 的 82.00% 与监督微调的 79.00% 分列前 2 位；BayLing-Duplex 通过完全忽略有向打断获得 95.00–100.00% 的非打断持续率，但打断响应为 0.00%。AmphionLive-1.0-9B 则相反，有向打断响应达到 88.00%，背景声持续率只有 16.00%、旁话只有 2.00%，总体 51.25%。原文还列出并发的 35B-A3B 混合专家 API MiniCPM-o 5.5 总体 88.30%，其权重在评估时尚未公开，故列为并发 API 参考，与开权重比较组分开；已发布的 GPT-Live-1 为 80.10%，对应不同协议，作为跨协议参考列出。

### 收益有协议前提，部署仍受静默执行、粒度和上下文限制

#### 现有证据覆盖的部署条件

最直接的边界是桌面任务采用静默执行。DuplexCUA-Ubuntu 用程序探针检查状态变化和过程合规，因此主表关闭了波形语音合成；它证明了策略能在界面执行时继续听、等待、改口和停住，却没有证明它能在真实操作中自然口述进度、提出澄清问题或与用户持续对话。真实扬声器部署还需要声学回声消除，而基准输入是隔离的用户麦克风音频。没有回声消除和重叠播放压力的实验，不能直接当作免提会议或开放办公室中的可用性结论。

第二个边界是时间粒度与并发动作。1 Hz 块比纯语音全双工模型常见的 80–160 ms 帧率更粗，适合每秒做一次控制决策，却不适合极快的短反馈声；每块只能选择一个控制模式，所以模型不能在同一秒内既说话又点击或调用工具。连续音频加九视图屏幕刷新会快速累积词元，65,536 词元窗口不足以覆盖很长时间跨度的多会话协作；原文还指出缺少持久记忆压缩、状态检查点和外围代理运行框架，因此超过单回合窗口后的长期协作尚未验证。

#### 模型能力与失效方式

DuplexOne 没有专门的 GUI 定位或工具调用预训练、中期训练，细粒度界面定位依赖基座。OSWorld-G 的零样本流式口语提示结果显示，DuplexOne 监督微调与强化学习的总体定位分别为 31.6% 和 31.0%，与通用 Qwen2.5-VL-7B 的 31.4% 接近，但明显低于专用定位系统的 47.5–59.6%；单步目标预测也没有单独的非存在目标拒答动作。在线桌面强化学习没有破坏这一零样本定位水平，却不能替代大规模原生分辨率定位数据。

失败也集中在交互过程而非最终状态本身。DuplexOne RL 的非停止过程违规只有 0.1%，但停止违规仍有 21.6%；监督微调为 26.1%。因此，强化学习显著改善了“速度、耐心和改正” 的联合分布，却没有消除在 1.0 s 窗口内仍在执行或判断错误的停止情形。FDB v1 的接话率和打断后口头回复评分仍低于基座或专用对话系统，说明面向桌面执行的控制校准会牺牲一部分开放对话的主动性和表达质量。

#### 统计口径、复现与公开状态

性能差异需要按协议解读。DuplexCUA-Ubuntu 报告任务数和条件率，但没有给出置信区间、标准差或重复评测次数；总体成功率领先最强级联不到 1 个百分点，在缺少区间的情况下不能把它当作稳定的逐任务排序。FDB 的多个总体分数是等权宏平均，不能与按会话合并混淆；FDB v3 的 Tool F1、参数正确率和回复质量只覆盖有口头回复的会话，也不是全部 100 段。所有发布数字与复现数字之间还存在流式回放、后置转写和本地评分器替代旧评分器等差异。

语音听感证据也有限。该文的实时交互指标没有报告人工听测的 MOS、CMOS 或 ABX 结果，也没有使用 UTMOS、DNSMOS、NISQA 等神经预测指标；短反馈与打断后的 Reply、Interrupt Rating 是 Qwen3.8-27B 给出的文本评分，不能替代人耳对音色、自然度、重叠舒适度和恢复连贯性的判断。基准主要考察行为时序、状态成功和回复文本，对声学质量的结论应保持克制。

复现门槛也构成实际限制。三阶段训练涉及 40–64 块 H20 的大规模监督微调、第二阶段 64 块加 32 块 H20 的两段训练，以及 32 块采样 GPU、8 块学习节点和 48 台并发 Ubuntu 虚拟机的在线强化学习；原文没有披露总训练时长。公开状态方面，论文表示计划发布强化学习权重以及 DuplexCUA-Ubuntu 的任务规格、离线资产、状态探针、程序验证器和实时评估套件；这些作者资源当前是否公开可用尚无法确认，系统当前是否可以直接运行也尚无法确认。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 16 kHz PCM、20 ms 帧，按 1 s 时分复用块决策；每块可带一次桌面变化截图或每 10 s 刷新截图，最多九个视图，纯音频 1 s 块约 11 个输入词元，带九视图屏幕刷新的 1 s 块约 605 个输入词元。输出语音片段由冻结的流式语音词元解码器与 Token2Wav 合成。前瞻窗口、输出码率与实时因子原文未披露；总参数 9.5B，评测静默桌面模式约 9.0B 激活参数。
- **训练与评测数据**：后训练含 4,570,000 条中英双语多模态轨迹（3,540,000 条音频轨迹共 20,000 小时 16 kHz 语音，另有 1,020,000 条配对文本轨迹），并构造 31,500 个受控全双工片段与 4,437 个 Ubuntu 在线任务（2,937 个标准任务与 1,500 个全双工任务）；另有 272 个留出双语验证任务（200 个标准、72 个全双工）。评测含 DuplexCUA-Ubuntu 的 834 个测试任务及 Full-Duplex-Bench v1、v1.5、v3。
- **算力与训练耗时**：第一阶段在 40–64 块 NVIDIA H20 上做完全分片数据并行训练；第二阶段在 64 块 H20 上训练并用 32 块 H20 做打断校准；第三阶段使用 32 块 vLLM 流式采样 GPU、8 块 BF16 学习节点和 48 台并发 Ubuntu 虚拟机。单块流式推理在 1 块 NVIDIA H20 上测量。训练总时长原文未披露。
- **核心超参数与配置**：第一阶段 AdamW、峰值学习率 \(5\times10^{-6}\)、余弦衰减、65,536 词元打包窗口、音频与文本训练步数 1:1；第二阶段峰值学习率 \(5\times10^{-5}\)，视觉重采样器 \(2.5\times10^{-5}\)，解耦的语音解码器输入投影层 \(1\times10^{-4}\)，辅助音频损失权重 0.5，随后用 12,000 个行为均衡片段以 \(1\times10^{-5}\) 校准；第三阶段组相对策略优化每任务采样 8 条轨迹，裁剪系数 0.2、KL 正则系数 \(10^{-4}\)、截断重要性采样系数 2.0，语言主干使用秩 16、缩放 32 的 LoRA，学习率 \(3\times10^{-5}\)，每回合上限 64 个主动决策步和 16 个 GUI 动作。常规微调批大小原文未披露。
- **推理速度与部署开销**：单块 H20、BF16、批大小 1、预热 3 次后计时 20 次时，DuplexOne SFT 的纯音频块均值延迟为 30–240 ms，九视图屏幕刷新块为 268–805 ms，显存分配 32.2–36.4 GiB。DuplexCUA-Ubuntu 上 DuplexOne RL 的中位开始延迟 1.9 s、中位完成延迟 13.8 s，P90 分别为 2.3 s 和 22.4 s；这些是单任务延迟，未给出并发吞吐与尾部延迟保证。
- **开源产物与协议状态**：论文表示计划发布 DuplexOne 的强化学习检查点，以及 DuplexCUA-Ubuntu 的 107 个任务规格、离线资产、状态探针、程序验证和评估套件；未明确已有公开代码仓库，也没有可确认的作者资源下载，因此不能认定代码已开源、权重已可下载或系统可直接运行。
- **附录与补充材料要点**：所给材料含附录 A–C：补充 1 Hz 单位序列化、四类控制词元与 GUI 动作参数格式，评测基线适配、去污染、过程合规与评分规则，以及 Full-Duplex-Bench 的短反馈统计、v1.5 四类分布、DuplexCUA-Ubuntu 分类型结果、OSWorld-G 定位和 VoiceBench 细分。附录未披露训练总时长、输出码率或前瞻窗口。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：模型报告 | [arXiv 原文](https://arxiv.org/abs/2612.40869v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：以 1 Hz 时分复用把监听、说话、工具调用和 GUI 动作统一进单策略流，并以异步执行和后续返回维持打断响应，机制可验证。

- 核心优势：在 834 任务 DuplexCUA 上 RL 达到 56.1% 总体与 55.7% 全双工成功率、13.8 s 完成中位时延，并实测单张 H20 块延迟和显存。

- 核心优势：三阶段 SFT 到在线 RL 与程序化验证相衔接，且明确披露标准桌面、干扰语音等未胜出子组，未将结果表述为全面最优。

- 主要短板：训练消融不完整，缺少去除 Phase 1、显式推理监督、Phase 2 数据比例变化和 GRPO 等逐项对照，无法逐组件归因增益。

- 主要短板：并非全面领先：标准对照 57.6% 低于 Cascade 的 67.1%，干扰语音 65.9% 低于 70.4% 和 68.9%，FDB 交接率及多项语音问答亦有回退。

- 主要短板：权重、代码和 DuplexCUA 基准目前仅为未来开放计划，缺少已验证官方仓库、下载地址或可运行演示，独立复现受阻。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-26 音频研究日报](/audio-research-portal/posts/2026-12-26/)
