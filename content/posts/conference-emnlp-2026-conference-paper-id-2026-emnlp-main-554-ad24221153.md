---
title: "Emotion Understanding in Streaming Video with Trajectory-Aware Reliability"
date: 2026-12-08
draft: false
description: "针对流式视频中单点高置信仍可能因轨迹不稳定而不可靠的问题，TRACE 以音频前缀信念跟踪结合风险增益门控实现按需多模态重解释，在 StreamMER 上以 55.58% 的重解释率达到 69.47% 准确率而接近 70.18% 的全量水平，代价是仍需约半数以上调用且对领域偏移与极严格延迟敏感。"
tags: ["数据集", "多模态学习", "不确定性估计与校准", "流式处理", "语音情感识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "流式视频情绪理解中轨迹感知可靠性的路由决策"
paper_digest_original_title: "Emotion Understanding in Streaming Video with Trajectory-Aware Reliability"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.554"
paper_digest_workbench_source_sha256: "9944f6c82d2c2b85d250fc754fed7af97a7c753cd4cbf1237d03ba2c7b21f1f0"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.emnlp-main.554/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.emnlp-main.554.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音情感识别"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对流式视频中单点高置信仍可能因轨迹不稳定而不可靠的问题，TRACE 以音频前缀信念跟踪结合风险增益门控实现按需多模态重解释，在 StreamMER 上以 55.58% 的重解释率达到 69.47% 准确率而接近 70.18% 的全量水平，代价是仍需约半数以上调用且对领域偏移与极严格延迟敏感。"
paper_digest_reader_sections: [{"heading":"单点高置信仍可能不可靠的流式情绪判断矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三模块分流稳定与不稳定样本的总体流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"音频前缀如何形成随时间演化的情绪信念","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"风险增益双头与提交等待重解释的决策逻辑","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"以约半数以上重解释保留多数全上下文增益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"轨迹特征与切换次数揭示的可靠性来源","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"上下文范围与重解释效率的取舍依据","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界复现前提与工程选型建议","index":8,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Zhejiang University","Ant Group"],"name":"Qingsong Wang"},{"affiliations":["Zhejiang University"],"name":"Qigong Lei"},{"affiliations":["Ant Group"],"name":"Zitong Wang"},{"affiliations":["Ant Group"],"name":"Bohan Yu"},{"affiliations":["Zhejiang University"],"name":"Zhiang Dong"},{"affiliations":["Ant Group"],"name":"Jian Liu"},{"affiliations":["Ant Group"],"name":"Weiqiang Wang"},{"affiliations":["Zhejiang University","Innovation and Management Center, School of Software Technology (Ningbo), Zhejiang University"],"name":"Chang Yao"},{"affiliations":["Zhejiang University"],"name":"Jingyuan Chen"}]
paper_digest_abstract_sha256: "d41c708a7ee5a2aa240f4da042f92712ebfd5b30b4c7930d04c2f5dbaf60ed92"
paper_digest_sidecars: {"citation.bib":{"sha256":"684e54bca7d49023823dfe811d8e1f8a6455a4deab601a18e98d1e12d9b8e4bf","url":"/audio-research-portal/client/papers/2026-12-08/conference-ad24221153f45f8394129a88/citation.bib"},"citation.json":{"sha256":"fa89eb32982207339140c8fa5b35718e651e02ac0766b5451c6d85cae59cdec5","url":"/audio-research-portal/client/papers/2026-12-08/conference-ad24221153f45f8394129a88/citation.json"},"citation.ris":{"sha256":"b6180e693a32cc8b18a73a148e2aec161f04205a667a0446967e50e6517abcdb","url":"/audio-research-portal/client/papers/2026-12-08/conference-ad24221153f45f8394129a88/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ad4dec83e2b862afe4606343b51a2862aa7f5d29a51a928bf92f11b0a5f67469","url":"/audio-research-portal/client/papers/2026-12-08/conference-ad24221153f45f8394129a88/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.emnlp-main.554"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.emnlp-main.554"
paper_digest_conference_doi: "10.18653/v1/2026.emnlp-main.554"
paper_digest_conference_record_url: "https://aclanthology.org/2026.emnlp-main.554/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.emnlp-main.554.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "71c7fdb23d9da37ce8d6a560fcf23d656209c97e964a78e77d971ab4d58964b4"
paper_digest_api_reader_plan_sha256: "a13615c05b667a96421c1b6d7bc2d89aa0e228bda97be947602d8a59af37c041"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "736d43b5ed2a92372ecd7738abed9e24d461c994920d05c99c2997255aec0a7d"
paper_digest_api_reader_source_table_count: 7
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5a54568d214fca6a9cf4c053d575969e3a4dea41761788532548f1dbd2ae6800"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cdb6ffcf279fec473dfccb64b4378ff5199531981a204e97b9e05b08187f7a39"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9d485e4511bd37885580c2df283138383a15fcaa3db1af27758e682a47be0d8e"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.uncertainty-estimation","label":"不确定性估计与校准"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"task","id":"task.emotion-recognition","label":"语音情感识别"}]
paper_digest_primary_method: "不确定性估计与校准"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "c34bffe443ba19f3a15d77f28b96d3247fab862654b5a774ad02a418643e234c"
paper_digest_publication_view_derivation_sha256: "d4641f427a0bc47ff0a21a646aea11f7ae3a475bb9547ba4f939a2d2d7ec0b18"
paper_digest_publication_view_article_sha256: "0339bcfb73324d17af458e446077e7ccc2b1c10860700a7531133eedc75cc414"
---

