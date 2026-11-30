---
title: "Multi-Resolution Parallel Scaling for Video Question Answering at TREC 2026"
date: 2026-11-30
draft: false
tags: [音视频问答, 测试时计算扩展, 音视频]
categories: [论文速递]
description: "针对固定分辨率并行采样多样性不足的问题，本文用 4 fps 与 16 fps 双视角每步平均对数几率加最多 D 轮频率排序，在同一冻结主干上选择题提升 0.6 个百分点至 81.3% 且开放生成首位指标小幅领先，代价是总耗时增加约 13% 至 17% 且增益依赖自动指标与特定预算。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.37299"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "多分辨率并行扩展如何提升视频问答的推理多样性"
paper_digest_original_title: "Multi-Resolution Parallel Scaling for Video Question Answering at TREC 2026"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.37299v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.37299v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.37299v1.pdf"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.test-time-scaling","label":"测试时计算扩展"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "测试时计算扩展"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对固定分辨率并行采样多样性不足的问题，本文用 4 fps 与 16 fps 双视角每步平均对数几率加最多 D 轮频率排序，在同一冻结主干上选择题提升 0.6 个百分点至 81.3% 且开放生成首位指标小幅领先，代价是总耗时增加约 13% 至 17% 且增益依赖自动指标与特定预算。"
paper_digest_reader_sections: [{"heading":"视频问答并行推理为何需要互补视角而非固定分辨率重复采样","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双分辨率并行解码总览：冻结大模型同时处理两种时空视角","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"每步平均对数几率与频率排序：信息汇合与多样性来源","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"双流小幅超越单流：选择题精度与开放生成首位质量的实测对比","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"尝试预算、随机对照与耗时：频率排序有效且双流延迟增长平缓","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"冻结推理的边界与复现核对：何时选用双流与何种条件尚未验证","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["CERTH-ITI, Thessaloniki, Greece","Queen Mary University of London, London, UK"],"name":"Andreas Goulas"},{"affiliations":["Queen Mary University of London, London, UK"],"name":"Ioannis Patras"},{"affiliations":["CERTH-ITI, Thessaloniki, Greece"],"name":"Vasileios Mezaris"}]
paper_digest_abstract_sha256: "6bf50139c676e05df66b4c71217476177ad38a4dfe3be46d3dddd9ad52bc3970"
paper_digest_sidecars: {"citation.bib":{"sha256":"6e222f2b7c97d8619b24e9ab8ec42f5c8ac997e6c9e7a968851e0460711a5776","url":"/audio-research-portal/client/papers/2026-11-30/2611-37299/citation.bib"},"citation.json":{"sha256":"27429ee0ed47fd01bee16c68ed5305d8cc968817493cb8631a78aa4f7a717235","url":"/audio-research-portal/client/papers/2026-11-30/2611-37299/citation.json"},"citation.ris":{"sha256":"b7f192727e8a34714be2b450efdfaf72ff77bd1a31dad78a86975cfc93029003","url":"/audio-research-portal/client/papers/2026-11-30/2611-37299/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"007c48f718ff3c0abba77d9e10288fe72909569a8a7d94bc06b9bdbba4286227","url":"/audio-research-portal/client/papers/2026-11-30/2611-37299/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e26f9acd539deeb5380249aae2a95d0be407a3913b77d545b35251671d231eab"
paper_digest_api_reader_plan_sha256: "e063ed6b3cdcc6a402523b67f5608cb843082e7c4d0a26fdbfc82aec1ddc9e50"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7c2c3aa1cd7a27930830cd9f07dee9db7663447c059debdfc0c667d02b823165"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "97e5dcc015d4373d08fc05d6af0327e69ecf612dfc6baddcff207b8e141c950e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0c56472fbbfe22c7230fdea738ba491db4677a607021c613a30bc23af078bf15"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e9c08dc7fa03cd454ed635a2a89055ddf8f2a05784fae47005e2a81f7a1e1a64"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 多分辨率并行扩展如何提升视频问答的推理多样性

> 英文题目：*[Multi-Resolution Parallel Scaling for Video Question Answering at TREC 2026](https://arxiv.org/abs/2611.37299v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[测试时计算扩展](/audio-research-portal/papers/?concept=method.test-time-scaling)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.2/10 | 技术严谨 7.1/10 | 实验充分 6.7/10 | 清晰度 6.5/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 5.8/10


## 👥 作者与机构

- Andreas Goulas：CERTH-ITI, Thessaloniki, Greece；Queen Mary University of London, London, UK
- Ioannis Patras：Queen Mary University of London, London, UK
- Vasileios Mezaris：CERTH-ITI, Thessaloniki, Greece

## 📌 核心摘要

**问题与瓶颈：** 本文处理 TREC 2026 视频问答中的选择题与开放作答两类任务，输入为单段视频 V、对应问题 Q 与 16 kHz 音轨 A，输出为选项排序或开放答案字符串排序，要求跨视频、音频与文本做时空推理。评测视频混合 YouTube 短视频与授权电影长片段子集，其中后者平均时长约 1 分钟至 2 分钟，标注含人工与自动生成两类。现有并行扩展多对各流采用固定时空分辨率，仅靠抽取不同帧子集扩大覆盖，难以同时保留全局语义与局部运动等互补信号，且单条过长推理链易陷入过度思考，制约多样性与聚合效果。

**核心思路与方法架构：** 与固定分辨率多流相比，本文增量是在并行流之间改变时空分辨率并保留联合解码，其余问答流程沿用冻结模型的思维链推理（Chain-of-Thought，CoT）。对一段时长为 T 且含 N 帧的视频，流 p 按采样率预算 fp 与帧上限 Mp 取帧数并均匀铺满全片，例如主配置同时构造 4 fps / 128 帧的稀疏全局视图与 16 fps / 256 帧的稠密运动视图，每流视觉词元上限 L 为 8192，超像素预算者按双线性插值近似保宽高比缩小，音轨与问题 Q 及已生成前缀在各流间共享。冻结的 Qwen3-Omni-30B-A3B-Thinking 混合专家模型仅用其中 Thinker 文本输出部分，以 P 路扩展批量联合解码，在每个解码步对各流对数几率（logits）做均值池化，经温度 1.0 与 top-p 0.95、top-k 20 过滤采样出下一词元并广播至所有流，使推理词元与答案词元全程共享同一前缀，全程无参数更新且每次一问离线执行，直击固定分辨率表征单一的根因。

**关键实验与核心代价：** 在 TREC 2026 官方评测的 2428 个选择题上，主配置 P 为 2、D 为 5、视图为 4/128 与 16/256，在 top-1 准确率上以 81.3% 高于 4 fps 单流基线的 80.7% 与 16 fps 单流基线的 80.4%，平均倒数排名以 0.871 高于基线最优的 0.868，而尝试预算从 D 为 1 到 5 再到 10 时该配置的平均倒数排名从 0.855 升至 0.871 再升至 0.874，准确率则在 D 为 5 时最高。在人工参考的开放作答首位质量上，主配置以语义文本相似度 50.7、METEOR 24.5 与 BERTScore F1 89.5 均高于 4 fps 单流基线的 50.5、23.4 与 89.3，打乱排序的对照以 44.7、22.3 与 88.1 明显回落，支撑按频次排序的有效性。代价上单卡 NVIDIA RTX PRO 6000 实测总耗时从单流选择题 29 h 增至双流 34 h、开放作答从 159 h 增至 180 h，单答案记录生成时间从 13.0 s 增至 16.6 s，增幅温和但仍需承担双路批量与多次尝试开销。

**适用边界与深读导览：** 上述结论成立于冻结单骨干、官方分组与排序规则及单问单次扩展批量的前提下，音频加载失败时退为纯视频输入，缺失视频以空帧占位，开放作答不足 10 个时以固定文本提示改写最高频答案补足，选择题以随机打乱补全。结论未覆盖更换骨干或专有大参数模型时的相对位置，主配置选择题按跨参赛口径为 81.30% 仍低于全部参赛最高 84.76%，开放作答语义相似度居 44 次提交中第二，且长视频记忆、统计显著性与真实部署成本未经验证。欲深究每步对数几率池化与频次排序公式及消融取舍，可查阅下文方法概述和架构与实验结果对应小节对照表 1 至表 2 与耗时记录理解。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 视频问答并行推理为何需要互补视角而非固定分辨率重复采样

TREC 2026 视频问答评测同时考察选择题作答与开放答案生成，视频来源包括短视频与平均时长约 1 分钟至 2 分钟的电影片段，标注既有人写参考答案也有自动生成的问答对。查询可能需要跨视频、音频与文本进行时空推理，例如根据动作先后与声音线索判断事件因果。系统一次处理一个问题，输入为视频、问题与音频轨，输出为排序后的候选答案清单，选择题输出选项序号排序，生成任务输出前 10 个答案。

此前并行推理的主流做法是在固定时空分辨率下重复采样，例如从不同帧子集生成多条思维链，再用多数投票或外部打分挑选答案。视频领域也有按固定间隔分配帧子集、再汇合各流输出概率的做法。这类做法扩大了视觉覆盖，但所有并行流看到的是同一尺度的画面，难以同时保留全局语义与局部运动细节，互补性受限。

延长单条推理链的另一条路是增加思维链长度，但过长的链条容易出现过度思考，且难以通过多样性对冲偶然错误。小批量并行解码在访存受限的自回归推理中延迟增长较为平缓，因而更适合用额外算力换取多样性。问题在于如何让并行算力真正带来不同视角，而不只是同一分辨率的重复抽样。

本文提出多分辨率并行扩展，用采样率与帧上限不同的视角观察同一视频，并通过每步平均对数几率在解码过程中共享信息，再用最多 \(D\) 轮尝试的频率排序得到最终清单。开放生成还为每条流与每轮尝试独立抽取少量纯文本示例以增加提示多样性。整个做法不更新模型参数，仅利用冻结模型的推理能力。

### 双分辨率并行解码总览：冻结大模型同时处理两种时空视角

与固定分辨率并行做法相比，本文的实质增量是让并行流看到不同分辨率。保留的做法是冻结 Qwen3-Omni-30B-A3B-Thinking 主干的思维链推理与共享音频和问题文本，替换的是所有流共用同一种采样率的做法，改为一条 4 fps、上限 128 帧的低速率视角搭配一条 16 fps、上限 256 帧的高速率视角。两条流在每一步解码时平均对数几率，再用最多 \(D\) 轮尝试做频率排序，开放生成还引入独立抽样的少量示例。

#### 信号规格与张量流程

信号规格方面，音频以 16 kHz 载入，载入失败则退为纯视频输入。每条流的最大视觉词元预算为 \(L = 8,192\)，对应像素预算为 8,192 × 32 × 32 × 2，超限视角经双线性插值近似保宽高比缩小。生成采用温度 1.0、 top-p 0.95、 top-k 20，单次调用上限为 1,024 个新词元且包含推理词元，仅当响应包含思维链结束标记才视为有效接受。

以下为贯穿全文的教学例子，用于追踪张量流程。设输入为一段时长为 \(T\) 的视频及其 16 kHz 音频与文本问题，若单取 1 秒音频则对应 16,000 个采样点。第一步到第三步的顺序为，按各自采样率预算与帧上限做全片均匀采样得到多个视角，同一问题只构造一次并在多轮尝试间复用。接着各视角分别映射为不超过 \(L\) 个视觉词元的序列，音频与问题与已生成前缀在 \(P\) 条流之间共享并扩展为批量大小为 \(P\) 的批次。最后冻结大模型对该批次做联合解码，每步汇合后再采样一个新词元并广播回所有流，保证各流前缀始终一致。原文未披露词表大小与隐层维度，此处不虚构具体数值。

#### 原图导引与执行轮廓

为一次看清多视角如何进入同一解码循环，可先沿箭头看主路径，从左侧两种采样密度的视角出发，经中间冻结模型的批量处理与对数几率汇合，再到右侧多轮尝试的频率排序，重点关注双分支在何处汇合与广播回路，下段结合像素逐块解释。

[![原论文 Figure 1：Multi-resolution parallel decoding for audio-visual QA.](https://arxiv.org/html/2611.37299v1/architecture.svg)](https://arxiv.org/html/2611.37299v1/architecture.svg)

*论文图 1：多分辨率并行解码示意：两路不同采样视角经冻结大模型汇合后广播再做频率排序（原论文 Figure 1）。*

原图左侧以不同方块数量示意低速率与高速率视角，中间为批量大小为 \(P\) 的冻结多模态大模型，上方为共享的音频、问题与已生成前缀，下方为开放生成每流每轮独立抽样的 5 个纯文本问答示例。中间经平均对数几率得到汇合表示，采样得到新词元后沿虚线广播回所有流，右侧对最多 \(D\) 轮尝试的可接受答案做频率排序并输出前 \(K\) 个。该图未给出具体张量维度，仅表达分支汇合与循环关系。

### 每步平均对数几率与频率排序：信息汇合与多样性来源

#### 采样数与对数几率汇合

与仅在答案阶段汇合的做法不同，本文在包含推理词元的每一步都做汇合。 \(P\) 条流各自算出当前步的对数几率向量后取平均，再对平均后的向量做温度放缩与 top-k 与 top-p 过滤并采样，下一个词元被广播到所有流。这种做法让低速率的全局语义与高速率的局部运动在生成推理链的过程中持续相互牵制，而非各自写完再投票。

第一步需要决定每条流实际取多少帧。设视频共有 \(N\) 帧、时长为 \(T\)，第 \(p\) 条流的采样率预算为 \(f_{p}\)、帧上限为 \(M_{p}\)，目标是取遍全片的均匀采样帧数 \(n_{p}\)，单位为帧，均为非负标量，下式给出其计算目标。

\[n_{p}=\left\lfloor\min\left(N,M_{p},f_{p}T\right)\right\rfloor\]

该式取三者最小值后再向下取整，直觉是同时受原始帧数、内存上限与速率预算约束，任一瓶颈都会截断采样。例如时长很大时速率预算乘积可能远超帧上限，此时帧上限起作用，视角变为稀疏全局覆盖，时长很小时原始帧数起作用，避免无意义填充。得到的帧数决定该视角的均匀采样位置与后续视觉词元数，直接影响两条流的互补程度与每步汇合时的信息构成。

#### 汇合分布与多样性补全

第二步需要把 \(P\) 条流的分布汇合为一个分布。设第 \(p\) 条流在第 \(t\) 步的对数几率向量为汇合前的分布表示，维度对应词表大小，目标是得到汇合后的平均向量，同样为词表维度的向量，下式给出其计算目标，符号含义与上段保持一致。

\[\bar{\mathbf{z}}_{t}=\frac{1}{P}\sum_{p=1}^{P}\mathbf{z}_{t}^{(p)}\]

平均操作的统计直觉是让各视角对同一前缀的下一词元投票，极端情形下若某流对特定词元给出极高分而另一流给出极低分，平均后该词元仍可能被保留或抑制，起到软性协商而非硬性否决的作用。当 \(P = 1\) 时该式退化为单流解码，当 2 流完全一致时汇合无额外增益。汇合向量经温度与过滤采样后生成新词元并广播，保证下一轮所有流基于同一前缀继续推理，不更新冻结参数，仅驱动推理路径选择。开放生成还为每流每轮独立抽取 5 个来自去年 500 条训练示例的纯文本问答对，不含视频与音频且允许跨流重叠，若轮数用尽仍不足 10 个不同答案，则用同一冻结模型改写最高频答案补足，选择题则随机打乱未选中选项补全清单。

### 双流小幅超越单流：选择题精度与开放生成首位质量的实测对比

#### 评测口径与公平性前提

评测采用 TREC 2026 组织方报告的官方分数，选择题在 2,443 条查询中剔除 15 条损坏后保留 2,428 条，指标为首位准确率与平均倒数排名，数值越大越好。开放生成同时报告人工参考与人工加替代参考两种设定，指标为首位答案的语义相似度、 METEOR 与 BERTScore F1，以及前 10 个答案的归一化折损累计增益，所有分数均乘以 100。所有运行共用同一冻结主干，选择题为零样本，开放生成每流每轮配 5 个示例，均为离线批量推理而非流式因果系统。下表列出 5 个选择题提交的并行数、尝试预算、视角配置与精度和排序质量，可先对比单流与双流在相同预算下的差异。

| Run ID | P | D | Views | Accuracy (%) | MRR |
| --- | --- | --- | --- | --- | --- |
| certhiti1x_mc | 1 | 5 | 4/128 | 80.7 | 0.867 |
| certhiti1x_mc_16fps | 1 | 5 | 16/256 | 80.4 | 0.868 |
| certhiti2x_mc_1depth | 2 | 1 | 4/128, 16/256 | 80.4 | 0.855 |
| certhiti2x_mc (main) | 2 | 5 | 4/128, 16/256 | 81.3 | 0.871 |
| certhiti2x_mc_10dep | 2 | 10 | 4/128, 16/256 | 81.1 | 0.874 |

双流主力在尝试预算 \(D = 5\) 时达到 81.3% 准确率，超过 4 fps 单流基线的 80.7% 与 16 fps 单流基线的 80.4%，优势为 0.6 个百分点，平均倒数排名为 0.871，略高于基线最好的 0.868。双流在 \(D = 1\) 时仅为 80.4% 与 0.855，增至 \(D = 5\) 后两项均明显提升，增至 \(D = 10\) 时准确率为 81.1% 略有回落而平均倒数排名升至 0.874 为全表最高，说明更多尝试有助于排序但不必然提升首位精度。下表列出 4 个开放生成提交在两种参考设定下的首位质量与前 10 排序质量，可重点看双流相对两条单流基线与随机打乱对照的差距。

| Run ID | P | Views | Top-1 answer STS | Top-1 answer METEOR | Top-1 answer BERTScore F1 | NDCG@10 STS | NDCG@10 METEOR | NDCG@10 BERTScore F1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Human Answers Only |  |  |  |  |  |  |  |  |
| certhiti1x | 1 | 4/256 | 50.5 | 23.4 | 89.3 | 89.9 | 77.2 | 99.1 |
| certhiti1x16fps | 1 | 16/256 | 50.1 | 23.4 | 89.3 | 89.9 | 77.6 | 99.2 |
| certhiti1x_random | 1 | 4/256 | 44.7 | 22.3 | 88.1 | 88.0 | 76.9 | 98.9 |
| certhiti2x (main) | 2 | 4/128, 16/256 | 50.7 | 24.5 | 89.5 | 90.2 | 78.0 | 99.2 |
| Human + Alternative Answers |  |  |  |  |  |  |  |  |
| certhiti1x | 1 | 4/256 | 52.7 | 25.6 | 89.8 | 90.2 | 78.4 | 99.1 |
| certhiti1x16fps | 1 | 16/256 | 52.3 | 25.6 | 89.7 | 90.2 | 78.9 | 99.2 |
| certhiti1x_random | 1 | 4/256 | 46.9 | 24.8 | 88.6 | 88.5 | 78.2 | 98.9 |
| certhiti2x (main) | 2 | 4/128, 16/256 | 53.0 | 26.9 | 89.9 | 90.5 | 79.2 | 99.2 |

人工参考下双流主力的首位语义相似度为 50.7， METEOR 为 24.5， BERTScore F1 为 89.5，分别超过 4 fps 基线的 50.5、 23.4 与 89.3，其中 METEOR 优势为 1.1 分。人工加替代参考下对应为 53.0、 26.9 与 89.9，同样高于两条基线。前 10 排序中双流在多数列取得最高，个别 BERTScore 列与 16 fps 基线并列为 99.2，并未拉开差距。随机打乱排序的对照仅为 44.7、 22.3 与 88.1，远低于原排序，支持按频率排序的有效性，但所有分数均为自动指标，未报告人工听测与方差区间。

#### 全场位置与未胜出项

为定位自身成绩在全场中的相对位置，可先看选择题全场条形图的横纵轴与颜色图例，横轴为按首位准确率排序的全部提交，纵轴为首位准确率百分比，红色为本文 5 次提交，灰色为其他队伍提交，重点看红色条块所处的分位与最高灰色条块的差距，下段结合像素说明峰值与分布。

![原论文 Figure 2：MC results across all TREC 2026 VQA participants.](/audio-research-portal/images/papers/2611.37299/figure-3-ef01bb5ae3c720d8.png)

*论文图 3：选择题全场准确率条形图：红色为本文提交，灰色为其他提交，按准确率排序（原论文 Figure 2）。*

像素显示纵轴为 0 至 100% 的首位准确率，横轴按准确率从高到低排列，左侧最高灰色条块约为 84.76%，中间红色条块集中在 80.4% 至 81.3% 区间，右侧尾部最低降至约 40% 附近。本文主力为 81.30%，并未夺得全场最高，开放生成主力在 44 次提交中按首位语义相似度排名第 2。跨队伍比较并不严格公平，其他提交可能采用不同主干与更大参数量，本文双流相对单流的增益限定在同一冻结主干与相同解码设置下成立，且 BERTScore 排序增益已接近饱和。

### 尝试预算、随机对照与耗时：频率排序有效且双流延迟增长平缓

尝试预算对照显示，双流在 \(D = 1\) 时选择题准确率与单流基线持平，增至 \(D = 5\) 后达到全表最高的 81.3%，继续增至 \(D = 10\) 时回落至 81.1%，而平均倒数排名则从 0.855 升至 0.871 再升至 0.874。开放生成中同一答案集合经随机打乱后首位语义相似度从 50.5 降至 44.7， METEOR 从 23.4 降至 22.3，说明频率排序而非答案字符串本身带来了首位增益。

下表给出单卡上单流与双流的总耗时与每答案平均生成耗时，尝试预算分别固定为选择题 5 轮与开放生成 30 轮，统计含初始化、数据载入、解析排序与改写等全部开销，可先看双流相对单流的增幅是否与小批量访存受限的预期一致。

|  | Multiple-choice | Multiple-choice | Answer-generation | Answer-generation |
| --- | --- | --- | --- | --- |
| Parallel streams P | 1 | 2 | 1 | 2 |
| Generation attempt budget D | 5 | 5 | 30 | 30 |
| Total runtime (h) | 29 | 34 | 159 | 180 |
| Mean generation time per submitted answer (s) | N/A | N/A | 13.0 | 16.6 |

选择题总耗时从 29 小时增至 34 小时，增幅约 17%，开放生成从 159 小时增至 180 小时，增幅约 13%，每答案平均生成耗时从 13.0 秒增至 16.6 秒，增幅约 28%。所有评测一次处理一个问题并将 \(P\) 条流放入同一扩展批次，权重访存被多流分摊，因而延迟增长平缓。但耗时为近似值且含断点续跑与网络文件传输开销，未做多次重复与置信区间， 13.0 秒等为提交答案所附记录时间的均值而非端到端延迟。

缺失的归因包括未测试 \(P\) 大于 2 的情形，未设置同分辨率双流对照以分离算力与分辨率多样性的贡献，未做音频缺失与视频缺失的单独消融，也未扫描温度与过滤阈值。未胜出项是双流在 \(D = 10\) 时首位准确率不及 \(D = 5\)，开放生成 BERTScore 前 10 排序与单流并列而无实质超越，说明增益集中在首位语义与词汇指标而非全排序饱和区。

### 冻结推理的边界与复现核对：何时选用双流与何种条件尚未验证

方法假设冻结模型的思维链可直接用于音频视觉问答，且频率能近似代表正确性，这在多样性不足或模型系统性偏置时可能失效。实现上缺失或损坏视频用空帧占位且无音频，音频载入失败退为纯视频，仅接受含结束标记的响应，不足 10 个答案时靠改写最高频答案补足，选择题靠随机打乱补全，这些补足策略可能引入风格漂移。耗时为近似值且含额外开销，不宜直接视为部署延迟。

下表列出原文附录报告的硬件与软件环境，可作为复现核对的起点，重点看显卡型号与显存、系统内存、操作系统与深度学习框架版本是否与本地条件一致，下段结合正文说明其对复现耗时与精度的潜在影响。

| Hardware and system | Hardware and system | Software | Software |
| --- | --- | --- | --- |
| GPU | NVIDIA RTX PRO 6000 Blackwell (96 GB) | Python | 3.12.3 |
| System memory | 250 GB | PyTorch | 2.10 |
| Operating system | Ubuntu 24.04 LTS | Transformers | 5.16.1 |
| CUDA | 12.8 |  |  |

环境为单张 NVIDIA RTX PRO 6000 Blackwell 96 GB，内存 250 GB， Ubuntu 24.04 LTS， CUDA 12.8， Python 3.12.3， PyTorch 2.10， Transformers 5.16.1，半精度与 FlashAttention-2 推理。原文未给出代码与权重获取方式，也未提供可运行演示地址，本次未确认到公开下载，不视为已公开。复现需区分代码是否开源、权重是否提供下载、系统是否可直接运行三件事，目前三者均未得到确认，仅提示词文本与环境版本可照抄。

工程选型上，若追求首位准确率可选用双流 \(P = 2\) 与 \(D = 5\) 的组合，若更看重排序质量可将选择题预算增至 \(D = 10\) 以换取更高的平均倒数排名，但需接受约 20% 左右的耗时增长。尚未验证的条件包括更长视频、其他语种与噪声音频、实时流式与多问题并发，以及不同主干下的增益是否保持。原文未提供试听或观看演示页，复现时应以官方自动指标为准，不臆测听感与画质观感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频以 16 kHz 载入，失败时退为纯视频输入，每条流视觉词元预算 L 为 8,192，对应像素预算 8,192 × 32 × 32 × 2，视角经双线性插值缩小，单卡批量大小为并行流数，平均每答案生成耗时 13.0 秒至 16.6 秒，原文未披露音频编码器帧率与延迟分解。
- **训练与评测数据**：无模型训练阶段，全程冻结推理，开放生成每流每轮抽取 5 个纯文本示例，取自上一年 500 条训练示例，不含视频与音频，选择题为零样本，评测为 TREC 2026 视频问答 2,428 条选择题与相应开放生成查询，含人工与自动标注，短视频与 1 分钟至 2 分钟电影片段。
- **算力与训练耗时**：单张 NVIDIA RTX PRO 6000 Blackwell 96 GB，系统内存 250 GB，操作系统 Ubuntu 24.04 LTS，CUDA 12.8，Python 3.12.3，PyTorch 2.10，Transformers 5.16.1，半精度与 FlashAttention-2 推理，一次处理一个问题。
- **核心超参数与配置**：温度 1.0，top-p 0.95，top-k 20，单次调用上限 1,024 个新词元，视觉词元预算每流 8,192，视角为 4 fps 上限 128 帧与 16 fps 上限 256 帧组合，选择题尝试预算 D 为 1 至 10，开放生成初始预算 D 为 30，接受需含结束标记。
- **推理速度与部署开销**：单卡上选择题总耗时约 29 小时增至 34 小时，开放生成约 159 小时增至 180 小时，双流相对单流增加约 17% 与 13%，开放生成每答案平均生成耗时由 13.0 秒增至 16.6 秒，增幅约 28%，耗时含初始化与文件传输等开销，批量大小为并行流数。
- **开源产物与协议状态**：原文未给出代码与权重获取方式，也未提供可运行演示地址，本次未确认到公开下载，不视为已公开，附录仅列出提示词文本与软硬件环境版本，未说明许可与运行脚本覆盖情况。
- **附录与补充材料要点**：附录给出选择题、改写与开放生成的提示词文本，以及硬件与软件版本表，未提供证明过程，补充说明缺失视频用空帧占位与音频缺失退化策略，失效案例与许可限制原文未展开。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.37299v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：跨并行流改变时空分辨率并在每解码步均值池化对数几率广播共享前缀，公式完整且全程免训练可核查。

- 核心优势：在2428问官方选择题与开放作答上设双单流基线、D为1/5/10扫描及打乱排序负对照，趋势可核对。

- 核心优势：在单张NVIDIA RTX PRO 6000上实测双流总耗时与单答案生成时间，量化约17%/13%/28%的温和开销。

- 主要短板：主双流仅领先最强基线0.6个百分点与0.2点语义相似度，未报告统计显著性与方差且仅用单一冻结骨干验证。

- 主要短板：未消融对数几率池化相对独立投票的独立贡献，未量化音频通道贡献，且开放作答4fps基线帧上限不对齐。

---

[← 返回 2026-11-30 音频研究日报](/audio-research-portal/posts/2026-11-30/)
