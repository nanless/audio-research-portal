---
title: "Voice, Bias, and Coreference: An Interpretability Study of Gender in Speech Translation"
date: 2026-11-29
draft: false
description: "针对英语到西班牙语、法语与意大利语的说话人指代性别误标问题，研究以训练流行度对比、零向量内部语言模型与对比语谱图归因三路分离统计、先验与声学证据，发现共振峰与第一人称代词共指而非基频主导决策且 Transformer 能覆盖阳性先验，代价是结论仅在二元框架、小样本 MuST-SHE 与 MuST-C 单语料模型上成立且仅调基频或均衡文本难以奏效。"
tags: ["激活因果干预", "公平性", "语音", "语音翻译"]
categories: ["lrec-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "声音如何决定译文性别：语音翻译中统计先验与声学线索的分离研究"
paper_digest_original_title: "Voice, Bias, and Coreference: An Interpretability Study of Gender in Speech Translation"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.175"
paper_digest_workbench_source_sha256: "d70fc5223571432de00a303715a11a5691e98d40a7852f098a13c5200dd311ca"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.lrec-1.175/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.lrec-1.175.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音翻译"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对英语到西班牙语、法语与意大利语的说话人指代性别误标问题，研究以训练流行度对比、零向量内部语言模型与对比语谱图归因三路分离统计、先验与声学证据，发现共振峰与第一人称代词共指而非基频主导决策且 Transformer 能覆盖阳性先验，代价是结论仅在二元框架、小样本 MuST-SHE 与 MuST-C 单语料模型上成立且仅调基频或均衡文本难以奏效。"
paper_digest_reader_sections: [{"heading":"说话人指代在语音翻译中为何成为性别误标高发区","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三路分离框架如何隔离统计先验与声学证据","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"流行度与内部先验的度量逻辑与因果检验标准","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练统计与内部先验并未决定最终性别选择","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"跨架构对照显示声学利用效率决定准确率差距","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"共振峰与代词共指构成的声学决策机制","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"二元框架与小样本决定结论的适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Fondazione Bruno Kessler, Italy","University of Trento, Italy"],"name":"Lina Conti"},{"affiliations":["Fondazione Bruno Kessler, Italy","University of Trento, Italy"],"name":"Dennis Fucci"},{"affiliations":["Fondazione Bruno Kessler, Italy"],"name":"Marco Gaido"},{"affiliations":["Fondazione Bruno Kessler, Italy"],"name":"Matteo Negri"},{"affiliations":["Laboratoire de Linguistique Formelle, Université Paris Cité, CNRS, Paris, France"],"name":"Guillaume Wisniewski"},{"affiliations":["Fondazione Bruno Kessler, Italy"],"name":"Luisa Bentivogli"}]
paper_digest_abstract_sha256: "4c908d38f4254f610e0bd0c740c61fa780970eac8ea159ad5639741ddde29509"
paper_digest_sidecars: {"citation.bib":{"sha256":"30229275e5fd1a4fb839a33ada15edba08d1135aef69ca14fe2419679fa53c72","url":"/audio-research-portal/client/papers/2026-11-29/conference-1cf862abecd295f01454195b/citation.bib"},"citation.json":{"sha256":"a05b39f9d386746ca82468aa3b2252728bbb7fc0553aaa333860fb72d6146f50","url":"/audio-research-portal/client/papers/2026-11-29/conference-1cf862abecd295f01454195b/citation.json"},"citation.ris":{"sha256":"b062f5bb7328d30ea3fe1d419b1963e79259903afea5b445caac99c70fd9d4b6","url":"/audio-research-portal/client/papers/2026-11-29/conference-1cf862abecd295f01454195b/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"2899e43a9b1e8af75067302cc682279b2a0f875a7e178642ae9f11dfe126b142","url":"/audio-research-portal/client/papers/2026-11-29/conference-1cf862abecd295f01454195b/rethink-context.json"}}
paper_digest_paper_id: "conference:lrec:2026:conference-paper-id:2026.lrec-1.175"
paper_digest_source_kind: conference
paper_digest_conference_id: "lrec-2026"
paper_digest_conference_name: "lrec-2026"
paper_digest_doi: "10.18653/v1/2026.lrec-1.175"
paper_digest_conference_doi: "10.18653/v1/2026.lrec-1.175"
paper_digest_conference_record_url: "https://aclanthology.org/2026.lrec-1.175/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.lrec-1.175.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1592e63cf52ed52c38ac8100e6fe4699973672a9fd96875db34adc1a04edd655"
paper_digest_api_reader_plan_sha256: "8f8ba0d40e100a519813eb81f419ba22cff388d54ca93d0e274fb2b7060576ce"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0340da90ebd2b9871e6d8b678df77d5a5ea36221b4c407cf72247d9a4d09b37f"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8234db44b62420e9fd4c249d0f6d015516938112ae384bfa3ea7882dfed9588c"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "655603a3e09686206b9caff5def92a29ec788bb9c583464c37bf0bca7cb19fce"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "20bda3e9a2b6416a9ae5360cae114bca93101f2ad820bfb4daddd6ac450c473f"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.activation-intervention","label":"激活因果干预"},{"facet":"research_focus","id":"research_focus.fairness","label":"公平性"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.speech-translation","label":"语音翻译"}]
paper_digest_primary_method: "激活因果干预"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 声音如何决定译文性别：语音翻译中统计先验与声学线索的分离研究

