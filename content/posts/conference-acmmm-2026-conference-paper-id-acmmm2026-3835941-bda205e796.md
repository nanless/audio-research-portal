---
title: "Generalizing Video DeepFake Detection by Self-generated Audio-visual Pseudo-fakes"
date: 2026-12-15
draft: false
description: "问题是跨数据集泛化不足，方法是用真实样本自生成跨模态与模态内伪造，最强证据是在扩散伪造集上大幅拉开差距，代价是依赖特定骨干且不做定位。"
tags: ["数据增强", "多模态学习", "视频伪造检测与溯源"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "只用真实视频生成伪造训练样本的跨模态检测泛化方法"
paper_digest_original_title: "Generalizing Video DeepFake Detection by Self-generated Audio-visual Pseudo-fakes"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835941"
paper_digest_workbench_source_sha256: "501fa99fec3c4903bcf1a9799f80db9486cee1151e9be660215a670530841cbd"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835941"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2604.09110v2.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "视频伪造检测与溯源"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "问题是跨数据集泛化不足，方法是用真实样本自生成跨模态与模态内伪造，最强证据是在扩散伪造集上大幅拉开差距，代价是依赖特定骨干且不做定位。"
paper_digest_reader_sections: [{"heading":"真实对应易学而跨库伪造难防的矛盾","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"只用真实样本构造伪造的总体数据流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"混合系数、面部掩膜与相似拼接的构造细节","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"跨库协议、扩散伪造集增益与分数分布","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"拼接参数取舍、相似度量与失败尝试","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"未验证的定位能力与复现前提","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Ocean University of China, Qingdao, Shandong, China"],"name":"Zihe Wei"},{"affiliations":["Ocean University of China, Qingdao, Shandong, China"],"name":"Yuezun Li"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"47f4e4dc2474ea3565bf8ce2b3efbc975367279294bf1ea9cfa209cb5c1790b8","url":"/audio-research-portal/client/papers/2026-12-15/conference-bda205e7964ce6232fa69585/citation.bib"},"citation.json":{"sha256":"7f4950ab745a0462641a1a11482d130656a631777bd62b46b4b20811eb87099d","url":"/audio-research-portal/client/papers/2026-12-15/conference-bda205e7964ce6232fa69585/citation.json"},"citation.ris":{"sha256":"1e61ea7fabaafb1fd1de7aef0d73081f55d97effe2be3d8cd9e5d98844a2c7ba","url":"/audio-research-portal/client/papers/2026-12-15/conference-bda205e7964ce6232fa69585/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"7d41c91f201550838683409ac141c75f19d9df8c9048c4571ceb8f081dae24d9","url":"/audio-research-portal/client/papers/2026-12-15/conference-bda205e7964ce6232fa69585/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835941"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835941"
paper_digest_conference_doi: "10.1145/3767308.3835941"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835941"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2604.09110v2.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "873186c9587531dbb2c60a5b3575fc0f4b729e91fcad5bbe033339a0c20aa7e9"
paper_digest_api_reader_plan_sha256: "2e8728b3837fd34600239f9e0922f2afe62fe1fe6e76d3f5727eeb39cf554425"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d302ae40fd28f0b8a7d46c49639023f656beb73a860fb8ac2d2641a8d56cafc2"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "21b0b65122ba2be8dcd3740f4aaa2093894e0032edd602b03262a6a4aca6abf5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "b60a5f9ded98acd724416dc65d2aed8ac7d6b21e8dab19a6cc4160897ffda36e"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "843d9a8265c6c6e142d6a2f366ecfdd6cb0ed1a782712dd88137bb363ced5af0"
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"task","id":"task.video-forgery-detection-attribution","label":"视频伪造检测与溯源"}]
paper_digest_primary_method: "数据增强"
paper_digest_conference_structure: pdf-visual-tables-v2
paper_digest_publication_view_contract: "conference-publication-figure-view"
paper_digest_publication_view_schema_fingerprint: "1e60f44debc2120d438981caac20c2a79b97edcbed6e7fc6558a846c5daf6dcb"
paper_digest_publication_view_raw_page_sha256: "cee12360b291402ffce9b36f6a7c654d8ca94f0280290bce523578082c7f52d6"
paper_digest_publication_view_derivation_sha256: "aaf1c7e4a2e4dfbd116c0513e0d953a7894df5da9e62ed4036456689ab5a28d8"
paper_digest_publication_view_article_sha256: "e2446ee6c4f8a3013edaa67d45f1994ff60a2de0bde7ddec5d2f723afea7d84c"
---

# 📄 只用真实视频生成伪造训练样本的跨模态检测泛化方法

> 英文题目：*Generalizing Video DeepFake Detection by Self-generated Audio-visual Pseudo-fakes*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835941`
> DOI：`10.1145/3767308.3835941`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835941) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2604.09110v2.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（布局增强抽取，非出版商最终版 camera-ready PDF）；表格结构与图片依据原页抽取与像素核验，PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[视频伪造检测与溯源](/audio-research-portal/papers/?concept=task.video-forgery-detection-attribution)
- **研究方法**：[数据增强](/audio-research-portal/papers/?concept=method.augmentation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.2/10** | 创新 6.8/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 6.0/10 | 可复现 6.5/10 | 工程/实践 6.3/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Zihe Wei：Ocean University of China, Qingdao, Shandong, China
- Yuezun Li：Ocean University of China, Qingdao, Shandong, China

## 📌 核心摘要

**问题与瓶颈：** 视频深度伪造检测的输入是包含人脸画面与语音的视频片段，输出是真伪判定分数。真实视频中唇动与语音在时间上自然对齐，而伪造视频常出现音画对应失配。现有音视频方法多在已知伪造数据集上用真实加伪造数据训练任务专用网络，容易过拟合数据集偏置，跨数据集泛化下降。仅用真实数据学习对应的方法减少了对特定伪造痕迹的依赖，但因从未见过伪造分布，难以覆盖真实场景中多样的伪造类型。

**核心思路与方法架构：** 与最接近的仅真实数据基线相比，本文保留 AV-HuBERT 特征与二分类训练，增量是只用真实样本自生成音视频伪造（Audio-Visual Pseudo-Fakes，AVPF）作为负样本参与训练。沿一条真实样本 \(\boldsymbol{x}=\{(v_t,a_t)\}_{t=1}^{T}\) 看，\(v_t\) 为人脸帧而 \(a_t\) 为对应音频段，音视频自混合（Audio-Visual Self-Blending，AVSB）只扰动其中一个模态以模拟模态间不一致，视觉分支把视频平移 \(\Delta t_{vs}=2\) 帧并在时长为 0.5 s 至 1.5 s 的局部窗口内按时变因子混合，音频分支把梅尔频谱图平移 0.02 s 至 0.05 s 后混合再逆变换回波形。音视频自拼接（Audio-Visual Self-Splicing，AVSS）则把长度默认为 1 帧的相似音视频片段拼接到偏移 [Δta = 0.5, Δtb = 1] 范围内的位置，以模拟双模态联合篡改下模态内的时间痕迹。训练时真实样本为正、AVPF 为负做二分类，推理时分类器直接输出真伪分数，而局部音视频相似度矩阵与对角线相似度只用于事后分析，不参与训练损失。

**关键实验与核心代价：** 在 VoxCeleb2 上用 50K 个真实样本训练并跨数据集评测的设置下，AVPF 的平均 AUC 为 94.9 高于 AVH-Align 的 88.2，平均 AP 为 98.0 高于 AVH-Align 的 90.0，论文正文将这两项差距报告为 6.7% 与 8.0%，摘要则称平均提升最高达 7.4%。在 TalkingHeadBench 上，AVPF 的 AUC 为 77.8% 高于 AVH-Align 的 28.5%，AVPF 的 AP 为 79.1% 高于 AVH-Align 的 44.9%。消融显示去掉视觉自混合后平均回落到 81.2 / 92.4，去掉自拼接后回落到 90.9 / 95.8。本文为检测任务，只报告阈值无关的曲线下面积（Area Under the Curve，AUC，越高越好 ↑）与平均精度（Average Precision，AP，越高越好 ↑），未做人工主观听测。实现基于单个 NVIDIA RTX 3090 GPU，原文未披露推理时延与吞吐。

**适用边界与深读导览：** 结论成立前提是训练仅用真实数据加自生成伪造、评测采用跨数据集与去除开头静音段的协议，覆盖 FakeAVCeleb 测试集、AV-Deepfake1M 验证集中 10K 个样本、AVLips 全集与扩散伪造为主的 TalkingHeadBench。未覆盖伪造定位、多骨干泛化与野外多样退化下的部署表现，补充实验还显示帧删除、双模态联合篡改与空间随机掩码等变体会损害泛化。建议深读时沿同一真实样本核对混合因子如何控制扰动强度，并对照平均最优与 FAVC 单集反例判断泛化边界。

## 🔗 开源与复现资源

- 代码相关资源：<https://github.com/OUC-VAS/AVPF> — 链接可访问（HTTP 200）；README 已验证包含安装、微调文档（未见推理文档）；含权重文件（.ckpt）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 真实对应易学而跨库伪造难防的矛盾

视频伪造已能高度逼真地改变人脸表情与口型，隐私泄露与资金欺诈等风险使检测成为刚需。真实视频中嘴唇运动与语音内容天然同步，而伪造视频常在单侧编辑后留下跨模态对应不一致。检测器若能抓住这种不一致，就能在不依赖特定生成痕迹的情况下判断真伪，这也是跨模态检测的基本出发点。

已有跨模态方法多采用数据驱动思路，先分别提取听觉与视觉特征，再用神经网络或对比学习建模两者是否匹配。这类方法在同一数据集内训练与测试时分数很高，甚至接近满分。但训练同时见到真实与伪造样本，会记住当前数据集的偏置，换到另一数据集或新生成器时性能明显下滑，泛化能力因此受限。

#### 仅用真实样本学习的得失

另一类思路只用真实视频学习正常对应关系，测试时用相似度偏离程度判定伪造。代表做法包括仅用真实数据训练的异常检测与无监督对应学习，在跨库评测中比有监督方法更稳健。但真实分布本身无法穷举现实中多样的伪造手法，模型见过的负样本太少，难以释放全部泛化潜力，仍有较大提升空间。

视觉单模态已探索用自混合人脸构造伪造样本，以混合痕迹充当负样本。这类做法只考虑单帧内空间混合，无法模拟跨模态时间错位，也难以覆盖音视频联合改动后模态间基本对齐而模态内留痕的情况。将其直接搬到多模态并不可行，需要同时刻画空间与时间上的异常关联。

#### 本文对两类不一致的分工

本文提出的 AVPF 把负样本的构造前移到训练阶段，且只用真实样本自生成。作者区分两种不一致，其一是模态间不一致，即仅视觉或仅音频被改动导致两者时间错位，其二为模态内不一致，即音视频被联合改动而各自内部留下拼接痕迹。两类分别对应后续的混合策略与拼接策略，共同扩大训练多样性。

为模拟模态间不一致，音频视觉自混合每次只扰动单一模态。视觉分支先将唇部序列整体平移，再以时间窗掩码限定混合区间，并用一维三角核平滑边界得到逐帧混合系数，同时以面部关键点凸包经弹性形变与高斯平滑得到面部掩码，仅在面部区域内融合原帧与平移帧。音频分支先转为梅尔谱再做同类平移与加窗混合，最后逆变换回波形。默认视觉平移为 2 帧，窗口长度在 0.5 秒至 1.5 秒间随机抽取，音频平移在 0.02 秒至 0.05 秒间随机抽取，均允许双向平移。

为模拟模态内不一致，音频视觉自拼接从同一视频内寻找外观最接近的短片段并拼接到目标位置。默认拼接长度为 1 帧，候选偏移限定在 0.5 秒至 1.0 秒之间，以帧间平均绝对差衡量相似度并取最小者，从而在保持语义连贯的同时留下边界处的帧间跳变与频谱切断。训练仅使用真实样本与上述自生成样本，以二分类目标驱动 AV-HuBERT 学习对应关系，优化器采用 Adam，学习率设为 \(1 \times 10^{-3}\)，训练源为 VoxCeleb2 的 50,000 个样本。

训练时以真实视频为正样本，以自生成的伪造样本为负样本，驱动模型学习更具泛化性的对应表示。评测沿用跨库设置，在 FakeAVCeleb 测试集、AV-Deepfake1M 验证集抽样、AVLips 全量以及面向扩散生成的 TalkingHeadBench 上检验效果，重点观察从已知分布向未知伪造迁移时的稳定性。

作者总结三点贡献，其一是将伪造生成从单模态扩展到多模态并给出可行基线，其二是同时建模模态间与模态内两类不一致，其三是在多库评测中验证泛化增益。整体思路强调以简单构造扩大负样本多样性，而非堆叠复杂结构，训练不依赖任何真实伪造视频。

### 只用真实样本构造伪造的总体数据流

下图是理解本文的关键，它把两种单模态混合的计算与时间位置放在同一版式中。上方虚线框给出逐帧加权公式所需的系数与掩膜，中部用彩色覆盖段标出被改动的窗口，下方虚线框给出音频侧的对应计算。读图时先看颜色，再看箭头方向，就能区分何处被混合、何处保持一致。

[![原论文 Figure 2：Overview of Audio-Visual Self-Blending (AVSB) strategy.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/1192c250a67b/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/1192c250a67b/figure-1.png)

*论文图 1：单模态时间混合生成伪造的示意，上方为视觉混合计算，下方为音频混合计算（原论文 Figure 2）。*

图中上半为视觉自混合，下半为音频自混合。蓝色框表示经时间平移后的来源内容，红色框表示原始内容与最终混合结果。绿色双向箭头表示该时刻对应一致，红色双向箭头表示该窗口内对应不一致。一维核数值向中间增大，说明窗口中心混合强度最大而边界渐变为零，人脸掩膜进一步把改动限制在面部区域。

以 1 秒真实片段为例走一遍数据流，输入记为 \(x\)，其中 \(v_t\) 表示第 \(t\) 帧人脸图像，\(a_t\) 表示对应音频片段，\(t\) 为离散时间下标。视觉分支先将序列平移 \(Δt_{vs}\) 得到 \(v'_t\)，再按时变系数 \(α_t\) 与人脸掩膜 \(M_t\) 加权相加得到 \(\hat{v}_t\)。音频分支先转梅尔谱得到 \(s_t\)，平移 \(Δt_{as}\) 得到 \(s'_t\)，再按 \(β_t\) 加权得到 \(\hat{s}_t\) 并逆变换回波形。两者送入 AV-HuBERT 提取同步特征，最后由二分类器输出真伪分数。

训练方向是从真实到伪造的前向合成，推理方向是直接打分，不存在扩散式反向采样。训练正样本为原始真实视频，负样本为上述自生成伪造，不引入任何外部真实伪造。骨干 AV-HuBERT 参与训练并更新，二分类目标驱动模型关注细微时间线索。特征融合发生在骨干内部的跨模态表示学习中，本文没有检索外部样本库，也没有逐样本检索后再融合的步骤。

### 混合系数、面部掩膜与相似拼接的构造细节

AVPF 仅依赖真实视频，由混合策略与拼接策略组成，分别模拟模态间与模态内两类不一致。两者均在局部时间窗内施加扰动，避免整段替换带来的过强痕迹，保留可供判读的自然动态。生成样本与真实样本配对用于二分类训练，促使模型关注细粒度时间线索而非记住某一生成器的固定痕迹。

#### 视觉与音频各自混合的操作

视觉自混合先把整段视觉序列平移 2 帧，允许向前或向后。作者不做整段混合，而是设置多个时间窗掩膜 \(p_{i}\)，例如在 \([t_{1}+1,t_{2}]\) 内取值为 1 而其余为 0，再用一维三角核 \(h\) 平滑边界得到每帧系数 \(\alpha_{t}\)。\(\alpha_{t}\) 为 0 至 1 之间的小数，取值为 0 表示保留原帧，取值为 1 表示完全替换为平移帧，中间值表示两者按比例混合。

混合还受空间掩膜约束。作者用人脸关键点计算凸包多边形得到初始掩膜 \(M_{t}\)，再施加弹性形变 \(T\) 增加形状多样性，并用高斯平滑 \(g\) 缓解边缘突变。最终掩膜取值在 0 至 1 之间，宽与高分别对应帧的宽度与高度。背景区域掩膜接近于 0 而不受影响，面部区域按掩膜与时间系数的乘积决定替换比例。

音频自混合逻辑对称但无空间掩膜。梅尔谱 \(s_{t}\) 表示第 \(t\) 步的梅尔频率能量，\(s^{\prime}_{t}\) 为平移后的对应量，\(\beta_{t}\) 为每步混合系数。混合公式为两者线性加权，之后再逆变换为波形 \(\hat{a}_{t}\)。默认位移区间为 0.02 秒至 0.05 秒，同样允许双向。位移过小则痕迹太弱，过大则破坏正常韵律，原文用消融确定了该区间。

#### 联合改动下的拼接与训练目标

模态内拼接针对音视频被联合改动的情况。作者取长度 \(\Delta l\) 为 1 帧的短片段，在 0.5 秒至 1.0 秒的偏移范围内寻找最相似片段，相似度用嘴唇区域平均绝对误差衡量，取误差最小者进行替换。替换片段与原片段外观接近，语义落差小，但边界处留下帧间差突变与波形相位不连续，迫使模型学习细粒度时间痕迹而非明显拼接缝。

时间窗长度默认在 0.5 秒至 1.5 秒内随机抽取，窗间间隔默认为 1.0 秒。过短则上下文不足而难以捕捉错位，过长则过度扰动而破坏自然动态，过密或过疏都会偏离真实伪造密度。原文用灵敏度分析比较了多组长短与间隔组合，确认该平衡设置下平均效果最稳。

训练采用简单的二分类目标，以真实样本为正、以自生成伪造为负，优化器选用 Adam，学习率设为 \(1\times 10^{-3}\)。骨干沿用 AV-HuBERT 联合建模语音与唇动，预处理截取 96 × 96 唇部区域并提取对应波形。局部窗与相似约束共同保证伪造难度适中，既不因过于明显而被轻易记住，也不因破坏语义而偏离真实伪造分布。

### 跨库协议、扩散伪造集增益与分数分布

评测协议是理解数字的前提。训练固定使用 VoxCeleb2 的 50,000 个真实样本，测试直接跨库进行，覆盖 FakeAVCeleb 测试集、AV-Deepfake1M 验证集中 10,000 个样本、全部 AVLips 数据集以及 TalkingHeadBench。指标为曲线下面积 AUC 与平均精度 AP，数值越大越好。部分对比采用去除开头静音段的裁剪测试，以消除数据集捷径的影响。

下表聚焦扩散伪造集 TalkingHeadBench，该集合的音视频不一致更细微。表中对比 AVH-Align 与本文 AVPF，列为方法名、AUC 与 AP，行为两种方法。表前说明已交代该表只含该数据集结果，不可将其数值推广为全表最优。

| Method | AUC | AP |
| --- | --- | --- |
| AVH-Align [34] | 28.5 | 44.9 |
| AVPF (Ours) | 77.8 | 79.1 |

表中 AVH-Align 的 AUC 为 28.5 而 AVPF 的 AUC 为 77.8，两者相差 49.3 个百分点。AP 方面 AVH-Align 为 44.9 而 AVPF 为 79.1，相差 34.2 个百分点。按原文算一步，若以对照模型为起点，AUC 相对提升约为 49.3 除以 28.5，即 1.73 倍。平均的含义需区分，本文 Average 列是对各数据集指标的宏平均，即每个数据集权重相同，而非按样本量加权的微平均。

下图展示三行两列的预测分数分布，左列为对照模型，右列为本文方法，顶行、中行与底行分别对应 AV1M、FAVC 与 AVLips。横轴为模型输出分数，纵轴为密度，蓝色为真实样本，红色为伪造样本。读图时逐行对比左右两列的重叠面积与峰位距离，不可跨数据集比较绝对分数。

[![原论文 Figure 5：Distribution of prediction scores for AVH-Align (left column) and AVPF (right column) on the AV1M…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/0d3f2fa23f53/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/0d3f2fa23f53/figure-2.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 5（完整原页）。

*论文图 2：三个数据集上两模型预测分数的真实与伪造分布对比，左列为对照模型右列为本文方法（原论文 Figure 5）。*

图中右列伪造分布整体右移且与真实分布分离更清晰。以中行 FAVC 为例，右列真实峰集中在 0.0 附近而伪造峰集中在 2.0 附近，重叠很小。左列两分布在负分区域大量交叠，单一阈值难以同时保证低误报与低漏报。顶行 AV1M 左列交叠最严重，右列虽仍有交叠但伪造尾部延伸至 6.0 以上，说明本文方法在该难集上保留了更多可分性。

### 拼接参数取舍、相似度量与失败尝试

本节集中核查消融与鲁棒性，所有数值均来自本轮完整展示的表行。先看拼接策略内部参数，再看相似度量与帧删除等反例，最后看退化曲线。每组对比只改变一个因素，多因素同变时只报联合差异，不把同一增量重复归因。

#### 拼接范围、相似选择与拼接帧数

下表列出拼接查找范围、是否使用相似选择与拼接帧数三组试验。每组均报告 FAVC、AV1M、AVLips 的 AUC 与 AP 及其宏平均。表前说明已指出默认配置为范围 0.5 秒至 1.0 秒、启用相似选择与拼接 1 帧，其余行为单因素偏离。

| Setting | FAVC AUC | AP | AV1M AUC | AP | AVLips AUC | AP | Average AUC | AP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0.2–0.5s | 96.6 | 99.9 | 87.5 | 95.7 | 97.1 | 97.3 | 93.7 | 97.6 |
| 0.5–1.0s | 97.8 | 99.9 | 89.2 | 96.2 | 97.6 | 97.8 | 94.9 | 98.0 |
| 1.0–1.5s | 96.3 | 99.9 | 87.5 | 95.7 | 96.1 | 96.2 | 93.3 | 97.3 |
| w/o | 96.0 | 99.8 | 87.9 | 95.5 | 95.9 | 96.5 | 93.3 | 97.3 |
| w/ | 97.8 | 99.9 | 89.2 | 96.2 | 97.6 | 97.8 | 94.9 | 98.0 |
| 1 frame | 97.8 | 99.9 | 89.2 | 96.2 | 97.6 | 97.8 | 94.9 | 98.0 |
| 2 frames | 96.0 | 99.8 | 87.7 | 95.5 | 95.9 | 95.7 | 93.2 | 97.0 |
| 3 frames | 96.8 | 99.9 | 89.2 | 96.3 | 96.2 | 96.6 | 94.1 | 97.6 |

表中默认范围 0.5 秒至 1.0 秒的平均 AUC 为 94.9 而 AP 为 98.0，优于 0.2 秒至 0.5 秒的 93.7 与 97.6，也优于 1.0 秒至 1.5 秒的 93.3 与 97.3。启用相似选择的平均为 94.9 与 98.0，高于不启用的 93.3 与 97.3。拼接 1 帧的平均同样为 94.9 与 98.0，高于拼接 2 帧的 93.2 与 97.0。例外是拼接 3 帧在 AV1M 的 AUC 为 89.2，与默认持平，但在 AVLips 与平均上仍落后。

下表对比相似度量的两种实现，行为基于关键点距离与基于嘴唇区域平均绝对误差的默认做法。表中默认做法在三个数据集的 AUC 依次为 97.8、89.2 与 97.6，平均为 94.9。关键点做法对应为 96.8、88.4 与 96.6，平均为 93.9。AP 差距同样存在，默认平均为 98.0 而关键点为 97.5。

| Method | FAVC AUC | AP | AV1M AUC | AP | AVLips AUC | AP | Average AUC | AP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AVSS w/ Landmark | 96.8 | 99.9 | 88.4 | 96.0 | 96.6 | 96.6 | 93.9 | 97.5 |
| AVSS w/ MAE (Default) | 97.8 | 99.9 | 89.2 | 96.2 | 97.6 | 97.8 | 94.9 | 98.0 |

该结果说明仅用几何结构会丢掉肤色与牙齿等外观细节，拼接边界更生硬而样本变简单。基于区域像素误差的选择同时保留空间连续与时间对齐，生成的困难样本更贴近真实伪造。术语上平均绝对误差为像素差绝对值的均值，类型为标量代价，结果去向是选择误差最小的候选片段。

#### 帧删除的负结果与退化条件下的极值

下表报告帧删除这一失败尝试，行为 3 种删除配置与默认不删除配置。表中默认不删除的 FAVC 的 AUC 为 96.7 而 AV1M 为 85.4，平均为 91.1。加入删除后 AV1M 均跌至 75.4 至 76.7 之间，平均跌至 84.2 至 85.6 之间。即使加平滑，删除组的 AV1M 的 AP 也仅为 91.1 左右，低于默认的 94.9。

| Method | FAVC AUC | AP | AV1M AUC | AP | Average AUC | AP |
| --- | --- | --- | --- | --- | --- | --- |
| AVSB+AVSS+removal (w/ smoothing) | 91.8 | 99.7 | 76.5 | 91.1 | 84.2 | 95.4 |
| AVSB+removal (w/ smoothing) | 94.4 | 99.8 | 76.7 | 91.3 | 85.6 | 95.6 |
| AVSB+removal (w/o smoothing) | 95.7 | 99.8 | 75.4 | 90.8 | 85.6 | 95.3 |
| AVSB+AVSS (Default) | 96.7 | 99.9 | 85.4 | 94.9 | 91.1 | 97.4 |

该负结果表明同步删除视频帧与音频段会引入过强的时间不连续，偏离真实伪造分布。原文因此在默认流程中舍弃帧删除，只保留混合与拼接。另一组未在本节列表中展示的联合篡改试验同样未带来稳定增益，在难集上反而下降，进一步支持每次只改动一个模态的默认选择。

下图为 AV1M 子集上 250 个真实与 250 个伪造样本的鲁棒性曲线，顶行为 AUC 而底行为 AP，从左至右为压缩、模糊、噪声、像素化与颜色反转。橙色实线为本文方法，蓝色虚线为对照模型，横轴为退化强度。读图时按子图逐个比较两条曲线，不可把一个子图的数值用于另一个子图判优。

[![原论文 Figure 6：Robustness comparison between AVH-Align and AVPF (ours) under five different image degradations:…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/cade8d1312bf/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/cade8d1312bf/figure-3.png)

> **图片来源：** 原论文 PDF 第 8 页，本文讨论 Figure 6（完整原页）。

*论文图 3：五种图像退化下两模型在 AV1M 子集上的性能随退化强度变化曲线（原论文 Figure 6）。*

图中橙色实线在全部十个子图中均位于上方。在像素化强度为 8 的右数第二列顶行，蓝色虚线跌至 50.0% 附近而橙色仍在 75.0% 以上。在颜色反转强度为 0.6 的最右列，蓝色虚线同样跌至 50.0% 附近而橙色保持在 70.0% 以上。压缩与模糊子图中两者差距较小，但橙色随强度增加更平稳，说明本文方法捕捉的痕迹对后处理更稳健。

### 未验证的定位能力与复现前提

本文方法只回答是否为伪造，不回答何处与何时被改动。附录虽展示帧间差与梅尔谱突变，但未给出时间定位分数，也未评测篡改区间的交并比。这意味着当前分数只能支持真伪二选一，无法直接用于证据展示或时间轴标注，需要定位能力的应用还需另行设计帧级或片段级判定。

#### 能力边界与尚未验证之处

骨干依赖是另一边界。全部实验基于 AV-HuBERT 提取听觉与视觉特征，联合建模语音与唇动，结论是否适用于其他音视频骨干尚未验证。伪造生成中的多时间尺度变换与多表示层级操作也只作为未来工作提出，当前默认窗口与单帧拼接是否为全局最优，仅在所列区间内得到验证。

附录进一步比较了真实局部伪造与自拼接伪造的帧间差、波形断点与共振峰突变，说明相似片段拼接能复现边界处的空间跳变与频谱切断。但该对比属于定性展示，未给出可复现的定位指标，也未覆盖多说话人与强混响等野外条件，后续仍需在更丰富的采集链路中检验泛化稳定性。

附录还报告了三组未纳入默认流程的尝试。帧删除无论是否平滑都会拉低跨库平均，联合篡改在较难数据集上同样下滑，音频随机遮罩也会破坏唇音细粒度线索。这些反例说明并非扰动越强越好，保留单模态混合加相似拼接，正是基于上述取舍后得到的稳定组合。

逐组对照更能看清取舍。在同一划分与同一指标下，帧删除组合明显落后于默认组合。在 FAVC 曲线下面积上，含平滑删除的混合拼接为 91.8%，默认混合拼接为 96.7%。在 AV1M 曲线下面积上，两者分别为 76.5% 与 85.4%。联合篡改同样未带来稳定增益，在 FAVC 曲线下面积上联合篡改为 97.0%，略高于默认单模态混合的 96.9%，但在更难的 AV1M 上为 78.7%，低于默认的 79.4%，平均值也随之下滑。

音频随机遮罩与相似度量选择也呈现一致取舍。在 FAVC 曲线下面积上，带随机遮罩的混合为 95.4%，低于默认混合的 96.9%。在 AV1M 曲线下面积上，两者分别为 75.9% 与 79.4%。相似片段选择方面，基于关键点的拼接在平均曲线下面积上为 93.9%，平均精度上为 97.5%，低于基于平均绝对差的默认拼接的 94.9% 与 98.0%，说明仅用几何结构会丢弃齿形与纹理等外观细节，反而留下更易识破的边界痕迹。

#### 复现与选型中的注意事项

复现前提需区分三件事。代码方面作者资源当前可用，随附说明覆盖安装与微调，内容尚不完整。权重与数据方面原文未明确是否提供可直接下载的权重，训练依赖 VoxCeleb2 真实样本，评测依赖四个公开数据集，复现时需自行准备对应划分与抽样规模。

系统方面原文给出单个 RTX 3090 与 PyTorch 2.2.0，预处理截取 96 × 96 唇部区域并用 FFmpeg 提取对应波形，但未披露整批耗时与单条延迟。延迟与吞吐等部署指标原文未披露，实际落地前需在目标机器上自行实测，不可沿用他机经验直接估算。

选型建议是若目标为跨库泛化且只能获得真实数据，可优先尝试本文的单模态混合加相似拼接组合，并保留去除开头静音段的评测以避免捷径。若需在压缩、模糊、噪声、像素化与颜色反转后仍保持稳定，可参考原文在 AV1M 子集上的稳健性对比，但在未知采集设备与压缩链路下仍需复测，不可将其视作必然成立。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：嘴唇感兴趣区域为 96 × 96 像素序列，音频经 FFmpeg 提取波形后转为梅尔谱混合再逆变换回波形，视觉混合窗口长度为 0.5 秒至 1.5 秒且位移为 2 帧，音频混合位移为 0.02 秒至 0.05 秒，拼接片段长度为 1 帧且查找区间为 0.5 秒至 1.0 秒，原文未披露采样率与帧率
- **训练与评测数据**：训练仅用 VoxCeleb2 的 50,000 个真实样本，评测覆盖 FakeAVCeleb 测试集与 AV-Deepfake1M 验证集的 10,000 个样本及全部 AVLips 数据集，另在 TalkingHeadBench 上评测扩散伪造，训练不使用任何真实伪造
- **算力与训练耗时**：使用单个 NVIDIA RTX 3090 GPU 与 PyTorch 2.2.0 实现训练与评测，原文未披露多卡配置与总耗时
- **核心超参数与配置**：骨干为 AV-HuBERT 并接二分类目标，优化器为 Adam 且学习率为 1×10−3，视觉位移为 2 帧且支持双向，音频位移区间为 0.02 秒至 0.05 秒，拼接默认长度为 1 帧，时间窗经一维三角核平滑，人脸掩膜经弹性形变与高斯平滑
- **推理速度与部署开销**：原文未披露延迟与吞吐及显存占用，推理为提取特征后直接输出真伪分数而不生成伪造
- **开源产物与协议状态**：作者资源当前可用，代码地址已公开，说明文档完整度为部分覆盖，覆盖安装与微调内容，未说明是否提供可直接运行的权重与完整复现脚本
- **附录与补充材料要点**：所见附录包含模态内不一致可视化，相似度量由整帧改为嘴唇区域平均绝对误差的对比，时间窗长度与间隔敏感性分析，以及帧删除与联合篡改和空间随机掩膜三组失败尝试

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：三集平均 AUC94.9/AP98.0 超越 AVH-Align 的 88.2/90.0，在 AV1M 与 AVLips 优势明显且 TalkingHeadBench 以 77.8%/79.1% 大幅领先 28.5%/44.9%。

- 核心优势：直接消融验证 VSB 与 AVSS 必要性，去 VSB 降至 81.2/92.4，去 AVSS 降至 90.9/95.8，并含超参敏感性与帧删除等负结果对照。

- 主要短板：FAVC 上 97.8/99.9 低于 SpeechForensics 的 98.8/100.0 构成单集反例，平均最优不等于单集全优。

- 主要短板：AVLips 系用提供权重直接新测而 FAVC 与 AV1M 部分引自 AVH-Align 论文，跨行比较需注意口径差异。

- 主要短板：原文仅说明单个 RTX3090 实现而未披露推理时延与吞吐，无实测 RTF 与硬件延迟数据支撑。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
