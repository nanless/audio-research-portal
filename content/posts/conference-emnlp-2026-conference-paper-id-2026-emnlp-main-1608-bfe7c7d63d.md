---
title: "Stride-k Subsampling: Train-Free Audio Token Reduction for Whisper"
date: 2026-12-04
draft: false
description: "论文提出步长 k 隔点采样，在卷积主干后与编码器后保留每第 k 个词元，复合步长 2 将音频词元减少 75% 并降低总计算量约五成，代价集中在困难声学条件与细粒度时间感知任务上。"
tags: ["信号处理", "音频大模型", "高效推理", "语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "隔一取一的无训练压缩：Whisper 音频词元缩减"
paper_digest_original_title: "Stride-k Subsampling: Train-Free Audio Token Reduction for Whisper"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1608"
paper_digest_workbench_source_sha256: "4b5d9f36771a0488ef4dce2151b55850c39f3cb676ca6fa0a956dbacc2d106bb"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1608/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1608.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文提出步长 k 隔点采样，在卷积主干后与编码器后保留每第 k 个词元，复合步长 2 将音频词元减少 75% 并降低总计算量约五成，代价集中在困难声学条件与细粒度时间感知任务上。"
paper_digest_reader_sections: [{"heading":"固定 1,500 词元接口为何存在可压缩冗余","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"隔一取一的确定性降采样与双位置部署","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"卷积主干重叠与编码器重分布的非对称衰减","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"复合隔二采样在识别与理解任务上的收益与代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"噪声、语言与编码器前端决定的适用边界","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"何时可用隔二采样及复现与选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Artificial Intelligence, Chung-Ang University, Seoul, Republic of Korea"],"name":"Chanhee Cho"},{"affiliations":["Department of Artificial Intelligence, Chung-Ang University, Seoul, Republic of Korea"],"name":"Junhyuk Choi"},{"affiliations":["Department of Artificial Intelligence, Chung-Ang University, Seoul, Republic of Korea"],"name":"Bugeun Kim"}]
paper_digest_abstract_sha256: "e6d42df46d059bb18d4ee66aef3302b7ad52b2f056cc251d87ca75d2ddfc74f2"
paper_digest_sidecars: {"citation.bib":{"sha256":"205e2e7c52d40fbe58d359f53d870e394a4cb9fe2fd436ba2f2ebc0f1686512a","url":"/audio-research-portal/client/papers/2026-12-04/conference-bfe7c7d63dbfa48e9506fb6d/citation.bib"},"citation.json":{"sha256":"68bcffd1aeaf66254a1a3c44d75d557b6bf7454ad15c327f7fa09c0db52b1d1c","url":"/audio-research-portal/client/papers/2026-12-04/conference-bfe7c7d63dbfa48e9506fb6d/citation.json"},"citation.ris":{"sha256":"0b4c41447a57dfa6f2c29c935c9111f03cf49a7e6673dc64efa50d9f817e941b","url":"/audio-research-portal/client/papers/2026-12-04/conference-bfe7c7d63dbfa48e9506fb6d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ac14603dcb33b88dd14792e8a93efbfae84df505e359a98c6bc398139e1c5319","url":"/audio-research-portal/client/papers/2026-12-04/conference-bfe7c7d63dbfa48e9506fb6d/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1608"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1608"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1608"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1608/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1608.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "28b247b1039cc0891286273b4b31b99b9b22c20994ee57d142d4bfb360134637"
paper_digest_api_reader_plan_sha256: "3ac872f2f84d1aa803dd8c395a7f25e79103c0164d9bdecd51009bb12a51db7e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "92bcd5b40d47153daee46379228b898321c6f0b25225a9bcb373b5d88445a101"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0059f7dc567eecf016c317585bab08094313d84059d2940f29a1ef2b2d60e4ce"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3693a185d7b94b2d927eb39bed073e236aa9e74e269b7953905414d9f5a17ce6"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d31c9c5c97f94de541369712fa7b938e9e92f2d4c1c5c07f6ac22b8606e822e8"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"model_family","id":"model_family.audio-language","label":"音频大模型"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "信号处理"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 隔一取一的无训练压缩：Whisper 音频词元缩减

> 英文题目：*Stride-k Subsampling: Train-Free Audio Token Reduction for Whisper*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1608`
> DOI：`10.18653/v1/2026.emnlp-main.1608`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1608/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1608.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **模型家族**：[音频大模型](/audio-research-portal/papers/?concept=model_family.audio-language)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.3/10 | 技术严谨 7.4/10 | 实验充分 8.3/10 | 清晰度 6.6/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 6.1/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Chanhee Cho：Department of Artificial Intelligence, Chung-Ang University, Seoul, Republic of Korea
- Junhyuk Choi：Department of Artificial Intelligence, Chung-Ang University, Seoul, Republic of Korea
- Bugeun Kim：Department of Artificial Intelligence, Chung-Ang University, Seoul, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** Whisper 把语音固定编码为 1500 个音频词元并将其作为自回归解码器交叉注意与下游大语言模型上下文的接口，词元数量直接决定解码与预填充代价。Whisper 以 25 ms 汉恩窗与 10 ms 跳长提取对数梅尔特征，卷积前端再以步长 2 聚合重叠帧，使每个编码器词元的有效感受野宽于其时间间隔，相邻词元天然共享声学支撑。已有压缩路线或依赖蒸馏微调重训练而无法直接用于已部署检查点，或在编码器之后按注意力分数与相似度剪枝而从未缩短编码器输入长度，还引入数据相关的辅助计算。

**核心思路与方法架构：** 与最接近的注意力剪枝相比，本文的实质增量是去掉全部数据相关选择与训练，仅用确定性索引 \(H' = H[::k, :]\) 保留每第 \(k\) 个词元，并将其分别置于卷积前端之后与编码器变换器之后，复合时可叠加使用且不增加参数与辅助计算。沿一个 30 秒输入追踪，3000 帧对数梅尔特征经卷积前端变为 1500 个词元，输入侧步长 2 将其减至 750 个再送入编码器，输出侧步长 2 再将其减至 375 个后送入解码器或下游大模型，全程冻结权重且无需重训练。几何计算给出感受野 \(R = 65\) ms 与间隔 \(S = 20\) ms，\(k = 2\) 时仍保留约 62% 的累积重叠且无覆盖缺口，\(k = 3\) 时重叠骤降至约 8%，\(k \ge 4\) 时首次出现显式覆盖缺口，这直接限定了输入侧的安全范围。

**关键实验与核心代价：** 在 LibriTTS 上 Whisper Large 的词错率（WER，越低越好 ↓）基线为 4.31%，输入侧 \(k = 2\) 为 4.63% 而输出侧 \(k = 2\) 为 4.30%，\(k = 3\) 时输入侧骤升至 16.20% 而输出侧仅为 4.69%，呈现非对称退化。复合步长 2 将音频词元减少 75%，Large 在 LibriTTS 上从 4.31% 变为 5.38%，在 ESD 上从 9.63% 变为 10.64%，在 Common Voice 上从 11.66% 变为 21.56%，对应总 GFLOPs 从 2577.71 变为 1119.27，降幅为 56.6%，而端到端延迟仅从 313.94 ms 变为 295.17 ms。同一配置迁移到三个语音大模型时，Audio Flamingo 3 在 MMSU 感知组从 42.67% 变为 41.67%，在推理组从 77.19% 变为 74.38%，Qwen2-Audio 与 LLaMA-Omni 2 下降更大，三个模型延迟分别降低 22.3%、19.6% 与 27.4%，而 SpeechPrune 在同等 75% 压缩下精度更低且 FLOPs 降幅更小。主导收益来自双位置互补冗余的叠加，主要代价集中在噪声、众包录音与依赖暂停语调计数的细粒度时序任务，线性中心核对齐（CKA）的衰减形状差异为此提供了表示层证据。

**适用边界与深读导览：** 结论仅在基线本身较强且输入较干净可控时成立，Common Voice 与低信噪比下缺口迅速放大，且方法要求编码器前端满足 \(R \ge kS\) 的重叠条件，Whisper 与 Phi-4 多模态卷积前端满足而 wav2vec 2.0 等波形直输编码器不满足并在 \(k = 2\) 即崩溃。方法还须能改写编码器内部计算而不适用于仅开放接口的闭源模型，依赖语调暂停与事件计数的任务相对更脆弱。欲深究感受野推导可查附录 A，CKA 测量与衰减曲线可查第 5 节与附录 E 至 F，复合配置与跨模型对比可查第 6 节与表 2 及附录 H 至 M。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 固定 1,500 词元接口为何存在可压缩冗余

Whisper 把 30 秒音频统一编码为 1500 个词元，该序列同时服务于两类下游。一类是识别解码器，在每个自回归步骤都要对全部音频词元做交叉注意力，计算量随词元数线性增长。另一类是基于 Whisper 的语音语言模型，把音频词元拼接到大语言模型上下文前，预填充代价同样受词元数支配。缩减词元数因此成为同时降低两类系统开销的公共手段。

冗余首先来自前端处理。对数梅尔特征使用 25 ms 窗与 10 ms 跳长，相邻帧已有约 60% 时间支撑重叠。卷积主干进一步聚合约 5 个相邻梅尔帧，使每个主干后词元的有效感受野达到约 65 ms，而相邻词元间隔仅为 20 ms。按此几何关系，隔一保留仍无覆盖缺口，保留词元的累积重叠在全长上仍可达约 62.4%。这为无训练的索引式删减提供了物理基础。

#### 输入重叠与评估框架

重叠与缺口可按感受野与间隔直接估算。记单个词元感受野为约 65 ms，相邻词元间隔为 20 ms，保留间隔为步长与间隔之积。步长为 2 时保留间隔为 40 ms，仍小于感受野，相邻保留词元重叠约 25 ms，全长累积后经 30 秒归一化仍保留约 62.4% 全局重叠且无覆盖缺口。步长为 3 时保留间隔增至 60 ms，重叠仅余约 5 ms，全局重叠跌至约 8.3%，已从缩减冗余转向删除信息。

步长为 4 起保留间隔超过感受野，显式时间缺口开始出现并随步长继续扩大。论文因此把诊断区间定为 \(k = 1\) 至 \(k = 6\)，既覆盖无缺口区间，也观察超出重叠区间的行为。识别效果用词错误率衡量，效率用总 GFLOPs 与端到端延迟衡量，总 GFLOPs 记为编码器部分与解码器交叉注意力部分之和。全部模型均在冻结状态下评估，不做训练与微调，也不引入辅助选择模块。

评估覆盖微型、小型、中型、大型等 5 种规模，语料包含朗读、情感表达与众包 3 类条件。朗读语音干净规范，情感语音在受控环境录制，众包语音设备与噪声更多样。三者在基线词错误率上形成由易到难的排序，为检验稳定性随输入难度变化提供了对照。编码器耗时与解码器耗时分别计时并同步后累加，使跨规模与跨步长的差异可归因于算子本身而非抽样波动。

#### 既有压缩与本文切入

已有压缩路线并未直接利用该输入端冗余。蒸馏、微调与重训练需要额外训练，无法直接用于已部署检查点。免训练剪枝多作用于编码器已处理过的隐状态、编码器输出或送入语言模型的词元，没有缩短编码器变换器实际处理的输入长度。同时，这些方法依赖注意力分数或相似度等数据相关准则，需要额外计算并产生随输入变化的词元集合，部署形态不够稳定。

论文把操作定义为在两个位置做确定性降采样。输入侧位于卷积主干之后、编码器变换器之前，先对主干输出做 \(H[::k,:]\) 索引，再加位置编码并送入编码器变换器，编码器与解码器同时看到约 \(1500/k\) 长度。输出侧位于编码器变换器之后、解码器交叉注意力之前，先让编码器处理完整 1500 个词元，再对编码器输出做同样索引，只缩短解码器看到的长度。两者都不增加参数，不引入选择计算，可直接插入已部署模型。

计算量分工也随位置而异。基线编码器处理长度与送入解码器的长度均为 1500。输入侧降采样使两者同降至约 \(1500/k\)，编码器自注意力与解码器交叉注意力同时受益。输出侧降采样保持编码器处理长度为 1500 不变，只把送入解码器的长度降至约 \(1500/k\)，节省集中在解码器交叉注意力一侧。该分工为理解复合降采样何以同时压缩两侧提供了基础。

两处位置的冗余来源不同，这解释了后续非对称表现。输入侧依赖声学重叠，输出侧依赖编码器自注意力在邻域内重新分配表征。论文用相邻词元相似度随帧距的衰减形态区分两者，前者连续衰减，后者先降后平。这一区分直接引出复合采样的动机，若两处冗余相互独立，便可在两处同时隔一保留，将 1500 个词元降至 375 个。

### 隔一取一的确定性降采样与双位置部署

实质增量非常克制：不增加参数，不引入相似度计算与注意力选择，仅用索引保留每第 k 个词元。与最近的免训练剪枝相比，改动在于把压缩点前移到编码器输入端，并允许输入侧与输出侧同时作用。与蒸馏压缩解码器相比，改动轴正交，一侧缩减音频词元，另一侧缩减解码器深度，因此可以叠加。信号规格完全沿用 Whisper 前端，不改变窗长、跳长与主干结构。

#### 索引定义与两处分工

操作可记为 \(H' = H[::k, :]\)，其中 \(H\) 为长度为 \(T\) 的编码器表征，保留下标为 0，k，2k 的行，长度降为约 \(T / k\)。输入侧在卷积主干后立即执行，编码器变换器处理的序列由 1500 缩至约 1500 / k，编码器自注意力与解码器交叉注意力同时受益。输出侧在编码器变换器后执行，编码器仍处理完整 1500 个词元，仅解码器看到的长度缩至约 1500 / k，节省集中在交叉注意力。

以 1 秒音频为例跟踪张量形态有助于理解全流程。30 秒对应 1500 个词元，故 1 秒对应约 50 个主干后词元。对数梅尔阶段 1 秒约有 100 帧，经步长 2 的卷积主干聚合为 50 个词元，特征维度保持模型隐层宽度不变。输入侧步长 2 通过索引取下标 0，2，4 等，将 50 个减为 25 个，再送入编码器变换器。输出侧步长 2 则让编码器先处理完整长度，再将输出从 50 个减为 25 个。复合步长 2 先后各做一次隔一取一，30 秒从 1500 个降至 750 个再降至 375 个，1 秒则从约 50 个降至约 12 个。

#### 冻结边界与下游衔接

训练与参数边界清晰：全程无模型训练阶段，所有 Whisper 与语音语言模型均处于冻结推理状态，不更新权重，不学习选择器，不做低秩适配。梯度无需回传，复现时只需在主干后与编码器后各插入一行索引操作，并保持位置嵌入与后续投影的维度对齐。附录指出 3 类语音语言模型的投影方式不同，平均池化或帧拼接会进一步改变送入语言模型的词元数，但采样逻辑一致。

3 类语音语言模型的音频衔接并不相同，但都兼容同一采样逻辑。Audio Flamingo 3 与 Qwen2-Audio 先经 32 层语音编码器，再做步长 2 平均池化与投影，基线向语言模型提供约 750 个词元，复合采样后降至约 187 个。LLaMA-Omni 2 采用帧拼接投影，因子为 5，基线把 1500 个编码器词元折为 300 个语言模型侧词元，复合采样把 375 个折为 75 个。差异只影响最终前缀长度，不改变隔一取一的位置与顺序。

推理执行路径分为两支。识别分支仍是自回归解码，编码器运行一次，解码器逐步生成，音频词元数决定交叉注意力键值长度，但不减少解码步数。语音语言模型分支把音频词元作为前缀送入语言模型预填充，词元数直接决定预填充计算量。原文披露复合采样使识别总 GFLOPs 下降约 57%，语音语言模型下降 51.9% 至 56.6%，但识别端到端延迟改善微弱，语言模型端延迟改善明显，原因将在实验部分结合计算结构解释。

### 卷积主干重叠与编码器重分布的非对称衰减

输入侧与输出侧的稳定区间不同，这是诊断的核心。输入侧在 k = 2 时接近基线，k = 3 时急剧恶化。输出侧在 k = 2 与 k = 3 均接近基线，k = 4 仍只缓慢上升。例如 LibriTTS 上大型模型输入侧 k = 2 为 4.63%，k = 3 升至 16.20%，而输出侧 k = 2 为 4.30%，k = 3 为 4.69%，k = 4 为 5.47%。同一 k 下输出侧词错误率通常低于输入侧，中型模型在 LibriTTS 上输入侧 k = 2 为 6.22%，输出侧为 4.70%。

下表精简展示跨编码器的卷积位置相邻相似度，有助于先建立前端决定论的直觉。表头给出模型、位置与帧距离 d = 1 至 d = 3 的线性中心核对齐值，数值越高表示保留词元与被删词元越相似。本精简表只列出卷积输出行，编码器输出行与更远距离见原文完整 Table 10（本精简表未列出）。

| Model | Position | d=1 | d=2 | d=3 |
| --- | --- | --- | --- | --- |
| Whisper-Tiny | Conv | 0.964 | 0.904 | 0.851 |
| wav2vec 2.0 | Conv | 0.582 | 0.338 | 0.207 |
| HuBERT | Conv | 0.755 | 0.481 | 0.287 |
| WavLM | Conv | 0.743 | 0.469 | 0.280 |

表中 Whisper 微型在卷积位置 d = 1 处为 0.964，d = 2 处为 0.904，d = 3 处为 0.851，衰减平缓。而波形直接输入的 wav2vec 2.0 同位置仅为 0.582，0.338，0.207，HuBERT 为 0.755，0.481，0.287，WavLM 为 0.743，0.469，0.280。几何原因在于前端：Whisper 有效感受野约 65 ms，间隔 20 ms，相邻重叠约 45 ms；原始波形卷积感受野仅约 25 ms，间隔 20 ms，重叠仅约 5 ms，步长 2 后出现约 15 ms 缺口。表示相似度与几何缺口指向同一结论。

同一 Whisper 内部的双位置差异则需用衰减形状解释。卷积主干处随距离增加相似度连续下降，大型以外规模在 d = 1 至 d = 4 的步进变化绝对值逐步缩小，符合感受野重叠逐渐减弱的物理预期。编码器输出处变化集中在前两步，之后趋于平坦，例如大型模型步进变化从 -14.03% 与 -11.26% 降至 -5.07%，-1.50%，-0.49%。这对应输入侧在 k = 3 后急剧失效，而输出侧可稳定至更大步长。编码器自注意力虽以对角局部为主，但把冗余重分布到更宽邻域，而非仅集中于相邻对。

### 复合隔二采样在识别与理解任务上的收益与代价

下图按模型规模分列，横轴为步长 k = 1 至 k = 6，左侧纵轴为词错误率折线，右侧纵轴为相对 k = 1 的剩余计算量柱状。上排为输入侧，下排为输出侧，蓝色为 LibriTTS，红色为 ESD，绿色为 Common Voice。阅读时需同时对照左右纵轴，注意上排左侧为对数刻度风格的高动态范围，下排左侧范围较小。

[![原论文 Figure 1：WER under stride-k subsampling. Top row: input-side; bottom row: output-side.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3a4cfc118cb9/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3a4cfc118cb9/figure-1.png)

*论文图 1：五种模型规模下输入侧与输出侧随步长变化的词错误率曲线与剩余计算量柱状对比（原论文 Figure 1）。*

像素显示的趋势可归纳为三点。第一，输入侧所有规模均在 k = 3 附近陡升，k = 4 后进入高原，微型模型上升最早最陡。第二，输出侧至 k = 4 仍保持低位，k = 5 后才明显上扬，大型与中型在 k = 4 时仍接近基线。第三，数据集排序仅在低步长 k = 1 至 k = 3 近似成立，此时绿色众包语音大致最高，蓝色朗读语音大致最低，红色情感语音居中。上排 Small 在 k = 4 蓝色升至约 190%，高于绿色约 130% 与红色约 120%，Base 与 Medium 在 k = 4 至 k = 5 蓝色亦为最高。下排 Tiny 在 k = 6 蓝色约 70% 高于红色约 44%，Small 与 Large 在 k = 6 蓝色同样高于红色。柱状显示输入侧剩余计算量随 k 快速下降，输出侧下降缓慢，与两侧计算分工一致。

下表精简展示与语音剪枝方法的对比以及蒸馏模型上的叠加，表头为 3 个语音语言模型，行为基线、语音剪枝与本文方法的准确率，效率行为相对基线的变化。本精简表未列出原文完整 Table 3 中按感知与推理细分前的逐类准确率与延迟绝对值细节，讨论延迟绝对值时以原文完整 Table 3（本精简表未列出）为准。

| (a) vs. SpeechPrune — SpeechLMs, Accuracy | (a) vs. SpeechPrune — SpeechLMs, Accuracy AF3 | (a) vs. SpeechPrune — SpeechLMs, Accuracy Qwen2-A. | (a) vs. SpeechPrune — SpeechLMs, Accuracy L-Omni2 |
| --- | --- | --- | --- |
| Base. | 42.67 | 41.12 | 29.96 |
| SP | 38.02 | 33.88 | 27.05 |
| Ours | 41.67 | 39.50 | 26.90 |
| Base. | 77.19 | 69.71 | 58.47 |
| SP | 62.73 | 53.60 | 50.50 |
| Ours | 74.38 | 63.55 | 48.76 |
| Base. | 70.5 | 56.3 | 51.4 |
| SP | 66.1 | 49.0 | 47.0 |
| Ours | 68.8 | 52.7 | 45.9 |

表中本文方法在 Audio Flamingo 3 与 Qwen2-Audio 上高于同等 75% 压缩预算下的语音剪枝，但在 L-Omni2 上三块均低于语音剪枝。感知块本文方法为 41.67%，39.50%，26.90%，对应剪枝为 38.02%，33.88%，27.05%，前两列更高而第三列更低。推理块本文方法为 74.38%，63.55%，48.76%，对应剪枝为 62.73%，53.60%，50.50%，同样前两列更高而第三列更低。

音频理解块本文方法为 68.8%，52.7%，45.9%，对应剪枝为 66.1%，49.0%，47.0%，前两列更高而第三列更低。计算量下降本文方法为 -52.8%，-51.9%，-56.6%，降幅大于剪枝的 -33.13%，-32.45%，-39.91%。蒸馏部分复合采样在 LibriTTS 为 8.31%，相对蒸馏基线增加 3.37 个百分点，ESD 增加 3.80 个百分点，Common Voice 增加 16.56 个百分点，计算量再降约 54.3%。这说明困难输入的代价显著更大。

### 噪声、语言与编码器前端决定的适用边界

下表精简展示 Qwen2 音频在 MMSU 推理与感知两块上的基线与输入侧步长 2 对比，包含准确率、计算量与延迟及其相对变化。本精简表只保留基线与编码器侧步长 2 两行，语音剪枝不同剪枝率与联合设置见原文完整 Table 19（本精简表未列出）。

| Category Method | Acc. | ∆A | FLOPs | ∆F | Lat. | ∆L |
| --- | --- | --- | --- | --- | --- | --- |
|  | (%) | (pt) | (G) | (%) | (ms) | (%) |
| baseline k=1 | 69.71 | – | 5736.51 | – | 108.43 | – |
| Enc k=2 | 68.39 | -1.32 | 3503.23 | -38.93 | 92.75 | -14.46 |
| baseline k=1 | 41.12 | – | 5994.74 | – | 110.48 | – |
| Enc k=2 | 40.35 | -0.77 | 3477.79 | -41.99 | 91.58 | -17.11 |

表中推理基线 69.71% 降至 68.39%，下降 1.32 个百分点，计算量从 5,736.51 G 降至 3,503.23 G，下降 38.93%，延迟从 108.43 ms 降至 92.75 ms。感知基线 41.12% 降至 40.35%，下降 0.77 个百分点，计算量下降 41.99%。这组数值的意义在于，编码器侧单独采样已能获得约四成计算量下降，而准确率损失在该较强基线上控制在约 1 个百分点，弱基线上的损失更大，符合全文基线越强越稳定的规律。

下表为蒸馏大模型在三块识别数据上的基线、仅输入侧步长 2 与复合步长 2 的词错误率与总计算量，完整保留原表行列以便核对难度排序。

| Dataset | Mode | WER (%) | Total FLOPs (G) |
| --- | --- | --- | --- |
|  | Distil | 4.94 | 2276.40 |
| LibriTTS | Distil + EncInput k = 2 | 5.93 | 1046.19 |
|  | Distil + compound k = 2 | 8.31 | 1041.17 |
|  | Distil | 9.48 | 2275.97 |
| ESD | Distil + EncInput k = 2 | 10.69 | 1045.88 |
|  | Distil + compound k = 2 | 13.28 | 1040.93 |
|  | Distil | 14.51 | 2276.05 |
| Common Voice | Distil + EncInput k = 2 | 23.65 | 1045.94 |
|  | Distil + compound k = 2 | 31.07 | 1041.00 |

表中 LibriTTS 从 4.94% 经 5.93% 升至 8.31%，ESD 从 9.48% 经 10.69% 升至 13.28%，Common Voice 从 14.51% 经 23.65% 升至 31.07%，计算量均从约 2,276 G 降至约 1,041 G。输入侧单独采样已带来大部分计算量下降，复合采样进一步增加词错误率但几乎不再降低计算量，因为输出侧主要影响解码器交叉注意力。难度排序同样成立，干净朗读损失最小，众包语音损失最大。

未在精简表中展示的受控实验进一步划定边界。原文完整 Table 5（本精简表未列出）在固定 200 个样本上加白高斯噪声，输出侧步长 2 在各信噪比下与同信噪比基线差距保持在约 1 个百分点内，而输入侧与复合采样随信噪比下降而扩大。中文众包语音以字错误率衡量，输出侧步长 2 在各规模上保持在基线约 1 个百分点内，大型甚至略优 -0.20 个百分点。失效分析指出语调、停顿与计数等依赖时间结构的类别最先受损，且跨基线表现一致，而音高与转写等类别的损失主要随基线强度变化。

### 何时可用隔二采样及复现与选型建议

适用前提可总结为 3 条。第一，前端必须满足保留词元仍覆盖信号，即感受野不小于步长乘以间隔。Whisper 与梅尔加卷积主干的 conformer 满足该条件，原始波形编码器不满足，应用即崩溃。第二，基线本身需在目标领域足够强，朗读与受控录音优于众包噪声语音，大模型优于微型模型，强语音语言模型优于弱模型。第三，下游决策应依赖分布较广的声学证据，若答案取决于个别帧的暂停边界、语调轮廓或事件计数，时间分辨率减半会直接擦除关键证据。

#### 覆盖条件与基线强度

覆盖条件可用前端几何直接验算。Whisper 感受野约 65 ms，间隔约 20 ms，步长 2 后仍余约 25 ms 重叠且无缺口。梅尔加卷积的 conformer 感受野约 165 ms，间隔约 80 ms，同样无缺口但余量更薄，实测可运行而下降更大。原始波形卷积感受野约 25 ms，间隔约 20 ms，步长 2 即留下约 15 ms 缺口，约三分之一时间轴失去覆盖，识别在第一步即崩溃。是否可用因此无需试错，先算窗长、跳长与主干步长即可判断。

基线强度决定吸收能力。识别侧大型检查点在朗读与受控语音上增量仅约 1 个百分点，微型检查点增量可达 4 个百分点以上，众包语音增量普遍更大。固定语料加白噪声的对照显示，信噪比由干净降至 0 dB 时，复合采样缺口随之拉大，而仅输出侧步长 2 在各级信噪比下仍保持在约 1 个百分点内。中文众包的字符错误率复现了同一非对称，输出侧在各规模稳定，输入侧与复合侧代价更大，说明不对称来自编码器位置而非语种特性。

#### 失效分布与复现选型

失效并非均匀分布。按基线答对而采样后答错统计，语调、停顿与计数类目在 3 个语音语言模型上一致偏高，且跨模型形态平稳。它们共同依赖时间结构，轮廓形状、停顿位置与事件个数恰被减半的时间采样压缩。音高音量、转写与情感等类目则随基线强度起伏，弱基线失败率远高于强基线，说明其代价主要由模型能力决定，而非算子固有脆弱。分布较广的韵律、语速与稳定音色有时甚至出现少量由错转对，呈时间平滑抑制局部干扰的一面。

局限同样明确。方法要求能够改动编码器内部计算，仅适用于开放权重模型，无法用于只暴露接口的闭源服务。研究全程为免训练操作，未探索训练中主动鼓励冗余或适配采样序列的方案。评估以词错误率、准确率、GFLOPs 与延迟为主，缺少人工听测，神经代理指标亦未使用，因此无法回答感知质量层面的代价。附录讨论的日语与其他语言、资源量与字符信息密度的影响仍是未来工作。

复现核对需区分三件事。代码是否公开原文未披露，不应视为可用。权重依赖公开的 Whisper 检查点与 3 个语音语言模型检查点，需按附录使用对应处理器与转录归一化。数据需按附录划分加载朗读、情感表达与众包语音，并固定随机种子。计算量按编码器与交叉注意力解析式估计，延迟需区分编码器时间与生成时间并做同步，直接比较绝对毫秒数时应注意硬件为单卡 RTX 6000 Ada。

工程选型上，若目标是降低语音语言模型预填充开销，复合步长 2 是直接选项，预期延迟下降约 20%，准确率在强基线上下降约 1 至 3 个百分点。若目标是识别系统，更大的收益来自与解码器侧压缩叠加，而非单独依赖音频词元缩减，因为解码器主导运行时间。若输入噪声大或任务包含细粒度韵律与计数，应先在目标信噪比与目标类别上做小规模验证，或退回仅输出侧步长 2 以保留约 1 个百分点内的稳定性。

叠加使用进一步明确了分工。投影后按相似度再剪的方法与编码器侧隔一保留作用于互补冗余，两者叠加可继续降本而准确率仅小幅再降。蒸馏压缩解码器深度，与音频词元缩减正交，在蒸馏版大型模型上再做复合步长 2，总 GFLOPs 可再降约 54%，朗读与受控语音保持接近，困难众包语音增量更大，延续了难度趋势。选型时应先定主瓶颈在预填充还是自回归解码，再决定叠加顺序。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：对数梅尔特征采用 25 ms 汉恩窗与 10 ms 跳长，卷积主干输出间隔 20 ms，有效感受野约 65 ms，30 秒输入对应 1,500 个词元，复合步长 2 后为 375 个词元
- **训练与评测数据**：评测使用 LibriTTS 整洁朗读语音、情感语音 ESD 英文子集、Common Voice 英文与中文众包语音，以及语音理解基准 MMSU 与 MMAU，全程冻结模型未做训练
- **算力与训练耗时**：附录披露在 NVIDIA RTX 6000 Ada 上评测，使用 Python 3.10 与 PyTorch 2.3.1，固定随机种子为 42，原文未披露训练用算力因无训练阶段
- **核心超参数与配置**：无训练超参数，核心操作为索引采样 H[::k,:]，重点评估 k = 1 至 k = 6，复合配置为输入侧与输出侧同时 k = 2，解码采用贪心且最大生成长度为 64
- **推理速度与部署开销**：复合步长 2 使语音识别总 GFLOPs 下降约 57%，语音语言模型下降 51.9% 至 56.6%，端到端延迟在语音语言模型上下降 19.6% 至 27.4%，在识别器上改善有限
- **开源产物与协议状态**：原文未披露代码仓库、模型权重与数据下载链接的公开状态，本次未确认可用资源，不视为已开源或可直接运行
- **附录与补充材料要点**：附录给出重叠与缺口计算、采样算法、解码与计算量估计、中心核对齐细节、噪声可控实验、中文评估、非 Whisper 编码器泛化与蒸馏模型叠加结果

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 6.3/10 | 技术严谨 7.4/10 | 实验充分 8.3/10 | 清晰度 6.6/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 8.1/10 | 工程/实践 6.1/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1608`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1608/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1608.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1608`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：确定性索引H'=H[::k,:]双位置免训练降采样且不增加参数与辅助计算，机制清晰可直接验证。

- 核心优势：保留输入侧与输出侧k=2直接消融及k=3负结果，并在三个语音大模型上设置SpeechPrune同预算对照。

- 核心优势：推导R≥kS覆盖判据并以波形直输编码器崩溃与梅尔conformer可用对照验证适用边界。

- 主要短板：复合降采样在Common Voice上缺口达9.90个百分点且0dB噪声下缺口扩大至28.64个百分点，困难输入代价集中。

- 主要短板：总GFLOPs下降56.6%但ASR端到端延迟仅从313.94ms变为295.17ms且Small延迟反增，计算收益转化不完全。

- 主要短板：论文未提及代码、权重、数据集与Demo链接且无可验证官方URL，开源产物完全缺失。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
