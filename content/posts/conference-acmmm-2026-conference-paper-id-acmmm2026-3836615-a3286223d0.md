---
title: "AMR: Adaptive Modality Routing for Multimodal Polyglot Speaker Identification"
date: 2026-12-14
draft: false
description: "针对测试缺脸与英训乌测失配，系统以冻结双编码器加可训路由器加权融合对数几率，在四个协议宏平均 99.07% 上超越基线 32.73 个百分点，代价是四类样本构造与人工核验。"
tags: ["模型融合", "跨语言", "音视频", "说话人识别"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "自适应模态路由如何支撑缺失模态下的多语言说话人辨认"
paper_digest_original_title: "AMR: Adaptive Modality Routing for Multimodal Polyglot Speaker Identification"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836615"
paper_digest_workbench_source_sha256: "7c6eafbf68e23ae9edf636a57bba2b35fe44d0f2e1706a2f4f277fa5c7b1c289"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836615"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2606.29335v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "说话人识别"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对测试缺脸与英训乌测失配，系统以冻结双编码器加可训路由器加权融合对数几率，在四个协议宏平均 99.07% 上超越基线 32.73 个百分点，代价是四类样本构造与人工核验。"
paper_digest_reader_sections: [{"heading":"缺失模态与跨语言失配为何拖垮多模态说话人辨认","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三部件两阶段系统的整体数据走向与推理路径","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频多层聚合与人脸轻量编码的表征规格","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"四类样本对如何教会路由器按质量加权","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"评测协议公平性与四个协议的主结果核算","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"路由器监督与音频渐进训练的消融隔离","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"闭集双语假设边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Honor Device Co., Ltd, Nanjing, China"],"name":"Chuxiao Zuo"},{"affiliations":["Honor Device Co., Ltd, Shanghai, China"],"name":"Yao Zhu"},{"affiliations":["Honor Device Co., Ltd, Shanghai, China"],"name":"Minqiang Xu"},{"affiliations":["Honor Device Co., Ltd, Shanghai, China"],"name":"Manhong Wang"},{"affiliations":["Honor Device Co., Ltd, Nanjing, China"],"name":"Yunke Zhang"},{"affiliations":["Honor Device Co., Ltd, Shanghai, China"],"name":"Fei Huang"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"f4678dcb3c6badfdfac32a860a24c652f68c1d74fea7aca6326d97fce3fe9337","url":"/audio-research-portal/client/papers/2026-12-14/conference-a3286223d024f252ee0b219a/citation.bib"},"citation.json":{"sha256":"eabb70dd8a63a42e10e74779794d670f5a8aca3642cecc404a38d033d9af823a","url":"/audio-research-portal/client/papers/2026-12-14/conference-a3286223d024f252ee0b219a/citation.json"},"citation.ris":{"sha256":"103d46c045ce1b89ad3aab49600d93526c5c125fbd9763808137a9682027c515","url":"/audio-research-portal/client/papers/2026-12-14/conference-a3286223d024f252ee0b219a/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"77a39ab0d95770ff104d2af476d0667a21ef86057cfd6b3c7891b84d4ca70b71","url":"/audio-research-portal/client/papers/2026-12-14/conference-a3286223d024f252ee0b219a/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836615"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836615"
paper_digest_conference_doi: "10.1145/3767308.3836615"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836615"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2606.29335v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "a366ad8e2dc5480010bf4cebec5fd81c171c6864d82669474de8d8c4ca3119c4"
paper_digest_api_reader_plan_sha256: "9dacbc7489174bc7606137f1eafb116ad5c6d9d34fa6df0c3999548291c2479c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "a5a3de2aa0348af6242b032866e5ed0df0a59182e143b9660f56540e2f936572"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8bb1f8757a906bb8e3e0ab1a1b0e913cc045f2cbedd735abe30df8aebfc5e3b5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0f901b73b1da01a0c92af62f735a1308ffc162e0f58d35a6c904f9184d52c572"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ee1eb77bb7f523d55f79eba92a1530b109ee383ea0dd4b1698163a4a5089e6f9"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.model-combination","label":"模型融合"},{"facet":"setting","id":"setting.cross-lingual","label":"跨语言"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"task","id":"task.speaker-identification","label":"说话人识别"}]
paper_digest_primary_method: "模型融合"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 自适应模态路由如何支撑缺失模态下的多语言说话人辨认

