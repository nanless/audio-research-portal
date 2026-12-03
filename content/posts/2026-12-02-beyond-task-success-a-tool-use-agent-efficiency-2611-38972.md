---
title: "Beyond Task Success: A Tool-Use Agent Efficiency Benchmark"
date: 2026-12-02
draft: false
tags: [通用多模态问答, 基准设计, 基准测试, 工具增强与约束解码]
categories: [论文速递]
description: "论文针对只看最终成败会掩盖长程工具代价的问题，以 191 个任务加统一执行框架与人类证据图为方法，证明相同正确率可对应相差数倍的调用量与有效交互率，而紧凑执行的代价主要来自无新证据中间操作的增减。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38972"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "超越做对：用证据图衡量工具智能体的有效交互"
paper_digest_original_title: "Beyond Task Success: A Tool-Use Agent Efficiency Benchmark"
paper_digest_arxiv_version: null
paper_digest_arxiv_versioned_id: null
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38972"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38972.pdf"
paper_digest_primary_task: "通用多模态问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.generic-multimodal-qa","label":"通用多模态问答"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文针对只看最终成败会掩盖长程工具代价的问题，以 191 个任务加统一执行框架与人类证据图为方法，证明相同正确率可对应相差数倍的调用量与有效交互率，而紧凑执行的代价主要来自无新证据中间操作的增减。"
paper_digest_reader_sections: [{"heading":"只看是否做对会掩盖长程工具调用的真实代价","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一执行环境与三类评价信号构成的可比流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"证据图把多种工具路线折算为同一套可核验条件","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从调用记录到有效标签的归因与四类划分","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"191 个任务上正确率与有效交互率呈现分离","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"同公司工具偏好相近而组织方式随版本分化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"图覆盖有限与部署条件未验证带来的使用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yu Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuedong Tan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhilin Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhiwei Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zheyuan Deng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hanqi Feng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Wenxiao Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kunyu Peng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Radu Timofte"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Youxing LI"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zixiang Peng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Di Wen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Junwei Zheng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ruiping Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yufan Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Guobin Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Minheng Wu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Wenhao Guo"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhiyuan Ma"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Weitong Kong"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ruodi Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haiwen Sun"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jiazhen Meng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qingshuo Lyu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yanjing Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tingli Qian"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xuan Qi"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chenhao Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiuwen Xi"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Shaojie Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Pei Fu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jin B. Hong"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yanbing Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jian Luan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Barnabas Poczos"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Li Erran Li"}]
paper_digest_abstract_sha256: "64708e4e0a979d85c57328dcaf13587e29b19b8f715e973fdb39147fc4849d49"
paper_digest_sidecars: {"citation.bib":{"sha256":"9621457a1b5a3d2e5ed417e215431cd026d2c4e7a7472ba1c24f1131b1ff6b58","url":"/audio-research-portal/client/papers/2026-12-02/2611-38972/citation.bib"},"citation.json":{"sha256":"9466bc5cbb7510e51076b0ac31f5536265a32fffd03e9729ebca65c7a9602285","url":"/audio-research-portal/client/papers/2026-12-02/2611-38972/citation.json"},"citation.ris":{"sha256":"28fde66cd28c93627631cbf041efb49da678255ba6b11af456d4b86885defe6d","url":"/audio-research-portal/client/papers/2026-12-02/2611-38972/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"915062a2981e35a5faa45922c18f33c4882b6db9daa9d1d99fcbf0cb28343337","url":"/audio-research-portal/client/papers/2026-12-02/2611-38972/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "67f8999d4e407ffb7a76da79f50b310692bb630e573c3b48d5777d3ce4b85979"
paper_digest_api_reader_plan_sha256: "ef5ef92f0641f7fe1bfe4647670082a2e2e1badee94b9f862454786e7ddcd131"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "380048f20fc3e88ac1d7960ff289b6079e5a2511e88c47ec89f879ddad43a119"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "1b26a3f8efc188ac7392c7fd27ca69aeb60ed71a99ab024036bfb18a1eed04b5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4f5e00004c5f5f578467a25dbe23175680dab48c1194df8de5cf2ca6dd947776"
paper_digest_api_reader_author_count: 36
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2379d90830d8385eaa8bc4a4e92240ba0e0036267b64db03892c29a36cf5c58f"
paper_digest_api_reader_resource_count: 4
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 超越做对：用证据图衡量工具智能体的有效交互

> 英文题目：*[Beyond Task Success: A Tool-Use Agent Efficiency Benchmark](https://arxiv.org/abs/2611.38972)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[通用多模态问答](/audio-research-portal/papers/?concept=task.generic-multimodal-qa)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.8/10 | 技术严谨 8.4/10 | 实验充分 8.3/10 | 清晰度 7.1/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 8.5/10 | 工程/实践 7.3/10


## 👥 作者与机构

- Yu Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuedong Tan：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhilin Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhiwei Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Zheyuan Deng：机构信息未能在本次解析中与作者逐人可靠绑定
- Hanqi Feng：机构信息未能在本次解析中与作者逐人可靠绑定
- Wenxiao Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Kunyu Peng：机构信息未能在本次解析中与作者逐人可靠绑定
- Radu Timofte：机构信息未能在本次解析中与作者逐人可靠绑定
- Youxing LI：机构信息未能在本次解析中与作者逐人可靠绑定
- Zixiang Peng：机构信息未能在本次解析中与作者逐人可靠绑定
- Di Wen：机构信息未能在本次解析中与作者逐人可靠绑定
- Junwei Zheng：机构信息未能在本次解析中与作者逐人可靠绑定
- Ruiping Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yufan Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Guobin Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Minheng Wu：机构信息未能在本次解析中与作者逐人可靠绑定
- Wenhao Guo：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhiyuan Ma：机构信息未能在本次解析中与作者逐人可靠绑定
- Weitong Kong：机构信息未能在本次解析中与作者逐人可靠绑定
- Ruodi Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Haiwen Sun：机构信息未能在本次解析中与作者逐人可靠绑定
- Jiazhen Meng：机构信息未能在本次解析中与作者逐人可靠绑定
- Qingshuo Lyu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yanjing Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Tingli Qian：机构信息未能在本次解析中与作者逐人可靠绑定
- Xuan Qi：机构信息未能在本次解析中与作者逐人可靠绑定
- Chenhao Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiuwen Xi：机构信息未能在本次解析中与作者逐人可靠绑定
- Shaojie Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Pei Fu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jin B. Hong：机构信息未能在本次解析中与作者逐人可靠绑定
- Yanbing Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jian Luan：机构信息未能在本次解析中与作者逐人可靠绑定
- Barnabas Poczos：机构信息未能在本次解析中与作者逐人可靠绑定
- Li Erran Li：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 工具智能体在同一文件环境中读写文档、表格、图像、音频与代码，输入为多模态材料与任务规则，输出为可执行校验器认可的交付物与一串工具调用。现有评测多用调用次数与记录 Token 总量描述交互工作量，却无法识别哪一次操作取回了关键事实或生成了支撑后续步骤的中间产物。合法解法也不必遵循单一参考序列，收据总额可用目视检查、光学字符识别或脚本求和得到，单个程序也可替代多次手工操作。若只看最终成功，便无法区分有效组织与重复试错，也难以比较不同家族的外部工作方式。

**核心思路与方法架构：** 为把最终正确性与证据获取联合评估，TAE-Bench 为 191 个任务各配一张人工合并裁决的证据图与可执行判定谓词，兼容目视、识别与编程等不同取证路线。基准包含 148 个常规执行任务与 43 个策略推理任务，所有 27 个模型经同一固定 opencode 基座与共享工具接口运行，在相同指令、初始环境与任务预算下读写同一工作区且全程归档。每次非提交调用依据证据图被唯一标记为有效、冗余、重复或错误，其中经生产与使用链到达已识别证据的准备调用同样记为有效。评估联合报告准确率、有效交互率、平均调用规模、每轮调用数与五分量记录 Token 总量，有效交互率仅在成功且标签完整的正调用运行上按任务平均，调用与 Token 均值则包含失败运行。

**关键实验与核心代价：** 在全部 191 个任务的统一评测中共产生 5,157 条选中运行，策略推理难度显著高于常规执行。在 43 个策略推理任务上，GPT-6 Astra 准确率为 65.1%，高于 GPT-6.1 Terra 的 60.5% 与 Claude Opus 5.5 的 60.5%。在 148 个常规执行任务上，GPT-6 Astra、GPT-6.1 Terra 与 GPT-6.1 Sol 准确率均为 93.2%，高于 Claude Opus 5.5 的 87.8%。相同成功数仍对应差异很大的外部工作量，Astra 在策略组有效交互率为 52.4% 且平均调用为 26.2 次，同家族模型在共同解出任务上使用更相似的工具组合，而高版本通常减少调用与未匹配中间工作。轮次比调用总数更能预测记录 Token 用量，模型内轮次与 Token 的中位 Spearman 相关为 0.96，高于调用的 0.88，拟合斜率均大于 1。构建 TAE-Bench 共花费约 USD 12,000，覆盖任务设计、证据图标注与评测，并包含 191 × 3 合成的 573 条独立人工解法，失败运行平均消耗更多轮次与 Token，中位失败/成功轮次比为 2.08，其 Token 占比超过任务占比。

**适用边界与深读导览：** 上述结论成立依赖共享基座、工具集、初始环境与预算固定的可比条件，记录 Token 为各厂商口径不同的五分量加总，不视为统一物理算力或价格度量。有限证据图可能漏记有用探索，归因结果不主张因果理解，分批与工具偏好差异仍需同模型受控干预验证，策略任务长尾未覆盖与部署延迟等场景亦未验证。读者可沿下方长文查阅证据图构建与归因判定、统一执行环境与指标定义，以及配对节省来源与失败行为分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/SeerRay-Lab/TAE-Bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/datasets/SeerRay-Lab/TAE-Bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/spaces/SeerRay-Lab/TAE-Bench> — 链接可访问（HTTP 200）

- 论文所列链接：<https://seerray-lab.github.io/TAE-Bench/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只看是否做对会掩盖长程工具调用的真实代价

审计报销单的例子最能说明本文的起点。智能体需要把表格中的申报金额、收据照片中的应付总额以及政策文件中的报销规则连起来，才能给出正确结论。一种执行只查看关键条目并完成比对，另一种反复打开同一文件、发起注定失败的查询，最后也提交了相同答案。若只记录最终是否成功，两次运行会得到相同分数，但它们消耗的外部操作量不同，实际获取的证据也不同。

仅用调用次数与记录词元量衡量代价会遇到两个具体障碍。第一，数量本身不说明哪一次调用拿到了关键事实，哪一次生成了可用的中间产物，失败与无关操作也被混在一起。第二，正确做法不止一条固定顺序。收据总额可以用目视、光学字符识别或脚本计算得到，一个程序可以替代多个分散操作，为后续取证做准备的调用也可能不直接返回答案。评价必须容忍这些等价路线，同时区分出真正带来新证据的步骤与重复或错误的工作。

图 1 用同一个任务的两次成功运行把上述矛盾具体化。左侧展示人类证据图下的步骤对照，右侧展示 43 个策略型任务上正确率与有效交互率的散点关系。先看左侧两条路径的证据命中差异，再看右侧为何越靠近右上方越好，有助于理解后文为何把正确率与交互构成拆开报告。该图同时给出有效步骤与冗余步骤的直观定义，为后文 4 类标签做了铺垫。

[![原论文 Figure 1：Same answer, different efficiency.](https://arxiv.org/html/2611.38972v1/teaser_motivation.png)](https://arxiv.org/html/2611.38972v1/teaser_motivation.png)

*论文图 1：同题同分不同路径与正确率和有效交互率分离示意（原论文 Figure 1）。*

左侧同一任务中，GPT-6.1 Sol 仅用 3 次工作调用就命中 2 次新证据，有效交互率达到 67%，而 DeepSeek-V4.1-Flash 用 15 次调用仅命中 2 次，有效交互率仅为 13%，两者最终答案都正确。右侧 43 个策略型任务的散点显示，正确率高的模型未必有效交互率高，横轴为有效交互率，纵轴为任务正确率，越靠近右上方代表两者兼顾。这一分离说明长程任务需要两套刻度，一套判断是否完成，另一套判断外部工作中有多少真正推进了任务。

### 统一执行环境与三类评价信号构成的可比流程

为让不同模型的差异可比，论文固定了执行框架与工具界面。所有模型都经过同一个基于 opencode 的客户端运行，其原生工具被禁用，任何文件访问、计算或检索都必须经过 MCP 服务提供的通用工具。每次比较组内任务指令、初始材料、初始状态、权限与预算保持一致，全部交互完整记录。这种设计把框架差异从模型行为中剥离，使得调用组合与组织方式的差别更可能来自模型自身，而非评测搭建方式的不同。

任务侧共安排 191 个长程多模态任务，其中 148 个为常规执行，43 个为策略推理，材料覆盖文档、表格、图像、音频与代码等形态，另有 106 个全新编写与 85 个来自已有长程基准并补加证据图。每个任务都配有确定性核查器，计算目标是判断提交答案与最终状态是否落在可接受集合中。记提交为 \( \hat{y} \)，最终状态为 \( s_{T} \)，可接受集合为 \( \mathcal{A}_{\tau} \)，参考解为 \( \hat{y}_{\mathrm{ref}} \) 与 \( s_{\mathrm{ref}} \)，核查器输出二值成功与否。

\[\begin{aligned} \displaystyle C_{\tau}(\hat{y},s_{T}) \displaystyle=\mathbf{1}\!\left[(\hat{y},s_{T})\in\mathcal{A}_{\tau}\right], \\ \displaystyle C_{\tau}(\hat{y}_{\mathrm{ref}},s_{\mathrm{ref}}) \displaystyle=1. \end{aligned}\]

该式把完成判断写成集合成员示性函数，直觉是只认结果与状态是否满足全部显式要求，不给中间分。极端情形下，即使智能体中途拿到全部关键证据，只要最终文件缺失或状态被破坏仍判失败，反之多走弯路但终态合格仍判成功。核查输出驱动后文全部汇总，成功集合决定正确率的分子分母，成功且标签完整的运行再进入有效交互率统计。图 2 把从任务构建到指标报告的 5 个环节连成闭环，是理解全文数据流的关键，沿箭头阅读可看清证据条件如何先于运行冻结。

[![原论文 Figure 2：Overview of TAE-Bench. (1) Tasks are composed, checked deterministically, and replayed.](https://arxiv.org/html/2611.38972v1/teb_overview.png)](https://arxiv.org/html/2611.38972v1/teb_overview.png)

*论文图 2：五环流程从任务构建经证据图与统一执行到指标报告（原论文 Figure 2）。*

图中第 1 环完成目标设定、依赖编排与回放验证，第 2 环由 3 位独立求解者的轨迹合并为 191 张版本化证据图，共 11,846 个节点与 25,738 条支撑关系，每个节点绑定一条人类可核验的主张与检查。第 3 环 27 个模型在共享工具目录下运行并归档调用、反馈、产物与轮次，第 4 环对每次非提交调用给出有效、冗余、重复或错误四选一标签，第 5 环分别报告正确率、有效交互率及其互补的冗余率，以及调用规模与资源用量。

### 证据图把多种工具路线折算为同一套可核验条件

证据图不是参考轨迹的逐句改写，而是人类对任务所需证据的独立建模。每道任务由 3 位专家在互不查看对方初始轨迹的条件下完整求解，共得到 573 份人类解答，再把候选主张取并集并回溯到来源。人类合并等价表述、拆分复合事实、从交付物倒推补齐缺失分支，每接纳一个节点都要求有可验证来源、明确任务用途与可执行验收条件，最终全图经过人工复核并版本化冻结。

图的形式化目标是给多种工具路线提供同一套结果条件。记任务为 \( \tau \)，节点集合为 \( V_{\tau} \)，每个节点 \( v \) 对应一条人类审定的主张 \( \phi_{v} \)，配有可执行检查 \( \chi_{v} \)，其支撑父节点集合记为 \( \mathrm{Pa}_{\tau}(v) \)，边集记为 \( E_{\tau} \)。节点检查不要求父节点先被命中，存储顺序只保证拓扑先后，不规定模型的调用顺序，检查输入来自模型可见反馈与关联状态快照。

\[\begin{aligned} \displaystyle G_{\tau} \displaystyle=\left(V_{\tau},E_{\tau},\{\chi_{v}\}_{v\in V_{\tau}}\right), \\ \displaystyle E_{\tau} \displaystyle=\{(u,v)\in V_{\tau}\times V_{\tau}:u\in\operatorname{Pa}_{\tau}(v)\}. \end{aligned}\]

该表示的统计直觉是把语义支撑与实际调用解耦，边记录人类认可的依据关系，检查只看某次观察或状态是否满足条件。极端情形下，若智能体用一次聚合求和替代参考解的分组小计，只要覆盖交付所需的聚合结果即可被认可，无需覆盖全图。若图遗漏了某条有效探索，该探索将得不到信用，论文明确要求审计时区分未被命中的有用调用与被误命中的无关调用。图的输出矩阵直接作为归因器的输入，决定首次命中集合与准备性追溯的起点。

以报销审核子图为例，收据节点与酒精规则节点共同支撑分类节点，收据检查既接受支持性文本替代，也接受相关原图浏览，因此不强制规定必须使用光学字符识别。这种设计保留了工具替代与合并操作的空间，也为后文把准备性文件操作计入有效留了接口。参考实现只提供一种可行基线，智能体完全可以用更少调用超越该基线，图只提供结果条件，最终成败仍由确定性核查器独立判定。

### 从调用记录到有效标签的归因与四类划分

归因的基本单位是模型发出的工作工具调用，最终提交不计入，内部思考与普通回复也不计入。执行会话提供参数、执行状态与实际呈现给模型的文本图像，服务日志与状态快照提供执行证据。只有执行成功且规范化工具名加参数首次出现的调用才进入候选集合，失败调用不占成功集合名额，成功重试仍可参与节点匹配，换工具或换参数但未带来新证据的调用后续会被判为冗余而非重复。

在完整记录上，记首次命中人类证据条件的调用集合为 \( \mathcal{I}^{(0)} \)，识别出的实际产物使用关系为 \( D_{H} \)，其祖先闭包记为 \( \mathrm{Anc}_{D_{H}}(\cdot) \)，有效集合记为 \( \mathcal{I}^{\star} \)，其大小记为 \( U \)。准备性贡献要求存在到达首次命中的可识别链条，仅创建未被使用不给分，一次调用命中多个节点仍只计一次有效，错误与重复调用保留原标签不参与追溯。

\[\mathcal{I}^{\star}=\mathcal{I}^{(0)}\cup\operatorname{Anc}_{D_{H}}(\mathcal{I}^{(0)}),\qquad U=|\mathcal{I}^{\star}|.\]

该式的组织直觉是把直接取证与铺路工作统一计为有效，但铺路必须被下游真正使用。极端情形下，若脚本创建后从未被读取或执行结果从未进入证据链，则不产生准备性信用，若同一事实被不同工具重复获取，只有第一次计分。输出的 \( U \) 与该轮非提交调用总数相除得到单任务有效比例，再在成功且标签完整的任务上平均即为有效交互率，剩余份额对应冗余、重复与错误 3 类，失败轨迹中的局部正确取证仍保留标签但不进入主平均。

每调用四选一标签在冻结版本下统一计算，错误对应执行失败，重复对应成功调用的参数复现，有效对应直接命中或可追溯准备，余下成功非复现调用归为冗余。论文另设独立人工比对协议，用漏判率与多给率衡量自动标签与裁决标签的一致性，并把漏判率不超过 10% 视为可接受，同时要求确认用轨迹不得参与建图与规则校准，修订后必须冻结新版本并换用未参与修订的轨迹重新确认。

### 191 个任务上正确率与有效交互率呈现分离

评测在全部 191 个任务上对 27 个模型各取 1 条选定运行，共 5,157 条轨迹，不挑选最高分重跑，基础设施故障与任务失败分开记录。正确率分母固定为计划任务数，调用规模、每轮调用数与记录词元量同时包含成功与失败运行，有效交互率只在成功且标签完整的正调用运行上按任务平均。记录词元为来源方口径的五项之和，跨厂商不可比为物理计算量或价格，调用计数包含失败但不含最终提交。记模型为 \( m \)，单任务非提交调用总数为 \( T_{m\tau} \)，有效调用数为 \( U_{m\tau} \)，单任务比例为 \( \eta_{m\tau} \)。

\[\begin{aligned} \displaystyle\eta_{m\tau} \displaystyle=\frac{U_{m\tau}}{T_{m\tau}}, \\ \displaystyle\operatorname{EIR}(m) \displaystyle=\frac{1}{|\mathcal{S}_{m}^{\mathrm{EIR}}|}\sum_{\tau\in\mathcal{S}_{m}^{\mathrm{EIR}}}\eta_{m\tau}. \end{aligned}\]

该式先算每次成功运行中有效调用占比，再对任务等权平均，直觉是衡量成功内部有多少工作真正推进任务，而非用了多少绝对步数。极端情形下，两次全有效运行可以调用数不同但有效交互率同为 100%，零调用成功运行则无定义不进入平均。剩余的 1 减有效交互率合并了冗余、重复与错误，需结合绝对调用数一起解读。下表摘选主结果的代表模型与两类任务，原文完整 Table 1（本精简表未列出）还包含其余模型的调用轮次与词元细节。

| Model | Long-horizon Strategy Reasoning Acc. | Long-horizon Strategy Reasoning EIR | Long-horizon Strategy Reasoning Steps | Long-horizon Routine Execution Acc. | Long-horizon Routine Execution EIR |
| --- | --- | --- | --- | --- | --- |
| GPT-6 Astra [36] | 65.1% | 52.4% | 26.2 | 93.2% | 81.8% |
| GPT-6.1 Sol [34] | 51.2% | 60.6% | 23.9 | 93.2% | 79.9% |
| Claude Sonnet 5.5 [6] | 41.9% | 54.6% | 22.6 | 66.9% | 74.1% |
| Kimi-K3.1-Pro [33] | 65.1% | 33.9% | 62.4 | 90.5% | 50.7% |
| MiMo-V2.6-Pro [48] | 25.6% | 39.4% | 67.5 | 83.8% | 49.7% |

摘选显示常规任务正确率普遍高于策略任务，GPT-6 Astra 与 Kimi-K3.1-Pro 在策略段同为 65.1%，但前者平均 26.2 次调用，后者平均 62.4 次调用，有效交互率分别为 52.4% 与 33.9%，说明相同成功数可对应不同外部工作量。常规段三者同解 138 个任务的现象同样提示任务构成会影响总分排序。图 6 把全部 191 个任务上的正确率与有效交互率放在同一平面，横轴为有效交互率，纵轴为任务正确率，虚线为前沿，有助于看清右上方兼顾者的稀缺。

[![原论文 Figure 6：Accuracy vs. effective interaction rate on all 191 tasks.](https://arxiv.org/html/2611.38972v1/teb191_effective_rate.png)](https://arxiv.org/html/2611.38972v1/teb191_effective_rate.png)

*论文图 6：全部任务上正确率与有效交互率分布及前沿虚线（原论文 Figure 6）。*

图中右上方聚集了 GPT-6 Astra、GPT-6.1 Terra 与 GPT-6.1 Sol，兼顾了高正确率与较高有效交互率，而左上方 Kimi-K3.1-Pro 正确率高但有效交互率偏低，左下方 MiniMax 与豆包系列则两项都偏低。方形标记代表开放权重，圆形代表闭源权重，颜色区分公司归属。该分布再次表明正确率不决定交互构成，策略段多数任务仅被少数模型解出且平均调用偏高，是拉开右上距离的重要背景。失败运行的轮次中位数约为成功的 2.08 倍，其词元占比超过任务占比，长尾主要来自未解决任务的反复历史处理。

### 同公司工具偏好相近而组织方式随版本分化

#### 同公司工具组合更接近

同公司模型在共同解出的任务上工具分布更接近。对每个模型与任务先把非提交调用按工具名归一化为分布，再在共同成功任务上平均 Jensen–Shannon 距离，每对至少有 55 个共同任务，归一化剥离了调用量的影响。30 对同公司平均距离为 0.379，321 对跨公司平均为 0.446，排列检验在不同分层下仍显著。下表摘选 6 对同系列配对在全部 191 个任务池中共同成功子集上的调用与有效交互率差异，原文完整 Table 2（本精简表未列出）还包含其余配对的区间细节。

| Model (M) | Counterpart (C) | Shared | Δ EIR (pp) | Δ Calls [95% interval] |
| --- | --- | --- | --- | --- |
| GPT-6 Astra [36] | GPT-6.1 Terra [35] | 158 | +8.15 | −3.77[−4.78,−2.83] |
| Kimi-K3.1-Pro [33] | Kimi-K3 [32] | 127 | −2.56 | −2.77[−5.32,−0.04] |
| Claude Sonnet 5.5 [6] | Claude Haiku 5.5 [3] | 95 | +10.68 | −7.20[−9.00,−5.49] |
| Gemini-4-Argon [14] | Gemini-3.8-Flash [13] | 105 | +28.91 | −19.52[−22.30,−16.89] |

摘选配对中前者调用均更少，其中 5 对的配对任务自助区间完全位于零以下，Qwen4-Max 与 Qwen3.8-Max 的区间包含零，调用量基本持平但有效交互率高 4.02 个百分点。Gemini-4-Argon 相对 Flash 节省 19.52 次调用并高 28.91 个百分点，Claude Sonnet 5.5 相对 Haiku 节省 7.20 次并高 10.68 个百分点。调用量与有效占比并不总是同向，Kimi-K3.1-Pro 比 K3 少 2.77 次但低 2.56 个百分点。下表进一步把 Kimi 两代在 49 个同解且提供光栅图像任务上的观察路线拆开，原文完整 Table 6（本精简表未列出）之外的图像任务全集分布见正文。

| Per-task measurement | Kimi-K3.1-Pro [33] | Kimi-K3 [32] | Difference |
| --- | --- | --- | --- |
| Read requests to initial-image paths | 3.29 | 0.43 | +2.86 |
| Zoom calls | 2.96 | 7.67 | −4.71 |
| Python calls | 4.55 | 10.57 | −6.02 |
| All calls | 27.55 | 33.65 | −6.10 |
| Generation rounds | 13.82 | 25.84 | −12.02 |

49 个任务上 Pro 对原图路径的直接读取平均为 3.29 次，而 K3 仅为 0.43 次，放大调用从 7.67 次降至 2.96 次，Python 调用从 10.57 次降至 4.55 次，光学字符识别同为 2.73 次，总调用从 33.65 次降至 27.55 次，轮次从 25.84 轮降至 13.82 轮。原生读取加整图放大的合计访问几乎不变，说明变化主要是图像访问接口的替代而非总访问量减少。下表把节省按证据标签拆分，原文完整 Table 7（本精简表未列出）之外的另一配对细节见正文，节省为第二模型减第一模型的均值差。

| Pair | Calls saved | Unmatched share | Repeat + error share |
| --- | --- | --- | --- |
| MiMo-V2.6-Pro [48] MiMo-V2.6-Flash [48] | 4.60 | 82.3% | 7.7% |
| Qwen3.8-Max [41] Hunyuan hy4 [46] | 9.08 | 83.6% | 0.9% |

该表列出 2 对模型在共同成功任务上平均节省调用的标签构成，节省口径为后者减前者的均值差，无新匹配证据的冗余操作占 80% 以上，重复调用与执行报错合计不足 10%，其余为有效调用的少量变化，表明紧凑执行的差距主要来自中间操作的组织而非重试开销。该结论与前文调用路径的观察一致，也为理解有效交互率与总调用量分化提供了依据。

#### 节省多来自无新证据的中间操作

MiMo-Pro 相对 Flash 节省 4.60 次，其中 82.3% 来自无复现的冗余类，重复加错误仅占 7.7%，Qwen3.8-Max 相对 Hunyuan 节省 9.08 次，83.6% 来自冗余类，重复加错误仅占 0.9%。这说明紧凑执行的差别主要在无新匹配证据的中间操作，而非简单重试或工具报错。图 9 用热图与分布点展示全部 351 对模型的工具构成距离，横轴为平均距离，颜色深浅代表距离大小，方框标出同公司块，有助于直观核对家族聚集是否成立。

[![原论文 Figure 9：Same company, closer tool mix.](https://arxiv.org/html/2611.38972v1/stat04_family.png)](https://arxiv.org/html/2611.38972v1/stat04_family.png)

*论文图 9：同公司模型间工具分布距离更小及均值对比（原论文 Figure 9）。*

热图对角线附近同公司块颜色更深，右侧分布显示同公司均值 0.379 低于跨公司均值 0.446，最近邻来自同公司的比例为 58.3%，高于随机标签下的 10.8%。批量行为则随任务类型分化，Kimi-K3.1-Pro 常规段每轮 2.04 次调用且 73.1% 调用位于多调用轮，策略段降至每轮 1.22 次且仅 29.0% 位于多调用轮，27 个模型中有 25 个在策略成功运行上每轮调用数更低。轮次对数预测记录词元的中位留一决定系数为 0.935，调用对数仅为 0.790，失败运行的轮次与词元放大进一步说明反馈组织是资源尾部的主因。

### 图覆盖有限与部署条件未验证带来的使用边界

#### 证据建模假设与审计口径

证据图与归因结论成立依赖若干显式假设。图为有限人工建模，可能遗漏有用探索，匹配是操作性判断，不证明智能体理解或因果使用了观察，节点检查不要求父节点先命中。自动标签把准备性信用限定在可识别的文件生成使用、目录创建使用与未指明名称发现后使用等受支持关系内，超出此范围的铺垫不给分。独立审计用漏判与多给衡量一致性，漏判不超过 10% 视为可接受，但确认轨迹必须与建图修订轨迹分离，版本冻结后换新轨迹重验，否则结论不可比。已发布集合共计 11,846 个节点与 25,738 条支持关系，3 位求解者独立求解全部 191 个任务形成 573 条完整人工求解，合并裁决后每张图仍经人工复核。

#### 资源口径与比较边界

部署层面的可比性也有边界。记录词元是来源方口径的五项之和，缓存读写与推理记账在厂商间不同，不可比为物理计算或价格，并发需要计时记录，同轮多调用只代表发射批量而非后端并行。规模分析仅覆盖 9 个可比披露参数模型，对数拟合留一决定系数仅为 0.433，任务调整后调用与参数的负相关在剔除单公司时仍为负但幅度变化。配对比较的任务子集重叠且经挑选，区间为配对任务自助，不同配对的共享数不同，应视为描述性而非跨全模型的独立检验，同供应商或适配器也可能带来关联。主分析共 5,157 条轨迹覆盖 27 个模型，配对比较只用双方共同成功的任务并报告实际分母。

#### 复现核对与轨迹权衡

复现核对需要锁定三件事。论文声称任务包、核查器、证据图与执行环境已公开，并给出代码库、数据集、演示页与排行榜 4 个网址，本次收到的资源清单将其标为第三方可达，建议按附录核对任务规格、材料、环境、参考解、核查器与证据图版本号。主榜覆盖全部 191 个任务的选定运行，共 194,357 次非提交调用与 165,033 个生成轮次，每模型每任务只入选一条运行且不挑最高分。重放归因需取回对应会话、执行日志、关联快照、最终产物与匹配的任务资产与评分版本，网络需区分记录、回放与实时 3 种响应模式，构建成本约为 12,000 美元。统一执行经由固定客户端与 27 个工具完成初始化与预算控制，提交回答不计入工作调用。

选型上可对照轨迹案例理解权衡。合并执行把编码求解保存压入一次 Python 调用，显式核验则多花观察与复查换可检查性，目视读图只用 8 次调用，逐像素校准拟合则用 51 次调用但同样正确，多保留一个中间乘积可把二维搜索降为 1 维。失败多为证据正确但链接错误，如上坡误作下陷、邻国稳定样本误作目标对象、当期因子日期误作验证旧版。演示页与排行榜可对照成功与失败的调用构成，建议受控改变材料分组与每轮调用上限，同模型同任务比较正确性、证据归因、调用、轮次与词元，再决定批量与观察粒度的取舍。同答不同效的示例为 3 次中有 2 次与 15 次中有 2 次的对照，越靠近右上越好。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧率码率与前瞻延迟，音频材料经语音转写与节拍跟踪工具处理，转写后端为 Whisper large-v3-turbo 并返回文本与时间戳，节拍后端为 Beat This 与 librosa 并返回速度重拍时间戳每小节拍数与稳定性估计，结果以文本时间戳与速度估计呈现并可按时间窗选择性分析长录音
- **训练与评测数据**：191 个任务含 148 个常规执行与 43 个策略推理，其中 106 个全新编写与 85 个已有任务补加证据图，覆盖 8 个主域与 25 个子域共 191 个任务，输入组合文档电子表格图像地图音频源代码数据库与文件环境，交付物含结构化答案与核对表编辑后工作簿查询程序与环境状态，3 位专家独立求解形成 573 份完整解答，发布证据图共 11,846 个节点与 25,738 条支撑关系，其中 3,966 个为答案匹配核查与 7,880 个为规则核查
- **算力与训练耗时**：无模型训练阶段，27 个模型在全部 191 个任务上的 5,157 次选定运行均为评估执行，共计 194,357 次非提交调用与 165,033 个生成轮次，执行使用固定共享操作客户端工具服务与 27 个工具的容器工作区并归档会话产物与状态快照，网络处理区分记录回放与实时模式并设冻结基准时钟，原文未披露评估所用 GPU 或 CPU 型号数量耗时与并行规模
- **核心超参数与配置**：原文未披露优化器学习率与批大小等训练超参，评估侧固定任务指令初始材料初始检查点权限与调用时长预算，工具目录覆盖文件代码文档图像音频计算与在线检索共 27 个工具，生成轮次按步骤完成事件计数并含零调用轮次，每轮调用数取调用总量与轮次总量之比，有效交互率对成功且标签完整的正调用运行取等权平均
- **推理速度与部署开销**：调用规模与生成轮次同时包含成功与失败运行，有效交互率仅对成功且标签完整的正调用运行平均，剩余份额合并冗余重复与错误调用，记录词元为输入缓存读缓存写输出与推理共五项来源口径之和并按实际覆盖范围累计与平均，跨厂商口径不可比且不折算算力或价格，失败运行平均调用与轮次更高且词元份额超过任务份额，轮次中位数之比约为成功运行的 2.08 倍
- **开源产物与协议状态**：论文正文列出代码库数据集演示页与排行榜四个网址并称提供任务包核查器证据图与执行环境，本次收到的资源清单将四条记录均标为 third_party 可达，仅能证明论文提及相应链接，不能据此认定作者资源已开源或当前可用，使用前需按附录核对任务规格材料环境参考解核查器与证据图版本号后再运行
- **附录与补充材料要点**：附录详述六类工具接口参数后端实现与可复现记录规则，任务目标材料规则范围与确定性核查器构建验证与回放流程，三人独立求解候选合并溯源等价合并缺失补齐与冻结前复核程序，调用归因中首次获取识别使用与标签分配算法及独立人工比对抽样协议，准确率有效交互率调用规模每轮调用数与词元分量的口径与共同成功匹配比较规则，规模家族工具偏好批量组织与失败消耗分析，轨迹案例与发布版本来源说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2611.38972)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：每任务人工证据图共11846节点25738边，由573份独立人工解法合并裁决并兼容目视OCR编程多路线取证。

- 核心优势：27模型191任务5157运行统一评测，配对共同成功集附95%自助区间并保留调用无差异与EIR反向等负结果。

- 核心优势：任务包检查器证据图与执行环境公开发布，归档会话与冻结版本支持离线重算与核对。

- 主要短板：有限证据图可能漏记有用探索，匹配仅为基于可见记录的操作性判断而不确立理解或因果使用。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
