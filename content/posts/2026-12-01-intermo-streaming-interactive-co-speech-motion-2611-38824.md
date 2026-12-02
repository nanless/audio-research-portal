---
title: "InterMo: Streaming Interactive Co-Speech Motion Generation via Speech-Motion Interleaving"
date: 2026-12-01
draft: false
tags: [语音驱动手势生成, 多模态学习, 自回归模型, 实时处理]
categories: [论文速递]
description: "针对双人对话中流式生成目标人物上半身动作时动静时机难对齐的问题，InterMo 以语音动作交错与混合历史动力学监督实现总体 89.4 分最优，代价是仅限上半身建模且依赖语音活动估计与引导尺度调参。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38824"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语音与动作交错实现流式交互手势生成"
paper_digest_original_title: "InterMo: Streaming Interactive Co-Speech Motion Generation via Speech-Motion Interleaving"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38824v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38824v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38824v1.pdf"
paper_digest_primary_task: "语音驱动手势生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-driven-gesture","label":"语音驱动手势生成"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.autoregressive","label":"自回归模型"},{"facet":"setting","id":"setting.real-time","label":"实时处理"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对双人对话中流式生成目标人物上半身动作时动静时机难对齐的问题，InterMo 以语音动作交错与混合历史动力学监督实现总体 89.4 分最优，代价是仅限上半身建模且依赖语音活动估计与引导尺度调参。"
paper_digest_reader_sections: [{"heading":"轮流说话时目标人物何时该动何时该静","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"交错序列与两级码本预测的流式框架","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语音与动作互相更新的位置对齐与轮次提示","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"在混合历史下监督解码动力学的训练与正则","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"对话与独白中何时动静最贴近参考","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉交错提示与混合历史后损失集中在何处","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"上半身与语音活动估计框定的适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jack Yu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jiangtao Hu"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Jamie"},{"affiliations":["机构信息未能在本次解析中与作者逐人可靠绑定"],"name":"Leo Fung"},{"affiliations":["LimX Dynamics"],"name":"Zhao Wang"}]
paper_digest_abstract_sha256: "d2ed4f7bcf385a62b6755244eb754505ebfde8170aff0255bce5f0b63f59df45"
paper_digest_sidecars: {"citation.bib":{"sha256":"bd9ec3a33a74eebff9e222487a2f12671eb5b1a2a56737778b8b0b9f29b4a57b","url":"/audio-research-portal/client/papers/2026-12-01/2611-38824/citation.bib"},"citation.json":{"sha256":"7398e0dc70331830c8a3d0bb55218b72a73631dc1922370583ca7b2ef951c78e","url":"/audio-research-portal/client/papers/2026-12-01/2611-38824/citation.json"},"citation.ris":{"sha256":"332ded5e718279327bf04c964433e1b859a459605472dc5c30ededd19f69e37c","url":"/audio-research-portal/client/papers/2026-12-01/2611-38824/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"45fc2d47c4eb247af02a996bbc6362db42039092a1372dc90c444746823d6f53","url":"/audio-research-portal/client/papers/2026-12-01/2611-38824/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cffba4100e46e93f0c23a9287f5d0fd5f23690f54ef0e6d4dc3a9ab2f69cff4e"
paper_digest_api_reader_plan_sha256: "37026614838b6e1868bb6f86fefa6a72e31a13cdf60aab8b735e68aba6274d34"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "c7d4360573e62b3ee4a4bce8751e3e9b21fc333597c24fee17b0196b9f76aa62"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "11d415c46d6b14b7c202e45b4c9727d26d9174ca688dffed94534ee15e5e6238"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "14d933e0e60cfd264579a4af4a2c2dc1e97b2d46dba86fc579a1d51ffd1fd682"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "814b399e18a45258a346c8dda60c6eccca7c1d7004ce3822766eb779d41dd804"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 语音与动作交错实现流式交互手势生成

> 英文题目：*[InterMo: Streaming Interactive Co-Speech Motion Generation via Speech-Motion Interleaving](https://arxiv.org/abs/2611.38824v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音驱动手势生成](/audio-research-portal/papers/?concept=task.speech-driven-gesture)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [自回归模型](/audio-research-portal/papers/?concept=method.autoregressive)
- **研究条件**：[实时处理](/audio-research-portal/papers/?concept=setting.real-time)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.7/10 | 技术严谨 8.3/10 | 实验充分 7.2/10 | 清晰度 6.6/10 | 影响力 4.0/10 | 开源 1.5/10 | 可复现 8.1/10 | 工程/实践 8.4/10


## 👥 作者与机构

- Jack Yu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jiangtao Hu：机构信息未能在本次解析中与作者逐人可靠绑定
- Jamie：机构信息未能在本次解析中与作者逐人可靠绑定
- Leo Fung：机构信息未能在本次解析中与作者逐人可靠绑定
- Zhao Wang：LimX Dynamics

## 📌 核心摘要

**问题与瓶颈：** 交互式伴随语音动作生成要求仅根据已到达的双方语音与已生成的动作，连续生成目标人物上半身动作，覆盖独白与对话，并在轮替切换时保持连贯。现有流式路线把语音作为独立编码条件，动作历史无法回过来更新语音表示，难以在说话与倾听交错时维持联合上下文。已有会话路线多为离线生成，且仅在参考动作历史下训练，既不约束解码后动作动力学，也未见过自身预测误差，在自回归回放中容易漂移。

**核心思路与方法架构：** 核心直觉是把自语音、伙伴语音与动作历史交错为单一时间对齐因果序列，以共享自注意力在每个流式步联合更新三者表示，并以轮替线索显式保留近期说话历史。在 12.5 Hz 共享网格下每步对应 80 ms，覆盖 25 fps 下的 2 个动作帧，两路语音经预训练 Mimi 编码，13 个上半身关节的 6D 旋转经因果 RVQ-VAE 映射为每步 K = 8 个残差码，编解码器在生成器训练中冻结。时间 Transformer 以时间对齐旋转位置与有限窗口因果掩码处理交错槽位并输出上下文特征，深度 Transformer 在步内预测残差码，轮替嵌入加入动作槽并以特征缩放与偏置调制时间输出，推理时以键值缓存增量推进并把预测码因果解码回放为下一步历史，训练与部署均不访问未来输入。

**关键实验与核心代价：** 在由 5 个公开数据集整理的 1,614 h 基准的 200 个留存片段上按与真值一致性的 0 到 100 分计分的 All 平均分上，InterMo 为 89.4 分，高于最强可比基线 GestureLSM 的 75.7 分，其中对话平均分从 74.0 分变为 87.0 分，独白平均分从 82.0 分变为 89.9 分。对话平滑度从最好基线 MIBURI 的 68.0 分变为 93.7 分，而对话多样性中 Audio2Photoreal 以 89.7 分高于 InterMo 的 82.2 分，说明单维度领先不等于整体可比。关键消融显示去掉混合历史后倾听期活动达到真值水平的 2.37 倍，交互时机对齐度降至 0.015，轮替分从 84.5 分降至 41.3 分。方法付出的直接代价是流式对齐训练的两遍混合历史构造，第一遍无梯度预测并按概率替换历史，第二遍在混合历史下监督经冻结编解码器解码的旋转增量，并以 25 帧窗口做运动正则，有界注意力窗口使键值缓存规模恒定，推理以 4 的无分类器引导强度做完整条件与空语音的双分支对比并以温度 0.9 与 top-p 0.8 采样，三个采样种子下总分为 87.6 ± 1.8，运动与音频窗口减半为 13 / 25 步时温和下降，加倍为 50 / 100 步超出训练长度则生成崩溃，部署时因果能量检测器在自语音与伙伴语音帧上的一致率分别为 83.6% 与 90.2%，总分从 89.4 分变为 89.0 分。

**适用边界与深读导览：** 结论成立前提是 13 个上半身关节表示、不含手指与面部、不使用伙伴视觉线索，并在训练与评价中依赖参考语音活动标签，部署时切换为因果能量检测器。同一生成器经动作重定向可在两种人形机器人上实时执行，无需机器人专用训练。欲深究交错注意力掩码、两遍混合历史与动力学损失的公式含义，可查阅下方方法概述和架构与细节详述对应段落。

## 🔗 开源与复现资源

- 论文所列链接：<https://intermo-demo.pages.dev> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 轮流说话时目标人物何时该动何时该静

交互式随语音动作生成要求为目标人物连续生成上半身动作。输入是截至当前时刻已观测到的自身语音与同伴语音，输出是 13 个 SMPL-X 上半身关节的局部旋转。生成必须严格流式，不可见未来语音。独白被统一为同伴静默的对话，同一模型处理两种情形。动作与语音共享 12.5 Hz 时间网格，每步对应 80 ms 。头部、躯干与手臂动作与说话和倾听关联最直接，下半身、手指与面部不在本次建模范围。

已有路线存在两处具体瓶颈。单人路线多从完整语音离线生成，无法增量响应。对话路线虽引入同伴语音，却把语音单独编码再用交叉注意读取，动作历史无法回头更新语音表示。训练只用参考历史并以词元或隐变量目标优化，既不约束解码后旋转增量的动力学，也不让模型见到自身预测，回放时容易漂移。

轮次保持带来额外歧义。自身轮内短暂停顿与同伴讲完后的长静默在当前语音活动上可能完全相同，区分二者的近期说话史又可能落在注意力窗口之外。新到语音必须结合此前交换与正在进行的动作一起解释，动作可能需要延续、收敛或在轮次切换时改变。

为同时评测独白与对话，原文从 5 个公开来源整理 1,614.3 h 语料，其中训练 1,371.2 h ，留出 243.1 h 。评测从留出部分抽取 200 个最长 90 s 片段，含 64 个独白与 136 个对话。下表列出各来源录制数、样本数与小时数，说明数据主体与补充来源的分工。

| Source | Recordings | Samples | Train (h) | Total (h) |
| --- | --- | --- | --- | --- |
| Seamless Interaction | 43,100 | 62,427 | 1,339.7 | 1,576.0 |
| BEAT2 | 1,208 | 1,208 | 20.3 | 24.5 |
| Total | 44,878 | 64,441 | 1,371.2 | 1,614.3 |

表中 Seamless Interaction 占 1,576.0 h 主体，BEAT2 等提供独白补充，总计 44,878 条录制与 64,441 个目标人物样本。这种构成决定后续结论只在上半身、无手指面部且以重建质量过滤后的数据上成立，行走与相互静默期大幅动作已被剔除。同一录制的双人与全部片段固定归入一侧，避免泄露。

### 交错序列与两级码本预测的流式框架

与最近基线相比，InterMo 保留时间深度 2 级预测，但替换条件方式。MIBURI 等用冻结对话模型驱动动作，DyaPlex 用交叉注意读取单独编码的语音，InterMo 则把自身语音、同伴语音与动作历史交错放入同一序列，用共享自注意联合更新。信号规格为动作 25 fps ，每步解码 2 帧 ，语音与动作共享 12.5 Hz 网格，每步 80 ms 。动作码本 K = 8 ，每层 2,048 表项维 128 ，语音为 Mimi 8 层码本求和后投影至宽 256 。

以 1 秒新到语音为例，它约对应 12 至 13 个流式步，每步新增 3 个槽位，1 秒约展开 36 至 39 个槽位。语音槽由投影矩阵映射音频特征并加角色嵌入，动作槽由上一步 K 个码本嵌入求和并加风格嵌入、轮次嵌入与角色嵌入。时间 Transformer 跨步建模得到语境特征，深度 Transformer 在步内逐层预测剩余码本。下一段公式给出步间与步内联合分布的分解目标与符号含义。

\[p_{\theta}(\mathbf{z}_{1:T}\mid\mathcal{C})=\prod_{t=1}^{T}\prod_{k=1}^{K}p_{\theta}\!\left(z_{t,k}\mid\mathbf{z}_{\lt t},\mathbf{z}_{t,<k},\mathcal{C}_{\leq t}\right),\]

该分解把跨步依赖交给时间 Transformer ，把步内残差层级交给深度 Transformer ，使时间序列长度与 K 无关。若 K 退化为 1 ，则每步只剩首码，残差精修能力消失。若条件以低引导尺度被弱化，节奏与多样性会明显丢失。预测的首码与后续码经因果解码器重建为 2 帧旋转，并作为下一步历史回填，从而驱动下游变换与梯度回传。推理时时间 Transformer 用键值缓存增量处理，新步只算一次。

下图把框架分为三栏，左为流式回路，中为交错注意，右为混合历史训练。沿箭头可看清语音槽、动作槽与码本预测如何汇合，语音窗与动作窗如何限制注意范围，以及混合历史如何参与损失。下一段结合像素展开说明各栏输入输出与回填位置，该图是理解端到端张量流的关键，需对照 1 秒展开的槽位数阅读。

[![原论文 Figure 2：Overview of InterMo. (a) The temporal–depth generator predicts motion codes from both speech…](https://arxiv.org/html/2611.38824v1/intermo_method.png)](https://arxiv.org/html/2611.38824v1/intermo_method.png)

*论文图 2：三栏总览流式回路、交错注意与混合历史训练的数据流向（原论文 Figure 2）。*

像素显示左栏动作历史、自身语音与同伴语音分别经码本嵌入与 Mimi 编码进入时间 Transformer ，再经深度 Transformer 输出 K = 8 个码本并经因果解码器重建，每步 2 帧并回填下一步。中栏显示同一步三槽共享旋转位置并在步内双向、跨步因果，语音窗 50 步约 4 s ，动作窗 25 步约 2 s ，每步至多注意 125 个槽位。右栏显示无梯度首遍构造混合历史，第二遍在混合历史下计算词元与动作损失。

### 语音与动作互相更新的位置对齐与轮次提示

每步三槽定义见下一公式。\(P_{r}\) 为各语音流投影，\(a_{t}^{r}\) 为码本求和音频特征，\(e_{r}\) 为学习角色嵌入。动作槽中 \(\phi_{m}\) 对上一步 K 个码求和，\(e_{id}\) 为按数据来源索引的风格嵌入，\(b_{t}\) 为轮次嵌入，\(e_{m}\) 为动作角色嵌入。首步 t = 1 用起始码，训练时按概率丢弃语音与提示以支持无条件引导。

\[\begin{aligned} \displaystyle\mathbf{x}_{t}^{r} \displaystyle=P_{r}\mathbf{a}_{t}^{r}+\mathbf{e}_{r},\qquad r\in\{\mathrm{s},\mathrm{p}\}, \\ \displaystyle\mathbf{x}_{t}^{\mathrm{m}} \displaystyle=\phi_{\mathrm{m}}(\mathbf{z}_{t-1})+\mathbf{e}_{\mathrm{id}}+\mathbf{b}_{t}+\mathbf{e}_{\mathrm{m}}, \end{aligned}\]

这种构造让语音槽能看到动作历史与另一路语音，动作槽整合双路语音，弥补单向交叉注意中语音表示不受动作影响的缺口。若提示被丢弃，\(\eta_{t}\) 置 0 ，模型退为仅靠声学与历史推断。若风格嵌入固定为某来源，生成会偏向该来源的动作幅度。时间对齐通过共享旋转位置与流特定因果掩码实现，掩码目标与符号见下一公式。

\[M_{ij}=\begin{cases}0,&0\leq\pi(i)-\pi(j)<L_{\sigma(j)},\\ -\infty,&\text{otherwise},\end{cases}\]

掩码中 \(\pi\) 为槽位时间，零基序号整除 3 取整，同一步三槽共享位置，角色嵌入区分流。\(L_{\sigma}\) 为各流可见步数，语音 50 步，动作 25 步，跨步因果、步内双向，且动作槽只存上一步码本故无未来泄露。若窗口减半，近期史保留但长轮次信息丢失。若加倍超出训练长度，生成会崩溃。掩码保证每步只用已观测语音与已生成动作，满足流式约束。

轮次提示显式保留近期说话史。对每位参与者计算活动位 \(v_{t}^{r}\) 、距上次说话时长 \(d_{t}^{r}\) 与是否说过话标志 \(\kappa_{t}^{r}\) ，时长截断 dmax = 30 s 后经对数归一得新近度 \(u_{t}^{r}\) ，说话时为 0 ，未说过为 1 。7 维向量 \(c_{t}\) 经两层 SiLU 多层感知机映射为 \(b_{t}\) 并以缩放移位调节时间输出。部署时语音活动来自因果能量检测器，而非参考标签。

### 在混合历史下监督解码动力学的训练与正则

生成动作会回填为下文，训练需暴露自身错误。首遍在教师强制下无梯度预测最大值码，以概率 \(\epsilon\) 将历史码替换为预测，\(\epsilon\) 在 15 轮后线性升至上限 0.2 。第二遍在混合历史下带梯度训练，词元交叉熵与动作损失同在此遍计算。步内深度仍以参考粗码为条件，因粗码错后细码不可靠。混合概率与轮次关系见下图右侧曲线。

下图左侧为参考与预测如何按位混合，右侧为替换概率随轮次的爬坡。结合像素可看清两遍分工与目标保持参考不变的设计，混合历史同时驱动词元与动作损失。下一段展开说明解码与梯度路径，该图是理解训练与推理差异的关键，需对照两遍梯度开关阅读。

[![原论文 Figure 3：Mixed-history training. Pass 1 predicts codes without gradient; each history code is replaced by…](https://arxiv.org/html/2611.38824v1/mixed_history.svg)](https://arxiv.org/html/2611.38824v1/mixed_history.svg)

*论文图 3：两遍混合历史构建与替换概率随训练轮次爬坡示意（原论文 Figure 3）。*

像素显示蓝色参考与红色预测经按位选择形成混合历史，灰色为保持不变的参考目标，第二遍在混合历史下训练。首遍深度前缀仍用参考，解码经直通 Gumbel 采样选硬码并用软松弛回传，冻结解码器把码本嵌入映射为预测旋转，使动作损失直达生成器。动力学监督以旋转增量与加速度为目标，集合与权重见下一公式。

\[\mathcal{L}_{\mathrm{dyn}}=\sum_{f\in\mathcal{F}}\lambda_{f}\big(\langle\rho_{\beta}(\hat{\boldsymbol{\omega}}-\boldsymbol{\omega})\rangle_{f}+\langle\rho_{\beta}(\hat{\boldsymbol{\alpha}}-\boldsymbol{\alpha})\rangle_{f}\big),\]

该损失匹配角速度 \(\omega\) 与加速度 \(\alpha\) ，而非绝对位姿，常数位姿偏移不受罚。集合 \(F\) 含全部帧、低速帧与双人静默帧，各集合内独立平均，稀少静止不被活跃段稀释。若某集合为空则贡献为零。空集与低速阈值 delta = 0.008 rad / 帧保证静止监督稳定。互补的窗口级正则只罚超速并在参考静止时锚定姿态，形式见下一公式。

\[\begin{aligned} \displaystyle\mathcal{L}_{\mathrm{reg}}={} \displaystyle\lambda_{\mathrm{spd}}\big\langle[\hat{\nu}-\gamma\nu]_{+}\big\rangle_{\mathcal{W}} \\ \displaystyle+\lambda_{\mathrm{hold}}\big\langle\rho_{\beta}\big(\operatorname{Log}(\hat{R}^{\top}R)\big)\big\rangle_{\mathcal{S}}, \end{aligned}\]

该正则中 \(\nu\) 为窗内臂关节每帧角位移均值，\(\gamma\) = 1.05 为倍数裕度，仅当预测超速才罚。保持项在参考手臂近静止帧上约束全部关节旋转，防止漂移。编解码器冻结，生成器以 AdamW 常数学习率 4e-04 在 8 张 NVIDIA L20Z 以 bf16 训练 170 轮约 17 h 。推理用引导尺度 4 对比全条件与空语音并保留提示，温度 0.9 ，核采样 top-p 0.8 。

### 对话与独白中何时动静最贴近参考

评测用同片段参考动作为基准，所有分数为与参考统计的一致度，0 至 100 分越高越好。节奏测自身说话帧的语音动作节拍一致性，自然度用手势距离 FGD ，平滑度校准急动度，多样性测臂与躯干分组方差，轮次只在对话片段评听时活动与节拍时机。平均分为维度算术均值，独白 4 维，对话与总体 5 维。6 个基线在同一 13 关节表示上重训，单人方法只听自身语音，DyaPlex 在对话额外可见同伴参考动作，对 InterMo 更有利。

下表精简自原文完整 Table 1 ，保留独白均值、对话平滑、对话多样性、轮次、对话均值与总体均值，行保留代表性基线与本文方法。完整表还含节奏与自然度分列，本精简表未列出。总体 89.4 分相比最强基线 75.7 分的优势需结合各维与原始急动度一起理解。

| Method | Monologue Avg. | Conversation Smo. | Conversation Div. | Conversation Turn. | Conversation Avg. | All Avg. |
| --- | --- | --- | --- | --- | --- | --- |
| GestureLSM [34] | 82.0 | 66.0 | 75.2 | 57.1 | 74.0 | 75.7 |
| DiffSHEG [7] | 61.9 | 24.6 | 69.5 | 77.1 | 66.5 | 66.1 |
| Audio2Photoreal [43] | 67.0 | 39.1 | 89.7 | 29.5 | 61.1 | 61.3 |
| DyaPlex [41] | 73.7 | 65.8 | 64.5 | 29.3 | 62.8 | 64.6 |
| InterMo (ours) | 89.9 | 93.7 | 82.2 | 84.5 | 87.0 | 89.4 |

精简表显示 InterMo 独白 89.9 分，对话 87.0 分，总体 89.4 分，均居首。对话平滑 93.7 分而基线最高仅 68.0 分，轮次 84.5 分领先，次位 DiffSHEG 77.1 分仅听自身语音。Audio2Photoreal 对话多样性 89.7 分为本表最高，但自然度与平滑偏低，说明单维方差贴近不等于整体质量。为脱离自定打分，原文另在 BEAT2 官方划分上评测，下表给出对应结果。

| Method | Online | FGD↓ | BC→ | L1div→ | Jerk→ |
| --- | --- | --- | --- | --- | --- |
| GT | – | – | 0.554 | 0.636 | 0.37 |
| SemTalk [70] | ✗ | 0.090 | 0.582 | 0.660 | 0.14 |
| GestureLSM [34] | ✗ | 0.116 | 0.577 | 0.670 | 0.27 |
| DiffSHEG [7] | ✓ | 0.128 | 0.460 | 0.694 | 0.17 |
| MIBURI [40] | ✓ | 0.318 | 0.719 | 1.277 | 1.38 |
| InterMo (ours) | ✓ | 0.065 | 0.612 | 0.655 | 0.32 |

BEAT2 上 InterMo FGD 0.065 最低，急动度 0.32 与多样性 0.655 最接近参考 0.37 与 0.636 ，节拍 0.612 距参考 0.554 仍逊于 GestureLSM ，构成明确未胜出项。所有分数均为与参考一致度，未含人工听测 MOS 或 ABX ，神经代理与真实听感的背离未被检验。下图以同一对话片段展示动静标签与速度曲线，可对照数值理解何时该静。

[![原论文 Figure 4：Qualitative comparison with state-of-the-art methods.](https://arxiv.org/html/2611.38824v1/qualitative.png)](https://arxiv.org/html/2611.38824v1/qualitative.png)

*论文图 4：同一对话片段中各方法动静标签与手臂速度曲线对比（原论文 Figure 4）。*

像素显示顶部为同伴与自身波形与 3 段状态，中部参考在聆听时静、说话时动、再聆听时静，InterMo 3 段全对且速度相关达 r = 0.94 。DyaPlex 在应静时动，相关为负，GestureLSM 漏掉说话段，MIBURI 全程多动。自助法 1,000 次重抽样显示 InterMo 对每条基线在独白、对话与总体上增益区间均不含零，最接近的独白对比增益为 7.9 ，区间为 2.7 至 11.0 。

### 去掉交错提示与混合历史后损失集中在何处

下表精简自原文完整 Table 3 ，保留完整模型与关键消融行，列为 5 维与均值。行去掉分隔标签，完整表还含无动力学与无同伴语音等行，本表聚焦轮次提示、正则与混合历史三处最大跌落。所有分数越高越贴近参考，均值为 5 维算术均值，需结合原始速度与急动度理解代价。

| Configuration | Rhy. | Nat. | Smo. | Div. | Turn. | Avg. |
| --- | --- | --- | --- | --- | --- | --- |
| InterMo (full) | 95.1 | 87.4 | 93.2 | 86.8 | 84.5 | 89.4 |
| w/o turn-taking cues | 92.9 | 83.7 | 86.1 | 71.9 | 71.2 | 81.2 |
| w/o regularization | 93.1 | 86.8 | 84.7 | 61.1 | 73.7 | 79.9 |
| w/o mixed history | 90.0 | 82.8 | 75.0 | 61.1 | 41.3 | 70.0 |

完整 89.4 分去掉同伴语音、交错与轮次提示后分别跌至 83.5 分、81.8 分与 81.2 分，轮次与多样性损失最大，急动度高于参考。去掉动力学至 84.9 分，去掉正则至 79.9 分，仅用参考历史则跌至 70.0 分且轮次从 84.5 分跌至 41.3 分，听时活动达参考 2.37 倍。长序列稳定性进一步检验误差是否累积，下图给出 10 分钟流的中位数速度与说话聆听比。

[![原论文 Figure 6：Long-sequence generation. Top: median arm speed of GT and InterMo.](https://arxiv.org/html/2611.38824v1/long_seq.svg)](https://arxiv.org/html/2611.38824v1/long_seq.svg)

*论文图 6：10 分钟长序列中位数速度与说话聆听比随时间变化（原论文 Figure 6）。*

像素显示上栏独白与对话中位数速度随时间紧跟参考趋势，下栏说话聆听比在每 2.5 min 区间保持 1.5 至 1.7 ，参考为 1.6 至 2.1 ，四分位带未发散。推理敏感性显示引导尺度 4 为事后最优，1 至 2 欠用条件，5 至 6 夸张动作，历史加倍超出训练长度则崩溃。三次采样种子总体为 87.6 ± 1.8 ，因果检测器替换参考标签后总体 89.0 分，轮次略升但在种子波动内。

### 上半身与语音活动估计框定的适用边界

#### 适用边界与误差来源

当前框架只生成 13 个 SMPL-X 上半身关节的局部旋转，不含手指与面部，也不利用同伴视觉提示。选择上半身因头部、躯干与手臂动作与说话倾听关联更直接，下半身动作不在建模范围内。语音与动作落在 12.5 Hz 共用时间网格，每步对应 80 ms ，动作以 25 fps 重建，每步覆盖 2 帧。轮次提示由语音活动推导，训练与评测用参考标注，部署改用因果能量检测器，在未缩放评测音频上与参考标注的一致率为自身 83.6% 与同伴 90.2% ，检测误差会直接传导至提示向量与门控调制，久远说话历史超出注意力窗口时更依赖该显式提示。

数据侧已剔除腕部翻转、前臂与手部穿入躯干头部或另一侧手臂、行走与大范围位移，以及相互静默期大幅动作，判定阈值包括穿入躯干 30 mm 、手臂之间 10 mm 、根节点速度 25 cm/s 、步长 15 cm 、上臂抬起 45° 与腕速 100 cm/s ，仅保留至少 10 s 的连续片段，并排除坐姿与多人 Embody 3D 记录。语料共 1,614.3 h ，其中 Seamless Interaction 占 1,576.0 h ，Embody 3D 为 9.9 h ，Audio2Photoreal 为 2.6 h ，BEAT2 为 24.5 h ，Trinity 为 1.3 h ，训练集为 1,371.2 h ，留出集为 243.1 h 。坐姿交谈、行走场景与长时相互静默不在结论范围内，同一模型把独白视作同伴静默的对话，评测时风格嵌入固定为片段来源，跨来源泛化未单独评测。

划分与评测范围同样影响结论外推。同一录制内 2 名参与者与全部片段固定归入同一划分，动作编解码器与生成器均使用训练划分。评测从留出集中抽取 200 个至多 90 s 片段，其中 136 个含同伴语音归入对话子集，其余与独白来源共同组成 64 个独白片段，平均分在独白取四维均值，在对话与总体取 5 维均值。

#### 复现与部署执行细节

复现前提需区分三件事。原文未披露代码是否开源、权重是否提供下载、系统是否可直接运行，仅给出演示页链接，本次可达但属于第三方证明，不能视为作者已开源。附录给出清洗阈值、训练与留出划分、超参与原始指标，可支持重训核对。近因 \(u^{r}_{t}=\log(1+\min(d^{r}_{t},d_{\max}))/\log(1+d_{\max})\) 在说话时为 0 ，长期未说话趋向 1 ，对数压缩避免 30 s 截断外的久远静默主导提示，多层感知机再映射为提示嵌入并调制时序输出。

混合历史训练按两遍执行。第一遍在教师强制下无梯度给出预测码，以概率混合参考码与预测码，混合率自第 15 轮起线性升至 0.2 ，第二遍在混合历史上带梯度训练，步内深度模型仍以参考粗码为条件，离散码经直通 Gumbel 采样送入冻结解码器，温度为 1 。动力学监督匹配旋转增量与加速度，平滑绝对误差阈值为 0.05 ，权重为 30 ，正则权重为 10 ，窗口长 25 帧，速度裕度为 1.05 ，保持约束权重为 3 ，低速阈值为 0.008 rad 每帧。

交互语境由 3 路槽位共同构成。每步分别加入自身语音、同伴语音与动作槽位，共享自注意力使语音槽位读取动作历史与彼此，动作槽位整合两路语音，三槽共享同一旋转位置并以流专用因果掩码同步，因果跨步、步内双向且不泄露未来。语音槽位可见 50 步即 4 s ，动作槽位可见 25 步即 2 s ，每步至多注意 125 个槽位，键值缓存保留最近 50 步并屏蔽更早动作槽位。时序变换器为 4 层宽度 256 ，深度变换器为 2 层并对 7 个层级使用专用权重，动作码本为 8 层残差量化。

训练与推理设置决定复现基线。动作编解码器冻结后训练生成器，优化器为 AdamW 并保持学习率 4×10-4 ，在 8 张 NVIDIA L20Z GPU 上以每卡批量大小 64 训练 170 轮，混合历史自第十五轮起线性升至 0.2 。评测时风格嵌入取片段来源，无分类器引导以尺度 4 对比完整条件与空语音并保留提示，采样温度为 0.9 并在深度模型取 0.95 ，核采样阈值为 0.8 。

部署执行按流式链路落实。两路音频在线缩放到 −23 dBFS 后进入模型，因果检测器以 40 ms 帧能量高于 −40 dBFS 判为语音并外延 160 ms 拖尾，评测用原始生成姿态，部署叠加流式自碰撞修正。推理速度在单个 NVIDIA L20Z GPU 上以批量大小 1 与单精度测得，生成器每 80 ms 步平均用 14.6 ms ，95 分位为 19.3 ms ，超时步数不足 0.4% ，完整部署引擎每步用 26.0 ms 。长序列把 10 个独白与 23 个对话各取前 10 分钟连续送流，手臂速度跟随参考起伏，每 2.5 分钟区间内说话相对倾听速比保持在 1.5 到 1.7 ，参考为 1.6 到 2.1 ，未见轮次相关运动随时间衰减。

#### 工程选型与后续方向

现场演示包含两种模式。对话模式以用户麦克风为同伴流，对话模型为化身配音，化身在说话时做手势，在用户说话时倾听；上传模式以上传音轨驱动化身，可选第二轨为同伴流。每行展示 10 s 窗内 8 帧与状态标注，并附文字记录与时间线，化身语音、同伴语音与腕速曲线分别标示，虚线标出帧时刻。人形机器人侧同一模型经动作重定向与全身控制器驱动 LimX Luna 与 LimX Oli ，机载 Jetson Orin NX 直接运行，无需机器人专用训练，叠影间隔为 3.5 s ，浅色姿态表示更早时刻，两款机器人在同一段语音前 11.25 s 内以 1.5 s 间隔展示，录像以音频互相关对齐。

长序列稳定性另有早期与晚期窗口对照。在同一段 10 分钟对话的早期 8 s 与晚期 8 s 窗口内，模型均在同伴说话时保持静止，在目标参与者说话时做手势，相对参考的手臂速度未随时间漂移。从 1.5 分钟到 9 分钟，手臂速度相对参考保持不变，每 2.5 分钟区间说话相对倾听速比维持稳定，未见轮次相关运动随时间衰减。

工程选型上，若需双人轮次与流式实时，InterMo 每 80 ms 步平均用 14.6 ms ，实时系数为 0.19 ，10 分钟流不发散，总体得分为 89.4 ，轮次得分为 84.5 ，倾听活动为参考 1.26 倍，且同一模型经重定向驱动两款人形机器人，无需机器人专用训练，适合对话化身与机器人手势。若只需单人离线高质量，可权衡更简单的离线扩散。未来需补多模态语境、手部面部生成与真实人工听测对照，试听页可对照各方法观察动静时机，不宜仅看平均分。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：语音与动作共享 12.5 Hz 时间网格，每步 80 ms ，动作侧 25 fps 每步 2 帧 ，语音侧 Mimi 8 层码本求和投影至宽 256 ，语音窗 50 步约 4 s ，动作窗 25 步约 2 s ，单步 14.6 ms ，原文未披露波形采样率
- **训练与评测数据**：1,614.3 h 语料来自 5 个公开来源，训练 1,371.2 h ，留出 243.1 h ，评测抽取 200 个最长 90 s 片段含 64 个独白与 136 个对话，动作统一为 13 个 SMPL-X 上半身关节 25 fps ，已过滤行走与穿透
- **算力与训练耗时**：动作编解码器在 8 卡训练 30 轮，生成器在 8 张 NVIDIA L20Z 以 bf16 训练 170 轮约 17 h ，推理在单张 NVIDIA L20Z 以 fp32 批量 1 计时，原文未披露显存占用
- **核心超参数与配置**：时间 Transformer 4 层宽 256 ，深度 Transformer 2 层，码本 K = 8 每层 2,048 表项维 128 ，AdamW 常数学习率 4e-04 ，混合上限 0.2 ，动力学权重 30 ，正则权重 10 ，引导尺度 4 ，温度 0.9
- **推理速度与部署开销**：每 80 ms 步平均 14.6 ms ，95 分位 19.3 ms ，实时系数 0.19 ，完整引擎 26.0 ms 实时系数 0.32 ，不足 0.4% 步超时，缓存保留最近 50 步
- **开源产物与协议状态**：原文未披露代码与权重公开状态，演示页链接本次可达但属于第三方证明，不能视为作者已开源，附录提供处理与超参细节，不支持直接运行断言
- **附录与补充材料要点**：附录详述清洗阈值与划分，BEAT2 官方划分评测，原始指标与 1,000 次自助法区间，推理敏感性与长序列稳定性，真机重定向与演示设置，补充定性对比展示失效时刻

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38824v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将自语音、伙伴语音与动作历史交错为单一时间对齐因果序列，以共享自注意力实现动作历史回更语音表示的清晰可验证机制。

- 核心优势：在200片段上总分89.4分大幅领先最强基线75.7分，且6组直接消融均显著退化，BEAT2上FGD最低并最接近真值抖动与方差。

- 核心优势：生成器每步14.6ms对应80ms步长、实时因子0.19，且同一生成器在两种人形机器人上无需专用训练实时执行。

- 主要短板：无人工主观评价使轮替自然度感知结论缺乏直接支撑，且引导尺度4无独立验证划分事后优选，三种子均值87.6分存在1.8分波动。

- 主要短板：历史窗口加倍至50/100步时总分崩溃至44.5分，表明超训练长度外推脆弱，限制长时部署结论的外延强度。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
