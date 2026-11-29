---
title: "FalAR: A Large-scale Speaker-Annotated European Portuguese Speech Corpus of Parliamentary Sessions"
date: 2026-11-28
draft: false
description: "针对欧洲葡萄牙语标注数据稀缺而被巴西品种淹没的问题，FalAR 以约 20 年议会视频与公报构建约 5,799 小时对齐语料并补充 1,180 位说话人标注，预训练加微调在 CAMOES 基准上实现最高约 14% 相对 WER（词错误率）改善，代价是中等误差区间性价比不稳且严格说话人无关结论尚未验证。"
tags: ["数据集", "数据集构建", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "议会发言如何补足欧洲葡萄牙语的大规模标注语料"
paper_digest_original_title: "FalAR: A Large-scale Speaker-Annotated European Portuguese Speech Corpus of Parliamentary Sessions"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.435"
paper_digest_workbench_source_sha256: "377f85957d07200e68c78499e68c06b8cc970306603081c7f7ceb73c542c759b"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.435/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.435.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 6.4
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对欧洲葡萄牙语标注数据稀缺而被巴西品种淹没的问题，FalAR 以约 20 年议会视频与公报构建约 5,799 小时对齐语料并补充 1,180 位说话人标注，预训练加微调在 CAMOES 基准上实现最高约 14% 相对 WER（词错误率）改善，代价是中等误差区间性价比不稳且严格说话人无关结论尚未验证。"
paper_digest_reader_sections: [{"heading":"欧洲葡萄牙语为何在通用葡萄牙语数据中被系统性淹没","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"FalAR 怎样把二十年议会视频变成可训练的对齐语料","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"说话人身份如何从三千候选收敛到可用的纵向标注","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"识别模型用哪些数据配置与训练设置做对比","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"数据量与对齐误差的权衡在三组评估中如何兑现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"FalAR 的边界复现前提与选型建议","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["INESC-ID, Lisbon, Portugal"],"name":"Francisco Teixeira"},{"affiliations":["INESC-ID, Lisbon, Portugal","Instituto Superior Técnico, Universidade de Lisboa, Portugal"],"name":"Carlos Carvalho"},{"affiliations":["INESC-ID, Lisbon, Portugal","Instituto Superior Técnico, Universidade de Lisboa, Portugal"],"name":"Mariana Julião"},{"affiliations":["INESC-ID, Lisbon, Portugal"],"name":"Catarina Botelho"},{"affiliations":["INESC-ID, Lisbon, Portugal"],"name":"Rubén Solera-Ureña"},{"affiliations":["INESC-ID, Lisbon, Portugal"],"name":"Sérgio Paulo"},{"affiliations":["INESC-ID, Lisbon, Portugal"],"name":"Thomas Rolland"},{"affiliations":["INESC-ID, Lisbon, Portugal"],"name":"Ben Peters"},{"affiliations":["INESC-ID, Lisbon, Portugal","Instituto Superior Técnico, Universidade de Lisboa, Portugal"],"name":"Isabel Trancoso"},{"affiliations":["INESC-ID, Lisbon, Portugal","Instituto Superior Técnico, Universidade de Lisboa, Portugal"],"name":"Alberto Abad"}]
paper_digest_abstract_sha256: "ab4b5673f6e3a82097c07f73215a1c2b5cf5526603e04502d89ac179207d1e68"
paper_digest_sidecars: {"citation.bib":{"sha256":"01e65dc6b45848248bba6f02b07cea7b316fb33b984ac021f71347d549f595f1","url":"/audio-research-portal/client/papers/2026-11-28/conference-3e815bd0a4220b523179433e/citation.bib"},"citation.json":{"sha256":"5d07eeb274e4fff2d167f68e32fb9e42d0a09cc8b82c02039ddcbcbb4dda1ebb","url":"/audio-research-portal/client/papers/2026-11-28/conference-3e815bd0a4220b523179433e/citation.json"},"citation.ris":{"sha256":"56e755e6a8b34e2e0c33219c4bfc9b7c42a4fbad6bc4f362a7df7e3f9ffc49d9","url":"/audio-research-portal/client/papers/2026-11-28/conference-3e815bd0a4220b523179433e/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"9ac03a77405fcaacbb0f5a35062861b3ee0f7ac0aaae386ed6661b1538bd8cf7","url":"/audio-research-portal/client/papers/2026-11-28/conference-3e815bd0a4220b523179433e/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.435"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.435"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.435"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.435/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.435.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "291d99c98cc0de076fb4b3958a8d7976c3e9c2b139f05399a90c2ac52e4d093d"
paper_digest_api_reader_plan_sha256: "db481a2850de3a6c1b4eb4b3b7e7449845382259c39ca71ee8a7e63ff603787e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "84214d687dc0ef510971f9950711372af3b58259426e03e9480a60eacade7d39"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "7f169b8e4e045ff33889e89adad0896369221bebb06a234cf6f23d8047facb49"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ab54a50245dc436c403f2901c83ff4c2ed994817f7ebeb94840329857219de9d"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 议会发言如何补足欧洲葡萄牙语的大规模标注语料

> 英文题目：*FalAR: A Large-scale Speaker-Annotated European Portuguese Speech Corpus of Parliamentary Sessions*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.435`
> DOI：`10.18653/v1/2026.lrec-1.435`
> Track：LREC 2026 Main



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.435/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.435.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Francisco Teixeira：INESC-ID, Lisbon, Portugal
- Carlos Carvalho：INESC-ID, Lisbon, Portugal；Instituto Superior Técnico, Universidade de Lisboa, Portugal
- Mariana Julião：INESC-ID, Lisbon, Portugal；Instituto Superior Técnico, Universidade de Lisboa, Portugal
- Catarina Botelho：INESC-ID, Lisbon, Portugal
- Rubén Solera-Ureña：INESC-ID, Lisbon, Portugal
- Sérgio Paulo：INESC-ID, Lisbon, Portugal
- Thomas Rolland：INESC-ID, Lisbon, Portugal
- Ben Peters：INESC-ID, Lisbon, Portugal
- Isabel Trancoso：INESC-ID, Lisbon, Portugal；Instituto Superior Técnico, Universidade de Lisboa, Portugal
- Alberto Abad：INESC-ID, Lisbon, Portugal；Instituto Superior Técnico, Universidade de Lisboa, Portugal

## 📌 核心摘要

**问题与瓶颈：** 欧洲葡萄牙语自动语音识别（Automatic Speech Recognition，ASR）需将连续议会发言转为文字，但大规模葡萄牙语语音资源以巴西葡萄牙语为主。原文称巴西葡萄牙语约有 2 亿使用者，而欧洲葡萄牙语约有 1100 万使用者，欧洲葡萄牙语长期被淹没。两变体在发音与词汇上差异显著，以主导变体训练的模型在欧洲葡萄牙语上系统性偏弱。欧洲葡萄牙语早期标注资源仅数十小时量级，CAMÕES 多域汇集也仅提供 425 小时训练集与 46 小时测试基准，无法满足端到端大模型训练，这是覆盖不足而非单纯架构问题。

**核心思路与方法架构：** FalAR 只聚焦葡萄牙议会近约 20 年的公开录像与公报，用欧洲葡萄牙语专用 CAMÕES 模型生成伪转写参与对齐，直击转写与参考文本不一致的根因。单条样本先将 16 kHz 16 位 PCM 语音经语音活动检测（Voice Activity Detection，VAD）切分为最长 30 秒的语句段，送入 WhisperLv3-X 离线推理得到自动转写。同步将公报文本按说话人标记切分候选发言，再用 Smith-Waterman 局部比对在同候选人文本中寻找最匹配连续区，取字符错率（Character Error Rate，CER）最低的参考片段为金标，并与视频元数据严格匹配说话人身份，对外只给匿名编号与语句级年龄。全库共 5,799 小时，其中 4,852 小时具说话人标注，覆盖 1,180 名有年龄信息的说话人，并提供说话人无关划分。

**关键实验与核心代价：** 在 FalAR 自有测试集约 34 小时高置信语句上，词错率（Word Error Rate，WER，越低越好）从 FalAR < 5% 训练的 4.2% 反升至 < 10% 训练的 6.7%，而纳入弱监督转写的全量 FalAR < 20% + WL 降至 3.1% 为域内最低。跨域到 CAMÕES 基准时，仅用 FalAR 训练的平均 WER 从 < 5% 的 31.1% 降至 < 20% + WL 的 24.4%，仍高于仅用域内 EP-425 训练的基线 20.6%。经 EP-425 微调后全部预训练模型均低于该基线，其中 FalAR < 15% 预训练达平均 17.7%，相对 20.6% 改善约 14% 并与 < 20% + WL 微调的 17.7% 并列最低，而 < 20% 微调回升至 18.6% 形成退化。代价上所有模型均为 144M 参数 E-Branchformer，FalAR 子集训练使用单块 NVIDIA H200 NVL GPU 144GB 显存、120M batch bins 训练 15 个轮次，大数据子集仅训 10 个轮次，CAMÕES 训练与微调使用单块 NVIDIA RTX 6000 Ada GPU 48GB 显存、14M batch bins 训练 35 个轮次，训练时剔除短于 0.1 秒或长于 30 秒的语句。

**适用边界与深读导览：** 结论成立于议会正式发言场景，语料以中年男性为主，约 70% 说话人为男性，年龄 20 岁至 79 岁，测试集只保留 CER < 5% 高质量语句因而难度可能偏低。训练使用全部数据而非说话人无关划分，非标注部分可能与测试集存在说话人重叠，已提供的说话人无关划分尚未报告结果且说话人识别无基线，匿名化后仍可经议会公开信息交叉定位。欲深究采集与对齐见第 3 节与图 1，CER 阈值权衡对照表 1 与表 2，结论与伦理限制见第 6 节至第 7 节。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/datasets/inesc-id/FalAR> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 欧洲葡萄牙语为何在通用葡萄牙语数据中被系统性淹没

当前语音识别的进步高度依赖大规模标注语料，只有数据充足时结构创新与算力投入才能转化为识别率提升。这种依赖天然偏向使用者众多或网络资源丰富的语言，而使用者较少的语言与地域品种容易被边缘化。葡萄牙语内部就存在这种分化，巴西品种拥有约 2 亿使用者，欧洲品种仅有约 1,100 万使用者，网络抓取的大规模葡萄牙语数据大多来自巴西。两者在元音弱化、韵律、句法与词汇上存在系统性差异，用巴西数据训练的模型在欧洲品种上往往表现明显下降。

#### 品种差异与资源缺口

欧洲葡萄牙语的历史标注资源规模一直很小，早期读报语料仅有约 25 小时，电话语音约 81 小时，广播新闻约 74 小时。即使组合多个来源，可用于端到端训练的欧洲品种数据也仅有约 150 小时，在相同数据上混合模型仍优于端到端模型，说明数据量不足直接限制了新结构的应用。近年 CAMÕES 整理了约 425 小时训练数据与约 46 小时评测基准，首次让端到端模型在欧洲品种上达到可比水平。常见多语语料中欧洲品种比例更低，公共语音手动核验仅有约 2 小时，多语朗读约 56 小时，视听语料约 20 小时，无标注议会语音虽可达 17,500 小时，但下游仍需标注数据。

#### 议会采集路径与任务界定

议会录像与官方公报为大规模采集提供了可行路径。自 2005 年以来，葡萄牙议会视听档案公开了全体会议录像，议会公报同步提供每次会议的详细总结与发言转写，虽然并非逐字记录，但质量相对可靠。近年 EuroSpeech 从 22 国议会采集超过 78,000 小时标注语音，其中葡萄牙部分约 5,100 小时，但为兼顾多国只能采用通用采集与标注流程，缺少人工核验的说话人身份与元数据，训练验证与测试划分存在说话人相关。FalAR 选择只聚焦葡萄牙议会，用欧洲品种最优的 CAMÕES 模型生成伪转写参与对齐，并补充说话人核验。

采集执行上，论文共定位并下载 104,031 个干预视频，覆盖 2,041 场议会会议与约 20 年跨度，并同步回收对应公报。音频统一转为 16 位脉冲编码并降采样至 16 kHz，再经语音活动检测切分为不超过 30 秒的话语，逐段由 CAMÕES 微调的识别模型生成自动转写。公报文本经半自动过滤仅保留发言内容，再按姓名与党派标记切分候选说话人，对发言者这类代称回溯至上一个实名说话人。随后局部比对算法在按候选说话人分组的参考文本中寻找最贴合片段，取 CER 最低者作为金标并保留标点与大小写。

从任务定义看，输入是分散的议会干预视频、视频附带的说话人姓名、党派、议题与职位信息，以及对应会议公报的文本转写。输出是切分至短段级别的话语，每条附带公报对齐后的参考文本、模型自动转写、两者之间的 CER、录制日期、说话人编号、性别、年龄、党派、职位与议题。论文要回答的核心问题是对齐误差不同的子集在训练下游识别模型时数据量与对齐准确率如何权衡，以及把议会数据作为预训练再用域内数据微调能否带来稳定增益，论文报告最高相对 WER 改善达到 14%。

### FalAR 怎样把二十年议会视频变成可训练的对齐语料

与最接近的既有工作相比，FalAR 的改动集中在三处。第一，采集范围收缩到单一议会，不追求覆盖 22 国，而是深耕约 20 年葡萄牙议会数据，最终获得约 5,799 小时对齐语音。第二，转写与对齐不用通用多语模型，而用在约 425 小时欧洲品种数据上微调的 WhisperLv3-X 生成伪转写，再与公报参考文本做局部对齐，保留标点与大小写。第三，增加说话人身份核验与元数据，约 4,852 小时带有年龄与性别标注。信号规格统一为 16 位脉冲编码调制并降采样至 16 kHz，语音活动检测切分至多 30 秒，短于 0.1 秒或长于 30 秒的话语在训练与微调时舍去，原文未披露频谱特征维度与张量形状。

为了建立整体印象，可以跟随 1 秒议会发言走完全程。该样本在 16 kHz 下对应 16,000 个采样点，先后经过视频与公报下载、音视频提取、语音与文本两路预处理、自动对齐筛选、说话人匹配与数据划分。下段示意图从左向右展示了这条主路径，建议先沿黑色箭头看音频在上文本在下的双路走向，再注意中间漏斗筛选与向下输出完整集的分支位置。

[![原论文 Figure 1：FalAR data collection and processing pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1eca86efb588/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1eca86efb588/figure-1.png)

*论文图 1：FalAR 采集与处理流程，从议会视频与公报到对齐语料与三个划分文件（原论文 Figure 1）。*

示意图共包含 6 个彩色阶段。最左侧蓝色块负责下载视频与公报，浅青色块负责提取 16 kHz 音频与纯文本。紫色预处理块上路用语音活动检测与识别模型生成文本，下路解析公报并划分候选说话人。黄色自动对齐块把每段自动转写与同场次按说话人分组的参考文本做局部匹配，用 CER（字符错误率）漏斗选出最佳参考段并向下输出完整集。橙色块把候选说话人与网站元数据匹配，仅保留匹配者，绿色块再按说话人编号、年龄、性别、党派与职位分出 3 个逗号分隔值文件。

采集共定位并成功下载 104,031 个干预视频，覆盖 2,041 场议会会议，并同步取回对应公报。音频全部转为 16 位脉冲编码调制并降采样至 16 kHz，再用 Pyannote 语音活动检测切分为至多 30 秒的话语，每段都用 WhisperLv3-X 生成自动转写。文本侧把超文本公报转为纯文本并过滤无关内容，再按说话人姓名与从属的固定模式识别每次干预起点，把相邻起点之间的文本判给候选说话人。对于公报中以发言者代称表示被打断主发言人的情况，加入启发规则取最近的非代称说话人作为候选。

对齐阶段对每段自动转写，在同场会议内按候选说话人分组的参考文本中搜索最相似的连续区间，采用局部序列比对算法容忍部分匹配与空位。对每个候选区间计算其与自动转写的 CER，选择误差最低者作为该话语的金标准标签。这样做有两个原因，参考文本更可能是真实内容，且参考文本保留标点与大小写，而自动转写不包含这些信息。每条话语最终同时保留参考段、自动转写与两者之间的 CER，为后续按 5%、10%、15% 与 20% 阈值筛选子集提供依据。

### 说话人身份如何从三千候选收敛到可用的纵向标注

对齐直接产生 3,055 个候选说话人姓名，团队人工检查去除了笔误、标注错误与格式问题造成的重名，并把仅以部长或国务秘书等职位代称出现者还原为真实姓名，收敛到 1,200 位候选者。为降低对齐或格式错误的影响，仅当候选姓名与视频元数据中的说话人姓名一致时才视为正确。由于多数视频包含多人发言，常包括宣布发言的议长插话，大量插话因此被留作无说话人标注，不进入说话人无关划分。随后用公开资料为每位说话人标注性别与出生日期，其中 1,180 位获得年龄信息，全部 1,200 位获得性别信息。为保护隐私，只发布数字编号并在话语级提供年龄。

每条话语共提供十项信息，分别是参考转写、自动转写、两者 CER、录制日期、说话人编号、性别、年龄、党派、职位与议题。总量约 5,799 小时转写语音中约 4,852 小时带有年龄与性别信息。论文同时发布完整集与说话人无关的训练、验证与测试划分，分别约为 4,662 小时对应 1,171 位、40 小时对应 12 位、34 小时对应 17 位，测试集仅含对齐 CER 低于 5% 的话语，以保证转写可靠性。作者也指出该选择可能使测试集偏易，因为对齐误差低的话语本身可能更容易识别。

理解语料是否适合老化与行为研究，需要看性别、年龄与时间跨度是否足够分散。下组 3 张饼图分别展示性别比例、年龄分布与同一说话人录音跨越的年份区间，建议先对比左右两图的极端不均衡，再看中间年龄图哪两个年龄段占据主体，最后核对 3 组百分比之和是否接近 100%，以判断印刷是否存在出入。

[![原论文 Figure 2：FalAR demographic distribution.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1eca86efb588/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/1eca86efb588/figure-2.png)

*论文图 2：FalAR 人口统计分布，性别比例年龄结构与纵向时间跨度三组饼图（原论文 Figure 2）。*

像素显示左图性别饼深绿色男性占 70.0%，浅绿色女性占 30.0%，合计 100%。中图年龄饼以 40 至 49 岁 33.5% 与 50 至 59 岁 28.8% 为主体，其次为 30 至 39 岁 23.0%，60 至 69 岁 10.6%，20 至 29 岁 2.7%，70 至 79 岁 1.3%，六项合计约 99.9%，为四舍五入所致。右图纵向区间饼以 2 至 5 年 37.4% 与 0 至 1 年 33.1% 为主体，6 至 10 年 17.4%，11 至 15 年 8.5%，16 至 20 年 3.5%，合计约 99.9%。平均每位说话人贡献约 4 小时，约 70% 跨度在 5 年以内，仅约 3.5% 达到 16 至 20 年，呈现中年男性为主但具备纵向追踪条件的结构。

### 识别模型用哪些数据配置与训练设置做对比

实验用 5 种 FalAR 子集训练对应模型，分别是 CER 低于 5%、10%、15%、20% 的子集，以及低于 20% 再加弱监督的全量集，后者对误差不低于 20% 的话语直接采用自动转写作为标签，认为此时自动转写比对齐结果更可靠。为最大化数据量，这 5 种训练均取自全部数据而非仅带说话人标注部分。域内评估统一用 FalAR 测试集约 34.5 小时高质语音，域外评估与微调用 CAMOES 收集的约 470 小时多领域数据，其中训练集 EP-425 约 425 小时，测试基准约 46 小时，覆盖朗读、广播新闻、讲座、会话与社会语言学访谈 5 个领域，另训练仅用 CAMOES 的模型作为比较基线。

全部模型均用 ESPnet 工具包沿用 LibriSpeech 960 流程训练、解码与评测，结构为 E-Branchformer 约 144M 可训练参数，采用 8 倍下采样与闪速注意力提升效率。编码器含 17 层，解码器为 6 层变换器，编码器位置编码采用旋转位置编码。学习率采用分段线性计划，先经 15,000 步自 2.0e-4 升至 2.0e-3，再经 20,000 步保持或调整。所有模型共用基于 Whisper 标准流程的文本归一化，去除标点与大小写并展开常见缩写，性能统一以 WER 报告，数值越低越好。

使用 FalAR 不同 CER 子集的训练在单张 NVIDIA H200 NVL GPU 上完成，显存为 144 GB，批量为 120M bins，多数训练 15 轮，其中低于 20% 与弱监督全量集仅训练 10 轮。使用 CAMOES 语料的训练与微调在单张 NVIDIA RTX 6000 Ada GPU 上完成，显存为 48 GB，批量为 14M bins，训练 35 轮。训练与微调阶段均舍去短于 0.1 秒或长于 30 秒的话语。原文未披露总耗时、优化器细节与推理侧显存占用，也未明确说明是否为因果流式，公平比较应限定在离线整句评估范围内。

参数更新边界上，论文未提及冻结任何模块，所有模型均为全参数训练或在议会数据预训练后用域内数据继续全参数微调，不存在仅更新部分层的设置。公平性方面需要留意，由于训练用全部数据，其中无说话人标注部分可能与测试集存在说话人重叠，尤其弱监督全量比带标注集多出近 1,000 小时。作者说明这是为理解大规模数据对域外泛化的影响，同时权衡重跑全部说话人无关实验的计算代价而做的取舍，域内结果因此不能直接等同于严格说话人无关条件下的结论。

### 数据量与对齐误差的权衡在三组评估中如何兑现

评测分为域内、域外与微调后 3 组。域内在 FalAR 测试集上比较不同 CER 阈值训练的模型，域外把同一批模型直接放在 CAMOES 基准的 5 个领域上测试，微调后则把议会预训练模型再用约 425 小时域内数据微调后测试。指标均为 WER，越低越好。需要先明确，论文未报告人工听测、均值方差或置信区间，也未使用神经代理指标，结论完全建立在 WER 数值比较上，且未提供标准化说话人无关划分上的结果，复现时应把适用范围限定在原文报告的划分与阈值内。

域内测试集上性能总体随数据量增大而改善，但并非单调。弱监督全量集以 3.1% 取得最佳，高质小集低于 5% 以 4.2% 位列第二，而低于 10% 的中等规模集反而退至 6.7%，低于 15% 与低于 20% 分别为 5.0% 与 5.1% 才逐步回升。这意味着小而精与大而杂两种极端优于中等规模与中等误差的组合。作者提示弱监督全量的强势可能部分来自训练与测试之间的说话人重叠，而非单纯的数据红利，解读时不应把 3.1% 简单理解为对齐质量无关紧要的证据。

域外平均 WER 从低于 5% 集的 31.1% 稳步降至弱监督全量的 24.4%，说明即使转写误差占比上升，增大议会数据量仍能提升跨领域泛化。其中弱监督新增的约 1,800 小时贡献突出，使模型开始接近仅用 CAMOES 训练的基线，在讲座与会话领域达到可比甚至更优。作者假设对齐误差高的话语声学条件更差更多样，转写虽不准但能迫使模型适应更多变的环境。该组基线平均为 20.6%，议会模型单独使用时仍明显落后，证明议会数据不能直接替代域内数据。

用约 425 小时域内数据微调后，所有含议会预训练的模型平均 WER 均优于仅用域内数据训练的基线 20.6%，而基线在议会测试集上为 15.5%，远差于议会模型，印证领域差异双向存在。微调后最佳平均为 17.7%，相对基线改善约 14%，出现在 CER 15% 阈值以内且随预训练数据量增大而变好的区间。超过该阈值后性能先下降再随弱监督数据趋稳，与域外单调改善的趋势相反。作者提出两种可能，一是同领域预训练存在收益上限，二是模型容量固定在约 144M 参数，无法在微调后保留超量预训练信息，微调模型在议会测试集上明显差于预训练模型的现象被视为旁证。

代价与未胜出项同样清晰。社会语言学访谈始终最难，基线在该领域达 39.1%，微调最佳仍在 35% 以上，广播新闻与朗读等领域虽有改善但幅度有限。低于 10% 集在域内与微调后均出现反复，说明中等误差区间性价比不稳定。论文未评估因果流式、实时率与延迟，也未验证 20 年时间跨度带来的纵向漂移对识别的影响，更未补齐说话人无关划分的结果。工程上若直接用弱监督全量而不做微调，域外仍落后基线约 3.8 个百分点，只有预训练加微调的组合才兑现 14% 的相对增益。

### FalAR 的边界复现前提与选型建议

#### 适用边界与转写质量

议会发言多为正式场合的陈述与辩论，声学环境相对规整而语言风格偏书面，与日常会话和自发语音分布不同，直接外推到会话领域需要谨慎。公报并非逐字记录，自动转写又缺少标点与大小写，史密斯-沃特曼局部比对在长句改写与插话处容易错位，字符错误率 (CER) 只能反映自动转写与参考文本的一致程度，不能等同于真实转写误差。理解这一层，才能正确取舍不同阈值子集。

语料以中年男性为主，年龄覆盖 20 岁至 79 岁，男性约占 70%，平均每人约 4 小时，说话人共 1,200 人中有 1,180 人具有年龄标注。测试集仅用字符错误率低于 5% 的高质量转写，本身难度偏低，叠加约 1,000 小时无说话人标注数据可能带来的说话人重叠，域内数字偏乐观。跨域比较应以 CAMÕES 基准 5 类领域结果为准，不宜单看议会测试集。

#### 伦理与隐私处理

发布时仅提供数字说话人编号并在话语级提供年龄，不发布姓名与出生日期，已是降低风险的设计。但作者明确承认，即使排除生物识别再识别，仅靠年龄、性别、党派、职位与议题交叉公开议会网站信息，仍可能重新定位到具体人物，无法保证完全匿名。使用中应避免尝试再识别，不把元数据用于与语音研究无关的人物画像，对年龄与党派等敏感属性的分布分析也应限定在学术范围内。

#### 复现要点与选型建议

复现需要区分数据与工具。数据方面，论文给出 FalAR 数据集链接，本次第三方检查显示该链接可达，但这只证明链接当前可达，不证明代码与权重已开源。工具方面，音频统一转为 16 位脉冲编码并降采样至 16 kHz，以语音活动检测切分为至多 30 秒的话语，再用在 425 小时欧洲葡萄牙语语音上微调的转写模型生成自动转写，最后取字符错误率最低的参考片段作为标签。复现时应固定工具版本与文本归一化，统一去除标点与大小写，并排除短于 0.1 秒或长于 30 秒的话语。

选型上，若目标就是议会领域且能容忍说话人相关，高质量小集与弱监督全量都是可行起点，前者训练代价小而转写可靠，后者需大规模训练但在议会测试集上可达 3.1% 的词错误率 (WER)。若目标是通用欧洲葡萄牙语识别，更稳妥的是把 FalAR 作为预训练再用域内数据微调，阈值选到 15% 以内往往性价比最高，相比仅用域内数据训练的模型相对改进可达 14%，超过后需权衡容量与收益递减。长远看，该语料因持续更新而可扩展，且纵向跨越约 20 年的结构适合老化与政治科学等研究。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频统一提取为 16 位脉冲编码调制并降采样至 16 kHz，经语音活动检测切分为至多 30 秒的话语，训练与微调时舍去短于 0.1 秒或长于 30 秒的话语，帧移与实时率原文未披露
- **训练与评测数据**：FalAR 约 5,799 小时对齐语音中约 4,852 小时带有说话人年龄与性别标注共 1,180 位，CAMOES 训练集 EP-425 约 425 小时测试基准约 46 小时覆盖 5 个领域，FalAR 测试集约 34.5 小时且 CER 低于 5%
- **算力与训练耗时**：FalAR 子集训练使用单张 NVIDIA H200 NVL GPU 显存 144 GB 批量 120M bins 多数 15 轮大子集 10 轮，CAMOES 训练与微调使用单张 NVIDIA RTX 6000 Ada GPU 显存 48 GB 批量 14M bins 训练 35 轮
- **核心超参数与配置**：ESPnet LibriSpeech 960 流程 E-Branchformer 约 144M 可训练参数 8 倍下采样，编码器 17 层解码器 6 层变换器旋转位置编码与闪速注意力，分段线性学习率自 2.0e-4 经 15,000 步升至 2.0e-3 再经 20,000 步，统一 Whisper 文本归一化并以 WER 报告
- **推理速度与部署开销**：解码沿用 ESPnet 流程参数量约 144M，延迟实时率吞吐与显存开销原文未披露
- **开源产物与协议状态**：论文给出 HuggingFace 上 FalAR 数据集链接，本次第三方检查显示该链接可达，代码权重与可直接运行系统的公开状态原文未明确披露，ESPnet 为公开工具包
- **附录与补充材料要点**：原文无独立附录，伦理与局限集中说明匿名化不完全公报格式不一致与自动转写缺标点对对齐的影响，并提出说话人识别与多模态扩展等未来工作

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.4/10** | 创新 6.3/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 7.1/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.435`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.435/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.435.pdf)
- DOI：`10.18653/v1/2026.lrec-1.435`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以5799小时议会语料将欧洲葡萄牙语可用标注量提升十倍以上，并提供4852小时1200位说话人标注与元数据。

- 核心优势：在CAMÕES五领域公开基准上设EP-425基线并以11行对照验证预训练加微调带来约14%相对改善且保留负结果。

- 主要短板：训练使用全部数据致非标注部分可能与测试集存在说话人重叠，且已提供的说话人无关划分尚未报告结果。

- 主要短板：测试集仅保留CER<5%高质量语句难度可能偏低，且WL约1800小时弱监督转写质量未经独立审计。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
