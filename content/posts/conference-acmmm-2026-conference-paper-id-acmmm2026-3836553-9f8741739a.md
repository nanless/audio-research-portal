---
title: "FORTE: FOL-guided Optimal Refinement for Text-audio rEtrieval"
date: 2026-12-14
draft: false
description: "用一阶逻辑改写查询并冻结编码器做轻量对齐与谓词重排，在 AudioCaps 与 Clotho 上提升细粒度检索并付出可控的解析与时延代价。"
tags: ["对比学习", "参数高效微调", "规则与词典方法", "音频检索"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "一阶逻辑如何让文本音频检索更挑剔"
paper_digest_original_title: "FORTE: FOL-guided Optimal Refinement for Text-audio rEtrieval"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836553"
paper_digest_workbench_source_sha256: "1ea2961eb848dc720c1b9153f7b9ac4cf19ca740f1193cadf61cffce23415467"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836553"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2606.05812v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音频检索"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "用一阶逻辑改写查询并冻结编码器做轻量对齐与谓词重排，在 AudioCaps 与 Clotho 上提升细粒度检索并付出可控的解析与时延代价。"
paper_digest_reader_sections: [{"heading":"文本一句话为何总找错声音","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三段流程如何分工处理查询与音频","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"逻辑改写如何保住原意又加入区分细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主评测在何种口径下取得一致提升","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"三段增量、锚来源与解析器质量的代价","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界、失效模式与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Information Technology, Faculty of IT, Monash University"],"name":"Arghya Pal"},{"affiliations":["School of Information Technology, Faculty of IT, Monash University"],"name":"Sailaja Rajanala"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"015472e8f25fd2728d6eef177642dd8e6961b7684344cbbb73db520def3dd9e7","url":"/audio-research-portal/client/papers/2026-12-14/conference-9f8741739aa28ff31a5e31c8/citation.bib"},"citation.json":{"sha256":"26b1903334b62bc8e678eff7fab1ed86d627cdef36208e1e95d66c976697ecb1","url":"/audio-research-portal/client/papers/2026-12-14/conference-9f8741739aa28ff31a5e31c8/citation.json"},"citation.ris":{"sha256":"451688fa3a0dc2bb8c98d6ce100a02f745f9b723af743d2cbdb0d47dd228ff25","url":"/audio-research-portal/client/papers/2026-12-14/conference-9f8741739aa28ff31a5e31c8/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"8f9b3f423e95ae5eaaa7b5a72b93089fc2900d2620f593a6e5431ee9544f3ef7","url":"/audio-research-portal/client/papers/2026-12-14/conference-9f8741739aa28ff31a5e31c8/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3836553"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3836553"
paper_digest_conference_doi: "10.1145/3767308.3836553"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3836553"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2606.05812v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "fac0309453192a849de6ee7b8d58a7481243de12008b9a80b2341560005e8478"
paper_digest_api_reader_plan_sha256: "3c10a23d42e9260f5a47c8771bb9e3fc7a592d317ad16c4dec8ed95e8be16246"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "85971250e5c8f927a31112b3d5ca4418d2d2af92cf434e0a8a6bec8acac00db5"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "f561204727967086298e1d6a49cc6b74cd81105cf2b9af7f608564379ad6c0b1"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "dbe6afee483d1f549b3dcafebead15ff9e074d34ba604805a53325622deb17c9"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "0bd96f6264381079462788179336c14a001064443e0d9fb2763ee947c4f3d70b"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"method","id":"method.peft","label":"参数高效微调"},{"facet":"method","id":"method.rule-based","label":"规则与词典方法"},{"facet":"task","id":"task.audio-retrieval","label":"音频检索"}]
paper_digest_primary_method: "参数高效微调"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 一阶逻辑如何让文本音频检索更挑剔

