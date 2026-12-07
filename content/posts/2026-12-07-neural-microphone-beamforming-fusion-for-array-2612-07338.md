---
title: "Neural Microphone-Beamforming Fusion for Array-Agnostic Speech Enhancement with Smart Glasses"
date: 2026-12-07
draft: false
tags: [语音增强, 波束成形, 多通道, 语音]
categories: [论文速递]
description: "论文针对智能眼镜麦克风位置扰动下的阵列失配问题，提出麦克风信号与波束成形输出的固定分频与可学习融合框架，以 FT-JNF 紧凑主干获得一致增益而 SpatialNet 增益与指标相关，并以声平衡 SI-SDR 校正不同声学条件比较偏差，代价是随机阵列训练在匹配条件下略有下降且大转向误差仍导致退化。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.07338"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "麦克风与波束成形融合实现阵列无关的智能眼镜语音增强"
paper_digest_original_title: "Neural Microphone-Beamforming Fusion for Array-Agnostic Speech Enhancement with Smart Glasses"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.07338v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.07338v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.07338v1.pdf"
paper_digest_primary_task: "语音增强"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.speech-enhancement","label":"语音增强"},{"facet":"method","id":"method.beamforming","label":"波束成形"},{"facet":"setting","id":"setting.multichannel","label":"多通道"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "波束成形"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文针对智能眼镜麦克风位置扰动下的阵列失配问题，提出麦克风信号与波束成形输出的固定分频与可学习融合框架，以 FT-JNF 紧凑主干获得一致增益而 SpatialNet 增益与指标相关，并以声平衡 SI-SDR 校正不同声学条件比较偏差，代价是随机阵列训练在匹配条件下略有下降且大转向误差仍导致退化。"
paper_digest_reader_sections: [{"heading":"智能眼镜语音增强为何需要阵列无关设计","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"从多通道观测到双基线增强的信号链路","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"固定分频与可学习融合如何共享输入维度","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"参考阵列训练在扰动下退化与频带互补","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"多阵列训练与融合权重如何解释主干差异","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"跨声学模型泛化与计算开销的联合验证","index":6,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界与工程选型建议","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["School of Electrical and Computer Engineering, Ben-Gurion University of the Negev, Beer-Sheva, Israel"],"name":"Yuval Bar Ilan"},{"affiliations":["Reality Labs Research, Meta, Redmond, WA, USA"],"name":"Vladimir Tourbabin"},{"affiliations":["School of Electrical and Computer Engineering, Ben-Gurion University of the Negev, Beer-Sheva, Israel"],"name":"Boaz Rafaely"}]
paper_digest_abstract_sha256: "9fc39c14669303d5688ed5b2e97377651ef9980f4602b635f010f6c10e79c236"
paper_digest_sidecars: {"citation.bib":{"sha256":"4d8160bc8a5186f597adbe048216f4805316df60b6fb9457a4802e2e8e6b7f30","url":"/audio-research-portal/client/papers/2026-12-07/2612-07338/citation.bib"},"citation.json":{"sha256":"bb839b130196fcaeeb55720683037ad1ff0daeb730089e332f3491b5411b1e3a","url":"/audio-research-portal/client/papers/2026-12-07/2612-07338/citation.json"},"citation.ris":{"sha256":"30705ef9fbfb64b4a9839bdd37a24227e51e81e94734c43e97ca3f4ee62ffefe","url":"/audio-research-portal/client/papers/2026-12-07/2612-07338/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"31d5902fd68e2132cc30ad99c53149b5064c1d08a95efb096a84a8a593accf9f","url":"/audio-research-portal/client/papers/2026-12-07/2612-07338/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "cc6bc6d542e240f0338a61293e8409c685881dbd0ca9c11e871eaa72f882c972"
paper_digest_api_reader_plan_sha256: "937355cac3ed87677465d1f99305319993772ac8923b1947b84b13de238fb103"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "1cdd6696ab6013e062567688d7b80abd6e06f988f6902bcb6578c541634ea442"
paper_digest_api_reader_source_table_count: 6
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "84808051507296ccdbbcb2eb7cab3c5818e787877b4d79ad69bbca89bee53086"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "9b97b676bce5f7a0ca1ffb3b13f3205ed9659d97e4d9183fd338012fae95325d"
paper_digest_api_reader_author_count: 3
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5bad8a72450cb142f0b770596880d5d1ac742abc6fa51bf91f6b18984b4e67f4"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 麦克风与波束成形融合实现阵列无关的智能眼镜语音增强

> 英文题目：*[Neural Microphone-Beamforming Fusion for Array-Agnostic Speech Enhancement with Smart Glasses](https://arxiv.org/abs/2612.07338v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[语音增强](/audio-research-portal/papers/?concept=task.speech-enhancement)
- **研究方法**：[波束成形](/audio-research-portal/papers/?concept=method.beamforming)
- **研究条件**：[多通道](/audio-research-portal/papers/?concept=setting.multichannel)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 6.4/10 | 技术严谨 7.2/10 | 实验充分 7.5/10 | 清晰度 6.7/10 | 影响力 5.5/10 | 开源 0.0/10 | 可复现 6.3/10 | 工程/实践 6.0/10


## 👥 作者与机构

- Yuval Bar Ilan：School of Electrical and Computer Engineering, Ben-Gurion University of the Negev, Beer-Sheva, Israel
- Vladimir Tourbabin：Reality Labs Research, Meta, Redmond, WA, USA
- Boaz Rafaely：School of Electrical and Computer Engineering, Ben-Gurion University of the Negev, Beer-Sheva, Israel

## 📌 核心摘要

**问题与瓶颈：** 智能眼镜语音增强需从 5 通道可穿戴阵列拾取的混合信号中恢复前方目标说话人的直接声成分，输入为 16 kHz 采样下的多通道含混响与多干扰人声信号，输出为参考麦克风处目标语音的时域波形或其短时傅里叶变换估计。主流多通道深度学习模型多绑定固定阵列几何，一旦测试阵列出现厘米级麦克风位置偏移，通道间相位关系失配会导致性能急剧下降。波束形成器输出曾被视为更具阵列无关性的输入，但最大白噪声增益波束形成器在低频段指向性不足，在高频段受空间混叠与旁瓣影响，难以单独替代原始麦克风信号。现有阵列无关路线或共享参数后聚合而欠用空间线索，或依赖多几何训练的数据多样性，尚未系统澄清麦克风域与波束形成器域在不同频段与扰动下的互补关系，也未建立面向眼镜形态的融合策略。

**核心思路与方法架构：** 与最接近的单输入基线相比，本文保留 FT-JNF 与 SpatialNet 两种增强主干不变，仅将其输入从单一麦克风信号或单一波束形成器组替换为两者融合表示，并新增一个轻量融合前端。沿单条输入样本追踪，5 个通道的 16 kHz 波形经短时傅里叶变换得到复数谱，5 路麦克风谱与经预计算最大白噪声增益权重合成的 5 路波束形成器输出谱分别拼接实部与虚部，形成两个 10 维实向量，再拼接为 20 维向量并经可学习线性投影与 tanh 非线性压缩回 10 维后送入主干。固定带融合以 1500 Hz 为分界在低频取麦克风表示、高频取波束形成器表示，带无关学习融合在全频段共享同一投影矩阵，带相关学习融合在倍频程子带内各学一组投影矩阵。FT-JNF 估计复数时频掩蔽，麦克风基线作用于鼻梁参考麦克风谱，前向波束形成器基线与全部三种融合配置均作用于前向波束形成器谱，SpatialNet 直接估计目标复谱，阵列几何不显式输入网络而由多通道输入隐式推断，波束形成器权重离线由转向矢量计算并在推理中固定，融合层与主干联合训练，FT-JNF 的双向长短期记忆结构对应离线非因果处理，原文未声明流式或严格因果约束。

**关键实验与核心代价：** 在 600 个声学场景与每场景独立随机生成的 5 麦克风眼镜阵列上，随机阵列训练的 FT-JNF 带无关学习融合取得尺度不变信号失真比 SI-SDR（越高越好 ↑）提升 13.7 dB，高于麦克风基线的 12.4 dB 与波束形成器基线的 10.5 dB，感知语音质量 PESQ（越高越好 ↑）提升 0.66，高于麦克风基线的 0.53，短时客观可懂度 STOI（越高越好 ↑）提升 0.28，高于麦克风基线的 0.24，词错误率 WER（越低越好 ↓）为 9.4%，低于麦克风基线的 15.7%。消融显示固定带融合已改善随机阵列泛化但不及学习融合，带相关与带无关学习融合在 FT-JNF 上接近，而 SpatialNet 上麦克风基线仍保持 SI-SDR 提升 21.9 dB，略高于带无关融合的 21.8 dB，呈现主干依赖性。听感方面原文未提供人工主观 MOS 听测，仅报告 PESQ 与 STOI 等客观指标及基于 Whisper large-v3-turbo 转写的 WER，未使用 UTMOS 或 DNSMOS 等神经代理指标。代价上带无关学习融合仅增加 210 个参数，带相关版本随 5 个子带线性增至约 1050 个参数，FT-JNF 整机为 138,708 个参数与 2.205 GMAC/s，实时因子 RTF（越低越好 ↓）为 0.768 × 10-3，远低于 SpatialNet 的 1,586,226 个参数与 23.110 GMAC/s。

**适用边界与深读导览：** 结论成立于前方目标说话人、鼻梁参考麦克风固定、多干扰人与中等混响的仿真房间条件，并依赖转向矢量准确已知，较大波束指向误差与强混响加环境噪声下增益收窄。方法未覆盖真实佩戴录音、端侧眼镜芯片部署与人工听感验证，随机阵列训练在匹配参考阵列上略有性能回落。欲深究信号与波束形成器公式及转向模型可查阅下文方法概述，频段互补与融合权重分析、跨转向函数与未见声学条件的泛化对比可查阅下文实验结果，训练与计算测量细节可查阅下文细节详述。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 智能眼镜语音增强为何需要阵列无关设计

智能眼镜的语音增强面向佩戴者前方的对话人，需要在混响与多说话人干扰下提取目标语音。原文声场景固定目标在阵列前方，周围布置 5 个干扰说话人，房间混响时间 0.2 s 至 0.5 s，目标距离 0.3 m 至 1.0 m，干扰距离 1 m 至 8 m，传感器信噪比 30 dB，采样率 16 kHz。参考麦克风固定于鼻梁，其余通道按从右至左排序，这种佩戴与布放约束使模型必须容忍镜架变形与设计变更。

已有路线在此出现明显瓶颈。固定几何的多通道网络在训练阵列上表现较好，但位置偏移后性能快速下降。单通道方法天然与位置无关，却丢弃了空间信息。参数共享加跨流聚合简化了部署，但对通道间空间线索利用不足。多几何训练能缓解失配，但依赖训练数据的多样性。波束成形输出曾被视为更稳健的输入，可是在低频指向性弱而在高频易混叠。

核心矛盾因此落在两种表征的频率互补与主干相关性上。麦克风信号保留原始空间与频谱细节，在匹配阵列与低频段更有效，但对高频相位变化敏感。波束成形输出融入了转向向量提供的几何信息，在大扰动与较高频段更稳定，但低频分离能力有限。两种输入的相对优劣随扰动量级与频率变化，且不同增强主干利用空间信息的能力不同。

为建立直观理解，先看俯视声场景如何定义目标方位与干扰分区，以及偏航角的几何含义，下图有助于对照后文的扰动分组与随机阵列采样。

[![原论文 Fig. 3：Experimental acoustic scene in the xy-plane, with \\boldsymbol\\cdot denoting microphones, \\times…](https://arxiv.org/html/2612.07338v1/acus_scene.png)](https://arxiv.org/html/2612.07338v1/acus_scene.png)

*论文图 3：俯视声场景布局，目标在前干扰环绕，用于理解阵列朝向与干扰分区（原论文 Fig. 3）。*

图中中央黑点表示麦克风阵列，叉号表示说话人，其中一个叉号落在灰色射线指示的前方目标方位，其余叉号分布在外围灰色扇区。虚线划分了干扰说话人的角度扇区，蓝色虚线与符号标示了阵列偏航旋转角，白色圆形区域对应目标附近的近场范围。该布局说明同一组 600 个声场景被复用于不同阵列，从而保证跨阵列比较的声学内容一致。

### 从多通道观测到双基线增强的信号链路

时域观测在每个麦克风上分解为目标直达、目标混响、干扰说话人与加性噪声之和，合并后三项为总干扰。经短时傅里叶变换后，每个时频点得到复数多通道向量，维度为 \(L = 5\)。网络不直接接收阵列几何，而是从多通道输入隐式推断。以 1 秒信号为例，16 kHz 采样得到 16,000 个采样点，经变换后每个时频点的复向量经实部虚部拼接变为 10 维实向量，融合时拼接为 20 维再投影回 10 维，原文未披露帧长与步长。

为理清 5 种做法的输入来源与融合策略差异，先看方法总览精简表，表中行对应基线与融合，列对应输入类型与策略划分。

| Model | Input | Fusion Strategy |
| --- | --- | --- |
| Mic BL | Microphones | — |
| BF BL | Beamformers | — |
| Fix-B Fus | Selected Mic or BF | Fixed band selection |
| B-Ind Fus | Fused Mic and BF | Learned band-independent fusion |
| B-Dep Fus | Fused Mic and BF | Learned band-dependent fusion |

表中 Mic BL 表示直接输入麦克风信号，BF BL 表示输入波束成形输出，Fix-B Fus 表示按截止频率选择两者之一，B-Ind Fus 表示全频共享一层可学习融合，B-Dep Fus 表示按频带学习多组融合参数。当 \(L = 5\) 且波束数 \(D = 5\) 时，单域实向量为 10 维，拼接后为 20 维，融合后保持 10 维以保证各模型输入维度一致。对于 FT-JNF，麦克风基线的掩码作用于前向麦克风，波束基线与 3 种融合的掩码均作用于前向波束，该细节影响目标相位基准。波束成形输出本身由下式计算，符号含义在表后段落中交代。

\[X_{b}^{(d)}(k,i)=\mathbf{w}_{d}^{H}(k)\mathbf{X}(k,i),\]

该式目标是由多通道观测合成指向方向 \(d\) 的单通道信号，其中 \(\mathbf{w}_{d}(k)\) 为频率相关的复权重向量，\(\mathbf{X}(k,i)\) 为多通道复观测，上标 \(H\) 表示共轭转置，\(k\) 与 \(i\) 分别为频率与时间序号。其物理直觉是空域加权求和，对来自目标方向的分量同相叠加，对偏离方向的分量部分抵消。若转向向量存在误差或权重与真实传播失配，目标响应下降而干扰泄漏增加，极端时波束输出甚至弱于原始麦克风。该输出直接作为增强主干的输入通道，决定了后级网络可见的空间预处理程度，也将转向误差传导至后级。

### 固定分频与可学习融合如何共享输入维度

固定分频融合按截止频率 1,500 Hz 在低频取麦克风信号而在高频取波束成形输出，该值在 750 Hz、1,000 Hz、1,250 Hz、1,500 Hz 与 1,750 Hz 候选中表现较好。随机阵列训练则为每条样本生成新的五麦克风镜架阵列，鼻梁点固定，左右镜腿各采两点并沿镜框补足两点，最小间距 3 cm，再叠加 0.5 cm 三维随机偏移。下图展示了 20 组随机阵列的点云，有助于理解训练几何的多样性。

[![原论文 Fig. 6：Illustration of microphone positions for 20 randomly generated five-microphone arrays sampled on the…](https://arxiv.org/html/2612.07338v1/fig_random_arrays_cloud.png)](https://arxiv.org/html/2612.07338v1/fig_random_arrays_cloud.png)

*论文图 6：镜框上随机采样的 20 组五麦克风阵列云图，颜色区分麦克风序号（原论文 Fig. 6）。*

图中黑线为眼镜镜框骨架，5 种颜色点对应序号 0 至 4 的麦克风在 20 次随机实现中的位置。蓝色点集中于鼻梁附近表示参考麦克风固定，绿色与品红点沿两侧镜腿延伸，青色与橙色点沿下方镜框分布，同一颜色的离散程度反映了该序号在不同阵列中的可变范围。这种采样使训练覆盖了比小中大扰动更广的几何变化。固定分频的具体切换规则由下式给出。

\[\tilde{\mathbf{X}}_{\mathrm{FB}}(k,i)=\begin{cases}\tilde{\mathbf{X}}(k,i),&k<k_{c},\\ \tilde{\mathbf{X}}_{b}(k,i),&k\geq k_{c}\end{cases}\]

该式目标是按频率索引 \(k\) 与阈值 \(k_{c}\) 选择输入表示，其中 \(\tilde{\mathbf{X}}\) 为麦克风实向量，\(\tilde{\mathbf{X}}_{b}\) 为波束实向量，下标 \(FB\) 表示固定分频结果。其直觉是低频信任原始细节而高频借助几何鲁棒性，阈值 2 侧为硬切换。若阈值过低则低频的波束弱分离被引入，若过高则高频的相位敏感被保留，极端时退化为单一基线。该结果直接送入多通道增强主干，因此阈值决定了主干在各频段可见的表征来源。可学习融合进一步将选择权交给参数，其单层形式如下。

\[\tilde{\mathbf{X}}_{\mathrm{SF}}(k,i)=\tanh\!\left(\mathbf{W}\tilde{\mathbf{X}}_{\mathrm{cat}}(k,i)+\mathbf{b}\right),\]

该式目标是将拼接后的 20 维向量投影为 10 维融合表示，其中 \(\mathbf{W}\) 为 10 行 20 列权重，\(\mathbf{b}\) 为偏置，非线性为双曲正切。其直觉是网络按数据学习麦克风块与波束块的相对加权，而非人工指定分频点。若某块权重范数趋近于零则接近单域输入，若两块均衡则充分混合。输出保持 10 维以对齐主干输入，梯度经该层回传同时调整融合与主干。频带相关版本为 0 Hz 至 500 Hz、500 Hz 至 1,000 Hz、1,000 Hz 至 2,000 Hz、2,000 Hz 至 4,000 Hz 与 4,000 Hz 至 8,000 Hz 学习独立参数，分别增加 210 个与 1,050 个参数。

### 参考阵列训练在扰动下退化与频带互补

#### 评价协议与扰动分组

评测固定 600 个声场景并复用于各阵列，训练用 6,000 个样本与 600 个验证样本，测试在参考阵列、小扰动 S1 至 S3、中扰动 M1 至 M3 与大扰动 L1 至 L6 上分组平均。参考麦克风始终固定以保证噪声输入在鼻梁通道不变，通道按固定空间顺序排列。指标方向为 ΔSI-SDR、ΔPESQ 与 ΔSTOI 越高越好，WER 越低越好，噪声初值平均为 -6.1 dB、1.16 与 0.61。该设计使跨阵列差异仅来自几何变化，而非声场景变化。

为对照扰动量级的空间含义，先看参考位置与三档扰动区域的平面示意，图中颜色段表示各麦克风允许偏移的范围。

[![原论文 Fig. 5：Microphone positions under different perturbation levels.](https://arxiv.org/html/2612.07338v1/fig_arrays_all_regions_combined.png)](https://arxiv.org/html/2612.07338v1/fig_arrays_all_regions_combined.png)

*论文图 5：参考阵列与小中大三档扰动区域示意，红点为参考位置（原论文 Fig. 5）。*

图中红点为参考阵列的 5 个麦克风位置，黄色短段表示 0 cm 至 1 cm 小扰动，蓝色段表示 1 cm 至 2 cm 中扰动，绿色长段表示大于 2 cm 的大扰动，黑线为镜框骨架。该图说明大扰动已显著偏离镜架原位置，尤其在两侧镜腿与下方镜框处延伸较远。频率相关的退化程度需结合分频带 SI-SDR 与下式定义的整体失真比理解。

\[\mathrm{SI\text{-}SDR}(\mathbf{s},\hat{\mathbf{s}})=10\log_{10}\frac{\|\alpha\mathbf{s}\|^{2}}{\|\alpha\mathbf{s}-\hat{\mathbf{s}}\|^{2}},\]

该式目标是度量增强语音相对干净目标的重构保真度，其中 \(\mathbf{s}\) 为干净目标，\(\hat{\mathbf{s}}\) 为增强结果，\(\alpha\) 为最小二乘意义下的最优缩放以消除整体增益影响。其直觉是比较缩放后目标能量与残差能量之比，取对数后以 dB 表示。若增强完全等于缩放目标则分母趋零而比值趋大，若干扰残留或目标失真严重则比值下降。SI-SDR 提升定义为增强与噪声输入之差，直接作为训练损失的负值驱动梯度下降，也作为后文分频带与声平衡分析的基础。

#### 基线退化与分频带证据

下表为仅用参考阵列训练的 6 组基线在四档扰动下的平均结果，精简自原文完整 Table III，本精简表未列出 FaSNet 系列与中间扰动的完整列，引用被裁行列时以原文完整 Table III 为准。

| Input domain | Model | ΔSI-SDR (dB)↑ Ref | ΔSI-SDR (dB)↑ Lg | WER (%)↓ Ref | WER (%)↓ Lg |
| --- | --- | --- | --- | --- | --- |
| Microphone | FT-JNF | 15.0 | 6.8 | 7.7 | 36.4 |
| Microphone | SpatialNet | 22.9 | 9.6 | 4.7 | 43.6 |
| Beamformer | FT-JNF | 13.4 | 9.8 | 9.4 | 14.5 |
| Beamformer | SpatialNet | 21.4 | 2.5 | 4.9 | 43.9 |

在所展示行列范围内，参考阵列下 SpatialNet 麦克风输入的 ΔSI-SDR 为 22.9 dB，高于同表所示其他行，大扰动下 FT-JNF 波束输入为 9.8 dB，高于 FT-JNF 麦克风输入的 6.8 dB 与 SpatialNet 波束输入的 2.5 dB。大扰动下 FT-JNF 波束输入的 WER 为 14.5%，低于 FT-JNF 麦克风输入的 36.4% 与 SpatialNet 两行的 43.6% 及 43.9%。分频带分析进一步显示，FT-JNF 在大扰动下麦克风输入于 4 kHz 至 8 kHz 为 -3.8 dB，而波束输入同频带为 11.9 dB，低频 0 Hz 至 500 Hz 两者分别为 6.4 dB 与 8.4 dB。SpatialNet 在参考阵列各频带均以麦克风输入占优，仅在大扰动高频出现波束相对回升，但全频带仍未反超。这些数字共同指向低频信任麦克风而高频借助波束的互补假设，且互补强度与主干相关。

### 多阵列训练与融合权重如何解释主干差异

训练几何从单一参考扩展为多阵列与随机阵列时，阵列无关性逐步改善。多阵列训练在 6,000 个样本中均匀分配参考与 S1、M1、L1、L2、L3，每阵列 1,000 个样本。随机阵列训练为每条样本生成新几何，是多样性最高的一端。测试则覆盖参考、多阵列集合与每场景独立采样的 600 个随机阵列。下表为 FT-JNF 在随机阵列测试上的精简对比，精简自原文完整 Table VI，本精简表未列出参考训练与多阵列训练行以及参考与多阵列测试列。

| Tr. | Model | Random ΔSI ↑ | Random ΔPESQ ↑ | Random ΔSTOI ↑ | Random WER ↓ |
| --- | --- | --- | --- | --- | --- |
| Rand | Mic BL | 12.4 | 0.53 | 0.24 | 15.7 |
| Rand | BF BL | 10.5 | 0.35 | 0.22 | 16.0 |
| Rand | Fix-B Fus | 13.1 | 0.64 | 0.27 | 11.0 |
| Rand | B-Ind Fus | 13.7 | 0.66 | 0.28 | 9.4 |
| Rand | B-Dep Fus | 13.8 | 0.71 | 0.28 | 9.4 |

在所展示的随机训练行范围内，随机阵列测试下 B-Dep Fus 的 ΔSI-SDR 为 13.8 dB，B-Ind Fus 为 13.7 dB，Fix-B Fus 为 13.1 dB，Mic BL 为 12.4 dB，BF BL 为 10.5 dB。ΔPESQ 以 B-Dep Fus 的 0.71 较高，ΔSTOI 以两种可学习融合的 0.28 持平，WER 以两种可学习融合的 9.4% 较低。该组数字说明随机训练下可学习融合在 4 个指标上均保持较好，且频带相关与频带无关差异较小。原文指出频带相关未持续优于频带无关，可能与 FT-JNF 经循环流学习频率信息的方式有关，但该解释明确标注为假设而未经直接检验。

下表为 SpatialNet 同条件精简对比，精简自原文完整 Table VII，本精简表未列出行列与上表相同，完整趋势以原文完整 Table VII 为准。

| Tr. | Model | Random ΔSI ↑ | Random ΔPESQ ↑ | Random ΔSTOI ↑ | Random WER ↓ |
| --- | --- | --- | --- | --- | --- |
| Rand | Mic BL | 21.9 | 1.84 | 0.37 | 5.4 |
| Rand | BF BL | 20.5 | 1.64 | 0.36 | 5.1 |
| Rand | Fix-B Fus | 21.6 | 1.74 | 0.37 | 4.7 |
| Rand | B-Ind Fus | 21.8 | 1.82 | 0.37 | 4.6 |
| Rand | B-Dep Fus | 20.6 | 1.63 | 0.36 | 4.9 |

在所展示范围内，随机阵列测试下 Mic BL 的 ΔSI-SDR 为 21.9 dB，B-Ind Fus 为 21.8 dB，Fix-B Fus 为 21.6 dB，BF BL 为 20.5 dB。ΔPESQ 以 Mic BL 的 1.84 较高，WER 以 B-Ind Fus 的 4.6% 较低，Mic BL 的 WER 为 5.4%。该组数字说明 SpatialNet 以麦克风输入在失真比与感知质量上保持优势，融合优势集中于词错误率且幅度有限。结合分频带结果，SpatialNet 在中扰动 0.5 kHz 至 1 kHz 麦克风为 22.8 dB 而波束为 13.7 dB，差距远大于 FT-JNF 同频带，表明其对波束输入的利用效率较低。

权重范数分析与上述趋势一致。随机训练模型中，FT-JNF 宽带融合的波束与麦克风块范数比为 0.82，SpatialNet 为 0.43。分频带版本在 1 kHz 至 2 kHz 分别为 1.05 与 0.75，在 0 Hz 至 500 Hz 分别为 0.47 与 0.39，在 4 kHz 至 8 kHz 分别为 0.69 与 0.63。两主干均在中央频带相对更重视波束输入，在最低与最高频带更重视麦克风输入，但 SpatialNet 全频带更偏向麦克风。该分析为经验性事后观察，不改变网络结构本身。

### 跨声学模型泛化与计算开销的联合验证

#### 声学模型失配与声平衡校正

为检验自由场训练向更真实传播的泛化，同一 600 个场景分别用自由场、刚性球与实测声传递函数生成多通道信号。刚性球半径为 8 cm，球谐展开截断至 18 阶，实测采用 Aria 眼镜安装于假人头部录制的 1,674 个方向传递函数，方向量化时取最近邻方向近似。评测覆盖从七麦克风中选取 5 个通道组成的 5 种阵列，波束权重按各自转向向量分别计算，录音内容保持一致。

噪声输入在鼻梁通道的平均 SI-SDR 从自由场 -6.1 dB 变为刚性球 -4.3 dB 与实测 -3.3 dB，源于头部遮挡对后方干扰与混响的衰减，而前方目标衰减较小。提升幅度随输入初值升高而下降，在低初值时以干扰抑制为主，在高初值时受目标失真限制。因此按输入区间分箱后先在箱内平均再跨箱等权平均，得到声平衡提升。分箱边界取自合并分布四分位并取整，箱内场景数均在 100 例以上，并用自助法给出置信区间。

| Model | FT-JNF Standard | FT-JNF Unseen | SpatialNet Standard | SpatialNet Unseen |
| --- | --- | --- | --- | --- |
| Mic BL | 12.8 | 12.4 | 22.5 | 20.6 |
| BF BL | 11.0 | 10.5 | 21.1 | 19.5 |
| Fix-B Fus | 13.6 | 12.6 | 22.2 | 20.3 |
| B-Ind Fus | 14.2 | 13.3 | 22.4 | 20.7 |
| B-Dep Fus | 14.3 | 13.4 | 21.2 | 19.6 |

在所展示范围内，FT-JNF 的 B-Dep Fus 在标准与未见条件下分别为 14.3 dB 与 13.4 dB，B-Ind Fus 分别为 14.2 dB 与 13.3 dB，均高于 Mic BL 的 12.8 dB 与 12.4 dB 以及 BF BL 的 11.0 dB 与 10.5 dB。SpatialNet 标准条件下 Mic BL 为 22.5 dB，B-Ind Fus 为 22.4 dB，未见条件下分别为 20.6 dB 与 20.7 dB，Fix-B Fus 为 22.2 dB 与 20.3 dB。该组数字说明 FT-JNF 的融合优势在未见混响与环境噪声下保持，下降不足 1 dB，SpatialNet 下降约 1.6 dB 至 1.9 dB 但仍保持较强绝对值。原文报告更换分箱数仅改变声平衡结果至多 0.13 dB 与 0.21 dB 且排序不变。

转向误差测试固定录音而旋转波束指向，幅度为 0 度至 18 度并随机取左右偏转，同一场景的偏转方向在各模型间保持一致，麦克风基线不受影响而作为固定参考。误差仅作用于波束形成阶段的转向向量，不改变麦克风录音本身，因而能够分离指向失配的影响。主瓣宽度随频率变化，失配会削弱目标响应，该测试与随机阵列几何结合，考察阵列无关设置下的容忍能力。

[![原论文 Fig. 8：Mean ΔSI-SDR versus yaw-error magnitude in degrees of the assumed microphone coordinates, with a…](https://arxiv.org/html/2612.07338v1/fig_steering_yaw_random_arrays.svg)](https://arxiv.org/html/2612.07338v1/fig_steering_yaw_random_arrays.svg)

*论文图 8：平均 ΔSI-SDR 随偏航误差增大而下降，上为 FT-JNF 下为 SpatialNet（原论文 Fig. 8）。*

图中上下面板分别为 FT-JNF 与 SpatialNet，横轴为误差幅度，纵轴为平均 ΔSI-SDR，虚线为麦克风基线。FT-JNF 的可学习融合在 6 度以内保持在基线之上，在 9 度及以上落至基线之下。SpatialNet 的融合在零误差已低于麦克风基线，随误差增大下降更快。该现象与波束主瓣宽度随频率变化有关，失配削弱目标响应。

#### 参数量与实时率开销

复杂度评测采用随机阵列训练得到的模型，覆盖 FaSNet、FaSNet-TAC 以及 FT-JNF 与 SpatialNet 的基线与 3 种融合配置。计时在 NVIDIA A100 GPU 上以 FP32 进行，每种配置经 80 次热身后按平衡顺序分 12 组计时，每组取 30 次计时的中位再平均。计时包含预计算波束权重的施加与融合计算，不含权重设计、模型加载、数据传输与文件读写。MACs 统计覆盖主干、融合与波束施加，不含短时傅里叶变换与逐元素操作。

下表为 4 s 输入的精简复杂度对比，精简自原文完整 Table XIV，本精简表未列出 12 s 列与部分融合行，完整双时长以原文完整 Table XIV 为准。

| Model | Params. | GMAC/s 4 s | RTF (×10−3) 4 s |
| --- | --- | --- | --- |
| FaSNet | 5,418,118 | 13.814 | 11.5 |
| Mic BL | 138,498 | 2.200 | 0.719 |
| B-Ind Fus | 138,708 | 2.205 | 0.768 |
| Mic BL | 1,586,226 | 23.110 | 11.6 |
| B-Ind Fus | 1,586,436 | 23.115 | 11.7 |

在所展示范围内，FaSNet 参数为 5,418,118，FT-JNF 麦克风基线为 138,498，FT-JNF 可学习融合为 138,708，SpatialNet 麦克风基线为 1,586,226，SpatialNet 可学习融合为 1,586,436。4 s 输入下每秒 MACs 分别为 13.814、2.200、2.205、23.110 与 23.115，单位为 GMAC/s，实时因子 RTF 乘 0.001 后分别为 11.5、0.719、0.768、11.6 与 11.7。该组数字说明融合仅增加 210 个参数，频带相关版增加 1,050 个参数，波束施加与融合开销相对主干较小。SpatialNet 因时域自注意力二次项而随输入变长增加，FT-JNF 则随变长下降，测量均在 FP32 与预计算波束权重下进行，不含权重设计与数据传输。

### 假设边界与工程选型建议

结论成立依赖多项受控假设。声场景固定目标在前而干扰分区分布，未覆盖目标偏离前方或强移动头部。房间为鞋盒模型且训练仅用自由场，刚性球与实测仅用于测试，鼻桥麦克风固定使各阵列下含噪参考保持一致。干扰数为 5 个的固定配置主导了主要表格，未见条件虽扩展至 3 个至 7 个并加入室内环境噪声，但仍限于 600 个随机几何。评价以 SI-SDR、PESQ、STOI 与 Whisper large-v3-turbo 转写的 WER 为准，未包含人工听测。标准测试混响为 0.2 s 至 0.5 s，未见测试为 0.7 s 至 1.0 s，超出该范围的表现未经检验，波束形成权重均按各自转向函数分别计算。

未验证的部署条件包括流式分块与前瞻延迟、在线转向估计误差的闭环影响、真实眼镜本体噪声与风噪、16 kHz 以外的采样率以及更宽的镜架设计。计算测量基于 A100 GPU 离线批量计时，不代表低功耗可穿戴芯片的实时表现。MACs 与实时因子 RTF 的相对排序在 4 s 与 12 s 输入下保持，但绝对数值随输入时长变化，离线结果不能直接折算为流式延迟。转向误差测试仅旋转偏航方向，未扰动俯仰、平移与麦克风增益失配。大误差下融合退化表明实际部署仍需几何校准，而非完全免除标定，分频无关与分频相关融合分别仅增加数百量级参数。

复现核对需区分三件事。训练与评测数据生成依赖 WSJ0、Pyroomacoustics、刚性球解码与 MCAS 实测传递函数，需自行按表 2 分布与 600 场景划分复现。训练采用 6,000 例训练与 600 例验证，优化器、学习率、至多 120 轮与零均值 SI-SDR 损失均已披露，验证损失最低的检查点被保留，但随机种子与数据划分细节未完全披露。代码、权重与数据是否公开在原文未披露，本次亦未发现可用作者资源，因此不可视为可直接运行，复现应从数据仿真与重训做起，通道按鼻桥在前其余由右向左的固定顺序排列。

工程选型可按约束取舍。若追求紧凑与阵列鲁棒，FT-JNF 加可学习融合在随机训练下在各测试集上保持较均衡，且额外参数与算力较小，固定分频 1,500 Hz 可作为低成本替代，其低频用麦克风信号、高频用波束输出。若追求绝对失真比与感知质量，SpatialNet 的麦克风输入在匹配与随机条件下仍较强，融合主要改善词错误率。任何选型都应采用随机阵列训练以获得阵列无关性，并接受匹配峰值的小幅下降，同时在部署前实测转向校准精度，FT-JNF 融合在 6 度以内保持优势，更大角度误差下波束依赖会明显退化。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：采样率 16 kHz，麦克风数 5 与波束数 5，固定分频 1,500 Hz，八度带划分 0 Hz 至 8,000 Hz，帧长步长原文未披露
- **训练与评测数据**：WSJ0 语音经鞋盒房间仿真与 Pyroomacoustics 生成，6,000 个训练与 600 个验证及 600 个测试场景，目标距离 0.3 m 至 1.0 m，混响 0.2 s 至 0.5 s
- **算力与训练耗时**：NVIDIA A100-SXM4-80 GB 单卡测时，80 次预热与 30 次计时分 12 组取中值，训练轮数至多 120 轮，训练耗时原文未披露
- **核心超参数与配置**：Adam 初始学习率 0.001，FT-JNF 权重衰减 0.000001，其余指数衰减 0.99，损失为负零均值 SI-SDR，双向长短记忆隐层 64
- **推理速度与部署开销**：FT-JNF 约 138,498 参数与 2.200 GMAC 每秒，实时率约 0.000719，融合增加 210 至 1,050 参数，SpatialNet 约 1,586,226 参数
- **开源产物与协议状态**：原文未披露代码权重数据是否公开，本次未发现可用作者资源，不可视为已开源或可直接运行
- **附录与补充材料要点**：原文未设附录，补充细节在正文第 8 至第 10 节，含刚性球 8 cm 与 18 阶截断及 MCAS 实测方向量化说明

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.07338v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：随机阵列训练下FT-JNF带无关融合SI-SDR提升13.7dB、WER 9.4%全面超越麦克风与波束形成器双基线，且保留5种输入配置直接消融。

- 核心优势：跨自由场、刚性球与实测ATF的声学平衡提升均优于基线并报告自助95%区间至多偏离0.3dB，未见混响噪声下降不足1dB。

- 核心优势：仅增加210参数的线性加tanh轻量融合前端，结合1500Hz固定分界诊断与三转向函数建模，公式与评价定义自洽完整。

- 主要短板：全评价仅依赖客观SI-SDR、PESQ、STOI与Whisper转写WER而缺失人工主观MOS听测，且全部为仿真卷积无真实佩戴录音。

- 主要短板：论文未提及代码链接、模型权重、数据集获取链接或协议与演示，也未发现可验证官方HTTPS资源URL且无公开承诺。

---

[← 返回 2026-12-07 音频研究日报](/audio-research-portal/posts/2026-12-07/)
