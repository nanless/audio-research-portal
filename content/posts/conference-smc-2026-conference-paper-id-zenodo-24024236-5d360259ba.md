---
title: "UNSUPERVISED EVALUATION OF DEEP AUDIO EMBEDDINGS FOR MUSIC STRUCTURE ANALYSIS"
date: 2026-11-27
draft: false
description: "本文用冻结的 9 个通用音频模型的小节嵌入加三种无监督切分只做边界找回，最优组合 MATPAC++ 加 CBM 在 RWC-Pop 上达到 F0.5s 69.26% 与 F3s 82.13% 接近全监督水平，但优势依赖事后选优且在 SALAMI 上被传统基线反超，修剪后虚高分数大幅回落。"
tags: ["评测协议", "信号处理", "音乐", "音乐结构分析"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "冻结通用音频嵌入能否支撑无监督音乐结构边界检索"
paper_digest_original_title: "UNSUPERVISED EVALUATION OF DEEP AUDIO EMBEDDINGS FOR MUSIC STRUCTURE ANALYSIS"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24024236"
paper_digest_workbench_source_sha256: "88a5d6d836298002d7bdc3fc1da0a3c41c7a9fa9cfdbfd9d7c2690118ae43795"
paper_digest_workbench_record_url: "https://zenodo.org/records/24024236"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24024236/files/Paper_171.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "音乐结构分析"
paper_digest_score: 6.5
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "本文用冻结的 9 个通用音频模型的小节嵌入加三种无监督切分只做边界找回，最优组合 MATPAC++ 加 CBM 在 RWC-Pop 上达到 F0.5s 69.26% 与 F3s 82.13% 接近全监督水平，但优势依赖事后选优且在 SALAMI 上被传统基线反超，修剪后虚高分数大幅回落。"
paper_digest_reader_sections: [{"heading":"音乐结构边界检索为何难以依赖有监督标注","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"冻结深度嵌入与小节级自相似切分的评测流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"小节对齐表示与三种无监督切分算法的分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"深度嵌入超越传统特征的幅度与文献中的位置","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"模型排序、下游算法差距与修剪对分数的挤压","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提、未验证条件与复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"MARMORET, Axel"}]
paper_digest_abstract_sha256: "688278e536055c093a2b02933ab5685eed1b8c99492c04160bff67e013c706d6"
paper_digest_sidecars: {"citation.bib":{"sha256":"167ffd0eff61318e93205beb0b8c8bcac93ce3af016b15c3926cfcdbe5e35335","url":"/audio-research-portal/client/papers/2026-11-27/conference-5d360259ba6746cd23ab4738/citation.bib"},"citation.json":{"sha256":"9162604bfb5acf76496834daf85a82e17701fc69d3d10bdd47af88de3a78bfe4","url":"/audio-research-portal/client/papers/2026-11-27/conference-5d360259ba6746cd23ab4738/citation.json"},"citation.ris":{"sha256":"cf9d6891a4ff35fa76203403769ac5eec0c02984b4675043c583770224a5b0c6","url":"/audio-research-portal/client/papers/2026-11-27/conference-5d360259ba6746cd23ab4738/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1e44e5665c946c7b4bde8cd16a7e5a965743c42962bafc3acc73388ca97bfe82","url":"/audio-research-portal/client/papers/2026-11-27/conference-5d360259ba6746cd23ab4738/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24024236"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24024236"
paper_digest_conference_doi: "10.5281/zenodo.24024236"
paper_digest_conference_record_url: "https://zenodo.org/records/24024236"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24024236/files/Paper_171.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "9daa4cb91ee52b958165ec5d0f9aec5066ff7236a645d40850835717812ad631"
paper_digest_api_reader_plan_sha256: "15b27ddaa32ce4f8995838f31f5e352e66ec25a43e6da167422b1c425ce688d4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1fac627a9bf1fd3943ff2cd5615c0fb9f880c1b58d52561e5a1aa8417162ace7"
paper_digest_api_reader_source_table_count: 2
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5d07b584f1ad192ed976e0da1fed92c440efa8a476db9ff910389d17c7d041b7"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "85394e1af822cd3c2f400d55772204bc31094c791665f4e9cb184044547aadfe"
paper_digest_api_reader_author_count: 1
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "641c9bda1d87e7ed9cc8b3b6045d4331cba8be8f21ed532c70ba1e5a8d6599ee"
paper_digest_api_reader_resource_count: 5
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.evaluation-protocol","label":"评测协议"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.music-structure-analysis","label":"音乐结构分析"}]
paper_digest_primary_method: "评测协议"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 冻结通用音频嵌入能否支撑无监督音乐结构边界检索

> 英文题目：*UNSUPERVISED EVALUATION OF DEEP AUDIO EMBEDDINGS FOR MUSIC STRUCTURE ANALYSIS*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24024236`
> DOI：`10.5281/zenodo.24024236`
> Track：SMC 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://zenodo.org/records/24024236) · [官方 PDF](https://zenodo.org/api/records/24024236/files/Paper_171.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐结构分析](/audio-research-portal/papers/?concept=task.music-structure-analysis)
- **研究方法**：[评测协议](/audio-research-portal/papers/?concept=method.evaluation-protocol)；[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.5/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- MARMORET, Axel：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 音乐结构分析要求把完整乐曲切成互不重叠的有意义段落，例如前奏、主歌、副歌与桥段，并输出其时间边界序列，输入为整曲音频波形，输出为边界时刻集合。主流有监督深度方法直接从标注学习边界，虽在公开基准上领先，但依赖耗时费力的大规模精细标注，而音乐形式天然具有层次性与多解性，单一 ground truth 会丢弃其他合理阐释并限制跨分布泛化。专用自监督结构模型引入结构归纳偏置，仍需为结构量身定制架构与训练管线。通用音频基础模型经掩码重建或对比学习捕获音色、时序与语境信息，理论上可能附带编码结构线索，但已有验证多用线性探测，仍需在冻结嵌入上训练有监督线性头，未能摆脱标注依赖。

**核心思路与方法架构：** 与最近的线性探测基线相比，本文增量在于完全冻结 9 个开源通用预训练模型并仅用无监督分割算法在小节尺度上做边界检索，保留通用表示而去掉任何任务相关训练。单条样本链路为原始音频经 Beat This! 估计下拍点后按小节切块，每块送入各模型最后一层隐表示并沿时间维平均得到每小节一个向量，再由 RBF 与余弦计算小节级自相似矩阵，LSD 例外使用自带强调对角条纹的亲和矩阵，最后分别经 Foote 棋盘核新颖性检测、谱聚类 LSD 与相关块匹配 CBM 动态规划输出边界，全程冻结嵌入、无监督下游、离线整曲处理。9 个模型覆盖掩码声学建模、神经编解码与图文对比三类，其中 MERT、MusicFM 与 MuQ 仅用音乐训练，M2D 与 MuQ 另有单模态与多模态两种空间，CoDiCodec 同时给出连续与离散表示，CBM 关闭强制段长惩罚以更纯粹反映嵌入判别力。

**关键实验与核心代价：** 在 Harmonix 上 CBM 与跨数据集固定超参条件下，MATPAC++ 的 F0.5s 为 55.30% 高于 Barwise TF CBM 的 48.28%，F3s 为 73.79% 高于基线的 68.84%；在 RWC-Pop 上对应为 69.26% 高于 58.51% 与 82.13% 高于 71.27%，而在 SALAMI 上则为 38.90% 低于 40.02% 与 53.74% 低于 55.98%，说明深度嵌入总体占优但非系统性。与 Harmonix 上线性探测基线相比，本文 CBM 管线使 CLAP 的 F0.5s 从 29.21% 变为 49.32%，MERT 从 42.23% 变为 52.43%，提升明确。CBM 在 36 组嵌入与数据集组合中 33 组最优，离散空间明显偏弱，CoDiCodec 连续优于离散，仅音乐训练的三模型多处居中下游；去首尾修剪使 SALAMI 上 Barwise TF CBM 的 F0.5s 大幅回落，双重修剪进一步去除首尾静音段后 MATPAC++ 在 SALAMI 上从 38.90% 变为 28.20%，揭示标准指标被平凡边界虚高。代价上本工作属免训练诊断评测，全程冻结嵌入而不更新任何网络权重，仅以每小节前向推理加自相似矩阵计算与动态规划完成分割。下游仅做轻量网格搜索，Foote 在 8、12、16 间， LSD 在 4 至 16 间， CBM 在全核与 7 带核间选优并关闭段长惩罚，跨数据集固定超参即模拟一次调参后直接部署，原文未披露 GPU、显存或 RTF 实测口径。

**适用边界与深读导览：** 结论成立前提是西方流行音乐小节对齐、下拍点估计基本正确且仅评价边界位置而不做段落标注，跨流派、弱节拍音乐与实时流式场景未经验证，离散词元与多模态空间的失效机理亦未深入。深读可查下方方法概述和架构了解三类分割算法与小节级自相似矩阵构造，实验结果中对照表核对跨数据集定量与修剪影响，细节详述复现超参与局限与问题对照评估边界。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/ax-le/msa_deep_embeddings> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/SonyCSLParis/codicodec> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/nttcslab/m2d> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/aurianworld/matpac> — 链接可访问（HTTP 200）

- 论文所列链接：<https://github.com/minzwon/musicfm> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 音乐结构边界检索为何难以依赖有监督标注

音乐结构分析的输入是一整首歌曲的音频，输出是对全曲的非重叠切分，只要求找回段落之间的时间边界，不要求给出段落的功能标签。典型段落包括前奏、主歌、副歌与桥段等，边界位置决定了后续的摘要、翻唱识别与数据驱动音乐学能否对准结构。原文还强调，在生成式音频时代，准确的结构框架有助于提升可编辑性、用户控制与长时连贯性。这一任务把边界检索作为核心，标签识别则不在本次评测范围之内。

音乐形式天然具有层次性，同一首作品可以同时容纳多种合理的结构解释，听者的关注点、标注协议与颗粒度都会改变答案。早期工作把问题建模为自相似矩阵，即全曲所有时刻两两相似度构成的方阵，段落对应大块同质或重复区域，边界对应相邻区域之间的显著断裂。从这一视角看，比较不同时刻以发现变化点成为多年的主流，后续研究长期打磨时刻间相似度的计算方式。

有监督深度学习曾把边界预测作为直接学习目标，并在标注数据上达到很强的精度，但代价是依赖大量精细标注，制作耗时且成本高昂。更深层的统计瓶颈在于结构本身的多义性，有监督训练会偏向单一标注协议，把其他同样成立的解释当作噪声丢弃。这种单一真值偏置限制了模型在不同音乐分布上的泛化，也让标注分歧直接传导为模型偏见。专用自监督方案通过结构归纳偏置缓解了部分问题，但需要为结构定制架构与训练流程。

通用音频基础模型通过掩码声学建模等预任务从海量无标注音频中学习，理论上会附带编码音色、时序与上下文信息。本文据此提出一个开放问题，通用表示是否在没有结构专用设计的情况下自然携带结构信息。近期工作已用线性探测验证了这一方向，但线性头仍需在冻结嵌入上做有监督训练，无法摆脱标注依赖。本文改用完全无监督的下游切分，评测 9 个开放源码通用模型在小节尺度上的边界检索能力，并追问传统切分算法能否因深度表示而提升。

### 冻结深度嵌入与小节级自相似切分的评测流程

与最近的线性探测基线相比，本文保留了冻结通用嵌入的做法，替换的是下游估计器，把需要标注训练的线性头换成 3 种无需训练的切分算法。与传统声学基线相比，本文保留了小节级自相似与切分流程，替换的是特征本身，把对数梅尔谱展平向量换成深度嵌入的每小节平均向量。评测只做边界找回，不做段落命名，从而把表示本身的结构信息量与切分算法的适配性分开考察。双重对照让增量归因更清晰。

以一首西方流行歌曲为教学示意，流程按序推进。第一步用 Beat This! 模型估计下拍位置，把原始波形切成按小节对齐的音频块。第二步把每个小节块送入各深度模型的最后一层隐空间，得到随时间变化的隐序列。第三步在时间维做平均，每个小节压缩为一个向量，全曲形成按小节排列的嵌入序列。第四步用径向基函数与余弦相似度计算小节级自相似矩阵，谱聚类分支则自算强调对角条纹的亲和矩阵。第五步把矩阵送入棋盘核、谱聚类或相关块匹配算法，直接输出边界时刻。各模型的采样率、帧率与向量维度原文未披露，这里不虚构具体形状。（教学示意，未引用无来源数值）

本文没有模型训练阶段，所有 9 个深度模型全程冻结，不更新参数，也不产生梯度回传。唯一可调的是下游切分算法的超参，通过网格搜索在评测集上选择。相关块匹配算法还主动关闭了强制特定段长的惩罚函数，以减少经验性结构先验，让分数更直接反映嵌入本身的判别力。谱聚类与棋盘核则借助现有工具箱实现，搜索范围覆盖核尺寸、中值滤波长度与聚类数等。这种冻结加搜索的设计把表示能力与切分偏置分离开来。

推理采用离线整曲处理，一次读入全曲的小节序列并计算完整自相似矩阵，不做自回归生成，也不做分块流式与前瞻缓存。原文未披露延迟、吞吐、RTF 与显存开销，也未给出采样步数或缓存策略，因此无法评估流式部署代价。超参选择分两种条件，每数据集单独选优反映表示的内在潜力，跨数据集统一选优模拟一次固定后直接部署的情形。后者仍看过全部数据集，属于近似而非严格的泛化测试。两种条件的区分是理解后续数字上限的关键。

### 小节对齐表示与三种无监督切分算法的分工

采用小节作为时间分辨率兼具音乐直觉与经验依据。在西方现代音乐中，宏观重复与对比常与小节边界对齐，下拍同步的边界更可能对应真实结构转折。前期工作已表明，与节拍尺度相比，小节对齐能在棋盘核与相关块匹配上保持甚至提升性能。本文因此先估计下拍，再按小节切分计算嵌入，而不是在均匀帧率上直接切分。小节平均在压平小节内细节的同时，强化了小节之间的可比性。

9 个模型分属 3 类预训练范式。第一类是掩码声学建模，AudioMAE 重构被遮蔽的语谱块，MERT 借助声学教师伪标签，MusicFM 用随机投影量化器生成目标，MuQ 预测单层残差向量量化的离散标记，M2D 与 MATPAC++ 则做掩码隐预测，其中 MATPAC++ 还引入多选学习以建模预测歧义。第二类是神经音频编解码，DAC 以卷积自编码器加残差向量量化压缩音频，CoDiCodec 以有限标量量化同时给出连续摘要嵌入与离散标记。第三类是跨模态对比，CLAP 先做有监督分类再与文本对齐，M2D 与 MuQ 则兼有重构与对比分支，分别给出单模态音频空间与联合多模态空间。

下游切分都基于自相似矩阵，但分工不同。Foote 算法属于新颖度检测，用方形棋盘核沿主对角做相关，峰值对应突变式转折。谱聚类方法属于图视角，把矩阵看作邻接矩阵，分析归一化拉普拉斯矩阵的特征向量，再经聚类突变点找边界，擅长捕捉长时重复条纹。相关块匹配算法属于全局优化，用动态规划最大化主对角附近块结构的分数，更擅长发现同质区域而非瞬时新颖度。传统基线 Barwise TF 把每小节内对数梅尔谱时频内容展平为一个向量，做法简单但保留了音色与和声轮廓。

实现上先按小节切块再取各模型最后一层表示，时间维平均后得到每小节一个向量。自相似计算对棋盘核与相关块匹配尝试径向基函数与余弦两种相似度，谱聚类则用自带亲和矩阵以强调对角线。网格搜索覆盖棋盘核尺寸与中值滤波长度取 8、12、16，谱聚类数取 4 到 16 之间的多个整数且中值滤波长度等于聚类数，相关块匹配对比完整核与 7 频带核。棋盘核与谱聚类用现有工具箱实现，相关块匹配用原始实现。超参影响细节原文指向补充材料。

### 深度嵌入超越传统特征的幅度与文献中的位置

#### 评测协议与两种选参条件

评测覆盖 3 个标准数据集，RWC-Pop 的 100 首流行曲用 MIREX10 标注，SALAMI 取 884 首拥有两套独立标注的曲目并按粗粒度取两套中的最优分，Harmonix 用 912 首西方流行曲。指标为 F0.5s（0.5 s 容差命中率）与 F3s（3 s 容差命中率），数值越大越好，用标准工具计算。公平性上，全部方法统一在小节尺度运行，相关块匹配关闭段长惩罚。每组嵌入与数据集组合先在网格内选平均 F0.5s 与 F3s 最优的配置，每数据集单独选优记为乐观潜力，跨数据集统一选优记为部署近似。本次评测不含人工听测，只有边界命中率。

为一次看清深度表示相对传统特征的整体增益，先看三数据集乘 3 种算法的分组柱状图。上排为严格容差 F0.5s，下排为宽松容差 F3s，每组内灰柱为小节时频基线，蓝柱为全部深度模型中的最优者，纵轴为 0 到 1.0 的分数，柱顶标注百分比。图注说明超参按每数据集选优，即乐观条件。沿横轴对比 CBM、Foote 与谱聚类三列，再跨 Harmonix、RWC-Pop 与 SALAMI 三块面板观察差距是否稳定。

[![原论文 Figure 1：Comparison of the best results obtained with deep models and the Barwise TF features (non-deep…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/d1578b79ba01/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/d1578b79ba01/figure-1.png)

*论文图 1：三数据集乘三种切分算法下最优深度嵌入与小节时频基线的边界命中率对比（原论文 Figure 1）。*

图中显示蓝色最优深度柱在全部 9 组条件下均高于灰色基线，没有例外。严格容差下，Harmonix 的 CBM 从 48.28% 升至 55.30%，Foote 从 46.95% 升至 51.99%，谱聚类从 37.24% 升至 44.63%。RWC-Pop 的 CBM 从 61.48% 升至 69.26%，SALAMI 的 CBM 从 40.02% 升至 44.04%。宽松容差下差距收窄但方向不变，如 Harmonix 的 CBM 从 68.84% 升至 73.79%，RWC-Pop 从 76.14% 升至 82.13%。这组对比说明深度表示的上限全面占优，但这是每对组合取最优后的结果。

#### 主表定位与跨文献对比

下表在跨数据集统一选参条件下只用 CBM 切分，给出均值加减标准差，单位为 %。上半为本文评测的深度嵌入与 3 组小节时频基线，中段为文献中线性探测与其他专用模型的已发表分数，下半含本地运行的 All-In-One 与自监督专用模型。符号标记区分修剪、训练集泄漏与事后最优选择。阅读时先看同列方向，F 值越大越好，再看标准差是否掩盖均值差距。

| Deep Model | HARMONIX F0.5 F3 | RWCPOP F0.5 | F3 | SALAMI F0.5 | F3 |
| --- | --- | --- | --- | --- | --- |
| AudioMAE | 31.75± 18.21 56.92 ± 18.46 | 38.62 ± 16.19 | 59.63 ± 18.01 | 25.86 ± 12.98 | 43.51 ± 15.76 |
| CLAP | 49.32± 21.38 69.23 ± 17.26 | 61.60 ± 17.98 | 77.84 ± 17.01 | 35.18 ± 16.70 | 51.72 ± 17.32 |
| Discrete | 50.28± 20.52 70.74 ± 16.02 | 62.78 ± 16.98 | 78.04 ± 15.27 | 35.01 ± 16.74 | 50.51 ± 17.72 |
| CoDiCodec |  |  |  |  |  |
| Continuous | 53.00± 20.70 72.64 ± 16.34 | 67.10 ± 18.25 | 80.34 ± 15.11 | 36.54 ± 17.31 | 51.73 ± 17.55 |
| DAC | 24.10± 19.38 47.08 ± 21.57 | 34.37 ± 16.83 | 54.43 ± 19.45 | 25.59 ± 13.17 | 42.87 ± 15.71 |
| Audio space | 52.05± 18.79 70.48 ± 14.30 | 65.14 ± 13.77 | 75.79 ± 12.70 | 36.02 ± 16.88 | 49.29 ± 17.95 |
| M2D |  |  |  |  |  |
| Multimodal | 50.90± 21.50 70.59 ± 17.22 | 65.14 ± 15.97 | 80.79 ± 15.42 | 36.10 ± 17.24 | 52.58 ± 17.71 |
| MATPAC++ | 55.30± 20.83 73.79 ± 15.75 | 69.26 ± 16.42 | 82.13 ± 14.88 | 38.90 ± 17.66 | 53.74 ± 17.74 |
| MERT | 52.43± 19.25 70.11 ± 14.98 | 64.53 ± 15.41 | 77.14 ± 13.79 | 36.81 ± 16.80 | 49.52 ± 17.98 |
| Audio space | 51.97± 18.66 69.67 ± 14.62 | 65.92 ± 13.99 | 78.17 ± 13.06 | 35.68 ± 16.89 | 48.73 ± 17.70 |
| MuQ |  |  |  |  |  |
| Multimodal | 45.41± 20.40 67.94 ± 17.27 | 62.46 ± 16.57 | 79.34 ± 14.93 | 33.95 ± 15.73 | 51.30 ± 16.97 |
| MusicFM | 51.55± 18.18 70.52 ± 13.86 | 59.66 ± 11.58 | 71.50 ± 11.35 | 38.37 ± 16.02 | 51.95 ± 16.88 |
| Barwise TF baselines |  |  |  |  |  |
| Foote | 46.95± 19.18 72.39 ± 14.63 | 57.50 ± 13.70 | 71.41 ± 13.72 | 36.96 ± 15.67 | 52.87 ± 16.98 |
| LSD | 37.41± 16.07 65.21 ± 14.24 | 48.17 ± 12.73 | 67.48 ± 14.68 | 33.70 ± 12.61 | 52.51 ± 14.65 |
| CBM | 48.28± 17.56 68.84 ± 13.25 | 58.51 ± 12.60 | 71.27 ± 11.71 | 40.02 ± 14.76 | 55.98 ± 15.16 |
| Literature results |  |  |  |  |  |
| AudioMAE scores from [16] | 36.95 58.11 | - | - | - | - |
| CLAP scores from [16] | 29.21 46.60 | - | - | - | - |
| DAC scores from [16] | 19.10 39.63 | - | - | - | - |
| MERT scores from [16] | 42.23 60.99 | - | - | - | - |
| MusicFM scores from [16] | 49.76 63.91 | - | - | - | - |
| Salamon et al. [9] | 45.74 68.84 | - | - | 33.78 | 55.65 |
| Wang et al. [10] | 49.7 73.8 | - | - | - | - |
| Buisson et al. (supervised) [14]⋆ | 56.8† 71.7† | 58.5† | 75.0† | - | - |
| from [13] | 66.0† - | - | - | - | - |
| All-In-One [13] |  |  |  |  |  |
| run locally | (Not reported - train/test leakage) | 71.10 ± 14.28 | 80.07 ± 11.01 | 47.75 ± 16.62 | 60.06 ± 15.30 |
| Buisson et al. (SSL) [11]⋆‡ | 48.5 80.8 | - | - | 39.8 ± 16 | 70.1 ± 17 |

主表显示 MATPAC++ 在本文方法中居首，Harmonix 的 F0.5s 为 55.30 ± 20.83 与 F3s 为 73.79 ± 15.75，RWC-Pop 为 69.26 ± 16.42 与 82.13 ± 14.88，SALAMI 为 38.90 ± 17.66 与 53.74 ± 17.74。与线性探测相比提升显著，CLAP 从 29.21% 升至 49.32%，MERT 从 42.23% 升至 52.43%，说明小节处理加相关块匹配更能挖出结构信息。专用模型仍领先，Buisson 自监督在 Harmonix 的 F3s 达 80.8%，All-In-One 在 RWC-Pop 达 71.10% 与 80.07%。标准差普遍超过 10 个百分点，SALAMI 整体偏低且基线 CBM 反超全部深度模型。

### 模型排序、下游算法差距与修剪对分数的挤压

#### 九模型排序与切分算法分工

为看清 9 个模型内部的排序与下游算法的贡献，看按平均分降序排列的热图。左块为 F0.5s，右块为 F3s，列为 Harmonix、RWC-Pop 与 SALAMI，行从 MATPAC++ 到 DAC，基线行以红色标出。每个单元格标注百分比与上标，上标 C 代表相关块匹配，上标 F 代表棋盘核，右侧色标从深蓝到亮黄表示 0% 到 100%。超参仍为每数据集选优。先看行间颜色深浅，再看上标分布是否集中于某一种算法。

[![原论文 Figure 2：Best results obtained with all deep learning models, and their best downstream segmentation…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/d1578b79ba01/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/d1578b79ba01/figure-2.png)

*论文图 2：九个模型按平均分降序的热图对比，标注最优切分算法与跨数据集分数（原论文 Figure 2）。*

图中显示 MATPAC++ 居首，M2D 多模态与 CoDiCodec 连续空间紧随其后。约三分之一的模型与一个多模态空间被基线反超，AudioMAE 在 Harmonix 仅 31.75% 与 56.92%，DAC 更低至 24.55% 与 47.69%，说明通用预训练目标不一定对齐结构属性。音乐专用模型表现中等偏下，MERT、MusicFM 与 MuQ 音频空间均未进入前三。离散空间弱于连续空间，CoDiCodec 离散明显低于连续。下游方面，相关块匹配在 36 组中的 33 组最优，棋盘核偶有反超，谱聚类整体偏弱。原文推测谱聚类偏弱源于小节同质性假设与条纹检测的错位，而非算法本身无法处理深度嵌入。多模态与单模态互有胜负，没有一致优势。

#### 修剪条件挤掉的虚高分数

下表聚焦修剪的影响，对比 MATPAC++、小节时频结合相关块匹配与 All-In-One 在 3 种标注处理下的分数。无修剪保留首尾边界，有修剪去掉首尾段，双重修剪先去掉文件首尾静音再修剪到有效信号边界。Harmonix 因标注默认不含系统性静音，修剪即视为双重修剪。表格保留原始全部行列与数值，单位为 %，短横表示该条件未报告。先看同方法纵向掉分，再看方法间排序是否变化。

|  | Method | HARMONIX F0.5 F3 | RWCPOP F0.5 | F3 | SALAMI F0.5 | F3 |
| --- | --- | --- | --- | --- | --- | --- |
|  | No trimming | 55.30± 20.83 73.79 ± 15.75 | 69.26 ± 16.42 | 82.13 ± 14.88 | 38.90 ± 17.66 | 53.74 ± 17.74 |
| MATPAC++ |  |  |  |  |  |  |
|  | Trimming | − − | 65.39 ± 18.48 | 79.87 ± 16.83 | 30.05 ± 19.51 | 47.12 ± 19.70 |
|  | Double trimming | 54.27± 23.35 70.96 ± 17.83 | 65.04 ± 21.67 | 77.88 ± 19.10 | 28.20 ± 22.21 | 43.33 ± 21.93 |
| Barwise TF | No trimming | 48.28± 17.56 68.84 ± 13.25 | 58.51 ± 12.60 | 71.27 ± 11.71 | 40.02 ± 14.76 | 55.98 ± 15.16 |
| CBM | Trimming | − − | 53.18 ± 14.33 | 67.59 ± 13.26 | 28.80 ± 16.78 | 47.65 ± 17.98 |
|  | Double trimming | 45.55± 19.79 65.10 ± 15.14 | 51.00 ± 16.67 | 64.08 ± 15.09 | 25.68 ± 19.78 | 42.38 ± 21.67 |
|  | No trimming | (Not reported - train/test leakage) | 71.10 ± 14.28 | 80.07 ± 11.01 | 47.75 ± 16.62 | 60.06 ± 15.30 |
| All-In-One [13] |  |  |  |  |  |  |
|  | Trimming | − − | 67.13 ± 16.22 | 77.27 ± 12.59 | 37.50 ± 19.46 | 52.23 ± 18.00 |
|  | Double trimming | − − | 65.30 ± 18.00 | 74.61 ± 13.89 | 32.70 ± 24.03 | 46.73 ± 22.74 |

数据呈现一致掉分，Harmonix 影响较小，MATPAC++ 双重修剪后 F0.5s 为 54.27 ± 23.35 与 F3s 为 70.96 ± 17.83，仅小幅回落。RWC-Pop 与 SALAMI 掉分严重，小节时频结合相关块匹配在 SALAMI 的 F0.5s 从 40.02 ± 14.76 降至 28.80 ± 16.78 再至 25.68 ± 19.78，All-In-One 在 SALAMI 从 47.75 ± 16.62 降至 37.50 ± 19.46 再至 32.70 ± 24.03。首尾平凡边界与文件静音段会奖励无信息命中，造成虚高。原文据此主张把修剪乃至双重修剪作为未来评测默认。缺失的消融是时间维平均与保留时序的对比，以及谱聚类参数高方差的系统分析，后者仅指向补充材料。

### 结论成立的前提、未验证条件与复现边界

结论依赖若干未被充分检验的假设。下拍估计的准确性直接决定小节切分质量，若 Beat This! 在变拍或非西方节拍上漂移，嵌入序列将整体错位。小节同质性假设在西方流行上成立，但在古典、爵士或实验音乐中的适用性未经验证。本文只输出单层级边界，不做段落命名，也不输出层次化多粒度结果，与自监督专用模型的层次事后最优输出不在同一评价尺度上比较。

最强数字成立的代价需要讲清。每数据集选优属于事后最优，给出的是潜力上限而非部署性能，跨数据集选优仍看过全部数据集，只是近似部署。Buisson 自监督按每轨最优层级报告，真实差距比原始分数更小。All-In-One 为全监督并使用源分离茎，输入成本与训练成本均高于免训练嵌入。所有主表标准差普遍超过 10 个百分点，均值差距常被方差淹没，SALAMI 上传统方法反而反超部分深度模型，说明优势并非普遍成立。

复现边界分三件事说明。论文正文给出了复现仓库链接与各模型的官方仓库及 Hugging Face 检查点名称，包括 AudioMAE、CLAP、DAC、MERT 与 MuQ 的具体检查点，以及 CoDiCodec、M2D、MATPAC++ 与 MusicFM 的官方地址。本次第三方可达性检查显示这些链接可达，但证据类型均为第三方提及，不能据此断言作者已开源或权重可直接下载。系统能否一键运行、环境与说明文件是否完备，原文未提供可验证信息。超参敏感性细节指向补充材料，本次输入未包含。

工程选型上，若追求零标注快速验证，小节级 MATPAC++ 连续嵌入加相关块匹配是当前免训练组合中最稳的选择，在 RWC-Pop 上已接近全监督水平。若追求极限精度，专用自监督或全监督仍领先，未来可把小节处理与相关块匹配迁移到专用模型以缩小 F0.5s 差距。评测层面，建议默认采用修剪乃至双重修剪，避免首尾平凡边界虚增分数。本文未提供试听页，无法对照听感，阅读时应以边界命中率与方差为准，不外推到主观结构质量。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露统一采样率、帧长、步长、通道数与嵌入维度，仅说明按小节切块后取最后一层隐表示并在时间维平均得到每小节一个向量，自相似用径向基函数与余弦两种相似度，谱聚类自算亲和矩阵，DAC 检查点名称含 44 kHz 但未说明重采样流程，前瞻延迟、RTF 与显存开销原文未披露
- **训练与评测数据**：无模型训练阶段，所有深度模型冻结使用，评测用 RWC-Pop 的 100 首流行曲 MIREX10 标注，SALAMI 的 884 首双标注曲目取粗粒度最优分，Harmonix 的 912 首西方流行曲，预训练语料规模与语种划分原文未披露
- **算力与训练耗时**：无模型训练阶段故无训练硬件与步数耗时报告，推理硬件型号与数量原文未披露，下游网格搜索与矩阵计算的耗时原文未披露
- **核心超参数与配置**：无优化器学习率与批大小，冻结推理，网格搜索覆盖棋盘核尺寸与中值滤波取 8、12 与 16，谱聚类数取 4、6、8、9、10、11、12、13、14 与 16 且中值滤波等于聚类数，相关块匹配对比完整核与 7 频带核并关闭段长惩罚，自相似对比径向基函数与余弦
- **推理速度与部署开销**：原文未披露 RTF、延迟、吞吐、显存与参数量，推理为离线整曲计算完整自相似矩阵，无流式分块与自回归采样步数报告
- **开源产物与协议状态**：论文正文列出复现仓库链接与各模型官方仓库及 Hugging Face 检查点名称，第三方检查显示这些链接可达，但证据类型为第三方提及，未确认维护者身份与权重下载可用性，说明文件覆盖与一键运行能力原文未提供可验证信息
- **附录与补充材料要点**：正文提及补充材料含超参影响与谱聚类参数高方差分析，本次输入未包含补充材料全文，附录证明许可限制与失效案例原文未披露

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.5/10** | 创新 6.3/10 | 技术严谨 6.5/10 | 实验充分 7.4/10 | 清晰度 6.6/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 6.7/10 | 工程/实践 5.5/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24024236`
- 会议来源：[官方记录](https://zenodo.org/records/24024236) · [官方 PDF](https://zenodo.org/api/records/24024236/files/Paper_171.pdf/content)
- DOI：`10.5281/zenodo.24024236`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在Harmonix与RWC-Pop上MATPAC++免训练超越传统基线并大幅优于线性探测，CLAP从29.21%升至49.32%。

- 核心优势：提出修剪与双重修剪对照量化平凡边界虚高，SALAMI上MATPAC++从38.90%降至28.20%证据扎实。

- 核心优势：冻结9模型覆盖掩码建模编解码对比三类并系统对照Foote/LSD/CBM，CBM在36组中33组最优且保留负结果。

- 主要短板：各表标准差多在11%至22%之间却未报告显著性检验，且SALAMI取双标注最优可能抬高绝对值。

- 主要短板：RBF与余弦具体参数未披露且超参影响细节指向未提供的补充材料，下拍点版本与静音判定阈值亦缺失。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
