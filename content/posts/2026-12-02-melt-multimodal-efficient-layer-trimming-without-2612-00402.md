---
title: "MELT: Multimodal Efficient Layer Trimming without Labels"
date: 2026-12-02
draft: false
tags: [音频理解, 模型剪枝, 知识蒸馏, 参数高效微调]
categories: [论文速递]
description: "针对多模态大模型解码器在无真实答案时如何选层与低成本修复的问题，MELT 以跳层后全部后续隐状态漂移做贪心选择并用缺口低秩适配器分两遍向密集模型对齐，在三类模型上以 25% 裁剪保留 84% 至 90% 性能并在同恢复下取得总体第一，代价是语音转写在高裁剪率下退化更快且需约 2.3 小时单卡准备。"
hiddenInHomeList: true
paper_digest_pipeline_owned: true
paper_digest_page_type: paper
paper_digest_arxiv_id: "2612.00402"
paper_digest_workbench_contract: "researcher-workbench"
paper_digest_workbench_schema_fingerprint: "1f09b594c317cc38e934de27a5b0e8ceb4baa50ef79bd4f8683dd9adea720fe7"
paper_digest_reader_title: "无标签裁剪多模态解码器：MELT 的漂移评分与缺口修复"
paper_digest_original_title: "MELT: Multimodal Efficient Layer Trimming without Labels"
paper_digest_arxiv_version: 1
paper_digest_arxiv_versioned_id: "2612.00402v1"
paper_digest_arxiv_abs_url: "https://arxiv.org/abs/2612.00402v1"
paper_digest_arxiv_pdf_url: "https://arxiv.org/pdf/2612.00402v1.pdf"
paper_digest_primary_task: "音频理解"
paper_digest_tags_contract: "paper-tag-flat-tags"
paper_digest_tags_schema_fingerprint: "27e36280a4b8d3df62ebe54d3ab037920f4d69feb2b554163f01bbae2caf4338"
paper_digest_tags_selection_contract: "paper-tag-selection"
paper_digest_tags_registry_version: "paper-tag-catalog"
paper_digest_tags_registry_sha256: "cbc73274c47fbd5c437b03f452ad95d0291094f5a9ad2c3685220ebf41c4afcf"
paper_digest_tags_concepts: [{"facet":"task","id":"task.audio-understanding","label":"音频理解"},{"facet":"method","id":"method.pruning","label":"模型剪枝"},{"facet":"method","id":"method.distillation","label":"知识蒸馏"},{"facet":"method","id":"method.peft","label":"参数高效微调"}]
paper_digest_primary_method: "模型剪枝"
paper_digest_score: 7.1
paper_digest_rank_bucket: "前50%"
paper_digest_document_type: "方法研究"
paper_digest_one_sentence: "针对多模态大模型解码器在无真实答案时如何选层与低成本修复的问题，MELT 以跳层后全部后续隐状态漂移做贪心选择并用缺口低秩适配器分两遍向密集模型对齐，在三类模型上以 25% 裁剪保留 84% 至 90% 性能并在同恢复下取得总体第一，代价是语音转写在高裁剪率下退化更快且需约 2.3 小时单卡准备。"
paper_digest_reader_sections: [{"heading":"本地部署的多模态大模型为何需要无标签裁剪解码器","index":1,"kind":"problem","roleLabel":"问题与瓶颈"},{"heading":"MELT 如何只裁剪语言解码器并分两步恢复","index":2,"kind":"method_overview","roleLabel":"方法全景"},{"heading":"跳过一层后全部后续隐状态漂移如何构成选择分数","index":3,"kind":"component","roleLabel":"核心机制"},{"heading":"缺口适配器如何分两遍向密集模型对齐","index":4,"kind":"training","roleLabel":"训练与优化"},{"heading":"同一套超参数在三类模型上保留多少性能并节省多少本机推理时间","index":5,"kind":"result","roleLabel":"主实验验证"},{"heading":"去掉末层权重与重打分以及分开两遍恢复各带来多大变化","index":6,"kind":"ablation","roleLabel":"消融与诊断"},{"heading":"结论在哪些任务与模型规模下不再成立与复现需要核对什么","index":7,"kind":"limitation","roleLabel":"适用边界"}]
paper_digest_authors: [{"affiliations":["University of California, Santa Barbara"],"name":"Alireza Parsay"},{"affiliations":["University of California, Santa Barbara"],"name":"Parsa Madinei"},{"affiliations":["University of California, Santa Barbara"],"name":"Miguel Eckstein"},{"affiliations":["University of California, Santa Barbara"],"name":"Ramtin Pedarsani"}]
paper_digest_abstract_sha256: "91b76fd7693de344402076cfd45ac7ad2ffe548d07974f88c5aa773ba417da01"
paper_digest_sidecars: {"citation.bib":{"sha256":"b400183c675cc6868398ae39f8e25ea845d2f5277365f9f51fc558e86e8a1af7","url":"/audio-research-portal/client/papers/2026-12-02/2612-00402/citation.bib"},"citation.json":{"sha256":"d97f57b1d93726f5f186b99f7b280fb8ca20a066308344de112dfacd0603a7be","url":"/audio-research-portal/client/papers/2026-12-02/2612-00402/citation.json"},"citation.ris":{"sha256":"8da2c73c9bc14e79924be7d6a9819a95734a91578b2ae90adf0ee3b7e4c24eaa","url":"/audio-research-portal/client/papers/2026-12-02/2612-00402/citation.ris"},"rethink-context.json":{"contract":"paper-research-context","schemaFingerprint":"5d4e79f7d3ee65b39ccb38281548bf20a1b2041ab7a27625eaf97ab9909a8383","sha256":"85702d5ada353e8bffee8fa660b038c941bcd4ff50061214ae2eb43aa6417b39","url":"/audio-research-portal/client/papers/2026-12-02/2612-00402/rethink-context.json"}}
paper_digest_api_reader_contract: "beginner-researcher"
paper_digest_api_reader_schema_fingerprint: "eb3176aaa90a697784216d4964678ef67f0176789578c0a653da29d7793aecef"
paper_digest_api_reader_article_sha256: "1185278cff1dedb3f2e6851b6f8eecf20686154b22e25c466f9fb48d0a1e093b"
paper_digest_api_reader_plan_sha256: "5096d23d0156211df276e7cba840d80f9c7154fd1859cbd18e7e4a85a7ab519d"
paper_digest_api_reader_source_binding_contract: "api-reader-source-bindings"
paper_digest_api_reader_source_binding_schema_fingerprint: "d2a2607a6e561909473022eb43f56332ee357af8568566a095c29083ffdec9cc"
paper_digest_api_reader_source_bindings_sha256: "2f8937a34bb405a94f287957311110cc1d9e43fca203d7ff17973a585b890340"
paper_digest_api_reader_source_table_count: 4
paper_digest_api_reader_source_formula_count: 5
paper_digest_api_reader_structured_artifacts_sha256: "72d617397e7103f7201392760a530bc200a85503b6e6e26449305021c8456710"
paper_digest_api_reader_author_identity_contract: "api-reader-author-identity"
paper_digest_api_reader_author_identity_schema_fingerprint: "1e3fd3a9a56c9a5bf52df8df5022690b9a3fa92e83e934f295af87c0e258ed2f"
paper_digest_api_reader_author_identity_sha256: "35a5f127341662389adf18fa01f4f92dfd2dc7eff6a5f77aca35c55336c004cd"
paper_digest_api_reader_author_count: 4
paper_digest_api_reader_resource_identity_contract: "api-reader-resource-identity"
paper_digest_api_reader_resource_identity_schema_fingerprint: "33b0be17118be61f39b85ce690c8da17e91f2864bb65e85284f60c40067328e0"
paper_digest_api_reader_resource_identity_sha256: "6f94bb5d7efd518c1c85eb9a0dc7fc2a4ae2ece08ffb234ca167fa7f535dc34f"
paper_digest_api_reader_resource_count: 0
paper_digest_api_reader_figure_persistence: "ephemeral-no-persisted-figure-assets-v1"
paper_digest_api_reader_decision_projection: "api-reader-decision-projection"
paper_digest_api_reader_decision_projection_schema_fingerprint: "e56feb5ab75c8710904916b898f73dab9bb18bdf65bb60b7ed2edf7f99cea860"
---

