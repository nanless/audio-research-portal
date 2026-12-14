---
title: "SongFormer: Scaling Music Structure Analysis with Heterogeneous Supervision"
date: 2026-12-14
draft: false
description: "针对标注稀缺与体系不一致，SongFormer 以 30 s 与 420 s 双窗口表征融合加来源嵌入学习，在 SongFormBench 上取得严格边界与功能标签优势，并以单首 2–4 s 保持高效推理。"
tags: ["基准测试", "数据集", "自监督学习", "音乐结构分析"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SongFormer：以异构监督扩展音乐结构分析"
paper_digest_original_title: "SongFormer: Scaling Music Structure Analysis with Heterogeneous Supervision"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791579"
paper_digest_workbench_source_sha256: "184b2eda399f5bac9378f8f2f2ed51292c9783cb0c40ced93876b4a04cf42d0d"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791579"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2510.02797v3.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐结构分析"
paper_digest_score: 7.6
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对标注稀缺与体系不一致，SongFormer 以 30 s 与 420 s 双窗口表征融合加来源嵌入学习，在 SongFormBench 上取得严格边界与功能标签优势，并以单首 2–4 s 保持高效推理。"
paper_digest_reader_sections: [{"heading":"音乐结构分析的数据瓶颈与分辨率矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"双编码器、多窗口与双头输出的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"短窗与长窗拼接、下采样分支与张量形状","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界、异构掩码与边界功能联合损失","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测协议、数据划分与严格宽松边界的权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"编码器层、下采样因子与多分辨来源嵌入消融","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Chunbo Hao"},{"affiliations":["Hong Kong University of Science and Technology","Multimodal Art Projection (M-A-P)"],"name":"Ruibin Yuan"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Jixun Yao"},{"affiliations":["Northwestern University","Multimodal Art Projection (M-A-P)"],"name":"Qixin Deng"},{"affiliations":["Cornell University","Multimodal Art Projection (M-A-P)"],"name":"Xinyi Bai"},{"affiliations":["University of New South Wales"],"name":"Yanbo Wang"},{"affiliations":["Hong Kong University of Science and Technology"],"name":"Wei Xue"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Lei Xie"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"859a2a3836f9ed7f3eff8a5f9cd5a15ccdf13ddeaeed0323631031491098062d","url":"/audio-research-portal/client/papers/2026-12-14/conference-c7701aa221be232b0129d6ee/citation.bib"},"citation.json":{"sha256":"cfd08c5896a52f8146085ba90d185b4e7d0d6c0c90fedf6f24b6cc8a3f902489","url":"/audio-research-portal/client/papers/2026-12-14/conference-c7701aa221be232b0129d6ee/citation.json"},"citation.ris":{"sha256":"0ec78bca7f841b0ecb691fc4509a67969e78a5035e4afaf8515f8bb56e81b466","url":"/audio-research-portal/client/papers/2026-12-14/conference-c7701aa221be232b0129d6ee/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2bd764bfaffe61b6daa3b6df6ec68b47c560d0f50577530eaaf73fb435ae1911","url":"/audio-research-portal/client/papers/2026-12-14/conference-c7701aa221be232b0129d6ee/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791579"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791579"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791579"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791579"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2510.02797v3.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "76bacd483824d5a695ed8485aed422109c9f47750cb6d21ce8df3f3400fcd5b6"
paper_digest_api_reader_plan_sha256: "d0714cedc291fdf8fdca815b1a0e1074f5199e6317370fdfe6b536ff20fc571f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "f3f83f2c7732937cd1c7c462a8b440fb3117f4966312e07e3cb5f442296a2e79"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6bf9a7a08554b53cb7747824ca87f14b7cbba8bb2ea1a0400e1cbb944e559c4e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5074911442281d725e6962d75360bd29fcdf59d07474d42bc9998ade197e2420"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "68dbfa689a34cf1302fa024a6695d49a527879a30fda54017908dc773c37add8"
paper_digest_api_reader_resource_count: 4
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.music-structure-analysis","label":"音乐结构分析"}]
paper_digest_primary_method: "自监督学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 SongFormer：以异构监督扩展音乐结构分析

> 英文题目：*SongFormer: Scaling Music Structure Analysis with Heterogeneous Supervision*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791579`
> DOI：`10.1109/icme66108.2026.11791579`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791579) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2510.02797v3.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.6/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 10.0/10 | 可复现 6.6/10 | 工程/实践 7.2/10

固定评分档：7.5–8.4 | 文档类型：方法研究

## 👥 作者与机构

- Chunbo Hao：Audio, Speech and Language Processing Group
- Ruibin Yuan：Hong Kong University of Science and Technology；Multimodal Art Projection (M-A-P)
- Jixun Yao：Audio, Speech and Language Processing Group
- Qixin Deng：Northwestern University；Multimodal Art Projection (M-A-P)
- Xinyi Bai：Cornell University；Multimodal Art Projection (M-A-P)
- Yanbo Wang：University of New South Wales
- Wei Xue：Hong Kong University of Science and Technology
- Lei Xie：Audio, Speech and Language Processing Group

## 📌 核心摘要

**问题与瓶颈：** 音乐结构分析以整首歌曲波形为输入，输出按时间不重叠且穷举的序列，形如起始时间与功能标签的有序对，标签集含 intro、verse、pre-chorus、chorus、bridge、inst、silence 与 outro 共 8 类。现有公开语料规模小且标注体系与格式互不一致，多数方法仍从零训练而未复用自监督表示，并依赖节拍跟踪与声源分离等重预处理，难以扩展。多模态大语言模型虽能生成结构标注，但论文观察其时间分辨率粗糙且存在对齐与格式问题，无法满足精确边界检测。

**核心思路与方法架构：** 与最接近的 All-In-One 与 LinkSeg 等基线相比，实质增量是保留 Transformer 序列标注主干，新增短窗与长窗自监督表示融合与数据集来源条件建模。沿单首歌曲看，波形按 30 s 切分为局部块并按 420 s 切分为全局窗，分别经 MuQ 与 MusicFM 抽取维度为 1024 的表示，沿时间拼接为完整序列后再沿特征维拼接为 4D 融合表示，经深度可分离卷积与平均池化加逐点卷积的两路下采样相加融合，时间分辨率从 25 Hz 降至约 8.33 Hz。论文引入来源类别嵌入，对应 HX、E、H、G 四类数据来源，嵌入向量与下采样表示逐元素相加后送入 4 层隐藏维度为 512 的 Transformer 编码器，再经边界头与功能头得到边界对数几率与功能对数几率，推理时经 Sigmoid、局部极大值过滤与峰值拾取切分段落，段内取平均帧概率最高类为标签。本研究无检索分支，融合使用拼接与相加，不使用相似度排序。

**关键实验与核心代价：** 在 SongFormBench-HarmonixSet 上，SongFormer (HX+E+H+G) 的 ACC 为 0.807，高于 TA 的 0.787；在同一划分 HR.5F 下，SongFormer (HX) 为 0.703，高于 LinkSeg-7Labels 的 0.630。在 SongFormBench-CN 上，正文陈述 SongFormer (HX+E+H+G) 的 ACC 为 0.891，高于 All-In-One 的 0.834；在同一中文子集 HR.5F 下，正文陈述 SongFormer (HX+E+H) 为 0.690，高于 All-In-One 的 0.563。论文未做人工主观听测，不涉及 MOS 与 UTMOS/DNSMOS 等代理指标比较。主导收益的消融显示，在 300 首完整 SongFormBench 上完整配置 ACC 为 0.848，去掉来源嵌入后为 0.825，表明异构数据条件建模是标签精度的关键来源。最显著代价是扩大弱标签规模后严格边界小幅回落，以及下采样与长窗带来的分辨率权衡；单首端到端推理在单张 NVIDIA L40 上 SongFormer 为 2–4 s，低于 All-In-One 的 9–12 s 与 Gemini 2.5 Pro 的 30–90 s。

**适用边界与深读导览：** 结论成立前提是推理时固定使用 HarmonixSet 来源嵌入以保证 8 类一致性，正式对比统一折叠为 7 类评估，将 pre-chorus 并入 verse，因此过渡段的细粒度优势未在主分数中体现。未覆盖场景包括超长曲目截断处理、非流行体裁与低资源语言的长尾失效，以及弱标签时间戳噪声的显式校准。深读应重点核查多分辨率表示如何对齐自监督训练窗与整曲建模，以及来源嵌入在严格容限与宽松容限下对边界与标签的不同影响。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ASLP-lab/SongFormer> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

- 模型相关资源：<https://github.com/ASLP-lab/SongFormer> — 链接可访问（HTTP 200）

- 数据相关资源：<https://github.com/ASLP-lab/SongFormer> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/qiuqiao/SOFA> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音乐结构分析的数据瓶颈与分辨率矛盾

#### 任务形态与输出约定

音乐结构分析要求把一首歌切成首尾相接且互不重叠的段，并为每段标注功能类别。标签集合包含前奏、主歌、预副歌、副歌、桥段、间奏、静音与尾奏共八类，最终输出为按时间排序的起始时刻与标签序列，末尾附结束时刻。边界位置与功能归属共同决定结构可用性，为下游检索与生成提供依据。

评测沿用领域通用做法，以 0.5 s 容差与 3 s 容差下的边界命中率衡量切分精度，以穷尽分段后每一帧标签命中比例衡量功能正确率。前者对过度切分与切分不足均有惩罚，后者反映整曲功能划分的总体准确程度。两者分别对应位置精度与类别精度，需同时报告，不可用其一代替整体。

推理阶段先对边界对数几率做激活与局部极大值筛选，再经峰值挑选确定切点，然后在每个切分段内对功能概率按帧取平均，以平均值最高的类别作为段标签。这种先定界再定性的执行顺序，把训练目标与推理方向分开，训练时联合优化两类损失，推理时只做前向划分与归类。

#### 现有约束与 2 对矛盾

已有公开语料规模小且体系各异，格式、粒度与质量差别大，部分获取受限。在有限数据上从零训练难以泛化到多语言与多流派，而依赖节拍跟踪与音源分离的重度预处理又增加复杂度，不利于扩大训练规模。通用多模态大模型能写出结构描述，但时间分辨率粗糙，对齐与格式容易出问题，难以直接给出精确边界。

方法层面存在 2 对矛盾。其一是细粒度与长程依赖难以兼顾，短窗能保留音色与织体变化，长窗才能看到重复与对比关系。其二是数据异构，外部文本音频对齐元数据、部分段落标注与自动标注各有噪声与体系偏差，直接混合训练会互相干扰。既要利用大规模弱标注扩大覆盖，又要守住精确标注的边界精度，需要在表征与条件机制上分开处理。

#### 融合与条件化的总体设计

SongFormer 的表征侧融合 30 s 局部表征与 420 s 全局表征，并结合两种自监督学习编码器，分别负责细节刻画与整曲上下文建模。融合表征经下采样兼顾效率，帧率从 25 Hz 降至约 8.33 Hz。监督侧引入可学习的来源嵌入，让模型知道当前标注来自哪一类数据，在训练中区分标注习惯与噪声特征，在推理时固定为标注最完整的来源。

为支撑规模化训练，SongFormDB 汇集超过 14,000 首多语言多流派歌曲，SongFormBench 则提供 300 首专家复核基准。这种划分把训练覆盖与评测公正分开，避免用同一批弱标注既训练又评测。框架从原始波形直接提取表征，避免复杂预处理，在单张 NVIDIA L40 上每首歌仅需 2–4 s 即可完成整曲推理。

融合后的高维表征经下采样模块压缩时序，两条并行支路分别做深度可分离卷积与平均池化加点式卷积，再按元素相加得到紧凑表征。下采样表征叠加来源嵌入后送入 4 层变换器编码器，来源类别对应四个训练子集，推理时固定为标注最完整的类别。训练中按子集特点加帧级掩码区分边界与功能损失，融合解决表征侧的尺度问题，条件化解决监督侧的异构问题。

### 双编码器、多窗口与双头输出的完整流程

下图是全文主干，左侧为冻结的表征提取，中间为可训练的下采样，右侧为来源嵌入、变换器与双头。阅读时先看分叉再看汇合，左侧 4 路在通道拼接处汇合，中间双支路在逐元素相加处汇合，右侧下采样表征与来源类别表征在相加处汇合后送入 4 层变换器。

[![原论文 Figure 1：Overall architecture of our proposed SongFormer for music structure analysis.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/475f5de64149/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/475f5de64149/figure-1.png)

*论文图 1：歌曲波形经双编码器多窗口提取与拼接，下采样后叠加来源嵌入送入变换器双头输出结构序列（原论文 Figure 1）。*

该图左侧用虚线框标出表征提取，MuQ 与 MusicFM 各走 30 s 分块与 420 s 长窗两路，上方标注 30 s 乘 14 块对应 420 s，含义是长窗由短窗拼接覆盖。中间圆圈 C 表示通道拼接融合，蓝色双支路为深度可分离卷积与平均池化加逐点卷积，下方圆圈加号表示逐元素相加。右侧绿色为边界头与功能头，紫色为词符嵌入并在时间维展开，雪花表示冻结，火焰表示训练。

训练时只有一次前向编码加损失计算，不存在反向迭代采样。推理时同样一次前向得到帧级对数几率，再经 S 形激活、局部极大值过滤与峰值挑选定边界，段内取功能概率时间平均最大者定标签。检索与融合在此分工不同，Gemini 生成标注属于离线数据构造，通道拼接与逐元素相加属于表征融合，前者扩充数据，后者整合信息。

### 短窗与长窗拼接、下采样分支与张量形状

#### 输入切分与 4 路表征

以后文贯穿的教学例子说明，取 1 s 输入片段，设编码器输出帧率为 25 Hz，则总长度 \(L\) 约为 25 帧。按 \(\tau_{l}\) 为 30 s 切分得一块，按 \(\tau_{g}\) 为 420 s 切分得一窗，对应 \(N_{1}\) 与 \(N_{2}\) 均为 1。MuQ 局部、MuQ 全局、MusicFM 局部与 MusicFM 全局各为 \(L\) 乘 \(D\)，其中 \(D\) 为 1024，均为浮点张量。4 路先各自在时间维拼接成整曲序列，再在特征维拼接，得到 \(L\) 乘 \(4D\) 的融合表征，即 25 行 4096 列，结果去向是下采样模块。

短窗与长窗分工不同，短窗保留音色与织体等细粒度变化，长窗覆盖整曲重复与对比等长程依赖。两种编码器提供互补视角，30 s 推理与各自训练窗口保持一致，420 s 输入覆盖绝大多数歌曲的完整时长。两者结合既对齐训练时的感受范围，又支持更长的序列建模，为后续融合提供完整上下文。

#### 下采样双支路与帧率变化

下采样模块有两条并行支路，一条是深度卷积后接逐点卷积，另一条是一维平均池化后接逐点卷积，两路输出逐元素相加。下采样因子 \(r\) 为 3，输出为 \(\lfloor L / r \rfloor\) 乘 \(D^{\prime}\)，其中 \(D^{\prime}\) 为 1024。对 1 s 例子，25 帧降为 8 帧，帧率从 25 Hz 降至约 8.33 Hz，结果去向是与来源嵌入相加。原文未披露卷积核长与通道细节，故不补具体参数量。

#### 来源嵌入的形状与相加位置

来源类别 \(s\) 取自 HX、E、H 与 G 四类之一，为离散标量，经查表得到维度 \(D^{\prime}\) 的稠密向量 \(e_{s}\)。该向量在时间维展开并与下采样表征逐元素相加，得到形状不变的 \(\tilde{H}_{down}\)，结果去向是四层变换器。相加不是拼接，不增加长度，只为每一帧注入数据来源先验，使模型区分不同标注噪声特性。

#### 变换器与双头输出类型

变换器隐藏维度 \(D^{\prime\prime}\) 为 512，输出 \(H_{enc}\) 仍为帧级序列。边界头输出每一帧一个概率 \(p_{bdy}\)，经 S 形激活后用于峰值挑选。功能头输出每一帧在 \(C\) 为八类上的概率分布 \(P_{func}\)，经柔性最大化后在段内平均。两者都是帧级浮点张量，最终经后处理变为离散的时刻与标签对。

#### 推理划分与异构掩码

推理采用与已有整体方法相同的后处理，先对边界对数几率做 S 形激活，再经局部极大值滤波与峰值挑选划分段落。每段功能标签取该段内平均帧概率最高的一类，最终形成有序的起始时刻与标签对。训练侧配有任务掩码，部分段落子集仅在有效段内计算功能损失且边界窗口向两侧各展宽 5 s，自动标注子集仅优化功能损失，以减轻粗糙边界的影响。

### 冻结边界、异构掩码与边界功能联合损失

#### 冻结与更新的边界

两种自监督学习编码器在训练中冻结，只取第 10 层表征，不更新其权重。下采样模块、来源嵌入查表、4 层变换器编码器、边界头与功能头参与训练。冻结保证短窗推理与预训练窗口一致，避免长窗直接外推带来的上下文失配，训练只学习如何融合多分辨率特征与如何适应异构标注。下采样模块含深度可分离卷积与平均池化加逐点卷积分支，时间分辨率从 25 Hz 降至约 8.33 Hz，下采样系数为 3，特征维度为 1024，后续编码器隐层维度为 512。

#### 损失构成与阈值动作

边界分支采用二元交叉熵加一维全变差损失。帧间差定义为后一帧预测减前一帧预测，基本惩罚为差值绝对值的 \(\beta\) 次方，其中 \(\beta\) 为 0.6。当平滑真值边界激活超过 0.01 时判定为边界区，权重 \(\alpha\) 取 0.1，否则取 1，等于 0.01 时仍按非边界区处理。功能分支采用帧级交叉熵加柔性最大化焦点损失，以聚焦不确定帧。总权重 \(\lambda\) 为 0.2，用于平衡边界与功能，\(\lambda_{TV}\) 为 0.05，\(\lambda_{Focal}\) 为 0.2。训练目标是在帧级别最小化上述加权和，推理方向则相反，是从帧级激活经峰值挑选与段内平均得到段级决策，两者不可互换。

#### 异构掩码与数据清洗规则

部分段落标注子集只在有效段内计算功能损失，边界损失的时间窗向每侧扩展 5 s，以容纳有效段边缘的不确定性。自动标注子集只优化功能损失，不优化边界损失，以规避最高可达 2 s 的边界粗糙误差。外部对齐数据用演唱导向强制对齐工具检验，预测起点与原时间戳偏差大于 1 s 记为错误，等于 1 s 时不记错，错误率超过 10% 则整首丢弃，等于 10% 时不丢弃。来源嵌入在训练中区分四类数据，推理时固定为完整八类标注来源，用其他来源会导致标签体系错位。

#### 推理后处理与评测折中

推理固定来源嵌入为完整标注来源，对数几率经 S 形激活后做局部极大值滤波与峰值挑选，得到边界时间戳并切分段落。每段功能标签取自该段内平均帧概率最大者，最终形成有序序列。训练保留预副歌以刻画副歌前张力，评测为与既有工作对齐将其并入主歌按 7 类打分。帧准确率按最终穷尽分段的每帧标签命中比例计算，0.5 s 与 3 s 命中率 F 值分别考核严格与宽松边界，并同时惩罚过分割与欠分割。检索与融合分工不同，检索指对齐工具核验时间戳，融合指通道拼接与相加下采样，两者不可混为一谈。

### 评测协议、数据划分与严格宽松边界的权衡

评测强调公平，所有模型输出统一为互不重叠且穷尽全曲的起始时刻与标签序列。功能准确率 ACC 是模型最终输出的每帧标签与真值一致的帧比例，分母是全部帧数。HR.5F 与 HR3F 是容差 0.5 s 与 3 s 内的边界命中率 F 值，分母涉及预测与真值边界的匹配关系，能同时反映漏切与多切。人工听测缺失时需区分神经代理指标，本文主指标均为基于标注的 ACC 与边界 F 值，不含平均意见分。

下表是数据划分，是理解训练规模与评测无重叠的前提。上半为训练库 SongFormDB，下半为评测基准 SongFormBench，Hook 子集为每首部分段标注。表后将结合主结果讨论严格与宽松容差的不同结论。

| Dataset | Abbr. | Train | Eval | Test |
| --- | --- | --- | --- | --- |
| SongFormDB-HX | HX | 512 | 200 | – |
| SongFormDB-Ext | E | 4,314 | – | – |
| SongFormDB-Hook | H | 5,933 | – | – |
| SongFormDB-Gem | G | 4,387 | – | – |
| SongFormBench- | BHX | – | – | 200 |
| HarmonixSet |  |  |  |  |
| SongFormBench-CN | BC | – | – | 100 |

该表显示 HX 仅 512 首训练与 200 首验证，E 为 4,314 首，H 为 5,933 首，G 为 4,387 首，合计超过 14,000 首。评测侧 BHX 为 200 首，BC 为 100 首，共 300 首经专家复核，并经音频指纹比对确保与训练集无重叠。RWC-Pop 的 100 首完全排除在训练之外，用于检验跨库泛化。

主结果的完整 Table II 本轮未提供结构化行，下表仅用原文连续逐字引文绑定 HarmonixSet 子集的可核对照，不拼其他子表数值。中文子集与外部集原文称优势更明显且泛化成立，但本轮未绑定其完整行，故不逐格复述数值，避免跨表判最优。

| 范围 | 方法 | 指标 | 数值 |
| --- | --- | --- | --- |
| SongFormBench-HarmonixSet | SongFormer (HX+E+H+G) | ACC | 0.807 |
| SongFormBench-HarmonixSet | TA | ACC | 0.787 |
| SongFormBench-HarmonixSet | LinkSeg-7Labels | ACC | 0.780 |
| SongFormBench-HarmonixSet | SongFormer (HX) | HR.5F | 0.703 |
| SongFormBench-HarmonixSet | LinkSeg | HR.5F | 0.630 |
| SongFormBench-HarmonixSet | All-In-One | HR.5F | 0.596 |
| SongFormBench-HarmonixSet | Gemini 2.5 Pro | HR3F | 0.813 |
| SongFormBench-HarmonixSet | Gemini 2.5 Pro | HR.5F | 0.423 |

该绑定表支撑的判断是严格边界与标签准确率由 SongFormer 领先，宽松边界则不同。SongFormer (HX+E+H+G) 以 ACC 0.807 超过 TA 的 0.787 与 LinkSeg-7Labels 的 0.780。SongFormer (HX) 以 HR.5F 0.703 明显超过 LinkSeg 的 0.630 与 All-In-One 的 0.596。Gemini 2.5 Pro 虽以 HR3F 0.813 略高，但其 HR.5F 仅 0.423，说明边界粗糙而功能标签尚可。

下表是端到端推理耗时，覆盖从原始波形到结构化输出的完整流程，在单张 NVIDIA L40 GPU 上测得。表前已说明严格与宽松的权衡，表后将点出效率来源与未验证的部署条件。

| Method | Time (s) |
| --- | --- |
| LinkSeg-7Labels | 3–5 |
| All-In-One | 9–12 |
| Gemini 2.5 Pro | 30–90 |
| SongFormer | 2–4 |

该表显示 SongFormer 单首仅需 2–4 s，快于 LinkSeg-7Labels 的 3–5 s、All-In-One 的 9–12 s 与 Gemini 2.5 Pro 的 30–90 s。高效来自冻结编码器一次前向、因子 3 下采样与免重型预处理。需注意这是离线整曲推理耗时，不是流式首音延迟与实时率，原文未披露显存与分块流式细节。

### 编码器层、下采样因子与多分辨来源嵌入消融

下图含两个子图，左为子图 (a) 的层效应，右为子图 (b) 的下采样效应。阅读时先看图例与双纵轴，子图 (a) 纵轴为 ACC，横轴为层编号，绿色菱形为 MuQ，紫色方形为 MusicFM。子图 (b) 左纵轴为 ACC，右纵轴为 HR.5F，横轴为下采样因子，蓝色圆为 ACC，黄色三角为 HR.5F。缺少逐点像素数值时不猜测具体刻度值，只讲原文明确的峰位与单调性。

[![原论文 Figure 2：Effect of representation layers and downsampling on model performance.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/475f5de64149/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/475f5de64149/figure-2.png)

*论文图 2：不同编码器层与下采样因子对标签准确率与严格边界命中率的影响趋势（原论文 Figure 2）。*

子图 (a) 中两条曲线均先升后降，并在第 10 层达到峰值，MuQ 全程高于 MusicFM，主模型据此统一取第 10 层。子图 (b) 中 HR.5F 随下采样因子增大总体下降，反映分辨率降低对边界定位的代价。ACC 先升后降，在因子 3 处达到峰值，原文据此称因子 3 在效率与精度间取得最好权衡。因子 4 处的 HR.5F 略有回升属于局部波动，不改变总体下降趋势。

下表是原文完整 Table IV 的精简绑定，仅展示全量配置一行。表前已交代层与分辨率趋势，表后只解释该可核行的含义，不据缺失行称组内最优。

| Q | F | M | D | B | S | ACC | HR.5F | HR3F |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ✓ | ✓ | ✓ | ✓ | T | ✓ | 0.848 | 0.693 | 0.816 |

该可核行对应同时启用 MuQ、MusicFM、多分辨、下采样、变换器后端与来源嵌入的配置，在 300 首完整 SongFormBench 上取得 ACC 0.848、HR.5F 0.693 与 HR3F 0.816。原文完整 Table IV 还含去掉各组件的多行，本精简表未列出，故不复述那些行的数值，也不推测缺失行的分母与方向。多因素同变时只报联合差异，同一增量不重复归因。

结合正文可核描述，多分辨的价值在于短窗对齐预训练窗口而长窗提供整曲上下文，两者拼接优于只用其一。来源嵌入的作用是在训练时区分不同数据来源的标注习惯与噪声，推理固定为 HarmonixSet 以保证 8 类一致。Table V 的窗口组合趋势原文仅定性描述，本轮未提供其结构化行，故不逐格复述数值，中文子集的具体增量同样不跨表引用。

### 假设边界、复现前提与工程选型建议

#### 评测折中与适用前提

评测时将预副歌并入主歌按七类打分，若直接按八类评测，既有方法无对应结果，无法公平对比。这一折中源于两点，既有方法均只报告七类结果且无八类对照，部分早期模型未公开推理代码，无法按更细粒度重评。自动标注子集只贡献功能监督而不贡献边界监督，推理固定为完整八类标注来源，若更换来源会导致标签体系错位。

超过 420 s 的歌曲按 420 s 切分处理，超长曲目的跨段长依赖未经单独验证，长尾结构仍需谨慎解读。从单一人标子集扩大到全量异构组合时，标签正确率总体提升而严格边界精度略有回落，时间戳误差是主要原因，可学习的来源嵌入正是为缓解该干扰而设。上述折中保证了可比性，也限定了结论的适用边界。

为统一为起始时刻与标签序列的穷尽分段形式，既有方法的输出经过标准化。All-In-One 将起始与结束映射为静音，将间断与独奏映射为间奏，LinkSeg 采用七类检查点直接推理，Gemini 2.5 Pro 则以系统提示加音频与格式说明生成结构化标注。难以复现推理的模型引用既有文献结果，避免跨文献重评引入新的不一致。

#### 未验证范围与报告口径

未验证范围包括流式部署、不同采样率与声道、强噪声现场录音，以及人工听感与边界可用性的主观评价。方差与置信区间原文仅以 3 个随机种子平均报告，未给出每组误差棒，失效案例也未系统展示。严格容差考验边界锐度，宽松容差更接近段落召回，两者指向不同能力。

四个训练子集分工不同。人工标注子集提供 512 首训练与 200 首验证，并做首尾标签与静音时长的规则校正。外部对齐子集经歌唱对齐工具检查，起始偏差超过 1 s 记为错误，错误率超过 10% 的歌曲予以丢弃，最终保留 4,314 首对齐良好的歌曲。

部分标注子集覆盖 5,933 首歌曲的连续或非连续片段，单标签或功能相近多标签中随机取一参与训练，功能损失只在有效段内计算。自动标注子集覆盖 47 种语言并按速度划分 10 个区间均衡取样，经格式与时序过滤保留 4,387 条标注，其边界粗糙而功能标签可用，故只优化功能损失而不优化边界损失。

#### 复现前提与资源说明

复现前提清晰，训练用 SongFormDB，评测用 SongFormBench 与 RWC-Pop 数据集子集，超参与冻结范围见规格卡。代码、数据集与模型已公开，说明覆盖安装、推理与微调，可直接运行验证。音频指纹比对已确保评测基准与训练集无重叠，超长切分与平滑等处理与原文一致。

所给材料未见附录，附录细节无法进一步核对。若需试听，建议对照既有方法比较副歌进入点与主歌预副歌过渡的边界锐度，不编造听感描述。工程选型上，长结构精度优先考虑本框架，宽松条件下的召回表现需结合具体划分与指标另行核对，以免超出证据范围。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与声道数。表征帧率 25 Hz 经下采样因子 r = 3 降至约 8.33 Hz。融合维度 4D 其中 D = 1024，下采样后 D′ = 1024，变换器隐藏 D′′ = 512，类别数 C = 8。窗口 τl = 30 s 与 τg = 420 s，超过 420 s 切分为 420 s 段。边界平滑高斯核每侧 10 帧约共 2.4 s。
- **训练与评测数据**：SongFormDB-HX 用 512 首训练与 200 首验证，E 为 4,314 首，H 为 5,933 首部分段标注，G 为 4,387 首多语言自动标注。SongFormBench 含 200 首 HarmonixSet 修订与 100 首中文歌曲。RWC-Pop 含 100 首，未参与训练。统一 8 类，评测时前副歌并入主歌按 7 类打分。
- **算力与训练耗时**：单张 NVIDIA L40 GPU 训练，以 SongFormDB-HX 验证集 HR.5F 或 ACC 连续 3 次无提升触发早停，共 12,000 步，3 个随机种子取平均后报告。
- **核心超参数与配置**：4 层变换器隐藏 512，批大小 8，余弦学习率峰值 1×10-4，预热 300 步后衰减至零。损失权重 λ = 0.2，λTV = 0.05，λFocal = 0.2，平滑指数 β = 0.6，边界区权重 α = 0.1 否则为 1，边界区判定为平滑真值激活超过 0.01。采用 MuQ 默认权重与 MusicFM-MSD 变体第 10 层。
- **推理速度与部署开销**：SongFormBench-HarmonixSet 端到端单首 2–4 s，覆盖从原始波形到结构化输出。LinkSeg-7Labels 为 3–5 s，All-In-One 为 9–12 s，Gemini 2.5 Pro 为 30–90 s。免节拍跟踪与音源分离预处理。
- **开源产物与协议状态**：作者代码、数据集与模型在 <https://github.com/ASLP-lab/SongFormer> 当前可用，说明覆盖安装、推理与微调。第三方 SOFA 链接仅证明论文提及该对齐工具，不证明作者已开源该工具。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同划分 HarmonixSet 上 ACC 0.807 高于 TA 0.787 且 HR.5F 0.703 高于 LinkSeg 0.630，严格边界与标签精度双优。

- 核心优势：300 首完整基准上完整配置 ACC 0.848 高于去来源嵌入 0.825，单因素隔离证明异构来源条件建模有效。

- 核心优势：单张 L40 端到端 2-4 秒快于 All-In-One 9-12 秒与 Gemini 30-90 秒，无节拍跟踪与声源分离重预处理。

- 主要短板：宽松容限 HR3F 以 Gemini 2.5 Pro 0.813 为最高，高于 SongFormer 0.784，宽松边界未胜出构成明确例外。

- 主要短板：正式对比统一将 pre-chorus 并入 verse 按 7 类评估且推理固定 HX 嵌入，无 8 类基线使过渡段细粒度优势未验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