> 英文题目：*AMR: Adaptive Modality Routing for Multimodal Polyglot Speaker Identification*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836615`
> DOI：`10.1145/3767308.3836615`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836615) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.29335v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[说话人识别](/audio-research-portal/papers/?concept=task.speaker-identification)
- **研究方法**：[模型融合](/audio-research-portal/papers/?concept=method.model-combination)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.3/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Chuxiao Zuo：Honor Device Co., Ltd, Nanjing, China
- Yao Zhu：Honor Device Co., Ltd, Shanghai, China
- Minqiang Xu：Honor Device Co., Ltd, Shanghai, China
- Manhong Wang：Honor Device Co., Ltd, Shanghai, China
- Yunke Zhang：Honor Device Co., Ltd, Nanjing, China
- Fei Huang：Honor Device Co., Ltd, Shanghai, China

## 📌 核心摘要

**问题与瓶颈：** 该任务输入为原始语音波形与人脸图像，输出为 70 位已知说话人中的身份编号，需在测试缺失人脸与训练测试语言不一致下保持准确。现有融合与正交投影（Fusion and Orthogonal Projection，FOP）路线假设双模态完整可用，在背景多人对话、环境噪声、重叠语音及人脸与音频身份不一致时无法按样本调整信任度。根本失效在于固定融合过度依赖人脸，在英文多模态 P3 与乌尔都语多模态 P5 上分别达 97.44% 与 98.48%，而在英文纯音频 P4 与乌尔都语纯音频 P6 上骤降至 37.75% 与 31.70%。POLY-SIM 2026 以 P3、P4、P5、P6 四协议显式考核同语种与跨语种、多模态与纯音频条件，暴露了缺失模态与输入质量不可靠的联合挑战。

**核心思路与方法架构：** 与 FOP 固定融合不同，本文增量是保留独立优化的音频与人脸编码器，仅将融合替换为按样本估计质量的自适应模态路由（Adaptive Modality Routing，AMR）并以显式目标监督路由。沿一条样本看，原始波形进入自监督前端 W2V-BERT 2.0，得到 1 层输入嵌入加 24 层 Transformer 共 25 层 1024 维帧表示，多帧聚合（Multi-Frame Aggregation，MFA）经适配降维、拼接与注意力统计池化压缩为 256 维说话人嵌入，经 ArcFace 投影头得到音频对数几率 \(l_a\)，同期 112 × 112 人脸图像经 IResNet-18 得到 512 维人脸嵌入并映射为人脸对数几率 \(l_f\)。AMR 的两路模态适配器仅将 256 维与 512 维嵌入映射到公共 256 维空间供路由器使用，路由器以两层感知机加 Softmax 输出 \([w_a,w_f]\)，最终对数几率取加权和 \(l_{final}=w_a \cdot l_a+w_f \cdot l_f\) 后取最大值对应身份，纯音频推理时关闭人脸通路直接取 \(l_a\) 的最大值。训练分两阶段，先独立训练编码器，再冻结编码器与投影头仅训练适配器与路由器，原文未说明流式或实时约束，直击固定权重无法应对按样本质量变化的根因。

**关键实验与核心代价：** 在 POLY-SIM 2026 评测集英文 1,521 个样本与乌尔都语 1,623 个样本上，以分类准确率（P-accuracy，越高越好）计，英文多模态 P3 从 FOP 基线 97.44% 提升至 AMR 系统 99.93%，乌尔都语多模态 P5 从 98.48% 提升至 100.00%。英文纯音频 P4 从基线 37.75% 提升至系统 97.50%，乌尔都语纯音频 P6 从基线 31.7% 提升至 98.83%，四协议平均从 66.34% 提升至 99.07%，原文报告超越基线 32.73%。主导消融显示，去掉路由器 KL 散度监督后 P5 从 100.00% 降至 99.75%，P3 从 99.93% 降至 99.80%，进一步去掉模态感知训练仅用原始对时 P5 再降至 99.38%，而 P4 与 P6 保持 97.50% 与 98.83% 不变，证实显式路由监督是多模态收益的关键。音频三阶段渐进训练在验证集纯音频上从仅阶段一平均 93.00% 经阶段一加二的 95.90% 提升至完整三阶段的 98.17%，代价是依赖 TTS 增广与人工核验，原文未披露训练推理耗时、参数量与实时因子。

**适用边界与深读导览：** 结论仅在 70 位说话人闭集、英文训练、英语与乌尔都语双语评测及挑战提供的采集条件下成立，未覆盖更大说话人规模、更多语种、开集或人脸质量严重退化与强噪声重叠下的失效，也未验证端侧部署与延迟吞吐。本文不涉及听感评测，无需人工主观指标对照。深读时可紧扣路由器如何以四类样本对与目标权重分布学会在性别不一致等噪声对下压低不可靠模态，以及独立音频编码器为何在仅英文微调下仍保持乌尔都语纯音频高准确率。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 缺失模态与跨语言失配为何拖垮多模态说话人辨认

#### 任务与评测口径

本任务是 70 位双语说话人的闭集辨认，输入为原始波形与人脸图像，输出为 70 个身份之一。所有测试身份均属于已知集合，跨语言指英语训练而乌尔都语测试。评测定义四个协议，P3 为英语多模态，P4 为英语仅音频，P5 为跨语言多模态，P6 为跨语言仅音频。缺失模态指测试时不提供人脸图像，系统在 P4 与 P6 中只能依赖音频，跨语言则要求声纹在语言切换后依然可分。

评测指标为分类准确率，即预测身份与真值一致的样本占比，总体得分为四个协议准确率的平均值。该平均是四个协议的宏平均，每个协议权重相等，而非将 3,144 个评测样本直接合并计算总体命中率。训练目标是使融合后的分类对数几率指向正确身份，推理方向是从波形与图像到身份标签的判别，而非生成波形或跨模态检索，最终预测取加权后对数几率的最大值。

#### 基线短板与质量起伏

主流思路曾假设双模态在推理时始终齐备，代表性基线为融合与正交投影方法。该基线在英语多模态 P3 上达到 97.44%，在乌尔都语多模态 P5 上达到 98.48%，但在英语仅音频 P4 上跌至 37.75%，在乌尔都语仅音频 P6 上仅为 31.7%。这说明固定融合严重依赖人脸，一旦人脸缺失便无法优雅降级，而纯音频在噪声与语言变化下本身也易失分。

实际部署还叠加逐样本质量起伏，背景多人交谈、环境噪声与重叠语音会污染音频，人脸可能因遮挡、相机移动或光照不佳而低质，甚至出现身份不一致。原文指出评测中存在音频与人脸性别不一致的错配对，例如英语评测中的编号 id00320、id00719、id00125、id00273，以及乌尔都语评测中的 id00858、id01353。人脸身份提供与语言无关的稳定锚点，本可互补细粒度嗓音特征，但固定权重无法按样本可靠性倾斜，这是需要逐样本动态评估的原因。

#### 数据规模与双重压力

挑战在闭集辨认设定下于测试时扣留人脸图像，以模拟遮挡、传感器失效或隐私约束导致的可视缺失。除挑战定义的 4 种条件外，原文还强调多人背景交谈、环境退化与人脸质量下降会进一步拉低准确率。声纹编码器需在英语数据上训练后直接面对乌尔都语测试，这种跨语言可分性与缺失模态的组合，构成了融合必须同时应对的两类压力。

所用数据为 MAV-Celeb 英语与乌尔都语语言对，覆盖 70 位双语说话人。训练样本共 13,343 个，其中英语 4,039 个与乌尔都语 9,304 个，评测样本共 3,144 个，其中英语 1,521 个与乌尔都语 1,623 个。英语训练而乌尔都语测试的设定，使跨语言条件直接检验声纹特征的语言不变性，也为仅音频协议的跨语言难度提供了可比基础。

### 三部件两阶段系统的整体数据走向与推理路径

下图为系统总览，左侧为相互独立的人脸编码器与音频编码器，中间紫色虚线框为自适应模态路由模块，右侧为冻结的投影头与加权求和节点。图中上方 512 维为人脸嵌入，下方 256 维为说话人嵌入，红色与绿色圆点分别表示适配后的人脸与音频表征，箭头标明对数几率与权重 \(w_{a}\) 、 \(w_{f}\) 的汇合方向。

[![原论文 Figure 1：Overview of the proposed multimodal polyglot speaker identification system with AMR module.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/3a47102b7d86/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/3a47102b7d86/figure-1.png)

*论文图 1：双分支说话人辨认总览，音频与人脸嵌入经适配器送入路由器加权融合对数几率（原论文 Figure 1）。*

该图说明两条路径的分工，原始嵌入直送各自投影头得到 70 维对数几率，适配后嵌入仅送入路由器估计逐样本权重。路由器输出的两个标量权重经归一化后分别乘到音频对数几率 \(l_{a}\) 与人脸对数几率 \(l_{f}\) 上，再相加得到融合对数几率，最后取最大值对应身份。这种设计让分类依据保持在原始判别空间，而质量判断发生在公共适配空间。

#### 两阶段训练与单音频推理路径

训练分两个阶段进行，先在各自模态数据上独立优化编码器，再冻结全部编码器与投影权重，仅训练适配器与路由器。音频编码器经历三阶段渐进微调，人脸编码器在 70 位目标说话人上单阶段微调，路由训练使用约 499,000 个音频与人脸配对，每段音频可配多张同说话人人脸，上限为每位 50 张裁剪。这种冻结边界保证路由学习不破坏已具跨语言能力的表征。

推理时多模态协议保留双路，单音频协议 P4 与 P6 直接关闭人脸通路，预测退化为取音频对数几率最大值。全过程为前向分类与加权融合，不存在反向采样生成，也不做跨库检索，输出即为融合对数几率向量与取最大后的整数标签。路由器在训练时见过黑色图像模拟缺失，但推理时缺失分支直接停用，而非输入黑色图像再加权，这是部署执行与训练模拟的区别。

### 音频多层聚合与人脸轻量编码的表征规格

#### 音频编码器与三阶段渐进训练

音频编码器以原始波形 \(x\) 为输入， \(T\) 表示波形长度，输出为 256 维说话人嵌入 \(e_{a}\) 。前端为自监督 W2V-BERT 2.0 ，给出 25 层隐状态 \(H_{i}\) ，其中 \(i = 1\) 至 25 ，每层形状为帧数 \(L\) 乘 1024 维。多帧聚合结构让每层先经适配降维，再沿特征维拼接，最后由注意力统计池化在时间上聚合，经瓶颈层投影到 256 维，目标是捕获超出末层之外的多尺度声学信息。

下表为三阶段渐进训练的配置，列出每阶段可训练模块、学习率区间与轮数，第一阶段冻结前端与聚合而仅训练投影层，第二阶段解冻聚合以适应目标说话人，第三阶段引入合成增强，该配置是理解冻结边界与时长策略的关键，后文将逐阶段说明其增益来源与输入时长变化。

| Stage | Trainable | LR | Epochs |
| --- | --- | --- | --- |
| Stage 1 | Projection | 10−3 →10−4 | 15 |
| Stage 2 | MFA + Projection | 10−4 →10−5 | 15 |
| Stage 3 | MFA + Projection | 10−4 →10−5 | 5 |

第一阶段仅训练投影层 15 轮，学习率从 \(10^{-3}\) 退火至 \(10^{-4}\) ，前端与聚合模块冻结，输入为固定 5 秒音频块。第二阶段解冻多帧聚合与投影头 15 轮，学习率区间为 \(10^{-4}\) 至 \(10^{-5}\) ，改用 1 秒至 15 秒可变长输入以适应时长变化。第三阶段继续微调聚合与投影头 5 轮，加入英语合成语音增强，学习率保持 \(10^{-4}\) 至 \(10^{-5}\) 。

#### 人脸编码与路由适配的维度走向

人脸编码器输入为 112 × 112 图像，输出为 512 维人脸嵌入 \(e_{f}\) ，骨干为带压缩激励注意力的小型 IResNet-18 ，初始权重来自 WebFace4M 上以 AdaFace 损失预训练的检查点。微调时整体解冻，以 ArcFace 损失优化，尺度 \(s = 32.0\) ，角度间隔 \(m = 0.2\) ，优化器为 AdamW ，学习率为 \(5 \times 10^{-4}\) 带余弦衰减，批大小为 128 ，共 30 轮，输入均值与标准差均归一化为 0.5 ，并以概率 \(p = 0.5\) 随机水平翻转加颜色抖动。原文对比发现更大容量的 IResNet-100 在 70 类任务上反而更差，因此选用轻量模型。

以 1 秒输入为例做端到端追踪，设波形经前端得到 \(L\) 帧隐状态， \(L\) 具体数值取决于原文未披露的帧率。音频支路收敛为 256 维向量 \(e_{a}\) ，人脸支路为 512 维向量 \(e_{f}\) ，两者经各自两层非线性适配器映射到公共 256 维空间，得到适配后表征。拼接后的 512 维向量送入路由器，经 512 × 256 与 256 × 2 2 级矩阵与归一化得到标量 \(w_{a}\) 与 \(w_{f}\) ，和为 1 。原始嵌入经冻结投影头得到 70 维对数几率 \(l_{a}\) 与 \(l_{f}\) ，加权和即为融合对数几率，结果去向为取最大下标的整数预测。

### 四类样本对如何教会路由器按质量加权

#### 四类样本对与目标权重

固定融合无法应对逐样本质量起伏，路由器需学会按可靠性倾斜。由于任务是 70 类闭集辨认，路由器还能学到输入是否属于已知集合，若某模态与集合内分布不一致则压低其权重。为此训练构造 4 种样本对，模拟完整、低质音频、低质人脸与完全缺失 4 种条件，并以目标权重分布做显式监督。

下表列出 4 种样本类型的条件、采样概率与路由器目标权重，目标以二元分布给出，第一项为音频权重，第二项为人脸权重，4 种条件分别对应完整、低质音频、低质人脸与完全缺失，概率设置偏向含噪音频以强化鲁棒性。该表是模态感知训练的核心契约，概率之和为 1 ，目标分布为显式监督信号，后文将解释每类外部数据的来源与信任方向。

| Type | Condition | Prob. | Router Target |
| --- | --- | --- | --- |
| ORIGINAL | Original face + original audio | 0.2 | [0.4, 0.6] |
| AUDIO_REPLACE | Original face + external audio | 0.6 | [0.0, 1.0] |
| FACE_REPLACE | External face + original audio | 0.1 | [1.0, 0.0] |
| NO_FACE | Black face image + original audio | 0.1 | [1.0, 0.0] |

ORIGINAL 占比为 0.2 ，目标为 [0.4, 0.6] ，略偏向基线中更准的人脸。AUDIO_REPLACE 占比最高为 0.6 ，用外部音频替换原音频，目标为 [0.0, 1.0] ，完全信任人脸。FACE_REPLACE 与 NO_FACE 各占 0.1 ，前者用 CelebA 外部人脸替换，后者用黑色图像模拟缺失，目标均为 [1.0, 0.0] ，完全信任音频。外部音频来自说话人分离标注切出的多人段与 VoxCeleb 非目标音频，外部人脸来自 CelebA 数据集。

#### 数据准备流程与长尾分布

下图展示语音切分与多人过滤后每位说话人的片段数分布，横轴为按片段数排序的说话人序号，纵轴为片段数，柱状从左至右递减，红色与蓝色箭头分别标出最大值与最小值，直观呈现长尾不均衡。该图是数据准备流程的直接证据，排序方式凸显头部集中与尾部稀疏，为后文欠采样与过采样及加权随机采样的必要性提供依据。

[![原论文 Figure 2：Per-speaker sample distribution after speech segmentation and multi-speaker filtering.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/3a47102b7d86/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/3a47102b7d86/figure-2.png)

*论文图 2：语音切分过滤后按片段数排序的每位说话人分布，长尾不均衡促使均衡采样（原论文 Figure 2）。*

该单子图柱状呈现陡峭长尾，最左端第 1 位说话人片段数高达 2,754 ，最右端第 70 位仅为 2 ，中间从上千迅速跌至数百再到数十。这种不均衡促使训练采用欠采样多数类与过采样少数类，并在人脸微调中使用加权随机采样保证均衡。音频流程还包括 FireRedVAD 语音检测保留长度大于 1.0 秒的语音区， Pyannote 说话人分离标注判断谁在何时说话以剔除多人段，余弦相似度低于阈值删除疑似错标，最多每位人工核验 200 段，另以 50% 概率叠加 MUSAN 噪声，信噪比采自 [0, 20] 分贝区间。

总损失为分类交叉熵与路由器分布散度的加权和，权重 \(\lambda = 1.0\) ，散度项为目标分布与预测分布的 KL 散度。交叉熵推动融合对数几率指向真值标签 \(y\) ，散度项直接约束 \(w_{a}\) 与 \(w_{f}\) 的分配。训练时仅更新适配器与路由器，编码器与投影头冻结，优化器为 Adam ，学习率为 \(2 \times 10^{-3}\) ，权重衰减为 \(10^{-4}\) ，每卡批大小为 256 ，共 30 轮，路由器隐层使用率为 0.2 的随机失活。

### 评测协议公平性与四个协议的主结果核算

评测基于 MAV-Celeb 的英语与乌尔都语双语部分，共 70 位说话人，指标为 P-准确率，方向为越高越好，总体得分为四个协议的宏平均。公平性前提是基线与新系统在同一评测集与同一闭集标签下比较，音频编码器仅用英语微调却需在乌尔都语上测试跨语言迁移，人脸在多模态协议中可用而在单音频协议中不可用。

#### 数据划分与评测口径

下表给出数据集划分的样本量，训练与评测按语言分列，英语与乌尔都语分别对应不同协议的分母，训练总量远大于评测总量，后文据此核算错误数与宏平均口径。该划分是评测公平性的基础，所有系统在同一闭集标签下比较，语言分布直接影响跨语言结论的适用范围，验证集与评测集的差异也需在对比时留意。

| Split | English | Urdu | Total |
| --- | --- | --- | --- |
| Training samples | 4,039 | 9,304 | 13,343 |
| Evaluation samples | 1,521 | 1,623 | 3,144 |

训练样本共 13,343 个，其中英语为 4,039 个，乌尔都语为 9,304 个，评测样本共 3,144 个，其中英语为 1,521 个，乌尔都语为 1,623 个。英语评测对应 P3 与 P4 的分母，乌尔都语评测对应 P5 与 P6 的分母，训练量远大于评测量，但音频编码器阶段的语言使用与此处总量并不完全对应，需按原文阶段说明理解。

#### 主结果与宏平均手算

下表对比融合与正交投影基线与自适应模态路由系统在四个协议及平均值上的准确率，单位为 % ，包含多模态与单音频两类条件，后文按原文数字手算宏平均与百分点提升。该表是全文最强证据，需紧扣基线与可运行策略对照，区分宏平均与按样本合并两种口径，避免将协议平均误读为样本合并命中率。

| System | P3 | P4 | P5 | P6 | Avg. |
| --- | --- | --- | --- | --- | --- |
| Baseline (FOP) | 97.44 | 37.75 | 98.48 | 31.7 | 66.34 |
| Ours (AMR) | 99.93 | 97.50 | 100.00 | 98.83 | 99.07 |

按原文数字手算宏平均，新系统为 99.93 加 97.50 加 100.00 加 98.83 之和除以 4 ，得 99.065 ，保留 2 位小数得 99.07%，基线为 97.44 加 37.75 加 98.48 加 31.7 之和除以 4 ，得 66.3425 ，即 66.34%，差值为 32.73 个百分点，而非相对百分比。该平均对四个协议等权，若按 3,144 个样本合并计算则多模态与单音频样本量相近但仍不等权，原文采用前者。P3 的 99.93% 对应 1,521 个样本中仅 1 个错误， 1,521 乘以 1 减 0.9993 约为 1.06 ， P5 的 100.00% 对应 1,623 个样本全对，单音频 P4 从 37.75% 升至 97.50% ， P6 从 31.7% 升至 98.83% ，提升主要来自独立优化的音频编码器与缺失时关闭人脸通路，而非检索。

人脸单独已具强判别力，在 P3 上为 99.93% ，在 P5 上为 99.63% ，但评测含性别错配等低质对，单模态不可靠。P5 上路由利用音频通路纠正全部 6 个人脸错误至 100.00% ， P3 上双模态均错 1 个而持平，说明融合收益体现在纠错而非全面碾压。音频编码器未经乌尔都语微调仍在 P6 达 98.83% ，体现 W2V-BERT 2.0 预训练的跨语言迁移能力，但该结论仅限英语至乌尔都语一对语言。

### 路由器监督与音频渐进训练的消融隔离

消融旨在隔离路由器显式监督与样本多样性的各自作用，以及音频三阶段各自的增益。所有路由消融仅影响多模态协议 P3 与 P5 ，单音频 P4 与 P6 因关闭人脸通路而保持不变，这一不变本身验证了冻结边界与推理路径的一致性。

#### 路由监督的隔离

下表给出完整路由、去掉散度损失与再去掉模态感知训练三档配置在四个协议上的准确率，单位为 % ，符号 - 表示该协议不适用，单音频两列在路由消融中保持不变。该对照仅改变路由训练而冻结编码器，是判断权重监督是否必要的关键，后文据此隔离显式监督与样本多样性的各自贡献。

| Configuration | P3 | P4 | P5 | P6 | Avg |
| --- | --- | --- | --- | --- | --- |
| Audio only | - | 97.50 | - | 98.83 | - |
| Face only | 99.93 | - | 99.63 | - | - |
| AMR (Full) | 99.93 | 97.50 | 100.00 | 98.83 | 99.07 |
| −KL loss (𝜆=0) | 99.80 | 97.50 | 99.75 | 98.83 | 98.97 |
| −KL & modality-aware | 99.74 | 97.50 | 99.38 | 98.83 | 98.86 |

完整路由在 P3 上为 99.93% ，在 P5 上为 100.00% ，平均为 99.07%。去掉 KL 散度即令 \(\lambda = 0\) 后， P3 降至 99.80% ， P5 降至 99.75% ，平均为 98.97%，说明显式权重监督对学到合理倾斜至关重要。再去掉模态感知即仅用原始对训练， P3 进一步降至 99.74% ， P5 降至 99.38% ，平均为 98.86%，说明四类样本策略对多样输入不可或缺。音频单独在 P4 上为 97.50% ，在 P6 上为 98.83% ，人脸单独在 P3 上为 99.93% ，在 P5 上为 99.63%，为融合上限提供参照。

#### 音频阶段的增益

下表为音频编码器三阶段在验证集单音频准确率上的消融，同样以 % 为单位，平均为 P4 与 P6 的宏平均，三档分别对应仅投影、加入聚合与加入合成增强。该表与评测集主表口径不同，对比时需注意验证与评测的划分边界及未报告的方差信息，后文将说明每阶段的联合增益与划分差异。

| Stages | P4 | P6 | Avg |
| --- | --- | --- | --- |
| Stage 1 only | 92.02 | 93.99 | 93.00 |
| Stage 1+2 | 95.73 | 96.06 | 95.90 |
| Stage 1+2+3 (Full) | 97.50 | 98.83 | 98.17 |

仅第一阶段在 P4 上为 92.02% ，在 P6 上为 93.99% ，平均为 93.00%。加入第二阶段解冻多帧聚合后升至 95.73% 与 96.06% ，平均为 95.90%。完整三阶段加入合成语音增强后达 97.50% 与 98.83% ，平均为 98.17%，每阶段均有正增益。但该表为验证集口径，与评测集主表数值衔接时需注意划分差异，且原文未报告方差与置信区间，未胜出项包括 P3 上融合与人脸单独持平，说明单点提升需结合误差样本理解。

### 闭集双语假设边界与复现前提

#### 适用边界与代价

当前结论仅在单双语对与闭集假设下成立，评测限于英语与乌尔都语共 70 位说话人，未验证更多语言、更大说话人群与开放集拒识。训练与评测均为离线整段分类，未披露流式分块、实时率与显存开销，部署延迟与功耗未知。原文明确将更多语言、更大规模人群与新增模态列为下一步方向，动态路由在闭集设定下的实用性仍需在更广条件下检验。

工程选型上，在 70 位说话人任务上轻量 IResNet-18 表现优于 IResNet-100，编码器冻结后仅训练自适应模态路由模块内的适配器与路由，降低了融合阶段的训练代价。代价是需构建四类样本对并引入外部含噪音频与错配人脸，还需每位最多 200 段人工核验与合成语音相似度过滤。合成语音仅限英语，噪声增强信噪比为 0 至 20 分贝，翻转概率为 \(p = 0.5\)，原文只写长于 1.0 秒保留与低于给定阈值删除，未说明恰等于阈值时的处理，复现应保持原口径。

#### 复现前提与效果定位

复现前提方面，原文披露了优化器、学习率、轮数、批大小、尺度与间隔等超参，但未披露采样率、帧率、具体相似度阈值数值与硬件型号。所给材料未见附录，也未发现可验证的代码、权重或数据下载链接，因此系统不可直接运行，需按原文流程重新准备 MAV-Celeb、VoxCeleb2、VoxBlink2、WebFace4M、CelebA 与 MUSAN 数据并复训。训练分两阶段进行，先独立训练各模态编码器，再冻结编码器训练路由模块，推理在无脸协议下关闭人脸通路而仅用音频对数几率预测。

效果层面，自适应模态路由系统在四个协议上的平均准确率为 99.07%，较融合与正交投影基线的 66.34% 高出 32.73 个百分点，提升主要来自仅音频协议的恢复。这种提升依赖独立优化的音频编码器与动态路由的协同，而非单一人脸模态的判别力，在低质错配对较多的条件下更显必要。该结论仍受限于单语言对与闭集规模，不宜直接外推至开放集或更大规模部署。

跨语言与缺失模态的边界也需分开理解，英语训练而乌尔都语测试的跨语言条件考验音频编码器的语言稳健性，人脸缺失条件则考验仅音频通路的独立判别力。原文在仅音频协议下关闭人脸通路而直接采用音频对数几率预测，这种推理方向与训练阶段加权融合目标不同，不宜将多模态平均提升直接解读为每一协议的同等增益。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧率及对应帧数，仅披露音频训练用固定 5 秒块与 1 秒至 15 秒可变长输入，语音区保留条件为长度大于 1.0 秒，噪声增强信噪比采自 [0, 20] 分贝区间，人脸输入为 112 × 112 归一化图像，音频嵌入为 256 维，人脸嵌入为 512 维，适配后均为 256 维，分类对数几率为 70 维，推理单音频时关闭人脸通路
- **训练与评测数据**：训练与评测基于 MAV-Celeb 英语与乌尔都语部分，训练样本共 13,343 个，评测样本共 3,144 个，另用 VoxCeleb2 与 VoxBlink2 预训练音频前端， WebFace4M 预训练人脸骨干， CelebA 提供外部错配人脸， VoxCeleb 非目标音频与说话人分离标注多人段提供外部含噪音频， MUSAN 做噪声增强， CosyVoice3 与 VoxCPM2 生成英语合成语音，每位最多人工核验 200 段
- **算力与训练耗时**：原文未披露硬件型号与数量及整批耗时，仅披露每卡批大小为 256 ，音频三阶段轮数为 15 轮、 15 轮与 5 轮，人脸微调为 30 轮，路由训练为 30 轮，推理硬件与显存占用未披露
- **核心超参数与配置**：音频三阶段学习率分别为 10−3 至 10−4 、 10−4 至 10−5 与 10−4 至 10−5 ，优化器为 AdamW ，权重衰减为 0.01 ，人脸微调学习率为 5 × 10−4 带余弦衰减，批大小为 128 ， ArcFace 尺度为 32.0 而间隔为 0.2 ，路由训练学习率为 2 × 10−3 而权重衰减为 10−4 ，每卡批大小为 256 ，散度权重为 1.0 ，路由器隐层随机失活率为 0.2 ，翻转概率为 0.5
- **推理速度与部署开销**：原文未披露实时率、延迟、吞吐与显存开销，仅披露推理执行路径为多模态时双路加权融合，单音频协议 P4 与 P6 关闭人脸通路而仅取音频对数几率最大值，参数量与计算量未给出可核对数值
- **开源产物与协议状态**：原文未提供可验证的代码、权重或数据下载链接，公开状态不明，系统不可直接运行，需重新准备数据并复训
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同一评测集四协议平均从 66.34% 提升至 99.07%，纯音频 P4 从 37.75% 升至 97.50%、P6 从 31.70% 升至 98.83% 大幅补齐缺脸短板。

- 核心优势：路由 KL 与模态感知消融直接验证多模态收益，去 KL 后 P5 从 100.00% 降至 99.75% 再降至 99.38%，并恢复 6 个人脸单模态错误样本。

- 核心优势：三阶段渐进音频编码结合 MFA 多层聚合与英文 TTS 增广，验证集平均从 93.00% 升至 98.17%，仅英文微调仍跨语种泛化至乌尔都语 P6 达 98.83%。

- 主要短板：结论仅限 70 位闭集与英乌双语挑战采集条件，未覆盖更大说话人规模、更多语种、开集及强噪声重叠下的失效验证。

- 主要短板：音频分支尺度与间隔、检索清洗与 TTS 相似度过滤阈值、GPU 型号数量时长、总参数量等关键复现配置原文未说明。

- 主要短板：英文多模态 P3 上人脸单模态与 AMR 全量并列 99.93% 均剩 1 个双模态皆错样本，该协议下路由未带来额外增益。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
