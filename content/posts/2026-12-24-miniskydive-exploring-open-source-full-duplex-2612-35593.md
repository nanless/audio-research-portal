---
title: "MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction"
date: 2026-12-24
draft: false
tags: [全双工语音交互, 规则与词典方法, 基准测试, 实时处理, 音视频]
categories: [论文速递]
description: "MiniSkydive 以免训练方式把流式视听、先行动后校验和滚动记忆加按需回读接在同一多模态模型上，在三项评测中取得有竞争力结果，同时付出更高词元消耗、异步校验竞争以及对语音转录而非音乐声学事件的依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.35593"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MiniSkydive：边听边看边行动的免训练全双工桌面智能体"
paper_digest_original_title: "MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.35593v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.35593v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.35593v1.pdf"
paper_digest_version_manifest_sha256: "7293aeec76e0cef5ebfb24b573df157b18dd3521c3259472e9a91a7b972fbe08"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.real-time","label":"实时处理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "规则与词典方法"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "MiniSkydive 以免训练方式把流式视听、先行动后校验和滚动记忆加按需回读接在同一多模态模型上，在三项评测中取得有竞争力结果，同时付出更高词元消耗、异步校验竞争以及对语音转录而非音乐声学事件的依赖。"
paper_digest_reader_sections: [{"heading":"轮次阻塞、上下文分裂与记忆膨胀如何叠加成实时桌面瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三项设计把感知、动作与校验错开却保留同一模型上下文","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"先行动后校验的调度、命令流与打断竞争","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"滚动上下文负责低时延，原始档案负责精确回读","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"三个基准上的收益、闭源差距与统计口径","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融、效率与跨骨干结果说明收益来源和计算代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"失败场景、声学边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chang Nie"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Xiaoyu Liu"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuhao Ji"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Shaoqi Dong"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuxuan Du"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Chaoyou Fu"}]
paper_digest_abstract_sha256: "65ee51b1bbede83f02780039bea45655db045119c4d3c75a298cf6beeae36527"
paper_digest_sidecars: {"citation.bib":{"sha256":"09e090a3f57421c4b65ec65b80fdee50c76a94fc1f2c84056e1c8a172b9ab5aa","url":"/audio-research-portal/client/papers/2026-12-24/2612-35593/citation.bib"},"citation.json":{"sha256":"bbf2be63df209f660fd9169f9a94fd15612ffb0431d726f7171cbbfea6c3b287","url":"/audio-research-portal/client/papers/2026-12-24/2612-35593/citation.json"},"citation.ris":{"sha256":"9387eb485e17a41388991d75684f7a92745640d47620f637633f9b26ed7eb9a3","url":"/audio-research-portal/client/papers/2026-12-24/2612-35593/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"be9305551d91e7661cf07b02a842456678a6379f42c4d9b5c6a649d2df550b01","url":"/audio-research-portal/client/papers/2026-12-24/2612-35593/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7b310b9e7591fcff544407576e0e18c42132875b32343b2fa71125aa1ca4c38c"
paper_digest_api_reader_plan_sha256: "cafedefd8bb0d1eab2546ca0c49aaa390f08b9ec3fc66c6f5b4f68cad48dce5c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "39a331e2d3739252eb80817968c6e864f32eb89a53f92626fd35988a42bbaef7"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "aa8171576e02ddfea38a7ec5063fc6abec983d6299daf8c2316c85ba11150c82"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7253d6817239f25d4fa8b11bbe6b26f9c9579548370dacd96177c7d54c463825"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c34010455dbf6b7bfd509341a528c1bf603b37deb2c93e86f94bb4230ce07c31"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 MiniSkydive：边听边看边行动的免训练全双工桌面智能体

> 英文题目：*[MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction](https://arxiv.org/abs/2612.35593v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.3/10 | 技术严谨 7.2/10 | 实验充分 7.4/10 | 清晰度 5.6/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 7.0/10 | 工程/实践 5.4/10


## 👥 作者与机构

- Chang Nie：机构信息未能从 arXiv PDF 文本可靠映射
- Xiaoyu Liu：机构信息未能从 arXiv PDF 文本可靠映射
- Yuhao Ji：机构信息未能从 arXiv PDF 文本可靠映射
- Shaoqi Dong：机构信息未能从 arXiv PDF 文本可靠映射
- Yuxuan Du：机构信息未能从 arXiv PDF 文本可靠映射
- Chaoyou Fu：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 实时人机桌面协作要求代理持续观察变化中的屏幕并听取尚未结束的语音，在用户话未说完时即可行动，还能正确响应打断与改口。现有开源计算机使用代理多沿用半双工回合循环，先等完整指令、抓取静态截图，再做多秒预推理，因而用户改口或界面瞬时变化时动作易落在过期状态。原生全双工多模态模型虽能连续对话，却偏重语音交互，对复杂桌面控件和长程执行支撑不足，与闭源 Skydive 之间也有明显差距。

**核心思路与方法架构：** MiniSkydive 的关键洞察是把“何时感知、何时行动、何时推理”解耦，同时在现成多模态模型内保持共享上下文，且不更新模型权重。具体地，流式语音先经语音活动检测与流式语音识别形成增量转写，屏幕变化检测提取变化帧，任一事件唤醒代理；System 1 关闭思维链并逐行流式输出鼠标键盘动作，新语音进入时立即取消待执行命令。动作之后，System 2 依据真实的新画面回看结果、做下一步规划、调用本地命令或取回历史，从而把验证与规划移出即时动作的关键路径。活动上下文由固定系统提示、任务目标与近期画面组成，通过静默过滤和优先剥离旧图压缩长度；完整事件及带时间戳截图另存外部，System 2 可按时间区间召回。论文还构建 Skydive-Arena，以非阻塞时钟、原始屏幕与音频、真实操作和程序化事件计分评测 13 项实时桌面任务。

**关键实验与核心代价：** 在 OSWorld-Verified 主表上，MiniSkydive 的平均任务分 47.5% 略高于多轮预推理 Baseline CUA 的 47.2%，平均步数 16.8 少于后者的 20.6，原文称少 18.4%；MiniSkydive 的 47.5% 高于 Freefall 的 19.4%，原文将这一优势表述为超过 28.1%。在 Skydive-Arena 上，其 453.0 分高于 Open-Skydive 的 226.8 分，原文称领先 226.2 分、相当于满分的 22.6%，但仍远低于闭源 Skydive 的 814.7 分。在 OmniInteract 上，其 Global IA-QTF1 为 0.4940，高于 Qwen3-Omni-30B 的 0.3649 和 MiniCPM-o 4.5 的 0.3445，默认设置延迟为 865 ms。消融显示，关闭 System 2 后高频反射任务 Foley 从 52 升至 93、That 从 330 升至 530，体现后台核查与子秒反射的争用；复杂表格 LibreOffice Calc 上其 29.8% 也低于 Baseline CUA 的 44.7%。

**适用边界与深读导览：** 结论成立的前提是依赖现成多模态模型的流式调度与外部记忆，而非专门的全双工后训练；音频链当前仍以语音转写为主，未覆盖旋律、节拍等原始声学事件，公式密集的离线表格规划和高速视觉反射也仍是短板。深读宜重点核查三项设计的隔离程度、共享上下文与按需取回之间的分工，以及该方案在非语音声学线索、统计可靠性和真实部署时延上的边界。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/MiG-NJU/MiniSkydive> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 轮次阻塞、上下文分裂与记忆膨胀如何叠加成实时桌面瓶颈

计算机使用智能体（CUA）要代表用户、也协同用户操作数字环境。轮次式系统先等用户把指令说完，再截取一张静态屏幕，随后花数秒做动作前推理；实时桌面协作则包含持续屏幕变化、增量说话和途中打断，等待与长推理会使点击落到过期的界面。这种阻塞构成独立瓶颈，仅靠换更快的模型难以消除。

另一条路线用原生全双工多模态模型持续处理视听流，但它们主要面向口语对话，对高分辨率桌面的精细坐标定位较弱。若把复杂任务转交给异步后端，前端交互与后端执行分处两套上下文，用户约束、画面证据和动作结果容易分叉；系统虽能及时应答，却可能在长任务中丢失先前目标。

长会话还带来统计与工程上的矛盾。把全部截图、话语与动作记录留在活动上下文，提示词长度和时延会持续增长；截断旧轮次，又会丢掉早先的语音约束和精确画面。与此同时，现有离线桌面基准默认目标静止，纯流式问答基准常不涵盖图形界面操作，缺少一套在推理期间仍让世界继续变化的受控桌面评测。

核心问题落在三个同时成立的约束：首次响应须避开动作前推理，校验须保留共享证据，长历史须以有界方式管理。三者彼此牵制：放宽上下文会拖慢首次动作，频繁后台校验会与快速反射争用，压缩窗口虽降时延却可能丢掉旧约束。后文设计围绕这些牵制展开。

### 三项设计把感知、动作与校验错开却保留同一模型上下文

#### 相对最近基线的实质增量与信号规格

最接近的轮次式基线 CUA 与 MiniSkydive 共享 DeepSeek-V4.1-Flash 骨干。基线在每步动作前做高档长推理；MiniSkydive 保留现成视觉语言模型，全程免权重后训练，改为系统一关闭思考、先执行，系统 2 低档思考、动作后校验，并让二者共享上下文。相对 Freefall、Open-Skydive 等实时原型，其增量在于补上事后校验、待办目标与原始历史回读；相对前后端分离模块，增量在于同一模型内共享状态。

信号规格方面，音频先由 Silero-VAD（语音活动检测）以 0.5 的语音阈值筛选，再交给 Qwen3-ASR-1.7B 做因果流式自动语音识别（ASR）；持续语音活动 300 ms 后，可每 250 ms 给出一次增量或部分转录，单个语音段在 NVIDIA H800 GPU 上约耗时 45 ms。屏幕由视觉监视器轮询：Skydive-Arena 每 85 ms 一次，实时桌面活跃时每 120 ms、空闲时每 600 ms 一次，OmniInteract 为 1 fps；像素变化高于原文给出的 0.35%–2.0% 时唤醒，并收集至多 5 帧连续变化画面。采样率、声道数、音频帧长、编码码率、视觉通道数与内部特征维度，原文均未披露。

动作空间包含图形界面原语（打开应用、点击、输入、滚动）、不移动用户指针的透明屏幕覆盖层、即时回复，以及无需回应时的静默输出。实时桌面中回复可显示为抬头显示浮层（HUD）或字幕，并可选接流式文本转语音（TTS），以避免扬声器声音回灌麦克风；标准图形界面基准为公平比较关闭覆盖层和本地命令行执行，只保留对应基准的动作子集。

#### 受控实时桌面基准与任务组织

后续实时控制比较使用 Skydive-Arena。该基准用确定性世界时钟驱动画面、物理运动与预合成音轨，模型推理时环境继续推进；智能体仅接收原始屏幕和音频流，并仅以鼠标与键盘动作回应，接口不提供应用内部状态。动作若落在已经变化的画面上，会直接反映到程序化得分。

![原论文 Figure 3：Overview of Skydive-Arena.](/audio-research-portal/images/papers/2612.35593/figure-2-9c4485e7b8a25835.png)

> **图片来源：** 原论文 PDF 第 6 页（含图 3）

*论文图 2：受控实时桌面基准总览：非阻塞时钟、五类能力与 13 项交互任务（原论文 Figure 3）。*

任务分为动态视觉、音画协调、实时协作、长程记忆和综合挑战五类，共 13 项；每项由人工试玩在冻结前校准 5 级难度（Cups 为 10 轮），级别间设 4 s 倒计时，某级失败也继续推进，最终按有效轮次汇总为 0–1,000 分。校准仅作设计锚点，冻结后的比较使用固定参数与结果。

#### 一秒实时流的具象走向

把三项设计放回同一时间轴，可以看清它们分别在哪个环节替换轮次等待、跨模型转交和无限上下文，并区分架构示意的时序与实测延迟。下文先对照 3 种架构在指令、打断、屏幕、执行与推理各行上的先后关系，再回到具体的 1 秒数据流；颜色和金色带只用于标明并发关系，毫秒级读数以正文实测为准。

![原论文 Figure 1：Real-time interaction in three computer-use architectures.](/audio-research-portal/images/papers/2612.35593/figure-1-25b08c265d14e9c8.png)

*论文图 1：三类实时交互架构对比：轮次等待、前后端分离与说话中执行并取消待执行命令（原论文 Figure 1）。*

左、中、右三栏分别对应轮次式、模块化和 MiniSkydive。轮次式在完整指令后才推理行动，打断只能等下一轮；模块化前端持续视听并把任务交给异步后端，前后端历史可分离；右侧金色带标出用户仍在说话时屏幕更新、执行与应答已可并行，红色叉号表示新指令取消待执行命令，紫色框表示动作后再验证。图中的时序与帧数属于示意。

下面用一个明确标作教学示意的 1.00 s 片段走一遍数据流：设在 Skydive-Arena 的 1280×800 画面与 85 ms 轮询下，从 0 s 起用户持续说话，期间屏幕出现一次高于相应唤醒门槛的像素变化。原始音频流先过 Silero-VAD 与 Qwen3-ASR-1.7B；若语音持续成立，按 300 ms 起始、250 ms 间隔，0.30、0.55、0.80 s 是三个可出现的部分转录交稿时刻，交稿形式是文本串，未使用声学码本。

同一秒内约有 11–12 次屏幕轮询；每次原始画面空间尺寸为 1280×800，发生变化且高于门槛时只把一段至多 5 帧的变化画面序列 \(I_t\) 入队。转录文本 \(u_t\) 或画面序列 \(I_t\) 任一非空便使唤醒条件成立，系统一读取共享上下文 \(H_t\)、画面 \(I_t\) 与语音 \(u_t\)，关闭推理并逐行流式输出短动作命令；运行时在命令行解码完成时立即执行。若动作途中又来新语音，待执行命令立即取消，随后系统 2 读取动作后的画面 \(I_t^+\) 与追加了已执行动作的 \(H_t\)，生成校验结论、下一步计划或回读请求，再把可用结果写回上下文。

这里可追踪的形状只有文本词元序列、1280×800 画面帧及至多 5 帧的突发集合，以及长度未定的命令行序列；视觉编码后的标记数、隐藏维度、动作向量维数和音频采样点张量尺寸原文未披露。本流程不含音频码本与反向去噪采样步数，其他流式语音模型的码率或采样步数不适用。

#### 推理时间方向与不训练边界

本文流程处于纯推理阶段，不涉及参数训练、梯度回传、强化学习更新或反向扩散采样；所谓事后推理，指真实时间上的“先动作、看结果、再计划”，思考词元只进入推理上下文，权重保持不变。原文仅披露系统一关闭推理、系统 2 使用低档推理强度，以及基准中关闭推理的实时基线；优化器、学习率、批大小和温度等解码参数均未披露。规则式窗口压缩也是推理期确定性步骤，无需学习内存模块。

### 先行动后校验的调度、命令流与打断竞争

#### 系统一的触发、命令流与打断

系统一的条件可写成：同一模型读取 \(H_t\)、\(I_t\)、\(u_t\)，把推理痕迹置空，输出短动作串 \(a_t\)，其中每个分量是一条命令，长度随突发变化。触发源有两类：语音活动后的转录非空，或屏幕变化帧集合非空；因此用户尚在说话时也可先执行安全的准备动作。输出是逐行纯文本命令，解码一行就交运行时执行一行，形成低首次动作时延。

打断逻辑属于执行流：新一轮录音转写一旦到达，当前尚未执行的排队命令立即取消，系统一以最新语音和最新屏幕重新定位。实时部署还可把回复放进浮层或字幕，避免扬声器到麦克风的回声；基准评测直接把流式文本对齐官方音频—文本文件，省去中间神经 TTS 的级联识别污染，语音部署若外接流式 TTS 则增加约 100–150 ms 首块合成延迟。

#### 系统 2 的事后校验、结构化决策与工具

动作突发结束、屏幕进展停滞或需要检查多步目标时，系统 2 启动。它的输入是共享上下文加上刚执行的动作，以及动作后的真实画面；先产生简短推理痕迹 \(z_t\)，再产生结构化决策 \(v_t\)。决策可以验证目标并给出下一步方案，也可以调用两个工具：用本地命令行检查的 run_bash（在标准界面基准中关闭），或按时间区间 \([t_a,t_b]\) 回读归档历史的 recall_history。

输出去向有明确区分：已执行动作、经验证的下一计划和工具输出追加到共享上下文 \(H_t\)，短暂思考痕迹 \(z_t\) 被丢弃；系统 2 在画面持续变化时异步运行，只把更新后的计划用于后续系统 1，与当前交互并行。校验依据动作后的真实画面。提示模板要求只有最终状态在执行后画面中被看见确认，完成标记才为真；近零像素变化或点击落空时，要标记错误并改用不同坐标或快捷键。

代价是系统 2 与系统一争用模型服务并消耗额外词元，高频视觉反射任务尤其明显。原文统计系统 2 在 74.3% 的轮次触发，其中约三分之一的检查报出界面执行错误；去掉它会让部分反射任务变快、变准，却会使复杂桌面任务失去纠错。这一正一负要求选择性触发，按任务需要安排事后推理，避免每步固定长思考。

### 滚动上下文负责低时延，原始档案负责精确回读

活动上下文受预算 \(W\) 限制，以滚动窗口 \(H_t\) 管理，并保持 \(|H_{t+1}| \le W\)。原文的压缩函数按 3 条确定性规则工作：先固定系统提示词和当前任务目标，避免全局意图被淘汰；再过滤没有用户语音、也无有效交互的静默监控节拍；当长度超过预算时，把较旧且未固定的轮次按连续块剥离原始图像负载，只留下带时间戳的语音、动作与状态文本。压缩全程不调用额外模型摘要，近期画面仍保留完整视觉细节。

窗口之外，系统把全部原始会话事件持续写到外部记忆 \(M_t\)，每项由时间戳 \(\tau_i\) 和内容 \(x_i\) 组成。内容可以是语音、已执行命令、校验输出、命令检查输出或带时间戳截图；存储位于活动提示词之外。需要细粒度旧证据时，系统 2 按查询区间 \([t_a,t_b]\) 回读，把区间内原始事件及均匀抽样的关键帧重新插入下一轮共享上下文；快速屏幕运动突发结束后也可自动触发回读。默认查询为空，仅在需要时回读。

回读属于检索后再条件推理，历史证据不进入模型参数，也无需训练记忆模块；单模型共享上下文让检索到的语音约束和画面坐标回到同一骨干，减少前后端交接失真。压缩时剥离旧图像、保留文本，因此精细视觉证据要靠回读补齐，召回触发和窗口大小会影响长任务成败。

在 OmniInteract 的窗口敏感性实验里，原文取 \(W=16\) 为默认，并比较 4、8、16、32；较小的窗口过早淘汰相关旧轮，较大的 32 档使提示词元增加 43.9%、响应时延增加 18.4%，综合分数反而略低。静默节拍过滤影响更大：它丢弃了 73.1% 的被动监控节拍，较 Open-Skydive 少用 26.8% 的提示词元，同时保留长时监控目标。

### 三个基准上的收益、闭源差距与统计口径

结果须连同测试协议阅读。OSWorld-Verified 使用 360 个 Ubuntu 桌面任务、1920×1080 分辨率和 30 步预算，报告平均任务分、严格二元成功率（SR）与平均步数；Skydive-Arena 使用 13 个英语音轨交互任务、1280×800 画面，按 0–1,000 分程序化计分；OmniInteract 使用 250 段流式音视频和官方流程，报告全局 IA-QTF1、各分项、嵌套链完成分数（NCCS）及从帧输入到首个响应词元的时延。

公平性前提是 MiniSkydive、消融、轮次式基线及实时 CUA 基线共享 DeepSeek-V4.1-Flash，并配本地 Silero-VAD 与 Qwen3-ASR-1.7B；图形界面基准关闭本地命令行执行和桌面覆盖层，全部运行不做词汇捷径规则。OmniInteract 的本地方法由统一 DeepSeek-V4-Pro 评审模型评分，部分公开结果直接取自原基准论文，未在本次重跑；所有主表均未报告置信区间或重复方差。

Skydive-Arena 的受控时钟、任务组织与校准方式已在前文给出，这里报告同一协议下的对照结果。下面 3 张结果表分别对应静态多步桌面执行、非阻塞实时交互与流式主动交互；各表保留原有分组、指标方向与单位，跨表比较时需按任务集合、指标含义与记录方式分别解读。

#### 复杂桌面执行

在静态目标但步骤较长的 OSWorld-Verified 上，下表按原文分组比较三类基线；平均分与成功率箭头向上、步数箭头向下，单位与量纲见表头。阅读时要把同一共享骨干的轮次式基线与无校验的实时原型分开：前者代表动作前长推理，后者代表快速但无事后纠错的路线。

| Method | Avg (%) ↑ | SR (%) ↑ | Avg Steps ↓ |
| --- | --- | --- | --- |
| System-2-Based CUAs |  |  |  |
| Baseline CUA | 47.2 | 46.7 | 20.6 |
| GUI-Owl-1.5-32B [51] | 39.2 | 38.6 | 28.2 |
| OpenCUA-72B [43] | 30.1 | 29.4 | 16.8 |
| Real-Time CUAs |  |  |  |
| Freefall [6] | 19.4 | 19.2 | 26.4 |
| Open-Skydive [41] | 14.4 | 14.2 | 27.3 |
| Full-Duplex and Omni-Modal Models |  |  |  |
| Qwen3-Omni-30B [53] | 5.0 | 5.0 | 28.7 |
| MiniCPM-o 4.5 [12] | 0.3 | 0.3 | 29.8 |
| MiniSkydive (Ours) | 47.5 | 47.2 | 16.8 |

逐组看，MiniSkydive 的平均分 47.5% 与成功率 47.2% 略高于共享骨干的轮次式基线 47.2% 与 46.7%，平均步数则从 20.6 降到 16.8；相对实时 CUA，Freefall 为 19.4%、19.2% 和 26.4 步，Open-Skydive 为 14.4%、14.2% 和 27.3 步，差距主要来自单次点错后无校验的累积。同组 GUI-Owl-1.5-32B 为 39.2% 和 28.2 步，OpenCUA-72B 为 30.1% 和 16.8 步；全双工或全模态对话模型 Qwen3-Omni-30B 为 5.0%，MiniCPM-o 4.5 为 0.3%，显示口语骨干在 1080p 桌面的细粒度定位不足。

#### 实时交互控制

Skydive-Arena 把时延造成的过期动作与记忆丢失分开计分，下表保留全部分组、五类均值与总体分。类别缩写分别对应动态视觉、音画协调、实时协作、长程记忆和综合挑战，每项满分 1,000 分；这些分数属于受控程序化评分，类别缩写也各指一类任务。

| Method | Avg ↑ | A: Vision | B: AV | C: Collab | D: Memory | E: Comp. |
| --- | --- | --- | --- | --- | --- | --- |
| Closed-Source Proprietary Agent |  |  |  |  |  |  |
| Skydive [33] | 814.7 | 742.0 | 787.3 | 955.0 | 991.0 | 713.2 |
| System-2-Based CUAs |  |  |  |  |  |  |
| Baseline CUA | 342.8 | 316.5 | 47.7 | 594.0 | 589.5 | 328.2 |
| GUI-Owl-1.5-32B [51] | 61.9 | 97.5 | 61.3 | 28.5 | 85.0 | 49.8 |
| OpenCUA-72B [43] | 33.2 | 65.5 | 42.3 | 34.0 | 16.0 | 18.2 |
| Real-Time CUAs |  |  |  |  |  |  |
| Freefall [6] | 200.4 | 202.0 | 3.3 | 538.5 | 208.5 | 174.2 |
| Open-Skydive [41] | 226.8 | 214.0 | 95.3 | 524.0 | 173.5 | 209.8 |
| Full-Duplex and Omni-Modal Models |  |  |  |  |  |  |
| Qwen3-Omni-30B [53] | 45.8 | 57.5 | 43.3 | 111.0 | 29.5 | 17.5 |
| MiniCPM-o 4.5 [12] | 12.3 | 19.5 | 0.0 | 35.5 | 0.0 | 12.5 |
| MiniSkydive (Ours) | 453.0 | 335.5 | 158.3 | 784.5 | 740.0 | 423.5 |

闭源 Skydive 以 814.7 分给出上界参照，其五类中最高的是长程记忆 991.0 分；MiniSkydive 为 453.0 分，是所有开源方法中最高，比轮次式基线 342.8 高 110.2 分，比 Open-Skydive 的 226.8 高 226.2 分，并在 5 个类别都高于这两个开源对照。其类别分为动态视觉 335.5、音画协调 158.3、实时协作 784.5、长程记忆 740.0、综合挑战 423.5；与闭源 Skydive 相比，音画协调 158.3 对 787.3、动态视觉 335.5 对 742.0 仍是最大缺口，说明离真正的多模态实时协作尚远。

同表中，Freefall 200.4 与 Open-Skydive 226.8 远低于轮次式基线 342.8，说明只快而无事后校验与记忆会在长程和协作任务失分；GUI-Owl-1.5-32B 为 61.9、OpenCUA-72B 为 33.2，Qwen3-Omni-30B 为 45.8、MiniCPM-o 4.5 仅 12.3，显示把离线对话模型直接搬到非阻塞时钟也难奏效。原文还说明 MiniSkydive 在机器人操控单项上超过闭源 Skydive，但类别均值仍明显落后，总体差距依然存在。

#### 流式主动交互

OmniInteract 的时延从视频帧输入计到首个响应词元，与用户最终听到语音的端到端时延不同；下表列出本轮可见的三类基线行，其余模型和 MiniSkydive 行见随后正文。表中横向分项覆盖主动提醒、嵌套打断、多轮与实时问答，纵向时延单位为 ms，阅读时需同时看分数与延迟。

| Method | Global ↑ | 1Q1A | Proactive | Nested | Multi-Turn | Realtime | NCCS | Latency (ms) ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| System-2-Based CUAs |  |  |  |  |  |  |  |  |
| Baseline CUA | 0.4158 | 0.5187 | 0.3450 | 0.5191 | 0.5186 | 0.5733 | 0.0790 | 1,786 |
| Real-Time CUAs |  |  |  |  |  |  |  |  |
| Freefall [6] | 0.4023 | 0.5025 | 0.3238 | 0.5254 | 0.4953 | 0.5450 | 0.0802 | 977 |
| Open-Skydive [41] | 0.4911 | 0.6129 | 0.7894 | 0.5736 | 0.6252 | 0.5706 | 0.1107 | 1,001 |

表中 Open-Skydive 的全局 IA-QTF1 为 0.4911、时延 1,001 ms，Freefall 为 0.4023、977 ms，轮次式基线为 0.4158、1,786 ms；Open-Skydive 的主动提醒 0.7894 与多轮 0.6252 很强，但 NCCS 只有 0.1107。原文报告 MiniSkydive 为全局 0.4940、时延 865 ms、NCCS 0.5309，且主动提醒达到 0.8284；它在全局分上只比 Open-Skydive 高 0.0029，优势更明确地落在嵌套链完成与打断后保留旧目标。

原文完整表 5（本精简表未列出）还包含全双工或全模态模型和 MiniSkydive 行；正文报告其全局分比所列全双工与全模态基线至少高 0.129，并与原生 MiniCPM-o 4.5 的响应速度相当。MiniSkydive 原文列出的领先分项包括单轮问答、主动提醒、嵌套打断、多轮与 NCCS，实时问答未列为领先项，因此应视为强项与弱项并存的分布。外部流式 TTS 若接入，还需在 865 ms 之外增加约 100–150 ms 首块合成延迟。

### 消融、效率与跨骨干结果说明收益来源和计算代价

#### 核心设计各自的消融

原文用同一共享骨干逐项删掉设计。把解耦流式感知与执行换成“用户说完再触发” 后，Skydive-Arena 下降 84.3 分，OmniInteract 主动提醒从 0.8284 降到 0.3365，说明后台视觉唤醒和说话中执行主要托住时间敏感任务，静态点击增益有限。

去掉系统 2 事后推理后，OSWorld-Verified 平均分下降 25.8 个百分点，OmniInteract 的 NCCS 从 0.5309 降到 0.2277；缺少动作后画面检查时，错误会跨步累积。反向去掉系统 1、让每步都先思考，则 OSWorld 单步动作时延从 1,096 ms 增到 2,541 ms，Skydive-Arena 音画协调项降到 0，OmniInteract NCCS 下降 0.2099，表明动作前长推理会错过瞬态窗口并撞上后续打断。

把共享上下文拆成系统一与系统 2 仅靠异步文本交接的两套上下文，会令 OSWorld 下降 2.5 个百分点、时延增加 168 ms、Skydive-Arena 下降 185.3 分，并降低 OmniInteract 的问答与 NCCS；坐标校准和语音—画面绑定依赖同一上下文。去掉滚动记忆与回读时，OSWorld 再降 6.0 个百分点、Skydive-Arena 降 172.2 分、OmniInteract 的 NCCS 降到 0.0205，长程损失最重。

消融也有反向结果。原文错误分析指出，关闭系统 2 会让 Foley 从 52 升到 93、That 从 330 升到 530，因为这些亚秒级反射任务受到异步后台更新的轻度争用；这只是单项变好，整体桌面分仍因失去纠错而大跌。系统的正确定位是按需选择性触发事后推理。

#### 端到端效率与词元成本

为把关键路径时延与总调用成本分开，下表在 OSWorld-Verified 的 20 任务子集上测量；该子集从每个领域抽两个多步任务，一次只跑一个任务以减少争用。提示词元统计整个回合全部模型调用之和，首动作时延分中位数与均值，二者分母和用途不同，并与 360 任务主表分开解读。

| Method | SR (%) ↑ | Avg Steps ↓ | Med. / Mean Lat. (ms) ↓ | Wall (s) ↓ | Prompt Tok. | Comp. / Reas. |
| --- | --- | --- | --- | --- | --- | --- |
| Baseline CUA | 75.0 | 15.9 | 2,702 / 4,223 | 142.7 | 90.2K | 5.8K / 5.3K |
| Freefall [6] | 25.0 | 24.9 | 1,139 / 3,180 | 172.6 | 35.5K | 1.0K / 0.0K |
| Open-Skydive [41] | 10.0 | 27.4 | 1,971 / 3,412 | 187.8 | 64.1K | 1.5K / 0.0K |
| MiniSkydive (Ours) | 75.0 | 10.1 | 806 / 829 | 109.2 | 92.0K | 8.2K / 7.4K |

这个子集属于 20 任务抽样，成功率应与前面 47.2% 或 47.5% 分开比较。MiniSkydive 与轮次式基线同为 75.0% 成功率，平均 10.1 步对 15.9 步，每步首动作中位时延 806 ms 对 2,702 ms、均值 829 ms 对 4,223 ms，整任务墙钟时间 109.2 s 对 142.7 s；这些差异说明中位数和均值要一起看，远程队列尖峰会把 Freefall 的均值 3,180 ms 拉高到远大于其中位数 1,139 ms。

词元代价清楚可见：MiniSkydive 整个回合累计提示词元 92.0K，高于轮次式基线的 90.2K，也高于 Freefall 的 35.5K 与 Open-Skydive 的 64.1K；其中约 7.4K 推理词元放在首个动作的关键路径之外，并取得 35.3% 的多轮前缀缓存复用。原文说明系统 2 与系统一调用共同计入提示词元，低首次时延与低总计算量属于两个维度。

#### 性能与时延、长程稳定和跨骨干扩展

下面的三组分析分别比较推理日程、实时任务上的性能与时延位置，以及换用不同骨干后的统一流程表现。前两组回答事后校验能否减少步骤并让高分方案落在短时延区，第三组检查免训练流程在不同模型上的适用性，同时保留表现下降的骨干和只在特定分项提升的情况。

![原论文 Figure 4：Analysis of MiniSkydive. (a) Execution steps and action latency across reasoning schedules on…](/audio-research-portal/images/papers/2612.35593/figure-3-c4871589d568651a.png)

*论文图 3：事后推理效率、性能与时延位置及跨骨干扩展的三组分析（原论文 Figure 4）。*

分图（a）中，全量 OSWorld 上 MiniSkydive 为 16.8 步、1.10 s，动作前基线为 20.6 步、2.67 s，仅快模式为 23.7 步、1.22 s，仅慢模式为 20.8 步、2.54 s；省掉事后校验虽少约 0.12 s，却多出许多步。分图（b）在对数时延轴上把 MiniSkydive 放在不足 1 秒区的高分位置，实时 CUA 两个圆点同处不足 1 秒区但分数约 200 分档，系统 2 基线在 1 秒右侧。分图（c）显示四个骨干的全局 IA-QTF1：Qwen3.5-9B 由 0.331 升到 0.401，Qwen3.5-35B 由 0.331 升到 0.427，DeepSeek-V4.1-Flash 由 0.416 升到 0.494；Qwen3-Omni 则由 0.365 降到 0.359，柱上标注的 +0.349 是 NCCS 增益，全局分实际略降。

跨骨干段还显示，MiniSkydive 令静态视觉语言骨干 Qwen3.5-9B 与 Qwen3.5-35B-A3B 的全局分分别增加 0.070 与 0.096，响应时延改善约 1.2 倍与 1.1 倍；在原本就会处理连续全模态流的 Qwen3-Omni-30B 上，全局分略降 0.006，但 NCCS 从 0.074 升到 0.423、嵌套打断项增加 0.152，时延基本持平。流程可迁移，提升幅度随骨干和指标变化。

长程分析把步数预算、轨迹内单步时延和视频时长放在同一组对照中；其中分图（b）只在 20 任务子集上计算，分图（c）按经过分钟数分段统计，三个子图的横轴对应不同实验条件。这样安排是为了分别观察早期收敛、历史累积造成的时延膨胀以及数分钟流中的记忆保持。

![原论文 Figure 5：Long-horizon scaling, latency stability, and memory retention.](/audio-research-portal/images/papers/2612.35593/figure-4-de12890c7ec62563.png)

*论文图 4：步数预算、单步时延稳定性与长时记忆保持的三组曲线（原论文 Figure 5）。*

分图（a）中，10 步预算时 MiniSkydive 为 31.1%，轮次式基线为 20.3%，相差 10.8 个百分点；到 30 步时 MiniSkydive 47.5% 比 Freefall 19.4% 高 28.1 个百分点，且比 Open-Skydive 收敛更早。分图（b）中，随执行步数增加，轮次式基线的中位单步时延从 2.3 s 升至约第 24 步的 5.2 s，Open-Skydive 约在 1.8–2.8 s，Freefall 约 1.1–1.2 s，而 MiniSkydive 全程保持 0.76–0.99 s。分图（c）中，超过 4 分钟后 MiniSkydive 仍保留 0.405，轮次式触发方法降到 0.332，前 3 分钟 MiniSkydive 约在 0.521–0.534；这是流式主动交互的时长分层均值，单一视频案例不在此列。

#### 窗口、静默节拍与合并口径

窗口实验还揭示统计口径陷阱。去掉静默节拍过滤后，1Q1A 几乎不变，而长时 1QnA 的 F1 从 0.0379 降到 0.0197，整体召回变差、提示词元增加 68.1%；按样本合并后的全局微平均分反而更高，原因是在 5 分钟级静默流中模型几乎不说话，减少了并入全局计数器的假阳性。这里的全局 IA-QTF1 是跨样本合并的微平均，与长时引导召回属于不同视角；Skydive-Arena 总分则先对每项任务有效轮次求分，再跨 13 项任务求总体，接近宏平均口径，两者统计对象不同。

### 失败场景、声学边界与复现前提

#### 已观察到的失败与竞争

原文错误分析列出三类具体失败。第一，公式密集型离线表格规划上，MiniSkydive 在 LibreOffice Calc 只有 29.8%，低于高档动作前推理基线的 44.7%，说明多单元格公式推导仍受益于先想后输。第二，亚秒级反射会与异步系统 2 更新争用，关闭系统 2 虽提高 Foley 与 That 单项，却损失整体纠错；后台校验因此需要按任务选择性触发与节流。

第三，音乐和节拍类任务暴露语音前端的边界。论文的音频入口以语音活动检测和语音识别为主，转录会丢掉音高、节奏与音色；原文报告 Chorus 与 Duet 上所有基于 ASR 的开源系统都低于 100 分，原生端到端 Skydive 分别为 430 与 754。原文把扩展到原始非语音声学事件列为后续工作，当前语音转录成绩也提示音乐或环境声理解能力有限。

连续无提示指导仍是弱项。OmniInteract 的 1QnA 烹饪引导分项上，所有被测系统都低于 0.05 IA-QTF1，原文提到与已报告的 0.052 上限相近；微小视觉事件若无人明确发问，目前的待办监控与语音触发难以可靠发现。会应答与会主动发现细微错误之间仍有明显距离，其他分项的高分无法弥补这一低分。

#### 复现、部署与说话人条件

部署证据也有限。大部分定量结果来自确定性浏览器或桌面基准，Skydive-Arena 语音是预合成并按时间表注入，OmniInteract 时延到首个文本词元为止，不含神经 TTS；真实房间中的回声、多人重叠说话、说话人分离（即判断每个语音片段由谁在何时说出）均缺少量化结果，原文也未披露说话人分离模块。实时桌面只以定性案例展示透明覆盖层、部分语音打断和 340 ms 重定位，尚缺大样本统计。

工程上还缺少若干复现所需值：H800 为本地推理硬件，GPU 卡数与显存未披露；OSWorld 20 任务子集与 360 任务全集须分开使用；温度、采样参数、随机种子控制策略以及主表置信区间未披露，尽管 Skydive-Arena 世界种子固定。作者代码仓库当前可用，README 已覆盖安装与推理，文档完整性为部分；所给证据没有确认专用权重、完整评测数据或一键运行环境，代码可见与所有结果直接复现之间仍有距离。

适用范围上，若任务需要复杂公式前置推导、低声学延迟的音乐节拍匹配或多人真实麦克风协作，当前免训练流程适用性较弱；若有稳定服务接口、可接受更多词元且任务以流式桌面操作为主，它通过关闭动作前推理、异步事后校验和原始历史回读换取较低首动作时延。选择时应把公开基准上的分数、词元与时延代价、缺失的声学与部署验证放在一起判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率、声道数、音频帧长与编码码率原文未披露；Silero-VAD 语音阈值为 0.5，持续语音活动 300 ms 后每 250 ms 输出增量转录，Qwen3-ASR-1.7B 每语音段约 45 ms（NVIDIA H800 GPU）；屏幕轮询为 Skydive-Arena 每 85 ms、实时桌面活跃每 120 ms 或空闲每 600 ms、OmniInteract 1 fps，像素变化高于 0.35%–2.0% 时唤醒并至多收集 5 帧；RTF 与前瞻窗口未披露。
- **训练与评测数据**：无模型训练阶段（纯推理与提示驱动）；不使用监督、强化或全双工后训练数据。评测数据为 OSWorld-Verified 的 360 个 Ubuntu 任务、Skydive-Arena 的 13 个英语交互任务、OmniInteract 的 250 段流式音视频；各基准训练或测试划分原文未披露。
- **算力与训练耗时**：无训练耗时；Qwen3-ASR-1.7B 等本地开放权重方法在 NVIDIA H800 GPU 上运行，单个语音段约 45 ms；GPU 卡数、显存、整机配置与远程模型所用硬件原文未披露，OSWorld 20 任务效率测试为一次运行一个任务。
- **核心超参数与配置**：无优化器、学习率与批大小；系统一关闭推理，系统 2 使用低档推理，标准图形界面基准关闭本地命令执行与覆盖层。VAD 阈值 0.5，持续语音 300 ms 后每 250 ms 输出，像素变化门槛 0.35%–2.0%、至多 5 帧；OmniInteract 默认窗口为 16，并比较 4、8、16、32；温度与采样参数原文未披露。
- **推理速度与部署开销**：OSWorld-Verified 20 任务子集上，每步首动作时延中位数 806 ms、均值 829 ms，整任务墙钟 109.2 s，累计提示词元 92.0K（其中约 7.4K 为关键路径外推理）；OmniInteract 为 865 ms 到首个响应词元，接外部流式 TTS 再加 100–150 ms 首块合成；未披露 RTF、显存与参数量。
- **开源产物与协议状态**：作者代码仓库当前可用：<https://github.com/MiG-NJU/MiniSkydive>；README 文档完整性为部分，覆盖安装与推理。所给证据未确认专用模型权重、Skydive-Arena 数据或演示地址是否提供，也未确认可直接复现全部实验。
- **附录与补充材料要点**：附录给出 OSWorld-Verified 分域成绩、Skydive-Arena 13 任务规格与各任务成绩、效率与滚动窗口敏感性、失败分析、定性案例和系统提示模板；本文无训练附录，未给出温度与完整部署参数。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.35593v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：三项评测均有可核对数字：OSWorld 47.5% 略高于 47.2% 且步数 16.8 少于 20.6，Skydive-Arena 453.0 为开放最高并领先 Open-Skydive 226.2 分，但 Calc 29.8% 低于 44.7% 且 Impro、Thunderbird 等子域未第一。

- 核心优势：给出免训练调度系统的完整机制，以解耦视听感知与动作执行、System 1/2 共享上下文、滚动压缩加时间区间召回共同支撑流式交互。

- 核心优势：直接消融覆盖多组件：去 System 2 后 OSWorld 降至 21.7%，去解耦感知后 OmniInteract NCCS 降至 0.0796，去关键帧取回后 Skydive-Arena 降至 360.6。

- 主要短板：主要比较未报告重复试验方差、置信区间或显著性检验，OSWorld 对 Baseline CUA 的 0.3 个百分点领先及 OmniInteract 对 Open-Skydive 的 0.0029 优势均不能视为稳定统计结论。

- 主要短板：与显示 865 ms 只到首个文本回复词元，未覆盖语音合成后用户实际听到回答的完整时延；完整 RTF、算法前瞻及主模型推理硬件与并发规格当前证据不足，待核。

- 主要短板：与显示主实验仅评英文音轨，音频前端仅依赖 VAD 与识别，Penguin、Chorus、Foley、Stop 等关键子项未居开放方法首位，非语音声学线索和跨语种泛化仍受限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
