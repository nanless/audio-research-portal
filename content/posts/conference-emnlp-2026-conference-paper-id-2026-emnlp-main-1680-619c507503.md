---
title: "RASST: Retrieval-Augmented Simultaneous Speech Translation"
date: 2026-11-30
draft: false
description: "RASST 针对同声传译中术语难译问题，用轻量跨模态检索器在不完整语音下提供术语提示，并用含噪声干扰的合成数据教会语音大模型判断是否与何时使用，ACL 与肿瘤学评测显示术语准确率提升 12.3–31.22 个百分点而检索开销可忽略。"
tags: ["检索增强", "语音大模型", "流式处理", "语音翻译"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "检索增强如何让流式语音翻译用准术语"
paper_digest_original_title: "RASST: Retrieval-Augmented Simultaneous Speech Translation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1680"
paper_digest_workbench_source_sha256: "42ad8193670b37297211cca32352c0868cd95757c7f0e626eefb3b406bdcf392"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1680/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1680.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音翻译"
paper_digest_score: 7.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "RASST 针对同声传译中术语难译问题，用轻量跨模态检索器在不完整语音下提供术语提示，并用含噪声干扰的合成数据教会语音大模型判断是否与何时使用，ACL 与肿瘤学评测显示术语准确率提升 12.3–31.22 个百分点而检索开销可忽略。"
paper_digest_reader_sections: [{"heading":"流式语音翻译为何在术语处容易失准","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"RASST 如何交错语音块、检索词与增量译文","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"多尺度语音文本检索怎样在不完整语音中定位术语","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"带噪声干扰项的语音大模型训练如何学会何时用词","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"ACL 与肿瘤学评测中术语准确率与总体质量的变化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"检索与训练各部件对最终译文的贡献分解","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Johns Hopkins University"],"name":"Jiaxuan Luo"},{"affiliations":["Carnegie Mellon University"],"name":"Siqi Ouyang"},{"affiliations":["Carnegie Mellon University"],"name":"Jiaxing Xu"},{"affiliations":["Carnegie Mellon University"],"name":"Lei Li"}]
paper_digest_abstract_sha256: "b3917c67e105b8ba5fc7a8c4a64ea83a11f470795c91668d8eae8ea31a8834de"
paper_digest_sidecars: {"citation.bib":{"sha256":"310b3e1823c2184535f017e7042802b352aabb5cae7b9e53c09b79f732e48825","url":"/audio-research-portal/client/papers/2026-11-30/conference-619c50750380e3e245091710/citation.bib"},"citation.json":{"sha256":"53b8164626684b366e641de7a7c16e1521d5b9a497c168394585591b01a67145","url":"/audio-research-portal/client/papers/2026-11-30/conference-619c50750380e3e245091710/citation.json"},"citation.ris":{"sha256":"7af3b644d88e83141a12b25a3120e47dd3b0e420d90ff830814265123710ab19","url":"/audio-research-portal/client/papers/2026-11-30/conference-619c50750380e3e245091710/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"521723b7a17669955670478aab0a1ccf2273595c17cd3f1ba114b49e472486f1","url":"/audio-research-portal/client/papers/2026-11-30/conference-619c50750380e3e245091710/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1680"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1680"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1680"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1680/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1680.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "39052f74ce6cde2dc338b799b2cdf85f78947c8ea4231ae019cb7d4f4a5fdfee"
paper_digest_api_reader_plan_sha256: "8ee212d38008deb247333b9476944a46defdc2819fa36540e0690d4a95e3ab08"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ae61e28e27199a5b98b2ddbc8ec960b20a8f494c52e57b43e52de157406cb474"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "be838147a6cd2feefef1500a57ad5aa8e207caf1bda211f4efb250b16fa135cd"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fb6ebbaae2e1eef5ab213e1c2eb56bacf95d197581c3fb6ad0275837b36c1ca4"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "1eb9bc7cc049eb0e3bac83ca08e614217fcf994f0cdd32a72210112f1c12efc4"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"model_family","id":"model_family.speech","label":"语音大模型"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "检索增强"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 检索增强如何让流式语音翻译用准术语

> 英文题目：*RASST: Retrieval-Augmented Simultaneous Speech Translation*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1680`
> DOI：`10.18653/v1/2026.emnlp-main.1680`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1680/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1680.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **模型家族**：[语音大模型](/audio-research-portal/papers/?concept=model_family.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jiaxuan Luo：Johns Hopkins University
- Siqi Ouyang：Carnegie Mellon University
- Jiaxing Xu：Carnegie Mellon University
- Lei Li：Carnegie Mellon University

## 📌 核心摘要

**问题与瓶颈：** 同时语音翻译需从部分语音增量生成目标文本，输入为采样率 \(f_s\) 下波形 \(s\) 按固定时长 \(l\) 切分的语音块 \(c_i\)，输出为逐块追加的目标语段 \(\hat y_i\)。基于语音大模型的近期系统显著提升了流式翻译质量，但在罕见术语与领域专有名词上仍频繁失误，如将 Shinzo Abe 音译为错误中文而非官方译名安倍晋三。人类同传依赖术语表，而将检索增强从语音识别与神经机器翻译直接搬运存在两处困难：部分语音下的跨模态检索须又快又准，且译文相对语音存在滞后，模型须判断每个候选术语是否采用以及在增量生成中何时插入。

**核心思路与方法架构：** 与同数据同基座训练但移除术语输入的 InfiniSST 相比，RASST 的实质增量是在交错式流式结构中为每块语音增加术语检索与条件生成，并用含噪声的合成数据教会模型取舍与定时。每到达时长 \(l\) 为 0.96 秒至 3.84 秒的块 \(c_i\)，因果语音编码器先对其连同 1.92 秒回看窗 \(c'_i\) 编码为帧特征 \(f_i\)，跨模态检索器再对多尺度窗口做平均池化并取与术语向量 \(g_j\) 的最大余弦相似度，从术语表 \(G\) 中经 FAISS 粗排加 Top-K 10 与阈值 \(\tau\) 为 0.78 精选得到候选集 \(G_i\)。该 \(G_i\) 连同源术语与目标译文以文本形式追加到块表示后，与语音上下文及已生成译文一起送入 Qwen3-Omni-30B-A3B-Instruct 语音大模型，模型每块最多解码 40 个词元生成下一段译文，训练中以 `<term>` 与 `</term>` 包裹真值术语译文以监督复制，推理前剥离标记评分。检索器与语音大模型均以 LoRA 微调，前者在可变时长上下文与难负例下学习，后者在含检索器真实噪声干扰项的条件下学习，从而直击部分输入失配与盲目复制两类根因。

**关键实验与核心代价：** 在 ACL 60/60 开发集 5 场英文学术报告的英中、英德、英日 3 个方向共 12 组语言延迟设置下，RASST 的精确匹配术语准确率全面高于 InfiniSST，提升幅度为 12.3-21.4 个百分点，在 ESO 肿瘤学测试集英德方向 4 组延迟设置下提升为 26.0-31.2 个百分点，且超过离线基线但与离线加真值术语的差距通常不足 5 个百分点。在 ACL 上 10 组设置的 BLEU 高于基线且最大提升为 3 分，而 XCOMET 得分与基线相当，作者解释为检索术语逐字插入更利于表层指标，且对齐目标术语仅占目标词元 10.66-18.06%，虽出现在 83.76-86.54% 的句子中。关键消融显示多尺度检索在英中延迟倍率 2 设置下取得 90.00% 术语准确率，高于仅用最大窗口推理的 84.72% 与最大窗口训练的 73.93%，而将术语表从约 0.2K 扩至 1K 再到 10K 时术语准确率下降不足 2 个百分点且 BLEU 下降不足 1 分。代价方面，检索器在 2 张 NVIDIA RTX A6000 上每块耗时 0.036 秒至 0.043 秒，仅为块时长的 3.75% 以内，论文未提供人工主观听测或人工翻译质量评估。

**适用边界与深读导览：** 上述术语收益成立前提是所需词条已存在于供给术语表中，当改用论文正文抽取的低覆盖术语表时源词覆盖率仅 23.95% 且增益大幅缩小，且结论目前仅在英语源语、学术报告与肿瘤教学两类领域及 Qwen3-Omni 基座上验证。未覆盖场景包括其他源语言、法律金融等术语密集领域、固定阈值之外的自适应去噪以及同音词混淆显式建模，部署时仍需考虑术语表构建精度与流式解码稳定性。欲深究窗口相似度与 InfoNCE 损失的公式含义可查阅下文方法概述和架构，欲核对多尺度、难负例与标记监督的完整消融可查阅下文实验结果，欲复现数据合成与超参数可查阅下文细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 流式语音翻译为何在术语处容易失准

同声语音翻译要求系统在仅听到部分语音时便开始输出目标语言文字，典型应用包括国际会议与跨语言交流。近期以语音大模型为骨干的流式系统显著提升了整体流畅度，但在技术概念、方法与数据集名称、人名地名及缩写等专有表达上仍频繁出错。原文以人物姓名为例，普通流式系统给出错误的音译写法，而正确译法需要外部知识才能确定。人工同声传译员常借助外部术语表实时处理专业词汇，这一做法为检索增强提供了直接启发。

原文将输入形式化为采样波形按固定时长切成的语音块序列，波形采样率为每秒若干个采样点，块时长为 l 秒，对应 L 个采样点，总块数为 I ，每步仅能看到截至当前的累计语音历史。系统维护由源语言术语与目标语言译法配对构成的双语术语表，检索器在每一步从表中选出候选子集并形成累计检索历史。生成策略依据历史语音、已生成译文前缀与累计检索历史决定输出一段译文或等待更多语音，若输出为空则继续等待，否则将片段拼接到已有输出，每步输出词元被赋予与块序号成正比的延迟，最终假设为各步片段的拼接。

已有路线已在相邻任务中验证检索价值，但流式语音翻译面临双重障碍。文本翻译的检索面向完整句子，语音识别的偏置词与语音时间对齐，而流式翻译只能依赖不完整语音完成跨模态匹配，且译文滞后于语音。离线语音大模型的术语注入方法不处理分块到达与延迟约束，若在术语尚未说完整或译文已错过插入位置时套用候选，将造成误用。因此模型不仅要判断是否采用候选术语，还要判断在增量生成的哪一处引入，这与转写任务有本质不同。

为此，原文在交错式流式框架上增加检索步骤，该框架在相邻语音块与增量译文输出之间交替推进。每当新的语音块到达，因果语音编码器给出其特征表示，跨模态检索器返回可能出现在其中的术语，系统将术语及其目标语言译法附加到语音特征之后再交由大模型解码下一段译文，解码以先前语音上下文与已生成译文为条件。为支撑上述流程，检索侧采用双编码器与多尺度窗口匹配，以应对术语时长不一与块边界截断，训练侧则合成包含真实检索噪声的监督数据。大模型同时观察术语在语音中出现的位置与译文滞后出现的位置，从而学到仅在证据充分时复制候选译法，并在合适的语句位置插入，使匹配精度与使用时机判断形成分工。

### RASST 如何交错语音块、检索词与增量译文

RASST 沿用 InfiniSST 的交错建模方式，将输入语音块、检索术语与增量译文放在同一自回归上下文中。每个语音块到达后，系统先由因果语音编码器得到特征，再由跨模态检索器返回可能出现在该块中的候选术语及其译文，随后大模型结合语音上下文与术语提示生成下一段译文。该设计保留了原有流式骨干，只新增检索分支作为实质增量。

下面一幅总体结构图最值得先看，它把两路输入、两次特征汇合与两次译文输出画在同一时间轴上，有助于建立端到端数据流的心智模型。图中底部波形、中间编码器与检索器、顶部大模型与译文的箭头方向需要按顺序跟踪，才能理解术语提示在何处进入生成过程。

[![原论文 Figure 1：Overview of RASST. RASST interleaves speech chunks, retrieved terms, and translation outputs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5746f4dc84a9/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5746f4dc84a9/figure-1.png)

*论文图 1：语音块、检索术语与增量译文交错推进的整体流程示意（原论文 Figure 1）。*

从像素看，底部示例语句中绿色高亮的 Shinzo Abe 与 PM 分别对应右下角两个术语框。Chunk 1 与 Chunk 2 的箭头同时指向左侧因果语音编码器与右侧跨模态检索器，编码器输出 Feature 1 与 Feature 2，检索器输出 Terms 1 与 Terms 2，两组表示交叉汇合后送入顶部大模型。大模型上方 Translation 1 输出对应人名的中文译法，Translation 2 输出包含首相含义的后半句，直观体现了检索先行、生成滞后的时序。

推理执行路径按语音块循环推进，块时长取 0.96 秒、1.92 秒、2.88 秒与 3.84 秒四档，每到达一块调用一次语音大模型并至多生成 40 个新词。检索侧每次编码当前块附加 1.92 秒回看，只查询右边界落在当前块内的窗口，避免使用未来语音。解码采用温度 0.6 的采样配置，输出前剥离训练用辅助标签，延迟以 StreamLAAL 衡量，质量以术语准确率、BLEU 与语义分数衡量。

### 多尺度语音文本检索怎样在不完整语音中定位术语

检索器采用双编码器结构，文本侧用预训练 BGE-M3 编码器取首位特殊位置的表示作为术语向量，语音侧用 Qwen3-Omni 的音频变换器加一层线性投影映射到相同维度。由于术语时长差异大，系统不把整段语音压缩为单一向量，而是保留帧级特征并在多个尺度上做窗口平均池化。原文未披露采样率、帧率与向量维度，只给出帧数为 m 的抽象形状与余弦相似度取最大值的选择规则。

下面一幅多尺度示例图把 3 帧语音与一个术语的匹配过程具体化，适合对照窗口枚举与相似度取最大两个动作来理解。图中左侧 3 个蓝色方块为帧特征，上方 3 组括号为不同跨度的窗口，右侧 3 个数值框为各自相似度，顶部虚线箭头标出最终取值，阅读时应先看窗口覆盖范围再看数值大小。

[![原论文 Figure 2：An example of multi-scale inference.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5746f4dc84a9/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5746f4dc84a9/figure-2.png)

*论文图 2：多尺度窗口平均池化后取最大余弦相似度的检索示例（原论文 Figure 2）。*

从像素看，底部语音对应 Shinzo Abe was，文本侧术语为 Shinzo Abe。3 个窗口的平均池化特征分别得到 0.5、0.3 与 0.7，其中覆盖前 2 帧的窗口得分最高，顶部标注的整体相似度 Sim 为 0.7，正是对 3 个窗口取最大值的结果。该机制避免了长窗口稀释短术语的证据，也避免了短窗口截断长术语，训练时则用强制对齐得到的最小包围窗口替代最大值以提供更准的监督。

以贯穿全文的例句为例，若 1 秒语音块包含 Shinzo Abe 的起始部分，系统将其与 1.92 秒回看拼接后编码为帧序列，每种窗口分别查询 FAISS 内积索引得到 Top-K 候选，再按相似度做第二轮 Top-K 合并与去重。最终只保留相似度不低于 0.78 的候选，每块至多保留 20 条，低于阈值的噪声提示被丢弃。该阈值在开发集上选择为至多损失 1% 召回，目的是用小幅召回代价换取约一半噪声下降。

### 带噪声干扰项的语音大模型训练如何学会何时用词

#### 合成数据的两条来源

检索器训练数据完全合成，因为富含术语的语音稀缺。第一条来源为 GigaSpeech 多领域英文语音库，先用强制对齐工具得到词级时间戳，再抽取名词短语作为候选术语，并在术语周围截取时长可变的语音上下文，得到 4,700,000 对训练样本。可变时长覆盖 2.88 秒至 5.76 秒，对应推理时不同语音块与 1.92 秒回看的组合，因而能包容跨越块边界的术语，也为推理时灵活选择上下文长度留下余地。

第二条来源为 Wikidata 知识库实体，先过滤出同时具有英文标签与类型三元组的短术语，要求术语较短且具有非空描述，并通过类型频率采样避免高频类型主导，评测中出现的术语在训练前剔除。再用大模型为每个保留术语生成三句 5 至 15 词的讲座式语句并用语音合成模型生成音频，得到 2,900,000 对样本。合成语句要求完整包含术语原形，句式与术语位置多样，发言人提示随机取自英文语音库，两条来源都经过同一强制对齐流程，以获得术语在语音中的起止位置。

#### 检索结构与两阶段训练

检索器采用双编码器结构，文本侧使用预训练多语嵌入编码器将源语言术语映射为特征向量，语音侧使用语音变换器加线性投影映射到相同维度。推理时编码器读取当前语音块连同 1.92 秒回看，得到多帧语音特征，再对多种尺度的窗口分别做平均池化，术语与语音的相似度取所有窗口余弦相似度的最大值。系统在术语向量上建立内积索引，对每个窗口发起前 10 名查询形成候选池，再按相似度做第二次筛选并去重，最后丢弃低于 0.78 的候选以抑制噪声。

检索训练采用对比损失，除批量内负例还挖掘困难负例。训练中间隔 50 步用当前检查点为每个正例检索最相似的前列术语作为负例，默认困难负例数为 1,024 个，全局批量为 8,192 条，温度固定为 0.03。由于训练时通过对齐已知术语在语音中的时间戳，相似度计算绕开全部窗口的最大值，直接取包住该术语的最小窗口。语音与文本编码器均插入低秩适配器进行更新，语音侧作用于注意力与前馈投影，文本侧作用于注意力投影，优化器为 AdamW 并采用余弦退火与梯度裁剪策略。

语音大模型训练的关键是缩小训练与推理的失配。若每步总是放入正确术语，模型在推理遇到检索错误时会脆弱，因此原文先用训练好的检索器对每个语音块做真实检索，再把检索到的干扰项与正确术语一起放入提示。训练用交错式三语数据并抽取 12,500 条微调，术语表规模为 140,000 条，每步至多保留 20 条。训练目标只对译文词计算交叉熵，正确术语译文两侧包裹特殊标签以鼓励直接复制，标签在评分前剥离。由于训练数据中术语出现于语音的时刻早于其译文出现的时刻，模型也能隐式学到等待完整证据后再插入译法的时机。

### ACL 与肿瘤学评测中术语准确率与总体质量的变化

#### 评测口径与公平性

评测覆盖 ACL 60/60 开发集的 En–Zh、En–De 与 En–Ja 3 个方向，以及 ESO 肿瘤学培训视频的 En–De 方向。ACL 每场演讲整体输入不做预切分，术语表为领域专家标注并去重后保留 238 条。ESO 经多阶段抽取与人工核对保留 212 条源语言术语，并用领域外术语扩充至 1,000 条与 10,000 条以检验扩展性。延迟用 StreamLAAL，质量用 SacreBLEU 与 XCOMET-XXL，术语用严格精确匹配为主并辅以宽松形态匹配。对照基线包括同骨干同数据的 InfiniSST、无检索训练的流式系统、离线系统与离线加正确术语的上界，解码与分块设置保持一致。

下表把分散在正文中的主要数值结论集中为精简对照，阅读时注意第一行为跨数据集总体表述，后两行为分数据集的具体百分点区间，单位已与原文引文保持一致。正文完整 Table 3 与完整 Table 4 的细节未在此表列出，相关消融数值见后一节的精简子表。

| 评测条件 | 术语准确率提升 | 总体质量变化 |
| --- | --- | --- |
| 跨 ACL 与 ESO 全部语言与延迟设置 | 12.3–31.22% | BLEU by up to 3 points |
| ACL 12 种语言延迟组合 | gains of 12.3–21.4 percentage points | 10 组 BLEU 更高，最大约 3 分 |
| ESO En–De 4 种延迟设置 | gains of 26.0–31.2 points | BLEU 提升但语义分数未一致提升 |

该精简表支撑的判断是术语收益在全部条件下为正，且肿瘤学术语收益更大。ACL 上许多被标术语为常见词因而基线已不低，而 ESO 肿瘤学术语更专更难，检索带来的增量更显著。BLEU 在 ACL 12 组中有 10 组更高，最大约 3 分，但在个别低延迟点两系统接近。XCOMET 两系统总体相当，原文解释为检索促使模型逐字复制目标术语，更利于字面匹配指标而非神经语义指标。需要强调本研究无人工听测，全部质量结论来自自动指标与代理模型。

下面一组质量延迟曲线展示了上述分语言细节，阅读时应先看横轴延迟与纵轴指标方向，再比较红色星形与蓝色三角两条线的相对位置。图中另有两条水平线分别表示离线系统与离线加正确术语的上界，可用于判断流式检索结果距离理想提示还有多远。

[![原论文 Figure 3：Quality–latency trade-off on ACL 60/60.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5746f4dc84a9/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5746f4dc84a9/figure-3.png)

*论文图 3：三种语言下术语准确率与总体质量随延迟变化的对比（原论文 Figure 3）。*

从像素看，首行三幅术语准确率子图中红色 RASST 线在 4 个延迟点上全部高于蓝色 InfiniSST 线，且多数点高出约 10 个百分点以上。中行 BLEU 子图中红色线在 En–Zh 与 En–Ja 高延迟端领先更明显，在 En–De 低延迟端两线几乎重合。末行 XCOMET 子图中两线交叉升降，未见红色线系统性占优。离线加正确术语的紫色点划线在首行显著高于两者，说明理想术语提示仍有上行空间，但 RASST 与该上界的差距通常在 5 个百分点以内。

词表扩大与计算开销的结论同样重要，阅读下一幅图时注意黑色虚线为无检索基线，3 条实线为不同词表规模下的 RASST。原文报告从 200 条扩至 1,000 条再到 10,000 条时，术语准确率下降不足 2%，BLEU 下降不足 1 分，检索器每块耗时至多为块时长的 3.75%，随块增大占比更小。

[![原论文 Figure 4：Scaling the glossary from 0.2K to 1K and 10K terms.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5746f4dc84a9/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5746f4dc84a9/figure-4.png)

*论文图 4：术语表扩大至 10,000 条时术语准确率与总体质量保持稳定（原论文 Figure 4）。*

从像素看，上图 3 条实线在 85% 至 90% 区间内交织，底部黑色虚线则停留在约 74% 至 77%，差距清晰。下图 BLEU 随延迟上升，3 条实线几乎重合，黑色虚线低约 3 至 5 分。该结果成立的前提是检索阈值固定为 0.78 且索引为归一化内积索引，若换用更低阈值或更大噪声词表，噪声提示可能侵蚀生成质量。失效分析显示 127 例 RASST 由对变错中 48 例来自切分边界，43 例为同义词或大小写空格差异，仅 14 例真正缺失与 22 例概念替换。

### 检索与训练各部件对最终译文的贡献分解

#### 检索侧消融与上下文长度

为分离检索质量与生成策略的影响，原文先在 GigaSpeech 开发集上比较不同困难负例数与阈值的精确率与召回率曲线。困难负例从 0 个增至 256 个再到 1,024 个时，相同精确率下的召回率明显上升，词表从 1,000 个词条扩至 100,000 个词条时召回率下降。阈值 0.78 的操作点至多损失 1% 召回但约减半噪声，端到端对比显示该阈值优于不设阈值。编码器组合中 Qwen3-Omni 音频变换器加 BGE-M3 召回率最高，加入 Wikidata 合成数据后高阈值区提升最大。

| Context Length | 1K | 10K | 100K |
| --- | --- | --- | --- |
| Fixed 1.92s | 98.11 | 97.47 | 95.18 |
| Fixed 3.84s | 98.65 | 98.31 | 97.58 |
| Fixed 5.76s | 99.64 | 99.58 | 99.33 |
| Variable 2.88–5.76s | 99.20 | 98.97 | 98.58 |

上表为不同训练上下文长度下的 Top-10 召回率精简子表，表头单位为词表规模档，数值为召回率。固定 1.92 秒、3.84 秒与 5.76 秒三档中更长上下文召回率更高，可变 2.88 秒至 5.76 秒的训练方式接近最长固定上下文的 99.64%、99.58% 与 99.33%，同时在推理侧对不同块时长更灵活。该表只涉及检索召回，不直接等同端到端术语准确率，需结合下述生成侧消融理解。

#### 生成侧训练策略与失效归因

端到端消融在 ACL En–Zh 延迟倍率为 2 的条件下比较 3 种检索用法，多尺度推理取得 90.00% 术语准确率，仅用最大窗口推理降至 84.72%，训练与推理均用最大窗口进一步降至 73.93%，对应 BLEU 与延迟也有同步差距。该结果说明训练用强制对齐窗口与推理用多尺度窗口的搭配不可拆分，任一侧退化为单一大窗口都会损失定位精度。另一组 En–Ja 对比显示，用检索挖掘的真实干扰项训练优于用大模型生成的干扰项，而训练时完全不放术语、推理时直接加检索的组合虽术语准确率接近但 BLEU 明显更差，因其倾向于不验证来源与时机而逐字复制。

| Category | Occurrences |
| --- | --- |
| Synonym | 28 |
| Grammar-conditioned surface change | 3 |
| Spacing or capitalization | 12 |
| StreamLAAL segmentation error | 48 |
| Term absent | 14 |
| Different concept or named entity | 22 |
| Total | 127 |

上表为 127 例由对变错的人工分类精简子表，数值为出现次数。最大两类为切分导致的边界假错与同义词或大小写空格差异，合计占多数，说明严格精确匹配低估了部分真实质量。真正缺失的 14 例中一半因相似度略低于阈值而未被检索，另一半虽被检索但因提示到达过晚或上下文可推断而未被采用。22 例概念替换包括缩写声学混淆，原文指出无检索时也存在类似 BLEU 与 blue 的混淆，因此并非检索独有缺陷。

### 结论成立边界、复现前提与工程选型建议

综合全部证据，可靠结论是检索增强能稳定提升术语实现准确率，而非全面提升通用翻译质量。术语收益在 ACL 3 个方向与 ESO 肿瘤学方向的全部延迟点成立，ACL 提升为 12.3 至 21.4 个百分点，ESO 提升为 26.0 至 31.2 个百分点。词表扩至 10,000 条时仍明显高于无检索系统，检索耗时相对语音块可忽略。但 BLEU 收益集中在多数而非全部设置，语义分数基本持平。

字面指标与语义指标的分化有明确原因。检索到的目标术语被原文复制，有利于字面重合度，而神经语义评分对此不敏感。含对齐术语的句子占 83.76% 至 86.54%，但术语词元仅占目标词元的 10.66% 至 18.06%，因此术语改善只影响语料中的有限比例。50% 检索损坏测试中语义分数 6 组全部低于未损坏设置，说明生成质量对检索噪声并非免疫。

该结论的边界需要明确。源语言仅验证英语，学术演讲与肿瘤学视频之外的法律与金融等术语密集场景未评测。阈值固定为单一常数，未建模同音词混淆，论文自述同音处理是自然扩展。当术语表缺失所需条目时检索无法凭空产生，用论文文本抽取的词表仅覆盖人工词表 23.95% 源术语，En–Zh 与 En–De 仍有小幅提升而 En–Ja 几乎持平。

复现与选型方面，原文未提供可直接运行的代码与权重下载，附录虽详述合成流程与超参数，但 Wikidata 清洗、语音合成与强制对齐链路较长，需自行准备 GigaSpeech 与合成算力。全部实验只用 Qwen3-Omni 系列骨干，其他语音大模型上的可迁移性尚未验证。若工程目标是术语准确率且可维护领域术语表，推荐采用多尺度检索加真实干扰训练并保留 0.78 量级阈值。若目标是通用语义质量或词表不可控，则不宜把术语准确率的提升直接理解为整体质量的同等提升，应同时跟踪字面指标与语义指标并做切分稳健的术语评分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音块时长 0.96 秒、1.92 秒、2.88 秒与 3.84 秒四档，检索侧固定 1.92 秒回看，训练合成上下文 2.88 秒至 5.76 秒，采样率与帧率原文未披露
- **训练与评测数据**：检索器训练用 GigaSpeech 英文语音合成 4,700,000 对与 Wikidata 合成 2,900,000 对，语音大模型微调用 12,500 个交错实例，评测用 ACL 60/60 五场英文演讲与 ESO 肿瘤学五段长视频
- **算力与训练耗时**：检索器在 8 张 RTX A6000 上训练，语音大模型在 4 张 RTX A6000 上训练，推理在 2 张 RTX A6000 上以张量并行 2 运行语音大模型并在剩余显存内容纳检索器
- **核心超参数与配置**：检索器困难负例 1,024，全局批量 8,192，温度 0.03，推理 Top-K 为 10 且阈值 0.78，语音大模型打包长度 3,072 且批量 4，优化器均为 AdamW 学习率 1×10−4，每块最多生成 40 个新词
- **推理速度与部署开销**：检索器每块墙钟时间 0.036 秒至 0.043 秒，至多为语音块时长的 3.75%，随块增大占比下降，语音大模型解码温度 0.6 且去除辅助标签后再评分
- **开源产物与协议状态**：原文未给出代码、模型权重或数据的可下载链接，本次所见证据未确认任何作者资源当前可用，复现需按附录自行合成数据与配置环境
- **附录与补充材料要点**：附录给出 Wikidata 清洗与语句合成模板、交错数据过滤流程、术语时长分布、检索器与大模型训练细节、编码器与上下文消融、严格与宽松术语评分规则、词表质量鲁棒性与 127 例失效人工分类

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.3/10** | 创新 7.6/10 | 技术严谨 7.1/10 | 实验充分 7.9/10 | 清晰度 6.7/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 8.2/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1680`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1680/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1680.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1680`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在ACL12组与ESO4组设置下精确匹配术语准确率稳定提升12.3-31.2个百分点且超越离线基线。

- 核心优势：每块结合1.92秒回看的多尺度窗口检索与含真实干扰项的噪声鲁棒训练形成完整因果流式链路。

- 核心优势：多尺度消融90.00%对比84.72%与73.93%且术语表扩至10K仅下降不足2个百分点验证可扩展性。

- 主要短板：仅以英语为源语且仅覆盖学术报告与肿瘤两领域，全部实验仅用单一Qwen3-Omni基座验证。

- 主要短板：未提供人工主观听测或人工翻译质量评估，整体质量结论依赖BLEU与XCOMET自动指标。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
