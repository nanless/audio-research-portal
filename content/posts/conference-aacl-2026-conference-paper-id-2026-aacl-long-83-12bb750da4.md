---
title: "Cantus: Toward Pedagogical Feedback Generation for Sight-Singing Learning"
date: 2026-11-28
draft: false
description: "针对视唱教学中孤立打分无法给出可执行诊断的问题，Cantus 以演唱音频加 MIDI 乐谱为输入经教学锚定的误差表示引导大语言模型生成三维度评分与评语加练习建议，在 1,003 个真实样本上取得 0.43 平均绝对误差与 55.70% 综合判定准确率及人工评测三项最高分，代价是细粒度错误诊断绝对值仍偏低且学习增益仅由短期小样本验证。"
tags: ["基准测试", "数据集", "多模态学习", "歌唱技能与音准质量评估"]
categories: ["aacl-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从只给分数到给出练法：Cantus 视唱反馈生成解读"
paper_digest_original_title: "Cantus: Toward Pedagogical Feedback Generation for Sight-Singing Learning"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.83"
paper_digest_workbench_source_sha256: "feb90135ee3853c7e2cc173281875dcf3d3d68d890f03cc0c0b61f2d9afc0331"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.aacl-long.83/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.aacl-long.83.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "歌唱技能与音准质量评估"
paper_digest_score: 6.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对视唱教学中孤立打分无法给出可执行诊断的问题，Cantus 以演唱音频加 MIDI 乐谱为输入经教学锚定的误差表示引导大语言模型生成三维度评分与评语加练习建议，在 1,003 个真实样本上取得 0.43 平均绝对误差与 55.70% 综合判定准确率及人工评测三项最高分，代价是细粒度错误诊断绝对值仍偏低且学习增益仅由短期小样本验证。"
paper_digest_reader_sections: [{"heading":"只给分数为何教不会视唱：从孤立评测到可执行反馈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"Cantus 如何把演唱音频与乐谱一起变成教学建议","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"误差表示模块如何让语言模型看见唱错的位置","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"生成与打分约束如何联合训练及推理时如何取舍","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"多维评测与人工听感是否一致：主结果与学习成效","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"三处关键设计各自带来多大增益与何时显现代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证的部署条件与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["School of Computer Science, South China Normal University"],"name":"Jiale Chen"},{"affiliations":["School of Computer Science, South China Normal University"],"name":"Xuelian Dong"},{"affiliations":["School of Music, South China Normal University"],"name":"Yubing Chen"},{"affiliations":["Musicology Department, China Conservatory of Music"],"name":"Yongxin Hu"},{"affiliations":["School of Artificial Intelligence, Guangdong Polytechnic Normal University"],"name":"Wenxiu Xie"},{"affiliations":["School of Computer Science, South China Normal University"],"name":"Tianyong Hao"}]
paper_digest_abstract_sha256: "b79592ced53bba00235a800d3bb521cebe5b3b6be6e4195d69a36cd00abfb6d0"
paper_digest_sidecars: {"citation.bib":{"sha256":"386afd8d5522efa470f94195dfe49628d85872bebee2d2ca06c8ec3606bf7c7f","url":"/audio-research-portal/client/papers/2026-11-28/conference-12bb750da4040af0c070c06c/citation.bib"},"citation.json":{"sha256":"66fedeca9d15c650ffb11f1449b50c60fb3d74e501fb00dfa3ee12b03ba578be","url":"/audio-research-portal/client/papers/2026-11-28/conference-12bb750da4040af0c070c06c/citation.json"},"citation.ris":{"sha256":"28c99afa71ce5b48906999041f4e26b8565cae0b252f7cfacc3537621d203f91","url":"/audio-research-portal/client/papers/2026-11-28/conference-12bb750da4040af0c070c06c/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"05317194b4e81f61cd7ae8d9e79c96dd2af56a69bf61b0b32ef42339ddf7eb78","url":"/audio-research-portal/client/papers/2026-11-28/conference-12bb750da4040af0c070c06c/rethink-context.json"}}
paper_digest_paper_id: "conference:aacl:2026:conference-paper-id:2026.aacl-long.83"
paper_digest_source_kind: conference
paper_digest_conference_id: "aacl-2026"
paper_digest_conference_name: "aacl-2026"
paper_digest_doi: "10.18653/v1/2026.aacl-long.83"
paper_digest_conference_doi: "10.18653/v1/2026.aacl-long.83"
paper_digest_conference_record_url: "https://aclanthology.org/2026.aacl-long.83/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.aacl-long.83.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0324f4229db45c78d54f4b34e285ce4eb6388862e5aff21dd9b3fe96c265c7b4"
paper_digest_api_reader_plan_sha256: "b736b6ad312627804b1383324c304c29feda0b053700fb2cd8e57c22b5803b20"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c259e1a0f9c8f16f54eff14ebe92c98602e651edc5ecb23b3875cf43c192d9a8"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "3865673b7a8a7d16b7025dd3626b6150dcdeddcaaa0ee91459d432e204f8b676"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2faf0642e10ca6bc70cc2ee097abfcc0098674aefae2eafa51a4b0238aa9654c"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c132c125f545cb784fd006e54fed23644ea9a2952f593623e26a3a118f46d38d"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.singing-skill-evaluation","label":"歌唱技能与音准质量评估"}]
paper_digest_primary_method: "多模态学习"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 从只给分数到给出练法：Cantus 视唱反馈生成解读

> 英文题目：*Cantus: Toward Pedagogical Feedback Generation for Sight-Singing Learning*

> 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.83`
> DOI：`10.18653/v1/2026.aacl-long.83`
> Track：AACL 2026 Long




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.83/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.83.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [歌唱技能与音准质量评估](/audio-research-portal/papers/?concept=task.singing-skill-evaluation)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)；[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.0/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 6.1/10 | 清晰度 5.0/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Jiale Chen：School of Computer Science, South China Normal University
- Xuelian Dong：School of Computer Science, South China Normal University
- Yubing Chen：School of Music, South China Normal University
- Yongxin Hu：Musicology Department, China Conservatory of Music
- Wenxiu Xie：School of Artificial Intelligence, Guangdong Polytechnic Normal University
- Tianyong Hao：School of Computer Science, South China Normal University

## 📌 核心摘要

**问题与瓶颈：** 视唱学习要求学习者在有限准备后依据给定乐谱完成无伴奏演唱，系统需以人声音频与对应乐器数字接口 (Musical Instrument Digital Interface, MIDI) 乐谱为输入，输出音高、节奏与音乐流畅性 3 个维度评分及可执行评语与练习建议。现有主流路线聚焦孤立子任务，如基于卷积循环网络的音高对齐、基于光学乐谱识别对照的打分流水线，以及规则、卷积与 Transformer 评分模型，只能给出标量分数而无法定位具体错误。通用视觉大语言模型虽能生成流畅文本，但缺乏乐谱对齐的细粒度音乐理解，少样本提示仍总体判断准确率偏低。根本困难在于高质量教学反馈标注依赖专家且成本高，而人声信号与符号乐谱的融合及面向学习者的推理生成尚未解决，课堂人数多与课后缺指导进一步放大对实时个性化反馈的需求。

**核心思路与方法架构：** 与最接近的流水线评分基线相比，Cantus 保留视觉编码与大语言模型生成链路，新增教学 grounded 误差表示模块与辅助打分约束以显式建模演唱与乐谱差异。单条样本沿如下链路处理：原始人声与 MIDI 经 PrettyMIDI 与 Librosa 转为演奏序列 xest 与参考序列 xref，经时移与八度转调对齐后可视化为二维特征图 I，由对比语言图像预训练编码器 (Contrastive Language-Image Pre-training, CLIP) 编码。两路序列各经核尺寸为 7 的一维卷积、批归一化与 ReLU 得到局部特征，再转置为帧级词元并经共享潜空间投影与可学习位置嵌入得到对齐前表示。估计序列作查询、参考序列作键值经多头交叉注意力得到对齐上下文，与原始帧差拼接后经层归一化与前馈投影及 GELU 得到误差特征，再经 Dropout 与步长为 2 的时域平均池化压缩为短序列。该序列经适配器投影为 q，与 I 及指令提示共同条件化 Qwen-3.5 系列大语言模型，自回归生成含评分描述、评语与练习建议的统一文本。训练以生成负对数似然与三维分数均方误差联合优化，权重均为 0.5，推理时丢弃打分头以避免额外开销。冻结与更新边界按变体区分，♢ 表示冻结大语言模型作解码器，□ 表示使用低秩适配 (Low-Rank Adaptation, LoRA) 训练大语言模型。

**关键实验与核心代价：** 在自建 MIVO 数据集 8:1:1 且同学生不跨划分的条件下，评测覆盖语言质量、打分质量与总体判断三类指标。原文报告 Cantus Qwen-3.5-2B ♢ 变体平均绝对误差 (Mean Absolute Error, MAE, 越低越好 ↓) 为 0.43，低于流水线 Transformer 基线的 0.52，总体判断准确率 (Judge Accuracy, Judge Acc., 越高越好 ↑) 为 62.03，高于少样本 ERNIE-4.6-Turbo-VL 的 27.85，语义相似度 BERTScore 为 75.80，高于该基线的 71.61。同一表格中该变体点准确率 Point Acc. 为 55.70 而样本准确率 Sample Acc. 为 80.59，违背样本全对才算对故样本准确率不应高于点准确率的定义，原文如此报告，存在字面算术出入，原文未解释。正文同时称该变体总体判断准确率为 55.70%，与表中 62.03 不一致，原文未解释。人工评测由 5 位具视唱教学背景的专家在正确性、有用性与具体性三维打分，Cantus 得 3.5、3.3 与 3.4，均高于所列通用多模态大语言模型。关键消融显示去掉打分约束后点准确率从 80.59 降至 71.73，去掉误差表示后总体判断准确率降至 44.30，去掉特征图后 BERTScore 降至 67.67。代价方面，训练在单张 24 GB 显存的 NVIDIA RTX 4090D GPU 上进行 30 个轮次，原文未披露推理时延、吞吐或实时系数。

**适用边界与深读导览：** 结论成立前提为真实教学场景采集的 1,003 个样本、1,003 对音频与 MIDI 配对及专家三维 0 到 5 分标注，聚焦单次演唱的音高与节奏偏差，未覆盖表情处理、情感表达、风格诠释与自信度等高层音乐因素，也未建模长期进步与个体习惯。一周对照用户研究仅含 24 名初学者且练习时长受控，推广至课堂部署与实时反馈仍缺延迟与鲁棒性验证，图 1 称实时反馈模型但无实测延迟证据。深读可查下方方法概述和架构中误差表示公式与训练目标，实验结果中定量对照与消融表，以及局限与问题中对表格出入与未验证场景的归纳。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 只给分数为何教不会视唱：从孤立评测到可执行反馈

视唱学习要求学习者在有限准备时间内依据给定乐谱完成无伴奏演唱，并在此过程中形成对每个音符的音乐感知。对初学者而言，及时而有针对性的教师反馈尤为关键，有助于建立音高敏感性，形成准确的音程感知，并在练习中尽早发现并纠正错误。然而在大班教学中，教师难以对每位学生给予个别关注，课后自练时又缺乏及时指导，音准与节奏感知不稳的学习者往往难以自行定位问题。

已有研究多聚焦孤立环节，例如基于卷积循环网络的音高对齐方法，以及经光学乐谱识别得到参考序列再与转录音符序列对比打分的 SingMaster 系统。这类做法通常只覆盖转录、对齐或跟谱中的一段，只能输出标量分数，无法说明错在何处，也难以提供面向下一步练习的步骤化诊断，因而在真实课堂与自练场景中可用性受限。

为看清仅输出分数与给出可执行建议的差异，可对照下图左右两路闭环阅读。左侧为传统错误检测模型的练习回路，右侧为 Cantus 反馈模型的练习回路，请注意两路在乐谱呈现、学生演唱与模型返回顺序上的对应关系，以及粉色分数框与黄色分数加文字框在信息量上的差别。

[![原论文 Figure 1：Illustration of the difference between our realtime feedback model Cantus and vanilla model in…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2fc87c1f33f6/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2fc87c1f33f6/figure-1.png)

*论文图 1：左右对照的视唱练习闭环：仅输出分数与同时给出分数加文字建议的差异（原论文 Figure 1）。*

左侧乐谱与演唱音频送入模型后，仅返回音高 2 分、节奏 4 分与流畅度 3 分的条形分数，学生图标头顶问号表示仍不知如何改进。右侧在相同三项分数之外追加一段文字诊断，指出整体音高可接受但个别音不稳，建议多练习四度与五度之间的转换，学生图标头顶灯泡表示获得行动方向。本文把任务定义为输入学习者波形 \(x_a\) 与对应 MIDI 乐谱 \(x_m\)，由模型 \(f\) 生成统一文本 \(\hat{y}\)，内含分数描述、评语与练习建议，覆盖音高、节奏与音乐流畅度 3 个维度。

### Cantus 如何把演唱音频与乐谱一起变成教学建议

与最近的分阶段做法相比，Cantus 保留演唱音频与符号乐谱双输入，但不再沿用先转录再比对打分的割裂路线。改动核心在于引入教学锚定的误差表示模块来显式建模演唱与乐谱的差异，并以大语言模型统一生成分数描述、评语与练习建议。系统另将对齐后的序列可视化为二维特征图送入视觉编码器辅助全局结构理解，训练期以辅助打分约束正则化表示空间，推理时则丢弃打分头以避免额外开销。信号规格方面，原文仅说明使用 PrettyMIDI 与 Librosa 作预处理并补偿时间偏移与八度移调，未披露采样率、帧长、步长、码率与特征维度数值。

#### 双路输入与总体走向

为把握从双路输入到统一文本的完整走向，可沿箭头阅读下图上半总体结构与下半误差模块细节。上半示意音频与记谱如何经序列转换与特征图汇入误差模块再进入反馈生成，下半展开卷积、注意与池化如何压缩差异，虚线框则示意两项损失如何联合优化。

[![原论文 Figure 2：Overall architecture of Cantus.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2fc87c1f33f6/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2fc87c1f33f6/figure-2.png)

*论文图 2：Cantus 双路输入到统一反馈的总体结构与误差表示细节（原论文 Figure 2）。*

上半总体结构中，音频经 Audio2Seq 转换，记谱经 Midi2Seq 转换，中间一路特征图，3 路共同送入教学锚定的误差表示模块。压缩后的隐序列经适配器注入教学反馈生成部件，输出包含三项分数与评语的文本，右侧示例给出音高 3 分、节奏 5 分与流畅度 4 分并建议练习四五度转换。下方虚线框标示总损失由生成损失与打分损失相加。下半细节中，两路序列经一维卷积、批归一化、激活与线性加位置编码，以估计序列为查询、参考序列为键值作交叉注意，再拼接原始帧差，经线性、层归一化、激活、丢弃与步长为 2 的平均池化压缩为短序列。

#### 数据规模与标注形态

为理解训练与评测的现实基础，可先看 MIVO 数据集的体量与标注构成。下表列出样本数、音符数、音频时长与评语词数，以及模态与多维分数维度的划分，有助于判断结论适用的学习者覆盖范围，也为后续划分比例与专家标注流程提供数量锚点。

| Category | Value |
| --- | --- |
| Total Samples | 1,003 |
| Total Musical Notes | 29,507 |
| Total Audio Duration (s) | 20,321 |
| Total Review Words | 58,857 |
| Modality | Audio + MIDI + Text |
| Annotation Types | Text + Multi-dimensional Scores |
| Scoring Dimensions | Pitch, Rhythm, Musical Fluency |

1,003 个真实练习样本对应 29,507 个音符与 20,321 秒音频及 58,857 个评语词，每样本均含音频加 MIDI 加文本，标注含文字加多维分数，维度为音高、节奏与音乐流畅度。数据覆盖不同熟练度学习者的常见音高不稳与时间偏离，采集自真实教学场景并由 5 位有经验的视唱专家交叉核对，以讨论解决分歧，保证评语与分数的教学可靠性。

### 误差表示模块如何让语言模型看见唱错的位置

原始音频与 MIDI 输入先经标准工具转为结构化序列，记为演奏侧 \(x_{est}\) 与参考侧 \(x_{ref}\)，并补偿时间偏移与音高差异含八度移调，最终对齐序列被可视化为二维特征图 \(I\) 供下游使用。每路序列经核尺寸为 7 的一维卷积加批归一化加激活映射为局部特征，维度为 \(d\) 乘 \(L_s\)，转置后得帧级 token 序列，每 token 编码短时邻域而非单点数值。原文未披露 \(d\) 与 \(L_s\) 的具体取值，故 1 秒样本无法换算为具体帧数，只能描述形状变化趋势。

经线性投影加可学习位置嵌入得到统一隐序列后，模型以估计序列为查询、参考序列为键值作多头交叉注意得到上下文，使每个估计时刻都能关联相关参考时刻，同时保持估计序列的时序组织。除交叉注意表示外，模型显式保留原始帧差，将估计特征、上下文与帧差拼接，再经前馈投影与丢弃及步长为 2 的时序平均池化得压缩表示，保留局部声学结构与跨序列差异模式，突出下游反馈所需的偏离信息。

为直观理解对齐后的差异形态，可对照下图 8 秒叠加曲线阅读。绿色阶梯为 MIDI 轮廓，蓝色细线为演唱音高，请注意横轴时间以秒为单位、纵轴音高以 MIDI 音符号数表示，以及中段空白断裂与右侧尖峰分别对应的停顿与瞬时偏离。

[![原论文 Figure 5：Example of the two-dimensional audio-MIDI feature map.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2fc87c1f33f6/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2fc87c1f33f6/figure-5.png)

*论文图 5：演唱音高与参考 MIDI 轮廓在 8 秒内的叠加对照示例（原论文 Figure 5）。*

横轴为时间 0 到 8 秒，纵轴为音高 63 到 76，多数时段蓝色细线紧贴绿色阶梯，表明跟踪基本准确。中段 4 秒到 5.5 秒附近出现多处断裂空白，对应停顿或检测缺失，6.3 秒附近蓝色尖峰冲高至 76 附近示意瞬时偏离，右侧 7 秒后两线再度贴合。整体呈现真实练习中的音高不稳与时间偏离，图例注明音高偏移为加 0 与左右裁剪为 10 与 13，为误差模块提供了可学习的帧级差异来源。

### 生成与打分约束如何联合训练及推理时如何取舍

#### 条件注入与统一文本生成

压缩表示经适配器投影形成条件向量 \(q\)，与指令提示 \(x_{instr}\) 及二维特征图 \(I\) 一同送入多模态大语言模型。适配投影可写成 \(q=W_{p}\hat{Z}+b_{p}\)，把压缩后的差异序列映射为语言模型可读的软提示，避免把原始波形数值直接送入语言模型。特征图由 CLIP 编码器编码，条件向量作为附加软提示单元参与生成，三者分工明确又相互补充，为后续三段式输出提供统一依据。

指令提示约束输出结构，特征图提供全局乐谱结构，条件向量携带帧级差异信号，这种组合弥补纯文本提示难以携带细粒度演唱差异的不足。模型按自回归方式输出统一文本，依次拼接分数说明、评语与后续练习建议，3 段内容共享同一条件，避免分数与建议脱节。统一分布按 \(P(\hat{y}\mid q,I,x_{instr})\) 逐词连乘建模，训练以交叉熵逐词比对参考文本，促使文字紧扣已识别的演唱差异与教学意图。

#### 打分头的结构与辅助作用

训练期另设轻量打分头，对压缩表示作 \(\sigma\) 形映射并重缩放到 0 到 5 分，独立预测音高、节奏与音乐流畅度三维分数。打分头可写成 \(\hat{s}=\sigma(W_{s}\hat{Z}+b_{s})\)，输出先压缩至 0 到 1 区间再放大至教学常用量程。以均方误差比对人工评分，该分支仅作辅助约束，用以正则化表示空间，促使定量评分与文字反馈保持一致，极端输入也不会溢出量程。

该打分分支在推理时被丢弃，以避免额外前向开销与潜在冲突，实际输出完全由语言模型生成部分决定。这种取舍使训练期多一路数值监督而推理期保持单一路生成，既利用人工评分稳定表示学习，又不让两个输出头在部署时相互牵制。论文明确该头只约束表示，不参与最终文本生成，因而不会改变生成主路的输入形态。

#### 训练目标、基座与推理边界

全文目标为生成损失与打分损失加权求和，两项权重均取 0.5。生成损失为参考文本的负对数似然，打分损失为三维分数均方误差的平均，等权组合使文字流畅性与数值一致性得到兼顾。生成基座采用 Qwen-3.5 系列 0.8B 与 2B 模型，对比冻结大语言模型作解码器与采用 LoRA (低秩适配) 微调两种模式，误差表示模块与适配器参与更新。

模型训练 30 轮，学习率为 \(5 \times 10^{-5}\)，在单张显存为 24 GB 的 NVIDIA RTX 4090D 上完成，附录给出权重取值的初步试验依据。信号预处理使用 PrettyMIDI 与 Librosa 工具，对时间偏移与八度转调等差异作补偿后可视化为二维特征图，再交由视觉编码器与误差表示模块处理。上游先以卷积核尺寸为 7 的一维卷积加归一化与非线性得到帧级单元，再加可学习位置编码保留时序。

上游估计序列作查询而参照序列作键值参与交叉注意，并拼接原始帧差后经前馈与步幅为 2 的均值池化压缩，保留局部声学结构与跨序列差异。推理时仅保留误差表示加适配器加大语言模型主路，二维特征图与压缩条件共同约束生成。论文未给出推理耗时与显存占用的实测数据，部署代价需自行实测。若某样本音高得 3 分而节奏得 5 分，模型先给出分数，再指出个别音不稳并建议围绕四度与五度转换练习，而非只给分数。

### 多维评测与人工听感是否一致：主结果与学习成效

数据集按 8:1:1 划分训练、验证与测试，同一学生样本只进入同一划分以避免泄露。评测分语言质量、打分质量与综合判定 3 类，含 BLEU、chrF、BERTScore、平均绝对误差、点准确率、样本准确率与综合判定准确率。点准确率要求单维误差不超过 0.5，样本准确率要求单样本三维同时达标，综合判定另要求 BERTScore 大于 0.6 且以去重系数惩罚全集重复模板，以抑制投机性通用回复。

#### 人工评测是否认可生成反馈

为检验流畅文本是否真正对准唱错位置，可先看由 5 位有视唱教学背景的评测者给出的三维度人工评分。下表对每种方法呈现匿名随机打乱后的正确性、实用性与具体性得分，阅读时请注意通用大模型分数流畅但人工分未必高的反差。

| Method | Correctness | Usefulness | Specificity |
| --- | --- | --- | --- |
| Qwen-3-VL-Flash | 2.8 | 3.0 | 3.1 |
| Qwen-3-VL-8B-Instruct□ | 2.3 | 1.6 | 1.3 |
| GLM-4.6V | 1.8 | 2.3 | 2.2 |
| Gemini-3.1-Pro | 2.2 | 2.6 | 2.4 |
| GPT-5.4 | 2.4 | 2.3 | 2.6 |
| Cantus (Qwen-3.5-2B) | 3.5 | 3.3 | 3.4 |

在当前展示的 6 行对比中，Cantus （Qwen-3.5-2B） 在正确性 3.5 分、实用性 3.3 分与具体性 3.4 分三列均为最高，相对次优的闪速版本高约 0.4 到 0.7 分。经 LoRA 微调的 8B 指令模型具体性仅 1.3 分，表明脱离乐谱差异建模的通用模型易给出泛化评语。原文另报告 Cantus 平均绝对误差为 0.43，综合判定准确率为 55.70%，而少量示例提示下的最佳基线综合判定仅 27.85%，变换器打分流程平均绝对误差为 0.52，但该完整大表本次未以结构化形式展示，此处仅转述原文报告数值。

#### 短期对照练习能否提升分数

为检验反馈能否转化为练习成效，下表对比 24 名具备基础演唱能力的新手在一周前后的 15 分制得分变化。实验组每天至少练习 15 分钟并获评语加练习建议，对照组仅按 MIDI 乐谱自练，阅读时请注意两组起点接近而增量不同的含义。

| Group | Pre-test | Post-test | ∆Score | Improvement |
| --- | --- | --- | --- | --- |
| CG | 6.28 | 6.56 | +0.28 | +4.46% |
| EG | 6.26 | 6.94 | +0.68 | +10.86% |

对照组由 6.28 分升至 6.56 分，增量为加 0.28 分，相对提升为 4.46%，实验组由 6.26 分升至 6.94 分，增量为加 0.68 分，相对提升为 10.86%，差异经显著性检验 p 小于 0.05。两组起点接近增强了可比性，但样本仅 24 人且干预仅一周，评分仍由三维各 5 分构成，未涉及长期保持与迁移，结论仅在该短期小样本前提下成立。

### 三处关键设计各自带来多大增益与何时显现代价

为剥离三处设计的各自贡献，原文对比完整 Cantus 与去掉打分约束、去掉误差表示模块及去掉特征图输入的变体。下表在点准确率、BERTScore 与综合判定准确率三列呈现结果，阅读时请注意方向均为越高越好，以及第二行箭头对方向的标注含义。

| Method | Point Acc. | BERTScore | Judge Acc. |
| --- | --- | --- | --- |
|  | ↑ | ↑ | ↑ |
| Cantus | 80.59 | 75.80 | 55.70 |
| w/o SC | 71.73 | 74.67 | 45.57 |
| w/o PGER | 74.68 | 76.00 | 44.30 |
| w/o FM | 75.53 | 67.67 | 51.90 |

完整模型点准确率为 80.59%，综合判定为 55.70%，均为当前展示四行中最高。去掉打分约束后点准确率降至 71.73%，综合判定降至 45.57%，表明分数监督有助于表示与文本一致。去掉误差表示后综合判定降至 44.30%，但 BERTScore 为 76.00%，略高于完整模型的 75.80%，说明流畅度可脱离准确诊断而存在，不能单看语言指标。去掉特征图后 BERTScore 降至 67.67%，综合判定为 51.90%，表明全局乐谱结构对连贯反馈仍有贡献。

为进一步看清细粒度错误定位能力，可阅读下组 F1 与精确率及召回率分组柱状对比。深绿色为 Cantus，其余三色为通用大模型，纵轴为得分以百分比表示，横轴为 3 组指标，阅读时请注意各组内柱高排序是否一致及精确率与召回率的平衡差异。

[![原论文 Figure 3：Comparison of fine-grained error diagnosis performance on the MIVO dataset.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2fc87c1f33f6/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/aacl-2026/2fc87c1f33f6/figure-3.png)

*论文图 3：细粒度错误诊断在 F1 与精确率及召回率上的分组柱状对比（原论文 Figure 3）。*

3 组指标中深绿色 Cantus 柱均为最高，F1 约为 23.41%，精确率约为 25%，召回率约为 22%，原文报告其 F1 高于 GPT-5.4 的 11.59% 与 ERNIE 系列的 6.89%。通用模型中 GPT-5.4 精确率相对较高而召回率偏低，呈高精确低召回形态。图例标注为 Qwen3-VL-8B 与 ERNIE-4.5，与正文所述 Qwen-3-VL-8B-Instruct 与 ERNIE-4.6 存在命名出入，原文未解释，阅读时以颜色对应关系为准。绝对值仍偏低，表明与人类专家仍有差距。

### 结论成立的前提、未验证的部署条件与复现核对

#### 能力边界与尚未验证的条件

当前框架主要关注音高与节奏准确性，对表现力乐句、情感传递、风格诠释与演唱自信等更高层音乐因素尚未深入建模。论文在局限部分明确列出这些因素，说明现有三维评分难以覆盖音乐表现的完整内涵。反馈基于单次会话分析，未建模学习者长期进步、个人习惯与个性化教学需求，未来计划探索纵向学习者建模与教师参与的迭代优化。

该方向强调多次练习的追踪与教师修正的引入，而非单次打分的一次性判断，以提供更自适应与以人为本的指导。当前结论成立依赖真实教学场景的独唱录音与对齐 MIDI 及专家交叉核对，未验证嘈杂教室、多人合唱、伴奏干扰、不同设备与实时交互下的稳健性。引用结论时应限定在独唱与安静练习场景，不宜直接推广到合唱或伴奏场景。

#### 诊断精度与学习效应的限定

细粒度诊断分数绝对值仍偏低，虽优于通用大模型但与人类专家仍有差距，学习效应验证仅为短期小样本，长期保持、迁移与不同熟练度泛化均未评测，不宜外推为普适教学增益。论文报告的诊断分数与一周对照实验均在限定条件下取得，样本量与时长有限，解读增益时须同时交代实验周期与对象起点。

对照组与实验组共 24 名大学生的划分及每日至少 15 分钟练习等条件，均需在引用增益时一并说明。实验组从 6.26 分升至 6.94 分，对照组从 6.28 分升至 6.56 分，相对提升分别为 10.86% 与 4.46%，显著性检验 \(p \lt  0.05\)。该实验为期一周，采用 15 分制总量表，其中音高、节奏与音乐流畅性各占 5 分，参与者均为基础演唱能力的新手，结论不宜外推为长期保持或跨熟练度泛化。

#### 复现要素与工程选型建议

复现需自备 8:1:1 划分、Qwen-3.5 基座、PrettyMIDI 与 Librosa 预处理、30 轮与 \(5 \times 10^{-5}\) 学习率等超参，以及附录中的 MIDI 选择理由、基线细节、指标定义与标注者资质说明。数据划分要求同一学生的样本只进入同一子集，以避免泄露。标注由 5 名具备视唱教学经验的专家完成，分数为 0 到 5 分，文本包含评语与练习建议，不一致处经讨论解决。

训练目标由生成损失与打分损失按权重组合，附录给出 \(\lambda_{1}\) 与 \(\lambda_{2}\) 均取 0.5，打分头仅在训练期约束误差表征，推理时丢弃以避免额外开销与冲突。该分工使误差表征同时承接定量一致性与文本可读性，而适配器投影与二维特征图分别承担差异信号注入与全局结构补充，共同支撑统一文本中的打分描述、评语与练习建议。

工程选型上，若需可执行诊断而非仅打分，可考虑音频加符号双输入加差异显式建模加统一生成的路线。该路线把演唱录音与符号乐谱先对齐再显式保留差异，适合需要解释与练习建议的教学场景。若仅需快速打分，传统变换器打分流程仍具竞争力，在平均绝对误差上表现稳健。资源有限时可在 0.8B 与 2B 及冻结与 LoRA (低秩适配) 间权衡，数据集本身包含 1,003 个样本、29,507 个音符与 20,321 秒录音等规模信息，引用时应保留完整单位写法，避免把规模优势误读为泛化保证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，仅说明经 PrettyMIDI 与 Librosa 转为对齐序列并可视化为二维特征图，池化步长为 2，推理延迟与 RTF 原文未披露
- **训练与评测数据**：MIVO 数据集含 1,003 个真实教学场景样本，29,507 个音符，20,321 秒音频，58,857 个评语词，按 8:1:1 划分训练验证与测试，同一学生样本只进入同一划分，每样本含参考 MIDI 与演唱录音及 0 到 5 分三维度评分加评语与练习建议
- **算力与训练耗时**：单张 NVIDIA RTX 4090D GPU，显存为 24 GB，训练 30 轮，推理硬件与耗时原文未单独披露
- **核心超参数与配置**：生成基座为 Qwen-3.5 系列 0.8B 与 2B 模型，含冻结解码与 LoRA 微调两种模式，学习率为 5 × 10-5，生成损失与打分损失权重均为 0.5，一维卷积核尺寸为 7，池化步长为 2
- **推理速度与部署开销**：推理时丢弃轻量打分头以避免额外开销，采用自回归生成统一文本，原文未披露 RTF 与 TTFA 及吞吐与显存占用
- **开源产物与协议状态**：原文未给出代码与权重及数据下载链接，本次核查亦未发现可验证的公开资源，不可视为已公开或可直接运行
- **附录与补充材料要点**：附录说明选择 MIDI 的理由，分阶段流程与视觉大语言模型基线细节，语言与打分及综合判定指标定义，标注者资质与对学生及标注者的指导语

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.0/10** | 创新 6.7/10 | 技术严谨 6.4/10 | 实验充分 6.1/10 | 清晰度 5.0/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 5.3/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:aacl:2026:conference-paper-id:2026.aacl-long.83`
- 会议来源：[官方记录](https://aclanthology.org/2026.aacl-long.83/) · [官方 PDF](https://aclanthology.org/2026.aacl-long.83.pdf)
- DOI：`10.18653/v1/2026.aacl-long.83`
- Track：AACL 2026 Long

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出教学grounded误差表示与辅助打分约束，以交叉注意力显式建模演唱与乐谱差异并给出完整公式链。

- 核心优势：在MIVO上MAE0.43优于流水线Transformer基线0.52，Judge62.03远超少样本27.85，并有三组直接消融支撑互补性。

- 主要短板：表2点准确率55.70低于样本准确率80.59违背样本全对定义，且正文55.70%与表62.03不一致，表4亦对不上。

- 主要短板：图称实时反馈模型但未披露推理时延吞吐或实时系数，无任何端到端部署实测证据支撑实时主张。

- 主要短板：测试仅约100样本且无方差与置信区间，人工量表上限不明，用户研究仅24人一周且无跨数据集泛化验证。

---

[← 返回 aacl-2026 论文汇总](/audio-research-portal/posts/conference-aacl-2026/)
