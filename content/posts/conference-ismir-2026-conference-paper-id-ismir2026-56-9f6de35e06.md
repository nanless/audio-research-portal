---
title: "Prima la Musica! Musically-Informed Symbolic Features for Section Boundary Detection in MIDI"
date: 2026-12-14
draft: false
description: "以 71 个音乐观察特征加短语对齐卷积在 SLMS 上做到 F1 为 0.821，鼓组与配器最关键，显式和声无增益，约 60% 子集差距来自记谱惯例。"
tags: ["CNN", "可解释性", "音乐", "音乐结构分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音乐知识如何帮 MIDI 找乐段边界"
paper_digest_original_title: "Prima la Musica! Musically-Informed Symbolic Features for Section Boundary Detection in MIDI"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-56"
paper_digest_workbench_source_sha256: "cffb67a686d48fe86489380ed5bf2388e83af9a412ec94f3c7129dbd81b04454"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_56.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1pWzHUK9EpyrqdaPi3L2J7if8Ju0p6u0f&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐结构分析"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以 71 个音乐观察特征加短语对齐卷积在 SLMS 上做到 F1 为 0.821，鼓组与配器最关键，显式和声无增益，约 60% 子集差距来自记谱惯例。"
paper_digest_reader_sections: [{"heading":"乐段边界是什么：从可直接观测的符号到记谱惯例的放大效应","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从小节线到边界概率：特征、卷积与集成的完整链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"织体变化、呼吸感与鼓组宣告：71 个特征的音乐来源","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"短语对齐的卷积集成与特征组丢弃的训练细节","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"严格零容差下的主结果：双子集、复刻协议与置信度分层","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"拿掉哪一组最疼：鼓组、配器与音高信号的代价排序","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"何时不可信：失效模式、格子假设与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Centre Culturel BUQI, Le Mans, France"],"name":"ELVIO CIPOLLONE"},{"affiliations":["Centre Culturel BUQI, Le Mans, France"],"name":"FRANCESCO CIPOLLONE"}]
paper_digest_abstract_sha256: "508ee00f37f1d583c5768d64950e4b896977ab931945e05dda889a0d11223e45"
paper_digest_sidecars: {"citation.bib":{"sha256":"7f9c44bc078395f8f014b831bbe1e267fbd589ad855ccffe4953b5c884377a1e","url":"/audio-research-portal/client/papers/2026-12-14/conference-9f6de35e0687d860246574df/citation.bib"},"citation.json":{"sha256":"d626225f2951f062bcf96ed60a5e8b16f7f419a71a66c37c43f19916ceaa82f9","url":"/audio-research-portal/client/papers/2026-12-14/conference-9f6de35e0687d860246574df/citation.json"},"citation.ris":{"sha256":"75a5ac8e1e39d600ef0ce12b2a681e53c95704f671b5c8b91a0dcd315e996679","url":"/audio-research-portal/client/papers/2026-12-14/conference-9f6de35e0687d860246574df/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"92f8e56140bdc26e097d6eff870b349ba14ef10990da38e7e57037b730a5054c","url":"/audio-research-portal/client/papers/2026-12-14/conference-9f6de35e0687d860246574df/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-56"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_56.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1pWzHUK9EpyrqdaPi3L2J7if8Ju0p6u0f&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "31a1b0d5d2f613f252e9e7215258aedc7f72d1057a7fa121991a0b28b4356c65"
paper_digest_api_reader_plan_sha256: "909b4fee34636a9f2209f686ce3c2e558d8dd6d1a7256f2a24ff114c842dbf52"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "be0fe13b700d6e28c0e051b846a29095df8f7f5767f9bbecb85b1ef0d2b7a999"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f29d239ddb0ceb38aa38ffe54dbd0d791a129bd8eefe0dc8dba788430ac99393"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "aa34e109de7d03d89479050c2f5f6db9345676ad2246dd9134165d5c871cf43e"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7ac88459d8ebf65fe2526d8958b01f0e3526e2e83f47689189225328b0d6fb4f"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-structure-analysis","label":"音乐结构分析"}]
paper_digest_primary_method: "CNN"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 音乐知识如何帮 MIDI 找乐段边界

> 英文题目：*Prima la Musica! Musically-Informed Symbolic Features for Section Boundary Detection in MIDI*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-56`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_56.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1pWzHUK9EpyrqdaPi3L2J7if8Ju0p6u0f&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.0/10 | 技术严谨 7.3/10 | 实验充分 7.2/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 5.5/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- ELVIO CIPOLLONE：Centre Culturel BUQI, Le Mans, France
- FRANCESCO CIPOLLONE：Centre Culturel BUQI, Le Mans, France

## 📌 核心摘要

**问题与瓶颈：** 乐段边界检测以符号音乐为输入，即 MIDI 等直接给出音高、节奏、力度与乐器身份的离散表示，输出为每条小节线是否为新形式段落起始的二值判定，新段落如主歌、副歌与桥段。与需从频谱推断和声与音色的音频路线不同，符号域起点更显式，却缺少面向局部变化的小节级特征，通用符号特征提取器每首曲子只给一个全局描述，难以刻画边界。最接近基线是在 SLMS 基准上用泛音增强钢琴卷帘训练的 2D 卷积神经网络（2D convolutional neural network, 2D CNN），F1 为 0.784，瓶颈在于把 MIDI 当数值信号学习表层模式，没有建模换段时乐手的真实动作，仅用和弦标签序列做模式匹配的路线同样丢失配器与节奏信号。

**核心思路与方法架构：** 与最接近基线的实质增量是保留卷积学习但替换输入，用 71 个音乐观察特征按家族组织取代低层钢琴卷帘，再以核尺寸对齐 2、4、8、16 小节乐句结构的 1D 卷积神经网络（1D convolutional neural network, 1D CNN）集成做组合，并移除冗余和声层。特征提取按小节切分后计算局部特征与跨小节线增量特征，前者如当前小节活跃乐器数与音域，后者如乐器集合是否变化、音符数绝对差与比值、小节后半均速减前半均速。鼓组按功能分为 groove 与 fill，前者是底鼓、军鼓与踩镲在 16 步二值起始网格上的循环骨架，后者是筒鼓与镲片在第 3 拍至第 4 拍的集中填充及下一小节首拍 crash，贝斯节奏复用同一 16 步网格，旋律轮廓编码为上下行方向序列后比较 4 小节窗相似度，onset spread 统计小节 4 等分中有起始的比例。这些小节级向量堆成时间序列，送入核尺寸为 5、5、9、17 的 4 层 1D CNN，累计感受野为 5、9、17、33 个小节即单侧 ± 2、± 4、± 8、± 16 小节，两个以 20% 与 50% 特征组丢弃率训练的成员取平均后经验证集自动优化的阈值判定，阈值具体数值与优化目标细节未说明。该设计直击根因，多尺度卷积恰好比较乐句尺度上配器、能量与节奏型的协同重组，而非单一频谱新颖性。

**关键实验与核心代价：** 在 SLMS 测试集、strict 0 小节容差、无修剪条件下，本文系统精确率（precision）为 0.835，召回率（recall）为 0.807，F1 为 0.821 ± 0.003，均为 5 种子平均，在与 [1] 匹配的修剪协议下 F1 为 0.826，论文报告整体比此前报告的 0.784 高 4.2 个百分点，其中 Tubb 子集为 0.922，non-Tubb 子集为 0.733，论文分别报告领先 6.6 个百分点与 1.7 个百分点。在无修剪主表中 Tubb F1 为 0.919，non-Tubb F1 为 0.701，将每对截断小节加弱起小节重组为完整小节后重训重测，Tubb F1 从 0.919 变为 0.772，non-Tubb 论文报告基本不变为 -1.2 个百分点，两子集差距从 21.8 变为 8.3 个百分点，论文据此粗估约 60% 的鸿沟来自弱起记谱而非音乐本身，并注明重组同时扰动特征窗故为粗估。主导消融显示去除鼓组与节奏网格共 18 个特征时 F1 下降 2.15 个百分点，去除配器 11 个特征时下降 1.80 个百分点，色度去除下降 1.11 个百分点，而旋律与贝斯轮廓去除仅下降 0.12 个百分点且与零无统计区分，把 26 个显式和声特征加回最终 71 特征系统时 F1 变化为 +0.30 个百分点，5 种子配对 t 检验 p ≈ 0.10 不显著故移除。按输出熵划分的 429 首测试歌曲中，全部 F1 为 0.821，最自信 90% 的 386 首 F1 为 0.845，最自信 80% 为 0.864，最自信 70% 为 0.886，最低 10% 的 43 首 F1 为 0.499，Transformer 编码器即使参数量为 CNN 的 3.8 倍，F1 仅为 0.78，低于本文的 0.821，训练在 CPU 上完成，推理设备与延迟、吞吐或显存等部署成本未说明。本任务输出为小节线二值判定，论文未做人工听感评测。

**适用边界与深读导览：** 结论成立前提是格子音乐，即离散音高与量化时值落在节拍网格上，且多特征预设 4 拍小节与西方流行编配惯例，50.5% 小节记为 4/4，54.6% 歌曲至少变拍一次为背景条件。未覆盖场景包括全曲配器平坦、伴奏声部以休止小节开头导致的相位歧义、松散量化破坏小节级特征，以及全曲非 4/4 的 non-Tubb 歌曲 F1 为 0.547，低于全 4/4 歌曲的 0.725，论文明确将其限定为西方流行习语而非普适规律。复现应先核对去重划分与修剪开关。深读线索可聚焦一件事，为何纹理与节奏的效应量系统性压过和声，以及弱起记谱如何抬高绝对分，这决定了 0.821 中多少来自音乐理解、多少来自语料惯例。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ccbuqi/prima-la-musica> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；含权重文件（.pth）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 乐段边界是什么：从可直接观测的符号到记谱惯例的放大效应

乐段边界指新形式段落开始的小节线，例如主歌、副歌与桥段的交界。检出这类边界是音乐信息检索的基础能力，可支撑自动摘要、跟谱练习工具与先理解结构再生成的新音乐系统。与音频不同，符号音乐将音高、节奏、力度与乐器身份直接写在 MIDI（符号音乐文件格式）事件里，原则上更易研究，却长期关注较少。音频需从频谱反推和声与音色，符号域省去这一步，仍需判断何处换段。

评测沿用 SLMS 数据集。原文报告共 6,134 个带标注的 MIDI 文件，去重后保留 6,048 个文件，确保同一首歌不跨训练集、验证集与测试集。真值来自转录者在文件中嵌入的标记事件，Eldeeb 与 Malandro 逐首检查并保留切分合理的歌曲。其中 Tubb 文件占 63.7%，由单一作者编配的多为 19 世纪流行歌曲，其余 non-Tubb 覆盖摇滚、金属、爵士、古典与卡拉 OK 等更杂来源。前人基线用泛音增强钢琴卷帘加二维卷积神经网络做到 F1（精确率与召回率的调和平均）为 0.784。

公平性口径需要先讲清。主评测采用严格容差，即允许偏差 ≤ 0 小节，只有落在同一条小节线上的预测才算命中，不做裁边。阈值在验证集上自动优化，而非固定阈值直接测测试集。对照用复刻前人协议，对象是首尾音符起音点前后 16 小节内的边界，动作为忽略不计分。训练沿时间正向从过去小节向未来小节组织窗口，不存在反向去噪采样。推理同样正向滑动输出每小节概率，不做外部检索，所谓融合仅指双成员概率平均。

在上述主口径下，本文 71 个特征加一维卷积神经网络集成做到 F1 为 0.821，比前人最佳高 4.2 个百分点。增量主要来自音乐知识编码，而非模型变大。代价是结论依赖 SLMS 的记谱一致性，后文对照实验显示 Tubb 与 non-Tubb 差距中约 60% 来自起拍记谱惯例，而非音乐本身。证据限于符号边界命中率，未做人工听测，也未验证听感偏好。

### 从小节线到边界概率：特征、卷积与集成的完整链路

完整链路可按五环理解。输入为按小节切分的结构化 MIDI，特征提取逐小节算出 71 维向量，涵盖配器、鼓组与节奏网格、音高、时值位置与全奏动态等家族。一维卷积神经网络在小节序列上滑动，用 2 小节、4 小节、8 小节与 16 小节对齐的感受野组合这些信号，输出每小节为边界的概率。两个以不同特征组丢弃率训练的成员取平均，再经验证集阈值判定为边界或非边界。

教学例子（原文窗口定义）：取连续 33 个小节为一个判定窗口，中心为待判定的小节线。每小节 71 维特征先堆成 33 × 71 的时序矩阵，第一层卷积核长为 5，看到前后各 2 小节的动机尺度，第二层累计看到 9 小节，第三层看到 17 小节，第四层看到 33 小节，对应前后各 16 小节的乐段尺度。变量类型上，输入为逐小节标量与向量特征，中间为跨小节的对比与变化量，输出为 0 到 1 之间的边界概率，结果去向为阈值比较与精确率、召回率与 F1 汇总。原文未披露各层通道数与激活函数，此处不补。

特征分本地与增量两类。本地描述本小节状态，例如活跃乐器数与音域宽度。增量编码跨过小节线的变化，例如乐器集合是否更换与密度比。卷积原则上可从本地推出增量，但原文发现显式给出增量仍能提升。核长取 5、5、9 与 17 并非随意数字，而是对齐西方流行音乐中 2 的幂次乐句结构。系统搜索证实该对齐版本在多种子下波动最小且均值不输最优。

训练只更新卷积集成，特征提取为规则与启发式，不参与梯度更新。训练在 CPU 上完成，5 个随机种子取平均并报告标准差，阈值只看验证集。推理为前向滑动，无需分块前瞻缓存，原文未披露延迟、实时率与显存占用。All 的精确率、召回率与 F1 为全测试集按小节线汇总后计算，不是先按歌曲算 F1 再宏平均。置信度分层则按歌曲数切分子集后在子集内重新汇总。

### 织体变化、呼吸感与鼓组宣告：71 个特征的音乐来源

71 个特征按音乐现象成族，而非按信号处理通用量。每族对应一句可听的观察，织体重配，边界前一小节变薄，鼓手加花宣告，旋律形状断裂。判别力用 Cohen's d 度量，定义为边界位置与非边界位置均值差除以合并标准差的标准化均值差，无量纲，在训练集上计算。绝对值越大表示两类分布分得越开，结果去向为特征筛选与消融解释，不直接作为训练损失。

#### 织体与呼吸感

织体变化是最强的边界信号。逐小节线判断乐器集合是否更换，\(d\) 为 +1.40。音符数绝对差 \(d\) 为 +1.80，比值 \(d\) 为 +1.75。放宽到 4 小节窗口用 Jaccard 相似度比较乐器集合，\(d\) 为 -0.78，边界处相似度更低。合奏音域在边界前一小节收缩，\(d\) 为 -0.85。小节内后半与前半的平均力度差在边界前为强负值，\(d\) 为 -0.91，音符密度同向变化 \(d\) 为 -0.30。原文称之为大呼吸，乐队在换段前最后几拍收力，为鼓花与新段落的进入留出空间。

#### 鼓组、贝斯与起音分布

鼓组按功能分组最关键。底鼓、军鼓与踩镲组成循环的律动骨架，嗵鼓、镲片与辅助打击乐承载一次性的加花。每小节不论拍号统一切为 16 个等距位置，每件乐器一层，得到 48 维二值起音网格，在 4/4 拍下对应十六分音符。相邻小节网格越像越不像边界，律动相似 \(d\) 为 -0.30，贝斯同网格相似 \(d\) 为 -0.62。Foote 核宽 \(W\) 为 4 的新颖度检测器作用于律动相似矩阵，捕捉 8 小节稳定后换律动的更大尺度变化，\(d\) 为 +0.32。加花集中在第三拍到第四拍，嗵鼓 \(d\) 为 +0.45，全鼓 \(d\) 为 +0.28，后一小节第一拍镲片 \(d\) 为 +0.39。

教学例子（原文起音分布）：比较各含 30 个音符的两小节，第一小节 30 个音全落在第一拍，后三拍静默，第二小节音符铺满四拍。只计数两者相同，起音分布则把小节四等分，统计至少含一个起音的份数除以 4，前者为 0.25，后者为 1.0。变量为小节内起音时间戳的计数分布，结果为每小节 0.25 到 1.0 的标量，进入卷积后成为最强的增量特征之一。边界后一小节分布扩张 \(d\) 为 +1.62。原文测试过按拍号切分，但统一四等分让卷积解释更一致，效果更好。

要一次看清 20 个单特征的相对强度，可先看按训练集上 Cohen's d 绝对值排序的横条图。横轴为绝对值，纵轴为特征名，颜色区分音乐维度，灰色虚线标在 1.0 处。阅读时先找顶部超过 1.0 的 7 条，再看鼓组绿色缺席与音高家族靠后的位置，这直接预告了和声显式编码的命运。

[![原论文 Figure 3：Top 20 individual features in the final 71-feature system by |d|, computed on the training set.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/9ac77a0d0654/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/9ac77a0d0654/figure-2.png)

*论文图 2：训练集上按绝对值排序的前 20 个单特征，虚线标出 1.0 阈值（原论文 Figure 3）。*

该单面板横条图中最长的两条为 Density drop 的 1.80 与 Note density ratio 的 1.75，均属全奏动态维度。Onset spread change 的 1.62 与 Orchestration change 的 1.40 紧随其后，构成纹理与时值主导的前 4 名。1.0 虚线右侧共 7 个特征超过阈值，底部 Total notes 仅 0.47。鼓组绿色在前 20 名中未出现单条强特征，却在消融中整体最疼，说明其信号分散在 18 个联合特征里。显式和声特征无一进入前 20，最强的和声相关信号只是 Chroma 在 4 拍与 8 拍延迟上的相似度。

#### 旋律断裂与和声为何被拿掉

旋律轮廓把相邻音程只记上行或下行，同音并入前一方向，比较小节线前后 4 小节窗口的方向序列相似度，边界处相似度下降 \(d\) 为 -0.55，贝斯轮廓互补 \(d\) 为 -0.41。26 个显式和声特征覆盖单和弦根音与性质、多小节滑窗估计的调内级数与 2 小节、4 小节与 8 小节自相似循环结构，和弦靠逐拍模板匹配加贝斯判转位。数据上边界处和弦根音更静止，51.4% 的边界落在同根音小节对之间，非边界仅 27.6%，\(d\) 为 -0.53。但加回 71 维系统仅带来 +0.30 个百分点，5 种子配对 t 检验 \(p\) ≈ 0.10，未达显著，遂移除。和弦标签可被色度向量与贝斯音高隐式替代，反向不行。

### 短语对齐的卷积集成与特征组丢弃的训练细节

结构为 4 层一维卷积，核长依次为 5、5、9 与 17，累计感受野为 5 小节、9 小节、17 小节与 33 小节，单侧各看 2 小节、4 小节、8 小节与 16 小节，分别对应动机、乐句、乐段周期与乐段尺度。输入为逐小节 71 维，输出为逐小节边界概率。选择一维卷积并非算力妥协，原文报告 Transformer 编码器参数多 3.8 倍仍只到 F1 为 0.78。多尺度卷积与二维自相似矩阵方案同样停在稍低平台，换模型不如换特征。

集成由两个成员平均构成，差异只在特征组丢弃率。训练时在配器与鼓组两族中随机挑一族置零，一个成员概率为 20%，另一个为 50%。动机是近半歌曲无鼓声，许多歌曲配器稀疏，强迫模型从残缺信息判边界，放大集成多样性。变量类型上，被丢弃的是整族特征向量，结果去向为前向概率的平均，而非后处理投票。阈值仍只在验证集上优化，测试集不参与。

参数边界清晰。乐器归属的通用 MIDI 编号加音轨名启发式、旋律取最活跃的单声部通道与贝斯取平均音高最低通道等规则不学习，无梯度。26 个和声特征、基于和弦根音序列的 Foote 新颖度与 4 个 Tonnetz 三维调性空间特征在消融中证实冗余，已从最终 71 维中移除。训练均在 CPU 上运行，5 种子保证可复现，原文未披露优化器、学习率与批大小，此处不补。

推理与部署路径同样轻量。双成员前向各算一次每小节概率再平均，无自回归采样与束搜索。判定对象为每小节边界概率，阈值在验证集上自动优化，原文未披露阈值数值、比较符在相等时的取舍与延迟，此处不补。系统无外部检索库，不做跨曲检索与特征库融合，复现时须在验证集上重搜阈值。

### 严格零容差下的主结果：双子集、复刻协议与置信度分层

评测先看协议与划分。去重后 6,048 个文件来自 6,134 个文件的官方列表，按内容哈希去重后无歌曲跨训练集、验证集与测试集。真值来自转录者嵌入的标记事件，主口径为严格容差 0 小节且不裁边，阈值在验证集上自动优化。复刻前人协议时才忽略首尾音符起音点前后 16 小节内的边界。报告为 5 种子平均与标准差，训练全程在 CPU 上完成以保证确定性可复现。子集按转录来源分为 Tubb 与 non-Tubb，而非按流派均衡抽样，内部一致性与记谱惯例相互交织，解读落差时不能简单归因于风格。

#### 主口径与双子集落差

下表为 SLMS 测试集在严格 0 小节容差且不裁边条件下的主结果，列为精确率、召回率与 F1，行为 Tubb、non-Tubb 与全集汇总。全集行括号内为 5 种子标准差，数值越小表示波动越小。阅读时先横向看同行三列的配合，再纵向对比 Tubb 与 non-Tubb 的落差，这为后文起拍记谱对照埋下伏笔。

|  | Precision | Recall | F1 |
| --- | --- | --- | --- |
| Tubb | 0.927 | 0.912 | 0.919 |
| non-Tubb | 0.722 | 0.683 | 0.701 |
| All (5-seed ± std) | 0.835 | 0.807 | 0.821 ± 0.003 |

同组同列逐格核对，Tubb 行三列均高于 non-Tubb 行与全集行。F1 上，Tubb 为 0.919，non-Tubb 为 0.701，全集为 0.821。精确率上，Tubb 为 0.927，non-Tubb 为 0.722，全集为 0.835。召回率上，Tubb 为 0.912，non-Tubb 为 0.683，全集为 0.807。复刻前人忽略边缘 16 小节的协议后，全集升至 0.826，Tubb 至 0.922，non-Tubb 至 0.733，分别高于前人 Tubb 约 6.6 个百分点与 non-Tubb 约 1.7 个百分点。

Tubb 占全集约 63.7%，多为同一作者序列化的十九世纪流行歌曲，记谱高度一致，non-Tubb 则覆盖摇滚、金属、爵士、古典与卡拉伴唱等更杂来源。特征区分度也随子集变化，密度下降的效应量在 Tubb 上绝对值达 2.62，在 non-Tubb 上仅为 0.56，平均音符时值分别为 2.01 与 0.17。记谱惯例进一步放大差距，Tubb 中多数乐段以弱起开始，转录为截断小节加弱起小节，带一度内拍号变化的边界召回率达 0.969，不带此类变化的仅为 0.813。

对照实验将每对截断加弱起重组为完整小节后重新训练与评测，non-Tubb 几乎不变，仅下降约 1.2 个百分点，Tubb 则从 0.919 降至 0.772，两子集差距从 21.8 个百分点收窄至 8.3 个百分点。原文据此估计约六成差距来自弱起记谱而非音乐本身，同时提醒小节融合扰动了特征窗口，该估计仍偏粗略。解读时应把转录惯例与音乐内容分开，前者抬高绝对分数，后者在更杂来源上仍需更强旋律与节奏信号。

#### 置信度分层

下表按输出熵划分的置信度分层结果，行为歌曲子集，列为歌曲数与 F1。熵指全曲各小节二元交叉熵的均值，越低表示每小节概率越贴近 0 或 1，越高表示徘徊在 0.5 附近。阅读时注意分母从全集 429 首切到最自信 386 首、343 首与 300 首，以及最不自信 43 首，F1 均为子集内重新汇总的 5 种子平均。

| Subset | Songs | F1 |
| --- | --- | --- |
| All songs | 429 | 0.821 |
| Top 90% (most confident) | 386 | 0.845 |
| Top 80% | 343 | 0.864 |
| Top 70% | 300 | 0.886 |
| Bottom 10% (least confident) | 43 | 0.499 |

子集内逐格核对，最自信 90% 的 386 首 F1 为 0.845，高于全集 429 首的 0.821。最自信 80% 的 343 首为 0.864，最自信 70% 的 300 首为 0.886，最不自信 10% 的 43 首仅为 0.499。趋势单调，越自信越高，未出现反转。原文点名 Yesterday 与 Cannonball 落在最低 2% 置信区间，其织体、密度与配器变化全曲缺席或均匀分布，正是熵捕捉的无对比状态。

低熵对应果断判断，高熵对应犹豫徘徊，意味着特征在边界与非边界处形不成可用对比。低置信不是度量的失效，而是如实告警，提示该曲假设不成立，需回看配器是否平铺直叙或量化是否松散。本表未报告方差与听测规模，证据限于符号命中率，未做人工听感评测，使用时应与主口径表格配合阅读。

### 拿掉哪一组最疼：鼓组、配器与音高信号的代价排序

消融在最终 71 维模型上做，每次拿掉整族特征重训，5 种子 CPU 确定性取平均，代价记为 F1 变化，单位为百分点，负值表示变差。鼓组与节奏网格 18 个特征联合移除，配器 11 个与色度 11 个等各自成组。另有两类删除发生在定稿前，26 个显式和声特征与 Foote 加 Tonnetz 已不在 71 维内，其代价以后文加回实验说明。

#### 去掉整族的代价排序

下图为按移除代价排序的横条图，横轴为拿掉该族后的 F1 变化，单位为百分点，0 处为完整模型，越向左越疼。纵轴为族名加括号内特征数，颜色区分音乐维度。阅读时先看最长的绿色与蓝色，再看紫色最短条是否贴近 0，这决定了旋律建模是否真在起作用。

[![原论文 Figure 2：Ablation impact by feature family on the final 71-feature model (5-seed, CPU-deterministic).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/9ac77a0d0654/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/9ac77a0d0654/figure-1.png)

*论文图 1：按族移除特征后的 F1 变化，鼓组与配器代价最大，旋律与贝斯几乎无影响（原论文 Figure 2）。*

该单面板横条图中，Drums 与 rhythm grids 共 18 个特征联合移除代价为 -2.15 个百分点，为全图最长条。Orchestration 共 11 个为 -1.80 个百分点，居第二。Chroma 共 11 个为 -1.11 个百分点，为最强的音高类。Timing 与 Structure 共 6 个为 -0.56 个百分点，Position 共 4 个为 -0.45 个百分点，Tutti 共 6 个为 -0.36 个百分点，Register 共 4 个为 -0.25 个百分点。Melody 与 Bass 共 11 个仅 -0.12 个百分点，贴近 0 且与零无统计区分，为最弱的一族。

#### 加回去也无用的和声层

26 个显式和声特征加回最终系统仅带来 +0.30 个百分点，5 种子配对 t 检验 \(p\) ≈ 0.10，未达显著。色度已能替代和弦标签，反向不行。Foote 作用于和弦根音序列的新颖度与 4 个 Tonnetz 特征同样冗余被删。结构搜索的另一面是换模型无增益，Transformer 参数多 3.8 倍仍只到 F1 为 0.78，短语对齐核在均值持平下多种子方差最低。未胜出项明确，旋律与贝斯轮廓族基本可忽略，系统仍缺可用的旋律乐句结构。

### 何时不可信：失效模式、格子假设与复现前提

失效有三类可复述的模式。平编曲全曲同班乐器，配器与密度无信号，偏弱的旋律轮廓补不上。相位歧义常见于雷鬼类休止起手，人看旋律知乐句未换，伴奏重的特征却在乐器进入的第一小节抢跑。松散量化让小节级特征变噪，起音分布与鼓律动相似首当其冲。反例是巴赫键盘对位，独立声部取代主伴织体，仍拿到 F1 为 0.84，说明系统对复调有意外鲁棒性。缺 MIDI 元数据时用启发式兜底，旋律取最活跃的单声部通道，贝斯取平均音高最低通道。

方法只承诺格子音乐，即离散音高加量化时值落在节拍网格上，松散演奏 MIDI 会破坏小节特征，必要而非充分。拍号假设更具体，起音分布与 16 步网格预设四拍小节，SLMS 中仅 50.5% 小节记为 4/4，54.6% 歌曲至少变拍一次。混拍文件几乎全在最好子集，Tubb 的 236 首中 196 首混拍，non-Tubb 的 193 首中仅 30 首。non-Tubb 全程他拍 F1 为 0.547，全程 4/4 为 0.725，试过拍号自适应切分反而更差。起拍对照把截断加弱起两小节拼回整小节，non-Tubb 仅降 1.2 个百分点，Tubb 降至 0.772，子集差从 21.8 收至 8.3 个百分点，约 60% 可归因于记谱，合窗扰动使之仅为粗估。

置信度提供可解释的改进入口。每首取全曲各小节二元交叉熵的均值，低熵表示每小节概率贴近 0 或 1，高熵表示徘徊在 0.5 附近无对比。低置信歌曲多为无惊喜状态，变化缺席或均匀分布，低分是正确判断而非度量失效。起音分布正是从此类失败歌曲的排查中发现，说明特征缺什么可被点名。未来方向为旋律乐句结构、次拍切分、内嵌歌词与流派专用特征，弱调性解释下流行乐不再靠终止式收束，转由织体与力度呼吸标记段落。

复现前提分三件事说。代码当前可用，仓库含完整特征目录、定义与校验套件，文档覆盖安装、推断与微调。独立权重下载原文未披露，实际为 CPU 从零训练的双成员集成，无需加载大模型权重。系统可直接运行，阈值在验证集上自动优化，附录未在所给材料中出现。部署只验证了结构化 MIDI，松散量化、他拍全曲与乐队外语境不在保证内，选型时应先看置信度再听高低两端的试听对照。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号 MIDI 按小节切分，每小节 71 维特征，卷积感受野 5 小节、9 小节、17 小节与 33 小节，严格容差 0 小节，复刻协议忽略首尾 16 小节内边界，原文未披露采样率与实时率
- **训练与评测数据**：SLMS 数据集 6,134 个文件去重后 6,048 个文件，Tubb 占 63.7%，non-Tubb 覆盖摇滚、金属、爵士、古典与卡拉 OK，测试集 429 首，阈值在验证集上优化，真值来自 MIDI 标记事件
- **算力与训练耗时**：训练均在 CPU 上运行，5 个随机种子确定性取平均，原文未披露 CPU 型号数量与训练耗时
- **核心超参数与配置**：4 层一维卷积核长 5、5、9 与 17，集成两成员特征组丢弃率 20% 与 50%，鼓组 16 步网格加 Foote 核宽 W 为 4，优化器与学习率原文未披露
- **推理速度与部署开销**：双成员概率平均加验证集阈值判定，原文未披露延迟、实时率、吞吐与显存占用
- **开源产物与协议状态**：代码当前可用，仓库提供完整特征目录、定义与校验套件，文档覆盖安装、推断与微调，权重下载原文未披露
- **附录与补充材料要点**：所给材料未见附录，参考文献与致谢外无补充实验细节

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：修剪协议下 F1 为 0.826 超越基线 0.784 共 4.2 个百分点，5 种子标准差仅 0.003 且 Tubb 与 non-Tubb 均领先。

- 核心优势：鼓组与节奏网格去除降 2.15 个百分点、配器去除降 1.80 个百分点的直接家族消融支撑纹理节奏主导结论。

- 核心优势：截断加弱起重组控制实验使子集差距从 21.8 降至 8.3 个百分点，粗估约 60% 来自弱起记谱膨胀。

- 主要短板：结论限于格子西方流行 MIDI，全曲非 4/4 的 non-Tubb 歌曲 F1 仅 0.547 且仅 SLMS 单语料无跨数据集验证。

- 主要短板：阈值数值、优化器学习率批量步数、隐藏维与总参数量均未说明，严格复现需查仓库脚本。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
