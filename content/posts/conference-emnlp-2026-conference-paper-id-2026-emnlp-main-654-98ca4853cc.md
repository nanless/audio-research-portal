---
title: "Beyond Decodability: Reconstructing Language Model Representations with an Encoding Probe"
date: 2026-12-03
draft: false
description: "本文提出从可解释特征重构模型表示的编码探针，用同一未解释方差尺度与消融间隙比较说话人，声学，音素，句法与词库的相对贡献，最强证据是说话人识别微调使顶层几乎只保留说话人信息，而词库与句法在语音与文本模型中均有独立贡献，代价是线性观察性分析受特征维度与数据集范围限制。"
tags: ["表示探测", "可解释性", "语音", "语音属性识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "编码探针如何重构语言模型表示并比较特征贡献"
paper_digest_original_title: "Beyond Decodability: Reconstructing Language Model Representations with an Encoding Probe"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.654"
paper_digest_workbench_source_sha256: "76ee64b393932cfe721180be185b1f63b19588ab13780bea4e8dfc6a125b9a18"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.654/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.654.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音属性识别"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文提出从可解释特征重构模型表示的编码探针，用同一未解释方差尺度与消融间隙比较说话人，声学，音素，句法与词库的相对贡献，最强证据是说话人识别微调使顶层几乎只保留说话人信息，而词库与句法在语音与文本模型中均有独立贡献，代价是线性观察性分析受特征维度与数据集范围限制。"
paper_digest_reader_sections: [{"heading":"解码准确率为何不能直接比较特征重要性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"编码探针如何反转方向并统一比较尺度","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"可解释特征集合与帧级对齐如何构成探针输入","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"岭回归重构与消融如何量化条件贡献","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"说话人贡献在基础与语音识别微调模型中为何较小","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"说话人微调极端化与词法句法独立贡献的证据","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"观察性关联的边界与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tilburg University"],"name":"Gaofei Shen"},{"affiliations":["Radboud University"],"name":"Martijn Bentum"},{"affiliations":["Tilburg University"],"name":"Tomas Ostar Lentz"},{"affiliations":["Tilburg University"],"name":"Afra Alishahi"},{"affiliations":["Tilburg University"],"name":"Grzegorz Chrupała"}]
paper_digest_abstract_sha256: "2c9ff680af5d4d1dbad4d3e6911a9e064c543434561b923a40c887485dea4c08"
paper_digest_sidecars: {"citation.bib":{"sha256":"7364026bffbabe53361154d128b36860429ad746794d20900ee09eabd367d79b","url":"/audio-research-portal/client/papers/2026-12-03/conference-98ca4853ccdc5fdd815c56a2/citation.bib"},"citation.json":{"sha256":"32339d2739e474faa7258a43e3253e3d8ff03a85935a5879c2a1b7b70a3375aa","url":"/audio-research-portal/client/papers/2026-12-03/conference-98ca4853ccdc5fdd815c56a2/citation.json"},"citation.ris":{"sha256":"94a28641744edb26ed99c2886b0c770a1e1e74b872591ea49b8cee691d307fec","url":"/audio-research-portal/client/papers/2026-12-03/conference-98ca4853ccdc5fdd815c56a2/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"b1b1f74cb414c02dce8f37570e9e29fafeb02a5d71ddbc238ad07bd68d19e7e5","url":"/audio-research-portal/client/papers/2026-12-03/conference-98ca4853ccdc5fdd815c56a2/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.654"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.654"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.654"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.654/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.654.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "55321e771946fc762e9dab92f50057e85aee42ae071097bab632b0b1fef646f4"
paper_digest_api_reader_plan_sha256: "a2fcfc944973751eaab044b9bf31d1aae119854ed8f97cf1332ac9698d349a5f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3c03072ad5ea2e73581bdfa9b5e915f752e17993d3eb209864e1cffe5de19aa9"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "a26741b4d420e81d2975117af172d0791021f82b68525c12a78b7f059ec62e16"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5684500449ff67082434b4c2c6144f6d9bcd6ecfd08138e00d54766347031105"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "8a4efa57272206f156accacbeef29a6bc998c3627fcbc4cd1018252cb2122c23"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"}]
paper_digest_primary_method: "表示探测"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 编码探针如何重构语言模型表示并比较特征贡献

