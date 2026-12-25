---
title: "Bandera: A Cascaded Multimodal Full-Duplex System with Audio-Visual Turn-Taking"
date: 2026-12-24
draft: false
tags: [全双工语音交互, 多模态学习, 音视频, 流式处理, LoRA]
categories: [论文速递]
description: "论文把理解请求并决定说什么交给视觉语言模型，把低延迟的何时起答或停口交给共享的音频-视觉轮次模型，在多项重放基准上获得更高主动视觉响应和更低托管令牌消耗，但训练披露、评审分组与失败案例边界限制了可复现性和泛化结论。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.37717"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Bandera：把多模态推理与实时话轮控制拆开的级联全双工系统"
paper_digest_original_title: "Bandera: A Cascaded Multimodal Full-Duplex System with Audio-Visual Turn-Taking"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.37717v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.37717v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.37717v1.pdf"
paper_digest_version_manifest_sha256: "82b96736becde1ce3decfe56f658d1004ae9ed4a09912b8e9866d8212b365019"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"method","id":"method.lora","label":"LoRA"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "论文把理解请求并决定说什么交给视觉语言模型，把低延迟的何时起答或停口交给共享的音频-视觉轮次模型，在多项重放基准上获得更高主动视觉响应和更低托管令牌消耗，但训练披露、评审分组与失败案例边界限制了可复现性和泛化结论。"
paper_digest_reader_sections: [{"heading":"持续看见与听见时，插话信号为何不等同于一次问答","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把判断说什么与判断何时动作拆给不同模块","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 秒音视频到播放与历史回写的张量流","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"共享轮次模型的轻量后训练与推理期阈值边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"交互总分、主动提醒、停止时延与调用费用","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"视觉阈值、重复提醒、引导与帧窗的消融结果","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"可复现边界、评测公平性与尚未验证的部署条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Zeyuan Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Jiaben Chen"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Yuncong Yang"},{"affiliations":["机构信息未能从 arXiv PDF 文本可靠映射"],"name":"Haoyu Zhen"}]
paper_digest_abstract_sha256: "df0b97c1899eab6c49d30199f9b9382518b9a0e8b71fd2562fd02fa426aa933d"
paper_digest_sidecars: {"citation.bib":{"sha256":"2567e6a5d5e95c56530ea5c1aaab682438006413c7b6ddb5436128256d8e1e91","url":"/audio-research-portal/client/papers/2026-12-24/2612-37717/citation.bib"},"citation.json":{"sha256":"856dc474afc7eb3563005d6360d22431fbeca9daea58b7bf3a3bf045f0185b4b","url":"/audio-research-portal/client/papers/2026-12-24/2612-37717/citation.json"},"citation.ris":{"sha256":"08cb3f495bc18cb5c396f2ad50d8682a730091889008d55b0005f41a610f14a1","url":"/audio-research-portal/client/papers/2026-12-24/2612-37717/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e456aaacd1b3b180a22f968a9762d09894373dbaeaf9f7c29add6e1f4f22a3c9","url":"/audio-research-portal/client/papers/2026-12-24/2612-37717/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "603a3609dbafa70daa2c6094d30b321176350e775ce1de0e66bd7e42d659a10e"
paper_digest_api_reader_plan_sha256: "b8416a55d8fe5020001a9bab1f7ad95cd92e5ee0d6c4f0c86e004998d8ace07f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ddde8734c73077a44d651f452af32efb04c8b55c816434cb715cbf4b8a96e077"
paper_digest_api_reader_source_table_count: 7
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c7e2b9759c479537dafa46722ca04a9d7b21e62af66833d0f6875310cddab9c6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "22cf2cc5e9db8f6b8ca87c8ca23d631092155709ee3ae2c9389d9427466eb263"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4c0b5d0a4b7c1ddd480d248bbfbc90c5fb6b43f4cb35e79486782c9a3a149143"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 Bandera：把多模态推理与实时话轮控制拆开的级联全双工系统

> 英文题目：*[Bandera: A Cascaded Multimodal Full-Duplex System with Audio-Visual Turn-Taking](https://arxiv.org/abs/2612.37717v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 7.3/10 | 技术严谨 6.5/10 | 实验充分 6.9/10 | 清晰度 5.7/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Zeyuan Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Jiaben Chen：机构信息未能从 arXiv PDF 文本可靠映射
- Yuncong Yang：机构信息未能从 arXiv PDF 文本可靠映射
- Haoyu Zhen：机构信息未能从 arXiv PDF 文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** Bandera 研究连续音频与视频流中的多模态全双工交互，目标是让助手在收听、观看和思考的同时说话，并能根据语音或场景变化决定等待、应答或打断自己。论文指出，端到端系统需针对连续交互专门训练；在 AV-DuplexBench 上，GPT-Realtime-2.1 与 Gemini-4-Live 在沉默时对用户指定的视觉线索缺少主动响应，Gander 与 MiniCPM-o 4.5 虽较常主动响应，但在播报时对视觉打断的停止成功率不足 10%。核心矛盾是跨轮语义推理较慢，而判断何时行动要求连续、低时延的音频与画面监测。

**核心思路与方法架构：** 核心洞察是语义推理与交互计时处在不同时间尺度，应让可替换的视觉语言模型（vision-language model，VLM）决定“看什么、说什么”，让独立的回合模型连续判断“现在是否行动”。中心 VLM（默认 Qwen3.8-27B，也可换成 Claude Opus 5）结合对话历史与近期观测生成回复文本和短视觉引导，后者说明要监测的事件及应作反应；底层推理模型无需为连续交互额外训练，外部 Qwen3-ASR 与 Qwen3-TTS 分别完成自动语音识别（ASR）与语音合成（TTS），使中心模型和各组件可独立升级。音频与视觉两个异步回合分支共享经 LoRA 后训练的 Qwen3-Omni-30B-A3B-Instruct 回合检查点，前者结合 Silero 语音活动检测（VAD）处理语音，后者在默认最近 4 帧上监测引导指定的事件和手势，控制器再结合当前播放状态决定播报、等待或停止。用户停顿时可预生成并缓冲回复，待音频分支确认说完再播；播放中遇到用户语音打断须经 ECAPA-TDNN 说话人核验，播完后用强制对齐只回写实际听到的前缀；视觉引导由已定稿的 ASR 片段等证据异步更新，未定稿的部分转写不会单独触发更新，且最近一次引导会保持到首次警报。视觉分支可在用户无语音时由保存的引导触发，若正在播报则令控制器停止，否则发起回复。

**关键实验与核心代价：** 在 AV-DuplexBench 上，Qwen3.8-27B 版 Bandera 的整体交互分数为 70.4，高于最强可比基线 GPT-Realtime-2.1 的 52.7；换用 Claude Opus 5 后整体分数为 70.7，但播报中的视觉打断成功率从 57.1% 降到 29.2%，视觉干扰误打断率则从 55.1% 降到 3.8%。在 AV-DuplexBench 之外，整套评测改用 Claude Opus 5，Bandera 在 OmniInteract 的总体分为 53.4，同判分组的 GPT-Realtime-2.1 为 30.4。50 段手势视频的消融显示，关闭视觉引导使停止成功率从 44.0% 降到 17.8%，决策时间中位数从 163 ms 增至 525 ms。按原文报告，AV-DuplexBench 上 Bandera 每小时使用 0.26M API token，而 GPT-Realtime-2.1 为 0.50M；该基准 API 总花费为 38.43 美元对 76.66 美元，不含本地计算。

**适用边界与深读导览：** 结论来自自动评分回放、脚本化手势视频和默认阈值设置，未覆盖人工听测、真实用户长期研究或主观语音质量评价；图 1 是渲染的交互示意而非实验样本。中心模型替换、视觉帧数、触发阈值和引导重激活都会改变时延、误触发与漏触发之间的平衡，不能把某一总体分数外推为所有条件下的改善。深读时应重点核查视觉引导如何跨轮保存、仅音频 LoRA 后训练的回合模型为何能支持视觉分支、说话人核验阈值与视觉窗口的敏感性，以及 API 成本与本地 GPU 开销的边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 持续看见与听见时，插话信号为何不等同于一次问答

按轮次问答的语音助手通常等用户说完再回答，这条规则在共同活动中需要扩展：用户可能边说边改主意，助手也可能在朗读长回复时被新语音或画面事件打断，甚至在双方都沉默时，场景变化本身就是请求助手先开口的信号。系统因此同时处理“该说什么” 和“此刻该说、等待还是停止”，并把语音插话、背景说话人与纯视觉触发分开处理。

困难在于两类判断的时间尺度不同。理解请求和拟定答复交给较大的视觉语言模型；若每一帧都调用它推理，延迟与费用都会显著升高。低延迟音频端点检测只覆盖语音停顿，锅水是否沸腾、杯子是否举起以及先前语音请求对应的后续视觉条件，需要由画面分支持续观察。Bandera 的安排是让视觉语言模型决定看什么和答什么，让持续运行的轮次模型决定何时动作，因此中央推理模型保持现有训练状态即可参与全双工交互。

下面的事件时间线把这种分工放进一个具体场景：用户先要求助手在锅水达到翻滚沸腾时提醒，同时帮忙缩短邮件草稿；助手边读草稿边保留监视条件，用户在中途插话修改邮件，之后画面中的沸腾由视觉分支触发中止朗读并发出提醒。时间线还标出中央模型推理、视觉触发条件设置、持续等待和最终插话之间的关系。这种“先说条件、后由画面兑现” 的结构，是这一模式与纯语音端点检测的关键差别。

![原论文 Figure 1：Multimodal full-duplex interaction with Bandera.](/audio-research-portal/images/papers/2612.37717/figure-1-a5d71723bb2d9ea9.png)

*论文图 1：用户插话修改邮件时保留沸腾监视条件，并在视觉事件出现后由助手主动打断朗读（原论文 Figure 1）。*

这个示例的重点是两项状态可以并存：插话修改邮件只更新当前回复内容，先前的“监视翻滚沸腾” 条件继续保留；后来视觉事件即可触发动作。原图注明场景为渲染画面、对白与时间点为脚本化示意，因此它展示的是目标交互形态；真实系统在家庭环境中的识别率或时延需要另由实测判断。

### 把判断说什么与判断何时动作拆给不同模块

从系统组成看，Bandera 是模块化级联，各项能力分到明确模块。中央视觉语言模型 \(\phi\) 接收当前对话与最近画面，生成待播放的回复文本，并在需要时生成一句视觉引导；语音识别模块把用户语音转成文字，流式语音合成把回复变成音频；共享权重的音频轮次模块 \(\theta_A\) 与视觉轮次模块 \(\theta_V\) 分别监视语音端点和画面事件；控制器再结合当前播放状态发出播放、停止或等待指令。论文强调的增量在于把慢速推理与实时轮次判断拆开，中央模型和语音模块可独立升级。

完整路径中有两个汇合点。其一是待播放回复：用户出现停顿时，系统可先让视觉语言模型生成文本并合成音频，控制器把音频放行条件压在音频轮次模块的确认上，用户若继续说就取消，以避免短暂停顿造成抢话。其二是对话历史：系统只把用户实际听到的文本写回历史，完整播放写整段，播放被打断则用强制对齐找出已读前缀，使历史对应双方共享的上下文。

轮次判断覆盖多种情形。下面的 4 段示意并排画出语音驱动的起答与打断，以及由更早语音指令触发的视觉起答和中止，便于看清控制器面对连续流中的时机选择。这 4 段是 4 种并列的交互情形，每段都把用户波形在横轴上的位置与系统开始或停止说话的竖线对齐。

![原论文 Figure 2：Audio and visual turn-taking.](/audio-research-portal/images/papers/2612.37717/figure-2-501a5d60ca7e95cc.png)

*论文图 2：音频结束起答、用户插话停止，以及举杯和狗起身两类视觉事件触发动作的对照（原论文 Figure 2）。*

左侧两段是音频驱动：用户问完时间后系统开始回答；用户说“等一下” 时，已播放的绿色波形在红色停止标记处截断。右侧两段是跨模态：用户先说“我举杯时告诉我” 或“狗起身时停下”，后来蓝色视觉事件点分别触发系统开口或停止。短暂语音重叠需要结合对话状态判断是否构成插话，场景事件也要与先前条件及当前播放状态合并；虚线波形对应尚未播放完的回复。

### 从 1 秒音视频到播放与历史回写的张量流

#### 输入缓冲与对话文本的构造

取一个便于核算的 1 秒片段：麦克风送入连续音频波形，摄像头按论文给出的 2 fps（帧/秒）新产生约 2 帧，而视觉轮次分支保留最近 \(n_{fr}=4\) 帧，因此它看到的是约 2 秒采样跨度内的最近 4 帧，包含这 1 秒之前的历史帧。原文列出的可追踪信息包括序列与标量类型；音频采样率、量化位深、语音活动检测（VAD）的帧长与步长、语音识别分块长度、图像分辨率、文本长度、模型隐藏维度、说话人嵌入表征维度，以及离散语音码本或码率等具体尺寸，留待实现材料补充。

设 \(t\) 表示当前处理时刻，\(a_t\) 是当前音频段，类型为波形片段；Silero 语音活动检测先判断它属于说话还是停顿，流式语音识别把同一音频转成当前用户转写文本 \(x_t^u\)。文本历史记为 \(H_t\)，则当前对话 \(D_t=H_t\oplus x_t^u\)，原式中的 \(\oplus\) 在这里是文本追加或拼接，结果是交给中央视觉语言模型 \(\phi\) 的文本序列。视觉输入 \(F_t^\phi\) 是最近图像帧序列；\(\phi\) 依 \(D_t\) 与 \(F_t^\phi\) 生成回复文本 \(x_t^r=\phi(D_t,F_t^\phi)\)，需要时还生成短文本视觉引导 \(x_t^g\)，不需要则为空。回复文本去语音合成，视觉引导只去视觉轮次模块，二者去向不同。

同一 1 秒音频还会分到另外 3 路：语音活动检测给出说话或停顿，轮次模块 \(\theta_A\) 读取音频段和历史以判断端点，说话人核验从音频提取表征，语音识别结果则反过来进入历史。画面帧也分成两路：最近 4 帧 \(F_t^V=\{f_{t-n_{fr}+1},\ldots,f_t\}\) 供视觉轮次模块持续判断，较新的或按需取用的帧 \(F_t^\phi\) 供中央模型理解场景。这里的合并对应文本追加、音频播放与控制器状态的汇合，流程中没有检索模块。

#### 音频轮次、缓冲起答与说话人核验

在用户停顿处，音频轮次模块的判定写作 \(\theta_A(a_t,H_t)\)。若结果为 1，控制器才放行已经生成并缓冲的回复；这里的 1 是论文的二值判定，历史 \(H_t\) 是文本条件，输入 \(a_t\) 是音频片段，输出最终作用于播放开关。系统之所以能边等边说，是因为视觉语言模型生成与语音合成可提前进行，而播放等待该条件成立；若用户随即恢复说话，控制器取消待播回复。助手正在播放时，音频条件简写为 \(\theta_A(a_t)=1\)，它表示检测到可能的语音打断，最终停止还需经过后续核验。

核验使用说话人嵌入：从当前音频 \(a_t\) 提取 \(E(a_t)\)，再与用户首轮得到的参考 \(u\) 比较余弦相似度，原文设定接受打断的条件为 \(\cos(E(a_t),u)\ge\gamma\)，默认 \(\gamma=0.25\)，等号也算通过；论文说要在获得足够语音后才进行这项核验，但没有给出“足够” 的时长。该检查的职责是过滤背景中的其他说话人，多人对话逐句标注谁在何时说话属于另一类任务。

通过核验或被视觉条件触发后，控制器才向播放模块发出播放、停止或等待。回复文本 \(x_t^r\) 经流式语音合成成为音频波形 \(\hat{a}_t\)，播放结束后历史只追加用户真正听到的文本：完整播放时该文本就是整段 \(x_t^r\)，被中断时用强制对齐从已播放音频和原文本找出前缀 \(\tilde{x}_t^r\)，再按原式把 \(D_t\) 与该前缀接回更新后的历史。前缀是文本序列，强制对齐的结果用于定位已播放内容；这一步防止模型把被截断而尚未播放的后半句当作已经说过。

#### 视觉条件、标量概率与触发后的动作

视觉分支把当前对话 \(D_t\)、最近用户语音侧输入 \(C_t\)、最近 \(n_{fr}\) 帧 \(F_t^V\) 和视觉引导 \(x_t^g\) 一起交给 \(\theta_V\)。原文只将 \(C_t\) 列为最近用户语音侧输入，其张量形式尚待明确，这里按原符号保留其语音侧输入定位。\(\theta_V\) 先取模型输出的第一个候选词在“肯定” 与“否定” 两个词元之间的归一化概率：若把该标量记为 \(p_t^V\)，其值在 0 到 1 之间；归一化排除了其他词项占据的概率质量，使阈值比较针对二选一偏好。动作条件是 \(p_t^V\ge\tau\)，默认对主动起答和打断都取 \(\tau=0.8\)，等号同样触发动作。阈值越大，触发越保守；完整受试者工作特征曲线与各阈值下的误触率仍需额外数据支持。

跨模态的关键条件是 \(x_t^g\)：中央视觉语言模型根据对话和帧说明“监视什么、触发后怎么回答”，例如在水翻滚时提醒；更新是异步的，只有最终确定的语音识别片段能触发更新，只有不完整转写还不够。在无视觉引导时，视觉模型仍可按原文描述对明显停止手势或危险事件动作；有引导时，典型流程是在识别到用户举杯、水沸腾等事件后，助手若正在说话就停止播放并由中央模型结合引导生成提醒，若当时沉默则可主动起答或作答。在无新事件时 \(x_t^g\) 可为空，持续逐帧判断由 \(\theta_V\) 完成，中央视觉语言模型只在需要更新引导或生成回复时调用。

两个轮次分支共享检查点但异步执行，这使音频能在不等新画面时判断停顿，画面也能在无人说话时触发；最终由控制器综合当前播放状态。音频与视觉判定在同一时刻冲突时的优先级、重复触发的去抖细节以及网络调用失败后的回退策略，现有材料尚未给出，属于实现层面需要补充的细节。视觉引导是一段条件文本，用于说明监视对象与触发后的回应；整体流程围绕前向推理、语音播放与强制对齐展开，扩散反向采样属于另一类生成过程。

### 共享轮次模型的轻量后训练与推理期阈值边界

论文报告了对共享轮次模型 \(\theta\) 的轻量后训练：\(\theta_A\) 与 \(\theta_V\) 使用同一检查点，该检查点从 Qwen3-Omni-30B-A3B-Instruct 初始化，并在 1 块 NVIDIA B200 上用 LoRA（低秩适配）训练 2k 步。原文称后训练只使用音频，而该共享模型又能在视觉引导、最近帧和语音条件下执行视觉轮次判定；这一跨模态能力来自基座模型还是训练混合，现有材料尚未进一步拆分。中央视觉语言模型默认是 Qwen3.8-27B，语音识别与合成分别为 Qwen3-ASR 和 Qwen3-TTS；换用 Claude Opus 5 属于评测中的中央模型替换，系统其余组件保持原有角色。

现有材料能确认的配置包括模型名与 2k 步。训练语料来源、规模、语种、样本构造、正负标签、损失函数、梯度如何穿过两个分支、LoRA 秩与目标层、优化器、学习率、批大小、温度或训练与验证划分等细节尚待补充，可训练参数量与总参数量也尚无报告。“肯定与否定概率归一化” 是推理时的输出规则，其与训练损失之间的对应关系仍需额外证据；中央视觉语言模型、语音识别、语音合成或说话人核验是否参加 LoRA 更新，同样以原文披露为限。复现时这些缺项应保留为待确认信息，并按论文给出的模型名与步数记录现有配置。

从执行方向看，推理阶段是在线、分块地接收音频与画面，中央模型按需生成回复和引导文本，流式语音合成随后产生可播放波形；训练阶段报告的是对轮次检查点的 LoRA 后训练。整个流程围绕前向推理、语音播放与强制对齐组织，检索增强与扩散反向采样均在系统描述之外。阈值 \(\gamma=0.25\) 与 \(\tau=0.8\) 属于推理判定规则，原文只说明它们在推理时的作用，训练损失与梯度中的参与情况尚待确认。训练时序与播放时的中止历史回写分开理解：强制对齐只决定哪些已合成文本算作真正说过，并把它作为后续推理历史；这份前缀作为推理上下文保存，不回写为新的训练样本。

### 交互总分、主动提醒、停止时延与调用费用

结果部分先统一协议。论文在 AV-DuplexBench 上做了 845 次实时回放并用官方评分器；在 OmniInteract 的 250 段视频上评分；在 Omni-StreamingEval 的全部 360 个主动提醒样本上测试；在 Big Bench Audio 的 1,000 个口语问题上测答案正确率；另用 eot-bench 英语验证集的 1,250 个停顿、50 段手势视频、API（应用程序接口）费用和停止时延做分析。多数指标以百分比报告，箭头方向随表头而定；这些指标衡量交互时机、回答正确率或费用，音质主观分属于另一类评估。

公平性需要结合具体评测条件。AV-DuplexBench 中 GPT-Realtime-2.1 由作者以默认轮次设置在 1 fps 下运行，Freefall 用 Claude Opus 5，其他部分基线分数取自基准论文；OmniInteract 的评分模型按行分组，前四行使用一个评审模型，后两行使用 GPT-5.6-sol，因此跨组比较只宜作参考；Big Bench Audio 中 Bandera 的转写与评审模型、MiniCPM-o 4.5 的自测方式以及直接取自 Artificial Analysis 的其余分数存在差异；停止时延中 GPT-Realtime-2.1 的数值来自对 115 段原始录音的重新评分，Bandera 的中位数也经重新测量。该组评测覆盖任务表现、交互时机、正确率与费用；音色、自然度或识别词错误率需要另行测量。

#### 多基准交互表现与主动提醒

在 AV-DuplexBench 上，默认 Qwen3.8-27B 的 Bandera 总交互分为 70.4，原文报告其高于 GPT-Realtime-2.1 17.7 分、高于 Gemini-4-Live 19.5 分；换成 Claude Opus 5 的中央模型后为 70.7，但视觉打断成功率从 57.1% 降到 29.2%，误触发率从 55.1% 降到 3.8%。这说明总分相近可能由不同的敏感度与保守度换取，换模型的影响需要按分项判断。OmniInteract 在相同评审条件下的对比中，Bandera 为 53.4，GPT-Realtime-2.1 为 30.4；主动响应分项为 67.7 对 7.9，前四行使用了别的评审模型，跨组排座次需要额外控制评审差异。

主动提醒任务更能看出跨轮次保存条件和纠错的作用。该组在 Omni-StreamingEval 上用同一个评审模型评分：事件提醒计目标出现后 10 s 内是否成功，事后提醒按样本成功率计，纠错则检查整段回答是否指出错误前提；三个任务样本量不同，最终平均采用等权宏平均。读者要特别区分“任务内成功率” 与“把全部样本混在一起的总体成功率”，下面保留完整的两行对比。

| System | ER↑ | PER↑ | CR↑ | Avg.↑ |
| --- | --- | --- | --- | --- |
| MiniCPM-o 4.5 | 24.2 | 40.4 | 73.7 | 46.1 |
| Bandera | 28.1 | 44.4 | 83.5 | 52.0 |

MiniCPM-o 4.5 的三项成功率分别为 24.2%、40.4% 和 73.7%，Bandera 为 28.1%、44.4% 和 83.5%，平均从 46.1% 升到 52.0%，即高 5.9 个百分点，这是两个平均得分之间的绝对百分点差。纠错项的领先最大。这里的平均先把三项各算一个成功率再等权平均，对应的是三项任务的平均表现；把 128、99、133 个样本合并成一个总体比例属于另一种口径，两者含义不同。

#### 口语问答的上限与视觉停止时延

系统要在持续监听时保持口语理解能力，因此论文另测 Big Bench Audio。该基准含 1,000 个口语问题，先转写口语回答再与参考答案比对；Bandera 一侧的转写与评审模型在附录说明，而若干基线分数来源不同。下面的表保留完整八行，准确率方向为越高越好；表中的百分比是答案正确率，响应及时率属于交互指标。

| System | Accuracy (%)↑ |
| --- | --- |
| GPT-Realtime-2.1 (high) | 95.8 |
| Gemini 4 Live (high) | 97.9 |
| Qwen3.5-Omni Plus Realtime | 98.7 |
| Moshi | 4.4 |
| Freeze-Omni | 33.4 |
| MiniCPM-o 4.5 | 56.6 |
| Bandera | 96.6 |

Bandera 的 96.6% 比 GPT-Realtime-2.1 的 95.8% 高 0.8 个百分点，低于 Gemini 4 Live 的 97.9% 与 Qwen3.5-Omni Plus Realtime 的 98.7%，该表最高值为 Qwen3.5-Omni Plus Realtime 的 98.7%；MiniCPM-o 4.5、Freeze-Omni 与 Moshi 在该表中较低。由于转写和评审链路存在差异，小数级差距宜按评测条件解读；论文支持的是 Bandera 在自身评测链路下正确回答绝大多数问题。

视觉事件触发的价值还取决于从事件开始到助手真正停声要多久。这里的端到端时延定义为视觉线索开始到音频播放结束，只统计 5 s 官方窗口内成功的中止；P50 与 P80 分别是成功中止样本的第 50 与第 80 百分位，越低越好。下面列出 AV-DuplexBench 的两系统和 50 段手势试验中的 Bandera。P50 描述典型成功案例，P80 用于观察尾部，二者分母均为成功中止样本。

| Evaluation | System | P50↓ | P80↓ |
| --- | --- | --- | --- |
| AV-DuplexBench | Bandera | 1.52 | 2.22 |
|  | GPT-Realtime-2.1 | 1.38 | 2.39 |
| Gesture trials | Bandera | 1.12 | 1.44 |

在 AV-DuplexBench 同一行组内，GPT-Realtime-2.1 的 P50 为 1.38 s，比 Bandera 的 1.52 s 更低，也就是中位停止更快；但 P80 上 Bandera 为 2.22 s，比 GPT 的 2.39 s 低 0.17 s，显示其高百分位尾部较短。手势试验只展示 Bandera，其中位数 1.12 s、P80 为 1.44 s，与未展示系统比较需要额外数据。这些分位数以成功中止为条件，未成功或超出窗口的案例不在分母内，因此总体可靠性还需结合成功率判断。

#### 按需调用带来的令牌与费用差异

论文的省费主张来自把逐帧观看留在本地：视觉轮次模块连续处理视频，中央模型按需调用。API 令牌表按每小时或每 250 段视频计，并用同一令牌价格下的相对比例表示费用；这只说明调用量，本地模型计算属于另一部分成本。这里列的是输入与输出合计的调用量，下面保留两行原始单位与数值。

| Benchmark | Unit | Bandera | GPT-Realtime-2.1 | Relative cost |
| --- | --- | --- | --- | --- |
| AV-DuplexBench | Tokens per hour | 0.26M | 0.50M | 51.7% |
| OmniInteract | Tokens per 250 videos | 4.84M | 42.26M | 11.5% |

在 AV-DuplexBench 上，Bandera 每小时 0.26M 个令牌，GPT-Realtime-2.1 为 0.50M，相对费用为 51.7%；在 250 段 OmniInteract 视频上，Bandera 为 4.84M，基线为 42.26M，比例降到 11.5%。原始精度分别保留表中位数与有效数字，0.26M 对应 2 位有效数字，精确值以原始记录为准。两行比较基于同一令牌价格假设；实际账单随供应商计价和汇率变化。

把调用量换成货币后，还要看各基准的费用是否同向。总 API 费用以美元（USD）计，原文明确排除本地计算成本，因此它反映托管调用账单；系统总拥有成本还需计入本地算力。下面保留三系统在三项基准上的金额；同一列共享同一批评测样本，不同列属于不同基准批次，跨列相减没有业务含义。

| System | AV-DuplexBench | VideoFDB | Omni-StreamingEval |
| --- | --- | --- | --- |
| GPT-Realtime-2.1 | 76.66 | 15.41 | 24.84 |
| MOSS-Live | 71.15 | 4.83 | 23.00 |
| Bandera | 38.43 | 8.66 | 12.42 |

在 AV-DuplexBench 与 Omni-StreamingEval 两列，Bandera 的 38.43 与 12.42 分别为表中最低；在 VideoFDB 列，MOSS-Live 的 4.83 低于 Bandera 的 8.66，也低于 GPT-Realtime-2.1 的 15.41，因此 Bandera 在该列居后。单位均为美元，数值不含本地 H200 等计算开销；若计入本地 GPU（图形处理器）消耗，结论需要重新核算，完整本地成本仍需另行统计。

### 视觉阈值、重复提醒、引导与帧窗的消融结果

#### 触发阈值与重复提醒

所有消融都在 Omni-StreamingEval 的同一个主动提醒总体评分上做，首行配置用 \(\tau=0.8\) 且只提醒一次；其余每行只改一个因素，平均列为三项任务成功率的等权平均，最后一列是相对首行的平均分变化。下面的表让阈值从 0.8 提高到 0.9，并比较提示消失后重新激活提醒的重复提醒版本。

| Setting | ER↑ | PER↑ | CR↑ | Avg.↑ | ∆ |
| --- | --- | --- | --- | --- | --- |
| Bandera | 28.1 | 44.4 | 83.5 | 52.0 | – |
| - w/ τ = 0.9 | 23.4 | 40.4 | 81.2 | 48.3 | −3.7 |
| - w/ repeated alerts | 22.7 | 24.2 | 79.7 | 42.2 | −9.8 |

三行中，首行配置在事件提醒、事后提醒、纠错及平均值上都是展示行里的最高值；阈值升到 0.9 使平均分从 52.0 降到 48.3，即下降 3.7 分，而重复提醒降到 42.2，即下降 9.8 分。论文据此认为在这些任务上把最近一次引导保留到首次提醒即可。该表报告的是三类成功率与平均分；误提醒率与漏报率的独立分母尚需另设指标。现有结果支持在 Omni-StreamingEval 这一主动提醒设置下，提高阈值或重复提醒会降低平均分的结论；其他场景的误报与漏报表现需要另行实验。

#### 视觉引导与最近帧数

另一组消融在 50 段手势视频上重放四类语音指令：直接说出目标手指数、要求从和推得目标数、要求在目标出现时停止讲故事，以及只应先说准备就绪并保持沉默的控制情形。系统做出的第一个动作必须符合请求，并落在目标出现后 0.6 s 到目标消失后 1 s 之间才算及时；播放未处于活动状态时不计中止成功率。下面的表比较默认视觉引导加 4 帧、去掉引导以及只取 1、2、8 帧的效果，毫秒列为决策时间中位数，越低越好。

| Setting | Direct↑ | Reason.↑ | Stop↑ | False↓ | ms↓ |
| --- | --- | --- | --- | --- | --- |
| Bandera | 34.0% | 6.0% | 44.0% | 0.0% | 163 |
| - w/o guidance | 20.0% | 2.0% | 17.8% | 6.0% | 525 |
| - w/ nfr = 1 | 52.0% | 14.0% | 30.0% | 0.0% | 116 |
| - w/ nfr = 2 | 40.0% | 4.0% | 34.7% | 0.0% | 134 |
| - w/ nfr = 8 | 28.0% | 6.0% | 38.8% | 0.0% | 238 |

去掉视觉引导后，直接请求的及时回复率从 34.0% 降至 20.0%，推理请求从 6.0% 降至 2.0%，中止成功率从 44.0% 降至 17.8%，决策时间中位数从 163 ms 升到 525 ms，控制误回复从 0.0% 升到 6.0%；因此本组所有方向都支持引导改善该手势任务，效果同时体现在成功率、误回复与延迟。这一对比覆盖 50 段视频和特定四类指令，外推到开放式视觉监视需要补充实验。

帧窗长度需要权衡。只取 1 帧时，直接请求 52.0%、推理请求 14.0% 都高于默认的 34.0% 与 6.0%，中位数也降到 116 ms，但中止成功率只有 30.0%，低于 4 帧的 44.0%；8 帧的直接请求与及时性继续变差且耗时升到 238 ms。取 2 帧是折中：相对 4 帧，直接请求高 6 个百分点、决策时间少 29 ms，这两项差值由原文明确报告；但推理请求低于 4 帧的 6.0%，中止成功率也低于 44.0%。默认 4 帧偏向可靠打断，1 帧偏向快速起答，各配置的强项不同。

### 可复现边界、评测公平性与尚未验证的部署条件

可复现性取决于材料披露。原文给出模型名、LoRA 在 1 块 B200 上训练 2k 步、视频 2 fps、最近 4 帧、阈值 \(\gamma=0.25\) 与 \(\tau=0.8\)；训练语料、标签、损失、LoRA 秩与目标层、优化器、学习率、批大小、温度、可训练参数量、显存占用、RTF（实时因子）或 TTFA（首音延迟）等细节尚待补充。Bandera 的代码、模型权重与训练数据当前是否公开可用尚无法确认，因此现有信息仅足以理解机制和复现实验思路，无法据此直接运行完整实现。

评测与费用也有边界。OmniInteract 的评审模型分组不同，Big Bench Audio 的转写和评分链路存在差异，若干公开或商业系统分数来自引用，同机重跑范围有限；停止时延只统计成功中止，费用表排除本地计算，主动提醒平均是等权宏平均。附录同时写明：使用托管视觉语言模型时，4 块 NVIDIA H200 服务 8 个并发会话，另有第 5 块 H200 本地运行 Qwen3.8-27B；吞吐、并发退化、峰值显存与完整本地电费尚待报告，API 账单低与总体成本低之间需要纳入本地算力再判断。

验证范围仍有空白。手势试验、脚本化时间线和多个离线重放基准反映的是受控评测；真实家庭中长期运行、多人同时说话、背景说话人切换、首轮参考之后声学条件变化、跨语种、网络抖动、隐私同意与摄像常开的资源消耗等场景均待补充。说话人核验在获得足够语音后以固定余弦阈值过滤背景声，阈值敏感性消融仍缺；视觉引导在重复事件下表现更差，也可能受一次提醒假设限制。模块化允许独立换模型，同时引入托管接口、同步与费用等依赖，这些是采用前需要另行验证的工程条件。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、量化位深、麦克风通道、语音活动检测帧长与步长、语音识别与语音合成的分块长度、码率、码本、前瞻窗口、RTF（实时因子）或 TTFA（首音延迟）；可确认视频按 2 fps 采样，视觉轮次使用最近 nfr=4 帧，语音识别与语音合成为流式，系统按分块音频与相机画面在线运行。
- **训练与评测数据**：LoRA（低秩适配）后训练的语料、规模、语种、标签与训练验证划分原文未披露。评测包括 AV-DuplexBench 845 次实时回放、OmniInteract 250 段视频、Omni-StreamingEval 360 个主动提醒样本（事件提醒 128、事后提醒 99、纠错 133）、Big Bench Audio 1,000 个口语问题、eot-bench 英语验证集 1,250 个停顿及 50 段手势视频。
- **算力与训练耗时**：轮次模型 LoRA 训练使用 1 块 NVIDIA B200，训练 2k 步；附录写明使用托管视觉语言模型时以 4 块 NVIDIA H200 服务 8 个并发会话，另用第 5 块 H200 本地运行 Qwen3.8-27B。原文未披露主机内存、显存与训练时长。
- **核心超参数与配置**：视觉触发条件为输出概率 ≥ τ=0.8（默认对主动起答与打断相同，相等时触发），最近视觉帧数 nfr=4，视频 2 fps；说话人核验为余弦相似度 ≥ γ=0.25（相等时接受插话）。共享轮次模型用 LoRA 训练 2k 步。优化器、学习率、批大小、LoRA 秩与目标层、损失权重、样本构造、温度及随机种子原文未披露。
- **推理速度与部署开销**：端到端成功视觉中止时延在 AV-DuplexBench 中为 Bandera 的 P50=1.52 s、P80=2.22 s，手势试验中为 P50=1.12 s、P80=1.44 s；手势决策时间中位数为 163 ms。每 250 段 OmniInteract 视频调用 4.84M API（应用程序接口）令牌，AV-DuplexBench 每小时调用 0.26M；RTF、TTFA、峰值显存与最大吞吐原文未披露。
- **开源产物与协议状态**：Bandera 的代码、模型权重、训练数据和可直接运行成品目前尚未确认公开可用。文中出现的 Freefall 等地址属于对比系统，并非 Bandera 作者资源，因此不能据此获取 Bandera 的实现、权重或数据。
- **附录与补充材料要点**：附录说明 AV-DuplexBench 845 次回放、OmniInteract 250 段视频与评审分组、Omni-StreamingEval 360 个样本及三项任务定义、Big Bench Audio 转写评审、eot-bench 1,250 个停顿和 50 段手势试验；并给出部署硬件说明、API 令牌与总调用费用表。费用不含本地计算。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.37717v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：AV-DuplexBench 上 OIS 为 70.4/70.7，高于 GPT-Realtime-2.1 的 52.7，但默认语音 ISR 75.9% 低于其 95.5% 且视觉干扰误打断率 55.1% 未占优。

- 核心优势：视觉引导消融显示停止成功率由 17.8% 升至 44.0%，决策时间中位数由 525 ms 降至 163 ms，直接对照较扎实。

- 核心优势：eot-bench 固定 5% 截断率时平均等待 390 ms，优于 LiveKit v1 的 543 ms；Omni-StreamingEval 平均成功率 52.0%，体现音频回合与视觉提醒均有可核对提升。

- 主要短板：共享回合模型仅以音频 LoRA 后训练却用于视觉分支，未说明视觉监督、标签校准及对应消融，机制因果性不足。

- 主要短板：AV-DuplexBench 中 GPT-Realtime-2.1 用 1 fps 与默认回合检测而 Bandera 用 2 fps 与自有阈值，且不少基线沿用原论文成绩，OmniInteract 还存在判分器分组差异，公平控制不完整。

- 主要短板：多数结果缺重复运行方差、置信区间或显著性检验，也缺说话人核验阈值敏感性及真实开放环境压力验证；同时默认配置语音 ISR 与视觉停止中位时延均未领先。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
