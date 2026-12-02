---
title: "Unsupervised Spatiotemporal Source Separation of Dolphin Whistles in Passive Acoustic Monitoring"
date: 2026-12-01
draft: false
tags: [音频分离, 聚类与类别匹配, 生物声学监测, 多通道]
categories: [论文速递]
description: "针对无先验条件下密集交叠海豚哨声难以按声源归属的问题，本文提出仅用方位角或到达时间差与斜距延迟的缓冲局部混合聚类加匈牙利跨缓冲匹配与加权投票融合框架，在可控海试中联合特征以 0.992 的最佳 F1 领先基线，代价是依赖短时局部平稳假设与检出符号质量且仅验证约 10 头小群场景。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38815"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "不靠哨声结构靠空间信道：海豚哨声无监督按声源分离解读"
paper_digest_original_title: "Unsupervised Spatiotemporal Source Separation of Dolphin Whistles in Passive Acoustic Monitoring"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38815v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38815v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38815v1.pdf"
paper_digest_primary_task: "音频分离"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-separation","label":"音频分离"},{"facet":"method","id":"method.clustering","label":"聚类与类别匹配"},{"facet":"application","id":"application.bioacoustics","label":"生物声学监测"},{"facet":"setting","id":"setting.multichannel","label":"多通道"}]
paper_digest_primary_method: "聚类与类别匹配"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对无先验条件下密集交叠海豚哨声难以按声源归属的问题，本文提出仅用方位角或到达时间差与斜距延迟的缓冲局部混合聚类加匈牙利跨缓冲匹配与加权投票融合框架，在可控海试中联合特征以 0.992 的最佳 F1 领先基线，代价是依赖短时局部平稳假设与检出符号质量且仅验证约 10 头小群场景。"
paper_digest_reader_sections: [{"heading":"鸡尾酒派对式哨声为何难以按声源计数","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从检出符号到全局标签的三阶段分离流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"缓冲内局部混合聚类如何形成短期声源假设","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨缓冲匹配与重叠融合如何维持长期一致标签","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"仿真设置与噪声鲁棒性呈现了何种趋势","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"可控海试与真实记录验证了哪些互补现象","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"局部平稳假设划定了哪些适用边界与复现前提","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Hatter Department of Marine Technologies, University of Haifa, Haifa, Israel"],"name":"Lixing Chen"},{"affiliations":["Hatter Department of Marine Technologies, University of Haifa, Haifa, Israel","Faculty of Electrical Engineering and Computing, University of Zagreb, Zagreb, Croatia"],"name":"Roee Diamant"}]
paper_digest_abstract_sha256: "2c471bad6cd9018dab522a35ca91614b3bfb63c14bec713b6a839a3cb849b060"
paper_digest_sidecars: {"citation.bib":{"sha256":"9fcebd3c88ef48b0576932985fca11609463e16f92f1d340ae4668ef761549f3","url":"/audio-research-portal/client/papers/2026-12-01/2611-38815/citation.bib"},"citation.json":{"sha256":"b7ddc19e05dac834352e61927efb76fce7a675f640df24a098fd187bd201ebaf","url":"/audio-research-portal/client/papers/2026-12-01/2611-38815/citation.json"},"citation.ris":{"sha256":"2e42085c8860fd644a2c4c696bfcc0ad0d03dc2e09a013e5b20734fe63888715","url":"/audio-research-portal/client/papers/2026-12-01/2611-38815/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a52492fe5d7729568f37589bdbb420dda0ddd5be1aea9e89b4bc651c17401948","url":"/audio-research-portal/client/papers/2026-12-01/2611-38815/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "e60d8ba92462f336e1a890ea0d92f98025a769d770b2a631cda96f1906105526"
paper_digest_api_reader_plan_sha256: "487702deada59107d5b5aeae4ab9a5146db8728b5cb0784502c82b6771fcba3e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "9dafbcf1be2311b67387524799e5ef94894276cbc35409d277437b435ec91ef1"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "c5bf58bf40c878a30ddb0acbfe755b4b3bacd67f427ae9a66f4cd1973dfd1277"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fa680b5c0e36b2873d78d6edf90f5a907853bbe3e4e37a3391c65908da8dfee3"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9575129b9e3791a606dfdf32a4493a5e43366662160f0c57e0da2fd43b92346d"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 不靠哨声结构靠空间信道：海豚哨声无监督按声源分离解读

> 英文题目：*[Unsupervised Spatiotemporal Source Separation of Dolphin Whistles in Passive Acoustic Monitoring](https://arxiv.org/abs/2611.38815v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频分离](/audio-research-portal/papers/?concept=task.audio-separation)
- **研究方法**：[聚类与类别匹配](/audio-research-portal/papers/?concept=method.clustering)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel)
- **应用**：[生物声学监测](/audio-research-portal/papers/?concept=application.bioacoustics)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.4/10 | 技术严谨 6.5/10 | 实验充分 6.2/10 | 清晰度 6.9/10 | 影响力 5.2/10 | 开源 6.0/10 | 可复现 5.6/10 | 工程/实践 5.9/10


## 👥 作者与机构

- Lixing Chen：Hatter Department of Marine Technologies, University of Haifa, Haifa, Israel
- Roee Diamant：Hatter Department of Marine Technologies, University of Haifa, Haifa, Israel；Faculty of Electrical Engineering and Computing, University of Zagreb, Zagreb, Croatia

## 📌 核心摘要

**问题与瓶颈：** 长期被动声学监测（Passive acoustic monitoring, PAM）需由海豚哨声估计群体生物量与个体数量，但数百个哨声在数秒内以鸡尾酒会方式交叠，时频轮廓相近且局部重叠，仅看语谱图难以判定同源关系。已有路线依赖目视照片识别、签名哨声（signature whistle）模板或有监督分类，而签名哨声稀少且需个体先验，除签名哨声外未识别出可用的个体特异性结构特征，无法作为无监督身份依据。回声定位 click 序列可借节律跟踪关联，但哨声被认为相互独立且无规则脉冲串结构，静态全局聚类又无法处理运动与信道漂移导致的特征漂移。

**核心思路与方法架构：** 核心洞察是同一海豚在短窗内接收几何与传播路径保持局部平稳，而身份混淆只来自跨窗漂移，故将分离转为短窗聚类加长时跟踪。该方案为免训练无监督聚类，无需签名哨声目录与物种先验，冻结前端哨声检测与轮廓提纯，仅对已检出符号估计二维信道特征，即方位角（bearing）或到达时间差（time difference of arrival, TDoA）其一加斜延迟（slant delay）。第一步将符号流切分为相互重叠的短缓冲并在每缓冲内拟合冯·米塞斯-高斯混合模型（Von Mises-Gaussian mixture model），以贝叶斯信息准则（Bayesian information criterion, BIC）选阶得到局部硬标签，以局部平稳容忍慢变。第二步在相邻缓冲重叠区按簇中心残差构造代价并用匈牙利分配（Hungarian assignment）对齐标签，以时间连续性维持身份一致。第三步对落入多个缓冲的同一符号按簇紧致度加权投票融合为全局终标签，紧簇贡献大投票而散簇贡献小投票。该链路以几何方向加多径投影互补区分方位相近但深度不同的声源，全程唯一用户定义参数为重叠时长 \(T_{ov}\)。

**关键实验与核心代价：** 仿真在 San Diego 与 Taiwan 两种水深地形下用 Bellhop 传播模型生成 2 只至 9 只海豚随机游走数据，覆盖慢速低转向、慢速高转向、快速低转向、快速高转向与混合 5 种运动模式，并在方位角噪声标准差与斜延迟噪声标准差联合 9 级扰动下以宏观 F1 分数（macro-F1）评价，San Diego 下联合特征在低噪声端约 0.98、高噪声端约 0.58，仍高于仅方位角、仅斜延迟、EM 与 K-means，且多目标跟踪精度（Multiple Object Tracking Accuracy, MOTA）呈现相同趋势但原文未给出具体数值，Taiwan 深水平坦地形整体低于 San Diego 复杂地形。在固定工作点方位角 8 deg 与斜延迟 0.10 ms 下，联合方法在全部运动模式与 2 只至 9 只规模下保持最高，单特征在 2 个源低密度时接近联合而在源数增多时下降更快并跌破 EM，K-means 在仿真中表现最低。重叠取 San Diego 3.2 s、Taiwan 6.6 s 与可控海试 5.5 s 时稳定，代价是每缓冲 EM 加 BIC 扫阶的最坏开销，但固定缓冲长时总体近线性，600 s 帧内 \(10^5\) 个符号约需 3 s，实测于 MATLAB 与 2021 年款 Apple M1 Pro 处理器加 16 GB 内存平台。

**适用边界与深读导览：** 结论成立要求矢量水听器或不少于两个水听器的阵列能分离直达与一次反射以测斜延迟、声速近似恒定、哨声已被检出并提纯轮廓与谐波多径，且群规模约 10 只以内与数分钟窗内慢变，未覆盖快速大转弯、强偏置噪声、检测器大量虚警与端到端连续波形分离场景。仿真两种地形加 Eilat 可控海试与海豚礁真实录音共构成原文所称四种海洋环境，其中真实录音无同步声学真值只能验证簇数一致性。欲深究混合似然与 BIC 选阶、费雪信息方差与卡方门限匹配及加权投票公式，可查阅下方方法概述和架构与实验结果对应小节及原文第 IV-V 节图表。

## 🔗 开源与复现资源

- 代码相关资源：<https://anonymous.4open.science/r/dolphin_separation_by_source-9D32/> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 鸡尾酒派对式哨声为何难以按声源计数

长期评估海豚生物量是判断海洋环境健康的重要依据，被动声学监测通过长期记录哨声来支撑这一任务。一个约 10 头个体的小群可在短时间内产生数百次哨声，信号在时间与频率上密集交叠，人工难以逐条归属。哨声与社会联系及群体行为密切相关，因而把每条哨声分到发出它的个体，是计数与行为研究共同需要的关键步骤。

难点在于除偶发标志哨声外，同一头海豚的哨声形态变化很大，不同海豚之间又缺乏稳定的个体特征，时长、频带与轮廓斜率等参数无法用于区分声源。与具有固定节律脉冲串的回声定位脉冲不同，哨声被认为相互独立且无规则序列结构，无法依靠时间节律跟踪。多径与背景噪声进一步模糊轮廓，使仅看谱图难以判断两条相似轨迹是否来自同一头海豚。

#### 时频结构不可靠的根源

已有路线分别依赖视觉照片识别、标志哨声模板比对、有监督轮廓分类与多目标跟踪。照片识别需要个体标记与数据库，标志哨声偶发且需事先掌握群内个体信息，有监督网络需要带标签混合训练数据，多目标跟踪则假设信号具有可重复节律。这些前提在野外未知种群、未知个体、未知移动条件下往往不成立，静态全局聚类还会把随时间漂移的分布误切为多个类别。

#### 输入输出与空间替代线索

本文把问题定义为对检出符号的聚类。记 \(N\) 个按时间排序的符号集合为 \(X\)，第 \(i\) 个符号为 \(x_{i} = (t_{i}, y_{i})\)，其中 \(t_{i}\) 为时间戳，\(y_{i}\) 为波形，未知标签为 \(s_{i}\)，目标是输出全局序列。每个符号只用二维信道特征表示，矢量水听器配置为方位角加斜距延迟，两元阵列配置为到达时间差加斜距延迟。方法假设已由检测器提供时间支撑与轮廓，并假设声速恒定、海豚在数分钟窗内漂移缓慢。

为直观理解时频相似带来的困难，请先看下面 4.6 s 记录段的谱图结构，注意横轴时间、纵轴频率与能量色标的对应关系，以及斜线哨声与竖直干扰条纹的交织方式。

[![原论文 Fig. 1：Cocktail-party-like dolphin whistle scene.](https://arxiv.org/html/2611.38815v1/figs/dolphin_whistleparty.png)](https://arxiv.org/html/2611.38815v1/figs/dolphin_whistleparty.png)

*论文图 1：4.6 s 谱图中的密集交织哨声：相似频带与局部重叠使同源判断困难（原论文 Fig. 1）。*

该谱图横轴为 0 s 至 4.6 s，纵轴为频率，单位为 kHz，范围约 3 kHz 至 13 kHz，右侧色标从深蓝到深红指示能量由低到高。多条深红色上斜细线为哨声轮廓，集中在 4 kHz 至 8 kHz，另有多条竖直红色条纹为宽带脉冲干扰。轮廓频带相近、时间相邻且局部重叠，单凭形状与位置无法判断哪些来自同一头海豚，这正是本文放弃轮廓结构而转向空间信道的原因。

因此核心矛盾是时频特征无个体区分度，而空间几何与传播路径随声源位置缓慢变化。方位角反映水平方向，到达时间差反映基线投影，斜距延迟反映直达与一次反射的程差，三者共同构成环境指纹。下一节将说明如何把这些线索先在短缓冲内聚类，再跨缓冲保持标签一致。

### 从检出符号到全局标签的三阶段分离流程

与全局 K-means 和全局期望最大化相比，本文的实质增量是把静态分布假设替换为局部平稳加时间连续。保留的是混合模型聚类的基本思想，替换的是批量处理整段记录的做法，新增的是跨缓冲匹配与重叠投票。信号规格上，海试采样率为 40 kHz，矢量水听器提供声压加两路水平振速，两元阵列为 5 m 间距同步采样，特征维度为 2 维，目标是每哨声一个整数标签，码率概念不适用，原文未披露编码码率。

以 1 s 样本贯穿全流程有助于一次看清张量流。在 40 kHz 采样下，1 s 对应 40,000 个采样点压力段，检测器先给出若干哨声符号的时间支撑与有效频带。每个符号经特征提取变为一个二维向量，方位角在负圆周率至圆周率之间或到达时间差在基线约束内，斜距延迟为正数。符号按时间戳分入重叠缓冲，每个缓冲独立聚类得到局部标签，再经跨缓冲匹配映射为全局候选，最后对重叠覆盖的多次候选加权投票得到唯一标签。

#### 缓冲划分与局部平稳设计

缓冲划分的计算目标是把非平稳长序列切为近似平稳短窗。记第 1 个符号时间为 \(t_{1}\)，窗长为 \(T_{buf}\)，重叠为 \(T_{ov}\)，步长为 \(T_{hop} = T_{buf} - T_{ov}\)，第 \(b\) 个缓冲为时间区间，落入的符号下标集为 \(I_{b}\)，个数为 \(N_{b}\)。该式只涉及时间标量与集合计数，不涉及频谱维度，为后续局部混合建模划定数据范围。

\[\begin{aligned} \displaystyle\mathcal{B}_{b}=[\,t_{1}+(b{-}1)T_{\mathrm{hop}},\;t_{1}+(b{-}1)T_{\mathrm{hop}}+T_{\mathrm{buf}}\,], \\ \displaystyle\mathcal{I}_{b}=\{i:t_{i}\in\mathcal{B}_{b}\},\quad N_{b}=|\mathcal{I}_{b}|. \end{aligned}\]

该划分的物理直觉是海豚运动连续且信道在短窗内变化缓慢，窗内同一声源的方位角与斜距延迟可视为来自固定混合分量。若重叠取为 0 s，则每个符号仅被一个缓冲覆盖，投票退化为单次判决，误指派无法被纠正。若缓冲过长，则违背局部平稳，同一声源在窗内漂移过大，局部聚类本身就会合并或分裂。输出的 \(I_{b}\) 与 \(N_{b}\) 直接决定每个缓冲的期望最大化数据量与候选阶数上限，并驱动匈牙利匹配的节点数与融合投票的覆盖数。

#### 流程图导读与三阶段衔接

下图从左上声学输入出发，经特征提取、重叠分窗、逐窗聚类、缓冲匹配到重叠融合，最终在右侧输出按时间展开的分离标签点图。阅读时请沿箭头跟踪主路径，注意双分支在何处汇合，以及局部标签在何处被映射为全局标签。

[![原论文 Fig. 3：The diagram of the proposed source-separation framework.](https://arxiv.org/html/2611.38815v1/figs/proposed_diagram.png)](https://arxiv.org/html/2611.38815v1/figs/proposed_diagram.png)

*论文图 3：三阶段分离流程：特征提取、重叠缓冲聚类、跨缓冲匹配与重叠融合（原论文 Fig. 3）。*

该图左上为检出哨声谱图，右上为矢量水听器或两元水听器记录示意，中部左侧为方位角与斜距延迟散点，左下为保持局部平稳的重叠时间窗，中下为逐缓冲聚类输出的局部标签与簇签名，再向上经相邻缓冲匈牙利匹配与重叠融合，右侧为按时间展开的最终标签。图中右侧点图以颜色区分声源，红色方框标出示例，表明同一全局标签在时间上连续，而不同标签在特征空间中交错，这正是时间连续比静态位置更重要的体现。

本方法无神经网络训练阶段，不存在参数冻结与梯度更新的内外层划分，每个缓冲的混合参数都由期望最大化从数据拟合得到。推理为离线分批执行，先全部缓冲独立聚类，再按时间顺序传播全局标签并投票，不使用自回归采样与前瞻缓存。原文披露 600 s 帧处理 100,000 个符号约需 3 s，唯一用户参数为重叠时长，圣迭戈取 3.2 s，台湾取 6.6 s，海试取 5.5 s。

### 缓冲内局部混合聚类如何形成短期声源假设

缓冲内聚类的目标是在短窗内把二维特征点分为若干声源假设。对方位角加斜距延迟采用冯米塞斯加高斯混合，对到达时间差加斜距延迟采用二元高斯混合，并假设 2 维在给定分量下条件独立或由协方差刻画。每个分量有方向均值、集中度、延迟均值与方差及混合权重，拟合只使用落入当前缓冲的 \(N_{b}\) 个符号，不跨窗共享参数。

局部似然的计算目标是衡量候选阶数 \(J\) 下混合模型对窗内数据的解释力。记 \(\theta_{i}\) 为方位角，\(\delta_{i}\) 为斜距延迟，\(\pi_{b,j}\) 为混合权重，\(f_{vM}\) 为冯米塞斯密度，\(N\) 为高斯密度，分母含零阶第一类修正贝塞尔函数。对数似然对窗内每个符号先求分量加权和再取对数求和，单位为自然对数，最大化即为极大似然估计。

\[\begin{aligned} \displaystyle\mathcal{L}_{b}(\boldsymbol{\Theta}_{b,J}) \\ \displaystyle=\sum_{i\in\mathcal{I}_{b}}\log\sum_{j=1}^{J}\pi_{b,j}\,f_{\mathrm{vM}}(\theta_{i};\mu^{\theta}_{b,j},\kappa_{b,j})\,\mathcal{N}(\delta_{i};\mu^{\delta}_{b,j},\sigma^{\delta 2}_{b,j}), \\ \displaystyle f_{\mathrm{vM}}(\theta;\mu,\kappa)=\frac{e^{\kappa\cos(\theta-\mu)}}{2\pi I_{0}(\kappa)}, \end{aligned}\]

该形式的统计直觉是圆形变量用余弦距离建模周期性，线性延迟用平方距离建模集中性，两者相乘表示给定声源下方向与传播相互独立。当集中度趋于 0 时方向分布退化为均匀，方位角失去区分力；当方差趋于 0 时高斯趋于尖峰，易过拟合个别离群点，原文以下界约束防止退化。拟合输出的责任度经最大后验得到硬标签，并进一步计算簇签名，驱动下一阶段的跨缓冲比较，而不是直接作为最终全局标签。

#### 阶数选择与簇签名计算

阶数选择的计算目标是在拟合优度与模型复杂度之间权衡。记 \(L_{b}\) 为极大对数似然，\(N_{b}\) 为窗内符号数，每分量 4 个分布参数加混合权重共 \(5J - 1\) 个自由参数，贝叶斯信息准则以负 2 倍似然加参数惩罚选出局部阶数 \(K_{b}\)。候选上限取全局 cap 15 与下取整 \(N_{b} / 5\) 的较小者，保证每分量至少 5 个符号。

\[K_{b}=\arg\min_{J\in\{1,\dots,K_{\max,b}\}}\!\Bigl[-2\,\mathcal{L}_{b}(\hat{\boldsymbol{\Theta}}_{b,J})+(5J-1)\log N_{b}\Bigr].\]

该准则的直觉是数据越多对复杂模型的惩罚越重，防止在小样本窗内虚增声源数。当 \(N_{b}\) 小于 5 时上限小于 1，缓冲被判为无效并跳过，这是处理稀疏时段的自然机制。当候选阶数增大时似然单调不减，但惩罚线性增长，只有当新增分量带来足够似然提升时才会被选中。选出的 \(K_{b}\) 决定硬标签数与簇签名个数，直接决定匈牙利匹配的矩阵维度与全局计数器的增长速度。

簇签名汇总了簇大小、经验方向与集中度、延迟均值与方差，方向均值由正弦余弦加权和经四象限反正切得到，集中度由平均合向量长度反解得到。无效缓冲因符号过少不参与匹配，保证了参与跟踪的估计具有起码的统计稳定性。两元阵列替换规则把每分量改为 5 个分布参数的满协方差二元高斯，惩罚变为 \(6J - 1\)，上限变为下取整 \(N_{b} / 6\)，融合权重不再分解为两方差乘积倒数。

### 跨缓冲匹配与重叠融合如何维持长期一致标签

跨缓冲匹配的目标是解决相邻缓冲局部编号不一致的问题。记前一有效缓冲为 \(b^{-}\)，当前为 \(b\)，二值变量表示两簇是否判为同一物理声源，每行每列至多匹配一次。簇中心经验估计的方差由费雪信息给出，方向方差与集中度及簇大小成反比，延迟方差为样本方差除以簇大小。两簇残差在同源假设下均值为零，方差为两者之和，负对数似然即为匹配代价。

标准化距离的计算目标是把方向残差与延迟残差统一到同一卡方尺度。记 \(\kappa_{p,q}\) 为匹配精度即方向方差和的倒数，方向项为 2 倍精度乘一减余弦，延迟项为平方残差除以方差和。当方向残差趋于 0 时余弦展开使前者退化为平方除以方差，与延迟项形式对称，总和渐近服从自由度为 2 的卡方分布。

\[\begin{aligned} \displaystyle Q_{p,q}^{(b)} \displaystyle=2\kappa_{p,q}^{(b)}\bigl[1-\cos\Delta\theta_{p,q}^{(b)}\bigr]+\frac{(\Delta\delta_{p,q}^{(b)})^{2}}{v_{\delta,p,q}^{(b)}} \\ \displaystyle\overset{\Delta\theta\to 0}{\approx}\;\frac{(\Delta\theta_{p,q}^{(b)})^{2}}{v_{\theta,p,q}^{(b)}}+\frac{(\Delta\delta_{p,q}^{(b)})^{2}}{v_{\delta,p,q}^{(b)}}. \end{aligned}\]

该形式的物理直觉是小角度差异按方差归一化，大角度差异经余弦饱和而不再无限增长，符合圆形变量的周期性。当任一簇估计很不确定时对应方差很大，该维残差对总距离贡献被压低，匹配更依赖另一维可靠线索。当两簇中心完全重合时距离为 0，代价最小；当任一维偏差远超估计误差时距离迅速超过门限，候选对被卡方门排除，不进入后续最小费用匹配。

#### 最大基数最小费用匹配

匹配优化的计算目标是先保证轨迹连续，再保证总代价最小。记可行集为距离不超过 5.991 的对，对应显著性 0.05 下的 95% 分位，先求可行支撑下的最大匹配基数，再在达到该基数的匹配中最小化总负对数似然。该两步优化由匈牙利算法求解，首个有效缓冲以自身编号初始化全局标签与计数器，后续匹配成功则继承前驱全局标签，否则开辟新标签。

\[\begin{aligned} \displaystyle m_{b}^{\star}=\max_{\mathbf{A}^{(b)}\in\mathcal{A}_{b},\,\mathrm{supp}(\mathbf{A}^{(b)})\subset\mathcal{E}_{b}}\!|\mathbf{A}^{(b)}|, \\ \displaystyle\hat{\mathbf{A}}^{(b)}=\arg\min_{|\mathbf{A}^{(b)}|=m_{b}^{\star}}\sum_{(p,q)\in\mathcal{E}_{b}}c_{p,q}^{(b)}\,a_{p,q}^{(b)}. \end{aligned}\]

该规则的直觉是优先保持轨迹不断裂，而不是为省费用而丢弃可行关联，体现了对时间连续的偏好。当可行集为空时基数为 0，当前所有簇都被视为新声源，全局计数器快速增长。当多个匹配达到相同基数时选择总代价最小者，方向与延迟联合似然驱动选择。输出的映射把局部标签转为候选全局标签，每个符号在每个覆盖它的缓冲中各得一个候选，为重叠融合提供投票素材。

#### 特征提取与可靠性加权

特征提取把波形转为二维线索。方位角在矢量水听器下由声压与两路水平振速的声强向量夹角估计，在刚性阵下由最大化成对时延对齐相关得到，到达时间差在两元阵下由互相关峰值得到，斜距延迟由解析包络平滑后取最早超阈峰为直达、最强后续峰为反射，两峰之差即为估计。原文取保护间隔 0.15 ms，阈值 0.08 与 0.25，最大斜距延迟由接收深度约束。融合权重取簇中心协方差行列式负二分之一次方，紧致簇投票大，稀疏弥散簇投票小，平票时先比未加权覆盖数再比时间距离以保证确定输出。

### 仿真设置与噪声鲁棒性呈现了何种趋势

评测协议固定为宏平均 macro-F1 (宏平均 F1 分数) 越高越好，同时计算多目标跟踪精度并报告趋势一致。基线为全局 K-means 与全局期望最大化，均被告知真实海豚数作为簇数上限，本文方法则在缓冲内以贝叶斯信息准则自适应选阶。仿真对每个工作点在 2 头至 9 头海豚数与 5 种运动模式上平均，误差条为均值 95% 置信区间，不涉及人工听测与神经代理分数，缺听测属于聚类任务的正常设定而非遗漏。

#### 运动模式与扰动等级设定

下表列出仿真采用的 5 种运动剖面，速度、转向率与深度扰动的组合覆盖慢速与快速、低转向与高转向及混合指派，为检验漂移敏感性提供了公平前提。表前说明已交代随机游走按发射更新位置与航向，速度在区间内均匀抽取，航向增量与深度扰动为零均值高斯，混合场景对多头海豚循环指派 4 种基本剖面。

| Scenario | Speed (m/s) | σψ (deg) | σz (m) |
| --- | --- | --- | --- |
| slow speed with low-turning (SL) | [2.0, 3.5] | 3 | 0.20 |
| slow speed with high-turning (SH) | [2.0, 3.5] | 22 | 0.25 |
| fast speed with low-turning (FL) | [4.0, 6.5] | 3 | 0.22 |
| fast speed with high-turning (FH) | [4.0, 6.5] | 22 | 0.28 |
| mixed (MX) | cyclic assignment to the 4 profiles above | cyclic assignment to the 4 profiles above | cyclic assignment to the 4 profiles above |

该表共 6 行 4 列，首行为表头，行为慢速低转向、慢速高转向、快速低转向、快速高转向与混合，列为速度区间、转向标准差与深度扰动标准差。慢速区间为 2.0 m 至 3.5 m，快速区间为 4.0 m 至 6.5 m，转向取 3 度与 22 度两档，深度扰动在 0.20 m 至 0.28 m 之间。混合行循环使用 4 种基本剖面，低转向经长时累积仍可产生可观航向变化，这为后文快速场景性能下降埋下了运动学解释。

下表列出方位角与斜距延迟联合扰动等级，共 9 级，2 维标准差同步增大，同一计划用于两种水深地形，其中第 5 级为后续场景与数量分析的工作点。表前说明已指出噪声为零均值高斯，分别加到两个特征上，以模拟估计误差随信噪比恶化的过程。

| Level | σθ (deg) | σslant (ms) |
| --- | --- | --- |
| 1 | 0.5 | 0.005 |
| 2 | 1 | 0.01 |
| 3 | 3 | 0.02 |
| 4 | 5 | 0.05 |
| 5 | 8 | 0.10 |
| 6 | 12 | 0.20 |
| 7 | 18 | 0.35 |
| 8 | 25 | 0.50 |
| 9 | 35 | 0.75 |

该表共 10 行 3 列，首行为表头，行为 1 级至 9 级，列为方位角标准差与斜距延迟标准差。方位角从 0.5 度逐步增至 35 度，斜距延迟从 0.005 ms 逐步增至 0.75 ms，第 5 级对应 8 度与 0.10 ms。等级设计使低噪声区可检验上限，高噪声区可检验崩溃点，工作点选在中间偏上以反映真实估计误差量级。原文完整表格即为本精简展示的全部行列，不存在被裁掉的指标列。

#### 重叠与运行时间的代价

在无噪声条件下扫描重叠参数时，圣迭戈地形曲线几乎水平，台湾深水地形随重叠增大而缓慢上升后趋平，表明后者单窗判决更易错，需要多窗投票纠正。基于该扫描，原文固定圣迭戈重叠为 3.2 s，台湾重叠为 6.6 s，后续噪声、运动与数量分析均在此固定重叠下进行。噪声扫描显示联合特征在低噪声接近 0.98，高噪声回落至约 0.58，但始终高于单特征与基线，单特征仅在极低噪声接近联合，台湾整体低于圣迭戈。

下图为 600 s 帧内运行时间随符号数的散点，横轴为符号数，纵轴为运行时间，单位为 s，执行环境为 MATLAB 与 2021 年款 MacBook Pro。导读时请注意横轴以 10,000 为单位递增至 100,000，纵轴 0 s 至 4 s，散点是否沿直线上升，以及右上分散是否与高密度窗高阶搜索有关。

[![原论文 Fig. 4：Runtime measurement as a function of the number of whistles per 600 s frame.](https://arxiv.org/html/2611.38815v1/figs/runtime_vs_num_whistles_fixed600_scatter.png)](https://arxiv.org/html/2611.38815v1/figs/runtime_vs_num_whistles_fixed600_scatter.png)

*论文图 4：600 s 帧内运行时间随哨声数量近似线性增长，100,000 符号约需 3 s（原论文 Fig. 4）。*

该图散点从左下向右上近似直线排列，100,000 符号对应约 2.4 s 至 2.7 s，原文正文概括为约 3 s，右上区域分散略大，反映高密度缓冲偶发更高候选阶数的贝叶斯信息准则搜索。横轴为符号数乘以 10,000，纵轴为运行时间，单位为 s，网格与刻度清晰，无对数轴与双纵轴误读风险。该线性趋势与复杂度分析一致，固定窗长时每窗符号数与候选上限有界，总量随符号数线性增长，支撑了长时监测的可行性，但也意味着检测虚警会直接增加计算量。

运动模式对比显示联合方法在 5 种模式下均为最高，单特征与期望最大化相近，K-means 最低，台湾偏好慢速模式而圣迭戈几乎不敏感。数量扫描显示 2 头时单特征与联合相近，源数增至 9 头时单特征下降更快并跌破基线，而联合下降平缓。未胜出项明确存在，仅方位角与仅斜距延迟在高密度与高噪声下均非最优，台湾深水平坦地形对所有方法更难，快速转向场景在该地形下降更明显。

### 可控海试与真实记录验证了哪些互补现象

可控海试在真实海洋中提供已知声源标签，弥补了仿真高斯噪声与理想传播的不足。两部窄带信标分别布放于不同深度与位置，自由漂移，接收船中部以矢量水听器记录，方位角存在船体摇摆带来的残余标定误差。评测仍以最佳 F1 为准，扫描重叠参数得到精度与召回工作点，再固定重叠比较 5 种方法，真实海豚记录则因无标签仅展示特征空间结构与时间一致性。

#### 海试布放与参数说明

下表列出可控海试的主要参数，涵盖水深、接收器深度、两部信标频率与脉冲间隔及采样率，为复现特征可分性与误差来源提供了必要前提。表前说明已指出信标频率分别为 13.000 kHz 与 13.125 kHz，脉冲宽度均为 25 ms，间隔分别为 0.5 s 与 1.0 s，深度分别为 40 m 与 90 m，接收深度为 25 m。

| Parameter | Value |
| --- | --- |
| Depth | around 110 m |
| Receiver | vector hydrophone, depth 25 m |
| Pinger 630 | 13.000 kHz, 25 ms pulse, 0.5 s interval, depth 40 m |
| Pinger 137 | 13.125 kHz, 25 ms pulse, 1.0 s interval, depth 90 m |
| Sampling rate | 40 kHz |

该表共 6 行 2 列，首行为参数与取值，行为水深约 110 m、矢量水听器深度 25 m、630 号信标 13.000 kHz 与 25 ms 脉冲及 0.5 s 间隔深度 40 m、137 号信标 13.125 kHz 与 25 ms 脉冲及 1.0 s 间隔深度 90 m、采样率 40 kHz。频率与间隔差异使信标在时频上可区分，但聚类只用空间特征，不用频率标签，保证了与海豚场景的一致性。布放水深允许直达与一次反射分离，为斜距延迟测量提供了物理基础。

#### 最佳 F1 排序与特征互补

下图为 5 种方法在海试中的最佳 F1 柱状对比，纵轴为最佳 F1，范围 0.6 至 1.0，横轴为 5 种方法，柱顶标注具体数值。导读时请按从高到低比较蓝色联合、黄色仅斜距延迟、灰色 K-means、深灰 EM 与橙色仅方位角的相对高度，注意纵轴截断可能放大视觉差距。

[![原论文 Fig. 11：Macro-F1 comparison of the five methods in controlled experiment.](https://arxiv.org/html/2611.38815v1/figs/control_bestF1_5methods.png)](https://arxiv.org/html/2611.38815v1/figs/control_bestF1_5methods.png)

*论文图 11：可控海试五种方法最佳 F1 对比：联合特征达到 0.992 居首（原论文 Fig. 11）。*

该图五根柱子从高到低依次为联合 0.992、仅斜距延迟 0.977、K-means 0.913、EM 0.883、仅方位角 0.843，联合居首且斜距延迟接近联合。像素中蓝色柱最高并标注 0.992，黄色次高标注 0.977，浅灰 0.913 高于深灰 0.883，橙色最低标注 0.843，不存在例外柱。精度与召回扫描进一步显示联合与仅斜距延迟聚在右上角，仅方位角在高召回区精度明显下滑，原因是两信标方位接近且存在局部反射，斜距延迟因深度差更具区分度，联合仍能兼顾两者。

特征散点表明真值全局可分但局部呈带状弯曲交叉，静态 K-means 与 EM 在边界与曲率处误指派，而本文方法利用时间连续在重叠区仍能正确归属。真实记录在 Eilat 海豚礁 50 m 水深以 5 m 间距两元阵采集，到达时间差加斜距延迟散点中本文方法给出三簇，分别对应负到达时间差低延迟、近零到达时间差中延迟与高延迟，与当时目视三头海豚吻合，但因无同步声学标签无法量化精度。运行时间线性结论与海试稳定性共同表明，方法适合结构化近岸环境，多径在此成为环境指纹而非单纯干扰。

### 局部平稳假设划定了哪些适用边界与复现前提

方法的首要边界是局部平稳假设。快速或急转向运动加速跨窗漂移，单窗内同源特征不再集中，跨窗残差方差估计与卡方门随之失配，匹配基数与费用都会恶化。原文指出深水平坦地形中快速场景下降更明显，浅水复杂地形因反射结构丰富而更平稳，这意味着方法更适合海豚常活动的结构化近岸与陆架环境，而不适合大范围高速机动的开放深水跟踪。

其次是测量偏差未补偿与符号级而非端到端的定位。能量检测阈值与保护间隔按经验固定，对包络裙边与弱反射敏感，方位角标定残差在摇摆平台上仍然存在，而全局基线对分布偏差反而有一定包容。流程起点依赖外部检测器提供的时间支撑与轮廓分群，虚警与轮廓错误会直接进入投票，耦合检测与聚类是未来需要补足的一环。

#### 复现核对与工程选型

复现前提需区分三件事。处理代码已公开，作者资源当前可用，可下载缓冲聚类与跨缓冲匹配实现，不存在权重下载问题，因无神经网络训练阶段。系统可直接运行性取决于 MATLAB 环境与检测器配套，原文未提供一键脚本与数据许可说明，仿真需自行配置传播模型与运动参数。重叠是唯一用户参数，圣迭戈、台湾与海试取值不同，复现时应按地形与密度重新扫描而非照抄。

#### 未验证条件与选用建议

未验证范围包括约 10 头以上大群、强机动长时跟踪、不同物种频带与阵形失配，以及端到端虚警率量化。原文未提供可试听演示页，真实记录部分只能对照特征散点与时间连续性理解，不宜虚构听感差异。工程上若只有两元阵列，应优先保证斜距延迟可分辨的布放深度，若有矢量水听器，需重视安装方位标定与平台稳定，单特征在低密度时尚可，高密度时建议坚持联合特征与重叠投票。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：矢量水听器与两元阵列两种配置，采样率 40 kHz，海试脉冲 13.000 kHz 与 13.125 kHz，哨声频带约 1 kHz 至 30 kHz，单哨声时长 0.1 s 至 4 s，重叠缓冲 3.2 s 至 6.6 s，海试取 5.5 s，600 s 帧处理 100,000 符号约 3 s
- **训练与评测数据**：无监督聚类无模型训练阶段，仿真采用 Bellhop 传播模型生成 San Diego 与 Taiwan 两种地形下 2 头至 9 头海豚随机游走哨声，台湾水深约 4,530 m 至 4,750 m，海试为 Eilat 红海 110 m 水深两部已知信标脉冲，实例为 Eilat 海豚礁 50 m 水深三头海豚真实哨声
- **算力与训练耗时**：仿真与聚类在 MATLAB 环境运行，运行时间在 2021 年款 MacBook Pro 上测得，配置 Apple M1 Pro 处理器与 16 GB 内存，600 s 记录帧处理 100,000 个符号约需 3 s，原文未披露大规模训练用 GPU 型号与耗时
- **核心超参数与配置**：全局候选上限 Kmax(g) 为 15，每分量至少 5 个符号，有效缓冲至少 5 个符号，TDoA 配置每分量至少 6 个符号，卡方门限 5.991 对应显著性 0.05，能量检测阈值 0.08 与 0.25，保护间隔 0.15 ms，唯一用户参数为缓冲重叠时长
- **推理速度与部署开销**：计算量由逐缓冲期望最大化主导，最坏复杂度随符号数近似线性增长，600 s 帧 100,000 符号约 3 s，匈牙利匹配为立方级小常数项，重叠融合为线性项，原文未披露显存占用与流式延迟
- **开源产物与协议状态**：处理代码已公开，作者资源当前可用，可经匿名地址下载复现缓冲聚类与跨缓冲匹配流程，原文称分享代码以利复现，未说明权重与数据下载及一键运行脚本覆盖范围
- **附录与补充材料要点**：原文未设独立附录，补充讨论集中于正文第六节，说明浅水复杂地形更利于斜距延迟区分、快速转向破坏局部平稳假设及检测器虚警敏感性，未提供额外证明与许可限制

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38815v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：首次以方位角或TDoA加斜延迟信道几何代替签名哨声轮廓，实现免训练无监督按源聚类且仅需重叠时长单个参数。

- 核心优势：在San Diego与Taiwan双地形下覆盖2至9只与5种运动及9级噪声并以95%置信区间报告宏观F1约0.98至0.58且联合持续最优。

- 核心优势：在2021款M1 Pro加16GB内存MATLAB上实测600秒帧内10万符号约需3秒验证近线性扩展并公开处理代码。

- 主要短板：真实海豚录音无同步声学真值仅能验证簇数一致，且MOTA与单特征及基线对照格均未给出具体数值无法核对幅度。

- 主要短板：缓冲窗长Tbuf、随机初始化次数与平均迭代数、声速取值与校准时变形式及检测器阈值等复现关键量均未披露。

- 主要短板：小样本下费雪信息方差与卡方渐近可靠性不足且测量噪声偏置未补偿，方法限约10只小群体且对检测虚警敏感。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
