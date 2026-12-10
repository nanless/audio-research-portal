---
title: "AVCache: Cross-Modal-Aware Diffusion Caching for Fast Audio-Video Generation"
date: 2026-12-09
draft: false
tags: [音视频生成, 动态计算与早退, 扩散模型, 多模态学习]
categories: [论文速递]
description: "针对双流音视频扩散模型中跨模态耦合使单模态缓存失效的问题， AVCache 以音频每步计算加视频按需复用并回注缓存残差在 LTX-2 上实现 2.28 倍加速且保持重建保真度与对齐最优，代价为约 8 GB 常驻显存与缺乏人工听测验证。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.11383"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "跨模态耦合感知的音视频联合扩散缓存加速"
paper_digest_original_title: "AVCache: Cross-Modal-Aware Diffusion Caching for Fast Audio-Video Generation"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.11383v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.11383v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.11383v1.pdf"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.dynamic-computation","label":"动态计算与早退"},{"facet":"method","id":"method.diffusion","label":"扩散模型"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "动态计算与早退"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对双流音视频扩散模型中跨模态耦合使单模态缓存失效的问题， AVCache 以音频每步计算加视频按需复用并回注缓存残差在 LTX-2 上实现 2.28 倍加速且保持重建保真度与对齐最优，代价为约 8 GB 常驻显存与缺乏人工听测验证。"
paper_digest_reader_sections: [{"heading":"双流强耦合与计算不对称使单模态缓存失效","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"三阶段异步流水线与跨模态补偿总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"卡尔曼漂移预测与耦合不变性构成的跳步判据","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"发声区定位与令牌级选择性重算","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"两种基座上的加速比与保真度权衡","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"组件消融与近似路径代价验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现核对与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Westlake University"],"name":"Jiahao Tian"},{"affiliations":["Shanghai Jiao Tong University"],"name":"Qingsong Xie"},{"affiliations":["Westlake University"],"name":"Zhifeng Li"},{"affiliations":["Westlake University"],"name":"Chi Zhang"}]
paper_digest_abstract_sha256: "9564fad1da1f9433344da53884fe7e58f57eaf632d63b60cb302ade3cebc925c"
paper_digest_sidecars: {"citation.bib":{"sha256":"e745cab8620bc2d0f9cdccd60d38f849ffe16f31f2f91a6cc4a76da39eace9c0","url":"/audio-research-portal/client/papers/2026-12-09/2612-11383/citation.bib"},"citation.json":{"sha256":"2b33abf78c7c1c0ba20290161c1c26eb1d5182637f788cfd76d60ac4261f3a81","url":"/audio-research-portal/client/papers/2026-12-09/2612-11383/citation.json"},"citation.ris":{"sha256":"e865ebd9ae8bbcad5be9ab0fc76f786c542b539eb86f703923e594e7835050e1","url":"/audio-research-portal/client/papers/2026-12-09/2612-11383/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"5bd4fa38fb59a2c6c0fb1ca1bbf8053c3ca6be145da0fc4b271277d2cc4b91c0","url":"/audio-research-portal/client/papers/2026-12-09/2612-11383/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "c6fba37e27288b318b44d769612663dc1a9c40438ae11bed60d8946fb606b7b3"
paper_digest_api_reader_plan_sha256: "efb6f7f679e5c5027f13e75c7fb1ccd73229c94a9a3bd6394779a99673ff4fd3"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "0ce551da25a38fc6888960d29c3964fbdaf43ed0dc3cfe890fa87775cad22f26"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "fe90f30be1621cfa9dfa70679cc282473608409644471e6b2c91f7a0b38fed36"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "5d0b2e3400a8f5f281e46e868ea02e72eb1bc14aae97103920423ebbfeda83cd"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "59cd7a10ce6a7b1299fa43a50f960aa8ad31bcc7eefc918c461fd26e2eec4fb0"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 跨模态耦合感知的音视频联合扩散缓存加速

> 英文题目：*[AVCache: Cross-Modal-Aware Diffusion Caching for Fast Audio-Video Generation](https://arxiv.org/abs/2612.11383v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)；[生成模型](/audio-research-portal/papers/?concept=method.generative) → [扩散模型](/audio-research-portal/papers/?concept=method.diffusion)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.7/10 | 技术严谨 6.6/10 | 实验充分 7.4/10 | 清晰度 7.0/10 | 影响力 6.5/10 | 开源 0.0/10 | 可复现 8.3/10 | 工程/实践 6.1/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Jiahao Tian：Westlake University
- Qingsong Xie：Shanghai Jiao Tong University
- Zhifeng Li：Westlake University
- Chi Zhang：Westlake University

## 📌 核心摘要

**问题与瓶颈：** 联合音视频生成要求由同一去噪过程同步输出视频与对应音效，输入为文本条件与两路独立高斯先验，输出为视频潜变量与音频潜变量。现有免训练扩散缓存沿单模态设计，直接复用于双流音视频扩散 Transformer (audio-video diffusion transformers, AV-DiTs) 时，一路的陈旧特征会经由逐层跨模态注意力注入另一路，形成单模态准则不可见的耦合误差。两路在 token 规模与轨迹稳定性上高度不对称，音频仅占单步延迟的 4.4% (LTX-2) 与 1.3% (Ovi)，视频在去噪中段平坦冗余而音频仍不稳定，统一跳步调度必然顾此失彼并损伤对齐。

**核心思路与方法架构：** 与共享单调度的单模态缓存基线相比，AVCache 的增量是只缓存视频并每步重算音频，同时在视频复用步直接相加缓存的视频到音频 (video-to-audio, V2A) 残差以保留视觉条件，全程不更新训练参数。单条样本沿流匹配轨迹前行，视频与音频潜变量并行积分，预热段保持全量同步计算，中段音频每步以约 9.7 ms 代价重算而视频由门控决定跳过或计算，末尾 2 步做精修。跳步门控结合在线卡尔曼滤波器 (Kalman filter) 对视频输出漂移的预测与跨模态耦合不变性 (Cross-Modal Coupling Invariance) 表格，后者经 8 个提示离线标定并按去噪时刻索引，在触发计算步仅重算 V2A 注意力定位的音视频关键 token 与速度变化最快的 token，其余复用缓存并保留旋转位置编码 (Rotary Position Embedding, RoPE) 的键值。

**关键实验与核心代价：** 在 600 个 JavisBench 抽样提示上，LTX-2 的 AVCache 以 11.58 s 对 26.41 s 实现 2.28× 加速，峰值信噪比 (Peak Signal-to-Noise Ratio, PSNR, 越高越好 ↑) 为 25.84 高于 MagCache 的 23.25，梅尔距离 (Mel distance, 越低越好 ↓) 为 0.719 低于 MagCache 的 2.075，同步分 JavisScore (越高越好 ↑) 为 0.196 高于 MagCache 的 0.186。Ovi 上以 52.8 s 对 129.8 s 实现 2.46× 加速，尺度不变信号失真比 (scale-invariant signal-to-distortion ratio, SI-SDR, 越高越好 ↑) 为 1.30 高于 MagCache 的 -2.66，去同步误差 (DeSync, 越低越好 ↓) 为 0.621 低于 MagCache 的 0.636。主导消融显示去掉 V2A 增量后梅尔距离从 0.719 变为 1.693，JavisScore 从 0.196 变为 0.186，证实视觉条件不可或缺。代价方面 LTX-2 峰值显存为 48.9 GB 高于原生模型的 40.8 GB，令牌级计算在步跳过之上带来 12% 的净增益，全部评测均为客观重建与对齐指标，未提供人工平均意见分 (Mean Opinion Score, MOS) 听测。

**适用边界与深读导览：** 结论依赖中段高冗余与 8 提示标定表格跨采样器、引导强度、分辨率与时长的稳定性，补充材料在有限配置扰动下验证了形状相关不低于 0.97，但未覆盖开放域长视频、强运动与多人声场景的失效模式。额外显存与 B300 GPU 实测条件限制了端侧与低显存部署的直接迁移，听感仍需对照客观指标谨慎解读。深读时可沿同一复用窗口追踪陈旧视频条件如何在音频流累积误差，以及门控权重与令牌预算如何把有限计算分配给高耦合时刻与发声区域。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 双流强耦合与计算不对称使单模态缓存失效

联合音频视频生成要求由文本条件同时合成高保真视频与同步音效，当前主流方案采用双流音频视频扩散变换器。音频潜变量与视频潜变量在统一流匹配时间表下并行去噪，每一步由双流主干联合预测两路速度场，并在每一层通过跨模态注意力交换信息。这种数十步完整双流前向反复执行导致推理延迟高企，成为影视制作与沉浸式交互落地的直接瓶颈，代表系统包括 LTX-2 与 Ovi 等。

面向单模态扩散模型的免训练缓存通过复用相邻步中间特征加速采样，其前提是单路轨迹平滑且误差判据可见。直接移植到双流结构会引发根本失效，一路的陈旧特征会被跨模态注入另一路，形成单模态判据完全看不见的耦合误差累积。同时两路在令牌规模与去噪动态稳定性上极不对称，统一跳步间隔必然牺牲其中一路，严重损害语义一致性与时间同步质量。

原文用延迟拆分与相对变化曲线揭示这种不对称，音频流仅占单步延迟的 4.4% 与 1.3% ，分别对应 LTX-2 与 Ovi ，视频流占据绝对主导。去噪中段视频变化平坦而高度冗余，音频依然不稳定，两端则共同快速变化，早期决定全局布局与时间结构锚点，后期细化细节。这一观测直接导出三阶段划分动机，早期必须同步计算，中段才具备跳过视频的冗余基础。

核心问题可形式化为免训练条件下的非对称缓存决策，输入为带噪音频潜变量、视频潜变量与文本条件，输出为去噪后的干净音视频。目标是在不重训练双流主干的前提下决定何时复用视频残差、如何让音频在视频复用步仍保持视觉条件，以及如何在令牌粒度进一步压缩计算。评测需同时考察视频重建保真度、音频重建保真度与语义一致性加同步性三类指标，而非单一模态质量。

### 三阶段异步流水线与跨模态补偿总览

为看清音频每步计算而视频按需复用的整体组织，先纵览预热、中间与精炼三阶段如何衔接。下图展示中间阶段音频分支常开、视频分支在漂移预测器控制下于复用与计算之间切换以及每层视频到音频残差的更新与复用路径，右下还给出关键令牌选择与误差门限构成，是理解后文 3 个组件位置的最佳入口。

[![原论文 Figure 2：Overview of AVCache. AVCache divides denoising into a warm-up stage, a middle stage with an…](https://arxiv.org/html/2612.11383v1/pipeline.png)](https://arxiv.org/html/2612.11383v1/pipeline.png)

*论文图 2：三阶段异步调度总览，音频常算视频按需复用并回注跨模态残差（原论文 Figure 2）。*

该总览表明去噪全程被划分为预热阶段、中间阶段与精炼阶段。预热阶段取前 20% 步骤共 8 步执行完全同步计算，用于稳定全局布局、初始化漂移状态并快照视频到音频注意力图。中间阶段是核心音频每步计算而视频复用由跨模态感知判据门控。精炼阶段保留最后 2 步全量计算以增强细节，另设最多连续复用 5 步即强制全量刷新的硬约束以防长期漂移。

以概念上的单步数据流为例，文本条件 \(c\) 与时间步 \(t\) 共同驱动双流主干，输入为音频潜变量与视频潜变量输出为两路速度预测。视频计算步会更新每层视频自注意力键值与视频到音频残差，复用步则直接复用缓存的视频残差并将残差逐层加回音频流。原文未披露采样率、帧率、通道数与令牌数的具体数值，因而此处仅保留模态、分支与缓存汇合点的结构关系而不虚构维度。

推理执行路径上音频开销几乎可忽略，单次全量前向约 330 ms 中音频流仅占 9.7 ms ，视频到音频注意力占 14.9 ms 。复用步跳过视频主干而保留音频全量，触发计算步则在全量与令牌级之间交替前者刷新键值缓存并为滤波器提供真实观测，后者仅重算发声关键与快速变化令牌。调度器本身每步仅为标量主机运算远小于 1 ms ，端到端加速已包含全部采集与重组开销。

### 卡尔曼漂移预测与耦合不变性构成的跳步判据

跳步判据的可靠性依赖于对视频输出变化的在线估计是否准确。下图从三个视角验证这一基础，左上显示输出输入变化比沿去噪轨迹平滑演化左下显示预测相对变化与真实相对变化在计算步与复用步上均紧密贴合，右侧代表性轨迹则表明预测曲线在中间门控区间全程跟踪真实曲线为后文建模提供了直接依据。

[![原论文 Figure 3：Input-output dynamics and Kalman prediction fidelity.](https://arxiv.org/html/2612.11383v1/kalman_io_fidelity.svg)](https://arxiv.org/html/2612.11383v1/kalman_io_fidelity.svg)

*论文图 3：输入输出比平滑性与卡尔曼预测对真实变化的跟踪效果（原论文 Figure 3）。*

该验证表明输出输入比具有局部稳定性适合用递归贝叶斯估计在线跟踪。方法将比值视为高斯随机游走潜状态以计算步观测到的比值作为含噪量测，过程噪声方差 \(Q\) 刻画比值惯性而量测噪声方差 \(R\) 刻画观测扰动。预热阶段全量计算提供无偏初始化并在每次全量后重置，中间阶段则递归预测输出变化并形成归一化误差其修正步骤如下式所示。

\[\hat{r}_{t\mid t}^{m}=\hat{r}_{t\mid t-1}^{m}+K_{t}^{m}\bigl(z_{t}^{m}-\hat{r}_{t|t-1}^{m}\bigr),\]

该修正的物理直觉是按不确定性加权融合预测与观测，增益大时偏向新观测而小时偏向历史状态。当过程噪声趋于 0 时轨迹被认为极平滑而几乎冻结状态，当量测噪声趋于 0 时则完全信任最新观测。估计的相对变化直接决定视频侧累积预算的增长速度预算越小越倾向复用。仅有视频侧漂移仍不足因为音频每步读取可能陈旧的视频潜变量，其误差集中于对齐敏感区音频到视频影响定义如下。

\[S_{t}^{a2v}=\frac{\Delta O_{t}^{a2v}}{\Delta O_{t}^{v}}.\]

该比值的物理含义是音频单独变化所引起的视频输出变化占视频总变化的比例，绝对分子随提示剧烈变化但比值本身仅由去噪时间步决定在中后期几乎与提示无关这就是跨模态耦合不变性。视频到音频方向同理在复用窗口取 5 步内按窗内平均定义耦合影响并离线用 8 个提示标定一次。结合预测的视频变化与音频实测变化即可估计双向耦合漂移，最终累积误差将三项求和并与门限比较。

\[\mathcal{E}_{acc}=\sum_{t\in(t_{1},t_{2}]}\mathcal{E}_{t}+\sum_{t\in(t_{1},t_{2}]}\mathcal{E}_{t}^{a2v}+\lambda_{v2a}\cdot\mathcal{E}_{acc}^{v2a},\]

该累积判据的直觉是高耦合步更快耗尽预算从而提前触发重算使视频到音频源及时刷新。设上次计算步为 \(t_{1}\) 当前步为 \(t_{2}\) 权重取 1.5 用于将音频侧相对误差映射到视频锚定的公共风险尺度，取 0 则门控完全看不见音频侧陈旧风险而取过大则在固定预算下过度偏向音频而忽略视频误差。部署中 LTX-2 取门限为 0.25 而 Ovi 取门限为 0.15 ，连续复用上限为 5 步门限增大则复用区间拉长而加速比上升质量平滑下降。

### 发声区定位与令牌级选择性重算

即使决定触发视频计算仍存在空间冗余发声主体的局部质量与音频的视觉条件主导了感知与对齐。下图用卡通双说话人示例展示视频到音频注意力的定位能力，在 0.6 s 时高响应聚集于左侧猫嘴部而在 2.3 s 时转移至右侧狗嘴部并与下方波形中的语音段对应，表明该注意力图可免学习地指出应优先重算的发声关键区。

[![原论文 Figure 5：V2A cross-attention localizes AV-critical tokens.](https://arxiv.org/html/2612.11383v1/v2a_attn.png)](https://arxiv.org/html/2612.11383v1/v2a_attn.png)

*论文图 5：视频到音频注意力在发声时刻聚集于猫与狗嘴部的定位示例（原论文 Figure 5）。*

方法在预热最后一步读取中间层集合内的视频到音频注意力图并在查询与层间平均得到每块视频令牌的发声关键分。部署中取第 20 块至第 32 块因其空间变异系数均值达 1.57 远高于他层 0.71 ，注意力质量集中而首尾层趋于均匀。另一路分数度量令牌速度输出的相对变化以捕捉时空冗余，二者归一化后取逐令牌最大值融合为重算优先级发声关键分 \(C_{i}\) 与速度分 \(A_{i}\) 的定义如下。

\[C_{i}=\frac{1}{\lvert\mathcal{L}\rvert\,N^{a}}\sum_{l\in\mathcal{L}}\sum_{q=1}^{N^{a}}\biggl[\mathrm{softmax}\biggl(\frac{Q^{a}_{l}\,(K^{v}_{l})^{\top}}{\sqrt{d}}\biggr)\biggr]_{q,i}.\]

该定义的直觉是被音频查询持续关注的视频令牌正是声音的视觉来源刷新它们既保护发声区细节又减少语义错位。当注意力均匀时关键分退化为平均值而选择退化为依赖运动，当视频静止时速度分很小而大量令牌可复用。融合后仅当两路分数均判定不重要时令牌才可复用给定复用重要性预算取 0.5 ，优化目标是在预算内最大化复用令牌数形式如下。

\[\max_{\mathcal{R}_{t}}\ \lvert\mathcal{R}_{t}\rvert\qquad\text{s.t.}\quad\sum_{i\in\mathcal{R}_{t}}u_{i}\leq\rho\sum_{i=1}^{N^{v}}u_{i}.\]

该预算约束问题的精确贪心解是将令牌按优先级升序排列并依次纳入复用集直至预算耗尽集中度高时复用多而分布分散时自动转密。实现上全量步缓存带原始旋转位置编码的视频自注意力键值复用步拼接完整键值序列供活跃查询使用，文本与跨模态注意力仅跑活跃令牌并同步刷新残差。为防缓存陈旧触发计算时在全量与令牌级之间交替，重要性打分约 18 ms 而采集重组约 29 ms 仍小于复用比为 0.5 时约 116 ms 的省算收益。

### 两种基座上的加速比与保真度权衡

评测采用 JavisBench 中 600 个提示覆盖全类别以重建保真度度量与原输出的接近程度而非绝对生成质量。视频侧报告 PSNR 与 LPIPS 等音频侧报告 Mel 距离等，对齐侧报告 AV-IB 与 JavisS 等效率侧报告延迟与加速比。为公平起见基线共享由视频误差门控的统一调度，触发计算配置与预热 20% 加最后 2 步精炼保持一致延迟均在 B300 上实测。下表为 LTX-2 与 Ovi 上的精简对照原文完整 Table 1（本精简表未列出）还包括 SSIM 与 MR-STFT 等列。

| Model | Video Fidelity PSNR ↑ | Video Fidelity LPIPS ↓ | Audio Fidelity Mel ↓ | AV Alignment AV-IB ↑ | AV Alignment JavisS. ↑ | Efficiency Lat. (s) ↓ | Efficiency Speedup ↑ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LTX-2 | – | – | – | 0.238 | 0.203 | 26.41 | 1.00× |
| + TeaCache | 20.23 | 0.226 | 2.149 | 0.213 | 0.181 | 12.79 | 2.07× |
| + MagCache | 23.25 | 0.178 | 2.075 | 0.216 | 0.186 | 11.80 | 2.24× |
| + TaylorSeer | 21.52 | 0.190 | 1.740 | 0.211 | 0.183 | 13.78 | 1.92× |
| + ToCa | 21.31 | 0.210 | 3.136 | 0.220 | 0.189 | 17.61 | 1.50× |
| + Ours (AVCache) | 25.84 | 0.119 | 0.719 | 0.224 | 0.196 | 11.58 | 2.28× |
| Ovi | – | – | – | 0.227 | 0.200 | 129.8 | 1.00× |
| + TeaCache | 16.75 | 0.391 | 3.793 | 0.216 | 0.189 | 69.3 | 1.87× |
| + MagCache | 26.02 | 0.113 | 1.285 | 0.221 | 0.197 | 53.9 | 2.41× |
| + TaylorSeer | 16.84 | 0.381 | 3.650 | 0.218 | 0.191 | 67.0 | 1.94× |
| + ToCa | 23.35 | 0.174 | 2.883 | 0.215 | 0.188 | 78.0 | 1.66× |
| + Ours (AVCache) | 29.06 | 0.084 | 0.551 | 0.227 | 0.201 | 52.8 | 2.46× |

在相近加速比下所展示列中 AVCache 取得缓存方法中最优并最接近原输出。LTX-2 上以 11.58 s 与 2.28 倍实现 25.84 的 PSNR 、 0.119 的 LPIPS 、 0.719 的 Mel 距离与 0.196 的 JavisS ， Ovi 上以 52.8 s 与 2.46 倍实现 29.06 的 PSNR 与 0.551 的 Mel 距离。下图将定量差异落到可视层面左侧为 LTX-2 人物讲话右侧为 Ovi 儿童架子鼓，每组自上而下为原输出与多种缓存及 AVCache 的视频帧与梅尔谱对照是检验发声区模糊与音画错位的直接入口。

[![原论文 Figure 6：Qualitative comparison between AVCache and baselines on LTX-2 and Ovi.](https://arxiv.org/html/2612.11383v1/quality_comp.png)](https://arxiv.org/html/2612.11383v1/quality_comp.png)

*论文图 6：两种基座上原输出与多种缓存的视频帧及梅尔谱并排对照（原论文 Figure 6）。*

该对照显示基线在发声区出现典型单模态盲缓存伪影人物嘴部与鼓面结构模糊或变形，梅尔谱上语音起始丢失或打击时刻偏离可见接触。AVCache 保持发声主体清晰并锁定音频事件与其视觉源输出在感知上最接近原输出。为检验跨主干泛化附录在 JavisDiT 上以 2.35 倍对齐延迟复跑主协议，下表为精简对照原文完整 Table S6（本精简表未列出）还包括 SSIM 与 SI-SDR 等列。

| Model | Video Fidelity PSNR ↑ | Video Fidelity LPIPS ↓ | Audio Fidelity Mel ↓ | AV Alignment AVH ↑ | AV Alignment JavisS. ↑ |
| --- | --- | --- | --- | --- | --- |
| JavisDiT (matched at 2.35×, fp32) | – | – | – | 0.221 | 0.195 |
| + TeaCache | 21.76 | 0.149 | 0.346 | 0.210 | 0.183 |
| + MagCache | 23.30 | 0.108 | 0.372 | 0.214 | 0.190 |
| + TaylorSeer | 22.30 | 0.123 | 0.255 | 0.206 | 0.184 |
| + ToCa | not portable (factored video attention) | not portable (factored video attention) | not portable (factored video attention) | not portable (factored video attention) | not portable (factored video attention) |
| + Ours (AVCache) | 26.04 | 0.084 | 0.186 | 0.221 | 0.197 |

JavisDiT 上 AVCache 以 26.04 的 PSNR 、 0.084 的 LPIPS 、 0.186 的 Mel 距离与 0.197 的 JavisS 全面领先同速基线，归一化耦合曲线在三主干间保持一致。必须指出结论成立依赖重建式评测与神经代理指标全文未报告人工听测的 MOS 或 ABX ，且个别对齐项并未超越原输出例如 LTX-2 上 AV-IB 为 0.224 低于原输出的 0.238 ， Ovi 上 AVH 在原文完整 Table 1（本精简表未列出）中为 0.232 略低于原输出的 0.233 。加速收益以常驻缓存为代价后文将量化该代价的边界。

### 组件消融与近似路径代价验证

为分离设计与算力预算的贡献消融在 LTX-2 上将多数变体调至 2.28 倍左右的相同加速比使质量差异仅反映判据与结构选择。考察维度覆盖异步调度、视频到音频增量、键值缓存替代、卡尔曼预测、耦合项、交替全量刷新与令牌级计算七组对照。下表为精简对照原文完整 Table 2（本精简表未列出）还包括 MR-STFT 列，阴影行即默认配置。

| Variant | Speedup ↑ | Video Fidelity PSNR ↑ | Video Fidelity LPIPS ↓ | Audio Fidelity Mel ↓ | AV Alignment AV-IB ↑ | AV Alignment JavisS. ↑ |
| --- | --- | --- | --- | --- | --- | --- |
| AVCache (full) | 2.28× | 25.84 | 0.119 | 0.719 | 0.224 | 0.196 |
| w/ synchronous audio | 2.30× | 24.06 | 0.166 | 1.091 | 0.219 | 0.189 |
| w/o V2A delta | 2.28× | 25.02 | 0.128 | 1.693 | 0.217 | 0.186 |
| w/ cached KV | 2.17× | 25.88 | 0.119 | 0.709 | 0.225 | 0.196 |
| w/o Kalman | 2.28× | 24.32 | 0.151 | 1.012 | 0.221 | 0.191 |
| w/o coupling terms | 2.28× | 25.09 | 0.137 | 0.901 | 0.218 | 0.190 |
| w/o interleaved full refresh | 2.81× | 19.97 | 0.342 | 2.013 | 0.208 | 0.180 |
| w/o token-level compute | 2.03× | 25.95 | 0.112 | 0.712 | 0.224 | 0.197 |

去掉异步而让音频跟随视频跳步几乎不提升速度却使 Mel 距离升至 1.091 而 JavisS 跌至 0.189 ，去掉视频到音频增量则 Mel 距离升至 1.693 而 AV-IB 跌至 0.217 ，证明缓存增量是保持视觉条件的关键。用键值常驻替代增量质量持平而速度由 2.28 倍跌至 2.17 倍且显存更高。用单模态启发式替代卡尔曼使 PSNR 由 25.84 跌至 24.32 ，去掉耦合项使 PSNR 跌至 25.09 而对齐同步下降。视频复用步的音频条件还存在 3 条可选路径对比下表在相同视频调度下仅切换该机制。

| V2A path | Cost Speedup↑ | Cost Mem (GB)↓ | Quality Mel↓ | Quality AV-IB↑ | Quality JavisS.↑ |
| --- | --- | --- | --- | --- | --- |
| No V2A | 2.28× | 48.8 | 1.693 | 0.217 | 0.186 |
| Stale KV | 2.17× | 53.7 | 0.709 | 0.225 | 0.196 |
| Frozen δ | 2.28× | 48.9 | 0.719 | 0.224 | 0.196 |

冻结增量与陈旧键值质量几乎相同 Mel 距离为 0.719 相比 0.709 而 AV-IB 为 0.224 相比 0.225 ，但前者以 2.28 倍与 48.9 GB 优于后者的 2.17 倍与 53.7 GB ，后者多出 4.8 GB 常驻且每复用步重跑查询投影与输出投影。去掉视频条件则 Mel 距离恶化至 1.693 而速度与显存几乎无节省证明视觉校正不可或缺。原文完整 Table S3（本精简表未列出）还包括 MR-STFT 列其趋势与 Mel 距离一致。

超参数扫参显示门限刻画速度质量前沿而复用比在宽区间不敏感，风险权重在 1.0 至 2.0 间稳定而取 0 则音频与对齐显著退化。具体而言门限由 0.10 升至 0.40 时加速比由 1.58 倍升至 2.59 倍而 PSNR 由 30.19 降至 23.87 ，复用比由 0.1 升至 0.9 时加速比仅由 2.08 倍升至 2.33 倍。去掉交替全量刷新虽达 2.81 倍但 PSNR 崩至 19.97 ，去掉令牌级则退至 2.03 倍而质量几乎不变表明令牌粒度以小质量代价换取额外加速。

### 假设边界、复现核对与工程选型建议

#### 标定适用边界与复用窗口

耦合不变性的标定在单配置下使用 8 个提示一次完成并按去噪时间步索引复用，附录以相同 8 个提示与固定随机种子逐项更换采样器、引导尺度、分辨率与视频长度后重新标定对照部署表。几何均值水平比偏离最大为 0.03 而形状相关系数不低于 0.97 ，两次互不重叠的同规模重标定也落在相近区间。该验证仍局限于 40 个采样步、2 比 3 画面与有限引导区间，尚未覆盖极端长视频、更高分辨率或全新采样器族，跨主干复用仍需谨慎。

最大复用窗取 5 步，窗内比值中位数由 0.33 缓降至 0.30 、 0.28 、 0.26 与 0.25 ，波动温和因而取窗内均值作为该时间步的耦合强度。超出该窗的稳定性原文未给出证据，连续复用上限同样取 5 步并在触限时强制全量计算以刷新观测。风险权重默认取 1.5 ，由视频与音频平均相对变化之比标定而来，在 1.0 至 2.0 区间表现平稳，取 0 则门控对音频侧陈旧视条件盲视，取 3.0 则在固定预算下过度倾斜而两类质量同步回落。

#### 开销台账与失效模式

代价侧常驻缓存使 LTX-2 峰值显存由原输出的 40.8 GB 升至 48.9 GB ，其中视频自注意力键值占主导，视频到音频增量与块输出缓存只占剩余部分。关闭令牌级计算可回落至 41.6 GB ，但加速比由 2.28 倍损失约 11% 至 2.03 倍，因而令牌级是显存与速度之间的可选折中。改存视频键值而非冻结增量会再多占 4.8 GB 且加速比回落至 2.17 倍，质量却无可见增益。

延迟台账表明全量前向约 330 ms ，其中视频到音频注意约 14.9 ms ，音频到视频注意约 15.1 ms ，完整音频流约 9.7 ms ，卡尔曼更新与门控远小于 1 ms 。令牌步另收重要性打分约 18 ms 与行采集重组约 29 ms ，键值重组仅占去噪循环的 0.19% ，而复用比取 0.5 时省算约 116 ms ，端到端加速已含全部开销。音频每步重算几乎不增加负担，这正是异步调度的前提。

失效模式清晰，取消交替全量刷新而全部采用令牌级计算会使速度升至 2.81 倍，但 PSNR 跌至 19.97 而 LPIPS 升至 0.342 ，音频距离与一致性同步恶化。门限由 0.10 升至 0.40 时加速比由 1.58 倍单调升至 2.59 倍而质量平滑下滑，复用比由 0.1 升至 0.9 时变化相对平缓。预热取 4 步、 8 步与 12 步分别对应 10% 、 20% 与 30% ，过短会使状态初始化与显著性快照落入湍流区，过长则直接压缩可跳过区间，部署取 20% 是兼顾之选。评测亦无方差与听测置信区间。

#### 执行顺序、复现步骤与资源说明

执行顺序分为 3 段，前 20% 为预热而末尾两步为精修，中间门控段承担全部加速。预热保持双流同步全量计算，既为漂移状态提供无偏初始化，也为显著性提供最后预热步的快照。门控段音频每步重算而视频按累计误差决定跳过或计算，触发计算时全量与令牌级交替出现以刷新键值并为滤波器补充真值观测，连续复用触及 5 步则强制全量刷新。

令牌级在计算步只刷新两类行，一类是由音频查询对视频键的注意质量决定的发声区，取中间层集合平均后的显著性，另一类是速度输出相对变化最大的快速行。两者分别归一化为占比后取逐行最大值作为优先级，复用集的总优先级质量不超过占比 0.5 ，按优先级由低到高贪心生长即得最长可行复用前缀。视频自注意拼接带有原始旋转位置编码的缓存键值，文本与跨模态注意只走活跃行，冻结增量亦在令牌步同步刷新。

该设计在第三个主干上同样成立，耦合曲线经 8 个提示标定即贴近 100 个提示均值，归一化形态在三套主干间保持一致。在 2.35 倍对齐速度下发声区质量、音频距离与一致性均领先同速对照，而基于因子化视频注意的令牌对照因无法取子集而缺席。主表在 LTX-2 上以 2.28 倍取得 PSNR 25.84 与 LPIPS 0.119 ，在 Ovi 上以 2.46 倍取得 PSNR 29.06 与 LPIPS 0.084 ，对齐指标最接近原输出。

噪声参数在部署值附近并不敏感，过程方差取 0.005 时质量略升而速度回落至 2.12 倍，观测方差取 0.005 时速度升至 2.32 倍而质量略降。仅用视频漂移门控最弱，分别加入音频到视频与视频到音频项后逐步改善，两项齐备时音频距离由 0.901 降至 0.719 而一致性同步回升，说明耦合项把对齐风险转化为更早的重算。

复现时方法本身无模型训练阶段，冻结双流主干而仅需离线标定耦合表，耗时为数个 GPU 分钟并分摊到后续推理。需准备 LTX-2 、 Ovi 或 JavisDiT 主干权重并按模型设置门限为 0.25 或 0.15 ，复用比固定为 0.5 而过程与观测噪声方差均取 0.05 ，预热取前 20% 而末尾保留两步精修，连续复用上限取 5 步。代码、模型权重与数据的公开情况尚无法确认，复现应以原文超参与 B300 单卡实测为准。工程上显存受限可关闭令牌级，对齐敏感则需要保留冻结增量与耦合项并在 1.0 至 2.0 间取风险权重。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、声道数、码率与视频帧率，部署设置为 40 个去噪步，前 20% 为预热共 8 步，最后 2 步为精炼，最大连续复用为 5 步，单次全量前向约 330 ms 。
- **训练与评测数据**：免训练加速无需训练数据，耦合表用 8 个提示离线标定一次，评测用 JavisBench 中 600 个提示覆盖全类别，另在 LTX-2 、 Ovi 与 JavisDiT 三条主干上验证，校准提示与评测提示不重叠。
- **算力与训练耗时**：延迟均在 B300 上实测，附录明确为单张 B300 ，全量前向约 330 ms ，耦合标定仅需数个 GPU 分钟并分摊到后续推理。
- **核心超参数与配置**：预热取前 20% ，精炼保留最后 2 步， LTX-2 门限为 0.25 ， Ovi 门限为 0.15 ，令牌复用比为 0.5 ，过程与量测噪声方差均为 0.05 ，风险权重为 1.5 ，复用窗取 5 步。
- **推理速度与部署开销**：LTX-2 由 26.41 s 降至 11.58 s 达 2.28 倍， Ovi 由 129.8 s 降至 52.8 s 达 2.46 倍，峰值显存由 40.8 GB 升至 48.9 GB ，关闭令牌级回落至 41.6 GB 但加速比退至 2.03 倍。
- **开源产物与协议状态**：原文未给出经校验可用的代码、权重或数据下载链接，本次证据中未发现可用资源，无法确认是否公开，复现需自行准备主干权重与评测提示。
- **附录与补充材料要点**：附录给出卡尔曼递推证明与初始化重置，耦合表在采样器、引导尺度、分辨率与长度变化下水平偏离最大为 0.03 ，视频到音频增量与陈旧键值对比，风险权重与预热长度扫参，以及 JavisDiT 上的泛化对照。

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.11383v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：LTX-2 上 2.28×加速下 PSNR 25.84、Mel 0.719、JavisScore 0.196 均优于 MagCache 等四基线，Ovi 上 2.46×加速同样领先，虽 LTX-2 上 AVHScore 0.221 略低于 ToCa 的 0.222 但其余所列指标均占优。

- 核心优势：同预算直接消融显示去掉 V2A 增量后 Mel 从 0.719 恶化至 1.693 且 JavisScore 降至 0.186，去掉卡尔曼与耦合项亦同步退化，证实各组件因果贡献。

- 主要短板：全部听感结论依赖 Mel 距离与 AV-IB、JavisScore、DeSync 等客观代理指标，未提供人工 MOS、CMOS 或 ABX 听测，宣称感知近无损缺乏真人盲测支撑。

- 主要短板：LTX-2 峰值显存从 40.8 GB 增至 48.9 GB，关闭令牌级仍需 41.6 GB，B300 单卡实测条件限制低显存与端侧直接迁移。

- 主要短板：耦合表格与 AV 关键图分别冻结于 8 提示离线标定与预热末步快照，开放域转场与新发声体进入时稳定性验证不足。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
