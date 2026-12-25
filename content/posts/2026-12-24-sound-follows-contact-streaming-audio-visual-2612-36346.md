---
title: "Sound Follows Contact: Streaming Audio-Visual Generation with Contact-Aware State Grounding"
date: 2026-12-24
draft: false
tags: [音视频生成, 可验证奖励强化学习, 基准测试, 流式处理, 音视频]
categories: [论文速递]
description: "流式刚性物体场景的主要失效是接触相位漂移，Tora-live 用紧凑混合状态、闭环修正和接触聚焦优化显著改善长时程接触时序，但多跳接触、严格物理守恒、实时性与公开复现仍受边界约束。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.36346"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "接触先于声音：流式音视频生成中的状态锚定"
paper_digest_original_title: "Sound Follows Contact: Streaming Audio-Visual Generation with Contact-Aware State Grounding"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.36346v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.36346v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.36346v1.pdf"
paper_digest_version_manifest_sha256: "c4661eea380f811b1a53e14f4af7fa9ab67291900b30ff34eca6c8e4f28f793f"
paper_digest_primary_task: "音视频生成"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-generation","label":"音视频生成"},{"facet":"method","id":"method.verifiable-reward-rl","label":"可验证奖励强化学习"},{"facet":"artifact","id":"artifact.benchmark","label":"基准测试"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"signal","id":"signal.audiovisual","label":"音视频"}]
paper_digest_primary_method: "可验证奖励强化学习"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "流式刚性物体场景的主要失效是接触相位漂移，Tora-live 用紧凑混合状态、闭环修正和接触聚焦优化显著改善长时程接触时序，但多跳接触、严格物理守恒、实时性与公开复现仍受边界约束。"
paper_digest_reader_sections: [{"heading":"接触相位漂移为何先于感知画质暴露","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"混合状态如何贯穿分块流式生成","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"从 1 s 分块追踪状态、潜变量与闭环修正","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"三阶段训练如何把接触约束写入生成器","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"ContactBench 上接触时序改善及其长度依赖","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"消融揭示状态内容、注入、修正与奖励的代价","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"多物体传播、复现前提与工程取舍","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Alibaba Cloud Computing"],"name":"Zhenghao Zhang"},{"affiliations":["Alibaba Cloud Computing"],"name":"Litao Li"},{"affiliations":["Alibaba Cloud Computing"],"name":"Tianyi Zeng"},{"affiliations":["Alibaba Cloud Computing"],"name":"Junchao Liao"},{"affiliations":["Alibaba Cloud Computing"],"name":"Zhichao Wei"},{"affiliations":["Alibaba Cloud Computing"],"name":"Ziying Zhang"},{"affiliations":["Institute of Software Chinese Academy of Sciences"],"name":"Wenwen Qiang"},{"affiliations":["Fudan University"],"name":"Siyu Zhu"},{"affiliations":["Alibaba Cloud Computing"],"name":"Long Qin"}]
paper_digest_abstract_sha256: "4d9ac8e5de62cc4404c0a96ac96bbb7a5ea58ce74f02181837c5997a4e188173"
paper_digest_sidecars: {"citation.bib":{"sha256":"9230be6c7f0c7e04e166299e8e84a487b1218b2d3739ea806410c346e39a874f","url":"/audio-research-portal/client/papers/2026-12-24/2612-36346/citation.bib"},"citation.json":{"sha256":"f45554b0230a02a7a762bd782a9a8030bf2ee7940c8b7315ed5d8ad705a166cb","url":"/audio-research-portal/client/papers/2026-12-24/2612-36346/citation.json"},"citation.ris":{"sha256":"a4f3d84adc9cce0df229e3f0da56e4fc983c2c5bead8bb053d73b05aed87eaa2","url":"/audio-research-portal/client/papers/2026-12-24/2612-36346/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e088d206d4d889922495f281f69fc03bf270269ebc75eb28d68f67d0498d8063","url":"/audio-research-portal/client/papers/2026-12-24/2612-36346/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "ad89e5154d94a08b695a52df8c3feb01dd20a4d46ddce1a380971d610974afd7"
paper_digest_api_reader_plan_sha256: "b09106bca9658bb1c9639b2415faae95755dac40667ce67a7f8988e954a0cee1"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "de805c97df01093a094662b81c54f3392ad24e1551e28ee5c3aba76221ccaa90"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "2a474d9f243d482881d3dc82f0539e76a8eb5996df1fe5eed4db82fc4ca158e0"
paper_digest_api_reader_author_count: 9
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d0d56b4db9645ddbd391a4f3ed93b4b7c2bb8ee5a430766bf375eebb583ce08f"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 接触先于声音：流式音视频生成中的状态锚定

> 英文题目：*[Sound Follows Contact: Streaming Audio-Visual Generation with Contact-Aware State Grounding](https://arxiv.org/abs/2612.36346v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频生成](/audio-research-portal/papers/?concept=task.av-generation)
- **研究方法**：[强化学习](/audio-research-portal/papers/?concept=method.reinforcement) → [可验证奖励强化学习](/audio-research-portal/papers/?concept=method.verifiable-reward-rl)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **信号**：[音视频](/audio-research-portal/papers/?concept=signal.audiovisual)
- **研究产物**：[基准测试](/audio-research-portal/papers/?concept=artifact.benchmark)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.3/10 | 技术严谨 7.1/10 | 实验充分 7.2/10 | 清晰度 5.6/10 | 影响力 6.8/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.2/10
>
> 发表/录用标记：ICLR 2027


## 👥 作者与机构

- Zhenghao Zhang：Alibaba Cloud Computing
- Litao Li：Alibaba Cloud Computing
- Tianyi Zeng：Alibaba Cloud Computing
- Junchao Liao：Alibaba Cloud Computing
- Zhichao Wei：Alibaba Cloud Computing
- Ziying Zhang：Alibaba Cloud Computing
- Wenwen Qiang：Institute of Software Chinese Academy of Sciences
- Siyu Zhu：Fudan University
- Long Qin：Alibaba Cloud Computing

## 📌 核心摘要

**问题与瓶颈：** 流式音视频生成需要在连续分块中同时合成画面与声音，而刚体撞击、弹跳、滚动等声音的起音时刻由可见接触决定。自回归分块会使运动误差跨块累积，造成声音延迟、漏发或伪起音，作者把这一失效概括为接触相位漂移。现有流式方法主要依靠因果蒸馏、历史上下文或跨模态注意力维持连续性，并未显式维护支配声音时刻的接触相位；因此在长时程中，接触时序可能比感知质量更早劣化。

**核心思路与方法架构：** 相对仅在分块潜变量间延续历史的 LTX-2.3†，Tora-live 增量加入一个十维接触感知混合状态，把主导运动物体的运动学与接触相位作为生成锚点，而不在流式循环中运行完整物理引擎。系统按 1 s 块生成，每块含 3 个视频潜帧和 25 个音频潜帧；状态按帧维护位置、速度、平面朝向、角速度、后向接触场和前向距接触时间。每块由两层、宽度 512 的 Transformer 预测动力学与接触参数，随后用二阶阻尼动力学、支撑面间隙、接触阶段判定及受速度衰减的恢复系数逐帧更新；生成后再从视频尾帧重新定位目标，仅对运动学通道作闭环融合并重建接触相位。当前状态经模态专属自适应归一化调制音视频潜特征，最近 2 个块的状态历史则经跨块注意力注入。训练末段冻结状态模块，以 Flow-GRPO 优化接触时序奖励与运动学一致性奖励之和。

**关键实验与核心代价：** 在 ContactBench 的 5 s 评测中，相对同数据训练的流式基线 LTX-2.3†，接触时刻误差（CTE↓）从 0.093 降至 0.072，漏接触率（MCR↓）从 0.232 降至 0.182，伪起音率（SOR↓）从 0.189 降至 0.158，音画对齐分数（FGAS↑）从 0.216 升至 0.243；TC 为 0.861，FAD 为 1.71。代价是单张 H100、480P 下 5 s 内容耗时由 7.4 s 增至 8.0 s，其中状态相关步骤合计 0.6 s。FVD 从 234.2 降至 221.5，但离线 LTX-2.3 的 218.8 仍更低。30 s 时，Tora-live 的 CTE 从 0.072 增至 0.121，LTX-2.3† 则从 0.093 增至 0.160。20 s 的 CFRO 分析显示，去掉运动学一致性项时，预定接触与检测起音在 0.2 s 内对齐的比例为 0.931，高于完整模型的 0.862，但 CTE、MCR 反而为 0.118、0.292，完整模型为 0.099、0.231。20 s 人工接触对齐比较中，对 LTX-2.3† 的选择比例为 65.4% 对 20.4%，对离线 LTX-2.3 为 67.9% 对 19.2%。

**适用边界与深读导览：** 结论主要成立于单个主导运动刚体、接触瞬态可辨且不含干扰语音或音乐的连续镜头。模型不建模多个未跟踪物体间的连续传力；在 30 个多物体场景中，仅涉及未跟踪物体接触的 CTE 为 0.131，对面基线 LTX-2.3† 为 0.134。它也不是严格三维物理引擎，不保证动量守恒或精确几何约束；8.0 s 生成 5 s 内容不构成实时处理。阅读时应重点核对前向距接触时间与后向接触场的分工、闭环纠正为何仅融合运动学通道，以及 CFRO 缺少运动学项时为何出现调度对齐升高而实际接触指标恶化的现象。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 接触相位漂移为何先于感知画质暴露

在刚性物体场景中，声音随接触状态出现：碰撞、反弹、滚动、刮擦触发相应声学事件；物体自由飞行时保持静音，接触瞬间出现起音，持续接触时摩擦声延续。流式音视频生成若只追求单块画面逼真、声音悦耳，就可能把发声时刻挪到接触前后，漏掉一次碰撞，或在无接触处凭空发声。论文把这种跨块累积的时序失效称为接触相位漂移。

漂移的根源在于自回归分块生成的条件结构。第 \(k\) 块视频和音频以先生成的块为条件，前一块里一次很小的运动偏移会改写下一块的接触计划，下一块又成为后一块的输入。因果蒸馏、滑动窗口或跨模态记忆维持了局部连续性和粗粒度同步，对决定发声时刻的接触相位却缺少显式建模，因此画面感知质量仍可能可接受，接触时序已经系统性偏移。

因此，关键输出除了 1 s 分块内的视频帧和音频波形，还包括何时应当发声的接触约束。输入是文本提示与初始视觉条件，模型同步生成后续画面与音频，音频由模型直接生成，无需从音频库检索现成音效。长时程中漏报、延迟和伪起音会越来越明显；论文观察到接触对齐比视觉感知质量更早、更快变坏，这是把问题从一般音画同步收窄到刚性物体接触的原因。

评测也必须围绕对象和时刻展开，在波形相似度之外检验接触时序。ContactBench 由 240 个超过 30 s 的真实片段组成，覆盖冲击、反弹、接触转换、摆动、滚动和刮擦六类；它限制单镜头、一个主要运动刚体和可辨识接触瞬态，并排除会遮住主要接触声的语音或音乐。这样，CTE、MCR、SOR 才能追问哪一次可见接触被声学起音跟上，错误发生在漏掉还是多余的一侧。

### 混合状态如何贯穿分块流式生成

方法在每个块中保持在线轻量状态，并在 LTX-2.3 上做四步分块因果蒸馏，得到使用相同数据与优化设置的流式基线 LTX-2.3†；Tora-live 再增加一个只跟踪主要运动物体的紧凑接触感知混合状态。这个状态同时保存短时运动与显式接触相位，并作为视频和音频的共同条件。

每个状态时刻是一个 10 维向量，包含位置与平移速度的动力学量、平面主方向与角速度，以及两类接触相位标量：向后看的接触场和向前看到达接触的倒计时。模型每块一次预测少量动态与接触参数，再以轻量二阶动力学和接触更新逐帧展开；这实现在线维护，同时保持比完整粒子求解或三维重建更低的延迟。

#### 当前状态、历史状态与闭环回路

状态在每块开始时先推演，接触相位构造与之交错，随后生成音视频；块末再从刚生成的视频末帧重新定位物体，得到观测状态，并只对运动学通道做加权修正。修正后的状态重建接触相位并初始化下一块；当前状态用于本块调制，最近两个已修正块的历史状态用于跨块注意力。

![原论文 Figure 2：Overview of Tora-live. A compact contact-aware state is maintained online as a contacttiming…](/audio-research-portal/images/papers/2612.36346/figure-2-ee708dba6575862a.png)

*论文图 2：Tora-live 推理结构：紧凑状态经推演与闭环修正后，分别调制视频和音频并读取短期历史（原论文 Figure 2）。*

架构图左侧框与右侧生成区说明了闭环方向：状态推演通过块末的重定位、加权修正与接触相位重建，与生成视频中的运动误差相连，并把修正结果送入下一块。右侧视频块和音频块各自接收当前状态与短期历史状态；同一接触状态按视频、音频时间线分别对齐后，当前状态调制与历史注意力可以同时约束两种模态。

### 从 1 s 分块追踪状态、潜变量与闭环修正

把一次生成取为 1 s 分块可以看清端到端数据流。原文规定每个同步块含 3 个视频潜变量时间帧和 25 个音频潜变量时间帧，块与块首尾相接；四步蒸馏解决的是块内生成，接触状态则按状态帧率独立推进。状态速度由差分得到，原文取 \(\Delta t=1/24\ \mathrm{s}\)，因此 1 s 块对应 24 个状态时刻；视频的 3 个与音频的 25 个时间帧属于潜变量时间轴，状态序列则按 24 帧/秒另行推进，三类量分别处理。

第 \(k\) 块开始前，分块参数预测器是一个两层 Transformer 编码器。它接收前一块视频潜表示、闭环修正得到的物体掩膜、前一块状态序列和文本提示嵌入，四类输入分别词元化并投影到宽度 512，输出动态参数与接触参数。视频潜表示按完整时空分辨率展平，末帧物体掩膜被面积重采样到同一空间网格；输入空间大小、词元数和各通道宽度原文未披露。

推断开头先用 SAM3 在第一帧分割主要运动物体，从掩膜得到质心、投影面积与主方向。初始位置写成 \(1/\sqrt{A}(u,v,f_0)\)，其中 \(A\) 为投影面积、\((u,v)\) 为相对光心的质心、\(f_0\) 为固定深度轴尺度；位置以物体表观直径 \(\sqrt{A}\) 为单位，速度按 1/24 s 差分，因此通道被归一化为无量纲量。由于单张首帧只提供位置与方向信息，初始平移、角速度先验由 Qwen3.5-Omni 根据首帧和文本提示预测，用户也可直接指定速度。

#### 接触边界、比较符与闭环融合

每个状态时刻的位置、平移速度、方向角和角速度由轻量二阶动力学推进：速度受块级驱动、线速度与角速度阻尼以及向块首状态回复的项控制。接触参数给出支撑边界偏移 \(d_k=\langle\bar p_{k-1,T},n_k\rangle-\rho_k\)，随后在每帧计算有符号间隙 \(\chi_{k,t}=\langle p_{k,t},n_k\rangle-d_k\)。相邻 2 帧的 \(\chi_{k,t}\) 变号即安排一次接触事件，向未来的到达接触时间 \(\tau_{k,t}\) 取最近未来事件并截断在 1.0 s。

原文先把法向速度绝对值除以参考速度 vref，并把切向速度的归一化量截到不超过 1，再以 \(\epsilon_h=0.10\)、\(\epsilon_n=0.15\)、\(\epsilon_t=0.40\) 和 vref = 2 分类。若 \(|\chi_{k,t}| < \epsilon_h\)、归一化法向速度小于 \(\epsilon_n\) 且归一化切向速度大于 \(\epsilon_t\)，判为持续接触；若前两项仍成立且归一化切向速度小于等于 \(\epsilon_t\)，判为停驻；其余为自由运动。前两项采用严格小于：间隙等于 0.10 或归一化法向速度等于 0.15 时，归入自由运动；切向速度等于 0.40 时满足停驻条件的“小于等于” 分支。

向后接触场取最近过去接触的指数衰减与持续接触时归一化切向速度二者的较大值，衰减时间常数为 \(T_0=0.15\ \mathrm{s}\)；前者保存残余影响，后者表示仍在持续的摩擦。到达计划接触且具有接近法向速度时，模型按有效恢复系数更新速度；有效系数等于块级恢复系数乘以不超过 1 的归一化法向速度，所以接近速度越低，反弹越弱，便于平滑进入持续接触或停驻。块末闭环融合写成 \(\bar s_{k,T}=(1-\lambda_{\mathrm{corr}})s_{k,T}+\lambda_{\mathrm{corr}}s^{\mathrm{obs}}_{k,T}\)，只作用于运动学通道，\(\lambda_{\mathrm{corr}}\in[0,1]\)，默认 0.3；若部分遮挡使边界处分割置信度不可靠，则临时取 0 并保留推演状态。

#### 潜变量对齐、注入与解码

展开得到的状态序列按视频、音频时间线分别对齐为当前状态条件 \(H^v_k\)、\(H^a_k\)，具体重采样与投影维度尚未公开。对模态 \(m\in\{v,a\}\)，当前状态经自适应归一化生成缩放与平移参数，作用于本块潜表示；随后当前潜表示再与最近 \(L=2\) 个块的历史状态条件做注意力，原文规定每隔 4 层注入一次。历史状态来自已经过闭环修正的块。原文未给出向量量化码本的使用说明，方法以连续潜表示处理；视频潜表示、音频潜表示的通道维度和投影矩阵尺寸也未披露。

生成器每块输出 3 个视频潜变量时间帧和 25 个音频潜变量时间帧，再由解码器形成 1 s 视频与音频波形。生成音频的采样率、声道数、量化位深、解码帧长以及音频潜变量的显式维度，原文均未给出。随后只解码并检查当前视频末帧，重新定位主要物体并抽取观测状态，送入上述运动学融合；观测状态方程只使用视频末帧重定位得到的运动学量，音频输出保留在联合生成支路中。

还要区分三个过程。状态推演沿物理正时间从块首走到块尾；四步调度中的数值顺序属于模型内部生成求解，物体运动方向仍按正时间推进；训练时沿计算图反传梯度用于更新参数，与生成时的运动方向属于不同过程。闭环修正通过加权融合把推演状态与生成视频观测相连，属于在线状态估计，独立于数据库检索相似轨迹；接触起音与可见接触由同一接触状态条件化后联合生成，在模型内部形成对应关系。

### 三阶段训练如何把接触约束写入生成器

为保证比较公平，LTX-2.3† 与 Tora-live 使用同一批训练数据和相同的基础优化设置。LTX-2.3† 先把因果学生模型回归到 3,000 条由教师模型采样的常微分方程轨迹，采用四步调度 \(\{1000,757,522,0\}\)、AdamW、学习率 0.0002、批大小 32，训练 8,000 步；再对教师模型做分布匹配，生成器学习率 0.00002，价值评估网络学习率 0.0000001，每次生成器更新配 5 次价值评估更新，批大小 32，梯度裁剪 1.0，训练 16,000 步。

#### 状态预训练与联合训练

第一阶段只初始化状态锚定模块，使用 Genesis 渲染的 60,000 个干净刚体片段。模拟器随机化物体形状、位姿、速度、支撑几何、光照和纹理，并给出精确的短时运动学与接触事件；监督同时施加在预测的分块参数和展开后的状态序列上，音视频骨干保持冻结。状态模块训练 30,000 步，学习率 0.00002，批大小 64。

真实视频的弱状态监督先由 Qwen3.5-Omni 找主要运动物体，再用 SAM3 跟踪并提取质心、投影面积与主方向。接触候选分别从视觉和音频提取，只保留两侧相交的事件：视觉侧取质心加速度峰值，显著度阈值为 3 倍中位数绝对偏差，至少间隔 3 帧，方向反转和间隙极小值作为补充；音频侧在 24 kHz、帧移 512 个采样点下提取起音。视觉候选只有在音频起音落在正负 80 ms 内才保留，相距不足 60 ms 的事件合并。

在随机抽查的 500 个训练片段上，这套弱标签流程识别出主要运动物体的比例为 88.4%，接触事件精确率为 92.4%、召回率为 79.8%。第二阶段从过滤后的 VGGSound、ACAV-100M 与 OpenVid1M 约 1,400,000 个片段中，联合训练状态模块与音视频生成器；原文使用 32 张 NVIDIA H100 GPU，状态模块学习率 0.000002，输入加标准差 0.02 的高斯扰动，以 0.1 概率丢弃状态通道，并沿用推断时的推演与修正流程。

#### 接触聚焦奖励与冻结边界

第三阶段冻结状态锚定模块，把它当作固定接触调度器，再训练生成器。每个提示从同一首帧生成 16 条自回归展开；冻结状态展开给出计划接触时刻，生成音频检测出起音时刻，二者做一对一匹配。时间奖励对匹配上的时间差取尺度为 \(\sigma_0=0.08\ \mathrm{s}\) 的指数奖励，并从计划接触数与起音数两侧归一后扣除漏报与多余起音，系数为 \(\eta=0.3\)。

时间奖励之外还需让声学事件对应真实可见接触，因此加入运动学一致性项：对每个块比较生成视频抽取的观测状态与冻结状态推演状态，取二者在运动学通道上的均方误差并加负号。总奖励的权重为 \(\alpha_{\mathrm{kin}}=0.2\)；运动学一致性项只比较运动学通道，接触相位通道保留在状态表示中。

![原论文 Figure 3：Overview of contact-focused rollout optimization (CFRO).](/audio-research-portal/images/papers/2612.36346/figure-3-ef3671fca383c2a5.png)

*论文图 3：接触聚焦优化目标：时间奖励约束计划接触与音频起音，运动学一致性约束生成后状态偏差（原论文 Figure 3）。*

概览图把目标分成两路：左路把计划接触与检测起音放在两条时间线上，匹配对得到时间奖励，蓝色与棕色三角分别标出缺失与多余起音；右路只比较各块的观测状态与推演状态。两路合起来约束的是声学起音既要在计划时刻附近，又要由生成画面中仍然成立的运动来支撑。

优化采用 Flow-GRPO。原文取 KL 系数 0.1、裁剪参数 0.2、学习率 0.000001，把总奖励截到 \([-2,2]\)，同一提示组内归一化优势，再训练 300 步。冻结边界因此很清楚：第一阶段音视频骨干保持冻结；第二阶段状态模块与生成器联合更新；第三阶段状态模块冻结，生成器继续按奖励更新。采样温度、随机种子以及第三阶段生成器是否全参数更新，原文未披露。状态推演本身始终沿物理正时间进行，奖励则在完整自条件展开之后计算。

### ContactBench 上接触时序改善及其长度依赖

主评测使用 240 个长度超过 30 s 的 ContactBench 片段，来源为 OpenVid1M 104 个、Pexels 88 个和作者自录 48 个。每个片段有一个提示、逐帧主要物体掩膜、经验证的状态轨迹、参考接触时刻和类别标签；3 名标注者检查画面与波形，1 至 2 帧内一致的时序标注意取中位数，无法消除歧义的片段被排除。训练集与评测集用原始来源编号或网址、DINOv2 视觉相似度 \(>0.85\) 与 CLAP 音频相似度 \(>0.80\) 做隔离；ContactBench 仅用于最终评测，调参和检查点选择保持独立。

感知质量使用越高越好的时序一致性 TC，以及越低越好的 FVD、FAD；音画特征对齐使用 CAV-MAE Sync 潜空间中的余弦相似度 FGAS，越高越好。接触侧先把检测到的起音一对一匹配到可见接触，匹配代价是在允许配对中最小化绝对时间差，允许范围为小于等于 0.2 s，超过 0.2 s 的代价先被屏蔽再用匈牙利算法求解。CTE 是匹配接触的平均绝对时间差，单位为秒，越低越好；MCR 是相对可见接触数的漏报比例，SOR 是相对生成起音数的多余比例，二者也是越低越好。评测阶段用更强的提取器并让 Qwen3.5-Omni 验证每个候选，相距在 60 ms 以内的事件合并。

边界行为也写得很明确：若某段参考可见接触数 \(N_c=0\) 且生成起音数 \(N_o=0\)，取 CTE = 0、MCR = SOR = 0；若 \(N_c=0\) 而 \(N_o>0\)，取 SOR = 1，并把 CTE、MCR 排除在平均之外；若 \(N_o=0\) 而 \(N_c>0\)，取 MCR = 1、CTE = 0.2 s，并排除 SOR；若两侧都非空却没有任何命中，则取 CTE = 0.2 s、MCR = SOR = 1。

所有指标先在单个片段内计算，再对片段取平均，因此这是片段级宏平均。CTE 在片段内有命中时先对命中对取平均，MCR 与 SOR 的分母分别是该片段的可见接触数和检测起音数；片段间等权，长片段中的更多事件保持同等片段权重，1,488 个接触事件按片段分组计算。与把 1,488 个接触事件合并后做事件级微平均相比，这里的权重落在片段上。

#### 5 s 主结果与感知代价

在 5 s 评测中，LTX-2.3† 的 CTE、MCR、SOR 分别为 0.093、0.232、0.189，Tora-live 降到 0.072、0.182、0.158；FGAS 从 0.216 升到 0.243，TC 从 0.836 升到 0.861，FAD 从 1.83 降到 1.71。Tora-live 的 FVD 为 221.5，也优于流式基线的 234.2；离线 LTX-2.3 的 218.8 低于 Tora-live 的 221.5，显示离线模型在这项上仍领先。

分块视频配音路线 LTX-2.3† + MMAudio 的局部接触时序较好，CTE 为 0.088；其 MCR、SOR 为 0.224、0.200，FGAS 为 0.212，TC 为 0.836，FAD 为 2.24，并有独立块合成带来的接缝与音色漂移。RealWonder + MMAudio 的 CTE 为 0.091，运行需 28.4 s，其中 14.3 s 用于前置三维场景重建，跨块音频漂移仍然存在。离线 LTX-2.3 的接触指标为 0.108、0.269、0.254，耗时 90 s；Tora-live 接触指标更好，但 FVD 略差。

Tora-live 的运行时间为 8.0 s，比 LTX-2.3† 的 7.4 s 多 0.6 s；OmniForcing 的运行时间更短，为 6.8 s，代价是接触与感知指标明显更差。0.6 s 增量由分割 0.36 s、状态抽取 0.04 s、闭环修正 0.02 s 和状态注入 0.18 s 组成，总计 0.6 s；该计时对应单张 H100 GPU、480P 下针对 5 s 片段完成，原文未报告首块延迟或实时吞吐。

#### 长时程展开与人工主观判断

从 5 s 延长到 30 s 时，LTX-2.3† 的 CTE 从 0.093 升到 0.160、MCR 从 0.232 升到 0.392、SOR 从 0.189 升到 0.316；Tora-live 分别为 0.072 到 0.121、0.182 到 0.276、0.158 到 0.234。FGAS 从 0.216 降到 0.171，而 Tora-live 从 0.243 降到 0.212；TC 从 0.836 降到 0.774，而 Tora-live 从 0.861 降到 0.816。到 20 s 时，离线 LTX-2.3 的 CTE、MCR 为 0.127、0.312，已优于流式基线的 0.132、0.338，而 Tora-live 的 0.099、0.231 仍更低。原文报告从 5 s 到 30 s，LTX-2.3† 的 CTE、MCR、SOR 分别增加 72%、69%、67%，而 \(1-\mathrm{TC}\) 只增加 38%；Tora-live 对应为 68%、52%、48% 对 32%，表明接触时序仍比感知不连续更脆弱，但漂移已部分受控。

人工比较在 20 s 生成上进行。每个对比中的两条样本使用同一首帧和提示，隐藏模型身份并随机化显示顺序；评价项目为视觉质量 VQ、音频质量 AQ、接触时序对齐 CTA 和总体偏好 OP。240 个提示分别对两个基线比较，共 480 对，每对由 8 名评价者选择胜、平、负，再按多数票汇总；这属于成对人工偏好评价，与 MOS 听测属于不同评测形式。

![原论文 Figure 8：Pairwise human evaluation at 20 s (%).](/audio-research-portal/images/papers/2612.36346/figure-8-31a9cff4f9be2f6e.png)

> **图片来源：** 原论文 PDF 第 18 页（含图 8）

*论文图 8：20 s 成对人工偏好：Tora-live 相对 LTX-2.3† 在视觉、音频、接触对齐和总体偏好上的胜负数（原论文 Figure 8）。*

图 8 含上下两面板：上面板为 Tora-live 对离线 LTX-2.3（净胜率 VQ +7.0、AQ +19.1、CTA +48.7、OP +28.3），下面板为 Tora-live 对 LTX-2.3†：负率、胜率、胜率减负率分别为 VQ 24.2%、55.8%、31.6，AQ 26.7%、53.3%、26.6，CTA 20.4%、65.4%、45.0，OP 22.9%、60.4%、37.5。在该子图四项中，CTA 胜率最高、负率最低；视觉与音频偏好也呈现正向净胜率。原文文字另报告对离线 LTX-2.3：VQ 胜率减负率为 7.0，AQ 为 19.1，CTA 为 48.7，OP 为 28.3；离线与流式两组数值分别对应图 8 的上面板和下面板，均已直接画在图中。

自动指标与多数 CTA 判断一致、并排除多数票为平局的比较后，FGAS 的一致率为 70.4%，CTE 为 87.2%，MCR 为 83.6%，SOR 为 81.2%。CTE 在此一致率上最高，显示它与人工接触对齐判断较一致；该结果衡量自动指标与人工判断的一致性，完整评估仍依赖人工听测。

#### 偏移场景与外部子集

在 83 个含旋转、部分遮挡或镜头运动的困难片段上，Tora-live 相对 LTX-2.3† 把 5 s 的 CTE 从 0.114 降到 0.080，MCR 从 0.264 降到 0.203，FGAS 从 0.197 升到 0.232。30 s 的抗遮挡与镜头运动结果只以定性展开展示，没有另报同口径数值；困难片段子集的统计应与全体 240 个片段均值分开解读。

在 VABench 的 47 个物理交互子集样本上，Tora-live 的 A-V Align 为 0.274，高于 LTX-2.3† 的 0.231 和离线 LTX-2.3 的 0.259；视觉、音频、视觉问答、音频问答分别为 4.524、4.368、0.746、0.772，基线对应 4.458、4.176、0.736、0.761。离线 LTX-2.3 的视觉 4.571 与问答 0.758、0.784 仍更高或相近。VABench 子集为 47 个样本且采用不同量纲，其结论用于补充 ContactBench 的接触时序结果。

### 消融揭示状态内容、注入、修正与奖励的代价

所有消融都在 20 s 的 ContactBench 生成上评测。参考配置是完整混合状态、当前状态调制与历史注意力同时启用、\(\lambda_{\mathrm{corr}}=0.3\)，但不加 CFRO；其 CTE、MCR、SOR 为 0.112、0.286、0.214，FGAS 为 0.211，TC 为 0.826，FVD 为 254.7，FAD 为 1.85。相较流式基线的 0.132、0.338、0.272、FGAS 0.185、TC 0.807、FVD 269.4、FAD 1.95，仅状态锚定就已经改善接触与感知质量，后续奖励优化在此基础继续带来提升。

#### 状态内容与注入方式

只用位置、平移速度、方向角和角速度的运动学状态时，CTE、MCR、SOR 为 0.129、0.324、0.268，接近基线。加入向后接触场后变为 0.119、0.292、0.230；加入到达接触倒计时后为 0.115、0.288、0.242；两者都加入才达到 0.112、0.286、0.214。向后场对降低多余起音更明显，向前的倒计时对降低平均时序误差更明显，二者互补并共同支撑完整状态。

只使用当前状态调制时，CTE、MCR、SOR 为 0.114、0.284、0.278，FGAS 0.195，TC 0.798；只使用历史注意力时为 0.124、0.302、0.226，FGAS 0.203，TC 0.822。调制单独使用时 MCR 0.284 略低于完整配置的 0.286，而 SOR、FGAS 与 TC 更弱，显示其只在单一指标上有局部优势；历史注意力单独使用时在跨块多余起音上较好，却损失块内接触时序。两者合用才在接触与感知间取得最佳整体平衡。

#### 闭环修正、模拟初始化与 CFRO

\(\lambda_{\mathrm{corr}}=0\) 的开环推演取得 CTE、MCR、SOR 0.130、0.306、0.260，FGAS 0.203，TC 0.813；\(\lambda_{\mathrm{corr}}=1\) 的硬替换变为 0.124、0.290、0.234，FGAS 0.197，TC 0.805。硬替换比开环更能压低三类接触误差，却损害对齐与感知连续性；开环在 FGAS、TC 上更好，接触时序误差偏高。默认 0.3 得到 0.112、0.286、0.214、FGAS 0.211、TC 0.826，是这组对照中的最佳整体折中。

去掉模拟初始化后，CTE、MCR、SOR、FGAS、TC、FVD、FAD 为 0.117、0.296、0.222、0.208、0.822、256.9、1.86，七项指标均略差于参考配置；随后加入 CFRO 得到 Tora-live 的 0.099、0.231、0.198、FGAS 0.222、TC 0.836。CFRO 主要压低 MCR，从参考的 0.286 降到 0.231，表明其作用集中在补回漏掉的接触响应；已有起音的时序调整则对应其他误差项。

#### 定性失效、奖励错配与误差分解

定性消融取一个 20 s 场景：三色排球在两面混凝土墙之间滚动并反复反弹。每行给出 6 张抽样画面与完整频谱，并分别去掉历史注意力、闭环修正或 CFRO；最下一行保留完整模型。

![原论文 Figure 5：Qualitative ablation on a long-range impact-and-rolling scene.](/audio-research-portal/images/papers/2612.36346/figure-5-669d702fafe1c9ee.png)

*论文图 5：20 s 排球反弹场景的定性消融：去掉历史注意力、闭环修正或 CFRO 后出现不同接触时序失效（原论文 Figure 5）。*

去掉历史注意力的行同时出现时序错误、缺失音频和多余音频标记，说明跨块状态记忆断开后，块间接续会失效；去掉闭环修正的行出现时序错误和多余音频，推演状态与已生成运动逐渐脱开；去掉 CFRO 的行也出现多余与时序错误，提前或虚假碰撞没有被奖励压住。完整模型一行保持三类错误标记空缺，频谱中的连续段也更容易衰减到静音；该结果属于单示例定性证据，20 s 消融均值仍是主要量化依据。

奖励项的必要性由另一组量化对照揭示。直接把 CFRO 加到无状态锚定的 LTX-2.3† 上，CTE 只从 0.132 降到 0.124，SOR 从 0.272 降到 0.240，MCR 几乎不动，从 0.338 到 0.335。保留状态锚定却去掉运动学一致性项时，计划接触被声学起音覆盖的时间表对齐率升到 0.931，高于完整目标的 0.862，但真实 CTE、MCR、SOR 反而从 0.099、0.231、0.198 恶化到 0.118、0.292、0.242。更高的计划对齐率因此显示奖励错配：模型按状态排定时刻硬触发声音，声学事件与画面接触开始脱开。加入权重 0.2 的运动学一致性把起音重新系到可见运动上。

Oracle 状态实验进一步分解误差来源。20 s 时，普通 Tora-live 的 CTE、MCR、SOR 为 0.099、0.231、0.198；改用人工验证状态轨迹的 Oracle 状态后降到 0.078、0.168、0.152；在音画本来同步的 ContactBench 参考录像上重跑同一提取流程则为 0.033、0.104、0.096。最后一组是含标注和事件提取噪声的测量下限，存在非零误差；Oracle 仍包含生成器与评测器误差。普通模型与 Oracle 之间的差值说明状态估计仍可改进，而 Oracle 与测量下限之间的差距说明基础生成器本身也贡献了明显时序误差。

### 多物体传播、复现前提与工程取舍

方法只为一个主要运动物体维护状态，这直接限制了多物体接触。原文另建 30 个 5 s 多物体场景，区分涉及被跟踪主物体的接触与只发生在其他物体之间的次级接触：Tora-live 的总 CTE、主物体 CTE、次级 CTE 分别为 0.097、0.083、0.131，流式基线为 0.118、0.111、0.134，离线 LTX-2.3 为 0.125、0.123、0.129。主物体上的优势很大，次级接触与流式基线的 0.134 相差仅 0.003，并高于离线模型的 0.129；多跳动量传递仍超出当前状态锚定的有效约束范围。

#### 多物体与外推边界

这种轻量状态被设计为时序锚，定位在轻量近似，与完整三维物理引擎的目标不同。严格机械能、动量守恒和精确三维几何约束的求解属于完整物理引擎的能力范围，本方法以轻量近似缓解跨块接触相位漂移，画面与声学真实性仍受基础生成骨干容量限制。它可以提前 1.0 s 标记计划接触并控制速度更新，未被建模物体之间的力传递链仍在该状态之外；未来需要多物体关系状态、交互图或接触链，原文也把这一点列为后续方向。

#### 评测、部署与复现边界

评测范围集中在单镜头、单主要运动刚体、无干扰语音与音乐的接触场景，因此其适用范围限于这些条件；对人群对话、音乐混响、多物体碰撞链或复杂遮挡的泛化尚未得到验证。ContactBench 有 240 个长片段和 1,488 个接触事件，人工成对评价只在 20 s 生成上进行；原文给出 480 对、每对 8 名评价者与多数票汇总，置信区间、显著性检验、评分者一致性统计和随机种子均未披露。接触指标在无人接触片段和零起音片段有专门边界规则，因此某些片段的均值分母会不同，阅读宏平均时需按片段口径理解这些均值。

弱标签流程也设定了训练上限。抽查 500 个训练片段时，主要物体识别率为 88.4%，接触事件精确率 92.4%、召回率 79.8%；训练标签来自视觉候选与正负 80 ms 内音频起音的交集，画面清楚但无声的接触会被漏掉，事件提取也会受声音影响。ContactBench 的人工标注虽以 1 至 2 帧一致性取中位数，仍可能残留数帧级时序误差。

部署成本方面，5 s 片段在单张 H100、480P 下需要 8.0 s，虽比离线 90 s 或 MOVA 837 s 低很多，却仍长于片段本身，且慢于 LTX-2.3† 的 7.4 s 与 OmniForcing 的 6.8 s。额外 0.6 s 主要花在分割与状态注入，闭环修正本身占比较小。原文对首块延迟、TTFA、RTF、单块流式缓存占用、显存、推理采样温度、随机种子和生成音频的原始采样率均未披露，相关实时性、随机性与波形规格在原文中缺少依据。

公开状态同样限制了复现。原文未列出作者代码、模型权重、ContactBench 下载地址或可直接运行系统，资源公开状态未见声明；提到的补充视频未附可核验链接。因此，复述方法、训练配置与已报数值仍有完整依据，开源实现、预训练检查点和一键运行环境则处于未确认状态。

在工程选型上，若目标是单主要物体、碰撞与反弹主导、可接受慢于实时的离线或准流式生成，接触状态以很小的每块开销把 CTE、MCR、SOR 和长时程稳定性同时推进一步，收益明确；若需求是多跳物体碰撞、严格物理守恒、实时首块输出或完整多模态人声场景，这套方法的假设与验证范围尚不覆盖这些需求。论文的证据支持接触时序锚定这一特定问题上的有效改进；通用物理世界模型仍超出其当前证据范围。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：流式生成使用 1 s 同步分块，每块含 3 个视频潜变量帧和 25 个音频潜变量帧；状态速度差分间隔为 1/24 s；弱监督音频起音检测以 24 kHz 采样、帧移 512 个采样点处理。生成音频的采样率、声道数与码率原文未披露。
- **训练与评测数据**：训练集约 1,400,000 个刚性物体相关片段，取自 VGGSound、ACAV-100M 和 OpenVid1M；状态预训练另用 60,000 个 Genesis 仿真片段；ContactBench 有 240 个超过 30 s 的真实片段，覆盖六类刚体运动。
- **算力与训练耗时**：第二阶段联合训练使用 32 张 NVIDIA H100 GPU；运行时长在单张 H100 GPU、480P 下按 5 s 片段测量；其余阶段的加速器数量、总耗时与推理显存原文未披露。
- **核心超参数与配置**：块长 1 s，含 3 个视频和 25 个音频潜变量帧；状态为 10 维，分块参数预测器为两层 Transformer、宽度 512；历史取最近 L=2 块，每隔 4 层注入；闭环默认 λcorr=0.3，接触阈值 0.10/0.15/0.40，T0=0.15 s，前瞻上限 1.0 s；阶段一训练 30,000 步、学习率 0.00002、批 64；阶段二状态学习率 0.000002、状态噪声 0.02、通道丢弃概率 0.1；CFRO 取 σ0=0.08 s、η=0.3、αkin=0.2、KL 系数 0.1、裁剪 0.2、学习率 0.000001，每个提示生成 16 条展开、训练 300 步。采样温度原文未披露。
- **推理速度与部署开销**：5 s 片段在单张 H100、480P 下耗时 8.0 s，较 LTX-2.3† 的 7.4 s 多 0.6 s；其中分割 0.36 s、状态抽取 0.04 s、闭环修正 0.02 s、状态注入 0.18 s。原文未报告首块延迟、TTFA、RTF、吞吐或显存。
- **开源产物与协议状态**：原文未给出作者代码、模型权重或 ContactBench 下载地址，也未声明存在可直接运行系统，因此不能由本文确认这些资源已公开。原文提到补充视频，但未提供可用链接。
- **附录与补充材料要点**：附录给出分块潜变量帧数、状态初始化与接触阈值、接触更新、三阶段训练、ContactBench 构造与数据隔离、事件匹配及指标边界条件，并报告 Oracle 状态、CFRO 误差分解、VABench 子集和多物体实验。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.36346v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：提出十维接触感知状态、逐帧间隙接触判定与仅运动学闭环纠正，机制直接对应流式生成中的接触相位漂移。

- 核心优势：5 s 相对流式 LTX-2.3†把 CTE 从 0.093 降至 0.072、MCR 从 0.232 降至 0.182 且 FGAS 升至 0.243，但 FVD 221.5 仍逊于离线 LTX-2.3 的 218.8。

- 核心优势：CFRO 去掉运动学一致性项时 SA 升至 0.931 而 CTE/MCR 恶化至 0.118/0.292，提供可核对的分组件对照证据。

- 主要短板：30 个多物体场景中未跟踪物体间 CTE 仅从 0.134 降至 0.131，说明单主导物体状态对链式传力场景增益有限。

- 主要短板：oracle 状态 CTE 0.078 仍高于同步参考录制下限 0.033，且 20 s 人工研究与 30 个多物体场景未见置信区间或显著性检验。

- 主要短板：未提供 ContactBench 获取地址、代码或第一方权重，核心产物开放无证据；该缺口仅在 openSource 维度计分。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-24 音频研究日报](/audio-research-portal/posts/2026-12-24/)
