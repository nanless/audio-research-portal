---
title: "Developing Zila: A Spoken Language Resource for the Endangered Slovenian Gail Valley Dialect"
date: 2026-11-28
draft: false
description: "针对标准斯洛文尼亚语资源无法覆盖极濒危盖尔谷方言的问题，Zila 通过社区协作采集 100.5 小时人工转写语料并制定专用转写规则，以冻结标准模型直接解码量化出 WER 从 5.75% 升至 80.78% 的严重失配，代价是老年偏置取样与尚无方言微调验证。"
tags: ["数据集", "数据集构建", "口音与方言", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "Zila 濒危盖尔谷方言语音资源的构建与标准模型失效验证"
paper_digest_original_title: "Developing Zila: A Spoken Language Resource for the Endangered Slovenian Gail Valley Dialect"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.262"
paper_digest_workbench_source_sha256: "084925f2a7e7c99aec3cc18922161d0aa2b0e2de997cbbd7922f599f62332050"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.262/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.262.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对标准斯洛文尼亚语资源无法覆盖极濒危盖尔谷方言的问题，Zila 通过社区协作采集 100.5 小时人工转写语料并制定专用转写规则，以冻结标准模型直接解码量化出 WER 从 5.75% 升至 80.78% 的严重失配，代价是老年偏置取样与尚无方言微调验证。"
paper_digest_reader_sections: [{"heading":"标准语料为何覆盖不了盖尔谷方言的濒危语音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Zila 百小时语料的采集转写流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"盖尔谷方言偏离标准语的语音与词汇特征","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"切分规模与训练测试集声学一致性","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"标准语识别器在方言测试集上的量化失效","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"年龄偏置、复现前提与方言建模选型","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Andrej Zgank"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Gregor Donaj"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Urh Kolaric"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Usi Sereinig"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Tatjana Koren-Zwitter"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Sanja Boto"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Sabina Zwitter-Grilc"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Jasna Vidinic"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Darinka Verdonik"}]
paper_digest_abstract_sha256: "60aefa503f5c743b0fdec1b6dc27a11aef19510ed93e5dfaf8b054e3fdf98496"
paper_digest_sidecars: {"citation.bib":{"sha256":"d88194713e9cff733e59df1bbd75ad6814d7810217f2be626ba241fecca2114a","url":"/audio-research-portal/client/papers/2026-11-28/conference-3bd52491385e4c08ef6d7ea2/citation.bib"},"citation.json":{"sha256":"3ca29d99b8c603cfa393165509fff2dd2dfd40a09414c82d01af85653cce2e49","url":"/audio-research-portal/client/papers/2026-11-28/conference-3bd52491385e4c08ef6d7ea2/citation.json"},"citation.ris":{"sha256":"29bf55ddeff17c90286fcaece26222b6480397cc22016572a7c37bdf63513a8a","url":"/audio-research-portal/client/papers/2026-11-28/conference-3bd52491385e4c08ef6d7ea2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"26b4de75352fb815f8b887a4c7ab5c2606f9b8f10ff3f24882f2e913e477da13","url":"/audio-research-portal/client/papers/2026-11-28/conference-3bd52491385e4c08ef6d7ea2/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.262"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.262"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.262"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.262/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.262.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "992d7aa7c7e84fd71b30b1f2c41ed67f7a55477fcced4c58e451af640c361705"
paper_digest_api_reader_plan_sha256: "a55b3131a5587184dfbdbc49b849821e7236eca90216d2c19075f42713d95b26"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "78663209b638403ecad03034636c62d8bbf803049e724d7f03e9d0a1ba8e259e"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "515447fd1866c0da08496208c04d5a798aca76b71074ffa6be8e1fe234fabf8a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a36f5120f850a68738edfb5adcc451e79d2be6b90fe2759f1636eaa8b54264e9"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "04a1ef00602041869c3bcaa988b50f15141a85113e981bd05df349a5a9fe1012"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.accent-dialect","label":"口音与方言"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 Zila 濒危盖尔谷方言语音资源的构建与标准模型失效验证

> 英文题目：*Developing Zila: A Spoken Language Resource for the Endangered Slovenian Gail Valley Dialect*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.262`
> DOI：`10.18653/v1/2026.lrec-1.262`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.262/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.262.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[口音与方言](/audio-research-portal/papers/?concept=setting.accent-dialect)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.1/10** | 创新 7.0/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Andrej Zgank：机构信息未能从会议 PDF 纯文本可靠映射
- Gregor Donaj：机构信息未能从会议 PDF 纯文本可靠映射
- Urh Kolaric：机构信息未能从会议 PDF 纯文本可靠映射
- Usi Sereinig：机构信息未能从会议 PDF 纯文本可靠映射
- Tatjana Koren-Zwitter：机构信息未能从会议 PDF 纯文本可靠映射
- Sanja Boto：机构信息未能从会议 PDF 纯文本可靠映射
- Sabina Zwitter-Grilc：机构信息未能从会议 PDF 纯文本可靠映射
- Jasna Vidinic：机构信息未能从会议 PDF 纯文本可靠映射
- Darinka Verdonik：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 斯洛文尼亚语属南斯拉夫语支低资源语言，既有口语资源多覆盖标准语日常交流，而全语区有 51 种方言与次方言，方言语音在现有资源中基本缺位。Gail Valley 方言属 Carinthian 斯洛文尼亚方言群，核心区位于奥地利 Carinthia 南部 Feistritz an der Gail / Bistrica na Zilji 一带，是极西北边缘最古老且最濒危的变体之一，当地斯洛文尼亚少数民族仅占 5% 至 10%，保存完好的潜在发音人估计不足 1,000 人。任务输入为单通道语音波形，输出为文字转写，现有标准语自动语音识别难以处理鼻元音残留、辅音丛、词缀变体、双元音化、非重读 o 变 a 及大量德语借词带来的声学音系与词边界偏离，导致方言场景识别失效并加剧遗产流失。

**核心思路与方法架构：** 与沿用广播与议会标准语的 Artur 资源路线相比，实质增量是以社区协作重建濒危方言采集与转写链路，保留标准正字兼容的同时新增单层扩展正字规则逐词保留方言形态句法与音系特征。语音经 FTP 服务器按录制者、转写者与管理员分权汇交，优选 16 位整型脉冲编码调制（PCM）、单通道、16 kHz 采样率格式，人工试听检查整体音质与语音清晰度，低电平或强噪声文件剔除后进入 Transcriber 1.5.1 工具。以田野录音为例，语音按约 0.2 秒及以上停顿切分，避免过短或过长切分，超 1.5 秒长停顿与长段不可懂语音独立成段，每段绑定唯一说话人标识并区分重叠话音的首位与次位说话人，转写保留方言词形、犹豫、填充、假启动及笑声咳嗽等事件标记，两名语言学家合议统一表示并做技术合规复核，直击模拟磁带转制设备难寻、老录音信噪比低与老年发音人占比高的根因。

**关键实验与核心代价：** 在未对 Gail Valley 方言做任何训练或微调、仅用 Zila 测试子集做零样本测试的设置下，以同一套 WeNet 框架 Transformer 结构斯洛文尼亚语自动语音识别（ASR）系统在 Artur 测试集上的结果为最强可比基线，词错率（WER，越低越好 ↓）从 Artur 测试集的 5.75% 变为 Zila 方言测试集的 80.78%，Zila 方言测试集的 WER 高于 Artur 测试集的 WER。同一设置下字错率（CER，越低越好 ↓）从 Artur 测试集的 1.87% 变为 Zila 方言测试集的 42.10%，Zila 方言测试集的 CER 高于 Artur 测试集的 CER，误差分析指向重音音素被映射到宽声学类别及词边界差异。训练与测试子集声学分布基本一致，平均时长分别为 4.64 秒与 4.67 秒，均方根幅度均为 0.056，信噪比分别为 31.04 dB 与 30.82 dB，削波比分别为 0.017 与 0.015，28,922 个切分中最长为 22.84 秒，转写共 297,000 词与 27,200 个不同词，主导代价是人工逐词转写与高龄语音可变性，30 位 65 岁以上发音人中最年长 95 岁，平均口音保留评分为 2.91 分。

**适用边界与深读导览：** 结论成立前提限于核心村镇保存完好的双语老年发音人为主的 100 小时资源及标准语模型零样本直接测试，未覆盖青年发音人、Rosen Valley 过渡变体、意大利 Val Canale 分布及实时部署噪声与信道失配。测试子集为随机选取的 10% 约 2,893 条录音，未显式隔离说话人与录音会话。深究分段规则与资源构成可查阅下文方法概述和架构，声学平衡与识别退化细节可对照下文实验结果两表与细节详述的模型配置。

## 🔗 开源与复现资源

- 论文所列链接：<https://www.clarin.si/repository/xmlui/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 标准语料为何覆盖不了盖尔谷方言的濒危语音

#### 少资源背景与三阶段演进

斯洛文尼亚语属于斯拉夫语系南斯拉夫语支，使用人口约 2,500,000 人，其中约 2,000,000 人居住在斯洛文尼亚境内。由于使用者基数小，大规模建设的经济动力不足，其语音资源体量长期比英语、汉语和西班牙语小约一个数量级。系统性建设始于 20 世纪 90 年代初期，大体分为 3 个阶段。1990 年至 2003 年以孤立词与连续语音为主，电话与录音室分别建库，单库约 10 小时至 20 小时。2004 年至 2018 年转向广播新闻与公共演讲，单库增至 30 小时至 100 小时。2019 年起在 RSDO 框架下启动 1,000 小时 Artur 计划，而主流语言同类资源已达 10,000 小时至 100,000 小时。

#### 濒危分布与方言特点

斯洛文尼亚语内部拥有 51 种方言与次方言，极端情况下不同方言使用者之间难以互懂。盖尔谷方言属于卡林西亚方言群，被视为最古老且最濒危的变体之一，分布于斯洛文尼亚语区极西北边缘。Zila 聚焦奥地利卡林西亚南部费斯特里茨一带，核心覆盖比斯特里察及周边市镇，向东在法克湖附近逐渐过渡为罗森谷方言。当地斯洛文尼亚少数族群仅占人口 5% 至 10%，近百年数量锐减，保存完好的潜在发音人估计不足 1,000 人。方言长期与德语接触，还吸收了部分意大利语借词，词汇与标准语差异明显。

#### 保存目标与标准语失配

Zila 项目的首要目标是保存该方言的语言与文化遗产，同时提供可用于语音技术研发的资源。第一阶段建设 100 小时级人工转写语音库，计划经 CLARIN.SI 免费开放。第二阶段希望发展方言自动语音识别，用于方言学习与向标准斯洛文尼亚语转换等服务。采集先汇聚区域媒体与民族志档案馆藏，再由当地斯洛文尼亚文化协会协助在盖尔谷社区开展田野录音，社区在寻找发音人与组织录制中发挥关键作用。多源异质音频来自媒体档案与田野录音，最终形成 100.5 小时转写语料、专用转写规则与一次标准识别器的初步验证。

已有斯洛文尼亚语料以标准语朗读、广播、议会辩论和公开演讲为主，虽然包含少量非标准与自发样本，但主体仍是标准斯洛文尼亚语，尚无包含大量方言语音的公开资源。Artur 库已覆盖朗读、媒体、非公开交谈与议会辩论等类型，并在深度学习模型中取得与同等复杂度英语系统可比的效果，但体量仍小约一个数量级。方言在声学语音与词汇形态上偏离显著，直接套用标准模型会遭遇系统性失配。Zila 围绕这一矛盾组织采集与转写，并以标准识别器在方言上的表现量化失配程度及其成立前提。

### Zila 百小时语料的采集转写流程

为覆盖不足 1,000 人的分散老年群体，项目同时挖掘历史馆藏与开展田野录音。馆藏来自 ORF Kärnten 等区域与国家媒体、民族志档案与媒体出版方，田野部分在发音人私人环境中完成，招募高度依赖当地文化组织 Slovensko prosvetno društvo Zila。下图先定位核心采集区，有助于理解后文为何说话人数量受限而口音保持度极高。

[![原论文 Figure 1：Gail Valley region, where the speakers where recruited – the area marked with light green.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/cbd5b4612908/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/cbd5b4612908/figure-1.png)

*论文图 1：盖尔谷核心采集区地图，绿色椭圆标示保存最完好的方言使用范围（原论文 Figure 1）。*

该地图底图来自 OpenStreetMap，北侧标注 Austria，南侧并列 Italy 与 Slovenia，紫色折线为国界。西部绿色椭圆为本次招募核心区，覆盖 Feistritz an der Gail / Bistrica na Zilji、Achomitz / Zahomec 与 Draschitz 一带。椭圆以东经 Gailitz 与 Arnoldstein 向 Oberschütt 等村镇延伸，河流与橙色道路线显示盖尔河走向。这一狭窄取样保证了方言一致性，也直接导致可用发音人池很小。

不同来源音频质量差异明显。50 年以上历史磁带与录像带需先解决播放设备问题，且信噪比、背景噪声与频率特性普遍弱于近期录音。田野多用数字录音笔与智能手机，每次会话记录设备与环境以备质量分析。上传首选 16 位有符号整数 PCM、单通道、采样率 16 kHz。文件经人工试听剔除音量过低或噪声过大者，服务器按采集、转写与管理分权，覆盖写自动改名防误删，仅管理员可删除。

教学例子：取 1 秒 16 kHz 单通道样本，原始波形对应 16,000 个采样点。Zila 不直接送入识别器，而是先经人工质检，再按约 0.2 秒以上停顿切分为转写单元，过长或过短则人工调整，1.5 秒以上长停顿与长时间不可懂段独立成段。转写采用单层扩展正字法，以 Transcriber 1.5.1 保证文字与音频精确对齐，逐段标注说话人编号，重叠语音区分第一与第二说话人。原文未披露识别前端帧长与特征维度，此处仅追踪至切分文件层级。

推理与部署层面，本文仅做冻结模型的离线整句解码，未涉及自回归流式分块、前瞻窗口、缓存与采样步数，也未报告延迟与实时率。训练目标与参数冻结边界同样清晰，通用模型参数全部冻结，Zila 数据不参与梯度更新，仅用于测试。这种零微调设定放大了失配，但恰好能量化方言距离的上限。

### 盖尔谷方言偏离标准语的语音与词汇特征

盖尔谷方言保留了 6 世纪至 8 世纪古斯拉夫语的多处痕迹。鼻元音残留表现为 [en, on]，如 srenča 对应标准语 sreča，obronč 对应 obroč。辅音丛保留 [dl, tl]，如 vidle 对应标准语 vile。前缀 *vy 实现为 [bə] 或 [bi]，如 bəlengu sən se 表示出生，bivaž 表示春天。这些对应关系说明方言与标准语之间并非简单口音差异，而是历史音变路径不同。

元音系统包含长短 [a, e, i, o, u]、开闭 [e, ɛ, o, ɔ] 与中元音 [ə]，并伴随显著双元音化，如 e 向 iə 与 eə 分化，o 向 uə、oə 与 uo 分化。非重读或短重读 [o] 变为 [a] 的 akanje 现象突出，如 pod goro 变为 pad garo，dolina 变为 dalina。辅音与响音经历多轮浊化与腭化，l 在 [a, o, u] 前变为双唇 [v]，如 šla 变为 šva，k 在前元音前变为 č，如 kikla 变为 čikla。

其余辅音交替同样密集，k 在位置格 [e] 词尾前变为 c，如 v potoce，h 在 [i, u] 前变为 š，如 hiša 变为 šiša，g 在 [e, ə] 前变为 j 或 ž，如 noge 变为 nuəjə，词尾 m 变为 n，如 vem 变为 viən，唇齿 [v] 常发为爆破 [b]，如 krave 变为 krabe，词首 [j] 与 [v] 常脱落，如 jesti 变为 estə。基础词汇多与标准语完全不同，如 žabaritə 表示说话，另有大量 10 世纪至 13 世纪德语借词与意大利语借词。

为此项目制定了单层扩展正字法，逐词按方言发音转写并保持形态句法原貌，犹豫、填充、假起与口误均逐字保留。标点遵循标准正字法但剔除转写工具不支持的符号，笑声、咳嗽与背景噪声记为事件，不可懂段与截断词分别标记，敏感个人信息以方括号围起并在时间轴标注以便匿名化。全部转写由 2 名语言学家协商统一方言表示后再经技术合规复检。

教学例子：寓言 Mijalca majalca 的对照段为 V tistah časah sa sə vəčbart na goərah，对应标准语 V tistih časih so se večkrat na gorah，意为群山中常发生怪事。该段同时呈现鼻元音、双元音化与词形差异，可作为转写一致性核对的微型基准。读者可据此体会为何标准语词典与语言模型难以直接覆盖方言词形。

### 切分规模与训练测试集声学一致性

Zila 语料总量达 100.5 小时并配有人工转写，其中先期 63 小时中挑选 41 小时、共 123 个录音会话用于分析与初步识别验证。人工切分共产生 28,922 个音频文件，最长单段为 22.84 秒。训练与测试集按 90% 对 10% 划分，对应转写约 297,000 词，其中不同词形达 27,200 个，庞大词形变化反映了斯洛文尼亚语丰富的形态，尤其在方言中更为突出。

为确认划分是否均衡，原文计算了时长、RMS 均方根幅度、SNR 信噪比与削波率四项声学指标。下表列出训练集与测试集的平均取值，数值接近则说明两子集信号电平与噪声条件一致，可排除因切分质量不均导致的识别偏差。表中时长单位为 s，信噪比单位为 dB，均方根幅度反映平均能量，削波率低于 0.02 则表明不存在明显饱和失真。

| Set | Train | Test |
| --- | --- | --- |
| Duration | 4.64 s | 4.67 s |
| RMS | 0.056 | 0.056 |
| SNR | 31.04 dB | 30.82 dB |
| Clipping ratio | 0.017 | 0.015 |

两子集平均时长分别为 4.64 s 与 4.67 s，几乎一致，说明切分长度控制稳定。RMS 均方根幅度同为 0.056，SNR 信噪比分别为 31.04 dB 与 30.82 dB，信号电平与噪声特性高度可比。削波率分别为 0.017 与 0.015，均低于 0.02，证实不存在明显饱和。这一均衡性为后文识别对比提供了公平声学前提，排除了因某一子集质量更差而放大误差的可能。

转写文本的高不同词形数也预示了识别难度，标准语语言模型难以覆盖方言词形与词界差异。本次初步验证未在盖尔谷方言上做任何模型训练或微调，仅使用标准语模型直接解码，因此该子集划分仅用于测试，未涉及梯度更新与参数冻结边界。后续若开展微调，需重新考虑按说话人隔离划分，以避免随机切分带来的说话人重叠影响评估有效性。

若后续开展微调，需将 90% 对 10% 的随机划分改为按说话人隔离，并固定种子与会话边界，否则说话人重叠会高估泛化能力。当前 41 小时子集仅为临时划分，全量 100.5 小时仍在整理，复现时应以最终仓库版本为准，不宜将临时切分当作固定基准直接引用。

### 标准语识别器在方言测试集上的量化失效

初步验证采用基于 Artur 语料训练的通用斯洛文尼亚语识别系统，Artur 包含 1,000 小时朗读、媒体、议会与会话 4 类语音。系统基于 WeNet 框架，编码器为 12 块 Conformer，每块 4 个注意力头与 256 维输出，解码器为 6 块 Transformer，每块 4 个注意力头，优化器为 Adam。Zila 仅取 10% 测试子集共 2,893 条录音随机抽取，未按说话人或会话隔离，评估指标为 WER 词错误率与 CER 字错误率，数值越低越好。

评价先在 Artur 测试集上建立基线，再将同一冻结模型直接用于盖尔谷方言测试集，以量化重口音带来的退化。下表保留两行完整对照，列头单位为 %，数据格为原表数值，方向均为越低越好。该对比未引入方言语言模型，也未做声学微调，因此退化幅度可视为标准模型与方言距离的直接度量。

| Set | WER(%) | CER(%) |
| --- | --- | --- |
| Artur test set | 5.75 | 1.87 |
| Zila dialect speech | 80.78 | 42.10 |

通用模型在 Artur 测试集上 WER 为 5.75%，CER 为 1.87%，达到同等复杂度通用识别的正常水平。在 Zila 方言语音上 WER 升至 80.78%，CER 升至 42.10%，词级几乎失效而字级保留部分声学对应。误差分析表明，重口音音素常被映射到标准语中相近的大类音素，词界划分差异进一步推高词错误。WER 与 CER 的显著落差提示，字符与短语级联合评估及方言语言建模可能带来改善。

该结论成立依赖声学均衡与冻结解码两个前提，且存在多处未验证范围。原文未报告方差、置信区间与人工听测规模，也未提供神经代理分数对照，无法判断误差分布稳定性。随机划分未隔离说话人与会话，若存在说话人重叠，80.78% 的高误差仍说明失配严重而非评估偏易。原文据此认为 42.10% 的 CER 支撑了采集流程可产出可用语料，但声学与语言两类因素各自贡献尚无法分离。

### 年龄偏置、复现前提与方言建模选型

狭窄地域取样在保证口音纯正的同时引入了明显人口偏置，下表整理自原文 Table 2 的完整人口构成，列数与原表一致，取值为同格含单位写法。该分布解释了为何模型评估必须与部署条件区分看待，也为复现时核对说话人结构提供了基准。老年双语者占比较高，性别相对均衡但年龄跨度极大。

| 构成项目 | 取值 |
| --- | --- |
| 总说话人数 | 75 位发音人 |
| 盖尔谷方言说话人 | 65 位发音人 |
| 性别构成 | F: 35 位女性，M: 30 位男性 |
| 年龄范围 | 24 -- 95 岁 |
| 口音保持评分 | 2.91 分（1—3 分制） |

全库共 75 位说话人中 65 位使用盖尔谷方言，其余 10 位以标准语或其他方言承担采访者角色，语音量较少。性别为 35 位女性与 30 位男性，年龄跨 24 -- 95 岁，其中 30 位为 65 岁以上长者，最年长者达 95 岁。转写员主观口音保持评分为 2.91 分，除一人外均以该方言为母语且兼通奥地利德语。老年群体保存更完整但存在嗓音老化，年龄分布已偏离语音技术部署的最优区间。

复现需区分三件事：转写规范与切分流程有文字说明但无可直接运行的脚本，声学模型沿用第三方 WeNet 实现而非本项目新训权重，Zila 全库称将经 CLARIN.SI 免费开放但本文未给出可下载句柄与版本号。计算硬件、训练步数、推理时实时率、延迟与显存均未披露，随机划分未固定种子与说话人隔离方案。附录仅为参考文献，未提供补充消融或证明。

工程选型上，标准斯洛文尼亚语模型不可直接用于该方言任务，需开展方言声学微调或显式变体建模，并补足方言文本以训练语言模型。评估宜同时报告词级与字符级乃至短语级结果，避免单一 WER 掩盖部分声学匹配。采集层面，与 Slovensko prosvetno društvo Zila 等社区组织的协作是突破不足 1,000 人招募瓶颈的关键，老年私人环境录音需配套严格试听与匿名化。

本文未提供试听页，无法对照听感验证转写与音质，读者仅能依据信噪比与削波率推断可用性。工程上建议先小规模试听老年长句与重叠段，再决定是否投入大规模微调，避免在文本语料不足时盲目扩大声学训练。未来工作应优先验证微调收益与文本语料充分性，再谈部署。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：上传首选 16 位有符号整数 PCM、单通道、采样率 16 kHz，切分以约 0.2 秒停顿为单元，1.5 秒以上长停顿独立成段，分析子集平均时长 4.64 s 与 4.67 s，信噪比约 31 dB，削波率低于 0.02，帧长步长与 RTF 实时率原文未披露
- **训练与评测数据**：训练用 Artur 语料约 1,000 小时，含朗读、媒体、议会与会话四类标准斯洛文尼亚语，评测用 Zila 盖尔谷方言 41 小时分析子集，共 28,922 个文件，约 297,000 词，27,200 个不同词形，训练测试按 90% 对 10% 划分，测试取 2,893 条随机抽取
- **算力与训练耗时**：原文未披露具体 GPU 型号数量、训练步数与耗时，仅说明基于 WeNet 框架训练通用斯洛文尼亚语模型，Zila 本身无新模型训练阶段
- **核心超参数与配置**：编码器为 12 块 Conformer，每块 4 个注意力头与 256 维输出，解码器为 6 块 Transformer，每块 4 个注意力头，优化器为 Adam，其余学习率与批量大小原文未披露
- **推理速度与部署开销**：原文未披露 RTF 实时率、延迟、吞吐与显存占用，仅报告 WER 词错误率与 CER 字错误率，解码为离线整句方式，未说明流式分块与采样步数
- **开源产物与协议状态**：论文说明 Zila 全库将经 CLARIN.SI 免费开放，Artur 已在该仓库提供音频与转写，WeNet 为第三方框架，正文未给出本项目代码仓库与可直接运行系统
- **附录与补充材料要点**：原文无独立附录，参考文献后仅列语言资源引用，未来工作指向方言声学微调、语言建模与短语字符联合评估，文本语料充分性尚待确认

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.1/10** | 创新 7.0/10 | 技术严谨 6.6/10 | 实验充分 6.1/10 | 清晰度 6.9/10 | 影响力 5.3/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.262`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.262/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.262.pdf)
- DOI：`10.18653/v1/2026.lrec-1.262`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：针对保存完好潜在发音人不足1000人的极濒危Gail Valley方言建成100.5小时手动转写语料，填补51种方言资源空白。

- 核心优势：建立单层扩展正字逐词保留形态句法音系特征，配套FTP分权汇交、16kHz质检、0.2秒切分及双语言学家合议复核链路。

- 核心优势：以同一WeNet系统在Artur与Zila对照量化WER从5.75%到80.78%、CER从1.87%到42.10%的退化并核查训练测试声学平衡。

- 主要短板：测试子集约2893条录音随机选取未显式隔离说话人与录音会话，平衡性仅比较均值无分布与显著性检验，未来沿用存在泄漏风险。

- 主要短板：论文未提及代码与模型权重链接，训练超参解码配置与复现脚本均未说明，CLARIN.SI资源仅为未来开放承诺而无已确认公开产物。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
