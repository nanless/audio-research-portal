---
title: "Speak for Me: Giving LLMs the Situational Awareness to Participate in a Meeting"
date: 2026-12-07
draft: false
description: "在线会议委托中提示词代理在半数以上机会沉默，CAPA 以感知行动再校准循环维护显式会议状态，将沉默率从 51.4% 降至 2.5% 并把宽松召回从 26.1% 翻倍至 52.2% 且幻觉保持 0.6% ，代价是未授信尝试升至 45.3% 与偏题小幅上升及单决策约 21 秒与 0.11 美元的延迟成本。"
tags: ["评测协议", "人类参与评测", "语音对话系统", "轮次切换"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "会议委托中何时发言：显式状态终结沉默式缺席"
paper_digest_original_title: "Speak for Me: Giving LLMs the Situational Awareness to Participate in a Meeting"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1377"
paper_digest_workbench_source_sha256: "c49cf5959a52214b7af46f1160a03680318d302aca0ab6cacd74589dd375a5c2"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1377/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1377.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音对话系统"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在线会议委托中提示词代理在半数以上机会沉默，CAPA 以感知行动再校准循环维护显式会议状态，将沉默率从 51.4% 降至 2.5% 并把宽松召回从 26.1% 翻倍至 52.2% 且幻觉保持 0.6% ，代价是未授信尝试升至 45.3% 与偏题小幅上升及单决策约 21 秒与 0.11 美元的延迟成本。"
paper_digest_reader_sections: [{"heading":"缺席者代理为何总在该说话时保持沉默","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"感知行动再校准循环如何维持可查的会议状态","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双层决策与双评审如何分离状态误读与行动失误","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"137 个会议上沉默率与内容保真如何同时变化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"提前或对齐的介入为何指向抢话决策瓶颈","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"会议状态决定阈值而再校准优化内容选择","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"跨语料与主干可移植的边界与部署代价","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Göttingen, Germany"],"name":"Muneeb Khan"},{"affiliations":["University of Göttingen, Germany"],"name":"Frederic Kirstein"},{"affiliations":["University of Göttingen, Germany"],"name":"Terry Ruas"},{"affiliations":["University of Göttingen, Germany"],"name":"Bela Gipp"}]
paper_digest_abstract_sha256: "7c84d21220a529cc6cc96eaf81e8a9625fd0dfc7189949b9f3105261735c628a"
paper_digest_sidecars: {"citation.bib":{"sha256":"16db28346f8d254ff008fd9900ba83f6be151fa57cad0d30043d36f5813e3a77","url":"/audio-research-portal/client/papers/2026-12-07/conference-56d33adbd909310f5fa27f78/citation.bib"},"citation.json":{"sha256":"fe3e3c66fff30dc15ebacf09586cc594969b1dbd6e2556901b3dbeb81a351fd7","url":"/audio-research-portal/client/papers/2026-12-07/conference-56d33adbd909310f5fa27f78/citation.json"},"citation.ris":{"sha256":"b670882812fe5e07c0ca0149a0ba3df6d75b926030d9dd9627c885fdac0757cb","url":"/audio-research-portal/client/papers/2026-12-07/conference-56d33adbd909310f5fa27f78/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fd671743747448678098bae975720a75500f4c36fda770972401b5b6f8a46a98","url":"/audio-research-portal/client/papers/2026-12-07/conference-56d33adbd909310f5fa27f78/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1377"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1377"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1377"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1377/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1377.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "bebc14be150db89a52aa5974557f379446471fd516d57f16034aee9f21249f2d"
paper_digest_api_reader_plan_sha256: "22e47de38ec7f7c216bd156a1acf0ff1ecff46f874b3091561b30bde1a917a21"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f7ec2c9d958a2d331fcbe670fdd7477eb3691c89dfa1f2bef81314c4d231613a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "220fc36ba9d92d372d5f2dafbc07bc9cf2e2f786d5e5218b44993c553b2254f4"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4aa82a108d9e5792ab0ce05970749b6ebdf2662ba4479cda2805039a66ff8c6a"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1db585af542270bb984d5f607f0d3816fd37fdd998d9a3ccd38d99ff6ca8ff52"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.human-evaluation","label":"人类参与评测"},{"facet":"task","id":"task.speech-dialogue","label":"语音对话系统"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "a9d8ca1a74c49e6c23d231b49518732d3588c098722b6711a46454102ce22095"
paper_digest_publication_view_derivation_sha256: "1d7719f545a6f50a4c52d8fa2e20195b9bff02ca0653287588057e48f152be50"
paper_digest_publication_view_article_sha256: "1b0b13e42f433c6bfc76cdc67ad2acfecf3b8f8ef4145da9fc324fc19795b8d1"
---

# 📄 会议委托中何时发言：显式状态终结沉默式缺席

> 英文题目：*Speak for Me: Giving LLMs the Situational Awareness to Participate in a Meeting*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1377`
> DOI：`10.18653/v1/2026.emnlp-main.1377`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1377/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1377.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [语音对话系统](/audio-research-portal/papers/?concept=task.speech-dialogue)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.3/10 | 技术严谨 7.6/10 | 实验充分 8.2/10 | 清晰度 5.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Muneeb Khan：University of Göttingen, Germany
- Frederic Kirstein：University of Göttingen, Germany
- Terry Ruas：University of Göttingen, Germany
- Bela Gipp：University of Göttingen, Germany

## 📌 核心摘要

**问题与瓶颈：** 在线会议代理需代表缺席参与者 `$u⋆$` 在多方对话中持续判断是否抢占话轮并以其口吻发言，输入为截至当前轮 `$t$` 的说话人话语序列 `$H_t$`，输出为 `$a_t \in \{SILENT, SPEAK\}$`、离散命题 `$z_t$` 与表述 `$y_t$`。纯提示基线在 137 个 AMI 会议上对 51.4% 的有效发言机会保持沉默，仅响应显式点名而错过隐式交接与角色相关机会，并把话题被提及误当命题已覆盖。根因在于缺少对活动主题、决策、开放问题、参与者立场、既有覆盖与话轮归属的结构化追踪，仅加长原始 transcript 窗口无法恢复长程机会识别所需的推理。

**核心思路与方法架构：** 与直接以原始对话历史生成文本的最接近基线相比，增量在于把决策改为基于显式会议状态 `$m_t$` 的感知行动再校准循环，底层语言能力仍由固定权重的大模型承担。沿单条样本追踪，观测到新话轮 `$o_t$` 后 Perceiver（环境解释模块）将 `$m_{t-1}$` 更新为 `$m_t$`，字段覆盖主题、决策、开放问题、立场、覆盖与话轮。Controller 读取 `$m_t$` 与画像 `$p_{u⋆}$` 及简报 `$b_{u⋆}$`，综合候选整理、覆盖评估与话轮打分选择沉默或发言并先承诺 `$z_t$`，再由 Generator 按人物风格生成 `$y_t$`。Predictor 在行动前隐式预测下一轮意图，Environment Judge（环境法官）与 Delegate Judge（代理法官）对照真实延续分别评估预测误差与行动误差，Recalibrator（再校准器）仅用行动后可观测轮次修补 `$m_t$` 并给出未来指引。

**关键实验与核心代价：** 在 137 个 AMI 会议 1,126 个意念单元的固定窗口评测中，k = 5 轮窗口下 CAPA 相对 transcript-only 基线将静默率从 51.4% 降至 2.5%，宽松召回率从 26.1% 升至 52.2%，严格召回率从 10.7% 升至 25.1%，决策 F1 值从 38.1% 升至 63.0%，幻觉率为 0.6%，冗余率为 0.0%。595 个授信匹配中 93.8% 与锚点对齐或提前，中位提前 1.0 轮，介入率从 48.6% 升至 97.5%，说明瓶颈在是否抢轮而非抢轮后时机。机制消融显示去掉 `$m_t$` 与再校准后宽松召回下降 22.4%，决策 F1 下降 24.7%，冗余上升 10.7%。代价是未授信尝试从 22.5% 升至 45.3%，离题率上升约 5.2%，GPT-4o 响应路径平均 21.14 s，其中固定节流约 10.01 s，每决策响应路径成本为 0.1069 美元，完整架构为 0.2090 美元。

**适用边界与深读导览：** 结论依赖 AMI 场景式四人设计会议与因果重放假设，画像与简报均仅用交互段之前信息构建，未验证实时打断、重叠语音与网络延迟下的 floor 竞争。ICSI 10 个会议 47 个幕与多骨干迁移显示趋势保持，但覆盖与克制平衡点随模型变化，需在留存集上校准克制阈值，ICSI 宽松召回 95% 区间宽至 61.1% 到 86.0%。欲复核状态字段定义、决策与双法官评分细节可查阅方法概述和架构与附录 J 模板，欲核对消融与窗口敏感性可查阅实验结果表格及附录 D 与附录 I，人工校准细节见附录 C，时延与成本分解见附录 B.4。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 缺席者代理为何总在该说话时保持沉默

#### 缺席委托的时机难题

在现代组织会议中，持续全员到场越来越难保证，缺席关键干系人时仅靠会后纪要与录像回顾无法在方案被协商敲定时介入。由于缺少相关方的决策可能带来高昂的逆转代价，代理需要在直播对话中代表缺席者发声，在恰当时机提出其立场与主张，而不是只做旁观记录。这种在线委托把是否发言与说什么放在同等重要的位置，每一轮都要求代理判断当前话轮是否属于自己的机会窗口。

代理的条件信息由两部分组成，长期画像记录角色、专长与表达风格，会议简报提炼本次应推动的候选观点与目标。长期画像取自会议前 60% 转录中的独立片段，会议简报只用交互段之前的信息综合目标与既有主张，两者均不接触目标观点单元、提示轮、锚点轮与未来话语。在每一轮，代理只能看到截至当前的话者与话语历史 \(H_t\)，需要在沉默与发言之间二选一，即选择动作 \(a_t\)，一旦选择发言，必须先承诺一个离散语义命题 \(z_t\)，再将其实现为符合人物风格的自然话语 \(y_t\)。

#### 提示词代理的失效与状态缺口

评测围绕缺席者真实提出过的观点单元展开，即其引入的命题级主张、提议或决策相关事实。每个观点单元实例化为一个有界片段，提示轮固定可因果观测的信息边界，锚点轮为当事人实际说出目标想法的真值轮，代理随后在提示轮之后 \(k = 5\) 轮的评价窗口内推进，状态更新只消费因果可达的真值轮。在受控复现中，仅读原文的提示词代理在 51.4% 的有效机会上保持沉默，构成主导失效。当其开口时又呈现两类典型错误，提示策略只对显式点名敏感，错过隐式交接与角色专属机会，内容策略把话题被提及误当作命题已被覆盖，并不可靠地绑定与缺席者的实时关联。

根源在于缺少对立场、未决事项与话轮的显式跟踪，因而无法识别介入窗口，也无法让回应紧扣即时上下文，失误从时机延伸到内容。把输入窗口从 20 轮扩大到 50 轮并不能解决上述问题，更长上下文并未带来推理能力的弥补，多方轮次预期本身是标准语言模型的离散瓶颈。因此委托需要把现行话题、决议、开放问题、参与者立场、既有覆盖与话轮等决策相关变量维持为显式会议状态 \(m_t\)，并用持续同步机制将其与直播对话对齐，而不是在每次决策时重新通读原始记录。

为克服上述表征不足，代理架构需满足六项结构约束，前四项管任务设计，后两项定架构范式。严格因果要求每一轮决策只用截至当前的可观测对话，人物依据要求发言受缺席者专长、目标与简报约束，先承诺后实现要求先选定命题再生成措辞，沉默敏感要求把沉默作为一等动作并对称惩罚错失与打扰。显式状态维持要求把行动相关变量存为可检查字段，状态导向修正要求用后续对话反馈更新状态，以免误解累积为上下文漂移。这种从通读到维护的转变是后文架构的核心动机。

### 感知行动再校准循环如何维持可查的会议状态

与最近的仅原文委托相比，CAPA 系统保留了参与者上下文与固定主干模型的设定，替换的是决策依据，把 50 轮原始窗口替换为结构化会议状态 m_t ，并新增预测与双评审驱动的再校准。长期记忆保存画像，会议记忆保存简报，工作记忆保存动态状态，情景记忆保存既往行动轨迹，四格分工避免冗余拆分与跨生命周期检索。原文未披露音频采样率与声学帧率，系统以文本轮次为基本单位，默认可见前文 N = 20 轮，评测窗 k = 5 轮。

下图展示整体架构的因果走向，左侧离线准备从隔离的前段记录提画像与简报并写入共享记忆，评测用固定窗口片段单独派生且未来锚点与目标对代理不可见。在线部分沿感知更新状态、行动读取记忆选择沉默或发言并先承诺命题再生成话语、再校准利用预测与双评审修补未来状态与指引的顺序展开，请沿箭头注意三处汇合与分支位置。

[![原论文 Figure 1：CAPA architecture. Offline preparation builds participant context in Shared Memory; fixed-window…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bbaa4bd7672f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/bbaa4bd7672f/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：离线准备与在线感知行动再校准循环的架构总览，共享记忆集中画像简报与动态状态（原论文 Figure 1）。*

图中感知器把新观测话轮 o_t 与前一状态 m_t-1 融合为更新后的 m_t ，涵盖当前主题、已定事项、开放问题、参与者立场、既往覆盖与话轮 6 类可查字段。行动侧控制器读取记忆并借助 3 类辅助判断决定是否发言，发言时先确定命题 z_t 再由生成器实现为话语 y_t 。预测器在行动前对下一轮做意图级预报并隐藏，双评审分别对照真实延续检验预报与行动，再校准器据此生成面向下一决策的状态补丁与行动指引，全部更新只消费行动后已观测的轮次。

为防止泄漏，每次会议前 60% 用于构造画像，后 40% 作为交互评测段，简报构造器不观察目标观点单元、提示轮、锚点轮、未来参与者话语与未来贡献。状态更新逐轮消费因果可观测的真实轮次，预测预报不进入行动策略，仅供事后评判，从而把自我纠正从改写输出转向维护状态，所有模块调用均通过模式约束的结构化接口保证可解析。

### 双层决策与双评审如何分离状态误读与行动失误

#### 状态维持与两层行动

共享记忆沿时间尺度与信息来源两个正交轴组织，形成 4 类模式约束存储。长期记忆保存稳定的内部画像，即代理是谁，会话记忆保存稳定的外部简报，即代理此行要做什么，工作记忆保存动态的外部状态 \(m_t\)，即正在发生什么，情景记忆保存动态的内部行动轨迹，即已做过什么。这种划分避免更细切分带来的重复更新周期，也避免更粗聚合在运行时跨混合生命周期过滤，集中存放使人物属性贯穿全程，行动与校准可直接读取状态字段。

感知采用单次模式约束调用以避免随下游消费者数量增加而膨胀的推理开销，也避免多模块各自解读带来的不一致。它把新观测轮 \(o_t\) 与前一状态 \(m_{t-1}\) 映射为增量差异，冷启动时建立宏主题与参与者模型，更新模式下只输出新增或变化，避免复制已有内容。5 个字段分别对应跑题、遗漏机会、重复、人物依据与时机错位等已知失效，离散抽取使行动与校准模块可直接读取与审计，也支持单独消融而不触动其他环节。

#### 预报评审与实例串联

直接由状态与人物上下文生成文本会把战略推理与表面实现混在一起，失去把沉默作为针对具体主张的明确拒绝的机会。为此控制器负责战略决策，生成器负责风格实现。控制器内含六步框架，先做身份映射与话题连续性判断，再做社交恰当性检查与机会相关性评估。3 类辅助分别给候选排序、估计剩余价值与评估话轮适配，显式点名可覆盖冷却约束，排序差距与可行质量门限决定推迟或发言，发言时必须绑定候选标识与知识内容。覆盖评估给出全新、基于他人扩展、聚焦未覆盖部分、重申强调、跳过与简要确认 6 种处理，发言评分综合话题参与度与专长匹配给出进行、推迟或确认提示。

要区分读错状态与选错行动，需要把对未来的预期与对已发生行动的评价分开。预测器基于行动前状态与近期对话做说话人、意图、微话题与话轮效应的意图级预报，隐藏于行动策略之外。环境评审在 \(k\) 轮窗口内比较预报与真实延续，按意图分、话题分与话轮分归类为即时对齐、延迟对齐、仅话题命中、矛盾、新颖或寒暄等类别。代理评审对照同一窗口评价行动的决策恰当性与内容对应，再校准器融合两类结论形成状态补丁与压力、冷却与平衡指引，供下一步决策使用，指引在覆盖不足且不在冷却时鼓励发言，在覆盖已高或处于冷却时鼓励克制。

原文给出的发光二极管例子可串起端到端数据流，第一步观测到群组问灯是否在按键下方，第二步状态读出开放问题、布局未覆盖与用户界面角色适配度最高，第三步控制器选择发言并承诺具体放置命题，第四步生成器以协作口吻实现为自然话语，第五步真人下一轮以几乎相同表述确认并记为严格命中。全部模块使用固定权重，无模型训练阶段，温度除生成器取 \(T = 0.3\) 外均取 \(T = 0.1\)。响应关键路径仅含控制器、3 类辅助与条件生成器，感知每片段运行一次可与发言重叠，预测与评审在话轮后执行，只影响后续决策。

### 137 个会议上沉默率与内容保真如何同时变化

评测在 AMI 场景子集的 137 个会议上进行，共 1,126 个观点单元，每个单元以提示轮定信息边界、以锚点轮定真人实际提出位置，代理在提示后 k = 5 轮内推进并只消费因果可观测的真实轮次。结局分为严格命中、宽松命中、未授信尝试与全程未尝试，指标在会议级宏平均并报告 10,000 次自举的 95% 区间。观点抽取与同命题判断经 150 个单元与 150 个代理目标对的 3 人标注校准，与人工裁决的 Cohen κ = 0.71 一致，基线固定主干、参与者上下文与片段表，仅把状态替换为 50 轮原文窗。

下表为主要对比，行覆盖仅原文代理、增加事后程序记忆的反思式变体与完整的 CAPA 系统相比，列包含严格与宽松召回、未授信率、全程未尝试率、决策 F1 与幻觉率，箭头标出越优方向。反思式变体保留参与者上下文但无显式状态、辅助与状态导向再校准，可检验过程记忆是否足以替代状态，全部数值为会议级宏平均百分比。

| System | Strict recall ↑ | Loose recall ↑ | Uncredited ↓ | Not attempted ↓ | Decision F1 ↑ | Hallucination ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| Transcript-only | 10.7 | 26.1 | 22.5 | 51.4 | 38.1 | 1.5 |
| Reflexion | 10.3 | 24.3 | 26.1 | 49.5 | 47.6 | 0.3 |
| CAPA (ours) | 25.1 | 52.2 | 45.3 | 2.5 | 63.0 | 0.6 |

表中沉默率从 51.4% 降至 2.5% ，下降 48.9 个百分点，宽松召回从 26.1% 升至 52.2% ，提高 26.1 个百分点约翻倍，严格召回从 10.7% 升至 25.1% ，决策 F1 从 38.1 升至 63.0 ，提高 24.9 。反思式变体沉默仍达 49.5% ，宽松仅 24.3% ，说明滚动式程序记忆不能替代显式状态。幻觉率保持 0.6% ，重复率为 0.0% ，表明参与策略变化未以虚构为代价，偏题率上升 5.2 个百分点构成覆盖与克制之间待解的权衡。

下图用堆叠条形展示两系统在 1,126 个片段上的结局分布，横轴为片段占比，纵轴区分仅原文系统与 CAPA 系统，颜色区分严格、仅宽松、未授信与未尝试 4 段，括号标注授信覆盖总和。请先看红色未尝试段的收缩幅度，再看蓝色与绿色授信段的扩张与黄色未授信段的承接关系，横轴总量恒为 100% 便于直接对比。

[![原论文 Figure 2：Episode-outcome distribution (%) over 1,126 idea-unit episodes.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d1bca2c131/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a1d1bca2c131/figure-2.png)

> **图片来源：** 原论文 PDF 第 6 页，本文讨论 Figure 2（完整原页）。

*论文图 2：两系统四类结局占比堆叠条形，授信覆盖总和与沉默段收缩一目了然（原论文 Figure 2）。*

图中仅原文系统严格命中占 10.7% ，仅宽松命中占 15.4% ，合计授信 26.1% ，红色未尝试段占 51.4% ，CAPA 系统严格命中为 25.1% ，仅宽松命中为 27.1% ，合计授信 52.2% ，红色段仅占 2.5% 。减少的 48.9 个百分点转化为 26.1 个百分点的授信增量与 22.8 个百分点的未授信增量。27.1% 的严格宽松差距指含严格命中的宽松口径 52.2% 相对严格口径 25.1% 的差，共 27.1 个百分点，也等于仅宽松段，不是严格段与仅宽松段相减，反映在 k = 5 窗内到达但错过锚点对齐的贡献。图 2 本身没有误差棒，两系统在各结局上区间互不重叠的判断来源是附录 G 的 95% 区间，未授信桶构成留待 4 类分解诊断。

### 提前或对齐的介入为何指向抢话决策瓶颈

覆盖提升可能来自更频繁的发言，也可能来自更准的时机，需要把是否参与与何时参与分开。原文统计每个授信匹配相对锚点的提前轮数，正值表示早于真人提出，零表示同轮对齐，负值表示窗口内迟到补回。若两系统在参与率上差异巨大但在已命中样本上的提前分布一致，则瓶颈在二元抢话决策而非后续节奏控制，这直接决定架构应优先解决识别而非措辞。

下图为锚点相对提前时间的分组柱状分布，横轴从负 4 轮到正 4 轮，纵轴为占各自授信总数的百分比，浅色为仅原文系统的 293 个匹配，深色为 CAPA 系统的 595 个匹配，顶部标注迟到、对齐与提前三区与零轮虚线。请对比零轮与正 1 轮到正 4 轮的高度关系，并注意负向迟到柱的稀少程度，纵轴为条件占比而非全部片段占比。

[![原论文 Figure 3：Timing distribution of strict and loose matches for CAPA (n=595) and the transcript-only baseline…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6929b05dbf0e/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/6929b05dbf0e/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页，本文讨论 Figure 3（完整原页；图注未完整抽取，以原页为准）。

*论文图 3：授信匹配相对锚点的提前轮分布，两系统峰值与拖尾形态对比（原论文 Figure 3）。*

图中 CAPA 系统的 595 个授信中有 93.8% 落在对齐或提前区，中位提前 1.0 轮，零轮峰值达 47.2% ，仅原文系统的 293 个匹配在零轮为 42.0% ，其后正 1 轮到正 4 轮的递减形态与 CAPA 系统镜像相似。参与率相差 48.9 个百分点而条件分布基本相同，把仅原文失效定位于机会识别，而非生成时机机制，这与多方轮次预期是离散瓶颈的既有报告一致。

下表为 CAPA 系统的条件质量分，每行仅在适用步上计算，决策恰当性覆盖全部决策步，相关性与事实支撑覆盖发言轮，上下文恰当性仅覆盖被接受的同命题匹配。分数为 0 到 100 ，分值越高越好并附 95% 区间，可作为架构特性的绝对刻画，不宜直接跨系统排序，原因在表后说明。

| Dimension | Mean | 95% CI |
| --- | --- | --- |
| Decision appropriateness | 88.8 | [88.5, 89.0] |
| Context appropriateness† | 88.0 | [87.4, 88.5] |
| Relevance | 78.0 | [77.3, 78.6] |
| Grounding | 73.8 | [73.3, 74.3] |

表中决策恰当性为 88.8 ，上下文恰当性为 88.0 ，相关性为 78.0 ，事实支撑为 73.8 ，区间宽度均在 1.5 以内。由于仅原文系统在 51.4% 片段上沉默，其条件分布取自更小且更具选择性的子集，不宜做跨系统直接对比，原文因此把绝对值读作架构特性，而把跨架构差异留给状态消融中的事实支撑不变性来检验。

### 会议状态决定阈值而再校准优化内容选择

为分离显式状态跟踪与事后校准的效应，原文在 20 个会议的匹配子集上固定会议、片段集与简报，使报告的差值只反映条件变化。去状态变体移除会议状态与再校准并给 50 轮原文窗，去再校准变体保留状态、预测器与评审只关状态融合与指引。评价窗与自举设置与主评测一致，指标仍在会议级宏平均，避免因片段名单变化混入行为差异。

下图为会议状态消融的分组条形视图，纵轴列出宽松召回、决策 F1 、未尝试率与重复率四项，横轴为百分比或分数，深色为完整的 CAPA 系统，浅色为去状态变体，右侧标注差值，星号表示越低越好。请先看前两项的正向增益，再看后两项的负向下降幅度，注意重复率为零的深色柱几乎不可见。

[![原论文 Figure 6：Meeting-state ablation, grouped bar view of Table 8.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f3b0b01282bc/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/f3b0b01282bc/figure-5.png)

> **图片来源：** 原论文 PDF 第 15 页，本文讨论 Figure 6（完整原页）。

*论文图 5：去状态变体与完整系统的分组条形对比，标注宽松召回与决策分数差值（原论文 Figure 6）。*

上面的分组条形图（原论文 Figure 6）只包括四项，完整系统宽松召回为 50.5% ，去状态变体为 28.1% ，差值为 22.4 个百分点，决策 F1 从 36.4 升至 61.1 ，提高 24.7 。未尝试率从 10.9% 降至 2.1% ，重复率从 10.7% 降至 0.0% 。原文完整 Table 8（上面的分组条形图未列出这两项）另给出严格召回 23.0% 对 8.5% ，差 14.5 个百分点，事实支撑分为 74.3 对 72.7 ，行为指标大变而依据分数稳定，表明状态机制决定是否与何时参与。原文配以发光二极管定性片段说明开放问题与角色适配信号如何被显式状态暴露。

下表为再校准消融，行覆盖宽松召回、匹配单元率、未授信率、决策 F1 与偏题率，两列对比保留再校准与去掉再校准的完整状态架构，括号内为 95% 区间。可检验状态更新反馈与输出改写反馈是否针对同一失效，决策阈值是否移动是关键判据。

| Metric | With Recalib. (ours) | Without |
| --- | --- | --- |
|  | 53.7 | 49.8 |
| Loose recall (%) ↑ | [44.1, 63.6] | [41.7, 57.2] |
|  | 31.0 | 26.4 |
| Matched-unit rate (%) ↑ | [23.1, 40.1] | [21.0, 32.0] |
|  | 46.3 | 49.8 |
| Uncredited attempt (%) ↓ | [36.4, 55.9] | [42.5, 57.9] |
|  | 66.2 | 66.7 |
| Decision F1 (%) ↑ | [61.9, 70.4] | [62.3, 71.0] |
|  | 5.2 | 7.2 |
| Off-topic rate (%) ↓ | [2.3, 8.5] | [3.6, 11.4] |

表中去掉再校准后宽松召回从 53.7% 降至 49.8% ，下降 3.9 个百分点，未授信率从 46.3% 升至 49.8% ，匹配单元率下降 4.6 个百分点，偏题率从 5.2% 升至 7.2% 。决策 F1 与事实支撑分在区间噪声内基本不变，证实再校准收窄内容选择而不移动参与阈值，输出改写类方法因无草稿可改而难以触及以沉默为主的失效区。

### 跨语料与主干可移植的边界与部署代价

主评测聚焦 AMI 的脚本化 4 人遥控设计，替代语料或缺少连续性或强制刚性轮次，难以直接复用全部协议条件。原文在 10 个 ICSI 真实研究组会议上做稳健性探查，平均 6 人最多 10 人，共 42 个参与者过程、47 个片段与 235 个评估步，仅适配画像构造而保持因果重放不变。结果显示沉默接近于零，宽松召回更高而幻觉仍低，表明对脚本化格式的依赖有限，但正式机构数据集的刚性话轮仍不在验证范围内。

下表为主干可移植对照，GPT-4o 与 Gemini 在相同 20 个会议与 161 个固定片段上配对比较，Llama 与 Qwen 来自独立完整名单的点估计，列包含宽松召回、未尝试率、决策 F1 、幻觉率与偏题率，破折号表示记录缺失项。阅读时需避免把非配对点估计当作绝对排序，工作点随主干变化是正常现象。

| Metric | GPT-4o | Gemini-2.5-Pro | Llama-3.3-70B | Qwen3.6-27B |
| --- | --- | --- | --- | --- |
|  | 53.7 | 70.9 |  |  |
| Loose recall (%) ↑ | [44.1, 63.6] | [65.6, 76.5] | 46.9 | 57.0 |
|  | 0.0 | 0.0 |  |  |
| Not attempted (%) ↓ | [0.0, 0.0] | [0.0, 0.0] | 1.4 | 17.8 |
|  | 66.2 | 65.6 |  |  |
| Decision F1 (%) ↑ | [61.9, 70.4] | [61.2, 70.3] | 69.2 | 57.9 |
|  | 0.0 | 5.6 |  |  |
| Hallucination (%) ↓ | [0.0, 0.0] | [2.1, 10.2] | 4.3 | 0.0 |
|  | 5.2 | 18.0 |  |  |
| Off-topic rate (%) ↓ | [2.3, 8.5] | [13.6, 22.3] | 3.3 | 3.3 |

表中 GPT-4o 与 Gemini 的决策 F1 分别为 66.2 与 65.6 ，基本持平，未尝试率均为 0.0% ，但 Gemini 宽松达 70.9% 而偏题达 18.0% ，覆盖更高而克制更弱。Llama 决策 F1 为 69.2 ，宽松为 46.9% ，未尝试为 1.4% ，Qwen 更保守，未尝试为 17.8% 但偏题仅 3.3% 且无观测幻觉。原文完整 Table 16（本精简表未列出）的严格召回与匹配单元率呈现同一条覆盖与克制曲线，模型体量单独不决定工作点，需在留出片段上校准阈值。

部署代价方面，GPT-4o 响应路径均值 21.14 秒，第 95 百分位 36.49 秒，其中实验节流占 10.01 秒，提供方实际耗时均值 11.12 秒，执行发言路径的 72 个决策均值 16.99 秒。单决策响应路径成本为 0.1069 美元，完整架构为 0.2090 美元，开放权重在 Groq 上响应更快但完整均值仍超 40 秒。原文称代码在接收后以 MIT 许可在 GitHub 提供并附提示词与分析脚本，但本次未收到可验证的可用资源状态，故不确认当前可达，原文未提供试听页，选型应以留出片段校准为准。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：AMI 场景子集 137 个会议，约 30 分钟四人遥控设计，前 60% 构造画像，后 40% 评测，共 1,126 个观点单元，另有 10 个 ICSI 会议 42 个参与者过程 47 个片段做跨语料探查
- **算力与训练耗时**：无模型训练阶段，固定权重推理，默认主干 GPT-4o ，快照 2024-11-20 ，另用 Gemini-2.5-Pro、Llama-3.3-70B 与 Qwen3.6-27B 做可移植对照，实验支架含 3 秒节流，延迟为实测墙钟
- **核心超参数与配置**：温度除生成器 T = 0.3 外均 T = 0.1 ，top-p 1.0 ，频率与存在惩罚 0.0 ，默认前文 N = 20 轮，评测窗 k = 5 轮，自举 B = 10,000 ，会议级宏平均
- **推理速度与部署开销**：GPT-4o 响应路径均值 21.14 秒，第 95 百分位 36.49 秒，提供方实际 11.12 秒，单决策 0.1069 美元，完整架构 0.2090 美元，开放权重完整均值仍超 40 秒
- **开源产物与协议状态**：原文称代码在接收后于 GitHub 以 MIT 许可提供，含评测协议、提示词模板、评审模型与分析脚本，数据集为 CC BY 4.0 的 AMI 语料，本次未收到可验证的可用资源状态，故不确认当前可达
- **附录与补充材料要点**：附录含实现细节、模型快照、超参数、延迟与成本分解、人类校验协议、双消融表、条件质量分、角色一致性、上下文与评测窗敏感性、主干可移植全表及全部系统提示词

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 7.3/10 | 技术严谨 7.6/10 | 实验充分 8.2/10 | 清晰度 5.6/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1377`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1377/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1377.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1377`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在137会议1126意念单元上将静默率从51.4%降至2.5%，宽松召回从26.1%升至52.2%，决策F1从38.1%升至63.0%。

- 核心优势：去掉显式会议状态后宽松召回下降22.4%、决策F1下降24.7%、冗余上升10.7%，隔离出状态的因果贡献。

- 核心优势：模式约束LLM法官与人工盲审总体Cohen's κ达0.71，会议级宏平均加B=10000次bootstrap置信区间。

- 主要短板：去再校准消融正文称未授信上升4.6%与表9数值计算的3.5%不一致，存在表文算术出入且未解释。

- 主要短板：未授信尝试达45.3%且离题上升约5.2%，GPT-4o响应路径均值21.14秒，覆盖增益伴随克制与实时性代价。

- 主要短板：代码未找到精确链接验收后开放当前不可验证，无新权重贡献且无可验证官方HTTPS资源URL。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
