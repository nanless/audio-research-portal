---
title: "RAMP: Regime-Aware Merge-Prune Token Compression for ASR-Oriented Audio-Language Models"
date: 2026-12-01
draft: false
description: "针对音频大模型长词元拖慢转写推理且视觉判据与注意力依赖难以部署的问题，RAMP 以编码器 L2 合并衔接投影后形心距离剪枝的免训练分阶段压缩，在七个英语基准三档保留率下取得最低平均 WER 倍率，在 r = 0.4 时以 2.36× 对 4.26× 与 TTFT 加速 24.8% 实现更强权衡，但仍有两倍以上退化且依赖 Whisper 风格编码器与固定预算分配。"
tags: ["模型剪枝", "高效推理", "语音", "语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "分阶段压缩音频词元以兼顾转写精度与首词元延迟"
paper_digest_original_title: "RAMP: Regime-Aware Merge-Prune Token Compression for ASR-Oriented Audio-Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1609"
paper_digest_workbench_source_sha256: "69e865eaf1b00b746c641e6e1e74bcc9c54f5ab443a3b4f343fde01f4af9c686"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.1609/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1609.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频大模型长词元拖慢转写推理且视觉判据与注意力依赖难以部署的问题，RAMP 以编码器 L2 合并衔接投影后形心距离剪枝的免训练分阶段压缩，在七个英语基准三档保留率下取得最低平均 WER 倍率，在 r = 0.4 时以 2.36× 对 4.26× 与 TTFT 加速 24.8% 实现更强权衡，但仍有两倍以上退化且依赖 Whisper 风格编码器与固定预算分配。"
paper_digest_reader_sections: [{"heading":"转写导向的音频大模型为何被长词元序列拖慢推理","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"RAMP 两阶段压缩流水线：编码器合并衔接投影后剪枝","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"编码器局部冗余与投影后离散分布的几何证据与算子分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"七基准平均倍率与首词元延迟：三档保留率下的总体退化","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"算子位置消融与低码率几何：为何两阶段本身不充分","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"灾难性退化诊断：压缩引入的严重失败如何分布","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证部署与复现核对：何时选用 RAMP","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sogang University, South Korea"],"name":"Jaehan Jung"},{"affiliations":["Sogang University, South Korea"],"name":"Taehan Lee"},{"affiliations":["Sogang University, South Korea"],"name":"Hyukjun Lee"}]
paper_digest_abstract_sha256: "fbc05032b3687be6520f3ffe416ae13a33ee6a6020675d47d09d64c5438747aa"
paper_digest_sidecars: {"citation.bib":{"sha256":"117f64284252233b33f9460c918abadb6081466ffbdbe3c5f99297e4a9f59feb","url":"/audio-research-portal/client/papers/2026-12-01/conference-f546f955f5f3fe16426a23d6/citation.bib"},"citation.json":{"sha256":"1394aeb11aa243270c23af4c37e22d0092dfcab2d89038ee27737f1e61e7f4e6","url":"/audio-research-portal/client/papers/2026-12-01/conference-f546f955f5f3fe16426a23d6/citation.json"},"citation.ris":{"sha256":"d2a9d72b778a2c18f9c445a2113da19297cd41e1c1921a01446997992e71b650","url":"/audio-research-portal/client/papers/2026-12-01/conference-f546f955f5f3fe16426a23d6/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9b1fe51e12d2c6abb49ae623a5cbab464361505f6e9b0cca5c4c3032ad5c93dd","url":"/audio-research-portal/client/papers/2026-12-01/conference-f546f955f5f3fe16426a23d6/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1609"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.1609"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.1609"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.1609/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.1609.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "502be9f02a0f2f927a1beef84ebfa0405679265a41f3fa31572589631cc58e5f"
paper_digest_api_reader_plan_sha256: "0a46dd4fd5d592271f23a516f400a4ff708e3163e3852b327bb7d55d107a1e6d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "08ae84c19ba8837de2d0dbf5ece14636e1360ea7b592c49c0253e39a6dac918e"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c73163f892078a9ce72b4afb6909ba1fd51c961f65026970e62e71c128e57c21"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "12fb47107bb83b3fb73ebc74a9bb8cd917b6681cfed32682864f3c8a5f59c7d2"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ffd664490182751be3a35bc188646274aa4388c0c6af7b3160b1513503a10f04"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.pruning","label":"模型剪枝"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "模型剪枝"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 分阶段压缩音频词元以兼顾转写精度与首词元延迟

> 英文题目：*RAMP: Regime-Aware Merge-Prune Token Compression for ASR-Oriented Audio-Language Models*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1609`
> DOI：`10.18653/v1/2026.findings-emnlp.1609`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1609/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1609.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型剪枝](/audio-research-portal/papers/?concept=method.pruning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.6/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jaehan Jung：Sogang University, South Korea
- Taehan Lee：Sogang University, South Korea
- Hyukjun Lee：Sogang University, South Korea

## 📌 核心摘要

**问题与瓶颈：** 面向自动语音识别的音频语言模型将连续语音先经音频编码器转为声学隐状态序列，再经多模态投影器映射为与大语言模型对齐的音频 token 序列，最后与提示词拼接由解码器自回归生成转写文本。单个话语常对应数百至数千个音频 token，使大语言模型预填充成本急剧上升，压缩音频 token 长度成为推理实用的关键。现有视觉 token 压缩思路或依赖注意力图打分，或基于视觉冗余假设设计特征准则，前者在标准 FlashAttention 执行路径下无法直接获取注意力图，后者未验证是否适配具有严格时序结构的音频表示。更关键的是，编码器隐状态到投影后 token 的几何性质可能发生系统性变化，若全程套用单一准则，难以同时处理局部冗余与分散对齐空间中的判别信息保留问题。

**核心思路与方法架构：** 与最接近的单阶段合并或剪枝基线相比，RAMP 的实质增量是将压缩算子与阶段几何解耦，在编码器侧做双部 L2 合并，在投影器输出侧做基于质心距离的贪心剪枝，全程免训练且仅用隐状态计算打分。编码器阶段将 token 按奇偶时序位置分为源集与目标集，每个源 token 匹配 L2 距离最近的目标 token，按距离取最小者合并至本层预算，目标经规模加权平均更新，未合并 token 保留，合并后恢复时序。投影后阶段用 \(D_C\) 度量每个 token 相对句级质心的角偏离，质心为序列均值，贪心选择时以高斯时间惩罚抑制已选位置邻域，避免扎堆而不设硬窗口。两阶段预算由分配系数 \(\beta\) 在编码器侧合并与投影后剪枝之间分配，\(\beta\) 越大编码器侧承担越多缩减，编码器、投影器与解码器参数全部冻结，不重建注意力图，不修改 FlashAttention 内核。

**关键实验与核心代价：** 在 7 个英语自动语音识别基准与 3 种保留比下，以词错率 WER（越低越好 ↓）与平均词错率倍数 Avg. ×（相对未压缩基线 Vanilla 的数据集级比值均值，越低越好 ↓）为主要指标，RAMP 在两个 25 Hz 主力模型每个保留比均为所评测免训练基线中最低。在 Audio-Flamingo-3 上保留比 r = 0.4 时，RAMP 平均倍数为 2.36×，低于最强非 RAMP 基线 DART 的 4.26×，对应 7 个基准词错率分别为 5.36%、8.44%、5.36%、8.88%、17.83%、9.47% 与 8.44%，而 Vanilla 为 1.51%、3.03%、1.73%、3.31%、9.90%、8.20% 与 5.70%。在 Qwen2.5-Omni-7B 上 r = 0.4 时 RAMP 为 3.65×，低于 DART 的 5.14×，在 r = 0.6 与 r = 0.5 时同样保持领先，分别为 1.22× 与 1.77×。在更低码率 6.25 Hz 的 Ultravox 上 RAMP 在 r = 0.6、0.5 与 0.4 时为 1.75×、2.87× 与 5.53×，对应最强基线 A-ToMe 为 2.30×、4.18× 与 7.73×。效率上，在 2000 条 VoxPopuli 样本上 Audio-Flamingo-3 的首 token 时间 TTFT 从 Vanilla 的 56.4 ms 降至 RAMP 的 42.4 ms，减少 24.8%，其中音频前向从 16.7 ms 降至 15.3 ms，大语言模型预填充基本持平。本工作以 WER 为准，未开展人工主观听测，故不存在 MOS 与 UTMOS 背离问题。

**适用边界与深读导览：** 结论成立前提为英语朗读与会议、播客等多域转写、Whisper 风格编码器、保留比 0.4 至 0.6 与固定预算分配，低码率 6.25 Hz 模型需改用编码器侧重分配才保持最优，未覆盖 Conformer 卷积局部偏置编码器、解码器内部压缩与中文等多语种场景。视觉衍生基线均在统一 token 预算与时序排序约束下直接迁移，未做音频专用调参与位置搜索，因此结果不代表各基线经音频适配后的上限。欲复核几何动机可查阅第 3.3 节层级曲线与投影前后数值跳变，欲复核算子必要性可查阅第 5.1 节位置消融与附录 C 中 L2 与余弦、均匀与随机的对照，欲复核码率泛化可查阅附录 A 中 Ultravox 与附录 B 中预算分配灵敏度。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 转写导向的音频大模型为何被长词元序列拖慢推理

音频语言模型通常由音频编码器、多模态投影器与大语言模型解码器组成。输入语音先被编码为声学隐状态，再经投影器映射为语言模型对齐的音频词元，最后与文本提示词元拼接后送入解码器自回归生成转写。单条话语常对应数百至数千个词元，两款主力模型以 25 Hz 输出音频词元，低码率模型以 6.25 Hz 输出，1 秒语音约对应 25 个或约 6 个投影后词元。序列越长，预填充计算与显存开销越大，压缩必须在缩短序列的同时保留支持词级识别的声学证据。

已有视觉词元压缩思路分为依赖注意力图与免注意力两类。前者依据注意力分数筛选重要词元，需要物化注意力矩阵，因而偏离 FlashAttention 标准执行路径，往往要重建注意力图或改动推理后端，带来部署约束。后者仅依据特征空间的相似度、多样性或图结构打分，避免了注意力图访问，但判据多为视觉空间冗余设计。语音词元具有时间有序性，视觉判据是否可直接迁移到转写导向的音频表征，仍缺少依据。

音频侧已有合并或剪枝尝试，例如在编码器内合并相邻词元，或在解码器输入与深层做相似度合并，也有基于语音文本相关性或时间约束 Top-K 的剪枝。这些工作证明合并与剪枝都能缩短序列，但多未刻画编码器到投影器边界的几何变化。声学隐状态经投影器变换为语言模型对齐词元后，时间长度通常满足投影后不长于编码器，平滑性与方向集中度可能发生系统性改变。核心矛盾是应全程使用单一判据，还是按阶段匹配不同算子。

本文以保留率 r 衡量最终词元预算，以 WER （词错误率）为主要转写指标，以 TTFT （首个词元时间）衡量效率。平均倍率 Avg. × 定义为 7 个数据集上相对未压缩 Vanilla 的数据集级 WER 比值均值，取值越低表示压缩引入的退化越小。所有方法使用相同 r 并在送入解码器前恢复时间序，保证在相同预算与顺序约束下公平比较。依赖注意力图的方法因需偏离标准路径而未列入主比较，附录另以教师强制概率与失败计数做辅助诊断。

### RAMP 两阶段压缩流水线：编码器合并衔接投影后剪枝

与最近既有基线相比，RAMP 的实质增量是分阶段算子放置。编码器侧在 4 个间隔层做二分 L2 合并并均匀分配缩减预算，投影后改用形心距离引导的贪心剪枝，而非全程单一合并或单一剪枝。方法无需训练，仅用隐状态与投影后词元计算分数，不访问注意力图，保留 FlashAttention 标准路径。信号规格上，两款主力模型为 25 Hz ，低码率模型为 6.25 Hz ，编码器为 32 层，合并层取 {7 ，15 ，23 ，31} ，预算分配取 β = 0.4 与 β = 0.8 ，评测保留率取 r = 0.6 、0.5 与 0.4 。

下图为 RAMP 总览，可沿箭头看主路径。左侧音频输入进入蓝色音频编码器，底部文本提示进入紫色词元序列，中部橙色投影器连接绿色投影后模块，右侧红色序列送入解码器输出转写。请先看第一阶段源与目标的虚线匹配及合并前后示意，再看第二阶段绿色柱状形心距离与选中及丢弃标记，最后看时间序恢复如何汇入语言模型输入。

[![原论文 Figure 2：Overview of RAMP. RAMP applies encoder-side merging to exploit local redundancy and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a65b4c7b8d82/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a65b4c7b8d82/figure-2.png)

*论文图 2：RAMP 两阶段流水线：编码器合并经投影器衔接投影后剪枝再送入解码器（原论文 Figure 2）。*

该流程先在编码器内做二分 L2 合并，将交替划分的源词元匹配到最近目标并按尺寸加权平均，未合并源予以保留且全程恢复时间序。投影后不再平均，而是计算带时间惩罚的形心距离分数并贪心取前 K 个，同样恢复时间序。两阶段预算满足最终乘积为 r ，分数只来自隐状态与投影词元，无需物化注意力图，标准后端无需改动。图中绿色选中与白色丢弃的对应关系说明剪枝是保留或丢弃，而非平均融合。

推理时压缩发生在解码前，解码器保持不变并兼容 vLLM 等服务后端。全部评估采用贪心解码，压缩后词元按原始时间索引排序后与提示词元拼接。在相同最终保留率下语言模型预填充时间几乎一致，差异主要来自音频前向开销。原文在 RTX PRO 4500 上以 vLLM 0.20.1 测量延迟，延迟样本取自 2,000 个 VoxPopuli 样本，几何分析则用 LibriSpeech test-clean 全集。

### 编码器局部冗余与投影后离散分布的几何证据与算子分工

#### 几何量度与两类表征状态

分析使用 4 个互补几何量。内在维度经 TwoNN 由第一与第二近邻距离比估计，有效自由度越少取值越低。相邻余弦相似度衡量时间相邻词元的平滑性。各向异性取同一话语内不同词元对余弦均值，高值表示挤在狭窄方向锥内。形心距离定义为偏离话语形心的角度距离，高值表示偏离均值方向，上尾用 95 分位数 p95 概括，低值则贴近中心。两类状态的区分依赖 4 个量度同向变化，而非单一相似度信号。

下图为 2 模型在 LibriSpeech test-clean 全集上的逐层曲线，横轴为层索引 0 至 30 与投影点，纵轴分别为 4 个量度。蓝色为 Audio-Flamingo-3 ，红色为 Qwen2.5-Omni-7B ，浅底为编码器与投影前，深底为投影器，虚线为边界。请对比编码器段的高平滑与高集中，再看投影点处的跳变方向与幅度，注意两条曲线是否同向变化。

[![原论文 Figure 1：Layer-wise representation analysis for Audio-Flamingo-3 and Qwen2.5-Omni-7B on the full…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a65b4c7b8d82/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a65b4c7b8d82/figure-1.png)

*论文图 1：两模型逐层几何曲线：编码器平滑集中到投影后离散的转变（原论文 Figure 1）。*

像素显示编码器内在维度随深度下降，相邻余弦长期接近 1.0 ，各向异性维持高位，p95 维持低位，表现为局部平滑且方向集中。投影后 4 个量度同时转向离散，内在维度由 4.2 升至 6.7 与由 4.8 升至 8.4 ，相邻余弦跌至 0.52 与 0.51 ，各向异性跌至 0.16 与 0.19 ，p95 由 0.11 扩至 1.01 与由 0.49 扩至 0.88 。编码器冗余与投影后高形心距离尾部扩张构成两类状态，提示合并与剪枝应分开放置。

#### 编码器合并与投影后剪枝分工

第一阶段利用编码器冗余，在 {7 ，15 ，23 ，31} 四层均匀分配缩减预算。每层按时间奇偶交替划分为源集与目标集，每个源在 L2 距离下匹配最近目标，按距离最小成对合并，目标按尺寸加权平均，未合并源保留，随后按时间索引重排。以 1 秒、25 Hz 为例的教学示例：1 秒约 25 个编码器词元，若 r = 0.4 且 β = 0.4 ，则编码器保留率约为 0.76 ，阶段后约保留 19 个，时间分辨率仍较密，适合平均而不丢失重叠声学证据。原文未披露采样率、帧长与特征维度，此处仅以词元计数示意形状变化。

第二阶段面对投影后低相邻相似与离散分布，不再平均而采用保留或丢弃的剪枝。分数为带高斯时间惩罚的形心距离，惩罚系数由投影后保留率决定，宽度取 2 ，抑制靠近已选词元的候选但不设硬排除窗，逐轮取惩罚分最高者直至预算，再恢复时间序。预算满足两阶段乘积为 r ，25 Hz 模型固定 β = 0.4 ，6.25 Hz 低码率模型因投影后序列已较粗而取 β = 0.8 ，将更多缩减前移至较密的编码器序列。

### 七基准平均倍率与首词元延迟：三档保留率下的总体退化

评测覆盖 7 个英语转写基准，包括 LibriSpeech test-clean 与 test-other 、SPGISpeech 、TEDLIUM 、GigaSpeech 、Common Voice 15 与 VoxPopuli ，涉及朗读、有声读物、金融访谈与演讲等多类语音领域，模型为两款 25 Hz 主力模型。保留率取 r = 0.6 、0.5 与 0.4 ，6 个免训练基线中 A-ToMe 置于编码器，ApET 作用于投影前隐状态，其余 4 种剪枝判据适配至投影后词元。所有方法共享相同词元预算并在送入解码器前恢复时间序，不做音频专用调参与位置搜索，依赖注意力图的方法因需偏离标准路径而未列入主比较。指标为 WER ，效率在 RTX PRO 4500 上以 vLLM 0.20.1 测 TTFT ，含音频前向、多模态投影与压缩及语言模型预填充，解码采用贪心。

RAMP 分两阶段压缩，先在编码器利用局部冗余做合并，再在投影后利用分散表征做剪枝。编码器侧在第七、第十五、第二十三和第三十一层均匀分配缩减预算，按时间奇偶划分源集与目标集，以 L2 距离最近邻匹配并对距离最小的配对做尺寸加权平均，未合并词元予以保留，每层合并后均恢复时间序。投影后以质心距离为几何选择依据，配合高斯时间惩罚贪心选取质心相异词元，避免在已选邻域重复选取，选后同样恢复时间序。两阶段以 β 分配总缩减量，最终保留率为两阶段保留率乘积，两款 25 Hz 模型均取 β = 0.4 。

比较条件上，所有压缩方法使用相同音频词元保留率，压缩后词元均按时间序送入解码器，不做音频专用调参与位置搜索。注意力依赖方法因需重建注意力图或改动后端而未列入主比较，保证延迟对比在标准 FlashAttention 路径下进行。主结果以 WER 为转写指标，以平均倍率衡量相对未压缩的总体退化，以 TTFT 衡量端到端首词元延迟，三者结合判断相同预算下的精度与效率权衡。

#### 平均倍率主结果

下表整理正文逐字报告的三档平均倍率，便于在相同预算下比较总体退化。原文完整 Table 1 和原文完整 Table 2 （本精简表未列出）还包含 7 个数据集的逐数据集 WER （%），此处仅呈现平均倍率 Avg. × ，不复述逐数据集数值。该平均倍率为七数据集上相对 Vanilla 的比值均值，越低越好，覆盖 r = 0.6 、0.5 与 0.4 两款主力模型。

| 模型 | 保留率 | RAMP 平均倍率 | 最强非 RAMP 基线平均倍率 |
| --- | --- | --- | --- |
| Audio-Flamingo-3 | r = 0.6 | 1.10× | 1.23× |
| Audio-Flamingo-3 | r = 0.5 | 1.37× | 1.87× |
| Audio-Flamingo-3 | r = 0.4 | 2.36× | 4.26× |
| Qwen2.5-Omni-7B | r = 0.6 | 1.22× | 1.40× |
| Qwen2.5-Omni-7B | r = 0.5 | 1.77× | 2.33× |
| Qwen2.5-Omni-7B | r = 0.4 | 3.65× | 5.14× |

在所展示的平均倍率对比中，RAMP 在两款模型与三档保留率下均低于最强非 RAMP 基线。Audio-Flamingo-3 上为 1.10× 、1.37× 与 2.36× ，对应基线为 1.23× 、1.87× 与 4.26× ；Qwen2.5-Omni-7B 上为 1.22× 、1.77× 与 3.65× ，对应基线为 1.40× 、2.33× 与 5.14× 。预算越紧差距拉大，r = 0.4 时优势最明显。正文对逐数据集的补充说明指出，仅在 Qwen 的 Common Voice 15 上 RAMP 为第二，其余基准设置保持最佳，逐数据集 WER 见原文完整 Table 1 和 Table 2 （本精简表未列出）。

在较强非 RAMP 方法中，A-ToMe 与 DART 在中等压缩下仍具竞争力，但预算收紧后与 RAMP 的差距拉大，说明阶段适配的放置在激进压缩下收益更明显。编码器合并先去除局部平滑冗余，投影后剪枝再保留质心相异词元，两者分工使有限预算覆盖不同阶段结构，这也是平均倍率随保留率下降仍保持领先的原因。

#### 延迟分解与权衡

下表为 r = 0.4 时在 2,000 个随机 VoxPopuli 样本上的音频前向延迟，区分开启与关闭 FlashAttention 两种条件。表头含两种条件下的延迟 ms 与相对 Vanilla 的加速比，正值表示加速。该对比检验不物化注意力图的压缩是否在标准路径上仍保持更快，延迟差异主要来自音频前向开销而非预填充。

| Method | ms ↓ | FA enabled ∆% ↑ | ms ↓ | FA disabled ∆% ↑ |
| --- | --- | --- | --- | --- |
| Vanilla | 16.7 | — | 27.0 | — |
| A-ToMe | 17.9 | -7.2% | 23.1 | +14.4% |
| DART | 16.7 | 0.0% | 27.1 | -0.4% |
| CDPruner | 22.1 | -32.3% | 32.4 | -20.0% |
| DivPrune | 17.9 | -7.2% | 28.2 | -4.4% |
| G-Prune | 15.8 | +5.4% | 26.2 | +3.0% |
| ApET | 16.6 | +0.6% | 27.2 | -0.7% |
| RAMP | 15.3 | +8.4% | 23.2 | +14.1% |

开启时 RAMP 为 15.3 ms ，加速 8.4% ，为全表最低；A-ToMe 为 17.9 ms ，减速 7.2% ，DART 为 16.7 ms 持平，CDPruner 为 22.1 ms ，减速 32.3% 。关闭时 RAMP 为 23.2 ms ，加速 14.1% ，同样保持较优。A-ToMe 关闭时为 23.1 ms ，加速 14.4% ，开启后反而慢于 Vanilla ，说明关闭条件下测得的收益未必能迁移到标准路径。正文另报告 TTFT 为 42.4 ms ，较 Vanilla 加速 24.8% ，同样为所比较方法中最低。

由于所有方法最终保留率相同，语言模型侧预填充时间相近，TTFT 差异主要来自音频前向开销。开启加速后各方法音频前向延迟普遍下降，说明加速是优化推理路径的关键部分。RAMP 仅用隐状态与投影后词元计算分数，不物化注意力图，因而在两种条件下均快于未压缩，且在标准开启路径上保持全表最低。正文强调其优势在于相同预算下精度与延迟的综合权衡更强，而非对每种压缩方法都有大幅延迟领先。

### 算子位置消融与低码率几何：为何两阶段本身不充分

为分离位置效应，所有变体使用相同的二分 L2 合并与相同的形心距离贪心剪枝与时间惩罚。单阶段变体将全部保留率用于一侧，两阶段变体使用与 RAMP 相同的 β 分配，仅改变算子组合。评价仍为 7 基准平均倍率，越低越好，从而判断收益来自两阶段数量还是与状态匹配的放置。附录另在三保留率与 3 模型上给出扩展位置结果，此处聚焦最激进的 r = 0.4 与 Audio-Flamingo-3 。

#### 单阶段与错配位置的代价

下表为 Audio-Flamingo-3 在 r = 0.4 下的算子位置消融，行为编码器到投影后顺序，指标为平均倍率。单阶段仅利用一侧结构，两阶段错配则检验算子与状态是否对应，表中包含全部可比变体，可直接比较最低值归属。

| Placement | Avg. × ↓ |
| --- | --- |
| Vanilla | — |
| One-stage variants |  |
| Encoder merge only | 2.82× |
| Post-projector prune only | 2.79× |
| Two-stage variants |  |
| Merge →Merge | 9.54× |
| Prune →Prune | 4.08× |
| Prune →Merge (Swap) | 13.18× |
| Merge →Prune (RAMP) | 2.36× |

单阶段中编码器仅合并为 2.82× ，投影后仅剪枝为 2.79× ，均只获得部分收益。RAMP 以合并到剪枝取得 2.36× ，为全表最低。两阶段错配显著恶化，合并到合并为 9.54× ，剪枝到剪枝为 4.08× ，剪枝到合并的交换顺序高达 13.18× 。结果表明两阶段数量本身不充分，错配的代价超过增加阶段的好处，匹配才是关键。

#### 3 模型几何与预算分配原则

下图将逐层分析扩展至 3 个模型，新增绿色 Ultravox v0.6 Llama-3.1-8B ，仍在 LibriSpeech test-clean 全集上报告 4 个量度。横轴为层索引与投影点，纵轴与分区同前图。请先看绿色在编码器段是否同样平滑集中，再看投影点处是否同样跳向离散，特别注意相邻余弦与形心距离尾部的变化幅度。

[![原论文 Figure 3：Layer-wise representation analysis for Audio-Flamingo-3, Qwen2.5-Omni-7B, and Ultravox v0.6…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a65b4c7b8d82/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a65b4c7b8d82/figure-3.png)

*论文图 3：三模型逐层几何曲线：低码率模型仍呈现相同的编码器到投影器转变（原论文 Figure 3）。*

像素显示即使在 6.25 Hz 下，同样的编码器到投影器转变依然存在。编码器段 3 条曲线均维持高相邻相似与高集中，投影后同时转向离散，投影点内在维度回升，相邻相似跌落，各向异性跌至低位，形心距离上尾大幅扩张。由于投影后序列已较粗，原文对该模型采用编码器重型 β = 0.8 ，将更多缩减前移至较密的编码器序列，而 25 Hz 模型固定 β = 0.4 。附录的预算扫描显示，投影后每词元约 40 ms 时偏好适中分配，约 160 ms 时偏好编码器重型。

### 灾难性退化诊断：压缩引入的严重失败如何分布

除平均指标外，附录以保守阈值聚焦灾难性退化。Vanilla 下至少 10 个词错误且样本级 WER 不低于 1.0 计为灾难，压缩后非灾难样本若样本级 WER 不低于 1.0 且至少为 Vanilla 的 2 倍，则计为压缩引入的灾难性回归。每例按固定优先级赋予单一主标签，依次为拒答、重复、短参考与其他，短参考指至多六词且排除前 3 类后的低召回错误。

#### 回归计数与失败类型

下表为 Audio-Flamingo-3 在 r = 0.4 下 7 基准求和的回归总数与主标签分解，列含总数、拒答、重复、短参考与其他。该表直接比较不同压缩引入的额外严重退化，而非 Vanilla 已有的失败，总数越少表示激进压缩下越稳定。

| Method | Total | Ref. | Rep. | Short | Other |
| --- | --- | --- | --- | --- | --- |
| RAMP | 82 | 1 | 1 | 73 | 7 |
| DivPrune | 179 | 4 | 1 | 141 | 33 |
| A-ToMe | 198 | 6 | 2 | 167 | 23 |
| CDPruner | 218 | 13 | 4 | 169 | 32 |
| DART | 508 | 67 | 3 | 410 | 28 |
| G-Prune | 4,941 | 98 | 139 | 2,216 | 2,488 |
| ApET | 5,064 | 78 | 263 | 1,857 | 2,866 |

RAMP 总数为 82 例，为全表最少，其中 73 例为短参考，占比 89.0% 。DivPrune 为 179 例，A-ToMe 为 198 例，CDPruner 为 218 例，DART 为 508 例，均以短参考为主，占比约 77.5% 至 84.3% 。G-Prune 为 4,941 例，ApET 为 5,064 例，短参考占比仅 44.8% 与 36.7% ，更多落入其他，含无依据长输出、长度失稳、数字不匹配、专有名词幻觉与残余替换。短参考占比高不意味短句普遍失败，而是极短参考下一两个词错误即可使样本级 WER 达到或超过 100% 。

#### 参考词元概率分布

下图为 Audio-Flamingo-3 在 r = 0.4 下 LibriSpeech test-clean 全集上的教师强制参考词元概率分布。横轴为参考词元概率 0 至 1.0 ，纵向八行为 Vanilla 与 7 种压缩，每行标注均值 μ 与标准差 σ ，峰越靠右表示赋予参考转录的概率越高。请先对比最上与最下两行的峰位，再看 RAMP 与中间四行的相对位置。

[![原论文 Figure 4：Distribution of teacher-forced reference-token probability for Audio-Flamingo-3 at r = 0.4 on the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a65b4c7b8d82/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/a65b4c7b8d82/figure-4.png)

*论文图 4：教师强制下参考词元概率分布：RAMP 最接近未压缩且均值最高（原论文 Figure 4）。*

像素显示 Vanilla 均值 μ = 0.89 ，标准差 σ = 0.08 ，峰最靠右。RAMP 均值 μ = 0.84 ，标准差 σ = 0.09 ，为压缩方法中最高且最接近 Vanilla 。DART 与 A-ToMe 均为 μ = 0.79 ，CDPruner 为 μ = 0.71 ，DivPrune 为 μ = 0.70 ，分布明显左移。G-Prune 为 μ = 0.33 ，ApET 为 μ = 0.31 ，峰位于低概率区。该分布为辅助诊断而非主要评价指标，与回归计数一致，表明激进压缩下 RAMP 更好保留了参考词元概率。

### 假设边界、未验证部署与复现核对：何时选用 RAMP

视觉基线直接迁移时未做音频专用超参与位置搜索，目标是评估原始判据在相同预算与时间序约束下的直接迁移，而非开发各基线的音频变体。因此结果不应解读为这些基线经音频适配后可达的最佳性能，对比聚焦于判据本身而非调参充分性。

编码器泛化聚焦 Whisper 风格编码器，Conformer 引入卷积模块与相对位置偏置，带来更强的局部性，改变词元间距与邻域结构后，在此类编码器内应用合并可能需要面向 Conformer 的扩展。部署上 RAMP 只压缩解码器前词元且解码器不变，保留与 vLLM 等后端的兼容，解码器内部压缩可进一步节省但可能需要后端改动，其开销可能抵消算法收益，仍是未来方向。

复现核对上，原文未披露代码、权重、数据或演示的公开链接，本次未发现可验证的作者资源，不应声称已公开。方法本身无需模型训练，属免训练压缩，推理配置为贪心解码、三档保留率、β 取值、合并层与惩罚参数如上。效率在 RTX PRO 4500 上以 vLLM 0.20.1 测得，延迟用 2,000 个 VoxPopuli 样本，几何与概率分布用 LibriSpeech test-clean 全集。附录还含预算扫描、合并与剪枝判据验证、扩展位置消融与 MMAU 音频理解评估，可供核对。

选型上，若部署已开启 FlashAttention 且需在 40% 保留率下控制转写退化，RAMP 的精度与延迟权衡占优，TTFT 较 Vanilla 加速 24.8% 但平均倍率仍为 2.36× ，并非无损。若为 25 Hz 模型可用 β = 0.4 ，若为 6.25 Hz 低码率模型宜用编码器重型 β = 0.8 。短参考对一两个词错误敏感，极短句评估应结合样本级分布而非仅看均值。本工作无试听页，转写任务以 WER 为准，可对照基线复查延迟与失败案例后再决定是否上线。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：两款主力模型为 25 Hz 音频词元率，低码率模型为 6.25 Hz；原文未披露采样率、帧长与步长、特征维度与码本大小；保留率 r 取 0.6、0.5 与 0.4；r = 0.4 时 TTFT 为 42.4 ms，较 Vanilla 加速 24.8%，测试在 RTX PRO 4500 上以 vLLM 0.20.1 用 2,000 个 VoxPopuli 样本完成。
- **训练与评测数据**：七个英语转写基准含 LibriSpeech test-clean 与 test-other、SPGISpeech、TEDLIUM、GigaSpeech、Common Voice 15 与 VoxPopuli；几何分析与概率分布用 LibriSpeech test-clean 全集；延迟用 2,000 个随机 VoxPopuli 样本；附录另用 MMAU 与 MMAU-mini 评估音频理解。
- **算力与训练耗时**：推理效率在 RTX PRO 4500 上以 vLLM 0.20.1 测量；原文未披露训练用硬件与耗时；本方法为免训练压缩，无模型训练阶段。
- **核心超参数与配置**：编码器 32 层中取 {7，15，23，31} 四层均匀分配合并预算；按时间奇偶划分源与目标，L2 最近匹配与尺寸加权平均；投影后高斯惩罚 λ = 1 - rproj，σ = 2，贪心取前 K；预算满足 renc 与 rproj 乘积为 r；β = 0.4 用于 25 Hz，β = 0.8 用于 6.25 Hz；解码采用贪心。
- **推理速度与部署开销**：r = 0.4 时音频前向为 15.3 ms，加速 8.4%，TTFT 为 42.4 ms，加速 24.8%，为所比较方法中最低；预填充约 27.1 ms；解码器不变，保留 FlashAttention 标准路径，无注意力图物化开销。
- **开源产物与协议状态**：原文未披露代码、权重、数据或演示的公开链接，未发现可验证的作者资源，无法确认是否公开，复现需依据原文描述自行实现。
- **附录与补充材料要点**：附录含 β 预算扫描三模型结果、合并距离与剪枝分数验证、扩展位置消融三保留率、MMAU 音频理解评估、灾难性回归计数与教师强制概率分布及代表性失败案例；局限为视觉基线未做音频适配、编码器聚焦 Whisper 风格、解码器内部压缩未涉及。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.9/10 | 工程/实践 6.6/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.1609`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.1609/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.1609.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.1609`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在7个英语ASR基准与3种保留比下RAMP在两主力模型均为最低平均WER倍数，r=0.4时2.36×显著优于最强基线DART的4.26×。

- 核心优势：直接位置消融证明算子与阶段匹配必要性，RAMP为2.36×而单阶段仅2.79×-2.82×，同算子或交换顺序恶化至4.08×-13.18×。

- 核心优势：在RTX PRO 4500上用vLLM实测TTFT从56.4ms降至42.4ms减少24.8%，且保留标准FlashAttention路径为所评最低。

- 主要短板：视觉衍生基线未经音频专用超参调参与位置搜索，结果仅代表直接迁移而非各基线经音频适配后的性能上限。

- 主要短板：结论依赖英语基准与Whisper风格编码器，未提供多语种口音噪声与长音频分条件证据，跨语言与Conformer适用性未验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
