---
title: "What Makes a Good Layer? Assessing the Layer-Wise Intrinsic Properties of Music Foundation Models"
date: 2026-12-14
draft: false
description: "本文冻结 12 个音乐基础模型逐层提取表示，用免标注几何与变换指标关联 15 个下游任务的层表现，发现内禀维度与曲率能指示非音调任务的好层而音调任务需用移调等变指标，前三候选选层即可逼近最优单层并在小数据下胜过可训练融合。"
tags: ["评测协议", "表示探测", "音乐分析"]
categories: ["ismir-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "好层在哪里：音乐基础模型逐层内禀几何与选层代价"
paper_digest_original_title: "What Makes a Good Layer? Assessing the Layer-Wise Intrinsic Properties of Music Foundation Models"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-270"
paper_digest_workbench_source_sha256: "feccb1f15f9e91fb73418d2e76b998e557965c39c79caab561fbb714848ed15f"
paper_digest_workbench_record_url: "https://ismir2026program.ismir.net/poster_270.html"
paper_digest_workbench_pdf_url: "https://drive.usercontent.google.com/download?id=1uXWQ_cTwBt6YWs9HlkxPO8Si47vJ5woo&export=download"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐分析"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文冻结 12 个音乐基础模型逐层提取表示，用免标注几何与变换指标关联 15 个下游任务的层表现，发现内禀维度与曲率能指示非音调任务的好层而音调任务需用移调等变指标，前三候选选层即可逼近最优单层并在小数据下胜过可训练融合。"
paper_digest_reader_sections: [{"heading":"冻结提取时为何选层成为瓶颈","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"12 个模型、五族任务与冻结探针流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"几何谱、增强响应与移调等变三类内禀指标","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"层内相关、跨模型比较与深度峰值位置","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"前三候选选层、平均拼接与可训练融合的代价","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"相关性边界、未验证条件与复现前提","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Angelos-Nikolaos Kanatas"},{"affiliations":["Deezer Research, Paris, France","Nantes Université, École Centrale Nantes, CNRS, LS2N, UMR 6004, F-44000 Nantes, France"],"name":"Yuexuan Kong"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Pablo Alonso-Jiménez"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Xavier Serra"},{"affiliations":["Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain"],"name":"Dmitry Bogdanov"}]
paper_digest_abstract_sha256: "3bc0376a57638bab466d0acdff31f2a4b521f3e48342c8a8b0a9d540de5dd9e2"
paper_digest_sidecars: {"citation.bib":{"sha256":"7477e928d9a8e8a53c9092bef5e636939fa868ccf694b2acfd6238ce4c2a183f","url":"/audio-research-portal/client/papers/2026-12-14/conference-a0066eeea54017c22870d816/citation.bib"},"citation.json":{"sha256":"1125be1130b7b462e2399418f76582cec2f8017ecce452d6ebb8eaccccf6b0fb","url":"/audio-research-portal/client/papers/2026-12-14/conference-a0066eeea54017c22870d816/citation.json"},"citation.ris":{"sha256":"93b143170b8c6c7295cc770b004236cda71797c87313dc6fd784de203448ec71","url":"/audio-research-portal/client/papers/2026-12-14/conference-a0066eeea54017c22870d816/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"71a6e139570f46b5d5a829a03395935506b43bef456aa835a1593562de78accc","url":"/audio-research-portal/client/papers/2026-12-14/conference-a0066eeea54017c22870d816/rethink-context.json"}}
paper_digest_paper_id: "conference:ismir:2026:conference-paper-id:ismir2026-270"
paper_digest_source_kind: conference
paper_digest_conference_id: "ismir-2026"
paper_digest_conference_name: "ismir-2026"
paper_digest_conference_record_url: "https://ismir2026program.ismir.net/poster_270.html"
paper_digest_conference_pdf_url: "https://drive.usercontent.google.com/download?id=1uXWQ_cTwBt6YWs9HlkxPO8Si47vJ5woo&export=download"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4c66d64e216a75fab4c46e4ff3b69e1d5879a41ef9f8edbd5ae0d20d61556a34"
paper_digest_api_reader_plan_sha256: "b1ec09657bd73ce9c0debb5f644c6af3531c58eb099b7b9bc0cc735c4f22bb7f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "835c4b425a1f97044794f56610ae71f10a7af6f390b8e1b48d4aa64829874df9"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1cbefdf7c20fb63efe711e97d0b2972623977a019cd53428517f0a2468a04019"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "c9fba7176b7c817d80f9329127036710f51c0daec91a1b46c1a731f16f5b7843"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.representation-probing","label":"表示探测"},{"facet":"task","id":"task.music-understanding","label":"音乐分析"}]
paper_digest_primary_method: "表示探测"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 好层在哪里：音乐基础模型逐层内禀几何与选层代价

> 英文题目：*What Makes a Good Layer? Assessing the Layer-Wise Intrinsic Properties of Music Foundation Models*

> 会议身份：`conference:ismir:2026:conference-paper-id:ismir2026-270`
> Track：ISMIR 2026
> 会议来源：[官方记录](https://ismir2026program.ismir.net/poster_270.html) · [官方 PDF](https://drive.usercontent.google.com/download?id=1uXWQ_cTwBt6YWs9HlkxPO8Si47vJ5woo&export=download)

*来源为官方会议 PDF；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.3/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.5/10 | 工程/实践 5.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Angelos-Nikolaos Kanatas：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Yuexuan Kong：Deezer Research, Paris, France；Nantes Université, École Centrale Nantes, CNRS, LS2N, UMR 6004, F-44000 Nantes, France
- Pablo Alonso-Jiménez：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Xavier Serra：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain
- Dmitry Bogdanov：Music Technology Group, Universitat Pompeu Fabra, Barcelona, Spain

## 📌 核心摘要

**问题与瓶颈：** 音乐基础模型常被冻结为音频特征提取器，从哪一深度抽取表示再训练轻量探针仍靠启发式，常用固定末层、中层或全层可训练融合。探针分数只说明任务信息能否被解码，不刻画流形随深度的组织与变换响应，且受读出设计、艺术家重叠混杂与感知标注一致性上限影响。因此论文把好层操作定义为在固定探针与评测协议下迁移效用高的层，而非通用质量，目标是找到无标签逐层质量信号以替代穷举扫描。

**核心思路与方法架构：** 与穷举逐层扫描或可训练全层融合相比，增量在于骨干冻结与浅层探针不变，把选层改为按无标签内在属性排序，只训练少量候选探针或只融合排序靠前的层。冻结模型第 l 层输出帧序列，编码器模型对时间做平均池化得到单向量，自回归解码器在因果注意力下取末词元隐状态代表全序列，跨 10 000 个 MTG-Jamendo 15 秒片段堆叠为表示矩阵用于序列级几何量，保留完整序列用于帧级曲率。几何侧计算内在维度、有效秩、各向异性与时间曲率，变换侧在受控增强下计算判别秩与不变性，再为调性单独训练线性头测移调等变性，骨干始终冻结，只有探针头更新，均为离线整段抽取。

**关键实验与核心代价：** 在 12 个模型与 15 个下游任务的逐层 Spearman 相关中，内在维度为最一致的非调性代理，总体平均 ρ¯ = 0.76。曲率与节拍跟踪呈负相关，掩码模型节拍与下拍分别 ρ¯ = -0.69 与 ρ¯ = -0.76，自回归模型分别 ρ¯ = -0.68 与 ρ¯ = -0.67，且在每个模型内为负，负号表示轨迹越直性能越高；消融上判别秩与内在维度逐元相乘得到最强语义代理 ρ¯ = 0.78，而有效秩较弱且依赖范式、各向异性符号不一致。调性侧只有音高移调等变性保持一致正相关，总体 ρ¯ = 0.80，音高分类 ρ¯ = 0.87，调式估计 ρ¯ = 0.83，和弦根音与三和弦分别 ρ¯ = 0.59 与 ρ¯ = 0.63。作为冻结诊断式评测，本文不更新骨干，全部代价仅为一次性离线抽取表示后计算无标签几何量，并为每个候选层训练一个 512 单元单隐层 MLP 探针，选定中间层后深层可在推理时剪枝。按最佳代理取前 3 层平均距 Oracle / 理论上限差距为 0.4 pp 并在 58% 的模型任务对上达到最优单层，代理引导平均融合进一步降至 0.3 pp 并在 41% 上超过最优单层；低资源下训练样本少于 1 000 个片段时全部可训练融合基线平均差距至少 5.6 pp，GTZAN 流派 442 个训练片段上平均落后最优单层至少 10 pp，而代理法约用 4–16 倍更少的探针评估。

**适用边界与深读导览：** 结论成立依赖同一模型内逐层排序与固定探针协议，不支持跨异构架构直接比原始度量值，有效秩与隐维度跨全部模型 ρc = 0.82，但与最优层下游质量 ρc = 0.02。PTE 自身仍需在 10 000 个片段上以 11 种非零移调训练线性头，并非完全免训练。未覆盖对几何量做预训练正则能否因果提升迁移，以及目标、数据、架构与规模解耦的受控预训练。深读可围绕为何静态几何与增强不变性在调性上集体失效而五度圈相位结构仍有效，以及多标签标注偏好融合而流派与情绪偏好单层、节拍与和弦线索更分散这一任务分化展开，项目页提供扩展逐层结果可对照核查。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 冻结提取时为何选层成为瓶颈

音乐基础模型常被当作冻结音频特征提取器，固定取最终层或人工指定中间层，再为每个下游任务训练轻量探针。这种做法把比较控制在同一读取头下，却把哪一层更好留给经验。不同深度可能编码不同抽象，跨掩码、自回归与对比 3 种预训练时差异更大，单凭最终层难以兼顾流派、情绪、节拍与音调任务。

原文把好层的定义收窄为任务相关的迁移效用，即在固定探针与固定评测协议下取得高下游分数的层，而非通用的表示质量。这种界定直接回应探针解读的局限，高分可能来自探针容量与解码努力，也可能受读取头设计、艺人重叠与标注一致性上限影响。因此下游分数只说明任务信息能否被解出，没有刻画隐空间本身如何随深度组织。

内禀指标的动机正在于补上这一缺口，它们只用隐表示计算，不看下游标签。视觉与语音中的有效秩、线性判别秩、内禀维度、各向异性与曲率已被用于刻画深度上的压缩与抽象阶段，音乐中早期工作也发现中间层平均表现更好，掩码编码器呈现声学到语义的深度趋势，自回归模型中音高与和弦根音随深度更易恢复。但这些证据多依赖任务探针或干预，缺少跨层与跨范式的几何对照。

本文要回答的是几何与变换行为如何随深度演化，以及这些免标注性质能否作为层质量的替代信号。作者分析 12 个模型、15 个任务，把表示分为音调、节奏、音色、语义与相似性五族，逐层计算内禀维度、有效秩、各向异性、时间曲率、增强条件下的判别与不变性，以及新提出的移调等变度量，再与逐层下游表现做层内相关，并检验免标注选层与融合能否替代穷举扫描与可训练加权。

### 12 个模型、五族任务与冻结探针流程

掩码族含两个 MERT 变体、MusicFM、MuQ 与 OMAR-RQ，差异主要在掩码预测目标的构造方式，分别涉及 EnCodec 声学教师与常数 Q 变换音乐教师、对数梅尔谱随机投影量化、梅尔残差矢量量化词元及其迭代重训分词器，以及多特征掩码词元预测。自回归组跨两个解码器设计，含 MusicGen-S、M、L 与 YuE-0.5B、7B，提取时不加外部条件，只馈入音频词元序列。对比组都用 InfoNCE，但跨模态与模态内正样本不同，CLAP 对齐音频与自然语言描述，Myna 把同一音轨的掩码视图当作正样本。

贯穿全文的输入样本可取 MTG-Jamendo 中随机抽取的一个 15 秒片段，全集为 10,000 个片段且每首只取一段。原文未披露采样率与分帧步长，故无法换算为 1 秒对应的具体帧数。对编码器模型，每层输出按时间平均池化为一个向量，对自回归解码器取末 token 隐状态，因果注意力下它能看到完整输入序列。把全部片段堆叠即得表示矩阵 \(Z^{(l)}\)，其行数为片段数 \(N\)，列数为隐维度 \(H\)，类型为连续浮点嵌入，输出去向是各类内禀指标与下游探针的输入。

下游评测固定冻结主干，每层的表示只训练任务相关的浅层多层感知机，隐层为一个 512 单元层，遵循 MARBLE 受限赛道设置。音调族含 GiantSteps-Key 调式估计、NSynth 音高分类与 1,217 首和弦语料的根音与三和弦识别，节奏族为 GTZAN 节奏标注上的拍点与下拍跟踪，在 70 ms 容差下用 mir_eval 的 F 值评分。音色为 NSynth 乐器族分类，语义含 GTZAN 流派、MagnaTagATune 与四个 MTG-Jamendo 子集的多标签标注、EmoMusic 唤醒度与效价回归、Harmonix Set 结构功能识别，相似性在 Dim-Sim 三元组上直接算池化表示距离的一致率而不训练探针。

公平性前提在于同一模型同一任务下各层共享探针结构与划分，层间差异来自表示本身。标注指标方向不同，准确率、平均精度、ROC 曲线下面积、决定系数与 F 值越大越好，InfoNCE 损失越小表示不变性越强，差距以与最优单层的百分点差距报告。原文强调跨语料时指标绝对值会随语料特性漂移，但相对层模式保持稳定，子采样检查显示 10,000 个片段下深度曲线已趋于收敛。

### 几何谱、增强响应与移调等变三类内禀指标

几何与谱视角刻画流形本身的形状。内禀维度估计流形所需的最少变量数，采用 TwoNN 估计器，建模第二近邻与第一近邻距离比值在局部均匀假设下的分布，作者称与高阶近邻比的 GRIDE 与基于持续同调的 PHD 定性一致。有效秩对表示矩阵奇异值归一化后的香农熵取指数，谱越集中数值越低，谱越均匀数值越高。各向异性度量总方差集中在主奇异方向的比例，越高越接近塌缩到低维子空间。

带读者按原文算一步时间曲率。对同一片段与同一层，先取相邻帧位移向量 \(v^{(l)}_{t}\)，它等于后一帧隐状态减前一帧隐状态，类型为与隐维度同维的差向量。再把相邻两个位移各自归一化为单位向量并求点积，经反余弦得到夹角，取值范围在 \(0\) 至 \(\pi\) 之间。最后对同一片段内所有相邻位移对与全部片段取期望，记为 \(C^{(l)}\)。夹角平均越小轨迹越直，输出去向是按层排序，曲率最小的层被视为节奏与语义任务的候选好层。

增强条件视角考察表示对可控扰动的响应。作者对每段施加正负 4 半音移调、0.85 至 1.15 倍变速、高斯噪声、增益变化、时间平移与低通滤波，但在音调族中排除移调，在节奏族中排除变速，以免改变任务定义属性。LiDAR 把每个原始片段视作替代类、其 10 个增强视图视作类内样本，构造类间与类内散布矩阵并算线性判别矩阵的 whitened 有效秩，越高表示在压制增强不稳定方向后仍能区分不同片段。InfoNCE 把同一片段的两个增强视图当正样本对、其余片段当负样本，损失越低表示对所选增强越不变。

音调移调等变是为补足通用几何的盲区而设。每层序列级嵌入经线性探针映射为 12 维调号分布，经五度圈上角频率 \(\omega = 7\) 的离散傅里叶变换投影到圆上。同一探针分别作用于原片段与移调 \(k\) 个半音的版本，等变探针的交叉功率谱相位应等于 \(-2\pi\omega k/12\)。探针在 10,000 个片段上按 70、15、15 划分训练，用 11 个非零移调监督，层得分记为 \(1\) 减一半弦距离，取值在 \(0\) 至 \(1\) 之间，越高表示十二平均律移调结构越易从冻结表示解出。这一分数直接用于音调族的免标注排序。

### 层内相关、跨模型比较与深度峰值位置

评测沿用固定探针下的逐层下游曲线作为任务转移效用的度量，先为每个模型建立内禀指标随深度的变化曲线，再在模型内计算两条曲线的斯皮尔曼相关 \(\rho\)，最后按掩码、自回归与对比范式分别平均为 \(\bar{\rho}\)。比较只在同一范式、同一任务族内进行，符号方向与强度分开判断。原文还用深度控制下的偏相关与跨模型相关标记不稳定项，以区分指标本身的判别力与深度带来的单调趋势。

#### 几何刻画与增强响应的分工

计算用 MTG-Jamendo 中随机抽取的 10000 个 15 秒片段，每个音轨取一段，编码器模型按时间平均池化，自回归解码器取末尾词元隐状态，再按片段堆叠为表示矩阵。几何侧刻画静态流形形状，内禀维度用 TwoNN 估计器对最近邻距离比值 \(\mu_{i}\) 建模，反映描述流形所需的最少变量数，有效秩对奇异值分布求香农熵后取指数，各向异性度量主奇异方向占总方差的比例，时间曲率对帧级位移向量夹角求平均。

增强侧考察受控扰动下的响应，LiDAR 把每个原始片段视为替代类并以 10 个增强视图构成类内样本，计算类间与类内散布矩阵并求判别矩阵的有效秩，InfoNCE 把同一片段的两个增强视图组成正对并与批内其他片段对比。计算增强视图时按任务族排除改变任务定义属性的变换，音调任务排除移调，节奏任务排除时间拉伸，其余变换包括正负 4 个半音移调、0.85 至 1.15 倍时间拉伸、高斯噪声、增益变化、时间平移与低通滤波。

音调侧由移调等变度量补足，PTE 在每一层训练线性探针 \(h_{\phi}\)，把序列级嵌入映射为 12 维调性轮廓并经五度圈傅里叶变换投影，同一探针分别作用于原始片段 \(x\) 与半音移调 \(T_{k}(x)\)，等变探针的交叉功率相位应为 \(-2\pi\omega k/12\)。训练用 10000 个片段并按 70/15/15 划分，以 11 个非零移调为目标优化，优化器用 Adam，学习率为 \(10^{-3}\)，最多训练 200 轮并早停，层得分由归一化交叉功率与目标的弦距离换算为 0 至 1 之间的数值。

下面左侧热图汇总三范式下 7 种度量与任务族的平均层内相关，行表示指标，列表示任务族，颜色由蓝到红编码负相关到正相关，右侧热图汇总掩码模型中按指标取最大或最小选层的平均差距，颜色由绿到橙编码差距由小到大，数值单位为百分点，越小表示越接近每个模型与任务最优单层的理论上限。阅读时先看符号是否跨任务一致，再看十字标记的不稳定项。

[![原论文 Figure 1：(a) Mean within-model Spearman ρ between intrinsic-metric and downstream-performance layer…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/1507986fc74a/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/1507986fc74a/figure-1.png)

*论文图 1：三类预训练下内禀指标与任务层表现的平均相关热图，以及掩码模型中按指标选前三层的平均差距热图（原论文 Figure 1）。*

子图（a）中内禀维度在非音调列多为正相关，自回归组语义列为 0.85，节奏列为 0.79，掩码组语义列为 0.72，节奏列为 0.71，而音调列在掩码组为 −0.03，在自回归组为 0.48，呈现任务依赖。曲率在掩码组节奏列为 −0.73，语义列为 −0.71，在自回归组节奏列为 −0.68，音色列为 −0.74，均为较强负相关，表示时间轨迹越直的层下游表现越好。对比组没有节奏列，其曲率在音色列为 0.03，语义列为 0.05，相似性列为 0.29，与前两组的负相关形成对照。

子图（a）中 PTE 在自回归组音调列为 0.93，与对比组内禀维度在音色列的 0.93 并列为面板最高值，而标准几何指标在音调列多为弱或符号不一致。子图（b）只针对掩码模型，相似性列最终层差距为 6.9 个百分点，音调列最终层为 4.1 个百分点，而按最大内禀维度选层在相似性列仅为 0.3 个百分点，按最大 PTE 选层在音调列仅为 0.2 个百分点。按最小曲率选层在节奏列为 0.1 个百分点，按最大 LiDAR 与内禀维度乘积选层在语义列为 0.2 个百分点。

#### 自回归深度带与任务峰值的重合

下图展示自回归模型归一化深度上的曲线重合，横轴为归一化深度百分比，纵轴为归一化指标，图例区分虚线 YuE-7B 与实线 MusicGen-L，以及蓝色内禀维度、橙色流派准确率、黄色情感决定系数与绿色节拍 F 值。阅读时关注两处浅蓝阴影带标出的语义与节奏表现最高的中间深度区间，观察蓝色曲线峰值是否落入带内，以及带外两端是否回落。

[![原论文 Figure 2：In autoregressive models, intrinsic dimension peaks within the shaded intermediate-depth band…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/1507986fc74a/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/ismir-2026/1507986fc74a/figure-2.png)

*论文图 2：自回归模型归一化深度上内禀维度与流派、情感、节拍任务表现曲线的中间层峰值重合关系（原论文 Figure 2）。*

图中蓝色内禀维度实线在约 70% 深度附近升至 1.0，虚线在约 35% 至 50% 区间升至高原，两者峰值位置不同但各自落入左右阴影带。橙色流派、黄色情感与绿色节拍曲线同样在带内达到高原，带外两端明显回落，末端在 100% 深度处多降至 0.5 左右。原文指出掩码编码器中音调最早约 30%，语义居中约 53%，节奏较晚约 64%，自回归非音调任务聚拢于随规模收紧的中间带，音调任务向更深层偏移。

#### 跨模型比较的口径与音调例外

对比编码器非音调峰靠近末层而音调峰偏早，但这些只是粗糙族级排序，不能定位具体模型与任务的最优层。跨模型比较时原始指标值不可直接比大小，有效秩与隐维度跨模型相关达 \(\rho_{c} = 0.82\)，却与最优层下游质量几乎无关，跨全部模型仅为 0.02，在掩码族内与序列级表现为 0.70，到自回归族反转为 −0.47。各向异性符号不一致，更宜视为结构依赖的属性而非通用质量信号。

唯有 PTE 在模型内与跨模型同时保持音调信号，跨模型在音高为 1.00，调式为 0.75，和弦为 0.80，印证标准几何刻画静态形状或增强不变性，却不直接检验移调等变结构是否可解。需要逐组核对例外，对比组内禀维度在音调列的 0.35、掩码组有效秩在节奏列的 0.43、自回归组 InfoNCE 在音调列的 −0.30 均带有十字标记，说明这些关联在深度控制下减弱或反转，避免把深度本身的单调变化误读为指标能力。

### 前三候选选层、平均拼接与可训练融合的代价

免标注选层分两步，先按任务族回顾性选用最对齐的指标排序，再只训练前 \(k\) 个候选层的探针，其中 \(k\) 取 1 或 3。融合则把前三层用固定算子平均或拼接后再训练单个探针。比较对象含不可训练的全层平均与拼接，以及可训练的加权和、分层一维卷积与跨注意力融合，差距统一以到每个模型与任务最优单层的平均百分点差距报告，越小越好，另报达到或超过最优单层的模型任务对占比。

只评估排序第一的层时平均差距为 1.0 个百分点，已在平均意义上胜过全部可训练融合基线。扩展到前三候选时平均差距降至 0.4 个百分点，58% 的模型任务对达到或超过最优单层，实践中 3 次探针训练即可逼近最优，用约 4 至 16 倍更少的监督评估替代穷举扫描，且因选中层多为中间层可在推理时裁剪更深层。固定深度启发式中，中间层在掩码扁平任务上尚可，但在自回归窄带任务上不可靠，最终层在两族中 consistently 较弱，对比编码器中选层多偏向末层而音调任务靠 PTE 选到更早最优。

融合层面平均前三代理层表现最好，平均差距为 0.3 个百分点，41% 的情况下超过最优单层，最高提升达 2 个百分点，统计检验对可训练基线显著。自回归主干上优势最大，代理平均距最优在 0.1 个百分点内且最高提升 1.5 个百分点，而每个可训练融合基线差距至少 2.8 个百分点。无探针的相似性任务上前三平均比较全层平均高 4.8 个百分点，说明限制在代理识别层比无差别聚合全部层更有效。

代价集中在小数据与分布型任务。训练片段少于 1,000 的任务上每个可训练基线平均差距至少 5.6 个百分点，在仅 442 个训练片段的 GTZAN 流派上每个可训练融合平均比最优低至少 10 个百分点，表明融合权重在监督有限时难以可靠估计。语义族内多标签标注更偏好代理平均且常超最优单层，流派、情感与相似性更偏好单层选择。拍点跟踪与和弦识别是仅有的可训练多层融合稳定超最优单层的任务，分层卷积平均提升 2.7 至 4.4 个百分点，跨注意力融合提升 1.7 至 3.3 个百分点，个别模型提升约 10 个百分点，提示这两类线索在深度上更分散。宏平均在此指先按标签算平均精度再跨标签平均，与按样本合并先把样本池化再算总指标不同，前者更能反映长尾标签的贡献。

### 相关性边界、未验证条件与复现前提

结论是分任务与分范式的，没有单一性质能作为跨音乐信息检索任务的通用层质量替代。内禀维度是覆盖流派分类、情绪识别、自动标注与节拍跟踪的最稳非音调指示，模型内层轮廓与下游表现的平均相关为 0.76，且在掩码、自回归与对比范式的非音调任务族中符号一致。曲率与下游表现为负相关，时域轨迹更直的层往往迁移更好，掩码节拍与下拍跟踪平均为 -0.69 与 -0.76，自回归平均为 -0.68 与 -0.67 且在每个模型中均为负。掩码中曲率更贴节奏而内禀维度在语义上更稳，语义上两者逐元乘积最强，平均达 0.78。

所有标准几何与增强条件指标在调式估计、和弦识别与音高分类上弱且符号不一致，新提出的移调等变度量是唯一持续为正的音调指示，模型内整体平均为 0.80，音高为 0.87，调式为 0.83，和弦根音与三和弦为 0.59 与 0.63，跨模型仍为 1.00、0.75 与 0.80。该度量补足静态几何遗漏的十二平均律移调结构，同一映射分别处理原片段与 \(k\) 半音移调版本，经五度圈投影后比较交叉功率相位与目标 \(-2 \pi \omega k / 12\) 的偏离。一步运算是将序列嵌入映射为 12 维调式轮廓并用 \(\omega = 7\) 作投影，以均方根弦距离 \(d\) 报告为 \(PTE = 1 - 1 / 2 d\)，分值越高表示可解码的等变结构越完整。

分析本质是相关的而非因果的，指标识别的是与更强迁移相伴的表示属性，没有证明直接正则化这些属性就能提升下游表现。目标、监督、数据、结构与规模在现有模型间共同变化，无法分离各自对深度模式的贡献，需受控预训练实验才能拆解。几何指标对输入分布敏感，跨异构结构比较原始值易误导，有效秩与隐维度相关达 0.82 却与最优层质量几乎无关，掩码内跟踪序列级表现达 0.70 而自回归反转为 -0.47，使用时须限定在模型内排序。

在实用上，无标注排序可将穷举扫描缩至少数候选层，仅评估排序首位平均距 Oracle / 理论上限 1.0 个百分点，前 3 位缩至 0.4 个百分点并在 58% 模型任务对上持平或超越，前 3 位平均融合进一步缩至 0.3 个百分点并在 41% 上超越，最高提升达 2 个百分点。自回归上代理平均融合保持在 0.1 个百分点内而可训练融合差距至少为 2.8 个百分点，训练片段少于 1,000 时可训练融合差距至少为 5.6 个百分点。只有节拍跟踪与和弦识别上分层卷积与注意力融合稳定超越最优单层，平均分别提升 2.7 个百分点至 4.4 个百分点与 1.7 个百分点至 3.3 个百分点，提示这两类线索在深度上分布更散。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数，内禀指标用 MTG-Jamendo 中 10,000 个 15 秒片段计算，帧级曲率保留完整序列，序列级指标经平均池化或末 token 聚合得到。
- **训练与评测数据**：内禀指标计算用 MTG-Jamendo 约 55,000 首中随机抽取的 10,000 个 15 秒片段，每首取一段，PTE 探针按 70、15、15 划分，下游覆盖 GiantSteps-Key、NSynth、1,217 首和弦语料、GTZAN 节奏与流派、MagnaTagATune、MTG-Jamendo 子集、EmoMusic、Harmonix Set 与 Dim-Sim。
- **算力与训练耗时**：原文未披露 GPU、CPU 型号数量与训练步数耗时，本研究无基础模型训练阶段，仅做冻结表示提取与浅层探针训练，硬件与单条时延原文未披露。
- **核心超参数与配置**：下游探针为冻结表示接单隐层 512 单元多层感知机，PTE 线性探针用 Adam 学习率 10−3 最多 200 轮并早停，LiDAR 每段用 10 个增强视图，增强含移调正负 4 半音与变速 0.85 至 1.15 倍等，音调与节奏族分别排除改变任务定义属性的增强。
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐与显存，报告的代价为监督探针评估次数，前三候选约比穷举逐层扫描少 4 至 16 倍，且选中层多为中间层时可裁剪更深层。
- **开源产物与协议状态**：原文给出项目页面链接，所给材料未见代码与权重可直接运行的说明，本轮未收到可用资源验证记录，故按原文未披露可运行状态处理。
- **附录与补充材料要点**：所给材料未见附录，扩展的逐模型与逐任务层结果据原文称见项目页面，本轮未予验证。

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：内在维度非调性总体 ρ¯=0.76 最一致，曲率节奏掩码 -0.69/-0.76、自回归 -0.68/-0.67 且每模型内为负，轨迹越直性能越高。

- 核心优势：Top-3 代理距 Oracle 仅 0.4pp 且 58% 达最优，代理平均 0.3pp 且 41% 超最优，优于加权和 1.8pp 等全部可训练融合并经 FDR 校正 Wilcoxon 检验 p<0.001。

- 核心优势：PTE 调性总体 ρ¯=0.80、音高 0.87、调式 0.83，跨模型仍保持音高 1.00、调式 0.75、和弦 0.80，为唯一内外一致的调性信号。

- 主要短板：节拍跟踪与和弦线索分散，HConv 平均提升 2.7-4.4pp、注意力融合提升 1.7-3.3pp 为仅有持续超最优单层的可训练融合，代理在此子集未胜出。

- 主要短板：分析为相关性不能证明操纵属性可提升性能，目标数据架构规模交织需受控预训练，跨模型原始值比较需谨慎且绝对幅度随语料漂移。

- 主要短板：声称项目页提供代码与扩展逐层结果但未发现可验证官方 HTTPS 资源 URL，许可证与文档完整度未说明，未贡献新权重与新数据集。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 ismir-2026 论文汇总](/audio-research-portal/posts/conference-ismir-2026/)
