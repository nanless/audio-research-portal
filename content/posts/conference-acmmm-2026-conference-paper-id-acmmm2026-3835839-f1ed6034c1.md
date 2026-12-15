---
title: "IMTalker: Efficient Audio-driven Talking Face Generation with Implicit Motion Transfer"
date: 2026-12-14
draft: false
description: "针对显式光流局部形变在大姿态与跨身份重演中的拉伸撕裂与身份漂移，IMTalker 以交叉注意力隐式迁移与身份自适应解耦实现 512 × 512 分辨率下视频驱动 40 FPS 与音频驱动 42 FPS 的高保真合成，代价是更丰富的头动会拉低对姿态敏感的身份相似度指标。"
tags: ["注意力机制", "流匹配", "语音", "语音驱动人像视频生成"]
categories: ["acmmm-2026 论文"]
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "IMTalker：以隐式运动迁移替代光流形变的实时说话人脸生成"
paper_digest_original_title: "IMTalker: Efficient Audio-driven Talking Face Generation with Implicit Motion Transfer"
paper_digest_workbench_source_kind: conference
paper_digest_workbench_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835839"
paper_digest_workbench_source_sha256: "d9c93cd16b463020ec005252494fc11781e4bf7777d8d82d0999e74332f46660"
paper_digest_workbench_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835839"
paper_digest_workbench_pdf_url: "https://arxiv.org/pdf/2511.22167v1.pdf"
paper_digest_workbench_public_url_availability: available
paper_digest_abstract_status: unavailable
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对显式光流局部形变在大姿态与跨身份重演中的拉伸撕裂与身份漂移，IMTalker 以交叉注意力隐式迁移与身份自适应解耦实现 512 × 512 分辨率下视频驱动 40 FPS 与音频驱动 42 FPS 的高保真合成，代价是更丰富的头动会拉低对姿态敏感的身份相似度指标。"
paper_digest_reader_sections: [{"heading":"显式光流与局部形变为何难以兼顾大姿态与身份一致","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"两阶段分解与双驱动任务的完整数据流","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"身份自适应与由粗到细的隐式运动迁移","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"流匹配运动生成器的条件融合与训练推理分野","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"视频驱动与音频驱动的评测协议与取舍","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"假设边界、部署缺口与复现前提","index":6,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University","State Key Laboratory of General Artificial Intelligence, BIGAI"],"name":"Bo Chen"},{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University"],"name":"Tao Liu"},{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University"],"name":"Qi Chen"},{"affiliations":["X-LANCE Lab, Shanghai Jiao Tong University"],"name":"Xie Chen"},{"affiliations":["State Key Laboratory of General Artificial Intelligence, BIGAI"],"name":"Zilong Zheng"}]
paper_digest_abstract_sha256: null
paper_digest_sidecars: {"citation.bib":{"sha256":"9b4bc180a11734f1d963c2b0ef6745c1c04e646a1e6ace7bc5b735a9af97c871","url":"/audio-research-portal/client/papers/2026-12-14/conference-f1ed6034c156ff0220f87b57/citation.bib"},"citation.json":{"sha256":"00e3437afd88e4988fd75b2e10658b151d863c4037ce2cedbeb24555e15eb2a3","url":"/audio-research-portal/client/papers/2026-12-14/conference-f1ed6034c156ff0220f87b57/citation.json"},"citation.ris":{"sha256":"bfce81d1f71e03fdc8b8d508d91fa373c39664ba9e847a7d46744755017484ae","url":"/audio-research-portal/client/papers/2026-12-14/conference-f1ed6034c156ff0220f87b57/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c761a8b9430d8217b3dd532d9ee77f65ee568a1c217d1d1f1faf3c25ba7f5264","url":"/audio-research-portal/client/papers/2026-12-14/conference-f1ed6034c156ff0220f87b57/rethink-context.json"}}
paper_digest_paper_id: "conference:acmmm:2026:conference-paper-id:acmmm2026-3835839"
paper_digest_source_kind: conference
paper_digest_conference_id: "acmmm-2026"
paper_digest_conference_name: "acmmm-2026"
paper_digest_doi: "10.1145/3767308.3835839"
paper_digest_conference_doi: "10.1145/3767308.3835839"
paper_digest_conference_record_url: "https://dl.acm.org/doi/10.1145/3767308.3835839"
paper_digest_conference_pdf_url: "https://arxiv.org/pdf/2511.22167v1.pdf"
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "0f34267e2a7452db095d8696ccd8198a98b20847033d69742fb63fd57350e5a3"
paper_digest_api_reader_plan_sha256: "050ae3bc35355d4552a1f56a6a33d9cdc493789dd86dcc24a6ee52e071b8581f"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c1b35732d51ae000a3035c44b20f212eda4f2ce4945a5bffe6f30b0de88539b8"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "fe729edcb247e016c7d49ea6a7b2a177e41657689cf868070216c2cb25b4e2b4"
paper_digest_api_reader_author_count: 5
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "4f015db8512ef3ed6be9653690617e265f3d43ed6e2d7a849ae4b3eed2919599"
paper_digest_api_reader_resource_count: 0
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
paper_digest_tags_concepts: [{"facet":"method","id":"method.attention","label":"注意力机制"},{"facet":"method","id":"method.flow-matching","label":"流匹配"},{"facet":"signal","id":"signal.speech","label":"语音"},{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"}]
paper_digest_primary_method: "注意力机制"
paper_digest_conference_structure: pdf-visual-quote-evidence-v1
---

# 📄 IMTalker：以隐式运动迁移替代光流形变的实时说话人脸生成

> 英文题目：*IMTalker: Efficient Audio-driven Talking Face Generation with Implicit Motion Transfer*

> 会议身份：`conference:acmmm:2026:conference-paper-id:acmmm2026-3835839`
> DOI：`10.1145/3767308.3835839`
> Track：ACM MM 2026
> 会议来源：[官方记录](https://dl.acm.org/doi/10.1145/3767308.3835839) · [arXiv 预印本 PDF](https://arxiv.org/pdf/2511.22167v1.pdf)

*来源为与会议录标题严格精确匹配的带版本号 arXiv 预印本 PDF（非出版商最终版 camera-ready PDF）；图片依据原页像素，表格数字依据原文引用。PDF 文字层不视为原始 TeX，未可靠恢复的结构不作推断。*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[注意力机制](/audio-research-portal/papers/?concept=method.attention)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [流匹配](/audio-research-portal/papers/?concept=method.flow-matching)
- **信号**：[语音](/audio-research-portal/papers/?concept=signal.speech)

<!--paper-tag-hierarchy-v1:end-->

评分：**7.0/10** | 创新 7.2/10 | 技术严谨 6.7/10 | 实验充分 6.9/10 | 清晰度 6.8/10 | 影响力 6.7/10 | 开源 3.0/10 | 可复现 5.5/10 | 工程/实践 7.0/10

固定评分档：6.0–7.4 | 文档类型：方法研究

## 👥 作者与机构

- Bo Chen：X-LANCE Lab, Shanghai Jiao Tong University；State Key Laboratory of General Artificial Intelligence, BIGAI
- Tao Liu：X-LANCE Lab, Shanghai Jiao Tong University
- Qi Chen：X-LANCE Lab, Shanghai Jiao Tong University
- Xie Chen：X-LANCE Lab, Shanghai Jiao Tong University
- Zilong Zheng：State Key Laboratory of General Artificial Intelligence, BIGAI

## 📌 核心摘要

**问题与瓶颈：** 说话人像视频生成以单张源人像与一路驱动信号为输入，输出保持源身份且唇动、表情、头部姿态与驱动一致的视频序列，隐式运动表示指不预测逐像素位移而在潜空间建模运动差异的编码方式。主流两阶段路线先将音频转为身份无关运动表示，再估计显式光流并对源帧做局部形变，该路线隐含小位移与局部平滑假设，面对大角度转头、遮挡与非刚性唇齿运动时易出现拉伸、撕裂与身份漂移，地标与三维可变形模型表达能力有限，难以兼顾全局运动、身份保持与实时性。

**核心思路与方法架构：** 与显式形变基线相比，实质增量是保留身份编码器与运动编码器的两阶段分工，删去光流与形变操作，改用统一潜空间中的交叉注意力做隐式运动迁移，并增加身份自适应个性化与流匹配音频到运动映射。沿单样本追踪，源图像同时送入身份编码器得到稠密身份特征与全局身份向量，并送入运动编码器得到源运动潜向量，驱动音频经预训练 wav2vec2 提取音频特征并与六维姿态和眼球注视条件相加形成帧级控制条件，扩散变换器运动生成器据此生成驱动运动潜向量，两个运动潜向量各与同一全局身份向量经小型多层感知机得到个性化运动潜向量，运动解码器以风格调制将其展开为多尺度二维运动图，在约 64 分辨率粗尺度用标准交叉注意力由驱动图作查询、源图作键、身份特征作值计算全局注意力图，在 128 与 256 分辨率高分辨率细尺度上采样粗注意力图并取每行前 k 个值构成稀疏掩膜后与高分辨率身份值特征做阿达玛积，多尺度对齐特征经交替变换器与残差卷积的合成网络渲染为 512 分辨率输出帧，渲染器约 124M 可学习参数与生成器约 39M 可学习参数分阶段训练，推理支持纯音频驱动与纯视频驱动两条链路。

**关键实验与核心代价：** 视频驱动在 HDTF 随机 50 条视频并裁剪到 256 分辨率对照，本文自重演 PSNR 为 28.458、SSIM 为 0.899、LPIPS 为 0.037、FID 为 7.426，跨重演 AED 为 0.581、APD 为 0.024、MAE 为 7.553、CSIM 为 0.824、FID 为 53.137，均居同表最优。音频驱动 HDTF 侧本文 FID 为 9.084、FVD 为 143.623、Sync-C 为 7.711、Sync-D 为 7.794，其中 FVD 低于 FLOAT 的 198.964，Sync-C 高于 Ditto 的 6.093，但 Sync-D 不如 Hallo 的 7.694，CSIM 的 0.869 低于 Ditto 的 0.886，SSIM 的 0.665 低于 Ditto 的 0.669，LPIPS 的 0.141 高于 Hallo 的 0.137；CelebV 侧本文 FID 为 17.921、FVD 为 200.592、Sync-C 为 7.364、Sync-D 为 7.832、CSIM 为 0.814，居同表最优。效率上原文报告 NVIDIA RTX 4090 GPU 与 512 分辨率下视频驱动 40 FPS、音频驱动 42 FPS。消融显示 steps=10 增加姿态与注视后 FID 为 9.08 与 FVD 为 108.71，优于纯音频 steps=10 的 17.55 与 200.96，但 Sync-C 从 7.36 变为 7.12，呈现保真度提升而唇同步轻微回落的代价，全文未提供人工主观 MOS，仅用 Sync 专家与图像视频客观指标评价。

**适用边界与深读导览：** 结论成立前提是渲染器在同身份源与目标帧重建的自监督下训练，测试仅在 HDTF 与 CelebV 各随机抽取 50 条视频的有限范围内验证，未覆盖极端遮挡与跨风格卡通人像的失效边界与除 RTX 4090 外的部署条件，损失权重、运动潜维度、变换器堆叠数、稀疏 top-k 与引导尺度等复现细节未披露，项目页 `https://cbsjtu01.github.io/IMTalker/` 可对照试听唇同步与头部动态现象。深读时值得重点核查身份自适应距离约束是否真正隔离身份因素，以及粗到细稀疏注意力在保持全局感受野的同时付出了多少同步精度代价。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 显式光流与局部形变为何难以兼顾大姿态与身份一致

说话人脸生成的输入是一张静态源身份图与一段驱动信号，驱动信号可以是音频波形或驱动视频序列，输出是保持源身份而呈现驱动运动的连续帧序列。理想模型要同时满足高保真、驱动同步、身份保持、表情自然与实时运行，音频驱动还要求唇形与音节精确对应，视频驱动还要求表情姿态与视线忠实迁移。

当前主流高效路线分为两段式，第一段把音频映射为与身份无关的运动表示，第二段估计显式光流并对源帧做局部形变。这一做法隐含小位移与局部平滑假设，把运动理解为像素位置的搬移，计算省力但只能表达邻域内的连续形变，难以刻画全局与非刚性变化。

当遇到大角度转头、遮挡、非刚性张口与强烈情绪时，局部搬移会出现拉伸、撕裂与身份漂移。基于地标与三维可变形人脸系数的显式表示可控性较好，但表达力不足而丢失细微随机运动。直接把音频与外观注入预训练视频扩散模型的端到端路线视野更整体，却容易把驱动参考的外貌泄漏到结果中，并带来高计算开销。

IMTalker 的回答是放弃像素搬移，把全部运动压缩为紧凑隐向量，再以交叉注意力在统一隐空间中对齐运动差异与身份特征，用全局重渲染代替局部重排。渲染器先以身份自适应模块做个性化，再以隐式运动迁移模块生成对齐特征并交由合成网络成像。为抑制运动隐向量携带的身份偏置，另设距离一致约束，并以轻量流匹配生成器从音频姿态与注视合成运动隐向量，最终在 512 × 512 分辨率下达到视频驱动 40 FPS 与音频驱动 42 FPS。

### 两阶段分解与双驱动任务的完整数据流

形式上记源身份图为 \(I_{S}\)，其维度属于 \(R^{H×W×3}\)，驱动信号记为 \(D\)，目标是合成帧序列 \(\hat{I}_{T}\)。当 \(D\) 为音频波形 \(A\) 时为音频驱动合成，当 \(D\) 为驱动视频 \(V_{D}\) 时为视频驱动迁移。两类任务共用同一渲染器，仅运动隐向量的来源不同。

完整流程先求解运动隐向量 \(z_{motion,D}\)，再完成渲染。音频分支由运动生成器 \(G_{motion}\) 根据 \(A\) 与可选姿态 \(p\) 注视 \(g\) 合成，视频分支由运动编码器 \(E_{motion}\) 直接从 \(V_{D}\) 提取。源分支同时由身份编码器 \(E_{id}\) 得到身份特征 \(f_{id}\)，由运动编码器得到源运动 \(z_{motion,S}\)，渲染器 \(G_{render}\) 以这三者合成目标帧。

下图是理解双任务与效率主张的入口，上半给出帧率标注与波形输入，下半给出姿态与注视的额外控制，中间以黑白肖像与卡通油画展示风格泛化，阅读时先区分左右两路的输入模态与输出身份归属。

[![原论文 Figure 1：IMTalker accepts diverse portrait styles and achieves 40 FPS for video-driven and 42 FPS for…](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5975cef8a49f/figure-1.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5975cef8a49f/figure-1.png)

*论文图 1：多风格肖像的视频驱动与音频驱动合成总览，标注帧率与姿态注视可控输入（原论文 Figure 1）。*

该图左侧 Video Driven 上方标注 40 FPS，展示同一男性真人驱动下多行不同风格源身份的连续表情变化。右侧 Audio 驱动上方标注 42 FPS，上方为蓝色波形条带，下方为卓别林黑白肖像、青年卡通与油画女性三行结果。中间放大的卓别林对比标注 Ours 与 LivePortrait 20 FPS，右下另有加姿态网格与加注视箭头的控制示例。图注明确测试条件为 NVIDIA RTX 4090 GPU 与 512 × 512 分辨率，缺少该条件时不得外推帧率结论。

### 身份自适应与由粗到细的隐式运动迁移

渲染器的数据流依次经过三组模块，身份编码器输出稠密身份特征与全局身份隐向量，运动编码器输出源运动隐向量与驱动运动隐向量，身份自适应模块先做个性化，隐式运动迁移模块再做对齐，合成网络最后成像。取 1 秒输入为例，一张源图与 1 秒驱动序列进入编码器后变为一路二维身份特征加两路一维运动向量，维度 \(d_{z}\) 与 \(d_{f}\) 原文未披露，未披露维度不得补写。

#### 身份自适应如何约束个性化强度

身份自适应模块 \(\Phi\) 是一个小型多层感知机，输入为全局运动隐向量 \(z_{motion}\) 与全局身份特征 \(f_{global}\)，输出为个性化运动隐向量 \(z^{\prime}_{motion}\)。动机是同一音素与情绪在不同人脸上有不同表现方式，直接共用同一向量会欠拟合个性。训练时源帧与驱动帧来自同一身份，运动隐向量易带入身份偏置，跨身份迁移时身份一致性下降。为此对同一 \(z_{motion}\) 采样身份 \(A\) 与身份 \(B\)，要求到各自个性化向量的 \(L1\) 距离相等，迫使所有个性化点落在以原向量为中心的超球面上，风格化强度一致而不偏袒某些身份。

下图上蓝下绿的结构是核对分支汇合的关键，上半渲染器展示身份与运动编码器的 3 路输出如何进入自适应模块，下半生成器展示音频噪声与姿态注视如何汇入运动隐向量，箭头颜色区分视频驱动音频驱动与双驱动路径。

[![原论文 Figure 2：Overall architecture of our proposed framework.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5975cef8a49f/figure-2.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5975cef8a49f/figure-2.png)

*论文图 2：身份自适应渲染器与流匹配运动生成器组成的上蓝下绿双分支架构（原论文 Figure 2）。*

该图上半浅蓝面板为身份自适应运动迁移渲染器，源图经身份编码器得到稠密身份特征 \(V\) 与全局身份隐向量，经运动编码器得到源运动隐向量，驱动视频经同一编码器得到驱动运动隐向量，两路运动向量与全局身份向量经拼接进入身份自适应模块，再经运动解码器变为驱动运动图 \(Q\) 与源运动图 \(K\)，与 \(V\) 一起进入交叉注意力模块。下半浅绿面板为流匹配运动生成器，驱动音频经音频编码器得到音频特征，与注视姿态特征及噪声经相加进入堆叠的扩散 Transformer 块，输出去噪运动隐向量并回送上半面板。

#### 由粗到细的注意力如何避开二次复杂度

统一运动解码器以风格调制把个性化后的 \(z^{\prime}_{motion,S}\) 与 \(z^{\prime}_{motion,D}\) 变为多尺度二维运动图 \(M_{S}\) 与 \(M_{D}\)，与稠密身份特征 \(f_{dense}\) 在统一二维隐空间中建立亚像素级空间对应。低分辨率如 64 × 64 采用标准交叉注意力，将 \(M_{D}\)、\(M_{S}\) 与 \(f_{dense}\) 线性投影展平为查询 \(Q\)、键 \(K\) 与值 \(V\)，计算完整注意力图 \(A_{coarse}\) 并作用于 \(V\) 得到粗粒度对齐特征。高分辨率如 128 × 128 与 256 × 256 不计算 \(QK\) 注意力，而是把粗注意力图上采样后每行取前 \(k\) 个最大值形成稀疏掩膜，与高分辨率 \(V_{high}\) 做逐元素乘积得到细粒度对齐特征。合成网络交替堆叠 Transformer 块与残差卷积块，粗特征用标准注意力，细特征用移窗机制避免全注意力运算，最终融合多尺度 \(f_{aligned}\) 输出 \(\hat{I}_{T}\)。

### 流匹配运动生成器的条件融合与训练推理分野

条件侧分别用预训练模型提取三类信号，音频特征 \(f_{audio}\) 来自 wav2vec2，6 维姿态参数 \(p_{6d}\) 来自三维人脸重建模型，眼球注视 \(g_{eye}\) 来自注视估计模型。三者与时间步 \(t\) 经各自线性层 \(L_{i}\) 投影后按元素相加形成最终控制条件 \(C\)。主干为改进的扩散 Transformer，由堆叠自注意力层与帧级自适应层归一化组成，对上一层特征 \(h\) 先做层归一化再以 \(C\) 预测缩放 \(\gamma_{c}\) 与偏置 \(\beta_{c}\) 做调制，从而在建模时序依赖的同时实现逐帧精确控制。

训练时运动生成器被参数化为向量场预测器 \(v_{\theta}\)，学习从高斯先验 \(z_{0}\) 到真实运动隐向量 \(z_{1}\) 的直线向量场 \(z_{1}-z_{0}\)，输入为插值点 \((1-t)z_{0}+tz_{1}\)、条件 \(C\) 与时间步 \(t\)，目标为均方误差 \(L_{FM}\)。为支持无分类器引导，音频姿态与注视三类条件各自独立地以概率 0.1 被替换为空嵌入。渲染器与编码器联合训练，三个外部特征提取器保持冻结，生成器学习的是第一阶段已习得的低维运动隐空间映射，而非直接的音频到像素映射。

推理与训练方向相反，训练拟合由噪声指向数据的向量场，推理则用数值求解器由噪声出发沿向量场积分。原文采用欧拉法求解常微分方程 \(dz／dt=v^{\prime}_{\theta}\)，由 \(t=0\) 积分到 \(t=1\)，每步按下式融合无条件与有条件预测，其中 \(w\) 为引导尺度，\(z_{t}\) 为当前运动隐向量，无条件分支仅置空音频条件。采样步数与条件组合构成效率与可控性权衡，音频单条件时较少步数已能保持唇同步稳定，加入姿态与注视能提升视觉保真而对唇形对齐影响很小。

渲染阶段的训练为自监督重建，给定源帧 \(I_{S}\) 与目标帧 \(I_{T}\)，提取身份与各自运动隐向量后重建目标帧，总损失为像素重建、感知相似、逼真度与解耦约束的加权和，权重 \(\lambda\) 平衡四项。该设计依赖同身份源与目标对提供监督，跨身份泛化能力由运动距离一致性损失补足，未提供权重具体数值与冻结边界之外的优化器细节不得自行补充。

### 视频驱动与音频驱动的评测协议与取舍

评测公平性先看划分与量纲，视频驱动在 HDTF 随机抽取 50 个视频，区分自我重演与跨身份重演，前者源帧与驱动帧来自同一视频，后者来自不同视频，所有方法输出统一裁剪到 256 × 256 分辨率。音频驱动在 HDTF 与 CelebV 各随机抽取 50 个视频，取首帧为源身份并以完整音频为驱动。图像视频质量用峰值信噪比、结构相似性、感知距离、弗雷歇 Inception 距离（FID）与弗雷歇视频距离衡量，其中弗雷歇 Inception 距离比较生成与参考样本在特征空间的分布差异，分布越接近分值越低。身份与运动用身份嵌入余弦相似度、平均表情距离、平均姿态距离与眼球方向平均角度误差衡量，唇同步用同步置信与同步距离衡量，前者越高越好，后者越低越好。原文未报告人工听测与主观平均意见分，也未报告方差置信区间与失效统计。

#### 视频驱动的自我重演与跨身份重演

下图按行展示挑战场景，按列展示基线方法，阅读时先固定第一列源身份与第二列驱动表情，再横向比较同一驱动下各列的身份保持与动作还原，最后一列为本文方法。该导读覆盖全部四行与八列的对应关系，为后文的跨身份讨论提供统一的观察起点。

[![原论文 Figure 3：Qualitative comparison on cross-reenactment.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5975cef8a49f/figure-3.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5975cef8a49f/figure-3.png)

*论文图 3：跨身份重演下各方法在雕像与真人身份上的表情与视线迁移对比（原论文 Figure 3）。*

该图共 4 行 8 列，列自左至右为源身份、驱动帧、LIA、MCNet、EDTalk、X-Portrait、LivePortrait 与 IMTalker。第一行为白色雕像源身份配蓄须男性驱动的大张口，第二行为衬衫男性源身份配侧头青年驱动的视线偏移，第三行为西装年长男性源身份配金发女性驱动的跨性别迁移，第四行为长发女性源身份配惊讶大张口驱动的夸张表情。原文称基线易出现身份退化与动作错位，而 IMTalker 在眼球注视、大角度姿态与丰富表情下保持更好，图中结论须以该四行子图与列名组合为准，不得推广为全部姿态全面领先。

渲染器的 3 段分工决定了跨身份比较的观察重点，身份编码器与运动编码器先从源图提取稠密身份特征、全局身份特征与源运动隐向量，驱动运动隐向量则由运动编码器从驱动视频直接提取。身份自适应模块以小型多层感知机把同一运动隐向量与不同全局身份特征结合为个性化描述，并以距离一致性损失约束到原始运动隐向量的距离相等，使不同身份的风格化强度落在同一超球面上。

隐式运动迁移模块先用运动解码器把个性化隐向量调制为多尺度二维运动图，再在低分辨率以标准交叉注意力求得粗注意力图，在高分辨率以该粗图上采样后取前列高值形成稀疏掩膜并与高分辨率身份特征逐元相乘，从而保留全局感受野并避免逐像素光流的局部拉伸。合成网络交替使用变换器块与残差卷积块融合多尺度对齐特征，前者处理粗特征，后者以移窗方式处理细特征，最终输出逼真人像。

训练与效率条件为理解视频驱动得分提供背景，渲染器在约 660 小时共 35,000 段视频上训练，数据来自 VFHQ、VoxCeleb2 与 MultiTalk，输入为 256 × 256 分辨率而输出为 512 × 512 分辨率。优化器为 Adam，学习率为 \(1\times10^{-4}\)，批大小为 16，在 4 张 NVIDIA A100 GPU 上训练约 4 天收敛。渲染器含 124M 可学习参数，在 NVIDIA RTX 4090 GPU 上以 512 × 512 分辨率达到视频驱动 40 帧每秒，音频驱动 42 帧每秒由生成器侧实现，两者共同支撑实时应用的论断，脱离该分辨率与硬件不得直接外推。

#### 音频驱动的多指标对比与消融指向

下图以中间源身份列为界组织左右两数据集，每行对应一种方法，每行内为同一身份的连续 5 帧，阅读时纵向比较同一数据集下不同行的口型开合与头部位移，横向观察同一方法的时间连贯性。该导读明确了左右分块与上下行名的阅读顺序，避免把不同数据集的帧直接混比。

[![原论文 Figure 4：Qualitative comparison of audio-driven talking head generation results.](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5975cef8a49f/figure-4.png)](https://raw.githubusercontent.com/nanless/audio-paper-digest-images/main/acmmm-2026/5975cef8a49f/figure-4.png)

*论文图 4：音频驱动下六种方法在两个数据集同一身份上的连续口型与表情变化（原论文 Figure 4）。*

该图左侧为 HDTF，中间 Source 列上方为白发西装源身份，下方为空白间隔后再给出 CelebV 短发青年源身份，右侧为 CelebV。行自上而下为 AniTalker、Hallo、EchoMimic、Ditto、FLOAT 与 IMTalker，每行左右各 5 帧。原文的文字结论是其他方法或头动表情贫乏，或细粒度音节与唇动错位，或牙齿等高频细节失真，而 IMTalker 兼顾唇同步、表情丰富度与成像质量。需要点出的未胜出项是身份相似度，原文称该指标略低于 Ditto，原因是 Ditto 几乎只产生微小头动而该指标对姿态变化敏感，IMTalker 以更丰富的头动换取真实感，这是贯穿全文的核心代价。

音频侧的生成分工解释了唇同步与可控性的来源，音频特征来自预训练语音表征模型，6 维姿态参数来自三维人脸重建模型，眼球注视来自注视估计模型，各条件与时间步经各自线性层投影后逐元相加形成统一控制条件。主干为改进的扩散变换器，堆叠自注意力层并在每层后以帧级自适应层归一化注入控制条件，用该条件预测缩放与偏置以调制归一化后的特征，从而在建模时序依赖的同时实现逐帧控制。训练时把运动生成器参数化为向量场预测器，以流匹配目标学习从高斯先验到真实运动隐向量的直线向量场，音频、姿态与注视三类条件各自以 0.1 概率替换为空嵌入以支持无分类器引导。

推理与消融条件进一步限定了结论边界，推理时以欧拉数值求解器从 0 至 1 求解概率流常微分方程，并以引导尺度加权有条件与无条件预测之差以调节控制强度。运动生成器仅使用 VoxCeleb2 的视频与音频约 350 小时共 160,000 段视频，批大小为 256，在 4 张 NVIDIA A100 GPU 上训练约 2 天收敛，含 39M 可学习参数。消融显示音频单条件下 5 步、10 步与 50 步的唇同步差异不大而视频质量稳定，同时加入姿态与注视可显著改善视觉保真而对唇同步影响可忽略，身份自适应模块去除后跨身份外观明显退化，保留后身份与运动精度同步提升。

比较条件的阅读须严格对齐划分与指标方向，自我重演侧重像素级重建与图像质量，跨身份重演侧重身份相似度、表情距离、姿态距离与注视误差，音频驱动侧重分布距离、视频距离、同步置信与同步距离的联合权衡。同一划分与同一指标下须写明双方方法名与数值关系，阈值相等时的动作与检索融合的方向不得混淆，训练目标与推理方向亦须分开，多因素同变时不把合并趋势误读为逐组因果。

### 假设边界、部署缺口与复现前提

方法的隐含假设是运动与身份可在隐空间中先压缩再解耦，训练依赖同身份源与目标对的重建监督，跨身份泛化依赖距离一致性损失把个性化强度约束在等半径超球面上。该约束只保证风格化强度一致，并不保证身份信息被彻底清除，大姿态遮挡与极端表情下的残余泄漏仍是边界，原文未给出泄漏程度的量化分解。

部署条件尚未被充分验证，实时结论严格绑定 512 × 512 分辨率与 NVIDIA RTX 4090 GPU，输入为 256 × 256 而输出为 512 × 512，其他分辨率、CPU 与移动端、流式分块与前瞻缓存、首次出帧时延与长时间稳定性均未披露。多风格肖像在定性图中覆盖黑白、卡通与油画，但风格维度的定量鲁棒性与极端光照妆容下的表现不在评测范围内。

工程选型上隐式全局重渲染换掉了显式局部形变，以交叉注意力与稀疏重采样换取对非刚性运动的鲁棒性，代价是注意力设计与多尺度解码的复杂度。轻量流匹配生成器换掉了重型扩散像素建模，以低维运动隐向量序列建模换取少步数推理，代价是依赖外部音频姿态与注视估计器的质量，任一估计器漂移都会传导到口型与视线。

复现前提需区分三件事，训练数据规模与划分为渲染器约 660 小时与生成器约 350 小时，优化器与批大小及 4 天与 2 天耗时已在正文交代，评测需复刻 50 视频抽样、首帧为源与统一裁剪。原文称将发布代码与预训练模型，但所给材料未见可用性验证通过的链接，项目主页仅证明论文提及该地址，不能视为已公开，复现前应先确认权重与推理脚本的可达状态，并对照相同方法名与相同裁剪重新测量帧率与同步指标。额外需核对损失权重与采样步数的对应关系，多因素同变时不作单项归因，更换比较对象时须重算差值。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、帧长步长、码率与特征帧率，渲染器输入帧尺寸为 256 × 256，输出为 512 × 512，在 NVIDIA RTX 4090 GPU 上视频驱动 40 FPS 与音频驱动 42 FPS，未披露前瞻延迟、RTF 与显存占用。
- **训练与评测数据**：渲染器训练使用 VFHQ、VoxCeleb2 与 MultiTalk 合计约 660 小时 35,000 个片段，运动生成器仅用 VoxCeleb2 约 350 小时 160,000 个片段，评测在 HDTF 与 CelebV 各随机抽取 50 个视频并取首帧为源身份，视频驱动另用 CelebV、VFHQ 与 RAVDESS 做定性抽样。
- **算力与训练耗时**：两个阶段均在 4 张 NVIDIA A100 GPU 上训练，渲染器约 4 天收敛，运动生成器约 2 天收敛，推理速度在 NVIDIA RTX 4090 GPU 上测得，未披露训练与推理显存与单条时延。
- **核心超参数与配置**：优化器为 Adam，学习率 1×10-4，beta1 为 0.5，beta2 为 0.99，渲染器批大小为 16，生成器批大小为 256，渲染器参数量 124M，生成器参数量 39M，无分类器引导训练时各控制条件以概率 0.1 置空。
- **推理速度与部署开销**：渲染器加生成器共约 163M 可学习参数，在 512 × 512 分辨率下视频驱动 40 FPS 与音频驱动 42 FPS，对照 LivePortrait 为 20 FPS，未披露其他分辨率硬件下的延迟与吞吐。
- **开源产物与协议状态**：原文称将发布代码与预训练模型，所给材料未见完成可用性验证的下载链接，原文提及的项目主页本次未确认可达，尚不能视为代码权重数据已公开或系统可直接运行。
- **附录与补充材料要点**：所给材料未见附录

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：视频驱动 HDTF 自重演 PSNR28.458、SSIM0.899、LPIPS0.037、FID7.426 及跨重演 AED0.581 均居同表最优，超越 LivePortrait 等强基线。

- 核心优势：音频驱动 CelebV 侧 FID17.921、FVD200.592、Sync-C7.364、Sync-D7.832、CSIM0.814 均居同表最优，HDTF 侧 FVD143.623 低于 FLOAT 的 198.964 且 Sync-C7.711 高于 Hallo 的 7.497。

- 主要短板：HDTF 音频侧 Sync-D7.794 不如 Hallo 的 7.694，CSIM0.869 低于 Ditto 的 0.886，SSIM0.665 低于 Ditto 的 0.669，LPIPS0.141 高于 Hallo 的 0.137，未实现全面领先。

- 主要短板：全程未见人工主观 MOS 或 CMOS 或 ABX 及听众数，仅用 Sync 专家置信度与图像视频客观指标评价人类感知，主客观缺口未弥合。

- 主要短板：身份自适应消融仅有定性图而无定量数值，且损失权重 λ、运动潜维度 dz/df、稀疏 top-k 与引导尺度 w 均未披露，评测仅每集 50 条无统计不确定性。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 acmmm-2026 论文汇总](/audio-research-portal/posts/conference-acmmm-2026/)
