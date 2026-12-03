---
title: "Verify-Before-Fuse: Cross-Modal Compatibility Verification and Adaptive Fusion for In-the-Wild Multimodal Depression Detection"
date: 2026-12-02
draft: false
tags: [会话抑郁风险筛查, 多模态学习, 音视频, 语音]
categories: [论文速递]
description: "针对野外视频中单模态不可靠与跨模态互斥导致直接融合放大噪声的问题，VeriFuse 先以高斯分布估计可靠性并验证兼容性再在共识与兜底之间柔性融合，在 D-Vlog 与 LMVD 上取得准确率与 F1 领先，代价是依赖预提取特征与固定划分且需承担验证与双候选的额外设计开销。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.01813"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "先验证后融合的野外多模态抑郁检测解读"
paper_digest_original_title: "Verify-Before-Fuse: Cross-Modal Compatibility Verification and Adaptive Fusion for In-the-Wild Multimodal Depression Detection"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.01813v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.01813v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.01813v1.pdf"
paper_digest_primary_task: "会话抑郁风险筛查"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.conversational-depression-screening","label":"会话抑郁风险筛查"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对野外视频中单模态不可靠与跨模态互斥导致直接融合放大噪声的问题，VeriFuse 先以高斯分布估计可靠性并验证兼容性再在共识与兜底之间柔性融合，在 D-Vlog 与 LMVD 上取得准确率与 F1 领先，代价是依赖预提取特征与固定划分且需承担验证与双候选的额外设计开销。"
paper_digest_reader_sections: [{"heading":"野外视频中不可靠与互斥线索为何让直接融合失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"先验证后融合的总体流程与五个功能环节","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"高斯证据估计与跨模态兼容性验证如何量化可靠与一致","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"共识与兜底双候选的自适应融合与融合状态感知预测","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"在 D-Vlog 与 LMVD 上的主结果与单模态退化稳健性","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"编码器验证融合与训练目标三组消融的归因","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界复现前提与轻量代价下的选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China"],"name":"Fangyuan Liu"},{"affiliations":["State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China"],"name":"Sirui Zhao"},{"affiliations":["State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China"],"name":"Guo Cheng"},{"affiliations":["State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China"],"name":"Xiaohao Wang"},{"affiliations":["State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China"],"name":"Wenling Wu"},{"affiliations":["School of Computer Science and Technology, Southwest University of Science and Technology, Mianyang, China"],"name":"Yangsong Zhang"},{"affiliations":["State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China"],"name":"Enhong Chen"}]
paper_digest_abstract_sha256: "f1a0d930cc530a1b0f866a0aa020215bff2b9283b8c452115db7473e64805245"
paper_digest_sidecars: {"citation.bib":{"sha256":"15d205f80c87fcb750b08dbcbafb71f0a02ee6780457bc5a1b8f25d60e613b6f","url":"/audio-research-portal/client/papers/2026-12-02/2612-01813/citation.bib"},"citation.json":{"sha256":"86481a984acae11d004381449624e894a246a576931929c1078a141ae071c808","url":"/audio-research-portal/client/papers/2026-12-02/2612-01813/citation.json"},"citation.ris":{"sha256":"afc3308dffddc6ce4b8d914f4e5adeac7283b7d9a1cce1060833a86f5c4f9f98","url":"/audio-research-portal/client/papers/2026-12-02/2612-01813/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"d0f452e9c10e2d09b4d27fec9bf9bc4275089c48873302bef01c133afd8cf8ea","url":"/audio-research-portal/client/papers/2026-12-02/2612-01813/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "0bb243c4d7dd21c0299127516d5e9ce4e44be3934be5a5511a908a7690d29c45"
paper_digest_api_reader_plan_sha256: "07190db0bbb160700853ce85d3cfaf875cea06c3a67d001d27e4369ae795681d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "39ada11e948fb75b775dd0a86a765ae06ab5e20e4dd6942dc82b8ffb6ed14ec1"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "8a22a591fcfd1e5a16f4085451b9e3484805dc140f7b1ecd58286d62891449ef"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2f97f885d75d7a528027ccb7fa61f4ac5321431c330b27db12a9acd581bdaa89"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "2b3cc1270005c8c0f72e1d8b7379b4d058239e6d58bd2b7e9fd78243b148fcbd"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 先验证后融合的野外多模态抑郁检测解读

> 英文题目：*[Verify-Before-Fuse: Cross-Modal Compatibility Verification and Adaptive Fusion for In-the-Wild Multimodal Depression Detection](https://arxiv.org/abs/2612.01813v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[会话抑郁风险筛查](/audio-research-portal/papers/?concept=task.conversational-depression-screening)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)；[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 6.4/10 | 技术严谨 7.4/10 | 实验充分 7.9/10 | 清晰度 6.9/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 7.6/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Fangyuan Liu：State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China
- Sirui Zhao：State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China
- Guo Cheng：State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China
- Xiaohao Wang：State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China
- Wenling Wu：State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China
- Yangsong Zhang：School of Computer Science and Technology, Southwest University of Science and Technology, Mianyang, China
- Enhong Chen：State Key Laboratory of Cognitive Intelligence, University of Science and Technology of China, Hefei, China

## 📌 核心摘要

**问题与瓶颈：** 本文处理野外 vlog 中的二分类抑郁检测，输入为音频流与视觉流的预提取时序特征，输出为抑郁或非抑郁标签。野外 vlog 存在光照变化、遮挡、背景噪声与丢帧，单模态证据常不可靠，同时精神运动改变与表情掩饰可使面部与语音线索互不一致。既有融合多沿用先融合假设，在特征提取后即以交叉注意力或加权聚合直接融合，隐含认为跨模态证据适合联合，这种不加区分的融合会放大噪声并引入冲突，削弱可靠模态的判别线索。

**核心思路与方法架构：** 与最接近的可靠性加权或门控融合基线相比，实质增量在于融合前显式验证兼容性并据此在共识与回退之间软路由，其余时序编码与分类监督保持端到端可训练，论文未提及冻结。单条样本以两路长度为 256 步的特征序列进入各自时序证据编码器，经 1 个含多尺度卷积核 {3, 5, 9}、4 头掩码自注意力与前馈网络的块提炼局部与长程依赖，再由注意力统计池化汇成 D-Vlog 上 96 维与 LMVD 上 64 维向量。高斯证据头为每模态输出均值向量与对角方差以刻画离散度，经方差归一化的马氏距离度量分歧并经 Sigmoid 映射为兼容系数，乘积专家按精度加权得到共识，色散与集中分数经加权对数几率与 Softmax 得到回退权重，以兼容系数混合两者并连同融合状态描述子送入分类器。预测与路由通路始终使用确定性均值，高斯采样仅在训练时用于样本一致性正则，全序列离线推理，不设因果或流式约束。

**关键实验与核心代价：** 在 D-Vlog 上，VeriFuse 的 Acc 为 71.54±1.91，高于 DepMamba 的 68.87±1.89，F1 为 78.02±0.66，高于 DEP-Former 的 76.75±1.75，Avg 为 76.85，高于 DEP-Former 的 75.51，Precision 为 70.84±2.83，低于 TFN 的 72.38±1.22。在 LMVD 上，VeriFuse 的 Acc 为 74.32±2.50，高于 DepMamba 的 72.13±1.09，Precision 为 74.11±4.08，高于 TAMFN 的 71.15±2.73，F1 为 74.35±1.78，高于 DepMamba 的 73.20±1.01，Avg 为 74.37，高于 DepMamba 的 73.02，Recall 为 74.73±2.20，低于 DepMamba 的 76.56±2.54，但 F1 与 Avg 仍保持平衡领先。关键消融显示，将验证系数固定为 0.5 会使 D-Vlog 与 LMVD 的 Acc 分别降至 66.51±2.5 与 72.50±1.1，移除自适应融合与融合状态感知预测亦带来一致下降。代价上，下游模型参数量在两数据集上为 0.527 M 与 0.247 M，FLOPs 为 0.202 G 与 0.107 G，为表中最小，但原文仅做算子级估算，未报告实测时延与吞吐。

**适用边界与深读导览：** 结论成立依赖于固定的 D-Vlog 与 LMVD 划分、预提取的 OpenSMILE、VGGish 与 68 点面部关键点特征及二分类设定，未覆盖原始视频音频端到端、缺失模态部署、多语言人群泛化与临床诊断效力，伦理声明亦明确不作临床用途。路由诊断多以后验分层与个例展示为主，不宜直接外推为跨方法优越性证据。欲深究归一化分歧与单调门控推导可查第 3.3 节与附录 E，消融与效率对照可查表 2 至表 4 与附录 G，鲁棒性与路由协议可查附录 F。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 野外视频中不可靠与互斥线索为何让直接融合失效

抑郁常伴随面部表情、肢体动作和语音韵律的可观察变化，自动检测希望从行为线索中提供辅助判断。本篇解读的任务是野外二分类：输入为社交媒体自发视频中的音频序列与视觉序列，输出为抑郁或非抑郁标签。与受控临床录制不同，野外视频包含背景噪声、遮挡、光照变化与缺帧，短暂的表情或声音事件稀疏且个体差异明显，因此需要同时捕捉局部动态与长时依赖，才能形成稳定的视频级证据。解读所依据的实验在 D-Vlog 与 LMVD 两个野外视频基准上展开，均使用预提取的面部关键点与音频描述子作为输入，避免直接处理原始视频。

野外条件带来两类本质困难。第一，单模态证据可能不可靠：麦克风拾取环境噪声，人脸被遮挡或跟踪失败，都会让对应通道提供退化甚至误导的证据。第二，跨通道可能互不兼容：心理运动迟缓或表情掩饰会让面部与声音传递不一致的情感线索，两者各自看似合理却难以同时成立。若不加区分直接融合，噪声会被放大，可靠通道的判别信息会被冲突信息稀释，最终损害分类边界。

#### 可靠性与兼容性需要显式验证

已有主流路线多属先融合假设。早期方法用跨模态注意力交换音频与视觉信息，随后出现时序交互网络与基于变换器的结构，例如 TAMFN 、 DepMSTAT 与 DepFormer ，再到用状态空间模型建模长程依赖的 DepMamba 与 CAF-Mamba 。这些结构在提取特征后即学习加权融合，默认两路证据适合直接合并，未把兼容性作为显式变量，难以在冲突时主动退回更可靠的一侧，也难以解释融合在多大程度上依赖共识。

时序证据编码器先把每路可变长序列映射到共享隐空间，并用有效位置掩码屏蔽填充步骤。每路经过多尺度卷积捕捉局部起伏，经过掩码自注意力捕捉长程依赖，再经前馈变换精炼表示。注意力统计池化在有效位置上加权汇总均值与时序起伏，得到固定维度的视频级表示，兼顾集中趋势与变化幅度。该掩码贯穿卷积、自注意力与池化，避免无效步骤参与聚合，为后续可靠性估计保留完整的时间上下文。

#### 验证在前融合在后的执行过程

高斯证据估计把上述表示映射为隐空间中的高斯分布，给出均值与对角协方差。协方差刻画潜在分散程度，为可靠性提供连续线索。跨模态兼容性验证考察两路高斯之差的分布，用方差归一化的马氏距离度量分歧，再经可学习的中心与温度映射为验证系数。该系数连续有界，分歧越大取值越小，融合便越倾向兜底，从而把是否适合合并变成可计算的显式判断。

自适应融合据此在两个候选中柔性选择。共识候选按精度加权合并两路分布，寻求双方共同支持的共享估计。兜底候选按集中程度与分散程度为每路计算样本级权重，强调更可靠的模态同时保留另一路的柔性贡献。验证系数加权两者得到融合表示，兼容时偏向共识，冲突时偏向兜底。融合状态感知预测进一步拼接候选状态、跨模态一致性描述与路由信息，使分类器能够区分证据来自共识还是冲突下的兜底，并保留融合来源信息用于最终判断。

认知神经科学的多感官推断提示另一条路径：大脑先评估单通道可靠性与跨通道一致性，再决定是否整合；兼容信号按可靠性加权合并，冲突信号则视为独立来源。VeriFuse 受此启发提出先验证后融合：先把每路证据建模为分布以估计可靠程度，再验证两路是否兼容，最后依据验证结果在共识候选与可靠兜底之间柔性选择，并让预测器感知融合状态，从而在噪声与冲突并存时保持均衡。

### 先验证后融合的总体流程与五个功能环节

与最近的跨模态注意力与状态空间融合相比，VeriFuse 保留模态内时序编码的核心思路，替换的是融合假设：不再默认两路适合直接合并，而是显式验证后再融合。输入不是原始波形与像素，而是预提取特征，音频侧为 OpenSMILE 低层描述子或 VGGish 嵌入，视觉侧为 68 点二维面部关键点，统一为 256 步序列并以二值掩码标记有效位置，隐维度在 D-Vlog 为 96 在 LMVD 为 64 ，为后文的分布估计提供紧凑摘要。

下图以左右对照点破差异：左侧为已有方法从编码到直接融合的单一路径，右侧为本文先验证兼容性再选择融合的分支路径，顶部还列出背景噪声、缺帧、遮挡与视听矛盾 4 类野外干扰图标。阅读时可先看顶部干扰，再沿箭头对比左右两路在何处汇合与如何分叉，重点观察右侧在融合前增加的验证关口。

![原论文 Figure 1：Existing methods fuse indiscriminately; VeriFuse verifies evidence reliability and compatibility…](/audio-research-portal/images/papers/2612.01813/figure-1-964375bd2ee13542.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：左右对照示意：左侧直接融合与右侧先验证后融合在干扰下的分叉路径（原论文 Figure 1）。*

图中顶部横条并列 4 个干扰示意，左侧橙色框内音频与视频经同一编码器得到向量后直接进入融合块，右侧紫色框内两路先变为带有均值与离散的高斯分布并以放大镜检验兼容，分出兼容与冲突两支，下方再分别对应已验证融合与可靠兜底，最后都输出抑郁或非抑郁标签。这种画法把验证从隐式权重变为显式关口，为后文的分布建模与双候选融合埋下伏笔，也呼应大脑先评估后整合的直觉。

以一个固定为 256 步的视频样本为例，音频与视觉序列经各自线性投影加正弦位置编码变为 256 步乘隐维度的时序矩阵，掩码同步屏蔽填充位置。单层多尺度卷积与掩蔽自注意力分别捕捉局部动态与长程依赖，前馈网络精炼后经注意力统计池化压缩为隐维度向量。该向量再映射为均值与对角方差，进入兼容性验证与双候选融合，最终与融合状态描述子拼接送入分类器得到标签，全程可微并保留路由信息。

### 高斯证据估计与跨模态兼容性验证如何量化可靠与一致

时序证据编码器先解决稀疏与变长问题：投影加位置编码后，核为 3 、 5 与 9 的多尺度卷积捕捉短时面部或声音变化，四头掩蔽自注意力捕捉长程上下文，注意力统计池化同时保留加权均值与时序离散，输出固定隐维度向量。高斯证据头再把该向量映射为均值与每维对数方差，对角协方差的离散即为可靠性的直接线索。下图展示从日常视频到编码、分布估计、兼容验证、自适应融合与状态感知预测的 6 段全景，阅读时可沿从左至右的编号抓住高斯分布与验证系数的衔接位置。

![原论文 Figure 2：The overall architecture of our proposed model VeriFuse.](/audio-research-portal/images/papers/2612.01813/figure-2-23c478c73b662e32.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 2：六段全景架构：从野外证据到编码分布估计验证融合与状态感知预测（原论文 Figure 2）。*

图中第二列细化编码三步，第三列把每路向量抬升为带有均值与协方差的立体钟形，第四列用差分布与条形验证系数表示兼容程度，第五列并列共识与兜底候选并以验证系数加权，第六列把融合向量与 3 组状态描述子送入分类器。为量化兼容性，记 \(z_{a}\) 与 \(z_{v}\) 为两路证据变量，其差仍为高斯分布，均值为两均值之差，协方差为两协方差之和，下式据此定义方差归一化的差异度，其中 \(d_{z}\) 为隐维度并起平均作用。

\[\Delta_{av}=\frac{1}{d_{z}}(\mu_{a}-\mu_{v})^{\top}(\Sigma_{a}+\Sigma_{v})^{-1}(\mu_{a}-\mu_{v}).\]

该差异度是马氏距离的缩放形式：分子为均值差的二次型，分母为两路离散之和，直觉是只有超出各自不确定性范围的偏离才算真正冲突。若两分布均集中却均值远离，差异度大；若任一路方差很大，同样均值差会被稀释。极端时两均值重合则差异为零，方差趋零且均值不同则差异趋大，梯度会经由 \( \mu_{a} \) 、 \( \mu_{v} \) 与 \( \Sigma_{a} \) 、 \( \Sigma_{v} \) 回传以调整编码与分布头。差异度随后经单调映射变为验证系数，下式中可学习中心 \(b_{c}\) 、固定尺度、兼容温度 \( \tau_{c} \) 与下界 \(g_{min}\) 共同控制曲线位置与陡峭程度。

\[c_{av}=g_{\min}+(1-g_{\min})\sigma\left(b_{c}-\lambda_{c}\log(1+\Delta_{av})/\tau_{c}\right),\]

验证系数把非负差异压缩到下界与 1 之间，随差异增大而单调减小，附录证明其导数为负且有界，保证优化稳定。下界保留至少部分共识质量，避免完全切断共识分支导致训练抖动；温度与尺度决定对中等冲突的敏感程度，中心偏置决定何种差异算作兼容阈值。系数较大时融合偏向共识，较小时偏向兜底，并与兜底权重共同决定最终表示，从而把是否融合的选择权交给数据而非固定权重。

### 共识与兜底双候选的自适应融合与融合状态感知预测

自适应融合先构造两个互补候选。共识候选假设两路支持同一潜在真相，采用专家乘积在每维按精度加权：方差小则精度高话语权大，方差大则自动让步。下式给出共识的协方差 \( \Sigma_{s} \) 与均值 \( \mu_{s} \) ，其中逆协方差为精度，求和后再逆回协方差，均值为精度加权和经协方差归一，维度间因对角假设而解耦，适合兼容时的紧致合并。

\[\begin{aligned} \displaystyle\Sigma_{s} \displaystyle=\left(\Sigma_{a}^{-1}+\Sigma_{v}^{-1}\right)^{-1}, \\ \displaystyle\mu_{s} \displaystyle=\Sigma_{s}\left(\Sigma_{a}^{-1}\mu_{a}+\Sigma_{v}^{-1}\mu_{v}\right). \end{aligned}\]

该共识的物理直觉是可靠者主导：两路都集中且一致时合并方差更小，均值落在两者之间；若两路集中却冲突，合并均值可能落在双方都不支持的中间地带，此时需要兜底。极端时一路方差极大则共识退化为另一路，一路方差趋零则几乎复制该路，下游梯度会同时调整两路均值与方差。兜底候选放弃强制一致，改为样本级柔性加权，下式先以离散分数 \(u_{m}\) 与集中分数 \(p_{m}\) 构造对数几率，再经温度缩放的归一化得到两路权重 \( \gamma_{a} \) 与 \( \gamma_{v} \) 。

\[\begin{aligned} \displaystyle\mu_{r} \displaystyle=\gamma_{a}\mu_{a}+\gamma_{v}\mu_{v}, \\ \displaystyle u_{m} \displaystyle=\log\!\left(1+\frac{1}{d_{z}}\sum_{j}v_{m,j}\right), \\ \displaystyle p_{m} \displaystyle=\log\!\left(1+\frac{1}{d_{z}}\sum_{j}v_{m,j}^{-1}\right), \\ \displaystyle[\gamma_{a},\gamma_{v}] \displaystyle=\operatorname{softmax}\left([p_{a}-\rho u_{a},\ p_{v}-\rho u_{v}]/\tau_{f}\right). \end{aligned}\]

兜底权重的直觉是又集中又低离散者胜出：集中分数奖励逆方差大的通道，离散分数惩罚方差大的通道，系数 \( \rho \) 平衡两者，温度 \( \tau_{f} \) 控制软硬程度；权重恒为正且和为 1 ，故兜底为凸组合而非硬切换。极端高温时趋向平均，极低温时趋向胜者通吃，但仍保留另一路残余。两候选就绪后按下式以验证系数 \(c_{av}\) 柔性混合，验证系数大则倚重共识，否则滑向兜底，下界保证共识残余以稳定优化。

\[\mu_{f}=c_{av}\mu_{s}+(1-c_{av})\mu_{r}.\]

最终混合同样是凸组合：兼容时接近共识，冲突时靠近兜底；若两候选重合则系数变化不改变结果，但状态描述子仍能告知预测器来源。预测器拼接融合向量、候选状态、跨模态一致描述与路由信息后输出标签。训练采用交叉熵加两项辅助：单模态监督让兜底专家各自可判，样本一致性以重参数采样与对称散度稳定扰动下的预测；推理只用确定性均值，采样仅在训练时计算一致性，不引入随机性，优化器为 AdamW 并以验证平均值选点。

### 在 D-Vlog 与 LMVD 上的主结果与单模态退化稳健性

评测采用 D-Vlog 与 LMVD 的固定划分与预提取特征，音频侧分别为 OpenSMILE 描述子与 VGGish 嵌入，视觉侧均为 68 点关键点，统一为 256 步并以掩码屏蔽填充。全程未安排人工听测，仅以准确率等客观分类指标衡量。对比覆盖传统时序、注意力融合、状态空间与 4 种同编码器自适应融合，对任务适配的复现保留原结构但统一输入与划分，本地结果均为三次运行的均值与标准差并以验证平均值选点。下表精简展示两数据集的准确率、 F1 与平均值，完整对比的精确率与召回率细节见原文完整 Table 1（本精简表未列出）。

| Method | D-Vlog Acc↑ | D-Vlog F1↑ | D-Vlog Avg↑ | LMVD Acc↑ | LMVD F1↑ | LMVD Avg↑ |
| --- | --- | --- | --- | --- | --- | --- |
| KNN‡ EMBC’17 | 60.38 ± 1.42 | 71.47 ± 1.26 | 69.72 | 56.83 ± 1.64 | 53.92 ± 2.97 | 54.77 |
| Bi-LSTM‡ AVEC’19 | 64.47 ± 2.60 | 71.10 ± 0.36 | 69.65 | 66.85 ± 1.92 | 67.83 ± 0.70 | 67.71 |
| TBN‡ ICCV’19 | 63.21 ± 0.47 | 67.16 ± 2.61 | 66.42 | 67.94 ± 1.76 | 68.56 ± 1.35 | 68.47 |
| STST‡ DCN’24 | 61.79 ± 0.94 | 69.77 ± 4.77 | 68.44 | 67.76 ± 1.09 | 66.23 ± 3.03 | 66.80 |
| TFN‡ EMNLP’17 | 67.14 ± 1.09 | 71.23 ± 1.43 | 70.23 | 63.93 ± 1.89 | 63.34 ± 1.59 | 63.50 |
| DepTrans‡ AAAI’22 | 62.89 ± 4.23 | 72.54 ± 1.09 | 71.17 | 61.93 ± 3.01 | 65.08 ± 3.52 | 64.88 |
| TAMFN‡ TNSRE’23 | 67.45 ± 2.45 | 74.75 ± 1.25 | 73.30 | 70.49 ± 0.55 | 69.84 ± 1.30 | 70.09 |
| DepMamba‡ ICASSP’25 | 68.87 ± 1.89 | 76.44 ± 1.02 | 75.12 | 72.13 ± 1.09 | 73.20 ± 1.01 | 73.02 |
| DEP-Former∗ TCSVT’25 | 68.24 ± 3.14 | 76.75 ± 1.75 | 75.51 | 71.77 ± 2.21 | 72.06 ± 2.18 | 72.02 |
| DepFormer∗ MM’25 | 67.14 ± 1.96 | 74.93 ± 2.75 | 73.59 | 69.22 ± 3.11 | 68.45 ± 2.55 | 68.67 |
| CAF-Mamba∗ ICASSP’26 | 65.72 ± 0.98 | 73.00 ± 1.38 | 71.47 | 71.95 ± 2.07 | 72.94 ± 2.60 | 72.78 |
| Unc.-Aware† CVPR’24 | 68.87 ± 1.42 | 75.34 ± 1.09 | 74.06 | 70.13 ± 2.46 | 71.25 ± 1.92 | 71.04 |
| TMC-style† TPAMI’23 | 66.98 ± 1.25 | 72.12 ± 1.73 | 70.87 | 71.95 ± 0.63 | 72.86 ± 0.78 | 72.74 |
| Gated MoE† NeurIPS’24 | 68.40 ± 0.47 | 75.30 ± 2.08 | 74.02 | 69.76 ± 0.83 | 69.89 ± 1.68 | 69.90 |
| ModDrop† MICCAI’25 | 68.55 ± 1.44 | 74.92 ± 2.41 | 73.77 | 71.95 ± 1.14 | 73.06 ± 1.36 | 72.87 |
| VeriFuse (Ours) | 71.54 ± 1.91 | 78.02 ± 0.66 | 76.85 | 74.32 ± 2.50 | 74.35 ± 1.78 | 74.37 |

从所展示的六列看，VeriFuse 在两数据集的准确率、 F1 与平均值上均为最高：D-Vlog 为 71.54 ± 1.91 、 78.02±0.66 与 76.85 ，LMVD 为 74.32 ± 2.50 、 74.35±1.78 与 74.37 ，均超过同表中最强的已有结构与同编码器自适应融合。原文完整 Table 1（本精简表未列出）显示其 D-Vlog 精确率为 70.84 弱于 TFN 的 72.38 ，LMVD 召回率为 74.73 弱于 DepMamba 的 76.56 ，但其 F1 与平均值仍领先，表明在精确率与召回率之间取得更均衡的结果，而非单项极端，三次运行的标准差也保持在可比范围。

为检验对不可靠证据的稳健性，原文固定模型不重训，仅保留单模态连续窗口并逐步提高移除比例，以宏平均 F1 衡量两类均衡表现，区别于主表的正类 F1 。下图按数据集与退化模态分为 4 个面板，横轴为移除帧比例，纵轴为宏平均 F1 ，多条曲线对比 VeriFuse 与同编码器融合及状态空间结构，阅读时可先看横轴方向再比较各曲线随退化加深的下滑斜率。

[![原论文 Figure 3：Macro-F1 under progressive single-modality degradation.](https://arxiv.org/html/2612.01813v1/controlled_frame_drop_macro_f1_publication.svg)](https://arxiv.org/html/2612.01813v1/controlled_frame_drop_macro_f1_publication.svg)

*论文图 3：单模态渐进退化下的宏平均 F1 曲线：四面板对比不同方法的下滑斜率（原论文 Figure 3）。*

图中曲线显示 VeriFuse 在 4 个面板中下滑最缓：在其余 3 组中即使移除 80% 帧，宏平均 F1 波动仍在 2 分以内，仅 LMVD 视觉退化下最多下降约 7.4 分，而 DepMamba 与 CAF-Mamba 在同等退化下分别下降 3 分至 23 分与 10 分至 28 分。这种稳定对应设计预期：兼容性减弱时共识权重下降，融合滑向可靠兜底，从而在单侧证据大面积缺失时仍保留另一侧的判别信息，分析协议固定随机种子以保证各方法看到相同的保留窗口。

### 编码器验证融合与训练目标三组消融的归因

消融固定划分与选点规则，仅替换目标模块以归因增益，指标聚焦准确率与 F1 的均值与标准差。下表展示时序编码器三部件的组合：首行越过时序块仅用掩码均值池化，其余行分别缺失多尺度卷积、掩蔽自注意力或注意力统计池化，末行为完整编码器，阅读时可逐行对比缺失一项时的下降幅度，重点观察局部建模与统计池化的贡献。

| MSC | MSA | ASP | D-Vlog Acc↑ | D-Vlog F1↑ | LMVD Acc↑ | LMVD F1↑ |
| --- | --- | --- | --- | --- | --- | --- |
| × | × | × | 67.14 ± 2.2 | 75.10 ± 0.4 | 66.30 ± 0.8 | 62.46 ± 1.1 |
| × | ✓ | ✓ | 68.40 ± 1.7 | 75.46 ± 1.1 | 70.49 ± 1.5 | 70.45 ± 0.5 |
| ✓ | × | ✓ | 69.97 ± 0.7 | 77.55 ± 0.7 | 70.31 ± 2.1 | 71.15 ± 1.6 |
| ✓ | ✓ | × | 66.67 ± 1.4 | 74.54 ± 2.0 | 70.67 ± 1.8 | 70.56 ± 2.0 |
| ✓ | ✓ | ✓ | 71.54 ± 1.9 | 78.02 ± 0.7 | 74.32 ± 2.5 | 74.35 ± 1.8 |

完整编码器在两数据集上准确率与 F1 均为最高，替换为均值池化在 LMVD 上准确率下降 8.02 个百分点、F1 下降 11.89 个百分点，缺失任一部件在 D-Vlog 上 F1 下降 0.47 至 3.48 个百分点，在 LMVD 上下降 3.20 至 3.90 个百分点，表明局部、长程与统计池化互补。下表进一步拆解验证融合四件套：首行为无高斯与验证的直接融合，其余行逐项缺失兼容验证、自适应融合或状态感知预测，末行为完整 VeriFuse ，阅读时可关注验证系数固定为 0.5 与移除融合时的变化。

| GE | CMCV | AF | FSAP | D-Vlog Acc↑ | D-Vlog F1↑ | LMVD Acc↑ | LMVD F1↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| × | × | × | × | 67.77 ± 3.1 | 76.75 ± 1.8 | 71.95 ± 2.7 | 73.30 ± 1.2 |
| ✓ | × | × | × | 66.67 ± 2.6 | 75.67 ± 0.9 | 70.86 ± 1.4 | 71.73 ± 1.4 |
| ✓ | × | ✓ | ✓ | 66.51 ± 2.5 | 75.47 ± 2.9 | 72.50 ± 1.1 | 71.85 ± 1.8 |
| ✓ | ✓ | × | ✓ | 66.51 ± 1.4 | 75.57 ± 2.4 | 73.04 ± 3.0 | 72.20 ± 3.7 |
| ✓ | ✓ | ✓ | × | 67.61 ± 1.8 | 76.09 ± 1.5 | 70.67 ± 2.8 | 70.72 ± 1.6 |
| ✓ | ✓ | ✓ | ✓ | 71.54 ± 1.9 | 78.02 ± 0.7 | 74.32 ± 2.5 | 74.35 ± 1.8 |

完整机制在两数据集上仍为最高，缺失兼容验证即将系数固定为 0.5 时 D-Vlog 准确率下降 5.03 个百分点，LMVD 下降 1.82 个百分点，移除自适应融合带来 1.28 至 5.03 个百分点的准确率损失，移除状态感知预测带来 3.65 至 3.93 个百分点的准确率损失，仅保留高斯估计而不配验证与融合则弱于完整流程。下表考察训练目标两项辅助：单模态监督与样本一致性，分别缺失一项或同时缺失，末行为完整目标，阅读时可对比兜底专家是否保持独立判别力。

| ℒuni | ℒsc | D-Vlog Acc↑ | D-Vlog F1↑ | LMVD Acc↑ | LMVD F1↑ |
| --- | --- | --- | --- | --- | --- |
| × | ✓ | 67.14 ± 2.6 | 76.65 ± 1.7 | 71.58 ± 0.6 | 70.14 ± 1.9 |
| ✓ | × | 69.03 ± 3.4 | 77.41 ± 0.7 | 72.31 ± 0.8 | 72.21 ± 2.0 |
| × | × | 67.61 ± 2.9 | 77.02 ± 1.8 | 69.76 ± 0.8 | 68.88 ± 1.0 |
| ✓ | ✓ | 71.54 ± 1.9 | 78.02 ± 0.7 | 74.32 ± 2.5 | 74.35 ± 1.8 |

完整目标在两数据集上 F1 最高，缺失单模态监督在 D-Vlog 与 LMVD 上 F1 分别下降 1.37 个百分点与 4.21 个百分点，缺失样本一致性分别下降 0.61 个百分点与 2.14 个百分点，同时缺失则进一步退化，表明前者保留兜底专家的判别力，后者稳定采样下的预测。下图按 D-Vlog 与 LMVD 分左右两组柱状对比全量测试与高冲突子集的路由频率与预测间隔，绿色为共享，橙色为兜底，阅读时可先看两色占比变化，再看右侧纵轴的平均间隔标值。

[![原论文 Figure 5：Conflict-conditioned routing on (a) D-Vlog and (b) LMVD.](https://arxiv.org/html/2612.01813v1/figure_routing_frequency_1x2.svg)](https://arxiv.org/html/2612.01813v1/figure_routing_frequency_1x2.svg)

*论文图 5：冲突子集与全量测试的路由频率与预测间隔对比：高冲突更倾向兜底（原论文 Figure 5）。*

图中柱状显示高冲突子集的平均预测间隔从 0.238 升至 0.429 与从 0.293 升至 0.505 ，兜底主导比例分别增加 19.9 个百分点与 30.5 个百分点，全量与子集的绿色与橙色堆叠高度差清晰可辨。该诊断完全基于 VeriFuse 自身单模态头的分歧划分前 20% 样本，仅说明冲突越大越倾向兜底，不用于跨方法比较，也未作参与者层面的假设检验，样本级连续分析进一步显示兜底质量跟踪冲突而方向跟踪相对离散。

### 假设边界复现前提与轻量代价下的选型建议

结论成立依赖若干前提：任务为二分类而非程度回归，输入为预提取的声学描述子与面部关键点而非原始波形与像素，上游检测误差已折叠进特征，固定划分与验证平均值选点决定了最优点的选择，路由诊断的子集划分与阈值仅用于机制自检。附录的代数性质保证验证系数单调有界与凸组合无硬切换，但未验证跨语种、跨平台与临床人群的泛化，高风险部署仍需临床验证与伦理审查，不可直接用于诊断。

代价方面以下表对比完整下游模型的参数量与计算量，计数边界为从预提取特征到最终对数几率的全部可训练部分，上游特征提取不在其中，批量为 1 且有效步数为 256 ，数值越小越好。阅读时可先对比同数据集内各方法的数量级差异，再看 VeriFuse 的编码器占比与验证路由的额外开销。

| Dataset | Method | Trainable params (M) | FLOPs (G) |
| --- | --- | --- | --- |
| D-Vlog | VeriFuse (ours) | 0.527 | 0.202 |
| D-Vlog | DEP-Former | 8.431 | 3.187 |
| D-Vlog | CAF-Mamba | 4.021 | 2.130† |
| D-Vlog | DepMamba | 7.714 | 3.560† |
| LMVD | VeriFuse (ours) | 0.247 | 0.107 |
| LMVD | DEP-Former | 8.444 | 3.194 |
| LMVD | CAF-Mamba | 4.096 | 2.190† |
| LMVD | DepMamba | 7.831 | 3.680† |

表中 VeriFuse 在 D-Vlog 为 0.527 M 参数与 0.202 G 计算量，在 LMVD 为 0.247 M 参数与 0.107 G 计算量，均为同表最小。原文报告 CAF-Mamba 参数约为 VeriFuse 的 7.6 倍与 16.6 倍，计算量约为 10.5 倍与 20.5 倍，轻量源于在紧凑摘要上验证与路由而非堆叠重型跨模态序列栈。复现需固定划分、掩码传播、验证选点与三次运行统计，原文未提供代码与权重下载，本次核查亦未发现可确认的公开资源，工程选型可在资源受限或单侧易损时优先考虑该路线，冲突频繁时关注兜底权重的可解释性。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：输入为预提取特征而非原始波形，音频侧为 OpenSMILE 低层描述子或 VGGish 嵌入，视觉侧为 68 点二维面部关键点，统一处理为 256 步序列并用二值掩码区分有效与填充位置，原文未披露采样率与帧移码率，推理批量为 1 且有效步数为 256
- **训练与评测数据**：D-Vlog 包含 961 个视频约 160 小时，划分为 647 个训练与 102 个验证及 212 个测试，LMVD 包含 1,823 个视频约 214 小时来自 1,475 名参与者，划分为 1,458 个训练与 182 个验证及 183 个测试，均采用固定划分与预提取特征
- **算力与训练耗时**：单个 NVIDIA GeForce RTX 4090 D GPU 含 24 GB 显存，配合 64 个物理 CPU 核心与 1 TiB 内存，运行 Ubuntu 22.04 ，使用 Python 3.11 与 PyTorch 2.6.0 及 CUDA 12.4 ，以 AdamW 训练至多 40 轮并用验证平均值选点
- **核心超参数与配置**：隐维度与潜在维度在 D-Vlog 为 96 在 LMVD 为 64 ，单时序块多尺度卷积核为 3 与 5 及 9 ，注意力头数为 4 ，丢弃率为 0.20 与 0.30 ，学习率为 1×10−3 与 7×10−4 ，融合温度为 0.70 与 0.90 ，验证下界为 0.25 ，单模态权重为 0.30
- **推理速度与部署开销**：下游模型在批量为 1 且 256 步有效输入下，D-Vlog 为 0.527 M 参数与 0.202 G 计算量，LMVD 为 0.247 M 参数与 0.107 G 计算量，编码器分支占主导，验证与路由开销占比极低，原文未披露延迟与吞吐
- **开源产物与协议状态**：原文未提供代码仓库与权重下载及数据链接与演示页面，本次核查未发现可确认的作者公开资源，不可声称已开源或可直接运行
- **附录与补充材料要点**：附录给出数据集划分与预处理及基线配置与超参数表与评价定义，阐明路由代数性质与退化及路由分析协议，说明复杂度计数边界与单因素敏感性结果，并声明高风险部署需临床验证与伦理审查

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.01813v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在D-Vlog与LMVD两套公开划分上Acc、F1与Avg一致超越所列强基线与同编码器对照，并报告三运行均值标准差。

- 核心优势：以高斯证据对方差归一化马氏分歧做单调有界兼容验证，并在共识与回退间软路由，给出可核对代数性质。

- 主要短板：全文未提及代码与权重链接且无可验证官方资源URL，复现仍需完全自实现。

- 主要短板：下游参数量与FLOPs仅为算子级估算，未报告实测时延、吞吐与显存占用且为全序列离线推理。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
