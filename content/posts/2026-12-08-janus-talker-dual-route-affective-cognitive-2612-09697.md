---
title: "Janus-Talker: Dual-Route Affective-Cognitive Empathy Understanding for Conversational Speech Synthesis"
date: 2026-12-08
draft: false
tags: [文本到语音, 可验证奖励强化学习, 韵律与风格控制, 语音, SFT]
categories: [论文速递]
description: "针对单路情绪判断难以调和表层感受与深层需求的问题，Janus-Talker 以快速情感感知、深思认知推理、一致性协调与质量加情感的组相对优化生成共情语音，在 NCSSD-EmCap 上除 ESim 外取得主观与客观最优，但依赖域内数据与多智能体调用代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.09697"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "双路共情如何让对话语音更懂人心：Janus-Talker 解读"
paper_digest_original_title: "Janus-Talker: Dual-Route Affective-Cognitive Empathy Understanding for Conversational Speech Synthesis"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.09697v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.09697v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.09697v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"task","id":"task.prosody-style-control","label":"韵律与风格控制"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"method","id":"method.sft","label":"SFT"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对单路情绪判断难以调和表层感受与深层需求的问题，Janus-Talker 以快速情感感知、深思认知推理、一致性协调与质量加情感的组相对优化生成共情语音，在 NCSSD-EmCap 上除 ESim 外取得主观与客观最优，但依赖域内数据与多智能体调用代价。"
paper_digest_reader_sections: [{"heading":"只预测情绪标签为何不够：表层感受与深层需求的错位","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从对话历史到目标波形：双路感知、协调与奖励优化总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"快速感知与深思推理如何汇成一句可执行的共情描述","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"先学会说清楚，再学会更有共情：两阶段语音生成","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"自然度与情绪区分度同时提升，主结果唯一的例外","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉哪一路或哪项奖励损失最大：消融与策略验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证的条件与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Inner Mongolia University, Hohhot, China"],"name":"Zhenqi Jia"},{"affiliations":["Inner Mongolia University, Hohhot, China"],"name":"Yuan Zhao"},{"affiliations":["Inner Mongolia University, Hohhot, China"],"name":"Yifan Hu"},{"affiliations":["Baidu Inc., Shenzhen, China"],"name":"Shuwei He"},{"affiliations":["Inner Mongolia University, Hohhot, China"],"name":"Rui Liu"},{"affiliations":["The Chinese University of Hong Kong, Shenzhen, China"],"name":"Haizhou Li"}]
paper_digest_abstract_sha256: "9070f93349277f7aebc874da7a2941bda1dc9973aa36376debc3e4cffaa7e07c"
paper_digest_sidecars: {"citation.bib":{"sha256":"60699fef2672c3319a986dc162b7912dccfcb63783a103acf8c6d761e293aa75","url":"/audio-research-portal/client/papers/2026-12-08/2612-09697/citation.bib"},"citation.json":{"sha256":"fe73470725192ce7a244451a5bd096f383359764a79b4cada53dfc4a76c47ea0","url":"/audio-research-portal/client/papers/2026-12-08/2612-09697/citation.json"},"citation.ris":{"sha256":"161296c0628215188775f92bd0ba4ca4027fe789ce3501311b62875b1dbde001","url":"/audio-research-portal/client/papers/2026-12-08/2612-09697/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"19f66ecbdce84d06c83ef7e28148b84c4441cdec0ae6b74a1e7aa865d6efd682","url":"/audio-research-portal/client/papers/2026-12-08/2612-09697/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2055669ac1bc8b38e341be0ec3b3abc4cc5c44b053e8d18a155d6e131549a175"
paper_digest_api_reader_plan_sha256: "9f70966757f49003a72dfff332002d2727693e94cc26ffafcde36bbc090cb9af"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b21a2d15363021917161cd1b86bcd348a3dee6c95aa83c3a77d345e21b826309"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "d9957fe7391ba33c77188649c86e8d28bfc3390fee7883bcb060f9774de66e64"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "52f975e383e966725a58042e19dc99b91d31c6d3e8e1bc7e79dafd8922946e4d"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7befc30dd64dabdc0b3155443027c466893a55bc2b1b538a81fbb06a03fbfcff"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 双路共情如何让对话语音更懂人心：Janus-Talker 解读

> 英文题目：*[Janus-Talker: Dual-Route Affective-Cognitive Empathy Understanding for Conversational Speech Synthesis](https://arxiv.org/abs/2612.09697v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [韵律与风格控制](/audio-research-portal/papers/?concept=task.prosody-style-control)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[SFT](/audio-research-portal/papers/?concept=method.sft)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.2/10 | 技术严谨 6.4/10 | 实验充分 7.8/10 | 清晰度 5.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.9/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Zhenqi Jia：Inner Mongolia University, Hohhot, China
- Yuan Zhao：Inner Mongolia University, Hohhot, China
- Yifan Hu：Inner Mongolia University, Hohhot, China
- Shuwei He：Baidu Inc., Shenzhen, China
- Rui Liu：Inner Mongolia University, Hohhot, China
- Haizhou Li：The Chinese University of Hong Kong, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 对话语音合成（Conversational Speech Synthesis，CSS）的输入为多轮对话历史与目标说话人和目标文本，输出为目标语音，目标是生成自然且共情得体的韵律。现有共情合成多沿两条路线，一是直接从上下文预测目标情感类别与强度，二是引入思维链或心智理论等单路可解释推理以增强理解。神经生物学双路由共情理论指出，共情需快速情感共鸣与深思熟虑的认知推断协同，分别捕捉表层情感变化与深层心理需求。若缺少协同，模型难以调和表层情感线索与深层需求，导致合成语音的共情立场与用户真实需要错位。

**核心思路与方法架构：** 与最接近的单链推理基线相比，Janus-Talker 的增量在于把单次共情判断拆为快速情感感知、深思认知推理与一致性协调三段，再以质量与情感奖励优化生成。给定对话历史与目标话语，快速情感共情感知调用 Qwen3-Omni 经一步感知输出情感感知结果，说明用户情感变化与目标话语应表达的即时情感回应。深思认知共情推理同样以 Qwen3-Omni 按三步推理输出认知推理结果，依次分析情感变化成因、潜在心理需求与智能体应采取的共情立场。情感认知共情协调先做一致性评估得到一致标签与理由，一致时经讨论整合互补信息，不一致时经辩论重检线索并校准冲突解释，最终调和得到统一的调和共情表达作为合成条件。语音生成沿 CosyVoice2 范式监督微调文本语音语言模型，再以 EmoGRPO 采样多候选并经 Flow Matching 解码器与 HiFi-GAN 声码器成波，策略模型由监督微调模型初始化并冻结监督微调模型为参考模型，以组内相对优势与 KL 约束选优。

**关键实验与核心代价：** 在开源 NCSSD-EmCap 数据集测试集上，对比 6 个先进基线，主观自然度差分平均意见分（N-DMOS，越高越好 ↑）与情感差分平均意见分（E-DMOS，越高越好 ↑）分别从最强基线的 3.868 与 3.732 提升至 4.091 与 3.883。客观语音质量上，字错率（WER，越低越好 ↓）从 9.14 降至 6.71，梅尔倒谱失真（MCD，越低越好 ↓）从 6.847 降至 6.170。情感表达上，基于 emotion2vec 的情感准确率（EAcc-e2v，越高越好 ↑）从 61.04 升至 61.53，情感间隔（EMargin，越高越好 ↑）从 52.89 升至 60.43，基于 SenseVoice 的情感准确率（EAcc-SV，越高越好 ↑）从 55.43 升至 55.73，但连续情感相似度（ESim，越高越好 ↑）为 97.45，低于 JELLY 的 97.96。消融显示去掉协调后 EMargin 降至 51.87，去掉情感奖励后 EAcc-e2v 降至 51.91，去掉质量奖励后 WER 升至 8.09。代价方面，不同大语言模型作共情智能体时 Qwen3-Omni 推理耗时为 12.20，原文未注明时间单位，且未报告实时率或部署成本。

**适用边界与深读导览：** 结论成立依赖完整对话历史文本与语音及情感标注、Qwen3-Omni 推理能力与 NCSSD-EmCap 覆盖的对话场景，未验证更开放话题、跨语言或实时交互下的稳定性，也未提供可试听演示。欲深究三步认知推理、讨论与辩论提示及 EmoGRPO 奖励组合，可查阅下方方法概述和架构、实验结果与细节详述对应小节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只预测情绪标签为何不够：表层感受与深层需求的错位

对话语音合成的目标是在用户与智能体多轮交互中，为目标语句生成自然且具共情的语音。原文把对话形式化为 \(\{U_{1}, U_{2}, \dots, U_{J}, U_{N}\}\)，其中前 \(J\) 轮为对话历史，\(U_{N}\) 为目标语句。每轮历史 \(U_{i}\) 记为 \(\{P_{i}, T_{i}, S_{i}\}\)，分别表示说话人、文本与语音。目标轮给出说话人 \(P_{N}\) 与文本 \(T_{N}\)，模型需在历史条件下合成语音 \(S_{N}\)。这一任务包含 3 个挑战：理解用户情绪变化及其成因与心理需求，将两路理解调和为统一表达，再以该表达为条件生成目标情感语音。

已有共情合成多沿两条路线展开。一条是直接预测目标情绪，例如 ECSS 以异构图表示多模态对话上下文并预测情绪与强度，JELLY 以情绪感知查询变换器把语音情绪表征映射到大语言模型空间，AuEmoChat 以自研音频情绪编解码器学习更细粒度的真实情绪表征。另一条引入可解释的上下文推理，例如 Chain-Talker 以情绪理解、语义理解与共情渲染的链式过程引导生成，以及思维链与心智理论等推理方式。这些方法提升了表现力，但多给出单一共情判断，未显式区分快速感知与深思推理的互补作用。

神经生物学的双路共情理论把共情分为情感共情与认知共情。情感共情快速感知与共鸣他人的情绪状态，认知共情则推断他人的心理状态、视角、意图与潜在需求，两路可相互调节并共同影响共情理解。若缺少这种协调，模型难以调和表层情绪线索与深层心理需求，生成的共情立场与用户真实需要之间容易错位。例如用户由悲伤转向高兴时，表面应配以积极语气，深层却可能更需要陪伴与安慰，单一标签无法同时表达这两层要求。

Janus-Talker 的总体思路是并行运行快速情感感知与深思认知推理，再经一致性评估与讨论或辩论形成调和后的共情表达描述，最后以质量奖励与情感奖励共同优化候选语音的生成偏好。后文先给出从对话到底层波形的完整流程，再拆解协调机制与两阶段语音生成的训练与推理路径，并在 NCSSD-EmCap 数据集上核验自然度与情绪表达的收益与代价。

### 从对话历史到目标波形：双路感知、协调与奖励优化总览

全系统可按 4 个部件理解。底部为对话历史 \(D_{H}\) 与目标语句 \(TU\)，例如历史中用户说没有朋友、智能体回应愿意做朋友、用户追问是否当真，目标文本为会一直陪伴。左右两路分别做一步快速情感感知与三步认知推理，中间经一致性评估后走讨论或辩论分支，再调和为统一表达 \(\mathcal{R}\)。顶部以该表达、目标文本 \(T_{N}\) 与目标说话人 \(P_{N}\) 为条件，经文本语音语言模型、流匹配解码器与 HiFi-GAN 声码器得到目标波形，并以组相对策略优化挑选更优候选。

为看清新旧思路的差异，可先沿下图的箭头对比三行流程。第一行与第二行分别代表只预测情绪与只做单路共情推理的已有范式，第三行展示本文的双路结构。注意第三行如何从同一对话历史分出两条支路，又在何处汇合为协调模块，最后如何接入基于奖励的语音生成，这正是后文要展开的主线。

[![原论文 Figure 1：Illustration of emotion prediction-based CSS, empathic reasoning-based CSS, and the proposed…](https://arxiv.org/html/2612.09697v1/idea.png)](https://arxiv.org/html/2612.09697v1/idea.png)

*论文图 1：三类对话语音合成流程对比：单标签预测、单路推理与双路协调加奖励优化（原论文 Figure 1）。*

像素显示，子图 (a) 由目标情绪预测指向情绪语音生成，输出为单一表情符号。子图 (b) 由共情描述推理指向共情语音生成，输出为带有心脏的表情。子图 (c) 则并列情感共情与认知共情两个方框，共同指向情感认知协调，再指向基于 EmoGRPO 的语音生成，输出带有音量条与爱心装饰的表情。三者的输入均为左侧虚线框中的对话历史与目标语句，箭头方向自左向右，表明本文把单点判断替换为并行感知加调和的流程。

与最近的 Chain-Talker 与 AuEmoChat 相比，实质增量不在声码器本身，而在理解侧与优化侧。理解侧保留以对话上下文为条件的生成目标，把单路情绪或单链推理替换为快速感知、深思推理与一致性协调。优化侧在遵循 CosyVoice2 范式的有监督微调之后，增加情绪感知的组相对策略优化，同时用可懂度奖励与三项情感奖励选优。原文未披露采样率、帧长步长、码率与特征维度等信号规格，仅披露文本语音语言模型预测语音词元序列，再经流匹配与 HiFi-GAN 还原波形的链路，缺失维度如实说明为未披露。

### 快速感知与深思推理如何汇成一句可执行的共情描述

#### 快与慢两条路各算什么

快速情感感知把每轮说话人、文本、语音与情绪序列化为可观察的情绪轨迹，连同目标语句送入 Qwen3-Omni 智能体做一步感知，得到情感感知结果，判断用户由悲伤转向高兴，目标句应以高兴的即时情绪回应。深思认知推理则用同一智能体按三步追问成因、需求与立场，认为用户感到孤独与不安，深层需要友谊与关怀，智能体应以坚定、支持与安抚的立场回应。前者只回答应带何种直接情绪，后者解释为何如此并确定立场，一快一慢分别给出表层情绪与深层依据。

#### 一致性判断如何决定讨论还是辩论

下方的完整框架图自下而上展示了数据流向，阅读时可先看最底部的对话历史与目标语句，再向上看左右两路的文本框，最后看中上部的协调菱形与右上部的调和描述。注意一致性评估后分出的讨论与辩论两条虚线框，以及它们如何经调和进入顶部的语音生成，箭头粗细与颜色区分了感知、推理与生成的阶段。

[![原论文 Figure 2：Overall framework of Janus-Talker.](https://arxiv.org/html/2612.09697v1/Figures/janus-talker.png)](https://arxiv.org/html/2612.09697v1/Figures/janus-talker.png)

*论文图 2：Janus-Talker 完整框架：底部对话、中间双路与协调、顶部奖励优化闭环（原论文 Figure 2）。*

像素显示，底部三格分别列出多轮说话人文本与波形示意及表情符号，右侧为目标说话人与目标文本。中间左侧粉色底为一步感知示例，中间右侧蓝色底为三步推理示例，均配有机器人图标与模型图标。中部菱形为共情一致性评估，分出一致走讨论、不一致走辩论，图标分别为握手与拳头。右部紫色框为调和后的共情表达示例，写明情感路建议高兴、认知路指出需要友谊与关怀，两路一致互补，故以安抚的高兴结合坚定支持的立场表达目标句。顶部为策略模型与参考模型、候选词元、波形与奖励的闭环。

协调的计算目标是根据一致标签选择整合方式。记一致标签 \(y \in \{0, 1\}\) 与理由 \(\delta\) 来自一致性评估，中间结果 \(\mathcal{M}\) 按分支由讨论智能体或辩论智能体生成，输入均含两路结果与理由及各自提示词。

\[\mathcal{M}=\begin{cases}f_{\mathrm{disc}}(\mathcal{A},\mathcal{C},\delta;P_{\mathrm{disc}}),&y=1\\ f_{\mathrm{deb}}(\mathcal{A},\mathcal{C},\delta;P_{\mathrm{deb}}),&y=0\end{cases}\]

该分段形式的直觉是门控整合：一致时把互补证据拼成更完整的判断，不一致时重新核查表层线索与上下文证据以校准无支撑的解释。当 \(y = 1\) 取讨论分支，输出偏向融合；当 \(y = 0\) 取辩论分支，输出偏向纠偏。若两路长期一致，讨论将主导；若频繁冲突，辩论将频繁触发重审。得到的 \(\mathcal{M}\) 连同两路原始输出一起送入调和智能体生成最终表达 \(\mathcal{R}\)，该文本直接作为语音生成的共情条件，决定后续词元预测的偏置方向，其过程不更新冻结的大语言模型智能体，仅以条件提示影响生成。

### 先学会说清楚，再学会更有共情：两阶段语音生成

#### 有监督微调建立可懂的基座

有监督微调阶段遵循 CosyVoice2 范式，以调和后的共情表达 \(\mathcal{R}\)、目标文本 \(T_{N}\) 与目标说话人 \(P_{N}\) 为条件，训练文本语音语言模型逐词元预测真实语音词元序列。策略模型初始化自该微调模型，并冻结该微调模型作为参考模型。奖励侧的 SenseVoice 转写器与 emotion2vec 情绪表征器作为固定打分器使用，原文未说明对其进行更新，可视为冻结的评估工具。

\[\mathcal{L}_{\mathrm{SFT}}=-\sum_{t=1}^{T}\log\pi_{\theta}(y_{t}\mid y_{\lt t},\mathcal{R},T_{\mathcal{N}},P_{\mathcal{N}})\]

该负对数似然形式的直觉是模仿：把正确词元序列的概率推高，错误延续的概率压低。符号中 \(y_{t}\) 为第 \(t\) 个真实语音词元，\(y_{\lt t}\) 为此前历史，\(\pi_{\theta}\) 为待训策略。当序列很短或条件很明确时，损失主要惩罚首个偏离点；当序列很长时，误差沿自回归链累积，迫使模型学会在共情条件下保持连贯。若去掉该阶段直接做奖励优化，后文消融显示可懂度明显受损，说明该阶段提供了稳定的初始化，使后续组内比较不至于在不可懂的候选中空转。其梯度只更新文本语音语言模型，不更新共情智能体与声码器。

#### 组内比较同时保质量与情绪

情绪奖励从三方面评价候选语音。情绪准确率取 emotion2vec 经 7 类投影后在目标情绪上的概率，情绪相似度取生成语音与真实语音在连续情绪空间的余弦相似度，情绪间隔则比较目标情绪对数概率与最强非目标情绪对数概率之差，再经 S 型函数压缩到 0 到 1 之间。质量奖励则对 SenseVoice 转写与目标文本之间的词错误率做双曲正切衰减，错误率越高奖励越低。总奖励为两部分加权，同一输入采样 4 个候选并在组内归一化为相对优势。

\[R_{\mathrm{margin}}^{i}=\sigma\left(\log p_{i}(c^{*})-\max_{c\neq c^{*}}\log p_{i}(c)\right)\]

间隔奖励的直觉是鼓励确信而非勉强正确。记 \(p_{i}(c^{*})\) 为候选属于目标情绪的概率，次优干扰项为最强非目标的对数概率，差值经 S 型函数映射为奖励。当目标远高于次优时奖励趋近 1，当两者接近时奖励约 0.5，当目标低于次优时奖励趋近 0。极端下，即使分类正确但优势微弱，奖励仍不高，从而推动生成更具区分度的韵律。若该项缺失，目标情绪置信度下降。组相对优化则对同一输入的 4 个候选先算组内优势，再算策略比值与截断比值，并以散度系数约束与参考模型的偏离。

\[\mathcal{L}_{\mathrm{EmoGRPO}}=-\frac{1}{\mathcal{G}}\sum_{i=1}^{\mathcal{G}}\min\left(\rho_{i}A_{i},\bar{\rho}_{i}A_{i}\right)+\lambda_{\mathrm{kl}}D_{\mathrm{KL}}(\pi_{\theta}\|\pi_{\mathrm{ref}})\]

该损失的直觉是保守的优选：取未截断与截断目标中的较小值更新，避免单步跨越过大。当优势为正时提高对应候选概率，为负时降低；当比值超出截断区间时按截断值计算，抑制极端更新。当散度系数很大时策略被牢牢拴在微调模型附近，情绪提升有限；当系数过小时可能为追奖励而损害可懂度。输出的梯度只更新策略模型，参考模型保持冻结，解码侧的流匹配与 HiFi-GAN 在候选打分时仅做确定性波形还原，不参与该损失的梯度回传。推理时原文未披露采样候选数、采样步数、前瞻窗口与实时率，部署延迟需实测。

### 自然度与情绪区分度同时提升，主结果唯一的例外

#### 评测协议与主对比的公平性前提

评测使用开源 NCSSD-EmCap 数据集，由 DailyTalk、NCSSD 与 MultiDialog 构建，约含 384 小时语音、18,580 个对话与 245,984 条语句，平均每对话 13.2 轮，覆盖 25 名说话人，其中男性说话人语句 124,599 条、女性说话人语句 121,385 条，按 8 : 1 : 1 划分为训练、验证与测试集。主观指标为自然度 N-DMOS（越高越好）与情绪 E-DMOS（越高越好），由 30 名经培训且具英语能力的评价者结合对话上下文打分并给出 95% 置信区间。客观侧以词错误率 WER（越低越好）衡量可懂度，以梅尔倒谱失真 MCD（越低越好）衡量声学失真，以基于 emotion2vec 的情绪准确率 EAcc-e2v、情绪相似度 ESim 与情绪间隔 EMargin 及基于 SenseVoice 的独立情绪准确率 EAcc-SV（均越高越好）衡量情绪表达，对比 6 个先进基线。

下表列出与 6 个基线的完整主结果，阅读时可先看最后一行 Janus-Talker，再逐列与同列最强基线对比，注意箭头方向不同，WER 与 MCD 越低越好，其余越高越好。该表保留了全部基线与全部 8 个指标，避免只看单一情绪指标得出片面结论。

| Systems | N-DMOS (↑) | E-DMOS (↑) | WER (↓) | MCD (↓) | EAcc-e2v (↑) | ESim (↑) | EMargin (↑) | EAcc-SV (↑) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BaseCSS (ICASSP 2023) | 3.257 ± 0.022 | 3.058 ± 0.020 | 25.69 | 9.477 | 43.28 | 87.57 | 50.83 | 42.50 |
| ECSS (AAAI 2024) | 3.325 ± 0.015 | 3.161 ± 0.040 | 23.14 | 8.435 | 48.39 | 91.09 | 50.25 | 47.11 |
| JELLY (ICASSP 2025) | 3.559 ± 0.017 | 3.449 ± 0.036 | 21.29 | 8.369 | 49.25 | 97.96 | 50.29 | 54.56 |
| GPT-Talker (ACMMM 2024) | 3.695 ± 0.032 | 3.533 ± 0.016 | 20.55 | 8.063 | 53.24 | 93.41 | 52.89 | 52.17 |
| Chain-Talker (ACL 2025) | 3.821 ± 0.034 | 3.594 ± 0.031 | 15.07 | 7.686 | 57.16 | 94.58 | 49.12 | 55.43 |
| AuEmoChat (ACMMM 2026) | 3.868 ± 0.029 | 3.732 ± 0.018 | 9.14 | 6.847 | 61.04 | 96.47 | 51.89 | 48.86 |
| Janus-Talker | 4.091 ± 0.018 | 3.883 ± 0.020 | 6.71 | 6.170 | 61.53 | 97.45 | 60.43 | 55.73 |

表中 Janus-Talker 在 N-DMOS 达到 4.091 ± 0.018，在 E-DMOS 达到 3.883 ± 0.020，均为展示列中最高，原文报告与全部基线差异的 p 值小于 0.001。可懂度上 WER 为 6.71，低于最强基线 AuEmoChat 的 9.14，MCD 为 6.170，低于 AuEmoChat 的 6.847。情绪侧 EAcc-e2v 为 61.53，高于 AuEmoChat 的 61.04，EMargin 为 60.43，高于 GPT-Talker 的 52.89，EAcc-SV 为 55.73，高于 Chain-Talker 的 55.43。唯一例外是 ESim，JELLY 以 97.96 高于 Janus-Talker 的 97.45，因此不能称为全表每列最优，总体为除该列外最优。人工听测的两项 DMOS 与神经打分器的情绪指标方向一致，增强了结论的可信度。

#### 不同共情智能体的情绪与耗时表现

为核验共情能力是否依赖特定大语言模型，原文比较 5 种模型作为共情智能体的情绪指标与平均推理耗时 InferTime，方向为情绪越高越好、耗时越低越好。下表完整保留 5 行与 5 列，可重点看 Qwen3-Omni 行与其他行的差异，以及耗时最低行是否同时保持情绪最优。

| LLMs | EAcc-e2v (↑) | ESim (↑) | EMargin (↑) | EAcc-SV (↑) | InferTime (↓) |
| --- | --- | --- | --- | --- | --- |
| Qwen3-Omni | 61.53 | 97.45 | 60.43 | 55.73 | 12.20 |
| Step-Audio-R1 | 53.25 | 97.31 | 52.63 | 57.71 | 13.54 |
| Qwen2.5-Omni | 52.00 | 96.95 | 51.70 | 55.25 | 10.19 |
| Kimi-Audio | 51.19 | 97.38 | 51.71 | 55.18 | 7.02 |
| Step-Audio-mini | 50.66 | 97.31 | 54.96 | 52.88 | 12.02 |

表中 Qwen3-Omni 在 EAcc-e2v、ESim 与 EMargin 上分别为 61.53、97.45 与 60.43，为展示列中最高，但在 EAcc-SV 上 Step-Audio-R1 以 57.71 高于其 55.73，在 InferTime 上 Kimi-Audio 以 7.02 低于其 12.20，因此同样不是每列最优。Qwen2.5-Omni 的 InferTime 为 10.19，Step-Audio-mini 的 EMargin 为 54.96，各有取舍。原文据此选用 Qwen3-Omni，理由是在多数情绪指标最优的同时耗时处于中等水平，但该耗时未标注单位且未给出实时率与显存，实际部署代价仍需实测。

### 去掉哪一路或哪项奖励损失最大：消融与策略验证

#### 双路理解与两阶段优化的消融

为分离双路理解与奖励优化各自的贡献，原文安排两组消融。第一组针对情感理解，分别去掉认知共情推理、去掉情感共情感知、去掉协调而直接汇总两路输出、去掉全部情感理解模块；第二组针对语音生成优化，分别去掉质量奖励、去掉情感奖励、去掉 EmoGRPO 只保留监督微调、去掉监督微调而直接做 EmoGRPO。下表保留 8 个消融行与完整模型行及 8 个评价指标，分组标题行仅起分隔作用，可对照同一指标列观察情绪表达与语音质量的变化。

| Methods | N-DMOS (↑) | E-DMOS (↑) | WER (↓) | MCD (↓) | EAcc-e2v (↑) | ESim (↑) | EMargin (↑) | EAcc-SV (↑) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ablations on Affective-Cognitive Empathy Understanding |  |  |  |  |  |  |  |  |
| Abl.1 w/o Cognitive Empathy | 3.967 ± 0.038 | 3.598 ± 0.015 | 8.14 | 6.217 | 55.52 | 97.31 | 54.78 | 54.25 |
| Abl.2 w/o Affective Empathy | 3.957 ± 0.030 | 3.649 ± 0.034 | 7.77 | 6.199 | 54.80 | 97.34 | 54.63 | 53.70 |
| Abl.3 w/o Empathy Coordination | 3.826 ± 0.040 | 3.565 ± 0.017 | 11.44 | 6.227 | 50.92 | 97.30 | 51.87 | 52.90 |
| Abl.4 w/o Affective & Cognitive | 3.912 ± 0.013 | 3.544 ± 0.022 | 7.54 | 6.402 | 50.15 | 97.20 | 52.74 | 52.48 |
| Ablations on EmoGRPO-based Speech Generation |  |  |  |  |  |  |  |  |
| Abl.5 w/o Quality Reward | 3.819 ± 0.012 | 3.622 ± 0.042 | 8.09 | 6.297 | 57.68 | 97.32 | 57.30 | 54.45 |
| Abl.6 w/o Affective Reward | 3.927 ± 0.027 | 3.613 ± 0.029 | 7.05 | 6.199 | 51.91 | 97.32 | 52.19 | 50.00 |
| Abl.7 w/o EmoGRPO | 3.908 ± 0.041 | 3.567 ± 0.015 | 7.19 | 6.286 | 49.86 | 96.50 | 53.61 | 50.95 |
| Abl.8 w/o SFT | 3.777 ± 0.025 | 3.677 ± 0.030 | 9.15 | 6.261 | 56.14 | 97.31 | 55.57 | 56.80 |
| Janus-Talker | 4.091 ± 0.018 | 3.883 ± 0.020 | 6.71 | 6.170 | 61.53 | 97.45 | 60.43 | 55.73 |

第一组中，仅保留情感感知的 Abl.1 与仅保留认知推理的 Abl.2 的 EAcc-e2v 分别为 55.52 与 54.80，均低于完整模型的 61.53；直接汇总两路的 Abl.3 的 EMargin 为 51.87，低于完整模型的 60.43；去掉全部理解的 Abl.4 的 E-DMOS 为 3.544，为同列展示中的最低值。两路分别捕捉即时情感变化与深层心理需求，缺少任一路或缺少一致性判断与互补讨论都会削弱指导语音生成的共情依据。

第二组中，去掉质量奖励的 Abl.5 的 WER 为 8.09，高于完整模型的 6.71；去掉情感奖励的 Abl.6 的 EAcc-e2v 为 51.91，EMargin 为 52.19，EAcc-SV 为 50.00，均低于完整模型的 61.53、60.43 与 55.73；去掉 EmoGRPO 的 Abl.7 的 EAcc-e2v 为 49.86，ESim 为 96.50，同样低于完整模型的对应结果，说明质量约束与情感偏好分别维持可懂度与情绪表达。

对照表中 Abl.8 与完整模型两行，省去监督微调后，听测自然度下降，词错误率上升。SenseVoice 测得的情绪分类准确率略有改善，但这项改善没有伴随更好的语音质量。作者据此指出，监督微调为策略优化提供了稳定的初始化。

#### 推理策略与子奖励的进一步验证

为验证双路协调是否优于单路可解释推理，原文比较完整模型与单路心智理论变体及单路思维链变体。下表保留三行与 4 个情绪指标，均为越高越好的情绪准确率、相似度与间隔度量，可重点观察目标情绪与非目标情绪之间置信差距的变化，该差距反映生成语音在情绪空间中的区分程度。

| Methods | EAcc-e2v (↑) | ESim (↑) | EMargin (↑) | EAcc-SV (↑) |
| --- | --- | --- | --- | --- |
| Janus-Talker | 61.53 | 97.45 | 60.43 | 55.73 |
| w/ ToM | 51.19 | 97.32 | 50.40 | 52.48 |
| w/ CoT | 49.34 | 97.11 | 49.13 | 54.55 |

完整模型在 EAcc-e2v、ESim、EMargin 与 EAcc-SV 上分别为 61.53、97.45、60.43 与 55.73，均为同列最高。心智理论变体对应为 51.19、97.32、50.40 与 52.48，思维链变体为 49.34、97.11、49.13 与 54.55，其中 EMargin 差距最为明显，表明经过一致性判断与互补讨论或冲突辩论的双路指导更具区分度。该对比未涉及主观听测与可懂度，结论限于情绪分类与相似性层面。

下图进一步拆解三项情感子奖励的分工，可先观察每个扇区内四根柱的长度排序，再看完整模型在哪些扇区保持最长。在 EAcc-e2v、ESim 与 EMargin 3 个扇区中，完整模型分别为 61.53、97.45 与 60.43，均保持最长；去掉对应子奖励后分别降至 51.89、96.98 与 53.06，图中以不同颜色区分最好与最差，3 组变化说明每项子奖励主导各自对应的指标。

[![原论文 Figure 3：Analysis results of affective sub-rewards.](https://arxiv.org/html/2612.09697v1/janus-sub_aff_reward.png)](https://arxiv.org/html/2612.09697v1/janus-sub_aff_reward.png)

*论文图 3：三项情感子奖励消融的环形柱状图：蓝色最好红色最差，完整模型多扇区最长（原论文 Figure 3）。*

图 3 的 EAcc-SV 扇区给出了不同变体的读数。完整模型为 55.73，去掉准确率奖励为 48.21，去掉相似度奖励为 54.95，去掉置信差奖励为 56.00。去掉准确率奖励的变体在这一扇区排在末位，去掉置信差奖励的变体略占优势。三项子奖励分别约束目标情绪识别、与参考语音的情绪相似性，以及目标情绪和其他情绪之间的置信差距。

### 结论成立的前提、未验证的条件与工程选型建议

上述结论成立依赖若干前提。数据层面为 NCSSD-EmCap 的域内划分，未验证跨语种、跨场景、含噪录音与长对话外推下的稳定性。指标层面主观部分依赖 30 名评价者的 DMOS 打分，客观情绪部分依赖 emotion2vec 与 SenseVoice 两个打分器，缺少独立的人工 ABX 与神经代理如 UTMOS、DNSMOS 的交叉核验，若打分器与人耳偏好背离，排序可能变化。统计层面虽报告 p 值小于 0.001 与 95% 置信区间，但未给出多次随机种子的方差，单次划分的最优需谨慎外推。

代价层面同样明确。多智能体调用是主要开销，每条目标语句需依次运行感知、推理、一致性评估、讨论或辩论与调和，Qwen3-Omni 的平均推理耗时为 12.20，高于 Kimi-Audio 的 7.02。训练侧需在 2 张 NVIDIA A100 GPU 上先做有监督微调，再以提示批大小与组大小均为 4 做组相对优化，组内需解码 4 路波形并调用两个打分器。原文未披露端到端实时率、首包延迟与显存占用，流式分块与缓存策略也未说明，车载与机器人等具身场景的直接部署尚未验证。

复现核对需区分三件事。代码是否开源、权重是否提供下载、系统是否可直接运行，在原文与本次核验中均未发现可确认可用的公开链接，不可视为已公开。附录给出关键线索：A.1 补充实现细节，A.2 与 A.3 说明基线与消融变体的构造，A.4 说明指标定义，A.5 给出 6 个提示词全文，B 补充参考模型、奖励超参、讨论与辩论案例及思维链与心智理论变体的实现，C 讨论局限与未来工作。复现时应严格采用 8 : 1 : 1 划分、Adam 学习率 1e-5 与组大小 4 的设置，并固定解码与打分器版本，否则情绪间隔等小数点后 2 位的差异难以对齐。

工程选型上，若目标是同时保自然度与情绪区分度，可优先采用双路理解加协调再加质量与情感联合奖励的完整流程，并保留有监督微调作为初始化。若对延迟敏感，可考虑推理更快的智能体，但需接受情绪准确率与间隔的回落，并实测端到端耗时。若只求可懂度，质量奖励不可去掉。若有试听条件，建议对照基线重点听目标句在安抚的高兴与坚定支持立场下的韵律差异，而不只看单句是否响亮，以此判断调和表达是否真正落地。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长、码率、通道数与特征维度，生成链路为文本语音语言模型预测语音词元序列，再经流匹配解码器与 HiFi-GAN 声码器还原波形，可懂度以 SenseVoice 转写计算词错误率，情绪以 emotion2vec 表征计算准确率、相似度与间隔，未给出前瞻延迟与实时率。
- **训练与评测数据**：训练与评测均使用 NCSSD-EmCap 数据集，由 DailyTalk、NCSSD 与 MultiDialog 构建，约含 384 小时语音、18,580 个对话与 245,984 条语句，平均每对话 13.2 轮，覆盖 25 名说话人，男性说话人语句 124,599 条，女性说话人语句 121,385 条，按 8 : 1 : 1 划分为训练、验证与测试集，语种为英语对话，评价者具备英语能力。
- **算力与训练耗时**：使用 2 张 NVIDIA A100 GPU 训练，以 Adam 优化器与 1e-5 学习率优化，有监督微调阶段使用动态组批与 2 步梯度累积，组相对优化阶段提示批大小与组大小均为 4，共情智能体采用 Qwen3-Omni 等大语言模型以提示方式运行，未披露总步数与耗时。
- **核心超参数与配置**：有监督微调遵循 CosyVoice2 范式优化负对数似然，组相对优化对同一输入采样 4 个候选并做组内归一化，总奖励为质量奖励与情感奖励加权，质量侧含缩放系数，策略更新含截断阈值与散度系数，原文仅给出符号，未披露具体数值。
- **推理速度与部署开销**：原文未披露实时率、首包延迟、吞吐与显存占用，共情侧报告平均推理耗时，Qwen3-Omni 为 12.20，Kimi-Audio 为 7.02，Step-Audio-R1 为 13.54，单位未标注，解码侧需经文本语音语言模型、流匹配解码器与 HiFi-GAN 声码器，组相对训练时每步需解码 4 路波形并调用 SenseVoice 与 emotion2vec 打分，推理时候选数与采样步数未披露。
- **开源产物与协议状态**：原文未披露代码、权重、数据下载链接与演示页的公开状态，本次核验未发现可确认可用的作者资源，不可视为已公开，复现需依据附录实现细节、提示词与基线说明自行搭建。
- **附录与补充材料要点**：附录 A.1 补充实现细节，A.2 与 A.3 说明基线与消融变体构造，A.4 定义主客观指标，A.5 给出 6 个共情提示词全文，附录 B 补充参考模型选择、奖励超参、讨论与辩论案例及思维链与心智理论变体实现，附录 C 讨论局限与未来工作，未提供额外定量主表之外的核心结论。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.09697v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在开源NCSSD-EmCap上对比6个先进基线，N-DMOS与E-DMOS分别升至4.091与3.883并附95%置信区间。

- 核心优势：8组直接消融覆盖双路由、协调与奖励阶段，去协调后EMargin降至51.87因果证据明确。

- 核心优势：将单次共情判断拆为快速感知、三步认知推理与一致性讨论辩论协调，再以质量情感奖励优化机制清晰可验证。

- 主要短板：Qwen3-Omni推理耗时12.20未注明时间单位且未报告RTF、延迟与显存成本，无部署实测支撑。

- 主要短板：结论仅在NCSSD-EmCap单数据集验证，未覆盖跨语言与实时交互，且客观指标缺置信区间与检验细节。

- 主要短板：奖励权重α与β、缩放因子γ与裁剪阈值等关键取值及智能体微调边界与提示细节均未披露。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
