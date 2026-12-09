---
title: "Whence the Voice? Self-supervised Dual-source Audio-Visual Localisation via Selective Convergence"
date: 2026-11-30
draft: false
description: "针对双声源下先分离还是先定位的循环依赖，本文利用对比学习自然出现的主导源偏置先定位一源再以其为先验解耦另一源，在双源基准上取得自监督最优定位质量并引入像素级掩膜评测，代价是仅验证双源且依赖两阶段渐进训练与合成拼接评测。"
tags: ["基准测试", "对比学习", "自监督学习", "声源定位"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "选择性收敛如何破解双声源视听定位的循环依赖"
paper_digest_original_title: "Whence the Voice? Self-supervised Dual-source Audio-Visual Localisation via Selective Convergence"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4648"
paper_digest_workbench_source_sha256: "1c50b20c135bc79f110b567bb09bb861844eaa8f1447734ef834fdaf046de004"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4648"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6849.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "声源定位"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对双声源下先分离还是先定位的循环依赖，本文利用对比学习自然出现的主导源偏置先定位一源再以其为先验解耦另一源，在双源基准上取得自监督最优定位质量并引入像素级掩膜评测，代价是仅验证双源且依赖两阶段渐进训练与合成拼接评测。"
paper_digest_reader_sections: [{"heading":"双声源定位为何陷入先分离还是先定位的循环困境","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"选择性收敛框架如何把病态联合问题拆成两步条件优化","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对比学习为何自然聚焦主导声源而非平均覆盖","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"空间先验怎样引导视听解耦出两个独立分支","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"框指标的系统性偏差与掩膜基准下的定位质量对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"主导源差距与训练策略的消融归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用前提、复现核对与选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Han Hu"},{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Dongheng Lin"},{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Yuqi Hou"},{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Haotian LI"},{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Hyung Jin Chang"},{"affiliations":["The MIx Group, School of Computer Science, University of Birmingham, UK"],"name":"Jianbo Jiao"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"32acb661832a56acc45fa1bf5c0f689501f8a72161d704d9f8f24dd2f63d1e10","url":"/audio-research-portal/client/papers/2026-11-30/conference-7910e32673117c72aa06ca86/citation.bib"},"citation.json":{"sha256":"967d692e75899ea2e9e98daeeba8473feb55484e31a81de95fc2e7508aac73e9","url":"/audio-research-portal/client/papers/2026-11-30/conference-7910e32673117c72aa06ca86/citation.json"},"citation.ris":{"sha256":"48ed3a989d48695ee3549645e2273484edc042c4b0ebe9085c28554df7f13873","url":"/audio-research-portal/client/papers/2026-11-30/conference-7910e32673117c72aa06ca86/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3bf48e9c0cd31fb4f6ecb81a689550b16f25e7d146881e9751082089ee901f69","url":"/audio-research-portal/client/papers/2026-11-30/conference-7910e32673117c72aa06ca86/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4648"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4648"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6849.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "7d4135dd56a820b25e383ca0a0e37d3399a5c1d327f2a79e955c8a391bf56810"
paper_digest_api_reader_plan_sha256: "d9b448816ccd69162945912565c4bf661ba38ed37809478f0ec09220fad962fa"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "926edbe3a855c5858c52ad115addbdbc15ac58d2c2916f8e3541c24043638a40"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "6645538db290b63989f63c6dd37e37bba73307045d499c5995269a0d6adacb5d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "f8f00814293bad107229cd09452d6bb2df83454a4359926de35a20e6de02d7a2"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ae88a7a5f0da5aac962698767a4ebb49cd24903036a75c887a6c06f881b786fc"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.localization","label":"声源定位"}]
paper_digest_primary_method: "对比学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 选择性收敛如何破解双声源视听定位的循环依赖

> 英文题目：*Whence the Voice? Self-supervised Dual-source Audio-Visual Localisation via Selective Convergence*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4648`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4648) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6849.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 1.5/10 | 可复现 5.3/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Han Hu：The MIx Group, School of Computer Science, University of Birmingham, UK
- Dongheng Lin：The MIx Group, School of Computer Science, University of Birmingham, UK
- Yuqi Hou：The MIx Group, School of Computer Science, University of Birmingham, UK
- Haotian LI：The MIx Group, School of Computer Science, University of Birmingham, UK
- Hyung Jin Chang：The MIx Group, School of Computer Science, University of Birmingham, UK
- Jianbo Jiao：The MIx Group, School of Computer Science, University of Birmingham, UK

## 📌 核心摘要

**问题与瓶颈：** 双声源定位的输入为混合音频频谱 Amix 与视觉帧 I，输出为两张连续定位热图 M1 与 M2，分别指示各自发声区域。音频域混合为线性叠加，视觉域混合为空排布，这种不对称使分离与定位互为前提，形成循环依赖，联合求解为严重欠定的逆问题。已有自监督路线在多声源同时发声时难以兼顾多个对应关系，弱监督路线依赖视频级类别标签或外部文本与大语言模型先验，难以实现无标注扩展。更深层的评测问题在于连续热图与矩形框标注直接比较会奖励背景过激活，对角放置乐器等非轴对齐目标系统性惩罚精确定位。

**核心思路与方法架构：** 与直接联合解耦的最近基线相比，SCAV 的实质增量在于把选择性收敛这一涌现偏置转为主机制，保留对比学习对齐，仅增加以后验掩码为条件的渐进解耦，将联合优化化为先后两次条件优化。沿单条样本看，224 × 224 图像经冻结 ResNet-18 编码得到 512 维视觉特征 V，3 秒 22.05 kHz 音频经短时傅里叶变换得到对数频谱 Amix，再经可训练 ResNet-18 与全局平均池化得到 512 维音频特征 a。第一阶段以可微阈值对比损失 Lstage1 对齐 a 与 V 中最响应区域，自然收敛到占优源并经后处理得到空间先验 Mdom，视觉编码器冻结而音频编码器更新。第二阶段将投影后特征按 Mdom 与 1 - Mdom 划分视觉，再以交叉注意力为音频解耦器按视觉引导分离混合音频，视觉解耦器为 4 层 8 头 Transformer 编码器，最后对两对解耦特征分别做源内对比并上采样内积得到 M1 与 M2，推理为单次前向，在单张 NVIDIA A100 GPU 上达到 43.2 FPS。

**关键实验与核心代价：** 在 VGGSound-Duet (BBox) 上，SCAV 的 CIoU@0.3 为 53.3%，高于自监督基线 DSOL 的 22.3%，AUC 为 32.0%，高于 DSOL 的 21.1%，CAP 为 53.0%，高于 Mix-and-Localize 的 16.3%，且在自监督范围内三项均为最好，同一基准上弱监督 OA-SSL 的对应三项为 55.2%、44.8% 与 45.9%，SCAV 仅在 CAP 一项超过该弱监督方法。在 MUSIC-Duet (BBox) 上 SCAV 的 CIoU@0.3 为 47.1%，高于 OA-SSL 的 45.9%，但 AUC 为 28.6%，低于 OA-SSL 的 36.1%，CAP 为 47.6%，低于 OA-SSL 的 64.1%，说明超越仅发生在部分指标。在像素级 VGGSound-DuetMask 上 SCAV 的 CAP 为 39.30%，CIoU@0.3 为 33.59%，AUC 为 23.52%，均高于弱监督 AVGN 的 33.61%、18.44% 与 17.39%，证实非粗糙空间启发。本任务为空间定位，无语音质量听测，仅用定位指标评测。关键消融显示联合端到端训练的 CIoU@0.3 为 41.84%，低于渐进训练的 53.27%，加入跨样本负例退化至 26.69%，均匀掩码替代先验退化至 28.94%，代价为两阶段训练与解耦器额外参数，推理仍保持实时。

**适用边界与深读导览：** 上述结论成立于双声源合成评测与冻结视觉表示条件下，未覆盖三声源以上、强遮挡混响或开放域部署失效情形，SAM 生成掩码未经人工逐像素核验也限制新基准的绝对精度。论文给出项目页地址可对照可视化热图理解残差激活现象，但本文未依据外部试听做主观判断。欲深究可微阈值对比公式与两阶段解耦细节可查阅下文方法概述和架构，欲核对跨基准与消融权衡可查阅下文实验结果。

## 🔗 开源与复现资源

- 演示资源：<https://happy-new-bears.github.io/scav-project-page/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 双声源定位为何陷入先分离还是先定位的循环困境

给定一段混合音频与一帧包含两个发声物体的画面，任务是输出两张取值在 0 到 1 之间的连续定位图，每张对应一个声源的位置。音频域按线性叠加混合，视觉域按空间排布组合，这种不对称使联合求解严重病态。没有空间引导就无法把频率成分分配到声源，没有分离音频又无法建立清晰对应，多组分解同时成立，常规优化缺少约束而难以确定真值配置。

单源路线曾用类激活图度量区域与音频相似度，或用对比学习最大化音频与最响应区域的一致性，在双源同时发声时失效。多源路线有用图像声音图随机游走加循环一致性强制解耦，有用无监督聚类构建伪类别字典，有用课程学习与多重阈值逐步发现目标，也有用视频级类别标签或文本表示引导分组。这些设计或依赖人工标注，或引入外部模态，或需要手工阈值，未能仅以视听数据破解循环依赖。把划分提前固定会放大误差，把类别提前注入会改变监督性质，均未利用混合训练自然出现的主导偏置，因而在开放类别下扩展受限。

下图左侧用波形与循环箭头概括困境，右侧用柱状图预览本方法与两种基线的差距。阅读时先沿左上橙蓝交织波形与小提琴猫咪插图之间的双向箭头理解互相依赖，再看左下从完整场景到聚光只照亮一源再到网格同时框住另一源的渐进揭示，最后对照右侧框与掩膜两种真值下三色柱状的高度排序，体会精准定位的增益来源。

[![原论文 Figure 1：Top-left: The fundamental paradox where visual localisation requires separated audio, while audio…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc5fd6389976/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc5fd6389976/figure-1.png)

*论文图 1：循环依赖困境与渐进揭示思路及三方法在框与掩膜真值下的性能对比（原论文 Figure 1）。*

图中左上标注混合音频，中间循环依赖上下分别写着需要定位来分离与需要分离来定位，右侧小提琴与猫咪代表双源。左下三格从完整场景到橙色聚光只照亮猫咪再到左侧加蓝色网格同时框住小提琴，直观呈现先聚焦主导源再揭示另一源。右侧上下两组柱状分别报告交并比与曲线下面积，在两种真值下绿色本方法均高于粉色与浅蓝基线，例如框下交并比为 53.3% 对 17.3% 与 20.5%，掩膜下为 33.6% 对 9.5% 与 9.6%，提示精准而非背景激活带来增益。框下填充矩形空角也能提分，掩膜下只有贴合物体轮廓才能提分，因此掩膜排序更能反映像素级定位。

### 选择性收敛框架如何把病态联合问题拆成两步条件优化

与最近基线相比，本方法保留对比学习的视听对应思想，替换同时表征所有声源的做法，转而利用训练中自然出现的主导源偏置。既不用伪类别字典与多重手工阈值，也不使用视频级类别标签、双教师伪标签或文本与大语言模型描述，仅以音频与视觉数据完成自监督解耦，把病态联合优化拆成 2 个条件良好的子问题序列，降低对标注与外部模态的依赖。条件良好的含义是每步只求解单源对应，目标唯一而干扰减少，后一步以已稳定的空间划分为条件，避免两路互相牵制。

以拼接样本贯穿流程：左右各一张 224 × 224 画面拼成 224 × 448 图像，两路音频波形相加混合。音频以 22.05 kHz 采样，经 50 ms 窗与 25 ms 跳的短时傅里叶变换转为 3 秒对数频谱，视觉经冻结编码器得到 512 维空间网格，224 输入对应 7 × 7 网格而拼接对应 7 × 14 网格，音频经单通道编码器加全局平均池化得到 512 维向量，两者逐位置点积得到相似度图，经阈值与后处理得到主导先验，再分裂解耦出两张上采样定位图。

下图展示两阶段架构的数据走向。先看左侧视觉帧与混合频谱如何经编码器汇入相似度计算得到主导热图，再沿中间箭头看热图如何以乘法拆分视觉特征，最后看右侧视觉解耦器与交叉注意力如何交汇出两路视听对与对比损失，理解从混合输入到双分支输出的完整汇合点与监督位置。

[![原论文 Figure 2：Architecture of our Selective Convergence Audio-Visual localisation (SCAV) framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc5fd6389976/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc5fd6389976/figure-2.png)

*论文图 2：两阶段架构中对比学习生成主导热图再经解耦器分离视听特征的流程（原论文 Figure 2）。*

图左侧可见两张示例画面输入视觉编码器得到立方体特征，下方频谱输入音频编码器经全局池化得到向量，两者交汇于相似度计算输出蓝底橙斑热图并连向对比损失。右侧先验与特征相乘拆分为互补两路，分别经视觉解耦器得到不同颜色块表示的视觉特征，混合向量作为查询与各自视觉特征做交叉注意力得到两路音频向量，点积上采样形成上下两张红黄热图，各自接入对比损失。

参数边界方面，第一阶段视觉编码器用 ImageNet 预训练权重初始化并冻结以复用稳健表征，音频编码器从零训练学习对应。第二阶段复用第一阶段编码器抽取特征并加入可学习投影与二维位置编码，视觉与音频解耦器参与训练，空间先验由已收敛的第一阶段模型提供。冻结保留通用形状与纹理表征，投影与位置编码使拆分与注意力在同一度量下比较，解耦器只在分区后精炼边界而不重学底层对应。推理时训练好的模型单次前向不中断，在单张 NVIDIA A100 上达到 43.2 FPS 的实时性能，原文未披露显存与延迟细节。

### 对比学习为何自然聚焦主导声源而非平均覆盖

第一阶段抽取视觉特征属于 512 × 高 × 宽空间，224 输入对应 7 × 7 网格，拼接评测对应 7 × 14 网格，音频为 512 维全局向量。对样本音频与样本视觉逐补丁点积得到相似度，每个位置分数反映该图像块与混合音频的对应强度，单张热图覆盖全拼接域以便惩罚跨源激活，真值在另一半补零而不裁剪预测，保证跨源误激活被扣分。

为自监督训练，采用带可微阈值的对比框架，正阈值 0.65 与负阈值 0.4 经 Sigmoid 与温度 0.03 生成软掩膜，划分强对应正区与弱对应负区。正分为正区相似度均值，负分包含样本内弱区均值加跨样本的全部相似度，损失为负对数似然形式拉大正负差距，批量大小为 256，优化器为 Adam，初始学习率为 0.0001，视觉编码器冻结而音频编码器更新。阈值过高则正区过小而噪声敏感，过低则正区混入背景而判别下降，温度控制软掩膜陡峭程度，决定正负划分的过渡带宽。

在混合音频下该损失导致选择性收敛：梯度优化的简单偏置使网络优先拟合最显著的视听对应，而非平均表征两源。较易对齐的一源迅速获得高相似并主导正区，另一源被压入负区。后处理进一步清理相似度图得到干净先验，主导与次主导由模型偏置决定，不预设响度更大或面积更大，对哪一侧成为主导保持不可知，关键是稳定隔离出一源作为后续条件。

该先验的下游作用是把联合问题条件化：已知主导位置即可划分视觉区域，再以分区视觉引导音频分离，最后每对解耦特征独立定位。若先验弥散或错误，后续解耦将失去依据，因此第一阶段收敛稳定性直接决定第二阶段上限，这也是渐进而非联合训练的动机，联合时先验抖动会误导解耦器，导致定位质量明显下降。稳定先验相当于把双源混合的归属不确定性压缩到单源选择，解耦器只需在已知划分内分配能量，优化曲面更平滑而分支不易互相抢占。

### 空间先验怎样引导视听解耦出两个独立分支

第二阶段先投影到统一嵌入并加入二维正弦位置编码以保留空间结构，视觉特征经可学习线性投影加位置编码得到新表征，音频向量经投影得到新向量。该步骤使后续乘法拆分与注意力在同一度量下比较，避免原始编码空间量纲不一致，同时让解耦器感知相对位置，为精炼边界与分配频率能量提供基础。

视觉拆分利用先验互补划分，一路捕获主导区，另一路捕获另一可能源区加背景。粗分特征经视觉解耦器精炼为更具判别力的两路视觉特征，该模块为 4 层 8 头 Transformer 编码器，能够在各自区域内增强物体边界并抑制背景干扰，使两路表征更具区分性，为后续交叉注意力提供清晰的键与值。

音频拆分以视觉为空间引导，混合特征作为查询，每路视觉特征提供键与值，音频解耦器经交叉注意力输出两路音频向量。每路音频只关注对应视觉区域的成分，相当于用空间位置把叠加波形中的频率能量分配到两个分支，实现由视觉引导的软分离而非硬掩膜分离，保留上下文而非切断，便于处理重叠与模糊边界。查询来自混合向量保证能量来源完整，键与值来自已分区视觉保证空间指向明确，注意力权重即为软分配系数而非硬切分。

解耦后每源独立对比，相似度图同样经可微阈值计算正负分，但负分去掉跨样本项，只保留样本内主导与另一源之间的对比，因为任务焦点是同一混合内归属而非跨样本判别。总损失为两路之和，推理时每路经内积与上采样恢复到原图分辨率，得到两张独立热图，分别指示各自声源，单次前向即可完成。

去掉跨样本负项的原因是跨样本对比会稀释样本内对齐信号，消融显示加回跨样本负项反而下降。样本内对比把主导与另一源直接拉开，跨样本对比把不同混合的整体拉开，两者目标不一致时后者会冲淡前者的归属信号。联合端到端训练时第一阶段编码器尚未收敛，先验抖动误导解耦器，因此必须先训至收敛再训第二阶段，训练策略本身成为关键设计，用均匀掩膜代替学习先验同样下降，说明架构重度依赖空间信息引导而非单纯增加容量。

### 框指标的系统性偏差与掩膜基准下的定位质量对比

#### 评测协议与数据规模

评测在全拼接域上进行，不对预测热图裁剪，真值在另一半补零，使跨源激活受到惩罚。指标均为越高越好：类别感知精度为类别级正确定位百分比，类别感知交并比为预测区域与标注的交并比，曲线下面积为不同阈值下召回曲线的面积。本任务只用定位类指标，未做人工听测，也未使用神经代理质量分，原文未报告方差与置信区间。数据覆盖真实二重奏与合成拼接，MUSIC-Duet 可访问 141 条覆盖 11 类，乐器掩膜评测 446 帧覆盖 37 类，大规模二重奏 5,158 条中可访问 4,390 条并合成 3,951 对覆盖 220 类。全域评测的因果是保留误放到对侧的响应，使其计入假阳性而拉低分数，从而鼓励分支各守一侧而非两路同时点亮全图。

| Dataset Year | Test Samples Annotation Type #Classes |
| --- | --- |
| MUSIC-Duet [15] 2018 | 17a Bounding Box 11 |
| MUSIC-Synthetic [15] 2020 | 455 Bounding Box 15 |
| VGGSound-Instruments [17] 2022 | 446 Segmentation Mask 37 |
| VGGSound-Duet [26] 2023 | 5,158 3,951b Bounding Box 220 |
| VGGSound-DuetMask (Ours) 2025 | 3,951 Segmentation Mask 220 |

下表汇总多源定位基准的年份、测试量、标注类型与类别数，可见从框到掩膜、从乐器到开放类别的扩展。新掩膜基准在同等 220 类下提供 3,951 对像素级测试，约为 446 帧乐器掩膜的近 10 倍，为检验精准定位而非矩形激活提供基础。构建时以原框为提示用 SAM 生成高质量分割掩膜，沿用原配对协议拼接帧并混合音频，保证与框版可比，区别仅在真值从矩形变为轮廓。脚注说明 MUSIC-Duet 为视频级计数而其余为帧级，另一脚注说明截至 2025 年 10 月 3,951 对可访问，其余因版权或下架缺失。

#### 框标注为何奖励背景激活

下图用 4 组实例说明框评测的误导。先看上排绿框如何框住对角长笛空角、火鸡周围路面、天空与手部背景，再看下排暖色热图如何紧贴乐器本体与动物身体，理解为何精准反而可能在框交并比下被惩罚，以及分割掩膜为何能实现空间对齐评测。

[![原论文 Figure 3：Bounding box evaluation can be misleading.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc5fd6389976/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc5fd6389976/figure-3.png)

*论文图 3：框标注包含大量背景而热图精准聚焦发声区域的四组实例对比（原论文 Figure 3）。*

图上排从左到右依次为斜置长笛与猫、驴与火鸡、飞机与歌手、小号与猫爪，绿框均为矩形且包含大片背景。下排热图红色高激活集中于笛身、火鸡躯干、机身与小号管体，对背景响应微弱。框把背景与物体等权计入交并比，模型激活背景反而提分，精准聚焦轮廓反而因未填满矩形被扣分，这正是引入分割掩膜做空间对齐评测的动机，也解释了掩膜下增益更能反映真实定位。

#### 定性对比与主结果权衡

下图对比 5 组双源场景的定位质量。从左到右依次为红色分割掩膜真值、两种基线单张热图、本方法两路独立热图，暖色为高激活。重点观察基线是否弥散到拼接缝或只亮一侧，以及本方法红绿虚线框内是否各聚焦一侧，检验解耦分支能否分别对应左右声源。

[![原论文 Figure 4：Qualitative comparison of multi-source sound localisation.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc5fd6389976/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/fc5fd6389976/figure-4.png)

*论文图 4：五组双源场景下基线单图与本方法双分支定位图的定性对比（原论文 Figure 4）。*

图显示首列红掩膜勾勒出喂鸟器与小提琴、红鸟与飞机、群鸟与小狗、公鸡与鼓手、面包车与火鸡的轮廓。中间两列基线热图常横跨中间缝隙或只亮一侧，例如飞机侧强而鸟侧弱，狗侧弥散。右侧本方法第一路在红虚线内聚焦左侧，第二路在绿虚线内聚焦右侧，第三行多只同类鸟被连片覆盖，残留弱激活保留上下文而非硬切断，体现渐进解耦保留不确定性的特点。

原文报告本方法在三项基准上为自监督中最优定位质量，在更大更多样的 VGGSound-Duet 上差距拉大，并在部分指标上超过弱监督方法。但代价明确：在 MUSIC-Duet 上检测指标弱于视频级标签方法，在乐器掩膜上低阈值交并比仅具竞争力而非最优，说明定位精准与类别级检出之间存在权衡，框下增益部分来自抑制背景而非单纯提亮框内，掩膜下提升才证实像素级定位。多样性增加时主导偏置更易找到显著对应，解耦器见过更多形状与材质组合，因而在大规模开放类别下优势放大，而小规模乐器集则难以拉开差距。

### 主导源差距与训练策略的消融归因

#### 第一阶段是否只激活一源

为验证选择性收敛，取拼接 224 × 448 图像与混合音频输入第一阶段模型，得到单张全域热图，分别与左右半区补零真值计算交并比，取较高者为当样本主导源，另一为第二源，再分别汇总指标。若模型平均覆盖两源，两者差距应较小，若只聚焦一源则差距悬殊。该对照不涉及外部基线，只检验同一模型单张热图是否把能量集中于一侧，为渐进拆分提供前提。左右补零保证对侧无真值，任何跨侧泄漏都会被计为错误，因而单张热图无法靠同时点亮两侧取巧，只能显露其偏好。

| Setting | CAP (%) | CIoU@0.3 (%) | AUC (%) |
| --- | --- | --- | --- |
| Dominant Source | 63.39 | 61.70 | 37.82 |
| Second Source | 13.91 (-49.48) | 3.62 (-58.08) | 8.12 (-29.70) |

主导源类别感知精度为 63.39%，交并比为 61.70%，曲线下面积为 37.82%，第二源仅为 13.91%、3.62% 与 8.12%，分别下降 49.48、58.08 与 29.70 个百分点。主导在三列均高于另一源，差距悬殊证明热图并非弥散覆盖，而是稳定选择一源，另一源仅有微弱残留，与可视化中单侧强激活一致，支撑以主导为先验的渐进思路。该差距在三项指标上方向一致，说明偏好并非阈值偶然，而是对比目标下显著对应持续获胜的稳定结果。

#### 渐进训练与负样本设计是否关键

下表整理训练策略对照，比较相同架构下联合端到端与渐进两阶段的定位质量，差异仅在先验是否来自已收敛的第一阶段。该对照保留原文逐字报告的数值与百分号写法，不另行换算相对提升，直接读出训练策略本身带来的差距，并检验均匀掩膜与跨样本负项的影响。渐进的含义是先让显著对应收敛为可复用的空间划分，再用该划分去学习细粒度解耦，避免两阶段互相干扰。

| 训练策略 | CIoU@0.3 |
| 联合端到端训练 | 41.84% |
| 渐进式两阶段训练 | 53.27% |

联合训练仅得 41.84% 交并比，渐进训练达 53.27%，组件相同而策略不同导致明显差距，原因是联合时第一阶段尚未收敛，先验抖动误导解耦器。用均匀掩膜代替学习先验同样下降，说明解耦架构重度依赖空间信息引导。均匀掩膜等于放弃空间指向，解耦器退化为无引导分离，跨样本负项则把优化拉向跨混合判别，偏离了同混合内归属的主任务。加回跨样本负项反而下降，因第二阶段本质是样本内归属，跨样本对比稀释样本内对齐。原文未做阈值敏感性与三源以上消融，也未报告方差。

### 适用前提、复现核对与选型建议

方法假设场景恰含两个同时发声源，主导由模型偏置定义而非响度或面积预设，对哪一侧成为主导保持不可知，依赖选择性收敛稳定隔离出一源。未验证三源及以上、单源、离屏声与强背景噪声下的行为，合成拼接与真实二重奏存在域差异，SAM 以框为提示生成的掩膜可能带噪，交并比阈值与后处理细节见补充算法，跨源惩罚与配对协议也在补充材料中详述。该假设把评估限定在双源可分情形，任何偏离都需重新检验先验稳定性，不宜把双源结论直接推广到更复杂声景。

复现核对需区分三件事：代码是否开源、权重是否提供下载、系统是否可直接运行，原文仅给出项目页地址，未披露代码仓库与权重下载及许可。演示页当前可用，地址为 <https://happy-new-bears.github.io/scav-project-page/> ，训练硬件与时长未披露，超参与推理配置见规格卡，补充材料含构建协议与失败案例及选择性收敛理论分析，可对照核查。

演示页当前可用，可对照观察双分支各聚焦一源、框含背景而热图贴合轮廓的现象，不虚构听感。工程上若需无标注双源定位且能接受先收敛再解耦的两阶段训练，可优先渐进策略并以掩膜评测检验精准性；若更看重类别级检出或只有框标注，需权衡检测短板与背景奖励偏差，单源与多于两源场景需另行验证，不宜直接外推。掩膜评测更适合检验轮廓贴合，框评测更适合快速筛查，两者结合才能兼顾效率与空间对齐，避免单一指标误导选型。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：图像统一缩放到 224 × 224 分辨率，音频以 22.05 kHz 采样并经短时傅里叶变换转为对数频谱，窗长 50 ms、跳长 25 ms，每段 3 秒，视觉特征为 512 维空间网格，推理为单次前向，原文未披露频率格数细节
- **训练与评测数据**：训练用 MUSIC-Duet 真实二重奏、VGGSound 乐器类 32,000 条与全类合成对，评测用 MUSIC-Duet 可访问 141 条覆盖 11 类、VGGSound-Instruments 446 帧覆盖 37 类、VGGSound-Duet 5,158 条中可访问 4,390 条合成 3,951 对及同规模掩膜版 3,951 对覆盖 220 类
- **算力与训练耗时**：原文未披露训练所用硬件型号与时长，仅披露推理在单张 NVIDIA A100 上达到 43.2 FPS 的实时性能
- **核心超参数与配置**：优化器为 Adam，初始学习率为 0.0001，批量大小为 256，视觉编码器为 ImageNet 预训练 ResNet-18 并冻结，音频编码器从零训练，视觉解耦器为 4 层 8 头 Transformer，正负阈值为 0.65 与 0.4，温度为 0.03
- **推理速度与部署开销**：推理时两阶段合为单次前向无中断执行，在单张 NVIDIA A100 上为 43.2 FPS，原文未披露显存与延迟细节
- **开源产物与协议状态**：原文给出项目页地址，演示页当前可用，原文未披露代码仓库、权重下载、数据许可与运行说明
- **附录与补充材料要点**：补充材料给出主导图后处理算法、框评测跨源惩罚细节、掩膜基准构建与配对协议、更多定性对比与失败案例及选择性收敛理论分析

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.4/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.6/10 | 开源 1.5/10 | 可复现 5.3/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4648`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4648) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/6849.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MUSIC-Duet与VGGSound-Duet双公开基准上自监督范围内六项指标均为最高且部分超越弱监督，涨幅可逐列核对。

- 核心优势：直接消融证明渐进训练CIoU@0.3达53.27%显著高于联合训练41.84%与均匀先验28.94%，因果链完整。

- 核心优势：新建3951对220类像素级VGGSound-DuetMask基准并在四项指标上超越弱监督AVGN，消除框评测背景红利。

- 主要短板：SAM以原框为提示自动生成掩码未经人工逐像素核验与失败率说明，自动误差可能传入像素级评测。

- 主要短板：第一阶段后处理算法与理论证明指向补充材料正文未披露，训练步数调度增强缺失限制严格复现。

- 主要短板：占优性由模型偏置决定而非音频能量预定义且切换不可控，冻结ImageNet表示对220类依赖未消融。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