# 📄 无标签裁剪多模态解码器：MELT 的漂移评分与缺口修复

> 英文题目：*[MELT: Multimodal Efficient Layer Trimming without Labels](https://arxiv.org/abs/2612.00402v1)*

<!--paper-tag-hierarchy-v1:start-->

**研究分类**

- **研究任务**：[音频理解](/audio-research-portal/papers/?concept=task.audio-understanding)
- **研究方法**：[模型压缩](/audio-research-portal/papers/?concept=method.compression) → [模型剪枝](/audio-research-portal/papers/?concept=method.pruning)；[知识蒸馏](/audio-research-portal/papers/?concept=method.distillation)；[参数高效微调](/audio-research-portal/papers/?concept=method.peft)

<!--paper-tag-hierarchy-v1:end-->

> 评分：**7.1/10** | 创新 7.3/10 | 技术严谨 6.6/10 | 实验充分 7.6/10 | 清晰度 6.7/10 | 影响力 6.1/10 | 开源 0.0/10 | 可复现 8.4/10 | 工程/实践 7.9/10


## 👥 作者与机构

- Alireza Parsay：University of California, Santa Barbara
- Parsa Madinei：University of California, Santa Barbara
- Miguel Eckstein：University of California, Santa Barbara
- Ramtin Pedarsani：University of California, Santa Barbara

## 📌 核心摘要

**问题与瓶颈：** 大型多模态模型将语言解码器作为参数主体，在医疗等需本地运行的场景中难以部署，患者数据不宜外传且机器人控制等不起网络往返。现有压缩分两路，非结构化剪枝去除单个权重但不改变矩阵形状，难以在通用硬件上加速，结构化剪枝去除整层解码器层可直接形成更小的稠密模型。选层方面，主流规则或只看候选层自身输入输出变化，或将删层后输出与参考文本对比，前者看不到后续层如何消化扰动，后者需要标准答案且会惩罚表述不同但内容正确的回答。修复方面，多为跳过不修或在标注数据上微调大片参数，如视觉语言模型微调约 24 万个标注样本且耗时数小时，难以跨视觉语言、音频语言与音频视觉语言三种结构复用。

**核心思路与方法架构：** 与仅看单层自身变化的块影响力基线相比，MELT 的增量在于跳过候选层后聚合其后所有保留层的隐状态漂移打分，并仅在缺口相邻层加低秩适配器分两阶段向稠密模型对齐，选层与修复均不需标准答案。沿一条样本看，稠密模型先对图像或音频配问题贪婪解码生成至多 64 个词元的回答，将其拼回输入后分别正常运行与跳过候选层运行，对比回答前 32 个位置的隐状态，距离为余弦距离平均，得分为其后保留层的三角加权平均且末层权重为零。选层按贪婪逐轮重算，每轮移除最低分一层且始终与稠密模型对比，Qwen3-VL 系列共 36 层并保留前 3 层，其余两类模型各 28 层。修复视连续被删层为缺口，在前后紧邻层共 7 处线性投影上加低秩适配器并冻结所有原始权重，基秩为 32 且随缺口大小增长，先独立拟合缺口后隐状态再联合拟合输出分布，训练后折叠回权重，同一套超参数用于三个模型族且按离线生成评测。

**关键实验与核心代价：** 在 25% 解码器层被删下，主结果长生成设置中 Qwen3-VL-8B、Audio Flamingo 3 与 Qwen2.5-Omni 分别保留稠密模型性能的 89.9%、90.4% 与 83.8%，覆盖 27 个基准，本文不涉及语音合成故无人工主观 MOS 与神经代理指标对比。在 25% 短回答设置中同用 MELT 修复时，MELT 总体在 Qwen3-VL-8B 上为 91.7% 高于 INTERLACE 的 88.2%，在 Audio Flamingo 3 上为 89.2% 高于迭代层剪枝的 88.0%，在 Qwen2.5-Omni 上为 83.8% 高于 SLEB 的 83.1%。主导收益来自消融，35% 时计入末层的均匀加权保留 77.6% 而排除末层后为 85.6%，25% 时一次选 9 层为 83.1% 而逐轮重算为 91.7%。代价上单 GPU 选层约 1.3 小时加修复约 1 小时共约 2.3 小时，仅训约 43.7M 个参数约占 0.5%，笔记本生成 64 个词元在 25% 时省时约 21%，均为单次运行结果。

**适用边界与深读导览：** 结论成立依赖校准与训练样本反映目标任务分布且三部分数据互不重叠，修剪仅针对语言解码器而编码器与投影器不动，Qwen2.5-Omni 修剪的是生成文本的 Thinker 部件，INTERLACE 类方法在 28 层解码器上无法达到 35% 而 MELT 无此上限。高剪枝率下语音识别退化快于其他任务，35% 时 Audio Flamingo 3 在 LibriSpeech 上的词错误率从 1.52 变为 2.87，且更小的 Qwen3-VL-4B 在同比率下保留更少，本文未提供可公开试听的音频演示页。欲深究三角加权与贪婪重算的形式化定义可查阅下文方法概述中的公式解释，欲核对跨模型族对比与两阶段修复消融可查阅下文实验结果中的表格。

## 🔗 开源与复现资源

本次未形成可展示的已核验资源记录，开放状态尚未核实。

可达状态仅表示本次链接检查结果，不代表许可证、本文权重或运行复现已验证。

## 🧭 深度解读

### 本地部署的多模态大模型为何需要无标签裁剪解码器

多模态大模型的进步很大程度上来自规模增长，从约 100,000,000 参数的 BERT 发展到如今数千亿参数的规模。这类模型通常部署在数据中心，但部分应用无法依赖远端服务。在医疗场景中，患者数据常常不能离开本机构，机器人控制也无法等待网络往返。从头设计高效模型并重新训练代价高昂，裁剪已训练好的模型成为更实际的选择。非结构化剪枝只删除单个权重，零散分布难以改变矩阵形状，在缺乏稀疏支持时几乎无法加速。结构化剪枝直接删除整层解码器，留下稠密小模型，在任意设备上都能减少访存与计算。

本文研究的对象共享一种布局。编码器把图像或音频转为词元，小型投影器将其映射到语言模型的嵌入空间，变换器解码器将它们与文本一起读入并写出答案。解码器集中了大部分参数，在 Qwen3-VL 中有 36 层，在 Audio Flamingo 3 与 Qwen2.5-Omni 中各有 28 层。裁剪按 15%、25% 与 35% 的比例删除解码器层，对应 36 层模型删除 5 层、9 层与 13 层，对应 28 层模型删除 4 层、7 层与 10 层。Qwen3-VL 的前三层还直连视觉编码器的特征，实验中始终保留。蒸馏视角下，原训练数据与训练阶段并不公开，在新标注集上微调可能覆盖已有能力，因此方法只使用输入与密集模型生成的答案，不依赖真实答案。

已有选层规则存在两类盲区。一类只看候选层自身输入输出的变化，把变化小的层视为冗余，却看不到后续层如何处理这一变化，典型做法是按进出隐状态差异打分。另一类删除候选层后用模型输出与参考文本对比打分，既需要参考答案，又会惩罚措辞不同但内容正确的回答，迭代式翻译质量选层即属此类。修复侧同样存在代价，要么完全不修复，要么在标注数据上微调大量参数，且多为单一模态设计。面向文本语言模型的整层删除与面向视觉语言模型的三元组打分都曾报告明显损失，说明缺失的是无标签选层与轻量修复的跨模态统一做法。

删除解码器层由此引出两个问题，一是如何选层，二是如何修复。本文方法在两者上都坚持无标签。选层跳过候选层，观察其后各层隐状态相对密集模型的漂移，逐轮重算后再删一层。修复只在缺口前后两层放置低秩适配器，先恢复缺口后的隐状态，再对齐密集模型的输出分布。同一套超参数用于视觉语言、音频语言与音频视觉语言 3 类模型，避免为每种模态重调流程，这正是后文展开评分权重与两阶段修复的起点。

### MELT 如何只裁剪语言解码器并分两步恢复

与最近的既有做法相比，MELT 的改动集中在选择依据与修复位置。编码器与投影器完全不动，只裁剪语言解码器，对 Qwen2.5-Omni 仅裁剪负责生成文本的思考模块。选择上不再只看单层变化或末端词选择，而是跳过候选层后比较全部后续层的隐状态漂移，末层不计入，三角权重在解码器中部最大而两端归零，每删除一层后重打分。在 Qwen3-VL 中首 3 层因直接接收视觉特征而从不删除。

以一个具体样本贯穿流程有助于看清顺序。取 1 张图像配 1 个问题的输入，密集模型先以贪心解码生成至多 64 个词元的答案。图像经视觉编码器与投影器转为图像词元，与文本词元拼接后进入 36 层解码器，每层输出隐状态序列，最终由输出头给出下一词元分布。评分时把该答案拼回输入，对同一词元序列运行两次，一次完整运行，一次跳过候选层。原文未披露采样率、帧长、通道数与隐状态维度，此处仅保留模块顺序与分支汇合关系。

在进入公式前建议先阅读图 1 建立整体印象。沿顶部箭头看编码器、投影器与解码器的主通路，再按中部评分、贪心删除与底部两遍修复的顺序，重点观察冻结层、缺口适配器与删除层在何处分叉汇合，以及与密集模型的比较线走向。

[![原论文 Figure 1：Overview of MELT. (a) The layout shared by the vision-language, audio-language and…](https://arxiv.org/html/2612.00402v1/melt_overview.svg)](https://arxiv.org/html/2612.00402v1/melt_overview.svg)

*论文图 1：MELT 总览：共享编解码布局、逐层跳过评分、贪心删除与两遍缺口修复流程（原论文 Figure 1）。*

像素显示图 1 分为四部分。顶部为统一布局，图像与音频经各自编码器与投影器转为词元后进入语言解码器，标注 Qwen3-VL 为 36 层，另两类模型为 28 层，最终经输出头写出答案，并注明只裁剪解码器。中部为无标签评分，跳过候选层后逐层计算与密集模型的余弦距离，再按三角权重平均。贪心部分每轮选最低分层删除后重复打分，右侧方框标注 5 层、9 层与 13 层对应不同比例。底部为缺口修复，局部遍只修单个缺口前后层，最终遍联合训练全部适配器，图例区分冻结层、适配器、删除层、比较线及梯度线。

### 跳过一层后全部后续隐状态漂移如何构成选择分数

评分的输入是校准集中的每个样本与密集模型贪心生成的答案。答案拼回输入后，比较限定在预测答案前 T 个词元的位置集合上，原文取 T 为 32，不足 32 个词元的答案按实际长度计入，每个样本权重相同。记密集模型在某位置经第 m 层后的隐状态为一个向量，跳过候选层后的对应状态为另一个向量，两者在同一词元上对比，避免了措辞差异带来的惩罚。

\[d_{\ell,m}(x)=\frac{1}{|\mathcal{P}(x)|}\sum_{t\in\mathcal{P}(x)}\Bigl(1-\cos\bigl(\tilde{h}_{m}(x,t),\,h_{m}(x,t)\bigr)\Bigr).\]

#### 余弦距离与加权平均

该式计算第 m 层在答案位置上的平均余弦距离。方向完全一致时距离为 0，正交时为 1，方向相反时为 2，对幅度不敏感，更关注表征方向的偏离。若跳层几乎不改变后续方向，距离接近 0，反之则增大。候选层的总分是其之后所有仍在位层距离的加权平均，再在校准集上平均，校准集在原文中使用 3,000 个样本。权重设计为三角形状，中部大而两端小，末层权重为零。

\[S(\ell)=\frac{1}{|\mathcal{D}|}\sum_{x\in\mathcal{D}}\frac{\sum_{m>\ell}w_{m}\,d_{\ell,m}(x)}{\sum_{m>\ell}w_{m}},\]

分数越低意味着删层后其余解码器行为越接近密集模型，删除代价越小。分母为后续层权重之和，当候选层位于顶部以致无非零权重后续层时，分母为零，此时分数退化为在解码器末端状态上的距离，候选为末层自身时取进入该层的状态。比较始终以密集模型为基准，而非上一轮模型，因此每轮分数衡量的是在已删层之上再删候选层的总漂移，轮间不做任何训练。权重形状由下式给出，其中 L 为解码器总层数。

\[w_{m}=1-\frac{|m-c|}{c},\qquad c=\frac{L-1}{2}.\]

#### 三角权重与贪心重打分

三角权重在解码器中点处取 1，向两端线性降至 0，末层被排除在外。直觉是末层状态紧贴下一词的具体措辞，监听此处易把措辞变化误判为答案错误，而中部层更能反映内容层面的保持程度。贪心过程每轮对候选集合中未删层打分，删除最低分层，目标比例为比例值时共删除多轮，轮数为比例与层数乘积的四舍五入值。重打分不可省略，一次性选出首轮最低分只能保留 83.1%，而贪心可达 91.7%，相差 8.6 个百分点。

### 缺口适配器如何分两遍向密集模型对齐

删除后形成若干连续删除段，每个缺口的前后层需要弥补缺失的变换。MELT 冻结全部原始权重，只在缺口前后层的每个线性投影上放置低秩适配器，包含注意力块中 4 个与前馈网络中 3 个共 7 处。秩随缺口大小增长，基础秩为 32，夹在两个缺口之间的层取两侧秩之和，位于解码器首尾的缺口只在单侧放置。局部遍逐个修复缺口，目标是缺口后层的隐状态。

\[\mathcal{L}_{\mathrm{local}}=\frac{1}{|\mathcal{V}(x)|}\sum_{t\in\mathcal{V}(x)}\frac{\lVert\tilde{h}_{b}(x,t)-h_{b}(x,t)\rVert^{2}}{\lVert h_{b}(x,t)\rVert^{2}},\]

该损失在序列全部位置上计算相对均方误差，分母为密集目标的范数，避免少数大激活位置主导训练。梯度不离开从缺口前层到后层的区间，因此各缺口可并行独立训练，共用边界层的相邻缺口合并为一段训练。局部遍从不观察模型输出，只能恢复表征。最终遍则把全部适配器联合端到端训练，目标是答案位置上与密集模型一致的下一词元分布，答案长度取前 64 个词元。

\[\mathcal{L}_{\mathrm{final}}=\frac{1}{|\mathcal{P}(x)|}\sum_{t\in\mathcal{P}(x)}\mathrm{KL}\bigl(p(\cdot\mid x,t)\,\big\|\,q(\cdot\mid x,t)\bigr),\]

该式为密集分布与裁剪模型分布在答案位置上的平均相对熵，迫使裁剪模型模仿密集模型的行为而非拟合真实标签。两遍使用互不相交的训练集，且均与选择的 3,000 个样本无重叠，局部遍按删除层数每层取 3,000 个样本，最终遍用 20,000 个样本，各做一次数据遍历。训练后适配器折叠入权重，裁剪模型仍为标准稠密结构。在 25% 下训练参数为 43.7M，约占权重的 0.5%，4 卡上恢复约 21 分钟，单卡完整准备约 2.3 小时。

### 同一套超参数在三类模型上保留多少性能并节省多少本机推理时间

评测公平性需先看清划分与度量。视觉语言模型在 11 个基准上检验，涵盖图表文字、通用问答、感知以及指令科学分组，主结果允许生成至多 2,048 个词元，而方法对比与消融采用 50 个词元的短答案设置，两种设置数值不可跨表比较。音频语言模型覆盖理解推理、声音音乐、语音识别与描述共 13 个基准，音频视觉语言模型各取 6 个图像与 6 个音频基准。相对性能指裁剪模型得分除以密集模型得分的百分数，词错率越低越好故取倒数，所有数字均来自单次运行。

#### 总体保留率与同恢复下的方法对比

为隔离选择本身的贡献，对比时所有方法只负责选层，裁剪后模型均接受相同的缺口适配器修复，并在短答案设置下按任务分组报告相对密集模型的百分数。下表为 15% 裁剪率下的精简子表，仅展示迭代裁剪与 MELT 等在两个音频相关模型上的部分行结果，短横表示该分组不适用，阅读时先看总体列再看分组内部差异，避免把精简表误读为完整基准清单。

| Selection | Image tasks Text / Chart | Image tasks General VQA | Image tasks Perception | Image tasks Inst. & Sci. | Audio tasks Underst. & reason. | Audio tasks Sound & music | Audio tasks Transcr. & caption | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Iterative Layer Pruning [21] | – | – | – | – | 95.1 | 96.7 | 90.9 | 94.3 |
| SLEB [25] | – | – | – | – | 91.5 | 94.0 | 94.9 | 93.3 |
| MELT | – | – | – | – | 93.0 | 97.1 | 91.5 | 93.8 |
| Iterative Layer Pruning [21] | 94.4 | 93.4 | 96.0 | 89.6 | 93.5 | 92.8 | 65.4 | 88.7 |
| SLEB [25] | 95.5 | 88.8 | 88.7 | 91.8 | 92.3 | 91.2 | 95.6 | 92.3 |
| MELT | 95.3 | 91.4 | 92.9 | 92.4 | 93.0 | 90.7 | 94.4 | 92.9 |

在该精简子表中，音频语言模型上迭代裁剪以 94.3% 居首，MELT 以 93.8% 紧随，SLEB 为 93.3%，其中 MELT 在声音与音乐分组领先。音频视觉语言模型上 MELT 以 92.9% 居首，SLEB 为 92.3%，迭代裁剪因转写与描述组仅 65.4% 而总体落至 88.7%。这说明在 15% 下各方法接近，且 MELT 并非在所有模型上总体第一。原文完整结果中其余方法的行本精简表未列出，讨论时未引用那些行的数值，结论只限于表内可见行之间的比较。

下表为 35% 下的同口径精简子表，行列选取方式与上表相同，仍统一采用相同的修复流程，使差异只能来自选层不同。该比率下层缺口更大，对选择能否避开关键层的考验更严格，短横同样表示该分组不适用，阅读时同样先看总体列，再看理解推理与转写描述等分组是否出现分化。

| Selection | Image tasks Text / Chart | Image tasks General VQA | Image tasks Perception | Image tasks Inst. & Sci. | Audio tasks Underst. & reason. | Audio tasks Sound & music | Audio tasks Transcr. & caption | Overall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Iterative Layer Pruning [21] | – | – | – | – | 77.5 | 79.0 | 66.0 | 74.5 |
| SLEB [25] | – | – | – | – | 72.4 | 79.7 | 69.9 | 73.8 |
| MELT | – | – | – | – | 83.5 | 82.8 | 61.5 | 76.7 |
| Iterative Layer Pruning [21] | 81.9 | 73.4 | 72.9 | 67.1 | 74.5 | 67.6 | 55.6 | 70.5 |
| SLEB [25] | 80.2 | 66.7 | 63.0 | 65.8 | 65.7 | 69.7 | 74.3 | 70.2 |
| MELT | 82.5 | 70.3 | 61.4 | 73.7 | 79.0 | 82.5 | 66.4 | 74.7 |

在 35% 精简子表中，MELT 在 2 个模型上总体第一，音频语言模型上为 76.7%，次优迭代裁剪为 74.5%，音频视觉语言模型上为 74.7%，次优为 70.5%，优势随裁剪率增大而扩大。增益集中在理解与推理组，音频上 MELT 为 83.5% 而次优为 77.5%。例外是转写与描述组，SLEB 在 2 个模型上均领先 MELT，说明高裁剪率下语音转写仍是共同短板。

回到主结果中的 25% 裁剪率，3 模型在完整基准下分别保留 89.9%、90.4% 与 83.8%，对应视觉语言、音频语言与音频视觉语言模型。选择一次运行至 35% 即可同时得到低比率的层集合，低比率只需重新执行修复而不必重复评分。下段转入本机推理图，重点看横轴删除比例与纵轴时间、显存及速度的变化方向是否单调。

同恢复对比的设计使选择差异得以显现。无修复时 SLEB 所选层在 3 模型上仅保留 68.4%、57.5% 与 50.4%，配上缺口适配器后升至 87.5%、86.9% 与 83.1%。INTERLACE 自带微调分别为 84.5%、79.9% 与 75.3%，换成缺口适配器后为 88.2%、86.9% 与 81.5%，且训练参数远少。INTERLACE 每三层至多删一层，在 28 层解码器上无法达到 35%，而 MELT 对裁剪率没有此类上限。

#### 本机时间、显存与解码速度

本机推理在配有 24 GB 内存的笔记本上检验，Qwen3-VL 采用量化权重，另 2 模型采用半精度，统一生成 64 个词元并记录时间与权重体积。Qwen3-VL-8B 删除 15%、25% 与 35% 解码层后，生成时间分别节省约 12%、21% 与 30%，权重体积分别缩小约 10%、19% 与 27%。25% 裁剪的 8B 模型以 4 位权重仅需 4.8 GB 与 7.0 秒，而密集模型以 8 位权重需 9.9 GB 与 12.6 秒，说明裁剪与量化可以叠加。

[![原论文 Figure 2：Inference on a laptop. Time to generate 64 tokens and size of the weights in memory on a MacBook…](https://arxiv.org/html/2612.00402v1/laptop_main.svg)](https://arxiv.org/html/2612.00402v1/laptop_main.svg)

*论文图 2：删除不同比例解码层后生成 64 个词元的时间与权重体积变化，末端数字为 35% 下的节省比例（原论文 Figure 2）。*

像素显示左图纵轴为 64 个词元生成时间，右图纵轴为权重体积，横轴均为删除比例，曲线随比例上升而单调下降，末端数字标出 35% 下的节省比例。不同模型斜率接近，表明节省主要来自解码层数量减少而非某一模型的特殊结构。下一张图把视角从耗时与体积转向单位时间产出，横轴仍为删除比例，纵轴为每秒解码词元数，方向改为向上更优，需对照阅读。

[![原论文 Figure S1：Figure S1: Decoding speed on a laptop, the same MacBook Air as in the main paper.](https://arxiv.org/html/2612.00402v1/laptop_speed_all.svg)](https://arxiv.org/html/2612.00402v1/laptop_speed_all.svg)

*论文图 3：本机解码速度随删除比例的变化，末端数字为 35% 下相对密集模型的提升（原论文 Figure S1）。*

像素显示解码速度随删除比例单调上升，在 35% 下各模型均提升约 50%。其中 8 位权重的 Qwen3-VL-8B 从每秒 7.5 个词元升至 11.2 个词元，半精度的音频与音频视觉模型也有相近幅度的加速。速度统计为 8 个输入的均值，单次运行的绝对数值会随输入长度与图像尺寸浮动，但节省比例在 16 至 256 个词元的答案范围内保持稳定趋势。

准备成本同样值得对照。9 层的选择约需 1.3 小时，修复约需 1 小时，合计约 2.3 小时，且选择只需前向传播，修复训练约 43.7M 个参数，约占模型权重的 0.5%。修复分两段进行，先在缺口局部恢复密集模型的隐状态，再在答案位置对齐密集模型的输出分布，两段使用互不重叠的数据，避免了对人工标注答案的依赖。

### 去掉末层权重与重打分以及分开两遍恢复各带来多大变化

消融均在 Qwen3-VL-8B 短答案设置下开展，其中层权重与两遍恢复取 35% 裁剪率以放大差异，其余取 25% 裁剪率，补充材料在另一比例下重复并得到相同趋势。在 25% 裁剪率下贪心逐轮重算可达 91.7%，而一次选定 9 层仅为 83.1%，文本图表组几乎不变，损失集中在通用问答、感知与指令科学组。一次选定的 9 层集中在解码器下中部且多相邻，说明层间依赖不可忽略，重算不可省略。

#### 末层权重的作用

为检验选择分数中层权重的作用，下表对比 35% 裁剪率下 3 种加权方式，均采用相同贪心选择与相同两遍恢复，数值均为相对密集模型的保留率，单位为百分数。3 种方式分别为均匀计入末层、均匀但排除末层，以及排除末层的三角加权即 MELT，重点比较总体列与感知列的差异，末层是否计入是本表唯一的变量。

| Weights | Chart | VQA | Percept. | Sci. | Overall |
| --- | --- | --- | --- | --- | --- |
| Uniform + last layer | 84.7 | 79.2 | 73.3 | 70.9 | 77.6 |
| Uniform − last layer | 87.0 | 87.7 | 85.0 | 81.3 | 85.6 |
| Triangular | 86.9 | 88.2 | 85.6 | 78.2 | 85.3 |

均匀计入末层仅保留 77.6%，比 MELT 低 7.7 个百分点。排除末层后均匀加权升至 85.6%，提升 8.0 个百分点，其中感知组提升 11.7 个百分点，文本图表组仅提升 2.3 个百分点。三角加权为 85.3%，与均匀去末层相差 0.3 个百分点，两者在 4 个分组中各在两组领先，说明关键在于排除末层而非形状本身，原文亦说明未声称三角形状最优。在 25% 裁剪率下结论相同，三者分别为 87.8%、91.5% 与 91.7%。

#### 两遍恢复与适配器容量

为分离两遍恢复各自的贡献，下表对比 35% 裁剪率下相同层选择的不同恢复方式，数值均为相对密集模型的保留率，单位为百分数。对比包括无恢复、仅局部遍、仅最终遍、最终遍使用全部 59,000 个样本，以及两遍合一的 MELT，重点观察总体列与感知列随数据量与遍数组合的变化。

| Recovery | Chart | VQA | Percept. | Sci. | Overall |
| --- | --- | --- | --- | --- | --- |
| No recovery | 15.2 | 22.3 | 3.6 | 13.8 | 13.7 |
| Local pass only | 67.3 | 85.6 | 81.1 | 65.9 | 75.8 |
| Final pass only | 83.1 | 85.7 | 80.5 | 76.8 | 82.0 |
| Final pass, full data | 86.0 | 86.7 | 79.0 | 78.0 | 82.8 |
| MELT, both passes | 86.9 | 88.2 | 85.6 | 78.2 | 85.3 |

无恢复时仅保留 13.7%，局部遍单独恢复至 75.8%，最终遍单独恢复至 82.0%，两遍合一达到 85.3%。在匹配数据量后单最终遍为 82.8%，仍比两遍低 2.5 个百分点，感知组差距达到 6.6 个百分点，说明局部表示目标与输出分布目标各有分工。在 25% 裁剪率下单最终遍全数据为 92.6%，比两遍的 91.7% 高 0.9 个百分点，落入重复评测波动，局部遍在更高裁剪率下作用更明显。

适配器容量侧基础秩从 32 翻倍至 64 仅提升 0.4 个百分点，整体保留率几乎不变。同层全量微调训练 2.89B 参数，约为适配器 43.7M 参数的 66 倍，在单卡上耗时 79 分钟，而适配器仅需 58 分钟，增益仅为 0.5 个百分点，说明仅在缺口前后放置低秩适配器已足够恢复性能。

### 结论在哪些任务与模型规模下不再成立与复现需要核对什么

结论成立的前提与代价需明确。退化在任务间并不均匀，问答探针与字幕问答在各比例下都接近密集模型，语音识别下降最快。35% 下 Audio Flamingo 3 在 LibriSpeech 词错率从 1.52 升至 2.87，在 TED-LIUM 从 3.35 升至 5.16，图像侧科学问答与 MIA 下降最大。模型规模越小冗余越少，Qwen3-VL-4B 在 25% 下保留 84.2%，低于 8B 的 89.9%，差距随比例扩大至 35% 下的 6.8 个百分点。幻觉研究显示简单探针几乎不受影响，困难基准下降幅度与总体相当，说明裁剪降低通用能力而非新增特定幻觉倾向。

时间与体积收益已经在消费级设备上验证。Qwen3-VL-8B 删除 15%、25% 与 35% 解码器层后，生成 64 个词元的时间分别减少约 12%、21% 与 30%，权重体积分别减少约 10%、19% 与 27%。裁剪可与量化叠加，25% 裁剪配合 4 位权重仅需 4.8 GB 与 7.0 秒，而密集模型配合 8 位权重需要 9.9 GB 与 12.6 秒。解码速度在 35% 下提升约一半，8 位权重的 Qwen3-VL-8B 从每秒 7.5 个词元升至 11.2 个词元。准备代价可控，选择 9 层约需 1.3 小时，恢复约需 1 小时，合计约 2.3 小时，训练参数约 43.7M，仅占约 0.5%，适配器最终折叠为标准权重。

复现需核对数据与运行条件。图像池从 FineVision 采样 62,000 对，音频池自建 50,000 条覆盖声音、音乐与语音，混合池等量混合，三部分按选择 3,000、局部每删一层 3,000、最终 20,000 划分且互不重叠，答案均由密集模型贪心生成，最多 64 个词元。评分只看答案前 32 个词元的预测位置，最终对齐看前 64 个词元。长答案与短答案两种评测设置数值不同，只能在同一设置内比较。部分评测需模型裁判，原文使用特定版本。代码、权重下载与数据公开状态方面，原文未披露可直接运行的仓库与下载链接，本次核查未发现可确认的作者资源，均应视为未提供。

选型上，若需在无标签条件下以同一套超参数处理 3 类模型，且能接受 25% 层删除换取约 21% 本机时间节省与约 0.5% 参数训练、单卡约 2.3 小时准备，MELT 是合适的起点，裁剪后适配器已折叠为标准模型并可与量化叠加。若目标任务以语音转写为主且裁剪率高于 30%，或使用 4B 量级小解码器，或需压缩编码器，应预期更大损失并另行验证。权重形状不必精调，排除末层已捕获主要收益，重打分不可省略，局部遍在高比例下值得保留。校准数据应尽量反映目标任务，附表绝对分数可用于判断实用影响。

## ⚙️ 关键实现与复现规格

- **音频信号与流式规格**：原文未披露采样率、帧长、步长、码率与通道数等音频信号规格，评分与恢复均在词元隐状态与输出分布层面描述，未给出帧率与维度变化
- **训练与评测数据**：图像池 62,000 对取自 FineVision，音频池 50,000 条覆盖声音音乐与语音并取自训练源，混合池等量混合，选择用 3,000 个样本，局部遍每删除一层用 3,000 个，最终遍用 20,000 个，三部分互不重叠
- **算力与训练耗时**：4 张 NVIDIA RTX PRO 6000 上 25% 恢复约 21 分钟，Qwen3-VL-8B 单卡选择约 1.3 小时加恢复约 1 小时共约 2.3 小时，推理在 24 GB MacBook Air Apple M5 上测量
- **核心超参数与配置**：基础秩 32 作用于缺口前后层 7 处线性投影，秩随缺口大小增长，AdamW 无权重衰减，局部学习率 2×10 负 4 次方，最终 1×10 负 4 次方，线性预热 5% 后余弦衰减，梯度裁剪范数 1
- **推理速度与部署开销**：Qwen3-VL-8B 删除 25% 层后本机生成 64 个词元时间省约 21%，权重省约 19%，35% 下时间省约 30% 且速度提升约 50%，训练参数 43.7M 约占 0.5%
- **开源产物与协议状态**：原文未披露代码仓库、权重下载、数据发布与演示页面的可访问信息，本次核查未发现可确认的作者资源，无法直接运行，需按论文描述自行实现
- **附录与补充材料要点**：附录给出 15% 与 35% 的跨方法对比、密集与裁剪绝对分数、幻觉基准分方法对比、本机解码速度、按基准展开的恢复消融、适配器秩与全量微调对比及 8B 与 4B 规模对比

<details>
<summary>📎 论文与评分元数据</summary>

排名：前50% | 文档类型：方法研究 | [arXiv 原文](https://arxiv.org/abs/2612.00402v1)

</details>

## ⚖️ 评分明细

评分属于系统判断，不是论文实验结果；八维数值与总分见页首，原始审计记录保留在后端。

- 评分规则：type-aware

- 评分模型：muse-spark-1.3-contributor

- 评分请求协议：openai_responses

- 维度权重（方法研究）：创新 24% · 严谨 18% · 实验 22% · 清晰 8% · 影响 14% · 复现 7% · 工程 7%（开源上限加分 +0.5）

- 核心优势：同修复隔离下三个模型族总体均为最高且次优每次不同，覆盖27个基准的跨任务验证扎实。

- 核心优势：选层与修复均无需标准答案，仅以稠密模型生成回答的隐状态漂移与输出分布为参照。

- 核心优势：笔记本实测生成64词元省时约21%且权重减负，适配器训后折叠为标准稠密结构。

- 主要短板：所有数字来自单次运行而波动未知，缺统计检验与方差报告影响结论稳健性判断。

- 主要短板：35%转写与描述组SLEB高于MELT且15%音频侧迭代剪枝以94.3%反超93.8%，存在任务不均衡退化。

---

[← 返回 2026-12-02 音频研究日报](/audio-research-portal/posts/2026-12-02/)