# 📄 流式视频情绪理解中轨迹感知可靠性的路由决策

> 英文题目：*Emotion Understanding in Streaming Video with Trajectory-Aware Reliability*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.554`
> DOI：`10.18653/v1/2026.emnlp-main.554`
> Track：EMNLP 2026 Main




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.554/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.554.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音情感识别](/audio-research-portal/papers/?concept=task.emotion-recognition)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[不确定性估计与校准](/audio-research-portal/papers/?concept=method.uncertainty-estimation)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 7.3/10

排名：前25% | 文档类型：方法研究

## 👥 作者与机构

- Qingsong Wang：Zhejiang University；Ant Group
- Qigong Lei：Zhejiang University
- Zitong Wang：Ant Group
- Bohan Yu：Ant Group
- Zhiang Dong：Zhejiang University
- Jian Liu：Ant Group
- Weiqiang Wang：Ant Group
- Chang Yao：Zhejiang University；Innovation and Management Center, School of Software Technology (Ningbo), Zhejiang University
- Jingyuan Chen：Zhejiang University

## 📌 核心摘要

**问题与瓶颈：** 流式视频情绪理解要求在话语尚未播完时给出当前话语的情绪类别，输入为按语音活动切分的话语序列与随时间到达的音频与视觉前缀，可用历史话语与当前前缀，不可见话语内部未来内容与后续话语。离线多模态情绪识别默认完整视频、音频、文本与对话上下文俱在并一次性分类，无法回答当前证据是否足够与是否需要补充上下文。单前缀高置信度仍可能不可靠，标签反复切换与熵居高不下预示风险，而不同模态到达与决策价值不对称，视觉与文本多起补充校正作用，音频蕴含语调、停顿与节奏等低时延线索，更适合增量追踪，这是把各时刻预测当独立静态输出的现有流式事件检测所忽略的。

**核心思路与方法架构：** TRACE 的核心直觉是信念轨迹的稳定性即可靠性，稳定轨迹直接提交，不稳定轨迹才调用重解释。沿音频前缀的表征流，在线前缀信念形成以 16 kHz 音频前缀为输入，从 1.5 s 起以 1.0 s 步长构成增量前缀，由 Qwen2.5-Omni-3B 输出情绪标签空间上的对数几率，经 softmax 得到逐前缀信念分布并连成轨迹，依托 KV 缓存增量更新而不把历史预测拼回输入。轨迹校准可靠性估计综合当前分布、置信度与熵变化、类间间隔、JS 散度、标签切换数、首位保持率、熵曲线面积与观测比例，由双头模型分别估计直接提交的风险与请求重解释的收益，再由轻量策略头在提交、等待与重解释之间决策，直击单点置信度无法刻画反复横跳的根因。仅当判定不可靠时，Qwen2.5-Omni-7B 融合当前音频、按 2 fps 采样的视觉帧、文本语义、前一话语与记忆摘要及信念轨迹，给出修正标签、依据与更新记忆，两个主干均以 LoRA 微调 10 轮而其余大模型能力保持冻结复用。

**关键实验与核心代价：** 在 StreamMER 流式协议下，对最强可比基线全量上下文重解释，TRACE 的 Acc. 为 69.47%，低于全量重解释 Always Reinterp. 的 70.18%，而上下文重解释率从 100.00% 降至 55.58%，保留了大部分全上下文增益并大幅减少不必要的多模态推理，在 MELD 与 MER2024 上也以 54.63% 与 58.21% 的重解释率接近全量水平。在线通路实时因子 (real-time factor，RTF，越低越好 ↓) 为 0.055，TRACE 为 0.091，低于全量重解释的 0.127。关键消融显示轨迹特征优于单点置信度，线性规则下 Acc. 从 66.87% 变为 68.83%，重解释率从 69.33% 降至 60.12%，可靠性建模进一步降至 55.71% 并保持 68.83% 准确率。代价是可信路由仍距最优甚远，oracle 策略以 16.52% 重解释率达到 75.50% 准确率，噪声下在线准确率从 59.87% 降至 53.62%，TRACE 恢复至 64.66% 但重解释率被动升至 68.22%。

**适用边界与深读导览：** 结论成立依赖音频主导、对话上下文可用与校准分布稳定，论文明确承认域偏移下可靠性估计退化、重解释仍有额外时延、早期视觉线索可能被忽视，且 StreamMER 取自《Friends》前两季剧本化对话，测试 815 话语中厌恶类仅 1 个样本，自然自发场景覆盖不足，不宜外推至极严实时或强噪声部署。欲深究加权损失、双头风险收益目标与轨迹特征定义，可查阅下方长文相应部分及原文附录中的特征与提示词细节。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/APTX574/Trace> — 链接可访问（HTTP 200）；README 已验证包含安装、推理与微调文档

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 单点高置信仍可能不可靠的流式情绪判断矛盾

离线视频情绪理解通常假设完整话语片段可用，模型在看完全部画面、语音与文本后给出一次标签。实时互动要求系统在证据不完整且持续变化时做出判断，例如具身交互、在线支持与远程会议分析。已有流式视频理解多关注动作或事件，常等待事件结束再决策，并把不同时刻预测当作独立静态输出，难以刻画情绪证据的累积与反转。

形式化上视频经语音活动检测切分为话语序列，当前话语仅可见历史话语与当前前缀，未来内容不可见。模型需持续估计当前话语的情绪分布并随音频到达更新。音频提供语调、停顿与节奏等低延迟线索，视觉与文本多起补充修正作用。下图对比离线全量观察与在线流式决策的分流思想。

[![原论文 Figure 1：TRACE for streaming emotion understanding.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ea45bf2a3b0e/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/ea45bf2a3b0e/figure-1.png)

> **图片来源：** 原论文 PDF 第 1 页 Figure 1（出版显示裁切）。

*论文图 1：离线全量观察与在线流式决策对比，稳定轨迹直接提交不稳定轨迹请求上下文（原论文 Figure 1）。*

像素上半为灰色长条，左侧为人物胶片图标中部为灰色波形，右侧为对话气泡箭头指向情绪预测并标注离线全量观察。下半为 t1 至 t4 逐渐变长的蓝色波形中部绿色实线连接空心圆与两个笑脸并标注稳定，指向立即提交预测。下部橙色虚线连接笑脸、哭脸与怒脸并标注不稳定指向请求上下文下方附视频文本与对话图标。

核心矛盾在于单点高置信仍可能不可靠，分布尖锐不代表证据稳定累积可能是短时波动所致。可靠判断需结合置信度、熵、稳定性与类别切换模式回答证据是否足够以及是否需要更丰富上下文。StreamMER 为此提供流式评测含 8,111 条训练话语与 815 条测试话语，评测除准确率、加权 F1 与 UAR 外还统计决策时间、重解释率与 RTF ，均为自动分类指标未采用人工听测。

### 三模块分流稳定与不稳定样本的总体流程

TRACE 采用非对称证据轨迹思路以低延迟音频前缀跟踪动态信念演化，仅在轨迹不可靠时调用高代价多模态推理。框架包含 3 个部分在线前缀信念形成负责逐前缀输出分布，轨迹校准可靠性估计负责判断提交、等待或重解释上下文信念重解释负责融合视觉、文本与邻近话语修正。前者保持低延迟后者集中处理疑难样本。

总览图自上而下展示视频流、前缀、信念轨迹、风险增益估计与分流执行。顶部区分前一话语、当前话语与未来话语的可见性中部显示音频前缀如何变为分布序列，右侧显示风险与增益仪表底部显示重解释输入与输出。请沿箭头观察主路径与双分支汇合位置。

[![原论文 Figure 2：Overview of TRACE. The framework first forms prefix-conditioned emotion beliefs from streaming…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5ee767b90b40/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/5ee767b90b40/figure-2.png)

> **图片来源：** 原论文 PDF 第 3 页，本文讨论 Figure 2（完整原页）。

*论文图 2：三模块总览，音频前缀形成信念轨迹，风险增益估计分流在线与重解释（原论文 Figure 2）。*

像素顶部为 3 段胶片前两段清晰显示人物，未来段灰化不可用当前话语下方引出 X1 至 Xt 前缀。中部青色框内波形进入增量信念构造器输出 p1(y) 至 pt(y) ，示例中喜悦由 0.23 变为 0.09 ，悲伤由 0.07 变为 0.11 。右侧红色框内风险与增益仪表均标注由低到高。底部橙色框列出视觉帧、文本、邻近话语、记忆与信念轨迹汇入修正模块后输出修正预测、解释理由与更新记忆。

执行中稳定样本保留在在线通道不稳定样本触发重解释。策略输入包含轨迹状态、风险估计与增益估计输出 3 个动作的分布并取最大者。若选择提交则采用当前信念标签若等待则继续累积前缀若重解释则采用修正结果。未来话语在默认流式协议中不可用仅作离线诊断对比避免引入不可及时获得的证据。

### 音频前缀如何形成随时间演化的情绪信念

#### 音频优先的在线信念跟踪

与完整观察后判定相比，TRACE 把完整多模态推理从默认路径移为按需调用，新增音频前缀增量信念跟踪与轨迹门控分工。信号处理上音频重采样为 16 kHz，前缀从 1.5 s 起始并以 1.0 s 步长延长，同时保留完整话语作为训练样本。在线部分采用 Qwen2.5-Omni-3B 形成分布，重解释部分采用 Qwen2.5-Omni-7B 承担跨模态复判，两者以轨迹可靠性衔接。

短前缀已含类别相关声学模式，这是音频优先的经验证据。下图按情绪类别展示早期频谱，每行左侧为 1.5 s 内前缀，右侧为完整延续，白色竖线标出 1.5 s 边界，可对比能量分布与时频结构差异。不同情绪在谐波连续性、能量集中度与节奏停顿上呈现可分趋势，为后续轨迹分析提供基础。

[![原论文 Figure 8：Complete spectrogram visualization of early audio prefixes across emotion categories.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b9c7278a2f9f/figure-7.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b9c7278a2f9f/figure-7.png)

> **图片来源：** 原论文 PDF 第 19 页 Figure 8（出版显示裁切）。

*论文图 7：早期音频前缀频谱按情绪分组，白色竖线标出 1.5 s 边界（原论文 Figure 8）。*

像素左侧按喜悦、愤怒、悲伤、焦虑、惊讶与中性分组，每组两条样本，分别以绿、红、蓝、紫、棕与灰底色区分，横轴为 0 s 至 4 s，纵轴区分高低频。多数样本时长为 4.0 s，其中愤怒第二条为 3.1 s、焦虑第二条为 3.6 s、中性第一条为 3.2 s，不足部分以黑色填充。喜悦样本在中低频呈现连续谐波纹理，悲伤样本在前 1.5 s 内能量稀疏而后段出现块状共振，焦虑样本谐波密集且起伏频繁，中性样本整体能量偏弱。同类内部仍有变化，说明短观察已具可分性但不能仅凭单点置信定夺。

在线模型将查询与当前音频前缀拼接后输出情绪标签空间上的对数几率，经归一化得到当前分布。历史预测不拼接入下一时刻输入，仅用新到音频证据更新并复用缓存以满足在线效率。训练对所有前缀施加监督，目标为当前话语标签，权重随观察比例增大而提高，促使早期形成可用信念同时更重视接近完整的前缀。原文未披露中间张量维度细节，此处不作推测。

#### 上下文重解释的分工与部件取舍

当轨迹判定当前信念不可靠时，系统进入上下文重解释，融合当前话语音频、视觉观察、文本语义、前一话语语境、历史记忆与前缀信念轨迹。视觉在该阶段以 2 fps 采样，长边调整为 448。重解释模型不做简单重分类，而是结合轨迹揭示的类别摇摆与多类竞争补充证据，给出修正标签、分类理由与更新后的记忆总结，供后续话语使用。

部件消融显示理由生成与记忆总结各有分工。完整重解释在流式数据集上准确率为 70.18%，加权 F1 为 70.00%，未加权平均召回率为 58.29%。移除记忆总结后准确率为 66.01%，加权 F1 为 65.69%，未加权平均召回率为 61.81%，即前两项下降而后一项上升。去掉解释理由后三项分别为 63.31%、61.84% 与 55.31%，相对完整模型均下降。两者结合时整体识别最稳，说明显式说理有助于扎根视听与对话证据，而记忆有助于承接前文状态。

### 风险增益双头与提交等待重解释的决策逻辑

#### 在线信念形成与轨迹状态构成

在线前缀信念形成以 Qwen2.5-Omni-3B 为骨干将流式音频前缀作为低延迟主要证据关注语调、停顿、语速与能量变化。音频前缀自 1.5 s 起始以 1.0 s 为步长向后扩展并保留完整话语作为全前缀训练样本音频重采样至 16 kHz。每个时刻输入由查询与当前音频前缀拼接构成输出情绪标签空间上的对数几率经归一化得到当前信念分布全部前缀分布连成信念轨迹。

轨迹状态由信念序列计算包含当前置信度、熵、类间间隔相邻前缀变化量及其均值与最大绝对变化连续分布散度的均值与最大值标签切换计数、局部切换数、首位标签持续比例熵曲线下面积观察比例，以及当前类别概率向量与对数概率特征。高置信与大间隔常对应尖锐信念高熵对应不确定相邻散度大说明新证据大幅改变分布频繁切换说明竞争标签尚未解决。

#### 风险增益估计与在线决策

双头模型共享编码器并输出风险与增益。风险标签指示当前在线预测是否错误增益标签指示在线错误且重解释正确的情况。训练为两项二元交叉熵之和对真正受益于重解释的样本赋予更高权重抑制重解释反而引入错误的样本影响。风险反映犯错可能增益反映上下文纠正价值两者与轨迹状态共同输入轻量策略头输出提交、等待与重解释的动作分布推理时取概率最大者。

等待意味着继续累积前缀提交沿用当前信念重解释则转入多模态修正。策略头以轨迹状态、风险估计与增益估计为条件使提交偏向稳定轨迹使等待与重解释偏向波动或长期竞争的轨迹从而在延迟与修正收益之间分配计算。

#### 选择性重解释与训练推理落实

重解释输入集合包含当前音频、当前视觉观察、文本语义、前一话语上下文、历史记忆与已形成信念轨迹其中信念轨迹用于说明在线判断为何不稳定例如频繁切换或多类长期竞争。视觉按 2 fps 采样并将较长边调整为 448 默认采用前一加当前范围不使用未来话语。输出为修正标签、分类理由与更新后的结构化记忆供后续话语使用。

在线前缀信念形成骨干为 Qwen2.5-Omni-3B 重解释骨干为 Qwen2.5-Omni-7B 两者均以 LoRA 微调 10 个周期秩为 16 缩放系数为 32 丢弃率为 0.05 作用于注意力与前馈投影。在线通路单设备批量为 4 重解释单设备训练批量为 2 梯度累积步数为 2 评估批量为 8。训练采用混合精度并分布在 8 张 GPU 上以 AdamW 优化学习率为 \(8\times 10^{-6}\) 权重衰减为 0.01 预热比例为 0.05 最大梯度范数为 1.0。

可靠性双头采用隐层维度为 128 的编码器丢弃率为 0.3 批量为 128 学习率为 \(1\times 10^{-3}\) 最多训练 300 个周期验证损失连续 30 个周期无改善即早停。可靠性触发器特征来自训练集 K 折外预测避免信息泄漏测试样本不参与拟合、阈值选择与超参调优。推理采用温度为 0 的确定性解码保证相同输入与检查点下结果可复现。

#### 理由生成与记忆总结消融

完整上下文重解释准确率为 70.18%，加权 F1 为 70.00%，非加权平均召回率为 58.29%。去掉记忆总结后准确率降至 66.01%，加权 F1 降至 65.69%，非加权平均召回率则升至 61.81%，说明记忆缺失主要损害整体判定而少数类敏感性仍得以保留。去掉解释理由后三项分别降至 63.31%、61.84% 与 55.31%，相对完整模型均下降且降幅更大，说明显式理由对三项均有支撑作用。

理由生成负责把当前话语的韵律变化、面部表情、注视姿态与对话语义组织为可核查依据，避免仅凭前缀信念直接定类。记忆总结负责把当前话语压缩为紧凑对话状态，供后续话语重解释调用，处理短促含蓄或依赖前文情绪的话语。两者搭配时重解释既立足当前证据又延续对话状态，因此完整模型在准确率与加权 F1 上取得最优并保持非加权平均召回率的整体平衡。

### 以约半数以上重解释保留多数全上下文增益

评测协议上 StreamMER 采用流式设置在线阶段仅见音频前缀重解释的额外延迟计入代价。MELD 与 MER2024 作为离线多模态基准标准设置不提供严格流式观察。可训练基线在各数据集对应划分上微调并在相同测试划分与标签空间评测闭源模型采用相同提示格式与证据范围。指标为准确率、加权 F1 与 UAR ，流式侧增加平均决策时间、归一化决策比、重解释率与 RTF 。下段列出原文 Table 1 中基线结果。

| Acc. F1 UAR | Acc. | F1 | UAR | Acc. | F1 | UAR |
| --- | --- | --- | --- | --- | --- | --- |
| Gemini-3-Flash 57.98 56.68 58.59 | 50.46 | 50.34 | 36.75 | 77.07 | 78.17 | 75.71 |
| Gemini-3-Pro 63.08 62.84 66.91 | 61.34 | 62.27 | 45.62 | 86.82 | 86.95 | 84.68 |
| Emotion-Llama 31.26 29.18 27.18 | 28.85 | 24.10 | 33.61 | 43.28 | 45.73 | 50.99 |
| AffectGPT 53.66 49.86 48.51 | 55.65 | 51.33 | 56.67 | 78.80 | 82.46 | 75.74 |
| Emotion-Qwen 59.51 58.39 48.45 | 51.76 | 52.04 | 38.51 | 82.12 | 82.50 | 80.77 |
| ViDEmo 55.46 58.10 32.25 | 57.13 | 59.20 | 46.05 | 66.55 | 66.92 | 66.98 |

表中可见通用多模态模型在三数据集上差异明显离线全量信息通常更占优势。正文报告在线前缀形成在 StreamMER 上准确率为 59.87% ，TRACE 准确率为 69.47% ，加权 F1 为 68.10% 以 55.58% 的重解释率接近全量重解释的 70.18% 。原文完整 Table 1 本精简表未列出在线仅形成、全量重解释与 TRACE 行，本展示聚焦基线子集不据此宣称全表最优。评测未给出波动范围结论成立依赖相同划分与确定性解码前提。下段以洁净与噪声对照展示在线与 TRACE 的实际运行表现。

| Condition | Online Acc. | TRACE Acc. | TRACE RR |
| --- | --- | --- | --- |
| Clean | 59.87 | 69.47 | 55.58 |
| 10-dB Noise | 53.62 | 64.66 | 68.22 |

洁净条件下在线准确率为 59.87% ，TRACE 为 69.47% 重解释率为 55.58% 。10 dB 噪声下在线降至 53.62% ，TRACE 为 64.66% 重解释率升至 68.22% 。噪声使声学证据不可靠时轨迹不稳定触发更多上下文推理部分挽回退化。该对照说明路由按证据质量自动调节计算而非固定比例调用。下图进一步从重解释预算角度比较路由效率。

下图展示准确率随重解释率变化的曲线横轴为重解释率纵轴为准确率对比 4 种路由。观察中等预算下哪种路由更快拾取增益以及高预算端差距是否收窄该对比直接反映路由效率。请结合横轴增大方向与纵轴增大方向阅读曲线高低。

[![原论文 Figure 5：Accuracy across contextual reinterpretation rates.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/59ca894629ff/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/59ca894629ff/figure-5.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 5（出版显示裁切）。

*论文图 5：准确率随重解释率变化曲线，红色轨迹可靠性在中等预算下占优（原论文 Figure 5）。*

像素中红色星形轨迹可靠性曲线在中段多位于其余 3 条蓝橙绿曲线之上在中间预算附近形成平台后继续上扬高端附近四线收敛。低端起点处红线略高说明有限预算下轨迹信息筛选更有效但优势随预算增大而收窄未在所有点上全面领先。延迟上 TRACE 的 RTF 为 0.091 ，介于在线信念的 0.055 与全量重解释的 0.127 之间快于 ViDEmo 的 0.108 ，代价是仍需对半数以上样本调用重解释。

### 轨迹特征与切换次数揭示的可靠性来源

可靠性消融对比单点置信与信念轨迹特征以及线性规则与显式可靠性建模。下表为原文 Table 3 中 4 种组合的准确率、宏 F1 与重解释率观察轨迹信息是否在更低调用下保持精度。单点置信仅描述当前分布尖锐程度轨迹特征额外刻画稳定性与切换模式该对比直接检验增益来源。

| Reliability Method | Acc.↑ | MF1↑ | RR↓ |
| --- | --- | --- | --- |
| Confidence Linear | 66.87 | 64.30 | 69.33 |
| Confidence Reliability | 67.98 | 65.87 | 64.66 |
| Trajectory Linear | 68.83 | 65.79 | 60.12 |
| Trajectory Reliability | 68.83 | 65.40 | 55.71 |

表中轨迹线性规则准确率为 68.83% ，重解释率为 60.12% 优于置信度线性规则的 66.87% 与 69.33% 。轨迹可靠性模型保持 68.83% 并将重解释率降至 55.71% ，而置信度可靠性模型为 67.98% 与 64.66% 。结果表明轨迹特征比单点置信更具信息量显式建模进一步提升调用效率但未报告方差差异需在相同触发预算下理解。切换次数分析检验轨迹不稳定性是否同时预示错误风险与纠正价值。

| Switches | Samples | Belief Acc. | Reinterp. Acc. | Gain+ | Gain- |
| --- | --- | --- | --- | --- | --- |
| 0 | 467 | 72.6 | 75.6 | 40 | 26 |
| 1 | 222 | 38.3 | 63.1 | 74 | 19 |
| 2 | 72 | 44.4 | 68.1 | 22 | 5 |
| 3 | 29 | 24.1 | 48.3 | 9 | 2 |

表中随切换次数增加在线准确率总体走低零切换组为 72.6% ，一次切换组降至 38.3% ，三次切换组仅为 24.1% 。重解释在不稳定组提升更明显一次切换组由 38.3% 升至 63.1% ，有益纠正为 74 例有害为 19 例。二次切换组由 44.4% 升至 68.1% ，三次切换组由 24.1% 升至 48.3% 。结果表明不稳定轨迹错误风险更高但上下文纠正收益也更大支持按轨迹选路。

### 上下文范围与重解释效率的取舍依据

上下文范围消融检验重解释应纳入多少证据。实验隔离第三模块对比仅当前视频、前一加当前以及前一加当前加下一三种范围目标是观察扩大窗口是否持续改善情绪重解释。其中前一加当前为默认流式兼容设置含未来者仅作离线诊断。下表为原文 Table 9 中三范围的准确率、加权 F1 与 UAR 。

| Context Scope | Acc. | W-F1 | UAR |
| --- | --- | --- | --- |
| Current | 62.53 | 62.08 | 50.26 |
| Previous + Current | 70.18 | 70.00 | 58.29 |
| Previous + Current + Next | 68.83 | 68.56 | 55.83 |

表中仅当前视频准确率为 62.53% ，前一加当前升至 70.18% ，加权 F1 为 70.00% 前一加当前加下一回落至 68.83% 。更多上下文并非总是有益未来证据可能引入说话人切换与情绪转移干扰且在线不可用默认采用前一加当前范围。该未胜出项说明相关性比窗口大小更重要。下表对比三范围的效率代价。

| Context Scope | Avg. Latency (s) | Video sec/s | RTF |
| --- | --- | --- | --- |
| Current | 0.3636 | 11.2281 | 0.0891 |
| Previous + Current | 0.8959 | 4.8809 | 0.2049 |
| Previous + Current + Next | 0.8999 | 4.8592 | 0.2058 |

表中当前平均延迟为 0.3636 s ，RTF 为 0.0891 前一加当前为 0.8959 s ，RTF 为 0.2049 仍低于 1 而保持实时。前一加当前加下一为 0.8999 s ，RTF 为 0.2058 代价相近但精度更低说明其局限主要在证据相关性而非计算量。每秒可处理视频秒数分别为 11.2281 、4.8809 与 4.8592 。结合精度结果前一加当前为最佳权衡。

### 适用边界复现前提与工程选型建议

#### 适用边界与数据约束

可靠性估计依赖校准数据的轨迹模式在显著领域偏移下可能不再可靠。上下文重解释被触发时仍引入额外延迟与计算在极严格实时约束下适用性受限。音频优先可能忽略早期视觉线索例如表情与动作视觉仅在重解释阶段介入。StreamMER 取自剧本化情景喜剧情绪多为表演性表达未来需在更自发多样的真实场景中验证。剧本化场景保留了前后对话与说话人关系便于流式评估但自发交互中的重叠语音、遮挡与话题突转仍未覆盖。

#### 可复现来源与评估条件

作者公开的代码仓库当前可用文档覆盖安装、推理与微调。在线与重解释骨干以 LoRA 微调训练采用混合精度与分布式设置触发器经 K 折外预测防止泄漏测试集不参与拟合与调优推理温度为 0 。数据集仅发布衍生标注与元数据原始视频需经合法渠道获取标注包含情绪标签、时间戳、说话人标识、上下文总结与依据。初始标注由大模型生成草稿后经 3 名标注者独立核对并多数投票约 30% 标签被修改说明草稿不作为最终真值。测试集中厌恶类仅 1 个样本多数类衡量需结合准确率、加权 F1 与 UAR 共同观察。

#### 记忆总结与解释理由的分别比较

工程选型上稳定轨迹保留在线通道不稳定轨迹分配多模态推理默认采用前一加当前范围避免未来上下文。下表为原文 Table 12 中记忆总结与解释理由消融完整 TRACE 为 70.18% 、70.00% 与 58.29% 。去掉记忆总结与去掉解释理由的作用不同需分别比较原值与消融归属。

| Setting | Acc. | W-F1 | UAR |
| --- | --- | --- | --- |
| w/o Memory Summary | 66.01 | 65.69 | 61.81 |
| w/o Rationale | 63.31 | 61.84 | 55.31 |
| TRACE | 70.18 | 70.00 | 58.29 |

表中去掉记忆总结后准确率降至 66.01% 、加权 F1 降至 65.69% ，UAR 则自 58.29% 升至 61.81% 。去掉解释生成后三项均下降至 63.31% 、61.84% 与 55.31% ，其中去掉解释理由时准确率与加权 F1 降幅更大需保留显式依据与紧凑记忆。噪声下系统会自动提高重解释率洁净条件下在线准确率为 59.87% ，TRACE 为 69.47% 重解释率为 55.58% 。案例中由喜悦转向惊讶的不稳定轨迹经对话、注视与语气证据修正为愤怒另一段在惊讶、焦虑与愤怒间波动的轨迹结合台词上下文收敛为惊讶。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频重采样为 16 kHz ，前缀从 1.5 s 起始并以 1.0 s 步长延长，视觉以 2 fps 采样且长边为 448 ，在线 RTF 为 0.055 ，TRACE 为 0.091 ，全量重解释为 0.127
- **训练与评测数据**：StreamMER 源自前两季情景喜剧，含 8,111 条训练话语与 815 条测试话语对应 365 与 40 个片段，时长为 9.41 h 与 0.92 h ，另在 MELD 与 MER2024 官方划分上评测
- **算力与训练耗时**：以混合精度在 8 张 GPU 上经分布式训练，延迟在相同硬件与推理配置下对比具体型号原文未披露
- **核心超参数与配置**：在线与重解释骨干以 LoRA 微调 10 个周期，秩为 16 ，缩放系数为 32 ，丢弃率为 0.05 ，在线学习率为 0.000008 ，可靠性模型隐层为 128 ，丢弃率为 0.3 ，批大小为 128 ，学习率为 0.001
- **推理速度与部署开销**：在线信念 RTF 为 0.055 ，TRACE 为 0.091 ，全量重解释为 0.127 ，重解释率在三数据集上为 55.58% ，54.63% 与 58.21% ，推理温度为 0
- **开源产物与协议状态**：作者代码当前可用，说明覆盖安装推理与微调，数据集仅发布衍生标注与元数据，原始视频需经合法渠道获取
- **附录与补充材料要点**：附录覆盖数据构建与统计，信念轨迹分析，上下文范围，鲁棒性与泛化，解释与记忆消融实现细节，轨迹特征，提示模板与完整频谱可视化，并声明局限与伦理

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.5/10** | 创新 7.6/10 | 技术严谨 6.6/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 7.3/10
- 排名：前25% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.emnlp-main.554`
- 会议来源：[官方记录](https://aclanthology.org/2026.emnlp-main.554/) · [官方 PDF](https://aclanthology.org/2026.emnlp-main.554.pdf)
- DOI：`10.18653/v1/2026.emnlp-main.554`
- Track：EMNLP 2026 Main

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：音频前缀信念轨迹与双头风险收益可靠性估计及选择性多模态重解释形成完整低时延决策闭环。

- 核心优势：以55.58%重解释率实现69.47%准确率接近全量70.18%并将RTF从0.127降至0.091的准确率代价权衡实测扎实。

- 核心优势：轨迹特征对单点置信度的直接消融及多策略决策对照支撑稳定性即可靠性的核心主张。

- 主要短板：可靠性估计依赖校准轨迹模式域偏移下退化且当前路由距oracle上界差距显著漏检误触发并存。

- 主要短板：StreamMER测试815话语中厌恶类仅1个样本致UAR估计不稳且剧本化对话自发场景覆盖不足。

- 主要短板：未披露GPU型号与训练时长且未提及模型权重完整媒体未开放致复现与复用受限。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
