---
title: "Probing Discrete Speech Tokens of Spoken Language Models"
date: 2026-11-28
draft: false
description: "本文提出分布差异、可恢复性与音素实现三重探测，在 CosyVoice2 与 SparkTTS 上证明性别在分词器与参考条件 token 中高度可恢复而纯文本接近随机，且 CosyVoice2 编码更稳定而 SparkTTS 更依赖停顿韵律，代价是证据均为相关性且情感维度信号微弱。"
tags: ["表示探测", "统计分析", "语音属性识别", "语音离散词元化"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "离散语音 token 如何以不同形式保留性别信息"
paper_digest_original_title: "Probing Discrete Speech Tokens of Spoken Language Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.184"
paper_digest_workbench_source_sha256: "52dbf8f39775f03ef4168b0dbb580bdbbe13708d972ec3733a3d3e56c51d2188"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.184/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.184.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音属性识别"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文提出分布差异、可恢复性与音素实现三重探测，在 CosyVoice2 与 SparkTTS 上证明性别在分词器与参考条件 token 中高度可恢复而纯文本接近随机，且 CosyVoice2 编码更稳定而 SparkTTS 更依赖停顿韵律，代价是证据均为相关性且情感维度信号微弱。"
paper_digest_reader_sections: [{"heading":"离散 token 为何决定语音语言模型能保留什么与能控制什么","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两条生成流水线的实质差异与三类 token 的对照来源","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"三重探测如何从分布差异走向音素实现","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"性别信号在两模型中以不同形式稳定存在","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"共享文本、静音剔除与生成试听如何检验信号来源","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"相关性证据的边界、复现前提与工程选型含义","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Institute for Natural Language Processing (IMS) University of Stuttgart, Germany"],"name":"Sven Naber"},{"affiliations":["Institute for Natural Language Processing (IMS) University of Stuttgart, Germany"],"name":"Julia Koch"},{"affiliations":["Institute for Natural Language Processing (IMS) University of Stuttgart, Germany"],"name":"Pranav Singh"},{"affiliations":["Institute for Natural Language Processing (IMS) University of Stuttgart, Germany"],"name":"Alberto Saponaro"},{"affiliations":["Institute for Natural Language Processing (IMS) University of Stuttgart, Germany"],"name":"Ioanna Karagianni"},{"affiliations":["Institute for Natural Language Processing (IMS) University of Stuttgart, Germany"],"name":"Ngoc Thang Vu"}]
paper_digest_abstract_sha256: "a5023abd821c464ab6a32e64b11486c29e2b562de8bfd7977aa875e82d62ab9e"
paper_digest_sidecars: {"citation.bib":{"sha256":"44fea313229aae864e93b2ece09f250e2db6975d1ceeea0ea43ccecbef6c4f06","url":"/audio-research-portal/client/papers/2026-11-28/conference-f9e0b6908998fd3a35f370a5/citation.bib"},"citation.json":{"sha256":"ff3d3114eb248d1f345ee61c71bef89e3adc9d829bfb4eac27fb38b8b63d249f","url":"/audio-research-portal/client/papers/2026-11-28/conference-f9e0b6908998fd3a35f370a5/citation.json"},"citation.ris":{"sha256":"e3960adb940ad7080b90ce7301c5ab73cc461bd5229dff8dbf1017d28f870d36","url":"/audio-research-portal/client/papers/2026-11-28/conference-f9e0b6908998fd3a35f370a5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"554325793b19041da3cb9ef60d99129917d40407f8a8aac0acffd310c27b682d","url":"/audio-research-portal/client/papers/2026-11-28/conference-f9e0b6908998fd3a35f370a5/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.184"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.184"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.184"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.184/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.184.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "23adcd118ea4d965d17a26ccfb236ae4a1a50cb29a6cbf0faecd74f18d0b46d6"
paper_digest_api_reader_plan_sha256: "c5adaf450b0d90d700febaab3d1c42f8e6b8209aaffd11016539df72c32a9c2a"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "16746683a844a37fca35598a98bdd66a6ee3562930ccaf4c6604c19231b59586"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5a675c56d5b865d4a0c4b7edf9935e9378904642874746a5380cc7408fcfdb81"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "10b9008f46b43e1edbb9034672d3c60292522520bc44df54c473a02f49e951a6"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"method","id":"method.statistical-analysis","label":"统计分析"},{"facet":"task","id":"task.speech-attributes","label":"语音属性识别"},{"facet":"task","id":"task.speech-tokenizer","label":"语音离散词元化"}]
paper_digest_primary_method: "表示探测"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 离散语音 token 如何以不同形式保留性别信息

> 英文题目：*Probing Discrete Speech Tokens of Spoken Language Models*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.184`
> DOI：`10.18653/v1/2026.lrec-1.184`
> Track：LREC 2026 Main



> 来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。



> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.184/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.184.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音属性识别](/audio-research-portal/papers/?concept=task.speech-attributes)；[音频编码](/audio-research-portal/papers/?concept=task.audio-coding) → [语音编码](/audio-research-portal/papers/?concept=task.speech-coding) → [语音离散词元化](/audio-research-portal/papers/?concept=task.speech-tokenizer)
- **研究方法**：[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)；[统计分析](/audio-research-portal/papers/?concept=method.statistical-analysis)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.6/10** | 创新 6.0/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.6/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Sven Naber：Institute for Natural Language Processing (IMS) University of Stuttgart, Germany
- Julia Koch：Institute for Natural Language Processing (IMS) University of Stuttgart, Germany
- Pranav Singh：Institute for Natural Language Processing (IMS) University of Stuttgart, Germany
- Alberto Saponaro：Institute for Natural Language Processing (IMS) University of Stuttgart, Germany
- Ioanna Karagianni：Institute for Natural Language Processing (IMS) University of Stuttgart, Germany
- Ngoc Thang Vu：Institute for Natural Language Processing (IMS) University of Stuttgart, Germany

## 📌 核心摘要

**问题与瓶颈：** 口语语言模型以离散语音词元为统一接口，音频经分词器量化为词元序列，再经语言模型与合成后端还原波形，词元同时承担信息通路与瓶颈功能。若说话人或音素信息在量化阶段丢失，后续模块无法可靠恢复；若本应解耦至参考信号或全局嵌入的信息仍残留于词元，生成控制会被暗中干扰。现有路线或孤立分析分词器阶段，或经由音素分类与说话人验证等下游任务间接推断词元质量，缺乏对分词器输出到模型生成词元的多阶段直接对比，也未阐明同一属性在不同数据集与不同条件机制架构间的稳定性，因而难以指导可控合成中的表示设计。

**核心思路与方法架构：** 与最接近的孤立分词器分析与下游任务间接评估相比，增量在于提出模型无关的三互补探针并排比较同一话语在三个阶段的词元。音频经 Montreal 强制对齐按中心时间采样映射为等长词元与音素序列，文本经字节对编码分词后与参考语音条件共同送入以 Qwen2.5-0.5B 为基座的文本语音语言模型，自回归生成目标语义词元。CosyVoice2 以每秒 25 个词元生成语义词元，经因果流匹配加说话人嵌入生成梅尔频谱再经声码器合成，SparkTTS 以每秒 50 个词元生成语义词元并联合固定长度全局词元经 BiCodec 解码器直接重建。三探针分别检验分布差异、可恢复性与音素实现，本次探测为离线分析而非流式部署验证，未训练新模型。

**关键实验与核心代价：** 在 LibriTTS-R 上，CosyVoice2 零样本词元性别分布散度为 0.0614，高于分词器词元的 0.0385；在 VCTK 上，分词器为 0.1183 且高于随机基线 0.0011，零样本为 0.1080 且高于基线 0.0009，而纯文本词元为 0.0013 与基线 0.0012 基本持平。分类器平衡准确率显示 CosyVoice2 分词器与零样本在两库均高于 0.9，VCTK 纯文本回落至 0.50 附近；SparkTTS 在 LibriTTS-R 上零样本 0.0162 高于分词器 0.0079，归一化份额特征在 VCTK 上仅为 0.500 与 0.529。探索性效价、唤醒度与支配度探针整体较弱，相对较强的例外是 VCTK 支配度上的 CosyVoice2 的 0.635 与 0.637 及 SparkTTS 的 0.688 与 0.587。静音移除后 CosyVoice2 仍高于随机，而 SparkTTS 份额特征在 LibriTTS-R 上由 0.717 崩塌至 0.500，听感验证仅为 1 名专家定性判断，未提供多人主观评分或神经代理指标对比，原文未披露推理成本。

**适用边界与深读导览：** 上述性别结论成立前提为二元数据集标签与两个英语朗读库及两种架构，外部情感模型标注的效价等结果仅具探索性且可能混入说话人与标注噪声，探针均为相关性证据而非因果操纵。错配生成显示 CosyVoice2 感知性别由参考嵌入决定而 SparkTTS 呈现男女混合，因而词元可恢复性不等于生成控制力。未覆盖多语言、自发语音、其他分词器与非二元性别场景，也未验证部署延迟与成本。欲深究散度与偏置分数定义及共享文本与静音移除的完整对照，可查阅下方方法、实验与局限章节。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/DigitalPhonetics/SpeechTokenProbing> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 离散 token 为何决定语音语言模型能保留什么与能控制什么

#### 信息通路与瓶颈张力

近年来语音语言模型把文本语言模型的 token 预测范式扩展到语音输入与输出，用神经编解码器或自监督语音编码器把连续语音量化为离散 token 。 这些 token 不只是实现细节，而是语音信息进入模型的主要接口，在生成流水线中也是波形合成之前的关键中间表示。 理解其中保留了何种说话人相关与语音学信息，直接决定后续模块能否恢复或控制相应属性。

原文把离散 token 比作信息通路，在部分流水线中更视作信息瓶颈。 若某属性在 token 序列中缺失，后续声码器或语言模型难以凭空重建；若本应剥离的说话人信息仍残留在 token 中，即使架构设计将其交给独立参考信号或全局嵌入，生成仍可能受到隐性影响。 这种保留与剥离之间的张力，是可控语音合成与表征设计的核心矛盾，也是本文探测框架的出发点。

#### 模块分工与条件差异

CosyVoice2 的分工由 5 个部件串联，原始文本先经字节对编码分词，音频经语义语音分词器以每秒 25 个 token 的速率量化，预训练文本大模型 Qwen2.5-0.5B 把两类词元统一为文本感知语义 token ，因果流匹配模型再结合参考语音的语义 token 与说话人嵌入生成梅尔频谱，最后由声码器合成波形。 零样本时语言模型以提示文本与提示语音 token 加目标文本为条件，自回归预测目标语义 token ，说话人信息因而可能同时留在 token 与嵌入中。

SparkTTS 采用双码流分词器实现不同分离意图，同一音频被转换为每秒 50 个 token 的语义流与定长全局 token 序列，后者集中承载说话人与全局特性，语言模型仍为 Qwen2.5-0.5B ，解码器直接由语义与全局 token 重建语音，无独立梅尔频谱与声码器环节。 零样本时语言模型以目标文本加参考音频提取的全局 token 为条件预测目标语义 token ，与 CosyVoice2 以提示语音 token 为条件的做法形成对照，促使说话人属性被分桶到独立表征，但探测仍能从语义 token 中恢复性别。

#### 既有缺口与探测设置

已有工作多孤立分析分词阶段，或经由音素分类与说话人验证等下游任务间接评价 token 质量。 例如从 HuBERT 派生 token 与发音属性的映射，对内容、说话人身份与基频纠缠的观察，以及面向语音语言模型优化分词器的三准则讨论，都没有直接比较同一流水线内部分词器输出与模型生成 token 的差异。 跨数据集与跨架构的稳定性比较同样缺失，难以回答不同条件机制如何分配语义 token 、参考信号与全局嵌入中的说话人信息。

为此本文提出与模型无关的三重探测框架，并以 CosyVoice2 与 SparkTTS 两条生成流水线为实例，在 LibriTTS-R 与 VCTK 上对照 3 类 token 集。 3 类集合分别为直接由音频经分词器得到的分词器 token 、由文本加参考音频零样本合成的参考条件 token ，以及仅由文本生成的纯文本 token 。 探测围绕 3 个问题展开，哪些语音学与说话人属性被编码，表征如何从分词器输出演变为模型生成，以及模式在数据集与模型间是否一致，属性上聚焦数据集自带的性别标签与外部模型标注的效价、唤醒度与支配度。

三重探测各有分工，分布散度比较高低分组的 token 使用差异并以 20 次随机打乱为对照，词袋分类器以原始计数、归一化占比与二值存在 3 类特征度量可恢复性并在说话人互斥划分上报告平衡准确率，属性条件表征则经强制对齐把 token 与音素配对并以余弦相似与偏置分数刻画语音实现差异。 三者由粗到细回答分布是否反映属性、序列能否预测属性以及差异如何落实到语音结构，为跨阶段与跨模型比较提供共同标尺。

### 两条生成流水线的实质差异与三类 token 的对照来源

两条流水线的实质增量在于分词分辨率、条件方式与波形重建路径的不同。 CosyVoice2 采用字节对编码处理文本，语义语音分词器以每秒 25 个 token 的速率输出语义 token ，文本语音语言模型在 Qwen2.5-0.5B 基础上融合文本与音频信息，再经因果流匹配模型结合参考语音的语义 token 与说话人嵌入生成梅尔频谱，最后由声码器合成波形。 SparkTTS 同样使用字节对编码与 Qwen2.5-0.5B ，但语音分词器为双编解码结构，以每秒 50 个 token 输出语义流并附加定长全局 token 序列捕捉说话人与全局特性，解码器直接由两类 token 重建语音。

零样本条件是两者最关键的设计分岔。 CosyVoice2 在零样本模式下把提示文本、由参考音频提取的提示语音 token 与目标文本共同作为自回归输入，预测目标语义 token ；SparkTTS 则把目标文本与由参考音频提取的全局 token 作为条件，不直接输入参考音频的语义 token 序列。 基于此本文构造 3 类可比集合，分词器 token 来自音频直通分词器，参考条件 token 来自文本加同句原始音频的同音频条件合成，纯文本 token 仅由文本生成。 只有第一类能与原始音频严格对齐并构造音素序列，后两类为语言模型生成，不具备天然声学对齐。

以 1 秒朗读语音为例可以看清端到端张量流。 设输入为单通道朗读片段，经蒙特利尔强制对齐得到音素区间，再按中心时刻采样映射到 token 时间网格，形成等长的 token 与音素序列。 在 CosyVoice2 中 1 秒对应约 25 个语义 token ，每个位置对应一个音素标签，可与性别等属性标签配对；在 SparkTTS 中 1 秒对应约 50 个语义 token ，外加整句共享的定长全局 token 向量。 3 类集合在此网格上分别产生可计数的离散序列，后续探测只操作 token 身份与计数，不直接使用连续声学特征，原文未披露采样率与梅尔维度等信号规格。

推理执行路径均为自回归预测语义 token ，再经声学后端合成波形。 CosyVoice2 的语言模型输出文本感知的语义 token ，流匹配模型结合参考语义 token 与说话人嵌入生成频谱，声码器完成波形合成；SparkTTS 的语言模型输出语义 token 后由双编解码解码器直接重建。 原文未报告延迟、前瞻窗口、实时率或显存开销，也未给出分块流式缓存细节，因此工程代价无法从本文量化。 这种设计差异为后文性别编码形式的分化埋下伏笔，高时间分辨率与显式全局嵌入是否促使信息分解，是需要探测回答的问题。

### 三重探测如何从分布差异走向音素实现

第一重为分布差异分析，检验属性是否反映在 token 使用频率上。 对每个 token 集与属性分组，方法统计归一化计数得到经验分布，并计算高低两组间的詹森香农散度，散度越大表示两组 token 用法越分离。 逐 token 频率差突出偏向某一组的标记，跨 token 集的散度比较阶段一致性。 为排除偶然分离，所有结果对照 20 次标签随机打乱的基线，并只保留语料频率至少为 50 的 token 进入散度词表，避免稀有 token 主导结论。

第二重为基于 token 的分类器，量化属性可从序列中恢复的程度。 每条语音表示为离散 token 的词袋，逻辑回归预测高低二分组，特征有 3 种模式，原始计数的词袋、经一阶范数归一化的占比与二值存在指示。 训练划分上仅保留在两类都出现且训练频率不低于全部训练 token 出现次数 0.002% 的 token ，以抑制稀有 token 过拟合。 评估采用 80/20 说话人不重叠划分，以平衡准确率即两类召回均值为主指标，系数方向指示 token 与属性的关联强度。

第三重为属性条件表征分析，把差异放回共享音素空间观察语音实现。 经蒙特利尔强制对齐与中心时刻采样，每个 token 位置配对一个音素，在高低分组下分别估计给定 token 时音素的条件分布。 只有总配对计数至少为 400 且两类数量比不低于 0.2 的 token 被保留，组间余弦相似度越低表示语音实现差异越大。 进一步计算逐音素概率差并取绝对差最大的音素定义有符号偏置分数，绝对值不低于 0.015 视为有偏，符号指示偏向方向，典型关联音素包括元音、辅音与静音段标记。

三重探测在参数边界上完全冻结语音语言模型本体，不更新分词器、语言模型、流匹配或声码器权重。 唯一需要训练的是每组属性与数据集上的逻辑回归分类器，梯度只作用于该线性探针。 分词器 token 与音素对齐仅用于构造共现统计，参考条件与纯文本生成 token 不参与对齐，因此第三重分析聚焦分词器 token 。 这种由粗到细的顺序使结论层层收敛，分布差异回答是否不同，分类器回答能否恢复，音素实现回答差异落在哪些发音位置。

### 性别信号在两模型中以不同形式稳定存在

评测在 LibriTTS-R 与 VCTK 两个朗读语料上进行，性别标签为数据集自带，效价等标签后文另述。 分类器采用说话人不重叠的 80/20 划分并以平衡准确率为主指标，避免说话人记忆与类别不平衡夸大效果。 分布分析以 20 次随机打乱为零假设基线，纯文本生成作为无参考条件的对照，若信号由说话人条件引入，则分词器与参考条件应高于基线而纯文本应回落至基线附近。 这一设计使跨阶段与跨数据集比较具有可比口径。

#### 分布差异与分类恢复显示阶段稳定性分化

在 CosyVoice2 中分词器与参考条件 token 均显示清晰性别分离。 LibriTTS-R 上参考条件分离度为 0.0614 ，高于分词器的 0.0385 ；VCTK 上分词器为 0.1183 ，对照基线为 0.0011 ，参考条件为 0.1080 ，对照基线为 0.0009 ，而纯文本仅为 0.0013 ，对照基线为 0.0012 。 分类器在两数据集上 3 种特征的平衡准确率均高于 0.9 ，分词器与参考条件间归一化占比权重的余弦相似度在 LibriTTS-R 上为 0.8940 ，在 VCTK 上为 0.9625 ，VCTK 纯文本回落至 0.50 。 多个标记如 1950 与 4137 偏向男性，4299 与 2112 偏向女性，并在数据集与阶段间反复出现。

在 SparkTTS 中同样存在分离但强度与稳定性较弱。 LibriTTS-R 上参考条件为 0.0162 ，高于分词器的 0.0079 ；VCTK 上分词器为 0.0107 ，对照基线为 0.0010 ，参考条件为 0.0227 ，对照基线为 0.0015 ，纯文本为 0.0009 ，对照基线为 0.0009 。 分类器依赖特征形式，词袋与存在指示在两数据集上高于随机，而占比特征在 LibriTTS-R 上降至分词器 0.717 与参考条件 0.842 ，在 VCTK 上降至 0.500 与 0.529 。 阶段间占比权重的余弦相似度为 LibriTTS-R 上 0.7745 与 VCTK 上 0.5223 ，稳定标记稀少，仅 LibriTTS-R 上 300 偏男性与 908 偏女性等有限重叠，VCTK 上无稳定标记。

#### 音素实现揭示停顿韵律成分的权重差异

属性条件分析只使用可对齐的分词器 token ，却呈现与前两重不完全重合的图景。 CosyVoice2 在 LibriTTS-R 上最偏男性 token 为 2168 、4761 、1260 、6485 与 558 ，关联音素包含 /AO1/ 、 /Z/ 、 /DH/ 与 /AA1/ ，最偏女性 token 为 1546 、1547 、6105 、1555 与 4146 ，多关联静音段 /sp/ ；在 VCTK 上两性最偏 token 分别为 2939 、3749 、3668 与 1616 、1535 、875 ，均以 /sp/ 为主。 SparkTTS 在两数据集上无论偏向男性还是女性的最强 token ，均以 /sp/ 为主，表明其性别差异更多落在停顿与韵律实现而非稳定的分段音素标记。

综合三重证据可以判定，性别信息在 2 模型的离散 token 中均可恢复，但组织形式不同。 CosyVoice2 表现为直接且阶段稳定的 token 级编码，计数、占比与存在指示均强，跨阶段权重高度相似；SparkTTS 表现为更弥散且依赖探测形式的编码，计数与存在指示尚可，归一化占比与跨阶段一致性明显走弱。 纯文本在 2 模型与两数据集上均处于或接近随机，说明分类信号依赖说话人条件而非文本内容，这一前提是后文共享文本与静音对照的逻辑起点。

### 共享文本、静音剔除与生成试听如何检验信号来源

效价、唤醒度与支配度的探测为探索性质，标签来自外部情感模型对音频的自动打分，按 0.2 与 0.8 分位数划分为等量高低组，且因分布在语料间差异较大只在数据集内解释。 LibriTTS-R 上三维度最佳准确率多在 0.504 至 0.557 之间，接近随机；VCTK 上支配度相对最清晰，CosyVoice2 分词器、参考条件与纯文本分别为 0.635 、0.637 与 0.549 ，SparkTTS 对应为 0.688 、0.587 与 0.521 ，效价与唤醒度多在 0.50 至 0.59 之间。 阶段间占比权重的余弦相似度在 CosyVoice2 为 0.411 至 0.695 ，在 SparkTTS 为 0.231 至 0.516 ，音素实现上仍以 /sp/ 为主，提示弱信号可能混杂说话人或标注偏差。

#### 共享文本控制检验文本不变性

为分离文本内容混杂，作者在共享文本子集上重跑性别分类器。 VCTK 上 CosyVoice2 样本量为 24,332 ，分词器 3 种特征为 0.977 、0.946 与 0.969 ，参考条件为 0.948 、0.950 与 0.947 ，纯文本为 0.497 、0.493 与 0.503 ，几乎不受文本平衡影响，表明其编码基本不受文本影响。 SparkTTS 在 VCTK 上样本量为 24,896 ，文本平衡后占比特征由 0.500 升至 0.806 ，由 0.529 升至 0.703 ，词袋与存在指示亦保持在 0.816 与 0.897 附近，说明词汇变化曾掩盖部分归一化编码。 LibriTTS-R 上子集小得多，SparkTTS 样本量为 2,476 ，分词器降至 0.589 、0.574 与 0.587 ，参考条件降至 0.637 、0.627 与 0.622 ，CosyVoice2 仅剩 314 例需谨慎解释。

#### 静音剔除与生成试听检验实现路径

静音剔除直接检验停顿位置的贡献，属性条件分析中去掉停顿音素，分布与分类探测中去掉对齐至静音的 token 位置。 CosyVoice2 在 LibriTTS-R 上去掉 6.0% 位置后散度由 0.0385 变为 0.0387 ，3 种准确率由 0.917 、0.909 与 0.920 变为 0.907 、0.895 与 0.912 ，几乎不变；在 VCTK 上去掉 29.2% 后散度由 0.1183 降至 0.0826 ，准确率由 0.977 、0.950 与 0.972 降至 0.941 、0.918 与 0.939 ，仍远高于随机。 SparkTTS 更脆弱，在 LibriTTS-R 上去掉 6.1% 后占比由 0.717 降至 0.500 ，而词袋与存在指示几乎不变；在 VCTK 上去掉 29.1% 后散度由 0.0107 升至 0.0149 ，词袋与存在指示微升，占比仍为 0.500 。 去停顿后 CosyVoice2 保留 /AO1/ 、 /N/ 、 /HH/ 等分段偏置，SparkTTS 仅剩围绕 /S/ 、 /AH0/ 、 /T/ 等小而弥散的残余。

小规模生成试听检验 token 与全局嵌入的下游影响，每种组合生成 25 个样本并由专家听辨感知性别。 匹配组合均输出预期性别，CosyVoice2 在错配时感知性别完全跟随参考嵌入，男性 token 加女性嵌入听感为女性，反之亦然，且 4 组音质均高，说明高度可恢复的 token 性别信息并未主导最终实现。 SparkTTS 在错配时常出现男女混合听感，表明 token 与参考嵌入共同影响实现。 作者据此提出组织形式而非信息有无的解释，CosyVoice2 分辨率减半且分词器带语音识别监督，未被鼓励剥离说话人，形成稳定的归一化编码；SparkTTS 分辨率加倍并联合产生全局嵌入，促使说话人属性分流至独立表征桶，token 侧只剩稀疏计数与韵律线索。

### 相关性证据的边界、复现前提与工程选型含义

#### 相关性边界与验证广度

框架的根本边界在于描述性与相关性，三重探测识别关联但不做 token 级干预或因果操纵，无法断定特定 token 是否被模型主动用于编码或控制属性。 探测操作于 token 身份与一元统计，主要捕捉局部信息，即使分类器看到整句词袋，也未显式建模序列结构与 token 间交互。 因此阶段稳定性与停顿主导等判断仍是相关证据，后续需因果干预实验直接改写 token 序列或流水线部件才能验证功能角色。

验证广度同样受限，实验仅覆盖两条流水线与性别加三维情感的窄属性集，跨模型可比性的全面评估需要更多架构、分词器与副语言属性的普查。 非数据集固有标签引入额外噪声，用外部情感模型标注效价等维度时，弱信号可能部分反映说话人混杂或标注偏差而非稳定情感表征。 性别采用数据集提供的二元标签，简化了复杂的社会概念，解读时应避免将其本质化，原文亦在伦理声明中强调透明度与防止人口属性推断滥用的双重关切。

#### 受控对照与生成检验的执行

为分离文本混杂，原文在共享文本子集上重跑探测，VCTK 上 CosyVoice2 几乎不变，显示其 token 性别编码与文本无关，SparkTTS 的归一化占比探针明显回升，说明词汇多样性曾掩盖部分真实编码。 LibriTTS-R 上共享子集大幅缩小，SparkTTS 明显下降，CosyVoice2 仅余 314 个配对样本需谨慎解读，表明该语料信号更依赖内容纠缠。 停顿消融进一步移除与静音对齐的位置，LibriTTS-R 移除 6.0% 至 6.1% 位置而 VCTK 移除 29.1% 至 29.2% 位置，CosyVoice2 仍保留非停顿分段偏置，SparkTTS 的占比信号则塌缩，指向更强的停顿依赖。

生成影响通过 4 组配对直接检验，男性与女性 token 序列分别与男性与女性参考嵌入交叉组合，每组随机配对生成 25 个样本，SparkTTS 经双码流解码器合成，CosyVoice2 经流匹配加声码器合成，全部打乱后由专家听辨感知性别。 匹配组合均输出预期性别，错配时 CosyVoice2 一致由参考嵌入决定，SparkTTS 常呈现男女混合听感，说明前者 token 残留虽强却不主导实现，后者分离不彻底而 token 仍参与实现，呼应了占比探针稳定与否的分化。

#### 复现区分与选型含义

复现核对上需区分三件事，代码当前可用并已公开，文档完整度为部分覆盖，能力上包含安装与推理说明，附带完整分析输出。 训练数据为公开的 LibriTTS-R 与 VCTK ，评测划分与阈值在正文披露充分，信号规格上仅给出每秒 token 数与过滤阈值，采样率、帧移与模型训练硬件、优化器与步数等原文未披露。 推理代价上实时率、延迟与显存原文未披露，无试听页可对照，复现分类与分布结果主要依赖公开代码与数据集而非权重下载。

工程选型上结论具有不对称含义，若目标是可控合成，CosyVoice2 的 token 残留性别虽强却被参考嵌入主导，提示经提示词控制该属性可能受设计排除；SparkTTS 的设计意图是分离全局属性，但探测仍能恢复性别且生成中 token 确实影响听感，说明分离并不彻底。 把离散 token 视作关键设计元件而非透明中间表示，有助于预判信息通路与瓶颈。 未来工作可扩展至更多分词器与属性，并加入因果干预以检验 token 操纵是否稳定改变合成输出。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：CosyVoice2 每秒 25 个 token ，SparkTTS 每秒 50 个 token 加定长全局 token ，采样率、帧移、梅尔维度、延迟与实时率原文未披露
- **训练与评测数据**：无语音模型权重训练，仅拟合逻辑回归探针，评测用 LibriTTS-R 与 VCTK ，性别为数据集自带标签，效价等由外部情感模型自动标注，分类采用 80/20 说话人不重叠划分，另有共享文本子集与静音剔除对照
- **算力与训练耗时**：原文未披露训练与推理硬件型号、数量、步数与耗时，无模型训练阶段，仅有探针拟合与每组合 25 个样本的生成试听
- **核心超参数与配置**：散度词表频率不低于 50 ，探针过滤要求两类共现且频率不低于 0.002% ，共现保留要求总数不低于 400 且类比不低于 0.2 ，偏置阈值为 0.015 ，随机打乱 20 次，情感按 0.2 与 0.8 分位数分组，特征为词袋、占比与存在指示
- **推理速度与部署开销**：原文未披露实时率、延迟、吞吐与显存，自回归生成后经流匹配加声码器或双编解码解码器合成，生成试听每组合 25 个样本由专家听辨
- **开源产物与协议状态**：代码当前可用并已公开，文档完整度为部分覆盖并包含安装与推理说明，附带完整分析输出，权重与演示状态原文未单独说明
- **附录与补充材料要点**：原文未设独立附录，关键补充见局限、伦理与代码可用性声明，包括相关性边界、二元性别简化、外部标注噪声及未来因果干预方向

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.6/10** | 创新 6.0/10 | 技术严谨 6.5/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 5.6/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.184`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.184/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.184.pdf)
- DOI：`10.18653/v1/2026.lrec-1.184`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三探针分别检验分布差异、可恢复性与音素实现并在共享音素空间比较，阈值与划分公开可核查。

- 核心优势：两公开库8行主比较以20次打乱与纯文本为基线，CosyVoice2份额跨阶段余弦达0.8940与0.9625且复现标记稳定。

- 核心优势：探测框架代码仓库HTTP200可访问共15个文件许可为MIT，含完整分析输出可供离线核对。

- 主要短板：错配生成听辨仅1名专家每设置25样本定性判断，未组织多人盲测、置信区间及代理指标对比。

- 主要短板：全部分析为描述性相关而非因果，未做词元层面干预操纵且外部情感标注引入噪声与混杂。

- 主要短板：解码温度束宽采样策略与分类器正则化求解器及总量时长与推理成本原文均未说明。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
