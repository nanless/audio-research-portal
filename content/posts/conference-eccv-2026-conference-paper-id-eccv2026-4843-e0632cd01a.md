---
title: "DASH: Dynamic Audio-Driven Semantic Chunking for Efficient Omnimodal Token Compression"
date: 2026-11-29
draft: false
description: "针对全模态长序列固定窗口压缩打碎语义转折的问题，DASH 以音频余弦突变为锚点做动态分块与三信号融合，在 25% 保留下追平既有方法 35% 的精度并实现 3.5 倍以上预填充加速，代价是依赖时间共配柔性先验与特定基座验证。"
tags: ["模型压缩", "高效推理", "音视频", "音视频问答"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音频边界如何引导全模态词元压缩保持叙事连续"
paper_digest_original_title: "DASH: Dynamic Audio-Driven Semantic Chunking for Efficient Omnimodal Token Compression"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4843"
paper_digest_workbench_source_sha256: "5ecc4b11c8a4a0ffff1f90de838c1161f2de0593fd1de54df5c98e7591d4cc3c"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4843"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7683.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频问答"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对全模态长序列固定窗口压缩打碎语义转折的问题，DASH 以音频余弦突变为锚点做动态分块与三信号融合，在 25% 保留下追平既有方法 35% 的精度并实现 3.5 倍以上预填充加速，代价是依赖时间共配柔性先验与特定基座验证。"
paper_digest_reader_sections: [{"heading":"固定窗口压缩为何在音视频长序列上丢失叙事连续性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"DASH 如何把音频边界转化为跨模态压缩结构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三信号融合如何挽救注意力稀疏丢弃的过渡词元","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频保留率如何逐段调节视频压缩与边界邻域保护","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"25% 保留为何能达到既有方法 35% 的精度与更低开销","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"动态分块与三信号各自贡献多少与边界权重是否敏感","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结构先验在何种条件下成立与复现选型应注意什么","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Shanghai Jiao Tong University, Shanghai, China","Tongji University, Shanghai, China"],"name":"Bingzhou Li"},{"affiliations":["Shanghai Jiao Tong University, Shanghai, China"],"name":"Tao Huang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"e3ad114ff6bdd3717c062d68db16a1d9b5beacfbbc3e48a6ba94878c5f942e0d","url":"/audio-research-portal/client/papers/2026-11-29/conference-e0632cd01a9f3d8be944408e/citation.bib"},"citation.json":{"sha256":"ba7f7e2e1e72fd794e099afcb3446a31083ce61103a576ea568327badeb5446d","url":"/audio-research-portal/client/papers/2026-11-29/conference-e0632cd01a9f3d8be944408e/citation.json"},"citation.ris":{"sha256":"17f78f6ac61550c21d6bca5d0b0e770f03ecd3ae77ec23e1d6b427dfca3f7b62","url":"/audio-research-portal/client/papers/2026-11-29/conference-e0632cd01a9f3d8be944408e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"fd9919bf317b2666f2abe83493c772f161e6ce2dace20e5f0998b8dd83e492bc","url":"/audio-research-portal/client/papers/2026-11-29/conference-e0632cd01a9f3d8be944408e/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4843"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4843"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7683.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8e9a1f514d53e8a20a651bbdd2848757acb941028f57b21e74364ce982a05009"
paper_digest_api_reader_plan_sha256: "695f1a6a60cf5679912b9eff875c397ab74083afc799908cc6c38a935b61fcb6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1c386fb0b20746cffb7e48605676d02d5f73209fe0f7b70509a9fb39600b55b8"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7800eed0b20998b4d1aacfb3fa2d7418cf65f2f5eda2ec05e8d11d74d76c6179"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e72f7be1b2e0e81d5dc990e4ec3dc62e275b1dc06dd7e3a426e08ef98e3eff75"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "67746830e05bd3ae5e08424d2069236d3217c08d02a56acf17dfa2c470eb02e0"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.compression","label":"模型压缩"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.av-question-answering","label":"音视频问答"}]
paper_digest_primary_method: "模型压缩"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 音频边界如何引导全模态词元压缩保持叙事连续

> 英文题目：*DASH: Dynamic Audio-Driven Semantic Chunking for Efficient Omnimodal Token Compression*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4843`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4843) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7683.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 7.6/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Bingzhou Li：Shanghai Jiao Tong University, Shanghai, China；Tongji University, Shanghai, China
- Tao Huang：Shanghai Jiao Tong University, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 全模态大语言模型（Omnimodal large language models，OmniLLMs）需联合处理音频流与视频流并输出文本回答，单个视频片段可产生数万个多模态词元，自注意力二次复杂度使推理受显存与时延约束。现有压缩多在固定窗口内按注意力分数剪枝或合并词元，把序列视为平坦均匀结构。音频与视频语义密度沿时间高度不均，语音停顿、话题切换与说话人转换常对应场景或动作变化，固定切分会割裂连贯语义单元并在激进剪枝下丢弃过渡关键词元。音频嵌入在语义转折处分布变化更尖锐，时间配准下可为视频提供结构先验，但既有方法未利用该分段组织。

**核心思路与方法架构：** 与最接近的 OmniZip 相比，DASH 保留编码器后免训练即插压缩与交错时空剪枝思路，增量在于以音频语义边界替代固定分组并以三信号融合替代单一注意力选择。单条样本经音频编码器与视觉编码器得到音频序列与视频序列，视频词元数为帧数与每帧词元数之积，论文以每时间窗 50 个音频词元与 288 个视频词元组织输入。相邻音频嵌入余弦相似度下降被视为语义不连续，阈值 0.4 与最小块 30 个词元约 1 秒音频共同决定边界，得到变长音频块。边界按词元数比例映射至视频索引并经强度优先贪心精修，保证各段不小于 2 帧对应词元，形成软时间配准先验。每段内边界概率、代表性差异与注意力显著性按 0.4、0.3 与 0.3 加权融合后取 Top-K 保留，视频保留率随音频保留率自适应调整并对边界邻域适度保护。全部模块无可学习参数，编码器与大语言模型冻结，仅在推理期使用完整输入，直接针对位置规则割裂语义的问题。

**关键实验与核心代价：** 在 AVUT 上使用 Qwen2.5-Omni 7B 模型评估，AVUT 平均精度指标下 DASH 在 25 % 保留时为 60.9 %，高于 OmniZip 在 35 % 保留时的 60.6 %，对应计算量比例分别为 20 % 与 29 %。同一模型在 VideoMME 上 DASH 在 25 % 保留时为 66.0 %，与全词元基线 66.0 % 持平，DASH 在 35 % 保留时为 66.7 %，高于 OmniZip 的 66.0 %。在 WorldSense 上 7B 模型平均精度下 DASH 在 25 % 保留时为 44.9 %，高于 OmniZip 在 35 % 保留时的 44.7 %，对应计算量分别为 14.9T 与 21.4T。效率测量显示 7B 模型预填充加速为 3.5 倍且端到端加速为 1.7 倍，3B 模型分别为 3.8 倍与 1.4 倍，边界检测与评分开销小于 40 ms。消融显示 3B 模型 WorldSense 上静态分组加三信号融合与动态分块加注意力选择均为 44.4 %，高于 OmniZip 在 35 % 保留时的 44.1 %，完整 DASH 为 44.6 %，边界权重在 0.3 至 0.5 内稳定并在 0.4 处取峰值。评估均为问答精度与计算量，未涉及人工主观评测。

**适用边界与深读导览：** 结论成立前提为 Qwen2.5-Omni 3B 与 7B 模型、AVUT、VideoMME 与 WorldSense 三个音视频问答基准及音频与视频时间配准假设，投影边界为软先验而非硬视觉切分，极短序列回退至纯注意力选择。未覆盖其他全模态模型族、非问答任务、强噪声或音画弱配准场景的失效模式，论文未提供音频试听页与部署成本之外的感知评估。需深究余弦边界公式与最小块约束可查方法章节动态分块部分，需核对跨模态映射与三信号融合权重可查视频分割与词元评分部分，需复核主表与消融权衡可查实验章节对应表格与曲线。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/laychou666/DASH> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 固定窗口压缩为何在音视频长序列上丢失叙事连续性

全模态大语言模型需同时处理音频与视频流，单个视频片段可产生数万个多模态词元，自注意力二次复杂度使推理迅速进入显存与延迟受限区间。词元压缩在进入大语言模型前剪除或合并冗余词元，成为免重训降低序列长度的实用手段。DASH 正为此而设，目标是在更低保留比例下维持问答精度。理解长序列成本与压缩动机，是理解后文为何强调语义结构而非位置规律的起点，后文将沿输入输出定义、动态分块、三信号打分与跨模态压缩的顺序展开。

已有主流路线把多模态词元看作扁平均匀序列，在固定窗口内按注意力分数做剪枝。OmniZip 把视频按 4 帧一组划分，把音频按 50 个词元一组划分，FastV 监视大语言模型某一层注意力并在预填充阶段剪枝，DyCoke 分两阶段处理时间与空间冗余，随机剪枝作为对照。这些做法优化局部冗余，却用位置规律代替内容节奏，对信息密集与稀疏片段一视同仁，在激进压缩下容易打碎语义转折。这种位置均匀假设忽视分段语义密度差异，为后文动态变长块留下改进空间。

音视频信号的语义密度高度不均匀，语音中的停顿、话题切换与说话人变化，常为场景切换与动作变化提供可用线索。这些过渡在嵌入空间中对应分布突变，应作为不可拆分的原子语义单元保留。然而纯注意力分布极端稀疏，重要性集中于少数词元，大量过渡锚点因未被注意力照亮而被丢弃。当保留比例降至 25% 附近，叙事连续性与跨模态一致性最先受损，这正是固定窗口加单信号选择的结构性瓶颈。从容量分配视角看，压缩是在时间结构化信号上分配有限表征预算。

形式化上，音频编码器输出音频序列 \(A\)，形状为 \(N_a\) × \(D\)，视频编码器输出视频序列 \(V\)，形状为 \(N_v\) × \(D\)，其中 \(N_v\) = \(F\) × \(K\)，\(F\) 为帧数，\(K\) 为每一帧词元数，\(D\) 为嵌入维度，原文未披露具体取值。DASH 的输入是这两路已编码词元加文本输入，输出是压缩后保留词元，直接送入大语言模型推理。核心主张是音频嵌入在语义转折处余弦相似度骤降更尖锐，可作语义锚点，经时间比例映射为视频提供柔性时间先验，而不假设音视频边界严格重合。音频因此充当语义锚点，引导分段与重要性分配，而非硬性切割视觉。

### DASH 如何把音频边界转化为跨模态压缩结构

与最近基线 OmniZip 相比，DASH 保留交错时空压缩的总体思路，替换两处核心设计。一是将固定分组改为音频驱动的动态语义分块，块长随内容节奏变化，二是将纯注意力选择改为边界概率、表征独特性与注意力显著性的三信号融合，并据音频保留率逐段调节视频压缩比，对边界邻域做温和保留。整个框架无可学习参数，作为轻量插件置于模态编码器与大语言模型之间，不更新任何权重。改动虽小，但在激进压缩下决定叙事连续性能否保留。

信号规格上，每个时间窗含 50 个音频词元与 288 个视频词元，VideoMME 上最大帧数设为 768 帧，其他数据集设为 128 帧。取 1 秒音频为例，约对应 30 个音频词元，经音频编码器得到形状约 30 × \(D\) 的张量，相邻词元逐对计算余弦相似度，阈值 \(\tau_a\) 取 0.4，最小块长取 30 个词元，避免 2 至 3 个词元的噪声碎块。\(D\) 的具体数值与每一帧词元数 \(K\) 的具体数值原文未披露，此处仅追踪形状与帧率变化。该规格保证每一块可比性与可压缩性，为后文自适应压缩奠定基础。

要一次看清三段式流程，可先沿图 1 左侧自下而上追踪编码到压缩再到推理的主路径，再对照右侧 3 个虚线框理解打分、合并与视频压缩的分工。左侧绿色视觉编码器与橙色音频编码器并行向上，中间语义段切分承上启下，顶部大语言模型汇合文本输入。下段紧接原图，重点看音频边界如何经柔性时间先验投射为视频分段，以及 3 路分数如何汇入加权融合。理解星标与虚线含义后，再看数值配比如何落地。

[![原论文 Figure 1：Overview of DASH. Left: Overall DASH pipeline, where audio/video inputs are encoded, audio…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1c6522f4e4e4/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1c6522f4e4e4/figure-1.png)

*论文图 1：DASH 总览与三步细节：音频边界经柔性时间先验形成动态语义段再压缩（原论文 Figure 1）。*

像素显示左侧底部为胶片条视频输入与波形音频输入，分别经绿色视觉编码器与橙色音频编码器向上编码。橙色音频轴与视频轴之间以黑色虚线箭头标注柔性时间先验，绿色虚线切分出语义段 1 至语义段 n，蓝色 H-Net 星标框输出边界信号。右侧第一步并列边界分数、独特性分数与注意力分数 3 路，权重分别为 0.4、0.3 与 0.3，汇入蓝色加权融合框后取前 K 个。第二步以跨模态相似度选上下文锚点并合并，第三步按音频保留率与视频压缩比逐段调节，底部交错时空压缩对偶数帧做帧内密度聚类空间剪枝，对奇数帧做时间合并，剪刀图标表示丢弃，温和框表示温和边界保护。整体呈自下而上汇聚之势，虚实线区分硬编码与柔性引导。

### 三信号融合如何挽救注意力稀疏丢弃的过渡词元

第一路是边界概率，度量结构关键性。对音频序列中第 t 个词元，计算其与前一词元余弦相似度 \(sim_t\)，再经裁剪得到 0 至 1 的边界概率，越不相似取值越高，首词元恒视为边界。当相似度低于 0.4 且距上个边界至少 30 个词元时置位，形成变长块。归一化时除以全局最大值加极小量，使 1 秒样本内 30 个词元的边界峰值可比，突出停顿与话题切换处的过渡锚点。该信号权重最高，体现结构过渡在激进压缩下的优先地位。

第二路是基于概率密度的独特性，先取方差最小的一半通道，抑制高方差噪声通道，再做归一化并计算到全局中心的距离，经 0.125、0.25、0.5、1.0 与 2.0 五档带宽高斯核求和，越远离中心越独特。第三路是编码器注意力经最大值归一化。3 路按 0.4、0.3 与 0.3 加权求和，取分数最高的前 \(N_{keep}\) 个词元，\(N_{keep}\) 向下取整为 (1 − \(\rho_a\)) 与 \(N_a\) 之积，极短序列无边界信息时回退为纯注意力选择。三者互补，分别对应结构、内容与模型感知 3 个正交维度。

为理解融合为何能拉平稀疏注意力，可对照图 2 上中下三栏的纵轴含义与横轴音频词元序号 0 至 200 的对应关系。上栏蓝色稀疏峰与中栏橙色均衡分布形成反差，下栏绿蓝粉三色条带直接给出替换规模。先看导读后原图，再读后文对 631、866 与 42% 的解释，重点体会过渡词元如何被拉回保留集。绿色挽救与粉色替换数量相等，直观显示选择集的大幅更替。

[![原论文 Figure 2：Token scoring and selection comparison.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1c6522f4e4e4/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1c6522f4e4e4/figure-2.png)

*论文图 2：注意力稀疏与融合均衡的打分对比及三色选择条带的替换规模（原论文 Figure 2）。*

像素显示 (a) 栏注意力分数纵轴 0.0 至 0.6，仅在序号约 9、60、127 与 186 处出现高耸窄峰，其余近乎为零。(b) 栏融合分数纵轴 0.0 至 0.5，基座整体抬升至 0.1 至 0.2，原高峰仍可见但不再孤立。(c) 栏选择条带中绿色被融合挽救 631 个，蓝色两方共选 866 个，粉色纯注意力独有 631 个将被替换。换算可知保留集合中约 42% 来自融合挽救，这正是边界与独特性两路把过渡词元拉回保留集的直观证据。该对比为后文三信号互补增益的判断提供直观依据。

### 音频保留率如何逐段调节视频压缩与边界邻域保护

#### 时间映射与精炼分工

对于序号为 \(i\) 的音频边界 \(b_i^a\)，视频侧边界取 \(b_i^a\) 与 \(N_v\) 除以 \(N_a\) 之积再向下取整，去重排序并钳制至 0 至 \(N_v\)，首尾强制为 0 与 \(N_v\)。这一步不学习参数，也不假定音视频切割严格对齐，仅把时间共配位置作为柔性先验。压缩仍基于每一段内视觉嵌入独立计算，各段输出不回灌后续分段判定，保持段间隔离。线性缩放只依赖词元总数之比，因而可在编码器与语言模型之间即插即用，不增加训练负担。

投射边界可能产生短于 2 帧的视频段，无法支撑后续交错压缩。处理按对应音频边界强度降序贪心插入，初始集合仅含 0 与 \(N_v\)，仅当左右相邻段均不小于 \(2K\) 个词元即 2 帧时才接受。其中强度取自对应音频位置的边界概率，总词元满足 \(N_v\) 等于帧数 \(F\) 与每帧词元数 \(K\) 之积。这样最可靠的时间先验优先保留，较弱边界主动舍弃，兼顾可信度与最小可压缩长度。按强度排序而非随意丢弃，可使有限段数保留最可信的过渡提示，同时保证每段都能容纳偶奇帧配对。

#### 密度感知分配执行

段内视频压缩比随语义密度自适应调节，含义为基础压缩比加强度系数乘以 0.5 与段音频保留率之差，强度系数取 0.1，结果钳制在 0.1 至 0.95 之间。段音频保留率指该段内经三信号融合保留的音频词元占比，占比高则视频压得更轻，反之更重。每一时间窗含 50 个音频词元与 288 个视频词元的配比为映射提供稳定分母，使不同长度样本的段间比较保持一致。当段保留率恰为 0.5 时不做偏移，偏离越大调节越明显，而上下限截断避免出现过度保留或过度删除。

边界邻域帧再做温和提升，基础保留比加剩余比例乘以 0.3 再乘以边界概率，系数刻意保守，只保留过渡附近视觉上下文，最终选择仍交由视觉特征剪枝决定。偶数帧用密度峰值聚类去除空间冗余，去除局部密度高的词元，奇数帧去除与前一帧最相似的词元以去时间冗余。该交错策略要求每段至少 2 帧，与前述精炼约束衔接，避免过碎分段破坏帧对结构。温和系数意味着最多补足三成剩余缺口，既照顾切换处上下文连贯，又不推翻段内视觉剪枝的主导地位。

回到 1 秒样本，若其 30 个音频词元落入同一语义块且块内保留率高，对应视频段按同一时间比映射得到相应长度并获得较低压缩比，反之静默段则被激进压缩。以高保留段对应低压缩比、低保留段对应高压缩比、中等保留段居中的方式，预算向叙事转折倾斜而非平均摊薄。这种密度感知分配使有限保留预算优先覆盖过渡关键词元，是精度与效率兼得的关键。

### 25% 保留为何能达到既有方法 35% 的精度与更低开销

评测覆盖 AVUT、VideoMME 与 WorldSense 3 个音视频基准。AVUT 聚焦音频中心理解，含事件定位、对象匹配、文字识别匹配、信息抽取、内容计数与角色匹配 6 项任务，VideoMME 用 LMMs-Eval 评测，WorldSense 覆盖 8 个领域。基座为 Qwen2.5-Omni 7B 与 3B，在 96 GB 显存的 H20 GPU 上运行，启用 FlashAttention，用整体 FLOPs 占比保证跨方法公平，报告保留比为目标值，实际单样本保留因内容复杂度浮动，采用确定性解码与规则化多选解析。原文未报告人工听测，主观平均意见分等缺席，全部为客观问答准确率。公平性核查强调 FLOPs 占比而非单纯保留比，避免模态间计算量失衡。

主结果显示 7B 上 DASH 以 25% 保留取得 AVUT 平均 60.9%，与 OmniZip 35% 的 60.6% 相当，但 FLOPs 仅 20% 而非 29%，节省约 10 个百分点保留预算。DASH 35% 进一步达 61.5%，归一化平均 98.2%，高于 OmniZip 的 97.0%。VideoMME 上 DASH 25% 达 66.0%，追平全词元基线 66.0%。WorldSense 上 7B 的 DASH 25% 平均 44.9%，略超 OmniZip 35% 的 44.7%，而计算量 14.9T 对 21.4T 节省约 30%。效率上 7B 预填充加速 3.5 倍，3B 达 3.8 倍，端到端延迟分别为 1.7 倍与 1.4 倍，附加开销小于 40 ms。并非所有子项领先，如事件定位与文字识别匹配两项低于对照，提示结构先验并非处处占优。一致性横跨两档规模，表明增益来自结构而非特定容量。

为看清优势集中在哪个保留区间，可先看图 3 横轴保留比 15% 至 60% 与纵轴准确率 41% 至 47% 的范围，再对照 4 条线型与灰色全词元虚线 46.8% 的相对位置。蓝色 DASH 在 25% 处的标注是关键，60% 处两线交汇是例外。下段紧接原图，重点比较低保留段的落差与高保留段的收敛。标注框与虚线分别突出关键点与天花板，便于定位收益区间。

[![原论文 Figure 3：Accuracy vs. retention ratio on WorldSense (Qwen2.5-Omni-7B).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1c6522f4e4e4/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1c6522f4e4e4/figure-3.png)

*论文图 3：WorldSense 上准确率随保留比变化曲线与全词元上界的收敛趋势（原论文 Figure 3）。*

像素显示横轴为保留比，纵轴为准确率，灰色虚线为全词元 46.8% 上界。蓝色圆形 DASH 在 15% 约 43.1% 已领先，25% 达 44.9%，35% 约 45.1%，45% 约 46.0%，60% 约 46.1%。红色方形 OmniZip 在 25% 约 42.8%，35% 约 44.7%，45% 约 45.9%，60% 约 46.2% 略超蓝色。橙色菱形与灰色三角全程更低，25% 分别约 41.9% 与 41.3%。可见内容感知压缩的收益在低中保留段最显著，高保留段各方法均向天花板收敛，不能称全程全面高于。该形态说明结构先验在信息稀缺时最具价值。

### 动态分块与三信号各自贡献多少与边界权重是否敏感

#### 渐进叠加的增益拆分

消融在 Qwen2.5-Omni 3B、WorldSense、25% 保留下进行，参考线为 OmniZip 35% 的准确率。设计采用渐进叠加，先在静态分组上只加三信号融合，再用动态分块加跨模态先验但仅用注意力选择，最后为完整 DASH。下表列出渐进叠加的准确率变化，可先看前两项是否各自超越参考线，再看三者结合是否进一步提升，以检验分段与打分是否正交。该设置隔离单因素贡献，便于判断正交性。

| Configuration | Acc. (%) |
| --- | --- |
| OmniZip (35% ret.) | 44.1 |
| Static + TSF | 44.4 |
| DSC+ADVS (attn-only) | 44.4 |
| Full DASH | 44.6 |

数据显示静态加融合与动态加注意力同为 44.4%，各超参考线 0.3 个百分点，完整 DASH 达 44.6%，再涨 0.2 个百分点，呈可加性，支持分段与打分解决正交短板的判断。下表转向边界度量对照，比较随机、点积、变化率与余弦 4 种做法，重点看尺度不变性是否关键，以及随机边界能否偶然取胜。该模式验证设计原则，而非单一技巧的偶然奏效。

| Similarity Method | Acc. (%) |
| --- | --- |
| Random | 43.8 |
| Dot Product | 43.6 |
| Change Rate | 44.0 |
| Cosine | 44.6 |

该对照显示余弦度量以 44.6% 居首，变化率 44.0% 居中，随机 43.8% 与点积 43.6% 处在末位，未胜出项均未能接近完整方法的水平。点积受特征幅度起伏干扰而垫底，变化率能反映局部起伏但缺少方向归一，随机边界偶然命中过渡却无法稳定复现，余弦在抑制能量差异的同时保留方向敏感，因而更适合作为无参数边界依据并支撑后续权重分析。

#### 边界度量与权重敏感性

余弦以 44.6% 居首，变化率 44.0%、随机 43.8%、点积 43.6% 依次更低，余弦与点积差距支持尺度不变性对跨段幅度变化的重要性，随机垫底说明检测到的是真实语义过渡。为看权重敏感性，可先看图 4 横轴边界权重 0.0 至 1.0 与纵轴准确率 44.0% 至 45.2% 的范围，注意浅蓝稳定区间与红色参考虚线的位置关系，下段紧接原图。该结果呼应前文尺度不变性的物理直觉。

[![原论文 Figure 4：Sensitivity of wb on WorldSense (3B, 25% retention).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1c6522f4e4e4/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1c6522f4e4e4/figure-4.png)

*论文图 4：边界权重敏感性曲线与稳定区间及参考线的相对位置（原论文 Figure 4）。*

像素显示蓝色折线在 0.4 处峰值 44.6%，0.3 与 0.5 处分别约 44.5% 与 44.5%，构成 0.3 至 0.5 的稳定高原。0.0 处约 44.6% 仍高于参考线，0.2 处回落约 44.3%，0.6 处约 44.2%，0.8 与 1.0 处贴合参考线 44.1%。超过 0.5 后单调走低，说明过度强调边界会挤占独特性与注意力，默认 0.4、0.3 与 0.3 的配比合理。缺失的消融包括阈值、最小块长与自适应强度，原文未系统扫描。该曲线形态与前文权重配比的保守选择相互印证。

### 结构先验在何种条件下成立与复现选型应注意什么

#### 假设与外推边界

DASH 的结论依赖三项柔性假设。其一，音频边界经时间比例映射为视频先验，默认音视频时间共配可作代理，不要求边界严格重合，投影后仍以视觉嵌入做最终剪枝，并对边界邻域只做小系数温和保留。其二，最小块长约 1 秒，保证每一块至少一个韵律单元，视频段不小于 2 帧，弱边界在贪心精炼中主动舍弃。其三，极短序列无边界信息时回退为纯注意力选择，边界权重过高则因挤占其余两个信号而退化，默认配比仅在中间区间稳定。超出该区间则需重新权衡 3 个信号贡献。

未验证范围同样明确。评测仅在同一家族两档规模上完成，覆盖 3 个音视频基准，最大帧数在不同数据集上分别设限，其中视频理解基准上限为 768 帧，其余为 128 帧，未涉及其他全模态基座。报告保留比为目标值，实际单样本因内容浮动，方差与置信区间未给出，失效案例未剖析。效率在特定基准上测得，对照方法中出现显存溢出，提示不同部署条件的稳健性仍待检验。全部指标为客观准确率，无人工听测，无法直接推断主观质量。

#### 复现与选型执行

复现前提需区分三件事。代码当前可在公开仓库获取，文档完整度为部分，仅覆盖安装与推理。权重需另行获取基座模型，系统能否直接运行取决于权重、显存与加速库环境是否齐备。超参默认值、通道选择比例、多尺度带宽档数与自适应强度等细节已在正文给出，多尺度带宽取 0.125 至 2.0 共五档，复现时应锁定确定性解码与规则化解析，附录未披露额外证明与许可限制。三者缺一不可，需分别核对。

选型上，若目标是在低保留附近维持精度并换取数倍预填充加速与数十毫秒量级额外开销，动态语义分块是更稳的选择，低中保留段收益最大。原文报告边界检测与三信号评分额外开销低于 40 毫秒，最高达 3.8 倍预填充加速与 1.7 倍端到端延迟下降。若已能承受高中保留或追求贴近全词元天花板，各方法差距收敛，可优先简单策略。涉及强转折叙事或密集对话时，宜保留边界温和保护与自适应压缩，静默段则可更激进。

短片段或音视频弱相关场景应先小规模验证，因原文未覆盖该区间。执行时各段独立压缩原始编码器嵌入，不用前段压缩结果决定后段边界与特征，保持段间隔离。评估采用确定性解码与规则化选择解析，并借助加速注意力降低显存占用，使不同保留比下的比较条件一致。按需取舍方能在精度与成本间取得平衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：每个时间窗含 50 个音频词元与 288 个视频词元，动态分块最小块长 30 个词元约 1 秒音频，视频段最小 2K 个词元即两帧，阈值 0.4，边界检测与打分开销小于 40 ms，预填充加速 3.5 倍至 3.8 倍，端到端延迟降至 1.7 倍与 1.4 倍，原文未披露采样率与嵌入维度
- **训练与评测数据**：无模型训练阶段，免训练插件，直接在 Qwen2.5-Omni 7B 与 3B 上推理，评测用 AVUT、VideoMME 与 WorldSense，VideoMME 最大 768 帧，其他 128 帧，确定性解码与规则化解析
- **算力与训练耗时**：NVIDIA H20 96 GB GPU 上实现与评测，启用 FlashAttention 降低显存，训练步数不适用，无模型训练耗时，推理显存全词元 35G 与 25G，压缩后 26G 与 16G 量级
- **核心超参数与配置**：边界阈值 0.4，最小块长 30 个词元，融合权重 0.4、0.3 与 0.3，低方差通道保留一半，多尺度带宽 0.125、0.25、0.5、1.0 与 2.0，视频自适应强度 0.1，压缩比钳制 0.1 至 0.95，边界邻域系数 0.3
- **推理速度与部署开销**：25% 保留下 7B 预填充加速 3.5 倍，3B 达 3.8 倍，端到端延迟分别为 1.7 倍与 1.4 倍，FLOPs 降至 20% 与 14.9T 量级，附加计算小于 40 ms，显存与吞吐原文以加速比与占用量报告
- **开源产物与协议状态**：代码当前可在公开仓库获取，文档完整度为部分，仅覆盖安装与推理，权重需另行获取基座模型，系统能否直接运行取决于环境与权重齐备程度
- **附录与补充材料要点**：原文未设独立附录章节，关键细节已在正文给出，含带宽参数、贪心精炼规则与回退策略，许可限制与失效案例原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 6.4/10 | 技术严谨 6.7/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.2/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 7.6/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4843`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4843) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7683.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：DASH在25%保留下AVUT达60.9%超过OmniZip35%的60.6%，计算量比例从29%降至20%且VideoMME持平全词元。

- 核心优势：在三个公开基准与7B/3B两规模下一致验证并附直接组件消融与余弦点积变化率边界度量对比。

- 核心优势：在H20上实测7B预填充加速3.5倍端到端1.7倍，显存35G降至26G且边界评分开销小于40ms。

- 主要短板：评估限于同一OmniLLM家族两规模且阈值权重固定，未测试噪声弱配准与非问答任务亦无显著性分析。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
