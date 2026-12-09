---
title: "Progressive Representation Learning for Multimodal Sentiment Analysis with Incomplete Modalities"
date: 2026-11-29
draft: false
description: "针对不确定模态缺失下直接融合会污染完整表示的问题，PRLF 以置信度与费舍尔信息自适应选出主导模态并经 4 轮渐进对齐精炼辅助模态，在三数据集高缺失下衰减最慢，但代价是额外迭代计算且缺乏延迟与统计稳健性报告。"
tags: ["多模态学习", "语音", "多模态情感极性分析"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "缺失模态下先判可信再逐步对齐的情感分析框架"
paper_digest_original_title: "Progressive Representation Learning for Multimodal Sentiment Analysis with Incomplete Modalities"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4858"
paper_digest_workbench_source_sha256: "13094b1d6796bb46c4d7f06bc1634ba07c16dfcb1bcdd5e1f39dd356218bb7c7"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4858"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7751.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "多模态情感极性分析"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对不确定模态缺失下直接融合会污染完整表示的问题，PRLF 以置信度与费舍尔信息自适应选出主导模态并经 4 轮渐进对齐精炼辅助模态，在三数据集高缺失下衰减最慢，但代价是额外迭代计算且缺乏延迟与统计稳健性报告。"
paper_digest_reader_sections: [{"heading":"缺失模态为何同时造成信息损失与特征方向偏移","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"PRLF 先估计可靠性再渐进对齐的整体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可靠性估计如何让置信度与费舍尔信息互补","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"渐进交互怎样用相位约束与去噪精炼辅助模态","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"三数据集缺失鲁棒性在何种评测协议下成立","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"步数、模块与损失消融如何定位性能来源","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["PCA Lab, School of Computer Science and Engineering, Nanjing University of"],"name":"Jindi Bao"},{"affiliations":["PCA Lab, School of Computer Science and Engineering, Nanjing University of"],"name":"Jianjun Qian"},{"affiliations":["College of Computer Science and Software Engineering, Hohai University"],"name":"Mengkai Yan"},{"affiliations":["PCA Lab, School of Computer Science and Engineering, Nanjing University of","PCA Lab, School of Intelligence Science and Technology, Nanjing University"],"name":"Jian Yang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f1ef6b3b67d98a9db4e14a9e89e1b3f120a237db24a56df604bb87f8f9706e8b","url":"/audio-research-portal/client/papers/2026-11-29/conference-c0f596e409300d56dedd58d4/citation.bib"},"citation.json":{"sha256":"d5fb45f0f81e7ad4f26ccb287f1d4348a2cfb2f690a2f51d10eb87cd807b2f07","url":"/audio-research-portal/client/papers/2026-11-29/conference-c0f596e409300d56dedd58d4/citation.json"},"citation.ris":{"sha256":"4b3f39609b786e428e4d61397ba1140fd97f26ce5c543d3b64f99dc3146b556d","url":"/audio-research-portal/client/papers/2026-11-29/conference-c0f596e409300d56dedd58d4/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"336ef30021acb863dc00daf2c665e9712b20d060d2aa51f07ee24f6b0d95e503","url":"/audio-research-portal/client/papers/2026-11-29/conference-c0f596e409300d56dedd58d4/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4858"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4858"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7751.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "30331426ab4a5ef9658b5c3c304a9f00b2713b0621aa9479836db06b46ac585e"
paper_digest_api_reader_plan_sha256: "c4b16834dc6b76efb013f817a0a014cf588367cd90f3ccdce170fcc5a784ca6b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "eb20fc769aa42b15f6547dde0b0d641141f694f6107e291a73f1c861bc28ef68"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "adf19262c847199b39e6bc0ccd9d7f327a186ce1c8aacc85168d9d62a510bf9c"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5ad770f707aaf93483aebd3c04063a3c14d4cbd62f342847114292a2056d30fb"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.multimodal-sentiment","label":"多模态情感极性分析"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 缺失模态下先判可信再逐步对齐的情感分析框架

> 英文题目：*Progressive Representation Learning for Multimodal Sentiment Analysis with Incomplete Modalities*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4858`
> Track：Accept Poster



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4858) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7751.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[多模态情感极性分析](/audio-research-portal/papers/?concept=task.multimodal-sentiment)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 5.4/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 4.9/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jindi Bao：PCA Lab, School of Computer Science and Engineering, Nanjing University of
- Jianjun Qian：PCA Lab, School of Computer Science and Engineering, Nanjing University of
- Mengkai Yan：College of Computer Science and Software Engineering, Hohai University
- Jian Yang：PCA Lab, School of Computer Science and Engineering, Nanjing University of；PCA Lab, School of Intelligence Science and Technology, Nanjing University

## 📌 核心摘要

**问题与瓶颈：** 多模态情感极性分析以文本、语音和视觉三路信号为输入，输出情感极性或强度。现有生成式补全与蒸馏式迁移仍沿用平等融合范式，没有区分缺失模态与完好模态的重要性差异。论文用 Fisher 信息矩阵的迹度量有效信息，发现关键帧缺失会使梯度能量大幅下降，而直接融合会把方向偏离的辅助特征引入完好模态。随缺失率上升，缺失条件下特征与完好特征在高维空间的相位差持续增大，这是融合失稳的直接表现。

**核心思路与方法架构：** 与平等融合基线相比，实质增量是先用自适应模态可靠性估计器选出主导模态，再用渐进交互模块让辅助模态向主导模态逐步对齐，同时保留各模态独立编码器。语言采用 300 维 GloVe 嵌入与 768 维 BERT-base-uncased 隐状态，视觉为 Facet 提供的 35 维面部动作单元表示，语音为 COVAREP 提取的 74 维描述子，原文仅对 CMU-MOSEI 提及 20 Hz 与 15 Hz 采样，未指明对应模态。可靠性估计同时计算分类置信度和 Fisher 信息矩阵迹并按训练轮次动态加权，早期依赖置信度，后期转向 Fisher 信息。交互阶段按迭代步数调节单模态自精炼与跨模态交互的比重，分解器把主导特征投影到辅助空间并约束投影与残差正交，再用去噪网络清理残差后更新辅助特征。

**关键实验与核心代价：** 在模态间缺失下，CMU-MOSEI 平均 F1 分数 PRLF 为 76.24 高于 HRLF 的 75.63 与 UMDF 的 74.24，完备模态 PRLF 为 85.44 高于同表其他基线，SIMS 平均 PRLF 为 81.19 高于 LNLN 的 80.86 与 EMOE 的 80.12，MOSI 平均 PRLF 在表 1 中为 77.02、在表 4 至表 6 中为 77.11，原文如此报告，存在字面算术出入，原文未解释，均高于 HRLF 的 76.74 与 UMDF 的 75.56。模态内随机缺失下缺失率 0.9 时 PRLF 在 MOSI 与 MOSEI 的 F1 分数仍为 60 与 70，三数据集全缺失率平均 F1 分数 PRLF 为 72.48、78.82、75.04，均高于 EMOE 与 LNLN 对应值。主导代价是迭代步数增至 5 时性能回落，去除渐进交互后 MOSI 平均从 77.11 降至 71.32，完备模态从 85.78 降至 79.33。原文未披露训练设备、时长与推理时延等成本实测。

**适用边界与深读导览：** 结论成立前提是以零向量替代缺失特征、训练时缺失率恒定但每轮更换随机种子生成不同缺失模式、测试遵循 CorrKD 设置并在 5 个随机种子上平均，覆盖文本主导的中英文评论与影视视频，未覆盖真实硬件故障分布与强噪声部署场景。深究 Fisher 信息近似分解可查第 3.3 节公式 3 至公式 9，渐进对齐与相位约束细节可查第 3.4 节公式 13 至公式 22，迭代步数与模块消融可查第 4.3 节表格与图 5，动态权重与特征分布可查图 6 至图 7。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 缺失模态为何同时造成信息损失与特征方向偏移

多模态情感分析希望综合文本、语音与视觉线索推断人的情感状态。对刚入门的研究者，可以把一次判断想象为同时看字幕、听语调与看表情。论文把一个视频片段记为 \(S\) ，内含 \(X_V\) 、 \(X_A\) 与 \(X_L\) 3 路，分别对应视觉、声学与语言模态，形状为序列长度乘以特征维度。理想研究常假设 3 路信号在训练与测试时始终完整，但现实中环境噪声、硬件故障、传输丢失或隐私限制都会造成不确定的缺失，使特征退化与情感理解不稳定。对初学者而言，关键是理解缺失不只是数据变少，还会改变特征在高维空间中的方向。

原文区分两种缺失。模态间缺失指某一模态整体消失，例如整段没有声音或没有画面。模态内缺失指某一模态序列中部分帧级特征丢失，例如视觉中关键表情帧被遮挡。已有路线大体分为生成式与蒸馏式，前者用可见模态重建缺失模态，后者把完整模态模型的知识迁移给缺失条件下的模型。两类方法仍沿用与完整数据类似的直接融合范式，没有区分缺失与完整模态的重要性差异，甚至可能污染原本学好的完整模态表示。

为了建立缺失影响的直觉，可先看下图两侧的对照。左侧用同一句 This movie is amazing! 配合人脸与声波示意三列缺失情形，下方条形高度表示 FIM 信息量随关键内容丢失而变化。右侧以 300 个样本为横轴、特征相位差为纵轴，比较缺失率 10% 、 30% 与 50% 下偏离完整特征的程度。理解横轴样本序号与纵轴角度偏移的含义，是进入后文主导模态思想的关键。

[![原论文 Figure 1：Feature information loss and feature phase shift caused by missing modalities.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1cd3f6bab93/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1cd3f6bab93/figure-1.png)

*论文图 1：缺失影响示意：左侧三列缺失情形与信息量条形，右侧 300 个样本在三种缺失率下的特征相位差分布（原论文 Figure 1）。*

对照像素读数，右子图散点呈现三层分离。蓝色对应缺失率 50% ，均值线为 1.76 ，红色对应 30% ，均值为 1.32 ，绿色对应 10% ，均值为 0.95 。随缺失率上升，点云整体上移，说明高维特征空间中的角度偏移随缺失加重而增大。左子图则说明关键与非关键缺失并不等价，丢失关键文本或关键帧会使对应模态的 FIM 柱大幅塌缩，而丢失非关键内容影响较小。这正是后文需要逐样本判断哪一路更可靠的依据。

### PRLF 先估计可靠性再渐进对齐的整体流程

与最近的生成与蒸馏基线相比，PRLF 的实质增量不是重建缺失信号本身，而是先判断谁可信再决定如何融合。框架保留各模态独立编码器，替换直接拼接或一次交叉注意力的做法，新增自适应模态可靠性估计器与渐进式交互模块。信号规格方面，语言侧采用 300 维 GloVe 嵌入与 768 维 BERT 隐状态，视觉侧为 35 维面部动作单元表示，声学侧为 74 维 COVAREP 描述子，缺失特征以零向量替代。

以一个包含 16 帧的视觉序列为例，输入可记为 \(X_V\) 含 \(x_1\) 至 \(x_16\) ，声学与文本序列分别记为 \(X_A\) 与 \(X_L\) 。3 路先经各自编码器得到 \(f_V\) 、 \(f_A\) 与 \(f_L\) ，作为单模态嵌入。可靠性估计器输出每个样本的三维重要性向量 \( \mu \) ，选出主导模态与两个辅助模态。随后 4 轮迭代不断精炼表示，早轮偏重模态内提炼，晚轮加强跨模态交互，最后拼接 3 路精炼特征做情感分类。原文未披露中间统一维度 D 的具体取值与编码器冻结边界，仅说明联合表示为 2D 到 D 的映射。

下图把上述流程画成从左到右的四栏，有助于一次看清分支的拆分与汇合。最左侧为视觉帧序列、声波与文本 3 路输入，次左为各自编码器得到的椭圆特征簇。中间蓝色框为可靠性估计，含单模态嵌入、置信度与 FIM 柱状图及路由网络。中间黄色大框为渐进交互，含自提炼、跨模态交互、权重调度与分解器，最右侧为融合与对数几率输出。沿箭头追踪主路径与回路箭头，是理解迭代含义的捷径。

[![原论文 Figure 2：The structure of PRLF, which consists of two key components: Adaptive Modality Reliability…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1cd3f6bab93/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1cd3f6bab93/figure-2.png)

*论文图 2：整体流程示意：三路编码器经可靠性估计与多轮渐进交互汇入融合分类（原论文 Figure 2）。*

像素细节进一步明确分工。渐进框内左侧坐标系显示 3 类符号的初始分布，右侧坐标系显示对齐后的分布，中间圆形调度器标注 \( \lambda_t \) 与 1 减 \( \lambda_t \) 的此消彼长。下方分解器小框显示投影流向噪声估计，残差经多层感知机参与去噪，两路最终汇入下一轮表示。右侧融合框把多色点汇入同一椭圆，再经对数几率映射到从负向正的情感轴。这种先定主导再逐步靠拢的设计，意在避免缺失模态的偏移直接污染完整模态。

### 可靠性估计如何让置信度与费舍尔信息互补

基于置信度的重要性估计为每个模态单独训练一个分类头。对第 \(i\) 个样本，视觉、声学、语言的正确类置信度可记为三维向量 \( \alpha \) ，经 L1 归一化得到相对权重。各分类头用交叉熵训练，早期训练中置信度能反映哪一路更快抓住可分模式。但论文指出，仅靠置信度在缺失下不可靠，模型可能因记忆面部特征而在关键帧丢失后仍给出高置信，这种虚高会误导主导模态的选择。

基于费舍尔信息的重要性从梯度敏感性入手。直觉是，若模型输出对参数扰动更敏感，说明输入含有更多有效信息。形式上取编码器与分类头复合函数的参数梯度，外积期望的迹等于梯度平方 L2 范数的期望。论文把 16 帧的梯度近似拆为各帧贡献之和，并引入 0 与 1 掩码表示帧是否存在。关键帧的梯度能量远大于非关键帧，去掉关键帧会使总梯度范数与迹大幅下降，而去掉非关键帧影响较小，由此得到每样本三维 FIM 向量并做 L1 归一化。

下图用视觉模态的纵向对照揭示两种信号为何必须融合。左板比较第 10 轮完整输入与第 15 轮关键帧缺失的情形，中板并列显示置信度与费舍尔信息随轮次的变化，右板展示完整数据下 3 路费舍尔信息随训练轮次的演化。先注意中板橙蓝双柱在最后一轮的分叉，再看右板早期数值整体偏低的现象，便能理解早晚期应信谁。

[![原论文 Figure 3：Analysis of confidence and Fisher information variations caused by missing key frames in the…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1cd3f6bab93/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1cd3f6bab93/figure-3.png)

*论文图 3：可靠性动因分析：视觉完整与缺失对照及置信度与信息量随轮次的反差演化（原论文 Figure 3）。*

像素读数显示，中板橙色置信柱在第 10 轮至第 14 轮保持高位，第 15 轮关键帧缺失后仅轻微回落，仍处高位。蓝色费舍尔柱则在前 4 轮稳步爬升，在第 15 轮急剧塌缩，形成鲜明反差。右板左小图显示前 7 轮 3 路数值均低于 0.016 ，右大图显示 3 条曲线在约第 16 轮达峰后回落，语言峰最高，声学与视觉相对较低。因此早期用低融合权重更信置信度，当费舍尔增量显著时提高权重转向费舍尔信息，两者按 Sigmoid 门控加权得到最终重要性。

### 渐进交互怎样用相位约束与去噪精炼辅助模态

每轮迭代先做模态内自提炼。各模态特征经两层前馈加整流非线性与丢弃，再与输入相加，目的是在跨模态干扰前稳定自身判别信息。随后做带重要性加权的跨模态交互，查询与键均乘以各自重要性 \( \mu \) ，经缩放点积与 Softmax 得到由主导向辅助的引导强度。论文把两路指向当前模态的交互结果拼接，再做一次自注意力式的提炼，得到跨模态特征。这种加权使可靠模态在交互中占有更大话语权。

自提炼与跨模态特征按与时间相关的系数融合。系数 \( \lambda_t \) 随迭代步数从接近 1 衰减，早期更信单模态，后期更信跨模态。确定主导与辅助后，分解器把主导与某一辅助的精炼特征拼接为 2D 联合表示，经门控网络预测逐维投影权重。主导特征逐元素加权后投影到辅助空间，辅助减去投影得到残差。为保持互补而不过度拉齐，论文对投影与残差内积平方取期望施加相位约束，鼓励适度方向收敛。

残差仍可能含噪，分解器用带丢弃的非线性网络估计噪声，再以平衡系数 \( \gamma \) 控制去噪后残差回补辅助特征的比例，主导特征则直接沿用。最终把主导与两个辅助的精炼表示拼接做情感分类，任务损失为交叉熵。全文总目标为任务损失加 \( \eta_1 \) 倍单模态均匀性损失与 \( \eta_2 \) 倍相位一致性损失，原文取 \( \gamma \) 为 0.8 ， \( \eta_1 \) 为 0.5 ， \( \eta_2 \) 为 0.1 ，迭代步数为 4 。训练时每轮更换随机种子使缺失模式变化，缺失特征以零向量替代。

推理与部署路径为离线整段分类，既非自回归生成，也无分块流式、前瞻窗口或缓存设计。一次前向依次经过编码器、可靠性估计、4 轮渐进交互与融合分类，不涉及采样步数。原文未披露延迟、吞吐、显存或实时率，无法从延迟角度评估 4 轮交互的代价。教学例子可设想某样本语言完整而视觉关键帧丢失，此时语言被选为主导，视觉与声学在多轮中逐步向语言靠拢，但该例仅为理解流程的假设，非原文数值。

### 三数据集缺失鲁棒性在何种评测协议下成立

评测覆盖 CMU-MOSI 、 CMU-MOSEI 与 SIMS 3 个情感数据集。CMU-MOSI 含 2,199 个视频片段，CMU-MOSEI 含 22,856 个评论片段，SIMS 为含 2,281 个影视片段的中文数据集。特征与前文规格一致，CMU-MOSEI 视觉与声学分别按 20 Hz 与 15 Hz 采样。指标以 F1 分数为主，正文另称准确率，附录补充 ACC-7 、 ACC-5 、 ACC-2 与平均绝对误差。公平性上，模态间评测枚举单模态、双模态组合、平均与全模态，模态内评测以 0 至 0.9 共 10 档随机丢弃帧级特征，测试沿用相关基线设置并在 5 个随机种子上平均，但原文未报告标准差或置信区间。

模态间结果显示 PRLF 在平均与全模态上占优。在 CMU-MOSI 上，PRLF 平均超越层级表示基线 76.74% 与统一蒸馏基线 75.56% ，在单模态与双模态下也保持竞争力。在 CMU-MOSEI 上，PRLF 平均达 76.24% ，全模态达 85.44% ，为同组最高。在 SIMS 上，PRLF 平均为 81.19% ，高于语言引导基线 80.86% 与动态专家基线 80.12% ，尤其在双模态组合上提升更稳。结论成立的前提是零向量替代缺失、固定缺失率训练与多种子平均，若换成真实硬件失效分布，排序仍需重测。

下图把模态内鲁棒性画成 3 条随缺失率变化的曲线簇，有助于看清衰减速度的差异。横轴均为缺失率 0.0 至 0.9 ，纵轴均为 F1 分数 20 至 90 ，三子图从左到右依次为 MOSI 、 MOSEI 与 SIMS 。图例含 8 条方法曲线，红色为 PRLF 。观察时先看整体下行趋势，再比较高缺失端的相对位置与曲线斜率，不要只看零缺失起点的高低。

[![原论文 Figure 4：Comparison results of intra-modality missingness. We report the F1 score.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1cd3f6bab93/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/e1cd3f6bab93/figure-4.png)

*论文图 4：模态内缺失曲线：在 MOSI 、 MOSEI 与 SIMS 上随缺失率上升的 F1 变化与方法比较（原论文 Figure 4）。*

像素读数显示三子图均随缺失率上升而下行，但红色曲线下降最缓。在 MOSI 上缺失率 0.9 时 PRLF 仍约 60 分，CMU-MOSEI 上约 70 分，明显高于快速下跌的时序融合基线。在 10 档缺失率上平均，MOSI 上 PRLF 、动态专家与缺失鲁棒基线的均值分别为 72.48 、 71.21 与 71.25 ，CMU-MOSEI 上为 78.82 、 74.60 与 75.65 ，SIMS 上为 75.04 、 71.25 与 73.13 。原文未给出方差与失效案例，且在部分低缺失点优势较小，因此最强结论应限定为高缺失下衰减更慢而非每一点全面领先。

### 步数、模块与损失消融如何定位性能来源

#### 步数选择与渐进收益

迭代步数消融在模态间缺失与模态内缺失下呈现一致的先升后降趋势。从 1 步增至 4 步，MOSI 模态间平均分与全模态分稳步抬升，模态内从缺失率 0 到 0.9 的 F1 曲线同步上移，说明多轮迭代确能借助主导模态逐步校正辅助模态的偏移表示。当步数增至 5 步后两类场景同步回落，提示过度交互会引入冗余耦合并损害泛化。因此原文将迭代步数取为 4，这是在表示能力与稳定性之间的权衡，而非步数越多越好。原文实现中平衡系数取 0.8，两项损失权重分别取 0.5 与 0.1，缺失特征以零向量代替，测试沿用已有缺失设置并在 5 个随机种子上平均。

#### 模块分工与损失约束

模块消融进一步区分了估计与交互的分工。去掉渐进交互后退化幅度最大，尤其在高模态内缺失率下差距明显拉大，说明迭代对齐与主导引导承担了主要的去噪与补全职责。去掉整个可靠性估计器同样带来各设置下的一致下降，证明逐样本自适应加权优于固定权重。单独去掉置信度分支或费舍尔分支均有损失，且后者影响略大，表明两者互补，而费舍尔信息在输入退化时更能反映有效信息量。原文的融合权重在训练早期偏向置信度，后期随费舍尔信息增长转向费舍尔分支，时间系数也从注重单模态自精炼逐步转向跨模态交互，这与步数消融的峰形相互印证。

损失消融与特征分布从约束角度形成呼应。去掉单模态均匀性损失或相位一致性损失后，模态间与模态内性能同步下降，前者维持不同缺失条件下的单模态可分性，后者约束主导与辅助投影方向适度收敛并保留互补。分解器依据门控将主导特征投影至辅助空间，残差经去噪后回补用于下一轮精炼，既控制相位收敛又保留互补信息。在缺失率 0.5 的 MOSI 可视化中，完整模型聚类方差为 1.205，去掉可靠性估计后增至 1.367 且簇更松散，去掉渐进交互后类别边界更模糊，而完整模型分布更紧致并与情感强度走向一致。

#### 动态主导与定性观察

原文还用同一例句追踪了重要性权重随缺失条件的变化。当视觉关键帧完整时视觉分支权重较高，当关键帧缺失而语言完整时权重转向语言，声学权重则随有效语音残留而起伏。这种逐样本变化解释了固定融合难以应对不确定缺失的原因，也为每轮选择主导模态并指导辅助模态投影与去噪提供了依据。该部分仅为定性展示，未报告显著性检验，只能作为机制合理性的辅助证据。

### 假设边界、复现核对与工程选型建议

#### 适用假设与模拟方式

论文把缺失分为两类情形加以验证，一类是序列内部分帧丢失，另一类是整个模态缺席。训练时以零向量替代缺失特征，缺失率保持固定而每轮随种子变化重采样，使同一条样本在不同轮次遇到不同缺失组合。测试沿用已有方法的固定协议并在 5 个随机种子上取平均。特征层面，语言采用 300 维词向量与 768 维预训练表示，视觉为 35 维面部动作表示，声学为 74 维声学描述子，3 路编码器先各自提炼再进入可靠性判断与交互。这种受控模拟便于比较不同方法，但在分布上仍与真实故障或遮挡存在距离。

动机来自两组观察，一组是视觉关键帧缺失时识别置信度仍可能偏高而费舍尔信息明显下降，说明仅凭置信度判断主导模态并不可靠，另一组是缺失率上升时缺失特征与完整特征的方向偏差持续增大，说明缺失的影响表现为高维空间中的相位偏移。论文还以 300 个样本统计了不同缺失率下的方向偏差，发现缺失率越高偏差越大。论文以 16 帧为例说明关键帧梯度能量远大于非关键帧，关键帧丢失会使梯度范数与信息迹大幅下降，这为用信息量补充置信度提供了依据。

#### 可靠性判断与逐步对齐的分工

可靠性判断由自适应模态可靠性估计承担，路由网络为每个模态设置独立分类头，先得到正确类别的识别置信度并做归一化，再计算基于费舍尔信息矩阵迹的重要性。训练早期梯度响应较弱，融合权重偏向置信度，随着费舍尔信息增长转而偏向信息量指标，两者按相邻轮次增长率决定的动态权重合成为重要性向量。该向量决定哪一个模态作为主导，哪两个作为辅助，为后续交互提供方向，避免直接融合时受损模态干扰完整模态的表示。

逐步交互先做模态内提炼，再做跨模态汇聚。每轮 3 个模态特征先经残差前馈做自我精炼，随后按重要性加权做两两交互并汇聚为跨模态特征，两者按随迭代递减的系数加权，早期偏重单模态稳定表示，后期加强跨模态协同。针对辅助模态，分解器把主导特征投影到辅助空间并保留残差，再以正交形式的相位约束保持适度靠拢而不抹掉互补信息，并对残差做去噪后与投影融合得到下一轮输入。经过多轮迭代后 3 路精炼表示拼接输出，最终与单模态损失和相位损失联合优化。

#### 代价、局限与复现说明

代价与评价边界需要如实说明。多轮迭代、门控投影与残差去噪增加了计算步骤，但原文未披露参数量、延迟或显存占用，无法据此判断端侧可行性。帧丢失评测覆盖 0 至 0.9 共十档缺失率，高缺失下衰减更快，对统计稳健性的要求更高。评测以 F1 与准确率为核心，附录补充了多粒度准确率与平均绝对误差，但正文未展开方差、置信区间与失效案例，高缺失下优势幅度的统计稳健性仍不完整。若某模态长期完全缺席或特征提取本身失效，可靠性估计的输入质量也会下降。

复现信息需区分已交代与未确认两部分。论文交代了语言、视觉与声学特征的来源与维度，以及平衡系数 0.8、损失权重 0.5 与 0.1、迭代 4 步等关键设置。本次证据未提供经验证的代码链接，未确认权重可供下载，也未确认存在可直接运行的演示，因此三者均按未确认处理。选型上，若应用存在不确定的模态缺失且高缺失不容忽视，先判断可信再逐步靠拢的思路值得优先尝试，若数据长期完整且追求最低开销，更轻的一次融合可能已足够，后续可在真实分布与流式推理上补足验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语言侧 300 维 GloVe 嵌入与 768 维 BERT 隐状态，视觉侧 35 维面部动作单元表示，声学侧 74 维 COVAREP 描述子，CMU-MOSEI 视觉与声学分别按 20 Hz 与 15 Hz 采样，缺失特征以零向量替代，统一融合维度与帧率细节原文未披露
- **训练与评测数据**：训练与评测使用 CMU-MOSI 含 2,199 个视频片段、CMU-MOSEI 含 22,856 个评论片段与 SIMS 含 2,281 个中文影视片段，模态间枚举单模态双模态与全模态，模态内以 0 至 0.9 共 10 档随机丢帧模拟，测试在 5 个随机种子上平均
- **算力与训练耗时**：原文未披露训练所用 GPU 型号数量、训练步数与耗时，也未说明推理硬件配置
- **核心超参数与配置**：平衡系数为 0.8 ，两项损失权重分别为 0.5 与 0.1 ，渐进交互迭代步数为 4 ，优化器学习率批大小与编码器维度等细节原文未披露
- **推理速度与部署开销**：原文未披露参数量、实时率、延迟、吞吐与显存占用，推理为离线整段分类，无流式与采样步数设计
- **开源产物与协议状态**：本次证据未提供经验证的公开代码、权重下载与可运行系统链接，许可与运行说明覆盖情况原文未说明，均应视为未确认
- **附录与补充材料要点**：附录补充 ACC-7 、 ACC-5 、 ACC-2 与平均绝对误差，以及模态内 10 档缺失的补充表格，失效案例与显著性分析原文未展开

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 5.4/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 4.9/10 | 工程/实践 4.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4858`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4858) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/7751.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MOSI、MOSEI、SIMS三公开集模态间缺失平均F1均超越最强鲁棒基线且完备模态保持最优。

- 核心优势：去除渐进交互与可靠性估计器等直接消融降幅分层清晰，迭代步数4达峰支撑设计取舍。

- 主要短板：MOSI平均值在表1与表4至表6间77.02与77.11字面出入且单模态列转写错位未解释。

- 主要短板：全文未提及代码权重数据集链接且无可验证官方HTTPS资源URL。

- 主要短板：未披露优化器学习率批量轮数编码器层数与训练设备时长等关键复现配置。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
