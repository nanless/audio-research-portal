---
title: "To Trust or Not to Trust: Retrieval-Augmented Fact Checking in Speech"
date: 2026-11-30
draft: false
description: "本文针对语音主张事实核查中文本能力难迁移问题，构建 3,879 条受控基准并对比六种文本语音检索推理流程，发现单加检索仅小幅改善而检索加思维链使思维微调模型达 86.1% ，代价是依赖转录质量、实体识别与显式推理且仍低于纯文本检索上界。"
tags: ["基准测试", "数据集", "检索增强", "语音", "音频推理"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音主张核查何时应信任检索证据"
paper_digest_original_title: "To Trust or Not to Trust: Retrieval-Augmented Fact Checking in Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2534"
paper_digest_workbench_source_sha256: "4ede0f11b1cb01ad28de84433ced5edf81fa5fe0c5c7c0eb34ab244b45baa5ae"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.2534/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.2534.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频推理"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "本文针对语音主张事实核查中文本能力难迁移问题，构建 3,879 条受控基准并对比六种文本语音检索推理流程，发现单加检索仅小幅改善而检索加思维链使思维微调模型达 86.1% ，代价是依赖转录质量、实体识别与显式推理且仍低于纯文本检索上界。"
paper_digest_reader_sections: [{"heading":"语音误信息核查为何需要跨模态证据对照","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"六种受控核查流程如何隔离模态与证据效应","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"转录检索分支怎样把语音主张与文本证据对接","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"文本语音差距有多大与检索推理带来何种增益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"检索器选择与识别误差如何限制核查上限","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"受控探针的适用边界与工程选型含义","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Debajyoti Mazumder"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Mamta Mamta"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"Abhirama Subramanyam Penamakuri"}]
paper_digest_abstract_sha256: "160c0ed4df1c02fb2dfa86dc2112a3d114ac5320d5b64c3e4d487b215775eb10"
paper_digest_sidecars: {"citation.bib":{"sha256":"b3d11ff1cbda7ea07f26bbcae20d9f4cc9d58c7bd86da11d9c4525b52e361f1d","url":"/audio-research-portal/client/papers/2026-11-30/conference-4a43e37a34a9b58cfb3de0a4/citation.bib"},"citation.json":{"sha256":"54bf8365a97985b9d6516f0408b491359d05326736aa809311caf1883ceab89c","url":"/audio-research-portal/client/papers/2026-11-30/conference-4a43e37a34a9b58cfb3de0a4/citation.json"},"citation.ris":{"sha256":"9e9cce14d15eb09a9e077b4d18df33566cf0c96e83c331b06afc0cbbc308f4bd","url":"/audio-research-portal/client/papers/2026-11-30/conference-4a43e37a34a9b58cfb3de0a4/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b7667455642aff50b9d059dae0cb53b7d2c16709e5de121b76a62547904c97c6","url":"/audio-research-portal/client/papers/2026-11-30/conference-4a43e37a34a9b58cfb3de0a4/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2534"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.2534"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.2534"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.2534/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.2534.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0114d2fa66b2b92e034777c220b1c5c73bf9af11738ef7c924af5ddd6b06cd89"
paper_digest_api_reader_plan_sha256: "f4fdda53f4665c86ad7bca96f3230992ab9361c87f16c17dbdae0a65ef23bf6c"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8bd32fd3b437881cba08789401ea45e53cd238368b5ca8d5bba33a7e0001cdb6"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "fbb0231f2c52eb4876b7947adc18707d364ecb5c5d4d725eac7bc3917f2ba06d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ece9f8ecf025ed6ec0cfcd7dd016f49900975a753e5a5c6abef534c67988baf0"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "566ef380b51409db0a4746693a357eb29183621e40bf9397de7e446f8cb196b6"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.audio-reasoning","label":"音频推理"}]
paper_digest_primary_method: "检索增强"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 语音主张核查何时应信任检索证据

> 英文题目：*To Trust or Not to Trust: Retrieval-Augmented Fact Checking in Speech*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2534`
> DOI：`10.18653/v1/2026.emnlp-main.2534`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2534/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2534.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频推理](/audio-research-portal/papers/?concept=task.audio-reasoning)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 5.4/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 6.6/10 | 工程/实践 6.2/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Debajyoti Mazumder：机构信息未能从会议 PDF 纯文本可靠映射
- Mamta Mamta：机构信息未能从会议 PDF 纯文本可靠映射
- Abhirama Subramanyam Penamakuri：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 在线新闻片段、播客、访谈、政治演讲与社交视频中的口头陈述常包含可核查的事实主张，而现有事实核查多针对书面文本，缺少以语音为核查对象的受控评测。直接把文本验证能力迁移到语音时面临两层困难，语音接口可能无法稳定激活参数中的事实知识，外部文本证据加入后模型还须把口头主张保持为待验证目标，而非把证据本身当作主张。论文把这一失效称为主张与证据混淆，模型在有证据时回答 Yes，常因复述证据内容而非比较两者是否一致。该困难在多模态适配后依然存在，同一模型对同一内容的文本输入与语音输入行为不一致，形成文本到语音的模态差距。

**核心思路与方法架构：** 与最接近的纯文本检索验证相比，增量在于把主张固定为语音，把证据固定为文本，并用六组受控条件分离模态、检索与推理各自的影响。VERISPEAK 基准包含 3879 条口头主张，覆盖年份 1451 条、地点 2226 条与关系 202 条，真假标签均衡，涉及 659 位人物与 60 个国家，知识源自 KVQA 传记并用 Wikipedia 补齐国家与性别字段。每条主张先用 Llama-3.2-3B-Instruct 抽取单事实无代词句子，再按类别做确定性扰动生成反例，年份偏移正负 10 年内非零整数，地点做同类型实体替换，关系做关系词或实体替换，无法生成反例的人物被剔除。全部音频用 Coqui TTS 引擎与 tacotron2-DDC 声码器以单说话人合成以排除音色线索，附带 Wav2vec 2.0 自动转写文本以保留真实部署中的识别误差，评测条件包括文本大语言模型参考 C0、文本大型音频语言模型 C1、语音大型音频语言模型 C2、语音加思维链 C3、转写检索 C4、转写检索加思维链 C5，以及音频查询检索与文本检索上界。评价指标为分类型准确率与三类平均准确率，另定义 \(\Delta = A(TLLM) - A(setting)\) 衡量相对文本基线的下降越低越好，\(Lift = A(setting) - A(SLALM)\) 衡量相对语音基线的提升越高越好，思维链缺可解析 verdict 时判错。

**关键实验与核心代价：** 在无检索无推理条件下，Qwen-7B 文本参考平均准确率为 75.3%，而 Qwen-Audio-Chat 语音仅为 50.4%，差距为 24.9 个百分点，Qwen2-Audio-7B 语音为 49.2%，Audio-Flamingo-3 从 71.8% 降至 58.5%，差距为 13.3 个百分点，证实模态差距普遍存在；Phi 正文称从 68.0% 降至 49.2%，差距为 18.8 个百分点，而表 3 语音基线为 53.3%，原文如此报告，存在字面算术出入，原文未解释。转写检索带来有限改善，上述三者分别从 50.4% 变为 51.8%、从 49.2% 变为 50.9%、从 58.5% 变为 60.0%，Phi 表值从 53.3% 变为 53.9%，正文则写从 49.2% 变为 53.9%，原文如此报告，存在字面算术出入，原文未解释。仅加思维链不能恢复语音验证，Qwen-Audio-Chat 从 50.4% 降至 44.9%，Qwen2-Audio-7B 从 49.2% 降至 44.4%，Audio-Flamingo-3 从 58.5% 降至 57.0%，Phi-4-multimodal 降至 16.7%，其中后者仅 29.8% 输出含可解析 verdict，主要反映格式失效。检索与思维链结合后一致改善，Qwen2-Audio-7B 从 50.9% 升至 57.0%，Audio-Flamingo-3 从 60.0% 升至 65.5%，Phi-4-multimodal 从 53.9% 升至 60.7%，50 例诊断显示无推理检索时仅 31% 抽取主张与原口头主张一致而 65% 与证据一致，说明推理有助于恢复主张与证据比较。思维微调模型 Audio-Flamingo-next-think 从语音基线 66.4% 经思维链升至 71.8%，再经转写检索升至 81.4%，检索加思维链达到 86.1%，超过 Qwen2.5-7B 文本基线 71.8% 达 14.3 个百分点，但仍低于文本检索上界 92.4% 达 6.3 个百分点。语音感知方面，大型音频语言模型转写词错率 (Word Error Rate, WER ↓) 总体在 0.13 至 0.23 之间，人类参考为 0.105，约 74% 编辑操作集中于人名等专有名词，非人名词条错误率约 3%，论文未报告 MOS 类主观听感评分，也未披露推理时延或吞吐实测。

**适用边界与深读导览：** 结论成立前提是名人传记类短事实、单说话人合成清晰英语与固定知识库检索，不覆盖自发语音、背景噪声、口音方言、多语、科学医疗因果与多跳主张，也不涉及开放冲突或时效证据。细读时可对照第 3 节原子抽取与负例规则、第 4 节六组提示模板与检索器配置、第 5 节 RQ1 至 RQ6 分解及附录 A 分层、附录 B 格式诊断与附录 D 抽取提示，核对表 2 平均准确率、表 5 思维模型对比与表 6 至表 10 词错率及可解析率。数据集已通过 Hugging Face 公开，可按真假标签与三类事实复现主要比较，但使用合成假主张时须依据文档标识其基准生成属性，不宜作为人物事实来源。

## 🔗 开源与复现资源

- 数据相关资源：<https://huggingface.co/datasets/abhiram4572/VeriSpeak> — 链接可访问（HTTP 200）；许可证：mit

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音误信息核查为何需要跨模态证据对照

在线误信息常以语音形式出现，例如新闻片段、播客、访谈、政治演讲与社交媒体视频。事实核查在此处的输入是一段语音主张，输出是对该主张真假的二值判断，判断依据是外部文本证据。与纯文本核查不同，模型必须先从声学中恢复主张内容，再将其作为待验证目标与文本证据对照，整个过程要求主张与证据在来源上保持分离，否则验证对象极易发生漂移。

为控制变量，本文构建名为 VeriSpeak 的探针基准，共包含 3,879 条语音主张，覆盖时间、地点与关系 3 类事实，正确与错误标签保持平衡。其中年份类 1,451 条，地点类 2,226 条，关系类 202 条。每条样本包含音频文件、由 Wav2Vec 2.0 生成的自动转录与真假标签。全部音频采用单说话人合成，避免说话人身份成为可利用的线索，从而孤立模态本身的影响。

下图展示基准中 659 位人物的国家与性别构成，横轴为人数，纵轴按国家排序，颜色区分男性、女性、非二元与未知，有助于理解数据偏斜来源与后续按性别和国家分层评估的必要性。阅读时可先关注美国与英格兰的条形长度差异，再观察尾部 45 个国家的合计规模，从而把握不同子集统计稳定性的背景。

[![原论文 Figure 2：Demographic breakdown of VERISPEAK’s 659 subject entities.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0963141272fb/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0963141272fb/figure-2.png)

*论文图 2：659 位人物按国家与性别的分布，美国占主导，尾部国家合计仍可观（原论文 Figure 2）。*

图中美国以 278 位居首，英格兰以 79 位次之，印度 42 位、德国 30 位、澳大利亚 28 位等随后，尾部 45 个国家合计 97 位。性别上男性 392 位占 59.5% ，女性 265 位占 40.2% ，另有非二元与未知各 1 位。这种分布说明结论在美国子集上统计最稳，而英格兰与印度虽最终准确率较高，但其纯文本参照本身更强，残余差距反而更大，因此分层解读十分必要，不可只看总体均值。

### 六种受控核查流程如何隔离模态与证据效应

与最近的文本事实核查路线相比，本文的实质增量是将验证目标从文字改为语音，并系统拆分模态、接口、证据与推理四因素。评估共设 6 种受控条件，记为 C0 至 C5 。C0 为纯文本大语言模型，C1 为同一主张改由大音频语言模型以文本输入处理，C2 为语音输入，C3 为语音加思维链，C4 为语音加转录检索，C5 为语音加转录检索加思维链。另设音频直接查询检索与纯文本检索上界作对照，以分离检索方式与推理能力的作用。

信号规格方面，原文未披露采样率、帧长、步长、码率与特征维度，因此无法给出 1 秒样本的逐帧张量形状与帧率变化，只能描述逻辑数据流。语音波形同时送入大音频语言模型与自动语音识别模块，转录文本经文本编码器编码后与知识库向量做余弦相似度搜索，取回的文本证据与原始语音及提示共同输入大音频语言模型，输出是或否。训练与冻结边界方面，原文未报告新增训练，所有模型均作推理评估，未说明参数更新范围。

下图以同一条虚假主张为例展示 6 条流程的输入形式、模型类型与输出正误，绿色对号表示判断正确，红色错号表示判断错误。阅读时可沿从上到下的顺序比较文本与语音输入的差异，再比较是否加入检索与推理的差异，从而建立后续差距与提升指标的对照框架，理解何种组合真正恢复了正确否决。

[![原论文 Figure 1：VERISPEAK probe pipelines for spoken fact verification.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0963141272fb/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0963141272fb/figure-1.png)

*论文图 1：六种核查流程对照同一虚假语音主张的输入输出，凸显检索与推理组合的修正作用（原论文 Figure 1）。*

图中输入主张为 J-Ax 是韩国歌手，正确事实应为意大利歌手，真值为否。纯文本大语言模型在 C0 答否正确，其余仅改接口或单加语音、单加思维链、单加检索的 C1 至 C4 均答是错误，只有语音加检索加思维链的 C5 答否正确。该对比直观揭示语音输入暴露差距，单加检索仍易混淆主张与证据，而推理有助于保持二者区分，是全文反复验证的核心模式。

### 转录检索分支怎样把语音主张与文本证据对接

转录检索分支是全文的核心机制。语音首先经自动语音识别得到转录，例如将一段关于演员的语音转写为文字，转录示例中甚至包含识别误差。转录经文本编码器编码，向量库中已存有知识库文本的编码，双方通过余弦相似度搜索取回最相关的编号证据，如编号 C3496 的人物简介。取回的证据与原始语音及提示模板共同构成大音频语言模型的输入，模型需以语音主张为验证对象，以文本为证据作对照，而非验证证据本身。

作为对照，音频直接查询分支跳过转录，用语音与文本共享编码器直接检索。该分支的召回率仅为 0.3% ，远低于转录检索中 multi-e5 的 85.6% ，说明跨模态直接对齐在此任务中不可靠。诊断显示，即使取回正确证据，标准模型仍常把证据当作待验证对象，50 例抽样中仅 31% 抽取出原主张，65% 抽取出证据内容，剩余 4% 为其他模糊情况。这种主张漂移是检索增益有限的关键瓶颈，也引出推理介入的动机。

下图细化转录检索流程中各模块的连接方式，左侧为语音与转录示例，右侧虚线框内为检索细节，顶部标注回答与正确标记。阅读时可沿语音到转录、编码、向量库再到大音频语言模型的箭头追踪数据走向，重点观察语音如何同时进入识别与验证两条通路，以及检索框如何通过编码器与向量库衔接。

[![原论文 Figure 3：TRANSCRIPT-RAG pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0963141272fb/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/0963141272fb/figure-3.png)

*论文图 3：转录检索流程中语音转录编码检索与大音频语言模型验证的连接关系（原论文 Figure 3）。*

图中大音频语言模型接收提示、语音与检索证据 3 路输入，输出为否并标记正确。右侧框内标注文本编码器采用 multi-e5 ，自动语音识别采用 Wav2Vec 2.0 ，向量库执行余弦相似度搜索，知识来源为维基数据。图中雪花符号暗示推理时模型参数未更新，但原文未明确冻结范围。整个流程说明转录质量与证据相关性共同决定后续比较的可行性，任一环节失配都会削弱核查效果。

### 文本语音差距有多大与检索推理带来何种增益

评测采用 3 类平均准确率，分别报告年份、地点与关系准确率及其均值。定义差距 \(\Delta\) 为纯文本基线准确率减去当前条件准确率，数值为正表示退化。定义提升 \(\mathrm{Lift}\) 为当前条件减去纯语音基线，数值为正表示改善。上界差距为纯文本检索上界减去语音检索加推理条件。思维链输出要求在 `<answer>` 标签内给出可解析结论，否则判错。所有结果为三次运行平均，硬件为三块 48 GB 的 A6000 。评测均为自动准确率，未包含人工听测，因此结论不涉及听感偏好。

下表整理 4 个模型族在纯文本、纯语音与转录检索增强后的准确率，单元格内数值均保留百分号，差距以百分点理解。该表覆盖文本到语音的主效应与检索的初步增益，便于对照后续检索器消融与思维链组合的进一步改善，阅读时可先比较同行三列的升降趋势，再关注不同模型族的差距大小。

| 模型 | 纯文本核查准确率 | 纯语音核查准确率 | 转录检索增强后语音准确率 |
| --- | --- | --- | --- |
| Qwen-Audio-Chat 对应文本基线 | 75.3% | 50.4% | 51.8% |
| Qwen2-Audio-7B 对应文本基线 | 75.3% | 49.2% | 50.9% |
| Audio-Flamingo-3 对应文本基线 | 71.8% | 58.5% | 60.0% |
| Phi-4-multimodal 对应文本基线 | 68.0% | 49.2% | 53.9% |

表中纯文本基线分别为 75.3% 、71.8% 与 68.0% 等，对应语音基线为 50.4% 、49.2% 、58.5% 前后的水平，差距最高达 26.1 个百分点。转录检索仅带来 0.6 至 1.7 个百分点的提升，平均约 2.3 个百分点，远未闭合差距。单用思维链反而使全部标准模型下降，Phi 模型更因格式失败跌至 16.7% 。检索加思维链则一致改善，标准模型平均改善 4.9 个百分点，思维微调模型达 86.1% ，超出其文本基线 14.3 个百分点，但仍低于纯文本检索上界 92.4% 达 6.3 个百分点。需说明原文对 Phi 语音基线一处写为 49.2% ，与附表 53.3% 及提升 0.6 个百分点的算术不一致，原文如此报告，存在字面算术出入，原文未解释。

下表为检索器消融结果，首行为召回率，其余行为各模型在不同检索器下的准确率，方向均为越高越好。该表保留纯语音基线与可实际运行的转录检索及音频查询策略，可对比转录桥接与直接音频查询的差异，阅读时可先看召回率行的数量级差异，再看各模型行的升降，特别关注音频查询列是否低于首列基线。

| LALM | SLALM | multi-e5 | Srtext LALM e5-v2 | msmarco | Sraudio LALM CLAP |
| --- | --- | --- | --- | --- | --- |
| Recall@1 (%) | – | 85.6 | 78.2 | 49.8 | 0.3 |
| Qwen-Audio-Chat | 50.4 | 51.8 | 53.0 | 53.8 | 49.5 |
| Qwen2-Audio-7B | 49.2 | 50.9 | 50.7 | 50.6 | 50.8 |
| Phi-4-multimodal | 49.2 | 53.9 | 53.4 | 53.8 | 52.2 |
| Audio-Flamingo-3 | 58.5 | 60.0 | 59.6 | 57.6 | 53.6 |
| AF-next-think | 66.4 | 81.4 | 80.5 | 74.1 | 60.2 |

转录检索中 multi-e5 召回率为 85.6% ，表现最稳，e5-large-v2 为 78.2% ，msmarco 为 49.8% ，而音频查询用 CLAP 仅为 0.3% ，导致其平均提升为负。Qwen-Audio-Chat 在 msmarco 下达 53.8% 反超 multi-e5 的 51.8% ，是唯一的例外。音频查询使 Audio-Flamingo-3 从 58.5% 降至 53.6% ，下降 4.9 个百分点，是明确的负例。结合 50 例诊断，模型常把证据误作主张验证，思维链的价值正在于恢复主张与证据的比较关系，而非补充知识本身。

### 检索器选择与识别误差如何限制核查上限

下表为各大音频语言模型生成转录的字错误率，数值越低越好，最后一列为总体，前三列按事实类型拆分。该表用于区分感知误差与推理误差，可与后续转录对照条件的退化幅度结合阅读，阅读时可先比较总体列的排序，再看年份与关系列的差异，判断误差是否集中于特定事实类型。

| LALM | Year | Location | Relation | Overall |
| --- | --- | --- | --- | --- |
| Qwen-Audio-Chat | 0.25 | 0.24 | 0.21 | 0.23 |
| Qwen2-Audio-7B-Instruct | 0.16 | 0.19 | 0.21 | 0.18 |
| Phi-4-multimodal | 0.16 | 0.20 | 0.27 | 0.21 |
| Audio-Flamingo-3 | 0.11 | 0.13 | 0.14 | 0.13 |
| Audio-Flamingo-next-think | 0.11 | 0.16 | 0.15 | 0.14 |

总体字错误率从 0.13 至 0.23 不等，Audio-Flamingo-3 以 0.13 最好，Qwen-Audio-Chat 以 0.23 最差，思维微调模型为 0.14 。人工可懂度参照为 0.105 ，说明合成语音对人清晰，模型转录仍有距离。进一步分析显示约 74% 的编辑操作涉及人名或专有名词，非人名错误率仅约 3% ，表明瓶颈在实体识别而非整体可懂度，而实体恰为核查年份、地点与关系的关键信息，识别偏差会直接传导至 verdict。

为估计识别误差的下游影响，原文增加转录对照条件，将模型转录交由配对文本模型核查，退化幅度为 5.6 至 11.6 个百分点，其中 Qwen-Audio-Chat 为 11.6 个百分点，思维微调模型仅 5.6 个百分点。下表报告思维链条件下可解析输出的比例，解析失败直接判错，有助于判断低分源于格式还是事实判断，阅读时可重点看 Phi 模型两列的跳变与其他模型高位稳定的对比。

| LALM | C3 Parseable (%) | C5 Parseable (%) |
| --- | --- | --- |
| Qwen-Audio-Chat | 98.8 | 98.8 |
| Qwen2-Audio-7B | 99.5 | 99.5 |
| Audio-Flamingo-3 | 91.9 | 91.9 |
| Phi-4-multimodal | 29.8 | 82.4 |
| Audio-Flamingo-next-think | 100.0 | 100.0 |

除 Phi 模型外，其余在两种思维链条件下解析率均在 90% 以上，Qwen 系列接近 99% ，思维微调模型达 100.0% 。Phi 在纯语音思维链下仅 29.8% 可解析，加检索后升至 82.4% ，其 16.7% 的低分部分源于格式不合规，不应单纯解读为事实判断失败。Qwen2-Audio-7B 在纯语音下恒答否仍得 49.2% ，说明接近随机的分数并非都可用恒答解释，标准思维链本身在无证据时不可靠，加证据后才显现比较价值。

分层显示时间类平均提升 11.44 个百分点最大，地点类 9.51 个百分点次之，关系类 6.68 个百分点最小且最终准确率最低，思维微调模型在关系类仅 83.17% ，低于年份类 88.56% 与地点类 86.66% 。男性主张提升 10.57 个百分点略高于女性 9.25 个百分点，但因文本基线更高，残余差距反而更大。国家层面美国提升 9.92 个百分点且残余差距最小，德国绝对最弱。主导趋势仍是模型驱动，思维微调模型跨切片更稳，标准模型跨国均弱。

### 受控探针的适用边界与工程选型含义

#### 受控探针的覆盖边界

作为受控探针，基准仅覆盖名人传记中的时间、地点与关系事实，未涉及科学、医疗、数值、因果与多跳主张。知识库源自名人传记并经维基百科补足出生国家与性别，将英国拆为英格兰、苏格兰、威尔士与北爱尔兰。探针共含 3,879 条语音主张，其中年份事实 1,451 条，地点事实 2,226 条，关系事实 202 条，涉及 659 位人物实体，分布于 60 个国家，美国占 278 位，英格兰占 79 位，男性占 59.5%，女性占 40.2%。设计支持文本验证、文本输入、语音输入、检索增强与推理增强之间的受控比较，正误标签保持均衡。

类别标记与正负例构造均受控，年份由 4 位数正则检出，地点由 spaCy 地理实体检出，关系由婚姻与亲属关键词在句级匹配。原子事实由 Llama-3.2-3B-Instruct 抽取为无代词单事实句，少于 4 词或含未消解代词者舍去。反例为确定性扰动，年份在负 10 至正 10 间取非零偏移，地点同类型互换，关系词映射或同类型实体互换。语音由单说话人 Coqui 语音合成引擎经 tacotron2-DDC 声码器生成，转写来自 Wav2Vec 2.0 且保留误差，检索固定在知识库内完成，未面对开放世界噪声、冲突与时效证据。补足过程含针对性核查，修复缺失或误解析字段，并统一历史国家名称表述。

#### 转录检索的执行分工与局限

转录检索、显式推理与思维微调构成一组搭配，各有分工。转录检索负责解决证据可得性，音频主张先经 Wav2Vec 2.0 转写为文本查询，再由 multi-e5 在向量库中做余弦相似度搜索并取回文本证据，语音本身仍为待验证对象，音频语言模型负责比对二者。原文比较显示，转录检索首位召回率达 85.6%，音频直接查询仅约 0.3%，前者平均提升约 2.3 个百分点，后者平均约为负 0.3 个百分点，因此转录方式更为可靠。转写检索后与文本基线的剩余差距仍为 23.5 个百分点、24.4 个百分点、11.8 个百分点与 14.1 个百分点，分别对应 4 个标准模型。

仅有检索仍不足以闭合差距，原因在于验证对象易发生偏移。对 50 条转录检索样本的诊断显示，仅 31% 抽取结果与原语音主张一致，65% 与检索证据一致，其余 4% 归为其他或模糊。模型此时常把检索文本误作待验证陈述并直接给出肯定判断，即使证据相关也无法帮助核查。转写查询之外还比较了 e5-large-v2 与 msmarco-MiniLM-L12-v3，音频查询则用 CLAP 跨模态映射，总体仍是转写检索更稳。这说明检索解决了证据来源问题，但未解决主张与证据的区分问题，需要显式推理介入。

#### 显式推理与思维微调的新增作用

显式推理负责保持主张与证据的区分，要求先在 `<claim>` 中逐字转录语音主张，再逐步比较年份、地点与人物关系，最后在 `<answer>` 中只写是或否，不可解析的输出记为错误。评测以各类别准确率与 3 类平均值报告，差距为文本基线减当前设置，提升为当前设置减纯语音基线。无证据时该提示并不可靠，标准模型的语音核查反而下降，Phi-4 多模态在条件 C3 下可解析率仅 29.8%，在条件 C5 下回升至 82.4%，其余模型可解析率多在 90% 以上，Qwen 模型约 99% 仍未改善，说明格式并非主要原因。有证据时推理才显现价值，4 个标准模型从检索无推理到检索加推理平均提高约 4.9 个百分点。

思维微调与即时提示存在差别。标准模型从条件 C2 的 58.5% 经条件 C3 的 57.0% 到条件 C4 的 60.0%，再到条件 C5 的 65.5%，提升为 7.0 个百分点。思维微调模型从条件 C2 的 66.4% 经条件 C3 的 71.8% 到条件 C4 的 81.4%，再到条件 C5 的 86.1%，提升达 19.7 个百分点，超出文本无检索基线 14.3 个百分点，但仍低于纯文本检索上界 92.4% 约 6.3 个百分点。三者搭配的原因在于检索提供可比锚点，显式推理执行比较，思维微调使比较更稳定，新增作用是恢复正确的验证指向。这表明推理主要用于主张与证据比较，而非从纯语音中恢复事实知识。

#### 复现条件与实体识别短板

复现方面，数据集经 HuggingFace 公开可用，当前可访问。模型实现依赖作者仓库或 HuggingFace 实现，参数量从 3.8B 至 8.2B 不等，实验基于 PyTorch 与 Hugging Face Transformers 实现，实验硬件为三块 A6000，每块具 48 GB 显存，结果为三次平均。评测含文本大模型条件 C0、文本音频语言模型条件 C1、语音条件 C2、语音加推理条件 C3、转写检索条件 C4 与转写检索加推理条件 C5，非推理提示直接要是否判断，推理提示要求先转录再逐步比较并严格解析标签，知识为取回的前列证据拼接。

识别短板集中在实体，WER（词错率）总体在 0.13 至 0.23 之间，人类听写约为 0.105，2 名听写者分别为 0.15 与 0.06，约 74% 编辑操作涉及人名或专有名词，非人名部分错误率约 3%。年份计分前统一等价数字表述，再与原文比对。转录对照条件将同一文本大模型分别喂原始文本与模型转写文本，两者差值在 5.6 至 11.6 个百分点之间，说明转写误差确有传导，但词错率高低并不完全决定核查成败，触及年份、地点与人物关系的关键实体错位影响更大。

#### 未来方向与对等核查目标

分层结果显示时间事实最受益，平均提升 11.44 个百分点，地点为 9.51 个百分点，关系为 6.68 个百分点。最强思维微调模型在年份达 88.56%，地点为 86.66%，关系为 83.17%，年份与文本基线的差距已转为负 2.96 个百分点，地点与关系仍余 13.32 个百分点与 11.76 个百分点。关系核查不仅要检出实体，还需保持主客体与方向，难度更大。文本基线在部分切片上本身更高，终值高不等于差距已闭合。

性别与国家差异相对较小，男性主张平均提升 10.57 个百分点，女性为 9.25 个百分点，最终准确率约为 67.1% 与 65.4%，与文本基线的剩余差距分别为 7.74 个百分点与 6.25 个百分点。美国主张平均提升 9.92 个百分点，剩余差距仅 5.11 个百分点，闭合最明显，英格兰与印度终值达 89.57% 与 89.24%，但剩余差距仍有 11.41 个百分点与 12.78 个百分点，德国提升仅 8.07 个百分点。理想目标是在知识可及范围内使语音核查接近文本水平，仅在开放或时效主张上依赖检索，始终以语音主张为验证目标并显式比较证据，当前 86.1% 与上界的距离仍需继续缩小。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与特征维度。音频为单说话人合成，内容为原子事实句，转录由 Wav2Vec 2.0 生成，检索编码用 multi-e5 ，未报告延迟、前瞻与 RTF 。
- **训练与评测数据**：VERISPEAK 含 3,879 条语音主张，年份 1,451 条，地点 2,226 条，关系 202 条，标签平衡，主体 659 位，覆盖 60 个国家。知识库源自名人简介并经维基百科补全国家与性别。每条含音频、自动转录与真假标签，无训练划分，均为推理评估。
- **算力与训练耗时**：实验基于 PyTorch 与 HuggingFace 实现，在三块 48 GB 的 NVIDIA A6000 上运行，结果为三次运行平均。原文未披露训练步数与耗时，无模型训练阶段。
- **核心超参数与配置**：原文未披露优化器、学习率与批大小。检索默认 multi-e5 ，对照 e5-large-v2 、msmarco-MiniLM-L12-v3 与 CLAP 。年份扰动偏移取自负 10 至正 10 ，提示要求直接答是或否，或按标签输出转录与结论。
- **推理速度与部署开销**：原文未披露 RTF 、延迟、吞吐与显存开销。模型参数量从 3.8B 至 8.2B 不等，思维微调模型为 8B ，推理需同时处理语音、证据文本与思维链提示。
- **开源产物与协议状态**：数据集经 HuggingFace 公开可用，当前可访问。模型依赖作者仓库或 HuggingFace 实现。原文未明确代码是否开源、权重是否提供一键下载与许可细节，系统不可直接运行，需自行拼接流程。
- **附录与补充材料要点**：附录含按类别性别国家的提升与差距分层、思维微调模型全条件结果、解析率与恒答诊断、失败案例、原子事实抽取提示、提示模板与参数量表。未披露许可限制，失效案例指向实体识别与主张漂移。

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 5.4/10 | 影响力 6.1/10 | 开源 6.0/10 | 可复现 6.6/10 | 工程/实践 6.2/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.2534`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.2534/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.2534.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.2534`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：3879条真假均衡口头主张覆盖年份1451条地点2226条关系202条，涉及659位人物与60国并采用确定性扰动生成紧对比负例。

- 核心优势：六组受控条件C0至C5分离模态检索推理影响，定义Δ与Lift并配套转写检索音频查询检索与文本检索上界对照。

- 核心优势：数据集经Hugging Face公开可访问并附音频转写与真值标签，探测显示数据文件检出许可证为MIT支持核对。

- 主要短板：RQ1与RQ3与RQ4正文与表格存在多处字面算术出入，如Phi基线49.2%与表值53.3%矛盾且原文未解释。

- 主要短板：探针仅限名人传记三类短事实与单说话人合成清晰英语固定库，不覆盖自发噪声口音多语及开放冲突时效来源。

- 主要短板：Phi在C3仅29.8%可解析混入格式惩罚且Qwen2在C2全判No坍缩，3次平均未报方差且人类可懂度仅2人50条。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
