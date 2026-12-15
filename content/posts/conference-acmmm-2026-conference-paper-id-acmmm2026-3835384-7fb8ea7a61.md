---
title: "Enabling Proactive Spoken Turns via a Generalized Style-Aware Full-Duplex Framework"
date: 2026-12-15
draft: false
description: "以解耦控制器平衡时机与质量，WildTurn 真实数据与双层流式评测显示接管与反馈可控，时延低于 2 s 至 4 s 下限但跨语种与人工评测仍有限。"
tags: ["基准测试", "数据集", "自回归模型", "全双工语音交互", "轮次切换"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "风格可控的全双工轮次：何时打断、何时附和"
paper_digest_original_title: "Enabling Proactive Spoken Turns via a Generalized Style-Aware Full-Duplex Framework"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835384"
paper_digest_workbench_source_sha256: "95a67a72cfb911626d016e3293fad90bf4d381763f6060d3fd3738c83758a586"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835384"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.28630v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "全双工语音交互"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以解耦控制器平衡时机与质量，WildTurn 真实数据与双层流式评测显示接管与反馈可控，时延低于 2 s 至 4 s 下限但跨语种与人工评测仍有限。"
paper_digest_reader_sections: [{"heading":"半双工等待与全双工抢话：时机与质量为何难以兼得","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"解耦式风格可控全双工框架总览：控制器与语音大模型如何分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"轻量双通道控制器与五类动作空间：谁在何时说话","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"WildTurn 五步构建与控制器训练配置：从 40 ms 标注到区域扩展","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"块级与轮级评测：公平性前提与主表对照","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"风格可控性与人工一致性：分布漂移与相关性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、部署代价与复现前提：什么还未被验证","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tianrui Pan"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Qinglin Zhang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Chong Deng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Luyao Cheng"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Qian Chen"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Wen Wang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jie Tang"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Gangshan Wu"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jie Liu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"2cbc743a5800eb29ff30b913d9e7e8864cbd51a92fc87afbcf1880acb3cc77a4","url":"/audio-research-portal/client/papers/2026-12-15/conference-7fb8ea7a616758e74c87422e/citation.bib"},"citation.json":{"sha256":"9cc3d3dad6bca80afb3228f2f5ab5a3a4aa362063cdc85ba94c2c731ce742d02","url":"/audio-research-portal/client/papers/2026-12-15/conference-7fb8ea7a616758e74c87422e/citation.json"},"citation.ris":{"sha256":"0ed1cd88c37d33595eda60e0a6a92d8a7068bf8504aa73764ceaaa43fcfd194c","url":"/audio-research-portal/client/papers/2026-12-15/conference-7fb8ea7a616758e74c87422e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1017403dc0a6da6e2fac899e15be53e14b9430ef766d46c78bde1bba4d497599","url":"/audio-research-portal/client/papers/2026-12-15/conference-7fb8ea7a616758e74c87422e/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835384"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835384"
paper_digest_conference_doi: "10.1145/3767308.3835384"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835384"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.28630v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "59cc12783a01626b52ca7af16f97ab2189f3f83502b39159ea8769a443e54c16"
paper_digest_api_reader_plan_sha256: "e92257121dd91a88aa2e6b341f7a59f8fb9e1d0e538961b1b68ab1ff2b3ab5dd"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bbc1a868e0432efc82d29269a7302b7f26928ef8500207b7b0454a472909cd98"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e3cb402c7dd2b95e804f82a329bd2e805eaab8c3d771d54904a283a03b3dcf20"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d22126538dc43ad59dcdc28249a6b2e0ecba69f1a241d90b3bc05f9d5bf3847d"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "95f3ed0d5873d5dea44107ad1c486b782f08e2fd8f1ab84678cd846e8bf57bc8"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"task","id":"task.turn-taking","label":"轮次切换"}]
paper_digest_primary_method: "自回归模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 风格可控的全双工轮次：何时打断、何时附和

> 英文题目：*Enabling Proactive Spoken Turns via a Generalized Style-Aware Full-Duplex Framework*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835384`
> DOI：`10.1145/3767308.3835384`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835384) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.28630v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Tianrui Pan：机构信息未能从会议 PDF 纯文本可靠映射
- Qinglin Zhang：机构信息未能从会议 PDF 纯文本可靠映射
- Chong Deng：机构信息未能从会议 PDF 纯文本可靠映射
- Luyao Cheng：机构信息未能从会议 PDF 纯文本可靠映射
- Qian Chen：机构信息未能从会议 PDF 纯文本可靠映射
- Wen Wang：机构信息未能从会议 PDF 纯文本可靠映射
- Jie Tang：机构信息未能从会议 PDF 纯文本可靠映射
- Gangshan Wu：机构信息未能从会议 PDF 纯文本可靠映射
- Jie Liu：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 自然全双工对话指系统可同时听与说，输入为用户与助手双通道音频流，输出为发声时机与回应内容，要求实时处理打断、附和与让出轮次。半双工指严格轮流、等用户说完再回应，无法利用实时韵律与重叠，只能被动等待。端到端全双工大模型把隐式时机变量与内容生成联合优化，低时延时机预测与复杂推理相互牵制，常以牺牲回应质量换取时机。已有轮次控制器多为二元语音活动检测或单流文本中心设计，缺少细粒度主动行为与个性化风格控制，也缺乏真实多轮流式评测。

**核心思路与方法架构：** 与最接近的耦合式基线相比，本文增量是解耦时机控制与内容生成，保留底层语音大模型的内容能力，只新增轻量主动语音轮次控制器 LPS-TC 做实时时机决策。沿单条样本看，流式推理每步取用户增量音频与助手历史音频双通道输入，叠加历史动作与风格指令，LPS-TC 自回归预测当前 5 类动作之一，再由语音大模型执行发声、保持或停止，并把新输入输出追加为下一步历史，形成闭环。控制器直接处理双通道原始音频以保留副语言线索，采用因果卷积与块因果注意力的 Whisper 编码器适配流式，配 Qwen3-0.6B 主干与 20 s 滑动窗口，支持离线半双工扩展与在线全双工增强，直击联合优化的权衡根因。

**关键实验与核心代价：** 在 Switchboard 测试集块级 ITT F1 上，Ours w/ 风格指令为 0.60，高于同测试集同指标下 Qwen3-Omni 的 0.14，但两行分处 160 ms 与 640 ms 不同分辨率，前者更严格。在 WildTurn 测试集轮级 ITT F1 上，Qwen2.5-Omni + Ours w/ 为 0.64，高于同设置下原生 Qwen2.5-Omni 的 0.52。在 WildTurn 测试集 ResponseBC 上，Qwen2.5-Omni + Ours w/ 为 93.0，高于同设置下原生模型的 52.1，Timing 与 Response 均为 Gemini-2.5-Pro 二元打分均值而非人工 MOS，另有每行为 50 样本的人工相关性校验。在跨数据集 CANDOR 块级 ITT F1 上，Ours 为 0.51，高于同设置下 BeDLM 的 0.18。端到首回应时延上，Freeze-Omni + Ours 为 1.4 s，Qwen2.5-Omni + Ours 为 1.8 s，均低于 FireRedChat 报告的 2 s 至 4 s 区间下限。主导消融显示加入风格指令后 ITT 从 0.54 变为 0.60，BC 从 0.51 变为 0.63，但 NA 从 0.93 变为 0.92，NTT 从 0.66 变为 0.64，中间混合风格一致性回落构成主要代价。

**适用边界与深读导览：** 结论成立前提是真实双人对话分布与给定风格指令可被遵守，未覆盖多人重叠、强噪声与长时多轮漂移下的部署表现，论文中未提及音频演示页。值得深读的线索是风格指令如何定量拨动等待时长与打断提前量的权衡，以及早期附和为何在有限上下文下更难保持一致。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/pipecat-ai/pipecat> — 暂时无法访问

- 论文所列链接：<https://github.com/huggingface/speech-to-speech> — 暂时无法访问

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 半双工等待与全双工抢话：时机与质量为何难以兼得

自然对话要求助手在用户说话的同时实时行动，包括为澄清而打断、未被询问时主动提供信息，以及用简短倾听反馈表示参与。半双工系统把完整用户话语视为固定语境，只能在用户结束后回应，无法处理重叠与打断。全双工系统则在每一时刻结合已到的用户音频与自身历史做决策，同一主动行为可能被不同用户视为贴心或冒犯，因此需要兼顾语义、韵律与交互风格的细粒度时序定位。

形式化上，半双工以 \(H_{half}\) 为整句结束时刻才可用的固定语境，生成 \(A_{a}\)，全双工以 \(H_{full,t}\) 为随时间演进的动态语境，包含已到用户音频 \(U_{a,\lt t}\) 与助手音频历史 \(A_{a,\lt t}\)。每步需同时决定时机变量 \(z_{t}\) 与内容词元 \(a_{t}\)，两者联合优化形成权衡，压低时延的时机判断会挤占高质量内容所需的推理，反之亦然。变量类型上，音频为连续波形分块，动作标签为 5 类离散符号，风格指令为自然语言偏好，结果分别送入控制器做时机选择与语音大模型做内容生成。

#### 解耦思路与现有瓶颈

主流路线各有物理与统计瓶颈。半双工语音大模型内容质量强，但严格轮流限制实时性。端到端全双工把听说耦合在一个模型内，训练代价高且易损伤内容质量。以外接语音活动检测做二值建模只能区分说与停，难以处理倾听反馈与背景噪声。基于隐藏状态的控制器更丰富，但仍缺打断与反馈的细粒度行为。合成对话数据难以复现真实重叠的分布，真实场景中用户偏好异质进一步放大时机难度。

解耦思路把时机选择与内容生成分开。轻量控制器直接处理用户与助手双通道原始音频，保留副语言线索与双向动态，并以因果卷积与块因果注意力支持流式推理。每步结合已到双通道语境、历史动作与风格指令预测 5 类动作，语音大模型再按动作决定生成、保持或停止，两者形成实时闭环。风格指令区分接管倾向五档与反馈模式 5 种，使同一打断在不同偏好下取舍不同。

#### 动作分工与一步执行

5 类动作分工明确，无动作 NA 维持当前说或静，常规接管 NTT 在用户结束后回应，打断接管 ITT 在用户未结束时抢先回应，倾听反馈 BC 以短促应答维持参与而不夺取话轮，抢话终止 BI 在用户插话时停止输出。风格指令分为接管倾向与反馈模式两部分，前者覆盖从耐心等待到果断抢先的谱系，后者按频率与出现时机区分早晚与多少，分别约束是否出手与何时出手。

执行上每步先由控制器依据风格指令、双通道已到音频与历史动作给出时机选择，再由语音大模型按选择行动。常规接管、打断接管与倾听反馈触发语音生成，无动作保持当前状态，抢话终止停止生成。生成后的用户输入与助手输出回填历史，用于预测下一时刻，形成边听边判边说的闭环。该分工使时机判断保留韵律与重叠线索，内容生成专注语义与表达，两者在流式约束下各司其职。

#### 数据与评测动机

评测同样割裂。早期评测多用单轮或预录多轮，后续用户轮次的时机与内容本受前序助手真实回应影响，静态回放造成上下文错位。也缺少把通用语音大模型当作流式时机裁判来比较，以及在真实流式约束下同时考察块级精度与轮级交互质量的方案。这正是本文提出解耦控制器、大规模真实数据与双层评测的动机。

数据侧以约 2,981 小时过滤立体声多轮对话为基础，来源包括面对面与电话真实交互及少量合成稳定样本，共 86,430 个样本。每段双通道样本平均含 2.26 次打断、1.70 次倾听反馈与 3.64 次常规接管，并按静音或重叠时长与动作频率划出接管五档与反馈 5 种，再以自然语言指令承载偏好。评测侧同时看块级时机精度与轮级交互质量，在真实流式约束下考察接管、反馈与让话。

### 解耦式风格可控全双工框架总览：控制器与语音大模型如何分工

本文框架由三部分组成。轻量即插控制器负责时机预测与风格条件控制，直接处理用户与助手双通道原始音频，保留副语言线索。WildTurn 提供约 2,981 小时过滤立体声真实对话与细粒度动作及风格标注。双层评测分别考察块级时机精度与轮级交互质量，覆盖接管、反馈与让出三类行为。控制器既可为半双工模型补足全双工能力，也可替换全双工模型的隐式时机变量并扩充打断与反馈动作。

为看清分工，原图上栏展示半双工因等待完整轮次而缺失实时回应，中栏展示端到端因紧耦合而回应生硬，下栏展示通用框架中用户偏好经风格指令接入控制器，再由动作标签驱动半或全双工语音大模型，动作含等待、倾听反馈、等待与打断。

[![原论文 Figure 1：Proposed generalized full-duplex dialogue framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/73b54b8cb01b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/73b54b8cb01b/figure-1.png)

*论文图 1：通用风格可控全双工框架对照：半双工等待缺失、端到端主动性不足与控制器接入位置（原论文 Figure 1）。*

该设计把时机判断与内容生成拆开。用户偏好先转为接管倾向与反馈模式两组风格指令，控制器结合历史语境每步输出一类动作，语音大模型据动作决定生成、保持或停止。半双工模型的固定语境因此被扩展为含助手回应的动态语境，全双工模型的隐式二值变量被替换为含打断与反馈的 5 类空间，从而在不牺牲内容质量的前提下获得更自然的时机。

控制器与语音大模型形成实时闭环。当前用户输入与助手输出在执行后并入历史，用于预测下一时刻动作。自回归处理保留停顿、语调与重叠等线索，风格指令提供应对不确定性的明确策略，使同一语义在不同偏好下可走等待或打断两条路径。

### 轻量双通道控制器与五类动作空间：谁在何时说话

控制器记为 \(f\)，输入为用户音频 \(U_{a,\lt t}\)、助手音频 \(A_{a,\lt t}\)、已预测动作历史 \(Z_{\lt t}\) 与风格指令 \(S\)，输出 \(z_{t}\)。5 类动作各有明确说话人含义：无动作表示双方均无需切换，常规接管表示用户结束后助手接话，打断接管表示用户未说完时助手预判意图而插话，倾听反馈表示用户说话期间助手仅给简短附和而不抢轮，抢话终止表示用户插话时助手停说。说话人分离即在每一时刻判断用户通道与助手通道谁在说话、是否重叠与静音多长。

以面条晚餐为例的时间轴能看清上述分工。上方为助手词元与用户词元逐段对照，下方为无动作、倾听反馈、常规接管、无动作、抢话终止与打断接管的动作序列，紫色箭头分别标注提供反馈、开始说话与停止说话，左侧风格指令限定每轮至多一次反馈且靠近停顿或轮末。

[![原论文 Figure 2：Decoupled full-duplex pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/73b54b8cb01b/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/73b54b8cb01b/figure-2.png)

*论文图 2：解耦流程时间轴：风格指令约束下控制器输出五类动作并驱动语音大模型分段回应（原论文 Figure 2）。*

当判为倾听反馈时，语音大模型只生成嗯哼类简短附和，当判为常规接管或打断接管时生成完整回应，当判为无动作时保持沉默或继续说，当判为抢话终止时立即停止生成。当前输入与输出随后并入历史，驱动下一步预测。这种双通道同时输入避免了单流串行带来的时延，也保留了仅看文本会丢失的韵律与重叠线索。

以 1 s 双通道输入贯穿为例，按 40 ms 切块得到 25 块，经因果卷积与块因果注意力编码器与适配器映射为隐表示，控制器在最近 20 s 滑动窗口内每步输出一类动作，语音大模型据动作生成对应音频词元 \(a_{t}\)。具体采样率、帧步长对应特征维度与码本结构原文未披露，拆分点在双通道原始音频输入处，汇合点在历史语境与风格指令共同决定的动作处。

### WildTurn 五步构建与控制器训练配置：从 40 ms 标注到区域扩展

WildTurn 由约 1,200 小时面对面 Seamless Interaction、约 2,000 小时电话 Fisher 及少量 Behavior-SD 合成组成，共约 2,981 小时过滤立体声与 86,430 个样本。原始长录音用 GPT-4o 按话题切换或说话人重启切为至多 120 s 片段，划分为训练 85,323 个、验证 100 个与测试 1,007 个。平均每样本含 2.26 次打断接管、1.70 次倾听反馈与 3.64 次常规接管。

标注先按 40 ms 块检测说话与静音翻转，在边界处标常规接管、打断接管或抢话终止，其余为无动作，倾听反馈用 66 条英文词表识别。随后计算打断与常规之比、常规等待时延、打断前导时间、反馈频率与起始时刻等会话级度量，按分位数切分阈值，再映射为耐心到果断五档接管风格与高早、高晚、低早、低晚、无反馈 5 种反馈风格，最后用 GPT-5.2 把度量转为自然语言指令，并把逐点标签向前扩展为区域以容忍意图到发声的时延。

五步流程自上而下呈现上述链路。首步标注用户与助手波形上的边界动作，次步用三组直方图给出分布与分位阈值，中步用横轴条带定义接管与反馈风格，下步把边界时机与比例、频率与起始时刻送入大模型生成指令，末步把点标签扩展为紫色区域标签。

[![原论文 Figure 3：Overview of the WildTurn construction pipeline: chunk-level action labeling, metric extraction,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/73b54b8cb01b/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/73b54b8cb01b/figure-3.png)

*论文图 3：WildTurn 五步构建流程：块级标注、分布阈值、风格划分、指令生成与区域扩展（原论文 Figure 3）。*

直方图给出常规接管时延 0.32 s 与 0.68 s、打断前导 0.56 s 与 1.76 s、反馈频率 11.1% 与 22.7% 等阈值，据此得到仅常规、混合低中高、仅打断的谱系，以及按高低频与早晚起始组合的反馈网格。控制器编码器由 Whisper-large-v3 初始化并改因果结构，衔接适配器与 Qwen3-0.6B 主干，推理取最近 20 s 上下文。优化器、学习率、批大小与训练步数原文未披露，无完整梯度与冻结边界说明。

### 块级与轮级评测：公平性前提与主表对照

评测公平性先行。块级把用户轮切为 640 ms 流式段逐块预测等待、倾听反馈或回应，回应首现时刻早于轮末记打断，否则记常规，每轮恰一次接管判定而反馈可零次或多次。专用控制器统一按 160 ms 标签分辨率评测，比 640 ms 更严，理论上在粗粒度下只会更好。轮级让出则按 \(T_{i} = i \times 640\) ms 推进，判继续说或终止。内容与时机恰当性由 Gemini-2.5-Pro 按 0 或 1 打分，不评常规接管内容。多轮测试集被拆为带真实前文的单轮实例以消除静态回放的上下文错位。

#### 块级时机精度

块级节选来自原论文表 2，仅列当前可见的 5 行与 6 列，列为无动作、常规接管、打断接管、倾听反馈与抢话终止 5 类 F1，行含 Freeze-Omni、Qwen3-Omni 两种通用语音大模型、FireRedVAD 一种专用检测器与本控制器无指令、带指令两版，未列下部风格子集行与部分对照行。

| Turn Controller | NA | NTT | Chunk-level F1 ↑ ITT | BC | BI |
| --- | --- | --- | --- | --- | --- |
| Freeze-Omni [56] | 0.88 | 0.34 | 0.22 | - | 0.31 |
| Qwen3-Omni [63] | 0.86 | 0.49 | 0.14 | 0.13 | 0.20 |
| FireRedVAD [62] | 0.86 | 0.51 | - | - | - |
| Ours w/o instructs | 0.93 | 0.66 | 0.54 | 0.51 | 0.69 |
| Ours w/ instructs | 0.92 | 0.64 | 0.60 | 0.63 | 0.71 |

在节选可逐格核对的范围内，Freeze-Omni 无动作达 0.88，常规接管仅 0.34，打断接管 0.22，抢话终止 0.31，倾听反馈记为短横。Qwen3-Omni 常规接管 0.49 高于前者但打断 0.14 与反馈 0.13 仍弱。FireRedVAD 无动作 0.86、常规接管 0.51。本控制器无指令在无动作 0.93 与常规接管 0.66 高于节选各行，带指令则打断 0.60、反馈 0.63、抢话 0.71 进一步占优。

原论文表 2 下部另有未列入本节选的耐心、果断与无反馈 3 种风格子集行，其打断、常规接管与反馈三处零值来自原表下部未展示行，用于说明按风格禁动作的能力，不计入本节选逐格核对范围，节选内短横为原文原符号，本段仅作来源交代。

#### 轮级时机与内容质量

轮级节选为原论文表 3 节选，仅含 4 行与常规接管、打断接管、打断时机、打断内容、反馈内容、抢话终止 6 个数值列，前两行是 GPT-4o 原生与 MiniCPM4.5 原生，后两行首格空白分别属于 Step-Audio 2 加控制器与 Qwen2.5-Omni 加控制器无指令版，不得归入上一行，评测取 WildTurn 测试集，裁判列区分原生与加控制器策略。

| Method Response module | Judge | NTT↑ | ITT↑ | Turn-taking TimingITT↑ | ResponseITT↑ | Backchannels ResponseBC↑ | Turn-yielding BI↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| GPT-4o [40] | native | 0.54 | 0.50 | 64.2 | 74.6 | 92.0 | 0.74 |
| MiniCPM4.5 [64, 67] | native | 0.52 | 0.48 | 50.2 | 68.4 | 90.2 | 0.70 |
|  | + Ours | 0.60 | 0.56 | 56.8 | 57.3 | 91.7 | 0.77 |
|  | + Ours-w/o2 | 0.62 | 0.60 | 60.4 | 68.4 | 89.4 | 0.70 |

在节选内可逐格核对的值中，GPT-4o 原生常规接管 0.54、打断 0.50、打断时机 64.2、打断内容 74.6、反馈内容 92.0、抢话 0.74。MiniCPM4.5 原生对应为 0.52、0.48、50.2、68.4、90.2、0.70。Step-Audio 2 加控制器达 0.60、0.56、56.8、57.3、91.7、0.77。Qwen2.5-Omni 加控制器无指令版为 0.62、0.60、60.4、68.4、89.4、0.70，常规接管与打断高于节选内两种原生。

原论文表 3 未展示的 Qwen2.5-Omni 原生与带风格指令两行另行说明，原生常规接管 0.40、打断 0.52、反馈内容 52.1，带风格指令时为 0.60、0.64、93.0，支撑带指令在打断精度与反馈内容上的增益与核心摘要评分，未计入本节选逐格核对。端到首个音频输出时延 Freeze-Omni 加控制器为 1.4 s，Qwen2.5-Omni 加控制器为 1.8 s，均低于 FireRedChat 报告的 2 s 至 4 s 区间下限。

#### 跨数据集与跨语种泛化

泛化节选来自原论文表 4，含 CANDOR 100 个英文真实样本与 AliMeeting 100 个普通话双人样本两组块级 F1，列仍为无动作、常规接管、打断、反馈与抢话 5 类，对照 BeDLM，行分跨数据集与跨语种上下两组呈现，每组各 2 行可逐格核对。

| Method | NA | Chunk-level Labels (F1 score↑) NTT | ITT | BC | BI |
| --- | --- | --- | --- | --- | --- |
| BeDLM [47] | 0.80 | 0.51 | 0.18 | 0.22 | 0.58 |
| Ours | 0.86 | 0.57 | 0.51 | 0.49 | 0.67 |
| BeDLM [47] | 0.40 | 0.37 | 0.10 | 0.13 | 0.55 |
| Ours | 0.51 | 0.46 | 0.25 | 0.29 | 0.60 |

CANDOR 组 BeDLM 无动作 0.80、常规接管 0.51、打断 0.18、反馈 0.22、抢话 0.58，Ours 对应为 0.86、0.57、0.51、0.49、0.67。AliMeeting 组 BeDLM 为 0.40、0.37、0.10、0.13、0.55，Ours 为 0.51、0.46、0.25、0.29、0.60。两组内 Ours 均高于 BeDLM 同列但跨语种绝对值明显低于跨数据集其中打断与反馈跌幅大而常规接管与抢话相对稳。

### 风格可控性与人工一致性：分布漂移与相关性

消融区分精度与可控性。块级精度衡量每块是否判对，样本级一致性衡量整样本风格是否映射回原风格，即按目标风格的召回而非平衡多类 F1。分布漂移实验对 Switchboard 每样本覆盖写原风格指令，观察等待时长、打断前导与占比，以及反馈频率与起始时刻如何随指令移动。

#### 指令驱动的分布漂移

分布图上子图为接管，黄色柱为常规接管时延，蓝色柱为打断前导，紫色折线为打断占打断加常规之比，下子图为反馈，红色柱为每轮频率放大 10 倍，灰色柱为每分钟频率，紫色折线为起始时刻，横轴从原生经耐心、混合低中高到果断，或从无反馈经低晚、低早、高晚到高早。

[![原论文 Figure 4：Style instructions induce clear behavioral distribution shifts.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/73b54b8cb01b/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/73b54b8cb01b/figure-4.png)

*论文图 4：风格指令驱动的行为漂移：接管等待与打断占比及反馈频率与起始时刻的双子图对照（原论文 Figure 4）。*

上子图黄色柱在 With ours 加耐心为 320，混合低为 650，混合中为 550，混合高为 210，果断为 0，蓝色柱在混合高标注 1680，为上子图蓝色最大值，在果断标注 1210，紫色折线在果断达 100%，在耐心为 0，正文概括为等待从 1,520 ms 降至 490 ms 的趋势，与像素标注联合阅读显示耐心抑制打断、果断几乎全打断。下子图灰色柱在 Qwen-Omni 原生标注 5.17，为下子图灰色最大值，红色柱在高早为 2.52，高晚为 2.47，低早为 0.99 低晚为 1.07，无反馈双柱均为 0.00 紫色折线早条件低、晚条件高，正文称早约 200 ms、晚约 1,000 ms 说明频率与时机可解耦控制。

#### 样本级一致性与人工相关

相关表取 Qwen2.5-Omni 加控制器每行为 50 个样本的人评与大模型裁判二值分，行含打断、反馈与让出，另有正文给出的极端与中间风格一致性数值对照。

| Spoken Turn Actions | ITT | BC | BI |
| --- | --- | --- | --- |
| Pearson’s 𝑟 | 0.623 | 0.711 | 0.671 |
| Spearman’s 𝜌 | 0.637 | 0.719 | 0.673 |

表内打断 Pearson 相关为 0.623、Spearman 为 0.637，反馈为 0.711 与 0.719 让出为 0.671 与 0.673，反馈最高因短暂停等局部显式线索更一致，打断最低因等待与行动权衡依赖语义加韵律。正文另给耐心 0.95、果断 0.96、无反馈 0.91 高混合低 0.62、混合中 0.88、混合高 0.74 低频 0.82、高频 0.94、早起始 0.67、晚起始 0.89 中间与早期更难。可视化例子中用户分 3 段说在校表现，独立模型过早补全为关心毕业，语音活动检测等静音后只给完整句，控制器先给倾听反馈再打断，非流式虽完整但时延高体现流式中时机与内容兼顾。

### 假设边界、部署代价与复现前提：什么还未被验证

跨语种与跨集边界集中在语言与标注执行过程。训练以英语真实对话为主，跨集与跨语种评测各取 100 个真实样本，普通话为双人对话。普通话倾听反馈标注先做字面匹配，再放宽至 3 个词内启发式，英语词表 66 条不直接适用。常规接管主要看停顿后是否接管，抢话主要看检测到重叠后是否停止，两者更依赖停顿、语调与重叠等超语言线索。打断与反馈更依赖语义，因而在普通话上分别跌至 0.25 与 0.29 而常规接管 0.46 与抢话 0.60 相对稳。20 s 窗外长程依赖与多人重叠未验证，逐点标签向前扩展的容忍窗长度原文未给具体毫秒。

#### 跨集与跨语种对照

跨集英语对照中同一划分同一指标下双方数值可比。在 CANDOR 上 LPS-TC 常规接管 0.57 对照 BeDLM 0.51 打断 0.51 对照 0.18 反馈 0.49 对照 0.22 抢话 0.67 对照 0.58 无动作 0.86 对照 0.80。对照模型以合成英语数据训练，在真实英语上已明显落后，说明真实交互中的重叠与时机模式难以由合成数据覆盖。跨语种普通话对照中 LPS-TC 常规接管 0.46 对照 BeDLM 0.37 打断 0.25 对照 0.10 反馈 0.29 对照 0.13 抢话 0.60 对照 0.55 无动作 0.51 对照 0.40 语义依赖项跌幅仍大于停顿与重叠线索项。

#### 部署与人工评测条件

部署条件尚未覆盖真实网络与端侧。端到首段响应时间指用户话语结束到系统首段音频输出的墙钟时间，单服务器实测 Freeze-Omni 加控制器 1.4 s、Qwen2.5-Omni 加控制器 1.8 s 均低于 FireRedChat 报告的 2 s 至 4 s 区间下限而非落在该区间内。低时延来自预判式接管而非等待话语结束，内容质量仍依赖 Gemini-2.5-Pro 的 0 或 1 打分非大规模人工听测。常规接管内容不评分，语音活动检测因不可靠已排除抢话对比。

测量环境为单张 NVIDIA A100-80 GB GPU、Intel Xeon CPU 与 400 GiB 内存，真实并发与传输抖动未计入。人评相关仅每行为 50 个样本，倾听反馈最高，皮尔逊 0.711 与斯皮尔曼 0.719 打断为 0.623 与 0.637 抢话为 0.671 与 0.673。打断需在等待与行动间权衡，语义与超语言线索交织，评判分歧更大。风格一致性上耐心 0.95、果断 0.96、无反馈 0.91 中间混合 0.62 至 0.88 早期 0.67 低于晚期 0.89 细粒度时机仍是难点。

#### 复现信息与公开状态

工程与复现前提上 160 ms 严分辨率下专用控制器仍优 640 ms 下通用模型已弱，带风格指令在打断、反馈与抢话占优但常规接管略降，属多因素同变的联合差异，不作单项归因。原文未披露优化器、学习率、批大小、温度与训练硬件，采样率与码率缺值不补。代码、权重、数据与演示的公开状态原文未说明，所列第三方流程资源不代表作者资源已公开，附录仅见 5 类提示词与评测协议，系统是否可直接运行原文未说明。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：双通道立体声，标注块 40 ms，流式评估段 640 ms，专用控制器统一按 160 ms 标签分辨率评测，滑动窗口取最近 20 s 音频，单样本最长 120 s，采样率与码率原文未披露
- **训练与评测数据**：WildTurn 约 2,981 小时过滤立体声 86,430 个样本，含约 1,200 小时面对面 Seamless Interaction 与约 2,000 小时电话 Fisher 及少量 Behavior-SD 合成，训练 85,323 个、验证 100 个、测试 1,007 个，另用 Switchboard 做块级评测、CANDOR 100 个英文样本与 AliMeeting 100 个普通话双人样本做泛化
- **算力与训练耗时**：时延测量用单台服务器含 NVIDIA A100-80 GB 一块、Intel Xeon CPU 与 400 GiB 内存，训练所用硬件数量与时长原文未披露
- **核心超参数与配置**：编码器由 Whisper-large-v3 初始化并改因果卷积与块因果注意力，衔接音频适配器与 Qwen3-0.6B 主干，动作 5 类，倾听反馈词表 66 条，风格指令由 GPT-5.2 生成，优化器、学习率、批大小与温度原文未披露
- **推理速度与部署开销**：端到首个音频输出时延 Freeze-Omni 加控制器为 1.4 s，Qwen2.5-Omni 加控制器为 1.8 s，均低于 FireRedChat 报告的 2 s 至 4 s 区间下限，吞吐、RTF 与显存原文未披露
- **开源产物与协议状态**：原文未披露代码、权重、数据与演示的公开状态与下载地址，所列链接为第三方流程资源，不代表作者资源已公开，是否可直接运行原文未说明
- **附录与补充材料要点**：所给材料附录给出五类提示词：轮次预测三动作判定、结合语音活动检测的实时应答、含打断与倾听反馈的四动作判定、半双工模型自身三动作判定，以及以 Gemini-2.5-Pro 做时机与内容二值评分的交互评测协议

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Switchboard 块级上 Ours w/在 ITT 0.60、BC 0.63、BI 0.71 上大幅超越同指标专用与通用基线，展现细粒度时机精度。

- 核心优势：WildTurn 轮级配对集成使 Qwen2.5-Omni 的 NTT 由 0.40 升至 0.60、ITT 由 0.52 升至 0.64 且 ResponseBC 由 52.1 升至 93.0，半双工与全双工底座一致提升。

- 核心优势：跨数据集 CANDOR 的 ITT 0.51 对比 BeDLM 0.18 与跨语言 AliMeeting 的 BI 0.60 对比 0.55，验证真实大规模数据带来的泛化优势。

- 主要短板：Timing 与 Response 均为 Gemini-2.5-Pro 二元打分均值而非真人盲测，仅 50 样本相关性校验且 ITT 的 Spearman rho 0.637 低于 BC，感知结论依赖代理指标。

- 主要短板：实时低延迟声称仅有 A100 服务器端到首回应 1.4s 与 1.8s，未给实测 RTF、算法前瞻与帧块延迟，触发实时声明实测红线。

- 主要短板：总参数量、可训练参数量、冻结范围、训练损失、优化器与学习率等关键复现配置在原文未说明，风格阈值比较符与单位全表亦留空。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
