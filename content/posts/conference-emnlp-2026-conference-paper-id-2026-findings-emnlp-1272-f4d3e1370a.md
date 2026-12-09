---
title: "Perception Is the Bottleneck for Large Audio Reasoning Models"
date: 2026-12-08
draft: false
description: "论文发现强制思考变差源于感知错误占 58.0% 而非逻辑不足，提出 Audio-ReaPer 以稠密描述冷启动、多线索强化与密度区间 0.2 至 0.6 约束，在 MMAR 以 68.5% 超越闭源模型，代价是依赖大容量评估器且未验证部署延迟。"
tags: ["SFT", "可验证奖励强化学习", "语音", "音频推理"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "感知是音频推理的瓶颈：Audio-ReaPer 的感知增强训练"
paper_digest_original_title: "Perception Is the Bottleneck for Large Audio Reasoning Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1272"
paper_digest_workbench_source_sha256: "2d2f0b6116b2f15337e0cb11dc080276c622d5917b523060b5a6afd6b3c01a52"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1272/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1272.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文发现强制思考变差源于感知错误占 58.0% 而非逻辑不足，提出 Audio-ReaPer 以稠密描述冷启动、多线索强化与密度区间 0.2 至 0.6 约束，在 MMAR 以 68.5% 超越闭源模型，代价是依赖大容量评估器且未验证部署延迟。"
paper_digest_reader_sections: [{"heading":"强制思考反而变差：瓶颈在听觉感知而非逻辑推导","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Audio-ReaPer 用智能体数据与两阶段训练重建感知基础","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"感知密度奖励把推理轨迹约束在中间地带","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从稠密描述冷启动到多线索强化学习的训练目标","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三套基准上的精度跃升与更平稳的强化学习曲线","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉哪一块损失最大与评估器是否依赖闭源模型","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University","Nanyang Technological University","Shanghai Innovation Institute"],"name":"Ziyang Ma"},{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University"],"name":"Ruiyang Xu"},{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University"],"name":"Wenming Tu"},{"affiliations":["The Chinese University of Hong Kong"],"name":"Zhenghao Xing"},{"affiliations":["Qwen Team, Alibaba Group"],"name":"Yuxuan Wang"},{"affiliations":["Qwen Team, Alibaba Group"],"name":"Yunfei Chu"},{"affiliations":["Qwen Team, Alibaba Group"],"name":"Jin Xu"},{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University"],"name":"Kai Yu"},{"affiliations":["Qwen Team, Alibaba Group"],"name":"Junyang Lin"},{"affiliations":["Nanyang Technological University"],"name":"Eng Siong Chng"},{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University","Shanghai Innovation Institute"],"name":"Xie Chen"}]
paper_digest_abstract_sha256: "8de91c76673f801e75594d7ba97d21692c8d9d1de140462eab1c17ff1200c458"
paper_digest_sidecars: {"citation.bib":{"sha256":"3583c7d627be3a49f4b5e0ed9e6029bedc068598fc5ae1e9656b9c7e42c36119","url":"/audio-research-portal/client/papers/2026-12-08/conference-f4d3e1370ac466c9bd1fd986/citation.bib"},"citation.json":{"sha256":"c63486294c305b4784b4d0e283a734fb61cbc7d783ce9945e443d6e342c44723","url":"/audio-research-portal/client/papers/2026-12-08/conference-f4d3e1370ac466c9bd1fd986/citation.json"},"citation.ris":{"sha256":"cc69f25ba02d54448c67c965db75ce87829cec38babc9fec236de65f2110ac58","url":"/audio-research-portal/client/papers/2026-12-08/conference-f4d3e1370ac466c9bd1fd986/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"037176842aa27b5128f6dbdad312b1d97ad156c94477b44f58600291b11daab7","url":"/audio-research-portal/client/papers/2026-12-08/conference-f4d3e1370ac466c9bd1fd986/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1272"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1272"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1272"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1272/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1272.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "222c0975b8428e927b765fa82986ff272bbcbe993c11ce90b5a32f19871e3e83"
paper_digest_api_reader_plan_sha256: "2a6049664f4a3f55263580f7f544cd3b9f00b87ad70f8be65d646b744c4c6b1e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ea8b47686fba871c71b8eae0885fa2574f8945ada0c2c33050d5fa5afd0cf6be"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d59011af81a900986dfab3d9b838d64b16df0536139da0df536b47dc856ee215"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "4efd30656908ff0655c054424240518879220a0e950d1b79cd0ffbc5fe3942cd"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f2e3100d97592aa67490731e524d27042c5ef0391b2e18ff26d9192210169294"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "7a5201b6bd59ed459407e533c12301a5f68802b3bab654389871231ea3b3db36"
paper_digest_publication_view_derivation_sha256: "79708475f36b447451123d5f4111da96cbc5d9b5c6d9dec916b44b36b899f8ae"
paper_digest_publication_view_article_sha256: "a896cc5d84825c0a64f4ad2c1fc3127327850314ae0c45a238f8770e4cbe2f5b"
---

# 📄 感知是音频推理的瓶颈：Audio-ReaPer 的感知增强训练

> 英文题目：*Perception Is the Bottleneck for Large Audio Reasoning Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1272`
> DOI：`10.18653/v1/2026.findings-emnlp.1272`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1272/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1272.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Ziyang Ma：X-LANCE Lab, Shanghai Jiao Tong University；Nanyang Technological University；Shanghai Innovation Institute
- Ruiyang Xu：X-LANCE Lab, Shanghai Jiao Tong University
- Wenming Tu：X-LANCE Lab, Shanghai Jiao Tong University
- Zhenghao Xing：The Chinese University of Hong Kong
- Yuxuan Wang：Qwen Team, Alibaba Group
- Yunfei Chu：Qwen Team, Alibaba Group
- Jin Xu：Qwen Team, Alibaba Group
- Kai Yu：X-LANCE Lab, Shanghai Jiao Tong University
- Junyang Lin：Qwen Team, Alibaba Group
- Eng Siong Chng：Nanyang Technological University
- Xie Chen：X-LANCE Lab, Shanghai Jiao Tong University；Shanghai Innovation Institute

## 📌 核心摘要

**问题与瓶颈：** 音频推理任务以混合语音、音乐与环境声的音频片段加单项选择题为输入，以选项答案与思维链为输出，要求模型先准确感知声学细节再做多步演绎。现有主流路线沿用文本域 R1 范式，用问答型思维链数据做冷启动监督微调，再用可验证奖励强化学习直接优化答案正确率，隐含假设推理能力会随思维长度自发涌现。论文在 MMAR 基准上对 Qwen2.5-Omni 的复现显示相反现象，强制思考使平均准确率从直接回答的 56.70% 下降至 47.40%，推理反而放大感知缺口形成幻觉。同一模型的失败模式统计进一步指出感知错误占 58.0%，推理错误占 36.7%，指令遵循错误占 3.2%，重复错误占 2.1%，说明瓶颈不在逻辑演绎而在听觉证据缺失。

**核心思路与方法架构：** 与标准问答思维链加原始 GRPO 的强基线相比，Audio-ReaPer 保留 Qwen2.5-Omni-7B 全参数微调主干，增量在于把后训练重构为感知优先的三段约束，分别改造冷启动数据、强化学习数据与奖励函数。单条样本处理时，智能体以 Query-Observation 多轮探查替代单遍描述，最多交互 10 轮并在信息收敛时提前停止，将多轮证据合成为包含音色、时序关系与背景事件的稠密描述，再由大语言模型从轨迹中合成需综合多线索的多选题。跨模态一致性过滤同时运行音频工具链与视频工具链生成描述，仅保留语义一致的高置信样本，使 AVQA 原始 57,015 个视频过滤为 17,923 个样本，原文未披露采样率与特征帧率故不展开张量维度。强化学习采样思维链被冻结的评估器切分为感知单元与推理单元，统计感知词元占比 \(\rho\)，原文以公式定义 \(\rho\) 为感知词元数除以思维链总长度。仅当 \(\rho\) 落在区间 [0.2, 0.6] 内时给予感知密度奖励 1，否则为 0，并以权重 \(\lambda\) 为 1 与正确率及格式奖励相加，从而同时惩罚脱离音频的空谈与只罗列细节的冗述。推理时模型以端到端方式直接输出思维链与答案，不调用外部工具。

**关键实验与核心代价：** 在 MMAU Test-mini 的 1,000 道单选题上，Audio-ReaPer 平均准确率 76.4% 高于骨干 Qwen2.5-Omni 的 71.5% 与同源标准范式基线 R1-AQA 的 65.6%，但低于同表专有 Qwen3-Omni Flash Instruct 的 77.6%，表明开源端到端范围内领先而非全表绝对最高。在 MMAU-Pro 对齐 MMAR 分类体系的 3,548 个样本子集上，模型平均准确率 60.7% 高于 GPT-4o Audio 的 58.3% 与 Gemini 2.0 Flash 的 57.3%，但低于 Gemini 2.5 Flash 的 62.7%。在强调多步演绎的 MMAR 的 1,000 个专家标注样本上，模型平均准确率 68.5% 高于骨干的 56.7% 与此前开源推理模型 Audio-Flamingo 3 Thinking 的 60.1%，高于 GPT-4o Audio 的 63.5%，且高于 Qwen3-Omni Flash Thinking 的 68.1%，但低于专有指令模型 Qwen3-Omni Flash Instruct 的 69.8% 与智能体 SAR-LM 的 69.3%。关键消融显示去掉感知聚焦强化学习数据后 MMAR 从 68.5% 变为 62.6%，去掉感知增强监督微调后变为 65.2%，去掉密度奖励后变为 67.0%，证实多线索问题构造贡献最大而密度约束负责收尾增益。代价方面论文披露感知增强监督微调在 8 × A100 80GB 上训练 8 小时，感知聚焦强化学习训练 22 小时，采样温度为 1 且 Top-p 为 0.9，未披露推理时延、吞吐或实时因子，评测均为选择题准确率，未涉及人工主观 MOS 与 UTMOS 等神经代理指标的听感对比。

**适用边界与深读导览：** 上述结论成立前提是经音画一致性过滤的可验证音频、单选题准确率与冻结 GPT-4o 评估器定义的密度区间，未覆盖开放式生成、空间音频、长时流式部署或强噪声不可接地场景。需深究目标函数与优势归一化细节可看方法概述和架构中的公式阐释，需核对细分模态与混合模态差异可看实验结果中的对照表与区间搜索分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 强制思考反而变差：瓶颈在听觉感知而非逻辑推导

大型音频语言模型已能较好完成语音识别与事件检测等浅层任务，研究重心转向混合语音、音乐与环境声的多步推理。常见做法沿用文本领域的两段式做法，先用思维链数据做监督微调冷启动，再用可验证奖励强化学习同时约束正确率与格式。作者观察到反常的思考悖论，强制模型输出推理过程反而低于直接回答，提示瓶颈可能不在逻辑推导本身。

#### 失败模式占比统计

为定位失败来源，作者沿用 MMAR 的 4 类错误划分，对更强的 Qwen2.5-Omni 在推理模式下的失败样本做统计。阅读饼图时可先核对各扇区标签与百分比，再比较红色与蓝色扇区的面积差异，判断更强语言骨干是否自动解决听觉特征与语义理解之间的错位。该分布是后续反事实注入实验的直接动机。

[![原论文 Figure 1：Qwen2.5-Omni reasoning error analysis of failure modes on the MMAR benchmark.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/350d8dbb89aa/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/350d8dbb89aa/figure-2.png)

*论文图 2：Qwen2.5-Omni 在 MMAR 上失败模式占比，感知错误超过半数（原论文 Figure 1）。*

饼图显示感知错误占 58.0%，推理错误占 36.7%，指令遵循错误占 3.2%，重复错误占 2.1%，四项合计 100.0%。即使骨干升级到 Qwen2.5-Omni，感知错误仍为最大失败来源，占比超过半数，说明单纯增强语言能力不能自动建立可靠的听觉证据。这为后文强调先听准再推理提供了统计依据，也排除了仅靠扩大推理数据就能解决问题的预期。

#### 反事实线索注入验证

为区分缺逻辑还是缺证据，作者手工标注每题思维链，再用语言模型拆分为感知线索与推理线索，分别注入提示词做上限测试。对比直接回答与强制思考两种模式，重点观察仅加推理线索、仅加感知线索与无线索 3 种条件下的准确率变化，判断哪类线索更能激活模型内在推理能力。

[![原论文 Figure 2：Oracle study with different cues to inject into Qwen2.5-Omni during reasoning.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/350d8dbb89aa/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/350d8dbb89aa/figure-1.png)

*论文图 1：直接回答与强制思考在有无线索条件下的准确率对比（原论文 Figure 2）。*

折线图纵轴为准确率，直接推理蓝色实线在无线索时为 56.7%，加推理线索升至 59.7%，加感知线索升至 65.0%，分别对应 3.0 个百分点与 8.3 个百分点的增益。强制思考红色虚线在无线索时仅 47.4%，明显低于直接推理的 56.7%，加感知线索后达到全场最高 68.3%，高于直接推理加感知线索的 65.0%，图注标出高出 3.3 个百分点。这说明推理能力内在于语言骨干，缺少准确听觉证据时思考会放大幻觉，补足感知后思考才转为增益。

### Audio-ReaPer 用智能体数据与两阶段训练重建感知基础

与最近的 R1 式音频推理做法相比，Audio-ReaPer 保留 Qwen2.5-Omni-7B 骨干与分组相对策略优化的总体思路，但替换了冷启动与强化学习的数据与奖励设计。标准做法用语言模型生成的问答加思维链做冷启动，再用正确率加格式奖励做标准强化。Audio-ReaPer 改为感知增强的稠密描述做冷启动，多线索依赖问答做强化，并增加感知密度奖励约束推理轨迹，全程全参数微调，目标是先建立可靠听觉证据再做推导。

为看清三部分如何衔接，可沿框架图从左向右阅读。左侧为多轮查询与观察的智能体数据生成与音视频一致性过滤，中间为感知增强监督微调与感知聚焦问答生成，右侧为采样轨迹组、3 种奖励函数与优势估计的强化闭环，顶部为评估器统计感知词占比的放大细节。图中钢琴 4 段演奏示例展示了从证据到选项的完整链条。

[![原论文 Figure 3：Illustration of the Audio-ReaPer.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c8cb15701c7/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3c8cb15701c7/figure-3.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 3（完整原页；图注未完整抽取，以原页为准）。

*论文图 3：从智能体取证到监督微调再到强化奖励的完整训练框架（原论文 Figure 3）。*

左侧智能体以 GPT-4o 为中央控制器，配合 Gemini 2.5 Flash 与 GPT-4o Audio 做听觉与视觉感知，Qwen3 系列模型加速生成，转写与时间戳由专用语音模型完成。侦探与观察者最多交互 10 轮，信息收敛即早停。音频与视频两路独立生成的描述做语义一致性比对，剔除雨声误判瀑布、海豚叫误判鸟叫等高歧义样本，原始 57,015 个视频仅保留 17,923 个。中间稠密描述记录音色、时序与背景事件，4 段钢琴问答以第四段最佳为正确答案，右侧每组采样 8 条轨迹，分别计算密度、格式与正确率奖励再估计优势。

原文未披露音频采样率、帧长、特征维度与 1 秒样本的张量形状变化，也未给出编码器与语言模型之间的投影细节，因此无法逐层列出帧率与维度。能确认的是监督数据约 18,000 条描述、强化数据约 18,000 道多线索选择题，均源自上述高置信子集，问题要求综合多个相关听觉线索并做逻辑推导，避免单步模式匹配与语言先验捷径。

### 感知密度奖励把推理轨迹约束在中间地带

仅以回答正确与否为奖励时，强化探索易塌缩为两种退化形态。一种是感知不足的空转长文，生成听似合理的自述却脱离实际音频输入，缺少可核查的听觉证据支撑。另一种是感知过载的细节堆砌，穷举细碎声响却不综合为连贯推导，缺少从证据到答案的收敛。推理放大会把感知缺口转为无据发挥，作者据此提出有效思维链应在两者之间保持平衡，既扎根于听觉证据又保留推导空间，感知密度奖励即为约束轨迹的门控设计。

对给定音频提问，设生成链共含 \(T\) 个词元，评估器先将子序列区分为感知单元与推理单元，指示函数 \(IP\) 标记属于感知描述的词元，密度比例 \(\rho\) 定义为感知词元数除以 \(T\)。评估器由大模型承担语义切分分工，按原文顺序抽取声音事件、物理特征与字面引文，感知词覆盖直接听觉输入与场景动作原话，重复出现逐次保留而不合并，排除连接词、推断句与结构标记，规则匹配无法处理此类复杂语言。密度落在区间 \([\alpha, \beta]\) 内时奖励为 1，否则为 0，总奖励为任务奖励加 \(\lambda\) 加权的密度项，区间取 0.2 至 0.6，权重取 1。

密度为零意味着完全脱离音频，密度为一意味着通篇描述而无推导，严格门控在两种极端均判零，只保留中间地带轨迹进入后续更新，预备实验与词元层面动态分析显示严格门控正则更强。网格搜索以区间中点与区间长度为坐标呈现钟形分布，全局最优在中点 0.4 与长度 0.4 处取得，对应区间 0.2 至 0.6，MMAR 准确率峰值达 68.5%。去掉该约束后 MMAR 从 68.5% 降至 67.0%，说明主信号仍是正确率与格式奖励，密度约束挤出最后一程性能并稳定探索。

评估器默认采用 GPT-4o，替换为 Qwen3-235B-A22B 时性能基本相当，MMAU 为 76.7% 对 76.4%，MMAU-Pro 同为 60.7%，MMAR 为 68.1% 对 68.5%，其余训练与环境配置保持严格一致。替换为 Qwen3-8B 时三项分别降至 75.0%、56.2% 与 66.6%，原因归于长提示词对结构化输出与多标准遵循的要求超出小模型稳定能力，提示词要求按序穷举感知词并维持严格格式。这一对比说明评估精度依赖大容量模型的指令遵循与结构化输出稳定性。

### 从稠密描述冷启动到多线索强化学习的训练目标

冷启动阶段放弃稀疏的问答加思维链，改用智能体合成的稠密描述最大化似然。模型先穷举式描述事件再解题，避免微调削弱细粒度听觉捕捉。超参为每卡批量 2、梯度累积 4、峰值学习率 5e-6 线性调度、优化器 AdamW、训练 2 轮约 8 小时，8 卡 A100 80 GB 全参数更新。原文未说明冻结模块，可视为两阶段均更新全部参数，梯度从描述序列的每个词元回传。

强化阶段用智能体轨迹生成的多线索选择题，要求答案必须综合多个相关感知线索且涉及推导，替代原始 AVQA 中是否狗叫等单步问题。每查询采样 8 条轨迹，采样温度 1、Top-p 0.9，裁剪系数 [0.2, 0.28]，KL 系数 0，峰值学习率 1e-6 余弦调度，优化器 AdamW，共 2,000 步约 22 小时。为适应二值稀疏奖励，优势估计去掉方差归一化，并采用词元级策略梯度以精细控制不同长度的生成轨迹。

密度奖励依赖语言模型评估器，将思维链切分为感知单元与推理单元。评估器输出有序且保留重复的感知词表，统计感知词元数占完整推理链词元总数的比例。若比例落在区间 0.2 至 0.6 内得 1 分，否则得 0 分，总奖励为任务奖励加权重 1 的密度项。任务奖励含二值正确率与格式合规两部分，其各自加权系数原文未披露具体数值，密度区间的上下界与权重则已明确给出。

推理与部署为端到端直接生成，无需调用外部工具做多步检测与分析，省去智能体系统的延迟与复杂度。原文未披露流式分块、预读窗口、采样步数、首包延迟、实时率与显存占用，也未给出 1 秒音频的端到端时延，因此工程选型只能以精度与训练稳定性为依据，部署成本需自行实测。

### 三套基准上的精度跃升与更平稳的强化学习曲线

#### 评测协议与公平性

评测覆盖 MMAU Test-mini 约 1,000 道选择题、MMAU-Pro 按 MMAR 分类对齐的子集 3,548 个样本与 MMAR 1,000 个专家标注样本，指标均为准确率，平均分含单模态与混合模态。对照组分闭源非思考、闭源思考、开源非思考、开源思考与智能体系统 5 类，数字取自原论文或官方榜单。为公平比较，作者另训标准做法对照模型，同骨干同数据源，仅用常规问答加思维链监督加标准强化，隔离感知增强设计的增量。

#### 精度对照

为聚焦实质增量，下两表将关键对照收拢为整组写法，分别对应开源推理路线与闭源系统的直接比较。阅读时注意每格已含百分号，混合模态平均分已计入总平均，不跨表比较不同基准的绝对值。第一表看 R1 范式与感知增强的差距，第二表看与闭源大模型的差距。

| 对比维度 | 准确率对照 |
| --- | --- |
| MMAU 上 R1-AQA 对 Audio-ReaPer | 65.6% vs 76.4% |
| MMAR 上 Audio-Flamingo 3 Thinking 对 Audio-ReaPer | 60.1% → 68.5% |

上表显示 MMAU 上从 65.6% 到 76.4% 的明显差距，MMAR 上从 60.1% 到 68.5% 提升 8.4 个百分点，验证稠密感知冷启动之外仍需强化阶段配合。下表转向闭源对照，MMAU-Pro 上 60.7% 超过 GPT-4o Audio 的 58.3% 与 Gemini 2.0 Flash 的 57.3%，MMAR 上 68.5% 超过 GPT-4o Audio 的 63.5%，接近思考版 Qwen3-Omni Flash Thinking 的 68.1%，并与智能体系统持平而省去工具延迟。

| 评测基准 | 模型与准确率 |
| --- | --- |
| MMAU-Pro | Audio-ReaPer 60.7%、GPT-4o Audio 58.3%、Gemini 2.0 Flash 57.3% |
| MMAR | Audio-ReaPer 68.5%、GPT-4o Audio 63.5%、Qwen3-Omni Flash Thinking 68.1% |

两行放在一起看，闭源强模型并未在两项基准上同时占优，MMAU-Pro 上分差收窄而 MMAR 上分差拉开，说明混合多跳推理更依赖稠密听觉证据。结合前表开源对照，增量主要来自感知约束而非单纯扩大规模，智能体虽能以外部调用补齐感知却带来延迟，端到端 7B 模型在保持精度的同时省去该开销，未胜出项的保留说明单点感知不足以支撑复杂推理。

#### 训练曲线稳定性

闭源对照表明端到端 7B 模型已能内化多步工具调用的检测与分析过程，无需外部调用即可达到智能体精度。为检验训练稳定性，下图展示 0 至 2,000 步验证准确率，浅色为原始点，深色为平滑曲线，红色为 Audio-ReaPer，蓝色虚线为标准做法对照，左为 MMAU，右为 MMAR，可先比较两条平滑线的相对位置与波动幅度。

[![原论文 Figure 4：Training dynamics on the MMAU and MMAR benchmarks.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/350d8dbb89aa/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/350d8dbb89aa/figure-4.png)

*论文图 4：Audio-ReaPer 与标准做法在两基准上随训练步数的准确率曲线（原论文 Figure 4）。*

两子图纵轴均为验证准确率，横轴均为梯度步数 0 至 2,000，图例浅色为原始观测点，深色为平滑曲线，红色系为 Audio-ReaPer，蓝色虚线系为标准做法对照。左图 MMAU 上深红平滑线终值约 76.5%，深蓝平滑线终值约 75.0%，深红在约 700 步处短暂低于深蓝，后段反超并以更高值收尾。500 步附近的明显高尖峰属于浅红原始观测，不属于蓝色对照。右图 MMAR 上红色总体领先，终值约 67.0% 至 68.0%，蓝色约 64.0%。该图只反映训练稳定性，不涉及推理速度，约 10% 数据量的效率结论仅限精度维度。

### 去掉哪一块损失最大与评估器是否依赖闭源模型

为验证三项感知设计的各自贡献，作者逐项移除形成对照，在 MMAU 与 MMAR 上比较平均准确率。下表完整保留四行对照，阅读时先看完整模型行，再逐行比较去掉感知增强监督、去掉感知聚焦强化与去掉密度奖励后的下降幅度，判断哪一环对复杂推理最关键。

| Method Variant | MMAU (%) | MMAR (%) |
| --- | --- | --- |
| Audio-ReaPer | 76.4 | 68.5 |
| (a) w/o Perception-Enhanced SFT | 74.5 | 65.2 |
| (b) w/o Perception-Focused RLVR | 74.1 | 62.6 |
| (c) w/o Perception Density Reward | 75.0 | 67.0 |

完整模型在 MMAU 上为 76.4%，在 MMAR 上为 68.5%。去掉稠密描述冷启动后两项分别降至 74.5% 与 65.2%，说明若不先用多视角细粒度描述建立听觉映射，后续推理链容易缺乏扎实证据。去掉多线索问答后两项降至 74.1% 与 62.6%，在 MMAR 上降幅最大，说明训练问题是否要求综合多个关联线索并完成推导，直接决定强化学习探索能否被触发。去掉密度约束后两项为 75.0% 与 67.0%，降幅最小但依然稳定，说明高质量数据已提供主要增益，而密度约束负责挤出最后一段性能。

#### 冷启动描述与多线索问答的分工

感知增强监督与感知聚焦强化分别承担打基础与出考题的职责。冷启动阶段不沿用以问答为主的思维链数据，而是要求模型先完整复述稠密感知描述，再接触具体任务。描述覆盖音色、时序关系与背景事件等多视角细节，迫使模型在解题前穷尽听觉事件，避免在证据不足时直接跳向结论。原文指出，纯问答思维链信号稀疏，长期微调容易弱化模型捕捉细粒度声音的能力。强化学习阶段则在已具备较强听觉的基础上，构造必须依赖多线索综合的问题。语言模型会分析智能体采集轨迹，合成满足 2 个条件的多项选择问答：一是答案必须综合多个相互关联的感知线索，二是作答必须基于这些观察完成逻辑推导。这与原始 AVQA 中单步模式匹配式提问不同，后者例如判断是否有犬吠声，往往一次对应即可作答，难以支撑深度探索。数据层面，原始视频集合从 57,015 个样本经跨模态一致性过滤后保留 17,923 个样本，再分别生成约 18,000 条描述数据与约 18,000 条问答数据，分供两个阶段使用。

#### 密度约束对观察与推导的平衡

仅以答案正确与格式合规作为奖励时，模型容易滑向两种退化解。一种是空转式长篇议论，推理听似合理却与实际音频脱节，属于感知不足。另一种是穷举式细节罗列，不断堆砌听觉线索而不综合成逻辑链条，属于感知过载。为此作者引入感知密度奖励，用评估器把思维链切分为感知单元与推理单元，统计感知词元数占完整推理链词元总数的比例，并以区间下限 0.2 与上限 0.6 作为门控。落在区间内得 1 分，否则得 0 分，再以权重 1 与正确性奖励相加。该设计既不鼓励脱离证据的猜测，也不鼓励只描述不推理。热力实验显示区间中点 0.4、长度 0.4 时 MMAR 达到峰值 68.5%，偏向任一极端都会回落。去掉该约束后 MMAR 从 68.5% 降至 67.0%，说明模型仍能从高质量数据中学习，但推理轨迹更容易失衡。

为排除评估器选择带来的偶然影响，作者在保持其余训练与环境配置不变的前提下，替换担任密度判断的模型。下表比较同一流程下不同评估器训练出的下游精度，可先看三行在 3 套基准上的接近程度。

| Evaluator Model | MMAU (%) | MMAU-Pro (%) | MMAR (%) |
| --- | --- | --- | --- |
| GPT-4o | 76.4 | 60.7 | 68.5 |
| Qwen3-235B-A22B | 76.7 | 60.7 | 68.1 |
| Qwen3-8B | 75.0 | 56.2 | 66.6 |

以 GPT-4o 担任评估器时，3 套基准分别为 76.4%、60.7% 与 68.5%。换为 Qwen3-235B-A22B 后三项为 76.7%、60.7% 与 68.1%，在 MMAU 上略高而其余两项基本持平，说明流程对具体评估器选择的依赖有限。换为 Qwen3-8B 后三项为 75.0%、56.2% 与 66.6%，3 套基准全面回落。原文把这一差距归因于评估提示词篇幅长、结构化输出与多准则遵循要求高，小规模模型难以在连续评估中保持稳定。消融整体未见感知增强反而有害的负例，但原文未报告方差、置信区间与人工听测，失效分析仅停留在错误占比层面。

### 适用边界、复现前提与工程选型建议

框架当前限定在后训练阶段，将高保真感知作为对齐目标而非先天能力，作者提出未来应把稠密描述前移至预训练或中间训练。思路是让模型在更大规模描述数据中内化细粒度听觉能力，而非仅在问答微调中补救感知短板，从而向原生音频推理演进并防止抽象推理目标诱发感知退化。密度区间 0.2 至 0.6 与权重 1 的结论来自 MMAR 网格搜索，对更长音频、空间感知与对话语音等复杂任务的适用边界仍需更多验证，跨领域泛化需谨慎看待。

训练数据来自 AVQA 日常视频，先以 57,015 个样本起步，经智能体多轮问答提炼细节，再以音频与视频双路描述一致性过滤歧义样本，最终保留 17,923 个可扎根实例。智能体采用问询与观察交替推进，针对存疑声响追问核实并整合多轮证据，最大交互步数设为 10 步且信息收敛即提前停止，双路分别生成描述后计算语义一致性，只保留听觉特征可被视觉扎根的高确定性样本。基于该子集生成 18K 条稠密描述用于监督冷启动，以及 18K 条多线索选择题用于强化学习，以约 10% 数据量达到 MMAR 68.5%。该子集仍偏向日常活动，对音乐文化层与高度重叠声流的覆盖有限，MMAU-Pro 3,548 个样本的子集评测也显示混合任务仍具挑战。

与骨干 Qwen2.5-Omni-7B 相比，Audio-ReaPer 在三项基准均有提升，在 MMAR 上从 56.7% 提升至 68.5%，在 MMAU-Pro 上达到 60.7%，避免了推理特化带来的通用能力损失。端到端模型达到与多步智能体相当的水平，将检测、分析与推理内化为隐式步骤，省去外部工具调用的延迟与复杂度，多步外部调用转为隐式认知步骤后保留了多线索综合能力。若追求低延迟推理，端到端形式更合适，若能容忍工具延迟且追求极限精度，多步智能体仍可作为参考，两者权衡在于延迟代价与精度增益。

方法明确缓解无据推理的幻觉问题，有助于助听辅助、安全监测与复杂声景分析等可信应用，这有助于减少无据猜测并提升复杂声景下的可信度。作者也提示细粒度感知可能被转用于非授权监听，部署需配套隐私保护。研究使用 AVQA 已有视频数据，未见额外数据隐私问题。后续可探索在预训练阶段即注入感知密度思想，使高保真感知成为内在能力而非事后补救。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数等信号规格，训练数据为视频伴随音频，未给出一秒样本张量形状与前瞻延迟，推理开销仅以准确率曲线体现。
- **训练与评测数据**：训练源为 AVQA 数据集 57,015 个无约束日常视频，经智能体流程与跨模态一致性过滤保留 17,923 个高置信样本，再生成约 18,000 条稠密描述用于监督微调与约 18,000 道多项选择用于强化学习；评测用 MMAU Test-mini 1,000 道、MMAU-Pro 子集 3,548 个样本与 MMAR 1,000 个专家标注样本，覆盖声音、音乐、语音及混合模态。
- **算力与训练耗时**：监督微调与强化学习均在 8 卡 A100 80 GB 上全参数微调，监督阶段 2 轮约 8 小时，强化阶段 2,000 步约 22 小时；采样温度 1、Top-p 0.9，每查询采样 8 条轨迹，评估器默认使用 GPT-4o，另测 Qwen3 系列开放模型。
- **核心超参数与配置**：监督学习率 5e-6 线性调度，强化学习率 1e-6 余弦调度，优化器均为 AdamW；组大小 8，裁剪系数 [0.2, 0.28]，KL 系数 0；感知密度区间下界 0.2、上界 0.6、权重 1，正确率与格式加权的系数原文未披露具体数值。
- **推理速度与部署开销**：原文未披露延迟、吞吐、显存与 RTF 等部署开销，仅报告端到端 7B 模型精度可比肩多步智能体系统，省去外部工具调用的等待与复杂度；强化训练曲线显示 2,000 步内平稳上升，未给出单次推理耗时。
- **开源产物与协议状态**：原文称模型与代码将开源以促进研究，但本次收到的资源清单中未发现可验证的公开链接，代码、权重与数据的可用状态均未确认，附录仅说明超参与评估器提示词，未提供可直接运行的仓库信息。
- **附录与补充材料要点**：附录给出相关模型综述、智能体流程配置、感知密度评估器提示词、训练超参表、基准划分与基线名单、数据效率对比及评估器鲁棒性补充实验，另声明局限在后训练阶段、潜在监听风险与生成式工具仅用于语言润色。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 8.3/10 | 清晰度 5.5/10 | 影响力 7.4/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1272`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1272/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1272.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1272`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MMAU、MMAU-Pro与MMAR三套公开基准上均超越骨干并附直接三组件消融支撑。

- 核心优势：提出感知密度比形式化定义与区间门控奖励并经网格搜索确定最优区间为0.2至0.6。

- 核心优势：以同源R1-AQA强基线与开源推理前优对比验证感知优先范式的显著增益。

- 主要短板：未提供代码权重数据集链接，仅承诺未来开源，产物当前不可验证。

- 主要短板：训练稳定性仅以平滑曲线展示趋势而无逐步数值与显著性检验支撑。

- 主要短板：式2任务奖励权重与密度区间界复用α与β符号但含义不同，构成关键符号混乱。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
