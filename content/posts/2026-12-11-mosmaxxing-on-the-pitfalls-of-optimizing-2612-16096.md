---
title: "MOSmaxxing: On the Pitfalls of Optimizing Predicted Speech Quality Scores"
date: 2026-12-11
draft: false
tags: [语音质量评估, 目标说话人提取, 对抗攻击构造, 主观评测]
categories: [论文速递]
description: "本文以 40 dB 约束攻击与目标说话人提取微调证明 9 个 MOS 预测器均可被抬高且共享自监督主干会连带留出预测器，但 160 个句子的人耳听测无一致改善且高权重恶化 WER 与 PESQ。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.16096"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "抬高预测语音质量分为何不等于变好听"
paper_digest_original_title: "MOSmaxxing: On the Pitfalls of Optimizing Predicted Speech Quality Scores"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.16096v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.16096v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.16096v1.pdf"
paper_digest_primary_task: "语音质量评估"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-quality","label":"语音质量评估"},{"facet":"task","id":"task.target-speaker","label":"目标说话人提取"},{"facet":"method","id":"method.adversarial-attack","label":"对抗攻击构造"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "对抗攻击构造"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文以 40 dB 约束攻击与目标说话人提取微调证明 9 个 MOS 预测器均可被抬高且共享自监督主干会连带留出预测器，但 160 个句子的人耳听测无一致改善且高权重恶化 WER 与 PESQ。"
paper_digest_reader_sections: [{"heading":"把预测分当目标优化为何可能偏离人耳听感","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两条优化路径总览与九个预测器的数据版图","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"乘性微扰如何在 40 dB 约束下抬高预测分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"目标说话人提取模型的 MOS 辅助微调与冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"共享自监督检查点才是迁移的主因","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"联合过优化、留出分数失守与听测落差","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"结论成立前提、代价与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Dominik Klement"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yoshiki Masuyama"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Christoph Boeddeker"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Julius Richter"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Kohei Saijo"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Gordon Wichern"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jonathan Le Roux"}]
paper_digest_abstract_sha256: "41f1232632d80a81314fe6de0c0a8ec8d84440ed56463f46d3abd8fef3d29412"
paper_digest_sidecars: {"citation.bib":{"sha256":"7dd64a8c3c59fad14839d6de5f21e650920907eaa397e6bbd6552102e48cfce8","url":"/audio-research-portal/client/papers/2026-12-11/2612-16096/citation.bib"},"citation.json":{"sha256":"f589baf19850f7a57a8ac4ac5e3c0586358968570b0d6f9bd1bfeac7c99fdaec","url":"/audio-research-portal/client/papers/2026-12-11/2612-16096/citation.json"},"citation.ris":{"sha256":"09ba94a1c7256f4589edcdf8ad75c706d0e2760f3755366dc6b82cbf29568f54","url":"/audio-research-portal/client/papers/2026-12-11/2612-16096/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d53966d024a422c9a7e1e75d8643015fd9fb1fc6d36d5a8275c8b7f5e3e10d75","url":"/audio-research-portal/client/papers/2026-12-11/2612-16096/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "57e73028534fc0bb21d983d8e8728483543625f45697e79dfe14f955b92debc9"
paper_digest_api_reader_plan_sha256: "98cce3925e8267353da34071da3f09da8d4b33ae2ac352d4085ef4fe5c62514f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c84ce4abb60a77df8100e3017e35ed27c63b59827a066f659f3ad10deba7fcd2"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "612fd3539c15002e965ea7d02a20c0e624688374a76b7ba7ddb555c63bdd62c3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "05c01580353c9140888fe71430d978403b574620e3951915bdde0d79bf4e38ab"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "64ed6a1ed94fccbc1430aea50b2a61d6c949e81c987bf8bf07ecee795f514215"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 抬高预测语音质量分为何不等于变好听

> 英文题目：*[MOSmaxxing: On the Pitfalls of Optimizing Predicted Speech Quality Scores](https://arxiv.org/abs/2612.16096v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音质量评估](/audio-research-portal/papers/?concept=task.speech-quality)；[音频分离](/audio-research-portal/papers/?concept=task.audio-separation) → [语音分离](/audio-research-portal/papers/?concept=task.speech-separation) → [目标说话人提取](/audio-research-portal/papers/?concept=task.target-speaker)
- **研究方法**：[对抗攻击构造](/audio-research-portal/papers/?concept=method.adversarial-attack)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.1/10 | 技术严谨 8.3/10 | 实验充分 8.1/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 4.2/10


## 👥 作者与机构

- Dominik Klement：机构信息未能在本次解析中与作者逐人可靠绑定
- Yoshiki Masuyama：机构信息未能在本次解析中与作者逐人可靠绑定
- Christoph Boeddeker：机构信息未能在本次解析中与作者逐人可靠绑定
- Julius Richter：机构信息未能在本次解析中与作者逐人可靠绑定
- Kohei Saijo：机构信息未能在本次解析中与作者逐人可靠绑定
- Gordon Wichern：机构信息未能在本次解析中与作者逐人可靠绑定
- Jonathan Le Roux：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 语音增强、分离、目标说话人提取与文本到语音合成都要求从含噪或混合波形中输出干净、可懂且自然的语音，常用信噪比 (SNR ↑) 与尺度不变信号失真比 (SI-SDR ↑) 与人耳感知并不一致，而组织人工按 1 分到 5 分打分又费时费钱。因此 9 个基于神经网络的平均意见分 (MOS ↑) 预测器被广泛用于自动评估，并逐渐被直接用作训练目标，但把已学习的度量当作优化目标可能诱发过优化，即模型学会刷高预测分而非真正改善听感。由此需要回答提高预测 MOS 是否等于人听起来更好，以及被排除在目标之外的留出预测器能否可靠评判经 MOS 优化的系统。

**核心思路与方法架构：** 与加性截幅攻击不同，本文把扰动改写为与输入成比例的乘性缩放以从根因上避免在低能量或静音区产生可感知改动，同时保留测试时攻击与训练时微调两条验证链路。单条长度为 T 的波形 x 经可学习参数 θ 按 x_att = x ⊙ (1 + d tanh(θ)) 生成攻击波形，其中 d = 0.01 理论保证每个非零样本局部信噪比不低于 40 dB，攻击时冻结全部 MOS 预测器，只对 θ 按学习率 0.005 迭代 2000 步以最大化 K 个预测器加权均值，单目标逐个攻击与 9 目标联合攻击共用同一 40 dB 约束。微调侧以真实目标说话人提取模型检查点为起点，冻结预测器而更新分离模型，用幅度谱 L1 失真与 K 个预测器均值的加权和构成复合损失，覆盖只用 UTMOS 与同时用 DNSMOS、NISQA、SCOREQ、UrgentMOS 和 UTMOS 共 5 个预测器两种目标，受计算约束舍去 DNSMOS Pro 与 DistillMOS。微调在真实录制与合成混合上均以相同流程额外训练 100k 步，含 2000 步线性预热、峰值学习率 0.0001 后余弦衰减，并以同等步数无 MOS 损失微调为基线以剥离继续训练本身的影响，整体为离线非流式验证，未引入帧率或码率约束。

**关键实验与核心代价：** 在 VoiceBank-DEMAND 干净与含噪集及真实录制 REAL-T 经提取后语音上，40 dB 约束的单扰动可大幅抬高自身预测分乃至超过 5 分上限，且单个扰动能同时抬高全部 9 个预测器的分数，环境噪声存在并未阻止过优化。攻击不可感知性以原文口径核对，REAL-T 上攻击信号相对原信号的宽带感知语音质量评估 (PESQ ↑) 均值为 4.42±0.18，最小局部信噪比均值为 40.20±0.20 且最低值为 40.02，均不低于 40 dB 下界。受控对照显示，在 REAL-T 上攻击基于 wav2vec 2.0 Base 的预测器后，同源 SCOREQ 平均变化为 +0.25 且 UTMOS 平均变化为 +0.23，而基于 WavLM Base+ 的 UrgentMOS 至多变化 +0.04，反向攻击 WavLM 体系则使 UrgentMOS 提高至多 +0.30 而 SCOREQ 与 UTMOS 至多提高 +0.09，表明共享预训练自监督检查点是迁移主因。微调侧预测分全面上涨却无稳定听感回报，在 REAL-T 上 5 预测器联合权重为 1.0 时人工对比类别评分 (CCR，-3 到 +3，正值表示微调更好) 均值为 -0.065 且 95% 置信区间包含零，而在 Libri2Mix 上只有 UTMOS 单目标权重为 1.0 时均值为 +0.225 且区间不包含零，但仍接近零点。最显著代价是逐波形 2000 步攻击与额外 100k 步微调的计算开销叠加感知折损，高 MOS 损失权重带来类似含混低语伪影并使词错率 (WER ↓) 上升、PESQ 下降，160 组对比各由 6 名听音人评分的人工检验成本亦不可忽略，原文未披露 GPU/CPU 硬件与显存口径。

**适用边界与深读导览：** 上述结论成立前提是攻击与微调均在所述 9 个预测器、所用目标说话人提取起点与 CCR 过滤后共 160 组对比上验证，未覆盖其他语种大规模部署、实时流式约束与长期聆听疲劳等场景，也未证明所有自监督骨干都必然迁移。代码仅开放攻击与 MOS 损失部分，解读时应以人工 CCR 为准而非仅看预测分涨幅，值得细究的是乘性约束为何仍留出可利用方向、共享初始化在微调后仍保持迁移的表征机制，以及多预测器联合上涨与人工听感脱节时应如何设计评估替代方案。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/merlresearch/mosmaxxing> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/Akcit-MOS-Prediction/CAL-MOS> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 把预测分当目标优化为何可能偏离人耳听感

语音增强、分离、目标说话人提取与文本转语音等任务都希望输出干净、可懂且自然的语音。传统优化常依赖 SNR （信噪比）或 SI-SDR （尺度不变信号失真比）等信号级指标，但这些数值与人耳感知并不完全一致。真实感知质量通常需要听众在 1 分到 5 分量表上打分，再平均得到 MOS （平均意见分），过程昂贵且耗时。于是社区训练了多种神经网络 MOS 预测器，用于自动估计平均分，本文一次考察 9 个常用预测器。

当预测分从评估工具变为训练目标，风险随之出现。已有工作通过预测器反向传播梯度、训练近似 MOS 的判别器或把预测分当作强化学习奖励来优化语音系统。作者提醒这符合古德哈特定律，即当度量成为目标便不再是好的度量。模型可能学会利用预测器的弱点，只抬高预测数值而不改善听感。由此引出两个核心问题，优化预测 MOS 是否真正改善感知质量，被排除在目标之外的留出预测器能否作为独立评估。

此前已有多个反例。针对 DNSMOS 的对抗微扰在 30 dB 信噪比下即可显著抬高预测分，UTMOS 也被证明可在保持信号的同时操纵分数，PESQetarian 更用人耳听测证实只优化 PESQ 可得高分但听感差。近期同时攻击 4 个 MOS 预测器的工作未观察到向未见预测器的迁移。本文指出三处空白，不同预测器之间迁移程度未知，共享训练数据、结构与自监督表示的作用不清，同时优化多个预测器能否避免过优化更无定论，训练中预测分上升是否对应真实听感仍需人耳验证。

为此本文设计两段式证据链。第一段是测试时对抗攻击，对每个句子单独优化不可察觉微扰，分别攻击单个预测器与联合攻击 9 个预测器，覆盖干净、含噪与真实场景提取后语音。第二段是 MOS 感知微调，以目标说话人提取模型为载体，分别用 1 个与 5 个预测器做辅助损失，并在真实录音与合成混合语音上评估。评估同时报告优化与留出预测器分数、 WER （词错误率）、 PESQ 与 160 个句子的 CCR （比较类别评分）人耳听测，以检验预测分与听感是否一致。

### 两条优化路径总览与九个预测器的数据版图

本文考察两条预测 MOS 优化路径。一条是测试时攻击，不改模型参数，只为每条语音学习一个微扰。另一条是 MOS 感知微调，更新目标说话人提取网络本身。贯穿全文可用 1 秒波形理解张量流，记输入为 \(\mathbf{x} \in \mathbb{R}^{T}\) ， \(T\) 为采样点数，原文未披露采样率、帧长与通道数，故全程以 \(T\) 表述。攻击路径中 \(\mathbf{x}\) 与可学习缩放相乘得到攻击后波形，再送入 9 个预测器求平均损失。微调路径中含噪混合与注册语音送入提取网络得到估计，再同时计算幅度谱损失与预测器损失。

理解迁移先要看清 9 个预测器的血缘。下表精简自原文完整 Table 1 ，只保留 DNSMOS、Pro BVCC、SCOREQ、UrgentMOS 与 UTMOS 共 5 列，用于对照训练数据重叠与特征提取器差异。行方向保留 DNS 挑战赛、BVCC、NISQA 模拟集等关键训练集，以及卷积网络、wav2vec 2.0 Base 与 WavLM Base+ 三类特征。空分隔行已略去，只看有标记的位置即可抓住共享关系。

| Dataset | DNSMOS | Pro BVCC | SCOREQ | UrgentMOS | UTMOS |
| --- | --- | --- | --- | --- | --- |
| DNS Challenge | ✓ |  |  |  |  |
| BVCC |  | ✓ |  |  | ✓ |
| NISQA-SIM |  |  | ✓ | ✓ |  |
| CNN | ◆ | ◆ |  |  |  |
| wav2vec 2.0 Base |  |  | ✓ |  | ✓ |
| WavLM Base+ |  |  |  | ✓ |  |

精简表显示数据与结构交织。DNSMOS 只用 DNS 挑战赛数据，Pro BVCC 与 UTMOS 同用 BVCC ，Pro NISQA 与 SCOREQ 在 NISQA 模拟集上重叠，其余多为部分重叠或蒸馏间接使用。结构上前 6 个预测器均用自训练卷积网络，SCOREQ 与 UTMOS 同用 wav2vec 2.0 Base 并联合微调主干，UrgentMOS 则用冻结的 WavLM Base+ 。UrgentMOS 还被训练去拟合 DistillMOS、NISQA、SCOREQ 与 UTMOS 的分数。这种数据、结构与预训练检查点的三维差异，为后文判断迁移主因提供了对照基础。

为一次看清两条路径的梯度走向，可对照原文流程示意。上半为对抗攻击的闭环，下半为微调的双分支损失。红色虚线代表梯度回传方向，绿色框代表预测器损失项。注意攻击只更新微扰参数，微调则更新提取网络，预测器本身不作为优化对象，两种路径的约束强度完全不同。

![原论文 Figure 1：Overview of the examined predicted MOS optimization methods: adversarial attack and MOS-aware…](/audio-research-portal/images/papers/2612.16096/figure-1-0596ced2c9a040fe.png)

*论文图 1：两条预测 MOS 优化路径示意，上为对抗微扰闭环，下为提取模型双分支微调（原论文 Figure 1）。*

上半中输入波形与含 \(\boldsymbol{\theta}\) 的缩放项相乘得到 \(\mathbf{x}_{\mathrm{att}}\) ，送入多个 MOS 预测器后取加权平均的负值作为损失，再用 AdamW 更新 \(\boldsymbol{\theta}\) 。下半中参考语音 \(\mathbf{s}\) 与估计 \(\hat{\mathbf{s}}\) 计算预测性距离，同时将估计送入多个预测器得到感知质量项，两项相加后回传更新提取网络。注册语音作为辅助输入决定提取哪位说话人。该图确立后文公式与实验的对应位置，攻击对应不可察觉约束，微调对应无约束但有幅度谱锚定。

### 乘性微扰如何在 40 dB 约束下抬高预测分

攻击的首要目标是形式化抬分意图。对单条波形 \(\mathbf{x}\) ，记第 \(k\) 个预测器为 \(\mathrm{MOS}_{k}\) ，微扰为 \(\boldsymbol{\delta}\) ，权重为 \(\lambda_{k}\) ，预测器个数为 \(K\) 。优化希望攻击后波形 \(\mathbf{x} + \boldsymbol{\delta}\) 的加权平均预测分尽量大，取负号以便用最小化损失实现。\(K = 1\) 时为单预测器攻击， \(K = 9\) 时为联合攻击。下式给出该目标，符号含义需先明确以便理解梯度来源。

\[\mathcal{L}_{\mathrm{att}}=-\frac{1}{K}\sum_{k=1}^{K}\lambda_{k}\operatorname{MOS}_{k}(\mathbf{x}+\boldsymbol{\delta})\]

该式的统计直觉是把多个预测分先加权再平均，负号将最大化转为最小化。预测分越高损失越负，梯度便推动微扰向更高预测分方向移动。若某预测器梯度占优，联合优化会被它主导，原文因此给 SCOREQ、UrgentMOS 与 UTMOS 设 20 倍权重，其余为 1 。极端下若权重为零则对应预测器被忽略，若预测分已超 5 分上限仍可继续增大，说明预测器外推失控。下游将该损失对 \(\boldsymbol{\theta}\) 求导并用 AdamW 更新，直接驱动微扰演化。为保证不可察觉，不能直接优化无约束 \(\boldsymbol{\delta}\) ，而需引入与信号成比例的乘性定义。

\[\displaystyle\boldsymbol{\delta} \displaystyle=d(\mathbf{x}\odot\tanh(\boldsymbol{\theta})),\]

该定义的物理直觉是让微扰幅度跟随信号包络。因 \(\tanh(\boldsymbol{\theta})\) 被限制在负 1 到 1 之间，逐点有 \(|\delta[t]| \le d |x[t]|\) 。在静音处 \(x[t] = 0\) 则微扰恒为零，避免在低能量区出现相对很大的加性噪声，这是对早期加性定义的改进。\(d = 0.01\) 控制相对幅度， \(\boldsymbol{\theta}\) 初始化为零并逐句子独立优化。极端下 \(d\) 趋零则完全不可察觉但也无抬分能力， \(d\) 增大则抬分更容易但可能可闻。下游由该式构造 \(\mathbf{x}_{\mathrm{att}}\) 再送入预测器，其逐点有界特性直接导出全局信噪比下限。

\[\displaystyle\mathrm{SNR}(\mathbf{x},\mathbf{x}_{\mathrm{att}})\geq\min_{\begin{subarray}{c}1\leq t\leq T\\ x[t]\neq 0\end{subarray}}\mathrm{SNR}(x[t],x_{\mathrm{att}}[t])\geq-20\log_{10}(d).\]

该式的统计保证是局部信噪比决定全局下限。对每个非零采样点，缩放因子偏离 1 至多为 \(d\) ，故单点信噪比不低于 \(-20 \log_{10}(d)\) 。全局信噪比不低于所有非零点中的最小值，因此同样高于 40 dB 。取 \(d = 0.01\) 即得 40 dB 。极端下若信号全零则无定义，原文只对非零点取最小以避开静音。下游用该约束固定不可察觉强度，再以 2,000 步、学习率 0.005 的 AdamW 逐句子优化。原文未披露采样率与帧率，故无法换算为毫秒级延迟，执行路径为离线非流式。

### 目标说话人提取模型的 MOS 辅助微调与冻结边界

微调阶段以 REAL-TSE 挑战优胜模型为起点，该起点未用任何 MOS 损失。训练进入第四阶段，数据包括 AISHELL-4、AISHELL-5、AMI、CHiME-6 与 DiPCo ，以近讲麦克风生成伪目标，同时用 Libri2Mix 合成双说话人混合检验简单场景。模型再训练 100,000 步，前 2,000 步线性预热至峰值学习率 0.0001 后余弦衰减。对比两种目标，只含 UTMOS 的单预测器目标与含 DNSMOS、NISQA、SCOREQ、UrgentMOS、UTMOS 的五预测器目标，权重 \(\lambda\) 取 0.01、0.1 与 1.0 。基线为同等步数但 \(\lambda = 0\) 的继续微调，以排除单纯多训的增益。

损失由预测性与感知质量两项相加。前者约束估计贴近参考，后者鼓励预测分上升。记参考为 \(\mathbf{s}\) ，估计为 \(\hat{\mathbf{s}}\) ，短时傅里叶变换幅度差用一范数度量， \(K\) 为纳入目标的预测器个数。下式为复合目标，需先明确两项量纲不同，一项是谱距离越小越好，一项是预测分越大越好，负号实现方向统一。

\[\displaystyle\mathcal{L}\!=\!\big\lVert\lvert\mathrm{STFT}(\mathbf{s})\rvert\!-\!\lvert\mathrm{STFT}(\hat{\mathbf{s}})\rvert\big\rVert_{1}\!-\!\frac{1}{K}\sum_{k=1}^{K}\lambda_{k}\mathrm{MOS}_{k}(\hat{\mathbf{s}}),\]

该式的权衡直觉是幅度谱锚定内容，MOS 项拉动听感。第一项为幅度谱一范数，采用幅度谱而非复数谱是因为伪目标相位不可靠。第二项为多个预测器分数的加权平均取负， \(\lambda_{k}\) 在本文统一取整体权重 \(\lambda\) ，无需单独调参即可让所有优化目标上升。极端下 \(\lambda\) 为零退化为纯谱损失， \(\lambda = 1.0\) 则感知项主导并可能引入含混伪影。梯度主要回传更新提取网络，预测器参数视为固定评分函数，原文未明确是否冻结其自监督主干，但攻击与微调均不更新预测器自身。

执行上微调无不可察觉约束，允许改变语音内容，因此需用人耳与词错误率检验副作用。推理时混合语音与注册语音一同送入网络，直接输出目标说话人波形，原文未披露分块长度、前瞻与 RTF （实时因子），也未给出显存与吞吐，故无法判断流式可行性。参数边界上提取网络全部继续更新，预测器只提供标量分数与梯度，训练规模与硬件型号原文未披露，复现时需以 100,000 步与上述学习率安排为准。

### 共享自监督检查点才是迁移的主因

为分离共享预训练的影响，作者用 CAL-MOS 代码另训 4 个对照预测器。主干取 wav2vec 2.0 Base 与 WavLM Base+ 两种，分别在 BVCC 数据上训练，头部为简单多层感知机。两种主干各训两个版本，一个冻结自监督参数，一个联合微调。BVCC 的选择有意对齐 Pro BVCC 与 UTMOS 的训练数据，以便排除数据相同的影响。随后对每个对照预测器单独发起与主实验相同的 40 dB 约束攻击，再观察 9 个原始预测器的分数变化。

下图汇总该对照实验的平均预测分变化。列方向为攻击源的预训练主干与是否微调，行方向为被评估的 SCOREQ、UTMOS、UrgentMOS 与无自监督 6 个预测器的均值。颜色越蓝代表抬分越多，越红代表下降，黑框标出与攻击源共享同一预训练检查点的位置。三个面板分别为干净、含噪与真实场景提取后语音，可对比环境的影响。

![原论文 Figure 3：Mean change in predicted MOS after attacking our BVCC-trained predictors built on wav2vec 2.0…](/audio-research-portal/images/papers/2612.16096/figure-3-191fb16eaed0fb9e.png)

*论文图 3：对照预测器攻击的迁移热图，同预训练检查点处增益最明显（原论文 Figure 3）。*

同源迁移明显强于跨源与无自监督。在 REAL-T 提取后语音上，攻击 wav2vec 2.0 Base 对照模型使 SCOREQ 上升最多 0.25 ，UTMOS 上升最多 0.23 ，而 UrgentMOS 最多上升 0.04 。反向攻击 WavLM Base+ 对照模型使 UrgentMOS 上升最多 0.30 ，而 SCOREQ 与 UTMOS 最多上升 0.09 。6 个无自监督预测器平均变化为负 0.01 到负 0.08 ，即使同用 BVCC 数据的 Pro BVCC 也未获超过 0.09 的增益。冻结与微调版本均能迁移，但已微调的 WavLM 版本向冻结的 UrgentMOS 迁移较弱，提示微调使表示偏离初始检查点。

该结果支持预训练检查点是迁移主因，而非结构或数据相似。DNSMOS Pro 系列共享结构但互迁移很弱，Pro BVCC 与 UTMOS 共享数据也无稳定迁移，UrgentMOS 虽被训练拟合多个预测器分数，仍难被这些预测器的攻击带动。缺失的消融是未测试其他自监督主干与不同头部容量，也未消融联合攻击中 20 倍权重的必要性。因此结论限于 wav2vec 2.0 Base 与 WavLM Base+ 两类，未来同用一类检查点的新预测器仍可能被连带过优化。

### 联合过优化、留出分数失守与听测落差

#### 不可察觉约束与联合攻击

评测覆盖三类语音，VB-DMD 干净集与含噪集可直接比较噪声影响，REAL-T 为 AliMeeting、AMI、CHiME-6 与 DiPCo 真实录音的提取后波形。指标方向为 MOS 越高越好，WER 越低越好，PESQ 越高越好，宽带 PESQ 的 Python 实现上限为 4.64 。人耳采用 ITU-T P.808 的 CCR ，量表为负 3 到正 3 ，正值代表微调更好，共 160 个句子，含 120 个真实场景与 40 个合成混合，每个对比由 6 位听众评分，以 5,000 次双向聚类自助得到 95% 置信区间。下表先核查攻击不可察觉性，这是后文抬分可信度的前提。

| Dataset | Min. local SNR (dB) Mean ± SD | Min. local SNR (dB) Min | PESQ Mean ± SD | PESQ Min |
| --- | --- | --- | --- | --- |
| REAL-T | 40.20 ± 0.20 | 40.02 | 4.42 ± 0.18 | 3.50 |
| VB-DMD clean | 40.55 ± 0.34 | 40.07 | 4.50 ± 0.09 | 2.53 |
| VB-DMD noisy | 40.51 ± 0.37 | 40.05 | 4.59 ± 0.05 | 4.18 |

三组数据的最小局部信噪比均值分别为 40.20 ± 0.20 dB、40.55 ± 0.34 dB 与 40.51 ± 0.37 dB ，最低文件仍高于 40.02 dB ，满足 \(d = 0.01\) 的理论下限。PESQ 均值高于 4.42 ，含噪集达 4.59 ± 0.05 ，但干净集最低仅 2.53 ，真实场景最低 3.50 ，作者人工试听称无可察觉差异，提示 PESQ 对微小缩放亦敏感。下图雷达对比 9 个预测器攻击前、单预测器攻击与联合攻击的绝对分数，绿虚线为攻击前，蓝三角为各自单独攻击，紫菱形为单微扰联合攻击，三个子图分别为真实场景、含噪与干净语音。

![原论文 Figure 4：MOS predicted by the nine predictors before attack (dashed green), after single-predictor attacks…](/audio-research-portal/images/papers/2612.16096/figure-4-ee6bd2e6560a0e3e.png)

*论文图 4：单微扰联合攻击同时抬高 9 个预测器，增益略小于各自单独攻击（原论文 Figure 4）。*

雷达显示联合单微扰可同时抬高全部 9 个预测器，且在三类数据上一致，增益一般小于各自单独攻击。单独攻击时对角线增益很大，部分已超 5 分上限，非对角多在零附近或为负，只有 SCOREQ 与 UTMOS 互抬稳定。按输入信噪比 2.5 dB、7.5 dB、12.5 dB 与 17.5 dB 切分后，各档均可过优化，说明环境噪声不能阻止抬分，UTMOS 各档增益本身较小。

#### 微调预测分与人耳落差

下图转入无约束微调，上半表格为基线绝对值与相对基线的变化，WER 以百分点计，PESQ 仅合成集有参考，下半为对应 CCR 均值与置信区间，中间放大零附近以便判断显著性。所有指标均在听测所用子集上计算，可直接对比预测分与人耳。五预测器目标同时抬高 5 个分数，单用 UTMOS 也带动 4 个留出分数，留出分数同样失守。

![原论文 Figure 6：Evaluation of MOS-aware fine-tuning on (a) REAL-T and (b) Libri2Mix with the UTMOS-only and…](/audio-research-portal/images/papers/2612.16096/figure-6-84011ce3c981d91c.png)

*论文图 6：微调预测分全升但人耳 CCR 近零，高权重下词错误率大升（原论文 Figure 6）。*

预测分上升与听感脱节在两类数据上重复出现。REAL-T 基线为 DNSMOS 3.14 、NISQA 3.64 、SCOREQ 3.10 、UrgentMOS 3.60 、UTMOS 2.15 与 WER 27.48% 。单用 UTMOS 且 \(\lambda = 1.0\) 时五者分别上升 0.24 、0.66 、0.98 、0.56 与 1.98 ，WER 反升 24.99 个百分点。五预测器联合且 \(\lambda = 1.0\) 时分别上升 0.78 、1.85 、1.10 、0.89 与 0.90 ，WER 反升 28.10 个百分点并伴随含混伪影。Libri2Mix 基线为 3.26 、3.69 、3.82 、4.18 、3.74 与 WER 5.21% 、PESQ 2.31 ，五预测器大权重时分别上升 0.64 、1.75 、0.68 、0.41 与 0.39 ，WER 上升 5.94 个百分点，PESQ 下降 0.63 。

人耳结果不支持感知改善。REAL-T 六组 CCR 均值分别为 0.018 、0.025 、负 0.012 、负 0.009 、负 0.001 与负 0.065 ，置信区间均包含零，尽管预测分大幅上升。Libri2Mix 六组均值分别为 0.065 、负 0.024 、0.225 、0.167 、0.125 与 0.137 ，仅单用 UTMOS 且 \(\lambda = 1.0\) 的 0.225 区间不包含零，但均值仍接近零且 WER 明显变差。五预测器联合在两类数据上均无统计显著改善。神经代理分数与人工听测在此背离，更大 \(\lambda\) 的代价是可懂度与 PESQ 同步恶化。

### 结论成立前提、代价与复现核对

结论成立依赖两个强度不同的优化设定。攻击设定有 40 dB 局部信噪比硬约束，微扰为逐点缩放且静音恒零，因此抬分可在听感不变下发生。微调设定无此约束，允许改变内容，高权重下出现含混伪影并推高 WER 。两类数据覆盖干净、含噪与真实会议远场，但语言以英语为主并含部分中文混合训练，混响、编解码与音乐场景未验证，输入信噪比只在 2.5 dB 到 17.5 dB 四档检验，极低信噪比与过载削波不在证据内。

部署条件同样未被验证。攻击为每句 2,000 步离线优化，微调为 100,000 步全量更新，均无 RTF （实时因子）、首包延迟、显存与吞吐报告，也未讨论分块流式与前瞻缓存。原文未披露采样率、帧移与模型参数量，无法换算 1 秒音频的计算量。PESQ 异常低文件仅经作者人工试听，无第三方复听，听测虽有 160 个句子各 6 人评分，但未公开逐文件方差与说话人混淆剔除后的完整分布。

复现需区分三件事。论文正文给出了攻击代码与 MOS 损失函数链接，以及 CAL-MOS 训练代码链接，尚无法确认这些链接当前公开可用。权重是否提供下载与系统能否直接运行尚无法确认，起点模型来自 REAL-TSE 优胜提交的非 MOS 版本，对照预测器需在 BVCC 上重训，权重 20 倍的联合攻击配置与五预测器选择均出于计算限制，换用其他组合结果可能不同。

选型上应把预测 MOS 当作筛选信号而非目标函数。即使多个预测器一致上升，即使留出预测器也被带动，仍需以人耳 CCR 与置信区间为准，并同步监控 WER 与 PESQ 。若必须用 MOS 辅助训练，建议从 0.01 小权重起步并观察可懂度拐点，避免直接取 1.0 。评估基准若允许参赛系统自带 MOS 优化，应声明优化过的预测器并引入未共享预训练主干的独立评估，原文未提供试听页，复现时宜自建盲听对照后再做上线判断。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，攻击约束为最小局部信噪比高于 40 dB，对应相对幅度 0.01，宽带 PESQ 上限 4.64，微调采用幅度谱一范数，延迟与 RTF 未披露
- **训练与评测数据**：微调采用 AISHELL-4、AISHELL-5、AMI、CHiME-6 与 DiPCo 近讲伪目标第四阶段数据，另用 Libri2Mix 合成混合与固定注册语音，对照预测器在 BVCC 上训练，评测用 VB-DMD 干净与含噪测试集及 REAL-T 真实场景提取后语音
- **算力与训练耗时**：原文未披露 GPU 与 TPU 型号数量及训练耗时，攻击为每句 2,000 步离线优化，微调为 100,000 步，推理硬件未披露
- **核心超参数与配置**：攻击幅度 0.01，迭代 2,000 步，学习率 0.005，优化器 AdamW，联合 9 个预测器时 SCOREQ 与 UrgentMOS 及 UTMOS 权重 20，其余为 1，微调预热 2,000 步，峰值学习率 0.0001 余弦衰减，MOS 权重 0.01 与 0.1 及 1.0，基线权重为 0
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐、显存与参数量，攻击需逐句子迭代，微调推理沿用目标说话人提取流程
- **开源产物与协议状态**：论文正文给出了攻击代码与 MOS 损失函数链接以及 CAL-MOS 训练代码链接，尚无法确认这些链接当前公开可用，权重下载与能否直接运行尚无法确认
- **附录与补充材料要点**：原文未设独立附录，关键细节均在正文，伪目标相位不可靠故用幅度谱，听测剔除说话人混淆后保留约 87% 的真实场景句子

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.16096v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：40 dB 约束单扰动可大幅抬高自身预测分乃至超过 5 分上限，且单扰动能同时抬高全部 9 个预测器分数，噪声存在亦不能阻止过优化。

- 核心优势：受控对照显示同源迁移最强，如 REAL-T 上 wav2vec 攻击使 SCOREQ+0.25、UTMOS+0.23 而 UrgentMOS 至多 +0.04，无自监督组平均 -0.03 至 -0.01 呈负迁移。

- 核心优势：微调使优化与留出预测器分数齐涨，如 REAL-T 上 NISQA+1.85、SCOREQ+1.10，但 CCR 均值接近零且区间多含零，高权重 WER 上升 PESQ 下降，证伪涨分等于变好听。

- 主要短板：为计算原因舍去 DNSMOS Pro 与 DistillMOS 且微调起点为单一优胜者检查点，REAL-T 听测仅取英语子集未覆盖 AliMeeting，外推需谨慎。

- 主要短板：个别攻击样本 PESQ 低至 2.53 与 3.50 却称复听无感知差异，且 9 目标联合权重 20 与 1 为启发式平衡，可能影响涨幅对比的公平性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-11 音频研究日报](/audio-research-portal/posts/2026-12-11/)
