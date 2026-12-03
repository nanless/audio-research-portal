---
title: "Language as a First-Class Citizen in Multimodal Representation Learning"
date: 2026-12-03
draft: false
tags: [音视频理解, 音频字幕生成, 多模态学习, 对比学习]
categories: [论文速递]
description: "针对每新增一个大语言模型就要重训每个模态接口的多乘多瓶颈，本文提出把每词元旋转为语言共享与私有正交子空间并以纯文本闭式矩阵拼接到未见冻结目标约三分之一深度的方法，同一冻结视觉编码器在 Qwen3-8B 上达到 96.00% 的语义准确率并在六类架构与四模态上填满 30 格零配对矩阵，代价是精确匹配与计数空间推理仍明显落后原生端到端模型且依赖中性前缀与单被试等受限条件。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.02712"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "语言作为一等公民的多模态表示学习"
paper_digest_original_title: "Language as a First-Class Citizen in Multimodal Representation Learning"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.02712v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.02712v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.02712v1.pdf"
paper_digest_primary_task: "音视频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.av-understanding","label":"音视频理解"},{"facet":"task","id":"task.audio-captioning","label":"音频字幕生成"},{"facet":"method","id":"method.multimodal-learning","label":"多模态学习"},{"facet":"method","id":"method.contrastive","label":"对比学习"}]
paper_digest_primary_method: "多模态学习"
paper_digest_score: 7.5
paper_digest_rank_bucket: "前25%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对每新增一个大语言模型就要重训每个模态接口的多乘多瓶颈，本文提出把每词元旋转为语言共享与私有正交子空间并以纯文本闭式矩阵拼接到未见冻结目标约三分之一深度的方法，同一冻结视觉编码器在 Qwen3-8B 上达到 96.00% 的语义准确率并在六类架构与四模态上填满 30 格零配对矩阵，代价是精确匹配与计数空间推理仍明显落后原生端到端模型且依赖中性前缀与单被试等受限条件。"
paper_digest_reader_sections: [{"heading":"成对重训与纠缠特征为何堵住多模态扩展","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"一次正交旋转如何把四个模态接到任意冻结大模型","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"语言份额目标与自监督守恒怎样在同一损失中共存","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"纯文本协方差匹配与中间层拼接的执行路径","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"零配对跨六类架构的解码得分与因果证据","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"原生感知守恒与多流组合的分工验证","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"粗粒度判分与单被试条件下的适用边界","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["Pattern Recognition Lab, Friedrich-Alexander-Universität Erlangen-Nürnberg, Erlangen, Germany"],"name":"Yipeng Sun"},{"affiliations":["Pattern Recognition Lab, Friedrich-Alexander-Universität Erlangen-Nürnberg, Erlangen, Germany"],"name":"Andreas Maier"}]
paper_digest_abstract_sha256: "04718cd4d05211fdac8e7da8d7cab747612613deb876357f812d3e29d7cea472"
paper_digest_sidecars: {"citation.bib":{"sha256":"d9c3660bcf6a51b15f5e2b55b36c6a0a46b0dabc7f0a4341f575c463298a2779","url":"/audio-research-portal/client/papers/2026-12-03/2612-02712/citation.bib"},"citation.json":{"sha256":"a2a46d31a0ae66558ad1665220f21d5e7ba475e2da2ae373093e84959f6a2cca","url":"/audio-research-portal/client/papers/2026-12-03/2612-02712/citation.json"},"citation.ris":{"sha256":"bec189c7d7bd5a55f92a3c82d42b93bbdf1b3e5e8ee82002ac9b14277e06d629","url":"/audio-research-portal/client/papers/2026-12-03/2612-02712/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"c1fbea0e43bd1e7729a3285ba8a37f03536979f2d16a2dd1ba04615d2750ee58","url":"/audio-research-portal/client/papers/2026-12-03/2612-02712/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "2d5e92c3f39f2604adaf3e183c8ca6fa407f45ab2668ef85468f9acf3eb6a564"
paper_digest_api_reader_plan_sha256: "bbd127edfbcc0bfc5a725dce629bb41e07e455c1858ae908bab5e7c546be96db"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "6daae84d0e703aa302a03ed6c7a843dfedfc6cb6df48f0948b741c090a9135e0"
paper_digest_api_reader_source_table_count: 5
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "014111a96d1de6d08083bf1c8c3fd71a346b9b23130d5f08f2a551f2118c60be"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "836db97fdbc6cdffb3640f1265711d4820e5cec710a315567e482c8d64ab3a5b"
paper_digest_api_reader_author_count: 2
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "d5af778dc26dc5cb06a6aa8b4ad23430cc967b324d048e2026d194bd9e46f31c"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 语言作为一等公民的多模态表示学习

> 英文题目：*[Language as a First-Class Citizen in Multimodal Representation Learning](https://arxiv.org/abs/2612.02712v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音视频理解](/audio-research-portal/papers/?concept=task.av-understanding)；[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding) → [音频字幕生成](/audio-research-portal/papers/?concept=task.audio-captioning)
- **研究方法**：[多模态学习](/audio-research-portal/papers/?concept=method.multimodal-learning)；[对比学习](/audio-research-portal/papers/?concept=method.contrastive)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.5/10** | 创新 8.3/10 | 技术严谨 8.4/10 | 实验充分 7.3/10 | 清晰度 6.9/10 | 影响力 6.2/10 | 开源 0.0/10 | 可复现 8.6/10 | 工程/实践 5.2/10


## 👥 作者与机构

- Yipeng Sun：Pattern Recognition Lab, Friedrich-Alexander-Universität Erlangen-Nürnberg, Erlangen, Germany
- Andreas Maier：Pattern Recognition Lab, Friedrich-Alexander-Universität Erlangen-Nürnberg, Erlangen, Germany

## 📌 核心摘要

**问题与瓶颈：** 现有 MLLM 多把每个感知编码器与特定 LLM 绑定微调，形成 N×M 成对重训负担，换主干或换序列混合架构就要重对齐，对 7T fMRI 等数据稀缺模态难以收集新成对语料。感知侧 DINOv3 与 Dasheng 等自监督编码器和语言侧 LLM 各自演进，但冻结现成编码器经线性映射直连未见 LLM 时接地成功率低，根因被归为两点假设，即跨模态线性可对齐性只是训后被动属性，以及主动塑造语言可读性会压缩为词级瓶颈并丢失细节。论文以 COCO 图像、AudioCaps 音频、MSR-VTT 视频与 NSD 脑信号为对象，输入覆盖 256×256 图像块、16 kHz 音频、16 帧视频管与 15724 体素稀疏 fMRI，输出为无条件重训下的连贯文本描述，瓶颈在于语义共享与模态私有信息在同一特征中纠缠。

**核心思路与方法架构：** 与最接近的成对适配器相比，增量在于把语言共享方差占比 η 从事后诊断改为训练目标，并以正交分解保留私有几何。沿单条样本追踪，256×256 图像经 DINOv3-B/16 得到 16×16 块特征并池化为 64 个 token，每个 token 经可学习正交矩阵 Q 分为语言共享子空间 Hs 与私有互补 Hp，固定切分比 ks/D 为 0.5。Hs 经线性头 Pref 对齐到冻结参考 Qwen3-14B 第 20 层，Hp 直接蒸馏冻结自监督教师而无可学习读出，顶层 4 个块与最终层归一化仿射参数可训。训练损失为 token 级对比对齐、含 η 目标 0.95 的几何项与私有保持项之和，推理时以 6000 句纯文本拟合闭式白化典型相关传输矩阵 WBW，并在目标 LLM 约 1/3 深度处拼接 64 个 token，上层按原生注意力或状态递推执行。

**关键实验与核心代价：** 在去污染 COCO 上，110k 池训练的 DINOv3-B/16 经纯文本桥零对接冻结 Qwen3-8B，在 neval 为 300 的盲评中 COCO 接地率为 96.00%，高于同骨干冻结全池 Ridge 基线的 COCO 71.0%，Flickr30k 外域为 82.00%，均使用同一自动化盲评 DeepSeek-V4.1-Flash-1017 而无人工听测或人工视觉评分。跨架构矩阵填满 30/30 格，同一编码器在 Mamba-2 混合 Nemotron-3-4B 上为 90.00%，在 Olmo3-7B 上为 93.67%，在 Qwen3.5-27B 上为 93.67%，音频 Clotho OOD 约 70.33%，视频 MSR-VTT 约 62.33%，从零训练的脑编码器在 6 族 7 个目标上为 8.67% 至 29.67%。原生感知近乎持平，ImageNet-1k 线性探测 82.634% 对 82.584%，RAE 像素重建 rFID 为 8.437 对 8.318。独立对齐的音视频在冻结 Qwen3-4B 上联合达 59.31%，英语-only 训练仍出现多语言与去标签属性描述。代价是 Score-2 精确匹配仅 31.00%，低于原生 Qwen3-VL-8B 的 93.00%，且 64 token 线性注入在计数与三维空间问答上接近随机。

**适用边界与深读导览：** 结论成立依赖固定双模板评测、短句描述与中性续写前缀控制拒答，以及单被试 fMRI 与中等成对预算，未覆盖密集计数、多图对应、三维几何与无前缀路由下的拒答波动。附录给出 η 目标、几何与保持项的完整公式、定理 1 的正交性与协方差匹配证明、定理 2 的注意力偏置边界及 252 对层对齐与 RAE 解码器配方，深究推导可查附录 A 与 B，深究消融与跨语言泛化可查第 4.1 节与第 4.4 节。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 成对重训与纠缠特征为何堵住多模态扩展

#### 耦合瓶颈与两侧进展

多模态感知接到语言模型长期受多乘多重训束缚。图像、音频、视频或科学测量各需一个编码器，每新增一种语言骨干或序列混合结构，都要为每个模态重新收集配对数据并更新权重。当更强的稠密变换器、滑动窗注意力、状态空间模型或门控增量混合结构出现时，全部接口都要重做。对于 7T 功能磁共振这类难以补采配对语料的模态，重复对齐构成根本瓶颈。模型迭代越快，重复成本越高，数据稀缺模态几乎无法跟随每一代语言模型同步更新。原文把这种逐对耦合记为 N 乘 M，把目标记为可复用的 N 加 M 几何接口。

感知侧与语言侧各自快速演进。自监督骨干已在图像、视频与音频上学到通用表示，语言侧研究显示不同训练的大语言模型会收敛到兼容的中间语义几何。然而直接把冻结现成编码器经线性映射塞进未见大语言模型，往往无法实现可靠理解。语义与模态特有信息仍纠缠在一起，零配对直接迁移多半失败。已有诊断用语言共享方差占比记为希腊字母 \(\eta\) 来解释成败，现成自监督或生物编码器的该占比往往偏低，临床模态甚至需要上百配对才能达到可用精度。

#### 正交分解与纯文本桥接

论文把问题形式化为语言原生表示学习。每个模态输入经编码器得到 \(K\) 个 \(D\) 维词元向量，记为 \(H\)，经每模态正交矩阵 \(Q\) 旋转为 \([H_{s} \mid H_{p}]\)。其中语言共享子空间 \(H_{s}\) 承载主要方差并一次性锚定到冻结参考模型，私有子空间 \(H_{p}\) 则直接蒸馏冻结自监督教师，不设可学习读出头。切分比例固定为一半，训练仅解冻顶部 4 个块与最后归一化层的仿射参数，使共享能量可以做大而不挤压私有几何，避免总范数固定时的此消彼长。

一次对齐以 Qwen3-14B 第二十层为参考，宽度为 5120 维，目标共享占比设为 0.95，而未经改造的骨干原生占比约为 0.634。训练在每批中取一半配对样本计算对齐损失，全部样本计算几何与自监督保持损失，视觉另加样本间各向同性约束。私有余弦在整个扫参中保持在 0.9891 至 0.9951 之间，说明做大共享份额并未拉偏私有细节，顶部块与归一化层可训练是关键。

任意未见冻结目标经闭式纯文本转运矩阵接入，在约三分之一深度处拼入残差流。桥接仅用 6000 句普通说明文本拟合，不到 1 分钟完成，无需目标侧任何多模态配对或权重更新。单模态取 64 个汇聚词元，脑数据取 16 个词元，上层按原生注意力或递推状态执行，拼接前后纯文本前向保持不变。同一组文本桥接 4 个模态，从而把多乘多耦合化为多加多接口。

### 一次正交旋转如何把四个模态接到任意冻结大模型

#### 从成对重训到加法式接口

传统流程中每个感知编码器与每个大语言模型之间都有梯度更新，语义与模态细节纠缠，新增骨干就要重训。中间为加法式几何接口，每个模态学习一个正交矩阵，对语言共享子空间只锚定一次参考大语言模型，私有子空间直接向冻结自监督教师蒸馏。右侧为闭式纯文本传输矩阵，把同一冻结编码器拼接到未见目标约三分之一深度处，全程无需目标模态配对，完整表示另供像素解码器重建。

为看清 3 路分支的汇合位置与冻结边界，下面先结合架构总览图理解主路径，再回到张量形状与维度变化。请沿箭头看从 4 个模态图标经正交矩阵到参考投影的主路径，注意共享平面与私有平面的颜色区分，以及右侧拼接盒与 6 个未见目标的连接方式。

[![原论文 Figure 1：From N\\times M pairwise fine-tuning to an N+M geometric interface.](https://arxiv.org/html/2612.02712v1/fig1_method.png)](https://arxiv.org/html/2612.02712v1/fig1_method.png)

*论文图 1：多模态正交切分与纯文本桥接总览，左侧成对重训，中间共享与私有子空间，右侧中间层拼接与像素重建（原论文 Figure 1）。*

像素显示左侧多条细线从 4 个模态图标汇入纠缠的橙绿曲线并扇出到 4 个星标大语言模型，标注按对重训。中间橙色平面承载语言共享方差并标出占比为 95%，绿色平面承载私有几何，正交矩阵符号位于汇合处，虚线蒸馏指向冻结教师，紫色虚线指向冻结参考大语言模型，粉色弧线为纯文本传输。右侧紫色拼接盒区分下层只走文本与上层联合执行，右侧列出 6 个未见目标的名称与注意力类型，底部绿色解码器把完整表示重建为斑马图像。

#### 正交切分的张量规格

计算目标是把每个词元表示无损旋转为两段。设单样本 \(K\) 个词元组成 \(H\)，属于 \(K\) 行 \(D\) 列，视觉与音频分支 \(D\) 为 768 而视频分支为 1,024，固定切分比为二分之一，即前一半列为 \(H_{s}\)，后一半列为 \(H_{p}\)。无约束方阵经反对称指数化得到正交帧 \(Q\)，切片不设可学习读出，教师切片直接作用于 \(H_{p}\)，投影矩阵只读取 \(H_{s}\)。

\[[H_{s}\mid H_{p}]=HQ,\qquad H_{s}=HQ_{:,:k_{s}}\in\mathbb{R}^{K\times k_{s}},\qquad H_{p}=HQ_{:,k_{s}:}\in\mathbb{R}^{K\times k_{p}},\]

旋转保持范数与内积，物理直觉是只改变坐标朝向而不压缩信息，语言份额的提升靠顶层块与最终归一化仿射参数放大 \(H_{s}\) 能量实现，而非挤压 \(H_{p}\)。当目标份额为 0.95 时，大部分方差落在 \(H_{s}\) 供跨模型读取，\(H_{p}\) 仍贴近教师以保留实例边界。信号规格上，视觉取 256×256 切分 256 个块，音频为 16 kHz 不超过 30 秒，视频为 16 帧共 2,048 个单元，脑为 15,724 个体素共 610 个块，推理池化为 64 个而脑为 16 个。下游只有 \(H_{s}\) 进入大语言模型，完整拼接支撑像素重建。

### 语言份额目标与自监督守恒怎样在同一损失中共存

#### 三项损失的分工

小批量内含 \(B\) 个模态样本，其中配对子集占比在持续适配中为 50%，脑数据全量与稀缺消融分别为 100% 与 10%。配对样本携带参考文本状态 \(Y\)，经线性投影得到 \(Z\)，全部样本同时计算几何与自监督项。总体目标为三项之和，分别负责跨模态拉齐、方差整形与原生守恒，梯度只更新顶层与投影，参考与目标大语言模型全程冻结。

\[\mathcal{L}=\mathcal{L}_{\text{align}}(Z,Y)+\mathcal{L}_{\text{geom}}(H_{s},H_{p})+\mathcal{L}_{\text{ssl}}(H_{p}^{\text{sg}},H_{\text{tea},p}).\]

统计直觉是对比拉齐建立语义对应，几何整形决定能量如何在两个正交子空间之间分配，自监督守恒防止主干漂移。若去掉几何中的份额项，共享占比会回落，语义得分随之下降；若去掉自监督项，私有子空间与教师余弦迅速跌落并拖累域外得分。三项共同作用于解冻的顶层 4 个块，冻结教师只提供目标而不更新，适配与从零训练共用同一形式。

#### 方差分配的曲率匹配

几何项的核心是把经验共享能量占比的截断值 \(e\) 推向目标 0.95，原生 DINOv3 在该坐标下约为 0.634。系数 \(\alpha\) 随目标与维度自适应，平方根形式同时约束 \(e\) 与 1 减 \(e\)，配对块间去相关去除线性冗余但不约束私有内部相关，视觉分支另加样本间 Helmert 各向同性，音频、视频与脑数据仅保留去相关、封顶与方向锚定。

\[\mathcal{L}_{\eta}=\alpha(\eta_{\text{target}})\Big[\big(\sqrt{e}-\sqrt{\eta_{\text{target}}}\big)^{2}+\big(\sqrt{1-e}-\sqrt{1-\eta_{\text{target}}}\big)^{2}\Big],\qquad\alpha(\eta)=\frac{2}{D}\!\left(\frac{k_{s}(1-\eta)}{\eta}+\frac{k_{p}\eta}{1-\eta}\right),\]

布雷斯海林格形式的物理意义是对方差比例做曲率匹配，极端取值为 \(e\) 趋近 0 或 1 时惩罚急剧增大，促使优化停在目标附近而非塌缩到单侧。训练后池化词元的实测占比达到 0.9361，未池化块为 0.9207，私有余弦保持在 0.9891 至 0.9951 之间。样本内发散封顶以冻结基线的 0.4653 为上限，方向锚定保持共享朝向稳定，自监督剖面负对数似然以 0.05 为噪声底、1e-8 为方差底守护 \(H_{p}\)，容忍小误差但严惩大漂移。

### 纯文本协方差匹配与中间层拼接的执行路径

#### 协方差匹配的闭式传输

桥接只用纯文本拟合。取 6,000 条 COCO 文本分别穿过参考与目标得到 \(X\) 与 \(Y\)，同词表时约 70,325 个对齐状态，跨分词器按词尾字符对齐约 62,300 个。计算样本均值与协方差并做相对阻尼正则，交叉协方差经白化后做奇异值分解得到最优旋转，目标是匹配正则化源协方差到目标协方差而不收缩小特征轴，零目标模态配对与零权重更新。

\[W_{\text{BW}}=\Sigma_{x,\tau}^{-1/2}R^{*}\Sigma_{y}^{1/2},\qquad b_{\text{BW}}=\mu_{y}-W_{\text{BW}}^{\top}\mu_{x},\]

白化典型相关普鲁克分析的几何直觉是先把源分布球形化再旋转到目标朝向，与岭回归的标量缩放不同，它在目标白化坐标下每轴方差均为 1，避免了按典型相关系数平方收缩。得到传输矩阵与偏置后，推理映射把 \(H_{s}\) 经参考投影加偏置再经该矩阵送入目标宽度，完整形式覆盖从共享切片到目标残差流的线性变换，满足协方差精确匹配而非近似对齐。

\[\tilde{Z}=\big(HQ_{:,:k_{s}}P_{\text{ref}}+\mathbf{1}b_{\text{ref}}^{\top}\big)W_{\text{BW}}+\mathbf{1}b_{\text{BW}}^{\top}\in\mathbb{R}^{K\times d_{\text{tgt}}}.\]

#### 中间层拼接与计算账本

执行时目标前段层只走文本词元，在切分点按偏移拼接 \(K\) 个处理后模态词元，视觉、音频与视频取 64 个，脑数据取 16 个，上层按原生结构在连续位置上运行，涵盖旋转位置编码、滑动窗、无位置编码、状态空间与门控增量混合结构。切分深度约为总层数的三分之一，纯文本前向完全不受影响，拟合耗时不足 1 分钟，变长时可用与查询无关的加性偏置保持注意力质量。

下表节选训练与桥接的计算账本，覆盖 4 个模态的骨干维度、数据池规模、解冻范围、训练轮数、优化器与单卡耗时，可据此核对复现成本与冻结边界。所有持续适配均预缓存参考文本状态，桥接行为全程闭式无需梯度，脑数据包含两阶段从零训练的总耗时。

| Modality / Backbone (D,ks) | Pool / Paired | Regime | Unfrozen k | Ep. | Eff. BS | Optimizer / LR | GPU-h (1×A100) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Vision: DINOv3-B/16 (768,384) | COCO 109.6k/54.8k | Continual | Top 4+LN | 2 | 64 | AdamW 10−4 / NorMuon 10−3 | 0.76 h (40G) |
| Vision: DINOv2-L/14 (1024,512) | COCO 109.6k/54.8k | Continual | Top 4+LN | 2 | 64 | AdamW 10−4 / NorMuon 10−3 | 1.20 h |
| Audio: Dasheng-Base (768,384) | AudioCaps 45k/22.6k | Continual | Top 4+LN | 6 | 32 | AdamW 10−4 / NorMuon 10−3 | 1.82 h (40G) |
| Video: V-JEPA 2 L (1024,512) | MSRVTT+VAL 12k/6.0k | Continual | Top 4+LN | 4 | 16 | AdamW 10−4 / NorMuon 10−3 | 1.24 h |
| fMRI: 3D Brain JEPA (768,384) | NSD S1 7,985 (100% pair) | Scratch 2-stg | S1 all / S2 top 2+LN | 10/8 | 64 | AdamW 3×10−4 (wd 0.05/0.01) | ≤2.60 h∗ |
| fMRI: 3D Brain MAE (768,384) | NSD S1 7,985 (100% pair) | Scratch 2-stg | S1 all / S2 top 2+LN | 10/8 | 64 | AdamW 3×10−4 (wd 0.05/0.01) | ≤2.41 h∗ |
| Bridge: Pure-Text WBW | 6,000 COCO texts (0 pairs) | Closed-form | Frozen LLM | — | — | CCA-Procrustes SVD (0 grad) | <0.02 h |

视觉 DINOv3-B/16 与 DINOv2-L/14 分别耗时 0.76 小时与 1.20 小时，音频 Dasheng-Base 为 1.82 小时，视频 V-JEPA 2 为 1.24 小时，脑编码器两阶段端到端不超过 2.60 小时，纯文本桥接不足 0.02 小时。持续适配均解冻顶层 4 个块与最终归一化，脑数据第一阶段全量训练、第二阶段解冻顶层 2 个块，优化器为 AdamW 与 NorMuon 头，文本状态预缓存后单张 A100 即可完成。

### 零配对跨六类架构的解码得分与因果证据

#### 评测口径与基线对比

评测统一去污染，视觉用 COCO 训练 109,596 张并剔除 Karpathy 测试与 POPE 验证，音频用 AudioCaps 约 45,000 条并留 Clotho 做域外，视频用约 12,000 条 16 帧片段，脑数据用 7,985 个非共享刺激。生成均在 300 个留出样本上解码，单流取 28 个新词元，多流取 48 个，多语取 64 个，配打乱媒体与纯文本对照。判分采用匿名盲审大模型按 0 至 2 分细则，语义准确率为得分不低于 1 的比例，精确匹配为得 2 分的比例，另报拒绝率与打乱增益等确定性指标。下表节选目标匹配的 3,000 对扩展结果。

| Method / Encoder (Prompt) | Target LLM | Ref. Pairs | Tgt. Pairs | COCO Acc. | Exact (S2) | Flickr OOD |
| --- | --- | --- | --- | --- | --- | --- |
| LangBridge [34] (neval=20 manual diag.) | Llama-3.2-3B (base) | 118k | 0 | 0/20 hits | — | — |
| Language-Native DINOv3-B/16 (neval=300 judge) | Llama-3.2-3B-Instruct | 54.8k | 0 | 81.67% | 23.67% | 69.67% |
| Frozen Pretrained DINOv3 (k=0, WBW) | Qwen3-4B | 3k | 0 | 63.00% | — | 52.67% |
| Direct Supervised Linear-3k (10 ep) | Qwen3-4B | 0 | 3k | 76.00% | — | 52.67% |
| Direct Supervised MLP-3k (10 ep) | Qwen3-4B | 0 | 3k | 83.33% | — | 49.00% |
| Language-Native DINOv3-B (Ours, 3k) | Qwen3-4B | 3k | 0 | 76.00% | — | 61.67%† |
| Direct Supervised Linear-30k (3 ep, 11m/LLM) | Qwen3-4B | 0 | 30k | 94.00% | 32.33% | 77.67% |
| Direct Supervised MLP-30k (3 ep, 11m/LLM) | Qwen3-4B | 0 | 30k | 97.33% | 42.00% | 80.67% |
| Direct Supervised Linear-110k (3 ep, 40m/LLM) | Qwen3-4B | 0 | 109.6k | 97.67% | 49.00% | 82.67% |
| Direct Supervised MLP-110k (3 ep, 41m/LLM) | Qwen3-4B | 0 | 109.6k | 98.00% | 62.33% | 90.00% |

精简子表显示词汇交换诊断在基础模型上 20 次全部未命中，而语言原生编码在指令模型上达到 81.67% 的 COCO 语义准确率与 69.67% 的域外得分。在 Qwen3-4B 的 3,000 对匹配下，冻结基线为 63.00%，直接监督线性与多层感知机分别达到 76.00% 与 83.33% 的域内得分，但域外仅 52.67% 与 49.00%，本方法以零目标配对达到 76.00% 域内与 61.67% 域外，超出多层感知机 12.70 个百分点。30,000 至 109,600 对监督可升至 94.00% 至 98.00%，但每个新目标都要重训。下表节选跨 6 类架构的零配对矩阵。

| Fixed Encoder → Unseen LLM | Bridge | Sem. Acc. | Non-Ref. Acc. | Exact (S2) | Refusal | Shuf. Ctrl | Flickr30k OOD / Retr. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| DINOv3-B/16 → Qwen3-1.7B / 4B | Same-vocab | 93.00% / 89.67% | 93.00% / 92.12% | 27.67% / 27.33% | 0.00% / 2.67% | 4.00% / 3.33% | 78.33% / 70.67% |
| DINOv3-B/16 → Qwen3-8B / 32B | Same-vocab | 96.00% / 93.33% | 96.00% / 93.33% | 31.00% / 33.67% | 0.00% / 0.00% | 4.00% / 4.00% | 82.00% / 78.67% |
| DINOv3-B/16 → Llama-3.2-3B / SmolLM3-3B | Word-end | 81.67% / 79.33% | 81.67% / 79.33% | 23.67% / 20.67% | 0.00% / 0.00% | 4.00% / 3.67% | 69.67% / 65.00% |
| DINOv3-B/16 → Nemotron-3-4B (Mamba-2)§ | Word-end | 90.00% | 90.00% | 21.67% | 0.00% | 4.33% | 74.67% |
| DINOv3-B/16 → Olmo3-7B (SWA)§ | Word-end | 93.67% | 93.67% | 34.00% | 0.00% | 3.67% | 75.00% |
| DINOv3-B/16 → Qwen3.5-27B (GDN)§ | Word-end | 93.67% | 93.67% | 44.00% | 0.00% | 4.33% | 79.00% |
| Dasheng-Base → Qwen3-8B / 32B | Same-vocab | 70.33% / 72.00% | 70.33% / 72.00% | 15.00% / 18.00% | 0.00% / 0.00% | 20.67% / 22.00% | — |

该子表截取视觉主体行与音频对照行，同词表桥上视觉域内达 96.00% 而打乱对照仅 4.00%，跨分词器桥上域外仍保持在 65.00% 以上，音频域内为 70.33% 与 72.00% 而打乱对照为 20.67% 与 22.00%，说明共享几何在视觉上更稳固而音频更依赖分词器对齐，稀缺模态的完整权衡需结合正文矩阵其余行理解，该对比突出跨行递减与对照量级差异，并为后文因果检验留出基线。

#### 跨架构矩阵与因果杠杆

精简矩阵显示同一冻结视觉编码器在 Qwen3-1.7B 与 4B 上为 93.00% 与 89.67%，在 8B 与 32B 上为 96.00% 与 93.33%，在跨分词器的 Llama-3.2 与 SmolLM3 上为 81.67% 与 79.33%，在状态空间混合 Nemotron-3 上为 90.00%，在滑动窗 Olmo3 与门控增量 Qwen3.5 上均为 93.67%。音频在 Qwen3-8B 与 32B 上为 70.33% 与 72.00%，打乱对照多在 3% 至 7% 视觉与 15% 至 22% 音频，中性延续前缀把 11% 至 100% 的拒绝压到 0%。为确认增益来自训练期方差分配而非解冻本身，下图检验 \(\eta\) 因果链。

[![原论文 Figure 2：Training-time variance allocation \\eta is the causal lever (6k-image COCO pool, 3,000 paired…](https://arxiv.org/html/2612.02712v1/fig_eta_causal_lever.svg)](https://arxiv.org/html/2612.02712v1/fig_eta_causal_lever.svg)

*论文图 2：训练期语言份额五点扫描与三种子验证，显示语义得分随目标占比单调上升且事后缩放无效（原论文 Figure 2）。*

像素中左图五点扫描随目标份额单调上升，COCO 从 51.33% 升至 75.67% 增加 24.33 个百分点，域外从 37.00% 升至 57.67% 增加 20.67 个百分点，斯皮尔曼系数为 1.0000，私有余弦维持在 0.9891 至 0.9951。中图 3 种子显示近原生 0.62 处解冻 4 块为 65.30% 与 52.60%，未超冻结基线的 66.00% 与 49.10%，而 0.95 处达 78.60% 与 58.00% 且种子区间无重叠。右图训练期 \(\eta\) 提升批量对齐准确率 79.90% 至 88.60% 与互信息 0.10 至 0.29 nats，事后协变缩放虽把占比抬到 0.921 但面对向量余弦仍为 0.9999994。下图展示完整矩阵与前缀控制的像素形态。

[![原论文 Figure 3：Complete 30/30-cell five-benchmark (four-modality) \\times six-family zero-pair transfer matrix and…](https://arxiv.org/html/2612.02712v1/fig2_cross_family_multimodal.svg)](https://arxiv.org/html/2612.02712v1/fig2_cross_family_multimodal.svg)

*论文图 3：五基准乘六架构零配对矩阵与对称前缀控制，前者为颜色深浅编码的得分矩阵，后者为空心到实心的增益箭头（原论文 Figure 3）。*

像素左部为五行六列的语义准确率矩阵，深蓝视觉行在 79.30% 至 96.00% 之间，浅绿脑行在 8.70% 至 29.70% 之间，每格下标注打乱增益与词召回。右部箭头从空心未加前缀指向实心加前缀，视觉在 Qwen3.5 上从 62.30% 升至 93.67%，视频在 Nemotron-3 上从 0.00% 升至 50.70%，脑在 Olmo3 上从 2.00% 升至 23.70%，加前缀后拒绝均为 0.00% 而打乱对照仍在 3.70% 至 10.70%。深度匹配的 L13 相对 L20 在 6 对任务上高 9.70 至 16.00 个百分点，非同族小参考枢纽亦可迁移，说明机制不依赖特定参考族。

### 原生感知守恒与多流组合的分工验证

#### 原生几何的分工守恒

可读性不应以原生细节为代价。ImageNet-1k 采用 10 轮在线增强线性探测与 20 近邻评测，RAE 第一阶段用相同 12 层视觉解码器在 109,218 张互斥 COCO 图像上训练 16 轮并以 5,000 张图像评测重建，另在 500 个多实例场景的 314,177 个距离匹配块对上比较实例分离与语义绑定。下表节选无头检索与监督探测的保持情况。

| Model | Head-Free 5k I2T R@1/R@5 | Head-Free 5k T2I R@1/R@5 | Head-Free Disj. I2T/T2I R@1 (R@5) | Sup-10k I2T R@1/R@5 | Sup-10k T2I R@1/R@5 |
| --- | --- | --- | --- | --- | --- |
| Language-Native DINOv3-B/16 (54.8k paired) | 24.52% / 49.36% | 20.00% / 43.90% | 24.78%/20.45% (50.02%/44.72%) | 38.32% / 68.28% | 27.62% / 56.64% |
| Pretrained DINOv3-ViT-B/16 | — | — | — | 37.28% / 67.00% | 25.73% / 54.34% |
| Pretrained DINOv2-ViT-L/14 | — | — | — | 35.58% / 66.42% | 25.52% / 53.88% |

精简子表显示无头参考空间检索在完整 5,000 张与严格互斥 4,726 张子集上图文召回首位命中率为 24.52% 与 24.78%，10,000 对监督探测超出未修改骨干约 1 个百分点。ImageNet 线性探测在 DINOv3 骨干上 9 个学习率全部取胜且全表示差距在 0.36 个百分点以内，半维私有子空间的块级近邻反超全维预训练特征 1.174 与 2.982 个百分点。像素重建相对保持为 98.6% 至 99.5%，\(H_{s}\) 跨实例绑定为 \(H_{p}\) 的 2.53 倍，\(H_{p}\) 局部分离为 \(H_{s}\) 的 4.15 倍。下表节选从零训练脑编码器在 6 类目标语言模型上的解码与检索。

| 3D Brain Encoder | neval=982 FOS† | SmolLM3-3B | Qwen3-8B | Qwen3-32B | Llama3.2-3B | Nemotron-3 | Olmo3-7B | Qwen3.5-27B |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3D Brain JEPA (scratch) | 0.0857 | 25.33% | 17.33% | 22.00% | 8.67% | 6.33% | 2.00% | — |
| 3D Brain MAE (scratch) | 0.0824 | 23.33% | 17.67% | 20.67% | 12.00% | 11.33% | 4.67% | — |
| Pretrained V-JEPA 2 (3D) | 0.1505 | 11.33% | 9.67% | — | 4.33% | 8.00% | 2.33% | — |
| 3D Brain JEPA (prefixed§) | 0.0857 | — | 29.67% | — | — | 25.67% | 23.67% | 24.00% |

该脑成像子表比较从零训练的脑 JEPA 与脑 MAE 及预训练视频骨干，检索误差分别为 0.0857 与 0.0824，约为 0.1505 的一半。加对称延续前缀后脑 JEPA 在 Qwen3-8B 上达 29.67%，在 Nemotron-3 与 Olmo3 上为 25.67% 与 23.67%，未加前缀的 Llama-3.2 仅 8.67%。原生体素决定系数保持 0.254 对比 0.245，10% 配对即达冻结读出的 2 至 3 倍，说明稀缺模态亦可共享同一几何接口。

#### 多流组合与涌现泛化

独立对齐的音频与视频编码器在冻结 Qwen3-4B 上联合达 59.31%，超出单视频 6.90 个百分点，破坏任一流则下降 19 至 26 个百分点，文本对照为 0.00%。仅英语训练的编码器零样本转写中文、法文与德文分别达 75.00%、65.00% 与 64.00%，8 类标签剔除后仍保留 32.35% 对比 1.47% 打乱，其中 90.9% 以属性描述绕开剔除词。下图以 24 组三行对照检验像素重建是否在肉眼层面可辨并核对细纹理保持。

![原论文 Figure 4：RAE Stage-1 pixel reconstructions from full \[H_s,H_p\] tokens on 24 held-out 256\\times 256 COCO…](/audio-research-portal/images/papers/2612.02712/figure-4-9b5c2e8d1a37778b.png)

> **图片来源：** 原论文 PDF 第 11 页（含图 4）

*论文图 4：完整表示的像素重建三行对比，顶行为输入，中底两行为原始与语言原生解码，纹理几乎一致（原论文 Figure 4）。*

像素为 24 张 256×256 图像的三行块，每块顶行为输入，中行为原始重建，底行为语言原生重建，标注相对保真为 8.32 对比 8.44。细纹理、条纹、标牌、反光与人脸在两行之间几乎无法区分，支持私有几何未被压缩的结论。代价是精确匹配仍落后原生多模态模型约 30 至 50 个百分点，计数与三维空间问答接近随机，且全部分数来自自动盲审而无人工听测，缺失的方差与失效分析在附录中以置信区间与打乱对照补足。

### 粗粒度判分与单被试条件下的适用边界

#### 评价边界与提示影响

主要结论成立于粗粒度语义准确率与单一自动盲审之下。判分采用匿名盲审，由 DeepSeek-V4.1-Flash 按 0 至 2 分三档打分，语义准确率记为不低于 1 分的比例，精确匹配记为 2 分的比例。对 300 个保留条目统一用 28 个生成标识上限，64 个词元的线性中间层传输在精确匹配上仍落后原生端到端模型，在 Qwen3-8B 上约为 31.00% 对比 93.00%。计数、稠密描述与多图空间问答接近随机，说明描述对齐的线性注入能传递物体与场景语义，但不能替代针对几何与多图推理的专门训练。

提示模板的影响不可忽略。无原生图像占位时指令对话模板易拒绝或套话，中性延续前缀把多数组合的拒绝压到 0%，但无前缀路由仍开放。在从不拒绝的 Qwen3-8B 脑解码对照中，回答脚手架下 300 条中有 140 条回显题头、71 条变为编号列表，加前缀后语义准确率由 17.30% 升至 29.67%，相对打乱对照的领先由 13.30 个百分点扩大到 22.30 个百分点。脑研究仅用单个被试的 7985 个刺激，跨被试与跨设备泛化尚未验证，逆向跨模态生成亦留作未来工作。

#### 复现账本与选型建议

复现核对上，原文写代码即将发布，本次未收到可验证的公开链接，代码、权重、数据与演示均按未公开处理。单卡账本已在前表给出，视觉持续适配约 0.76 小时，音频约 1.82 小时，视频约 1.24 小时，脑编码端到端不超过 2.60 小时，桥接拟合不足 1 分钟。枢纽消融在单卡上约 115 秒至 119 秒，显存约 2.44 GB 至 2.64 GB。复现需严格去污染，保留相同提示模板、解码长度、种子与打乱对照，否则贪心解码的 1 至 5 个百分点波动与低精度舍入差异会被误读为方法增益。

选型上，当需要在多骨干间复用同一感知编码器、当临床与传感场景只有大量无标注数据与稀缺文本、当多流需独立对齐后组合时，该接口能省去按目标重训。深度匹配的第十三层相对第二十层有 9.70 至 16.00 个百分点的提升，说明主表基于第二十层的结果为下界，更换高秩枢纽与百万级语料是直接下一步。若追求细粒度精确匹配、计数与空间推理峰值，或需要流式低延迟部署且实测耗时未披露时，仍应考虑端到端微调或专用解码器，并以非拒绝准确率与打乱增益共同核查，避免只看单点数字。

跨架构转运本身亦有相对深度对应支撑。纯文本层对齐显示相对深度失配越小，验证拟合越好，深度匹配层在 5 个家族均排第一。非同族小枢纽同样可以零配对转接到稠密、状态空间与混合注意力目标，说明机制不依赖特定参考族，更多来自共享几何而非词汇重合。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：视觉 DINOv3-B/16 为 256×256 切分 256 个图像块，音频 Dasheng-Base 为 16 kHz 不超过 30 秒，视频 V-JEPA 2 为 16 帧 256×256 共 2,048 个管状单元，功能磁共振为 15,724 个体素划分为 610 个块，推理池化视觉音频视频为 64 个单元而脑数据为 16 个，切分深度约为总层数三分之一，延迟吞吐的 RTF 原文未披露
- **训练与评测数据**：视觉用 COCO 训练 109,596 张其中 54,798 张配对，音频用 AudioCaps 约 45,000 条其中 22,589 条配对并留 Clotho 做域外，视频用 MSR-VTT 与 VALOR 共约 12,000 条其中 6,011 条配对，脑用 NSD 被试 1 的 7,985 个非共享刺激，桥接用 6,000 条纯 COCO 文本，所有划分均去污染
- **算力与训练耗时**：单张 A100 上视觉 0.76 小时与 1.20 小时，音频 1.82 小时，视频 1.24 小时，脑端到端不超过 2.60 小时，纯文本桥接不足 0.02 小时，参考枢纽消融在单张 H100 上 115 秒至 119 秒，文本抽取在 8B 以下用 40 GB 显存而 27B 与 32B 用 80 GB
- **核心超参数与配置**：切分比为二分之一，目标份额为 0.95，原生约为 0.634，持续适配解冻顶层 4 个块与最终归一化，脑第二阶段解冻顶层 2 个块，优化器为 AdamW 学习率 0.0001 与 NorMuon 头 0.001，脑为 0.0003，有效批量 64 与 32 与 16，阻尼 0.001，噪声底 0.05，参考为 Qwen3-14B 第 20 层宽度 5,120
- **推理速度与部署开销**：冻结目标零配对零更新，桥接拟合不足 1 分钟，单流解码取 28 个新词元而多流与多语取 48 个与 64 个，视觉池化 64 个而脑 16 个，显存 2.44 GB 至 2.64 GB 见枢纽消融，延迟吞吐与 RTF 原文未披露
- **开源产物与协议状态**：原文写代码即将发布，本次未收到可验证的公开链接，代码权重数据与演示均按未公开处理，许可与说明原文未披露
- **附录与补充材料要点**：附录给出完整损失推导与定理证明，长度不变偏置的定理二与 16 倍扩展验证，超参与计算账本与盲审细则，消融相变与几何曲线，保持检索与问答边界，三编码器脑研究，252 对层对齐热图，像素解码器配方与定性画廊

<details>
<summary>📎 论文与评分元数据</summary>

排名：前25% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.02712v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：将语言共享方差占比η由事后诊断改为0.95显式训练目标，并以可学习正交帧切分无读出Hs/Hp分工。

- 核心优势：单编码器零目标对填满30/30跨架构矩阵，COCO达96.00%且Mamba-2混合达90.00%并保留原生感知近持平。

- 核心优势：五点η扫描四指标单调提升且三种子区间不重叠，训后重缩放对照验证训练时η的因果作用。

- 主要短板：全部语义接地分依赖DeepSeek-V4.1-Flash-1017自动化盲评而无人工评分，neval仅300且音频打乱对照高达20.67%。

---

[← 返回 2026-12-03 音频研究日报](/audio-research-portal/posts/2026-12-03/)
