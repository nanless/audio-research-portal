---
title: "Pantagruel: Unified Self-Supervised Encoders for French Text and Speech"
date: 2026-11-28
draft: false
description: "针对法语文本与语音长期分用词元重建目标而难以统一建模的问题， Pantagruel 以 data2vec 2.0 师生框架分别预训练模态特定编码器并在文本端叠加掩码语言建模，语音大模型在多项广播与儿童语音识别上优于同规模基线，但文本句法敏感任务仍落后且大语料增益伴随洁净朗读小幅回退的代价。"
tags: ["数据集", "自监督学习", "语音识别", "音频特征提取"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "统一特征空间预测支撑法语文本与语音编码器"
paper_digest_original_title: "Pantagruel: Unified Self-Supervised Encoders for French Text and Speech"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.799"
paper_digest_workbench_source_sha256: "f5375f8663a30dbc4e7bca2a1574350e2d43cb526de285a57529b833b0dbf40e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.799/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.799.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音频特征提取"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "模型报告"
paper_digest_one_sentence: "针对法语文本与语音长期分用词元重建目标而难以统一建模的问题， Pantagruel 以 data2vec 2.0 师生框架分别预训练模态特定编码器并在文本端叠加掩码语言建模，语音大模型在多项广播与儿童语音识别上优于同规模基线，但文本句法敏感任务仍落后且大语料增益伴随洁净朗读小幅回退的代价。"
paper_digest_reader_sections: [{"heading":"法语双模态编码为何难以共用词元重建目标","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"师生双编码器与轻量解码器构成的统一预训练环路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"文本混合损失与语音纯特征损失的分工及信号规格","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"广播与朗读语音识别及多任务理解的主结果剖析","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"分词器定制与预训练数据规模的消融证据","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界与复现核对及工程选型建议","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Phuong-Hang Le"},{"affiliations":["INA (Institut National de l’Audiovisuel), 4 Avenue de l’Europe, 94366 Bry-sur-Marne, France"],"name":"Valentin Pelloin"},{"affiliations":["CREST (École Polytechnique, ENSAE, CNRS), 5 avenue Le Chatelier, 91120 Palaiseau, France"],"name":"Arnault Chatelain"},{"affiliations":["Avignon Université, LIA, France"],"name":"Maryem Bouziane"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Mohammed Ghennai"},{"affiliations":["LLF (Université Paris Cité and CNRS), UFRL Olympe de Gouges"],"name":"Qianwen Guan"},{"affiliations":["INA (Institut National de l’Audiovisuel), 4 Avenue de l’Europe, 94366 Bry-sur-Marne, France"],"name":"Kirill Milintsevich"},{"affiliations":["Avignon Université, LIA, France"],"name":"Salima Mdhaffar"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Aidan Mannion"},{"affiliations":["Univ. Grenoble Alpes, EFELIA-MIAI, IUT2 Grenoble, LIG, 38000 Grenoble, France"],"name":"Nils Defauw"},{"affiliations":["LLF (Université Paris Cité and CNRS), UFRL Olympe de Gouges"],"name":"Shuyue Gu"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Alexandre Daniel Audibert"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Marco Dinarelli"},{"affiliations":["Avignon Université, LIA, France"],"name":"Yannick Estève"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Lorraine Goeuriot"},{"affiliations":["INA (Institut National de l’Audiovisuel), 4 Avenue de l’Europe, 94366 Bry-sur-Marne, France"],"name":"Steffen Lalande"},{"affiliations":["INA (Institut National de l’Audiovisuel), 4 Avenue de l’Europe, 94366 Bry-sur-Marne, France"],"name":"Nicolas Hervé"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Maximin Coavoux"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"François Portet"},{"affiliations":["CREST (École Polytechnique, ENSAE, CNRS), 5 avenue Le Chatelier, 91120 Palaiseau, France"],"name":"Étienne Ollion"},{"affiliations":["LLF (Université Paris Cité and CNRS), UFRL Olympe de Gouges"],"name":"Marie Candito"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Maxime Peyrard"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Solange Rossato"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Benjamin Lecouteux"},{"affiliations":["Univ. Grenoble Alpes, Lidilem, 38000 Grenoble, France"],"name":"Aurélie Nardy"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Gilles Sérasset"},{"affiliations":["Université Bretagne Sud, CNRS, IRISA, France"],"name":"Vincent Segonne"},{"affiliations":["IRIT, Université de Toulouse, CNRS, Toulouse INP, UT3, Toulouse, France"],"name":"Solène Evain"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Diandra Fabre"},{"affiliations":["Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France"],"name":"Didier Schwab"}]
paper_digest_abstract_sha256: "5155f04ce65c1aeb08d7cd718dd0bbe6a9343d20201fd2bd7b4294096439b200"
paper_digest_sidecars: {"citation.bib":{"sha256":"053f2e10d79078da5af2fa87a910b585910984fea7b4e69fba06277baa2a7919","url":"/audio-research-portal/client/papers/2026-11-28/conference-9545a0a6d2d05ad4f079abd0/citation.bib"},"citation.json":{"sha256":"fbc541b4584223a238a82554c72e9e720e3c3913803207e405f0e068aa56c20f","url":"/audio-research-portal/client/papers/2026-11-28/conference-9545a0a6d2d05ad4f079abd0/citation.json"},"citation.ris":{"sha256":"965a46d77cebc15fbed78fee796ee6350f00804b052bd0bd2758d8f922f15212","url":"/audio-research-portal/client/papers/2026-11-28/conference-9545a0a6d2d05ad4f079abd0/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d71e71fe51b6f7718fbd5f78167cf467aea3c0a5f490a57b6eb8e8772810c498","url":"/audio-research-portal/client/papers/2026-11-28/conference-9545a0a6d2d05ad4f079abd0/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.799"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.799"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.799"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.799/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.799.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "56e5db01bc0869f172310e9c332ad7eee8bc8b343f28eb200ab5a0202923d78c"
paper_digest_api_reader_plan_sha256: "d87daf470faa738eb3ce085fcaab0e9651bc4036d53fd2a01cb5b6cf507fc888"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "e9958392688303fde932bfb35289ce0fa2ad3f54b60a2cd2e4b82f459db8ec0b"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "30b2176cb45dbdf9f455d5af337c4b004bb368aa18ed12df6c28171458b8b62c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "efaae78ac00c130578176cd0cb31cb7b7ef1029b1a9d7b7b5f08af857d9f4a5e"
paper_digest_api_reader_author_count: 30
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9b6b26907b8d93db81e9476bead499b0cdf8dee6af649e10b5740efa53617a19"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.self-supervised","label":"自监督学习"},{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"task","id":"task.audio-feature-extraction","label":"音频特征提取"}]
paper_digest_primary_method: "自监督学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 统一特征空间预测支撑法语文本与语音编码器

> 英文题目：*Pantagruel: Unified Self-Supervised Encoders for French Text and Speech*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.799`
> DOI：`10.18653/v1/2026.lrec-1.799`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.799/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.799.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)；[音频特征提取](/audio-research-portal/papers/?concept=task.audio-feature-extraction)
- **研究方法**：[自监督学习](/audio-research-portal/papers/?concept=method.self-supervised)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.3/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 7.8/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：模型报告

## 👥 作者与机构

- Phuong-Hang Le：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Valentin Pelloin：INA (Institut National de l’Audiovisuel), 4 Avenue de l’Europe, 94366 Bry-sur-Marne, France
- Arnault Chatelain：CREST (École Polytechnique, ENSAE, CNRS), 5 avenue Le Chatelier, 91120 Palaiseau, France
- Maryem Bouziane：Avignon Université, LIA, France
- Mohammed Ghennai：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Qianwen Guan：LLF (Université Paris Cité and CNRS), UFRL Olympe de Gouges
- Kirill Milintsevich：INA (Institut National de l’Audiovisuel), 4 Avenue de l’Europe, 94366 Bry-sur-Marne, France
- Salima Mdhaffar：Avignon Université, LIA, France
- Aidan Mannion：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Nils Defauw：Univ. Grenoble Alpes, EFELIA-MIAI, IUT2 Grenoble, LIG, 38000 Grenoble, France
- Shuyue Gu：LLF (Université Paris Cité and CNRS), UFRL Olympe de Gouges
- Alexandre Daniel Audibert：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Marco Dinarelli：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Yannick Estève：Avignon Université, LIA, France
- Lorraine Goeuriot：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Steffen Lalande：INA (Institut National de l’Audiovisuel), 4 Avenue de l’Europe, 94366 Bry-sur-Marne, France
- Nicolas Hervé：INA (Institut National de l’Audiovisuel), 4 Avenue de l’Europe, 94366 Bry-sur-Marne, France
- Maximin Coavoux：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- François Portet：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Étienne Ollion：CREST (École Polytechnique, ENSAE, CNRS), 5 avenue Le Chatelier, 91120 Palaiseau, France
- Marie Candito：LLF (Université Paris Cité and CNRS), UFRL Olympe de Gouges
- Maxime Peyrard：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Solange Rossato：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Benjamin Lecouteux：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Aurélie Nardy：Univ. Grenoble Alpes, Lidilem, 38000 Grenoble, France
- Gilles Sérasset：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Vincent Segonne：Université Bretagne Sud, CNRS, IRISA, France
- Solène Evain：IRIT, Université de Toulouse, CNRS, Toulouse INP, UT3, Toulouse, France
- Diandra Fabre：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France
- Didier Schwab：Univ. Grenoble Alpes, CNRS, Grenoble INP, LIG, 38000 Grenoble, France

## 📌 核心摘要

**问题与瓶颈：** 法语自监督编码器需要把不同输入映射为可微调的上下文表示，文本输入为最长 512 词元的词元序列，语音输入为连续波形经卷积预网络得到的约每 20 ms 一帧的特征序列，下游覆盖分类、问答、依存句法、语音识别（automatic speech recognition，ASR）与口语理解等任务。已有路线多依赖面向离散符号的重建目标，文本侧以掩码语言建模为主，语音侧以对比学习或离散单元预测为主，难以充分利用连续信号的结构规律，也难以用同一框架处理两种模态。面向嵌入预测的方法在视觉与音频上有效，但在文本上探索不足，离散稀疏的词元使纯特征预测难以捕捉细粒度句法与语义，这是本文要解决的表示目标与模态统一问题。

**核心思路与方法架构：** 与最接近的 data2vec 2.0 基线相比，本文保留教师与学生联合嵌入预测架构，增量在于文本侧引入特征预测与掩码语言建模的混合损失并采用线性衰减权重。以一条样本为例，教师编码器读取完整特征序列并平均顶部多层得到目标，学生编码器仅读取随机保留的可见部分，轻量卷积解码器在掩码位置同时预测教师潜表示与被掩码词元，损失为 \(L_{text} = L_{L2} + \lambda L_{mlm}\)，其中 \(\lambda\) 从 20.0 经 \(N_{\lambda}\) 步线性衰减至 1.0 或 2.0 后固定，语音分支则使用纯 \(L_{speech} = L_{L2}\)。教师参数以指数移动平均更新，预训练后仅保留嵌入层与学生编码器用于微调，解码器丢弃，两种模态分别预训练，未做对齐或联合多模态优化，从而回应离散重建与模态割裂的根因。

**关键实验与核心代价：** 语音到文本翻译的双语评估替补（bilingual evaluation understudy，BLEU，↑）上 Pantagruel-B-1k 三方向为 17.5±0.4、19.0±0.4 和 16.8±0.3，均高于同数据 LeBenchmark-w2v-B-1k 的 14.0±0.5、13.2±0.4 和 8.60±0.3。语音情感 AlloSat 一致性相关系数（concordance correlation coefficient，CCC，↑）上 Pantagruel-B-1k 为 0.84±0.02，高于 LeBenchmark-w2v-L-14k 的 0.49±0.01。文本临床句对相似度 CLISTER 上 Spearman 相关系数（ρ，↑）Pantagruel-B-Osc-MLM 为 84.1±0.0，低于 CamemBERT-B-Osc 的 87.6±0.0。代价侧 CommonVoice 开发集上词错率（word error rate，WER，↓）基础架构从 1K 小时的 8.92 降至 14K 小时的 8.46，大架构从 14K 小时的 6.95 变为 114K 小时的 7.07，出现轻微下降。本文均为自动指标，未报告人工主观平均意见分听测。

**适用边界与深读导览：** 结论成立前提为法语朗读、广播、电话与儿童会话等已评测条件，联合多模态训练、大容量文本模型、其他语言及未覆盖噪声场景的结论尚未验证，INA 数据增强鲁棒性的同时在干净朗读数据上可能带来损失。欲深究掩码预测目标、指数移动平均与混合损失权重含义可查阅预训练超参数部分，欲核对分词器消融、数据量消融与跨任务细分可查阅消融与基准结果部分。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/PantagrueLLM> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 法语双模态编码为何难以共用词元重建目标

#### 跨模态格局与资源版图

法语语音与文本长期依赖各自的自监督骨干，文本侧以 FlauBERT 与 CamemBERT 为代表，语音侧以 LeBenchmark 系列为代表。文本输入为词元序列，输出为面向分类、问答、依存句法与生物医学实体等任务的上下文表示。语音输入为连续波形，输出为面向识别、命名实体、情感连续预测、口语理解与语音翻译的帧级表示。两类参照均在各自评测上建立了较强成绩，但都沿用词元或离散单元重建目标，难以在统一框架下处理离散文本与连续声学信号的结构差异。

词元级重建的瓶颈在于物理与统计两方面。对语音而言，逐帧对比或聚类预测偏重表层形态，对连续变化与噪声鲁棒性不足。对文本而言，词元紧凑且语义稠密，低层变异有限，单纯预测潜表征难以捕捉细粒度句法与词义区分。法语大规模资源本就落后于 Whisper 的 680 000 小时标注数据与 Google USM 的逾 12 000 000 小时多语数据，广播、自发与儿童语音的多样性更放大了领域失配，统一表征需要超越输入重建的特征空间目标。

Pantagruel 的核心问题于是明确为，能否用同一套联合嵌入预测架构分别训练法语文本与语音编码器，并在标准法语基准上达到可比或更优。该架构即 data2vec 2.0 所实例化的联合嵌入预测架构 (JEPA) ，文本侧在特征预测之外保留掩码语言建模以补充局部语义，语音侧坚持纯特征预测以利用连续结构。评价需同时覆盖语义与句法敏感任务，以及高资源广播识别与低资源儿童、电话场景，以检验多样性带来的增益与洁净条件下的可能代价。

#### 师生分工与损失设计的执行过程

预训练框架按模态分工组织特征提取与目标构造。语音与文本先经各自专用前端得到特征序列，语音为小型卷积网络，文本为词嵌入层。完整序列送入教师编码器，仅可见词元送入学生编码器，轻量卷积解码器依据学生输出预测教师潜表征。教师参数以学生参数的指数移动平均更新并在训练中逐渐稳定，教师目标取最后多层平均以增强上下文，同一教师前向可供多个掩码版本复用。微调时仅保留嵌入层与学生编码器。

损失函数体现模态差异背后的数学动机。语音采用纯特征预测，记为 \(L_{speech} = L_{2}\) ，直接度量解码预测与教师表征在掩码区的欧氏距离，适合连续声学结构的平滑变化。文本采用复合目标，记为 \(L_{text} = L_{2} + \lambda L_{mlm}\) ，其中 \(\lambda\) 在 \(N_{\lambda}\) 步内由起始值线性衰减至终止值后固定，早期借助词元级监督稳定局部语义，后期突出特征预测以保留上下文能力。文本掩码词元预测复用学生解码器，避免为掩码语言建模单独增加一次前向。

数据与模型配置决定比较条件的公平性。文本预训练覆盖 2019 年 7 月维基百科 876M 词元与 4 GB 规模、2018 年 11 月 OSCAR 32.7B 词元与 138 GB 规模，以及 CroissantLLM 302.2B 词元与 1.3 TB 规模，分别对应不同后缀模型。语音预训练从 1 000 小时 LibriSpeech 起步，扩展至 14 000 小时 LeBenchmark 集合，再加入 100 000 小时 INA 广播档案构成 114 000 小时总量。基础结构为 12 层 8 头 768 维，大型结构为 24 层 16 头 1024 维，文本仅提供基础版本，分词词表由 32K 增至 50K 并对省音撇号做归一化处理。

效率与复用设计进一步支撑上述分工。教师表征不对单层取样，而是对最后 K 层求平均，使目标同时包含浅层形态与深层上下文，掩码区预测因而更稳定。同一教师前向对应多个掩码版本，显著降低重复编码开销。文本最长序列设为 512 个词元，样本仅在句界处切分但允许单样本包含多句，全部文本模型关闭层丢弃。大型文本版本因训练不稳定而暂缺，这与 data2vec 系列未报告文本大型结果的取舍一致，为后续扩展留下空间。

### 师生双编码器与轻量解码器构成的统一预训练环路

下图为全文唯一依赖的官方架构图示，宜先沿从左到右的主路径阅读，从输入经嵌入与遮蔽到学生编码器与解码器，再看上下两条损失分支的汇合位置。图中蓝色实心块为可见或完整特征，条纹块为被遮蔽位置，橙色块为解码预测，绿色线指向仅文本使用的分支，虚线为参数更新方向，阅读时注意区分训练使用与微调保留的部件。

[![原论文 Figure 1：Overview of the Pantagruel model architecture.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/aff0a5f52446/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/aff0a5f52446/figure-1.png)

*论文图 1：师生双编码器经轻量解码器预测被遮蔽潜表征并以指数移动平均更新教师的统一预训练环路（原论文 Figure 1）。*

图面左侧为文本或音频输入，经模态特定预网络得到特征序列，语音为小型卷积网络，文本为标准嵌入层。完整序列进入下方教师编码器，仅随机选出的可见词元进入上方学生编码器。学生输出经轻量卷积解码器得到橙色预测，与教师输出的蓝色目标在被遮蔽位置计算 L2 损失。文本另有一条绿色回路对被遮蔽词元计算掩码语言建模损失。教师参数为学生的指数移动平均，训练后仅保留嵌入层与学生编码器用于下游微调。

效率设计体现在教师表示取最后 K 层平均而非单层，以增强上下文，同一输入的多个遮蔽版本共享一次教师前向。语音取 K 为 8 或 16 ，文本统一取 12 ，多遮蔽数在语音为 8 或 12 ，文本为 8 。这种设计使学生从完整上下文提炼的软目标中学习，而非重建原始波形或离散词表，从而为双模态共用同一训练流程奠定基础，但 2 模态仍分开预训练而非联合优化。

### 文本混合损失与语音纯特征损失的分工及信号规格

与最近既有基线相比， Pantagruel 保留 Transformer 编码器主体，改动集中在目标与词表。语音沿用 data2vec 2.0 的纯特征预测，损失为 Lspeech 等于 LL2 。文本采用混合目标 Ltext 等于 LL2 加 lambda Lmlm ，其中 lambda 从 20.0 起线性衰减至 1.0 或 2.0 ，衰减步数与总步数对齐以稳定早期训练。词表从 CamemBERT 的 32K 扩大至 50K ，并定制处理法语省音撇号如 quelqu 与 c 等连词形式。基座为 12 层 8 头 768 维，大型为 24 层 16 头 1,024 维，语音基座约 93M 参数，文本基座约 110M 至 125M 参数，语音大型约 313M 参数。

#### 预训练文本语料的规模档位

下表列出三档法语文本预训练语料的词元量、字节规模与类型，规模跨度直接决定后续 Crs 模型的语义增益前提。最小的维基百科仅 876M 词元与 4 GB ，中等 OSCAR 达 32.7B 词元与 138 GB ，最大 CroissantLLM 达 302.2B 词元与 1.3 TB ，类型从百科到网络爬取再到混合领域，理解该跨度有助于判断大语料带来的收益与领域偏差。

| Dataset | Tokens | Size | Type |
| --- | --- | --- | --- |
| Wikipedia (Jul 2019) | 876M | 4 GB | Encyclopedia |
| OSCAR (Nov 2018) | 32.7B | 138 GB | Web crawl |
| CroissantLLM | 302.2B | 1.3 TB | Mix |

该表显示语料规模呈数量级递增， CroissantLLM 在词元与字节上均远超前两者，类型标注为混合，包含网络、法律行政、文化、百科与工业文本。模型命名后缀 Wk 、 Osc 与 Crs 即对应此三档，分别训练不同文本编码器。规模差异意味着 Crs 模型见过更广的句式与领域，但也引入网络噪声，语义与检索任务更易受益，而句法敏感任务未必同步改善，这为后文文本结果中 Crs 在分类与问答上领先但句法上仍有短板埋下伏笔。

#### 1 秒信号的端到端张量走向

以 1 秒音频为教学示意为例，原文未披露采样率与卷积下采样倍数，此处仅借附录披露的约每 20 ms 一帧的嵌入率换算， 1 秒约对应 50 帧，每帧在基座下为 768 维向量。特征序列经遮蔽划分，遮蔽长度为 5 ，遮蔽比为 0.5 或 0.55 ，可见帧进入学生编码器，完整序列进入教师编码器。教师取最后 8 或 16 层平均作为目标，解码器以 4 层卷积从学生输出预测被遮蔽位置， L2 距离驱动梯度仅更新学生与解码器，教师以指数移动平均缓慢跟随。文本侧最大长度为 512 词元，遮蔽长度为 3 ，遮蔽比为 0.6 ，解码器为 5 层，另对被遮蔽词元计算掩码语言建模损失。

### 广播与朗读语音识别及多任务理解的主结果剖析

#### 评测协议与公平性前提

语音与文本评测均沿用公开基准与固定微调流程，结果除特别注明外为 5 次不同随机种子平均，文本自然语言推理为 10 次平均并报告标准差。语音识别采用字符级 CTC 加贪心解码且不使用语言模型，高资源场景在 258 小时多语料上联合训练，专用场景分别在 CommonVoice 6.1 、 ETAPE 与 DyLNet 儿童对话上微调。口语理解报告 CER（概念错率），命名实体报告 F1 值或 NEER（命名实体错率），情感报告 CCC（一致性相关系数），翻译报告 BLEU 值， WER（词错率）越低越好， F1 、 CCC 与 BLEU 越高越好。所有编码器均为离线双向结构，无因果流式或前瞻延迟披露，亦无人工听测 MOS 或 CMOS ，全部为自动指标，不存在神经代理与人工听感背离的核查条件。

下表为语音多任务主结果，覆盖医疗处方命名实体、酒店预订口语理解、广播命名实体、电话情感连续预测与 3 个法到英葡西翻译方向，基线包含同数据量与更大规模的 LeBenchmark 对照，评价方向已在列头标示。该表保留全部 6 个模型与 7 组指标列，便于逐列核对最优归属，避免将某一模型的局部领先误读为全面领先。

| Model | PxCorpus NER (F1↑) | MEDIA SLU (CER↓) | ETAPE NER (NEER↓) | AlloSat SER (CCC↑) | fr-en | fr-es ST (BLEU↑) | fr-pt |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LeBenchmark-w2v-B-1k | 57.9 ± 3.0 | 17.9 ± 2.0 | 65.13 ± 0.2 |  | 14.0 ± 0.5 | 13.2 ± 0.4 | 8.60 ± 0.3 |
| LeBenchmark-w2v-L-7k | 59.9 ± 3.3 | 13.3 ± 0.6 | 52.98 ± 0.1 | 0.65 ± 0.02 | 18.2 ± 0.5 | 18.2 ± 0.7 | 13.4 ± 0.4 |
| LeBenchmark-w2v-L-14k | 82.4 ± 0.2 | 12.6 ± 0.6 | 55.30 ± 0.1 | 0.49 ± 0.01 | 23.1 ± 0.6 | 24.2 ± 0.6 | 21.8 ± 0.6 |
| Pantagruel-B-1k | 81.7 ± 1.3 | 14.4 ± 0.7 | 61.35 ± 0.3 | 0.84 ± 0.02 | 17.5 ± 0.4 | 19.0 ± 0.4 | 16.8 ± 0.3 |
| Pantagruel-L-14k | 84.4 ± 0.4 | 12.2 ± 0.7 | 48.14 ± 0.2 | 0.82 ± 0.02 | 24.0 ± 0.4 | 25.5 ± 0.4 | 21.9 ± 0.4 |
| Pantagruel-L-114k | 84.4 ± 0.6 | 12.3 ± 0.6 | 44.68 ± 0.4 | 0.83 ± 0.03 | 25.2 ± 0.4 | 25.4 ± 0.4 | 24.5 ± 0.5 |

逐列核对显示最优分散在不同模型， PxCorpus 的 F1↑ 上两大型模型同为 84.4 并列最高， MEDIA 的 CER↓ 上 Pantagruel-L-14k 以 12.2 最低， ETAPE 的 NEER↓ 上 Pantagruel-L-114k 以 44.68 最低， AlloSat 的 CCC↑ 上 Pantagruel-B-1k 以 0.84 最高，而 LeBenchmark-w2v-B-1k 在该列原文为空缺无法比较。翻译三方向上 Pantagruel-L-114k 在法到英与法到葡分别以 25.2 与 24.5 领先，法到西则 Pantagruel-L-14k 以 25.5 略高。原文报告同数据下 B-1k 比基线平均高 5.8 BLEU ，低资源法到葡上 114k 比 14k 高 2.6 BLEU ，但情感任务上更大预训练并未单调提升，提示广播多样性对翻译与鲁棒性有益，对电话自发情感则增益有限。

#### 高资源与专用场景的识别精度

下表为 7 组语音识别的 WER↓ 主结果，左侧 4 列为 258 小时高资源联合训练后的多语料测试，右侧 3 列为 CommonVoice 6.1 、 ETAPE 与 DyLNet 儿童语音的专用微调测试，基线覆盖 B-1k 、 L-7k 与 L-14k 三档，便于核查同规模与跨规模公平性。所有数值越低越好，括号内为标准差，儿童与广播场景更能检验多样性语料的价值。

| Model | Antract | High-resource setting QUAERO | High-resource setting ESTER1 | REPERE | Dataset-specific settings CV 6.1 | Dataset-specific settings ETAPE | Dataset-specific settings DyLNet |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LeBenchmark-w2v-B-1k | 22.3 ± 3.7 | 32.0 ± 3.5 | 26.7 ± 3.4 | 28.3 ± 3.4 | 12.28 ± 0.1 | 34.76 ± 0.1 | 55.74 ± 3.7 |
| LeBenchmark-w2v-L-7k | 9.3 ± 0.1 | 14.7 ± 0.2 | 11.4 ± 0.1 | 13.5 ± 0.1 | 9.2 ± 0.1 | 22.83 ± 0.1 | 41.89 ± 0.1 |
| LeBenchmark-w2v-L-14k | 8.6 ± 0.1 | 15.0 ± 0.3 | 11.5 ± 0.2 | 13.6 ± 0.2 | 9.0 ± 0.1 | 26.03 ± 0.1 | 41.23 ± 0.2 |
| Pantagruel-B-1k | 13.2 ± 0.3 | 21.3 ± 0.4 | 17.9 ± 0.4 | 19.1 ± 0.3 | 10.5 ± 0.1 | 30.61 ± 0.3 | 49.71 ± 0.3 |
| Pantagruel-L-14k | 7.5 ± 0.1 | 13.7 ± 0.7 | 9.9 ± 0.2 | 11.3 ± 0.2 | 8.1 ± 0.1 | 19.77 ± 0.1 | 39.34 ± 0.2 |
| Pantagruel-L-114k | 7.4 ± 0.1 | 11.7 ± 0.1 | 9.7 ± 0.1 | 10.4 ± 0.1 | 8.2 ± 0.1 | 19.09 ± 0.2 | 37.48 ± 0.2 |

逐格核对表明 Pantagruel-L-114k 在 7 列中 6 列最低，分别为 Antract 7.4 、 QUAERO 11.7 、 ESTER1 9.7 、 REPERE 10.4 、 ETAPE 19.09 与 DyLNet 37.48 ，唯一例外是 CommonVoice 6.1 上 Pantagruel-L-14k 以 8.1 略优于 114k 的 8.2 ，因此不可断言全列最优。同数据对比中 Pantagruel-B-1k 在 7 列上均优于 LeBenchmark-w2v-B-1k ，如 Antract 13.2 对 22.3 ， DyLNet 49.71 对 55.74 ，证实特征空间目标在中等资源下有效。代价是大型模型需 48 至 128 卡与最高 1,000,000 步预训练，且洁净朗读任务上更大广播数据未带来进一步增益。

综合两表可见语音增益集中在自发、噪声与儿童场景， ETAPE 与 DyLNet 改善最明显，而 CommonVoice 这类洁净朗读提升微弱甚至小幅回退。文本侧原文完整 Table 5 至 Table 7（本精简表未列出）报告 Crs 大语料在分类与抽取问答上与 CamemBERT 相当，动词义消歧与依存句法等句法敏感任务仍落后， Jargon 生物医学上仅 CLISTER 仍有明显差距。所有结果均带标准差， B-1k 系列方差较大如 PxCorpus 57.9 ± 3.0 ，提示小模型不稳定。评测未含人工听测，均为自动指标，未验证实时部署与远场混响，结论成立严格依赖离线微调与贪心解码无语言模型的公平前提。

### 分词器定制与预训练数据规模的消融证据

#### 分词器定制的验证

消融在受控小规模上进行，文本分词器对比固定在维基百科上训练 500,000 步，约覆盖 10 轮数据， XNLI 验证集上平均 10 次运行。语音数据规模对比固定在 CommonVoice 开发集上报告 WER↓ ，比较基座 1K 与 14K 小时，以及大型 14K 与 114K 小时的差异。两组消融均保留标准差，便于判断差异是否超出随机波动。

下表为 4 种分词器在 XNLI 开发集上的准确率对比，包含 CamemBERT 沿用词表、默认与基础配置，以及本文主用的定制词表，后者针对法语省音撇号作归一化并将省略词视作单 token ，词表为 50K 。准确率越高越好，括号内为 10 次平均的标准差，差异幅度需结合方差解读。

| Tokenizers | Accuracy |
| --- | --- |
| Camtok | 76.94 ± 0.51 |
| Default | 76.34 ± 0.52 |
| Basic | 77.02 ± 0.55 |
| Customized | 77.40 ± 0.46 |

数值显示定制词表以 77.40±0.46 最高，基础配置以 77.02±0.55 次之， Camtok 为 76.94 ± 0.51 ，默认配置以 76.34±0.52 最低。最优与次优差距约 0.38 ，小于单次标准差 0.5 左右，统计上并不稳固，但定制词表在均值上领先且方差最小。原文据此在后续文本模型中统一采用定制词表，该选择更多基于均值与语言适配考量，而非显著性断言，缺失的消融是未对比不同词表在问答与句法任务上的迁移一致性。

#### 预训练数据规模的影响

下表为 CommonVoice 开发集上不同架构与数据量的 WER↓ 消融，列头区分基座与大型架构下的 1K 、 14K 与 114K 小时，行仅有一行 WER 数值，数值越低越好。该设计直接检验广播多样性数据对洁净朗读任务的迁移价值。基座对比 1K 到 14K ，大型对比 14K 到 114K ，后者 100,000 小时增量全部来自 INA 广播档案。

| Model/Data | 1K | Base 14K | 14K | Large 114K |
| --- | --- | --- | --- | --- |
| WER | 8.92 | 8.46 | 6.95 | 7.07 |

结果显示基座从 8.92 降至 8.46 ，增加 13,000 小时量级数据带来小幅改善。大型从 6.95 升至 7.07 ，增加 100,000 小时广播数据反而使洁净朗读开发集小幅变差。原文假设 INA 领域与 CommonVoice 差异较大且模型容量不足以充分拟合更大分布，该负结果与主结果中 114k 在 CommonVoice 测试集上略逊于 14k 相互印证。缺失的消融是未报告 INA 数据配比曲线与领域加权策略，无法判断何种混合比例能在保持广播鲁棒的同时不损伤朗读精度。

### 假设边界与复现核对及工程选型建议

#### 适用边界与数据可信度

结论成立依赖若干未被放宽的假设。编码器均为离线双向结构，无流式因果约束、前瞻窗口或延迟与 RTF (实时率) 披露，推理代价仅能从参数量与微调配置推断。INA-100k 声称 75% 为语音，但说话人未唯一标识，性别未知占比高，473 000 小时初采经指纹去重去除 154 000 小时约 33%，并剔除 ESTER 与 REPERE 等评测语料以防泄漏，该去重质量直接影响多样性声明的可信度。儿童、电话与广播场景虽被覆盖，远场混响、重叠语音与实时部署均未验证。

复现核对需区分三件事。模型权重方面，论文称已发布于 HuggingFace 的 PantagrueLLM 组织页，本次收到的第三方可达性检查显示该链接可访问，但条目标注为第三方来源，未确证为作者自有资源，不宜直接写作作者资源已公开。代码与训练脚本未在正文给出仓库链接，超参在附录中披露了优化器、学习率、批量、遮蔽与指数移动平均退火细节，可支持复现。数据方面，维基百科、OSCAR 与 CroissantLLM 等公开文本可获取，INA-100k 为法国视听研究院私有档案，外部无法直接运行完整 114 000 小时预训练。

#### 微调执行与选型建议

语音识别的执行过程限定了字错误率的可比性。所有识别微调均采用基于字符的联结时序分类架构，贪心解码且不接语言模型，线性层置于编码器之上并整体微调。高资源条件合并 258 小时视听训练数据，覆盖新闻、问答、广播与人物识别等多类语料，数据集特定条件分别微调 CommonVoice 6.1 版本与 ETAPE 低资源视听集。儿童自发语音以 31 小时微调，验证与测试各为 4.09 小时与 4.16 小时，3 岁至 6 岁课堂对话场景直接考验对发音不清与重叠的容忍度。

口语理解与情感、翻译任务各有固定执行链条。口语理解在 MEDIA 酒店预订对话上提取 76 类语义概念，采用变换器下游模型与 3 段学习率调度，25 轮预热、65 轮保持与 60 轮指数衰减，基础语音与文本模型最优学习率为 5e-05 ，大型语音模型为 2.5e-05 ，贪心解码后以概念错误率评分。情感连续预测冻结编码器，每 20 毫秒一帧经 12 帧与 13 帧交替均值池化对齐至 250 毫秒标注，再经 5 层双向长短时记忆网络与线性层输出每帧标量，以一致性相关系数选优。翻译在多语 TEDx 法语源端接 6 层解码器端到端微调，以翻译质量分数报告。

文本评测的执行细节同样不可忽略。命名实体在含 1 981 张法语处方的 PxCorpus 上对首词元取标签，共 37 类并以加权交叉熵克服类别不均。问答在含 9 224 对上下文问答的 PIAF 1.2 上以特殊分隔符拼接上下文与问题，线性层预测答案起止对数几率并取词级片段，以词级分数避免分词差异。依存句法采用 HOPS 解析器并报告标注准确率与依存准确率，指代消解采用词级模型并在 ANCOR 访谈语料上以 CoNLL 分数评分。

工程选型上，广播、自发与儿童等困难声学条件优先考虑 Pantagruel-L-114k 或 L-14k ，洁净朗读或算力受限时 L-14k 已足够，B-1k 在冻结情感回归上已达 0.84 的一致性相关系数，无需盲目增大。文本语义与检索类任务可选 Crs 大语料模型，依存句法与动词义消歧等句法敏感任务仍建议并行评估 CamemBERT 与 FlauBERT 。论文未提供试听页，HuggingFace 页可对照自有法语广播片段复现 ETAPE 与 DyLNet 趋势，重点观察自发重叠与儿童语音下的稳定性，不虚构听感或跨基线的主观排序。

附录超参与对齐细节决定复现精度。全部模型均用 Adam 优化器并设权重衰减为 0.1 ，配合余弦学习率调度与预热，语音与文本分别在附录给出批量、遮蔽长度比例与指数移动平均起止值。情感任务将约 20 毫秒帧级嵌入按 12 帧与 13 帧交替平均，拼成 250 毫秒窗口以匹配标注节拍，丢弃尾部不足窗并按训练集均值方差归一化。口语理解取开发集损失最优的 5 个模型平均后解码，翻译沿用 LeBenchmark 2.0 微调设置以保证可比。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与 FFT 步长等前端参数，附录披露帧级嵌入约每 20 ms 一帧， SER 对齐聚合为 250 ms 窗，预训练切分为 30 s 音频块，高资源识别训练总量为 258 小时，推理时延与 RTF 原文未披露
- **训练与评测数据**：文本用 2019 年 7 月维基百科 876M 词元 4 GB 、 OSCAR 2018 年 11 月法语 32.7B 词元 138 GB 、 CroissantLLM 法语 302.2B 词元 1.3 TB ，语音用 MLS 法语约 1,096 小时、 LeBenchmark 集合约 14,529 小时与 INA-100k 100,000 小时广播档案，初采 473,000 小时经去重去除 154,000 小时后采样 12M 个 30 s 块，评测覆盖 FLUE 、 Jargon 、 CommonVoice 6.1 、 ETAPE 、 DyLNet 、 MEDIA 、 AlloSat 与 mTEDx
- **算力与训练耗时**：文本模型均用 Nvidia H100 ，分别用 16 、 16 、 32 与 48 卡训练至多 500,000 、 250,000 与 400,000 步，语音基座用 16 卡 H100 至 400,000 步，大型 14K 用 48 卡 MI250x 至 300,000 步，大型 114K 用 128 卡 H100 至 1,000,000 步，另使用 GENCI 在 IDRIS 与 CINES 的 Jean Zay 与 Adastra 超算资源
- **核心超参数与配置**：Adam 参数 beta1 0.9 beta2 0.98 权重衰减 0.1 余弦调度，语音遮蔽长度 5 遮蔽比 0.5 至 0.55 教师取后 8 至 16 层平均解码器 4 层，文本最大长度 512 词元遮蔽长度 3 遮蔽比 0.6 教师取后 12 层平均解码器 5 层，文本混合权重 lambda 从 20.0 线性衰减至 1.0 或 2.0 ， EMA 从 0.999 至 1.0 退火
- **推理速度与部署开销**：原文未披露 RTF 、 TTFA 、吞吐与显存，参数量为语音基座 93M 文本基座 110M 至 125M 语音大型 313M ，微调采用字符级 CTC 贪心解码无语言模型，翻译接 6 层 Transformer 解码器，情感用冻结编码器加 5 层双向 LSTM ，命名实体用 3 层线性探针
- **开源产物与协议状态**：论文称模型发布于 HuggingFace 的 PantagrueLLM 组织页，本次第三方检查显示该链接可访问，但条目标注为第三方来源，未确证为作者自有资源，代码仓库与 INA-100k 数据下载及许可原文未明确，附录未见说明文件覆盖情况
- **附录与补充材料要点**：附录 A 给出语音与文本预训练超参表，附录 B 详述命名实体、共指、问答、 FLUE 、 Jargon 、识别、情感、口语理解与翻译的微调与指标，附录 C 以性别与时长列出 14K 与 114K 语音构成及许可，正文讨论未来将探索对齐与非对齐语音文本联合优化

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.3/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 7.8/10 | 清晰度 5.5/10 | 影响力 5.2/10 | 开源 0.0/10 | 可复现 6.4/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：模型报告
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.799`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.799/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.799.pdf)
- DOI：`10.18653/v1/2026.lrec-1.799`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（模型报告）：创新 18% · 严谨 14% · 实验 22% · 清晰 8% · 影响 18% · 复现 6% · 工程 14%（开源上限加分 +0.6）

- 核心优势：同数据基础版在三个翻译方向BLEU与AlloSat CCC上大幅超越同规模与大容量LeBenchmark基线且报告均值标准差。

- 核心优势：在XNLI与CommonVoice上完成分词器与1K至114K数据量受控消融并报告均值方差，界定增益来源与非单调边界。

- 核心优势：保留教师学生EMA与顶部多层平均目标，给出文本混合损失衰减权重与多掩码共享的完整超参数设计。

- 主要短板：原文语音表存在错列缺值需按列定义复位，部分文本表格同样列对齐混乱需按指标量级辨认。

- 主要短板：论文未提及代码链接且INA-100k标注私有许可无公开下载方式，大规模结果难以独立复核。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