> 英文题目：*Beyond Decodability: Reconstructing Language Model Representations with an Encoding Probe*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.654`
> DOI：`10.18653/v1/2026.emnlp-main.654`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.654/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.654.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.3/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 3.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Gaofei Shen：Tilburg University
- Martijn Bentum：Radboud University
- Tomas Ostar Lentz：Tilburg University
- Afra Alishahi：Tilburg University
- Grzegorz Chrupała：Tilburg University

## 📌 核心摘要

**问题与瓶颈：** 论文研究文本与语音 Transformer 内部表示的可解释探测，输入为 LibriSpeech 朗读语音帧或英文文本子词，输出为各层隐藏表示中可归因于声学、音素、说话人、句法与词库等可解释特征的方差份额。主流解码探针学习从表示 X 到属性 Y 的映射，只能回答信息是否可解码，无法比较不同特征对表示的相对贡献。作者指出说话人标识与音素标签解码分数并不处在同一贡献尺度上，数值高低不能直接比较相对重要性。另一困难是特征相关，词身份与语法类别高度相关时，高解码准确率可能只是词身份编码的副产品，而非语法类别本身的独立贡献。

**核心思路与方法架构：** 与最接近的解码基线相比，实质增量是将方向反转为从可解释特征 Y 重构表示 X 的编码探针，仅训练岭回归探针，其余目标模型均冻结。沿单条语音样本看，一帧 25 ms 窗对应的 wav2vec2 768 维隐藏向量作为回归目标，同步抽取同一时间戳的 25 维 eGeMAPS 声学描述子、音素后验概率向量、说话人独热向量，以及经强制对齐关联的句法特征与 100 维 fastText 词向量，共同组成 Full 输入并以岭回归拟合该帧向量。正则强度在 10 的负 3 次方至 10 的 5 次方网格内交叉验证优选，每次消融均重新搜参拟合，比较 Full 与去除某特征块后的未解释方差增量，增量越大表示该特征在控制其他特征后仍解释更多表示方差。文本分支对 BERT 子词直接执行同流程，实验为离线回归分析，原文未说明流式或因果约束。

**关键实验与核心代价：** 在 LibriSpeech train-clean-100 子集的留出测试上，以准确率 Accuracy 为指标用线性探针从 wav2vec2-base 各层解码说话人标识，第 12 层为 95.3，高于次优第 10 层的 80.6。以 Macro-F1 计则为 94.9，高于第 10 层的 78.0，确认顶层说话人可解码性最强。编码探针显示，在基础版与 ASR 微调版 wav2vec2 各层中，去除声学或音素后的未解释方差始终高于去除说话人后的结果，说明声学与音素贡献大于说话人，而 ASR 微调缩小了说话人消融缺口。在说话人标识微调模型顶层，Full 探针未解释方差降至很低，而去除说话人后接近 1，去除声学或音素则几乎无上升，表明顶层几乎只编码说话人。句法实验支持词库与句法独立贡献且词库份额更大，BERT 中的消融效应大于语音模型。关键代价是维度混杂，将 100 维词库压缩至 25 维主成分后平均仅保留约 57% 的完整贡献，10 维时约保留 29%，因此跨特征绝对排序需谨慎，同特征跨模型比较更稳健。

**适用边界与深读导览：** 结论成立依赖于朗读式英文有声书、帧级线性回归与所选手特征集合，线性岭回归可能遗漏非线性关系，长程结构在单帧设置中可能被低估，自发或噪声语音及对齐质量变化下的表现未经验证。附录以置换对照验证消融缺口并非输入维度变化所致，并以扩展模型验证趋势，细节可查下方方法概述和架构、实验结果与局限对应段落，深究公式与消融曲线可对照原文第 3 至 5 节及附录 A.5 至 A.7。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 解码准确率为何不能直接比较特征重要性

语言模型内部表示是否编码特定信息，长期依赖解码探针回答。该方法把某层隐藏表示作为输入，训练分类器或回归器预测目标属性，可记为从表示到属性的映射 \(f: X \to Y\)。若测试准确率明显高于多数类基线，研究者便认为该信息可以被解码。这种思路在语音与文本模型中广泛使用，也支撑了隐私审计等应用。即使按标签数量与分布做归一化，不同难度任务的分数依然不在同一方差尺度上，高分只代表可提取，不代表塑造表示的程度。

#### 解码分数不在同一尺度

相对贡献无法在解码分数之间直接比较。原文以语音基础模型为例，在各自最优层用线性探针解码说话人编号得到 94.5% 平衡准确率，解码音素标签得到 70.3% 平衡准确率，前者最优出现在第十二层，后者最优出现在第九层。两任务标签数量与分布不同难度与基线也不同，说话人解码在靠后层走高而音素解码在中段走高后回落，但两者始终高于多数类基线。这种层间走势差异本身也不能换算为贡献大小，跨任务比较容易误读，无法回答何者相对更重要。

#### 相关特征混淆归因判断

特征相关会进一步误导结论。原文举例说若用当前词表示预测语法类别，准确率达到 85% 似乎说明模型编码了语法类别。但词身份与语法类别高度相关，多数词几乎只出现于单一类别，探针可能主要依赖词身份线索，把语法类别作为相关副产品预测出来。词身份可直接提示多数词的类别归属，即使不利用句法结构也能取得不低分数。此时解码成功反映的是词库信息的存在，而非语法类别本身的独立作用，必须控制相关才能判断，否则会把相关误认为独立编码。

要回答相对重要性需要统一的方差解释尺度与条件控制。理想做法是把多个可解释特征放在同一回归目标下重构表示，可记为从特征到表示的映射 \(g: Y \to X\)，再逐一移除观察误差上升多少，只有放在同一重构误差下才能比较条件贡献并检验冗余。语音侧需要区分说话人，声学与音素，文本与语音侧需要区分词库与句法。分析单位也要明确语音用帧级表示，文本用子词表示，避免池化引入额外偏差，为后文编码探针铺垫统一比较基础。该设计把比较放在同一目标函数下，避免了基线与难度不一带来的尺度错位。

### 编码探针如何反转方向并统一比较尺度

编码探针把映射方向反转，从可解释特征出发重构模型内部表示，记为从特征到表示的映射。这与神经科学中的脑编码思想相通，解码回答能否从表示中读出属性，编码回答表示方差中有多少可被这些属性解释。两者回答互补问题，本文的增量在于用同一回归目标同时容纳多个可能相关的特征块，再用消融量化条件贡献，而非比较两个解码分数高低。

为覆盖模态与训练目标差异，原文测试了 4 组目标模型，涵盖语音自监督，语音识别微调，说话人识别微调与文本自监督。下表列出其训练目标划分，列数与内容遵循真实原表，为后文跨模型比较提供对象清单，也明确了基础模型与微调模型的对照关系。

| Model | Training Objective |
| --- | --- |
| wav2vec2 (base) | Audio self-supervision |
| wav2vec2 (ASR) | Speech Recognition |
| wav2vec2 (SID) | Speaker identification |
| BERT (base) | Text self-supervision |

上表包含语音基础模型，语音识别微调模型，说话人识别微调模型与文本基础模型。语音基础模型为 12 层 768 维，在 960 小时 LibriSpeech 数据上自监督预训练，另有识别微调与说话人微调变体，其中说话人微调使用 100 小时划分。文本模型为基础版本在大规模书籍与网页数据上预训练。附录还扩展到更大层数与不同架构，但主结论基于这 4 组模型，层索引均从 0 到 12 逐层分析。

实质增量是把比较尺度统一为未解释方差。探针学习用完整特征集合解释每层表示的方差，以残差平方和与总平方和之比为误差，即未解释方差等于一减决定系数。完整集合按设计误差最低，移除某特征块后误差上移越大说明该块相对贡献越大。若同时移除两块还能判断联合与独立作用。这种框架直接继承回归分析中控制相关的思想，天然支持多特征并存时的条件比较。

### 可解释特征集合与帧级对齐如何构成探针输入

探针输入由 5 类可解释特征组成。声学特征直接从波形提取包含响度，频谱斜率，倒谱系数与基频相关量。音素特征为音素后验概率向量用自动工具从波形生成，保留每时刻各音素概率。说话人为话语级标签经独热编码后复制到所属各帧。句法包含词性依存标签，树深，词位置与话语长度等，词库用非上下文静态词向量近似不含句子级结构信息。

声学块采用开放工具提取的日内瓦极简参数集低层描述子，每 20 ms 提取一组以对齐语音模型帧尺寸。下表完整列出 25 个描述子名称，列数与内容遵循真实原表覆盖响度，频谱，倒谱与共振峰等维度，为理解声学贡献的具体来源提供清单。

| # | Acoustic descriptor |
| --- | --- |
| 1 | Loudness_sma3 |
| 2 | alphaRatio_sma3 |
| 3 | hammarbergIndex_sma3 |
| 4 | slope0-500_sma3 |
| 5 | slope500-1500_sma3 |
| 6 | spectralFlux_sma3 |
| 7 | mfcc1_sma3 |
| 8 | mfcc2_sma3 |
| 9 | mfcc3_sma3 |
| 10 | mfcc4_sma3 |
| 11 | F0semitoneFrom27.5Hz_sma3nz |
| 12 | jitterLocal_sma3nz |
| 13 | shimmerLocaldB_sma3nz |
| 14 | HNRdBACF_sma3nz |
| 15 | logRelF0-H1-H2_sma3nz |
| 16 | logRelF0-H1-A3_sma3nz |
| 17 | F1frequency_sma3nz |
| 18 | F1bandwidth_sma3nz |
| 19 | F1amplitudeLogRelF0_sma3nz |
| 20 | F2frequency_sma3nz |
| 21 | F2bandwidth_sma3nz |
| 22 | F2amplitudeLogRelF0_sma3nz |
| 23 | F3frequency_sma3nz |
| 24 | F3bandwidth_sma3nz |
| 25 | F3amplitudeLogRelF0_sma3nz |

上表 25 维描述子覆盖响度，频谱比值，斜率，通量，4 维梅尔倒谱系数，基频半音，抖动，微光，谐噪比以及共振峰频率与带宽和幅度。相比 100 维静态词向量声学块维度较小，后文维度对照将说明这种丰富度差异会影响绝对贡献排序，因此跨模型同特征比较更为稳健。维度差异不是技术细节而是解释跨特征排序时必须考虑的前提条件。

教学例子取 1 秒语音片段，按 20 ms 间隔约得到 50 组声学描述子，每组 25 维，同时得到每帧的音素概率向量与经强制对齐挂靠的词法句法标注，说话人独热向量复制到该话语全部采样帧拼接后构成完整输入向量。目标侧为同一时间戳对应帧在某层的 768 维隐藏表示。语音每话语至多采样 15 帧文本每话语至多取 10 个子词，过滤静音帧后直接探针单帧或单子词表示避免把多帧池化为词级表示。

### 岭回归重构与消融如何量化条件贡献

训练目标是解释表示方差而非分类标签。探针为多元岭回归以完整特征集合预测对应帧的模型表示，在测试划分上报告未解释方差 \(UV = 1 - R^{2}\)，完整探针按设计方差解释最多而误差最低。消融探针记为完整集合去掉某块例如去掉说话人或去掉声学，误差上升量 \(E(g_{i}) - E(g)\) 即为该块在其他特征存在下的条件贡献。联合消融去掉两块可进一步检验两者是否冗余，判断独立与重叠部分差距越大说明相对贡献越大。岭回归引入平方惩罚抑制共线块的系数膨胀，使声学与音素等相关块的比较更稳定，惩罚过强会压缩所有差距惩罚过弱则方差解释不稳定，下游逐层比较只看差距排序而不看绝对误差高低。

#### 重构误差与参数边界

参数边界清晰目标模型全部冻结，只训练探针回归器。正则强度在 10 的整数次幂网格上交叉验证选择指数范围从负 3 到 5，每种消融配置都重新执行相同搜索不共享超参数。梯度只更新探针权重不回传到目标模型。这种设计使不同消融之间的误差差距可归因于特征移除而非调参不一致，保证了比较的公平性，也让绝对误差高低不再干扰相对排序。完整集合包含声学，音素，说话人，句法与词库任何消融都以它为共同起点，因而跨层曲线可以直接对比缺口大小。

#### 划分采样与稳定性检验

数据划分按说话人分层随机分为 80 比 20，仅对说话人标签分层因为它是唯一话语级标签。每个话语最多取 15 帧语音或 10 个子词文本并过滤静音帧，处理后语音约 230,000 对输入输出文本约 180,000 对。用 10 组额外随机种子重复基础语音与基础文本实验，未解释方差均值差异的 95% 置信区间宽度小于 0.002 说明帧采样随机性影响很小。置换对照保持输入维度不变仅打乱目标块对应关系，其曲线与消融曲线基本重合，说明差距来自特征移除而非维度变化。分层保证说话人分布在训练与测试中一致避免话语级标签泄漏到帧级评价中。

并行解码探针用于对照使用相同特征与相同网格，但分类任务用类别标签代替独热向量。解码侧报告准确率，平衡准确率，宏平均 F1 值与决定系数编码侧报告未解释方差。两者优化方向相反解码是把高维表示压缩为低维标签，编码是把低维可解释特征扩展为高维表示。前者易受标签基线与任务难度影响后者把所有特征放在同一重构误差下比较，互为补充共同说明存在与贡献的差异。这种对照使可解码与贡献大可以分离观察，避免把易解码误读为高贡献。同一采样与同一划分使两种探针的层间趋势可以直接对照，互补判断信息是否存在以及占比多少。

### 说话人贡献在基础与语音识别微调模型中为何较小

先看解码基线能否直接比较下表给出基础语音模型逐层解码说话人与音素标签的完整结果，列数与内容遵循真实原表。该表覆盖 0 到 12 层共 13 层每层报告准确率，平衡准确率与宏平均粗体标记各自最优层，为后文编码与解码背离的讨论提供数值起点，也说明了任务难度差异。

| Layer | Acc. | Bal. acc. | Macro-F1 |
| --- | --- | --- | --- |
| Speaker ID |  |  |  |
| 0 | 46.7 | 43.7 | 42.4 |
| 1 | 61.4 | 58.5 | 58.1 |
| 2 | 70.3 | 67.5 | 68.2 |
| 3 | 73.3 | 70.4 | 71.5 |
| 4 | 73.0 | 69.8 | 70.8 |
| 5 | 53.8 | 50.1 | 50.4 |
| 6 | 49.3 | 45.7 | 45.7 |
| 7 | 50.9 | 47.3 | 47.3 |
| 8 | 50.3 | 46.7 | 46.7 |
| 9 | 67.3 | 63.6 | 63.6 |
| 10 | 80.6 | 77.8 | 78.0 |
| 11 | 67.6 | 64.3 | 67.3 |
| 12 | 95.3 | 94.5 | 94.9 |
| Phone label |  |  |  |
| 0 | 52.5 | 39.9 | 39.5 |
| 1 | 56.3 | 44.0 | 43.9 |
| 2 | 61.5 | 50.1 | 50.6 |
| 3 | 65.8 | 55.6 | 56.6 |
| 4 | 71.3 | 63.1 | 64.6 |
| 5 | 75.3 | 69.7 | 71.5 |
| 6 | 75.6 | 69.8 | 71.7 |
| 7 | 75.3 | 69.0 | 71.1 |
| 8 | 74.5 | 66.7 | 68.7 |
| 9 | 76.4 | 70.3 | 72.2 |
| 10 | 73.9 | 65.5 | 67.4 |
| 11 | 56.4 | 43.3 | 45.7 |
| 12 | 58.7 | 46.3 | 47.2 |

上表显示说话人在第 12 层平衡准确率达到 94.5% 音素在第 9 层达到 70.3% 各层均高于多数类基线。说话人准确率在中层出现明显起伏音素准确率则在中层达到峰值后回落。这种逐层差异已暗示训练目标塑造了不同信息的分布，但仍需编码视角量化贡献不能直接比较两个分数高低。

下图进一步展示 3 模型逐层解码准确率，左面板为音素右面板为说话人，横轴均为 0 到 12 层纵轴为准确率，虚线为多数类基线。3 条曲线分别对应基础模型语音识别微调模型与说话人识别微调模型，导引读者先看整体趋势与分化位置再看编码差距如何揭示不同结论。

[![原论文 Figure 1：Accuracy of the DECODING PROBE on predicting speaker identity and phone label from frames of model…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e7a5621d70f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e7a5621d70f/figure-1.png)

*论文图 1：三模型逐层解码音素与说话人准确率对比，虚线为多数类基线（原论文 Figure 1）。*

上图左面板 3 条曲线在中层达到峰值后下降，基础与语音识别微调模型在中层走势接近基础模型在顶层下降更快，在第 11 层到第 12 层明显低于语音识别微调模型。右面板说话人解码分化明显说话人识别微调模型从中层向上单调攀升至接近 1.0 基础模型中层下降后在顶层回升，语音识别微调模型则持续走低。所有曲线始终在虚线基线之上说明可解码性普遍存在，但曲线高低不能直接换算为对方差的贡献。下图转入编码视角看同一特征移除后误差上升多少。

[![原论文 Figure 2：Unexplained Variance (UV) for the base and ASR models (larger gap from Full/dashed = greater…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e7a5621d70f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e7a5621d70f/figure-2.png)

*论文图 2：基础与语音识别微调模型中消融声学或说话人后的未解释方差变化（原论文 Figure 2）。*

上图纵轴为未解释方差数值越低重构越好，灰色虚线为完整集合始终最低。上排比较声学与说话人下排比较音素与说话人，左列为基础模型右列为语音识别微调模型。基础模型中去除声学后的曲线始终明显高于去除说话人后的曲线，去除音素后的曲线也高于去除说话人说明声学与音素贡献大于说话人。语音识别微调模型中去除说话人后紧贴完整基线说话人条件贡献很小，而顶层去除音素的差距拉大表明调优目标强化了音素对方差的解释。

### 说话人微调极端化与词法句法独立贡献的证据

为检验句法与词库是否直接相关原文用静态词向量预测各句法特征，下表为完整结果行列与数值遵循真实原表。该检验覆盖词性依存标签与多个结构数值特征，分别报告准确率与决定系数为判断句法可解码是否完全来自词库相关提供直接相关性基线，也为编码消融提供动机。

|  | Metric | Score |
| --- | --- | --- |
| POS | Accuracy | 0.628 |
| Dependency label | Accuracy | 0.417 |
| Tree depth | R2 | 0.030 |
| Word position | R2 | 0.012 |
| Total tree depth | R2 | 0.012 |
| Total word count | R2 | 0.009 |

上表显示词性准确率为 0.628 依存标签为 0.417 树深与位置等数值特征决定系数仅在 0.009 到 0.030 之间。类别标签可部分解码但结构数值特征几乎与静态词向量无关，说明不能用简单相关否定句法独立性需要编码消融在控制词库后检验句法。下图展示基础与说话人识别微调模型的极端分化，横轴为 0 到 12 层纵轴为未解释方差，导引读者关注顶层曲线的走向差异。

[![原论文 Figure 3：Unexplained Variance (UV) for the base and SID models (larger gap from Full/dashed = greater…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e7a5621d70f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e7a5621d70f/figure-3.png)

*论文图 3：基础与说话人识别微调模型中声学音素与说话人消融的层间变化（原论文 Figure 3）。*

上图上排为声学与说话人下排为音素与说话人，左列为基础模型右列为说话人识别微调模型。左侧各曲线差距小且平稳右侧从第 7 层起完整基线与去除声学或音素后的曲线急剧下降至接近 0 去除说话人后的曲线则上升至接近 1.0 这意味着顶层表示几乎可被包含说话人的特征完全解释，一旦去掉说话人则几乎无法重构而去掉声学或音素几乎不增加误差。下图转入句法与词库看另一组消融是否也呈现独立贡献。

[![原论文 Figure 5：Unexplained Variance (UV) (1 −R2) of the ENCODING PROBE for the text base, speech base, and ASR…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e7a5621d70f/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/3e7a5621d70f/figure-5.png)

*论文图 5：语音与文本模型中消融句法或词库后的未解释方差层间变化（原论文 Figure 5）。*

上图上排对比语音基础与文本基础模型下排对比语音基础与语音识别微调模型，横轴为 0 到 12 层纵轴为未解释方差。文本模型中去除词库后的曲线上移最大去除句法后的曲线次之，同时去除两者的曲线最高三者始终高于灰色虚线，说明两者各有独立贡献且词库贡献更大。语音模型中差距较小但消融曲线始终在完整基线之上，不支持句法可解码完全归因于词库的假设。语音识别微调模型绝对误差更高但词法与句法贡献比基础模型更大。对照实验显示置换曲线紧贴消融曲线降维至 25 维保留约 57% 贡献，原始概率向量优于独热编码扩展模型趋势相近。原文未报告人工听测均为自动指标。

### 观察性关联的边界与复现核对清单

编码探针仍是观察性而非干预性方法。它揭示可解释特征与模型表示之间的统计关联不建立因果结构，也不说明这些特征在模型计算中实际起何作用。实现上采用线性岭回归可解释性较好且符合探针传统，但可能遗漏非线性关系。非线性探针可能降低绝对重构误差但会带来可解释性与比较公平性的新问题，原文未深入展开需要后续工作在误差与可解释之间权衡，不宜直接外推为因果结论。相关块同时进入同一回归目标是控制相关的关键，单独解码无法实现这种条件比较。

#### 观察性边界与维度条件

结论以所选特征集合为条件。声学，音素，说话人，句法与词库之外的因素仍可解释剩余方差测量到的贡献也依赖各块维度与丰富度。词库 100 维天然比 25 维声学块与小规模句法块更容易解释方差，主成分分析将词库降至 25 维时平均保留约 57% 的完整贡献降至 10 维时保留约 29% 因此跨特征绝对排序需谨慎解读，跨模型同特征比较更为稳健。

声学，音素与说话人分工不同前两者刻画局部信号形态与类别分布，后者刻画话语级身份三者搭配可分离信号细节与身份信息，新增作用是让不同微调目标的层间变化落在同一重构误差下比较。帧级设置忠实于语音模型逐帧处理但可能低估长距离结构信息的作用。同特征跨模型比较固定了维度与编码方式，因而更能反映训练目标带来的表示差异。

#### 适用范围与分歧实例

部署范围限于朗读有声书语音原文明确指出自发或含噪语音结果可能不同。对齐质量与数据集组成也会影响贡献模式词级标注依赖强制对齐时间戳与自动句法分析，误差会传导到探针输入。分歧实例最能说明互补价值说话人辨别微调顶层仍能以非平凡准确率解码音素，但编码显示音素对方差贡献可忽略语音识别微调顶层仍能以高于基线的准确率解码说话人，但说话人贡献同样很小解码与贡献可能大幅背离。说话人调优顶层完整探针几乎解释全部方差而去掉说话人后误差接近 1 这是只看解码会误判的典型情形。

复现核对需区分三件事。代码是否公开，权重是否提供下载，流程是否可直接运行原文均未披露公开链接，本次也未确认可用不应视为已公开。可复现的是探针配置目标模型冻结，岭回归网格为 10 的整数次幂从负 3 到 5 80 比 20 按说话人分层划分，语音约 230,000 对与文本约 180,000 对。工程选型上需要比较贡献并控制相关时优先考虑编码探针，需要审计隐私等可解码性时保留解码探针，两者互补而非替代。句法与词库搭配同理前者刻画结构属性，后者刻画词形含义联合建模可检验句法是否独立于词库，新增作用是避免把词库相关误读为结构编码。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文披露声学描述子按 20 ms 间隔提取以对齐 25 ms 的语音模型帧，静音帧过滤，每话语至多取 15 帧语音与 10 个文本子词，采样率与码率及延迟与实时系数原文未披露
- **训练与评测数据**：训练与评测使用 LibriSpeech 100 小时划分并按说话人分层随机分为 80 与 20 ，语音约 230,000 对与文本约 180,000 对输入输出，另用 10 组随机种子验证波动，解码示例使用 train-clean-100 子集
- **算力与训练耗时**：原文未披露 GPU 型号数量与训练步数耗时，目标模型参数冻结仅训练探针回归器，致谢提及荷兰国家超算 Snellius 支持
- **核心超参数与配置**：岭回归重构各层表示，正则强度在 10 的整数次幂网格搜索，指数从负 3 到 5 ，每次消融重新搜索，目标为 12 层 768 维，词库为 100 维静态向量，声学为 25 维描述子
- **推理速度与部署开销**：原文未披露延迟吞吐显存或参数量开销，探针为离线逐层分析，无流式前瞻缓存或采样步数报告
- **开源产物与协议状态**：原文未披露代码权重数据或演示页的公开链接与许可，本次未确认可用，不视为已公开或可直接运行
- **附录与补充材料要点**：附录给出完整声学清单与音素表示对比，直接特征相关性检验，消融与置换对照，主成分维度对照，扩展架构与大模型结果，许可限制与失效讨论原文未展开

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 7.1/10 | 技术严谨 6.3/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 3.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.654`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.654/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.654.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.654`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将解码方向反转为从可解释特征重构表示的编码探针，以同一UV目标下Full与消融缺口实现可比贡献度量。

- 核心优势：设置Full去除各特征块直接消融并重搜正则，辅以置换对照与PCA维度对照验证缺口来源。

- 核心优势：在wav2vec2、HuBERT、WavLM与BERT等多模型上保持采样划分搜参一致的跨模态跨目标验证设计。

- 主要短板：100维词库压缩至25维主成分后平均仅保留约57%完整贡献，10维时约29%，跨特征绝对排序混杂维度效应。

- 主要短板：编码侧仅报告UV曲线方向未给出逐层数值与统计检验，置换对照仅单随机种子运行且采样波动CI宽度小于0.002。

- 主要短板：结论限于朗读式英文有声书帧级线性重构，自发或噪声语音及对齐质量变化下的表现未经验证。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
