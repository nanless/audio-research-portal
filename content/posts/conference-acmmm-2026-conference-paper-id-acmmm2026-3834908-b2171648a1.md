---
title: "Hear to See: Discerning Stateful Listening for Audio-Visual Instance Segmentation"
date: 2026-12-15
draft: false
description: "H2S 以显式分离加分层对应解决重叠声匹配，以音频调制状态步长应对异步跟踪，在 AVISeg 上以微小开销取得精度提升但仍限于离线场景。"
tags: ["多模态学习", "状态空间模型", "音频分离", "音视频发声对象分割"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "听见才能看清：重叠声分离与异步状态跟踪的实例分割"
paper_digest_original_title: "Hear to See: Discerning Stateful Listening for Audio-Visual Instance Segmentation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3834908"
paper_digest_workbench_source_sha256: "aaafb8dcfc11881b2cdd483ad86feedf2ba95233a603b2e696c07e0bb6c6347d"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3834908"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.03264v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音视频发声对象分割"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "H2S 以显式分离加分层对应解决重叠声匹配，以音频调制状态步长应对异步跟踪，在 AVISeg 上以微小开销取得精度提升但仍限于离线场景。"
paper_digest_reader_sections: [{"heading":"重叠声与异步状态为何难对准实例","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从片段到掩膜的完整数据走向与两模块分工","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"声学语义投影器先分离再分层对应的做法","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"异步动态调制器用音频调节状态步长的做法","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"相同主干与预训练下的精度与开销对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融验证分离、融合与调制各自的增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"离线假设、开销边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Dalian University of Technology, Dalian, Liaoning, China"],"name":"Leiye Liu"},{"affiliations":["Dalian University of Technology, Dalian, Liaoning, China"],"name":"Miao Zhang"},{"affiliations":["Dalian University of Technology, Dalian, Liaoning, China"],"name":"Jiahong Jiang"},{"affiliations":["Carnegie Mellon University, Pittsburgh, Pennsylvania, USA"],"name":"Jingjing Li"},{"affiliations":["Dalian University of Technology, Dalian, Liaoning, China"],"name":"Jialong Zhong"},{"affiliations":["Dalian University of Technology, Dalian, Liaoning, China"],"name":"Kai Peng"},{"affiliations":["Dalian University of Technology, Dalian, Liaoning, China"],"name":"Tingwei Liu"},{"affiliations":["Yale University, New Haven, Connecticut, USA"],"name":"Wei Ji"},{"affiliations":["Dalian University of Technology, Dalian, Liaoning, China"],"name":"Yongri Piao"},{"affiliations":["Dalian University of Technology, Dalian, Liaoning, China"],"name":"Huchuan Lu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"e88108e970f325fd181f9561964c1d344cc697e93e5eb303a245e094f54dcdba","url":"/audio-research-portal/client/papers/2026-12-15/conference-b2171648a19c753e6411865b/citation.bib"},"citation.json":{"sha256":"593a73f489c1f64e0785fe2ea2b4274348055cdd81f238df0824597fcfce22ec","url":"/audio-research-portal/client/papers/2026-12-15/conference-b2171648a19c753e6411865b/citation.json"},"citation.ris":{"sha256":"142d986a6320f802849e2eedd42cb1dcf615ea439713ebd1b5b0a16d81a31894","url":"/audio-research-portal/client/papers/2026-12-15/conference-b2171648a19c753e6411865b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"07126ae0d1f005c6adad6b4cced6a7d339afde731bd41b0618d4f894cfcd1c75","url":"/audio-research-portal/client/papers/2026-12-15/conference-b2171648a19c753e6411865b/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3834908"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3834908"
paper_digest_conference_doi: "10.1145/3767308.3834908"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3834908"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.03264v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "df900e1ed0f338adc33dd074684a700bdbdaa686a60271afef0f3488e511e66e"
paper_digest_api_reader_plan_sha256: "609382eaa5eb05ef3edab5dfb0aee0e22215668748da0ca214fb0cb196d54a3e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b58984d04df4efaedd74d634074e6567efe3b78577ce3c1908dca05e3534559a"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "694a958ac2204800f0f7f8f9203fe640bcb92ac57938489c5e9c4f66bfad4105"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "d23846f7d3ecdfaa134663815ccd5f752ca3f8ac623adc411d0ac144f834a8e7"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cf695cf002d5b47bd16390fbe7e9d56a770247601b39c19e5d27b4589868ff9a"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"task","id":"task.audio-separation","label":"音频分离"},{"facet":"task","id":"task.av-sounding-object-segmentation","label":"音视频发声对象分割"}]
paper_digest_primary_method: "状态空间模型"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "d6617866b241570cb795e0376c9d89452cea3495653ffb9df38abd316ba5a8d7"
paper_digest_publication_view_derivation_sha256: "ca675c007e9c340545a90bbf713e8d5f64c00e5fb8ae6a298d1f91545eb0c9ea"
paper_digest_publication_view_article_sha256: "ec8d6a9d192ac7696dd8a674d9c712ae8e88b4886671731ca143061600db2836"
---

# 📄 听见才能看清：重叠声分离与异步状态跟踪的实例分割

> 英文题目：*Hear to See: Discerning Stateful Listening for Audio-Visual Instance Segmentation*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3834908`
> DOI：`10.1145/3767308.3834908`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3834908) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.03264v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation)；[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频发声对象分割](/audio-research-portal/papers/?concept=task.av-sounding-object-segmentation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 3.0/10 | 可复现 6.6/10 | 工程/实践 6.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Leiye Liu：Dalian University of Technology, Dalian, Liaoning, China
- Miao Zhang：Dalian University of Technology, Dalian, Liaoning, China
- Jiahong Jiang：Dalian University of Technology, Dalian, Liaoning, China
- Jingjing Li：Carnegie Mellon University, Pittsburgh, Pennsylvania, USA
- Jialong Zhong：Dalian University of Technology, Dalian, Liaoning, China
- Kai Peng：Dalian University of Technology, Dalian, Liaoning, China
- Tingwei Liu：Dalian University of Technology, Dalian, Liaoning, China
- Wei Ji：Yale University, New Haven, Connecticut, USA
- Yongri Piao：Dalian University of Technology, Dalian, Liaoning, China
- Huchuan Lu：Dalian University of Technology, Dalian, Liaoning, China

## 📌 核心摘要

**问题与瓶颈：** 音视频实例分割（audio-visual instance segmentation，AVIS）以视频片段与对应音频流为输入，输出每个发声对象的像素级掩膜与跨帧身份跟踪。困难来自两处，一是视觉按空间呈现实例而音频把多个同期声事件叠加进单时间通道，一对多对应难以建立，弱声源易被强声源掩蔽，二是发声与静默状态沿时间异步切换，固定窗口注意力对发声与静默一视同仁，遇突发出现或突然静默易跟丢或误留。现有路线把单音频特征切成多查询表示，缺显式声源监督，而时序聚合依赖固定感受野，对异步动态不敏感。

**核心思路与方法架构：** 本文保留帧级定位加视频级跟踪的总体链路，增量是增加显式分离与动态调制两条机制。视频先经预训练骨干得到多尺度特征并经像素解码器精炼，音频先经声音分离模型 MixIT 分离出 8 路声源并经音频特征提取模型 VGGish 得到音频特征。声语义投影器（Acoustic-Semantic Projector，ASP）用于先解纠缠再建立对应，其中音频源解纠缠（Audio Source Disentanglement，ASD）负责分离，层次对应机制（Hierarchical Correspondence Mechanism，HCM）负责在语义层聚类匹配再映射回空间做稀疏融合。异步动态调制器（Asynchronous Dynamics Modulator，ADM）用于感知异步变化，其中音频动态调制 Mamba（Audio-Dynamically Modulated Mamba，AMM）把对象查询送入状态空间模型 Mamba，用视频内生的时间尺度参数 \(\Delta\) 感知视觉动态，再用音频动态门控加性修正 \(\Delta\)，大变化时偏向当前输入而平稳时保留历史。分离与特征提取模型在全过程冻结且只执行一次，其余模块参与训练，推理依赖完整时序，属于离线设置。

**关键实验与核心代价：** 在 AVISeg 测试集同一 COCO 预训练 ResNet50 条件下，mAP 指标上 H2S 为 48.54，AVISM 为 45.04，原文报告相对提升为 7.8%。在同一条件下，HOTA 指标上 H2S 为 65.70，AVISM 为 64.52。在同一条件下，FSLA 指标上 H2S 为 47.58，AVISM 为 44.42。在自建异步子集上，mAP 指标上 H2S 为 46.75，AVISM 为 32.66，原文报告差距为 14.09。消融中无 ASP 无 ADM 基线 mAP 为 43.90，加 ASP 后为 47.73，加 ASP 与 ADM 后为 48.54，原文报告加 ASP 使 FSLA 增加 3.15、mAP 增加 3.83，再加 ADM 使 HOTA 增加 2.09。代价方面，原文在 60 帧 480×360 视频上报告 H2S 较基线增加 2.4% GFLOPs 并减少 3 FPS，ResNet50 版本参数量从 66.1M 变为 70.7M，GFLOPs 从 3049 变为 3122，FPS 从 29 变为 26。

**适用边界与深读导览：** 结论成立前提是可访问未来帧的离线 AVIS，未覆盖流式在线推理与因果约束下的跟踪，作者把记忆库加因果扫描列为推测性适配路径而非实测结论。跨数据集零样本 AVSS 仅转二值掩膜评 J 与 F，不验证 26 类到 70 类的类别映射能力，其中 J 上 H2S 为 51.72，AVISM 为 50.59，F 上 H2S 为 45.71，AVISM 为 43.86。深读应重点核查分离增益究竟来自显式解纠缠架构还是外部大规模预训练先验，以及 \(\Delta\) 调制相对 B 与 C 调制的跟踪增益是否稳定，因为朴素拼接分离特征曾使基线 mAP 从 45.04 降为 44.42，而在 AVISeg 上重训 MixIT 仅得 48.62，与默认 YFCC100M 权重的 48.54 接近，原文因此沿用默认权重。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/leiyeliu/H2S> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 重叠声与异步状态为何难对准实例

音视实例分割要求对每个发声对象给出像素级掩膜并在时间上保持同一身份。AVISeg 基准包含 926 个视频，覆盖音乐、说话、机械与动物等 26 类声音场景，平均时长为 61.4 秒，官方划分为 616 个训练、105 个验证和 205 个测试视频。每个视频经半自动工具标注并经人工精修，视频较长且常出现多人同时发声与轮流发声，本文要回答两个问题：重叠声事件如何与视觉实例精确对应，音频与视频错位时如何稳健跟踪。

第一个瓶颈来自听觉与视觉的异质性。视觉按空间维度展开实例，而听觉把多个并发事件叠加进单路时间通道，还与混响卷积在一起形成纠缠信号。已有做法把单路音频经交叉注意力拆成多个查询表达，缺少显式声源监督，只能靠网络自学，容易丢失区分同类实例的细粒度声学细节。一旦细节丢失，跨模态匹配就只能靠粗糙语义猜测，同为吉他或同为说话人时极易混淆，这是对应模糊的物理根源。

第二个瓶颈是音频与视频的异步动态。实例在发声与静默之间切换，两路信息密度随时间完全不同。已有做法用固定窗口注意力或一致记忆聚合跨帧关联实例，对发声帧与静默帧一视同仁。当声音突然出现或突然停止时，等长窗口反应迟钝，既会漏掉新发声者，也会在声音停止后继续分割静默者，导致身份断裂与误跟踪，这是跟踪迟钝的时间根源。

要理解固定窗口为何在状态跳变处失灵而自适应调节为何能切换记忆与当前线索，可先对照上下两排示意建立直觉。上排共用一条混合波形并以等长窗口处理，下排拆为两路独立波形并引入时间步长调节，两者在中间时刻对左侧人物静默的处理完全不同，下文再依次拆解分离与调制两个模块的具体做法。

[![原论文 Figure 1：Comparison between previous methods and ours.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a1adb14b69c9/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/a1adb14b69c9/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：旧方法与本文方法的对比示意，上排固定窗口对应模糊，下排分离加自适应步长对应精确（原论文 Figure 1）。*

上排标注固定窗口与注意力水平，三列画面共用一条混合波形经查询向量匹配，中部出现状态变化时仍用等长窗口处理。下排把混合波形拆为橙绿两路独立波形，分别对应左侧与右侧 2 位演奏者，中间经时间步长参数调节状态转移。上排在左侧人物已静默时仍误关联并以红色叉号与静音图标标出模糊与迟钝，下排在突变处优先当前线索而在稳定处保持历史连续，因而标为精确与状态感知。

### 从片段到掩膜的完整数据走向与两模块分工

输入为互不重叠的视频片段序列 \(X_{t}\) 与对应音频流 \(A_{t}\)，其中 \(T\) 为序列长度，目标是输出每帧每个实例的掩膜 \(M_{t,i}\)，其中 \(N_{t}\) 为该帧实例数。视频先经预训练主干得到多尺度特征 \(F_{v}^{i}\)，其类型为批量、时间、通道与高宽组成的张量。音频先经分离与编码得到多路特征 \(F_{a}^{i}\)，其类型为批量、时间与通道组成的三维张量，路数 \(N_{a}\) 取为 8，两路特征先进入帧级声音源定位器再进入视频级发声实例跟踪器。

要跟随一路样本从左右两支汇入定位器再进入跟踪器，可对照总体架构图理清张量分支与汇合点。左下分支负责把混合音频拆成多路并编码，中间分支负责像素级精修与帧级查询抽取，右部分支负责结合音频动态做跨帧跟踪，下文按该顺序说明各模块输入输出与冻结边界及推理走向。

[![原论文 Figure 2：Overall architecture of the proposed H2S.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/369cc7ce6470/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/369cc7ce6470/figure-2.png)

> **图片来源：** 原论文 PDF 第 3 页 Figure 2（出版显示裁切）。

*论文图 2：总体架构，左侧声学语义投影器做分离与对应，右侧发声实例跟踪器做动态调制（原论文 Figure 2）。*

左下为声学语义投影器，声音分离输出多条波形再经音频编码器得到 \(F_{a}^{i}\)。中部声音源定位器含像素解码器与变换器解码器，像素解码器输出精修特征 \(\tilde{F}_{v}^{i}\)，分层对应模块把语义聚类映射回空间并与变换器解码器交互得到帧级查询。右部发声实例跟踪器先经视频编码器汇总各帧查询，再经异步动态调制器结合对象查询与音频特征得到精修查询，最后经变换器解码器输出视频查询并与精修特征相乘得到掩膜与类别。

以训练每样本 5 帧为例，批量为 2 时视频张量同时携带批量与时间维度，空间尺寸随短边在 360 像素至 480 像素之间缩放。帧级查询的类型为批量、查询数与通道组成的三维张量，查询数记为 \(N_{q}\)。音频特征在进入调制器前经线性变换对齐通道，并经交叉扫描展平以与已做四向展平的视频查询保持一致，分组卷积与多层感知机提取的门控值经激活后叠加到原始步长，结果直接驱动后续状态空间计算。

训练与推理均为离线全时间上下文方式，依赖未来帧信息，不满足仅用过去帧的在线因果约束，原文明确未在在线设置验证。流程中不存在反向采样，时间方向始终向前。分离指把混合音频显式拆成独立流，融合指用稀疏矩阵乘法在有效位置做音频与视频注意力，两者不是检索式召回。评价口径上平均精度衡量轨迹检测质量，高阶跟踪精度联合衡量检测与关联一致性，帧级定位精度按类别、数量与交并比超过阈值 \(\alpha\) 逐帧判定，三者不可互换。

### 声学语义投影器先分离再分层对应的做法

音频源解耦把纠缠信号显式拆开。做法是采用在 YFCC100M 上预训练的 MixIT 分离模型，先把混合音频分成独立声源，再转成梅尔频谱图并送入在 AudioSet 上预训练的 VGGish 提取特征，得到 \(F_{a}^{i}\)。分离与特征提取在整个训练中保持冻结且只执行一次。与之对照的是用交叉注意力从音频特征抽取查询信息的做法，它没有显式分离监督，增益有限，消融结果也证实了这一点。

分层对应先在语义层建关联再映射回空间。输入为精修视频特征 \(\tilde{F}_{v}^{i}\) 与音频特征 \(F_{a}^{i}\)，先取顶层三阶段特征并分别做均值聚类，得到音频簇与视觉簇，簇数 \(C_{ka}\) 与 \(C_{kv}\) 均取为 8。簇中心点乘除以通道维度平方根得到相关矩阵，再按簇内 token 数加权并做归一化得到重要性分数 \(P\)。随后用 Top-p 算法按概率 \(p\) 过滤，只保留关键跨模态语义关联，\(p\) 由顶层到底层分别取 0.7、0.8 与 0.9。

带读者按原文算一步有助于看清变量去向。设某帧视频 token 与某路音频 token 已归入各自簇，簇中心均为通道维向量，相关值经归一化后得到该音频簇到各视觉簇的重要性分数。Top-p 只保留分数靠前的簇对，再结合音频 token 到簇的映射 \(I_{a}\) 与视频 token 到簇的映射 \(I_{v}\) 经空间映射得到相关索引 \(Index\)。索引类型为整数对，指明哪些音频位置与哪些空间位置允许交互，随后在索引有效位置做稀疏矩阵乘法得到注意力并与视频特征融合。

参数冻结边界清晰，分离模型与音频编码器冻结，分层对应在帧级定位器内多次运行。视频主干与像素解码器、变换器解码器参与更新，音频分支只提供调制与融合所需的动态与内容线索。这种安排使精细声学细节在进入跨模态匹配前得以保留，同类乐器中较弱的一路也不易被较强一路掩盖，这是后续能检出弱尤克里里的前提。

### 异步动态调制器用音频调节状态步长的做法

状态空间模型把输入序列 \(u_{t}\) 经隐状态 \(h_{t}\) 映射为输出 \(y_{t}\)，其中 \(A\) 为状态转移，\(B\) 为输入投影，\(C\) 为输出投影，时间步长参数 \(\Delta\) 控制状态转移快慢。直觉是 \(\Delta\) 较大时模型更看重当前输入以捕捉突变，\(\Delta\) 较小时更保留历史以维持稳定关联。曼巴的选择性扫描使 \(\Delta\)、\(B\) 与 \(C\) 随输入变化，本文选择调制 \(\Delta\) 而不是交换 \(B\) 或 \(C\)，正是要直接控制时间尺度以适应音频与视频的异步差异。

要看清对象查询如何经线性分流得到内容相关参数并与音频分支汇合调制步长，可对照三栏结构图理解数据走向。左栏为整体残差与调制曼巴的嵌套，中栏为门控分支与状态空间分支的拆合，右栏为上一隐状态经调制步长推进为当前隐状态的细节，下文按左中右顺序解释各符号去向。

[![原论文 Figure 4：Structure of the Asynchronous Dynamics Modulator (ADM).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/505250165d2d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/505250165d2d/figure-3.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 4（出版显示裁切）。

*论文图 3：异步动态调制器三栏结构，整体残差、调制曼巴块与音频动态调制状态空间数据流（原论文 Figure 4）。*

左栏为调制器整体，对象查询先经层归一化进入音频动态调制曼巴，再与残差相加并经层归一化与前馈网络输出。中栏为调制曼巴块，箭头自下而上，主路依次经线性、卷积、激活与交叉扫描后进入音频动态调制状态空间，再依次经交叉合并与线性层，最后与另一支路经线性与激活后的输出逐元素相乘。右栏为状态空间数据流，\(Q_{t}\) 经线性分出 \(B\)、\(C\) 与 \(\Delta\)，\(F_{a}^{i}\) 经线性、交叉扫描、分组卷积与多层感知机得到门控值，门控值经激活后与音频特征相乘再加到原始 \(\Delta\) 上形成调制步长。

调制公式的直觉是把视频内部动态与音频动态叠加。当音频分组卷积检测到剧烈变化时，门控值增大并抬高调制步长，模型优先当前帧线索以捕捉新发声或声停。当音频稳定时，门控值较小，调制步长回落，模型更依赖历史连续性以保持身份。\(B\) 与 \(C\) 仍由视频查询的内容决定，只负责内容投影与输出选择，不直接决定遗忘与记忆的快慢，这正是调制时间步长与调制输入输出投影的本质区别。

### 相同主干与预训练下的精度与开销对比

评测在 AVISeg 测试集上进行，指标方向均为越高越好。平均精度衡量轨迹级检测质量，高阶跟踪精度联合衡量检测与关联一致性，帧级定位精度检查每帧预测类别、数量与交并比是否超过阈值 \(\alpha\)，并有静默、单源与多源变体。公平性前提是主表对所有方法采用 ImageNet 预训练 ResNet50 作为视觉主干，另设 COCO 预训练与 Swin-L 主干对照组，音频主干统一为 VGGish，测试短边固定为 360 像素。

下表汇总不同视觉主干与预训练下三组方法的参数量、算力、帧率与三项指标，可先对照 COCO 预训练 ResNet50 一组再看 Swin-L 一组。表格保留原始分组与缺失标记，横向比较时只在同一主干与同一预训练下进行，不跨主干直接判定最优，表后一段集中解释最强收益、代价与未胜出项。

| Method | Ba. | Pr. | Param. | GFLOPs | FPS | FSLA | HOTA | mAP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
|  |  | IN |  |  |  | 42.78 | 61.73 | 40.57 |
| AVISM [14] |  |  | 66.1M | 3049 | 29 |  |  |  |
|  |  | COCO |  |  |  | 44.42 | 64.52 | 45.04 |
|  |  | IN |  |  |  | 42.87 | 62.09 | 42.14 |
| ACVIS [34] | R-50 |  | 138.2M | 2916 | 25 |  |  |  |
|  |  | COCO |  |  |  | 46.48 | 65.12 | 46.68 |
|  |  | IN |  |  |  | 45.96 | 63.32 | 43.21 |
| H2S (Ours) |  |  | 70.7M | 3122 | 26 |  |  |  |
|  |  | COCO |  |  |  | 47.58 | 65.70 | 48.54 |
| AVISM [14] |  |  | 238M | 10920 | 17 | 52.49 | 71.13 | 53.46 |
| ACVIS [34] | Swin-L | COCO | – | – | – | 54.17 | 72.96 | 54.16 |
| H2S (Ours) |  |  | 242M | 10987 | 15 | 55.06 | 72.27 | 55.38 |

在 COCO 预训练 ResNet50 下，H2S 的帧级定位精度为 47.58，高阶跟踪精度为 65.70，平均精度为 48.54。同组 AVISM 对应为 44.42、64.52 与 45.04，ACVIS 对应为 46.48、65.12 与 46.68。在 AVISeg 测试集 COCO 预训练 ResNet50 同组下，H2S 的 mAP 为 48.54，比 AVISM 的 45.04 高 3.50 个点，按表中数值复算相对提升约 7.8%；比 ACVIS 的 46.68 高 1.86 个点，相对提升约 4.0%。原文的 7.8% 与使用 AVISM 作分母一致，不能套用到 ACVIS。开销上 H2S 为 70.7M 参数、3122 GFLOPs 与 26 FPS，相对 AVISM 的 66.1M 参数、3049 GFLOPs 与 29 FPS，算力增加 2.4% 并降低 3 FPS，在 60 帧 480×360 分辨率下测得。

Swin-L 下 H2S 取得 55.06、72.27 与 55.38，在帧级定位精度与平均精度上领先，但高阶跟踪精度 72.27 低于同组 ACVIS 的 72.96，这是展示表中明确的未胜出项。草地上 3 人同时演奏时中间较弱的尤克里里易被吉他掩盖，H2S 能检出而 AVISM 只检出主导吉他。访谈场景中左侧人物在前段说话而右侧人物静默，随后右侧人物接话而左侧人物转入静默，AVISM 在交换后仍分割静默者，而 H2S 只分割当前发声者，异步子集上 H2S 为 46.75 平均精度而 AVISM 低 14.09。

### 消融验证分离、融合与调制各自的增益

本节固定 COCO 预训练 ResNet 主干，逐组隔离声学语义投影器、音频源解耦与调制目标的作用。所有数值均在同一划分下比较，同一指标换基线时另起表述，不跨量纲相减。调制步长的直方图放在最后，用于解释跟踪精度变化的时间原因，各表前后均保留独立说明段以便对照增益来源。

#### 主模块叠加与显式分离的增益

下表给出是否加入声学语义投影器与异步动态调制器的三档结果，可先看帧级定位精度与平均精度的变化再看高阶跟踪精度的变化。序号 1 为不加两模块，序号 2 为只加投影器，序号 3 为两模块全加，表后一段集中解释定位增益与跟踪增益各自的归属。

| Index | ASP | ADM | FSLA | HOTA | mAP |
| --- | --- | --- | --- | --- | --- |
| (1) |  |  | 43.11 | 63.49 | 43.90 |
| (2) | ✓ |  | 46.26 | 63.61 | 47.73 |
| (3) | ✓ | ✓ | 47.58 | 65.7 | 48.54 |

序号 1 不加两模块时帧级定位精度为 43.11，高阶跟踪精度为 63.49，平均精度为 43.90。序号 2 加入声学语义投影器后三项变为 46.26、63.61 与 47.73，原文指出帧级定位精度提升 3.15，平均精度提升 3.83，说明更精确的对应同时改善定位与检测。序号 3 再加入异步动态调制器后三项为 47.58、65.70 与 48.54，其中高阶跟踪精度相对序号 2 提升 2.09，说明动态调制主要改善跨帧关联。

下表隔离音频源解耦的做法，比较去掉解耦、用交叉注意力抽取查询信息与用显式分离的三档设置。三档均保留同一主干与同一训练配置，差异仅在于音频是否显式拆流以及如何交互，表后一段解释为何仅拼接分离特征并不充分。

| Index | Settings | FSLA | HOTA | mAP |
| --- | --- | --- | --- | --- |
| (1) | 𝑤/𝑜ASD | 45.69 | 65.34 | 47.01 |
| (2) | 𝑤/ CA | 46.01 | 65.42 | 47.38 |
| (3) | 𝑤/ ASD | 47.58 | 65.7 | 48.54 |

序号 1 去掉解耦时三项为 45.69、65.34 与 47.01。序号 2 用交叉注意力时三项为 46.01、65.42 与 47.38，有小幅增益但仍明显低于序号 3 用显式分离时的 47.58、65.70 与 48.54。这说明仅把分离特征拼接到基线并不充分，必须经分层对应建立精确跨模态关联才能释放分离信号的潜力，同一增量不重复归因。

#### 调制目标与动态取值的敏感性

下表比较在调制器中调制时间步长、输入投影与输出投影的三档结果，门控更新项分别加到时间步长、输入投影与输出投影上。三档对应调制时间尺度与调制内容的不同假设，表后一段从帧级定位与跨帧跟踪两个角度解释差异。

| Index | Modulate | FSLA | HOTA | mAP |
| --- | --- | --- | --- | --- |
| (1) | Δ | 47.58 | 65.7 | 48.54 |
| (2) | B | 47.18 | 64.46 | 48.24 |
| (3) | C | 46.97 | 64.17 | 47.98 |

调制时间步长的序号 1 三项为 47.58、65.70 与 48.54。调制输入投影的序号 2 三项为 47.18、64.46 与 48.24，调制输出投影的序号 3 三项为 46.97、64.17 与 47.98。调制时间步长在帧级定位精度上仅适度领先，但在高阶跟踪精度上领先 1 单位以上，验证了控制状态转移快慢对异步跟踪的关键作用，多因素同变时只报联合差异。

要理解步长升高与降低分别对应何种视频状态，可对照平均步长直方图与关键帧预测的联动示意。子图甲为按帧平均的调制步长分布，横轴为帧序号而纵轴为平均步长，子图乙为左右两组关键帧的预测结果，下文解释突变帧与稳定帧处步长变化的方向与跟踪效果。

[![原论文 Figure 7：Visualization of the dynamic modulation Δ and predictions under asynchronous audio-visual events.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f97aac828d07/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f97aac828d07/figure-5.png)

*论文图 5：平均调制步长随帧变化的直方图与关键帧预测，突变处升高而稳定处降低（原论文 Figure 7）。*

子图甲中第 15 帧附近柱明显高于周围，第 30 帧附近回落。子图乙左组第 14 帧到第 15 帧声音突然停止，模型立即增大平均步长以捕捉突变并停止跟踪静默对象。右组第 29 帧到第 30 帧声环境稳定，模型减小平均步长以优先历史连续性。例外是稳定期内步长并非恒为最小值，而是随细微动态起伏，说明门控并非二值开关，而是连续调节。

### 离线假设、开销边界与复现前提

方法假设可访问全时间上下文，属于离线实例分割。帧级交互与视频级跟踪都利用未来帧信息，与仅用过去帧的在线因果约束冲突。这意味着离线评估中的双向时间建模不能直接搬到只允许使用历史的因果推理中。原文明确未在在线设置验证，并指出在线适配需把分离模块换为仅用过去帧的流式做法，调制器需加入记忆库保留长程历史并采用因果扫描以避免依赖未来信息，这是当前设计的明确边界。

分离模型的选型存在开放性限制。许多分离方法未完全开源，有的未提供代码，有的未提供预训练权重或原始训练数据，已开源模型的评价数据分布也不统一，从零重训全部候选将带来大量额外训练时间与算力。因此当前框架采用广泛使用的 MixIT 模型，把全面比较各类分离模型列为未来工作，这不属于方法本身的精度缺陷而是评价边界。分离与特征提取模型在训练中保持冻结且仅执行一次，在线化改造需同时替换流式分离与因果化跟踪。

工程选型上精度提升伴随小幅开销。COCO 预训练 ResNet50 下参数量由 66.1M 增至 70.7M，算力由 3049 GFLOPs 增至 3122 GFLOPs，帧率由 29 FPS 降至 26 FPS。Swin-L 下参数量由 238M 增至 242M，算力由 10920 GFLOPs 增至 10987 GFLOPs，帧率由 17 FPS 降至 15 FPS。若部署对延迟敏感，需结合 60 帧 480×360 分辨率的测量条件重新评估吞吐与显存，不宜脱离该条件直接推断其他分辨率下的速度。

外部数据先验的影响在附录中得到排除。同样基于 COCO 预训练 ResNet50 的对照显示，沿用默认权重的平均精度为 48.54，仅在目标数据上重训分离模型后为 48.62，两者相差 0.08，帧级定位精度与跟踪精度的增量分别为 0.23 与 0.15。由于重训需要大量额外时间，原文沿用默认权重，并据此把主要增益归于解耦与动态调制的结构设计，而非外部大规模数据的先验，这明确了归因边界。

显式分离必须配合对应与融合才能生效，直接堆料反而可能下降。同一划分与同一指标下，原方法的平均精度为 45.04，直接拼接分离特征后降至 44.42，而完整框架达到 48.54。帧级定位精度也由 44.42 升至 44.74 再升至 47.58，跟踪精度由 64.52 升至 64.82 再升至 65.70。因此不能把多因素同变下的提升简单归于分离单项，层次对应缺失时分离流无法被视觉端有效利用。

复现前提以原文披露为准。训练采用 AdamW 优化器，基础学习率为 0.0001，在第 32,000 次迭代降为十分之一，共训练 48,000 次迭代，批大小为 2，每样本 5 帧，训练短边在 360 像素至 480 像素随机缩放并做随机水平翻转，测试短边固定为 360 像素。原文称代码将在论文接收后开源并给出链接 <https://github.com/leiyeliu/H2S>，权重与数据是否提供下载原文未明确，系统是否可直接运行原文未说明。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与码率，披露分离流数 \(N_{a}\) 为 8，音频与视觉聚类数均为 8，由顶层到底层 Top-p 取值分别为 0.7、0.8 与 0.9，训练每样本含 5 帧，测试短边固定为 360 像素。
- **训练与评测数据**：AVISeg 基准 926 个视频，覆盖 26 类声音，平均时长 61.4 秒，划分为 616 个训练、105 个验证和 205 个测试视频，音频分离模型在 YFCC100M 预训练，音频编码器在 AudioSet 预训练，视觉主干分别在 ImageNet-1K 与 MS-COCO 预训练。
- **算力与训练耗时**：2 张 RTX 6000，训练共 48,000 次迭代，在第 32,000 次迭代将学习率降低为十分之一，批大小为 2。
- **核心超参数与配置**：AdamW 优化器，基础学习率为 0.0001，批大小为 2，每样本 5 帧，训练短边在 360 像素至 480 像素随机缩放，损失权重 \(\lambda_{frame}\) 为 1、\(\lambda_{video}\) 为 1、\(\lambda_{sim}\) 为 0.5。
- **推理速度与部署开销**：COCO 预训练 ResNet50 下参数量 70.7M，算力 3122 GFLOPs，帧率 26 FPS，在 60 帧 480×360 分辨率下相对 AVISM 增加 2.4% 算力并降低 3 FPS，Swin-L 下参数量 242M，算力 10987 GFLOPs，帧率 15 FPS。
- **开源产物与协议状态**：原文提到代码将在论文接收后开源并给出 <https://github.com/leiyeliu/H2S>，权重与数据是否提供下载原文未明确，系统是否可直接运行原文未说明。
- **附录与补充材料要点**：所见附录包含分层对应聚类数与 Top-p 取值、在 AVSS 上的零样本泛化、调制目标取时间步长与输入输出投影的对照、MixIT 在目标数据集重训的对照与直接拼接分离特征的对照，以及分离模型开放性不足的补充说明。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在同一 COCO 预训练 ResNet50 条件下 mAP 达 48.54 较 AVISM 的 45.04 相对提升 7.8%，HOTA 与 FSLA 同步领先且异步子集优势显著。

- 核心优势：直接消融显示加 ASP 使 mAP 由 43.90 升至 47.73，再加 ADM 使 HOTA 由 63.61 升至 65.70，显式分离与 Δ 调制增益可核对。

- 主要短板：静默子组 FSLAn 为 30.83 低于 AVISM 的 32.22，全面最优表述不成立且动态偏向当前疑致无声帧过检。

- 主要短板：结论仅限可访问未来帧的离线 AVIS，未验证在线因果跟踪，记忆库加因果扫描仅为推测性路径。

- 主要短板：附录承认未系统比较不同分离模型且沿用默认 MixIT 权重，重训增益仅 0.08，分离增益来源待厘清。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
