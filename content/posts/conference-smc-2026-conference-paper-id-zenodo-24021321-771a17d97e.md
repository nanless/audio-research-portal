---
title: "SCORE-INFORMED TRANSFORMER FOR REFINING MIDI VELOCITY IN AUTOMATIC PIANO TRANSCRIPTION"
date: 2026-11-28
draft: false
description: "针对已有对齐乐谱却缺少可靠力度标注时的钢琴力度估计，本文提出可外挂的轻量 Transformer 残差修正模块来复用已有转录系统的力度分支，仅用 MAESTRO 训练就在 SMD 上把平均绝对误差降至 8.0 并保持对时间错位的稳健，代价是增加约 1 M 参数并依赖已知音符位置。"
tags: ["Transformer", "音乐", "MIDI力度估计", "音乐转录"]
categories: ["smc-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "借助乐谱修正钢琴转录中的 MIDI 力度"
paper_digest_original_title: "SCORE-INFORMED TRANSFORMER FOR REFINING MIDI VELOCITY IN AUTOMATIC PIANO TRANSCRIPTION"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24021321"
paper_digest_workbench_source_sha256: "f759034a7db897b03a53eb50d669fc8cb2a85bcfcb27c6028dc1fc22d99ad599"
paper_digest_workbench_record_url: "https://zenodo.org/records/24021321"
paper_digest_workbench_pdf_url: "https://zenodo.org/api/records/24021321/files/Paper_38.pdf/content"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "MIDI力度估计"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对已有对齐乐谱却缺少可靠力度标注时的钢琴力度估计，本文提出可外挂的轻量 Transformer 残差修正模块来复用已有转录系统的力度分支，仅用 MAESTRO 训练就在 SMD 上把平均绝对误差降至 8.0 并保持对时间错位的稳健，代价是增加约 1 M 参数并依赖已知音符位置。"
paper_digest_reader_sections: [{"heading":"已有乐谱时力度估计要解决什么矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"外挂修正模块如何区别于早期特征融合","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从对数梅尔谱到残差修正的张量走向与编码器结构","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"混合损失与训练配置如何组织公平对比","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"跨数据集评测中修正模块带来多大增益","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"乐谱特征选择与时间错位如何影响泛化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论成立的前提代价与复现核对","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"HE, Zhanhong"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"TOGNERI, Roberto"},{"affiliations":["机构信息未能从会议 PDF 纯文本可靠映射"],"name":"HUANG, David"}]
paper_digest_abstract_sha256: "68113864a14849df17745901bf4a211af9f2b4af7c06c78d73ace1dec8d89951"
paper_digest_sidecars: {"citation.bib":{"sha256":"9987ec3d094e1232c69f5b3090b203eaab168da01be9e1dbcb1875b63f4728e2","url":"/audio-research-portal/client/papers/2026-11-28/conference-771a17d97ef5bd4c11e5e714/citation.bib"},"citation.json":{"sha256":"d688682d1205a2ed10464c7e284a5769db435595a019df5ec8a95ae282bbccbb","url":"/audio-research-portal/client/papers/2026-11-28/conference-771a17d97ef5bd4c11e5e714/citation.json"},"citation.ris":{"sha256":"8666ad44cfbf7cfe4e242d8b9b77ce7361b3404f01469c01488ef8f9ecaef32b","url":"/audio-research-portal/client/papers/2026-11-28/conference-771a17d97ef5bd4c11e5e714/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"91813072484379de74f64806331893d7cceacfb010792407c0e55edac2dc5e7e","url":"/audio-research-portal/client/papers/2026-11-28/conference-771a17d97ef5bd4c11e5e714/rethink-context.json"}}
paper_digest_paper_id: "conference:smc:2026:conference-paper-id:zenodo-24021321"
paper_digest_source_kind: conference
paper_digest_conference_id: "smc-2026"
paper_digest_conference_name: "smc-2026"
paper_digest_doi: "10.5281/zenodo.24021321"
paper_digest_conference_doi: "10.5281/zenodo.24021321"
paper_digest_conference_record_url: "https://zenodo.org/records/24021321"
paper_digest_conference_pdf_url: "https://zenodo.org/api/records/24021321/files/Paper_38.pdf/content"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "8ade169f5912cc1ee8972b7d450a0b3d90e3ee0d15e60f8b215a7d9838532cfc"
paper_digest_api_reader_plan_sha256: "699bb5f9817d78b59fdb84138dca65a36d9cca664ee6d0633a4bf5f1ba3a0ce2"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "3ca698d1b6d688de4ef2fe01d4f7b3a2434a541bb6a83dc48c2fed49a5253471"
paper_digest_api_reader_source_table_count: 1
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "5a44e628af4cd93aa2375d76ee095210b87a5b613482fa5918f8611c43850b61"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1c210b391c54c2b213609ca908b42edb2757180218ea282f2ddaa1d0ca87341d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "b1a60d9b75936cf82fa92bba347a798a0169b7be7ec46a136b11077b33f3e010"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"signal","id":"signal.music","label":"音乐"},{"facet":"task","id":"task.midi-velocity-estimation","label":"MIDI力度估计"},{"facet":"task","id":"task.transcription","label":"音乐转录"}]
paper_digest_primary_method: "Transformer"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 借助乐谱修正钢琴转录中的 MIDI 力度

> 英文题目：*SCORE-INFORMED TRANSFORMER FOR REFINING MIDI VELOCITY IN AUTOMATIC PIANO TRANSCRIPTION*

> 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24021321`
> DOI：`10.5281/zenodo.24021321`
> Track：SMC 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://zenodo.org/records/24021321) · [官方 PDF](https://zenodo.org/api/records/24021321/files/Paper_38.pdf/content)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [MIDI力度估计](/audio-research-portal/papers/?concept=task.midi-velocity-estimation)；[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [音乐转录](/audio-research-portal/papers/?concept=task.transcription)
- **研究方法**：[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **信号**：[音乐](/audio-research-portal/papers/?concept=signal.music)

<!--paper-tag-hierarchy-v1:end-->

评分：**6.7/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.7/10 | 工程/实践 5.3/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- HE, Zhanhong：机构信息未能从会议 PDF 纯文本可靠映射
- TOGNERI, Roberto：机构信息未能从会议 PDF 纯文本可靠映射
- HUANG, David：机构信息未能从会议 PDF 纯文本可靠映射

## 📌 核心摘要

**问题与瓶颈：** 乐谱辅助的 MIDI 力度估计以演奏音频与时间对齐的参考乐谱为输入，以每个音符起始处的力度值为输出，用于还原演奏的强弱表现。现有主流路线依赖 FiLM 条件层在音频特征处理阶段融合乐谱信息，需要从零设计专用端到端架构，难以复用已有的钢琴自动转录系统。纯音频转录系统的力度分支易受录音环境与乐器声学特性影响，跨数据集泛化误差较高。实际应用还常面临音频与乐谱时间未完全同步的问题，进一步考验模型对错位的容忍能力。

**核心思路与方法架构：** 与最接近的 FiLM U-Net 从零建模相比，本文的实质增量是保留原有转录系统的力度分支并在其后外挂轻量 Transformer 校正器，只修正起始位置的残差。沿一条 10 秒切段追踪，22.05 kHz 采样音频经 2048 点 FFT、100 FPS、Hann 窗与 229 个梅尔滤波器组得到 1001 × 229 对数梅尔谱，其中 1 秒约对应 100 帧，故 1001 帧约对应 10 秒。力度分支先输出 1001 × 88 的初步力度图，模型内部为 0 至 1 归一化表示，评测时换算至 0 至 127 的 MIDI 尺度计算 MAE 与 STD，图示中 20 至 82 量级整数与右侧 0 / 21 / 42 / 64 / 96 / 127 色条均为该 MIDI 尺度下的显示值。校正模块仅将乐谱起始坐标集合作为变长词元，每个词元融合可学习时间与音高嵌入及该位置的初步力度与乐谱持续特征，经 128 维、2 层、4 头的轻量 Conformer 变体编码器建模上下文后，由线性头预测残差，经 α 为 0.2 的 tanh 有界更新并裁剪至 0 至 1，仅替换起始位置的估计，非起始位置保持不变。

**关键实验与核心代价：** 在 MAESTRO 测试集上，HPT 的 MAE 为 4.6、STD 为 6.1，Score-HPT 最优变体的 MAE 为 3.9、STD 为 4.7，参数量从 4.1 M 变为 5.0 M。在 SMD 数据集上，Score-HPT 与 Score-DynEst 的 MAE 均为 8.0、STD 均为 6.9，低于 FiLM U-Net 的 9.9 与 7.8，也低于 HPT 的 10.0 与 8.8 以及 hFT-Transformer 的 9.9 与 7.3。学习曲线显示 Score-HPT 在 MAESTRO 验证集与 SMD、MAPS 的 10% 预留子集上均优于 HPT，但论文未给出 MAPS 测试集的可核对数字。关键消融显示 MAESTRO 测试表上起始加去起始持续特征最优，起始加帧表现接近，验证曲线上起始加帧略优，差异均不大。代价为增加约 1 M 参数，未进行人工主观听测，评价依赖音符级 MAE 与 STD 客观误差。鲁棒性测试在 ± 0.1 秒至 ± 2.5 秒人工错位下退化较小，原文称 MAE 或 STD 增加约 6 个单位相对 0 至 127 量程偏差很小，微小错位甚至略有改善。

**适用边界与深读导览：** 结论在仅用 MAESTRO 训练集训练且提供时间对齐乐谱的钢琴场景下成立，未覆盖其他乐器与无乐谱场景，长时间训练还会过拟合 MAESTRO 声学而损害跨数据集泛化。论文未提供可试听的音频演示页，效果需以客观误差表为准。欲深究嵌入公式、有界残差与混合损失设计及消融与错位评测细节，可查阅下方方法概述和架构、实验结果与细节详述对应内容。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/zhanh-he/score-informed-amt> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 已有乐谱时力度估计要解决什么矛盾

MIDI 力度记录击键瞬间的强度，决定听感上的强弱与表情起伏。钢琴发声机理特殊，琴键完全按下后手指压力不再改变音色，原声钢琴上无法实现颤音，因此力度被定义在音符起始处，而非随时间变化的响度曲线。准确力度是大规模钢琴数据集、表情渲染与音乐教育反馈的基础，教学与在线档案馆中经常出现有乐谱无力度标注的情形。

任务输入是演奏音频与时间对齐的 MIDI 乐谱，乐谱只提供可靠的音符位置，包含起始与持续帧，不提供可信的力度标签。输出是在每一个已知起始位置上的力度值，评测时只在起始集合上计算平均绝对误差与误差标准差，量程为 0 至 127。帧级平均会让长持续音主导总误差，起始级掩码避免这种时间偏置，更贴近音符级精度要求。

早期方法依赖声压手工测量与统计分析，随后出现受限玻尔兹曼机与非负矩阵分解，证明了机器学习的可行性，但依赖专家定义参数，泛化与部署受限。近年深度学习出现 FiLM 条件与 U-Net 结构，以及双条件扩散模型 DiffVel，在跨数据集上取得进展。与此同时，纯音频转录系统如 HPT 与 hFT-Transformer 也给出有竞争力的力度估计，两条路线逐渐靠拢，促使人们思考能否直接复用已有转录系统。

已有主流路线的瓶颈在于融合位置过早。FiLM 类方法在音频特征处理阶段注入乐谱信息，需要为融合专门设计整体结构，难以迁移到不同主干。纯音频系统对录音环境敏感，跨厅堂泛化会出现系统性偏移，时间错位更会打乱帧级对应。本文提出外挂式修正，把乐谱信息放在转录结果之后再介入，只修正初步力度，既保留原系统，又引入与声学无关的结构线索。

### 外挂修正模块如何区别于早期特征融合

与此前 FiLM 类方法相比，本文改动集中在融合时机与复用方式。早期路线在音频特征处理阶段注入乐谱，需要从零设计专用结构，换主干就要重写网络。外挂路线保留已有转录系统的力度分支，只新增一个轻量 Transformer 修正器，对 HPT 与 HPPNet 与 DynEst 3 种主干采用同一思路，新增参数量级约为 1 M，部署时可直接挂载。

要理解外挂修正与早期融合的本质差异，需要先对照两条通路的箭头走向与汇合位置。上方通路复用完整转录，下方通路在特征阶段提前混合，虚线位置决定复用程度。把握汇合点后再追踪维度变化，脉络会更清晰，下文先给出整体对照，再进入具体张量尺寸。

[![原论文 Figure 1：Comparison between the proposed and previous score-informed MIDI velocity estimation approaches.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/0c2d2dddee29/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/0c2d2dddee29/figure-1.png)

*论文图 1：新旧范式对照，上路复用转录结果再修正，下路在特征阶段提前混合乐谱与音频（原论文 Figure 1）。*

图中上半为提议方法，音频波形进入自动转录模块得到转录估计灰度谱，左侧乐谱 MIDI 经长虚线汇入加号节点，再进入乐谱辅助 Transformer 得到精修估计。下半为此前方法，音频与乐谱 MIDI 虚线共同进入黑色融合块，再进入整体乐谱辅助力度估计模型得到模型估计。前者是后期修正，后者是早期融合，复用程度与改造成本差异正在于此。

完整流程包含 3 段，第一段是与所选转录系统完全相同的力度估计分支，第二段是基于起始标记的 Transformer 修正，第三段是在已知起始处取值并赋给整音符的后处理。训练仅用 MAESTRO 训练集，评测覆盖 MAESTRO 测试集与 SMD 及 MAPS，公平性来自同一输入规格与同一混合损失，增量成本主要来自修正器的参数与计算。

### 从对数梅尔谱到残差修正的张量走向与编码器结构

#### 输入规格与乐谱二值矩阵

信号规格统一为 10 秒分段，波形先归一化，采样率 22.05 kHz，2048 点 FFT，100 FPS，Hann 窗，229 个梅尔带，输入张量为 1001 × 229。乐谱侧光栅化为与转录输出同分辨率的二值矩阵，帧数 \(T = 1001\)，琴键数 \(P = 88\)，分别记起始矩阵与持续帧矩阵，去起始持续帧满足持续减起始关系。非零位置集合分别记为起始集与持续集，用于标记化与损失掩码。

对照图中标注的 1001 帧乘 229 带与 1001 帧乘 88 键两处尺寸，可先把握分段长度与分支维度，再看标记化如何压缩计算量。图中左侧并排给出起始与持续帧示例，中间为三层堆叠的待投影特征，右侧两张数值表分别对应初估计与精修结果，散射回填的对应关系值得细看。

[![原论文 Figure 2：Proposed score-informed MIDI velocity estimation framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/0c2d2dddee29/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/0c2d2dddee29/figure-2.png)

*论文图 2：完整数据流，音频经力度分支得初估计，乐谱二值特征经标记化进入修正器再散射回填（原论文 Figure 2）。*

上路音频经对数梅尔谱进入转录系统的力度分支，得到 1001 × 88 的初步力度图，模型内部取值为 0 至 1 区间，图中数值表显示 20 至 82 量级整数且右侧色条为 0 至 127，这是乘以 127 换算到 MIDI 量程后的显示与评测尺度，并非另一组预测。中路只把起始集合中的位置做成变长标记序列，长度 \(N\) 等于起始点数，每一标记叠加时间嵌入与音高嵌入及初估计力度与可选持续特征的投影。下路经修正器得到精修值再散射回原图，非起始位置保持不变，后处理在起始处取值并赋给整音符。按 100 FPS 折算，1 秒约 100 帧，1001 帧对应约 10 秒分段，不应把 1001 帧误读为 1 秒音频。

#### 轻量编码器与有界残差更新

修正器是精简版 Conformer 风格 Transformer 编码器，维度 \(d = 128\)，共 2 层，4 个注意力头，每个子模块后丢弃率 0.1。单层包含多头自注意力模块、前馈模块与卷积模块，前馈先升至 4 倍维度再回到原维度并使用 SiLU 激活，卷积采用深度可分离与逐点卷积组合，核尺寸分别为 7 与 1，每步均带残差相加与归一化。编码器输出经线性头为每一标记预测一个标量残差，再经双曲正切限幅并乘以系数 \(\alpha = 0.2\)，叠加到初估计后裁剪回 0 至 1 区间，最大单点修正幅度受控。这种设计让修正器只学习乐谱上下文相关的偏差，不重写整体声学估计，也便于在不同主干之间迁移。

### 混合损失与训练配置如何组织公平对比

训练目标沿用前人提出的混合损失，由持续集上的帧级二元交叉熵与起始集上的起始级平均绝对误差相加而成。帧级项对稠密图做整体约束，起始级项只在音符起始处惩罚数值偏差，作者报告这种多尺度监督在预实验中稳定优于仅帧级或仅起始级目标，因此全文采用该形式并省略单目标消融。对每一主干都训练两套模型，一套是独立力度分支基线，另一套是同分支加修正器的乐谱辅助版本，以隔离乐谱信息带来的增益。

优化配置全文统一，训练 120,000 次迭代，批大小 12，随机种子 86，优化器为 Adam，初始学习率 1 × 10-4，每 10,000 次迭代乘以 0.9。硬件为单张 NVIDIA RTX 3090 24 GiB，全部模型只用 MAESTRO 训练集训练，以验证集性能选择最优检查点，再到 SMD 与 MAPS 评测。这种仅单数据集训练的协议刻意放大声学差异，便于检验乐谱结构线索能否缓解过拟合。

后处理严格对应钢琴物理定义，力度只在起始处有意义，预测时取每一已知起始处的力度值并赋给整个音符事件，符合 MIDI 规范。评测同样只在起始集合上计算平均绝对误差与误差标准差，避免持续音在帧级平均中占据过大权重。前人使用的召回率在此不再具区分度，因为基线与修正方法都输出稠密力度图，在全部潜在音符位置非零，召回接近 100%，因此本文优先考察数值精度。

推理为非自回归整段并行修正，一次输入 1001 帧，直接输出同尺寸精修图，无需逐音符自回归采样。原文未披露分块流式方式、前瞻窗口、缓存策略、采样步数、延迟与 RTF 与显存占用，复现时只能按离线整段执行理解，未验证部署条件留待收束部分说明。

### 跨数据集评测中修正模块带来多大增益

评测协议的关键是公平性，所有模型只用 MAESTRO 训练，再到声学环境不同的 SMD 与 MAPS 评测。指标为起始级平均绝对误差与误差标准差，方向均为越低越好，量程 0 至 127。为统一输入，HPPNet 与 DynEst 改用对数梅尔谱而非原有的常数 Q 变换与 Bark 域响度特征，性能本身有所折损，但基线与修正版本共用同一输入，因此增量仍可归因于乐谱修正。下表为 SMD 上的精简对照，保留主要对照与可运行策略。

| Model | MAE ↓ | SMD dataset STD ↓ | # Params |
| --- | --- | --- | --- |
| FiLM U-Net [14] | 9.9 | 7.8 | 8.8 M |
| Score-HPT | 8.0 | 6.9 | 5.0 M |
| Score-DynEst | 8.0 | 6.9 | 14.3 M |
| HPT [16] | 10.0 | 8.8 | 4.1 M |
| hFT-Transformer [33] | 9.9 | 7.3 | 5.5 M |
| Transkun v2 [35] | 13.3 | 11.9 | 13.6 M |

精简表展示行中，Score-HPT 与 Score-DynEst 平均绝对误差同为 8.0，误差标准差同为 6.9，在展示的七行中并列最低。FiLM U-Net 为 9.9 与 7.8，HPT 基线为 10.0 与 8.8，hFT-Transformer 为 9.9 与 7.3，Transkun v2 为 13.3 与 11.9，均高于前两者。Score-HPPNet 为 9.2 与 7.3，相对其基线也有明显下降。原文完整 Table 2（本精简表未列出）还包含 DiffVel 与 FiLM Conv 等误差更高的早期方法，此处不纳入极值比较。参数量上 Score-HPT 为 5.0 M，相对 4.1 M 基线增加约 1 M，代价较小。

#### 域内改进幅度

在 MAESTRO 测试集上，HPT 基线平均绝对误差 4.6，误差标准差 6.1，参数量 4.1 M。挂载修正器后 3 类变体均降至平均绝对误差约 4.0，误差标准差约 4.7 至 4.8，参数量升至 5.0 M。其中起始加去起始持续帧变体整体最好，起始加持续帧变体接近，差异不大。定性上修正器让力度估计更贴合 MIDI 音符起始位置，而非改变整体转录结构。

#### 可视化对照导引

要判断修正是否真正利用乐谱位置，可对照二值参考与两版力度图的深浅分布，重点看深色高力度点是否落在起始竖线处，以及背景弥散竖纹是否减弱。图中纵轴为音高，横轴为时间帧，右侧色条为力度量程，上下四排共享同一时间轴，适合逐列对照。

[![原论文 Figure 4：Velocity estimates from the HPT baseline and the proposed Score-HPT.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/0c2d2dddee29/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/0c2d2dddee29/figure-4.png)

*论文图 4：力度估计可视化对照，上方为二值参考，下方为转录基线与修正后力度分布（原论文 Figure 4）。*

图中从上到下依次为 MIDI 音符帧、MIDI 音符起始、HPT 估计力度、Score-HPT 估计力度。上两排为 0 至 1 二值参考，下两排右侧色条为 0 至 21 至 127 力度。HPT 版本存在较多弥散竖纹，高力度点与起始位置对应松散。Score-HPT 版本深色点更集中在起始点上，背景更干净，右侧密集和弦段的点状结构与第二排起始分布对应更好。两类方法都输出稠密图，因此不用召回率惩罚漏检，只比较数值精度，这一可视化与起始级指标口径一致。

### 乐谱特征选择与时间错位如何影响泛化

#### 训练时长与跨厅堂泛化

学习曲线显示域内与域外走势分离。在 MAESTRO 验证集上平均绝对误差与误差标准差随 120,000 次迭代持续下降，灰色 HPT 基线下降最慢，3 类 Score-HPT 均在其下方。在 SMD 与 MAPS 验证子集上，误差先快速下降，约 20,000 步附近达到谷底，随后缓慢回升，长期训练过拟合 MAESTRO 特定声学并损害泛化。起始加持续帧变体整体略优，但 3 类乐谱特征差异不大，说明起始位置本身已提供主要结构线索。

要评估错位稳健性，需要先看横轴平移秒数与纵轴误差的包络形状，留意对齐虚线处是否为谷底，以及两侧上升是否平缓。图中折线为平均绝对误差，浅带为误差标准差，标注的最低与最高平均绝对误差可直接读出，4 个子图纵轴范围一致，便于跨模型比较退化幅度。

[![原论文 Figure 6：Robustness evaluation on data derived from the SMD dataset, using audio-score misalignments of…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/0c2d2dddee29/figure-6.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/smc-2026/0c2d2dddee29/figure-6.png)

*论文图 6：错位稳健性曲线，横轴为乐谱平移秒数，纵轴为误差，对齐处最低且两侧上升平缓（原论文 Figure 6）。*

4 个子图横轴均为乐谱平移秒数，覆盖 ±0.1 至 ±2.5 秒，纵轴为误差且越低越好。FiLM U-Net 最低平均绝对误差 9.9，最高 13.7。Score-HPT 最低 7.1，最高 12.8。Score-HPPNet 最低 7.6，最高 13.8。Score-DynEst 最低 7.5，最高 13.8。对齐处均为谷底，偏离至 ±2.5 秒增量约 5 至 6，相对于 0 至 127 全量程属于较小绝对偏移。个别小偏移处误差略低于对齐点，作者推测偏移抵消了力度分支预测的模糊性。

评测协议有一处必要修正，前人用偏移后乐谱输入模型，却用未偏移乐谱做后处理，导致预测网格与取值网格错位。本文统一用偏移后乐谱做后处理，在内部时间线上保持一致。在此修正后 FiLM U-Net 的真实稳健性高于原报告数值，但 Score-HPT 在错位条件下仍保持最好。所有模型训练时均未见偏移，只在 SMD 上人工平移评测，因此结论只覆盖全局平移类错位，未覆盖局部节奏伸缩与检谱错误。

缺失的消融同样需要说明，原文未系统报告残差上限系数、层数、注意力头数、卷积核尺寸的敏感性，也未给出帧级与起始级损失权重的消融，只说明多尺度优于单目标而省略细节。乐谱特征仅比较起始、起始加持续帧、起始加去起始持续帧 3 种组合，未测试无起始标记或随机乐谱的负对照，结构线索的下限仍不完整。

### 结论成立的前提代价与复现核对

结论成立依赖两个前提，一是有时间对齐的乐谱且只需位置信息，二是只做力度估计而绕开音符检测。系统直接采用已知起始与持续帧，不解决转录中的音高与边界检出问题。若乐谱本身存在大量错音或缺失小节，修正器依据的标记序列就会出错，本文人工平移实验不能代表这类结构性噪声。钢琴之外的乐器缺乏高保真力度真值，监督训练与评测都难以开展，这是限制向其他乐器迁移的主因。

未验证的部署条件集中在实时性与主观听感。原文未披露因果流式、前瞻延迟、RTF、吞吐与显存占用，整段 1001 帧并行修正的离线形态不能直接推断流式表现。评测只有起始级数值误差，没有人工听测的平均意见分与成对比较，也没有神经代理指标的交叉验证，数值提升能否转化为可感知的表情改善仍待听音确认。跨数据集只覆盖 Disklavier 体系与有限厅堂，极端混响与家用录音条件不在证据范围内。

复现核对需要区分三件事，代码链接、权重下载与开箱运行。论文正文给出代码与预训练模型链接，资源清单将其标为第三方链接且本次可达，但归属未确认为作者资源，因此不宜直接表述为作者已公开，长期可用性需按链接自行核对。数据侧 MAESTRO 与 SMD 及 MAPS 需另行获取并遵循各自许可，训练侧单卡 24 GiB 与 120,000 次迭代及固定种子已披露，具备复现基础，但缺失的延迟与显存数据需自行补测。

工程选型上，若已有可用的转录主干并能获得对齐乐谱，优先考虑这种外挂修正，约 1 M 参数换来域内与跨域的稳定下降，适配成本低于重写融合结构。若没有可靠乐谱，或任务要求纯音频转录，则该框架不适用。跨厅堂部署时应以域外验证选择早停点，避免长期训练过拟合单一录音环境，错位容忍虽高，仍建议先做音频与乐谱同步再估计力度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为 10 秒分段并做波形归一化，采样率 22.05 kHz，2048 点 FFT，100 FPS，Hann 窗，229 个梅尔带，输入张量 1001 × 229，力度图 1001 × 88，对应 88 键钢琴，评估换算到 0 至 127 量程，原文未披露延迟与 RTF
- **训练与评测数据**：仅用 MAESTRO v3.0.0 训练集训练，含 1,276 场 Yamaha Disklavier 演奏超过 200 小时音频与 MIDI，按默认划分选验证最优检查点，在 SMD 与 MAPS 的 60 首录音上评测跨数据集泛化
- **算力与训练耗时**：单张 NVIDIA RTX 3090 24 GiB 训练 120,000 次迭代，批大小 12，随机种子 86，每 10,000 次迭代评测一次并保留验证最优检查点
- **核心超参数与配置**：Adam 优化器初始学习率 1 × 10-4 每 10,000 次迭代乘 0.9，修正器维度 128，共 2 层，4 个注意力头，子模块后丢弃率 0.1，残差上限系数 0.2，损失为帧级二元交叉熵加起始级平均绝对误差
- **推理速度与部署开销**：Score-HPT 参数量 5.0 M 相对 HPT 基线 4.1 M 增加约 1 M，Score-HPPNet 为 1.5 M，Score-DynEst 为 14.3 M，原文未披露延迟与吞吐与显存占用
- **开源产物与协议状态**：论文正文给出代码与预训练模型链接，资源清单将其标为第三方链接且本次可达，归属未确认为作者资源，长期可用性与脚本完整性需按链接自行核对，数据集需另行获取
- **附录与补充材料要点**：原文未设独立附录，关键细节已在正文交代，混合损失沿用前人形式并省略单目标消融，错位评测统一用偏移后乐谱做后处理，未来方向为向其他乐器迁移并借助自监督与迁移学习缓解力度标签稀缺

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**6.7/10** | 创新 6.3/10 | 技术严谨 6.7/10 | 实验充分 7.5/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.7/10 | 工程/实践 5.3/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:smc:2026:conference-paper-id:zenodo-24021321`
- 会议来源：[官方记录](https://zenodo.org/records/24021321) · [官方 PDF](https://zenodo.org/api/records/24021321/files/Paper_38.pdf/content)
- DOI：`10.5281/zenodo.24021321`
- Track：SMC 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在MAESTRO测试集上以直接消融证明校正模块使MAE从4.6降至3.9且STD从6.1降至4.7。

- 核心优势：仅用MAESTRO训练在SMD上以MAE8.0与STD6.9并列最优，低于FiLM U-Net与hFT-Transformer强基线。

- 核心优势：保留原转录力度分支并外挂128维2层4头轻量Conformer变体，仅修正起始残差且在三骨干上通用。

- 主要短板：MAPS仅60首学习曲线无可核对测试数字且全表无显著性检验与逐点错位数值，泛化证据不完整。

- 主要短板：长期训练过拟合MAESTRO声学损害域外泛化且统一对数梅尔使HPPNet与DynEst基线退化，公平性需谨慎解读。

---

[← 返回 smc-2026 论文汇总](/audio-research-portal/posts/conference-smc-2026/)
