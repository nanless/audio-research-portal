---
title: "MAR3: Multi-Agent Recognition, Reasoning, and Reflection for Reference Audio-Visual Segmentation"
date: 2026-12-14
draft: false
description: "针对参照音频视觉分割中难度与主导模态不明、推理依赖微调数据与单阶段分割无核验的问题，MAR3 以共识识别、协作推理与反思分割的免训练流程在 Ref-AVSBench 上取得 69.2% 的 J\\&F，代价是多数高难度样本需调用多个大模型并迭代修正。"
tags: ["工具增强与约束解码", "大语言模型", "音视频", "音视频发声对象分割"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "免训练多智能体如何先判难易再分割所指 sounding 物体"
paper_digest_original_title: "MAR3: Multi-Agent Recognition, Reasoning, and Reflection for Reference Audio-Visual Segmentation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835032"
paper_digest_workbench_source_sha256: "7ca3b1c2e7e6078d5b42029bea83175af8c1f4aac0435d306ba515226ac4a183"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835032"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2603.27706v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频发声对象分割"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对参照音频视觉分割中难度与主导模态不明、推理依赖微调数据与单阶段分割无核验的问题，MAR3 以共识识别、协作推理与反思分割的免训练流程在 Ref-AVSBench 上取得 69.2% 的 \\(J\\&F\\)，代价是多数高难度样本需调用多个大模型并迭代修正。"
paper_digest_reader_sections: [{"heading":"参照表达如何同时考验听觉视觉与像素定位","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"免训练三阶段总览与单秒样本的端到端走向","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"德尔菲共识如何判定难度与主导模态","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主表增益前提与难度模态占比的分布证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉共识协作反思后损失多少与迭代步数取舍","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"未处理空指代表达与可部署性边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["College of Computer Science, Inner Mongolia University, Hohhot, China"],"name":"Yuan Zhao"},{"affiliations":["College of Computer Science, Inner Mongolia University, Hohhot, China"],"name":"Zhenqi Jia"},{"affiliations":["College of Computer Science, Inner Mongolia University, Hohhot, China"],"name":"Yongqiang Zhang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"4c1ecbd9dff034fe97d87481641b118d23badb69d5d384507ce508258f87304b","url":"/audio-research-portal/client/papers/2026-12-14/conference-9ae2cfeec234416fbc20a965/citation.bib"},"citation.json":{"sha256":"36cdd831409ac1e0f05b53b07c6416366205838ad7924d17fd8d142eebbf5d63","url":"/audio-research-portal/client/papers/2026-12-14/conference-9ae2cfeec234416fbc20a965/citation.json"},"citation.ris":{"sha256":"cc7512ad81ecf49e7648bddeadb150f9791395eb67d25f5b49df60ee0f48da28","url":"/audio-research-portal/client/papers/2026-12-14/conference-9ae2cfeec234416fbc20a965/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"607d94ca465fda8cd3f49b918169f3e7e37b6b73884267c9d175c61dda59b5b9","url":"/audio-research-portal/client/papers/2026-12-14/conference-9ae2cfeec234416fbc20a965/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835032"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835032"
paper_digest_conference_doi: "10.1145/3767308.3835032"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835032"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2603.27706v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e1b3ba1dce49733c886fe26f3fab6354d79788acce845c4251d247093ae2af1b"
paper_digest_api_reader_plan_sha256: "6c59000ac35970d3a88b9e1e44f09bbc4004e65d3ae52db994401a79771a0107"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f2087ea555a03605b726f29d012d1a9145f1c1de5042a7982ded7f5c6123b1a6"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0928d9c1aef36be9cf9b810f6d9fcfe75a700bf2309081e8f055d582be1eb7ac"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "97367c7c807cb6ea06aecf820c212ce80605019b2c35365b0bb86d693e5d15d8"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.tool-augmentation","label":"工具增强与约束解码"},{"facet":"model_family","id":"model_family.llm","label":"大语言模型"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"}]
paper_digest_primary_method: "工具增强与约束解码"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 免训练多智能体如何先判难易再分割所指 sounding 物体

> 英文题目：*MAR3: Multi-Agent Recognition, Reasoning, and Reflection for Reference Audio-Visual Segmentation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835032`
> DOI：`10.1145/3767308.3835032`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835032) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2603.27706v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（非出版商最终版 camera-ready PDF）；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[工具增强与约束解码](/audio-research-portal/papers/?concept=method.tool-augmentation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **模型家族**：[大语言模型](/audio-research-portal/papers/?concept=model_family.llm)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.0/10 | 技术严谨 6.5/10 | 实验充分 7.3/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yuan Zhao：College of Computer Science, Inner Mongolia University, Hohhot, China
- Zhenqi Jia：College of Computer Science, Inner Mongolia University, Hohhot, China
- Yongqiang Zhang：College of Computer Science, Inner Mongolia University, Hohhot, China

## 📌 核心摘要

**问题与瓶颈：** 参考音频视觉分割（Reference Audio-Visual Segmentation，Ref-AVS）以可听视频与参考表达为输入，可听视频包含视频帧序列与音频流，参考表达是携带音频与视觉线索的自然语言，输出是跨视频帧的被指对象二值掩膜。现有主流路线分为两类，一类将音频、视频与文本融合成统一特征后提示分割解码器，另一类先指令微调多模态大语言模型再分割。前者对参考表达中的难度与模态贡献作隐式处理，后者依赖高质量指令微调数据的质量且需要较多计算资源，两类方法多为单阶段分割而缺少对中间掩膜与参考表达一致性的校验，在复杂动态视听场景中容易产生错误掩膜。

**核心思路与方法架构：** 与最接近的先推理微调再定位分割基线相比，实质增量是将联合优化替换为 training-free 的识别、推理与反思串行分解，保留预训练大语言模型与分割模型的已有能力而不做训练。以参考表达为 The object being played by the man on the right. 的样本为例，论文报告视频采样为 1 帧 / 秒，音频采样率为 22,050 Hz。共识多模态识别（Consensus Multimodal Recognition，CMR）让独立思考阶段三个多模态线索分析（Multimodal Cues Analysis，MCA）智能体先独立给出难度、主导模态与理由，再经同伴交互互相参照后由最终决策智能体统一为 Moderate 难度、Visual 主导与 Audio 辅助，最终决策智能体与其中一个独立思考智能体同用 Deepseek-R1-32B，名义模型共涉及 Qwen3-30B-A3B-Instruct、GLM4-32B 与 Deepseek-R1-32B。协作对象推理（Collaborative Object Reasoning，COR）按模态主导难度规则把音频辅助智能体生成的候选对象表与理由送入视觉主导智能体，联合推理出 Double bass 一类初始对象。反思学习分割（Reflective Learning Segmentation，RLS）中分割智能体 SAM3 以初始对象为文本提示生成初始掩膜，检查智能体 Qwen3-Omni-30B-A3B-Instruct 对照参考表达核验并在失配时修正提示后重分割，最多迭代 2 步，全流程为推理调用，论文声明 training-free 下无训练更新。

**关键实验与核心代价：** 在 Ref-AVSBench 数据集的 Mix（S+U）划分上，MAR3 的 J&F 为 69.2，高于最强可比基线 TGS-Agent 的 65.8，论文称绝对高出 3.4%。在 Seen 划分上，MAR3 的 J&F 为 62.2，高于可读行中 OISA 的 55.2 与 TGS-Agent 的 54.8。在 Unseen 划分上，MAR3 的 J&F 为 76.2，低于 TGS-Agent 的 76.7，论文以星号标注并称差距微小且仅差 0.5%。消融显示去掉反思分割后 Mix 的 J 从 64.1 变为 60.4，F 从 74.2 变为 70.5，去掉共识识别后 Mix 的 J 从 64.1 变为 60.8。反思步数在 N 为 2 时 Mix 的 J 为 64.1，N 为 3 时回落为 63.5，呈现先升后降。本任务只用 Jaccard 指数（Jaccard index，J，越高越好）与 F 值（F-score，F，越高越好）及其均值，无人工主观听测对照。代价方面论文只说明在 A100 GPU 上运行并限制最多 2 步迭代，未披露延迟、吞吐或显存实测。

**适用边界与深读导览：** 结论成立前提是视频中存在被指对象，Null 表达集在本文评测中被排除，作者承认未专门处理表达所指对象实际不存在的情形并列为未来工作。多大语言模型串行调用的计算开销与离线或流式约束未经验证，不宜直接推断实时可用。值得深读的线索是难度规则划分的协作路径增益是否真正来自模态分工，以及检查智能体在初始推理错误时修正提示的成功边界与过度修正风险，输入材料中 Crab 行列错位无法核对，附录提示词与可视化因无可见附录无法核对。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 参照表达如何同时考验听觉视觉与像素定位

#### 输入输出与典型指代表述

参照音频视觉分割的输入是可听视频加一条参考表达，表达中含有音频与视觉两类线索，输出是视频每一帧上的二值掩膜。原文以戴帽男子演奏而发声的物体、右侧男子正在演奏的物体与声音最大的物体为例，说明模型需在动态画面中定位唯一所指并逐像素勾勒轮廓。这类能力在影视制作等需要按语言找到发声目标的场合具有直接用途，动态场景中的遮挡与共存发声体使耦合更加突出。

#### 两条既有路线与各自短板

既有研究分为两条路线，第一类以 EEMC、TSAM 与 SAM2-LOVE 为代表，将音频、视频与文本融为统一特征再提示分割解码器，只做隐式处理而忽略表达中谁主谁辅的线索。第二类以 Crab 与 TGS-Agent 为代表，先对多模态大语言模型做指令微调再做分割，既耗费算力又依赖指令微调数据的质量，单阶段分割后不再核验是否与表达一致，容易产生与表达不符的错误掩膜。原文指出这两类思路分别缺失显式难度判断与结果反思，因而需要新的分工。

#### 难度分流与主辅搭配的依据

显式判断难度与主导模态的意义在于分流处理，右侧男子演奏物体的表达以视觉定位为主、音频为辅，难度为中等，模型可先看清人物与物体的空间关系再用声音佐证。歌唱加尤克里里演奏的表达需同时听清女声与琴声并看清谁在弹唱，难度为高，必须同时动用听觉与视觉。若不区分主辅，单模态独立判断容易把琴误作人或把间歇犬吠误作持续噪声，复杂动态场景中这种误判会被放大，分流正是为后续协作指明调用哪一路智能体。

#### 数据划分与指标口径

评测前提需一次看清，Ref-AVSBench 含 4,000 条可听视频，覆盖 51 类目标，训练划分为 2,908 条，验证划分为 276 条，测试划分为 818 条。测试再分 Seen 39 类、Unseen 13 类与 Null 空指代，本文排除 Null 集，只在前两类非空子集上报告结果。指标 \(J\) 为交并比越高越好，\(F\) 为精确率与召回率的调和平均越高越好，\(J\&F\) 为二者在同一划分内的算术平均而非跨样本合并。复杂动态视听场景需要有效的多模态信息整合与精确的像素级分割，这正是后续 3 段分工要拆解的耦合。

#### 免训练 3 段分工总览

MAR3 主张以识别、推理与反思 3 段免训练流程拆解上述耦合，共识段负责判断难度与主导模态，协作段按低难度独立推理与中高难度主辅协作两条路径求解所指，分割段先按初步所指生成掩膜再由检查智能体核验是否匹配表达。这种拆分使每一阶段的输入输出保持单一，便于在不训练的条件下复用现有多模态大语言模型与分割器的能力，也为消融与步数取舍留下可单独检验的接口，全程不更新模型参数，只做推理侧调用。

#### 融合与协作的区分

融合与协作的区分在于，第一类方法做特征级融合，将 3 路信息压入同一提示再解码，第二类方法依赖微调后的模型做对象级推理，MAR3 则按主辅分工做协作推理而非跨库检索，不从外部知识库中取回条目，只在当前音视频内整合候选清单与理由。这种区分决定了复现时无需搭建检索引擎，只需保证音视频与表达三者同步输入，各智能体看到相同的指代表述，避免因输入切分不一致造成归因偏差。

#### 共识识别的三步走法

共识识别按独立思考、同伴交互与最终裁决三步推进，体现德尔菲共识思路，三个多模态线索分析智能体先各自依据主导模态难度规则给出难度、主导模态与理由，低难度对应单一音频或视觉主导，中难度对应主辅搭配，高难度对应音频加视觉双主导。随后各智能体参照另两者的结论重新研判并修正偏倚，最终由另一智能体汇总讨论结果形成统一结论，为后续推理提供分流依据。

#### 按难度分流的推理与两步反思

协作推理按难度分流执行，低难度由主导模态智能体直接结合视频帧或音频流与参考表达独立给出初步所指与理由。中难度由辅助模态智能体先给出候选物体清单与理由，再交由主导模态智能体整合后研判。高难度由音频与视觉辅助智能体分别给出清单与理由，再由视听主导智能体同时整合两路信息联合研判，确保复杂场景下两路线索共同参与。

反思分割分初始分割与迭代分割两段，分割智能体先按初步所指文本对视频帧生成初始掩膜，检查智能体再对照可听视频与初始掩膜核验是否匹配参考表达。若判定不匹配则依据中间结果改写所指文本并交回分割智能体生成修订掩膜，最多往返两步即停止。这种先分割后核验的安排避免先定位再分割可能引入的定位误差，以少量迭代纠正单阶段偏差。

### 免训练三阶段总览与单秒样本的端到端走向

MAR3 由共识多模态识别、协作对象推理与反思学习分割三部分组成，全程无模型训练阶段，所有基础模型均冻结，仅通过提示驱动完成推理。数据流向为参考表达加音频流加视频帧先进入识别得到难度与主辅结论，再进入推理得到初始指代对象文本，最后进入分割与核验得到精修掩膜，推理时前向依次执行而无反向梯度更新。

请先看任务与流程对照示意，上栏给出音频波形、视频帧与 3 条参考表达如何进入模型得到黑色掩膜，下栏给出三阶段智能体分工与中等难度视觉主导的示例结论，有助于一次看清输入输出与中间结论去向。

[![原论文 Figure 1：(a) Illustration of the Reference Audio-Visual Segmentation (Ref-AVS) task.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6279b726582f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6279b726582f/figure-1.png)

*论文图 1：参照分割任务与三阶段框架对照，上栏为声音画面文字输入与掩膜输出，下栏为识别推理反思分工（原论文 Figure 1）。*

上半子图说明参照音频视觉分割需同时处理声音、画面与文字，下半子图说明 MAR3 先由共识多模态识别输出难度与主导模态结论，再交由协作推理与反思分割完成对象文本与掩膜迭代。箭头表示文本结论与音视频共同驱动下游变换，检查智能体与分割智能体之间的回路表示提示词可被修正。

取 1 秒样本追踪张量走向，音频采样率 22,050 Hz 对应 22,050 个采样点，视频每秒 1 帧对应 1 帧画面。文本表达与音频画面先进入三个多模态线索分析智能体得到难度与主辅模态，再按规则选择视觉主导或听视共同推理得到初始指代对象文本如 Double bass，最后以该文本提示分割智能体生成初始掩膜并进入核验循环，未披露各分支张量维度与特征维度。

相对最近融合与微调路线，MAR3 保留以对象文本提示分割解码器的思路，替换隐式融合与重型微调为显式难度判定加主辅协作加检查修正。信号规格为视频每秒 1 帧、音频 22,050 Hz，最大反思迭代为 2 步，运行于 A100 GPU，未披露帧分辨率与音频通道数。

### 德尔菲共识如何判定难度与主导模态

模态主导难度规则将难度与线索绑定，低难度为音频或视觉单主导，中等难度为一主一辅，高难度为音频加视觉双主导。每阶段输出三元组为难度、主导与辅助模态、理由，难度为类别变量，主辅模态为类别变量，理由为文本变量，结果去向是决定下一阶段调用独立推理还是协作推理。

请聚焦三阶段架构细节，第一阶段三个分析智能体分歧如何收敛，第二阶段低中高 3 条分支如何选用主辅智能体，第三阶段初始掩膜如何经检查智能体回到修正文本并循环 \(N\) 次。

[![原论文 Figure 2：The architecture of our MAR3, which contains three mechanisms: Consensus Multimodal Recognition…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6279b726582f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6279b726582f/figure-2.png)

*论文图 2：三阶段智能体架构，从独立思考同伴交互到按难度协作再到检查修正的完整回路（原论文 Figure 2）。*

第一阶段左侧三个分析智能体分别给出高、中、低不同判断，经同伴交互圆环交换结论后由最终分析智能体统一为中等难度视觉主导音频辅助。第二阶段按难度分叉，低难度由视觉主导智能体独立推理，中等难度由音频辅助提供候选对象清单与理由再交视觉主导综合，高难度由听视双辅助共同支持听视主导智能体。第三阶段左侧初始指代文本经分割智能体得初始掩膜，右侧检查智能体对比参考表达后改写文本并再次分割，红色回路表示修订掩膜可再进入核验。

智能体配置与冻结边界如下，多模态线索分析智能体 1 用 Qwen3-30B-A3B-Instruct，智能体 2 用 GLM4-32B，智能体 3 与智能体 4 用 Deepseek-R1-32B，视觉音频与听视智能体及检查智能体均用 Qwen3-Omni-30B-A3B-Instruct，分割智能体用 SAM3。原文称免训练，即上述基础模型均不更新参数，仅通过提示驱动完成独立思考、同伴交互与最终决策，未披露提示词全文与温度等采样设置。

### 主表增益前提与难度模态占比的分布证据

评测协议与公平性需先讲清，Null 集排除故得分只反映非空指代的定位能力。指标方向均为 ↑ 越高越好，\(J\&F\) 定义为 \((J+F)/2\)，为指标间平均而非跨样本宏平均。基线结果取自原论文或官方实现，MAR3 未使用训练集更新参数，故与训练型方法的对比需考虑训练资源不对等这一前提。

#### 主表对照与一步验算

混合子集上 MAR3 的 \(J\) 为 64.1% ，\(F\) 为 74.2% ，按定义 \((64.1\%+74.2\%)/2=69.15\%\) 四舍五入得 69.2% 的 \(J\&F\) 。同一划分下 TGS-Agent 为 61.2% 的 \(J\) 、70.3% 的 \(F\) 、65.8% 的 \(J\&F\) ，绝对差距为 3.4 个百分点而非相对百分比。Seen 上 MAR3 以 56.1% 的 \(J\) 、68.2% 的 \(F\) 、62.2% 的 \(J\&F\) 超过对应基线的 54.8% 的 \(J\&F\) ，差距为 7.4 个百分点。

Unseen 上 TGS-Agent 为 72.9% 的 \(J\) 、80.4% 的 \(F\) 、76.7% 的 \(J\&F\) ，MAR3 为 72.1% 的 \(J\) 、80.2% 的 \(F\) 、76.2% 的 \(J\&F\) ，低 0.5 个百分点，原文以星号注明差距微小。SAM2-LOVE 与 TSAM 等融合路线在混合子集上分别为 58.6% 与 55.3% 的 \(J\&F\) ，低于 MAR3，但各方法 Unseen 普遍高于 Seen，提示划分难度不均。

为理解 Seen 难于 Unseen 的现象，请看难度占比饼图，三个子图分别对应混合、Seen 与 Unseen，红色、绿色与黄色扇区对应高、低、中三档难度并标有百分比。

[![原论文 Figure 4：Difficulty proportions of reference expressions on the Ref-AVSBench test set, identified by our…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6279b726582f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6279b726582f/figure-3.png)

*论文图 3：混合、Seen 与 Unseen 三个子图的难度占比，高难度扇区在 Seen 中占比最高（原论文 Figure 4）。*

三个子图均以高难度红色扇区最大，混合子图高难度为 66.8% ，低难度为 21.32% ，中等难度为 11.88% 。Seen 子图高难度升至 72.05% ，低难度为 17.06% ，中等难度为 10.89% 。Unseen 子图高难度回落至 59.49% ，低难度为 27.25% ，中等难度为 13.26% 。Seen 高难度占比更高与 Seen 得分更低相互印证，说明得分差异部分来自划分难度而非单纯泛化能力。

#### 模态占比与推理代价

再看主导模态占比饼图，子图划分与难度图对应，扇区区分视觉主导、音频主导、双主导及一主一辅 4 种情形，有助于判断何时必须调用辅助智能体。

[![原论文 Figure 5：Dominant modality proportions of reference expressions on the Ref-AVSBench test set, identified…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6279b726582f/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/6279b726582f/figure-4.png)

*论文图 4：混合、Seen 与 Unseen 三个子图的主导模态占比，双主导与音频相关分支的分布差异（原论文 Figure 5）。*

混合子图双主导为 66.8% ，视觉主导为 14.45% ，音频主导为 6.87% ，音频主导视觉辅助为 8.47% ，视觉主导音频辅助为 3.41% 。Seen 子图双主导为 72.05% ，Unseen 子图双主导为 59.49% ，音频主导升至 10.83% ，音频主导视觉辅助升至 11.13% 。双主导比例与高难度比例在各子图逐一相等，符合高难度即双主导的规则定义，大量样本需双模态协作也意味着多智能体调用的计算代价集中于高难度分支。

### 去掉共识协作反思后损失多少与迭代步数取舍

#### 共识机制的增益与单智能体偏置

共识机制的消融显示，在混合子集上，MAR3 完整模型的 \(J\) 为 64.1%，\(F\) 为 74.2%，去掉共识多模态识别后的变体 \(J\) 为 60.8%，\(F\) 为 70.9%，两项分别下降 3.3 个百分点。在 Seen 划分上，完整模型与该变体的 \(J\) 分别为 56.1% 与 53.0%，\(F\) 分别为 68.2% 与 64.8%，差距依然明显。在 Unseen 划分上，两者的 \(J\) 分别为 72.1% 与 68.5%，\(F\) 分别为 80.2% 与 76.9%，说明显式识别难度与主导模态在各划分均有作用。去掉德尔菲共识仅留单智能体分析的变体在混合子集上 \(J\) 为 61.5%，\(F\) 为 71.9%，仍低于完整模型的 64.1% 与 74.2%，表明单智能体偏置未消除。

#### 协作推理对中高难度的支撑

协作推理的消融显示，在混合子集上，去掉协作仅留主导模态独立推理的变体 \(J\) 为 62.8%，\(F\) 为 72.9%，完整 MAR3 的 \(J\) 为 64.1%，\(F\) 为 74.2%，差距为 1.3 个百分点。在 Seen 划分上，两者的 \(J\) 分别为 56.1% 与 55.9%，\(F\) 分别为 68.2% 与 67.9%，完整模型保持领先。在 Unseen 划分上，两者的 \(J\) 分别为 72.1% 与 69.7%，\(F\) 分别为 80.2% 与 77.9%，协作增益依然存在，证实中高难度需辅助清单与理由，单主导模态独立判断容易在复杂场景中误判，同伴信息补齐了单路感知的短板。

#### 反思步数的取舍与单阶段瓶颈

步数取舍需结合单阶段瓶颈看，在混合子集上，反思步数 \(N\) 为 0 时 \(J\) 为 60.4%，\(F\) 为 70.5%，\(N\) 为 1 时升至 63.3% 与 73.4%，\(N\) 为 2 时达峰 64.1% 与 74.2%，\(N\) 为 3 时微降至 63.5% 与 73.6%。Seen 划分与 Unseen 划分走势相同，均在 \(N\) 为 2 时取得峰值，过度迭代可能过度修正或引入噪声。去掉反思学习分割的变体在混合子集上为 60.4% 的 \(J\) 与 70.5% 的 \(F\)，与反思步数 0 的设置数值一致，在 Seen 划分上同样为 53.0% 与 64.7%，说明单阶段分割是主要瓶颈。

#### 未胜出项与未验证范围

成对比较需分开划分看例外，在 Unseen 划分上，MAR3 的 \(J\&F\) 为 76.2%，TGS-Agent 的 \(J\&F\) 为 76.7%，MAR3 低 0.5 个百分点，未能胜出。在混合子集上，MAR3 的 \(J\&F\) 为 69.2%，TGS-Agent 的 \(J\&F\) 为 65.8%，MAR3 高 3.4 个百分点。在 Seen 划分上，MAR3 的 \(J\&F\) 为 62.2%，TGS-Agent 的 \(J\&F\) 为 54.8%，MAR3 高 7.4 个百分点，不能把混合增益直接读成逐组等幅增益。原文未报告方差与置信区间及人工听测，Null 空指代未评测，均为未验证范围，多因素同变不作单项归因。

#### 次数占比与率的区分

次数、构成占比与率需分开理解，反思步数 \(N\) 为迭代次数，取 0 至 3 的整数，用于控制检查与分割之间的往返轮数。难度占比与主导模态占比为构成占比，分母是测试样本总数，用于描述数据组成。\(J\)、\(F\) 与 \(J\&F\) 为按像素交并与正负样本统计的率，分母随划分与样本量变化，混合子集的率不能直接推导各划分的率，比较时必须固定同一划分与同一指标，否则分母变化可能使方向相反。

### 未处理空指代表达与可部署性边界

#### 判断边界与改写机制的限度

假设边界在于难度与主导模态结论来自大语言模型智能体自身判断，无人工标注真值，规则将双主导等同于高难度、单主导等同于低难度、主辅搭配等同于中难度，这一映射未经外部校验。检查智能体以音视频加掩膜对照参考表达做是否匹配的二值判断，相等或不等时的改写策略依赖提示词，未披露阈值比较符与停止条件之外的细节。所给材料未见附录，提示词细节称见附录 A，可视化称见附录 B，无法据此完整复现，任何关于提示词措辞的转述都只能以正文已披露的流程为准。

#### 未验证的部署条件与模型代价

未验证部署条件在于实验仅在非空子集上报告 \(J\) 与 \(F\)，未包含 Null 空指代，作者明确未专门处理表达指代对象实际不存在的情形。视频每秒采样一帧的稀疏设置、22,050 Hz 音频与 A100 GPU 上的离线多智能体调用，未验证流式低延迟与端侧算力下的实时率与显存开销。共识段调用 Qwen3-30B-A3B-Instruct、GLM4-32B 与 Deepseek-R1-32B，推理与检查段调用 Qwen3-Omni-30B-A3B-Instruct，分割段调用 SAM3，全程免训练只做推理侧调用，连续调用多个 30B 量级模型的累计时延与费用是主要代价。

#### 训练与推理的区分及复现要求

区分训练目标与推理方向是复现前提，与 TGS-Agent 训练推理增强多模态大语言模型不同，与 SAM2-LOVE 微调分割解码器不同，MAR3 不建指令微调数据集，不做联合优化与参数更新，只在推理侧按难度分流与主辅协作调用已有模型。复现需准备上述免训练调用的模型与 SAM3 分割器，保持最大迭代两步与每秒一帧的采样设置，对照 Seen 与 Unseen 分开报告 \(J\)、\(F\) 与 \(J\&F\)，并单独检验高难度双主导样本与空指代样本，避免将指标间平均误作跨样本平均。

#### 各划分结论与适用边界

混合子集的平均数不能替代各划分结论，在同一指标 \(J\&F\) 下混合子集 MAR3 为 69.2%，TGS-Agent 为 65.8%，相差 3.4 个百分点。在 Seen 划分下 MAR3 为 62.2%，TGS-Agent 为 54.8%，相差 7.4 个百分点。在 Unseen 划分下 MAR3 为 76.2%，TGS-Agent 为 76.7%，相差 0.5 个百分点且方向相反，分母构成不同使方向可能相反，更换比较对象须重核差值。若需在新场景中选用，低难度走单主导独立推理，中高难度走主辅协作并保留两步反思，超过两步可能引入过度修正。空指代与长时缺声等情形仍属未验证范围，不宜直接套用已有增益数字。

#### 指标方向与匹配动作

指标方向需一次明确，\(J\) 与 \(F\) 均为越高越好，\(J\&F\) 为二者算术平均，单位均为百分点，比较时保留一位小数与千分位逗号，不自行四舍五入。检查智能体的动作为二值判断，若中间掩膜与表达匹配则保留初步所指，若不匹配则改写所指文本并交回分割智能体，最大往返两步，到达上限即停止，不再继续修正，避免无界迭代带来的漂移。

#### 难度与模态构成的组间差异

难度构成按划分逐组核对才见例外，混合子集高难度占比 66.8%，低难度与中难度占比较小，说明测试集以挑战性表达为主。Seen 划分高难度占比 72.05%，Unseen 划分高难度占比 59.49%，前者明显更难。这种构成差异与常见现象一致，既有方法常在 Unseen 上得分高于 Seen，并非模型在未见类别上更强，而是分母中高难度样本占比不同导致方向相反，合并平均不能写成逐组更优。

主导模态构成同样分划分核对，混合子集音频加视觉双主导占比 66.8%，视觉单独主导占比 14.45%，音频单独主导占比 6.87%，音频主导视觉辅助占比 8.47%，视觉主导音频辅助占比 3.41%。Seen 划分双主导占比 72.05%，Unseen 划分双主导占比 59.49%，后者音频相关占比上升，音频单独主导占比 10.83%，音频主导视觉辅助占比 11.13%。模态依赖随划分变化，进一步说明协作推理需按主辅自适应选路，不宜跨划分合并归因。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频每秒 1 帧，音频采样率 22,050 Hz，最大反思迭代 2 步，运行硬件为 A100 GPU，未披露帧分辨率、音频通道数与实时率
- **训练与评测数据**：Ref-AVSBench 数据集，含 4,000 条可听视频与像素级标注及对应表达，覆盖 51 类目标，划分训练 2,908 条、验证 276 条、测试 818 条，测试再分 Seen 39 类、Unseen 13 类与 Null 空指代，本文评测排除 Null 集
- **算力与训练耗时**：所有实验在 A100 GPU 上完成，原文未披露数量与总耗时，无模型训练阶段，均为冻结模型的推理调用
- **核心超参数与配置**：免训练，无优化器与学习率设置，多模态线索分析分别调用 Qwen3-30B-A3B-Instruct、GLM4-32B 与 Deepseek-R1-32B，视觉音频听视与检查调用 Qwen3-Omni-30B-A3B-Instruct，分割调用 SAM3，反思步数取 2 为最优，未披露温度等采样参数
- **推理速度与部署开销**：原文未披露实时率、延迟、吞吐与显存占用，代价来自按难度调用多个 30B 量级智能体与至多 2 轮分割加核验，高难度双主导占比 66.8% 意味着多数样本走协作与反思分支
- **开源产物与协议状态**：所给材料未见代码、权重、数据下载与演示链接，来源绑定检查未发现可用作者资源，原文提及提示词见附录 A，可视化见附录 B，但所给材料未见附录全文，尚不具备直接运行条件
- **附录与补充材料要点**：所给材料未见附录全文，原文正文提及附录 A 收录各阶段提示词，附录 B 收录补充可视化与对比示例，未能据可见材料进一步概括

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Mix 划分 J&F 达 69.2% 超越 TGS-Agent 的 65.8%，Seen 达 62.2% 高于 OISA 的 55.2%，三阶段分解收益可核对。

- 核心优势：去 RLS 后 Mix J 由 64.1% 降至 60.4%、去 CMR 降至 60.8% 及 N=2 优于 N=3 的直接消融支撑各模块必要性。

- 主要短板：Unseen 划分 J&F 为 76.2% 低于 TGS-Agent 的 76.7% 且 Null 表达集被排除评测，未实现全划分最优。

- 主要短板：数据集总量 4000 与分项和 4002、51 类与 39 加 13 等于 52 存在字面算术出入且 Seen 次优表述与表格行矛盾。

- 主要短板：德尔菲社会学框架映射为大语言模型智能体流程缺少形式化保证且依赖模型自身偏置无独立因果证据。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
