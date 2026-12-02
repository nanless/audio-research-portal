---
title: "Towards High-performance and Fine-grained SSL Speech Foundation Models Pruning Using Sparsity-Aware Self-Pinching Gates"
date: 2026-12-01
draft: false
tags: [语音识别, 模型剪枝, 知识蒸馏]
categories: [论文速递]
description: "针对语音基础模型剪枝中决策与更新分离及细粒度开销膨胀问题，本文提出每模块单阈值的稀疏感知自收缩门并与权重联合优化，在 LibriSpeech 90% 稀疏下实现最高 51.98 个百分点平均 WER 降低与 5 倍统计无损压缩，代价是通道级仍需在精度保持与实测加速之间权衡且结论依赖特定训练预算与测量条件。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.38714"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "单阈值自收缩门实现语音基础模型的高性能细粒度剪枝"
paper_digest_original_title: "Towards High-performance and Fine-grained SSL Speech Foundation Models Pruning Using Sparsity-Aware Self-Pinching Gates"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.38714v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.38714v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.38714v1.pdf"
paper_digest_primary_task: "语音识别"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.asr","label":"语音识别"},{"facet":"method","id":"method.pruning","label":"模型剪枝"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"}]
paper_digest_primary_method: "模型剪枝"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对语音基础模型剪枝中决策与更新分离及细粒度开销膨胀问题，本文提出每模块单阈值的稀疏感知自收缩门并与权重联合优化，在 LibriSpeech 90% 稀疏下实现最高 51.98 个百分点平均 WER 降低与 5 倍统计无损压缩，代价是通道级仍需在精度保持与实测加速之间权衡且结论依赖特定训练预算与测量条件。"
paper_digest_reader_sections: [{"heading":"语音基础模型为何难以兼顾压缩率与可部署性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从权重矩阵到结构单元：符号稀疏度与基线全景","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"单阈值自收缩门如何同时支撑细粒度与结构化剪枝","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"联合训练目标与稀疏约束如何共同驱动阈值学习","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"有损与无损的边界在何处：识别精度加速比与跨任务泛化","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"方法假设未验证条件与复现核对","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Chinese University of Hong Kong, China"],"name":"Haoning Xu"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Zhaoqing Li"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Youjun Chen"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Huimeng Wang"},{"affiliations":["Tsinghua University, China"],"name":"Zengrui Jin"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Guinan Li"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Jiajun Deng"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Chengxi Deng"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Tianzi Wang"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Shujie Hu"},{"affiliations":["Chinese University of Hong Kong, China"],"name":"Mingyu Cui"},{"affiliations":["National Research Council Canada, Canada"],"name":"Mengzhe Geng"},{"affiliations":["Chinese University of Hong Kong, China and"],"name":"Xunying Liu"}]
paper_digest_abstract_sha256: "bec27f17a8bb2c8a797e1c883f96b0c3e37113c50f3949f2eabd4faa37267748"
paper_digest_sidecars: {"citation.bib":{"sha256":"db6554ef7d2eeec90fb7671f8be8efa8b7e0ddcf9b2147eacb033fa0fae28d21","url":"/audio-research-portal/client/papers/2026-12-01/2611-38714/citation.bib"},"citation.json":{"sha256":"87381ece5888ae219fd0e8444acb528c69eb96bb7dd423aab0892894495166d2","url":"/audio-research-portal/client/papers/2026-12-01/2611-38714/citation.json"},"citation.ris":{"sha256":"62ee3dfe4a816e4d3600cd8364915aecbf62d7b4eb6e07bccb866adc208b3e80","url":"/audio-research-portal/client/papers/2026-12-01/2611-38714/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e4b392b4b88f133f665cbbaca22096122a1a95f090b5115c3993150e0f1aa53b","url":"/audio-research-portal/client/papers/2026-12-01/2611-38714/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "b55b186430f3fe5a22075347c1851e29c062a0e3e719bd6d4b10b2e71b5f0c7b"
paper_digest_api_reader_plan_sha256: "89a436814bef340701055e52ce531de2e697c049d4f0ce2e8a96e14d4dd6d1cd"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8df53c6a2762b472d23331b93719d6ec30861d15a02c82ae826e661290bb9608"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "371cb4fa4372740742fcaf915c4b15ce688052971ac934207b8249a8e0d52b0d"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "1f4e58f53f5b8063989cd9a2c2ced50712fa3ec58278ac6e7c490b5835d3731e"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "76c5d168e35fb0849c00948019ef9feb7b1cab0cd9e6a08863d0ae430b7b7f6c"
paper_digest_api_reader_resource_count: 3
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 单阈值自收缩门实现语音基础模型的高性能细粒度剪枝

> 英文题目：*[Towards High-performance and Fine-grained SSL Speech Foundation Models Pruning Using Sparsity-Aware Self-Pinching Gates](https://arxiv.org/abs/2611.38714v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型剪枝](/audio-research-portal/papers/?concept=method.pruning)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 6.7/10 | 技术严谨 7.5/10 | 实验充分 8.3/10 | 清晰度 6.6/10 | 影响力 6.5/10 | 开源 6.0/10 | 可复现 7.6/10 | 工程/实践 6.4/10


## 👥 作者与机构

- Haoning Xu：Chinese University of Hong Kong, China
- Zhaoqing Li：Chinese University of Hong Kong, China
- Youjun Chen：Chinese University of Hong Kong, China
- Huimeng Wang：Chinese University of Hong Kong, China
- Zengrui Jin：Tsinghua University, China
- Guinan Li：Chinese University of Hong Kong, China
- Jiajun Deng：Chinese University of Hong Kong, China
- Chengxi Deng：Chinese University of Hong Kong, China
- Tianzi Wang：Chinese University of Hong Kong, China
- Shujie Hu：Chinese University of Hong Kong, China
- Mingyu Cui：Chinese University of Hong Kong, China
- Mengzhe Geng：National Research Council Canada, Canada
- Xunying Liu：Chinese University of Hong Kong, China and

## 📌 核心摘要

**问题与瓶颈：** 本文处理自监督语音基础模型的压缩部署，输入为朗读语音波形，输出为词序列或下游任务标签。wav2vec2.0、HuBERT 与 WavLM 共享卷积特征器加 Transformer 编码器结构，其中编码器占总参数 90% 以上，Base 约 95M 参数、Large 约 317M 参数，直接部署显存与计算开销大。已有一次性均匀幅度剪枝先剪枝再冻结掩码微调，掩码选择不受任务目标引导，在 90% 稀疏度下出现崩溃。基于架构搜索的通道剪枝仅在 7 种嵌套候选掩码中选择，无法组合任意单元，而 DPHuBERT 为每个注意力头与前馈神经元维护独立结构参数，在 Large 引入 98688 个剪枝专用参数。

**核心思路与方法架构：** 与最接近的联合基线相比，实质增量是用每矩阵或每模块单个可学习阈值替代大量结构参数，保留基于幅度或结构分数的掩码构造。以 10 s 输入为例，波形经卷积特征器得到帧序列，进入 12 层 Base 或 24 层 Large 编码器，Base 为 768 维、12 头、3072 维中间层，Large 为 1024 维、16 头、4096 维中间层。节点级对每个权重矩阵设标量阈值 \(t_{*}^{l}\)，软掩码取 \(\sigma(((W_{ij})^{2}-(t_{*}^{l})^{2})/\tau)\)，温度 \(\tau\) 从 0.5 余弦退火至 0.01，前向四舍五入取硬掩码，后向经直通估计器同时更新权重与阈值。通道级先对头分数与神经元分数作 0-1 归一化，再与 \((t_{m}^{l})^{2}\) 比较并广播到耦合通道块，保证同一头或神经元跨 \(q\)、\(k\)、\(v\)、\(out\) 或 \(fc1\)、\(fc2\) 同删同留。ASR 专用目标为联结时序分类损失加动态稀疏惩罚或增广拉格朗日项，任务无关阶段将联结时序分类损失替换为隐藏层蒸馏损失，卷积特征器不剪。

**关键实验与核心代价：** 在 LibriSpeech 评测上，100 h 训练的 wav2vec2.0-Base 在 90% 稀疏度下，节点级 SASPG 平均词错率（WER ↓，越低越好）为 16.13，低于同粒度幅度剪枝的 68.11，绝对降低 51.98，相对降低 76.32%。960 h 训练的 HuBERT-Large 在 90% 稀疏度下，节点级 SASPG 平均 WER 为 8.92，低于幅度剪枝的 16.53，绝对降低 7.61，相对降低 46.04%。无显著退化的最大压缩出现在 960 h 训练下 80% 稀疏度的 wav2vec2.0-Base 与 70% 稀疏度的 HuBERT-Large，压缩比分别为 5 倍与 3.3 倍，显著性经 MAPSSWE 在 0.05 水平检验。通道级在 NVIDIA H800 GPU 上以 FP32、批量 1、10 s 输入测得声学模型前向实时率（RTF ↓，越低越好）加速，wav2vec2.0-Base 达 1.62 倍，HuBERT-Large 达 1.87 倍，峰值显存分别下降 56.12% 与 72.84%。任务无关蒸馏后，节点加通道组合在 960 h 下于 wav2vec2.0-Base、HuBERT-Base、WavLM-Base+ 与 HuBERT-Large 上分别在 9、8、9、8 个 SUPERB 子任务中优于幅度剪枝与 DPHuBERT，100 h 下为 9、8、10、9 个，剪枝专用参数较 DPHuBERT 减少 1542 倍与 2056 倍。

**适用边界与深读导览：** 结论成立前提是仅剪编码器内 \(q\)、\(k\)、\(v\)、\(out\)、\(fc1\)、\(fc2\) 线性层，评测限于英语朗读与 SUPERB 十任务，未覆盖噪声、远场、口音、多语种或端侧整数量化部署。通道级加速依赖结构化删除带来的稠密收缩，节点级非结构稀疏未报告同等硬件加速。增广拉格朗日变体呈 setup 相关比较，在 960 h Base 通道 90% 平均 WER 为 42.36，差于同设置幅度剪枝的 39.90。另有表 III 采用 facebook/hubert-large-ls960-ft 微调检查点在 70% 稀疏度的对照起点不同，不可与表 II 直接混比。欲复核阈值门构造与动态惩罚、增广拉格朗日细节可查阅第 IV-C 节与第 V 节公式 14 至 26，欲核对无损压缩边界与三种子方差可查阅表 II 与表 VI，欲对照蒸馏与外部压缩方法可查阅表 V、表 VII 与表 VIII。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/hanyxu/SASPG-pruning> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/facebook/wav2vec2-base-100h> — 链接可访问（HTTP 200）

- 论文所列链接：<https://huggingface.co/facebook/HuBERT-large-ll60k> → <https://huggingface.co/facebook/hubert-large-ll60k> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 语音基础模型为何难以兼顾压缩率与可部署性

自监督语音基础模型以 wav2vec2.0-Base 、 HuBERT-Large 与 WavLM-Base+ 为代表，先在大规模无标注音频上学习可迁移表示，再用少量标注数据适配下游任务。 Base 配置约 95M 参数， Large 配置约 317M 参数，其中 Transformer 编码器占比超过 90% 。以 HuBERT-Large 为例，编码器包含 24 层模块，每层由多头自注意力与前馈网络构成。庞大体积带来显存与计算开销，直接制约实时识别与端侧部署，压缩成为必要环节。

剪枝任务可统一为在给定目标稀疏度下保留关键参数。输入为连续语音波形，输出在专用场景为识别文本，以 WER (词错误率) 衡量，数值越低越好，在通用场景为 SUPERB 基准的 10 类下游标签。方法按粒度分为节点级非结构化剪枝与通道级结构化剪枝，前者逐标量判断，后者整组移除注意力头或前馈中间神经元。离线幅度剪枝先按幅度一次成型再微调，候选搜索与分布正则则尝试联合优化。

原文指出四重瓶颈。第一，粗粒度移除易误删功能性结构，且缺少统计显著性标准，本文引入 MAPSSWE 检验并取显著性水平 0.05 。第二，先剪枝后更新的分离流程使剪枝决策无法被任务目标动态修正。第三，逐单元分配辅助参数会导致开销随权重规模膨胀，难以兼顾细粒度与硬件友好。第四，面向单一任务的流程难以复用于多任务，需要任务无关的压缩上游模型。

稀疏感知自收缩门提出以每模块单个可学习阈值构造掩码，与未压缩权重联合学习。专用场景用 CTC 损失驱动，通用场景用蒸馏损失驱动，统一支持节点级与通道级两种执行路径。实验覆盖 LibriSpeech 100 小时与 960 小时子集，以及 SUPERB 基准，对比对象包括离线幅度剪枝、通道级候选搜索与分布正则方法，评估无损压缩比与实测加速比。

### 从权重矩阵到结构单元：符号稀疏度与基线全景

主干由卷积特征提取器与 Transformer 编码器组成，剪枝仅作用于编码器线性层，卷积部分保持冻结。可剪枝集合记为 6 类矩阵，多头自注意力包含 4 组矩阵，前馈网络包含两组矩阵，偏置按规则部分保留。这种限定使压缩集中于参数主体，也决定了后续稀疏度只统计可剪枝矩阵，避免将冻结部分计入分母。

以实测所用的 10 秒输入为例，端到端流程可概括为 4 个有序环节。第一，卷积特征提取器输出帧级表示，帧率与维度原文未披露。第二，进入 12 层或 24 层 Transformer 编码器，每层隐维度为 768 或 1,024 ，注意力头数为 12 或 16 ，前馈中间维度为 3,072 或 4,096 。第三，各线性层权重与对应掩码逐元素相乘后参与矩阵乘法，通道级整组移除直接缩减后续维度，节点级保留形状但增加稀疏。第四，最终经 CTC 或蒸馏投影输出任务标签。

#### 符号与全局稀疏度

为量化保留规模，原文定义层级与全局 2 级计数。设第 l 层可剪枝参数总数为 Nl ，二值掩码的零范数之和为保留数，层稀疏度为一减保留数除以总数。全局稀疏度 Rc 为所有层汇总后的对应比例，目标稀疏度记为 Rt ，训练结束要求实测值与目标偏差不超过一个百分点。下式给出全局稀疏度的计算目标，分子为保留参数，分母为可剪枝总量。

\[R_{c}=1-\frac{\mathcal{R}(\overline{\mathcal{M}})}{N_{\text{total}}},\]

该式的统计直觉是将二值决策转化为可比较的比例，保留越少则 Rc 越接近 1 ，全部保留则 Rc 为 0 。极端取值为全零掩码对应完全稀疏，全一掩码对应稠密，优化过程通过阈值移动在两者之间分配各层预算。 Rc 直接驱动动态惩罚与拉格朗日项的符号与强度，当实测高于目标则放松约束，低于目标则加强约束，从而引导掩码与权重向严格尺寸收敛。

#### 结构单元与离线基线

理解通道级剪枝需先看清最小结构单元的耦合关系。左半显示注意力头如何横跨 4 个投影矩阵的同序号通道块，右半显示前馈中间神经元如何绑定两组矩阵的同序号行，颜色深浅示意幅度大小。这种耦合决定了剪枝必须整组置零，否则会出现形状不一致。下图展示了单元划分与掩码广播的对应位置，可沿箭头追踪从权重到掩码再到压缩后形状的路径。

[![原论文 Fig. 1：Minimal structural units considered for channel-level structured pruning: attention heads (left) and…](https://arxiv.org/html/2611.38714v1/Fig1.png)](https://arxiv.org/html/2611.38714v1/Fig1.png)

*论文图 1：通道级最小结构单元划分：注意力头跨四矩阵绑定与前馈神经元跨两矩阵绑定（原论文 Fig. 1）。*

图中左侧橙色块为多头自注意力，4 个矩阵的同高度横条被框为一个注意力头，右侧蓝色块为前馈网络，两列的同高度横条被框为一个中间神经元。中部二值掩码用灰白表示保留与移除，红色虚线框出被选中的单元，底部箭头指向剪枝后保留的紧凑矩阵，输出投影因转置而呈现为竖条。这种整组移除保证了矩阵乘法维度对齐，是硬件可直接加速的前提。

离线幅度剪枝作为最直接的基线，其逻辑可分为逐点与整组两种。左侧按单个权重的绝对值排序，右侧先将同单元内多个矩阵的平方范数求和为聚合分数再排序，柱状条示意幅度阈值与二值结果的对应关系。下图用绿色深浅表示幅度，灰白表示掩码，红色虚线标出示例元素与示例行，有助于对照两种粒度的决策依据。

![原论文 Fig. 2：Illustration of Uniform Magnitude-based Pruning (UMP).](/audio-research-portal/images/papers/2611.38714/figure-2-9f72ceeaf7bff106.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 2）

*论文图 2：离线幅度剪枝示意：逐权重阈值与整单元聚合分数两种决策路径（原论文 Fig. 2）。*

图中左侧显示 4 行 4 列权重网格，深绿为大幅值，浅绿为小幅值，顶部二值网格中灰块为保留，白块为移除，稀疏度示例为 75% 。右侧显示整行作为一个单元，聚合幅度条中深绿单元被选中保留，浅绿单元被移除，对应二值掩码中整行为灰或白。这种各层等比例剪枝忽略层间敏感度差异，为后续联合优化留下改进空间。

不同方法的剪枝附加参数规模差异显著，下表对比了离线幅度、候选搜索、分布正则与本文方法在两种模型规模下的开销与一致性，重点观察附加参数是否随权重规模膨胀，以及是否支持细粒度与联合优化。离线幅度无需附加参数但缺乏一致性，候选搜索受限于候选数量，分布正则逐单元分配导致膨胀。

| ID | Pruning Method | Pruning Granularity | # Pruning-specific Parameters |
| --- | --- | --- | --- |
| 3 | NASP | Channel | 2×7×12 =168 |
| 4 | DPHuBERT | Channel | (12+3072)×12 =37008 |
| 5 | SASPG (Ours) | Node | 6×12=72 |
| 6 | SASPG (Ours) | Channel | 2×12=24 |
| 10 | DPHuBERT | Channel | (16+4096)×24 =98688 |
| 12 | SASPG (Ours) | Channel | 2×24=48 |

精简子表显示候选搜索在 Base 规模需 168 个附加参数，分布正则需 37,008 个，而本文节点级仅需 72 个，通道级仅需 24 个。在 Large 规模下，分布正则膨胀至 98,688 个，本文通道级仅需 48 个，约为前者的 2,056 分之一。这种层级绑定的单阈值设计使细粒度剪枝不再伴随参数爆炸，是可扩展性的关键来源。原文完整 Table I 包含模型配置细节，本精简表未列出全部行列但保留核心对比。

### 单阈值自收缩门如何同时支撑细粒度与结构化剪枝

自收缩门的核心是用正在学习的权重自身构造掩码，仅增加每模块一个可学习阈值。与最近基线相比，保留了幅度作为重要性依据，替换了固定等比与受限候选，改为可学习阈值驱动的逐层自适应分配。节点级为每个权重矩阵分配独立标量阈值，通道级为每个模块分配独立标量阈值，阈值与权重同步更新，敏感层保留更多，冗余层剪除更多。

#### 细粒度门与结构化门

节点级软掩码的计算目标是为每个标量权重给出 0 到 1 之间的保留概率。关键符号包括权重元素平方、矩阵阈值平方与正温度超参数，分子为两者之差，分母控制陡峭程度。该设计避免为每个权重分配独立辅助参数，仅用一个阈值控制整矩阵的开关边界，从而保持开销恒定。下式将差值送入对数几率函数，得到可微的软掩码元素。

\[[\widetilde{\mathbf{M}}_{*}^{l}]_{i,j}=\sigma\left(\frac{([\mathbf{W}_{*}^{l}]_{i,j})^{2}-(t_{*}^{l})^{2}}{\tau}\right),\]

该式的物理直觉是比较能量与门限，权重能量大于阈值能量则保留概率趋近 1 ，反之趋近 0 ，温度越小则过渡越陡峭，越大则越平滑。极端取值为温度趋近 0 时退化为阶跃，大幅值恒保留，小幅值恒移除，阈值过大则整矩阵清空，过小则整矩阵保留。前向取整为二值硬掩码参与乘法，反向沿软掩码求导，同时更新权重与阈值，使剪枝决策始终受任务损失引导。

通道级先对聚合分数做 0 到 1 归一化，消除不同层量纲差异，再与模块阈值比较。符号包括归一化分数、模块阈值平方与同一温度参数，输出为该结构单元的统一标量门控。该归一化使跨层比较具有可比性，避免大幅值层主导选择。下式给出单元软门控的构造方式，后续广播至耦合通道块以保证一致性。

\[\widetilde{S}_{m,j}^{l}=\sigma\left(\frac{\hat{S}_{m,j}^{l}-(t_{m}^{l})^{2}}{\tau}\right).\]

归一化使每模块内最小分为 0 ，最大分为 1 ，全相等时直接置 1 以避免除零。门控直觉与节点级一致，分数高于阈值则保留整组，低于则移除整组，温度控制边界硬度。前向对软模块掩码逐元素取整得到硬模块掩码，反向用软值回传梯度，阈值上移则更多单元被关闭，下移则更多被保留，从而实现可微的结构搜索。

#### 与候选掩码搜索的差异

下图对照展示了两种粒度的完整数据流。左侧从绿色权重网格出发，经阈值比较得到蓝色软掩码，再取整为灰白硬掩码，中间曲线示意对数几率形状与温度作用。右侧从聚合分数出发，经归一化与阈值比较得到模块掩码，再广播至耦合矩阵。可重点观察前向用硬掩码、反向用软掩码的双箭头标注。

[![原论文 Fig. 4：Illustration of Sparsity-Aware Self-Pinching Gates (SASPG).](https://arxiv.org/html/2611.38714v1/SASPG.png)](https://arxiv.org/html/2611.38714v1/SASPG.png)

*论文图 4：自收缩门剪枝示意：阈值比较生成软掩码，前向取整反向可微（原论文 Fig. 4）。*

图中左侧蓝色网格深浅表示软掩码概率，右侧灰白网格表示硬掩码结果，红色箭头连接权重元素、曲线阈值点与掩码元素，底部小图标示意逐元素乘法。右侧蓝色条带表示模块软掩码，灰色条带表示硬模块掩码，底部绿色网格到浅色分数条的灰箭头表示聚合与归一化。这种单阈值广播从构造上保证了同一单元在所有耦合矩阵中同步保留或移除。

作为对照，候选搜索预先生成 7 种稀疏度对应的二值掩码，稀疏度集合为 0% 、 25% 、 50% 、 75% 、 87.5% 、 90% 与 92.5% 。训练时用可学习架构对数几率经 Gumbel 归一化得到软类别向量用于反向，采样独热向量用于前向，推理时取对数几率最大者。下图顶部色块表示概率，灰白块表示候选掩码，可观察概率最高者与 50% 稀疏掩码的对应关系。

![原论文 Fig. 3：Illustration of NAS-based Structured Channel-wise Pruning (NASP).](/audio-research-portal/images/papers/2611.38714/figure-3-134fc069437b0efc.png)

> **图片来源：** 原论文 PDF 第 5 页（含图 3）

*论文图 3：候选搜索剪枝示意：多种预设掩码中按架构对数几率选择最优组合（原论文 Fig. 3）。*

图中顶部黄色条带内红色深浅表示概率大小，第三个候选的深红块对应最高概率，下方 4 个灰白块分别标注 0% 、 25% 、 50% 与 75% 稀疏，右侧省略号表示其余候选，灰色为保留，白色为移除。底部左侧标注训练时前向用硬掩码、反向用软掩码的双向箭头，右侧标注推理时直接选用最优候选。这种设计将搜索限制在 7 个嵌套掩码内，无法组合任意单元，而自收缩门允许逐单元独立开关，因而更加灵活。

### 联合训练目标与稀疏约束如何共同驱动阈值学习

专用场景的总目标为识别损失与结构惩罚之和，权重系数随全局稀疏度动态调整。当实测稀疏度高于目标 0.5 个百分点以上时系数取负以鼓励恢复参数，低于目标则取正以加强压缩，落入正负 0.5 个百分点区间则置零。这种容差带避免了在目标附近频繁震荡，使优化更稳定。冻结边界为卷积提取器保持冻结，编码器权重与阈值同步更新，掩码在微调中保持可学习。

\[\mathcal{L}_{\text{total}}=\mathcal{L}_{\text{ctc}}+\eta\cdot\mathcal{R}(\overline{\mathcal{M}}).\]

该式的权衡直觉是将精度与尺寸置于同一量纲，识别损失拉动保留关键参数，惩罚项推动关闭冗余。极端取值为系数为零时退化为纯微调，系数过大则尺寸优先而精度骤降。梯度同时流向权重与阈值，阈值梯度来自惩罚项对保留数的依赖，权重梯度来自掩码乘积后的识别路径，两者耦合实现一致优化。增广拉格朗日变体则用两个可学习乘子替代固定系数，乘子学习率固定为 2×10−2 。

#### 蒸馏驱动的任务无关剪枝

通用场景将识别损失替换为蒸馏损失，教师为完整模型，学生为剪枝模型。匹配层集合 S 在 Base 规模取 0 、 4 、 8 与 12 ，在 Large 规模取 0 、 8 、 16 与 24 ，其中 0 对应卷积输出。学生输出经线性投影对齐维度后逐层比较，教师全程冻结，学生权重、投影矩阵与阈值参与更新。下式给出单层损失，由平均 L1 距离与余弦相似度的对数几率项加权构成。

\[\mathcal{L}_{l}=\frac{1}{T}\sum_{t=1}^{T}\left[\frac{1}{d^{tea}}\|\mathbf{x}_{l,t}^{tea}-\hat{\mathbf{x}}_{l,t}^{stu}\|_{1}-\log\sigma\left(\cos(\mathbf{x}_{l,t}^{tea},\hat{\mathbf{x}}_{l,t}^{stu})\right)\right],\]

该式的几何直觉是同时约束幅度接近与方向一致， L1 项惩罚逐帧向量差，余弦项经对数几率变换后奖励夹角余弦趋近 1 。极端取值为完全一致时两项均为零，方向相反或幅度远离则损失增大。学生权重与阈值通过蒸馏梯度更新，教师保持冻结，尺寸约束仍由动态惩罚或拉格朗日项承担，目标稀疏在前 5,000 步内线性爬升至设定值。

专用训练在 LibriSpeech 100 小时上对 wav2vec2.0-Base 联合优化 30 轮共 26,760 次更新，对 HuBERT-Large 优化 10 轮共 8,910 次更新， 960 小时实验保持相同更新预算。优化器为 AdamW ，批大小为 32 ，峰值学习率为 2×10−4 ，含 10% 线性预热后线性衰减。阈值初值为 1×10−5 ，温度从 0.5 余弦退火至 0.01 。蒸馏分两阶段，先联合剪枝蒸馏 50,000 步，再固定结构继续蒸馏 25,000 步。原文未披露自回归解码、分块流式、前瞻窗口与缓存设计，推理为整句前向一次完成，直接保留硬掩码，目标达成判定为偏差不超过一个百分点。

### 有损与无损的边界在何处：识别精度加速比与跨任务泛化

评测覆盖 LibriSpeech 开发集与测试集的干净与含噪划分，以 WER (词错误率) 为指标，方向为越低越好。基线包含未剪枝原始模型、离线幅度剪枝与候选搜索，压缩比定义为原始参数除以保留参数， 80% 稀疏对应 5 倍， 70% 稀疏对应约 3.3 倍。显著性采用 MAPSSWE 检验，显著性水平为 0.05 ，十字标记表示不劣于未剪枝基线。训练更新预算在同模型内保持一致，以保证公平，蒸馏阶段共享步数与学习率策略。

#### 节点级剪枝的精度保持

下表精简展示了 90% 极端稀疏下的平均 WER 对比，包含未剪枝基线、离线幅度节点级剪枝与本文节点级方法在两种模型上的结果。完整评估涵盖 50% 至 90% 多档稀疏与通道级结果，详见原文完整 Table II ，本精简表未列出其余行列，阅读时注意区分绝对百分点与相对百分比。

| ID | Target sparsity | wav2vec2.0 Base (w) Avg. | HuBERT Large (h) Avg. |
| --- | --- | --- | --- |
| 0 | 0% | 9.87 | 5.82 |
| 5 | 90% | 68.11 | 18.78 |
| 35 | 90% | 16.13(51.98) | 12.67(6.11) |

在所展示的 90% 稀疏精简子表中， wav2vec2.0-Base 上本文方法平均 WER 为 16.13% ，离线幅度基线为 68.11% ，绝对降低 51.98 个百分点，相对降低 76.32% 。 HuBERT-Large 上对应值为 12.67% 对 18.78% ，绝对降低 6.11 个百分点。原文完整 Table II (本精简表未列出) 进一步报告 960 小时训练下 HuBERT-Large 最大绝对降低 7.61 个百分点，相对降低 46.04% ，以及 80% 稀疏下 5 倍与 70% 稀疏下约 3.3 倍的统计无损压缩。节点级在各档均优于通道级，而离线节点级在 90% 时反而不如通道级，出现崩塌。

#### 通道级剪枝的实测加速

通道级剪枝可直接缩减矩阵维度，下表精简展示稠密基线与 90% 稀疏在两种模型上的计算量、实时率、加速比与显存。中间档位的连续趋势见原文完整 Table IV ，本精简表未列出，测量条件统一为特定硬件与输入长度，比较时注意加速比基于各自同期稠密计时。

| ID | Target (%) | GFLOPs | Speedup | Memory (MiB) |
| --- | --- | --- | --- | --- |
| 1 | 0 | 148.16 | 1.000× | 518.70 |
| 6 | 90 | 63.80 | 1.618× | 227.62 |
| 7 | 0 | 383.89 | 1.000× | 1423.78 |
| 12 | 90 | 92.48 | 1.868× | 386.68 |

精简子表显示 wav2vec2.0-Base 在 90% 稀疏下计算量从 148.16 GFLOPs 降至 63.80 GFLOPs ，实时率从 0.866×10−3 降至 0.535×10−3 ，加速比为 1.618 倍，显存从 518.70 MiB 降至 227.62 MiB 。 HuBERT-Large 对应加速比为 1.868 倍，显存从 1,423.78 MiB 降至 386.68 MiB 。原文报告 50% 至 90% 区间加速比分别为 1.247 倍至 1.618 倍与 1.289 倍至 1.868 倍，显存降低 30.73% 至 56.12% 与 39.86% 至 72.84% ，测量条件为 NVIDIA H800 、 FP32 、批大小 1 与 10 秒输入。通道级在 60% 以上稀疏普遍优于离线通道级，在 50% 时于 wav2vec2.0-Base 实现 2 倍无损压缩。

为检验训练效率，外部非结构化对比将稀疏度固定在 85% 与 75% ，下表展示参数量、训练耗时与测试集干净划分 WER 。先前方法需超过 40 轮训练，本文方法仅需 30 轮，重点观察同稀疏下精度与耗时的双重优势。参数量相近时 WER 越低越好，耗时越少越好，两者共同反映实用价值。

| ID | System | # Params (M) | WER% |
| --- | --- | --- | --- |
| 2 | SparseWAV2VEC2 (85%) [46] | 22.27 | 8.08 |
| 4 | SASPG wav2vec2.0-Base (85%) | 22.20 | 7.46 |
| 7 | SparseWAVLM+ (85%) [46] | 22.98 | 7.12 |
| 8 | SASPG WavLM-Base+ (85%) | 22.21 | 7.05 |

精简子表显示 wav2vec2.0-Base 在 85% 稀疏下本文方法 WER 为 7.46% ，优于先前方法的 8.08% ，参数量为 22.20M 对 22.27M ，训练仅需 11 小时 30 轮 27K 次更新，而先前方法需超过 40 轮。 WavLM-Base+ 上对应值为 7.05% 对 7.12% 。任务无关评估见原文完整 Table V (本精简表未列出) ，通道级与节点级联合在 4 种模型 100 小时与 960 小时设置下分别在 9 、 8 、 10 、 9 与 9 、 8 、 9 、 8 个子任务中领先，通道级对分布正则的附加参数缩减达 1,542 倍与 2,056 倍。3 种子重复实验显示 70% 稀疏下标准差多在 0.3% 以内，但通道级在 Large 规模下波动可达 1.52% ，且关键词分类等个别子任务存在未胜出情形。

### 方法假设未验证条件与复现核对

结论依赖多项前提。剪枝仅限编码器线性层，卷积提取器与部分偏置保持冻结，稀疏度分母不含冻结部分。通道级聚合分数采用平方范数求和，归一化在全相等时直接置 1 。候选搜索的排序固定为幅度顺序，分布正则采用全局采样，阈值初值与温度退火路径固定，目标达成容差为一个百分点。偏离任一前提可能改变无损阈值，跨稀疏比较需保持相同容差。

实测加速仅在 NVIDIA H800 、 FP32 、批大小 1 与 10 秒输入下取得，未覆盖端侧芯片、流式分块、整数量化或变长输入。节点级非结构化产生不规则稀疏，原文明确需专用库才能加速，常规稠密硬件无法直接获益。评估均为自动指标，未含人工听测。 Table III 更换了微调起点， 960 小时与 100 小时预算相同但数据轮次不同，跨表比较需注意起点差异，方差验证仅覆盖 70% 稀疏与 5 个 SUPERB 任务。

作者代码仓库 <https://github.com/hanyxu/SASPG-pruning> 当前可用，说明文档覆盖不完整，第三方模型链接仅证明原文提及，不代表作者开源，权重下载与一键运行状态原文未明确。训练超参数、惩罚系数、学习率与更新步数均已披露，随机性以 3 个种子在 70% 稀疏与 5 个 SUPERB 任务上验证，其余设置的方差原文未披露。复现时需对齐容差判定与层匹配集合，否则稀疏度与精度难以对齐。

选型上追求精度保留可优先节点级， 80% 以内容易维持统计无损，追求硬件友好可选用通道级， 50% 时在 wav2vec2.0-Base 上仍保持无损并获得约 1.25 倍加速。数据规模从 100 小时增至 960 小时普遍降低绝对 WER ，但相对排序保持稳定。动态惩罚与拉格朗日变体在不同稀疏与模型上各有胜负，部署前宜在目标稀疏附近小范围试探阈值初值与惩罚强度。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率帧长与码率，仅明确剪枝对象为编码器线性层，稀疏度按可剪枝参数统计，实测条件为 10 秒输入与 FP32 推理
- **训练与评测数据**：LibriSpeech 100 小时与 960 小时子集用于专用剪枝， SUPERB 基准 10 项下游任务用于通用评估，其中说话人辨认 SID 学习率特调为 5×10−3 ，其余遵循默认配置
- **算力与训练耗时**：训练硬件型号与数量原文未披露，声学前向测量使用 NVIDIA H800 ，条件为 FP32 、批大小 1 与 10 秒输入
- **核心超参数与配置**：优化器为 AdamW ，批大小为 32 ，峰值学习率为 2×10−4 ，含 10% 线性预热，阈值初值为 1×10−5 ，温度从 0.5 余弦退火至 0.01 ，动态惩罚系数按模型与稀疏分档，拉格朗日乘子学习率为 2×10−2 ，蒸馏分 50,000 步联合与 25,000 步继续两阶段
- **推理速度与部署开销**：通道级在 wav2vec2.0-Base 上加速比为 1.247 倍至 1.618 倍，在 HuBERT-Large 上为 1.289 倍至 1.868 倍，显存降低约三成至七成，节点级不规则稀疏需专用库加速，参数量从约 95M 压缩至约 23M
- **开源产物与协议状态**：作者代码仓库 <https://github.com/hanyxu/SASPG-pruning> 当前可用，说明文档覆盖不完整，第三方模型链接仅证明原文提及，不代表作者开源，权重下载与一键运行状态原文未明确
- **附录与补充材料要点**：原文未披露附录证明补充消融与许可限制，仅在正文报告三种子方差与不同起点对照

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.38714v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：节点级SASPG在90%稀疏度下Base平均WER16.13较同粒度幅度剪枝68.11绝对降低51.98，系统性避免崩溃。

- 核心优势：通道级在H800上以FP32批量1十秒输入实测前向RTF加速达1.62倍与1.87倍，峰值显存下降超56%与72%。

- 核心优势：任务无关蒸馏后在四种架构多数SUPERB子任务优于幅度剪枝与DPHuBERT，且剪枝专用参数减少达2056倍。

- 主要短板：评测限于LibriSpeech英语朗读与SUPERB十任务，缺少噪声远场口音多语种泛化证据。

- 主要短板：增广拉格朗日变体在960h Base通道90%平均WER42.36差于幅度剪枝39.90，约束优化稳定性呈设置相关。

- 主要短板：硬件收益仅为FP32批量1声学前向RTF与显存，未含端到端解码时延与量化部署且节点稀疏未报告同等加速。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
