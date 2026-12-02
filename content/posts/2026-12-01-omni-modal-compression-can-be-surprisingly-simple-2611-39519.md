---
title: "Omni-modal Compression can be Surprisingly Simple"
date: 2026-12-01
draft: false
tags: [音视频问答, 模型压缩, 音视频, 高效推理, 全模态模型]
categories: [论文速递]
description: "针对全模态大模型因数千音视频令牌导致推理开销大而启发式压缩的额外开销反而抵消加速的问题，简单全模态压缩以时间均匀的编码器显著性加多样性覆盖与中间层文本查询精炼，在 35% 到 15% 保留率下保持问答与多轮对话质量并在 30B 规模实现 1.66 倍加速，代价是需精细拆分预算且个别基准仍略低于未压缩基线。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.39519"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "均匀分配与中间精炼实现简单全模态压缩"
paper_digest_original_title: "Omni-modal Compression can be Surprisingly Simple"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.39519v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.39519v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.39519v1.pdf"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.compression","label":"模型压缩"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"model_family","id":"model_family.omni-multimodal","label":"全模态模型"}]
paper_digest_primary_method: "模型压缩"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对全模态大模型因数千音视频令牌导致推理开销大而启发式压缩的额外开销反而抵消加速的问题，简单全模态压缩以时间均匀的编码器显著性加多样性覆盖与中间层文本查询精炼，在 35% 到 15% 保留率下保持问答与多轮对话质量并在 30B 规模实现 1.66 倍加速，代价是需精细拆分预算且个别基准仍略低于未压缩基线。"
paper_digest_reader_sections: [{"heading":"长音视频输入为何让全模态大模型变慢","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"均匀时间覆盖与中间层精炼构成的两阶段框架","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"编码器显著性与多样性覆盖如何选出首批令牌","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"预算拆分与中间层文本查询精炼的执行细节","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"问答长生成与多轮对话中的精度与加速表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"解码开销归因与混合比例等部件的消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现条件与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["National University of Singapore"],"name":"Zhiyuan Liang"},{"affiliations":["USC"],"name":"Pengcheng Wang"},{"affiliations":["Independent"],"name":"Jianyu Zhang"},{"affiliations":["Independent"],"name":"Jiashu Yang"},{"affiliations":["HKUST"],"name":"Wangbo Zhao"},{"affiliations":["National University of Singapore"],"name":"Yang You"}]
paper_digest_abstract_sha256: "10e655424429afb816bd62c4c06810ce4d89797f167193722d9e9e8cc0bed3f2"
paper_digest_sidecars: {"citation.bib":{"sha256":"f8864e1252ce8c8e26596b0c08c9de10bf4a75499e1ca6701714b3f3f6391aca","url":"/audio-research-portal/client/papers/2026-12-01/2611-39519/citation.bib"},"citation.json":{"sha256":"39d0f8a335a0c4efa57b8e70a043cc88b965f7490e705039fc58e6a6db12cc6a","url":"/audio-research-portal/client/papers/2026-12-01/2611-39519/citation.json"},"citation.ris":{"sha256":"bde792cc40db8126f74b45dee2b94d3e6996258cde2089fcf29410c55aa96b9a","url":"/audio-research-portal/client/papers/2026-12-01/2611-39519/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"49687e4efa0d49c83ec6e3a4217979c38700fb801761d599f60e447b7fa4fcc7","url":"/audio-research-portal/client/papers/2026-12-01/2611-39519/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "6b3873ea1d2beb887b87b27f13c2a2477e768a0daaad6a080d2cc19d2373ce21"
paper_digest_api_reader_plan_sha256: "bef186689e239c83bbd0dc892a4e958eb3c42918f8382870a128a1bfc214daf4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "aba67330f11076ade710b273e64c0f16e88fbe88a947c6d306b9946530a95ef1"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "836d65cdbd3893b7e463b0da62fdc9e162c60efb0f4f5b71ac919a8397719e59"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9d7c20bf4b7dace36fae7099f78a110fb268cab0e85b898997620cba85a7beff"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e765a5078ad8aea8f195a38c84428b39e8f594cc85c0bef266627148ae20ace6"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 均匀分配与中间精炼实现简单全模态压缩

> 英文题目：*[Omni-modal Compression can be Surprisingly Simple](https://arxiv.org/abs/2611.39519v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **模型家族**：[多模态模型](/audio-research-portal/papers/?concept=model_family.multimodal) → [全模态模型](/audio-research-portal/papers/?concept=model_family.omni-multimodal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 6.3/10 | 技术严谨 7.4/10 | 实验充分 8.3/10 | 清晰度 5.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 8.4/10


## 👥 作者与机构

- Zhiyuan Liang：National University of Singapore
- Pengcheng Wang：USC
- Jianyu Zhang：Independent
- Jiashu Yang：Independent
- Wangbo Zhao：HKUST
- Yang You：National University of Singapore

## 📌 核心摘要

**问题与瓶颈：** 全模态大语言模型需将音视频片段转换为数千词元并送入大语言模型层，导致推理开销剧增。现有压缩多依赖启发式关键帧选择、跨模态词元配对与模型内额外打分，这些步骤本身引入不可忽略的瓶颈，甚至抵消加速收益。现代加速如 FlashAttention-2 并不物化注意力矩阵，使依赖完整注意力矩阵的打分难以高效落地。已有评测多集中于 3B / 7B 模型在 35% 到 45% 保留率下的短答案选择题，对长文生成、多轮对话、15% 到 20% 激进压缩与 30B 级扩展考察不足。

**核心思路与方法架构：** 与显著帧加权与配对压缩不同，SOC 保留均匀时间覆盖并仅依赖模型内在显著性做选择。SOC 为免训练两阶段框架，所有编码器与大语言模型参数保持冻结。第一阶段利用各模态编码器末层注意力显著性与特征多样性覆盖，在每个时间网格内按显著性保留约 0.7 比例词元并以最远距离填充剩余槽位，音频做窗口归一化后全局排序选择。第二阶段在模型中层利用文本问题查询的注意力对上下文做一次精炼，多轮对话共享第一阶段并按轮独立精炼。定制 Triton 内核复用行对数和指数统计避免物化矩阵，并与 vLLM 集成实现端到端加速。

**关键实验与核心代价：** 在 Daily-Omni 基准上 Qwen2.5-Omni-3B 模型 35% 保留率下 SOC 准确率为 62.9，高于 OmniPrune 的 61.7 与 OmniZip 的 59.5，其中 WorldSense 上 SOC 与 OmniZip 并列 45.8；在 LVOmniBench 上 SOC 为 33.2，高于满保留基线的 33.0。在 15% 激进压缩下 Daily-Omni 上 SOC 为 59.1，高于 OmniPrune 的 56.9。7B 模型 35% 下 SOC 在 Video-MME 为 64.9 高于 OmniPrune 的 63.5，但在 Daily-Omni 为 62.2 低于 OmniPrune 的 62.9。在 30B-A3B LongShOT 35% 下 SOC 综合评分为 28.2，高于 OmniPack 的 24.4 与 OmniPrune 的 20.9，模型时延从 4.95 s 降为 2.98 s，达 1.66 倍加速。论文未提供人工主观听测，仅用准确率与 SODA_c、CIDEr、METEOR 及模型评分等客观指标。

**适用边界与深读导览：** 结论成立前提是 Qwen2.5-Omni 与 Qwen3-Omni 架构、2 FPS 采样且至多 240 帧、层平均保留率对齐的评测协议，对其他编码器、采样密度与任务的适用性论文中未提及。激进压缩与长上下文仍有损失，未覆盖噪声、重叠语音或端侧部署失效场景。原文第 4.2 节关于 7B 在 AVUT 排名第二的文字表述与表 8 数值存在字面出入，表 8 显示 SOC 在该格领先，应以表格数值为准。可对照方法章节的两阶段预算公式与多样性选择公式，以及实验章节的问答、效率与 30B 扩展对比深究实现与消融依据。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/jerryliang24/Simple-Omni-Compression> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长音视频输入为何让全模态大模型变慢

全模态大语言模型将语言骨干与视觉和音频编码器结合，把音视频片段转换为数千个令牌送入大语言模型，从而支持零样本问答与感知。然而，注入的大量模态令牌带来沉重计算负担。已有压缩思路依赖关键帧选择、跨模态令牌配对或模型内额外打分，但这些步骤本身增加计算，甚至抵消加速效果。在现代加速实现中，注意力矩阵并不物化，额外遍扫描更难实现高效友好。同时，既有评测多集中于短答案选择题与 3B 到 7B 规模在 35% 到 45% 保留率，缺少激进压缩与更大规模验证。

为检验浅层是否存在可用的时间偏好，作者在 5 个问答基准上统计回答令牌对视觉时间窗口的注意力随层变化。下面的双面板曲线分别显示前 20% 窗口捕获的质量占比，以及捕获 80% 质量所需的窗口比例，可据此判断早期整帧选择的可靠性，并引出窗口显著性的形式化定义。

[![原论文 Figure 3：Capturing majority of visual attention requires most temporal windows, while the top-ranked grids…](https://arxiv.org/html/2611.39519v1/figure3.svg)](https://arxiv.org/html/2611.39519v1/figure3.svg)

*论文图 3：浅层注意力分散而深层集中的时间分布，上排为前 20% 窗口占比，下排为捕获 80% 所需窗口比例（原论文 Figure 3）。*

从像素看，上排曲线在 0 到 30 层间仅在 0.25 到 0.50 间波动， 31 层后陡升至 0.75 到 0.90 。下排为捕获 80% 注意力所需的窗口比例，浅层需要 60% 到 75% 的时间窗口，中深层依然居高不下，直到最后一层才降至 15% 到 33% 。这说明时间注意力在浅层广泛分散，深层才集中，早期依据粗糙分数整帧丢弃会损失深层所需信息。由此需要形式化窗口显著性，记回答集合为 \(A\) ，窗口为 \(W_{t}\) ，层为 \(l\) 。

\[S_{t}^{(\ell)}=\frac{1}{|\mathcal{A}|}\sum_{i\in\mathcal{A}}\sum_{j\in\mathcal{W}_{t}}\operatorname{softmax}_{j}\!\left(\frac{q_{i}^{(\ell)}(k_{j}^{(\ell)})^{\top}}{\sqrt{d}}\right).\]

该式计算时间窗口 \(t\) 在层 \(l\) 的显著性 \(S_{t}\) ，对回答中查询 \(q_{i}\) 与窗口内键 \(k_{j}\) 的缩放点积做 softmax 归一，再按头与回答令牌平均， \(d\) 为头维度，结果为标量。直觉是被回答关注越多的窗口得分越高。极端下，若注意力均匀分散，各窗口得分接近，无法区分关键帧；若深层集中，少数窗口主导。得分若直接用于早期整帧排序，其分散性会导致接近随机选择，下游剪枝会误删信息，这也解释了均匀分配的动机。

### 均匀时间覆盖与中间层精炼构成的两阶段框架

简单全模态压缩采用免训练两阶段设计。第一阶段在语言模型之前，仅用各模态编码器自身的注意力显著性与特征多样性做冗余去除，并在时间上均匀分配视觉预算。第二阶段在语言模型中间层充分交互后，再用文本问题查询的注意力精炼视觉上下文。为保证公平，层平均保留率定义为各层保留率均值，压缩前后用相同预算对比。实现上配合定制 Triton 内核与 vLLM 集成，把理论令牌减少转化为实际加速。

下面的架构图左侧展示第一阶段的三步视觉选择与音频选择，右侧展示第二阶段的上下文交互与全局排序，底部给出从编码器到语言模型前后两段的数据流向。结合颜色可区分视觉令牌、音频令牌、文本令牌与已剪枝令牌，有助于跟踪张量汇合位置与剪枝前后数量变化。

[![原论文 Figure 4：Simple Omni Compression (SOC).](https://arxiv.org/html/2611.39519v1/figure4.png)](https://arxiv.org/html/2611.39519v1/figure4.png)

*论文图 4：两阶段压缩架构，左侧第一阶段做均匀分配与多样性选择，右侧第二阶段经交互后用文本注意力再精炼（原论文 Figure 4）。*

从像素看，左上三格分别对应均匀时间分配、帧内按编码器注意力由低到高选择、多样性覆盖按 1 减余弦距离选最远点，底部音频按显著性取前 \(Ka\) 个。右上从 0 层到 \(L\) 除以 2 减 1 层做交互，右中按文本查询平均注意力排序，右下保留高分再剪枝。左下显示视频帧与音频序列经编码器变为输入令牌，经前半语言模型层后进入精炼，再送入后半层。为量化预算，记音频令牌数 \(Na\) 与视觉令牌数 \(Nv\) ，总数为 \(N\) ，总体保留率为 \(r\) ，音频保留率为 \(a\) 。

\[K\!=\!\operatorname{round}(rN),\;K_{a}\!=\!\operatorname{round}(aN_{a}),\;K_{v}\!=\!K-K_{a}.\]

该式先按 \(r\) 对总数取整得 \(K\) ，再按 \(a\) 对音频取整得 \(Ka\) ，剩余归视觉 \(Kv\) 。两阶段中前半层处理 \(K1\) 个多模态令牌，后半层处理 \(K2\) 个，报告的保留率为层平均，即两阶段均值。极端下，若 \(a\) 过高会挤占视觉预算，若 \(r\) 过低则两阶段都需激进剪枝。预算直接决定每帧分配数与第二阶段保留数，驱动后续选择与精炼的取舍。为理解均匀分配的必要性，先看整帧选择与帧内选择的对比。

| selection rule | Hnorm | accuracy | Δ |
| --- | --- | --- | --- |
| base model | – | 62.5 | – |
| token-level, encoder saliency |  |  |  |
| per-frame top-k (uniform) | 1.000 | 61.7 | −0.8 |
| whole-frame salient-frame selection |  |  |  |
| adjacent feature change (Omni encoder) | 0.849 | 58.7 | −3.8 |
| saliency JS divergence | 0.966 | 57.8 | −4.7 |
| saliency KL divergence | 0.965 | 56.9 | −5.6 |
| DINOv3-B adjacent similarity | 0.902 | 58.6 | −3.9 |
| LLM layer-0 saliency | 0.970 | 55.6 | −6.9 |

在 Daily-Omni 基线准确率 62.5 下，均匀每帧取前 \(K\) 个达 61.7 ，仅下降 0.8 个百分点。相邻特征变化、显著性散度、外部特征相似与 0 层语言模型显著性等整帧规则分别降至 58.7 到 55.6 ，损失 3.8 到 6.9 个百分点。归一化熵显示这些打分器分布偏平，区分度有限。原文完整 Table 3（本精简表未列出）的分级分配实验进一步表明，温和倾斜也未稳定超越均匀。因此保留时间覆盖比聚焦所谓关键帧更稳妥。

### 编码器显著性与多样性覆盖如何选出首批令牌

第一阶段完全在语言模型之前运行，避免依赖问题相关性。视觉编码器采用分块注意力，每块对应一个时间网格，即连续 2 个视频帧。音频编码器每块对应 2 秒音频块。显著性直接复用编码器最后一层注意力，不物化完整矩阵，而是分瓦片计算并复用行对数和指数归一化，从而保持硬件友好。视觉按网格均匀分配，音频全局排序，为后续多样性补充留出空间。

\[e_{j}=\sum_{i\in\mathcal{B}(j)}\operatorname{softmax}_{u\in\mathcal{B}(j)}\left(\frac{q_{i}{k_{u}}^{\top}}{\sqrt{d}}\right)_{j}.\]

该式定义令牌 \(j\) 的编码器显著性 \(e_{j}\) ，对同块 \(B\) 内所有查询 \(i\) 求和，内层为块内 softmax 归一后的注意力权重。 \(q_{i}\) 与 \(k_{u}\) 为查询与键向量， \(d\) 为维度， \(e_{j}\) 为标量。直觉是同时间块内被越多查询关注则越显著。极端下，若块内注意力均匀， \(e_{j}\) 接近常数，区分度消失；若少数令牌主导，则高分集中。得分驱动每帧取前 alpha 比例的高显著令牌，其余槽位交由多样性覆盖填充。

为避免显著性扎堆重复纹理，剩余预算按特征多样性补足。每网格预算 \(kt\) 为 \(Kv\) 除以网格数 \(T\) 取整，其中 alpha 比例已由显著性占据，默认 alpha 为 0.7 。候选池为显著性未选中的剩余令牌，已选集合按最远离最近已选点的贪心准则迭代扩展，距离用 1 减余弦相似度衡量。初始化选择剩余池中最孤立的点，以保证覆盖独立于显著性集合。

\[j^{\star}=\arg\max_{j\in\mathcal{R}_{t}\setminus\mathcal{D}_{t}}\min_{u\in\mathcal{D}_{t}}\bigl[1-\cos(x_{j},x_{u})\bigr],\]

该式在候选差集上取使得到已选集最小距离最大的 \(j\) 星， \(x\) 为特征向量。直觉是优先填补特征空洞。极端下，若剩余特征高度重复，距离接近 0 ，补充增益有限；若特征分散，则能覆盖边缘模式。选中后并入已选集继续迭代，直至填满 \(kt\) 。原文实验显示两者结合优于任一单独使用，默认 0.7 在 35% 与 45% 下均取得折中较好的表现，具体数值在后文消融表中列出。

### 预算拆分与中间层文本查询精炼的执行细节

除时间分配外，还需决定音频与视觉如何分预算。作者在保留全部视觉时扫描 25% 到 55% 音频保留，并在 35% 总保留下压缩已有方法的音频占比。下表展示 3B 规模 5 个基准随音频保留的变化，可判断音频冗余程度与过度保留音频的代价。

| benchmark | base model | 25% | 35% | 45% | 55% |
| --- | --- | --- | --- | --- | --- |
| Daily-Omni | 62.5 | 61.3 (-1.2) | 62.7 (+0.2) | 62.9 (+0.4) | 63.1 (+0.6) |
| AVUT | 63.4 | 62.2 (-1.2) | 63.4 (0.0) | 63.9 (+0.5) | 63.8 (+0.4) |
| Video-MME | 62.4 | 62.3 (-0.1) | 62.9 (+0.5) | 62.8 (+0.4) | 62.7 (+0.3) |
| WorldSense | 46.4 | 44.8 (-1.6) | 46.0 (-0.4) | 46.3 (-0.1) | 46.5 (+0.1) |
| LVOmniBench | 33.0 | 32.5 (-0.5) | 33.0 (0.0) | 32.9 (-0.1) | 32.6 (-0.4) |

表中 25% 音频最多下降 1.6 个百分点， 35% 时差距收窄至 0.5 以内， 45% 后基本可忽略。原文完整 Table 5（本精简表未列出）中的 7B 部分同样显示冗余。将已有方法音频从 99.2% 或 75% 降至 75% 或 45% 并未降低准确率，说明保留绝大多数音频会挤占视觉。编码器显著性缺少任务相关性，因此在中间层充分交互后，需用文本问题查询的注意力做第二轮精炼。记问题查询集合为 \(Q\) ，视觉令牌 \(j\) 的精炼分定义如下。

\[c_{j}=\frac{1}{|\mathcal{Q}|}\sum_{q_{i}\in\mathcal{Q}}\operatorname{softmax}_{u\leq i}\!\left(\frac{q_{i}{k_{u}}^{\!\top}}{\sqrt{d}}\right)_{\!j}.\]

该式对 \(Q\) 中每个查询 \(q_{i}\) 计算其对键 \(k_{u}\) 的因果 softmax ，仅考虑位置 \(u\) 小于等于 \(i\) 的上下文，再在查询数上平均，跨头平均省略， \(c_{j}\) 为标量，越高表示越受问题关注。直觉是经过前半语言模型层后，多模态交互已建立语义关联，此时问题注意力能指向任务相关区域。极端下，若问题与某视觉区域无关，其得分趋低而被剪除。若全部查询关注集中，精炼会大幅收缩上下文。得分用于保留第二阶段视觉数，第二阶段视觉数为 \(K2\) 减 \(Ka\) ，音频则保留第一阶段结果。

默认两阶段拆分随总保留变化，例如 15% 、 20% 、 35% 、 45% 总保留分别对应第一到第二阶段 20% 到 10% 、 30% 到 10% 、 50% 到 20% 、 50% 到 40% ，音频分别保留 35% 、 35% 、 45% 、 55% ，层平均即两阶段均值。多轮对话共享第一阶段压缩，每轮独立做第二阶段。在 LongShOT 音频占 78% 输入时策略反转，视觉保留 20% 到 45% ，剩余归音频，并在中间层精炼音频。中间层位置与拆分消融显示中间层最优，但无单一拆分在所有基准最优。

### 问答长生成与多轮对话中的精度与加速表现

评测覆盖 5 个问答基准， Daily-Omni 含 1,197 个问题与 684 个视频， WorldSense 含 3,172 个问题与 1,662 个视频， Video-MME 含 2,700 个问题与 900 个视频， AVUT 含 1,734 个问题与 691 个视频， LVOmniBench 含 1,014 个问题与 275 个视频，另有 LongVALE 测试 1,171 个视频与 LongShOT 含 3,272 个样本与 262 个视频。对比随机选择与 6 种压缩方法，所有方法按层平均多模态保留率对齐。问答用 BF16 与 FlashAttention-2 贪心解码最多 8 个令牌，视频以 2 FPS 采样最多 240 帧， 30B 规模用 vLLM ，均在 NVIDIA H200 上测量，随机基线取 3 个种子平均。指标为自动准确率与生成分数，无人工听测。

[![原论文 Figure 2：Performance and efficiency illustration across three model sizes.](https://arxiv.org/html/2611.39519v1/figure2.svg)](https://arxiv.org/html/2611.39519v1/figure2.svg)

*论文图 2：三规模下精度与吞吐及理论计算量的权衡，星形为本方法，底部为压缩后理论计算量对比（原论文 Figure 2）。*

从像素看，三面板横轴为吞吐量，纵轴为准确率或 rubric 分，底部另有 FLOPs 对比。左面板 3B LVOmniBench 中星形本方法为 33.2 ，高于 OmniPrune 的 32.8 与 OmniZip 的 30.9 ，吞吐居中上游。中面板 7B WorldSense 中本方法为 45.7 ，与 OmniZip 持平并领先其余，吞吐同样居前。右面板 30B LongShOT 中本方法为 28.2 ，明显高于随机选择的 23.5 与 OmniPrune 的 20.9 。底部 FLOPs 三角显示压缩后理论量级相近，说明差距来自额外开销而非理论量。下表为 3B 与 7B 在 35% 与 15% 下的问答准确率完整对比。

| method | Daily-Omni | Daily-Omni | WorldSense | WorldSense | Video-MME | Video-MME | AVUT | AVUT | LVOmniBench | LVOmniBench |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| retained ratio | 35% | 15% | 35% | 15% | 35% | 15% | 35% | 15% | 35% | 15% |
| Qwen2.5-Omni-3B | 62.5 | 62.5 | 46.4 | 46.4 | 62.4 | 62.4 | 63.4 | 63.4 | 33.0 | 33.0 |
| random | 56.8 | 48.5 | 42.8 | 39.7 | 59.5 | 55.7 | 59.0 | 53.2 | 31.6 | 31.6 |
| DyCoke | 59.2 | 53.9 | 45.1 | N/A | 58.9 | N/A | 61.8 | 56.2 | 30.7 | N/A |
| FastV | 60.9 | 51.4 | 45.2 | 42.2 | 59.5 | 53.0 | 59.6 | 53.5 | 31.2 | 32.2 |
| SparseVLM | 62.5 | 55.6 | 45.2 | 41.7 | 61.3 | 56.1 | 62.1 | 54.6 | 32.1 | 33.4 |
| OmniPrune | 61.7 | 56.9 | 45.4 | 42.5 | 61.8 | 57.0 | 62.6 | 59.1 | 32.8 | 33.2 |
| OmniPack | 59.6 | 52.1 | 45.5 | 42.1 | 61.1 | 58.4 | 61.5 | 57.0 | 32.8 | 31.6 |
| OmniZip | 59.5 | 54.7 | 45.8 | 43.7 | 58.7 | N/A | 61.4 | 58.0 | 30.9 | 31.7 |
| SOC (Ours) | 62.9 | 59.1 | 45.8 | 43.9 | 62.1 | 58.9 | 62.8 | 61.1 | 33.2 | 33.4 |
| Qwen2.5-Omni-7B | 63.9 | 63.9 | 46.6 | 46.6 | 64.8 | 64.8 | 65.6 | 65.6 | 32.5 | 32.5 |
| random | 56.7 | 48.0 | 43.2 | 39.0 | 62.7 | 58.5 | 60.4 | 54.5 | 31.0 | 30.5 |
| DyCoke | 59.9 | 54.7 | 45.4 | N/A | 60.3 | N/A | 64.9 | 60.2 | 29.4 | N/A |
| FastV | 61.8 | 54.5 | 44.2 | 39.5 | 61.1 | 52.0 | 63.0 | 53.4 | 31.7 | 30.3 |
| SparseVLM | 62.2 | 57.6 | 45.3 | 43.2 | 63.1 | 56.9 | 64.5 | 57.9 | 32.1 | 31.3 |
| OmniPrune | 62.9 | 58.9 | 45.5 | 42.2 | 63.5 | 60.6 | 64.6 | 61.1 | 31.8 | 31.0 |
| OmniPack | 62.4 | 55.2 | 45.6 | 41.0 | 63.7 | 61.5 | 63.2 | 59.2 | 31.9 | 30.8 |
| OmniZip | 61.8 | 56.9 | 45.7 | 43.1 | 60.2 | N/A | 64.5 | 60.6 | 30.8 | 29.3 |
| SOC (Ours) | 62.2 | 59.1 | 45.7 | 43.7 | 64.9 | 62.0 | 64.8 | 61.6 | 32.1 | 30.6 |

表中 3B 35% 下本方法在 5 个基准分别为 62.9 、 45.8 、 62.1 、 62.8 、 33.2 ，在压缩方法中均处最高， 15% 下优势进一步扩大，如 Daily-Omni 达 59.1 ， AVUT 达 61.1 。 7B 35% 下本方法在 WorldSense 与 Video-MME 等领先，在 Daily-Omni 略低于 OmniPrune ，在 AVUT 略低于 DyCoke ， 15% 下仍在多数任务领先。部分配置出现 N/A ，表示方法自身约束无法达到目标预算。下表聚焦 LVOmniBench 35% 的理论与实际开销，可检验令牌减少是否转化为加速。

| method | FLOPs↓ | latency (s)↓ | accuracy ↑ | peak mem.↓ |
| --- | --- | --- | --- | --- |
| base 3B model | 336.2 T | 1.263 (1.00×) | 33.0 | 12.18 G |
| DyCoke | 167.3 T | 0.859 (1.47×) | 30.7 | 11.59 G |
| FastV | 169.6 T | 0.858 (1.47×) | 31.2 | 11.59 G |
| SparseVLM | 170.9 T | 1.161 (1.09×) | 32.1 | 11.59 G |
| OmniPrune | 167.3 T | 1.785 (0.71×) | 32.8 | 11.59 G |
| OmniPack | 166.4 T | 1.320 (0.96×) | 32.8 | 13.46 G |
| OmniZip | 169.3 T | 0.967 (1.31×) | 30.9 | 11.59 G |
| SOC (Ours) | 167.4 T | 1.005 (1.26×) | 33.2 | 11.59 G |
| base 7B model | 555.4 T | 1.657 (1.00×) | 32.5 | 22.12 G |
| DyCoke | 237.0 T | 0.978 (1.69×) | 29.4 | 19.56 G |
| FastV | 241.2 T | 0.980 (1.69×) | 31.7 | 20.72 G |
| SparseVLM | 244.6 T | 1.269 (1.31×) | 32.1 | 20.72 G |
| OmniPrune | 237.3 T | 1.876 (0.88×) | 31.8 | 19.56 G |
| OmniPack | 238.5 T | 1.582 (1.05×) | 31.9 | 21.66 G |
| OmniZip | 241.0 T | 1.088 (1.52×) | 30.8 | 19.94 G |
| SOC (Ours) | 237.3 T | 1.123 (1.48×) | 32.1 | 19.56 G |

表中 3B 基线 FLOPs 为 336.2 T ，延迟 1.263 秒，压缩后本方法为 167.4 T ，延迟 1.005 秒，加速 1.26 倍，准确率 33.2 反超基线 33.0 。 7B 基线 555.4 T ，延迟 1.657 秒，本方法为 237.3 T ，延迟 1.123 秒，加速 1.48 倍，准确率 32.1 略低于基线 32.5 。 OmniPrune 与 OmniPack 理论 FLOPs 相近，但延迟达 1.785 秒与 1.320 秒，慢于未压缩，说明额外打分与配对开销抵消收益。更快的方法如 DyCoke 达 1.47 倍但准确率仅 30.7 ，存在质量代价。下表为 30B 在 LongShOT 多轮对话的 rubric 与延迟完整对比。

| method | Rubric | Percep. | Reason. | Info. | Multi. | FLOPs (T) | latency (s) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 30B-A3B | 33.2 | 23.7 | 40.1 | 27.7 | 41.4 | 1009.9 | 4.95 (1.00×) |
| 45% | 45% | 45% | 45% | 45% | 45% | 45% | 45% |
| random | 26.3 | 19.7 | 31.3 | 23.0 | 31.3 | 324.7 | 3.78 (1.31×) |
| OmniPrune | 20.6 | 17.1 | 25.4 | 18.8 | 20.9 | 323.7 | 4.78 (1.04×) |
| OmniPack | 25.9 | 19.9 | 29.8 | 20.8 | 33.4 | 338.6 | 5.04 (0.98×) |
| SOC (Ours) | 28.9 | 23.8 | 36.5 | 25.8 | 29.7 | 327.1 | 3.21 (1.54×) |
| 35% | 35% | 35% | 35% | 35% | 35% | 35% | 35% |
| random | 23.5 | 18.1 | 27.3 | 19.6 | 28.9 | 246.4 | 4.19 (1.18×) |
| OmniPrune | 20.9 | 16.7 | 23.8 | 16.4 | 26.6 | 248.6 | 4.73 (1.05×) |
| OmniPack | 24.4 | 18.9 | 27.6 | 20.7 | 30.5 | 257.9 | 4.42 (1.12×) |
| SOC (Ours) | 28.2 | 23.2 | 33.8 | 24.6 | 31.3 | 256.6 | 2.98 (1.66×) |
| 20% | 20% | 20% | 20% | 20% | 20% | 20% | 20% |
| random | 20.5 | 15.9 | 23.2 | 16.7 | 26.1 | 155.1 | 3.67 (1.35×) |
| OmniPrune | 21.1 | 15.7 | 25.1 | 15.5 | 28.0 | 154.7 | 4.69 (1.06×) |
| OmniPack | 23.1 | 17.0 | 25.5 | 18.4 | 31.4 | 157.7 | 5.03 (0.98×) |
| SOC (Ours) | 23.7 | 18.2 | 25.9 | 19.4 | 31.3 | 158.2 | 2.72 (1.82×) |
| 15% | 15% | 15% | 15% | 15% | 15% | 15% | 15% |
| random | 20.9 | 15.8 | 23.8 | 16.6 | 27.6 | 131.6 | 3.01 (1.64×) |
| OmniPrune | 20.3 | 16.3 | 25.6 | 16.1 | 23.2 | 130.9 | 4.66 (1.06×) |
| OmniPack | 21.6 | 16.2 | 23.6 | 16.9 | 29.7 | 133.8 | 3.60 (1.38×) |
| SOC (Ours) | 22.6 | 17.7 | 24.7 | 17.8 | 30.2 | 132.8 | 2.58 (1.92×) |

表中 30B 基线 rubric 为 33.2 ，延迟 4.95 秒。 35% 下本方法 rubric 为 28.2 ，延迟 2.98 秒，加速 1.66 倍，高于随机选择的 1.18 倍与其他基线约 1.05 倍。 45% 、 20% 、 15% 下本方法 rubric 均为各预算最高，分别为 28.9 、 23.7 、 22.6 ，延迟分别降至 3.21 秒、 2.72 秒、 2.58 秒。 LongVALE 预填充同样节省，本方法在各预算至少一项生成指标最优，但总延迟受输出长度影响，解码占比大。评测均为自动指标，无 MOS 或 CMOS 人工听测，随机基线仅 3 个种子且未报告方差与置信区间，个别未胜出项与 N/A 表明方法适用预算受限。

### 解码开销归因与混合比例等部件的消融

为区分预填充节省与总延迟，作者拆分嵌入、选择、预填充与解码耗时，并在相同 100 个视频上对比输出长度与解码时间的关系。下面的散点图横轴为输出令牌数，纵轴为解码时间，可判断总延迟多大程度由生成长度驱动，而非压缩本身，图前需明确坐标与图例含义。

![原论文 Figure 6：LongVALE decode time follows output length, so longer outputs take longer time even with shorter…](/audio-research-portal/images/papers/2611.39519/figure-6-42e9d85b38161cac.png)

*论文图 6：解码时间随输出令牌数线性增长的散点， 21 种配置拟合优度高达 0.997（原论文 Figure 6）。*

从像素看，横轴约 140 到 290 ，纵轴约 5 到 11 秒， 21 种配置落在 R2 为 0.997 的虚线上，星形全量在右上，橙色本方法随保留率沿线分布。 35% 下本方法生成 237.6 个令牌，解码 8.898 秒，长于 OmniPack 的 154.1 个令牌与 5.759 秒，尽管预填充更短，说明总延迟同时反映效率与长度，预填充更能公平比较处理效率。下表展示显著性与多样性混合比例 alpha 在 35% 与 45% 下的 Daily-Omni 准确率。

| α | 0 | 0.1 | 0.3 | 0.5 | 0.7 | 0.9 | 1.0 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 35% | 60.4 | 60.6 | 61.1 | 62.2 | 62.4 | 61.8 | 61.7 |
| 45% | 61.7 | 61.3 | 62.6 | 62.9 | 62.9 | 63.0 | 62.7 |

表中 alpha 为 0 时仅多样性， 35% 下为 60.4 ， alpha 为 1 时仅显著性为 61.7 ，中间 0.7 达 62.4 ， 45% 下 0.7 达 62.9 ，接近最优 63.0 ，表明两者互补。多样性初始化独立最优达 62.41 ，优于其余两种。音频选择中窗口归一化显著性达 62.4 ，其余启发均未超越。精炼查询仅用文本优于加入音视频查询，在 LongShOT 差距更明显。精炼位置中间层在 4 个基准最优，在 AVUT 仅落后 0.12 。预算拆分默认在多数基准较好，但无单一拆分全优。跨模态配对随比例增加单调下降，融合亦弱于编码器显著性。

消融也暴露边界。 7B Daily-Omni 35% 下本方法为 62.2 ，低于 OmniPrune 的 62.9 。 7B LVOmniBench 15% 下本方法为 30.6 ，低于 SparseVLM 的 31.3 。 DyCoke 与 OmniZip 在部分低预算出现 N/A ，无法达到目标。所有问答最多生成 8 个令牌，无法反映长解码稳定性。效率仅在固定 100 题上测量模型延迟，批处理吞吐另行在 vLLM 下测试，结论依赖特定硬件与实现。

### 假设边界复现条件与工程选型建议

#### 假设成立范围与失效边界

均匀时间覆盖的依据是浅层注意力分布宽广。在 5 个问答基准上，第 0 层到第 5 层捕获 80% 视觉注意力需要 60% 到 75% 时间窗口，明显集中仅从第 31 层之后出现，末层前 20% 窗口可捕获 73% 到 84% 注意力质量，音频也呈现浅层分散而深层集中的趋势。因此早期整帧选择缺乏依据，每帧均匀取前列显著性令牌在 Daily-Omni 上达到 61.7 分，超出整帧选择 3.0 到 6.1 个百分点。归一化熵为 1.000 的均匀分配保留跨时间覆盖，而多种帧评分配套熵虽高仍损失 3.8 到 6.9 个百分点，分级配额与跨基准迁移也未稳定超越均匀。

音频剪枝与中间精炼分工不同。3B 上保留 25% 音频最多下降 1.6 个百分点，保留 35% 时损失收窄至 0.5 以内，保留 45% 后可忽略，7B 趋势相近。OmniPrune 原保留 99.2% 音频与 OmniZip 原保留 75% 音频均高于需要，降至 75% 或 45% 并不损伤精度。第一阶段利用模态编码器块内注意力的显著性，视觉块对应一个时间格而音频块对应 2 秒片段，每格均匀分配并取 0.7 显著性加多样性覆盖，以最远邻初始化填补剩余槽位。第二阶段在充分交互后用文本问题查询精炼，在 15% 到 45% 保留下均优于直接剪枝，中间层位置消融最优，深浅移动带来一到两个百分点波动。

上下文精炼进一步区分任务相关信息。直接编码器剪枝在 15% 、20% 、35% 保留下分别取得 57.2 分、59.2 分与 62.0 分，而两阶段精炼达到 59.1 分、60.9 分与 62.9 分，45% 档两者持平于 63.3 分到 63.4 分，表明中间层交互后的选择更贴合问题需求。精炼查询来源消融显示仅用文本问题查询已达到或超过音频加视觉查询与全部预填充查询，尤其在多轮对话中优势明显。精炼位置以中间层为优，向浅层或深层移动在多数基准下降约 1 个百分点，默认前后两阶段配比在 5 个问答基准上总体稳健。

#### 硬件链路与复现操作

部署验证限定在 NVIDIA H200 卡上，3B 与 7B 采用直接推理实现，30B-A3B 接入 vLLM 。问答统一采用 BF16 与 FlashAttention-2 ，贪心解码且最多生成 8 个令牌，视频按每秒 2 帧采样且上限为 240 帧。长生成最多生成 1024 个新令牌并设重复惩罚为 1.1 ，多轮对话按 32 帧均匀采样、最多生成 4096 个令牌、温度设为 0.1 并使用参考答案历史。随机对照取 3 个种子，不可达配置按原文约束跳过，多轮共享第一阶段压缩而逐轮独立精炼。

定制 Triton 内核按块计算查询与键乘积并复用行对数和指数归一化，以单精度累加局部显著性并按头并行，对分组查询注意力映射回对应键头，音频、视觉与语言模型显著性分别加速 5.01 倍、7.84 倍与 9.85 倍，相对 L1 误差为 1.8 、4.6 与 17.0 乘以 10 的负 7 次方。内核分块取 32 与 64 ，附录含伪代码，可据此对齐计算过程与误差量级，避免物化完整注意力矩阵带来的显存与计算开销。

第一阶段在进入 vLLM 请求前压缩令牌，第二阶段在引擎内分页注意力控制器跟踪各请求与各层的有效上下文长度，实现中间层精炼。吞吐随批尺寸增大而提升，LongShOT 在批 16 时达到 2.62 倍，LongVALE 在批 4 时达到 1.51 倍，35% 保留下 LongShOT 总延迟实现 1.66 倍加速，而部分繁琐方法甚至慢于未压缩模型。上述延迟结论不直接外推至边缘设备、流式输入或更长上下文，编码、选择、预填充与解码的拆分表明解码时长跟随输出长度，比较时需区分预填充效率与总体验，并核对理论计算量与峰值显存。

#### 选型建议与代价权衡

复现需注意三处来源状态。代码方面，文中给出仓库地址，但本次检查显示该地址返回 404 ，处于不可用状态，无法获取脚本与说明。权重方面，依赖公开 Qwen2.5-Omni 与 Qwen3-Omni 系列，需自行准备。超参与预算方面，层平均保留率为两阶段均值，15% 、20% 、35% 与 45% 分别对应 20% 与 10% 、30% 与 10% 、50% 与 20% 、50% 与 40% 的组合，音频保留分别取 35% 、35% 、45% 与 55% ，LongShOT 中音频占 78% 输入则反转预算并精炼音频，视觉按每格均匀分配。

选型上，若目标是在 35% 到 15% 保留下保持问答、多轮与长生成质量并获得实际加速，均匀时间覆盖加编码器显著性与中间层文本问题精炼是稳妥起点，尤其在激进压缩下优势扩大，在 LongShOT 每个预算档均取得最高评分标准分。若追求极限吞吐而可接受数个百分点损失，随机选择更快但质量更低。若音频占比极高，需采用反转预算并精炼音频。比较时应以预填充时间衡量处理效率，以总延迟结合输出长度评估体验，3B 与 7B 在长视频基准上分别降低约一半理论计算量并实现 1.26 倍与 1.48 倍加速，峰值显存与多数方法一致。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频以 2 FPS 采样最多 240 帧， LongShOT 用 32 帧均匀采样，视觉块为连续 2 帧，音频块为 2 秒， 15% 到 45% 总保留对应音频 35% 到 55% ， LongShOT 音频占 78% 输入时视觉保留 20% 到 45% ，原文未披露采样率与声道数
- **训练与评测数据**：免训练方法，无新增训练数据，评测用 Daily-Omni 含 1,197 个问题与 684 个视频， WorldSense 含 3,172 个问题与 1,662 个视频， Video-MME 含 2,700 个问题与 900 个视频， AVUT 含 1,734 个问题与 691 个视频， LVOmniBench 含 1,014 个问题与 275 个视频， LongVALE 测试 1,171 个视频， LongShOT 含 3,272 个样本与 262 个视频
- **算力与训练耗时**：无模型训练阶段，仅做推理压缩，所有问答与效率测量在 NVIDIA H200 上进行， 30B 规模集成 vLLM 进行吞吐测试，随机基线取 3 个种子平均
- **核心超参数与配置**：推理用 BF16 与 FlashAttention-2 ，问答贪心解码最多 8 个令牌，长生成最多 1,024 个令牌并设重复惩罚 1.1 ，多轮温度 0.1 ，显著性与多样性比例 alpha 为 0.7 ，总保留 15% 到 45% 对应两阶段拆分 20% 到 10% 至 50% 到 40% ，层平均为两阶段均值
- **推理速度与部署开销**：LVOmniBench 35% 下 3B 从 336.2 T 降至 167.4 T ，延迟从 1.263 秒降至 1.005 秒，加速 1.26 倍， 7B 从 555.4 T 降至 237.3 T ，延迟从 1.657 秒降至 1.123 秒，加速 1.48 倍， LongShOT 35% 下 30B 延迟从 4.95 秒降至 2.98 秒，加速 1.66 倍，峰值显存与多数基线持平
- **开源产物与协议状态**：作者在文中给出代码仓库地址，但本次检查显示该地址返回 404 ，处于不可用状态，无法确认脚本与说明是否可运行，模型权重需依赖公开的 Qwen 系列自行准备，附录提供实现与评测细节
- **附录与补充材料要点**：附录含 Triton 伪代码与分瓦片复用对数和指数的归一化说明， 4 档保留率的完整问答准确率与延迟拆分，长视频预填充与解码拆分，音视频注意力跨层热图，跨模态配对与融合的替代设计，以及精炼位置与预算拆分的更多消融

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.39519v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：SOC在3B 35%多基准领先且15%激进压缩优势扩大，30B LongShOT综合28.2分与1.66倍加速兼顾质量与效率。

- 核心优势：免训练两阶段均匀时间覆盖加编码器显著性多样性与中层问题精炼，Triton复用FlashAttention-2统计避免物化矩阵。

- 核心优势：Triton内核打分加速5.01倍至9.85倍且vLLM集成批量吞吐达2.62倍，FLOPs相近下时延显著更优。

- 主要短板：结论主要基于Qwen-Omni系列与固定采样协议，未量化其他编码器与采样密度敏感性且未覆盖噪声重叠语音端侧场景。

- 主要短板：第4.2节关于7B在AVUT排名第二的文字表述与表8数值存在字面出入，需以表格数值为准的表文不一致。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
