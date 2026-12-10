---
title: "OmniVol: Cross-Modal Budget Allocation for Omni-LLMs"
date: 2026-12-09
draft: false
tags: [音视频理解, 信号处理, 流式处理, 高效推理]
categories: [论文速递]
description: "OmniVol 针对全模态大模型在编码器前分配双流输入预算这一核心问题，提出语音优先预留加跨模态最大体积贪心选择的免训练方法，在三个主干与三个视听基准上各预算平均准确率最高且优势随预算收紧而扩大，代价为依赖语音检测精度与粗粒度共享空间并需标定阈值与池化强度。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.12505"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "OmniVol 跨模态预算分配实现高效全模态推理"
paper_digest_original_title: "OmniVol: Cross-Modal Budget Allocation for Omni-LLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.12505v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.12505v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.12505v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.signal-processing","label":"信号处理"},{"facet":"setting","id":"setting.streaming","label":"流式处理"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"}]
paper_digest_primary_method: "信号处理"
paper_digest_score: 6.9
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "OmniVol 针对全模态大模型在编码器前分配双流输入预算这一核心问题，提出语音优先预留加跨模态最大体积贪心选择的免训练方法，在三个主干与三个视听基准上各预算平均准确率最高且优势随预算收紧而扩大，代价为依赖语音检测精度与粗粒度共享空间并需标定阈值与池化强度。"
paper_digest_reader_sections: [{"heading":"双流同计时不同价：编码器前预算分配为何不能照搬选帧","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"OmniVol 全览：编码器前过滤与两阶段共享预算竞争","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"第一阶段语音优先保留：检测、预留与平均池化压缩","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"第二阶段跨模态最大体积：共享空间与残差贪心","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"主结果：在三个预算下平均最高但单项存在例外","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"阶段消融、在线因果选择与效率测量","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、复现前提与工程选型建议","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Meta","KAIST"],"name":"Chaeyoung Jung"},{"affiliations":["Meta"],"name":"Teja Gollapudi"},{"affiliations":["Meta"],"name":"Renjie Tao"},{"affiliations":["Meta"],"name":"Siddhant Arora"},{"affiliations":["Meta"],"name":"Kai Sun"},{"affiliations":["Meta"],"name":"Xin Luna Dong"},{"affiliations":["Meta"],"name":"Seungwhan Moon"},{"affiliations":["Meta"],"name":"Haibin Wu"},{"affiliations":["KAIST"],"name":"Joon Son Chung"},{"affiliations":["Meta"],"name":"Anuj Kumar"},{"affiliations":["Meta"],"name":"Ahmed Aly"},{"affiliations":["Meta"],"name":"Yue Liu"},{"affiliations":["Meta"],"name":"Zhaojiang Lin"}]
paper_digest_abstract_sha256: "54c97ee00a83680abe0efb74d789e0eaa294dc4933631027f96ab4d084d66957"
paper_digest_sidecars: {"citation.bib":{"sha256":"2ab6eb3e08046ee8e4d588ffbcc814d80dd5cef959ed49acae7be384eb3e2ffe","url":"/audio-research-portal/client/papers/2026-12-09/2612-12505/citation.bib"},"citation.json":{"sha256":"21e2de41b0fd3d364fac692bf0cc51018c12f33169507ed9610845213f480f21","url":"/audio-research-portal/client/papers/2026-12-09/2612-12505/citation.json"},"citation.ris":{"sha256":"b502a446bc43e33c985306f11860d239cb484102f59239547b88a662ee536df6","url":"/audio-research-portal/client/papers/2026-12-09/2612-12505/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"a4495ac15bf572a514153c7f81abeb64d4ff287f11db242f32c121c0699f5f94","url":"/audio-research-portal/client/papers/2026-12-09/2612-12505/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2e55c1544aeb695dd0e3cdfe206c3072980178e9e00162788fcf6cc32651903a"
paper_digest_api_reader_plan_sha256: "f59f2cb6ec668726463ec36052855a78b8d4f0475a1cfcbec60527667b99db48"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "ffa52aef0cc2ab996956ab86f5e67764d81b071f63ef656bee5d96986bdc4315"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 2
paper_digest_api_reader_structured_artifacts_sha256: "c60c08f56d465300b3da3fac0d0068a3c07cdd7a14265c57df422f6894a2ae90"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "0143d726a047539b06c668cc5578393c7021ee6639015ee5b215b2f0e485df65"
paper_digest_api_reader_author_count: 13
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "5ba2aaf8ebec22345a0813da3db8129a2413c756d1734e652e9461cdddeab85b"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 OmniVol 跨模态预算分配实现高效全模态推理

> 英文题目：*[OmniVol: Cross-Modal Budget Allocation for Omni-LLMs](https://arxiv.org/abs/2612.12505v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[信号处理](/audio-research-portal/papers/?concept=method.signal-processing)
- **研究条件**：[流式处理](/audio-research-portal/papers/?concept=setting.streaming)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**6.9/10** | 创新 7.8/10 | 技术严谨 6.6/10 | 实验充分 7.5/10 | 清晰度 5.5/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 4.9/10 | 工程/实践 7.2/10


## 👥 作者与机构

- Chaeyoung Jung：Meta；KAIST
- Teja Gollapudi：Meta
- Renjie Tao：Meta
- Siddhant Arora：Meta
- Kai Sun：Meta
- Xin Luna Dong：Meta
- Seungwhan Moon：Meta
- Haibin Wu：Meta
- Joon Son Chung：KAIST
- Anuj Kumar：Meta
- Ahmed Aly：Meta
- Yue Liu：Meta
- Zhaojiang Lin：Meta

## 📌 核心摘要

**问题与瓶颈：** 可同时处理视觉与听觉输入的大模型把两路流按时间对齐成交错块，编码器与解码器的时延和显存随输入时长快速增长。编码后做标记压缩虽能剪掉冗余，但被丢弃输入的编码代价已经支付。编码前选关键帧在纯视频大模型中有效，直接搬到双流场景会失效，一是同跨度下视觉块花费的语言模型标记数为音频的数倍，按帧计数不再可比，二是哪路更重要逐片段变化，静态场景靠音频、动态场景靠视觉，三是只剪视频会留下约占 20% 标记的完整音频，使 10% 这类紧预算根本无法达到。

**核心思路与方法架构：** 与固定比例切分或只剪视频的基线相比，OmniVol 的增量是在编码器之前用单一共享预算做两阶段选择，语音先预留、余量再跨模态竞争，模态切分逐视频涌现而非预设。输入按 1 fps 采样并切成不重叠块，原文实现按每 2 s 块组织，每块提供一个视觉候选和一个音频候选，共同进入候选池。第一阶段语音优先选择用仅作检测器的 Whisper-tiny 39M 转写并定位含语音时段，先占用预算 Bsp，组内按因子 N 平均池化压缩而不丢弃任一段，保留首行时间位置，N 随预算收紧增大。第二阶段音视频最大体积选择把候选经 CAV-MAE-Sync 映射到共享空间并做 ℓ2 归一化，只按新增方向排序，以体积目标最大化保留子集覆盖的语义范围，代价仅作可行性约束，静态视觉残差坍缩时预算自然流向音频。整个流程免训练且与查询无关，在线变体用缓冲与滑动窗实现因果判定。

**关键实验与核心代价：** 在 Qwen2.5-Omni 7B、10% 预算下，三基准平均准确率从 AV-Diversity 的 44.0 上升到本文方法的 49.2，高于同预算 Uniform (AV) 的 43.7。在同模型 30% 预算下，平均准确率从视频类最强基线 V-Diversity 的 53.1 上升到本文方法的 54.6。在 Qwen3-Omni 30B、10% 预算下，平均准确率从 AV-Diversity 的 45.5 上升到本文方法的 54.3，在 30% 预算下从视频类最强基线 V-Diversity 的 60.2 上升到本文方法的 62.3，在 50% 预算下从 V-Diversity 的 65.2 微升到本文方法的 65.3。主导消融显示，把第二阶段换成每模态固定比例的最大体积选择后，平均准确率在 50%、30%、10% 预算下分别下降 1.4、1.7 和 3.2，贡献随预算收紧增大。效率方面，单块 H100 GPU 上 100 个样本的实测时延从 100% 输入的 1.14 s 降到 10% 预算的 0.36 s，原文报告为 -68.7%，激活显存从 3.62 GB 降到 0.40 GB，原文报告为 -88.8%，已包含选择开销。

**适用边界与深读导览：** 结论成立依赖于 Qwen2.5-Omni 与 Qwen3-Omni 这类细粒度交错的双流结构，以及语音逐音节变化、通用声音与静态画面可由邻域冗余近似的假设，未覆盖超过 5 min 被截断的 WorldSense 长片段与检测器失误时的传播。效率结论基于排除视频解码的编码加预填充时延与除权重外的峰值和激活显存，换硬件或计入解码后数值会变化。深读时可沿同一片段追踪语音预留如何保住词级细节、剩余预算如何在共享空间中按残差大小在两路间流动，以及紧预算下这种流动为何比固定比例更能保住答案所在时刻。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 双流同计时不同价：编码器前预算分配为何不能照搬选帧

Omni-LLM 同时消费视觉帧与音频流，面向真实世界的理解能力快速提升，但输入变长时模态编码器与大语言模型解码器的延迟与显存占用急剧增长，成为实际部署的核心障碍。已有压缩多在编码器之后对词元剪枝，丢弃部分的编码代价已经支付。面向视频大模型的编码器前关键帧选择可完全避开这部分开销，但其向双流全模态模型的扩展此前基本未被研究。

论文把输入输出定义为在共享预算 \(B\) 下的双流子集选择。视频按时间切分为对齐的视觉与音频块，每块提供一个视觉候选和一个音频候选，视觉候选的词元代价为音频候选的数倍。难点有三。其一，按帧计数选帧不再适用。其二，音频在静态场景更重要，视觉在动态片段更重要，分流比例须按每个片段内容决定。其三，仅剪视频帧时音频完整保留，而音频单独已占 20% 的词元，在 30% 预算下占三分之二，在 10% 预算下直接超出可用额度。

为建立直观印象，可先对照下面这组相同预算下的问答实例。左侧为均匀视频采样，右侧为 OmniVol 方法，顶部给出原视频关键帧与问题，当 Here 字样出现时能看到什么，底部给出各自保留的视频帧、保留音频条带与模型回答，正误用不同符号标出。这组对比直接呈现了预算在时间轴与模态间的再分配效果。

[![原论文 Figure 1：Uniform sampling vs. OmniVol.](https://arxiv.org/html/2612.12505v1/fig1_teaser.png)](https://arxiv.org/html/2612.12505v1/fig1_teaser.png)

*论文图 1：均匀采样与自适应分配的问答对比，相同预算下保留帧与音频片段不同导致回答正误差异（原论文 Figure 1）。*

示意中顶部问题询问 Here 图形出现时可见何物。均匀采样保留了靠前的空罐画面与完整音频，给出空罐的错误回答。OmniVol 则跳过冗余音频，把预算集中到携带答案的粉末袋画面，保留帧上以星形标出关键帧，最终给出粉末袋的正确回答。该例说明自适应分配不是均匀抽稀，而是在时间与模态两个维度上同时倾斜。

### OmniVol 全览：编码器前过滤与两阶段共享预算竞争

与最近的已有策略相比，OmniVol 的实质增量在于把选择点前移到模态编码器之前，并把双流放在单一预算下竞争。均匀采样按时间等间隔取帧，均匀音频视频变体在相同时间戳同时丢弃双流，视觉多样性仅在视觉帧内做最大体积选择，跨模态多样性在各模态内按固定比例压缩，截断奇异值分解的 MaxInfo 保留固定帧数。OmniVol 保留了多样性覆盖的思想，但替换了单模态与固定比例假设，先用语音优先锁定细粒度内容，再让剩余块跨模态竞争。

信号规格方面，实现以 1 fps 采样视觉帧，按 2 秒块组织候选池，每块提供一个视觉候选和一个音频候选。原文此处视觉音频词元比的冒号前数字缺失，仅写为比 1，无法复原确切倍数，另在正文明确音频单独占 20% 的词元。语音池化因子默认 \(N\) 为 1，在最紧预算下 \(N\) 为 2。选择在前 5 个块内初始化，在线变体使用 20 秒回看窗口，语音检测对每个新到块附带前 8 秒音频。嵌入维度 \(d\) 与每块具体词元数原文未披露。

下图为 OmniVol 整体流程示意，左侧为两个阶段的文字说明，右侧为从输入视频与音频经选择、编码到回答的完整路径，包含语音与保留音频条带、小提琴声标记与关键帧星标。阅读时可先区分左右，再追踪右侧底部输入经中部编码器到顶部回答的纵向数据流，以及左侧选择逻辑如何作用于该数据流。

[![原论文 Figure 2：Overview of OmniVol. Video and audio are filtered before entering the modality encoders.](https://arxiv.org/html/2612.12505v1/fig2_overview.png)](https://arxiv.org/html/2612.12505v1/fig2_overview.png)

*论文图 2：编码器前两阶段过滤总览，语音预留后跨模态竞争选择再送入编码器与大语言模型（原论文 Figure 2）。*

右侧输入为包含食物画面与小提琴声的视频，用户问题询问小提琴演奏结尾时出现几种食物，模型回答为 4 种。底部时间轴用不同颜色区分语音、保留音频与小提琴声，关键帧以星标突出。左侧第一阶段为语音优先选择，第二阶段把音频与视频投影到共享空间并按残差贪心增长基底。被丢弃的输入不进入视觉编码器与音频编码器，因此不产生编码延迟与显存占用，这是编码器前选择的核心收益。

### 第一阶段语音优先保留：检测、预留与平均池化压缩

第一阶段的动机来自冗余来源的差异。视觉帧与通用声音在状态持续时与邻帧冗余，例如静态场景或持续的小提琴长音。语音则逐音节变化，即使在同一话语内也不存在可安全丢弃的时间冗余。共享的 CAV-MAE-Sync 空间只刻画粗粒度语义对齐，无法分辨词级语音新颖性，会把语音块误判为互冗余。因此论文用 Whisper-tiny（39M）仅作检测器，转写音频并给出片段级时间戳，识别含语音的时间跨度并预先占用 \(B_{sp}\) 预算，剩余预算留给第二阶段。

为在紧预算下不丢失任何语音跨度，预留语音采用压缩而非丢弃。编码器输入中每个音频词元对应一行，连续行按因子 \(N\) 分组并在组内平均池化，每组继承首行的时间位置，模型仍能感知话语出现时刻。默认 \(N\) 为 1，在最紧预算下 \(N\) 为 2，若预留仍挤占到连一帧视觉都放不下，则进一步增大 \(N\)。Whisper-tiny 与 CAV-MAE-Sync 均只提供选择信号，论文明确为免训练与问题无关策略，不更新任何模型参数，无梯度流经选择器。

以 1 秒日常生活片段贯穿为例，在 1 fps 下该秒对应一帧画面，该帧隶属某个 2 秒块，块内共 2 帧与一段 2 秒音频。流程第一步为原始视频与音频输入，第二步按 2 秒块切分并列出每个块的视觉与音频候选。若 Whisper-tiny 在该秒检出语音，则第三步立即预留其对应行并按 \(N\) 池化，消耗 \(B_{sp}\)，剩余 \(B_{r}\) 进入跨模态竞争。未检出语音时该秒不预占，直接进入第二阶段的体积比较。

### 第二阶段跨模态最大体积：共享空间与残差贪心

#### 体积目标与符号含义

第二阶段的计算目标是在剩余预算 \(B_{r}\) 下保留覆盖视听语义空间最广的子集。候选池记为 \(C\)，含 \(2T\) 个元素，每个元素为 \(i\) 等于块序号 \(t\) 与模态 \(m\) 的组合，其中 \(m\) 取视觉或音频。每个候选经 CAV-MAE-Sync 映射为 \(d\) 维向量 \(e_{i}\) 并做归一化，仅保留方向信息。视觉候选代价为 \(k_{v}\)，音频候选代价为 \(k_{a}\)，后者已扣除第一阶段预留。矩阵 \(E_{X}\) 以子集 \(X\) 的嵌入为列，岭项为小正数。

\[\max_{\mathcal{X}\subseteq\mathcal{C}}\;\log\det\!\bigl(\bm{E}_{\mathcal{X}}^{\top}\bm{E}_{\mathcal{X}}+\varepsilon\bm{I}\bigr)\quad\text{s.t.}\quad\sum_{i\in\mathcal{X}}\kappa_{i}\leq B_{r},\]

该对数行列式度量所选向量张成的体积，互不冗余时体积大，高度重复时体积小。对数保持最优点不变，岭项保证可逆。若所选向量两两正交，体积取大值。若新向量落入已有张成空间，行列式增益趋近于零，目标拒绝该候选。若岭项过大，体积差异被平滑，冗余惩罚减弱。若预算 \(B_{r}\) 极小，仅能容纳极少数低代价音频候选，视觉候选因装不下而不可行。选出的子集直接送入各自模态编码器，再交织送入大语言模型解码器，体积越大则解码器看到的语义覆盖越广。

#### 残差贪心与在线因果扩展

直接优化体积目标为难解问题，论文采用贪心逐步加入。每步将候选向量向已选张成空间投影，残差 \(r_{i}\) 为正交分量，其范数越大说明带来新方向越多。记剩余预算为 \(b\)，单候选代价为 \(k_{i}\)，代价仅作可行性约束而不参与排序，模态比例由此自然涌现。静态场景下视觉残差坍缩，预算自动流向音频。首步投影为零，所有归一化候选残差均为 1，因此在前 \(B_{buf}\) 个块内以移除代价最大的候选初始化，保证确定性开端。

\[i^{\star}=\operatorname*{arg\,max}_{i}\;\|\bm{r}_{i}\|\quad\text{s.t.}\quad\kappa_{i}\leq b,\]

该准则的直觉是每次取当前最不可替代的块，残差范数可化为标量 1 减投影能量，其中能量为在已选标准正交基上的投影平方和，每新增方向即累加一次，复杂度为候选数乘维度乘步数，相对省去的预填充开销可忽略。若所有候选均与已选近乎平行，残差趋近于零，选择停止。在线时前 \(B_{buf}\) 个块缓存初始化，之后每个到达块只与过去 \(W\) 秒内的保留块比较，残差超阈值即保留，阈值在小验证集上标定一次以匹配目标保留率，语音用截至当前块的窗口即时检测，无须预知全片长度与总预算。

### 主结果：在三个预算下平均最高但单项存在例外

#### 评测协议与分组公平性

评测在三个视听基准上报告准确率，Avg 表示三基准均值。基准包括面向真实世界全模态理解的 WorldSense，面向日常生活跨模态时间推理的 Daily-Omni，以及面向音频内容与视听交互的 AVUT。主干为 Qwen2.5-Omni 7B 与 3B，以及 Qwen3-Omni 30B，均以细粒度交织双流，支持在线设置。WorldSense 仅评估 5 分钟内片段，因 Qwen2.5-Omni 会截断更长音频。预算取 50%、30% 与 10% 输入词元，公平性按可丢弃范围分组，单视频剪帧组保留完整音频，双流组压缩双流。

分组决定了预算可达性。均匀采样、视觉多样性与 MaxInfo 只剪视频帧，音频完整保留。音频单独已占 20% 的词元，约为 30% 预算的三分之二，仅留少量视觉块空间，在 10% 预算下直接不可行。均匀音频视频变体在相同时间戳同时丢弃双流，跨模态多样性在各模态内按固定比例压缩。下表为跨三个主干与三个预算的完整主结果，包含全部可运行策略，是判断自适应分配收益的核心依据。

| Budget | Method | Qwen2.5-Omni [28] 7B Daily-Omni | Qwen2.5-Omni [28] 7B WorldSense | Qwen2.5-Omni [28] 7B AVUT | Qwen2.5-Omni [28] 7B Avg | Qwen2.5-Omni 3B Daily-Omni | Qwen2.5-Omni 3B WorldSense | Qwen2.5-Omni 3B AVUT | Qwen2.5-Omni 3B Avg | Qwen3-Omni [29] 30B Daily-Omni | Qwen3-Omni [29] 30B WorldSense | Qwen3-Omni [29] 30B AVUT | Qwen3-Omni [29] 30B Avg |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 100% | Full input | 63.6 | 47.8 | 64.4 | 58.6 | 62.3 | 46.7 | 62.6 | 57.2 | 72.7 | 53.4 | 75.5 | 67.2 |
| 50% | Uniform | 60.1 | 46.1 | 61.3 | 55.8 | 58.5 | 45.8 | 59.0 | 54.4 | 69.6 | 52.3 | 71.8 | 64.6 |
| 50% | V-Diversity | 62.2 | 47.0 | 61.8 | 57.0 | 59.1 | 46.2 | 59.9 | 55.1 | 71.8 | 52.4 | 71.3 | 65.2 |
| 50% | MaxInfo [18] | 62.4 | 47.1 | 61.5 | 57.0 | 58.1 | 46.5 | 59.4 | 54.7 | 69.1 | 51.8 | 72.1 | 64.3 |
| 50% | Uniform (AV) | 57.3 | 43.4 | 56.2 | 52.3 | 54.9 | 43.4 | 55.3 | 51.2 | 64.8 | 47.6 | 64.9 | 59.1 |
| 50% | AV-Diversity | 57.1 | 43.8 | 56.8 | 52.6 | 55.1 | 44.9 | 54.2 | 51.4 | 63.4 | 48.7 | 63.8 | 58.6 |
| 50% | Ours | 62.5 | 47.2 | 62.4 | 57.4 | 59.2 | 46.3 | 60.0 | 55.2 | 71.5 | 52.6 | 71.8 | 65.3 |
| 30% | Uniform | 56.3 | 44.9 | 57.6 | 52.9 | 54.5 | 44.7 | 56.0 | 51.7 | 62.5 | 49.1 | 68.4 | 60.0 |
| 30% | V-Diversity | 56.5 | 44.4 | 58.4 | 53.1 | 54.5 | 44.3 | 57.0 | 51.9 | 63.0 | 49.8 | 67.8 | 60.2 |
| 30% | MaxInfo | 56.1 | 45.3 | 57.4 | 52.9 | 54.5 | 44.4 | 55.7 | 51.5 | 62.7 | 49.6 | 66.5 | 59.6 |
| 30% | Uniform (AV) | 50.3 | 41.2 | 52.8 | 48.1 | 48.1 | 40.7 | 51.1 | 46.6 | 56.9 | 44.5 | 56.7 | 52.7 |
| 30% | AV-Diversity | 51.9 | 41.9 | 52.9 | 48.9 | 49.3 | 42.6 | 50.3 | 47.4 | 59.4 | 45.5 | 58.7 | 54.5 |
| 30% | Ours | 59.2 | 45.2 | 59.3 | 54.6 | 55.6 | 44.9 | 57.3 | 52.6 | 66.8 | 50.7 | 69.4 | 62.3 |
| 10% | Uniform (AV) | 45.1 | 38.9 | 47.1 | 43.7 | 43.4 | 38.4 | 44.1 | 42.0 | 49.3 | 37.8 | 46.5 | 44.5 |
| 10% | AV-Diversity | 46.9 | 37.9 | 47.3 | 44.0 | 43.6 | 38.2 | 45.5 | 42.4 | 48.6 | 39.2 | 48.8 | 45.5 |
| 10% | Ours | 52.0 | 42.2 | 53.3 | 49.2 | 50.8 | 42.1 | 52.6 | 48.5 | 57.6 | 44.8 | 60.3 | 54.3 |

在 Avg 列上，本方法在每个预算与每个主干下均为最高，且优势随预算收紧而扩大。50% 预算下 7B 平均为 57.4，30% 预算下为 54.6，10% 预算下为 49.2，均高于同组均匀与固定比例变体。30% 预算下 30B 本方法达 62.3，高于视觉多样性的 60.2 与均匀音频视频变体的 52.7。但单项并非全胜，50% 预算下 3B 的 WorldSense 项 MaxInfo 为 46.5，高于本方法的 46.3，30B 的 Daily-Omni 项视觉多样性为 71.8，高于本方法的 71.5，因此不能宣称每列最高。

#### 跨行趋势与代价前提

轻度压缩下只剪视频而保留完整音频往往优于双流均匀压缩，但其无法进入高压缩区，在 10% 预算下完全缺席。双流均匀与固定比例压缩虽可达 10% 预算，但准确率跌幅更大，例如 7B 在 10% 预算下均匀音频视频变体平均仅 43.7，跨模态多样性仅 44.0，本方法达 49.2。结论成立的前提是三套问答准确率、无方差与置信区间报告、无人工听测对照，WorldSense 长视频与非问答任务未验证，跨主干一致性仅在 Qwen 系列内验证。

### 阶段消融、在线因果选择与效率测量

#### 两阶段消融

下图为在 Qwen2.5-Omni 7B 上的消融柱状图，含 Daily-Omni、WorldSense 与 AVUT 三个子图，横轴均为 10%、30% 与 50% 预算，纵轴为准确率，图例区分去除语音优先、去除跨模态最大体积与完整方法。观察时可对比同预算内三根柱子的高低，并注意优势是否随预算收紧而变化。

[![原论文 Figure 3：Ablation on Qwen2.5-Omni 7B.](https://arxiv.org/html/2612.12505v1/abl_speech.svg)](https://arxiv.org/html/2612.12505v1/abl_speech.svg)

*论文图 3：三基准上两阶段消融柱状对比，完整方法在各预算下均高于两种缺失变体（原论文 Figure 3）。*

在全部 9 组预算与数据集组合中，完整方法红色柱子均为最高。去除语音优先后跌幅在每个预算下都显著，因为共享空间把语音块判为互冗余而丢弃词级细节。将跨模态竞争替换为各模态固定比例压缩并保留语音优先后，平均损失在 50%、30% 与 10% 预算下分别为 1.4、1.7 与 3.2 个百分点，两阶段贡献均随预算收紧而增大，证明语音保证与自适应分流缺一不可。

#### 在线因果选择

在线变体把离线的全局排序改为因果到达即决策，前 5 个块缓存初始化，之后每个到达块只与过去 20 秒内的保留块比较，残差超阈值即保留，阈值在小验证集上标定一次以匹配目标保留率，语音用截至当前块的窗口即时检测。下表对比离线选择与在线选择在 Qwen2.5-Omni 7B 上的实现保留率与三基准准确率，是评估因果代价的核心依据。

| Budget | Setting | Retained | Daily-Omni | WorldSense | AVUT | Avg |
| --- | --- | --- | --- | --- | --- | --- |
| 50% | Offline | 50% | 62.5 | 47.2 | 62.4 | 57.4 |
| 50% | Online | 52% | 62.5 | 46.5 | 61.8 | 56.9 |
| 30% | Offline | 30% | 59.2 | 45.2 | 59.3 | 54.6 |
| 30% | Online | 30% | 59.7 | 44.3 | 60.4 | 54.8 |
| 10% | Offline | 10% | 52.0 | 42.2 | 53.3 | 49.2 |
| 10% | Online | 11% | 52.5 | 41.0 | 54.1 | 49.2 |

在线保留率平均接近目标但不精确相等，50% 目标下实际保留 52%，30% 目标下保留 30%，10% 目标下保留 11%，说明内容变化快的片段会多花预算。准确率方面，50% 预算下在线平均 56.9，低于离线 57.4 约 0.5 个百分点，30% 预算下在线 54.8 略高于离线 54.6，10% 预算下两者均为 49.2。单项存在波动，例如 50% 预算下 WorldSense 在线 46.5 低于离线 47.2，AVUT 在线 61.8 低于离线 62.4，总体可认为在线损失很小。

#### 效率测量

效率测量在单张 H100 GPU 上对 100 个随机样本平均，延迟覆盖选择、模态编码与大语言模型预填充，已包含选择开销，仅排除各方法相同的视频解码，内存为排除权重的峰值与激活内存。下表给出 100%、50%、30% 与 10% 预算下的三项指标，是判断预算节省能否转化为实际加速与显存下降的依据。

| Budget | Latency (s) | Peak (GB) | Activation (GB) |
| --- | --- | --- | --- |
| 100% | 1.14 | 20.27 | 3.62 |
| 50% | 0.70 −38.4% | 18.75 −7.5% | 1.75 −51.7% |
| 30% | 0.50 −56.5% | 18.08 −10.8% | 1.08 −70.3% |
| 10% | 0.36 −68.7% | 17.40 −14.1% | 0.40 −88.8% |

三项指标在每个预算下均下降，延迟从 1.14 秒降至 0.70 秒、0.50 秒与 0.36 秒，降幅分别为 38.4%、56.5% 与 68.7%。峰值内存从 20.27 GB 降至 18.75 GB、18.08 GB 与 17.40 GB，降幅较小，因权重常驻。激活内存从 3.62 GB 降至 1.75 GB、1.08 GB 与 0.40 GB，降幅达 51.7%、70.3% 与 88.8%。选择器权重仅增 0.36 GB，相对省去的激活开销可忽略，证明固定预算下的信息选择直接转化为更快更轻的推理。

### 假设边界、复现前提与工程选型建议

方法成立依赖若干假设。其一为问题无关，不利用用户问题引导选择，面向开放问答的通用覆盖，若问题高度聚焦局部细节，均匀覆盖可能不如问题相关剪枝。其二依赖 Whisper-tiny 检测精度，若语音漏检则细粒度内容失去预留保护。其三共享空间仅刻画粗粒度对齐，词级新颖性不可度量，必须由语音阶段兜底。其四选择粒度为 2 秒块，块内更细的时间定位无法调整，极短事件可能被整块取舍裹挟。

实验未覆盖的范围同样明确。主干仅验证 Qwen2.5-Omni 7B 与 3B 及 Qwen3-Omni 30B，未验证其他全模态结构。WorldSense 仅评估 5 分钟内片段，更长音频的截断与漂移未测试。在线阈值仅在小验证集上标定一次，跨领域保留率是否仍贴近目标未知。评测仅用问答准确率，无人工听测与神经代理分数对照，无方差与置信区间，失效案例除均匀采样的空罐误答外未系统披露。

复现前提方面，本次没有收到可验证的作者公开链接，无法确认代码、权重、数据或演示是否已公开。依据原文可复现的设置为视觉 1 fps 采样、2 秒块组织、前 5 个块初始化、回看 20 秒与前 8 秒语音窗口、池化因子 \(N\) 的切换规则，以及三基准与三主干的预算划分。缺失项为视觉音频词元比冒号前数字、嵌入维度 \(d\)、每块具体词元数、岭项取值与阈值数值，这些需自行标定或向作者确认。

工程上可按预算松紧选型。预算充足的轻度压缩可保留完整音频并仅剪视频，简单且准确率尚可。预算收紧至 30% 尤其是 10% 时，音频占比凸显，应启用语音优先加跨模态竞争的完整方法，并接受选择器约 0.36 GB 权重与贪心排序开销。在线部署可采用因果阈值版本，预期准确率接近离线，但须先在自身数据上重标阈值以对齐目标保留率，并实测包含解码的端到端延迟，因原文延迟未含视频解码。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视觉以 1 fps 采样，按 2 秒块组织候选，每块含一个视觉候选和一个音频候选，语音池化因子默认 N 为 1，最紧预算下 N 为 2，在线回看窗口 W 为 20 秒，语音检测附带前 8 秒，选择初始化缓存为前 5 个块，视觉音频词元比冒号前数字原文缺失，嵌入维度与每块词元数原文未披露
- **训练与评测数据**：免训练选择，无模型训练阶段，评测在 Daily-Omni、WorldSense 与 AVUT 三个视听基准上进行，WorldSense 仅用 5 分钟内片段，主干为 Qwen2.5-Omni 7B 与 3B 及 Qwen3-Omni 30B，预算取 50%、30% 与 10% 输入词元
- **算力与训练耗时**：效率测量在单张 H100 GPU 上对 100 个随机样本平均，延迟覆盖选择、编码与预填充且已含选择开销，仅排除视频解码，原文未披露训练硬件与耗时，因无训练阶段
- **核心超参数与配置**：Whisper-tiny 39M 仅作语音检测器，CAV-MAE-Sync 仅作选择信号，前 5 个块初始化，在线窗口 20 秒，阈值在小验证集标定一次，池化因子 N 为 1 或 2，岭项为小正数但具体取值原文未披露
- **推理速度与部署开销**：100% 预算延迟 1.14 秒，50% 预算 0.70 秒下降 38.4%，30% 预算 0.50 秒下降 56.5%，10% 预算 0.36 秒下降 68.7%，峰值内存 20.27 GB 降至 17.40 GB，激活内存 3.62 GB 降至 0.40 GB，选择器权重增加 0.36 GB
- **开源产物与协议状态**：本次没有收到可验证的公开链接，原文未给出代码、权重、数据或演示地址，无法确认是否公开，复现需依据正文设置自行实现选择逻辑
- **附录与补充材料要点**：原文未设附录补充证明或许可说明，关键细节均在正文与图表中，失效案例仅提及均匀采样的空罐误答，未系统列出其他错误类型

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.12505v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Qwen2.5-Omni 7B 在 10% 预算下 Avg 为 49.2，显著高于同预算 AV-Diversity 的 44.0 与 Uniform(AV)的 43.7，且差距随预算收紧扩大。

- 核心优势：Qwen3-Omni 30B 在 10% 预算下 Avg 从 45.5 升至 54.3 达 8.8 提升，30% 下从 60.2 升至 62.3，跨主干趋势一致。

- 核心优势：单块 H100 上 100 样本实测 10% 预算时延从 1.14s 降至 0.36s 原文报告 -68.7%，激活显存从 3.62 GB 降至 0.40 GB 原文报告 -88.8% 且已含选择开销。

- 主要短板：50% 预算下 Qwen3-Omni 30B 的 Daily-Omni 本文方法 71.5 低于 V-Diversity 的 71.8，领先仅平均意义成立严禁宣称全指标最优。

- 主要短板：去除语音优先预留仅定性称每档明显下降而未给出具体数值，CAV-MAE-Sync 粗粒度致词级损失缺定量因果证据。

- 主要短板：视觉音频标记比缺失数字记为:1 无法复算，在线阈值 δ 仅称小验证集一次校准且缺统计显著性，WorldSense 限 5min 以内。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-09 音频研究日报](/audio-research-portal/posts/2026-12-09/)
