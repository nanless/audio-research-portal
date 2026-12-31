---
title: "OR-Talk: Occlusion-Robust Lip Synchronization via Selective Appearance Transport"
date: 2026-12-30
draft: false
tags: [语音驱动人像视频生成, 多模态学习, 数据增强, 鲁棒性, 音视频]
categories: [论文速递]
description: "OR-Talk 把前景遮挡物的恢复改写成从身份分支到解码器的选择性外观搬运，并以姿态对齐但口型不同的成对身份条件抑制原口型泄漏，在遮挡鲁棒性上获利的同时仍依赖遮挡掩码、合成遮挡比例和额外第二阶段训练。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.46199"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "遮挡下的口型同步：用选择性外观搬运分开遮挡物与音频口型"
paper_digest_original_title: "OR-Talk: Occlusion-Robust Lip Synchronization via Selective Appearance Transport"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.46199v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.46199v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.46199v1.pdf"
paper_digest_version_manifest_sha256: "724f4d327c5d3422aad142faa81c6b5bc5e28766197d6b5f8e2119e520765b91"
paper_digest_primary_task: "语音驱动人像视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.talking-portrait","label":"语音驱动人像视频生成"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.augmentation","label":"数据增强"},{"facet":"research_focus","id":"research_focus.robustness","label":"鲁棒性"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 6.6
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "OR-Talk 把前景遮挡物的恢复改写成从身份分支到解码器的选择性外观搬运，并以姿态对齐但口型不同的成对身份条件抑制原口型泄漏，在遮挡鲁棒性上获利的同时仍依赖遮挡掩码、合成遮挡比例和额外第二阶段训练。"
paper_digest_reader_sections: [{"heading":"遮挡物保留与音频口型控制为什么会相互牵制","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"第一阶段学基础生成，第二阶段学选择性外观搬运","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 16 kHz 语音与两幅人脸到解码器输入","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"成对身份条件、冻结边界与五项训练目标","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"真实遮挡、参照帧重构与人工偏好的证据链","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"遮挡概率、OAT 与两阶段设计的收益和代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现条件与部署前仍需验证的项目","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["AiShiWeiLai AI Research, Beijing, China"],"name":"Zhiming Gao"},{"affiliations":["AiShiWeiLai AI Research, Beijing, China"],"name":"Zhupeng Jiang"},{"affiliations":["AiShiWeiLai AI Research, Beijing, China"],"name":"Yujing Ren"},{"affiliations":["AiShiWeiLai AI Research, Beijing, China"],"name":"Xinyi Jiang"},{"affiliations":["Jilin University, Changchun, China"],"name":"Wenzhu Yang"},{"affiliations":["South China University of Technology, Guangzhou, China"],"name":"Yujian Liu"},{"affiliations":["Northeastern University, Shenyang, China"],"name":"Peng Cao"},{"affiliations":["AiShiWeiLai AI Research, Beijing, China"],"name":"Xiaoli Liu"}]
paper_digest_abstract_sha256: "59f2a4ea2f2964ed7416826740f6757cce5ac23446b499f841b26532db673b6c"
paper_digest_sidecars: {"citation.bib":{"sha256":"b2ca2a7f6398a74bb841c37743f9978b41469858682521768801df0b0380d7fa","url":"/audio-research-portal/client/papers/2026-12-30/2612-46199/citation.bib"},"citation.json":{"sha256":"4d1f0c0b481d1acd383d3a1f8c30076d337627b5463daf5b04a4d85c089c99d6","url":"/audio-research-portal/client/papers/2026-12-30/2612-46199/citation.json"},"citation.ris":{"sha256":"f95e4ab75728f50a89b52b77f1bf0b53ac2535f9bd5f5c330ff8593d10550ee2","url":"/audio-research-portal/client/papers/2026-12-30/2612-46199/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"ea68fd83dd48ab07f3d019c7835b5e6d97bb0662988f231caf2b5f97202f7407","url":"/audio-research-portal/client/papers/2026-12-30/2612-46199/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "c4f240e334fe0e4a4725e467044a4d465e5cab8fad7896ee7d888e7e20a18fff"
paper_digest_api_reader_plan_sha256: "e06e725633394a2a4116df8edf6559183248c5e5e19684481485e324e270e3f4"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "aa633a89782afb41f9e169703f59e734e6036ce615d4448f5505d9f60551003f"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "667eacb5e4c6ff2e3f9c8c408f52f565d66a4e137c98850dd0fb73bb5553a108"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "c00cd301e50c12ebde900c93a909421f95d5f2520ce75e222c6dc78f3521238c"
paper_digest_api_reader_author_count: 8
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d847943efef43aea5e9cf432df85014191d8affb227ba0d02a9896842070f01d"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 遮挡下的口型同步：用选择性外观搬运分开遮挡物与音频口型

> 英文题目：*[OR-Talk: Occlusion-Robust Lip Synchronization via Selective Appearance Transport](https://arxiv.org/abs/2612.46199v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频驱动视频生成](/audio-research-portal/papers/?concept=task.audio-driven-video) → [语音驱动人像视频生成](/audio-research-portal/papers/?concept=task.talking-portrait)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[数据增强](/audio-research-portal/papers/?concept=method.augmentation)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究重点**：[鲁棒性](/audio-research-portal/papers/?concept=research_focus.robustness)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.6/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 5.0/10 | 工程/实践 5.0/10


## 👥 作者与机构

- Zhiming Gao：AiShiWeiLai AI Research, Beijing, China
- Zhupeng Jiang：AiShiWeiLai AI Research, Beijing, China
- Yujing Ren：AiShiWeiLai AI Research, Beijing, China
- Xinyi Jiang：AiShiWeiLai AI Research, Beijing, China
- Wenzhu Yang：Jilin University, Changchun, China
- Yujian Liu：South China University of Technology, Guangzhou, China
- Peng Cao：Northeastern University, Shenyang, China
- Xiaoli Liu：AiShiWeiLai AI Research, Beijing, China

## 📌 核心摘要

**问题与瓶颈：** 音频驱动口型同步需要按目标语音修改嘴部运动，同时保持人物身份、头姿和背景；手、麦克风等前景遮挡还要求遮挡物不被抹除或改色。直接迁移稠密身份特征可能泄露参考帧的旧嘴型，单纯依赖音频生成先验则常使遮挡物消失，因此遮挡外观保持与语音控制嘴型之间存在冲突。

**核心思路与方法架构：** OR-Talk 将遮挡物恢复视为局部选择性外观迁移，而非整张身份图的直接复制。系统分别编码身份图、遮住嘴部的头姿图和 16 kHz 语音，得到视觉与音频特征；自适应音频条件注入（Adaptive Audio Condition Injection，AACI）用局部卷积支路和全局池化支路产生 sigmoid 逐元素权重，以调节视觉结构与音频条件的融合。四级上采样解码器在身份跳跃连接之外加入遮挡自适应迁移（Occlusion Adaptive Transport，OAT）：仅在下半脸掩码为 1 的位置，由当前解码特征查询身份稠密特征上的若干形变采样点，以带熵正则的缩放点积形成 Softmax 权重并聚合成局部外观。为减少旧嘴型泄漏，第一阶段先学习身份、头姿和音频的基础控制；第二阶段用第一阶段模型生成同目标头姿但使用另一段语音音频的伪身份图，再以概率 ρ_occ = 0.06 对身份图、未遮嘴头姿图和监督帧施加同一位置的合成遮挡。实现细节说明第二阶段冻结基础模型、只优化 OAT 模块，推理使用第二阶段所得完整模型。

**关键实验与核心代价：** 在 HDTF 测试集上，按峰值信噪比（PSNR）↑、FID↓ 和 FVD↓ 对照，OR-Talk 的 PSNR 为 30.85 dB、FID 为 4.05、FVD 为 28.22，均优于 LatentSync 的 29.51 dB、5.91 和 60.64。同一 HDTF 测试集上，OR-Talk 的唇同步置信度指标 LSE-C（↑）为 9.20、唇同步误差指标 LSE-D（↓）为 5.91，前者低于 LatentSync 的 9.38，后者高于其 5.72，两项均不及 LatentSync。在基于 HDTF 的 50–100% 嘴部遮挡评测中，与 X-Dub 的 PSNR 24.36 dB、遮挡误差指标 OCC-E 9.98 相比，OR-Talk 的 PSNR 31.01 dB 更高、OCC-E 4.83 更低，相对 X-Dub 下降 51.6%。在相同遮挡评测下，完整 OR-Talk 的 FID 为 17.63、OCC-E 为 4.83；仅去掉 OAT、仍保留第二阶段遮挡增强的 OR-Talk w/o OAT 则分别为 28.98 和 7.20，按 FID↓ 与 OCC-E↓ 均差于完整模型。跳过第二阶段训练的 OR-Talk w/o Stage II 在相同遮挡评测下，FID 和 OCC-E 分别达到 90.26 与 27.14，而完整模型分别为 17.63 与 4.83，性能回落显著；该变体同时改动姿态对齐配对数据与遮挡增强，属于联合改动，不能隔离遮挡增强单项收益。在同样的基于 HDTF 的 50–100% 嘴部遮挡评测下改变训练遮挡概率，当 ρ_occ 从 0.06 提高到 1.00 时，PSNR 从 31.01 dB 升至 31.99 dB、OCC-E 从 4.83 降至 4.33，但嘴部关键点距离指标 LMD（↓）从 2.12 升至 2.49，即唇形准确性变差。在 CelebV-Text 的 25 个测试视频（包含遮挡与非遮挡情形）上，25 名受试者给出 750 次两两偏好判断；按总体视听质量，OR-Talk 对 LatentSync、X-Dub、KeySync 的偏好率依次为 70.4%、59.2%、56.0%。

**适用边界与深读导览：** 遮挡结论主要来自基于 HDTF 重构嘴部后加入合成遮挡的分组测试，以及仅含 10 个视频、2017 帧的真实场景自采数据；可见正文没有给出三个合成遮挡组的样本数，也未说明恰好 50% 覆盖时的分组规则。所给原文未见推理时延、吞吐或显存测量，因此不能由现有材料确认部署效率。深读时应重点核查 OAT 的区域内采样与掩码残差注入、第二阶段配对数据的防泄漏逻辑，以及“去掉 OAT 仍保留遮挡增强”时具体优化哪些参数；正文提到的损失权重敏感性分析未在可见证据中完整呈现，不宜据此复述具体结果。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 遮挡物保留与音频口型控制为什么会相互牵制

这里的任务是音频驱动口型同步：给定目标语音和原有肖像视频条件，只改变嘴部动作，使口型尽量跟随语音，同时保持人物身份与头部姿态。它输出视觉帧，音频在此充当控制信号；对语音方向的研究生而言，最终目标是生成尺寸为 3 × 256 × 256 的人脸图像。原文以两阶段训练把基础口型控制与遮挡恢复分开：第一阶段先建立身份、姿态和音频的条件分离，第二阶段冻结基础模型，只让新增搬运模块适应遮挡。这样，音频继续通过独立分支控制嘴形，遮挡恢复则围绕局部外观匹配展开。

当嘴前出现杯子、手或麦克风等前景遮挡物时，身份特征同时承载两类信息：遮挡物的纹理形状和参考画面中的原嘴型。稠密、细粒度的身份特征有利于恢复遮挡物，也会把参考嘴型带入生成过程，从而稀释目标音频对口型的控制。若把两类线索混在同一视觉特征里，网络难以判断哪些细节应保留、哪些应由音频重写。原文将这一张力概括为遮挡物外观保留与音频驱动口型控制之间的冲突。

两类常见处理各偏向一端：省略稠密身份特征时，解码器依靠视觉先验填补被遮住的下半脸，遮挡物容易消失或失去结构；直接送入身份特征时，原嘴部信息可能沿视觉捷径进入输出。原文对 X-Dub 的定位是采用生成式自举训练无掩码配音模型，并把 OR-Talk 的遮挡恢复表述为选择性的外观搬运，在需要的区域提取身份外观。OAT 不直接把整张身份特征送入解码器；它以当前解码器位置为查询，在身份密集特征上采样若干候选位置，比较查询与候选键的匹配程度，再加权汇总对应的值特征。采样只在掩码允许的下半脸区域内激活，因此外观搬运被限制在需要恢复的区域。

模型因此还接收遮住口部的头部姿态图和下半脸掩码。姿态图提供目标头部姿态与背景布局，遮住口部使姿态分支专注于姿态和背景；掩码标出允许接收身份分支细粒度外观的位置。头部姿态图与身份图分别承担姿态背景和外观来源，下半脸掩码既规定搬运范围，也提供与目标遮挡区域对齐的空间约束。关键问题转为：如何在允许区域内按需取出遮挡物相关特征，同时让音频继续决定嘴部形状。

### 第一阶段学基础生成，第二阶段学选择性外观搬运

与主要强化音画同步的基线相比，OR-Talk 将身份、头部姿态和音频分开编码，并加入两项遮挡设计。遮挡自适应搬运（Occlusion Adaptive Transport，OAT）在遮住的区域附近，从身份特征中采样若干位置的外观并加回解码器；第二阶段采用姿态对齐的配对身份条件，先用第一阶段模型生成具有目标头部姿态而口型不同的假身份图像，再叠加合成遮挡训练。自适应音频条件注入（AACI）负责在每个空间位置平衡视觉结构与音频动作。

为看清模块位置，下面先看整体架构，再沿具体输入追踪各分支的尺寸和去向。

![原论文 Figure 1：Overview of the OR-Talk.](/audio-research-portal/images/papers/2612.46199/figure-1-880af87871503867.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 1）

*论文图 1：整体架构与遮挡自适应搬运：音频、头部姿态和身份三路编码后在解码器中经掩码约束注入（原论文 Figure 1）。*

总览图上半部把音频、遮住口部的姿态图和身份图分别送入编码器，得到三组特征。身份与姿态先合并，再在 AACI 中与音频融合，进入四层上采样解码器。灰色实线表示第一阶段已有的路径，绿色虚线表示第二阶段接入的 OAT 路径。每个 OAT 接收当前解码特征、身份稠密特征和对应分辨率的下半脸掩码。下半部把一个 OAT 展开为查询与可变形采样、加权搬运、掩码引导残差融合三个连续动作，展示它如何只提取并融合需用的身份外观。

第一阶段函数写作 \(G_1(I_{\mathrm{id}}, I_m, A)\)，学习身份外观、头部姿态和音频口型的基础分离；第二阶段函数写作 \(G_2(I_{\mathrm{id}}, I_m, M, A)\)，额外接收下半脸掩码 \(M\)。第二阶段冻结第一阶段模型，只优化为遮挡鲁棒性引入的 OAT 模块。推理时直接使用第二阶段得到的完整模型，按原始身份图、姿态图、掩码和目标音频形成条件映射。

图示与公式给出一次前向生成一帧的条件映射。视频序列的逐帧拼接方式、缓存或前瞻窗口以及流式输入支持情况，留在后文的复现限制中说明。

### 从 16 kHz 语音与两幅人脸到解码器输入

#### 输入张量与 3 路编码

按原文的网络输入形状追踪尺寸：音频的梅尔谱输入为 1 × 80 × 16，姿态图和身份图均为 256 × 256 像素的人脸输入，姿态图预先遮住口部区域。原文给出以 16 kHz 重采样音频；下文按已披露的卷积阶段追踪特征图尺寸。

音频分支使用通道数依次为 32、64、128、256、512 的卷积块，其中 64 与 128 通道阶段对频率维下采样，得到 512 × 18 × 16，再经双线性插值变为 512 × 16 × 16 的音频特征 \(F_a\)。遮住口部的姿态图 \(I_m\) 输入尺寸为 3 × 256 × 256，经 7 级卷积得到 512 × 16 × 16 的姿态特征 \(F_m\)。身份图 \(I_{\mathrm{id}}\) 走同构编码器，输出 512 × 16 × 16 的全局身份特征，并保留四层跳连特征：64 × 128 × 128、128 × 64 × 64、256 × 32 × 32 和 512 × 16 × 16。卷积块采用分组归一化与 SiLU 激活。

#### 姿态与身份的合并以及音频自适应配比

姿态特征与全局身份特征先由合并模块形成统一视觉表示 \(F_v\)，空间尺寸为 16 × 16。此时音频与视觉分支落在同一空间网格上，可以逐位置配比。AACI 先计算两者的逐元素联合表示 \(F_{av}=F_v+F_a\)，再由双卷积局部分支和“全局平均池化加两层多层感知机” 的全局分支共同预测 \(w=\sigma(\Psi_{\mathrm{local}}(F_{av})+\Psi_{\mathrm{global}}(F_{av}))\)，其中 \(\sigma\) 为 S 形函数。

融合结果为 \(F_{\mathrm{fused}}=w\odot F_v+(1-w)\odot F_a\)。权重 \(w\) 随空间位置变化，是一个逐元素门控：某位置 \(w\) 接近 1 时更多保留视觉结构，接近 0 时更多采用音频表示。融合后的尺寸为 512 × 16 × 16，随后进入初始卷积和上采样解码阶段。

#### 解码层级与局部外观查询

解码器包含一个初始阶段、四个上采样阶段和输出模块。每 1 级上采样先把当前解码特征与相同空间尺寸的身份跳连特征拼接，再经转置卷积放大空间、压缩通道，尺寸依次为 512 × 16 × 16、512 × 32 × 32、256 × 64 × 64、128 × 128 × 128 和 64 × 256 × 256。每个上采样阶段在残差卷积之前放置一个 OAT，掩码相应缩放为 \(M^l\)。

在第 \(l\) 级，解码特征与身份稠密特征均记为 \(B \times C_l \times H_l \times W_l\)。位置满足 \(M_i^l=1\) 时，模型用 \(q_i^l=W_QF_{\mathrm{dec},i}^l\) 构造查询，并预测 \(R\) 个采样位移 \(\Delta p_{i,r}^l\)；\(R\) 是每个查询的候选数。每个位移在身份稠密特征图上给出候选源位置 \(p_i^l+\Delta p_{i,r}^l\)，并在该处读取键 \(k_{i,r}^l\) 和值 \(v_{i,r}^l\)。这里的检索指网络内部的局部可变形采样。掩码为 0 的位置直接保留原解码特征。

#### 权重归一化、加权求和与残差融合

查询与候选键的匹配代价写为 \(c_{i,r}^l=-(q_i^l)^{\top}k_{i,r}^l/\sqrt d\)，其中 \(d\) 为参与点积的查询维度。随后在 \(R\) 个候选上最小化“期望代价加熵正则” 的目标：\(\sum_r \pi_{i,r}c_{i,r}+\varepsilon\sum_r \pi_{i,r}\log \pi_{i,r}\)，约束是权重和为 1。其闭式解是对 \((q_i^l)^{\top}k_{i,r}^l/(\varepsilon\sqrt d)\) 在 \(R\) 个候选上做归一化指数运算，得到 \(\pi_{i,r}^{l*}\)。点积越大、代价越低，对应权重越高；熵系数 \(\varepsilon\) 越大，分配越接近均匀，\(\varepsilon\) 越小，权重越集中到少数高匹配候选。

权重确定后，先对采样值加权求和 \(\widetilde F_i^l=\sum_{r=1}^{R}\pi_{i,r}^{l*}v_{i,r}^l\)，再经输出投影 \(W_O^l\)，并以掩码控制残差注入：\(F_{\mathrm{out},i}^l=F_{\mathrm{dec},i}^l+M_i^lW_O^l\widetilde F_i^l\)。因此，采样与加权负责取出并组合候选身份外观，残差融合负责把该结果补充到解码特征；两部分分工明确。

### 成对身份条件、冻结边界与五项训练目标

#### 两阶段训练与配对遮挡构造

第一阶段训练基础口型同步模型，学习由身份图、遮住口部的姿态图和音频生成目标帧，此时网络包含基础编码器、AACI 与解码器。第二阶段冻结第一阶段模型，只优化新加入的 OAT 模块。训练时先用第一阶段模型合成 \(I_{\mathrm{id}}^{\mathrm{fake}}=G_1(I_{\mathrm{id}}, I_m, A')\)，其中 \(A'\) 取自目标音频的另一段；该假身份图保留目标头部姿态，并带有与当前目标音频不同的嘴部形状，为身份分支提供与目标口型错开的条件。若直接使用同一目标帧作为身份条件，身份图会暴露目标嘴形；这里通过更换音频片段来保留目标姿态而改变嘴形。

第二阶段再引入取值为 0 或 1 的随机指示量 \(z\)，按 \(\rho_{\mathrm{occ}}=0.06\) 的概率启用遮挡增强。\(z=1\) 时，同一个合成遮挡物以相同几何变换加到姿态对齐的假身份图与尚未遮住口部的姿态图上，再对后者施加下半脸掩码，并对监督真值帧施加同一遮挡；\(z=0\) 时保持无合成遮挡输入。遮挡物在身份输入、姿态输入和监督目标中的位置一致，模型由此学习把遮挡物外观搬到生成帧的对应区域。该概率只控制训练时启用遮挡分支的频率，推理时不需要生成假身份图或临时叠加遮挡。这里的假身份图和 \(A'\) 属于第二阶段训练数据构造，推理路径直接使用原始输入。

#### 特征融合与外观搬运

在进入解码器前，身份与姿态特征先合并为视觉表示 \(F_v\)，AACI 再结合音频特征 \(F_a\) 预测融合权重：先计算 \(F_{av}=F_v+F_a\)，由局部卷积分支与全局池化分支共同给出 \(w=\sigma(\Psi_{\mathrm{local}}(F_{av})+\Psi_{\mathrm{global}}(F_{av}))\)，再按 \(F_{\mathrm{fused}}=w\odot F_v+(1-w)\odot F_a\) 合并。融合结果随后送入分层解码器；每个上采样阶段的 OAT 都以当前解码器位置形成查询，在身份密集特征上采样候选键和值，用缩放内积 \(q_i^\top k_{i,r}/\sqrt d\) 经 Softmax 得到权重 \(\pi^*_{i,r}\)，对值特征加权求和，再将搬运结果经输出投影并按下半脸掩码作残差相加。这样，音频与视觉的权重决定整体条件，遮挡相关的外观则由局部查询和匹配单独送入对应位置。

#### 目标函数、训练设置与推理路径

总损失由五项加权组成：\(\mathcal L=0.92\mathcal L_1+1.0\mathcal L_p+20.0\mathcal L_m+0.04\mathcal L_g+0.04\mathcal L_s\)。\(\mathcal L_1\) 约束生成帧与真值帧的逐像素绝对差；\(\mathcal L_p\) 用预训练 VGG 特征约束整帧感知相似度；\(\mathcal L_m\) 针对嘴部区域计算感知差异；\(\mathcal L_g\) 是带谱归一化的对抗损失；\(\mathcal L_s\) 用 SyncNet 的视觉与音频编码余弦相似度鼓励口型与语音同步。嘴部感知项与同步项共同保证细节清晰和音频对应关系，像素项等其余部分维持整体重建。训练时按上述权重把五项相加后反向传播，更新对应阶段允许优化的参数。

训练采用 Adam 优化器，学习率 0.0001，批大小 4，硬件为两块 NVIDIA A800 GPU；音频重采样到 16 kHz，视频帧裁剪到人脸区域并缩放到 256 × 256。

推理路径是一次前向条件映射：输入原始身份图、遮住口部的姿态图、下半脸掩码和目标音频，经 3 路编码、AACI 融合和四个带 OAT 的上采样阶段输出一帧人脸。原始身份图提供外观来源，遮住口部的姿态图确定头部姿态与背景布局，音频特征决定嘴部运动，掩码限制身份外观的注入区域。从输入到输出的映射为单次前向调用，四个 OAT 层都在该调用内完成。

### 真实遮挡、参照帧重构与人工偏好的证据链

#### 遮挡测试口径与参照帧保真

评测使用以下方向：PSNR↑、SSIM↑、FID↓、FVD↓、LPIPS↓、CSIM↑、LSE-C↑、LSE-D↓、LMD↓ 与 OCC-E↓。其中 OCC-E 在遮挡掩码覆盖的像素上比较生成帧与真值，定义为 \(\mathrm{OCC-E}=\|M_{\mathrm{occ}}\odot(\hat I-I_{\mathrm{gt}})\|_2/\sqrt{\|M_{\mathrm{occ}}\|_1}\)，\(\hat I\)、\(I_{\mathrm{gt}}\) 的像素取值范围是 [0, 255]，\(M_{\mathrm{occ}}\) 会广播到三个颜色通道；数值越低表示遮挡区域越接近监督目标。常规评测使用 HDTF、LRS2、VoxCeleb2 各自留出的 90 个视频和 30 个 CelebV-HQ 视频；遮挡测试基于 HDTF 测试集，先重构参考帧的嘴部再叠加遮挡，按口部遮挡比例分为 0%、0–50% 和 50–100% 三档，原文在 50% 处将相邻标签相接，具体边界归类以原表分档为准。

![原论文 Figure 5：Examples of different mouth occlusion ratios.](/audio-research-portal/images/papers/2612.46199/figure-4-a615e45365b801c9.png)

*论文图 4：三种口部遮挡比例的示例：遮挡物从口部之外移到部分覆盖并最终覆盖整个口部（原论文 Figure 5）。*

三幅示例展示同一名说话人被杯子遮挡的不同程度：左幅杯子位于面部侧前方、口部之外的区域，对应 0% 口部遮挡；中幅杯子移入口部附近并遮住部分口部；右幅杯体位于正前方并完全覆盖口部，对应 50–100%。后两组用于观察前景遮挡物在生成帧中的保留、轮廓与纹理恢复。

为避免参考帧直接提供真值口型，评测先把原嘴部区域替换为重构结果，再比较完整画面与去掉嘴部区域后的画面。下面的原表给出重建参照帧的保真度。

| Evaluation Region | SSIM ↑ | L1 ↓ |
| --- | --- | --- |
| Full Face | 0.979 | 0.009 |
| w/o Mouth Region | 0.991 | 0.005 |

在参照帧上，完整画面的 SSIM 为 0.979、L1 为 0.009；去掉嘴部区域后分别为 0.991 和 0.005。重构改动主要位于嘴部，非嘴部差异很小，为降低口型泄漏提供构造层面的检查。

#### 真实遮挡视频上的定量表现

为检验真实场景，作者收集 10 个真实视频，共 2,017 帧，约 66.73% 含面部遮挡，并手工标注遮挡掩码，用于 OCC-E 等指标。下表比较 9 种方法的 FID、FVD 与 OCC-E。

| Method | FID↓ | FVD↓ | OCC-E↓ |
| --- | --- | --- | --- |
| Wav2Lip | 18.39 | 226.87 | 43.74 |
| DINet | 19.52 | 272.87 | 21.70 |
| IP-LAP | 14.74 | 112.91 | 20.00 |
| MuseTalk | 14.89 | 263.88 | 15.49 |
| VideoReTalking | 11.79 | 89.50 | 9.91 |
| LatentSync | 17.96 | 178.99 | 25.27 |
| X-Dub | 12.91 | 84.63 | 15.28 |
| KeySync | 15.70 | 128.56 | 12.32 |
| OR-Talk | 7.42 | 40.30 | 6.36 |

这组真实视频上，OR-Talk 三项指标均为所列方法中最低：FID 7.42、FVD 40.30、OCC-E 6.36。FID 与 OCC-E 的第二低值均来自 VideoReTalking，分别为 11.79 和 9.91。原文摘要还报告，在 50–100% 口部遮挡下相对 X-Dub 提高 PSNR 6.65 dB、降低 OCC-E 51.6%。这些是点估计；真实视频规模为 10 段，表内差距用于描述当前评测协议下的表现。

#### 定性画面对照与人工偏好

定量表之外，原文给出带遮挡的逐行定性对照，用于观察严重遮挡时遮挡物是否变形、消失或偏色。图组从左到右为去遮挡参考真值、各方法输出与带遮挡输入视频。

![原论文 Figure 2：Qualitative comparison under facial occlusions.](/audio-research-portal/images/papers/2612.46199/figure-2-948ba0560cf27f28.png)

> **图片来源：** 原论文 PDF 第 8 页（含图 2）

*论文图 2：面部遮挡下的定性对比：各行给出杯子、手和麦克风等遮挡示例（原论文 Figure 2）。*

白色杯子与麦克风等前景物较易辨认：OR-Talk 的杯口、杆状轮廓和颜色更接近最右列输入；若干对比方法在这些位置出现遮挡物残缺、颜色漂移或与脸部纹理混合。每行展示一个选定样例，总体统计由定量表给出。

人工评测使用 CelebV-Text 的 25 个测试视频，包含遮挡与非遮挡情形，由 25 名参与者比较 4 种方法的两两结果。每个方法对获得 125 次判断，6 个方法对合计 750 次判断；百分比的分母是相应方法对的 125 次判断，750 是合并总数。方法身份隐藏，左右顺序随机。

![原论文 Figure 8：Pairwise human preferences for overall audiovisual quality.](/audio-research-portal/images/papers/2612.46199/figure-7-349853d2c41aeef5.png)

*论文图 7：人工成对偏好的偏好率矩阵：行是更受偏好的方法，列是被比较的方法（原论文 Figure 8）。*

矩阵纵轴表示更受偏好的方法，横轴表示被比较方法。OR-Talk 相对 X-Dub、KeySync 和 LatentSync 的偏好率分别为 59.2%、56.0% 和 70.4%，其中相对 LatentSync 的优势最大。偏好视频同时覆盖遮挡与非遮挡情形。附录用 Bradley–Terry 模型拟合偏好并换算为以 1500 为中心的等级分，OR-Talk 为 1564.3；置信区间方法学见后文。

### 遮挡概率、OAT 与两阶段设计的收益和代价

消融实验集中在 50–100% 的重度口部遮挡，这一档直接检验“填出合理嘴部” 与“保住前景遮挡物” 的权衡。先考察第二阶段启用合成遮挡的概率 \(\rho_{\mathrm{occ}}\)：概率提高会增加模型见到的遮挡样本，同时改变音频口型训练所占比重。

| ρocc | OCC-E↓ | SSIM↑ | LMD↓ | PSNR↑ |
| --- | --- | --- | --- | --- |
| 0.02 | 5.54 | 0.95 | 2.15 | 30.77 |
| 0.04 | 5.24 | 0.95 | 2.07 | 31.16 |
| 0.06 | 4.83 | 0.95 | 2.12 | 31.01 |
| 0.08 | 5.42 | 0.95 | 2.19 | 31.07 |
| 0.10 | 5.21 | 0.95 | 2.23 | 31.10 |
| 0.30 | 4.82 | 0.95 | 2.16 | 31.56 |
| 0.60 | 4.61 | 0.95 | 2.26 | 31.89 |
| 1.00 | 4.33 | 0.96 | 2.49 | 31.99 |

表内趋势呈非单调变化。\(\rho_{\mathrm{occ}}\) 从 0.02 增到 0.06 时，OCC-E 由 5.54 降至 4.83；0.08 与 0.10 时分别回升为 5.42 与 5.21。PSNR 在 0.04 时达到 31.16，略高于默认 0.06 的 31.01。较大的 0.30、0.60 和 1.00 继续把 OCC-E 降到 4.82、4.61 和 4.33，其中 1.00 给出最高 PSNR 31.99、最高 SSIM 0.96，同时 LMD 由 0.04 的 2.07 增至 2.49。按列看，OCC-E 最低在 1.00，LMD 最低在 0.04；默认 0.06 的 OCC-E 为 4.83、LMD 为 2.12，位于遮挡重建与嘴部关键点误差的折中位置。工程选型可据此按首要指标取舍。

原文还比较训练结构。保持第二阶段遮挡增强并移除 OAT 时，FID 和 OCC-E 分别由完整模型的 17.63、4.83 变为 28.98、7.20；联合训练基础生成器与 OAT 时，FID 为 39.66、LMD 为 3.18；跳过第二阶段训练时，两项变为 90.26、27.14。结果支持 OAT 进一步改善遮挡恢复，也支持分阶段冻结保住基础口型能力。

上述变体之间存在联合改动：跳过第二阶段的变体同时移除姿态对齐配对数据和遮挡增强，联合训练变体还改用最接近头部姿态的参考帧。因而这些对照体现整套训练设计的组合效果。OAT 内部参数、掩码质量和不同参考帧策略的单独作用见后文限制说明。

### 适用边界、复现条件与部署前仍需验证的项目

#### 前提、数据与复现限制

这套方法的收益依赖几个前提。推理需要下半脸掩码 \(M\)：掩码是否覆盖要恢复的遮挡物、边界是否准确，会决定 OAT 在哪些查询位置启用局部传输，以及残差融合在哪些位置注入特征。原文没有系统考察掩码误差、自动分割失败或漏标的影响。其次，姿态对齐的假身份图由第一阶段模型生成；第一阶段若存在同步偏差、身份漂移或残留原口型，误差会传入第二阶段。训练与推理需要区分：第二阶段训练始终使用由第一阶段模型生成的假身份图，并由概率 \(\rho_{\mathrm{occ}}\) 决定是否对其与同姿态输入施加合成遮挡；推理时直接使用训练完成的第二阶段完整模型，无需生成假身份图或临时叠加遮挡。遮挡测试集先重构参考帧的口部以改变原口型，再叠加遮挡；正文没有定量诊断训练阶段假身份图中残余原口型的比例。

数据层面也有边界。重度遮挡实验主要采用合成遮挡，并基于重构口部的 HDTF 测试集；真实遮挡评测包含 10 个视频、2,017 帧，人工偏好研究使用 25 个视频、25 名参与者，共 750 次判断。偏好统计以 5,000 次重采样给出 95% 自助法置信区间，以反映估计的抽样波动；客观指标表没有对应误差条，也未报告各遮挡比例下的样本数、推理失败比例或跨帧汇总规则。因此，表内优势应理解为作者所选协议与数据上的点估计。

效率方面，引言把框架称为实时的生成对抗网络方案，正文没有给出参数量、乘加运算量、显存、每秒帧数、单帧时延或首帧延迟，也没有说明逐帧处理方式以及推理是否需要未来音频。音频工程部署需要在目标硬件上实测端到端时延、吞吐量，并把遮挡掩码的生成或标注时间计入流程。训练阶段依靠真值帧监督学习条件映射；推理阶段调用一次前向生成一帧，不含扩散模型的反向去噪链或按时间自回归步，视频序列的拼接、缓存与前瞻窗口仍属未公开的实现细节。

复现状态要区分三件事：代码是否可得、训练权重是否提供、给定数据和硬件上能否直接运行。所给材料未确认可归属作者且当前可用的代码、权重或数据链接，因此三者都不能据此确认。附录 E 给出了编码器和解码器的主要通道数与空间尺寸，足以看清主干结构；局部传输在每个查询位置采样多少个偏移 \(R\)、用于缩放点积的查询维度 \(d\) 的具体取值、熵正则系数 \(\varepsilon\) 的数值、训练步数、完整调度、判别器更新顺序和视频级推理方式仍缺少数值或说明。

#### 部署边界与选型建议

现有证据支持 OR-Talk 在需要保留前景遮挡物且能够提供下半脸掩码时作为候选方案。若首要目标是更低的遮挡误差，可参考较高 \(\rho_{\mathrm{occ}}\) 配置并接受 LMD 增加；若更重视口型关键点距离，则可参考 0.04 这类较低概率配置。具体选型仍应结合目标数据完成统计验证、时延测试与失败案例分析。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：音频重采样到 16 kHz 后转为梅尔谱，音频编码器输入尺寸为 1 × 80 × 16；视频帧裁剪并缩放到 256 × 256，输出为 3 × 256 × 256。原文未披露窗长、帧移、帧率、码率、声道数、前瞻窗口和 RTF，不能由 16 个时间位置反推恰好 1 秒。
- **训练与评测数据**：使用 HDTF、LRS2 和 VoxCeleb2 训练，并排除音画不同步、低分辨率或面部不完整的视频；每个数据集另随机留出 90 个视频评测，另有 30 个 CelebV-HQ 视频用于跨身份评测。遮挡测试集基于 HDTF 测试集构造；真实遮挡评测包含 10 个视频、2,017 帧，其中约 66.73% 含面部遮挡。
- **算力与训练耗时**：使用两块 NVIDIA A800 GPU 训练；原文未披露训练步数、轮数、总耗时、推理硬件或分阶段是否改用其他硬件。
- **核心超参数与配置**：采用 Adam 优化器，学习率 0.0001，批大小 4，解码器含 4 个 OAT 层；第二阶段冻结第一阶段模型并仅优化 OAT 模块；五项损失权重依次为 0.92、1.0、20.0、0.04、0.04；第二阶段训练使用概率 \(\rho_{\mathrm{occ}}\) 为 0.06 的随机替换与合成遮挡。局部传输中每个查询位置的偏移采样数 \(R\)、用于缩放点积的查询维度 \(d\)、熵正则系数 \(\varepsilon\) 的数值，以及训练步数和判别器更新安排均未披露。
- **推理速度与部署开销**：原文只在引言称其为实时的生成对抗网络框架，未报告参数量、MACs、显存、单帧时延、吞吐量、RTF 或首帧延迟；因此不能据此给出毫秒级实时结论。
- **开源产物与协议状态**：论文所给材料未确认可归属作者且当前可用的代码、权重或数据链接；使用公开数据集不等于作者发布实现，仅凭本文不能确认代码或训练权重是否公开，也不能认定系统可直接运行。
- **附录与补充材料要点**：附录 A 给出局部传输权重的归一化指数形式；附录 B 列出五类训练损失；附录 C 说明基于 HDTF 测试集重构口部后再叠加遮挡的构造；附录 D 含额外定性结果、AIGC-LipSync 样本和人工偏好统计；附录 E 给出编码器与解码器各层尺寸；附录 F 列出损失消融和权重敏感性。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.46199v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：在 HDTF、LRS2、VoxCeleb2 及 50–100% 遮挡组报告系统结果，严重遮挡下 PSNR 31.01 dB、OCC-E 4.83，较 X-Dub 24.36 dB 和 9.98 有明显优势。

- 核心优势：提出带形变采样、熵正则权重和下半脸掩码残差的 OAT；的 w/o OAT 对照显示完整模型 FID 17.63 对 28.98、OCC-E 4.83 对 7.20 更优。

- 核心优势：25 名受试者、750 次盲化成对偏好比较中，OR-Talk 对 LatentSync、X-Dub 和 KeySync 偏好率为 70.4%、59.2% 和 56.0%，提供真人主观支持。

- 主要短板：并非全指标领先：HDTF 上 LSE-C 9.20 低于 LatentSync 9.38、LSE-D 5.91 高于 5.72，VoxCeleb2 上 CSIM 与 LSE-C 也未胜出。

- 主要短板：AACI 缺少单独消融，Stage II 与参考帧选择存在联合改动，且 w/o OAT 保留第二阶段增强时的可训练参数与更新对象未说明，组件因果隔离不完整。

- 主要短板：合成遮挡三档样本量、类别分布和 50% 边界规则未报告，真实集仅 10 个视频、2017 帧，部分基线“Inference Failed”无失败率，且未给部署时延与显存。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-30 音频研究日报](/audio-research-portal/posts/2026-12-30/)
