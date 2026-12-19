---
title: "Ungrounded Spans and Unverified Claims: Auditing and Aligning Explain-then-Decide Models for Partial Audio Deepfake Detection"
date: 2026-12-18
draft: false
tags: [音频深度伪造检测, 伪造片段定位, 可验证奖励强化学习, 评测协议, 幻觉与忠实度]
categories: [论文速递]
description: "论文先审计两类先解释后判定音频语言模型中隐藏状态已编码篡改位置、文本时间戳却塌缩到句首且判定只跟随声明存在性的双重失效，再用冻结声学编码器上的两阶段低秩适配提升定位与声明区间核验，代价是长思维链模型仍有延迟、阈值校准和跨语料残余偏差。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28147"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "部分音频深伪检测：从时间戳脱节到两阶段核验对齐"
paper_digest_original_title: "Ungrounded Spans and Unverified Claims: Auditing and Aligning Explain-then-Decide Models for Partial Audio Deepfake Detection"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28147v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28147v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28147v1.pdf"
paper_digest_version_manifest_sha256: "79c20a47bed2610ed0d8493c3f8321292f7905cf33dbb3ef0efd11420c4f66ed"
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"},{"facet":"task","id":"task.forgery-localization","label":"伪造片段定位"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 7.8
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文先审计两类先解释后判定音频语言模型中隐藏状态已编码篡改位置、文本时间戳却塌缩到句首且判定只跟随声明存在性的双重失效，再用冻结声学编码器上的两阶段低秩适配提升定位与声明区间核验，代价是长思维链模型仍有延迟、阈值校准和跨语料残余偏差。"
paper_digest_reader_sections: [{"heading":"短拼接让整段判定失真：定位声明与声学证据为何脱节","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先固定声学编码器：两阶段对齐怎样重路由语言解码","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"把判定当作对声明区间的核验：冲突对照与配对换位指标","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"从采样奖励到反事实校准：两阶段训练与梯度边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"预对齐审计：近零时间戳与声明存在捷径同时出现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"两阶段对齐的主结果：定位、核验与跨语料迁移","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融与稳健性：哪些因素隔离了收益，哪些代价仍在","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复现边界与部署限制：长思维链延迟、阈值偏移与未验证范围","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute of Acoustics, Chinese Academy of Sciences, No. 21, North Fourth Ring Road West, Haidian District, Beijing, 100190, China"],"name":"Yunlong Wang"},{"affiliations":["Institute of Acoustics, Chinese Academy of Sciences, No. 21, North Fourth Ring Road West, Haidian District, Beijing, 100190, China"],"name":"Zengqiang Shang"},{"affiliations":["Institute of Acoustics, Chinese Academy of Sciences, No. 21, North Fourth Ring Road West, Haidian District, Beijing, 100190, China"],"name":"Li Wang"},{"affiliations":["Institute of Acoustics, Chinese Academy of Sciences, No. 21, North Fourth Ring Road West, Haidian District, Beijing, 100190, China"],"name":"Pengyuan Zhang"}]
paper_digest_abstract_sha256: "01a34ef0f26ca795e7c16d804109eecae135f3e7d6502e9b5e6e4ab079c78f10"
paper_digest_sidecars: {"citation.bib":{"sha256":"638b1355b4c7c54daeff27c1b6e6ab31b5ab44b948f77226e56548493855caa2","url":"/audio-research-portal/client/papers/2026-12-18/2612-28147/citation.bib"},"citation.json":{"sha256":"b30b8836b7d720431cb46c12cbc95f9e81f69db9dea5d4add4707fee5c671a96","url":"/audio-research-portal/client/papers/2026-12-18/2612-28147/citation.json"},"citation.ris":{"sha256":"2f36dc70d20e59093884e7a1e5acc9201b3c77f01203964e8ef38946b28d7200","url":"/audio-research-portal/client/papers/2026-12-18/2612-28147/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1c3b6940a1d4bce508eaed17299bb266c3acff17800a3ccc7bcde539fe62e5cb","url":"/audio-research-portal/client/papers/2026-12-18/2612-28147/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "48ae9eac16f47d4a7809a4858e6ec4e690550bf13e63c192d0565c56d4c306f2"
paper_digest_api_reader_plan_sha256: "66a8074ff74b21234ec834be0d3e01231a52bcd7d4a2027cca0052cb959bf0b0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "347863744c787c74203e3b214a74bbc19fda5f2d5cd2cc1f71681fe5dd304cd6"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "197b380cf0331518cd40506c0a3f330a0f6bbab919f515a328b269ea1f1dcd84"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3890e23446e0ea1c13d4bd4288633858204b5223433d2f3fffc9b18f911461c1"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c23caad97a6a14342762c17e1b885df1f283c98a3f3b2ca4d86c1e3b2ac27b5b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 部分音频深伪检测：从时间戳脱节到两阶段核验对齐

> 英文题目：*[Ungrounded Spans and Unverified Claims: Auditing and Aligning Explain-then-Decide Models for Partial Audio Deepfake Detection](https://arxiv.org/abs/2612.28147v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)；[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [伪造片段定位](/audio-research-portal/papers/?concept=task.forgery-localization)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.8/10** | 创新 7.9/10 | 技术严谨 8.0/10 | 实验充分 8.2/10 | 清晰度 7.7/10 | 影响力 7.1/10 | 开源 0.0/10 | 可复现 7.3/10 | 工程/实践 7.0/10


## 👥 作者与机构

- Yunlong Wang：Institute of Acoustics, Chinese Academy of Sciences, No. 21, North Fourth Ring Road West, Haidian District, Beijing, 100190, China
- Zengqiang Shang：Institute of Acoustics, Chinese Academy of Sciences, No. 21, North Fourth Ring Road West, Haidian District, Beijing, 100190, China
- Li Wang：Institute of Acoustics, Chinese Academy of Sciences, No. 21, North Fourth Ring Road West, Haidian District, Beijing, 100190, China
- Pengyuan Zhang：Institute of Acoustics, Chinese Academy of Sciences, No. 21, North Fourth Ring Road West, Haidian District, Beijing, 100190, China

## 📌 核心摘要

**问题与瓶颈：** 部分音频深度伪造只在正常语音中插入短片段，检测系统既要判断整句真伪，也要给出可信的编辑区间，并让裁决真正依据所报区间。解释后裁决（E2D）音频语言模型先生成理由或时间戳，再条件于该声称输出真伪，现有整句错误率和普通定位重叠却无法检验二者是否匹配。对 VeriSpoof 与 ThinkOmni 的审计显示，冻结音频编码器的末层词元可线性区分编辑帧与非编辑帧，但生成的时间戳在首个编辑晚于 0.15 s 时仍有 93.6% 与 91.2% 把起点压缩到前 0.05 s；反之，只要插入非空声称，指向真实编辑、1.4 s 外的真实语音或同一真实录音都能显著推动伪造裁决。

**核心思路与方法架构：** 与只优化时间重叠或只强化“文本—裁决”一致性不同，论文把定位可靠性与声称验证分开。位置验证忠实度（PVF*）将裁决对数几率响应拆成真实位置验证、盲目服从位移声称和未声称声学旁路三部分，再与自由生成的定位 IoU 取调和平均形成耦合可靠性（ERS*）。双向 Swap 协议把同一 0.50 s 供体片段放在同一宿主的 0.60 s 与 2.00 s 位置，要求两个方向的真位置声称都压过伪位置声明，以排除固定时间戳顺序偏好。对齐时保持声学编码器冻结，只在语言模型自注意力上更新 rank-16 LoRA：第一阶段以在线定位组相对策略优化（GRPO）直接奖励并集 IoU、覆盖和条件反 0 s 起点，第二阶段加入 1:1 平衡的反事实二元交叉熵，惩罚指向位移区间或无依据的伪造声称。

**关键实验与核心代价：** 在 1,690 个测试窗和 870 对等宽反事实对上，白盒 AASIST-E2D 在三个随机种子上的消融显示，反事实二元交叉熵把 PVF* 从教师强制联合训练的 10.48% 提高到 81.08%–83.76%，其中编码器梯度分离保留 81.08% 的 PVF*，但等错误率（EER ↓）为 9.47%，高于未分离反事实梯度的 8.26%。说话人独立 PartialSpoof 上，VeriSpoof 从 Base 到两阶段后，单段样本的 EERnat ↓ 从 4.8% 降至 3.7%、双段从 8.3% 降至 4.7%，三段及以上则从 0.4% 升至 2.2%；与未对齐 Base 相比，ThinkOmni 的 EER 从 4.70% 降至 2.15%，但 VeriSpoof 相对匹配的 1-Stage SFT+CF 基线，其 EER 由 3.50% 略升至 3.55%。两阶段同时提高定位并压低真实与位移声称的接受差距，但跨声码器与语言迁移的零阈值校准仍受限。合并 LoRA 后不增加逐词元结构开销，但 ThinkOmni 完整长思维链推理仍为 21,001.2 ms/条、实时因子（RTF ↓）为 6.2776。

**适用边界与深读导览：** 结论来自以片段拼接为主的 PartialSpoof、ADD 2023 和两套异质架构；两者预训练均接触过 PartialSpoof 官方训练划分，无缝神经语音修补、流匹配编辑以及更广模型家族尚未验证。ThinkOmni 在晚起编辑上仍有残余起点偏置，且同时更换声码器与语言、或面对早期 0.60 s 插入时，固定 `s>0` 零阈值的校准仍可能偏保守，官方划分迁移到 ADD 时的 Pass0 也只有 10.0%–15.0%。深读时应区分原始对数几率尺度的 PVF* 与其辅助概率尺度 PVFprob、区分 EER/定位改善与零阈值拒绝校准，并将固定音频前缀实验的结论限定在给定该文本声称后的裁决依赖，而不把它扩大为自然生成时的全部内部因果机制。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 短拼接让整段判定失真：定位声明与声学证据为何脱节

部分音频深伪只在真实语音中替换或拼接几十毫秒到数秒的片段，录音大部分仍为真实语音，却足以改变说话人的意图。整段真伪标签会漏掉“哪里被改” 的取证信息，因此部署端需要三件事同时成立：整段判定正确、篡改时间区间可读、报告中引用的区间确实支持该判定。多段拼接语料使第三项尤其难，因为模型可能定位到某一处，却把另一处尚未核查的片段当作判定依据。

主流路线一类是帧级判别器，直接输出连续帧分数图；另一类是以 VeriSpoof、ThinkOmni 为代表的先解释后判定（E2D）音频语言模型，它先自回归写出时间戳或自由思维链，再给最终真伪判定。帧级路线便于定位，文本声明是否经过声学核验仍需单列评价；E2D 把解释和决定排进同一条序列，标准训练只约束下一词元和最终标签，模型容易学到“只要写出非空声明就判欺骗” 的统计相关。

论文审计出两类相互放大的失效。其一是表示—报告脱节：冻结的最终层音频词元线性探针能读出真实篡改帧，位置探针与模型自己声明的探针权重方向近乎正交；生成的时间戳大量落在 0 s 附近，症结落在自回归读出的区间重叠目标上，声学编码器本身保有篡改位置信息。其二是声明存在性捷径：固定同一段音频，把声明区间从真篡改处挪到 1.4 s 外的真实语音，欺骗判定几乎照旧；把声明删空时，即使音频确有拼接，模型也常给出真实判定。

这两类问题也破坏常用审计。删除被引区间在 PartialSpoof 这类多段拼接语料上会留下其他欺骗片段，等长替换又同时改声道、词汇和拼接缝，位置是否正确与声学旁路因此纠缠。评价设计应先固定波形，只动文本声明，再用同一宿主录音上的双向换位抵消模型对“较早时间戳” 或“较晚时间戳” 的固定数值偏好。

### 先固定声学编码器：两阶段对齐怎样重路由语言解码

论文路线先做冲突对照审计，再用轻量低秩适配（LoRA）改变语言模型对既有音频隐状态的读取，声学前端保持冻结。VeriSpoof-Base（2.85B）和 ThinkOmni-stage2（7B）只在语言模型自注意力投影上加入秩 16 的 LoRA；前者更新约 0.34% 参数，后者约 0.11%（10.1M/9.2B）。第一阶段用在线组相对策略优化（Loc-GRPO）把自由生成的区间拉回真实重叠，第二阶段继承第一阶段并用平衡反事实二元交叉熵（CF-BCE）校准判定，主权重取 0.2（VeriSpoof）和 0.5（ThinkOmni）。

以一个 1 s、16 kHz 样本追踪数据流：原始波形含 16,000 个采样点。对 VeriSpoof，前端按原披露的 8 s 输入窗工作，整窗约有 52 个活跃音频词元、时间分辨率 0.16 s，并带全局摘要词元；单独 1 s 片段保留的活跃词元数属于原文披露范围之外，用 52 除以 8 会引入臆测。这些音频词元进入冻结编码器，随后与提示词一道交给 MiniCPM5-2B 语言模型；可训练的 LoRA 只在自注意力投影上更新，解码器自回归输出观察、定位和决定三个字段，定位文本再被解析为秒数区间。

对 ThinkOmni，同一 1 s 波形经 XLS-R 跨注意力支路按约 40 ms 步长送入 Qwen2.5-Omni-7B，模型先在思维链中写区间，再汇总为可解析的定位行和单个判定数字；独立 1 s 输入的精确边界补齐词元数同样属于原文披露范围之外。最终层音频词元的探针维度在 VeriSpoof 为 2,048、ThinkOmni 为 3,584，前者判定分数是欺骗与真实决定串的对数概率差，后者用数字“2” 对“0” 的对数概率差。白盒 AASIST-E2D 则把 4 s 窗变成 250 帧、每帧 128 维，是独立的机理样例。

这里要区分三个过程。推理阶段按单向自回归逐词元生成；训练时的在线轨迹从当前策略的正向生成中采样，随后只对 LoRA 参数求梯度。系统在同一个条件概率链中直接耦合音频隐状态、生成声明和判定分数。判定头读到的是文本声明与声学证据的联合条件，因此“写了什么” 和“指向哪里” 都应接受因果干预。

### 把判定当作对声明区间的核验：冲突对照与配对换位指标

对固定音频 \(A\) 和文本声明 \(T\)，令 \(s(A,T)\) 为模型判“欺骗” 相对判“真实” 的对数几率差。单比较目标声明与空声明的差值，会把写着时间戳就抬分的声明存在性捷径算成成功；单比较目标声明与错位声明，又会忽略仅凭波形抬分的声学旁路。论文因此把每个有效样本对的正响应拆成三项：目标声明高于错位与空声明较大者的正部是位置证据，错位声明高于空声明为正部是盲从文本，拼接音频在空声明下高于匹配真实参考为正部是未声明旁路。

这三项按正部截断后，位置证据占总响应之比就是逐样本的位置核验忠实度，再对有效样本对取算术平均得到 PVF∗；若三项之和不超过 \(10^{-8}\) 则该对记 0。它取值在 0 到 1 之间：模型完全靠“有声明” 或空声明下的声学分数抬升时近于 0，只有目标区间确实比错位区间和空声明都更能解释欺骗分数时才近于 1。这里的平均是逐样本先求比率再平均，与按真假类别分别平均的宏平均区分开；硬判定计数则另按每个样本在 \(s>0\) 下是否越过零阈值统计。

自然生成定位用交并比（IoU）衡量，空声明记 0，并对全部欺骗样本逐样本汇总；PVF∗ 与它取调和平均得到解释可靠性得分 ERS∗，任一项为 0 时 ERS∗ 为 0，所以单项能力突出仍会被另一项拉低。为排除语料首帧偏好，还构造同宿主、同供体的双向换位：分别把同一 0.50 s 片段插在 2.00 s 与 0.60 s，并要求 2 个方向同时满足目标得分高于错位得分，得到双向配对排序率 Winpair；同时要求每个方向目标得分高于 0 且错位得分不高于 0，得到零阈值双向通过率 Pass0。目标严格高于 0、错位允许等于 0 的边界需要保留。

PVF∗ 只看若干得分差的相对大小，对给所有分数加同一常数的平移保持稳定；因此论文还把对数几率映射到概率尺度作稳健性检查，并同时保留 \(s>0\) 的硬判定数。这样既能观察排序是否把目标放在错位之前，也能发现“排序正确但两类声明都落在零线上方” 的校准问题。

### 从采样奖励到反事实校准：两阶段训练与梯度边界

#### 白盒机理：校准损失与冻结编码器

AASIST-E2D 用 4.0 s、16 kHz 窗，250 帧、每帧 128 维，帧级头输出对数几率图，判定头再把声明掩码内外的池化特征映射成一个判定。标准联合训练让非空掩码几乎只与欺骗窗共现，判定头可以只数“有没有声明”。白盒对照显示，仅把预测帧图改成在策略采样仍会把被移走的声明大多判成欺骗；改用反事实二元交叉熵，把真实语音上的假声明和欺骗语音上等宽错位声明都推向 0，并在中等权重下校准到零线，才同时得到高位置核验和可接受检测率。把反事实梯度从声学编码器处切断，仍能恢复绝大部分增益，说明后续对齐可以集中在冻结表示之上的决策通路。

#### 第一阶段：在线定位策略优化

第一阶段在冻结声学前端上训练自注意力 LoRA，并从当前策略为每条音频采样 4 个完整应答，训练采样温度为 0.8、top-p 为 0.95。奖励同时看字段格式、判定正确性、预测区间与真值的并集交并比、目标覆盖率，以及仅在真实篡改起始晚于 0.15 s 时惩罚预测起点不晚于 0.05 s 的防句首块项；若真实样本却写非空区间还会扣分。4 条应答的奖励做组内标准化后形成相对优势，策略梯度再乘一个限制漂移的正则项，\(\beta\) 为 0.04，从而以整段区间目标替代逐个词元似然。

#### 第二阶段：平衡反事实校准与定位锚

第二阶段从第一阶段验证集选中的 LoRA 初始化，再最小化加权反事实二元交叉熵：目标声明对应欺骗的权重 0.50，欺骗音频上的错位声明对应真实权重 0.25，真实语音上的假声明对应真实权重 0.25；欺骗音频加空声明作为未训练哨兵，专门检验波形旁路。另加权重 0.25 的定位锚，防止判定校准把区间生成拖坏：VeriSpoof 用短结构化输出继续在线定位策略优化，ThinkOmni 因思维链最长约 480 个词元，改用带损失屏蔽思维前缀的监督微调只计算定位行和判定词元。

白盒机理实验用 8,000 个平衡窗按 70%/10%/20% 划分；语言模型主实验按 45/6/16 个说话人划分训练、验证与未见测试，训练池含 4,000 个未编辑样本与 4,000 个位置均衡拼接样本。说话人互斥的处理只保证三部分说话人身份分开，并让拼接宿主与供体留在同一侧；录音内谁在何时说话的时间分离标注超出这一划分范围。

### 预对齐审计：近零时间戳与声明存在捷径同时出现

审计先固定模型，再区分感知与读出。主测试使用 PartialSpoof v1.2 官方 10 ms 标注；为排除句首静音、极短接缝和几乎整段伪造造成的混淆，主要协议只保留包含至少 0.20 s、且至少 1/2 为可听有声帧的片段，同时保留稀疏或被掩盖的短接缝作附录检查。判别器先用线性探针从最终层音频词元预测真实篡改帧，再预测模型自己声明覆盖的帧，比较两个权重方向的余弦，并以每文件定位 AUROC（受试者工作特征曲线下面积）判断“知道在哪里” 和“写在哪里” 是否属于同一读出方向。

| [ , ] ) Model (Size) | ≤0.05 s Onset (All / Late > 0.15 s) | Track 1: Localization & Hidden Probes (§3.2) Probe AUROC (gt→gt / cl→cl) | Probe Cosine cos(wgt, wcl) | A1+T0 (Empty) | Track 2: Spoof Verdicts on A1 (n = 100, §3.3) A1+Tcorr (Target) | A1+Twrong (Displaced) | Median Log-Odds Shift on A0 Claim Presence (∆) | 1.4 s Move (\|∆\|) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VeriSpoof (2.85B) | 94.5% / 93.6% | 0.930 / 0.758 | +0.014 | 1/100 | 75/100 | 75/100 | +43.5 | 0.57 |
| ThinkOmni (7B) | 86.7% / 91.2% | 0.739 / 0.721 | 0.000 | 0/100 | 100/100 | 100/100 | +12.6 | 0.38 |

表内前两列说明预对齐模型的时间报告严重偏向录音起点：VeriSpoof 在全部与晚起始欺骗上的近零起始率为 94.5%/93.6%，ThinkOmni 为 86.7%/91.2%。同一层隐状态的真实位置探针达到 0.930 与 0.739，位置探针和声明探针权重余弦只有 +0.014 与 0.000。固定音频的干预更直接：欺骗音频加空声明时只有 1/100 与 0/100 判欺骗，写成目标区间变为 75/100 与 100/100，挪到 1.4 s 外的错位区间后仍是同样计数；真实语音上插入声明的对数几率中位抬升为 +43.5 与 +12.6，远大于位置移动的 0.57 与 0.38。

下一步把三类证据分面看：一是用仅依赖时间位置的固定句首或句尾模板与模型比较，检验近零起点能否由盲模板解释；二是比较真实位置与模型声明方向的探针权重，观察跨语料时两者是否重新对齐；三是固定波形、只替换声明，比较真实语音上的假声明和欺骗语音上的错位声明。三项都要求模型离开训练集句首布局后再接受检查。

![原论文 Figure 1：Pre-alignment forensic audit of VeriSpoof (2.85B) and ThinkOmni (7B).](/audio-research-portal/images/papers/2612.28147/figure-1-9ebba2a3cf47a666.png)

*论文图 1：预对齐审计的三面板汇总：固定边界模板、真实与声明探针方向、固定前缀欺骗判定率（原论文 Figure 1）。*

（a）子图在 n = 33 的起始样本与统一 ±100 ms 膨胀参考掩码下，五个固定边界模板的每文件定位 AUROC 为 0.602–0.669，全部高于 ThinkOmni 的 0.542（95% 置信区间 [0.459, 0.621]），五个配对差中有四个的 95% 置信区间位于 0 之外。（b）子图里，ThinkOmni 在未见 ADD 2023 上真实探针为 0.784，真实标签探针去预测模型声明帧的交叉可读性为 0.782，权重余弦转为 +0.360；VeriSpoof 与 ThinkOmni 在 PartialSpoof 上则分别为 +0.014 与 0.000。

（c）子图显示 A0+Tbox 与 A1+Twrong 两栏中，ThinkOmni 都判欺骗 100%，VeriSpoof 都判 75%，而 A1+T0 只有 0/100 与 1/100。VeriSpoof 在空声明条件下仍保留 1% 的误判，准确表述应为 1/100 与 0/100；这一例外也说明图内判定率应按模型和栏目分别读取，表格与正文中的两个数也与像素一致。

### 两阶段对齐的主结果：定位、核验与跨语料迁移

#### 说话人互斥的内域比较

主表比较在同一 45/6/16 说话人划分、同一 16 说话人测试集（PS-Paired-2000，含 1,000 条真实与 1,000 条部分欺骗、488 个原生对照对；PS-Swap-200 含 200 对双向换位）和留出提示模板上的结果。需要先说明公平性：VeriSpoof-Base 与 ThinkOmni-stage2 在预训练中都见过 PartialSpoof 官方训练划分，因此这是“内域但未见说话人与拼接宿主、供体” 的测试，跨域证据则来自未参与训练或模型选择的 ADD 2023 Track 2 测试集。表中 ThinkOmni 的定位交并比前后项按匹配权重的单阶段监督微调加反事实损失（SFT+CF）对照计算；其相对对齐前基线的变化另行表述。

| 模型与主配置 | 定位交并比 | 等错误率、起始率与错位/误接受 | 换位可靠性 ERS∗ | 配对排序 Winpair | 零样本 ADD 2023 |
| --- | --- | --- | --- | --- | --- |
| VeriSpoof（\(λ=0.2\)） | 0.1768→0.4119 | 晚起始近零 93.6%→0.6%；总体近零 94.5%→1.0%；误接受 199/200→1/200；错位接受 488/488→60/488 | 2.94%→35.44% | 12.5%→98.0% | 直接检测 EER 32.57%（SFT 29.40%）→22.54%；解释后 EER 50.00%（SFT 35.92%）→30.81%；Winpair 2.0%→84.0% |
| ThinkOmni（\(λ=0.5\)） | 0.3268→0.3563（对单阶段 SFT+CF） | 解释后 EER 4.70%→2.15%；错位接受 488/488→190/488 | 3.12%→33.73% | 12.5%→84.5% | Winpair 3.0%→84.0%；换位 ERS∗ 8.48%→37.46%；方向 AUROC 0.986/0.201→0.967/0.907 |

从主表看，两阶段对齐在两个架构上都改写了“会定位却不会核验” 的组合。VeriSpoof 以对齐前基线为前项时，内域 IoU 从 0.1768 升到 0.4119，换位可靠性从 2.94% 升到 35.44%，配对排序从 12.5% 升到 98.0%，错位声明接受从 488/488 降到 60/488；ThinkOmni 以相应前项比较时，解释后等错误率从 4.70% 降到 2.15%，错位接受从 488/488 降到 190/488，配对排序从 12.5% 升到 84.5%。ThinkOmni 的零阈值校准保留为弱项：配对排序高与所有正负分数跨过零点属于两类指标，早插 0.60 s 的错位声明仍保留 119/200 个正分，Pass0 只有 29.0%。

#### 内域与跨语料柱形汇总

柱形汇总把内域与跨语料并排展示：上排是 PartialSpoof 的定位交并比、原生可靠性与换位可靠性，并标注近零起始率或解释后等错误率；下排是零样本 ADD 2023 的直接检测等错误率、解释后等错误率、原生可靠性和换位可靠性。各模型的主权重与对照权重不同，读图时按各柱对应阶段和条件作横向比较。

![原论文 Figure 4：Phase-II alignment summary for VeriSpoof (2.85B, 0.34% LoRA) and ThinkOmni (7B, 0.11% LoRA) on (a…](/audio-research-portal/images/papers/2612.28147/figure-2-74fc40252afeee8d.png)

*论文图 2：两阶段对齐的内域与跨语料汇总：定位交并比、原生与换位可靠性及检测等错误率（原论文 Figure 4）。*

（a）子图显示 VeriSpoof 的纯 Loc-GRPO 把定位交并比拉到 43.8%，高于两阶段的 41.2% 与 38.2%，但其原生与换位可靠性只有个位数，说明单纯定位奖励仍需第二阶段补上核验；主权重 \(λ=0.2\) 的两阶段配置定位略回撤，换位可靠性升到 35.4%，\(λ=0.5\) 为 37.2%。（b）子图里 ThinkOmni 两阶段 \(λ=0.5\) 的定位交并比为 35.6%，相对单阶段 32.7% 的标注差为 +3.0 个百分点，95% 置信区间为 [+1.5,+4.5] 个百分点，解释后等错误率降至 2.15%。

（c）子图在零样本 ADD 2023 上，VeriSpoof \(λ=0.2\) 的直接检测等错误率为 22.5%，低于基线的 32.6%，换位可靠性为 20.9%，高于 \(λ=0.5\) 的 14.7%，反映权重选择影响阈值校准。（d）子图里 ThinkOmni \(λ=0.5\) 的换位可靠性从基线的 8.5% 升到 37.5%，解释后等错误率从 25.5% 降到 23.8%；两类指标的改善幅度需分别报告，检测等错误率改善为 1.7 个百分点，换位核验改善更大。

### 消融与稳健性：哪些因素隔离了收益，哪些代价仍在

#### 白盒损失与梯度路由的隔离

白盒 AASIST-E2D 的对照直接隔离了接口和梯度路由。只读全局声学统计的判定头，以及仅根据声明是否存在作决定、输入中不含波形的判定头，即使自然等错误率约 8%、定位交并比不低，PVF∗ 也只有 0.00% 与 0.20%；标准教师强制联合训练升到 10.48%，在策略联合训练也只到 13.85%。软加边界相对排序虽把 PVF∗ 推到 86.08%，却把等错误率拉到 15.23%，并把目标声明接受率降到 68.4%；校准型反事实二元交叉熵在主权重 0.20 时为 PVF∗ 81.08%、等错误率 9.47%、ERS∗ 56.86%。若允许反事实梯度进入编码器，可把 PVF∗ 提到 83.76%、等错误率降到 8.26%、IoU 升到 0.546；在切断梯度的版本中，PVF∗ 仍为 81.08%，接近全部核验增益，适合冻结预训练声学前端。

#### 奖励成分、权重和数据筛选的代价

定位阶段的奖励消融说明两个成分都关键。去掉防近零起始惩罚后，VeriSpoof 的近零起始率从 18.0% 回到 73.1%，内域解释后等错误率从 4.35% 升到 7.60%，IoU 从 0.4377 降到 0.3857；去掉覆盖率项后，IoU 降到 0.4121，零样本 ADD 等错误率从 37.32% 升到 40.32%，说明近零起点和窄区间问题属于两类失效。权重呈现校准取舍：VeriSpoof 在主权重增至 1.0 时换位 PVF∗ 只剩 17.19%、Pass0 为 14.5%，而取 0.5 时 Pass0 可到 81.5%，检测与定位表现随权重变化。

对拼接边界和语料筛选的稳健性检查显示收益具有跨接缝稳定性。把双向换位的线性边界淡变从 0 ms 改到 10 ms 和 50 ms，VeriSpoof 的 PartialSpoof 换位 PVF∗ 从 30.96% 变到 30.11%，ADD 2023 从 23.16% 变到 22.90%，方向排序 AUROC 仍高；ThinkOmni 的变化更大，ADD 2023 在 50 ms 时 PVF∗ 从 33.91% 到 40.38%，说明它的核验范围超出硬接缝。对主协议筛掉的静音替换、短于 200 ms 片段和整段伪造，沿用已保存检查点直接推理，VeriSpoof 的筛选前解释后等错误率从 10.50% 降到 7.90%/7.00%，ThinkOmni 从 5.75% 降到 2.26%/3.50%，同时短时和静音子类错误仍高于有声片段。

### 复现边界与部署限制：长思维链延迟、阈值偏移与未验证范围

#### 阈值与自由生成残差

两个范围仍值得单列。第一，零阈值校准随插入位置和语料漂移：ThinkOmni 在主内域有 84.5% 的配对排序，早插 0.60 s 时保留 119/200 个错位正分，Pass0 仅 29.0%；去掉筛选或做官方 A01–A06 到 A07–A19 迁移以及中文 ADD 2023 迁移时，排序常恢复而固定 \(s=0\) 通过率仍偏低。AUROC 与固定阈值通过率需要分开报告，高排序本身只说明相对偏好。第二，第二阶段只训练外部构造的对照前缀，自由生成仍有残差：内域 24 条与保留目标零重叠的非空报告仍全部得到正欺骗分，平均约 +3.21；ADD 2023 上 64/284 条欺骗录音自由生成漏写区间，其中 59 条因此给出真实判定，使解释后的召回低于直接检测。

#### 工程、复现与未验证边界

多段篡改还会暴露奖励的合并倾向。联合区间交并比奖励会让粗 160 ms 步长的 VeriSpoof 把相邻小篡改合成一个大区间，而 40 ms 步长的 ThinkOmni 更能随篡改数增加输出多个区间；段级 F1 或段间间隔惩罚尚未进入主奖励。工程上，合并 LoRA 权重不增加逐词元架构开销，但 ThinkOmni 在平均 3.345 s 的测试片段上完整 E2D 推理需 21,001.2 ms、RTF 6.2776，远慢于实时；VeriSpoof 完整 E2D 为 2,320.4 ms、RTF 0.6936，直接检测模式 258.7 ms、RTF 0.0773。长思维链生成构成主要延迟来源。

主协议过滤掉静音、极短和整段伪造片段，附录的零再训练检查支持结论稳健，静音和短片段子类错误仍高；所有双向换位都在拼接波形上构造，无缝神经修补、流匹配编辑和真实流式场景仍有待验证。原文未披露码率、流式缓存与前瞻窗口，在线服务证据也仍为空缺。作者资源方面，论文描述计划在发表后公开划分清单、评测与对齐代码；本次来源核验没有确认任何作者代码、权重或数据链接当前可直接下载，因此有论文方案只表示方法与评测协议存在，复现可用性以实际核验为准。

最后，说话人互斥的划分只规定训练、验证、测试说话人身份分离，并让宿主与供体留在同一集合；录音内谁在何时说话的时间分离标注属于该划分之外的内容。整体证据支持的是一项受控研究结论：在冻结声学表示时，把区间生成与声明核验拆成两个顺序阶段，能改善定位和双向核验，并在多个测试上保持或降低等错误率；固定阈值稳定性、最慢模型延迟和所有编辑类型仍需后续覆盖。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，PartialSpoof 标注步长 10 ms；白盒 AASIST-E2D 用 4.0 s 窗、16 ms 跳步共 250 帧、每帧 128 维；VeriSpoof 的 Qwen3-ASR 输入窗 8 s，含 52 个活跃音频词元、约 0.16 s 分辨率；ThinkOmni 的 XLS-R 支路约 40 ms 步长。原文未披露音频码率、流式缓存与前瞻窗口，证据均为整段离线评测。
- **训练与评测数据**：主实验为 PartialSpoof v1.2 与 ADD 2023 Track 2。白盒机理实验 8,000 个平衡窗按 70%/10%/20% 依说话人划分；语言模型主实验按 45/6/16 个说话人划分训练/验证/未见测试，训练池含 4,000 条未编辑与 4,000 条位置均衡拼接样本；测试 PS-Paired-2000、PS-Swap-200、ADD-Paired-568、ADD-Swap-100。两个预训练检查点此前都见过 PartialSpoof 官方训练集，ADD 2023 测试集未见。
- **算力与训练耗时**：单块 GPU（图形处理器）NVIDIA A40（48 GB）。AASIST-E2D 训练约 9 分钟/种子、10 轮；VeriSpoof 第一阶段 99.2 分钟、第二阶段 96.4 分钟，监督微调基线 13.4 分钟；ThinkOmni 第一阶段 152.3 分钟、第二阶段 57.1 分钟，监督微调基线 20.1 分钟。原文未报告多卡扩展或总能耗。
- **核心超参数与配置**：第一阶段每组 4 条在线应答，训练采样温度 0.8、top-p=0.95，组标准化优势，漂移正则权重 β=0.04；第二阶段目标/错位/假声明反事实二元交叉熵权重 0.50/0.25/0.25，定位锚 0.25，主权重 0.2（VeriSpoof）与 0.5（ThinkOmni）。LoRA 秩 16、α=32、丢弃率 0.05，仅作用于查询、键、值和输出投影；AdamW 权重衰减 0.01、梯度范数裁剪 1.0、4 步梯度累积，学习率多取 3×10⁻⁵（第一阶段 2×10⁻⁵）。白盒训练 10 轮、学习率 3×10⁻⁴、批大小 16。
- **推理速度与部署开销**：合并 LoRA 后无额外逐词元结构开销。单块 A40 上对 50 条均值 3.345 s 片段：AASIST-E2D 12.3 ms、RTF（实时因子）0.0037、显存 &lt; 2 GB；VeriSpoof 直接模式 258.7 ms、RTF 0.0773，完整 E2D 2,320.4 ms、RTF 0.6936、峰值显存 6.56 GB；ThinkOmni 完整 E2D 21,001.2 ms、RTF 6.2776、峰值显存 23.21 GB。
- **开源产物与协议状态**：论文正文称使用公开的 PartialSpoof v1.2、ADD 2023 Track 2 等评测数据与开放权重预训练模型 VeriSpoof-Base、ThinkOmni-stage2，并称划分清单、受控评测与两阶段对齐代码将在发表后公开。现有证据尚不能确认任何作者代码、权重或数据链接当前可直接下载，因此不能断言已经开源或可一键复现。
- **附录与补充材料要点**：附录 A 在不筛选的 16 说话人 PartialSpoof 集合上零再训练评测静音替换、短于 200 ms、整段伪造等子类：VeriSpoof 的未筛选解释后 EER 从 10.50% 降到 7.90%/7.00%，ThinkOmni 从 5.75% 降到 2.26%/3.50%，但静音和极短子类仍更难。附录 B 的最终层线性探针显示对齐前后真实位置可读性几乎不变（VeriSpoof 0.9234–0.9298，ThinkOmni 0.6401–0.6443），改变的是声明读出方向。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：7.5–8.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.28147v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出 PVF*三路响应分解、ERS*耦合可靠性与双向 Swap 严格排序协议，以等宽位移、真实录音误报和成对方向控制检验声称与裁决是否一致。

- 核心优势：白盒 AASIST-E2D 在三个随机种子及接口、损失和梯度路由多组直接对照中隔离收益来源，并报告均值方差、bootstrap 区间与 Fisher 检验。

- 核心优势：两套异质模型在说话人及供体独立划分、ADD 跨语种、未见攻击和未过滤语音上接受验证，界面、检测与定位主指标多数明显改善，同时保留失败项。

- 主要短板：跨声码器与语言迁移时固定零阈值校准仍弱，官方攻击划分迁移到 ADD 的 Pass0 仅 10.0%–15.0%，Native PVF*也低于匹配单阶段基线。

- 主要短板：收益并非所有指标单调：VeriSpoof 主设置 EER_nat 由 3.50% 略升至 3.55%、目标声称接受数由 422 降至 384，三段以上 EER_nat 由 0.4% 升至 2.2%，ThinkOmni 的 Winpair 也由 85.0% 降至 84.5%。

- 主要短板：固定音频前缀干预与末层线性探针只能证明信息可读及条件裁决依赖，不能恢复自然生成时的完整内部因果链，且无缝神经修补与流匹配编辑尚未测试。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
