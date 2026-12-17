---
title: "Align What Matters: Selective Source-Oriented Audio-Visual Alignment for Sound Source Localization"
date: 2026-12-16
draft: false
tags: [声源定位, 多模态学习, 对比学习, 音视频]
categories: [论文速递]
description: "真实混杂动摇全局对齐，视觉引导提炼场景候选并以退火对齐逐步聚焦声源，强噪声下保持稳定但多声源与计算开销仍存代价。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.24416"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "混杂声中聚焦声源，选择性对齐如何稳定定位"
paper_digest_original_title: "Align What Matters: Selective Source-Oriented Audio-Visual Alignment for Sound Source Localization"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.24416v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.24416v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.24416v1.pdf"
paper_digest_version_manifest_sha256: "cf5fcf0e14ca0eafc39be888cb0d7431425f2a2bc5834380529d8c7e689e8815"
paper_digest_primary_task: "声源定位"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.localization","label":"声源定位"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.contrastive","label":"对比学习"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "真实混杂动摇全局对齐，视觉引导提炼场景候选并以退火对齐逐步聚焦声源，强噪声下保持稳定但多声源与计算开销仍存代价。"
paper_digest_reader_sections: [{"heading":"混杂声场为何动摇全局表征对齐","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三件套基线与两阶段选择性对齐总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"视觉引导提炼与退火对齐如何分工","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"噪声与干扰下定位精度如何保持稳定","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"输入构造与温度退火分别隔离了何种因素","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"多声源与部署前提何在，复现需要哪些条件","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Department of Artificial Intelligence, Kyung Hee University, Yongin-si 17104, Republic of Korea"],"name":"Wongyu Lee"},{"affiliations":["Department of Artificial Intelligence, Kyung Hee University, Yongin-si 17104, Republic of Korea"],"name":"YoungBin Kim"},{"affiliations":["Department of Software Convergence, Kyung Hee University, Yongin-si 17104, Republic of Korea"],"name":"KunHo Heo"},{"affiliations":["Department of Software Convergence, Kyung Hee University, Yongin-si 17104, Republic of Korea"],"name":"MyeongAh Cho"}]
paper_digest_abstract_sha256: "2581fa0d51489a9c6c38a5128846bff23f709521a7b45c8153daee38674c7f42"
paper_digest_sidecars: {"citation.bib":{"sha256":"27796a893cc59830eb72f00677497950b1e03b516b1ca4d127223a89b243affa","url":"/audio-research-portal/client/papers/2026-12-16/2612-24416/citation.bib"},"citation.json":{"sha256":"0e1d74e4f80ff85e5630f5264d61fda7ffe794544410722451f76ea4685b0b29","url":"/audio-research-portal/client/papers/2026-12-16/2612-24416/citation.json"},"citation.ris":{"sha256":"5d8a71c0b32667f3292bc37178fcf8e26b24eba10656dee2bdced27144b4e765","url":"/audio-research-portal/client/papers/2026-12-16/2612-24416/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"35e26af12e2c0bd24bdcce0e0c5a97e8b67b68b982594732a02eb453e6a70587","url":"/audio-research-portal/client/papers/2026-12-16/2612-24416/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "4150bb42db583314da4179a8fedf87dfc88f3fc5a598abb4a0c0af4d39a4c170"
paper_digest_api_reader_plan_sha256: "116d507ee465d369454ac0c18334cb3271d791c790bea57efc5e98f70b77457b"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "653e59685e7a2ac0abcb71f1dcbc8e7c770e4b19dc00388e0512bfd3bd624c11"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "9c4419bc1eda68c3dbda46a9a136cce258a7594fa3df0db2594fcc6f0cb05d45"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "8f216c45a59dbe15f1eb2964ec42b786a705e23ecbf6dc47a113227893cec69e"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "3853f1c4d8f16dce2dc2bb0dd8196eeb9beca6ada3ad540e1174c91e0fdb0c35"
paper_digest_api_reader_resource_count: 2
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 混杂声中聚焦声源，选择性对齐如何稳定定位

> 英文题目：*[Align What Matters: Selective Source-Oriented Audio-Visual Alignment for Sound Source Localization](https://arxiv.org/abs/2612.24416v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[声源定位](/audio-research-portal/papers/?concept=task.localization)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.2/10 | 技术严谨 7.0/10 | 实验充分 7.8/10 | 清晰度 6.8/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.8/10 | 工程/实践 6.0/10
>
> DOI：`10.1109/TMM.2026.3751969`


## 👥 作者与机构

- Wongyu Lee：Department of Artificial Intelligence, Kyung Hee University, Yongin-si 17104, Republic of Korea
- YoungBin Kim：Department of Artificial Intelligence, Kyung Hee University, Yongin-si 17104, Republic of Korea
- KunHo Heo：Department of Software Convergence, Kyung Hee University, Yongin-si 17104, Republic of Korea
- MyeongAh Cho：Department of Software Convergence, Kyung Hee University, Yongin-si 17104, Republic of Korea

## 📌 核心摘要

**问题与瓶颈：** 声源定位的输入为一幅图像与一段同期音频，输出为图像中发声区域的空间位置，困难在于真实音频常混有背景噪声、混响与画面外无关声。 主流路线将整段音频压缩为单一全局表示，再与局部视觉特征做对比对齐，隐含假设全部音频成分均有视觉对应。 该假设在异构声学条件下失效，无关成分同样参与对齐并污染相似度分布，导致背景共激活或漏检。 论文以能量占比诊断显示基线全局表示中与真值声源对齐的分量占比较低，且占比越高的变体在 cIoU 与 AUC 上越好，说明混合表示是性能瓶颈。

**核心思路与方法架构：** 本文保留音频驱动嵌入加冻结分割 grounding 的基线框架，增量为先提炼再渐进对齐。 10 秒、16 kHz 音频经 BEATs 得到音频特征，中心帧经尺寸调整为 352×352 的图像经冻结 CLIP ViT-B/16 得到视觉隐状态，分别得到音频词元 ta 与图像词元 tv。 视觉引导的选择性感知 VGSP 以图像词元为参考方向对音频词元做场景一致分解与相似度加权，只放大场景对应分量而不混入视觉特征本身，再经多层感知机与 CLIP 文本编码器得到提炼后的全局音频嵌入 A。 冻结的 CLIPSeg grounding 器以 A 为提示，结合第 3、7、9 层视觉特征预测掩膜 MG，并派生图像级与特征级视觉表示。 由粗到细的语义对齐 CFSA 在词元、图像与特征三层以层内共享的可学习温度同时控制对称 InfoNCE 与均方误差，训练目标为 Ltotal = LCFSAI + LCFSAF + Ltok + LReg，推理时用预测掩膜输出定位。

**关键实验与核心代价：** 在同一 VGGSound-144K 训练下，本文 VGG-SS cIoU ↑ 为 57.99，高于基线的 49.46，AUC ↑ 为 51.20，高于基线的 46.32。 消融中加入 VGSP 后 cIoU 为 55.43，完整模型进一步为 57.99。 AVSBench 单源 mIoU ↑ 为 65.08，高于 ACL-SSL 的 59.76。 Extended VGG-SS AP ↑ 为 47.77，高于 ACL-SSL 的 40.79，Extended Flickr AP ↑ 为 84.45，高于基线的 76.07。 强噪声信噪比 -5 dB 时本文 cIoU 为 57.91，远高于基线的 27.25。 RTX 3090 同输入下推理 FLOPs 从 194.07 变为 280.58 GFLOPs /样本，时延从 37.66 变为 47.65 ms /样本，增量主要来自 VGSP，CFSA 仅训练时生效。 本任务为空间定位，不涉及主观听感生成，无需区分 MOS 与代理指标。

**适用边界与深读导览：** 结论成立前提是单声源为主、10 秒单通道输入、冻结 CLIP 与 CLIPSeg 不更新，并在 VGGSound 子集训练与框标注评测下得到验证。 多声源场景下增益会被分摊到多个发声体，AVSBench 多源 mIoU 为 38.89，低于 ACL-SSL 的 41.08 与 SouPLe 的 38.96，未能超越，Extended Flickr max-F1 为 80.40，低于 SouPLe 的 83.11。 重度重叠干扰下仍有退化，SIR 为 -5 dB 时本文 cIoU 与 AUC 分别下降 7.11 和 5.86，静默目标、声源在画面外与语义完全失配等需抑制定位的情形仍依赖阈值判断，未覆盖流式低延迟与端侧部署验证。 深读可对照语义失配时本文抑制激活而基线扩散激活的差异，重点核查场景一致加权是否真正压住无关声，以及可学习温度下降是否持续将梯度集中于难负样本以实现由场景到声源的收窄。

## 🔗 开源与复现资源

- 论文所列链接：<https://visualsciencelab-khu.github.io/AWM> — 链接不可用（HTTP 404）

- 论文所列链接：<https://ieeexplore.ieee.org/document/11783166> — 链接可访问（HTTP 202）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 混杂声场为何动摇全局表征对齐

给定一对图像与音频，声源定位的目标是估计发声区域在图像中的位置。主流做法把整段音频压缩为单一全局表征，再与局部视觉特征做对比学习对齐。这种设定隐含整段音频均可概括为单一语义并直接对应画面中声源，在开放场景中并不成立。真实环境中音频常混有背景噪声、混响与场景无关的环境声，这些成分在画面中并无可见对应，却被同等送入对齐信号。训练时这种混杂会扭曲梯度方向，测试时无关成分稍强即诱发背景共定位或完全漏检。

为直观呈现上述脆弱性，下方对比展示了四组混杂场景的标注与响应。左侧为标注框真值，中间与右侧分别为两种既有方法的热力响应。同一场景同时标注目标声源与干扰声，红色表示目标，蓝色表示干扰。四组示例覆盖笼中鸟鸣与回声噪声、人物与掌声、飞机与人声、海狮与风声，干扰普遍存在且强度不一。热力颜色越暖表示响应越强，可对照观察响应的扩散与漏检。该对比只用于说明失效模式，不涉及新方法的响应。

![原论文 Figure 1：Failure cases of prior SSL methods under heterogeneous acoustic conditions.](/audio-research-portal/images/papers/2612.24416/figure-1-afca252a9a6c1e59.png)

*论文图 1：混杂声场下既有方法的定位失效示例，红色为目标声源，蓝色为干扰声（原论文 Figure 1）。*

热力图中既有方法常把高响应铺向背景或无关物体。笼养金丝雀示例中干扰回声诱发覆盖鸟笼的大面积暖色，飞机示例中微小目标几乎被淹没而背景出现条带状激活。人物与掌声示例中响应同时缠住说话人与观众区，海狮与风声示例中岩石区出现偏置。上述现象说明无关分量已实质参与对齐并带偏定位，而非仅是边界模糊。红色文字标注目标声源在何处发声，蓝色文字标注干扰声在何时混入但与画面无关，体现谁在何时发声的区分。

为量化这种混杂，原文把全局音频嵌入向真值声源区视觉表征做正交投影，分解为声源对齐分量与残余分量，并用能量占比刻画前者贡献。基线收敛后该占比仍偏低，表明大量能量未与真值区域对齐。比较不同变体时占比越高定位精度越高，该诊断只刻画相关性而不把趋势归因于特定模块。由此引出只让声源相关分量参与对齐的设计原则，即先形成场景一致候选再逐步聚焦真值声源。

### 三件套基线与两阶段选择性对齐总览

基线包含三个部分。音频驱动嵌入器把音频经分词器与注意力池化压缩为 512 维全局向量，再与占位文本拼接送入文本编码器得到全局音频嵌入。视觉侧用冻结的图像编码器多层隐状态与该嵌入经掩码预测器得到声源掩码，进而在图像级与特征级做双路对比学习。图像级用掩码加权原图再编码得全局视觉表征，特征级用掩码加权空间特征做池化，两路分别计算余弦相似矩阵并用对称对比损失优化，另有正则约束掩码面积。推理时以固定仿射与激活函数输出最终掩码。

为理解增量所在，可先看新旧框架对照示意。左侧旧框架把弱声源与强噪声不加区分地混入同一嵌入并直接对齐，右侧新框架先经视觉引导提炼再做渐进对齐。图中以狗与花示例说明视觉目标，以狗吠与火车噪声示例说明音频混杂，粉绿配色区分视觉与音频，柱状高度示意成分贡献变化，箭头标出信息流向。虚框强调保留场景一致候选与鼓励声源相关对齐两处关键差异。

![原论文 Figure 2：Comparison between previous SSL frameworks and the proposed approach.](/audio-research-portal/images/papers/2612.24416/figure-2-a6c82c7c6d318d2a.png)

*论文图 2：新旧框架对照，旧框架直接对齐全局嵌入，新框架先提炼场景一致候选再渐进对齐（原论文 Figure 2）。*

对照显示旧框架对强噪声缺乏过滤，弱声源易被淹没。视觉与音频嵌入直接双向对齐导致无关分量持续提供梯度，定位结果易受干扰强度左右。新框架在音频嵌入器后插入选择性感知模块，保留场景一致候选并抑制其余，再以可学习温度联合优化对比与均方误差。训练早期温度较高时相似度分布平滑，梯度分散于多个候选以形成场景级结构，后期温度降低后分布变尖，梯度集中于难负例与正例对齐，把焦点从场景级逐步推向声源级。

以 1 秒音频为例，16 kHz 采样对应 16,000 个采样点，原文以 10 秒片段为输入，中心帧尺寸为 352×352。音频经分词器得到长度为 \(T_a\)、维度为 \(D_a\) 的特征序列，具体数值未披露，经注意力池化得 512 维向量。视觉侧最后隐状态经投影得 768 维图像令牌，音频侧同样投影得 768 维音频令牌，两者在共享空间比较后重加权，再经多层感知与文本编码器回到 512 维全局嵌入。视觉侧从 12 层编码器中取第 3、7、9 层隐状态参与掩码预测，掩码再分出图像级与特征级两条视觉表征汇入对齐，未披露维度如实保留未知。

### 视觉引导提炼与退火对齐如何分工

新方法保留基线三件套的总体走向，增量集中于嵌入器后的提炼与对齐目标的重写。视觉引导的选择性感知负责把全局音频表征收窄为场景一致候选，由粗到细的语义对齐负责在候选内逐步强化真值声源的对应。两者经由令牌级校准与掩码正则衔接，冻结边界与推理路径保持与基线一致，仅在训练目标中引入新的温度控制。

#### 场景候选的投影与重加权

选择性感知先把音频特征 \(F_a\) 经注意力池化映射为音频令牌 \(t_a\)，把图像编码器最后隐状态 \(h_K\) 经多层感知映射为图像令牌 \(t_v\)，两者维度均为 768 维。随后把 \(t_a\) 向 \(t_v\) 方向做投影得到场景对齐分量 \(t_{rel}\)，剩余部分为 \(t_{oth}\)，两者均源自原始音频令牌，视觉令牌仅提供方向而不直接混入表征。余弦相似度 \(S_t\) 衡量两令牌在共享空间的一致性，用于按 \((1+S_t)\) 与 \((1-S_t)\) 分别加权两分量并重构为 \(\hat{t}_a\)，再经多层感知与文本编码器得到全局音频嵌入 \(A\)。

右上与右下两块放大图拆解了上述两步的几何与优化含义，可结合总览理解数据流向。左上为音频与图像双支编码，左下为掩码预测与双级视觉表征，右侧分别为投影重加权与共享温度的双目标。实线箭头表示前向传播，虚线箭头表示损失回传，雪花标记表示冻结模块。该导读帮助定位各符号的变量类型与结果去向，为理解投影与温度分工提供对照。

![原论文 Figure 4：Overview of the proposed framework.](/audio-research-portal/images/papers/2612.24416/figure-4-18fd12781463c842.png)

*论文图 4：总体流程与两处放大，左上双支编码，左下掩码预测，右上投影重加权，右下共享温度优化（原论文 Figure 4）。*

总览显示音频令牌与图像令牌在嵌入空间中形成夹角，投影分量靠近图像方向而残余分量偏离，重加权后重构令牌向场景一致方向偏转。下方对齐块显示对比目标负责推开非匹配对、拉近匹配对，均方误差直接约束正例对的欧氏距离，两者共享同一可学习温度 \(w_{temp}\)。三个层级各用独立温度，分别对应令牌级、图像级与特征级，训练时仅对语义匹配的正例对施加重加权，失配对的相似度非正则抑制激活。

#### 共享温度的由粗到细优化

由粗到细的对齐把音频与视觉嵌入的余弦相似矩阵作为优化对象，温度控制分布尖锐程度。早期温度较高时分布平滑，梯度分散于多个候选以稳定场景级结构，后期温度降低后分布变尖，梯度集中于难负例与正例精修。令牌级校准损失 \(L_{tok}\)、图像级损失 \(L^{CFSA}_I\) 与特征级损失 \(L^{CFSA}_F\) 均采用对比加均方的同一形式，另有掩码面积正则 \(L_{Reg}\) 约束图像级掩码均值靠近先验目标。总目标为四项之和，图像编码器与掩码预测器全程冻结，音频分词器的冻结范围原文未明确说明，梯度主要更新令牌投影、重加权与温度参数。

训练时对称对比同时考虑图像到音频与音频到图像 2 个方向，推理时不再做反向采样，仅以前向得到掩码 \(M_G\) 并经固定仿射与激活函数输出 \(M_{out}\)。视觉融合并非把图像特征直接加入音频，而是以相似度调节音频内部两分量的相对贡献，即使场景含多个潜在发声体也不会把视觉显著性直接写入音频。令牌对齐质量经提炼传导至后级，若令牌相似度方向错误，后级对齐亦受影响，正则则通过稳定掩码间接稳定 2 级视觉目标。

### 噪声与干扰下定位精度如何保持稳定

评测沿用原文的公平设置。模型在 VGGSound 的 144K 子集上训练，该集合共约 200,000 个音视频片段，评测覆盖 VGG-SS 约 5,000 个样本与 Flickr-SoundNet-Test 约 250 个样本，两者均提供边界框标注，另有开放集、分割与扩展失配基准做零样本检验。所有对比模型在同一训练规模与数据划分下比较，指标越大越好记为 ↑，未涉及人工听测，均为定位与分割客观指标。实现上中心帧缩放到 352×352，音频取 10 秒片段并以 16 kHz 采样，训练 14 个轮次，批大小为 8，在 2 张 RTX 3090 上用 Adam 优化，学习率与权重衰减均为 0.0001，各级温度初值均为 0.07。

#### 分组口径与强噪声对照

先看分割基准的分组结构，该精简表区分单声源与多声源两组，每组报告交并比与调和平均的提升方向，为后文噪声与干扰表的量纲做铺垫。单声源与多声源对应不同的定位难度，前者强调单一目标的精确覆盖，后者强调多目标的完整召回，理解该口径有助于解释后文精度与稳定性的不同表现。

| Method mIoU ↑ F-Score ↑ | mIoU ↑ F-Score ↑ |
| --- | --- |
| Single Source | Multi Source |

单声源要求分离直接对应声源的区域，多声源要求同时覆盖多个目标，评价需兼顾精度与召回。原文完整 Table III 还包含多行基线对比，本精简表未列出具体数值行，故此处不据此判定最优，仅说明分组口径。该口径与后文扩展基准的单源与多源划分一致，便于横向比较，后续数值讨论以噪声与重叠声源两张完整数值表为准。

强噪声实验保持视觉输入与标注不变，仅向测试音频叠加噪声，按 SNR 10 dB、SNR 0 dB 与 SNR -5 dB 设三档，与 Clean 条件对照。下表报告每档的定位交并比与曲线下面积，斜杠左侧为交并比，右侧为曲线下面积。该设计隔离了声学干扰的影响，排除了视觉变化的混杂，使退化可完全归因于音频侧，可公平检验过滤能力。

| Method (cIoU / AUC) | Clean | SNR 10 dB | SNR 0 dB | SNR −5 dB |
| --- | --- | --- | --- | --- |
| ACL-SSL [4] | 49.46 / 46.32 | 45.74 / 43.43 | 36.70 / 35.82 | 27.25 / 27.74 |
| Ours | 57.99 / 51.20 | 58.35 / 51.34 | 58.37 / 51.28 | 57.91 / 51.02 |

干净条件下，ACL-SSL [4] 的 cIoU ↑ 为 49.46，Ours 的 cIoU ↑ 为 57.99。SNR 10 dB 时，ACL-SSL [4] 的 cIoU ↑ 为 45.74，Ours 的 cIoU ↑ 为 58.35。SNR 0 dB 时，ACL-SSL [4] 的 cIoU ↑ 为 36.70，Ours 的 cIoU ↑ 为 58.37。SNR -5 dB 时，ACL-SSL [4] 的 cIoU ↑ 为 27.25，Ours 的 cIoU ↑ 为 57.91。该对照固定图像与标注只改变音频信噪比，因此退化完全来自声学干扰。原文报告基线在 SNR -5 dB 下降 22.21，而新方法仅下降 0.08，表明场景一致提炼有效抑制了噪声分量。

曲线下面积方面，干净条件下 ACL-SSL [4] 的 AUC ↑ 为 46.32，Ours 的 AUC ↑ 为 51.20。SNR 10 dB 时，ACL-SSL [4] 的 AUC ↑ 为 43.43，Ours 的 AUC ↑ 为 51.34。SNR 0 dB 时，ACL-SSL [4] 的 AUC ↑ 为 35.82，Ours 的 AUC ↑ 为 51.28。SNR -5 dB 时，ACL-SSL [4] 的 AUC ↑ 为 27.74，Ours 的 AUC ↑ 为 51.02。原文报告基线下降 18.58，而新方法仅下降 0.18，两项指标趋势一致，未出现交并比上升而曲线下面积下降的背离，展示行中 Ours 在各档均为较高一方。

#### 重叠声源下的退化对比

重叠声源实验同样固定视觉与标注，仅叠加干扰声源，按 SIR 10 dB、SIR 0 dB 与 SIR -5 dB 设三档。下表沿用同一记法，左侧为交并比，右侧为曲线下面积，可检验多声源混杂下的聚焦能力。该设计使干扰强度逐档增强，定位难度递增，有助于观察提炼与退火在不同混杂程度下的稳定性。

| Method (cIoU / AUC) | Clean | SIR 10 dB | SIR 0 dB | SIR −5 dB |
| --- | --- | --- | --- | --- |
| ACL-SSL [4] | 49.46 / 46.32 | 42.69 / 40.60 | 29.54 / 29.75 | 20.24 / 22.73 |
| Ours | 57.99 / 51.20 | 57.83 / 50.96 | 55.21 / 48.64 | 50.88 / 45.34 |

SIR 10 dB 时，ACL-SSL [4] 的 cIoU ↑ 为 42.69，Ours 的 cIoU ↑ 为 57.83。SIR 0 dB 时，ACL-SSL [4] 的 cIoU ↑ 为 29.54，Ours 的 cIoU ↑ 为 55.21。SIR -5 dB 时，ACL-SSL [4] 的 cIoU ↑ 为 20.24，Ours 的 cIoU ↑ 为 50.88。原文报告基线下降 29.22，新方法下降 7.11，干扰越强差距越显著，但新方法在最难档仍有可观回落，说明多源混杂未被完全消除。

SIR 10 dB 时，ACL-SSL [4] 的 AUC ↑ 为 40.60，Ours 的 AUC ↑ 为 50.96。SIR 0 dB 时，ACL-SSL [4] 的 AUC ↑ 为 29.75，Ours 的 AUC ↑ 为 48.64。SIR -5 dB 时，ACL-SSL [4] 的 AUC ↑ 为 22.73，Ours 的 AUC ↑ 为 45.34。原文报告基线下降 23.59，新方法下降 5.86，两项指标同向变化，未见例外或并列，展示的两行对比中 Ours 在各档均为较高一方。

需要指出一个未胜出项，原文讨论在 AVSBench 多声源上新方法未超越 SouPLe [5] 与 ACL-SSL [4]，作者归因于 10 秒输入要求迫使 5 秒立体声做拼接，引入非自然时间不连续，而相似度重加权对此更为敏感。该负结果表明单声源与失配抑制上的增益不能直接外推到复杂多源，方差与置信区间原文亦未报告，评估仍限于客观指标。

### 输入构造与温度退火分别隔离了何种因素

消融旨在分离提炼与退火各自的贡献，并检验输入构造与温度初值等混杂因素。原文比较了仅用对比目标、加入均方项、引入可学习温度与两者兼备的组合，也比较了不同对齐层级与固定权重方案。本节聚焦两组可完整展示的证据，一组是输入构造对照，另一组是温度演化轨迹，其余组合只做方向性转述而不复述未展示数值。

#### 输入拼接方式的对照

为检验多声源差距是否仅来自输入拼接，原文用 3 种单通道 10 秒构造做受控诊断，分别为 Interpolation、Repeat 与 Zero-Padding。下表在同一构造下比较基线与新方法，报告交并比与调和平均。该诊断固定输入构造只比较模型，可分离模型增量与输入格式的影响，避免把跨构造的绝对数值差异误读为模型优劣，理解该分离对解释多声源差距至关重要。

| Method | Interpolation mIoU ↑ | Interpolation F-Score ↑ | Repeat mIoU ↑ | Repeat F-Score ↑ | Zero-Padding mIoU ↑ | Zero-Padding F-Score ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| ACL-SSL [4] | 31.08 | 33.22 | 38.96 | 43.39 | 36.30 | 40.15 |
| Ours | 40.27 | 44.81 | 39.12 | 43.73 | 39.12 | 43.51 |

交并比方面，Interpolation 下 ACL-SSL [4] 的 mIoU ↑ 为 31.08，Ours 的 mIoU ↑ 为 40.27。Repeat 下 ACL-SSL [4] 的 mIoU ↑ 为 38.96，Ours 的 mIoU ↑ 为 39.12。Zero-Padding 下 ACL-SSL [4] 的 mIoU ↑ 为 36.30，Ours 的 mIoU ↑ 为 39.12。该对照固定构造只换模型，因此组内差异可归于模型，而跨构造差异则混杂输入长度与连续性，不宜跨列相减。重复构造下差距最小，说明构造方式确实影响绝对数值。

调和平均方面，Interpolation 下 ACL-SSL [4] 的 F-Score ↑ 为 33.22，Ours 的 F-Score ↑ 为 44.81。Repeat 下 ACL-SSL [4] 的 F-Score ↑ 为 43.39，Ours 的 F-Score ↑ 为 43.73。Zero-Padding 下 ACL-SSL [4] 的 F-Score ↑ 为 40.15，Ours 的 F-Score ↑ 为 43.51。趋势与交并比一致，展示行中 Ours 在各列均为较高一方。原文还报告三组结果均优于各自在原始立体声拼接下的表现，表明输入不连续是差距的促成因素之一，但未完全排除复杂多源本身的难度。

#### 可学习温度的演化轨迹

温度控制是退火假设的核心，若可学习温度在训练中总体下降，则支持由粗到细的解释。下图展示三个层级温度随轮次的变化，横轴为轮次，纵轴为温度值，3 条曲线分别对应令牌级、图像级与特征级，可观察初值敏感性与下降速度的差异。该轨迹直接检验训练时间方向的温度动力学，而非反向采样过程，有助于区分退火与固定温度的差异。

![原论文 Figure S1：Fig. S1. Temperature parameter evolution during training.](/audio-research-portal/images/papers/2612.24416/figure-9-0e6b6e66bdee4f00.png)

*论文图 9：三个层级可学习温度随训练轮次的变化曲线，总体呈下降趋势（原论文 Figure S1）。*

该单幅折线图中横轴覆盖 0 至 15 个轮次，纵轴为温度值约 0.059 至 0.072，3 条曲线均从 0.07 附近出发，总体呈下降趋势。绿色特征级曲线首轮冲高后下降最快，最终约 0.059，橙色令牌级与蓝色图像级曲线下降较为平缓，最终稳定在 0.064 附近，未见后期回升。这种分层递减与补充材料中对称对比与均方损失对温度导数的分析一致，表明早期平滑分布利于形成场景级结构，后期变尖分布利于精修难负例与正例对齐。

代价方面，原文报告推理浮点运算量从 194.07 GFLOPs/sample 升至 280.58 GFLOPs/sample，单样本延迟从 37.66 ms/sample 升至 47.65 ms/sample，模型体积从 947.34 MB 升至 1,033.65 MB，每轮训练时长从 66.9 min 升至 74.0 min。增量主要来自提炼模块的前向投影与重加权，可学习温度仅为训练期标量参数，不增加推理负担。上述开销为实测值，精度增益需与其权衡。

### 多声源与部署前提何在，复现需要哪些条件

方法的增益分布并不均匀，单声源与语义失配下的提升最为显著，多声源下增益被分摊。场景一致候选更可能对应单一发声体，提炼后目标线索更集中。而多声源场景中多个一致声源可能同存于同一全局表征，提炼收益分散到多个目标，逐源增益相对变小。原文在扩展基准上强调对静默目标、画外音与失配对的抑制能力，但多声源分割仍存短板，需按场景分别评估而非只看平均。

输入格式约束是多声源短板的一个可验证来源。新方法要求 10 秒音频输入，而 AVSBench 多声源提供 5 秒立体声，需拼接双通道构造所需长度，可能引入非自然时间不连续，相似度重加权对此更为敏感。受控诊断显示 3 种单通道构造下新方法仍优于同条件基线，且均优于原始拼接下的自身表现，但该分析未完全排除模型在复杂多源本身鲁棒性不足的可能，未来工作需进一步解耦输入长度与源间干扰。

部署前提亦未充分验证。所有评测均为离线整图整段推理，未涉及因果流式、前瞻窗口与实时延迟，也未系统覆盖视觉遮挡或强混响走廊等条件。噪声与干扰实验仅扰动音频而保持视觉与标注不变，缺少方差、置信区间与人工听测，均为客观定位指标。温度初值敏感性在 0.06 至 0.08 范围内检验表现稳定，但更宽范围与不同优化器下的行为原文未披露，不宜外推。

复现需准备 VGGSound 的 144K 训练子集与六项评测划分，图像中心帧缩放到 352×352，音频取 10 秒片段并以 16 kHz 采样。训练 14 个轮次，批大小为 8，优化器为 Adam，学习率与权重衰减均为 0.0001，温度初值设为 0.07，图像编码器与掩码预测器保持冻结。原文给出项目页地址，该地址当前不可用，补充材料地址可达，未说明代码是否开源、权重是否提供下载、系统是否可直接运行，三者均不能默认已公开，需自行搭建流程复现。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频输入为 10 秒片段，采样率为 16 kHz，中心帧尺寸为 352×352，音频与图像令牌维度为 768 维，全局嵌入维度为 512 维，温度初值 0.07，未披露分词器帧率与码率，前瞻延迟与 RTF 未披露。
- **训练与评测数据**：训练用 VGGSound 的 144K 子集，评测覆盖 VGG-SS 约 5,000 个样本、Flickr-SoundNet-Test 约 250 个样本及开放集、分割与扩展失配基准，均为边界框或像素级掩码标注，同一训练规模下对比。
- **算力与训练耗时**：在 2 张 RTX 3090 上训练 14 个轮次，批大小为 8，优化器为 Adam，推理与训练均采用离线整图整段方式，未披露因果流式配置。
- **核心超参数与配置**：学习率与权重衰减均为 0.0001，图像编码器与掩码预测器保持冻结，各级可学习温度初值均为 0.07，中心帧尺寸为 352×352，音频输入为 10 秒片段。
- **推理速度与部署开销**：实测推理浮点运算量从 194.07 GFLOPs/sample 升至 280.58 GFLOPs/sample，单样本延迟从 37.66 ms/sample 升至 47.65 ms/sample，模型体积从 947.34 MB 升至 1,033.65 MB，每轮训练时长从 66.9 min 升至 74.0 min，增量主要来自提炼模块。
- **开源产物与协议状态**：原文给出项目页地址，该地址当前不可用，补充材料地址可达，未说明代码是否开源、权重是否提供下载、系统是否可直接运行，三者均不能默认已公开。
- **附录与补充材料要点**：补充材料给出温度导数分析与三条温度曲线、层级放置对照、固定权重对照、相似度为负样本比例统计、计算开销对照及多组定性示例，支持由粗到细的解释。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.24416v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：VGG-SS cIoU 57.99 高于基线 49.46、AUC 51.20 高于 46.32，SNR-5 dB 时 57.91 远高于基线 27.25，抗噪稳健扎实。

- 核心优势：Extended VGG-SS AP 47.77 高于 ACL-SSL 40.79，AVS 单源 mIoU 65.08 高于 59.76，且 VGSP 升至 55.43 完整升至 57.99 的直接消融支撑。

- 主要短板：AVSBench 多源 mIoU 38.89 低于 ACL-SSL 41.08 与 SouPLe 38.96，Extended Flickr max-F1 80.40 低于 SouPLe 83.11，非全面领先须并列胜出与未胜出项。

- 主要短板：144K 子集构成未说明致抽样不可复核，BEATs 与 CLIP 文本编码器冻结范围未说明，软阈值与 cIoU 判定阈值缺失致复现边界留空。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-16 音频研究日报](/audio-research-portal/posts/2026-12-16/)
