---
title: "Automatic Speech Recognition for Documenting Endangered Languages: Case Study of Ikema Miyakoan"
date: 2026-11-28
draft: false
description: "针对仅剩约 1,300 名高龄使用者的池间宫古语，论文建成 6.33 小时三源语料并微调多语预训练模型取得最低 14.80% 字符错误率，在 121 个片段的人工对比中为两类标注人分别带来 19.38% 与 23.27% 的转写加速，但高词错误率与小规模评测限定了结论外推范围。"
tags: ["数据集", "SFT", "低资源", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "池间宫古语识别如何缓解濒危语言转写瓶颈"
paper_digest_original_title: "Automatic Speech Recognition for Documenting Endangered Languages: Case Study of Ikema Miyakoan"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.284"
paper_digest_workbench_source_sha256: "6b7e40433e4deb3fe18cee932b2b37bf3acb5c3dc625c3cd4e283d3446d450c8"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.284/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.284.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 5.8
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "针对仅剩约 1,300 名高龄使用者的池间宫古语，论文建成 6.33 小时三源语料并微调多语预训练模型取得最低 14.80% 字符错误率，在 121 个片段的人工对比中为两类标注人分别带来 19.38% 与 23.27% 的转写加速，但高词错误率与小规模评测限定了结论外推范围。"
paper_digest_reader_sections: [{"heading":"池间宫古语濒危格局与转写瓶颈为何需要语音识别","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"6.33 小时三源语料与双层切分标注如何建成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"为何选择微调多语自监督模型加逐帧解码","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"小参数模型为何在两种文字上同时取得最低字符错误率","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"识别草稿如何改变两类标注人的转写时间与分歧","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与可复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of Notre Dame"],"name":"Chihiro Taguchi"},{"affiliations":["National Institute for Japanese Language and Linguistics"],"name":"Yukinori Takubo"},{"affiliations":["University of Notre Dame"],"name":"David Chiang"}]
paper_digest_abstract_sha256: "c86264e37086dd55b611ac970342e7597b536319a0b8ea93207c83c1246888dd"
paper_digest_sidecars: {"citation.bib":{"sha256":"e0c6faf2c1050daaa4271b9ab04181d9d83fd866b6af7b280730bacca2099ad5","url":"/audio-research-portal/client/papers/2026-11-28/conference-df87ce0444c7ceed9078298c/citation.bib"},"citation.json":{"sha256":"e62f4dc481a233d30004cb9a9781f8f41a815687e760b181a8d7f7357fe7700e","url":"/audio-research-portal/client/papers/2026-11-28/conference-df87ce0444c7ceed9078298c/citation.json"},"citation.ris":{"sha256":"9fa9d12e8661ad966d66f624006c9ac1f0c8880648b1fec8a77fdefba5647226","url":"/audio-research-portal/client/papers/2026-11-28/conference-df87ce0444c7ceed9078298c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"51e5d359b4d962b301b619668316810bf9bf4e6b654422dd57cce63f57c5c7c8","url":"/audio-research-portal/client/papers/2026-11-28/conference-df87ce0444c7ceed9078298c/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.284"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.284"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.284"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.284/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.284.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "890d0c10e430afdf1a4d9b7da4061bea01f85e82971932f593be29e53d220157"
paper_digest_api_reader_plan_sha256: "78b0a32b20c058e4453530c2bbf58b0da383339bed9b384d531b0ab853c9f773"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1ec5923c0867b0297f9caf723c7c8b42d0151fe090e39d3f09742de134f10514"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "32d83e5a7f4360892576825a12dfa5b496d6faf948b5e40eeba4dbdad83d787c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "86fc92f24024bc7dd9cbcad9e228b8a73acc6d0b43b5216b1ba6df4908e1c3a6"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f2aa890037e575f76d6f73ebef1c65589c2a215bf8db14332a5edfe4960d0c99"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.sft","label":"SFT"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "SFT"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 池间宫古语识别如何缓解濒危语言转写瓶颈

> 英文题目：*Automatic Speech Recognition for Documenting Endangered Languages: Case Study of Ikema Miyakoan*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.284`
> DOI：`10.18653/v1/2026.lrec-1.284`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.284/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.284.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[SFT](/audio-research-portal/papers/?concept=method.sft)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.8/10** | 创新 5.4/10 | 技术严谨 6.6/10 | 实验充分 5.9/10 | 清晰度 6.9/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.2/10

排名：后50% | 文档类型：应用研究

## 👥 作者与机构

- Chihiro Taguchi：University of Notre Dame
- Yukinori Takubo：National Institute for Japanese Language and Linguistics
- David Chiang：University of Notre Dame

## 📌 核心摘要

**问题与瓶颈：** 池端宫古语伊池方言是日本宫古群岛的濒危琉球语，母语者约 1300 人且多为 60 岁以上，记录工作具有时间紧迫性。任务输入为近二十年野外录像转写的波形音频与词典朗读及有声书朗读，输出为发音忠实的假名或罗马字转写文本，需保留填充词、重复与语流变体并处理日语码转换与空格不定问题。现有文档流程依赖人工逐段听写，被称为转写瓶颈，而该语言此前无公开语音数据集与自动语音识别系统，音系与书写系统复杂且缺乏标准正字法，自回归解码器路线难以在极低资源下学习子词依赖。

**核心思路与方法架构：** 与同样微调预训练模型的更大基线相比，本文保留多语言自监督表示加联接时序分类（Connectionist Temporal Classification, CTC）逐帧解码的总体路线，增量在于选用更轻量的 300M 参数模型并系统对比假名与罗马字两种转写粒度。波形先经 wav2vec2 编码器得到帧级表示，再经新增的 CTC 层输出每帧词元预测，相同连续词元合并为字符序列，适合保留不流畅与填充词。词表按假名以莫拉为单位、罗马字以音素为单位构建，例如“じゃ”在假名模型中计为一个词元，“zy”在罗马字模型中计为一个音素词元。论文将 80% 数据用于训练、10% 用于验证、10% 用于测试，标注标签在预处理中移除，学习率设为 0.0003，训练 50 轮，推理侧将假名模型集成至语言标注软件 ELAN，在本地生成草稿转写，轻量模型占用约 1.2 GB，利于本地运行。

**关键实验与核心代价：** 在上述划分的同一测试集上，字符错误率（Character Error Rate, CER）罗马字下从 xls-r-1b 的 20.33 变为 xls-r-300m 的 14.80，低于 mms-1b 的 18.98，假名下从 xls-r-1b 的 24.07 变为 xls-r-300m 的 20.94，低于 mms-1b 的 21.86，方向均为越低越好，罗马字一致优于假名。词错误率（Word Error Rate, WER）仍处高位，罗马字下三模型分别为 64.99、76.73 与 73.87，假名下分别为 62.56、66.61 与 63.22，论文指出该语言词界不定因而参考价值有限。在 121 段共 217.64 秒的未标注录音有声段上，标注者 A 有草稿用时 9:43，低于无草稿时的 11:36，对应 +19.38% 增速，标注者 B 有草稿用时 25:00，低于无草稿时的 30:49，对应 +23.27% 增速。代价是 1B 参数模型训练超 50 小时且占用约 3.8 GB，轻量模型约 10 小时完成，验证曲线亦显示其收敛更快。

**适用边界与深读导览：** 结论成立前提是 6.33 小时语料以单一男性话者的半自发独白与词典朗读为主，仅含女性朗读的有声书 1348 秒，且采用特定音位假名正字法与确定性罗马字映射，未覆盖其他宫古方言与高噪声场景。人工加速证据仅来自两名日语母语但 Ikema 非母语者与同一录音的前后半段对照，允许预听且存在空格与后词汇形态音变的标注分歧。深究模型配置与数据划分可查阅下文方法概述和架构，核对完整数值与转写实例可查阅下文实验结果，复现超参与硬件条件可查阅下文细节详述。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/ctaguchi/ikema_asr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 池间宫古语濒危格局与转写瓶颈为何需要语音识别

池间宫古语是使用于日本冲绳宫古群岛的日语系琉球语，现存使用者仅约 1,300 人，且多为 60 岁以上长者。近期研究预测 30 年后当最年轻的活跃使用者达到 90 岁时，该语言将按联合国教科文组织标准进入极危等级。与南琉球语群之外的日语系语言相比，池间语基本无法互通。尽管已有描写语法与第三版词典，语言仍缺乏官方正字法，文献常用国际音标或罗马字转写，而社区更常用假名，词典据此定义了可确定性转换为罗马字的音位假名方案。下文树形图先定位池间语在语系中的位置，为理解语料稀缺性提供背景。

[![原论文 Figure 1：A classification of Japonic languages and Ikema’s position thereof.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/62b863720d54/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/62b863720d54/figure-1.png)

*论文图 1：日语系谱系树，标示池间语经琉球语南琉球语宫古语逐级细分的位置（原论文 Figure 1）。*

该树形图顶端为日语系，向下分为日语与琉球语两支，琉球语再分为南琉球语与北琉球语。南琉球语下设宏八重山语与宫古语，北琉球语下设奄美语与冲绳语。宫古语进一步细分为宫古、多良间、大神、伊良部与池间 5 个变体，其中池间以加粗显示。像素中连线均为细直线，无颜色区分，层级完全依靠位置表达。该图依据岛地与佩拉尔的分类，说明池间语处于多级细分的末端，数据自然稀少。

#### 村落分布与书写分歧

3 个池间语村落分别位于池间岛、宫古岛上的西原村与伊良部岛上的佐良滨村，地理分散增加了田野录音的采集跨度。书写层面同样存在分歧，语言学文献偏好音位忠实的假名与罗马字，社区阅读习惯则各不相同，部分使用者甚至觉得词典假名难读。论文示例显示同一句话可写作假名、罗马字与国际音标 3 种形式，并附词素切分与英译。下幅地图将村落位置具体化，有助于对照后文说话人构成。

[![原论文 Figure 2：Map of the Miyako Islands (bottom) in Japan (top).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/62b863720d54/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/62b863720d54/figure-2.png)

*论文图 2：日本全图与宫古群岛放大图，三个红色圆圈标出池间语村落（原论文 Figure 2）。*

该地图上半为日本全图，可见本州、日本、四国与九州等地名，左下比例尺为 500 km 与 300 mi，蓝色圆点经斜线引出下半放大图。下半为宫古群岛放大图，比例尺为 5 km 与 3 mi，3 个红色圆圈分别标注池间、佐良滨与西原，对应上文 3 个村落。底图保留道路、机场与宫古岛市等细节，来源为开放街道地图。像素中圆圈均为红色空心，无填充色块，不存在占比配平问题。

#### 转写瓶颈与任务定义

语言记录的核心瓶颈是转写，田野录音须逐句听辨为文字，需要大量时间与专门的语言素养。已有永宁纳语与塞内卡语案例把识别结果作为人工校对草稿，但定量证据有限，且有社区成员更偏好无辅助转写。本研究把任务定义为输入田野音频输出音位忠实的假名或罗马字串，要求保留填充词、迟疑与重复，词边界以半角空格标记，日语混用、歌曲、人名与不确定段以标签标注以便自动剔除。该定义直接决定后文采用逐帧解码而非省略迟疑的生成式解码。

### 6.33 小时三源语料与双层切分标注如何建成

语料由三部分构成，田野视频转写的半自发独白占主体，词典词条朗读提供规范词级语音，有声书提供女性朗读故事。三者合计 17,091 个样本与 22,785 秒时长，折合 6.33 小时，平均每段 1.33 秒。田野与词典多为同一名男性朗读，其中田野多为给定话题或预先备稿的计划性独白，词典每段多短于 1 秒。下表给出分源样本数、时长与平均时长，是判断数据偏态的第一手依据。

| Dataset | #Samples | Duration | Avg. duration |
| --- | --- | --- | --- |
|  |  | (sec) | (sec) |
| Field | 11126 | 16058 | 1.44 |
| Dictionary | 5680 | 5379 | 0.95 |
| Audiobooks | 285 | 1348 | 4.73 |
| Total | 17091 | 22785 | 1.33 |

表中田野为 11,126 个样本与 16,058 秒，平均 1.44 秒，词典为 5,680 个样本与 5,379 秒，平均 0.95 秒，有声书仅 285 个样本但达 1,348 秒，平均 4.73 秒。分项样本数相加等于总数 17,091，分项秒数相加等于总数 22,785，不存在字面算术出入。分布含义是训练集中长句语境主要来自田野与有声书，短词发音主要来自词典，单一男性时长占比极高，女性音色仅在有声书中出现。

#### 双层切分与标签设计

录像先转为波形文件再按停顿切分，句子边界难以判断时以语音区间之间的停顿为准。除停顿级短段外，还保留拼接多段而成的近似句子级长段，便于需要长语境的建模。转写先按实际发音写假名，保留填充与重复，再经确定性规则 transliterate 为罗马字。标签允许需要干净文本的使用者自动去除迟疑与重复，也允许一键剔除含个人姓名的样本。下图展示标注软件中的实际切分形态。

[![原论文 Figure 3：Segmentation and annotation in ELAN.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/62b863720d54/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/62b863720d54/figure-3.png)

*论文图 3：标注软件中波形与双层切分示例，上层为停顿切分下层为拼接长句（原论文 Figure 3）。*

该截图横轴为 00:02:19.000 至 00:02:28.000 的时间刻度，中部两条灰带为左右声道波形，可见多处语音能量团块与静音间隔。下方两层转写带中，上层为多个短块，如宫古人的孩子、特意、日语混用加引号等，下层为贯通整段的长串，把上层短块拼接为近似句子。文本均为假名并含日语混用标签，词间以空格分隔。该像素证实停顿切分与句子级拼接并存，且标签直接嵌入转写层，与正文描述一致。

### 为何选择微调多语自监督模型加逐帧解码

实质增量是在新建池间语料上微调已有的多语自监督语音表示，而非从零训练。对比对象为 wav2vec2-xls-r-300m 含 300M 参数覆盖 128 种语言，wav2vec2-xls-r-1b 含 1B 参数覆盖 128 种语言，以及 mms-1b 含 1B 参数覆盖 1,406 种语言，三者均附加逐帧分类层。选择逐帧分类而非自回归解码的原因是后者需大量数据学习词元依赖，而前者不显式建模词元间依赖，可直接学习语音与字符的逐帧对应，更适合保留填充与迟疑的忠实转写。

以一段平均 1.44 秒的田野样本为例，逻辑流程为波形输入多语编码器得到帧级特征，再经分类层得到每帧的词元预测，最后把连续相同的预测合并为字符串。词表按文字分别构建，假名按音拍为单位，如加与斜线组合视为一个词元，罗马字按音素为单位，如对应腭音的两个字母视为一个词元。原文未披露采样率、帧长步长、编码器维度与每秒帧数，因此无法给出具体张量形状，帧率变化与拆分汇合点只能停留在模块级描述。

训练时先移除转写中的标签，数据集按 80% 训练、10% 验证与 10% 测试划分，假名与罗马字分别训练。学习率设为 0.0003，预实验发现更高学习率曲线更慢且不稳定。批大小在 300M 模型为 16，在两个 1B 模型为 4，训练 50 轮。原文只写微调预训练模型并添加最终分类层，未说明冻结编码器底层还是全参数更新，梯度流边界无法进一步细化。

推理侧把基于 300M 假名模型的识别扩展接入语言标注软件，可在界面上直接为选中区间生成草稿。300M 模型占用约 1.2 GB，1B 模型占用约 3.8 GB，前者更便于本地运行。逐帧解码为单遍前向，无自回归采样步数，原文未披露分块流式、前瞻窗口、缓存策略、延迟、首次响应时间与实时系数，部署代价只能以训练时长与显存占用间接衡量。

### 小参数模型为何在两种文字上同时取得最低字符错误率

评测采用字符错误率与词错误率，均定义为每 100 个字符或词中的错误数。论文明确指出词错误率参考性较弱，因为池间语词边界本身不稳定，金标转写也存在变异。对比在 3 模型乘以两种文字的 6 种条件下进行，验证集曲线与测试集表格相互印证。公平性前提是同一 80% 训练、10% 验证与 10% 测试划分，标签已移除，但说话人是否跨集合重叠原文未说明，且无方差与置信区间。

下图为验证集字符错误率随训练步数变化曲线，横轴为训练步数至 80,000 步以上，纵轴为验证集字符错误率从 0.2 至 1.0。图例含 6 条曲线，橙色为多语 1000 种模型假名，品红为该模型罗马字，浅绿为 1B 模型罗马字，棕橙为 300M 模型罗马字，浅粉为 1B 模型假名，深紫为 300M 模型假名。导读时应先确认纵轴向下为更优，再比较各曲线全程排序。

[![原论文 Figure 4：The curves of the CERs on the validation data during the training.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/62b863720d54/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/62b863720d54/figure-4.png)

*论文图 4：六条验证集字符错误率随训练步数下降曲线，最低者收敛最快（原论文 Figure 4）。*

像素显示棕橙色的 300M 罗马字曲线下降最快且全程最低，很早降至 0.2 以下并在约 20,000 步处结束，对应批大小更大因而步数更少。浅粉色的 1B 假名曲线全程最高，收敛后仍在 0.4 附近。橙色假名曲线居中偏高，浅绿、品红与深紫曲线在中段接近，最低的品红曲线终点略低于 0.2。该排序与测试集表格一致，不存在把峰值位置不同的曲线合并归类的情况。

#### 字符错误率与文字效应

测试集上 300M 模型假名为 20.94% 字符错误率与 62.56% 词错误率，罗马字为 14.80% 与 64.99%，在两种文字上均为最低。1B 模型假名为 24.07% 与 66.61%，罗马字为 20.33% 与 76.73%，在三者中最差。1000 种语言模型居中，假名为 21.86% 与 63.22%，罗马字为 18.98% 与 73.87%。罗马字在全部 3 模型上字符错误率均低于假名，论文归因于假名编码了更多音系信息，复杂正字法更难识别。词错误率普遍在 62% 至 76% 之间，但因词边界未定义而只能作为次要参考，且无人工听测对照。

### 识别草稿如何改变两类标注人的转写时间与分歧

人工对比选用一段 5 分钟未标注录音，切出语音部分共 121 个片段，总时长 217.64 秒。前半 61 个样本 110.12 秒与后半 60 个样本 107.52 秒交叉分配，19 年经验的专家甲前半无草稿后半有草稿，不足 1 年经验的学习者乙相反。2 人均为日语母语者并熟悉池间假名，允许事先听过录音了解内容，分别记录两半的标注用时。该设计控制了内容熟悉度，但仅有两个标注人与一段录音，无法估计方差。

结果为甲无辅助 11:36 有辅助 9:43，加速 19.38%，乙无辅助 30:49 有辅助 25:00，加速 23.27%，加速按无辅助时间除以有辅助时间计算。2 人均表示有草稿时更轻松，乙指出高频填充词与固定表达常被正确识别，减少了点击、打字与反复聆听。即使模型字符错误率并不理想，草稿仍减少了从零听写的认知负荷，这是本研究区别于以往定性判断的关键定量证据。

分歧分析显示 2 名标注人之间字符错误率为 17.32%，词错误率为 46.24%，识别输出相对甲为 29.61%，相对乙为 25.25%，忽略细微正字法歧义后降至 20.34%。实例中这里来聚集等词是否空格、迟疑是否省略、后缀长短音变体与句末助词弱化形式均可造成差异，而逐帧输出忠实反映实际发音，常把自由变体判为错误。这与加普语研究的讨论一致，说明高错误率部分源于书写未规范而非完全误听。缺失的消融是未对比去除标签、加入语言模型或仅用长短切分训练的效果。

### 结论成立的前提代价与可复现边界

加速结论成立于特定数据构成之下，田野与词典主体为同一名男性，女性仅出现在有声书中，独白多为计划性而非完全自发，随机划分很可能让同一说话人同时出现在训练与测试中。6.33 小时在濒危语言中已属可观，但相对大语种仍极小，14.80% 的字符错误率不可外推至噪声田野、电话音质或未见说话人。词错误率仍高于 60%，且罗马字虽更易识别，社区部分成员阅读假名仍有困难，技术选型不应强加单一文字。

部署层面仅验证了标注软件中的离线草稿加人工校对，未验证流式实时、移动端或众包场景。原文未披露采样率、特征维度、解码延迟与实时系数，1.2 GB 与 3.8 GB 的占用仅说明本地运行可行性。伦理上所有发音人均知情自愿参与，人名以标签标注以便自动剔除，未来公开须经社区协商与许可，数据所有权与误用风险仍需持续共治。

复现核对区分三件事，代码模型与数据已通过可达链接公开，附录大表列出田野录音编号、风格、时长、样本数与字词数，训练超参数与划分比例披露完整。但采样率与冻结边界未披露，人工对比仅 121 个片段与 2 人，无置信区间与显著性检验。工程上若追求精度、训练时间与本地运行的综合权衡，300M 罗马字模型是当前最稳妥起点，假名输出可由确定性规则转换后交由母语者校对，试听或演示需以仓库实际页面为准，不宜虚构听感。

机制上预训练与解码各司其职，自监督语音表示先从大量无标注音频学习跨语言声学特征，微调时仅在帧级特征上加一层时间分类解码，逐帧给出标记预测并将相同连续标记合并为单个符号，直接学习语音与字符的对齐关系。该解码不显式建模标记间依赖，无需大量数据学习子词组合，因而能保留填充、迟疑与重复，契合忠实记录的要求。标记切分上假名按音拍组织，罗马字按音素组织，如假名 “じゃ” 计为一个标记，罗马字对应 “zy” 计为一个标记，假名承载更多音系信息，识别难度随之上升，这与罗马字字符错误率更低的走向一致。

人工评估执行过程形成对照，2 名日语母语标注者熟悉假名正字法，一人深耕记录 19 年，一人学习不足 1 年，共同标注一段 5 分钟录音切出的 121 个片段，共 217.64 秒。前一半 61 个样本与后一半 60 个样本互换有无草稿条件，分别记录两半用时，加速比以无草稿用时除以有草稿用时计算。2 人事先听过内容，标注差异多来自空格位置与是否保留口误重复，模型对高频填充与固定表达常能写对，减少点击、键入与反复回听。忽略细微正字法歧义后字符错误率降至 20.34%，后缀缩短与句末助词变体多属实际发音的自由变化，体现逐帧输出不带语言模型的语音忠实性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长，语料总时长 22,785 秒，平均每段 1.33 秒，田野 1.44 秒词典 0.95 秒有声书 4.73 秒，推理延迟与实时系数原文未披露。
- **训练与评测数据**：田野录像转写 11,126 段 16,058 秒，词典朗读 5,680 段 5,379 秒，女性朗读有声书 285 段 1,348 秒，合计 17,091 段 22,785 秒，按 80% 训练 10% 验证 10% 测试划分，标签在预处理中移除。
- **算力与训练耗时**：单张 A10 GPU 16 GB 显存训练 50 轮，300M 模型约 10 小时完成，两个 1B 模型均超过 50 小时，300M 批大小 16，1B 模型批大小 4。
- **核心超参数与配置**：微调 wav2vec2-xls-r-300m 与 xls-r-1b 与 mms-1b 并附加逐帧分类层，学习率 0.0003，较高学习率在预实验中不稳定，假名按音拍组词表罗马字按音素组词表，训练 50 轮。
- **推理速度与部署开销**：300M 模型占用约 1.2 GB，1B 模型占用约 3.8 GB，300M 便于在标注工具本地运行，延迟吞吐与实时系数原文未披露。
- **开源产物与协议状态**：数据集模型与实验代码已通过第三方可达链接公开，附录列出田野录音明细，是否含可直接运行的完整流程需以仓库说明为准。
- **附录与补充材料要点**：附录以大表列出全部田野录音编号风格时长样本数假名字数与词数，有声书与词典数据未列入该表，伦理声明强调知情同意与人名标签可自动剔除。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.8/10** | 创新 5.4/10 | 技术严谨 6.6/10 | 实验充分 5.9/10 | 清晰度 6.9/10 | 影响力 4.9/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 5.2/10
- 排名：后50% | 文档类型：应用研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.284`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.284/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.284.pdf)
- DOI：`10.18653/v1/2026.lrec-1.284`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：构建17091段22785秒首个Ikema语音语料并统一发音忠实假名与确定性罗马字映射，标签体系完备且支撑剔除个人信息。

- 核心优势：同一测试集下完整保留三模型双粒度四列对比，明确呈现xls-r-300m罗马字CER14.80%最优与xls-r-1b退化负结果。

- 核心优势：将假名模型集成至ELAN并以121段217.64秒交叉设计实测有无草稿用时，A提速19.38%与B提速23.27%因果证据直接。

- 主要短板：人工加速证据仅2名Ikema非母语者同一录音前后半段对照且允许预听，前后难度不可比且无统计检验。

- 主要短板：50轮相同学习率下1B模型批量仅4而轻量模型批量16，收敛比较存在批量混杂且论文未讨论公平性。

- 主要短板：未给出具体损失公式且未说明编码器冻结范围与更新边界，关键复现配置缺失较多。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
