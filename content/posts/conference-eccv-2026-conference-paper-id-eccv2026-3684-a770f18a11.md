---
title: "InfiniteDance: Scalable 3D Dance Generation Towards in-the-wild Generalization"
date: 2026-11-30
draft: false
description: "本文以全自动单目动作采集流程构建 100.69 小时舞蹈数据并提出检索增强与快慢节奏专家的编舞大模型，在 InfiniteDance 测试与跨数据集评测中降低动作失真并提升泛化，但节拍分数在慢舞与未见音乐上仍有适用边界与额外检索计算代价。"
tags: ["数据集", "混合专家模型", "检索增强", "音乐驱动演奏动作生成"]
categories: ["eccv-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "以规模化数据与可扩展模型推进野外舞蹈生成"
paper_digest_original_title: "InfiniteDance: Scalable 3D Dance Generation Towards in-the-wild Generalization"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3684"
paper_digest_workbench_source_sha256: "04d2db930467f342b5395ce3577055243c63f006742e5c5f420e6a047c485421"
paper_digest_workbench_record_url: "https://eccv.ecva.net/virtual/2026/poster/3684"
paper_digest_workbench_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2580.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "音乐驱动演奏动作生成"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文以全自动单目动作采集流程构建 100.69 小时舞蹈数据并提出检索增强与快慢节奏专家的编舞大模型，在 InfiniteDance 测试与跨数据集评测中降低动作失真并提升泛化，但节拍分数在慢舞与未见音乐上仍有适用边界与额外检索计算代价。"
paper_digest_reader_sections: [{"heading":"野外音乐下舞蹈生成为何失稳且物理失真","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从野外视频到大规模编舞的完整链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"足部修复扩散模型如何兼顾稳定与保真","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"检索增强与快慢节奏专家如何驱动编舞","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主评测与跨数据集泛化证明了什么与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分词方式检索与专家各自带来多少增益","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua University"],"name":"Ronghui Li"},{"affiliations":["Tsinghua University"],"name":"zhongyuan hu"},{"affiliations":["S-Lab, Nanyang Technological University"],"name":"Li Siyao"},{"affiliations":["Tsinghua University"],"name":"youliang zhang"},{"affiliations":["S-Lab, Nanyang Technological University"],"name":"Haozhe Xie"},{"affiliations":["S-Lab, Nanyang Technological University"],"name":"Mingyuan Zhang"},{"affiliations":["Peng Cheng Laboratory"],"name":"Jie Guo"},{"affiliations":["Tsinghua University"],"name":"Xiu Li"},{"affiliations":["S-Lab, Nanyang Technological University"],"name":"Ziwei Liu"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"595ceb95a3b20034051cd5c4aebe93a797df696f84de1c686c447302dba3dfc9","url":"/audio-research-portal/client/papers/2026-11-30/conference-a770f18a1126c7f685661393/citation.bib"},"citation.json":{"sha256":"09f6ab7fa15b9347d64f90e73e25e66d366f5e4499d65ddf4f0d12ede3504ed6","url":"/audio-research-portal/client/papers/2026-11-30/conference-a770f18a1126c7f685661393/citation.json"},"citation.ris":{"sha256":"2520815e3166681d226284cee81bebe2a6d07e5acc33274be523832fc71026b8","url":"/audio-research-portal/client/papers/2026-11-30/conference-a770f18a1126c7f685661393/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"37f5097f3d08c75c310e4fb3b6ff181f42ab90972ab9e42ec130e9fc7e5e2786","url":"/audio-research-portal/client/papers/2026-11-30/conference-a770f18a1126c7f685661393/rethink-context.json"}}
paper_digest_paper_id: "conference:eccv:2026:conference-paper-id:eccv2026-3684"
paper_digest_source_kind: conference
paper_digest_conference_id: "eccv-2026"
paper_digest_conference_name: "eccv-2026"
paper_digest_conference_record_url: "https://eccv.ecva.net/virtual/2026/poster/3684"
paper_digest_conference_pdf_url: "https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2580.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c650794e6336da10a6374932335fc87c1318bc52dc2c6b6c94decc6531964c33"
paper_digest_api_reader_plan_sha256: "f0e6881cd4e07b7d68a08017790b3e2e70ea96dd52b2b7ae7f2db61be2fa614e"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "104698762e2d7158ceec679b748f7bbb58c0b5258e0fd6e8e6b0573c01363a44"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "8d53e2c25f083865c71fefaba4914e094fe24b8cd3023724ddf7d74499853465"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "60ea951550bb60a776bd6cc8adeef26cbc65c59c1f34f3f9410396d43c2729ee"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "e5e792192808457e225a5f78b957e006e504889cb23838510c2ec175eb2dad1e"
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
paper_digest_tags_concepts: [{"facet":"artifact","id":"artifact.dataset","label":"数据集"},{"facet":"method","id":"method.moe","label":"混合专家模型"},{"facet":"method","id":"method.retrieval-augmented","label":"检索增强"},{"facet":"task","id":"task.music-driven-motion","label":"音乐驱动演奏动作生成"}]
paper_digest_primary_method: "检索增强"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "58a44cb121958afcafa514963d84787dc7c097e9f47db37af4a289499b6ad69e"
paper_digest_publication_view_derivation_sha256: "0e451480c15ccf16c67620d39a964a231186fb841e44eef57663e63f877e46a2"
paper_digest_publication_view_article_sha256: "083b59da7ca5220961ae6fdb3430e14a334c8a7a68b835137cb3b01376ea3329"
---

# 📄 以规模化数据与可扩展模型推进野外舞蹈生成

> 英文题目：*InfiniteDance: Scalable 3D Dance Generation Towards in-the-wild Generalization*

> 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3684`
> Track：Accept Poster




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3684) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2580.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐驱动演奏动作生成](/audio-research-portal/papers/?concept=task.music-driven-motion)
- **研究方法**：[混合专家模型](/audio-research-portal/papers/?concept=method.moe)；[检索增强](/audio-research-portal/papers/?concept=method.retrieval-augmented)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 1.5/10 | 可复现 5.2/10 | 工程/实践 4.8/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Ronghui Li：Tsinghua University
- zhongyuan hu：Tsinghua University
- Li Siyao：S-Lab, Nanyang Technological University
- youliang zhang：Tsinghua University
- Haozhe Xie：S-Lab, Nanyang Technological University
- Mingyuan Zhang：S-Lab, Nanyang Technological University
- Jie Guo：Peng Cheng Laboratory
- Xiu Li：Tsinghua University
- Ziwei Liu：S-Lab, Nanyang Technological University

## 📌 核心摘要

**问题与瓶颈：** 任务输入为野外音乐片段，输出为与 tempo 与风格匹配的 3D 全身舞蹈序列，包含身体关节、手部手指与面部表情。现有路线一方面受限于 MoCap 数据仅数小时规模与舞种不均衡，单目重建又常伴随足部滑动、穿透、漂浮与抖动，物理仿真虽能压制穿透却因地面摩擦建模不准而引入足部抖动。另一方面已有生成器依赖手工音乐条件与高能量快节奏规则，在慢速或罕见音乐下易坍缩为无结构动作，难以兼顾物理合理性与跨舞种泛化。

**核心思路与方法架构：** 与最接近的 Lodge 等扩散基线相比，本文增量在于以大规模野外配对数据替代小规模受控数据，并以可学习的音乐与舞蹈连续嵌入替代手工节奏规则，再以外检索舞蹈先验与分频专家缓解未见音乐退化。单条样本沿链路流动为野外单人视频经 YOLOv8 切分后由 GVHMR 估计身体运动并由 SMPLest-X 补足 SMPL-X 手部与表情，再经物理仿真做动作模仿以消除穿透与漂浮，最后由足部修复扩散模型仅修正根节点、膝与足部而保持上身不变。生成侧以预训练 MuQ 提取音乐特征并经线性层得到音乐嵌入，以三层残差 RVQ-VAE 将舞蹈映射为离散索引与连续量化嵌入并投影到同一维度，基于 LLaMA3.2-1B 自回归预测舞蹈索引，检索模块从训练集取 Top-10 参考舞蹈加权求和后与音乐嵌入及舞种嵌入经 Cadence-MoE 按频带分专家融合，论文未披露音频采样率与动作帧率故不虚构每秒张量形状。

**关键实验与核心代价：** 在 InfiniteDance 测试集上，本文方法 FIDk 为 30.54，低于 Lodge 的 89.52、FineDance 的 94.39、EDGE 的 96.07 与 Bailando 的 117.38，为生成方法中最低但高于真值 2.55，FIDg 为 16.31 同样为生成方法中最低但高于真值 0.60，FSR 为 5.33%，低于 Lodge 的 6.72% 并为生成方法中最低但高于真值 5.09%，Divk 为 6.23，在生成方法中最高但低于真值 9.37，Divg 为 5.11，低于 Bailando 的 5.28 与真值 7.12，BAS 为 0.2342，高于真值 0.2332 与全部基线。50 名参与者的 40 组两两偏好中，本文对 Bailando、EDGE、FineDance 与 Lodge 的 Our Wins 分别为 88.7 ± 8.9%、76.4 ± 7.7%、74.8 ± 9.1% 与 68.1 ± 11.5%，对真值的 Our Wins 为 34.8 ± 22.6%。消融显示足部修复使 FSR 从 8.89% 变为 5.33% 而 FID 与 BAS 保持可比，检索与双频带专家分别带来 FIDk 从 62.87 变为 38.74 再变为 30.54 的收益，代价是更强调合理性时空间多样性受限。

**适用边界与深读导览：** 结论在 InfiniteDance 的 85% 训练划分与受控重建质量下成立，作者承认 BAS 不适合慢速抒情舞蹈，长静音或突兀舞种切换下跟随性下降，长序列结构因检索偏重 clip 内相似而减弱。项目页提供野外 OOD 可视化可对照试听式观察，公式推导可查下方方法概述中的式 1 与式 3 至式 7，消融与跨数据集数值可查实验结果两表及相邻文字。

## 🔗 开源与复现资源

- 演示资源：<https://infinitedance.github.io/> — 链接不可用（HTTP 404）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 野外音乐下舞蹈生成为何失稳且物理失真

受控环境中现有方法已能生成短片段舞蹈，但在野外音乐下常坍缩为无结构动作并伴随足部滑动与网格穿透。论文把失败归为两类，一是动作质量仍有基本失真，二是跨音乐泛化不足。理解这两类需要同时看数据与模型，因为音乐风格与编舞模式的多样性远超现有配对数据的覆盖。

#### 数据层面的规模与保真矛盾

基于动捕的数据保真度高但规模受限，AIST++ 为 5.2 小时，MotoricaDance 为 6.2 小时，FineDance 为 14.6 小时，采集成本高且场景固定。基于单目估计的采集更易扩展，却常引入抖动、悬浮、穿透与足部滑动。已有数据还缺少面部表情，流派分布也不均衡，模型难以学到广泛的节奏与风格对应，慢速与小众风格尤其欠缺，该缺口在小众舞种与慢速曲目上更为明显。

为兼顾规模与质量，论文建立三步采集流程。先用检测器提取单人视频序列，再用重力感知的人体恢复方法估计身体动作，并用表情手部估计方法补充面部与手指。随后在物理仿真中做动作模仿以消除穿透、悬浮与滑动，但地面摩擦难以精确建模，足部滑动常转为足部抖动。最后用足部修复扩散模型只修正根节点、膝与足部，保持上身不变，使视频来源动作接近专业动捕质量。

该修复模型以自监督方式训练，汇集多个高质量动捕舞蹈集合并统一到标准人体形状，再在根节点、膝与足部区域加噪去噪，上身保持不变。训练以重建误差约束整体几何，以足部接触损失抑制滑动，以速度与位置一致性对齐不同表征，并以容差损失协调旋转与位置在膝足处的偏差。推理分两段引导，前期以几何引导保持与输入一致，后期以接触引导强化足部稳定，从而兼顾表现力与物理真实性。

数据覆盖 6 大类与 33 个细分子类，分类经专业人员确认，片段时长为 6 秒至 4 分钟，既有常见套路也有旋转、地板动作与单腿旋转等高难度技巧。数据总量为 100.69 小时，覆盖 30 个流派，舞者数量在 1000 人以上，并配有彩色视频、二维关键点、音乐与流派标注，保留手部细节与面部表情。训练、验证与测试按 85%、5% 与 10% 划分且流派分布保持一致，公共数据沿用原划分。该设计使模型能接触更广的音乐与编舞组合，为野外泛化提供数据基础，也让罕见风格有机会被充分学习。

#### 模型层面的人工先验局限

早期序列模型把音乐到舞蹈看作逐帧映射，误差累积易导致动作冻结。扩散模型擅长短片段质量，引入粗到细结构的长序列框架仍依赖手工舞步基元与编排规则，对快节奏高能量舞蹈较稳，对慢节奏适应不足。若只用低层音乐特征或离散序号输入，会丢失细粒度节奏与高层结构信息，生成动作易重复或缺乏语义，例如无意义的手部摆动。

为减少对手工先验的依赖，论文提出 ChoreoLLaMA。它以预训练语言模型为骨干，音乐侧用预训练音乐表征提取连续特征并经线性映射得到音乐嵌入，舞蹈侧用残差量化变分自编码器得到多层离散序号与量化嵌入，再展平映射为舞蹈嵌入，避免只用序号而丢失细节。检索增强生成提供相似音乐配对的参考舞蹈作为提示，节奏混合专家把参考动作变换到频域分带处理，再由门控网络加权融合，以适应快慢不同的节奏型。

与以往直接送入离散序号的做法不同，本文保留连续嵌入信息。离散序号迫使模型从零学习对应向量，容易丢弃低层节奏线索，造成动作与音乐错位。连续嵌入在时间上紧凑而细节丰富，更利于建模全局结构与局部节奏依赖，这也是后文消融中对比序号输入与嵌入输入的原因。检索网络以音乐编码器与舞蹈编码器学习跨模态对应，在训练集上以对比损失训练，推理与训练均取最相关的训练集参考，避免引入测试信息。

每个专家侧重不同频带，内部由线性层、多头注意力与状态空间模块组成，门控网络根据音乐、流派与舞蹈嵌入动态选择权重。参考舞蹈先加权求和再经实数傅里叶变换得到频域特征，频谱掩膜切分为多个频带后分送专家，最后加权融合为混合嵌入，模型据此自回归预测舞蹈序号并解码为动作序列。推理时目标流派可由用户指定，也可取自检索到的参考舞蹈。该链路把数据规模、物理真实性与风格适应放在同一框架下考虑，为后续在野外音乐上的稳定生成奠定基础。下文按采集修复与生成建模的顺序展开完整链路。

### 从野外视频到大规模编舞的完整链路

采集流程的导引如下。原图像素从左到右展示 4 个阶段，左侧为野外视频，中间两步分别标注失真与抖动，右侧为修复后的稳定结果。箭头表示单向推进，颜色由灰转绿表示质量提升，虚线分隔不同处理阶段。

[![原论文 Figure 2：Overview of our motion collection pipeline.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/234762293ea9/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/234762293ea9/figure-2.png)

> **图片来源：** 原论文 PDF 第 5 页，本文讨论 Figure 2（完整原页）。

*论文图 2：三步动作采集流程：单目估计经物理仿真再由足部修复模型消除抖动与穿透（原论文 Figure 2）。*

该流程的像素解释可分为三步。第 1 步用 YOLOv8 截取单人片段，再用 GVHMR 估计身体并用 SMPLest-X 补充表情与手部，此时存在穿透悬浮自穿透与滑动。第 2 步在物理仿真中做动作模仿，消除穿透与悬浮并获得物理足接触，但多样地面摩擦难以建模而引入抖动。第 3 步施加足部修复扩散模型，最终得到稳定的根节点与足接触且无抖动。

生成侧的链路从音乐与流派出发。音乐经分词得到连续嵌入，流派经可学习嵌入并重复填充，检索模块从训练集取出前 10 名最相关的参考舞蹈。三者经快慢节奏专家融合为混合嵌入，再由 ChoreoLLaMA 自回归预测序号并经解运动词器还原为序列。推理时流派可由用户指定或取检索结果的主要风格。

数据规模与划分是公平性的前提。InfiniteDance 按 85% 5% 10% 划分训练验证测试并保持流派一致，另联合公开集的原划分共同训练。片段覆盖常规套路与旋转地板单腿支撑等高难度动作，并附带视频二维关键点音乐与流派标签。后续两节分别讲清修复模型与生成模型的内部变换。

### 足部修复扩散模型如何兼顾稳定与保真

修复模型的导引如下。左图为训练，右图为推理，中间用替换根节点膝盖足部的横条表示只修局部。上方为采样与加噪，下方为去噪网络与多分支损失或引导，底部标注了四元表示的含义。

[![原论文 Figure 3：(a) The Foot Restoration Diffusion Model (FRDM) can be trained in a selfsupervised manner.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/b847973792e7/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/b847973792e7/figure-3.png)

> **图片来源：** 原论文 PDF 第 7 页 Figure 3（出版显示裁切）。

*论文图 3：足部修复扩散模型的自监督训练与分阶段几何足接触引导推理（原论文 Figure 3）。*

训练采用自监督方式以避免逐帧手工标注。动作序列记为 x，属于 R 的 L 乘 259 次方，L 为帧数，每帧包含根节点数据 r 与相对根节点的速度位置旋转。关节数 J 为 22，非根关节为 J 减 1。训练从高质量动捕动作采样 x0 并加噪得到 xt，再把 x0 中根节点膝盖足部替换为 xt 对应部分得到混合输入，迫使网络只修复下肢而保持上身不变。

损失与引导体现速度保稳与旋转保形的分工。训练用重构损失根节点损失与足部损失，足部损失只在判定接触的足关节上惩罚相邻帧全局位置差。另有用累加求和对齐速度积分与位置，以及对膝盖足部正向运动学位置差的容忍损失。推理早期 t 大于阈值 tth 时用几何引导保持与输入一致，后期 t 小于等于阈值时用足接触引导显式稳定支撑。

效果上该设计克服了平滑的权衡。原文描述显示，仅用物理模仿会使抖动从 31.89 升至 78.60，朴素平滑虽降抖动却使足部滑动率升至 14.29%。而修复模型达到足部滑动率 5.09% 与抖动 14.33，并保持穿透率 0.0559%，接近专业动捕的 6.22% 与 0.6954% 量级。代价是需要额外扩散去噪与两阶段引导阈值。

### 检索增强与快慢节奏专家如何驱动编舞

整体生成框架的导引如下。上排从音乐与流派到混合嵌入再到预测序号与解码，下排左为分频专家结构，下排右为逐个预测与查表回路。注意音乐分词器与检索的箭头指向，以及混合嵌入作为大模型输入的位置。

[![原论文 Figure 4：(a) Given a music clip and a target genre, we first use RAG to retrieve the top-k most relevant…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1779314b7853/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1779314b7853/figure-4.png)

*论文图 4：检索增强编舞与快慢节奏专家融合后由编舞大模型自回归生成（原论文 Figure 4）。*

检索与分频的设计针对未见音乐与数据不均。音乐舞蹈跨模态检索网络仿照 CLIP 结构并用 InfoNCE 在训练集训练，推理与训练时均取前 10 名参考并加权求和。快慢节奏专家先对参考加权和做实数傅里叶变换，得到长度 Nq 等于 N 除以 2 加 1 的频域特征，再按掩码分为 b 个频带。每个专家由线性层多头注意与状态空间块组成，门控网络输出权重以融合快变与慢柔模式。

分词对比的导引如下。左为三层残差分词，中为传统直接送序号的路径，右为本文查表再投影的路径。注意中图从零学习的嵌入表与右图冻结码本加可训练线性层的差异，以及示例序号 48 在第 1 层码本中的含义。

[![原论文 Figure 5：(a) The residual Dance Tokenizer maintains multi-layer codebooks, each consisting of quantized…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1779314b7853/figure-5.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/eccv-2026/1779314b7853/figure-5.png)

*论文图 5：残差分词保留连续嵌入送入大模型，避免直接使用离散序号丢失细节（原论文 Figure 5）。*

分词细节决定节奏对齐的上限。舞蹈分词器用残差结构维护三层码本，编码器为一维卷积，解码器可重构舞蹈。以往方法把展平的多层序号直接送入大模型，迫使模型从零学习嵌入并丢失低层细节。本文查出量化嵌入 xq 再拼接并线性投影为 xe 后送入大模型，音乐侧同样保留 MuQ 提取的连续特征。推理逐个预测序号，查表得到嵌入并投影，再由解运动词器输出序列，保留了全局结构与局部节奏依赖。

### 主评测与跨数据集泛化证明了什么与代价

评测协议与公平性需要先交代。训练在 InfiniteDance 上划分并联合公开集，测试比较生成与真值的特征距离与物理接触。方向为 FIDk 越低越好，FIDg 越低越好，FSR 越低越好，Divk 越高越好，Divg 越高越好，BAS 越高越好。基线在 InfiniteDance 上用官方代码重训，但原文承认默认配置可能对新规模并非最优。人工听测为 50 名参与者看 40 对随机配对。

| Method |  | Motion Quality | FIDk ↓FIDg ↓FSR↓Divk ↑ | Motion Diversity | Divg ↑ | BAS↑ Our Wins↑ |
| --- | --- | --- | --- | --- | --- | --- |
| Ground Truth | 2.55 | 0.60 | 5.09% | 9.37 | 7.12 | 0.2332 34.8 ± 22.6% |

主表的解释应避免极值误读。结构化提取的精简表仅保留表头与真值行，真值 FIDk 为 2.55，FIDg 为 0.60，FSR 为 5.09%，Divk 为 9.37，Divg 为 7.12，BAS 为 0.2332，面对真值的胜率为 34.8 ± 22.6%。原文完整 Table 2 的 Bailando EDGE FineDance Lodge 与本文方法行在本精简表未列出。原文报告本文方法显著低于既有方法的 FID 与 FSR，Divk 为 6.23 在生成方法中最高但低于真值 9.37，BAS 为 0.2342 略高于真值，因慢舞中人类重情感而非严格卡拍。

| Method | Test Setting | FIDk ↓ | Divk ↑ | BAS ↑ |
| --- | --- | --- | --- | --- |
| Lodge [19] | AIST++ [21] (cross-dataset) | 48.73 | 4.26 | 0.2364 |
| ChoreoLLaMA (Ours) | AIST++ [21] (cross-dataset) | 35.45 | 5.79 | 0.2378 |
| Lodge [19] | FineDance [20] (cross-dataset) | 106.85 | 4.14 | 0.2317 |
| ChoreoLLaMA (Ours) | FineDance [20] (cross-dataset) | 59.38 | 5.81 | 0.2382 |
| Lodge [19] | Unseen Music (OOD) | 119.66 | 5.13 | 0.2332 |
| ChoreoLLaMA (Ours) | Unseen Music (OOD) | 56.22 | 5.52 | 0.2315 |

泛化表的排序需要逐格核对方向。本表共 7 行 5 列，覆盖 AIST++ FineDance 与未见音乐 3 种设置。在 AIST++ 上本文 FIDk 为 35.45 优于 Lodge 的 48.73，Divk 为 5.79 优于 4.26，BAS 为 0.2378 优于 0.2364。在 FineDance 上本文 59.38 优于 106.85，5.81 优于 4.14，0.2382 优于 0.2317。在未见音乐上本文 FIDk 为 56.22 优于 119.66，Divk 为 5.52 优于 5.13，但 BAS 为 0.2315 略低于 Lodge 的 0.2332，这是唯一的 BAS 未胜项。未见音乐指节拍超出训练范围与罕见乐器风格。

采集质量的数字来自正文连续描述。GVHMR 原始估计 FSR 为 28.63% 且穿透为 0.7864%，物理模仿后穿透下降但抖动从 31.89 升至 78.60，朴素平滑后 FSR 回升至 14.29%，而修复模型达到 FSR 为 5.09% 抖动为 14.33 穿透率为 0.0559%。这说明视频源动作可达接近动捕的物理保真，但前提是镜头稳定且人物全身可见。代价是三阶段流程与扩散修复的额外计算。

### 分词方式检索与专家各自带来多少增益

消融按渐进叠加设计并在 InfiniteDance 测试集上报告 FIDk Divk BAS。起点为仅用序号索引，再换为连续嵌入，再加入检索，最后加入专家模块。另有修复后处理对 FSR 的影响，以及检索相似度与复制行为的诊断。

| Token Indices | Components Token Embeds | RAG | MoE | FIDk ↓ | Metrics Divk ↑ | BAS ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| ✓ | ✗ | ✗ | ✗ | 79.84 | 13.09 | 0.2073 |
| ✗ | ✓ | ✗ | ✗ | 62.87 | 5.49 | 0.2269 |
| ✗ | ✓ | ✓ | ✗ | 38.74 | 6.16 | 0.2325 |
| ✗ | ✓ | ✓ | ✓ | 30.54 | 6.23 | 0.2342 |

该表显示连续嵌入与外部先验是主要来源。序号输入 FIDk 为 79.84，Divk 为 13.09，BAS 为 0.2073，多样性虽高但质量与对齐明显变差。换为嵌入后 FIDk 为 62.87，Divk 为 5.49，BAS 为 0.2269，保真与对齐回升。加入检索后 FIDk 为 38.74，Divk 为 6.16，BAS 为 0.2325。再加入专家后 FIDk 为 30.54，Divk 为 6.23，BAS 为 0.2342。修复后处理使 FSR 从 8.89% 降至 5.33% 且 FID 与 BAS 保持竞争力。

| Distance Type | K | G | J |
| --- | --- | --- | --- |
| Retr.–Retr. | 11.67 | 7.97 | 27.39 |
| Gen.–Retr. | 23.52 | 10.11 | 43.13 |
| Gen.–GT | 297.94 | 20.87 | 57.11 |

复制行为的距离支持借鉴而非照抄。表中 K G J 分别表示运动学几何学与关节距离。参考之间距离为 11.67 7.97 27.39，生成到参考为 23.52 10.11 43.13，明显大于参考内部距离。生成到真值为 297.94 20.87 57.11，距离更远。原文完整 Table 5 显示即使最不相似的前 1,000 名参考仍以 FIDk 为 58.97 优于无检索的 62.87，本精简表未列出该表。检索集限定为训练划分有助于排除测试泄露。

缺失的分析限制结论强度。实验未报告方差置信区间与人工听测规模对消融的影响，也未联合消融频带数与检索数量。未评测长静音与 abrupt 风格切换外的极端时长结构，Divg 略低于 Bailando 的现象被解释为后者以滑动换取空间变化，但未做感知代价的直接测量。

### 假设边界复现前提与选型建议

节拍对齐分数并不适合慢速舞蹈，慢舞中人类更重情感表达而非严格卡拍，模型为提分而生成稍快动作反而可能虚高分数。在长静音段或风格突变下跟随可靠性下降，长序列结构随检索偏向段内相似而弱化。这些是原文承认的局限，也是选型时不应唯分数论的原因，实际部署需为人声留白与曲风切换预留缓冲。

#### 指标边界与失效情形

质量评价同时看保真、多样与对齐。运动质量用分布距离比较生成与真值特征分布，数值越低表示越接近真值。足部滑动率度量接触期间滑动比例，数值越低表示接触越稳。多样性分别反映运动学与几何变化，数值越高表示变化越丰富。用户偏好以成对比较胜率报告，50 名参与者观看 40 组随机对照。该组合可避免单看节拍分数的偏差，也为慢舞虚高现象提供对照视角。

例如古典慢舞真值分数偏低而模型分数反超，并非质量超越真值，而是评价取向差异所致。跨数据集与未见音乐测试中，模型仍优于同期对照方法，但在分布外乐器与节奏下质量波动依然存在，需结合人工评价判断风格一致性与足部稳定性。长静音与突变风格下，检索到的参考多为段内相似，难以提供跨段结构先验，长序列连贯性自然减弱。

消融显示输入表征与外部先验分工不同。只用离散序号时多样数值虚高而保真与对齐明显变差，改用连续嵌入后保真与对齐回升。加入检索参考后各项全面改善，再加入分频专家后保真进一步提升而多样与对齐保持稳定，说明序号丢失细节、检索提供风格先验、分频缓解节奏偏置，三者搭配才有完整增益。足部修复后处理将滑动率从 8.89% 降至 5.33%，同时保真与对齐保持可比，说明其新增作用是去伪影而不损伤编舞质量。

#### 复现核对与资源状态

数据划分与超参披露较全，InfiniteDance 按训练 85%、验证 5% 与测试 10% 划分且流派分布一致，公共数据沿用原划分。生成模型以语言模型为初始化，批量大小为 8，学习率为 0.0003，检索取前 10 个参考并使用 2 个频带，推理采用温度 0.85，候选集合大小为 30，累积概率为 0.8。动作词元采用 3 层码本结构，在 1 张 A100 上训练 24 小时。这些条件是复现比较的前提，改变任一条件都可能影响保真与对齐结果。

足部修复中容差为 0.1，速度阈值为 0.001，脚趾高度阈值为 0.05，脚踝高度阈值为 0.08，用于平衡几何一致性与接触稳定性。采集链路的逐步消融亦有完整数字，原始单目估计滑动率高达 28.63% 并伴随穿透，物理模仿大幅降低穿透却使抖动从 31.89 升至 78.60，简单平滑虽降抖动却使滑动率回升至 14.29%，而足部修复模型取得最低滑动率 5.09% 并将抖动压至 14.33，穿透保持在 0.0559% 低位。代码权重数据是否公开原文未披露，系统是否可直接运行无从确认。项目页链接本次检查返回 404 当前不可达，附录完整统计在补充材料中。复现需用同一划分同一指标与同一重训说明，并注意对照方法默认配置可能非最优的前提，避免把配置差异误读为方法本质差距。

#### 试看对照与选型建议

为排除检索泄露，论文改变参考相似度排序从前 10 到前 1000，即使相似度最低的一档仍优于无检索对照，生成与检索的特征距离明显大于检索之间距离，说明增益来自风格先验而非复制真值。该检验支撑了野外泛化的解释，也提示选型时应关注检索范围而非单次最优样本，避免把偶然的高相似误认为普遍能力。

演示试听应以对照方式进行。原文称项目页有更多未见音乐可视化，当前不可达时不应虚构听感。若可访问，建议对照同一音乐下本文方法与 Lodge 等对照方法的节奏贴合与风格一致性，重点观察慢舞是否过快以及足接触是否稳定。工程上若目标是野外任意音乐的稳定编舞，可接受检索与分频专家的额外开销并保留足部修复。若偏好慢舞情感表达，应辅以人工评价而非只看节拍分数。若算力受限，减少参考数量或频带数可能节省计算，但原文未给出该组合的定量损失，需自行在目标分布上验证。

## ⚙️ 关键实现与复现规格

- **训练与评测数据**：InfiniteDance 为 100.69 小时音乐舞蹈配对，覆盖 30 个流派并保留手部与面部标注，片段为 6 秒至 4 分钟，按 85% 5% 10% 划分训练验证测试并保持流派分布一致，另联合 AIST++ 与 FineDance 原划分训练，足部修复模型训练用 MotoricaDance FineDance DD100 InterDance 并重定向至标准体型
- **算力与训练耗时**：舞蹈分词器在 1 张 A100 上训练 24 小时，编舞大模型以 LLaMA3.2-1B 初始化并用批量 8 与学习率 3e-4 训练，原文未披露总步数与多卡并行细节
- **核心超参数与配置**：残差分词用 3 层码本每层 512 条目 1024 维，音乐 1024 维流派 256 维动作 259 维量化 1024 维大模型 2048 维，检索前 10 名频带 2 个，足部阈值 epsilon 为 0.1 速度 0.001 足趾高度 0.05 足踝高度 0.08，推理温度 0.85 取前 30 与核采样 0.8
- **推理速度与部署开销**：推理为给定音乐与流派后检索参考再自回归逐个预测序号并查表解码，原文未披露延迟吞吐显存与参数量等可部署开销
- **开源产物与协议状态**：原文给出项目页链接但本次检查返回 404 当前不可达，原文未披露代码权重数据是否公开与许可条件，不可写为已公开可运行
- **附录与补充材料要点**：原文说明完整统计在补充材料中，附录未在本证据中展开，许可限制与失效案例原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 7.4/10 | 技术严谨 6.6/10 | 实验充分 8.2/10 | 清晰度 5.5/10 | 影响力 4.0/10 | 开源 1.5/10 | 可复现 5.2/10 | 工程/实践 4.8/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:eccv:2026:conference-paper-id:eccv2026-3684`
- 会议来源：[官方记录](https://eccv.ecva.net/virtual/2026/poster/3684) · [官方 PDF](https://media.eventhosts.cc/Conferences/ECCV2026/pdfs/2580.pdf)
- Track：Accept Poster

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在InfiniteDance测试集上FIDk从最强基线89.52降至30.54且FSR最低，并在AIST++、FineDance与未见音乐集上均大幅领先Lodge。

- 核心优势：直接消融分离连续嵌入、检索与双频带专家的增益，检索敏感性与生成到检索距离分析排除简单复制。

- 核心优势：全自动采集链路以GVHMR加SMPLest-X保留手部表情，经物理模仿与足部修复扩散模型将FSR从28.63%降至5.09%。

- 主要短板：无检索基线Divk在消融表为5.49而在检索敏感性表为4.68，FIDk与BAS相同而多样性口径不一致且原文未解释。

- 主要短板：论文未提及代码、权重与数据集获取方式与许可，项目页Demo验证为HTTP404且无未来公开承诺。

- 主要短板：未披露扩散步数T与阈值t_th具体数值，未说明MuQ本体是否冻结，损失权重与优化器类型亦未披露。

---

[← 返回 eccv-2026 论文汇总](/audio-research-portal/posts/conference-eccv-2026/)
