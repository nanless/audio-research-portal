---
title: "Encode, Mix, then Read: An Adapted Token-Pruning Strategy for Encoder-Free Omnimodal LLMs"
date: 2026-12-23
draft: false
tags: [音视频问答, 模型剪枝, 多模态模型, 高效推理, 可解释性]
categories: [论文速递]
description: "论文用模态顺序干预、逐层表示相似度和注意力敲除定位编码、混合、读取三个深度区间，并据此构造无训练剪枝策略，在多项视听基准上以约一半预填充算力保留接近稠密模型的准确率。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.33695"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无编码器全模态模型如何按信息流剪枝视听词元"
paper_digest_original_title: "Encode, Mix, then Read: An Adapted Token-Pruning Strategy for Encoder-Free Omnimodal LLMs"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.33695v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.33695v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.33695v1.pdf"
paper_digest_version_manifest_sha256: "2630817805180ff8627fe3ed3d73ce8bef33324097e01300b211a8dc5ea52c7f"
paper_digest_primary_task: "音视频问答"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "29a8c3e37d5cfebc43588a57ee94b2466591808d8731a4731df7605c5c9fd8f0"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-question-answering","label":"音视频问答"},{"facet":"method","id":"method.pruning","label":"模型剪枝"},{"facet":"model_family","id":"model_family.multimodal","label":"多模态模型"},{"facet":"research_focus","id":"research_focus.efficiency","label":"高效推理"},{"facet":"research_focus","id":"research_focus.interpretability","label":"可解释性"}]
paper_digest_primary_method: "模型剪枝"
paper_digest_score: 7.0
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "论文用模态顺序干预、逐层表示相似度和注意力敲除定位编码、混合、读取三个深度区间，并据此构造无训练剪枝策略，在多项视听基准上以约一半预填充算力保留接近稠密模型的准确率。"
paper_digest_reader_sections: [{"heading":"共享解码器中的长视听序列为何不能直接套用编码器后剪枝","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"按 AVT 组织输入，并在编码、混合、读取三段的边界剪枝","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"以 1 秒片段为例追踪词元序列的两次收缩","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"无训练前向的选择器开销与预填充计时口径","index":4,"kind":"component","roleLabel":"核心机制"},{"heading":"跨基准主比较与既有剪枝的深度对齐迁移","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"模态顺序改变表示，早期层先形成类编码器特征","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"混合与读取通路的定位，以及深度和保留位置的受控消融","index":7,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"适用边界、复现前提与无法合并计算的成本","index":8,"kind":"synthesis","roleLabel":"实践与复现"}]
paper_digest_authors: [{"affiliations":["LTCI, Télécom Paris, Institut Polytechnique de Paris, France"],"name":"Hugo Malard"},{"affiliations":["LTCI, Télécom Paris, Institut Polytechnique de Paris, France"],"name":"Michel Olvera"},{"affiliations":["Adobe Research, USA"],"name":"Prem Seetharaman"},{"affiliations":["NVIDIA, France"],"name":"Slim Essid"},{"affiliations":["LTCI, Télécom Paris, Institut Polytechnique de Paris, France"],"name":"Gaël Richard"},{"affiliations":["New York University, USA"],"name":"Juan Pablo Bello"},{"affiliations":["Inria at Université Grenoble Alpes, CNRS, LJK, France"],"name":"Stéphane Lathuilière"}]
paper_digest_abstract_sha256: "5a1df004c139b78f67b9877a88de9db0630f6d9e2a4bcb527a77189601f6714b"
paper_digest_sidecars: {"citation.bib":{"sha256":"ba9a533bb2064d12531b4c3e626c56199c4b16ae3ebc1aca39af9882766f29fa","url":"/audio-research-portal/client/papers/2026-12-23/2612-33695/citation.bib"},"citation.json":{"sha256":"71101adea42ec8d35a4209b52ec1cba3861b2af38040e22eb16b04a557a45231","url":"/audio-research-portal/client/papers/2026-12-23/2612-33695/citation.json"},"citation.ris":{"sha256":"4e18d869072850f220744bf674922fa923c106bcd72a91883c2ff843ff6ad926","url":"/audio-research-portal/client/papers/2026-12-23/2612-33695/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"139a4b7ba0f0afdbb0964e2a6334319d593c5c081e6632a544cc06dd26fcf33f","url":"/audio-research-portal/client/papers/2026-12-23/2612-33695/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "0468b3cfceaea95dffcce96d2c1a58202508b20ee8a2b127b0274bc32506d914"
paper_digest_api_reader_article_sha256: "e452302a20e91676db812f24ef1c4bb8b8832083a2a45fd85432d83410dcfa71"
paper_digest_api_reader_plan_sha256: "cd39b44e48ec3c20ff95a5dc3c2c95be8385bcf4012ad7ab5d05d53a793854c9"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "5ad37cf860d5d1d8eddc646292c380c89e644c374bf77c2725a60bc851c04dfd"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 0
paper_digest_api_reader_structured_artifacts_sha256: "daf5a60ed8fe65456d85fd6170767ef427f2bd98b134e5c6600758f01322f029"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "cf1f9b4710c7d08dcf541fa7b53f2f8944292eca60400a0731666eb13624a4c5"
paper_digest_api_reader_author_count: 7
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "05a1cf243f3fcdd2dbfb0b78a5bf589b7153f34487f71ffbc21428406405da66"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 无编码器全模态模型如何按信息流剪枝视听词元

> 英文题目：*[Encode, Mix, then Read: An Adapted Token-Pruning Strategy for Encoder-Free Omnimodal LLMs](https://arxiv.org/abs/2612.33695v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding) → [音视频问答](/audio-research-portal/papers/?concept=task.av-question-answering)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型剪枝](/audio-research-portal/papers/?concept=method.pruning)
- **研究重点**：[高效推理](/audio-research-portal/papers/?concept=research_focus.efficiency)；[可解释性](/audio-research-portal/papers/?concept=research_focus.interpretability)
- **模型家族**：[多模态模型](/audio-research-portal/papers/?concept=model_family.multimodal)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.0/10** | 创新 7.4/10 | 技术严谨 7.1/10 | 实验充分 7.4/10 | 清晰度 7.2/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 5.4/10 | 工程/实践 6.8/10


## 👥 作者与机构

- Hugo Malard：LTCI, Télécom Paris, Institut Polytechnique de Paris, France
- Michel Olvera：LTCI, Télécom Paris, Institut Polytechnique de Paris, France
- Prem Seetharaman：Adobe Research, USA
- Slim Essid：NVIDIA, France
- Gaël Richard：LTCI, Télécom Paris, Institut Polytechnique de Paris, France
- Juan Pablo Bello：New York University, USA
- Stéphane Lathuilière：Inria at Université Grenoble Alpes, CNRS, LJK, France

## 📌 核心摘要

**问题与瓶颈：** 无独立模态编码器的全模态大语言模型把原始音频、视频块和问题文本送入同一共享解码器，由它同时形成声学和视觉表示并生成文本答案。其代价是大量低层音频、视觉词元必须经过初始前缀计算；既有剪枝方法多假设专用编码器已在这一接口之前产出语义完备特征，无编码器架构没有这样的边界。过早删除词元可能破坏仍在形成的表示，因此需要先确定剪枝在深度和序列位置上的安全时点。

**核心思路与方法架构：** 作者在 Gemma-4-12B 上改变音频、视频、问题块的排列，结合中心化核对齐（CKA）、注意力敲除和逐层表示分析，识别出 Encode（形成单模态特征）、Mix（整合跨帧和跨模态信息）和 Read（从条件化文本和近期视觉词元读取答案）三个重叠区段。据此选用音频→视频→文本（AVT）顺序，使问题块能读取两种感官证据并让视频靠近答案读出位置。完整方法免训练：L7 前不剪枝；L7 后对每帧视觉词元做余弦最远点采样，保留 60% 并维持所有帧的时间覆盖；L29 后只留剩余视觉序列末端最近 30%，音频和问题词元不变，最终由最后一个前缀位置生成答案。

**关键实验与核心代价：** 在 AVUT 上，仅把原始 VTA 稠密布局改为 AVT，准确率由 56.0% 升至 65.8%，相对原始报告增量为 9.8 个百分点，解码器 prefill FLOPs 仍为 100.0%。完整方法为 63.4% 和 54.8% 稠密 FLOPs，较稠密 AVT 低 2.4 个百分点，并相对减少 45.2% 的初始解码器计算。同表 OmniDrop 为 57.4% 和 57.4% 稠密 FLOPs，FastAV（k=0.15）为 14.3% 和 57.8%；Daily-Omni 上本文为 63.3%、稠密为 63.8%，WorldSense 上本文为 44.3%、稠密为 45.7%，AVHBench 两个方向幻觉任务上分别为 85.1%/85.7% 与 70.0%/68.2%（Acc./F1），对应稠密为 84.9%/85.0% 与 68.6%/65.2%。选择器在 A100 上每例为 0.255 s，H100 首词元时延为 730–958 ms，稠密推理为 1,380 ms。

**适用边界与深读导览：** 主要机制分析在 Gemma-4-12B 上完成，跨架构结果来自按相对深度向 42 层的 Inkling-Small 迁移剪枝边界；基准均为音视频任务，未验证纯音频、音乐、长视频、流式生成或重新训练后的适配。OmniDrop 官方代码不可用，作者重新实现了解码器侧剪枝；若干比较取接近而非完全相同的 FLOPs。注意力敲除只覆盖特定路径，CKA 只是表示相似度，不能替代完整因果机制；Qwen3-Omni 的全注意力对照仅基于 24 个答对问题，主注意力敲除则基于 92 个正确回答的音频视觉问题。深读应同时查看匹配预算、成本口径和失败或例外结果。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

## 🧭 深度解读

### 共享解码器中的长视听序列为何不能直接套用编码器后剪枝

无编码器全模态模型把音频、视频和语言放进同一个共享大语言模型解码器中，让感知表示和任务推理一起学习，省去独立声学与视觉编码器。好处是表示能直接适配下游任务，代价是大量低层音频和视觉词元要在解码器里逐层计算。论文以 30 秒片段说明量级：音频约 750 个词元，按约 40 ms 一个词元计算；1 fps 视觉输入最多可有 8,400 个视觉词元，视觉序列在长度上占主导。

已有词元剪枝多用于有编码器框架，在那里独立编码器先形成单模态特征，再在编码器输出或语言模型早期层内删词元，因而可以假设特征已具语义、最早层的词元重要性也有意义。无编码器模型缺少这一明确边界：低层音频和视觉表示仍在共享解码器内部形成，早期删减需要避开后续任务仍在构造的信息。

论文因此在模型保持原有权重的前提下，用三类干预定位信息流：交换 A（音频）、V（视频）、T（问题文本）三个整块的顺序，观察因果掩码允许哪些跨模态访问；用与 Wav2Vec2、DINOv2 等冻结参考特征的逐层相似度看单模态特征何时形成；再按解码器深度屏蔽选定注意力通路，观察正确答案概率怎样变化。由此把计算概括为编码、混合、读取三个随深度变化的区间，并导出只在推理前向中执行的剪枝流程。整个过程保持既有参数与权重，只改变推理时的前向计算。

### 按 AVT 组织输入，并在编码、混合、读取三段的边界剪枝

因果掩码只允许后出现的词元读取前面的词元，于是整块顺序直接决定音频、视频和问题之间的信息路。主实验在 AVUT 上比较 4 种顺序，AVT 把音频放在最前、视频放在问题前，使体积较小且承载声学证据的音频流保留，同时让视频紧邻问题。对 Gemma-4-12B，后续机制分析固定在 AVT 布局。

机制结论给出三个深度区间。编码阶段覆盖 L0–L11，早期层先把低层音频、视觉词元加工成接近独立单模态编码器的逐帧特征；第一个相似度峰在 L7 或更早出现，先后随模态略有差异，故 L7 是最早可做空间筛选的决策点；L8 至 L11 仍有单模态精炼。混合阶段覆盖 L12–L29，剩余特征继续精炼，并在帧间和模态间整合、把视听证据写入问题词元。读取阶段覆盖 L30–L47，用于生成答案的最后前缀位置主要依赖已经受问题条件化的文本状态和一个近期视觉后缀。

据此，完整方案保持音频和问题词元完整，只压视觉流。L7 前全部保留；第 7 层后，在每一帧内独立保留 60% 的图像块词元，所有帧都留下；第 29 层后再保留剩余视觉词元序列里最近的 30% 作为后缀，更早的视觉词元删去。空间筛选采用余弦最远点采样，评分来自当层视觉隐藏状态；末端筛选按序列位置保留后缀。两步都只改变前向传播时的序列内容，解码器预填充的浮点运算次数（FLOPs）随之减少。音频、问题文本与各帧视觉词元在三个深度段中的保留关系，可沿下面的流程直接核对。

![原论文 Figure 6：Regime-aware pruning in the shared decoder.](/audio-research-portal/images/papers/2612.33695/figure-5-388562f192dbee46.png)

*论文图 5：按解码深度分段的视听词元剪枝流程：编码后逐帧空间采样，混合结束后保留近期视觉后缀（原论文 Figure 6）。*

流程中第一把剪刀在 L7 后，对每一帧做空间采样；第二把在 L29 后按正文方法定义只保留视觉序列末端最近一段后缀；原论文示意图中右侧 Readout pruning 容器的绿色保留块之后、Question 词元之前仍画有蓝色虚线删除词元，绘制位置与“末端后缀”的文字定义存在图示歧义，应按正文方法定义理解，不能据示意框位断言保留块并非末端后缀。，与前一步的逐帧等量保留形成区别。紫色音频条和深色问题词元始终存在，蓝色视频条中的实线为保留词元、虚线为删除词元。底部三个深度带说明，L8–L11 虽已开始空间剪枝，仍处于早期特征精炼阶段，因此剪枝区间与三个机理区间是重叠关系，两段区间在深度上交错。

### 以 1 秒片段为例追踪词元序列的两次收缩

先用一个 1 秒教学例串起数据流，所有维度按论文给出的速率折算，张量形状以模型规格为准。音频波形先变为音频词元，约每 40 ms 一个，因此 1 秒约 25 个；视频按 1 fps 取一帧，由论文给出的 30 秒最多 8,400 个视觉词元折算，单帧最多约 280 个；问题文本词元数随问题而变，本例长度由具体提问决定。下面只追踪词元个数和所在位置，音频采样率、通道数、每帧图像块网格、词元隐藏维度和文本词元化细节属于模型规格。

输入按 AVT 排成 3 段连续序列：约 25 个音频词元在前，一帧的最多约 280 个视觉图像块词元居中，问题词元在后。L0–L7 中三块都送入同一解码器；因果掩码允许视频访问音频、问题访问前两块，前块对后块的访问关闭。多数层是滑动窗口注意力，每六层中有五层如此，另一层为全注意力，因此远处早期块的可见性还受局部窗口约束。到 L7 时，音频和视觉隐藏状态都已出现与各自单模态编码器参考特征接近的峰；音频和问题的每个词元继续保留。

第 7 层后只对视觉块执行逐帧余弦最远点采样。教学例只有一帧，若其实际图像块数取上限约 280，60% 就是最多约 168 个保留；实际数目取决于该帧真实词元数，上述数字是按上限做的算术说明。选择时先看哪些视觉隐藏状态离该帧均值最近，以它作为起点，再反复加入与已保留集余弦距离最大的词元，直到达到预算。结果是序列在 L7 后第一次缩短，音频和问题长度保持原样；具体隐藏维度见模型规格。

缩短后的视觉序列和完整音频、问题序列继续穿过 L8–L29。保留下来的各帧词元让中间层能够跨帧整合；最终混合阶段把证据写入问题状态。到 L29 后，再按当前序列顺序保留最近 30% 的剩余视觉词元，其余更早视觉词元移除，序列第二次缩短。随后的 L30–L47 中，最后前缀位置主要读取已条件化的问题文本状态和这一视觉后缀来解码答案。流程的输出是答案；原始采样与隐藏宽度属于模型规格层面的参数。

### 无训练前向的选择器开销与预填充计时口径

方法直接使用既有模型权重，剪枝规则全部在前向推理中执行，模型参数与检查点保持原样。Gemma-4-12B 与用于迁移检查的 Inkling-Small 都使用原有权重，剪枝在每层到达指定深度时删去视觉词元位置。空间选择器采用余弦最远点采样，评分来自当层的视觉隐藏状态，按距离选取；末端规则按序列位置取最近后缀。方法适配改变的是推理路径，模型训练状态保持原样。

选择器与解码器成本分开计量。论文表格报告的是解码器预填充阶段的 FLOPs；剪枝本身在运行时要计算余弦距离，这部分归入首个答案词元的时延（TTFT）口径，与上述 FLOPs 分列。逐帧选择只在每一帧内部比较，全局选择会把不同帧也放在一起比较，在相同保留比例下准确率更低且运行更慢。部署账本需要同时列入选择器开销与删减词元后的解码成本。

推理成本可分成三个层次：FLOPs 只覆盖解码器预填充；TTFT 到首个答案词元为止，含选择器；完整答案生成还要继续解码，论文报告集中在解码器预填充，完整生成的总时延、吞吐量或实时因子（RTF）属于另一组测量口径。主配置把预填充 FLOPs 降到稠密 AVT 的 54.8%，但 H100 上相应配置的 TTFT 为 766 ms，稠密为 1,380 ms；两者比例不同源于测量对象与并行执行的差异。显存占用属于另一项资源口径，预填充 FLOPs 比例与端到端加速比分属不同测量对象。

### 跨基准主比较与既有剪枝的深度对齐迁移

主比较在 AVUT、Daily-Omni、WorldSense 与 AVHBench 上进行。表内准确率与 AVUT FLOPs 都以百分比报告，FLOPs 是相对于稠密 AVT 的解码器预填充成本；各方法沿用各自报告的保留配置，成本接近但账本略有差异。除特别说明，本文方案在第 7 层后每帧保留 60%、在第 29 层后保留最近 30% 的视觉词元。AVHBench 的 2 个方向列内各以“准确率/F1” 的顺序报告。

| Method | Acc. | AVUT FLOPs | Daily-Omni Acc. | WorldSense Acc. | AVHBench (Acc./F1) Audio-driven Video Hallucination | Video-driven Audio Hallucination |
| --- | --- | --- | --- | --- | --- | --- |
| Dense AVT | 65.8 | 100.0 | 63.8 | 45.7 | 84.9/85.0 | 68.6/65.2 |
| FastAV (k=0.15) | 14.3 | 57.8 | 21.2 | 35.4 | 79.2/77.6 | 62.0/51.8 |
| OmniDrop (pf =0.64) | 57.4 | 57.4 | 58.1 | 42.9 | 82.8/82.4 | 64.8/57.1 |
| Ours (FPS + recency) | 63.4 | 54.8 | 63.3 | 44.3 | 85.1/85.7 | 70.0/68.2 |

AVUT 的准确率与成本列中，本文方法为 63.4% 和 54.8%，对比 OmniDrop 的 57.4% 和 57.4%，准确率高 6.0 个百分点且预填充 FLOPs 少 2.6 个百分点；距稠密 AVT 的 65.8% 低 2.4 个百分点。Daily-Omni 上，本文方法 63.3% 距稠密 63.8% 仅 0.5 个百分点，比 OmniDrop 的 58.1% 高 5.2 个百分点。WorldSense 上，本文方法 44.3% 比 OmniDrop 的 42.9% 高 1.4 个百分点，但比稠密 45.7% 低 1.4 个百分点。FastAV 的 14.3% 被原文归为低于随机机会且常给出无效选项，说明该配置删掉近期视听词元会造成失效；不同剪枝规则的降准幅度存在差异。

AVHBench 的音频驱动视频幻觉子项，本文方法为 85.1/85.7，稠密为 84.9/85.0，OmniDrop 为 82.8/82.4；相对稠密分别高 0.2 与 0.7 个百分点。视频驱动音频幻觉子项，本文方法为 70.0/68.2，稠密为 68.6/65.2，OmniDrop 为 64.8/57.1；相对稠密分别高 1.4 与 3.0 个百分点。超过稠密只在这两个子项及给定协议内成立，其他幻觉类别仍按分项结果判断；论文提出删去冗余视觉词元可能减少生成中的虚假证据，这一机制作为解释提出。

#### 既有方法的深度对齐迁移

为区分方法收益与特定选择器，论文把 VisionZip、OmniZip、OmniDrop、FastAV 等既有剪枝改放到新发现的边界：能延后的早期选择从 L0 或 L5 移到 L7，语言模型内的晚期选择再移到 L29，并调整保留率，使原版与迁移版接近约 54% 的预填充 FLOPs。这个比较覆盖可重实现的变体；论文自行重实现 OmniDrop 的解码器侧剪枝，并聚焦适用于无编码器模型的步骤。不同方法原版的预算也略有差异，逐项比较时连同成本一起看。

| Method | Variant | Early pruning | Late pruning | Acc. | FLOPs |
| --- | --- | --- | --- | --- | --- |
| Dense | Default order (VTA) | — | — | 56.0 | 100.0 |
|  | Organized order (AVT) | — | — | 65.8 | 100.0 |
| VisionZip | Direct transfer | L0 | — | 53.4 | 54.2 |
|  | Regime-aligned | L7 | — | 57.8 | 54.2 |
| OmniZip | Direct transfer | L0 A+V | — | 55.3 | 53.6 |
|  | Regime-aligned | L7 A+V | — | 54.7 | 54.3 |
| OmniDrop | Unmodified | — | L5+ | 57.4 | 57.4 |
|  | Direct two-stage | L0 A+V | L5+ | 58.8 | 54.0 |
|  | L7-aligned | L7 A+V | L11+ | 61.0 | 54.0 |
|  | L7/L29-aligned | L7 A+V | L29+ | 61.3 | 54.0 |
| FastAV | Unmodified | — | L24 prefix; L29+ query | 14.3 | 57.8 |
|  | Regime-aligned | L7 FPS | L29+ query | 57.1 | 54.1 |
| Ours | n/a | L7 FPS | L29 suffix | 63.4 | 54.8 |

VisionZip 从直接放在 L0 的 53.4% 提高到 L7 的 57.8%，同为 54.2% FLOPs，增加 4.4 个百分点。OmniDrop 原版为 57.4%、FLOPs 57.4%，最完整的 L7 与 L29 对齐版为 61.3%、FLOPs 54.0%，比原版高 3.9 个百分点，也比直接两阶段迁移的 58.8% 高 2.5 个百分点。FastAV 从 14.3% 提到 57.1%，改善 42.8 个百分点，但绝对水平仍低于 61.3% 的 OmniDrop 对齐版和 63.4% 的本文完整版。OmniZip 在 FLOPs 53.6% 对 54.3% 的近似预算下，从 L0 的 55.3% 降到 L7 的 54.7%，出现 -0.6 个百分点的变化；论文归因于它依赖视听在共享空间中寻找对应关系，而编码阶段表示仍以单模态为主。

在剪枝方案中，本文完整版的 63.4% 高于表列各适配变体，其 54.8% FLOPs 略高于 OmniDrop 对齐版的 54.0% 和 FastAV 迁移版的 54.1%，而稠密 AVT 仍以 65.8% 居上。在约半数预填充成本附近，完整版保持最强的一组准确率，同时仍低于稠密水平；不同成本行的数字对应各自账本，比较时连同 FLOPs 一起解读。

### 模态顺序改变表示，早期层先形成类编码器特征

#### 模态顺序干预

第一组机理问题转向检验顺序本身是否改变可用信息路。实验固定 Gemma-4-12B 和 AVUT 的同一批音频、视频、问题块，只交换 A、V、T 三块的先后。因果掩码使后块可以访问前块，前块对后块的访问关闭，滑动窗口又限制距离，所以顺序会改变视频进入问题、音频访问视频等实际通路。4 种布局的 AVUT 准确率，以及把 T 夹在 A 与 V 之间时音频、视频最终层表示位移与视听间隔的变化，均汇总在下面。

![原论文 Figure 2：Layout accuracy and final-layer representations.](/audio-research-portal/images/papers/2612.33695/figure-1-9a829579f156005d.png)

*论文图 1：AVUT 布局准确率与最终层余弦距离分布，显示交换音视频块时音频表示变化大于视频表示（原论文 Figure 2）。*

a 面板中 AVT 为 65.8%，ATV 为 58.6%，VAT 为 56.3%，VTA 为 56.0%，其中 VTA 是 Gemma 原顺序。b 面板比较 VTA 与 ATV：蓝色视频位移曲线及其虚线中位数明显位于红色音频位移曲线左侧，说明交换音频、视频块时视频最终层表示较稳定，音频改变更大。c 面板比较同一布局内音频与视频最终层表示的距离：紫色 VTA 曲线及中位数位于橙色 ATV 左侧，即 VTA 下视听间隔更小；论文解释为音频排在视频后面时能看见前面的视频，表示向视觉一侧移动，而 ATV 把音频放在前面，音频处于视频之前，后续视频位于其可见范围之外，因而更能保留互补的声学信息。

#### 早期特征形成

顺序差异之外，还要判断共享解码器早期是否先形成单模态特征，以便在 L7 附近删视觉词元。下面用冻结 Wav2Vec2 音频特征和 DINOv2 视觉特征作参考，比较每个解码层隐藏状态与参考特征的逐词元线性中心化核对齐（CKA；数值越大表示结构越相似）。参考序列先沿词元索引线性重采样到匹配长度，再逐片段计算并按该流词元数加权平均。

![原论文 Figure 3：Feature formation across decoder depth.](/audio-research-portal/images/papers/2612.33695/figure-2-6daeab90d3001b20.png)

> **图片来源：** 原论文 PDF 第 4 页（含图 3）

*论文图 2：解码器深度上的标记级线性 CKA，Gemma 早期出现编码器相似度峰而 Qwen3-Omni 无此内部上升（原论文 Figure 3）。*

a 面板的 Gemma 无编码器曲线先上升后下降：音频与 Wav2Vec2、视觉与 DINOv2 的 CKA 都在前几层出现峰，论文概括为在 L7 或更早达到第一个峰，具体先后随模态略有差异，随后到中段显著下降。阴影标出 L0–L11 的编码区间，峰在前几层已出现，说明到 L7 已具备足够像编码器的逐帧特征来做第一次筛选。b 面板的 Qwen3-Omni 是有编码器的对照：输入进入语言模型前已由独立编码器加工，CKA 从 L0 就处于较高值并随深度下降或近于平坦，与 Gemma 的内部上升段形成差异。两面板的曲线绝对高度对应不同参考空间，解读重点是深度形状差异。

### 混合与读取通路的定位，以及深度和保留位置的受控消融

#### 跨深度注意力通路

逐层 CKA 说明特征何时像编码器；剩余视觉词元在中间和晚层如何被使用，还需注意力通路干预。论文用注意力敲除：固定一组正确回答的视听问题，在七层宽窗口内屏蔽源词元集合到目标词元集合的全部注意力头，其他掩码保持；设基线正确概率为 \(p_0\)，敲除后为 \(p_{\mathrm{ko}}\)，记录相对变化 \(\Delta p=(p_{\mathrm{ko}}-p_0)/p_0\)。横轴对应窗口中心，单个孤立层的效应另由单层敲除分辨；曲线为 92 个正确回答问题的均值，带标准误。负值越大表示该通路对正确答案越重要。视频到问题、音频到问题、问题到最终前缀位置、视频到最终前缀位置 4 条通路的结果汇成下面曲线。

![原论文 Figure 5：Information flow across depth in Gemma under AVT.](/audio-research-portal/images/papers/2612.33695/figure-3-30024b299e118bed.png)

*论文图 3：AVT 布局下 Gemma 跨深度信息流敲除，混合阶段的视频到问题通路与读取阶段的文本读取通路呈负向（原论文 Figure 5）。*

在编码段 4 条曲线都接近零。进入混合段，蓝色视频到问题曲线从约 L13 后明显转负，在 L20–L24 一带达到约 -0.4，到 L29 附近回到接近零；红色问题到最终前缀位置曲线在中后段转负，并在读取段保持显著负值。青色视频到最终前缀位置曲线在混合段大多接近零，但到读取段仍有负向波动，提示直接视觉读出仍存在；橙色音频到问题在七层窗口平滑下幅度较小，论文说明宽窗会摊平全注意力层的作用，改用单层全注意力敲除时该通路更清楚。接近零表示所测敲除对正确概率影响有限；七层窗口还混入相邻滑动窗口层，横轴读数对应窗口中心的综合效应。

另一组通路敲除显示，跨帧注意在早中段已有明显贡献，而音频与视频直接相互注意对正确率的影响较小；这与保留每一帧、只删帧内冗余的选择一致，说明保留每一帧的覆盖有助于填满预算。论文把这些结果用作机制限定，音视频之间仍存在信息交换。

#### 累加设计与受控变体

通路分析支持 L7 前保留全部词元、L29 后再剪，但还要验证每一步在端到端准确率与预填充成本上各贡献多少。下面按同一分析顺序累加干预；准确率和 FLOPs 均为相对于稠密 AVT 的百分比，FLOPs 指解码器预填充占比。该表按累加顺序排列，行与行之间的前置条件不同。

| Configuration | Acc. | FLOPs |
| --- | --- | --- |
| Dense VTA (original Gemma) | 56.0 | 100.0 |
| Reorder to dense AVT ( Finding 1 ) | 65.8 | 100.0 |
| + intra-frame pruning ( Finding 2 + Finding 3 ) | 63.5 | 68.6 |
| + recent visual suffix ( Finding 4 ) | 63.4 | 54.8 |

最上面两行只改输入顺序：从原 VTA 的 56.0% 到 AVT 的 65.8%，预填充 FLOPs 都为 100.0%，说明 9.8 个百分点的提升来自输入顺序。第三行加入 L7 后的帧内筛选，准确率为 63.5%、FLOPs 为 68.6%，相对稠密 AVT 少 2.3 个百分点准确率、少 31.4 个百分点预填充成本。第四行再加入最近视觉后缀，准确率为 63.4%、FLOPs 为 54.8%，相较上一行只再降 0.1 个百分点，却把 FLOPs 再降 13.8 个百分点。由于这是累加序列，第三行与第四行之间的差异反映新增的后缀筛选步骤。

为区分删错深度、留错视觉位置和选择器差异，下面用受控变体分别改一项。空间深度的两行只做空间剪枝；其后的块在空间剪枝固定为 L7 的基础上同时含末端筛选。准确率用百分比，FLOPs 同样为稠密预填充占比，所有变体仍用原生注意力掩码。

| Component | Variant | Acc. | FLOPs |
| --- | --- | --- | --- |
| Spatial-pruning depth | L2 | 61.4 | 64.6 |
|  | L7 | 63.5 | 68.6 |
| Readout-pruning depth | L23 | 61.5 | 50.2 |
|  | L29 | 63.4 | 54.8 |
|  | L35 | 63.1 | 59.4 |
| Visual-token retention | earliest 30% | 21.9 | 54.8 |
|  | uniform 30% | 55.7 | 54.8 |
|  | most recent 30% | 63.4 | 54.8 |
| Spatial selection | per-frame FPS | 63.4 | 54.8 |
|  | global FPS | 61.3 | 54.8 |

空间剪枝若在 L2 就做，准确率为 61.4%、FLOPs 为 64.6%；等到 L7 则为 63.5%、FLOPs 为 68.6%。L7 的准确率高 2.1 个百分点，但成本也高 4.0 个百分点，所以这是用更多中间计算换准确率，对应不同预算的取舍。末端剪枝放在 L23 得 61.5%、FLOPs 50.2%，放在 L29 得 63.4%、FLOPs 54.8%，放在 L35 得 63.1%、FLOPs 59.4%；L29 比 L23 高 1.9 个百分点，比 L35 高 0.3 个百分点且少用 4.6 个百分点 FLOPs，但相对 L23 多花 4.6 个百分点 FLOPs。在这三个测试位置中，L29 是折中：L35 的准确率更低且成本更高。

同样 54.8% FLOPs 下，保留视觉序列最早 30% 只有 21.9%，均匀保留 30% 为 55.7%，保留最近 30% 为 63.4%；最近后缀比均匀高 7.7 个百分点，比最早高 41.5 个百分点，直接支持晚期读取依赖近期视觉词元的解释。同一预算下，每帧余弦最远点采样为 63.4%，全局采样为 61.3%，逐帧高 2.1 个百分点，说明混合阶段仍需每一帧都有代表性词元，使少数几帧占满预算的做法失去优势。上述选择器比较限定在这些保留比例和两处深度下，其他剪枝预算下的排序留待进一步验证。

### 适用边界、复现前提与无法合并计算的成本

#### 证据外推边界

证据支持的结论是：在所测 Gemma-4-12B、AVT 顺序、1 fps 视觉输入、最多 60 帧及相应问答协议下，按 L7 与 L29 剪视觉流能在约一半预填充 FLOPs 保留接近稠密表现；向 42 层 Inkling-Small 的迁移把两个边界按相对深度映射到 L5 与 L23，说明方法的作用跨越 Gemma 层号。这一结论覆盖一类无编码器共享解码器；Qwen3-Omni 作为有编码器的对照，适用范围以所测模型、模态顺序和训练范式为界。

应用选择受输入结构约束：若视频帧数或每帧视觉词元较少，视觉流在序列中的占比会下降，收益随之缩小；若任务依赖早期视频长程回溯或采用不同帧率，需要重新检查早剪与晚剪边界。音频和问题词元保持完整，依据是其体量较小且承载声学证据；在长音频主导的任务里，这一取舍需要重新评估。现场流式音频、实时视频部署，以及不同分辨率、帧率和硬件批量下的曲线，属于后续验证范围。

#### 复现与部署账本

复现层面，方法采用既有模型权重，检查点保持原样；运行需要相应模型权重、四个基准，以及正确的块排序、深度位置和选择规则。论文正文给出的是算法与实验配置；音频采样率、图像块网格、隐藏维度、随机性设置等前端细节属于模型规格。代码、数据或演示的公开状态以来源清单为准，模型规格另行取得。

工程上把三项账分开：剪枝后序列变短带来的解码器预填充 FLOPs 下降、选择器自身计算，以及含生成的端到端时延。论文的 54.8% 对应解码器预填充成本，766 ms 对 1,380 ms 是 H100 上含选择器到首个答案词元的时间；完整生成、吞吐量、显存和实时因子属于另一组测量口径。选择器更慢或在 CPU 上运行时，成本排序随之变化。较稳妥的使用方式是把深度边界和保留对象当成需要随骨干、输入率与硬件复核的设计约束。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露音频采样率、通道数、声学前端或码率；报告每个约 40 ms 产生 1 个音频词元，30 s 片段约 750 个。视觉按 1 fps 输入，30 s 最多约 8,400 个视觉词元，评测最多 60 帧；主配置在 L7 保留每帧 60% 采样的图像块，在 L29 保留剩余视觉词元中最近的 30% 后缀。未披露实时因子和完整生成时延。
- **训练与评测数据**：无模型训练阶段，仅做冻结模型的推理期前向修改。评测涵盖 AVUT（主基准，1,696 个问题）、Daily-Omni（1,197 个问题）、WorldSense 和 AVHBench；另以 DOCCI 的 200 张图像及多数据集表示分析作诊断。原文未给出训练集或训练日程，因为本方法不训练。
- **算力与训练耗时**：无模型训练阶段；推理时延在 H100 上测量，选择器开销另在 A100 上测量；原文未披露 GPU 数量、显存占用或训练算力。Gemma 解码器有 48 层，Inkling-Small 有 42 层。
- **核心超参数与配置**：输入按音频、视频、问题文本的 AVT 顺序；Gemma 主配置在第 7 层后对每一帧保留 60% 的视觉图像块，在第 29 层后保留剩余视觉词元的最近 30%；采用余弦最远点采样，先取距帧均值最近者，再贪心加入余弦距离远的图像块；音频和问题词元不剪。原文未披露采样温度等缺项。
- **推理速度与部署开销**：主配置把解码器预填充浮点运算次数降至稠密 AVT 的 54.8%，即减少 45.2%；AVUT 准确率 63.4% 对稠密 65.8%。H100 上稠密首词元时延为 1,380 ms，30% 后缀配置为 766 ms；选择器开销计入首词元时延，不计入预填充浮点运算次数。原文未披露完整生成时延、吞吐量和显存。
- **开源产物与协议状态**：论文未声明作者代码、模型检查点、数据或演示已公开；复现不能假定存在可直接运行包。论文注明基线 OmniDrop 的官方代码不可用，这与作者产物是否公开无关。
- **附录与补充材料要点**：附录补充跨架构与跨数据集表示分析、注意力敲除、按视觉位置分三段敲除、详细基准分类结果、不同计算预算、选择器耗时、既有方法按深度边界适配，以及向 42 层 Inkling-Small 的相对深度迁移。结论仍受所测模型、布局和预算限制。

<details>
<summary>📎 论文与评分元数据</summary>

固定评分档：6.0–7.4 | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.33695v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：通过模态顺序干预、CKA 与注意力敲除识别 Encode、Mix、Read 区段，并据此构造 L7 逐帧空间保留和 L29 近期后缀的两阶段免训练策略。

- 核心优势：AVUT 累积消融覆盖完整 1,696 题，完整方法在 54.8% 稠密 FLOPs 下达到 63.4%，在接近但略低预算（54.8% 对 57.4% FLOPs）下较 OmniDrop 准确率高约 6.0 个百分点。

- 核心优势：在 Daily-Omni、WorldSense、AVHBench 及 Inkling-Small 迁移上给出多基准或跨架构结果，同时保留高预算收敛与 OmniZip 负向例外。

- 主要短板：主指标并非全面超越稠密 AVT：AVUT 为 63.4% 对 65.8%、Daily-Omni 为 63.3% 对 63.8%、WorldSense 为 44.3% 对 45.7%，且指出部分类别仍低于稠密。

- 主要短板：多数小于 0.5 个百分点的差异未附误差条或显著性检验，L2/L7 与 L23/L29 深度替代也未控制相同 FLOPs，难以稳定归因。

- 主要短板：CKA 仅反映表示结构接近度，注意力敲除只覆盖特定路径和答对子集；纯音频、音乐、长视频、更高帧率及流式场景均未验证。

<details>
<summary>评分审计元信息</summary>

评分规则：type-aware

评分模型：deepseek-v4.1-flash

评分请求协议：openai_responses

</details>

---

[← 返回 2026-12-23 音频研究日报](/audio-research-portal/posts/2026-12-23/)
