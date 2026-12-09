---
title: "OmniHalluc-L: Counterfactual Benchmarking and Modality-Perturbation Calibration for Long-Form Omni Hallucination"
date: 2026-11-30
draft: false
description: "针对长视频中真实音视频证据被归于错误说话人、时刻与场景的绑定幻觉，本文构建 3,600 条严格成对评测 OmniHalluc-L 并提出冻结骨干的音频扰动校准 MPRC，将 Qwen3-Omni-Instruct 的严格对准确率由 41.55% 提升至 51.09%，代价是需在标注视频折内学习分支与增加分支推理开销且仍远低于闭源参考。"
tags: ["基准测试", "不确定性估计与校准", "幻觉与忠实度", "音视频问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "长视频真实证据错误绑定的严格成对评测与音频扰动校准"
paper_digest_original_title: "OmniHalluc-L: Counterfactual Benchmarking and Modality-Perturbation Calibration for Long-Form Omni Hallucination"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.882"
paper_digest_workbench_source_sha256: "cd04815ad9c2e4ea6887cff6d5e7c4ff4624f88288584537fc02bc8912c60619"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.882/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.882.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音视频问答"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对长视频中真实音视频证据被归于错误说话人、时刻与场景的绑定幻觉，本文构建 3,600 条严格成对评测 OmniHalluc-L 并提出冻结骨干的音频扰动校准 MPRC，将 Qwen3-Omni-Instruct 的严格对准确率由 41.55% 提升至 51.09%，代价是需在标注视频折内学习分支与增加分支推理开销且仍远低于闭源参考。"
paper_digest_reader_sections: [{"heading":"长视频幻觉多为真实证据的错误绑定而非凭空捏造","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四阶段构建流程保持证据真实只改绑定关系","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"冻结骨干下用音频负分支响应偏移估计可靠性","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"全量评测显示固定对比解码有限而校准提升明显","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨题型泛化与帧数效率检验可靠性信号可迁移性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融隔离音频分支增量并对照视觉扰动池","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"固定分支已有信号但最优分支不稳定故需学习选择","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现核对与工程选型建议","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["National University of Defense Technology, Changsha, China"],"name":"Zixuan Dong"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Jiafu Tang"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Zhide Lei"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Zhe Cao"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Zijie Zhang"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Yanghai Wang"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Shihao Li"},{"affiliations":["National University of Defense Technology, Changsha, China"],"name":"Xiaodong Wang"},{"affiliations":["Academy of Military Sciences, Beijing, China"],"name":"Baoyun Peng"},{"affiliations":["Nanjing University, Nanjing, China"],"name":"Jiaheng Liu"}]
paper_digest_abstract_sha256: "db99c12fb7f3c8e912f32df72da1274c3437ef0cb1ec3a25130a8ffbf836bfa4"
paper_digest_sidecars: {"citation.bib":{"sha256":"15233be3eb3590416d39ce30486641d48be73601d5252d41aa690033d72ebf37","url":"/audio-research-portal/client/papers/2026-11-30/conference-2029463a79bc4428df7baab2/citation.bib"},"citation.json":{"sha256":"9f999bddcd7f42ef3d8491004b7a405c5e68a562c0f3c87498750f8106c90bac","url":"/audio-research-portal/client/papers/2026-11-30/conference-2029463a79bc4428df7baab2/citation.json"},"citation.ris":{"sha256":"44169c24f84f922292bb31924c1c48402fc5bac0f6b6ad289128c229c2d8656c","url":"/audio-research-portal/client/papers/2026-11-30/conference-2029463a79bc4428df7baab2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"85b4c01b2cbc9128fe079051ae33b02f625be1870e75acaa887fa2ecddc0e2d9","url":"/audio-research-portal/client/papers/2026-11-30/conference-2029463a79bc4428df7baab2/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.882"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.882"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.882"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.882/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.882.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8892f46d216ec62d1addd95ab7c1882fbfc77819ed8a63154611d1694d9550c5"
paper_digest_api_reader_plan_sha256: "a28c1f92017e83fb52778ff03a8101e43517b8b345ef4b28e516a032b2273084"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "bb9d955cd89f1f14cb7062dff4a65ae3ecf700806f2fceb50fe5963d3119570c"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7418be18b828bc9330fe75c95a29f18c09b0e775cde59dae33938a21d4dc64c1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9b4c1ebdd40a446c421a34bf88d62911649871257772444726806545248a85e5"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cd13fd84b6c679e1c1b19f40c6c880a58279de8dcdb83f615e6e59b3baa4fd24"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.uncertainty-estimation","label":"不确定性估计与校准"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"}]
paper_digest_primary_method: "不确定性估计与校准"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 长视频真实证据错误绑定的严格成对评测与音频扰动校准

> 英文题目：*OmniHalluc-L: Counterfactual Benchmarking and Modality-Perturbation Calibration for Long-Form Omni Hallucination*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.882`
> DOI：`10.18653/v1/2026.emnlp-main.882`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.882/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.882.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.8/10** | 创新 7.6/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 8.1/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.3/10

排名：前25% | 文档类型：数据集与基准

## 👥 作者与机构

- Zixuan Dong：National University of Defense Technology, Changsha, China
- Jiafu Tang：Nanjing University, Nanjing, China
- Zhide Lei：Nanjing University, Nanjing, China
- Zhe Cao：Nanjing University, Nanjing, China
- Zijie Zhang：Nanjing University, Nanjing, China
- Yanghai Wang：Nanjing University, Nanjing, China
- Shihao Li：Nanjing University, Nanjing, China
- Xiaodong Wang：National University of Defense Technology, Changsha, China
- Baoyun Peng：Academy of Military Sciences, Beijing, China
- Jiaheng Liu：Nanjing University, Nanjing, China

## 📌 核心摘要

**问题与瓶颈：** 长视频 Omni 助手处理 20 分钟以上音视频流，需对单条自然语言声明给出 YES 或 NO 判定，输入包含复现的人声、环境声、场景与事件，输出为声明是否成立。常见失效并非虚构内容，而是误绑定真实证据，即听对语句且看到对的事件，却将其归于错误的说话人、时刻、场景或模态。现有长视频评测侧重理解与推理，视觉幻觉与音视频混淆评测多为短片段或通用问答，条目级准确率可同时奖励受支持声明与其近反事实改写，无法检验关系一致性。

**核心思路与方法架构：** 与最接近的固定对比解码相比，实质增量是将单次扰动改为结构化可靠性探针加轻量校准，骨干保持冻结而分支子集、校准头与阈值只在训练视频上选择。沿一条具体声明追踪，模型先接收归一化长视频与文本声明，原生音视频分支给出典型 YES 与 NO 答案的对数几率、支持分数与不确定性，再保持视觉流不变而对音频流施加全局平移、分段平移、相邻交换与反转等负探针，记录分支答案与分数位移。融合特征经逻辑回归、极端随机树或梯度提升树映射为支持分数，视频级外折选择最优组合，测试时逐声明独立判定且不接触配对标识、反事实文本或证据区间，直击长程归因与跨流对齐的绑定失效。

**关键实验与核心代价：** 在 OmniHalluc-L 全量 3,600 条目与 1,800 隐藏配对上，Qwen3-Omni-Instruct 的严格配对准确率 SPA 从 41.55% 升至 51.09%，高于同骨干训练选择对比解码 MAD 的 44.62%，Qwen2.5-Omni-7B 从 32.06% 升至 36.22%，高于 MAD 的 34.06%，而闭源参考 Gemini 3.1 Pro 的原始问答为 76.54%，开放权重差距仍大。另两开放骨干方向一致，OmniVinci 从 31.17% 升至 32.89%，MiniCPM-o 4.5 从 36.22% 升至 41.44%。跨基准多选适配中，同方法将 Qwen3-Omni-Instruct 在 OmniVideoBench 从 39.50% 提升至 41.70%，在 WorldSense 从 49.24% 提升至 50.76%，方向一致但幅度小于域内。关键消融显示移除音频反事实分支特征后两骨干分别回落 1.12 和 1.39 个百分点，证实原生置信校准之外的绑定敏感位移确有增益。工程代价上该方法不更新 Omni 骨干，仅在视频级划分的训练折上拟合轻量可靠性层并选择分支子集与阈值，在按模型划分的 64、128 与 256 帧子集上以秒计延迟权衡准确率，因推理时只评估训练选中的少量探针而延迟低于全量对比解码的 MAD，却在各帧数档下保持更高准确率，表明更密视觉采样与更重固定解码不能替代绑定校准。

**适用边界与深读导览：** 结论成立前提是单声明离线验证与视频级划分下的配对盲测，未覆盖多轮对话、开放生成与交互式证据检索，校准依赖可读对数几率与置信特征因而闭源系统仅作原始问答参考。基准源视频平均 24.16 分钟、总量 256.87 小时，发布时仅含标识、文本、标签与诊断元数据而不重分发原始视频，许可限学术研究，视频失效时需按协议剔除。深究严格配对公式、探针定义与折内选择规则可查下方方法概述和架构，消融与跨基准细节可查实验结果表格与相邻说明。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ZexDong/omnihallucL-mprc> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长视频幻觉多为真实证据的错误绑定而非凭空捏造

长视频通用助手已从数秒短片走向 20 分钟以上的讲座、播客与直播。在这一跨度下，幻觉往往不是凭空捏造，而是把真实证据放错位置。模型可能听清了正确话语，也看清了正确事件，却把话语归于错误说话人、把声音贴到错误场景，或把事件拖出原有时刻。教学例子可标出：说话人甲在门铃响前讲解食谱，说话人乙真实存在但从未说过该话，若模型对两种归属都说正确，即为近乎真实的绑定错误。

标准视频问答按条目计分，难以捕捉这类错误。支持陈述与仅改绑定的反事实共享同一证据，局部看都似真，条目分会同时奖励两者。本文采用隐藏成对协议，每次只呈现一条陈述，要求回答是或否，隐藏对偶编号、对应反事实与一对一是否结构。仅当支持侧接受且反事实侧拒绝，才记一对正确。常答是或常答否得 0%，随机猜测期望为 25%，使回答偏好显形而非藏入条目分。

评测按关系而非表面内容划分三大家族。跨流时间检验音频与视觉流的顺序与边界，虚假共现检验真实场景、声音与动作的错误关联，长程归因检验跨越远距离的说话人、身份与来源连续性。细分为时间倒置、边界错位、场景误关联、同步误绑定、跨段拼接、说话人误归、身份混淆与来源连续 8 个子类型。证据区间仅作诊断元数据保留，不提供给模型，任务仍为模型归一化输入上的单查询判断。

基准规模为 3,600 条陈述，组成 1,800 个隐藏对，来自 638 个长视频，平均 24.16 分钟，共计 256.87 小时。在此严格标准下，开放权重模型表现偏弱，Qwen2.5-Omni-7B 仅 32.06%，Qwen3-Omni-Instruct 仅 41.55%，而闭源参考达 76.54%。误差遍布三大家族，纯视频与纯文本探针同样低迷，说明缺口不在语言常识或单模态识别，而在跨模态绑定的关系一致性。

### 四阶段构建流程保持证据真实只改绑定关系

为理解证据如何保持真实而仅改动绑定关系，需要先看清从切分、隔离标注到人工核验的完整流程。下段示意图按从左到右顺序展示 4 个阶段的输入形态、标注视图与检验点，重点观察音频与视觉如何隔离标注后再对齐，有助于对照后文特征来源与捷径防控设计。

[![原论文 Figure 2：OmniHalluc-L construction pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9380738ba863/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9380738ba863/figure-1.png)

*论文图 1：四阶段基准构建流程：长视频切分、隔离标注、支持与反事实成对撰写及人工核验（原论文 Figure 2）。*

像素自左向右分为四栏。第一栏按 100 秒块与 50 秒重叠切分长于 20 分钟的视频，分别撰写带时间戳的纯音频与纯视觉粗细粒度描述，示例含 11:48-12:02 的话语与 11:49-12:03 的草地行走。第二栏对齐两类描述生成受支持陈述。第三栏按说话人、内容、顺序与事件 4 类规则做最小改动，强调同一证据不同绑定。第四栏检查证据支持、似真但假、仅改绑定与需跨模态绑定，给出接受或拒绝。

切分策略兼顾漂移与跨界线索。100 秒块与 50 秒重叠既限制描述漂移，又保留跨越边界的语音与音视频线索。标注阶段刻意隔离模态，描述音频时不看画面，描述视觉时不听声音，使流程不提前求解跨模态关联。粗粒度给出区间概览，细粒度给出逐句动作与对白，均带时间戳，为后续对齐提供事实基础。

人工核验保证近乎真实而非过于明显。2 名标注者按五项清单独立审查肯定蕴含、反事实似真但假、共享证据、仅改绑定与无捷径泄露，6.9% 分歧由第 3 名资深复核。最终接受拒绝一致率为 93.1%，Cohen κ 为 0.84，逐项平均为 95.2%。候选中 31.8% 被拒，68.2% 保留，主因含可凭转录作答 26.8%、反事实不可信 23.2%、敏感内容 16.6% 与蕴含不完整 14.1% 等。

评测公平性依赖固定问询无关预处理。同一视频的所有陈述共享一次归一化输入，按模型上下文上限取最长表示或均匀采样 256 帧，不使用证据区间、检索窗口、对偶编号与对应反事实。开放权重模型从规范是与否对数几率读取二元边际与归一化支持分，闭源系统解析生成文本，温度设为 0 并关闭外部工具，模糊回答最多重试 3 次仍不可解析则记错。主要指标为严格对准确率，条目准确率等仅作诊断。

### 冻结骨干下用音频负分支响应偏移估计可靠性

长程绑定错误难在相关证据已在响应通路中。真实话语归错人、真实声音贴错景、真实事件被拖出时刻，都不是缺证据而是关系错。单一扰动无法覆盖全部，短位移扰动跨流时间，邻段交换扰动局部共现，远距位移与反转扰动来源连续性。同一扰动对甲陈述有效，对乙可能无关，因此把扰动当作可靠性探针，检验原生判断在绑定被扰动时是否依然自洽，而非当作通用对比公式。

下图展示冻结骨干下原生与多分支并行查询、诊断统计与折内选择校准的完整链路。建议沿从左到右的箭头阅读，先看输入与探针构造，再看共享模型输出，最后看融合特征与阈值判定，有助于理解何处学习、何处冻结。

[![原论文 Figure 4：MPRC overview. A frozen Omni backbone is queried under native audio-visual input and structured…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9380738ba863/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9380738ba863/figure-3.png)

*论文图 3：冻结骨干下原生与音频负分支并行查询、折内分支选择与轻量校准判定链路（原论文 Figure 4）。*

像素分为四栏。输入栏含 20 分钟以上长视频、音频波形、绑定查询与位移、片段位移、片段交换与反转等探针库。共享冻结模型栏输出原生 h0、可选纯文本与各分支 h1 至 hj，权重共享。诊断栏比较相对 h0 的边际变化、散度、不一致率与多指标汇总，并在折内学习前 K 子集。融合栏拼接原生、探针与聚合统计得到融合特征，再经候选校准器选定阈值，输出 0 至 1 支持分判定是或否。

可靠性特征围绕响应偏移构建。记冻结骨干为 F，原生查询得 h0，抽取回答、支持置信度、是与否边际与不确定性。音频负分支保持视觉不变仅扰动音频，分支特征含分支回答置信度及相对原生的支持分、边际与不确定性增量。可选纯文本先验仅在验证选中时纳入。候选子集的表示拼接上述 3 组，随具体视频与陈述变化而敏感，子集本身由训练视频决定，不使用测试对信息。

选择与推理保持视频级隔离与对盲。每个视频级外折在训练视频上搜索分支子集、阈值与轻量头，候选含对数几率回归变体、极端随机树与梯度提升树。字典序规则优先折外严格对准确率、条目准确率、预测是比例接近 50% 与分支紧凑。测试时每条独立打分并与阈值比较，不见对偶编号、反事实、证据区间与检索窗口，不施加一对一约束。全程不更新音频编码器、视觉编码器与语言模型。

### 全量评测显示固定对比解码有限而校准提升明显

全部评测采用按视频划分的五折，同一来源视频的全部问题进入同一折，可训练部件仅在训练视频上拟合，再到留存视频上打分，结果报告折均值与按视频自助得到的 95% 区间。比较保持骨干参数冻结，原生直接判断、训练内选定对比强度的对比解码与在标注训练视频上拟合轻量可靠性层的校准方法同台比较，骨干的音频编码、视觉编码与语言模型均不更新。条目准确率、均衡条目准确率与预判为是比例仅作诊断，因为条目指标可能掩盖先验偏向与对偶坍缩。推理采用固定问询无关时间预处理与抽帧归一，对同一视频共享输入，不按问询选取证据区间与检索窗口。

每一折内在训练视频上搜索分支子集、阈值与轻量分类器，依据训练折外预测的严格对准确率、条目准确率、预判为是比例的均衡性与分支精简度按字典序选优，留存视频的每条主张独立打分，不输入对偶编号、配对反事实与证据区间，也不施加一正一负约束。闭源系统不暴露对数几率与置信特征，仅作原生直接判断参考，不参与校准。

下表汇总四款开放权重模型的原生直接判断与校准后严格对准确率，数值为原文逐字引文覆盖，单位与精度保持原样。

| 模型 | 原生直接判断 | MPRC 校准后 |
| Qwen2.5-Omni-7B | 32.06% | 36.22% |
| Qwen3-Omni-Instruct | 41.55% | 51.09% |
| OmniVinci | 31.17% | 32.89% |
| MiniCPM-o 4.5 | 36.22% | 41.44% |

表中 Qwen2.5-Omni-7B 由 32.06% 升至 36.22%，Qwen3-Omni-Instruct 由 41.55% 升至 51.09%，另两款开放权重模型亦有数个百分点提升。固定对比解码对每款骨干仅带来 0.77 至 3.07 个百分点的改善，说明扰动含信号但固定规则有限。最强闭源参考达 76.54%，开放权重与之差距仍大，留有较多提升空间。

#### 长程归因与共现的增量来源

家族细分上长程归因增量最大，Qwen2.5-Omni-7B 由 29.38% 升至 36.08%，Qwen3-Omni-Instruct 由 44.14% 升至 56.38%，虚假共现亦由 42.13% 升至 52.34%。这些正是需要把真实证据指派给正确事件、来源与远距语境的情形，条目置信容易混淆谁在何时何境做了何事。校准并非只修正低置信条目，而是在证据真实但关系易错处收紧支持判定。骨干越强增量反而越大，说明更清晰的置信间隔与扰动响应为可靠性层提供了更可分的信号。

#### 单模态不可约化核验

公平性核验表明任务不可约化为单模态。纯视频模型 Qwen3-VL-32B 仅 30.79%，纯文本探针远低于 25% 随机期望，Qwen2.5-Omni-7B 与 Qwen3 分别仅 7.56% 与 6.30%，且预判为是的比例分别为 5.75% 与 95.62%，一端保守一端偏是，说明低分并非单一先验所致。语音转录加蕴含判断仅 3.78%，条目准确率为 51.64%，95.7% 对偶两侧给出相同答案，转录无法分离支持与反事实。各家族长程归因亦仅 4.44% 左右，证实转录可答项目已被筛除。误差遍布三大家族，证实基准为绑定诊断而非通用问答榜单。

### 跨题型泛化与帧数效率检验可靠性信号可迁移性

为检验可靠性信号在无隐藏对结构下是否仍有效，将每选项表示为原生选择分与音频负视图下选项分偏移，骨干保持冻结，适配均在目标视频折内完成。下表为 OmniVideoBench 与 WorldSense 选择题准确率 (%) 精简子集。

| Model | Raw | MPRC | Cal.+Opt. |
| --- | --- | --- | --- |
| Qwen2.5-Omni-7B | 34.30 | 35.50+1.20 | 34.80+0.50 |
| Qwen3-Omni-Instruct | 39.50 | 41.70+2.20 | 43.10+3.60 |
| Qwen2.5-Omni-7B | 43.00 | 45.24+2.24 | 48.36+5.36 |
| Qwen3-Omni-Instruct | 49.24 | 50.76+1.51 | 54.16+4.92 |

子集中纯 MPRC 4 组均为正向增量：OmniVideoBench 侧 Qwen2.5-Omni-7B 由 34.30% 升至 35.50%，Qwen3-Omni-Instruct 由 39.50% 升至 41.70%，WorldSense 侧分别由 43.00% 升至 45.24% 与由 49.24% 升至 50.76%，叠加目标校准与位置归一化后进一步走高，幅度小于域内提升。

若增加视觉采样密度或固定解码开销能否替代校准，需在 64 帧、128 帧与 256 帧子集上对照严格对准确率 (%) 与延迟 (s)。下图分四面板展示主曲线、家族细线与效率权衡，上排为帧数趋势，下排为延迟。

[![原论文 Figure 5：Frame-count and efficiency diagnostics on per-model frame-count subsets.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9380738ba863/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9380738ba863/figure-4.png)

*论文图 4：帧数与效率诊断：不同输入帧下原生、对照解码与校准的准确率及延迟对比（原论文 Figure 5）。*

上排横轴为输入帧数，纵轴为严格对准确率 (%)，原生、MAD 与 MPRC 粗线随帧数增加而上升，且每个密度下红色 MPRC 居最上，细家族线走势不一，个别在 128 帧至 256 帧段持平或回落。下排横轴为延迟 (s)，纵轴为准确率 (%)，选中分支 MPRC 以约 0.92 倍与 0.82 倍于 MAD 的耗时取得高出 2.16 个百分点与 6.47 个百分点的准确率，计时分属不同后端且为未融合成本，不可跨硬件直接比速。

### 消融隔离音频分支增量并对照视觉扰动池

为分离原生置信度校准与绑定敏感偏移的各自贡献，采用精细部件隔离协议，完整行在诊断设定下重测，不替代主表。下表展示保留全部特征与去除音频反事实分支特征时的严格对准确率与平均选中分支数。

| Model Variant | All | Drop | K |
| --- | --- | --- | --- |
| Full | 36.22 | 0.00 | 2.60 |
| w/o Aud. | 35.10 | 1.12 | - |
| Full | 51.09 | 0.00 | 4.00 |
| w/o Aud. | 49.70 | 1.39 | - |

在所展示子集中，加入音频分支特征使 Qwen2.5-Omni-7B 由 35.10% 升至 36.22%，Qwen3-Omni-Instruct 由 49.70% 升至 51.09%，分别对应 1.12 与 1.39 个百分点的增量。平均选中分支数分别为 2.60 与 4.00，说明无需动用全部探针。原文完整 Table 4 还含去除几何与不确定性特征的对照（本精简表未列出），完整结构可查原文。

主分支库为何只用音频负扰动而不用视觉扰动，需要在开发诊断中对照音频池与音视频混合池。下表展示不同选择设定下两池的诊断准确率与定性观察，数值为开发诊断而非主要基准数。

| Model | Selection setting | Audio | Audio+Video |
| --- | --- | --- | --- |
| Qwen3 | Best family in pool | 44.26 | 43.37 |
| Qwen3 | Duration reliability top-K | 43.27 | 42.77 |
| Qwen2.5 | Mean-z selection | 34.22 | 32.45 |

在所展示子集中，音频池在 3 组设定下分别以 44.26% 对 43.37%、43.27% 对 42.77%、34.22% 对 32.45% 高于混合池，另一组持平为 35.33% 对 35.33%。定性观察均为音频池更高或无额外增益。解释是视觉扰动可能破坏判断所需的视觉证据，而音频扰动在保留画面的同时扰动绑定。原文完整 Table 10 另有一行 Qwen2.5 最优家族对照（本精简表未列出），不影响音频池更稳的判断。

### 固定分支已有信号但最优分支不稳定故需学习选择

为理解严格成对计分为何需要长视频，先看基准规模与证据分布。基准包含 3,600 项单声明问答，组织为 1,800 对隐藏支持与反事实，来源为 638 个长视频，平均 24.16 分钟，共计 256.87 小时。说话人、声音与场景在数分钟内反复出现，局部证据真实但绑定关系易错。下表汇总规模，便于后文把固定分支诊断放在长程绑定背景下阅读。

| 内容 | 规模 |
| --- | --- |
| 单声明问答 | 3,600 项 |
| 隐藏成对 | 1,800 对 |
| 来源视频 | 638 个 |
| 平均时长 | 24.16 分钟 |
| 总时长 | 256.87 小时 |

规模表显示证据距离可拉得很长，同一说话人在首尾复现时仍须保持归属一致。这正是后文固定分支只扰动音频而保持画面不变的原因：视觉证据保留，音频关系受扰，模型响应的变化才能暴露绑定是否可靠。原生音视频查询给出基础置信与对数几率差，分支查询给出答案、置信与差值变化，轻量层据此判断是否采信原生判定，也为校准层提供可比的灵敏度信号。

为检验音频负视图自身是否已含绑定信号，在子集上用单一预设分支直接打分，不做折内选择与校准。下表对比 MAD 与多个固定音频分支的严格成对准确率、增量与耗时，结果为诊断性质，不替代全量主结果。

| Method / branch | SPA | ∆ | Time |
| --- | --- | --- | --- |
| MAD | 36.33 | 0.00 | 20.12s |
| Fixed audio shift 60s | 36.88 | +0.55 | 13.05s |
| Fixed segment swap 60s | 36.98 | +0.65 | 12.62s |
| Fixed audio shift 30s | 36.26 | -0.07 | 13.78s |

在所展示子集中，固定 60 秒段交换达 36.98%，高出 MAD 的 36.33%，固定 60 秒音频位移亦达 36.88%。固定 30 秒位移为 36.26%，略低于 MAD，说明同一扰动在不同设置下可由正转负。分支保持视觉流不变，只改变音频时序或邻段组合，时移考验跨流对齐，段交换考验局部共现，长程错位考验归属连续。原文完整诊断还含 60 秒段位移与 90 秒段位移等分支，最优分支并不稳定。最终方法不硬编码单分支，而在训练视频上学习分支子集、校准头与阈值，测试时保持单查询盲推断，选择过程只用训练视频，不接触测试对偶标识与证据区间。

长程说话人一致性案例能直观显示严格成对计分为何必要。下图用 18 分钟跨度的同一主持人首尾证据对比闭源参考与三款开放权重加 MPRC 后的成对判定，建议先看时间轴再看中部对偶最后看底部输出，有助于理解几乎真实错误的含义。

[![原论文 Figure 6：Long-range speaker-consistency case study.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9380738ba863/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/9380738ba863/figure-5.png)

*论文图 5：长程说话人一致性案例：间隔 1,102.90 秒的首尾证据与成对判定对比（原论文 Figure 6）。*

像素顶部标注真实证据存在但关系须跨 18 分钟保持一致，时间轴标出 00:29-00.37 自我介绍与 18:48-21.20 订阅结尾，间隔 1102.90 秒。视频总长为 21:20，中部并列支持陈述真与反事实陈述假，仅绑定关系不同。底部四列中 Gemini 3.1 Pro 对两侧均答是导致成对错误，其解释虽提到 20:48 再现却结论不一致。三列分别为 Qwen2.5 加 MPRC、Qwen3 加 MPRC 与 MiniCPM 加 MPRC，均答是与否，成对正确且均由原生错误翻转。

### 适用边界、复现核对与工程选型建议

适用边界首先是任务形态。单陈述验证可直接度量支持一致性，但不覆盖多轮对话、开放生成与交互式证据搜寻，把严格绑定评测扩展至这些设置仍为未来工作。评测时一次只呈现一个陈述，成对编号与对应反事实保持隐藏，仅当支持陈述被接受且反事实被拒绝才记一对正确，常答是或常答否得 0%，随机猜测期望为 25%。MPRC 为事后冻结校准，最适用于能暴露置信度或选项分数的模型，闭源系统因无对数几率特征仅作原生参考。残余误差集中于时间边界定位与音视频对齐，身份来源与场景事件线索覆盖不足，说明强模型仍常检索到证据却欠缺关系特异性。

复现核对需区分三件事。MPRC 实现代码作者资源当前可用，含安装与推理说明，文档完整度为部分。基准标注、提示与评测脚本将在同一公开仓库发布，原始长视频不随库分发，受原平台条款约束，采用限学术研究许可。实验采用视频级五折划分，同一来源视频的全部问题进入同一折，可训练部件只在训练视频上拟合后再评留出视频。闭源调用需按附录接口编码、温度 0、关闭外部工具与检索，文本解析规则、帧采样与视频级划分需与原文附录一致，否则严格对准确率不可比。

工程选型上，若任务涉及谁在何时何场景说了做了什么的绑定判断，应优先采用严格成对思路自检，避免仅看条目准确率。若骨干已冻结且能取到边际与分支偏移，优先学习少量音频负分支而非全池或固定单分支，平均 2.60 至 4.00 个分支即可。短全局偏移与片段偏移检验跨流时间，相邻片段交换检验虚假共现，长距离偏移与反转检验长程归属，分支子集只在训练视频内选定，测试时保持视觉流不变。若需提速，增加帧数与固定重解码不如选中分支校准划算，但须在同后端内计时。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与码率细节；评测采用固定问询无关视频预处理，开放模型统一采样 256 帧，MiniCPM-o 4.5 采用 64 帧音视频设置，帧数诊断另设 64 帧、128 帧与 256 帧对照；延迟在分模型后端内计时，未给出跨硬件统一 RTF。
- **训练与评测数据**：OmniHalluc-L 含 3,600 条单陈述问答，1,800 个隐藏支持与反事实对，638 个长视频平均 24.16 分钟共计 256.87 小时；评测另用 OmniVideoBench 1,000 道选择题 628 个视频与 WorldSense 3,172 道选择题；全部采用按视频划分五折，同一视频问题同折。
- **算力与训练耗时**：Qwen2.5-Omni 计时在 A100-80G 上，Qwen3-Omni 计时在 H200 后端上；训练步数与卡数原文未披露；MPRC 为未融合实现成本，按选中分支调用求和。
- **核心超参数与配置**：优化器与学习率原文未披露；分支候选含 30 秒与 60 秒全局位移、60 秒与 90 秒片段位移、60 秒邻段交换与反转；校准头搜索含对数几率回归变体、极端随机树与梯度提升树，字典序优先严格对准确率、条目准确率、预测是比例与分支紧凑。
- **推理速度与部署开销**：选中分支 MPRC 快于 MAD，相对耗时约 0.92 倍与 0.82 倍，延迟减少约 1.2 秒与 3.3 秒且严格对准确率更高；原生直接判断最快但准确率最低；参数量与显存原文未披露。
- **开源产物与协议状态**：作者资源当前可用，MPRC 实现代码已公开并含安装与推理说明，文档完整度为部分；基准标注、提示与评测脚本将在同一公开仓库发布，原始视频不随库分发。
- **附录与补充材料要点**：附录给出输入归一化、是否回答解析、闭源接口编码与温度 0 设置、子类型定义、证据元数据、人审五项清单与一致率、转录对照、探针定义、对照解码对比口径、选择题适配特征、长程案例与闭源误差分析及提示模板；许可限学术研究。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.8/10** | 创新 7.6/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 8.1/10 | 开源 6.0/10 | 可复现 5.2/10 | 工程/实践 6.3/10
- 排名：前25% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.882`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.882/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.882.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.882`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：从同一音视频证据构造受支持与最小编辑反事实并以严格配对计分，转为关系一致性检验。

- 核心优势：首个长视频Omni幻觉基准覆盖638个长视频与三族八子类型，配对盲测设计严密。

- 主要短板：固定单分支不稳定且视觉扰动池未稳定超越纯音频池，可能遗漏视觉侧绑定失效。

- 主要短板：校准头超参与阈值搜索空间等细节未说明，关键训练配置缺失影响复现完整度。

- 主要短板：固定压缩与256帧采样可能丢弃远距证据，帧数分析仅为子集趋势而非全基准替代。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
