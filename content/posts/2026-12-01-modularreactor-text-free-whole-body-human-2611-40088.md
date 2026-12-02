---
title: "ModularReactor: Text-Free Whole-Body Human Reaction Generation"
date: 2026-12-01
draft: false
tags: [语音驱动手势生成, 流匹配, 状态空间模型, 语音]
categories: [论文速递]
description: "针对无交互描述时生成协调全身反应的难题，ModularReactor 以 P→B→{H,F} 分层流匹配与独立意图推断依次生成落位身体手与面部，在 Inter-X 与 InterHuman 上取得相当或最低的 FID 与更低的关节误差，在会话上改善身体手势距离但手部与文本对齐仍落后于专用基线。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.40088"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无描述全身反应生成：分层流匹配同时支撑肢体交互与会话"
paper_digest_original_title: "ModularReactor: Text-Free Whole-Body Human Reaction Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.40088v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.40088v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.40088v1.pdf"
paper_digest_primary_task: "语音驱动手势生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "流匹配"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对无交互描述时生成协调全身反应的难题，ModularReactor 以 P→B→{H,F} 分层流匹配与独立意图推断依次生成落位身体手与面部，在 Inter-X 与 InterHuman 上取得相当或最低的 FID 与更低的关节误差，在会话上改善身体手势距离但手部与文本对齐仍落后于专用基线。"
paper_digest_reader_sections: [{"heading":"无描述反应生成要同时解决落位身体手与面部的协调难题","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"分层条件结构 P 到 B 再到手与面部与离线合成总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"共享流匹配网络、双向状态建模与意图嵌入","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"放置身体手与面部四模块的表征冻结与采样执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"三套评测下分布接近度关节误差与会话手势面部的对比","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"逐项消融显示放置种子与模块拆分对位置误差的影响","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"离线假设误差传递与复现前提下的选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Univ. Lille, CNRS, Centrale Lille, Institut Mines-Télécom, UMR 9189 CRIStAL, F-59000 Lille, France","IMT Nord Europe, Institut Mines-Télécom, Univ. Lille, Centre for Digital Systems, F-59000 Lille, France"],"name":"Hajra Anwar Beg"},{"affiliations":["Univ. Lille, CNRS, Centrale Lille, Institut Mines-Télécom, UMR 9189 CRIStAL, F-59000 Lille, France","IMT Nord Europe, Institut Mines-Télécom, Univ. Lille, Centre for Digital Systems, F-59000 Lille, France"],"name":"Mohamed Daoudi"},{"affiliations":["SCALab, Univ. Lille, CNRS, France"],"name":"Angela Bartolo"}]
paper_digest_abstract_sha256: "ff754de1bf8d9a585063ca42174a4fa79d18d8ff7d5051b04545fbb6f8e30d3e"
paper_digest_sidecars: {"citation.bib":{"sha256":"984604b59d08ebf8013a426974fea6a454314bb9512a5ce19e9e9466b06221dc","url":"/audio-research-portal/client/papers/2026-12-01/2611-40088/citation.bib"},"citation.json":{"sha256":"9ce53ceabc6d977cf7dcb44c0b0eed891470a49d0e684c4618dc6aa92d1f1589","url":"/audio-research-portal/client/papers/2026-12-01/2611-40088/citation.json"},"citation.ris":{"sha256":"ed5710300faac13eb159b5ece5891da8e304e5aa3e82e1d6f106bbb79f5a953a","url":"/audio-research-portal/client/papers/2026-12-01/2611-40088/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"3de91aa1eb1e8a5b8713b7c2b07aa287880a78a33a1d53f7e508f1f6433b62b5","url":"/audio-research-portal/client/papers/2026-12-01/2611-40088/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9d42a8e14d8230ecfee33cd9acc600b00c1d4bef9c3abda7f04574eaa16aa3bf"
paper_digest_api_reader_plan_sha256: "30a9e8cd12e2cb69327201c71d40bf59363a39477ba9c8e85ca5bdbe0e0d854b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "267ed31dde59a44160d4a2cd4f9c044fa3fc9b042abbeca8c8b0800aff0bae06"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "2f28edd16417dffc8544b275c21a3f6f5e299608a2e24f76185e0b3ea918c979"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "a48d54aa062b1246268fe323b770a58d830e3c3ee1bad99ddd96204fd424f4fc"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d7ddadab6ccf1688a4044dd6b7151c9859975a8728d8a7c98c3035a71acdcae7"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 无描述全身反应生成：分层流匹配同时支撑肢体交互与会话

> 英文题目：*[ModularReactor: Text-Free Whole-Body Human Reaction Generation](https://arxiv.org/abs/2611.40088v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.7/10 | 技术严谨 6.5/10 | 实验充分 7.5/10 | 清晰度 6.9/10 | 影响力 3.9/10 | 开源 0.0/10 | 可复现 6.1/10 | 工程/实践 4.6/10


## 👥 作者与机构

- Hajra Anwar Beg：Univ. Lille, CNRS, Centrale Lille, Institut Mines-Télécom, UMR 9189 CRIStAL, F-59000 Lille, France；IMT Nord Europe, Institut Mines-Télécom, Univ. Lille, Centre for Digital Systems, F-59000 Lille, France
- Mohamed Daoudi：Univ. Lille, CNRS, Centrale Lille, Institut Mines-Télécom, UMR 9189 CRIStAL, F-59000 Lille, France；IMT Nord Europe, Institut Mines-Télécom, Univ. Lille, Centre for Digital Systems, F-59000 Lille, France
- Angela Bartolo：SCALab, Univ. Lille, CNRS, France

## 📌 核心摘要

**问题与瓶颈：** 生成对舞伴动作的连贯反应需要同时决定空间落位、身体关节运动、手部精细动作，并在对话中协调面部表情与下颌运动和语音的关系，落位约束身体而手部与面部又须与身体及交互语义保持一致。现有 caption 条件方法依赖每段交互的文字描述，在推理时需要外部提供交互说明，难以直接从观测中推断意图，而无描述反应模型多只生成身体或部分手部，且常输出关节点位置而非可驱动的关节旋转，无法覆盖全身。会话手势与面部模型多面向单人共语或听者头部运动，缺少对完整舞伴身体运动的条件，且离线与在线设置、初始化需求与输出模态各不相同，尚无统一框架同时处理物理交互与对话反应。

**核心思路与方法架构：** 与最接近的 caption 条件基线相比，本文保留流匹配生成与双向时序建模，实质增量是以 P→B→{H,F} 条件分层替代单一或并行生成，并在每个模块内从观测信号自行推断意图嵌入，推理时不再读取任何描述或外部标签。沿一条 25 fps 输入样本追踪，完整舞伴动作与反应器初始位姿先进入落位模块 P，输出每两帧一组的根节点相对偏移，随后身体模块 B 在变分自编码器 48 维隐空间中结合该偏移生成身体，生成身体再分别进入手部模块 H 与面部模块 F，并联输出 30 个手指 6D 旋转与 50 个 FLAME 表情系数加 3 维下颌旋转。对话窗口还将双人 wav2vec2 音频降至 64 维后送入对应运动流，P 不使用语音，Seamless Interaction 上落位固定而不学习 P。四个模块共享双向 Mamba 骨干但参数独立，隐维度为 192、256、320 与 192，块数为 6、8、10 与 6，变分自编码器预训练后冻结，训练时以上游真值条件独立优化，推理时改用生成上游并以 25 步 Euler 积分采样，属离线双向生成。

**关键实验与核心代价：** 在 Inter-X 全量测试集上，本文无描述模型弗雷歇起始距离 FID（越低越好 ↓）为 0.054，低于重跑 caption 条件 ReMFlow 的 0.061，已发表为 0.058，400 个对齐片段上平均关节位置误差 MPJPE 从 42.2 cm 变为 27.2 cm，平均关节速度误差 MPJVE 从 20.03 mm/帧变为 12.93 mm/帧，而文本运动对齐 R@1 为 0.401，低于已发表基线的 0.440，重跑为 0.415。在 InterHuman 上平均 FID 为 1.656，低于给定舞伴的 UMF 的 1.707，MPJPE 从 32.8 cm 变为 26.2 cm，但 R@1 为 0.354，低于 UMF 的 0.398 与已发表 ReMFlow 的 0.452。在 Seamless Interaction 276 个窗口上身体 22 关节点弗雷歇手势距离 FGD（越低越好 ↓）从首位姿 ConvoFusion 的 1.790 变为 0.382， plain 为 2.674，上半身从 0.267 变为 0.205，但手部 30 关节点从 2.133 变为 2.544 而升高，面部反应相关 FRC（越高越好 ↑）从 0.010 变为 0.148，但面部反应距离 FRD 从 32.72 变为 45.00 而升高。关键消融显示单网络使 MPJPE 从 27.1 cm 变为 33.5 cm，去掉身体首帧种子使 FID 从 0.053 变为 0.102，去意图使 MM-Dist 从 3.874 变为 4.024 且 R@1 从 0.398 变为 0.378 而 FID 为 0.049。人工盲测为 21 名评分者的 A/B 偏好而非平均意见分 MOS，在 Inter-X 偏向本文，在 InterHuman 对 UMF 恰当性落后而自然度持平，在会话上落后于共语基线但计入持平后至少各有 56% 不劣于基线。

**适用边界与深读导览：** 结论成立要求离线可得完整舞伴序列与反应器初始位姿，对话生成还要求双人录制语音与固定面对面落位，不显式约束接触或穿透，且三数据集参数分别训练，身体误差会向面部传递，用真值身体时 FRC 为 0.296 而全链仅 0.148。未覆盖在线流式、大范围位移落位学习与语音联合生成等部署场景，面部对应仍有限，且 FRD 奖励静态脸须结合时变 FRVar 解读，本文为 1.050 而接近真值 0.985，对比基线的 0.001。配图渲染与补充视频可对照观察距离保持与重叠现象，深究流匹配速度目标与采样换算、双向 Mamba 门控与意图加权嵌入可查方法概述和架构，消融与面部指标定义可查实验结果与细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 无描述反应生成要同时解决落位身体手与面部的协调难题

生成对他人动作的反应需要同时决定去哪里、身体如何运动、手部如何精细活动，会话中还要让面部与下颌与语音协调。这些分量相互耦合，落位约束身体运动，手与面部须与身体及交互语境保持一致。本文任务属于离线反应生成，完整的主动者动作成序列在合成前已全部可见，反应者的初始状态给定，推理时不提供交互描述、动作标签或意图标签，语义标注仅在训练时监督意图预测。

输入输出定义清晰，完整主动者运动为 \(A = \{a_i\}\)，反应者初始条件为 \(S\)，会话时还有双方语音特征 \(U = (U_a, U_r)\)，目标是采样与主动者协调的反应序列 \(Y = (O, B, H, F)\)。落位表示为反应者相对主动者的根节点偏移 \(o_i = r^r_i - r^a_i\)，双方置于以主动者首帧根节点为原点的公共坐标系。身体每帧为 265 维特征，手部每帧为 180 维连续 6D 转角，面部每帧为 53 维表情与下颌参数，语音每帧为 64 维特征，所有帧含首帧均需生成。

已有主流路线各有物理与统计瓶颈，文本驱动交互生成需共享描述同时生成 2 人，描述缺失即无法定向。动作加描述的反应模型依赖每段序列的交互描述，采集成本高。无文本反应模型多只生成身体乃至手部，且常输出关节位置而非关节旋转，缺少面部。会话手势模型多由自身语音与文本驱动，缺少伙伴运动或落位建模，难以处理身体接触与空间避让。上述割裂促使同一框架同时支撑肢体交互与会话反应。

统一框架的难点在于模态随数据集变化，Inter-X 提供落位、身体与手，InterHuman 无手指数据，Seamless Interaction 则固定落位并增加双人语音与面部。意图监督也不同，分别为 40 类交互类别、26 类描述标签与 37 种对话提示。评测需跨越文本运动检索、关节误差、手势分布距离与面部相关性，且基线与本方法输入不同，一方读描述一方读初始状态，公平性前提须在解读数字前讲清。

### 分层条件结构 P 到 B 再到手与面部与离线合成总览

总览图自上而下给出端到端数据流，顶部为输入的主动者完整序列与首帧反应者，中部为依次运行的 4 个流匹配模块与仅会话使用的语音支路，底部为生成的反应者序列。先沿箭头看主路径，再看放置到身体再到手与面部的汇合位置，可抓住层次条件结构的核心增量。与最近的描述条件基线相比，改动在于去掉描述输入，增加落位预测与各模块独立意图推断，保留双向建模与流匹配合成。

[![原论文 Figure 2：Overview of ModularReactor.](https://arxiv.org/html/2611.40088v1/fig2_method_overview.png)](https://arxiv.org/html/2611.40088v1/fig2_method_overview.png)

*论文图 1：模块层次与数据流总览：放置预测偏移并条件化身体，身体再条件化手与面部（原论文 Figure 2）。*

像素显示顶部 6 个棋盘格小图，前 5 格为蓝色主动者全身动作，第 1 格并排红色首帧反应者，第 6 格为另一姿态，黑色箭头标注送往每个模块。中部灰框注明每个模块在 25 步内将噪声变为运动，推理不用描述与标签。米色方框为 P 落位、B 身体、H 手部，虚线框为 F 面部，P 经偏移箭头指向 B，B 经身体箭头指向 H 与 F，紫色虚线语音框仅会话时指向 H 与 F，绿色框汇总 4 路输出。底部 6 格蓝色主动者配绿色生成反应者，呈现拉拽交互的贴近与转向，图例区分给定、首帧与生成。

层次分解的计算目标是将联合分布拆为可依次采样的条件分布，条件集合记为 \(C = (A, S, U)\)，目标序列记为 \(Y = (O, B, H, F)\)。放置模块不使用语音，手与面部在给定身体与观测条件下相互独立，训练时各模块使用真实上游，会话固定落位时省略放置模块。

\[\begin{aligned} \displaystyle p_{\theta}(O,B,H,F\mid C)={} \displaystyle p_{\theta_{P}}(O\mid C) \\ \displaystyle\times p_{\theta_{B}}(B\mid O,C) \\ \displaystyle\times p_{\theta_{H}}(H\mid B,C) \\ \displaystyle\times p_{\theta_{F}}(F\mid B,C). \end{aligned}\]

该分解是链式法则在结构先验下的具体化，先定空间偏移再定身体再定细节，降低联合建模难度。若落位偏差大，身体将被迫在错误相对位置下生成。若身体误差大，手与面部因仅依赖身体输出而连带漂移。用真实上游训练保证各模块见到正确条件，用生成上游推理则暴露传递误差。按数据集实例化时，Inter-X 取 P、B、H，InterHuman 取 P、B，会话取 B、H、F，从而一套设计覆盖肢体与会话两类反应。

### 共享流匹配网络、双向状态建模与意图嵌入

4 个模块共享同一种网络骨架，仅目标维度、条件流与块数不同。要读懂参数冻结与意图来源，需先看条件编码器如何形成令牌 \(K\)，意图预测器如何给出嵌入 \(e\)，去噪器如何被全局向量 \(c\) 调制。沿左侧条件经中部编码到右侧速度预测的方向阅读，可理清训练与推理的信息分叉。

[![原论文 Figure S1：Figure S1: The network shared by the four modules.](https://arxiv.org/html/2611.40088v1/fig3_shared_network.svg)](https://arxiv.org/html/2611.40088v1/fig3_shared_network.svg)

*论文图 3：四模块共享网络：条件编码、意图预测与受全局向量调制的去噪器（原论文 Figure S1）。*

像素左侧条件列自上而下为语音加面部、主动者运动、反应者身体加语音与红色噪声令牌，经线性映射相加后过 2 个双向块形成橙色条件令牌。上方蓝色意图分支再过 2 个双向块、时间平均与线性层输出类别对数几率，训练用交叉熵监督，表格注明训练用真值推理用预测。底部流程时间嵌入、意图嵌入与首帧种子经多层感知机形成全局向量，紫色去噪器中 N 个双向块逐块融合条件并受该向量调制，最后经归一化与线性层输出绿色预测速度，红色虚线标出两处训练损失。

时序建模的核心是双向块，输入为配对帧令牌序列 \(h\)，前向分支按时间正序处理，后向分支逆序处理再恢复原序，二者相加后归一化。每块另有前置归一化与残差连接，去噪器中每块还以前述全局向量经零初始化自适应归一化调制，保证首帧种子经由 \(c\) 影响所有帧。

\[\operatorname{BiMamba}(\mathbf{h})=\operatorname{LN}\!\left(M_{\rightarrow}(\mathbf{h})+M_{\leftarrow}(\mathbf{h})\right),\]

双向的物理直觉是离线可见完整主动者动作，当前帧反应可同时参考过去与未来伙伴姿态，单向则丢失后续上下文。极端下若只用前向，快速拉拽的预判与转身时机将滞后。输出的条件令牌一方面送入意图预测器，在 Inter-X 为 40 类、InterHuman 为 26 类、会话为 37 种提示，交叉熵权重为 0.1，训练用真值嵌入而身体模块 25% 用预测嵌入，推理用概率加权嵌入。另一方面与噪声令牌拼接送入去噪器，驱动流匹配梯度更新。

### 放置身体手与面部四模块的表征冻结与采样执行路径

以 1 秒片段为例，动作帧率为 25 fps，身体每帧 265 维含 21 个关节相对位置、22 个关节 6D 转角、关节速度与足部接触，手部每帧 180 维指关节 6D 转角，二者拼接为 445 维。连续 2 帧配对为 1 个时序令牌，帧率减半。放置每个令牌含 6 个偏移坐标，身体流令牌为 48 维潜变量加 6 维偏移共 54 维，手部每个令牌为 2 帧手指旋转，面部每个令牌为 2 帧 53 维参数，会话语音每帧为 64 维并与动作对齐。流匹配目标是将噪声 \(x_0\) 变为标准化目标 \(x_1\)，中间状态 \(x_t\) 与目标速度 \(v_t\) 由流时间 \(t\) 决定，条件为 \(c\)。

\[\mathcal{L}_{\mathrm{FM}}=\mathbb{E}\!\left[\|g_{\theta}(\mathbf{x}_{t},t,\mathbf{c})-\mathbf{v}_{t}\|_{2}^{2}\right],\]

该式的统计直觉是以直线插值在噪声与数据间铺设路径，网络拟合的不是样本本身而是该路径的方向。当 \(t\) 接近 0 时输入近乎纯噪声，接近 1 时接近真实动作，中段提供最丰富的梯度。训练对有效帧平均平方误差，梯度经由去噪器回传至条件编码器与意图预测器。推理时预测速度换算为积分速度，用 25 步欧拉推进并在最后一步直接返回干净估计，干净估计同时用于手部与面部辅助损失的计算。

#### 冻结边界与多任务权重

四模块总目标在流匹配与意图分类之外，按需叠加会话正则与面部约束。放置只含前两项，身体在会话时加手臂幅度与静听头部损失，手部在会话时加手语音同步损失，面部加时变、下颌重建与同步损失。指示量 \(1_{SL}\) 仅会话为 1，其余为 0，身体变分自编码器始终冻结。

\[\begin{aligned} \displaystyle\mathcal{L}_{P} \displaystyle=\mathcal{L}_{\mathrm{FM}}+0.1\,\mathcal{L}_{I}, \\ \displaystyle\mathcal{L}_{B} \displaystyle=\mathcal{L}_{\mathrm{FM}}+0.1\,\mathcal{L}_{I}+\mathbf{1}_{\mathrm{SL}}\big(\mathcal{L}_{\mathrm{arm}}+0.032\,\mathcal{L}_{\mathrm{head}}\big), \\ \displaystyle\mathcal{L}_{H} \displaystyle=\mathcal{L}_{\mathrm{FM}}+0.1\,\mathcal{L}_{I}+0.5\,\mathbf{1}_{\mathrm{SL}}\mathcal{L}^{H}_{\mathrm{sync}}, \\ \displaystyle\mathcal{L}_{F} \displaystyle=\mathcal{L}_{\mathrm{FM}}+0.1\,\mathcal{L}_{I}+\mathcal{L}_{\Delta}+\mathcal{L}_{\mathrm{jaw}}+0.5\,\mathcal{L}^{F}_{\mathrm{sync}}, \end{aligned}\]

权重上意图均为 0.1，手部同步为 0.5，面部同步为 0.5，头部损失系数为 0.032。优化用 AdamW，权重衰减为 5×10−4，梯度裁剪为 1.0，丢弃概率为 0.1，学习率线性升至 2×10−4 再衰至 5%，会话身体主体以十分之一学习率微调，指数滑动平均衰减为 0.999 用于推理。推理按 P 到 B 再到 H 与 F 顺序执行，偏移通道全程固定，Inter-X 与 InterHuman 用双重引导，权重分别为 2.0 与 2.5 或 2.0，会话不用引导。会话身体经 9 帧二阶平滑后重算位置速度再送入后续模块，手指再经 15 帧平滑，面部不过滤。

### 三套评测下分布接近度关节误差与会话手势面部的对比

评测覆盖三个数据集与两类基线公平性前提，Inter-X 官方划分为 9,107 个训练、548 个验证与 1,707 个测试片段，InterHuman 为 5,609 个、546 个与 1,087 个，会话自建 1,697 个配对窗口按人物对划分，测试取 276 个有效窗口。物理指标经 ARMFlow 实现的文本运动评估器计算，FID 与多模态距离越低越好，召回率越高越好，多样性与真值接近为好，另在 400 个对齐片段或 40 帧以上子集上算关节位置与速度误差。基线读真实描述，本方法读反应者初始状态，条件不同须在结论前声明，数字为 20 个种子的均值与 95% 置信区间。

#### 肢体交互的分布接近度与关节误差

下表为 Inter-X 主结果，含已发表数字与检查点复跑，官方设定按存储首位参与者为条件，标注主动者设定按交互顺序为条件，本方法无描述。多样性真值约为 8.93，关节误差只在 400 个主动者对齐片段上计算，复跑与发表数字并列可核查实现差异。

| Method | Prov. | FID↓ | R@1↑ | R@3↑ | MM-Dist↓ | Div. (→GT) | MPJPE↓ | MPJVE↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ground truth | [O] | 0.005 ± .000 | 0.434 ± .004 | 0.740 ± .003 | 3.590 ± .001 | 8.934 ± .046 | 0 | 0 |
| InterGen | [P] | 0.238 ± .038 | 0.352 ± .004 | 0.643 ± .004 | 4.212 ± .029 | 8.773 ± .067 | — | — |
| InterMask | [P] | 0.399 ± .013 | 0.429 ± .005 | 0.731 ± .005 | 3.584 ± .017 | 8.911 ± .057 | — | — |
| MLD | [P] | 0.148 ± .020 | 0.414 ± .004 | 0.712 ± .004 | 3.655 ± .020 | 8.893 ± .053 | — | — |
| ReGenNet | [P] | 0.093 ± .022 | 0.407 ± .004 | 0.705 ± .003 | 3.762 ± .015 | 8.841 ± .072 | — | — |
| ReMFlow | [P] | 0.058 ± .005 | 0.440 ± .004 | 0.743 ± .003 | 3.570 ± .013 | 8.948 ± .068 | — | — |
| ReMFlow, official setting | [R] | 0.061 ± .003 | 0.415 ± .003 | 0.709 ± .004 | 3.751 ± .017 | 8.999 ± .067 | 42.2 ± .1 | 20.03 ± .04 |
| ReMFlow, labelled actor | [R] | 0.152 ± .003 | 0.410 ± .004 | 0.702 ± .002 | 3.760 ± .008 | 8.906 ± .076 | 42.2 ± .1 | 20.03 ± .04 |
| Ours (no caption) | [O] | 0.054 ± .003 | 0.401 ± .004 | 0.693 ± .004 | 3.861 ± .008 | 8.902 ± .044 | 27.2 ± .2 | 12.93 ± .04 |

本方法 FID 为 0.054，对比复跑官方设定 0.061 与发表 0.058，置信区间重叠故称相当而非超越。关节位置误差由 42.2 cm 降至 27.2 cm，速度误差由 20.03 mm 每帧降至 12.93 mm 每帧，多样性保持接近真值。代价在文本对齐，召回率与多模态距离弱于描述条件模型，R@1 为 0.401 对 0.440，多模态距离为 3.861 对 3.570，说明去掉描述后分布接近但语义可检索性下降。

下表为 InterHuman 主结果，评估器为 InterGen 的跨模态评估器，候选批量为 96，真值多样性约为 7.74。基线含发表数字、复跑与演员给定改造的 UMF，后者用观测主动者替换其首位生成者并保留反应生成阶段，本方法仍无描述。

| Method | Prov. | FID↓ | R@1↑ | R@2↑ | R@3↑ | MM-Dist↓ | Div. (→GT) | MPJPE↓ | MPJVE↓ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ground truth | [O] | 0.357 ± .005 | 0.420 ± .004 | 0.599 ± .003 | 0.695 ± .004 | 3.786 ± .000 | 7.744 ± .038 | 0 | 0 |
| InterGen | [P] | 9.183 ± .174 | 0.325 ± .004 | 0.467 ± .004 | 0.546 ± .005 | 3.859 ± .001 | 7.305 ± .047 | — | — |
| in2IN | [P] | 7.913 ± .251 | 0.362 ± .004 | 0.504 ± .008 | 0.589 ± .007 | 3.832 ± .002 | 7.709 ± .040 | — | — |
| MLD | [P] | 3.588 ± .076 | 0.405 ± .005 | 0.561 ± .007 | 0.649 ± .006 | 3.798 ± .002 | 7.663 ± .040 | — | — |
| ReGenNet | [P] | 2.930 ± .052 | 0.362 ± .005 | 0.513 ± .005 | 0.605 ± .004 | 3.815 ± .001 | 7.582 ± .064 | — | — |
| InterMask | [P] | 3.453 ± .061 | 0.451 ± .007 | 0.610 ± .006 | 0.701 ± .005 | 3.782 ± .002 | 7.710 ± .046 | — | — |
| ReMFlow | [P] | 2.433 ± .042 | 0.452 ± .006 | 0.618 ± .005 | 0.708 ± .005 | 3.778 ± .001 | 7.714 ± .029 | — | — |
| ReMFlow, official setting | [R] | 2.476 ± .021 | 0.432 ± .004 | 0.599 ± .004 | 0.691 ± .003 | 3.785 ± .000 | 7.715 ± .026 | 67.1 ± .3 | 32.25 ± .08 |
| ReMFlow, labelled actor | [R] | 2.604 ± .018 | 0.435 ± .005 | 0.599 ± .004 | 0.690 ± .002 | 3.783 ± .000 | 7.706 ± .025 | 68.0 ± .2 | 32.23 ± .07 |
| UMF, react mode | [R] | 1.707 ± .020 | 0.398 ± .003 | 0.565 ± .004 | 0.657 ± .003 | 3.797 ± .000 | 7.830 ± .034 | 32.8 ± .2 | 20.25 ± .04 |
| Ours (no caption) | [O] | 1.656 ± .021 | 0.354 ± .005 | 0.509 ± .003 | 0.602 ± .004 | 3.818 ± .000 | 7.858 ± .038 | 26.2 ± .1 | 19.36 ± .04 |

本方法平均 FID 为 1.656，略低于 UMF 的 1.707，为所比方法中最低。位置误差由 UMF 的 32.8 cm 降至 26.2 cm，速度误差由 20.25 mm 每帧降至 19.36 mm 每帧。未胜出项仍是文本对齐，R@1 为 0.354，对比 UMF 的 0.398 与发表 ReMFlow 的 0.452，多样性也较部分基线更远离真值，表明分布与位置收益未转化为语义检索优势。

#### 会话手势与面部的固定落位对比

下表为会话身体与手部 Fréchet 手势距离，基于训练窗口自训的自编码器，将 90 帧块以 45 步长切分后比较分布。落位在所有行固定，双方相向站立。ConvoFusion 用自身语音与双方文本重新训练，首帧姿态变体额外获得反应者首帧，与本链条件对齐但仍无伙伴运动。

|  | Body22 FGD↓ | Upper FGD↓ | Hands30 FGD↓ |
| --- | --- | --- | --- |
| Ours | 0.382 ± .015 | 0.205 ± .004 | 2.544 ± .047 |
| ConvoFusion [24] | 2.674 ± .067 | 0.291 ± .005 | 2.208 ± .061 |
| ConvoFusion, first pose | 1.790 ± .053 | 0.267 ± .005 | 2.133 ± .060 |

身体 22 关节点距离由首帧条件 ConvoFusion 的 1.790 降至 0.382，上身由 0.267 降至 0.205。手部 30 关节点距离为 2.544 对 2.133，未能胜出，对应手指手势本是对方强项，依赖文本词级时机。方向均为越低越好，身体两列本方法最低而手部列对方最低，须分列解读不可混为全表最优。

下表为会话面部反应，参考集为同提示的真值面部集合，每窗口生成 10 个样本。面部相关性越高越好，面部距离越低越好，时变方差以 0.985 为目标，种子与窗口多样性越高越好，时滞越低越好。对比本链完整版、以真实身体为条件的版本与改造的 Trans-VAE。

|  | FRC/seed ↑ | FRD ↓ | FRVar (→0.985) | S-MSE ↑ | FRDvs ↑ | TLCC ↓ |
| --- | --- | --- | --- | --- | --- | --- |
| References |  |  |  |  |  |  |
| GT face | 1.000 | 0.00 | 0.985 | – | 4.507 | 35.5 |
| Ours, GT body | 0.296 ± .000 | 40.83 ± .01 | 1.021 ± .001 | 0.643 ± .001 | 2.835 ± .002 | 32.5 ± .1 |
| 20 runs |  |  |  |  |  |  |
| Ours, full chain | 0.148 ± .001 | 45.00 ± .08 | 1.050 ± .006 | 0.710 ± .002 | 2.814 ± .023 | 32.7 ± .3 |
| Trans-VAE | 0.010 ± .000 | 32.72 ± .01 | 0.001 ± .000 | 0.024 ± .000 | 0.567 ± .001 | 32.5 ± .1 |

完整链面部相关性为 0.148，对比 Trans-VAE 的 0.010，时变方差为 1.050 接近真值 0.985，而对方几乎静止为 0.001，种子与窗口多样性也更高。面部距离为 45.00 对 32.72 反而更高，但固定首帧真值已达 35.23，说明该距离奖励静止须结合时变解读。以真实身体为条件时相关性升至 0.296，显示身体误差向面部传递，完整链仅略高于另一窗口真值脸的 0.134，对应关系仍有限。

为直观核对圆圈舞序列 2260 的空间行为，下图并排 4 行 5 列同时间同视角渲染，行分别为真实、本方法、ReMFlow 与 UMF，列共享时间戳与相机。基线用描述加主动者动作渲染旋转，本方法用初始状态加主动者动作，无手指显示。先看蓝黄间距与朝向，再看重叠与漂移，可与表中位置误差相互印证。

[![原论文 Figure 3：Qualitative comparison on InterHuman sequence 2260 (dance) Rows: recorded actor (blue) with…](https://arxiv.org/html/2611.40088v1/figures/visu_paper.png)](https://arxiv.org/html/2611.40088v1/figures/visu_paper.png)

*论文图 2：圆圈舞序列的定性对比：保持距离与转向更接近真实，基线出现重叠与漂移（原论文 Figure 3）。*

像素中蓝色为主动者，黄色为反应者。真实行保持约一臂距离环绕并在第 4 列背对镜头，本方法行保持距离环绕并在同帧转向。ReMFlow 行在 5 列中有 3 列与主动者重叠，UMF 行则整体更远离主动者。单一样例不能推广为全面最优，定量上本方法位置误差更低但文本对齐与多样性仍有差距，主观偏好还需结合听测规模与置信区间判断。

### 逐项消融显示放置种子与模块拆分对位置误差的影响

消融在同一 GPU 与评测流程下一次改动一个部件，10 个生成种子取均值与 95% 置信区间，种子数与硬件不同导致与主结果数字略有出入。最终模型指位置到身体到手部的完整链，身体在潜变量空间生成并以首帧姿态与速度作为种子，同时保留推断意图与双路引导，多样性与真值 8.92 比较而不排名，位置与速度误差仍在 400 个动作对齐片段上计算。

下表为 Inter-X 消融，覆盖去引导、去首帧种子、变分自编码器换为 250 维主成分、去意图与单网络联合生成根、身体与手指。单网络使用 445 维变分自编码器，其余重训变体保持相同训练时长与流程，可将差异归因于结构而非训练量。位置模块先预测双帧根偏移，身体模块在冻结解码器下结合偏移生成潜变量，手部模块再以生成身体为条件输出手指旋转。

| Model | FID↓ | R@1↑ | R@3↑ | MM-Dist↓ | Div. (→GT) | MPJPE↓ | MPJVE↓ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ground truth (same conversion and seeds) | 0.005 ± .001 | 0.439 ± .004 | 0.742 ± .004 | 3.590 ± .002 | 8.917 ± .066 | 0 | 0 |
| Final model (P→B→H, latent B, first-frame seed, guidance) | 0.053 ± .003 | 0.398 ± .005 | 0.693 ± .006 | 3.874 ± .014 | 8.892 ± .072 | 27.1 ± .3 | 12.94 ± .05 |
| w/o guidance (wa=ws=1; sampling only) | 0.057 ± .004 | 0.393 ± .006 | 0.691 ± .006 | 3.891 ± .014 | 8.833 ± .073 | 26.8 ± .3 | 12.58 ± .05 |
| B w/o first-frame seed (retrained) | 0.102 ± .008 | 0.378 ± .005 | 0.672 ± .007 | 4.003 ± .012 | 8.870 ± .085 | 28.7 ± .2 | 13.05 ± .06 |
| B w/o VAE: PCA tokens, k=250 (retrained) | 0.071 ± .006 | 0.408 ± .003 | 0.702 ± .005 | 3.825 ± .011 | 8.906 ± .073 | 28.0 ± .2 | 16.70 ± .05 |
| P, B, and H w/o intent (retrained) | 0.049 ± .004 | 0.378 ± .008 | 0.668 ± .007 | 4.024 ± .018 | 8.756 ± .068 | 28.2 ± .3 | 12.54 ± .07 |
| Single network for root, body, and fingers; (445-d VAE) | 0.069 ± .003 | 0.400 ± .005 | 0.698 ± .006 | 3.827 ± .012 | 8.888 ± .076 | 33.5 ± .2 | 18.42 ± .06 |

该表呈现分布质量与位置精度之间的权衡。去掉首帧种子后分布偏差与位置误差同步增大，而将潜变量换为 250 维主成分后召回由 0.398 升至 0.408，速度误差则由 12.94 mm 每帧升至 16.70 mm 每帧。单网络位置误差达 33.5 cm，明显高于分步链的 27.1 cm。去意图变体 FID 为 0.049，数值上不差，但召回与多模态距离同步走低，说明意图推断主要影响语义侧，去引导变体位置误差为 26.8 cm，与最终模型接近。

#### 条件分工与误差传递

去掉身体首帧种子使 FID 由 0.053 升至 0.102 近乎翻倍，位置误差由 27.1 cm 升至 28.7 cm，说明初始姿态与由前 2 帧差分得到的速度为身体生成提供了必要起点。将变分自编码器换为 250 维主成分后文本动作关联略有回升，但 FID 升至 0.071 且速度误差由 12.94 mm 每帧升至 16.70 mm 每帧，表明潜变量解码器对平滑速度约束更为关键。

单网络位置误差升至 33.5 cm 且速度误差升至 18.42 mm 每帧，支持位置、身体与手部分步建模的价值，分步训练时上游使用真值而推理时使用生成值，误差虽会传递但各模块可专注自身分布。去掉意图后平均 FID 为 0.049 未变差，但召回与多模态距离明显下降，说明推断意图主要改善语义归属而非位置精度。去引导变化较小且无引导时关节误差略低，表明双路引导权重主要调节语义侧。

#### 感知评测与主观偏好

21 名评分者参与盲测，每个数据集选取 6 个片段，每屏同时询问反应恰当性与动作自然性，并可选择无明显差异。Inter-X 上本方法对 ReMFlow 恰当性以 57% 对 24% 占优，持平占 19%，自然性以 59% 对 19% 占优。InterHuman 上对 ReMFlow 仍占优，但对 UMF 恰当性以 33% 对 45% 落后，自然性以 38% 对 38% 持平，反映去掉文字后语义归属仍弱于带文字模型。

会话 6 个窗口中对首帧姿态 ConvoFusion 恰当性以 27% 对 44% 落后，自然性以 30% 对 43% 落后，计入持平后至少 1/2 评价不劣，符合其面向伴随语音手势而本链兼顾全身反应的定位。真值在 3 类数据上均为最优，会话真值偏好达 70% 以上。面部单独 14 人评测中本方法对 Trans-VAE 三问均达 83% 以上，对真值在自然与口型跟随上接近持平，仅在恰当性上仍落后。

### 离线假设误差传递与复现前提下的选型建议

适用边界首先是离线与初始状态依赖，完整主动者序列须预先给定，反应者初始姿态与由前 2 帧差分得到的速度须给定，推理按模块顺序执行无法流式输出。会话固定双方距离面对面，不学习落位，不显式约束接触与穿透，分数据集单独训练，跨数据集泛化原文未验证。

误差沿层次传递，训练用真实上游而推理用生成上游，身体误差会传入手与面部。以真实身体为条件时面部相关性为 0.296，完整链降至 0.148。面部对比受改造限制，Trans-VAE 将视频编码器换为面部多层感知机并重训，输入输出改变但其余保留，公平性弱于同源复跑。指标增益未稳定转化为感知增益，会话身体指标占优但主观仍落后于手势专用模型。

复现须核对三件事，代码权重数据是否可直接运行、权重是否提供下载、系统是否开箱可用。本次未发现来源绑定且完成验证的资源，不得声称已公开，原文仅承诺评审后以限制非自愿动画的许可公开。划分亦自建，会话按人物对隔离录制不重叠，非官方测试集。评估经 ARMFlow 实现、跨模态评估器与自训手势自编码器，固定测试集上多轮运行取区间，检查点按验证集或末轮选取，附录给出批量与轮数。

选型上，已有录制动作与已知首帧且需离线生成全身反应时，可考虑本链，尤其看重落位与身体位置误差时。仅有文本描述而无初始状态，或仅有单人语音文本而重手指时机时，描述条件基线与手势专用模型各有优势。补充视频展示评测片段，可对照基线观察贴近距离、转向时机与面部动态，不虚构听感，工程落地前应在目标采集条件下重测延迟与显存，原文未披露实时系数与硬件开销。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：动作帧率 25 fps，身体每帧 265 维，手部每帧 180 维，面部每帧 53 维，语音每帧 64 维，身体潜变量 48 维，流令牌 54 维，音频采样率原文未披露，延迟与实时系数原文未披露
- **训练与评测数据**：Inter-X 9,107 个训练 548 个验证 1,707 个测试，InterHuman 5,609 个训练 546 个验证 1,087 个测试，会话 1,697 个配对窗口按人物对划分 1,273 个训练 144 个验证 280 个测试，面部评测取 276 个有效窗口
- **算力与训练耗时**：原文未披露 GPU 型号与数量，消融注明使用同一 GPU，训练时长以轮数给出，推理硬件原文未披露
- **核心超参数与配置**：AdamW 权重衰减 5×10−4 梯度裁剪 1.0 丢弃概率 0.1 学习率峰值 2×10−4 再衰至 5% 意图权重 0.1 手部同步 0.5 头部系数 0.032 滑动平均 0.999 采样 25 步批量与轮数见附录
- **推理速度与部署开销**：25 步欧拉采样最后一步直接返回干净估计，肢体交互无滤波，会话身体 9 帧平滑手指 15 帧平滑面部不过滤，延迟吞吐显存原文未披露
- **开源产物与协议状态**：本次未发现可验证公开资源，不得声称已公开，原文承诺评审后公开代码与预训练权重并采用限制非自愿动画的许可
- **附录与补充材料要点**：附录含伦理声明、完整相关工作、表征与采样推导、四模块实现、数据集划分、会话基线改造、指标定义、会话消融、用户评测与定性示例，补充视频展示评测片段

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.40088v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Inter-X上无描述模型FID为0.054优于重跑基线0.061且MPJPE从42.2cm降至27.2cm并附20种子95%置信区间。

- 核心优势：InterHuman平均FID为1.656低于UMF的1.707且MPJPE从32.8cm降至26.2cm，会话身体FGD从1.790降至0.382。

- 核心优势：提出P→B→{H,F}条件分层与各模块自推断意图嵌入，推理时不再读取描述并以独立训练推理组合实现全身旋转生成。

- 主要短板：手部FGD从2.133升至2.544而退化，面部FRD从32.72升至45.00而升高且R@1弱于caption基线需保留为负向证据。

- 主要短板：需完整舞伴序列与初始位姿且不约束接触穿透，按数据集分别训练而身体误差向面部传递且未量化算力与推理延迟。

- 主要短板：意图标签来自正则关键词且仅核查25片段，角色判定仅确认20个，自训练FGD与面部指标不可比且每数据集仅6片段主观评测。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
