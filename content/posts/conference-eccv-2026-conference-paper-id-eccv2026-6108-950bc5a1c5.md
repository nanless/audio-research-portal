---
title: "OmniDance: Multimodal Driven Dance Video Generation with Large-scale Internet Data"
date: 2026-11-29
draft: false
description: "针对音乐驱动舞蹈视频难以兼顾动作表现力与画面保真度的问题，OmniDance 以深度感知的音乐文本分工、由易到难的三阶段课程与按时间步分工的制导将音乐注入文本转视频基础模型，在 CIPE-Dance 上联合驱动取得成像质量 67.77 与整体一致性 13.08 的领先，代价是单条 5 秒需数分钟且依赖单人稳定短片段假设。"
tags: ["数据集", "课程学习", "多模态学习", "音频驱动视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音乐与文本如何共同驱动高保真舞蹈视频生成"
paper_digest_original_title: "OmniDance: Multimodal Driven Dance Video Generation with Large-scale Internet Data"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6108"
paper_digest_workbench_source_sha256: "120dd8cec8fc23141512dc785ac857eec97c86425d7d3ea40ca754493911c1a9"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6108"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频驱动视频生成"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音乐驱动舞蹈视频难以兼顾动作表现力与画面保真度的问题，OmniDance 以深度感知的音乐文本分工、由易到难的三阶段课程与按时间步分工的制导将音乐注入文本转视频基础模型，在 CIPE-Dance 上联合驱动取得成像质量 67.77 与整体一致性 13.08 的领先，代价是单条 5 秒需数分钟且依赖单人稳定短片段假设。"
paper_digest_reader_sections: [{"heading":"音乐驱动舞蹈视频为何难以兼顾动作表现力与画面保真度","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"OmniDance 以三层协同把音乐注入文本转视频基础模型","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"渐进式专家流程如何从网络视频筛出单人稳定片段","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"五维编舞标注与长尾舞种分布刻画了怎样的数据面貌","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段课程与按时间步分工的制导如何学会用音乐","index":5,"kind":"training","roleLabel":"训练与优化"},{"heading":"CIPE-Dance 主结果显示联合驱动带来更稳的整体一致性","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉深度分工与课程锚定后哪部分对齐损失最大","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、代价与复现核对清单","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Renmin University of China, Beijing, China"],"name":"Kaixing Yang"},{"affiliations":["AMAP, Alibaba Group, Beijing, China"],"name":"Jiashu Zhu"},{"affiliations":["Malou Tech Inc, Plano, Texas, USA"],"name":"Xulong Tang"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Ziqiao Peng"},{"affiliations":["Wuhan University, Wuhan, China"],"name":"Xiangyue Zhang"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Chubin Chen"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Puwei Wang"},{"affiliations":["AMAP, Alibaba Group, Beijing, China"],"name":"Jiahong Wu"},{"affiliations":["AMAP, Alibaba Group, Beijing, China"],"name":"Xiangxiang Chu"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Hongyan Liu"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Jun He"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"6a3b215a1a05e539103805dcc2491cc6f4d7df1e3fbc82b64092199f73412ebc","url":"/audio-research-portal/client/papers/2026-11-29/conference-950bc5a1c5d4ec35c679350b/citation.bib"},"citation.json":{"sha256":"0a7fc475da7517946963e53c7682b9d7579b983b80a2b303512458bd9f79818e","url":"/audio-research-portal/client/papers/2026-11-29/conference-950bc5a1c5d4ec35c679350b/citation.json"},"citation.ris":{"sha256":"5b50b08064b26918eeefb5a9a9e03d97d1bb5cffaf538233a8da2b769a217c13","url":"/audio-research-portal/client/papers/2026-11-29/conference-950bc5a1c5d4ec35c679350b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"6379c9effc2f0316587f01b0fd3e1290bd0d0e0c6894c4f14357b9b185ccf4d9","url":"/audio-research-portal/client/papers/2026-11-29/conference-950bc5a1c5d4ec35c679350b/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-6108"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/spotlight/6108"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ac276bf19bd0c17edb0034d3b3a787c391e959850388eda3446d49e0488df8f0"
paper_digest_api_reader_plan_sha256: "ac85ec4add535520769693751e4c562ef5020d588314ba62c1955ec0c49b554e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b225c017fd2b54a2bcaf8a35f01ff8f198e1e0be67154e3029497ea64965a094"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "419a5011b130cf02e7669c9779c8866608aff33eff4f55915e8fe17dd1c748e7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "3a4ea188324a06b576d7ebaca78333ab692403ed8e8f6c619c87383412482093"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7ee9ae07ba30033327ac3cb305b84ea70bcf3200568215fee4f17097479e909f"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.curriculum","label":"课程学习"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.audio-driven-video","label":"音频驱动视频生成"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 音乐与文本如何共同驱动高保真舞蹈视频生成

> 英文题目：*OmniDance: Multimodal Driven Dance Video Generation with Large-scale Internet Data*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6108`
> Track：Spotlight




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6108) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.5/10 | 实验充分 5.9/10 | 清晰度 7.0/10 | 影响力 5.6/10 | 开源 0.0/10 | 可复现 6.9/10 | 工程/实践 5.2/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Kaixing Yang：Renmin University of China, Beijing, China
- Jiashu Zhu：AMAP, Alibaba Group, Beijing, China
- Xulong Tang：Malou Tech Inc, Plano, Texas, USA
- Ziqiao Peng：Renmin University of China, Beijing, China
- Xiangyue Zhang：Wuhan University, Wuhan, China
- Chubin Chen：Tsinghua University, Beijing, China
- Puwei Wang：Renmin University of China, Beijing, China
- Jiahong Wu：AMAP, Alibaba Group, Beijing, China
- Xiangxiang Chu：AMAP, Alibaba Group, Beijing, China
- Hongyan Liu：Tsinghua University, Beijing, China
- Jun He：Renmin University of China, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 舞蹈视频生成以单张参考图像加文本描述或音乐音频为输入，输出 5 秒、16 FPS 的全身舞蹈视频，要求人物身份稳定、画面保真且动作与音乐节拍对齐。现有两阶段路线先由音乐预测二维关键点或三维 SMPL 参数再驱动图像动画，受肢体遮挡与三维监督稀缺制约，难以兼顾表现力与视觉质量。端到端路线虽直接合成像素，但多在小规模数据上训练且未把无音频监督的视频生成基础模型与音乐条件做原理性结合，音乐与文本在全部网络层直接竞争表征，节拍级时间动态与全局语义布局相互干扰。

**核心思路与方法架构：** 与保留文本图像到视频主干并在所有层同等注入音乐的最接近基线相比，OmniDance 的增量是按深度渐进增强音乐残差并用由易到难课程与按时间分工的引导策略解耦两种模态。单条样本以 16 FPS、704 × 1280 的 77 帧片段为例，像素先经时空变分自编码器按 (4, 16, 16) 压缩为隐变量，首帧作为参考图像与编舞文本经 umT5-XXL 编码为语义条件，音乐波形经 MERT 编码为节拍与能量线索，三者在 30 个扩散 Transformer 块中交互。每个块在原有自注意力、文本交叉注意力和前馈网络之外新增一路音乐交叉注意力，其残差按 (ℓ / L) 的 γ 次方缩放，γ 取 1.5，浅层以文本主导建立动作布局，深层逐步放大音乐以精修节奏化位移。训练分三阶段推进，第一阶段只做文本图像到视频适配并冻结音乐分支，第二阶段联合文本图像到视频与音乐文本图像到视频并零初始化音乐残差投影，第三阶段加入纯音乐图像到视频以摆脱对文本的依赖。推理沿流匹配轨迹文本权重从 5 衰减至 1、音乐权重从 4 衰减至 2，两者均衰减但文本衰减更快，相对重心由文本转向音乐，并用滑动窗口复用上一片段末帧作为下一窗口起始帧以延长序列，原文未说明严格因果或实时流式属性。

**关键实验与核心代价：** 在 CIPE-Dance 自留 100 个片段测试集上，音乐图像到视频任务中 OmniDance 以成像质量 65.61 高于 Hallo2 的 64.09，以节拍对齐分数 0.293 高于 WAN-S2V 的 0.283 并略超真值 0.288，以几何保真度 FIDg 1.64 低于 Hallo2 的 1.81，但动力学保真度 FIDk 17.55 差于 Hallo2 的 16.49，美学质量 54.96 低于 WAN-S2V 的 55.81。文本图像到视频任务中 OmniDance 以成像质量 67.74 高于 WAN2.2-TI2V-5B 的 64.66，以运动平滑度 99.24 高于该基线的 98.08，以节拍对齐分数 0.259 高于该基线的 0.252，总体一致性 12.53 与 CogVideoX1.5-5B 的 12.53 并列。评测均为 VBench 代理指标与基于 ViTPose 关键点的运动特征计算，未提供人工主观 MOS 或 ABX 听测，无法验证听感与代理指标的一致性。消融显示去掉深度感知缩放后音乐文本图像到视频的运动平滑度从 99.22 回落至 93.74、节拍对齐分数从 0.287 回落至 0.257。代价方面，全量训练在 32 张 NVIDIA H20 GPU 上约 70 小时，单张 H20 推理 5 秒视频文本或纯音乐约 4.5 分钟，音乐文本双条件约 7.2 分钟，显存约 40GB，尚不支持实时生成。

**适用边界与深读导览：** 现有结论成立于单人、场景稳定且首帧人物清晰可见的短片段舞蹈，覆盖 30 余种舞种与影棚、舞台、街头和居家环境，未覆盖多人共舞、镜面反射、剧烈镜头运动与长时叙事编排。原文给出 <https://github.com/AMAP-ML/OmniDance> 项目页链接，具体代码与数据集下载及许可细节在正文中未详述。欲深究流匹配速度场与深度缩放公式、课程三阶段冻结边界与按时间分工的引导权重，可查阅下方方法概述和架构与实验结果中的消融表。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/AMAP-ML/OmniDance> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音乐驱动舞蹈视频为何难以兼顾动作表现力与画面保真度

舞蹈同时受语义意图与音乐结构支配，前者决定风格与编舞目标，后者通过节奏、速度与能量演变组织时间。论文把输入定义为单张参考图像叠加文本描述或音乐信号，输出为保持人物身份与场景稳定的舞蹈视频，要求动作富有表现力并与音乐时刻对应。按照条件组合可分为文本驱动、音乐驱动与两者联合驱动 3 种任务，统一模型需在推理时自由切换，这对全身幅度变化、表情细节与镜头稳定都提出很高要求。

既有相关路线各有短板。会说话的头部生成聚焦唇形同步，未建立音频信号与全身运动的对应关系，难以支撑舞蹈的审美表达。姿态驱动的图像动画需要预先给定二维关键点序列，绕开了从音乐直接编舞这一更有价值的难题，且易受肢体遮挡与复杂位移影响。音乐驱动的三维舞蹈生成多在小规模数据上训练，公开的 FineDance 仅约 8 小时动作，难以泛化到野外多样的舞者、灯光与背景，制约了动作容量与多样性。

直接面向音乐驱动舞蹈视频的研究可分 3 类。二维关键点路线先由音乐预测关键点再驱动人物动画，三维路线先推断人体参数再渲染成像，端到端路线则以扩散模型直接生成视频。前两类受中间表示精度与三维监督采集成本限制，动作多样性与保真度受损。后一类如 DabFusion、MusicInfuser 与 MuseDance 尚未有效利用视频生成基础模型，野外输出常出现动作平淡或画质下降，难以兼顾表现力与视觉质量，这是论文着力解决的矛盾。

论文把症结归为两点。一是缺少大规模高质量的专用数据集与有效的收集流程，网络爬取的舞蹈视频混杂低画质、遮挡、群舞与剧烈运镜，需要系统过滤与标注。二是缺少把音乐作为互补条件注入无音频监督基础模型的框架级方案，文本擅长低频语义布局而音乐擅长高频时间动态，两者若在所有层同等注入易产生表征竞争。为此论文提出 CIPE-Dance 数据集与 OmniDance 框架，数据集约含 300,000 条片段与超过 400 小时视频，覆盖 30 余种舞种与多种真实场景，框架通过分层结构、课程训练与分时引导实现统一生成。

### OmniDance 以三层协同把音乐注入文本转视频基础模型

OmniDance 的主干为 WAN2.2-TI2V-5B ，包含 30 个扩散变换器模块，每个模块由自注意力、文本交叉注意力与前馈网络构成。在此基础上每个模块新增一路音乐交叉注意力分支，文本编码器为 umT5-XXL ，音乐编码器为 MERT ，视频编解码采用时空 VAE ，在时间、高、宽三维的压缩比为 (4, 16, 16) 。整体设计分三层，分别为深度感知的结构分工、由易到难的课程训练与按模态分工的推理制导，目标是不牺牲原有可控性。

下图为论文给出的整体架构示意，建议沿从左到右的箭头追踪参考图像、文本与音乐 3 路输入如何分别经三维 VAE 、文本编码器与音乐编码器处理，再经加噪进入注意力堆叠并最终解码，同时留意右上角课程条带与右下角制导曲线与主路径的配合位置。重点观察音乐分支在每层以何种权重汇入主干，以及冻结与可训练部分的划分方式。

[![原论文 Figure 4：Overview of OmniDance: music–text progressive specialization model architecture, curriculum…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/27a02daa94ab/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/27a02daa94ab/figure-4.png)

*论文图 4：OmniDance 整体架构：三路输入经编码加噪进入注意力堆叠，配合课程学习与模态分工制导完成解码（原论文 Figure 4）。*

像素中央虚线框并排显示自注意力、文本交叉注意力、音乐交叉注意力与前馈网络，并标注重复 L 次，音乐分支下方标有随层号增长的幂次缩放。左上图例区分冻结与可训练，右上条带显示三阶段任务占比由文本主导逐步加入联合与纯音乐任务，右下双曲线显示文本与音乐制导强度随时间步衰减但文本衰减更快，右侧为同一场景连续 3 帧输出，身份与背景保持稳定。

与最近的文本转视频基线相比，改动是保留原有文本可控性，只新增音乐分支并以深度感知方式放大深层影响。浅层由文本主导建立动作布局与编舞结构，深层由音乐残差细化节奏与能量变化，避免 2 模态直接竞争。视频侧原文披露 77 帧、5 秒、16 FPS 与 704 × 1,280 分辨率，音频采样率、码率与各模块特征维度原文未披露，此处不做推测，教学示例不添加无来源数值。

### 渐进式专家流程如何从网络视频筛出单人稳定片段

收集起点是约 500 位抖音或 TikTok 舞蹈创作者的 2018 年后公开视频，要求粉丝数超过 50,000 ，以流行度代理内容质量。原始视频按 16 FPS 切分为 5 秒片段，共得到 630,000 条。为兼顾效率采用由易到难的渐进策略，简单情形用轻量验证专家直接确认正例，复杂情形用较重过滤专家反向剔除典型失败模式，避免对全量数据使用重模型，从而控制计算开销。

下图按从左到右给出 6 个阶段与每步针对的反例类型，阅读时可先看顶部橙绿红三色模块的通过逻辑，再对照下方小图理解解码伪影、背面姿态、缺失面部线索、群舞、镜面反射与场景突变为何被剔除。建议注意绿色验证框与红色过滤框在任务难度上的分工，以及箭头上方标注的分数阈值与保留逻辑的对应关系。

[![原论文 Figure 2：Overview of the Progressive Expert-Based Data Collection Pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/27a02daa94ab/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/27a02daa94ab/figure-2.png)

*论文图 2：渐进式专家数据收集流程：六个阶段依次剔除低质与非单人非稳定片段（原论文 Figure 2）。*

像素顶部依次为创作者挖掘、视觉质量验证、参考清晰度验证、舞蹈内容验证、单人筛选与场景稳定筛选，下方配有示例小图并标注解码伪影、低画质、视觉杂乱、背面姿态、缺失面部线索、低可见度、摆拍、说话、静止、群舞、镜面反射、跟跳模仿以及场景突变与剧烈相机运动。各阶段箭头上方标有分数阈值，示例小图用虚线框标出问题区域，直观展示反向剔除的依据。

原文报告视觉质量验证保留 96.76% ，参考清晰度验证保留 81.45% ，舞蹈验证保留 89.24% 。单人筛选三项分别保留 80.35% 、97.02% 与 95.57% ，合计 74.45% 。场景稳定两项分别保留 93.95% 与 97.55% ，合计 91.65% 。视觉质量用 VBench 评估，简单验证用 Qwen3-VL-2B ，复杂场景用 Qwen3-VL-8B ，最终形成约 300,000 条、超过 400 小时的 CIPE-Dance ，另留 100 条独立片段作评测。

### 五维编舞标注与长尾舞种分布刻画了怎样的数据面貌

为适配舞蹈生成，论文采用编舞感知文本标注，每条视频由 Qwen3-VL-8B 从 5 个互补维度描述。身体动力学刻画具体部位如何运动，如摆臂、挥手与胯部隔离。编舞内容概括舞种与语汇，如 popping、hip-hop、爵士放克以及 tutting 与 waving 。表现力描述情绪意图，相机呈现描述景别与运镜，整体外观概括服饰与环境，五者共同提供舞蹈语义监督。

下图左侧为同一舞者的 5 维标注示例，中部为 400 条随机抽样的舞种分布饼图，右侧为标题词汇云，可先对比五色标签的文本指向，再核对饼图扇区占比与词汇云高频词是否相互印证。建议重点看身体动力学与编舞内容在动作细节上的互补，以及饼图长尾与词汇云多样性是否指向一致的分布特征。

[![原论文 Figure 3：Dataset analysis. (Left) Display of typical annotations; (Middle) Dance genre distribution from a…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/27a02daa94ab/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/27a02daa94ab/figure-3.png)

*论文图 3：CIPE-Dance 标注与分布：五维编舞描述示例、舞种饼图与标题词汇云（原论文 Figure 3）。*

像素左侧为牛仔裙舞者照片并引出 5 个彩色气泡，分别对应身体动力学、编舞内容、表现力、相机呈现与整体外观，气泡内为简短英文示例。中部饼图最大三块分别约为 13.6% 、11.9% 与 10.2% ，其余扇区长尾延伸并覆盖 30 余种舞种。右侧词汇云中 dance、choreography、hiphop、practice、studio、kpop 与 freestyle 字号明显更大，各块占比相加约为 100% ，未见印刷配平问题。

除规模外，数据集覆盖工作室、舞台、街头与居家环境，兼顾专业舞台与日常自拍，动作从律动型小位移到跳跃与快速肢体变化，相机包含固定、手持与轻微平移但经稳定性过滤。这种以单人稳定片段为主的设计提供较干净监督，有利于外观保真与动作一致性，但也意味着群舞、强运镜与突变场景已被系统性剔除，相关泛化能力原文未验证。

### 三阶段课程与按时间步分工的制导如何学会用音乐

主干沿用文本图像转视频基础模型 WAN2.2-TI2V-5B，共 30 个扩散变换器模块，每个模块包含自注意力、文本交叉注意力和前馈网络，并额外增加一路音乐交叉注意力。时空变分自编码器沿时间、高度与宽度方向压缩潜表示，相同输出分辨率下计算量约为此前配置的 1/4。训练遵循流匹配范式，由数据潜表示与纯噪声经线性传输路径插值得到中间状态并回归速度场，时间步服从零到一均匀分布，优化目标为预测速度与真实速度的平方误差。

#### 结构分工与深度加权

结构分工源于互补假设：文本承载低频语义，负责风格、编舞意图与整体布局；音乐承载高频时间动态，负责节奏、速度与能量起伏。浅层侧重捕捉低频全局结构，深层逐步细化高频细节，若在所有层同等注入两种模态，容易形成表征竞争。为此采用随深度渐强的音频残差缩放，权重为层序号占比的幂次，指数取 1.5 ，浅层文本主导以建立动作布局，深层音乐权重增大以细化节奏对齐与局部动作细节，残差形式记为 \(x_{\ell}+(\ell/L)^{\gamma}r\)。

#### 课程训练与分时制导

训练分 3 个阶段。第一阶段仅做文本驱动以适配舞蹈描述，音乐分支冻结，目标是先稳定舞蹈域的文本语义，再引入其他模态。第二阶段引入音乐分支并联合训练文本驱动与图文音乐联合驱动，在文本引导下学习音乐理解，新分支残差投影零初始化并对新参数线性预热学习率，同时保留文本目标以缓解预训练能力突降。第三阶段联合训练 3 种任务，允许无文本时仅由音乐生成，全部参数更新，逐步减少对文本依赖并强化音乐与舞蹈的内在关联。音频编码器采用 MERT，文本编码器采用 umT5-XXL，三阶段步数分别为 5,000 步、5,000 步与 10,000 步，批大小为 32 ，优化器为 AdamW ，学习率为 \(1\times10^{-5}\)。

推理采用模态分工的无分类器制导。流匹配早期时间步建模粗粒度全局结构，后期细化高频细节，因此文本制导早期强后期衰，由 5 降至 1 ，音乐制导由 4 降至 2 ，文本衰减更快使相对重心从文本主导转向音乐细化。联合生成时两项增量叠加，长视频则沿用滑动窗口，以当前片段最后一帧作为下一窗口起始帧迭代外推，实现长序列合成。

训练在 32 张 NVIDIA H20 上约 70 小时，每卡约 80 GB 显存，训练为 77 帧、5 秒、16 FPS、704 × 1280 视频并以 40 步采样。推理单卡约 40 GB ，生成 5 秒视频时文本驱动与音乐驱动约 4.5 分钟，联合驱动约 7.2 分钟。原文明确尚不支持实时生成，实时场景需额外蒸馏或加速，当前结果不直接迁移到低延迟应用。

### CIPE-Dance 主结果显示联合驱动带来更稳的整体一致性

评测在 CIPE-Dance 的 100 条独立片段上进行，覆盖视频质量、动作质量与对齐三方面。视频质量取 VBench 的成像质量、美学质量、主体一致性、背景一致性、运动平滑度与时间闪烁，均越高越好。动作质量先用 ViTPose 提取二维关键点，再算动力学与几何两类特征的保真度与多样性，保真度越低越好，多样性越高越好。对齐用节拍对齐分数与整体一致性，均越高越好。基线包含音乐驱动的 Hallo2、WAN-S2V、Echomimic-V3 与文本驱动的 CogVideoX1.5-5B、HunyuanVideo、WAN2.2-TI2V-5B 。

下表精简展示主要可运行策略在成像质量、美学质量、主体一致性、运动平滑度、节拍对齐与整体一致性上的得分，保留音乐驱动与文本驱动的最强基线以及 3 种 OmniDance 模式，便于对照单模态收益与联合增益。完整表的背景一致性、时间闪烁、保真度与多样性分量在表后另行说明。

| Method | IQ↑ | AQ↑ | Video Quality SC↑ | MS↑ | Alignment BAS↑ | Alignment OC↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Hallo2 [9] [ICLR’25] | 64.09 | 52.37 | 90.77 | 97.05 | 0.244 | 11.85 |
| WAN-S2V [12] [Tongyi’25] | 65.33 | 55.81 | 89.97 | 97.34 | 0.283 | 12.10 |
| OmniDance (MI2V) | 65.61 | 54.96 | 92.63 | 98.09 | 0.293 | 12.40 |
| WAN2.2-TI2V-5B [35] [Tongyi’25] | 64.66 | 55.02 | 90.10 | 98.08 | 0.252 | 12.11 |
| OmniDance (TI2V) | 67.74 | 55.17 | 90.16 | 99.24 | 0.259 | 12.53 |
| OmniDance (MTI2V) | 67.77 | 55.76 | 94.34 | 99.22 | 0.287 | 13.08 |

在本精简表所展示行中，联合驱动在成像质量 67.77 、主体一致性 94.34 与整体一致性 13.08 上领先，音乐驱动在节拍对齐 0.293 上最高，文本驱动在运动平滑度 99.24 上最高。音乐驱动的美学质量 54.96 低于 WAN-S2V 的 55.81 ，未能胜出。原文完整 Table 1（本精简表未列出）的保真度与多样性显示，联合驱动几何保真度 1.56 与几何多样性 6.41 较强，但动力学保真度与多样性并非每列最优，联合驱动以节拍 0.287 接近真值 0.288 ，体现更好的总体权衡而非全面高于。

下图左右分别给出文本驱动与音乐驱动的逐帧对比，可先看顶部的文本描述与音乐描述，再自上而下对比各行在手部变化、表情保持与身份稳定上的差异。左侧为同一男舞者的文本条件结果，右侧为同一女舞者的音乐条件结果，每行多帧并排，重点观察 OmniDance 两行与其他行的区别，以及联合驱动相对单模态的变化。

[![原论文 Figure 5：Comparison with SOTAs on Text-Image-to-Video (TI2V, left) and MusicImage-to-Video (MI2V, right)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/27a02daa94ab/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/27a02daa94ab/figure-5.png)

*论文图 5：文本驱动与音乐驱动的逐帧对比：OmniDance 与多个基线在同一条件下的动作与保真差异（原论文 Figure 5）。*

像素左侧五行为同一男舞者的文本驱动结果，右侧五行为同一女舞者的音乐驱动结果，每行 9 帧并排。OmniDance 文本驱动行手部姿态变化更丰富且微笑保持较自然，音乐驱动行随鼓点密度增加呈现强度渐强的手臂与身体过渡。相比之下 Hallo2 偏模糊，Echomimic-V3 动作偏简化，WAN-S2V 存在面部漂移。联合驱动行在两侧均进一步丰富节奏结构与语义细节，但原文未提供人工听测与方差，自动指标与目视尚不能等同听感。

### 去掉深度分工与课程锚定后哪部分对齐损失最大

结构消融在联合驱动上报告美学质量、主体一致性、运动平滑度、节拍对齐与整体一致性。去掉深度感知缩放后运动平滑度由 99.22 降至 93.74 ，节拍对齐由 0.287 降至 0.257 ，整体一致性由 13.08 降至 12.53 。反向调度将强音乐权重放在浅层，节拍对齐进一步降至 0.234 ，主体一致性降至 89.89 ，支持音乐应在深层渐强的假设，方向颠倒后损失更大。

音乐表示消融以 Wav2Vec2.0 替换 MERT ，外观反而提升至美学质量 56.10 与主体一致性 95.72 ，但节拍对齐由 0.287 降至 0.241 ，整体一致性由 13.08 降至 12.78 。这说明语音自监督表示有助于外观，但音乐专用表示对节奏细化更有效，收益与代价需按任务目标权衡，原文未消融缩放指数与其他音频编码器组合，归因仍不完整。

策略消融显示去掉第一阶段文本热身后美学质量由 55.76 降至 52.92 ，运动平滑度由 99.22 降至 94.88 ，节拍对齐由 0.287 降至 0.239 ，整体一致性由 13.08 降至 11.72 ，说明舞蹈域语义锚定不可或缺。跳过第二阶段锚定直接引入音乐时节拍对齐达 0.293 且主体一致性 94.61 尚可，但美学质量降至 51.38 ，整体一致性降至 12.71 ，呈现偏向同步而牺牲外观的一幕。

去掉按模态分工的制导并改用统一权重由 5 衰减至 3 后，运动平滑度由 99.22 降至 96.84 ，节拍对齐由 0.287 降至 0.279 ，整体一致性反而由 13.08 升至 13.22 。这表明分工制导改善节奏细化但轻微让渡文本一致性，总体仍是更好权衡。缺失的消融包括长窗口外推稳定性、采样步数、不同分辨率与方差区间，失效案例也未系统披露，负结果覆盖有限。

### 结论成立的前提、代价与复现核对清单

结论成立依赖单人稳定短片段假设。数据流程已剔除群舞、跟跳模仿、镜面反射、场景突变与剧烈运镜，评测仅用 100 条独立片段且无人工听测与置信区间，指标为自动视频质量分、基于关键点的保真度多样性以及节拍与整体一致性代理分。跨舞种长尾分布、强运镜、长时编舞与多人交互的泛化能力原文未验证，节拍接近真值不等同艺术表现力，这是理解结果时的重要边界。

方法假设文本擅长低频语义而音乐擅长高频动态，且流匹配早期建模全局结构、后期细化细节，这一频率对应是结构与引导设计的直觉基础。训练采用由易到难的三阶段课程，先做纯文本适配稳定舞蹈语义，再引入音乐分支实现图文联合，最后解耦为三任务联合以支持无文本生成。训练批量大小为 32 个样本，学习率为 \(1\times10^{-5}\) 并配合解耦权重衰减优化器，分阶段各训练数千步。长视频依赖滑动窗口以末帧续接实现连续合成，误差累积与身份漂移未量化。原文披露在 32 张加速卡上训练约 70 小时，单条 5 秒视频需数分钟生成并占用约 40 GB 显存，明确尚不支持实时生成。

论文正文给出项目地址，第三方存档当前可访问，仅证明该链接被提及且可访问，不证明作者官方长期维护。训练数据为自建 CIPE-Dance，规模约 300,000 条与超过 400 小时，划分仅说明留 100 条评测，下载方式与标注脚本细节原文未充分披露。主干含 30 个变换器模块，音乐与文本分别由专用编码器处理，超参、优化器与硬件已披露较完整，但随机种子、数据切分名单与评估代码版本原文未披露，复现需以原文配置为准。

从结果看，联合驱动在主体一致性、背景一致性与整体一致性上表现更强，音乐驱动在节拍同步上接近真值，文本驱动在图像质量与动作平滑上占优。实际选型应结合条件是否完备、算力是否充足与场景是否稳定综合判断，不宜单看平均分，还应观察同一参考图像下鼓点加强处的动作变化与身份保持情况，长时与强运镜场景需谨慎外推。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频侧为 77 帧、5 秒、16 FPS 、704 × 1,280 分辨率，时空 VAE 压缩比为 (4, 16, 16) ，采样 40 步，音频采样率、码率与各模块特征维度原文未披露
- **训练与评测数据**：自建 CIPE-Dance 约 300,000 条、超过 400 小时，源自约 500 位创作者 2018 年后公开视频，按 16 FPS 切分为 5 秒片段，另留 100 条独立片段作评测，舞种覆盖 30 余种
- **算力与训练耗时**：训练使用 32 张 NVIDIA H20 ，约 70 小时，每卡约 80 GB 显存，推理单卡约 40 GB ，生成 5 秒视频文本或音乐驱动约 4.5 分钟，联合驱动约 7.2 分钟
- **核心超参数与配置**：优化器为 AdamW ，学习率 1 × 10-5 ，批大小 32 ，三阶段步数为 5,000 步、5,000 步与 10,000 步，主干含 30 个模块，深度缩放指数为 1.5 ，文本编码器为 umT5-XXL ，音乐编码器为 MERT
- **推理速度与部署开销**：单卡约 40 GB 显存，5 秒视频文本与音乐驱动约 4.5 分钟，联合驱动约 7.2 分钟，滑动窗口续接长序列，原文明确尚不支持实时生成
- **开源产物与协议状态**：论文正文给出项目地址，第三方存档当前可访问，仅证明该链接被提及且可访问，不证明作者官方长期维护，权重、数据下载与运行脚本的公开状态原文未披露
- **附录与补充材料要点**：原文未披露附录关键证明，补充消融、许可限制与失效案例的系统总结原文未提供，消融细节见正文表格讨论

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 7.3/10 | 技术严谨 6.5/10 | 实验充分 5.9/10 | 清晰度 7.0/10 | 影响力 5.6/10 | 开源 0.0/10 | 可复现 6.9/10 | 工程/实践 5.2/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-6108`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/spotlight/6108) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf)
- Track：Spotlight

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：每层新增音乐交叉注意力并以(l/L)^1.5深度缩放解耦文本全局语义与音乐节拍动态，公式与三阶段课程完整自洽。

- 核心优势：在MI2V/TI2V/MTI2V上对比Hallo2等强基线并给出架构与训练策略直接消融，节拍对齐达0.293接近真值0.288。

- 主要短板：全部质量与对齐结论仅基于VBench等代理指标，未提供任何人工MOS/CMOS/ABX听测人数与置信区间，主客观一致性未知。

- 主要短板：仅在CIPE-Dance自留100片段内部测试且无统计显著性与跨数据集验证，部分消融反超全模型且FIDk差于Hallo2暴露权衡未解决。

- 主要短板：项目页虽HTTP200可访问但账本明确未确认代码权重数据集已开放，正文未说明权重获取下载许可与演示，无法核对开放产物。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
