---
title: "LLMs for Reliable and Robust Emotion Annotations in Financial Corpora"
date: 2026-12-08
draft: false
tags: [语音情感识别, 提示学习, 评测协议, 主观评测]
categories: [论文速递]
description: "论文以 118 通财报问答为对象，用两阶段提示让 GPT-4o 输出 8 种情绪强度与解释，证明低温更稳定可靠而解释一致性仅提供微弱内部诊断，音频文本化与高温多样性代价明显且专家偏好证据很弱。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07863"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "低温求稳高温求变：财报情感标注的可靠性与解释诊断"
paper_digest_original_title: "LLMs for Reliable and Robust Emotion Annotations in Financial Corpora"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07863v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07863v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07863v1.pdf"
paper_digest_primary_task: "语音情感识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"},{"facet":"method","id":"method.prompt-learning","label":"提示学习"},{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.subjective-evaluation","label":"主观评测"}]
paper_digest_primary_method: "提示学习"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文以 118 通财报问答为对象，用两阶段提示让 GPT-4o 输出 8 种情绪强度与解释，证明低温更稳定可靠而解释一致性仅提供微弱内部诊断，音频文本化与高温多样性代价明显且专家偏好证据很弱。"
paper_digest_reader_sections: [{"heading":"财报问答情感标注为何不存在唯一正确答案","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段提示如何先摘要再逐句标注","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频统计文本化与温度抽样以何种方式介入","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"低温高可靠高温高多样的标注证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"解释一致性与标签一致为何同向但增量有限","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"接地性多模型方向与领域专家偏好的联合检验","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"无金标准下的边界复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jamshed Kaikaus"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Robert J. Brunner"}]
paper_digest_abstract_sha256: "227ec27eb485714796b9c6f3de5e35e420cb801b7926aa602248a46549f9c311"
paper_digest_sidecars: {"citation.bib":{"sha256":"a0f5a693e830e048fdbe98a90f24649d9ac2164bb8a489822e5720eba67d6c4a","url":"/audio-research-portal/client/papers/2026-12-08/2612-07863/citation.bib"},"citation.json":{"sha256":"7ee9f7624126978170088eaa197bb44828d30d5ead4609680d79c3c3b50eda04","url":"/audio-research-portal/client/papers/2026-12-08/2612-07863/citation.json"},"citation.ris":{"sha256":"0d6438deda5b5bbfc69704dd444939f416dd0c9744c4eec55dae0fe483dd9327","url":"/audio-research-portal/client/papers/2026-12-08/2612-07863/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4be04cbba5e2ddf388ffee8cdc9d1a3e09c4487c94fcfdfa14feabbecd659b9d","url":"/audio-research-portal/client/papers/2026-12-08/2612-07863/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "5fe67eea8b84e88bc14092110a50912d62d99c4c4881c0efaedefc5d71dc218c"
paper_digest_api_reader_plan_sha256: "8821690c118c012a398c26b5d7009885a7c83a62b6c2249e59f23dd7d82d3323"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "86312176bacec02a8c1cb0f101d1ff46cdd3f4ae739968c3cb1f6cf7ee6c9b64"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "d7634fdd97c920c4eece297981eef595ebf30459c49ddec1d149b963a236ca9d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0f84c2bdc087dd9bc13ce615e60ccafd7e772acc311eb433ee726642e932a800"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "63d3214e9abfdf2384aacc1bfebf9a207222d43d6f3138fffa4e2c678d9b7d5e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 低温求稳高温求变：财报情感标注的可靠性与解释诊断

> 英文题目：*[LLMs for Reliable and Robust Emotion Annotations in Financial Corpora](https://arxiv.org/abs/2612.07863v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[提示学习](/audio-research-portal/papers/?concept=method.prompt-learning)；[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[人类参与评测](/audio-research-portal/papers/?concept=method.human-evaluation) → [主观评测](/audio-research-portal/papers/?concept=method.subjective-evaluation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.2/10** | 创新 6.1/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 6.5/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Jamshed Kaikaus：机构信息未能在本次解析中与作者逐人可靠绑定
- Robert J. Brunner：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 研究对象是财报电话会议问答段的多轮对话，输入为按说话人区分的话语序列及其转写与录音，输出为每条话语在 8 种情绪上 0 至 3 级强度标注与一条自然语言解释，全 0 视为中性。难点在于情绪判断本就允许多种合理解释，管理层策略性措辞与金融术语进一步扩大分歧，连研究生领域专家之间也不一致。众包标注易受疲劳与模型代写影响而质量下降，转写本身又缺失语调等副语言线索。模型还可能产生与任务无关的延续，使无金标准下的可靠性评估成为核心瓶颈。

**核心思路与方法架构：** 与最接近的双阶段基线相比，本文保留先总结陈述段再逐条标注问答段的总体结构，新增金融分析师角色设定、要求为每个标签给出解释的约束与累积式上下文拼接，并把声学统计量以文本形式注入提示，把解释视为可观测的稳定性诊断而非内心过程的忠实记录。对一条话语的实际走向是转写与降噪音频先经强制对齐切分，再计算音高、响度与 1 至 4 号梅尔频率倒谱系数的均值及音高响度变异系数并与文本拼接。同一提示以零样本方式调用冻结的 GPT-4o 三次，固定 `top_p` 为 1.0 而温度在 0、\(10^{-6}\)、0.1、0.5 与 1.0 间取值，输出结构化标签与解释。后续比较仅在相同提示与温度内进行，以分离声学增量与随机性影响。

**关键实验与核心代价：** 在 118 通电话共 4093 条话语上每种配置生成 12279 次标注，文本提示在温度 0 时整体强度序相似度为 0.98 而温度 1.0 时为 0.89，Krippendorff α 从 0.91 降至 0.59，解释的 SBERT 余弦从 0.91 降至 0.77 而 TF-IDF 从 0.55 降至 0.15，音频提示在同温度下略低但趋势相同。系统层面解释相似度与标注可靠性呈 0.92 至 0.99 的 Spearman 相关但同受温度驱动。固定配置内每话语掩码后解释一致性与标签一致性的 Kendall τb 在 0.1 及以下温度为 0.12 至 0.19 而高温不超过 0.05。50 通电话 1270 条话语的偏好研究中两种提示的混合效应选择概率为 0.49，95 % 置信区间为 0.46 至 0.52，未见可靠偏好，低温度相对高温度为 0.53，区间为 0.51 至 0.55，但因选项顺序固定无法排除位置效应，参与者间名义 α 仅 0.09 与 0.06。代价方面每 100 条话语耗时文本版约 4 分钟、音频版约 4.5 分钟，高温度下出现 9 例失控延续，原文未报告人工 MOS 与 UTMOS、DNSMOS、ViSQOL 等神经代理分数。

**适用边界与深读导览：** 结论仅在提示与温度固定且以重复输出稳定性为目标时成立，不证明标注正确，也未与保留分歧的人类参照比较，声学仅为整条话语均值会丢失时序动态且未按说话人与录音通道归一化，偏好顺序未随机化且音频数据因许可无法共享，追加模型的高温度定义与 GPT-4o 并不等价。欲复核序相似度与 α 公式、掩码与自助法细节及分情绪与接地分析，可查阅下文方法概述与实验结果中的公式与表格说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 财报问答情感标注为何不存在唯一正确答案

财报电话会议的问答段兼具日常口语与财务术语，高管常以策略性措辞淡化负面信息，分析师追问又带有立场与情绪。同一句话在不同语境下可被读出期待、担忧或信任，先前研究显示领域专家之间也会出现实质分歧。论文因此把任务定位为主观标注，不追求唯一金标准，而是刻画标注在重复采样下是否稳定可靠。

形式化上把一通问答看作话语序列，每句话附带说话人与多通道信息，模型在时刻 t 只能看到不带标签的左文上下文。这种设定贴近实时参会，只能依据已说内容判断当前发言，避免以后文倒推。标签空间固定为 8 种成对情绪，强度取 0 到 3 的有序等级，全部为 0 时视为中性，从而同时保留类别与程度信息。

为说清输出形状，论文先定义每个话语的标签集合，其中 \(e\) 为 8 种情绪之一，\(y_{t}(e)\) 为其强度，\(\mathcal{E}\) 为情绪全集，\(\mathcal{I}\) 为 0 到 3 的有序集。该目标要求对每种情绪都给出存在与否及强度，而不是只选一个最像的类别。

\[Y_{t}=\big\{(e,y_{t}(e))\mid e\in\mathcal{E},y_{t}(e)\in\mathcal{I}\big\}\text{.}\]

该集合式的直觉在于允许多情绪共存也允许全部缺席，覆盖正负样本以免模型忽略稀有情绪。若 3 次重复标注都把 8 个强度判为一致，则集合完全相同。若在愤怒上差 3 档而其余相同，则按后文序数相似只在该维度受罚。下游每个情绪可独立做有序回归或二分类，稀有如厌恶与悲伤仍能被评估，这正是多标签强度的工程意义。

### 两阶段提示如何先摘要再逐句标注

方法沿用两阶段模板并加入专家角色与解释要求。阶段一要求模型以财务分析师身份把陈述段压缩在 500 词以内，阶段二逐句标注问答，每次构造包含陈述摘要、参会人名单、全部前文话语与当前话语的新提示。全程零样本，不给示范，输出限定为 JSON，包含 8 个强度与一段简短解释。每次调用都重生成摘要，因此重复差异同时来自摘要与标注 2 级。

下图为纯文本两阶段提示的形态，上框为阶段一摘要指令，下框为阶段二标注指令，中间虚线框为摘要，右侧红色长箭头表示摘要注入，粉色底纹标出专家身份与解释要求等改动处，底部为 JSON 输出格式。

[![原论文 Figure 1：Example of the Two-Stage Prompt.](https://arxiv.org/html/2612.07863v1/figure_1-twostage_cumulative_v2_highlighted_r2.png)](https://arxiv.org/html/2612.07863v1/figure_1-twostage_cumulative_v2_highlighted_r2.png)

*论文图 1：两阶段纯文本提示结构：阶段一摘要陈述段并注入阶段二逐句标注（原论文 Figure 1）。*

图中显示阶段二先回顾摘要与前文，再审视当前转写，最后按 0 到 3 的李克特量表逐情绪定级并说明理由。累积式构造弥补了接口无记忆的缺陷，但也使提示平均长达 4,433.16 个词，远长于约 119.18 个词的解释。预测函数把当前话语、说话人与左文上下文映射为标签集合，参数为底层大模型，标注时不使用未来话语与真实标签。

\[\hat{Y}_{t}=f(u_{t},s_{t},C_{t};\theta).\]

该函数的统计直觉是条件预测而非联合生成，左文只提供语境不提供监督。其中 \(u_{t}\) 为当前转写，\(s_{t}\) 为说话人，\(C_{t}\) 为此前话语与说话人序列。若上下文为空则退化为单句分类，上下文越长则指代与话题连贯越重要。语料来自许可的 118 通电话，共得到 4,093 个话语，下表列出问答整体与单话语的说话人、句数、词数与时长均值与标准差。

| Subset Attribute | per Earnings Call (Q&A) | per Utterance |
| --- | --- | --- |
|  |  |  |
| # of Speakers | 11.74 ± 2.96 | – |
| # of Utterances | 34.69 ± 11.47 | – |
| # of Sentences | 202.52 ± 38.57 | 5.84 ± 4.98 |
| # of Tokens | 4239.92 ± 721.24 | 122.24 ± 112.50 |
| Duration (sec.) | 1451.71 ± 252.57 | 41.85 ± 38.96 |

表中每通问答平均有 11.74±2.96 位说话人与 34.69±11.47 个话语，平均 202.52±38.57 个句子与 4,239.92±721.24 个词，时长约 1,451.71±252.57 秒。单话语平均 5.84±4.98 个句子与 122.24±112.50 个词，时长约 41.85±38.96 秒，但标准差接近均值，说明长短悬殊，长话语的声学均值会抹平动态。

### 音频统计文本化与温度抽样以何种方式介入

纯文本版只给转写与上下文，音频增强版在第二阶段同时嵌入当前句与所有前文句的声学统计。特征来自 openSMILE 的 eGeMAPS，取音高与响度的算术均值及变异系数，外加 MFCC 1 到 4 的均值，基于降噪后音频按话语平均。做法保留了可放入提示的副语言线索，但把整句压缩为几个数字，丢失了随时间起伏的形态，也未按说话人基线或录音增益归一化。

抽样侧固定 top_p 为 1.0，只变动温度 0、10−6、0.1、0.5、1.0。温度接近 0 时集中于最高概率词，取值 1.0 时分布更平坦。每个配置对每个话语采样 3 次，共 12,279 次生成，GPT-4o 每 100 个话语约 4 分钟，音频版约 4.5 分钟。温度因此成为可控的多样性旋钮，音频则成为是否引入声学措辞的开关。

下图只截取第二阶段的音频相关改动，粉色底纹标出历史话语附带音频、前文统计与当前句统计及解释需结合声学等句子，底部列出均值与变异系数的占位符，历史话语以同样格式拼接在三横线之间。

[![原论文 Figure 2：Example of the Two-Stage Audio Prompt.](https://arxiv.org/html/2612.07863v1/figure_2-twostage_cumulative_audio_v2_highlighted_r2.png)](https://arxiv.org/html/2612.07863v1/figure_2-twostage_cumulative_audio_v2_highlighted_r2.png)

*论文图 2：音频增强提示改动：历史与当前话语均附带音高响度与 MFCC 统计（原论文 Figure 2）。*

图中显示占位符包括平均音高、音高变异系数、平均响度、响度变异系数与 MFCC 1 到 4 均值，模型实际见到的是数字而非波形，只能做文本层面的联想。原文允许结合前文相对解读，但未做显式归一化，基线高低与通道差异可能被误读为情感，这构成后文音频版一致性略降的一个可能机制。

### 低温高可靠高温高多样的标注证据

#### 系统内与系统间比较分工

系统内比较聚焦同一配置下三次重复之间的一致性，用于刻画解码随机性带来的波动，系统间比较则度量不同提示或不同温度之间标注分布的偏移，用于分离音频信息与随机性各自的贡献。对照设计上以纯文本两阶段提示为音频增强提示的对照，温度序列覆盖 0 到 1.0 的 5 个取值，同一话语在每种配置下均生成 3 次标注，从而保证比较条件对齐。

粒度上区分整体强度与整体情绪两个视角，整体强度把 8 种情绪的 0 到 3 强度视为有序等级，强调差一档与差三档的惩罚不同，整体情绪则忽略强度只看选出的情绪集合，强调集合重叠与包含关系。前者用序数相似度量两两贴近程度，后者用基于集合距离的 Alpha 评估可靠性，两者互补而非重复。序数相似先选出至少一方判为存在的情绪子集，对其中每个情绪取强度差绝对值除以 3 再平均。

\[\text{ORD}(A,B)=1-\frac{1}{|E^{*}|}\sum_{e\in E^{*}}\frac{|A_{e}-B_{e}|}{3}\text{,}\]

该式的直觉是按距离比例惩罚，未出现与强烈出现差 3 档罚满分，未出现与弱出现差 1 档只罚三分之一。其中 \(A_{e}\) 与 \(B_{e}\) 为两标注集在情绪 \(e\) 上的 0 到 3 强度，分母 3 为最大可能差。极端两标注完全相同时得 1.0，全部差满档时得 0.0。下游对 3 次重复两两求均值得到系统内相似，热图对角线因此普遍不低于 0.89，即使温度 1.0 时仍有 0.89。

#### 从相似度到可靠性估计

\[\displaystyle\alpha \displaystyle=1-\frac{\overbrace{\frac{1}{N}\sum_{c\in M}\sum_{\begin{subarray}{c}k\in M\\ c\neq k\end{subarray}}o_{ck}\,\delta(c,k)^{2}}^{D_{o}}}{\underbrace{\frac{1}{N(N-1)}\sum_{c\in M}N_{c}\Big(\sum_{\begin{subarray}{c}k\in M\\ c\neq k\end{subarray}}N_{k}\,\delta(c,k)^{2}\Big)}_{D_{e}}}\text{,}\]

Alpha 进一步扣除偶然一致，分子为观测分歧，分母为期望分歧，结果 1 为完全可靠，0 为不可靠，负值为系统性分歧。论文用基于序数距离的 Alpha，0.80 以上视为高可靠。该统计把实际分歧与随机打乱下的分歧相比，偶然猜中不加分。每个系统包含 4,093 个话语各自的 3 次重复，共 12,279 次生成，估计基础因此相同。

下表为 10 个 GPT-4o 系统的系统内指标总览，覆盖纯文本与音频增强在 0 到 1.0 的 5 个温度点，包含序数相似、两种 Alpha、3 类解释相似与失败计数，可直接对比温度与音频的主效应。

| Annotation System Prompt | Annotation System temperature | Overall- Intensity ORD | Overall- Intensity α | Overall- Emotion α | Explanation Similarity TF-IDF | Explanation Similarity Doc2Vec- DBOW | Explanation Similarity SBERT | Failures |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Two-Stage | 0 | 0.98 | 0.91 | 0.88 | 0.55 | 0.80 | 0.91 | 0 |
| Two-Stage | 10−6 | 0.98 | 0.91 | 0.88 | 0.51 | 0.79 | 0.90 | 0 |
| Two-Stage | 0.1 | 0.98 | 0.90 | 0.87 | 0.45 | 0.77 | 0.89 | 0 |
| Two-Stage | 0.5 | 0.94 | 0.75 | 0.70 | 0.26 | 0.66 | 0.82 | 0 |
| Two-Stage | 1.0 | 0.89 | 0.59 | 0.53 | 0.15 | 0.53 | 0.77 | 3 |
| Two-Stage Audio | 0 | 0.98 | 0.91 | 0.87 | 0.52 | 0.78 | 0.90 | 0 |
| Two-Stage Audio | 10−6 | 0.98 | 0.91 | 0.88 | 0.50 | 0.77 | 0.90 | 0 |
| Two-Stage Audio | 0.1 | 0.97 | 0.89 | 0.85 | 0.44 | 0.75 | 0.88 | 0 |
| Two-Stage Audio | 0.5 | 0.94 | 0.74 | 0.68 | 0.24 | 0.63 | 0.82 | 0 |
| Two-Stage Audio | 1.0 | 0.89 | 0.57 | 0.50 | 0.13 | 0.49 | 0.77 | 6 |

在所展示完整原表中，温度 0 到 0.1 的强度 Alpha 约 0.89 到 0.91，情绪 Alpha 约 0.85 到 0.88，序数相似约 0.97 到 0.98。温度 0.5 时强度 Alpha 降至 0.74 左右，温度 1.0 时降至 0.57 到 0.59，情绪 Alpha 降至 0.50 到 0.53。音频版在同温度下略低约 0.01 到 0.02，失控延续仅出现在温度 1.0，提示高温是实用边界。

执行顺序上先对同一话语的 3 次强度向量求两两序数相似再平均，得到该话语的系统内一致，再跨全部话语汇总为系统得分，Alpha 则在全部话语上统一估计期望分歧。音频特征以话语均值形式写入提示第二阶段，不改变标签空间与投票规则，因此音频与纯文本的差异可归因于输入信息而非评价口径变化。高温下分歧多为强度上的小幅浮动，而非情绪集合的整体替换，这与序数相似保持高位而 Alpha 明显下滑的形态一致。

### 解释一致性与标签一致为何同向但增量有限

#### 词法结构语义 3 类表示

解释无法用离散一致性直接衡量，论文用 3 类向量刻画词法、结构与语义。TF-IDF 强调稀有词重叠，Doc2Vec-DBOW 捕捉词分布与话题结构，SBERT 经自然语言推理微调捕捉语义相近。同一系统三次解释两两求余弦相似，系统间同理。拟合时对大小写标点停用词做常规处理，SBERT 长文本按 384 词窗口步长 192 平均。余弦相似为两向量点积除以范数乘积，取值在负 1 到 1 之间。

两类向量模型按模型分别拟合，同一模型的解释在两种提示与全部温度上共同参与拟合，保证跨配置可比，用于接地的第二套模型还额外纳入话语、任务指令与话语加标注复合文本。TF-IDF 取单个词为单元并做平滑加权与归一化，Doc2Vec-DBOW 取 150 维向量、5 个负样本与 50 轮训练，且不设最低词频，从而保留低频情感词的分布信号。

\[\displaystyle\text{cosine\_sim}(v_{x_{i}},v_{x_{j}})=\frac{v_{x_{i}}\cdot v_{x_{j}}}{\|v_{x_{i}}\|\,\|v_{x_{j}}\|}\text{,}\]

#### 系统级散点与等级相关

其几何直觉是看夹角而非长度，同向为 1，正交为 0，反向为负 1。其中 \(v_{x_{i}}\) 与 \(v_{x_{j}}\) 为两段解释的向量，分母消除长度影响。极端用词完全重叠则 TF-IDF 接近 1，语义相同但换词则仅 SBERT 保持高位。下图为六宫格散点，横轴为 3 类解释相似，纵轴为序数相似与 Alpha，圆点为纯文本三角为音频，颜色由深蓝经浅蓝灰到橙红表示温度升高。

[![原论文 Figure 5：Comparison of GPT-4o annotation reliability and explanation similarity.](https://arxiv.org/html/2612.07863v1/figure_5-correlation_plot_horizontal_big_r2.svg)](https://arxiv.org/html/2612.07863v1/figure_5-correlation_plot_horizontal_big_r2.svg)

*论文图 5：GPT-4o 标注一致性随解释相似变化的六宫格散点与等级相关系数（原论文 Figure 5）。*

图中点群由右上低温区向左下高温区展开，系统内单色点与系统间杂色点趋势一致。Spearman 系数在 0.92 到 0.99 之间，TF-IDF 与 SBERT 对 Alpha 的系统内相关达 0.99。但两类相似都随温度同降，相关主要反映共享的温度依赖，不能证明解释稳定独立带来标签可靠。为剥离温度混杂，论文在每个固定配置内做逐话语分析，标签一致为该话语 3 次两两序数相似均值。

#### 固定配置内的逐话语关联

解释一致为掩码情绪与强度词后 SBERT 相似均值，掩码占比每系统 8.1% 到 16.5%，用 Kendall τb 度量等级关联并按电话自助得区间。掩码覆盖 8 种情绪及其词形变化、强度等级与相关修饰词以及跟在等级词后的 0 到 3 数字，不直接命名情绪或强度的普通词则予以保留，从而避免解释与标签的字面重叠虚增关联。下表为 10 个 GPT-4o 系统的逐话语估计与区间，覆盖两种提示在 5 个温度下的完整对比，可核对低温效应是否稳定。

| Annotation System | Annotation System | Kendall’s τb | Kendall’s τb |
| --- | --- | --- | --- |
| Prompt | temperature | Estimate | 95% CI |
| Two-Stage | 0 | 0.193 | [0.169,0.217] |
| Two-Stage | 10−6 | 0.162 | [0.140,0.184] |
| Two-Stage | 0.1 | 0.123 | [0.100,0.145] |
| Two-Stage | 0.5 | 0.045 | [0.024,0.065] |
| Two-Stage | 1.0 | 0.046 | [0.025,0.067] |
| Two-Stage Audio | 0 | 0.171 | [0.149,0.193] |
| Two-Stage Audio | 10−6 | 0.152 | [0.129,0.175] |
| Two-Stage Audio | 0.1 | 0.127 | [0.103,0.149] |
| Two-Stage Audio | 0.5 | 0.031 | [0.008,0.053] |
| Two-Stage Audio | 1.0 | 0.008 | [−0.015,0.031] |

在所展示完整原表中，温度 0 时 τb 为 0.193 与 0.171，温度 0.1 时为 0.123 与 0.127，区间不含零。温度 0.5 时降至 0.045 与 0.031，音频 1.0 时为 0.008 区间含零。即使三标注完全相同时解释仍有 0.06 到 0.07 的标准差，汇总回归显示解释每高一个标准差标签一致仅高 0.12 个标准差，约 0.006 的序数相似。

该弱关联在公司层自助与未掩码的 3 种向量下依然为正，说明并非特定切分或特定相似度量带来的偶然现象。低温下解释变化不能用于预测高温下多数投票是否翻转，加入掩码后解释一致对不稳定性的预测增量在曲线下面积与对数损失上均不超过 0.002，区间均包含零，因此只宜视为稳定性诊断而非正确性证据。

### 接地性多模型方向与领域专家偏好的联合检验

#### 接地目标与基线设计

接地性把每段解释与 3 类目标比相似：话语本身、任务指令、话语加预测标签，另采同领域无关公司话语做基线。因全提示平均远长于解释，直接比全提示会稀释，聚焦目标更可信。提示平均约 4,433 词而解释平均约 119 词，任务指令段平均约 376 词，长度差异决定了必须拆出话语与指令等聚焦成分。基线明确排除同一公司的话语，避免说话人与议题重叠带来虚高相似。

[![原论文 Figure 6：Explanation grounding for GPT-4o.](https://arxiv.org/html/2612.07863v1/figure_6-explanation_quality_big_r2.svg)](https://arxiv.org/html/2612.07863v1/figure_6-explanation_quality_big_r2.svg)

*论文图 6：三类向量下解释与话语、任务指令及话语加标注目标的相似度以及无关话语基线对比（原论文 Figure 6）。*

图中实心柱高于底部阴影基线，说明解释并非通用金融空话。TF-IDF 约 0.11 到 0.16，Doc2Vec 约 0.50 左右，SBERT 约 0.60 左右。引入音频后与纯话语的相似下降约 0.09，任务指令相似反而持平或微升，高温下词汇与结构接地下降约 0.10 而语义仍高。竖线为跨对标准差，语义行标准差较大而词汇行绝对值较低，反映不同话语在措辞层面分散但在含义层面集中。

#### 跨模型方向性复核

多模型检验只看方向是否迁移，不追求跨模型数值可比。Llama 3.3 与 Claude Sonnet 4.6 保持提示实质内容不变，仅调整分隔符、系统与用户分工及输出格式的附加说明，以适配各自部署要求。温度只取 0.1 与 1.0 两档，其中 1.0 在 GPT-4o 为中间值，在新模型为部署上限，因此只做模型内比较。下表展示 Llama 3.3 与 Claude Sonnet 4.6 各测两种提示在 0.1 与 1.0 下的表现。

| Annotation System Model | Annotation System Prompt | Annotation System temperature | Overall- Intensity ORD | Overall- Intensity α | Overall- Emotion α | Explanation Similarity TF-IDF | Explanation Similarity Doc2Vec- DBOW | Explanation Similarity SBERT | Failures |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Llama 3.3 | Two-Stage | 0.1 | 0.99 | 0.95 | 0.94 | 0.68 | 0.68 | 0.90 | 0 |
| Llama 3.3 | Two-Stage | 1.0 | 0.98 | 0.92 | 0.91 | 0.59 | 0.59 | 0.86 | 0 |
| Llama 3.3 | Two-Stage Audio | 0.1 | 0.99 | 0.94 | 0.93 | 0.61 | 0.60 | 0.89 | 0 |
| Llama 3.3 | Two-Stage Audio | 1.0 | 0.98 | 0.90 | 0.86 | 0.52 | 0.52 | 0.85 | 0 |
| Claude Sonnet 4.6 | Two-Stage | 0.1 | 0.99 | 0.95 | 0.95 | 0.71 | 0.74 | 0.93 | 0 |
| Claude Sonnet 4.6 | Two-Stage | 1.0 | 0.98 | 0.93 | 0.92 | 0.57 | 0.62 | 0.89 | 0 |
| Claude Sonnet 4.6 | Two-Stage Audio | 0.1 | 0.99 | 0.96 | 0.95 | 0.69 | 0.70 | 0.93 | 0 |
| Claude Sonnet 4.6 | Two-Stage Audio | 1.0 | 0.98 | 0.93 | 0.92 | 0.55 | 0.58 | 0.90 | 0 |

在所展示完整原表中，2 模型序数相似约 0.98 到 0.99，强度 Alpha 约 0.90 到 0.96，语义相似约 0.85 到 0.93，均高于 GPT-4o 同温度词汇相似。高温下解释相似下降但语义接地保持，TF-IDF 与 Doc2Vec 对任务目标下降而 SBERT 稳定。2 模型在最高支持温度下均无失控延续，需注意 1.0 在 GPT-4o 为中间值，在新模型为部署上限，量级不可直接对比。

失控延续的 9 例全部出现在 GPT-4o 温度 1.0，表现为有效解释闭合后继续生成与任务无关的文本，分析时已剔除延续部分而保留闭合前的有效解释。新模型在对应上限温度下未见此类延续，但因采样区间含义不同，不能据此断言新模型更稳健。音频增强下词汇与结构接地下降而语义接地稳定，说明措辞变化大于含义偏移。

#### 专家偏好的混合效应估计

偏好研究在 50 通中共 1,270 个话语上做两组对比，每话语经多数投票得到候选集。对比 1 同温 0.1 比较提示类型，对比 2 同音频比较 0.1 与 1.0。顺序固定 A 在前，未随机，参与者为商科研究生，未告知标签来源，注意力检查用天然相同标签对。下表为基于不同标签话语的二选一统计与混合效应估计，覆盖二项检验与参与者间一致性。

| Analysis | Analysis | Comparison 1 | Comparison 2 |
| --- | --- | --- | --- |
| Exact Binomial Test | # of Responses | 1,910 | 2,351 |
| Exact Binomial Test | System A Selected | 937 | 1,247 |
| Exact Binomial Test | System A Share | 0.491 | 0.530 |
| Exact Binomial Test | 95% CI | [0.468,0.513] | [0.510,0.551] |
| Exact Binomial Test | p-value | 0.423 | 0.003 |
| Mixed-Effects Model | Estimate | 0.490 | 0.531 |
| Mixed-Effects Model | 95% CI | [0.463,0.518] | [0.508,0.555] |
| Participant IRR | Nominal α | 0.094 | 0.062 |
| Participant IRR | 95% CI | [0.060,0.131] | [0.034,0.091] |

在所展示完整原表中，对比 1 选 A 份额为 0.491，混合效应估计为 0.490，区间包含 0.5，无可靠偏好，参与者间名义 Alpha 仅 0.094。对比 2 选低温份额为 0.530，估计为 0.531，区间为 0.508 到 0.555，名义显著但与选项位置混杂，参与者间 Alpha 仅 0.062。两标签多只差一种情绪一档，偏好与可靠性度量的是不同性质。

### 无金标准下的边界复现前提与选型建议

本研究的结论严格限定为内部稳定性而非客观正确。没有独立人工参照时，可靠性、解释一致性与接地性、偏好分别回答是否稳定、是否切题、相对更喜欢哪套，稳定系统即使恒输出也能得高分。解释被当作可观测的输出制品，其一致性在固定配置内与标签一致弱相关，但掩码后效应小且不能预测高温不稳定，不能视为内部推理的忠实轨迹。

#### 稳定性与解释诊断的分工

两阶段提示承担不同的信息组织功能。第一阶段以财务分析师角色在 500 词以内总结陈述环节，第二阶段对问答环节逐句标注，每句均以前文话语、说话人信息与已生成的总结为条件累积构造，并在同一输出中给出情感标签与简短解释。第二阶段每次调用均重新生成总结，因此 3 次重复采样之间的差异同时包含总结与标注两个环节的波动，而非仅来自单句判断。

标注可靠性的比较条件同样分层设置。文本两阶段提示作为音频增强提示的对照，温度序列覆盖 0、10 的负 6 次方、0.1、0.5 与 1.0 五档并固定核采样阈值为 1.0，每种配置对 4,093 条话语各采样 3 次。标签侧以序号相似度度量强度差异，以克里普多夫阿尔法校正偶然一致，解释侧分别以词频逆文档频率刻画用词重叠，以分布式词袋刻画结构分布，以语句嵌入刻画语义相近，再以余弦相似度汇总系统内与系统间的一致性。

声学表示的边界同样明确。句级均值抹平长句动态，未做说话人基线与录音增益归一化，基线差异可能被误读为情感。特征来自降噪音频并允许结合前文相对解读，但提示未强制归一化。后续可尝试句内分箱、按说话人与通话归一化，或直接使用原始音频的多模态模型，以检验文本化统计是否低估了副语言的作用。

#### 执行过程与复现边界

复现需注意三件事分开判断。数据因许可不能共享，代码与权重原文未披露，系统不可直接运行。无模型训练阶段，只有提示推理与 3 次采样，成本已报告，温度范围跨模型不可比，偏好顺序未随机。118 次电话共 4,093 条话语的运行时约为每 100 条 4 分钟至 4.5 分钟，偏好研究在 50 次电话的 1,270 条话语上以多数投票合成候选标签，注意力检查与时长筛查后保留了有效提交。

工程上若求稳定应选 0 到 0.1 低温，音频增强在一致性与偏好上均未显示收益且增加成本，高温 1.0 仅适合需要多样解读的探索。低温下序号相似度保持在 0.97 以上而阿尔法仍高于 0.85，偏好研究中两种提示类型无可靠差异，低温相对高温仅有小幅偏好且与选项位置混杂，因此稳定性、切题性与偏好应联合报告而非以单一指标代替正确性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率与帧长原文未披露，音频经降噪后按话语求均值与变异系数，含音高响度与 MFCC 1-4，无说话人归一化
- **训练与评测数据**：118 通财报电话问答共 4,093 个话语，662 位发言人，40 家公司，50 通用于偏好研究共 1,270 个话语，数据获许可不可共享
- **算力与训练耗时**：GPT-4o 经 OpenAI 接口调用，Llama 3.3 与 Claude Sonnet 4.6 经 Azure 部署，无模型训练阶段，GPU 型号与数量原文未披露
- **核心超参数与配置**：温度取 0、10−6、0.1、0.5、1.0，top_p 固定为 1.0，零样本，每话语重复采样 3 次，Doc2Vec 向量 150 维负采样 5 次迭代 50 轮
- **推理速度与部署开销**：每 100 个话语约 4 分钟，音频增强版约 4.5 分钟，延迟吞吐显存与参数量原文未披露
- **开源产物与协议状态**：原文未披露代码与权重下载，数据因许可不能共享，偏好平台与附录流程有文字说明但不可直接运行
- **附录与补充材料要点**：附录含整体情绪与逐情绪可靠性、提示长度统计、高温失控延续、偏好筛选与多模型适配细节及逐话语掩码与不稳定性预测

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.07863v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：任务形式化与ORD、Krippendorff α、MASI公式及掩码自助法完整自洽，评测分层清晰可核对。

- 核心优势：118通4093条话语每配置12279次生成，文本音频同温对照与五档温度分离随机性，规模扎实。

- 核心优势：系统层Spearman与话语层掩码Kendall τb及接地基线与偏好注意力检查配套，诊断链条完整。

- 主要短板：声学仅取整条话语均值丢失时序动态且未按说话人与录音通道归一化，方法假设受损。

- 主要短板：偏好选项顺序固定无法排除位置效应且参与者间名义α仅0.09与0.06，听测协议存在缺口。

- 主要短板：第一方代码权重数据集均无公开链接且许可数据明确cannot be shared，无可验证官方产物。

---

[← 返回 2026-12-08 音频研究日报](/audio-research-portal/posts/2026-12-08/)
