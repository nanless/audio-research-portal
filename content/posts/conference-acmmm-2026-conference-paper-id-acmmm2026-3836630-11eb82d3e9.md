---
title: "Hidden-Domain Routing for All-Type Audio Deepfake Detection"
date: 2026-12-15
draft: false
description: "推理时类型隐藏使分数语义随域变化，系统先用 6 秒 BEATs 路由恢复类型再做分支内判定，在终评以等权宏平均居首而语音域仍为瓶颈。"
tags: ["混合专家模型", "自监督学习", "音频深度伪造检测"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "隐藏音频域路由的全类型伪造检测解读"
paper_digest_original_title: "Hidden-Domain Routing for All-Type Audio Deepfake Detection"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836630"
paper_digest_workbench_source_sha256: "aa6132accc46b7fda7610ec620dcbbd8ee928b21bbbd57444ef7ec7f229d875c"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836630"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2608.00493v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频深度伪造检测"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "系统技术报告"
paper_digest_one_sentence: "推理时类型隐藏使分数语义随域变化，系统先用 6 秒 BEATs 路由恢复类型再做分支内判定，在终评以等权宏平均居首而语音域仍为瓶颈。"
paper_digest_reader_sections: [{"heading":"隐藏音频类型为何让真假判定变难","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先恢复类型再解释分数的路由流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语音专家与通用音频专家的分工及分支内判定","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"冻结边界、增强混合与阈值选择的训练配置","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"路由几何、类型识别与官方总分的结果证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"盲评聚合分的边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["OPPO, AI Center, Beijing, China"],"name":"Yifan Gao"},{"affiliations":["OPPO, AI Center, Beijing, China"],"name":"Yao Tian"},{"affiliations":["OPPO, AI Center, Beijing, China"],"name":"Hongbin Suo"},{"affiliations":["OPPO, AI Center, Shenzhen, China"],"name":"Haonan Lu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"32a7e06150ceba768f59a7f5db96cbc405558e3b6ebaa18bc4ebfdd138ec19a4","url":"/audio-research-portal/client/papers/2026-12-15/conference-11eb82d3e91a5aaf5beca815/citation.bib"},"citation.json":{"sha256":"1ce0c07189efa3a8b543407e0e7d249c3effc858644350ce82effb3976de35ba","url":"/audio-research-portal/client/papers/2026-12-15/conference-11eb82d3e91a5aaf5beca815/citation.json"},"citation.ris":{"sha256":"d607f115fd2bbae6d15abf570eea12566555c527dc30948001ded2da51923280","url":"/audio-research-portal/client/papers/2026-12-15/conference-11eb82d3e91a5aaf5beca815/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"492db625dbae3861b11dd315f11850774bd279f8660df5f248643af1d9992f0f","url":"/audio-research-portal/client/papers/2026-12-15/conference-11eb82d3e91a5aaf5beca815/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836630"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836630"
paper_digest_conference_doi: "10.1145/3767308.3836630"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836630"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2608.00493v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "780b0e174e67cd4d85e4480707e579f846e09d1f93a2ba0c3d29c52f31bba5f1"
paper_digest_api_reader_plan_sha256: "6760edda2886acd7482ac77a6a7b6c0ad8ce61d3dae9ea65d73b008e0deb6ba2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a095cc47a30cb2a54fdb8f2574ebf2e1e82f232859565564e2c972ac6d8c68a"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "28052d36e924fd02b0970d6f8038a462ae828733a6d08b2a62e043e17f2f7590"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9aa101b5b80b339db145d65dcc482459a694b0ade32fc071504f64a009a2c565"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d8997b528fdefae75024c9bf9d7852b432ea8a62792755ac12bcd2db454da594"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.audio-deepfake","label":"音频深度伪造检测"}]
paper_digest_primary_method: "混合专家模型"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 隐藏音频域路由的全类型伪造检测解读

> 英文题目：*Hidden-Domain Routing for All-Type Audio Deepfake Detection*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836630`
> DOI：`10.1145/3767308.3836630`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836630) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2608.00493v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [音频深度伪造检测](/audio-research-portal/papers/?concept=task.audio-deepfake)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.8/10 | 技术严谨 6.7/10 | 实验充分 7.8/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.2/10

固定评分档：6.0–7.4 | 文档类型：系统技术报告

## 👥 作者与机构

- Yifan Gao：OPPO, AI Center, Beijing, China
- Yao Tian：OPPO, AI Center, Beijing, China
- Hongbin Suo：OPPO, AI Center, Beijing, China
- Haonan Lu：OPPO, AI Center, Shenzhen, China

## 📌 核心摘要

**问题与瓶颈：** 全类型音频伪造检测要求对一段可能为语音、环境声、歌声或音乐的输入直接输出真或伪标签，且推理时不提供音频类型。困难在于四类音频声源结构与时间组织不同，面向语音优化的自监督表示与面向通用音频的表示各有所长，同一检测分数在不同类型下决策含义不同，共用单一分数空间易在非语音域失效。官方以每类真伪两类 F1 的平均为类型宏平均 F1，再对 4 类无加权平均为 Track2 Macro-F1，分布不均时更需类型细分报告。论文将共享二分类标签但表示几何与分数行为随隐藏类型变化的设置称为隐藏音频域条件，恢复类型成为解释分数的前提。

**核心思路与方法架构：** 与单模型直接判真伪的最接近基线相比，实质增量是先用音频类型路由显式恢复隐藏域，再在选中分支内用分支本地阈值解释专家分数，仍保留阈值化二分类决策。以一段环境声长片段为例，系统截取前 6 秒送入 AudioType-BEATs-6s Router，该路由冻结 BEATs 嵌入，仅训练隐藏维度 256 的两层多层感知机输出 4 类概率并取最大者选中声音分支。路由概率向量不再参与真伪判别，声音与音乐分支调用 SoundMusic-EAT Expert 给出单段 10 秒分数，并与辅助 Singing-EAT Expert 预测按或伪规则融合，即任一专家判伪则终判为伪，仅当两者皆判真才判真。语音分支调用 XLS-R-300M 前端加 AASIST 后端的 Speech-XLSR Expert 并使用 4 秒裁剪，歌声分支调用 EAT-large 前端的 Singing-EAT Expert，各用 5 个时间裁剪独立判别，仅当 5 个裁剪全判真才判真，否则判伪。该设计把分数解释限定在同域分布内，直击跨域分数语义漂移，按原文为整段裁剪推理，未声称流式或严格因果。

**关键实验与核心代价：** 在 AT-ADD Track2 终评全量集上，本文路由系统 Track2 Macro-F1 为 96.10%，高于最强官方基线 FT-XLSR-AASIST 的 79.47%。在 Progress 反馈子集上，路由系统 Macro 为 96.29%，高于最优单专家 Singing-EAT Expert 的 92.79%，独立专家终评分数未公开故不与终评直接对比。同一 Progress 子集上 Speech-XLSR Expert 在语音上 Macro-F1 为 86.41% 而在音乐上仅为 65.86%，SoundMusic-EAT Expert 在声音上为 97.70% 而在语音上为 79.79%，呈现域特异互补。终评类型细分中语音 Macro-F1 为 88.07%，低于声音的 98.18%、歌声的 99.07% 与音乐的 99.08%，为主要瓶颈。本工作为真伪判别，未设人工主观听测，指标均为越高越好，原文未提供 RTF、时延或显存实测，按原文推理流程的额外计算来自 5 裁剪重复推理与双专家融合。

**适用边界与深读导览：** 结论成立依赖闭轨条件与开发集调定的分支本地阈值，终评为样本级盲测仅返回聚合分，无法验证逐样本路由正确性与生成器级误差归因，首段 6 秒截断对长音乐与环境声的代表性未经隔离验证。语音域显著落后表明当前分支解释在语音伪造线索上仍不足，跨库或未知生成器的泛化未被证实。深读可沿路由误差如何经全伪敏感的 5 裁剪与或伪规则传导并放大假阳性，核查分支阈值选择与互补增益的真实来源。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 隐藏音频类型为何让真假判定变难

全类型音频伪造检测要求对一段可能来自语音、环境音、歌声或音乐的输入给出二值真假判定，且推理时不提供音频类型标签。官方评测对每种类型分别计算真类与假类 F1 的平均得到类型级 Macro-F1 ，再对 4 种类型取无加权平均得到 Track2 Macro-F1 。本文把该协议表述为隐藏音频域条件下的二值检测，共享的真假标签背后是随类型变化的表征结构与检测分数行为，同一分数在不同域具有不同决策语义。

为理解类别不均衡与时长差异带来的评测偏置，先查看官方训练集与开发集按类型的样本量与平均时长统计。该表列出总片段数、真假划分以及 4 种类型各自的片段数与秒级均值，有助于判断大样本语音域与小样本音乐域在汇合总分中的权重问题，以及长短时结构对窗口选择的约束。

| Split | Total | Real | Fake | Speech Clips | Speech Mean | Sound Clips | Sound Mean | Singing Clips | Singing Mean | Music Clips | Music Mean |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Train | 146,781 | 33,150 | 113,631 | 49,575 | 5.23 | 39,840 | 8.72 | 36,000 | 5.28 | 21,366 | 10.04 |
| Dev | 91,069 | 19,476 | 71,593 | 49,734 | 5.34 | 19,929 | 8.72 | 16,000 | 4.94 | 5,406 | 10.04 |

训练集共 146,781 个片段，其中真 33,150 个、假 113,631 个，语音 49,575 个平均 5.23 秒，环境音 39,840 个平均 8.72 秒，歌声 36,000 个平均 5.28 秒，音乐仅 21,366 个但平均 10.04 秒。开发集共 91,069 个片段，真 19,476 个、假 71,593 个，各类型均值与训练集接近，语音 49,734 个平均 5.34 秒，音乐 5,406 个平均 10.04 秒。这种类型与真假双重不均衡说明按样本汇合的总分会掩盖小域弱项，必须按类型分别报告并取等权平均。

单一分数空间难以同时适配 4 种声学结构。语音自监督表示如 wav2vec 2.0 与 XLS-R 面向口语优化，而 BEATs 与 EAT 面向更广的声学事件学习。语音、环境音、歌声与音乐在声源结构与时间组织上不同，生成样本留下的检测线索也不同，检测器相关线索与分数分布随域变化。因此系统先恢复缺失的音频类型，再在对应分支内解释分数，把类型作为显式条件。

### 先恢复类型再解释分数的路由流程

给定输入波形 \(x\) ，路由器输出 4 种类型的概率 \(R_{z}(x)\) ，其中 \(z\) 取自集合 \(Z\) ，包含语音、环境音、歌声与音乐。取最大概率对应的类型作为估计 \(\hat{z}\) ，恰好激活一个分支，其余分支保持不活跃。被选分支使用固定的检测器集合 \(M_{\hat{z}}\) 与确定性映射 \(g_{\hat{z}}\) ，把集合内每个检测器经阈值比较得到的二值预测 \(d_{m}(x)\) 融合为最终标签 \(\hat{y}\) 。路由器概率向量不再参与真假判定，只承担域条件恢复职责，阈值比较的对象是分支内分数而非跨域统一分数。

#### 路由恢复与分支专家的职责分工

音频类型路由器为基于 BEATs 的四分类器，输入窗口为 6 秒。较长音频仅截取前 6 秒送入冻结的 BEATs 嵌入提取，两层多层感知机头隐藏维度为 256，丢弃率为 0.3，以类别加权交叉熵学习音频类型恢复。优化采用 Adam，学习率为 \(10^{-3}\)，权重衰减为 \(10^{-4}\)，批量为 4,096，共 15 轮，以开发集四类 Macro-F1 最高者选检查点。该目标只恢复隐藏域，不优化真假判别，推理时仅用首位类型选择分支，不复用概率向量参与融合。

语音分支选用语音专家，其前端为 XLS-R-300M，后端为 AASIST 结构，训练裁剪为 4 秒，推理对 5 个时间裁剪独立打分。环境音与音乐分支以通用音频专家为主专家，歌声分支以歌声专家为主专家，两者前端均为 EAT-large，后端均为 AASIST 结构，训练随机裁剪为 10 秒。训练混合不同，语音侧含编解码增强与合成伪影仿真，通用侧含全类型混合与音乐上采样，歌声侧为非语音均衡混合，三者均为二值真假目标，与路由器的四类类型恢复目标互不混用。

#### 阈值标定与推理融合的执行顺序

各分支阈值在对应类型的开发子集上分别选择，使该类型的类型级 Macro-F1 最大。语音分支用语音专用阈值对 5 个时间裁剪独立判定，仅当 5 个裁剪全部判真时最终判真，若任一裁剪判假则最终判假。歌声分支用歌声专用阈值执行相同的 5 裁剪全真合取。环境音与音乐分支各用对应子集选出的阈值，先得路由主专家与辅助歌声专家的两个预测，再执行或假融合，任一专家判假则最终判假，仅当两个专家同时判真才判真。

需区分路由选择与分支内融合，路由是在 4 个分支间一选一，融合是在已选分支内合并多个预测，不产生第二个路由分支。也需区分宏平均与按样本汇合，Track2 分数为 4 个类型级 Macro-F1 的无加权平均，小样本音乐域与大样本语音域权重相等。训练时使用随机裁剪学习表示，推理时使用确定性多裁剪或单分数判定，不存在反向采样过程，前者优化参数，后者只做阈值比较与逻辑合并。

### 语音专家与通用音频专家的分工及分支内判定

路由系统包含一个音频类型路由器与三个检测专家，分别为语音专家、通用音乐环境音专家与歌声专家。路由器给出隐藏类型的最优估计并只激活一个主分支，其余分支保持不活跃。辅助专家的参与发生在最终融合阶段，不形成新的路由选择。训练阶段学习类型恢复与真假判别各自目标，推理阶段先恢复域条件再在域内解释分数，两者方向不可互换。

#### 语音分支的表示分工与执行过程

语音分支选用语音专家，由 XLS-R-300M 前端与 AASIST 后端组成并采用 4 秒时间裁剪。该表示面向口语结构优化，负责在语音域内解释分数。前端提供跨语言语音先验，后端建模谱时伪造痕迹，两者搭配使口语颤动与通道失真更易被分支阈值捕捉，新增作用在于稳定语音域内的分数语义，避免直接沿用通用音频分数。

训练使用官方训练音频并叠加编解码增强、 RawBoost 与 SSI 风格增强，还对真实语音施加信号级变换以模拟合成伪影与重放通道失真，所得样本作为增强假样本使用。优化采用 Adam ，学习率为 \(1.7136 \times 10^{-6}\) ，权重衰减为 \(5 \times 10^{-4}\) ，批大小为 24 ，共 20 轮，检查点按语音分支开发集类型级 Macro-F1 选择。推理时 5 个裁剪独立使用语音专用阈值判定，全真才真，任一假即假。原文只给出该合取逻辑，未披露阈值比较取等号归属，不可补为大于等于或大于。

#### 通用音频分支的混合差异与融合判定

环境音与音乐分支的主检测器为通用专家，歌声分支为歌声专家，两者共享 EAT-large 前端与 AASIST 后端结构。前者采用全类型混合并加大音乐采样，后者采用去除语音后在环境音、歌声与音乐间均衡的非语音混合。两者训练均使用编解码增强、二值真假目标与 10 秒随机裁剪。优化均采用 AdamW 与 OneCycle 策略，前端学习率为 \(10^{-5}\) ，后端学习率为 \(10^{-4}\) ，权重衰减为 \(10^{-2}\) ，批大小为 14 ，最多 50 轮，早停与检查点按开发集 Track2 Macro-F1 选择。

推理时通用专家对环境音与音乐分支输出单个 10 秒分数，歌声专家对歌声分支输出 5 个时间裁剪的独立预测并用歌声专用阈值判定，同样遵循全真才真逻辑。环境音与音乐分支的最终融合把路由得到的通用预测与辅助歌声预测结合，两个预测分别使用在对应类型开发子集上选出的阈值，遵循或假规则，假的判定优先于真。系统不含检索步骤，该融合为确定性规则融合，非相似检索重排。

这种分工对应表示先验的互补，语音专家擅长口语结构，通用音频专家擅长非语音长时结构。路由器先把隐藏类型显式化，各分支再用各自语义解释分数，避免把语音可靠的分数直接搬到音乐或环境音上使用。阈值按域分别估计，使分数到标签的映射与域条件保持一致，跨域直接比较原始分数不再具有可比性。训练学习分数边界，推理执行分支选择与阈值判定，两者不可混为一谈。

### 冻结边界、增强混合与阈值选择的训练配置

系统采用封闭赛道设置，训练混合比例、裁剪时长、检查点选择与分支阈值均在评测前仅用官方训练与开发资源固定，不引入外部数据。该约束决定了复现时的数据边界与调参空间，下述配置均在此边界内生效，任何更换数据来源的做法都需重新核对差值。

#### 路由器训练与冻结边界

AudioType-BEATs-6s 路由器是在冻结 BEATs 嵌入之上的两层多层感知机，隐藏维度为 256 ，丢弃率为 0.3 。训练使用官方训练集的音频类型标签与类别加权交叉熵，优化器为 Adam ，学习率为 \(10^{-3}\) ，权重衰减为 \(10^{-4}\) ，批大小为 4096 ，共 15 轮。检查点选择开发集上 4 类音频类型 Macro-F1 最高者。长于 6 秒的音频截取前 6 秒提取嵌入，冻结边界为 BEATs 参数不更新，只更新多层感知机头，梯度不流入表示主干。该一步运算只完成类型恢复，不参与真假判定。

#### 检测专家的优化配置与检查点依据

语音专家使用 Adam ，学习率为 \(1.7136 \times 10^{-6}\) ，权重衰减为 \(5 \times 10^{-4}\) ，批大小为 24 ，共 20 轮，检查点按语音分支开发集类型级 Macro-F1 选择。训练目标为二值真假判别，推理方向为 5 裁剪合取判定，两者分工不同，不可把训练损失直接当作推理融合权重。该对应关系明确了优化对象与执行顺序，避免把训练目标误作推理方向。

通用专家与歌声专家使用 AdamW 与 OneCycle 策略，前端学习率为 \(10^{-5}\) ，后端学习率为 \(10^{-4}\) ，权重衰减为 \(10^{-2}\) ，批大小为 14 ，最多 50 轮，早停与检查点按开发集 Track2 Macro-F1 选择。所有检测专家均在单张 L40S 上训练，路由器硬件细节原文未单独披露。按模型名核对，参数量冻结范围与耗时以原文为准，未披露项不猜补。

#### 封闭条件与推理执行边界

推理执行路径为确定性裁剪判定，无自回归采样步数，原文未披露延迟、首次触发时间、实时率与显存开销，也未披露采样率、帧率、码率与前瞻窗口，因此无法给出 1 秒输入的逐帧张量尺寸，只能说明分块与缓存方式未披露，复现时须沿用原文窗口与裁剪数。阈值按分支开发子集分别估计，比较符与取等归属原文未明确，不可自行添加，检索与融合亦需区分，系统只有规则融合而无检索重排。

### 路由几何、类型识别与官方总分的结果证据

评测要求提交二值真假标签，音频类型在推理时隐藏。对每个类型 \(t\) ，先算真类与假类的 F1 再取平均得到类型级 Macro-F1 ，即 \(MacroF1_t\) 为两者之和除以 2 ，最终 Track2 分数为 4 个类型分数的无加权平均。官方评测包含 Progress 子集与完整 Eval 集，前者为后者的反馈子集，最终排名按完整 Eval 计算。评测集在样本级盲测，参与者提交预测后只返回聚合分，开发集标签用于表征与分数解释分析，封闭条件下固定全部混合与阈值。

为检验路由器表示是否捕捉到音频域结构，原文用平衡采样在同一投影下比较开发集与终评集的分布，并报告采样主成分特征上的轮廓系数。开发集按真实类型着色，终评集按路由器预测类型着色，后者因无单样本真值不能作为独立验证。先看本次收到的路由域几何投影，再对照类型恢复的定量对比理解分离程度与交叉位置。

[![原论文 Figure 2：Router-domain representation geometry for AT-ADD Track2.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/88baabb3f09f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/88baabb3f09f/figure-1.png)

*论文图 1：开发集路由嵌入二维投影按真实音频类型着色的域分离与交叉情况（原论文 Figure 2）。*

子图 (a) 为开发集按真实类型着色，右上蓝色圆形为语音聚集，右下黄色三角为歌声聚集，两者在右侧形成上下相邻分区。左上粉色菱形为音乐成团，中部绿色方形为环境音成团，左下另有一小簇黄色三角歌声，绿色与粉色边界及底部蓝色与绿色交界处存在少量交叉。轮廓系数在采样主成分特征上为开发集真值 0.104 ，终评预测类型 0.084 。本次收到的原图仅完整显示子图 (a) ，子图 (b) 的终评路由预测分区无对应图像，不对其点分布做猜测，终评面板按原文仅为已部署路由的划分可视化，非独立的类型分离验证。

#### 路由器家族的类型恢复对比

在固定 6 秒输入窗口下比较不同表示家族的隐藏类型恢复能力，有助于确定最终路由器的表示先验。该对比的指标为 4 类音频类型上的准确率与 Macro-F1 ，评价对象是音频类型恢复而非真假检测，窗口与任务固定使家族间比较保持公平，优选者将作为路由检测器的路由器使用。

| Representation | Acc. (%) | Macro-F1 (%) |
| --- | --- | --- |
| W2V2/XLS-R | 97.91 | 95.78 |
| W2V-BERT | 97.58 | 95.71 |
| EAT | 98.92 | 98.02 |
| BEATs | 99.20 | 98.43 |

BEATs 以 99.20% 的准确率与 98.43% 的 Macro-F1 取得最强类型恢复，分别高于 EAT 的 98.92% 与 98.02% ，以及语音表示 W2V2 与 XLS-R 的 97.91% 与 95.78% 和 W2V-BERT 的 97.58% 与 95.71% 。该对比只评价音频类型恢复，不评价真假检测，优选的 BEATs 被用作最终路由检测器的路由器， 6 秒窗口接近语音与歌声均值并限制对长上下文的依赖。

#### 官方基线与路由系统的总分对比

下表汇总最强官方基线与路由系统在 Progress 与 Eval 上的 Track2 Macro-F1 ，数值与百分号同格书写，基线与可运行策略并列以保证公平比较。该表只含宏平均总分，类型内细节与独立专家互补放在表后段落展开，避免跨节反复引用同一数值，重点看终评增益与瓶颈分布。

| 系统 | Progress Track2 Macro-F1 | Eval Track2 Macro-F1 |
| --- | --- | --- |
| FT-XLSR-AASIST | 79.25% | 79.47% |
| Ours 路由系统 | 96.29% | 96.10% |

路由系统在 Progress 上为 96.29% ，在 Eval 上为 96.10% ，仅低 0.19 个百分点，相对 FT-XLSR-AASIST 的 79.25% 与 79.47% 提升 16.63 个百分点。按原文逐步验算宏平均，Eval 4 个类型分数 88.07% 、 98.18% 、 99.07% 与 99.08% 相加除以 4 得到 96.10% ，说明 Track2 为等权平均而非按样本量加权汇合。类型增益分别为语音 8.57 、环境音 31.36 、歌声 2.77 、音乐 23.80 个百分点，环境音与音乐边际最大。

Progress 阶段独立专家呈现域互补，Speech-XLSR 在语音最强，SoundMusic-EAT 在环境音与音乐最强，Singing-EAT 在歌声最强，路由选择使系统比最强独立专家高 3.50 个百分点。语音 Eval 为 88.07% ，明显低于其余三域的 98% 以上，为主要瓶颈，也说明 Track2 总分不能暴露弱域。评测全部为 Macro-F1 计算，无人工听测与神经代理分数对比，方差与置信区间原文未报告，未评测范围需谨慎外推。

### 盲评聚合分的边界与复现前提

终评在样本级盲测，组织方只返回聚合分，不释放单样本终评标签。因此混淆矩阵、生成器级别与逐错归因分析无法开展，终评几何面板按路由器预测类型着色，只能显示已部署路由的划分，不能作为独立的类型分离验证。开发集的表征几何、路由器家族探针、反馈子集组件结果与官方聚合分共同支撑域条件解释，结论限于聚合分比较。

#### 终评盲测带来的分析边界

在采样主成分特征上，开发集真实类型的轮廓系数为 0.104，终评预测类型的轮廓系数为 0.084，两者均取自降维前特征而非可视坐标距离。该数值仅说明类型相关聚集趋势，不构成跨集可比的分离度证明，分母与采样变化可能改变方向，不可据此单项归因。逐组核对时需分清样本次数、类型构成占比与按参考量计算的率，避免把合并趋势误作逐组结论。

在同一划分与同一指标下成对比较，路由系统在反馈子集的 Track2 Macro-F1 为 96.29%，终评全集为 96.10%，两者相差 0.19 个百分点。最强官方对照 FT-XLSR-AASIST 在反馈子集为 79.25%，终评全集为 79.47%。独立专家仅有反馈子集分数，其中歌声专家为 92.79%，通用音频专家为 92.66%，路由系统以 96.29% 超过其中较优者 3.50 个百分点。多分支与多阈值同变时不作单项归因，终评全集的独立专家分数缺失，故不推断终评侧的专家级排序。

#### 假设边界与复现前提

官方划分的类型均值时长差异明显，训练集中语音均值为 5.23 秒，歌声为 5.28 秒，环境音为 8.72 秒，音乐为 10.04 秒，开发集对应为 5.34 秒、4.94 秒、8.72 秒与 10.04 秒。样本构成亦不均衡，训练语音为 49,575 个，音乐为 21,366 个，开发语音为 49,734 个，音乐为 5,406 个，真假标签中假样本同样占多。6 秒窗口贴近语音与歌声均值，可减少对长音频上下文的依赖，但跨时长与跨信道部署效果仍未经验证。

终评全集的类型级 Macro-F1 为语音 88.07%、环境音 98.18%、歌声 99.07% 与音乐 99.08%，语音明显低于其余三域。相对终评全集最强官方对照 FT-XLSR-AASIST 的 79.50%、66.82%、96.30% 与 75.28%，四域分别高 8.57、31.36、2.77 与 23.80 个百分点，其中环境音与音乐增益最大，歌声因对照已强而增益最小。该对比限定在同一终评全集与同一类型级指标下逐组成立，不可将平均增益 16.63 个百分点误读为各域等幅提升。

复现前提为封闭赛道，仅用官方训练与开发资源固定混合、裁剪、检查点与阈值，所有检测专家均在单张 L40S GPU 上训练。所给材料未见附录，原文未披露采样率、帧移与完整张量尺寸，推理延迟、实时率与显存开销亦未披露。本次未收到可验证的作者资源，不能声称代码、权重或数据已公开，是否可直接运行需以官方发布为准。

综合来看，先恢复隐藏音频域再在分支内解释检测分数，路由系统在非语音域表现强而语音仍为瓶颈。类型级报告揭示了总分掩盖的弱域，表明等权宏平均对小域公平但也要求各域均衡提升。该思路为全类型伪造检测提供了域条件表示与分支阈值解释的工程选型依据，后续可在语音建模与跨域校准上继续改进。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、通道数、特征维度、码率与前瞻延迟。已披露窗口为路由 6 秒，语音专家 4 秒裁剪，通用音频专家训练 10 秒随机裁剪，推理语音与歌声各用 5 个时间裁剪，环境音与音乐分支用单个 10 秒分数，实时率与显存占用原文未披露。
- **训练与评测数据**：训练与评测使用 AT-ADD Track2 官方划分，训练集 146,781 个片段，真 33,150 个、假 113,631 个，语音 49,575 个平均 5.23 秒，环境音 39,840 个平均 8.72 秒，歌声 36,000 个平均 5.28 秒，音乐 21,366 个平均 10.04 秒。开发集 91,069 个片段，真 19,476 个、假 71,593 个，终评含 Progress 反馈子集与完整 Eval 集。
- **算力与训练耗时**：所有检测专家均在单张 L40S GPU 上训练，路由器硬件细节原文未单独披露。训练以轮数计，路由器 15 轮，语音专家 20 轮，通用音频专家最多 50 轮，整批耗时与单条时延原文未披露。
- **核心超参数与配置**：路由器为两层多层感知机，隐藏维度为 256 ，丢弃率为 0.3 ，优化器为 Adam ，学习率为 \(10^{-3}\) ，权重衰减为 \(10^{-4}\) ，批大小为 4,096 ，目标为类别加权交叉熵。语音专家使用 Adam ，学习率为 \(1.7136 \times 10^{-6}\) ，权重衰减为 \(5 \times 10^{-4}\) ，批大小为 24 。通用音频专家使用 AdamW 与 OneCycle 策略，前端为 \(10^{-5}\) ，后端为 \(10^{-4}\) ，权重衰减为 \(10^{-2}\) ，批大小为 14 。
- **推理速度与部署开销**：推理为确定性裁剪判定，语音与歌声各评估 5 个时间裁剪并执行全真合取，环境音与音乐结合路由主预测与辅助预测执行或假融合。阈值按类型分别在开发子集上选出，采样步数、延迟、实时率、吞吐与显存占用原文未披露。
- **开源产物与协议状态**：原文未披露代码、权重、数据下载与演示链接的公开状态，本次未收到可验证的作者资源，不能声称已公开或可直接运行，复现需以官方发布为准。
- **附录与补充材料要点**：所给材料未见附录。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（系统技术报告）：创新 16% · 严谨 14% · 实验 20% · 清晰 8% · 影响 16% · 复现 6% · 工程 20%（开源上限加分 +0.6）

- 核心优势：终评 Track2 Macro-F1 达 96.10% 较最强基线 FT-XLSR-AASIST 的 79.47% 提升 16.63 个百分点，声音 98.18% 音乐 99.08% 等非语音域增益显著。

- 核心优势：BEATs 路由四分类准确率 99.20% 与 Macro-F1 98.43% 双列最高，Progress 路由 96.29% 高于最优单专家 92.79% 验证互补，唯 Progress 歌声 99.28% 略低于单专家 99.37% 构成例外。

- 主要短板：终评语音 Macro-F1 仅 88.07% 显著低于非语音三类且终评仅返回聚合分无法验证逐样本路由正确性，首段 6 秒截断代表性未经隔离验证。

- 主要短板：分支本地阈值具体数值与比较符及短于 6 秒音频处理未说明，专家总参数量与冻结边界不明，音乐开发仅 5406 片段存在过拟合风险。

- 主要短板：原文未提供 RTF 时延或显存实测，5 裁剪重复推理与双专家或伪融合额外计算仅定性提及而未量化。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
