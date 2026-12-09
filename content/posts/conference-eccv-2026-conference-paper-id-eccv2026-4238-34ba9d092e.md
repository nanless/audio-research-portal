---
title: "OmniDance: Multimodal Driven Dance Video Generation with Large-scale Internet Data"
date: 2026-11-29
draft: false
description: "针对已有方法难以同时保证舞蹈表现力与视觉保真的问题，OmniDance 以深度渐进特化结构加三阶段课程与分时引导实现 TI2V 、 MI2V 与 MTI2V 统一生成，在 CIPE-Dance 上 MTI2V 的 SC 达 94.34 且 BAS 达 0.287 接近真值 0.288 ，代价是 MTI2V 推理约需 7.2 分钟且暂不支持实时生成。"
tags: ["数据集", "课程学习", "多模态学习", "音频驱动视频生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "音乐与文本共同驱动的高保真舞蹈视频生成"
paper_digest_original_title: "OmniDance: Multimodal Driven Dance Video Generation with Large-scale Internet Data"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4238"
paper_digest_workbench_source_sha256: "120dd8cec8fc23141512dc785ac857eec97c86425d7d3ea40ca754493911c1a9"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/4238"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频驱动视频生成"
paper_digest_score: 6.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对已有方法难以同时保证舞蹈表现力与视觉保真的问题，OmniDance 以深度渐进特化结构加三阶段课程与分时引导实现 TI2V 、 MI2V 与 MTI2V 统一生成，在 CIPE-Dance 上 MTI2V 的 SC 达 94.34 且 BAS 达 0.287 接近真值 0.288 ，代价是 MTI2V 推理约需 7.2 分钟且暂不支持实时生成。"
paper_digest_reader_sections: [{"heading":"单张参考图生成舞蹈视频为何必须兼顾语义与节奏","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三层协同设计的总体思路与统一生成目标","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"渐进式专家筛选流程与编舞感知标注的构建细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"由易到难课程安排与按时刻分配引导权重的执行过程","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"CIPE-Dance 上三类任务的量化对比与定性协同效应","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界未验证条件与复现选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Renmin University of China, Beijing, China"],"name":"Kaixing Yang"},{"affiliations":["AMAP, Alibaba Group, Beijing, China"],"name":"Jiashu Zhu"},{"affiliations":["Malou Tech Inc, Plano, Texas, USA"],"name":"Xulong Tang"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Ziqiao Peng"},{"affiliations":["Wuhan University, Wuhan, China"],"name":"Xiangyue Zhang"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Chubin Chen"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Puwei Wang"},{"affiliations":["AMAP, Alibaba Group, Beijing, China"],"name":"Jiahong Wu"},{"affiliations":["AMAP, Alibaba Group, Beijing, China"],"name":"Xiangxiang Chu"},{"affiliations":["Tsinghua University, Beijing, China"],"name":"Hongyan Liu"},{"affiliations":["Renmin University of China, Beijing, China"],"name":"Jun He"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"a03a84d8e6f9a6cf613ec489392decaed8bf5caaa031bc0444b171f61efa853f","url":"/audio-research-portal/client/papers/2026-11-29/conference-34ba9d092e42b809e9b3ce03/citation.bib"},"citation.json":{"sha256":"e9428d5641819c145672ae0b6c1bbc88cf73181ff14fb20b0f526c43eab04d7f","url":"/audio-research-portal/client/papers/2026-11-29/conference-34ba9d092e42b809e9b3ce03/citation.json"},"citation.ris":{"sha256":"cee21362f9af5f25c42fee11613b2fed16dc3ea2d2f20f9a3542480f173aecc6","url":"/audio-research-portal/client/papers/2026-11-29/conference-34ba9d092e42b809e9b3ce03/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f3f03222854121ff94d10bc68f2d3a4383966d4e8cd2074f95c8dd6fd20f52d5","url":"/audio-research-portal/client/papers/2026-11-29/conference-34ba9d092e42b809e9b3ce03/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-4238"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/4238"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "eebe8cebfbda194e64f2189f2604c065510b0bf283b34ada560398168eff7e6f"
paper_digest_api_reader_plan_sha256: "c47c48d27c990c285103efaefe3050a56d48a1c244ee2a5ac5849b3d08d9b192"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e5db4cd42111cba0af1df569aa4dfaa4aeae59f2f725272e49190aa280c9e551"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "de3a312513cba128e8d942fc9a53f8c1c1952928b63c26988de872b3dd4e03ec"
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

# 📄 音乐与文本共同驱动的高保真舞蹈视频生成

> 英文题目：*OmniDance: Multimodal Driven Dance Video Generation with Large-scale Internet Data*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4238`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4238) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video)
- **研究方法**：[课程学习](/audio-research-portal/papers/?concept=method.curriculum)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.2/10** | 创新 7.5/10 | 技术严谨 6.7/10 | 实验充分 6.2/10 | 清晰度 5.4/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.9/10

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

**问题与瓶颈：** 舞蹈视频生成要求以参考图像为起点，在文本语义意图与音乐节奏结构共同约束下合成 5 秒左右全身舞蹈视频，输出须同时保持身份一致与视觉保真。既有路线分为 2D 关键点先预测再驱动、3D SMPL 参数先估计再渲染，以及未有效利用视频生成基础模型的端到端扩散管线三类，前两类受肢体遮挡与 3D 监督稀缺限制，第三类在野外场景出现动作表达力不足与外观退化。论文将根因归为两点，一是缺少面向舞蹈视频生成的大规模高质量数据集与采集管线，二是缺少把音乐作为互补条件注入无音频监督的文本到图像到视频基础模型的框架级方案。

**核心思路与方法架构：** 与最接近基线 WAN2.2-TI2V-5B 相比，OmniDance 保留 30 个 DiT 块中的自注意力与文本交叉注意力，实质增量是在每个块中新增一路音乐交叉注意力并以深度感知系数 \((\ell / L)^{\gamma}\) 调制音频残差，其中 \(\gamma = 1.5\)，浅层偏重文本建立语义布局，深层渐强音乐以精修节奏化动态。沿单条样本看，77 帧 16 FPS 704 × 1280 视频经时空 VAE 以 (4, 16, 16) 压缩为潜变量，文本经 umT5-XXL 编码，音乐经 MERT 编码，两路条件在课程学习的三个阶段中先后接入，推理时以随时间变化的分类器无关引导在早期偏重文本、后期偏重音乐，并以滑动窗口复用上一片段末帧作为下一窗口起始帧实现长序列拼接。

**关键实验与核心代价：** 在 CIPE-Dance 随机抽取且与训练集无重叠的 100 个片段测试集上，OmniDance (TI2V) 的成像质量 IQ 为 67.74，高于 WAN2.2-TI2V-5B 的 64.66，运动平滑度 MS 为 99.24，高于该基线的 98.08，节拍对齐分数 BAS 为 0.259，高于该基线的 0.252。同一测试条件下 OmniDance (MI2V) 的 BAS 为 0.293，高于 WAN-S2V 的 0.283 与 Hallo2 的 0.244，主体一致性 SC 为 92.63，高于同组三个基线。OmniDance (MTI2V) 的 SC 为 94.34，BC 为 94.54，OC 为 13.08，BAS 为 0.287，接近真实值的 0.288。评测全部采用 VBench 客观指标、基于 ViTPose 关键点的运动特征指标与 BAS / OC，未提供人工 MOS 听测或目测，神经代理指标如 UTMOS / DNSMOS / NISQA 亦未使用。主导收益的消融显示去掉深度调制后 MS 从 99.22 回落至 93.74，BAS 从 0.287 回落至 0.257。代价是完整训练约需 32 张 NVIDIA H20 耗时约 70 小时，单张 H20 推理 5 秒视频约需 4.5 分钟，MTI2V 约需 7.2 分钟，显存约 40GB，不支持实时生成。

**适用边界与深读导览：** 结论成立前提是单人、场景稳定、参考人脸可见的短片段舞蹈视频，覆盖 30 余种舞种与影棚、舞台、街头、居家环境，未覆盖多人共舞、镜面反射、跟跳模仿与剧烈运镜等已过滤情形。项目页 <https://github.com/AMAP-ML/OmniDance> 可对照示例现象与基线，不宜据此推断听感优劣。欲深究流匹配目标、深度调制公式与课程目标切换，可查阅下方方法概述和架构与实验结果中的消融对照。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/AMAP-ML/OmniDance> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单张参考图生成舞蹈视频为何必须兼顾语义与节奏

舞蹈视频生成的输入为一张人物参考图像，可选配一段描述动作风格与编舞意图的文本，以及一段提供节奏与能量变化的音乐，输出为一段连续舞蹈视频，要求在保持人物身份与视觉保真的同时产生富有表现力且与音乐合拍的全身运动。本文统一 3 种条件组合，分别为仅音乐驱动的 MI2V 、仅文本驱动的 TI2V ，以及音乐与文本联合驱动的 MTI2V ，三者共享同一套身份保持与场景稳定的基本要求，区别在于语义约束来自文本还是节奏约束来自音乐，或两者兼备。

已有路线各有明确短板。姿态驱动的图像动画依赖二维关键点序列，容易在肢体遮挡与大位移跳跃中丢失结构。说话头生成聚焦面部与唇形同步，没有建立音频与全身运动的对应，难以表达舞蹈美学。音乐驱动的三维舞蹈多在小规模动作捕捉数据上训练，代表性公开集合仅约 8 小时体量，限制了动作多样性与野外泛化。早期音乐驱动视频或先由音乐预测二维关键点再做动画，或先估计人体参数再渲染，或采用端到端扩散但未利用视频生成基础模型，因而在野外场景中动作单调或画质受损。

为了建立 3 种任务的直观印象，下方原图以统一版式并列展示 MTI2V 、 TI2V 与 MI2V 示例。每组左侧附一张小尺寸参考图，右侧给出同一视频中的连续 4 帧，人物服装与背景在帧间保持稳定，姿态与手臂位置呈现连续变化。阅读时可先确认左侧参考身份，再沿时间观察动作幅度与表情变化，进而体会文本提供的风格约束与音乐提供的节奏细化各自的作用，为后文理解方法分工做准备。

[![原论文 Figure 1：Given a reference image, OmniDance supports multimodal driven dance video generation, including…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/74e12c4836c7/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/74e12c4836c7/figure-1.png)

*论文图 1：三种条件组合的生成示例并列展示身份保持与动作变化（原论文 Figure 1）。*

图中 (a) 对应 MTI2V ，(b) 对应 TI2V ，(c) 对应 MI2V ，每列上下各展示一位舞者。上排人物分别身着浅色宽松上衣、红色背心与浅色长裙，下排人物分别身着深色外套、白色连衣裙与黑色长裙。每组 4 帧中面容、发型与服装纹理基本不变，身体朝向与手臂摆动逐步演进，门框与墙面等背景元素未出现明显漂移，体现身份保持与视觉保真。动作变化幅度与连贯性则暗示文本描述的风格约束与音乐驱动的节奏细化共同起作用，这正是后文三层设计需要协同解决的核心矛盾。

### 三层协同设计的总体思路与统一生成目标

总体方案以 WAN2.2-TI2V-5B 为主干，该主干包含 30 个 DiT 模块，每个模块原本由自注意力、文本交叉注意力与前馈网络构成。OmniDance 在每个模块中新增一路音乐交叉注意力分支，由 MERT 音乐编码器提供音乐特征，由 umT5-XXL 文本编码器提供文本特征，图像与视频经时空 VAE 编解码，压缩因子在时间、高与宽三维分别为 4 、 16 与 16 。训练采用流匹配范式，学习由噪声指向数据的速度场，训练片段为 77 帧 5 秒 16 FPS 视频，分辨率为 704 × 1,280 ，采样步数为 40 步。

下方原图从左到右展示完整数据流，左侧为图像经 3D VAE 编码加噪的通路，下方为文本与音乐分别编码的通路，中部为重复 L 次的模块堆叠，右侧为 3D VAE 解码输出多帧的过程。右上小图示意三阶段课程中任务占比变化，右下曲线示意引导权重随时间变化。阅读时可沿主箭头追踪 3 路条件在何处汇合，并注意音乐分支的深度加权符号与冻结标识的含义，为理解渐进特化与课程安排做准备。

[![原论文 Figure 4：Overview of OmniDance: music–text progressive specialization model architecture, curriculum…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/74e12c4836c7/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/74e12c4836c7/figure-4.png)

*论文图 4：三路编码汇入重复模块并配合课程与分时引导的总体结构（原论文 Figure 4）。*

图中左侧图像分支带有冻结符号的 3D VAE 编码器，音乐分支经 MERT 音乐编码器，文本分支经 umT5-XXL 文本编码器，三者汇入中部虚线框。框内自左向右并列自注意力、文本交叉注意力、音乐交叉注意力与前馈网络，音乐分支下方标注随层数增长的加权因子，火焰图标表示可训练，雪花图标表示冻结。右上堆叠条形显示第一阶段仅含 TI2V ，第二阶段加入 MTI2V ，第三阶段再加入 MI2V 。右下两条曲线显示文本引导权重下降更快，音乐引导权重相对保持，形成由文本主导转向音乐细化的趋势，右侧 3 帧示例人物动作幅度逐步加大。

以 1 秒输入为例，16 FPS 对应 16 帧，经时间 4 倍压缩后潜在时间步约为 4 个，空间 2 维各压缩 16 倍后分辨率显著降低，具体潜在通道数原文未披露。文本特征在浅层主导建立整体布局与编舞结构，音乐残差按层数比例的 1.5 次方逐步放大，在深层细化节奏与能量变化。MERT 输出维度、文本序列长度与注意力头数等细节原文未披露，此处仅追踪帧率压缩与 3 路汇合顺序，不虚构张量宽度，冻结与更新边界留待训练小节交代。

统一模型的便利在于推理时无需训练或维护多个专用生成器，同一套权重通过切换条件组合即可输出 3 种任务，文本缺失时退化为纯音乐驱动，音乐缺失时退化为纯文本驱动。这种设计保留原始 TI2V 的可控性与视觉保真，同时通过课程与分时引导逐步注入音乐理解，避免新分支对预训练主干造成剧烈冲击，相关阶段划分与权重调度将在后文展开。

### 渐进式专家筛选流程与编舞感知标注的构建细节

数据起点为约 500 位舞蹈创作者的 2018 年后公开视频，每位创作者拥有超过 50,000 名关注者，以此作为内容质量的粗略代理。原始视频切分为 5 秒 16 FPS 片段，共得到 630,000 个片段，依次经过 6 个阶段。简单正例由轻量核验专家 Qwen3-VL-2B 直接判定，复杂失败模式由较重过滤专家 Qwen3-VL-8B 逆向剔除，最终保留约 300,000 个片段，时长超过 400 小时，覆盖 30 余种舞种、多种真实环境与多样表演者。

#### 筛选阶段与阈值记录

视觉质量环节原文文字写为图像质量 IQ 高于 60.00 分且美学质量 AQ 高于 50.00 分，保留 96.76% 。参考清晰度环节以首帧为参考图，剔除低可见度、背对姿态与缺失面部线索，保留 81.45% 。舞蹈内容核验剔除说话、摆拍与静态动作，保留 89.24% 。单人筛选针对多人共舞、跟跳模仿与镜面反射 3 类反例，分别保留 80.35% 、 97.02% 与 95.57% ，总体保留 74.45% 。场景稳定筛选针对场景或主体突变与剧烈相机运动，分别保留 93.95% 与 97.55% ，总体保留 91.65% 。同一视觉质量环节在原图中所印阈值框为顶部 IQ>50% 与底部 & AQ>60% ，与正文的 60.00 分与 50.00 分互换，直接矛盾，原文未解释，实际采用哪组值无法断定，此处同时记录两种说法。

下方原图按从左到右展示 6 个阶段的色块与箭头，上方阈值框与下方示例失败模式一一对应，绿色表示质量与清晰度核验，粉色表示单人与场景过滤。阅读时可先看阈值框中的分数要求，再对照下方红框标注的反例图像，理解正例直接判定与反例逆向剔除如何分工，并特别留意第一处阈值框的印刷数字，为后段核对阈值矛盾留存依据。

[![原论文 Figure 2：Overview of the Progressive Expert-Based Data Collection Pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/74e12c4836c7/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/74e12c4836c7/figure-2.png)

*论文图 2：六阶段渐进筛选流程与每阶段典型反例的对应关系（原论文 Figure 2）。*

图中第一框为热门创作者挖掘并附创作者主页缩略图，第二框视觉质量核验下方列出解码伪影、低视觉保真与视觉杂乱，第三框参考清晰度核验下方列出背对姿态、缺失面部线索与低可见度，第四框舞蹈内容核验下方列出摆拍、说话与静态动作，第五框单人筛选下方列出多人共舞、镜面反射与跟跳模仿，第六框场景稳定筛选下方列出场景或主体突变与剧烈相机运动。阈值框中第一处印为 IQ>50% 与 & AQ>60% ，后继多处印为 Score > 50% ，与正文文字的 IQ 高于 60.00 分、AQ 高于 50.00 分不一致，构成源图印刷出入，不自行配平，实际筛选标准以哪组为准原文未说明。

#### 编舞感知标注与抽样构成

每段视频由 Qwen3-VL-8B 从 5 个互补维度标注，分别为身体动力学、编舞内容、表现力、相机呈现与整体外观，涵盖具体动作部位、舞种词汇、情绪意图、景别运镜与服饰环境。舞种分布取自 400 条随机样本，呈自然长尾，环境覆盖工作室、舞台、街头与居家，动作复杂度从律动型到跳跃与快速肢体衔接不等，相机以静态、手持与轻微平移为主。评测从训练集外随机抽取 100 个片段组成测试集，标注示例与词云仅用于展示内容偏好，不作为性能证据。

### 由易到难课程安排与按时刻分配引导权重的执行过程

训练分 3 个由易到难的阶段。第一阶段仅训练 TI2V ，适配舞蹈领域文本描述，音乐分支保持冻结，优化文本相关参数，稳定语义对应后再引入新模态。第二阶段联合训练 TI2V 与 MTI2V ，在文本引导下学习音乐理解，音乐残差投影零初始化并对新参数线性预热学习率，以减小对预训练主干的冲击。第三阶段联合训练 TI2V 、 MTI2V 与 MI2V ，鼓励无文本时仅凭音乐生成，减少对文本的依赖，全部参数参与优化。

模型结构上每层 l 的音乐残差按 (l / L) 的 1.5 次方缩放，L 为 30 。浅层文本条件主导，建立整体动作布局与编舞结构，深层音乐贡献渐强，细化节奏对齐与局部动作细节。直接在全部层同等注入两种模态容易引发表示竞争，渐进特化旨在解耦低频语义与高频时序，使文本负责全局，音乐负责细化，替换编码器或反转加权方向的消融均导致同步性下降，具体归因留待结果小节。

推理采用按时刻分配权重的引导策略。流匹配早期时刻偏重粗粒度低频结构，后期细化高频细节，文本引导权重随时间从 5 降至 1 ，音乐引导权重从 4 降至 2 ，文本衰减更快，相对重心由文本主导转向音乐细化。MTI2V 采用双增量形式，分别叠加文本相对无条件与音乐相对文本条件的速度场差值。长序列采用滑动窗口，将当前片段最后一帧作为下一窗口起始帧，迭代拼接以合成更长舞蹈，原文未披露窗口重叠帧数与误差累积控制细节。

实现基于 PyTorch ，主干为 WAN2.2-TI2V-5B ，文本编码器为 umT5-XXL ，音乐编码器为 MERT ，三阶段步数分别为 5,000 步、5,000 步与 10,000 步，批大小为 32 ，学习率为 0.00001 ，优化器为 AdamW 。训练使用 32 张 NVIDIA H20 ，耗时约 70 小时，单卡显存占用约 80 GB 。推理在单张 NVIDIA H20 上生成 5 秒视频约需 4.5 分钟（TI2V 与 MI2V）与约 7.2 分钟（MTI2V），显存占用约 40 GB ，暂不支持实时生成。

参数冻结边界清晰，编码器侧始终冻结以保留预训练表征，主干侧在第一阶段适配舞蹈语义，第二阶段引入音乐分支并预热，第三阶段全量微调以解耦模态依赖。梯度仅流经 DiT 自注意力、文本交叉注意力、音乐交叉注意力与前馈网络，VAE 编解码不参与更新，长序列滑动窗口在推理时复用像素帧而非潜在状态，原文未披露重叠误差处理，复现时需按所给步数与权重调度严格执行。

### CIPE-Dance 上三类任务的量化对比与定性协同效应

评测在 CIPE-Dance 上进行，测试集为从训练集外随机抽取的 100 个片段。视频质量取 VBench 中的成像质量 IQ 、美学质量 AQ 、主体一致性 SC 、背景一致性 BC 、运动平滑 MS 与时间闪烁 TF ，方向均为越高越好。运动质量先由 ViTPose 提取二维关键点序列，再计算动力学特征与几何特征的保真度 FIDk 、 FIDg 与多样性 DIVk 、 DIVg ，FID 越低越好，DIV 越高越好。对齐方面以 BAS 衡量音乐与动作同步，以 OC 衡量文本与视频一致，MI2V 文本简化为一人在跳舞，TI2V 的 BAS 亦可反映节奏性。全部为客观代理指标，未含人工主观评分，未报告方差与置信区间。

#### 分组阅读与主表数字

下表为原文主结果表的完整呈现，按 MI2V 、 TI2V 与 MTI2V 分组列出真值与各基线。MI2V 基线含改编自说话头的 Hallo2 、通用人体动作系统 WAN-S2V 与 Echomimic-V3 ，TI2V 基线含 CogVideoX1.5-5B 、 HunyuanVideo 与 WAN2.2-TI2V-5B 。阅读时先看任务分组与每列箭头方向，再横向比较同组内视频质量、运动质量与对齐 3 组列，注意真值行部分运动保真度为空，MTI2V 仅有一行，不宜直接跨组比较绝对值。

| Task | Method | IQ↑ | AQ↑ | Video Quality SC↑ | Video Quality BC↑ | MS↑ | TF↑ | FIDk↓ | Motion Quality FIDg↓ | Motion Quality DIVk↑ | DIVg↑ | Alignment BAS↑ | Alignment OC↑ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| – | Ground Truth | 67.11 | 54.16 | 91.51 | 93.62 | 97.23 | 95.36 | – | – | 8.24 | 4.71 | 0.288 | 12.86 |
|  | Hallo2 [9] [ICLR’25] | 64.09 | 52.37 | 90.77 | 92.94 | 97.05 | 95.72 | 16.49 | 1.81 | 10.30 | 5.45 | 0.244 | 11.85 |
|  | WAN-S2V [12] [Tongyi’25] | 65.33 | 55.81 | 89.97 | 91.92 | 97.34 | 95.47 | 21.47 | 2.83 | 10.25 | 5.39 | 0.283 | 12.10 |
| MI2V |  |  |  |  |  |  |  |  |  |  |  |  |  |
|  | Echomimic-V3 [25] [AAAI’26] | 62.45 | 53.38 | 89.92 | 92.26 | 97.66 | 95.71 | 21.13 | 1.99 | 10.38 | 5.09 | 0.274 | 12.02 |
|  | OmniDance (MI2V) | 65.61 | 54.96 | 92.63 | 93.80 | 98.09 | 96.65 | 17.55 | 1.64 | 10.55 | 5.60 | 0.293 | 12.40 |
|  | CogVideoX1.5-5B [47] [ICLR’25] | 55.77 | 51.58 | 87.32 | 91.50 | 97.05 | 95.66 | 15.51 | 2.82 | 10.36 | 5.55 | 0.222 | 12.53 |
| TI2V | HunyuanVideo [18] [Hunyuan’25] | 63.92 | 54.11 | 90.70 | 92.53 | 97.87 | 96.15 | 17.89 | 2.44 | 8.82 | 5.28 | 0.243 | 11.79 |
|  | WAN2.2-TI2V-5B [35] [Tongyi’25] | 64.66 | 55.02 | 90.10 | 91.78 | 98.08 | 96.12 | 19.15 | 2.16 | 10.62 | 5.25 | 0.252 | 12.11 |
|  | OmniDance (TI2V) | 67.74 | 55.17 | 90.16 | 92.70 | 99.24 | 98.46 | 13.55 | 2.04 | 11.15 | 5.79 | 0.259 | 12.53 |
|  | OmniDance (MTI2V) | 67.77 | 55.76 | 94.34 | 94.54 | 99.22 | 98.49 | 13.97 | 1.56 | 10.33 | 6.41 | 0.287 | 13.08 |

MI2V 组内 OmniDance (MI2V) 在 IQ 65.61 、 SC 92.63 、 BC 93.80 、 MS 98.09 、 TF 96.65 、 FIDg 1.64 、 DIVk 10.55 、 DIVg 5.60 、 BAS 0.293 与 OC 12.40 上居同组首位。其中 SC 92.63 仅为 MI2V 组内最优，不可与 MTI2V 的 SC 94.34 混为同一对照，MS 98.09 同样仅为 MI2V 组内最优，不可与 TI2V 的 99.24 或 MTI2V 的 99.22 共用对照。该组内 AQ 54.96 低于 WAN-S2V 的 55.81 ，FIDk 17.55 高于 Hallo2 的 16.49 ，未能包揽全部列。TI2V 组内 OmniDance (TI2V) 在 IQ 67.74 、 AQ 55.17 、 BC 92.70 、 MS 99.24 、 TF 98.46 、 FIDk 13.55 、 FIDg 2.04 、 DIVk 11.15 、 DIVg 5.79 与 BAS 0.259 上居首，SC 90.16 低于 HunyuanVideo 的 90.70 ，OC 12.53 与 CogVideoX1.5-5B 持平，同样存在未胜出列。

MTI2V 单行 SC 94.34 、 BC 94.54 与 OC 13.08 高于两个单模态对应项，MS 99.22 与 TI2V 的 99.24 基本持平，FIDg 1.56 为全表最低之一，DIVg 6.41 高于各单模态行。但 BAS 0.287 略低于 MI2V 的 0.293 ，DIVk 10.33 低于 TI2V 的 11.15 ，FIDk 13.97 略高于 TI2V 的 13.55 ，呈现联合控制下身份与场景稳定性提升、节拍同步与部分多样性小幅回落的权衡。真值 BAS 为 0.288 ，OC 为 12.86 ，MTI2V 的 BAS 已接近真值，OC 甚至高于真值，提示代理指标与真实编舞偏好之间仍有差距，需结合定性观察理解。

#### 帧序列对照与消融指向

下方原图左右分别展示 TI2V 与 MI2V 的定性帧序列，上方给出文本描述与音乐描述。左侧自上而下为 CogVideoX1.5-5B 、 HunyuanVideo 、 WAN2.2-TI2V-5B 、 OmniDance (TI2V) 与 OmniDance (MTI2V) ，右侧自上而下为 Hallo2 、 WAN-S2V 、 Echomimic-V3 、 OmniDance (MI2V) 与 OmniDance (MTI2V) 。阅读时先看首帧身份，再沿时间观察手臂与躯干变化幅度及背景稳定性，重点对照身份漂移、动作单调与模糊伪影 3 类现象。

[![原论文 Figure 5：Comparison with SOTAs on Text-Image-to-Video (TI2V, left) and MusicImage-to-Video (MI2V, right)…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/74e12c4836c7/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/74e12c4836c7/figure-5.png)

*论文图 5：左右分列的文本驱动与音乐驱动帧序列定性对照（原论文 Figure 5）。*

图中 TI2V 示例文本要求 lively 上身动作与细腻下身步伐伴随微笑，OmniDance 两行手部变化更丰富且保持微笑与重心位移，基线多呈重复摆手或表情僵硬。MI2V 示例音乐描述为强鼓点开场伴随说唱密度递增，OmniDance (MI2V) 手势过渡连贯且强度随鼓点递增，Hallo2 出现模糊与伪影，Echomimic-V3 动作偏简化偶发形变，WAN-S2V 随时间出现面容漂移。加入另一模态后，MTI2V 行在保持身份与取景稳定的同时节奏结构与表情多样性进一步丰富，与表中 SC 、 BC 与 OC 提升的趋势相互印证，但定性图未能量化节拍误差，仍需以 BAS 为准。

消融在 MTI2V 上仅报告 AQ 、 SC 、 MS 、 BAS 与 OC 五列。去掉深度加权后 MS 由 99.22 降至 93.74 ，BAS 由 0.287 降至 0.257 ，OC 由 13.08 降至 12.53 ，反转加权方向后 BAS 进一步降至 0.234 ，SC 降至 89.89 ，支持深层增强音乐的设定。将 MERT 换为 Wav2Vec2.0 后 AQ 升至 56.10 、 SC 升至 95.72 ，但 BAS 降至 0.241 ，OC 降至 12.78 ，呈现外观与同步的权衡。去掉第一阶段后 AQ 降至 52.92 ，MS 降至 94.88 ，BAS 降至 0.239 ，OC 降至 11.72 ，跳过第二阶段后 BAS 达 0.293 但 AQ 降至 51.38 ，去掉分时引导后 MS 降至 96.84 ，BAS 降至 0.279 而 OC 升至 13.22 。全部消融未报告方差，未覆盖长视频与多人场景，结论仅在 100 片段测试与所列代理指标下成立。

### 假设边界未验证条件与复现选型建议

#### 适用前提与评测边界

结论成立依赖若干前提。训练与评测限定为单人、场景稳定、首帧清晰可见的 5 秒短片段，相机以静态、手持与轻微平移为主，排除了多人共舞、镜面反射、跟跳模仿、场景突变与剧烈运镜。第一阶段冻结音乐分支以稳定舞蹈语义，第二阶段在文本引导下引入音乐分支并对新增残差投影零初始化与学习率预热，第三阶段联合优化 3 类任务目标。测试仅覆盖 100 个片段与所列客观指标，未含人工评分与方差估计，跨舞种长尾分布下的稳定性与长视频拼接误差尚未验证。

#### 复现要素与 3 级分工

复现需准备 PyTorch 环境与 WAN2.2-TI2V-5B 主干，该主干含 30 个扩散变换器模块，时空变分自编码器在时间、高度与宽度方向压缩比为 4、16 与 16 ，文本编码器为 umT5-XXL ，音乐编码器为 MERT 。训练采用 77 帧、每秒 16 帧、704 × 1280 分辨率片段，三阶段步数分别为 5,000 步、5,000 步与 10,000 步，批大小为 32 ，学习率为 1×10−5 ，优化器为 AdamW ，深度加权指数 \(\gamma = 1.5\) ，采样步数为 40 步，全程在 32 张 H20 上约 70 小时完成，单卡占用约 80 GB 。

3 级分工对应互补假设。模型结构在每层增加音乐交叉注意力分支，并以层深比例 \(\left(\ell / L\right)^{\gamma}\) 调节音频残差，浅层由文本主导建立语义布局，深层逐步增强音乐以细化节奏与能量变化，避免两类条件直接竞争。训练按由易到难推进，先做文本适配，再做文本与音乐文本联合学习，最后加入无文本的音乐任务以摆脱对文字的依赖。推理沿采样轨迹前重文本、后重音乐，文本引导由 5 降至 1 ，音乐引导由 4 降至 2 ，长片段以前一窗末帧为下一窗首帧滑动拼接。

#### 选型代价与后续方向

工程选型可按条件完备性区分。仅有编舞描述而无音乐时选用 TI2V ，仅有音乐而无描述时选用 MI2V ，两者皆备且需兼顾语义与节奏时选用 MTI2V ，后者在身份与场景稳定性上更优，但推理耗时由约 4.5 分钟升至约 7.2 分钟，显存同为约 40 GB 。实时互动与长片连续演出暂不适用，原文提出结合蒸馏的长视频生成作为未来方向。试看演示时建议对照同一参考图下基线的身份漂移与动作单调现象，重点观察鼓点处手势切换是否跟随强度变化，不以主观印象替代 BAS 与 OC 的量化结论。

未验证的部署条件包括多机位剪辑、强光影变化、宽松着装与快速旋转跳跃等高动态动作，以及音乐风格超出训练长尾时的泛化。VBench 与 BAS 等代理指标与观众审美之间存在差距，一致性高于真值的现象提示文本一致性打分可能偏好细节丰富的生成描述。后续工作可在保持单模型多任务切换便利的同时，优先补齐人工对照评测与失效案例公开，再考虑压缩采样步数与显存占用。原文给出项目地址 <https://github.com/AMAP-ML/OmniDance> ，页面实际包含的代码、权重与运行说明以该地址展示为准，是否可直接运行需对照页面中的环境与脚本确认。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视频以 16 FPS 采样 77 帧 5 秒片段分辨率为 704 × 1,280 时空 VAE 在时间 4 倍空间 16 倍压缩采样 40 步推理 5 秒视频约需 4.5 分钟至 7.2 分钟音频采样率码率前瞻延迟与 RTF 原文未披露
- **训练与评测数据**：CIPE-Dance 约 300,000 个片段超过 400 小时覆盖 30 余种舞种由约 500 位创作者 2018 年后公开视频切分初始 630,000 个片段经六阶段筛选测试集为训练集外随机 100 个片段每段视频由 Qwen3-VL-8B 从五个维度标注
- **算力与训练耗时**：基于 PyTorch 使用 32 张 NVIDIA H20 训练约 70 小时单卡显存约 80 GB 推理使用单张 NVIDIA H20 显存约 40 GB
- **核心超参数与配置**：优化器为 AdamW 学习率为 0.00001 批大小为 32 三阶段步数为 5,000 步 5,000 步与 10,000 步深度加权指数为 1.5 文本引导权重由 5 降至 1 音乐引导权重由 4 降至 2 采样步数为 40 步主干含 30 个 DiT 模块
- **推理速度与部署开销**：生成 5 秒视频在单张 NVIDIA H20 上 TI2V 与 MI2V 约需 4.5 分钟 MTI2V 约需 7.2 分钟显存约 40 GB 暂不支持实时生成
- **开源产物与协议状态**：原文给出项目地址 <https://github.com/AMAP-ML/OmniDance> 页面实际包含的代码权重与运行说明以该地址展示为准
- **附录与补充材料要点**：原文未披露附录内容补充证明额外消融许可限制与失效案例未在正文外提供

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.2/10** | 创新 7.5/10 | 技术严谨 6.7/10 | 实验充分 6.2/10 | 清晰度 5.4/10 | 影响力 4.0/10 | 开源 0.0/10 | 可复现 7.1/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-4238`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/4238) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/5047.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：每DiT块新增音乐交叉注意力并以(l/L)^γ深度调制实现浅层文本布局与深层节奏精修解耦，公式与冻结边界完整。

- 核心优势：同组多项组内最优且MTI2V协同提升，去掉深度调制后MS由99.22降至93.74、BAS由0.287降至0.257因果明确。

- 核心优势：构建约300k片段超400小时CIPE-Dance并统一TI2V/MI2V/MTI2V单模型切换，基线覆盖WAN-S2V与WAN2.2-TI2V-5B等强对照。

- 主要短板：正文写IQ高于60.00分且AQ高于50.00分，图2却印顶部IQ>50%与底部AQ>60%，数值互换且分数变百分比无法判定筛选用值。

- 主要短板：仅CIPE-Dance内部100片段评测，未提供人工MOS听测或目测，无统计检验与跨数据集泛化，BAS/OC代理存在语义拉伸。

- 主要短板：项目链接虽HTTP200可访问但未确认开放资源，权重获取、数据集下载许可与标注文件均未见说明，无可交互演示。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
