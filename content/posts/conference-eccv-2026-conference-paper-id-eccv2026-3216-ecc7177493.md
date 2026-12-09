---
title: "A First Exploration of Neuromorphic OT-CFM for Multi-Speaker VSR"
date: 2026-11-29
draft: false
description: "针对多人遮挡与帧间信息丢失导致的唇语难题，LipsFlow 以跟踪切分加可学习事件流与说话人条件直线流匹配实现转写，在 DVS-Lip 上以 22.3% 的 WER 与 240 ms 延迟达到展示行内最优精度与实时速度，代价是依赖同步音频做主动标注且严重遮挡仍有退化。"
tags: ["对比学习", "流匹配", "唇读"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "神经形态事件流与直线流匹配如何实现多人实时唇语识别"
paper_digest_original_title: "A First Exploration of Neuromorphic OT-CFM for Multi-Speaker VSR"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3216"
paper_digest_workbench_source_sha256: "1918e2588b63d23859fd81a62744358361b9e635a62278d1e446af69dc8b42dd"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3216"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/408.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "唇读"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多人遮挡与帧间信息丢失导致的唇语难题，LipsFlow 以跟踪切分加可学习事件流与说话人条件直线流匹配实现转写，在 DVS-Lip 上以 22.3% 的 WER 与 240 ms 延迟达到展示行内最优精度与实时速度，代价是依赖同步音频做主动标注且严重遮挡仍有退化。"
paper_digest_reader_sections: [{"heading":"多人唇语为何同时被帧丢失与身份混淆卡住","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"LipsFlow 如何把跟踪切分事件感知与直线生成连成一路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可学习事件表示与稳定化如何只留下唇动","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主动说话人标注与条件流匹配如何锁定目标并生成文本","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主基准与复杂环境下精度效率如何成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融如何证明融合解码与训练策略各自的贡献","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Beijing Technology and Business University, China"],"name":"Lin Chen"},{"affiliations":["Beijing Technology and Business University, China"],"name":"Jingping Fang"},{"affiliations":["Beijing Technology and Business University, China"],"name":"Hairui Liu"},{"affiliations":["Xidian University, China"],"name":"Chenyang Xu"},{"affiliations":["Tsinghua University, China"],"name":"Junhao Chen"},{"affiliations":["Beijing Technology and Business University, China"],"name":"Xiaorui Li"},{"affiliations":["The University of Sydney, Australia"],"name":"Weidong Cai"},{"affiliations":["Beijing Technology and Business University, China"],"name":"Xiaoming Chen"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"318e4fac40d5bc928f1a994ea7b6693f7216541161c2a67b11ad7c5b594e1c9d","url":"/audio-research-portal/client/papers/2026-11-29/conference-ecc717749389471ef82e6145/citation.bib"},"citation.json":{"sha256":"83d43b0cf1aad198427320f2df93c38bae5059f1b013a3f736e1da1836e7db3d","url":"/audio-research-portal/client/papers/2026-11-29/conference-ecc717749389471ef82e6145/citation.json"},"citation.ris":{"sha256":"cd84d31ad2dd9b595f7cc901819de5071454237487cf6738670de0758469189a","url":"/audio-research-portal/client/papers/2026-11-29/conference-ecc717749389471ef82e6145/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0196ccac6302e4763aba3d62bf951370cec9cf6d7309da897579410854d3ad2f","url":"/audio-research-portal/client/papers/2026-11-29/conference-ecc717749389471ef82e6145/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3216"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3216"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/408.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "f7ae7cb867f194a3ce8d48311977a565308a1b71ff31c1a3213a975bc91c694b"
paper_digest_api_reader_plan_sha256: "2fb410351900f79d7c28c087d08fe8b0b3a321377d9a7158233cbdb807955ed8"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "7664024bfbd255465554bc1c18b6f572198408b92b82f561f0ff3117a703625d"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3b3982789a820cc484ee335d28c732c0b73217ce24f436cb94fda5786c4a930c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a286e8e7fb043da6dafba5565535a96fd2153607fe288d98092d845bd402d9e5"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "839da0da559b55abb85fca41eae6e4b2f397293d3dd47bf7bdb36ae6609dffd1"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"task","id":"task.lip-reading","label":"唇读"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 神经形态事件流与直线流匹配如何实现多人实时唇语识别

> 英文题目：*A First Exploration of Neuromorphic OT-CFM for Multi-Speaker VSR*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3216`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3216) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/408.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr) → [音视频语音识别](/audio-research-portal/papers/?concept=task.av-asr) → [唇读](/audio-research-portal/papers/?concept=task.lip-reading)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Lin Chen：Beijing Technology and Business University, China
- Jingping Fang：Beijing Technology and Business University, China
- Hairui Liu：Beijing Technology and Business University, China
- Chenyang Xu：Xidian University, China
- Junhao Chen：Tsinghua University, China
- Xiaorui Li：Beijing Technology and Business University, China
- Weidong Cai：The University of Sydney, Australia
- Xiaoming Chen：Beijing Technology and Business University, China

## 📌 核心摘要

**问题与瓶颈：** 唇读的输入为静默唇部视频，输出为文本转写，多说话人场景还需在遮挡与快速头动中维持身份一致。现有 RGB 路线多工作在 25 FPS 至 30 FPS，帧间位移大导致运动模糊，会丢失爆破音 /p/ 与 /b/ 等毫秒级闭合线索。事件相机以微秒级时间分辨率记录亮度变化，理论上可补足帧间细节，但已有事件型唇读多把异步事件聚合成稠密体素后送入同步主干，难以区分发音运动与咀嚼抖动等非语音口腔噪声。文本生成侧同样受限，自回归解码需逐词元推进，标准扩散模型则需 50 步至 1000 步随机采样，难以兼顾多说话人鲁棒性与实时性。

**核心思路与方法架构：** 与最近的事件型基线相比，本文最大增量是把生成重构为说话人条件下的最优传输条件流匹配，并以双层语义监督约束同音异形。管线先经 2×→2×→5× 级联插值得到 500 FPS 中间帧，再经可学习阈值量化器生成事件流。混合 3D-2D 编码器在 125 FPS 下输出 512 维事件特征，12 层 Conformer 建模长时依赖得到视觉特征。混合长度预测器估计词元数并对齐为 N 个槽位，TDNN 在事件特征上提取 256 维说话人嵌入。16 层 CFM-Former 以交叉注意力注入视觉条件，以自适应层归一化注入说话人与时间嵌入，沿直线概率流以 2 步欧拉求解器从高斯先验恢复语义表示，随后经 BERT 权重系结解码为文本。训练采用先冻结视觉前端 10 个轮次再端到端微调 20 个轮次，推理用贪心解码在首个终止符处截断。

**关键实验与核心代价：** 在 DVS-Lip 数据集上，LipsFlow 的 WER（词错误率，越低越好 ↓）为 22.3%，低于大模型增强的 Llama-AVSR 的 23.9%，也低于生成增强的 LipGen 的 26.1% 与事件型 MSTP 的 30.5%。VER（视素错误率，越低越好 ↓）为 19.8%，低于 Llama-AVSR 的 21.5%。效率上，LipsFlow 的 RTF（实时系数，越低越好 ↓）为 0.18，低于 SynthVSR 的 4.80，时延为 240 ms，低于 SynthVSR 的 6000 ms。消融显示 NFE 为 1 步时 WER 为 28.5%，增至 2 步时为 22.3%，4 步时为 22.1%。代价是参数量为 45.8 M，高于 SNN-Lip 的 12.1 M，时延 240 ms 也高于 SNN-Lip 的 230 ms。正文一处将 SynthVSR 记为 22.5%，与表 1 的 25.1% 不一致，原文如此报告，存在字面算术出入，原文未解释。本文未涉及人工主观听测，均为错误率与效率指标。

**适用边界与深读导览：** 结论成立依赖于 ByteTrack 跟踪、RetinaFace 与 Dlib 关键点对齐及 TalkNet 主动说话人检测均正常工作，且 DVS-Lip 提供真实事件流而 AVA 为管线合成事件流。在严重遮挡下 WER 升至 26.5%，低光照为 22.9%，快速运动为 24.1%，说明极端退化仍有损失。端侧部署与开放词汇泛化未验证。欲深究直线流建模、双条件注入与双层语义损失的公式含义，可查阅方法概述和架构，欲核对多条件退化与消融取舍，可查阅实验结果。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 多人唇语为何同时被帧丢失与身份混淆卡住

视觉语音识别的目标是在没有声音时只看嘴型读出句子，多说话人场景把难度推到新高度。人物会快速转头、互相遮挡、忽明忽暗，嘴部动作本身又很细微，爆破音的唇部闭合可能只持续几毫秒。传统彩色相机每秒只记录 25 帧到 30 帧，曝光拖影会抹掉这些瞬间，模型只能看到跳变的结果，看不到中间的连续轨迹，这是采样层面的物理信息丢失。

在读方法之前，先看本次收到的第一张对比示意，它把两个挑战画在同一页。左侧比较传统单人流程与多人需求的差别，右侧并排展示彩色帧与事件流对同一段唇动的记录方式，蓝色 Loss 与红色 Gain 直接标出丢失与增益，时间轴标为 T - 1、T 与 T + 1。先建立这种丢失与增益的直觉，后文的插值与阈值设计会更容易理解。

[![原论文 Figure 1：Our work simultaneously focuses on the following two challenges: (a) Traditional VSR methods are…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/9655eb51b0ca/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/9655eb51b0ca/figure-1.png)

*论文图 1：多人与单人识别差异及彩色帧丢失与事件流增益的对比示意（原论文 Figure 1）。*

在画面中，左上多人合照经箭头分成两路，传统一路打叉，只能给出混乱的身份框与识别结果，另一路标出 Ours 并分离出两个说话人与各自波形，虚线框内还给出两句英文转写。右半上排为彩色帧，3 个白色雕像唇部用蓝色框放大，帧间用虚线连起 Loss，下方卡通人物只说出 A little bit，下排为事件流，红色框放大唇部，红绿点描出唇形，帧间连起 Gain，人物说出 Wow more，底部时间轴强调事件在帧间补足了细节。

已有路线各有具体瓶颈。彩色路线依赖同步帧，25 FPS 到 30 FPS 的固定采样必然欠采样快速唇动，算法再强也无法找回被拖影抹掉的闭合。事件路线虽有微秒级潜力，但常见做法是把异步事件压成稠密体素再喂标准骨干，咀嚼、哈欠与背景抖动同样产生稠密事件，模型难以区分发音与无关口腔噪声。生成侧自回归需逐词解码延迟高，扩散需 50 步到 1,000 步随机采样，前馈结构也难回头修正同形异义的视觉歧义。

### LipsFlow 如何把跟踪切分事件感知与直线生成连成一路

LipsFlow 的实质增量不在单个技巧，而在把 3 段改动连成一路。前端保留 ByteTrack 跟踪与 TalkNet 主动说话人检测做物理隔离，把多人视频切成单人片段。表示侧用分层插值加自适应阈值生成可学习事件流，替代固定体素堆叠，目标是放大发音微动并抑制头动噪声。生成侧首次把最优传输条件流匹配引入视觉语音识别，用直线概率流替代自回归与扩散，再以双层语义监督解决同形异义词，全程在语义隐空间中求解。

第二张总览图是全文的地图，建议沿箭头走一遍主路径。左上浅绿区为 RIFE 分层插值，从 25 FPS 指向 500 FPS，中上青色区为自适应阈值与混合编码，输出 4 帧事件体素。右上紫色区为上下文模型，分出视觉分支与说话人分支，左中浅蓝区为条件流匹配，左下浅黄区为语义解码，右下给出说话人示例与英文转写，火焰与雪花图标区分训练与推理。

[![原论文 Figure 2：Overview of LipsFlow Framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/9655eb51b0ca/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/9655eb51b0ca/figure-2.png)

*论文图 2：LipsFlow 总览：插值事件编码上下文建模流匹配与语义解码的完整链路（原论文 Figure 2）。*

细看画面，RIFE 区有唇部特写与双向光流符号，事件编码区有红蓝点体素块，全局平均池化后标出 125 FPS 与 Fevent。上下文区画出堆叠的 Conformer 模块与时延神经网络 5 层分支，经均值方差池化与投影得到说话人嵌入，右下图例说明圆圈加号为拼接，圆点为相加。流匹配区画出高斯噪声、目标语义、长度预测与单调对齐，语义解码区画出 BERT 矩阵、余弦解码、贪心解码与句子编码器，损失分别标为词级、句级与 CTC。

以 1 秒唇部输入为例，数据流按序收窄又展开。1 秒约 25 帧 128 × 64 唇区经 2 × 到 2 × 到 5 × 插值变为约 500 帧，再经可微量化变为事件流。混合编码与全局池化将其聚为 125 FPS 的 512 维序列，12 层 Conformer 建模长程依赖得到视觉特征。长度预测估计目标词元数，单调对齐把高频视觉流压到 N × 512 的条件，说话人分支同步给出 256 维嵌入，两者共同条件化两步流匹配，最终恢复语义表示再解码为文字。

### 可学习事件表示与稳定化如何只留下唇动

从彩色视频重建高频唇动是不适定问题，相邻帧位移大时直接做 20 倍上采样会超出感受野并产生重影。作者把任务拆成 2 × 到 2 × 到 5 × 的级联，每级用轻量 RIFE 估计双向光流，逐步缩小相邻帧的时间间隔与运动幅度。这种分而治之让快速开合在每一步都只剩小位移，骨干可以更轻，伪影也更少，为后文事件生成提供干净的高帧率输入。

在生成事件之前，头部抖动必须先被去掉，否则任何亮度变化都会被误认为唇动。第四张稳定化示意正好讲清这一步，它用红绿对比展示同一张多人合照在抖动与稳定下的差别，底部标出仿射变换，右侧给出对齐后的人脸框与唇部目标。理解红与绿的差别，就能明白为何后文事件只反映唇动而不反映头动。

[![原论文 Figure 4：Stabilization and Extraction of Features.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/9655eb51b0ca/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/9655eb51b0ca/figure-4.png)

*论文图 4：仿射变换去抖动实现唇区稳定化以保证事件只反映唇动（原论文 Figure 4）。*

在画面中，左侧红色框标出 Unstable，框内人脸有重影与白色 Jitter 虚线箭头，中间绿色框标出 Stable，人脸清晰无重影，底部灰色大箭头写明仿射变换。右侧经对齐箭头得到白色虚线人脸框，眼部与嘴角有绿色特征点，绿色小框标出唇区并用绿线连向最右侧放大的唇形目标，绿色点沿唇缘排布，说明稳定后的裁剪只保留唇区。

稳定后的 128 × 64 唇区经梯度保持插值归一化，再进入自适应事件生成。轻量卷积回归稠密阈值图，当对数亮度残差的绝对值超过局部阈值即触发事件，训练时用软松弛保持可微，使网络主动放大发音微动。混合 3D-2D 编码先聚局部运动，再经 12 层 Conformer 融合深度卷积与多头自注意力，输出 125 FPS 的 512 维上下文特征，兼顾高频瞬态与长程依赖。

多阶段数据处理为上述表示提供干净输入。ByteTrack 以卡尔曼滤波与交并比关联抢救低置信检测，并做时序连续性检查以合并碎片与抑制瞬时误检。跟踪后用 RetinaFace 检测人脸，再用回归树定位 68 点，取 48 到 67 的 20 个唇点外扩 20% 上下文，基于眼鼻锚点做仿射对齐，并用中心裁剪与掩膜去掉补零边界，最后统一到 128 × 64，避免边界误触发。

### 主动说话人标注与条件流匹配如何锁定目标并生成文本

多人视频切成单人片段后，还要回答谁在说话，否则咀嚼与倾听者的嘴动会污染训练。第五张主动检测示意展示了这种身份到音频的映射，它以左侧 4 人会议桌为输入，中间用蓝色竖条标出 TalkNet 检测，右侧分出 4 个身份的唇片与波形。看懂发音、静音与口腔微动三态的波形差别，就能理解后文说话人嵌入为何能过滤无关噪声。

[![原论文 Figure 5：Multi-Speaker Interference with Active Speaker Detection.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/9655eb51b0ca/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/9655eb51b0ca/figure-5.png)

*论文图 5：主动说话人检测将多人身份映射为发音静音与口腔微动三态（原论文 Figure 5）。*

在画面中，左侧会议桌坐着 4 人，箭头指向竖排的 TalkNet 检测。右侧自上而下为 ID 001 到 ID 004，每行给出侧脸或正脸小图、虚线箭头后的唇部特写与最右侧波形。001 标红为发音态并配大幅振荡波形，002 与 003 标绿为静音态并配直线，004 标蓝为口腔微动态并配小幅波形，说明只有超过严格置信度阈值的身份音频对才被保留，咀嚼式微动被单独标注而不当作语音。

对齐与解耦是生成的条件。混合长度预测以回归加分类估计目标词元数，单调对齐把 125 Hz 视觉流映射到 N × 512 的条件，训练时另有 CTC 分支约束对齐。说话人分支用 5 层时延神经网络对事件特征做时序统计池化，经投影与 L2 归一化得到 256 维嵌入，并以对比损失拉近同一说话人、推远不同人，使该嵌入成为过滤背景运动的语义锚点。生成被重写为从高斯先验到 BERT 语义的连续概率流，最优传输目标让向量场回归直线位移。

16 层 CFM-Former 参数化向量场，每层以演化状态为查询、以对齐条件为键值做交叉注意力注入内容，以时间嵌入与说话人嵌入经自适应层归一化调制全局特征，实现内容与身份解耦。推理用确定性两步欧拉求解，步长为 0.5，直接恢复 N × 512 的目标语义。解码不学孤立投影头，而是把语义投影后与归一化 BERT 矩阵做温度缩放余弦相似，词级交叉熵保局部精度，冻结句子编码器对软加权嵌入均值池化结果做均方约束保全局一致，随机补终止符的自终止机制在首个终止符处截断。

### 主基准与复杂环境下精度效率如何成立

评测用两个互补基准。DVS-Lip 是首个大规模真实事件流语料，直接提供体素或事件流输入，不做仿真，词汇包含细微唇动。AVA 为非受控多说话人自然场景，经本文数据处理流程从帧生成事件流，并按视频关键词检索加人工筛选分为快速运动、弱光与严重遮挡 3 类。彩色基线只用彩色视频，事件方法需额外生成神经形态流。指标中 WER （词错误率）与 VER （视位错误率）越低越好，RTF （实时系数）与延迟越低越好，本次未含人工听测，结论只在可重复的错误率与计时范围内成立。

#### 主基准精度与效率

主结果在 DVS-Lip 上比较两类模态与多种骨干，便于同时看精度与效率。以下展示保留方法、模态、骨干、错误率与效率计时，行中包含彩色标准结构、近期大模型与事件方法，重点观察本文方法在错误率与计时上的位置。

| Method | Modality | Backbone | WER | Accuracy (↓) VER | RTF | Efficiency (↓) Latency | Params |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Auto-AVSR [37] | RGB | Conformer | 28.4 | 26.1 | 0.45 | 580 | 256.4 |
| SynthVSR [35] | RGB | Conformer | 25.1 | 23.5 | 4.80 | 6000 | 185.6 |
| Llama-AVSR [5] | RGB | LLM | 23.9 | 21.5 | 2.10 | 2500 | >1000 |
| MSTP [47] | Event | ResNet-18 | 30.5 | 28.2 | 0.22 | 280 | 22.5 |
| SNN-Lip [3] | Event | SNNs | 34.1 | 32.4 | 0.18 | 230 | 12.1 |
| LipsFlow (Ours) | Event | CFM-Former | 22.3 | 19.8 | 0.18 | 240 | 45.8 |

在展示的几行中，本文方法 WER （词错误率）为 22.3%，VER （视位错误率）为 19.8%，在展示行精度两列中最低，大模型方法为 23.9% 与 21.5%，生成增强方法为 25.1% 与 23.5%，事件基线分别为 30.5% 与 28.2% 以及 34.1% 与 32.4%。效率上本文 RTF （实时系数）为 0.18，与轻量事件方法并列低位，延迟为 240 ms，高于该轻量方法的 230 ms，参数量为 45.8 M，高于事件基线但远低于大模型超过 1,000 M 的规模。生成基线的 RTF 为 4.80，延迟为 6,000 ms，计时差距数量级不同，这是直线流要解决的痛点。

#### 复杂环境退化幅度

环境鲁棒性在 AVA 上以 WER （词错误率）衡量，括号内为相比清洁集的上升点数，原文以不同字体颜色区分退化程度。以下展示保留清洁集与快速运动、弱光、严重遮挡 3 个条件，行中包含彩色方法与事件方法，重点看事件范式能否把退化压在低位。

| Method | Clean Set | Rapid Motion | Low Light | Severe Occlusion |
| --- | --- | --- | --- | --- |
| Auto-AVSR [37] | 28.4 | 45.2 (↑16.8) | 52.1 (↑23.7) | 48.9 (↑20.5) |
| SynthVSR [35] | 25.1 | 39.4 (↑14.3) | 47.1 (↑22.0) | 38.6 (↑13.5) |
| Llama-AVSR [5] | 23.9 | 36.5 (↑12.6) | 44.3 (↑20.4) | 35.1 (↑11.2) |
| MSTP [47] | 30.5 | 33.1 (↑2.6) | 31.5 (↑1.0) | 42.8 (↑12.3) |
| LipsFlow (Ours) | 22.3 | 24.1 (↑1.8) | 22.9 (↑0.6) | 26.5 (↑4.2) |

在展示行中，本文方法清洁集为 22.3%，快速运动为 24.1%，弱光为 22.9%，严重遮挡为 26.5%，括号内上升分别为 1.8、0.6 与 4.2，弱光几乎无退化，严重遮挡退化最大但仍为展示行中最低。彩色大模型清洁集为 23.9%，三退化分别升至 36.5%、44.3% 与 35.1%，事件基线清洁集为 30.5%，严重遮挡升至 42.8%，上升达 12.3。本节指标均为可重复的错误率，未含人工听测，也未报告方差与置信区间，严重遮挡仍是相对短板。

### 消融如何证明融合解码与训练策略各自的贡献

#### 融合策略与解码范式

结构消融对比输入、融合与解码三处改动，精度以 WER （词错误率）与 VER （视位错误率）衡量，参数量同步列出。以下展示保留纯视觉、朴素拼接、交叉注意力对齐、扩散变体与完整方法五行，便于看清每一步增益与代价。

| Variants | RGB | Input Event | Fusion Strategy | Decoder Paradigm | Accuracy (↓) WER | VER | Params |
| --- | --- | --- | --- | --- | --- | --- | --- |
| (a) Visual-Only | ✓ | ✗ | N/A | AR | 27.8 | 25.9 | 42.1 |
| (b) Naive Fusion | ✓ | ✓ | Concat | AR | 25.9 | 24.1 | 44.5 |
| (c) Neuromorphic Branch | ✓ | ✓ | Cross-Attn | AR | 24.5 | 22.8 | 46.2 |
| (d) Diffusion Variant | ✓ | ✓ | Cross-Attn | Diffusion | 22.5 | 20.1 | 185.6 |
| (e) LipsFlow (Ours) | ✓ | ✓ | Cross-Attn | OT-CFM | 22.3 | 19.8 | 45.8 |

在展示行中，纯视觉为 27.8% 与 25.9%，加入事件朴素拼接降至 25.9% 与 24.1%，改用交叉注意力对齐再降至 24.5% 与 22.8%，说明对齐比拼接更能利用异步峰值。扩散变体达 22.5% 与 20.1%，但参数量为 185.6 M，完整方法为 22.3% 与 19.8%，参数量为 45.8 M，在展示行精度两列中最低且参数约为扩散的 1/4，证明直线流在保持精度时大幅降低模型负担，朴素融合仍可运行但次优。

#### 推理步数与损失课程

推理动态消融固定模型只改变函数求值次数，观察精度与速度的权衡，加速比相对扩散的延迟计算。以下展示保留一步、两步、四步、十步与扩散五十步，列出 WER （词错误率）、延迟、RTF （实时系数）与加速比，重点看两步为何成为默认选择。

| Variants | NFE | WER↓ | Latency↓ | RTF↓ | Speedup↑ |
| --- | --- | --- | --- | --- | --- |
|  | 1 | 28.5 | 180 | 0.09 | 33.3× |
| LipsFlow (Ours) | 2 | 22.3 | 240 | 0.18 | 25.0× |
|  | 4 | 22.1 | 350 | 0.26 | 17.1× |
|  | 10 | 22.0 | 680 | 0.51 | 8.8× |
| Diffusion Variant | 50 | 22.5 | 6000 | 4.80 | 1.0× |

一步生成为 28.5%，延迟为 180 ms，RTF （实时系数）为 0.09，加速比为 33.3 倍，但截断误差大。两步回落至 22.3%，延迟为 240 ms，加速比为 25.0 倍，一次增加带来 6.2 个点的下降。四步为 22.1%，十步为 22.0%，精度继续提升有限而延迟升至 350 ms 与 680 ms，扩散五十步为 22.5%，延迟为 6,000 ms。因此两步不是精度单项最低，而是在展示行中精度与速度的最佳折中，十步精度略高但速度代价明显。

损失与课程消融逐步叠加优化目标，并对比单阶段与两阶段训练，说话人指标以 SpkVA （说话人验证准确率）衡量。以下展示保留交叉熵、流匹配、说话人对比、完整损失与两阶段加增强的组合，观察词错误率与说话人准确率的联动。

| Loss Configuration | Stage | WER↓ | SpkVA↑ |
| --- | --- | --- | --- |
| CE-Only | Single | 35.8 | 76.3 |
| OT-CFM | Single | 28.2 | 78.5 |
| + Speaker Contrastive | Single | 26.6 | 91.7 |
| Full Loss | 2-Stage | 23.8 | 93.1 |
| Full Loss + Data Aug | 2-Stage | 22.3 | 93.8 |

交叉熵起点为 35.8% 与 76.3%，换为流匹配降至 28.2% 与 78.5%，加入说话人对比降至 26.6% 并把说话人准确率推至 91.7%，完整单阶段为 25.2% 与 92.3%。两阶段微调进一步降至 23.8% 与 93.1%，叠加增强后达 22.3% 与 93.8%，在展示行中精度最低而说话人准确率最高。课程带来的 1.4 个点增益与增强的最终收敛说明先对齐生成流形再全量微调能避免破坏预训练表示，单阶段仍可运行但精度次优。

### 假设边界复现前提与工程选型建议

#### 适用前提与身份对应分工

字节跟踪方法先在原始彩色视频上维持视觉身份连续，利用卡尔曼滤波与交并比关联找回低置信检测，再做时空轨迹精炼以合并碎片并抑制瞬时误报，起到物理层噪声抑制作用。主动说话人检测网络随后负责身份到音频的映射，通过比较宏观唇动与梅尔频谱特征的对应得分，只保留超过严格置信度阈值的身份音频对，使模型聚焦主说话人并忽略被动倾听者的视觉干扰。

三态标注把静默、仅咀嚼式口腔动作与有效说话显式分开，同步音频波形充当语义锚点，用于校准有效说话段的时间边界。这一区分对事件视觉不可或缺，因为神经形态传感只响应时间方向亮度变化，咀嚼同样触发密集事件流，若无音频锚点约束，生成模型容易产生语义幻觉。纯视觉无音频部署时，该分支无法提供校准，上述干扰会重新成为误差来源。

数据源差异决定结论边界。DVS-Lip 直接提供真实采集的事件流，包含细微唇部微动与挑战词汇。AVA 的事件流则由自适应阈值网络与多阶段处理流程从帧生成，先经 2×→2×→5× 分级插值把 25 帧每秒视频升至 500 帧每秒，再用可微量化器与稠密阈值图触发事件，仿真到真实的差距原文未量化。长度预测器另假设目标长度可从视觉特征估计，再把 125 赫兹特征映射到预测槽位，超长句与重度遮挡下的截断统计原文未给出。

唇部感兴趣区域提取承担去抖与空间归一分工。身份跟踪完成后，人脸检测先定位人脸，回归树模型再标定 68 个面部关键点，其中序号 48–67 的 20 个唇点连同 20% 上下文构成初始裁剪框。为避免头部刚性抖动被误触发为唇动事件，方法依据眼鼻稳定锚点实施仿射对齐，并以中心裁剪与掩码消除对齐引入的补零边界，最终将纯净裁剪块归一化至 128×64。这一基准使后级事件流只反映唇部形变，而非头动或边界跳变。

事件编码与说话人建模进一步分开局部运动与身份属性。混合编码器先聚合局部运动得到 125 帧每秒特征序列，12 层卷积增强型编码器再结合深度卷积与多头自注意力建模长时依赖，形成上下文视觉特征。时延神经网络另从事件特征提取全局说话人嵌入，以时序统计池化聚合身份属性，并用对比损失拉近同一说话人表征。该嵌入经自适应归一化注入生成过程，与跨注意力注入的视觉条件解耦，使内容对齐与身份调制各行其职。

#### 训练配置与推理开销来源

训练采用 4 张英伟达 A100 80 GB GPU 与分布式数据并行框架，全局批量 64，每个 GPU 32 条序列，配合 16 位混合精度与张量加速。课程分两阶段，先冻结视觉前端 10 个周期约 15,000 次迭代，学习率 5×10-4，对齐生成流形而不扰动预训练表征，再解冻整体微调 20 个周期约 30,000 次迭代，学习率 1×10-4。优化器为解耦权重衰减的自适应矩估计，梯度范数裁剪为 1.0，余弦退火附 2000 步热身，总计约 45,000 次迭代 30 小时。

推理计时在原文硬件与批量下测得延迟 240 ms，实时系数 0.18，参数量 45.8 M，词错误率 22.3%，视素错误率 19.8%。直线流路径使 2 步欧拉求解器以步长 0.5 恢复语义表征，单步时截断误差使词错误率升至 28.5%，2 步即回落并实现相对扩散路线 25.0 倍加速。训练中的 4 种概率变换分别以 0.3、0.3、0.2 与 0.2 的概率模拟线性混合、片段替换、子序列掩码与恒等保持，只在训练中模拟抖动与遮挡。

#### 鲁棒性权衡与场景选型

低光下词错误率仅升至 22.9%，相对上升 0.6 个百分点，快速运动下为 24.1%，相对上升 1.8 个百分点，严重遮挡下为 26.5%，相对上升 4.2 个百分点，仍明显优于彩色路线在同条件下的大幅退化。事件表征保留微秒级唇动细节，跨层注意力实现异步事件与同步帧的时域对齐，自适应层归一化注入说话人嵌入，双层语义监督再以词级精度与句级一致性化解同音异形歧义。

若场景为多说话人、快速运动或弱光且需要 240 ms 级实时转写，事件加直线流路线值得优先试验，代价是必须保留跟踪、对齐与说话人分支的前端开销。若只有单人清晰彩色视频且无事件传感，大规模彩色路线仍可运行，但要接受拖影与光子不足带来的大幅退化，这是本文用事件范式换鲁棒性的核心权衡。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 25 FPS 彩色唇区，经 2 × 到 2 × 到 5 × 插值到 500 FPS，编码后为 125 FPS 的 512 维序列，唇区归一化为 128 × 64，推理延迟为 240 ms，RTF 为 0.18，前瞻窗口与缓存原文未披露。
- **训练与评测数据**：训练与评测用 DVS-Lip 大规模真实事件流语料与 AVA 多说话人自然场景语料，AVA 按关键词检索加人工筛选分为快速运动弱光严重遮挡三类，严格遵循官方训练测试划分，语种时长与样本量原文未披露具体数字。
- **算力与训练耗时**：训练用 4 张 NVIDIA A100 80 GB 以 PyTorch 分布式并行完成，BF16 混合精度与 TF32 加速，全局批量为 64，每卡 32 序列，两阶段共约 45,000 次迭代耗时约 30 小时。
- **核心超参数与配置**：两阶段课程先冻结视觉前端 10 轮学习率 5 × 10-4，再全量微调 20 轮学习率 1 × 10-4，AdamW 参数为 0.9 与 0.995，梯度裁剪为 1.0，余弦退火预热 2,000 步，12 层 Conformer 与 16 层 CFM-Former，5 层时延网络，视觉 512 维说话人 256 维。
- **推理速度与部署开销**：推理用确定性两步欧拉求解步长为 0.5，函数求值 2 次，延迟为 240 ms，RTF 为 0.18，参数量为 45.8 M，相对扩散 6,000 ms 的加速比为 25.0 倍，显存与吞吐原文未披露。
- **开源产物与协议状态**：本次未收到可验证的公开链接，原文未披露代码权重数据与演示的获取方式，不能视为已公开可下载可直接运行，复现原则只说遵循官网。
- **附录与补充材料要点**：原文未披露附录证明补充消融许可限制或失效案例细节，参考文献与训练增强说明见正文，方差与置信区间未报告。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 5.5/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3216`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3216) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/408.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LipsFlow在DVS-Lip上WER为22.3%低于Llama-AVSR的23.9%，RTF为0.18远低于SynthVSR的4.80，精度与效率同时领先。

- 核心优势：具备仅视觉、朴素融合、跨注意力、扩散变体与OT-CFM的直接架构消融及NFE与损失配置消融，因果证据完整。

- 核心优势：首次将说话人条件最优传输流匹配引入唇读，以直线概率流实现2步欧拉求解并配双层语义监督约束同音异形。

- 主要短板：正文一处将SynthVSR记为22.5%与表1的25.1%不一致，存在未解释的字面算术出入，影响表文一致性。

- 主要短板：本文未做统计显著性检验，且AVA事件流为管线合成而DVS-Lip为真实，两者域差未量化，泛化证据受限。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
