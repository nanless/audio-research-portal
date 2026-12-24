---
title: "StreamEmo: A Benchmark for Multimodal Streaming Emotion Understanding"
date: 2026-12-23
draft: false
tags: [音视频理解, 基准设计, 基准测试, 流式处理, 多模态学习]
categories: [论文速递]
description: "StreamEmo 把五项情感任务放到逐段截止的观察前缀上，MSEmo 用动作单元视觉压缩与说话人状态记忆检索历史；其总体分数小幅领先，但任务 4 和部分子指标并非最高，且时延收益、评判器依赖与复现资源仍有限定。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33139"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "StreamEmo 与 MSEmo：在观察截止点上评测流式多模态情感理解"
paper_digest_original_title: "StreamEmo: A Benchmark for Multimodal Streaming Emotion Understanding"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33139v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33139v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33139v1.pdf"
paper_digest_version_manifest_sha256: "434940e22b320ac79e712eabbb3267e5cec2ca30be7d5dd82a8daf004a4748df"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "数据集与基准"
paper_digest_one_sentence: "StreamEmo 把五项情感任务放到逐段截止的观察前缀上，MSEmo 用动作单元视觉压缩与说话人状态记忆检索历史；其总体分数小幅领先，但任务 4 和部分子指标并非最高，且时延收益、评判器依赖与复现资源仍有限定。"
paper_digest_reader_sections: [{"heading":"流式情感理解必须在每个观察截止点只使用已见信息","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"五项任务沿时间轴截取不同前缀并采用不同计分","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"MSEmo 以面部动作压缩和说话人状态记忆处理截止前缀","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"动作强度监督、LoRA 微调与截止推理分别约束不同变量","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"主结果的优势集中在历史相关任务，压缩与时延也有代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态、记忆结构与视觉压缩消融划出收益边界","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"复现前提、评判器依赖与流式部署边界仍未完全交代","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University"],"name":"Haoteng Gu"},{"affiliations":["Zhejiang University"],"name":"Zhaoyan Pan"},{"affiliations":["Zhejiang University"],"name":"Xiangdong Li"},{"affiliations":["Zhejiang University"],"name":"Wenbo Hu"},{"affiliations":["Zhejiang University"],"name":"Luanbo Wan"},{"affiliations":["Zhejiang University"],"name":"Wei Zhang"}]
paper_digest_abstract_sha256: "867a3921f0008465667481bd16af56051abaff77e0a5828d3400bf6dad9f39da"
paper_digest_sidecars: {"citation.bib":{"sha256":"243798bcfca45d1d941c3553e5bf4326c69f61096f79f4748979688df5b3f044","url":"/audio-research-portal/client/papers/2026-12-23/2612-33139/citation.bib"},"citation.json":{"sha256":"04acb6e36d906d1219935ce309d0e6f41293b24fb0898e25fe0a52ef88c46156","url":"/audio-research-portal/client/papers/2026-12-23/2612-33139/citation.json"},"citation.ris":{"sha256":"7de751fa067b0c4d3f6d65aa7aaf3299c5024fa0e2f3e6672e1aeb8269878e7c","url":"/audio-research-portal/client/papers/2026-12-23/2612-33139/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7f94e63ffdb5e8d6620a6b8f84f452f94b8bfec548d53c0f60b9084e1a3ebdc6","url":"/audio-research-portal/client/papers/2026-12-23/2612-33139/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c5cd0e75b6bfd8b91b93f05401ca437751711d7737c803f679834be118aeec64"
paper_digest_api_reader_plan_sha256: "1ed23a3d71ed6a03f676be3f78d3a8c662f241a01b2e8b8793cc9dcf61276fbc"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "250a62dff615fa166fa5be1800f5bba5d5848fc31dff54a6cd39b4867c953955"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "4495e9083a42a9ee139f17b934b5177333149eb4bcf861f20ddb99f26a71e7ae"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "367b4a81282cd9b5b6b143d6cf1e2319a7405f711170aaafe7655f6721a2b88c"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "157b6d8e02e5ac1191c77ba9a507d31bf845634bb0e26f940f75050e06d21d19"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 StreamEmo 与 MSEmo：在观察截止点上评测流式多模态情感理解

> 英文题目：*[StreamEmo: A Benchmark for Multimodal Streaming Emotion Understanding](https://arxiv.org/abs/2612.33139v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.5/10** | 创新 7.2/10 | 技术严谨 6.9/10 | 实验充分 7.0/10 | 清晰度 6.9/10 | 影响力 6.9/10 | 开源 0.0/10 | 可复现 5.1/10 | 工程/实践 4.8/10


## 👥 作者与机构

- Haoteng Gu：Zhejiang University
- Zhaoyan Pan：Zhejiang University
- Xiangdong Li：Zhejiang University
- Wenbo Hu：Zhejiang University
- Luanbo Wan：Zhejiang University
- Wei Zhang：Zhejiang University

## 📌 核心摘要

**问题与定位：** 现有多模态情绪评测多以完整短片段为输入，模型可在回答时看到评价点之后发生的对话或画面，难以检验其只依据逐步到达信息理解当前情绪、追踪变化和预测后续反应的能力。StreamEmo 把每个样本约束在观察截断点前可见的对话历史上，覆盖当前情绪识别、情绪变化、情绪轨迹、原因解释与未来反应预测五类任务。基准由 IEMOCAP、MELD、CMU-MOSI、CMU-MOSEI、MultiDialog 和 EmotionTalk 六个已有数据源整理而来，含 131,830 个问答对、5,481 个场景、75,993 个片段和 132.41 小时视频，覆盖英语与中文以及个体表达、双人对话和多人互动。

**核心思路与架构：** 数据以带说话人、时间、转写及文本、声学和视觉描述的事件节点组织，同一说话人的相邻情绪连接为轨迹，相关历史事件与当前事件通过事件关系超边相连。问答对由 Qwen3.6-35B-A3B-FP8、SALMONN 与 YuNet 等辅助生成；质量评估对分层抽样的问答对由三名受训评审独立判断，至少两人接受才算有效，并报告抽样通过率与 Fleiss’ Kappa。MSEmo 以 Qwen2.5-Omni 为多模态骨干，AU-ViT 利用 I/P 帧、运动补偿残差和可学习面部动作单元查询压缩视觉输入，SSMA 则维护当前说话人与全局对话状态，并根据模型隐藏态检索历史信息。

**关键实验与核心代价：** 在 10,018 个测试问答对上，MSEmo 报告 Overall 71.08，比按 Overall 计最强已评估基线 Qwen3-VL-8B-Instruct 的 69.83 高 1.25 个百分点；但 T1 上 Qwen2.5-Omni-7B 的 70.76 高于 MSEmo 的 70.74，T4 上 Qwen3-VL-8B-Instruct 的 91.95 高于 MSEmo 的 91.71，因此 SOTA 声明只针对总体汇总。去掉 SSMA 后 Overall 降至 69.09，仅保留说话人或全局状态分别为 69.94 和 69.36，说明两种状态组合有增益。AU-ViT 把视觉词元从 10,112 压到 316（32×），平均总输入长度从 16,547 降到 6,875，端到端延迟从 19.86 s 降到 11.09 s（1.79×），但 Overall 从去掉该模块的 71.13 微降至 71.08，主要价值是效率。

**适用边界与深读导览：** 此处的“streaming”主要指回答只能使用截断点前的输入，并不等于已经验证在线增量缓存或真实服务部署；延迟也只报告在至少含 31 段的前缀上测得。输入设置分析显示，仅当前段在 T4、T5 上明显低于完整截断历史，而完整视频在已比较的 T1 至 T4 上不及截断历史，说明未来内容并非稳定增益。自动标注的全量错误率不能由分层抽检直接推出，原因解释和行为预测又使用大语言模型评委。数据和代码、权重未给开放链接，深读时应优先核查截断历史是否泄漏未来信息、SSMA 的状态与检索贡献，以及跨语言和真实在线条件下的适用边界。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 流式情感理解必须在每个观察截止点只使用已见信息

情绪由话语内容、表情与互动历史共同构成。同一句抱怨可能延续前一轮不满，也可能回应同伴刚做的事；在多人对话中，目标人物的状态还受其他说话人行为和对话推进影响。论文把这种借助历史、随新观察不断更新解释的任务称为流式情感理解。离线设置可看到完整视频，容易用后续事件解释较早时点，因此论文以截止点前可见信息作为在线场景的评测条件。

为形成可比较的问答，StreamEmo 从 IEMOCAP、MELD、CMU-MOSI、CMU-MOSEI、MultiDialog 和 EmotionTalk 六个已有数据源组织片段，覆盖英语与中文，以及个体表达、双人对话和多人互动。作者将同一对话或视频中的问答对放入同一划分，使共享历史在训练、验证和测试之间隔离。最终数据包含 5,481 个场景、75,993 个片段和 131,830 个问答对，训练、验证、测试分别为 106,231、15,581 和 10,018 个。

图将任务占比与数据集统计并排展示。左侧同心分区把总量拆成五类任务及部分任务内部的结果类型，右侧列出时长、场景、片段与划分规模；阅读时需将内圈任务占比和外圈细分占比分别对应，两圈采用不同统计口径。

![原论文 Figure 3：Task distribution. Table 1. Statistics.](/audio-research-portal/images/papers/2612.33139/figure-3-0293964a814a50cb.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 3）

*论文图 3：StreamEmo 任务构成与统计：内圈为五类任务占比，右表列出数据来源、语言、时长、场景、片段及问答划分（原论文 Figure 3）。*

图左侧内圈标注 T1 至 T5 分别为 34.0%、24.2%、13.2%、9.3% 和 19.4%，合计显示为 100.1%；外圈在 T2 和 T5 处的细分也与内圈相差约 0.1 个百分点。原文未解释这一舍入或印刷细节，引用时保留图面数值。右表给出 6 个来源、132.41 小时、5,481 个场景、75,993 个片段、5 类任务和 131,830 个问答对；这些是数据规模，模型成绩另在评测部分报告。

数据质量由后续核验流程单独评估。论文使用自动化流程生成文本、声学、面部和场景描述，再汇总前情、推断交际意图、连接历史事件并构造五类问答。每个片段带说话人与时间位置；回答时跟踪问题指定的目标人物，其他参与者构成对话史，标签据此说明谁在何时说话。自动描述和事件关系存在出错可能，作者因此进行分层抽样人工核验。

### 五项任务沿时间轴截取不同前缀并采用不同计分

#### 截止点与输出格式

五类任务沿同一段视频在不同观察点提问。图把视频帧排成横向时间带，用剪刀位置标出各问题的截止点；同一人物在前一时刻说了什么、何时出现情绪变化，都会成为后续问题的历史。模型输入限于截止点及其之前的片段，后续内容在评测时不可见。

![原论文 Figure 1：Overview of StreamEmo tasks: Emotion Recognition, Emotion Transition, Emotion Trajectory, Cause…](/audio-research-portal/images/papers/2612.33139/figure-1-672107cd1181c0ed.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：同一视频流在 t1 至 t5 的观察截止点设置五类任务，分别输出识别、前后变化、轨迹、原因和下一响应预测（原论文 Figure 1）。*

图中任务 1 的截止点是 t1，任务 2 在 t2，任务 5 在 t3，任务 3 在 t4，任务 4 在 t5；任务编号与时间先后采用不同排列。任务 1 从列表输出一个情绪词；任务 2 用两行分别给变化前、变化后的情绪；任务 3 用箭头序列写出一行情绪轨迹；任务 4 回答情绪变化由什么引起；任务 5 预测目标人物接下来最可能说什么或做什么。问题点名 Ross 或 Chandler，说明只评估特定说话人在截止点前的状态；会话中谁在何时交流由片段时间和说话人标签提供。

#### 计分口径与问答质量

计分随输出性质而变。任务 1 对情绪与情感极性分别计算宏平均 F1，再取二者平均；宏平均把每个类别的权重分别归一，类别频数通过各类 F1 的算术平均进入总分。任务 2 分别对情绪与情感极性计算成对准确率：每个样本只有在变化前、变化后两个标签都匹配时才记为 1，公式分母为样本数 N，随后取两类平均。任务 3 以预测轨迹 \(\hat{T}\) 与参考轨迹 \(T\) 的最小编辑距离 \(d(\hat{T},T)\) 衡量差异，相似度为 \(S_{\mathrm{traj}}=1-d(\hat{T},T)/\max(|\hat{T}|,|T|)\)；分母取两条轨迹长度的较大者。任务 4 由大语言模型评判器逐样本按 0 至 3 分评分、除以 3 并平均。任务 5 先分别得到情绪宏平均 F1、下一回应者准确率与行为评分，再对三个子分数等权平均。

最终总体分数是五项任务分数的等权平均，每项任务占五分之一；这一口径与把全部问答对合并后按样本数加权不同。任务 2、任务 3 和任务 4 的样本级平均先在各自任务内完成，再进入五项等权平均。引用总体差异时需按这一任务级分母理解。

自动构造的问答经过分层抽样核验。论文从各任务和数据源抽取 1,000 个问答对，由 3 名受训人工评审独立判断问题是否清楚、是否合理以及参考答案是否正确。每对获得至少 2 名评审认可即记为通过；恰好 2 名时通过。下表列出各类任务的抽样数、通过数和通过率。

| Task | Sampled | Approved | Rate |
| --- | --- | --- | --- |
| T1: Recognition | 340 | 318 | 93.5% |
| T2: Transition | 242 | 222 | 91.7% |
| T3: Trajectory | 132 | 119 | 90.2% |
| T4: Cause | 93 | 83 | 89.2% |
| T5: Prediction | 193 | 175 | 90.7% |
| Overall | 1,000 | 917 | 91.7% |

总体 1,000 个抽样中有 917 个通过，通过率为 91.7%；各任务通过率在 89.2% 到 93.5% 之间。这个百分比反映数据集问答质量，模型评测成绩另表报告。3 名评审的 Fleiss κ 为 0.78，表明判断具有一致性且存在一定分歧。抽样规模为 1,000，逐条问答的错误率需结合这一抽样范围理解。

#### 事件关系如何进入参考答案

需要解释原因的任务先构造事件关系。流程保留当前事件之前的两条最近事件，再让模型评估更早事件的相关性，最多加入 6 条高分候选，最后从候选集中为当前事件选择 1 至 3 条历史事件并写成关系描述。用集合写法即关系超边 \(h_i=(S_i,e_i,r_i)\)，其中 \(S_i\subseteq C_i\) 且 \(1\le |S_i|\le 3\)。任务 4 和任务 5 的参考答案因此包含历史事件与当前事件之间的联系；原文未给出具体事件数分布。

### MSEmo 以面部动作压缩和说话人状态记忆处理截止前缀

#### 片段级输入与 AU-ViT

论文的 MSEmo 以 Qwen2.5-Omni 为多模态骨干，新增两个部分：把一段内的面部帧压成较少视觉词元的 AU-ViT，以及维护说话人与全局历史并检索相关记录的说话人状态记忆适配器（SSMA）。在观察截止点 \(t\)，输入写成 \(D_t=(u_1,u_2,\ldots,u_t)\)，每个片段 \(u_i=(s_i,x_i^{\mathrm{T}},x_i^{\mathrm{A}},x_i^{\mathrm{V}})\) 含说话人、文本、音频和面部视觉。原文以话语片段为基本单位，披露范围到片段级张量与词元表示，未给出统一采样率、帧率、码率或固定 1 秒窗口。

AU-ViT 为每个片段按时间顺序取 8 张人脸帧，第一张作为 I 帧（帧内编码帧），其余 7 张按 P 帧（预测帧）处理。I 帧使用完整面部块和 17 个可学习的动作单元查询初始化状态；后续 P 帧从 16×16 网格中选择 32 个块，其中 16 个均匀覆盖面部，另外 16 个按运动补偿残差与运动矢量的联合幅度选取。动作单元状态由 \(H_1=\mathrm{ViT}_{\mathrm{AU}}(P_1,Q)\) 起，再以 \(H_k=\mathrm{ViT}_{\mathrm{AU}}(P_k,Q+H_{k-1})\) 更新；\(Q\) 是 17 个可学习查询，\(H_{k-1}\) 将上一帧状态带入当前步。

相邻帧先按 \(R_k=X_k-\mathrm{Warp}(X_{k-1},M_k)\) 做运动补偿，\(X_{k-1}\) 按运动矢量 \(M_k\) 变形后与当前帧 \(X_k\) 相减，使变化集中在真正运动或表情改变的位置。第 \(k\) 帧的状态再映射成强度 \(a_k\)，视觉词元包含当前强度、相对上一帧的强度差、相邻采样时间间隔和距片段起始的经过时间：\(v_k=\mathrm{Proj}(a_k,a_k-a_{k-1},\Delta t_k,\tau_k)\)，首帧强度差置零。8 帧最终形成一个片段内的 8 个视觉词元；原文未披露每个词元的隐藏维度。

#### 说话人状态、记忆写入与检索

SSMA 对每个片段的文本、音频和视觉表示做平均池化并投影到同一维度，再融合为片段表示 \(z_i\)。随后用两个门控循环单元（GRU）更新当前说话人的状态 \(m_{s_i,i}\) 和全局对话状态 \(g_i\)：\(m_{s_i,i}=\mathrm{GRU}_s([z_i;g_{i-1}],m_{s_i,i-1})\)，\(g_i=\mathrm{GRU}_g([z_i;m_{s_i,i}],g_{i-1})\)。每一步只改写当前说话人的状态槽和全局状态，其他说话人的既有状态保持；所有状态初始化为零。

历史记录写入时同时使用片段表示、当前说话人状态、全局状态和说话人状态增量，并加位置编码，形成可被后续问题检索的记忆集合 \(E=[e_1,\ldots,e_t]\)。当问题到达时，语言模型隐藏状态 \(h\) 作为查询，对已观察片段记忆做注意力，得到历史检索向量 \(r=\mathrm{Attention}(W_qh,W_kE,W_vE)\)；查询、键和值分别由可学习映射 \(W_q,W_k,W_v\) 产生。随后以门控残差把 \(r\) 加入 \(h\)：\(h'=h+\sigma(\mathrm{Linear}_m([h;r]))W_{\mathrm{out}}r\)。门控值决定检索内容注入当前表示的幅度，原隐藏状态 \(h\) 保留在残差主干中。最终答案由更新后的隐藏状态 \(h'\) 生成。论文未披露注意力的头数、隐藏维度、具体层号以及记忆压缩上限。

### 动作强度监督、LoRA 微调与截止推理分别约束不同变量

AU-ViT 的动作强度监督来自 OpenFace 伪标签。原文先用 OpenFace 估计 17 个动作单元强度，把 0 到 5 的估计值归一化为 0 到 1；检测失败或 OpenFace 置信度低于 0.70 的帧从监督中排除，置信度恰好为 0.70 的帧保留。训练时在 StreamEmo 训练划分的人脸帧上使用带掩码的 Smooth L1 损失，只对有效动作单元预测计损；每个训练轮后在验证划分上对 OpenFace 伪标签计算平均绝对误差（MAE），并选验证 MAE 最低的检查点。

动作单元状态与视觉词元的计算过程如下。每段取 8 张按时间排列的人脸帧，首帧用完整图像块和 17 个可学习动作单元查询初始化状态。后续 7 帧各取 32 个变化块，其中 16 个均匀覆盖面部，另 16 个从其余块中按运动补偿残差与运动矢量的联合幅度选择；这些块与前一时刻状态一起依次更新动作单元状态。每个时刻的 17 个状态经共享网络和 sigmoid 函数映射为动作强度，再与相邻强度差、帧间时长及首帧以来的累计时长一起投影为视觉词元。

在问答任务上，MSEmo 与基线模型使用低秩适配（LoRA）微调 1 个训练轮，LoRA 秩为 64、缩放因子为 128、丢弃率为 0.05，学习率为 \(1\times10^{-5}\)，有效批大小为 16。原文列出的是 LoRA 设置；优化器、随机种子、权重衰减、梯度裁剪以及 Qwen2.5-Omni 骨干、AU-ViT、SSMA 的 GRU 与投影层的冻结范围需按完整实现说明确认。

训练与推理的时间方向分开处理。任务 4 和任务 5 的参考答案会涉及截止点之后的情绪、行为或下一回应者，这些后续片段作为监督标签；推理时输入仍是截至观察点的 \(D_t\)。未来响应预测在看不到后续结果时完成，属于预测任务。MSEmo 的生成路径为前缀编码、状态更新、历史检索和单次答案生成，与迭代去噪式的反向采样分属不同流程。

推理时片段依次到来：AU-ViT 把每段的 8 张人脸帧压成视觉词元。SSMA 先对文本、音频和视觉表示做平均池化并投影，融合成片段表示，再由两个门控循环单元（GRU）分别结合上一状态更新当前说话人的状态和全局对话状态；随后把片段表示、两类状态及说话人状态差分经线性映射、层归一化并加入位置编码，写成记忆记录。到问题指定的截止点，模型以当前语言隐藏状态为查询，对截至该点的记忆记录做注意力检索，将所得历史表示经门控残差加回当前隐藏状态，再输出对应任务的短答案。原文报告延迟在至少 31 个可见片段的前缀上测得；解码是否采用逐词自回归、束搜索或其他配置，原文未披露。

### 主结果的优势集中在历史相关任务，压缩与时延也有代价

#### 主结果中的收益与相对短板

评测使用测试集 10,018 个问答对。主结果按通用多模态、情绪专门、长视频和流式视频四类模型报告零样本与低秩适配（LoRA）微调成绩，总体分数为五项任务等权平均。各模型可用输入模态有差异：MSEmo 使用音频、视觉和文本，Qwen3-VL-8B-Instruct 使用视觉与文本，Qwen2.5-Omni-7B 使用三模态；总体差异需结合模态条件阅读。

微调后，MSEmo 的总体分数为 71.08 分，最强基线 Qwen3-VL-8B-Instruct 为 69.83 分，前者高 1.25 个百分点；三模态基线 Qwen2.5-Omni-7B 为 69.36 分，前者高 1.72 个百分点。零样本下 Qwen2.5-Omni-7B 与 Qwen3-VL-8B-Instruct 的总体分别为 46.54 和 46.46 分，低于各自微调后的水平。MSEmo 的五项任务分数依次为 70.74、68.14、60.28、91.71 和 64.55 分。

逐项看，MSEmo 相对 Qwen3-VL-8B-Instruct 在任务 2、任务 3、任务 5 上的增益分别为 1.64、1.89 和 2.87 个百分点，任务 1 高 0.11 个百分点；任务 4 为 91.71 分对 91.95 分，低 0.24 分。任务 1 也以 70.74 分略低于 Qwen2.5-Omni-7B 的 70.76 分，差 0.02 分。任务 5 内部，MSEmo 的下一回应者准确率为 91.11 分（100 分制），低于 Qwen3-VL-8B-Instruct 的 93.33 分；行为预测为 57.35 分对 51.80 分，情绪预测为 45.18 分对 39.90 分。

任务 4 与任务 5 的行为分由 Qwen3.6-35B-A3B-FP8 作为大语言模型评判器给出，属于自动评分。附录以 100 条原因解释和 100 条行为预测的人工评分核对评判器：Qwen 的加权 Cohen κ 分别为 0.78 和 0.77，秩相关系数 ρ 为 0.82 和 0.81；Claude Sonnet 4.5 在两类任务上的对应 κ 为 0.81 和 0.76。作者鉴于一致性接近且成本较低选用 Qwen；这类自动评分作为代理分，与神经声学指标或人工听测平均意见分（MOS）属于不同评价方式。

#### 输入设置与历史长度

为考察可见历史对收益的作用，论文比较 4 种输入设置：只用当前片段、打乱历史、使用完整视频，以及使用截至观察截止点的完整历史。下表按任务列出 MSEmo 在各设置下的分数，列名 T1 至 T5 分别对应识别、转变、轨迹、原因解释和未来回应预测；横线表示该设置下对应任务缺少评测，按缺失值处理。

| Input context | T1 | T2 | T3 | T4 | T5 |
| --- | --- | --- | --- | --- | --- |
| Current only | 70.84 | – | – | 82.19 | 54.26 |
| Shuffled history | 65.18 | – | – | 79.75 | 47.22 |
| Full video | 70.52 | 67.42 | 59.70 | 90.94 | – |
| Full history (Ours) | 70.74 | 68.14 | 60.28 | 91.71 | 64.55 |

完整历史在任务 4 和任务 5 上分别为 91.71 和 64.55 分，高于只用当前片段的 82.19 和 54.26 分，也高于打乱历史的 79.75 和 47.22 分；任务 5 的完整视频格留空。完整历史相对完整视频在任务 1 至任务 4 分别高 0.22、0.72、0.58 和 0.77 个百分点，显示已观察的有序前缀比把后续视频也送入更有利。任务 1 只用当前片段为 70.84 分，比完整历史的 70.74 分高 0.10 分，历史收益随任务而异。

#### 视觉压缩的时延收益

面部动作单元视觉变换器（AU-ViT）用于在保留情感线索的同时减少冗余视觉词元。图给出启用说话人状态记忆适配器（SSMA）后的词元数和总体分数—端到端时延关系；左图比较视觉与总输入词元，右图以总体分数为纵轴、时延为横轴，并用箭头标出加入 SSMA 与 AU-ViT 的变化。

![原论文 Figure 6：AU-ViT efficiency. (a) Visual and total input token counts with SSMA enabled.](/audio-research-portal/images/papers/2612.33139/figure-4-ca60ae46c342eba6.png)

*论文图 4：AU-ViT 效率：启用 SSMA 时视觉与总输入词元数下降，并给出总体分数与端到端时延的权衡路径（原论文 Figure 6）。*

子图（a）中，视觉词元从 10,112 降至 316，平均总输入长度从 16,547 降至 6,875，原文称为 32× 视觉压缩。子图（b）与正文报告端到端时延从 19.86 s 降至 11.09 s，加速 1.79×，总体分数下降 0.05 个百分点。该时延在至少 31 个片段的前缀上测量；GPU 型号、批大小、显存、并行请求数以及实时因子（RTF）、首个响应时延（TTFA）、前瞻窗口等信息需参阅其他材料。

### 模态、记忆结构与视觉压缩消融划出收益边界

#### 模态组合的互补性

输入模态消融固定同一 MSEmo 结构与测试集，只改变是否提供音频、面部视觉和对话文本三项输入，报告总体分数。下表保留 3 种单模态、3 种双模态与三模态全输入的全部行，用于检查互补性。

| A | V | T | Overall ↑ |
| --- | --- | --- | --- |
| × | × | ✓ | 62.67 |
| ✓ | × | × | 66.06 |
| × | ✓ | × | 66.16 |
| ✓ | × | ✓ | 69.37 |
| ✓ | ✓ | × | 70.24 |
| × | ✓ | ✓ | 70.46 |
| ✓ | ✓ | ✓ | 71.08 |

只用文本、音频、视觉时总体分别为 62.67、66.06 和 66.16；任意双模态都高于单模态，视觉加文本为 70.46，是三组双模态中最高的。加入音频后从 70.46 升到 71.08，显示在这些点估计中模态间存在互补，三模态全输入最高。原文未给出同一行配置的多次运行方差，差异的统计范围需结合后续实验确认。

#### 说话人状态与全局历史

为隔离状态记忆的作用，论文先比较不使用 SSMA 与使用 SSMA 中不同状态，再增加一个只在历史片段表示上做注意力的对照。下表给出五任务分数与总体，所有行的任务分数按原口径计算，总体为五项等权平均。

| Configuration | T1 | T2 | T3 | T4 | T5 | Overall |
| --- | --- | --- | --- | --- | --- | --- |
| w/o SSMA | 69.19 | 66.97 | 58.71 | 89.84 | 60.73 | 69.09 |
| History attention | 69.42 | 67.14 | 58.87 | 90.41 | 60.56 | 69.28 |
| Speaker-only | 70.08 | 66.97 | 59.35 | 90.96 | 62.34 | 69.94 |
| Global-only | 69.52 | 66.57 | 58.18 | 90.50 | 62.03 | 69.36 |
| Full MSEmo | 70.74 | 68.14 | 60.28 | 91.71 | 64.55 | 71.08 |

不使用 SSMA 的总体为 69.09；只加全局状态为 69.36，只加说话人状态为 69.94，二者同时使用时升到 71.08。历史注意力对照的总体为 69.28，比不使用 SSMA 高 0.19，而任务 5 从 60.73 降到 60.56，说明直接检索历史片段在不同任务上的收益有差异。完整模型比历史注意力高 1.80，其中任务 5 高 3.99；这支持同时建模说话人状态、全局状态与检索具有互补作用。

#### 视觉压缩的质量取舍

所有视觉压缩对照都启用 SSMA。下表比较不做 AU-ViT、每帧做平均池化、使用通用查询以及 AU-ViT 4 种配置；后两种通用基线也按每段 8 个视觉词元处理。

| Method | T1 | T2 | T3 | T4 | T5 | Overall |
| --- | --- | --- | --- | --- | --- | --- |
| w/o AU-ViT | 70.80 | 68.15 | 59.69 | 91.73 | 65.29 | 71.13 |
| Average Pooling | 69.63 | 67.12 | 59.18 | 91.38 | 62.79 | 70.02 |
| Generic Queries | 70.21 | 67.53 | 59.72 | 91.56 | 63.78 | 70.56 |
| AU-ViT (Ours) | 70.74 | 68.14 | 60.28 | 91.71 | 64.55 | 71.08 |

不做 AU-ViT 的总体为 71.13，比 AU-ViT 的 71.08 高 0.05，AU-ViT 的收益体现在更少词元下保持接近的总体分数。平均池化为 70.02，通用查询为 70.56，AU-ViT 分别高 1.06 和 0.52；在同一 8 词元预算下，动作单元监督与变化块选择优于简单空间池化或未监督查询。任务差异也存在：AU-ViT 在任务 3 为 60.28，高于不做 AU-ViT 的 59.69；任务 5 则从 65.29 降到 64.55，压缩对预测型任务的代价更明显。

### 复现前提、评判器依赖与流式部署边界仍未完全交代

本轮来源核验确认状态为：StreamEmo 或 MSEmo 的代码、权重、数据与演示资源尚无已确认公开项，下载地址亦无已确认可用项。论文中引用的第三方模型、源数据集和评测器属于他人资源，作者发布的复现包状态需另行确认。即使代码与权重都可获得，复现仍需准备 Qwen2.5-Omni 基座、AU-ViT 与 LoRA 适配器、OpenFace 伪标签、六数据集预处理和用于原因/行为评分的评判器；可运行状态取决于这些部件和配置是否齐全。

证据的质量控制集中在 1,000 个抽样问答和 200 条评判器对照回答上；前者得到 91.7% 通过率与 κ 为 0.78，后者覆盖原因解释和行为预测各 100 条。其余问答由自动流程生成，主结果中的开放文本仍依赖大语言模型评判器。论文报告 Claude Sonnet 4.5 与 Qwen 评判下四个模型的排序一致，绝对分数和更广泛模型排序的稳定性则限于这些对照所示范围。

主要结果表报告点估计，未列置信区间、多次随机运行或误差条，模型差异按点估计阅读。MSEmo 与强基线在输入模态上存在差异，例如 Qwen3-VL-8B-Instruct 不含音频；同时 MSEmo 在任务 4 和部分任务 1、下一回应者子指标上低于对应基线。因此“总体领先” 指五项任务等权平均下的总体结果，范围限于报告的任务、模态和测试集。

部署边界受数据披露范围限制。原文没有披露音频采样率、视频帧率、步长、码率、前瞻窗口、RTF、TTFA、GPU 型号、显存或吞吐，只报告至少 31 个片段前缀上的端到端时延与词元数。这里的流式评测是截取可见前缀并在截止点答题，与真实在线系统中的持续到达、并发服务与长时记忆容量属于不同验证层次。要把方法用于在线服务，仍需补充这些工程测量和更长的历史压力测试。

从方法取舍看，这篇工作的主要增量是把观察截止点、五项任务、说话人状态和全局历史放进同一评测。历史设置表明任务 4 与任务 5 尤其依赖有序历史；消融表明说话人状态、全局状态与检索共同使用时总体最高，而 AU-ViT 以 32× 视觉压缩换取 1.79× 时延收益，代价是总体约 0.05 个点的下降。是否采用它，应在任务组合、历史长度和在线时延预算之间权衡，总体小数领先需结合任务构成阅读。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧率、步长、码率与前瞻窗；每个片段按 8 张人脸帧经 AU-ViT 生成 8 个视觉词元。端到端时延在至少 31 个可见片段的前缀上由 19.86 s 降至 11.09 s，RTF 与 TTFA 未报告。
- **训练与评测数据**：StreamEmo 来自 IEMOCAP、MELD、CMU-MOSI、CMU-MOSEI、MultiDialog 与 EmotionTalk，覆盖英语和中文，共 5,481 个场景、75,993 个片段、132.41 小时和 131,830 个问答对；同一对话或视频不跨划分，训练、验证、测试分别为 106,231、15,581、10,018 个问答对。
- **算力与训练耗时**：原文未披露 GPU 型号、数量、训练耗时与训练步数，也未给出推理硬件、显存或吞吐；只在至少 31 个片段的前缀上报告 19.86 s 到 11.09 s 的端到端时延。
- **核心超参数与配置**：MSEmo 与基线用 LoRA 微调 1 轮，秩 64、缩放因子 128、丢弃率 0.05、学习率 \(1\times10^{-5}\)、有效批大小 16；优化器与随机种子未披露。AU-ViT 使用 17 个动作单元查询、8 张人脸帧：I 帧使用完整面部块，随后 7 个 P 帧各从 16×16 网格选择 32 个面部块编码，其中 16 个均匀覆盖脸部、16 个依残差与运动向量幅值选择；OpenFace 伪标签由 0 至 5 归一化到 0 至 1，置信度低于 0.70 的帧排除，使用带掩码的平滑 L1 损失并按验证 MAE 选检查点。
- **推理速度与部署开销**：启用 SSMA 后，AU-ViT 将视觉词元从 10,112 降至 316、平均总输入长度从 16,547 降至 6,875，端到端时延从 19.86 s 降至 11.09 s，加速 1.79×，总体分数下降 0.05；测点在至少 31 个片段的前缀上，原文未报告 RTF、TTFA、显存或吞吐。
- **开源产物与协议状态**：所给材料未确认代码、权重、数据或演示资源的公开状态与可用性；论文引用第三方模型、源数据集和评判器，不等于作者已发布可运行复现包。
- **附录与补充材料要点**：附录给出六来源预处理与 IEMOCAP 按会话划分、自动描述与事件关系构造、1,000 条人工质检、17 个动作单元定义与 OpenFace 伪标签训练、LoRA 细节、四种评判器与人工评分对比、不同评判器下模型排序，以及模态、历史长度、历史注意力和视觉压缩的附加消融；未提供采样率与推理硬件。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：数据集与基准 | [arXiv 原文](https://arxiv.org/abs/2612.33139v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（数据集与基准）：创新 15% · 严谨 15% · 实验 18% · 清晰 10% · 影响 20% · 复现 12% · 工程 10%（开源上限加分 +0.8）

- 核心优势：六个数据源整合为 131,830 个问答、5,481 个场景、75,993 个片段和 132.41 小时视频，覆盖中英与三类互动设置。

- 核心优势：以截断点前可见历史定义五类情绪任务，并由三名受训评审独立抽检 1,000 对，至少两人通过且报告 91.7% 通过率与 Kappa 0.78。

- 核心优势：提供 SSMA、AU-ViT、状态拆分、历史注意力和同词元预算视觉压缩的直接对照，并如实报告 AU-ViT 使 Overall 由 71.13 微降至 71.08。

- 主要短板：论文未提供 StreamEmo 数据、代码或 MSEmo 权重的下载链接、许可证与发布承诺，外部无法取得核心产物。

- 主要短板：1,000 对人工抽检不能确定全量自动标注错误率，且未报告中英文、六个源数据或不同互动场景的分组结果。

- 主要短板：截断式 streaming 未验证增量缓存或在线服务，延迟仅覆盖至少 31 段前缀且缺硬件、批大小、缓存状态和统计方式。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
