---
title: "Integrating Contextual Embeddings into Evaluation of Expressive MIDI Piano Performances"
date: 2026-12-15
draft: false
description: "单音符统计忽略音符间依赖而难以选型，上下文嵌入的核分布距离与逐样本伪评分在保持对齐自由的同时逼近人工排序，但多样性与感知权重仍需权衡。"
tags: ["评测协议", "自监督学习", "模型评估", "音乐", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "表情丰富的 MIDI 钢琴演奏该如何评价"
paper_digest_original_title: "Integrating Contextual Embeddings into Evaluation of Expressive MIDI Piano Performances"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-184"
paper_digest_workbench_source_sha256: "2c8381f3a40ba3ccbbed31c336647b30b25e67542e8c26bbc254b786c31ae3cf"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_184.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1Qjkv2lAIwrdrDH3Bu7bJ7K5i2O8H7lV5&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "单音符统计忽略音符间依赖而难以选型，上下文嵌入的核分布距离与逐样本伪评分在保持对齐自由的同时逼近人工排序，但多样性与感知权重仍需权衡。"
paper_digest_reader_sections: [{"heading":"单音符统计为何难以刻画整首演奏的相似性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从乐谱与演奏集合到整体嵌入的评价流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"核距离与逐样本伪评分的构造直觉","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"采样步数、多样性与听感排序的主结果","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"合成扰动下的敏感性与上下文检验","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、适用范围与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Skolkovo Institute of Science and Technology, Russia"],"name":"Dmitrii Gavrilev"},{"affiliations":["Skolkovo Institute of Science and Technology, Russia"],"name":"Ilya Borovik"},{"affiliations":["Peachnote GmbH, Germany"],"name":"Vladimir Viro"}]
paper_digest_abstract_sha256: "0b8d9ea32d0a9a24b70a6cef578793aef5e6f92a5879b0e6b46cff4634eeb37d"
paper_digest_sidecars: {"citation.bib":{"sha256":"520bdae9863eadbee445bf28312e4d39253e723c8ae15b077e1a01fe80bd0718","url":"/audio-research-portal/client/papers/2026-12-15/conference-c4ed72e0fbd0e65a87dd6e80/citation.bib"},"citation.json":{"sha256":"d21682017e19fb65dbe7ce17c712d009e09fb80abdb1094e2b1d4b5ef937942a","url":"/audio-research-portal/client/papers/2026-12-15/conference-c4ed72e0fbd0e65a87dd6e80/citation.json"},"citation.ris":{"sha256":"d50f80dddd8573bfb6528405b9e348b7727d0c8bd27559e717a5ca56689df896","url":"/audio-research-portal/client/papers/2026-12-15/conference-c4ed72e0fbd0e65a87dd6e80/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8a7a9485c6ca57d86698f607335c8d81a141248af54ea7a26d54b74d0eb75f78","url":"/audio-research-portal/client/papers/2026-12-15/conference-c4ed72e0fbd0e65a87dd6e80/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-184"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_184.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1Qjkv2lAIwrdrDH3Bu7bJ7K5i2O8H7lV5&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c3e5cc5380fc24f9e4a668ca9c610a4620d3b078eeffc6fdd6188966084c3c87"
paper_digest_api_reader_plan_sha256: "9fb3dce453a25464d65f6c819b339f568479c0a2e3eb5d9fe2d30cb38bfd0b78"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f16910712e264b58e5d51e09ed86a171c086a8d3d1a25223bbdfe99c9b6a749d"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "b18071f5e3d82475cfb41576efc14532f318dd814d6e1f042480b754efd7170b"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "91f762703239c19480fbaa4383733d94f422a166858a628c24e6d809c1f5ff76"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "baca3ae06b81c26af6e332ab877c84a60f8331ff2db4edfc4fc2fdf550cdce12"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 表情丰富的 MIDI 钢琴演奏该如何评价

> 英文题目：*Integrating Contextual Embeddings into Evaluation of Expressive MIDI Piano Performances*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-184`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_184.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1Qjkv2lAIwrdrDH3Bu7bJ7K5i2O8H7lV5&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 6.9/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 6.8/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Dmitrii Gavrilev：Skolkovo Institute of Science and Technology, Russia
- Ilya Borovik：Skolkovo Institute of Science and Technology, Russia
- Vladimir Viro：Peachnote GmbH, Germany

## 📌 核心摘要

**问题与瓶颈：** 研究对象是富有表现力的 MIDI 钢琴演奏评估，输入为音符级乐谱特征序列 y 与演奏特征序列 x（含音高、力度、起止时间等 MIDI 事件），目标是衡量评估演奏集 X~ 与参考演奏集 X 的分布相似度。主流的属性限定路线一次只听一个表现侧面，且多依赖音符级精细对齐或脱离乐谱聚合统计，因而忽略音符间依赖并难以扩展。Pearson 相关与重建误差等逐音符比较无法同时刻画保真度与多样性，单步 PianoFlow 在音符起始间隔等属性上出现接近 1 的组内相关而呈现模式坍缩，使推理步数等超参数难以通过单一属性选定。

**核心思路与方法架构：** 与最接近的属性基线相比，实质增量是保留属性统计的同时，引入预训练 MIDI 特征提取器的上下文嵌入作为感知代理，并以无对齐核方法度量分布。沿一条 MIDI 演奏样本看，系统先将变长演奏切分为定长片段，CLaMP3 以类 BERT 编码后平均池化，Aria 取每片段结束符的最后隐状态再跨片段平均，得到丢弃时间维的全局向量 ψ(x)，评估时仅前向提取，论文未说明微调与冻结细节，推断为冻结使用，评估本身为离线而非流式。分布度量上，高斯核 \(k(x, x') = \exp(-\|\psi(x)-\psi(x')\|^2 / 2\sigma^2)\) 将欧氏距离映射到再生核空间，σ 取参考集嵌入间中位距离，核音乐距离为 \(\alpha = 100\) 缩放的无偏 MMD 平方估计，核演奏距离则改为按乐谱取平均的 AMMD，σ 改取乐曲内中位距离以屏蔽曲目间大距离。逐样本伪评分复用同一空间，分别试验跨集核均值、与分乐曲均值 \(\mu_y\) 的马氏距离及其相对与边缘变体，协方差跨乐曲共享并以 Ledoit-Wolf 收缩估计，以此直击单属性不可加总与需对齐的根因。

**关键实验与核心代价：** 在 29 首测试曲、23 名听众和 810 条评分构成的 145 个生成样本听测中，按乐曲平均的 Kendall τB 显示，Aria 的相对马氏距离在自然度上为 0.51 ± 0.13，与等权重聚合相关的 0.51 ± 0.09 并列该列最高。在同一听测的表情维度上，Aria 的相对马氏距离为 0.45 ± 0.10，高于聚合相关的 0.43 ± 0.12。在以测试集为参考的模型比较中，自然度平均意见分 MOS 下 PianoFlow-2 为 3.55，高于 M2M 的 1.79。在同一划分、Aria 嵌入的 KMD (↓) 上，PianoFlow-128 为 1.4，低于 M2M 的 24.8。在同一指标上人类排序第一的 PianoFlow-2 回升至 13.2，呈现保真度与多样性的权衡代价。在以验证集为参考时，CLaMP3 的 KMD (↓) 从 -0.11 变为 12.46 ± 0.10，方向越低越好，负值源于无偏估计。在同一设置下速度组间相关 (↑) 仅从 0.69 变为 0.68 ± 0.01，几乎不变，显示深度指标对上下文搬运敏感而单属性相关不敏感。

**适用边界与深读导览：** 结论成立前提是西方古典独奏钢琴曲目、ASAP 与 ATEPP 合并并以 PDMX 替换部分乐谱、经 Parangonar 重对齐且缺失音符经线性插值补齐的划分，持续踏板未单独建模而折叠为时值延长，论文未覆盖其他文化、体裁与多乐器场景。CLaMP3 与 Aria 的比较同时改变预训练数据、架构与池化方式，只能报告联合差异而无法孤立归因。深读时值得重点核查按乐谱条件化的 KPD 如何在曲目不均衡下分离保真度与多样性，以及 Aria 与 CLaMP3 在暂停、错位与速度搬运三类扰动下的敏感性差异如何对应人类对时值与力度失真的不同容忍。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/realfolkcode/pereval/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单音符统计为何难以刻画整首演奏的相似性

表情丰富的 MIDI 钢琴演奏评价长期依赖单个音符的 timing、velocity 与 duration 等属性统计。研究者把演奏拆成孤立音符分别度量 tempo、loudness 与 articulation，再把各属性聚合成分数。这种做法一次只能听见一个表情侧面，无法表达音符之间的先后依赖，也难以把多种属性压缩成可用于模型选择的单一标量。

原文把问题形式化为给定音符级乐谱特征序列 \(y\)，假设存在表情演奏特征序列 \(x\) 的分布，\(x\) 的每个元素对应音高、力度、起音与止音等属性。记乐谱集合为 \(Y\)，被评演奏集合为 \(\tilde{X}\)，参考演奏集合为 \(X\)，目标是度量 \(\tilde{X}\) 与 \(X\) 的分布相似性，例如比较初学者诠释与大师参考，或判断生成渲染是否逼真。踏板建模被略去并以延长时值近似，\(x\) 与 \(y\) 长度可能因漏音、颤音与装饰音而不同，对齐不必完美。

属性可以在音符、起音、拍、小节与时间窗等多层结构上聚合，记 \(\phi_{i}(x)\) 为演奏 \(x\) 的第 \(i\) 个属性单元，例如 VirtuosoNet 用拍级聚合计算 tempo。重建误差直接比较参考集，但依赖属性单位且不经标准化难以聚合成标量，也无法刻画样本多样性。Pearson 相关系数取值在 \([-1,1]\) 之间且无量纲，原文按乐曲先平均再跨曲平均以平衡每首乐曲的贡献，集间比较度量跨集接近程度，集内比较排除 \(x=\tilde{x}\) 后反映多样性。KL 散度比较属性边缘分布且无需对齐，但把每个属性单元孤立看待而无组合上下文。

只看集间相关容易误导模型选择。单步生成的样本可能与人工高度相关，却因彼此几乎相同而缺乏多样性，集内相关接近 1。不同属性收敛速度不同，难以用一个步数同时调好。为此原文引入自监督符号音乐模型的上下文嵌入作为感知代理，Aria 与 CLaMP3 把整首演奏映射为全局向量，核方法无需音符对齐且对上下文扰动敏感，逐样本的马氏距离则试图给出与人工评分对齐的伪评分。

### 从乐谱与演奏集合到整体嵌入的评价流程

原文把预训练 MIDI 特征抽取器当作感知代理，两种编码器都实现映射 \(\psi:X\to R^{d}\) 并丢掉时间维。这样既免去音符级对齐的计算负担，又能直接使用欧氏距离。CLaMP3 支持多乐器与文本、音频、ABC 记谱、MIDI 等多模态，先对固定长度片段做类 BERT 编码再平均池化。Aria 是在表情钢琴大语料上预训练的自回归变换器，取每块结束符的最后隐状态再跨块平均。两者都是先分块再融合得到全局向量，但前者偏向跨模态检索对齐，后者偏向生成式上下文建模。

下表完整转写原文对属性指标与深层指标的能力划分，行是 10 种方法，列是保真度、多样性、无需对齐、乐谱感知、上下文与逐样本六个维度，勾选表示具备该能力，阅读时注意勾选只是定性划分而非数值排序。

|  | Fidelity | Diversity | Alignment-free | Score-aware | Contextual | Per-sample |
| --- | --- | --- | --- | --- | --- | --- |
| Reconstruction error | ✔ | ✘ | ✘ | ✔ | ✘ | ✔ |
| Inter-correlation | ✔ | ✘ | ✘ | ✔ | ✘ | ✔ |
| Intra-correlation | ✘ | ✔ | ✘ | ✔ | ✘ | ✘ |
| KL Divergence | ✔ | ✔ | ✔ | ✘ | ✘ | ✘ |
| Fréchet Music Distance | ✔ | ✔ | ✔ | ✘ | ✔ | ✔ |
| Kernel Music Distance | ✔ | ✔ | ✔ | ✘ | ✔ | ✔ |
| Kernel Performance Distance | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ |
| Mahalanobis Distance | ✔ | ✘ | ✔ | ✔ | ✔ | ✔ |
| Relative Mahalanobis Distance | ✔ | ✘ | ✔ | ✔ | ✔ | ✔ |
| Marginal Mahalanobis Distance | ✔ | ✘ | ✔ | ✘ | ✔ | ✔ |

该表显示只有 Kernel Performance Distance 在六列全部勾选，Mahalanobis 系列具备逐样本能力但不刻画多样性，KL 散度虽无需对齐且兼顾保真度与多样性，但不感知乐谱也无上下文与逐样本能力。Fréchet Music Distance 与 Kernel Music Distance 具备上下文但不感知乐谱，容易受曲目不均衡影响。集内相关只反映多样性，集间相关与重建误差只反映保真度且均需对齐。

按端到端数据流跟随一个具体样本，取测试集中某一首乐曲的一次 MIDI 演奏 \(x\) 及其对应乐谱 \(y\)。\(x\) 先被切成固定长度片段，每段经 Aria 或 CLaMP3 编码为向量，再跨段平均为 \(d\) 维全局嵌入 \(\psi(x)\)，原文未披露 \(d\) 与分块长度。多个 \(\psi(x)\) 按乐曲分组或全局汇合，分别送入核均值差异或马氏距离得到标量，标量越低表示分布越接近，取反后可作相似度参与模型选择。由于是符号域，原文未给出采样率、帧长、步长、码率与通道数，1 秒音频张量类比不适用，只能以音符事件与片段数为单位跟踪形状变化。

### 核距离与逐样本伪评分的构造直觉

Kernel Music Distance 建立在最大均值差异之上，使用嵌入上的高斯核，带宽 \(\sigma\) 取参考集嵌入间距离的中位数。无偏估计包含两项集内平均相似度减去 2 倍跨集相似度，理论上特征核可描述任意阶矩，分布相等当且仅当 Hilbert 空间均值嵌入重合。原文再乘以全局常数 \(\alpha=100\) 以改善可读性，记为 KMD，数值越低越好。该量同时反映保真度与多样性，且不假设椭圆分布，也不像 Fréchet 距离那样有样本量与模型相关偏置。

Kernel Performance Distance 进一步考虑乐谱与演奏的显式依赖。KMD 全局汇合所有乐曲，热门曲目演奏数量不均衡会主导结果，且学好联合分布不等于忠于乐谱。KPD 按每首乐谱分别计算 KMD 再对 \(|Y|\) 平均，即平均最大均值差异，带宽改为同乐曲内距离的中位数，避免跨曲大距离污染核值，同样乘以 100 重缩放。变量类型上，\(N\) 与 \(M\) 为样本量，\(k(x,x^{\prime})\) 为核相似度，输出标量送往模型排序，相等时不另设动作，方向一律越低越好。

逐样本伪评分假设嵌入空间距离编码语义差异。一种做法是把 KPD 退化为单个 \(\tilde{x}\) 与同曲参考集的平均交叉核距离。另一种是分乐曲马氏距离，\(\mu_{y}\) 为同曲均值，\(\Sigma\) 为跨曲共享协方差，以 Ledoit-Wolf 收缩估计同曲协方差再加权平均，缓解冷门曲目协方差估计不准，直觉是按同曲通道相关性重缩放各维贡献。Relative Mahalanobis Distance 再减去到边缘分布的距离以削弱无关通道，边缘距离本身即 Marginal Mahalanobis Distance，可在参考集缺失该曲时使用，协方差在训练集估计。

训练时间方向与反向采样的区分在此很关键。Aria 按时间正向自回归训练，推理逐块生成。PianoFlow 把音符特征看作连续变量学习去噪向量场，推理用欧拉法解常微分方程，从噪声出发反向生成，函数求值次数越多去噪越充分。VirtuosoNet 用图神经网络加循环网络建模分层依赖，M2M 用类 BERT 语言模型单步解掩码。宏平均与按样本合并也须分开，Pearson 集间按乐曲内配对平均再跨曲平均，KPD 按乐曲分别算核距离再平均，听感 Kendall τB 按乐曲分别算再平均，三者都是先分曲再平均以免热门曲目主导，而逐样本伪评分只评价单次演奏的质量与真实感。

### 采样步数、多样性与听感排序的主结果

评测协议与公平性前提须先讲清。数据合并 ASAP 与 ATEPP 古典钢琴并以 PDMX 对应乐谱替换子集，经 Parangonar 重对齐，对缺失音符从周围上下文线性插值。训练集 6,263 个演奏，验证集 698 个演奏共 46 首不同乐曲，测试集 732 个演奏共 49 首不同乐曲，验证集与测试集曲目不相交。论文写明被评模型为 VirtuosoNet、M2M 与 PianoFlow，前两者使用各自仓库提供的检查点，尚无法确认当前是否仍可获取，PianoFlow 在训练划分重训以模拟验证集超参选择。

听感测试取测试集 29 首乐曲，分 10 轮在线进行，每段 15 秒随机播放并以大钢琴音色渲染，评价自然度与表现力 7 点量表。测试覆盖 5 种配置共 145 个生成演奏，招募 23 位参与者得到 810 个人工评分，每演奏平均得平均意见分。距离类伪评分取反为相似度后，按乐曲计算 Kendall τB 再平均，比较时须在同一乐曲划分与同一指标下对照双方模型名与数值。

#### 采样步数与分布距离的变化

下面先看 PianoFlow 推理步数与深层分布距离的关系，导读时抓住版式，上行为 Aria，下行为 CLaMP3，左中右依次为 Fréchet Music Distance、Kernel Music Distance 与 Kernel Performance Distance，横轴为推理步数 2 的幂，纵轴为距离且越低越好，均为单条蓝色折线。

[![原论文 Figure 2：The values of deep feature metrics (↓) vs the number of PianoFlow inference steps.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5e996be970d/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5e996be970d/figure-1.png)

*论文图 1：随 PianoFlow 推理步数变化的深层分布距离，上行为 Aria，下行为 CLaMP3，数值越低越好（原论文 Figure 2）。*

该图上行 Aria 三幅子图均非从最左端单调下降，最左点分别约 153、约 9.2 与约 97，在 \(2^1\) 处升至峰值约 181、约 11.7 与约 102 后再下降趋平。下行 CLaMP3 左图从约 41 单调下降至约 32.7，中图起点约 8.0，在 \(2^1\) 处升至约 8.2 的峰值后再降至约 6.7，右图从约 102 降至 \(2^7\) 处约 72.5 后在末点微升至约 73.0。因此下排 3 条曲线并非都以最左端为高点严格单调，中图先升后降与右图末点回升是必须指明的例外。整体仍呈随步数增加而下降的趋势，与流匹配模型预期一致。

深层距离的分工在于同时反映保真度与多样性。核音乐距离比较不相交乐曲集合的整体分布，核演奏距离按乐曲平均后再汇总，避免曲目数量不均与热门乐曲主导评价。两者均用高斯核与中位距离启发式带宽并乘以 100 重缩放以便阅读，推理方向是用欧拉法求解常微分方程，步数越多去噪越充分。

下面看传统相关的对照，导读时区分上下行，上行为人工与生成的集间相关，下行为生成集内蓝色与真实集内红色，左中右依次为 IOI、Velocity 与 Duration 相关，横轴为函数求值次数，蓝色带为生成波动范围，红色带为真实波动范围。

[![原论文 Figure 1：(Top) Inter-set correlations between human and generated performances.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5e996be970d/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5e996be970d/figure-2.png)

*论文图 2：随函数求值次数变化的集间相关与集内相关，上行比较人工与生成，下行比较生成集内与真实集内（原论文 Figure 1）。*

上行三列集间相关均随步数增加而下降，IOI 从约 0.80 缓降至约 0.78，Velocity 从约 0.52 降至约 0.38，Duration 从约 0.69 降至约 0.58。下行集内相关揭示代价，左列 IOI 蓝色从约 0.96 在 \(2^8\) 处降至约 0.86，接近红色真实约 0.85。中列 Velocity 蓝色从约 0.99 骤降，在 \(2^3\) 附近穿越红色真实约 0.63 后略低。右列 Duration 蓝色从约 0.99 降至约 0.75，始终高于红色真实约 0.67。单步时集内接近 1 表明模式坍塌，只看集间会误以为步数越少越好，必须集间与集内联合判断。

集间与集内相关分工不同，前者度量生成与人工在同一乐谱下的平均接近程度，后者度量同一集合内部样本的多样性。论文用排除自身配对后的平均相关表示多样性，理想目标是生成集内接近真实集内，而非越低越好。不同属性收敛速度不同，IOI 最接近真实，Duration 始终偏高，说明单一属性无法决定步数取舍。

#### 逐样本评分与模型排序

下表转写听感均值与各指标在测试集上的模型对比，列按人工排序为 M2M、VirtuosoNet、PianoFlow-128、PianoFlow-16 与 PianoFlow-2，行覆盖自然度、表现力、KL 散度、集间与集内相关及深层距离，箭头标明越高越好或越低越好，阅读时同一指标内逐列比较而不在不同量纲间相减。

|  | M2M | VirtuosoNet | PianoFlow-128 | PianoFlow-16 | PianoFlow-2 |
| --- | --- | --- | --- | --- | --- |
| Naturalness (↑) | 1.79 | 2.88 | 3.12 | 3.24 | 3.55 |
| Expression (↑) | 2.30 | 3.07 | 3.35 | 3.51 | 3.63 |
| IOI KLD (↓) | 0.034 | 0.016 | 0.010 | 0.022 | 0.027 |
| Velocity KLD (↓) | 0.023 | 0.131 | 0.021 | 0.028 | 0.079 |
| Duration KLD (↓) | 0.221 | 0.027 | 0.002 | 0.011 | 0.090 |
| IOI Inter-Corr. (↑) | 0.68 | 0.82 | 0.82 | 0.82 | 0.84 |
| Velocity Inter-Corr. (↑) | 0.25 | 0.55 | 0.49 | 0.51 | 0.60 |
| Duration Inter-Corr. (↑) | 0.36 | 0.30 | 0.49 | 0.50 | 0.58 |
| IOI Intra-Corr. (↓) | 0.86 | 0.97 | 0.92 | 0.93 | 0.97 |
| Velocity Intra-Corr. (↓) | 0.67 | 0.94 | 0.71 | 0.74 | 0.93 |
| Duration Intra-Corr. (↓) | 0.68 | 0.75 | 0.75 | 0.79 | 0.95 |
| FMDAria (↓) | 302 | 236 | 37 | 72 | 173 |
| KMDAria (↓) | 24.8 | 17.7 | 1.4 | 4.5 | 13.2 |
| KPDAria (↓) | 137 | 120 | 45 | 69 | 113 |
| FMDCLaMP 3 (↓) | 72 | 51 | 30 | 32 | 37 |
| KMDCLaMP 3 (↓) | 24.9 | 17.1 | 9.7 | 10.3 | 11.5 |
| KPDCLaMP 3 (↓) | 125 | 114 | 88 | 92 | 107 |

人工自然度为 M2M 1.79、VirtuosoNet 2.88、PianoFlow-128 3.12、PianoFlow-16 3.24 与 PianoFlow-2 3.55，表现力为 2.30、3.07、3.35、3.51 与 3.63，排序一致且后者整体略高。换到 IOI 集间相关为 0.68、0.82、0.82、0.82 与 0.84，与人工排序基本一致。换到 Velocity 集间相关为 0.25、0.55、0.49、0.51 与 0.60，VirtuosoNet 高于 PianoFlow-128 与 PianoFlow-16，打破人工排序。深层距离一致给出 M2M 最差但 PianoFlow 变体顺序倒置，例如 FMDAria 最低为 PianoFlow-128 的 37 而非听感最优的 PianoFlow-2 的 173，KMDAria 最低同样为 1.4，原文解释为多样性水平不同。KL 散度各属性最优分属不同模型，未能给出统一选型结论。

细看代价侧，集内相关越低并不直接代表越好，需以接近真实为参照。M2M 的 Velocity 集内为 0.67 与 Duration 集内为 0.68，看似多样但其集间相关仅 0.25 与 0.36，说明偏离乐谱约束。VirtuosoNet 的 IOI 集内高达 0.97，Velocity 集内高达 0.94，表明样本间过于相似。PianoFlow-128 在三项深层距离上均为同系列最低，而听感最优的 PianoFlow-2 反而距离最高，提示分布层面与逐样本层面可能背离，选型时须同时报告两类指标。

### 合成扰动下的敏感性与上下文检验

扰动实验用于检验嵌入是否既对错误敏感又对微小对齐误差鲁棒，且能否捕捉单属性统计看不见的上下文。验证集与测试集曲目不相交，扰动施加于验证集并以验证集或测试集为参考，暂停概率以百分比计，暂停时长取 0.1 秒与 1 秒，音符位移取 0 至 20 个音符，速度搬运在 5 次独立随机下平均。这种设计把时间规整性、乐谱忠实度与跨属性耦合分开考察。

#### 音符位移下的对齐鲁棒性

下面先看本次收到的第一幅位移图，导读时注意图文关系，证据清单中该编号图注称横轴为合成暂停概率且蓝橙线对应 0.1 秒与 1 秒暂停，但本次收到像素横轴为位移长度且图题为三类深层距离，左中右依次为 Fréchet、核音乐与核演奏距离，蓝色为 Aria，橙色为 CLaMP3。

[![原论文 Figure 3：The dependency of FMD and KMD on the probability of synthetic pauses η (in percents).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5e996be970d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5e996be970d/figure-3.png)

*论文图 3：本次收到像素横轴为位移长度的深层距离变化，蓝色为 Aria，橙色为 CLaMP3（原论文 Figure 3）。*

按像素实际内容解读，左幅 Fréchet 距离从 0 出发随位移增至约 0.6，Aria 在 5 个与 10 个音符处分别约 0.23 与约 0.42，高于 CLaMP3 的约 0.16 与约 0.30。中幅核音乐距离维持在约负 0.11 至约负 0.094 之间，Aria 从约负 0.100 升至约负 0.094，CLaMP3 从约负 0.112 升至约负 0.096，负值源于无偏估计，表明位移后仍近乎不可区分。右幅核演奏距离中 Aria 从约负 10.2 平缓升至约负 8.2，CLaMP3 从约负 12.1 陡峭升至约负 5.8，两线在约 7 至 8 个音符附近交叉，起点与终点各不相同，并非都从负 12 到负 6。该像素未见以暂停概率为横轴的面板，暂停敏感性结论须以原文文字为准。

下面看第二幅位移图，导读时同样抓住三列版式，横轴同为 0 至 20 个音符，纵轴左幅约 0 至 0.6，中幅约负 0.1125 至负 0.094，右幅约负 12 至负 6，蓝色仍为 Aria，橙色仍为 CLaMP3，可与上一幅逐点对照。

[![原论文 Figure 4：The dependency of deep feature metrics on the note shift.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5e996be970d/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/a5e996be970d/figure-4.png)

*论文图 4：随音符位移长度变化的深层距离，蓝色为 Aria，橙色为 CLaMP3，横轴为 0 至 20 个音符（原论文 Figure 4）。*

该图左幅两线从 0 共同出发，在 20 个音符处分别约 0.61 与约 0.59，Aria 全程略高。中幅 Aria 从约负 0.1001 经 5 个音符约负 0.0977 与 10 个音符约负 0.0971 升至约负 0.094，CLaMP3 从约负 0.112 经约负 0.108 与约负 0.1045 升至约负 0.096，后者斜率更大。右幅 Aria 从约负 10.25 经 5 个音符约负 9.3 与 10 个音符约负 8.6 后趋平至约负 8.2，CLaMP3 从约负 12.1 经约负 9.8 与约负 8.1 升至约负 5.8。单调上升但绝对量级小，支持分块平均对小位移鲁棒的判断。

#### 速度搬运下的上下文敏感性

下表转写把验证集音符力度搬运自另一诠释后的前后对比，行为 IOI、Velocity、Duration 集间相关与两类嵌入的深层距离，列为搬运前与搬运后，搬运后为 5 次独立随机的平均并带波动，分别以验证集与测试集为参考，方向箭头保留越高越好或越低越好。

|  | Before corruption | After corruption |
| --- | --- | --- |
| IOI Inter-Correlation (↑) | 0.87 | 0.87 |
| Velocity Inter-Correlation (↑) | 0.69 | 0.68 ± 0.01 |
| Duration Inter-Correlation (↑) | 0.72 | 0.72 |
| FMDAria (↓) against validation | 0 | 13.82 ± 1.35 |
| KMDAria (↓) against validation | −0.11 | 0.48 ± 0.10 |
| KPDAria (↓) against validation | −11.59 | 3.37 ± 1.51 |
| FMDCLaMP 3 (↓) against validation | 0 | 52.40 ± 0.47 |
| KMDCLaMP 3 (↓) against validation | −0.11 | 12.46 ± 0.10 |
| KPDCLaMP 3 (↓) against validation | −13.53 | 78.36 ± 0.30 |
| FMDAria (↓) against test | 153.77 | 157.12 ± 1.09 |
| KMDAria (↓) against test | 5.97 | 6.07 ± 0.08 |
| FMDCLaMP 3 (↓) against test | 47.48 | 96.15 ± 0.36 |
| KMDCLaMP 3 (↓) against test | 7.03 | 21.68 ± 0.11 |

相关系数几乎不变，IOI 集间相关搬运前后同为 0.87，Duration 同为 0.72，Velocity 从 0.69 变为 0.68 ± 0.01，微降可用对齐不完美解释。换到深层距离则一致增大，以验证集为参考时 FMDAria 从 0 增至 13.82 ± 1.35，KMDAria 从负 0.11 增至 0.48 ± 0.10，KPDAria 从负 11.59 增至 3.37 ± 1.51。以测试集为参考时 FMDCLaMP 3 从 47.48 增至 96.15 ± 0.36，KMDCLaMP 3 从 7.03 增至 21.68 ± 0.11。CLaMP3 增幅远大于 Aria，但原文指出人类对力度随机的敏感度低于 tempo 与 articulation，大幅上升不必然代表更优，只证明深层指标捕捉了属性序列固定时仍存在的跨属性耦合变化。

### 假设边界、适用范围与复现前提

#### 适用对象与对齐处理

方法先限定可比对象。研究只覆盖西方古典独奏钢琴，踏板建模被简化为延长音符时值，另设时间网格的踏板变化未单独建模。数据合并了 ASAP 与 ATEPP 两套古典钢琴演奏，并以 PDMX 对应乐谱替换其中一部分，再用 Parangonar 重做乐谱与演奏的音符对应。转录错误、演奏错音与对应失败都会造成缺音，缺失音符的表情属性由周围上下文线性插值补齐。划分后训练集含 6263 个演奏，验证集含 698 个演奏与 46 首乐曲，测试集含 732 个演奏与 49 首乐曲，验证集与测试集乐曲互不相交。

嵌入提取与分布假设构成另一层边界。两种嵌入都把演奏切成定长片段再平均，CLaMP3 对片段做双向编码后平均池化，Aria 取每段结束符的末层隐状态再跨段平均，全局向量因此丢失细粒度时序。弗雷歇音乐距离假设分布由均值与协方差完全刻画，乐曲聚类可能违背该椭圆假设，已有研究还指出其样本量与模型相关偏置。核距离以中位距离定带宽，音乐核距离比较互不相交的乐曲集合，演奏核距离按乐曲求平均后再平均，重缩放系数取 100 以改善可读性。

#### 听感条件与逐样本评分边界

听感验证只在受限条件下成立。听测从测试集取 29 首乐曲的 145 个生成演奏，用大钢琴音色渲染成 15 秒片段并随机播放，参与者在自然度与表现力两个维度按 7 级量表打分。比较对象为 M2M、VirtuosoNet 与 2 步、16 步和 128 步的 PianoFlow，共招募 23 位参与者得到 810 个评分。一致性按乐曲平均的 Kendall 等级相关计算，距离类评分先翻转符号再比大小，部分估计的 95% 置信区间半宽超过 0.1，说明小样本下排序仍有不确定性。

逐样本评分的构造直接影响结论。马氏距离按乐曲估计均值，并跨乐曲共享加权协方差，以 Ledoit-Wolf 收缩缓解小样本协方差估计不稳，相对形式再减去边缘分布距离以抑制无关通道。Aria 经该处理后自然度相关升至 0.51，边缘形式在训练集估计协方差以模拟参考集中缺失对应乐曲，此时 CLaMP3 仍保持 0.42 左右而 Aria 回落至 0.24。深层分布指标排序一致但在 PianoFlow 不同步数变体上与人工最优错位，保真度与多样性须联合解读，神经代理不能替代人工听测。

#### 扰动响应与复现前提

扰动实验也划定了适用范围。把力度搬运到另一演奏后，起始间隔、力度与时长的组间相关几乎不变，弗雷歇音乐距离与核距离却同时上升，CLaMP3 上升幅度大于 Aria，但人耳对力度随机性的敏感度本就低于速度与发音。合成停顿实验显示 Aria 对 0.1 秒与 1 秒停顿都呈线性响应，CLaMP3 对 1 秒停顿响应明显而对短停顿较迟钝。删去开头 0 至 20 个音符的错位模拟中三类深层指标增长缓慢，核估计的负值来自无偏性，说明近乎不可区分。

工程复现须区分已给与未给的前提。论文脚注给出了 Pereval 仓库链接，所给材料只证明论文提到该链接，未确认当前可达性与可运行状态。VirtuosoNet 与 M2M 使用各自仓库提供的检查点，PianoFlow 在训练划分上重训并以欧拉法改变函数求值次数。带宽分别取参考集中位距离与同曲中位距离，重缩放取 100。原文未披露硬件型号、训练耗时、嵌入维度与分块长度，所给材料未见附录，复现时应先核对划分与插值再固定上述取值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号 MIDI 域无采样率与帧率概念，试听用 15 秒片段，合成暂停时长为 0.1 秒与 1 秒，音符位移为 0 至 20 个音符，PianoFlow 推理步数为 2 次、16 次与 128 次等，原文未披露音频采样率与实时系数。
- **训练与评测数据**：合并 ASAP 与 ATEPP 古典钢琴数据并以 PDMX 对应乐谱替换子集，经 Parangonar 重对齐并对缺失音符线性插值，训练 6,263 个、验证 698 个、测试 732 个演奏，验证 46 首、测试 49 首，听感测试取测试集 29 首。
- **算力与训练耗时**：VirtuosoNet 与 M2M 使用各自仓库提供的检查点，PianoFlow 在训练划分重训以模拟验证集选参，原文未披露设备型号数量与训练步数耗时。
- **核心超参数与配置**：高斯核带宽取参考集嵌入间中位距离，KPD 取同乐曲内中位距离，重缩放系数为 100，推理用欧拉法解常微分方程，协方差用 Ledoit-Wolf 收缩加权平均，一致性用 Kendall τB 且距离取反为相似度。
- **推理速度与部署开销**：PianoFlow 以函数求值次数权衡速度与质量，步数越多多样性越好但集间相关下降，原文未披露延迟与显存等实测开销。
- **开源产物与协议状态**：论文脚注给出 Pereval 仓库链接，尚无法确认当前是否公开可用，权重与可运行状态尚无法确认，需以原文说明为准。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：表情维度相对马氏距离 Aria 达 0.45±0.10 高于聚合相关 0.43±0.12，自然度 0.51±0.13 与聚合相关并列最高，且去除相对项后降至 0.34±0.13 证相对校正必要。

- 核心优势：分布层面 PianoFlow-128 的 KMD Aria 低至 1.4 远低于 M2M 的 24.8，且速度搬运下 CLaMP3 的 KPD 从 -13.53 升至 78.36±0.30 而 IOI 组间相关保持 0.87 不变，证深度指标上下文敏感性。

- 主要短板：人工最优 PianoFlow-2 自然度 MOS 达 3.55 却在 KMD Aria 上回升至 13.2，较最优 1.4 高 11.8 构成与人工排序不一致的退化负结果。

- 主要短板：Aria 与 CLaMP3 比较同时改变预训练数据架构与池化只能报告联合差异，且 VirtuosoNet 与 M2M 用外部检查点而 PianoFlow 重训练混杂训练条件差异。

- 主要短板：听测仅 29 首曲 5 种系统变体 23 人与 810 条评分泛化裕度有限，且合成暂停错位与速度搬运均无对应人类感知验证，结论外推受限。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
