---
title: "Benchmarking Neural Architectures and Conditioning Strategies for Virtual Analog Modeling of Guitar Overdrive Pedals"
date: 2026-12-14
draft: false
tags: [音乐后期制作, 基准设计, CNN, 状态空间模型, RNN]
categories: [论文速递]
description: "在 27 块过驱动单块与 36 种增益音色组合的统一流程下比较 5 种主干与 3 种调制，共训练 405 个模型，发现时变调制利好卷积结构，状态空间结构频谱误差最低，选型需联合看波形精度、频谱精度与计算代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.17671"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "吉他过驱动单块的参数化神经建模基准"
paper_digest_original_title: "Benchmarking Neural Architectures and Conditioning Strategies for Virtual Analog Modeling of Guitar Overdrive Pedals"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.17671v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.17671v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.17671v1.pdf"
paper_digest_version_manifest_sha256: "b5207cdc0aac0b5cde247dec50258c87e59e4f6342b4b20d0b16f6280ea188ad"
paper_digest_primary_task: "音乐后期制作"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.music-post-production","label":"音乐后期制作"},{"facet":"method","id":"method.benchmark-design","label":"基准设计"},{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.state-space","label":"状态空间模型"},{"facet":"method","id":"method.rnn","label":"RNN"}]
paper_digest_primary_method: "基准设计"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "在 27 块过驱动单块与 36 种增益音色组合的统一流程下比较 5 种主干与 3 种调制，共训练 405 个模型，发现时变调制利好卷积结构，状态空间结构频谱误差最低，选型需联合看波形精度、频谱精度与计算代价。"
paper_digest_reader_sections: [{"heading":"过驱动参数化建模的物理难点与公平比较缺口","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"统一监督任务、五种主干与三种调制的完整流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"卷积感受野、循环状态、状态空间核与三类调制注入点","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"数据采样、预热监督、损失构成与计算代价口径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"波形精度与频谱精度的分化、调制收益与器件差异","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"参数量缩放的饱和趋势与三块代表性单块的平均","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"选型建议、未验证边界与复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Department of Information Engineering and Computer Science (DISI), University of Trento, Via Sommarive 9, Trento, 38123, Italy"],"name":"Francesco Ardan Dal Rí"},{"affiliations":["Department of Electronics, Information and Bioengineering (DEIB), Politecnico di Milano, Piazza Leonardo Da Vinci 32, Milano, 20133, Italy"],"name":"Oliviero Massi"},{"affiliations":["Department of Electronics, Information and Bioengineering (DEIB), Politecnico di Milano, Piazza Leonardo Da Vinci 32, Milano, 20133, Italy"],"name":"Riccardo Giampiccolo"},{"affiliations":["Department of Electronics, Information and Bioengineering (DEIB), Politecnico di Milano, Piazza Leonardo Da Vinci 32, Milano, 20133, Italy"],"name":"Alberto Bernardini"},{"affiliations":["Department of Information Engineering and Computer Science (DISI), University of Trento, Via Sommarive 9, Trento, 38123, Italy"],"name":"Nicola Conci"}]
paper_digest_abstract_sha256: "1e20f68a1f033b4fa343f402bd6c0ea0159417a8321d187d445b943a69886a6f"
paper_digest_sidecars: {"citation.bib":{"sha256":"788c1c0aa6afa79d4aae1f93a118785d027043a541661cd48da2c8fd19c119da","url":"/audio-research-portal/client/papers/2026-12-14/2612-17671/citation.bib"},"citation.json":{"sha256":"8d86213903a84a7e67c674a307f5545f9c3e14a46ee973627cb7141c0fad4230","url":"/audio-research-portal/client/papers/2026-12-14/2612-17671/citation.json"},"citation.ris":{"sha256":"754d1cbdefe10679d151ce1154b62da6a439e2706fd63aa0867c878341041064","url":"/audio-research-portal/client/papers/2026-12-14/2612-17671/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"f6590f7ba33432ee170dd342d83afc80794167d7254fdfa01e7ac9875dc1ce2a","url":"/audio-research-portal/client/papers/2026-12-14/2612-17671/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "bd0fa53c7f9e7230253168f525e70d7083e18e621735523d1a1e0a3848f38d08"
paper_digest_api_reader_plan_sha256: "41e3e3d425fc4ebc4e8e5403428db5421baa911f9ea9177f56a6f51b21562e58"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "561b0388fbfa87826122a6e0107a5955dd9c8e99a4691ea2cf6f05e50cef8488"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "21605930caadb325ae9134e5ba1636f4da297a2ac42912bf5942b1b3a6047afa"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "ea8b51a0de91c4c5723997c4dfd79bef1c165ba64e37f53391f2ba3311dbfd1d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 吉他过驱动单块的参数化神经建模基准

> 英文题目：*[Benchmarking Neural Architectures and Conditioning Strategies for Virtual Analog Modeling of Guitar Overdrive Pedals](https://arxiv.org/abs/2612.17671v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频编辑](/audio-research-portal/papers/?concept=task.audio-editing) → [音乐后期制作](/audio-research-portal/papers/?concept=task.music-post-production)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol) → [基准设计](/audio-research-portal/papers/?concept=method.benchmark-design)；[CNN](/audio-research-portal/papers/?concept=method.cnn)；[状态空间模型](/audio-research-portal/papers/?concept=method.state-space)；[RNN](/audio-research-portal/papers/?concept=method.rnn)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 6.3/10 | 技术严谨 7.0/10 | 实验充分 7.0/10 | 清晰度 6.8/10 | 影响力 6.3/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Francesco Ardan Dal Rí：Department of Information Engineering and Computer Science (DISI), University of Trento, Via Sommarive 9, Trento, 38123, Italy
- Oliviero Massi：Department of Electronics, Information and Bioengineering (DEIB), Politecnico di Milano, Piazza Leonardo Da Vinci 32, Milano, 20133, Italy
- Riccardo Giampiccolo：Department of Electronics, Information and Bioengineering (DEIB), Politecnico di Milano, Piazza Leonardo Da Vinci 32, Milano, 20133, Italy
- Alberto Bernardini：Department of Electronics, Information and Bioengineering (DEIB), Politecnico di Milano, Piazza Leonardo Da Vinci 32, Milano, 20133, Italy
- Nicola Conci：Department of Information Engineering and Computer Science (DISI), University of Trento, Via Sommarive 9, Trento, 38123, Italy

## 📌 核心摘要

**问题与瓶颈：** 虚拟模拟建模指从成对干声与效果器输出录音学习输入输出映射，用数字模型复现模拟音频设备的非线性行为。本文对象是吉他过载单块，其增益与音色旋钮改变削波程度、前后滤波与非线性级工作点，建模需复现由控制决定的整族映射而非单一固定设置。现有文献多用各自管线、不同设备、不同控制采样与不同指标，导致架构与调制差异被设备、材料与划分混杂，无法公平比较。

**统一基准与方法架构：** 与提新算子的工作不同，本文增量是统一基准，比较 5 类因果主干与 3 种特征线性调制组合。监督任务统一为给定干声片段与设置表示预测湿声波形，训练最小化估计与实测湿声间的损失。时间卷积网络与门控卷积网络各含 10 个条件处理块，对角状态空间模型含 4 个块，长短时记忆网络与门控循环单元为单向单层循环并只在循环栈后做一次调制。标准调制与潜码调制对整段施加与时间无关的缩放偏置，时变调制则允许系数跨时域块变化但保持相同注入点。状态空间块在算子后、最终非线性与残差前调制，循环主干在循环栈后、最终输出投影前调制。

**主基准对比与核心代价：** 在 Parametric OverDrive Dataset 的 27 块踏板聚合测试上，状态空间模型配标准调制的多分辨率短时傅里叶变换误差均值为 0.83 ×10-1，低于门控卷积网络配时变调制的 0.96 ×10-1。在同一聚合误差信号比指标下，门控卷积网络配时变调制为 0.87 ×10-2，低于同主干配标准调制的 1.10 ×10-2。在同一聚合均方误差指标下，门控卷积网络配时变调制为 0.75 ×10-4，低于同主干配标准调制的 0.96 ×10-4。时变调制对两卷积主干五项聚合均改善，对状态空间改善波形三项，但对循环主干偶发数量级大误差。潜码调制对循环两主干五项聚合均降低，但对卷积与状态空间未一致超越直接控制条件。全部 405 个模型每踏板每调制独立训练，尺寸缩放试验在参考配置比值 1 附近出现收益饱和。复杂度以可训练参数量与 2048 采样前向百万浮点运算报告，原文明确其为实现相关的算术代价，不直接等同实时性能，全文无人工听测。

**适用边界与深读导览：** 结论成立前提是单设备全网格训练与测试、短记忆过载类效果与给定热身和评测划分，不覆盖跨设备插值、稀疏设置自适应与实时部署听感。作者已承认客观指标只是部分指示，需未来感知评测。下文值得重点核查的是时变调制为何只稳定利好卷积与状态空间、波形误差与归一化谱误差为何指向不同最优架构，以及削波拓扑与调制策略在逐踏板巨大方差中的耦合。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/return-nihil/VA> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 过驱动参数化建模的物理难点与公平比较缺口

虚拟模拟的目标是用数字模型复现模拟音频器件的行为，吉他过驱动单块是其中很有代表性又很棘手的一类。从电路看，它同时包含强非线性、滤波与多级增益，输入电平稍有变化就会改变削波与压缩形态。从使用看，面板上的增益与音色旋钮会改变削波程度与前后频谱平衡，甚至改变非线性级的工作点。因此模型不能只拟合一个固定档位，而要拟合由旋钮控制索引的一族映射。

传统路线分为三类。白盒方法从电路拓扑与元件值出发，用波数字滤波器、状态空间描述或端口哈密顿方法求解，精度常较高，但需要完整图纸与元件参数，复杂电路往往要做逆向工程。灰盒方法用线性与非线性交替的块结构，例如哈默斯坦、维纳与维纳哈默斯坦结构，利用部分结构先验估计参数。黑盒方法直接从成对的干声与处理后录音学习输入输出关系，不需要知道内部细节，本文基准就属于这一类。

黑盒方法早期多做固定档位建模，即一个模型只负责一种旋钮组合，或把几个离散档位当作彼此独立的模型。这种做法能证明神经网络可以拟合削波，但无法回答演奏者转动旋钮时模型能否连续跟随。参数化建模要求把旋钮设置作为条件输入，让同一个网络在整个控制空间内都成立。常见做法包括直接拼接控制量、特征调制与超网络预测部分权重，本文选择特征调制一系，因为它对不同主干改动较小，便于公平对比。

公平比较的困难来自数据与流程的不一致。以往工作常在不同器件、不同采样密度与不同指标下各自报告，有的只用 1 种单块的 25 种设置，有的用软件插件的 9 种设置，有的只用 1 种设置，采样率有 44.1 kHz、48 kHz 与 96 kHz，指标有波形误差、频谱误差与响度相关量。这种差异会把器件难度、控制采样密度与实现假设混入指标差值。本文采用的 pOD-set 包含 27 种模拟过驱动电路，每种 36 种增益与音色组合，总时长约 98 小时，是所见材料中为该任务设计的规模最大的公开数据集，因而适合把主干与调制放在同一协议下比较。

### 统一监督任务、五种主干与三种调制的完整流程

基准中的每个模型解决同一个监督学习任务。给定一段长度为 \(N\) 的干声片段 \(x\) 与该目标档位的条件表示 \(\eta\)，模型输出预测的处理后片段 \(\hat{y}\)。训练时最小化预测 \(\hat{y}\) 与实测处理后片段 \(y\) 之间的损失，测试时在未见过的音频区间上用同一套参数化方式评估。全部主干均为因果结构，即第 \(n\) 个采样点的输出只依赖截至 \(n\) 的输入历史，这是流式部署的前提。

#### 输入输出与 1 秒信号的张量走向

以 1 秒、48 kHz 的单声道干声为例，输入为 48,000 个采样点的一维波形。训练时不是一次送入整秒，而是从录音中抽取长度 \(N = 4,096\) 的不重叠序列。前 2,048 个采样点只用于预热，让卷积感受野与循环或状态空间的内部状态先进入稳定，后 2,048 个采样点对应 42.7 ms，用于计算损失与梯度。条件向量与波形一同送入网络，最终输出同样长度的预测波形，预热段不计入评测。推理时则保留必要的历史上下文，按连续分块处理较长的乐句。

#### 主干与调制的组合规模

主干覆盖当前音频效果建模的五大家族。时域卷积网络依靠膨胀因果卷积扩大感受野，门控卷积网络在同样卷积结构上增加滤波与门控双分支，长短期记忆网络与门控循环单元依靠门控循环状态传递历史，对角状态空间模型 S4D 用可学习长卷积核实现长上下文。调制均为特征调制的变体，静态调制对整段给出同一套缩放与偏置，时变调制按时间块更新，隐码调制用变分自编码器的隐均值代替原始旋钮值。每种主干独立地为每块单块与每种调制训练一个模型，27 乘 5 乘 3 共 405 个模型。

训练阶段的方向是前向累积历史，预热段的误差不参与反向传播，只有后半段的损失产生梯度。测试阶段没有反向采样或由输出反推输入的过程，而是沿时间前向生成波形。隐码调制也不是从库中检索音频片段，而是把每种增益音色组合对应的扫频响应的隐均值存下来，再以缩放与偏置的方式融入主干激活。附录的逐单块表格与正文的总表都是先在每个器件上求测试指标，再在 27 个器件上求均值与标准差，属于按器件的宏平均，而不是把全部采样点混在一起的按样本合并。

### 卷积感受野、循环状态、状态空间核与三类调制注入点

时域卷积块先做因果膨胀卷积得到预激活，再经逐点非线性与残差相加。原文采用 10 个膨胀块，核长为 3，膨胀因子按 \(2^{\ell-1}\) 增长，按感受野公式得到 2,047 个采样点的感受野，恰好被 2,048 个采样点的预热覆盖。门控卷积块保留同样的膨胀结构，但用两个独立卷积分别产生滤波分支与门控分支，前者经双曲正切，后者经对数几率型激活，再逐元素相乘，最后经逐点线性与残差相加，并用跳跃连接收集各块门控特征。

循环主干用另一套记忆机制。长短期记忆网络维护细胞状态与隐状态，输入门、遗忘门与输出门控制写入、保留与读出，候选更新经双曲正切产生。门控循环单元取消独立细胞状态，只用重置门与更新门在隐状态上做插值。两者在训练时都在每个独立序列起点重置状态，部署为流式时则可以在相邻分块之间携带状态。状态空间主干把单输入单输出系统写成复数隐状态的微分方程，离散化后等价为因果卷积，对角化后可高效计算核，再在通道上施加该算子，前后各有逐点线性与非线性，残差用可学习的逐通道缩放实现。

三类调制的共同思想都是生成缩放系数 \(\gamma\) 与偏置系数 \(\beta\)，对归一化后的中间特征做仿射变换。静态调制把归一化的增益与音色索引 \(G/5\) 与 \(T/5\) 组成二维向量，直接预测整段不变的系数，不引入额外流式延迟。时变调制把特征按 128 个采样点分块，每块经通道级时间最大池化得到摘要向量，再与三层多层感知器得到的控制嵌入一起送入轻量循环控制器，用前一块摘要预测当前块的系数，从而保持因果。隐码调制不用原始旋钮值，而是为每块单块单独训练变分自编码器，用编码器对扫频响应的后验均值作为该档位的 8 维确定性嵌入。

下图把注入点放在同一版式下对照，是理解全文结构的关键。阅读时先看纵向数据流，再看横向调制箭头，最后看残差旁路的去向。

![原论文 Figure 1：Injection points of the conditioning coefficients in the considered neural architectures.](/audio-research-portal/images/papers/2612.17671/figure-1-7bd7cc3eece042aa.png)

*论文图 1：五种主干中调制系数注入位置示意，卷积与状态空间为逐块注入，循环结构为堆叠后单次注入（原论文 Figure 1）。*

该图从左到右依次为条件化的时域卷积块、门控卷积块、长短期记忆网络、门控循环单元与状态空间块。子图 (a) 中调制作用于膨胀因果卷积与归一化之后、双曲正切与残差相加之前。子图 (b) 中滤波分支与门控分支各有一套系数，分别在双曲正切与对数几率型激活之前施加。子图 (e) 中调制作用于状态空间算子与归一化之后、最后非线性与残差之前。子图 (c) 与子图 (d) 把循环堆叠看作整体，只在堆叠后做一次归一化与单组系数调制，再经线性与非线性得到预测波形。这一对照说明卷积与状态空间是逐块调制，循环是堆叠后单次调制，时变与静态的区别只在于系数是否随时间块变化，注入位置保持不变。

### 数据采样、预热监督、损失构成与计算代价口径

数据来自 pOD-set。增益位置 \(G\) 与音色位置 \(T\) 各取 0 至 5 的整数，共 6 乘 6 等于 36 种组合，覆盖电位器从 0% 至 100% 以 20% 为步进的范围。预实验发现用每文件约 40% 的可用时长训练已接近全时长效果，因此为节省计算只采样约每文件 2 min 30 s，用全局预先固定的 70/30 训练与验证划分，保证全部设置在两个划分中都有出现。评测用的是扣除训练与验证窗口及其预热区后剩下的音频，区间长度为 4,096 至 82,688 个采样点，对应 85 ms 至 1.72 s，平均 11,399 个采样点对应 237 ms，每个设置合计约 2 min 40 s。

#### 损失、滤波器组与优化设置

训练目标为误差信号比与多分辨率短时傅里叶变换损失之和。误差信号比在时域计算预测与目标的平方误差能量除以目标能量，分母加 \(10^{-5}\) 防止除零。多分辨率项先对目标与预测做直流阻断高通预滤波，其传递函数由系数 \(\alpha = 0.995\) 决定，再在 5 种分辨率下同时计算幅度谱的线性差与对数差。5 种分辨率的傅里叶变换与窗长取 1,024、512、256、128 与 64 个采样点，跳长为窗长的 1/4，对应 75% 重叠。优化器为 Adam，学习率为 \(10^{-3}\)，一阶与二阶矩估计系数分别为 0.9 与 0.999，权重衰减为 \(10^{-6}\)，批大小为 48，最多训练 100 个轮次，早停耐心为 10 个轮次，验证分数沿用同一训练目标。

#### 参数量、运算量与延迟的适用边界

原文不强制各主干参数量相等，因为卷积核、循环门与状态空间参数的物理含义不同。报告的估计以 2,048 个采样点前向为准，包含卷积、循环、线性、傅里叶变换与状态空间运算，并按每次乘加计两次浮点运算。时域卷积的参数量约为 11,360 至 27,809，运算量约为 113.93 至 114,360,000 次。门控卷积约为 16,800 至 37,273 与 152.70 至 153,260,000 次。长短期记忆网络约为 1,680 至 28,657 与 114.24 至 114,290,000 次。门控循环单元约为 1,272 至 12,241 与 48.37 至 48,420,000 次。状态空间结构约为 4,544 至 29,281 与 83.24 至 83,420,000 次。原文同时说明这些数字只刻画算术复杂度，不直接等同于执行时间，是否实时还取决于推理实现、分块大小与硬件。此处阈值比较符的方向是越小越好，单位为 1000000 次浮点运算，对象为单次前向，相等时不改变排序结论。

训练时每个序列都从零状态或空感受野开始，用前半段建立上下文。推理时允许保留跨分块的历史，这是训练时间方向与部署连续处理的区别。时变调制的控制器本身也按块传递循环状态，但它用的是前一块摘要预测当前块，不偷看未来，因此不破坏因果。隐码调制的变分自编码器是每个单块单独训练的扫频重建模型，训练完成后只保留编码器均值作为确定性嵌入，不在主模型训练中继续更新该编码器。

### 波形精度与频谱精度的分化、调制收益与器件差异

#### 总体度量口径与最优分化

评测在验证分数最低的检查点上进行，指标包括训练用过的误差信号比与多分辨率短时傅里叶变换损失，以及平均绝对误差、均方误差与多分辨率谱收敛。前两者度量波形域重建，谱收敛用目标幅度归一化频谱差，对输出电平不同的器件更可比。原文总表把 27 块单块的结果先按器件求测试值，再求均值与标准差，属于宏平均。数值按 10 的幂次缩放显示，方向均为越低越好。最强组合随指标分化，门控卷积加时变调制在波形侧最好，状态空间加静态调制在频谱侧最好。

具体而言，状态空间加静态调制的多分辨率短时傅里叶变换损失均值为 0.83，标准差为 0.61，谱收敛均值为 2.63，标准差为 0.96，为频谱侧最低。门控卷积加时变调制的误差信号比均值为 0.87，标准差为 0.73，平均绝对误差均值为 3.48，标准差为 2.25，均方误差均值为 0.75，标准差为 0.81，为波形侧最低。时域卷积加时变调制在波形重建上仍有竞争力。时变调制相对静态调制，对时域卷积与门控卷积的五个总平均指标都有改善，对状态空间改善了波形侧三个指标。隐码调制对卷积与状态空间不稳定，但对长短期记忆网络与门控循环单元的五个总平均指标都有降低，例如门控循环单元的谱收敛从 7.71 降至 5.56。

#### 调制改进与例外情形

例外同样重要。时变调制与循环主干结合时出现个别极大误差，例如长短期记忆网络在 BLU 上的误差信号比从静态调制下的 1.81 升至时变调制下的 45.71，门控循环单元在 GLA 上从 0.38 升至 17.70，均采用总表缩放单位。这说明在主干已用循环状态建模时间依赖时，再引入循环控制器不一定带来增益。隐码调制在 SIL 上使谱收敛明显高于静态调制，而波形误差仍较低，说明绝对谱误差与归一化谱差异可能给出不同判断。任何最优表述都只在同一指标与同一分组内成立，不能把一个指标的最优推广为全表最优。

#### 同片段波形与频谱对照读法

以下两组图用同一测试片段对照波形与频谱，条件均为增益为 5、音色为 4 的状态空间加静态调制模型。阅读时先看图例区分输入、目标与预测，再看纵轴幅度或分贝与横轴采样点或赫兹，最后比较三个子图的削波强度。同一片段对照有助于把时域削波形态与频域谐波抬升联系起来，避免因片段不同而误判难度来源。

![原论文 Figure 2：Superimposed input, target, and predicted waveform chunks for three selected pedals.](/audio-research-portal/images/papers/2612.17671/figure-2-88e54e772acd6cbf.png)

*论文图 2：三种代表性单块在同一测试片段上的输入、目标与预测波形叠加，均为状态空间模型加静态调制（原论文 Figure 2）。*

该波形对照包含三个子图。子图 (a) KOT 的平均绝对误差为 \(6.98 \times 10^{-4}\)，误差信号比为 \(3.27 \times 10^{-4}\)，输入与目标差异较小，预测与目标几乎重合。子图 (b) PLU 的平均绝对误差为 \(1.95 \times 10^{-3}\)，误差信号比为 \(1.44 \times 10^{-3}\)，目标出现更陡的削波沿，预测紧随目标，仅在个别峰值有细微偏离。子图 (c) ZOI 的平均绝对误差为 \(1.35 \times 10^{-2}\)，误差信号比为 \(5.39 \times 10^{-3}\)，目标呈强削波与压缩形态，预测整体跟随但在跳变沿与高压缩段偏离更明显。纵轴在不同子图做了各自缩放，不能跨子图直接比较振幅大小。

![原论文 Figure 3：Superimposed input, target, and predicted FFT magnitude spectra corresponding to the waveform…](/audio-research-portal/images/papers/2612.17671/figure-3-0c74af011aa2ec5d.png)

*论文图 3：与波形示例相同片段的输入、目标与预测频谱幅度，横轴为对数频率（原论文 Figure 3）。*

该频谱对照与上一波形图取自同一 2,048 个采样点片段，横轴为对数频率，纵轴为幅度分贝。子图 (a) KOT 的多分辨率短时傅里叶变换损失为 \(1.08 \times 10^{-2}\)，谱收敛为 \(1.06 \times 10^{-2}\)，预测在低频峰与高频滚降上都贴合目标。子图 (b) PLU 的对应值分别为 \(8.35 \times 10^{-2}\) 与 \(1.96 \times 10^{-2}\)，中高频谐波抬升，预测的起伏包络仍跟随目标。子图 (c) ZOI 的对应值分别为 \(9.15 \times 10^{-1}\) 与 \(4.10 \times 10^{-2}\)，目标谐波远高于输入，预测包络接近但局部峰谷差异更大。这组例子说明重建难度随非线性强度变化，但原文同时指出完整结果中误差并不随变换强度单调增加，器件特性与模型能力的交互才是关键。

### 参数量缩放的饱和趋势与三块代表性单块的平均

为检验结论是否只是某个过大或过小的参考配置造成的，原文补充了参数量缩放消融。消融选了 KOT、PLU 与 ZOI 三块单块，分别对应基准中重建误差较低、中等与较高的情况。划分采用固定的 70/15/15% 训练验证测试比例，其中训练子集与主基准相同，剩余部分平分给验证与测试。全部配置在 2,048 个采样点序列上训练与评测，每个单块、主干、调制与参数量比例组合训练三个随机初始化实例，结果在三次运行与三块单块上平均。

参数量比例取 0.1、0.25、0.5、0.75、1、1.25、1.5 与 2，相对于主基准的最终配置。卷积结构在改变容量时保持感受野不变，以隔离容量本身的影响。纵轴为测试多分辨率短时傅里叶变换损失，越低越好。横轴为参数量比例，越大表示模型越大。图例用颜色区分主干，用实线、虚线与点线区分静态、时变与隐码调制，共 15 条曲线。

![原论文 Figure 4：Test MR-STFT metric as a function of the parameter ratio R with respect to the final…](/audio-research-portal/images/papers/2612.17671/figure-4-76515345fbae482b.png)

> **图片来源：** 原论文 PDF 第 21 页（含图 4）

*论文图 4：测试 MR-STFT 随参数量比例变化的缩放曲线，每点为三次训练与三块单块的平均（原论文 Figure 4）。*

该缩放图显示总体为先降后平的饱和形态。在比例为 0.1 至 0.5 区间，各曲线随参数量增加下降陡峭。在比例为 1 附近出现明显的收益递减拐点，继续增大至 1.5 与 2 时多数曲线趋于平坦，个别曲线还有小幅起伏。状态空间与门控卷积相关曲线在右侧处于较低位置，循环相关曲线整体偏高，这与主基准中状态空间频谱最好、门控卷积波形最好、循环整体较弱的排序一致。原文据此认为主基准的配置在精度与复杂度之间取得了可接受的权衡，而不是靠极端大模型取胜。需要强调的是，该消融只在三块单块上平均，不能直接推广为全部 27 块单块在每个比例下的排序，个别曲线的交叉应按子图曲线与条件逐条理解。

### 选型建议、未验证边界与复现前提

综合全部证据，选型应先看目标指标与部署约束。如果更看重频谱重建，状态空间加静态调制在总平均上最低。如果更看重波形重建，门控卷积加时变调制在总平均上最低。时域卷积加时变调制是波形侧的有力备选。计算受限或模型体积优先时，极小的循环模型仍值得考虑，它们在个别单块与个别调制下具有竞争力，且循环状态不强制固定有限感受野。隐码调制只在循环主干上一致改善五个总平均指标，在卷积与状态空间上不稳定，因此应视为与主干强耦合的选项，而不是通用替代。

适用边界同样明确。客观指标只是仿真质量的部分刻画，原文引用了感知相关研究，指出时频指标与感知的一致性通常更强，但仍需未来的听测与感知加权目标验证。器件间差异很大，有的单块多数配置都能较好复现，有的即使最强配置仍困难，只用一两块单块的基准容易把电路特性误读为结构优势。全部模型都是单器件训练，没有验证跨器件插值或稀疏设置自适应，隐码调制在跨器件与少样本场景的潜力只是推测。运算量估计不能翻译为实时性能，初步的平均前向耗时与实时系数也只是特定实现下的参考。

复现需要区分三件事。数据方面，pOD-set 在 Zenodo 公开并有文献描述，这是可复现划分与指标的基础。代码方面，原文给出了配套仓库地址，但所给核验信息显示该地址当前不可用，因此不能断言代码可直接运行。权重与完整系统方面，所见材料未说明是否提供下载，也未说明是否存在开箱即用的系统。建议复现者按文中超参重建流程，保留 2,048 个采样点预热、同一损失组合与同一早停规则，并在 27 块单块上做按器件的宏平均后再比较，避免把个别单块的最优推广为整体结论。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 48 kHz，训练序列 4,096 个采样点，前 2,048 个采样点作预热，后 2,048 个采样点对应 42.7 ms 用于计算损失，评测区间为 4,096 至 82,688 个采样点，对应 85 ms 至 1.72 s，平均 11,399 个采样点对应 237 ms
- **训练与评测数据**：pOD-set，27 块模拟过驱动单块，每块 36 种增益与音色组合，增益与音色各 6 档，对应电位器 0% 至 100% 以 20% 步进，总时长约 98 小时，本基准每文件取约 40% 可用时长约 2 min 30 s，训练与验证按 70/30 划分并在全部设置与全部单块上复用
- **算力与训练耗时**：原文以 Apple M2 CPU 用 2,048 个采样点分块做初步剖析，平均前向耗时 4.49 ms 至 29.41 ms，平均 15.09 ms，对应实时系数 0.105 至 0.689，平均 0.354，原文明确该结果依赖实现，不等同于实时部署结论
- **核心超参数与配置**：Adam 学习率 10-3，β1 为 0.9，β2 为 0.999，权重衰减 10-6，批大小 48，最多 100 个轮次，早停耐心 10 个轮次，验证分数与训练目标同为时域与频域损失之和，变分自编码器隐空间维度 8，时变调制分块长度 128 个采样点
- **推理速度与部署开销**：以 2,048 个采样点前向的百万次浮点运算计，循环结构约 48.37 至 114.29，状态空间结构约 83.24 至 83.42，卷积结构约 113.93 至 153.26，原文强调该计数为算术复杂度估计，不直接决定延迟与实时性
- **开源产物与协议状态**：原文给出 pOD-set 在 Zenodo 的公开地址与论文配套仓库地址，所给材料显示配套仓库链接当前不可用，权重是否提供下载与系统能否直接运行在所见材料中未明确说明，复现需按文中划分、预热与指标自行实现
- **附录与补充材料要点**：所给材料见附录 A，按调制分组给出全部 405 个配置的逐单块测试指标，并讨论频谱收敛等归一化指标与绝对误差在不同输出电平器件上的解释差异

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.17671v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：S4D 配标准调制 MR-STFT 均值 0.83×10-1 与 SC 2.63×10-2 居谱系最低，而 GCN 配时变调制以 ESR 0.87×10-2 等居波形三项最低，未全面领先但分工明确。

- 核心优势：时变调制在 675 组踏板架构指标配对中 478 组改善占 70.8%，对卷积与状态空间平均 ESR 与 MSE 降低约 23.4% 与 23.8%，405 模型统一协议可核对。

- 主要短板：时变调制对循环主干偶发数量级恶化，如 LSTM 在 BLU 上 ESR 从 1.81 恶化至 45.71×10-2，GRU 在 GLA 上从 0.38 恶化至 17.70×10-2。

- 主要短板：全文无人工听测且作者承认客观指标仅部分指示，需未来感知评测，结论限单设备稠密采样不含跨设备与稀疏自适应。

- 主要短板：聚合标准差区间普遍重叠不宜夸大微小均值差，且 SIL 潜码下 S4D 谱收敛从 2.50 升至 13.31×10-2 而 ESR 持平，排序依赖指标。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-14 音频研究日报](/audio-research-portal/posts/2026-12-14/)
