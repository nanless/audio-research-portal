---
title: "AffectDF: The Most Comprehensive Benchmark for Speech Deepfake Detection against Emotionally Expressive Attacks"
date: 2026-12-07
draft: false
description: "针对中性训练检测器在情感表达伪造下崩塌的问题，AffectDF 以约 260 小时 21 种攻击覆盖表演与自发 5 种情感，证明 ASVspoof2019 训练模型在 AffectDF 上最高恶化至 59.71% ，而大规模情感训练常以常规集退化至 40% 以上为代价且增益具架构依赖。"
tags: ["基准测试", "数据集", "数据集构建", "语音", "语音伪造检测"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "情感表达攻击下的语音伪造检测：AffectDF 基准"
paper_digest_original_title: "AffectDF: The Most Comprehensive Benchmark for Speech Deepfake Detection against Emotionally Expressive Attacks"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1806"
paper_digest_workbench_source_sha256: "5d4479e0e7666b6069d2cb881a6a15ffb67a791a2afa72d87787aec00ce52ef3"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.1806/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.1806.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音伪造检测"
paper_digest_score: 6.8
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "针对中性训练检测器在情感表达伪造下崩塌的问题，AffectDF 以约 260 小时 21 种攻击覆盖表演与自发 5 种情感，证明 ASVspoof2019 训练模型在 AffectDF 上最高恶化至 59.71% ，而大规模情感训练常以常规集退化至 40% 以上为代价且增益具架构依赖。"
paper_digest_reader_sections: [{"heading":"情感韵律扰动为何让中性语音训练的检测器失灵","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"AffectDF 以表演加自发语音串联四类攻击的总体设计","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"说话人与攻击互斥划分及情感对照协议","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"常规训练在情感伪造下的跨域崩塌与情感差异","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"大模型提示推理的局限与微调后的不稳定增益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"情感 TTS 迁移与低层线索对照揭示的诊断信息","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现核对与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Johns Hopkins University"],"name":"Aurosweta Mahapatra"},{"affiliations":["Johns Hopkins University"],"name":"Xiutian Zhao"},{"affiliations":["Johns Hopkins University"],"name":"Shreeram Suresh Chandra"},{"affiliations":["Johns Hopkins University"],"name":"Zihan Zhang"},{"affiliations":["Johns Hopkins University"],"name":"Zongyang Du"},{"affiliations":["Johns Hopkins University"],"name":"Ismail Rasim Ulgen"},{"affiliations":["Hong Kong Polytechnic University"],"name":"Kong Aik Lee"},{"affiliations":["Johns Hopkins University"],"name":"Nicholas Andrews"},{"affiliations":["Carnegie Mellon University"],"name":"Carlos Busso"},{"affiliations":["Johns Hopkins University"],"name":"Berrak Sisman"}]
paper_digest_abstract_sha256: "124539f2da8964176062c432f105a7db18cdff9caa7bf3ea8e89a9ca75cf42ae"
paper_digest_sidecars: {"citation.bib":{"sha256":"149904d591becbcf045794f06e3daa3bfc75432bb1ce4a80af5ac576b1a0ab14","url":"/audio-research-portal/client/papers/2026-12-07/conference-980b4239bc25b751e5eb9901/citation.bib"},"citation.json":{"sha256":"466fb3ee8eea006fcc59526c9bfbde50fa6c46f70874a7639b267d01d63c6e4b","url":"/audio-research-portal/client/papers/2026-12-07/conference-980b4239bc25b751e5eb9901/citation.json"},"citation.ris":{"sha256":"79e1b7f646e3e8005694ff4a38aee95d24e5640c3590b38e2887883fc52aefb0","url":"/audio-research-portal/client/papers/2026-12-07/conference-980b4239bc25b751e5eb9901/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"af5a35872b2ab33b2155e9dcf8a23a1ab681d867cf2de65ad07e3a243694f3cd","url":"/audio-research-portal/client/papers/2026-12-07/conference-980b4239bc25b751e5eb9901/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1806"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.1806"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.1806"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.1806/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.1806.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0efab67d7795be40618a58010e7935759522360e2fb9163379a2f96063f811b8"
paper_digest_api_reader_plan_sha256: "0b23d32492993fd5fcc6fac22e1745999c155884a402ae2badf50b43e1e3ee90"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d6af2e61cd67a56b3ada1c9a26d7fe228287e0e54ebb72dfd79313f1524a1ece"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c0c4cc3387341bbfc1ecf44c2a1afd3a883cccfaf437075e715b6c50955383eb"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "698205b5f61d65a71f89f4663d6a306e50a653a385a2d9cd47bc9c95cb422419"
paper_digest_api_reader_author_count: 10
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "32f8312407b93855c53cf7a1db6ee43328a32509bbafdb758df97665525a1682"
paper_digest_api_reader_resource_count: 12
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.dataset-curation","label":"数据集构建"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-spoofing","label":"语音伪造检测"}]
paper_digest_primary_method: "数据集构建"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "48cc59ceba84dec9ed3eedf2e7bd2842d35f27c483c21e46b63969c357662d30"
paper_digest_publication_view_derivation_sha256: "bd4f4660b9be59ba348c3b1c435fac1d84d5fe880c88571da9b7ab89d1f3af17"
paper_digest_publication_view_article_sha256: "b582d7623cde3138293fa160bdaf719d62b2c2d140cb6809439db08e4781423e"
---

# 📄 情感表达攻击下的语音伪造检测：AffectDF 基准

> 英文题目：*AffectDF: The Most Comprehensive Benchmark for Speech Deepfake Detection against Emotionally Expressive Attacks*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1806`
> DOI：`10.18653/v1/2026.emnlp-main.1806`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1806/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1806.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频伪造检测](/audio-research-portal/papers/?concept=task.audio-forgery) → [语音伪造检测](/audio-research-portal/papers/?concept=task.speech-spoofing)
- **研究方法**：[数据集构建](/audio-research-portal/papers/?concept=method.dataset-curation)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.8/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：数据集与基准

## 👥 作者与机构

- Aurosweta Mahapatra：Johns Hopkins University
- Xiutian Zhao：Johns Hopkins University
- Shreeram Suresh Chandra：Johns Hopkins University
- Zihan Zhang：Johns Hopkins University
- Zongyang Du：Johns Hopkins University
- Ismail Rasim Ulgen：Johns Hopkins University
- Kong Aik Lee：Hong Kong Polytechnic University
- Nicholas Andrews：Johns Hopkins University
- Carlos Busso：Carnegie Mellon University
- Berrak Sisman：Johns Hopkins University

## 📌 核心摘要

**问题与瓶颈：** 语音伪造检测 (speech deepfake detection, SDD) 以语音波形为输入，输出真伪二分类分数，常用等错误率 (equal error rate, EER) 越低越好 ↓ 衡量。现有 ASVspoof 系列基准以中性朗读语音为主，而情感语音在基频、能量、语速与时序动态上变化剧烈，会遮蔽合成伪影并改变检测器依赖的声学模式。已有情感伪造数据仅覆盖声音转换 (voice conversion, VC) 或文本到语音 (text-to-speech, TTS) 单一范式，缺少大音频语言模型 (large audio-language model, LALM) 攻击与自发情感对照，难以回答情感是否破坏跨域泛化。

**核心思路与方法架构：** 核心洞察是用情感状态、说话风格与攻击范式的联合多样性逼迫检测器脱离域特定线索，检验真正的伪造泛化能力。沿真实情感语音到评测分数的表征流，AffectDF 先以表演式 ESD 语料与自发式 MSP-Podcast 语料为基数据，覆盖中性、快乐、愤怒、悲伤与惊讶 5 种情感，再用 CosyVoice 系列、StyleTTS2、F5-TTS、GenVC、ConsistencyVC、TriAAN-VC 等及 Qwen2.5-Omni、Kimi-Audio、MiniCPM 等 21 种攻击生成约 260 小时语音，训练、开发与测试集共 86,999、23,330 与 175,468 个样本且在说话人与攻击系统上互不重叠。基准评测沿同一音频输入比较五种常规检测器与 LALM 检测器，其中 Voxtral-Mini-3B 以单音频加固定提示输出 0 或 1 标记，推理时冻结全部参数并以对数几率的负对数似然经 Softmax 得到伪造概率，微调时仅更新秩为 16 的 LoRA 适配器而保持主干冻结。这种配对表演式与自发式、TTS、VC、情感声音转换 (emotional voice conversion, EVC) 与 LALM 攻击的设计，直击单一范式与单一风格训练导致伪影线索与情感韵律耦合的根因。

**关键实验与核心代价：** 在 ASVspoof2019 训练并在 AffectDF 评测的跨域设置下，以 EER ↓ 为指标，XLSR-Mamba 的 29.78% 低于同训练同评测条件下 ProSDD 的 31.04%，为该条件下该列最低值，但仍远高于其在 ASVspoof2019 域内的 0.20%，而 RawNet2 与 AASIST 分别恶化至 59.71% 与 56.40%，接近随机猜测。在 ASVspoof5 训练并在 AffectDF 评测时，ProSDD 的 EER 为 12.49%，低于同条件次优的 AASIST 的 18.00%，为该块最低值。在 AffectDF 训练并在 AffectDF 评测时，RawNet2 的 EER 为 23.17%，为该块最低值，但其在 ASVspoof2019 上的 EER 从 4.60% 恶化到 43.02%，显示情感训练以常规域退化为代价。仅提示推理的 Voxtral 在 AffectDF 上的 EER 为 54.20%，经监督微调后在 AffectDF 训练条件下的 EER 为 26.09%，提升有限，而仅用 8 个低层信号特征的逻辑回归在 AffectDF 测试集上的 EER 为 53.16%，说明区分不能靠简单通道捷径，论文未提供人工主观听测，仅用 EER 与最小串联检测代价函数 (minimum tandem detection cost function, min t-DCF) 报告。

**适用边界与深读导览：** 结论在情感化 TTS、VC、EVC 与 LALM 攻击混合、自发与表演式并存的英语情感条件下成立，未覆盖多语言、信道压缩以外的真实部署噪声与实时检测约束。欲复核攻击配置、训练超参与 LALM 评分细节，可查阅正文第 3 节构建流程、第 5 节跨域与情感细分结果及附录 B 至 D 的基线与提示说明。

## 🔗 开源与复现资源

- 论文所列链接：<https://huggingface.co/Qwen/Qwen2.5-Omni-7B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/moonshotai/Kimi-Audio-7B-Instruct> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/openbmb/MiniCPM-o-4_5> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/swivid/f5-tts> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/yl4579/StyleTTS2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/FunAudioLLM/CosyVoice> → <https://github.com/QwenAudio/CosyVoice> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/FunAudioLLM/CosyVoice2-0.5B> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/FunAudioLLM/Fun-CosyVoice3-0.5B-2512> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-Base> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/RMSnow/Vevo2> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/caizexin/GenVC> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/winddori2002/TriAAN-VC> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 情感韵律扰动为何让中性语音训练的检测器失灵

语音伪造检测需要判断单条语音来自真实录制还是合成转换，近年在 ASVspoof2019 等以中性语音为主的评测上取得显著进展，端到端结构与自监督表征在域内条件下等错误率可低至 1% 以内。然而情感表达带来音高、能量、语速与时序结构的剧烈变化，不同情感状态与说话人之间差异明显，可能遮蔽合成痕迹并改变检测器依赖的声学线索，使中性数据训练的表征难以直接迁移。

从机制上看，情感语音在基频轮廓、能量起伏、发音时长与停顿分布上同时变化，韵律与音色线索相互交织。检测器若只记住中性条件下的通道或合成器痕迹，遇到富有表现力的语速伸缩与能量突变便容易失效。这种失效并非单一阈值偏移，而是伪造表征与情感韵律纠缠所致，因而需要同时覆盖多情感与多攻击的对照评测。

#### 情感威胁与既有数据的缺口

现有情感伪造数据在规模与攻击覆盖上均显不足，EmoFake 主要包含 7 种情感声音转换攻击，EmoSpoof-TTS 仅包含 3 种语音合成攻击，且真实语音多取自 ESD 表演语料，缺少自发情感与大音频语言模型参与的攻击类型。单一范式与单一风格使跨域泛化难以评估，也无法对照表演与自发之间的风格差异，制约对情感变异如何干扰检测的理解。

为此论文构建 AffectDF ，语音总量约 260 小时，包含 21 种攻击，覆盖中性、愉悦、愤怒、悲伤与惊讶共 5 种情感状态。同时纳入表演语料 ESD 与自发语料 MSP-Podcast ，攻击族包含语音合成、声音转换、情感声音转换、语音转换与情感转换联合以及大音频语言模型驱动的情感转换，并设置神经元操控变体以增强情感控制强度。合成侧包含 CosyVoice 、 CosyVoice2 、 CosyVoice3 、 StyleTTS2 、 F5-TTS 与 Qwen3-TTS ，转换侧包含 GenVC 、 ConsistencyVC 、 TriAAN-VC 与 DDDMVC ，情感转换侧包含 GenVC 与 Vevo2 ，大模型侧包含 Qwen2.5-Omni 、 Kimi-Audio 与 MiniCPM 。

数据按说话人与攻击系统划分互斥集合，训练集含 A01 至 A05 共 86,999 条，其中伪造 80,999 条，真实 6,000 条，涉及 4 位说话人。开发集含 A06 至 A07 共 23,330 条，其中伪造 20,330 条，真实 3,000 条。测试集含 A08 至 A21 共 175,468 条，其中伪造 165,360 条，真实 10,108 条。测试集引入声音转换与非大模型情感转换，并同时使用表演与自发底料，说话人增至 8 位，从而检验从表演情感合成向多样情感伪造泛化的能力。

生成执行上语音合成以参考音频加目标文本做零样本合成，声音转换以源内容加目标音色重建波形，情感转换在保留语言内容的同时改变情感表达。大音频语言模型情感转换采用固定提示词要求逐词复述并指定目标情感，不增删词只输出语音。神经元操控变体先从兼顾目标情感实现与内容保留的成功样本中定位情感敏感神经元掩码，再在推理时激活对应掩码而不更新模型参数，以此形成更显式的情感控制攻击。为防重叠，主数据集中划出一部分样本专作参考音频，不参与待生成语句。

情感配比与真伪配比均与常规评测保持可比，各划分内 5 种情感分布均衡，训练集每种情感约 11,800 条至 18,800 条，测试集每种情感约 33,865 条至 38,541 条，因而跨情感差异难以归因于样本不均。真伪比上训练集伪造远多于真实，约为 93 比 7 ，开发集约为 87 比 13 ，测试集约为 94 比 6 ，与 ASVspoof 系列以伪造为主的设计一致。协议文件同时记录说话人标识、音频标识、攻击标识、情感标签、生成方法、生成模型与真伪标签，支持按情感、攻击族与来源语料做留一因素对照。

#### 评测维度与参评系统分工

评测围绕 6 个维度展开，包含情感在检测中的作用、跨域泛化、对情感攻击的鲁棒性、情感状态间差异、表演对照自发以及攻击家族间差异。主指标为等错误率 (EER) ，数值越低越好，并在 ASVspoof2019 上辅以最小串联检测代价。另以情感识别实验度量情感表达强度，附录给出协议文件与元数据，支持按情感标签、攻击类型、生成模型与来源语料做细粒度分析。自动情感识别显示 AffectDF 情感覆盖明显强于常规评测，且预测不集中于中性类，表明其具备实质情感变异。

参评系统覆盖常规端到端、自监督与大音频语言模型 3 类，包含 RawNet2 、 AASIST 、 XLSR-SLS 、 XLSR-Mamba 与 ProSDD ，以及 Qwen-2.5-Omni 、 Qwen-3.0-Omni 与 Voxtral 。大模型同时考察仅提示词推理与监督微调两种用法，微调时以真伪标记优化适配参数并以候选词对数几率求伪造概率，对照常规训练在情感与中性评测上的迁移表现。训练均遵循原方法配置，并对真伪样本采用相同预处理，避免引入标签相关的处理偏置。

论文提出三项研究问题，一是常规评测训练的系统能否抵御情感表达攻击，二是大规模情感训练能否提升跨常规与跨情感的泛化，三是性能如何随情感状态、攻击家族与表演对照自发条件变化。总体假设是情感韵律变异与合成器痕迹相互交织，检测器易记住特定域线索而非通用伪造表征，AffectDF 以平行对照与留一因素设计暴露这一短板。

### AffectDF 以表演加自发语音串联四类攻击的总体设计

设计动机源于新一代合成可联合建模说话人身份韵律与情感风格，生成高度自然的情感语音，而真实情感常为自发而非表演。ESD 表演语音受控平行，MSP-Podcast 自然语音多变，两者在声学与韵律上差异显著。AffectDF 同时纳入两者，覆盖 TTS VC EVC 与大模型情感转换，以支撑情感鲁棒性跨域泛化与情感变异分析。

下图为基准总览，覆盖数据集、模型家族与评测维度 3 部分，上部为表演与自发语音来源，中部标注约 260 小时 21 种攻击与 5 种情感规模，下部为 6 个评测维度。请沿顶部文字与灰色箭头看主流程，重点看双列粉紫色框如何汇合，理解数据风格如何约束全部评测。

[![原论文 Figure 1：Overview of AffectDF benchmark, including the proposed dataset, evaluated SDD models, and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c433554fcc62/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/c433554fcc62/figure-1.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 1（完整原页）。

*论文图 1：基准总览：数据集规模、模型家族与六维评测的衔接关系（原论文 Figure 1）。*

图中下半部分像素显示虚线框内标题为 Benchmark Evaluation Dimensions ，下方为两列共 6 个粉紫色圆角框，左侧为情感在检测中的作用、情感攻击鲁棒性、表演对照自发语音，右侧为跨域泛化、跨情感状态差异、跨攻击家族表现。顶部可见 Acted + Spontaneous Emotions 字样与向下灰色箭头，表明数据风格直接约束全部评测维度。

模型侧含端到端 RawNet2 与 AASIST ，自监督 XLSR-SLS 、 XLSR-Mamba 与 ProSDD ，大模型 Qwen-2.5-Omni 、 Qwen-3.0-Omni 与 Voxtral ，其中 Voxtral 另做监督微调。6 维评测分别对应情感作用、跨域泛化、情感攻击鲁棒性、情感状态差异、表演对照自发、攻击家族差异，后文逐项展开验证。

### 说话人与攻击互斥划分及情感对照协议

源语料方面，ESD 为棚内录制平行表演语料，10 位英语母语者各录制 350 句平行文本，覆盖中性高兴愤怒悲伤惊讶。MSP-Podcast 为播客自然语音，含多说话人多话题多录制条件与感知标注情感。两者还分属朗读对照自然、受控对照野外、平行对照非平行，论文将分析聚焦于表演对照自发的大类差异。

下表为 AffectDF 各划分内 5 种情感样本量，含真实与伪造两类，列出中性高兴愤怒悲伤惊讶与合计，可核对情感均衡性与总规模。请先看训练开发测试三行合计，再看各情感列是否均衡，为后文情感差异归因提供前提。

| Split | Neutral | Happy | Angry | Sad | Surprise | Total |
| --- | --- | --- | --- | --- | --- | --- |
| Train | 11800 | 18800 | 18800 | 18800 | 18799 | 86999 |
| Dev | 4663 | 4667 | 4681 | 4653 | 4666 | 23330 |
| Test | 34536 | 38541 | 34374 | 33865 | 34152 | 175468 |
| Total | 50999 | 62008 | 57855 | 57318 | 57617 | 285797 |

训练共 86,999 条，其中中性 11,800 条，其余 4 种情感各约 18,800 条，开发共 23,330 条，各情感约 4,660 条，测试共 175,468 条，各情感约 33,000 条至 38,000 条，总计 285,797 条。分布总体均衡，表明后文观察到的情感间性能差异并非样本量失衡所致，而与韵律攻击与架构交互相关。

下表为伪造对照真实比例，列出 AffectDF 与 ASVspoof2019 ASVspoof5 各划分伪造数真实数合计与比例，可核对与常规基准的兼容性。请对比 AffectDF 训练集 93:07 与常规 90:10 的接近程度，理解高伪造占比设计如何沿用常见评测设置。

| Dataset | Split | Spoof | Real | Total | Spoof:Real |
| --- | --- | --- | --- | --- | --- |
|  | Train | 80,999 | 6,000 | 86,999 | 93:07 |
| AffectDF | Dev | 20,330 | 3,000 | 23,330 | 87:13 |
|  | Test | 165,360 | 10,108 | 175,468 | 94:06 |
|  | Train | 22,800 | 2,580 | 25,380 | 90:10 |
| ASVspoof2019 | Dev | 22,296 | 2,548 | 24,844 | 90:10 |
|  | Test | 63,882 | 7,355 | 71,237 | 90:10 |
|  | Train | 163,560 | 18,797 | 182,357 | 90:10 |
| ASVspoof5 | Dev | 109,616 | 31,334 | 140,950 | 78:22 |
|  | Test | 542,086 | 138,688 | 680,774 | 80:20 |

AffectDF 训练伪造 80,999 条真实 6,000 条共 86,999 条，比例为 93:07 ，开发伪造 20,330 条真实 3,000 条，测试伪造 165,360 条真实 10,108 条。ASVspoof2019 各划分均为 90:10 ，ASVspoof5 开发与测试真实占比更高。AffectDF 延续常规高伪造占比设计，便于沿用常见评测设置并做对照分析。

### 常规训练在情感伪造下的跨域崩塌与情感差异

评测协议采用官方划分，训练分别在 ASVspoof2019 ASVspoof5 与 AffectDF 上进行，评测覆盖 ASVspoof2019 ASVspoof2021 ASVspoof5 EmoFake 英文分区与 AffectDF 。主指标为 EER ，单位为 % ，方向为越低越好，另在 ASVspoof2019 上报告 min t-DCF 。同一模型流程内对真实与伪造采用相同预处理，部分自监督训练使用 RawBoost 增强，划分保持说话人与攻击互斥。

#### 跨域崩塌的非对称表现

下表为跨域评测主结果，行为模型与训练数据组合，列为 5 个评测集上的 EER ，可重点看 ASVspoof2019 训练行在 AffectDF 列的崩塌幅度。再对比 ASVspoof5 训练与 AffectDF 训练行的迁移差异，注意同列最低值的归属变化，避免跨表混用指标。

| Model | Train Data | ASVspoof-2019 | ASVspoof-2021 | ASVspoof5 | EmoFake | AffectDF |
| --- | --- | --- | --- | --- | --- | --- |
| RawNet2 | ASVspoof2019 | 4.60 | 8.08 | 40.67 | 21.71 | 59.71 |
| AASIST | ASVspoof2019 | 0.83 | 8.15 | 35.53 | 13.64 | 56.40 |
| XLSR-SLS | ASVspoof2019 | 0.56 | 3.04 | 25.43 | 8.84 | 44.91 |
| XLSR-Mamba | ASVspoof2019 | 0.20 | 1.64 | 15.54 | 0.69 | 29.78 |
| ProSDD | ASVspoof2019 | 0.42 | 3.87 | 16.14 | 3.70 | 31.04 |
| RawNet2 | ASVspoof5 | 24.75 | 25.59 | 43.61 | 49.49 | 33.02 |
| AASIST | ASVspoof5 | 23.16 | 22.74 | 25.77 | 62.71 | 18.00 |
| XLSR-SLS | ASVspoof5 | 27.00 | 26.54 | 39.62 | 58.57 | 32.28 |
| XLSR-Mamba | ASVspoof5 | 13.65 | 13.67 | 7.27 | 20.77 | 35.27 |
| ProSDD | ASVspoof5 | 19.04 | 18.08 | 7.38 | 25.06 | 12.49 |
| RawNet2 | AffectDF | 43.02 | 47.25 | 44.65 | 6.59 | 23.17 |
| AASIST | AffectDF | 44.52 | 48.78 | 45.75 | 22.60 | 36.91 |
| XLSR-SLS | AffectDF | 64.83 | 60.56 | 56.54 | 18.41 | 36.20 |
| XLSR-Mamba | AffectDF | 46.47 | 53.09 | 47.67 | 28.39 | 41.60 |
| ProSDD | AffectDF | 58.15 | 56.43 | 63.16 | 22.08 | 48.14 |

ASVspoof2019 训练时，RawNet2 与 AASIST 在 AffectDF 上分别达 59.71% 与 56.40% ，接近随机，XLSR-SLS 为 44.91% ，其中 XLSR-Mamba 的 29.78% 低于同训练同评测条件下 ProSDD 的 31.04% ，为该条件下该列最低值。ASVspoof5 训练时，ProSDD 在 AffectDF 上为 12.49% ，优于同列 AASIST 的 18.00% ，而 RawNet2 等在 EmoFake 上高达 49.49% 至 62.71% 。AffectDF 训练时，RawNet2 在自身为 23.17% ，为该训练条件下该列最低，但常规集上恶化至 43.02% 以上，表明情感训练增益不一致且常以常规泛化为代价。

#### 情感强度的独立验证

下图为 emotion2vec-large 对 3 个基准的情感分布预测，横轴为预测情感，纵轴为数据集占比，粉色为 AffectDF ，紫色与蓝色为两个常规基准。请对比三者在中性柱上的高度差异，再看高兴悲伤愤怒惊讶柱上 AffectDF 是否明显更高，以判断情感覆盖强度。

[![原论文 Figure 2：Normalized emotion distribution from Emotion2Vec+-large predictions across AffectDF and…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/20a4d86b5829/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/20a4d86b5829/figure-2.png)

> **图片来源：** 原论文 PDF 第 22 页 Figure 2（出版显示裁切）。

*论文图 2：情感分布预测：AffectDF 与常规基准的中性集中度对比（原论文 Figure 2）。*

像素显示粉色 AffectDF 在中性高兴悲伤等多柱上均有可观高度，分布分散，而紫色 ASVspoof2019 与蓝色 ASVspoof5 在中性柱上占据主导，高兴悲伤之外其余情感柱均很低。两者高度集中于中性，AffectDF 情感覆盖显著更强，支撑其作为情感表达基准的定位，但需注意该模型见过 ESD 与 MSP-Podcast ，结果为近似估计而非真实标签。

### 大模型提示推理的局限与微调后的不稳定增益

#### 大模型检测的不稳定

下表为大模型检测结果，含仅提示推理与 Voxtral 在不同数据上微调后的 EER ，单位为 % ，越低越好，列覆盖常规与情感评测集。请先看仅提示推理三行是否接近随机，再看 Voxtral 微调后域内与域外的分化，判断提示与微调的稳定性。

| Model | Train Data | ASVspoof2019 | ASVspoof5 | EmoFake | AffectDF |
| --- | --- | --- | --- | --- | --- |
| Qwen-2.5-Omni | Inference-only | 29.54 | 46.23 | 25.15 | 45.29 |
| Qwen-3.0-Omni | Inference-only | 42.42 | 27.91 | 34.18 | 39.81 |
| Voxtral | Inference-only | 46.06 | 50.62 | 51.76 | 54.20 |
| Voxtral | ASVspoof2019 | 3.05 | 20.67 | 8.73 | 26.15 |
| Voxtral | AffectDF | 19.52 | 56.54 | 28.96 | 26.09 |

仅提示推理时，Qwen-2.5-Omni 在 ASVspoof2019 上为 29.54% ，在 AffectDF 上恶化至 45.29% ，Qwen-3.0-Omni 在 ASVspoof5 上为 27.91% 但在 ASVspoof2019 上达 42.42% ，Voxtral 在四列上为 46.06% 至 54.20% 均接近随机。Voxtral 在 ASVspoof2019 上微调后域内降至 3.05% ，但在 AffectDF 上仍为 26.15% ，在 AffectDF 上微调后自身为 26.09% ，在 ASVspoof5 上恶化至 56.54% ，表明仅靠提示无法获得稳健表征，微调增益随评测集剧烈波动。

#### 混淆矩阵的情感证据

下图为 AffectDF 真实情感与 emotion2vec 预测的混淆矩阵，行为真实情感，列为预测情感，右侧色条为行内占比，颜色越亮占比越高。请先看中性与悲伤对角格亮度，再看高兴愤怒惊讶行的分散情况，判断情感变异是否真实存在。

[![原论文 Figure 3：Emotion confusion matrix for AffectDF using Emotion2Vec+-large predictions.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fb267eed037d/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/fb267eed037d/figure-3.png)

> **图片来源：** 原论文 PDF 第 22 页 Figure 3（出版显示裁切）。

*论文图 3：情感混淆矩阵：真实标签与自动预测的对角与误分分布（原论文 Figure 3）。*

像素显示中性行中性列为 41.0% ，悲伤行悲伤列为 39.5% ，为两条相对最亮对角格，高兴行高兴列为 29.5% ，愤怒与惊讶对角分别为 21.6% 与 18.7% 。各行均分散至多个预测情感而非集中于中性，如高兴行被判为悲伤达 23.6% ，表明合成语音保留可感知的情感变异但自动识别与原始标签并不完全一致，支持情感变异真实存在。

### 情感 TTS 迁移与低层线索对照揭示的诊断信息

#### 低层捷径的排除

下表为低层线索对照结果，训练数据为 AffectDF 训练集，测试分别为 AffectDF 测试集与 ASVspoof2019 评测集，指标为 EER ，越低越好。特征为 8 维信号通道统计量，请对比两列数值差异，判断简单能量频谱线索是否足以区分 AffectDF 真伪。

| Train Data | Test Data | EER |
| --- | --- | --- |
| AffectDF train | AffectDF test | 53.16 |
| AffectDF train | ASVspoof2019 eval | 33.24 |

逻辑回归在 AffectDF 测试上为 53.16% ，接近随机，在 ASVspoof2019 上为 33.24% ，表明所选低层信号通道特征不足以分开 AffectDF 真伪，而在常规集上仍具一定可分性。分析仅覆盖有限低层线索，但结果提示 AffectDF 更需通用伪造表征，而非简单能量频谱捷径。

#### 迁移增益的架构依赖

EmoSpoof-TTS 单攻击测试显示一致趋势，常规训练时 RawNet2 总体为 43.04% ，AASIST 为 31.06% ，ProSDD 为 9.54% ，AffectDF 训练后 RawNet2 总体降至 0.44% ，AASIST 为 4.83% ，XLSR 系列约 3.30% 至 5.46% ，表明情感 TTS 迁移有效但具架构依赖。配对攻击中 A13 对照 A14 等表演与自发差距随模型与生成器变化，无一致最难风格，情感训练并未带来风格不变性。

公平性方面需注意，论文未报告多次运行方差与置信区间，大模型仅做 3 次推理取样，全文无人工听测 MOS 与 ABX ，仅用 EER 与 min t-DCF 及 emotion2vec 神经代理估计情感强度。未胜出项明确，如 AffectDF 训练的 XLSR-Mamba 在自身达 41.60% ，远差于 RawNet2 的 23.17% ，ProSDD 在常规训练下亦非全列最优，单点排序需谨慎解读。

### 假设边界复现核对与选型建议

说话人多样性仍受限制，AffectDF 训练集仅含 4 位说话人，开发集含 2 位，测试集含 8 位，其中表演与自发各 4 位且身份互斥。限制部分源于 ESD 英语说话人较少，又需保持表演与自发条件在训练与测试间分离。测试虽引入更多声音转换与情感转换攻击以及自发语音，但仍未覆盖全部口音、信道与压缩条件，结论向野外迁移时需谨慎。

大模型研究仅微调 Voxtral 单一模型，未覆盖更广模型族与多提示词敏感性分析，也未做多提示词校准与攻击感知提示词的系统比较。附录虽给出推理与微调细节，但情感感知提示词、攻击感知提示词与阈值策略仍有待探索，未来可在保持推理格式不变的前提下比较不同适配秩数与调度策略对跨数据集稳定性的影响。

#### 风格混杂与低层线索检验

ESD 与 MSP-Podcast 的差异不止于表演对照自发，前者为棚内录制的平行语句，覆盖 350 句平行文本与 10 位英语说话人，后者为播客采集的自然对话，话题、录制条件、说话人群与并行程度均不同。两者还分属朗读对照自然口语、受控对照野外录制、平行对照非平行文本，附录强调分析聚焦广义表演对照自发，而非剥离全部语料因素。

时长统计亦显示表演攻击每类约 6,000 条，平均约 2.78 s 至 3.33 s ，自发攻击每类约 4,107 条至 4,108 条，平均约 5.72 s 至 6.98 s 。因此表演对照自发结果反映的是风格整体差异，而非单一情感维度的纯效应。常规端到端与自监督系统按各自配置补齐或截断至约 4 s ，大模型则按各自音频编码流程处理，时长差异本身已在预处理中统一截断或补齐。

为排除低层通道捷径，论文以 8 个低层信号与信道特征训练对数回归，包含均方根均值与标准差、峰值幅度、削波比例、直流偏置、过零率、频谱滚降与高频能量比。在 AffectDF 训练并测试时等错误率达 53.16% ，同一模型在 ASVspoof2019 评测集上为 33.24% ，表明所选低层特征不足以分离 AffectDF 真伪，需要更具泛化性的伪造表征。该检验仅覆盖有限特征集合，不能穷举全部通道线索，但已说明 AffectDF 难以靠简单能量或频谱偏置取巧区分。

情感强度另以 emotion2vec 大模型做自动估计，该模型输出 7 类情感加未知类，与 AffectDF 的 5 类划分并不完全对应。因尺寸差异显著，论文以百分比而非原始计数报告归一化分布，混淆矩阵亦显示预测分散于多个情感类而非集中于中性类。由于该模型经情感工具箱微调时已见过 MSP-Podcast 与 ESD ，结果应视为表达强度近似而非真值标签。代价侧仅在 ASVspoof2019 上报告最小串联检测代价，因其需要官方说话人验证分数，趋势与等错误率一致，泛化差者取值接近 1 。

#### 复现配置与合规使用

复现需遵循附录预处理与训练配置，常规端到端与自监督系统多按 16 kHz 单声道补齐至约 4 s ，部分用 64,600 点或 64,000 点截断，另有 66,800 点约 4.2 s 的设置，自监督训练辅以波形增强。训练上端到端多为 50 轮、批量大小 32 并加权交叉熵，以开发集损失最低者为准，自监督侧批量更小、轮数更少并有按最终轮或验证损失选取等不同策略，投影层与分类器采用不同步长。

Voxtral 按 24 kHz 单声道输入，大模型推理限制生成词元数并多次运行取分，微调采用秩为 16 的低秩适配，训练 3 轮并以候选词负对数似然经归一化求伪造概率。适配时冻结基座模型只优化适配参数，损失仅对回答词元 0 或 1 计算，提示词与音频上下文均被遮蔽，推理时对 0 与 1 分别求负对数似然再经双类归一化，以归属 1 的概率作伪造分数。算力上常规模型每配置约需 1 张 A100 ，大模型推理需 H100 系列，合成每模型需 1 张至 2 张 A100 。

数据以 CC BY-NC 4.0 许可发布，仅限研究与非商业使用，发布内容包含生成音频与协议文件，并受原始语料与生成模型条款约束。论文使用公开语料与模型合成情感语音，不额外发布说话人信息，不合成有害或敏感内容，分析仅服务于鲁棒检测与安全评测，不得用于仿冒、欺骗或生物特征欺骗等有害用途。

选型上常规中性部署不应直接以情感数据替代训练，否则在常规评测上可能大幅退化，情感场景则需同时考核跨攻击、跨情感与跨风格。建议结合自身攻击家族与风格分布做留一验证与阈值校准，不以单点等错误率断言全能最优，而应关注在表演与自发、语音合成与声音转换之间是否稳定，并权衡误报与漏报代价后再确定工作点。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：16 kHz 单声道为主，常规与自监督系统按 64,600 采样点约 4 s 或 66,800 采样点约 4.2 s 补齐裁剪，Voxtral 类按 24 kHz 单声道输入，原文未披露码率与前瞻延迟及 RTF
- **训练与评测数据**：AffectDF 约 260 小时共 285,797 条，覆盖中性高兴愤怒悲伤惊讶 5 种情感，基于 ESD 表演语音与 MSP-Podcast 自然语音，划分训练 86,999 条开发 23,330 条测试 175,468 条，对照评测使用 ASVspoof2019 ASVspoof2021 ASVspoof5 EmoFake 英文分区与 EmoSpoof-TTS 测试分区
- **算力与训练耗时**：共享集群 NVIDIA A100 H100 与 H100-NVL 各至多 8 卡，常规与自监督模型每训练配置用 1 张 A100，Voxtral 推理每数据集用 1 张 H100，Qwen 系列每评测用约 2 张至 3 张 H100-NVL，语音生成每模型用 1 张至 2 张 A100
- **核心超参数与配置**：RawNet2 与 AASIST 训练 50 轮批 32 学习率 1 × 10-4，XLSR-SLS 至多 50 轮批 5 学习率 1 × 10-6，XLSR-Mamba 训练 7 轮批 20 学习率 1 × 10-6，ProSDD 第二阶段 50 轮批 64 多组学习率，Voxtral 微调用 LoRA 秩 16 系数 32 丢弃率 0.05 训练 3 轮学习率 1 × 10-5
- **推理速度与部署开销**：原文未披露 RTF 延迟吞吐与显存开销，仅给出补齐裁剪时长与推理用卡类型，无法据此得出部署成本结论
- **开源产物与协议状态**：原文称 AffectDF 数据与协议文件已公开并给出站点，生成与检测所用第三方模型与代码链接见原文附录，数据集采用 CC BY-NC 4.0 仅限研究与非商业用途
- **附录与补充材料要点**：附录给出 21 种攻击实现与提示词，基线训练与 LoRA 微调细节，EmoSpoof-TTS 补充评测，ASVspoof2019 上 min t-DCF，低层线索对照，ESD 与 MSP 语料差异，emotion2vec 情感强度分析，算力说明，许可与生成式工具声明

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.8/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 6.8/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：数据集与基准
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.1806`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.1806/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.1806.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.1806`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：以ESD表演式与MSP-Podcast自发式为基数据覆盖5种情感，用21种A01-A21攻击实现约260小时与285797样本规模且说话人与攻击系统互不重叠。

- 核心优势：同组检测器在ASVspoof2019、ASVspoof5、EmoFake与AffectDF上交叉评测并以8维低层逻辑回归53.16%证伪简单通道捷径，基线代表性强。

- 主要短板：表演式每攻击6000样本平均2.78-3.33秒与自发式约4107样本平均5.72-6.98秒时长不对等，且emotion2vec评估含EmoBox重叠及多EER超50%未讨论校准。

- 主要短板：数据集声称CC BY-NC 4.0发布但未找到精确可验证页面，原文未提及作者代码仓库与模型权重，仅第三方链接可达。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
