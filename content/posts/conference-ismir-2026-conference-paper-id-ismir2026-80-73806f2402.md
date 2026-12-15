---
title: "CODA: Cascaded Online Discontinuity-Aware Alignment for Real-Time Image-Based Score Following"
date: 2026-12-15
draft: false
description: "CODA 把图像跟随重构为系统到小节到音符的级联选择并以静音中断恢复任意跳跃，在 MSMD 合成与真实录音上达到实时最优，但仅限钢琴独奏与已知版式且依赖静音可观测。"
tags: ["基准测试", "多模态学习", "状态空间模型", "乐谱对齐"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "级联选择与静音中断如何实现实时图像乐谱跟随"
paper_digest_original_title: "CODA: Cascaded Online Discontinuity-Aware Alignment for Real-Time Image-Based Score Following"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-80"
paper_digest_workbench_source_sha256: "8803a37a825b9a729b3d92e3a657288ea2dca46471c077ff846f21456cc0d014"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_80.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=13vHjQqIogPeJtpR6eCLV23pbJFPZye79&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "乐谱对齐"
paper_digest_score: 7.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "CODA 把图像跟随重构为系统到小节到音符的级联选择并以静音中断恢复任意跳跃，在 MSMD 合成与真实录音上达到实时最优，但仅限钢琴独奏与已知版式且依赖静音可观测。"
paper_digest_reader_sections: [{"heading":"纸面图像实时跟随为何被多分辨率分歧与反复跳跃同时卡住","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"CODA 两路编码与三级级联选择的时间解码总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"系统选择、小节选择与音符回归如何逐级收窄搜索","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"两阶段课程训练、跳跃增强与静音中断恢复如何协同","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"合成音频、真实录音与两类跳跃下的跟踪精度与恢复代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉级联、交叉注意与束搜索后精度损失多少","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"仅限钢琴独奏与合成谱面的假设边界与复现条件","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Don Wright Faculty of Music, Western University, Canada"],"name":"Yining Yang"},{"affiliations":["Department of Electrical and Computer Engineering, University of Alberta, Canada"],"name":"Ruogu Chen"},{"affiliations":["Department of Electrical and Computer Engineering, University of Alberta, Canada"],"name":"Jie Han"}]
paper_digest_abstract_sha256: "fec5a8dedf3bb51988438e66ee49d75426daf29b7b73c5da1eb974d1ae6f51b9"
paper_digest_sidecars: {"citation.bib":{"sha256":"e675d31e7c776d670cda8f87f9c9f8eeac5cb6ba08554d85eeb9ac98552a495c","url":"/audio-research-portal/client/papers/2026-12-15/conference-73806f2402170160d5fda0cc/citation.bib"},"citation.json":{"sha256":"9aea0d5a2c308e94f93ea49811fc7778ea2e2340b08b4aafa172a2eca9f598cc","url":"/audio-research-portal/client/papers/2026-12-15/conference-73806f2402170160d5fda0cc/citation.json"},"citation.ris":{"sha256":"47d1cd02eaa42b1d4a690e6bd8bd89604a74015e371dc8e46975ed8cfe77ac3a","url":"/audio-research-portal/client/papers/2026-12-15/conference-73806f2402170160d5fda0cc/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2af2aba7169344118bcb029d9b13c865b93ebf5fcd5b83932548419e85f5a366","url":"/audio-research-portal/client/papers/2026-12-15/conference-73806f2402170160d5fda0cc/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-80"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_80.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=13vHjQqIogPeJtpR6eCLV23pbJFPZye79&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0d496d779581ff46afde1b6a5d2ba324430a47e57c198e65afd37f33e1441c10"
paper_digest_api_reader_plan_sha256: "ed2e4badc3579a8b798c9eba08a9f37195e03fb9cf2f559a6e68f265e3c32e67"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ac3b8a859a2fb1f467ea694a8b3a71a376cd0df142d7a95b0c9323461982d5f6"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "d4531edabd7ecbb28bd39a89e323555b0aa834b8dd1eea1d705e8f2c6e337da1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "24c83c76c6131c81fe768bfca64a9dae61899ed220cdb0a36fc28fff3f471f50"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0e272999946452f65312d12293db075ad2b4dabef8e4dcc590d5a9b1c56fbb41"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"task","id":"task.score-alignment","label":"乐谱对齐"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 级联选择与静音中断如何实现实时图像乐谱跟随

> 英文题目：*CODA: Cascaded Online Discontinuity-Aware Alignment for Real-Time Image-Based Score Following*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-80`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_80.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=13vHjQqIogPeJtpR6eCLV23pbJFPZye79&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [乐谱对齐](/audio-research-portal/papers/?concept=task.score-alignment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.4/10** | 创新 7.6/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.6/10 | 开源 6.0/10 | 可复现 6.0/10 | 工程/实践 7.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Yining Yang：Don Wright Faculty of Music, Western University, Canada
- Ruogu Chen：Department of Electrical and Computer Engineering, University of Alberta, Canada
- Jie Han：Department of Electrical and Computer Engineering, University of Alberta, Canada

## 📌 核心摘要

**问题与瓶颈：** 实时谱面跟随指根据流式演奏音频实时定位乐谱图像上的演奏位置，用于自动伴奏、自动翻页与同步显示，输入是连续音频流与静态谱面页图像，输出是当前演奏位置。现有基于图像的多分辨率路线以 YOLO 式检测同时独立预测谱表系统、小节与音符框，三个预测头之间无几何约束，常出现音符不在预测小节内或小节不在预测系统内的不一致，且小节与音符头需在整页搜索全部候选，增加了误检与抖动。更根本的是谱面位置事先已知，逐帧从零检测属于多余建模，而重复、D.C. 与 coda 跳跃等非单调中断在 MSMD 测试集 94 首中有 66 首含书面重复结构并产生 131 次跳跃，却无实时图像法提供显式恢复机制。

**核心思路与方法架构：** 与最接近的 CYOLO-SB 独立三头检测相比，CODA 的增量是把跟随重构为已知候选上的级联选择并保留音频条件视觉与时序解码，仅把预测关系从并行改为系统到小节再到音符的串行约束。22,050 Hz 音频经 2048 点短时傅里叶变换与 1102 跳长得到约 20 fps 的 78 维对数滤波器组，送入两层因果状态空间音频编码器 Mamba，以循环状态累积因果历史，输出 128 维条件向量与最近 64 帧缓冲，灰度谱面页缩至固定宽 416 像素后经卷积骨干与特征金字塔得到步长 8 共享特征图。对每个候选区域，感兴趣区域对齐按包围盒裁出固定尺寸特征块，经特征线性调制与卷积后，在系统与小节阶段再以缩放点积交叉注意力融合最近音频历史得到对数概率，音符阶段则在获胜小节内直接回归小节局部坐标。波束搜索每帧保留 3 个系统候选与每系统 3 个小节候选，并以可学习的非正时间转移惩罚偏好平滑推进，静默驱动的中断模式在检测到静默时清零惩罚并扩大波束以重定位，全程保留 Mamba 隐状态以维持因果流式约束，冻结范围未说明。

**关键实验与核心代价：** 在 MSMD 设置 I（94 首合成谱面配合成音频）上，以低于阈值的累计跟踪率（越高越好，阈值含等于）为指标，CODA 在小于等于 0.10 秒达到 0.914，高于 CYOLO-SB 的 0.837，且小节准确率从 0.890 变为 0.975，系统准确率从 0.963 变为 0.991。在设置 II（同合成谱面配 16 首真实钢琴录音）上小于等于 0.10 秒为 0.743，高于 CYOLO-SB 的 0.630。以自动音乐转写为前端的符号级方法因依赖符号中间表示未纳入直接比较。在跳跃基准上，重复子集 131 次标注跳跃的 1 秒内系统恢复率为 0.78，高于无中断模式的 0.29 与 CYOLO-SB 的 0.12，平均恢复延迟为 0.72 秒，低于 CYOLO-SB 的 4.31 秒，而随机子集 84 次跳跃更难，仅为 0.64。主导收益来自级联，消融显示去掉级联后小于等于 0.10 秒从 0.914 变为 0.869。代价方面模型仅 2.0M 可训练参数，单帧推理 12.8 ms（78.1 fps），在 20 fps 下处于 50 ms 实时预算内。本任务为位置跟踪，未报告人工主观听感指标。

**适用边界与深读导览：** 结论成立依赖已知版式元数据提供的系统与小节候选、独奏钢琴 MSMD 合成谱面训练，以及以静默作为可观测跳跃线索这一实用但非普适假设，作者引用的单簧管分析为 63 次重复与跳跃中 59 次前有长于 500 ms 中断。未覆盖场景包括扫描谱面、商业录音、现场麦克风、其他独奏乐器与室内乐交响编制及无静默跳跃，代码已公开，演示页未提及。深读应沿同一跳跃样本核对训练时跳跃增强的标签冻结与推理时惩罚清零加波束扩大的联动，以及级联约束与时间先验各自对整页误检的抑制作用。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ValleyC/CODA> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 纸面图像实时跟随为何被多分辨率分歧与反复跳跃同时卡住

实时乐谱跟随要求模型在演奏进行的同时，把不断流入的音频与静态谱面图像对齐，逐帧指出当前奏到何处，支撑自动伴奏、自动翻页与同步显示等交互应用。经典路线依赖 MIDI 或 MusicXML 等符号谱，缺谱时无法运行。图像路线直接处理谱面像素，早期做法只看局部小图并粗分到谱表桶，视野窄且空间分辨率低，跟踪一旦偏离就难以重新咬合。

最近的多分辨率检测把系统、小节与音符当作三类目标同时预测，三头并行且互无约束，学出的结构一致性全靠隐式记忆，常出现音符落在所选小节之外、小节落在所选系统之外的分歧。更关键的是，每头都要在全页候选上搜索，重复纹理会被放大为不稳定。原文强调谱面版式已知、全部候选框已知，此时从零检测属于多余动作，真正任务是在已知集合中做选择，这为级联收窄埋下伏笔。

第二处瓶颈是不连续。反复、从头反复与尾声跳跃在实际演奏中常见，符号跟随早有显式转移建模，实时图像跟随却无在线恢复机制。原文统计 MSMD 测试集 94 首中有 66 首含书面反复结构，按标准演奏顺序产生 131 次跳跃，占比之高与机制之缺形成反差。符号域的观察显示 63 次反复与跳跃中有 59 次之前出现超过 500 ms 的静音间隙，这为把静音作为可观测恢复线索提供了依据。

CODA 的跟踪侧把联合分布分解为先选系统、再在系统内选小节、最后在小节内回归小节局部坐标系下的音符位置，几何包含由构造保证，搜索范围逐级缩小。音频流以 78 维对数滤波器组按 20 帧每秒输入双层因果 Mamba 编码器，视觉流以灰度定宽谱面经卷积主干与特征金字塔输出步幅 8 共享特征图。候选块经感兴趣区域对齐取出后接受音频向量驱动的条件调制，系统与小节阶段再以交叉注意力研读最近 64 帧音频历史，实现视觉与听觉证据的对照打分。

时间解码与恢复构成另一半分工。波束搜索每帧保留 3 个系统候选与每个系统下 3 个小节候选，仅在优胜系统小节对上回归音符，可学习时间先验对停留转移固定为零、其余转移钳制为非正，既鼓励平滑推进又允许音频证据强时覆盖惩罚。跳跃增强在训练时以可控概率拼接源音频、3 帧至 12 帧静音与随机目的地并冻结源处先验，迫使模型在有偏先验下重定位。推理时归一化能量开启与释放门限分别为 0.1 与 0.25，需要 3 个低能量帧约 150 ms 过滤瞬时凹陷，回升后 8 帧约 400 ms 宽限期提供重定位证据，全程保留循环状态以维持静音间隙两侧的时序连续。

### CODA 两路编码与三级级联选择的时间解码总览

要一次看清音频流与谱面图像如何在共享特征图上汇合，建议先对照总体结构图梳理两路编码、三个级联阶段与时间解码的分工，再逐段跟踪张量形状、帧率变化与条件注入点，特别留意全局向量与缓冲分别去向何处，为后文逐模块拆解打下基础。该图把输入、编码、级联选择与时间解码放在同一视野，有助于建立端到端心智模型。

[![原论文 Figure 1：Overview of the CODA architecture.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/f4e72bbfc03d/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/f4e72bbfc03d/figure-1.png)

*论文图 1：因果音频编码与共享视觉特征经三级级联选择与束搜索融合时间先验的总体流程（原论文 Figure 1）。*

总体流程从左向右分为输入、编码、级联选择与时间解码。音频分支把波形变为 78 维对数滤波器组，帧率约 20 帧每秒，经两层因果 Mamba 编码得到全局条件向量 \(z_t\) 与最近状态缓冲 \(H_t\)。视觉分支把灰度谱面统一到固定宽度，经卷积主干与特征金字塔得到步长 8 共享特征图 \(F\)。3 级分别对全部系统框、所选系统内小节框与所选小节做感兴趣区域对齐、条件调制与卷积，前 2 级再做交叉注意并输出对数几率经束搜索融合时间先验，末级用 Sigmoid 回归小节局部坐标。

取 1 秒输入按原文规格走一遍有助于建立量级感。1 秒 22,050 Hz 音频约 22,050 个采样，经 2,048 点短时傅里叶变换与跳长 1,102 得到约 20 帧，每帧 78 维，共 20 × 78 个系数。两层因果 Mamba 逐帧更新循环状态，每帧输出 128 维条件向量，另保留最近 64 帧输出组成缓冲参与交叉注意。视觉侧固定宽度为 416 像素，高度随页面而变，步长 8 特征图宽度约为 52，通道数与感兴趣区域对齐后的固定块尺寸原文未披露，只能记为未披露维度，不可按惯例补齐。

相对最近基线 CYOLO-SB 的实质增量在于把并行检测改为级联选择，把全页搜索改为系统内与小节内搜索，并加入可学习时间先验与静音驱动中断。保留的是全页共享特征与音频条件调制的思路，替换的是输出约束与时间解码。因果 Mamba 只依赖历史，单帧处理耗时 12.8 ms，对应 78.1 帧每秒，低于 20 帧每秒输入下 50 ms 实时预算，为在线运行留下余量，显存与整批耗时原文未给出完整拆分。

### 系统选择、小节选择与音符回归如何逐级收窄搜索

要理解级联如何保证几何包含，建议先看真实谱面上的跟踪输出示例，观察系统框、小节框与音符标记的嵌套关系，再对照文字理解每级的候选范围、输出类型与结果去向，重点体会先定大范围再定小范围如何收窄重复纹理的歧义，为理解束搜索的候选剪枝做好铺垫。

[![原论文 Figure 2：CODA tracking output on an MSMD score page.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/f4e72bbfc03d/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/f4e72bbfc03d/figure-2.png)

*论文图 2：真实谱面上系统框、小节框与音符标记三级嵌套的跟踪输出示例（原论文 Figure 2）。*

示例中绿色框标出所选系统，蓝色框标出所选小节，红色竖线与圆点标出音符位置，蓝色框完全落在绿色框内，红色标记完全落在蓝色框内，直观呈现预测必满足包含关系。与三头独立预测可能出现跨框分歧不同，这里先定系统再定小节最后定点，错位在构造上即被排除，重复乐段的歧义也被限制在当前系统与小节之内。

每候选区域的处理起点是共享特征图 \(F\) 上的感兴趣区域对齐，得到固定块 \(f_r\)。音频向量 \(z_t\) 经两组线性投影得到缩放与偏置，以逐元素方式调制视觉块，再经卷积得到条件版本。系统级与小节级进一步把展平后的视觉查询与缓冲 \(H_t\) 的投影做缩放点积交叉注意，使每个候选能聆听最近 64 帧的细粒度时序证据。系统与小节经自适应平均池化、线性分类与归一化输出对数几率，音符级跳过交叉注意，直接在所选小节上回归小节局部坐标 \(u_t\)，其分量均在 0 至 1 之间，经 Sigmoid 保证不越界。此处为音频与视觉的融合而非外部检索，候选均来自本页版式元数据。

时间解码先对全页系统打分保留前 3 名，对每名系统内的小节打分各保留前 3 名，音符头只在胜出的系统与小节对上执行一次，计算量集中在窄波束内。复合分把系统对数几率、小节对数几率与可学习转移惩罚 \(τ_s\)、\(τ_b\) 相加，停留转移固定为 0，其余惩罚钳制为非正，鼓励平滑又允许音频证据强时覆盖。取一帧为例，若某系统声学得分高且惩罚小而另一系统声学略高但背负大跳惩罚，前者仍胜出，其中 \(s_t\) 与 \(b_t\) 为离散索引，\(u_t\) 为连续坐标，\(h_t\) 为因果历史与页图像组合，前两者去向为束搜索，后者经小节框映射为像素再经起始到像素映射插值为时间。

### 两阶段课程训练、跳跃增强与静音中断恢复如何协同

要区分训练时的人工跳跃构造与推理时的能量门限切换，建议对照跳跃恢复机制图的上下面板，分别跟踪先验标签冻结与波束放宽的时机，再理解静音线索如何衔接两端，特别注意训练为前向拼接而推理为状态机切换，二者方向一致但触发条件不同，对照阅读可避免混淆。

[![原论文 Figure 3：Jump recovery mechanism. (a) Jump augmentation during training. (b) Break mode at inference.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/f4e72bbfc03d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/f4e72bbfc03d/figure-3.png)

*论文图 3：训练跳跃增强拼接静音与目的地与推理中断按能量切换波束的恢复机制（原论文 Figure 3）。*

子图 a 为训练增强，时间轴自左向右为源音频、静音间隙与目的地音频，静音标注为 3 至 12 帧，目的地起始附近另标 1 至 8 帧，下方先验标签在源处为源位置、间隙处冻结于源、目的地处切换为目的地，并以箭头注明模型必须重新定位。子图 b 为推理中断，能量曲线在阈值虚线上下穿越，依次经历正常演奏、检测到静音的灰段、优雅窗口的黄段与恢复正常，状态条对应正常、中断、重定位与正常，正常时波束为前 3 个系统，中断与重定位时惩罚受抑且波束扩至全部系统，中断时位置冻结，窗口结束后提交新位置。

训练分两阶段以缩小训练与推理的差距。第一阶段 30 轮始终用真实系统路由，让小节头在理想选择下学习区分。第二阶段 20 轮从第一阶段断点继续，自预测系统以概率 \(p_{pred}\) 混入，该概率在前 5 轮内从 0 线性升至最大值 0.7。当自预测系统错误且不含真实小节时，该帧小节与音符损失被遮蔽，因无有效监督目标，系统损失保持有效以纠正系统头。系统与小节用交叉熵，音符用均方误差，三者经可学习不确定性加权融合，权重参数 \(σ_s\)、\(σ_b\) 与 \(σ_n\) 自动平衡任务尺度。

跳跃增强以可控概率拼接样本，插入 3 至 12 帧静音后接同页或异页随机目的地，同页时先验仍冻结于源，迫使模型在偏置先验下靠音频证据重定位。目的地按加权混合抽取，反复占 40%，小节校正占 15%，跳过占 15%，重起占 10%，跨页跳跃占 10%，随机占 10%，另有空间位移、变速、冷启动截断与房间脉冲响应卷积模拟话筒与房间。推理用归一化能量迟滞判据，开启阈值为 0.1，释放阈值为 0.25，需连续 3 帧低能量约 150 ms 才进入中断，恢复后 8 帧约 400 ms 优雅窗内惩罚仍受抑，Mamba 隐状态全程保留以维持静音两侧的时间连续，方向始终为因果前向，不存在反向采样。

### 合成音频、真实录音与两类跳跃下的跟踪精度与恢复代价

评测沿用 MSMD 的标准划分，354 个训练、19 个验证与 94 个测试，设置一用 94 首合成谱面配合成音频，设置二用其中 16 首合成谱面配真实钢琴录音，检验对真实音色的泛化，需要商业扫描谱的设置三与设置四因未公开而未纳入。评测在每个真实音符起始处取值，先把像素预测经真实起始到像素映射插值为时间，再取预测与真实起始的绝对时间差，统计误差不超过 0.05 秒、0.10 秒、0.50 秒、1.00 秒与 5.00 秒的起始比例，数值越高越好。系统精度与小节精度定义为被评测帧中预测与真实一致的帧比例，分母为帧而非曲目，属按起始与按帧合并而非按曲目宏平均。基线数值均取自同一协议的已有报告，其中 CYOLO-SB 加额外数据的变体因同时改变数据与模型，只能报联合差异，不做单一归因，也未见方差与置信区间。

#### 合成与真实音频下的总体精度

设置一中 CODA 在 0.10 秒阈值下为 .914，CYOLO-SB 为 .837，小节精度分别为 .975 与 .890，系统精度分别为 .991 与 .963。设置二中 CODA 在 0.10 秒阈值下为 .743，CYOLO-SB 为 .630。CYOLO-SB 加额外专有数据的变体在设置一 0.10 秒阈值下为 .861，在设置二为 .706，仍低于 CODA，但因训练数据不同不能视为同条件对照。总体看合成到真实存在明显落差，真实录音的混响、触键与调音偏离合成分布，16 首子集规模也小于全量测试，结论外推需谨慎，且原文未报告人工听测，仅为位置误差统计。

#### 反复与随机两类跳跃的恢复对比

跳跃评测基于 94 首测试的人工反复结构标注划分，66 首含书面反复产生 131 次按标注演奏顺序的跳跃，28 首无反复每首随机放置 3 跳共 84 跳作为压力测试。指标为跳后 1.0 秒与 2.0 秒内找回正确系统的比例、从音频恢复到首次正确系统预测的平均延迟秒数，以及跳后 5 秒窗内误差不超过 1.0 秒的起始比例，延迟越低越好，其余越高越好。

下面先看反复子集的恢复表，该表保留了可直接运行的完整 CODA、去掉中断模式的变体与 CYOLO-SB 基线，便于隔离静音恢复的贡献。阅读时注意分母均为跳跃次数，延迟单位为秒，跳后跟踪为 5 秒窗内误差不超过 1.0 秒的起始比例，三者方向不同不可直接相减，完整 CODA 为实际可运行策略，去掉中断的变体用于对照。

| Subset | Method | Sys recovery @1 s | Sys recovery @2 s | Lat. (s) | Post-jump ≤1 s |
| --- | --- | --- | --- | --- | --- |
|  | CYOLO-SB | .12 | .20 | 4.31 | .35 |
| Repeat | CODA w/o break | .29 | .44 | 2.63 | .54 |
|  | CODA (full) | .78 | .91 | 0.72 | .82 |

反复子集内完整 CODA 在 1 秒内恢复率为 .78，2 秒内为 .91，平均延迟为 0.72 秒，跳后跟踪为 .82，同子集同列逐格高于 CYOLO-SB 的 .12、.20、4.31 秒与 .35，也高于去掉中断模式的 .29、.44、2.63 秒与 .54。去掉中断后时间惩罚抗拒大跳，说明放宽惩罚与放宽波束是恢复的关键，而非级联本身自动具备跳跃能力。

再看随机子集的压力测试表，同一组模型在任意位置起跳时恢复更难，可检验对非乐句边界起跳的泛化，而非记忆反复位置。表格结构与反复子集一致，指标定义与单位相同，便于同模型跨子集对比难度，但跨表最优不可直接互判，需各自核对同子集同列，随机跳的任意性使其成为更严苛的上限测试。

| Subset | Method | Sys recovery @1 s | Sys recovery @2 s | Lat. (s) | Post-jump ≤1 s |
| --- | --- | --- | --- | --- | --- |
|  | CYOLO-SB | .08 | .15 | 5.18 | .27 |
| Random | CODA w/o break | .23 | .38 | 3.07 | .46 |
|  | CODA (full) | .64 | .80 | 1.24 | .71 |

随机子集内完整 CODA 在 1 秒内恢复率为 .64，2 秒内为 .80，平均延迟为 1.24 秒，跳后跟踪为 .71，同子集同列仍高于 CYOLO-SB 的 .08、.15、5.18 秒与 .27，以及去掉中断模式的 .23、.38、3.07 秒与 .46。两子集对比可见标注反复多在乐句边界恢复，随机跳可在任意起始处恢复因而更难，延迟从 0.72 秒升至 1.24 秒，跳后跟踪从 .82 降至 .71，压力测试的代价清晰。

### 去掉级联、交叉注意与束搜索后精度损失多少

消融在设置一合成条件下每次只去掉或关闭一个部件，其余保持不变，用于隔离各因素的独立贡献，多因素同变时只报联合差异。该节先以完整 CODA 为锚点建立量级感，再引用原文逐行报告的降幅讨论级联、束搜索、交叉注意、时间先验与调度采样的边际作用，不做跨量纲相减。

下面精简表仅展示完整 CODA 一行作为锚点，原文完整 Table 3 中其余消融行本精简表未列出，阅读时以原文报告的降幅为准，不据此单行称最优。表头保留原始分组，起始阈值单位为秒，帧精度为系统与小节一致的帧比例，数值均为比例而非百分比，理解时注意分母为起始或帧而非曲目。

| Variant | Onset error threshold (s) ≤.05 | Onset error threshold (s) ≤.10 | Onset error threshold (s) ≤.50 | Onset error threshold (s) ≤1.0 | Frame accuracy Bar | Frame accuracy Sys |
| --- | --- | --- | --- | --- | --- | --- |
| CODA (full) | .897 | .914 | .955 | .981 | .975 | .991 |

精简表内完整 CODA 在 0.05 秒、0.10 秒、0.50 秒与 1.0 秒阈值下分别为 .897、.914、.955 与 .981，小节精度为 .975，系统精度为 .991。原文报告去掉级联在 0.10 秒阈值下降幅最大，小节精度从 .975 降至 .931，束搜索、交叉注意与时间先验的降幅次之，调度采样个体影响最小但在各阈值上均有稳定增益，具体数值以原文逐行报告为准。

消融能隔离的是单部件在完整系统中的边际作用，不能说明部件组合的交互效应，也未覆盖中断模式在标准跟踪中的开关，因标准曲目跳跃稀少而跳跃评测已单独隔离中断。未见方差与显著性检验，阈值较宽时差距收窄，5.00 秒阈值下各方法均接近饱和，区分度主要集中在 0.10 秒与 0.50 秒等严格阈值。

### 仅限钢琴独奏与合成谱面的假设边界与复现条件

CODA 的训练与评测仅限 MSMD 的钢琴独奏，音色、织体与版式相对单一，标准划分为 354 首训练、19 首验证与 94 首测试，向其他独奏乐器的迁移属自然下一步但未经验证。室内乐与管弦乐存在音色重叠、更密版式与多声部同时进行，候选小节的声学区分度与视觉拥挤都将变化，现有级联与注意容量是否足够仍属推测。

部署条件同样受限。谱面均为合成图像，音频主体为合成，仅 16 首配真实录音，扫描页、商业录音与现场话筒输入均未评测，需要商业扫描谱的设置三与设置四缺席，房间脉冲响应增强只能近似话筒与房间，真实混响与噪声下的能量门限迟滞是否误触发或漏触发未见实测。跳跃评测虽覆盖 66 首含反复结构的 131 次标注跳跃与 28 首无反复结构上的 84 次随机跳跃，但随机跳跃可起于任意位置，标注反复多起于乐句边界，两者难度并不等同。

方法还严格依赖版式元数据提供的系统与小节框，无框页面无法直接套用。训练分两阶段推进，先用真实系统路由 30 个轮次，再以自预测系统按概率混入微调 20 个轮次，自预测比例线性升至 0.7，并在系统选错时屏蔽小节与音符损失，系统损失保持有效以持续纠偏。即使如此，系统选错仍会连带下游全错，恢复又依赖静音可观测，无间隙的连奏跳跃仍可能错过，这是级联选择为一致性付出的结构代价。

工程侧模型为 2.0M 可训练参数，单帧 12.8 ms，78.1 帧每秒，满足 20 帧每秒下 50 ms 预算，训练在单张 48 GB 显存设备上完成。代码已在公开仓库提供，配套说明覆盖安装、推理与微调，属可复现的起点，但权重下载、一键运行与跨设备延迟需对照仓库内说明确认，三者不可混为一谈。所给材料未见附录，上述边界均以正文与参考文献为准。

综合看，级联选择把几何一致由学习目标变为构造保证，静音中断把任意跳跃的恢复统一为放宽时间约束加放宽波束，附带的反复感知跳跃评测为图像跟随首次提供标准化不连续协议。原文指出，更大规模的真实录音配扫描谱数据将同时惠及本工作与全领域，向其他独奏乐器扩展是自然第一步，室内乐与管弦乐的音色重叠与多声部、扫描页与现场输入的实测仍待补足，选用时需权衡谱面准备成本与实时性收益。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频采样率为 22,050 Hz，短时傅里叶变换点数为 2,048，跳长为 1,102，约 20 帧每秒，78 维对数滤波器组覆盖 60 Hz 至 6 kHz，谱面转为灰度并统一固定宽度为 416 像素，特征金字塔输出步长 8 特征图，音频缓冲保留最近 64 帧，束搜索保留 3 个系统与每系统 3 个小节，中断判据归一化能量开启阈值为 0.1 且释放阈值为 0.25，需连续 3 帧低能量约 150 ms 进入中断，恢复后 8 帧约 400 ms 优雅窗，单帧推理耗时 12.8 ms 对应 78.1 帧每秒，满足 20 帧每秒下 50 ms 实时预算
- **训练与评测数据**：训练与评测均基于 MSMD 数据集，采用已有预处理版本，含谱面图像与逐音符坐标及系统与小节框标注，配 22,050 Hz 合成音频，标准划分为 354 个训练与 19 个验证及 94 个测试，另设 16 首子集配真实钢琴录音检验泛化，跳跃评测复用 94 首测试并按是否含书面反复分为 66 首反复与 28 首随机，前者产生 131 次标注跳跃，后者每首随机放置 3 跳共 84 跳
- **算力与训练耗时**：全部训练与实验在单张 NVIDIA RTX A6000 GPU 上完成，显存为 48 GB，搭配 Intel Xeon Gold 5218R CPU 与 64 GB 内存，第一阶段训练 30 轮，第二阶段微调 20 轮，推理按每音频帧计时
- **核心超参数与配置**：优化器为 AdamW，批大小为 16，余弦学习率衰减，梯度裁剪范数为 1.0，第一阶段学习率为 \(5\times10^{-4}\) 且始终用真实系统路由，第二阶段学习率为 \(1\times10^{-4}\) 且自预测混入概率经前 5 轮线性升至最大值 0.7，Mamba 编码器为 2 层，隐维度为 64，状态维度为 16，卷积宽度为 4，扩展因子为 2，投影至 128 维条件向量，交叉注意为 4 头，束宽为系统 3 与小节 3，跳跃目的地按反复 40%、小节校正 15%、跳过 15%、重起 10%、跨页跳跃 10% 与随机 10% 加权抽取
- **推理速度与部署开销**：每音频帧处理耗时为 12.8 ms，对应 78.1 帧每秒，在 20 帧每秒输入下低于 50 ms 实时预算，模型可训练参数量为 2.0M，中断期间波束扩至全部系统且每系统保留 3 个小节，正常时仅保留前 3 个系统
- **开源产物与协议状态**：代码已在 GitHub 公开，配套说明完整并覆盖安装、推理与微调，评测沿用公开 MSMD 划分与 16 首真实录音子集，权重下载与一键运行细节需对照仓库内说明确认，不可把代码公开等同于权重可直接运行
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：设置 I 小于等于 0.10 秒达 0.914 高于 CYOLO-SB 的 0.837，小节准确率 0.975 高于 0.890，设置 II 亦超越私有数据参考。

- 核心优势：重复子集 1 秒系统恢复率 0.78 高于无中断模式 0.29 与 CYOLO-SB 的 0.12，平均延迟 0.72 秒远低于 4.31 秒。

- 核心优势：五项每次单因素直接消融均正向且级联退化最大，单帧推理 12.8 毫秒满足 20fps 下 50 毫秒实时预算。

- 主要短板：基线数值直接取自 Henkel 和 Widmer 报告未重跑且未报告置信区间与统计检验，版本与随机性不可控。

- 主要短板：仅在 MSMD 独奏钢琴合成谱面验证，缺扫描谱商业录音现场麦克风及无静默跳跃失效分析，跳跃标注未经独立校验。

- 主要短板：卷积骨干层数与 FPN 通道及 ROI 对齐输出与 FiLM 投影维度等关键结构细节缺失，总参数初始化与训练时长未说明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
