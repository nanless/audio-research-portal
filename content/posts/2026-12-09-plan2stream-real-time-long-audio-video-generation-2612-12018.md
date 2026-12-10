---
title: "Plan2Stream: Real-Time Long Audio-Video Generation with Continuous Planning"
date: 2026-12-09
draft: false
tags: [音视频生成, 视频生成, 知识蒸馏, 实时处理]
categories: [论文速递]
description: "针对长流式生成中大块连贯与小块低延迟的矛盾，Plan2Stream 以并发的粗规划与细合成结合滚动窗口与对齐位置编码实现未来引导，并以音视频混合蒸馏将两阶段压缩至 4 步，在 10 秒至 180 秒评测中保持质量并在 4 卡上达到 960×544 下 24.12 FPS 的端到端吞吐，代价是训练依赖内部数据且部分长尾任务并非全面最优。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12018"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "连续规划如何实现长时音视频流的实时合成"
paper_digest_original_title: "Plan2Stream: Real-Time Long Audio-Video Generation with Continuous Planning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12018v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12018v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12018v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"task","id":"task.video-generation","label":"视频生成"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.9
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对长流式生成中大块连贯与小块低延迟的矛盾，Plan2Stream 以并发的粗规划与细合成结合滚动窗口与对齐位置编码实现未来引导，并以音视频混合蒸馏将两阶段压缩至 4 步，在 10 秒至 180 秒评测中保持质量并在 4 卡上达到 960×544 下 24.12 FPS 的端到端吞吐，代价是训练依赖内部数据且部分长尾任务并非全面最优。"
paper_digest_reader_sections: [{"heading":"长流式音视频生成的延迟与连贯性矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"并发规划与合成的双阶段统一架构","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"滚动规划窗口与计划对齐旋转位置编码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"因果适配与音视频混合在策略蒸馏","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"短片与长流质量、人工偏好与实时吞吐","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"未来引导、坐标对齐、块大小与训练进程的消融证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现核对与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Lin Zhao"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xinru Jiang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Zhengang Li"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hyeonho Jeong"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Hongwu Peng"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Haoran You"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Ohiremen Dibua"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yan Kang"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Xue Lin"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Yifan Gong"}]
paper_digest_abstract_sha256: "1637cac645970fc15da5e1578767c1a490e5ca41ac17fa74c76b98bdb182da8a"
paper_digest_sidecars: {"citation.bib":{"sha256":"6fc1f7bbdb9fcafaffa3eaa841fd29c9187f16b976c35a3e84dd9eb64500ae49","url":"/audio-research-portal/client/papers/2026-12-09/2612-12018/citation.bib"},"citation.json":{"sha256":"c0faa352db15ed8c1d7a23b30590758340ecd7df17b1476c230e25539ab00cdd","url":"/audio-research-portal/client/papers/2026-12-09/2612-12018/citation.json"},"citation.ris":{"sha256":"87765b70f29a25d976058e4905bfb867211a5eaeca1f947ec4e5dfcff4006138","url":"/audio-research-portal/client/papers/2026-12-09/2612-12018/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7f700c139eabe1f5db428ec6ef02aaed1d1a924456f14959ee884fb069766616","url":"/audio-research-portal/client/papers/2026-12-09/2612-12018/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b60799c77063a14faebcf8bda1cff0e04ad99eb849d4fbfb30d7132453fa4c03"
paper_digest_api_reader_plan_sha256: "5456f71b665bfa49ed6eee8fbb0f8673185d24a212166e70e9dfc03164e70d13"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c1a880626a14224caa8723c94da2b2baa6bb5b3f71ef49eb5c931214b18bb53b"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "22876f5ee588ac8f1ce18728eb2c3f874ac058020fc97ed7ac0633a1dc84dfb1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ef614eac329ba48a0459282b805f3fa6071f03ae61232410aa4f63f61e7fa325"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "cea0aa891e9eaca35bdbfab6d316eaa5ae764a179e1e6cda1722ccdcc7e6590d"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 连续规划如何实现长时音视频流的实时合成

> 英文题目：*[Plan2Stream: Real-Time Long Audio-Video Generation with Continuous Planning](https://arxiv.org/abs/2612.12018v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)；[视频生成](/audio-research-portal/papers/?concept=task.video-generation)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.9/10** | 创新 7.8/10 | 技术严谨 7.0/10 | 实验充分 8.2/10 | 清晰度 6.5/10 | 影响力 8.5/10 | 开源 6.0/10 | 可复现 5.9/10 | 工程/实践 8.3/10


## 👥 作者与机构

- Lin Zhao：机构信息未能在本次解析中与作者逐人可靠绑定
- Xinru Jiang：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhengang Li：机构信息未能在本次解析中与作者逐人可靠绑定
- Hyeonho Jeong：机构信息未能在本次解析中与作者逐人可靠绑定
- Hongwu Peng：机构信息未能在本次解析中与作者逐人可靠绑定
- Haoran You：机构信息未能在本次解析中与作者逐人可靠绑定
- Ohiremen Dibua：机构信息未能在本次解析中与作者逐人可靠绑定
- Yan Kang：机构信息未能在本次解析中与作者逐人可靠绑定
- Xue Lin：机构信息未能在本次解析中与作者逐人可靠绑定
- Yifan Gong：机构信息未能在本次解析中与作者逐人可靠绑定

## 📌 核心摘要

**问题与瓶颈：** 流式生成需按媒体时间连续逐块输出长音视频，块大小决定一次双向建模的时间跨度，大时间块联合建模更连贯但单块计算多且输出延迟高，小时间块延迟低但长程一致性弱。规划后合成路线以紧凑规划提供未来上下文，再以短合成块做高分辨率细节生成，试图兼顾连贯与延迟。现有分离仍难支撑长时实时流，若等完整规划完成再启动合成，首个视频块延迟随序列变长而增大，若提前启动却以全部已累积规划为条件，则每块成本随长度增长且规划上下文超出短片训练长度。Plan2Stream 面向随时间变化的文本提示、可选参考图像与输入音频，输出视频或音视频，要求吞吐达到输出帧率、首包延迟低且单块计算有界。

**核心思路与方法架构：** 系统以共享参数运行规划与合成，规划在半宽高与 12 FPS 下生成跨越多个合成块的紧凑潜变量，合成在全分辨率与 24 FPS 下生成 2/3 秒短块，两阶段并发并经分布式流水输出。合成以保留历史与已完成规划的滚动窗口为条件，规划标记不关注合成标记因而特征被多合成块复用。滚动窗口以固定时长 Twin 截取已完成规划，保持与短片训练相同的过去与未来覆盖并按规划块边界对齐更新，有界坐标将规划末潜变量移至上限 Tp 并以窗口左边界为合成原点，使汇聚标记偏移固定。共享去噪网络经因果适配后冻结教师并训练辅助模型估计生成条件矩，视频用独立重加噪对应分布匹配，音频用后验构造对应矩匹配，两阶段损失共同更新共享学生，长回放训练沿用相同窗口与坐标。

**关键实验与核心代价：** 在 100 个 HDTF 样本的 10 秒评测中，T2AV 上 Plan2Stream 的 FVD 为 449.58，FAD 为 12.24，IQA 为 4.99，在可比 10 秒输出中为最优。在 StreamAV-Bench 渐进轨道 60 秒 T2AV 上，VQ 从 TaoMate 的 2.24 提高到 3.39，AQ 从 1.51 提高到 2.96，AVSync 从 1.231 降低到 0.665。在自有提示 180 秒 T2AV 上，VQ 从 3.50 提高到 4.19，AQ 从 2.76 提高到 3.36。混合蒸馏消融将 FAD 从均匀分布匹配的 7.52 降低到 4.04，同时保持 FVD 为 428.63。端到端吞吐在 640×352 下为 57.80 FPS，在 960×544 下为 24.12 FPS，4 卡按负载分配时首包延迟为 2.65 秒。盲法成对比较中 T2AV 视频质量偏好率为 66.7%，ITA2V 时间一致性偏好率为 65.8%。

**适用边界与深读导览：** 结论成立依赖短片训练布局、窗口 Twin 为 28/3 秒与坐标上限 Tp 为 40/3 秒、单模型共享 8 任务权重以及 H100 多卡按负载分配与三段流水，未覆盖单卡长流、非人像泛场景与内部训练数据之外的分布。ITA2V 的 FVD 为 83.83，弱于 LTX-2.5 的 82.89，T2V 质量分为 84.34，略低于 LongLive-2.0 的 84.35，说明并非所有列均为最优。深读时可沿同一媒体时间追踪规划窗口如何截取过去与未来、坐标如何固定汇聚偏移，以及视频与音频为何需不同噪声构造才能兼顾清晰画面与干净静音段。

## 🔗 开源与复现资源

- 演示资源：<https://lin-zhao-resolve.github.io/Plan2Stream/> — 链接可访问（HTTP 200）

- 代码相关资源：<https://github.com/lin-zhao-resoLve/Plan2Stream> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长流式音视频生成的延迟与连贯性矛盾

流式生成的核心矛盾在于时间块大小的两难。较大的时间块可以在一次双向建模中看到更长区间，有利于动作与语音的连贯，但需要等待并处理更多词元，首段延迟随之上升。较小的时间块可以更快输出，但每块看到的上下文变窄，去噪过程中缺乏未来信息，跨块容易出现身份漂移与口型错位。

先规划后合成的思路试图拆分这一矛盾。规划阶段在较低空间分辨率与帧率下对长区间建立粗结构，合成阶段在全分辨率与帧率下生成短块，并用规划结果作为未来引导。原文指出，仅有分离结构并不能保证连续实时输出，因为等完整规划完成再合成会使启动延迟随序列变长而增长。

若改为规划未完成就启动合成，则合成可用的规划上下文会随流增长而膨胀。一方面每块的注意力代价持续增加，另一方面规划上下文的长度会超出短片训练时见过的范围，导致外推失配。长流还需要吞吐不低于播放帧率、单块计算有界、提示可随媒体时间变化，这些都要求训练与推理的窗口管理保持一致。

本文定义任务为无界长的视频与音视频流生成。每次输入包含可随时间变化的文本提示，辅以可选参考图像与输入音频，输出为视频或音视频，由此形成 8 种任务组合。内容按媒体时间索引，每块只使用覆盖其区间的提示段。研究问题可归纳为如何在共享参数下协调并发规划与合成，使短块合成在整个去噪中始终获得未来引导，同时保持计算有界与位置编码对齐。

### 并发规划与合成的双阶段统一架构

Plan2Stream 从双向多模态预训练模型出发，改造为因果流式结构，并以同一组参数同时承担规划与合成。规划生成紧凑的视觉或音视频联合规划，空间宽高为输出一半，帧率为输出一半，时间跨度覆盖多个合成块。合成生成全分辨率与全帧率的短块，查询已完成规划的键与值，而规划从不注意合成，从而使规划可独立推进并被多块复用。

下图给出并发执行的时间关系。规划流在上方持续产生长块，合成流在下方逐块输出，滚动窗口同时覆盖当前块与未来区间。两阶段各保留起始块与近期历史，以滑动窗口注意力限制记忆长度。

[![原论文 Figure 1：Concurrent planning and synthesis in Plan2Stream.](https://arxiv.org/html/2612.12018v1/method.png)](https://arxiv.org/html/2612.12018v1/method.png)

*论文图 1：并发规划与合成示意：共享参数下双阶段各保留起始与近期历史，长规划块覆盖多段短合成块并以滚动窗口提供未来引导（原论文 Figure 1）。*

该图的上方为规划历史与正在生成的规划块，下方为已生成视频与待生成块。箭头表示当前合成块所用的规划窗口既包含过去也包含未来，虚线待定块表示尚未完成的远期内容。这种布局使合成一旦等到首个规划块即可启动，后续新规划不断汇入而不阻塞输出。

合成采样的条件形式统一了历史、规划窗口与任务输入。记第 \(k\) 个合成块为 \(V_{k}\)，其保留历史为 \(H^{v}_{k}\)，可用规划上下文为 \(W_{k}\)，任务条件为 \(C\)，提示段为 \(u^{v}_{k}\)，共享条件分布为 \(p_{\theta}\)。

\[V_{k}\sim p_{\theta}\big(\cdot\mid\mathcal{H}^{v}_{k},\mathcal{W}_{k},\mathcal{C},u^{v}_{k}\big).\]

该式的物理直觉是短块并非独立生成，而是以历史保证过去连贯，以规划窗口提供未来约束。极端情况下若窗口为空，合成退化为纯自回归延续，容易在长流中漂移。若窗口包含过多远期规划，则计算膨胀且超出训练分布。下游的去噪网络以该条件逐块采样，梯度经由历史编码回传，从而学会利用规划而非忽略规划。

#### 信号规格与任务覆盖

原文披露规划块时长为 8/3 秒、12 帧每秒，合成块时长为 2/3 秒、24 帧每秒，长规划块时长为短块的 4 倍。骨干为 13B 总参数、每词元约 3B 激活的混合专家模型，两阶段均为每块 4 步去噪。8 种任务共享权重，涵盖文本到视频、图文到视频、音文到视频、音图文到视频及其带音频输出的对应版本。

#### 并发与分布式执行

规划计算量小于细节合成，系统按负载分配显卡。2 卡时两者各占 1 卡，多卡时合成并行扩展而规划独占 1 卡。规划、合成与解码形成 3 级重叠，合成当前块时规划准备未来引导，解码器同时输出已完成块，由此实现小时级连续流的端到端实时输出。

### 滚动规划窗口与计划对齐旋转位置编码

短片范围内合成可直接使用开始前已完成的全部规划块。首个合成块从第 0 个规划块启动，规划第 1 块的同时合成首块，后续块逐步累积可见规划。由于每个规划块跨越多个合成块，窗口在媒体时间轴上自然延伸到当前块之后，形成去噪全程可用的未来引导。

长流中若继续累积全部历史规划，上下文长度与注意力代价随流增长。滚动引导将规划上下文限制在固定时长区间内，并保持与短片训练相同的局部布局。记第 \(k\) 个合成块的窗口为 \(W_{k}\)，其时间为 \([L_{k},R_{k}]\)，\(j_{k}\) 为开始时最后一个已完成规划的索引。

\[\mathcal{W}_{k}=\operatorname{Crop}_{[L_{k},R_{k}]}\bigl(P_{0},\ldots,P_{j_{k}}\bigr),\]

该式表示在媒体时间轴上裁剪已完成规划，只保留落入当前窗口的部分。窗口构建遵循固定时长、过去与未来覆盖匹配短片训练、右端对齐到已完成规划块末端 3 条规则。多个连续合成块可共享同一窗口，窗口推进时右端跳到下一个已完成规划末端，左端同步前移以保持时长为 \(T_{win}\)。

下图对照短片累积、长流滚动与坐标对齐 3 种机制。左侧区分执行时间与媒体时间，右侧给出有界坐标的构造与汇点处理。

[![原论文 Figure 2：Streaming plan guidance and temporal alignment.](https://arxiv.org/html/2612.12018v1/rope.svg)](https://arxiv.org/html/2612.12018v1/rope.svg)

*论文图 2：短片与长流的规划可见性及对齐旋转位置编码：窗口随已完成规划推进并将起点置零以界定汇点偏移（原论文 Figure 2）。*

该图左上显示短片中合成块逐步获得更多规划，左下显示长流窗口以固定长度滑动并始终保留未来引导，右图显示窗口起点置零与汇点偏移固定的做法。阅读时应注意右下圆环仅为偏移示意，并非注意力权重曲线。

即使窗口长度有界，若旋转位置编码仍使用全局时间戳，当前内容与起始汇点之间的位置偏移仍会随流增长。规划侧引入上界 \(T_{p}\)，对每个规划块按其末端时间戳 \(e_{j}\) 计算平移量。记媒体时间戳为 \(\tau\)，平移后坐标为 \(\tilde{\tau}^{p}\)。

\[d_{j}=\max\{0,e_{j}-T_{p}\},\qquad\widetilde{\tau}^{p}=\tau-d_{j},\]

该式的直觉是将近期历史压缩到固定坐标段内。当末端未超过上界时不平移，超过后将末端对齐到 \(T_{p}\)，并保持当前块与近期历史的相对偏移不变，起始汇点保留原始坐标。极端长流下偏移不再发散，模型始终在训练见过的相对距离内工作。合成侧以窗口左端 \(L_{k}\) 为原点，并对合成汇点引入与规划平移一致的耦合偏移，使窗口固定且 \(R_{k} \geq T_{p}\) 后汇点相对窗口原点的偏移保持恒定。

#### 为何需要两类对齐配合

仅有滚动窗口而不改坐标，汇点距离仍会发散。仅改规划坐标而不耦合合成汇点，合成汇点相对窗口的位置仍会漂移。消融显示两者分别对应长流后段质量的不同程度下降，只有同时使用才能在 180 秒生成中维持后 30 秒的视觉质量与音视频同步。

### 因果适配与音视频混合在策略蒸馏

双向骨干需先改造为因果结构。每个块内部词元可互见，并可见保留历史、任务条件与可用规划，但不可见未来输出块。训练结合含噪真值历史与干净历史的前摄教师强制，前者提升对不完美上下文的鲁棒性，后者学习来自真实数据的连贯延续。改造后的多步因果模型作为教师，并初始化少步学生。

直接对 2 模态使用同一蒸馏目标会出现分化。原文报告对 2 模态同时使用分布匹配会保留视觉保真但在语音间隙引入背景噪声，对 2 模态同时使用矩匹配会保持音频干净但导致视觉闪烁与内容缺失。这说明视频需要分布层面的锐利约束，音频需要后验构造下的稳定矩约束。

下图概括从因果适配、真值初始化、在策略精炼到长展开训练的进程，并展示两阶段共享学生、冻结教师与可训练辅助模型的交互。

[![原论文 Figure 4：Hybrid distillation of the shared planning and synthesis model.](https://arxiv.org/html/2612.12018v1/distill.png)](https://arxiv.org/html/2612.12018v1/distill.png)

*论文图 4：共享学生模型的混合蒸馏流程：两阶段历史与联合状态分别送入冻结教师与可训练辅助模型以计算模态特定修正（原论文 Figure 4）。*

该图顶部为训练进程，中间为两阶段各自的历史、学生预测、联合状态与损失，右侧为教师与辅助模型输出的矩修正。中间小图区分视频独立重加噪与音频保留部分预测残差的构造，箭头表示两阶段损失共同更新同一学生。

统一条件矩框架用不同加噪状态构造实现上述区分。记学生干净预测为 \(X^{m}_{g}\)，噪声水平为 \(s_{m}\)，信号与噪声尺度为 \(\alpha\) 与 \(\sigma\)，系数为 \(r_{m}\)，新噪声为 \(\xi^{m}\)。

\[Z_{s_{m}}^{m}=\alpha_{s_{m}}^{m}X_{g}^{m}+r_{m}\widehat{\epsilon}_{t}^{m}+\sqrt{(\sigma_{s_{m}}^{m})^{2}-r_{m}^{2}}\,\xi^{m}, \xi^{m}\sim\mathcal{N}(0,I),\]

该式的关键在 \(r_{m}\) 的模态取值。视频取零，对应独立重加噪，学生预测仅通过信号项进入，适合分布匹配的反向散度梯度形式。音频取与调度相关的非零值，保留部分预测残差，对应后验采样的矩匹配形式。极端噪声水平下根号内方差需保持非负，调度单调性保证了该系数的合法范围。构造的联合状态同时送入教师与辅助模型，使每模态修正可依赖另一模态。

辅助模型回归学生输出的条件均值，教师近似参考分布的条件均值，两者之差为矩修正。记 detached 权重为 \(w_{m}\)，修正为 \(\hat{\Delta}_{m}\)，停止梯度为 \(sg\)。

\[\mathcal{L}_{\mathrm{hybrid}}=\frac{1}{2}\mathbb{E}\sum_{m\in\mathcal{M}}\left\|X_{g}^{m}-\operatorname{sg}\!\left(X_{g}^{m}-w_{m}\widehat{\Delta}_{m}\right)\right\|_{2}^{2},\]

该目标让学生向修正后的目标靠近，而不直接对修正求导。权重控制模态平衡与归一化，梯度形式可写成雅可比转置乘以修正的期望。视频分支在理想估计下对应分布匹配的反向散度梯度，音频分支对应矩匹配的干净空间更新，但完整混合更新一般不再是联合散度的梯度，而是加权的代理更新。

#### 在策略展开与长序列训练

混合目标先用真值历史交替初始化规划与合成的少步生成，再转入自生成历史的在策略精炼。展开时不保存全轨迹梯度，而是重算采样步的学生预测与历史键值表示，使后块损失能够训练历史编码。教师与辅助模型使用与学生相同的生成历史与规划可见性，长展开则在 32 秒自生成历史内以短时序窗口监督，并使用与推理相同的窗口推进、历史保留与对齐坐标。提示库含 7,185 个序列，每序列 6 个对齐段。

### 短片与长流质量、人工偏好与实时吞吐

评测区分短片分布距离与长流时序质量。短片使用 FVD（视频特征分布距离）与 FAD（音频特征分布距离）衡量生成与参考分布的距离，Q-Align 给出图像质量与美学分，CLIP 与 CLAP 衡量图文与音频文本一致性，CSIM 衡量身份保持，Sync-C 与 Sync-D 衡量音视频同步。长音视频遵循 StreamAV-Bench 的视觉质量、音频质量、对齐、同步、一致性与漂移指标，纯视频使用 VBench 及其图像条件版本。吞吐以端到端 FPS 与首段延迟衡量。

短片评测使用 100 个 HDTF 样本，输出 10 秒，其中 OmniForcing 仅支持 5 秒默认配置。公平性上各方法使用各自支持任务的输入与相同描述文本，Plan2Stream 在 960×544 下生成，附录另有 640×352 结果。

#### 10 秒八任务与 60 秒长流

下表为文本到音视频任务的子集，保留可实际运行的对比方法与 Plan2Stream 行。表中 FVD 与 FAD 越低越好，IQA 越高越好，Sync-C 越高越好，Sync-D 越低越好。

| Method | AV-Quality FVD↓ | AV-Quality FAD↓ | AV-Quality IQA↑ | AV-Synchrony Sync-C↑ | AV-Synchrony Sync-D↓ |
| --- | --- | --- | --- | --- | --- |
| LTX-2.5 (Distilled) [5] | 625.42 | 14.54 | 4.73 | 4.37 | 6.22 |
| Ovi 1.1 [15] | 453.93 | 13.50 | 4.38 | 4.44 | 6.93 |
| Plan2Stream | 449.58 | 12.24 | 4.99 | 4.77 | 5.25 |

该子表显示 Plan2Stream 在该任务上 FVD 为 449.58，FAD 为 12.24，IQA 为 4.99，Sync-D 为 5.25，相对 LTX-2.5 蒸馏版与 Ovi 1.1 在分布距离与同步误差上占优。需要结合完整原表理解，完整原表还包含 IT2AV、TA2V 与 ITA2V，其中 ITA2V 的 FVD 为 83.83，略高于 LTX-2.5 的 82.89，说明并非每个子任务均为最低。

下表为 StreamAV-Bench 渐进提示下 60 秒文本到音视频结果，VQ 与 AQ 越高越好，对齐越高越好，同步误差越低越好。

| Method | Quality VQ↑ | Quality AQ↑ | AV Alignment AV Align↑ | AV Alignment AV Sync↓ | Consistency SC↑ | Consistency BC↑ |
| --- | --- | --- | --- | --- | --- | --- |
| TaoMate [19] | 2.24 | 1.51 | 0.178 | 1.231 | 0.970 | 0.963 |
| Plan2Stream | 3.39 | 2.96 | 0.356 | 0.665 | 0.981 | 0.966 |

该子表显示 Plan2Stream 相对 TaoMate 将 VQ 从 2.24 提升至 3.39，AQ 从 1.51 提升至 2.96，对齐从 0.178 提升至 0.356，同步误差从 1.231 降至 0.665。原文自建提示上还报告了 IT2AV、TA2V 与 ITA2V 的多任务结果，Plan2Stream 在视觉质量与同步误差上接近或优于 LTX-2.5 与 LiveAvatar，但 ITA2V 的视觉质量 4.30 与 LiveAvatar 的 4.29 差距很小，不宜夸大。

下图为四组长序列定性对比，每组上方为基线，下方为本文方法，红框标出基线伪影。

[![原论文 Figure 5：Qualitative comparison on long-sequence generation.](https://arxiv.org/html/2612.12018v1/qualitative_comparison.png)](https://arxiv.org/html/2612.12018v1/qualitative_comparison.png)

*论文图 5：长序列定性对比：四组任务中基线伪影以红框标出，Plan2Stream 在人物手部与场景结构上保持更稳定（原论文 Figure 5）。*

该图左上 180 秒文本到音视频对比中基线出现背景人物重复与面部模糊，右上音频图像文本到视频对比中基线出现头部重影与多余手部，左下纯文本到视频对比中基线出现物体变形，右下图像条件对比中基线出现长时间静止或变暗。本文方法在采样帧中保持手势变化与场景结构，但定性图不能代替分布指标与人工评测。

下表为 60 秒纯视频结果的子集，语义分与总量分越高越好，动态度过高或过低都可能对应异常，此处仅按原表方向解读。

| Method | Quality Score↑ | Semantic Score↑ | Total Score↑ | SC↑ | DD↑ |
| --- | --- | --- | --- | --- | --- |
| LongLive-2.0 [13] | 84.35 | 65.44 | 80.57 | 97.73 | 70.97 |
| Self Gradient Forcing [30] | 84.31 | 67.35 | 80.92 | 98.47 | 58.89 |
| Plan2Stream | 84.34 | 76.21 | 82.71 | 98.54 | 72.55 |

该子表显示 Plan2Stream 在文本到视频上语义分达 76.21，总量分达 82.71，主体一致性达 98.54，动态度达 72.55，相对 LongLive-2.0 与梯度自强制方法在语义与总量上占优。但质量分 84.34 略低于 LongLive-2.0 的 84.35，说明质量分并非最高，长流结论依赖多指标共同成立。180 秒文本到音视频上 Plan2Stream 在自建提示将 VQ 从 3.50 提升至 4.19，AQ 从 2.76 提升至 3.36，视觉与音频漂移同步下降。

#### 人工偏好与吞吐代价

人工评测为盲测配对，每任务 30 组 30 秒视频，20 名评分者每任务贡献 240 次评分，比较视频质量、同步、时序一致性及文本到音视频的音频质量。Plan2Stream 相对 TaoMate 在视频质量胜率为 66.7%，音频质量胜率为 65.8%，相对 LiveAvatar 在时序一致性胜率为 65.8%，但在图像音频文本到视频的视频质量上仅为 45.8% 胜、41.7% 负，同步 45.0% 胜、40.8% 负，优势并不显著。

下表比较不同重叠与资源分配下的端到端吞吐与首段延迟，均为 H100 实测。

| GPUs | Execution | E2E FPS↑ | First (s)↓ |
| --- | --- | --- | --- |
| 4 | Sequential, fixed | 10.75 | 7.61 |
| 4 | Stage overlap, equal allocation | 13.23 | 6.40 |
| 4 | Stage + decoding overlap, equal allocation | 19.82 | 4.01 |
| 4 | Stage + decoding overlap, workload | 24.12 | 2.65 |

该子表显示 4 卡下串行固定分配仅 10.75 FPS、首段 7.61 秒，阶段与解码重叠加工作负载感知分配后达 24.12 FPS、首段 2.65 秒。2 卡下阶段与解码重叠达 11.96 FPS、首段 4.17 秒。640×352 下 4 卡可达 57.80 FPS、首段 2.03 秒。实时结论以 24 帧每秒输出为前提，若输出帧率更高或硬件降配，吞吐需要重新核对。

### 未来引导、坐标对齐、块大小与训练进程的消融证据

消融首先验证模态特定蒸馏的必要性。下表比较统一分布匹配、统一矩匹配与混合目标在 10 秒文本到音视频生成上的结果，FVD 与 FAD 越低越好。

| Setting | FVD↓ | FAD↓ | IQA↑ | ASE↑ |
| --- | --- | --- | --- | --- |
| Uniform DMD | 432.18 | 7.52 | 4.42 | 3.01 |
| Uniform MMD | 491.74 | 4.09 | 3.97 | 3.06 |
| Hybrid distillation (ours) | 428.63 | 4.04 | 4.55 | 3.05 |

该表显示混合目标 FVD 为 428.63，FAD 为 4.04，IQA 为 4.55。相对统一分布匹配，FAD 从 7.52 大幅降至 4.04 而视觉质量得以保留。相对统一矩匹配，FVD 从 491.74 降至 428.63 而 FAD 保持相近。结合原文能量曲线描述，统一分布匹配在语音间隙产生更高背景能量，统一矩匹配在视频上闪烁更强，混合设计平衡了两者。

未来引导消融比较无未来引导、完整片段规划引导与滚动引导。10 秒上无引导 FVD 为 496.69，Sync-D 为 11.00，滚动引导 FVD 为 449.58，Sync-D 为 5.25，接近完整引导的 450.12 与 5.30，但首段输出从完整引导的 5.03 秒降至 2.65 秒。180 秒上无引导与滚动引导的前 30 秒 VQ 相近，分别为 4.56 与 4.57，但后 30 秒 VQ 从 3.31 提升至 4.39，同步误差从 0.06 降至 0.03，说明未来引导主要改善长流后段。

坐标消融显示早期质量对坐标方案不敏感，但后段差异显著。全局物理时间坐标后段 VQ 仅 1.57，无规划平移为 1.61，无合成汇点耦合为 3.70，完整对齐为 4.39，同步误差也从 0.09 降至 0.03。块大小消融显示长规划短合成 FVD 为 449.58，接近长长组合的 446.06，明显优于短短组合的 494.90，首段延迟从长长组合的 5.99 秒降至 2.65 秒，端到端吞吐达 24.12 FPS。训练进程消融显示真值初始化后 FVD 升至 538.81，短时在策略精炼后降至 428.63，并超过 50 步因果适配模型的 453.87，支持在自生成历史上的继续训练。

### 适用边界、复现核对与工程选型建议

该系统的实时与长流结论附带明确前提。质量结论基于 100 个 HDTF 样本、StreamAV-Bench 渐进子集与自建 100 提示集，短片多为 10 秒，长流覆盖 60 秒与 180 秒，小时级连续输出仅以吞吐与定性连续性论证，未给出小时级全程的分布指标。部分任务差距微小，例如 ITA2V 的 FVD 与纯文本到视频的质量分并未领先，选型时应按目标任务查看对应子表而非只看平均表述。

复现需要区分三件事。代码仓库当前可访问，演示页当前可访问，仓库说明为部分覆盖，训练所用短片来自内部数据集，外部无法完全复刻因果适配与蒸馏的数据分布。超参表给出四阶段优化器、学习率、全局批量与辅助学生更新比，推理需按 1 个起始块加 3 个近期块、固定窗口时长与有界坐标实现滚动推进，否则长流后段容易复现发散。

试听与试看建议对照演示页中的配对现象。重点观察语音间隙是否有背景噪声、长流后段人物手部与背景是否稳定、图像条件任务是否保持参考身份。若在自有提示上复测，建议固定文本、图像与音频输入，分别记录前 30 秒与后 30 秒的质量与同步，并统计多次生成的方差，因为原文自动指标未报告置信区间，人工评测每格为 240 次评分，样本量有限。

工程上若首段延迟敏感，应优先采用长规划短合成与阶段解码重叠加工作负载感知分配。若质量优先且允许更高启动延迟，完整片段引导可作为离线对比，但会失去流式意义。音频质量敏感场景不宜对音频使用纯分布匹配，视觉锐利度敏感场景不宜对视频使用纯矩匹配，混合蒸馏的权重与噪声构造需要与调度保持一致，单独改动一侧可能重新引入噪声或闪烁。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：规划块时长 8/3 秒、12 帧每秒、宽高为输出一半，合成块时长 2/3 秒、24 帧每秒，滚动窗口时长 Twin 为 28/3 秒，规划坐标上界 Tp 为 40/3 秒，每阶段各保留 1 个起始块与 3 个近期块，每块 4 步去噪，4 卡时 640×352 达 57.80 FPS、960×544 达 24.12 FPS。
- **训练与评测数据**：因果适配与混合初始化使用内部短片数据集，真值历史来自内部数据，长展开训练使用 7,185 个序列的提示库，每序列含 6 个时序对齐段并以 Qwen3-VL、Silero VAD、MediaPipe 与 FaceOcc 构建视觉描述与语音连续性校验，评测使用 100 个 HDTF 样本、StreamAV-Bench 渐进子集与自建 100 提示集。
- **算力与训练耗时**：训练使用 32 张 NVIDIA H200，推理评测使用 NVIDIA H100，2 卡时规划与合成各占 1 卡，多卡时合成并行扩展而规划独占 1 卡，注意力与稠密层使用张量并行，混合专家层使用专家并行。
- **核心超参数与配置**：骨干为 13B 总参数、每词元约 3B 激活的混合专家多模态模型，优化器均为 AdamW，因果适配学习率为 1×10-5，少步初始化学生 4×10-6、辅助模型 2×10-5，短时在策略精炼与长展开训练学生 2×10-6、辅助模型 4×10-7，辅助与学生更新比为 1:1 转 5:1。
- **推理速度与部署开销**：两阶段均为每块 4 步去噪，4 卡工作负载感知分配下 960×544 端到端 24.12 FPS、首段输出 2.65 秒，640×352 端到端 57.80 FPS、首段输出 2.03 秒，规划、合成与解码三者重叠执行。
- **开源产物与协议状态**：作者演示页当前可访问，代码仓库当前可访问，仓库说明文档内容为部分覆盖，原文附录给出 360p 补充结果、训练超参与短教师窗口等细节，未说明一键运行脚本的完整程度。
- **附录与补充材料要点**：附录给出统一条件矩形式的推导与分布匹配和矩匹配的联系，360p 下短片、60 秒音视频与纯视频结果，端到端吞吐表与四阶段超参表，长展开使用 32 秒自生成历史并以短时序窗口监督。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.12018v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：T2AV 10 秒 FVD 449.58、FAD 12.24、IQA 4.99 在可比输出中领先对照，60 秒 VQ 3.39 与 AQ 2.96 大幅优于 TaoMate 的 2.24 与 1.51。

- 核心优势：滚动引导与混合蒸馏与坐标与块大小直接消融完整，4 卡实测 960×544 达 24.12 FPS、640×352 达 57.80 FPS 且首包 2.65 秒。

- 主要短板：IT2AV 的 CLAP 0.39 低于 Ovi 1.1 的 0.42、Sync-C 7.33 低于 LTX-2.5 的 7.67，ITA2V 的 FVD 83.83 弱于 LTX-2.5 的 82.89，并非全指标最优。

- 主要短板：盲法成对偏好每任务仅 30 组案例共 240 次评价且未报告置信区间与评分者一致性，统计支撑不足。

- 主要短板：训练依赖内部短片数据与自建 7185 条提示序列未说明公开获取，实时结论仅 H100 多卡流水未验证单卡与端侧。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
