---
title: "When Does Fine-Tuning Hurt? Cross-Domain Generalization in Low-Resource Cantonese ASR"
date: 2026-12-02
draft: false
tags: [语音识别, SFT, LoRA, 低资源, 鲁棒性]
categories: [论文速递]
description: "在 6 小时剧本粤语上，按源切换解码器掩码的 W500 让弱先验 Whisper-small 口语 CER 从 62.69% 降至 25.04%，而同一剧本的 ChinaVoices LoRA 让强先验 Qwen3-ASR-1.7B 域内从 9.69% 降至 3.31% 却使口语从 9.09% 升至 14.12%，将学习率降低十倍可保留域内并大幅收窄域外损失。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.41510"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "微调何时有害：低资源粤语识别中的跨域泛化"
paper_digest_original_title: "When Does Fine-Tuning Hurt? Cross-Domain Generalization in Low-Resource Cantonese ASR"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.41510v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.41510v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.41510v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"method","id":"method.lora","label":"LoRA"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"}]
paper_digest_primary_method: "SFT"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在 6 小时剧本粤语上，按源切换解码器掩码的 W500 让弱先验 Whisper-small 口语 CER 从 62.69% 降至 25.04%，而同一剧本的 ChinaVoices LoRA 让强先验 Qwen3-ASR-1.7B 域内从 9.69% 降至 3.31% 却使口语从 9.09% 升至 14.12%，将学习率降低十倍可保留域内并大幅收窄域外损失。"
paper_digest_reader_sections: [{"heading":"6 小时剧本粤语适配为何在弱先验与强先验上走向分叉","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"W500 两阶段按源交替与 Qwen3-ASR 受控变学习率的总体对照","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"外部步冻结解码器而官方步全量更新的单优化器实现","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"Whisper 容量矩阵中验证集与域内测试集为何给出不同排序","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"Qwen3-ASR 在 6 小时剧本微调后域内大胜而域外系统性走弱","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"解码器冻结是否省出口语增益与书写变体能解释多少退化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证的部署条件与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Chinese University of Hong Kong, Hong Kong SAR, China"],"name":"Shun Cheung"},{"affiliations":["Dark Unit AI Limited"],"name":"Victor Lam"},{"affiliations":["Dark Unit AI Limited"],"name":"Xihui Wu"}]
paper_digest_abstract_sha256: "db0fd38c63d6c5f4428a57413aeede6244c0927a20104bb277835e618d58916e"
paper_digest_sidecars: {"citation.bib":{"sha256":"acc2debf05c6012a224ff6addc47227cfadeb305e46324a92430798ca7430cd3","url":"/audio-research-portal/client/papers/2026-12-02/2611-41510/citation.bib"},"citation.json":{"sha256":"42d917686978adcf3d6cb4b16bf6c4ed8c2b741517d7ba0ee0f9ac288d6400c9","url":"/audio-research-portal/client/papers/2026-12-02/2611-41510/citation.json"},"citation.ris":{"sha256":"b3d8b1a341401e3ac25f7af491db6520a195ae1e2c35365000a5b14abe94747e","url":"/audio-research-portal/client/papers/2026-12-02/2611-41510/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b50b64fea4edda37963f1a6d41a61924dd9d49d9d9a3b658e79b0a2b67e3c196","url":"/audio-research-portal/client/papers/2026-12-02/2611-41510/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8278f675830822c22dfaf2e5a3322a423d7513cfa28414f600f7df353d6ca3dc"
paper_digest_api_reader_plan_sha256: "ac9de7a149bcc0cd83f95f9543226d8d24fd59d24477f2c6dfa4fa6c4aba9a51"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "dceff9f3cc91325e8997d4173187c93c0a54d990437ff3d9e48e0acb1556a29f"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "5a554daf0830ae30fbc349d20a324b88e9f452375e2821931f41d953b1bb4bce"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fc6ad39a0c1eb4256e84748caacfc267db156eb0d5eddd7bfa33435f709cb3fe"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "a75c0acf4e3b5eed4511b0f6a50356a6f1887e8e5a533729b537290cf313fa1a"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 微调何时有害：低资源粤语识别中的跨域泛化

> 英文题目：*[When Does Fine-Tuning Hurt? Cross-Domain Generalization in Low-Resource Cantonese ASR](https://arxiv.org/abs/2611.41510v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft) → [LoRA](/audio-research-portal/papers/?concept=method.lora)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 6.1/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Shun Cheung：The Chinese University of Hong Kong, Hong Kong SAR, China
- Victor Lam：Dark Unit AI Limited
- Xihui Wu：Dark Unit AI Limited

## 📌 核心摘要

**问题与瓶颈：** 输入为 6,292 条共 6.27 小时脚本粤语语音，输出为简体字转写文本，评测同时覆盖域内脚本测试与域外自发对话、普通话保持与公开粤语基准。弱先验骨干 Whisper-small 零样本粤语识别很弱，需要外部音频扩大声学覆盖，但若外部转写规范泄漏进解码器会污染字符选择。强先验骨干 Qwen3-ASR 零样本已能较好识别粤语，用小规模脚本语料微调反而可能出现声学窄化，在自发对话与公开基准上系统性退化。现有固定冻结、混合批量与常规低秩适配难以回答何时微调有害，以及退化中有多少来自声学本身、有多少来自繁简与口语异写。

**核心思路与方法架构：** 与静态冻结一侧子网络的最接近基线相比，W500 的实质增量是在单个 AdamW 优化器内按数据来源逐优化步开关解码器掩码，并配合两阶段外部音频暴露计划。沿一条训练流追踪，外部 WenetSpeech-Yue 音频步只更新编码器，解码器参数设为不可求导且学习率为零，梯度为 None 而被 AdamW 完全跳过，权重、一二阶矩与步数计数器均不变且不施加解耦权重衰减。官方竞赛话语步则更新全部可训练参数，两类单源步严格一比一交替，阶段 1 完成 482 个循环对应 35.10 小时外部暴露，阶段 2 延续至 40 小时、45 小时与 50 小时名义目标。Qwen3-ASR 一侧固定 ChinaVoices 低秩适配配方与数据步数，只改变学习率，从而把域内收益与域外损失归因于优化强度。

**关键实验与核心代价：** W500 在 200 条盲测隐藏集上官方得分为 69.49（24.73% CER 与 0.340 tol2）。在 1900 条域内公开块上，W500 以统一对称字符错误率 (character error rate, CER, 越低越好 ↓) 取得 8.09%，低于 Whisper-small 零样本的 40.02%，在 MagicData-Conv 自发对话上从零样本 62.69% 降至 25.04%。同一 6 小时语料下，Qwen3-ASR-1.7B 在挑战默认学习率 \(10^{-4}\) 时域内从零样本 9.69% 降至 3.31%，而对话集从 9.09% 升至 14.12%，高于零样本，15 组微调运行在 3 段对话录音的 45 个运行录音对中全部高于零样本。将学习率降至 \(10^{-5}\) 后域内保持在 3.16%，对话回落至 11.77%，原文报告对话退化减少约 47%，0.6B 上减少约 78%，但仍高于零样本。公开 WSYue-ASR-eval 短集混合错误率 (mixed error rate, MER, 越低越好 ↓) 从零样本 6.26% 升至 10.32% 再回落至 8.85%，长集从 9.72% 升至 13.71% 再回落至 10.37%。关键代价是解码器冻结在匹配对照中使验证集对称 CER 从 10.69% 升至 11.29%，且未降低对话 CER，容量从 medium 增至 large-v2 验证收益趋平，普通话保持在全量微调下下降约 2.08 至 2.56 个百分点。17 组跨硬件复现最大绝对偏差在域内为 0.15，对话为 0.67，学习率单调顺序保持成立。

**适用边界与深读导览：** 上述结论成立前提是弱先验起点误差高因而全粤语集均受益，强先验起点误差低因而出现域内与域外权衡，且外部音频池、批量组成与学习率均未完全正交。未覆盖其他强骨干、更多自发会话与部署时延，200 条官方盲测与 3 段对话不能外推为广泛口语泛化。欲深究掩码公式与优化器行为可查下文方法架构，欲核对容量矩阵与匹配对照可查实验表格，欲核对异写归一化后残余退化可查附录敏感性分析。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Vanxun-Hank/cantonese-asr/blob/f2c576f7da5d376219bea4246641730713a762a1/reports/raw_winner_p2_full_converged.md> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 6 小时剧本粤语适配为何在弱先验与强先验上走向分叉

低资源粤语适配的核心矛盾在于同一份 6 小时剧本语料对不同起点的骨干会产生相反效果。零样本已能较好识别粤语的强先验模型在剧本上继续训练容易收窄声学覆盖，口语与公开基准反而变差。零样本粤语较弱的骨干则需要外部音频扩大声学覆盖，同时避免把外部转写习惯漏进解码器。本文用同一份竞赛语料同时检验这两条路线，并以独立口语与公开基准作为试金石，区分域内增益与跨域损失是否同时出现。这种分叉决定了方法设计与评测协议必须分开讨论，不能只看隐藏测试集的单一分数。

为理解后续所有数字，先固定数据划分与角色。下表汇总训练、验证、域内测试、隐藏测试与 4 个外部或独立集合的规模、语体与书写体系。官方训练为 6,292 条剧本语音共 6.27 h，验证为 702 条，域内测试为 1,900 条公开区块，隐藏测试为 200 条盲测，口语为 10 段录音中事先锁定的 3 段共 1,110 条约 1.10 h，公开基准短集为 7,060 个片段长集为 370 段录音。阅读时先记住官方集为简体剧本而外部集为混合书写，这直接影响误差解读。

| dataset / evaluation set | size & speech style | script | role and independence |
| --- | --- | --- | --- |
| Official Train | 6,292 utt. (6.27 h), scripted | Simplified | In-domain supervised training data |
| Val | 702 utt., scripted | Simplified | Fixed split from official data; primary ranking set for W500 |
| In-domain Test | 1,900 utt., scripted | Simplified | Public competition block (public in repo); screened W500 |
| Hidden Test | 200 utt., scripted | – | Official platform evaluation set (transcripts not public) |
| Hist. OOD | 2,000 utt. (1k CV + 1k MDCC) | Mixed | Screening panel in Tables 2 and 4; overlaps external73 |
| OOD Panel | 2,000 utt. (re-eval panel) | Mixed | Re-evaluation panel in Tables 3 and 5; unseen for Qwen3-ASR |
| MagicData-Conv | 3 held-out of 10 recordings (1,110 utt., 1.10 h), conv. | Colloquial Yue | Independent spontaneous speech; locked prior to evaluation |
| AISHELL-1 (Mandarin) | 12 speakers (subset), read | Simplified | Untrained Mandarin retention check relative to base model |
| WSYue-ASR-eval | Short: 7,060 clips; Long: 370 rec. | Mixed (MER) | Public benchmark; zero text/10-gram overlap with train/val |

评分口径直接决定跨表可比性。官方评分只把假设转为简体并去标点空格后计算 CER （字错误率）与 tol2，tol2 为至多两字编辑的话语占比，在验证与域内测试上是精确的，但在繁简混排的历史域外集上会惩罚书写差异。对称评分把假设与参考都转简体再去标点空格，普通话子集还统一数字，WSYue 基准则用自实现的 MER （混合错误率）按字与英文词计分，校准显示比已发表数字高 0.18 与 0.21 个百分点。口语参考与训练的书面变体差异被保留在主表中，归一化敏感性留待消融节量化。

数字血统分为两类。竞赛阶段官方分数、容量矩阵官方表与矩阵内按源消融均取自代码库提交 f2c576f 时刻的报告，隐藏测试音频与转写不公开，域内测试与历史域外曾参与第二阶段候选筛选，因此对 W500 而言真正未触碰的盲评只有 200 条隐藏测试与 MagicData 口语。所有统一对称重评、Qwen3-ASR 全部运行与归一化分析均用对称口径，可从已发布的逐话语预测在 CPU 上重算，WSYue 与训练验证经文本与共享 10 元串核查零重叠，但录音级重叠无法仅从文本验证。

### W500 两阶段按源交替与 Qwen3-ASR 受控变学习率的总体对照

两条路线的方法增量完全不同。弱先验侧以 Whisper-small 为对象，保留其编码器与解码器结构，改动在于训练流程。单个 AdamW 优化器内按步切换二进制解码器掩码，外部 WenetSpeech-Yue 音频步只更新编码器，竞赛话语步更新全部可训练参数，交替严格一对一且步内不混源，配合两阶段累计小时数调度与验证门控。强先验侧以 Qwen3-ASR-0.6B 与 Qwen3-ASR-1.7B 为对象，沿用 ChinaVoices 的 LoRA 配方，只动文本解码器并冻结语音编码器，固定数据、步数与适配器配置，仅改变学习率，从而分离学习率对权衡的影响。

下图给出全篇方法与经验总览，左侧为 W500 的两阶段交替结构，右侧为强先验在 4 个测试集上的增益与损失对照。阅读时先沿箭头看主路径，注意外部步与官方步分别汇入编码器与解码器的位置，以及右侧零样本到默认配方箭头的方向，加粗标记代表微调后误差上升的集合，这直接预告了后续跨域权衡的结论。

[![原论文 Figure 1：Method and empirical overview.](https://arxiv.org/html/2611.41510v1/fig_overview_v5.svg)](https://arxiv.org/html/2611.41510v1/fig_overview_v5.svg)

*论文图 1：左侧两阶段按源交替流程与右侧四集合增益损失对照总览（原论文 Figure 1）。*

图中左面板从任务调优检查点 EXP004 启动，第一阶段完成 482 组外部与官方循环，累计外部音频为 35.10 h，第二阶段沿 40 h、45 h 与 50 h 名义目标继续一对一交替，每 1.25 h 存档，外部步蓝色编码器可训练而解码器冻结，官方步两模块均可训练。右面板为 Qwen3-ASR-1.7B 3 种子均值，横轴为误差率，空心标记与虚线为同尺寸零样本，域内测试从 9.69% 降至 3.31%，而 OOD 面板从 5.74% 升至 7.74%，WSYue 短集从 6.26% 升至 10.32%，口语从 9.09% 升至 14.12%，后三者标签加粗表示退化，与表格数字一致。

执行路径上，W500 提交脚本语言选项为中文 (zh)，任务为转写，单波束贪心解码，最大长度为 225，禁止 4 元重复，重复惩罚为 1.05 并启用抑制表，统一重评则用 2 波束。Qwen 侧训练用 bf16 精度，评测可从逐话语预测文件离线重算。原文未披露采样率、帧率、张量维度、RTF、首包延迟与显存占用，因此无法给出流式分块或前瞻缓存的完整部署清单，这部分在复现节如实列为缺失。

### 外部步冻结解码器而官方步全量更新的单优化器实现

W500 的计算目标是在每一步只用单一数据源更新部分参数。记可训练参数为 \(θ\)，分为编码器 \(θenc\) 与解码器 \(θdec\)，后者包含与解码器嵌入绑定的输出投影，数据源标记为 \(st\)，取值为外部池 E 或官方集 O，\(Bt\) 为该步单源批量，\(L\) 为标准转写交叉熵损失，\(mt\) 为二进制参数组掩码，\(gt\) 为掩码后实际梯度。该设计要在不计算跨源梯度内积、不维护辅助权重拷贝的前提下，让外部音频只扩大声学覆盖而官方话语才调整字形选择。

\[m_{t}(\theta_{enc})=1\ (\forall s_{t}),\qquad m_{t}(\theta_{dec})=\begin{cases}1,&s_{t}=O\\ 0,&s_{t}=E\end{cases}\]

该掩码的统计直觉是按源硬路由梯度。外部步掩码为零时解码器梯度被置空，AdamW 因 grad 为 None 而完全跳过权重、一阶矩、二阶矩、步数计数与解耦权重衰减，编码器优化器状态则跨源携带，下一官方步解码器恢复更新，全局梯度范数裁剪阈值为 1.0 仅对有梯度参数生效。极端取值下，若解码器掩码恒为 1 则退化为常规全量交替，若恒为 0 则解码器永不学习竞赛写法而只能靠编码器适应。输出通过 \(gt\) 驱动下游累积与裁剪，两个 8 条微批各贡献一半交叉熵后累加，外部步只裁剪编码器梯度，官方步裁剪全部梯度，从而在单优化器内实现源条件更新。

以 1 秒竞赛语音为例，原文未披露采样率、帧率与特征维度，因此无法给出逐模块张量形状与帧率变化，只能追踪流程与批量结构。该样本与同源 7 条样本组成 8 条微批，两微批构成有效批量为 16 的单源步，外部步学习率为 1e-6 且解码器组学习率置零，官方步学习率为 5e-7，精度为 bf16 且无 SpecAugment。参数分编码器与解码器乘以衰减与否共 4 组，AdamW 系数为 0.9 与 0.999，epsilon 为 1e-8，权重衰减为 0.01。外部池为 500 h 过滤后 WenetSpeech-Yue 音频，官方流为 6,292 条，分支在优化器步汇合而不在张量拼接处汇合。

调度上，第一阶段从 EXP004 出发完成 482 组循环，第二阶段以第一阶段起点为基准向 40 h、45 h 与 50 h 推进，每 5 h 窗口内每 1.25 h 按最近完整外部批量边界存档，存档发生在该循环官方步之后。每轮按验证集、域内测试与历史域外阈值筛选，覆盖 tol2、插入数、严重错误、失控重复、替换字符与超长截断，合格者按 70 乘 1 减 CER 加 20 乘 tol2 的 90 分代理排序，0.05 内按验证 CER、tol2、严重错误数、累计外部时长与标签字典序破平，40 h 与 45 h 各选 2 个父检查点延续，最终发布 50 h 检查点。

### Whisper 容量矩阵中验证集与域内测试集为何给出不同排序

Whisper 侧的公平性建立在固定代码与解码上。容量矩阵在 external73 混合上训练 3 轮至第 4,371 步，该混合共 23,304 条乱序话语含官方训练、Common Voice zh-HK 训练与 MDCC，外部占比为 73%，学习率用余弦调度并锁定 transformers 为 4.57.6 以避免 5.x 改变分数。官方表用官方口径，统一重评用对称口径加 2 波束并对两种子取均值，W500 作为已发布小模型参照一并重评，从而区分验证排序与域内排序是否一致。

#### 验证集增益递减与跨表一致模式

下表为竞赛报告在提交时刻记录的官方口径容量结果，覆盖小、中、大三档与全量微调及 LoRA 共 6 组，每格给出种子 42 与种子 43 的 tol2 与 CER，域内测试与历史域外归一化 CER 一并列出，中 LoRA 与小 LoRA 的域内与域外格在原汇总表中以横线省略，完整 6 组重评见下一表。阅读时先看验证列的规模效应，再看域内列是否同向。

| arm | Val tol2 (s42 / s43) | Val CER % (s42 / s43) | In-domain Test CER % (s42 / s43) | Hist. OOD norm. CER % (s42 / s43) |
| --- | --- | --- | --- | --- |
| large-v2, full | 0.895 / 0.895 | 6.85 / 6.77 | 5.74 / 5.58 | 6.31 / 6.50 |
| medium, full | 0.892 / 0.887 | 7.36 / 6.97 | 6.26 / 7.39 | 7.12 / 7.13 |
| large-v2, LoRA | 0.877 / 0.872 | 7.99 / 7.96 | 5.07 / 5.10 | 6.38 / 6.66 |
| small, full | 0.826 / 0.829 | 9.35 / 9.47 | 9.13 / 9.53 | 9.47 / 9.47 |
| medium, LoRA | 0.822 / 0.819 | 9.43 / 9.69 | – | – |
| small, LoRA | 0.701 / 0.729 | 14.02 / 13.63 | – | – |

官方数字显示验证增益在中型后迅速收平。全量微调两种子均值 tol2 从小到中提升约 0.062，从中到大仅提升约 0.005，尽管参数量约翻倍。对称重评中大型相对中型在验证上低 0.37 个百分点，在域内测试上低 1.19 个百分点。验证与域内测试的 Spearman 秩相关为 0.60，LoRA 在验证上每档都落后全量，却在中型以 6.41% 对 6.80% 与大型以 5.07% 对 5.61% 反超域内。双边转简体使历史域外 CER 下降 72.6% 至 80.6%，大型全量归一化后与域内仅差 0.6 至 0.9 个百分点，说明未归一化误差主要来自繁简失配而非声学。

#### 统一对称重评下的口语与普通话保持

下表为统一对称口径加 2 波束的完整重评，含三档零样本、6 组矩阵均值与已发布 W500，列覆盖验证、域内测试、重评 OOD 面板、MagicData 口语与普通话子集，普通话列已做数字归一化。该表是判断弱先验是否在粤语各集全面改善、普通话是否受损的主要依据，也给出 W500 相对 3 轮混合微调的观察位置。

| checkpoint | Val | In-domain Test | OOD Panel | MagicData-Conv | AISHELL-1 (Mandarin) |
| --- | --- | --- | --- | --- | --- |
| Whisper-small, zero-shot | 39.26 | 40.02 | 34.20 | 62.69 | 9.84 |
| full SFT, step 4371 (mean of 2 seeds) | 9.34 | 9.34 | 9.46 | 28.46 | 12.40 |
| LoRA, step 4371 (mean of 2 seeds) | 13.80 | 12.76 | 12.65 | 29.61 | 12.45 |
| Whisper-medium, zero-shot | 35.46 | 33.16 | 29.26 | 59.83 | 6.87 |
| full SFT, step 4371 (mean of 2 seeds) | 7.11 | 6.80 | 7.12 | 25.13 | 8.99 |
| LoRA, step 4371 (mean of 2 seeds) | 9.53 | 6.41 | 9.98 | 26.05 | 7.02 |
| Whisper-large-v2, zero-shot | 31.78 | 34.26 | 27.73 | 58.75 | 5.56 |
| full SFT, step 4371 (mean of 2 seeds) | 6.74 | 5.61 | 6.43 | 23.14 | 7.64 |
| LoRA, step 4371 (mean of 2 seeds) | 7.90 | 5.07 | 6.51 | 23.38 | 5.26 |
| Released W500 model (Whisper-small) | 8.51 | 8.09 | 8.85 | 25.04 | 11.77 |

重评显示弱先验在粤语各集全面下降。小全量把口语从 62.69% 降至 28.46%，W500 进一步降至 25.04%，域内为 8.09% 对 9.34% 与 12.76%，普通话则从 9.84% 升至 12.40%，中型从 6.87% 升至 8.99%，大型从 5.56% 升至 7.64%，退化幅度为 2.08 至 2.56 个百分点。LoRA 在中型普通话为 7.02% 对 6.87% 与大型为 5.26% 对 5.56%，基本保持普通话。残差呈长尾，大型全量在验证 702 条上共 641 处编辑，其中 454 处为字替换占 70.8%，最差 50 条占 243 处编辑，268 条共享错误占大型 641 处中的 575 处，另有 2 条触及错位筛查阈值。

### Qwen3-ASR 在 6 小时剧本微调后域内大胜而域外系统性走弱

Qwen3-ASR 侧把除学习率外的一切固定。0.6B 用种子 42 与 43 共 2 个，1.7B 用种子 42、43 与 44 共 3 个，在同一 6,292 条竞赛话语上用 ChinaVoices LoRA 配方训练，LoRA 秩为 8，alpha 为 32，丢弃率为 0.05，仅作用于文本解码器而冻结语音编码器。优化器为 AdamW，系数为 0.9 与 0.95，权重衰减为 0.1，余弦调度含 5% 预热，全局批量为 16，共 3 轮 1,182 步，精度为 bf16，仅学习率取 1e-4、3e-5 与 1e-5 三档，共 15 个微调运行加 2 个零样本。

#### 默认学习率下的增益与损失

下表为 17 个原始运行的对称 CER，微调行给出多种子均值与样本标准差，零样本为单次评测，列为域内测试、MagicData 口语与重评 OOD 面板。该表同时检验域内增益幅度、域外是否每种子都退化，以及降低学习率是否单调收窄损失而不损伤域内。阅读时先对比同尺寸零样本行与默认配方行，再纵向看三档学习率的变化。

| model | recipe | In-domain Test | MagicData-Conv | OOD Panel |
| --- | --- | --- | --- | --- |
| Qwen3-ASR-0.6B | zero-shot | 11.30 | 11.38 | 7.85 |
| Qwen3-ASR-0.6B | LoRA, lr 10−4 (challenge recipe) | 4.66 ± 0.03 | 14.58 ± 0.53 | 10.05 ± 0.27 |
| Qwen3-ASR-0.6B | LoRA, lr 3×10−5 | 3.93 ± 0.02 | 12.96 ± 0.36 | 8.92 ± 0.03 |
| Qwen3-ASR-0.6B | LoRA, lr 10−5 | 3.84 ± 0.02 | 12.08 ± 0.02 | 7.94 ± 0.02 |
| Qwen3-ASR-1.7B | zero-shot | 9.69 | 9.09 | 5.74 |
| Qwen3-ASR-1.7B | LoRA, lr 10−4 (challenge recipe) | 3.31 ± 0.06 | 14.12 ± 0.58 | 7.74 ± 0.17 |
| Qwen3-ASR-1.7B | LoRA, lr 3×10−5 | 3.02 ± 0.07 | 13.02 ± 0.86 | 6.61 ± 0.07 |
| Qwen3-ASR-1.7B | LoRA, lr 10−5 | 3.16 ± 0.05 | 11.77 ± 0.20 | 5.95 ± 0.00 |

默认配方下域内大胜伴随域外系统性走弱。1.7B 域内从 9.69% 降至 3.31%，口语从 9.09% 升至 14.12%，每种子都差于零样本，且 15 个微调运行在 3 段口语录音的 45 个运行乘录音格中全部差于零样本，但因仅 3 段独立录音，这只证明跨运行一致而非跨多说话人与多会话。0.6B 域内从 11.30% 降至 4.66%，口语从 11.38% 升至 14.58%，OOD 面板同向走弱。降至 1e-5 后口语超零样本从 1.7B 的 5.03 个百分点收至 2.68 个百分点，降幅约 47%，0.6B 从 3.20 个百分点收至 0.69 个百分点，降幅约 78%，而域内 1.7B 三档为 3.31%、3.02% 与 3.16%，波动在 0.3 个百分点内，0.6B 低学习率反而更优。

#### 学习率曲线与逐录音一致性

下图把学习率效应可视化，上排为 4 个集合误差随 LoRA 学习率的变化，下排为 3 段口语录音各自相对零样本的变化。观察时先看空心标记与虚线代表的同尺寸零样本水平，再看实线是否随学习率单调上升，下排注意标记形状代表学习率、颜色代表尺寸，以及是否有点落在零线之下，这决定退化是否偶发。

[![原论文 Figure 2：Qwen3-ASR fine-tuning on six hours of scripted speech.](https://arxiv.org/html/2611.41510v1/fig_qwen_v5.svg)](https://arxiv.org/html/2611.41510v1/fig_qwen_v5.svg)

*论文图 2：学习率上升时域内持平而三域外单调走弱及逐录音全在零上（原论文 Figure 2）。*

图中上排域内线低平而 3 条域外线随学习率上升，零样本虚线为空心，误差棒为样本标准差，小圆点为各种子，WSYue 短集 MER 与口语 CER 在 1e-4 处最高。下排三子图分别为录音 A0006 共 321 条、A0018 共 360 条与 A0032 共 429 条，纵轴为相对零样本的 CER 增量，45 点全部在零之上，菱形、三角与圆点分别对应三档学习率，蓝色为 1.7B，橙色为 0.6B，虚线为零样本水平，跨硬件复制的空心运行同样在零上，证实退化并非单次硬件偶发。

### 解码器冻结是否省出口语增益与书写变体能解释多少退化

消融要回答冻结解码器是否带来口语增益，以及书写差异能解释多少退化。矩阵内按源变体同时改变单源步进与外部步冻结，无法分离两者，因此另做 3 种子匹配对照，外部源换为 MDCC，从同一 20 h MDCC 编码器初值出发，以相同 6,292 条官方话语交替至 35 h 外部暴露，批量与暴露量三臂相等。W500 规则与单源全量共享常数学习率，混合臂每步半外半内且全程用 5e-7，因此与混合臂的对比是两种配方之比，不能单归因于批量构成。

#### 3 种子对照显示冻结代价

下表为自有训练器中 3 种子均值加样本标准差，对称 CER 与 WSYue MER 并列，列覆盖验证、域内、重评 OOD、口语与长短基准。该表检验两个假设，冻结是否损失验证精度，以及等暴露下 W500 规则是否相对常规混合降低口语误差。阅读时先对比前两行的验证与基准列，再看口语列是否有一致方向。

| update rule (3 seeds) | Val | In-dom. Test | OOD Panel | MagicData-Conv | WSYue Short | WSYue Long |
| --- | --- | --- | --- | --- | --- | --- |
| W500 rule (decoder frozen on ext. steps) | 11.29 ± 0.15 | 9.86 ± 0.06 | 15.68 ± 0.24 | 29.36 ± 0.10 | 20.45 ± 0.08 | 17.19 ± 0.26 |
| alt-full (single-source, decoder trainable) | 10.69 ± 0.22 | 9.43 ± 0.12 | 14.20 ± 0.07 | 28.68 ± 0.35 | 19.17 ± 0.03 | 15.21 ± 0.13 |
| mixed-batch fine-tuning | 11.17 ± 0.12 | 9.76 ± 0.09 | 14.53 ± 0.05 | 28.71 ± 0.12 | 19.45 ± 0.09 | 15.46 ± 0.14 |

结果支持冻结有代价且无口语优势。单源全量验证为 10.69% 对 11.29%，每种子都更低，WSYue 短集为 19.17% 对 20.45%，长集为 15.21% 对 17.19%，每种子一致，口语为 28.68% 对 29.36%，差 0.67 个百分点但在 2 倍较大离散 0.35 的 0.70 范围内。W500 规则相对混合在口语为 29.36% 对 28.71%，每种子都更高，域内为 9.86% 对 9.76%，并未降低误差。单源全量在三规则中验证最低、基准最优且口语与混合持平，说明该设置下掩码本身不带来跨域增益，已发布运行的增益应归于全路径而非掩码。

#### 书写归一化与矩阵内单源变体

下表检验口语差距对书写规则的敏感度，对称口径与附加数字加 15 变体折叠口径并列，行含 Whisper 零样本与 W500 及 Qwen3-ASR-1.7B 零样本与 1e-4 的种子 42 与 43，种子 44 未纳入。该表量化正字法对齐能消化多少超额误差，剩余多少仍为声学误识。折叠规则来自另 7 段非锁定录音的混淆推导，未用锁定 3 段。

| model | setting | symmetric CER (%) | with numeral & variant norm. (%) |
| --- | --- | --- | --- |
| Whisper-small | zero-shot | 62.69 | 62.21 |
| Whisper-small | Released W500 | 25.04 | 22.49 |
| Qwen3-ASR-1.7B | zero-shot | 9.09 | 9.06 |
| Qwen3-ASR-1.7B | LoRA, lr 10−4 (seed 42) | 14.68 | 11.62 |
| Qwen3-ASR-1.7B | LoRA, lr 10−4 (seed 43) | 14.14 | 11.84 |

归一化后 W500 从 25.04% 降至 22.49%，仍远好于零样本从 62.69% 到 62.21%，Qwen 种子 42 从 14.68% 降至 11.62%，种子 43 从 14.14% 降至 11.84%，零样本从 9.09% 到 9.06%，超额误差分别缩减约 54% 与 45%，但仍显著差于零样本。定性抽查显示数字等价与真误识并存，部分替换会合并不同语境含义，需盲听标注才能分解全集。矩阵内变体在小模型验证上按源减混合为负 0.017 与负 0.023，CER 增加 0.91 与 0.43 个百分点，微批 4 对 8 差仅 0.001 与负 0.007，大模型域内为 5.20% 对 5.74% 与 5.25% 对 5.58%，相对降 9.5% 与 6.0%，但验证与原始历史域外略低，属第三起验证与域内排序分歧，因同时改变同质与冻结而无法单归因。

### 结论成立的前提、未验证的部署条件与复现核对清单

结论成立依赖明确前提。弱先验改善指粤语四集对称字错率全面下降，但口语绝对值仍为 23% 至 30%，远高于剧本 5% 至 14%，并非口语已解决。强先验权衡限于同一 6 小时剧本与同一 LoRA 配方、0.6B 与 1.7B 两档，其他强骨干是否同样退化尚未测量。口语仅 3 段独立录音共 6 位说话人，45 格一致只说明跨运行稳定，不能外推至多会话。普通话侧全量退化 2.08 至 2.56 个百分点而 LoRA 基本保持，与 Qwen 权衡方向一致，但属跨语种保持而非粤语口语泛化。

#### 适用边界与比较条件

弱先验路径依赖外部音频扩大声学覆盖，W500 以来源决定单步更新范围，外部步骤只更新编码器，剧本步骤更新全部可训练参数，并在单个 AdamW 优化器内按来源切换解码器掩码，两阶段按外部音频累计时长推进并以验证集排序筛选。这种分工在零样本字错率偏高时带来四集同步下降，但域内剧本与口语绝对差距仍然明显，说明覆盖扩大不等于口语风格对齐。强先验路径则固定训练数据、步数与适配器设置，只变动学习率，默认 1e-4 高于 6 小时剧本所需，降至 1e-5 后域内保持在 0.3 个百分点以内而口语超额明显收窄。

#### 复现核查与资源状态

论文正文提及仓库含有训练器与评测脚本及每运行参数记录，并描述了平面压缩包布局、SHA-256 校验及 32 条离线子集转写与 token 序列比对过程，Qwen 侧 17 组原始运行可从逐话语预测文件在 CPU 上重算，WSYue 侧已核查与训练及验证文本零完全重合与零共享 10 元串，但录音级重叠无法仅从文本验证。本次核验收到的唯一资源记录为第三方引用，状态为当前不可用，这仅说明该链接本次不可达，不能据此认定作者资源已公开或当前可用，也不构成对论文技术内容的否定。MagicData 因许可仅再分发话语标识清单。

#### 选型建议与未验证事项

选型上，弱先验可用外部音频扩大覆盖，但须同时报告零样本在独立语料上的对照，并在验证与域内测试双列选型，因两者秩相关仅 0.60 且 LoRA 与规模均出现排序分叉。强先验在 6 小时剧本上默认 1e-4 高于所需，降 10 倍可保留域内并把口语超额削减约 47% 至 78%，WSYue 短集增量去除约 36% 至 52%，但不能消除损失。凡用域内与历史域外做阈值筛选，两者即失去盲性，应保留 200 条隐藏测试与锁定口语作为最终判断。

原文未披露采样率、帧率、RTF、首包延迟与显存，未区分因果流式与离线，W500 为单波束贪心而重评为 2 波束，版本差异与分词切分影响仍需留意。字符 5 元重排在验证权重为零，MBR 与 ROVER 静态融合不及最佳单点，中型 LoRA 从 3 轮延至 5 轮验证字错率几乎不变，这些负结果说明简单后处理与加长训练难以补足跨域损失。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长与通道数，有效批量为 16，最大长度为 225，延迟与 RTF 原文未披露
- **训练与评测数据**：官方训练为 6,292 条剧本粤语共 6.27 h，验证为 702 条，域内测试为 1,900 条公开区块，隐藏测试为 200 条盲测，历史域外与重评域外各 2,000 条，口语为 10 段中锁定的 3 段共 1,110 条约 1.10 h，普通话为 12 位说话人子集，公开基准短集为 7,060 个片段长集为 370 段录音
- **算力与训练耗时**：原文未披露训练所用 GPU 型号与数量及训练耗时，仅说明跨硬件复制用不同硬件重训 17 个 Qwen3-ASR 配置，环境为 torch 2.10 与 transformers 5.24.1，Whisper 矩阵锁定 transformers 4.57.6，评测可在 CPU 上从预测文件重算
- **核心超参数与配置**：W500 外部步学习率为 1e-6，官方步为 5e-7，有效批量为 16，AdamW 系数为 0.9 与 0.999，epsilon 为 1e-8，权重衰减为 0.01，裁剪阈值为 1.0，Qwen LoRA 秩为 8，alpha 为 32，丢弃率为 0.05，全局批量为 16，共 3 轮 1,182 步，学习率为 1e-4、3e-5 与 1e-5
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐与显存，W500 提交用单波束贪心解码，最大长度为 225，统一重评用 2 波束，模型含 Whisper-small、medium、large-v2 与 Qwen3-ASR-0.6B、1.7B 两档
- **开源产物与协议状态**：论文声称代码与 W500 检查点提供获取，逐话语预测提供核查，仓库含训练器与评测脚本及每运行参数记录，本次收到的单个第三方链接返回 404 当前不可用，MagicData 仅再分发标识清单
- **附录与补充材料要点**：附录 A 给出仓库提交、训练器与评测脚本、SHA-256 校验与 32 条子集精确匹配及运行标识，附录 B 给出数字与 15 变体折叠敏感性分析与定性示例，无定理证明，许可限制为 MagicData 仅提供标识

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.41510v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Qwen侧固定同一6小时语料步数与LoRA配置仅变学习率，覆盖双尺寸三种学习率多种子并经17组跨硬件复现保持单调性。

- 核心优势：W500在200条盲测获官方69.49分算式可核对，统一对称下域内8.09%与对话25.04%大幅优于零样本40.02%与62.69%。

- 核心优势：给出逐源掩码公式与单AdamW内解码器梯度为None跳过权重矩步数与解耦衰减的完整优化器行为说明。

- 主要短板：域内测试与历史域外面板曾参与阶段2筛选因而仅盲测与独立对话为未触碰评估，存在模型选择泄漏。

- 主要短板：MagicData-Conv仅3段独立录音且200条盲测规模较小，45个运行录音对一致性不能代表多说话人多会话泛化。

- 主要短板：矩阵内消融同时改变批量同质性与冻结未能分离单因素，混合批量对照学习率不同不能归因于批量组成。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
