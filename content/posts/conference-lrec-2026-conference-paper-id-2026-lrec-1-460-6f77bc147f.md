---
title: "SALAN: A Massive ASR Dataset for the Languages of Niger"
date: 2026-11-28
draft: false
description: "论文针对尼日尔本土语言标注稀缺导致语音识别不可用的问题，构建了超过 2,000 小时音频与 110 小时人工核对的 SALAN 语料，并以扎尔马语上 25.3% WER 与 6.2% CER 证明主动学习最有效，代价是其余六种语言仍为未校验机器输出且结论仅限离线小数据条件。"
tags: ["数据集", "数据集构建", "低资源", "语音识别"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SALA N 尼日尔八种语言大规模语音数据集解读"
paper_digest_original_title: "SALAN: A Massive ASR Dataset for the Languages of Niger"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.460"
paper_digest_workbench_source_sha256: "4949077cd8994ff1e5f8d5d70aa8a8f5dd2cf54f8a22c0aa12697b2554e30ffe"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.460/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.460.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 5.7
paper_digest_rank_bucket: "后50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "论文针对尼日尔本土语言标注稀缺导致语音识别不可用的问题，构建了超过 2,000 小时音频与 110 小时人工核对的 SALAN 语料，并以扎尔马语上 25.3% WER 与 6.2% CER 证明主动学习最有效，代价是其余六种语言仍为未校验机器输出且结论仅限离线小数据条件。"
paper_digest_reader_sections: [{"heading":"尼日尔本土语言为何长期缺少可用的语音识别数据","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"SALAN 覆盖八种语言的采集与转写总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"去噪切分与人工校验如何决定语料质量","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三种训练配置如何利用有限标注与大量无标注音频","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主动学习为何在扎尔马语上取得 25.3% 词错误率","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"结论在何种数据与部署边界下才成立","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Rochester Institute of Technology"],"name":"Mamadou K. Keita"},{"affiliations":["Rochester Institute of Technology"],"name":"Christopher M. Homan"},{"affiliations":["Boston College"],"name":"Emily Prud’hommeaux"},{"affiliations":["ESEO"],"name":"Abdoulaye Sako"},{"affiliations":["DAUST"],"name":"Seydou Diallo"}]
paper_digest_abstract_sha256: "6de871aad05b10c9258bf20ca42a1a088ceaed5799d6792a85d164106259b576"
paper_digest_sidecars: {"citation.bib":{"sha256":"0a0b4257614f15403677af2bebe7a32d03f553eb726f1a7d3ad75163d11c8f3a","url":"/audio-research-portal/client/papers/2026-11-28/conference-6f77bc147f1ead3828945e01/citation.bib"},"citation.json":{"sha256":"a447b42ba1cbb3ce62050341d7d3584c65ad7e8eb3dc8f4f9b623d12fb120bad","url":"/audio-research-portal/client/papers/2026-11-28/conference-6f77bc147f1ead3828945e01/citation.json"},"citation.ris":{"sha256":"7354058db71a04c425504a773aba369f66646d50c0a4671938a8dec4ac32e378","url":"/audio-research-portal/client/papers/2026-11-28/conference-6f77bc147f1ead3828945e01/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"0ae421741fcf09630031402b5895be07084614c327a1a26d0a83245e2dedcd7f","url":"/audio-research-portal/client/papers/2026-11-28/conference-6f77bc147f1ead3828945e01/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.460"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.460"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.460"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.460/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.460.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "ecb1056a28a294a9c0f38d348244a9d24c69f827c70f7828f4e3f3efaa531e30"
paper_digest_api_reader_plan_sha256: "0ef600f2e57f18ea2955620ffa65d0763983fe56655af1df036664e805c6bc68"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4b1bd8fcd4b87d0604fc026a951cf6b6afee31cb8f1259e9aff6be82ecf695e1"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "689e50c833d0b53e676ab3f405d02632caa0fae5758c88299bce1cd7a6dfec72"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c73a08ac106badc6ae5199cdffe974e0ce68969b111bad06ebb4ba156b432ad1"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "213bf23cd4d64ea308fd4958a462b7e6dcea54d38428e1228acecc2135689500"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"setting","id":"setting.low-resource","label":"低资源"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 SALA N 尼日尔八种语言大规模语音数据集解读

> 英文题目：*SALAN: A Massive ASR Dataset for the Languages of Niger*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.460`
> DOI：`10.18653/v1/2026.lrec-1.460`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.460/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.460.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **研究条件**：[低资源](/audio-research-portal/papers/?concept=setting.low-resource)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**5.7/10** | 创新 6.4/10 | 技术严谨 5.6/10 | 实验充分 6.0/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.2/10 | 工程/实践 4.8/10

排名：后50% | 文档类型：数据集与基准

## 👥 作者与机构

- Mamadou K. Keita：Rochester Institute of Technology
- Christopher M. Homan：Rochester Institute of Technology
- Emily Prud’hommeaux：Boston College
- Abdoulaye Sako：ESEO
- Seydou Diallo：DAUST

## 📌 核心摘要

**问题与瓶颈：** 尼日尔 8 种本土语言的语音转写需求明确，输入为电台新闻播客与社区录音中的连续语音，输出为对应文字，直接影响听写与语音交互在低识字率人群中的可用性。在人工校对的 10 小时 Zarma 数据上，MMS 模型的词错误率（WER，越低越好 ↓）为 43.8%，字符错误率（CER，越低越好 ↓）为 29.6%，在 10 小时 Hausa 数据上分别为 35.3% 与 22.7%，表明通用多语模型难以直接满足准确转写。瓶颈在于音频混杂与书写不规范，旧档案音乐片头、背景噪声与设备频响差异并存，Zarma 与 Hausa 等声调语言的停顿切分影响语义，而除这 2 种语言外缺乏母语校对人力，自动转写错误难以消除。

**核心思路与方法架构：** 与 MMS 直接转写基线相比，本文保留 MMS 初转写与强制对齐，增量在于引入人工校对分支与基于不确定性的主动学习扩标，并用域内无标注语音做继续预训练后再微调。以一段 Zarma 广播录音为例，先去除前 7 秒至 16 秒的固定片头，再经 Resemble Enhance 去噪增强，按呼吸停顿切分为短句并为声调语言保留轻微停顿，送入 MMS 得到句级初转写后由强制对齐工具生成词级时间戳。若有 Zarma 或 Hausa 标注者则进入人工校对得到已验证转写，否则停留为原始 MMS 输出，论文保留原始长音频而不做说话人分离标注。实验采用离线处理，微调模型为 769M 参数的 Whisper-medium 与 300M 参数的 Wav2vec2 XLS-R-53，论文未说明采样率、帧率、特征维度与冻结更新边界，训练在 A100 GPU 上完成。该流程以去噪与保留停顿处理声学失配，以人工校对统一 Feriji 词典等正字法分歧，以继续预训练与主动学习弥补标注不足。

**关键实验与核心代价：** 在 10 小时 Zarma 人工校对训练集与 2 小时验证集上，Whisper 直接微调取得 WER 27.4% 与 CER 7.2%，低于同设置下 Wav2vec2 直接微调的 32.6% 与 11.3%，两者均低于 MMS 基线的 43.8% 与 29.6%。在 Wav2vec2 上先用 60 小时其他 6 种语言无标注语音做继续预训练再微调，WER 从 32.6% 变为 30.7%，CER 从 11.3% 变为 8.4%，作者称该改善不显著。主动学习先用 10 小时模型对 450 小时 Zarma 无标注音频按帧级 CTC 损失打分，选取 1000 个高不确定片段约 5 小时重标后扩至 15 小时训练，取得 WER 25.3% 与 CER 6.2%，数值上低于表 2 其余三行。该结果均为客观错误率，论文未进行人工主观听测，也未使用 UTMOS、DNSMOS 或 NISQA 等神经代理指标。代价方面，主动学习以标注量从 10 小时增至 15 小时换取收益，论文仅披露 A100 GPU 与 80GB 显存配置，未披露学习率、批量、轮数、训练时长与推理时延 RTF。

**适用边界与深读导览：** 结论成立前提限于 Zarma 广播新闻域与 10 小时至 15 小时微调范围，未覆盖其余 6 种语言原始转写质量、方言口音差异、强噪声部署与说话人相关分析。其余语言当前仍为未验证 MMS 输出，已验证部分词级准确率估计约 83% 至 94%，拼写变体如 Kwara 与 Kwaara 均可接受。论文未提供可试听演示页，深究转写流程可查阅方法概述对应段落，核对数值与训练设置可查阅实验与细节对应表格与条目。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 尼日尔本土语言为何长期缺少可用的语音识别数据

#### 任务界定与已有缺口

尼日尔有超过 20,000,000 人日常使用扎尔马语、豪萨语和富拉语等本土语言，但能够支撑短信听写与语音交互等基础功能的语音识别系统长期缺位。论文指出，已有识别进展高度依赖大规模人工标注语料，而尼日尔各语言标注资源稀缺，直接拖慢了面向当地居民的语音技术落地。这一缺口在识字率偏低且口头传播为主的社会中影响更大。

从任务定义看，自动语音识别需要把连续语音波形映射为对应文字序列，评测常用 WER（词错误率）与 CER（字符错误率），数值越低越好。 SALAN 要解决的是在 8 种尼日尔语言上同时提供可训练与可评测的语料，其中扎尔马语和豪萨语提供 110 小时人工核对文本，其余语言暂以机器初转写提供规模。核心矛盾可概括为如何在标注人力极缺时做出大规模多语料库。

已有路线包括面向斯瓦希里语和沃洛夫语的 ALFFA 采集、侧重塔马舍克语并含 600 小时以上多语言无标注音频的工作、31 小时班巴拉语 Griot 数据集，以及众包的 Common Voice 和泛非口音的 AfriSpeech-200。这些工作或语种覆盖少，或以无标注音频为主，或众包规模有限，未能同时给出尼日尔 8 种语言的 1000 小时级原始音频与 100 小时级人工核对文本。跨语言自监督虽能缓解压力，但仍需目标语言的高质量验证集证明效果。

物理与统计瓶颈集中在三处。第一，广播存档多为陈旧设备录制，混有音乐片头、背景噪声和不一致的频率响应，直接训练会引入系统偏差。第二，除豪萨语和富拉语外多数语言缺少统一正字法，同词多拼写使词级评测天然带噪。第三，标注者仅覆盖扎尔马语和豪萨语，其余语言只能依赖 MMS 初转写，其在扎尔马语上 43.8% 的 WER 表明原始输出远未达到可用水平。

#### 语种谱系与采集背景

8 种语言分属 3 个不同语系，人口与地域差异明显。扎尔马语属尼罗撒哈拉语系，使用 6,000,000 人以上，是首都尼亚美的主要日常语言之一。图布语亦属该语系撒哈拉分支，主要分布于乍得与尼日尔北部荒漠地带，约有 1,000,000 人使用。卡努里语同样属尼罗撒哈拉语系，广泛分布于乍得湖盆地，使用 5,000,000 人以上，其中约 450,000 人生活在尼日尔。古尔曼切语属尼日尔刚果语系，分布于布基纳法索东部及尼日尔等邻近地区，使用 1,200,000 人以上。

布杜马语又称耶迪纳语，属亚非语系，集中于乍得湖周边，使用不足 200,000 人，代表性虽小但有助于覆盖极低资源语言。豪萨语属亚非语系，母语者约 50,000,000 人，第二语言者另有 20,000,000 人，尼日尔一半以上人口日常使用。塔马舍克语属亚非语系柏柏尔分支，由图阿雷格人使用，约有 1,200,000 人，并沿用提非纳文字。富拉语属尼日尔刚果语系，跨越西非多国，约有 25,000,000 人，方言分化明显。

尼日尔口头传统深厚，广播是信息传播的主要渠道。论文团队向多家广播电视机构致函说明目标与伦理安排，在获得授权后采集当地语言播客与新闻节目，并补充社区留存的宗教录音与公有领域宗教文本朗读。这种多源构成解释了设备与年代差异，也为后文去噪与切分留下必要性。采集过程强调致谢与开放共享承诺，并向贡献方回馈后续工具与模型。

### SALAN 覆盖八种语言的采集与转写总览

与最近的塔马舍克语侧重语料相比， SALAN 的增量在于首次把覆盖扩展到扎尔马语、豪萨语、布杜马语、古尔曼切语、图布语、塔马舍克语、富拉语和卡努里语 8 种语言，总量超过 2,000 小时，并给出 110 小时人工核对的扎尔马语 60 小时与豪萨语 50 小时。方法上保留以 MMS 做初转写再人工修正的思路，新增基于不确定性的主动学习扩标与多语言无标注继续预训练两条路线。原文未披露采样率、帧长、步长、码率与特征维度等信号规格，也未给出张量形状与码本设计。

下表汇总了各语言可用原始音频与机器转写量的分布，可据此判断语料重心与人工核对的覆盖边界。总量列反映广播与社区采集的原始规模，转写列反映经预处理后送入 MMS 的时长，修正列仅在具备标注者的语言上非空。阅读时请先对比扎尔马语和豪萨语与其他 6 种语言的数量级差异。

| Languages | Total Hours | Hrs Transcribed | Distribution Hrs Ad- justed |
| --- | --- | --- | --- |
| Zarma | 783 | 460 | 60 |
| Tubu | 12 | 12 | − |
| Kanuri | 17.66 | 17.66 | − |
| Gourmantche | 13.30 | 13.30 | − |
| Buduma | 13.27 | 13.27 | − |
| Hausa | 808.9 | 400 | 50 |
| Tamasheq | 192.32 | 100 | − |
| Fulfulde | 290.94 | 100 | − |

该分布显示扎尔马语 783 小时与豪萨语 808.9 小时构成主体，塔马舍克语 192.32 小时与富拉语 290.94 小时次之，而图布语、卡努里语等均不足 20 小时。机器转写对超过 50 小时的语言截取约 100 小时至 460 小时，对不足 50 小时的语言则全部转写。人工修正仅完成扎尔马语 60 小时和豪萨语 50 小时，其余 6 种语言仍停留在原始机器输出阶段，这是后文一切结论成立的前提。

若以 1 秒广播片段为例，原文逻辑链为去除每档节目开头 7 秒至 16 秒的固定音乐片头，经 Resemble Enhance 去噪增强保留人声清晰度，再按呼吸停顿策略切分为短句并在声调语言中保留轻微停顿，随后由 MMS 生成句级初转写并经强制对齐工具产生词级时间戳，最后按是否有标注者分流为人工修正或待验证两路汇入 SALAN。原文保留未切分未增强的原始文件，且未做说话人分离以避免自动标注偏置。

### 去噪切分与人工校验如何决定语料质量

预处理与切分细节决定了语料的声学一致性。团队先定位各台站固定片头并整体删除，再用 Resemble Enhance 去除瞬态噪声，同时保留说话人音色。切分沿用基于呼吸停顿的方法，但针对扎尔马语和豪萨语等声调语言做了保守调整，避免切掉携带语义的短暂停顿。所有原始长音频均被保留，异构麦克风与历史存档带来的信噪比差异虽经增强仍可能残留。

下面的流程图是理解半自动转写与对齐分流的关键，请沿自上而下的箭头先看主干四步，再聚焦中间菱形判断框如何把同一批对齐结果分为已验证与未验证两条支路。注意左右两路最终都汇入同一数据集，但质量等级完全不同，这直接对应后文仅两种语言可用于训练的事实。

[![原论文 Figure 1：Overview of the alignment and transcription workflow.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/8c93fe07d5f3/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/8c93fe07d5f3/figure-1.png)

*论文图 1：半自动转写与对齐流程：按有无标注者分流为已验证与未验证两路（原论文 Figure 1）。*

像素显示顶部为原始音频采集框，经由音频预处理框、自动转写框和词级时间对齐框逐级向下，箭头均为单一主路径。菱形框按是否有标注者分叉，右侧肯定分支进入人工审校框并产出已验证转写，左侧否定分支保留原始机器输出并标注为待未来人工验证后产出未验证转写，底部中央长框为 SALAN 数据集同时接收左右两路输入。该结构解释了为何仅扎尔马语和豪萨语进入右侧，而其余 6 种语言暂留左侧。

标注由 17 名 19 岁至 28 岁的尼日尔本地学生与开发者承担，均以扎尔马语或豪萨语为母语并具备计算机操作能力，经 CODELOCCOL 招募并通过表格界面作业。正字法以 Feriji 扎尔马语词典为基准统一常见词拼写，重叠语音只修正机器文本而不区分说话人，疑难片段经多人会商裁决。报酬低于市场水平，团队以数据集与模型的优先使用权作为补偿，这是人力仅能覆盖 110 小时的直接原因。

### 三种训练配置如何利用有限标注与大量无标注音频

训练部分明确了冻结与更新边界。团队刻意不微调 MMS 本体，以避免用同一模型既生成伪标签又做评测带来的偏置，转而选择 Wav2vec2 XLS-R 300M 参数与 Whisper-medium 769M 参数作为待训练模型。直接微调更新声学与语言建模部分，无标注继续预训练则先在多语言无标注音频上调整表示再转入目标语言微调。优化器、学习率与批量大小等超参原文未披露。

3 种配置共用同一扎尔马语划分。第一种为直接微调，仅用 10 小时人工标注训练与 2 小时验证。第二种在 Wav2vec2 上先用图布语等 6 种语言的 60 小时无标注音频做继续预训练，再用同样的 10 小时扎尔马语微调。第三种为主动学习，先用 10 小时模型对 450 小时扎尔马语无标注音频打分，挑出帧级 CTC 损失最高的 1,000 个片段约 5 小时经人工修正后扩为 15 小时训练集再做二次微调。

基线性能证明了微调的必要性。MMS 开箱在人工核对的扎尔马语 10 小时上为 43.8% WER 与 29.6% CER，在豪萨语 10 小时上为 35.3% WER 与 22.7% CER。人工核对文本自身因一词多形如 Kwara 与 Kwaara 并存，词级准确率估计仅 83% 至 94%，这意味着评测上限本身带有拼写宽容度。所有训练与预训练均在 80 GB 显存的 A100 上完成，训练轮数较少，原文定位为基准而非充分优化。

推理与部署路径原文披露很少。论文未说明自回归解码、分块流式、前瞻窗口、缓存策略、采样步数、首包延迟、实时率与显存占用，也未给出采样率与帧移，无法复原 1 秒输入的逐层张量形状。实验均为离线整句识别，未验证流式或端侧部署条件，后文的错误率结论仅在离线评测与人工核对文本下成立。

### 主动学习为何在扎尔马语上取得 25.3% 词错误率

评测协议需先讲清公平性前提。3 组实验共用扎尔马语同一 10 小时训练与 2 小时验证划分，设备均为 A100，指标均为 WER（词错误率）与 CER（字符错误率）且越低越好。结果均为客观错误率，未配人工听测的 MOS 或 ABX，也未报告多次运行的方差与置信区间。继续预训练所用 60 小时仅用音频做表示学习，主动学习新增的 5 小时则引入了额外人工。

下表集中了全部四行设置与结果，可直接对比模型规模、无标注用量、训练验证量与两项错误率。阅读时请先固定训练验证列，再看无标注列从 0 小时到 60 小时再到 450 小时的变化，最后落到 WER 与 CER 两列的下降幅度。注意第二行虽模型名空缺但对应 Wav2vec2 的直接微调结果。

| Model | Setup | Size | Unlabeled | Device | Train/Val | WER(%) | CER(%) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Whisper | Baseline | 769M | 0 hr | A100 | 10h/2h | 27.4 | 7.2 |
|  | Baseline | 300M | 0 hr | A100 | 10h/2h | 32.6 | 11.3 |
|  | + Unlabeled | 300M | 60 hr | A100 | 10h/2h | 30.7 | 8.4 |
| wav2vec2 | +Active Learning | 300M | 450 hr | A100 | 15h/2h | 25.3 | 6.2 |

数值显示直接微调已大幅优于 MMS，Whisper 以 27.4% WER 与 7.2% CER 好于 Wav2vec2 的 32.6% WER 与 11.3% CER。加入 60 小时多语言无标注后 Wav2vec2 降至 30.7% 与 8.4%，提升有限。主动学习达到所展示四行中的最优 25.3% WER 与 6.2% CER，相对 MMS 的 43.8% 与 29.6% 分别下降约 42% 与 79%。该最优依赖训练集从 10 小时扩至 15 小时与 450 小时无标注池的筛选成本，并非同等标注量的对比。

代价与短板同样清晰。多语言继续预训练仅带来 1.9 个百分点的 WER 下降，说明跨语言迁移在当前配比下收益较小。主动学习增益更大，但高不确定性片段的标注难度与 450 小时打分开销未被量化。未胜出项是 Wav2vec2 直接微调在两项指标上均落后于 Whisper 直接微调，而豪萨语虽有 50 小时人工核对却未参与任何微调实验。所有结论未覆盖其余 6 种语言，也未检验方言与口音变体。

### 结论在何种数据与部署边界下才成立

#### 覆盖边界与外推限制

方法的假设边界首先是标注覆盖不全。110 小时人工核对仅占总量 2,000 小时的一小部分，且集中于扎尔马语和豪萨语，其余 6 种语言的转写实为未经校验的 MMS 原始输出，词级错误几乎必然存在。论文承认异构采集导致的麦克风与声学环境差异经增强后仍有残留，且因未做说话人分离，数据集无法支持说话人分析或性别均衡研究。

未验证的部署条件限制了结论外推。实验仅在扎尔马语离线整句识别上完成，未测试噪声更大的社区录音、方言口音、重叠语音与低信噪比场景，也未报告流式延迟与计算开销。人工核对文本 83% 至 94% 的词级准确率与一词多形现象意味着 WER 本身存在拼写宽容度，25.3% 的最优值不宜直接理解为可用系统的用户体验。更大训练集与更长训练轮数下的表现仍属未知。

#### 复现要素与后续方向

复现需要区分三件事。数据层面，原文承诺以开放获取方式发布语料、对齐结果与训练模型并附伦理使用指南，但本次未收到可验证的可用资源确认，不能视为代码、权重或数据当前可下载。算力层面，直接微调与继续预训练均使用 A100，但超参与训练步数缺失。标注层面，17 人流程依赖 Feriji 词典与表格工具，复现他种语言需重建母语者队伍与正字法规范。

工程选型可据此取舍。若目标仅为快速得到可用的扎尔马语识别，Whisper 直接微调用 10 小时即可达到 27.4% WER，性价比最高。若有持续标注预算，主动学习用额外 5 小时高不确定性样本换来更大幅度下降，优先于盲目扩大随机标注。若需覆盖其余 6 种语言，则应先投入人工校验而非直接信任原始机器输出，并预留去噪与方言适配预算。

尼日尔是多语国家，当地语言在日常交流中占据重要位置，而青年识字率偏低，约 68.9% 的青年无法读写。论文据此估计语料与识别系统有望惠及 20,000,000 人以上群体，可用于媒体转写、信息获取与面向低识字人群的语音交互，也可支撑读写教育。这一判断建立在口语传播为主的社会结构之上，而非对现有系统可用性的断言。

后续工作首要目标是将人工核对扩展至 8 种语言各 10 小时，以降低对原始机器输出的依赖。随着识别精度提升，人工校验效率有望随之提高。论文还提出考察口音与方言变体、尝试半监督说话人分离，以及探索领域自适应与更大规模训练。这些方向均未在本轮实验中完成，不宜视为已有结论。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率、通道与特征维度，仅披露去除每档节目开头 7 秒至 16 秒固定片头，保留原始未切分文件，未做说话人分离，未报告延迟与实时率。
- **训练与评测数据**：八种尼日尔语言总量超过 2,000 小时，其中扎尔马语 60 小时与豪萨语 50 小时人工核对，评测用扎尔马语 10 小时训练与 2 小时验证，另用 60 小时多语言无标注音频与 450 小时扎尔马语无标注池筛选约 5 小时扩至 15 小时。
- **算力与训练耗时**：直接微调与继续预训练均在 80 GB 显存的 A100 上完成，由 RIT 计算部门提供算力，训练轮数较少，推理硬件原文未披露。
- **核心超参数与配置**：Whisper-medium 769M 参数与 Wav2vec2 XLS-R 300M 参数，主动学习挑选帧级 CTC 损失最高的 1,000 个片段，优化器、学习率与批量大小原文未披露。
- **推理速度与部署开销**：参数量为 769M 与 300M，实时率、首包延迟、吞吐与显存占用原文未披露，均为离线整句识别，未验证流式部署。
- **开源产物与协议状态**：原文称将公开数据集、对齐结果与训练模型并附伦理使用指南，但本次未收到可用资源确认，不能视为代码、权重或数据当前可下载。
- **附录与补充材料要点**：原文未披露独立附录，关键补充为第 9 节局限性说明异构噪声残留、无说话人标识与六种语言未校验，以及未来每种语言 10 小时校验与方言研究计划。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**5.7/10** | 创新 6.4/10 | 技术严谨 5.6/10 | 实验充分 6.0/10 | 清晰度 5.5/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 4.2/10 | 工程/实践 4.8/10
- 排名：后50% | 文档类型：数据集与基准
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.460`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.460/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.460.pdf)
- DOI：`10.18653/v1/2026.lrec-1.460`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：覆盖尼日尔8种语言超2000小时许可采集音频，其中110小时Zarma与Hausa经人工校对并统一正字法。

- 核心优势：在10小时Zarma上对比MMS基线与Whisper及Wav2vec2微调，主动学习取得WER25.3%与CER6.2%表内最低值。

- 核心优势：采用去噪增强与声调语言停顿保留切分并保留原始长音频，标注含Feriji词典规范与多人会商及词级对齐。

- 主要短板：除Zarma与Hausa外其余6种语言仍为可能含词级错误的原始MMS输出，去噪后仍残留噪声且未做说话人标识。

- 主要短板：仅10小时训练2小时验证而无独立测试集、无统计检验与无Hausa微调，主动学习增至15小时缺乏均匀扩标对照。

- 主要短板：表1转写小时数与正文转写100小时说法存在字面算术出入，原文未解释口径差异影响核对。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
