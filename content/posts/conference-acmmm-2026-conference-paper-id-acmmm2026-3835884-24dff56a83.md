---
title: "SpotSound: Enhancing Large Audio-Language Models with Fine-Grained Temporal Grounding"
date: 2026-12-15
draft: false
description: "SpotSound 以交错时间戳与正负四元组抑制幻觉，在针尖干草堆评测上提升定位并保持检测泛化但多实例与细粒度仍受限"
tags: ["基准测试", "多模态学习", "幻觉与忠实度", "音频时间定位"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "短事件如何在长音频中被准确定位"
paper_digest_original_title: "SpotSound: Enhancing Large Audio-Language Models with Fine-Grained Temporal Grounding"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835884"
paper_digest_workbench_source_sha256: "d22e3694b48ae193a66d0f3f18a475570cbcb11fcf5a621688e9c5694401a8de"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835884"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.13023v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频时间定位"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "SpotSound 以交错时间戳与正负四元组抑制幻觉，在针尖干草堆评测上提升定位并保持检测泛化但多实例与细粒度仍受限"
paper_digest_reader_sections: [{"heading":"短事件藏进长背景为何现有模型定不准","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双骨干编码与两阶段判定加定位流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"交错时间戳与正负四元组如何给出边界","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结编码器与低秩适配的单轮似然优化","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"覆盖密度存在判断与联合评分的跨基准对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"时间戳时长解限与超参配比的增益分解","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"多实例漏检标注粒度与可复现部署边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University, Hangzhou, Zhejiang, China"],"name":"Luoyi Sun"},{"affiliations":["SAI, Shanghai Jiao Tong University, Shanghai, China"],"name":"Xiao Zhou"},{"affiliations":["SAI, Shanghai Jiao Tong University, Shanghai, China"],"name":"Zeqian Li"},{"affiliations":["SAI, Shanghai Jiao Tong University, Shanghai, China"],"name":"Ya Zhang"},{"affiliations":["SAI, Shanghai Jiao Tong University, Shanghai, China"],"name":"Yanfeng Wang"},{"affiliations":["SAI, Shanghai Jiao Tong University, Shanghai, China"],"name":"Weidi Xie"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"a026aeb4403163d007b9b28d0a022dc1127a80e4a0c755144f643053f2099899","url":"/audio-research-portal/client/papers/2026-12-15/conference-24dff56a83e3a63229bc1e1a/citation.bib"},"citation.json":{"sha256":"3822715c15bceaae130420ea552766d15555b0b68e0c6d87194e9454569efac2","url":"/audio-research-portal/client/papers/2026-12-15/conference-24dff56a83e3a63229bc1e1a/citation.json"},"citation.ris":{"sha256":"07a26f0e2ca9b7d18908be49537c1b537f389a57fcbdd1f040725fb514a44db7","url":"/audio-research-portal/client/papers/2026-12-15/conference-24dff56a83e3a63229bc1e1a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ae19bc36a5b3fa1a9b2f6b510abc852351ebb557e58081855f36ab35327b489f","url":"/audio-research-portal/client/papers/2026-12-15/conference-24dff56a83e3a63229bc1e1a/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835884"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835884"
paper_digest_conference_doi: "10.1145/3767308.3835884"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835884"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.13023v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "7536adc275ec145ffc23111008c4794ce9df5f5feb2251a46dd7ee9bade7b799"
paper_digest_api_reader_plan_sha256: "28936679bb4b4342cadb3232e8656fe2e907b517cad16ade0068c184844e0d33"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0447725adfef06145dae2c5fd2f4debca238abec86187545c129d3031f524ff5"
paper_digest_api_reader_source_table_count: 7
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "dc2adc8268896a3801825b5cc975ff9608e957c64e5ba7e321a92d289aea9fff"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dbfeecba710702528912cdb452f1efba2ce8fa0efb23f77adb4a06c7ef8f2a2f"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4c280a450c9ce56dbea77208cbc2017ce622e0159751cbfd2ebd1efc7ab45ce2"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"research_focus","id":"research_focus.hallucination-faithfulness","label":"幻觉与忠实度"},{"facet":"task","id":"task.temporal-grounding","label":"音频时间定位"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 短事件如何在长音频中被准确定位

> 英文题目：*SpotSound: Enhancing Large Audio-Language Models with Fine-Grained Temporal Grounding*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835884`
> DOI：`10.1145/3767308.3835884`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835884) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.13023v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频时间定位](/audio-research-portal/papers/?concept=task.temporal-grounding)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究重点**：[幻觉与忠实度](/audio-research-portal/papers/?concept=research_focus.hallucination-faithfulness)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 8.0/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Luoyi Sun：Zhejiang University, Hangzhou, Zhejiang, China
- Xiao Zhou：SAI, Shanghai Jiao Tong University, Shanghai, China
- Zeqian Li：SAI, Shanghai Jiao Tong University, Shanghai, China
- Ya Zhang：SAI, Shanghai Jiao Tong University, Shanghai, China
- Yanfeng Wang：SAI, Shanghai Jiao Tong University, Shanghai, China
- Weidi Xie：SAI, Shanghai Jiao Tong University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 给定音频流与自由文本查询，音频时间定位要求先判断事件是否存在，再输出全部匹配区间。现有大音频语言模型多在剪辑级弱标注上训练，将声学事件与全段时长关联，缺乏精确边界监督。已有评测目标窗占全长比例偏高，在 AudioGrounding 上为 26%，在 Clotho-Moment 上为 33%，在 UnAV-100 subset 上为 28%，且多为被静音隔开的清晰长事件，搜索空间小。真实场景是短瞬态事件嵌入连续背景噪声的针尖麦堆问题，模型需在丰富竞争声中捡出微弱线索，现有路线在时间分辨率与存在性验证上均不足。

**核心思路与方法架构：** 与骨干 Qwen2-Audio 与 Audio Flamingo 3 相比，实质增量是固定粒度时间戳交错加正负查询配对训练，音频编码器全程冻结，语言模型以 LoRA 微调，秩为 8，缩放为 16。构造上在每秒音频特征前插入文本时间戳，形成交错序列后拼接语言指令与查询，送入大语言模型自回归生成。Qwen2-Audio 每次前向至多处理 30 秒，长录音切为连续 30 秒段独立编码再按时序拼接为统一序列。推理分两阶段串行，先以存在指令输出是或否，为是时再以定位指令输出时间窗。训练仅对目标词元最小化负对数似然，每个样本配正查询与不在本剪辑标注且与正查询无词汇重叠的负查询，时间戳统一保留两位小数。训练数据共 77.6k 样本，含新合成 10k 与既有数据 67.6k，均取自官方训练划分。

**关键实验与核心代价：** 在 SpotSound-Bench 上，SpotSound-A 的平均交并比（mean Intersection over Union，mIoU，越高越好 ↑）为 57.9，高于同列 WTATG 的 38.4。在 Clotho-Moment 上，SpotSound-A 的 mIoU 为 85.6，高于同列 AM-DETR 的 80.9。在 AudioGrounding 上，SpotSound-A 的 mIoU 为 70.3，高于同列 TimeAudio 的 67.4。在 Clotho-Moment 存在性判断上，SpotSound-A 正样本为 85.4，高于同列 Audio Flamingo 3 的 65.6，负样本为 88.1，高于同列 Audio Flamingo 3 的 70.3。时间戳交错是主导收益，Qwen2-Audio 解除 30 秒限制后 Clotho-Moment mIoU 为 68.5，加入交错后为 85.4。最显著代价是粒度加密增加时延，0.2 秒粒度每样本推理为 1.4 秒，长于 1 秒粒度的 1.0 秒。

**适用边界与深读导览：** 结论在目标窗占全长低于 10%、平均 3.9 秒嵌于 54.2 秒长音频的密集背景条件下成立，平均时域密度为 7.2%。多实例重复出现时自回归解码可能提前终止而漏检次要窗口，极短事件边界微差会不成比例拉低 mIoU，粗粒度真值合并静音间隔时高分辨率预测反而被罚。项目页声称发布代码、模型与基准，可对照复现定位与存在性判断行为。深读可紧扣时间戳粒度与负查询无重叠采样如何抑制无证据时间窗，以及分段编码拼接对长程连续性的折损。

## 🔗 开源与复现资源

- 代码相关资源：<https://loiesun.github.io/spotsound/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 短事件藏进长背景为何现有模型定不准

#### 任务界定与两阶段判定

大音频语言模型在整体理解上已能生成标题与摘要，但在安防监听与媒体取证等场景中仅回答出现过何种声音远远不够还须回答发生在何时与持续多久。时间定位要求输入连续音频流与自由文本查询，输出全部语义匹配的时间区间。查询可以是固定标签也可以是自然语言描述，输出必须是可执行的起止时刻而非模糊的相关分数。

原文把任务形式化为两阶段判定。记音频流为 \(A\)，类型为单通道波形采样序列，记查询为 \(Q\)，类型为文本标记序列。第一阶段回答存在性 \(B\)，取值为是或否。第二阶段在存在时回答区间集合 \(W\)，其中每个元素由开始时刻与结束时刻构成，均为浮点秒数，分别表示第 \(k\) 个匹配片段的起止，结果直接驱动后续呈现或剪辑。先核验再定位的拆分避免对不存在事件直接输出窗口从而抑制幻觉时间戳。

#### 旧基准局限与新基准设计

现有方法的瓶颈来自两端。在训练端多数模型只见片段级标注，模型易把声学事件与整段时长绑定而学不到精确边界。在评测端旧基准目标占比过高，平均覆盖在 AudioGrounding 上为 26%，在 Clotho-Moment 上为 33%，在 UnAV-100 子集上为 28%，搜索空间小而背景干净。从规模看 AudioGrounding 仅有 70 个片段与 100 个查询，平均时长为 10 s 而平均窗口为 2.6 s，Clotho-Moment 则有 6,649 个片段与 6,649 个查询，平均时长为 60 s 而平均窗口为 19.6 s，UnAV-100 子集有 492 个片段与 997 个查询，平均时长为 42.4 s 而平均窗口为 14.6 s，前三者查询多为描述性语句。

为此原文提出针尖干草堆式评测 SpotSound-Bench。该基准包含 400 个片段与 400 个查询，平均时长为 54.2 s，平均窗口仅为 3.9 s，时间密度为 7.2%，目标不足片段的 10%。该基准面向 100 类声音本体在开放网络音频中检索长录音并标注短窗口，查询为标签形式，背景竞争丰富。评价采用平均交并比与不同交并比阈值下的首位召回率，方向均为越高越好。其中平均交并比为按样本求均值，首位召回率为满足阈值的样本占比，而非按类别宏平均这决定了长尾类别不会被单独加权。

### 双骨干编码与两阶段判定加定位流程

#### 编码器与语言基座分工

骨干沿用两条主流大音频语言模型路线。一路以 Qwen2-Audio 为基座，语言侧为 Qwen2-7B，另一路以 Audio Flamingo 3 为基座，语言侧为 Qwen2.5-7B。两路音频编码器均初始化为 Whisper-large-v3 这种复用使声学表征起点一致，后续差异主要来自语言侧与时间标记策略而非编码器本身。该复用设计使同一时间交错方法可在不同基座上验证时间定位能力。

信号规格在原文中交代完整。原始音频先重采样至 16 kHz，再转为 128 通道梅尔频谱，窗长为 25 ms，跳长为 10 ms。频谱经编码器编码为音频标记，编码器内含步长为 2 的池化，压缩后每个输出时刻对应约 40 ms 原始音频。Qwen2-Audio 单次前向至多处理 30 s 更长录音按 30 s 切段独立编码再按时间顺序拼接为统一序列从而保留长音频的语义连续性。

#### 时间戳交错与两段执行

时间对齐靠文本时间戳与音频标记交错实现。对每个时间索引设置文本标记，其文字形如时间戳加秒数，并紧贴在对应音频帧特征之前，粒度固定为 1 s。交错序列可记为时间戳标记与音频标记交替排列，末尾再拼接指令与查询，分别经分词器与编码器得到向量后送入大语言模型。模型输出存在性判断或起止边界，实质是读出已插入的时间戳而非解码稠密位置编码因此边界精度直接依赖时间戳密度与语言侧的读取能力。

取 1 s 输入走完全程。1 s 对应 16,000 个采样点按 10 ms 跳长约得 100 帧梅尔频谱，经压缩后约剩 25 个音频标记。若时间戳粒度为 1 s 则该秒仅插入 1 个文本时间戳标记，序列形如时间戳加音频标记再拼接指令与查询。原文未披露每标记通道维度与投影层宽度因此此处只追踪帧率与拼接位置，不虚构维度数值。

推理执行分两步而非一次输出边界。模型先回答存在性指令 \(I_{E}\)，输出为是或否只有回答为是时才继续回答定位指令 \(I_{G}\)，输出形如从某秒到某秒的起止表述。这与训练时的方向不同，训练时目标前文均给定只需预测下一标记，推理时则须自回归逐标记生成并用正则表达式抽取数值再组装为窗口。两段提示使不存在事件在第一步即被拦截，减少第二步的幻觉时间戳。

训练目标与推理方向分工不同。每个训练实例可视为音频、指令、查询与目标输出组成的一组样本其中查询分为描述存在的肯定查询与描述缺席的否定查询，目标对应存在性回答或起止边界。优化时仅对目标标记计算负对数似然前文交错序列只作条件而不产生损失这使模型学会先核验声学证据再输出边界。否定查询迫使模型在无证据时回答否从而在源头抑制幻觉时间戳。

粒度选择体现精度与开销的权衡。原文比较 0.2 s、1 s 与 2 s 共 3 种交错密度较细粒度增加文本时间戳数量并延长自回归序列因而推理耗时上升较粗粒度则可能错过短事件边界。最终全文统一采用 1 s 既保留秒级读取精度又避免序列过长。这一设定与两路基座共用使后续消融能单独考察时间戳交错本身的增益。

### 交错时间戳与正负四元组如何给出边界

#### 时间戳交错与编码主干

主干采用 Qwen2-Audio 与 Audio Flamingo 3 两者均以 Whisper-large-v3 为音频编码器。原始音频重采样至 16 kHz 后转为 128 通道梅尔谱，窗长为 25 ms 而跳长为 10 ms，编码器内含步长为 2 的池化层每个输出时刻对应原音频约 40 ms。语言侧 Qwen2-Audio 使用 Qwen2-7B 而 Audio Flamingo 3 使用更新的 Qwen2.5-7B。Qwen2-Audio 单次至多处理 30 s 音频长录音按连续 30 s 分段独立编码再按时序拼接从而保留完整语义连续性。

时间戳交错是实质增量。原文对每个整数秒时刻 \(t_{i}\) 构造文本标记，内容为时间戳加秒数字符串并紧贴在对应音频帧特征之前。完整提示序列为 \(S\)，由交替的时间戳标记与音频标记加指令 \(I\) 与查询 \(Q\) 组成其中时间戳与查询均经分词器得到序号，序号总量 \(n\) 取音频时长秒数，粒度固定为 1 s。模型靠读出已插入的时间戳而非解码稠密位置编码，输出为是或否或从某秒到某秒的区间文本。

#### 判别式四元组与合成配比

这种设计的直觉是把融合问题转为检索问题。传统做法把位置信息压入连续向量再让语言模型隐式解码边界，易受长背景干扰。交错后每个音频片段都有显式文本锚点，语言模型可利用原有的检索能力对照查询语义逐段核验声学证据，对开放词表查询更友好。为抑制对不存在事件的幻觉，原文把每个样本重组为四元组。同一段音频配一个正查询与对应真值区间再从全局查询池中采样一个负查询。

负查询须满足两条约束，一是不出现在该片段标注中二是不与正查询有词汇重叠以减少偶然命中。每段音频对应两类问题，存在性问题只答是或否，定位问题只在存在时给出区间。合成数据补足长尾与长时，原文从 AudioSet 强标注子集与 VGGSound 各取 5,000 段前景，经 DeepSeek-v3 与 Qwen2-Audio 生成 10 词至 15 词描述。前景经裁剪后随机放入 40 s 至 60 s 的 Walking Tours 背景中，起始点均匀采样，插入点即为真值起点，终点为起点加前景时长。

增益按前景抖动正负 5 dB，背景相对前景固定为负 10 dB 上下浮动 5 dB 形成多信噪比条件。前景裁剪分两种策略，AudioSet 强标注合并全部事件的最早开始至最晚结束并丢弃外部音频，VGGSound 按能量去除低于均值 20 dB 的首尾静默并保留连续段。两类各抽 100 条人工核验，准确率均高于 95%，从而保证描述与音频对应可靠。

### 冻结编码器与低秩适配的单轮似然优化

#### 自回归目标与参数冻结

训练目标为仅对目标标记的自回归负对数似然。记目标长度为 \(N_{y}\)，第 \(i\) 个目标标记为 \(y_{i}\)，前文为 \(y_{\lt i}\)，提示为 \(S\)，参数为 \(\theta\)，损失对目标序列求和取负。当指令为存在性指令时目标 \(Y\) 为 \(B\)，当指令为定位指令时目标 \(Y\) 为 \(W\)。该目标只惩罚存在性与边界文本的生成误差不重构音频本身，梯度主要流向语言侧。若目标过短则监督集中于少数标记下游直接影响可执行时间戳的准确性。

参数冻结边界清晰。音频编码器在全程冻结，语言模型以低秩适配微调，秩为 8 而缩放为 16。优化器为 AdamW，学习率为 \(1\times 10^{-4}\)，训练 1 轮前 1,000 步线性预热。这种设置保留声学表征稳定性只让语言侧学会读时间戳与核验证据避免长音频微调破坏编码器。秩增大并未带来一致增益，说明小秩已足以承载时间读取能力。

#### 语料构成与推理执行

语料共 77,600 个样本由 10,000 个合成样本与 67,600 个现有样本构成。现有部分含 AudioGrounding 的 3,770 个片段与 8,935 个查询，Clotho-Moment 的 32,694 个片段与 32,694 个查询，UnAV-100 的 5,686 个片段与 9,115 个查询以及强标注集的 5,000 个片段与 16,896 个查询，合成部分为 10,000 个片段与 10,000 个查询。时间戳统一保留 2 位小数，查询保留原始标签或描述。全部数据取自官方训练划分保持原有切分不变。

每个样本被组织为音频、正向查询、真值时间戳与负向查询的四元组，负向查询取自全局查询池且不出现在当前片段标注中并与正向查询无词汇重叠从而迫使模型先核验证据再输出边界。合成数据的生成过程进一步支撑长音频监督。前景取自强标注集与 VGGSound 各 5,000 段，强标注段按最早起点到最晚终点合并保留连续段，VGGSound 段按能量去除首尾静音具体为切除低于平均功率 20 dB 的部分。

背景取自步行游览录音的 40 s 至 60 s 片段，前景随机放入背景，起点均匀采样，前景相对标称电平浮动 ± 5 dB，背景相对前景为 −10 ± 5 dB。描述由大语言模型生成并经人工抽查每类抽 100 条对应准确率在 95% 以上。部署时无额外融合模块长音频仍按 30 s 分段编码拼接，时间戳按 1 s 插入，语言模型自回归输出。原文附录以 100 个 SpotSound-Bench 样本实测单样本推理在 1 s 粒度为 1.0 s 在 0.2 s 粒度为 1.4 s 在 2 s 粒度为 1.0 s 加载约 7.5 s 至 7.6 s 未披露吞吐与显存占用选型时应按 1 s 基线实测后再权衡精度与延迟。

### 覆盖密度存在判断与联合评分的跨基准对比

评测强调公平与双重能力。所有模型在同一官方划分上测试先用正则表达式从自由文本抽取数值再组装为窗口。指标为平均交并比与阈值为 0.3 与 0.5 的首位召回率方向均为越高越好。存在性用准确率衡量两阶段联合用 F1 衡量其中真阳性要求先判为存在且交并比大于 0.3 等于 0.3 时按原文归为假阳性不可计入命中。

#### 基准时长与窗口覆盖难度

下表先看四个基准的规模与难度差异它是理解后续增益的前提表中片段数为音频条数查询数为文本条数时长为平均时长窗口为平均目标长查询类型中描述表示自然语言标签表示固定事件名。

| Models | A_num | Q_num | DUR. | W_len | Q_type |
| --- | --- | --- | --- | --- | --- |
| AudioGrounding | 70 | 100 | 10s | 2.6s | Cap. |
| Clotho-Moment | 6,649 | 6,649 | 60s | 19.6s | Cap. |
| UnAV-100 subset | 492 | 997 | 42.4s | 14.6s | Cap. |
| SpotSound-Bench | 400 | 400 | 54.2s | 3.9s | Label |

表中可见 AudioGrounding 仅 70 个片段与 100 个查询平均 10 s 窗口 2.6 s 而 SpotSound-Bench 有 400 个片段与 400 个查询平均 54.2 s 窗口仅 3.9 s 密度 7.2% 远低于旧基准的 26% 至 33%。Clotho-Moment 虽长达 60 s 但窗口达 19.6 s 搜索难度仍低 UnAV-100 子集平均 42.4 s 窗口 14.6 s 可作长时对照。

下表为原文完整 Table 3 的精简子集仅保留非语言模型与专有模型行的平均交并比列用于说明旧方法在不同时长分布上的起伏列为模型名与四基准平均交并比方向越高越好原文完整 Table 3（本精简表未列出）其余开源模型行未在此展示。

| Models | mIoU | mIoU | mIoU | mIoU |
| --- | --- | --- | --- | --- |
| WTATG [48] | 9.1 | 38.4 | 38.4 | 51.4 |
| AM-DETR [34] | 80.9 | 42.8 | 19.5 | 30.2 |

同表同列可见在 Clotho-Moment 平均交并比上 AM-DETR 为 80.9 高于 WTATG 的 9.1 而在 SpotSound-Bench 上 WTATG 为 38.4 高于 AM-DETR 的 19.5 在 AudioGrounding 上 WTATG 为 51.4 高于 AM-DETR 的 30.2 说明任务专用模型随分布起伏明显难以兼顾长短窗。

为直观感受针尖干草堆的含义请先看时长与窗长直方图左为片段时长分布右为目标窗口分布横轴单位均为秒纵轴为数量这决定了模型必须在长背景中找短事件。

[![原论文 Figure S2：Duration and window length distributions for SpotSound-Bench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2bb2418f2c59/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2bb2418f2c59/figure-4.png)

*论文图 4：评测集时长集中于 60 秒附近窗口集中于 10 秒以内（原论文 Figure S2）。*

左子图时长分布在 60 s 附近形成超过 200 个的高峰其余时长多在 10 个至 35 个之间右子图窗口分布在 0 s 至 5 s 内快速衰减 0 s 至 1 s 超过 120 个 1 s 至 2 s 接近 119 个 10 s 以上仅剩个位数。这种全局长而局部短的偏斜正是旧基准缺少的它要求模型兼具长程上下文建模与细粒度边界分辨率而非依赖位置先验。

#### 存在判断抑制幻觉

存在性判断是幻觉试金石下表在 Clotho-Moment 与 AudioGrounding 上报告正查询与负查询准确率单位为 % 正为存在事件负为不存在事件斜线表示模型无法给出存在性判定而直接输出时间段。

| Models | Clotho-Moment Pos. | Neg. | AudioGrounding Pos. | Neg. |
| --- | --- | --- | --- | --- |
| Kimi-Audio | 54.8 | 65.2 | 54.5 | 60.7 |
| TimeAudio | / | / | / | / |
| Qwen2-Audio | 72.2 | 43.1 | 57.6 | 55.1 |
| SpotSound-Q | 87.6 | 85.8 | 93.2 | 80.7 |
| Audio Flamingo 3 | 65.6 | 70.3 | 89.1 | 76.0 |
| SpotSound-A | 85.4 | 88.1 | 93.4 | 87.9 |

同表同列对比可见 Qwen2-Audio 在 Clotho-Moment 正为 72.2 负仅 43.1 偏向漏判不存在 Audio Flamingo 3 正为 65.6 负为 70.3 相对均衡而 SpotSound-Q 正为 87.6 负为 85.8 SpotSound-A 正为 85.4 负为 88.1 在 AudioGrounding 上 SpotSound-Q 正为 93.2 负为 80.7 SpotSound-A 正为 93.4 负为 87.9 均高于基座。TimeAudio 在四格均为斜线说明其倾向于无论是否存在都输出时间段这正是四元组要纠正的模式。

为建立存在与定位的整体印象请先看总览图上部为两类提问示例下部为四基准雷达对比蓝色代表 SpotSound 红色代表此前最优模型报告指标为平均交并比与阈值 0.5 的首位召回率。

[![原论文 Figure 1：Qualitative examples and performance comparison.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2bb2418f2c59/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2bb2418f2c59/figure-1.png)

*论文图 1：存在与定位示例及四基准雷达对比蓝色包围红色（原论文 Figure 1）。*

子图 a 中查询为狗吠模型先答 Yes 再给出从 1.0 s 至 1.9 s 与从 4.3 s 至 5.0 s 两段窗口子图 b 中查询为男性歌唱模型答 No 表明能拒绝不存在事件子图 c 雷达中蓝色多边形在四个基准上均包围红色多边形说明在平均交并比与 R1@.5 上同时外扩但雷达字号较小此处不读具体数值具体数值以后续表格为准。

#### 两阶段联合评分

联合评分把两阶段串起下表报告 F1 分数单位为 % 列为 Clotho-Moment UnAV-100 子集 SpotSound-Bench 与 AudioGrounding 真阳性须同时满足判为存在且交并比大于 0.3 否则按假阳性或假阴性计。

| Models | Clotho. | UnAV. | Spot. | Audio. |
| --- | --- | --- | --- | --- |
| Kimi-Audio | 0.5 | 4.2 | 1.6 | 3.4 |
| TimeAudio | / | / | / | / |
| Qwen2-Audio | 5.4 | 11.1 | 3.4 | 41.6 |
| SpotSound-Q | 92.0 | 89.7 | 72.4 | 81.6 |
| Audio Flamingo 3 | 30.4 | 42.4 | 21.2 | 69.2 |
| SpotSound-A | 91.4 | 84.9 | 82.9 | 85.6 |

同表同列可见 Qwen2-Audio 仅在 AudioGrounding 上得 41.6 其余三列为 5.4 11.1 3.4 Audio Flamingo 3 为 30.4 42.4 21.2 69.2 而 SpotSound-Q 为 92.0 89.7 72.4 81.6 SpotSound-A 为 91.4 84.9 82.9 85.6。TimeAudio 四列均为斜线因其跳过存在性判定无法进入联合流程。SpotSound-Q 在 Clotho-Moment 上略高于 SpotSound-A 而 SpotSound-A 在 SpotSound-Bench 上反超说明不同基座对短窗与长窗各有偏好但均远超原始基座。

为看清定位与幻觉的失败形态请看多模型对照图上为 SpotSound-Bench 的班卓琴定位下为 Clotho-Moment 的不存在事件判定每行标注真值与各模型输出便于逐项核对边界与存在性。

[![原论文 Figure 3：Qualitative comparison with other large audio-language models.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2bb2418f2c59/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2bb2418f2c59/figure-2.png)

*论文图 2：班卓琴定位与储物柜门不存在判断的多模型对照（原论文 Figure 3）。*

子图 a 真值为从 27.0 s 至 35.4 s SpotSound-A 给出从 27.0 s 至 34.7 s【教学例子】按原文算一步真值长 8.4 s 预测长 7.7 s 交集为 7.7 s 并集为 8.4 s 比值为 91.7% 即原文所述精度而 Kimi-Audio 给出 0.0 至 12.4 TimeAudio 给出 0.1 至 27.2 均偏向从零开始的坍缩。子图 b 真值为 No 时 SpotSound-A 与 Audio Flamingo 3 均答 No 而 Kimi-Audio 与 Qwen2-Audio 误答 Yes TimeAudio 则输出与查询无关的鸟鸣与街噪描述再次暴露其跳过存在性判定的缺陷。

### 时间戳时长解限与超参配比的增益分解

消融按每次只变一个因素的思路逐项松绑。先在基座上做标准微调再解除 30 s 限制最后加入交错时间戳每步增量可归因。评价仍用平均交并比方向越高越好时间单位均为秒超参为无量纲数值。

#### 解锁时长与交错标记的贡献

下表报告四基准平均交并比单位为 % 列为 Clotho-Moment UnAV-100 子集 SpotSound-Bench 与 AudioGrounding 其中加号行表示在基座上追加的改动时间戳行即对应 SpotSound 完整策略。

| Models | Clotho. | UnAV. | Spot. | Audio. |
| --- | --- | --- | --- | --- |
| Qwen2-Audio | 5.7 | 9.7 | 4.4 | 37.0 |
| (+) FT | 59.2 | 50.7 | 23.8 | 62.5 |
| (+) unlock | 68.5 | 59.7 | 34.4 | 63.1 |
| (+) timestamps | 85.4 | 72.4 | 49.9 | 67.8 |
| Audio Flamingo 3 | 22.6 | 25.0 | 7.6 | 47.5 |
| (+) FT | 82.8 | 52.7 | 37.4 | 60.3 |
| (+) timestamps | 85.6 | 69.8 | 57.9 | 70.3 |

同表同列可见 Qwen2-Audio 基线为 5.7 9.7 4.4 37.0 标准微调后升至 59.2 50.7 23.8 62.5 解除 30 s 限制后为 68.5 59.7 34.4 63.1 加入时间戳后达 85.4 72.4 49.9 67.8。Audio Flamingo 3 基线为 22.6 25.0 7.6 47.5 标准微调后为 82.8 52.7 37.4 60.3 加入时间戳后为 85.6 69.8 57.9 70.3。可见解限只带来约 0.6 至 10.6 个百分点的提升而时间戳带来约 4.7 至 20.5 个百分点的跃升是关键分辨率来源。

#### 粒度数据配比与适配量级

下表基于 SpotSound-A 报告不同粒度数据配比与适配量级的平均交并比加粗行为原文实验设置粒度以秒为单位秩与缩放为无量纲超参空行仅为分组分隔。

| Settings | Clotho. | UnAV. | Spot. | Audio. |
| --- | --- | --- | --- | --- |
| Granularity of Timestamps |  |  |  |  |
| 0.2s | 85.8 | 69.7 | 57.2 | 72.7 |
| 1s | 85.6 | 69.8 | 57.9 | 70.3 |
| 2s | 87.2 | 69.6 | 56.5 | 69.7 |
| Quantity of ASSL and Synthetic Data |  |  |  |  |
| 5k&10k | 85.6 | 69.8 | 57.9 | 70.3 |
| 10k&10k | 84.7 | 72.3 | 57.4 | 71.7 |
| 10k&20k | 87.0 | 68.9 | 56.9 | 70.0 |
| Trainable Parameters Size |  |  |  |  |
| 𝑟= 8, 𝛼= 16 | 85.6 | 69.8 | 57.9 | 70.3 |
| 𝑟= 16, 𝛼= 32 | 85.5 | 67.8 | 57.3 | 69.5 |
| 𝑟= 32, 𝛼= 64 | 82.6 | 60.6 | 47.3 | 64.0 |

同表同列可见粒度 0.2 s 在 AudioGrounding 上为 72.7 高于 1 s 的 70.3 与 2 s 的 69.7 但在 Clotho-Moment 上 2 s 为 87.2 高于 1 s 的 85.6 与 0.2 s 的 85.8 说明短片段受益于细粒度长基准受益于粗粒度原文折中选 1 s。数据配比 5k 与 10k 在四列为 85.6 69.8 57.9 70.3 加大任一侧未稳定超越秩 8 缩放 16 为最优秩增至 32 时 SpotSound-Bench 从 57.9 跌至 47.3 出现过拟合。

#### 不同粒度下的实测耗时

下表完整呈现原文附录延迟实测的加载与单样本推理耗时单位均为秒基于 100 个 SpotSound-Bench 样本的均值行为用于核对不同时间戳粒度的时间开销表中行为不同粒度设置列为加载与单样本推理。

|  | Load Model | Inference (1 Sample) |
| --- | --- | --- |
| SpotSound-A | 7.6s | 1.0s |
| SpotSound-A - 0.2s | 7.5s | 1.4s |
| SpotSound-A - 2s | 7.6s | 1.0s |

同表同行可见 SpotSound-A 在 1 s 粒度下加载为 7.6 s 单样本推理为 1.0 s 在 0.2 s 粒度下加载为 7.5 s 推理升至 1.4 s 在 2 s 粒度下加载为 7.6 s 推理为 1.0 s 说明更细粒度增加文本标记量从而增大自回归耗时原文折中选 1 s 兼顾精度与效率。

### 多实例漏检标注粒度与可复现部署边界

主要失效来自多实例与边界敏感。SpotSound-Bench 要求检出同一事件的全部出现而自回归解码易在命中最显著一段后提前终止从而漏掉次要窗口。短窗下绝对误差虽小但分母小会显著拉低交并比长窗下真值本身较粗也会惩罚更精细的切分。

#### 多实例与边界误差实例

为理解边界误差的来源请看成功与失败波形对照上为摩托驾驶双窗口命中下为犬吠第二窗口漏检蓝色为真值绿色为预测红框标出漏检。

[![原论文 Figure S3：Success and failure cases from SpotSound-Bench.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2bb2418f2c59/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/2bb2418f2c59/figure-5.png)

*论文图 5：摩托驾驶双窗口命中与犬吠第二窗口漏检对照（原论文 Figure S3）。*

上子图查询为驾驶摩托真值为 [[18.9, 26.4], [50.0, 56.4]] 预测为从 18.01 s 至 26.45 s 与从 50.23 s 至 56.40 s 两段均命中。下子图查询为狗吠真值为 [[32.8, 38.3], [49.3, 50.8]] 预测仅给出从 32.73 s 至 37.62 s 漏掉第二段并标 miss。原文归因于自回归过早终止此外短窗边界差与粗标注合并静音间隙也会带来系统性扣分。

#### 可复现边界与选型建议

假设边界在于标注粒度与场景复杂度。模型精度受训练时间戳粒度与质量约束对极短瞬态声与多声源重叠的复音场景仍是瓶颈。未来须扩大稠密细粒度长时数据并显式处理重叠与多实例检出才能走向可靠部署。

复现前提清晰。代码模型与评测集已公开训练采用冻结编码器加低秩适配提示模板与合成流程已披露但训练硬件与整批耗时原文未披露。建议按 1 s 粒度与 5,000 加 10,000 配比复现先在 SpotSound-Bench 上试听短窗定位再对照基座试听不存在事件的拒绝行为不臆测未给出的听感与网址。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原始音频重采样至 16 kHz 转为 128 通道梅尔频谱窗长 25 ms 跳长 10 ms 编码器池化步长 2 每输出约 40 ms 时间戳粒度 1 s Qwen2-Audio 单次至多 30 s 长音频分段拼接
- **训练与评测数据**：训练共 77,600 个样本含 10,000 个合成样本与 67,600 个现有样本现有含 AudioGrounding Clotho-Moment UnAV-100 与 ASSL 评测含 AudioGrounding Clotho-Moment UnAV-100 子集与 SpotSound-Bench 平均 54.2 s 窗口 3.9 s
- **算力与训练耗时**：原文未披露训练所用硬件型号数量与整批耗时仅说明音频编码器冻结而语言模型做低秩适配
- **核心超参数与配置**：优化器为 AdamW 学习率为 1e-4 训练 1 轮前 1,000 步线性预热音频编码器冻结语言模型低秩秩 8 缩放 16 时间戳粒度 1 s 配比为 5,000 个强标注加 10,000 个合成
- **推理速度与部署开销**：单样本推理 1 s 粒度为 1.0 s 0.2 s 粒度为 1.4 s 2 s 粒度为 1.0 s 加载约 7.5 s 至 7.6 s 未披露吞吐与显存占用选型须实测
- **开源产物与协议状态**：作者资源当前可用代码模型与评测集已在项目页公开并附带提示模板与合成流程说明
- **附录与补充材料要点**：所给材料见附录附录含合成类别分布时长窗长分布超参消融延迟鲁棒性与不存在事件补充评测提示模板与多基准成败案例及局限展望

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：时间戳交错是主导收益，Qwen2-Audio 解除 30 秒限制后 Clotho-Moment mIoU 为 68.5，加入交错后达 85.4 提升 16.9 个百分点。

- 核心优势：在 Clotho-Moment 存在性上 SpotSound-A 正样本 85.4、负样本 88.1 均高于 Audio Flamingo 3 的 65.6 与 70.3，有效抑制无证据时间窗幻觉。

- 核心优势：在 SpotSound-Bench 上 SpotSound-A mIoU 为 57.9 高于 WTATG 的 38.4，双阶段 F1 为 82.9 高于 Audio Flamingo 3 的 21.2，TUT mIoU 为 33.2 高于 17.2。

- 主要短板：在 UnAV-100 subset 上 SpotSound-A mIoU 为 69.8 低于同门 SpotSound-Q 的 72.4，在 DESED 上 57.8 低于 61.1，未实现全列最优。

- 主要短板：时移后 mIoU 从 57.9 变为 53.2 仍归因于声语义而非位置捷径，属作者推测而非独立因果证明，证据强度受限。

- 主要短板：训练批量大小、硬件型号与时长、调度后衰减及解码温度束宽均未说明，总参数量与可训练参数量亦未披露，复现步骤存在缺口。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
