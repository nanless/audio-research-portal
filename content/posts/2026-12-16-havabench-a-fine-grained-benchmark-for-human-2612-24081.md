---
title: "HAVABench: A Fine-Grained Benchmark for Human-Centric Joint Audio-Video Generation"
date: 2026-12-16
draft: false
tags: [音视频生成, 基准测试, 基准设计, 人类参与评测]
categories: [论文速递]
description: "HAVABench 先由专家固定失败能力与可观察证据，再用模态隔离和前提门控的冻结路线评测生成器；路线消融中其准确率高于统一基线，但未见生成器验证与专有子集非配对仍限制结论范围"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24081"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "HAVABench 如何用二十项细粒度指标诊断音视频生成失败"
paper_digest_original_title: "HAVABench: A Fine-Grained Benchmark for Human-Centric Joint Audio-Video Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24081v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24081v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24081v1.pdf"
paper_digest_version_manifest_sha256: "10b8fa5731bb3543ac4feea437b8981539b5ea7295eeb2ac90ec32ed47aec339"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "HAVABench 先由专家固定失败能力与可观察证据，再用模态隔离和前提门控的冻结路线评测生成器；路线消融中其准确率高于统一基线，但未见生成器验证与专有子集非配对仍限制结论范围"
paper_digest_reader_sections: [{"heading":"整体真实感为何掩盖说话人、时序与前提失败","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从复现失败到冻结路线的端到端评测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"前提门控、专家监督搜索与三类证据路线如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"完整套件与兼容子集呈现不同的能力轮廓而非单一排名","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"路线搜索消融隔离门控策略而非生成器能力","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"未见生成器验证、子集非配对与隐藏架构限制结论范围","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Innovation Institute, GAIR","Shanghai Jiao Tong University"],"name":"Zijin Zhou"},{"affiliations":["Tongji University"],"name":"Zihan Jin"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Yi Jiang"},{"affiliations":["Zhejiang University"],"name":"Yitian Tu"},{"affiliations":["Shanghai Innovation Institute, GAIR","Fudan University"],"name":"Jiadi Su"},{"affiliations":["Shanghai Innovation Institute, GAIR","Shanghai Jiao Tong University"],"name":"Ethan Chern"},{"affiliations":["Shanghai Innovation Institute, GAIR","Shanghai Jiao Tong University"],"name":"Pengfei Liu"}]
paper_digest_abstract_sha256: "67bcbef6b06da7774c268fb2ef70c35b4ba88dcd28efda8ccbfb901dc56c8754"
paper_digest_sidecars: {"citation.bib":{"sha256":"62eadd0bb1bfa6e22a02e99c08bc246be70fd082ee76492e71e92e3cc8d23f0f","url":"/audio-research-portal/client/papers/2026-12-16/2612-24081/citation.bib"},"citation.json":{"sha256":"64094782d8ac263c8c1bdc68db29f4d9ad9d5e9352ba26efd5fcc84061ca02e3","url":"/audio-research-portal/client/papers/2026-12-16/2612-24081/citation.json"},"citation.ris":{"sha256":"0933701bcfab1f1eae1f64725df2a508d114ec01e1378492af4043d0525ad260","url":"/audio-research-portal/client/papers/2026-12-16/2612-24081/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1b8f355a9b3cc2471aa690bbce5ecaa7e8271ff056ea2822431197a5c45b916e","url":"/audio-research-portal/client/papers/2026-12-16/2612-24081/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "3b2178924599d765ffd997f8f324c2499e7084fb762d568c02302ad090d64a4a"
paper_digest_api_reader_plan_sha256: "86d503d9f95580026930b8ab53ec6a7a59cf7618d42429f77086a74fd795d4f3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0469cba146527b183f83070d3ad0bf0e2cbafbe5a6c7066b2a476cde4c122cab"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "27b7cee40fac4ffedb67773153f937aabe184c874b82c18c8538c07b639ecb6a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "27f3cef2b04fea784038079ad4caa532345943068eef3e4eb1c7c314bf3b9fd1"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "56cd30b109e821a6ca53a90ae974e02e0be2be6cceca490c66fb4e807d5db708"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 HAVABench 如何用二十项细粒度指标诊断音视频生成失败

> 英文题目：*[HAVABench: A Fine-Grained Benchmark for Human-Centric Joint Audio-Video Generation](https://arxiv.org/abs/2612.24081v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.4/10 | 技术严谨 7.2/10 | 实验充分 6.4/10 | 清晰度 7.0/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 5.0/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Zijin Zhou：Shanghai Innovation Institute, GAIR；Shanghai Jiao Tong University
- Zihan Jin：Tongji University
- Yi Jiang：Shanghai Jiao Tong University
- Yitian Tu：Zhejiang University
- Jiadi Su：Shanghai Innovation Institute, GAIR；Fudan University
- Ethan Chern：Shanghai Innovation Institute, GAIR；Shanghai Jiao Tong University
- Pengfei Liu：Shanghai Innovation Institute, GAIR；Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 人为中心联合音视频生成以文本提示为输入，必要时附加参考图像，要求同步输出带语音、环境声与动作的视频。现有评测常受可用自动指标牵引，把音色错配、动作声音错位、结构畸变与多人轮次丢失等不同失效归入逼真度或视觉质量等宽泛维度，困难案例易被省略。专用评估器标量分数诊断信息少，通用多模态大模型可能忽略口型时序、说话人身份与细小结构错误，且缺少可核查证据与判定规则。因此需把复现性失效与可观察证据绑定，先固定测什么与看什么，再选择评估器。

**核心思路与方法架构：** 核心增量是从失效出发先冻结 20 个细粒度指标的能力定义、可观察证据与允许模态，再反向设计提示词、问题与评估路由，而非先定自动指标再凑覆盖。以说话人归属样本为例，提示词固定人数与轮次并保持说话人可见，生成器输出原生长度视频后按指标物化输入：音频指标只给音频，视频指标只给静音视频，跨模态指标只给所需模态。音频与通用多模态感知由 Qwen3-Omni-30B-A3B 提取，高分辨率视觉时序语义由 Qwen3.5-35B-A3B 提取，ASR、口型同步、主动说话人检测、人脸身份、OCR 与音频事件等专用工具只提供存在、时序与文本恢复等结构化事实，不与大模型分数全局平均。预先声明的门控把观察映射为 A/B/C 三档并对应 100/50/0 分，缺失必需人物、动作、声音、文本或界面时前提不通过且联合标签记为 C，前提通过后仍可因归属、顺序或时序错误记为关系 C，B 为部分满足，A 要求全部核查通过。专家约束的自动研究只在开发生成器输出上搜索提示词、问题拆分、提取器、阈值与门控，人审仅接受保持指标定义不变的修订，冻结后才计分，本文不训练生成器。

**关键实验与核心代价：** 在评估器开发的路由搜索划分与内部验证划分上，Qwen3-Omni-30B-A3B 的准确率 / Macro-F1 / 二次加权 κ 分别为 0.417/0.388/0.176 与 0.550/0.496/0.426，指标专用校准路由分别达到 0.750/0.734/0.656 与 0.700/0.614/0.724，高于同一划分同一指标下的基线与证据提示、等权融合对照。在冻结路由审计的 80 项上，冻结路由与裁决参考一致 43/80 项即 53.8%，高于同一审计同一参考下 Qwen3-Omni 的 30/80 项即 37.5%，逐指标一致为 0/4 至 4/4，低于 3/4 的指标仅作诊断用。在完整套件的 20 指标宏平均上，MagiHuman 为 50.9，Ovi 为 48.7，NAVA 为 42.7，LTX-Video 2.3 为 40.5；同一宏平均下模型兼容子集的 MOVA 为 44.3，Seedance 2.0 为 79.2，Veo 3.1 Fast 为 73.3，Wan 2.7 为 60.4，但子集经同指标未用提示替换且非配对，仅作诊断而不构成配对排名。细分暴露聚合掩盖的反例：AV2 说话人归属上 NAVA 为 25.0，MagiHuman 为 8.3；AT3 无约束场景语音上四个完整套件模型与 MOVA 子集、Wan 2.7 子集均为 0.0，而 Seedance 2.0 子集为 75.0，Veo 3.1 Fast 子集为 83.3；AVT3 罕见场景连贯上 Seedance 2.0 子集为 91.7，Ovi 为 13.2，原文对最大值仅作描述性点估计而不主张统计显著。本文未报告 MOS 人工听测，DNSMOS（越高越好 ↑）与 NISQA（越高越好 ↑）等神经代理指标仅作语音门控与质量证据，未与人工听感做一致性对比。代价侧人类三标注事先一致偏低，两票以上多数占 88.8%，完全一致占 31.3%，平均两两精确一致为 0.504，二次加权 κ 为 0.386，且 AT2、VT1 与 A1 一致较低，专用工具前提不满足时记为缺失并启用声明式回退而不记零分。

**适用边界与深读导览：** 结论成立依赖最短原生片段内证据可观察、完整原生输出不做时间重采样、模态隔离输入在推理前物化，以及专有子集经同指标替换后的非配对诊断定位，跨聚合的上下位集合稳定但组内顺序会翻转，故只报告集合而不排名。未覆盖部分包括未见生成器上的外部泛化验证、少数低一致指标的诊断限定，以及架构与数据关联仅为假设而非因果，原文明确专有数据与架构隐藏故优势归于完整系统。论文所列代码仓库链接当前不可用（HTTP 404），尚无法对照每决策轨迹、前提状态与回退复核现象。深读应紧盯前提缺失与关系错位的不同故障码，以及维度平均掩盖的指标级排名变化。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/zijinzhou2005/HAVABench> — 链接不可用（HTTP 404）

- 论文所列链接：<https://openai.com/index/sora-2/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 整体真实感为何掩盖说话人、时序与前提失败

以人为中心的音视频短片常在第一眼显得可信，却可能在声音身份、时序与动作后果上失败：音色与请求不符、声音脱离动作、人物或物体变形、多人轮次丢失、事件顺序被打乱。生成质量需要追问哪一种能力失败、失败证据出现在哪里。HAVABench 的出发点正是把这些复现失败拆成可观察、可复核的评测单元，并以逐项证据替代整条视频的笼统印象分。

既有评测常受可用自动指标牵引，覆盖范围随现成工具变化；单一标量虽精确却狭窄，多模态大语言模型虽能泛化判断，却可能漏掉时序、说话人身份与细小结构错误。分数附带观察证据与判定规则后，生成器开发者才能定位缺失、错位或质量不足的具体环节。于是问题从生成本身转为诊断：输入提示、允许证据与失败类型需要在选评测器之前固定。

下图按证据关系组织二十项指标与案例数，读者可先看清评测覆盖的是单模态质量、两两关系还是三方联合约束。

![原论文 Figure 2：Failure coverage in HAVABench. Twenty metrics are organized by the evidence relation they test:…](/audio-research-portal/images/papers/2612.24081/figure-2-0462a0f630c5b996.png)

*论文图 2：二十项指标按单模态质量、两两对齐与三方联合压力测试组织，并标出每项指标的提示数量（原论文 Figure 2）。*

图中左侧单模态包含音频两项与视频三项，中间两两关系包含音视频、音频文本与视频文本三组，右侧联合压力测试包含五项，合计二十项与 1,328 个案例。案例数最多的密集约束为 120 个，最少的文本回忆为 36 个，差异来自每项指标的配额设计。指标纳入条件聚焦于失败能在最短原生片段内被观察、且与相邻问题可分离。

每条案例的输入是受控提示，纯文本生成与文本加参考图像生成各占一半；输出是生成器的一条原生长度音视频片。评测输出先给出前提状态、条件关系判断与端到端联合标签，再按 A、B、C 映射为 100、50、0 后在指标内平均。这一变量类型决定了后续宏平均的含义：二十项指标先各自平均，再等权平均，样本合并方式保持指标等权定位。

### 从复现失败到冻结路线的端到端评测流程

#### 先固定能力，再选评测器

流程第一步由人类专家收集复现、感知明显且可与邻近问题分离的失败，并为每项指标写清所测能力、可观察证据、允许模态与边界。纳入规则聚焦于失败能在以人为中心的音视频生成中被观察，且证据能放进最短原生片段；这既包括人脸、口型与说话人等人类专用标准，也包括与之共现的场景、物体、文字与镜头属性。每个评测单元把提示、所测能力、允许模态、可观察问题、门控与指标专用路线绑定，六个维度共 20 项指标、1,328 个案例。

能力定义固定后，后续搜索范围限定为提示、问题、提取器与门控，所测对象保持稳定。例如口型同步要看嘴部动作在全局与局部时间尺度上是否与语音起止一致，结构完整性要看脸、手、身体与接触区域是否出现熔化、穿透或撕裂，主体场景定位要看请求人物、角色、外观、道具、动作与设置是否可见实现，并以可见实现替代泛化但貌似合理的场景。先固定对象与证据，再选评测器，易测分数保持从属地位，难测能力居于首位。

提示构造从内容配方而非自由文本开始。作者先从 VGGSound 与 AudioSet 的类别中导出事件与场景共现关系，来源池在下载与媒体校验后分别为 2,529 个与 1,909 个视频；这些视频仅提供类别与配方，生成过程保持独立。专家再把类别转成可控因子与指标配额，逐条改变一个有意义条件，删除重复、含糊、不兼容或在片段内难以判断的要求，最终得到 664 个纯文本案例与 664 个文本加图像案例。

难度递进以证据仍可在最短原生片段内观察为条件。规范案例与遮挡、多人、顺序事件、密集约束或罕见组合等较难变体并列保留，便于把模型失败与整体不可行提示分开。说话人归属提示在保持说话人可见的同时改变参与人数与轮次顺序，镜头控制提示保留空间锚点，场景运动提示要求参考图像保持且主体运动真实发生并到达目标状态。配额设计避免常见室内语音主导罕见角色、动作、语言、界面与多人互动。

#### 模态隔离与结构化证据

生成完成后，评测先按维度物化输入：音频指标只接收音频，视频指标只接收静音视频，跨模态指标只接收其所测模态。这样做的目的在于防止评测器用不允许的线索替另一模态背书；标注者也只接收指标允许的模态，生成器身份隐藏且顺序随机。多模态大语言模型、自动语音识别、光学字符识别与各类窄任务工具返回结构化观察，例如是否出现、起止时间、词句恢复与覆盖情况，并以结构化形式呈现。

专用工具先确立存在、时序、身份或词句恢复，声明策略再施加硬门控并把剩余语义判断交给相应模型。以画内文字案例 AVT1_002 为例，问题是记录板是否显示含义为第三步的准确中文短语；MagiHuman 输出伪文字，光学字符识别判错而自动语音识别恢复了口头台词，冻结路线最终给出 C 并映射为 0 分。Seedance 2.0 的短语清晰稳定，两类识别均准确，最终给出 A 并映射为 100 分。画内文字本身构成主证据，口头台词恢复仅作辅助信息；罕见场景案例同理，前提状态先行判定，再进入关系判断。

### 前提门控、专家监督搜索与三类证据路线如何分工

#### 三类路线与门控顺序

路线分三类。第一类由多模态大语言模型主导开放语义判断，适合需要结合画面与声音理解场景是否成立的问题；第二类由专用工具主导可直接测量的事实，例如词句恢复、口型时序、说话人轨道与事件起止；第三类是证据引导路线，先用专用工具确立存在、时序、词句恢复或覆盖，再由指标策略判断剩余关系。口型同步与文本回忆属于专用工具主导路线，最终决定仅依据专用证据。

不同指标的证据分工并不相同。语音自然度用自动语音识别、DNSMOS 与 NISQA 提供语音门控与质量证据，音色正确性用 CLAP 与声学事件检查设置目标来源硬门控，结构完整性用区域伪影与关键点诊断提供候选缺陷证据，运动连续性用光流、冻结、跳变与循环诊断提供阶段证据。音视频文本路线则先由自动语音识别、文字识别、语言与事件工具把音频或文字转成结构化证据，再与高分辨率视觉语义观察门控；高分辨率视觉模型专注视觉与时序观察，原始音频判断由音频路线承担。

每条关系路线保留三个输出：前提状态、通过前提后的关系判断、端到端联合标签。请求内容缺失时前提失败并映射为 C；前提通过但归属、绑定、顺序或时序错误时关系仍可为 C，失败码随环节区分，从而把遗漏与对齐错误分开。部分满足映射为 B，清晰满足才映射为 A。核心证据缺失先触发硬门控，专用工具因自身前置条件受限时标记为缺失并进入已声明回退流程，异质分数保持分工呈现。

#### 专家监督搜索不是梯度训练

评测器搜索在开发生成器输出上比较候选评测模型、提示、参数、专用证据、问题分解与门控，目标在于恢复人类观察到的同一现象与失败，分数分离仅作参考。人类专家接受标准聚焦于指标保持、可观察性提升与可行性，分数变化本身保持次要地位。路线搜索消融显示，简单把专用证据插入统一提示后完全一致准确率保持不变，等权融合在两个开发划分间呈现波动，指标专用校准路线带来稳定提升。

人类金标准由 3 名标注者独立回答每条视频的一个简洁指标专用 A/B/C 问题，生成器身份隐藏、顺序随机，且只接收该指标允许的模态。多数投票形成初始参考，分歧与平局用已保存证据和专家监督裁定，必要时由第 4 名审阅者根据盲化媒体与问题处理。60/20 划分在搜索前固定，阈值只用 60 项划分，20 项划分在冻结后只评分一次；两个划分都属于评测器开发，外部留出泛化需要另行验证。被已标注条目触发的修订仍留在开发数据内。

冻结包把提示、问题、模型版本、模态输入、门控、分数映射与回退一起版本化，并保留逐决策追踪。说话人归属指标中，说话人分离标注回答谁在何时说话，主动说话人检测回答画面中谁正在说话，自动语音识别时间戳回答说了什么，三者共同支撑逐轮归属；任何一环缺失都进入门控与追踪，并以逐项记录替代平均分掩盖。搜索过程属于离散方案搜索与人工校准，生成器参数保持冻结。

### 完整套件与兼容子集呈现不同的能力轮廓而非单一排名

#### 评测协议与公平性前提

四个可完整运行的开源生成器 LTX-Video 2.3、MagiHuman、NAVA 与 Ovi 各接收全部 1,328 个提示，每提示生成一条原生输出并直接评测原生长度，记录模型序列化、版本、推理设置、可用随机种子、输出路径与校验和。MOVA 与专有系统 Wan 2.7、Seedance 2.0、Veo 3.1 Fast 只在覆盖二十项指标的平衡兼容子集上评测，输入模式受限时由同指标其余提示替换，因此其列定位为诊断性子集结果，完整套件排名需要完整评测确认。

在四个完整套件模型中，LTX-Video 2.3 在音频维度为 70.8、音频文本维度为 31.9，MagiHuman 在视频维度为 91.7、视频文本维度为 83.8，NAVA 在音视频维度为 42.2，Ovi 在音视频文本维度为 30.7。二十项宏平均中，Seedance 2.0 为 79.2、Veo 3.1 Fast 为 73.3、Wan 2.7 为 60.4、MagiHuman 为 50.9、Ovi 为 48.7、MOVA 为 44.3、NAVA 为 42.7、LTX-Video 2.3 为 40.5；专有系统与 MOVA 数值需要带着子集条件阅读。

#### 低分项集中在前提与跨模态绑定

低分集中于前提与绑定环节。情境语音要求现场生成相关内容，五个开源相关列均为 0.0，原文归因于语音缺失、语言错误、指令回声与无关内容；说话人归属与动作声音同步同样低，因为路线先要求所请求的说话人、动作与声音存在，再检查归属与时序，缺失前提直接对应失败标签。稀有场景一致性在普通场景塌陷时直接失败，这与画内文字的伪文字失败属于不同失败码，却同为 C。

下图用 20 条轴展开每个生成器的指标轮廓，实线与虚线的区别正是完整套件与兼容子集的区别。

![原论文 Figure 1：Metric-level generator profiles. Twenty axes reveal differences hidden by dimension averages.](/audio-research-portal/images/papers/2612.24081/figure-1-cbab979f9f14730e.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：二十条轴的生成器能力轮廓，实线为完整套件评测，虚线为模型兼容子集评测（原论文 Figure 1）。*

在该雷达轮廓中，实线代表 LTX-Video 2.3、MagiHuman、NAVA 与 Ovi 的完整套件结果，虚线代表 MOVA 与三个专有系统的兼容子集结果。视频时序一致与文本加图像场景运动等轴上多条曲线接近外圈，而说话人归属、动作声音同步与情境语音等轴上多条实线靠近中心，说明维度平均会掩盖这种内侧塌陷。专有虚线在若干联合约束轴上接近外圈，完整套件位置需要完整评测确认。

下图用同一提示的 5 帧样本对照两个生成器在画内文字与稀有场景上的证据链与最终判定。

![原论文 Figure 4：Selected open–proprietary comparison under identical prompts.](/audio-research-portal/images/papers/2612.24081/figure-3-81e93e4257d9de94.png)

*论文图 3：同一提示下两个生成器在画内文字与稀有场景两项任务上的多帧样本与冻结路线判定对照（原论文 Figure 4）。*

在画内文字行，MagiHuman 的多模态观察称不可读符号替代了所需短语，专用证据称光学字符识别错误，最终为 C 与 0/100；Seedance 2.0 的短语在 2–7 s 清晰稳定且两类专用证据均准确，最终为 A 与 100/100。在稀有场景行，MagiHuman 塌陷为普通户外训练场而 Seedance 2.0 保持空间站模块、地球视野与漂浮道具一致。两行共同说明，冻结路线把可见前提、专用事实与最终标签放在同一条可审计链上。

### 路线搜索消融隔离门控策略而非生成器能力

#### 消融对象与读法

本节表格定位为评测器开发阶段的路线搜索消融，比较对象聚焦于评测路线本身。四个路线在开发集与内部验证集上比较，格内依次为准确率、宏平均 F1 与加权一致性系数；两个划分都属于评测器开发，内部验证集在冻结后只评分一次，外部留出泛化需要另行验证。表前先明确这一边界，才能判断增益来自路线设计还是来自生成器差异。

| Route | Development | Internal val. |
| --- | --- | --- |
| Qwen3-Omni | 0.417/0.388/0.176 | 0.550/0.496/0.426 |
| Evidence-prompted Qwen | 0.417/0.396/0.202 | 0.500/0.404/0.457 |
| Equal-score fusion | 0.467/0.463/0.160 | 0.350/0.344/0.345 |
| HAVABench route | 0.750/0.734/0.656 | 0.700/0.614/0.724 |

表后关键对照是：HAVABench 路线在开发集准确率为 0.750，高于统一基线 Qwen3-Omni 的 0.417，两者相减为 0.333，即 33.3 个百分点；内部验证集上为 0.700 对 0.550，相减为 0.150，即 15.0 个百分点。把专用证据塞进同一提示在开发集准确率仍为 0.417，内部验证集降至 0.500；等权分数融合开发集准确率升至 0.467，但内部验证集降至 0.350，且加权一致性系数在开发集仅为 0.160。由此可见，简单加证据与等权融合呈现跨划分波动，按指标分工并用门控组织证据带来一致增益。

#### 人类一致性与冻结路线审计

人类标注由 3 位标注者独立回答每条视频的一个指标问题，生成器身份隐藏且顺序随机，标注者只接收该指标允许的模态。裁定前 88.8% 的条目有 3 人中 2 人的多数，31.3% 为 3 人一致，平均两两精确一致为 0.504，加权一致性系数为 0.386。在同一审计集上，冻结路线与裁定参考一致 43/80，即 53.8%，统一基线为 30/80，即 37.5%；逐指标一致范围为 0/4–4/4，小于 3/4 的指标只作诊断。专用语音质量工具如 DNSMOS 与 NISQA 在此属于音频自然度的神经代理证据，人工标签与神经代理指标分开陈述。

### 未见生成器验证、子集非配对与隐藏架构限制结论范围

#### 结论边界与未胜出项

人类一致性结论的适用范围聚焦于评测器开发数据。原文在裁定前有 88.8% 的条目形成 3 人中至少 2 人的多数意见，31.3% 的条目 3 人完全一致，平均两两完全一致率为 0.504，二次加权一致性系数为 0.386。冻结路线在同一审计集上与裁定参考一致 43/80 项（53.8%），统一基线为 30/80 项（37.5%），逐指标一致范围为 0/4 至 4/4。语言可理解性、主体场景定位与语音自然度一致性偏低，少于 4 项中正确 3 项的指标只作诊断用途，外部验证列为后续工作。

专有系统与扩展子集的分数阅读定位为诊断信息。MOVA、Wan 2.7、Seedance 2.0 与 Veo 3.1 Fast 只在覆盖全部 20 项指标的平衡兼容子集上评测，输入模式受限时由同一指标内其余提示替换，因此这些列呈现诊断信息，配对的全套件名次需要完整评测确认。子集较小时高分可能出现天花板饱和，低分也可能受子集构成影响。原文只报告跨聚合方式稳定的前 2 位与后 2 位集合，集合内部顺序保持报告克制；维度层面 LTX-Video 2.3 领先音频与音频文本维度，MagiHuman 领先视频与视频文本维度，NAVA 领先音视频维度，Ovi 领先音视频文本维度。

架构与数据解释保持待检验假设定位。LTX-Video 2.3 的非对称流与交叉注意力、MagiHuman 的单流 Transformer 结构、NAVA 的长尾声音限制、Ovi 的匹配扩散塔，分别与不同维度的强弱同时出现，专有系统的数据与架构保持不可见，开源系统之间同时改变训练数据、接口与生成设置。共现关系保持假设定位，因果结论需要额外证据；可复现的说法是这些关联提示后续应优先检查声音覆盖、跨模态绑定、主体保持与密集约束执行，再用同一冻结路线复测。

#### 复现前提与工程选型

复现需要同时拿到冻结提示、问题、路线、门控、分数映射、回退策略、逐决策追踪与运行清单。原文把提示、问题、模型版本、模态输入、门控、分数映射与回退一起版本化，追踪保留前提状态、条件关系判断、问题、证据、门控、覆盖、回退与联合分数。每个生成器对每条提示产生一条原生长度输出并直接评测原生长度，保留同一语义请求；清单记录序列化方式、版本、推理设置、可用时的随机种子、输出路径与媒体校验和。

正文指向补充材料的内容由补充材料提供完整细节。完整问题与路线、专用工具的精确版本、帧与音频采样设置、前置条件、门控与分数映射，以及标注分布、自助区间、逐指标一致性、精确子集大小与提示身份，都在补充材料或清单中报告。专用工具因自身前置条件受限时，证据标记为缺失并进入已声明回退流程；随机种子受限时同样标记缺失并说明敏感性，经验值保持空缺。冻结信息齐备构成同一数值复现的前提，评测思想复现可以在信息逐步补齐过程中推进。

工程使用时先看逐指标轮廓与失败码，再看维度汇总，最后才看宏平均。若前提失败占主导，应优先修提示可实现性与生成器覆盖，因为请求内容缺失会直接把联合标签映射为失败；若前提通过但归属、绑定、顺序或时序失败，应优先修跨模态绑定与事件顺序；若专用证据缺失，应先修前置条件与回退，并以门控记录定位环节。这样能把评测代价转化为可定位的生成器改进信息。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长与码率；评测使用各生成器原生长度输出且不做时间重采样，音频指标仅接收音频、视频指标仅接收静音视频，跨模态指标仅接收所需模态。
- **训练与评测数据**：无生成器训练阶段；提示类别来源池为经下载与媒体校验后的 2,529 个 VGGSound 视频与 1,909 个 AudioSet 视频，仅用于导出类别与共现配方；最终 1,328 个提示含 664 个纯文本生成与 664 个文本加图像生成案例。
- **算力与训练耗时**：原文未披露生成器与评测器的推理硬件、耗时与显存；四个开源生成器各完整运行 1,328 个提示且每提示生成一条原生输出，专有系统与 MOVA 运行覆盖二十项指标的平衡兼容子集。
- **核心超参数与配置**：统一基线为 Qwen3-Omni-30B-A3B，高分辨率视觉证据用 Qwen3.5-35B-A3B；冻结路线按指标选择提取器与门控，A、B、C 映射为 100、50、0；温度等采样参数原文未披露，不作推测。
- **推理速度与部署开销**：原文未披露 RTF、TTFA、吞吐与显存；已知成本为每提示一条原生生成输出加冻结评测路线推理，专有子集大小与提示身份见补充材料（本次展示未包含），不能按完整套件成本外推。
- **开源产物与协议状态**：论文正文称发布指标定义、提示、路线、逐决策追踪与逐指标审计结果；本次核查作者代码链接当前不可用（状态 404），故不能确认代码与权重当前可下载，第三方 Sora 2 链接可用仅证明论文提及该链接。
- **附录与补充材料要点**：所给材料未见附录；正文指向补充材料包含完整问题与路线、精确子集大小、标注统计与自助区间等细节，本次展示未提供其正文。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.24081v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：路由消融中 HAVABench 在开发集 0.750 对基线 0.417、内验 0.700 对 0.550 均胜出，但审计一致仅 43/80。

- 核心优势：冻结 20 指标定义与模态隔离前提门控，并构建 664 个 T2V 与 664 个 TI2V 共 1328 个提示。

- 核心优势：完整套件宏平均 MagiHuman 50.9 领先 LTX-Video 2.3 的 40.5，同时 AV2 等指标上多模型低分暴露短板。

- 主要短板：冻结审计仅 80 项且逐指标 0/4 至 4/4，不足 3/4 仅作诊断，未见生成器外部验证仍开放。

- 主要短板：未报告 MOS 人工听测，DNSMOS 与 NISQA 仅作代理门控而未与人工听感做一致性对比。

- 主要短板：数值阈值、单位与相等处理在可见正文未披露，工具版本与采样设置依赖未附补充材料。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-ember-1.1

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
