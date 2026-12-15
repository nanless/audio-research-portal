---
title: "Pianoid: 3D Pianist Body Motion Generation from MIDI"
date: 2026-12-15
draft: false
description: "以符号乐谱生成 26 个关节点全身动作为目标，Pianoid 以四阶段混合流程仅在躯干保留扩散，表达比率与双路感知研究证实以更高位置误差换得更强表现力"
tags: ["扩散模型", "模型评估", "音乐", "音乐驱动演奏动作生成"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "从 MIDI 生成三维钢琴家全身动作：数据定划分与选择性扩散"
paper_digest_original_title: "Pianoid: 3D Pianist Body Motion Generation from MIDI"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-287"
paper_digest_workbench_source_sha256: "aab1358c2ee4cd21674626f72e3c65e6844b44ad0489e4f29c71579fcef11a54"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_287.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1RLEeJJApmO36S3OP0YqDnytozjbXEeiW&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "以符号乐谱生成 26 个关节点全身动作为目标，Pianoid 以四阶段混合流程仅在躯干保留扩散，表达比率与双路感知研究证实以更高位置误差换得更强表现力"
paper_digest_reader_sections: [{"heading":"从琴键到全身：为何三维躯干长期缺位","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"四阶段混合流程总览与耦合分析定出的拆分依据","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"手腕回归与躯干扩散：一对多只留一处随机","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"手肘相对坐标与下肢调制：单峰跟随用确定性求解","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"平均误差奖励塌缩：表达比率与双路感知研究给出代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"单语料与无力度标注下的假设边界与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["KAIST"],"name":"Joonhyung Bae"},{"affiliations":["KAIST"],"name":"Juhan Nam"}]
paper_digest_abstract_sha256: "15817c554c635fcc7f7b06825df35ca3a553a2ad009872b10a64e8f90c43ae47"
paper_digest_sidecars: {"citation.bib":{"sha256":"35078d77200e4dd7c25210fb96bc68a10325e481ceb5b64433ab930bf380a4a9","url":"/audio-research-portal/client/papers/2026-12-15/conference-c4b65052db0e7d7d579dffc5/citation.bib"},"citation.json":{"sha256":"2e3b87a72b9015b73a991611a221b9ac100ba9d71a66d8e17a61e869470ad0ff","url":"/audio-research-portal/client/papers/2026-12-15/conference-c4b65052db0e7d7d579dffc5/citation.json"},"citation.ris":{"sha256":"0a01d6387c53220f0ef9317cfec6eab2edc6fc8c3a0a004a4df46e7b41254728","url":"/audio-research-portal/client/papers/2026-12-15/conference-c4b65052db0e7d7d579dffc5/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d524516e503b29e5116dd4f39de786e60bff5992ae2657285d78dcbc139f24ed","url":"/audio-research-portal/client/papers/2026-12-15/conference-c4b65052db0e7d7d579dffc5/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-287"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_287.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1RLEeJJApmO36S3OP0YqDnytozjbXEeiW&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "cc81abe5feaaa1abb44a4a91c2d65566d32a34e3c5e00f5b5f52256a0f5b1c1a"
paper_digest_api_reader_plan_sha256: "e53ef4ca084ac278b6b4398e15ebca636987962dc1a281a2b5d1723a618671a9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "7a330a493e68e3438b24be3ea03193e2b8257878c36efc24a051ac8164914022"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "bb6f2a366c314c84db23f84053238e338234af101ae154117e6c7b5527dc7b84"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5caeb54c525ceb09df25c1dad8e219dd55893f10dcc64b7d05bef9d6e36db588"
paper_digest_api_reader_resource_count: 1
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"research_focus","id":"research_focus.evaluation","label":"模型评估"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"}]
paper_digest_primary_method: "扩散模型"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "b8f52aa379f413f575682573b915526df7442e09371e208abbf8feae08973150"
paper_digest_publication_view_derivation_sha256: "fc54e1bb640e29c4584636c6a17768c296acbe49f55258d77598d21a0df8a9c7"
paper_digest_publication_view_article_sha256: "5c8474d931dc0cd07ed073a1ea941ca1e7ac4241eaa4e3751c4f3666cd017795"
---

# 📄 从 MIDI 生成三维钢琴家全身动作：数据定划分与选择性扩散

> 英文题目：*Pianoid: 3D Pianist Body Motion Generation from MIDI*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-287`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_287.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1RLEeJJApmO36S3OP0YqDnytozjbXEeiW&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)
- **研究重点**：[模型评估](/audio-research-portal/papers/?concept=research_focus.evaluation)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 7.5/10 | 技术严谨 7.8/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Joonhyung Bae：KAIST
- Juhan Nam：KAIST

## 📌 核心摘要

**问题与瓶颈：** 输入为不含逐音符力度信息的 MIDI 音高与音符开 / 关事件，输出为 60 fps 下 26 关节三维全身动作，需同时再现触键几何与躯干摇摆、肩部上提和头部倾斜等表情性姿态。现有路线或仅建模手部，或停留于二维 8 关节上半身，或以音频而非符号音乐为条件，且多沿用肩肘腕成组的臂单元划分并以确定性回归统一建模。根本失效在于目标形态误判，躯干摇摆是一对多映射，确定性回归坍缩为条件均值而接近静止，MPJPE（平均每关节位置误差，越低越好 ↓）反而奖励这种坍缩并掩盖欠表达。

**核心思路与方法架构：** 与保留全部第二阶段组件的单阶段整体扩散基线相比，实质增量是以数据耦合重划身体分区并仅在躯干一对多子问题上保留随机扩散，其余三阶段保持确定性回归。60 帧 MIDI 特征（钢琴卷帘、起始掩码、起始密度、时长与音程比，共 352 维）先经第一阶段双向长短期记忆网络（BiLSTM，隐藏 512，6 层）回归为 6 维双腕坐标，再与起始密度共同送入第二阶段人体运动扩散模型（MDM，隐藏 256，8 层，DDIM 采样 45 步）生成 10 关节 30 维躯干主干（头部 4、躯干 4、肩部 2），其中肩部按耦合分析归入主干而非手臂。主干与手腕及音高范围再经第三阶段 BiLSTM（隐藏 256，6 层）回归肩相对坐标系下肘部，最后第四阶段特征调制（FiLM，隐藏 128，4 层）仅以前脊柱 C7 与 T10 共 6 维驱动 10 个下肢关节，全链为串行级联离线推理。逐轴 z 分数归一化平衡横向与垂向学习，DDIM 步数充当表达度旋钮，直击均值坍缩根因。

**关键实验与核心代价：** 在 MOSA 80 个测试序列上，Pianoid 的 MPJPE 为 92.1 mm，高于 Li2018 改编版的 76.7 mm。同一划分下对称对数偏差（Δ1，越低越好 ↓）Pianoid 为 0.42，低于 EDGE 改编版的 0.46，也低于 MDM 改编版的 0.79 和 Li2018 改编版的 1.36。同一划分下 ER 范围比（目标为 1.00）Pianoid 为 1.12，接近真值程度优于 EDGE 改编版的 0.71。同一划分下 ER 速度比 Pianoid 为 0.92，接近真值程度优于 EDGE 改编版的 0.51。同一划分下 ER 抖动比 EDGE 改编版为 0.69，接近真值程度优于 Pianoid 的 0.34。同一划分下主干加速度比 EDGE 改编版为 0.54，接近真值程度优于 Pianoid 的 0.44。同一划分下手腕 Z 轴范围比 Pianoid 为 0.76，接近真值程度优于 MDM 改编版的 0.38。人工两选一（2AFC）评测未用神经代理指标，28 名非专家以 89.5% 偏好 Pianoid 超过 EDGE 改编版，真值以 78.3% 胜过 Pianoid。主导消融显示确定性主干使 Δ1 恶化至 1.41，手腕 Z 轴对数比损失以原文所述约 10 mm 代价将范围比恢复至 0.85。

**适用边界与深读导览：** 结论成立于 MOSA 西方古典 8 名钢琴家语料与无力度 MIDI 条件，未覆盖非西方、业余即兴与身份泛化，未见曲目泛化除 12 个样本外证据不足，部署前需更广语料验证，项目页提供音频同步交互对比可对照躯干与手腕现象核对基线差异。值得深读的线索是肩与躯干高耦合如何改写级联方向与扩散放置，以及位置误差与表达性度量在极端样本上为何给出相反排序。

## 🔗 开源与复现资源

- 论文所列链接：<https://joonhyungbae.github.io/pianoid/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 从琴键到全身：为何三维躯干长期缺位

钢琴演奏是全身活动，躯干摆动、肩部上提与头部倾斜与音符一同传递乐思，观众在看到身体动作时往往感到演奏更具表现力。此前计算模型大多停留在手部与手指轨迹，或仅覆盖二维上半身的少量关节点，另有工作以音频而非符号音乐为条件。尚无系统能从符号音乐直接生成三维全身钢琴家动作，这正是本文要填补的空白。

输入为重建自标注的音高与音符开关事件，不含逐音符力度与指法细节。语料为 272 个序列，覆盖 8 位演奏者、14 首曲目，亨乐版难度 3 级至 8 级，动作以 60 fps 记录 26 个关节点。目标是在坐姿触键与键盘可达约束下，直接生成与语料帧率一致的三维全身动作。

#### 坍缩与对立响应

确定性回归在一对多目标上易坍缩为条件均值，躯干摆动即属此类。相同乐谱与手腕轨迹仍可对应多种合理摆动形态，数据集中演奏者间方差约为组内 9.1 倍，回归模型倾向输出近乎静止的均值形态。平均关节位置误差对此惩罚不足，甚至会奖励更接近均值的静止预测。

单一条件通路亦难以拟合方向相反的部位响应。音符密度上升时手腕活动增加约 17%，头部活动反而下降约 16%，两者符号相反。不同部位还需要不同时间窗与提前量，脊柱侧向摆动领先按键约 65 ms。若沿用肩肘腕捆为手臂单元的旧划分，肩部归属便与实测耦合相悖。

#### 度量与裁决分工

为暴露上述坍缩，论文报告逐轴表达比率，包括范围、速度与急动度，分别在三轴上比较预测与真实动作的极差、平均绝对速度与平均绝对急动度。真实动作匹配时三者均为 1，低于 1 为表达不足，高于 1 为表达过度。三者经对称对数偏差聚合为 \(\Delta_{1}\)，同倍数的不足与过度受到相等惩罚，仅作合理性检查。

四阶段划分与随机模块位置均从耦合分析中读出而非事先固定。手腕预测颈胸交界相关达 \(r = 0.66\)，而音高直接预测该部位仅 \(r = 0.10\)，故手部须先行并驱动躯干。脊柱驱动骨盆相关达 \(r = 0.86\)，故下肢置于末端。四点贡献分别为首个三维全身系统、倒置手臂边界的数据驱动分组、选择性扩散布置与对称偏差加双路感知验证，最终裁决交给 28 位非专家观众的两项迫选与 9 位职业钢琴家的主题访谈。

### 四阶段混合流程总览与耦合分析定出的拆分依据

要看清手部为何先行、躯干为何集中随机性，可先对照左侧坐姿骨架与键盘的相对位置，以及右侧第一阶段从符号输入到手腕输出的变换关系。左侧以不同颜色区分头躯干、手臂与下肢的归属，右侧框内自上而下给出输入维度、时序建模模块与输出关节点，侧边引线暗示手腕输出将作为后续躯干生成的条件，肩部归属遵循躯干耦合更强的结论。

[![原论文 Figure 1：Pianoid pipeline (4-stage hybrid).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/0f8626165632/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/0f8626165632/figure-1.png)

> **图片来源：** 原论文 PDF 第 4 页，本文讨论 Figure 1（完整原页；图注未完整抽取，以原页为准）。

*论文图 1：坐姿骨架与键盘相对位置及第一阶段从符号特征到手腕位置的变换关系（原论文 Figure 1）。*

左侧呈现演奏者坐在键盘前的三维骨架，键盘平面为空间参照，手腕贴近琴键而躯干与下肢保持坐姿约束，颜色分组把肩部划入躯干侧而非手臂侧。右侧第一阶段框内以 352 维符号特征为输入，经双向长短期记忆网络 (BiLSTM) 得到双侧手腕位置，箭头方向表明时序上由手到身体的级联走向。完整流程按手腕到主干再到手肘与下肢排布，仅在主干处保留随机采样，其余阶段均用确定性回归实现，阶段顺序与生成器选择都对应耦合分析的结论。

拆分依据来自对全部演奏者的系统性相关分析，原始逐轴坐标序列未经滤波或去趋势，级联统计取躯干摆动所在的侧向轴，并以线性残差剔除共享音乐驱动的影响。分析把运动方差相差数倍的部位分开处理，为手腕与躯干分别设置条件通路与时间窗，把下肢视作被动跟随脊柱的末端。训练与验证划分在演奏者层面隔离，测试仅用于最终报告，验证集用于选择采样步数一类超参，避免以测试表现反推结构。

### 手腕回归与躯干扩散：一对多只留一处随机

符号侧每帧拼接钢琴卷帘、起音掩码、逐键起音密度与持续时长及起音间隔比率，形成每帧 352 维特征，动作侧以 60 fps 采样对应连续帧序列。第一阶段以 6 层双向长短期记忆网络建模该矩阵，隐层维度为 512，输出为双侧手腕的三维位置，即每帧 6 维。损失在位置与速度绝对误差之外，另对垂直轴范围与标准差施加尺度不变对数比率约束，用以保留触键下沉的垂直签名，该约束以约 10 mm 位置误差为代价恢复垂直范围。

第二阶段把预测手腕与起音密度融合为 10 个关节点的主干，包含头部 4 点、躯干 4 点与双肩 2 点，共计每帧 30 维。目标先做逐关节点逐轴标准化，使方差较大的侧向轴不再压制垂直上提轴，再以运动扩散模型（MDM）学习分布并在推理时以去噪扩散隐式模型（DDIM）反向采样生成摆动。肩部分组依据是肩与躯干的片段平均绝对相关为 0.65 至 0.87、均值 0.81，而肩与同侧手腕仅为 0.25 至 0.48、均值 0.37，14 首乐曲逐曲检验均偏向躯干侧，显著性为 \(p = 1.2e-4\)。

#### 主干分布学习与表达旋钮

需区分训练目标与推理方向。训练沿正向学习从预测手腕与起音密度到主干分布的映射，目标是拟合多位演奏者在相同条件下的摆动多样性，躯干摆动在数据集中呈一对多，演奏者间方差达 9.1 倍。推理则从噪声出发沿反向逐步去噪，经数十步采样得到一条具体摆动轨迹，步数本身成为表达强弱的连续旋钮，步数过少欠表达而过多则过表达。全程为参数化生成与特征融合，无动作库检索环节。

步数选择在验证集上预先固定。在 34 个验证序列上 10 步至 50 步扫描使对称偏差在 30 步、45 步与 50 步持平在 0.03 以内，预先固定的范围比率对数绝对值决胜规则选定 45 步，80 个测试序列仅做最终报告，避免以测试调参。确定性回归在此分支坍缩为条件均值，仅保留约 0.34 倍速度与 0.48 倍范围，而扩散采样恢复范围比率至 1.12 附近。

#### 肘部与下半身的确定性回归

第三阶段把预测手腕、胸部与肩部共 18 维空间位置，加上起音密度与音高范围，映射为相对同侧肩部的肘部位置，采用隐层 256 维共 6 层的双向长短期记忆网络。确定性回归在此占优，肩部采用相对坐标只作条件而不作目标，避免绝对肩部与相对肘部经由共享肩部项的静默梯度相消。对预测肩部训练而非对真实肩部训练弥补级联中的教师强制落差，解剖学分组下位置误差由 86.2 mm 降至 82.9 mm，改善 3.3 mm，左右不对称小于 2 mm，权重为 0.2 的轻量对数比率约束使肘部急动比率恢复至 1.02。同等算力下扩散模型达 293.9 mm 且急动过表达 12.25 倍，证实随机采样不适配单峰肘部旋转。

第四阶段把预测脊柱上段共 6 维输入经特征调制映射至 10 个下半身关节点，采用隐层 128 维共 4 层的调制网络。脊柱驱动骨盆的被动跟随相关达 0.86，坐姿下半身几乎静止而被动跟随脊柱。起音密度与自监督钢琴表征分别使误差增加 0.4 mm 与 7.0 mm，改用双向长短期记忆网络亦多出 2.0 mm，因而仅以预测脊柱为输入达到 70.7 mm，四个阶段按手部先行、主干居中、肘部随后、下半身居末的级联方向联合评估。

### 手肘相对坐标与下肢调制：单峰跟随用确定性求解

第三阶段处理单峰的手肘回转。输入为预测手腕、胸部与肩部的空间拼接共 18 维，加上音符密度与音域特征，输出为相对同侧肩部的手肘位置。一旦腕肩固定，肘部回转角呈集中分布，原文报告为正负 12 度区间内的单峰形态，此时随机采样反而成为负担，因而沿用 6 层双向长短期记忆网络做确定性回归，隐层维度为 256。

训练时以预测肩部而非真实肩部为输入，以缩小级联中上下游分布不一致，解剖学分组下肘部位置误差由 86.2 mm 降至 82.9 mm，左右不对称性控制在 2 mm 以内。肩部仅作条件而不作目标，避免绝对肩部损失与相对手肘损失经由共享肩部项相互抵消，两者呈负相关 \(r = -0.975\)。轻量对数比率约束权重为 0.2，肘部单独急动度达 1.02 倍，恢复与真实动作相符的时间动态。

#### 回转分支的对照证据

同等训练算力下的扩散模型在肘部完全失效，位置误差达 293.9 mm，急动度表达过度达 12.25 倍，推理步数在 25 步至 200 步范围内扫描仍高达 199 mm 至 306 mm。这确认随机采样是单峰回转的错误归纳偏置，而非容量不足。解剖学分组本身是主因，将肩部归入主干后肘部垂直范围提升约 10 倍，急动度提升约 4 倍。

#### 下肢被动的轻量调制

第四阶段处理被动下肢。输入仅为颈胸交界与胸椎中段的 6 维脊柱信号，经特征调制生成 10 个下肢关节点，网络为 4 层、隐层维度为 128 的轻量结构。分析发现坐姿下肢几乎静止且被动跟随脊柱，脊柱到骨盆的相关高达 \(r = 0.86\)，因而附加音乐特征反而引入噪声。

仅用脊柱的调制达到下肢整体 70.7 mm，其中骨盆 48.5 mm、腿部 85.6 mm。附加音符密度与自监督钢琴表征分别增加约 0.4 mm 与 7.0 mm 误差，换用更大容量的时序回归亦多出约 2.0 mm。帧率全程保持 60 fps 不变，无降采样或码本量化环节。

四阶段在推理时按手腕到主干再到手肘与下肢的固定顺序执行，前一阶段的预测输出直接作为后一阶段的条件，不存在跨阶段检索或外部记忆融合。训练目标按阶段独立设计，位置与速度绝对误差保证贴合，垂直轴与动态轴的对数比率约束防止高方差轴主导学习。原文未披露冻结与联合微调边界，复现时应按各阶段独立训练加级联评测理解。

### 平均误差奖励塌缩：表达比率与双路感知研究给出代价

评测基于 MOSA 语料的 272 个序列，涵盖多位演奏者与 14 首亨乐版难度 3 级至 8 级曲目，动作以 60 fps 采集共 26 个关节点，符号侧由标注重建且不含力度与指法。划分为训练 158 个、验证 34 个与测试 80 个序列，训练与验证测试在演奏者层面隔离，仅两首最难曲目将部分已见演奏者划入测试以考察跨曲目泛化。对照的 Li2018、MDM-adapted 与 EDGE-adapted 三套已发表方案均以原文结构与损失在相同训练划分上重训，仅把条件改为符号输入，另设 Single-Stage MDM+zs 与 BiLSTM 主干两种消融以分离层次与随机性的贡献。客观侧以关节位置误差与逐轴表达比率互补，感知侧以双选项迫选与主题访谈为最终裁决，显著性来自被试内检验而非重采样区间。

表达比率按序列计算再在 80 个测试序列上平均，范围取逐轴极差之比，速度取一阶差分绝对均值之比，抖动取三阶差分绝对均值之比，理想值均为 1。对称偏差取三者对数绝对均值，过表达与欠表达同倍数时惩罚相等，极小值钳制未在测试中触发，三轴序列间最大相关绝对值仅为 0.26，接近独立维度。自助区间仅描述采样波动，基线逐样本输出未保留故不做配对检验，组间差异以后续被试内非参检验与混合模型为准。

#### 主基准在更高误差下赢得表达性

位置误差最低者为二维骨架卷积循环方案 (Li2018) 的 76.7 mm，但其手腕垂直范围仅为真实的 0.17 倍，抖动高达 13.1 倍，加速度比达 10.5 倍，对称偏差为 1.36，呈现为赢得误差的近静止坍缩。动作扩散适配 (MDM-adapted) 为 88.2 mm，范围 0.82 而速度 0.46、抖动 0.25、手腕范围 0.38 与加速度 0.25，对称偏差为 0.79，在各轴均欠表达。舞蹈生成适配 (EDGE-adapted) 为 80.2 mm，抖动 0.69 与加速度 0.54 为对照中最接近 1 者，但在范围与速度上欠表达更甚，对称偏差为 0.46。

Pianoid 以 92.1 mm 的更高误差换得范围 1.12、速度 0.92、抖动 0.34 与对称偏差 0.42，在范围、速度、手腕保持与对称偏差四项上居首，在抖动与加速度两项上居次。分部位误差遵循耦合层级，骨盆 47.4 mm 与手腕 64.1 mm 最易预测，头部 111.1 mm 最难，躯干、手肘、肩部与腿部分居其间。自助区间在误差、范围、速度与手腕保持上与所有对照无重叠，与舞蹈适配的对称偏差区间在边界相接，被试内检验对照舞蹈适配为 \(p \lt  0.01\)、对照其余为 \(p \lt  10^{-10}\)。

#### 分阶段消融隔离每处修正的失效模式

第二阶段消融显示确定性主干以约 20 mm 的误差优势取胜，但对称偏差达 1.41 而近乎静止，扩散在 45 步时恢复至 0.42，30 步、45 步与 50 步分别对应 0.40、0.42 与 0.43 的平台，预设决胜规则选 45 步，回退至 30 步仅带来误差减少 1.4 mm 与偏差减少 0.02 的变化。单阶段 MDM 虽把误差降至 81.1 mm，却在各轴均欠表达而偏差为 0.71，证实层次带来的增益无法被表征单独替代。第三阶段中解剖学重组把肘部垂直范围提升 10 倍、抖动提升 4 倍，消除了肩部垂直与相对肘部垂直间 \(r = -0.975\) 的隐性抵消，预测输入训练带来 3.3 mm 的解剖学误差改善，扩散在匹配算力下达 293.9 mm 且抖动过表达 12.25 倍。

第一阶段中仅位置与速度损失时误差最优但垂直范围坍缩，速度匹配因侧向轴主导而恶化，仅垂直轴对数比率约束以约 10 mm 的误差代价恢复范围比率至 0.85。第四阶段中仅脊柱特征调制达 70.7 mm，附加音符密度或自监督钢琴表征分别增加 0.4 mm 与 7.0 mm，换用循环回归增加 2.0 mm，证实坐姿下肢被动跟随而音乐特征徒增噪声。每处修正的误差代价均为有意为之，表达比率将其暴露而位置误差将其掩盖。

#### 双路感知研究定位残余差距

28 位非专家完成每种配对 313 至 315 次试验，Pianoid 对照 MDM-adapted、BiLSTM 主干、Li2018、EDGE-adapted 与单阶段 MDM 的偏好率分别为 93.3%、91.1%、94.9%、89.5% 与 87.2%，混合模型校正后均达 \(p \lt  0.001\)。潜变量排序把真实动作记为 0，Pianoid 为负 1.28，对照处于负 3.20 至负 4.19 之间，真实动作以 78.3% 胜出，评分者一致性为 0.43，跨 4 种稳健性变体偏好均超 0.87。

9 位职业钢琴家访谈形成四主题，7 位指出重音前预判缺失与同音反复八度垂直触键缺失，5 位指出抒情片段躯干漂移相位超前而非幅度不足，主干能量达真实的 2.22 倍，4 位呈现注意锚点分化而 3 位提及注视与肘部僵硬。频谱佐证腕部 8 至 25 Hz 能量比仅为 0.03，躯干音频 2 Hz 互相关真实动作在 6 探针中赢 5 次但 \(p = 0.11\) 而样本不足。在误差极端探针中，7 位拒绝 62.7 mm 的最优误差片段而 5 位接受 180 mm 的最差片段，对称偏差以 0.58 对 0.60 与专家一致而误差排序倒置。

### 单语料与无力度标注下的假设边界与复现前提

评价局限于单一语料的西方古典曲目与学院派职业演奏，272 个序列覆盖 8 位演奏者与亨乐难度 3 至 8 级，不足以支撑跨风格泛化。测试共 80 个序列，其中 12 个为已见演奏者未见曲目，用于考察曲目泛化，其余 68 个考察未见演奏者泛化。未见曲目占比有限，结论只能视为初步验证，而非跨曲库保证。

符号侧仅用音高与音符开关事件，无逐音符力度标注，采样器需自行补足重音所需的动态起伏，这与专家指出的重音前预判缺失与重复八度垂直触键缺失直接相关。阶段划分与顺序经耦合分析论证而未穷举其他排序或分组，因而只能称合理而非最优。感知刺激以 26 关节点骨架叠加键盘平面并同步音频呈现，比较在相同划分与相同指标下进行。

#### 可迁移原则与残余差距

数据驱动的分组与选择性随机生成是两条可迁移原则，小提琴运弓、鼓组加花与指挥等结构相似领域仍是自然候选，但需重新验证耦合与分布形态。对称偏差仅作合理性检查而非独立验收标准，最终裁决依赖感知研究。28 位非专家观众在自然度提示下给出两选一偏好，9 位具 10 年至 30 年练琴经验者通过主题访谈定位相位错位而非幅度不足，躯干漂移被判为相位而非幅度亏缺。

对称偏差的最强证据来自两段位置误差极端探针。7 位专家否决位置误差最优片段 62.7 mm，5 位专家接受位置误差最差片段 180 mm，专家判断与位置误差排序相反。对称偏差给出 0.58 对 0.60 的排序，与专家一致，而位置误差则完全倒置。频谱分析亦佐证该判断，手腕 8 至 25 Hz 能量仅为真实动作的 0.03 倍，躯干能量则达 2.22 倍，躯干与音频在 2 Hz 互相关以真实动作在 6 段中占优 5 段，显著性为 \(p = 0.11\) 而检验力不足。

#### 复现与伦理前提

部署于教学或辅具前应等待更广语料的复核，不宜将表现力结论外推至非西方、业余或即兴传统。模型不含身份条件，不做演奏者模仿扩展。两项研究均经机构审查委员会批准，编号为 KAISTIRB-2025-75，受试者知情同意并获得报酬，真实动作来自公开语料的授权使用，覆盖经专业训练的职业演奏者并获开放研究许可。

复现前提需区分三件事。论文正文给出项目页面链接并称包含代码、预训练检查点、分析脚本、访谈提纲与音频同步交互对比，该链接仅表明论文提及且可访问，不足以认定作者已开源，是否可直接运行需对照页面说明与权重下载自行确认。训练与推理配置见规格卡，缺失的硬件型号、耗时与实时系数按原文未披露处理，勿按惯例补足未给超参，所给材料未见附录。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：动作捕捉为 60 fps，符号特征每帧 352 维，主干每帧 30 维，手腕每帧 6 维，脊柱输入 6 维，推理经 DDIM 反向采样，原文未披露音频采样率、帧长步长、码率、前瞻延迟与实时系数
- **训练与评测数据**：MOSA 语料共 272 个序列，覆盖 8 位演奏者与 14 首亨乐版难度 3 级至 8 级曲目，动捕为 60 fps 下 26 个关节点，符号由标注重建且不含逐音符力度与指法，划分为训练 158 个、验证 34 个与测试 80 个序列，训练用前 5 位演奏者，验证与测试分别对应其余演奏者并含少量已见演奏者未见曲目样本
- **算力与训练耗时**：原文未披露 GPU 型号数量与整批训练耗时及单条推理时延与显存占用，训练配置为批量 16、至多 500 轮、验证误差早停等待为 50 轮，推理硬件未披露
- **核心超参数与配置**：优化器为 AdamW，学习率为 \(1e-4\)，批量为 16，至多 500 轮，早停等待为 50 轮并以验证误差为准，第一阶段双向长短期记忆网络隐层 512 与 6 层，第二阶段扩散隐层 256 与 8 层并以 DDIM 采样，第三阶段隐层 256 与 6 层，第四阶段特征调制隐层 128 与 4 层，对数比率权重在第三阶段为 0.2
- **推理速度与部署开销**：推理按手腕到主干再到手肘与下肢顺序级联执行，主干经 DDIM 反向采样多步生成，原文披露步数选择规则与验证过程，原文未披露实时系数、首帧时延、吞吐与显存占用，整批耗时与单条时延未区分报告
- **开源产物与协议状态**：论文正文给出项目页面链接并称包含代码、预训练检查点、分析脚本、访谈提纲与音频同步交互对比，该链接仅表明论文提及且可访问，不足以认定作者已开源，是否可直接运行需对照页面说明与权重下载自行确认
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 MOSA 80 序列上 Δ1 为 0.42 优于 EDGE 改编版 0.46 与 MDM 改编版 0.79，ER-range 1.12 与 ER-speed 0.92 接近真值最优。

- 核心优势：28 名非专家 2AFC 以 89.5% 至 94.9% 偏好 Pianoid 胜全部基线与单阶段消融，真值仍以 78.3% 胜出形成完整排序。

- 核心优势：基于 272 序列耦合分析肩-躯干均值|r|0.81 高于肩-腕 0.37，14/14 曲目方向支持躯干且二项符号检验 p=1.2e-4 支撑解剖分区。

- 主要短板：MPJPE 为 92.1mm 差于 Li2018 改编版 76.7mm 且 ER-jerk 0.34 与 AccR 0.44 次于 EDGE 改编版 0.69 与 0.54，未实现全指标最优。

- 主要短板：结论限于 MOSA 西方古典 8 人单语料，未见曲目仅 12/80 样本且专家 N=9 与频谱佐证 n=6 欠功效导致泛化证据不足。

- 主要短板：名义参数量总量与训练硬件型号时长及完整种子管理未披露，仅给出隐藏维度层数与优化器学习率批量等配置。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
