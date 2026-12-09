---
title: "Step-by-Step Video-to-Audio Synthesis via Negative Audio Guidance"
date: 2026-11-29
draft: false
description: "针对单次视频转音频漏掉事件只能整轨重做且显著声音反复出现的问题，本文提出否定式音频引导的分步合成，冻结 MMAudio-S-16k 主干并新增音频分支迭代排斥已生成声音，在 15,221 个视频上将单轨间 CLAP 音频相似度从 79.75 降至 71.38 且文本对齐从 28.36 升至 28.91，代价是需多步采样与混合且单轨质量从 12.47 变为 12.01、视听对齐从 27.76 变为 26.67 略有回落。"
tags: ["基准测试", "流匹配", "多模态学习", "视频到声音生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "分步补全缺失事件：否定式音频引导的视频转音频合成"
paper_digest_original_title: "Step-by-Step Video-to-Audio Synthesis via Negative Audio Guidance"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4191"
paper_digest_workbench_source_sha256: "69d410057d83585b8a674c7391836a97fc35dca885da6cda2873a51c8ca00eb7"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4191"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4871.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "视频到声音生成"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对单次视频转音频漏掉事件只能整轨重做且显著声音反复出现的问题，本文提出否定式音频引导的分步合成，冻结 MMAudio-S-16k 主干并新增音频分支迭代排斥已生成声音，在 15,221 个视频上将单轨间 CLAP 音频相似度从 79.75 降至 71.38 且文本对齐从 28.36 升至 28.91，代价是需多步采样与混合且单轨质量从 12.47 变为 12.01、视听对齐从 27.76 变为 26.67 略有回落。"
paper_digest_reader_sections: [{"heading":"一次生成补不齐缺失事件：视频转音频的交互缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从单条完整音轨到多条互补音轨：逐步合成总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"把已生成声音当作否定概念：分布分解与排斥引导","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结主干加可训练音频分支：结构与非重叠片段训练","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"可分离性提升是否以质量为代价：合成与单轨定量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"主观听测与标题数量变化下的稳定性","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"能用与不能用：假设边界、复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Sony AI, Tokyo, Japan"],"name":"Akio Hayakawa"},{"affiliations":["Sony AI, Tokyo, Japan"],"name":"Masato Ishii"},{"affiliations":["Sony AI, Tokyo, Japan"],"name":"Takashi Shibuya"},{"affiliations":["Sony AI, Tokyo, Japan","Sony Group Corporation, Tokyo, Japan"],"name":"Yuki Mitsufuji"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"84daaf92acf40708fac7cebb7663e55dee3b8bcfe9f254bc56e98b266789d077","url":"/audio-research-portal/client/papers/2026-11-29/conference-1f9364ffff41dd56fd86e47a/citation.bib"},"citation.json":{"sha256":"658237cf9953a0c1f5ed3171ac087bfb37fbae8a3faeca72bc6cca6d9de017dd","url":"/audio-research-portal/client/papers/2026-11-29/conference-1f9364ffff41dd56fd86e47a/citation.json"},"citation.ris":{"sha256":"e5ab5d60dacfbfaa0b4a9378f904ccf3803e4fbb4bd43c02455edc5bfe616474","url":"/audio-research-portal/client/papers/2026-11-29/conference-1f9364ffff41dd56fd86e47a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"37525d1cc36a80b5e9ab7e733af4494ee9cb0e92aaf8fd27d919fa17a6bd837c","url":"/audio-research-portal/client/papers/2026-11-29/conference-1f9364ffff41dd56fd86e47a/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4191"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4191"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4871.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9d756efda655e2876f8830c8929acc1837888cf4fa66acda72deac1700a6cd80"
paper_digest_api_reader_plan_sha256: "3a7d5e911b4ce1af87b1270448c49b9c04a6a1bfeab53ac6c4b99b3b968bdd09"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3cb343b820254ddfec3b61cf3e1ebb517b25ee89702f095f1b51fdce16ca4949"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "2d40052d55c9ad90d6b8a30ff402e3443e0464f8889ac84a4acedd5bf38b0942"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "062ea97e7feee8191d8747f7b0b3bbcad521686f4e2351f4c82e6ce6181301e0"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "47374d950d9fdb4e6b5ec9b7f84c37e8c9fb359535f3966e4dceefdc1ec42d18"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.video-to-audio","label":"视频到声音生成"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 分步补全缺失事件：否定式音频引导的视频转音频合成

> 英文题目：*Step-by-Step Video-to-Audio Synthesis via Negative Audio Guidance*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4191`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4191) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4871.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频生成](/audio-research-portal/papers/?concept=task.audio-generation) → [视频到声音生成](/audio-research-portal/papers/?concept=task.video-to-audio)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Akio Hayakawa：Sony AI, Tokyo, Japan
- Masato Ishii：Sony AI, Tokyo, Japan
- Takashi Shibuya：Sony AI, Tokyo, Japan
- Yuki Mitsufuji：Sony AI, Tokyo, Japan；Sony Group Corporation, Tokyo, Japan

## 📌 核心摘要

**问题与瓶颈：** 视频到音频生成（video-to-audio, V2A）的输入为无声视频片段与描述目标声音事件的文本提示，输出为与画面在语义与时间上对齐的音频波形。现有主流模型多采用单遍生成整条音轨的范式，其联合分布建模未纳入已生成音轨作为条件，因而缺乏增量补充缺失事件而不重复已有事件的机制。实践中显著视觉事件易主导生成，例如麋鹿行走的水声会在多条音轨中反复出现，即使文本提示要求鸟鸣或风声，模型仍难以抑制已出现的脚步与水声。这一失效的根源在于多参考视频音频对难以规模化获取，而视觉引导的声源分离本身仍是未解决难题，直接训练条件加法模型缺乏可行数据。

**核心思路与方法架构：** 与最接近的基线即冻结 MMAudio 仅做独立多提示生成或文本负提示相比，本文的实质增量是新增可训练的音频条件分支并在采样时作负向引导，保留预训练视频文本到音频能力的同时获得排斥已生成声音的能力。沿单条 8 秒视频样本看，系统在第一步仅用无分类器引导（classifier-free guidance, CFG）由视频与第一条文本生成第一轨，在第 k 步将前 k-1 轨经响度归一化混合为条件音频 x(1)，与当前视频 V 及当前文本 C2 共同驱动流匹配（flow matching）采样。引导流由式 (7) 给出，其中 x_t 为中间状态，t 在 [0, 1] 内，θ 为冻结的 MMAudio 参数，ψ 为新增控制网络参数，α 取 4.5 与 β 取 1.5 分别控制视频文本保真与负音频排斥强度，音频分支以零卷积注入多模态 Transformer 以保持视觉接地并利用声学上下文。整个过程为离线多步合成，最终将 5 轨按 -20 LUFS 响度归一化相加得到复合音频，直击单遍模型无法引用历史声音的根因。

**关键实验与核心代价：** 在自建的 Multi-Caps VGGSound 评测集（含 15,221 个视频片段，每个视频由 Qwen2.5-VL 仅从视觉生成 5 条声音事件描述，取前 8 秒生成并混合）上，相对独立生成的 MMAudio-S-16k，复合音频的 Fréchet 距离（Fréchet Distance, FD，越低越好 ↓）等指标为 FD_PANNs 从 7.76 降为 6.47，FD_VGG 从 1.35 降为 0.98，Kullback-Leibler 散度（Kullback-Leibler divergence, KL，越低越好 ↓）PANNs 从 2.02 降为 2.01，PaSST 从 1.84 降为 1.76，Inception 分数（Inception Score, IS，越高越好 ↑）从 10.42 变为 10.58，ImageBind 分数（ImageBind score, IB-score，越高越好 ↑）从 28.13 升为 28.65，去同步误差（DeSync，越低越好 ↓）保持为 0.42。单轨层面 CLAP 音频间相似度（CLAP audio-audio similarity, CLAP A-A，越低越好 ↓）从 79.75 降为 71.38，IS 从 12.47 变为 12.01，CLAP 文本音频相似度（CLAP text-audio similarity, CLAP T-A，越高越好 ↑）从 28.36 升为 28.91，IB-score 从 27.76 变为 26.67，表明可分离性提高而质量基本保持，而文本负提示虽将 CLAP A-A 降为 75.57 却使 IS 降为 11.19 与 IB-score 降为 24.53。相对 MMAudio-S-16k 的人工听测复合音频胜率在音质、语义对齐与时间对齐上分别为 71.36、76.00 与 61.14，单轨可分离性评分从 2.24 升为 3.35。主要代价是推理量随轨数线性增长且原文未提供 RTF（实时因子，越低越好 ↓）实测，消融显示去掉负音频引导后重复生成问题重现。

**适用边界与深读导览：** 上述结论成立前提为 8 秒短片段、每视频 5 条视觉合理描述与 -20 LUFS 响度归一化混合，未覆盖长视频、密集重叠事件、响度归一化之外的混音策略与实时部署场景。单步融合参考的 IS 为 13.66 与 IB-score 为 29.45，均高于本文分步结果，故不能将本文 IS 与 IB-score 称为含融合参考在内的全局最优，原文除 IS 外最优亦需按可比的分步范围理解。欲深究概念否定推导、式 (7) 系数简化依据与 ControlNet 注入细节，可查阅下方方法概述和架构与细节详述对应段落，欲核对复合与单轨权衡可查阅实验结果表格。

## 🔗 开源与复现资源

- 论文所列链接：<https://ahykw.github.io/sbsv2a/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 一次生成补不齐缺失事件：视频转音频的交互缺口

传统拟音依赖拟音师逐层叠加脚步声、布料摩擦声等缺失元素，短片段也常包含多个可听事件，耗时费力。拟音师常从实录或音库出发，再补入缺失层次以提升真实感。近期视频转音频模型能生成语义与时间对齐的完整音轨，但多为单次生成整条音频。若结果漏掉某些事件，创作者只能整轨重新生成，无法在保留已有声音的基础上补充。这种非交互设计在需要与人协作的创作流程中效率较低，构成实际应用的主要障碍。论文以驼鹿涉水等含多事件场景为例，说明单次生成难以兼顾显著前景与细弱背景，提出以多轮补全方式逐步丰富同一视频的声音构成。

本文把任务定义为对同一视频迭代生成多条互补音轨。记输入视频为 \(V\)，当前步骤文本提示为 \(C2\)，已生成音频为 \(x1\)，目标为采样与 \(C2\) 对应、与 \(V\) 对齐且不重复 \(x1\) 内容的新音频 \(x2\)。记第 \(k\) 步生成 \(x(k)\)，最终合成音频为各轨求和后做响度归一化。直接学习该条件分布需要多参考视频音频对，而同一场景混合声分离困难，难以大规模构建，因而需要不依赖专用多参考数据的实现路径。论文贡献在于明确这种分步形式，提出否定式音频引导以排斥已知成分，并验证其分离度与合成质量增益。

#### 显著事件重复与文本控制的限度

文本提示并不能可靠压制画面中的显著事件，这是分步设计必须面对的起点。原文指出，即使更换文本提示，模型仍倾向于重复生成与突出视觉对象相关的声音，例如驼鹿行走时脚步激起的水声会出现在多条音轨中。这种重复在听感上表现为不同音轨共享周期性能量，在语义上则表现为背景提示对应的音轨仍与视频高度相关。因此，仅靠更换提示词的独立生成难以保证音轨分离，需要把已生成内容作为明确的排斥依据，让后续采样主动避开已知成分。独立生成完全不访问其他音轨，文本否定虽引入历史标题但仍只在文字层面约束，对强视觉关联声音的抑制有限。

为此，论文把已生成音频的条件作用理解为概念否定。目标分布被近似为在视频与当前文本条件下避开已有音频概念的分布，训练时学习一个标准音频条件分支，推理时将其反向使用。分支训练只用单参考视听数据，从同一视频的不重叠片段中各取 4 秒音频，分别作为目标与条件，并配以目标对应的视频片段。这种相邻切分更可能共享环境、音色与录制条件，促使分支提取高层声学线索，而不是逐波形复制，为推理阶段的排斥提供可用方向。非视频音频数据则以预训练空标记代替视频条件，使联合训练兼顾有视频与纯音频文本数据。

#### 分步合成的执行逻辑

执行过程围绕混合已生成音轨展开。在第 \(k\) 步生成 \(x(k)\) 时，把前 \(k-1\) 条音轨的混合并做响度归一化后的结果作为否定条件，第一步因无历史而只用常规引导。采样中的常规项增强对视频与当前文本的依从，新增的否定项则推动轨迹远离与条件音频更一致的方向。多次迭代后得到一组互补音轨，再经响度归一化合成为最终音频，目标响度取为 -20 LUFS，与测试集均值一致，从而保持整体响度稳定。评估时固定取视频前 8 秒并生成 5 条音轨，生成顺序按视频与标题语义相似度确定，先生成核心事件再补充背景。

这种正向训练反向使用的安排具有明确分工。训练阶段要求分支在视频依据下跟随音频条件，学会利用声学上下文；推理阶段则把该分支的预测作为减项，只需要识别会增强与条件一致性的方向并加以扣除。非重叠取样避免了退化为复制条件波形的捷径，使排斥作用于环境与音色等可共享线索。实现上以 MMAudio 为主干并冻结其参数，只更新新增控制分支，分支从条件音频提取特征并逐块叠加至主干中间特征，两者搭配既保留对视频细粒度线索的依据，又获得感知已生成内容并主动避开的能力，这正是下文引入否定式音频引导的动机。

### 从单条完整音轨到多条互补音轨：逐步合成总览

与最近基线 MMAudio-S-16k 相比，本文保留其文本视频转音频主干并冻结参数，新增一路音频条件分支以估计给定视频与已知音频时的流方向。采样时不直接使用该分支的跟随方向，而是以负号相减形成排斥引导。第一步无历史音频，仅用常规无分类器引导生成；后续每步把之前所有音轨混合归一化后作为条件，迭代生成互补音轨，最后混合为完整音频。

下面原图以驼鹿涉水视频为例展示逐步合成的整体流程，可对照左侧输入与右侧三步生成理解独立音轨如何汇成完整音频，图中颜色与箭头标明了文本提示、单轨与合成的关系。

[![原论文 Figure 1：Step-by-step video-to-audio generation for compositional sound effect creation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/912108211e66/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/912108211e66/figure-1.png)

*论文图 1：逐步合成总览：同一视频配多条文本提示生成独立音轨再混合为完整音频（原论文 Figure 1）。*

图内左侧为驼鹿站在水中的大图，下方列出拟音师设想的 3 种可能声音，水花声、鼾声与风声分别以红绿蓝编号。右侧自上而下为第 1 步至第 3 步，每步输入同一视频缩略图加不同编号提示，经中间灰色生成模块得到对应颜色波形，最终下方叠加为一条多色合成波形，虚线回指表示历史混合参与后续步骤。

以一段 8 秒视频为例，模型按文本提示顺序每次生成 8 秒单轨，采样系数取 \(α\) 为 4.5 与 \(β\) 为 1.5。生成顺序按视频与标题语义相似度确定，先生成核心事件。每步条件音频为之前 \(k-1\) 条音轨求和后归一化，目标响度为 -20 LUFS，与 VGGSound 测试集均值一致。原文未披露采样率、潜变量帧率与特征维度等信号规格，1 秒样本的张量形状与帧率变化无法逐层列出，仅能确认输入输出均为完整波形层面的音轨。

### 把已生成声音当作否定概念：分布分解与排斥引导

目标分布被近似为给定视频、当前提示与否定历史音频时的条件分布，其中否定表示生成不应包含与 \(x1\) 相关概念。沿用组合生成中对否定的假设，正负概念以相乘与相除形式分解，再经贝叶斯展开得到包含无条件项、视频项、文本项与音频项的四项结构。为避免调节 3 个引导系数，令首项与第三项系数之和等于第二项系数，使视频空文本项相消，最终得到仅含 \(α\) 与 \(β\) 的两项引导形式。

下面原图对比两条估计路径如何汇合为排斥生成，可重点观察上方音频视频分支与下方视频文本分支的分布示意，以及中间红色否定箭头如何把重叠部分推离目标区域。

[![原论文 Figure 2：Overview of the proposed method. Each audio track should represent a distinct audio event.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/912108211e66/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/912108211e66/figure-2.png)

*论文图 2：否定式引导原理：音频条件分支提供排斥方向并推离历史声音（原论文 Figure 2）。*

图左侧输入为红色历史波形、驼鹿视频与绿色文本示例，上方橙色音频视频到音频模块输出给定视频与音频概念时的分布浅色椭圆，下方蓝色视频文本到音频模块输出给定视频与文本时的深蓝椭圆与浅色重叠区，红色虚线否定箭头自上而下指向重叠区，右侧输出绿色目标波形，右上循环箭头表示多步迭代。

第二项为常规视频文本引导，增强对视频与当前提示的忠实度；第三项为新增排斥项，用同一视频文本预测减去音频条件预测，沿远离历史音频的方向修正轨迹。若 \(β\) 为 0 则退化为独立生成，容易重复显著事件；\(β\) 过大则可能连目标事件一并抑制。\(α\) 控制整体条件强度，原文取 4.5 与 1.5 的组合，附录预告有敏感性分析但正文未给出完整曲线。

### 冻结主干加可训练音频分支：结构与非重叠片段训练

音频条件流估计器在 MMAudio 的多模态扩散变换器上嫁接控制分支。主干含 \(N1\) 个多模态块与 \(N2\) 个单模态块并冻结，新增 \(M\) 个单模态块处理条件音频，\(M\) 不大于 \(N1\) 加 \(N2\)。每层特征经零卷积后加到主干中间特征，全局条件同时送入新增分支，输出块仍沿用主干，最终输出流场。冻结与可训练边界以雪花与火焰图标区分，加法处以圆圈加号表示。

下面原图展示该控制结构的连接细节，可沿顶部 4 路输入向下追踪冻结分支与可训练分支在何处经零卷积汇合，以及全局条件如何同时注入新增分支各层。

[![原论文 Figure 3：Overview of network architecture for the audio-conditional flow estimator.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/912108211e66/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/912108211e66/figure-3.png)

*论文图 3：音频条件流估计器结构：冻结主干与可训练分支经零卷积相加（原论文 Figure 3）。*

图顶部自左向右为视频、文本、目标音频与条件音频，条件音频先经零卷积与目标音频相加后进入右侧粉色单模态列，主干左侧紫色多模态列接收前 3 路输入，中间多处经零卷积的横向箭头把右侧特征加到左侧，底部经输出块得到流场，右下图例说明圆圈为相加、火焰为可训练、雪花为冻结。

训练沿用 MMAudio 的文本视频音频与文本音频联合策略，数据源为 VGGSound 以及 Clotho、AudioCaps 与 WavCaps。每次从同一片段取两段 4 秒不重叠音频，分别作为目标与条件，若来自 VGGSound 则取目标对应视频段，否则用预训练空记号代替视频。相邻非重叠切分更可能共享环境、音色与录制条件，促使分支提取高层声学线索而非逐波形复制。

训练冻结 \(θ\) 仅更新 \(ψ\)，以流匹配损失优化音频条件分支，训练时正向跟随条件音频以保持视频依据，推理时反向相减形成排斥先验。第 \(k\) 步条件为前 \(k-1\) 轨混合归一化，第一步沿用常规引导。原文未披露优化器、学习率、批量大小、训练步数与硬件耗时，推理延迟、实时率与显存开销也未给出，仅能确认需逐轨多次采样因而成本随步数线性增长。

### 可分离性提升是否以质量为代价：合成与单轨定量对比

评测在新构建的 Multi-Caps VGGSound 上进行，含 15,221 个视频，每个视频用 Qwen2.5-VL 生成 5 条描述不同前景与背景事件的标题，标题仅来自视觉，可能偏离原录音，但目标是评估视觉合理且互补的创作。取每视频前 8 秒生成 5 轨并按视频标题相似度定序，合成时做响度归一化到 -20 LUFS。对比涵盖 Seeing-and-Hearing、FoleyCrafter 与 MMAudio-S-16k 3 类训练路线，公平性上均用 8 秒与多标题独立或分步生成。下面完整呈现合成音频主表，列为 7 项质量与对齐指标，方向已在表头标出。

| Method | Audio Quality · FD PANNs ↓ | Audio Quality · FD VGG ↓ | Audio Quality · KL PANNs ↓ | Audio Quality · KL PaSST ↓ | Audio Quality · IS ↑ | A-V Align. · IB-score ↑ | A-V Align. · DeSync ↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| One-Step Generation with Fused Caption (no separated audio track) |  |  |  |  |  |  |  |
| Seeing-and-Hearing | 25.42 | 5.68 | 2.81 | 2.76 | 6.45 | 36.88 | 1.22 |
| FoleyCrafter | 16.93 | 2.29 | 2.60 | 2.52 | 11.93 | 27.78 | 1.23 |
| MMAudio-S-16k | 6.75 | 1.03 | 2.09 | 2.04 | 13.66 | 29.45 | 0.46 |
| Independent Generation |  |  |  |  |  |  |  |
| Seeing-and-Hearing | 31.81 | 7.68 | 3.10 | 2.65 | 4.12 | 20.16 | 1.19 |
| FoleyCrafter | 20.04 | 3.23 | 2.70 | 2.36 | 9.21 | 25.26 | 1.18 |
| MMAudio-S-16k | 7.76 | 1.35 | 2.02 | 1.84 | 10.42 | 28.13 | 0.42 |
| Step-by-Step Generation with Negative Prompting |  |  |  |  |  |  |  |
| FoleyCrafter | 22.34 | 4.64 | 2.94 | 2.47 | 6.02 | 18.83 | 1.19 |
| MMAudio-S-16k | 9.21 | 1.77 | 2.15 | 1.89 | 9.08 | 25.89 | 0.45 |
| Step-by-Step Generation with Negative Audio Guidance |  |  |  |  |  |  |  |
| Ours | 6.47 | 0.98 | 2.01 | 1.76 | 10.58 | 28.65 | 0.42 |

合成结果显示，本文方法在 FD PANNs 为 6.47、FD VGG 为 0.98、KL PANNs 为 2.01、KL PaSST 为 1.76、IB-score 为 28.65 与 DeSync 为 0.42 上优于同组多轨基线，仅 IS 为 10.58 未超过单步融合标题参考中 MMAudio-S-16k 的 13.66。独立生成的 MMAudio-S-16k 对应为 7.76、1.35、2.02、1.84、10.42、28.13 与 0.42，否定式文本提示版则为 9.21、1.77、2.15、1.89、9.08、25.89 与 0.45，说明文本否定拉开差异但损伤质量。下面呈现单轨可分离性与质量表，可对照合成表理解分轨差异来源。

| Method | Separability Quality CLAP A-A↓ | Separability Quality IS↑ | A-T Align. CLAP T-A↑ | A-V Align. IB-score↑ |
| --- | --- | --- | --- | --- |
| MMAudio-S-16k | 79.75 | 12.47 | 28.36 | 27.76 |
| MMAudio-S-16k + Neg. Prompting | 75.57 | 11.19 | 27.14 | 24.53 |
| MMAudio-S-16k + NAG (Ours) | 71.38 | 12.01 | 28.91 | 26.67 |

单轨结果按表头方向应为可分离性 CLAP 音频间相似度越低越好，质量 IS 越高越好，文本对齐 CLAP 文音频越高越好，视听对齐 IB-score 越高越好。MMAudio-S-16k 为 79.75、12.47、28.36 与 27.76，否定式文本提示为 75.57、11.19、27.14 与 24.53，本文为 71.38、12.01、28.91 与 26.67。可分离性明显改善且文本对齐略升，但单轨质量与视听对齐略有回落，未实现四项全优，原文未报告方差与置信区间，人工听测见下节。

### 主观听测与标题数量变化下的稳定性

主观评价对合成音频做成对优选，对单轨做分离度、质量与文本保真度打分，同时在 VGGSounder 上按 2 至 5 条人工标题分子集检验标题数变化的影响。客观上以 CLAP 音频间相似度为横轴观察质量与对齐是否随可分离性改善而保持，合成端以 FD 与 IB-score 为纵轴。下面先呈现合成音频成对优选胜率，区间为 95% 置信区间。

|  | Audio quality↑ | Semantic alignment↑ | Temporal alignment ↑ |
| --- | --- | --- | --- |
| Win rate | 71.36 ± 7.71 | 76.00 ± 7.62 | 61.14 ± 7.85 |

胜率显示本文对 MMAudio-S-16k 在音频质量为 71.36 ± 7.71、语义对齐为 76.00 ± 7.62、时间对齐为 61.14 ± 7.85，均高于 50% 且后两者区间下限仍高于随机，但时间对齐优势相对较小。下面呈现单轨人工打分，可对照胜率理解分离度改善是否转化为可感知的文本保真提升。

| Method | Separability↑ | Audio quality↑ | Text fidelity ↑ |
| --- | --- | --- | --- |
| MMAudio-S-16k | 2.24 ± 0.15 | 2.89 ± 0.14 | 2.42 ± 0.18 |
| MMAudio-S-16k + NAG (Ours) | 3.35 ± 0.15 | 3.30 ± 0.14 | 3.12 ± 0.18 |

单轨打分显示基线分离度为 2.24 ± 0.15、质量为 2.89 ± 0.14、文本保真为 2.42 ± 0.18，本文为 3.35 ± 0.15、3.30 ±0.14 与 3.12 ± 0.18，分离度与文本保真提升明显，质量略升。VGGSounder 上基线可分离性始终偏低，本文在 2 至 5 条标题下均改善且标题越多增益越大，合成保真与对齐同步提升。下面原图以驼鹿示例直观对比频谱差异，可结合右下分数理解排斥效果。

[![原论文 Figure 4：Spectrogram visualizations of step-by-step audio generation using (a) vanilla MMAudio, (b)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/912108211e66/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/912108211e66/figure-4.png)

*论文图 4：三策略频谱对比：历史水声残留与目标事件清晰度的差异示例（原论文 Figure 4）。*

图左侧为输入视频与第 1 轨水花声频谱，三行右侧分别为第 2 轨鸟鸣与第 3 轨蹄声频谱。原始模型两轨仍布满纵向条纹，分数为 87.1 与 87.2 的高相似及 19.8 的低文本对齐；文本否定部分去除条纹但第 3 轨文本对齐跌至 13.7；本文两轨条纹最弱，相似度降至 66.4 与 71.3，文本对齐为 35.5 与 23.0，在抑制历史声音的同时保留目标事件。

### 能用与不能用：假设边界、复现前提与选型建议

#### 适用假设与当前限度

方法假设历史混合经响度归一化后仍能代表需排斥的概念，且非重叠训练学到的环境音色线索足以泛化到同一时间窗的多轨混合。若视频含强同步显著事件或标题语义相近，排斥可能不足或误伤目标。混合仅用响度归一化，未建模掩蔽、混响与电平艺术，8 秒固定窗与 5 轨固定数也未覆盖长视频与开放步数。评估用标题由视觉模型从画面生成，未听原录音，因而可能偏离原声，但基准目标是评价视觉合理且互补的声音创作，而非复刻原录音。

生成顺序按视频与标题语义相似度确定，优先生成核心事件，再补充背景声，这种定序有助于减少显著事件对后续步骤的干扰，但也意味着顺序变化可能影响分离效果。引导强度在原文中取为固定经验值，常规项系数为 4.5，否定项系数为 1.5，两者相对大小决定依从与排斥的平衡。若否定项取零则退化为独立生成，残留重复；若否定过强则可能连带削弱与目标提示相关的成分，过弱则残留重复，因而需在保持质量与分离度之间权衡。评估覆盖合成音频质量、语义相关与时间同步，以及单轨分离度与文本视频相关，任何单一分数都不能代替直接试听。

从执行过程看，第一轨仅用标准引导生成，此后每步将此前全部已生成轨经响度归一化后混合作为条件音频，再以否定方式推离该方向。训练时分支正向学习跟随非重叠片段共享的环境音色线索，推理时取反形成排斥，只需识别会增强一致的方向并减去，因而无需多参考配对，也避免逐波形复制条件。

#### 复现条件与资源现状

复现需 MMAudio-S-16k 主干、新增控制分支权重与 Multi-Caps 标题生成流程。Multi-Caps VGGSound 共含 15,221 个视频片段，每个视频配 5 条覆盖前景与背景的标题。原文给出展示页链接，本次记录显示该第三方链接可达，但不能据此认定代码与权重已开源。训练超参、硬件耗时、采样步数、延迟与显存的完整清单在正文未展开，附录预告含系数推导、结构细节与敏感性分析，严格复现需以附录与公开物为准。正文已给出关键数据切分与引导系数值，可据此搭建最小可运行流程。

训练数据沿用主干模型的联合策略，视频音频文本数据取自 VGGSound 数据集，纯音频文本数据取自 Clotho 数据集、AudioCaps 数据集与 WavCaps 数据集。每次从同一音频剪辑中取出两段互不重叠的 4 秒片段，分别作为目标与条件，并配以目标对应的视频片段，非视频音频数据则使用预训练空标记。训练时冻结主干参数，只更新新增控制分支，使其在保持视频依据的同时利用声学上下文，推理时再反向使用以避开已知成分。相邻切分促使分支关注跨片段共享的高层线索，而非记忆波形细节。

#### 选用建议与试听对照

若需交互式补全缺失事件且能接受多步采样成本，可选分步否定式音频引导，先用相似度定序生成核心事件，再迭代补充背景声；若只需单条最优质量且无需分轨，可用单步融合标题生成。若显著事件重复不严重，独立生成已足够；文本否定虽简单但质量损伤大。有试听页时建议对照基线试听水声残留与鸟鸣清晰度，不以客观分数替代听感。

实际选用时可先判断视频中可听事件的数量与显著程度。事件较少且彼此差异大时，分步带来的增益相对有限；事件较多或背景声易被淹没时，否定引导对分离度与合成质量的改善更明显。另一组含 2 至 5 条人工标题的视频子集上同样观察到这一趋势，基线分离度持续偏低，否定引导在不损伤质量与文本相关时提升分离度，且标题越多增益越显著。合成时采用响度归一化，目标响度设为 -20 LUFS，与测试集均值一致，以保证多轨叠加后响度自然。第一步无历史条件，后续每步都以已生成混合为条件，这种固定流程便于对照独立生成与文本否定，试听时重点关注第二轨之后是否仍残留水声，以及目标鸟鸣或脚步是否清晰。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长步长、通道数与潜变量帧率；评测取每视频前 8 秒生成 8 秒音轨，训练取 4 秒非重叠对，合成响度归一化到 -20 LUFS，时间对齐取首尾两段 4.8 秒平均，引导系数 α 为 4.5、β 为 1.5
- **训练与评测数据**：VGGSound 文本视频音频与 Clotho、AudioCaps、WavCaps 文本音频联合训练，每片段取两段 4 秒非重叠音频作目标与条件；评测用 Multi-Caps VGGSound 含 15,221 个视频，每视频 5 条视觉标题，另用 VGGSounder 按 2 至 5 条人工标题分子集分析
- **算力与训练耗时**：原文未披露 GPU 型号数量、训练步数与耗时
- **核心超参数与配置**：冻结 MMAudio 主干参数，仅更新音频分支参数，以流匹配损失优化；新增 M 个单模态块且 M 不大于 N1 加 N2，经零卷积相加；采样 α 为 4.5、β 为 1.5，第一步用常规引导
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐与显存；方法需逐轨多次采样并混合归一化，成本随生成步数增长
- **开源产物与协议状态**：原文仅给出展示页链接，本次记录显示该第三方链接可达，未明确代码权重数据是否公开，不认定为作者资源已开源
- **附录与补充材料要点**：原文预告附录含引导系数推导、控制结构训练推理细节、引导系数敏感性分析与主观评价统计分析，正文未展开

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.5/10 | 技术严谨 6.4/10 | 实验充分 7.3/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4191`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4191) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/4871.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：复合音频FD_PANNs从7.76降至6.47且FD_VGG从1.35降至0.98，在直接可比的分步基线上有可核对提升。

- 核心优势：单轨CLAP A-A从79.75降至71.38且单轨可分离性人工评分从2.24升至3.35，客观分离增益与听测趋势一致。

- 核心优势：冻结MMAudio仅训练音频控制分支并用同视频非重叠4秒片段构造训练对，免多参考数据的策略可验证。

- 主要短板：论文未提及代码链接与模型权重且未提供数据集下载，项目页可访问但未确认已开放核心资源。

- 主要短板：五轨串行生成计算随轨数线性增长且未给出RTF显存时延等部署实测，仅限8秒离线合成。

- 主要短板：人工评测置信区间较宽且样本与听众组织细节正文缺失，VGGSounder随描述数增益趋势未给具体数值。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
