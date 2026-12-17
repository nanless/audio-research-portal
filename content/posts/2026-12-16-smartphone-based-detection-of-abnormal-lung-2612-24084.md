---
title: "Smartphone-Based Detection of Abnormal Lung Sounds Using Domain-Adaptive Deep Learning"
date: 2026-12-16
draft: false
tags: [异常声音检测, 领域适应, Transformer, 数据集]
categories: [论文速递]
description: "在儿科配对数据上，八阶低通对齐是主驱动，方向性 MixStyle 提供较小的外部增益，完整方法在主队列 AUROC 达到 0.911、外部手机队列达到 0.862，但证据限于单一手机型号与受控临床采集。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24084"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "智能手机异常肺音检测：信号对齐与方向性特征混合如何弥合设备差距"
paper_digest_original_title: "Smartphone-Based Detection of Abnormal Lung Sounds Using Domain-Adaptive Deep Learning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24084v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24084v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24084v1.pdf"
paper_digest_version_manifest_sha256: "eef4bcf7fedaba32a0951fbd90cbe0d76b979bf8a0bad8fe5537a5d56ec30a96"
paper_digest_primary_task: "异常声音检测"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.anomaly-detection","label":"异常声音检测"},{"facet":"method","id":"method.domain-adaptation","label":"领域适应"},{"facet":"method","id":"method.transformer","label":"Transformer"},{"facet":"artifact","id":"artifact.dataset","label":"数据集"}]
paper_digest_primary_method: "领域适应"
paper_digest_score: 6.3
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "应用研究"
paper_digest_one_sentence: "在儿科配对数据上，八阶低通对齐是主驱动，方向性 MixStyle 提供较小的外部增益，完整方法在主队列 AUROC 达到 0.911、外部手机队列达到 0.862，但证据限于单一手机型号与受控临床采集。"
paper_digest_reader_sections: [{"heading":"电子听诊器与智能手机的频谱差距为何使直接迁移失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"信号对齐与方向性混合如何把听诊器样本推向手机域","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"一秒音频的张量流与一次 MixStyle 混合的实际算术","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"主队列与外部手机队列中完整方法为何优于仅手机与朴素合并","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"信号对齐是主驱动，方向性混合的增益更小且不总显著","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"外部规模、单一机型与受控采集决定了当前证据的部署边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Applied Artificial Intelligence, Seoul National University of Science and Technology, Seoul 01811, Republic of Korea"],"name":"Seunggyu Jeong"},{"affiliations":["Department of Pediatrics, Woori Children’s Hospital, Guro-gu, Seoul 08291, Republic of Korea"],"name":"Sungwoo Nam"},{"affiliations":["Department of Pediatrics, Woori Children’s Hospital, Guro-gu, Seoul 08291, Republic of Korea"],"name":"Seongkwan Jung"},{"affiliations":["Department of Applied Artificial Intelligence, Seoul National University of Science and Technology, Seoul 01811, Republic of Korea"],"name":"Seong-Eun Kim"}]
paper_digest_abstract_sha256: "184459ac5494420bb322327ab694797ddea880ace799bc402b18b594e6e66e3b"
paper_digest_sidecars: {"citation.bib":{"sha256":"9ca9ed784857231ee2fb0b12452c86749d6695ba6c93c4b42c6b651d608b0ebf","url":"/audio-research-portal/client/papers/2026-12-16/2612-24084/citation.bib"},"citation.json":{"sha256":"4c962aaec39a1f0123c88c11da76c39863e672d78d3c9c9a5e7629ba370dc06a","url":"/audio-research-portal/client/papers/2026-12-16/2612-24084/citation.json"},"citation.ris":{"sha256":"074e9f00bb65fcc734a3dd1ed3433fc4a5198a323e95f94b314447cdb6885d05","url":"/audio-research-portal/client/papers/2026-12-16/2612-24084/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"cfa5c045eaee5a7a802abe675e65f9b256290d546c6f6f8cfec2d4ffb120a034","url":"/audio-research-portal/client/papers/2026-12-16/2612-24084/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "314c7d2193dfc96405c5aa2b0d31a746b21f8e5bb44b5ccd0cf6f547794844cb"
paper_digest_api_reader_plan_sha256: "51e03678ab996a3bf048118c2b5bd7f8dfceba22e263d70da00b068827fc5d86"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "cef1e46206fd5c98b451f61f2d2be8414e118c54d9d33e2bc31c65785417f496"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c330c5674cfc8b4e02bfb0802e1d260dfe46a95f2f48a5b455d6f92c85b43a50"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8c810243805eb0f5db3a8980b5fb3c60a72ec93dd94afd2d3680070a177e9683"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "f5a3ba4809488fe8799a72f8c731f0f43ee63950f170aeb7ce0a253126df0c7e"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 智能手机异常肺音检测：信号对齐与方向性特征混合如何弥合设备差距

> 英文题目：*[Smartphone-Based Detection of Abnormal Lung Sounds Using Domain-Adaptive Deep Learning](https://arxiv.org/abs/2612.24084v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[异常声音检测](/audio-research-portal/papers/?concept=task.anomaly-detection)
- **研究方法**：[迁移学习](/audio-research-portal/papers/?concept=method.transfer) → [领域适应](/audio-research-portal/papers/?concept=method.domain-adaptation)；[Transformer](/audio-research-portal/papers/?concept=method.transformer)
- **研究产物**：[数据集](/audio-research-portal/papers/?concept=artifact.dataset)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.3/10** | 创新 6.3/10 | 技术严谨 6.8/10 | 实验充分 7.4/10 | 清晰度 5.5/10 | 影响力 6.0/10 | 开源 0.0/10 | 可复现 6.2/10 | 工程/实践 5.6/10
>
> DOI：`10.1109/JBHI.2026.3718492`


## 👥 作者与机构

- Seunggyu Jeong：Department of Applied Artificial Intelligence, Seoul National University of Science and Technology, Seoul 01811, Republic of Korea
- Sungwoo Nam：Department of Pediatrics, Woori Children’s Hospital, Guro-gu, Seoul 08291, Republic of Korea
- Seongkwan Jung：Department of Pediatrics, Woori Children’s Hospital, Guro-gu, Seoul 08291, Republic of Korea
- Seong-Eun Kim：Department of Applied Artificial Intelligence, Seoul National University of Science and Technology, Seoul 01811, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 儿童呼吸道筛查需要判断肺音正常与否，任务输入为胸壁采集的数秒肺音片段，输出为正常与异常的二分类，其中异常指出现爆裂音或哮鸣音或两者兼有。电子听诊器信号干净但设备昂贵难以入户，智能手机麦克风普及但频带宽、噪声多且标注稀缺。瓶颈在于器件导致的域偏移，配对分析显示听诊器谱质心均值 77，智能手机原信号均值 959，带宽与滚降同样分离，使仅用听诊器训练的模型在外部智能手机上失效，也使直接合并两种数据反而冲突。家庭采集还会引入放置、衣物摩擦与房间噪声，进一步放大失配。

**核心思路与方法架构：** 与最接近的直接合并基线相比，本文增量是保留音频频谱变换器主干，新增智能手机专用预处理对齐频带，并以方向性混合风格把智能手机风格注入听诊器特征。音频频谱变换器指将对数梅尔谱切分为图像块并用自注意力建模时频模式的分类主干，方向性混合风格指在训练时把目标域频域均值与标准差按 Beta 分布权重混合进源域特征以模拟目标风格的适配操作。智能手机信号先经 1,000 Hz 八阶零相位巴特沃斯低通滤波并从 48,000 Hz 下采样至 4,000 Hz，再重采样至 16,000 Hz 并重复补齐至 4 s。随后以 25 ms 窗与 10 ms 移提取 128 维对数梅尔特征并施加 SpecAugment 掩蔽，训练时仅对听诊器样本以概率 0.5 随机执行一次频轴方向性混合，智能手机样本除常规增强外保持不变，推理时关闭混合。混合后特征经 AST 的 Patch16 切分与位置嵌入，由 [CLS] 表征经线性头输出正常或异常概率，训练目标在智能手机单独训练设置中明确为类别加权交叉熵，判定阈值原文未说明。该链路为离线整段处理，不涉及流式因果约束。

**关键实验与核心代价：** 在主要数据集患者分层 5 折交叉验证的智能手机目标域上，F1 指精确率与召回率的调和平均越高越好，AUROC 指受试者工作特征曲线下面积越高越好，AUPRC 指精确率-召回率曲线下面积越高越好。在该划分 F1 上，提议方法 0.802 高于仅智能手机训练的 0.732。在同一划分同一子组 AUROC 上，提议方法 0.911 高于仅智能手机训练的 0.862。在独立外部智能手机队列的同一任务上，提议方法 F1 为 0.744，高于仅智能手机训练的 0.679。在该外部队列 AUROC 上，提议方法 0.862 高于仅智能手机训练的 0.767。主导消融显示，在主要数据集上仅加智能手机专用预处理使 F1 从 0.708 变为 0.783，而仅加方向性混合风格使 F1 从 0.708 变为 0.691，出现退化，两者结合才达 0.802，说明预处理是主要驱动。代价方面，4 s 输入下 AST 为 87.19 百万参数与 40.05 GMACs，高于 CNN10 的 4.69 百万参数与 5.18 GMACs，在外部队列 20 dB 信噪比噪声下提议方法 F1 从干净的 0.744 变为 0.583，仍高于直接合并的 0.236，期望校准误差约为 0.06，不涉及人工主观平均意见分听测。

**适用边界与深读导览：** 结论成立前提是 0 至 6 岁门诊儿童、安静潮气呼吸下按四个肺叶部位即刻连续采集、单一 iPhone 13 机型且患者级无泄漏划分。未覆盖家庭照护者操作、多机型麦克风、逐部位性能与较大外部人群，外部仅 48 例限制统计效力，本文不提供可试听的音频演示页。深读时值得重点核查预处理对齐频带后方向性混合为何在域内增益有限而在外部精确率召回率行为上提供互补，以及校准概率如何支撑人工复核的分诊阈值选择。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 电子听诊器与智能手机的频谱差距为何使直接迁移失效

这项任务把每段约 3 s 的肺音片段判为正常或异常，异常包括爆裂音、哮鸣音以及两者兼有，目的是在家庭筛查中先回答是否需要进一步就医，输出为正常或异常二类。儿童气道较窄、免疫系统不成熟，症状可能快速恶化，早期检出对及时就医具有重要意义。标签由 2 名儿科医生独立复核，Cohen’s κ 为 0.82，分歧片段共同复审形成共识标签，κ 为评分者一致性指标。

主队列纳入 611 名儿童，电子听诊器共 12,380 段，其中 147 名儿童在同一部位即时顺序补录智能手机 1,235 段；外部队列为另一院区 48 名儿童的纯智能手机录音 434 段。四个部位依次为右上肺叶、左上肺叶、左下肺叶与右下肺叶，儿童坐位安静潮式呼吸，手机麦克风去掉保护壳后直接轻压胸壁，哭闹或咳嗽段按预设噪声规则排除。配对设计让同一儿童、同一部位、相邻时刻的两种设备信号可直接比较，生理状态漂移保持在较小范围。

#### 频谱三指标与设备差距量化

频谱质心 \(f_c\) 是功率加权的频率中心，\(f_k\) 为第 \(k\) 个频点的中心频率，\(|X[k]|^2\) 为该频点功率，质心越高表示能量越偏向高频。频谱带宽衡量能量围绕质心的分散程度，带宽越大有效频带越宽。滚降频率取累积功率首次达到总功率比例 \(q = 0.85\) 的最小频点，比例越高或滚降越高都意味着高频能量占比更大。这三项均为逐帧计算后取片段中位数，单位为 Hz，数值大小反映设备捕获的频带范围。

下表比较 110 段配对正常录音中每名儿童一段约 3 s 片段的原始信号，听诊器与手机各取一段，每名儿童权重相同。

| Feature | Stethoscope | Smartphone | P-value |
| --- | --- | --- | --- |
| Spectral Centroid, mean (SD) | 77 (28) | 959 (380) | <.001 |
| Spectral Bandwidth, mean (SD) | 142 (32) | 2509 (588) | <.001 |
| Spectral Roll-off, mean (SD) | 130 (71) | 1358 (957) | <.001 |

原始信号下听诊器频谱质心为 77 (28) Hz，手机为 959 (380) Hz；带宽分别为 142 (32) Hz 与 2,509 (588) Hz；滚降频率分别为 130 (71) Hz 与 1,358 (957) Hz，三项比较均为 P < .001。显著性阈值在原文定义为 P < .05，检验为双侧 Wilcoxon 符号秩检验。差距说明手机保留了远宽于听诊器的高频成分，其中可能混有环境声与操作噪声，直接把两种波形送入同一模型会让模型先学习设备差异。

#### 配对频谱图与预处理后的残余差距

同一名儿童同一部位的一段哮鸣配对录音被转成对数梅尔谱，横轴为时间（s），纵轴为频率（Hz），颜色表示由 +0 dB 至 -80 dB 的能量，上下两幅使用相同动态范围以便对照。

![原论文 Figure 4：Log–Mel spectrograms of paired wheeze recordings from the same patient and auscultation site: (a)…](/audio-research-portal/images/papers/2612.24084/figure-4-2043a0d4c9397737.png)

*论文图 4：同一儿童同一听诊部位哮鸣音的对数梅尔谱对比，上为电子听诊器，下为智能手机（原论文 Figure 4）。*

上幅电子听诊器采样率为 4,000 Hz，奈奎斯特频率为 2,000 Hz，因此 2,000 Hz 以上区域为空白；下幅智能手机采样率为 48,000 Hz，高频区域仍有设备相关能量。两幅图在低中频都呈现哮鸣的水平条带，关键临床结构在两种设备上都存在，差异主要集中在带宽与高频噪声。这一观察直接支持先在信号层压缩手机带宽，再让模型学习的路线。

下表为同一批 110 段正常配对录音经手机专用预处理后的三项频谱指标，预处理为 1,000 Hz 8 阶 Butterworth 零相位低通后降采样至 4,000 Hz。

| Feature | Stethoscope | Smartphone | P-value |
| --- | --- | --- | --- |
| Spectral Centroid, mean (SD) | 77 (28) | 152 (48) | <.001 |
| Spectral Bandwidth, mean (SD) | 142 (32) | 164 (33) | <.001 |
| Spectral Roll-off, mean (SD) | 130 (71) | 259 (104) | <.001 |

预处理后手机频谱质心降至 152 (48) Hz，带宽降至 164 (33) Hz，滚降频率降至 259 (104) Hz，与听诊器的 77 (28) Hz、142 (32) Hz、130 (71) Hz 相比明显接近，三项与听诊器比较仍为 P < .001。信号层对齐消除了大部分量级差距，分布仍保留可测量的残余差异，特征层方法继续处理这部分残余差异，完整方法在预处理基础上进一步提升表现。

核密度图左列为原始信号，右列为预处理后信号，橙色为电子听诊器、蓝色为智能手机，横轴为指标值（Hz），纵轴为密度，六个子图分别对应质心、带宽与滚降。

![原论文 Figure 5：Kernel density estimates (KDEs) for spectral features comparing stethoscope (orange) and…](/audio-research-portal/images/papers/2612.24084/figure-5-0423bf6332e7dffc.png)

*论文图 5：频谱质心、带宽与滚降频率的核密度分布，左列原始信号右列预处理后信号（原论文 Figure 5）。*

左列中橙色窄峰与蓝色宽峰几乎分离，右列中两色分布大幅重叠，蓝色峰仍整体右移，尤其滚降频率右尾更长。预处理的作用是把输入空间拉近，信号层对齐完成后特征层混合处理残余风格偏移，消融结果检验这一先后顺序的实际效果。

### 信号对齐与方向性混合如何把听诊器样本推向手机域

完整方法分两层处理设备差距：第一层在波形层把手机带宽压到听诊器量级，第二层在训练时把听诊器特征的统计量部分替换为手机统计量。电子听诊器数据量大、标签质量高，作为源域；智能手机作为部署目标域。方向性指混合只从源域向目标域推，手机样本保持原有风格进入模型，测试时输入同样为手机录音，源域样本借此获得目标域风格。

下图展示从两种设备录音到二分类输出的完整训练路径，左侧为手机低通与重采样，中间为方向性 MixStyle 与 SpecAugment，右侧为 AST 编码器与线性分类头。

![原论文 Figure 3：Proposed training pipeline for smartphone-deployed lung sound screening.](/audio-research-portal/images/papers/2612.24084/figure-3-5aedd7b736f4a66e.png)

*论文图 3：训练流程示意：手机信号低通与重采样后与听诊器信号共同提取梅尔特征并经方向性混合与编码器分类（原论文 Figure 3）。*

图中紫色圆点代表听诊器样本，蓝色圆点代表手机样本，听诊器样本经混合后同时带两种颜色，手机样本保持蓝色。下方主路径依次为对数梅尔谱、方向性 MixStyle、SpecAugment、Patch Embedding、12 层 AST 编码器与线性头，最终输出 Normal 或 Abnormal。图示顺序表明混合发生在切块嵌入之前，此时张量仍是二维时间频率图，逐频率统计可直接计算。

#### 两条输入流如何汇合

朴素合并流把听诊器 4,000 Hz 与手机 48,000 Hz 信号直接重采样至 16,000 Hz，省略设备专用滤波，随后共用梅尔参数。完整方法流只对手机信号做 1,000 Hz 8 阶 Butterworth 零相位低通并降采样至 4,000 Hz，再把两种信号都重采样至 16,000 Hz 提取特征。两条流最终都得到 128 个梅尔频带的对数梅尔图，窗长 25 ms、帧移 10 ms，片段重复填充至标准化长度 4 s 后输入模型。

SpecAugment 在对数梅尔图上随机遮盖时间与频率区域，每样本最多 2 个时间掩码、最大宽度 50 帧，2 个频率掩码、最大宽度 20 个频带，遮盖区填入该谱图均值。它的作用是迫使模型同时利用多个时间段与多个频带，对家庭录音中的局部噪声与放置抖动更稳健。掩码在训练时随机出现，推理阶段采用完整谱图输入，训练增强与推理输入由此分工明确。

#### 方向性混合只在训练时改变听诊器特征

MixStyle 在每次前向传播中只执行一次，位置在 AST 的 Patch Embedding 之前，原文称在多个候选插入点中按验证表现选定该位置。混合以概率 p = 0.5 随机施加于听诊器样本，网格搜索范围为 p ∈ {0.3, 0.5, 0.7}，Beta 分布参数 α = 0.5，网格为 α ∈ {0.3, 0.5, 0.7}，最优组合在主队列验证折上选出并用于全部报告实验。手机样本除标准增强外保持不变，其余听诊器样本保持原样。

AST 主干采用 Patch16 切块与位置嵌入，把二维谱图切成图块序列后送入 Transformer 编码器，分类头取 [CLS] 表示并映射到正常与异常二类。选择 Transformer 的原因是肺音时频纹理包含长程时间频率关系，模型同时建模局部纹理与长程关系。后续容量对照检验这一选择的参数代价，完整微调与冻结编码器线性探针的差距正是为此设置。

### 一秒音频的张量流与一次 MixStyle 混合的实际算术

先追踪 1 s 手机波形：48,000 Hz 下共有 48,000 个采样，经 1,000 Hz 低通与降采样至 4,000 Hz 后为 4,000 个采样，再重采样至 16,000 Hz 供梅尔提取，共 16,000 个采样。25 ms 窗在 16,000 Hz 下长 400 个采样，10 ms 帧移为 160 个采样，因此每秒约产生 100 帧，此为按步长推算的量级，帧数用于量级核对。

同一秒听诊器波形在 4,000 Hz 下为 4,000 个采样，重采样至 16,000 Hz 后同样为 16,000 个采样，再用相同窗长、帧移与 128 个梅尔频带得到同形状的对数梅尔图。两种设备信号在梅尔层汇合为统一的 \(128 \times T\) 张量，其中 128 为频率维，\(T\) 为时间帧数，随后才进入 MixStyle 与 AST。Patch16 切块后的 token 数量与嵌入维度需结合 AST 原始配置确定。

MixStyle 按频率轴计算每样本的均值 \(\mu\) 与标准差 \(\sigma\)，二者均为长度 128 的向量。设源样本谱图为 \(x_i\)，目标样本为 \(x_j\)，先逐频率归一化得 \(x_{i,norm} = (x_i - \mu_i) / \sigma_i\)，再以随机标量 \(\gamma \sim Beta(\alpha, \alpha)\) 混合统计量 \(\hat{\mu} = \gamma\mu_i + (1-\gamma)\mu_j\) 与 \(\hat{\sigma} = \gamma\sigma_i + (1-\gamma)\sigma_j\)，最后 \(x_{final} = \hat{\mu} + \hat{\sigma} x_{i,norm}\)。归一化保留源样本的时间纹理，混合统计量替换其频率尺度与偏移，标签仍为源样本的正常或异常标签。

仅作算术示例：若某次抽样恰有 \(\gamma = 0.5\)，则 \(\hat{\mu}\) 为两个均值的算术平均，\(\hat{\sigma}\) 同理，输出谱图是源纹理用平均尺度重构的结果。\(\gamma = 0\) 时统计量完全取目标样本，\(\gamma = 1\) 时完全保留源统计量，实际抽样由 Beta(0.5, 0.5) 决定，每次前向传播重新抽样。训练采用前向计算与反向传播更新参数，目标样本提供统计量并参与梯度计算，推理阶段直接使用输入谱图进入编码器。

训练共 50 轮，批大小 32，优化器 Adam，学习率 \(5 \times 10^{-5}\)，权重衰减 \(1 \times 10^{-6}\)，余弦退火调度。容量对照说明完整方法使用预训练 AST 的全量微调，并与冻结编码器线性探针对照；设置 2 明确使用类别加权交叉熵，其余设置按原文报告的训练配置复现，损失权重以各设置说明为准。

下表汇总训练超参数与 MixStyle 网格，数值与单位按原文保留，学习率与权重衰减为无量纲优化参数。

| Hyperparameter | Value |
| --- | --- |
| Epochs | 50 |
| Batch size | 32 |
| Optimizer | Adam |
| Learning rate | 5 × 10−5 |
| Weight decay | 1 × 10−6 |
| Scheduler | Cosine annealing |
| SpecAugment | 2 time + 2 freq masks |
| MixStyle probability p | 0.5 (grid: 0.3/0.5/0.7) |
| MixStyle Beta α | 0.5 (grid: 0.3/0.5/0.7) |
| Insertion point | Pre-patch (before patch embedding) |

表中 p 与 α 的网格均含 0.3、0.5、0.7 三个取值，最优组合 p = 0.5、α = 0.5 由主队列验证折选出。SpecAugment 的掩码数量与最大宽度、插入点位置均在表中固定，复现时改变插入点或掩码强度相当于改变方法本身。温度等参数以原文报告为准。

推理路径与训练不同：部署输入只有手机录音，经低通、降采样、重采样与梅尔提取后直接进入 AST 与线性头，训练阶段的前向计算与反向传播更新参数，推理阶段采用单次前向计算输出二类概率。实验计算量为 AST 在 4 s 输入下 87.19 million 参数、40.05 GMACs，CNN10 为 4.69 million 参数、5.18 GMACs，该差距是端侧部署需要计入的代价。

### 主队列与外部手机队列中完整方法为何优于仅手机与朴素合并

评测采用患者分层 5 折交叉验证，同一儿童的听诊器与配对手机片段被限制在同一折，防止跨设备泄漏夸大结果。每折保留验证表现最佳的检查点，再应用于外部纯手机队列。主指标为 F1、AUROC 与 AUPRC，特异度、敏感度与准确率作为补充；内部置信区间由折层分数自助重采样 1,000 次迭代估计，外部置信区间由 5 个折模型在外部队列上的估计构成，两种区间的构造不同，宽度解读需结合各自构造方式。

主队列上，设置 1 仅听诊器训练在听诊器域内达到 F1 = 0.850、AUROC = 0.930、AUPRC = 0.927，是同域上限。设置 2 仅手机训练为 0.732、0.862、0.806；设置 3 朴素合并为 0.708、0.834、0.796；设置 4 完整方法为 0.802、0.911、0.890。完整方法在手机目标域三项主指标上均高于设置 2 与设置 3，仍低于设置 1 的同域数值，域适应缩小了手机域与听诊器域的差距。

外部队列上，设置 1 降至 F1 = 0.034、AUROC = 0.388、AUPRC = 0.366，跨设备迁移表现很弱。设置 2 为 0.679、0.767、0.760，设置 3 为 0.630、0.779、0.735，设置 4 为 0.744、0.862、0.822。设置 3 的外部 AUROC 0.779 略高于设置 2 的 0.767，其 F1 与 AUPRC 更低，排序结论限定在 F1 与 AUPRC 及完整方法的领先上，外部 AUROC 呈现不同排序。

工作点权衡同样重要：主队列设置 4 的敏感度为 78.02%、特异度为 91.07%，设置 2 为 72.71% 与 88.01%，设置 3 为 71.87% 与 81.55%，且设置 3 特异度置信区间宽达 65.04–91.65，显示折间不稳定。外部队列设置 1 特异度高达 96.20% 但敏感度仅 1.85%，该工作点以高特异度换取极低敏感度，筛查检出能力很弱。这些敏感度与特异度对应原文工作点，阈值数值以原文工作点为准进行复现核对。

下图四个子图依次为主队列 ROC、外部队列 ROC、主队列精确率召回曲线与外部精确率召回曲线，绿色为设置 4，蓝色为设置 2，红色为设置 3，虚线为随机分类器。

![原论文 Figure 8：Receiver Operating Characteristic (ROC) and Precision-Recall (PR) curves for Setup 2 (blue),…](/audio-research-portal/images/papers/2612.24084/figure-8-bda01c8a44e7b5a7.png)

*论文图 8：设置 2、设置 3 与设置 4 在主队列和外部队列的 ROC 与精确率召回曲线对比（原论文 Figure 8）。*

ROC 子图中绿色曲线在主队列与外部队列均位于上方，精确率召回子图中绿色曲线在中高召回区间优势最明显，召回接近 1.0 时 3 条曲线收敛至约 0.4 精确率。图例内的曲线 AUC 为汇总曲线面积，如主队列设置 4 为 0.907，与表格中 5 折均值 0.911 不同，外部为 0.873 与表格均值 0.862 不同，两种聚合口径分别对应汇总曲线与折均值，解读时分开对应。

下表为外部手机队列的噪声压力测试，噪声来自 AudioSet 的儿童语音、耳语与衣物摩擦声，按 RMS 能量缩放至 30 dB 与 20 dB 信噪比后在时域叠加，仅作用于外部手机录音。

| Model / Training setup | Clean | 30 dB SNR | 20 dB SNR |
| --- | --- | --- | --- |
| Naive Combination | 0.630 | 0.339 | 0.236 |
| CNN10 (fine-tuned) | 0.738 | 0.623 | 0.453 |
| SSP + MixStyle (proposed) | 0.744 | 0.653 | 0.583 |

干净条件下完整方法 F1 为 0.744，CNN10 微调为 0.738，两者接近；30 dB 时完整方法为 0.653，20 dB 时为 0.583，朴素合并分别降至 0.339 与 0.236。完整方法在加噪后保持相对优势，绝对 F1 随噪声下降，合成噪声近似家庭环境，真实照护者操作录音提供家庭场景的直接证据。

### 信号对齐是主驱动，方向性混合的增益更小且不总显著

消融在相同训练设置下分别移除手机专用预处理与方向性 MixStyle。无预处理无混合即朴素合并，主队列 F1 为 0.708、AUROC 为 0.834、AUPRC 为 0.796，外部为 0.630、0.779、0.735。仅预处理时主队列升至 0.783、0.881、0.852，外部升至 0.703、0.822、0.779，其中主队列 F1 提升 Δ +0.075，原文报告 P = .046。仅混合时主队列降至 0.691、0.815、0.772，外部升至 0.672、0.803、0.750，方向不一致。

两项齐全时主队列为 0.802、0.911、0.890，外部为 0.744、0.862、0.822。预处理单独贡献了主队列大部分增益，混合在预处理之上带来的 F1 增量为主队列 0.783 至 0.802、外部 0.703 至 0.744，原文明确指出该增量在各指标上的显著性存在差异。结论表述为信号对齐是主驱动、方向性混合是互补正则，外部精确率召回的改善最能体现混合的作用，完整方法的提升由信号对齐主导，方向性混合提供补充。

下表在预处理加混合框架内比较轻量 CNN 与 AST 主干，并列出不同域适应方法在 AST 加预处理主干上的结果，指标为 5 折交叉验证均值与外部队列 5 折模型平均。

| Model | F1 | Primary AUROC | AUPRC | F1 | External AUROC | AUPRC |
| --- | --- | --- | --- | --- | --- | --- |
| CNN10 (scratch) | 0.769 | 0.900 | 0.860 | 0.722 | 0.844 | 0.812 |
| CNN10 (fine-tuned) | 0.777 | 0.895 | 0.852 | 0.738 | 0.854 | 0.818 |
| AST (linear probe) | 0.627 | 0.770 | 0.684 | 0.709 | 0.826 | 0.765 |
| AST (fine-tuned) | 0.802 | 0.911 | 0.890 | 0.744 | 0.862 | 0.822 |

主队列上 AST 全量微调 F1 为 0.802，高于 CNN10 微调的 0.777、CNN10 从头训练的 0.769 与 AST 线性探针的 0.627；外部队列上 AST 全量微调为 0.744，CNN10 微调为 0.738，差距缩小至 0.006，AUROC 分别为 0.862 与 0.854。主干优势在跨院区时明显收窄，该对照在合并训练设置下进行，纯手机训练下 AST 与 CNN10 的相对表现属于后续评估范围。

替代域适应方法在匹配训练预算下比较：主队列 F1 上 MixStyle 为 0.802，Deep CORAL 为 0.795，DANN 为 0.785；外部队列 MixStyle 为 0.744，Deep CORAL 为 0.735，DANN 为 0.688。外部 AUROC 上 DANN 与 MixStyle 同为 0.862，存在并列，MixStyle 的领先主要体现在 F1 与 AUPRC。原文的解释是轻量特征统计对齐比对抗式域混淆更适合目标数据有限的设备偏移，主队列与 Deep CORAL 的差距仅 0.007，该排序的稳健性需要谨慎看待。

概率校准在外部队列上以 5 折集成评估，期望校准误差约为 0.06，Brier 分数为 0.13，可靠性曲线大体接近对角线，支持在人工复核流程中按概率排序与设定工作点。t-SNE 定性分析显示朴素合并时两种设备特征形成分离簇，完整方法时重叠增加，与定量结果方向一致，因果解读结合消融结果进行。

### 外部规模、单一机型与受控采集决定了当前证据的部署边界

#### 局限、报告缺口与公开状态

外部队列仅 48 名儿童、434 段录音，统计功效有限，只能作为跨院区与人群偏移的概念验证。全部录音来自受控临床环境，儿童坐位安静呼吸，手机为单一 iPhone 13 机型，家庭场景仅以合成噪声压力测试近似，尚未覆盖照护者自行操作时的真实差异。真实照护者操作时的放置位置、衣物摩擦、室温噪声与儿童哭闹尚未验证，哭闹或咳嗽时段按预设噪声规则暂停并排除，原文计划后续开展前瞻性家庭采集并加入去噪、伪影检测与质量控制。

报告范围也有明确缺口：标签在会话层而非每个听诊部位层面赋值，因此未报告右上肺叶等部位级表现，部位级差异仍需在后续研究中单独核查。域适应对照仅含 Deep CORAL 与 DANN，MCD、CDAN、TENT 与 SHOT 等方法未评测，结论不能外推为对全部域适应策略的比较。原文未披露手机端 RTF、TTFA、显存与端侧时延，AST 的 40.05 GMACs 计算量若直接部署到手机将是显著代价，CNN10 在外部队列与 AST 接近的表现提示轻量主干值得在端侧约束下重新权衡。

公开状态需分三件事看：论文正文给出代码仓库地址，但本次资源核验未发现来源绑定且完成 HTTPS 状态验证的资源，不能确认当前可达，也不能据此声称代码、模型或数据已公开。临床数据集因患者隐私与伦理限制未公开，论文称去标识化数据可在合理请求并签署数据共享协议后提供；模型权重与可直接运行系统是否单独提供，原文未在已核验资源中另行说明。复现者不能把正文地址等同于已验证可运行的完整系统，仍需自行核对依赖、权重与数据条件。

#### 机制分工、复现顺序与结论

机制分工上，信号层对齐先于特征层混合：手机音频经 8 阶巴特沃斯低通与降采样后与听诊器信号统一频带，再提取对数梅尔特征，随后仅对听诊器样本按概率混合手机风格统计量，手机样本保持不变。这一顺序使频谱差异在进入模型前先被压缩，特征混合再处理残余风格偏移；消融中仅做信号对齐已带来主要增益，两者结合后外部队列的精确率与召回率表现进一步改善，说明混合的作用是补充而非替代前端对齐。

工程复现应按证据顺序推进：先实现 8 阶低通与降采样对齐并保持患者级划分，再加入 p = 0.5、α = 0.5 的方向性 MixStyle，插入点固定在 Patch Embedding 之前，随后在独立院区纯手机队列上同时检查 F1、AUROC、AUPRC、敏感度与校准，而非只看单一指标。阈值数值未披露，部署时应按筛查场景重新校准工作点，优先敏感度用于分诊或平衡敏感度与特异度用于常规筛查，并保留临床医生复核，因为系统定位是决策支持而非自主诊断。

综合来看，完整方法在主队列 AUROC 达到 0.911、外部手机队列达到 0.862，噪声与校准分析支持其作为人工复核筛查工具的潜力，但主要增益来自信号层对齐，方向性混合的增益较小且不总显著。证据边界是单一手机型号、受控临床采集与小规模外部队列，在家庭多机型前瞻验证完成之前，不应把该结果外推为已就绪的家庭诊断系统，后续仍需以真实家庭录音与多机型设备重新验证稳定性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：电子听诊器采样率 4,000 Hz，智能手机采样率 48,000 Hz；手机信号经 1,000 Hz 八阶 Butterworth 零相位低通后降采样至 4,000 Hz，再与听诊器信号共同重采样至 16,000 Hz 提取 128 个梅尔频带的对数梅尔特征，窗长 25 ms、帧移 10 ms，输入重复填充至 4 s；RTF 与 TTFA 原文未披露。
- **训练与评测数据**：主队列 611 名 0–6 岁儿童的电子听诊器录音 12,380 段，其中 147 名儿童提供配对智能手机录音 1,235 段；iPhone 13 单一机型，四个听诊部位即时顺序采集；外部队列为另一院区 48 名儿童的纯智能手机录音 434 段；标签为正常、爆裂音、哮鸣音、两者兼有，分析时后三类合并为异常。
- **算力与训练耗时**：深度学习实验在 NVIDIA RTX A6000 GPU 上完成；AST 在 4 s 输入下为 87.19 million 参数、40.05 GMACs，CNN10 为 4.69 million 参数、5.18 GMACs；训练总时长与步数原文未披露，手机端推理时延原文未披露。
- **核心超参数与配置**：训练 50 个 epoch，批大小 32，优化器 Adam，学习率 \(5 \times 10^{-5}\)，权重衰减 \(1 \times 10^{-6}\)，余弦退火调度；SpecAugment 使用 2 个时间掩码与 2 个频率掩码；MixStyle 概率 p = 0.5、Beta 参数 α = 0.5，网格为 p ∈ {0.3, 0.5, 0.7} 与 α ∈ {0.3, 0.5, 0.7}，插入点为 Patch Embedding 之前。
- **推理速度与部署开销**：AST 参数量 87.19 million、计算量 40.05 GMACs（4 s 输入）；CNN10 参数量 4.69 million、计算量 5.18 GMACs；原文未披露 RTF、TTFA、吞吐与手机显存占用，故不能据此推断端侧实时性。
- **开源产物与协议状态**：论文正文给出代码仓库地址 <https://github.com/wa976/smartphone-lung-sound-DA.git>，但本次资源核验未发现来源绑定且完成 HTTPS 状态验证的资源，不能确认当前可达；临床数据集因隐私与伦理限制未公开，论文称去标识化数据可在合理请求并签署数据共享协议后提供；权重与可直接运行系统的单独公开状态原文未另行说明。
- **附录与补充材料要点**：所给材料未见附录。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：应用研究 | [arXiv 原文](https://arxiv.org/abs/2612.24084v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（应用研究）：创新 15% · 严谨 14% · 实验 20% · 清晰 10% · 影响 15% · 复现 8% · 工程 18%（开源上限加分 +0.5）

- 核心优势：主要集 F1 由 0.732 升至 0.802、AUROC 由 0.862 升至 0.911，外部 F1 由 0.679 升至 0.744、AUROC 由 0.767 升至 0.862。

- 核心优势：采用即刻连续配对采集与患者级无泄漏划分，双医生标注 Cohen's κ 为 0.82，并以谱描述子定量器件偏移。

- 核心优势：具备 SSP 与 MixStyle 四行直接消融、替代域适应与容量对照、噪声压力和校准分析，SSP 单独使主要集 F1 由 0.708 升至 0.783。

- 主要短板：MixStyle 单独使用使主要集 F1 由 0.708 退化至 0.691，且外部 AUROC 与 DANN 同为 0.862 并非全面超越。

- 主要短板：外部队列仅 48 例、仅单一 iPhone 13 且为临床安静环境，家庭条件仅以合成噪声近似，未覆盖多机型与照护者操作。

- 主要短板：正文真阳性率与假阳性率文字与表 VII、表 VIII 敏感性特异性存在字面出入，不能视为舍入差异。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-ember-1.1

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
