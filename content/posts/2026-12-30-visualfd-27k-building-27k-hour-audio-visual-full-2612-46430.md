---
title: "VisualFD-27k: Building 27k-Hour Audio-Visual Full-Duplex Dialogue with Streaming Causal Vision-Speech Rollout"
date: 2026-12-30
draft: false
tags: [全双工语音交互, 音视频交互, 数据集构建, 数据集, 基准测试]
categories: [论文速递]
description: "论文用流式因果视觉—语音推演合成 27,318.16 小时中英双轨对话数据，并在 MiniCPM-o 4.5 上验证打断、意图跟踪与视觉触发自修订的收益，但收益伴随响应延迟和部分纯语音指标退化。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.46430"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "让语音与画面同一时间轴：VISUAL-FD 的流式全双工对话数据与微调"
paper_digest_original_title: "VisualFD-27k: Building 27k-Hour Audio-Visual Full-Duplex Dialogue with Streaming Causal Vision-Speech Rollout"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.46430v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.46430v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.46430v1.pdf"
paper_digest_version_manifest_sha256: "9a4240f722f7a40e0439d23868c5034be3acbe44bdb661c3f99382f92aa9fe65"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.av-interaction","label":"音视频交互"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "数据集构建"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文用流式因果视觉—语音推演合成 27,318.16 小时中英双轨对话数据，并在 MiniCPM-o 4.5 上验证打断、意图跟踪与视觉触发自修订的收益，但收益伴随响应延迟和部分纯语音指标退化。"
paper_digest_reader_sections: [{"heading":"视觉流与语音流未对齐时，预排打断为何会落空","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"VISUAL-FD 的三段流程与一秒流式输入的位置","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"筛选、事件锚点与按人设改写的层级视觉记忆","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"流式因果推演四步与 MiniCPM-o 4.5 的微调目标","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"语料质量、VisualFD-Bench 主结果与跨任务取舍","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"有效边界、代价与复现前提","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Shenzhen Loop Area Institute","The Chinese University of Hong Kong, Shenzhen"],"name":"Kuang Wang"},{"affiliations":["Shenzhen Loop Area Institute","Harbin Institute of Technology, Shenzhen"],"name":"Yunxin Li"},{"affiliations":["Shenzhen Loop Area Institute"],"name":"Zhaokai Sun"},{"affiliations":["Shenzhen Loop Area Institute","Harbin Institute of Technology, Shenzhen"],"name":"Zhenyu Liu"},{"affiliations":["Shenzhen Loop Area Institute"],"name":"Yitian Rong"},{"affiliations":["Harbin Institute of Technology, Shenzhen"],"name":"Longteng Zhao"},{"affiliations":["Shenzhen Loop Area Institute"],"name":"Taihua Chen"},{"affiliations":["Harbin Institute of Technology, Shenzhen"],"name":"Xuanyu Zhang"},{"affiliations":["Shenzhen Loop Area Institute","The Chinese University of Hong Kong, Shenzhen"],"name":"Yunrong Ma"},{"affiliations":["Shenzhen Loop Area Institute","The Chinese University of Hong Kong, Shenzhen"],"name":"Shuhan Zhang"},{"affiliations":["Shenzhen Loop Area Institute"],"name":"Zhengjun Yue"},{"affiliations":["Shenzhen Loop Area Institute","Harbin Institute of Technology, Shenzhen"],"name":"Baotian Hu"},{"affiliations":["Shenzhen Loop Area Institute","Harbin Institute of Technology, Shenzhen"],"name":"Min Zhang"},{"affiliations":["Shenzhen Loop Area Institute","The Chinese University of Hong Kong, Shenzhen"],"name":"Haizhou Li"}]
paper_digest_abstract_sha256: "f4ff97e4fd42d5ec2e7885363d5eedd36d492a99cdebc970738fd71e40ade80e"
paper_digest_sidecars: {"citation.bib":{"sha256":"5f76032997912a76a73286587219a241eecdb51e42c3b36b47d5ec01306f81ef","url":"/audio-research-portal/client/papers/2026-12-30/2612-46430/citation.bib"},"citation.json":{"sha256":"6dc313aeed8f9a435b85ea4856c02c1e4671a7588de2bca2ea45a88b6cd79d72","url":"/audio-research-portal/client/papers/2026-12-30/2612-46430/citation.json"},"citation.ris":{"sha256":"a9750b8dc1a38766d500433fc6313942f4e11f07f76ffc29fb03c9e941382ab5","url":"/audio-research-portal/client/papers/2026-12-30/2612-46430/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"65509acb7a07245c2949715057ccce90ee0ce73e815d151ba508e429d3c74c40","url":"/audio-research-portal/client/papers/2026-12-30/2612-46430/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "8295e4edd5ba107eed7bc99927ab43a9911d118adaff0889d0a14de67f5e54eb"
paper_digest_api_reader_plan_sha256: "1f75515f3dea5c89cc0ed79b57be95fef99635c70f21a858e22338d237bac08b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "aae3203c8f674cb66d11bca44cfcb43f00bda54ff03e726f0cb8a8d11f1b3ad3"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b2db25b3bf3209cd886089e2f4371bc5f84a6ac69b434d2b987f70f623ab3001"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "75e65c131b118b95f086d7a2a1dd3ec84a769eca6b778c7da6f276d2341a56b6"
paper_digest_api_reader_author_count: 14
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a4cd2217f7a287a33b25ae5e44959d16f409f17d05d44c4fc641ee6a5f1bb698"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 让语音与画面同一时间轴：VISUAL-FD 的流式全双工对话数据与微调

> 英文题目：*[VisualFD-27k: Building 27k-Hour Audio-Visual Full-Duplex Dialogue with Streaming Causal Vision-Speech Rollout](https://arxiv.org/abs/2612.46430v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[音视频交互](/audio-research-portal/papers/?concept=task.av-interaction)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)；[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 6.3/10 | 清晰度 5.6/10 | 影响力 7.6/10 | 开源 8.0/10 | 可复现 5.2/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Kuang Wang：Shenzhen Loop Area Institute；The Chinese University of Hong Kong, Shenzhen
- Yunxin Li：Shenzhen Loop Area Institute；Harbin Institute of Technology, Shenzhen
- Zhaokai Sun：Shenzhen Loop Area Institute
- Zhenyu Liu：Shenzhen Loop Area Institute；Harbin Institute of Technology, Shenzhen
- Yitian Rong：Shenzhen Loop Area Institute
- Longteng Zhao：Harbin Institute of Technology, Shenzhen
- Taihua Chen：Shenzhen Loop Area Institute
- Xuanyu Zhang：Harbin Institute of Technology, Shenzhen
- Yunrong Ma：Shenzhen Loop Area Institute；The Chinese University of Hong Kong, Shenzhen
- Shuhan Zhang：Shenzhen Loop Area Institute；The Chinese University of Hong Kong, Shenzhen
- Zhengjun Yue：Shenzhen Loop Area Institute
- Baotian Hu：Shenzhen Loop Area Institute；Harbin Institute of Technology, Shenzhen
- Min Zhang：Shenzhen Loop Area Institute；Harbin Institute of Technology, Shenzhen
- Haizhou Li：Shenzhen Loop Area Institute；The Chinese University of Hong Kong, Shenzhen

## 📌 核心摘要

**问题与瓶颈：** 多模态助手正从轮次问答转向同时看、听、说的全双工交互，系统需要在视频持续变化时决定何时开口、让出话轮或在话未说完时修正。现有面向视频的“先写脚本、再合成语音”路线在合成前就排定打断和修正时点，而视觉事件出现时对方已经听到哪些词取决于合成语音的实际时长；用户的打断又会反过来改变后续对话，预排时点可能指向助手尚未说出的话。公开数据中缺少把持续视觉流、双方语音和当前时刻可见可听的证据同时对齐的大规模资源。

**核心思路与方法架构：** 论文提出 VISUAL-FD，将交互拆成规划、实现、重评估和提交四步，只使用当前时刻已经出现的画面和语音证据。流程从九个公开数据集的 1,682,464 个候选视频出发，经规则、信号和语义筛选保留视频，再以 620K 个 PersonaHub 用户画像生成角色相关的层级视觉上下文；近期细粒度观察保留关键帧，早期内容压缩为摘要，描述只有在支撑片段结束时间不晚于当前时刻时才暴露。系统先合成候选话语并取得词级时间戳，在视觉锚点依据已说前缀决定继续、修正或打断，只把实际说出的部分写入声轨。论文示例中，用户在 65.0 s 看到红色馅料出现后，只听到助手说到“A glass...”，于 65.4 s 打断，助手于 66.3 s 停止并保留重叠。最终语料含 300,908 个视频、597,705 段对话、27,318.16 小时，中文和英文分别占交互时长的 49.72% 和 50.28%；至少出现用户打断、用户自我修正或助手自我修正之一的对话占 80.80%，其中 95.51% 的用户打断涉及视觉线索。

**关键实验与核心代价：** VisualFD-Bench 从 67 个源视频构造 150 个情景，三类任务各 50 个，每个情景含中文和英文，共 300 个样本。在相同实时流式接口下比较 MiniCPM-o 4.5 微调前后，用户打断成功率从 29.09% 升至 50.91%，平均停止时延从 2.89 s 降到 2.53 s；用户自我修正的修订意图覆盖率从 70.00% 升到 81.00%，过早响应率从 64.58% 降到 34.38%，但响应时延从 2.65 s 增至 3.18 s；助手成功修正率从 8.16% 升至 15.31%，修正质量从 1.94 升至 2.21，成功修正的中位时延却从 2.80 s 增至 4.51 s。跨任务中，OVO-Bench 从 28.22% 升至 45.11%，原文记为 16.89 个百分点；HumDial-FDBench 中英文总分的平均提高量原文报告为 11.00 分，但纯语音 Full-Duplex-Bench v1.0 的用户打断接管率从 95.50% 降到 93.00%，接管时延从 2.01 s 增到 2.27 s。计算上，系统在视觉锚点只对已合成且已听到的词级前缀做一次因果判定，不回溯未来画面或枚举未发生的打断分支；代价除时延增加外，还表现为纯语音轮流发言率等指标折损。原文未披露 GPU/CPU 型号、训练显存、吞吐或实时率（RTF），也未给出框架组件消融或其他模型基线。

**适用边界与深读导览：** 论文明确只有用户可以打断助手，助手不能打断用户；视频筛选限定 30 至 300 s、无需依赖原声即可理解画面的真实视频，并排除动画、虚拟场景、特效主导或重度剪辑内容，因此不覆盖多人竞争发言、长会话或依赖环境声的场景。语料由多个大模型改写、规划、判分和合成，助手语音固定为 Qwen3-TTS 的 Serena 音色；下游评测主要依赖 Qwen3-ASR 转写和 Qwen3.8-27B 自动检查，没有对模型输出做人工听测、置信区间或重复训练复核。原文亦未说明 VisualFD-Bench 的 67 个源视频是否与训练语料隔离。深读时应重点核对时间可见性是否真正阻断未来画面、词级前缀与视觉事件的耦合机制，以及修正收益与响应时延、接管率和轮流发言率之间的权衡。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/SLAI-AITP-Team/VisualFD-27K> — 链接可访问（HTTP 200）；README 已验证包含推理文档（未见安装、微调文档）

- 数据相关资源：<https://huggingface.co/datasets/HIT-TMG/VisualFD-27k> — 链接可访问（HTTP 200）

- 数据相关资源：<https://huggingface.co/datasets/HIT-TMG/VisualFD-Bench> — 链接可访问（HTTP 200）

- 数据相关资源：<https://huggingface.co/datasets/proj-persona/PersonaHub> — 链接可访问（HTTP 200）；许可证：cc-by-nc-sa-4.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视觉流与语音流未对齐时，预排打断为何会落空

#### 先看任务和最晚可用信息

语音与音乐方向的研究生常把对话理解成“先听完一轮，再回答一轮”。本文处理的全双工（双方可以同时看、听、说）场景更苛刻：视频按自己的时钟继续播放，参与者在说话过程中会看到新画面，也会听到对方已经说出的前缀。目标输出包括两条与共享视频时间轴对齐的语音轨：用户轨和助手轨；重叠处两条轨同时存在。

难点来自时间耦合。合成一句话后，实际语音时长才确定；而语音时长又决定在某个视觉事件锚点（画面变化发生的可重评时刻）之前，听者究竟听到了哪些词。若先在文本层规划“此处打断”，容易出现两类错位：用户要纠正助手尚未说出的内容，或者助手在事件之后继续说出应撤回的部分。DuplexOmni 一类方法把文本规划和后续语音合成分开，本文关注由此产生的这一时间错位。

任务给定视频 \(V\)、用户人设 \(z_u\) 和助手角色 \(z_a\)。在时刻 \(t\)，参与者 \(r\in\{u,a\}\) 的状态写成 \(S_r(t)=(C_r(t),H(t),z_r,P_r(t))\)：\(C_r(t)\) 是该参与者可见的视觉上下文，\(H(t)\) 是截至该时刻的共享语音历史，\(z_r\) 是人设或角色，\(P_r(t)\) 是私有语音计划。每个人可以修改自己的未说续段；对方的私有计划保持不可见。规则只保留已经播出的语音。

#### 一条轨迹里保留什么

下面的轨迹示意把两个不同人设放在同一段视频上，重点看“已说前缀” 和“未说计划” 如何分开。

![原论文 Figure 1：Visually grounded full-duplex dialogue across user personas.](/audio-research-portal/images/papers/2612.46430/figure-1-6dbe6a49a1190090.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：同一视频在两位人设下形成不同轨迹：用户在 54.5 s 自修订，65.4 s 打断，助手 66.3 s 停止，保留已说前缀并丢弃未说尾部（原论文 Figure 1）。*

轨迹上方显示 2 位人设沿共享视频走出不同对话路径；下方强调同一用户先在第 54.5 s 根据画面自修订，保留“These dough balls ... lined up, should—” 前缀，丢弃原先未说的“go into the oven”，改为询问为何用玻璃杯压。到第 65.0 s 左右，红馅进入画面，用户在第 65.4 s 打断，助手在第 66.3 s 停止，图中把两者的重叠标为 0.87 s。这里真正被保留的是已经发出的词和音频，虚线框中的未说尾部被作废；这正是后文提交规则要保证的因果性。

这类轨迹要求数据集交付两条轨。混合录音能保留重叠，却难以直接标记哪些词在某个视觉事件之前已经送达；两条轨加词级时间戳后，读取和训练时可以分别处理用户轨与助手轨。重叠时 2 人各自是某个话语的说话者，又是对方话语的听者。数据记录 2 位参与者分别在何时发声、何时重叠、哪些词已经送达，并把 2 人的记录分轨保存。

论文的观察是：真实视频足以支撑规模化的双轨全双工对话，同时每一方的决定只需依赖当时已见、已听的信息。后文先拆方法，再看数据规模和下游微调如何兑现这一目标。

### VISUAL-FD 的三段流程与一秒流式输入的位置

#### 三段流程怎样接上

VISUAL-FD 由 3 段组成：面向互动的视频筛选、角色化层级视觉上下文、流式因果视觉—语音推演。前两段确定“视频里有什么、谁在何时能看见什么”，第 3 段决定“谁在该时刻说、说什么、何时停”。最终产物是两条语音轨和对应词时间戳。

第一段从公开视频源出发生成可对话场景；第二段用镜头、事件边界和关键帧建立视觉事件，再按人设改写给用户看的描述；第 3 段把语音候选真正合成并测时，用词时间戳判断事件锚点时听者听到哪里，再决定完成、修订或打断。

下面的框架图把这 3 段合在同一时间轴上；上部是筛选与视觉记忆，下部是计划、实现、重评、提交四步循环。

![原论文 Figure 2：Overview of the VISUAL-FD framework.](/audio-research-portal/images/papers/2612.46430/figure-2-0e804370776802b1.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 2）

*论文图 2：VISUAL-FD 的筛选、角色化视觉上下文与四步推演流程，并把 65.0 s 视觉锚点和双轨提交结果放在同一时间轴（原论文 Figure 2）。*

框架左侧把候选视频筛成真实世界可理解场景；中部把历史事件、近期细节和当前关键帧分开，右侧表明助手读参考字幕而用户读按人设改写后的字幕。下方在 65.0 s 锚点只让用户看到已出现的红馅并听到助手已说前缀，随后在 65.4 s 发起打断、66.3 s 让助手停止。3 路分支“打断、自修订、完成” 最终只把已发生的语音段提交到双声道音频。

#### 一秒窗口里能看到什么

按评测接口，模型每次接收 1 s 用户音频块与每秒 1 帧视频。若取 65.0–66.0 s 这 1 秒，视觉分支是 1 帧，音频分支是 1 s 波形；论文未披露采样率，因此波形采样点数仍是“采样率 × 1 s” 的未知量，帧宽高、视觉和音频编码维度、融合后的隐藏维度也有待原文补充。可以确认的是时间颗粒：模型在这 1 秒内逐步更新，数据合成器在 65.0 s 事件锚点重评。

数据合成侧采用候选话语先经语音合成变成音频、再由强制对齐器给出词级时间戳的流程；图像侧按事件和关键帧暴露文本描述。公开说明只覆盖事件时刻、词边界、两条轨的起止时间和私人计划；神经音频码本、固定切帧方案和采样率均未披露，各层特征图形状也无从确定。

#### 生成数据与微调模型是两个阶段

生成训练数据时，外部大模型与合成器完成计划和重评，属于逐时间步的因果数据生成；随后用所得数据微调 MiniCPM-o 4.5 的多模态主干。推理阶段使用官方全双工流式接口并复用原始语音合成器。流程中的重规划只体现为丢弃未说计划并重排后续；外部检索库与从最终答案反向采样均处于该流程之外。

### 筛选、事件锚点与按人设改写的层级视觉记忆

#### 从候选视频到可对话场景

筛选按规则、信号、语义三道顺序。规则保留时长 30–300 s、帧率高于 1 fps、分辨率高于 360p 的视频；信号层用 TransNetV2 判镜头，平均镜头时长需在 3–60 s，并用 TalkNet 检测可见说话活动，要求不超过视频的 80%，使原声让位于画面。语义层由 Qwen3.5-397B-A17B 判断观众能否脱离原音轨理解视觉事件，并排除动画、虚拟场景、强特效和重剪辑。信号阈值构成可保留性的必要条件，最终还要看场景语义。筛选会丢弃大量素材：原始候选为 1,682,464 个视频，通过筛选后为 315,321 个，最终 300,908 个进入语料。

#### 视觉证据的可用时刻

视觉事件先用 TransNetV2 切镜头，再用 DiffGEBD 在长镜头内找事件边界；Qwen3.5-27B 描述片段并把语义相邻的片段合并为事件，事件内挑出捕捉显著变化的关键帧，作为锚点。锚点提供可重评机会，是否说话由当时策略决定。

层级上下文写成 \(C_r(t)=(O_r(t),M_r(t))\)：\(O_r(t)\) 存近期片段的细观察和关键帧，\(M_r(t)\) 存较早事件的摘要。虽然描述是离线算好的，参与者只有在 \(\mathrm{end}(x)\le t\) 时才看得到描述 \(x\)，从而保持信息可见时刻与视频进程一致。例中 65.0 s 关键帧已显示红馅，尚在进行的片段描述要等片段结束才可用；所以“看到锚点” 和“拿到整段总结” 发生在不同时刻。

用户和助手看到的文本也不相同。助手收到参考字幕；用户字幕由 DeepSeek-V4-Flash 按人设改写，保留视觉事实却改变关注点和细节层级。助手可能认出“樱桃馅”，用户只认“红色果馅”。这一步让同一个画面在不同人设下产生不同可用证据，也从数据构造上限制答案泄露。

人设来自 PersonaHub 的 620,000 份档案并逐视频适配；同视频、不同人设会产生不同提问与判断。筛选条件构成明确的工程前提：它偏向 30–300 s、画面驱动、说话活动较少的真实世界视频；其覆盖范围集中在真实世界编辑视频，直播、长会议、强背景音乐和虚拟场景属于该分布之外。

### 流式因果推演四步与 MiniCPM-o 4.5 的微调目标

#### 计划、实现、重评、提交

流式因果推演是数据生成器。一次说话机会由策略给出说话者 \(r\)、起点 \(s\) 和可选私有计划；模型在起点看着 \(C_r(s)\)、听到 \(H(s)\) 后决定说话或等待。若说话，就生成候选话语。

计划步只产生话语，未说文本保留在私有计划中。实现步用 VoxCPM 合成用户声音、Qwen3-TTS 的 Serena 音色合成助手声音，再用 Qwen3-ForcedAligner 对齐词时间戳，得到起止区间 \([s_r,e_r]\)。对任意 \(t\in[s_r,e_r]\)，已说前缀 \(U_r(t)\) 由已送达音频和截至 \(t\) 完成的词组成。

重评发生在区间内每个合格视觉锚点 \(\tau\)。先把此前已交付语音与该话语已送达前缀合为共享历史 \(H(\tau)=\mathrm{Merge}(H(\tau^{-}),U_r(\tau))\)，保留时间重叠；再让说话者考虑自修订，并在助手正在说时额外让用户考虑打断。这里的合并只在时间轴上拼接本次推演已经交付的语音历史，数据来源限于已送达语音。策略选择默认“完成”，其他提议是“修订” 或“打断”；只有说话者能看自己的 \(P_r(\tau)\)。

提交时给定实际停止时刻 \(c_r\in[s_r,e_r]\)，只保留 \([s_r,c_r]\) 内的已说前缀，其余私有计划作废；若未被打断则 \(c_r=e_r\)。之后在任何时刻 \(t\) 查历史时，这条话语只贡献到 \(\min(t,c_r)\)。这把“已经听到” 与“模型原本想继续说” 分开，使后续重评依据当时已送达的词。

把框架中的 65.0 s 当作手算点：助手候选句已经合成，时间轴上到 65.0 s 只播出前缀“A glass—”，未说的“bottom is a common trick” 仍停留在私有计划中；用户可见的视觉上下文里出现红馅。到 65.4 s 用户选择打断，策略调度助手在 66.3 s 停止并让用户起说，重叠部分按两条轨分别保留。图中另标约 0.87 s 重叠，而 65.4 s 与 66.3 s 按一位小数读得 0.9 s；两组数字显示精度不同，应保留各自写法，显示时刻的小数差只作近似。

#### 从合成数据到模型参数

得到对话后，论文用 VisualFD-27k 微调 MiniCPM-o 4.5 的多模态主干全部参数，训练 1 个轮次。输入是流式视频加用户语音，监督目标是时间对齐的助手转写：模型学习何时继续听、何时说以及说什么。推理仍用官方全双工接口并复用原始语音合成器；数据生成器 DeepSeek-V4-Flash 与最终在线模型分别承担不同角色。

为增强视觉触发自修订，训练集使用含与不含这类自修订的 1:1 混合，并对修订开始点赋更高损失权重，促使模型及时改口。论文披露到主干全参数、1 个轮次、1:1 混合和修订起点加权；优化器、学习率、批大小、损失权重的具体值尚待补充，语音合成模块是否更新也待确认。复现时可按这些已披露条件界定范围。

训练阶段由时间对齐的助手转写经反向传播更新参数；推理阶段从当前帧和听到的用户语音向前决策。数据构造侧采用先合成、再按已送达前缀提交的流程，这一环节仅使用已送达语音和当前候选话语，检索库位于流程之外。

### 语料质量、VisualFD-Bench 主结果与跨任务取舍

#### 评测协议与统计口径

VisualFD-Bench 有 150 个场景、来自 67 个源视频，每类用户打断、用户自修订、助手自修订各 50 个，每个场景各做中文和英文，共 300 个评测样本。基线是微调前 MiniCPM-o 4.5，微调后模型多经历 VisualFD-27k 的 1 个轮次；两者用同一官方全双工流式接口和同一实时输入。

评测以 1 s 音频块和每秒 1 帧视频送入，Qwen3-ASR 转写回答，Qwen3.8-27B 在不看模型身份的条件下检查答案覆盖、参考任务事实和视觉证据，并以 5 级分评质量。这些结果属于自动代理指标；人工听测需要另行补充。原文尚未报告模型主结果的听众数、置信区间或方差。用户打断成功定义为在 2.5 s 内（含 2.5 s）使助手停说，平均停止延迟把晚停样本也计入；早熟响应定义为首个识别词早于修订问题结束；助手自修订成功要求收到变化首帧后 15 s 内（含 15 s）正确更新且不撤回，中位延迟从变化首帧到首个可听词，只对成功修订计。这些阈值用来判定行为是否通过，声学质量由其他语音指标衡量。

#### 语料规模与数据质量

先看语料本身。下表统计中英两栏与合计，保留视频数、对话数、总对话时长和活跃语音时长四组指标。

| Level Statistic | English | Chinese | Overall |
| --- | --- | --- | --- |
| Unique videos | 299,002 | 298,703 | 300,908 |
| Dialogues | 299,002 | 298,703 | 597,705 |
| Total dialogue duration (h) | 13,735.25 | 13,582.91 | 27,318.16 |
| Active speech time (h) | 12,601.31 | 12,255.21 | 24,856.52 |

双轨语料包含 597,705 段对话和 27,318.16 小时对话时长，其中中文 13,582.91 小时、英文 13,735.25 小时；活跃语音时长合计 24,856.52 小时。对话时长采用重叠只计一次的统计口径，活跃语音则把用户与助手两轨时长相加；两项口径不同，二者的差值是两种统计量之差。中文对话数 298,703、英文 299,002，而视频去重合计 300,908；同一视频的多语种或多人设会话会贡献多个对话记录，视频数与对话记录数采用不同计数单位。

语料的多轮比例、跨轮一致性和语音质量也有自动与人工两套证据。跨轮一致性自动均分 4.80/5；视觉事实在回答起点的自动通过率 89.04%，人工为 81.00%；新增视觉信息自动通过率 80.06%，人工为 89.00%。语音侧在最终重合成前的自动识别一致性为英文 WER（词错误率）为 1.18%、中文 CER（字错误率）为 2.78%；最终语音抽 100 条得 DNSMOS（非侵入式语音质量客观评分）为 3.37/5，人工均分 3.42/5。

自动与人工在部分维度方向不同：视觉事实自动分高于人工，视觉信息增益则低于人工；这些数字说明数据结构可用，人工听感评测提供独立校验。2 位标注者对文本、语音和视频相关维度的加权 Cohen κ 为 0.69–0.94，人工均分与自动分的 Spearman 秩相关为 0.32–0.62；相关性绝对值有限，抽样误差尚待报告。

#### 可视化全双工基准

下表保留三个任务的关键自动指标。百分比均指对应评价样本中的比例；响应质量是 1–5 分，分数越高越好。

| 任务 | 指标 | 微调前 | 微调后 |
| --- | --- | --- | --- |
| 用户打断 | 成功打断率 | 29.09% | 50.91% |
| 用户自修订 | 意图覆盖 | 70% | 81% |
| 用户自修订 | 过早响应率 | 64.58% | 34.38% |
| 用户自修订 | 响应质量 | 3.48 | 3.72 |
| 助手自修订 | 成功修订率 | 8.16% | 15.31% |
| 助手自修订 | 同回合成功修订率 | 0% | 10.20% |

最直接的收益出现在打断：成功打断率从 29.09% 升到 50.91%，说明模型更常在 2.5 s 内让出话语权。用户自修订的意图覆盖从 70% 升到 81%，早熟响应率从 64.58% 降到 34.38%，质量分从 3.48 升到 3.72，体现它更愿意等用户改完再答。助手自修订的成功率从 8.16% 升到 15.31%，同回合成功率从 0% 升到 10.20%，但这个绝对水平仍低，说明模型在视觉证据变化后主动改口仍远未稳定。

部分指标出现代价。摘录表外的原始完整结果中，微调后用户自修订的响应延迟从 2.65 s 增到 3.18 s，助手成功自修订的中位延迟从 2.80 s 增到 4.51 s；这说明较少的早熟和较高的修订成功以更慢的响应为代价。成功修订率提高也伴随愿意改口的基数上升；这个变化表明尝试修订增加，回答是否更及时仍需结合延迟指标判断。评测采用自动转写加模型评分，质量分属于内容质量代理；实际语音听感仍需独立听众评分。

#### 跨任务泛化的收益与代价

视频理解上，微调后模型在六个视频理解基准均提高：OVO-Bench 从 28.22% 到 45.11%，OVBench 从 28.40% 到 31.80%，ODV-Bench 从 42.05% 到 49.23%，StreamingBench 从 52.81% 到 60.34%，WorldSense 从 27.35% 到 39.99%，短视频 Video-MME 从 64.00% 到 74.44%；OmniMMI 问答分从 2.50 升到 2.72。

纯语音多轮交互呈现明显取舍。HumDial-FDBench 英文和中文总分分别提高 14.90 和 7.10，二者简单平均正好是摘要所说的 11.00；这是两个语种总分的等权宏平均，合并全部样本再重算会得到另一种总体均值。停顿接管率在多组下降，说明模型较少在短暂停顿时抢话；同时 Full-Duplex-Bench v1.0 的接管率从 95.50% 降到 93.00%，接管延迟从 2.01 s 增到 2.27 s，回合切换率从 93.28% 降到 92.44%，切换延迟从 1.88 s 增到 2.07 s。更会等待和更会回应同时伴随更慢的切换，部分纯语音场景出现回落。

这些跨任务测试说明数据还迁移了部分对话时机；这些基准在查询、口语输入和场景分布上与 VisualFD-Bench 存在差异，部分回合式视频题还通过语音查询并暂停视频输入来保留查询时刻的视觉上下文。结论应限定在这些受控基准的范围内。

### 有效边界、代价与复现前提

#### 自动评分和受控场景决定证据边界

VISUAL-FD 的可迁移思想是把语音视为有持续时间的行为，先合成候选句，再用词时间戳确定视觉事件发生时对方听到了哪里；随后只提交已说前缀，把未说尾部丢弃并重新计划。文本计划按语音时序更新，从而解决预排打断中“纠正尚未说出内容” 的因果矛盾，也解释了数据为何保留两条轨重叠。

证据边界首先来自自动评分。主结果采用 Qwen3-ASR 转写和另一个大模型按 5 级分评判；人工听测模型输出的 MOS、重复实验方差或置信区间仍待补充。2.5 s 内停说、15 s 内修订等阈值是行为定义的通过线，声学质量需另行评估。

数据合成依赖多个大型模型、人设改写、语音合成和强制对齐；论文对采样率、量化位深、音频帧长与步长、码率、码本、模型隐藏维度、提示词细节、随机种子，以及优化器、学习率和损失权重的披露有限。复现者即使得到同样数据，人设改写或打断轨迹也可能变化；训练硬件与耗时同样尚待报告。

#### 部署条件与真实环境的验证范围

推理块长为 1 s、视频每秒 1 帧；论文尚未报告 RTF（实时因子）、TTFA（首个音频延迟）、峰值显存、CPU 或 GPU 上的端到端时延。实际全双工系统还要面对回声、背景噪声、噪声中的语音端点检测、网络抖动和多说话人重叠。这些因素处于论文测试范围之外，基准提升的适用范围应限定在已测条件内。

评测场景来自 67 个视频且任务受控：用户打断发生在预设时刻，用户自修订有中途停顿，助手自修订只要求追踪某个视觉属性。受控任务能够隔离时机能力；开放对话中的任意打断、犹豫、改口和协作式抢话仍需另行评测。跨任务基准多为短片或受控查询，长时连续交互、领域外视频和低资源设备仍属空白。

#### 公开件能支持到哪一步

开源状态分为三部分。本次可访问作者代码仓库以及 VisualFD-27k、VisualFD-Bench 数据集页面，代码说明文档只部分覆盖推理能力；微调权重、完整训练脚本或数据生成全部提示词是否公开仍需确认；按现有材料，整套系统能否直接运行尚待验证。PersonaHub 数据源链接可访问；所有派生人设与中间文本能否从代码一键重建仍需确认。

对语音、音乐或音频方向的研究生，本文最适合借鉴的是“先实现再重评” 的数据构造思路和双轨时间对齐的记录方式；如果目标是训练可直接上线的全双工模型，则需把响应延迟、自动评分偏差、采样与硬件成本、真实噪声和人工听测补进实验设计。论文的规模与净收益提供了清晰证据，适用边界由上述尚待测量的条件界定。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：数据集的用户与助手各有一条语音轨，按共享视频时间轴和词级时间戳对齐。流式评测块长为 1 s，视频输入为每秒 1 帧；采样率、量化位深、音频帧长与步长、码率、码本、前瞻窗口和 RTF 原文未披露。
- **训练与评测数据**：使用 VisualFD-27k 微调：27,318.16 小时中英双语全双工对话，597,705 段对话、300,908 个真实世界视频；训练 1 个轮次。数据来自九个公开视频源并经三道筛选。
- **算力与训练耗时**：原文未披露微调与数据合成所用 GPU 或 TPU 的型号、数量、训练耗时和显存开销。
- **核心超参数与配置**：微调 MiniCPM-o 4.5 多模态主干全部参数，训练 1 个轮次；使用含与不含视觉触发自修订的 1:1 混合对话，对修订开始点赋予更高损失权重。优化器、学习率、批大小和损失权重的具体数值原文未披露。
- **推理速度与部署开销**：评测通过官方全双工流式接口，以 1 s 音频块和每秒 1 帧视频输入，并复用原始语音合成器。RTF、TTFA、峰值显存和单条硬件时延原文未报告。
- **开源产物与协议状态**：作者代码仓库以及 VisualFD-27k、VisualFD-Bench 数据集页面当前可访问；代码说明文档仅部分覆盖推理能力。论文与公开说明未确认微调权重、完整训练脚本或一键复现流程。
- **附录与补充材料要点**：所给材料含附录 A 和附录 B：附录 A 给出流式因果推演的伪代码，附录 B 给出各视频来源的保留率、语料占比和人设分析；未见训练超参数、硬件和音频信号规格的附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.46430v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：VisualFD-27k 含 300,908 个视频、597,705 段对话和 27,318.16 小时，并报告中英交互时长 49.72%/50.28% 及细粒度行为统计，规模证据扎实。

- 核心优势：将已合成语音的词级时间戳、end(x)≤t 的视觉可见性约束和截断提交结合，明确模拟视觉事件到达时已经说出和听到的前缀。

- 核心优势：微调后在自建 300 样本基准上打断成功率 29.09%→50.91%、停止时延 2.89→2.53 s，并取得多项跨任务提升；但纯语音 Full-Duplex-Bench v1.0 接管率 95.50%→93.00%、时延 2.01→2.27 s，并非全指标领先。

- 主要短板：未说明 VisualFD-Bench 的 67 个源视频是否与训练语料隔离，且下游只有 MiniCPM-o 4.5 微调前后对照，缺少其他模型、相同预算其他语料及框架组件消融，收益归因和污染风险待核。

- 主要短板：虽宣称实时流式与因果重评估，却未报告 GPU/CPU 型号、显存、吞吐、RTF 或算法前瞻，缺少真实流式部署测量。

- 主要短板：自动与人工评分在回复起始视觉事实 89.04% 对 81.00% 和视觉信息增益 80.06% 对 89.00% 上方向相反，部分人工评分样本量未说明，且下游无人工听测、置信区间或显著性检验。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
