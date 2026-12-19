---
title: "MMAX-ja: A Japanese Audio Benchmark that Localizes, Extends, and Audits Its Source Benchmarks"
date: 2026-12-18
draft: false
tags: [音频问答, 音频推理, 基准设计, 基准测试, 跨语言]
categories: [论文速递]
description: "全球音频基准进入日语场景时，单纯翻译会把翻译噪声、上游错题与本地知识混入成绩；MMAX-ja 以 7,305 条本地化题和 775 条日本音源扩展题共 8,080 条，在 5 个大型音频语言模型上显示总体跨语言一致性并暴露歌声细粒度属性短板，同时审计出 394 条可疑题和 231 条本地知识题，但其构建依赖大量人工与模型闸门，且采样、硬件和公开可下载性尚未得到完整证实。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.28201"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "MMAX-ja：日语音频基准的本地化、区域音源扩展与上游审计"
paper_digest_original_title: "MMAX-ja: A Japanese Audio Benchmark that Localizes, Extends, and Audits Its Source Benchmarks"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.28201v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.28201v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.28201v1.pdf"
paper_digest_version_manifest_sha256: "ae585cb054c8249e0787f9a401861e7578009db692f57ad806933f49694b6341"
paper_digest_primary_task: "音频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-question-answering","label":"音频问答"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.cross-lingual","label":"跨语言"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "全球音频基准进入日语场景时，单纯翻译会把翻译噪声、上游错题与本地知识混入成绩；MMAX-ja 以 7,305 条本地化题和 775 条日本音源扩展题共 8,080 条，在 5 个大型音频语言模型上显示总体跨语言一致性并暴露歌声细粒度属性短板，同时审计出 394 条可疑题和 231 条本地知识题，但其构建依赖大量人工与模型闸门，且采样、硬件和公开可下载性尚未得到完整证实。"
paper_digest_reader_sections: [{"heading":"日语音频理解为何不能只靠翻译现成题库","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MMAX-ja 的双轨构造与 8,080 条条目总账","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"翻译轨把翻译质检与上游基准审计合并","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"扩展轨用日本环境声与歌声检验听觉贡献","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"五个大型音频语言模型的跨语言与扩展集表现","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"被标记题怎样翻转时间推理的子类排名","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复现边界：构造成本、评测条件与开放状态","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Daisuke Niizumi"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Yukiya Hono"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Haesung Jeon"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Ryo Sato"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Hayato Futami"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Quentin Jodelet"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Yu Nakagome"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Yuki Ito"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Yusuke Fujita"},{"affiliations":["Noetra Corp., Tokyo, Japan"],"name":"Yui Sudo"}]
paper_digest_abstract_sha256: "fd5b325a4eb9845d60f03e378da128618ef0daa952edd66ebe631db0234f54ce"
paper_digest_sidecars: {"citation.bib":{"sha256":"2116d52f169f4d4616db6ebbc65c7ea5d30aa629c1634435eff48719d4063c25","url":"/audio-research-portal/client/papers/2026-12-18/2612-28201/citation.bib"},"citation.json":{"sha256":"b69beff6316351ee32588bcbad3dd765e5f75218ee8a24a44ae5dea82b092c6a","url":"/audio-research-portal/client/papers/2026-12-18/2612-28201/citation.json"},"citation.ris":{"sha256":"1a03d2a79d0afa89a34c996a492d251b63c5eecad95287025f9d49bc30789c19","url":"/audio-research-portal/client/papers/2026-12-18/2612-28201/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"67c9ea9d120d83074945d6e4e3541c7851129b35ff43cac1579f342938e391ce","url":"/audio-research-portal/client/papers/2026-12-18/2612-28201/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "54cf6186b4221f5530926e283152d69ddb6f8020298d947724013aab39c4e35d"
paper_digest_api_reader_plan_sha256: "bb30cc5a2c317106468a25734c6eef9d83da7dae540c7bad5321ac4e1170ebb4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9cd046b2caa0721419e3a886c6fd59a8caa58ee4f84aed51d7241eb0be07d7d2"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f60dda3f394cd355a3c53369a2048ddf21f424b0a8c37ec264d7e1d32420dab3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "e49e045ea8b8175c41421493b8de35c66de5f62d842dde8748aacffdebe4f4c4"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "255653087a3d25eb442816f80b7b5cb050018a81bf33a54aca5290192d7a61a3"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 MMAX-ja：日语音频基准的本地化、区域音源扩展与上游审计

> 英文题目：*[MMAX-ja: A Japanese Audio Benchmark that Localizes, Extends, and Audits Its Source Benchmarks](https://arxiv.org/abs/2612.28201v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)
- **研究条件**：[跨语言](/audio-research-portal/papers/?concept=setting.cross-lingual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.3/10 | 技术严谨 7.1/10 | 实验充分 7.1/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Daisuke Niizumi：Noetra Corp., Tokyo, Japan
- Yukiya Hono：Noetra Corp., Tokyo, Japan
- Haesung Jeon：Noetra Corp., Tokyo, Japan
- Ryo Sato：Noetra Corp., Tokyo, Japan
- Hayato Futami：Noetra Corp., Tokyo, Japan
- Quentin Jodelet：Noetra Corp., Tokyo, Japan
- Yu Nakagome：Noetra Corp., Tokyo, Japan
- Yuki Ito：Noetra Corp., Tokyo, Japan
- Yusuke Fujita：Noetra Corp., Tokyo, Japan
- Yui Sudo：Noetra Corp., Tokyo, Japan

## 📌 核心摘要

**问题与瓶颈：** 大型音频-语言模型（LALM）需要依据声音回答语音、音乐与环境声问题，而常用的 MMAU、MMAU-Pro 与 MMAR 条目为英文，难以覆盖日语语境中的区域声音。单纯把题目译成日语还可能混入翻译噪声或只测地方常识。因此，区域音频基准既要检查通用听觉能力能否迁移到本地声音，也要审计源题是否真正依赖音频证据。

**核心思路与方法架构：** 核心洞察是把“日语本地化”与“日本声源扩展”分开，让翻译审计和音频贡献检查共同约束题目有效性。第一步是本地化轨：保持原始音频不变，语音题保留英语音频，经 LLM 参与起草或翻译并经过人工质量门控，把 3 项源基准的 7305 项译为日语；其间由含 12 名审阅者与双语术语表的 Review 回路审查，再按语义对齐、日语翻译质量、原题缺陷与地方知识四项标准执行 Verify 检查，并由判定者修正或重译，即使源题有瑕疵也按原意保留以便审计。第二步是扩展轨：从日本环境声与歌唱音频生成 775 项，其中 600 项基于 100 个环境声景、175 项基于 JVS-MuSiC 的 27 名歌手与 PJS 的 66 段音频；这些题先过质量、有效性与结构检查，再以有/无音频作答之差拒绝无需听音的题。第三步是汇总与零样本评测：两轨合计 8080 项、7980 个不同音频文件，不训练 LALM，而把同一音频分别配日语题和原英语题，比较多项选择题（MCQ）与指令遵循（IF）准确率，开放式（Open）题由 gpt-oss-120b 判分。这样，翻译审计约束源题噪声，有/无音频检查约束扩展题真正依赖听觉，最终服务于通用听觉能力向日语区域声音的迁移评估。

**关键实验与核心代价：** 在零样本日语评测的 MMAR-ja 上，Gemini 3.1 Pro 的准确率为 0.846，高于最强可比基线 Qwen3-Omni-30B-A3B-Instruct 的 0.755。5 个 LALM 的配对结果显示，去掉扩展题的翻译子集在日语与原英语之间，MMAR、MMAU 与 MMAU-Pro MCQ 的准确率差满足 |Δ| ≤ 0.057，排除 Qwen2.5-Omni-7B 后为 ≤ 0.033；IF 与 Open 的例外包括 Qwen2.5 的 -0.184 与 Gemini 3.1 Pro 的 +0.102。扩展声景题上各模型均高于对应翻译题，原文称平均差幅为 0.12–0.15；歌声题在 MMAU 与 MMAU-Pro MCQ 上则全体低于翻译题 0.07–0.27，例如 Gemini 3.6 Flash 在 MMAU 从 0.745 降至 0.480。Qwen3 去掉音频后，在扩展题上准确率下降 0.34、在翻译题上下降 0.23。审计在 7305 项中发现 394 个有疑问项（5.4%）和 231 个地方知识项（3.2%）；在 562 项时间推理子集中，Qwen2.5 于 192 个被标记项为 0.250、其余 370 项为 0.678，Nemo3 则为 0.599 与 0.522，子类排序发生翻转。全部重算时 5 个模型的总体排序不变，但分数最多移动 2.0 pt；音乐类内 5 个模型的地方知识题均低于基线，平均低 0.08（p = 0.005）。主要构造代价是人工复核与审计投入；原文未报告推理时延、吞吐、显存或 GPU 计算成本。

**适用边界与深读导览：** 结论受 3 项上游基准（其中 MMAU 使用公开 test-mini 子集）、100 个日本环境声景、歌唱语料及 5 个模型和零样本设置约束；原文未给出日语人工基线、审阅者间一致性或开放式 LLM 判分与人工评分的一致性，也未验证其他语种、其他模型家族或在线部署场景。阅读时应重点核对同一音频配对下日语全量 `JA`、去掉扩展题的配对子集 `JA−` 与原始英语 `EN` 的口径转换、有/无音频贡献、子类翻转以及音乐类内受控比较，避免把音乐子集结论外推到全部地方知识题。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 日语音频理解为何不能只靠翻译现成题库

现成的大型音频理解基准多用英语题面与全球音频，MMAU、MMAU-Pro 与 MMAR 被论文视作跨模态音频、音乐与语音推理的事实标准，但它们的英语条目难直接判断日语场景中的区域声音理解。把题面译成日语看似补齐语言入口，其测量目标却落在通用听觉感知能否迁移到日本声音：模型需要先听出录音环境、声源材质、生物活动、歌曲速度或调性，再结合日语问题作答；若答案可凭文化常识猜中，分数解释就需要回到文化常识，听觉能力的代表度随之下降。

这一测量目标会遇到两类噪声。其一是翻译与题面缺陷：语义偏移、重复选项、缺失正确答案，或题目本身不依赖音频，都可能让模型表现因非听觉因素下降或上升；其二是本地知识混入：题目若询问某口钟属于哪座教堂之类的特定常识，仅凭记忆也可能答对。论文因此分别检验“翻译是否改变同一批题目的成绩” 和“日本音源扩展题是否仍以听觉为依据”，并把上游缺陷审计写进构造流程，使原因定位更早。

对音频方向的入门研究者，关键工作是建立可复用的测量链路。音频文件作为固定输入，日语题面、选项和参考答案组成另一层；模型答题后还要按题型计算多项选择、指令遵循或开放式评判结果。若把不同子类按宏平均混在一起，或把本地知识题与真正听觉题合并，平均分会掩盖偏差，因此后文会反复区分按样本合并的准确率、子类排名和题目清单；三者各有口径。

论文还展示一个常被忽略的设计取舍：为了让原始意图保持可追溯，上游有争议的题目仍被翻译保留，同时另列可疑与本地知识清单供重新评分；因此同一批条目可能既进入主评测集，又出现在审计清单。清单条目的处理与清单命中率的口径会影响分母，后续表格与结果分析沿用原表列出的样本量 \(n\) 和原清单口径，保持分母一致。

### MMAX-ja 的双轨构造与 8,080 条条目总账

MMAX-ja 将 MMAU、MMAU-Pro 与 MMAR 的日语音频理解评测分为翻译轨与扩展轨：前者把 7,305 条原文条目本地化为日语，后者从日本音源新造 775 条题，两者合计 8,080 条。扩展部分使用 1.5 小时唯一音源，全部条目共用 7,980 个唯一音频文件，原音频片段保持完整；下面先看两条轨道如何汇入最终基准，再看各类条目数量。

![原论文 Figure 1：Overview of the MMAX-ja construction tracks.](/audio-research-portal/images/papers/2612.28201/figure-1-915464b9768d6128.png)

> **图片来源：** 原论文 PDF 第 2 页（含图 1）

*论文图 1：MMAX-ja 的两条构建轨：翻译轨经翻译、复核、校验与裁决修正输出翻译题及两张审计清单，扩展轨经生成、复核、校验与基准通过判定输出生成题（原论文 Figure 1）。*

图中左侧从全球数据出发，经翻译、人工复核、模型校验与人工裁决修正；校验未通过会返回重新翻译，通过后得到 7,305 条翻译题，并同时发布本地知识清单与可疑清单。右侧从区域数据出发，经生成、人工复核、模型校验及裁决修正；生成未通过会回到重新生成，汇合后再进行基准测试与通过判定，通过后才输出 775 条生成题。两张清单是审计输出，与翻译题并列记录，翻译题数仍为 7,305 条。

为了核对总量，原文给出按来源与题型拆分的组成表。表中行区分翻译所得、扩展所得与合计，列区分 MMAU-ja、MMAR-ja、MMAU-Pro-ja 的多项选择题、指令遵循题、开放题及总计；每个格子的对象是评测条目数，与模型正确率、唯一音频文件数或人工工时属于不同量纲。按这张表读数可以把翻译轨与扩展轨的贡献分开，也便于核对不同题型数量的分母。

|  | MMAU-ja | MMAR-ja | MMAU-Pro-ja MCQ | MMAU-Pro-ja IF | MMAU-Pro-ja Open | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Translated | 1000 | 1000 | 4593 | 87 | 625 | 7305 |
| Extended | 250 | 250 | 275 | 0 | 0 | 775 |
| Total | 1250 | 1250 | 4868 | 87 | 625 | 8080 |

合并各列可核对出翻译轨 7,305 条与扩展轨 775 条，总计 8,080 条。扩展只落在 MMAU-ja、MMAR-ja 与 MMAU-Pro-ja 的多项选择题三列，分别为 250、250 与 275 条；指令遵循与开放题的扩展项为 0，所以仍为 87 与 625 条。7,980 个唯一音频文件小于条目数 8,080，提示音频文件与条目之间存在共享或复用；原文未逐项说明哪些条目共享同一文件，因此这个差值只适合记录为总量关系。

### 翻译轨把翻译质检与上游基准审计合并

翻译轨以现有英文题为起点，先用大语言模型生成日语草稿，再由人工复核，随后由模型校验逐题检查四项标准：语义是否对齐、日语译文质量、原题是否存在重复选项等缺陷，以及题目是否依赖本地知识。构造模型为 Gemma 4；系统用人工编纂的日英双语术语表保持术语一致。复核阶段有 12 名审阅者，一名裁判累计投入超过 80 小时；任何未决标记都要人工确认、修改或驳回，并回到模型重新翻译，直至所有标记都得到处理。

审计结果有两张清单：7,305 条平行条目中，394 条为可疑题，占 5.4%；231 条被标为本地知识题，占 3.2%。前者多是不依赖音频的问题或缺失正确答案，也包含重复选项等原始缺陷，集中于 MMAU-Pro 的声学趋势估计与时间推理子类；后者有 83.5% 与印度或中国文化相关，在社会文化解释题中达到 20%。其中 338 条可疑题，占 394 条的 85.8%，属于此前审计之外。

按一条普通翻译题追踪，流程可写成一个闭环：英文条目先到翻译块，人工复核后进入模型校验；若判定不通过，就进入人工裁决与修正并返回重新翻译，通过后写回翻译集。原文特别说明，即使题目已有缺陷也仍翻译保留，以维持原始意图，所以 394 条或 231 条标记项仍留在 7,305 条中。此处仅作流程示例，用于说明一般流程；“标记” 是审计属性，分母仍按 7,305 条计算。

翻译轨还有两项口径。第一，MMAU 的本地化对象是该基准公开的 test-mini 子集，范围限定在这个公开子集。第二，语音条目保留英文音频，而 MMAU-Pro 的指令遵循题让模型接受日语指令、用英文回答，因此原文沿用其指标定义。读表时应把音频语言、指令语言和回答语言分开：日语题面只说明提问语言，语音内容仍按各题实际音频语言记录。

### 扩展轨用日本环境声与歌声检验听觉贡献

扩展轨依托日本音源和元数据生成新题，题目独立于翻译文本。环境声部分取“日本百选音景” 中的 100 个环境声景，写出 600 条题，考察录音环境、声源材质或生物活动等一般听觉属性；歌声部分取 JVS-MuSiC 的 27 位歌手与 PJS 的 66 段流派多样片段，写出 175 条一般听觉题，覆盖性别、音域、曲风、调性、速度和歌词，其中含 25 条多音频比较题。两部分合计 775 条，三组扩展音源共 1.5 小时唯一音频。

生成后的检查分两层。第一层与翻译轨相似：模型生成、人工复核、模型校验日语表达质量、题目有效性与结构一致性，再由人工裁决和修正；未通过就重新生成，直至所有标记都得到处理。第二层是基准检验：让被测模型分别在有音频与无音频条件下回答同题，用有音频时的准确率描述难度，用去掉音频后的下降描述音频贡献；若选项结构可被轻易猜出、答案泄漏或根本不需要听，题目就退回质量闸门。

因此这里的贡献集中在评测流程，模型架构沿用已有设置，论文未提出新的声学前端，也未报告采样率、声道、帧长、步长、码率、码本维度或中间张量形状。音频以完整片段原样送给已有的 5 个大型音频语言模型；评测阶段保持这些模型权重固定，均按零样本提示调用。构造阶段的大语言模型负责草稿与校验，人工负责裁决，与评测模型的能力评估属于两条通路。

扩展轨还刻意聚焦两类音源：日本语音与社会语义基准已有相关资源，因此扩展部分围绕环境声与歌声展开；题目尽量围绕声音本身可支持的属性设计，避免“某口钟属于哪座教堂” 一类过细地方常识。它的目标是看通用听觉感知能否处理日本环境声与歌声；日本冷知识在该设计中属于需要避开的噪声。最终 775 条通过条目进入基准，未通过者回到生成与校验回路；原文未披露各轮淘汰数量，生成环节的总体通过率因此无法计算。

### 五个大型音频语言模型的跨语言与扩展集表现

#### 评测条件与跨语言总体一致性

实验比较 5 个大型音频语言模型：开放权重的 Qwen2.5-Omni-7B、Qwen3-Omni-30B-A3B-Instruct、Nemotron 3 Nano Omni 30B-A3B Reasoning BF16，以及专有的 Gemini 3.6 Flash 与 Gemini 3.1 Pro。评测时把原文英文模板转换成日语零样本模板，音频文件保持原样；每个模型同时回答 MMAX-ja 与原英文基准的同一批条目，配对比较。多项选择题用选项匹配准确率，指令遵循题用原指标，开放式题由 gpt-oss-120b 评判。Nemotron 模型关闭思考，两款 Gemini 模型采用最小思考，所有成绩均为零样本结果。

跨语言总体检查显示，在 MMAR、MMAU 与 MMAU-Pro 多项选择三块上，五个模型由翻译造成的成对差值都满足 \(|\Delta| \le 0.057\)，除去 Qwen2.5 后不超过 0.033，说明整体移动较小。例外集中在指令遵循与开放题：Qwen2.5 在日语指令遵循上比英语低 0.184，反映其遵循日语提示的稳定性较弱；Gemini 3.1 Pro 的开放题差值达到 +0.102，原文将其归因于大语言模型评判波动。外部对照还显示，Gemini 3.1 Pro 在 MMAU 英文集上的 0.811 与既有报告一致，Qwen3 的 0.780 接近其报告值 0.775。

条目级检查比较 Qwen3 在同一题上用日语和英语的答案：它仅在一种语言答对的条目占 13.6%，仅打乱英文选项顺序时的不稳定比例为 11.8%，两者接近。这里的分母是所比较的同批条目；该结果说明翻译引入的额外波动有限，同时前段的指令遵循和开放式评判例外仍需保留。

#### 扩展题的表现方向与歌声细粒度属性

环境声扩展题占 775 条中的 600 条。原文报告，五个模型在这部分都比各自翻译题高，总体幅度约为 0.12–0.15，仅有两个模型名次移动超过一位，且都发生在 MMAU；这种一致抬升支持扩展题与翻译题处在可比较的难度方向上。Qwen3 的去掉音频检查显示，扩展题移除音频后准确率下降 0.34，翻译题为 0.23，说明这些环境声题确实依赖听，文字信息本身解释力有限。这里比较的是同一题在有音频与去掉音频条件下的表现，模型权重在评测中固定。

歌声扩展题的走向不同：在 MMAU 与 MMAU-Pro 多项选择题上，所有模型对歌声题都低于翻译题，差幅为 0.07–0.27，其中 Gemini 3.6 Flash 在 MMAU 从 0.745 降至 0.480；在 MMAR 上，歌声题改问曲风，两款 Gemini 的表现为达到或超过翻译题水平。按所问内容再分组时，有 3 个模型对歌词内容题全部答对，而所有模型在调性、速度与歌手属性合并的问题上最高为 0.51 及以下。这组对照把困难定位在细粒度音乐属性感知；所唱日语的理解本身则较易通过。

#### 本地知识题与其余翻译题的子集对照

为检验本地知识是否把难度推高到听觉之外，原文从 231 条本地知识标记中取 179 条多项选择题，与 6,414 条其余翻译多项选择题比较；全部题层面的模型差值有正有负，而 179 条中有 86% 属于音乐题，基线只有 28% 属于音乐题，所以又取音乐子集比较，音乐子集分别为 154 条与 1,804 条。下表列出按题数合并后的准确率小数，统计口径以样本合并为准，区别于百分数和各子类宏平均；差值保留原文 3 位小数与正负号。

| Subset | n | Qwen2.5 | Qwen3 | Nemo3 | 3.6 Flash | 3.1 Pro |
| --- | --- | --- | --- | --- | --- | --- |
| All items |  |  |  |  |  |  |
| Baseline | 6414 | 0.592 | 0.658 | 0.610 | 0.680 | 0.753 |
| Knowledge | 179 | 0.615 | 0.642 | 0.559 | 0.609 | 0.682 |
| ∆ |  | +0.023 | −0.015 | −0.051 | −0.071 | −0.072 |
| Music items |  |  |  |  |  |  |
| Baseline | 1804 | 0.656 | 0.714 | 0.662 | 0.697 | 0.757 |
| Knowledge | 154 | 0.617 | 0.630 | 0.558 | 0.597 | 0.688 |
| ∆ |  | −0.039 | −0.084 | −0.104 | −0.099 | −0.068 |

观察全部题行，只有 Qwen2.5 的知识组高于基线组，差值为 +0.023；其余 4 个模型为负，介于 −0.015 与 −0.072。两组曲风构成差异很大，这一行的解释需要结合音乐子集。转到音乐题内部，5 个模型的知识组都低于基线组，差值从 −0.039 到 −0.104，平均降幅约 0.08，原文置换检验给出 \(p = 0.005\)。这支持“在同类音乐题里，要求本地知识仍会增加听觉之外的难度”；表中展示值只有 3 位小数，个别格用显示值直接相减会差 0.001，应以原表差值为准。

### 被标记题怎样翻转时间推理的子类排名

可疑题在子类间分布不均。为隔离它们对子类的扭曲，原文聚焦 MMAU-Pro 时间推理的 562 条题，其中 192 条被可疑清单标中，其余 370 条未标中，并分别计算五个模型的准确率。这个比较定位在同一子类内部的标记与非标记对照；分母分别是 192 与 370，整体分母仍为 7,305 条。

结果出现排名反转：Qwen2.5 在未标记题上为 0.678、排第一，在标记题上仅 0.250、落到最后；Nemo3 则从未标记题的 0.522、垫底，升至标记题的 0.599、居首。原文解释说，Nemo3 对“信息不足” 一类确定性选项的偏好会人为抬高标记题得分，而标记题本多含缺失正确答案或不依赖音频等缺陷。由此可见，子类榜单若混入可疑题，会把模型偏好误读成时间推理能力。

把上述可疑题从 7,305 条中整体剔除或保留后重新评分时，原文报告五个模型的总体排名保持不变，总分最多移动 2.0 个百分点。这说明审计清单的主要价值在于修正分项解释和减少噪声，对总榜的改写则有限。原文未给出剔除后的完整重评分表、置信区间或逐模型移动数值，因此可报告的范围限于“排名不变、最高 2.0 个百分点”，具体升降仍待数据披露。

### 复现边界：构造成本、评测条件与开放状态

#### 适用范围与边界

这套基准的结论有明确适用范围。它处理日语题面下的日本区域声音，扩展源集中在环境声与歌声；已有日本语音及社会语义资源在该套件中保持独立，因此结论范围限于所覆盖的日语听觉任务，外推到其他语言或方言时需要另行验证。其贡献在评测与审计，论文未提出新的编码器、训练目标或流式系统；原文也未给出音频采样规格、帧级前端、显存、实时因子或时延，在线部署选型需要另找依据。这里的“区域声音” 由实际音源与题目筛选共同确定；扩展题需要同时通过日语质量、有效性与结构一致性检查，并在有声和无声条件下显示出音频贡献，才进入最终集合。语音题保留英文音频，指令遵循任务用日语指令、英文作答，因此原始 IF 指标仍可沿用。

#### 配对外生变量与解释边界

实验公平性建立在同题配对与音频保持原样上，同时受到若干外生变量影响。五款模型混合了开放权重与专有模型，专有模型的服务后端与完整版本信息在原文中未展开；Nemotron 与 Gemini 的思考设置不同，开放题还交由 gpt-oss-120b 评判，分数可能随评判模型与提示而变化。原文报告了跨语言差值界限，并在音乐题比较中报告置换检验 \(p = 0.005\)；多种子重复、置信区间、评判者一致性与人工听测则留给后续研究。因此，“总体一致” 对应所测模型、题面和协议下的观察，其普遍性需要更多验证。另一方面，在 Qwen3 的逐题比较中，仅一种语言答对的比例为 13.6%，与仅重排英文选项时的 11.8% 接近，说明翻译引入的逐题不稳定与选项顺序扰动处在相近量级；随机种子重复与人工听测仍是补充证据。

#### 扩展题、审计发现与作用边界

扩展题还带来能力诊断信息。在环境声扩展题上，各模型的得分普遍高于翻译题集合中的表现，平均高 0.12–0.15 的准确率；仅两款模型出现超过一个位次的排名移动，且都发生在 MMAU。歌唱扩展题在 MMAU 与 MMAU-Pro 选择题上整体低于翻译题，MMAR 的趋势则不同。按询问内容分组后，三款模型对歌词内容题全部答对；在调性、速度与歌手属性合在一起的问题上，所有模型最高为 0.51 及以下。跨语言校验还标出 394 条可疑题与 231 条本地知识题：前者在部分子类别中会翻转个别模型排名，知识题相对音乐题基线平均低 0.08 的准确率。这些数字适合作为定位评测噪声与能力缺口的线索，模型总体能力的结论需要更完整证据。

#### 构造流程与两层筛选

翻译轨从英文题干起步，模型生成初稿后进入人工审阅，再由大语言模型校验，把语义对齐、日语翻译质量、原题缺陷与本地知识四类问题分别标出，经人工判定和修正后再循环，直至所有标记都得到处理。扩展轨从三类日本音源元数据出发生成新题，除日语表达与结构检查外，还要比较带音频与去掉音频的答题表现：有音频的准确率反映题目难度，去掉音频后的下降量反映音频贡献；可被选项结构直接解出、泄露答案或无需聆听即可答对的题会被退回。两层筛选的分工是：前者防止翻译漂移和原题缺陷，后者确保新题仍依赖听觉。翻译题即使原文有缺陷也照译，音频片段保持原样，以保留原题意图并暴露缺陷。

#### 人工作业与计算成本

构造代价值得重视。翻译轨使用 12 名审阅者，并有一名裁判累计投入超过 80 小时；另有模型草稿、质量校验和重新翻译回路。扩展轨要经过带音频与去掉音频两套测试，才能筛除缺乏听觉贡献的题；歌唱题还按询问内容继续分组，以区分歌词理解与调性、速度、声区范围等细粒度属性。原文未给出每条目的平均人工分钟数或全流程计算预算，因此换语种成本目前只能按上述环节估计。可以确认的是，这是一个包含人机混合质量闸门的重流程；机器翻译结果进入基准前仍需完整校验。复现时既需要翻译文本，也包括人工仲裁和音频贡献复核。

#### 资源状态与复现条件

复现方面，论文正文表示发布 MMAX-ja 与配套的精选清单，脚注给出 Hugging Face 数据集地址；截至本文整理时，该地址和配套清单的公开可用状态尚未确认。论文未列出代码、模型权重或独立训练数据的公开仓库信息。计划复现的读者需要先确认数据获取方式、许可条款与版本一致性，并准备原始基准音频；在这些条件落实前，文中数字适合作为论文报告值，重跑基线需要重新核验。取得数据后，开放题的模型评判设置与专有模型版本也需一并记录，以保持跨次比较的可解释性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、位深、声道数、帧长与步长、码率、前瞻延迟或实时因子（RTF）；全部音频文件原样提供且不修改。扩展轨来自 1.5 小时日本音源，整个基准含 7,980 个唯一音频文件；语音题条目保留英文音频，指令遵循题使用日语指令并以英文作答。
- **训练与评测数据**：没有对被测大型音频语言模型进行训练：5 个模型均采用零样本提示评测。基准含 7,305 条由 MMAU、MMAU-Pro、MMAR 本地化而来的条目，以及 775 条利用 INCE-J、JVS-MuSiC、PJS 日本音源生成的条目，共 8,080 条；MMAU 使用其公开的 test-mini 子集，扩展音源时长 1.5 小时，原文未披露独立训练集或进一步划分。
- **算力与训练耗时**：无模型训练阶段，原文未披露评测或构造所用 GPU 或 TPU 的型号、数量、显存与总计算耗时。仅报告翻译轨有 12 名复核者，并有一名裁判累计投入超过 80 小时；构造阶段使用 Gemma 4 模型，开放式题使用 gpt-oss-120b 评判。
- **核心超参数与配置**：无训练超参数可报，原文未披露温度、优化器、学习率、批大小或损失权重。评测使用由英文模板翻译的零样本日语模板；Nemotron 3 Nano Omni 关闭思考，两款 Gemini 模型采用最小思考；开放式题由 gpt-oss-120b 评判；构造轨使用 Gemma 4 模型并由人工裁决标记。
- **推理速度与部署开销**：原文未披露实时因子（RTF）、单题推理时延、吞吐、显存或部署硬件。可核对规模为 8,080 条评测项与 7,980 个唯一音频文件；评测为离线逐题提供完整音频，不作流式切块或低延迟部署测试。
- **开源产物与协议状态**：论文正文称将发布 MMAX-ja，脚注列出 Hugging Face 数据集地址，并称公开精选条目清单；当前可达性与是否已经公开未被确认，不能按可直接下载来复现。原文未披露代码、模型权重或训练数据的独立公开仓库。
- **附录与补充材料要点**：所给材料未见附录；正文之外未获得额外附录中的采样规格、硬件信息、误差区间或附加实验表。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.28201v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：将 7305 项三套英文题本地化并新增 775 项日本声源扩展题，合计 8080 项且保留同一音频配对评测。

- 核心优势：跨语言审计发现 394 个有疑问项和 231 个地方知识项，其中 338 个有疑问项未见于既有审计集合。

- 核心优势：有/无音频检查显示 Qwen3 在扩展题下降 0.34、在翻译题下降 0.23，并以音乐内置换检验支持地方知识额外难度。

- 主要短板：原文未提供日语人工基线、审阅者资格与一致性系数，也未报告开放式 LLM 判分器与人工评分的一致性。

- 主要短板：英语人工基线 MMAU 0.822 与 MMAU-Pro MCQ 0.779 高于表列模型英语值，日语人工基线为 N/A，不能宣称全指标最优；地方知识受控结论仅限音乐子集。

- 主要短板：仅覆盖日本、三套上游基准和 5 个模型，MMAU 只用 test-mini；许可证、版本维护、评测代码及资源可达性均未核验。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-18 音频研究日报](/audio-research-portal/posts/2026-12-18/)
