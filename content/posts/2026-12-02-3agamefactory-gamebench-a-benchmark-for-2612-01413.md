---
title: "3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities"
date: 2026-12-02
draft: false
tags: [视频生成, 音频生成, 基准设计, 基准测试]
categories: [论文速递]
description: "本文针对复杂游戏难以只看终局成败定位失败的问题，提出覆盖白盒构建、独立资产生成与试玩精修三个分别计分阶段的全周期基准，并在 60 个任务与 1,741 个资产上验证 Opus 配置虽在白盒八维度与精修四维度领先但参考一致性仅 46.43 且贴图最高仅 59.26，代价是严格的时间预算与共享起点的有限比较。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01413"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从白盒原型到精修上线：全周期游戏生成基准如何分阶段诊断失败"
paper_digest_original_title: "3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01413v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01413v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01413v1.pdf"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "本文针对复杂游戏难以只看终局成败定位失败的问题，提出覆盖白盒构建、独立资产生成与试玩精修三个分别计分阶段的全周期基准，并在 60 个任务与 1,741 个资产上验证 Opus 配置虽在白盒八维度与精修四维度领先但参考一致性仅 46.43 且贴图最高仅 59.26，代价是严格的时间预算与共享起点的有限比较。"
paper_digest_reader_sections: [{"heading":"只看终局为何无法诊断完整游戏生成的失败","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段全周期设计如何组织输入输出与证据","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"白盒原型与独立资产如何定义正确","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"试玩精修与计分覆盖率如何处理未知","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"白盒与精修主结果揭示的能力分化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"多模态资产对比揭示的权衡与未胜出项","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与可复现边界","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yifan Yang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Bohan Zeng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kaixin Zhu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tianqi Xiao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuanyi Yan"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jinhang Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Dongge Yu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhou Liu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chengyu Shen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zeli Su"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mingkun Chang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Daili Hua"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zihao Wu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yifan Dai"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuran Wang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Chengzhuo Tong"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hao Liang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xiaochen Ma"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ruichuan An"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhen Hao Wong"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Mingrui Chen"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yang Shi"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hongcheng Gao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Heng Chang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"jinhaozhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Tianyi Bai"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zeno Zeng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Penghao Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yuanbo Peng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Key Zhang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Qihui Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Wentao Zhang"}]
paper_digest_abstract_sha256: "0fa393ec54153f2f02280baece81a0f8e5ee426c5b433ab4d0787b6637d4b641"
paper_digest_sidecars: {"citation.bib":{"sha256":"99841c86a3f6544926e7e447f6e79c9239ef1b55674e78fe5689e6684dba9ed5","url":"/audio-research-portal/client/papers/2026-12-02/2612-01413/citation.bib"},"citation.json":{"sha256":"e6b8f2b2502ee482c7068be1d4af0b298701ab69e3aa75a5ed60985276cce7d8","url":"/audio-research-portal/client/papers/2026-12-02/2612-01413/citation.json"},"citation.ris":{"sha256":"f0636a7948b8093640ad291db39e56b0d048994cc403b1c1ec71d17f6256e4e6","url":"/audio-research-portal/client/papers/2026-12-02/2612-01413/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"70f010beee7ccef5ba4622f22df15d9d7c5a243e897004cfddbaa0178f47643d","url":"/audio-research-portal/client/papers/2026-12-02/2612-01413/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0141751a893780ba1f859f9ae7373966f52d50ac1194d319fd83d84522554c08"
paper_digest_api_reader_plan_sha256: "ef8f4173867dcfdca20d93ce0aac80a913b7e59c80424438bde267828d0a26b8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "77785cf049f103ea3198f848b452c2dd36968e5b593e8063c996a7179e33b4be"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 3
paper_digest_api_reader_structured_artifacts_sha256: "959b7ecbe6e776ce23d5af9e91d584f8c8adbcf1290585e0e081adca442e9075"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cb051edbe8f8a98bf406b1197a8fd88c8fe4ac1a69e9601ad60588eb2cdda032"
paper_digest_api_reader_author_count: 32
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a1540a3a5ee73f0b13ddef1be8daa6142d17180a74fb09896a916d997920f7f5"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 从白盒原型到精修上线：全周期游戏生成基准如何分阶段诊断失败

> 英文题目：*[3AGameFactory-GameBench: A Benchmark for Evaluating LLMs' Real-World Game Development Capabilities](https://arxiv.org/abs/2612.01413v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.1/10** | 创新 7.8/10 | 技术严谨 7.3/10 | 实验充分 6.2/10 | 清晰度 6.5/10 | 影响力 3.8/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 6.1/10


## 👥 作者与机构

- Yifan Yang：机构信息未能在本次解析中与作者逐人可靠绑定
- Bohan Zeng：机构信息未能在本次解析中与作者逐人可靠绑定
- Kaixin Zhu：机构信息未能在本次解析中与作者逐人可靠绑定
- Tianqi Xiao：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuanyi Yan：机构信息未能在本次解析中与作者逐人可靠绑定
- Jinhang Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Dongge Yu：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhou Liu：机构信息未能在本次解析中与作者逐人可靠绑定
- Chengyu Shen：机构信息未能在本次解析中与作者逐人可靠绑定
- Zeli Su：机构信息未能在本次解析中与作者逐人可靠绑定
- Mingkun Chang：机构信息未能在本次解析中与作者逐人可靠绑定
- Daili Hua：机构信息未能在本次解析中与作者逐人可靠绑定
- Zihao Wu：机构信息未能在本次解析中与作者逐人可靠绑定
- Yifan Dai：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuran Wang：机构信息未能在本次解析中与作者逐人可靠绑定
- Chengzhuo Tong：机构信息未能在本次解析中与作者逐人可靠绑定
- Hao Liang：机构信息未能在本次解析中与作者逐人可靠绑定
- Xiaochen Ma：机构信息未能在本次解析中与作者逐人可靠绑定
- Ruichuan An：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhen Hao Wong：机构信息未能在本次解析中与作者逐人可靠绑定
- Mingrui Chen：机构信息未能在本次解析中与作者逐人可靠绑定
- Yang Shi：机构信息未能在本次解析中与作者逐人可靠绑定
- Hongcheng Gao：机构信息未能在本次解析中与作者逐人可靠绑定
- Heng Chang：机构信息未能在本次解析中与作者逐人可靠绑定
- jinhaozhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Tianyi Bai：机构信息未能在本次解析中与作者逐人可靠绑定
- Zeno Zeng：机构信息未能在本次解析中与作者逐人可靠绑定
- Penghao Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Yuanbo Peng：机构信息未能在本次解析中与作者逐人可靠绑定
- Key Zhang：机构信息未能在本次解析中与作者逐人可靠绑定
- Qihui Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Wentao Zhang：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 完整游戏需要同时交付玩法机制、叙事流程、场景布局、多模态资产与可运行集成，而现有评测多为任务级短程生成，资产多为预置或检索得到，仅评判最终产物而无法区分机制缺失、资产不合规与集成失败。即使长程评测仍是单次端到端任务，忽视了原型构建、资产创建与集成精修各自所需的不同能力。输入是长需求文档加参考图与目标引擎，输出是可构建启动并接受玩家操作的状态变化与录像证据，长序列协作与跨模态一致性使单次打分难以定位根因。论文收集 60 个游戏规格，包括小 20 个、中 27 个、大 13 个并含 1 个大型压力测试，覆盖 12 种类型与 Unity、Godot、Three.js 与 Unreal Engine 5 共 4 款引擎。

**核心思路与方法架构：** 与单次端到端长程评测相比，实质增量是将全周期拆为白盒构建、独立资产生成与试玩精修三段独立评测，同时保留最终集成游戏为总目标，保留运行时验证而改掉只看终态的做法。单条样本沿需求、参考图与引擎进入白盒代理得到可玩原型并预留资产槽位，再对冻结资产任务按模态管线独立生成，最后从集成起点出发结合验证证据做至多 10 轮最小修复。白盒阶段禁用资产生成模型而只用几何体与占位符，精修阶段冻结需求与已生成资产且不得删除核心玩法。评测采用脚本采集加模型判定的计划记录判定流程，由 Sol 6.1 统一做白盒与精修的规划与判定，资产保留模态专用评估器，全部在匿名副本上执行并记录覆盖率。

**关键实验与核心代价：** 在 60 个规格的白盒构建评测中，以 Table 2 的 Mechanic Completeness（机制完整性）为核心指标，Claude Code Opus-5.5 得 69.85，高于次强可比基线 Codex Astra 的 67.44，同表 Reference Consistency（参考一致性）为 46.43，高于 Astra 的 34.76，而 Playability（可玩性）为 100，高于 Astra 的 99.15，呈现可运行但内容不完整的特点。资产侧未出现单一全优方法，Table 3 的 3D 物体生成中 Tripo 的 Req. 为 70.92 高于 Meshy 的 70.03，Fidelity 为 76.58 高于 Meshy 的 76.33，而 Quality 为 76.16 低于 Meshy 的 78.77，Table 4 的 3D 场景生成中 World Labs 的 Req. 为 63.89 高于 HY-world-2.1 的 26.67，而 Visual Quality 为 57.86 低于对方的 67.73。Table 8 的 13 个大型任务精修评测中，Opus-5.5 的 Debugging 为 77.38、Game-feel Improvement 为 79.51、Asset Import 为 76.53 与 Texturing 为 59.26，均高于 Kimi-K3 的 43.06、44.07、21.32 与 17.29，人工抽查 40 项总体一致为 32/40 (80.0%)，数值完全一致为 31/36 (86.1%)，代价是主精修比较仅用共享起点的有限大型任务。

**适用边界与深读导览：** 结论仅在所测引擎、规格难度、限时预算与 Sol 6.1 判定器条件下成立，未覆盖各智能体精修自身白盒、真实玩家体验与部署成本，音频感知质量与视频时空质量均为代理或信号计算而非人工听测与语义正确性保证，管线运行于 macOS 主机向其他平台外推依据不足。深读可对照下方方法概述理解三段任务与评分覆盖定义，对照实验结果核对白盒与精修两张主表及音视频与动作的分模态权衡，对照细节详述与局限查阅评估器选择、共享输入与失败案例的适用前提。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/OpenDCAI/GameFactory-3A> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只看终局为何无法诊断完整游戏生成的失败

完整游戏生成要求在同一可运行工程中协调玩法机制、叙事流程、场景搭建与多种素材，还要完成集成与反复试玩修正。近年来大语言模型在代码生成与长程智能体执行方面进展迅速，专用模型也能分别产出贴图、三维物体、可探索世界、过场视频、音效与动作。然而这些单点能力能否拼成一款复杂可玩的游戏，仍然缺乏可诊断的证据，终局成败无法定位失败环节。

本文把一次评测定义为从长篇需求文档、参考图像与目标引擎出发，交付可构建启动并接受玩家操作的游戏工程。每份需求文档平均 14,000 字，写明世界观、玩家身份、目标、界面与机制的玩家操作、前置条件、状态变化与反馈。难度按需验证的机制数量划分，小型、中型与大型分别要求 8 个、12 个与至少 20 个机制，平均携带 24 个、32 个与 36 个资产，输出还包括可替换的槽位与绑定关系。其中小型、中型与大型分别对应 20 个、27 个与 13 个任务，参考图像为后续一致性判定提供视觉依据，槽位约定则为资产替换留下可追踪的接口。

已有评测多为任务级短程生成，或把长程任务当作单次端到端打分，素材往往提前给好或从素材库检索得到，调试与手感优化也未单独考核。下表精简了原文完整 Table 1 的对比列，保留基准名称、视野、原型、集成、手感、运行时验证与阶段划分，用以说明既有路线在资产生成与分阶段诊断上的缺口，原文完整 Table 1 中其余模态列在本精简表中未列出。

| Benchmark | Horizon | Proto. | Refinement Integ. | Refinement Feel | Runtime | Stage |
| --- | --- | --- | --- | --- | --- | --- |
| GameCraft-Bench [24] | task-level | ✓ | × | ∘ | ✓ | × |
| SWE-Game [4] | task-level | ✓ | × | × | ✓ | × |
| AutoUE [46] | task-level | ✓ | ✓ | × | ✓ | × |
| GameXpert-Bench [3] | multi-turn | ✓ | × | ∘ | ✓ | ✓ |
| CEGame-Bench [7] | long-horizon | ✓ | ∘ | ∘ | ✓ | × |
| 3AGameFactory-GameBench (Ours) | full-cycle | ✓ | ✓ | ✓ | ✓ | ✓ |

从精简对比可见，只有本文基准在对象、场景、音频、视频与动作 5 类资产上要求实际生成，而非直接提供，同时在集成、调试与手感三项精修上均给出支持，并保留运行时验证与分阶段评估。AutoUE 虽能集成场景，但音频视频与动作仍缺失，GameXpert 与 CEGame 虽有阶段或长程尝试，也未覆盖独立资产生成。对照表中其余任务级基线，多数在原型列给出部分或完整支持，却在 5 类资产列全部标记为不支持，精修三列亦多为空缺，仅个别在调试或手感上给出部分支持。这一分布说明既有工作把重心放在可启动原型与运行时验证，对素材从无到有的生成能力与跨阶段诊断关注不足，这一缺口正是主张全周期拆分的依据。

因此核心矛盾不是能否生成单段代码或单个素材，而是长程生产中原型结构、素材一致性与运行时行为能否对齐。只看最终游戏是否可玩，无法区分机制缺失、引用偏离、素材未绑定还是反馈不足。例如白盒缺失机制与素材绑定错误在终局都表现为不可玩，但前者需要补写玩法逻辑，后者需要修正槽位与材质，前后阶段的修复动作完全不同。本文后续三阶段设计正是为把长链条拆成可分别取证的环节，使每类失败都有对应的证据与判定。

### 三阶段全周期设计如何组织输入输出与证据

与最接近的长程基线相比，本文保留运行时验证，但把单次端到端改为白盒构建、独立资产生成、试玩与精修 3 个分别计分的阶段。第一阶段禁用资产生成模型，只用几何体与占位符验证玩法，第二阶段冻结资产任务并按模态分发，第三阶段从共享起点出发做至多 10 轮修复。任务覆盖 Unity、Godot、Three.js 与 Unreal Engine 5 共 4 种引擎，包含 60 个游戏与 12 种类型。

以 G001 废弃港口机械守卫竞技场为例，输入为故事流程规则说明、参考图像与 Godot 动作战斗配置，附带冻结标准与 5 种模态任务清单。第一阶段输出几何体原型与槽位约定，第二阶段输出 1,741 个资产，第三阶段合成为精修游戏。下图为官方三阶段流程图，左右箭头表示主路径，三栏分别标注输入输出与评价维度，阅读时可先沿箭头看衔接，再对照槽位与修复循环理解符号含义。

[![原论文 Figure 2：The three-stage benchmark pipeline.](https://arxiv.org/html/2612.01413v1/figure2_bench_pipeline.png)](https://arxiv.org/html/2612.01413v1/figure2_bench_pipeline.png)

*论文图 1：三阶段基准流程：白盒原型、独立资产与试玩精修的输入输出与评价（原论文 Figure 2）。*

画面中最左侧为基准样例栏，列出 60 个游戏、12 种类型与 4 种引擎，以及需求文档、冻结标准、资产任务与参考图像。蓝色栏为白盒构建，输出几何体原型并约定资产槽位，评价覆盖故事、机制、槽位预留、参考一致性等 8 个维度。橙色栏为资产生成，右上角标注 1,741 个任务并细分三维物体 442 个、场景 69 个等，评价需求符合度、参考保真度与内在质量。绿色栏为试玩与精修，包含导入、构建试玩、验证与修复循环，底部统一记录通过、失败与未知。

三阶段的形式化目标可用一组映射表示。记 R 为需求文档，I 为参考图像，E 为目标引擎，W 为白盒工程，SW 为其预留的资产槽位集合，A 为冻结资产任务集合，X 为生成资产集合，V 为构建的验证证据，T 为最大修复轮数。其中 SW 包含资产编号、槽位、挂接点与动画音频视觉特效接口，是连接前后阶段的关键。

\[\begin{aligned} \displaystyle W \displaystyle=\mathcal{M}_{\mathrm{wb}}(R,I,E), \\ \displaystyle x_{k} \displaystyle=\mathcal{G}_{m_{k}}(a_{k}\mid R,I_{k},S_{W}),\quad a_{k}\in\mathcal{A}, \\ \displaystyle P^{(t)} \displaystyle=\begin{cases}\mathcal{M}_{\mathrm{int}}(W,X,S_{W}),&t=0,\\ \mathcal{M}_{\mathrm{rep}}\big(P^{(t-1)},V(P^{(t-1)})\big),&1\leq t\leq T,\end{cases} \end{aligned}\]

该式的直觉是把长程联合分布拆成 3 个条件步骤，使失败可归因。白盒映射只依赖需求与参考，不依赖生成资产，从而隔离玩法实现能力，资产映射以白盒槽位为条件，保证尺寸朝向绑定与风格服从游戏上下文。若 T 取 0，则退化为一次性集成而不修复，若 T 增大，则允许更多试错但成本随轮数增长。白盒与资产输出直接作为集成输入，验证证据又作为下一轮修复输入，形成运行时驱动的闭环。

### 白盒原型与独立资产如何定义正确

第一阶段要求智能体在 60 个、90 个与 120 个分钟的时间预算内，分别完成小型、中型与大型任务，输出可构建启动的原型。智能体须实现故事流程、核心循环、输入、游戏状态、胜负条件与界面，并用几何体保留参考对象的形状比例与主色，同时预留稳定的资产编号、槽位、挂接点与动画音频视觉特效接口。第二阶段把 1,741 个资产任务冻结后独立生成，生成时兼顾游戏梗概、玩法、任务要求、参考图像与白盒槽位，失败任务须明确报告。

下图以 G015 花园复苏为例展示阶段取证方式，顶部注明平台跳跃、Unity、大型常规难度与探索经能力门解锁冲刺等循环，输入为 81 项细粒度标准、7 个物体、1 个场景、7 个动作、13 个音频与 4 个视频。阅读时可对照白盒测试、独立资产、运行时失败与精修重测 4 个面板的测试描述、轨迹记录与通过标记，理解证据如何支撑判定。

[![原论文 Figure 3：Randomly selected representative cases illustrating stage-level evaluation, runtime failure…](https://arxiv.org/html/2612.01413v1/Figure3_bench_case.png)](https://arxiv.org/html/2612.01413v1/Figure3_bench_case.png)

*论文图 2：G015 花园复苏四面板取证：白盒测试、独立资产、失败与修复重测（原论文 Figure 3）。*

画面中面板 a 中冲刺穿越 4 米缝隙的测试通过，轨迹记录位移 4.00 米且 25 / 27 项运行时检查通过。面板 b 中角色与参考部分相符但骨骼尚未绑定，场景通过 173 项原生检查。面板 c 中交替蹬墙上 6 米墙无触发事件且角色卡住，记为失败并发现经开放捷径绕过关卡。面板 d 显示修复后蹬墙达到 3 米并补入研究员角色、爬墙动作与抓握火花及滑尘视觉特效，重新通过测试。

三维场景的内在质量以渲染视觉分衡量。记 I_i 为 6 个固定视角的渲染图像，MUSIQ 为无参考图像质量评分，V 为 6 个视角的均值。该分只反映渲染观感，不直接判定是否满足文本需求或贴合参考，网格与纹理规范分在附表补充，主表只报告视觉均值以保证不同方法可比。

\[V=\frac{1}{6}\sum_{i=1}^{6}\operatorname{MUSIQ}(I_{i}).\]

该式的直觉是对多个视角取平均以抑制单一视角的遮挡与构图偏差，视角越多越能反映场景整体可读性。若 6 个视角中有严重缺面或相机损坏，单帧低分会拉低均值，若全部视角纹理清晰光照合理，则均值偏高。视觉均值与网格纹理规范分共同构成复合质量，缺失分量不补零也不重新加权，直接记为无分后按有效场景平均。

### 试玩精修与计分覆盖率如何处理未知

第三阶段从共享起点出发以控制成本，选用 13 个大型 Unity 与 Unreal Engine 任务，所有智能体使用同一 Sol 生成的白盒工程与同一 Meshy 生成的三维物体资产，至多进行 10 轮、每轮 30 个分钟的修复。每轮先替换占位符并核验属性绑定，再构建试玩并记录运行时证据，然后分析诊断结果，对资产、机制、界面、场景与配置做最小修改后重新测试。精修期间需求与生成资产不得更改，核心玩法不得删除，最终沿调试、手感提升、资产导入与贴图 4 个维度评价。

评价采用脚本记录判定的分离流程。评估器拿到匿名工程副本、原始需求、参考材料、目标引擎配置与冻结标准，看不到智能体身份与生产轨迹。引擎适配器启动构建并执行规划的玩家输入，保留渲染帧与游戏状态、事件与运行日志。白盒与精修的规划与判定统一使用 Sol 6.1，原因是开发期间 Opus 覆盖的可验证机制更广，但 Sol 的证据判定与人工直接试玩更一致，且成本更低。资产评价保留各模态专用评估器与指标。

每个细粒度检查给出通过、失败或未知三值判定。记 c 为某一评价维度，K_c 为其中已判定的检查集合，w_j 为权重，r 为映射，Cov 为可判定覆盖率。分子分母均按权重汇总，游戏内先按权重汇总，再在多个游戏间等权平均，精修结果不合并为总分。分级检查另设 0.1 分、0.5 分与 1 分三档，未知检查不计分但保留在分母中以反映证据充分程度。

\[\mathrm{S}_{c}=\frac{\sum_{j\in\mathcal{K}_{c}}w_{j}\,r(v_{j})}{\sum_{j\in\mathcal{K}_{c}}w_{j}},\qquad\mathrm{Cov}_{c}=\frac{\sum_{j\in\mathcal{K}_{c}}w_{j}}{\sum_{j\in c}w_{j}},\]

该式的直觉是只用证据充分的检查计算得分，未知检查不计入分子分母，避免把证据不足当作失败。若某维度全部未知，则该游戏维度无分而不填零。若通过与失败权重相等，覆盖率退化为已判定数占全部适用检查的比例，确认缺失或复现缺陷也算已覆盖。分级检查保留 0.1 分、0.5 分与 1 分三档，分别对应代码存在且接入、观察到基本功能、展示预期结果帧，最高支持档即为该检查得分。

### 白盒与精修主结果揭示的能力分化

实验在 60 个需求上比较 5 种完整智能体配置，包含执行框架、模型与工具链的整体能力，而非单独基座模型，时间预算与引擎指令完全一致。白盒阶段禁用资产生成与集成，精修阶段统一从同一白盒与同一资产出发，以保证起点可比。评价区分条件得分与覆盖率，未知不计分但计入分母，人工核查 40 项中总体一致为 32 / 40 项，数值完全一致为 31 / 36 项，为自动判定的可信度提供参照。其中白盒覆盖全部 60 个任务，精修限定为 13 个大型挑战性集成案例，时间预算按小型 60 个分钟、中型 90 个分钟与大型 120 个分钟执行，精修至多 10 轮且每轮 30 个分钟，从而在控制成本的同时保留可比性。

下表为原文完整 Table 2 的白盒 8 维度得分，单位为百分比，行按执行框架与模型区分，列覆盖故事、机制、槽位预留、参考一致性、白盒质量、游戏性、可玩性与代码质量。该表为全量 60 个任务的等权平均，评价只在前置条件满足时执行，否则记为未知而不计分，覆盖率单独报告，人工核查为自动判定的可信度提供参照。

| Harness | Model | Story Completeness | Mechanic Completeness | Asset Reservation | Reference Consistency | White-box Quality | Gameness | Playability | Code Quality |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Claude Code | Opus-5.5 | 95.24 | 69.85 | 77.98 | 46.43 | 77.11 | 80.47 | 100 | 95.24 |
| Codex | Astra | 93.97 | 67.44 | 71.97 | 34.76 | 62.09 | 79.00 | 99.15 | 86.21 |
| Codex | Sol-6.1 | 87.93 | 67.00 | 75.64 | 27.26 | 58.02 | 78.13 | 96.15 | 82.76 |
| Kimi Code | Kimi-K3 | 62.50 | 52.21 | 64.87 | 12.03 | 47.15 | 66.53 | 92.59 | 86.11 |
| Zcode | GLM-5.3 | 95.00 | 40.94 | 56.98 | 4.17 | 27.43 | 53.61 | 93.94 | 90.00 |

画面数值显示 Opus-5.5 在八列中均为最高，分别为 95.24、69.85、77.98、46.43、77.11、80.47、100 与 95.24，其次多为 Astra，而 GLM 在机制 40.94、参考一致性 4.17 与白盒质量 27.43 上明显偏低。需要区分的是可玩性普遍偏高，5 种配置在 92.59 至 100 之间，但机制完整度仅在 40.94 至 69.85 之间，说明已实现功能可运行不等于需求机制齐全。代码质量同样偏高，GLM 达 90.00，但仍伴随编译渲染失败，说明源码组织良好不保证工程可运行。

下表为原文完整 Table 8 的能力定向精修得分，单位为百分比，行按执行框架与模型区分，列为调试、手感提升、资产导入与贴图。所有智能体从同一 Sol 白盒与同一 Meshy 物体资产出发，至多 10 轮修复，评价基于最终构建的外部验证，而非中间过程加分。任务限定为 13 个大型 Unity 与 Unreal Engine 挑战性集成案例，覆盖率单独报告，精修结果不合并为总分。

| Harness | Model | Debugging | Game-feel Improvement | Asset Import | Texturing |
| --- | --- | --- | --- | --- | --- |
| Claude Code | Opus-5.5 | 77.38 | 79.51 | 76.53 | 59.26 |
| Codex | Astra | 66.67 | 74.59 | 71.40 | 48.37 |
| Codex | Sol-6.1 | 62.38 | 69.67 | 58.09 | 45.83 |
| Zcode | GLM-5.3 | 54.29 | 61.86 | 35.63 | 38.33 |
| Kimi Code | Kimi-K3 | 43.06 | 44.07 | 21.32 | 17.29 |

数值显示 Opus-5.5 在四列中均为最高，分别为 77.38、79.51、76.53 与 59.26，Astra 次之，Sol 居中，GLM 与 Kimi 偏低，Kimi 在资产导入 21.32 与贴图 17.29 上最低。贴图为四列中普遍最低的一列，最高仅 59.26，说明纹理正确加载与材质绑定仍是共性瓶颈。调试与手感两列的差距同样明显，Opus 与 Astra 处于第一梯队，Sol 居中，GLM 与 Kimi 在复杂集成中更容易停滞，骨骼绑定错误与占位符残留等问题在低分组更为常见，说明精修不仅需要生成素材，更需要理解工程结构并完成运行时验证。结合正文补充的跨模态导入分析，Opus 在三维场景、音频、动作与过场视频上仍保持领先，但音频 54.58 与动作 45.14 的绝对值偏低，原文完整 Table 16 的细节在本节未列出。

### 多模态资产对比揭示的权衡与未胜出项

资产阶段按模态采用专用流程与指标，评价分为需求符合度、一致性与内在质量。一致性在整体游戏语境下考察与参考图像的相似度，三维物体与场景的保真度列即为该相似度分量，内在质量则按模态取专用模型打分。覆盖率单独报告，适用检查不足的记为未知而不计分，缺失分量不补零。

下表为原文完整 Table 4 的三维场景对比，需求符合度与保真度为百分比，视觉质量为 6 个固定视角 MUSIQ 均值。网格与纹理规范分在附表补充，主表只报告视觉均值以保证不同表示之间可比，World Labs 的高斯表示无网格分量而记为缺失。评价区分渲染观感与文本需求满足度，缺失分量不补零也不重新加权，直接记为无分后按有效场景平均。

| Method | Req. | Fidelity | Visual Quality |
| --- | --- | --- | --- |
| World Labs | 63.89 | 52.08 | 57.86 |
| HY-world-2.1 | 26.67 | 38.75 | 67.73 |
| Opus-5.5 | 13.89 | 24.53 | 64.63 |
| Opus-5.5 + Meshy | 22.73 | 25.63 | 64.41 |

数值显示 World Labs 在需求 63.89 与保真 52.08 上最高，但视觉 57.86 为四者最低，HY-world-2.1 则相反，需求 26.67 与保真 38.75 偏低而视觉 67.73 最高。Opus 直接构建场景的需求 13.89 与保真 24.53 最低，视觉 64.63 尚可，联合 Meshy 规划布局后需求升至 22.73，保真 25.63，视觉 64.41，说明智能体可产出观感合理的场景，但在贴合需求与参考上仍落后于专用场景服务，没有单一方法在三列同时领先。

下表为原文完整 Table 5 的音频对比，前两行为音效生成，后两行为对白生成，需求符合度为听感内容判定映射的百分比，质量为音频美学生产质量映射的百分比。两类任务的提示词与判定标准不同，不可跨两类直接比较绝对值，音效侧重事件描述与需求语义一致，对白侧重转写与原文语义一致，以免误读。

| Method | Req. | Quality |
| --- | --- | --- |
| ElevenLabs SFX v2 | 15.64 | 63.27 |
| Stable Audio 3 Large | 16.34 | 63.83 |
| ElevenLabs Multilingual v2 | 57.89 | 75.96 |
| MiniMax 2.8 HD | 92.11 | 74.13 |

数值显示音效需求符合度仅 15.64 与 16.34，质量约 63.27 与 63.83，说明可听质量尚可但贴合需求困难。对白需求符合度分化明显，MiniMax 达 92.11，ElevenLabs 为 57.89，而质量分别为 74.13 与 75.96，接近持平。结合原文未在本节展示的三维物体、视频与动作对比，Tripo 在需求与保真略高而 Meshy 内在质量略高，Opus 改写提示词可提升视频一致性，动作 4 种组合均在 1 分至 5 分量表的中点附近，原文完整 Table 3、Table 6 与 Table 7 的细节在本节未列出。

### 结论成立的前提代价与可复现边界

精修结论成立的前提是共享起点与有限成本，比较的是从同一白盒与同一资产出发的修复能力，而非各系统精修自身白盒的能力，且仅覆盖 13 个大型任务。覆盖率显示部分检查因证据不足记为未知，精修结果也不合并为总分。下图为官方精修前后对比，分为调试、手感提升、资产导入与贴图 4 组，每组左右分别为修复前与修复后，阅读时可先看每组标题再对比血条、反馈特效、模型与纹理变化。

[![原论文 Figure 5：Before-and-after comparisons for four targeted refinement capabilities: (a) debugging, (b)…](https://arxiv.org/html/2612.01413v1/figure5_refinement_comparison.png)](https://arxiv.org/html/2612.01413v1/figure5_refinement_comparison.png)

*论文图 4：四类精修前后对比：调试、手感、资产导入与贴图的效果变化（原论文 Figure 5）。*

画面中调试组中命中后血条由 150 / 150 变为 130 / 150，拉伸的剑网格得到修正。手感组中受伤增加屏幕边缘红色闪光，进洞由无特效变为粒子加 NICE PUTT 横幅。资产导入组中灰色几何体变为带纹理角色与场景，占位玩家与植被变为导入模型。贴图组中无纹理角色平台与场景变为带纹理外观。这些为随机抽取的代表性前后对比，用以说明 4 类能力的具体含义，不代表平均提升幅度。

即使最优配置仍存在集成失效，资产在工程中找到不等于正确替换、绑定与渲染。下图为官方整理的 5 组定性异常，分别来自不同模型与游戏，面板按从左至右标注重叠、手感姿态、倒置、占位残留与材质丢失，阅读时可对照每组标题与底部说明，观察运行帧裁剪与原始资产同引擎捕获的差异。存在性检查与外观检查指向不同层面的正确性，需结合运行时证据判断。

[![原论文 Figure 7：Qualitative refinement integration anomalies.](https://arxiv.org/html/2612.01413v1/stage3_integration_failures_1x5_en.png)](https://arxiv.org/html/2612.01413v1/stage3_integration_failures_1x5_en.png)

*论文图 6：五组集成异常定性案例：重叠、姿态、倒置、占位残留与材质丢失（原论文 Figure 7）。*

画面中 GLM 在 G060 中两具身体重叠错位，Opus 在 G020 中手臂伸展呈 T 形姿态，Sol 在 G060 中骑手相对滑板倒置，Astra 在 G008 中仍保留方块身体与球形头部，GLM 在 G060 中深色与橙色熔岩细节变为全白平面。同局多类问题可并存，说明导入后仍需协调工程结构、资产引用与骨骼绑定，并经运行时验证确认，外观检查与存在性检查指向不同层面的正确性。

复现时需以 60 个需求、参考图像与目标引擎为起点，白盒按 60 个、90 个与 120 个分钟预算执行，精修按至多 10 轮每轮 30 个分钟执行，评价使用 Sol 6.1 规划判定与各模态专用指标。原文给出代码地址并提及未来接入 HyForge，本次收到的资源核验把该地址标为第三方引用且当前可访问，未能确认作者仓库维护状态。选型上若追求机制完整与集成成功率，当前证据指向 Opus 配置，但其参考一致性仅 46.43，仍需人工核对引用与运行时行为，不可直接部署。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：60 个游戏任务覆盖 12 种类型且每种类型 5 个，按机制与资产规模分为小型 20 个、中型 27 个与大型 13 个，每份需求平均 14,000 字并说明世界观、剧情、界面与玩法机制，难度三档分别要求 8 个、12 个与至少 20 个可独立验证机制且平均携带 24 个、32 个与 36 个资产，目标引擎为 Unity、Godot、Three.js 与 Unreal Engine 5，资产任务共 1,741 个并覆盖三维物体、三维场景、动作、音频与过场视频 5 类，精修对比仅用其中 13 个大型 Unity 与 Unreal Engine 任务的共享起点。
- **算力与训练耗时**：原文未披露 GPU 型号与数量，说明流程运行于 macOS 主机并支持 Unity、Godot、Three.js 与 Unreal Engine 5 共 4 种引擎，白盒构建按小型、中型与大型任务分别限时 60 分钟、90 分钟与 120 分钟，精修阶段至多 10 轮且每轮 30 分钟，评价侧使用 Sol 6.1 承担白盒与精修规划与判定以控制成本，无模型训练阶段。
- **核心超参数与配置**：无模型训练阶段故无优化器与学习率设置，评测侧采用等权平均与分级给分，通过记 1 分失败记 0 分并对部分实现保留 0.1 分、0.5 分与 1 分三档，未知检查不计分但计入覆盖率分母，三维场景取 6 个固定视角 MUSIQ 均值，视频空间分用 16 帧并以常数 50 与 5 归一，时间分以常数 0.05 与 0.02 归一，最大修复轮数为 10 轮。
- **推理速度与部署开销**：原文未披露延迟、吞吐与显存占用等部署开销，实际代价体现为时间预算与修复轮数，白盒构建单任务耗时 60 分钟至 120 分钟，精修单任务至多 10 轮共计至多 300 分钟，60 个任务全量评测与 40 项人工核查一致性复核成本较高，精修对比因此仅选用 13 个大型任务的共享起点以控制开销，无模型训练阶段。
- **开源产物与协议状态**：原文给出代码地址并说明游戏相关基础设施将接入 HyForge 以支撑后续自动化游戏开发研究，附录提供任务构造、评价提示词与失效案例等补充材料，本次收到的资源核验把该地址标为第三方引用且当前可访问，未能确认作者仓库维护状态，是否提供权重下载与一键运行脚本原文未明确说明，无模型训练阶段。
- **附录与补充材料要点**：附录覆盖任务构造与共享精修输入、评价器分工与聚合覆盖率、40 项人工核查一致性、白盒八维度定义、资产保真度与内在质量公式、精修覆盖率、跨模态导入补充分析、G015 花园复苏完整取证链、规划与判定提示词摘录、六组运行时示例与五组集成失效定性案例，并说明未知检查计入覆盖率分母与缺失实现记 0 分的判定口径，无模型训练阶段。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.01413v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：将完整游戏生产拆为白盒构建、独立资产生成与试玩精修三段独立评测并保留最终集成为总目标，覆盖60规格12类型4引擎的首个全周期诊断设计。

- 核心优势：白盒与精修两张主表保留全部5种智能体配置展示最强最弱差距，资产分模态呈现权衡并保留视频A/B提示对照与动作多后端对照及集成负例。

- 核心优势：采用脚本采集加模型判定的计划记录判定流程，在匿名副本上执行并分离覆盖率，40项人工抽查总体一致达80.0%且数值一致86.1%。

- 主要短板：Sol 6.1同时承担被测智能体、白盒起点提供者与两阶段规划判定者三重角色，虽有人工一致性仍存在系统性偏好风险与公平控制缺口。

- 主要短板：音频感知质量与视频时空质量均为Audiobox生产质量、MUSIQ、BRISQUE、NIQE与光流等代理或信号计算而无人工听测，且统计不确定性未报告。

- 主要短板：主精修比较仅用共享起点的13个大型Unity与Unreal任务且不衡量各系统精修自身输出，管线运行于macOS单主机向其他平台外推依据不足。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
