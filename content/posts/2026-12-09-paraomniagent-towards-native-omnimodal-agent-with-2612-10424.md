---
title: "ParaOmniAgent: Towards Native Omnimodal Agent with Active Tool Use and Parallel Collaboration"
date: 2026-12-09
draft: false
tags: [音视频问答, 文本查询视频时段检索, 工具增强与约束解码, 可验证奖励强化学习]
categories: [论文速递]
description: "针对长视频稀疏证据在受限上下文下难以兼顾时间覆盖与采样密度的问题，ParaOmniAgent 以思考行动观察循环结合直接感知保留与隔离子智能体并行委派及代价感知取数，并经混合监督微调与联合主从组序列策略优化，在多类长视频基准上超越端到端基线并以更少总词元与帧数完成推理，但推理延迟仍达百秒级且依赖可验证奖励与受限工具集。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10424"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "主动取证与并行分工如何破解长视频上下文瓶颈"
paper_digest_original_title: "ParaOmniAgent: Towards Native Omnimodal Agent with Active Tool Use and Parallel Collaboration"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10424v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10424v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10424v1.pdf"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"task","id":"task.video-moment-retrieval","label":"文本查询视频时段检索"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长视频稀疏证据在受限上下文下难以兼顾时间覆盖与采样密度的问题，ParaOmniAgent 以思考行动观察循环结合直接感知保留与隔离子智能体并行委派及代价感知取数，并经混合监督微调与联合主从组序列策略优化，在多类长视频基准上超越端到端基线并以更少总词元与帧数完成推理，但推理延迟仍达百秒级且依赖可验证奖励与受限工具集。"
paper_digest_reader_sections: [{"heading":"长视频稀疏证据与受限上下文下的取证矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"思考行动观察循环与按需取证总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"直接感知工具、并行子任务分工与多模态记忆","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混合监督微调与联合主从组序列策略优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"音频视觉与纯视觉基准上的精度与开销对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"训练阶段、并行执行与推理步数的归因拆解","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Keda Tao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuxuan Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhenghao Xing"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Minghao Han"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Wenjie Du"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qize Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yunfei Chu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yangze Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Pheng-Ann Heng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jin Xu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Huan Wang"}]
paper_digest_abstract_sha256: "9a2278c17342be83e597c4218208a2a891ff880f989ee4f410635a8918430adf"
paper_digest_sidecars: {"citation.bib":{"sha256":"64c88f58b7d3a8c01ee4705327a67302f4fbb3c44a37f3f9f5f0dd2f73d4a6b6","url":"/audio-research-portal/client/papers/2026-12-09/2612-10424/citation.bib"},"citation.json":{"sha256":"21cf28709e5aecc90be34df064b30235f8cb2d6e65210d77a8a868934224d8e1","url":"/audio-research-portal/client/papers/2026-12-09/2612-10424/citation.json"},"citation.ris":{"sha256":"02c9d21a507b03f71f794be55c90115064cc13d45b2bf3b6d1bdc1d554f74a38","url":"/audio-research-portal/client/papers/2026-12-09/2612-10424/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"00c6697ef6030b5462e53dca652350b5fedb59be883bcce3e8073c15b9b1de35","url":"/audio-research-portal/client/papers/2026-12-09/2612-10424/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f6e02bd6e8e73c37f2579a85e0b86a9ca5aabde5a8dfbc3603ec543012752e58"
paper_digest_api_reader_plan_sha256: "4a220ec71dc19f2b5163d4533f9c5538f7bd05638f1b8c7242340972eacbe1fa"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d37eb30bc81b91ce89976c6be07307e72b92fd05fea05520dcf3830be6364161"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "63b70e7535ab97448de39d40542fc6ee10874893bca6fc1fe07d056010051ba8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "96d8782452d2753a9ebb55686512157b71d17b0c58463eed7adf56db1d05dbe0"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2839cef0622c01f1dc049b43fc813834fb1ec468046be582659be1a069967cc4"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 主动取证与并行分工如何破解长视频上下文瓶颈

> 英文题目：*[ParaOmniAgent: Towards Native Omnimodal Agent with Active Tool Use and Parallel Collaboration](https://arxiv.org/abs/2612.10424v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)；[文本查询视频检索](/audio-research-portal/papers/?concept=task.text-video-retrieval) → [文本查询视频时段检索](/audio-research-portal/papers/?concept=task.video-moment-retrieval)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.9/10** | 创新 8.2/10 | 技术严谨 6.4/10 | 实验充分 8.4/10 | 清晰度 7.0/10 | 影响力 7.6/10 | 开源 6.0/10 | 可复现 6.1/10 | 工程/实践 7.9/10


## 👥 作者与机构

- Keda Tao：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuxuan Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhenghao Xing：机构信息未能在本次解析中与作者逐人可靠绑定
- Minghao Han：机构信息未能在本次解析中与作者逐人可靠绑定
- Wenjie Du：机构信息未能在本次解析中与作者逐人可靠绑定
- Qize Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Yunfei Chu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yangze Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Pheng-Ann Heng：机构信息未能在本次解析中与作者逐人可靠绑定
- Jin Xu：机构信息未能在本次解析中与作者逐人可靠绑定
- Huan Wang：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 长视频理解要在有限上下文预算内定位并整合稀疏证据，输入为数分钟至 4 小时的音视频流与自然语言查询，输出为答案与时间区间。主流全模态大模型多用预设采样的被动感知，稀疏证据使代价精度权衡尖锐。图像思考类智能体引入裁剪缩放工具，却仍依赖初始稠密扫描定位候选，时长与采样密度矛盾未解；控制器式模块路线经文本中介解耦感知与推理，丢失细粒度音视细节。若多轮保留原始媒体则上下文迅速耗尽，如何按需取证仍是开放挑战。

**核心思路与方法架构：** 与端到端被动采样的 Qwen3.5-Omni-Flash 基线相比，增量是把媒体获取纳入动作空间并以并行子智能体分流感知，再以联合优化同时训练编排与感知。单样本沿思考动作观察循环推进，按需调用直接感知或委派子任务，或终止作答。直接感知由 Sample_Frames、Get_Audio 与 Get_Clip 承担，动作显式指定时间区间、采样率与分辨率，获取的原始媒体直接追加进主上下文以支持跨轮整合；委派时主智能体为子任务配发提示与媒体参数，子智能体在隔离上下文中以共享主干生成简短文本发现并返回，同一轮内不混用两类工具。两阶段训练先以混合多轮轨迹做监督微调习得工具调用，再以 JMS-GSPO 把主轨迹组相对优势选择性继承给对应子轨迹，以稀疏任务结局奖励联合优化，无需手工中间奖励。

**关键实验与核心代价：** 论文报告四类任务平均绝对增益在 VQA、TG、AVQA 与 L-AVQA 上分别为 8.3、16.2、5.8 与 12.4 个百分点且总 token 更少。具体可核对比较中，LVOmniBench 上 ACC 从基线 44.5 变为 55.2，VideoMME-V2 上 ACC 从 40.3 变为 54.4，均高于 Qwen3.5-Omni-Flash 端到端基线。在 VideoOdyssey AV 上 ACC 从 48.0 变为 60.5，高于基线；OmniCompass-AV 时间定位文本条件从 25.4 变为 39.0，文本加图像条件从 21.9 变为 40.8。代价侧，LVOmniBench、VideoMME-V2 与 LVBench 上总 token 分别降为基线的约 1.6、2.0 与 1.7 分之一；OmniVideoBench 上并行委派把平均推理步数从 10.9 降至 7.7，整体时延从 237.8 秒降至 161.6 秒。消融显示 JMS-GSPO 在多基准上高于仅优化主体的普通 GSPO，普通 GSPO 在 VideoMME Long 上从 76.6 回落至 76.0，印证联合优化必要。

**适用边界与深读导览：** 结论成立依赖查询可分解为可委派子任务且主动取证能命中稀疏证据，评测覆盖数分钟至 255 分钟问答与定位，未覆盖强噪声、实时交互与超长记忆管理。TG 文本条件上本文 39.0 超过 Gemini-4-Argon 的 38.6，但文本加图像条件 40.8 仍低于该模型的 42.0，SOTA 仅限智能体与静态范围。值得深读的是代价感知采样与并行委派如何在主上下文受限下分工，以及结局奖励经优势继承同时塑造编排与感知的权衡，可对照按需扫描与音频先定位再视觉验证等案例理解 token 节省来源。

## 🔗 开源与复现资源

- 论文所列链接：<https://kd-tao.github.io/ParaOmniAgent/> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/KD-TAO/ParaOmniAgent> — 链接可访问（HTTP 200）；README 已验证包含安装文档（未见推理、微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长视频稀疏证据与受限上下文下的取证矛盾

长视频理解的输入是一段完整视频 \(\mathcal{V}\) 与一个自然语言问题 \(q\)，输出是选择题答案、开放回答或时间区间。本文覆盖四类任务：纯视觉问答、时间定位、音频视觉联合推理与长音频视觉推理，视频时长从数分钟延伸至 4 小时。关键证据往往只占极小片段，例如在 2 小时球赛中定位第十分的得分球员，模型必须在受限上下文预算内先定位再细看。

被动端到端范式的矛盾在于计算开销随空时输入线性增长，而稀疏证据要求同时保证时间覆盖与采样密度。预设均匀采样要么漏掉关键瞬间，要么因帧数过多超出上下文窗口。即使引入高效词元压缩或在线记忆，依然无法按推理需求动态调整取数位置、模态与粒度，代价与细粒度之间的权衡难以根本缓解。

已有智能体路线各有瓶颈。借助放大裁剪的思考型方法仍依赖初始稀疏扫描决定观察位置，视频越长定位越粗。以大模型为控制器调用外部工具的路线将感知与推理分离，中间文本摘要丢失细粒度视听细节。原生主动尝试若每轮都保留原始媒体，上下文迅速溢出，只能退回纯文本中间表示，跨轮细粒度整合能力受限。

ParaOmniAgent 的目标是让同一全模态大模型学会如何观察。模型按查询与已累积证据主动选择看帧、听音频或看同步片段，直接获取的原始媒体保留在多模态上下文中供跨轮整合。同时将可独立处理的局部任务并行委派给子智能体，后者只回传简洁文本。通过代价感知机制调节采样密度与分辨率，模型在有限预算内分配感知与推理资源。

### 思考行动观察循环与按需取证总体设计

整体流程是思考行动观察循环。共享参数 \(\pi_{\theta}\) 同时支撑主智能体编排与子智能体感知，主记忆 \(\mathcal{M}_{k}\) 保存问题、先前推理、工具调用与已获观察。每一步策略先生成推理片段 \(z_{k}\) 再给出动作 \(a_{k}\)，三选一为直接感知、批量并行委派或终止作答。推理片段负责指出证据缺口，动作负责落实取数方式。

下图自上而下呈现了该循环的完整链路，建议对照阅读。顶部是视频与音频时间线及候选区间框，中部是代价感知取数的三个可调参数，底部左侧是三个直接感知工具，右侧是并行工具调用与文本回传，中央是携带记忆的主智能体。先看清媒体如何流入记忆，再看两种路径在上下文中的不同去向。

[![原论文 Figure 2：Overall framework of the proposed ParaOmniAgent.](https://arxiv.org/html/2612.10424v1/ParaOmniAgent.png)](https://arxiv.org/html/2612.10424v1/ParaOmniAgent.png)

*论文图 2：思考行动观察循环下直接感知与并行委派双路径及代价感知取数示意（原论文 Figure 2）。*

直接感知路径将请求的帧、音频或同步片段以原始词元形式送入主记忆，支撑后续细看与跨轮证据融合。委派路径由主智能体为每个子任务编写提示词并指定媒体范围，子智能体在隔离上下文中分析，媒体本身不进入主记忆，只有简洁文本结论回传。同一轮内不得混用两类工具，主智能体据此在精度需求与上下文开销之间切换。

以 2 小时决赛视频追问胜负原因为例，流程按序推进。第一步主智能体从片尾低分辨率取帧发现颁奖镜头，第二步转向 25 分钟至 30 分钟区间复核，第三步对 26 分钟至 27 分钟调用同步片段听解说并看点球。代价感知参数为区间 \([t_{s},t_{e}]\)、帧率 \(f_{v}\) 与分辨率 \(\rho\)，音频约 7 词元每秒，单帧按清晰度约 64、128 或 384 词元。下列公式刻画了每步决策的计算目标，符号中 \(k\) 为轮次，\(\mathcal{M}_{k}\) 为当前记忆。

\[(z_{k},a_{k})\sim\pi_{\theta}(\cdot\mid\mathcal{M}_{k}).\]

该式的物理直觉是按需取证而非一次性全量灌入，策略以记忆为条件同时决定想什么与做什么。若记忆为空则退化为无差别先验扫描，若记忆已含候选时刻则集中火力加密采样。极端下动作空间退化为直接作答，输出终止循环。正常输出的推理与动作驱动下游工具执行，执行结果追加为新观察，梯度在训练阶段经奖励回传同时塑造高层编排偏好。

### 直接感知工具、并行子任务分工与多模态记忆

三个直接工具分工明确。Sample_Frames 负责按区间与帧率取视觉帧，Get_Audio 负责取音频段，Get_Clip 负责取同步视听片段。调用时必须指定起止时间、采样密度与分辨率，单次视觉调用上限为 128 帧，音频单次上限为 20 分钟，同步片段单次上限为 10 分钟。三档分辨率像素上限分别为 131,072、262,144 与 786,432，主从双方均受此约束，模型在粗扫与细看之间自主选档。

并行委派将局部可解工作外包。每轮最多发起 5 路并行子调用，类型分为帧、音频与片段 3 种。主智能体为第 \(j\) 个子任务提供提示词 \(x_{k,j}\) 与媒体参数，子智能体基于分配媒体 \(v_{k,j}\) 在隔离上下文中独立分析。指定媒体不进入主记忆，只有文本结论 \(s_{k,j}\) 回传，数量记为 \(\eta\)。音频适合大范围时间搜索与语音理解，帧适合视觉细节，同步片段适合需视听对齐的判断。

多模态记忆的更新规则是追加而非覆盖。非终止动作的观察 \(o_{k}\) 拼接到历史之后，直接感知时为原始媒体词元，委派时为文本序列。推理时最大交互为 96 轮，上下文窗为 256K 词元，得益于隔离设计主平均上下文低于 64K 词元。训练中超过 72K 词元的轨迹被屏蔽，格式错误立即终止并记 0 分。下列公式刻画子智能体单次感知的计算目标，其中 \(\theta\) 为共享参数。

\[s_{k,j}\sim\pi_{\theta}(\cdot\mid x_{k,j},v_{k,j}),\qquad j=1,\ldots,\eta,\]

该式的直觉是将重型感知卸载到隔离上下文，主智能体只保留轻量结论。若提示词空洞或媒体区间过大，子报告易遗漏细节或时间漂移，此时必须用直接感知复核。若子报告冲突，系统提示要求交叉验证视听一致性。子输出一方面作为主决策的新证据，另一方面在联合优化中继承父轨迹优势，直接参与共享参数的梯度更新，从而同时打磨局部感知质量。

### 混合监督微调与联合主从组序列策略优化

混合监督微调为模型装配基本工具能力。训练语料含 34,000 条多轮智能体轨迹与 27,000 条单轮子任务样本，前者覆盖直接取数、并行委派与证据整合的完整链路，后者截取自轨迹中的委派片段。来源包括 LongVideo-Reason、LongVALE、Inf-Stream、CinePile 与自标注音频视觉问答。两阶段过滤先校验答案准确、格式与工具语法，再用评估器剔除幻觉与弱支撑推理，子数据重点过滤时间错位。监督微调在 32 张 A100 上进行 4 轮次，学习率为 0.000001。

强化学习聚焦难例并引入长度意识。训练查询特意挑选经多次采样仍不稳定答对的样本，组大小为 8，全局批量为 512，在 64 张 H100 上优化 72 步，学习率为 0.0000003。奖励由格式分与答案准确或区间交并比构成，无效轨迹记 0 分，另对组内正确且短于均值的轨迹给予长度奖励。下图展示了组内优势计算与继承更新的闭环，建议先看奖励到优势的汇聚，再看优势如何分发给子轨迹。

[![原论文 Figure 3：Joint Main-Sub Group Sequence Policy Optimization (JMS-GSPO) for our proposed ParaOmniAgent.](https://arxiv.org/html/2612.10424v1/RL-FIG.png)](https://arxiv.org/html/2612.10424v1/RL-FIG.png)

*论文图 3：联合主从组序列策略优化中优势继承与共享参数更新流程（原论文 Figure 3）。*

右侧流程显示每组轨迹先算最终奖励，再中心化得到组相对优势 \(A_{i}\)，被选中的子报告直接继承父轨迹优势，无需手工设计中间奖励。为避免将主智能体后续失误归咎于感知，仅保留父轨迹正确且优势为正的子报告，每批至多 128 条。下列公式刻画了这种选择性继承，其中 \(\mathcal{S}_{i}\) 为第 \(i\) 条轨迹中被选中的子调用集合。

\[A_{i,k,j}^{\mathrm{sub}}=A_{i},\qquad(k,j)\in\mathcal{S}_{i},\]

继承的物理含义是任务成败共同担责，感知好坏由最终答案反推。若父轨迹失败或优势为负，对应子报告不参与更新，从而切断噪声回传。若全部子报告都被选中，优化将退化为平均分摊，筛选机制保证了信用分配的稀疏性。该信号与主轨迹优势同源，驱动共享参数同时改进提示词制定与局部感知。联合目标将两部分损失加权相加，其中 \(\lambda_{\mathrm{sub}}\) 为 0.1，\(\theta\) 为共享参数。

\[\mathcal{L}_{\mathrm{JMS\text{-}GSPO}}(\theta)=\mathcal{L}_{\mathrm{GSPO}}^{\mathrm{main}}(\theta)+\lambda_{\mathrm{sub}}\,\mathcal{L}_{\mathrm{GSPO}}^{\mathrm{sub}}(\theta).\]

联合目标的直觉是编排与感知必须协同进化，权重 0.1 防止子优化喧宾夺主。极端下权重为零退化为仅优化主决策的香草版本，子参数冻结或被动同步，局部感知得不到直接梯度。正常训练中主损失塑造何时取数与何时委派，子损失塑造给定提示与媒体下的细粒度判断。两类梯度汇入同一组参数，使模型既学会制定搜索策略，也学会执行搜索。

### 音频视觉与纯视觉基准上的精度与开销对比

评测覆盖四类任务与数分钟至 4 小时的时长。音频视觉推理选用 OmniVideoBench、WorldSense 与 OmniCompass-AV 选择题，长音频视觉推理选用 LVOmniBench、VideoOdyssey-AV 与 VideoMME-V2，时间定位在 OmniCompass-AV 上以交并比衡量，另有纯视觉 VideoMME、LVBench 等。比较对象包括闭源旗舰、已评测智能体与静态模型，基线为 Qwen3.5-Omni-Flash 端到端，总开销计入主从全部词元与推理开销。下表截取音频视觉主结果的代表列，完整原表另含多列细分。

| Model | LVOmniBench Avg. | VideoMME-V2 Avg Acc | VideoOdyssey-AV Avg. | OmniCompass-AV TG |
| --- | --- | --- | --- | --- |
| Qwen3.5-Omni-Flash | 44.5 | 40.3 | 48.0 | 25.4 / 21.9 |
| ParaOmniAgent (Ours) | 55.2 | 54.4 | 60.5 | 39.0 / 40.8 |
| Δ over Baseline | +10.7 | +14.1 | +12.5 | +13.6 / +18.9 |

在该子表中，本方法在 LVOmniBench 上达到 55.2，对基线 44.5 提升 10.7 个百分点。在 VideoMME-V2 上达到 54.4，对基线 40.3 提升 14.1 个百分点。在 VideoOdyssey-AV 上达到 60.5，对基线 48.0 提升 12.5 个百分点。时间定位同样从 25.4 与 21.9 提升至 39.0 与 40.8。同期闭源旗舰 Gemini-4-Argon 仍以 75.0 与 77.3 等领先，说明本方法是在已评测智能体与静态模型中的最优，而非全面超越闭源。下表转向纯视觉基准的代表列。

| Model | VideoMME ALL | LVBench Avg. | VideoOdyssey-V Avg. | VideoZero Level 3 |
| --- | --- | --- | --- | --- |
| Qwen3.5-Omni-Flash | 77.6 | 58.7 | 50.2 | 9.2 |
| ParaOmniAgent (Ours) | 81.8 | 69.5 | 63.6 | 14.0 |
| Δ over Baseline | +4.2 | +10.8 | +13.4 | +4.8 |

纯视觉子表中，本方法在 VideoMME 全部集上达到 81.8，对基线 77.6 提升 4.2 个百分点。在 LVBench 上达到 69.5，对基线 58.7 提升 10.8 个百分点。在 VideoOdyssey-V 上达到 63.6，对基线 50.2 提升 13.4 个百分点。在 VideoZero 第三级上达到 14.0，对基线 9.2 提升 4.8 个百分点。长视频增益明显大于短视频，符合按需加密采样的设计预期。下图从帧效率视角补充同一现象。

[![原论文 Figure 8：Frame usage and accuracy on OmniVideoBench.](https://arxiv.org/html/2612.10424v1/videomme_frames.svg)](https://arxiv.org/html/2612.10424v1/videomme_frames.svg)

*论文图 8：OmniVideoBench 上帧数与精度的散点对比及静态趋势拟合（原论文 Figure 8）。*

散点横轴为帧数纵轴为得分，虚线为静态模型的最小二乘拟合趋势。本方法以 285 帧达到 52.3%，较基线 44.3% 高 8.0 个百分点，同时少用 42.9% 的帧，显著偏离趋势线上方。结合词元统计，在三组长视频基准上总开销分别降至约 1.6 倍、2.0 倍与 1.7 倍，主智能体单独开销下降更明显。这表明并行委派将重型感知隔离，主上下文只保留轻量文本，从而以更少输入实现更高精度。

### 训练阶段、并行执行与推理步数的归因拆解

为分离两阶段贡献，对比从基线经混合监督微调到强化学习的链路，并引入香草组序列策略优化的两种子参数处理。其一冻结子参数，其二被动同步主参数而不给子轨迹直接梯度。下表截取两组基准的代表结果，完整原表含相同三列。先看监督微调是否装配基本调用能力，再看联合优化是否带来额外增益。

| Method | VideoMME Long | OmniVideoBench Long |
| --- | --- | --- |
| Qwen3.5-Omni-Flash | 73.1 | 43.1 |
| + Agentic SFT Mixed | 76.6 | 48.5 |
| + Vanilla GSPO (F) | 76.0 | 50.6 |
| + JMS-GSPO | 77.6 | 51.9 |

混合监督微调已将 VideoMME 长视频子集从 73.1 提至 76.6，将 OmniVideoBench 长视频子集从 43.1 提至 48.5，奠定工具调用基础。香草版本在冻结处理下分别达到 76.0 与 50.6，虽有提升但未达联合优化的 77.6 与 51.9。联合优化在两列均为最高，表明仅优化主决策会留下感知短板，直接优化子轨迹才能释放协同。下表转向并行执行的开销对比。

| Setting | Parallel | Average Steps | Overall Latency (s) |
| --- | --- | --- | --- |
| Ours w/o Para | 1 | 10.9 | 237.8 |
| Ours w/ Para | 5 | 7.7 | 161.6 |

并行 5 路对比串行 1 路的设置下，平均步数从 10.9 降至 7.7，总体延迟从 237.8 秒降至 161.6 秒。步数与延迟同步下降说明并行不仅省上下文，还减少轮次等待。下图进一步展示步数随视频时长的变化，横轴为时长分组，纵轴为平均推理步数，多条曲线对应不同基准。

[![原论文 Figure 7：Average reasoning steps of ParaOmniAgent across video duration.](https://arxiv.org/html/2612.10424v1/video_duration_steps.svg)](https://arxiv.org/html/2612.10424v1/video_duration_steps.svg)

*论文图 7：不同基准上平均推理步数随视频时长变化的增长与平缓趋势（原论文 Figure 7）。*

曲线总体随视频变长而上升，短视频多为单次全量感知，长视频需多轮探索。VideoOdyssey-AV 在最长区间出现平缓，表明证据充足即停，不再无界增加调用。音频视觉基准的斜率差异反映了模态策略不同，音频先行在大范围搜索中更省步数。该趋势与帧效率结论一致，共同支撑按需取数与适时终止的设计。

### 适用边界、复现核对与工程选型建议

结论成立依赖可验证奖励与合规性假设。选择题以准确率计分，时间定位以交并比计分，格式分要求工具语法与答案格式同时合规，否则记 0 分。评测未包含人工听测，仅以任务精度与神经代理趋势为据，未报告方差与置信区间。运行异常经重试仍未解决者按开放题 0 分或选择题随机概率计分，失败模式的覆盖仍不完整。

未验证的部署条件集中在记忆、系统与工具三处。超长多小时序列的长期记忆仍被视为未来方向，现有隔离上下文虽降低主开销，但 100 秒级延迟不适合实时交互。算法效率与系统效率的协同优化尚未充分展开，外部工具也未扩展到真实任务链路。在噪声音频、方言口语或快速剪辑视频上的鲁棒性原文未系统评估。

复现核对需区分三件事。代码仓库当前可访问，但说明文档仅覆盖安装部分，权重、数据与一键可运行状态原文未明确说明。基座、训练轮次与优化器等细节已在规格卡汇总，系统提示词原文附录完整给出，推理时工具上限与上下文窗亦有明确约束。建议以仓库实际内容为准，不臆测未公开权重。

工程选型可对照官方演示页的三类行为。短视频且问题简单时直接全量感知最省事，长视频先用音频并行粗筛定位候选，再用高分辨率帧或同步片段复核。子报告之间出现冲突或时间漂移时，必须用直接感知验证，不可直接采信文本。提示词应写清所需信息与模态分工，并坚持由粗到细、先低代价预览再高代价放大的顺序。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：直接感知单次上限为 128 帧，音频段 20 分钟，同步片段 10 分钟，三档分辨率像素上限分别为 131,072、262,144 与 786,432，音频约 7 词元每秒，单帧按清晰度约 64、128 或 384 词元，最大交互 96 轮，上下文窗 256K 词元，主平均低于 64K 词元，原文未披露采样率与帧率数值
- **训练与评测数据**：监督微调含 34,000 条多轮轨迹与 27,000 条单轮子任务样本，来源为 LongVideo-Reason、LongVALE、Inf-Stream、CinePile 与自标注音频视觉问答，强化学习选用多次采样仍不稳定答对的难例与未见复杂查询
- **算力与训练耗时**：监督微调使用 32 张 A100 进行 4 轮次，强化学习使用 64 张 H100 进行 72 步，组大小为 8，全局批量为 512，推理硬件原文未披露
- **核心超参数与配置**：监督微调学习率为 0.000001，强化学习学习率为 0.0000003，格式权重为 0.1，长度奖励上界为 0.02，敏感度为 1，子优化权重为 0.1，每批至多 128 条子报告，仅保留正优势且父轨迹正确者
- **推理速度与部署开销**：并行 5 路时平均 7.7 步与 161.6 秒，串行 1 路时平均 10.9 步与 237.8 秒，长视频总词元较端到端基线下降约 1.6 倍至 2.0 倍，主上下文单独开销更低，显存原文未披露
- **开源产物与协议状态**：代码仓库当前可访问，说明文档仅覆盖安装部分，权重数据与完整可运行状态原文未明确说明，需以仓库实际内容为准
- **附录与补充材料要点**：附录给出工具调用随视频时长变化，帧数与精度散点，音频双重作用分析，截断屏蔽与重试计分规则，完整系统提示词与更多定性案例

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10424v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LVOmniBench 从 44.5 提升至 55.2、VideoMME-V2 从 40.3 提升至 54.4、VideoOdyssey-AV 从 48.0 提升至 60.5，均超越同基座端到端基线与代表性智能体及静态模型。

- 核心优势：JMS-GSPO 在四列消融均为最高且在 VideoOdyssey AV 达 60.5% 超越冻结 59.0% 与同步 56.2%，VideoMME Long 达 77.6% 验证联合优化必要性。

- 核心优势：LVOmniBench、VideoMME-V2 与 LVBench 总 token 分别降为基线约 1.6、2.0 与 1.7 分之一，并行委派使步数从 10.9 降至 7.7、时延从 237.8 秒降至 161.6 秒。

- 主要短板：若计入专有参照，LVOmniBench 55.2、VideoMME-V2 54.4、VideoOdyssey-AV 60.5 仍低于 Gemini-4-Argon，TG 文本加图像 40.8 亦低于其 42.0，SOTA 仅限智能体与静态范围。

- 主要短板：评测均为自动准确率与交并比，未报告人工主观评测，仅以 Qwen3.5-Omni-Flash 为基座验证，未说明跨基座泛化与统计检验。

- 主要短板：JMS-GSPO 仅保留父轨迹正确且优势为正的子报告，每批至多 128 条，可能放大幸存者偏差并影响感知协同无偏性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
