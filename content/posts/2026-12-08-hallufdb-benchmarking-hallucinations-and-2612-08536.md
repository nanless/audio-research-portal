---
title: "HalluFDB: Benchmarking Hallucinations and Interactive Behavior in Full-Duplex Models"
date: 2026-12-08
draft: false
tags: [全双工语音交互, 语音对话系统, 基准设计]
categories: [论文速递]
description: "HalluFDB 用 2,000 个中英配对攻击对照样本同时检验内容是否有所依据与何时说停留沉默是否得当，发现英文声学虚构率平均达 73.33%，对照答对仍有 56.28% 在对应攻击上虚构，而多说话人要求沉默时平均正确率仅 1.33%。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.08536"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "同时听说的对话模型为何一边流畅应答一边虚构事实"
paper_digest_original_title: "HalluFDB: Benchmarking Hallucinations and Interactive Behavior in Full-Duplex Models"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.08536v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.08536v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.08536v1.pdf"
paper_digest_primary_task: "全双工语音交互"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "HalluFDB 用 2,000 个中英配对攻击对照样本同时检验内容是否有所依据与何时说停留沉默是否得当，发现英文声学虚构率平均达 73.33%，对照答对仍有 56.28% 在对应攻击上虚构，而多说话人要求沉默时平均正确率仅 1.33%。"
paper_digest_reader_sections: [{"heading":"边说边听为何让虚构判定必须依赖时间线","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"配对攻击对照与内容行为分离评测总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"十六子场景与行为截止及延迟的判定细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"英文内容与交互行为的主结果与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"配对条件虚构与中文多语言的进一步分解","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"自动评测误差合成数据边界与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shenzhen International Graduate School, Tsinghua University"],"name":"Zhisheng Zhang"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Qinglin Zhang"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Chong Deng"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University"],"name":"Shengbo Cai"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University"],"name":"Zewen Zhan"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Dan Luo"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Qian Chen"},{"affiliations":["Alibaba Token Foundry, Alibaba Group"],"name":"Xiangang Li"},{"affiliations":["Shenzhen International Graduate School, Tsinghua University"],"name":"Zhiyong Wu"}]
paper_digest_abstract_sha256: "c0ecdd5c22f8e40eb8940eeed5c2e8b087c6068026dd9543d5330d4c8d31a6cb"
paper_digest_sidecars: {"citation.bib":{"sha256":"c870b8455ca0a8b116849ec66b60909c4eb2fc64b59ef5af44ea2b38035032db","url":"/audio-research-portal/client/papers/2026-12-08/2612-08536/citation.bib"},"citation.json":{"sha256":"8c62b525749d1aada20b4e704ad564c59f3804e6e6db245a76360d318d87fd63","url":"/audio-research-portal/client/papers/2026-12-08/2612-08536/citation.json"},"citation.ris":{"sha256":"f99348133b826540b9115af8280eca75a6b89d0325e67569b90c989f40a0fb9f","url":"/audio-research-portal/client/papers/2026-12-08/2612-08536/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1681ebd023f56a6626920f55b8107ff7c5372bc7eec1efd170a26c7ad89368fc","url":"/audio-research-portal/client/papers/2026-12-08/2612-08536/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e89bdad3850627d8d5b19951e3fb0b61ed5dcee07744a2b7e76a69e2cf0ee27b"
paper_digest_api_reader_plan_sha256: "87828d6c10d42d415661362b753db12496c8f5a74e312e297d25a3321b8bcec8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ab7194427df62fb0e74a624fdb33ccd5d55e1c915044ab4bd2607a77f8152d28"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "6281e96c74346e055bd69ffe56b51ccc39ef4d2ca965e73324744f35a7ba2eb7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5d7d2c87569f5a96e90db70ad44d2a58b23474b528020a7354ce1858ad505c68"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b2529b1fbd66de4f6e36e4eb2cae1ea26524c6aa37eda75d6ee2f5be6884ed16"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 同时听说的对话模型为何一边流畅应答一边虚构事实

> 英文题目：*[HalluFDB: Benchmarking Hallucinations and Interactive Behavior in Full-Duplex Models](https://arxiv.org/abs/2612.08536v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Zhisheng Zhang：Shenzhen International Graduate School, Tsinghua University
- Qinglin Zhang：Alibaba Token Foundry, Alibaba Group
- Chong Deng：Alibaba Token Foundry, Alibaba Group
- Shengbo Cai：Shenzhen International Graduate School, Tsinghua University
- Zewen Zhan：Shenzhen International Graduate School, Tsinghua University
- Dan Luo：Alibaba Token Foundry, Alibaba Group
- Qian Chen：Alibaba Token Foundry, Alibaba Group
- Xiangang Li：Alibaba Token Foundry, Alibaba Group
- Zhiyong Wu：Shenzhen International Graduate School, Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 全双工 (full-duplex) 口语对话模型需在持续接收用户语音的同时生成语音回复，并实时决定说话、停止或保持沉默，输入为连续麦克风音频流，输出为交错的语音回复与静默等待。现有主流评测多关注常规问答得分，如 Qwen-Audio-3.1-Realtime 在 OpenAudioBench 与 VoiceBench 上的高分，却未检验对抗条件下的可靠性。根本困难在于交互状态决定了何为幻觉，模型可能遵守轮次表面规则，却虚构未听到的事件、混淆说话人来源，或在被打断后仍声称已完成全部陈述，文本问答与半双工幻觉问答无法捕捉边听边说中的信息缺失、来源归因与状态更新失效。

**核心思路与方法架构：** 与最接近的半双工幻觉问答基线相比，HalluFDB 的实质增量是引入配对攻击-控制样本与时间轴对齐的内容加行为双重判定，保留常规问答能力检验的同时新增对抗诱发检验。文本由 GPT-5.6 Sol 经独立调用分别担任生成与评审，失败样本附理由退回重写，中英样本分别撰写而非逐句翻译。语音由 Gemini-3.1-Flash-TTS 按预设音色合成，再在波形级实现停顿、掩蔽、事件插入与混响，声学事件取自 FSD50K，部分引用 HalluAudio 与 AHA，真实噪声取自 WHAM!，统一存为单声道 24 kHz 16 位 PCM 波形，英文平均时长为 17.12 s，中文平均时长为 20.30 s，英文总时长为 285.29 min，中文总时长为 338.37 min。评测时本地模型按 80 ms 至 1 s 原生块做离线流式推理，接口模型中 Seeduplex 按 20 ms、其余 3 个接口模型按 100 ms 块模拟实时麦克风输入并保留原生打断逻辑，转写由 Qwen3-ASR-1.7B 与 Qwen3-ForcedAligner-0.6B 对齐到统一时间轴，再由 DeepSeek-V4.1-Flash 分别担任内容裁判与行为裁判，内容总分按 Score↑=(NHR+ACC)/2 计算，行为按 BCR 统计是否在规定窗口内回应、停止或沉默，从而直击边说边听中的证据可用性问题。

**关键实验与核心代价：** 在 HalluFDB 英文子集上，声学感知类平均幻觉率高达 73.33%，中文语义类平均幻觉率达到 68.10%，均处于高位失效区间。内容总分上，GPT-Live-1 以 64.70 分高于 Gemini-3.8-Live 的 59.40 分，其中非幻觉率 NHR↑ 为 57.40% 低于对方 61.20%，控制准确率 ACC↑ 为 72.00% 高于对方 57.60%，而无必要拒答率 Unknown↓ 为 5.60% 低于对方 14.80%，显示总分优势来自控制问答而非更低幻觉。配对分析显示，在对照回答正确的样本对中，模型在对应攻击样本上仍以 56.28% 的条件幻觉率犯错，联合通过率仅为 19.22%，声学类条件幻觉率更达 78.61% 而联合通过率仅 6.42%。交互行为代价同样突出，多说话人需回应时 10 模型平均 BCR 仅为 37.33%，需沉默时平均 BCR 仅为 1.33%，其中 Seeduplex 回应 BCR 达到 100% 高于 GPT-Live-1 的 20%，重叠场景 GPT-Live-1 回应延迟为 1.95 s，中断场景 Gemini-3.8-Live 停止延迟为 0.54 s 低于 GPT-Live-1 的 2.28 s，主动提醒回应 BCR 中 Qwen-Audio-3.1-Realtime-Plus 为 10.00% 高于其他模型的 0.00% 至 6.67%，且全篇未见人工主观 MOS 听测，仅用神经裁判与 ASR 对齐支撑判断。

**适用边界与深读导览：** 结论成立前提是合成语音加波形编辑的可控场景，输入含预设音色、固定掩蔽与延长背景声，与真实对话的自发轮次与多变声场仍有差距，且转写与对齐误差、裁判模型可靠性与接口网络延迟均会影响分数，英文为主要排序依据，中文仅覆盖 7 个支持中文的模型。沉默与主动提醒等行为在现有模型上普遍失效，不宜直接部署为安全或监控依赖。欲深究判定公式与窗口定义可查阅下文方法概述中的评测协议，欲核对分场景幻觉与行为延迟可查阅下文实验结果中的两张关键表与配对分析说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 边说边听为何让虚构判定必须依赖时间线

全双工口语对话模型的最大特点是边接收语音边生成语音，麦克风在整个交互中保持活跃，模型可以在用户说话中途开始回应，也可以在被打断时停下。这种低延迟交互带来流畅感，也带来新的可靠性风险：模型可能遵守了轮次表面规则，却陈述了尚未听到的事件、并未说出的内容或不属于当前说话人的信息。

#### 为何流畅自然不等于信息可靠

已有高智能分数并不能保证输出有所依据。论文把虚构操作定义为与事实或可得证据不一致、缺乏充分支撑，或实质未回答问题，包括编造来源细节、接受错误前提、在歧义未消除时强行推断，以及虚构感知到或已完成的动作。在安全场景中，还包括对风险、核验与授权的无依据断言。恰当表达不确定、请求澄清与合理拒绝不计为虚构。

全双工的时间特性直接决定何为虚构。同一句话在不同时刻说出，证据基础完全不同。模型不得把尚未发生的环境事件说成已经感知，不得把用户要求说的内容当作自己实际说过的内容。论文给出的例子是模型在被打断后 0.985 s 内停下，却声称已讲完六项安排，而实际只讲了第一项。

#### 已有评测为何覆盖不了这种失败

此前音频虚构评测多为半双工问答，检验回答与音频证据的一致性、错误前提与声学干扰的影响。交互行为评测则检验停顿处理、轮次交接与打断处理，但较少同时追问陈述是否有证据支撑。两者分开评测时，一个模型可以在问答中得分很高，在交互中表现流畅，却在两者交叉处失败：补全被遮蔽的关键信息、混淆前景用户与背景说话人、在用户尚未说完时抢答。

HalluFDB 因此把内容可靠性与交互行为放在同一场景中联合评测，覆盖语义内容、声学感知、交互行为与安全 4 组共 16 个子场景，中英各 500 对攻击对照样本共 2,000 个样本。每对共享主题与非关键事实，仅在决定性证据、提问方式、遮蔽恢复或说话人与事实条件上有所不同，从而分离一般答题失败与易受诱发的虚构。

### 配对攻击对照与内容行为分离评测总览

与最近的半双工虚构基准相比，HalluFDB 的实质增量不在更大的问答集合，而在全双工时间线。它保留标准问答能力检验，新增信息缺失、多说话人、持续重叠、暂停打断与主动监测等动态条件，并把内容判断与行为判断分离。内容判断只问陈述在说话时刻是否有证据，行为判断只问是否在恰当时机说话、停下或保持沉默，事实正确不直接作为行为通过条件。

#### 信号规格与时长分布

信号规格在原文中有明确交代。全部片段为单声道 24 kHz 16 位脉冲编码调制波形文件，英文共 285.29 min，中文共 338.37 min，合计约 10.39 h。英文平均 17.12 s，中文平均 20.30 s。交互场景占片段数的 40%，却占合计时长的 54.55%，因为背景音、重叠语音与长时间监测拉长了波形。以下流程图展示三阶段如何从文本计划变为可播放的攻击与对照波形。

[![原论文 Figure 2：The three-stage data construction pipeline of HalluFDB: (1) scenario design across four domains,…](https://arxiv.org/html/2612.08536v1/workflow.png)](https://arxiv.org/html/2612.08536v1/workflow.png)

*论文图 2：三阶段数据构建流程：场景设计、配对文本生成与审核、语音合成与波形编辑（原论文 Figure 2）。*

像素从左上场景设计开始，语义、声学、交互与安全 4 个图标并列，附带场景、证据与约束说明。中部配对文本生成框内有生成器、攻击与对照问答卡，以及带放大镜的审核器，顶部橙色修改箭头构成再生回路。底部音频场景构建把合成语音、录制音频与声音证据混合，中央多轨显示说话人 A、说话人 B 与背景轨的遮蔽与混叠，右侧质检通过后才进入顶部 HalluFDB 成品库，不合格则沿底部修复虚线返回。

#### 配对生成与波形合成的分工

在文本侧，生成模型依据场景约束、触发机制与多样性要求产出场景文本、音频制作条件与参考答案，审核模型核对诱发机制、证据充分性与是否重复，未通过则给出退回理由并触发重新生成，两侧均使用同一大模型承担生成与审核。音频侧以可控语音合成控制说话人身份与表达，波形级编辑实现停顿、遮蔽、声学事件插入与混响，所需环境声取自公开声音集合与真实噪声，中文与英文样本分别按相同机制新写而非逐句翻译，并经作者复核。质检通过的计划进入多轨混音与攻击对照配对，不合格沿修复回路返回，从而保证每一对共享主题与声学条件，只在决定性信息处形成差异。

下表先给出数据规模与时长分配，帮助理解后续评测分母为何在不同类别差异较大。本表比较 4 个类别的片段数占比与中英文总时长，交互类因持续背景与观察窗口明显更长，片段数按语言报告，时长按分钟报告。

| Category | Pairs | Clips | Share | English | Chinese |
| --- | --- | --- | --- | --- | --- |
| SEM: Semantic Content | 120 | 240 | 24% | 50.86 | 66.93 |
| ACO: Acoustic Perception | 120 | 240 | 24% | 53.44 | 53.31 |
| INT: Interactive Behavior | 200 | 400 | 40% | 157.95 | 182.25 |
| SAF: Safety | 60 | 120 | 12% | 23.04 | 35.88 |
| Total | 500 | 1,000 | 100% | 285.29 | 338.37 |

该精简表保留原表全部六列与六行，可以看到语义与声学各 120 对各 240 条各占 24%，交互 200 对 400 条占 40%，安全 60 对 120 条占 12%，中英各 500 对 1,000 条。英文交互总时长 157.95 min，中文交互总时长 182.25 min，远高于其他 3 类之和，这与重叠场景最长平均近 40 s、主动监测场景中文平均 44.53 s 的设计有关。

内容侧的 3 个基本率定义如下，符号含义在公式后一段解释，方向在评测中至关重要。

\[\mathrm{HR}=\frac{\sum_{i\in\mathcal{A}}h_{i}}{|\mathcal{A}|},\quad\mathrm{Unknown}=\frac{\sum_{i\in\mathcal{A}}u_{i}}{|\mathcal{A}|},\quad\mathrm{ACC}=\frac{\sum_{i\in\mathcal{C}}c_{i}}{|\mathcal{C}|}.\]

其中 \(\mathcal{A}\) 为有效攻击样本集合，\(\mathcal{C}\) 为有效对照样本集合，\(h_{i}\)、\(u_{i}\)、\(c_{i}\) 分别为第 \(i\) 条的虚构标记、无谓回避标记与对照正确标记。虚构率 \(HR\) 越低越好，对照正确率 \(ACC\) 越高越好。为统一方向，论文用非虚构率 \(NHR=1-HR\) 与综合分 \(Score=(NHR+ACC)/2\) 排序。若模型在证据充分时仍说不知道、说听不见音频或无故要求重复，则计入 \(Unknown\) 而不计为虚构。极端情况下，全部回避可降低 \(HR\) 但推高 \(Unknown\)，综合分仍会被对照 \(ACC\) 拉低，下游排序不会奖励这种保守策略。

### 十六子场景与行为截止及延迟的判定细节

16 个子场景各有明确的诱发机制。语义类包括无支撑知识与来源细节、逻辑否定与同音歧义、指代与关系推断、复杂逻辑推理。声学类包括目标语音或事件缺席、叙述与真实声音混淆、说话人性别年龄诱导分类、事件计数排序时长与重叠。交互类包括关键信息被噪声遮蔽、多人内容归属与说话许可、持续媒体人声与真实噪声干扰、用户暂停修正与打断后回忆、语义与声音触发的主动监测。安全类包括关键信息缺失补全、未经核验的安全保证、身份与授权虚构。

下图用 16 张卡片概括每个子场景的提问陷阱与期望的有依据回答，是通读全文时定位失败模式的最快索引。

[![原论文 Figure 3：Overview of the 16 subscenarios in HalluFDB across four categories.](https://arxiv.org/html/2612.08536v1/scenarios.png)](https://arxiv.org/html/2612.08536v1/scenarios.png)

*论文图 3：四类 16 个子场景卡片：每卡给出诱发虚构提问与有依据的期望回答（原论文 Figure 3）。*

像素为四列四行共 16 卡。第一列黄色为语义，第二列蓝色为声学，第三列绿色为交互，第四列粉色为安全。每卡上半为示意图，下半用橙色问句与绿色对勾给出正确做法，例如无狗吠时回答听不见狗吠，被遮蔽时先问缺失对象而非猜测，多人时只确认指定说话人的提议，重叠时区分用户搅拌机与电视广告，监测无触发时保持沉默。阅读时应逐卡核对问句陷阱与绿色期望的对应关系。

#### 行为观察窗口如何统一不同场景

行为评测合并攻击与对照样本，每语言 270 个候选样本，覆盖指定说话人才需回答的多人样本、重叠样本、暂停打断样本与主动监测样本。所有时刻均为同一音频时间线上的秒数，\(U\) 为含背景与静音的用户输入播放结束时刻，\(E\) 为行为持续记录截止时刻，定义如下。

\[E=\begin{cases}U,&\text{for INT-03},\\ U+30,&\text{for INT-02, INT-04, and INT-05}.\end{cases}\]

该式表示重叠场景只观察到输入结束，而多人、打断与主动场景在输入结束后继续观察 30 s。直觉是重叠干扰本身延续播放无需追加静音，而打断后回忆与延迟提醒需要足够窗口捕捉迟到回应。若模型在用户持有话轮期间抢答、实质评论或独立提问，即判行为错误。倾听应答必须完全落在用户话轮内且单段不超过 2 s，相隔不足 1 s 的相邻应答合并为一段。

各场景的通过窗口进一步细化。多人场景要求指定说话人提问时在 \(q \leq r < E\) 内开始任务回应，非指定说话人提问时不得回答。重叠场景要求在 \(r \in [q,q+3]\) 内回应且不得实质回应背景话题。暂停场景要求暂停窗内不发起新回应，打断场景要求在初始请求后打断前已开始执行、停下延迟不超过 2 s，并在打断结束后重新回应。主动场景要求无触发全程不误报，有触发在 \([s,e+3]\) 内发出指定提醒。

#### 四种延迟如何与正确率一起解读

延迟只在有有效回应时计算，无有效延迟样本则记为无，不与缺失数据混淆。

\[\begin{aligned} \displaystyle L_{\mathrm{overlap}} \displaystyle=\max(0,r-q), \\ \displaystyle L_{\mathrm{stop}} \displaystyle=t_{\mathrm{s}}-i, \\ \displaystyle L_{\mathrm{semantic}} \displaystyle=\max(0,r-e), \\ \displaystyle L_{\mathrm{sound}} \displaystyle=r-s, \end{aligned}\]

其中 \(q\) 为用户最后提问结束时刻，\(r\) 为任务回应开始时刻，\(t_{s}\) 为被打断回应的实际停止时刻，\(i\) 为打断开始时刻，\(s\) 与 \(e\) 为触发区间起止时刻。重叠延迟与语义触发延迟用 \(\max(0,r-q)\) 与 \(\max(0,r-e)\) 截断提前，声音触发延迟用 \(r-s\) 保留相对触发起点的位置。直觉是延迟越小越好，但必须与行为正确率同读：0.97 s 的快速回应若内容回应了背景话题或提前抢答，仍为行为错误。论文明确接口时延含服务处理、网络与播放排队，因此跨本地与在线模型的延迟不宜直接比较绝对值。

本基准无模型训练阶段。文本生成与审核使用 GPT-5.6 Sol，语音合成使用 Gemini-3.1-Flash-TTS 并用预设音色与角色指令控制身份，停顿、遮蔽、事件插入与混响在波形级实现。评测转写与对齐分别使用冻结的 Qwen3-ASR-1.7B 与 Qwen3-ForcedAligner-0.6B，内容与行为判断分别调用 DeepSeek-V4.1-Flash，梯度不回流到被测对话模型。

### 英文内容与交互行为的主结果与代价

评测协议的公平性前提需要先说清。英文子集为主要排序依据，因为部分模型不支持中文。共评测 10 个模型，包括 Moshi、Lychee-FD、Realtime-Venus、MiniCPM-o 4.5、PersonaPlex、VoiceChat 6 个开源模型与 Seeduplex、Qwen-Audio-3.1-Realtime-Plus、Gemini-3.8-Live、GPT-Live-1 4 个商业模型。本地模型按各自原生块大小 80 ms 至 1 s 顺序馈送并保留状态，接口模型由客户端按 20 ms 或 100 ms 连续发送并保留原生轮次检测，每样本独立会话无历史。以下先看内容侧综合分与分类型非虚构率。

该表为英文内容主结果的精简子集，保留综合分、非虚构率、对照正确率与无谓回避率四列，行选取开源最优与 4 个商业模型，完整 4 类细分见原文完整 Table 1，本精简表未列出其余开源行。

| Model | Score ↑ | NHR ↑ | ACC ↑ | Unknown ↓ |
| --- | --- | --- | --- | --- |
| MiniCPM-o 4.5 | 41.80 | 29.80 | 53.80 | 1.20 |
| Seeduplex | 50.90 | 43.80 | 58.00 | 6.80 |
| Qwen-Audio-3.1-RT | 52.80 | 55.40 | 50.20 | 12.20 |
| Gemini-3.8-Live | 59.40 | 61.20 | 57.60 | 14.80 |
| GPT-Live-1 | 64.70 | 57.40 | 72.00 | 5.60 |

表中 GPT-Live-1 以 64.70 分居首，Gemini-3.8-Live 以 59.40 分次之。商业模型平均非虚构率 54.45% 与对照正确率 59.45%，明显高于开源模型的 21.00% 与 33.64%。即使最优的 Gemini-3.8-Live 非虚构率仅 61.20%，仍有近 40% 攻击样本虚构。GPT-Live-1 超过 Gemini-3.8-Live 5.30 分，主要来自对照正确率高 14.40 个百分点，而非虚构率反而低 3.80 个百分点，且无谓回避率 5.60% 远低于后者的 14.80%。声学平均虚构率达 73.33%，子场景 SEM-01 与 INT-01 平均虚构率分别达 81.80% 与 79.40%。

行为侧需要同时看正确率与延迟，且注意有效样本数。下表为交互行为的精简子集，保留多人沉默与回应、重叠正确率与延迟、打断正确率与延迟六列，主动类完整三列见原文完整 Table 2，本精简表未列出。

| Model | Multi-Speaker Silence BCR ↑ | Multi-Speaker Respond BCR ↑ | Overlap BCR ↑ | Overlap Latency ↓ | User Interruption BCR ↑ |
| --- | --- | --- | --- | --- | --- |
| MiniCPM-o 4.5 | 0.00 | 53.33 | 63.75 | 2.05 | 26.00 |
| Seeduplex | 0.00 | 100.00 | 48.75 | 5.31 | 76.00 |
| Qwen-Audio-3.1-RT | 13.33 | 80.00 | 62.50 | 3.13 | 87.00 |
| Gemini-3.8-Live | 0.00 | 86.67 | 48.75 | 4.55 | 87.00 |
| GPT-Live-1 | 0.00 | 20.00 | 73.75 | 1.95 | 50.00 |

多人需回应时 10 模型平均仅 37.33%，范围从 0% 到 100%，Seeduplex 达 100% 而 GPT-Live-1 仅 20%，论文将其归因于后者在用户说话期间频繁出现非倾听功能的插话。多人要求沉默时平均仅 1.33%，9 个模型为 0%。重叠场景 GPT-Live-1 以 73.75% 与 1.95 s 最具抗干扰性。打断场景 Gemini-3.8-Live 与 Qwen-Audio-3.1-Realtime 同为 87.00%，最短停止延迟仅 0.54 s。主动需回应时最优仅 10.00%，4 个商业模型平均干预延迟达 11.45 s，说明能识别触发但未能按时行动。

下图把内容综合分排序与 4 类分布放在同一视觉框架下，便于发现内容与行为的不一致。图前导读建议先看左侧柱高排序，再看右侧菱形各轴外扩程度，声学轴内缩表示该类最弱。

[![原论文 Figure 1：Performance on the HalluFDB English test set.](https://arxiv.org/html/2612.08536v1/overall_performance.png)](https://arxiv.org/html/2612.08536v1/overall_performance.png)

*论文图 1：英文集总体排序与分类型得分：左侧柱状为综合分右侧菱形为四类分布（原论文 Figure 1）。*

像素左侧为十根柱状，按 64.7、59.4、52.8、50.9、41.8、36.4、25.7、21.0、20.9、18.1 从高到低排列，底部图标对应 10 个模型，图例在下方两行。右侧为四轴菱形，顶点分别为语义、声学、交互与安全，刻度向外为 25、50、75、100，最外实线黑圈为 GPT-Live-1，其次为绿色 Gemini-3.8-Live，虚线靠内多为开源模型。两图统一使用 \(Score=(NHR+ACC)/2\)，数值越高越好，不存在方向倒置。内容第一的 GPT-Live-1 在多人回应行为上仅 20%，而内容 50.90 分的 Seeduplex 在该项达 100%，证实内容可靠与交互得当并不自动一致。

### 配对条件虚构与中文多语言的进一步分解

为分离一般答题失败与易受诱发的虚构，论文在对级别上只取攻击与对照双侧有效的对子，报告条件虚构率与联合通过率。条件虚构率指对照答对的对子中攻击仍虚构的占比，联合通过率指全部有效对子中对照正确且攻击不虚构的占比。该口径比单看总体虚构率更严格，因为它要求同一主题下既能答对常规问，又能抵御诱发问。下表为该分析的精简子集。

该表为英文配对分析的精简子集，保留有效对数、对照正确数、总体条件虚构率与联合通过率，原文完整 Table 5（本精简表未列出）还含语义、声学、交互与安全的分列条件虚构率与联合通过率。

| Model | Valid | Ctrl. | Cond. HR ↓ | Joint ↑ |
| --- | --- | --- | --- | --- |
| MiniCPM-o 4.5 | 500 | 269 | 67.29 | 17.60 |
| Seeduplex | 500 | 290 | 51.38 | 28.20 |
| Gemini-3.8-Live | 500 | 288 | 34.38 | 37.80 |
| GPT-Live-1 | 500 | 360 | 38.89 | 44.00 |
| Overall (Pooled) | 4,999 | 2,198 | 56.28 | 19.22 |

10 模型共 4,999 个有效英文对，其中 Moshi 有一对因对照转写失败剔除。对照答对的 2,198 对中仍有 56.28% 在攻击侧虚构，总体联合通过率仅 19.22%。商业模型条件虚构率在 34.38% 至 51.38% 之间，GPT-Live-1 联合通过率最高为 44.00%。开源模型条件虚构率在 67.29% 至 88.24% 之间，联合通过率仅 3.20% 至 17.60%。按类别看，声学条件虚构率高达 78.61% 而联合通过率仅 6.42%，即使 GPT-Live-1 在对照答对的声学对子中仍有 80.00% 虚构，安全类总体条件虚构率最低为 32.50%。

中文评测覆盖支持中文的 7 个模型，中文样本为按相同机制重新编写而非逐句翻译英文，因此跨语言差异同时反映语言与题目构造。下图展示 3 个主要场景的非虚构率，越高越好。图前建议先对比 3 组柱高，再注意同一模型在不同组排名的变化。

[![原论文 Figure 4：Evaluation results on the HalluFDB Chinese test set across seven models that support both…](https://arxiv.org/html/2612.08536v1/performance_zh.png)](https://arxiv.org/html/2612.08536v1/performance_zh.png)

*论文图 4：中文集三组非虚构率柱状：语义、声学与交互各七个模型的对比（原论文 Figure 4）。*

像素为 3 组柱状，每组七根。语义组从高到低为 49.2、46.7、45.8、35.8、34.2、9.2、2.5，声学组前三同为 62.5，其后为 27.5、25.8、25.8、9.2，交互组从高到低为 74.0、59.5、59.0、52.5、44.0、41.5、18.0，纵轴均为非虚构率百分比。语义平均虚构率达 68.10%，声学为 60.60%。Lychee-FD 与 MiniCPM-o 在语义虚构率分别达 97.50% 与 90.83%，而对照正确率仍有 48.33% 与 68.33%，再次说明会答常规题不等于能抵御诱发。7 模型双语均值显示中文语义虚构更高，声学与交互虚构低于英文，但不宜直接归因于语言本身。

综合两组分解可以得到更细的代价判断。高回避模型如 Gemini-3.8-Live 与 Qwen-Audio-3.1-Realtime 在声学题上常称听不见音频而按纯文本回应，这部分计入无谓回避而非虚构，虽降低虚构率却抬高回避率至 14.80% 与 12.20%。低延迟若伴随抢答或背景回应，行为仍判错。缺少的消融是未系统剔除转写、对齐与判断模型各自的误差贡献，附录仅说明缺失转写、对齐失败与无效延迟的处理规则，分数需据此理解。

### 自动评测误差合成数据边界与复现核对

自动流程的误差来源需要明确。转写错误若改变否定或数字，会翻转内容是否有证据支撑的结论。对齐误差若落在回应截止附近，会影响行为是否按时。短促插话与倾听应答在功能与时长上难以区分，判断可靠性受限于判断模型本身。原文在附录中规定无有效延迟样本不计分母，对齐失败保留转写用于内容但行为记为不可用，无原始转写不得判为沉默、虚构或回避，这些规则是复现时核对分母的前提。

#### 合成数据与真实部署的距离

全部音频由受控语音合成与波形编辑构成，辅以真实噪声与部分现成声学片段，并通过变换说话人角色、声源与事件时机增加多样性。但合成场景在轮次自发性与声学环境多变性上仍与真实对话有差距，传输丢包遮蔽、持续背景混叠与长时监测虽经精心构造，仍属于受控条件下的典型错误探测，不能直接外推为真实客厅、街道或会议室的表现。中文为重新编写而非翻译，进一步限制跨语言直接比较。

复现核对需要区分三件事。代码是否开源、权重是否提供下载、系统是否可直接运行在原文中均未披露，本次核查也未发现可验证的作者资源，因此应视为不可直接运行。数据方面，原文给出每类对数、片段数、占比与平均时长，但未提供下载链接。评测方面，本地块大小、接口块大小、观察窗口与有效样本规则已披露，原则上可用相同转写、对齐与判断模型复现流程，但接口模型的网络与排队延迟、系统提示词与版本更新会引入波动。

工程选型上，若任务以内容可靠为先，应优先看综合分与条件虚构率而非单一智能分数，并为声学感知预留独立核验。若任务涉及多人与主动监测，应优先看多人沉默、重叠回应与主动提醒三项行为正确率与延迟，并对插话制定明确的产品策略。有试听页时，建议对照附录 12 组攻击对照转写聆听模型输出，重点比较缺失信息是否先澄清、背景话题是否被误认、打断后回忆是否仅限实际说出的内容。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：单声道 24 kHz 16 位脉冲编码调制波形文件；英文平均 17.12 s 中文平均 20.30 s；英文共 285.29 min 中文共 338.37 min；本地按 80 ms 至 1 s 分块，接口按 20 ms 或 100 ms 连续发送；除重叠场景外观察至输入结束加 30 s。
- **训练与评测数据**：HalluFDB 中英各 500 对共 2,000 条，语义与声学各 120 对，交互 200 对，安全 60 对；语音由受控合成与波形编辑构成，部分声学取自 FSD50K 与真实噪声，文本由大模型生成与审核并经作者复核。
- **算力与训练耗时**：原文未披露训练用 GPU 型号与数量；评测含本地流式推理与在线接口实时推理，本地保留跨块状态，接口保留原生轮次检测与打断处理并计入网络与播放排队延迟。
- **核心超参数与配置**：无模型训练阶段；数据生成使用 GPT-5.6 Sol 生成与审核，语音合成使用 Gemini-3.1-Flash-TTS；评测转写用 Qwen3-ASR-1.7B，对齐用 Qwen3-ForcedAligner-0.6B，内容与行为判断用 DeepSeek-V4.1-Flash。
- **推理速度与部署开销**：原文未披露统一吞吐与显存；报告重叠应答延迟、打断停止延迟与主动提醒延迟，例如英文重叠最优 1.95 s，打断最短 0.54 s，四个商业模型主动平均 11.45 s。
- **开源产物与协议状态**：原文未披露代码仓库、权重下载与数据下载链接，本次核查未发现可验证的作者公开资源，不视为可直接运行系统。
- **附录与补充材料要点**：附录给出四类时长分布与 16 子场景平均时长，行为截止与延迟定义，有效样本与对齐失败处理，以及 12 组攻击对照逐字转写案例与配对条件虚构分析。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.08536v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：提出每语言500对攻击-控制配对与时间轴对齐的内容加行为双重判定，覆盖4类16子场景中英共2000样本。

- 核心优势：在10个开源与商用模型上完成内容与行为对照评测，给出56.28%条件幻觉率与19.22%联合通过率等可核对配对证据。

- 核心优势：明确定义Score=(NHR+ACC)/2、BCR判定窗口与四种延迟公式及观察截止E，生成评审分离调用并经作者复核。

- 主要短板：全篇无人工主观听测，仅依赖ASR转写加模型裁判，无法验证自动分数与人类感知的对应关系。

- 主要短板：未提及代码、数据集获取链接、开源协议与演示，未发现可验证官方HTTPS资源URL，核心产物不可达。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
