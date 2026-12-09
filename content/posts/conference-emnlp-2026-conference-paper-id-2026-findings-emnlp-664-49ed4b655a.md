---
title: "TARQ: Tail-Aware Reconstruction Quantization for Rare-Word Robust Automatic Speech Recognition"
date: 2026-12-01
draft: false
description: "针对重构量化按词频加权导致稀有词退化更大的问题，TARQ 以每层闭式迹均衡加可选残差修正校准度量，在八个骨干上降低稀有词误差并保持普通误差稳定，代价是残差使离线转换耗时接近翻倍。"
tags: ["模型量化", "鲁棒性", "语音", "语音识别"]
categories: ["emnlp-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "尾部感知重构量化如何改善稀有词识别"
paper_digest_original_title: "TARQ: Tail-Aware Reconstruction Quantization for Rare-Word Robust Automatic Speech Recognition"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.664"
paper_digest_workbench_source_sha256: "22a48eed0ee07e9487617e37b3b8b4d0c2b94717c2b72a31f57ffeeeb29d750e"
paper_digest_workbench_record_url: "https://aclanthology.org/2026.findings-emnlp.664/"
paper_digest_workbench_pdf_url: "https://aclanthology.org/2026.findings-emnlp.664.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: available
paper_digest_primary_task: "语音识别"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对重构量化按词频加权导致稀有词退化更大的问题，TARQ 以每层闭式迹均衡加可选残差修正校准度量，在八个骨干上降低稀有词误差并保持普通误差稳定，代价是残差使离线转换耗时接近翻倍。"
paper_digest_reader_sections: [{"heading":"频率加权校准为何在稀有词上系统性失准","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"TARQ 如何改写校准度量而不更换求解器","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"每层迹均衡与传播感知残差如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主精度与实体迁移显示稀有侧收益","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"量化部署加速与离线转换代价如何权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"组件消融与校准控制指向何处","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"边界失效与复现核对清单","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Boson AI","McGill University"],"name":"Xinyu Wang"},{"affiliations":["McGill University"],"name":"Ziyu Zhao"},{"affiliations":["Boson AI"],"name":"Ke Bai"},{"affiliations":["Boson AI"],"name":"Silin Meng"},{"affiliations":["Boson AI"],"name":"Dongming Shen"},{"affiliations":["McGill University"],"name":"Xiao-Wen Chang"},{"affiliations":["Arizona State University"],"name":"Yixuan He"}]
paper_digest_abstract_sha256: "b8eeb5f645b658c2f71a16015de1a2162678a219c1a71c753c7f6df0b6546fce"
paper_digest_sidecars: {"citation.bib":{"sha256":"fa1ccfc2032cea8eff9dfaa5aab7311a0724ce35b3f696c6d9386cb00ca001ef","url":"/audio-research-portal/client/papers/2026-12-01/conference-49ed4b655af3cb7f3a05e11f/citation.bib"},"citation.json":{"sha256":"bfc3412b294e93dab1ca83b44a8a57869f2179257bf3f6b1477a9e47dcc08e72","url":"/audio-research-portal/client/papers/2026-12-01/conference-49ed4b655af3cb7f3a05e11f/citation.json"},"citation.ris":{"sha256":"0e45bbaf9679710a90aa65a31d08417165110878ab59e02ead2655be9590f71c","url":"/audio-research-portal/client/papers/2026-12-01/conference-49ed4b655af3cb7f3a05e11f/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a00523e3a2a9b835044f3a403aedd24ee5b1751b232ee9065c2d57e3c57aab98","url":"/audio-research-portal/client/papers/2026-12-01/conference-49ed4b655af3cb7f3a05e11f/rethink-context.json"}}
paper_digest_paper_id: "conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.664"
paper_digest_source_kind: conference
paper_digest_conference_id: "emnlp-2026"
paper_digest_conference_name: "emnlp-2026"
paper_digest_doi: "10.18653/v1/2026.findings-emnlp.664"
paper_digest_conference_doi: "10.18653/v1/2026.findings-emnlp.664"
paper_digest_conference_record_url: "https://aclanthology.org/2026.findings-emnlp.664/"
paper_digest_conference_pdf_url: "https://aclanthology.org/2026.findings-emnlp.664.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "d4481dafc18e7ff489725289c06279973ecc85aff348f3019ba1a332ae2215dc"
paper_digest_api_reader_plan_sha256: "8a1aa68cb58c7ce80f5d8df9e272a3a3cb85711131ffcbd0bebef1daad91d6ab"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6eb8b7c97144f3da1578d2f71958c6bb0b7bc09020a8b53d1edfee37c41cb1dd"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "0d427ac43ea44fe9401ac2819686ef08210527f667fb4c8f2c408759eb7893bc"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9ee79d957824e9e25d44d86d435477f14b130a7f839fc98ed49c575424a238be"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "19ecf22c2d9360792988bf00c23f41a705116c4c76ccb666bfa548317304c6f2"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
paper_digest_scoring_contract: "api-scoring-audit"
paper_digest_scoring_schema_fingerprint: "bb0ed84531dfdde82b493a3463062fd1cdfe6416d1d35fb8b41d6e2537a6bfd4"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"method","id":"method.quantization","label":"模型量化"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.asr","label":"语音识别"}]
paper_digest_primary_method: "模型量化"
paper_digest_conference_structure: pdf-visual-tables-v2
---

# 📄 尾部感知重构量化如何改善稀有词识别

> 英文题目：*TARQ: Tail-Aware Reconstruction Quantization for Rare-Word Robust Automatic Speech Recognition*

> 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.664`
> DOI：`10.18653/v1/2026.findings-emnlp.664`
> Track：Findings of EMNLP 2026




> 来源为官方会议 PDF（布局增强抽取）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。


> 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.664/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.664.pdf)

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音识别](/audio-research-portal/papers/?concept=task.asr)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型量化](/audio-research-portal/papers/?concept=method.quantization)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 7.6/10 | 工程/实践 6.0/10

排名：前50% | 文档类型：方法研究

## 👥 作者与机构

- Xinyu Wang：Boson AI；McGill University
- Ziyu Zhao：McGill University
- Ke Bai：Boson AI
- Silin Meng：Boson AI
- Dongming Shen：Boson AI
- Xiao-Wen Chang：McGill University
- Yixuan He：Arizona State University

## 📌 核心摘要

**问题与瓶颈：** 面向自动语音识别的纯权重后训练量化将每个线性层全精度矩阵替换为 4 比特整数近似，激活保持浮点，校准目标是使单层输出重建误差在少量校准话语上最小。现有数据感知方法对全部校准位置取平均，隐含按语料词频加权，常见词主导优化，稀有词仅按出现比例获得校准质量。姓名、数字与领域词多属低频，在扰动下更易改变解码结果，而聚合词错率分母由常见词主导，掩盖了尾部退化。这种频率加权失配导致稀有词方向校准质量系统性不足，成为尾部鲁棒性的根本瓶颈。

**核心思路与方法架构：** 与最接近的贪心逐列量化基线相比，改动在校准度量而非求解器，保留标准逐层序列投影流程。方法为每层构建常见与尾部二分二阶矩，按词典 wordfreq 中 Zipf 值低于 3 划分位置，稀有系数取常见迹与尾部迹之比实现期望质量均衡，可选残差步用同一均衡度量校正前层量化漂移。单条校准话语沿部分量化网络前向得到每层输入向量，累积组二阶矩并计算迹比，两次投影均落回 W4G128 格点，不存储浮点残差，不更新梯度，不使用实体标注。标签可由模型假设直接导出，无需真实转录本、精选校准集、验证解码或额外训练，因而保持标注无关与闭式求解的轻量特性。

**关键实验与核心代价：** 主网格在 8 个骨干与 6 个测试集上取均值，指标为词错率（Word Error Rate, WER, 越低越好 ↓）与稀有词词错率（rare-Word Error Rate, rare-WER, 越低越好 ↓）。在 LibriSpeech-clean 校准与 W4G128 下，Whisper-tiny 普通 WER 为 GPTQ 17.86% 与 TARQ 14.03%，稀有词 WER 为 60.04% 与 55.93%，后者更低；Whisper-base 稀有词 WER 为 GPTQ 47.57% 与 TARQ 43.96%，OmniQuant 45.27% 与 TARQ 43.96%，后者更低；Qwen3-ASR-0.6B 稀有词 WER 为 34.11% 与 32.78%，后者更低。跨 6 种校准语料四骨干均值稀有词 WER 摆动为 TARQ 0.63 个百分点，低于 GPTQ 2.51 个百分点、AWQ 5.95 个百分点与 OmniQuant 0.78 个百分点。主导收益来自均衡度量，残差为小幅精修，离线转换时间在两骨干上增加 82.7% 至 87.8%，推理无额外开销。实体密集基准上同样在无实体监督下保持转移效果，部署仍为标准 4 比特权重模型并共享加速与显存收益。

**适用边界与深读导览：** 该结论仅在重建式量化已产生可观稀有词间隙且校准语料由常见词主导时成立，当量化接近全精度或尾部间隙很小时增益会收窄。在短语境稀有名词被高频音近词替换、朴素叠加离群稀疏结构产生覆盖冲突时会出现退化，德语多语种、 W3G64 极低比特与 10 小时量化感知训练仅为小样本试点尚未充分验证，需配合正交门控或推理时上下文偏置等外部机制。欲复现权衡与定位失效，可按需查阅下文方法推导与架构细节章节核对均衡度量假设，并查阅下文消融分解与部署实测章节对照分数据集明细与开销。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 频率加权校准为何在稀有词上系统性失准

自动语音识别需要把连续语音映射为文字序列，部署时常受显存与带宽限制。权重-only 量化只压缩每个线性层的权重矩阵，激活保持浮点，目标是在少量校准话语上让量化后输出接近全精度输出。本文聚焦 4 位整数组大小 128 的 W4G128 设定，校准预算为 128 个话语，评测指标为普通词误差率与稀有词误差率，两者方向均为越低越好。稀有词指词频工具中 Zipf 评分低于 3 的词，即每 1,000,000,000 词不足一次的词，常见词为其余词。

为看清频率加权如何留下痕迹，下面先看诊断图。该图左列比较 8 个骨干每层校准迹质量中稀有位置占比，中列比较不同量化求解器的常见与稀有退化，右列展示收紧优化迭代的效果。阅读时请注意纵轴单位、误差线含义与横轴对数刻度，避免把重构损失下降直接等同于识别误差下降。

[![原论文 Figure 1：Diagnosis of frequency-weighted PTQ. (a) Raw Hessian rare-mass share: across all eight backbones,…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b6efe2483707/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b6efe2483707/figure-1.png)

*论文图 1：频率加权损伤诊断：稀有迹占比、组间退化与收紧优化效果（原论文 Figure 1）。*

像素显示 3 点一致证据。左列 8 个骨干稀有迹占比仅 6.89% 至 7.16%，其中 Whisper 系列约 6.89% 至 6.90%，Qwen3-ASR-0.6B 为 7.16%，Qwen3-ASR-1.7B 为 7.14%，Voxtral 为 6.98%，与约 7% 的词频占比接近。中列 4 种求解器稀有退化均高于常见退化，RTN 为 1.23 个百分点对 3.74 个百分点，GPTQ 为 0.53 个百分点对 2.95 个百分点，AWQ 为 0.85 个百分点对 3.92 个百分点，OmniQuant 为 0.88 个百分点对 3.20 个百分点。右列蓝色重构损失比从 0.94 降至 0.67，绿色普通词误差率停留约 10% 后升至 17.0%，橙色稀有词误差率由 46.3% 升至 58.2%，收紧优化未修复稀有误差。

上述现象指向校准度量本身。重构损失按校准位置平均，等价于按语料词频加权，常见与稀有组权重约为 \(1-p\) 与 \(p\)，\(p\) 约为 0.07，稀有组仅获少量优化质量。聚合词误差率分母由常见词主导，因而掩盖稀有退化。由此，更用力最小化同一加权目标不能改变组间平衡，必须在度量层面把常见均值与稀有均值重新配平，这正是后文方法的出发点。

### TARQ 如何改写校准度量而不更换求解器

与最近既有基线相比，TARQ 保留 GPTQ 式逐列投影求解器与 W4G128 格点，不引入额外训练或验证解码。改动集中在校准度量，把频率加权混合替换为常见与稀有均衡加权。核心为 RAREBAL，每层用一个闭式标量均衡两组迹质量，可选残差步骤在同一度量下修正序列量化漂移。标签无需实体标注，可用静态词表或全精度假设得到，校准仍为单次通过。

教学例子以 1 秒校准音频为示意，流程按序推进。第一步，音频经全精度骨干得到每层输入激活与参考或假设转写。第二步，按 \(Zipf \lt  3\) 查表为每个校准位置打上常见或稀有标记。第三步，分组累计二阶矩并计算迹比得到每层标量。第四步，在均衡度量下执行 GPTQ 逐列量化。第五步，用传播感知方向构造目标并二次投影回同一格点。原文未披露采样率、帧率与特征维度，此处不虚构具体张量形状，仅强调分支在度量处汇合。默认校准取 128 个话语，与基线协议对齐，另有 32 至 512 话语的预算扫描与 6 种校准语料对照，含按稀有密度构造的 3 类稀有偏置池，用于检验语料稳定性。

训练目标与参数冻结边界清晰。全部骨干权重在校准前冻结，不做梯度更新，不用任务损失反向。唯一可调的是量化整数格点选择，目标是最小化均衡度量下的层输出重构误差。梯度流不进入模型参数，仅用于求解器内部的误差传播与一维系数拟合。残差步骤复用同一均衡度量，避免序列推进时退回频率加权几何。8 个骨干覆盖 3 种结构，包含 5 个 Whisper 尺寸与两个 Qwen3-ASR 尺寸及 Voxtral-Mini-3B，评测覆盖 6 个英语通用域数据集，比较在相同量化格点与相同解码子采样下配对进行。

推理与部署执行路径与标准 4 位权重模型一致。返回权重仍在 W4G128 格点，无浮点残差与额外推理状态，可直接装入 INT4 核。原文披露单张 A100 与 AMD EPYC 上的墙钟加速与峰值显存下降，以及离线转换耗时，延迟与吞吐随音频时长与线程数变化，具体数值在结果部分集中讨论，本节不提前复述。稀有词误差率把分母限定在稀有参考词，总体误差率共用全部词，二者分工揭示被总体指标掩盖的尾部损伤。

比较条件固定量化位宽与分组，权重取 4 位且组大小为 128，激活保持浮点，GenPTQ 为混合精度平均 4 位对照。主表在 LS-clean 校准下报告 6 个数据集均值，交叉语料扫描另换校准池而评测子采样不变，保证方法间配对可比。实体丰富评测仍用 LS-clean 校准且不加实体监督，用于检验词频代理向显式实体域的迁移。

### 每层迹均衡与传播感知残差如何分工

RAREBAL 为两桶划分的最简实例。记每层输入激活为向量，常见组与稀有组各累计外积和得到二阶矩。组贡献在各向同性扰动假设下正比于迹，因而迹是与重构目标直接挂钩的标量质量。系数取常见迹除以稀有迹加极小量，使加权后两组期望质量相等，对应 50 对 50 的代数配平，而非对部署代价的主张，代价比 \(c\) 可在此基础上伸缩。频率混合中尾部占比约为 0.07，因而降低重构损失主要由常见项主导，尾部仅按语料频率获得优化质量，这正是诊断部分指出的隐式加权。

迹差距主要来自词数而非方向。原文比较保留激活能量的迹均衡与单位迹归一，后者把每个位置外积归一到单位迹，仅保留方向。定性结论是计数解释大部分组间差距，但丢弃能量会削弱度量，两骨干上单位迹变体均更差。具体数值留待消融部分集中呈现，此处只强调 RAREBAL 选择重标稀有总质量而保留组内能量分布。校准批上稀有迹份额接近词数份额，说明差距主要由计数驱动，但每位置能量仍有用，保留能量有助于保持度量强度。

残差修正处理序列漂移。当逐层量化推进到第 \(l\) 层时，输入已偏离全精度轨迹。方法用全精度与部分量化激活的交叉矩构造传播方向，经阻尼求逆得到连续目标，再以与假设位移的一维最小二乘拟合标量步长，最后在同一均衡度量下二次投影回格点。该步为可选求解器精修，不引入第二套加权机制，离线转换时间接近翻倍但不增加模型体积与推理延迟。方向由输入误差交叉矩经阻尼求逆得到，系数由试探位移与方向在均衡度量下的内积比拟合，保证序列推进不退回原有频率加权几何。

算法每层仅需两个可解释旋钮，稀有划分阈值取 \(Zipf \lt  3\)，代价比默认取 \(c = 1\)。组大小固定为 128，位宽为 4 位，阻尼用于数值稳定。流程为先算均衡度量并做一次试探量化，再算方向与系数并做二次投影。标签来源可用参考转写或全精度假设，后者在小规模预试验中保留改进且无需真实转写，因而称为无需标注而非无需音频。阈值在 2 至 4 间排序稳健，代价比在 0.25 至 4 间变化平缓，默认 1 在 Qwen 上为明确最优点，残差增益较小且更依赖骨干，预算紧张时可只用均衡度量。

### 主精度与实体迁移显示稀有侧收益

评测覆盖 8 个骨干与 6 个数据集。骨干含 Whisper 微型 39M 至 Whisper 大型第三版 1.55B、Qwen3-ASR 0.6B 与 1.7B、Voxtral-Mini-3B 3B，论文给出各骨干名称与参数量。数据集为 LibriSpeech 清晰集与困难集、SPGI、VoxPopuli、GigaSpeech 与 TED-LIUM，每集取 3,000 个话语子集，仅 VoxPopuli 测试集不足取全量 1,842 个，同一子集配对比较所有方法。量化统一为 W4G128 仅权重，GenPTQ 为平均 4 位混合精度。指标为普通词误差率与稀有词误差率，方向越低越好，均为自动解码得分，无人工听测。校准默认用 128 个话语，稀有划分取词频分值小于 3，尾部占比约 0.07，组内损失按组内平均计算。

#### 普通与稀有增量的不对称分布

下面热力图汇总 8 个骨干乘 5 种方法在 6 集均值上相对全精度的增量，左为普通词增量，右为稀有词增量，颜色越深退化越大。右侧折线比较 6 种校准语料下的均值稀有词误差率与跨语料极差。阅读时注意普通侧整体偏浅而稀有侧更深，TARQ 列以方框标出，折线图纵轴为均值稀有词误差率，横轴为校准语料，图例给出极差。

[![原论文 Figure 2：(a, b) Headline accuracy across 8 backbones × 5 PTQ methods (W4G128, mean over 6 ASR test sets).](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b6efe2483707/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b6efe2483707/figure-2.png)

*论文图 2：八骨干精度热力图与六语料稳定性折线：普通与稀有增量对比（原论文 Figure 2）。*

像素显示不对称确在稀有侧。左图普通增量普遍偏浅，TARQ 列为 2.9、0.9、0.2、0.0、0.0、0.5、0.1 与 0.5 个百分点，在八行均为最低或并列最低。右图稀有增量更深，TARQ 列为 5.1、1.5、负 2.4、1.4、0.0、2.3、0.9 与 1.9 个百分点，其中 Whisper 小型负值表示优于全精度。例外是 Whisper 中型与 Voxtral-3B 两格，混合精度 GenPTQ 以 0.6 个百分点对 1.4 个百分点与 1.8 个百分点对 1.9 个百分点略优，原文图注的一致最接近表述在此两格不成立。

右折线 TARQ 极差为 0.63 个百分点，低于 GPTQ 的 2.51、AWQ 的 5.95 与 OmniQuant 的 0.78，曲线最低且最平。六语料中 TARQ 在 5 个语料居首，仅 VoxPopuli 语料上 GPTQ 略低，为唯一非第一。人工以稀有密度构造校准池虽能改善 GPTQ，但 TARQ 在普通 LS-clean 校准下的均值已低于 GPTQ 在任意语料下的最优，说明度量层再平衡比更换校准池更直接。校准语料变化时迹比随之自适应，这是跨语料稳定的来源。

#### 实体密集基准的迁移验证

为检验词频代理能否迁移到显式实体密集数据，表 1 在 LS-clean 校准下比较 ProfASR 与 ContextASR-Speech-En，覆盖 Whisper-base 与 Qwen3-ASR-1.7B。每格报告普通词误差率与稀有词误差率，单位均为 %，越低越好，FP16 为斜体参考，其余为参与比较的量化方案，含 RTN、GPTQ、AWQ、OmniQuant 与 TARQ。

| method | P | ProfASR R | W-base ContextASR P | R | P | ProfASR R | Q3-1.7B P | ContextASR R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| FP16 | 13.22 | 52.38 | 45.74 | 67.54 | 6.13 | 17.01 | 7.26 | 13.57 |
| RTN | 13.86 | 56.35 | 50.48 | 72.41 | 7.37 | 22.95 | 10.62 | 19.69 |
| GPTQ | 13.41 | 54.97 | 46.42 | 69.60 | 6.45 | 19.65 | 8.89 | 17.67 |
| AWQ | 14.94 | 57.48 | 49.02 | 72.36 | 6.53 | 19.44 | 11.33 | 17.67 |
| OmniQuant | 13.95 | 55.45 | 51.23 | 72.92 | 6.83 | 19.94 | 10.24 | 18.59 |
| TARQ | 12.92 | 54.18 | 45.32 | 68.70 | 6.45 | 18.96 | 8.77 | 17.56 |

表中 TARQ 在 8 个普通与稀有格均为最低或并列最低。Whisper-base 上相对 GPTQ 普通侧降低 0.49 与 1.10 个百分点，稀有侧降低 0.79 与 0.90 个百分点。Qwen3-ASR-1.7B 上 ProfASR 普通侧与 GPTQ 并列 6.45%，ContextASR 普通侧领先 0.12 个百分点，稀有侧分别领先 0.69 与 0.11 个百分点。最强收益出现在基线稀有差距大的小模型，大模型绝对增益收窄。

这种迁移不依赖实体标注。校准全程只用词频划分尾部与常见部，以逐层迹比均衡两部质量，再以同一度量做序列残差修正，不引入实体标签、精选校准集、验证解码或额外训练。标记可由全精度假设转写得到，无需真实转写。实体密集集上仍取胜，说明常见与尾部失衡的诊断抓住了量化舍入的主要偏差，而非某一数据集的偶然分布。全部为自动指标，无人工听测，实体评测仅两骨干，德语与声调语言等未在此表验证。

### 量化部署加速与离线转换代价如何权衡

部署评测区分一次离线转换与多次在线推理。GPU 为单张 A100，CPU 为 AMD EPYC 7V12，分别用 whisper.cpp 与 qwen3-asr.cpp 及 Marlin INT4 核。GPU 墙钟对 Whisper-large-v3 与 Voxtral 用 30 秒音频端到端，其余用 11 秒，CPU 行用 11 秒并比较 4、8 与 16 线程。指标为相对全精度的加速比与峰值显存下降，实时因子小于 1 表示跟上直播，转换耗时单独计量。

#### 加速与显存的模型间差异

下面 3 组柱状图分别显示 GPU 加速、8 线程 CPU 加速与 GPU 峰值显存下降，横轴均为 7 个骨干，纵轴为倍数或百分比，Voxtral 无 CPU 行。阅读时注意小模型 GPU 耗时受固定开销主导，CPU 加速随模型增大而增大，显存下降与模型体积相关，不把离线转换耗时误读为推理延迟。

[![原论文 Figure 4：Deployment profile. (a) INT4 wall-clock speedup over FP16 on a single A100; (b) the same…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b6efe2483707/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/emnlp-2026/b6efe2483707/figure-3.png)

*论文图 3：INT4 部署画像：GPU 加速、CPU 加速与峰值显存下降（原论文 Figure 4）。*

像素显示大模型获益最清晰。GPU 加速为 1.06 倍、1.10 倍、1.46 倍、1.63 倍、1.06 倍、2.18 倍与 1.41 倍，Qwen3-ASR-1.7B 最高。8 线程 CPU 加速为 1.53 倍、1.69 倍、2.39 倍、2.32 倍、1.24 倍与 1.43 倍，Voxtral 记为不可用。峰值显存下降为 38%、56%、66%、67%、33%、46% 与 59%。小 Whisper 在 GPU 上因约 0.9 秒固定开销加速有限，CPU 上 INT4 使 Whisper-large-v3 从非实时进入实时，具体阈值见附录表格。

#### 离线转换耗时的取舍

表 2 记录离线转换耗时，单位为秒，残差开销相对 RAREBAL 计算。两行为 Whisper-base 与 Qwen3-ASR-0.6B，三列为 GPTQ、RAREBAL 与完整 TARQ，最后一列为额外百分比。该耗时一次支付，不计入推理。

| Backbone | GPTQ | RAREBAL | TARQ | Residual add. |
| --- | --- | --- | --- | --- |
| W-base | 36.2 | 39.9 | 74.9 | +87.8% |
| Q-0.6B | 171.2 | 176.7 | 322.9 | +82.7% |

两骨干上 RAREBAL 耗时与 GPTQ 接近，完整 TARQ 为 74.9 秒与 322.9 秒，额外开销为 87.8% 与 82.7%。该代价不改变部署体积与推理延迟，用户预算紧张时可只用 RAREBAL。原文强调加速与显存数字为所有 W4G128 方案共享，并非 TARQ 独有，TARQ 贡献是以更低稀有误差交付这些收益。

### 组件消融与校准控制指向何处

消融在 Whisper-base 与 Qwen3-ASR-0.6B 上分离 RAREBAL 与残差，并检验加权来源与能量归一。评测为六数据集均值，校准用 LS-clean，量化为 W4G128。基线为 GPTQ，对比仅加均衡度量、仅加残差与两者结合。另有随机与常见加权对照、代价比扫描与 Zipf 阈值扫描，细节见附录，此处集中两张可运行策略表。

#### 两组件的相对贡献

表 3 为组件消融，每格为六数据集均值普通词误差率与稀有词误差率，单位均为 %。四行为 GPTQ、仅加均衡度量、仅加残差与完整 TARQ，分上下两块对应两骨干。加粗为该块该指标第一，下划线为第二，完整 TARQ 结合两者。

| Model Method | Plain WER | Rare-WER |
| --- | --- | --- |
| GPTQ | 9.48 | 47.58 |
| +rareBAL | 9.26 | 44.63 |
| W-b |  |  |
| +residual | 9.38 | 45.07 |
| TARQ | 9.31 | 43.96 |
| GPTQ | 6.76 | 34.11 |
| +rareBAL | 6.56 | 32.80 |
| Q-0.6B |  |  |
| +residual | 6.62 | 33.29 |
| TARQ | 6.57 | 32.78 |

两骨干上均衡度量承担主要收益，Whisper-base 稀有侧从 47.58% 降至 44.63%，Qwen3-ASR-0.6B 从 34.11% 降至 32.80%。仅残差分别降至 45.07% 与 33.29%，幅度较小且更依赖骨干。两者结合为 43.96% 与 32.78%，增益次可加，符合同几何上先后作用的预期。普通侧保持在 9.26% 至 9.48% 与 6.56% 至 6.76% 区间，未见聚合回退。

#### 能量归一与外部对照

表 4 检验迹中能量是否可丢弃，对比保留能量的迹均衡与把每位置外积归一到单位迹的仅计数变体。每格仍为普通与稀有均值，单位为 %，覆盖两骨干。若计数已解释大部分质量，单位迹应不差太多，反之则说明方向之外能量仍有用。

| Backbone | Trace equalization | Unit-trace variant |
| --- | --- | --- |
| W-base | 9.09/48.81 | 9.20/49.61 |
| Q-0.6B | 5.93/35.96 | 5.99/36.55 |

同表内比较显示单位迹变体两项均更差，Whisper-base 为 48.81% 对 49.61%，Qwen3-ASR-0.6B 为 35.96% 对 36.55%，普通侧亦略高。配对预试验用每集 300 话语固定子集，基线数值与主表不可跨表比较。原文另报告六集配对自助区间，点估计均偏向均衡度量，三区间不含零，无区间完全偏向基线。随机与常见加权对照均未复现收益，代价比在 0.25 至 4 范围内默认 1 稳健，短话语语音邻近替代为已知残留失效。

### 边界失效与复现核对清单

方法范围限定于暴露逐层二阶矩的重构式量化，不直接适用于无数据方案、旋转格码或激活量化到 4 位的设定，组外不对称是否成立仍开放。位宽证据以 W4G128 主网格为核心，仅在两骨干上覆盖 3 种组大小与 W3G64 八设置，W2 与更大规模低位评测未验证，绝对增益随基线距全精度距离变化，大模型增益收窄为改进空间效应而非参数量主张。固定骨干由 W4G64 转向 W3G64 时，W-base 增益由 1.47 个百分点升至 3.35 个百分点，Q-0.6B 由 0.21 个百分点升至 3.96 个百分点，支持改进空间解释。主网格 8 个骨干总体误差率均为第一，稀有误差率 6 个骨干第一，另两个单元由混合精度方案以微弱差距领先。

#### 稀有划分与阈值选择

稀有代理用词频而非任务敏感度，阈值取 \(Zipf \lt  3\)。附录显示阈值在 2 至 4 间排序稳健，总体误差率随阈值波动仅 0.2 至 0.3 个百分点，代价比默认 1 在 Qwen 上为明确最优点。单位迹归一化对照在两骨干上均变差，说明在保留方向的同时保留每位置能量更有利。教师强制交叉熵与经验 Fisher 对照需反向传播且未超词频划分，本轮仅两骨干配对预试验，不作最优性断言。阈值取 4 从不最优，说明需真正隔离低频词，纳入中频词会稀释重标信号。

#### 短话语下的语音邻近替代

残留失效集中在短话语单稀有专有名词，层级均衡可能把稀有词推向高频语音邻近，如 bartley 被替代为 partly，而基线多为语音碎裂。迹均衡保证校准批平均意义下两部期望损失相近，当评测话语尾部占比远离批平均时，逐话语保护并不保证，常见侧梯度仍可把嵌入推入邻近高频词盆地。较长话语中尾部局部损失占比足够大，分离得以保持，这与主表单调改进一致。该模式可用推理时上下文偏置互补，原文未与 TARQ 联合验证。短话语指 10 个词以下，较长话语指 10 至 20 个词以上，逐话语加权会破坏单标量闭式简洁性，且在 128 话语下易记忆化，因而未采用。

#### 评测约定与复现边界

评测约定影响绝对值。稀有词误差率把插入误差归于对齐参考位置，邻近稀有参考的插入计为稀有相关，改换归属会平移绝对值但对各方法一致。语言以英语通用域为主，德语预试验仅单骨干单语料 500 个话语，总体误差率降低 2.96 个百分点而稀有误差率降低 1.44 个百分点，声调语言、语码切换与垂直域未验证。量化感知训练预试验在 128 话语与 10 小时两档未超主表，附录另有与 SmoothQuant 与 SpQR 的嫁接，强基线上需正交门避免重复覆盖。六语料交叉扫描中均衡方法摆动为 0.63 个百分点且均值最低，显著小于换校准池的增益，说明度量级重标比换池更有效。

复现核对区分三件事。代码方面，原文记录校准与评测脚本、环境与超参，本次未收到可验证的可用资源记录，故不作可用性判断。权重方面，论文给出骨干名称与参数量，量化检查点发布计划见附录，是否可直接运行待核对。数据方面，六标准集与两实体集为论文所用基准，子采样与划分已说明，不作可达性断言。工程选型上，转换预算紧张可只用 RAREBAL，推理收益与标准 4 位方案共享，选型应以稀有误差与离线耗时共同决定。校准与转换在单卡分钟级完成，解码占主要开销，评测采用固定子采样配对比较以控制开销。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：量化为 W4G128 仅权重，激活保持浮点，GPU 与 CPU 评测分别用 11 秒与 30 秒音频，CPU 比较 4、8 与 16 线程，原文未披露采样率与帧步长
- **训练与评测数据**：无模型训练阶段，仅用 128 个话语做校准，语料含 LibriSpeech-train.100、SPGI-S 训练集与 VoxPopuli-en 训练集及三种稀有偏置池，评测用六个英语集各 3,000 个话语子集与两个实体密集基准
- **算力与训练耗时**：单张 NVIDIA A100 80 GB 用于校准转换与 GPU 评测，AMD EPYC 7V12 用于 CPU 评测，解码分布于 4 张 A100 约两周墙钟，校准转换 Whisper 约 5 分钟内，Qwen3-ASR 约 15 分钟，Voxtral 约 30 分钟
- **核心超参数与配置**：位宽 4 位，组大小 128，阻尼 0.01，稀有阈值 Zipf 小于 3，代价比 c 等于 1，GPTQ 按公开实现，OmniQuant 200 次迭代，学习率 5e-3
- **推理速度与部署开销**：推理为标准 W4G128 格式，INT4 相对 FP16 在 A100 上加速 1.06 倍至 2.18 倍，8 线程 CPU 上 1.24 倍至 2.39 倍，峰值显存下降 33% 至 67%，残差使离线转换增加约 82.7% 至 87.8% 但不增加推理开销
- **开源产物与协议状态**：原文提及代码与检查点发布计划，本次未收到来源绑定且完成验证的资源记录，不作可用性判断
- **附录与补充材料要点**：附录含数据集划分与自助区间、模型体积与耗时、GPTQ 回顾、加权来源与代价比、标签来源与能量对照、位宽组大小与德语预试验、阈值稳健性、与 SmoothQuant 与 SpQR 嫁接、延迟显存全表、逐数据集主表、定性示例与失效分析

<details>
<summary>📎 论文与评分元数据</summary>

- 评分：**7.2/10** | 创新 6.4/10 | 技术严谨 7.3/10 | 实验充分 8.1/10 | 清晰度 6.7/10 | 影响力 6.5/10 | 开源 3.0/10 | 可复现 7.6/10 | 工程/实践 6.0/10
- 排名：前50% | 文档类型：方法研究
- 会议身份：`conference:emnlp:2026:conference-paper-id:2026.findings-emnlp.664`
- 会议来源：[官方记录](https://aclanthology.org/2026.findings-emnlp.664/) · [官方 PDF](https://aclanthology.org/2026.findings-emnlp.664.pdf)
- DOI：`10.18653/v1/2026.findings-emnlp.664`
- Track：Findings of EMNLP 2026

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在8骨干×6数据集W4G128主网格上普通WER全部第一且稀有词WER多数领先并无聚合退化。

- 核心优势：直接消融分离RAREBAL主效应与残差精修并辅以跨语料摆动与配对自助区间等多重对照验证。

- 核心优势：以A100与CPU实测给出端到端加速与显存收益并明确声明为共享收益而不夸大独有贡献。

- 主要短板：Zipf稀有度为廉价代理且德语仅单骨干500条试点，W3G64与10小时QAT仅小样本试点验证不足。

- 主要短板：配对自助95%区间在6个数据集中仅3个不含零且增益随量化余量收窄，显著性不完全。

---

[← 返回 emnlp-2026 论文汇总](/audio-research-portal/posts/conference-emnlp-2026/)
