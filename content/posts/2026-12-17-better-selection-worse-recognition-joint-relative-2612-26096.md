---
title: "Better Selection, Worse Recognition? Joint Relative and Absolute Supervision for N-Best ASR Distillation"
date: 2026-12-17
draft: false
tags: [语音识别, 知识蒸馏, 模型评估]
categories: [论文速递]
description: "名单内 KL 蒸馏可提升候选选择却诱导长空白删除，对融合目标加入首选负对数似然奖励可把主学生两轮严重删除由 1,995 次降至 16 次并降低整库 CER，但第二名学生表明当候选名单普遍缺少好转录时，直接奖励会放大遗漏。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.26096"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "名单内蒸馏为何损害自由解码，以及相对与绝对监督如何并用"
paper_digest_original_title: "Better Selection, Worse Recognition? Joint Relative and Absolute Supervision for N-Best ASR Distillation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.26096v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.26096v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.26096v1.pdf"
paper_digest_version_manifest_sha256: "51c865fac277c9db5a0e2fc5be5b4c035f52a5a21c3fa0261cd3f9f1e83e8368"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "名单内 KL 蒸馏可提升候选选择却诱导长空白删除，对融合目标加入首选负对数似然奖励可把主学生两轮严重删除由 1,995 次降至 16 次并降低整库 CER，但第二名学生表明当候选名单普遍缺少好转录时，直接奖励会放大遗漏。"
paper_digest_reader_sections: [{"heading":"候选名单内选得更准，为何自由解码反而删掉半句话","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结候选、教师融合目标与学生分布的汇合流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"KL 只重分名单份额，绝对似然奖励才改变总分","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"同一学生上的梯度校准、损失权重与两轮配对训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"诊断样本和整库结果显示选择与自由解码会分叉","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"严重删除的跨轮复现、目标变体与编码器权重作用","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"候选名单覆盖不足时，直接目标奖励会放大既有遗漏","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["VoxNexus, Singapore"],"name":"Yuanzhong Zheng"},{"affiliations":["VoxNexus, Singapore"],"name":"An Zhu"},{"affiliations":["VoxNexus, Singapore"],"name":"Mingjie Chen"},{"affiliations":["VoxNexus, Singapore"],"name":"Youhai Jiang"}]
paper_digest_abstract_sha256: "061c2db7a437ebe771f178b2f63057f826f600312a2a384c1b8820444102dd05"
paper_digest_sidecars: {"citation.bib":{"sha256":"b33a74a77336c2d40ca22dbcd1ebf26204a448dfb66daf7eda43ce60a0fdefe0","url":"/audio-research-portal/client/papers/2026-12-17/2612-26096/citation.bib"},"citation.json":{"sha256":"ca73fd4e6960534c69b3c6ad25accb4d5958ab6c86dfbb107385a71e27059613","url":"/audio-research-portal/client/papers/2026-12-17/2612-26096/citation.json"},"citation.ris":{"sha256":"44d89364aa0be834c567f6261a9e556e82b3ddc5de38bdeb32bb9843f4108bb9","url":"/audio-research-portal/client/papers/2026-12-17/2612-26096/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"383606ddb012bcb8ddefa6e45624dba116c09a67ed15da19e181518c06a81621","url":"/audio-research-portal/client/papers/2026-12-17/2612-26096/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "51d1013a987b392e33c1355f208c88eaf3b8f27f9c200772e46f200ec49ca556"
paper_digest_api_reader_plan_sha256: "95f0479d9ef7fa644e9dac759654f75a8d17bd64be44cdbda75a8f183055c3ea"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7ade4a9dceb0c045f80ee43f0cf66bbe5947ff9966f888168bdee70c0268dbcc"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d02b40d06d52247a022d3716dc00ba437b1baea9a0d91be909dca910c8643d66"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7001cd1cdd6f2ae215cc81e2bdf0404f37c95a887a192afe97ab2c42190d6475"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d32fe3fbe003c9be3db813236f383df47f2bfa5dac0a8dcbf72376038cf6f431"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 名单内蒸馏为何损害自由解码，以及相对与绝对监督如何并用

> 英文题目：*[Better Selection, Worse Recognition? Joint Relative and Absolute Supervision for N-Best ASR Distillation](https://arxiv.org/abs/2612.26096v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.4/10** | 创新 7.2/10 | 技术严谨 8.3/10 | 实验充分 8.2/10 | 清晰度 7.2/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Yuanzhong Zheng：VoxNexus, Singapore
- An Zhu：VoxNexus, Singapore
- Mingjie Chen：VoxNexus, Singapore
- Youhai Jiang：VoxNexus, Singapore

## 📌 核心摘要

**问题与瓶颈：** 在自动语音识别（ASR）中，序列转导器可用空白符跳过声学帧，因此一个转写即使在 N-best（保留的 N 个候选）列表内排第一，自由解码时仍可能漏掉大部分内容。列表内 KL 散度（衡量候选概率分布差异）只约束候选间的相对概率；当全部候选分数共同平移时 KL 不变，目标转写的绝对似然仍可下降，而竞争候选下降更多即可让它获得更高份额。这形成了“列表内选择改善、自由解码反而删除加剧”的失效模式。

**核心思路与方法：** 方法以冻结序列转导器生成的候选列表为基础，列表至多含 16 个互异词序列。生成器分数按 0.75、教师 Qwen3-ASR-1.7B 分数按 0.25 在温度 1 下融合，取融合分布最大者为目标 \(y_q\)；学生分布 \(p_\theta\) 由自身长度归一化序列转导分数经 softmax 得到。训练目标在 KL 相对项之外加入目标分数的 Top-1 负对数似然（NLL）项，即 \(L_{\mathrm{aux}}=\mathrm{KL}(q\|p_\theta)-\gamma s_{i^\star}\)。该绝对项使梯度总和由 0 变为 \(-\gamma\)，直接约束 KL 看不见的共同平移，复用同一个学生分数且不增加前向计算，推理阶段也不改变解码流程。

**关键结果与代价：** 在 1,299 条诊断语音上，30% KL 配置把列表内选择字符错误率（CER，越低越好）从 6.18% 降到 6.05%（-0.123 pp，95% 置信区间 -0.241 至 -0.008），却把自由解码 CER 从 6.16% 升至 8.60%。严重删除事件在两轮运行的 Core-5 五个测试集上合计计数，30% KL 为 1,995 次，仅目标 Top-1 NLL 为 23 次，KL 加 Top-1 NLL 为 16 次。联合训练在完整 Core-5 上达到 6.68% CER，低于无蒸馏 No KD 的 7.02%；排除严重事件后，保留 KL 仍使两轮五个测试集的错误下降。在仅保留融合目标 Top-1 NLL 的基础上再加 KL 的配对比较中，Core-5 与 All-8 的 CER 分别变化 -0.057 pp（95% 区间 -0.081 至 -0.032）和 -0.046 pp（-0.072 至 -0.019），但诊断集上两种解码的区间都包含 0。这些结果说明，联合监督主要消除了删除风险，并在其变少后才显出保留 KL 的额外收益。

**适用边界与深读导览：** 上述收益成立的前提是候选列表覆盖较好且融合目标大致可信：在第二个公开学生（character-based Zipformer）的 259 条会议诊断语音上，列表 Oracle / 理论上限仅把 CER 从 7.56% 改善到 7.34%，联合训练却升至 10.13%；其中 58 条所有候选都差于无蒸馏 No KD 的语句贡献了 114 个净增错误中的 99 个，说明列表本身漏掉好转写时，目标似然监督会强化已有遗漏，继续强化目标项不能替代提升列表覆盖。因此强化目标监督前应逐句核查各领域列表覆盖，若列表普遍缺失正确词，应先改善生成器。现有证据基于中文为主的数据、72M 非因果 Zipformer、冻结 Qwen3-ASR-1.7B 教师与两个随机种子；第二个学生只在 S1 检验，其他语言、其他模型规模及教师、流式或在线部署等场景尚未验证，原文也未给出实测时延或吞吐。深读时可围绕 KL 的共同平移不变性与份额上界、全对齐精确评分、跨种子偏好交换、编码器权重插值及公开学生的逐句覆盖反例，核查该失效机制与收益边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 候选名单内选得更准，为何自由解码反而删掉半句话

原文开篇给出一段 AISHELL-1 音频：转录参考句含 16 个汉字，学生 Transducer 在含 15 个候选的列表中把正确整句排在第一，但自由解码只输出“通过……途径”，共 4 个字；原文报告缺失 12 个字，并在 2 个词之间发出连续 119 个空白帧，占据 4.76 s。这个现象说明“能从候选名单里挑中正确句” 和“无需名单也能完整写出句子” 是两种不同能力，不能互相替代。

候选内选择是相对监督：冻结生成器先为同一段音频产生至多 16 条不同词元序列，学生只需在这些序列上分配概率并与教师融合分布匹配。分布比较有一个关键性质：若把学生对名单中所有候选的对数几率同时平移同一常数，库尔贝克—勒布勒（KL）散度不变；目标句即便绝对似然下降，只要竞争候选跌得更多，它在名单内的份额仍可上升。这种“排名升、绝对概率降” 的似然位移，会直接影响不强制走名单的自由解码。

Transducer 的自由解码由逐帧词元与空白符号组成，空白符号只推进时间而不输出字，因此长串高概率空白可以在很少的非空输出下跳过整段语音。名单内目标句从未在 KL 中被拿来与名单外的缩短句比较，模型可能一边抬高目标句的名单份额，一边把大量概率给空白状态。原文因此追问：换 1 个随机种子训练出的 KL 模型是否也偏好前一轮的短输出；给融合目标增加绝对似然奖励后是否仍需保留 KL；当候选名单本身缺少好句子时，直接强化名单目标是否反而固化错误。

### 冻结候选、教师融合目标与学生分布的汇合流程

方法起点不是更换声学模型，而是在同一名 72M 参数非因果 Zipformer 学生上增加监督支路。冻结生成器由连接时序分类（CTC）后验蒸馏得到，用改进束搜索、束宽 16、空白惩罚 \(b=0.6\) 为输入音频生成至多 16 条不同候选，记作 \(H(x)\)；Qwen3-ASR-1.7B 教师给这些候选打分。学生仍接受原来的自动语音识别（ASR）监督，新增名单损失只加在来自 489 小时池的干净音频子集上，且不更新生成器和教师。

以开篇“16 个汉字、最终只留 4 个字” 的诊断音频贯穿流程：原文未披露采样率、声学特征维度与编码器中间张量形状，不能给出具体采样点数或矩阵尺寸。可确定的是，冻结生成器先输出长度不一的候选词元序列列表，开篇例子有 15 个候选，一般列表至多 16 条。对第 \(i\) 条候选 \(y_i\)，\(L_i\) 是 SentencePiece 词元数加 2 个初始解码上下文位置，生成器总对数分数除以 \(L_i\) 得到标量 \(n_i\)；教师用自己的词元切分并加入序列结束符（EOS），产生标量 \(t_i\)；学生按剪枝宽度 5 计算自己的候选对数分数 \(s_i(\theta)\)。这些分数只在候选集合这一维汇合，可视为长度不超过 16 的向量，而候选文本本身仍是可变长序列。

汇合方式是先对两路归一化分数加权，再作归一化指数函数：\(q_i=\mathrm{softmax}_i(0.75n_i+0.25t_i)\)，再令 \(p_i=\mathrm{softmax}_i(s_i(\theta))\)。这里 \(q_i\) 是融合目标的候选概率，\(p_i\) 是学生名单内概率，二者都是长度至多 16、和为 1 的向量。融合取 \(i^\star=\arg\max_i q_i\)，并令绝对监督目标 \(y_q=y_{i^\star}\)。原文用 2,304 条开发集音频调节融合并冻结候选与目标，单位温度下的系数为 0.75 与 0.25；主学生在对数归一化指数函数前还从空白符号的对数几率减去 \(b=0.6\)。

此后路径分成两支。相对支路只把 \(q_i\) 与学生 \(p_i\) 在名单内比较；绝对支路只读取学生给被选目标 \(y_q\) 的对数分数 \(s_{i^\star}(\theta)\) 并给予奖励。学生的自由解码路径不再受 \(i^\star\) 约束，可以沿时间轴逐帧输出非空词元或空白符号，因此可能生成名单外序列。开篇样本的异常正发生在这条自由路径：名单支路选中的是完整句，逐帧输出却用 119 个空白帧跨过中间 12 个字。

### KL 只重分名单份额，绝对似然奖励才改变总分

设 \(B\) 为一个批次，\(B_{\mathrm{KD}}\subseteq B\) 是带冻结候选的干净样本集合。完整训练目标写成 \(L_B=L_{\mathrm{ASR}}(B)+\lambda\sum_{x\in B_{\mathrm{KD}}}L_{\mathrm{aux}}(x)\)，其中 \(L_{\mathrm{aux}}=\mathrm{KL}(q\Vert p_\theta)-\gamma s_{i^\star}(\theta)\)。\(L_{\mathrm{ASR}}\) 在增强音频上使用原始标签；KL 项把学生名单内分布拉向 \(q\)；\(s_{i^\star}(\theta)\) 是目标候选的标量对数分数，减号使其在最小化时被抬高，也就是原文所称的首选负对数似然（Top-1 NLL）奖励。它复用了 KL 已经算出的目标分数，不增加一次前向计算，也不改变自由解码器结构。

对名单分数求导能看清两者差别。KL 项对第 \(i\) 个分数的梯度为 \(p_i-q_i\)，所有候选相加为 0，因此它只重新分配名单内份额，对共同平移不敏感；加入绝对奖励后梯度总和变为 \(-\gamma\)，优化器才获得把目标整体分数向上推的直接信号。原文还给了上界：固定初始化时竞争候选分数为 \(s_j^0\)，且目标分数 \(s_{i^\star}\le0\)，则目标概率满足 \(p_{i^\star}\le U_\star=(1+\sum_{j\ne i^\star}\exp s_j^0)^{-1}\)。若融合目标份额 \(q_{i^\star}>U_\star\)，学生要匹配它就必须压低竞争候选的指数和，而不只是提高目标。

这一约束把名单内排名提升与自由解码变差连了起来。原文报告在诊断样本初始化时，\(q_{i^\star}\) 超过上述上界的比例为 86.3%；保持 \(q\) 不变而移除学生长度归一化后，该比例降到 0.85%。长度归一化会把竞争分数拉近 0，从而收紧上界。只要 KL 把竞争候选压得过低，学生给目标分配的绝对似然未必被守住；在 Transducer 中压低非空词元、抬高空白符号，就足以跳过语音。

绝对奖励补上这个缺口：它直接奖励 \(y_q\) 在自由解码的对齐求和中获得更高对数概率，同时 KL 仍负责名单内相对排序。然而这一机制有明确前提，即 \(y_q\) 本身至少不比重解码器可用候选更差。如果冻结生成器的名单里所有候选都比学生当前自由输出差，融合仍会挑出一名名单内相对较好的候选，绝对奖励便会把这个较差目标推得更高，甚至强化名单已经漏掉的词。原文第 2 名学生正是为此设置的边界实验。

### 同一学生上的梯度校准、损失权重与两轮配对训练

训练沿用同一名已用多个识别器伪标签适配过的 72M 非因果 Zipformer。所有模型使用相同的人工转录、弱标签与既有伪标签混合，只做 ASR 续训的无知识蒸馏对照（表中记为 No KD）只用这些标签。每轮约采样 959 小时；所有样本都在 MUSAN 增强音频上接受 ASR 监督，只有来自 489 小时池的名单蒸馏样本额外在干净音频上接受辅助损失，经重复采样后按小时计约占每轮 56%。英语回放只接受 ASR 监督。

优化使用 4 个训练轮次、1,800 个计划批次、基础学习率 0.002 的 ScaledAdam，并在前 100 次更新对辅助项渐升。原文没有披露批次大小、采样率与硬件。为让不同损失的数值可比，作者在初始化时用 12 个固定批次测量编码器梯度的均方根，把带权 KL 梯度与 ASR 梯度之比校准到 30% 或 60%；30% KL 对应 \(\lambda=205.21\)。锚定 KL 与联合目标则按同一批序固定 \(\lambda=137.06\)。

对联合训练，原文在 S1 中从 0.1、0.3 和 1 3 个候选值里选择 \(\gamma\)，参考 AISHELL-1 开发集、WenetSpeech 开发集与 AliMeeting near 评测集的平均字符错误率，并据此取 \(\gamma=1\) 后在 S2 沿用；去掉 KL 时保持首选负对数似然系数 \(\lambda\gamma=137.06\) 不变。训练完成后在 S1、S2 两轮配对评估最终检查点。梯度只更新学生，冻结生成器的候选、教师分数与融合目标不参与反向传播。

另一条对照直接使用教师自己的解码转录作目标，并以未归一化剪枝 NLL、空白惩罚 \(b=0\) 训练；这条路径不经过生成器候选融合，用于判断教师信号本身能走多远。锚定 KL、归一化 NLL 等变体也分别校准到 30%，以拆分名单份额、绝对奖励与初始分数约束的贡献。所有这些对照保持主学生规模、ASR 监督与解码设置一致，因而比较重点落在监督目标而非声学模型容量。

### 诊断样本和整库结果显示选择与自由解码会分叉

#### 评测口径与统计单位

整库结果分两种汇总范围。Core-5 含 AISHELL-1、ChildMandarin、WenetSpeech 的 Meeting 与 Net、AliMeeting near test 共 60,830 条；再加入 AISHELL-4、THCHS-30 和 ASCEND 得 All-8 的 75,170 条，其中 AISHELL-4 另列（表中记为 A4）。原文对 Core-5 与 All-8 的每个测试集及两轮训练等权，因此这是数据集层面的宏平均，不是把全部样本错误混在一起。独立诊断集从留出测试划分抽 1,299 条，其中 AISHELL-1 与 WenetSpeech Net 来源 1,040 条、会议来源 259 条，并故意过采样此前两轮中 KL 都推高字符错误率（CER）的来源，故它不适合直接给出总体无偏水平。

诊断集在每轮把名单内选择和自由解码的错误都合并到 25,600 个参考单位上计算 CER，这是按错误与参考单位汇总的微平均，与 Core-5 的等权宏平均不可直接比较。自由解码用 FP32 的 Sherpa-ONNX 改进束搜索，束宽 4、空白惩罚 \(b=0.6\)，中文按字、英文按规范化词计错。严重删除事件定义为：同一句在同一轮中比无知识蒸馏对照多出至少 5 个删除。差值用百分点表示，配对 95% 置信区间由 10,000 次自举得到；按集合重采说话人或录音组，ASCEND 按单句重采，两轮训练保持不变。

#### 名单内选择与自由解码的分叉

在 1,299 条诊断音频上，30% KL 把名单内候选 CER 从 6.18% 降到 6.05%，差值为 −0.123 个百分点，95% 置信区间为 −0.241 至 −0.008；同一模型自由解码却从 6.16% 升到 8.60%。这些差值使用未舍入分数计算；显示精度让 6.18% 与 6.05% 的表面差略大于 0.123 个百分点，原文注明变化量采用未舍入分数。下方三面板同时给出选择、时间和固定转录对比较，核心对照是同一音频在名单内与名单外的两种表现。

![原论文 Figure 1：A transcript can win on the list and lose in free decoding.](/audio-research-portal/images/papers/2612.26096/figure-1-bfa61cea2a2257a2.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：同一诊断样本中名单选择、自由解码与固定转录对精确对数概率的对照（原论文 Figure 1）。*

（a）中 30% KL 位于候选 CER 较低而自由 CER 较高的位置，联合训练把自由 CER 拉回“自由等于候选” 参考线附近。（b）展示首轮开篇样本的逐帧非空白概率：无知识蒸馏与联合训练都完整覆盖参考句的 16/16 个字，30% KL 只覆盖 4/16，并在两段词之间留下 119 个空白帧、4.76 s、空白概率约 0.999。精确评分的（c）固定每轮同样的 44 对“短输出—融合目标”，求和所有对齐且不作长度归一化：无知识蒸馏每轮只有 1 次偏好短输出，30% KL 升到 44 次，联合训练回到 1 次。

模型并非只在束搜索里偶然选短。两个 KL 随机种子在 25 条共有失败上产生不同短输出，交换评分后，每个 KL 模型都在 25/25 条中偏好另一轮的短输出而非融合目标；两个联合训练模型在同样比较中都没有出现这种偏好。把单句束宽从 4 加到 16，只把“输出比所有候选都短” 的数量从每轮 44 条中的 41 条降到 39 条，说明问题没有随更大搜索宽度消失。对同一 44 对转录按全部对齐、无长度归一化精确求和时，KL 后融合目标的平均对数概率由 −4.63 降到 −51.58 奈特，而短输出概率反而上升。

#### 整库指标与目标设计比较

单看诊断集容易混淆过采样差异，下面把各监督目标放回 Core-5、AISHELL-4 和 All-8 的完整报告口径。表中 CER 为两轮平均，严重删除事件统计 Core-5 两轮合计；最后两行共享同一个融合目标及其首选负对数似然系数，便于隔离 KL 的作用。这样既能比较教师转录、融合目标与不同损失，也能在共享目标与系数时衡量 KL 的净增量。

| Objective | Events | Core-5 | A4 | All-8 |
| --- | --- | --- | --- | --- |
| No KD | — | 7.02 | 15.46 | 8.49 |
| 30% KL | 1,995 | 8.13 | 15.09 | 9.49 |
| Teacher 1-best | 28 | 6.69 | 16.50 | 8.32 |
| Top-1 NLL alone | 23 | 6.74 | 14.89 | 8.14 |
| KL + Top-1 NLL | 16 | 6.68 | 14.82 | 8.10 |

从保留行看，联合训练在 Core-5 为 6.68%，低于无知识蒸馏的 7.02%、30% KL 的 8.13%、教师首选目标的 6.69% 和只用首选负对数似然的 6.74%；在 A4 为 14.82%，低于对应的 15.46%、15.09%、16.50% 和 14.89%；在 All-8 为 8.10%，也低于 8.49%、9.49%、8.32% 和 8.14%。严重删除事件从 30% KL 的 1,995 次降到 16 次，教师首选目标与只用首选目标分别为 28 次和 23 次。教师首选目标在 Core-5 与联合训练只差 0.01 个百分点，却在 A4 高 1.68 个百分点，原文称额外错误约四分之三为替换，说明改用生成器名单上的融合目标主要补上了远场会议短板。

固定融合目标与首选系数后，加回 KL 仍把 Core-5 配对 CER 降低 0.057 个百分点（95% 置信区间 −0.081 至 −0.032），把 All-8 降低 0.046 个百分点（−0.072 至 −0.019）；Core-5 收益中接近一半来自替换减少。排除任一轮任一目标出现严重删除的样本后还剩 60,807 条，加回 KL 仍在 5 个测试集、两轮训练中都降低 CER，平均 0.063 个百分点；诊断集上加回 KL 的两项配对置信区间都包含 0。这说明 KL 的主要价值不是把事件从 16 再往下压，而是在严重删除已少时继续改善分布。30% KL 单用并非全面变差，它在 A4 为 15.09% 且原文称在 8 个集合中的 4 个胜过无知识蒸馏，包括 3 个会议集合，但 AISHELL-1 从 2.59% 升到 6.07%；联合训练在该集降回 2.38%。

### 严重删除的跨轮复现、目标变体与编码器权重作用

#### 删除事件是否集中在同一批难句

30% KL 在 S1 的 Core-5 上标出 1,072 条出现严重删除的音频，再在 S2 跟踪完全相同的句子；下方图同时把 S2 中这些句子与其余样本对 Core-5 CER 的影响分开，并报告复现比例。净变化使用未舍入值，与整库保留 2 位小数后的数值在末位上可能略有差别，并非算术矛盾。这种配对追踪能判断总体均值改善究竟来自修复原来的重灾句，还是只在其他样本上取得收益。

![原论文 Figure 2：How many of the 1,072 severe failures of 30% KL in run 1 (S1) recurred in run 2 (S2)?](/audio-research-portal/images/papers/2612.26096/figure-2-352366e7f95a2f93.png)

*论文图 2：首轮严重删除在次轮复现的比例及其对次轮字符错误率变化的贡献（原论文 Figure 2）。*

30% KL 组中，1,072 条里有 889 条在 S2 再次严重删除，占 82.9%；这一固定组把 S2 Core-5 CER 相对无知识蒸馏推高 1.31 个百分点，其余 59,758 条只拉低 0.29 个百分点，合成净升约 1.02 个百分点。联合训练组里同一批首轮重灾句只有 2 条复现，占 0.2%，该组贡献 +0.003 个百分点，其余样本贡献 −0.36 个百分点，净降约 0.35 个百分点。也就是说，联合目标几乎整体消除了最容易反复发生的删除群，而收益还扩展到原来的非重灾样本。

原文又检查删除形态：每轮含内部删除的 40 条中，最长内部空白跨度在无知识蒸馏下平均 13.1 帧，在 30% KL 下平均 88.1 帧，与长空白帧机制一致。单句把束宽扩大到 16 也没有根本消除短输出。把 KL 权重从 137.06 微调到 136.80，仍在 S1 留下 218 次严重事件，而联合训练在 137.06 为 10 次；另做两种不改变解码的重校准评分改动，移除学生长度归一化和移除辅助空白惩罚分别只留下 6 次和 5 次严重事件，但 Core-5 CER 仍为 7.04% 和 7.05%，接近无知识蒸馏的 7.02%。

#### 目标变体与权重插值

目标变体的对照显示，直接降低严重删除并不自动等于识别更好。归一化 NLL 给每个候选按其 \(q_i\) 权重奖励，名单内 CER 仍接近无知识蒸馏；锚定 KL 在 KL 上加入目标分数跌回初始缓存值以下的惩罚，和联合训练一样在每轮 44 对中把 43 对偏好改向目标，但需要初始分数缓存，且 Core-5 为 6.79%，略高于联合训练的 6.68%。联合训练不含这个缓存。

编码器与解码器分开插值进一步定位了 30% KL 的偏差。30% KL 在开发集上偏好混入 25% 初始权重；把该比例混入完整模型后，Core-5 由 8.13% 降到 6.67%，两轮合计只剩 10 次严重删除事件；单插值编码器就恢复了 94.5% 的 CER 降幅，而单插值解码器与联合网络仍让短输出在每轮全部 44 对中领先。同样混入 25% 时，教师首选目标在 Core-5 为 6.60%，60% KL 将 All-8 从 10.09% 降到 8.07%；插值联合模型改善 AISHELL-4 却拖累 ChildMandarin，使 All-8 停在 8.11%。这些结果说明偏差主要随编码器权重恢复，但插值也会带来域间再权衡，不能替代联合训练；后者无插值时已在全部 8 个集合上降低平均 CER 并达到 8.10%。

### 候选名单覆盖不足时，直接目标奖励会放大既有遗漏

#### 第 2 名学生暴露名单缺陷

为检验目标正确性的前提，原文另取一个公有的字符级 Zipformer，在 S1 用固定初始检查点生成训练列表：束宽 16、空白惩罚 \(b=1.2\)；各目标仍单独校准到 30%。仅做 ASR 续训时，两个完整会议测试集的删除率从 6% 以上降到约 1.5%，但该学生 Core-5 CER 为 7.83%；30% KL 升到 8.30%，联合训练（\(\gamma=1\)）升到 9.28%。这与主学生最明显的差别在于，该学生的名单对部分会议音频覆盖不足。

在同样的 259 条会议音频上，该学生的 Oracle（理论上限）只从无知识蒸馏的 7.56% 降到 7.34%，几乎无改善，且 22.4% 的句子中每个候选都比无知识蒸馏输出更差。主学生同子集则从无知识蒸馏的 6.68% 降到 Oracle 的 3.98%，全候选皆差只占 1.2%，融合与联合训练分别为 5.96% 和 6.21%。关键的是，公共学生的 58 条“全候选皆差” 解释了联合训练在该会议样本上 114 个净增加错误中的 99 个。其余 201 条中至少有一个候选持平或优于无知识蒸馏，联合训练在融合漏掉好候选处增加 28 个错误，在选到好候选处减少 13 个，净增 15 个；会议外样本虽减少 20 个错误，整体仍净增 94 个。

若把域直接合并，外观会完全不同：该学生全部 1,299 条的融合 CER 为 6.58%，低于无知识蒸馏的 6.88%，Oracle 为 4.80%，联合训练却为 7.25%；其中会议子集的融合与联合训练分别为 10.47% 和 10.13%，都高于该子集无知识蒸馏的 7.56%。其他 1,040 条中全候选皆差只占 4.2%，会议却高达 22.4%，合并会把域内缺陷掩盖在总体平均之下。因此平均 Oracle 好看并不保证每条音频都有可用候选，必须按域、按句检查覆盖。

名单覆盖问题也不是束宽不足能解决。对公共学生 Core-5 中 3 个目标共有的 385 条严重删除，改用同一冻结初始化生成束宽 16 列表后，有 357 条的每个候选都比适配后的无知识蒸馏输出错误更多。再用精确对齐评分比较融合目标与可核实的 384 条无知识蒸馏转录：标准 KL 在 67 条上把偏好从无知识蒸馏输出移向融合目标；3 种首选目标奖励在同样的 381 条上造成转移，其中 365 条的融合目标比无知识蒸馏输出错误更多。这直接表明，当错误已在候选集合中时，绝对奖励会把它固定下来；主学生开篇例子能补回缺失词，是因为好整句本来就在名单里。

#### 选型建议与复现边界

工程上，原文建议在加强目标监督前，先按每个域、每条音频统计候选覆盖：若出现大量“全候选皆差”，应先改进生成器；若好候选存在但融合没选到，再改进选择或融合。主学生的结果表明，相对 KL 加绝对奖励可同时改善名单内选择与自由解码，但前提是名单覆盖良好；第 2 名学生说明跨域宏平均和总体 Oracle 都可能遮住这一前提。

部署与复现仍有边界。主学生是非因果 Zipformer，原文没有报告采样率、流式前瞻、实时率、单条时延或显存，不能从 CER 结果推出在线流式成本。参数与数据也限于 72M 主学生、以普通话为主的评测集合及英语回放、代码混合 ASCEND；外部语言和未列域没有验证。两种随机种子一致性与两轮配对只说明该训练配置内较稳定，并未证明跨模型规模、教师或解码器同样成立。

公开状态也需分开看：原文未提供作者代码、主学生权重、训练数据构建脚本或可直接运行的复现包，只引用了第三方公有字符级 Zipformer，不能把论文结果视为开箱即用。线性插值可在不重训时为已有 30% KL 检查点恢复部分准确率，但原文中联合模型插值会伤害 ChildMandarin，说明它只是工程补救而非通用替代。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、码率、通常帧移、流式前瞻延迟或 RTF；空白概率轨迹按 40 ms 一帧展示。主学生为非因果 Zipformer，不能据此视为流式模型。
- **训练与评测数据**：主学生由多个识别器伪标签适配，训练混合人工转录、弱标签与既有伪标签，每轮约采样 959 小时；来自 489 小时池的名单样本约占每轮 56%，含英语回放且只受 ASR 监督；训练池含 AISHELL-4 的 2.8 小时训练部分，不用其测试音频。Core-5 为 AISHELL-1、ChildMandarin、WenetSpeech Meeting/Net、AliMeeting near 共 60,830 条；All-8 再加 AISHELL-4、THCHS-30、ASCEND 共 75,170 条，另有 1,299 条留出诊断样本。
- **算力与训练耗时**：原文未披露训练用 GPU/TPU 型号、数量、训练耗时或显存；评测以 FP32 的 Sherpa-ONNX 运行。
- **核心超参数与配置**：4 个训练轮次（1,800 个计划批次），ScaledAdam 基础学习率 0.002，100 次更新辅助损失渐升；批次大小未披露。以 12 个固定批次校准梯度，30% KL 用 λ=205.21，锚定 KL 与联合训练固定 λ=137.06，γ 取 1。剪枝 Transducer 损失配合 CTC 与一致性正则 CTC，两个 CTC 项各重 0.2；候选束宽 16，学生与解码空白惩罚 b=0.6，解码束宽 4。
- **推理速度与部署开销**：主学生为 72M 参数，教师为 Qwen3-ASR-1.7B；自由解码用 FP32 Sherpa-ONNX、改进束搜索束宽 4 与空白惩罚 b=0.6。原文未披露 RTF、单条时延、吞吐、显存或列表生成额外开销。
- **开源产物与协议状态**：原文未提供作者代码、主模型权重、训练数据构建脚本、演示或可直接运行复现包；仅引用第三方公有字符级 Zipformer 模型。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.26096v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：明确说明 KL 对全部候选分数的共同平移不变，并以增加目标 Top-1 项后梯度总和变为负值来解释绝对似然约束，机制假设清楚。

- 核心优势：主学生在未插值时于 Core-5、AISHELL-4 和 All-8 上分别达到 6.68%、14.82% 和 8.10%，均优于 No KD 的 7.02%、15.46% 和 8.49%，并有配对置信区间和直接消融支撑。

- 核心优势：固定失败组跨轮复发、跨种子偏好交换、全对齐精确评分及编码器权重插值从不同角度交叉验证短输出删除机制，而非仅依赖单一束搜索现象。

- 主要短板：联合目标在公开初始化学生上反而使 Core-5 CER 从 No KD 的 7.83% 升至 9.28%，说明收益依赖候选列表覆盖，且该负结果只在 S1 检验。

- 主要短板：在刻意过采样的 1,299 条诊断语音上，加入 KL 对列表内选择与自由解码的配对区间都包含 0，该子集不能支持普遍显著增益。

- 主要短板：原文未报告模型时延、吞吐、推理内存以及列表生成和教师打分的额外成本，部署效率主张没有端到端实测。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-17 音频研究日报](/audio-research-portal/posts/2026-12-17/)