> 英文题目：*FORTE: FOL-guided Optimal Refinement for Text-audio rEtrieval*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3836553`
> DOI：`10.1145/3767308.3836553`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3836553) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2606.05812v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频检索](/audio-research-portal/papers/?concept=task.audio-retrieval)
- **研究方法**：[对比学习](/audio-research-portal/papers/?concept=method.contrastive)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)；[规则与词典方法](/audio-research-portal/papers/?concept=method.rule-based)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.8/10 | 开源 3.0/10 | 可复现 6.8/10 | 工程/实践 6.5/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Arghya Pal：School of Information Technology, Faculty of IT, Monash University
- Sailaja Rajanala：School of Information Technology, Faculty of IT, Monash University

## 📌 核心摘要

**问题与瓶颈：** 输入为自然语言查询，输出为从音频库中按相关性排序的音频片段，命中与否看前 K 位是否召回正确音频。文本是离散符号序列，音频是连续声信号并混叠言语与环境声，两者在信息密度与表示结构上存在模态鸿沟，论文用 UMAP 把配对文本与音频嵌入投影到二维并连线，发现 LAION-CLAP 下两类点集明显分离。由此导致查询表示过于泛化，例如查询 a person talking 会同时召回中性说话、喊叫与情绪化语音，而现有靠大语言模型做正负扩写的方法缺乏结构约束，容易引入噪声或语义漂移。

**核心思路与方法架构：** 核心直觉是把查询先转成一阶逻辑形式再做约束搜索，让细化只加判别性细节而不改原意。冻结 Mistral-7B-Instruct-v0.3 每查询生成 2 个正向细化与 3 个对比负例，经解析器 Π(·) 得到三元组 (ϕ0，ϕ+，ϕ−)，声事件名词、声学属性形容词与时空关系被映射为一元谓词 P(x) 或二元关系 R(x，y)。搜索在保留公共谓词集 C 的前提下施加属性添加、关系引入与否定排除，例如加入 Quiet(x) 与 ¬Shrieking(x)，束搜索离线用 B = 5、D = 4，在线早退用 B = 3、D = 2。候选经转文字器变回英文再由冻结文本编码器得到 q*，音频侧经两层 MLP 投影 hψ 得到 e˜a，全程只有 ψ 与温度 γ 更新，推理时再把嵌入余弦相似度与谓词重叠分融合重排，直击泛化召回与逻辑不一致两处根因。

**关键实验与核心代价：** 在 Clotho 上，LAION-CLAP 最强变体 D 的 R@1 为 16.75%，完整 FORTE 的 R@1 为 20.4%，后者高于前者 3.65 个百分点，论文报告该差距通过 p < 0.05 配对 t 检验。在 AudioCaps 上，同系列对比 R@1 从 34.69% 升至 38.2%，后者高于前者。消融显示仅开第 2 阶段投影时 R@1 为 18.0%，第 1 与第 2 阶段组合无重排时为 19.6%，三阶段全开为 20.4%，其中谓词重排带来约 0.8 个百分点增量。代价方面，可训练量约为 1.05M 参数，不到冻结骨干的 0.65%，离线预计算每数据集约 10 min，1 000 个查询在单张 A100 40 GB 上骨干中位时延为 10 ± 3 ms，离线缓存为 12 ± 5 ms，在线窄搜索为 13 ± 1 ms。

**适用边界与深读导览：** 结论在冻结编码器、谓词表 Vaudio 覆盖查询语义且能调用冻结字幕模型生成重排依据时成立，域微调后解析器回退率降至 5.1% 且下游 R@1 随解析精度单调爬升。表外谓词查询占 5.1% 增益为零、抽象无声学指称查询占 3.4% 增益为零、声学易混事件占 4.2% 反降 0.3 个百分点，跨数据集训练测试时 Clotho 增益由 3.65 缩至 1.85 个百分点，换用 Oracle / 理论上限真实标注也仅升至 21.3%，更大本体覆盖与开放域流式部署尚未验证。后续值得重点核查约束搜索相对纯大模型扩写的去噪贡献，以及投影对齐与谓词重排在字幕噪声下的可加性与上限权衡。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 文本一句话为何总找错声音

文本到音频检索要求以一句自然语言为输入，按相似度从音频库中挑出前 \(N\) 个最相关的片段。评测采用召回率与平均精度，数值越大越好。Clotho 提供 4,981 个片段与 1,045 个测试查询，AudioCaps 提供 46,000 个片段与 975 个测试查询。每个查询的首位是否命中做配对检验，以 0.05 为显著性界限，相等时不宣称显著。同一划分与同一指标下比较须写明双方模型名与数值，更换参照后重核差值。

#### 模态间隔的成因与评测口径

文本是离散符号，音频是连续信号并混杂语音与非语音线索，两者在信息密度与结构上天然不同。已有共享嵌入模型把两类输入映射到同一向量空间，但仍留下明显的模态间隔。编码器在第一阶段与第二阶段保持冻结，文本与音频向量同为 512 维，配对样本本应在空间中彼此靠近，实际却常常分处两团，配对距离很长。这种分离不是个别查询的偶然现象，而是跨编码器反复出现的结构性偏差。

这种从分离到聚合的变化在后文结果小节用二维投影直观呈现，左侧两团分开且连线细长，右侧两团交叠且连线缩短。几何距离的缩小只是必要条件，不能单独证明语义完全正确，还需结合召回率与谓词一致性一起判断。理解这一点有助于避免把可视化聚合误读为检索必然正确，也有助于区分训练目标与推理方向的不同作用。

#### 粗查询失效与结构化改写的立场

粗查询是失败的直接诱因，例如输入人物说话，库中喊叫、低语与情绪化发声在声学上都算语音，冻结模型容易一并返回。近期用大语言模型做正负扩写的做法缺乏结构约束，容易引入噪声或语义漂移，表面丰富的同义句并未约束谓词构成。FORTE 的立场是先在逻辑层把查询改精确，再做向量适配与重排，而不是只在字符串层面堆砌同义句。改写保留核心谓词并引入可区分的属性与否定，只有满足阈值约束的候选才进入后续排序与融合。

三阶段分工明确且条件不同。第一阶段把查询转为一阶逻辑表示，用属性、关系与否定三类算子做有界搜索，训练时以标注正样本与难负样本为参照，推理时以初排的首尾样本为代理参照。第二阶段冻结文本与音频编码器，只训练轻量投影与温度系数，把音频向量向改写后的查询空间适配。第三阶段不做训练，仅在推理时为初排结果生成字幕并比对谓词重叠，再与嵌入相似度加权融合后重排。

评测口径上强调同一划分与同一指标下的成对比较，例如在 Clotho 同一测试集上比较冻结 LAION-CLAP 与完整 FORTE 的 R@1 数值，而不是跨数据集拼凑差值。显著性均按查询配对计算，不同数据集的增益幅度不可直接比较绝对值，相对增益还受查询长度与事件聚焦程度影响。多因素同时变化时不做单项归因，检索初排与融合重排的贡献需要分开核对。

### 三段流程如何分工处理查询与音频

整体流程分为 3 段，各段输入输出清晰。第一段把查询转成一阶逻辑式并做约束搜索，得到最优逻辑式与改写文本。第二段冻结文本与音频编码器，只训练一个作用于音频侧的轻量投影模块，使音频向量向改写后的查询空间靠拢。第三段在推理时对前 \(N\) 个候选做谓词一致性重排，不引入新的训练参数。3 段分别处理查询表示、音频表示与排序校正，误差来源互补。搜索在达到深度上限或前沿无可行候选时终止，此时返回上个深度的最优可行候选，避免空集输出。

#### 查询改写与向量适配的分工

以查询清晨鸟鸣为例做端到端追踪，文本侧先得到初始式 \(\phi_{0}\)，再经正向丰富与反向对比生成候选式，经搜索得到最优式 \(\phi^{\ast}\)。正向丰富由冻结的大语言模型生成 2 个精化句，反向对比生成 3 个难负例，均经句法分析与词表接地转为逻辑式。文本编码器把动词化后的句子映射为 512 维向量 \(q^{\ast}\)。音频侧每条候选经冻结的音频编码器同样得到 512 维向量，再经投影模块仍输出 512 维向量，用于余弦相似度排序。原文未披露采样率与帧率，因此无法给出逐帧张量形状。

搜索空间由 3 种保核算子展开，分别为增加属性、引入二元关系与注入否定谓词，最大深度为 \(D\)，分支因子为 \(B\)，节点上界为 \(B\) 的 \(D\) 次方。离线模式取 \(B=5\) 与 \(D=4\) 并缓存结果，在线新查询取 \(B=3\) 与 \(D=2\) 以控制开销。可行域要求文本相似度不小于阈值 \(\tau=0.2\)，即满足大于或等于 0.2 时保留，小于 0.2 时剪枝。目标函数为复杂度减去语义效用，效用包含正向贴近、负向排斥与对比方向一致三项，权重分别取 1.0 与 0.5。

动词化模板按复杂度从高到低贪心匹配，把声学属性、空间关系与时间修饰分组拼接，否定谓词统一缀于句尾并以转折连接。这种转换保证逻辑式与文本向量一一对应，使搜索目标直接作用于编码器输入。复杂度项按谓词个数计罚，防止无限制堆砌属性导致冗长改写。效用项同时奖励贴近正向语义与远离负向语义，并约束候选不偏离对比方向，从而在保留核心谓词的前提下引入可区分细节。

#### 训练锚与推理锚的区分及融合步骤

训练时间方向与推理时间方向必须区分。训练时正负音频锚来自人工标注的正样本与批内最难负样本，属于有监督信号，投影模块以对称对比损失学习，另加逻辑对比项，系数取 0.1。推理时真值未知，只能用冻结检索器的首位与末位作为代理正负锚，只需一次额外的前向，不引入监督信号，保持零样本泛化。投影模块为两层结构，隐层宽度为输入的 2 倍，约含 1.05M 个可训练参数。

检索初排与融合重排属于不同步骤，不可混淆。初排是投影后音频向量与改写查询向量的余弦最近邻扫描，融合是把该相似度与谓词交叠分按权重插值，权重取 0.3。谓词交叠分用交集大小除以两集合大小几何平均，音频侧谓词来自生成式字幕的逻辑式。编码器参数在两段均保持冻结，只有投影权重与温度系数参与更新，避免灾难性遗忘并保持参数高效。

### 逻辑改写如何保住原意又加入区分细节

解析器把查询映射为三元组 \(\phi_{0}\)、\(\phi_{+}\) 与 \(\phi_{-}\)，其中正向丰富补充音色、节奏、空间与强度细节，反向对比保留同一声源但改变关键声学维度。解析分两遍，先用依存弧映射出候选谓词，再在音频谓词词表中做精确匹配、词形还原与编辑距离不大于 2 的软匹配。若两遍后谓词集合为空，则触发回退规则，把根动词与其直接宾语提升为一元谓词，保证任意输入至少含一个谓词。

不变谓词集定义为三者交集，当交集为空则回退为初始查询的谓词集，确保核心语义不丢失。属性算子以合取引入新属性，关系算子引入二元时空关系，否定算子注入显式否定谓词。所有算子都被约束保留不变集，这是与无约束扩写的本质区别。动词化器把逻辑式填入预设句式模板，否定谓词统一后置并用转折连接词拼接。

为理解谓词从何而来，需要查看音频谓词词表的构成。该词表从训练标注中按频次不小于 5 抽取并经人工整理，总计 642 个，覆盖声音事件名词、声学属性、空间关系、时间关系、强度与否定目标六类。下图按类别展示各组数量，有助于判断常见事件与稀有属性的覆盖差异。

[![原论文 Figure 5：Distribution of predicate vocabulary Vaudio across six semantic categories.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f418b8c32c62/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f418b8c32c62/figure-4.png)

*论文图 4：谓词词表按六类语义划分的数量分布，声音事件名词占据主体（原论文 Figure 5）。*

该柱状图中横轴为谓词类别，纵轴为谓词个数。声音事件类柱最高，标注为 312 个，声学属性类为 148 个，空间类为 54 个，时间类为 38 个，强度类最低为 29 个，否定目标类为 61 个。长尾分布说明常见事件易被覆盖，稀有属性容易触发回退，这直接关联后文 5.1% 的回退率与失败案例。搜索目标在正向靠近、负向远离与枢轴一致性之间权衡，束搜索在达到深度或前沿无可行候选时停止。

### 主评测在何种口径下取得一致提升

#### 评测口径与模态间隔的可视化

评测固定在文本到音频方向，Clotho 包含 4,981 个片段与 1,045 条测试查询，AudioCaps 包含 46,000 个片段与 975 条测试查询，指标为 R@1、R@5、R@10、R@50 与 mAP@10，数值越大越好。显著性采用逐查询首位是否命中的配对检验，界限为 \(p\lt 0.05\)。对照覆盖冻结的 CLAP、LAION-CLAP 多变体与 Pengi，以及仅适配与去掉逻辑的变体，使逻辑搜索的增量可以被单独隔离。

为直观呈现模态间隔，原文把配对文本与音频嵌入投影到二维平面，并用连线标出本应对应的配对。左子图对应处理前，右子图对应本文方法处理后，横轴为 UMAP 第一维，纵轴为 UMAP 第二维，蓝色与红色分别表示两种模态的点云。下图是这次收到的官方像素，应结合坐标与连线长度阅读。

[![原论文 Figure 2：Paired inputs are passed through the pretrained models of LAION-CLAP \[25\], and the resulting…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f418b8c32c62/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f418b8c32c62/figure-1.png)

*论文图 1：左右并列的跨模态嵌入二维投影，左分散右聚合，连线表示配对关系（原论文 Figure 2）。*

左侧子图显示蓝色点云集中在横轴 0 至 15 区间，红色点云集中在 35 至 50 区间，中间由细长黑线跨接，配对距离很长。右侧子图经处理后，两片点云在横轴 10 至 40 区间连成椭圆并在 20 至 30 附近交叠，连线大幅缩短。这种从分离到交叠的变化说明方法缩小了几何距离，但并不能单独证明语义完全正确，还需下文召回率佐证。

#### 不同训练目标与定性对照

第二段不同训练目标的比较固定在 Clotho 与 LAION-CLAP 上，列出二元对比、三元组、间隔排序、仅适配与完整方法的 R@1 与 mAP@10。该比较用于判断逻辑对比项是否在批内对比学习之外带来额外增益，所有行均在同一划分与同一指标下报告，便于逐行对照。

| Loss | R@1 | mAP@10 |
| --- | --- | --- |
| Binary contrastive (BCE) | 13.6 | 25.9 |
| Margin ranking loss | 17.1 | 28.7 |
| Triplet loss | 19.4 | 31.2 |
| FORTE (align only) | 19.7 | 31.9 |
| FORTE | 20.4 | 32.5 |

逐行比较可见二元对比损失对应 R@1 为 13.6 与 mAP@10 为 25.9，间隔排序损失对应 17.1 与 28.7，三元组损失对应 19.4 与 31.2，仅适配变体对应 19.7 与 31.9，完整方法对应 20.4 与 32.5。InfoNCE 明显高于成对目标，而在批内对比上叠加逻辑项仍有提升，说明增益不只来自批内负样本，还来自改写后查询施加的结构约束。

四组查询的前 5 对照按行展示人物说话、空走廊脚步声、金属屋顶雨声与机器嗡鸣，每组左侧为冻结模型结果，右侧为完整方法结果，中间标注从初始式到最优式的改写。绿色边框表示正确匹配，红色边框表示错误匹配，第四行另标词表外谓词，便于观察成功与失败的边界。下图为官方像素，应按行核对边框颜色。

[![原论文 Figure 3：Top-5 retrieval comparison on Clotho (LAION-CLAP backbone vs.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f418b8c32c62/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f418b8c32c62/figure-2.png)

*论文图 2：四组查询的基线前五与方法前五对照，含逻辑式改写与正误边框（原论文 Figure 3）。*

第一行查询人物说话的最优式加入安静属性与否定喊叫，方法侧五个均为绿色正确，基线侧仅第三位为绿色，其余 4 位误检为喊叫或人群声。第二行查询空走廊脚步声的最优式加入安静、空旷与空间关系，方法侧四个为绿色，仅第四位为红色。第三行查询金属屋顶雨声的最优式加入金属屋顶关系，方法侧前 4 位均为绿色，仅第五位为红色。第四行为失败案例，查询含词表外 electrical，方法侧与基线侧各仅一个绿色，表明锚查找退化后重排无法补偿。

### 三段增量、锚来源与解析器质量的代价

#### 锚来源是否引入循环论证

锚来源的比较固定在 Clotho 与 LAION-CLAP 上，列出无锚、循环代理、音频锚库与 Oracle 上界 4 种条件的嵌入距离与 R@1，距离越小越好，R@1 越大越好。该比较检验锚库是否在不使用检索池自身输出的前提下提供更接近真值的代理目标，避免循环论证。

| Anchor source | ∥ˆe+𝑎−𝑓𝐴(𝑎+)∥2 ↓ | R@1↑ |
| --- | --- | --- |
| No anchor (pivot only) | — | 18.3 |
| R0 top-1 (circular)† | 0.81 | 18.0 |
| Anchor bank B (ours) | 0.54 | 19.8 |
| Oracle 𝑓𝐴(𝑎+) | 0.00 | 21.3 |

逐组比较可见无锚对应 R@1 为 18.3，循环代理距离为 0.81 但 R@1 反降为 18.0，音频锚库距离为 0.54 且 R@1 为 19.8，Oracle 距离为 0.00 且 R@1 为 21.3。当基线首位出错时，用其自身做锚会把搜索带偏，效果不如不用音频锚。锚库按谓词分层索引训练集嵌入，弥补了一半到 Oracle 的差距，剩余差距为查询时拿不到真值的理论上限。

#### 重排增益与描述噪声的上限

重排效果的比较固定前两段开启，列出不重排、两种描述模型与真值标题 4 种条件下的 R@1、R@5、mAP@10 与增量。该比较隔离第三段的边际贡献，并用量化差距揭示描述质量对谓词一致性的制约，同一划分与同一指标下逐项对照。

| Caption source | R@1 | R@5 | mAP@10 | ΔR@1 |
| --- | --- | --- | --- | --- |
| No re-ranking (S1+S2 only) | 19.6 | 45.1 | 31.1 | — |
| Pengi [4] | 20.4 | 46.3 | 32.5 | +0.8 |
| [Second captioner] | 20.1 | 45.9 | 32.1 | +0.5 |
| Oracle (ground-truth) | 21.3 | 47.8 | 33.9 | +1.7 |

逐项比较可见不重排对应 R@1 为 19.6 与 mAP@10 为 31.1，Pengi 描述对应 20.4 与 32.5 且增量为 +0.8，第二种描述模型对应 20.1 与 32.1 且增量为 +0.5，真值标题对应 21.3 与 33.9 且增量为 +1.7。重排稳健但对噪声敏感，真值上限几乎等于第二段的全部贡献，说明描述质量是当前最具潜力的短板，而非训练目标本身的缺陷。

#### 解析器超参数与单调性

解析器质量的比较基于 500 条人工标注查询，列出基础模型、加入音频词表约束与领域微调三档的精确匹配、谓词对齐、回退率与下游 R@1。每一档均为上一档的严格超集，用于验证分布偏移是否真实存在，以及词表约束与领域数据能否逐级恢复精度。

| Parser variant | EM (%) | PA (%) | FB (%) | R@1 |
| --- | --- | --- | --- | --- |
| Flan-T5-XXL (uncond.) [21] | 54.2 | 61.3 | 9.8 | 18.1 |
| + Vaudio conditioning | 63.8 | 70.1 | 7.4 | 19.3 |
| + domain FT on Clotho (ours) | 71.4 | 77.6 | 5.1 | 20.4 |

逐档比较可见基础模型对应精确匹配为 54.2%、谓词对齐为 61.3%、回退率为 9.8% 与 R@1 为 18.1，加入音频词表约束后对应 63.8%、70.1%、7.4% 与 19.3，领域微调后对应 71.4%、77.6%、5.1% 与 20.4。下游 R@1 随解析质量单调上升，总增益 2.3 个百分点完全来自解析改进，表明解析器是一阶决定因素。

超参数曲线的比较固定在 Clotho 与 LAION-CLAP 上，分左中右三子图展示系数随取值变化的 R@1 均值，横轴分别为不同范围，纵轴均为 Clotho R@1，阴影为 3 随机种子的正负 1 倍标准差，虚线标出默认值。下图为官方像素，应分开阅读 3 条曲线的峰位与跌落幅度。

[![原论文 Figure 4：R@1 on Clotho (LAION-CLAP) as a function of λ (left), β(centre), and α(right).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f418b8c32c62/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/f418b8c32c62/figure-3.png)

*论文图 3：三个超参数取不同值时检索命中率均值曲线与正负一倍标准差带（原论文 Figure 4）。*

左子图在 1.0 处达到峰值约 20.4，中子图在 0.5 处达到峰值约 20.4，右子图在 0.3 处达到峰值约 20.4 后向 1.0 快速跌至约 17.2。三者的波动范围分别为 2.2、1.5 与 3.2 个百分点，其中重排权重最敏感，取值在 0.2 至 0.5 区间时权衡最好。较小取值利用不足，较大取值过度依赖粗粒度谓词匹配，都会削弱细粒度区分。

### 边界、失效模式与复现前提

失效并非均匀分布，原文按 1,045 个 Clotho 测试查询统计三类模式。词表外谓词占 5.1%，平均 R@1 变化为 +0.0，缓解路径是扩展音频事件本体。抽象非声学查询占 3.4%，平均变化为 +0.0，一阶逻辑难以表达意向性与现象学概念。声学同音异义事件占 4.2%，平均变化为 −0.3，即使谓词正确也难以区分键盘打字与硬面雨声，其余 87.3% 查询平均提升 +4.2。此处占比是受影响查询数占 1,045 的构成比，变化值是该组内相对冻结 LAION-CLAP 的平均差，而不是全集平均，因此不能把组内零提升直接等同于全集无效。

#### 跨分布迁移与时延形态

跨数据集迁移显示分布偏移的代价。在 AudioCaps 训练并在 Clotho 测试时，完整 FORTE 的 R@1 为 18.6，高于同划分冻结 LAION-CLAP 的 16.75，但低于域内完整 FORTE 的 20.4。反向在 Clotho 训练并在 AudioCaps 测试时，完整 FORTE 的 R@1 为 37.1，高于同划分冻结 LAION-CLAP 的 34.69，但低于域内完整 FORTE 的 38.2。FORTE 无逻辑结构对照分别为 17.2 与 35.8，说明结构化搜索的增量独立于扩写本身。谓词覆盖差异与投影对训练分布的过拟合是主要原因，训练数据更多样的骨干差距更小。跨域增益仍为正，但幅度收窄，不能把合并趋势误读为逐组同等提升。

时延分模式报告，中位数加减标准差单位均为 ms，索引时间为一次性离线开销单位为 min。冻结 CLAP 查询为 10 ± 3 ms，离线缓存 FORTE 为 12 ± 5 ms，在线窄束 FORTE 为 13 ± 1 ms 且 R@1 为 19.8，在线宽束 FORTE 为 13 ± 7 ms 且 R@1 为 20.4。全部时延在单张 40 GB 显存加速卡上以 1,000 个查询测得，离线在查询时与冻结模型成本相同。在线窄束每查询中位数增加 2 ms，主要来自 9 次文本编码器调用。宽束恢复离线精度，代价是额外 1.7 ms，构成可调的精度与时延折中。

#### 重排增益与字幕噪声边界

阶段三的增益需要在阶段一与阶段二保持开启的条件下理解。在 Clotho 同一划分上，以 LAION-CLAP 为骨干且前两段保持开启时，无重排基线 R@1 为 19.6，采用生成式字幕的完整 FORTE 达到 20.4，增量为 +0.8。另一字幕模型为 20.1，增量为 +0.5，说明增益不是单一字幕分布的偶然产物。以人工真值字幕替代生成字幕时达到 21.3，增量为 +1.7，直接量化了字幕误差的代价。重排只在推理时融合谓词交叠分，不改变已训练的投影权重，因此属于融合步骤而非检索训练目标。

#### 复现边界与资源说明

复现前提需要如实说明。训练数据划分、超参数、投影结构与解析器构造均已披露，可按 1,045 与 975 查询规模复现 R@K 与 mAP@10 的查询级平均。投影训练在单卡上分别约需 3.5 小时与 1.2 小时，离线搜索预计算约需 10 min。所给材料可见附录第 6 至第 12 节的实现细节、提示模板、语法规则与扩展实验，代码与模型权重原文写明接收后公开，所给材料未见有效下载资源，因此不能声称已公开或可直接运行。未做人工听测，均为自动指标，试听时应以冻结模型与完整方法在相同查询下的前 5 对照为准，不宜凭波形缩略图推断音质。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长，统一嵌入维度为 512 维，投影模块输入输出均为 512 维
- **训练与评测数据**：Clotho 含 4,981 个片段与 1,045 个测试查询，AudioCaps 含 46,000 个片段与 975 个测试查询，解析器领域微调用 2,000 对标注
- **算力与训练耗时**：全部实验在单张 A100 40 GB 上完成，AudioCaps 训练约 3.5 小时，Clotho 训练约 1.2 小时
- **核心超参数与配置**：束宽深度离线为 5 与 4，在线为 3 与 2，可行阈值为 0.2，权重取 1.0 与 0.5 与 0.1 与 0.3，批大小为 128 与 256
- **推理速度与部署开销**：离线缓存后查询约 12 ± 5 ms，在线窄束约 13 ± 1 ms，宽束约 13 ± 7 ms，冻结骨干约 10 ± 3 ms
- **开源产物与协议状态**：原文写明代码与模型权重将在接收后公开，所给材料未见可下载链接，当前不能作为已公开使用
- **附录与补充材料要点**：所给材料包含提示模板与动词化模板，两遍解析规则与回退规则，跨数据集与批量大小与网络深度的扩展实验

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Clotho 上 LAION-CLAP 最强变体 D 的 R@1 为 16.75%，完整 FORTE 达 20.4% 高 3.65 个百分点且报告 p<0.05，AudioCaps 从 34.69% 升至 38.2%。

- 核心优势：三阶段直接消融显示 S1+S2 无重排为 19.6% 全开为 20.4% 重排带来约 0.8 个百分点，且解析精度提升单调带动 R@1 从 18.1% 经 19.3% 至 20.4%。

- 核心优势：全程仅更新约 1.05M 参数不足冻结骨干 0.65%，并在单张 A100 上给出骨干 10±3 ms 离线 12±5 ms 在线 13±1 ms 的中位时延实测。

- 主要短板：Table1 中 LAION align only 为 17.4% 而 Table2 同名行为 19.7% 相差 2.3 个百分点原文未澄清口径，Table7 系统行标注亦与可比行存在出入。

- 主要短板：表外谓词占 5.1% 增益为零抽象查询占 3.4% 增益为零声学易混占 4.2% 反降 0.3 个百分点，跨数据集增益由 3.65 缩至 1.85 个百分点。

- 主要短板：摘录中未见可达代码与权重链接仅称接受后释放，当前无可验证官方 HTTPS 资源且未贡献新数据集。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