> 英文题目：*Voice, Bias, and Coreference: An Interpretability Study of Gender in Speech Translation*

> 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.175`
> DOI：`10.18653/v1/2026.lrec-1.175`
> Track：LREC 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.175/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.175.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音翻译](/audio-research-portal/papers/?concept=task.speech-translation)
- **研究方法**：[激活因果干预](/audio-research-portal/papers/?concept=method.activation-intervention)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[公平性](/audio-research-portal/papers/?concept=research_focus.fairness)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.2/10 | 实验充分 6.6/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Lina Conti：Fondazione Bruno Kessler, Italy；University of Trento, Italy
- Dennis Fucci：Fondazione Bruno Kessler, Italy；University of Trento, Italy
- Marco Gaido：Fondazione Bruno Kessler, Italy
- Matteo Negri：Fondazione Bruno Kessler, Italy
- Guillaume Wisniewski：Laboratoire de Linguistique Formelle, Université Paris Cité, CNRS, Paris, France
- Luisa Bentivogli：Fondazione Bruno Kessler, Italy

## 📌 核心摘要

**问题与瓶颈：** 论文研究英语到西班牙语、法语和意大利语的直接语音翻译（speech translation， ST）中指说话人词语的语法性别指派，输入为说话人自然语音，输出为目标语言中带阴阳性标记的词形，例如英语 `I have become a student` 中的 `become` 在意大利语中须在阴性 `diventata` 与阳性 `diventato` 之间选择。文本机器翻译通常沿用阳性默认或刻板联想，而语音翻译还可利用音高与共振峰等声学线索，误称会带来修正负担与代表性伤害。常见假设把偏置简单归因于训练语料词频不平衡，并认定音高是关键线索，但模型是否逐词复制训练联想，以及解码器内在偏好与声学证据如何交互，仍缺乏因果证据。

**核心思路与方法架构：** 与仅报告准确率差异的偏置测量不同，本文不训练新模型，而是把同一语音翻译模型拆为编码器声学证据与解码器内在偏好并分别检验。以 `become` 到 `diventata` 与 `diventato` 的二选一为例，方法先统计该词形对在 MuST-C 训练语料中的出现占比与模型在假设中赋予两者的相对概率是否一致，再用零向量替换编码器输出以近似内部语言模型（internal language model， ILM）并比较其阳性偏好是否被完整模型推翻，随后在输入频谱图上做对比特征归因，将频谱切分为声学有意义区域并多次随机遮蔽，观察阴性与阳性相对概率变化以定位驱动性别选择的时频区域，并以遮蔽显著区域能否翻转预测作为因果校验。分析对象为仅在 MuST-C 上训练的多语言 Transformer 模型与单语 Conformer 模型，评测限定在 MuST-SHE 中指说话人且英语中性而目标语言须标记性别的词例，排除冠词，全程为离线推理且不更新参数。

**关键实验与核心代价：** 在 MuST-SHE 指说话人子集上，以性别准确率为指标，Transformer 模型阴性词为 77.09% 至 80.60%，阳性词为 91.41% 至 94.40%，均高于 Conformer 模型阴性词 39.21% 至 49.80% 与阳性词 72.50% 至 76.74%，且全文未做人工主观听测。训练统计显示 Transformer 假设中阳性形平均占比原文报告为 0.68 至 0.71，模型所产阴性词多为训练中较少见词形，说明模型未逐词复制词频联想。内部语言模型呈现明显阳性偏好而完整模型仍频繁推翻其低概率指派，遮蔽显著频谱特征可翻转性别预测，其中西班牙语阴性与阳性可翻转比例分别为 60.8% 与 19.2%，意大利语方向第一人称代词 `I` 为最高分词的百分比数值在可翻转样本与全部样本中分别为 46.2 与 33.3，且显著特征沿时间集中而沿频率分散，共振峰区得分高于 80 Hz 至 350 Hz 音高区。主要代价是归因需多次推理并逐档验证遮蔽，本文属诊断性分析而不产生新训练开销。

**适用边界与深读导览：** 结论成立前提是英语中性输入、罗曼语二元性别输出、MuST-C 单一训练语料与离线自回归解码，未覆盖非二元性别、类型多样语言对、流式与语音大语言模型场景。欲深究占比与偏好公式含义可看下文方法概述，欲核对分语言计数与翻转率可看下文实验结果，欲了解二元框架与嗓音推断的伦理讨论可看下文局限与问题。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/lina-conti/voice-bias-coreference> — 链接可访问（HTTP 200）；README 已验证包含安装、推理文档（未见微调文档）；许可证：Apache-2.0

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 说话人指代在语音翻译中为何成为性别误标高发区

与文本不同，语音在传递词义之外还携带说话人的声学痕迹，基频高低、发音方式、共振特性、音质与语速都与性别、年龄等社会人口属性相关，这也是耳机实时翻译等语音交互普及后格外受关注的原因。当英语这类性别标记较少的语言译向西班牙语、法语与意大利语时，指代说话人的词语必须落实阴阳性形式，例如英语 I have become a student 译为意大利语时要在 diventata 与 diventato 之间抉择。文本机器翻译多以阳性默认或职业刻板印象解释偏差，语音翻译还可借助声学线索推断说话人，但是否真正使用声学仍不清楚，误标会增加修正负担并压低非阳性形式的可见度。

评测依托 MuST-SHE 基准中指代说话人的子集，源端如 I am a student 不含词汇性别信息，与 She is a student 这类显性标记形成对照，目标端为每个词提供正确与错误对照形式，可组成阴阳性最小对立用于对比分析。研究排除高频冠词，因其在两性中频繁出现且难以判定是否指代说话人，仅统计模型生成了标注形式之一的词语。Transformer 侧西班牙语 440 个、法语 355 个、意大利语 357 个，Conformer 侧对应为 453 个、379 个与 309 个，总体在 309 个到 453 个之间波动，保证对比建立在可判定的性别抉择之上。

模型选择兼顾可追溯性与差异性，Wang 等人提出的多语言 Transformer 编码器解码器模型与 Papi 等人提出的单语 Conformer 编码器加 Transformer 解码器模型均仅在 MuST-C 单一开源语料上训练，便于检验训练统计与行为的联系，也提供架构与覆盖范围的对照。Transformer 在指代说话人词语上阴性准确率为 77.1% 到 80.6%，阳性为 91.4% 到 94.4%，明显高于 Conformer 阴性 39.2% 到 49.8% 与阳性 72.5% 到 76.7% 的水平，前者更适合揭示成功利用声学线索的策略，后者则用于检验策略是否随架构变化。

既有语音偏置工作多记录跨人群性能差距，也发现语音表征中可探测到性别信息，但探测不等于因果，训练不平衡是否被逐词复刻未经检验，声学线索通过何种时频位置介入更不清楚。为此研究提出 3 个递进问题，一是训练语料中逐词性别关联的影响程度，二是切断编码器后解码器内部语言模型的先验偏好强度，三是输入音频中驱动选择的具体频段与词语位置，是否以基频为主。这种由统计到先验再到声学的分离设计构成后文 3 路归因的骨架，也决定缓解策略需同时考虑文本统计与声学分布，而非只动一端。

### 三路分离框架如何隔离统计先验与声学证据

要理解模型如何把声音与文字联系起来，需要先看清对比归因的展示方式。下图以一句包含 I have become a student 的语音为例，给出输入语谱图、女性形式显著性热图与仅保留前 2% 显著特征后的翻转掩膜，三块面板共享时间与频率坐标，便于追踪决策线索在时间与频率上的位置，为后文频段与词语分析建立直观基础。

[![原论文 Figure 1：Example of contrastive feature attribution for the translation of “become” to “diventata”F…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/45a402bb2f6f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/45a402bb2f6f/figure-1.png)

*论文图 1：对比归因三面板示例：语谱图、女性形式热图与前 2% 翻转掩膜（原论文 Figure 1）。*

面板 a 为灰度语谱图，横轴为时间并标注 But、once、again、I、have、become、a 与 student，纵轴为频率 0 到 8 kHz，红色虚线标出词边界。面板 b 为蓝黄热图，大部分区域呈深蓝，仅在 I 与 have 交界处出现亮黄与青绿纵带，集中在 0.5 到 2 kHz。面板 c 以黑底白点显示前 2% 特征，白色竖条同样落在 I 与 have 段并贯穿低频到中高频，遮挡它们即可把 diventata 翻转为 diventato，说明因果链条成立。

端到端流程从英语语音波形出发，经语谱图分帧进入编码器，Transformer 或 Conformer 编码器输出连续表征，Transformer 解码器自回归生成西班牙语、法语或意大利语词序列。训练仅使用 MuST-C 单一开源语料，评测在 MuST-SHE 上进行，整个分析不做新增训练，只做推理期遮挡与零向量替换，梯度不更新任何参数。

冻结边界清晰，编码器与解码器参数全程冻结，内部语言模型近似通过编码器输出置零实现，特征归因通过多次随机扰动语谱图区域并比较阴阳性形式的相对概率变化完成。词级得分借助 Gentle 工具把语谱图显著性映射到源词时间区间，取区间内最大值作为词得分，从而连接频域发现与时域共指分析。与以往整体扰动不同，对比归因只关心二选一的相对变化。

### 流行度与内部先验的度量逻辑与因果检验标准

流行度度量针对每个目标词形统计其在 MuST-C 中的出现次数占比，例如 diventata 在 diventata 与 diventato 总数中的比例，取值在 \(0\) 到 \(1\) 之间，越接近 \(1\) 表示该性别形式在训练中越占优，平均流行度可反映语料整体阳性倾斜。偏好度量则在模型输出分布中比较生成形式与未生成备选的相对概率，同样归一到 \(0\) 到 \(1\)，既可计算生成性别的预测偏好，也可固定比较阳性相对阴性的偏好。若高概率性别与高流行性别一致，则支持逐词记忆，若频繁背离，则说明存在声学内容或宽泛偏置的介入，两者对照可区分逐词记忆与宽泛阳性偏好。当 \(Prevalence\) 接近 \(0\) 或 \(1\) 时对应训练中几乎只见单一性别写法，此时若模型仍能生成对立性别，则可判定声学或句内共指覆盖了记忆，下游可据此把逐词对应与整体阳性优势分开检验。

#### 内部偏好的隔离估计

内部语言模型分析把编码器输出替换为全零向量，切断声学输入，仅保留解码器依据已生成词历史与目标语言知识做预测，此时偏好完全来自语言先验，可度量目标语言结构与性别标记的固有倾向。该估计方法源自自回归语音识别的领域自适应研究，已证明与复杂方法效果相当，此前曾被用于向指定性别形式引导，此处则用于揭示固有偏置。通过对比内部偏好与完整模型偏好，可判断声学何时覆盖先验，若两者相关性低，说明声学起主导作用，若相关性高，则说明模型更多跟随内部偏好。该操作在推理时直接屏蔽声学分支，不改变解码器参数，因而同一组阴阳性对照可在完整模型与内部模型下得到可比的 \(Preference\)，为后文区分声学覆盖与先验跟随提供统一标尺。

对比特征归因先把语谱图自动切分为声学有意义区域，多次随机遮挡并观察阴阳性形式概率差的变化，为每块区域打分形成显著性图，从而定位决定生成某一性别而非另一性别的关键时频位置，区别于解释整词生成的整体归因。随后遮挡得分最高的 1% 到 20% 区域，若性别预测翻转，则认为高亮区域与决策存在因果联系，仅分析翻转样本的频段与词语分布，避免把相关误读为因果。该流程沿用 Conti 等人提出的方法，并以翻转检验保证解释的有效性，为频率维与时间维的聚合奠定基础。

#### 对比归因的因果检验

在 Transformer 上遮挡显著特征后，西班牙语 40.7%、法语 46.8% 与意大利语 37.0% 的样本发生翻转，Conformer 对应为 41.1%、44.9% 与 43.0%，总体约 40%，跨语言与跨架构保持可比，说明高亮特征确实驱动决策。后续频率维取时间最大值后按性别平均，以比较基频与共振峰的相对强度，时间维借助 Gentle 获取词级时间区间并取区间内最大值作为词得分，以定位代词与实词的贡献，两路聚合分别回答依靠哪段频率与依靠哪个词做决定，为结果部分的频谱与代词分析奠定基础。

评估固定在 MuST-SHE 中指说话人的子集，源端第一人称表述不含语言性别标记，目标端提供阴阳性对照，分析仅保留生成其中之一的样本，并排除高频冠词以聚焦指说话人实例。模型选择限定在仅见 MuST-C 的 Transformer 多语言系统与 Conformer 单语系统，既保证训练分布可查，又形成编码器与覆盖范围的对照，性别准确率按生成标注形式中正确的比例计算，为后文比较策略差异提供共同起点。

### 训练统计与内部先验并未决定最终性别选择

评测协议建立在 MuST-SHE 说话人指代子集上，过滤后 Transformer 在西班牙语 440 个、法语 355 个与意大利语 357 个性别词上可判定，Conformer 在三语言上分别为 453 个、379 个与 309 个。性别准确率定义为生成标注形式之一的词语中与说话人自我认同一致的比例，方向为越高越好，训练规模限于 MuST-C 单一语料，保证流行度统计与模型行为直接对应，离线非流式解码避免前瞻差异干扰公平性，参数量与码率原文未披露。

训练流行度的检验先看模型是否逐词复制语料分布。下表为 Transformer 在三语言上的完整分布，列含义为预测性别是否取训练高频形式，行区分阴阳性预测与语言子块，可直接核对女性低频集中与男性高频集中的格局。该对照直接检验简单记忆假设，若预测集中在高频列则支持逐词复制，反之则指向宽泛偏好。

| F M | q 24 221 | q 173 22 |
| --- | --- | --- |
| (a) Spanish |  |  |
|  | More Freq. | Less Freq. |
| F | 22 | 130 |
| M | 187 | 16 |
| (b) French |  |  |
|  | More Freq. | Less Freq. |
| F | 12 | 140 |
| M | 192 | 13 |

完整表显示女性预测多落在低频列，西班牙语 173 例、法语 130 例与意大利语 140 例取低频形式，占比分别达 87.8%、85.5% 与 92.1%，男性则以 221 例、187 例与 192 例集中在高频列。但训练平均阳性流行度本就达 0.68 到 0.71，模型并非逐词跟随高频形式，而是学到宽泛的阳性占优。若是简单记忆，预测应集中在高频列，实际女性大比例反向选择，推翻了直接复制的假设。

内部语言模型的检验进一步看先验是否主导。下表为 Transformer 在三语言上完整模型预测与内部先验高低概率的交叉分布，列含义为内部先验是否赋予预测形式更高概率，行同样按语言与阴阳性划分，便于观察声学覆盖先验的频次，也为比较两类架构的先验依赖提供参照。

| F M | g 52 225 | 145 18 |
| --- | --- | --- |
| (a) Spanish |  |  |
|  | Higher Prob. | Lower Prob. |
| F | 33 | 119 |
| M | 195 | 8 |
| (b) French |  |  |
|  | Higher Prob. | Lower Prob. |
| F | 46 | 106 |
| M | 195 | 10 |

完整表显示女性预测大量落在内部先验低概率列，西班牙语 145 例、法语 119 例与意大利语 106 例取低概率形式仍被完整模型生成，说明声学输入经常覆盖先验。内部先验平均阳性偏好达 0.74 到 0.81，高于训练流行度，女性预测时仍有 0.58 到 0.71 的阳性偏好，而完整模型与内部模型的相关性仅 0.38 到 0.47，证实 Transformer 具备声学覆盖能力，为后文声学定位埋下伏笔。

### 跨架构对照显示声学利用效率决定准确率差距

跨架构对照检验机制是否具一般性。下表为 Conformer 在三语言上的训练流行度完整分布，列定义与前表一致，方向仍为计数越高表示该列选择越多，行标签区分阴阳性预测与语言子块，可直接比较两类编码器在统计起点上的异同，并判断逐词记忆假设是否在另一架构下成立。

| F M | q 22 284 | q 116 31 |
| --- | --- | --- |
| (a) Spanish |  |  |
|  | More Freq. | Less Freq. |
| F | 19 | 131 |
| M | 213 | 16 |
| (b) French |  |  |
|  | More Freq. | Less Freq. |
| F | 13 | 105 |
| M | 179 | 12 |

完整表延续了女性多取低频而男性多取高频的格局，西班牙语女性 116 例、法语 131 例与意大利语 105 例落在低频列，男性则以 284 例、213 例与 179 例集中在高频列。与 Transformer 相比，Conformer 取高频形式的比例略高，但仍未呈现逐词复制，平均流行度同样在 0.68 附近，说明阳性占优是两类编码器共享的起点，差异在于后文对声学的利用效率而非统计本身。

内部先验侧的架构差异更为关键。下表为 Conformer 在三语言上的完整预测与内部先验高低概率交叉分布，行列含义与 Transformer 表相同，便于直接比较先验依赖程度，数值方向同样为计数越高选择越多，可结合相关系数与准确率判断声学覆盖能力的强弱。

| F M | g 72 228 | 66 87 |
| --- | --- | --- |
| (a) Spanish |  |  |
|  | Higher Prob. | Lower Prob. |
| F | 72 | 78 |
| M | 174 | 55 |
| (b) French |  |  |
|  | Higher Prob. | Lower Prob. |
| F | 56 | 62 |
| M | 148 | 43 |

完整表显示 Conformer 女性预测中高低概率接近均分，西班牙语 72 例对 66 例、法语 72 例对 78 例与意大利语 56 例对 62 例，男性则以 228 例、174 例与 148 例取高概率为主，内部阳性偏好平均 0.63 到 0.64，女性预测时降至 0.48 到 0.49。与完整模型的相关性达 0.62 到 0.65，远高于 Transformer 的 0.38 到 0.47，配合性别准确率女性仅 39.21% 到 49.80% 而男性 72.50% 到 76.74%，以及 Transformer 女性 77.09% 到 80.60% 而男性 91.41% 到 94.40%，说明该架构更依赖内部先验。

### 共振峰与代词共指构成的声学决策机制

#### 共振峰主导的频谱证据

声学分析只看遮挡后翻转的样本以保证因果成立，频率维把每词解释沿时间取最大后按性别平均。下图为 Transformer 英到意平均得分随频率变化曲线，橙色窄带标出基频区 80 到 350 Hz，黄色宽带标出共振峰区 350 到 2,500 Hz，绿色与紫色分别代表女性与男性词语，便于比较峰值位置与相对高低。

[![原论文 Figure 2：Average saliency scores per frequency bin (max-pooled over the time dimension, then averaged…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/45a402bb2f6f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/45a402bb2f6f/figure-2.png)

*论文图 2：Transformer 英到意平均显著性随频率变化曲线与基频共振峰分区（原论文 Figure 2）。*

曲线显示基频区得分并非最高，女性绿色曲线在 800 到 1,100 Hz 与 1,400 到 1,800 Hz 形成双峰，男性紫色曲线峰值偏低约 500 到 900 Hz 与 1,200 到 1,600 Hz，恰与英语元音第一与第二共振峰的性别差异区间吻合。高频 5,000 Hz 以上两曲线均回落到 0.50 附近，说明决策信息分布在全频段而非集中于基频，但翻转样本中 99.9% 仍包含基频区特征，表明基频参与但非主导。

#### 六宫格一致性与代词共指的时间证据

为检验上述模式是否跨语言与架构成立，研究把两类模型 3 种语言对的平均曲线并置为六宫格。下图上排为 Transformer 英到意、英到西与英到法，下排为 Conformer 对应三语言，图例与阴影定义与上图一致，可逐格核对基频区与共振峰区的相对高低，避免把单语言结论过度推广到全部配置。

[![原论文 Figure 3：Average saliency scores per frequency bin (max-pooled over the time dimension, then averaged…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/45a402bb2f6f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/lrec-2026/45a402bb2f6f/figure-3.png)

*论文图 3：两种架构三种语言对的六宫格平均显著性曲线与分区对照（原论文 Figure 3）。*

六格共同显示共振峰区黄色带内出现 0.75 到 0.83 的峰值，基频区橙色带内多在 0.60 到 0.75 之间，未见基频区反超共振峰区峰值的情形。Transformer 三格双峰分离较清晰，Conformer 英到意等格中两曲线在 400 到 600 Hz 接近重合，但峰值仍在 1,200 到 1,800 Hz，证实第一与第二共振峰更受重视的判断在 6 种配置下成立，仅分离度存在架构差异而方向一致。

时间维上模型频繁借助第一人称代词建立与说话人的共指。Transformer 翻转样本中 I 为最高分词的比例在西班牙语 38.0%、法语 36.1% 与意大利语 46.2%，计入 I’d、I’ve、I’m、my、me 与 myself 后升至 45.2%、43.4% 与 53.8%，高于全部样本的 25.4% 到 42.0%，说明遮挡代词足以翻转预测。Conformer 对应仅 14.7% 到 19.5%，女性翻转率 52.2% 到 66.7% 远高于男性 19.2% 到 24.9%，阳性默认仍需强声学证据才能扭转。

### 二元框架与小样本决定结论的适用边界

结论成立的前提是监督交叉熵训练的 Transformer 与 Conformer 编码器，均仅见 MuST-C 单一语料，Transformer 多语言而 Conformer 单语，性能上 Transformer 性别准确率显著更高，更能揭示成功利用声学的策略。训练语料中阳性形式平均流行度为 0.68 到 0.71，Transformer 内部语言模型对阳性的平均偏好达 0.74 到 0.81，Conformer 为 0.63 到 0.64，说明解码器放大了语料中的阳性优势，但完整模型仍能依据声学覆盖先验，阳性默认并非不可动摇。具体而言，Transformer 阴性准确率为 77.1% 到 80.6%，阳性为 91.4% 到 94.4%，Conformer 阴性仅 39.2% 到 49.8%，阳性为 72.5% 到 76.7%，内部偏好与完整偏好的相关性前者为 0.38 到 0.47，后者为 0.62 到 0.65，说明前者更常覆盖先验，后者更依赖内部偏好。

#### 声学线索的分布与共指路径

声学分析表明信息分布在全频段而非集中于基频，基频区间为 80 Hz 到 350 Hz，共振峰区间为 350 Hz 到 2500 Hz，其中第一与第二共振峰得分最高，且阴阳性峰位分别偏移，与男女元音分布一致，单纯调节基频难以消除线索。时间维上 Transformer 以第一人称代词为最高分词的比例达 40% 以上，Conformer 仅约一成半到 20%，前者翻转率阴性远高于阳性，说明阳性默认更依赖内部偏置，阴性实现更依赖声学共指路径，声学通过代词与说话人建立联系。细看峰位，阳性显著峰约在 500 Hz 到 900 Hz 与 1200 Hz 到 1600 Hz，阴性约在 800 Hz 到 1100 Hz 与 1400 Hz 到 1800 Hz，且 99.9% 的翻转样本遮挡集合包含基频区特征，Conformer 为 99.8%，表明基频仍被连带利用，但决定性差异集中在共振峰。

未覆盖非自回归、自监督预训练与语音增强大语言模型，后者训练数据不透明且机制可能不同，缓解手段是否迁移仍待检验，不宜直接外推到大规模系统。语言覆盖限于英语到西班牙语、法语与意大利语 3 种罗曼语，性别标记策略与声学实现可能随语系变化。数据规模经筛选后每语言仅 309 个到 453 个可判定词，MuST-SHE 是唯一提供说话人自我认同标签与阴阳性对照的语音翻译资源，一致性跨三语言增强了信心，但小样本意味着方差与置信区间未被报告，仅依赖自动准确率。其中 Transformer 对应西班牙语 440 个、法语 355 个、意大利语 357 个，Conformer 对应 453 个、379 个与 309 个，三语言一致的趋势在小样本下仍具参考价值。

#### 适用边界与伦理定位

分析沿用二元性别框架，便于对比阴阳性形式的相对概率，却无法涵盖非二元身份与中性改写，模型极少自发产生中性形式也限制了扩展，相关局限已在原文中明确讨论。研究不主张以声音推断性别，基频与共振峰只是当前模型实际利用的线索，部署时应优先尊重用户指定的代词与性别认同，或在模糊时采用中性译法。复现核对上，作者代码当前可用且说明覆盖安装与推理，附录补足全部准确率、内部偏好分布与频谱曲线等细节，仅调基频或仅均衡训练文本难以奏效，需考虑全频段线索与代词共指路径。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为英语自然语音语谱图，频率轴 0 到 8,000 Hz，基频区 80 到 350 Hz，共振峰区 350 到 2,500 Hz，第一与第二共振峰附近显著性最高，采样率与帧移原文未披露
- **训练与评测数据**：训练语料为 MuST-C 单一开源语料，评测为 MuST-SHE 中说话人指代子集，覆盖英语到西班牙语、法语与意大利语，Transformer 侧每语言 355 到 440 个性别词，Conformer 侧每语言 309 到 453 个性别词，排除高频冠词，时长总量原文未披露
- **算力与训练耗时**：原文未披露 GPU 与 TPU 型号数量与训练耗时，仅说明推理期遮挡与零向量替换的分析流程
- **核心超参数与配置**：Transformer 编码器加解码器多语言模型与 Conformer 编码器加 Transformer 解码器单语模型，均以交叉熵监督训练，优化器与学习率等细节原文未披露
- **推理速度与部署开销**：自回归解码，内部语言模型以全零编码器输出近似，遮挡 1% 到 20% 显著特征可翻转 37.0% 到 46.8% 样本，延迟与显存原文未披露
- **开源产物与协议状态**：代码仓库可访问，说明文档覆盖安装与推理，完整度为部分覆盖，权重与数据下载状态原文未明确说明
- **附录与补充材料要点**：附录给出全部语言对性别准确率，Conformer 训练流行度与内部偏好分布，六宫格频率曲线与高频词表，并讨论二元框架局限与非二元扩展需求

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.2/10 | 实验充分 6.6/10 | 清晰度 6.7/10 | 影响力 6.0/10 | 开源 6.0/10 | 可复现 5.1/10 | 工程/实践 4.9/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:lrec:2026:conference-paper-id:2026.lrec-1.175`
- 会议来源：[官方记录](https://aclanthology.org/2026.lrec-1.175/) · [官方 PDF](https://aclanthology.org/2026.lrec-1.175.pdf)
- DOI：`10.18653/v1/2026.lrec-1.175`
- Track：LREC 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三语言双架构全量计数对照与37.0%至46.8%遮蔽翻转因果校验支撑声学结论。

- 核心优势：训练占比公式、零向量ILM隔离与对比频谱归因三路分离声学证据与解码器偏好。

- 核心优势：揭示共振峰区显著高于80至350Hz音高区并发现经由第一人称代词的声学指代链机制。

- 主要短板：零向量ILM等价性依赖外部文献未在本文验证，Gentle对齐存在误归且最大值聚合可能放大离群点。

- 主要短板：仅覆盖英语到西法意二元性别、过滤后仅三百量级样本且模型非最新，未量化翻转率统计不确定性。

---

[← 返回 lrec-2026 论文汇总](/audio-research-portal/posts/conference-lrec-2026/)
