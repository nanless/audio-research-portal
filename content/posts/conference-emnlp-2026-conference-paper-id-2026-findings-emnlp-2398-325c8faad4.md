---
title: "Interleaved Speech Language Models Latently Work In Text"
date: 2026-12-01
draft: false
description: "本研究追问交错语音文本模型是否在无转写监督下于中间层形成可解码的文本假设，采用对数几率透镜、潜空间检索与线性探针三路互证，在受控与自然语音上观察到当前词累计 Recall@10 达 61.88% 而下一词仅 23.91% 的分化，并发现该信号与事实知识检索呈 0.70 等级相关但尚不足以证明因果且可能挤占声学容量。"
tags: ["中间层词表透镜", "可解释性", "音频问答"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "交错语音模型在潜空间中隐式转写文本"
paper_digest_original_title: "Interleaved Speech Language Models Latently Work In Text"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2398"
paper_digest_workbench_source_sha256: "5bcadd433ca85da21a4e202e456cd7cf5c1c25d13e4a640a07317c465f546717"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.2398/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2398.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频问答"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本研究追问交错语音文本模型是否在无转写监督下于中间层形成可解码的文本假设，采用对数几率透镜、潜空间检索与线性探针三路互证，在受控与自然语音上观察到当前词累计 Recall@10 达 61.88% 而下一词仅 23.91% 的分化，并发现该信号与事实知识检索呈 0.70 等级相关但尚不足以证明因果且可能挤占声学容量。"
paper_digest_reader_sections: [{"heading":"语音与文本共用序列时模型究竟在何处思考","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"交错序列与三路解码构成的观测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"模态质量与词级召回的统计口径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"受控常识与自然语音中的隐式转录证据","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"初始化与交错比例如何改变文本潜空间","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["The Hebrew University of Jerusalem"],"name":"Talia Sternberg"},{"affiliations":["The Hebrew University of Jerusalem"],"name":"Gallil Maimon"},{"affiliations":["The Hebrew University of Jerusalem"],"name":"Yossi Adi"}]
paper_digest_abstract_sha256: "1a1955e32490f5cb7ccb8ccc036dec2d25a06bffc7638a1717f703bc9f8959e0"
paper_digest_sidecars: {"citation.bib":{"sha256":"72b95413cfef37c603f56db5eafe2ea4908d16812603da78c982dc768069283b","url":"/audio-research-portal/client/papers/2026-12-01/conference-325c8faad4972dee135b145d/citation.bib"},"citation.json":{"sha256":"3b7bb10e1e8b6618bb6c780fd520069ad9187a09871caa657535253c882d8972","url":"/audio-research-portal/client/papers/2026-12-01/conference-325c8faad4972dee135b145d/citation.json"},"citation.ris":{"sha256":"523e0b12b9c24457eb8be51cee9bcab8c680f358367e96647075f2101ff59f48","url":"/audio-research-portal/client/papers/2026-12-01/conference-325c8faad4972dee135b145d/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"bf63ac35c060cfd395f9785dbceb3d84cc4adc1e3c167456248abaf45c68c268","url":"/audio-research-portal/client/papers/2026-12-01/conference-325c8faad4972dee135b145d/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2398"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.2398"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.2398"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.2398/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.2398.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "31342fa7e901bab242d7bbc08369abc52be46e01a035fcdb8106cbcddb8185f3"
paper_digest_api_reader_plan_sha256: "2841a21a5e232e18a597eeeca8f2dcafa04077a8f038ef8ab476a97374b531a7"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "45c967d4420acd28195f2e297e21b63f99a370ed06e7a777170a9615c33426ec"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f7c081e9dea08cd09b691076c691701820f9ee6ffdb776d9f20df9ec0d5d1e8e"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b16a0c7400232909508050e4772e302f3d762d1edeaf4c67db7286887a98377b"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "fde79838beeab1c762f2c6692b5178dea7c835959922302212e08d00ea47632a"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.logit-lens","label":"中间层词表透镜"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"task","id":"task.audio-question-answering","label":"音频问答"}]
paper_digest_primary_method: "中间层词表透镜"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 交错语音模型在潜空间中隐式转写文本

> 英文题目：*Interleaved Speech Language Models Latently Work In Text*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2398`
> DOI：`10.18653/v1/2026.findings-emnlp.2398`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2398/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2398.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频问答](/audio-research-portal/papers/?concept=task.audio-question-answering)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing) → [中间层词表透镜](/audio-research-portal/papers/?concept=method.logit-lens)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Talia Sternberg：The Hebrew University of Jerusalem
- Gallil Maimon：The Hebrew University of Jerusalem
- Yossi Adi：The Hebrew University of Jerusalem

## 📌 核心摘要

**问题与瓶颈：** 交错式语音文本语言模型把离散语音单元与文本词元混排为单一序列，输入为波形经自监督量化后的单元流，输出为跨模态续写，期望在语音进语音出时保留语义与事实知识。纯语音模型语义偏弱，而交错训练可改善扩展规律，但内部如何协调两种模态尚不清楚。根本困难在于语音单元冗长且结构与文本不同，易导致注意力分散与决策锐化不足，仅凭最终似然无法判断是否共享语义空间。若表征始终停留语音域，跨模态迁移无从解释；若经过文本域，则须证明可解码内容与当前语音严格对应而非词频巧合。

**核心思路与方法架构：** 与最接近的纯语音或无交错基线相比，本文增量在于冻结模型并用三种互补解码器直接读取中间层文本信息，而不增加转录损失。以合成语音 “The capital of the United Kingdom is …” 为例，波形先变为每词对应多个 mHuBERT 单元的序列，与文本跨度按词边界交错，再送入 Llama 3.2 3B 或 Qwen 2.5 系列 Transformer。中间层隐状态经最终归一化与输出投影得到对数几率透镜分布，同时与 Red Pajama 文本均值表征做余弦检索，并训练线性探针分类当前词与下一词。三者均在词跨度内取最大聚合，模型训练仅用下一词元预测，解码时保持语音模型冻结，从而检验文本工作空间是否自发出现。

**关键实验与核心代价：** 在 282 条受控常识补全合成提示集上，模态占比显示早期 0 层至 2 层偏语音域，2 层至 25 层转向文本域，26 层至 28 层返回语音域。对官方 Llama 3.2 3B PI-1/3 模型，当前词累积 Recall@10 约为对数几率透镜 62%，隐空间透镜 69%，线性探针超过 80%，下一词与答案词可解码性较弱但仍高于同频基线。在同一 282 条合成集上以最终层累积 Recall@10 为指标，官方 PI-1/3 当前词 61.88 高于无交错 PST 的 3.75 与纯语音 PS 的 0.16，而交错占比 5/6 时跌至 2.66，呈非单调。跨模型常识准确率与当前词回忆的 Spearman 相关为 ρ = 0.70（p = 0.0053），下一词为 ρ = 0.65（p = 0.0119）。主要代价是过高交错损害对齐，且中间转录存在渐进构造与声学近音错误。

**适用边界与深读导览：** 结论成立前提是英语受控合成与 7 个自然语料上的词级对齐有效，且跨模型相关不等于因果，声学能力影响未评估。自然语音上官方 Llama 3.2 3B PI-1/3 的对数几率透镜当前词为 71.7，线性探针为 89.4，表明现象具泛化性，但合成受控提示规模小与对齐误差限制外推。欲复现公式与跨层累积、定位及持久性分析，可查阅下文方法概述和架构与实验结果中的对照表与分层曲线说明。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音与文本共用序列时模型究竟在何处思考

近年来语音语言模型常把离散语音单元与文本词元放在同一序列中建模，期望借助文本预训练获得语义能力。纯语音模型在常识与知识问答上表现偏弱，而交错训练在语音进语音出的语义扩展上显示出优势，但中间层究竟如何混合两种模态仍缺乏直接观测。本研究把这一空白作为核心问题，追问语音输入是否在内部经历可读的文本阶段，而非仅在输出层切换词表。

输入为一段自然或合成语音，例如英文问句 The capital of the United Kingdom is，经语音到单元模块转为离散单元序列，再与文本词元拼接为交错序列。模型需在同一词表中预测下一单元，最终经单元到语音模块还原波形。关键观察对象是每个语音词对应时间段内各层隐藏状态，而非仅看最终输出层的生成结果，这种逐层视角才能揭示计算过程。

已有解释工作多从静态对齐或级联角度切入，例如比较语音与文本表示的几何距离，或把音频模型等同于语音识别加语言模型的级联。这些视角能说明模态差距的存在，却无法回答生成式交错模型在逐层计算中是否主动构造文本假设。特别是模型从未接受转写监督，中间层出现可解码文本既意外又需严格对照频率效应加以验证。

典型系统包含 3 段处理：语音到单元模块先用自监督表示并量化为离散单元，联合模型对语音单元与文本词元的混合序列做下一词元预测，单元到语音解码器再把生成单元还原为波形。联合模型常从文本语言模型初始化，例如 Llama 3.2-3B 与 Qwen 2.5 系列，训练语料混合语音、文本与交错数据。观察重点落在联合模型内部各层隐藏状态，而非最终波形质量。

#### 交错数据的拼装方式与训练约束

交错序列的拼装依赖时间对齐的转写文本，每个词按词级边界被指定为语音或文本形态，相邻同形态词合并为片段。文本片段按常规分词处理，语音片段替换为对应离散单元，形如文本词后接 Hu14 Hu62 等单元再接文本词。采样时语音片段长度服从参数为 10 的泊松分布，语音词约占 30%。关键约束是全程仅用下一词元预测训练，不设语音识别损失，转写仅用于确定边界而不构成平行监督目标。

为检验事实知识，原文构建 282 个短问句的受控评测，每个问句仅有唯一单字答案，涵盖颜色、星期、月份、物品功能、首都、简单算术与数字序列等类别。问句经 Kokoro-82M 合成为语音，并用 Whisper large-v3 获得词级对齐，答案词在输入中缺失以便考察预测。同时从 7 个自然语料各取 300 条、共 2,100 条语音，覆盖朗读、访谈与描述性话语等多种风格，用于验证受控结论能否推广到真实录音条件。

#### 3 种解码视角如何分工

3 种解码方法从不同角度读取同一隐藏状态。对数几率透镜复用模型自身的最终归一化与输出投影，把中间层直接映射到联合词表，可计算语音与文本两类词表的概率质量。潜空间检索则在同一模型内收集受控文本中各词的上下文表示并取平均，用余弦相似度衡量语音状态与哪个词的文本表示更接近。线性探针为每层单独训练仿射分类器，在冻结主模型下检验当前词与下一词是否线性可分，三者互补而非重复。

词级统计把一个语音词对应的多个单元位置记为集合，只看首个词首词元以统一字符串匹配。模态质量取该集合内最大文本概率，词恢复则看目标词是否出现在集合内任一位置的前 \(k\) 个候选中，并按层累积至当前深度。为排除词频干扰，每个目标词配 20 个同频段干扰词并执行相同流程。核心问题于是具体化为三点：中间层能否解码当前词与下文，训练因素如何影响该现象，以及该信号与语音事实知识检索是否关联。

模态质量的计算只用对数几率透镜，因其输出为联合词表上的概率分布，可分别对语音词表与文本词表求和，文本词表更大时再以头部 200 词元复核以排除词表大小干扰。词恢复则统一看目标词是否进入任一对齐位置的前 \(k\) 个候选，并沿层向累积，只要在当前深度之前任一层命中即计一次。为排除词频干扰，每个目标词配 20 个同频段干扰词并执行相同流程，取平均召回作为对照。

为分离文本预训练与交错数据的作用，原文在 Llama 3.2-3B 上设置受控变体，按是否来自文本语言模型初始化区分预训练与随机起点，按仅语音、语音加文本、语音加文本再加交错区分数据构成，交错词元占比设为三分之一、三分之二与六分之五三档。全程仅用下一词元预测训练，转写仅用于定边界而不作识别监督，从而把隐式转录差异归因于初始化与数据配比。

### 交错序列与三路解码构成的观测流程

为直观理解隐式转录，先看官方模型对未说出答案的解码示例。下图以口语问句 The capital of the United Kingdom is 为输入，纵轴为 0 至 27 层，横轴为各语音词时段，颜色表示文本模态概率，格内标注最可能的相关文本词元。该示例贯穿后文的张量追踪，有助于建立对中间层文本化的第一印象。

[![原论文 Figure 1：Implicit transcription emerges without speech-recognition supervision.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/af9325b46a8c/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/af9325b46a8c/figure-1.png)

*论文图 1：口语问句中间层文本概率热图，未说出的 London 在顶层被解码（原论文 Figure 1）。*

热图表明底部 0 层几乎全为浅黄，文本概率接近零，表明输入仍处语音域。自 3 层起出现 cap 与 capital 等浅绿，中层 15 至 24 层大面积转为深蓝，依次出现 capital 、 america 、 Kingdom 与 Britain 等完整词形。顶层 27 层在问句结束后仍以较高概率解码出 London ，而该词并未被说出，说明中间表示不仅转写已听内容，还编码了对答案的文本预期。

与最近交错基线相比，本研究的增量不在生成结构，而在观测手段。模型仍沿用 3 段结构：语音到单元模块采用 HuBERT 特征加 500 类码本量化，联合语言模型基于 Llama 3.2 3B 或 Qwen 2.5 构建，单元到语音模块负责波形还原。关键改动是训练序列按词交错，采样服从泊松分布，文本跨度占比约 30% ，且全程仅用下一词预测目标，不设转写损失。原文未披露采样率与帧级维度，相关张量形状无法精确列出。

以 1 秒左右的问句片段为例，原始波形先被切分为若干语音单元，一个英文单词常对应中位数 6 个单元位置。文本跨度直接按词元切分，语音跨度替换为离散编号，形成文本与语音交替的混合序列。序列进入 28 层或 36 层变换器后，每层隐藏状态经最终归一化与输出投影可映射到联合词表。训练冻结量化器，仅更新语言模型，序列长度为 2,048 ，批量为 32 个样本，共 20,000 步，推理为自回归生成。

### 模态质量与词级召回的统计口径

在断言转录之前，需先确认中间层整体偏向文本还是语音。下图对比文本输入与语音输入在各层的模态概率，上面板统计全部词表概率，下面板仅统计前 200 个词元，以排除词表大小差异的干扰。黄色曲线为语音模态，青色曲线为文本模态，横轴为层序号，纵轴为概率。该分布决定了后续词级召回应在哪些层寻找信号。

[![原论文 Figure 2：Speech LMs operate in text. Modality distribution of inner state Logit Lens.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/af9325b46a8c/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/af9325b46a8c/figure-2.png)

*论文图 2：语音与文本输入在各层的模态概率对比，全部词表与前 200 词元（原论文 Figure 2）。*

曲线表明文本输入时青色曲线在 0 至 27 层几乎贴近 1.00 ，黄色曲线贴近零，说明文本始终停留在文本域。语音输入时黄色曲线在 0 层接近 1.00 ， 1 层后骤降至零，青色曲线则升至 1.00 并维持至 24 层， 26 层附近两线交叉，最终黄色回升至 1.00 而青色跌至零。下面板前 200 词元仍保留 3 段形态，只是中段青色呈 U 形回落至约 0.33 后再攀升至 0.84 ，证明中间文本化并非词表不平衡所致。

词级分析把每个语音词对应的单元区间记为集合，对数几率分布经输出投影得到每层每个位置的词表概率。模态质量定义为区间内某模态词表概率的最大值，用于刻画整体偏向。词恢复则看目标词是否在区间内任一位置进入前 k 名，对给定层之前任一层成立即计一次命中，由此得到随层单调不减的累计召回率。该定义对位置漂移稳健，但对稀疏信号更敏感。

为排除频率效应，每个金词配 20 个同频段干扰词，采用相同区间与累计口径计算对照召回。位置选择进一步比较区间最大值、后 1/4、末位、首位与平均位置命中率，以检验信号是否集中。原文报告目标常集中于至多 2 个位置，而区间中位数含 6 个单元，说明转录信号具有定位性。持续性统计则看首次命中后连续多层仍可解码的比例，以区分短暂命中与较长文本阶段。

### 受控常识与自然语音中的隐式转录证据

评测采用 282 个合成常识问句与 7 个自然语料共 2,100 条语音，合成使用 Kokoro 82M ，对齐使用 Whisper large v3 。事实知识以真假配对的对数似然比较计分，正确当且仅当真事实概率高于同类错误答案。解码指标为累计 Recall@k ，方向为越高越好。对照为同频段干扰词的相同口径，附录给出 95% 置信区间。本研究未安排人工听测，均为自动解码与似然计分。下表为官方 Llama 3.2 3B 交错比例 1/3 模型在受控集上的累计 Recall@10 精简展示，仅列出模型名与三项数值。

| Model | Cur | Next | Ans |
| --- | --- | --- | --- |
| SIMS Llama-3.2 PI-1/3 (official) | 61.88 | 23.91 | 41.60 |

精简表显示官方模型当前词为 61.88% ，下一词为 23.91% ，答案词为 41.60% ，三者均明显高于随机猜测，且当前词强于延续预测，符合转录比预测更容易的直觉。完整 8 变体对比见原文完整 Table 2（本精简表未列出）。为判断命中是孤立还是持续，下表给出同一模型在不同持续层数阈值下的留存比例，行按 Recall@1 、 Recall@5 与 Recall@10 划分，列按至少持续 5 、 8 、 10 与 15 层划分。该持续性视角可检验文本阶段是否形成稳定区间。

|  | ≥5 layers | ≥8 layers | ≥10 layers | ≥15 layers |
| --- | --- | --- | --- | --- |
| Recall@1 | 24.8% | 12.4% | 7.4% | 5.4% |
| Recall@5 | 31.8% | 18.7% | 12.1% | 7.9% |
| Recall@10 | 37.7% | 24.4% | 17.3% | 11.1% |

持续性表显示 Recall@10 下 37.7% 的已命中词可维持至少 5 层， 17.3% 可维持至少 10 层， Recall@1 下仍有 24.8% 维持至少 5 层，说明信号并非单层噪声。下图进一步展示 3 模型在当前词、下一词与答案词上的累计 Recall@k 随层曲线，实线为金词，虚线为频率对照，颜色区分 Recall@1 至 Recall@50 。该图将回答信号在层间何处累积，以及自然语音是否保持相同排序。

[![原论文 Figure 4：Full cumulative recovery using the logit lens.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/af9325b46a8c/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/af9325b46a8c/figure-4.png)

*论文图 4：三模型当前词下词与答案词的累计召回随层变化及频率对照（原论文 Figure 4）。*

曲线表明左列当前词实线远高于虚线，官方模型 Recall@50 终值约 0.75 ， Recall@1 终值约 0.37 ，中列下一词整体降至 0.45 以下，右列答案词居中约 0.55 。三行中官方 Llama 曲线整体高于另两行，而 Qwen 2.5 3B 在答案列的虚线在浅层一度接近实线，提示该条件下对照偏高，不能称为全面高于。曲线随层单调上升且较大候选包络较小候选，符合累计口径的定义。自然语音聚合结果保持当前词强于下一词的排序，但绝对值随语料起伏。

### 初始化与交错比例如何改变文本潜空间

为分离文本预训练与交错数据的作用，原文在 Llama 3.2 3B 上训练 8 种对照，覆盖预训练初始化与随机初始化，纯语音、语音加文本、无交错与交错比例 1/3 、 2/3 、 5/6 等组合。所有模型均用下一词预测训练 20,000 步，序列长度与批量保持一致，评测统一用对数几率透镜的最终层累计 Recall@10 。其中高交错比例变体在原文完整表中回落至个位数（本精简表未列出）。下表检验统计口径本身是否制造假象，对比 5 种聚合方式在 3 模型上的累计 Recall@10 。

| Span selector | Llama PI-1/3 | Llama PI-2/3 | Qwen PI-1/3 |
| --- | --- | --- | --- |
| Max over positions | 61.7 | 46.9 | 32.9 |
| Final 25% | 38.6 | 27.8 | 14.7 |
| Final token | 33.9 | 24.6 | 9.2 |
| First token | 9.2 | 5.8 | 1.8 |
| Mean over positions | 22.9 | 16.6 | 12.1 |

该表显示最大值行在三列分别为 61.7% 、 46.9% 与 32.9% ，末位行仍保留 33.9% 、 24.6% 与 9.2% ，首位行则跌至 9.2% 以下，说明需要一定声学上下文而非首包即解码。在该展示表的各列中，最大值行均为最高，末位行高于首位行，排序一致成立。下表转入不同候选宽度的视角，精简展示官方模型在放宽候选后的三项数值，完整多候选与多变体对比见原文完整 Table 7 与 Table 8（本精简表未列出）。

| Model | Cur | Next | Ans |
| --- | --- | --- | --- |
| SIMS Llama-3.2 PI-1/3 (official) | 73.75 | 45.78 | 56.80 |

该精简表显示放宽后的三项数值分别为 73.75% 、 45.78% 与 56.80% ，高于严格候选下的对应值，符合候选扩大单调不减的预期，但仍保持当前词强于答案词强于下一词的排序。下图把 14 个变体的转录召回与常识知识准确率放在同一散点中，左为当前词，右为下一词，横轴为 Recall@10 ，纵轴为知识得分，颜色区分架构，形状区分训练配置。该图将检验转录强度与知识检索的单调关联及其例外。

[![原论文 Figure 5：Implicit transcription correlates with factual knowledge retrieval.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/af9325b46a8c/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/af9325b46a8c/figure-5.png)

*论文图 5：转录召回与常识知识准确率的跨模型散点及等级相关系数（原论文 Figure 5）。*

散点表明两面板均呈上升趋势，斯皮尔曼系数分别为 0.70 与 0.65 ，对应 p 值约 0.005 与 0.012 ，在 0.025 阈值下仍显著。但并非严格单调，官方 Llama 圆点召回高达约 0.61 而知识仅约 0.57 ，低于部分 Qwen 三角点，后者召回约 0.40 而知识达约 0.61 。纯语音与随机初始化点集中于左下，个别无交错点知识略高而召回极低，说明关联存在但不足以解释全部差异，更不能视为因果证据。

### 假设边界与复现核对

解码成功仅证明信息可线性或几何恢复，不证明模型在生成时必然使用该文本假设。对数几率透镜受限于输出投影，潜空间检索依赖外部文本库的平均表示，线性探针则引入额外可学习参数，三者一致增强了证据，但均未做激活干预或通路阻断。转录与预测信号在时间上重叠，未观察到稳定的先转录后预测顺序，逐词的渐进示例仍属定性观察。

#### 信号在层间与位置上的分布特征

模态质量的层间曲线呈现 3 段形态：0 至 2 层以语音词表为主，2 至 25 层明显转向文本词表，26 至 28 层回落至语音词表以便生成。文本输入则全程集中于文本词表，说明该起伏为语音特有。非累积的逐层召回同样在中后段达到峰值后骤降，累积曲线的高值主要来自中间层的贡献，而非输出层的残留。

转录信号在词内位置上高度集中。官方 Llama 模型在任一位置取最大时前 10 召回为 61.7%，仅看末尾 1/4 时降至 38.6%，仅看末词元时为 33.9%，首词元仅 9.2%，位置平均为 22.9%。成功词层对中 82.2% 仅在至多两个位置命中，而中位词段含 6 个单元。持续性上，前 10 召回中 37.7% 的词例可维持至少 5 层，24.4% 维持至少 8 层，17.3% 维持至少 10 层，说明信号跨越连续中间层而非孤立闪现。

定性示例显示渐进构造与声学误差并存。单字 lime 先被读作 lie 再误作 line，white 先作 why 再收敛为 white，teacher 依次经过 tea 与 teach 再收敛，Pakistan 先出现 pack 再补足后续音节。这种从部分声学证据向完整词形的更新，解释了中层为何暂留语义无关但发音相近的假设，也提示转录噪声可能挤占后续推理的上下文容量。

跨模型相关系数最高仅 0.70，随机初始化模型亦有非零转录但知识偏低，个别无交错模型知识略高而转录极低，说明转录不能解释全部知识差异。原文未评测声学任务，若显式强化隐式转录，可能挤占韵律与音色等非词汇信息的容量，形成尚待量化的权衡。自然语音绝对值随语料起伏，合成问句的清晰发音与单一答案格式可能高估真实场景的强度。

#### 复现条件与应用取舍

复现需区分代码、权重与数据三件事。训练沿用 SLAMKIT，序列长度 2,048，批量 32，步数 20,000，交错采样泊松参数 10 与语音片段覆盖约 30% 词数，码本 500 类，对齐与合成工具已具名，但优化器、学习率与硬件型号在正文中未披露。项目页提及数据集与音频示例，本次未获可用性验证，不视为已公开。附录覆盖数据集统计、频率对照构造、层间与持续性曲线、自然语料分表与似然基准，可作为核对清单。

自然语音验证覆盖 7 个语料各 300 条，共 2,100 条，当前词恢复始终强于下一词，且普遍高于同频干扰对照，但绝对值随语料起伏，朗读清晰语料高于自发口语。似然基准显示随机初始化与无交错模型整体偏低，自研交错模型与官方版本表现接近，说明训练链路复现有效。若显式强化隐式转录，需权衡韵律与音色等非词汇信息的容量，原文亦未评测声学任务，留待后续量化。

潜空间检索的文本库取自留存的 RedPajama 文本，为每个评测词与随机干扰词收集上下文表示并按词取平均，形成与模型相关的词表示，再以余弦相似度排序取前 \(k\) 个作为候选。线性探针则在冻结主模型下为每层单独训练仿射分类器，输出覆盖分词器高频的 10000 词并纳入全部评测目标，训练用人们演讲语料中 5,000,000 个对齐语音词元位置，从而检验词汇信息是否线性可分。

知识评测为每个真事实配一个同类假事实，例如香蕉为黄色配香蕉为红色，仅当真事实的对数似然高于假事实时记为正确，以百分比报告准确率。跨模型关联覆盖 Llama 3.2 与 Qwen 2.5 的多种尺寸、初始化、训练预算与数据配比，共 14 个变体，仍用对数几率透镜的终层累积前 10 召回，等级相关显示当前词 0.70 与下一词 0.65 均呈正相关，并在校正阈值下保持显著，但原文强调这只是关联而非因果证据。

若目标为语音问答或事实检索，优先保留文本预训练并采用中等交错比例，避免过高交错稀释单模态上下文，同时用频率对照与严格位置选择器复核转录强度。若目标为韵律或音色敏感任务，需另设声学探针以防文本化带来信息损失。有试听页时可对照 lime 误作 line、white 先作 why 等渐进示例，观察部分词在中层暂留声学近似错误后再收敛的现象，但不宜将其作为性能保证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：离散单元基于 HuBERT 特征加 500 类码本量化，对齐使用 Whisper large v3 turbo ，合成使用 Kokoro 82M ，交错文本占比约 30% ，采样率与帧步长原文未披露，延迟与 RTF 原文未披露
- **训练与评测数据**：英文语音混合 LibriSpeech 、 LibriLight 、 VoxPopuli 、 TED-LIUM 、 People’s Speech 、 SWC 与合成 sTinyStories ，文本为 RedPajama 过滤版，受控评测 282 个短问句，自然评测 7 个语料共 2,100 条语音，探针训练用 People’s Speech 上 5,000,000 个对齐位置
- **算力与训练耗时**：基于 SLAMKIT 训练，序列长度 2,048 ，有效批量 32 个样本，共 20,000 步， GPU 型号与数量原文未披露，训练耗时原文未披露
- **核心超参数与配置**：下一词预测目标，无转写损失，交错采样泊松参数 10 ，文本占比 0.30 ，序列长度 2,048 ，优化器与学习率原文未披露，码本 500 类，探针词表 10,000 高频词加评测目标
- **推理速度与部署开销**：自回归生成，延迟、吞吐、显存与 RTF 原文未披露，未报告流式分块或前瞻窗口配置
- **开源产物与协议状态**：原文提及项目页提供数据集与音频示例，但本次未获可用性验证，代码权重与数据下载视为未确认公开，说明文档覆盖情况原文未披露
- **附录与补充材料要点**：附录含常识集统计与示例，频率对照构造，训练与交错细节，跨度聚合与定位，层间召回与持续性，自然语料分表，似然基准与定性示例，未提供证明与许可细节

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.9/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.6/10 | 工程/实践 4.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.2398`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.2398/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.2398.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.2398`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：冻结模型下三种互补透镜一致揭示中间层文本工作空间，并以同频段干扰词基线排除词频巧合。

- 核心优势：受控消融覆盖文本预训练与交错比例非单调退化，并在7个自然语料共2100条上验证泛化性。

- 核心优势：跨14个变体常识准确率与回忆的Spearman相关经Bonferroni校正后仍显著并报告p值。

- 主要短板：作者承认仅证明信息可及而非因果使用，未识别具体头层通路且未做干预提升转录的验证。

- 主要短板：仅英语282条合成提示规模小，自然语料绝对性能随声学语言特性波动限制跨语言外推。

- 主要短板：全文未提及代码与权重链接且无可验证官方URL，核心产物无法核对复用。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
