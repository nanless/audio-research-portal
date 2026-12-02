---
title: "CaDiS: Causal Diffusion Transformer for Streaming Speech Generation"
date: 2026-12-01
draft: false
tags: [文本到语音, 语音转换, 一致性模型与少步蒸馏, 实时处理]
categories: [论文速递]
description: "针对离线扩散语音因双向注意与多步采样难以流式化的问题，CaDiS 以块因果掩码、四步蒸馏与分布匹配精修统一文本转语音与语音转换，在保持离线质量的同时实现 286 ms 首包与零前视转换，但目标音色相似度仍落后于相似度最强的基线。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38447"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "因果扩散变换器如何实现低延迟流式语音生成"
paper_digest_original_title: "CaDiS: Causal Diffusion Transformer for Streaming Speech Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38447v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38447v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38447v1.pdf"
paper_digest_primary_task: "文本到语音"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.tts","label":"文本到语音"},{"facet":"task","id":"task.voice-conversion","label":"语音转换"},{"facet":"method","id":"method.consistency-distillation","label":"一致性模型与少步蒸馏"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "一致性模型与少步蒸馏"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对离线扩散语音因双向注意与多步采样难以流式化的问题，CaDiS 以块因果掩码、四步蒸馏与分布匹配精修统一文本转语音与语音转换，在保持离线质量的同时实现 286 ms 首包与零前视转换，但目标音色相似度仍落后于相似度最强的基线。"
paper_digest_reader_sections: [{"heading":"离线扩散语音为何难以直接流式播放","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CaDiS 用块因果扩散变换器统一两种流式任务","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三阶段适配如何分工解决因果与步数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"分布精修与两种条件的任务特定设计","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"短句与跨域评测显示可懂度与感知质量的权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"阶段、窗口与步数消融揭示质量与延迟来源","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Adobe Research","University of Rochester"],"name":"Baotong Tian"},{"affiliations":["Adobe Research"],"name":"Ke Chen"},{"affiliations":["Adobe Research"],"name":"Yunyun Wang"},{"affiliations":["Adobe Research"],"name":"Haonan Chen"},{"affiliations":["Adobe Research"],"name":"Zeyu Jin"}]
paper_digest_abstract_sha256: "96c0223e3376be0264555372ce98b2dc0eedb79758065e8d78b7f0a670636fcd"
paper_digest_sidecars: {"citation.bib":{"sha256":"d646581b36af7ed619d900d22350f7db7083f3c9e698f741cbffe687135c71d1","url":"/audio-research-portal/client/papers/2026-12-01/2611-38447/citation.bib"},"citation.json":{"sha256":"8c2864534fd88128a401e18a4d35c8afe3b02c888e9c59a5075529a46591b1f7","url":"/audio-research-portal/client/papers/2026-12-01/2611-38447/citation.json"},"citation.ris":{"sha256":"538ac1a5c96173e6e89e23e57c4254842a535000a5a90b8f9092aa1d63944d07","url":"/audio-research-portal/client/papers/2026-12-01/2611-38447/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2f9a7b5fa474d9428bfca2a66d0a8af86bc86e5b46321d7e6f7325dac5d608a6","url":"/audio-research-portal/client/papers/2026-12-01/2611-38447/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d97684ff1e76a4e699f92e5ac80afd8b2d0aaed98a9b031ed722530cf65d1ef0"
paper_digest_api_reader_plan_sha256: "a0d5ca60ff1902a0643342a8e8f47557b02cd1c11794f4abfb1b051b19cc6002"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6963be4e7d78a6fd8834fc434dd2432e7c46affc11f2b5605b77a2232a619311"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "35d5d9f02b16840ae4fb2acf04945171fa7242bb06c9812cbbf83287b68c952e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b4d22bc47c2ce7c79e8a130652ea6796c024b3923184a04f9255e01b9f0776c1"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c792e315ebafe0804c634d2e1752a0636ff681006f78ae3a165f13f51a6612b1"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 因果扩散变换器如何实现低延迟流式语音生成

> 英文题目：*[CaDiS: Causal Diffusion Transformer for Streaming Speech Generation](https://arxiv.org/abs/2611.38447v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音合成](/audio-research-portal/papers/?concept=task.speech-synthesis) → [文本到语音](/audio-research-portal/papers/?concept=task.tts)；[语音转换](/audio-research-portal/papers/?concept=task.voice-conversion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [一致性模型与少步蒸馏](/audio-research-portal/papers/?concept=method.consistency-distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.6/10 | 技术严谨 6.7/10 | 实验充分 8.1/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.2/10 | 工程/实践 6.3/10


## 👥 作者与机构

- Baotong Tian：Adobe Research；University of Rochester
- Ke Chen：Adobe Research
- Yunyun Wang：Adobe Research
- Haonan Chen：Adobe Research
- Zeyu Jin：Adobe Research

## 📌 核心摘要

**问题与瓶颈：** 流式文本到语音以完整句子文本为输入，流式语音转换以连续源语音内容加目标说话人参考为输入，两者均需输出 48 kHz 音频并边生成边播放。离线扩散与流匹配模型依赖双向注意力，需看到整句声学上下文，且需数十步迭代去噪，因而首包延迟高而无法增量生成。现有流式系统多用自回归模型预测离散声学词元，再用扩散只做局部声学细化，未直接利用连续隐变量的保真优势。根本困难在于因果性要求每块仅依赖历史语音，少步化要求降至个位数函数求值次数，长时稳定性要求在开放流中维持对齐与音色，其中文本到语音为文本与语音异步对齐，语音转换为帧同步跟随与有界上下文下的身份保持。

**核心思路与方法架构：** 本文保留扩散 Transformer（Diffusion Transformer）为生成核心，将架构因果化与加速解耦为三阶段配方以直击上述根因。以 1 s 语音为例，DAC-VAE 将 48 kHz 波形编码为 40 帧 40 Hz 连续隐变量，文本经 564M mT5 编码后经交叉注意力注入声学隐变量，说话人参考编码为隐变量并前置且不计入损失。模型先以块因果掩码微调实现仅依赖历史的自回归扩散适应，再将 32 步因果教师经因果一致性蒸馏压缩为 4 步因果学生，最后在学生自回归历史下用分布匹配精炼恢复离线教师质量；文本到语音保留归一化位置编码并用基于参考语速启发估计总时长，语音转换则蒸馏原生 40 Hz 块因果内容向量编码器，并用长参考加短滚动历史的参考锚定位置重编码维持身份，推理时文本到语音按句重置而语音转换以 400 ms 块与 1 s 历史连续循环。

**关键实验与核心代价：** 在 Seed-TTS-eval 英文文本到语音基准的人工评测中，CaDiS 的自然度平均意见分（NMOS，越高越好 ↑）为 3.99，高于流式最强可比基线 Qwen3-TTS 的 3.91，质量平均意见分（QMOS，越高越好 ↑）为 4.17，与离线教师持平。在同一基准的英文语音转换客观评测中，CaDiS 的词错率（WER，越低越好 ↓）为 3.09，低于流式最强可比基线 X-VC 的 3.41。主导收益来自第三阶段分布匹配在不增加推理成本下将第二阶段一致性蒸馏的下降拉回。效率在空闲 A100 GPU 上实测，文本到语音首包延迟为 286 ms 且实时率（RTF，越低越好 ↓）为 0.31，语音转换首包延迟为 575 ms 且实时率为 0.26，最显著代价是语音转换首包延迟高于对比基线且说话人相似度未居首。

**适用边界与深读导览：** 结论成立前提是文本到语音在合成前可获得完整句子文本并按句重置，语音转换使用约 10 s 参考与 1 s 滚动历史及 400 ms 块测量，主要验证为英文与普通话短句及富有表现力的动漫语音，开放长流、无界历史、增量文本输入与 100 ms 小块持续实时转换不在成立范围内。需深究块因果掩码与三阶段损失形式可查阅方法中训练流程，需核对位置编码、内容向量速率、参考锚定窗口与步数预算的作用可查阅实验中消融与附录表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://cadis.pages.dev> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/wenet-e2e/wespeaker/blob/master/docs/pretrained.md> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离线扩散语音为何难以直接流式播放

近年来，基于连续隐变量的扩散与流匹配模型在语音生成中取得高保真进展。与基于离散音频词元的自回归生成器不同，这类模型直接建模连续声学表示，避免了向量量化压缩带来的信息损失，并通过多步迭代精修获得较强的自然度、可懂度与表现力。然而，这种优势依赖双向注意力与多步去噪，生成必须看到完整声学上下文，且每段音频都要经历数十步迭代，因而无法在播放的同时逐块产生语音。

论文把流式化拆成 3 个相互牵连的难题。第一是因果性，每块只能依赖过去语音，不能偷看未来声学上下文。第二是采样效率，必须把数十步去噪压缩到几步，否则首包延迟与实时率无法达标。第三是长时稳定性，连续生成数十秒甚至上百秒时不能出现可懂度下降或音色漂移。文本转语音与语音转换的条件结构不同，前者文本与语音异步对齐，需要在块间保持全局对应，后者源内容与输出帧同步到达，需要在有界上下文中维持韵律连续与目标音色。

为形式化流式目标，作者把干净音频隐序列记为分块结构，并区分目标说话人参考与任务相关内容输入。离线教师对整句联合建模，而流式模型要求把联合分布写成按块相乘的因果条件连乘，每块只允许看到所选历史与当前可用内容。对文本转语音，当前内容是整句文本，生成前已完整可得。对语音转换，当前内容是与该块对齐的源内容特征，随流到达。下式给出这种块因果分解，为后文三阶段适配提供统一学习目标。

\[q_{\theta}(\mathbf{z}\mid\mathbf{r},\mathbf{u})=\prod_{k=1}^{K}q_{\theta}\left(\mathbf{z}^{(k)}\mid\mathbf{r},\mathcal{H}_{k},\mathbf{u}_{k}\right),\qquad\mathcal{H}_{k}=\mathcal{C}_{k}(\mathbf{z}^{(<k)}).\]

该式把整句隐序列的生成写成 \(K\) 个块条件的连乘，每块分布以说话人参考、所选历史与当前内容为条件。历史选择函数决定记忆范围，内容项决定任务可见信息，这种显式条件化是因果掩码与缓存设计的依据。若历史为空，各块独立生成会导致断裂与音色跳变。若历史无界，显存与延迟随流增长并违背流式约束。下游训练正是拟合这些块条件，推理时以上一块自产音频作为历史输入，误差会逐块累积，因而需要有界记忆与位置重锚机制抑制长时漂移。

### CaDiS 用块因果扩散变换器统一两种流式任务

与最近的流式基线相比，CaDiS 的实质增量在于保留扩散变换器作为生成核心，而非另起自回归词元主干。离线教师是约 800,000,000 参数量级的堆叠结构，操作在 48 kHz 单声道音频经冻结编码器得到的 40 Hz 连续隐变量上，文本侧用 564,000,000 参数的文本编码器做交叉注意力条件，转换侧用内容向量编码器做帧相加条件。改动集中在三处，把双向掩码换成块因果掩码，把 32 步去噪压缩到 4 步，并为两种任务分别保留全局位置先验与帧同步条件。原文未披露隐变量通道维度与压缩码率，连续隐变量无离散码本。

（教学例子）以 1 秒 48 kHz 输入为例，时域波形含 48,000 个采样点，经冻结编码器变为 40 帧隐变量，每帧对应 25 ms 音频。生成侧按 400 ms 分块，每块含 16 帧，历史窗口取 1 s 即 40 帧，目标说话人参考约 10 s 即约 400 帧并前置于缓存。文本转语音一路把整句文本经文本编码器变为词元序列，经交叉注意力注入每块。语音转换一路把源波形经因果内容编码器变为同为 40 Hz 的内容流，与隐变量逐帧相加。每块经 4 步去噪得到干净隐变量，再经分块声码器交叉淡化拼成波形。

为看清双分支条件如何汇入同一块因果主干，以及右侧三阶段如何从离线教师逐步得到流式学生，可先看架构总览。左侧区分异步文本条件经交叉注意力进入与同步语音条件经相加进入的不同位置，右侧展示掩码、步数与分布匹配的分工。理解该图有助于后文跟踪张量形状、帧率变化与条件汇合点，并明确冻结与更新的边界，箭头方向即为主路径。

[![原论文 Figure 1：The proposed CaDiS architecture and the three-stage recipe.](https://arxiv.org/html/2611.38447v1/fig1_overview_v4.png)](https://arxiv.org/html/2611.38447v1/fig1_overview_v4.png)

*论文图 1：双分支流式架构与三阶段适配流程：文本与语音条件汇入块因果扩散变换器（原论文 Figure 1）。*

左半显示目标音色经语音词元前置，文本词元经交叉注意力进入，帧对齐内容词元经相加进入，中央块因果扩散变换器逐块输出流式语音，当前块以红色高亮表示正在播放。右半自上而下为离线教师的双向注意力、自回归教师的过去可见而未来不可见、一致性学生的多步到少步压缩、分布匹配学生的教师与学生分布对齐。训练中声码器与文本编码器保持冻结，仅因果变换器与内容编码器参与更新。推理时文本侧按句重置状态，转换侧按 400 ms 循环推进，均无需未来声学上下文。

### 三阶段适配如何分工解决因果与步数

第一阶段解决结构差距，把双向掩码换成块因果掩码，并用教师强制微调让每块学会仅依赖过去语音。训练样本拼成参考、干净语音与含噪语音 3 段，当前块的含噪输入按离线教师继承的噪声表构造，干净历史作为条件可见，未来块被掩码阻断。由于掩码设计允许所有块并行计算，每块预测只用过去上下文，既保持与教师相同的 32 步采样成本，又为后续加速提供因果起点。该阶段在 32 张 A100 上训练 50,000 步，是流式能力的基础。

\[\left.\mathcal{L}_{\mathrm{AR}}(\phi)=\mathbb{E}_{k,t,\boldsymbol{\epsilon}}\!\left[\left\|\mathbf{v}_{\phi}(\mathbf{z}_{t}^{(k)},t\mid\mathbf{c}_{k})-\mathbf{v}_{t}^{*(k)}\right\|_{\mathbf{M}_{k}}^{2}\right]\;\middle|\;\begin{aligned} \mathbf{z}_{t}^{(k)}&=\alpha_{t}\mathbf{z}^{(k)}+\sigma_{t}\boldsymbol{\epsilon},\\ \mathbf{v}_{t}^{*(k)}&=\alpha_{t}\boldsymbol{\epsilon}-\sigma_{t}\mathbf{z}^{(k)},\\ \mathbf{c}_{k}&\triangleq(\mathbf{r},\mathcal{H}_{k},\mathbf{u}_{k}).\end{aligned}\right.\]

该目标回归条件流匹配的速度场，其中 \(t\) 为扩散时刻，噪声服从标准正态，网络预测含噪块的速度，监督为噪声与干净块的线性组合。掩码范数只在有效非填充位置平均，避免填充帧稀释梯度。条件项集中了参考、历史与当前内容，明确每块可见信息。若噪声水平趋于纯噪声，输入几乎不含信号，模型只能依赖条件先验。若趋于干净，目标退化为微小修正，误差经梯度更新块因果变换器参数。

第二阶段解决采样成本，把冻结的第一阶段教师蒸馏为 4 步因果学生。学生由教师初始化，对相邻噪声水平，教师先做一步确定性常微分方程去噪得到稍干净样本，学生在大噪声处的干净预测要与指数滑动平均目标在小噪声处的预测一致。2 分支共享同一教师强制因果上下文，仅当前块含噪，历史保持干净。这种在线因果一致性目标把去噪轨迹压缩到 4 个评估点，首包延迟与实时率随之下降，但质量会出现可测回退，需第三阶段补偿。

\[\left.\mathcal{L}_{\mathrm{CCD}}(\theta)=\mathbb{E}\!\left[\left\|F_{\theta}(\mathbf{z}^{(k)}_{t_{i}},t_{i}\mid\mathbf{c}_{k})-\operatorname{sg}\!\left[F_{\bar{\theta}}(\widetilde{\mathbf{z}}^{(k)}_{t_{i-1}},t_{i-1}\mid\mathbf{c}_{k})\right]\right\|_{\mathbf{M}_{k}}^{2}\right]\;\middle|\;\widetilde{\mathbf{z}}^{(k)}_{t_{i-1}}=\Psi_{\phi}^{t_{i}\rightarrow t_{i-1}}\!\left(\mathbf{z}^{(k)}_{t_{i}}\mid\mathbf{c}_{k}\right).\right.\]

该式比较学生在较大噪声 \(t_{i}\) 处的干净重构与目标网络在教师单步去噪后样本处的重构，停梯度阻止目标分支被更新，指数滑动平均提供稳定回归中心。掩码同样只计当前块有效位置，避免历史干扰步数蒸馏。若步数压到 1 步，一致性约束过强会导致自然度先于可懂度下降。保持 4 步则在质量与延迟间取得拐点。得到的 4 步学生直接作为第三阶段的起点，采样网格与推理部署共用同一均匀时间网格，保持训练与部署一致。

### 分布精修与两种条件的任务特定设计

第三阶段在学生自产历史的展开生成上做分布匹配精修，以恢复少步蒸馏损失的质量。学生按块自回归产生完整语句并加噪，冻结离线教师给出真实估计，另一由离线教师初始化并在学生样本上更新的辅助分数模型给出虚假估计。生成块收到直接梯度，缓存历史以截断方式固定为条件，不反传经过更早块，既匹配推理时所见历史，又避免跨块梯度爆炸。该阶段仅需 1,000 步，在 64 张 A100 上完成，推理仍为 4 步。

\[\mathbf{g}_{\mathrm{DMD}}=\frac{\widehat{\mathbf{z}}_{0,\mathrm{f}}(\widetilde{\mathbf{z}}_{t},t)-\widehat{\mathbf{z}}_{0,\mathrm{r}}(\widetilde{\mathbf{z}}_{t},t)}{\operatorname{mean}_{\mathbf{M}}\bigl|\widetilde{\mathbf{z}}_{0}-\widehat{\mathbf{z}}_{0,\mathrm{r}}\bigr|},\qquad\mathcal{L}_{\mathrm{DMD}}(\theta)=\frac{1}{2}\mathbb{E}\!\left[\left\|\widetilde{\mathbf{z}}_{0}-\operatorname{sg}\!\left[\widetilde{\mathbf{z}}_{0}-\mathbf{g}_{\mathrm{DMD}}\right]\right\|_{\mathbf{M}}^{2}\right].\]

该梯度为虚假估计与真实估计之差，再除以学生生成与真实估计的平均绝对偏差做归一化，损失把生成拉向停梯度的修正目标。分母防止幅度过大时梯度失稳，分子指明分布差异方向。若学生已接近教师，分子趋零而精修量小。若偏离大，梯度推动整句分布向教师靠拢。更新只作用于所选生成块，缓存历史保持截断，使模型在自身误差下学会纠偏，为长时流式提供稳定性。

文本转语音保留离线教师的归一化绝对位置编码，以维持文本与语音的全局单调对应。外部时长估计器并非独立神经网络，而是基于参考音频每国际音标词元的平均隐帧数，结合目标句词元数与标点和非语音事件修正得到。训练用真实时长做位置归一化，推理每句估计一次总帧数并分配每帧的相对位置。句边界处丢弃累积位置与历史并独立生成下句，解码重叠区做短时交叉淡化，从而减少目标音色误差的跨句累积。

语音转换需内容与隐变量同为 40 Hz 才能逐帧相加。做法是搬移预训练 50 Hz 内容编码器的卷积步幅，使相同权重直接输出 40 Hz，再去掉卷积与变换器的前视得到块因果结构，并蒸馏对齐双向教师经插值到 40 Hz 的表示。长时控制采用参考锚定位置重编码，保留长约 10 s 的说话人参考与最长 1 s 的滚动历史，键在旋转前缓存，位置图固定参考锚点并把保留历史重排到参考之后，超界丢弃最老帧，使缓存与位置跨度恒定。主配置用 400 ms 块、1 s 历史、4 步评估且无前视，与因果内容编码器组成全因果链路。

### 短句与跨域评测显示可懂度与感知质量的权衡

评测公平性先做交代。训练用内部与公开许可语音共 311,000 小时文本转语音三阶段与 179,000 小时转换第一阶段加各 110,000 小时后两阶段，确认与评测无重叠。短句基准为 Seed-TTS-eval 英语 1,088 个文本转语音样本与 1,086 对非平行转换样本，跨域基准为 Anim400K 的 1,000 个英语动画片段。客观侧用 Whisper-large-v3 得词错误率，WeSpeaker 得音色相似度，UTMOS 神经代理预测质量。主观侧用 1 到 5 分的自然度、质量、相似度及转换特有的节奏与表现，每任务 200 个性别均衡片段，延迟均在空闲 A100 测中位数并丢弃预热。

#### 短句语音的可懂度与主观质量

文本转语音的 Seed-TTS-eval 英语结果如下，主表同时列出离线参考与流式基线，便于判断流式化代价与相对位置。客观侧关注词错误率、音色相似度与神经代理质量，主观侧关注自然度、质量与相似度，所有延迟均在相同空闲硬件上测得。比较时需同时看离线教师上限与流式基线分布，避免单看绝对值误判，文本完整给出且计时包含前端与解码开销，下表给出完整对照。

| System | Stream | Objective WER ↓ | Objective SIMWeSp ↑ | Objective UTMOS ↑ | Subjective MOS NMOS ↑ | Subjective MOS QMOS ↑ | Subjective MOS SMOS ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Offline / Segment-level references |  |  |  |  |  |  |  |
| Ours — offline | ✗ | 1.75 | 0.816 | 4.29 | 3.90 | 4.17 | 3.85 |
| F5-TTS | ✗ | 1.91 | 0.815 | 4.15 | 3.78 | 4.01 | 3.79 |
| IndexTTS-2.5 | ✗ | 2.58 | 0.791 | 3.98 | 3.62 | 3.80 | 3.68 |
| S1-mini | ✗ | 1.72 | 0.697 | 4.37 | 3.65 | 4.15 | 3.34 |
| Streaming systems |  |  |  |  |  |  |  |
| Qwen3-TTS | ✓ | 1.57 | 0.769 | 4.43 | 3.91 | 4.09 | 3.69 |
| VoXtream2 | ✓ | 1.98 | 0.803 | 3.98 | 3.62 | 3.92 | 3.78 |
| CosyVoice3 | ✓ | 2.48 | 0.802 | 4.25 | 3.51 | 4.00 | 3.68 |
| Faster-IndexTTS-2 | ✓ | 2.41 | 0.813 | 3.95 | 3.75 | 3.82 | 3.80 |
| CaDiS (ours) | ✓ | 1.69 | 0.785 | 4.19 | 3.99 | 4.17 | 3.79 |

CaDiS 文本转语音词错误率为 1.69，相对离线教师的 1.75 略有改善，音色相似度从 0.816 降到 0.785，神经代理质量从 4.29 降到 4.19，主观自然度 3.99 与质量 4.17 为同组流式最高，相似度 3.79 仅次于 Faster-IndexTTS-2 的 3.80。客观上其词错误率为流式第二低，神经代理质量为第三高，说明可懂度与人评感知得到保持而音色相似度留有差距。

语音转换的同基准对比任务从异步文本变为帧同步内容，评价维度增加节奏与表现保持。主表同样区分离线参考与流式系统，客观指标与主观听测一一对应，便于观察可懂度、感知质量与音色相似度之间的权衡。所有系统均用相同说话人参考与响度归一化流程评分，下表列出完整数值对照。

| System | Objective WER↓ | Objective SIMWeSp↑ | Objective UTMOS↑ | Subjective MOS NMOS↑ | Subjective MOS QMOS↑ | Subjective MOS SMOS↑ | Subjective MOS Rhy↑ | Subjective MOS Exp↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Offline references |  |  |  |  |  |  |  |  |
| Ours — offline | 3.11 | 0.653 | 4.11 | 3.92 | 3.87 | 3.01 | 3.95 | 3.81 |
| Vevo | 3.09 | 0.756 | 3.96 | 3.96 | 3.95 | 3.67 | 3.95 | 3.71 |
| Streaming systems |  |  |  |  |  |  |  |  |
| Seed-VC | 5.85 | 0.675 | 3.67 | 3.32 | 2.99 | 2.90 | 3.65 | 3.43 |
| X-VC | 3.41 | 0.748 | 3.45 | 3.40 | 2.84 | 3.16 | 3.85 | 3.64 |
| MeanVC-2 | 6.20 | 0.632 | 3.79 | 3.58 | 3.26 | 2.37 | 3.73 | 3.52 |
| CaDiS | 3.09 | 0.670 | 3.90 | 3.79 | 3.73 | 3.10 | 4.00 | 3.82 |

语音转换上 CaDiS 的词错误率为 3.09，与离线教师持平并为流式最低，神经代理质量为 3.90 同样为流式最高，音色相似度为 0.670 低于 X-VC 的 0.748。主观侧自然度 3.79、质量 3.73、节奏 4.00 与表现 3.82 均为流式最高，相似度 3.10 仅次于 X-VC 的 3.16。这种组合揭示主要权衡，可懂度、感知质量与源韵律保持占优，目标音色相似度未居首。神经代理与人评在此一致指向质量优势。

#### 首包延迟与实时率权衡

效率方面先看文本转语音的首包延迟与实时率，全部在空闲 A100 上测得中位数并丢弃预热。文本完整给出且计时包含前端、时长估计、首块生成与波形解码，不含模型加载。首包反映算法缓冲加首块计算，实时率反映全长平均吞吐，小于 1 为实时，比较时需结合前视与块尺寸理解延迟来源，下表列出各流式系统的双指标对照。

| System | FPL (ms) ↓ | RTF ↓ |
| --- | --- | --- |
| Qwen3-TTS | 334 | 0.39 |
| VoXtream2 | 183 | 0.32 |
| CosyVoice3 | 923 | 0.34 |
| Faster-IndexTTS-2 | 553 | 0.30 |
| CaDiS | 286 | 0.31 |

CaDiS 文本转语音首包延迟为 286 ms，实时率为 0.31，优于 Qwen3-TTS 的 334 ms 与 0.39，也明显快于 CosyVoice3 的 923 ms。VoXtream2 首包更低为 183 ms 但实时率 0.32 略高，Faster-IndexTTS-2 实时率 0.30 略低但首包高达 553 ms，说明 CaDiS 处于双指标的均衡位置。

语音转换的效率需额外考虑前视窗口这一流式关键前提，前视越小对实时交互越友好，但往往推高首包计算。下表给出包含前视的对照，首包为算法缓冲加实测首块计算，实时率为全长平均吞吐，全部在相同空闲硬件上测得，便于在零前视约束下理解延迟与质量的交换。

| System | LA (ms) ↓ | FPL (ms) ↓ | RTF ↓ |
| --- | --- | --- | --- |
| Seed-VC | 20 | 466 | 0.58 |
| X-VC | 100 | 285 | 0.35 |
| MeanVC-2 | 40 | 211 | 0.20 |
| CaDiS | 0 | 575 | 0.26 |

语音转换上 CaDiS 以 0 ms 前视实现 575 ms 首包与 0.26 实时率，在零前视约束下保持次优实时率。MeanVC-2 首包 211 ms 与实时率 0.20 效率更强，但其词错误率高达 6.20 且主观质量明显落后，效率增益伴随质量代价。X-VC 需 100 ms 前视，首包 285 ms 更低但实时率 0.35 更高且质量低于 CaDiS。综合看，CaDiS 在零前视下提供可懂度与感知质量最优的效率组合，而非单项延迟最低。

### 阶段、窗口与步数消融揭示质量与延迟来源

#### 三阶段分工与采样预算

三阶段各自作用可用 Seed-TTS-eval 英语消融分离，离线教师作为质量上限参考，32 步自回归教师仅为内部质量点而非实时系统。该教师虽具块因果结构但仍需 32 步评估，速度慢于实时，仅用于衡量掩码本身代价。一致性学生与分布匹配学生均为 4 步流式结构，共享相同延迟与实时率，下表对比四者在可懂度、相似度与神经代理质量上的变化。

| Stage | Steps | TTS WER ↓ | TTS SIMWeSp ↑ | TTS UTMOS ↑ | VC WER ↓ | VC SIMWeSp ↑ | VC UTMOS ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Offline teacher (reference) | – | 1.75 | 0.816 | 4.29 | 3.11 | 0.653 | 4.11 |
| Stage 1: AR causal teacher | 32 | 1.73 | 0.807 | 4.14 | 3.20 | 0.660 | 3.88 |
| +Stage 2: consistency (CD) | 4 | 2.05 | 0.767 | 3.82 | 3.23 | 0.639 | 3.76 |
| +Stage 3: DMD (CaDiS) | 4 | 1.69 | 0.785 | 4.19 | 3.09 | 0.670 | 3.90 |

第一阶段引入块因果后差距较小，文本转语音词错误率从 1.75% 变为 1.73%，神经代理质量从 4.29 分降到 4.14 分，语音转换词错误率从 3.11% 变为 3.20%，说明掩码本身代价有限。第二阶段压到 4 步后回退明显，文本转语音词错误率升到 2.05%，神经代理质量跌到 3.82 分，语音转换词错误率为 3.23%，神经代理质量为 3.76 分。第三阶段分布匹配在无额外推理成本下把多数损失收回，文本转语音词错误率回到 1.69%，神经代理质量回到 4.19 分，语音转换回到 3.09% 与 3.90 分，相似度在转换上甚至超过教师。

#### 长时窗口与注意力机制

长时稳定性依赖参考锚定位置重编码，窗口长度同时改变位置行为与可用声学上下文，需用固定历史对照与注意力回收加以验证。主文用 20 条平均约 124 s 的拼接源测试目标音色随时间的漂移，并回收解码自注意力中分配给参考锚点的比例。下图对比不同滚动窗口下目标音色相似度与参考锚点注意力随生成时间的变化，为理解机制提供直接证据。

[![原论文 Figure 2：RAPR prevents speaker timbre drift in long-form streaming VC.](https://arxiv.org/html/2611.38447v1/fig2_rapr_v2.svg)](https://arxiv.org/html/2611.38447v1/fig2_rapr_v2.svg)

*论文图 2：不同历史窗口下目标音色相似度与参考锚点注意力的长时变化（原论文 Figure 2）。*

左图显示 0.5 s 与 1 s 窗口的目标说话人相似度在 120 s 内几乎水平，而 10 s 窗口缓慢下滑，无界历史则快速跌落，说明限制生成历史对保持音色至关重要。右图显示短窗口在解码自注意力中维持约 0.4 以上锚点占比，长窗口与无界的占比被累积历史稀释到 0.121 与 0.011，漂移排序与注意力排序一一对应。附录固定 1 s 历史的对照进一步表明，单调位置在长时下相似度从 0.619 跌到 0.125，而重锚保持在 0.699 到 0.696，证实位置重锚而非单纯历史长度起关键作用。部署取 1 s 窗口，因其长时稳定与 0.5 s 相当而短句词错误率更优。

除主消融外，附录报告 4 步为质量延迟拐点，1 步自然度下降更快，8 步词错误率回升且单块成本翻倍。推理块从 400 ms 缩到 100 ms 可把首包降到 272 ms 但实时率升到 1.10，失去持续实时能力。200 ms 设置提供中间操作点。保留归一化位置编码相对旋转位置加显式帧数条件在词错误率更低而后者神经代理质量略高，相似度接近。这些结果均来自原文完整 Table 22、Table 23 与 Table 16（本精简表未列出），说明默认 400 ms 与 4 步是在当前检查点下兼顾质量与效率的选择，而非普适最优。

### 假设边界、复现前提与选型建议

结论成立依赖若干明确前提。文本转语音评测假设整句文本在生成前完整可得，计时含前端、时长估计与声码器解码，不含模型加载与预热，不考察增量文本输入下的表现。语音转换主配置固定 400 ms 块、1 s 历史与 4 步评估，零前视成立但首包 575 ms 高于部分需前视的基线。客观神经代理质量为英语训练的神经代理，其中文数值仅供同系排序，主观听测才是自然度与质量的最终依据，不同相似度编码器对同一系统的排序并不完全一致。

长时结论主要来自 20 条平均约 124 s 的拼接源与普通话拼接集，开放域长对话与强混响、重口音等条件未充分验证。复现方面，原文给出三阶段初始化链、优化器与批量、采样网格与缓存配置等细节，评测脚本与基线权重来源明确，但未披露 CaDiS 自身代码、权重与完整 311,000 小时数据清单，系统不可直接运行。说话人相似度工具页与试听页为论文提及的第三方可达页面，不代表作者资源已公开，试听时可对照基线关注可懂度、伪影与音色保持，不应臆测未展示样本的听感。

选型上，若任务要求整句文本转语音且看重人评自然度与质量，保留全局位置先验的 4 步块因果方案是均衡选择，句重置可维持长时稳定。若任务为零前视语音转换且看重可懂度与源节奏表现，短滚动窗口加参考锚定是关键，1 s 窗口在当前数据下兼顾短句与长时。若首包必须低于 300 ms，可考虑 100 ms 或 200 ms 推理块，但需接受实时率上升与自然度回退，并重新验证长时漂移。相似度优先的场景仍需权衡更高目标相似度与更低感知质量之间的差异。

总体而言，CaDiS 证明预训练双向扩散变换器无需换用自回归主干即可实现流式生成，三阶段分别承担因果化、加速与质量恢复，任务特定设计分别处理异步对齐与同步连续性。长时实验进一步把音色漂移归因于参考锚点注意力被历史稀释，并用有界重锚加以抑制。未来工作需在更大规模对话级流式、更低首包预算与更严格的相似度约束下检验该框架的边界。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：48 kHz 单声道经冻结编码器得 40 Hz 连续隐变量，每帧对应 25 ms 音频；内容教师为 50 Hz 双向结构，部署为 40 Hz 因果结构；推理块 400 ms，滚动历史 1 s，参考约 10 s，无前视，实时率小于 1 为实时。
- **训练与评测数据**：训练用内部与公开许可语音，文本转语音三阶段共 311,000 小时，语音转换第一阶段 179,000 小时、后两阶段各 110,000 小时；评测用 Seed-TTS-eval 英语 1,088 个样本与 1,086 对样本、动画 1,000 片段及平均约 124 s 的 20 条长时源，确认训练与评测无重叠。
- **算力与训练耗时**：离线双向教师训练 500,000 步；因果教师在 32 张 A100 上训练 50,000 步，一致性学生在 32 张 A100 上训练 30,000 步，分布匹配学生在 64 张 A100 上训练 1,000 步；延迟与实时率在空闲 A100 上测中位数并丢弃预热。
- **核心超参数与配置**：优化器为 AdamW，权重衰减 0.01，动量参数为 0.9 与 0.999，辅助分数模型为 0 与 0.999；文本转语音全局批量 1,152，转换因果教师批量 256，一致性批量 128，分布匹配批量文本转语音 256、转换 64；推理固定 400 ms 块、1 s 历史与 4 步评估。
- **推理速度与部署开销**：文本转语音首包延迟 286 ms，实时率 0.31；语音转换前视 0 ms，首包延迟 575 ms，实时率 0.26；完整文本转语音系统约 1,500,000,000 参数，转换系统约 650,000,000 参数，均含冻结部件，声码器分块解码含交叉淡化。
- **开源产物与协议状态**：原文未披露 CaDiS 代码、权重与完整数据清单的公开地址，系统不可直接运行；评测脚本与基线权重来源明确；论文提及试听页与说话人相似度工具页为第三方可达链接，不代表作者资源已公开。
- **附录与补充材料要点**：附录给出普通话短句与长时漂移、动画域第二基准、位置编码对照、内容表示探针、窗口与步数及块尺寸扫描、主观听测界面与成对差异置信区间、采样网格与缓存配置，明确 4 步拐点、短窗口抑制漂移的注意力机制及相似度指标间排序分歧。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38447v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三阶段消融显示4步分布匹配在不增加推理成本下将一致性蒸馏退化拉回，TTS的WER回到1.69而VC的WER回到3.09。

- 核心优势：同一评分脚本下对比全部流式与离线基线并完成数百次Prolific人工听测与空闲A100首包延迟实时率实测。

- 核心优势：块因果微调加因果一致性蒸馏加分布匹配精炼形式完整，配合归一化位置与参考锚定重编码解决异步对齐与长流身份保持。

- 主要短板：流式语音转换首包延迟575ms为流式中最差且相似度0.670低于X-VC的0.748，100ms块实时率升至1.10无法持续实时。

- 主要短板：第二动漫基准AniSpeech上语音转换WER为5.30高于X-VC的4.92且相似度指标间排序矛盾，跨域全面最优不成立。

- 主要短板：文本到语音依赖完整句子按句重置而语音转换依赖1s有界历史，无界时参考锚注意力降至0.011伴随身份崩溃且增量文本未评测。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
