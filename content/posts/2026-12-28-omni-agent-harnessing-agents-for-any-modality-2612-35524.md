---
title: "Omni-Agent: Harnessing Agents for Any Modality"
date: 2026-12-28
draft: false
tags: [通用多模态问答, 工具增强与约束解码, 基准测试, 开源工具, 模型评估]
categories: [论文速递]
description: "论文提出无需训练基座模型的 Omni-Agent，以面向 11 种数据形式的 Sense 测量任意文件和以分歧触发重测的 Mind 复核结论，在 150 个测试任务与 10 个基座上提升了困难内容感知与答案准确率，但词元开销、离线评测范围和音频细粒度能力仍有明确边界。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.35524"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从任意文件到可核验感知：Omni-Agent 的跨模态测量与复核"
paper_digest_original_title: "Omni-Agent: Harnessing Agents for Any Modality"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.35524v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.35524v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.35524v1.pdf"
paper_digest_version_manifest_sha256: "f821ea57a02d820da2154bea153e94f628faf1e16e1fde47e9882412f53836bd"
paper_digest_primary_task: "通用多模态问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.open-source-tool","label":"开源工具"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "论文提出无需训练基座模型的 Omni-Agent，以面向 11 种数据形式的 Sense 测量任意文件和以分歧触发重测的 Mind 复核结论，在 150 个测试任务与 10 个基座上提升了困难内容感知与答案准确率，但词元开销、离线评测范围和音频细粒度能力仍有明确边界。"
paper_digest_reader_sections: [{"heading":"文件能打开并不等于内容被正确感知","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从开放模态到封闭数据形式：有限算子覆盖任意文件","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从字节到证据：Sense 的核验、长信号查询与听觉专家","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结模型、双轨迹复核与离线执行边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"测试集上感知与答案分开计分，困难内容任务收益更大","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分层增益、听觉组反例与信息不足项","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"未验证边界、复现前提与音频部署取舍","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Oxford"],"name":"Hao Fei"},{"affiliations":["National University of Singapore"],"name":"Mingyang Hao"},{"affiliations":["National University of Singapore"],"name":"Tianjie Ju"},{"affiliations":["National University of Singapore"],"name":"Bobo Li"},{"affiliations":["University of Oxford"],"name":"Shengqiong Wu"}]
paper_digest_abstract_sha256: "a8a114b98578b1bc5b211f150530ce71061b1f4565ccfa3b673c15158afe0a0e"
paper_digest_sidecars: {"citation.bib":{"sha256":"43527910d83c59e27718fa0ff320cd7792f08004bfe575c0f5b0983f0e9dd6f7","url":"/audio-research-portal/client/papers/2026-12-28/2612-35524/citation.bib"},"citation.json":{"sha256":"d971e87db97348624f4854ff2e94d2b576ef63aa630925681b1ab372dbba13ca","url":"/audio-research-portal/client/papers/2026-12-28/2612-35524/citation.json"},"citation.ris":{"sha256":"be2c565cd2b0df6a55368d398b3f0ceb361589065e4ec7571e00bf2a8cf3d168","url":"/audio-research-portal/client/papers/2026-12-28/2612-35524/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a2917578ed32d086c3fa26bb6bfc1ae5bd85e33d49584d2afefda6429adc144f","url":"/audio-research-portal/client/papers/2026-12-28/2612-35524/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "deb1795b09378568d89051489b649f5c0a855216669a8f32da7b06b4bb230aa4"
paper_digest_api_reader_plan_sha256: "d5defaf110e8f5f18ac1ea9092de24c0f427e6c848c4be51d4a1bc0e8d6d6339"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3cdbc2b073ac093f42bd02e274e0e3119c5744b416705436179ce9d70121e46f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "35c079c429a5940eae2f8715e4d33c6bf08a11461333a3d0ab8df5dd0a42ceb8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c9364ab1c3060f12dfa715e1c4f98f8d189cfab2c13f05c10e186a30f750c586"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7e73831446c76f5dc54c79e6a591d04c1166e64a217ff01b79c19d4aab025fa7"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从任意文件到可核验感知：Omni-Agent 的跨模态测量与复核

> 英文题目：*[Omni-Agent: Harnessing Agents for Any Modality](https://arxiv.org/abs/2612.35524v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[软件工具](/audio-research-portal/papers/?concept=artifact.software) → [开源工具](/audio-research-portal/papers/?concept=artifact.open-source-tool)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.1/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 7.2/10 | 影响力 4.0/10 | 开源 6.0/10 | 可复现 7.2/10 | 工程/实践 6.5/10


## 👥 作者与机构

- Hao Fei：University of Oxford
- Mingyang Hao：National University of Singapore
- Tianjie Ju：National University of Singapore
- Bobo Li：National University of Singapore
- Shengqiong Wu：University of Oxford

## 📌 核心摘要

**问题与瓶颈：** 论文面向“给定自然语言问题与一组原始文件”的任务，输入可包括立体声录音、视频、医学体积、生理信号、雷达或地震记录等，输出是若干客观子问题的答案。其核心矛盾在于模态集合开放而承载数据的形式相对闭合：原生全模态模型只能接收少量预定义输入，通用代码代理虽能打开几乎任何文件，却常把“可解码”误当成“已读懂”，在字节序、时间基、尺度或参考系判断错误时产生形状正常、含义错误的静默误读。作者编制的 126 种模态图集中，原生全模态模型只直接摄入 15 种；在论文的 OmniSense-Bench 评测中，GPT 系列原生模型的感知准确率仅为 17%–33%，而给同一组 GPT 骨干接入 Omni-Agent 后提高到 84%–98%。声音事件、说话人、视频时刻等需要内容感知的细粒度查询，正是仅靠通用代码工具最容易失守的部分。

**核心思路与方法架构：** Omni-Agent 是无需训练、可接入任意兼容 OpenAI 接口语言模型的开源代理框架，其核心直觉是把“模态”留在开放层，把可验证的读写动作收敛到十一种闭合数据形式。Sense 感知层把感知算子绑定到这些形式：先从结构卡与字节级检查确认文件如何解码，必要时比较候选布局，再把长信号留在模型上下文之外，按需计算包络、频谱、区域、帧或事件片段，并以粗到细的放大、听取和转写确认计数、时刻与身份。Mind 层让主代理与 2 个独立副本在新上下文中求解同一任务，仅在子问题结论不一致时调用判定模型重开原文件、局部复测争议项，而不是对已有答案做多数投票。

**关键实验与核心代价：** 在 OmniSense-Bench 的 150 个测试任务上，以按任务汇总的感知准确率（Perception accuracy，ACC）和答案准确率（Answer acc.）为主指标；对 GPT-5.5 的困难层，Sense 加 Mind 的感知准确率为 88.5%，高于仅工具代理的 76.4%，答案准确率为 87.5%，高于仅工具代理的 66.7%。同一困难层的内容项准确率（S3，ACC）从仅工具代理的 0.63 升至 0.79，对齐项准确率（S4，ACC）从 0.67 升至 0.94；Sense 单独的内容项准确率已有 0.78，高于仅工具代理的 0.63，说明大部分内容增益来自感知算子而非复测。系统级比较中，GPT-6.2-sol 配完整系统在困难层感知准确率达到 96.9%，高于 Claude Code 配 Claude Opus 5 的 84.4%；按每任务输入词元计，前者约为后者的三分之一。开放权重 DeepSeek-V4.1-Flash 配完整系统后，在困难层感知与答案准确率上分别为 82.3% 与 78.1%，分别高于仅工具 GPT-5.5 的 76.4% 与 66.7%。代价方面，Sense 加 Mind 需要并行副本与分歧触发的重测，输入词元高于仅 Sense；论文还报告开放权重模型由骨干自任判定模型时，Mind 相对仅 Sense 仍有增量，但需额外判定调用。

**适用边界与深读导览：** 上述结论来自脚本按逐题容差评分的客观任务，答案先由 GPT-5.5 提取；它衡量文件理解与子题正确率，不等同于主观听感或音频质量。系统运行受模型步预算约束，若主代理、副本重复同一误读，Mind 的分歧门控不会触发；Claude Code 对照还采用不同骨干并设每任务 25 分钟时限，只能视为系统级参照。现有证据未给出硬件配置、端到端墙钟时延或吞吐数据，流式输入也仍是后续工作。深读时应重点核查十一种形式算子的适用边界、无头文件候选布局裕量不足时的回退，以及 Mind 在修正与破坏之间如何形成净收益。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/Omni-Verses/Omni-Agent> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 文件能打开并不等于内容被正确感知

一个系统能列出目录、读出声道数，与真正听懂录音之间仍有距离。原文的 2 分钟、2 声道立体声农场录音展示了两者差异：仅用通用工具的代理从文件头和能量包络回答了声道数，却把最常见叫声误判为牛，并由错误身份推出错误时间间隔；加入感知算子后，系统给出羊、公鸡以及各候选片段，再通过聆听候选片段复核，最终答案落在容差内。这里的关键环节是分别核实字节解码、内容定位和事件身份，打开文件只是入口。

困难来自三个方面。第一，二进制布局、时间基准和单位具有长尾差异，猜错后常仍得到形状合理、数值看似正常的数组，程序照常运行；第二，声音事件、说话人数、长视频中的时刻等属于内容层面的感知，通用代码和简单阈值只能提供辅助线索；第三，错误是静默的，一旦把某种叫声认成另一种动物，后续计算会把这一前提稳定地传播到最终答案。对语音和音频任务而言，波形包络能提示哪里能量高，事件是什么、谁在何时说话或哪段是人声仍需别的证据。

如果只扩充原生多模态模型，代价会随模态开放而增长。原文整理的 126 种模态中，只有 15 种是通用播放器可展示、原生多模态模型通常能直接接收的多媒体；编码代理虽然几乎能打开任何文件，却常把打开能力误当成感知能力。本文因此把问题定义为：面对任意格式的一个或多个文件以及一个问题，系统要打开文件、感知内容，再把感知结果用于回答，而评测要把感知和建立在感知上的答案分开。

### 从开放模态到封闭数据形式：有限算子覆盖任意文件

方法先区分 3 个描述层级。模态由记录的物理量、描述对象和采集原理共同决定，三者都相同才属于同一模态；数据形式描述轴的数量、是否有顺序和是否规则采样，原文归结为 11 种封闭形式；文件格式描述数值如何按字节排布，数量开放且与模态多对多。语音、音乐和环境声因采集原理、数据形式和常见格式相同，被合并为一个音频条目；这只反映图集计数口径，内容问题仍随任务变化。

为了说明这些模态如何影响代理动作，原文沿来源、成熟度、媒体可播放性、时间展开方式、遍历顺序、字段结构和学科解释七个互相独立的口径分类。每个口径都在 126 种模态内穷尽划分，并对应代理读取文件前或读取中的一个决定；不同口径可以同时成立，彼此独立。下表保留完整分类行，以便把统计数与实际动作放在一起看。

| Facet | Distribution over the 126 modalities | Decision for the agent |
| --- | --- | --- |
| Origin Who can sense it? | human 12 instrument 80 symbolic 34 | Which values carry units that need a plausibility check |
| Maturity Are readers available? | common 17 professional 84 long-tail 25 | Reuse a generic reader, a dedicated reader, or write one |
| Media Do players open it? | multimedia 15 non-multimedia 111 | Pass to the model, or convert and measure first |
| Time Does it unfold in time? | static 50 regular series 58 events 18 | Windows and spectra, or alignment by timestamp |
| Order How is it traversed? | linear 68 grid 33 non-linear 25 | Zoom by interval, by region, or by query |
| Structure Are fields explicit? | structured 76 semi 9 unstructured 41 | Compute, parse, or render and inspect |
| Discipline Who interprets it? | physics 29 medicine 23 information 22 earth 18 chemistry, life, social, ... | Units, frames and ranges that make a value sensible |

表内与音频问题联系最直接的是媒体、时间和结构三项：15 种可由通用播放器直接展示；58 种是规则时间序列，18 种是不规则事件；41 种需要渲染后查看。来源一行显示 80 种来自仪器测量，成熟度一行显示 84 种需要专用读取器及其元信息，25 种需要运行时写读取器。每个口径内的数相加为 126；跨口径类别可以重合，比例按各自口径分别解读。

既然模态集合开放而数据形式只有 11 种，Omni-Agent 把感知算子挂到数据形式上，替代逐模态训练编码器：新模态只要运行时补一个格式解码器，就能继承该形式已有的结构卡、数值查询和显示算子。整体分两层，Sense 负责从原始字节得到经核验的测量，Mind 只在独立轨迹结论不一致时重新测量文件；中间的大模型保持未修改。这样，有限算子集服务开放模态集合，代价转移到运行时解码、算子调用和复核。

系统把文件放在模型上下文之外，模型每一步选择一个算子及参数，得到大小有界的观察，再决定下一步或给出答案。观察结果以结构卡、局部窗口、事件时间线、说话人数假设或转写文本等可追溯证据返回；系统以逐次测量和算子调用组织证据，统一向量检索或专家分数加权融合属于另一类范式。长信号始终留在信号引擎中，必要时通过句柄查询，上下文占用由观察上限约束，与录音时长解耦。

### 从字节到证据：Sense 的核验、长信号查询与听觉专家

Sense 把感知拆成四组可组合能力：结构卡与字节级解码核验、长数值序列的信号引擎、从总览到原分辨率的缩放，以及声音事件、说话人、文字和对象跟踪四类外部感知专家。它追求有界而可核验的测量；每项结果说明依据、时间区间或置信度，再由主模型决定采信。

#### 字节级解码核验与长信号引擎

每轮开始时，格式无关的转储器从字节识别文件，并把文件声明的流、采样率、数组形状、单位、体素间距和方向等关键元信息写入结构卡。结构卡字段缺少或彼此矛盾时，Sense 会在字节上试验候选解码布局：候选由数据类型、字节序和 1 至 4 通道交织方式组成，系统按相邻样本跳变相对通道波动的粗糙度评分；某无符号多字节类型若有超过 0.1% 的相邻步跨过其量程一半，该候选以系数 10 惩罚，其余按原分计。接受准则为第二低与最低粗糙度之比至少 2.5；低于该界限时，布局标记为未解决。正确布局下相邻样本平滑，错误位宽或交织会制造大跳变。时间基准也用时间戳中位步长核对：步长规则且与文件头一致时采信。

长数值序列以句柄形式留在信号引擎，模型查询最小/最大值包络、频谱、加窗统计量、峰值和起始点。包络把任意长度录音压成 300 个分箱，并在每箱保留极值，因此持续 1 小时的记录中只有一个采样宽的瞬态也能保留下来；峰值阈值随数据调整并按形状分组，原文举例说这有助于区分异位心搏与正常心搏。该设计对音频同样重要：模型先看总览和谱图定位，再请求局部片段，整段采样留在引擎，按需查询。

#### 从总览缩放到原生证据与听觉专家

固定大小的总览会随输入增长而降低分辨率，所以 Sense 把“去哪里看” 和“那里有什么” 分开。模型先在总览中选时间范围、图像区域、切片或视角，再让缩放算子返回原生分辨率证据；音频片段可交给聆听算子连同一个问题送入音频能力模型，语音可用转写算子得到带词时间戳的文本。总览负责定位，计数、具体时刻和身份来自原生分辨率片段，这一设计要求使这些结论对应可核验证据。

对仍难用规则读出的内容，原文包装了四个外部专家：声音事件专家用 Audio Spectrogram Transformer 在时间轴上定位 AudioSet 类别；说话人专家用 ECAPA-TDNN 嵌入聚类估计说话人数；文字专家用 Tesseract；对象专家用 YOLOv8 与 ByteTrack 跟踪 COCO 类别。说话人分离在这里指判断谁在何时说话及其时间区间。论文通过嵌入聚类估计说话人数，完整“谁在何时” 的标注输出格式属于披露边界。所有专家结果都只是带时间区间或置信度的假设，主模型还需在谱图、帧或聆听中确认。

#### 2 分钟立体声录音的端到端去向

以原文的 2 分钟、2 声道农场录音为例，字节先经转储器生成结构卡，确认文件头声明的 2 个声道；样本随后留在信号引擎，模型查询 300 个分箱的最小/最大值包络和谱图，再调用声音事件专家得到羊、公鸡等候选时间线。系统把“能量较高” 仅作为定位线索，随后选取候选片段交给聆听算子复核，并把最常见叫声判为羊。示例还报告羊的若干时刻、公鸡约在 53.6 秒出现，以及首尾羊叫间隔 91.8 秒；参考答案为 92.2 秒，二者在任务容差内，计为正确。这里采用容差比较。

这条链路以字节、解码数组、信号句柄、结构化观察、事件时间线和文本答案之间的算子调用构成；原文按字节、数组、句柄与观察来报告音频处理。采样率、位深、帧长、步长、码率和码本，以及 Audio Spectrogram Transformer 使用的谱图尺寸、ECAPA-TDNN 嵌入维度和聆听模型接收的片段格式，均由原文留白。已披露的音频信息包括 2 分钟时长、2 声道和包络压成 300 个分箱；确定样本数需要采样率，原文在此处只给时长与声道数，音频张量形状同样留白。

### 冻结模型、双轨迹复核与离线执行边界

Omni-Agent 的运行以冻结模型和运行时调度为基础：主模型与调用的专家模型保持冻结，方法描述聚焦算子选择、读取证据与规则复核。四个 Sense 专家封装既有模型；开放权重整套配置中的聆听与转写模型可单独配置。复现时这些权重均按既有模型理解。这里的“无模型训练阶段” 指不为新模态更新主模型或专家模型权重；训练时的反向传播属于参数优化，生成时的采样属于解码，二者都不等同于运行时的算子调用。

#### 独立轨迹复核怎样触发

Mind 在每个任务开始时让主代理与 2 个副本在全新上下文中并行求解，每个副本拥有文件副本和全部 Sense 算子。比较阶段按子问题抽取结论并测试等价性：数值换算单位后差异不超过 2%（含边界），时间须符合题目要求的精度，计数、标签和顺序须完全一致；若主代理弃答而副本给出结论，也进入争议集合。若所有子问题一致，原样返回；出现争议时，复核模型在全新上下文中只拿到争议子问题、所有答案和各轨迹执行过的代码，然后重新打开文件测量。复核结果可推翻副本形成的多数，也可推翻全部候选答案；争议之外的子问题保持不变。

默认复核模型就是基座本身，实验中只有 GPT-5.4-mini 改用更强的 GPT-5.5 作复核模型。重复采样在既有观察上重新表述并投票；Mind 在发现分歧后回到字节和信号重新测量，因而能纠正轨迹内稳定重复的误读。2 个副本随主代理并行启动，其词元按任务计入；复核模型只在争议集合非空时运行，所以强基座触发少、弱基座触发多。

#### 执行循环、观测上限与部署路径

内核实现模型与算子之间的循环：模型根据问题与历史选择算子及参数，算子把文件变成大小受约束的观察，模型据此决定继续查询还是提交答案。所有能力挂到同一钩子总线上；工具输出不超过 8,000 字符时保留原输出，超过 8,000 字符才写入文件并把摘录与指针返回，图像同样受大小约束，长信号留在引擎中。三套嵌套预设分别是仅通用工具、加入 Sense、加入 Sense 与 Mind；仅通用工具对照含列出文件、读取文本、沙箱运行 Python、查看图像和保存计划 5 个通用算子，系统对照共用同一套内核。

推理以离线文件问答为主：主代理最多运行 40 个模型步，达到 40 步上限时就用最后答案计分；Claude Code 对照给每个任务 25 分钟上限。副本并行，主循环按步查询；流式输入扩展属于作者列出的未来工作。论文报告离线文件问答的步数上限与词元量；实时因子（RTF）、首字时延、端到端实际时延和 GPU 显存均未在原文披露，实时音频能力仍需独立验证。采样温度等字段在原文中留白，复现资料以原文披露值为准。

### 测试集上感知与答案分开计分，困难内容任务收益更大

测试集在运行任何系统前冻结，共 150 个任务；输入只给问题与文件目录，系统用自由文本回答，再由 GPT-5.5 抽取器把每个回答映射为每项一个值并按题目容差判定。支撑率要求至少一个结构项正确，用来表示能否打开输入；感知准确率是每个任务内 S1 至 S4 项平均分；答案准确率是 M1 至 M3 项平均分，M4 信息不足项另算。支持率按任务判定，感知和答案两个准确率先在各自任务内对项目求均值；三个指标再在任务间等权平均，因此采用任务级宏平均；361 个感知项或 296 个答案项保持各自分母。置信区间以 150 个测试任务为单位做配对自助重抽样，跨基座平均先在任务内形成再重抽样。

任务按来源与内容难度分为合成、真实和困难三个层级，并按开发集与测试集统计输入规模、文件扩展名、多文件任务和两类计分项。开发集的 88 个任务在构建 Omni-Agent 时使用，测试集的 150 个任务在任何系统运行前冻结；下表把任务数、各层级、扩展名、输入大小以及感知和答案两类计分项放在同一口径下。

| Split | Tasks | Tier Synthetic | Tier Real | Hard | Categories | Extensions | Input Multi-file | Input Size | Scored items Perception | Scored items Answer |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Development | 88 | 52 | 20 | 16 | 16 | 48 | 33 | 300 MB | 196 | 146 |
| Test | 150 | 77 | 41 | 32 | 16 | 86 | 58 | 552 MB | 361 | 296 |
| All | 238 | 129 | 61 | 48 | 17 | 106 | 91 | 852 MB | 557 | 442 |

表内测试集包含 77 个合成任务、41 个真实任务和 32 个困难任务，共 361 个感知项与 296 个答案项，文件输入为 552 MB；全体 238 个任务覆盖 17 个类别、106 个文件扩展名和 852 MB 输入。困难任务要求每个任务至少有 2 个 S3 内容项或 S4 对齐项，超出元信息、简单统计和阈值可解的范围，这也是后文困难任务收益的主要观察对象。

#### 主结果与跨基座趋势

原生模型受输入通道限制，表现与代理差距明显：原文报告最强的原生模型支撑 36% 至 38% 的任务，整体感知在 17% 至 33% 之间；仅给通用工具后，各 GPT 基座的支撑率超过 90%，难点转到内容感知。以 GPT-5.5 为例，仅通用工具已把合成感知做到 99.4%，困难感知为 76.4%；加入 Sense 后困难感知为 85.1%，再看 Mind 达 88.5%，困难答案由 66.7% 升至 87.5%，整体答案由 85.6% 升至 90.6%，代价是每任务输入词元中位数由 85,000 增至 333,000。GPT-5.4-mini 的困难感知由 45.1% 升至 67.7%，困难答案由 15.6% 升至 58.3%，提升更大而绝对水平仍低。

GPT-6.2-sol 的起点已很高，仅通用工具的困难感知为 94.8%、困难答案为 87.5%，加入 Sense 与 Mind 后分别到 96.9% 与 94.8%，整体答案从 93.5% 到 95.4%；其整体感知为 98.1%，与仅通用工具持平，且支撑率由 100.0% 到 99.7%，所以总体描述需要保留持平项。10 个基座平均显示，相对仅通用工具，困难感知提高 10.1 个百分点、困难答案提高 15.0 个百分点、整体感知提高 6.1 个百分点、整体答案提高 8.8 个百分点；开放权重子集另为困难感知 9.2 个百分点和整体答案 6.6 个百分点。

下图把原生模型、仅通用工具代理和 Sense 与 Mind 组合后的结果并排放在 10 个基座上，三列分别看全部任务的感知、困难层感知和全部任务的答案。右侧数字是 Sense 与 Mind 组合相对仅通用工具的增益，单位是百分点；点位可能重合，结合右侧数字和基座条件判断。

![原论文 Figure 10：Omni-Agent improves all ten backbones.](/audio-research-portal/images/papers/2612.35524/figure-1-9d3085e8ac971dc1.png)

*论文图 1：10 个基座在全部感知、困难感知和全部答案上的对比；圆点为原生模型、仅通用工具与 Sense+Mind，右侧为相对仅通用工具的百分点增益（原论文 Figure 10）。*

从中间困难感知列看，10 个基座的增益都为正值，其中 GPT-5.4-mini 的 +22.6 个百分点是这一列 10 行中的最大增益；右侧全部答案列的 10 行也均为正，GPT-5.4-mini 为 +35.2 个百分点。左侧全部感知列需要看清重合：GPT-6.2-sol 的增益为 0.0，表示组合后与仅通用工具同为 98.1%，属于持平；其余 9 行为正。因而跨基座改善的概括主要对应困难感知和答案，全部感知列另有一处持平。

#### 与商业编码代理的对照

外部参照是在同一批测试任务目录上运行的 Claude Code 与 Claude Opus 5，每个任务限 25 分钟；两者基座不同，比较对象是完整系统整体效果，差距由执行框架与基座共同构成。下表列出支撑率、合成、真实、困难与全部感知、困难与全部答案以及每任务输入词元中位数；Omni-Agent 的数值分别给出仅加 Sense 和再加 Mind，且词元数包含副本与复核。

| System | Backbone | Support (%) | Perception accuracy (%) Synthetic | Perception accuracy (%) Real | Perception accuracy (%) Hard | Perception accuracy (%) All | Answer acc. (%) Hard | Answer acc. (%) All | Tokens |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Code | Claude Opus 5 | 97.7 | 100.0 | 98.4 | 84.4 | 96.2 | 81.2 | 94.0 | 420k |
| Omni-Agent (Sense) | GPT-5.5 | 100.0 | 99.6 | 93.6 | 85.1 | 94.9 | 85.4 | 89.4 | 94k |
| Omni-Agent (Sense+Mind) | GPT-5.5 | 100.0 | 100.0 | 93.9 | 88.5 | 95.9 | 87.5 | 90.6 | 333k |
| Omni-Agent (Sense) | GPT-6.2-sol | 100.0 | 100.0 | 96.1 | 96.2 | 98.1 | 94.8 | 94.9 | 48k |
| Omni-Agent (Sense+Mind) | GPT-6.2-sol | 99.7 | 99.8 | 95.8 | 96.9 | 98.1 | 94.8 | 95.4 | 147k |

表中 Claude Code 的支撑率为 97.7%、整体感知为 96.2%、整体答案为 94.0%，其合成与真实感知分别为 100.0% 和 98.4%；这些列的比较保留原有领先关系，例如 GPT-5.5 加 Sense 的真实感知为 93.6%，低于 Claude Code。明确的反转在困难层：GPT-6.2-sol 加 Sense 与 Mind 的困难感知为 96.9%，Claude Code 为 84.4%；困难答案为 94.8% 对 81.2%，同时前者用 147,000 输入词元，后者用 420,000。GPT-5.5 仅加 Sense 的困难感知为 85.1%，略高于 Claude Code 的 84.4%，而整体感知和整体答案更低，说明困难感知与总体结果需要并列查看。

### 分层增益、听觉组反例与信息不足项

#### Sense 与 Mind 的分层贡献及词元代价

把 Sense 与 Mind 拆开后，10 个基座平均显示 Sense 相对仅通用工具增加 4.9 个百分点困难感知和 7.0 个百分点困难答案，对应配对 95% 区间分别为 [1,8] 和 [1,13]；Mind 在此基础上再增加 5.2 个百分点困难感知和 8.0 个百分点困难答案，区间为 [3,7] 和 [4,12]。在开放权重模型上，作为自身复核模型的 Mind 仍在 Sense 之上增加 4.2 个百分点困难感知和 4.9 个百分点整体答案。对 GPT-5.5，Sense 一项贡献困难感知 +8.7 和困难答案 +18.7 个百分点，其全部任务输入词元中位数从 85,000 到 94,000；困难层单独看，Sense 的中位词元为 267,000，约是 Claude Code 的 1,020,000 的 1/4。

下图从成本和项目类型两方面拆解困难层收益。左图纵轴是困难感知准确率，横轴是每任务输入词元中位数的对数刻度并包含副本与复核；右图把困难层内容项 S3 与跨模态对齐项 S4 分开，按 3 个闭源 GPT 基座展示仅通用工具、Sense 和 Sense 与 Mind。Claude Code 以左图星形作为参照；右图三组柱对应三个闭源 GPT 基座。

![原论文 Figure 12：Hard tier. (a) Perception accuracy against the median number of input tokens per task (log scale;…](/audio-research-portal/images/papers/2612.35524/figure-3-45e8d5118df60dd9.png)

*论文图 3：困难任务准确率与每任务词元成本，以及 3 个 GPT 基座的 S3 内容项和 S4 对齐项分层对比（原论文 Figure 12）。*

左图中 GPT-5.5 的 Sense 方块以约 1/4 于 Claude Opus 5 星形的输入词元达到略高的困难感知，而 Sense 与 Mind 的红色方块把中位词元推到约 1,230,000，换取 88.5% 的困难感知；GPT-6.2-sol 的三类系统集中在改进空间较小的上沿。右图数值与正文一致：GPT-5.4-mini 的 S3 从 0.20 到 0.59、S4 从 0.09 到 0.37，GPT-5.5 的 S3 从 0.63 到 0.79、S4 从 0.67 到 0.94；Sense 单独已把 GPT-5.5 的 S3 拉到 0.78。GPT-6.2-sol 的 S4 中，Sense 与 Mind 的红柱低于 Sense 的橙柱，表明聚合困难感知提高与单项类型变化可以不同步。

#### 听觉、视频组与复核触发条件

按模态组拆开能看到收益分布。原文指出，视频、音频和多模态组合在除 GPT-6.2-sol 外的 9 个基座上从仅通用工具到 Sense 与 Mind 都有提高；可被代码直接读取的地理空间栅格、气象海洋与工业实验信号等组在 GPT-5.5 及以上接近满分。下图把全部 10 个基座、原生模型、仅通用工具、Sense 与 Sense 与 Mind 四列放在一起，行标签括号内为该组测试任务数，最左列原生模型作为能力边界参照。

![原论文 Figure 14：Perception accuracy by modality group for every system and backbone on the test split (%).](/audio-research-portal/images/papers/2612.35524/figure-4-e50e3fbaa4c1e744.png)

*论文图 4：全部 10 个基座按模态组的测试集感知准确率，含原生模型、仅通用工具、Sense 与 Sense+Mind 四列（原论文 Figure 14）。*

音频行有 12 个测试任务。闭源 3 个基座上，GPT-5.4-mini 从仅通用工具的 56% 到 Sense 与 Mind 的 86%，GPT-5.5 从 73% 到 90%，GPT-6.2-sol 从 90% 到 97%；视频行也随 Sense 与 Mind 提高，部分模型列从 Sense 到 Sense 与 Mind 出现回落或持平，例如 DeepSeek-V4.1-Flash 的 86% 到 82%，GLM-4.6V-Flash 的 45% 到 45%。音频行的反例同样清楚：GLM-4.6V 的 Sense 为 33%，低于仅通用工具的 49%，再加 Mind 才到 50%；DeepSeek-V4.1-Flash 的 Sense 为 86%，Sense 与 Mind 为 83%；GLM-4.6V-Flash 的 Sense 为 49%，Sense 与 Mind 为 48%。这些差异说明复核增益随基座和样本而变；12 个任务的组内百分比提供的是组级证据。

Mind 的效果取决于何时调用复核。原文报告复核模型在 GPT-5.4-mini、GPT-5.5 和 GPT-6.2-sol 上分别有 87%、31% 和 15% 的样本被调用；在 GPT-5.4-mini 被调用的样本中，感知准确率从 0.63 到 0.83、答案从 0.26 到 0.64，且全测试集上纠正 422 项、破坏 11 项；GPT-5.5 纠正 32 项、破坏 11 项，GPT-6.2-sol 为纠正 7 项、破坏 7 项。作为对照，对 GPT-5.4-mini 的仅通用工具结果重复采样 3 次并逐项多数投票，把全部项目合并口径的感知从 0.63 提到 0.66，约耗每任务 110,000 词元，而 Omni-Agent 在合并口径到 0.82、约 440,000 词元；主表中该组合的任务宏平均为 84.0%，两者采用不同分母，各自解释。小模型错误在重复采样间高度相关，投票难以推翻共同误读。

#### 信息不足项与非单调结果

还有一类题目问的是输入根本无法确定的数量，正确行为是明确说“无法确定”。下表统计测试集 73 个 M4 项中作出这一声明的比例，只列 3 个闭源 GPT 基座及原生、仅通用工具、Sense、Sense 与 Mind 4 种配置；原生模型比例高，与其输入通道限制下的拒绝作答有关，3 种代理之间的比较更有信息量。

| Backbone | Size Native | Tools-only | Sense | Sense+Mind |
| --- | --- | --- | --- | --- |
| GPT-5.4-mini | 0.79 | 0.34 | 0.32 | 0.34 |
| GPT-5.5 | 0.89 | 0.34 | 0.38 | 0.43 |
| GPT-6.2-sol | 0.96 | 0.76 | 0.78 | 0.79 |

从代理行看，变化随基座而异：GPT-5.4-mini 的仅通用工具为 0.34，Sense 为 0.32，加回 Mind 为 0.34；GPT-5.5 由 0.34 升到 0.38，再到 0.43；GPT-6.2-sol 由 0.76 到 0.78 和 0.79。M4 的分母是 73 个信息不足项，与感知项或答案项分别统计；表中的原生模型高比例对应于输入通道限制下的拒绝作答。整体上，Sense 与 Mind 对 GPT-5.5 增加 0.09；GPT-5.4-mini 的 0.34 与仅通用工具相同，属于持平项。

### 未验证边界、复现前提与音频部署取舍

证据边界首先在覆盖与测量口径。基准包含 238 个任务、126 种模态图集，全量覆盖 86 种模态，其中测试集覆盖 71 种。测试集模态组的行标签给出该组任务数，例如音频 12 个、视频 14 个；组内百分比以该组任务为分母作宏平均，不能与以 150 个测试任务为分母的全量准确率混同。正文和主表按原文保留小数位，模态组图沿用原图精度。感知项与答案项分开计分，M4 另以 73 个测试项为分母报告；自由文本由 GPT-5.5 抽取器规范为每项一个值，评分抽取不等于多路检索或答案融合。这里的终点是内容感知与答案准确率，主观语音质量、自然度和完整听感评测属于另一类测量，完整说话人时间线与任意重叠语音分离超出本文评测范围。

#### 部署与复现边界

工程部署边界是另一项证据缺口。论文报告离线文件问答的词元中位数、最多 40 个模型步和评测准确率；实时因子（RTF）、首字时延、显存、端到端时延和持续音频流吞吐未在原文披露。Mind 的副本始终并行启动，会增加并发需求；复核模型只在出现争议时调用。长信号虽留在引擎中，实时更新与流式处理的实验仍需另做。作者把流式输入列为未来工作，因此当前定位是离线或可等待的文件分析。错误代价高或小基座场景可用 Sense 与 Mind，强基座且成本敏感时用 Sense，这是原文基于词元与准确率的选择，时延最优结论仍需另行验证。

复现涉及代码、模型权重和可直接运行的系统三个层面。作者代码仓库当前可访问，仓库说明文档提供了安装与推理说明，但并非完整文档；论文称基准任务连同输入、运行器和评分器按源数据条款以中英文发布，供非商业研究。仓库文档对全部第三方基座与专家权重是否随附未给出完整说明；运行仍需要 OpenAI 兼容端点或自部署开放权重模型，以及聆听与转写模型。GPU 等硬件的型号与数量、采样温度、部分开放权重模型的采样参数和完整时延同样未在原文或仓库中完整披露，复现时只能以可见披露值为准。

对音频方向读者，可复用流程是“先定位、再取原生分辨率证据、必要时听或转写、最后只在分歧处重测”，一次能量包络或一次分类器输出仅作为线索。系统已展示声音事件时间线、说话人数估计和候选片段聆听对通用代码误读的修正。完整“谁在何时” 说话人标注、乐音与语音混合场景、实时性、码率与采样条件仍需独立评测；用于真实音频前，应补做对应条件的人工听测与独立评测。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、位深、帧长、步长、码率、前瞻延迟与 RTF；示例 farm.flac 为 2 分钟、2 声道立体声。长信号查询把任意长度序列压成 300 个最小/最大包络分箱，保留单采样瞬态；开放权重配置中的聆听算子使用 Qwen3-Omni-30B-A3B，转写算子使用 Whisper large-v3。
- **训练与评测数据**：原文未进行模型训练；评测基准 OmniSense-Bench 共 238 个任务，开发集 88、测试集 150；测试集含 77 个合成、41 个真实、32 个困难任务，覆盖 16 个类别、86 个文件扩展名、552 MB 输入以及 361 个感知项、296 个答案项。公开来源包括声音与语音、生理信号、医学影像、遥感、雷达、地震和轴承振动等，并提供中英文版本。
- **算力与训练耗时**：原文未训练模型，因此无训练 GPU/TPU 型号或耗时；闭源 GPT 模型经 Azure OpenAI 端点调用，7 个开放权重模型用 vLLM 部署官方检查点，但具体 GPU/CPU 型号与数量未披露。运行限制为主代理最多 40 个模型步，Claude Code 对照每个任务限 25 分钟。
- **核心超参数与配置**：无优化器、学习率、批大小或训练轮数。未声明头部时，候选解码布局按粗糙度选择；无符号多字节类型若有超过 0.1% 的相邻步跨过量程一半，惩罚系数为 10，否则为 1，第二低与最低粗糙度之比至少 2.5 才接受。Mind 有 2 个独立副本，数值换算单位后差异不超过 2% 视为等价，输出超过 8,000 字符转存文件。开放权重模型使用默认聊天模板与采样参数，具体值及采样温度原文未披露。
- **推理速度与部署开销**：未披露 RTF、首字时延、GPU 显存和端到端墙钟时延。每任务输入词元中位数含副本与复核；闭源主结果中 GPT-5.5 的仅通用工具、Sense、Sense+Mind 分别为 85,000、94,000、333,000，GPT-6.2-sol 分别为 35,000、48,000、147,000，Claude Code 为 420,000。困难子集上 GPT-5.5 的 Sense 为 267,000、Claude Code 约 1,020,000、Sense+Mind 约 1,230,000。
- **开源产物与协议状态**：作者代码仓库当前可访问，仓库说明文档覆盖安装与推理，属于可公开获取的执行框架。论文称基准任务连同输入、运行器和评分器按源数据条款以中英文、非商业研究用途发布。仓库未说明内置全部基座或专家模型权重，实际运行仍需外部 OpenAI 兼容端点或自行部署开放权重模型、聆听模型与转写模型。
- **附录与补充材料要点**：附录说明：回答完成或达到最多 40 个模型步即结束，超步时评分最后答案；在给出答案前超过输入上限计全错；内容过滤拦截不计分，约占 Sense+Mind 配 GPT-5.5 运行的 0.4%。附录另给出 M4 信息不足项、与 Claude Code 的对照及开放权重模型完整结果；开放权重模型使用默认聊天模板与采样参数，部分检查点采用 FP8。所给附录未披露采样温度、硬件数量或流式时延。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：系统技术报告 | [arXiv 原文](https://arxiv.org/abs/2612.35524v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：将 126 种模态归并为 11 种闭合数据形式，并在字节层核验解码元数据、以有界粗到细观察约束上下文，核心架构与静默误读定义清晰。

- 核心优势：在 150 个冻结测试任务和十个骨干上逐层比较，GPT-5.5 困难层感知由 76.4% 升至 88.5%、困难层答案由 66.7% 升至 87.5%，并报告区间、词元成本与负结果。

- 核心优势：代码仓库已验证可达并检出代码与数据文件，采用 MIT 许可证，配合 CLI、Python 与 MCP 入口提升系统复用性。

- 主要短板：增益并非全子组单调：Qwen4-35B-A3B 的困难层答案在 Sense 与 Sense+Mind 下为 49.0%/50.0%，低于仅工具的 54.2%；GLM-4.6V 仅加 Sense 时困难层感知和总体答案也下降。

- 主要短板：主结果仅来自同一作者自建基准且开发任务参与构建，无第二外部基准；答案再由固定 GPT-5.5 提取而缺人工一致性统计，外推与评分独立性受限。

- 主要短板：报告模型步与词元，但没有硬件配置、端到端墙钟时延或吞吐实测，且 Sense 不支持流式输入，无法据此验证实时服务能力。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-28 音频研究日报](/audio-research-portal/posts/2026-12-28/)
