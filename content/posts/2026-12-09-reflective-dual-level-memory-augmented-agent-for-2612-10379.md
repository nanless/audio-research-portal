---
title: "Reflective Dual-level Memory-augmented Agent for Long Video Comprehension"
date: 2026-12-09
draft: false
tags: [音视频问答, 工具增强与约束解码, 强化学习, 音视频]
categories: [论文速递]
description: "针对长视频高并发下逐查询重编码的瓶颈，本文提出异步持久记忆加在线工作记忆的统一视听智能体并以邻近感知奖励优化定位，在四基准上以 35.4% 平均准确率领先同级智能体，代价是单查询 200 秒量级延迟与对合成数据及文本索引质量的依赖。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10379"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "反射式双层记忆智能体如何兼顾长视频效率与精细定位"
paper_digest_original_title: "Reflective Dual-level Memory-augmented Agent for Long Video Comprehension"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10379v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10379v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10379v1.pdf"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"method","id":"method.reinforcement","label":"强化学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长视频高并发下逐查询重编码的瓶颈，本文提出异步持久记忆加在线工作记忆的统一视听智能体并以邻近感知奖励优化定位，在四基准上以 35.4% 平均准确率领先同级智能体，代价是单查询 200 秒量级延迟与对合成数据及文本索引质量的依赖。"
paper_digest_reader_sections: [{"heading":"高并发长视频问答的可扩展性瓶颈与视听协同缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双层记忆与反思循环的整体工作流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"邻近感知定位奖励的稠密引导与过度探索惩罚","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段训练的数据合成与优化配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"四基准主结果与在线效率的权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"记忆结构、奖励设计与模态工具的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong","Hong Kong SAR, China"],"name":"Chulun Zhou"},{"affiliations":["The Chinese University of Hong Kong","Hong Kong SAR, China"],"name":"Chunkang Zhang"},{"affiliations":["Xiamen University","Xiamen, Fujian, China"],"name":"Xingjie Zhuang"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Hangzhou, Zhejiang, China"],"name":"Jialong Tang"},{"affiliations":["Alibaba Token Hub, Alibaba Group","Hangzhou, Zhejiang, China"],"name":"Baosong Yang"},{"affiliations":["The Chinese University of Hong Kong","Hong Kong SAR, China"],"name":"Wai Lam"}]
paper_digest_abstract_sha256: "3b56d5ebc1b3f148a6609e306b0d0a0e268b2dbcead58b31191651776c8fccd7"
paper_digest_sidecars: {"citation.bib":{"sha256":"86f7f514b7a1ffe9ecb7d9ae47aa18373b1d9b937a34f2c5fce1e8d16aa6fd96","url":"/audio-research-portal/client/papers/2026-12-09/2612-10379/citation.bib"},"citation.json":{"sha256":"fb896f277c16f5cfdb2e82cff9fb2c617beb9879f805328496d4776631f830c3","url":"/audio-research-portal/client/papers/2026-12-09/2612-10379/citation.json"},"citation.ris":{"sha256":"76fa2240eb326d47f2b5daf5704104046cd3cc52db44b732a29b2b5e37f589da","url":"/audio-research-portal/client/papers/2026-12-09/2612-10379/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6f81932ba5fe176595b9e5e0df68a979364003663ab93719b215d7b39d37d5b7","url":"/audio-research-portal/client/papers/2026-12-09/2612-10379/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7e3d9c9743d6eb31e4bdf70c89d05d64b63a23cd07fed82a6ad782c2748ebdbd"
paper_digest_api_reader_plan_sha256: "5790bb36d503c8b248ede86d8e02ea17db65cfbb361edc51fc54f6068050926c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "95ead6260f1d8c51a92a118e0c51b9fd38cf838d2c908a0ed77c5cd12ce951f7"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "9382a45a6829c4ebb16ecfac4b4cac1c7c759b22caeae77905eba3e75a8242b2"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3030bcf5785791d3012fc4d180f9d68ba6e7c7d4499e000f44de45ebbcf18d33"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e1154a112bea9c96486d64c43e15ca923d37afb1f1d9f8ad9e11f29e0df0113a"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 反射式双层记忆智能体如何兼顾长视频效率与精细定位

> 英文题目：*[Reflective Dual-level Memory-augmented Agent for Long Video Comprehension](https://arxiv.org/abs/2612.10379v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.8/10** | 创新 7.8/10 | 技术严谨 6.2/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Chulun Zhou：The Chinese University of Hong Kong；Hong Kong SAR, China
- Chunkang Zhang：The Chinese University of Hong Kong；Hong Kong SAR, China
- Xingjie Zhuang：Xiamen University；Xiamen, Fujian, China
- Jialong Tang：Alibaba Token Hub, Alibaba Group；Hangzhou, Zhejiang, China
- Baosong Yang：Alibaba Token Hub, Alibaba Group；Hangzhou, Zhejiang, China
- Wai Lam：The Chinese University of Hong Kong；Hong Kong SAR, China

## 📌 核心摘要

**问题与瓶颈：** 长视频理解需对小时级视觉流与伴随音频回答开放问题，输入为连续子片段序列与自然语言查询，输出为多选答案及支撑证据。现有主流路线对每个查询重复编码整段长视频，受有限上下文窗口与随视频时长、帧率、分辨率增长的 token 开销制约，密集采样易超限而稀疏采样易漏掉 4 s 至 16 s 级瞬态事件。另一类文本规划协调外部检索器与转写器的管线缺乏统一多模态架构，易产生级联误差，而离线静态索引无法适应索引外证据，动态工作记忆又常回退到全片遍历。根本矛盾在于查询无关的背景感知与查询相关的在线推理未解耦，难以同时兼顾高并发复用与细粒度视听定位。

**核心思路与方法架构：** 与最接近的单记忆或跨模型管线基线相比，本文增量在于解耦双层记忆与统一视听底座内反射式工具调用，并以接近感知奖励做组相对策略优化 (Group Relative Policy Optimization，GRPO)，保留异步复用同时补足在线细查。单条样本沿时间推进时，异步记录器先将长视频切分为子片段并生成带起止时间的文本叙事记录，形成可跨查询复用的时序索引。在线阶段智能体为每个查询维护工作记忆，包含查询相关条目、历史动作与已探索时间并集，在证据不足时做全局探索以检索未访问区间或粗扫视听异常，在锚定候选时间后转入局部深查以调取更密文本、细看视觉帧或细听对话音频。实现上以 Qwen2.5-Omni-3B 与 Qwen2.5-Omni-7B 为底座，每段最长 90 秒裁剪内均匀采样 128 帧并以 16,000 Hz 采样音频，上下文上限为 32,768 token，记录器采用 Gemini-2.5-pro 离线构建，智能体经监督微调与强化学习更新，论文未说明冻结细节。该循环通过检索与细查的切换直击重复重看与静态记忆僵化的根因，以局部检验替代全片重编码。

**关键实验与核心代价：** 在 4 个长视频基准的多选问答准确率上，7B 规模下 ReMAVA-rl 平均 35.4% 高于 OmniRAG-Agent 与 OmniAgent 并列的 30.3%，也高于 30B 非智能体模型的 31.8%，其中 LVOmniBench 上 37.4% 高于 OmniAgent 的 28.4%，但 Video-Holmes 上 39.2% 低于 30B 模型的 40.6%。同一 7B 底座下强化学习阶段由监督微调的 32.5% 提升至 35.4%，LVOmniBench 子项由 35.2% 提升至 37.4%。架构消融中去掉查询无关持久记忆后 OmniVideoBench 子集由 35.2% 降至 23.3%，去掉查询相关工作记忆后 MME-v2 子集由 27.0% 降至 18.7%。奖励消融中完整接近奖励在 OmniVideoBench 子集上取得 39.7% 准确率与 0.34 的 mIoU60，高于硬时间交并比变体的 30.7% 与 0.31。在线代价上 ReMAVA 每查询消耗 30.8 × 10^3 个多模态 token，低于 Agent-Omni 的 414.5 × 10^3，平均延迟为 205.4 秒，完整奖励下冗余探索比为 1.13，低于去掉定位项时的 1.75。

**适用边界与深读导览：** 结论成立前提是长视频配有可切分视听流与可离线索引的叙事记录，且评测集中于多选问答，未覆盖开放生成、实时交互部署与高并发下的摊销延迟实测。持久记忆遮挡一半或更换为轻量记录器时性能仍相对稳定，但对无音频、强噪声或长时因果链的失效模式讨论不足。值得深读的是反射循环如何在记忆缺损时以视听细查补偿，以及可达归一化与探索惩罚怎样共同决定定位精度与冗余开销的平衡。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 高并发长视频问答的可扩展性瓶颈与视听协同缺口

长视频理解正在走向小时级直播与高并发问答，同一段漫长视听流可能同时迎来大量查询。受限于有限上下文窗口与高昂视听编码开销，现有大型多模态模型难以逐查询重看全片。常规做法对每个查询都重新编码整段视频，造成重复计算与显存压力，密集采样易超窗，稀疏采样又易漏掉转瞬即逝的关键事件。

已有路线大体分为两类。第一类在查询条件下反复回看原视频，或密集重采样候选片段，或编排检索器与转写器等多组件流程，前者面临效率与漏检的两难，后者因跨模型协作而脆弱并放大级联误差。第二类预建时间线索引或动态维护推理轨迹，前者静态难以覆盖开放查询的诊断证据，后者仍需反复遍历全片，且多忽视音频或缺乏统一视听感知。

输入为连续子片段集合 \( \mathcal{V} \) 与查询 \( q \) ，输出为选择题答案。持久记忆把每个子片段压缩为文本描述与起止时间构成的记录，工作记忆则为每个查询在线维护查询相关条目 \( \mathcal{I}_{t} \) 、历史动作 \( \mathcal{H}_{t} \) 与已探索区间 \( \mathcal{T}_{t} \) 。前者是跨查询复用的时间索引，后者弥合压缩索引与原始视听流之间的鸿沟。

核心矛盾是感知效率与细粒度定位难以兼得。真值事件多为 4 秒至 16 秒的转瞬片段，而为保效率的检查片段常粗至 60 秒，直接用交并比衡量会因尺度失配而被压低并频繁归零，使组内多条轨迹无法区分。本文提出的反射式双层记忆智能体正是为解耦查询无关的后台感知与查询相关的在线推理，并用稠密奖励引导精确定位。

### 双层记忆与反思循环的整体工作流程

整体框架分为离线与在线两路。异步记录器在后台把长视频切分为子片段并生成结构化叙事记录，形成轻量时间顺序索引并供所有查询复用。在线智能体基于统一多模态基座为每个查询维护工作记忆，通过检索文本记录、裁剪视频片段与裁剪音频片段 3 种工具在全局探索与局部深查之间切换，直至汇聚充分证据作答。

为了把时间轴上的检查位置、规划与动作的分支以及记忆更新一次看清，下段先给出官方总览图，重点观察顶部时间条上视频与音频检查条的位置与跨度、中部规划动作循环的分支去向，以及底部持久记忆带与右侧工作记忆的对应关系，为后文信号流动做铺垫。

[![原论文 Figure 1：Overview of ReMAVA. The raw video is first preprocessed into a persistent memory.](https://arxiv.org/html/2612.10379v1/workflow.png)](https://arxiv.org/html/2612.10379v1/workflow.png)

*论文图 1：反射式双层记忆总览：离线持久记忆、在线工作记忆与三路工具循环的配合（原论文 Figure 1）。*

总览图顶部为 0 秒至 600 秒的胶片带与时间轴，蓝色视频条 V1 覆盖 120 秒至 140 秒与 V2 覆盖 250 秒至 280 秒，棕色音频条 A1 覆盖 140 秒至 180 秒与 A2 覆盖 200 秒至 310 秒。中部左侧原始视频指向持久记忆，下方多用户查询汇入中央智能体，经全局探索与局部深查规划后分出视频裁剪、音频裁剪与文本检索 3 路动作，结果写入右侧工作记忆的查询条目、历史动作与已看已听区间，最终生成回答。底部为按 60 秒步长排列的文本记录带，构成可复用的时间索引。

#### 离线索引与在线记忆的分工

举一个教学例子说明信号规格，1 秒 16,000 Hz 音频含 16,000 个采样点，视频侧帧率与分辨率原文未披露。监督微调时每段至多裁剪 90 秒并均匀采样 128 帧，上下文上限为 32,768 词元，记录器输出为文本与时间边界而非特征张量。检索返回文本子记录，视频裁剪与音频裁剪返回原始视听片段，工作记忆按 \( \mathcal{T}_{t+1} = \mathcal{T}_{t} \cup [\tau_{s}, \tau_{e}] \) 扩张已探索并集。与最近既有智能体相比，该设计保留统一视听感知，新增双层解耦记忆并用邻近奖励替代稀疏交并比。

#### 全局探索与局部深查的切换

推理时智能体自回归多轮调用工具，依据工作记忆中的历史动作避免重复检索，依据已探索区间选择未访区域做广度发现，或围绕已锚定时间戳做深度验证。原文未披露前瞻窗口、缓存实现与采样步数，延迟与词元开销留待效率小节定量讨论，总体以最少冗余足迹逼近完全覆盖为目标。

### 邻近感知定位奖励的稠密引导与过度探索惩罚

常规时间交并比定义为检查区间与真值区间的交集除以并集，在智能体探索中存在两处硬伤。其一是尺度失配， 4 秒事件即使完美命中 60 秒检查片段，理论上限仅约 0.07 ，而 48 秒事件可达 0.80 ，跨查询尺度剧烈抖动。其二是稀疏性，稍一脱靶即归零，组内多条质量迥异的轨迹被判为同分，无法为组相对策略优化提供可比优势。

#### 总奖励与邻近项的直觉

总体奖励的计算目标是在轨迹层面兼顾答对、格式合法与定位精准。记已检视区间并集为 \( \mathcal{E} \) ，真值区间并集为 \( \mathcal{G} \) ，视频总时长为 \( T \) ，答案奖励为 \( R_{\mathrm{ans}} \) ，格式奖励为 \( R_{\mathrm{format}} \) ，定位奖励为 \( r_{\mathrm{prox}} \) 并以系数 \( \beta \) 加权，组大小 \( K \) 在实现中取 8 。

\[R=R_{\mathrm{ans}}+R_{\mathrm{format}}+\beta\cdot r_{\mathrm{prox}}(\mathcal{E},\mathcal{G},T),\]

该式的统计直觉是把稀疏的答对信号与稠密的距离信号相加，使未命中仍有梯度。若 \( \beta \) 过小则智能体只猜答案不查证据，若过大则过度检查而忽视答案。极端上，完全脱靶时前两项可能为零而定位项仍给出方向。下游将该总分送入组相对策略优化做组内归一化，直接驱动策略 \( \pi_{\theta} \) 向高分轨迹偏移。

邻近项的目标是在未覆盖时提供平滑方向。记第 \( j \) 段真值为 \( g_{j} \) ，时长占比为 \( |g_{j}| / |\mathcal{G}| \) ，最短时间距离为 \( d(\mathcal{E}, g_{j}) \) ，重叠时为 0 ，可达视野为 \( D_{j} \) ，归一化偏离为 \( \rho_{j} \) ，敏感指数为 \( p \) 默认取 1 ，探索惩罚为 \( \chi(\mathcal{E}) \) 。

\[\Psi_{\mathrm{prox}}=\sum_{j}\frac{|g_{j}|}{|\mathcal{G}|}(1-\rho_{j})^{p\cdot\chi(\mathcal{E})},\quad\rho_{j}=\min\!\left(1,\frac{d(\mathcal{E},g_{j})}{D_{j}}\right).\]

物理直觉是离得越近 \( (1 - \rho_{j}) \) 越大，再按真值长度加权求和，长事件权重更高。指数上的 \( \chi \) 会在冗余足迹超预算时陡化曲线，压制沿时间轴撒网式投机。极端上，重叠时距离为 0 贡献满权重，远离边界时趋 0 但不突变为零。下游输出的连续接近度引导智能体先锚定候选时间戳，再转入局部深查。

#### 定位项与预算惩罚的收敛作用

定位项的目标是强制完全覆盖并及时停止。记召回率为 \( \mathrm{Rec} = |\mathcal{E} \cap \mathcal{G}| / |\mathcal{G}| \) ，总检视时长为 \( |\mathcal{E}| \) ，允许预算为 \( L^{*} \) ，其中每事件容限 \( \delta \) 取 60 秒以容纳必要的上下文验证，超预算后以 \( L^{*} / |\mathcal{E}| \) 惩罚。

\[Q=\mathrm{Rec}\cdot\min\!\left(1,\frac{L^{*}}{|\mathcal{E}|}\right),\quad\mathrm{Rec}=\frac{|\mathcal{E}\cap\mathcal{G}|}{|\mathcal{G}|}.\]

该式的约束直觉是仅靠近不够，必须覆盖。 \( L^{*} \) 内容忍相邻上下文，超出才启动惩罚，避免对精确边界的苛刻要求。极端上，当且仅当 \( \mathcal{G} \subseteq \mathcal{E} \) 且 \( |\mathcal{E}| \le L^{*} \) 时 \( r_{\mathrm{prox}} = 1 \) 满分。仅在附近徘徊而不覆盖会导致邻近高而定位低。下游将覆盖不足转化为继续深查的动力，将超预算转化为停止的动力，平衡详尽召回与冗余足迹。

### 两阶段训练的数据合成与优化配置

训练采用两阶段范式，先监督微调再强化学习。监督阶段用模仿学习教会智能体多轮交互格式与双记忆操作规范，强化阶段用奖励驱动优化长时域导航与反思推理。两阶段数据均经自动化流程合成并严格过滤，视频与问答对源自 Seeker ，避免人工标注长视频证据的高成本。

查询无关记忆先用 Gemini-2.5-Pro 作离线记录器，把连续视频流转为带时间边界的结构化叙事记录。随后用 Gemini-3-flash 按全局探索与局部深查逻辑生成交互轨迹，先剔除答案错误者，再剔除猜对但中间推理无效或未做视频验证者，最终保留 5,321 条轨迹共 42,740 个中间步骤，强化学习另采样 5,566 个问答对及对应视频与预建记忆。

基座为 Qwen2.5-Omni-3B 与 Qwen2.5-Omni-7B ，含视觉与音频的统一感知。含视频输入的步骤至多裁剪 90 秒并均匀采样 128 帧，音频采样率为 16,000 Hz ，上下文上限为 32,768 词元。监督学习率为 0.00002 ，全局批量为 32 ，强化学习组大小为 8 ，学习率为 0.000001 ，全局批量为 64 。冻结与更新的模块边界原文未披露，梯度是否回传记录器亦未说明。

原文未披露训练硬件型号数量与耗时，前瞻窗口与缓存实现同样缺失，采样步数与解码温度亦未给出。复现时需按上述帧数与采样率重建输入，并以每基准 300 查询子集做快速验证。下一节先看完整基准的主结果，再剖析记忆、奖励与模态工具各自的贡献与代价。

### 四基准主结果与在线效率的权衡

评测覆盖 OmniVideoBench 、 Video-Holmes 、 Video-MME-v2 与 LVOmniBench 四个强调视听文本协同的长视频基准，指标均为选择题问答准确率，方向越高越好。基线分为单遍输入整视频的非智能体与可多轮调用工具的智能体，并标注是否具备持久记忆、是否维护工作记忆与是否为统一模型。公平性看点是同基座同记忆标注下的对照，子集分析每基准随机抽 300 个查询并固定使用 7B 基座。

#### 主结果的跨基座对比

下表精简展示原文 Table 1 中的代表性行，保留 7B 非智能体、 30B 非智能体与两档智能体中的关键对照，列为四个基准准确率与平均值，方向均为越高越好，便于在同基座下比较持久记忆、工作记忆与统一模型的组合效果。为控制篇幅略去部分中间基线，原文完整 Table 1（本精简表未列出）其余行亦可查证，重点观察强化版相对监督版与展示范围内最强智能体的增量。

| Method | OmniVideoBench | Video-Holmes | Video-MME v2 | LVOmniBench | AVG |
| --- | --- | --- | --- | --- | --- |
| Qwen2.5-Omni-7B | 26.1 | 27.2 | 18.5 | 26.3 | 24.5 |
| Qwen3-Omni-30B-A3B | 28.4 | 40.6 | 24.8 | 33.4 | 31.8 |
| OmniAgent | 30.0 | 31.7 | 20.0 | 28.0 | 27.4 |
| ReMAVA-rl (ours) | 32.3 | 35.3 | 28.5 | 32.6 | 32.2 |
| OmniAgent | 33.4 | 36.7 | 22.6 | 28.4 | 30.3 |
| ReMAVA-rl (ours) | 34.2 | 39.2 | 30.7 | 37.4 | 35.4 |

在展示行范围内， 7B 尺度下反射式智能体强化版平均 35.4% 高于展示的同组智能体 30.3% 与 30B 非智能体 31.8% ，长视频 LVOmniBench 达 37.4% 而展示的同组对照仅 28.4% 。强化版较监督版在 3B 由 29.6% 升至 32.2% ，在 7B 由 32.5% 升至 35.4% ，增量稳定。唯一例外是 Holmes 单列 30B 非智能体以 40.6% 高于强化版 39.2% ，说明大参数单遍模型在该子能力上仍有优势。全表无人工听测，仅有准确率，需避免外推为听感结论。

#### 记忆鲁棒性与摊销效率

为检验对持久记忆质量的依赖，下表展示 3 种记录器配置下子集准确率的对照，包括默认高性能记录器、随机遮挡一半记忆的损坏情形，以及换用轻量开源记录器的情形。为控制篇幅略去分组标题行，原文完整 Table 5（本精简表未列出）分组信息见正文，行覆盖 2 位竞争智能体与本文智能体，列为四个基准子集。

| Method | OmniVideo | Holmes | MME-v2 | LVOmni |
| --- | --- | --- | --- | --- |
| Agent-Omni | 19.9 | 38.6 | 29.0 | 25.0 |
| OmniAgent | 21.0 | 29.0 | 14.0 | 19.1 |
| ReMAVA | 35.2 | 41.7 | 27.0 | 38.3 |
| Agent-Omni | 18.3 | 36.7 | 28.3 | 25.3 |
| OmniAgent | 18.8 | 28.7 | 16.0 | 19.4 |
| ReMAVA | 34.0 | 36.7 | 29.0 | 39.3 |
| Agent-Omni | 21.6 | 29.7 | 28.3 | 28.9 |
| OmniAgent | 20.5 | 25.0 | 18.0 | 22.8 |
| ReMAVA | 33.0 | 36.7 | 25.3 | 40.5 |

默认记录器下本文智能体在四个子集分别取得 35.2% 、 41.7% 、 27.0% 与 38.3% ， 50% 随机遮挡后仍保持 34.0% 、 36.7% 、 29.0% 与 39.3% ，换用轻量开源记录器后为 33.0% 、 36.7% 、 25.3% 与 40.5% ，而 Agent-Omni 与 OmniAgent 多在 18% 至 29% 区间波动。默认 MME-v2 子集是未胜出项， Agent-Omni 以 29.0% 高于本文智能体的 27.0% 。现象表明持久记忆仅作粗粒度向导，缺失时反思循环会转调原始视听直接验证。

效率分析的计算目标是把一次性离线成本分摊到并发查询上。记每视频离线构建成本为 \( C_{\mathrm{offline}} \) ，每查询在线精查成本为 \( C_{\mathrm{online}} \) ，并发数为 \( N \) ，摊薄后每查询平均成本为 \( \bar{C}(N) \) ，词元与延迟均适用该式。该分析区分一次性预计算与每次查询的增量开销，为高并发复用提供摊薄视角。

\[\bar{C}(N)=\frac{C_{\text{offline}}}{N}+C_{\text{online}}.\]

直觉是离线索引建一次可被所有查询复用，并发越大首项越小，最终收敛到在线精查成本。极端上， \( N = 1 \) 时负担全部离线成本， \( N \) 趋大时平均成本趋近 \( C_{\mathrm{online}} \) 。下游用该式解释为何无复用记忆的系统成本随并发线性增长，而双层记忆系统的在线足迹可保持稳定。

下表对比在线问答的准确率、每查询多模态词元与平均响应延迟，三者分别反映效果、计算开销与等待成本，词元越少越好，延迟越低越好，结合摊销公式可理解离线索引复用在高并发下的价值与单查询延迟的代价。表中准确率为子集上的问答得分，与主结果全量评估口径不同，解读时需注意划分差异。

| Model | QA Acc (%) | MM Tokens (×103) ↓ | Latency (s) ↓ |
| --- | --- | --- | --- |
| Agent-Omni | 23.0 | 414.5 | 214.4 |
| OmniAgent | 25.2 | 31.5 | 109.9 |
| ReMAVA | 35.3 | 30.8 | 205.4 |

本文智能体以 35.3% 准确率配合 30,800 词元达到展示范围内的最优权衡， Agent-Omni 以 414,500 词元仅得 23.0% ， OmniAgent 虽以 31,500 词元实现 109.9 秒更快响应但准确率仅 25.2% ，而本文智能体延迟为 205.4 秒。结论成立的前提是离线成本未计入单查询延迟，且并发复用假设同一视频被多次提问，高并发下摊薄优势才会显现。

### 记忆结构、奖励设计与模态工具的消融证据

消融均在每基准 300 查询子集上以 7B 基座进行，除准确率外还报告边际校准平均时间交并比、平均推理轮数与归一化冗余探索比。原文未报告方差与置信区间，也未做人工听测，权重系数与敏感指数的敏感性消融同样缺失，归因时需留有余地。

#### 双层记忆缺失的影响

下表展示完整智能体与分别去掉持久记忆或工作记忆后的子集准确率，原文完整 Table 2 以完整原表呈现，列为四个基准子集，去持久记忆考验全局锚点的必要性，去工作记忆考验跨步累积的必要性，两者共同支撑广度发现与深度验证的分工假设。

| Configuration | OmniVideo | Holmes | MME-v2 | LVOmni |
| --- | --- | --- | --- | --- |
| ReMAVA (Full) | 35.2 | 41.7 | 27.0 | 38.3 |
| w/o. PM (ℳa) | 23.3 | 32.7 | 22.3 | 36.7 |
| w/o. WM (ℳw) | 27.8 | 37.3 | 18.7 | 30.0 |

去掉持久记忆后全局锚点丢失， OmniVideo 由 35.2% 跌至 23.3% ， Holmes 由 41.7% 跌至 32.7% ，降幅分别达 11.9 与 9.0 个百分点。去掉工作记忆后跨步线索无法累积， MME-v2 跌至 18.7% ， LVOmni 跌至 30.0% ，在需多跳验证的查询上退化最重。两者缺一不可，分别对应广度发现与深度累积的功能。

#### 奖励分解与模态依赖

下表在 OmniVideoBench 子集上对比奖励变体，允许预算按每事件容限 60 秒计算，覆盖率以边际校准平均交并比衡量，冗余比为超真值时长除以预算，轮数反映探索步数。为控制篇幅略去两行分组标题，原文完整 Table 3（本精简表未列出）分组见正文，共同揭示稠密引导、尺度归一与定位约束各自的作用。

| Reward Formulation | Acc(%) | mIoU60 | Avg. Turns | Over-Explor. |
| --- | --- | --- | --- | --- |
| SFT Baseline (No RL) | 28.4 | 0.29 | 5.54 | 1.22 |
| w/. Hard Temporal IoU | 30.7 | 0.31 | 5.14 | 1.56 |
| w/o. Reachability Horizon (Dj) | 32.3 | 0.31 | 5.46 | 1.27 |
| w/o. Localization Term (Q) | 31.8 | 0.32 | 5.71 | 1.75 |
| Full Reward (rprox) | 39.7 | 0.34 | 5.48 | 1.13 |

完整奖励取得 39.7% 准确率、 0.34 校准交并比、 5.48 轮与 1.13 冗余比，优于监督基线的 28.4% 与 0.29 。换用硬交并比后准确率跌至 30.7% ，校准交并比仅 0.31 而冗余升至 1.56 ，证实稀疏奖励无法区分脱靶远近。去掉可达视野归一后为 32.3% 与 0.31 ，去掉定位项后轮数增至 5.71 且冗余高达 1.75 ，说明前者保跨视频尺度不变性，后者促覆盖完全后及时停止。

下表在 VideoHolmes 子集上按视觉依赖、音频依赖与视听共依赖划分报告模态工具消融，列还包括总体准确率，分别去掉视频裁剪或音频裁剪以观察单模态缺失的损失，以及同步音轨对共依赖问题的补偿程度。划分经人工标注，音频依赖样本量较小，解读小样本波动时需谨慎。

| Tool Configuration | Visual | Audio | AV Co-dep. | Overall |
| --- | --- | --- | --- | --- |
| w/o. CropVideo | 24.7 | 50.0 | 34.3 | 29.7 |
| w/o. CropAudio | 39.2 | 25.0 | 39.6 | 39.0 |
| Omni-Modal (ReMAVA) | 39.9 | 50.0 | 43.3 | 41.7 |

去掉视频裁剪后视觉依赖由 39.9% 跌至 24.7% ，视听共依赖由 43.3% 跌至 34.3% ，总体由 41.7% 跌至 29.7% 。去掉音频裁剪后音频依赖由 50.0% 降至 25.0% ，而视觉依赖几乎不变为 39.2% 对 39.9% ，视听共依赖仅由 43.3% 降至 39.6% ，因视频流本身保留同步音轨可部分补偿。该组证实统一基座内按需选模态的必要性，也暴露纯音频问题对专用工具的强依赖。

### 假设边界、复现前提与工程选型建议

上述结论依赖若干假设。持久记忆为文本叙事索引，构建时漏记的细节只能靠回查原始视听补救，若关键证据既未被索引又未被探索命中则仍会失败。每事件 60 秒容限与距离敏感指数均为人为设定，未验证其他取值与更长视频的稳定性，组相对优化的组内比较也假设采样轨迹具足够多样性。

部署边界尚未充分验证。摊销公式假设同一视频被大量并发查询复用，未计离线构建失败、并发争用与长尾延迟，单查询 200 秒量级的延迟仍难称实时。评测限于四基准的选择题准确率，缺人工听测与方差报告，未覆盖噪声音频、多语对话与开放生成，跨域泛化需另行测试。

复现前提需如实说明。原文未给出代码、权重或数据的可确认下载，公开状态未获确认，不可视为可直接运行。训练硬件型号与耗时原文未披露，冻结边界与部分损失权重亦缺失。复现者需自行实现异步记录器与三工具循环，按 90 秒裁剪 128 帧与 16,000 Hz 重建输入，并用每基准 300 查询子集先做快速核对。

工程选型上，若同一长视频需被高并发反复提问且需视听协同定位，适合考虑查询无关索引复用加查询相关记忆累积的统一架构，并保留原始视听回查以应对索引损坏。若仅单次观看或纯视觉问答，单遍大模型的简单方案可能更经济。奖励设计可借鉴距离归一与预算惩罚的组合思路，先保方向连续再保覆盖完全后停止。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：监督微调时每段至多裁剪 90 秒并均匀采样 128 帧，音频采样率为 16,000 Hz ，上下文上限为 32,768 词元，允许探索预算按每事件容限 60 秒计算，帧率与分辨率及特征维度原文未披露
- **训练与评测数据**：视频与问答对源自 Seeker ，监督阶段保留 5,321 条多轮轨迹共 42,740 个中间步骤，强化阶段另采样 5,566 个问答对及对应视频与预建持久记忆，评测用四个长视频基准及每基准 300 个查询的子集
- **算力与训练耗时**：原文未披露训练所用硬件型号数量与训练步数耗时，推理侧以每查询多模态词元与平均响应延迟衡量开销
- **核心超参数与配置**：监督学习率为 0.00002 全局批量为 32 ，强化学习率为 0.000001 全局批量为 64 ，每提示采样 8 条轨迹，邻近敏感指数默认取 1 ，探索容限取 60 秒，其余权重原文未给出具体数值
- **推理速度与部署开销**：每查询约 30,800 个多模态词元，平均响应延迟约 205.4 秒，持久记忆为一次性离线成本可随并发数摊薄，显存与参数量原文未披露
- **开源产物与协议状态**：原文未给出代码权重或数据的可确认下载，公开状态未获确认，不可视为可直接运行，需自行实现记录器与智能体流程
- **附录与补充材料要点**：原文未展开附录证明与补充消融，许可限制与失效案例亦未系统披露，仅在奖励与记忆分析中部分提及探索开销

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10379v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：7B 平均 35.4% 超越同规模智能体基线并列的 30.3% 与 30B 非智能体的 31.8%，LVOmniBench 达 37.4% 具跨规模优势。

- 核心优势：完整接近奖励在子集上取得 39.7% 与 mIoU60 的 0.34，显著高于硬 IoU 变体的 30.7% 与 0.31 且冗余比降至 1.13。

- 核心优势：去持久记忆后 OmniVideo 子集由 35.2% 降至 23.3%，去工作记忆后 MME-v2 由 27.0% 降至 18.7%，双记忆必要性验证扎实。

- 主要短板：Video-Holmes 上 39.2% 低于 30B 模型的 40.6%，不构成全基准单项领先，平均领先掩盖单项短板。

- 主要短板：OmniVideoBench 子集 Full 值在架构与奖励消融中分为 35.2% 与 39.7%，口径差异未解释且延迟表文存在 0.4 秒出入。

- 主要短板：χmax、λ 与 β 等奖励权重未定义，300 条子集随机性与模态三分协议未披露，高并发摊销未实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
