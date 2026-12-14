---
title: "SenSE: Semantic-Aware High-Fidelity Universal Speech Enhancement"
date: 2026-12-14
draft: false
description: "针对严重失真下生成增强易出现内容幻觉的问题，SenSE 以两阶段语义净化加流匹配生成实现高保真恢复，在语义相似度与说话人相似度上取得优势，其代价是更大的模型规模与多步采样开销。"
tags: ["自回归模型", "流匹配", "语音", "语音增强"]
categories: ["icme-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "SenSE：用语言模型净化语义再引导流匹配的通用语音增强"
paper_digest_original_title: "SenSE: Semantic-Aware High-Fidelity Universal Speech Enhancement"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791941"
paper_digest_workbench_source_sha256: "94efd5d96d07cc9b6717d3a77c70fabcf48269db03dc14f9622ebf0f32996055"
paper_digest_workbench_record_url: "https://ieeexplore.ieee.org/document/11791941"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2509.24708v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音增强"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对严重失真下生成增强易出现内容幻觉的问题，SenSE 以两阶段语义净化加流匹配生成实现高保真恢复，在语义相似度与说话人相似度上取得优势，其代价是更大的模型规模与多步采样开销。"
paper_digest_reader_sections: [{"heading":"严重失真下生成增强为何出现语义漂移","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段语义引导全景：先净化语义再生成声学","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"双路掩码条件训练：迫使模型使用语义而非走捷径","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据模拟、三档配置与参数冻结边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"开销与参考语音效果：小模型低实时率下的取舍","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融曲线诊断：语义引导与退化掩码各自贡献何在","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界与复现前提：假设、未验证条件与开源现状","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Xingchen Li"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Hanke Xie"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Ziqian Wang"},{"affiliations":["Huawei Technologies Co., Ltd., China"],"name":"Zihan Zhang"},{"affiliations":["Huawei Technologies Co., Ltd., China"],"name":"Longshuai Xiao"},{"affiliations":["Nanjing University, China"],"name":"Shuai Wang"},{"affiliations":["Audio, Speech and Language Processing Group"],"name":"Lei Xie"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"67449d449882c31586a3d2e75476156b4d613694f92fc16a191815846f9d9b52","url":"/audio-research-portal/client/papers/2026-12-14/conference-01efe058a46bc82173687424/citation.bib"},"citation.json":{"sha256":"54b5ab98db5ec0174a374c1c2d933db6042e94438154b86c922f88d0ff937b9d","url":"/audio-research-portal/client/papers/2026-12-14/conference-01efe058a46bc82173687424/citation.json"},"citation.ris":{"sha256":"789af3dad96bc29833021d9dd444c9ab1a2d84c4f7c5c7a750ee141964685008","url":"/audio-research-portal/client/papers/2026-12-14/conference-01efe058a46bc82173687424/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"4980fd0ab7eacc33af532c3d7835e877f50a67d067304400aebcc4fdc3bfda6a","url":"/audio-research-portal/client/papers/2026-12-14/conference-01efe058a46bc82173687424/rethink-context.json"}}
paper_digest_paper_id: "conference:icme:2026:conference-paper-id:icme2026-11791941"
paper_digest_source_kind: conference
paper_digest_conference_id: "icme-2026"
paper_digest_conference_name: "icme-2026"
paper_digest_doi: "10.1109/icme66108.2026.11791941"
paper_digest_conference_doi: "10.1109/icme66108.2026.11791941"
paper_digest_conference_record_url: "https://ieeexplore.ieee.org/document/11791941"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2509.24708v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5cb3a6fc01d5acbe1484150f809fe70f6c778c108b68a9aedeb22a89cfdead20"
paper_digest_api_reader_plan_sha256: "74067c0a61f029fc17abef83bbb1b0a3da5a24a3b1b1d33f00ad5b0daf560a36"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "b7188562457c2657237f95bdf5aee4f5736cf8fe968d1eec2248fe5a94124c39"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "e36444ac43bad611d53574e8d8679053f5b5d9abd296a93dab4d303b6cd01b86"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "26c5413897c0e67f93579cba47bd4c18cd50346261f14702d358c5a719720055"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7e5a959dd3512dc7df7b3ff1cdfd31805286fe29a362f0000804363bcb2c11be"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_scoring_rubric_version: "type-aware"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-enhancement","label":"语音增强"}]
paper_digest_primary_method: "流匹配"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "397c6bea7782b6221a82e4ca8c4143f6d715f8069ef67157a7295d427f0c2c4d"
paper_digest_publication_view_derivation_sha256: "63cf5a8c1311c7f2947178ba11ed4716496532facad1ff35a152d616ecd82b13"
paper_digest_publication_view_article_sha256: "0c59c32f3e0ff681382226787d71626891461fc65cdae5b7010f473a1ec29bcb"
---

# 📄 SenSE：用语言模型净化语义再引导流匹配的通用语音增强

> 英文题目：*SenSE: Semantic-Aware High-Fidelity Universal Speech Enhancement*

> 会议身份：`conference:icme:2026:conference-paper-id:icme2026-11791941`
> DOI：`10.1109/icme66108.2026.11791941`
> Track：ICME 2026
> 会议来源：[官方记录](https://ieeexplore.ieee.org/document/11791941) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2509.24708v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 6.8/10 | 实验充分 7.0/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 6.0/10 | 可复现 7.2/10 | 工程/实践 6.2/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Xingchen Li：Audio, Speech and Language Processing Group
- Hanke Xie：Audio, Speech and Language Processing Group
- Ziqian Wang：Audio, Speech and Language Processing Group
- Zihan Zhang：Huawei Technologies Co., Ltd., China
- Longshuai Xiao：Huawei Technologies Co., Ltd., China
- Shuai Wang：Nanjing University, China
- Lei Xie：Audio, Speech and Language Processing Group

## 📌 核心摘要

**问题与瓶颈：** 通用语音增强指用单一模型将受背景噪声、混响、削波与带限等多种退化影响的语音恢复为干净语音，输入为退化波形或梅尔谱，输出为高保真干净波形。判别式映射在重度退化下易引入额外失真与伪影，损害感知质量。生成式方法通过建模干净语音分布能生成更自然语音，但根本困难是退化语音中语音成分与干扰难以区分，导致生成输出与真值内容错配，表现为语义相似度与说话人相似度下降与幻觉。离散标记路线受量化信息损失与细粒度声学标记难预测限制，扩散或流匹配路线映射更直接，但在重度失真下仍存在成分混淆。

**核心思路与方法架构：** 与最接近的流匹配增强基线相比，SenSE 保留退化到干净的流匹配映射，实质增量是增加显式语义先验建模与双路径掩码条件训练，并可选利用同说话人参考语音。沿一条退化语音样本看，音频编码器将其转为连续语音嵌入，语义感知语音语言模型以随机初始化的 LLaMA 为骨干按下一标记预测生成对应干净语音的净化语义标记，其中 S3 Tokenizer 是在 SenseVoice 语音识别模型编码器中加入向量量化或有限标量量化的监督语义分词器，用于把语言相关语义编码为离散标记。第二阶段以高斯噪声与流步骤插值构造中间状态为输入，将掩码干净梅尔谱、掩码退化梅尔谱与经 ConvNeXt V2 对齐的语义线索拼接为条件，用 DiT 块预测速度场，经欧拉常微分方程求解器生成增强梅尔谱，再由预训练声码器合成波形。基础版用 Whisper-large-v3 编码器与 BigVGAN 声码器，SASLM 训练前 550K 步冻结编码器只更新语言模型，之后冻结语言模型只微调编码器，推理默认关闭采样并用 8 次函数评估。

**关键实验与核心代价：** 在 DNS Challenge GSR 测试集上，SenSEbase 的 dWER 为 6.70%，低于 AnyEnhance 的 12.25%。在同一测试集上，SenSEbase 的 SpeechBERTScore 为 0.922，高于 AnyEnhance 的 0.896。在同一测试集上，SenSEbase 的 DNSMOS 为 3.388，略低于 AnyEnhance 的 3.396。在 VCTK GSR 测试集上，SenSE 未用参考语音时 SIM-o 为 0.824，引入同说话人不同话语作参考后 SIM-o 为 0.873，高于未用参考设置。在 10 秒音频实时率上，SenSEtiny 的 RTF 为 0.049，低于 AnyEnhance 的 1.300。在同一比较中，SenSEtiny 的参数量为 248.5M，少于 AnyEnhance 的 366.2M。消融趋势显示去掉语义引导后 DNSMOS、SpeechBERTScore 与 SIM-o 均下降，去掉退化掩码后训练早期占优但后期被反超，感知质量仅用 DNSMOS OVAL 分与 NISQA 代理指标报告，未提供人工 MOS 听测。

**适用边界与深读导览：** 结论成立依赖 S3 监督语义标记质量、表 1 模拟退化分布、同说话人参考需额外干净话语以及输出重采样到 16 kHz 后评测，未覆盖真实采集长时混响与极低信噪比叠加失效，也未验证无参考且无语义先验时的部署下限，仓库同址提供演示可对照试听但输入未验证听感。值得深读核查的是净化语义标记误差如何传导到速度场估计，以及退化掩码比例如何在声学依赖与语义利用之间取得平衡。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/ASLP-lab/SenSE> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档；许可证：MIT

- 演示资源：<https://github.com/ASLP-lab/SenSE> — 链接可访问（HTTP 200）；许可证：MIT

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 严重失真下生成增强为何出现语义漂移

通用语音增强要求单个模型同时处理噪声、混响、削波与带限等多种退化，而传统单失真模型难以覆盖这种复合条件。判别式映射在轻度退化下稳定，可是一旦信噪比很低或频带严重缺失，映射会引入额外失真与人工痕迹，听感质量反而下降。生成式方法转而学习干净语音分布，再以退化输入为条件生成对应干净信号，因此自然度更高。

这类方法的核心矛盾在于保真度。语音增强不同于开放式语音合成，它必须忠实还原输入中的原有内容与说话人特征。当退化语音中的语音成分难以分辨时，模型容易混淆语音与干扰，把噪声纹理当作基音或把混响尾音当作新的音节，从而产生幻觉内容。这种偏差会同时拉低语义相似度与说话人相似度。

#### 既有路线为何仍会混淆语音成分

已有离散令牌路线试图用语言模型或掩码生成模型先预测声学令牌，但离散表示本身会丢失细粒度信息，而细粒度声学令牌又很难准确预测。扩散或流匹配路线直接建立退化分布到干净分布的映射，整体保真度更高，可是在重度失真下依然存在语音成分混淆。换言之，声学线索越不可靠，模型越需要外部语义先验来锚定内容。

#### 语义先验与声学线索如何分工

SenSE 的切入点是显式建模语义。它不让语言模型直接生成完整语音，而是让语言模型从完整退化语音中恢复出纯净语义令牌，再把这些令牌作为附加条件注入流匹配增强。这样声学分支保留输入的频谱包络，语义分支负责纠正内容走向。语义感知语音语言模型以随机初始化的 LLaMA 为骨干，配合音频编码器抽取连续语音嵌入，并以 S3 分词器提供的离散语义令牌作为训练目标，推理时以前缀方式逐个预测纯净令牌。

训练时输入序列组织为起始符、语音嵌入、转换符、语义令牌与结束符，模型按下一令牌预测目标学习干净语义分布。S3 分词器源自语音合成与识别管线，在监督训练下把语义信息压缩为离散令牌，因此可作为跨失真条件的稳定中间表示。推理时仅提供起始符、语音嵌入与转换符构成的前缀，模型逐个生成对应干净语音的语义令牌，关闭采样以保证输出稳定。若提供参考语音，则经同一分词器转为参考令牌，与净化令牌拼接后共同进入第二阶段。

双路掩码条件训练让这种分工真正落地。训练时以干净梅尔频谱、退化梅尔频谱与语义令牌三元组构造语音填充任务，干净与退化通道的遮掩比例分别在 70% 至 100% 与 50% 至 100% 范围内随机采样。语义通道经填充令牌补齐至频谱长度后由 ConvNeXt V2 模块对齐，再与两路声学特征沿特征维拼接作为条件，模型学习预测被遮掩区的速度场。

流匹配输入构造为 \((1-t)x0+tx1\)，其中 \(x0\) 为高斯噪声，\(x1\) 为干净频谱，\(t\) 在 0 至 1 区间均匀采样，训练目标为未遮掩权重下的速度差。退化遮掩迫使模型在声学缺失处依赖语义，避免只依赖退化语音走近路。推理时则由噪声出发经欧拉常微分求解器生成增强梅尔频谱，再经声码器还原波形，可选同一说话人参考语音用于补偿音色损失。

### 两阶段语义引导全景：先净化语义再生成声学

#### 输入输出与两阶段分工

SenSE 的输入是退化波形，输出是增强波形。第一阶段为语义感知语音语言模型，负责把退化语音对应的连续嵌入映射为干净语音对应的离散语义令牌。第二阶段为语义引导的流匹配增强，负责在退化梅尔谱、语义令牌与可选参考语音的共同条件下生成干净梅尔谱，最后由预训练声码器转为波形。

下段导读原图有助于一次看清两阶段的数据走向。左侧为语言模型如何组织序列与令牌类型，右侧为流匹配如何对齐参考与退化通道并完成声码。请对照图例中语音嵌入、参考令牌、干净令牌与填充令牌的颜色区分理解。

[![原论文 Figure 1：An overview of the two-stage architecture in SenSE with explicit semantic modeling.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/09d6e8d76c35/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/09d6e8d76c35/figure-1.png)

> **图片来源：** 原论文 PDF 第 2 页 Figure 1（出版显示裁切）。

*论文图 1：两阶段架构总览：左侧语义感知语言模型净化语义令牌，右侧流匹配模块融合退化频谱与语义线索生成增强语音（原论文 Figure 1）。*

原图左侧显示退化语音先经音频编码器得到连续嵌入，再与起始符、转换符与结束符组织成前缀序列。语言模型在该前缀后自回归生成干净令牌，顶部灰色忽略令牌表示训练时不计入损失的位置。可选参考语音则经 S3 分词器转为参考令牌，不进入第一阶段的生成，只在第二阶段参与对齐。右侧显示参考梅尔谱尾部补空、退化梅尔谱首部补空，令牌列表同样补填充令牌，三者对齐拼接后与噪声一起进入变换器模块。

#### 1 秒样本的张量流向

以 1 秒退化语音为例，它先被音频编码器转为长度为 \(n\) 的连续嵌入序列 \(e_{1...n}\)，其中 \(n\) 为该秒对应的帧数，原文未披露具体帧率与特征维度。语言模型以起始符加该嵌入序列加转换符为前缀，逐个预测干净语义令牌 \(s_{1...n}\)，每个 \(s_{k}\) 为离散类别变量。第二阶段把干净梅尔谱 \(x_{1}\)、退化梅尔谱 \(y\) 与语义序列 \(z\) 都视为 \(F \times T\) 或对齐后的特征，其中 \(F\) 为梅尔通道数而 \(T\) 为该秒对应的谱帧数，具体数值原文未披露。语义令牌经填充后由 ConvNeXt v2 模块隐式对齐到谱帧率，再与两路梅尔谱沿特征维拼接，未披露的对齐后维度如实保留未知。

训练时间的前向构造与反向采样要严格区分。前向训练把高斯噪声 \(x_{0}\) 与干净谱 \(x_{1}\) 按流步骤 \(t\) 插值为 \((1-t)x_{0}+tx_{1}\)，模型学习预测速度场。反向推理则从噪声出发，用欧拉常微分方程求解器迭代估计速度场并积分得到增强梅尔谱。检索与融合也不同，检索指为每个测试样本挑选同一说话人的另一条 utterance 作为参考，融合指把参考通道、退化通道与语义通道拼接后输入模型。

### 双路掩码条件训练：迫使模型使用语义而非走捷径

#### 为何要对退化语音再做掩码

若同时给出完整退化语音与语义令牌，模型会偷懒。因为退化语音提供直接声学线索，拟合更容易，模型会过度依赖它而忽略从语义令牌到干净语音的困难映射。SenSE 因此引入退化掩码，对退化语音做随机时间掩码，遮住一部分帧，迫使被遮住区域只能依靠语义令牌重建。另一路是对干净语音的掩码，构成语音补全任务，目标是重建干净谱的被掩码区域。

下段导读训练示意图有助于理解 3 路条件如何进入速度预测。图中下方为含噪插值输入与两路被掩码语音，上方为预测流与训练目标，请注意时间步采样与拼接符号的位置关系。

[![原论文 Figure 2：Illustration of the proposed dual-path masked conditional training strategy.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/adc7c936e2ae/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/adc7c936e2ae/figure-2.png)

*论文图 2：双路掩码条件训练示意：掩码干净语音与掩码退化语音并行作为声学条件，语义令牌补齐后参与速度场预测（原论文 Figure 2）。*

原图下方自上而下分别为含噪语音 \((1-t)x_{0}+tx_{1}\)、被掩码干净语音 \(m_{1}x_{1}\) 与被掩码退化语音 \(m_{2}y\)，其中 \(m_{1}\) 与 \(m_{2}\) 为二值时间掩码变量，取值为 0 或 1。语义侧为干净语义令牌加填充令牌，经 ConvNeXt v2 模块编码后与上述声学条件拼接。时间步 \(t\) 服从区间 \([0,1]\) 上的均匀分布变量，中部变换器模块输出经调制与线性层得到预测流，顶部目标为 \((1-m_{1})(x_{1}-x_{0})\)，仅在干净侧未被掩码补集上计算均方误差。

#### 术语作用与梯度去向

公式直觉上可以这样理解，模型输入是当前插值点的位置，条件是两路残缺声学加完整语义，输出是该点应前往干净目标的速度方向。损失为预测速度与真实速度之差的平方，梯度经由顶部目标回传，经线性层与变换器模块同时更新声学与语义条件的利用方式。干净掩码比率在 70% 至 100% 之间随机采样，退化掩码比率在 50% 至 100% 之间随机采样，掩码越重，模型越必须依赖语义。推理时若无参考语音，则参考通道长度 \(T_{2}\) 置零，不再为退化语音做前部补空，语义序列由参考令牌加净化令牌拼接后再补填充令牌。

### 数据模拟、三档配置与参数冻结边界

#### 失真模拟与模型档位

训练用配对数据均为人工模拟，目的是覆盖通用增强的多种退化。下表列出四类失真族及其出现概率与超参数范围，同一条干净语音可叠加多种失真。理解该表是判断后续泛化结论公平性的前提，因为测试集同样包含人工混合的难例与通用恢复集。

下表为原文训练模拟的失真构造，列数与原表一致，概率与超参数原样保留。

| Family | Probability | Hyperparameters |
| --- | --- | --- |
| Noise | 0.9 | SNR ∈[−10, 10] |
| Reverberation | 0.5 | - |
| Clipping | 0.25 | Clipping threshold ∈[0.05, 0.90] |
| Bandwidth Limitation | 0.5 | Bandwidth ∈{2, 4, 8, 16, 22.05}kHz |

上表显示噪声出现概率为 0.9 且信噪比在 -10 至 10 之间取值，混响概率为 0.5，削波概率为 0.25 且阈值在 0.05 至 0.90 之间取值，带限概率为 0.5 且带宽取自 2、4、8、16、22.05 kHz 集合。这种高频次叠加意味着模型在训练中经常看到复合退化，而非单一干净加噪。

#### 三档模型与冻结训练

下表为三档模型的编码器与模块规模，SASLM 与变换器模块栏分别给出隐藏维度、层数与注意力头数。基础模型用于探索性能上限，小型模型用于消融，微型模型用于验证低开销下的表现，其中微型模型采用仅编码器语言模型以支持单遍推理。

下表为原文三档配置，行列与原表一致，未披露的张量维度不再展开。

| Model | Audio Encoder | SASLM | DiT Blocks | Vocoder |
| --- | --- | --- | --- | --- |
| SenSEbase | Whisper-large-v3 | 1536,20,16 | 1024,22,16 | BigVGAN |
| SenSEsmall | conformer | 1024,6,16 | 768,18,12 | BigVGAN |
| SenSEtiny | Whisper-small | 256,16,4 | 768,12,8 | Vocos |

上表显示 SenSEbase 采用 Whisper-large-v3 作为音频编码器，语言模型规模为 1536、20、16，变换器模块为 1024、22、16，声码器为 BigVGAN。SenSEtiny 采用 Whisper-small，语言模型为 256、16、4，变换器模块为 768、12、8，声码器为 Vocos。基础与微型模型的语言模型训练批量为 76,800 个音频帧并持续 1.15M 步，前 550K 步冻结音频编码器只优化语言模型，之后冻结语言模型只微调音频编码器。流匹配阶段批量为 153,600 个音频帧并训练 350K 步，小型模型两阶段均在 8 张 NVIDIA RTX 4090 上以 147,200 个音频帧批量训练 300K 步，优化器均为 AdamW 且峰值学习率为 \(7.5\times10^{-5}\)。

### 开销与参考语音效果：小模型低实时率下的取舍

#### 评测协议与公平性前提

评测覆盖去噪与通用恢复，去噪用 DNS 挑战赛无混响测试集，难例集将该测试集按信噪比在 -5 至 0 dB 之间随机重混，通用恢复集分别在 DNS 与 VCTK 上人工叠加噪声与混响，其中 VCTK 通用恢复集含 167 个样本。指标方向为 DNSMOS 与 NISQA 越高越好，SpeechBERTScore 越高越好，dWER 越低越好，说话人相似度越高越好。所有增强输出重采样至 16 kHz，SenSE 与采样型基线对 5 个随机种子取平均，语言模型推理关闭采样以稳定输出。

下表比较参数量与实时率，实时率按 10 秒音频的推理耗时计算，数值越小表示越快。

| Model | #Param | RTF |
| --- | --- | --- |
| TF-GridNet | 8.0M | 0.071 |
| PGUSE | 5.1M | 0.064 |
| GenSE | 1092.9M | 2.031 |
| LLaSE-G1 | 1895.6M | 0.049 |
| FlowSE | 350.1M | 0.201 |
| AnyEnhance | 366.2M | 1.300 |
| SenSEtiny | 248.5M | 0.049 |
| SenSEbase | 1571.3M | 1.122 |

上表显示 TF-GridNet 参数量为 8.0M 且实时率为 0.071，PGUSE 为 5.1M 且实时率为 0.064，GenSE 为 1,092.9M 且实时率为 2.031，LLaSE-G1 为 1,895.6M 且实时率为 0.049，FlowSE 为 350.1M 且实时率为 0.201，AnyEnhance 为 366.2M 且实时率为 1.300，SenSEtiny 为 248.5M 且实时率为 0.049，SenSEbase 为 1,571.3M 且实时率为 1.122。由此可见 SenSEtiny 在生成式模型中参数量与实时率均处于低位，而 SenSEbase 以更大规模换取性能上限。

#### 参考语音带来何种增益

参考语音指同一说话人的另一条 utterance，在推理时提供音色线索。下表在 VCTK 通用恢复集上对比无参考与有参考的 SenSE，重点观察说话人相似度与其他指标是否同步变化。

下表为参考语音效果，指标箭头方向与原表一致，数值保留原精度。

| Model | DNSMOS↑ | NISQA↑ | BERTScore↑ Speech- | dWER(%)↓ | SIM-o↑ |
| --- | --- | --- | --- | --- | --- |
| SenSE | 3.109 | 4.726 | 0.943 | 1.79 | 0.824 |
| SenSE(w/ reference) | 3.108 | 4.728 | 0.947 | 1.84 | 0.873 |

上表显示无参考时 DNSMOS 为 3.109，NISQA 为 4.726，SpeechBERTScore 为 0.943，dWER 为 1.79%，说话人相似度为 0.824。有参考时对应值分别为 3.108、4.728、0.947、1.84% 与 0.873。说话人相似度提升最为明显，从 0.824 升至 0.873，而 DNSMOS 基本持平，NISQA 与语义分略有改善，dWER 略有上升。正文同时报告，在四个测试集上 SenSEbase 语义指标持续优于全部基线，语音质量与 AnyEnhance 互有胜负，说话人相似度超越全部生成式基线并接近判别式方法，难例集上扩大规模带来显著增益。

### 消融曲线诊断：语义引导与退化掩码各自贡献何在

#### 两项消融的设计含义

消融在小型模型上进行，第一项去掉流匹配阶段对退化语音的掩码，第二项去掉第一阶段语言模型并移除第二阶段的语义令牌条件。前者检验是否真正迫使模型使用语义，后者检验语义引导本身是否必要。按样本合并与按种子平均在此需要区分，曲线每个点是测试集上按样本平均后的分数，再对随机种子取平均，因此单一种子抖动不会主导结论。

下段导读消融图有助于看清训练进程中的交叉与差距。该图包含左中右 3 个子图，纵轴自左至右依次为 DNSMOS、SpeechBERTScore 与说话人相似度，横轴均为更新步数 K，请分别关注红色完整模型、橙色去掉退化掩码与蓝色去掉语义引导 3 条曲线的起点与收敛位置。

[![原论文 Figure 3：Results of the ablation study on the SenSE framework, where ”w/o” indicates the removal of a…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/3403d4deeae9/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/icme-2026/3403d4deeae9/figure-3.png)

> **图片来源：** 原论文 PDF 第 5 页 Figure 3（出版显示裁切）。

*论文图 3：消融曲线：完整模型、去掉退化掩码与去掉语义引导在 DNSMOS、语义相似度与说话人相似度随更新步数的变化对比（原论文 Figure 3）。*

左子图与中子图分别以 DNSMOS 与 SpeechBERTScore 为纵轴，右子图以说话人相似度为纵轴，横轴均为更新步数 K，覆盖 4 至 30 K。在右子图中，4 K 更新处红色完整模型起点最低，蓝色去掉语义引导居中，橙色去掉退化掩码最高，8 K 更新后红色迅速追上蓝色，随后三者均上升，至 30 K 更新处橙色仍略高于红色而红色高于蓝色。在左子图与中子图中，红色完整模型在 8 K 更新后持续高于橙色，蓝色去掉语义引导全程明显偏低，呈现与右子图不同的交叉形态。

#### 结论前提与代价

正文据此总结，语义引导在 DNSMOS、SpeechBERTScore 与说话人相似度上均带来提升，尤其改善语义保持。退化掩码在训练早期表现更差，但随训练推进在语音质量与语义分上反超无掩码版本，说话人相似度差距逐渐缩小，总体为正向且稳定的增益。该结论的前提是掩码比率足够大且训练步数充分，若训练过短则看不到反超。代价是前期收敛更慢，需要更长的训练与更大的批量来学会语义到声学的映射。

### 边界与复现前提：假设、未验证条件与开源现状

#### 适用边界与失效条件

SenSE 的有效性依赖于 S3 分词器提供的离散语义表示与音频编码器的连续嵌入质量，若分词器在极重度失真下本身失效，净化后的语义令牌仍可能出错。训练全部基于人工模拟的噪声、混响、削波与带限组合，噪声出现概率为 0.9 且信噪比在 -10 至 10 范围内取值，混响、削波与带限亦按固定概率叠加，未验证真实会议室、大风噪或编解码串联等未见退化的表现。

评估侧同样存在明确边界。去噪在官方无混响测试集上进行，难例集由该测试集按 -5 至 0 dB 随机混合重建，通用恢复的两个模拟集分别来自挑战赛语音与 VCTK 语音，其中 VCTK 通用恢复集共 167 个样本并采用未见噪声与房间脉冲响应。参考语音增益的前提是能获得同一说话人的另一段高质量语音，且测试中取自不同语句，若实际只能获得同句含噪片段则结论不直接适用。

数据来源进一步限定了外推范围。基础与微型模型使用约 22,000 小时 Emilia 语音并筛选 DNSMOS 大于 3.40 的片段，小规模试验使用 1,400 小时挑战赛语音，噪声来自三个公开集合共约 700 小时并叠加公开房间脉冲响应。流匹配训练对干净语音按 70% 至 100% 随机遮蔽，对退化语音按 50% 至 100% 随机遮蔽，因此遮蔽比例之外的缺失形态不在训练目标内。第二阶段以第一阶段预测的语义令牌为条件，首阶段误差会直接进入后阶段的条件输入。

训练规模与冻结策略也限定了结论外推。基础与微型模型的语义阶段以 76,800 音频帧批量训练 1,150,000 步，前 550,000 步冻结音频编码器只优化语言模型，后续冻结语言模型微调音频编码器。流匹配阶段以 153,600 音频帧批量训练 350,000 步，小模型两阶段均以 147,200 音频帧批量训练 300,000 步，优化器峰值学习率为 \(7.5\times10^{-5}\) 并含 20,000 步预热，硬件与批量细节决定了复现成本。

#### 代价权衡与复现注意

工程选型上存在明确权衡。SenSEtiny 以 248.5M 参数量与 0.049 实时率实现低开销，但语音质量略逊于 AnyEnhance。SenSEbase 以 1571.3M 参数量与 1.122 实时率换取上限，在难例下优势更大，但 8 步函数求值与声码器仍带来延迟。微型模型采用编码器单遍推理与轻量声码器，基础模型采用大容量编码器与高保真声码器，选型需结合延迟预算与内容保真需求权衡。

复现时需注意重采样至 16 kHz、关闭语言模型采样、5 个种子取平均、无分类器引导强度为 0.5 与偏移采样系数为 -1 等细节，否则分数不可比。比较时参考语音默认不使用，含参考的增益仅在 VCTK 通用恢复集上验证，主要体现为音色相似度提升而内容指标基本持平。作者给出的代码仓库当前可用，说明覆盖安装、推理与微调，演示链接当前可用。

执行分工决定了复现顺序。第一阶段由音频编码器抽取连续嵌入并经语言模型按序预测净化后的语义令牌，推理时提供起始符、嵌入与转换符作为前缀并关闭采样以稳定输出。第二阶段将参考语音尾部补空帧作为待生成段，将退化语音前端补等长空帧对齐，并以填充令牌补齐语义序列后经卷积模块对齐，再由欧拉常微分求解器生成梅尔谱并经声码器转为波形。无参考时参考通道长度置零而不另行补齐退化语音。

权重是否提供下载、系统是否可直接运行需以仓库页面实际文件为准，不宜仅凭论文中的发布计划认定。所给材料未见附录，复现细节以正文披露为准。建议对照演示先听无参考与有参考的同一难例，重点比较内容是否被改写以及音色是否更接近目标说话人，再决定是否引入参考通道。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：增强输出统一重采样至 16 kHz 评测，NISQA 面向 48 kHz 设计，训练模拟带宽集合为 2、4、8、16、22.05 kHz，声码器采用 BigVGAN 或 Vocos，流匹配推理默认函数求值次数为 8
- **训练与评测数据**：干净语音来自 Emilia 约 22,000 小时且 DNSMOS 得分大于 3.40 的子集，消融用 DNS 挑战赛 1,400 小时干净语音，噪声约 700 小时，混响来自 openSLR26 与 openSLR28，VCTK 通用恢复测试集含 167 个样本
- **算力与训练耗时**：基础与微型模型在 8 张 NVIDIA RTX 5880 Ada 上训练，小型模型在 8 张 NVIDIA RTX 4090 上训练，实时率按 10 秒音频的推理耗时计算
- **核心超参数与配置**：优化器为 AdamW，峰值学习率为 7.5e-5，20,000 步线性预热后线性衰减，干净语音掩码比率为 70% 至 100%，退化语音掩码比率为 50% 至 100%，推理无分类器引导强度为 0.5，偏移采样系数为 -1
- **推理速度与部署开销**：SenSEtiny 参数量为 248.5M 且实时率为 0.049，SenSEbase 参数量为 1,571.3M 且实时率为 1.122，语言模型推理默认关闭采样以稳定输出并对 5 个随机种子取平均
- **开源产物与协议状态**：作者在正文给出代码与演示链接，本次检查显示代码仓库当前可用且说明文档覆盖安装、推理与微调，演示链接当前可用，模型权重是否可直接下载需以仓库页面实际展示为准
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：DNS Challenge GSR 上 SenSEbase 的 SpeechBERTScore 为 0.922 高于 AnyEnhance 的 0.896 且 dWER 为 6.70% 低于 12.25%，语义保真优势扎实可核对。

- 核心优势：SenSEtiny 参数量 248.5M 少于 AnyEnhance 的 366.2M 且 RTF 为 0.049 远低于 1.300，低开销高效益得到量化支撑。

- 核心优势：VCTK GSR 引入同说话人参考后 SIM-o 从 0.824 提升至 0.873，去语义引导与去退化掩码对照均呈现预期趋势支撑机制有效。

- 主要短板：感知质量仅用 DNSMOS OVAL 分与 NISQA 代理指标而无人工 MOS，且 DNS GSR 上 DNSMOS 为 3.388 略低于 AnyEnhance 的 3.396，未实现全面领先。

- 主要短板：第二阶段训练用干净语音提取的真实语义标记而推理用预测标记，误差传导未量化且 tiny 与 base 多变量联动仅能视为联合差异。

- 主要短板：表 1 信噪比与削波阈值范围未标注单位且混响超参数记为缺项，干净与退化掩码比端点可取性及 dWER 分母细节均未说明。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 icme-2026 论文汇总](/audio-research-portal/posts/conference-icme-2026/)
