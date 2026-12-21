---
title: "OmniRefill: Reclaiming Audio KV Budgets for Active Visual Refilling in Omni-Modal Videos"
date: 2026-12-21
draft: false
tags: [音视频问答, 动态计算与早退, 高效推理, 长上下文, 全模态模型]
categories: [论文速递]
description: "共享 KV 中音频词元挤占视觉注意力；OmniRefill 在冻结模型上用显著性定位、原位回收、局部重填与熵融合，在 0.835× 平均活动 KV 下把池化准确率由 52.53% 提到 53.80% 或融合后的 53.53%，代价是单轮多一次局部前向且代码可用性未确认。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.30684"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "共享缓存里怎样回收音频词元并补回局部画面"
paper_digest_original_title: "OmniRefill: Reclaiming Audio KV Budgets for Active Visual Refilling in Omni-Modal Videos"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.30684v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.30684v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.30684v1.pdf"
paper_digest_version_manifest_sha256: "7bdf18e5c2ba11e1ee2283c43e5d34f36670480fa16dd37ccfd1c395e5621e94"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.dynamic-computation","label":"动态计算与早退"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"setting","id":"setting.long-context","label":"长上下文"},{"facet":"model_family","id":"model_family.omni-multimodal","label":"全模态模型"}]
paper_digest_primary_method: "动态计算与早退"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "共享 KV 中音频词元挤占视觉注意力；OmniRefill 在冻结模型上用显著性定位、原位回收、局部重填与熵融合，在 0.835× 平均活动 KV 下把池化准确率由 52.53% 提到 53.80% 或融合后的 53.53%，代价是单轮多一次局部前向且代码可用性未确认。"
paper_digest_reader_sections: [{"heading":"音频词元挤占共享缓存，短视觉证据为何会被漏掉","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"把被动剪枝改成共享预算内的回收与局部重填","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"显影定位、原位回收与单调位置续接","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"匹配预算下的准确率、机制与系统代价","index":4,"kind":"result","roleLabel":"主实验验证"},{"heading":"长视频组件拆解与 300 亿级稀疏专家模型的门控","index":5,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"部署代价、统计前提与可复现边界","index":6,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Tsinghua University","Wuhan University of Technology"],"name":"Zhiruo Zhou"},{"affiliations":["Tsinghua University"],"name":"Zelin Li"},{"affiliations":["Tsinghua University","Shanghai Jiao Tong University"],"name":"Xiwen Chen"},{"affiliations":["Tsinghua University"],"name":"Kangkang Dong"},{"affiliations":["Tsinghua University"],"name":"Xiaojun Zhu"},{"affiliations":["Tsinghua University"],"name":"Houde Liu"}]
paper_digest_abstract_sha256: "b2ae620b1ac920eafa599abe03fc3a98c1545c8323393d2c43624affc189023f"
paper_digest_sidecars: {"citation.bib":{"sha256":"60f5d5fece86d4da24c3fbe33e8af9bed8520dff1c97e21986694f19502f3b7c","url":"/audio-research-portal/client/papers/2026-12-21/2612-30684/citation.bib"},"citation.json":{"sha256":"6e3070dc566c69d44e401d2841ab8dc585b2b81538116f0dabaef9da052113fb","url":"/audio-research-portal/client/papers/2026-12-21/2612-30684/citation.json"},"citation.ris":{"sha256":"325c87a4a703f2bc644e91144cea3c8cd73e35ee20777002e10a67b471589a1e","url":"/audio-research-portal/client/papers/2026-12-21/2612-30684/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"1924dfb2dd6c1e8a124f1894759e7db426d0fe4860b5b640c29aceee0892ab81","url":"/audio-research-portal/client/papers/2026-12-21/2612-30684/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "9a6136a904de2fd00823d9d8170d8e39e17f0af6f6626fe5714012591209a382"
paper_digest_api_reader_plan_sha256: "89f37ceb0bfaa4266bb674f75ec6b606099ef3745557edbeddcf5c809ec58364"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "8a83c625b5557ed9108e19f5e8eb9dd361665083625c4623736a0a1daf3c35bd"
paper_digest_api_reader_source_table_count: 0
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "c6cc363776e76cd6495746ad2b45a176975e147b13b6a192eb42fdba66d743f5"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "ebe0ae4ef84668216374e2f57276710d5a6d1315a025721974270f06cfc30121"
paper_digest_api_reader_author_count: 6
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "7966a7d46e3aae2358f69a960c40914d0a2a073389f4a7387a0262fecb4da53f"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 共享缓存里怎样回收音频词元并补回局部画面

> 英文题目：*[OmniRefill: Reclaiming Audio KV Budgets for Active Visual Refilling in Omni-Modal Videos](https://arxiv.org/abs/2612.30684v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [动态计算与早退](/audio-research-portal/papers/?concept=method.dynamic-computation)
- **研究条件**：[长音频处理](/audio-research-portal/papers/?concept=setting.long-audio) → [长上下文](/audio-research-portal/papers/?concept=setting.long-context)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)
- **模型家族**：[多模态模型](/audio-research-portal/papers/?concept=model_family.multimodal) → [全模态模型](/audio-research-portal/papers/?concept=model_family.omni-multimodal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.3/10 | 技术严谨 7.0/10 | 实验充分 7.8/10 | 清晰度 7.0/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 6.8/10 | 工程/实践 6.8/10


## 👥 作者与机构

- Zhiruo Zhou：Tsinghua University；Wuhan University of Technology
- Zelin Li：Tsinghua University
- Xiwen Chen：Tsinghua University；Shanghai Jiao Tong University
- Kangkang Dong：Tsinghua University
- Xiaojun Zhu：Tsinghua University
- Houde Liu：Tsinghua University

## 📌 核心摘要

**问题与瓶颈：** 统一全模态语言模型在同一个 Transformer 上下文中同时处理同步音频和稀疏视频帧。视频变长时，密集音频词元持续占用共享 KV 缓存，而现有免训练压缩器主要删除条目，不能补回错过的视觉细节。原文在 3 代模型、200 条 Video-Holmes 查询和 9 个深度探针上报告，音频占音频—视觉槽位的 61.9%–77.8%，并吸收 47.5%–85.9% 的模态内注意力；8/9 个探针的注意力份额与词元份额之比（洪泛指数 F）接近 1，只有 MiniCPM-o 4.5 的浅层 L5 升到 1.42。重填后音频槽位份额降到 26%–39%，支持“预算错配”而非单纯容量不足的解释，但该机制诊断主要来自该 200 条查询集与部分中深层，不能外推到所有全模态架构。

**方法架构：** OmniRefill 在冻结权重和免训练条件下运行：先用 16 个粗帧加同步音频做 Pass-1，定位候选时段时不再依赖学习式检索器，而是在中深层聚合汇点归一化差分显著性，再经非极大值抑制选至多 3 个时段。它保留初始汇点、结构词元及音频和视觉中的高分峰值与均匀锚点，在原位置压缩冗余音频，把释放的预算用于高帧率局部帧和二维 ROI；若重锚时间戳漂移超过 3.0 s，则回退为整帧。追加视觉词元从原缓存索引接续，并在三维多模态旋转位置编码中统一平移时间、高、宽轴，以保持跨通过顺序。随后用两套选项分布的信息熵倒数加权融合；对思考型 MoE，在线两阶段流程先按归一化熵判断是否提前停止，否则先局部重填，只有融合后仍高于第二阈值才在压缩缓存上生成长思维链。该流程没有训练目标，也不更新模型权重或路由参数。

**主要证据与代价：** 两个全模型、三个基准共 12,404 次评测中，满 KV 粗读为 52.53%，OmniRefill 在平均 0.835× 活动 KV 下以未融合和融合分布分别达到 53.80% 和 53.53%，即高 1.27 和 1.00 个百分点。6,842 条对称等预算整帧重填对照中，均匀重填融合值为 52.13%，定向重填为 52.79%，相差 0.66 个百分点。不少于 5 分钟的 376 条 WorldSense 视频上，融合结果由满 KV 的 50.27% 提至 54.79%，使用 0.449× 活动 KV，增加 4.52 个百分点；但该配置有 67.8% 的 ROI 槽位因时间漂移回退整帧。融合在 MiniCPM-o 4.5 的三个基准及池化值上均高于未融合结果，而在 Qwen2.5 上三个基准及池化值均低于未融合结果，仍高于其对应满 KV 基线，说明融合并非总增收。

**边界与代价：** 对 Qwen3-Omni-30B-A3B，满视频零思维链的 Dense Pass-1 为 53.73%、3.23 s，OmniRefill 融合在 0.649× KV 下为 55.42% 但耗时 6.50 s；在线级联用 200 条切片比较时，Video-Holmes 上思维链词元减少 43.1%、端到端加速 1.42×，准确率为 54.00% 对不重填门控的 55.00%，Daily-Omni 上词元减少 56.4%、加速 1.73×，准确率为 71.50% 对 71.00%。单张 A100 上 16 帧重填耗时 2.53–2.92 s，慢于同 16 帧粗读的 2.05 s，只在对照 32 帧满 KV 时快 1.08×–1.24×；多轮和 30B 级联才体现净收益。离线分裂共形校准只在可交换的离线第二阶段提供有限样本伤害率和触发率界，100 次划分中伤害界 12/12、触发界 11/12 达标，反向跨基准迁移有 3/6 设置失败；固定阈值 0.25 的在线两阶段流程不继承该保证。阅读时应重点核查预算重分配与无重填、均匀重填和越限 Append-Only 的差别，以及额外通过、回退率与融合正负差异。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 音频词元挤占共享缓存，短视觉证据为何会被漏掉

统一全模态语言模型在处理带同步音频的视频时，把音频词元、视觉帧词元和任务结构词元放进同一个 KV 缓存。视频变长后，音频流按时间连续增长，而视觉侧往往只抽少量关键帧，于是有限的共享预算先被音频占满。原文在三个模型上探到音频词元占音频—视觉槽位的 61.9% 至 77.8%，同时吸走模态内部注意力总量的 47.5% 至 85.9%；被动压缩只删槽，漏看的画面留待专门机制恢复。

#### 音频占比、注意占比与泛洪指数

设 \(N_A\)、\(N_V\) 为音频与视觉词元数，\(M_A\)、\(M_V\) 为第一遍粗读结束、最终查询词元读出的头平均注意力总量。原文定义音频词元占比 \(\pi_A=N_A/(N_A+N_V)\)、音频注意占比 \(\rho_{AV}=M_A/(M_A+M_V)\) 和泛洪指数 \(F=\rho_{AV}/\pi_A\)。当两类词元的单位权重 \(w_A=M_A/N_A\) 与 \(w_V=M_V/N_V\) 相等时 \(F=1\)；音频单令牌偏置会把 \(F\) 推向 \(1/\pi_A\)。

白盒探针覆盖 36 层的 MiniCPM-o 4.5、28 层的 Qwen2.5-Omni-7B 与 48 层的 Qwen3-Omni-30B-A3B，取 200 条 Video-Holmes 查询的浅、中、深三层。九个探针中八个的平均 \(F\) 落在 0.76 至 1.20，只有 MiniCPM-o 4.5 的第 5 层升到 \(F=1.42\)；因此大部分深层更符合预算分配解释，单位音频词元天然受偏爱的解释适用范围有限。

回收重填后，音频词元占比降到 26% 至 39%，视觉与音频的注意力比 \(M_V/M_A\) 平均放大 1.94 倍至 10.60 倍，而且九个探针里有八个视觉注意力总量 \(M_V\) 上升，例外是 Qwen3 的 L7。按 \(M_V/M_A=(N_V/N_A)(w_V/w_A)\) 做对数分解，预算分量 \(\Delta\ln N\) 的期望在 +1.23 至 +2.36，单位权重分量 \(\Delta\ln w\) 的期望在 -0.93 至 -0.01；这表示腾出槽位带来的数量变化是主驱动，而筛选音频后幸存者平均权重上升会抵消一部分。

同音频占比的随机驱逐对照把 \(\pi_A\) 压到与重填后相同，却几乎复现同等的 \(M_V\) 恢复，说明多数视觉注意力回升来自数量救济。白盒排名在九个探针中仍使泛洪指数高于随机对照，即幸存音频更集中在关键片段；就视觉绝对注意力而言，原文部分随机对照的 \(M_V\) 还略高，说明泛洪指数与视觉绝对注意力各有分工。这个区别把“腾出多少槽” 和“留住哪些音频锚点” 拆开。

### 把被动剪枝改成共享预算内的回收与局部重填

原文的核心增量在于改变缓存操作的语义：由“丢掉一部分已缓存词元” 转为“把低权重的冗余音频槽原位腾空，再把新增局部视觉帧填回同一预算”。流程保留第一遍全局上下文和查询后缀，让重填的视觉证据参加第二遍续接前向，最后合并两次选项分布，全过程沿用冻结权重。

#### 五步链路与两次前向的方向

第一遍（Pass-1）读取 16 个粗采样帧及其同步音频，建立容量受 \(B_{\max}\) 约束的活动 KV 缓存并给出全局选项分布 \(P_1\)。第一步只从最终查询读出计算汇水归一显著性，定位最多 \(K\le3\) 个时间片；第二步在第一遍缓存内保留音频高峰和粗视觉，腾出 \(\Delta B\) 个槽，并追加局部高帧率帧和区域裁片；第三步得到 \(P_2\)；最后用逆熵权重合并 \(P_1\)、\(P_2\) 得到 \(P_{\mathrm{fus}}\)。

下面的架构示意把槽位变化画成左、中、右 3 段：左边是第一遍未压缩的音视频槽，中间是同一预算内保留与重填后的槽位，右边是两次选项分布的参数无关融合。为了让读者先抓住预算边界，先看音频橙色块如何缩短、蓝色重填块如何接到原粗视觉之后。

![原论文 Figure 2：Overview of OmniRefill. Left: Pass-1 prefill exposes audio token-share inflation in the shared KV…](/audio-research-portal/images/papers/2612.30684/figure-1-400b008d4e891b85.png)

> **图片来源：** 原论文 PDF 第 3 页（含图 2）

*论文图 1：三步重分配示意：保留粗读缓存、原位腾出音频槽并追加局部视觉帧，再融合两次选项分布（原论文 Figure 2）。*

图中间最关键的约束是红色虚线标注的上限：橙色音频和绿色粗视觉被保留在不超过 \(p_{\max}\) 的前缀，蓝色新视觉从 \(B_{\mathrm{keep}}\) 之后追加入填，使总活动槽仍受 \(1.0\times\) 约束。右侧融合只对选项集合重加权，新增帧停留在活动缓存内，已保留键值对保持原样；这套流程全程在冻结权重上运行。

#### 一秒音频与七分五十三秒个例的槽位去向

若把输入缩到 1 秒音频，原文披露的定位分箱按 1 秒计且 \(N_t=\max(4,\lceil\text{时长}\rceil)\)；采样率、帧长、帧移、码率、编码器隐藏维度与每秒音频词元数属于留白项，因此 1 秒输入的采样点数、张量形状与 KV 条目数需待来源补充。此处维持原文缺省状态，常用 16 kHz 等惯例值留空，通道维度与头数也按原文空白处理。定位分箱下限意味着 1 秒输入至少落在 4 个分箱里。

对一条 7 分 53 秒的 WorldSense 片段，第一遍账本为 197 个系统与查询槽、4,720 个音频槽、1,024 个视觉槽，合计 5,941。回收重填后变为 336 个系统与查询槽、1,480 个音频槽、1,562 个视觉槽，合计 3,378，原文标为 0.569× KV；音频加视觉槽中的音频占比由 82.2% 降到 48.7%，净视觉槽增加 538 个。这里每个对象的终点对应第一遍缓存槽经保留、驱逐或追加后的活动槽，与文本标签或外部向量库属于不同层次。

#### 冻结范围与推理入口

三套模型权重全程冻结，训练阶段、损失反传、优化器状态与新参数均为空；显著性分数由已有注意力和键向量算出，压缩与重填是前向缓存编辑，融合是闭式加权。第一遍后的“第二遍” 沿时间正序继续预填充重填后的上下文；从文本反向生成音频、对时间轴倒放采样属于不同的生成或采样操作。推理入口按查询不确定性分支：先算 \(P_1\)，自信者直接退出，其他查询再回收、重填、融合，必要时才进入思维链推理。

### 显影定位、原位回收与单调位置续接

#### 汇水归一显著性如何选中局部证据

在第 \(\ell\) 层第 \(h\) 个查询头，键向量 \(k_j\) 与初始汇水键 \(k_0\) 的余弦若被汇水主导，就应压低分数；原文用 \(\cos_+=\max(0,\cos(\cdot))\)、查询尾注意力 \(A_q(j)\)、任务指令注意力 \(A_{\mathrm{inst}}(j)\) 构造 \(s_{\ell,h}(j)=(1-\cos_+(k_j,k_0))\operatorname{ReLU}(A_q(j)-A_{\mathrm{inst}}(j))\)。输入 \(j\) 遍历音频与视觉词元，输出是每层每头一个非负标量；分组查询 KV 头会展开到查询头，层范围取全部层数的 35% 至 90%。

把这些标量按模态做锐度加权、投影到 1 秒分箱后得到音频密度 \(p_A(t)\)、视觉密度 \(p_V(t)\) 及置信度 \(\kappa_m=1-H(p_m)/\ln N_t\)，再合成音视差异与联合证据 \(J_{AV}(t)\)；原文令折中系数 \(\lambda=0.5\)，用贪心非极大值抑制选最多 3 个片段。半宽取 5.0 秒或 6.0 秒，片段间距至少 8.0 秒。这里的定位属于模型内部注意力的时间检索；输出的一组时间片才进入下一步重填。

#### 原位回收与重填后位置如何连续

回收时先固定初始汇水槽和结构词元，也保留固定的查询后缀 \(B_{\mathrm{query}}\)。在音频和粗视觉内部，默认保留排序靠前的峰及 25% 均匀锚点，主配置为 \(k_A=0.25\)、\(k_V=0.65\)；长视频用 \(k_V=0.60\)，更强的 0.60× 与 0.40× 压缩分别改为 0.20/0.45 与 0.15/0.30。合并后剩余多模态条目数为 \(B_{\mathrm{keep}}\)，新增预算为 \(\Delta B=\max(0,\lfloor\gamma B_{\max}\rfloor-B_{\mathrm{keep}}-B_{\mathrm{query}})\)，其中 \(\gamma\le1.0\) 是预算倍率。

有了 \(\Delta B\)，系统按定位片段解码局部高帧率画面，并围绕音频—视觉证据峰值裁二维感兴趣区域；若重新锚定的时间戳漂移严格超过 3.0 秒，就回退为整帧。最多 \(\Delta B\) 个新视觉词元从缓存槽 \(B_{\mathrm{keep}}\) 起追加，所有时间、横向与纵向位置统一平移到 \(p_{\max}+1\) 之后，保留键沿用既有编码，只追加新视觉词元，并保持沿三维旋转位置编码的递增方向。区域选择用前 16 个音频词元到视觉块的两跳注意力，并按 0.7 与 0.3 的比例混合视觉分数和该音频到视觉分数。

#### 选项融合与思考门控

第二遍给出选项分布 \(P_2\) 后，融合式为 \(P_{\mathrm{fus}}=(\omega_1P_1+\omega_2P_2)/(\omega_1+\omega_2)\)，其中 \(\omega_r=(H(P_r)+\varepsilon)^{-1}\)、\(\varepsilon=10^{-3}\)，\(H(P_r)=-\sum_{c\in C}P_r(c)\ln P_r(c)\)。这里 \(P_r(c)\) 是选项概率，\(H\) 越小表示分布越尖，权重就越大；融合使用闭式权重，可训练参数数量为零，KV 排列保持原样，作用限于最终选项选择。它只依赖两次分布，外部先验保持缺省。

在线 2 级级联再用归一化熵 \(\tilde H(P)=H(P)/\ln|C|\)，只对至少两个选项的查询计算。第一遍若 \(\tilde H(P_1)\le\tilde\tau_{\mathrm{stop}}\) 就提前退出；大于阈值才进入视觉回收与融合。融合后仅当 \(\tilde H(P_{\mathrm{fus}})>\tilde\tau_{\mathrm{think}}\) 才调用思维链推理，阈值相等时停留在非触发分支。主实验的在线门控固定两阈值均为 0.25；离线分裂共形阈值属于后文另一套机制。

### 匹配预算下的准确率、机制与系统代价

#### 评测协议与按样本加权合并

评测把三个冻结模型放在 WorldSense、Video-Holmes 与 16 帧 Daily-Omni 上，主比较使用 MiniCPM-o 4.5 和 Qwen2.5-Omni-7B，共 6,202 条查询、2,614 个不同视频；两模型重复同一查询得到 12,404 次评测，因此 3×2 合并对应三个基准乘两个主比较架构。准确率以百分比表示、越高越好，活动 KV 比越低越省；括号内的 16 帧指第一遍粗采样数，Dense 指第一遍保留全量 KV。

所有合并值按各设定样本数加权；等权宏平均属于另一口径。例如主合并的 12,404 次来自重复查询和不同样本量，独立视频基数为 2,614。基线包括第一遍全 KV、只做音频被动驱逐、把被动结果与第一遍融合，以及同预算均匀重填；检验为配对检验，原文把精确活动槽计入预算，与名义压缩率区分。

#### 主结果与架构间不同作用

在 12,404 次主评测上，第一遍全 KV 为 52.53%，被动驱逐为 52.30%，被动加第一遍融合回到 52.53%；OmniRefill 原始第二遍为 53.80%，融合后为 53.53%，平均活动 KV 为 0.835×。原文报告的前两者差为 -0.23 个百分点，原始与融合相对全 KV 分别 +1.27 与 +1.00 个百分点。融合值低于自身原始第二遍但仍高于全 KV，说明融合有时回撤、总体仍增益。

MiniCPM-o 4.5 的 6,202 条合并为全 KV 58.74%、被动 58.80%、原始重填 59.17%、融合 59.71%，活动 KV 0.862×；这里被动略高于全 KV。Qwen2.5-Omni-7B 的合并为全 KV 46.32%、被动 45.79%、原始重填 48.42%、融合 47.36%，活动 KV 0.807×；两个架构的合并被动下降主要来自 Qwen2.5，MiniCPM 的合并被动则保持在基线之上。Qwen2.5 的原始重填增益更大，MiniCPM 则从融合获得更高终值，显示局部视觉证据与融合整流的作用各有侧重。

预算遵守率也不是全部 100%：主评测 99.8% 的查询把活动 KV 限制在 \(B_{\max}\) 内，Qwen2.5 为 100%；余下 0.2% 的例外归因留白，平均 0.835× 与逐条上限属于两种口径。按基准看 Qwen2.5 在 WorldSense 的原始重填相对全 KV 报告 +2.43 个百分点，Daily-Omni 原始重填报告 +2.76 个百分点，两处均出现收益，说明收益覆盖多个数据集。

#### 等预算定位对照与训练无关压缩器

为只隔离白盒定位，原文做同预算、全帧、同融合的零感兴趣区域对称对照，合并 6,842 条对称查询，平均重填词元为 OmniRefill 1,537、均匀重填 1,568，数目接近。MiniCPM 两个基准池上均匀重填的原始变化为 -0.14 个百分点，而 OmniRefill 融合较均匀融合的增益为 +0.80；三个单独对照格的同口径增益分别为 +0.85、+0.71 与 +0.27。总池化后定位带来 +0.66 个百分点；不过 Qwen2.5 的 Video-Holmes 格中，OmniRefill 原始 44.75% 高于融合 44.42%，再次显示融合可能回撤。

在 Video-Holmes 与 WorldSense 上，与 SEATS、OmniScope、OmniZip-Exact、SnapKV 比较时，评测固定 0.60× 与 0.40× 名义上限并再次精确计槽。OmniRefill 的 0.60× 档实际占用为 0.477× 或 0.473×（Qwen2.5）以及 0.574× 或 0.539×（MiniCPM），低于多种 0.605× 至 0.630× 的被动基线，却在四个基准—模型格子里都高于全 KV。它相对 SEATS、OmniScope、OmniZip-Exact 在 12 个 0.60× 配对中均领先。到 0.40× 时原文报告相对 SnapKV 仍保留 +0.82 个百分点总体优势，Qwen2.5 两格的配对 \(p=0.3382\) 与 \(p=0.3226\) 高于通常显著性阈值，因此总体优势应按平均差理解。

这套收益伴随额外前向成本：单条 Video-Holmes 在单张 A100-40 GB 上，Qwen2.5 第一遍全 KV 用 2.09 秒，OmniRefill 0.60× 档用 3.01 秒；MiniCPM 由 2.05 秒增到 2.73 秒，0.40× 档为 2.53 秒，而 Qwen2.5 的 0.40× 时延在该表留空。三个被动压缩器在相应表的耗时接近 1.79 秒至 2.11 秒，因此单轮时延上 OmniRefill 反而更慢；它的净收益要到多帧或多轮场景才显现。

#### 预算—准确率曲线与机制诊断

下面的预算—准确率图把纵轴定义为相对第一遍全 KV 的准确率变化，横轴为活动 KV 比例；面板（a）、（b）分别画 Qwen2.5 与 MiniCPM 的两基准曲线，面板（c）把长 WorldSense 的组件变体按融合准确率排成水平条。观察重点包括曲线在 1.0× 左侧与零线的相对位置，以及越界补帧的准确率提升与超标代价。

![原论文 Figure 3：Budget-accuracy Pareto curves on (a) Qwen2.5-Omni-7B and (b) MiniCPM-o 4.5 under sub-1× caps,…](/audio-research-portal/images/papers/2612.30684/figure-2-7586eaca73673a6d.png)

*论文图 2：子图 a、b 为两个模型的预算—准确率曲线，子图 c 比较长视频消融的融合准确率与活动缓存占用（原论文 Figure 3）。*

从可见曲线看，OmniRefill 在两个模型图的约 0.4× 至 0.8× 实测位置保持正差值，训练无关压缩器多数落在零线以下或只在零附近；Qwen2.5 图的星标标出原始第二遍 +2.43 个百分点。面板（c）中红色斜线条的追加式变体达到 54.5% 但占用 1.21×，已越过预算；最上方带保护的两区域方案约占 0.45×、54.8%，而第一遍基线 1.00×、50.3%。越界方案的 1.21× 活跃代价使其与合规方案分属不同比较条件。

主结果回答“有没有收益”，机制图则回答“视觉注意力为什么回来”。左边的九个探针比较重填前后视觉与音频注意力比，右边的随机对照固定音频词元占比，检验白盒筛选是否真的提高幸存音频的集中度；左图纵轴为对数刻度，读数按对数间距展开。

![原论文 Figure S1：Fig. S1: Three-generation white-box mechanism decomposition on Video-Holmes (N=200).](/audio-research-portal/images/papers/2612.30684/figure-3-1901287c31507e63.png)

*论文图 3：九探针机制图：左侧对数刻度显示视觉注意比上升，右侧比较深层白盒与同音频占比随机驱逐的泛洪指数（原论文 Figure S1）。*

左侧每对浅色柱是重填前绝对比值、深色柱是重填后绝对比值，柱顶数字是两者倍数；九组放大从浅层 MiniCPM 的 2.4× 到中层 Qwen2.5 的 10.6×，中层可见 1.9×、2.7×、10.6×，深层为 3.1× 至 5.2×。右侧只画三个深层探针，白盒泛洪指数分别为 0.93、1.73、1.47，均高于同音频占比随机值的 0.62、1.51、1.34。它支持“腾槽为主、筛选留住锚点” 的分解；视觉绝对注意力在各探针的上升情况另由 \(M_V\) 指标判断。

#### 长片个例的候选概率变化

下面是一例 7 分 53 秒 WorldSense 长片的单选题，问题问谁说出了“Thank you, Jason”，正确选项是穿白衬衫的男子；这里处理的是问答中的说话人身份，全片逐时段的说话人分离标注属于另一任务。该图还注明采用省去时间漂移保护的二维区域视图，所以该例展示算法行为，主配置平均见前文。

![原论文 Figure S3：Fig. S3: Qualitative Case 1 on MiniCPM-o 4.5 (WorldSense 07:53 video, K=3 spans, unguarded 2D…](/audio-research-portal/images/papers/2612.30684/figure-4-6c5d24cde8bfd28a.png)

*论文图 4：长 WorldSense 问答个例：被动剪枝误选，回收重填后原始与融合输出均改为正确选项（原论文 Figure S3）。*

图中第一遍全 KV 把正确项概率压到 0.32 并误选 A，被动剪枝进一步误选 C、正确项概率 0.27；回收重填后的原始第二遍改选 B、正确项概率升到 0.79，融合后仍选 B、概率为 0.61。概率条只说明这一个样本里的排序翻转，全集命中率由汇总评测给出；融合把 0.79 调到 0.61 也提示全局分布与局部证据并不总是同向。槽位账本已在前文列明，此处直接引用。

### 长视频组件拆解与 300 亿级稀疏专家模型的门控

#### 长视频里每个组件的贡献边界

在 376 条不少于 5 分钟的长 WorldSense 上，MiniCPM-o 4.5 的第一遍全 KV 为 50.27%，被动驱逐为 51.06%。同预算均匀重填的融合值为 51.06%、活动 KV 0.422×，表中原式列为相对全 KV +0.80 个百分点；加白盒音频显著性和联合音视显著性后，融合值分别为 52.93% 与 53.19%。增加两处额外全帧槽位达到 53.99%、活动 KV 0.457×。这些行说明定位与额外帧都会改变融合结果，增益来自多项组件的共同作用。

完整配置用两个二维区域加保护，融合值 54.79%、活动 KV 0.449×，相对全 KV 报告 +4.52 个百分点；保护机制使 67.8% 的区域槽因漂移而回退整帧。去掉全局 KV 复用的无状态变体，原始第二遍掉到 49.20% 而融合仍到 53.99%，说明保留全局锚点对局部读取重要，而融合能补回一部分。去掉音频驱逐的追加式变体达到 54.52%，占用 1.214×，超出 1.0× 上限。另一个非单调点是完整配置原始 52.13% 低于额外全帧槽位的 53.72%，而融合后次序反转，显示融合后次序可以反转，终值受分布锐度重加权影响。

#### 极限压缩与高帧率输入

更苛刻的 0.15× 至 0.30× 名义上限在 Video-Holmes 的 200 条样本上把第一遍全 KV 定为 67.00%。原始第二遍对数几率依次给出 64.50%、66.00%、65.00%、66.50%，实际活动 KV 为 0.187×、0.231×、0.276×、0.317×；OmniZip-Exact 只有 56.00%、58.50%、58.00%、56.00%，且占用 0.208× 至 0.348×，说明对手的预算条件更宽松。原文报告原始第二遍方案领先 OmniZip-Exact 7.0 至 10.5 个百分点，对应配对 \(p=0.0186\)、0.0275、0.0436、0.0019；融合后的 OmniRefill 为 66.50%、66.50%、67.50%、68.00%。

在更密的视觉流上，MiniCPM-o 4.5 的 48 帧 Video-Holmes 第一遍全 KV 为 62.33%，OmniRefill 原始第二遍为 63.91%、活动 KV 0.742×，按 40% 量化门控后为 64.24%；原文报告相对 48 帧全 KV 分别 +1.58 与 +1.91 个百分点，样本为 1,837 条。32、48、64 帧的 200 条子集扫描中，VH-200 与 WS-200 的六个 OmniRefill 条目也都高于各自全 KV，样本较小，全量结果以 1,837 条实验为准。

#### 稀疏混合专家的 2 级门控

Qwen3-Omni-30B-A3B 在 2 张 A6000 上以 \(T=0.6\) 评测。整段 Video-Holmes 的零思考实验中，OmniRefill 以 0.649× 活动 KV 得到 55.42%，第一遍全 KV 为 53.73%，相对增益 +1.69 个百分点，但端到端时间从 3.23 秒变为 6.50 秒，说明局部重填本身有前向成本。开启推理时，比较限定在相同的提前退出率下。

在 Video-Holmes-200 上，无重填的门控思考路径在 74.5% 退出率时用 88.9 个思考词元、准确率 55.00%、端到端 20.65 秒；在线 2 级级联保持同一 74.5% 退出率，思考词元降到 50.6，准确率 54.00%，端到端 14.53 秒，活动 KV 0.907×。原文据此报告思考词元减少 43.1%、加速 1.42 倍；这一格的准确率较无重填门控低 1.00 个百分点，二者按各自读数并列。Daily-Omni-200 的两者在 79.5% 退出率下分别为 64.6 与 28.2 个思考词元、71.00% 与 71.50%、16.16 秒与 9.33 秒，活动 KV 0.983×，对应思考词元减少 56.4% 与加速 1.73 倍。

### 部署代价、统计前提与可复现边界

#### 单轮开销如何被多帧多轮摊薄

单张 A100-40 GB 的 25 条视频测试中，MiniCPM-o 4.5 第一遍 16 帧耗时 2.05±0.30 秒，OmniRefill 加局部重填后为 2.53±0.48 秒至 2.92±0.43 秒，峰值显存从 19.70 GB 升到约 20.26 至 20.33 GB。相对 32 帧全 KV 的 3.14±0.49 秒，测得的 16 帧重填为 1.08× 至 1.24× 加速；更大的 1.40× 来自 40% 门控的分析估算，全量实测范围为 1.08× 至 1.24×。多轮 15 分钟以上、5 轮、生成 256 个词元的 A6000 测试中，压缩使 MiniCPM 的解码吞吐由 20.88 tok/s 升到 26.86 tok/s、峰值显存降 0.71 GB；Qwen2.5 由 33.52 tok/s 升到 37.03 tok/s，速度提升 1.105× 并同样节省 0.71 GB。

因此选型取决于任务能否利用多帧与多轮摊销额外前向；单轮、短会话对时延敏感时，直接第一遍或被动方案可能更合适。局部二维区域只在长视频画面上验证，原生分辨率流水线、统一跨模型空间裁剪、稀疏重填内核融合都属于待验证的工程方向；现成功能清单以已测实验为准。

#### 统计、校准与条件外推

离线分裂共形在省去第一阶段提前退出的条件下给第二阶段推理提供风险控制，用 100 次随机 50/50 划分、每基准 \(N=200\)、校准与测试各 100 条，并扫 24 种设置。原文报告同基准 12/12 满足伤害上限、11/12 满足触发上限；唯一 0.401 的触发读数高于 \(\rho_{\max}=0.40\)，作者归因于蒙特卡洛方差。向前迁移 WorldSense 到 Video-Holmes 的 6/6 设置成立，反向迁移有 3/6 因可交换性破坏而失效。

在线 2 级固定阈值 0.25 的门控采用固定阈值路线，离线共形命题的覆盖范围限于前述离线流程。此外，99.8% 的预算遵守率意味着仍有查询越过活动 KV 上限。Qwen2.5 在 Video-Holmes 上采用省去无保护区域裁剪的配置后，\(\gamma=1.0\) 融合从 43.39% 升到 44.42%，说明二维裁剪收益依样本而异，保护回退具有边界作用。这也是主表非单调性和保护回退重要性的边界。

评测指标是三个多模态问答基准上的选项准确率；语音识别 WER、语音质量 MOS 或说话人分离错误率属于另外的评价体系。因此结果范围限于多模态问答准确率，音频编码或语音合成质量的结论需另测。具体采样率、帧率、码率、前瞻延迟、单秒词元形状属于留白项，图中个案用于解释机制，置信区间或独立重复试验另见统计报告。短片段至少分为 4 个分箱的下限可能限制极短音频定位粒度，单秒独立评测在原文中留白。

#### 复现状态与适用条件

代码、权重与数据的可用性分别核对：本来源核验结果中可用作者资源绑定为空，原文称核心代码将在录用后发布；代码、模型权重、基准数据或演示的当前可下载状态均属待确认项。模型权重本身来自 3 篇外部模型报告，方法本身无训练步骤，训练数据或优化状态在论文中留白。复现还依赖 3 种多模态模型检查点、精确 KV 计数、单 A100-40 GB 与 A6000 环境以及 16 帧粗读、\(K\le3\) 与预算倍率等配置。

若任务是长视频多轮问答，且模型已有较密的音频流和稀疏视觉帧，回收音频槽换局部视觉证据在已测条件下更合适；若查询很自信，第一阶段直接退出可避免额外成本；若必须控制错误或触发率，应使用满足可交换性的离线共形校准，固定阈值在线门控属于另一路线。对单轮严格时延、原生分辨率裁剪、极短音频定位或需要音频质量指标的用途，本文证据有限，需另做测量。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、帧移、码率、编码器通道或每秒音频词元率；可确认定位按 1 秒分箱且分箱数取四与时长向上取整中的较大值，第一遍读 16 个粗帧并带音频，最多追加局部高帧率帧与二维区域裁片；时间戳漂移严格超过 3.0 秒时回退整帧。主评测未给 RTF 或首字延迟。
- **训练与评测数据**：无模型训练阶段；评测覆盖 WorldSense 3,168 条、Video-Holmes 1,837 条、Daily-Omni 16 帧版 1,197 条，共 6,202 条查询、2,614 个不同视频；主结果由 MiniCPM-o 4.5 与 Qwen2.5-Omni-7B 重复得到 12,404 次评测，Qwen3-Omni-30B-A3B 用于额外验证。
- **算力与训练耗时**：无训练；推理时延在单张 A100-40 GB（25 条视频）、单张 A6000（15 分钟以上五轮解码、生成 256 词元）以及 2 张 A6000（Qwen3-Omni-30B-A3B，T=0.6）上测量。未披露训练算力。
- **核心超参数与配置**：无训练超参；第一遍读 16 个粗帧，定位取层范围 35% 至 90%、最多 K≤3 个片段、半宽 5.0 或 6.0 秒、间距 8.0 秒；主压缩保留 kA=0.25、kV=0.65 与 25% 均匀锚点，0.60× 档为 0.20/0.45，0.40× 档为 0.15/0.30；融合 ε=0.001，在线门控阈值 0.25。
- **推理速度与部署开销**：主评测平均活动 KV 为 0.835×，99.8% 查询不超过上限；单张 A100 上第一遍 16 帧为 2.05±0.30 秒，局部重填为 2.53±0.48 至 2.92±0.43 秒；A6000 十五分钟五轮解码吞吐最高达 26.86 与 37.03 tok/s，峰值显存各降 0.71 GB；30B 在线级联报告 1.42× 与 1.73× 加速。
- **开源产物与协议状态**：本次未发现已完成来源绑定的可用作者资源；原文称核心代码将在录用后发布，不能据此确认代码、模型权重、数据或演示当前已经公开。
- **附录与补充材料要点**：附录给出离线分裂共形界与 24 种设置网格、九探针匹配随机驱逐矩阵、0.15× 至 0.30× 极限压缩与 32 至 64 帧扫描、A100 与 A6000 时延显存表，以及两个长片问答个案；并注明核心代码计划在录用后发布。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.30684v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：免训练预算重分配保留音频锚点并把释放槽位定向重填为高帧率局部视觉，跨 2 个全模型 3 个基准的 12,404 次评测在平均 0.835×活动 KV 下取得池化 53.80% 未融合与 53.53% 融合，对满 KV 52.53% 分别高 1.27 和 1.00 个百分点。

- 核心优势：6,842 次等预算整帧重填对照、200 条机制探针及不同压缩器对照、376 条长视频组件消融提供了较完整因果隔离，其中长视频 0.449×KV 融合 54.79% 对 50.27%。

- 核心优势：将免训练方法扩展到 30B MoE 在线两阶段，并给出 A100/A6000 端到端时延与五轮吞吐实测，同时报告 ROI 回退和 Qwen2.5 融合负增益等边界。

- 主要短板：主池化多数单元未给置信区间，Qwen2.5 三基准融合均低于未融合，30B 在线两阶段在 Video-Holmes 的 200 条切片低 1.00 个百分点，且 67.8% ROI 槽位回退整帧。

- 主要短板：机制诊断主要限于 Video-Holmes 200 条与部分层，反向跨基准校准 3/6 失败，在线固定 0.25 阈值不继承离线共形有限样本保证。

- 主要短板：论文只承诺核心代码将在录用后发布，未提供可访问仓库、许可证、第一方权重或演示，当前没有可核验公开产物。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-21 音频研究日报](/audio-research-portal/posts/2026-12-21/)
