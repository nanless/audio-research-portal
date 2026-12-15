---
title: "Anchor-Segment Consolidation for Token-Efficient Omni-Model Video Understanding"
date: 2026-12-15
draft: false
tags: [音视频理解, 模型压缩, 知识蒸馏, 多模态学习]
categories: [论文速递]
description: "长视频均匀编码同时压垮上下文与视觉编码器，锚点分段合并在编码前剪枝并联合编码，五基准平均不降而视觉延迟下降 55% 带来 2.17× 加速，代价是 WorldSense 基准分仍低 0.9 分且需三阶段适配。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.19628"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "锚点分段合并实现高效全模态长视频理解"
paper_digest_original_title: "Anchor-Segment Consolidation for Token-Efficient Omni-Model Video Understanding"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.19628v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.19628v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.19628v1.pdf"
paper_digest_version_manifest_sha256: "bb6df9c5298cd34c7883556e9bc3d64198ee475a9d9934105090ef6c4bcdedfd"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"method","id":"method.compression","label":"模型压缩"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"}]
paper_digest_primary_method: "模型压缩"
paper_digest_score: 7.2
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "长视频均匀编码同时压垮上下文与视觉编码器，锚点分段合并在编码前剪枝并联合编码，五基准平均不降而视觉延迟下降 55% 带来 2.17× 加速，代价是 WorldSense 基准分仍低 0.9 分且需三阶段适配。"
paper_digest_reader_sections: [{"heading":"长视频均匀编码为何同时压垮上下文与视觉编码器","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"锚点识别、分段与段内合并的三阶段总览","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"编码前补丁剪枝与段内双向注意的视觉分支","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"音频合并、蒸馏与轻量分布适配的训练边界","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"五基准平均与三级延迟拆解的主结果","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"分段、选择与适配隔离出的增益与例外","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"假设边界、未验证条件与复现前提","index":7,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["University of Chinese Academy of Sciences"],"name":"Han Wang"},{"affiliations":["Xiaohongshu Inc."],"name":"Hao Wu"},{"affiliations":["Baidu, Inc."],"name":"Yajie Chai"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences","University of Chinese Academy of Sciences"],"name":"Fan Yang"},{"affiliations":["Institute of Automation, Chinese Academy of Sciences","University of Chinese Academy of Sciences"],"name":"Yipu Wang"},{"affiliations":["University of Georgia"],"name":"Lifeng Chen"},{"affiliations":["Xiaohongshu Inc."],"name":"Yidong Ma"},{"affiliations":["Xiaohongshu Inc."],"name":"Feng-Long Xie"},{"affiliations":["Xiaohongshu Inc."],"name":"Xu Tang"},{"affiliations":["Xiaohongshu Inc.","Institute of Automation, Chinese Academy of Sciences"],"name":"Feilong Chen"},{"affiliations":["University of Science and Technology of China"],"name":"Dongshuo Yin"}]
paper_digest_abstract_sha256: "05a3148a56a9e2c39de2619015f4fc34374d42d9ccf795a2a7ab4cec64869741"
paper_digest_sidecars: {"citation.bib":{"sha256":"979eccc5f95ad6232bb4f3ebd1f4e47f4a92076994acd385342ec72bf1057e0e","url":"/audio-research-portal/client/papers/2026-12-15/2612-19628/citation.bib"},"citation.json":{"sha256":"c133f2220f302d5139d136308c85be5f62c8dff06049402fe199b1ccf1cf793e","url":"/audio-research-portal/client/papers/2026-12-15/2612-19628/citation.json"},"citation.ris":{"sha256":"92e02906870a8d8b610c72797973a20b13069d1ea5144e0ab6de7ba2e3ba92b8","url":"/audio-research-portal/client/papers/2026-12-15/2612-19628/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"e751e7f8a3d63afc407ebb9312d5408b6d80cfb08a2bcf0627fa14ccc9843cd9","url":"/audio-research-portal/client/papers/2026-12-15/2612-19628/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "06c378597a931abd3d8556e194d318188aa74962e70b0e9a13a54acd6bc39de7"
paper_digest_api_reader_plan_sha256: "345b8087eed996be5dcc1ebfab3c4ba2fc4e41c4121b3d217ed7117569076715"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "d44d1ff88256c646800175cccd499f70497ed35d9b236f3f600a2354e077a0b6"
paper_digest_api_reader_source_table_count: 3
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "24bcad6fd60d88e9c21deb28724e5d5c932d790b24b01e945f781be62a8578f3"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "474a6c4d9caf6a00460edca11e6af55a7fdd9ec82d41d9f84005ad7f7155b626"
paper_digest_api_reader_author_count: 11
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "9bd527d9647808a288e26df08bc0e8ee8c98bb4cf9596de86884f57c443abdd3"
paper_digest_api_reader_resource_count: 1
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 锚点分段合并实现高效全模态长视频理解

> 英文题目：*[Anchor-Segment Consolidation for Token-Efficient Omni-Model Video Understanding](https://arxiv.org/abs/2612.19628v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.2/10** | 创新 7.8/10 | 技术严谨 7.0/10 | 实验充分 7.6/10 | 清晰度 6.9/10 | 影响力 7.0/10 | 开源 0.0/10 | 可复现 5.2/10 | 工程/实践 7.5/10
>
> 发表/录用标记：AAAI 2027


## 👥 作者与机构

- Han Wang：University of Chinese Academy of Sciences
- Hao Wu：Xiaohongshu Inc.
- Yajie Chai：Baidu, Inc.
- Fan Yang：Institute of Automation, Chinese Academy of Sciences；University of Chinese Academy of Sciences
- Yipu Wang：Institute of Automation, Chinese Academy of Sciences；University of Chinese Academy of Sciences
- Lifeng Chen：University of Georgia
- Yidong Ma：Xiaohongshu Inc.
- Feng-Long Xie：Xiaohongshu Inc.
- Xu Tang：Xiaohongshu Inc.
- Feilong Chen：Xiaohongshu Inc.；Institute of Automation, Chinese Academy of Sciences
- Dongshuo Yin：University of Science and Technology of China

## 📌 核心摘要

**问题与瓶颈：** 音视频视频理解需联合推理视觉帧序列与伴随音频流，输出为问答与推理答案。现有 Omni 模型对帧与音频片段做均匀编码，词元数随视频时长线性增长，挤占大语言模型上下文并推高推理成本。长视频推理中视觉编码器延迟甚至可超过下游大语言模型，而编码后剪枝只能缩短大语言模型输入，无法收回已花费的视觉编码器计算。另一困难在于音视频变化并非严格同步，独立压缩易产生不一致边界，而定制注意力或动态布局又难以兼容 FlashAttention 等标准加速栈。

**核心思路与方法架构：** 与最接近的编码后剪枝基线相比，ASC 保留原编码器与注意力算子不变，实质增量是将补丁级剪枝前移至视觉编码器输入前，并以片段级联合编码恢复跨帧语境。视频切分为时间块并对应空间合并网格上的视觉词元与按时间比例对齐的音频区间，先计算像素级 RGB ℓ1 视觉变化与基于编码器注意力的音频显著性，再融合判定锚点。非锚帧的每个空间位置累积时序变化并在达到阈值时触发保留，保留补丁沿用原始布局的位置编码并加入可学习帧嵌入后打包为片段序列，以未改动的注意力算子做片段内双向交互。音频侧复用同一重要性信号保留重要词元为锚点，并在锚点区间内将残余词元合并至就近宿主，跨模态绑定使任一模态的显著变化均可触发视频边界；视觉编码器经蒸馏单独训练，合并器与语言模型经短时适配，推理为离线整段处理并保持与融合内核兼容。上述稀疏化直接削减编码器输入规模而非仅缩短语言模型输入，同时片段联合建模保留被剪枝帧所需的跨帧语境，从而直击编码器侧瓶颈。

**关键实验与核心代价：** 在 Qwen2.5-Omni-7B 上，5 个基准官方指标的算术平均从 Full Tokens 的 51.3 变为 ASC 的 51.7，前者低于后者且 ASC 在压缩方法中居首。在同一模型的 DailyOmni 上，Full Tokens 为 63.5，ASC 为 65.8，前者低于后者。在同一模型的 GPU 专用总首词元时间上，Full Tokens 为 2561 ms，ASC 为 1182 ms，前者高于后者，对应论文报告的 2.17 倍加速。在同一模型的视觉编码器首词元时间上，Full Tokens 为 939 ms，ASC 为 423 ms，前者高于后者，对应 2.22 倍加速。在 VideoMME 消融中，保留其余管线而以 EVS 选择替代 ITP 时，完整 ASC 为 70.6，该变体为 69.9，前者高于后者，说明时序累积触发更有效。

**适用边界与深读导览：** 上述结论在 2 FPS 采样、上限 256 帧、每帧至多 320 个词元、50% 视觉保留与 50% 音频保留及单卡 NVIDIA H200 的 GPU 专用计时下成立，WorldSense 上 ASC 为 50.1 而 Full Tokens 为 51.0，前者低于后者，显示真实感知仍需更密证据。更长视频、70% 去除等更强压缩、严格因果流式约束及端侧部署与不同加速栈下的稳定性尚未验证。值得深读的线索是音频显著事件如何在视觉静态时触发新边界，以及片段联合注意力如何在剪枝后保留跨帧语境并转化为编码器侧实测加速。

## 🔗 开源与复现资源

- 论文所列链接：<https://github.com/HorizonWg/ASC-Token-Compress> — 链接可访问（HTTP 200）

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 长视频均匀编码为何同时压垮上下文与视觉编码器

全模态长视频理解要求模型同时推理画面内容与伴随音频，相邻帧往往仅存在局部差异，长段落可能描绘同一场景、同一动作或同一位说话人。现有全模态模型通常以固定帧率均匀编码画面与音频片段，使视觉与音频词元数量随视频时长线性增长，既挤占语言模型的上下文窗口，也推高推理成本。输入是原始视频帧与音频波形，输出是问答或推理答案，中间的冗余帧是主要矛盾。

在长视频推理中，视觉编码器本身可能成为主导延迟来源，甚至超过下游语言模型的延迟。编码后压缩只能缩短语言模型消费的序列长度，无法收回为生成这些词元已经花费的视觉编码计算。此处需要区分训练时间方向与反向采样、检索与融合等不同含义，既不是扩散模型的反向采样，也不是检索增强，而是编码器前剪枝与编码器后剪枝的部署位置差异，前者减少编码计算，后者仅减少语言模型输入。

主流压缩路线多在稠密嵌入产生后行动，包括基于相似度的合并、基于注意力的丢弃以及语言模型侧的剪枝。更靠近输入的尝试多停留在帧级合并或修改注意力算子本身，而非在标准视觉编码器前向之前实现补丁级剪枝并保留全局上下文。部分方案引入定制注意力算子、专用内核或动态序列布局，与 FlashAttention 等标准加速框架的兼容性变差，部署成本上升。另一局限在于音频与视觉的非完美耦合，声学变化与视觉变化可能重合、分歧或独立出现，孤立压缩规则会产生不一致边界或漏掉仅在一个模态显著的事件。

本文留下两个未被解决的缺口，一是在架构层面实现编码前剪枝，保留全上下文注意提供的全局语义，同时保持与现有推理加速栈兼容，二是提出统一分段原则，使音频或视觉显著性均可触发一致的内容边界，同时尊重各自模态的冗余特性。作者从人脑事件分割机制获得启发，人类感知将显著跃迁识别为事件边界，将中间内容组织为连贯片段，并合并冗余细节而保留事件结构。锚点识别、结构化分段与段内合并即对应这一直觉，下一节进入完整流程。

### 锚点识别、分段与段内合并的三阶段总览

锚点分段合并遵循三阶段组织，锚点识别、结构化分段与段内合并依次衔接。全文用一个贯穿样本理解张量流，视频被编码为 \(T\) 个时间块，在空间合并因子 \(s\) 下对应 \(H\) × \(W\) 的合并网格，视觉词元总数为 \(N\)，按帧 \(t\) 与位置 \(p\) 索引，伴随音频流提供 \(A\) 个 \(D\) 维词元，按位置 \(j\) 索引。下面先看跨模态如何决定边界，再进入视觉与音频各自的合并。

![原论文 Figure 1：We introduce ASC, a token compression method tailored to Omni models.](/audio-research-portal/images/papers/2612.19628/figure-1-c8ab0d85c360ac8d.png)

> **图片来源：** 原论文 PDF 第 1 页（含图 1）

*论文图 1：跨模态锚点绑定与编码前后剪枝对比及五基准雷达表现（原论文 Figure 1）。*

子图（a）展示跨模态锚点绑定，上方黄色曲线为视觉变化，下方绿色曲线为音频显著性，下方绿色合并曲线在三个峰值处以剪刀标记切出分段边界。子图（b）为编码后剪枝，六个卡通帧先经过视觉编码器再做剪枝，已花费的编码计算无法收回，上方保留与丢弃词元以深绿与浅灰区分。子图（c）为编码前剪枝打包，浅绿条带为编码前积分触发剪枝与打包，深绿条带为 ASC 视觉编码器，下方保留与丢弃补丁同样以深浅区分。子图（d）为五轴雷达，轴线为 VideoMME、VideoMME v2、DailyOmni、WorldSense 与 OVBench，深绿为完整序列，深青为 DyCoke，浅绿为 OmniZip，黄色为 ASC，在 50% 压缩比下黄色包络基本贴合完整序列。

视觉内容信号 \(c_t\) 为相邻帧间 RGB 差按空间位置平均，恰在场景切换处取大值，静止段取小值，属于编码前一次计算的像素级统计。音频显著性 \(\phi_j\) 取自音频编码器末层自注意的接收注意质量，越高代表信息量越大，经单次轻量查询键计算得到，只读不改变编码器前向，可沿用融合内核。按时间比例对齐到视频块轴后取峰值 \(\psi_t\)，融合为归一化音频显著性加权 \(w\) 并经 \(v_{scale}\) 映射到视觉量程，\(v_{scale}\) 取 \(c_{min}\) 与 \(c_t\) 的 90 分位数中的较大者。当 \(w = 0\) 时退化为纯视觉检测，强音频起始可在视觉静止区间越过边界下限 \(c_{min}\)，而主导视觉切换仍被保留。

锚点是开启新分段的时间块集合 \(A\)，当融合分数相对局部时间邻域突增且超过绝对下限 \(c_{min}\) 时选中，遵循自适应比例准则。每段约束为 4–16 帧，过密检测被抑制，过长段被均匀切分，上限避免段级序列的二次自注意成本抵消补丁剪枝节省的计算。预算上限限制锚点总数，优先丢弃最不显著的可选锚点而保留强制长度锚点。选中锚点将时间轴划分为连续分段 \(S_k\)，该划分主导视觉合并，音频锚点独立选择，使听觉事件即使在视觉变化很小时仍可触发新段，避免两条独立压缩流程。

### 编码前补丁剪枝与段内双向注意的视觉分支

以 1 秒输入追踪视觉分支的端到端张量流，评测按 2 FPS 采样，每帧至多 320 个视觉词元，1 秒对应 2 个时间块，至多 640 个词元，50% 保留比例下约保留 320 个。空间合并因子 \(s\) 与合并后每帧行列原文未披露具体数值，音频侧 \(A\) 与 \(D\) 的具体取值同样未披露，此处只追踪形状变化与拆分汇合点。锚帧完整保留，非锚帧按位置累积变化决定取舍，保留补丁按段打包联合编码。

![原论文 Figure 2：Overview of ASC’s visual and audio compression.](/audio-research-portal/images/papers/2612.19628/figure-2-513cfb42e605fdec.png)

*论文图 2：积分触发剪枝累积与段内打包双向注意及三阶段训练流程（原论文 Figure 2）。*

子图（a）为积分触发剪枝，视频段标注为 4–16 帧，\(t_1\) 为锚帧以黄色边框完整保留，\(t_2\) 至 \(t_4\) 为非锚帧以绿色边框部分遮挡表示剪除。下方累积器中补丁 A 的曲线逐步爬升至阈值 \(\theta\) 虚线处触发保留并软复位，补丁 B 的曲线始终位于阈值下方标记为未触发从而剪除。子图（b）为段编码，上方稀疏补丁经拼接形成打包段，进入段内双向注意力的全连接弧线，下方训练流程分为第一阶段视觉蒸馏、第二阶段合并器适配与第三阶段语言模型适配，教师冻结而学生与合并器分别点火更新。子图（c）为音频合并，顶部波形经音频编码器后形成音频锚点、上下文宿主与残差词元，残差经加号汇入邻近宿主，图例区分三类颜色与两类补丁。

积分触发剪枝在每个空间合并单元 \(p\) 内计算相邻帧 RGB 差之和 \(\delta\)，经空间去偏并在零处截断以抑制全局光照变化。衰减累积器与保留掩码分别定义为非锚帧的加权累积与阈值比较，锚帧恒为 1 并硬复位累积器，使每位锚点成为真正的段边界。当 \(a \ge \theta\) 时该补丁被保留并执行残余减去阈值的软复位，残余证据结转而非丢弃，否则剪除。阈值 \(\theta\) 经二分搜索匹配目标保留比例 \(\rho\)，例如 50% 压缩比对应 \(\rho = 50%\)，快变区域频繁触发而保留显著补丁，静态区域很少触发而被大幅剪除。

保留补丁按段拼接为稀疏序列，每块保留其在完整网格中的位置编码，旋转位置方案不做修改，仅在保留索引处收集，时间信息由少量可学习帧嵌入补偿，位于段内相对帧序号 \(r\) 的补丁在嵌入后叠加对应嵌入，这是视觉编码器新增的唯一参数。段内注意将感受野从单帧扩大至锚段内全部保留补丁，使完整锚帧与稀疏非锚帧交换被剪枝移除的跨帧上下文，算子本身不变，仅改变打包分组，因而兼容融合内核。名义上注意矩阵乘法成本上升，相对因子为 \(\rho^2 L\)，但 \(L \le 16\) 时词元线性投影与前馈仍主导并随保留比例下降，实测在全注意下仍取得 1.52× 计算量下降与 1.82× 延迟加速。

### 音频合并、蒸馏与轻量分布适配的训练边界

音频合并针对下游词元冗余而非编码器侧计算，复用同一重要性信号 \(\phi\)，同时服务跨模态锚点绑定与音频合并，除末层轻量查询键计算外无需新增评分器与额外前向。按重要性取最靠前的词元原样保留为音频锚点集合，独立于视觉锚帧，这些锚点作为合并硬边界，合并永不跨越显著音频事件。锚点将音频时间轴切为区间，每区间按长度比例分配上下文宿主数量，并选择重要性最高的词元担任宿主。

每个剩余非宿主词元分配给时间最近的宿主，形成永不跨越锚点的连续单元。每单元取与宿主余弦相似度最高的至多 \(G\) 个成员构成子集，宿主经相似度加权残差更新吸收该子集，权重为单元内归一化指数权重，权重和为 1，因而子集非空时原始宿主恰占更新表示的一半，未选中成员直接丢弃。该操作免训练，音频嵌入先分离再合并，梯度不流经音频压缩，结果直接送入下游语言模型。

蒸馏阶段仅更新视觉编码器与其帧嵌入，其余参数冻结。冻结教师对每帧密集编码，学生对剪枝后段序列编码，损失仅在学生实际保留的位置对齐，教师不监督被丢弃词元。损失结合平滑绝对误差与余弦距离，权重平衡两者，并在合并前后双处对齐，对暴露深层堆叠特征的骨干还对齐对应层特征。训练遵循课程安排，逐步加长学生所见分段，以缓解激进剪枝下的优化难度。随后仅调词元合并器以映射压缩输出，第二阶段数据为 LLaVA-Video-178K。最后冻结编码器与合并器，仅调语言模型 400 步，数据为 LongVALE 与 OmniVideo-100K，前者提供音频视觉时间对齐的显式监督，后者提供结构化脚本与证据链的广义理解语料，未压缩基线以相同数据与相同训练安排上训练，以隔离压缩效应。

推理时剪枝发生在编码器输入，段打包后走标准双向注意，无定制算子与动态布局，可直接沿用现有推理加速框架。评测按 2 FPS 采样并上限 256 帧，每帧至多 320 个视觉词元。延迟区分三档口径，仅 GPU 执行的 Total TTFT、含预处理与 CPU 计算及传输的 E2E TTFT，以及单独隔离视觉编码器执行的 ViT TTFT，加速比均相对完整序列计算。准确率取五基准官方指标的算术平均，而非按样本合并，换指标或换基线另起比较，避免跨量纲相减。

### 五基准平均与三级延迟拆解的主结果

评测覆盖 VideoMME、VideoMME v2、DailyOmni、WorldSense 与 OmniVideoBench，报告各基准官方指标与五基准算术平均，准确率越高越好，延迟越低越好。视频按 2 FPS 采样并上限 256 帧，每帧至多 320 个视觉词元。默认工作点为视觉保留比例 50% 与音频保留比例 50%，仅 FastV 压缩视觉而保留全部音频。视觉与合并器适配旨在容纳压缩而非增强能力，未压缩完整序列与可复现基线使用相同数据与相同训练安排，仅 OmniSIFT 因训练数据不可得而使用官方权重，比较时需留出该不公平前提。效率在单块 NVIDIA H200 141 GB 上测得，区分 Total TTFT、E2E TTFT 与 ViT TTFT。

为观察压缩比从 50% 增至 70% 时的准确率与效率权衡，横轴为压缩比，纵轴为五基准平均分。图中上方方形曲线对应 Qwen3-Omni-30B-A3B，下方圆形曲线对应 Qwen2.5-Omni-7B，三色分别对应 DyCoke、OmniZip 与 ASC。压缩比定义为移除词元占比，保留比例均为 50% 起步。下面细读两组曲线在各压缩比下的高低顺序与例外，区分不同峰位的曲线，不笼统称全面高于。重点比较 50% 与 70% 两端以及中段的相对位置，留意 Qwen3 一侧的微小反超。

![原论文 Figure 3：Accuracy–efficiency trade-off under different compression ratios.](/audio-research-portal/images/papers/2612.19628/figure-3-2b3e52e606854432.png)

*论文图 3：两骨干在不同压缩比下的五基准平均分变化趋势（原论文 Figure 3）。*

在 Qwen2.5-Omni-7B 一侧，50% 压缩比下五基准平均分 ASC 为 51.7 分，高于 DyCoke 的五基准平均分 50.6 分与 OmniZip 的五基准平均分 50.4 分。在 65% 压缩比下五基准平均分 ASC 为 50.6 分，仍高于 OmniZip 的五基准平均分 49.5 分与 DyCoke 的五基准平均分 47.8 分。在 70% 压缩比下五基准平均分 ASC 为 49.5 分，高于 DyCoke 的五基准平均分 47.4 分与 OmniZip 的五基准平均分 48.1 分。在 Qwen3-Omni-30B-A3B 一侧，50% 压缩比下五基准平均分 ASC 为 56.4 分，略高于完整序列的五基准平均分 56.3 分。在 70% 压缩比下五基准平均分 ASC 为 53.6 分，略低于 OmniZip 的五基准平均分 53.9 分但高于 DyCoke 的五基准平均分 53.4 分，差异微小而 ASC 在其余压缩比保持稳定，不存在全面高于的单一曲线。

下表先列出 Qwen2.5-Omni-7B 骨干在 GPU 侧 Total TTFT 的完整序列基线与 ASC 可运行策略（Qwen3-Omni-30B-A3B 的对应延迟与加速比见表后正文拆解），保留比例均为 50%，加速比相对完整序列计算，数值为毫秒与倍数。完整序列为未压缩基线，ASC 为实际可运行的压缩策略，表中加速比越大表示越快，延迟越低越好。表后拆解 3 级延迟、计算量、显存与平均分变化，并指出编码后基线的瓶颈与未做人工听测的前提。

| 骨干模型 | 完整序列 Total TTFT | 压缩后 Total TTFT | 加速比 |
| --- | --- | --- | --- |
| Qwen2.5-Omni-7B | 2561 ms | 1182 ms | 2.17× |

在 Qwen2.5-Omni-7B 上 Total TTFT 从 2561 ms 降至 1182 ms，在 Qwen3-Omni-30B-A3B 上 Total TTFT 从 1650 ms 降至 750 ms，分别对应加速比 2.17× 与加速比 2.20×。细拆 Qwen2.5 一侧，ViT TTFT 从 939 ms 降至 423 ms，对应加速比 2.22×，E2E TTFT 从 3247 ms 降至 1868 ms，对应加速比 1.74×，总计算量从 1638 TFLOPs 降至 572 TFLOPs，峰值显存从 28.9 GB 降至 22.1 GB。编码后基线 ViT TTFT 停留于 939 ms，E2E 加速比仅为 1.37× 至 1.39×。五基准算术平均分上，Qwen2.5-Omni-7B 对应完整序列为 51.3 分而 ASC 为 51.7 分，Qwen3-Omni-30B-A3B 的五基准算术平均分对应完整序列为 56.3 分而 ASC 为 56.4 分，DailyOmni 基准分较完整序列提升 2.3 分而 WorldSense 基准分较完整序列下降 0.9 分，本文未报告人工听测，仅以基准准确率与延迟论证。

### 分段、选择与适配隔离出的增益与例外

#### 动态分段相比固定长度的稳定性

为隔离动态分段的作用，在相同保留比例下比较动态分段与 4、8、12、16 帧固定长度，柱为各基准相对动态的分数变化，折线为其平均。横轴为分段长度，纵轴为分数差，零线以上为优于动态，零线以下为劣于动态。下面细读各长度下的正负分布与平均走势，指出最高单柱与最低单柱所在条件，并解释过长分段混合无关事件的代价。

![原论文 Figure 4：Effect of segment length under a matched keep ratio.](/audio-research-portal/images/papers/2612.19628/figure-4-fabc2eff8b99aa35.png)

*论文图 4：固定分段长度相对动态分段的各基准分数变化与平均走势（原论文 Figure 4）。*

在固定长度 16 帧条件下，五个基准分数变化柱全部为负，VideoMME 分数变化为负 0.8 分，DailyOmni 分数变化为负 0.6 分，其余三柱分数变化为负 0.4 分至负 0.5 分，平均分数变化为负 0.6 分，表明过长分段会混合无关事件。在固定长度 8 帧条件下，VideoMME 分数变化为正 0.2 分，DailyOmni 分数变化为正 0.3 分，其余三柱分数变化为 0.0 分至负 0.5 分，平均分数变化为负 0.2 分，为最强的固定替代。在固定长度 12 帧条件下，DailyOmni 单柱分数变化高达正 0.5 分，但其余柱分数变化为负 0.1 分至负 0.5 分，平均分数变化为负 0.3 分。在固定长度 4 帧条件下，DailyOmni 分数变化为正 0.4 分而 OmniVideoBench 分数变化低至负 0.7 分，平均分数变化为负 0.4 分。动态分段平均最优，无固定长度在各基准持续最优。

#### 蒸馏与选择机制的增益

下表在 Qwen2.5-Omni-7B 上保留其余流程，仅替换或去掉单一因素，报告 VideoMME 与 DailyOmni 两列，数值越高越好。完整 ASC 为实际可运行策略，其余行为消融变体，表后逐项比较两列绝对分数并说明各因素可隔离的增益，同时指出最小与最大增益所在环节。

| Variant | VideoMME | DailyOmni |
| --- | --- | --- |
| ASC (full) | 70.6 | 65.8 |
| Original ViT (unadapted) | 63.3 | 56.8 |
| w/o merger/LLM adaptation | 67.2 | 59.2 |
| w/o ITP (use EVS) | 69.9 | 65.4 |
| Per-frame independent encoding | 69.7 | 64.4 |
| w/o cross-modal binding (𝑤=0) | 70.4 | 65.3 |

完整 ASC 在 VideoMME 上的基准分为 70.6 分。完整 ASC 在 DailyOmni 上的基准分为 65.8 分，两列均为展示表同组最高。直接复用原始视觉编码器的变体在 VideoMME 上的基准分为 63.3 分。直接复用原始视觉编码器的变体在 DailyOmni 上的基准分为 56.8 分，蒸馏隔离了稀疏跨帧建模的增益。未做合并器与语言模型适配的变体在 VideoMME 上的基准分为 67.2 分。

未做合并器与语言模型适配的变体在 DailyOmni 上的基准分为 59.2 分，合并器适配隔离了分布偏移的残余增益。换用 EVS 选择的变体在 VideoMME 上的基准分为 69.9 分。换用 EVS 选择的变体在 DailyOmni 上的基准分为 65.4 分，积分触发隔离了时间累积的增益。逐帧独立编码的变体在 VideoMME 上的基准分为 69.7 分。逐帧独立编码的变体在 DailyOmni 上的基准分为 64.4 分，段内联合编码隔离了上下文建模的增益。

去掉跨模态绑定的变体在 VideoMME 上的基准分为 70.4 分。去掉跨模态绑定的变体在 DailyOmni 上的基准分为 65.3 分，音频绑定隔离了边界检测的互补增益。

#### 语言模型适配前的保真度

下表比较语言模型适配前完整序列与 ASC 的保真度，两者均未做语言模型适配，报告五基准分数。完整序列为未压缩基线，ASC 为压缩表示，表后解释 DailyOmni 例外与恢复条件，并说明时间证据是否被不可逆删除。

| Configuration | VME | VMEv2 | DailyOmni | WS | OVBench |
| --- | --- | --- | --- | --- | --- |
| Full Tokens | 68.3 | 27.0 | 63.5 | 45.8 | 33.7 |
| ASC | 68.3 | 27.3 | 60.5 | 46.4 | 35.8 |

在 VME 上完整序列的基准分为 68.3 分而 ASC 的基准分为 68.3 分，两者持平。在 VMEv2 上完整序列的基准分为 27.0 分而 ASC 的基准分为 27.3 分，压缩表示略优。在 DailyOmni 上完整序列的基准分为 63.5 分而 ASC 的基准分为 60.5 分，为唯一明显下降。在 WS 上完整序列的基准分为 45.8 分而 ASC 的基准分为 46.4 分，压缩后更优。在 OVBench 上完整序列的基准分为 33.7 分而 ASC 的基准分为 35.8 分，压缩后更优。DailyOmni 下降集中在音频视觉事件对齐与事件序列两类，表明词元布局改变扰动了细粒度同步。仅 400 步适配后 ASC 在 DailyOmni 上的基准分恢复至 65.8 分，表明压缩未不可逆删除时间证据，初始下降反映语言模型与压缩组织的失配。

### 假设边界、未验证条件与复现前提

方法假设每段 4–16 帧的二次注意成本不会抵消剪枝收益，预算上限保留强制长度锚点以维持分段完整。视觉变化取像素级 RGB 差，音频显著性取末层注意接收质量，复用同一信号完成绑定与合并。跨模态耦合仅作用于边界触发，而非流间引导或解码器侧选择，各模态按自身瓶颈合并，视觉侧节省编码计算而音频侧节省下游词元。阈值比较为 \(a \ge \theta\) 时保留，否则剪除，\(w = 0\) 时对应纯视觉检测。

未验证范围包括多卡并行、流式分块的前瞻窗口与缓存，以及超过 256 帧上限的外推行为。Qwen3 全注意下仍有加速，但窗口化程度不同，二次开销占比会有差异。WorldSense 基准分较完整序列低 0.9 分提示部分真实感知仍受益于稠密证据，70% 压缩比下 ASC 在 Qwen3 上略低于 OmniZip，权衡边界需按任务留有余量。本文未报告人工听测与方差区间，失效案例仅见 DailyOmni 适配前下降，缺大规模主观评价。

工程上预编码剪枝加段打包不改算子本身，可沿用标准加速框架，无定制内核与动态布局负担。三阶段适配成本较低，视觉蒸馏对齐保留位置，合并器轻量调优桥接残余偏移，语言模型仅 400 步。论文给出代码链接，该链接当前可达但归属标注为第三方，不证明作者已开源，权重是否提供下载与系统是否可直接运行原文未披露。复现需按 2 FPS、上限 256 帧、每帧至多 320 个词元、视觉保留比例 50% 与音频保留比例 50% 及相同数据安排对齐完整序列基线，否则差异无法归因于压缩。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：评测按 2 FPS 采样，上限 256 帧，每帧至多 320 个视觉词元，分段长度约束为 4–16 帧，视觉保留比例与音频保留比例均为 50%，压缩比定义为移除词元占比，延迟以 ms 计，加速比相对完整序列计算，音频采样率与帧步长原文未披露
- **训练与评测数据**：视觉蒸馏与合并器适配使用 LLaVA-Video-178K，语言模型适配 400 步使用 LongVALE 与 OmniVideo-100K，评测覆盖 VideoMME、VideoMME v2、DailyOmni、WorldSense 与 OmniVideoBench，未压缩基线与可复现基线使用相同数据与相同训练安排，仅 OmniSIFT 因训练数据不可得而使用官方权重
- **算力与训练耗时**：效率在单块 NVIDIA H200 141 GB 上测得，区分仅 GPU 执行的 Total TTFT、含预处理与 CPU 计算及传输的 E2E TTFT 与仅视觉编码器的 ViT TTFT，训练所用硬件型号数量与训练耗时原文未披露
- **核心超参数与配置**：目标保留比例为 50%，阈值经二分搜索匹配保留比例，融合权重为标量且当 w = 0 时退化为纯视觉检测，分段上限为 16 帧，衰减系数与损失权重等其余超参原文未披露，温度等缺值不补
- **推理速度与部署开销**：在 Qwen2.5-Omni-7B 上 Total TTFT 从 2561 ms 降至 1182 ms，加速比为 2.17×，ViT TTFT 从 939 ms 降至 423 ms，加速比为 2.22×，E2E TTFT 从 3247 ms 降至 1868 ms，加速比为 1.74×，总计算量从 1638 TFLOPs 降至 572 TFLOPs，峰值显存从 28.9 GB 降至 22.1 GB
- **开源产物与协议状态**：论文给出代码链接，该链接当前可达但归属标注为第三方，不证明作者已开源，权重是否提供下载与系统是否可直接运行原文未披露，演示与数据公开状态原文未明确说明
- **附录与补充材料要点**：所给材料未见附录

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.19628v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：Qwen2.5-Omni-7B 上平均分 51.7 超越 Full Tokens 51.3 及 DyCoke 50.6 等压缩基线，GPU 总首词元时间 2561 ms 降至 1182 ms 实现 2.17 倍加速。

- 核心优势：视觉编码器首词元时间 939 ms 降至 423 ms 达 2.22 倍加速，端到端 3247 ms 降至 1868 ms，峰值显存 28.9 GB 降至 22.1 GB 且计算量同步下降。

- 核心优势：直接消融中完整 ASC 在 VideoMME 为 70.6 高于 EVS 变体 69.9 及逐帧独立编码 69.7，DailyOmni 亦同步领先，验证时序累积与片段联合编码贡献。

- 主要短板：WorldSense 上 ASC 为 50.1 低于 Full Tokens 的 51.0 且 DailyOmni 65.8 低于 OmniSIFT 的 69.9，Qwen3 VideoMME v2 亦落后，并非全指标最优。

- 主要短板：跨模态权重 w、下限 c_min、阈值 θ、衰减 α、损失权重 λ 与成员数 G 及优化器与蒸馏数据来源等关键数值均未说明，复现缺口集中。

- 主要短板：仓库链接已验证可达但显示权重文件未检出且许可证未声明，模型权重与开源协议缺失属部分公开。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：muse-spark-1.3-contributor

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-15 音频研究日报](/audio-research-portal/posts/2026-12-15/)
