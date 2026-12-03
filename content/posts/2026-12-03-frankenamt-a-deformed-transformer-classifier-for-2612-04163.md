---
title: "FrankenAMT: A deformed transformer-classifier for symbolic beat tracking"
date: 2026-12-03
draft: false
tags: [节拍跟踪, 知识蒸馏, 表示探测]
categories: [论文速递]
description: "针对符号拍点跟踪依赖钢琴标签且跨乐器泛化弱的问题，FrankenAMT 把无拍点标签训练的 AMT 生成器第 8 层状态蒸馏为 24.4 M 模型并只用钢琴标签训练轻量分类器，在 24 个数据集上以 SVM 取得拍点 72.5 与下拍点 65.2 的平均 F-measure 超过 PM2S 与 M2BERT，代价是转录音频与鼓组等场景分数仍偏低且在 MAPS 等重叠测试集上未胜出。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.04163"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无拍点标签的生成器状态如何支撑符号拍点跟踪"
paper_digest_original_title: "FrankenAMT: A deformed transformer-classifier for symbolic beat tracking"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.04163v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.04163v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.04163v1.pdf"
paper_digest_primary_task: "节拍跟踪"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.beat-tracking","label":"节拍跟踪"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.representation-probing","label":"表示探测"}]
paper_digest_primary_method: "知识蒸馏"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对符号拍点跟踪依赖钢琴标签且跨乐器泛化弱的问题，FrankenAMT 把无拍点标签训练的 AMT 生成器第 8 层状态蒸馏为 24.4 M 模型并只用钢琴标签训练轻量分类器，在 24 个数据集上以 SVM 取得拍点 72.5 与下拍点 65.2 的平均 F-measure 超过 PM2S 与 M2BERT，代价是转录音频与鼓组等场景分数仍偏低且在 MAPS 等重叠测试集上未胜出。"
paper_digest_reader_sections: [{"heading":"符号演奏转谱为何先要找回节拍网格","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从 MIDI 音符到拍点时刻的推理与蒸馏流程","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"第 8 层状态与 24.4 M 蒸馏模型的训练目标","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"钢琴 8 集上的评测口径与主结果","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"非钢琴 16 集上的泛化优势与代价","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分类器与后处理变体的消融归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Atomic Intelligence, Zagreb, Croatia"],"name":"Marin Jezidžić"},{"affiliations":["University of Zagreb, Faculty of Science, Department of Mathematics, Zagreb, Croatia","Ruđer Bošković Institute, Division of Computing and Data Science, Zagreb, Croatia"],"name":"Matej Mihelčić"}]
paper_digest_abstract_sha256: "3334bb5c0dfc78c39a223daa92b77dbaf504ed168efa0240d5d98108953ba451"
paper_digest_sidecars: {"citation.bib":{"sha256":"6a7bd53f3793173a1a4f0599e6df43bcf68f124ac14c1258022855ca21699456","url":"/audio-research-portal/client/papers/2026-12-03/2612-04163/citation.bib"},"citation.json":{"sha256":"77fd6bab5420e294ce60e8c14bd0ea98f5d4dc39b4055661fc1eff1d5bbdbeeb","url":"/audio-research-portal/client/papers/2026-12-03/2612-04163/citation.json"},"citation.ris":{"sha256":"01cd420e6367f53355d49a5129de43c7335ced2c0cc2f4c80d5d75e0a3fdc911","url":"/audio-research-portal/client/papers/2026-12-03/2612-04163/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d8af7599cde7cfde0361fa73a38ff70a750a800f7c146efdf43edd941b111fdb","url":"/audio-research-portal/client/papers/2026-12-03/2612-04163/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1d52a373292cabe0670de8af0527fd6cc008e2399e5f5333d8097618de266d21"
paper_digest_api_reader_plan_sha256: "c2d9422277bb34bdd688e6677f98755ba2721a14519fafa4e21a09cc830b61b6"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "4398e66ea5ad626e7db905a89f87d00550e33ac7d2c664def49ab5300e405bb0"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 1
paper_digest_api_reader_structured_artifacts_sha256: "8904c1d6320c605b2302c8a26ba2467c64aecf3e987c0827efa0cf9f26c53f60"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "acb8d6cd68267dbe92759985c00e0c0fb2ac60a13edef9c0c6a0756d2ac042b3"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4c2a820c47e78c891b781484c18826afca9f78dc477ec6ba421d5815d70660f4"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 无拍点标签的生成器状态如何支撑符号拍点跟踪

> 英文题目：*[FrankenAMT: A deformed transformer-classifier for symbolic beat tracking](https://arxiv.org/abs/2612.04163v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音乐分析](/audio-research-portal/papers/?concept=task.music-understanding) → [节拍跟踪](/audio-research-portal/papers/?concept=task.beat-tracking)
- **研究方法**：[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[表示探测](/audio-research-portal/papers/?concept=method.representation-probing)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.6/10 | 技术严谨 6.5/10 | 实验充分 7.9/10 | 清晰度 7.1/10 | 影响力 6.6/10 | 开源 0.0/10 | 可复现 6.0/10 | 工程/实践 4.9/10


## 👥 作者与机构

- Marin Jezidžić：Atomic Intelligence, Zagreb, Croatia
- Matej Mihelčić：University of Zagreb, Faculty of Science, Department of Mathematics, Zagreb, Croatia；Ruđer Bošković Institute, Division of Computing and Data Science, Zagreb, Croatia

## 📌 核心摘要

**问题与瓶颈：** 符号拍点跟踪的输入为演奏 MIDI，每个音符仅有以秒计的起始时间，没有拍点与小节线位置，输出为拍点与下拍点时刻序列，用于将演奏对齐到节拍网格。演奏者会改变速度并提前或滞后触键，拍点间隔并不均匀，固定速度网格难以直接适用。现有主流路线如 PM2S 卷积循环网络与 M2BERT 预训练编码器均依赖带拍标签的钢琴演奏训练或微调，在钢琴集上尚可，但在吉他、弦乐、合唱、鼓与转录音频上平均下降明显，且深层微调易丢失预训练中的节律信息。

**核心思路与方法架构：** 与最接近基线相比，本文保留生成器表征但不微调其深层，而是冻结 Anticipatory Music Transformer 中间态并在无拍标签下蒸馏，之后只用钢琴标签训练轻量逐音符分类器，推理沿用 PM2S 后处理以保证可比。单条样本流为 MIDI 文件经 AMT 分词器转为每音符 3 个词元，包含起始时间、时长与乐器音高，起始时间量化到 10 ms，窗口至多 335 个音符加 1 个起始词元且跨度不超过 100 s，相邻窗口错开 167 个音符，所有音符统一使用钢琴编码。每个音符取第 8 个块后经层归一化的 1024 维状态作为表征，蒸馏模型以 8 个块、宽度 480 与 8 个注意力头共 24.4 M 参数拟合该状态，替代原前 8 个块的 158 M 参数，分类器只学习拍点与下拍点二分类，骨干训练全程不使用拍标签。

**关键实验与核心代价：** 在 24 个数据集平均上，蒸馏模型加 SVM 分类器拍点 F-measure 为 72.5，下拍点为 65.2，高于 PM2S 的 65.0 和 45.5，也高于微调 M2BERT 的 64.2 和 58.1。钢琴 8 集平均为 76.6 和 71.3，高于 PM2S 的 74.2 和 58.3 以及 M2BERT 的 73.8 和 69.2，非钢琴 16 集平均为 70.5 和 62.1，高于 PM2S 的 60.4 和 39.1 以及 M2BERT 的 59.4 和 52.6。关键消融显示蒸馏几乎无损，生成器直接加 SVM 在钢琴 8 集为 76.9 和 71.3，与蒸馏的 76.6 和 71.3 接近，而在 PDMX 旋律上蒸馏低 4.2 和 8.4。增强、去因果掩码与动态贝叶斯网络后处理均使平均下降，如加动态贝叶斯网络后 SVM 平均为 68.3 和 58.3，低于基线的 72.5 和 65.2，压缩代价主要在个别旋律集显现。

**适用边界与深读导览：** 结论成立前提是分类器仅用钢琴标签训练，所有方法共享同一后处理并以 70 ms 容差评分且前 5 s 不计分，在 MAPS 等与训练重叠的钢琴集上本文方法拍点仍低于已发布 PM2S 权重与 M2BERT，在转录音频 Ballroom 与 GTZAN 上分数仅为 47.8 和 42.4 以及 41.8 和 30.2。本文方法与 M2BERT 全程未使用音符力度，PM2S 在有力度集使用力度而在 7 个无力度集接收常数值。欲深究蒸馏损失中均值方差标准化的作用与四步后处理的插入逻辑可查阅方法概述和架构，跨乐器细分与增强组合的退化细节可查阅实验结果。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/york135/M2BERT> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 符号演奏转谱为何先要找回节拍网格

演奏 MIDI 只记录每个音符以秒为单位的开始时间，不保存拍点与小节线位置，而记谱与节奏分析需要把音符放回节律网格。拍点跟踪要输出拍点时刻，下拍点跟踪要输出小节起始时刻，两者都以时间为单位评价。难点在于演奏者会改变速度，也会把音符提前或推迟，拍点并不等距分布。输入是按开始时间排序的音符序列，输出是拍点时间序列与下拍点时间序列，正确判定允许 70 ms 误差并剔除每段前 5 s。

已有符号跟踪路线都依赖拍点标签。PM2S 用卷积循环网络从钢琴演奏音符预测拍点与下拍点，M2BERT 先在符号音乐上预训练编码器再用 PM2S 训练集微调，另有编码器解码器把 MIDI 词元翻译为拍点标注。这些方法主要在钢琴上训练，公开评测多集中在一个钢琴测试集或 4 个数据集，跨吉他、弦乐、合唱、合奏、鼓组与转录音频的泛化能力缺少统一度量。统一后处理与统一容差成为公平比较的前提。

本文检验无拍点标签训练的音乐生成器是否已蕴含节拍信息。Anticipatory Music Transformer 在 Lakh MIDI 上为补全任务训练，从未见过拍点标签，作者在每层状态上训练同一种逐音符分类器并用验证 AUC 探测，发现第 8 层附近最易分开拍点音符与下拍点音符。这呼应语言模型中间层在下游任务更优的发现，也对应语音中先无标签学表示再加少量标签的配方。做法是冻结生成器前 8 层，把其状态蒸馏到小模型，再只用钢琴标签训练轻量分类器。

评测覆盖 24 个数据集，其中 8 个为钢琴，16 个为吉他、单旋律、弦乐、合唱、乐队合奏、鼓组与转录音频，所有模型输出都用同一套后处理解码为时刻并用同一 F-measure 计分。蒸馏模型加 SVM 分类器在 24 集上取得拍点 72.5 与下拍点 65.2 的均值，超过 PM2S 的 65.0 与 45.5 以及 M2BERT 的 64.2 与 58.1。压缩把主干从 158 M 降到 24.4 M，在钢琴 8 集上几乎保持生成器直接分类的 76.9 与 71.3。

### 从 MIDI 音符到拍点时刻的推理与蒸馏流程

与最近基线相比，实质增量不在分类器加深，而在表示来源与训练边界。表示来自无拍点标签的 AMT-medium 生成器前 8 层，参数冻结后蒸馏为 8 块的小模型，分类器只在 PM2S 的钢琴标签上训练。信号规格是符号域而非波形，时间量化为 10 ms，窗口跨度至多 100 s，上下文至多 1,024 个词元。目标是从音符直接得到拍点时刻与下拍点时刻，不使用音符力度作为输入。

以一个窗口为例按序追踪张量流。第一步把 MIDI 音符按开始时间、时长与乐器音高排序，统一使用钢琴编码，每音符展为 3 个词元并加入 1 个起始词元，至多 335 个音符仍在 1,024 个词元上下文内，相邻窗口错开 167 个音符。第二步蒸馏模型输出每个音符 1,024 个值的状态向量，宽度从生成器的 1,024 降到 480 再经线性层映射回 1,024。第三步两个二分类器分别给出拍点概率与下拍点概率。第四步后处理经阈值筛选、140 ms 合并与空隙补拍得到时刻。第五步同一后处理也用于 PM2S 与 M2BERT 以保证可比。

为一次看清推理与训练的边界，下面流程图把上下两栏对照摆放，上栏是从音符到时刻的推理主路径，下栏是不用拍点标签的蒸馏训练。阅读时先沿上栏箭头看模块串联，再看下栏教师状态与学生预测如何对齐，最后对照右侧图例中数据、未训练与已训练颜色的含义，注意每音符状态维度与分类器输入的对应关系。

[![原论文 Figure 1：Flow graph.](https://arxiv.org/html/2612.04163v1/figures/tracker_flow_v7.png)](https://arxiv.org/html/2612.04163v1/figures/tracker_flow_v7.png)

*论文图 1：上为推理下为蒸馏的拍点跟踪流程与训练冻结边界对照（原论文 Figure 1）。*

像素显示上栏依次为 MIDI 音符钢琴卷帘、蒸馏模型 8 块 24.4 M、每音符 1,024 个值的状态矩阵、在钢琴上训练的分类器、每音符拍点与下拍点概率柱状图、含阈值合并与补拍的后处理、标有拍点与下拍点竖线的时刻图。下栏左侧同一 MIDI 音符在无拍点标签条件下分两路进入 AMT-medium 第 1 至 8 块 158 M 与蒸馏模型，第 9 至 24 块标注为未使用，教师状态与预测状态之间标注最小化 MSE。右侧图例用灰色表示数据，浅蓝色表示未训练，橙色表示已训练。

推理执行保持因果约束，生成器注意力只能看到当前与过去音符，SVM 逐音符判决不看未来，双向 GRU 则能利用后文。后处理分四步，先以 6 s 窗口内最高拍点概率的 0.5 倍筛选拍点，下拍点用 12 s 窗口同理，再把 140 ms 内保留音符合并为中点时刻，无拍点支撑的下拍点补为拍点，最后按局部中位间隔的约 2 倍、3 倍或 4 倍插入等距拍点并用动态规划补 0 至 3 拍。PM2S 需要力度输入，7 个无力度数据集只能给常数值。

### 第 8 层状态与 24.4 M 蒸馏模型的训练目标

层选择用同一 XGBoost 逐音符分类器在全部 25 层上探测，以 PM2S 验证集 219 场演奏的验证 AUC 为准。AMT-medium 在嵌入层拍点 0.52 与下拍点 0.54，4 块后升到 0.88 与 0.91，第 8 层达 0.92 与 0.95，最高分别在第 7 层与第 9 层，末层回落到 0.90 与 0.94。AMT-small 选第 7 层，AMT-large 选第 9 层，Moonbeam 则持续上升到第 14 层最高。在 MOSA、KRAISLER 与 Gangqinpu 三集上，同分类器下 AMT-small 得 75.7 与 73.6，AMT-medium 得 76.0 与 75.4，AMT-large 得 77.6 与 75.9，Moonbeam 得 69.5 与 66.3。

蒸馏模型把教师前 8 块的 158 M 参数压缩到 24.4 M，自身为 8 块宽度 480 与 8 个注意力头的变换器，沿用 AMT 词表。稳定训练引入查询与键的层归一化，开始时刻嵌入做 64 秩分解以节省参数，末端线性层映射回 1,024 维。模型从零训练，教师在随机变速窗口上计算目标，学生复现该目标，全程不使用拍点标签。蒸馏后在 8 个钢琴集上 SVM 得 76.6 与 71.3，与生成器直接分类的 76.9 与 71.3 基本持平，最大差距在 PDMX 旋律集为 4.2 与 8.4。

蒸馏损失目标是复现标准化后的教师状态。记 \(s_{n,d}\) 为生成器在第 \(n\) 个音符第 \(d\) 维的状态，\(\hat{z}_{n,d}\) 为蒸馏模型对应输出，\(\mu_{d}\) 与 \(\sigma_{d}\) 为该维在训练批上的均值与标准差，\(N\) 为一批音符数，\(D\) 为 1,024。先对教师状态逐维标准化，再求两者的均方误差，标量损失无量纲。该设计平衡不同维度的量级差异，避免大方差维度主导梯度。

\[\mathcal{L}=\frac{1}{ND}\sum_{n=1}^{N}\sum_{d=1}^{D}\left(\hat{z}_{n,d}-\frac{s_{n,d}-\mu_{d}}{\sigma_{d}}\right)^{2}.\]

直觉上标准化把每维拉到同一尺度，损失即每音符每维相对偏差的平方平均，量级差异不再淹没节拍相关维度。极端时完全复现则损失为 0，偏差增大时损失按平方增长，对大误差更敏感但也更易受离群状态影响。梯度只流向蒸馏模型的可训练权重，生成器前 8 块冻结不更新，复现的 1,024 维状态直接作为下游拍点与下拍点分类器的输入表示，复现质量决定分类上限。

参数冻结边界清晰，158 M 的教师前 8 块只用于生成目标，蒸馏模型以 AdamW 与余弦学习率训练 400,000 步，每批 64 个窗口中 51 个来自 Lakh MIDI 训练划分，13 个来自 MAESTRO 且固定配比。为增强速度鲁棒性，每个窗口随机变速后教师在其上计算目标。分类器阶段在 PM2S 训练集 1,818 场上训练，验证集 219 场选参，SVM 用 8,192 个随机傅里叶特征近似 RBF 核并以合页损失训练 8 个周期，GRU 以二元交叉熵在 512 个音符块上训练。

### 钢琴 8 集上的评测口径与主结果

评测统一为拍点与下拍点时刻的 F-measure，预测落在标注 70 ms 内算正确，每段前 5 s 不计分，数据集分数为样本均值。所有模型输出都经同一套四步后处理，窗口至多 335 个音符并错开 167 个音符。公平性上论文称 PM2S 权重文件共 27.5 M，其中 18.9 M 用于拍点与下拍点，M2BERT 由论文描述的脚本在 PM2S 训练集上微调拍点与下拍点各一个 61.0 M 模型，本文只训练分类器。关于本文蒸馏模型与分类器的获取方式，原文未披露相关记录。

#### 评测口径与曲线读法

下面曲线图上排为 4 种生成器逐层验证 AUC，下排为同分类器在三集上的平均 F-measure，有助于判断中间层最优是否稳定。阅读时先看横轴层编号与纵轴 AUC 方向，再对比蓝色下拍点与橙色拍点两条线的升降，最后看下方面板中 AMT 系列与 Moonbeam 的高低排序，注意纵轴起点与虚线所标层位的含义。

[![原论文 Figure 2：AUC per layer (top) and F-measure of the trackers (bottom) for the four generators.](https://arxiv.org/html/2612.04163v1/figures/amt_backbones_layers_comparison_v3.png)](https://arxiv.org/html/2612.04163v1/figures/amt_backbones_layers_comparison_v3.png)

*论文图 2：四种生成器逐层验证 AUC 与三集跟踪 F 值的对照（原论文 Figure 2）。*

像素显示 AMT-small、AMT-medium 与 AMT-large 3 组曲线都从嵌入层约 0.54 快速上升，4 块后超过 0.88，在第 7 至 9 层达峰后缓慢回落，虚线分别标在第 7 层、第 8 层与第 9 层。Moonbeam 从约 0.70 缓慢爬升到第 14 层最高，虚线标在第 14 层。下方面板在 MOSA、KRAISLER 与 Gangqinpu 上 AMT-large 以 77.6 与 75.9 居首，AMT-medium 为 76.0 与 75.4，AMT-small 为 75.7 与 73.6，Moonbeam 为 69.5 与 66.3 明显偏低。

#### 钢琴主表的行间趋势

下表为 8 个钢琴集的拍点与下拍点 F-measure，斜线前后分别为拍点与下拍点分数。前五列是同一蒸馏模型配不同分类器，加号表示两分类器概率平均，后两列为 PM2S 与 M2BERT。阅读时先看均值行，再看 MAPS、Batik 与 Vienna 4x22 等重叠集，最后看 PianoCoRe 等无重叠集的泛化差异，注意每格均为时刻匹配而无人工听测。

| Dataset | N | SVM | GRU-256 | GRU-768 | SVM + GRU-256 | SVM + GRU-768 | PM2S | M2BERT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| MAPS† | 29 | 81.2 / 73.2 | 83.7 / 76.8 | 82.9 / 78.4 | 83.5 / 77.3 | 83.2 / 78.4 | 93.5 / 77.3 | 88.0 / 82.7 |
| Batik | 36 | 75.2 / 72.2 | 81.9 / 75.3 | 82.0 / 77.2 | 81.1 / 77.0 | 81.5 / 78.0 | 82.1 / 65.7 | 81.4 / 72.7 |
| Vienna 4x22 | 88 | 78.8 / 69.5 | 84.4 / 76.1 | 84.8 / 78.4 | 83.1 / 76.9 | 84.5 / 78.0 | 83.8 / 65.4 | 80.1 / 79.6 |
| PianoCoRe | 127 | 72.1 / 62.7 | 68.9 / 58.3 | 69.2 / 59.6 | 71.5 / 63.1 | 71.6 / 63.3 | 67.7 / 48.1 | 66.7 / 58.7 |
| KRAISLER | 20 | 66.2 / 62.8 | 64.2 / 57.4 | 64.7 / 57.9 | 65.3 / 61.3 | 65.2 / 60.2 | 63.3 / 53.1 | 62.6 / 50.1 |
| RWC solo piano | 17 | 67.6 / 62.0 | 65.0 / 61.2 | 64.7 / 62.2 | 67.6 / 64.6 | 67.8 / 65.9 | 59.9 / 41.4 | 62.8 / 61.5 |
| Gangqinpu | 33 | 86.4 / 89.7 | 73.2 / 79.7 | 76.7 / 81.0 | 76.0 / 84.6 | 78.8 / 84.5 | 69.2 / 54.1 | 66.7 / 77.2 |
| MOSA | 56 | 84.9 / 78.5 | 79.6 / 66.6 | 80.7 / 70.7 | 82.5 / 72.1 | 82.7 / 74.4 | 74.4 / 61.2 | 82.2 / 70.8 |
| Mean |  | 76.6 / 71.3 | 75.1 / 68.9 | 75.7 / 70.7 | 76.3 / 72.1 | 76.9 / 72.8 | 74.2 / 58.3 | 73.8 / 69.2 |

均值行中 SVM 加 GRU-768 的 76.9 与 72.8 为该展示表最高，SVM 为 76.6 与 71.3，PM2S 为 74.2 与 58.3，M2BERT 为 73.8 与 69.2。SVM 在 8 集中拍点超过 PM2S 的有 5 集，超过 M2BERT 的有 5 集，下拍点超过 PM2S 的有 7 集，超过 M2BERT 的有 5 集。5 种组合在 MAPS 拍点上都低于 PM2S 与 M2BERT，在 MAPS 与 Vienna 4x22 下拍点上都低于 M2BERT。双向 GRU 在 MAPS、Batik 与 Vienna 4x22 拍点上比 SVM 高 1.7 至 6.8，而在其余 5 集上 SVM 更高，SVM 以 3 个随机种子取均值但原文未报告置信区间。

### 非钢琴 16 集上的泛化优势与代价

下表为 16 个非钢琴集的拍点与下拍点 F-measure，斜线前后含义与钢琴表一致，乐器分组中 PDMX 分别指吉他、旋律、弦乐与合唱，GuitarSet 星号指转录音频，Groove 指鼓组。阅读时先看均值行中 SVM 与两基线的落差，再看弦乐合唱等高分区与转录音频低分区，最后注意分类器仅用钢琴标签训练却跨乐器测试的前提，时刻匹配仍无人工听测参与。

| Instruments | Dataset | N | SVM | GRU-256 | GRU-768 | SVM + GRU-256 | SVM + GRU-768 | PM2S | M2BERT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Guitar | GuitarSet | 176 | 62.7 / 59.8 | 50.8 / 55.2 | 50.7 / 55.8 | 57.9 / 60.2 | 56.8 / 60.2 | 43.0 / 21.4 | 45.7 / 49.5 |
|  | Leduc | 408 | 52.8 / 42.2 | 47.5 / 42.8 | 47.6 / 43.3 | 51.2 / 45.5 | 51.3 / 46.1 | 41.3 / 29.4 | 47.8 / 38.0 |
|  | PDMX | 198 | 80.7 / 76.3 | 76.4 / 73.2 | 76.4 / 73.5 | 78.5 / 76.6 | 78.0 / 76.3 | 74.3 / 56.0 | 61.7 / 57.2 |
|  | GuitarSet∗ | 179 | 56.2 / 54.3 | 46.2 / 49.8 | 46.3 / 50.3 | 52.6 / 54.8 | 52.1 / 55.2 | 41.0 / 20.5 | 42.7 / 43.3 |
| Melody | PDMX | 200 | 73.5 / 52.8 | 69.9 / 50.8 | 69.9 / 51.1 | 72.9 / 54.3 | 72.8 / 54.9 | 66.2 / 39.9 | 46.0 / 35.0 |
| Strings | PDMX | 200 | 88.6 / 78.9 | 85.7 / 75.8 | 86.2 / 76.6 | 87.6 / 79.4 | 87.9 / 79.5 | 82.1 / 56.5 | 78.5 / 70.5 |
| Choir | PDMX | 200 | 90.2 / 77.9 | 87.0 / 76.0 | 87.3 / 75.9 | 88.9 / 79.2 | 89.1 / 79.6 | 86.8 / 56.9 | 81.4 / 70.0 |
| Drums | Groove | 336 | 75.8 / 50.6 | 67.8 / 39.2 | 67.0 / 39.0 | 74.6 / 47.7 | 72.6 / 45.5 | 62.2 / 18.0 | 58.2 / 29.7 |
| Ensemble | Band set | 140 | 79.7 / 77.5 | 78.7 / 72.6 | 78.1 / 74.0 | 80.4 / 76.2 | 79.9 / 77.0 | 66.5 / 54.4 | 71.6 / 74.2 |
|  | Lakh held-out | 136 | 83.5 / 80.2 | 82.7 / 76.6 | 83.3 / 79.3 | 84.3 / 79.6 | 84.4 / 81.5 | 68.4 / 50.0 | 74.1 / 74.2 |
|  | RWC Pop | 99 | 72.6 / 69.5 | 75.4 / 65.7 | 74.2 / 68.8 | 76.7 / 69.1 | 75.4 / 71.5 | 64.3 / 43.0 | 63.3 / 60.8 |
|  | RWC Royalty | 14 | 93.3 / 76.3 | 92.5 / 76.5 | 91.4 / 79.2 | 93.5 / 77.6 | 92.2 / 79.9 | 82.2 / 60.7 | 87.4 / 72.8 |
|  | RWC Jazz | 50 | 55.3 / 58.7 | 58.0 / 55.9 | 56.9 / 56.5 | 58.9 / 58.5 | 58.0 / 58.9 | 46.9 / 33.0 | 48.3 / 48.4 |
|  | RWC Classical | 61 | 73.4 / 65.9 | 71.1 / 65.2 | 72.5 / 66.7 | 73.1 / 68.2 | 74.2 / 68.9 | 70.4 / 50.9 | 70.1 / 64.0 |
| Audio | Ballroom | 679 | 47.8 / 42.4 | 40.1 / 37.5 | 39.7 / 37.5 | 44.8 / 42.5 | 44.5 / 42.6 | 37.5 / 20.0 | 39.1 / 31.6 |
|  | GTZAN | 989 | 41.8 / 30.2 | 35.7 / 26.5 | 35.3 / 26.2 | 40.4 / 30.7 | 39.9 / 30.2 | 33.1 / 15.8 | 34.8 / 22.9 |
| Mean |  |  | 70.5 / 62.1 | 66.6 / 58.7 | 66.4 / 59.6 | 69.8 / 62.5 | 69.3 / 63.0 | 60.4 / 39.1 | 59.4 / 52.6 |
| Mean, all 24 |  |  | 72.5 / 65.2 | 69.4 / 62.1 | 69.5 / 63.3 | 72.0 / 65.7 | 71.9 / 66.3 | 65.0 / 45.5 | 64.2 / 58.1 |

均值行显示 SVM 在非钢琴 16 集上为 70.5 与 62.1，拍点为该展示表最高，SVM 加 GRU-768 下拍点为 63.0 为最高，PM2S 为 60.4 与 39.1，M2BERT 为 59.4 与 52.6，SVM 及其集成在 16 集拍点与下拍点上都高于两个基线。SVM 比钢琴均值低 6.1 与 9.2，而 PM2S 低 13.8 与 19.2，M2BERT 低 14.4 与 16.6，落差更小显示泛化代价更低。24 集总均值 SVM 为 72.5 与 65.2，PM2S 为 65.0 与 45.5，M2BERT 为 64.2 与 58.1。双向 GRU 在 Leduc 拍点与乐队集下拍点上低于 M2BERT，为未胜出项。

高低分区明显，PDMX 弦乐 88.6 与 78.9、合唱 90.2 与 77.9 与 RWC Royalty 93.3 与 76.3 居高，转录的 Ballroom 47.8 与 42.4、GTZAN 41.8 与 30.2 偏低，鼓组 Groove 下拍点 50.6 与节拍器标签可能含噪有关。分类器仅用钢琴标签训练，测试却覆盖吉他拨弦、单旋律与合奏，输入统一用钢琴编码且不使用力度。原文未报告方差与置信区间，SVM 取 3 个随机种子均值，M2BERT 十次运行 24 集均值为 64.8 与 58.1，与所选 64.2 与 58.1 接近。

### 分类器与后处理变体的消融归因

下表为同一蒸馏模型配 6 种分类器在钢琴 8 集、非钢琴 16 集与全部 24 集上的平均 F-measure，斜线前后仍为拍点与下拍点。逻辑回归为 1,024 维上的线性分类器，XGBoost 树深为 6，随机森林为 300 棵树，GRU 分 256 与 768 隐单元。阅读时先看 24 集拍点最高者，再看下拍点最高者，最后看钢琴与非钢琴的分项差异，注意均为时刻匹配而无人工听测。

| Classifier | Piano (8) | Non-piano (16) | All (24) |
| --- | --- | --- | --- |
| Logistic regression | 76.5 / 71.0 | 69.3 / 61.4 | 71.7 / 64.6 |
| SVM | 76.6 / 71.3 | 70.5 / 62.1 | 72.5 / 65.2 |
| Random forest | 75.6 / 69.6 | 67.5 / 61.4 | 70.2 / 64.1 |
| XGBoost | 75.3 / 70.8 | 68.9 / 63.4 | 71.0 / 65.8 |
| GRU-256 | 75.1 / 68.9 | 66.6 / 58.7 | 69.4 / 62.1 |
| GRU-768 | 75.7 / 70.7 | 66.4 / 59.6 | 69.5 / 63.3 |

24 集上 SVM 拍点 72.5 为六者最高，逻辑回归 71.7 次之，XGBoost 71.0 再次之，下拍点则 XGBoost 65.8 最高，SVM 65.2 次之，逻辑回归 64.6 再次之。钢琴 8 集 SVM 为 76.6 与 71.3，逻辑回归为 76.5 与 71.0，非钢琴拍点 SVM 70.5 最高，下拍点 XGBoost 63.4 最高。两 GRU 为 69.4 与 62.1 以及 69.5 与 63.3 居末，作者因此选 SVM 为主分类器，信息线性可读，缺失的力度与后文变体未改变这一排序。

下表为在 SVM 与 GRU-256 上追加增强、掩码去除与动态贝叶斯网络及其组合的效果，列为 PianoCoRe、GuitarSet、Lakh 与 24 集均值。增强为每段加 4 个变速变调副本，掩码去除在末两块去掉因果掩码而不重训，动态贝叶斯网络假设固定节拍与缓慢变速。阅读时先看 24 集均值是否超过基线，再看三列代表集是否一致，注意下拍点对节拍假设更敏感。

| Classifier | Configuration | PianoCoRe | GuitarSet | Lakh | Mean (24) |
| --- | --- | --- | --- | --- | --- |
| SVM | Base | 72.1 / 62.7 | 62.7 / 59.8 | 83.5 / 80.2 | 72.5 / 65.2 |
|  | + augmentation | 71.6 / 62.6 | 62.1 / 59.8 | 82.9 / 79.0 | 72.0 / 64.6 |
|  | + mask removal | 72.0 / 60.4 | 61.2 / 56.4 | 82.9 / 77.1 | 71.8 / 63.2 |
|  | + DBN | 69.4 / 53.8 | 51.3 / 48.0 | 81.1 / 74.9 | 68.3 / 58.3 |
|  | + augmentation + mask removal | 71.4 / 60.7 | 59.8 / 56.7 | 82.5 / 76.0 | 71.2 / 62.8 |
|  | + augmentation + DBN | 71.1 / 55.3 | 52.3 / 47.4 | 83.6 / 72.7 | 71.5 / 57.0 |
|  | + mask removal + DBN | 69.2 / 52.1 | 51.2 / 46.5 | 80.3 / 74.0 | 67.9 / 57.3 |
|  | + all three | 70.5 / 55.2 | 52.0 / 45.9 | 82.8 / 70.7 | 71.1 / 56.2 |
| GRU-256 | Base | 68.9 / 58.3 | 50.8 / 55.2 | 82.7 / 76.6 | 69.4 / 62.1 |
|  | + augmentation | 68.9 / 57.5 | 49.8 / 54.6 | 79.8 / 78.0 | 68.5 / 62.0 |
|  | + mask removal | 69.8 / 59.8 | 49.2 / 58.0 | 83.3 / 74.6 | 68.1 / 62.3 |
|  | + DBN | 67.9 / 54.3 | 56.7 / 47.9 | 81.5 / 72.4 | 67.5 / 56.0 |
|  | + augmentation + mask removal | 67.3 / 57.9 | 46.3 / 54.7 | 80.2 / 77.2 | 67.4 / 62.0 |
|  | + augmentation + DBN | 68.4 / 53.1 | 55.8 / 50.3 | 81.6 / 77.9 | 67.3 / 58.0 |
|  | + mask removal + DBN | 70.6 / 54.7 | 50.7 / 53.4 | 84.4 / 76.6 | 70.5 / 62.3 |
|  | + all three | 68.6 / 51.5 | 52.4 / 46.5 | 84.7 / 78.4 | 70.7 / 59.1 |

24 集均值显示增强把 SVM 从 72.5 与 65.2 降到 72.0 与 64.6，掩码去除降到 71.8 与 63.2，动态贝叶斯网络降到 68.3 与 58.3 且下拍点在 24 集中 22 集更低。三者全加为 71.1 与 56.2，仍低于基线。GRU-256 基线为 69.4 与 62.1，仅掩码去除加动态贝叶斯网络为 70.5 与 62.3 略超基线但仍低于 SVM，含增强与动态贝叶斯网络的组合多在拍点上回升而下拍点上损失，说明后处理强假设与变速变调并不带来增益。

### 假设边界、复现核对与选型建议

结论成立依赖 3 个公平性前提。MAPS 29 场是 PM2S 与 M2BERT 共同的论文报告测试集，论文所用的 PM2S 权重文件在其上为 93.5 与 77.3，高于论文报告的 86.2 与 69.8，重训仅用论文划分则为 85.3 与 68.0，含测试集重训则为 95.5 与 90.3，权重文件未记录训练数据故无法证实。M2BERT 无随文提供的拍点模型，十次微调中五次达到论文报告的拍点逐音符 88.6，下拍点恒在 80.7 至 83.6 低于论文报告的 83.9，表格选用最接近论文报告的一次并在 MAPS 上选择。Vienna 4x22 与 Batik 存在同曲不同演奏的重叠。

未胜出项集中在重叠集与低信噪场景。蒸馏加 SVM 在 MAPS 上为 81.2 与 73.2，低于论文所用的 PM2S 权重文件与 M2BERT，在 Vienna 4x22 下拍点与 MAPS 下拍点上也低于 M2BERT。转录音频 Ballroom 与 GTZAN 经 basic-pitch 转录且无鼓音符，分数仅 40 余，与标注对齐方式与转录误差有关。Groove 鼓组节拍器标签可能含噪，Lakh 保留集中 53 个与乐队集 58 个文件在生成器训练划分中有近重复，泛化数字需打折看待。

复现核对需区分三件事。代码方面原文未披露 FrankenAMT 蒸馏与分类器的获取方式，PM2S 按原文描述使用论文所称的权重文件，M2BERT 用论文描述的脚本微调，论文提到的第三方链接仅视为被提到，不代表本文模型的相关记录。关于本文模型的获取方式，原文未披露。系统方面窗口、重叠、阈值与合并规则已完整披露，可按 335 个音符与 167 个音符重叠实现。附录方面原文未设独立附录，关键证明与失效分析已在第 6 节讨论，无试听页可对照听感。

选型上若目标是跨乐器平均性能，蒸馏模型加 SVM 为首选，钢琴 8 集 76.6 与 71.3，非钢琴 70.5 与 62.1，压缩后仍保持生成器水平。若场景为 MAPS 类钢琴独奏且允许看后文，双向 GRU 或其与 SVM 的概率平均在钢琴上达到 76.9 与 72.8 更优，但跨乐器不如 SVM。不建议追加变速变调增强、末两块去掩码或动态贝叶斯网络，三者在 24 集上都未超过 SVM 基线。未验证部署条件包括实时流式延迟、力度缺失外的音色变化与非固定节拍长曲的稳定性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：符号域无波形采样率，时间量化 10 ms，窗口至多 335 个音符且跨度至多 100 s，相邻窗口错开 167 个音符，上下文至多 1,024 个词元，每音符状态 1,024 维，原文未披露 kHz 与 RTF
- **训练与评测数据**：蒸馏训练用 Lakh MIDI 训练划分与 MAESTRO 中非评测钢琴演奏，分类器训练用 PM2S 训练集 1,818 场并以 219 场验证选参，评测用 24 个数据集含钢琴 8 集与非钢琴 16 集，样本数从 14 到 989 不等
- **算力与训练耗时**：原文未披露具体 GPU 型号与数量，蒸馏训练 400,000 步，每批 64 个窗口，致谢提及 EuroHPC Vega 超算资源，推理硬件原文未披露
- **核心超参数与配置**：AdamW 余弦学习率，每批 64 个窗口中 51 个来自 Lakh MIDI 与 13 个来自 MAESTRO，SVM 用 8,192 个随机傅里叶特征近似 RBF 核并以合页损失训练 8 个周期，GRU 以二元交叉熵在 512 个音符块上训练，XGBoost 树深 6 至多 2,000 轮，随机森林 300 棵树深 16，后处理阈值 0.5 倍与合并 140 ms
- **推理速度与部署开销**：蒸馏主干 24.4 M 参数，教师前 8 块 158 M 仅用于训练，PM2S 27.5 M 中 18.9 M 用于拍点，M2BERT 每模型 61.0 M，SVM 每分类器 8,193 个训练参数加 8.4 M 固定随机值，GRU 为 3.2 M 与 18.9 M，原文未披露 RTF 与延迟
- **开源产物与协议状态**：原文未披露 FrankenAMT 代码与权重公开状态，PM2S 使用已发布权重，M2BERT 使用官方脚本微调，文中第三方链接可用但不证明作者已开源，系统可按已披露窗口与后处理直接实现
- **附录与补充材料要点**：原文未设独立附录，关键补充为第 6 节讨论的权重重叠与选择偏差，转录音频与鼓组标签噪声，以及增强与动态贝叶斯网络的负结果

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.04163v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：24集平均72.5/65.2超越PM2S与M2BERT，非钢琴16集领先约10点以上且分类器仅用钢琴标签训练。

- 核心优势：无拍标签蒸馏将158M骨干压缩至24.4M，钢琴8集76.6/71.3几乎无损于生成器的76.9/71.3。

- 核心优势：基于25层AUC探测选定第8层并统一四步后处理公平比较，覆盖六分类器与多骨干对照。

- 主要短板：Lakh held-out中53个与乐队集58个文件与生成器训练切分近重复，MAPS等比较存在不对称有利因素。

- 主要短板：推理为离线窗口方式而非流式因果输出，全文未给实测RTF延迟与硬件规格，工程实测缺失。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
