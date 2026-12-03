---
title: "Accelerating Inference in Diffusion and Flow-Matching Models: A Cross-Task Survey from Sampling to System Execution"
date: 2026-12-02
draft: false
tags: [视频生成, 音频生成, 扩散模型, 流匹配]
categories: [论文速递]
description: "针对扩散与流匹配模型多步迭代带来的评估次数单步计算显存搬运与系统调度耦合瓶颈，该综述按成本目标归纳五类加速并延伸至离散语言扩散，以核加速 13.7 倍而端到端仅 2.2 倍等证据说明省算力须经关键路径才能兑现，代价是质量容差校准训练与硬件适配。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.40667"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "扩散与流匹配模型推理加速的跨任务综述"
paper_digest_original_title: "Accelerating Inference in Diffusion and Flow-Matching Models: A Cross-Task Survey from Sampling to System Execution"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.40667v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.40667v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.40667v1.pdf"
paper_digest_primary_task: "视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"task","id":"task.audio-generation","label":"音频生成"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.flow-matching","label":"流匹配"}]
paper_digest_primary_method: "扩散模型"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "综述"
paper_digest_one_sentence: "针对扩散与流匹配模型多步迭代带来的评估次数单步计算显存搬运与系统调度耦合瓶颈，该综述按成本目标归纳五类加速并延伸至离散语言扩散，以核加速 13.7 倍而端到端仅 2.2 倍等证据说明省算力须经关键路径才能兑现，代价是质量容差校准训练与硬件适配。"
paper_digest_reader_sections: [{"heading":"多步迭代为何难以同时压住延迟与质量","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五类加速手段如何分担不同成本项","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"采样轨迹压缩怎样减少评估次数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"注意力稀疏与跨步复用如何削减单步计算","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"压缩量化与离散语言推理如何改变执行路径","index":5,"kind":"component","roleLabel":"核心机制"},{"heading":"跨任务证据显示加速收益何时兑现","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"在什么前提下选用何种加速组合","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Data Science & Artificial Intelligence Research Institute, China Unicom","Unicom Data Intelligence, China Unicom"],"name":"Huanlin Gao"},{"affiliations":["Data Science & Artificial Intelligence Research Institute, China Unicom","Unicom Data Intelligence, China Unicom","National Key Laboratory for Novel Software Technology, Nanjing University"],"name":"Yantao Li"},{"affiliations":["Data Science & Artificial Intelligence Research Institute, China Unicom","Unicom Data Intelligence, China Unicom"],"name":"Shuting Liu"},{"affiliations":["Data Science & Artificial Intelligence Research Institute, China Unicom","Unicom Data Intelligence, China Unicom"],"name":"Xueqiang Guo"},{"affiliations":["Data Science & Artificial Intelligence Research Institute, China Unicom","Unicom Data Intelligence, China Unicom"],"name":"Xinpei Su"},{"affiliations":["Data Science & Artificial Intelligence Research Institute, China Unicom","Unicom Data Intelligence, China Unicom"],"name":"Fang Zhao"},{"affiliations":["Data Science & Artificial Intelligence Research Institute, China Unicom","Unicom Data Intelligence, China Unicom"],"name":"Kai Wang"},{"affiliations":["Data Science & Artificial Intelligence Research Institute, China Unicom","Unicom Data Intelligence, China Unicom"],"name":"Shiguo Lian"}]
paper_digest_abstract_sha256: "d4c55071f0e83e84df5fddc934c9993bdfef826860cfdd31b60b8ff6f51ab245"
paper_digest_sidecars: {"citation.bib":{"sha256":"ff26bb7c1d4049815f46bf4b38f230f962ce21f3a0ab018b4397005b7e41fa3c","url":"/audio-research-portal/client/papers/2026-12-02/2611-40667/citation.bib"},"citation.json":{"sha256":"1d76ba296a6651a2a143a47dce0d1fddb829ac6f6acb2356c4339240a55d6e28","url":"/audio-research-portal/client/papers/2026-12-02/2611-40667/citation.json"},"citation.ris":{"sha256":"adc33eba491ddd72274256861e53a0dd3f96e60aace6f87d93f95c1392ff0600","url":"/audio-research-portal/client/papers/2026-12-02/2611-40667/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8ece30e7585356485e1cf19747ce85ebb9247d0243c5f3b9c288aeaa8262ee07","url":"/audio-research-portal/client/papers/2026-12-02/2611-40667/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7a468b2b13a30ebe6dbbc74decb3d992b8687a560b36b91a7906439edd50bd0d"
paper_digest_api_reader_plan_sha256: "75f8a11b9def3f029da5e8b5b5bf1b9defce6b939e3d74a69f139a6b91b89ba8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6280f4321fcffcb3cbf9a097c320eccab59c8ce742660d8a3f908f0cda37eed4"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "daab9dfc887d755d8c3c95bf477566dbd5ee6b0439c0cdf57759753c5342b1c0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9964ee85a99281690cd484aa283e8fc374a4301511a1c29aaa0b121a46aa18c3"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ab25be0e6a1e5c5aa37ae45179327e98da5c6d83ebc7e6c7b483ad4682201864"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 扩散与流匹配模型推理加速的跨任务综述

> 英文题目：*[Accelerating Inference in Diffusion and Flow-Matching Models: A Cross-Task Survey from Sampling to System Execution](https://arxiv.org/abs/2611.40667v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频生成](/audio-research-portal/papers/?concept=task.video-generation)；[音频生成](/audio-research-portal/papers/?concept=task.audio-generation)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.1/10** | 创新 6.5/10 | 技术严谨 5.5/10 | 实验充分 6.2/10 | 清晰度 7.1/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 4.8/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Huanlin Gao：Data Science & Artificial Intelligence Research Institute, China Unicom；Unicom Data Intelligence, China Unicom
- Yantao Li：Data Science & Artificial Intelligence Research Institute, China Unicom；Unicom Data Intelligence, China Unicom；National Key Laboratory for Novel Software Technology, Nanjing University
- Shuting Liu：Data Science & Artificial Intelligence Research Institute, China Unicom；Unicom Data Intelligence, China Unicom
- Xueqiang Guo：Data Science & Artificial Intelligence Research Institute, China Unicom；Unicom Data Intelligence, China Unicom
- Xinpei Su：Data Science & Artificial Intelligence Research Institute, China Unicom；Unicom Data Intelligence, China Unicom
- Fang Zhao：Data Science & Artificial Intelligence Research Institute, China Unicom；Unicom Data Intelligence, China Unicom
- Kai Wang：Data Science & Artificial Intelligence Research Institute, China Unicom；Unicom Data Intelligence, China Unicom
- Shiguo Lian：Data Science & Artificial Intelligence Research Institute, China Unicom；Unicom Data Intelligence, China Unicom

## 📌 核心摘要

**问题与瓶颈：** 扩散模型与流匹配模型以迭代精炼从噪声生成结构化样本，单次生成常需多次神经网络评估。原文将端到端延迟分解为条件编码、逐次评估耗时、解码与暴露的传输调度开销，指出评估次数、单步处理的 token 规模、激活与注意力访存及多卡通信构成耦合瓶颈。图像生成强调空间细节与提示对齐，视频生成增加运动与长时一致性，音频生成要求时域连续与条件对齐，3D 生成要求几何与多视角一致，世界模型与联合多模态还引入交互反馈与跨流同步。仅压缩步数常无法等比转化为延迟收益，高分辨率或长序列下单步成本、解码与通信仍主导关键路径，不同任务可容忍的近似也并不相同。

**核心思路与方法架构：** 与聚焦单一机制的既有综述不同，本文提出以成本目标划分的五类机制框架，并单独处理离散扩散语言模型的并行承诺与状态复用问题，以任务依赖作为可迁移性判据。以文本条件潜变量去噪为例，编码器先将样本映射为潜变量，同一去噪主干在不同噪声水平被反复调用，注意力稀疏与 token 裁剪减少单步交互，跨步缓存与历史键值复用跳过稳定计算，量化剪枝与紧凑潜表示降低存储与算术，输入输出感知内核、卸载预取与分布式调度再压缩暴露的访存与通信。求解器与蒸馏改变访问的状态序列与评估次数，稀疏复用与压缩改变单步耗时，系统执行改变开销是否落在关键路径，冻结与更新边界以及离线标定与在线刷新策略随机制而异。

**关键实验与核心代价：** 本文未做新实验，所有数值均转引原报告，适配成本与推理性能分开记录。在同一 CogVideoX-5B、单张 A800、批量为 1 的 W4A6 量化设置下，S2Q-VDiT 的成像质量得分为 60.75，高于同存储同延迟的 PTQ4DiT 的 43.54，并接近浮点基线的 61.80，两者延迟分别为 203.2 s 与 203.1 s，模型存储同为 2.633 GB。同一负载下浮点与 W4A6 模型的存储分别为 10.375 GB 与 2.633 GB，推理内存从 15.801 GB 降至 10.145 GB，延迟从 259.2 s 降至 203.2 s，说明低比特主要压缩存储与访存而非无损恢复质量。跨请求复用侧的收益更依赖命中率，NIRVANA 在生产负载上实现 19.8% 端到端延迟下降与 21% GPU 计算减少，缓存命中的峰值加速不能直接等同于平均吞吐收益。

**适用边界与深读导览：** 结论成立要求基线、负载、精度、批量、硬件与计时边界完全对齐，并以任务适配的质量容限与一致性诊断为前提，未覆盖闭环世界模型动作反馈、长程重访记忆与跨流同步失效等部署场景。压缩与复用在新检查点、采样器、分辨率或运动强度下需重标定，跨请求复用还受命中率、探针开销与条件泄露约束。欲深究高斯扰动与流匹配目标、延迟分解与缓存误差界等公式含义，可查阅下文第 2 章预备知识与第 4 章至第 9 章按机制展开的对比分析。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多步迭代为何难以同时压住延迟与质量

扩散与流匹配模型把生成看作从噪声状态出发的多步细化过程，每一步都要调用一次去噪网络。对刚入门的读者，可以把延迟理解为评估次数与单次评估耗时相乘，再加上编码解码与数据搬运。当输出变长或分辨率提高，序列长度与注意力交互迅速膨胀，显存占用与通信开销也会上升。单纯减少步数并不保证端到端更快，因为单步可能依然处理很长的时空上下文。

已有综述从不同切面整理效率问题，缓存视角区分静态与动态策略，生命周期视角覆盖设计训练与部署，视频视角强调蒸馏注意力与复用。本篇综述把重点放在跨任务推理阶段，按成本目标划分 5 类机制，并单独讨论离散语言扩散。下表对照四项相关综述的范围与侧重，帮助定位本篇的增量。

| Survey | Scope | Emphasis |
| --- | --- | --- |
| Cache survey (Liu et al., 2025b) | Cross-task caching | Static and dynamic cache policies |
| Efficient diffusion (Ma et al., 2025e) | Model lifecycle | Model design, training, inference, deployment |
| Video diffusion (Shao et al., 2026) | Video inference | Distillation, attention, compression, reuse |
| This review | Cross-task inference | Five cost targets, transfer limits, dLLMs |

对照可见，前三项综述分别聚焦缓存策略，模型全流程，以及视频推理中的蒸馏与压缩复用。本篇综述的差异在于以成本目标为分类依据，把系统执行与模型改动分开，并明确讨论迁移限制与离散语言扩散。这种划分避免把不同来源的加速混为一谈，也为后文比较适用条件打下基础。对音频读者而言，关键启示是同一机制在不同表示与依赖下效果不同，不能直接套用图像视频的结论。

不同任务的成本来源与质量约束并不相同，图像强调空间细节与条件对齐，视频还要保持运动与时间一致，音频则受时长时域上下文与解码影响，三维与世界模型又引入几何与交互动态。下表把 6 类任务的主要开销与质量要求并列，帮助读者在比较方法时固定评价维度。对音频研究者来说，连续性可懂度与对齐方式是不能被图像指标替代的。

| Task | Main cost sources | Quality constraints |
| --- | --- | --- |
| Image | Resolution, latent size, denoiser calls | Detail, layout, condition alignment |
| Video | Space–time context, memory, communication | Motion, temporal consistency, drift |
| Audio | Duration, temporal context, decoding | Continuity, fidelity, alignment |
| 3D | Representation size, geometry, rendering | Topology, shape, view consistency |
| World modeling | Rollout horizon, recurring inference | State consistency, useful dynamics |
| Joint multimodal | Stream processing, fusion | Synchronization, semantic consistency |

该表的作用是分析框架而非实测瓶颈排序，原文明确指出各行是比较方法的考虑维度，不是断言某种开销在所有模型中占主导。世界模型可能生成视频，多模态输出也可能包含音频图像，因此标签允许重叠。评估时需要同时报告工作量与资源实现，并区分条件编码去噪解码与额外暴露时间。对 1 秒音频例子而言，时长翻倍会同时增加序列长度与解码负担，这是与图像最直接的区别。

### 五类加速手段如何分担不同成本项

全文把加速手段按主要削减的成本归为 5 类，采样与轨迹优化减少评估次数，注意力与稀疏减少单次交互，缓存与复用替代重复计算，压缩与低精度降低数值与结构开销，系统与并行重组执行与调度。分类依据是机制首先改变哪一项成本，实际部署常组合多类。理解这一划分后，读者可以把每篇方法映射到方程中的对应项，而不是比较孤立的最大加速比。

下表把 5 类机制的目标成本与主要权衡并列，采样轨迹关注质量与训练校准，注意力稀疏关注依赖覆盖与路由开销，缓存复用关注状态漂移与刷新开销，压缩精度关注保真与硬件支持，系统并行关注协同与资源代价。阅读时应把每一行的收益与代价一起记录，避免只记录加速倍数。对音频而言，时间连续性决定了哪些近似更容易被察觉。

| Mechanism | Cost target | Main trade-off |
| --- | --- | --- |
| Sampling and trajectories | Evaluations and trajectory | Quality, training or calibration |
| Attention and sparsity | Token interactions | Dependency coverage, routing cost |
| Caching and reuse | Repeated state computation | State drift, refresh overhead |
| Compression and precision | Arithmetic, model or latent size | Fidelity, hardware support |
| Systems and parallelism | Execution and data movement | Coordination, resource cost |

该表把机制与总延迟分解中的对应项联系起来，轨迹类主要改变评估预算或访问状态，稀疏复用与压缩主要改变单次评估耗时，系统类改变暴露的搬运通信与调度等待。组合使用时会同时改动多项，因此不能把各篇报告的最大值直接相乘。原文强调延迟与峰值显存是两个独立目标，参数量下降不代表激活瓶颈消失，缓存省算力却可能增加常驻存储。

下面示意总览了 5 类机制的执行位置，从左到右依次是轨迹优化，注意力稀疏，缓存复用，模型压缩，以及系统执行。请沿箭头观察主路径，注意每类减少的是评估次数还是单次工作量，以及交换块表示的逻辑通信含义。该图只说明机制而不代表实测加速，准备条件与质量代价因具体方法而异。对初学者先分清省次数与省单步的区别很有帮助。

[![原论文 Figure 1：Five complementary mechanisms for diffusion inference acceleration.](https://arxiv.org/html/2611.40667v1/acceleration_overview.svg)](https://arxiv.org/html/2611.40667v1/acceleration_overview.svg)

*论文图 1：五类加速机制总览，从减少评估次数到重组多卡执行（原论文 Figure 1）。*

观察图像细节，第一幅面板用教师到少步模型的箭头表示蒸馏，底部时间线从密到疏表示求解器与时刻表优化。第二幅用稠密网格到选中网格的箭头表示只算允许的交互。第三幅用刷新与复用标记区分重算与沿用。第四幅用高比特到低比特与原始到压缩模型的箭头区分精度与结构。第五幅用 4 个 GPU 围绕交换块表示划分交换与同步。全部面板共同说明省算力不等于省时间，执行路径决定最终收益。

### 采样轨迹压缩怎样减少评估次数

以 1 秒音频片段为贯穿例子，波形先经编码器映射为隐变量序列，去噪网络在该序列上反复评估，解码器再重建波形。原文未披露音频采样率帧率与隐维度，因此这里只讲形状变化方向而不编造具体维度。例如 DDIM 在 CIFAR-10 上 100 步时 FID 为 4.16，20 步时升至 6.84。流式部署需分开报告首块延迟稳态帧率与全片耗时，才能判断求解器与蒸馏各自改了哪一段。

为比较不同采样设计，原文用评估次数作为算法工作量的代理。设标称采样步数为 \(S\)，第 \(k\) 步的去噪调用次数为 \(n_k\)，两者乘加即得总评估次数。该计数区分标称步数与实际调用，容纳多阶段规则与条件分支的差异。下式给出定义，后一段将解释其直觉与极端情形。对音频 1 秒例子而言，步数减半而单步处理长序列时，总耗时未必减半。

\[\mathrm{NFE}=\sum_{k=1}^{S}n_{k},\]

该式的直觉是把轨迹长度与每步开销分开，\(S\) 刻画访问了多少个噪声水平，\(n_k\) 刻画每步为提高精度付出的额外调用。当 \(S\) 取 1 而 \(n_k\) 也为 1 时，单次前向即完成生成，但学生容量与监督偏差会限制保真。例如渐进蒸馏在 2 步 4 步 8 步时 FID 为 4.51 3.00 2.57，1 步时恶化到 9.12。该计数直接驱动分类，高效采样保持主干冻结而改 \(S\) 与 \(n_k\)，蒸馏则训练新映射把 \(S\) 压到个位数。

下图把采样加速分为三列，左列是同一去噪器的时刻表优化，中列是多步教师到少步学生的蒸馏，右列是路径几何与阶段切换。请先看每列底部标注的改动对象，再看箭头表示的状态转移方向。该图帮助区分改数值更新与改训练目标的区别，初学者可对照后文方法归位。注意右列虚线参考路径与实线重构路径的曲率差异。

[![原论文 Figure 5：Sampling-step and trajectory acceleration.](https://arxiv.org/html/2611.40667v1/chapter_04_sampling_overview.svg)](https://arxiv.org/html/2611.40667v1/chapter_04_sampling_overview.svg)

*论文图 5：采样加速三路径，时刻表优化蒸馏与轨迹重构对照（原论文 Figure 5）。*

观察图像细节，左列上下两条时间线分别标出参考时刻与优化时刻，箭头从高噪声指向低噪声，底部注明求解器与时刻表选择。中列用冻结教师方块指向训练学生方块，上方多步链条压缩为下方少步链条。右列用虚线弧线表示原始弯曲路径，实线表示拉直后的重构路径，两端连接网格示意表示阶段转换。全部三列共同说明省评估次数有 3 条不同路径，分别对应改更新改目标与改路径。

### 注意力稀疏与跨步复用如何削减单步计算

当分辨率或时长增加，每次去噪要处理的隐记号数随之增长，稠密自注意力的交互项随序列长度平方增长。对视频与长音频而言，时空上下文使单步耗时与显存迅速上升。例如 DeepCache 在 Stable Diffusion v1.5 上报告 2.3 倍加速，代价是条件对齐分数小幅下降。注意力加速通过固定窗口按需选块减少交互，缓存复用则利用相邻步骤特征变化缓慢来跳过部分计算，两者前提不同。

为刻画复用的理论节省，原文给出示意性计算模型。设 \(c_{t,l}\) 为时刻 \(t\) 模块 \(l\) 在当前执行形状下的开销，\(m_{t,l}\) 为是否执行的二值开关，\(C_{manage}\) 汇总读写预测与调度开销。该模型固定采样网格为每步一次评估，多评估采样可按次展开。下式给出完整计算与复用计算的对照，后一段解释其含义与边界。对 1 秒音频例子，跳过深层语义特征而更新浅层细节即对应关断部分开关。

\[C_{\mathrm{full}}=\sum_{t,l}c_{t,l},\qquad C_{\mathrm{reuse}}\approx\sum_{t,l}m_{t,l}c_{t,l}+C_{\mathrm{manage}},\]

该式的直觉是复用收益等于被关断模块的开销之和减去管理代价，只有当管理探针远便宜于跳过的计算时才有净收益。当全部开关为 1 时退化为完整计算，当刷新间隔过大或特征导数较大时，缓存误差会沿轨迹放大。多数缓存策略无需重训，学习型路由需离线画像与在线探针。例如 LeMiCa 在 Latte 上报告 2.9 倍加速，SVD-Cache 与 TaylorSeer 在相同计算量下延迟分别为 7.62 秒与 7.46 秒。下游比较应区分模型级阈值与记号级策略，后者要求后端把掩码转为可执行工作量。

下图展示 3 条复用路径，左列是跨步特征的刷新与复用，中列是注意力输出或键值状态的沿用，右列是跨帧跨条件跨请求的重叠上下文复用。请先看每列标注的复用对象，再看字母标记表示的沿用位置。该图帮助区分省重复前向省历史重建与省跨请求重算，初学者可对照刷新策略理解有效性条件。

[![原论文 Figure 9：Three routes to computation reuse.](https://arxiv.org/html/2611.40667v1/chapter_06_caching_overview.svg)](https://arxiv.org/html/2611.40667v1/chapter_06_caching_overview.svg)

*论文图 9：三条复用路径，跨步特征注意力状态与跨请求复用（原论文 Figure 9）。*

观察图像细节，左列三行方块表示相邻步骤的特征，箭头指向标有复用符号的方块，底部区分刷新与复用。中列用键与值方块的箭头表示缓存状态向后传递到新步骤或新帧。右列用早期输入与新输入的重叠片段表示可复用区间，缓存方块指向复用片段。该图共同说明复用的有效性取决于输入变化后状态是否依然成立，运动遮挡与条件变化是常见的失效来源。

### 压缩量化与离散语言推理如何改变执行路径

压缩与系统执行决定单步节省能否到达用户。降低数值精度改变操作数的表示与搬运，剪枝分解与小学生改变实际执行的网络，紧凑隐表示则减少每次评估的输入长度。例如 S2Q-VDiT 在 CogVideoX-5B 上模型存储从 10.375 GB 降至 2.633 GB，延迟从 259.2 秒降至 203.2 秒。量化感知恢复中适配器训练与敏感参数更新的监督与推理开销不同，系统侧还需处理分辨率与截止时间差异。

离散语言扩散与连续扩散的关键差异在于并行提交的独立性假设。设 \(c\) 为当前可见上下文，\(x_i\) 与 \(x_j\) 为两个未定位置，联合条件分布一般不等于各自边缘分布的乘积。该式点出同时提交多个记号的风险，后一段将解释其直觉与验证机制。对文本生成而言，答句先定而推导未稳即是典型反例。因此需要排序验证与回退机制。

\[p(x_{i},x_{j}\mid c)\not\equiv p(x_{i}\mid c)\,p(x_{j}\mid c).\]

该式的统计直觉是记号间存在依赖，同时按边缘分布采样会忽略协同约束，可能先提交高置信答案而留下支撑计算未定。当依赖很弱时并行提交接近安全，当长距离推理依赖很强时则容易出现不一致。下游机制包括按不确定性排序提交，用奖励或注意力引导顺序，以及用投机验证或可撤销更新来检查候选。提交宽度与验证开销共同决定实际加速，单纯增加每轮提交数并不保证更快。例如轨迹级投机在作者实验中相对 Fast-dLLM 实现 1.3 倍加速，但需计入候选拒绝与缓存维护开销。

下图从左到右展示离散语言推理的 5 组机制，依次是并行提交与修订，状态复用与选择计算，投机验证与自回归协作，模型适配与低精度，以及系统执行与服务。请先看每组顶部标题，再看问号标记的未定位置与箭头表示的刷新验证方向。该图帮助区分省轮次与省每轮工作量的不同来源。请结合后文对照理解。

[![原论文 Figure 15：Mechanisms for efficient diffusion language model inference.](https://arxiv.org/html/2611.40667v1/chapter_09_dllm_overview.svg)](https://arxiv.org/html/2611.40667v1/chapter_09_dllm_overview.svg)

*论文图 15：离散语言推理五组机制，并行提交复用验证与服务（原论文 Figure 15）。*

观察图像细节，第一组用问号方块到字母方块的箭头表示每轮更新多个位置，修订箭头表示回退。第二组用键值方块的下行箭头表示只刷新变化位置。第三组用草稿块到已验证前缀的箭头表示提出与验证。第四组用基础到适配模型的箭头与步数压缩线表示少轮或低精度。第五组用多请求分轮调度的箭头表示批处理与执行。该图共同说明已提交记号的表示仍可能变化，前缀缓存与块内复用需要各自的成立条件。

### 跨任务证据显示加速收益何时兑现

严格的效率比较需要同时报告工作量与实现效果，评估次数与操作数解释算法改动，延迟吞吐与峰值显存描述在给定平台上的兑现。实时或流式生成还要区分首个输出延迟与稳态速率，多卡结果必须注明设备数量与通信条件。原文强调加速比只在基线检查点输入尺寸采样器精度批量硬件与计时边界固定的前提下有意义，去噪器计时与端到端计时不可混用。

为避免把核加速直接当作应用加速，原文给出顺序工作负载的延迟分解。设 \(T_{condition}\) 为条件编码耗时，\(\tau_j\) 为第 \(j\) 次评估的本地计算与访存耗时，\(T_{decode}\) 为解码耗时，\(T_{exposed}\) 为未被计入的额外搬运协同耗时。该式是记账框架而非普适预测子，后一段解释其用法与异步情形。对 1 秒音频例子，编码解码占比会随压缩倍数变化。

\[T_{\mathrm{total}}=T_{\mathrm{condition}}+\sum_{j=1}^{K}\tau_{j}+T_{\mathrm{decode}}+T_{\mathrm{exposed}},\]

该式的物理直觉是总时间由串行链条决定，任一未被加速的固定部分都会限制端到端收益。若不变部分占比为 \(p\) 而可加速部分加速 \(r\) 倍，理想整体收益为分式形式。当异步执行存在重叠时，必须在关键路径上度量而不能重复相加。该分解的下游用途是定位瓶颈，线性投影变快后注意力归一化或格式转换可能成为新瓶颈，文本编码或变分自编码器解码也可能主导最终延迟。

下表总结 3 个跨任务问题的证据与结论，分别回答何种机制可迁移，何种依赖必须保留，以及省下的工作量有多少到达用户。证据包括图像特征缓存视频历史键值与语言块内键值，流式视频的首延迟与帧率，以及混合注意力核加速与端到端加速的落差。阅读时请注意该表是定性归纳而非性能榜单，具体数值需回到各章节的受控比较。

| Question | Evidence | Finding |
| --- | --- | --- |
| What transfers? | Feature reuse and KV reuse | Cached state must stay valid. |
| What must survive? | Few-step images, streaming video | Video must preserve motion. |
| What reaches users? | SLA: 13.7× kernel, 2.2× end to end | Gains depend on the critical path. |

该表的含义是缓存状态必须在新输入下保持有效，视频必须在保真之外保留运动，核级加速在关键路径上会被大幅稀释。原文以混合注意力在视频模型上核加速 13.7 倍而端到端仅 2.2 倍为例，说明编码解码与调度不可忽略。多数引用结果缺少方差与置信区间，人工听测与神经代理指标时有背离，短片段平均可能掩盖长时漂移。至少有一个反例需要留意，渐进蒸馏在单步时质量明显下滑，说明减少评估次数存在下限。

### 在什么前提下选用何种加速组合

这些结论成立需要满足若干前提，基线检查点与输入尺寸固定，采样器引导强度与计数规则一致，硬件批量与计时边界明确。对音频而言，还需固定时长与解码器配置，并用连续性可懂度与对齐指标补充分布距离。脱离这些前提比较加速比容易误导，跨论文的最大值更不能直接相乘。组合系统应先定位端到端瓶颈，再通过每次只改一处的对照确认边际收益。

仍有未验证的部署情形需要留意，闭环世界模型中压缩误差会改变下一步动作的条件，多流同步生成中各流各自合理而相对时序可能漂移。原文指出压缩部分尚无这两类场景的直接评估，需要匹配的动作回放与跨流同步测试。长时生成还要回放平稳突变与延迟重访序列，在相同显存预算下同时记录首延迟尾延迟与长期一致性。

复现核对方面，本文是综述而非新模型论文，不提供统一代码权重与一键运行流程。每种方法应视为独立工作去查阅原文说明与附录细节。复现时建议记录检查点准备成本，采样网格分支计数，输出形状批量设备内核与卸载策略，并区分模型存储峰值显存与算子耗时。附录内容与公开状态以原文披露为准，这里不做额外断言。

工程选型上，若主干不能重训可先优化求解器与时刻表，若需个位数评估或交互延迟则考虑少步蒸馏或原生少步训练，当分辨率表示或长时结构占主导时再引入分阶段生成缓存与系统协同。对 1 秒音频原型，建议先固定评估次数与解码边界测出瓶颈，再决定是压步数还是压单步，最后在目标质量容差下联合调整刷新与精度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露统一采样率帧率步长码率与前瞻延迟，任务对比以时长时域上下文与解码为音频成本来源
- **训练与评测数据**：综述覆盖图像视频音频三维世界模型与多模态任务，方法条目 304 项对应 303 个引用，任务分配 338 项，视频 139 项图像 127 项，离散语言 31 项
- **算力与训练耗时**：原文未披露统一训练硬件，多处引用以 A100 H100 A800 为例，如 768 像素两步至四步约 32 A100 小时，低延迟多在 H100 上测得
- **核心超参数与配置**：优化器学习率批量等超参因方法而异，采样侧关键量为标称步数每步评估数引导强度与时刻表，压缩侧为位宽分组与校准状态覆盖
- **推理速度与部署开销**：延迟吞吐显存因负载而异，如混合注意力核加速 13.7 倍而端到端 2.2 倍，五十步 33.85 秒降至 14.46 秒，单步千像素生成约 0.1 秒
- **开源产物与协议状态**：本文为综述未提供统一代码权重数据与可运行系统，每种方法需查阅原文获取公开说明，不做已开源断言
- **附录与补充材料要点**：原文未设独立附录说明，补充细节分散于各章节校准与消融讨论，复现需核对检查点采样器分支计数与计时边界

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：综述 | [arXiv 原文](https://arxiv.org/abs/2611.40667v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（综述）：创新 16% · 严谨 18% · 实验 14% · 清晰 20% · 影响 22% · 复现 6% · 工程 4%（开源上限加分 +0.3）

- 核心优势：以NFE计数与延迟分解统一比较口径，将五类机制映射到不同成本项并揭示采样复用量化耦合关系。

- 核心优势：在同一CogVideoX-5B单A800批量1设置下保留同位宽低分对照，区分存储压缩收益与质量恢复机制差异。

- 主要短板：文献库仅源自相关综述与引用论文，缺乏系统检索去重协议且多标签多重计数易误读为成熟度。

- 主要短板：跨文FID与延迟比较基线硬件不一致，跨请求复用命中率与长程记忆保持缺统一工作负载端到端验证。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
