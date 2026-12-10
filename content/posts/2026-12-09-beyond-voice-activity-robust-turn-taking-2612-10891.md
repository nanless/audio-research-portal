---
title: "Beyond Voice Activity: Robust Turn-Taking Prediction for Full-Duplex Speech Interaction with Real User Conversations"
date: 2026-12-09
draft: false
tags: [轮次切换, 全双工语音交互, 多模态学习, 流式处理]
categories: [论文速递]
description: "针对真实用户录音中过度依赖声学线索导致的抢话与误触发问题，RoCS-Turn 以 160 ms 流式声学加交错识别文本与轻量推理模型预测五种交互状态，并在 640 ms 重开概率驱动下延长等待，在六个连续对话评测集上以 97.5% 接管率与更低误触发取得平衡，代价是暂停处理仍非最优且依赖外部识别与三流开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.10891"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "真实用户对话中稳健轮次预测与自适应等待"
paper_digest_original_title: "Beyond Voice Activity: Robust Turn-Taking Prediction for Full-Duplex Speech Interaction with Real User Conversations"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.10891v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.10891v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.10891v1.pdf"
paper_digest_primary_task: "轮次切换"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.turn-taking","label":"轮次切换"},{"facet":"task","id":"task.full-duplex","label":"全双工语音交互"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"setting","id":"setting.streaming","label":"流式处理"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对真实用户录音中过度依赖声学线索导致的抢话与误触发问题，RoCS-Turn 以 160 ms 流式声学加交错识别文本与轻量推理模型预测五种交互状态，并在 640 ms 重开概率驱动下延长等待，在六个连续对话评测集上以 97.5% 接管率与更低误触发取得平衡，代价是暂停处理仍非最优且依赖外部识别与三流开销。"
paper_digest_reader_sections: [{"heading":"真实用户对话中抢话与等待的两难与已有评测的乐观偏差","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"RoCS-Turn 五环架构与 1 秒样本的端到端张量流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语料标注净化、受控合成与交错识别的稳定文本供给","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"重开概率头与阈值等待如何抑制句中停顿误抢占","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"六集平均的块级精度与事件级接管、误触发与延迟","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"识别块选择、数据扩张与等待灵敏度的消融及计算开销","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University","Ant Group"],"name":"Heyang Liu"},{"affiliations":["Ant Group"],"name":"Maomin Zhou"},{"affiliations":["Shanghai Jiao Tong University","Ant Group"],"name":"Ziyang Cheng"},{"affiliations":["Ant Group"],"name":"Shoukui Xu"},{"affiliations":["Ant Group"],"name":"Pengcheng Zhu"},{"affiliations":["Ant Group"],"name":"Hongyuan Liu"},{"affiliations":["Ant Group"],"name":"Zhenjie Liu"},{"affiliations":["Ant Group"],"name":"Bao Xiao"},{"affiliations":["Ant Group"],"name":"Zhihang Sun"},{"affiliations":["Ant Group"],"name":"Yujie Yang"},{"affiliations":["Ant Group"],"name":"Xiquan Zhu"},{"affiliations":["Ant Group"],"name":"Maoqing Liu"},{"affiliations":["Ant Group"],"name":"Yuke Li"},{"affiliations":["Ant Group"],"name":"Hongwei Hu"},{"affiliations":["Ant Group"],"name":"Yinan Wu"},{"affiliations":["Ant Group"],"name":"Ronghua Wu"},{"affiliations":["Ant Group"],"name":"Qunshan Gu"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Yu Wang"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Yanfeng Wang"}]
paper_digest_abstract_sha256: "b05b14f28bab180445c22b5045e5a5a57b5e14732a9bd26ce1c11500ce5a8b5b"
paper_digest_sidecars: {"citation.bib":{"sha256":"0b3f1c32617e689553e570df1b7cf8d9b74bcd66dc7ddeb9ae881441756a6c3d","url":"/audio-research-portal/client/papers/2026-12-09/2612-10891/citation.bib"},"citation.json":{"sha256":"00a4703b710215f529ba8ae8fce8b0ab932b886d37153437bb5ad52f084c8251","url":"/audio-research-portal/client/papers/2026-12-09/2612-10891/citation.json"},"citation.ris":{"sha256":"54efe46134ab54b7736651b1bb54f68152533a03677b03334e5ed5d46420df9f","url":"/audio-research-portal/client/papers/2026-12-09/2612-10891/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"69e0b182700ee605dd83720d6c8cf6775a25ce87c086433ae2b55e5e2747f266","url":"/audio-research-portal/client/papers/2026-12-09/2612-10891/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "365d6ab7f06150d6f9d295d12c5ac920c0a2716138beda038a203bdcb74e2537"
paper_digest_api_reader_plan_sha256: "b9ec9dffca667a0b493a4c3bab3cf9233f7e8696a5e0a7caabc02b269ce284e9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7cad75719c7473514c46853ff4c58744f4cd2453e86e2dd3d03a794a077a0bef"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "b45dc56a94778c5e63edec6d01a3bc4c753709586892d88cefb0ba1d4b972e64"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6757402a7cad9ca864d85cfa9d3ba66421e1bac246dbbb452f06fb07a456d924"
paper_digest_api_reader_author_count: 19
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3976c4e93d9ef8133c2b6abb71b66ff495ca4fbc4da077bc086752daafde06db"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 真实用户对话中稳健轮次预测与自适应等待

> 英文题目：*[Beyond Voice Activity: Robust Turn-Taking Prediction for Full-Duplex Speech Interaction with Real User Conversations](https://arxiv.org/abs/2612.10891v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [轮次切换](/audio-research-portal/papers/?concept=task.turn-taking)；[语音交互](/audio-research-portal/papers/?concept=task.speech-interaction) → [全双工语音交互](/audio-research-portal/papers/?concept=task.full-duplex)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.6/10 | 影响力 5.6/10 | 开源 0.0/10 | 可复现 7.9/10 | 工程/实践 6.2/10


## 👥 作者与机构

- Heyang Liu：Shanghai Jiao Tong University；Ant Group
- Maomin Zhou：Ant Group
- Ziyang Cheng：Shanghai Jiao Tong University；Ant Group
- Shoukui Xu：Ant Group
- Pengcheng Zhu：Ant Group
- Hongyuan Liu：Ant Group
- Zhenjie Liu：Ant Group
- Bao Xiao：Ant Group
- Zhihang Sun：Ant Group
- Yujie Yang：Ant Group
- Xiquan Zhu：Ant Group
- Maoqing Liu：Ant Group
- Yuke Li：Ant Group
- Hongwei Hu：Ant Group
- Yinan Wu：Ant Group
- Ronghua Wu：Ant Group
- Qunshan Gu：Ant Group
- Yu Wang：Shanghai Jiao Tong University
- Yanfeng Wang：Shanghai Jiao Tong University

## 📌 核心摘要

**问题与瓶颈：** 无缝语音交互要求全双工 (full-duplex) 系统在持续监听用户语音的同时决定继续监听、接管或打断，输入为用户侧波形按 160 ms 切分的流式块，输出为当前交互状态。主流模块化路线采用即插即用流式状态预测以解耦交互控制与回复生成，从而保留主干对话能力，但本文在自有真实录音上的评估发现其行为接近语音活动检测，过度依赖声学线索而忽视对话语义，在停顿处过早抢话并对背景声过度敏感。另一根因是训练与评估过度依赖合成数据与规则化停顿，高估了实际性能，而真实自发对话中句内停顿与话轮结束边界模糊，必须结合韵律与语义完备性才能区分。

**核心思路与方法架构：** 与最接近的联合转写与轮次预测基线相比，实质增量是将局部声学、增量文本与交互历史联合推理并显式预测未来用户复说概率，保留即插即用模块形态而不改动主干生成。MOSS-Audio-Tokenizer 编码器维持流式缓存并为每 160 ms 块输出 768 维表示，经可训练多层感知机映射到 Qwen3-1.7B 推理空间。并行一路为交错多流自动语音识别 (automatic speech recognition, ASR)，3 个独立解码流以 160 ms 交错偏置按 480 ms 解码块轮流输出，再经最长公共子序列对齐去重后追加为全局文本，每 160 ms 提供一次新上下文，并附加 5 档静音时长标记以区分短暂间隔与长静音。Qwen3-1.7B 利用跨块键值缓存融合声学与文本并预测 idle、nonidle、backchannel、complete 与 incomplete 共 5 种状态，训练时冻结基座大语言模型、音频编码器与 ASR，仅更新投影、低秩适配与状态词元，其中低秩适配秩为 16。辅助恢复头读取同一隐状态并参数化 320 ms、640 ms 与 1280 ms 三个视界的条件风险，输出复说累积概率以驱动下游等待策略，直击仅凭静音时长无法区分语义未完停顿与话轮结束的根因。

**关键实验与核心代价：** 在 6 个连续对话评估集平均上，块级 complete 的 F1 (越高越好 ↑) 为 0.729，高于 Easy-Turn 的 0.633，incomplete 的 F1 为 0.569，高于 Easy-Turn 的 0.391，backchannel 的 F1 为 0.375，高于 Easy-Turn 的 0.126，显示对三类稀有事件的全面领先。事件级上，持续静音下误打断率 (interruption rate, IR, 越低越好 ↓) 为 47.0 /h，低于最优基线 SoulX-Duplug 的 92.6 /h，持续说话下误接管率 (takeover rate, TR, 越低越好 ↓) 为 14.33 /h，低于最优基线 Lychee-FD 的 28.92 /h。话轮接管率 (越高越好 ↑) 为 97.5 %，时延为 493 ms，接近最快基线，而句内停顿误接管比例为 23.3 %，经 640 ms 视界与 0.7 阈值的恢复头引导等待后降至 17.1 %，原文报告相对降低 26.6 %，接管率仅降至 97.1 %。主导代价是流式推理在单张 H20 GPU 上每 160 ms 块平均耗时 136.1 ms，对应实时系数 (real-time factor, RTF, 越低越好 ↓) 为 0.851，其中编码器与状态预测各占约 40 % 以上，三流 ASR 增加开销，优化后在 L20 GPU 上可降至约 87 ms。原文未涉及人工主观平均意见分 (mean opinion score, MOS) 类听感评测，结论基于判定规则与事件窗口。

**适用边界与深读导览：** 结论成立前提是普通话语音交互，且真实录音仅覆盖医疗咨询与通用语音助手两类场景与录音条件，未验证其他语言、人群与声学环境的等效稳健性。系统依赖外部流式 ASR 的精度与时序，追加式文本合并无法修正已送入的识别错误，三流解码带来额外计算。事件结果来自录制用户侧音频的因果离线模拟与特定状态机规则，未直接度量实际在线交互回路中的用户行为与感知质量。值得细看的是交错相位如何以 480 ms 解码换来 160 ms 上下文刷新、恢复概率阈值与视界如何在停顿保护与及时接管之间权衡，以及连续多事件评估为何能暴露单事件孤立测试中恒定等待策略的高分假象。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 真实用户对话中抢话与等待的两难与已有评测的乐观偏差

全双工语音交互要求系统在持续听取用户语音的同时决定何时保持聆听、何时接管发言以及何时打断自身输出。本文采用外挂式流式状态预测路线，将轮次控制与回复生成解耦，以保留基座模型的对话能力。输入是连续的用户侧波形，输出是每个 160 ms 更新点的交互状态， downstream 状态机再将其转为发起回复、继续等待或打断输出的动作。

在内部真实用户录音上的复测暴露了已有方案的共同短板，其行为更接近语音活动检测而非对话理解。系统在句中停顿时频繁提前抢话，对呼吸声与背景声过度敏感，把短暂声学静默直接当作轮次结束。这种过度依赖声学线索而忽视对话语义的做法，在持续静默与持续说话中造成大量误中断与误接管。

另一类偏差来自训练与评测大量依赖合成数据。暂停位置按标点规则插入，附和表达来自固定词表，轮次边界由大模型生成文本决定，孤立短样本一次只考一种事件。在这种设定下，采用恒定等待或恒定抢占的简单策略也能取得高分，掩盖了自发对话中犹豫、重复、气息停顿与语义未完成之间的模糊边界。

为此，本文将问题重定义为连续对话中的因果预测。模型只能利用当前及历史的声学表示与增量文本，不能偷看未来语音。评测围绕六类事件展开，持续静默与持续说话考验稳健性，暂停处理与轮次接管考验对语义完成度的区分，附和应答考验不应打断的克制，用户打断考验及时停止的灵敏。延迟与误触发率需要联合阅读，任何单指标最优都可能是牺牲另一侧换来的。

### RoCS-Turn 五环架构与 1 秒样本的端到端张量流

系统每个 160 ms 输出一次五类状态，分别为静默、持续说话、附和应答、语义完成与语义未完成。声学支路提供细粒度证据，交错识别支路提供块级文本增量，轻量大模型融合历史上下文后输出状态词元，非语音门、状态机与重开概率头只在推理控制侧改变等待行为而不改写骨干预测。

下图展示了从流式音频到轮次指令的 3 段结构，左侧为流式编码，中间为自回归解码，右侧为推理控制，箭头标明了声学表示、增量文本、决策词元与重开概率的汇合关系，适合对照后文 1 秒样本的数据流阅读。

[![原论文 Figure 1：Overall architecture of the streaming state prediction module with a unified language model.](https://arxiv.org/html/2612.10891v1/figures_1_final.png)](https://arxiv.org/html/2612.10891v1/figures_1_final.png)

*论文图 1：流式状态预测总体架构：因果音频编码、交错识别文本与因果解码器汇合后输出交互状态（原论文 Figure 1）。*

该架构的关键在于对齐与因果。音频编码器跨块保持缓存，每个 160 ms 块恰好对应一个声学表示，识别 3 流以 480 ms 步长交错发射以保证每 160 ms 都有一次文本更新机会，大模型通过键值缓存累积历史而不回改已给文本。这种设计使预测节奏与评测的块网格完全一致。

以 1 秒普通话用户语音为例，波形按 160 ms 切分为 6 个块，记为 \(x_{1}\) 至 \(x_{6}\)。音频编码器逐块输出 \(a_{t}\)，维度为 768，经多层感知机投影到大模型词向量空间。识别侧每 480 ms 发射一次，3 流交错后平均每块可得新增后缀 \(\delta T_{t}\)，可能为空。两者与可选静音时长词元拼接为 \(U_{t}\)，送入 Qwen3-1.7B 得到隐状态 \(h_{t}\)，维度为 2048，再映射到五个状态词元。

声学编码的因果递推可用原式表示，其中 \(C^{A}_{t}\) 为跨块缓存，输出维度已在原文中明确披露为 768 维。

\[\left(a_{t},\mathcal{C}^{A}_{t}\right)=E_{\mathrm{audio}}\left(x_{t},\mathcal{C}^{A}_{t-1}\right), \mathbf{a}_{t}\in\mathbb{R}^{768}\]

该式的物理直觉是流式特征提取必须记住有限历史又不引入未来。\(E_{\mathrm{audio}}\) 只读当前块 \(x_{t}\) 与上一缓存 \(C^{A}_{t-1}\)，输出当前表示与新缓存。若缓存被清空，模型将失去韵律与延续性而退化为孤立块分类。若块长趋于极小，时间分辨率提高但单块证据不足且计算倍增。若块长过大，160 ms 级抢断延迟将无法满足。下游投影与大模型直接消费 \(a_{t}\)，其质量决定了后续语义判断的上限。

### 语料标注净化、受控合成与交错识别的稳定文本供给

训练语料总量为 6,090.55 小时，稀有三类仅占 3.77%，其中附和应答占 1.12%，完成占 1.13%，未完成占 1.51%。公开数据提供基础对话，内部医疗与语音助手录音提供自发停顿与多样表达，合成对话补充受控的句中暂停与附和位置，干扰合成补充重叠说话与噪声。这种组合意在缓解长尾附和与暂停样本不足。

下图上半为长对话标注，下半为基于真实文本的合成，左侧注明了声学匹配去除助手回放、双识别交叉校验、双模型一致保留附和、200 ms 以上句中暂停标未完成等关键操作，右侧注明了 320 ms 至 1,280 ms 静音注入与 16 kHz 单流输出，适合对照数据增量的来源阅读。

[![原论文 Figure 2：Corpus construction. (a) Conversation data annotation; (b) Dialogue synthesis from real-world…](https://arxiv.org/html/2612.10891v1/figure2.png)](https://arxiv.org/html/2612.10891v1/figure2.png)

*论文图 2：语料构建流程：长录音标注净化与基于真实文本的受控合成及静音注入（原论文 Figure 2）。*

标注侧先将长录音切至不超过 160 s，用声纹匹配去除助手播放与泄漏，再用 VibeVoice 粗切分去除助手区间。数字经文本规范转为口语读法，字符级时间戳由强制对齐给出，并与另一转写输出交叉剔除漂移样本。模糊附和需两个大模型独立一致才保留，边界按一格 160 ms 前移或后移以支持因果预测，避免量化引入系统性提前或滞后。

合成侧在远离标点的词边界插入暂停，在助手轮内插入上下文合适的附和，用 CosyVoice3 合成用户片段并经能量检测与识别校验，附和只做能量与时长校验。拼接时句中暂停注入 320 ms 至 1,280 ms 静音，轮后保留 0.3 至 1.0 倍估计回复时长的间隔，再混入真实噪声。干扰合成另用 AISHELL-1 与 AISHELL-2 做目标与干扰人声，信干比为 3 dB 至 5 dB，信噪比为 5 dB 至 12.5 dB。

下表为训练语料的精简摘选，只列出医疗训练集、语音助手训练集与合计三行，完整七子集的 idle 与 nonidle 分布见原文完整 Table 3，本精简表未列出。语音助手训练集稀有三类合计达 4.76%，医疗训练集仅为 1.62%，说明领域间事件密度差异明显。

| Dataset | Instance | Duration | Rare 3-Category (%) |
| --- | --- | --- | --- |
| Dialogue_noise | 7,791 | 346.27 | 4.03 |
| Voice_Assistant_train | 90,689 | 3236.12 | 4.76 |
| Total | 259,270 | 6090.55 | 3.77 |

该分布解释了加权与过采样的必要性。静默占 68.78%，持续说话占 27.45%，若不加权，模型将倾向于只学两大类。原文对附和、完成、未完成分别赋予 3.0 与 3.0 与 2.5 的损失权重，并在部分子集对稀有类过采样，同时保留 75% 纯静默样本以维持稳健性。验证选型只看附和、完成、未完成三类的宏平均，不含时间容差。

识别侧采用 480 ms 解码块对应 8 个 60 ms 单元，3 流偏置分别为 0 ms 与 160 ms 与 320 ms，发射时刻满足 3 倍步长交错，从而每 160 ms 恰有一次发射机会。增量合并只取最长公共子序列后的新后缀并追加到全局文本，避免重叠音频的重复拼接，也避免改写已送入大模型的上下文。训练与推理共用同一合并程序，保证文本节奏一致。

\[\begin{aligned} \displaystyle\delta T_{t} \displaystyle=\operatorname{NewSuffix}_{\mathrm{LCS}}\left(G_{t-1},\operatorname{Norm}(C_{t}^{(k)})\right), \\ \displaystyle G_{t} \displaystyle=G_{t-1}\oplus\delta T_{t}. \end{aligned}\]

该式的语义是只追加、不回改。\(C^{(k)}_{t}\) 为当前应发射流的累计文本，\(G_{t-1}\) 为已合并全局文本，归一化后求最长公共子序列可定位重复前缀，新后缀 \(\delta T_{t}\) 即为本次真正新增的尾部。若 2 流识别出现局部差异，该机制只追加差异尾部而不修正历史，避免大模型看到前后矛盾。若直接拼接重叠流文本，重复词将污染语义并误导完成度判断。下游每步文本输入即为该后缀，其空与非空直接影响语义证据的有无。

### 重开概率头与阈值等待如何抑制句中停顿误抢占

五分类只能刻画当前状态，不能显式表达用户在未来多久可能重开实质说话。为此，模型在同一隐状态 \(h_{t}\) 上另设重开预测头，估计未来 320 ms 与 640 ms 与 1,280 ms 内出现实质说话的累积概率。附和应答不计入目标，只有 nonidle 才算重开，避免把礼貌性应答误作轮次延续。

重开概率采用区间风险参数化，先经全连接与归一化与激活得到每段条件风险，再连乘转为累积概率，保证随视野单调不减且落在 0 至 1 之间。该设计比独立三头更符合时间逻辑，长视野概率不会低于短视野。

\[\begin{aligned} \displaystyle\lambda_{t,j}=\operatorname{sigmoid}(v_{t,j}) j\in\{1,2,3\} \\ \displaystyle q_{t,j}=1-\prod_{i=1}^{j}\left(1-\lambda_{t,i}\right) \end{aligned}\]

该式的统计直觉是分段生存分析。\(v_{t,j}\) 为第 \(j\) 段的对数几率，经 S 状函数得到条件风险 \(\lambda_{t,j}\)，表示在之前未重开条件下本段重开的概率，累积量 \(q_{t,j}\) 则为任一段重开的概率。若所有 \(\lambda\) 趋于 0，累积概率趋于 0，控制器不延长等待。若首段风险趋于 1，累积概率迅速饱和，控制器倾向于保持等待。下游等待规则只消费其中 640 ms 概率 \(q_{t,2}\)，其阈值直接控制暂停保护强度。

训练时先冻结状态预测骨干含投影与适配器，只训练重开头，样本限于用户说话后 2.56 s 内的静默候选帧，标注为静默、完成或未完成。目标 \(z_{t,j}\) 检查未来 \(H_{j}/\Delta\) 块内是否存在 nonidle，损失为掩蔽二元交叉熵，对截断不可判目标跳过。这种聚焦使概率头专学暂停后重开的不确定性。

推理侧基线规则是未完成后续 8 个连续静默块即强制转为完成，对应 1.28 s 超时。概率等待在等待态且原始预测为静默时介入，若 640 ms 重开概率不低于 0.7 且附加预算未用尽，则输出未完成以重置静默计数，最多延长 16 块即 2.56 s。显式完成预测不受该策略压制。

\[B_{t}=\mathbb{I}[W_{t}=1]\,\mathbb{I}[q_{t,2}\geq\theta]\,\mathbb{I}[e_{t}<C], C=16.\]

该式的控制含义是 3 条件与门。\(W_{t}\) 表示处于等待态，\(q_{t,2}\geq\theta\) 表示重开可能性足够高，\(e_{t}<C\) 表示仍有预算，\(C\) 取 16。三者全真才保持未完成，否则回落到原始状态机。若阈值 \(\theta\) 趋于 0，几乎每次等待都被延长，暂停保护最强但轮次接管将被拖慢。若阈值趋于 1 或预算耗尽，策略退化为基线超时逻辑。下游输出 \(\bar{r}_{t}\) 直接决定计数器是否清零，从而影响抢话时机。

下图为开发集上的阈值灵敏度，四子图分别为暂停误接管率、轮次接管率、误完成数与误中断数随阈值的变化，虚线为无策略基线，竖线标出所选 0.7，适合在阅读主结果前建立阈值越高保护越弱但接管越快的直觉。

[![原论文 Figure 4：Waiting-policy sensitivity to the probability threshold \\theta and prediction horizon on a…](https://arxiv.org/html/2612.10891v1/dev_time_theta.png)](https://arxiv.org/html/2612.10891v1/dev_time_theta.png)

*论文图 4：开发集上等待阈值与预测视野对暂停误接管与轮次接管率的影响曲线（原论文 Figure 4）。*

开发集显示 640 ms 与 0.7 为折中选择。此时暂停误接管率为 13.6%，轮次接管率为 94.3%。320 ms 视野在同阈值下暂停保护弱至 15.1%，1,280 ms 视野可降至 11.7% 但轮次接管降至 93.5%。阈值从 0.7 升至 0.9 时轮次接管仅回升约 0.2 个百分点，而暂停误接管升至 15.4%，说明继续放宽阈值收益递减而代价持续增加。

### 六集平均的块级精度与事件级接管、误触发与延迟

#### 评测协议与公平性前提

评测包含医疗与通用语音助手真实录音、SmoothConv 与 DuplexConv 公开留出集、合成对话与带噪合成对话共六个连续对话集，单样本平均含 21.63 至 86.09 个事件。块级以每 160 ms 为单位，完成与未完成允许正负 1 块容差。事件级经状态机确认后度量，持续静默要求至少 13 块，持续说话要求至少 13 块，暂停要求前有 5 块说话且静默少于 10 块，轮次要求 5 块内确认接管。所有被测模型实时率均小于 1，延迟按参考边界与决策位置之差计算。带噪集仅含 2 个附和事件，其附和指标在平均时被排除。

下表为块级五类分数的精简摘选，只列出六个模型的六个 F1 列，精确率与召回率的完整数值见原文完整 Table 1，本精简表未列出。容差仅用于完成与未完成三类中的两类，附和采用精确匹配。

| Model | Idle F1 | Nonidle F1 | Backchannel F1 | Complete F1 | Incomplete F1 |
| --- | --- | --- | --- | --- | --- |
| smart-turn-v3.2 | 0.933 | 0.842 | - | 0.505 | 0.331 |
| Easy-Turn | 0.934 | 0.842 | 0.126 | 0.633 | 0.391 |
| SoulX-Duplug | 0.896 | 0.731 | 0.018 | 0.304 | 0.290 |
| X2-Turn | 0.885 | 0.539 | 0.059 | 0.027 | 0.000 |
| Lychee-FD | 0.923 | 0.842 | 0.000 | 0.003 | 0.230 |
| RoCS-Turn | 0.968 | 0.887 | 0.375 | 0.729 | 0.569 |

块级结果显示 RoCS-Turn 在五类 F1 上均为最高。静默 F1 为 0.968，非静默 F1 为 0.887，其中非静默召回略低于最优基线但精确率从 0.783 提升至 0.882，说明误检减少。附和 F1 为 0.375，远高于 Easy-Turn 的 0.126，其余基线多在 0.06 以下。完成 F1 为 0.729，超出 Easy-Turn 0.096，未完成 F1 为 0.569，超出 0.178，表明对语义完成与句中暂停的区分能力明显增强。

#### 事件级行为与代价

下表为事件级六集平均的精简摘选，保留持续静默误中断率、持续说话误接管率、暂停误接管率、轮次接管率、附和误中断率、用户打断检出率与误中断数及延迟中的关键列，轮次延迟与误完成数的完整数值见原文完整 Table 2，本精简表未列出。箭头方向需注意，暂停与误触发越低越好，轮次与打断检出越高越好。

| Model | Consist Idle IR (/h) ↓ | Consist Speak TR (/h) ↓ | Pause Handling TR (%) ↓ | Turn Taking TR (%) ↑ | Backchannel IR (%) ↓ | User Interruption IR (%) ↑ | User Interruption FI (/h) ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Easy-Turn | 223.0 | 35.19 | 15.3 | 91.7 | 37.7 | 93.2 | 93.8 |
| smart-turn-v3.2 | 223.0 | 34.94 | 15.1 | 88.2 | 37.7 | 93.2 | 92.6 |
| SoulX-Duplug | 92.6 | 586.44 | 69.0 | 96.0 | 17.9 | 86.2 | 187.3 |
| X2-Turn | 208.5 | 892.60 | 75.4 | 97.4 | 6.0 | 50.4 | 126.8 |
| Lychee-FD | 223.0 | 28.92 | 25.3 | 79.0 | 37.7 | 93.2 | 117.6 |
| RoCS-Turn | 47.0 | 14.33 | 23.3 | 97.5 | 9.4 | 92.2 | 18.3 |
| + Resumption Head | 47.0 | 14.25 | 17.1 | 97.1 | 9.4 | 92.2 | 13.9 |

事件级呈现清晰的权衡格局。RoCS-Turn 持续静默误中断为 47.0 每小时，约为次优基线 92.6 每小时的一半。持续说话误接管为 14.33 每小时，约为次优基线 28.92 每小时的一半。轮次接管率达 97.5%，延迟为 493 ms，接近最快的 486 ms。但暂停误接管为 23.3%，高于偏等待的 Easy-Turn 与 smart-turn-v3.2 的 15.3% 与 15.1%，低于偏抢占的 SoulX-Duplug 与 X2-Turn 的 69.0% 与 75.4%。

重开头将暂停误接管从 23.3% 降至 17.1%，相对降幅为 26.6%，轮次接管仅从 97.5% 降至 97.1%，下降 0.4 个百分点。附和误中断为 9.4%，明显低于以 Easy-Turn 为代表的 37.7%，但高于 X2-Turn 的 6.0%，而后者用户打断检出仅为 50.4%，远低于 RoCS-Turn 的 92.2%。误中断数从 18.3 每小时降至 13.9 每小时，打断延迟保持 330 ms 不变。误完成为 34.8 每小时，高于 Lychee-FD 的 11.1 每小时，但后者轮次接管仅为 79.0%。

分集结果进一步限定了结论成立范围。医疗集上重开头将暂停误接管从 34.0% 减半至 17.0%，语音助手集从 19.7% 降至 12.6%，合成集从 17.2% 降至 12.9%，带噪集从 22.3% 降至 19.7%。带噪条件下所有模型误触发均大幅上升，RoCS-Turn 仍为最低但绝对值升至 181.7 每小时与 33.24 每小时，说明干扰下结论只是相对最优而非绝对稳健。

### 识别块选择、数据扩张与等待灵敏度的消融及计算开销

识别块选择需要在文本新鲜度与识别精度之间折中。原文在 AISHELL-1 子集上扫描当前块与前视块，发现过小块导致字错率急剧恶化，过大块则更新稀疏。最终采用 480 ms 解码块与 180 ms 前视，对应 8 个 60 ms 单元恰为 3 个 160 ms 预测步长，从而支持 3 流交错每步更新。

下图左为字错率热图，右为实时率热图，横轴为前视块数，纵轴为当前块数，颜色越蓝表示越好，灰色横线为缺失配置，适合对照 480 ms 与 3 前视单元为何是精度与效率的拐点阅读。

[![原论文 Figure 3：Recognition accuracy and computational efficiency of the ASR model under different chunk…](https://arxiv.org/html/2612.10891v1/Appendix_ASR.png)](https://arxiv.org/html/2612.10891v1/Appendix_ASR.png)

*论文图 3：不同当前块与前视块配置下的字错率与实时率热图，蓝色越深越好（原论文 Figure 3）。*

热图显示当前块为 8 且前视为 3 时字错率已降至约 3% 至 4% 量级，继续增大块长收益有限但更新间隔拉长。实时率整体随块增大而下降，前视过大也会增加计算。该配置使 3 流交错在 160 ms 网格上既有足够声学上下文，又不至于让文本延迟主导轮次延迟。

前端消融表明 3 流优势来自联合而非单点。在通用对齐文本下，3 流与因果 160 ms 在医疗集上为 0.6283 对 0.6252，在 SmoothConv 上为 0.5555 对 0.5574，并无一致胜出。在各自匹配的流式输入下，3 流在医疗集从 0.6265 升至 0.6301，在 SmoothConv 从 0.5571 升至 0.5724，绝对增益 0.0153，说明评估必须将前端与预测器作为整体，单换文本会低估交错的价值，但单次训练不足以论证统计显著性。

数据扩张消融显示存量域基本持平而新域大幅提升。基座、扩张、最终三版在医疗集上为 0.6283 与 0.6257 与 0.6248，在 SmoothConv 上为 0.5555 与 0.5625 与 0.5606，变化混杂且幅度小。语音助手新域从 0.5116 升至 0.5629，合成对话从 0.4943 升至 0.6981，带噪集从 0.2787 升至 0.4728。由于真实扩张与合成引入是打包加入的，无法分离两者各自贡献，干扰数据的加入也未在存量域带来一致增益。

下表为单 H20 上顺序执行的每块耗时精简摘选，只列出平均耗时与占比两列，中位与 95 分位的完整数值见原文完整 Table 14，本精简表未列出。音频编码与状态预测各占约 40%，识别 3 流占约 16%。

| Component | Mean | Share |
| --- | --- | --- |
| Audio encoder | 55.4 | 40.7 |
| Three-stream ASR | 22.1 | 16.3 |
| State predictor | 58.6 | 43.0 |
| Total | 136.1 | 100.0 |

每 160 ms 块平均总耗时为 136.1 ms，实时率为 0.851，中位为 133.1 ms，95 分位为 147.5 ms，200 块滑动平均在 135.3 ms 至 137.9 ms 之间，未见随缓存增长而发散。理想并行估计为编码与识别重叠后加预测约 114.0 ms，若再跨块流水则稳态间隔可降至 58.6 ms，但原文明确指出这只是吞吐估计而非单块延迟，且未计入资源竞争与调度开销。L20 优化后 3 流平均约 87 ms，实时率约 0.54。

### 假设边界、复现前提与工程选型建议

结论成立依赖若干未被完全验证的前提。语种集中于普通话，真实录音仅覆盖医疗咨询与通用助手两类场景，跨语言、跨人群与跨录音条件的稳健性尚未确立。评测为离线因果回放用户侧音频加固定状态机与评价窗，不直接度量闭环中用户行为改变与主观交互质量。附和合并只追加不修正，历史识别错误将常驻上下文。3 流识别带来额外计算，低端设备需权衡实时性。

复现核对需区分三件事。代码、权重与数据均未在原文中给出可验证的公开地址，作者资源清单亦显示无可确认来源，因此不能视为已开源。私有录音因隐私不会发布，作者提出特征发布、送测服务或合成替代 3 种可能但尚未采用其一。公开部分可用 SmoothConv 与 DuplexConv 留出集、合成流程与附录超参数复现趋势，但私有两集的数值无法独立重算。训练选型依赖开发集宏平均，等待阈值 0.7 与 640 ms 视野是在开发集上选定，测试集曲线仅为事后灵敏度分析。

工程上若追求及时接管与抗干扰，可优先考虑该方案的声学加文本融合与概率等待。若场景以极低暂停误抢为首要目标且能容忍较低接管率，偏等待的基线在部分集上暂停更优，需结合自身延迟预算实测。若部署算力紧张，应先实测单流与 3 流的精度与耗时差，再决定是否保留交错。试听与演示缺失时，建议以连续对话回放对照暂停、附和与打断三类行为逐段检查，而不只看平均接管率。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为用户侧单通道音频，按 160 ms 非重叠块更新，静音门限窗为 480 ms 与负 40 dBFS，等待超时为 8 块即 1.28 s，附加等待上限为 16 块即 2.56 s，重开视野为 320 ms 与 640 ms 与 1,280 ms。
- **训练与评测数据**：训练语料共 259,270 条与 6,090.55 小时，含公开 SmoothConv 与 DuplexConv、自合成对话与干扰对话、内部医疗与通用语音助手录音，仅保留用户侧音频，稀有三类合计占 3.77% 块标注。
- **算力与训练耗时**：训练在 8 张 NVIDIA A100 上运行 15 个轮次约 68.5 小时，推理耗时在单张 NVIDIA H20 上按 160 ms 块度量，服务优化另在 NVIDIA L20 上度量。
- **核心超参数与配置**：推理骨干为 Qwen3-1.7B 并冻结基座与音频编码器与识别模型，可训练音频投影与秩 16 与缩放 32 的 LoRA 与状态词向量，学习率为 1×10-4 与预热 3% 与有效批量 192 与最大长度 6,144，五类损失权重为 0.5 与 1.0 与 3.0 与 3.0 与 2.5。
- **推理速度与部署开销**：顺序执行时每 160 ms 块平均耗时 136.1 ms 即实时率为 0.851，中位 133.1 ms 与 95 分位 147.5 ms，编码器占 40.7% 与状态预测占 43.0%，优化后三流系统在 L20 上平均约 87 ms。
- **开源产物与协议状态**：原文未披露代码与权重与数据的公开下载地址，作者资源清单显示本次未发现可验证的公开来源，复现需依赖原文描述与私有录音之外的公开与合成部分。
- **附录与补充材料要点**：附录给出识别块选择、六个评测集分集结果、全双工中文基准代理评测、等待阈值与视野灵敏度、延迟分解与并行估计、识别前端与数据扩张消融及状态机与评价窗参数。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.10891v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：块级 complete F1 为 0.729 超 Easy-Turn 的 0.633，incomplete 为 0.569 超 0.391，backchannel 为 0.375 超 0.126，稀有事件提升显著。

- 核心优势：持续静音误打断 47.0/h 低于最优基线 92.6/h，持续说话误接管 14.33/h 低于 28.92/h，接管率 97.5% 保持最高且时延 493 ms 接近最快。

- 主要短板：句内停顿误接管 23.3% 仍高于 Easy-Turn 的 15.3%，多分集落后恢复头仅降至 17.1% 未反超，且误完成高于 Lychee-FD。

- 主要短板：ASR 与数据扩展消融每配置仅单次训练、无置信区间与显著性检验，恢复头阈值开发集选优属事后分析。

- 主要短板：仅普通话两类场景私有录音限制独立复现，事件结果为录制音频因果离线模拟未度量闭环在线行为与感知质量。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
