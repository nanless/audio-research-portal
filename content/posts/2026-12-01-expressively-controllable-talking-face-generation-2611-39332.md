---
title: "Expressively Controllable Talking Face Generation via Identity-Aware AU Conditioning and Neutral-Reference Debiasing"
date: 2026-12-01
draft: false
tags: [语音驱动人像视频生成, 多模态学习, 扩散模型, 语音]
categories: [论文速递]
description: "针对音频驱动说话人脸表情僵硬与身份表情纠缠问题，IUFace 以连续动作单元结合身份感知调制与中性参考去偏实现逐帧表情控制，在 MEAD 解耦评测中以 F1-AU 为 0.5895 与 E-FID 为 2.0381 领先基线，代价是 81 帧推理需 816.59 秒与 31.44 GB 显存。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2611.39332"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "用动作单元实现表情可控的说话人脸生成：身份感知调制与中性参考去偏"
paper_digest_original_title: "Expressively Controllable Talking Face Generation via Identity-Aware AU Conditioning and Neutral-Reference Debiasing"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2611.39332v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2611.39332v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2611.39332v1.pdf"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"signal","id":"signal.speech","label":"语音"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.7
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对音频驱动说话人脸表情僵硬与身份表情纠缠问题，IUFace 以连续动作单元结合身份感知调制与中性参考去偏实现逐帧表情控制，在 MEAD 解耦评测中以 F1-AU 为 0.5895 与 E-FID 为 2.0381 领先基线，代价是 81 帧推理需 816.59 秒与 31.44 GB 显存。"
paper_digest_reader_sections: [{"heading":"粗类别标签与参考表情纠缠为何让说话人脸失去时间多样性","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"IUFace 如何分开处理发音与表情并用中性帧锚定身份","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"同一组 AU 强度如何长出不同人的笑容曲率","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"训练时为何必须用中性帧作身份锚并分开引导强度","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"中性参考解耦与野外泛化中哪些指标领先哪些并未领先","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"拿掉身份调制或中性锚定后性能与外观如何退化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"单人假设、慢速扩散与复现核对：何时选用 IUFace","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Korea Advanced Institute of Science and Technology (KAIST)"],"name":"Tri Ton"},{"affiliations":["Korea Advanced Institute of Science and Technology (KAIST)"],"name":"Chang D. Yoo"}]
paper_digest_abstract_sha256: "3bccda5708ad728edcfec576b033c30ee11d57d828c36f2d682ea5aca8ec253b"
paper_digest_sidecars: {"citation.bib":{"sha256":"2584db2b22bfe4881b492546ab59821466dad3de2ac2440d2c212cbac90096f4","url":"/audio-research-portal/client/papers/2026-12-01/2611-39332/citation.bib"},"citation.json":{"sha256":"6628b4de0c77c566fab95e5c4eb3fd076efcee9c43f2cf2faa76d7c13fce12fc","url":"/audio-research-portal/client/papers/2026-12-01/2611-39332/citation.json"},"citation.ris":{"sha256":"c92ffd88bfd424898b76724d56349dcd9d3b6ff9165a9e7a305b7f493c4737dc","url":"/audio-research-portal/client/papers/2026-12-01/2611-39332/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"063149b192750d71248012f8eb1ab3775c9e82d7860678585653b45cfa063ca5","url":"/audio-research-portal/client/papers/2026-12-01/2611-39332/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "a72c56e5337b32a0efbedf647cf16e4b5381eb4cc8ef1fbfdc1e0977d178f7bb"
paper_digest_api_reader_plan_sha256: "656aa9d57d25c1363c0880f5a25a8ba0e09d3e4f0a6a21b5e39a3b4774f934b0"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a6197b8ee16ecfba000af15712381f6609cb700e9acaf889b43ed6506c9490d"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 4
paper_digest_api_reader_structured_artifacts_sha256: "ec53d2635e51ef7a94dfcd916ef91680a0e62fad2551af81b8eb5842e228c33a"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "390fbb55f420b07edae71465229dbfc195030966607aeddea40faa5732260efa"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "62386d1ea32d4bcbb51a4df1a0ee9191c352164f51b4ec378a6a66a12dde15d2"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 用动作单元实现表情可控的说话人脸生成：身份感知调制与中性参考去偏

> 英文题目：*[Expressively Controllable Talking Face Generation via Identity-Aware AU Conditioning and Neutral-Reference Debiasing](https://arxiv.org/abs/2611.39332v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.7/10** | 创新 7.5/10 | 技术严谨 6.7/10 | 实验充分 7.2/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 6.6/10 | 工程/实践 5.0/10
>
> 发表/录用标记：ICML 2026


## 👥 作者与机构

- Tri Ton：Korea Advanced Institute of Science and Technology (KAIST)
- Chang D. Yoo：Korea Advanced Institute of Science and Technology (KAIST)

## 📌 核心摘要

**问题与瓶颈：** 音频驱动说话脸生成需同时合成音素级口型同步与自然面部情感，输入为人物参考图、语音音频与表情驱动信号，输出为口型准确且表情连续的视频。现有主流路线依赖整段视频共享的粗粒度情绪类别或文本提示，只能给出单一冻结表情或完全缺失情感起伏，DICE-Talk 呈现静态表情偏置，Hallo3 则难以达到自然表情峰值。更深层失效在于身份与表情纠缠，模型过度依赖参考图的表情残留，给定中性参考时生成结果衰减，无法复现目标高强度动态。这种参考姿态栓系与表情泄漏使逐帧精细导演难以实现，构成向可控长视频过渡的根本障碍。

**核心思路与方法架构：** 与最接近的类别情绪基线相比，IUFace 保留 Wan2.1 1.3B 视频扩散变换器主干与 wav2vec 音频分支，实质增量是将控制信号替换为连续 35 维动作单元轨迹，并以身份残差调制与中性参考训练实现解耦。单条样本流为中性参考图锚定身份，语音经 wav2vec 与步数感知声音适配器得到发音嵌入，AU 向量经两层 MLP 得到运动嵌入，参考图经 CLIP 均值池化为 2048 维身份嵌入再经两层 MLP 投影，两者相加为身份感知控制信号。融合信号经零初始化交叉注意力注入视频隐变量，并与图像与声音通路相加得到最终隐变量，文本提示仅描述静态外观以避免干扰，推理采用音频与 AU 双尺度分类器无关引导分别调节表情强度与发音精度，引导强度为 3.0 与 5.0，采样为 50 步。CLIP 与 wav2vec 是否冻结原文未说明，主干为微调，81 帧离线推理带来精细控制但计算开销显著。

**关键实验与核心代价：** 在 MEAD 解耦基准中，以同主体中性参考图搭配另一表情视频的音频与 AU 轨迹为驱动，在 182 个无身份重叠测试视频上比较生成质量与表情对齐。IUFace 的视频分布距离 FVD 为 190.62，低于 Sonic 的 192.60，图像分布距离 FID 为 34.11，低于 Sonic 的 35.02。表情保真指标 E-FID 为 2.0381，低于 Sonic 的 2.2718，AU 还原指标 F1-AU 为 0.5895，高于 DICE-Talk 的 0.5289。重建质量 PSNR 为 24.03，高于 StableAvatar 的 22.52，SSIM 为 0.8690，高于 StableAvatar 的 0.8513。口型同步代理指标 SynC 为 2.9132，低于 StableAvatar 的 2.9808，是解耦基准中唯一未领先的指标。在 HDTF 泛化基准上，FVD 为 147.10，低于 Hallo3 的 153.39，F1-AU 为 0.6500，高于 DICE-Talk 的 0.6420，但 SSIM 为 0.7841，低于 DICE-Talk 的 0.7848，SynC 为 5.1650，低于 DICE-Talk 的 5.3501。消融显示完整配置的 FVD 为 190.62，明显低于单模块变体的 278.14 与 224.73，E-FID 与 F1-AU 同步改善，证实两模块缺一不可。代价方面，在 A100-80GB GPU 上生成 81 帧需 816.59 s 与 31.44 GB 显存，慢于 Sonic 的 118.26 s，且全文未提供人工主观评价，仅以 SyncNet 与 F1-AU 等客观代理评估同步与表情。

**适用边界与深读导览：** 结论在单人正面或近正面、中性参考可得、MEAD 与 HDTF 分布内成立，未覆盖多人同框、极端侧脸与遮挡，也未验证实时部署与移动端可行性。论文提及补充视频但未给出可公开访问的演示页链接，定性图仅能作为结构参考，不构成主观质量证据。欲深究残差融合与双尺度引导公式含义可查阅方法概述和架构，欲核对解耦基准、泛化基准与消融数值可查阅实验结果与细节详述，部署代价与伦理风险可查阅局限与问题及开源详情。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 粗类别标签与参考表情纠缠为何让说话人脸失去时间多样性

说话人脸生成需要同时合成语音对应的唇动与自然的面部情感。基于扩散的框架已能实现高保真唇同步，但表情动态的可控合成仍是瓶颈。已有结构多使用整段视频共享的粗类别情绪标签或文本提示，结果往往是完全缺失情感，或全程冻结为不变的微笑，缺乏随时间起伏的细微表情。

从输入输出看，模型输入为一张身份参考图、一轨音频与一轨表情驱动信号，输出为保持身份并与音频同步的表情视频。理想控制信号应是连续、可组合且支持逐帧编辑的。面部动作单元满足这一要求，每个向量包含 35 个解剖学定义的肌肉群强度，允许创作者直接绘制微笑强度曲线等一维模板，而离散标签无法表达这种上升与回落。

为看清僵硬与缺失的表现，可沿下面示意的左侧人脸网格与右侧两幅曲线阅读。左侧为 3 行方法与 3 列时刻的人脸对照，右侧上图横轴为视频进度，下图为逐时刻 L1 误差，重点比较蓝色 Ours 与黑色真值、红色与绿色基线的走向差异。

[![原论文 Figure 1：Aggregate AU intensity analysis. (a) Qualitative comparison of expressive diversity.](https://arxiv.org/html/2611.39332v1/motivation4.png)](https://arxiv.org/html/2611.39332v1/motivation4.png)

*论文图 1：聚合 AU 强度与误差对照：Ours 紧随真值起伏，基线偏平或偏低（原论文 Figure 1）。*

右侧上图纵轴为聚合 AU 强度，黑色真值为起伏在 1.7 至 2.8 的自然曲线。蓝色 Ours 紧随其起伏，在 10% 至 100% 区间内多次回升至 2.0 以上。红色 DICE-Talk 长期平坦在 1.7 附近，绿色 Hallo3 长期低至 0.5 以下，未能达到表情峰值。下图 L1 误差中蓝色 Ours 在多数进度下低于粉色 DICE-Talk，仅在起点存在短暂尖峰，尾段粉色误差明显抬升。左侧人脸也显示基线表情重复，Ours 呈现张合变化。

另一重瓶颈是身份与表情纠缠。当训练使用 MEAD 等表情数据集的任意帧作参考时，模型会把残留表情记入身份表示。推理若给定中性参考，基线往往只能生成衰减的表情，无法复现目标视频的高强度动态。这种参考姿态牵引与表情泄漏，意味着全部运动并非真正来自控制信号，而是被静态参考束缚。

### IUFace 如何分开处理发音与表情并用中性帧锚定身份

与最近基线相比，IUFace 的实质增量有两处，骨干则予以保留。保留部分为 Wan2.1 1.3B 视频扩散变换器与 wav2vec 音频编码，外加时刻感知发声适配器以缓解长序列隐分布漂移。改动部分为以连续 AU 轨迹替代粗文本提示，并引入身份感知调制与中性参考去偏。输入通道扩至 36 以拼接掩蔽隐变量与二值掩膜，变换器采用 30 层、隐维度 1536、12 头、FFN 为 8960 与 1×2×2 三维切块。

以同一人的 1 秒样本为例，数据流按序分为五步。第一步，表情视频帧经冻结 3D VAE 编码为隐变量并加噪，与掩膜分支及去偏中性参考帧隐变量拼接，经 Conv3d 进入去噪变换器。第二步，音频经冻结 wav2vec 与可训练音频适配器得到发音条件。第三步，AU 编码经可训练 AU 编码器得到运动嵌入，与冻结图像编码器输出的 CLIP 身份先验相加。第四步，3 路条件经各自交叉注意力注入隐变量。第五步，冻结 3D VAE 解码为生成帧。原文未披露采样率与帧率细节，维度以原文为准。

下面总览图概括了上述汇合关系，可沿从左至右的箭头阅读。左侧为波形、文本、外观与掩膜输入，中部为 N 层堆叠的去噪变换器，右上虚线框为去偏训练的参考帧替换逻辑，右下图例区分可训练与冻结模块以及拼接与相加符号。

[![原论文 Figure 3：Overview of IUFace. Training: A debiased neutral reference anchors the identity, while audio and…](https://arxiv.org/html/2611.39332v1/arch.png)](https://arxiv.org/html/2611.39332v1/arch.png)

*论文图 3：IUFace 训练总览：三路条件经交叉注意力注入，中性帧替换表情参考（原论文 Figure 3）。*

像素显示 wav2vec 与文本编码器标有雪花冻结，音频适配器与去噪变换器标有火焰可训练，AU 编码器可训练而图像编码器冻结。变换器内部依次为三维全注意力、文本交叉注意力、图像音频交叉注意力与 AU 交叉注意力。右上框显示原始表情参考经随机替换为中性参考。3 路注入后的融合目标为下式，其中 \(x\) 为视频隐变量，\(x_{img}\) 为外观分支，\(x_{vocal}\) 为发音分支，\(x_{AU}\) 为表情分支，\(x^{\prime}\) 为融合后隐变量。

\[x^{\prime}=x+x_{\text{img}}+x_{\text{vocal}}+x_{\text{AU}},\]

该式采用直接相加，物理直觉是发音、身份外观与表情在隐空间正交叠加，互不覆盖。极端情形下若 \(x_{AU}\) 为零，输出退化为纯音频驱动，表情平淡而口型仍同步。若某分支过大则可能压制其余分支，出现口型漂移或身份漂移。融合后的 \(x^{\prime}\) 进入后续扩散去噪层，梯度可分别回传至音频适配器与 AU 编码器，而冻结的 VAE 与文本编码器不更新，从而保持解耦控制。

### 同一组 AU 强度如何长出不同人的笑容曲率

AU 本身与身份无关，同一 AU12 强度在不同脸型上应呈现不同嘴角曲率与脸颊隆起。若直接注入，会得到通用而扁平的表情。IUFace 因此引入身份感知调制，选用 CLIP 语义特征而非人脸识别特征。原文认为识别特征为判别而丢弃纹理细节，不利于生成重建，而 CLIP 全局嵌入经均值池化得到 2048 维向量，能提供结构与纹理先验。

计算目标是将运动嵌入个性化。记 \(a\) 为 35 维 AU 向量，\(a^{\prime}\) 为经两层 MLP 的 \(\phi_{1}\) 映射结果，\(f_{id}\) 为 CLIP 均值池化身份嵌入，\(f^{\prime}_{id}\) 为经两层 MLP 的 \(\phi_{2}\) 投影结果，\(c_{a}\) 为融合后的控制信号。残差相加形式如下，交叉注意力查询来自视频隐变量 \(x\)。

\[c_{a}=a^{\prime}+f^{\prime}{\text{id}}.\]

残差相加的直觉是以身份为基底微调运动，保留 AU 主导的方向，只修正幅度与形态。极端情形下若去掉身份项，控制退化为通用表情，出现身份漂移与不对称。若 AU 为零向量，输出仅保留身份偏置，不产生运动。得到的 \(c_{a}\) 经交叉注意力得到 \(x_{AU}\)，再与发音与外观分支相加，驱动后续帧的脸颊与嘴角变形。注意力投影零初始化保证训练早期不扰动主干，手工一维模板也可直接映射为 AU12 等通道。

消融显示该模块不可或缺。去掉身份感知后，模型虽保留 AU 条件但缺失对象特定调制，E-FID 与 F1-AU 明显恶化，主观上表情微弱而通用。编码器对照进一步表明 CLIP ViT-L/14 在 FVD、PSNR 与 SSIM 上优于 ArcFace ResNet-50，后者因丢弃类内变化导致纹理扁平。原文完整 Table 7（本精简表未列出）报告了这一对比，支持语义先验的选择。

### 训练时为何必须用中性帧作身份锚并分开引导强度

MEAD 包含多强度表情，若训练随机取目标序列的任意帧作参考，模型会把微笑等残留表情记入身份，导致中性语音时仍持续微笑。为此训练强制使用同一对象的中性表情帧作身份锚，全部运动只能来自 AU 与音频轨迹。区域监督采用 MediaPipe 内唇与全脸二值掩膜，40% 概率不加权，10% 概率仅加权全脸，50% 概率仅加权嘴唇。文本提示由 Gemini 生成且只描述静态外观，避免语言混入表情。优化采用流匹配 Euler 调度、bf16、有效批量 4、学习率 2×10−5 与 AdamW，在 4 张 A100 80 GB 上迭代 40,000 次。

去偏映射的学习目标可记为下式，其中 \(I_{ref}^{neutral}\) 为中性参考图，\(\mathbf{C}_{AU}\) 为目标 AU 轨迹，\(\mathbf{C}_{vocal}\) 为目标音频轨迹，\(\hat{V}\) 为预测视频，\(\mathcal{F}\) 为生成映射。该式强调身份来自中性帧，动态来自双轨控制，训练时中性帧与表情视频来自同一对象但不同视频。

\[\hat{V}=\mathcal{F}(I_{\text{ref}}^{\text{neutral}},\mathbf{C}_{\text{AU}},\mathbf{C}_{\text{vocal}}),\]

该映射的统计直觉是切断参考与目标的表情相关性，迫使网络从控制信号重建起伏。若仍用表情参考训练，模型可走捷径复制参考姿态，出现泄漏与牵引。中性锚定后，ArcFace 余弦相似度在中性与表情参考下分别为 0.82 与 0.81，仅差 0.01，表明身份表示已锁定。梯度因此集中更新 AU 与音频路径，而非将表情存入外观分支。

推理时为独立调节表情与口型强度，采用双重无分类器引导。记 \(\mathbf{v}_{\theta}^{uncond}\) 为无条件预测，\(\mathbf{v}_{\theta}^{au}\) 为仅 AU 条件预测，\(\mathbf{v}_{\theta}^{cond}\) 为音频与 AU 全条件预测，\(w_{au}\) 与 \(w_{a}\) 为各自引导强度。最终外推如下，经验取 \(w_{au}\) 为 3.0、\(w_{a}\) 为 5.0、采样 50 步。

\[\mathbf{v}_{\theta}=\mathbf{v}_{\theta}^{\text{uncond}}+w_{au}(\mathbf{v}_{\theta}^{\text{au}}-\mathbf{v}_{\theta}^{\text{uncond}})+w_{a}(\mathbf{v}_{\theta}^{\text{cond}}-\mathbf{v}_{\theta}^{\text{au}}),\]

该式的直觉是分层外推，先由无条件指向表情结构，再由表情指向完整音画同步。极端情形下 \(w_{au}\) 为零则表情消失，仅剩口型。若两者过大则出现伪影与身份破坏。分开调节允许创作者固定口型精度而连续缩放笑容等强度，输出直接驱动每步去噪方向，并在 50 步采样中累积为时间连贯的起伏。

### 中性参考解耦与野外泛化中哪些指标领先哪些并未领先

评测包含两个协议。解耦评测在 MEAD 上用同一对象另一段表情视频的音频与 AU 驱动中性参考图，考验无牵引控制。泛化评测在完整 HDTF 上用同段视频的音频与 AU 驱动参考图，考验野外身份与背景。训练用 16,161 个视频，测试保留 182 个视频且身份不重叠。指标方向为 FVD 越低越好，FID 越低越好，E-FID 越低越好，PSNR 越高越好，SSIM 越高越好，F1-AU 越高越好，SynC 越高越好。比较在相同协议下进行，未报告人工听测与方差。

| Method | FVD ↓ | FID ↓ | E-FID ↓ | PSNR ↑ | SSIM ↑ | F1-AU ↑ | SynC ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Hallo3 (CVPR’25) (Cui et al., 2025) | 277.79 | 64.53 | 4.5369 | 21.86 | 0.8292 | 0.4549 | 2.5879 |
| Sonic (CVPR’25) (Ji et al., 2025) | 192.60 | 35.02 | 2.2718 | 21.14 | 0.8227 | 0.4869 | 2.1125 |
| StableAvatar (arXiv) (Tu et al., 2025) | 221.89 | 37.95 | 2.5441 | 22.52 | 0.8513 | 0.4694 | 2.9808 |
| DICE-Talk (ACM MM’25) (Tan et al., 2025) | 192.87 | 37.30 | 2.3439 | 21.65 | 0.8318 | 0.5289 | 2.9063 |
| IUFace (Ours) | 190.62 | 34.11 | 2.0381 | 24.03 | 0.8690 | 0.5895 | 2.9132 |

主表显示 IUFace 在 6 项取得最低或最高，仅 SynC 为第二。FVD 为 190.62，FID 为 34.11，E-FID 为 2.0381，PSNR 为 24.03，SSIM 为 0.8690，F1-AU 为 0.5895，均优于 Hallo3、Sonic、StableAvatar 与 DICE-Talk。SynC 为 2.9132，低于 StableAvatar 的 2.9808，高于 DICE-Talk 的 2.9063。为理解表情幅度差异，可对照下面 6 列方法与多行时刻的生成帧，重点看嘴部张合与对称性。

[![原论文 Figure 4：Qualitative results in the Disentanglement Benchmark.](https://arxiv.org/html/2611.39332v1/qual_1_2.png)](https://arxiv.org/html/2611.39332v1/qual_1_2.png)

*论文图 4：解耦评测生成帧对照：Ours 嘴部开合与对称性最接近真值（原论文 Figure 4）。*

像素中 6 列从左至右为真值、Hallo3、Sonic、StableAvatar、DICE-Talk 与 Ours，多行对应不同时刻。Ours 的嘴部开合与真值最接近，对称性较好。基线侧 Hallo3 与 StableAvatar 纹理较糊，Sonic 与 DICE-Talk 偶发抖动与不对称。这一现象与主表 E-FID 和 F1-AU 领先一致，但 SynC 未领先提示口型同步仍有代价。下面为 HDTF 泛化全量结果，方向与主表相同。

| Method | FVD ↓ | FID ↓ | E-FID ↓ | PSNR ↑ | SSIM ↑ | F1-AU ↑ | SynC ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Hallo3 (CVPR’25) (Cui et al., 2025) | 153.39 | 13.96 | 0.2789 | 20.85 | 0.7735 | 0.6342 | 3.9839 |
| Sonic (CVPR’25) (Ji et al., 2025) | 163.18 | 12.16 | 0.2981 | 21.14 | 0.7795 | 0.6385 | 5.0812 |
| StableAvatar (arXiv) (Tu et al., 2025) | 167.40 | 10.59 | 0.2378 | 20.11 | 0.7727 | 0.5788 | 5.0727 |
| DICE-Talk (ACM MM’25) (Tan et al., 2025) | 178.50 | 12.15 | 0.2415 | 21.28 | 0.7848 | 0.6420 | 5.3501 |
| IUFace (Ours) | 147.10 | 10.40 | 0.2254 | 21.73 | 0.7841 | 0.6500 | 5.1650 |

HDTF 上 IUFace 的 FVD 为 147.10，FID 为 10.40，E-FID 为 0.2254，PSNR 为 21.73，F1-AU 为 0.6500，均为同组最优。SSIM 为 0.7841，略低于 DICE-Talk 的 0.7848。SynC 为 5.1650，低于 DICE-Talk 的 5.3501，高于 Sonic 的 5.0812。结论成立的前提是同段驱动与完整 HDTF 统计稳定，代价是口型同步与部分结构相似度并未同时登顶，且缺失人工听测与置信区间，神经代理分数不能等同主观感受。

### 拿掉身份调制或中性锚定后性能与外观如何退化

消融在 MEAD 测试集上对比身份感知与去偏的贡献。记 IDA 为身份感知 AU 条件，DBE 为中性参考去偏。去掉 IDA 意味着退化为纯音频驱动加通用 AU，去掉 DBE 意味着训练使用表情参考。三行展示了从单模块到全配置的变化，指标方向与主表一致。

| IDA | DBE | FVD ↓ | E-FID ↓ | F1-AU ↑ | SynC ↑ |
| --- | --- | --- | --- | --- | --- |
|  | ✓ | 278.14 | 3.6821 | 0.4923 | 2.1876 |
| ✓ |  | 224.73 | 2.4195 | 0.5618 | 2.5876 |
| ✓ | ✓ | 190.62 | 2.0381 | 0.5895 | 2.9132 |

全配置的 FVD 为 190.62，E-FID 为 2.0381，F1-AU 为 0.5895，SynC 为 2.9132，为四列最优。仅 DBE 而无 IDA 时为 278.14、3.6821、0.4923、2.1876，仅 IDA 而无 DBE 时为 224.73、2.4195、0.5618、2.5876。两项缺失均明显退化，且缺 IDA 的退化更大。下面消融图可对照外观退化，重点看眼部与嘴部红框区域的清晰度。

![原论文 Figure 5：Ablation on IDA and debiasing DBE. Middle: w/o IDA \\rightarrow weak, generic expressions.](/audio-research-portal/images/papers/2611.39332/figure-5-da1f33628f33a142.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 5）

*论文图 5：身份与去偏消融外观：全配置眼部嘴部更锐利，缺失则平坦漂移（原论文 Figure 5）。*

像素为 3 行 3 列，行从上至下为无 DBE、无 IDA 与 Ours。上两行嘴部大张但纹理平坦，眼部细节丢失，分别对应泄漏漂移与通用微弱表情。下行 Ours 在眼部与嘴部带有红框，眉眼与齿形更锐利，个性化更强。外观优势伴随推理代价，下面为 A100 80 GB 上 81 帧的显存与耗时对照，F1-AU 方向越高越好。

| Method | Params (B) | GPU Mem (GB) | Speed (s) | F1-AU↑ |
| --- | --- | --- | --- | --- |
| Hallo3 (Cui et al., 2025) | 14.50 | 49.77 | 967.00 | 0.4549 |
| Sonic (Ji et al., 2025) | 1.58 | 19.99 | 118.26 | 0.4869 |
| StableAvatar (Tu et al., 2025) | 1.75 | 30.53 | 578.10 | 0.4694 |
| DICE-Talk (Tu et al., 2025) | 1.63 | 22.18 | 176.94 | 0.5289 |
| IUFace (Ours) | 1.89 | 31.44 | 816.59 | 0.5895 |

IUFace 的参数量为 1.89B，显存为 31.44 GB，耗时为 816.59 秒，F1-AU 为 0.5895。参数与显存与同级相当，耗时则明显高于 Sonic 的 118.26 秒与 DICE-Talk 的 176.94 秒，仅低于 Hallo3 的 967.00 秒。原文将此归因于全注意力三维块与 AU 交叉注意力的刻意设计。原文完整 Table 5、Table 6 与 Table 8（本精简表未列出）进一步显示全强度训练优于仅强度 3、LibreFace 独立评估仍领先约 0.06 至 0.10，以及标准首帧参考下仍保持 FVD 与 E-FID 最优但 FID 与 LPIPS 并非最优。

### 单人假设、慢速扩散与复现核对：何时选用 IUFace

#### 适用边界与待验证范围

当前框架一次只处理一个对象，身份感知模块按单人设计。多人物场景需要空间注意力与身份解耦，原文明确留待未来。训练与评测均假设同一对象的中性帧可得，野外单张任意表情参考的鲁棒性未被主表覆盖。AU 依赖 OpenFace 提取，虽有 LibreFace 独立验证仍领先，但提取器偏差不能完全排除。执行过程上，训练以中性参考锚定身份，目标表情视频的音频轨迹与 AU 轨迹共同驱动动态，迫使运动只来自控制信号而非空间参考。系统亦支持不依赖来源视频的手工创作，例如以一维笑容强度曲线映射对应肌肉强度，相关注意力投影以零初始化保证早期训练稳定。

部署条件尚未验证的范围包括非受控光照、大姿态、无约束背景下的长时稳定性，以及非言语发声如笑声的同步。评测缺失人工 MOS 与置信区间，仅用 FVD、FID、E-FID、PSNR、SSIM、F1-AU、SynC 与 LPIPS 等客观与神经代理分数。SynC 与 SSIM 在多表中并未登顶，表明表情精度与口型同步、像素结构之间存在权衡，不能理解为全面超越。机制分工上，音频通路负责口型同步，AU 通路负责表情动态，两路经由独立交叉注意力注入，避免相互牵制。对称颊部上提与嘴角牵引等细微变形最能体现该分工，基线常出现的头部抖动与不对称嘴形则反映分工缺失时的退化。

#### 复现前提与工程取舍

复现前提需区分三件事。数据方面 MEAD 训练用 16,161 个视频并保留 182 个视频测试，HDTF 用于泛化，划分与时长以原文为准。超参与硬件方面已披露 DiT 结构、流匹配、掩膜概率、批量、学习率与 4 张 A100 训练 40,000 次。AU 向量编码 35 维肌肉强度，经由两层感知器映射，CLIP 身份特征经由均值池化得到 2048 维全局嵌入后再映射，两者残差相加后经由交叉注意力注入视频隐变量，推理采用双重引导强度分别调节表情结构与语音精度。文本提示仅描述发色与光照等静态外观，区域监督以一定概率分别加权全脸与唇部，以兼顾口型精度与上脸表情。

公开状态方面本次未发现来源绑定且完成验证的资源，不得声称代码、权重或数据已公开，附录另有参数、跨数据集、强度、编码器与伦理讨论，部署应补水印与伪造检测。工程选型上，若应用优先表情可控与真实感且可接受离线渲染，可考虑此类 AU 控制与去偏思路。若优先实时或低延迟，则 Sonic 与 DICE-Talk 的 100 秒级耗时更具优势，IUFace 的 816.59 秒与 31.44 GB 显存难以满足交互。附录在 81 帧条件下给出 1.89 B 参数规模的对比，未来可用潜在一致性与蒸馏加速，当前应按质量优先还是速度优先分别取舍，并以实际音频与中性参考对做小规模试跑验证。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率与帧长步长，音频经 wav2vec 编码后接时刻感知适配器，视频经 3D VAE 编码，81 帧推理耗时与显存见推理代价字段
- **训练与评测数据**：MEAD 数据集训练用 16,161 个高质量视频，测试保留 182 个视频且身份不重叠，HDTF 全量数据集用于跨数据集泛化，MEAD 强度覆盖 1 级至 3 级
- **算力与训练耗时**：4 张 A100 80 GB，Wan2.1 1.3B 骨干微调 40,000 次，有效批量 4，混合精度 bf16，流匹配 Euler 调度
- **核心超参数与配置**：AdamW，学习率 2×10−5，30 层 DiT，隐维度 1536，12 头，FFN 为 8960，三维切块 1×2×2，输入通道 36，AU 为 35 维，两层 MLP，CLIP 为 2048 维，引导强度 3.0 与 5.0，采样 50 步
- **推理速度与部署开销**：A100 80 GB 上 81 帧耗时 816.59 秒，显存 31.44 GB，参数量 1.89B，慢于 Sonic 与 DICE-Talk，仅快于 Hallo3，属质量优先的权衡
- **开源产物与协议状态**：本次未发现来源绑定且完成验证的资源，不得声称代码权重数据已公开，原文提及补充材料与附录细节
- **附录与补充材料要点**：附录含 DiT 结构与掩膜概率，参数与耗时对照，HDTF 泛化，强度与编码器消融，LibreFace 独立验证，单人假设与慢推理局限，伦理水印与伪造检测建议

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2611.39332v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：以连续35维AU轨迹替代类别情绪，结合CLIP身份残差调制与中性参考去偏及双尺度引导，形成可验证的解耦控制结构。

- 核心优势：MEAD解耦基准FVD190.62、E-FID2.0381、F1-AU0.5895六项领先基线，HDTF上FVD147.10泛化领先且直接消融证实两模块互补。

- 核心优势：LibreFace独立估计下F1-AU0.5608仍领先DICE-Talk，中性与表情参考下身份相似度仅差0.01，排除OpenFace自评偏置。

- 主要短板：全文未报告MOS/CMOS/ABX及听众数与置信区间，仅以SyncNet与F1-AU等客观代理评估同步与表情。

- 主要短板：附录Table8声称全面最优但FID、LPIPS、SynC三列均劣于基线且后文自相矛盾，Table3引用口径亦不一致。

- 主要短板：81帧在A100上需816.59秒与31.44GB显存，远慢于Sonic的118.26秒，且仅支持单主体正面场景。

---

[← 返回 2026-12-01 音频研究日报](/audio-research-portal/posts/2026-12-01/)
