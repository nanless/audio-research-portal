---
title: "Musicologically Interpretable Deep Learning Framework for Arabic Maqam Identification and Analysis"
date: 2026-12-14
draft: false
description: "主音估计是主瓶颈，MaqamNet 以潜在移位绕开显式估计并达到 89.0% 总体精度，架构而非模板初始化驱动增益，可解释性为中心贡献，代价是单一律制与小语料下的泛化局限。"
tags: ["CNN", "信号处理", "可解释性", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "主音未知时如何以循环互相关实现可解释的阿拉伯麦卡姆识别"
paper_digest_original_title: "Musicologically Interpretable Deep Learning Framework for Arabic Maqam Identification and Analysis"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-472"
paper_digest_workbench_source_sha256: "31d768a65cd9214228085d39723a3fa8192563caf6b84f41f1b7f6dcf503518d"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_472.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1e6n0PdlZ_E25t5ebElsSJkoOUIV0bSPR&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "主音估计是主瓶颈，MaqamNet 以潜在移位绕开显式估计并达到 89.0% 总体精度，架构而非模板初始化驱动增益，可解释性为中心贡献，代价是单一律制与小语料下的泛化局限。"
paper_digest_reader_sections: [{"heading":"主音未知时音高分布为何难以直接判定麦卡姆家族","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从波形到模板响应张量的双路径框架总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"对数音高直方图、循环互相关与圆周填充残差结构","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"已知主音上限、无主音下限与分层交叉验证流程","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"统一语料精度、子集难度与表征分离的可视证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模板初始化、通道数量与网络宽度的增益分解","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"音阶互异前提、单一律制与小语料泛化的边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Mechanical Engineering, American University of Beirut, Lebanon","Center for Advanced Mathematical Sciences, American University of Beirut, Lebanon"],"name":"Joseph Bakarji"},{"affiliations":["Department of Mechanical Engineering, American University of Beirut, Lebanon","Center for Advanced Mathematical Sciences, American University of Beirut, Lebanon"],"name":"Khyam Allami"},{"affiliations":["Department of Mechanical Engineering, American University of Beirut, Lebanon"],"name":"Mohammad El Asal"},{"affiliations":["Department of Mechanical Engineering, American University of Beirut, Lebanon"],"name":"Dany Abou Jaoude"}]
paper_digest_abstract_sha256: "70ebe1387ce7b74ad39d73aa9400419c164a746c0e12b823c0c7567b0a1c05da"
paper_digest_sidecars: {"citation.bib":{"sha256":"6eae95b688eefa7145b85254edeb0ee8e171bed12f81391377719e3144e186d9","url":"/audio-research-portal/client/papers/2026-12-14/conference-1384674fa43242cb21e69932/citation.bib"},"citation.json":{"sha256":"85af49a23907432fd8b96f075a4896e62fc1a81049b6ebeb28fa640d4f84e30c","url":"/audio-research-portal/client/papers/2026-12-14/conference-1384674fa43242cb21e69932/citation.json"},"citation.ris":{"sha256":"edde6a2f77dbecbb483ed5c3d3286a8301f831e3252f041faf8b6e8f00105b26","url":"/audio-research-portal/client/papers/2026-12-14/conference-1384674fa43242cb21e69932/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"95e258d55c9c4c889b0aa5c4ecf10c741dc7bb4c56431cdf77a9e172349cfcdf","url":"/audio-research-portal/client/papers/2026-12-14/conference-1384674fa43242cb21e69932/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-472"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_472.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1e6n0PdlZ_E25t5ebElsSJkoOUIV0bSPR&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "5fb95fba99c0ea4fa654b687d2d8433af7b4c5c2d6a0f285837f89876739cb97"
paper_digest_api_reader_plan_sha256: "aa7da0af5beb6713298f6d024b4857d57ecc78a91cc1f4c10055347ab1debe97"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0591013fcb7c122ca839d507af0001f0ad965e1b2ef17b35618c199d8689c024"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "da33b5e81c1601cf9634e5d3e5abc297b0aea3fdeebb95be3dfdba2528f1b1d0"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "6ce714348ce03d36bb31ee1b2fa86255434a7fa722215ae8ec152a52ef9be299"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "dbac4261092ebc2a57024173091ce57fba14ff1ec42d16e68dd227cd0eaeb439"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.cnn","label":"CNN"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "CNN"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 主音未知时如何以循环互相关实现可解释的阿拉伯麦卡姆识别

> 英文题目：*Musicologically Interpretable Deep Learning Framework for Arabic Maqam Identification and Analysis*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-472`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_472.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1e6n0PdlZ_E25t5ebElsSJkoOUIV0bSPR&export=download)

*来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[CNN](/audio-research-portal/papers/?concept=method.cnn)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究重点**：[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.9/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.5/10 | 清晰度 6.8/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 5.5/10 | 工程/实践 6.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Joseph Bakarji：Department of Mechanical Engineering, American University of Beirut, Lebanon；Center for Advanced Mathematical Sciences, American University of Beirut, Lebanon
- Khyam Allami：Department of Mechanical Engineering, American University of Beirut, Lebanon；Center for Advanced Mathematical Sciences, American University of Beirut, Lebanon
- Mohammad El Asal：Department of Mechanical Engineering, American University of Beirut, Lebanon
- Dany Abou Jaoude：Department of Mechanical Engineering, American University of Beirut, Lebanon

## 📌 核心摘要

**问题与瓶颈：** 阿拉伯 maqam 是特征音程随地域传统变化、不服从平均律或固定基准频率的旋律调式体系，识别需同时判定音高分布归属与主音位置，主音即调式起始与归位音高，是归一化的锚点。在 619 个录音、7 个音阶互异调式家族的统一语料上，已知主音的 Oracle / 理论上限条件下随机森林已达 91.8%，二维卷积网络达约 94%，而无主音归一化时仅 68.2%。敏感性分析显示主音每偏差 25 音分约损失 8 个百分点直至 100 音分，无标签联合模板匹配在 50 音分以内仅 48% 正确且 60% 错误恰偏离纯四度约 500 音分，揭示主音与调式互为因果而难以分步估计。

**核心思路与方法架构：** 核心直觉是取消显式主音估计，将主音编码为循环互相关移位维上的隐变量交由网络隐式消解。流程经 pYIN 提取基频轮廓并保留 60-800 Hz，在对数频率轴上构造八度折叠直方图，按发声帧等分为 20 个比例窗口并做 L1 归一化，形成兼顾音高与相对时序的表征。对该直方图与理论模板做循环互相关得到响应张量，其中模板 k 在移位 s 处得分对应假设主音在 s 时的匹配度，再送入循环填充残差网络学习非线性映射，所选配置为 8 个 maqam 加 28 个 jins 共 36 通道、基宽 64、2 个残差块、丢弃率 0.4，输入为 (N, 36, 20, 30)、分辨率为 40c/bin，全程限定于单一 Ronzevalle 1904 调律系统。

**关键实验与核心代价：** 在 619 个录音、7 个调式、5 折交叉验证下，36 模板 MaqamNet 在无任何主音信息时达到 89.0%，高于无主音归一化基线 68.2%，低于已知主音 Oracle / 理论上限约 94%，而原始互相关取最大值无学习仅 36.3%，说明模板响应本身不足而残差架构带来实质提升。分库看 Maqam-478 古兰经诵读达 97.6%，高于 Oud 即兴 71.2% 与开罗大会历史录音 70.2%，困难子集相对提升更大。8 通道消融中理论模板初始化 87.0±0.7% 与随机初始化 86.3±0.6% 分布重叠，证实架构而非初始化驱动性能。代价上更严格留验证集协议下 MaqamNet 为 81.7%，高于同期基线 62.2%，模型最高达 716K 参数且该协议下训练测试差距约 17%，绝对值回落主要来自验证选轮与训练量减少及约 4 个百分点的折间波动。

**适用边界与深读导览：** 结论仅在音阶互异家族、单一调律系统与纯音高表示下成立，未覆盖同音阶仅靠进行规则 sayr 区分所需的循环或注意力时序建模，未评估跨调律集成与音色线索，也缺乏专家 jins 标注对可解释发现的直接验证。Maqam-478 占语料 68%，但每录音音级熵约 6.0 比特与 Oud 相近，而类内减类间余弦相似度为 +0.13，远高于 Oud 的 +0.003，且仅用该库训练在严格协议下仍得 95.0% 且差距在 5 个百分点以内，证实近天花板精度源于诵读绝对音高标准化而非过拟合。后续宜在平衡采样与更大规模多传统语料上检验泛化，并核查移位维窄带或多峰注意力究竟反映音程签名还是结尾归主音 qarar 等表演惯例的混合影响。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/Music-Intelligence-Lab/DiArMaqAr> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 主音未知时音高分布为何难以直接判定麦卡姆家族

阿拉伯麦卡姆是由特征音程构成的旋律调式体系，音程在不同地域传统中存在差异，不服从十二平均律，也没有固定调音基准频率。调式由三音、四音或五音构成的金斯组合、旋律进行与转调规则共同定义。部分麦卡姆共享音高集合但进行不同，原则上需要时序分析。本文聚焦音阶互异的 7 个麦卡姆家族，此时音高分布证据足以支撑识别与解释，窗口化表示仍保留粗粒度时序骨架，即不同乐段强调哪些金斯，但不刻画更精细的旋律路径。

核心困难在于主音与调式的相互依赖。知道主音能大幅简化调式判定，知道调式又有助于定位主音，形成循环。若主音未知，原始音高直方图在绝对频率轴上平移，同一麦卡姆在不同录音中占据不同位置，跨录音比较失去基准。土耳其 makam 的模板匹配与印度音乐利用持续低音的做法都说明，缺少稳定基准时，音程结构会被绝对音高差异淹没，分类器只能学到录音个性而非调式共性。

已有路线把分类本身当作终点，对学到表示是否具备音乐学结构关注不足。土耳其基准通过音高直方图模板匹配取得一定精度，古兰经诵读上基于梅尔倒谱系数的深度网络在 8 个麦卡姆上达到 95.7%。这些做法或依赖已知主音，或牺牲可解释性，没有回答主音估计误差如何传导，也没有把理论模板同时用于特征构造与表示解读。本文首先量化这一瓶颈，再引入绕过显式主音估计的架构，并以理论对齐的可视化作为中心贡献。

输入为整段单声录音，输出为 7 个家族标签之一。时间方向为从乐曲开始经中间至结尾的前向比例时间，不存在反向采样或自回归生成。检索指从数字档案中取出麦卡姆与金斯的音分模板与律制定义，融合指将模板与实测直方图做循环互相关，形成携带潜在主音移位的响应张量，再交由网络判定。精度按录音条数合并计算，总体分母为 619，子集分母各不相同，不能与按麦卡姆宏平均混淆。

### 从波形到模板响应张量的双路径框架总览

框架包含信号与理论两路。信号路用概率阈值音高估计得到基频轮廓，去除无声帧并丢弃 60 Hz 至 800 Hz 范围外音高，在对数频率轴上分仓统计。理论路从数字档案 DiArMaqAr 加载全部麦卡姆及其转位在特定律制下的音分值，本文限定为 1904 年龙泽瓦尔律制，更广律制留待后续探索。两路在中间汇合，形成两种用法，一种是直接互相关打分，另一种是构造多通道响应张量交由残差网络端到端分类。

下一段示意完整汇合过程，请先对照面板位置阅读。左上为波形与音高检测箭头，左中为紫色音高轨迹随时间在对数频率轴上的起伏，中部为红色出现频次直方图，右侧绿色为麦卡姆模板与蓝色律制标尺，下方左右两个绿框分别对应直接打分与多模板卷积加残差分类两条执行路径。

[![原论文 Figure 1：Overview of the framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfb204d14e42/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfb204d14e42/figure-1.png)

*论文图 1：从波形经音高检测与分仓统计到理论模板汇合的双路径示意，左路为信号处理，右路为档案，下方分出直接打分与残差分类（原论文 Figure 1）。*

机制上，循环互相关在移位维度上显式保留主音假设。设直方图为 \(h\)，模板为 \(m\)，移位为 \(s\)，则在 \(s\) 处的点积回答若主音位于 \(s\) 时二者匹配程度。直接打分取最大响应同时给出主音与麦卡姆，网络路径则把全部 \(T\) 个时间窗、全部 \(K\) 个模板、全部 \(B\) 个移位的响应堆成张量，主音从不被显式估计，而是作为潜在移位变量由后续具圆周填充的残差结构解析，从而绕开先估计主音再分类的循环依赖。

带读者按原文算一步贯穿张量。取一段乌德独奏录音的有声基频序列，按比例切为 \(T\) 等份，这里 \(T\) 取 20，整数窗数，与绝对时长无关。每个窗内做八度折叠直方图并按 \(L1\) 归一化，得到 \(T\) 行 \(B\) 列的音高时间矩阵，已知主音实验取 \(B\) 为 60，对应每仓 20 音分。无主音路径不对轮廓归一化，而是与 \(K\) 个模板做循环互相关，最优配置取 \(K\) 为 36，其中 8 个为麦卡姆模板，28 个为金斯模板，在每仓 40 音分下得到形状为批次、36 通道、20 时间窗、30 移位仓的张量，直接送入主干。

### 对数音高直方图、循环互相关与圆周填充残差结构

音高提取从概率阈值方法 pYIN 开始，仅保留有声帧，过滤 60 Hz 至 800 Hz 范围外成分，在对数频率轴上建直方图，峰位对应潜在调式音级。已知标签时，主音通过音级直方图与档案模板的循环互相关估计，240 仓按 5 音分分辨率，取点积最大处的移位为估计主音。在 56 段带主音标注的开罗大会录音上，该方法在 50 音分以内正确率为 75%，其中以内含相等时判为正确，范围外判为错误。由于估计过程需要真实调式标签，原文仅将其作为理论上限使用，不作为可运行策略。

特征有 3 种并行形态。第一种是主音归一化后的音高时间矩阵，将每段录音的有声帧按比例分为 20 个等分窗，每窗内计算八度折叠直方图并做 \(L1\) 归一化，行表示乐曲中的比例位置，列表示音高内容，可读出不同阶段强调哪些金斯，短录音每窗帧数少因而更含噪。第二种是音级直方图的傅里叶变换幅度，循环移位变为相位旋转，幅度保留音程结构而丢弃主音，本文不用于训练，仅以二维投影展示部分可分性。第三种是输入残差模型的响应张量，每窗原始直方图与 \(K\) 个模板循环互相关，得到 \(T\) 行 \(K\) 通道 \(B\) 列结构，在移位 \(s\) 处的值表示假设主音在 \(s\) 时该窗与模板 \(k\) 的匹配度。

网络分两支。已知主音分支为二维卷积网络，含 16、32、64 个滤波器的 3 个卷积块，在音高轴使用圆周填充，配合批量归一化与最大池化，末端全局平均池化接全连接分类头，输入为 20 行 60 列矩阵，同时作为探针以梯度加权类激活映射观察音高注意力。未知主音分支即 MaqamNet，主干为具 5 × 5 卷积核的圆周卷积层，后接带跳跃连接的残差块、批量归一化与 2 倍最大池化，再经自适应池化与全连接输出标签。圆周填充保证八度折叠轴无边界伪影，池化每次将时间与移位轴同时减半，块数过多会把空间结构压缩至 1 × 1 而破坏移位编码。

时间方向始终为前向比例时间，行序从乐曲开始经中间至结尾，不做反向采样，也不做分块流式自回归。检索与融合分工明确，检索是从档案取出 8 个麦卡姆与 28 个金斯模板的音分定义，融合是将模板与实测直方图逐窗逐移位做点积，形成可被网络微分的稠密张量。离散傅里叶幅度提供的主音不变性是解析性质，不参与梯度更新，响应张量的第一层可用理论模板初始化，也可用随机值学习，后续消融将证明架构而非初始化是精度主因。

### 已知主音上限、无主音下限与分层交叉验证流程

已知主音实验属于上限对照，需要真实标签才能求主音归一化，因而不可直接部署。随机森林直接作用于归一化直方图，二维卷积网络作用于音高时间矩阵，二者都不估计主音，而是假设主音已解耦，用以度量若主音问题解决后分类何等容易。未知主音实验才是可运行策略，原始未折叠音高上的二维卷积网络作为下限，原始互相关取最大值的模板匹配作为无学习对照，MaqamNet 全程不使用主音标注与调式标签求移位。

训练与评测采用分层 5 折交叉验证，复合分层键为调式与数据集来源，折划分在所有学习实验中保持一致。常规协议直接在训练折上调参与选型，严格协议额外从每训练折中留出 15% 作验证，仅以验证集做早停并在最优验证轮次单次评测测试折。绝对精度在严格协议下整体下降，但架构差距保持稳定，下降来源包括在评测折上选轮次的乐观偏差约 3.6 个百分点、训练量减少与失去开发期选型约 3.7 个百分点，以及小语料折间标准差约 4 个百分点，其中选型红利仅有利于 MaqamNet，因而严格对比偏向保守。

参数边界上，模板本身不含可训练权重，检索出的音分值只决定第一层卷积核的初始形状或响应张量的通道含义。随机初始化对照证明网络可从零学出有效音级滤波器，此时梯度贯穿圆周卷积、残差块与分类头。理论模板初始化时，第一层响应可直接读作模板 \(k\) 在移位 \(s\) 与时间 \(t\) 的匹配度，为后续可解释性提供语义锚点。原文未披露优化器、学习率、批大小与损失函数的完整取值，复现时只能依据公开的输入形状、基宽、块数与丢弃率重建结构，不补温度等缺失超参。

推理为整段前馈分类，一次读入全部 20 个比例窗的响应张量，无需前瞻窗口、缓存或多步采样，不存在流式块间的状态传递。已知主音路径在部署时因缺失标签而断裂，未知主音路径则完整可执行。原文未披露延迟、RTF（实时率）与显存占用，也未给出采样率与帧移，因而无法换算 1 秒音频对应的帧数与每秒 MACs，只能以窗数、仓数与通道数描述计算规模，部署选型需自行实测。

### 统一语料精度、子集难度与表征分离的可视证据

统一语料含 619 段录音，其中乌德独奏 104 段，开罗大会 94 段，古兰经诵读 421 段，覆盖 7 个音阶互异的麦卡姆家族，古兰经部分占 68%。所有学习实验采用分层 5 折交叉验证，复合键为调式与数据集，折划分一致。精度方向为越高越好，分母为录音条数，总体与子集分开报告，不做跨指标相减。人工听测缺失，全部为分类正确率，不涉及神经代理指标，因而不存在代理与听感背离问题，但也缺少主观验证。

#### 总体精度与子集难度

下表按主音信息量分组呈现统一语料精度，含已知主音上限、未知主音的模板响应模型与无归一化下限。总体列分母为 619，乌德列分母为 104，开罗列分母为 94，古兰经列分母为 421。比较只在同一列内进行，换列另起一句，避免跨量纲相减，带正负号的数值为多种子均值，其余为单次运行。

| Model | p All | Oud | Cairo | M478 |
| --- | --- | --- | --- | --- |
| Known tonic (upper bound, uses maqam label) |  |  |  |  |
| Random Forest (histogram) | 91.8 | 82.7 | 84.0 | 96.0 |
| 2D CNN (pitch-time) | 94.0 ± 1.5 | 93.3 | 86.2 | 96.0 |
| Maqam-informed ResNet (tonic-free) |  |  |  |  |
| Raw xcorr argmax (no ML) | 36.3 | 45.2 | 25.5 | 37.5 |
| MaqamNet (8 tpls) | 87.0 ± 0.7 | 61.3 | 70.2 | 97.1 |
| MaqamNet (36 tpls) | 89.0 | 71.2 | 70.2 | 97.6 |
| No tonic normalization (lower bound) |  |  |  |  |
| 2D CNN (unwrapped pitch) | 68.2 | 27.9 | 51.1 | 81.9 |

关键对照显示主音信息决定精度层级。已知主音时，随机森林总体 91.8%，其中乌德 82.7%，开罗 84.0%，古兰经 96.0%。二维卷积网络总体 94.0%，上下浮动 1.5 个百分点，其中乌德 93.3%，开罗 86.2%，古兰经 96.0%。未知主音时，原始互相关取最大值总体仅 36.3%，其中乌德 45.2%，开罗 25.5%，古兰经 37.5%，证明模板响应单独不足以分类。8 模板 MaqamNet 总体 87.0%，上下浮动 0.7 个百分点。36 模板时总体 89.0%，其中乌德 71.2%，开罗 70.2%，古兰经 97.6%。无归一化二维卷积网络总体 68.2%，其中乌德 27.9%，开罗 51.1%，古兰经 81.9%。按原文一步换算，36 模板模型填补了下限 68.2% 至上限 94.0% 之间 25.8 个百分点中的 20.8 个百分点，约占 81%，较大增益出现在更难的乌德与开罗子集，而非占主导的古兰经子集。

#### 表征分离度的可视证据

为理解主音对齐如何改变可分性，请对照四个降维子图阅读。横轴与纵轴均为降维第一与第二维，无物理单位，颜色表示 7 个麦卡姆家族，符号形状表示录音来源，叉号表示交叉验证误分类。左两幅为无对齐表示，右上为理论上限对齐，右下为训练后残差特征，每幅左上角标注轮廓系数与误分类数，重点比较簇的紧致度与跨子集混杂程度。

[![原论文 Figure 2：t-SNE projections of four representations of the same 619 recordings, colored by maqam.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfb204d14e42/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfb204d14e42/figure-2.png)

*论文图 2：同一批录音四种表示的二维投影对比，未对齐时混杂，理论对齐与训练后特征形成按调式着色的分离簇（原论文 Figure 2）。*

未归一化时两幅均呈未分离云状。子图 （a） 原始直方图轮廓系数为负 0.078，子图 （b） 傅里叶幅度轮廓系数为负 0.022，后者甚至把乌德录音聚在一起，提取的是录音个性而非调式特征。理论上限归一化后，子图 （c） 轮廓系数升至 0.303，出现按调式着色的分离簇。训练后残差特征在子图 （d） 达到轮廓系数 0.800，交叉验证精度 86.8%，对应 82 个错误，误分类叉号集中于乌德与开罗子集，与表格中两子集精度显著低于古兰经子集的结论一致，说明主音无关建模最难处正在于调音基准多变的独奏与历史录音。

#### 注意力模式的音乐学可读性

下一组热图对比已知主音与未知主音的注意力策略，请按列读 7 个麦卡姆，按行读各自机制。首行浅色为已知主音卷积网络的梯度加权类激活映射，横轴为比例时间，纵轴为音高窗。中间深色为无主音残差主干的同类映射，横轴为移位，纵轴为时间。末行彩色曲线为输入梯度显著性在移位轴上的平均投影，横轴为 0 至 1200 音分，纵轴为归一化显著性，虚线标示理论音级位置。

[![原论文 Figure 3：Interpretability across all 7 maqams.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfb204d14e42/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/cfb204d14e42/figure-3.png)

*论文图 3：七个麦卡姆三行注意力对照，首行关注判别音级，中行形成移位空间模式，末行显著性投影呈现单峰与多峰差异（原论文 Figure 3）。*

已知主音时模型关注判别性音级而非主音本身，主音在 0 音分处因各调式共有而权重低，萨巴在约 300 音分第三级激活，希贾兹在约 500 音分第四级最强，与上金斯主音及进行惯例吻合。未知主音时模型形成移位空间特异模式，萨巴注意力集中于约 400 音分窄带，希贾兹呈现三个模式，库尔德更依赖时间边界，各调式在末时间窗多见权重抬升，与收束于主音的惯例一致。末行投影印证上述发现，萨巴为单集中峰，希贾兹为多峰，拜亚特与拉斯特注意力宽散，反映音程签名与演奏惯例的混合，而非显式主音检测。

### 模板初始化、通道数量与网络宽度的增益分解

消融问题是理论模板本身还是架构带来精度。比较在相等通道数下以档案模板初始化与随机初始化的差异，通道数、模板集合大小与基宽共同变化时只报联合差异，不把同一增量重复归因。带正负号行为多种子均值，不猜正负号含义之外的分布，多因素同变时不拆分单因素贡献，单次运行行不报误差区间。

下表展示第一层初始化与容量对照，首列为第一层来源，次列为通道数，第三列为总体精度，末列为乌德子集精度。总体分母仍为 619，乌德分母为 104。前两行为 8 通道配对，分别在 5 个随机种子上平均，后续单次运行行不做种子平均，最末行为基宽 64 的配置，其提交值对应有利种子，种子均值为 87.7%，上下浮动 1.2 个百分点。

| p First layer | Ch. | Acc. | Oud |
| --- | --- | --- | --- |
| DiArMaqAr maqam templates | 8 | 87.0 ± 0.7 | 61.3 ± 2.6 |
| Random init (learned) | 8 | 86.3 ± 0.6 | 64.0 ± 2.2 |
| Random init (learned) | 16 | 86.4 | 59.6 |
| Random init (learned) | 32 | 87.6 | 64.4 |
| DiArMaqAr jins templates | 28 | 87.2 | 62.5 |
| DiArMaqAr maqam + jins | 36 | 88.0 | 59.6 |
| Maqam + jins (ch64) | 36 | 89.0 | 71.2 |

同通道对照显示架构主导。档案麦卡姆模板 8 通道总体 87.0%，上下浮动 0.7 个百分点，乌德 61.3%，上下浮动 2.6 个百分点。随机初始化 8 通道总体 86.3%，上下浮动 0.6 个百分点，乌德 64.0%，上下浮动 2.2 个百分点，两分布重叠，无持续精度优势。扩至 16 通道随机初始化总体 86.4%，乌德 59.6%。32 通道时总体 87.6%，乌德 64.4%。28 金斯模板时总体 87.2%，乌德 62.5%。36 混合模板时总体 88.0%，乌德 59.6%。基宽 64 时总体 89.0%，乌德 71.2%。宽度从 32 增至 64 改善了困难的乌德子集，而 4 个残差块会经 2 倍池化把 20 × 30 输入压缩至 1 × 1，破坏编码主音移位的空间结构，因而宽而浅优于窄而深。

代价与未胜出项同样明确。模板的主要价值不在精度而在可读性，第一层响应可直接读作模板 \(k\) 在移位 \(s\) 与时间 \(t\) 的匹配度。随机滤波器在相等容量下可比，说明有效音级滤波器可学得。未评测范围包括跨律制集成、音色线索与金斯级标注验证，最大参数量达 716,000 个，验证协议下训练与测试差距约 17%，小语料上方差仍大，绝对精度携带数个百分点的误差棒，只有架构差距稳定。

### 音阶互异前提、单一律制与小语料泛化的边界

结论成立的前提是 7 个家族音阶互异，此时音高分布足以区分。若出现同音阶仅进行不同的麦卡姆对，窗口化直方图只保留金斯级骨架，不显式建模细粒度旋律路径，需要循环或注意力类的序列时序建模，本文方法不覆盖该情形，时序信息仅体现为不同比例窗强调不同音级。

律制单一是第二边界。全文搜索限定为 1904 年龙泽瓦尔律制，档案虽可容纳多种历史律制，但跨律制敏感性与多律制集成尚未评测。地域传统导致的音准差异、独奏调音基准多变与历史录音质量问题，在乌德与开罗子集中已显现为更低精度，未来需以更大更多样语料与均衡采样缓解，平均权重不明时不猜总数，分区未去重不推总数。

表示层面牺牲了音色线索，纯音高路径无法利用演奏法与音色差异。金斯级专家标注在现有语料中缺失，注意力发现无法做直接验证，只能以理论音级位置对照解读。傅里叶幅度路径仅作可视化，未参与训练，末时间窗权重抬升与收束惯例的关联属于事后解释，不作为因果证据。

工程选型上，可运行策略为无主音的 MaqamNet，已知主音上限因需标签求归一化而不可部署，原始互相关取最大值精度过低不具实用性。原文给出代码库与档案地址及复现表格与图像的操作说明，未披露处理器型号、训练耗时、优化器细节、延迟与实时率，复现时应以公开的窗数、仓数、通道数与基宽重建结构，以分层折划分核对精度区间，并对照基线试听差异，不编造听感。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音高范围 60 Hz 至 800 Hz，对数频率直方图按 5 音分分辨率设 240 仓，已知主音矩阵为 20 时间窗按 60 音高仓每仓 20 音分，无主音张量为 20 时间窗按 30 移位仓每仓 40 音分，通道数 36，采样率与帧移原文未披露
- **训练与评测数据**：统一语料 619 段录音，含乌德独奏 104 段，开罗大会 94 段，古兰经诵读 421 段，覆盖 7 个麦卡姆家族，分层 5 折交叉验证按调式与数据集分层，折划分一致，严格协议另留每训练折 15% 作验证
- **算力与训练耗时**：原文未披露训练所用处理器型号数量与训练步数耗时
- **核心超参数与配置**：主干卷积核 5 × 5，基宽 64，残差块 2 个，丢弃率 0.4，输入为批次按 36 通道按 20 时间窗按 30 移位仓，音高轴用圆周填充，优化器学习率批大小与损失函数原文未披露
- **推理速度与部署开销**：原文未披露延迟实时率与显存占用，推理为整段前馈分类，无自回归采样步数
- **开源产物与协议状态**：原文给出模型代码库与数字档案地址及复现表格图像的操作说明，未提供可直接运行的权重与演示试听地址，公开状态以原文描述为准
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：36 模板 MaqamNet 无主音达 89.0%，较无归一化基线 68.2% 提升 20.8 个百分点，困难 Oud 从 27.9% 升至 71.2%、Cairo 从 51.1% 升至 70.2%。

- 核心优势：8 通道理论模板初始化 87.0±0.7% 与随机初始化 86.3±0.6% 分布重叠，直接消融证实架构而非初始化驱动性能，模板主要提供可解释性。

- 主要短板：提交最优 89.0% 仍低于已知主音 Oracle 约 94%，且多种子均值仅 87.7±1.2，折间标准差约 4 个百分点，绝对值误差条较大。

- 主要短板：结论仅限 7 个音阶互异家族与单一 Ronzevalle1904 调律系统，未覆盖同音阶仅靠 sayr 区分所需的循环或注意力时序建模与跨调律集成。

- 主要短板：分类损失函数与优化器等训练配置原文未说明，最高 716K 参数在验证协议下训练测试差距约 17%，训练设备与时长亦未披露。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
